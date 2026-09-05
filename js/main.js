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

  // — hero terminal JSON block —
  function renderTerminal() {
    const body = $('#terminal-body');
    if (!body) return;
    body.innerHTML = '';
    body.append(
      el('span', { class: 'p1', text: '$' }), document.createTextNode(' whoami --json\n'),
      el('span', { class: 'p2', text: '{' }), document.createTextNode('\n'),
      document.createTextNode('  '), el('span', { class: 'p3', text: '"role"' }), document.createTextNode(': "Software Engineer",\n'),
      document.createTextNode('  '), el('span', { class: 'p3', text: '"focus"' }), document.createTextNode(': ["backend", "full-stack"],\n'),
      document.createTextNode('  '), el('span', { class: 'p3', text: '"runtime"' }), document.createTextNode(': ["node", "typescript"],\n'),
      document.createTextNode('  '), el('span', { class: 'p3', text: '"data"' }), document.createTextNode(': ["mongodb", "postgres", "redis"],\n'),
      document.createTextNode('  '), el('span', { class: 'p3', text: '"realtime"' }), document.createTextNode(': ["socket.io", "asterisk"],\n'),
      document.createTextNode('  '), el('span', { class: 'p3', text: '"studying"' }), document.createTextNode(': ["ddd", "distributed-systems"]\n'),
      el('span', { class: 'p2', text: '}' }), document.createTextNode('\n'),
      el('span', { class: 'p1', text: '$ ' }), el('span', { class: 'terminal-cursor' })
    );
  }

  // — stack section —
  function renderStack(lang) {
    const grid = $('#stack-grid');
    grid.innerHTML = '';
    STACK[lang].forEach((group) => {
      const list = el('ul', { class: 'stack-list' },
        group.items.map((item) => el('li', {}, [el('span', { class: 'stack-item', text: item })])));
      grid.appendChild(el('div', { class: 'stack-group' }, [
        el('div', { class: 'stack-group-head' }, [
          el('span', { class: 'stack-dot' }),
          el('h3', { class: 'stack-group-title', text: group.name })
        ]),
        list
      ]));
    });
  }

  // — experience section —
  function renderExperience(lang, t) {
    const list = $('#exp-list');
    list.innerHTML = '';
    EXPERIENCE.forEach((job) => {
      const head = el('div', { class: 'exp-head' }, [
        el('h3', { class: 'exp-company', text: job.company })
      ]);
      if (job.current) {
        head.appendChild(el('span', { class: 'exp-badge-current', text: t.badgeCurrent }));
      }
      const points = el('ul', { class: 'exp-points' },
        job.points[lang].map((point) => el('li', { class: 'exp-point' }, [
          el('span', { class: 'exp-point-dot' }), el('span', { text: point })
        ])));
      const tech = el('div', { class: 'exp-tech' },
        job.tech.map((tc) => el('span', { class: 'exp-tech-tag', text: tc })));
      const article = el('article', { class: 'exp-item', 'data-reveal': '1' }, [
        el('div', {}, [
          head,
          el('p', { class: 'exp-role', text: job.role[lang] }),
          el('p', { class: 'exp-period', text: job.period[lang] }),
          el('p', { class: 'exp-place', text: job.place })
        ]),
        el('div', {}, [points, tech])
      ]);
      list.appendChild(article);
    });
  }

  // — projects section —
  function renderDcArch(lang) {
    const box = $('#dc-arch');
    box.innerHTML = '';
    DC_ARCH[lang].forEach((row) => {
      box.appendChild(el('div', { class: 'proj-arch-row' }, [
        el('span', { class: 'proj-arch-layer', text: row.layer }),
        el('span', { class: 'proj-arch-value', text: row.value })
      ]));
    });
  }

  function renderDcStack() {
    const box = $('#dc-stack');
    box.innerHTML = '';
    DC_STACK.forEach((tc) => box.appendChild(el('span', { class: 'proj-tech-tag', text: tc })));
  }

  function renderProjects(lang, t) {
    const grid = $('#proj-grid');
    grid.innerHTML = '';
    PROJECTS.forEach((p) => {
      const head = el('div', { class: 'proj-card-head' }, [
        el('h3', { class: 'proj-card-title', text: p.name }),
        el('span', { class: 'proj-visibility', text: p.visibility[lang] })
      ]);
      const tech = el('div', { class: 'proj-card-tech' },
        p.tech.map((tc) => el('span', { text: tc })));
      const children = [head, el('p', { class: 'proj-card-desc', text: p.desc[lang] }), tech];
      if (p.url) {
        children.push(el('a', { class: 'proj-card-link', href: p.url, target: '_blank', rel: 'noopener', text: t.viewRepo + ' →' }));
      }
      grid.appendChild(el('article', { class: 'proj-card', 'data-reveal': '1' }, children));
    });
  }

  // — engineering section —
  function renderLayers(lang) {
    const box = $('#eng-layers');
    box.innerHTML = '';
    const layers = LAYERS[lang];
    layers.forEach((layer, i) => {
      box.appendChild(el('div', { class: 'eng-layer' }, [
        el('span', { class: 'eng-layer-name', text: layer.name }),
        el('span', { class: 'eng-layer-note', text: layer.note })
      ]));
      if (i < layers.length - 1) {
        box.appendChild(el('div', { class: 'eng-arrow' }, [el('span', { text: '↓' })]));
      }
    });
  }

  function renderPrinciples(lang) {
    const grid = $('#eng-principles');
    grid.innerHTML = '';
    PRINCIPLES[lang].forEach((pr) => {
      grid.appendChild(el('div', { class: 'eng-principle' }, [
        el('p', { class: 'eng-principle-name', text: pr.name }),
        el('p', { class: 'eng-principle-note', text: pr.note })
      ]));
    });
  }

  // — github section —
  function ghDerived(lang, t) {
    const gh = state.gh;
    const dash = state.ghError ? '—' : '···';
    if (!gh) {
      return {
        stats: [
          { value: dash, label: t.ghReposLabel },
          { value: dash, label: 'Stars' },
          { value: dash, label: t.ghFollowersLabel },
          { value: dash, label: t.ghFollowingLabel }
        ],
        languages: [], repos: []
      };
    }
    const repos = gh.repos.filter((r) => !r.fork);
    const stars = repos.reduce((a, r) => a + (r.stargazers_count || 0), 0);
    const counts = {};
    repos.forEach((r) => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1; });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const max = top.length ? top[0][1] : 1;
    const fmt = (d) => new Date(d).toLocaleDateString(lang === 'PT' ? 'pt-BR' : 'en-GB', { day: '2-digit', month: 'short' });
    return {
      stats: [
        { value: String(gh.user.public_repos ?? '—'), label: t.ghReposLabel },
        { value: String(stars), label: 'Stars' },
        { value: String(gh.user.followers ?? '—'), label: t.ghFollowersLabel },
        { value: String(gh.user.following ?? '—'), label: t.ghFollowingLabel }
      ],
      languages: top.map(([name, count]) => ({ name, count: String(count), width: Math.round((count / max) * 100) + '%' })),
      repos: repos.slice(0, 7).map((r) => ({
        name: r.name,
        url: r.html_url,
        meta: [r.language, fmt(r.pushed_at || r.updated_at)].filter(Boolean).join(' · ')
      }))
    };
  }

  function renderGithub(lang, t) {
    const data = ghDerived(lang, t);

    const stats = $('#gh-stats');
    stats.innerHTML = '';
    data.stats.forEach((s) => {
      stats.appendChild(el('div', { class: 'gh-stat' }, [
        el('p', { class: 'gh-stat-value', text: s.value }),
        el('p', { class: 'gh-stat-label', text: s.label })
      ]));
    });

    const langs = $('#gh-languages');
    langs.innerHTML = '';
    if (data.languages.length) {
      data.languages.forEach((l) => {
        langs.appendChild(el('div', {}, [
          el('div', { class: 'gh-lang-head' }, [
            el('span', { class: 'gh-lang-name', text: l.name }),
            el('span', { class: 'gh-lang-count', text: l.count })
          ]),
          el('div', { class: 'gh-lang-bar' }, [
            el('div', { class: 'gh-lang-bar-fill', style: `width:${l.width}` })
          ])
        ]));
      });
    } else {
      langs.appendChild(el('p', { class: 'gh-empty', text: state.ghError ? '—' : '···' }));
    }

    const repos = $('#gh-repos');
    repos.innerHTML = '';
    if (data.repos.length) {
      data.repos.forEach((r) => {
        repos.appendChild(el('a', { class: 'gh-repo', href: r.url, target: '_blank', rel: 'noopener' }, [
          el('span', { class: 'gh-repo-name', text: r.name }),
          el('span', { class: 'gh-repo-meta', text: r.meta })
        ]));
      });
    } else {
      repos.appendChild(el('p', { class: 'gh-empty', text: state.ghError ? '—' : '···' }));
    }
  }

  async function loadGithub() {
    try {
      const [user, repos] = await Promise.all([
        fetch('https://api.github.com/users/' + GITHUB_USER).then((r) => r.ok ? r.json() : Promise.reject(r.status)),
        fetch('https://api.github.com/users/' + GITHUB_USER + '/repos?per_page=100&sort=updated').then((r) => r.ok ? r.json() : Promise.reject(r.status))
      ]);
      state.gh = { user, repos: Array.isArray(repos) ? repos : [] };
    } catch (e) {
      state.ghError = true;
    }
    renderGithub(state.lang, COPY[state.lang]);
  }

  // — scroll reveal —
  let io;
  function setupReveal() {
    const nodes = $$('[data-reveal]');
    const show = (elm) => elm.classList.add('is-visible');
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach(show);
      return;
    }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { show(entry.target); io.unobserve(entry.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    }
    nodes.forEach((elm) => {
      if (elm.dataset.revealDone === '1') { show(elm); return; }
      const r = elm.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95) { elm.dataset.revealDone = '1'; show(elm); }
      else io.observe(elm);
    });
    document.addEventListener('transitionend', (ev) => {
      const t = ev.target;
      if (t && t.dataset && t.dataset.reveal && t.classList.contains('is-visible')) t.dataset.revealDone = '1';
    }, true);
  }

  // — full render —
  function render() {
    const lang = state.lang;
    const t = COPY[lang];
    applyStaticCopy(t);
    $('#lang-btn').textContent = t.langLabel;
    renderStack(lang);
    renderExperience(lang, t);
    renderDcArch(lang);
    renderProjects(lang, t);
    renderLayers(lang);
    renderPrinciples(lang);
    renderGithub(lang, t);
    setupReveal();
  }

  function init() {
    $('#years').textContent = METRICS.years;
    $('#companies').textContent = METRICS.companies;
    $('#integrations').textContent = METRICS.integrations;
    $('#technologies').textContent = METRICS.technologies;
    $('#gh-user-link').textContent = '@' + GITHUB_USER;
    renderTerminal();

    $('#lang-btn').addEventListener('click', () => {
      state.lang = state.lang === 'EN' ? 'PT' : 'EN';
      saveLang(state.lang);
      render();
    });

    render();
    loadGithub();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
