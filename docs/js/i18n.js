/* Cinderfolio shared bilingual engine (EN default, 中文 toggle, persisted) */
(function () {
  const STORAGE_KEY = 'cinderfolio_lang';
  const listeners = [];

  function getInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (_) {}
    return 'en';
  }

  let currentLang = getInitialLang();

  function applyDom(lang) {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
    document.querySelectorAll('[data-en]').forEach((el) => {
      const text = lang === 'zh' && el.dataset.zh ? el.dataset.zh : el.dataset.en;
      if (el.dataset.html === 'true') {
        el.innerHTML = text;
      } else {
        el.textContent = text;
      }
    });
    document.querySelectorAll('[data-placeholder-en]').forEach((el) => {
      el.placeholder =
        lang === 'zh' && el.dataset.placeholderZh
          ? el.dataset.placeholderZh
          : el.dataset.placeholderEn;
    });
    const toggleBtn = document.getElementById('langToggle');
    if (toggleBtn) {
      toggleBtn.textContent = lang === 'zh' ? 'EN' : '中文';
      toggleBtn.setAttribute(
        'aria-label',
        lang === 'zh' ? 'Switch to English' : '切换为简体中文'
      );
    }
  }

  function setLang(lang) {
    currentLang = lang === 'zh' ? 'zh' : 'en';
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {}
    applyDom(currentLang);
    listeners.forEach((fn) => {
      try {
        fn(currentLang);
      } catch (_) {}
    });
  }

  function toggleLang() {
    setLang(currentLang === 'en' ? 'zh' : 'en');
  }

  function onLangChange(fn) {
    listeners.push(fn);
  }

  function t(en, zh) {
    return currentLang === 'zh' ? zh : en;
  }

  function showToast(msg) {
    let toast = document.getElementById('cfToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'cfToast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  window.Cinderfolio = {
    getLang: () => currentLang,
    setLang,
    toggleLang,
    onLangChange,
    t,
    showToast,
  };

  document.addEventListener('DOMContentLoaded', () => {
    applyDom(currentLang);
    const btn = document.getElementById('langToggle');
    if (btn) btn.addEventListener('click', toggleLang);
  });
})();
