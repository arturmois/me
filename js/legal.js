/* Legal pages — language toggle only. All content is already in the DOM in both
   languages (see css/legal.css); this script never injects or removes text, so
   the pages stay fully readable with JavaScript disabled. */
(function () {
  'use strict';

  var KEY = 'am-lang';
  var root = document.documentElement;

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function persist(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode */ }
  }

  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.lang = lang === 'pt' ? 'pt-BR' : 'en';
    var btn = document.getElementById('lang-btn');
    if (btn) {
      btn.textContent = lang === 'pt' ? 'EN' : 'PT';
      btn.setAttribute('aria-label', lang === 'pt' ? 'Switch to English' : 'Mudar para português');
    }
  }

  var initial = stored();
  if (!initial) {
    initial = (navigator.language || 'en').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en';
  }
  apply(initial);

  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-lang'));
    var btn = document.getElementById('lang-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-lang') === 'pt' ? 'en' : 'pt';
      apply(next);
      persist(next);
    });
  });
})();
