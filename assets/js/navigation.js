function initNavigation() {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');

  if (!burger || !nav) return;

  burger.addEventListener('click', () => {
    const isOpen = burger.classList.toggle('is-open');
    nav.classList.toggle('is-open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      burger.click();
      burger.focus();
    }
  });
}

document.addEventListener('DOMContentLoaded', initNavigation);

function initLanguage() {
  const wrap = document.querySelector('.lang-wrap');
  const btn = document.querySelector('.lang-btn');
  const dropdown = document.querySelector('.lang-dropdown');
  if (!wrap || !btn || !dropdown) return;

  const translations = window.TRANSLATIONS || {};

  function apply(lang) {
    // set document title and meta description
    try {
      if (!window.__origTitle) window.__origTitle = document.title;
      if (!window.__origMetaDesc) {
        const meta = document.querySelector('meta[name="description"]');
        window.__origMetaDesc = meta ? meta.getAttribute('content') : '';
      }
      if (lang === 'ru') {
        document.title = window.__origTitle || document.title;
        const meta = document.querySelector('meta[name="description"]') || (function(){const m=document.createElement('meta');m.name='description';document.head.appendChild(m);return m;}());
        meta.setAttribute('content', window.__origMetaDesc || '');
      } else {
        const mapp = translations[lang] || {};
        const title = mapp['meta.' + document.body.dataset.page + '.title'] || mapp['meta.title'];
        if (title) document.title = title;
        const meta = document.querySelector('meta[name="description"]') || (function(){const m=document.createElement('meta');m.name='description';document.head.appendChild(m);return m;}());
        if (mapp['meta.description']) meta.setAttribute('content', mapp['meta.description']);
      }
    } catch (e) { /* ignore meta errors */ }
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      if (lang === 'ru') {
        // revert to original content saved in data-orig or innerHTML
        const orig = el.getAttribute('data-orig');
        if (orig !== null) {
          el.innerHTML = orig;
        }
        return;
      }
      const map = translations[lang] || {};
      const val = map[key];
      if (val !== undefined) {
        // maintain innerHTML when value contains HTML
        el.innerHTML = val.replace(/\n/g, '<br>');
      }
    });

    // nav links and order button
    const navMap = { 'nav.about': 0, 'nav.menu': 1, 'nav.locations': 2, 'nav.contacts': 3 };
    Object.keys(navMap).forEach(k => {
      const idx = navMap[k];
      const link = document.querySelectorAll('.nav-list .nav-link')[idx];
      if (!link) return;
      if (lang === 'ru') {
        const orig = link.getAttribute('data-orig');
        if (orig) link.textContent = orig;
      } else {
        const v = translations[lang][k];
        if (v) link.textContent = v;
      }
    });

    const orderBtn = document.querySelector('.btn-order');
    if (orderBtn) {
      if (lang === 'ru') {
        const orig = orderBtn.getAttribute('data-orig');
        if (orig) orderBtn.textContent = orig;
      } else {
        const v = translations[lang]['btn.order'];
        if (v) orderBtn.textContent = v;
      }
    }

    btn.textContent = lang.toUpperCase();
    document.documentElement.lang = lang;
    localStorage.setItem('site_lang', lang);
    document.dispatchEvent(new CustomEvent('langchange'));
  }

  // save original texts
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (!el.hasAttribute('data-orig')) el.setAttribute('data-orig', el.innerHTML);
  });
  document.querySelectorAll('.nav-list .nav-link').forEach(link => {
    if (!link.hasAttribute('data-orig')) link.setAttribute('data-orig', link.textContent);
  });
  const orderBtn = document.querySelector('.btn-order');
  if (orderBtn && !orderBtn.hasAttribute('data-orig')) orderBtn.setAttribute('data-orig', orderBtn.textContent);

  // handlers
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    wrap.classList.toggle('is-open');
    const exp = wrap.classList.contains('is-open');
    btn.setAttribute('aria-expanded', exp ? 'true' : 'false');
  });

  dropdown.querySelectorAll('button[data-lang]').forEach(b => {
    b.addEventListener('click', () => {
      const lang = b.getAttribute('data-lang');
      wrap.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      apply(lang);
    });
  });

  // close when clicking outside
  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target)) {
      wrap.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  // init from storage
  // order: ?lang=en in the link, then the saved choice, then the browser language
  const known = ['ru', 'en', 'tr'];
  const browser = (navigator.language || '').slice(0, 2);
  const fallback = browser === 'kk' ? 'ru' : known.includes(browser) ? browser : 'en';
  const wanted = [new URLSearchParams(location.search).get('lang'), localStorage.getItem('site_lang')];
  apply(wanted.find(l => known.includes(l)) || fallback);
}

document.addEventListener('DOMContentLoaded', initLanguage);