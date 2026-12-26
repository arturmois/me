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

  // Light beam: many threads squeezed through one bright point and out again.
  // The threads are drawn once; only the sparks travelling on them move.
  const THREADS = 150;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function threadColor(t) {
    const mix = (from, to, k) => from.map((v, i) => Math.round(v + (to[i] - v) * k));
    return t < 0.5
      ? mix([120, 130, 255], [230, 190, 225], t * 2)
      : mix([230, 190, 225], [255, 130, 100], (t - 0.5) * 2);
  }

  function bezier(p, u) {
    const q = 1 - u;
    const k = [q * q * q, 3 * q * q * u, 3 * q * u * u, u * u * u];
    return [0, 1].map((n) => p.reduce((sum, point, i) => sum + point[n] * k[i], 0));
  }

  function setupBeam(canvas, layout) {
    const ctx = canvas.getContext('2d');
    const backdrop = document.createElement('canvas');
    let w = 0;
    let h = 0;
    let threads = [];
    let frame = 0;
    let visible = false;

    function build() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      [canvas, backdrop].forEach((c) => { c.width = w * ratio; c.height = h * ratio; });
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const g = backdrop.getContext('2d');
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      g.globalCompositeOperation = 'lighter';
      const { x0, fx, fy, top, spread, exit } = layout(w, h);

      threads = Array.from({ length: THREADS }, (_, i) => {
        const t = i / (THREADS - 1);
        const s = t - 0.5;
        const y0 = top + t * spread + Math.sin(t * 9) * 8;
        const y1 = fy + s * exit;
        const color = threadColor(t);
        const rgba = (alpha) => `rgba(${color},${alpha})`;
        const inward = [[x0, y0], [x0 + (fx - x0) * 0.58, y0], [fx - w * 0.14, fy + s * 18], [fx, fy + s * 26]];

        const fade = g.createLinearGradient(x0, 0, w, 0);
        const focus = (fx - x0) / (w - x0);
        fade.addColorStop(0, rgba(0));
        fade.addColorStop(focus * 0.5, rgba(0.15));
        fade.addColorStop(focus * 0.93, rgba(0.42));
        fade.addColorStop(focus + (1 - focus) * 0.5, rgba(0.28));
        fade.addColorStop(1, rgba(0.1));
        g.strokeStyle = fade;
        g.lineWidth = 0.9;
        g.beginPath();
        g.moveTo(x0, y0);
        g.bezierCurveTo(...inward[1], ...inward[2], ...inward[3]);
        g.bezierCurveTo(fx + w * 0.1, fy + s * 34, fx + w * 0.14, y1, w + 20, y1 + Math.sin(t * 7) * 26);
        g.stroke();
        return { inward, color };
      });

      const glow = g.createRadialGradient(fx, fy, 0, fx, fy, Math.max(w * 0.2, 160));
      glow.addColorStop(0, 'rgba(190,170,255,.4)');
      glow.addColorStop(0.2, 'rgba(150,130,255,.13)');
      glow.addColorStop(1, 'rgba(120,120,255,0)');
      g.fillStyle = glow;
      g.fillRect(0, 0, w, h);
      draw(0);
    }

    function draw(time) {
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(backdrop, 0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      threads.forEach(({ inward, color }, i) => {
        for (let j = 0; j < 2; j++) {
          const u = (((i * 37 + j * 53) % 100) / 100 + time / 14000) % 1;
          const [x, y] = bezier(inward, u);
          ctx.fillStyle = `rgba(${color},${(0.15 + 0.75 * u).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.globalCompositeOperation = 'source-over';
    }

    function tick(time) {
      draw(time);
      frame = requestAnimationFrame(tick);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (visible && !reducedMotion.matches) frame = requestAnimationFrame(tick);
    }

    new ResizeObserver(build).observe(canvas);
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(canvas);
    reducedMotion.addEventListener('change', update);
  }

  function setupBeams() {
    // On phones the beam has a fixed height that matches the hero's top padding,
    // so the title never crosses the bright point.
    setupBeam($('#hero-beam'), (w, h) => (w < 760
      ? { x0: -20, fx: w * 0.62, fy: 156, top: -10, spread: 370, exit: 360 }
      : { x0: w * 0.18, fx: w * 0.7, fy: h * 0.36, top: -h * 0.12, spread: h * 1.02, exit: h * 0.95 }));
    setupBeam($('#contact-beam'), (w, h) => (w < 760
      ? { x0: -20, fx: w * 0.75, fy: h * 0.84, top: h * 0.62, spread: h * 0.5, exit: h * 0.5 }
      : { x0: w * 0.3, fx: w * 0.8, fy: h * 0.6, top: h * 0.12, spread: h * 1.05, exit: h * 1.3 }));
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
      const link = p.site || p.url;
      const label = p.site ? t.visitSite : t.viewRepo;
      const side = link
        ? el('a', { class: 'text-link', href: link, target: '_blank', rel: 'noopener', text: label, 'aria-label': `${label}: ${p.name}` })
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

  const LANG_COLORS = ['#8c98ff', '#ff9672', '#d9a8e8', '#5f6bd6', '#ffd0b8', '#7a8099'];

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
    renderPairs('#featured-arch', FEATURED_ARCH[lang], 'layer', 'value');
    renderProjects(lang, t);
    renderLayers(lang);
    renderPairs('#eng-principles', PRINCIPLES[lang], 'name', 'note');
    renderStack(lang);
    renderGithub(lang, t);
  }

  function setupMenu() {
    const btn = $('#menu-btn');
    const links = $('#nav-links');
    const toggle = (open) => {
      links.classList.toggle('is-open', open);
      $('.site-header').classList.toggle('is-open', open);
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
    setupBeams();
    const header = $('.site-header');
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    loadGithub();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
