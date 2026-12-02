/* =========================================================
   Camila Villafañe — Portfolio · interacciones
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var EN = window.I18N_EN || {};
  var ES_EXTRA = window.I18N_ES_EXTRA || {};
  var STORAGE_KEY = 'lang';
  var currentLang = 'es';

  /* ---------- Idioma ---------- */

  // Guardamos el texto original (español) de cada elemento traducible
  var textNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  textNodes.forEach(function (el) { el.__es = el.innerHTML; });

  var attrNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-attr]'));
  attrNodes.forEach(function (el) {
    el.__esAttr = {};
    parseAttrSpec(el).forEach(function (p) { el.__esAttr[p.attr] = el.getAttribute(p.attr); });
  });

  var metaDesc = document.querySelector('meta[name="description"]');
  var ES_META = { title: document.title, description: metaDesc ? metaDesc.getAttribute('content') : '' };

  function parseAttrSpec(el) {
    return el.getAttribute('data-i18n-attr').split(';').map(function (pair) {
      var i = pair.indexOf(':');
      return { attr: pair.slice(0, i).trim(), key: pair.slice(i + 1).trim() };
    }).filter(function (p) { return p.attr && p.key; });
  }

  function t(key) {
    if (currentLang === 'en') return EN[key];
    return ES_EXTRA[key];
  }

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    var isEn = currentLang === 'en';

    textNodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      el.innerHTML = isEn && EN[key] != null ? EN[key] : el.__es;
    });
    attrNodes.forEach(function (el) {
      parseAttrSpec(el).forEach(function (p) {
        var v = isEn && EN[p.key] != null ? EN[p.key] : el.__esAttr[p.attr];
        if (v != null) el.setAttribute(p.attr, v);
      });
    });

    root.lang = currentLang;
    document.title = isEn ? EN['meta.title'] : ES_META.title;
    if (metaDesc) metaDesc.setAttribute('content', isEn ? EN['meta.description'] : ES_META.description);

    var sw = document.querySelector('.lang-switch');
    if (sw) sw.setAttribute('data-active', currentLang);
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === currentLang));
    });

    updateMenuLabel();
    root.classList.remove('lang-pending');
  }

  function setLang(lang, animate) {
    if (lang === currentLang) return;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    try {
      var url = new URL(location.href);
      if (lang === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) {}

    if (!animate || reduceMotion()) { applyLang(lang); return; }
    root.classList.add('is-switching');
    setTimeout(function () {
      applyLang(lang);
      requestAnimationFrame(function () { root.classList.remove('is-switching'); });
    }, 220);
  }

  function initialLang() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'en' || q === 'es') return q;
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'es') return saved;
    } catch (e) {}
    var nav = (navigator.language || 'es').toLowerCase();
    return nav.indexOf('es') === 0 ? 'es' : 'en';
  }

  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); });
  });

  function reduceMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* ---------- Header y menú móvil ---------- */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.menu-toggle');
  var links = document.getElementById('nav-links');

  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 12); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function updateMenuLabel() {
    if (!toggle) return;
    var open = toggle.getAttribute('aria-expanded') === 'true';
    var label = open ? t('nav.menuClose') : (currentLang === 'en' ? EN['nav.menu'] : 'Abrir menú');
    if (label) toggle.setAttribute('aria-label', label);
  }

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    links.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    updateMenuLabel();
  }

  if (toggle && links) {
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    links.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });
  }

  /* ---------- Sección activa en el menú ---------- */
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  if ('IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navAnchors.forEach(function (a) {
          var active = a.getAttribute('href') === '#' + id;
          a.classList.toggle('is-active', active);
          if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navAnchors.forEach(function (a) {
      var s = document.querySelector(a.getAttribute('href'));
      if (s) sectionObserver.observe(s);
    });
  }

  /* ---------- Animaciones de aparición ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  // Pequeño escalonado entre elementos hermanos
  reveals.forEach(function (el) {
    var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains('reveal'); });
    var i = siblings.indexOf(el);
    if (i > 0) el.style.setProperty('--d', Math.min(i * 0.07, 0.42) + 's');
  });

  if ('IntersectionObserver' in window && !reduceMotion()) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Contadores ---------- */
  var counters = document.querySelectorAll('.count[data-count]');
  if ('IntersectionObserver' in window && !reduceMotion()) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countObserver.unobserve(entry.target);
        animateCount(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { countObserver.observe(c); });
  }

  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var start = performance.now();
    var duration = 1400;
    function frame(now) {
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Copiar email ---------- */
  var toast = document.querySelector('.toast');
  var toastTimer;
  function showToast(msg) {
    if (!toast || !msg) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 2400);
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () { showToast(t('contact.copied')); };
      var fail = function () { showToast(t('contact.copyFail')); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fail);
      } else {
        try {
          var ta = document.createElement('textarea');
          ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select();
          document.execCommand('copy') ? done() : fail();
          document.body.removeChild(ta);
        } catch (e) { fail(); }
      }
    });
  });

  /* ---------- Año del footer ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Inicio ---------- */
  var lang = initialLang();
  if (lang === 'en') applyLang('en'); else { currentLang = 'es'; root.classList.remove('lang-pending'); var sw = document.querySelector('.lang-switch'); if (sw) sw.setAttribute('data-active', 'es'); }
})();
