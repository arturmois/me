(() => {
  'use strict';

  const LANG_KEY = 'am-lang';

  function readLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved) return saved === 'pt' ? 'PT' : 'EN';
    } catch (e) { /* private mode */ }
    return (navigator.language || 'en').toLowerCase().indexOf('pt') === 0 ? 'PT' : 'EN';
  }

  function saveLang(lang) {
    try { localStorage.setItem(LANG_KEY, lang === 'PT' ? 'pt' : 'en'); } catch (e) { /* private mode */ }
  }

  const state = { lang: readLang(), gh: null, ghError: false };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = v;
        else if (k === 'html') node.innerHTML = v;
        else node.setAttribute(k, v);
      }
    }
    if (children) children.forEach((c) => c && node.appendChild(c));
    return node;
  }

  // — i18n: static text nodes tagged with data-i18n="copyKey" —
  function applyStaticCopy(t) {
    $$('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (t[key] != null) node.textContent = t[key];
    });
    document.documentElement.lang = state.lang === 'PT' ? 'pt-BR' : 'en';
  }

  // Hero diagram: one wire per channel, routed through the boxes in the HTML.
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const delivered = new Set();
  const wires = {};

  function renderFlow(lang, t) {
    const channels = $('#flow-channels');
    const rows = $('#flow-rows');
    channels.innerHTML = '';
    rows.innerHTML = '';
    CHANNELS.forEach((ch) => {
      const style = `--wire:var(--wire-${ch.id})`;
      const btn = el('button', { type: 'button', class: 'flow-channel', style, text: ch.name[lang] });
      btn.addEventListener('click', () => {
        // Announce deliveries only once the visitor starts sending.
        rows.setAttribute('aria-live', 'polite');
        send(ch);
      });
      channels.appendChild(btn);
      const live = delivered.has(ch.id);
      rows.appendChild(el('li', { class: 'flow-row' + (live ? ' is-live' : ''), id: 'row-' + ch.id, style }, [
        el('span', { class: 'flow-row-name', text: ch.name[lang] }),
        el('span', { class: 'flow-row-event', text: live ? ch.event[lang] : t.flowWaiting })
      ]));
    });
    drawWires();
  }

  function drawWires() {
    const svg = $('#flow-wires');
    const origin = $('#flow').getBoundingClientRect();
    const box = (node) => {
      const r = node.getBoundingClientRect();
      return { l: r.left - origin.left, r: r.right - origin.left, t: r.top - origin.top, b: r.bottom - origin.top,
        cx: (r.left + r.right) / 2 - origin.left, cy: (r.top + r.bottom) / 2 - origin.top };
    };
    const buttons = $$('.flow-channel').map(box);
    const services = box($('#flow-services'));
    const data = box($('#flow-data'));
    const inbox = box($('.flow-inbox'));
    const rows = $$('.flow-row').map(box);
    const vertical = data.t >= services.b;

    CHANNELS.forEach((ch, i) => {
      const lane = (i - (CHANNELS.length - 1) / 2) * 14;
      let d;
      if (vertical) {
        const x0 = buttons[i].cx;
        const x = services.cx + lane;
        const y0 = buttons[i].b;
        const mid = (y0 + services.t) / 2;
        const mid2 = (data.b + inbox.t) / 2;
        d = `M${x0} ${y0} C${x0} ${mid} ${x} ${mid} ${x} ${services.t} V${data.b} C${x} ${mid2} ${x0} ${mid2} ${x0} ${inbox.t}`;
      } else {
        const y0 = buttons[i].cy;
        const y = services.cy + lane;
        const x0 = buttons[i].r;
        const mid = (x0 + services.l) / 2;
        const mid2 = (data.r + inbox.l) / 2;
        const y1 = rows[i].cy;
        d = `M${x0} ${y0} C${mid} ${y0} ${mid} ${y} ${services.l} ${y} H${data.r} C${mid2} ${y} ${mid2} ${y1} ${inbox.l} ${y1}`;
      }
      // Reuse the paths on redraw, so a resize never cuts a pulse short.
      if (!wires[ch.id]) {
        const path = (cls) => {
          const p = document.createElementNS(SVG_NS, 'path');
          p.setAttribute('class', cls);
          return svg.appendChild(p);
        };
        wires[ch.id] = { wire: path('wire'), pulse: path('pulse') };
        wires[ch.id].wire.style.stroke = `var(--wire-${ch.id})`;
        wires[ch.id].pulse.setAttribute('pathLength', '1');
      }
      Object.values(wires[ch.id]).forEach((p) => p.setAttribute('d', d));
    });
  }

  function deliver(ch) {
    delivered.add(ch.id);
    const row = $('#row-' + ch.id);
    row.classList.add('is-live');
    $('.flow-row-event', row).textContent = ch.event[state.lang];
  }

  function send(ch, delay = 0) {
    if (reducedMotion.matches) { deliver(ch); return; }
    wires[ch.id].pulse
      .animate([{ strokeDashoffset: 0.06 }, { strokeDashoffset: -1 }], { duration: 1100, delay, easing: 'cubic-bezier(.45,0,.4,1)' })
      .finished.then(() => deliver(ch), () => {});
  }

  function renderMetrics(t) {
    const box = $('#metrics');
    box.innerHTML = '';
    [['years', t.metricYears], ['companies', t.metricCompanies], ['integrations', t.metricIntegrations], ['technologies', t.metricTechnologies]]
      .forEach(([key, label]) => box.appendChild(pair(label.toLowerCase().replace('erp', 'ERP'), METRICS[key])));
  }

  function pair(term, detail) {
    return el('div', {}, [el('dt', { text: term }), el('dd', { text: detail })]);
  }

  function renderPairs(sel, items, term, detail) {
    const box = $(sel);
    box.innerHTML = '';
    items.forEach((item) => box.appendChild(pair(item[term], item[detail])));
  }

  function renderStack(lang) {
    const box = $('#stack-list');
    box.innerHTML = '';
    STACK[lang].forEach((group) => {
      box.appendChild(el('div', {}, [
        el('dt', { text: group.name }),
        el('dd', {}, [el('ul', {}, group.items.map((item) => el('li', { text: item })))])
      ]));
    });
  }

  // Months since year 0, so job spans can be placed on one shared scale.
  const monthIndex = (ym) => { const [y, m] = ym.split('-').map(Number); return y * 12 + m - 1; };

  function renderExperience(lang) {
    const list = $('#exp-list');
    const open = $$('details', list).map((d) => d.open);
    list.innerHTML = '';
    const now = new Date();
    const last = now.getFullYear() * 12 + now.getMonth() + 1;
    const first = Math.min(...EXPERIENCE.map((job) => monthIndex(job.start)));
    const pct = (months) => ((months / (last - first)) * 100).toFixed(2) + '%';

    EXPERIENCE.forEach((job, i) => {
      const start = monthIndex(job.start);
      const end = job.end ? monthIndex(job.end) + 1 : last;
      const details = el('details', { class: 'job' + (job.current ? ' is-current' : '') }, [
        el('summary', {}, [
          el('div', {}, [
            el('h3', { class: 'job-company', text: job.company }),
            el('p', { class: 'job-role', text: job.role[lang] })
          ]),
          el('div', { class: 'job-when' }, [
            el('div', { class: 'job-track', 'aria-hidden': 'true' }, [
              el('span', { class: 'job-span', style: `left:${pct(start - first)};width:${pct(end - start)}` })
            ]),
            el('p', { class: 'job-dates', text: `${job.period[lang]}, ${job.place}` }),
            el('span', { class: 'job-toggle', 'aria-hidden': 'true' })
          ])
        ]),
        el('div', { class: 'job-body' }, [
          el('ul', {}, job.points[lang].map((point) => el('li', { text: point }))),
          el('p', { class: 'tech', text: job.tech.join(', ') })
        ])
      ]);
      details.open = open.length ? open[i] : job.current;
      list.appendChild(details);
    });
  }

  function renderProjects(lang, t) {
    const list = $('#proj-list');
    list.innerHTML = '';
    PROJECTS.forEach((p) => {
      const side = p.url
        ? el('a', { class: 'text-link', href: p.url, target: '_blank', rel: 'noopener', text: t.viewRepo, 'aria-label': `${t.viewRepo}: ${p.name}` })
        : el('span', { text: p.visibility[lang] });
      list.appendChild(el('article', { class: 'project' }, [
        el('h3', { text: p.name }),
        el('div', {}, [
          el('p', { text: p.desc[lang] }),
          el('p', { class: 'project-tech', text: p.tech.join(', ') })
        ]),
        el('div', { class: 'project-side' }, [side])
      ]));
    });
  }

  function renderLayers(lang) {
    const list = $('#eng-layers');
    list.innerHTML = '';
    LAYERS[lang].forEach((layer) => {
      list.appendChild(el('li', {}, [
        el('span', { class: 'layer-name', text: layer.name }),
        el('span', { class: 'layer-note', text: layer.note.split(' · ').join(', ') })
      ]));
    });
  }

  const LANG_COLORS = ['#4a63f0', '#f08a45', '#1fa878', '#e3b10e', '#8a93b3', '#d65a8a'];

  function renderGithub(lang, t) {
    const langs = $('#gh-languages');
    const list = $('#gh-repos');
    langs.innerHTML = '';
    list.innerHTML = '';
    if (!state.gh) {
      const note = state.ghError ? t.ghError : t.ghLoading;
      langs.appendChild(el('p', { class: 'gh-note', text: note }));
      list.appendChild(el('p', { class: 'gh-note', text: note }));
      return;
    }

    const repos = state.gh.filter((r) => !r.fork);
    const counts = {};
    repos.forEach((r) => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1; });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, LANG_COLORS.length);
    langs.append(
      el('div', { class: 'lang-bar', 'aria-hidden': 'true' },
        top.map(([, count], i) => el('span', { style: `--c:${LANG_COLORS[i]};flex:${count}` }))),
      el('ul', { class: 'lang-list' }, top.map(([name, count], i) => el('li', {}, [
        el('span', { class: 'lang-swatch', style: `--c:${LANG_COLORS[i]}` }),
        el('span', { text: name }),
        el('b', { text: String(count) })
      ])))
    );

    const fmt = (d) => new Date(d).toLocaleDateString(lang === 'PT' ? 'pt-BR' : 'en-GB', { day: '2-digit', month: 'short' });
    repos.slice(0, 6).forEach((r) => {
      list.appendChild(el('a', { class: 'repo', href: r.html_url, target: '_blank', rel: 'noopener' }, [
        el('span', { class: 'repo-name', text: r.name }),
        el('span', { class: 'repo-meta', text: fmt(r.pushed_at || r.updated_at) })
      ]));
    });
  }

  async function loadGithub() {
    try {
      const res = await fetch('https://api.github.com/users/' + GITHUB_USER + '/repos?per_page=100&sort=pushed');
      if (!res.ok) throw new Error(res.status);
      state.gh = await res.json();
    } catch (e) {
      state.ghError = true;
    }
    renderGithub(state.lang, COPY[state.lang]);
  }

  function render() {
    const lang = state.lang;
    const t = COPY[lang];
    applyStaticCopy(t);
    $('#lang-btn').textContent = t.langLabel;
    $('#lang-btn').setAttribute('aria-label', t.langAria);
    renderMetrics(t);
    renderExperience(lang);
    renderPairs('#dc-arch', DC_ARCH[lang], 'layer', 'value');
    renderProjects(lang, t);
    renderLayers(lang);
    renderPairs('#eng-principles', PRINCIPLES[lang], 'name', 'note');
    renderStack(lang);
    renderGithub(lang, t);
    renderFlow(lang, t);
  }

  function setupMenu() {
    const btn = $('#menu-btn');
    const links = $('#nav-links');
    const toggle = (open) => {
      links.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', () => toggle(!links.classList.contains('is-open')));
    links.addEventListener('click', (ev) => { if (ev.target.closest('a')) toggle(false); });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && links.classList.contains('is-open')) { toggle(false); btn.focus(); }
    });
  }

  function init() {
    $('#lang-btn').addEventListener('click', () => {
      state.lang = state.lang === 'EN' ? 'PT' : 'EN';
      saveLang(state.lang);
      render();
    });
    setupMenu();
    render();
    new ResizeObserver(drawWires).observe($('#flow'));
    CHANNELS.forEach((ch, i) => send(ch, 500 + i * 260));
    loadGithub();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
