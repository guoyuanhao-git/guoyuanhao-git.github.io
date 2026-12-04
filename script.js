(() => {
  const toggle = document.querySelector('#language');
  function setLanguage(lang) {
    const zh = lang === 'zh';
    document.documentElement.lang = zh ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-en][data-zh]').forEach(el => { el.textContent = el.dataset[lang]; });
    toggle.textContent = zh ? 'EN' : '中文';
    toggle.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
    try { localStorage.setItem('yh-language', lang); } catch {}
  }
  toggle.addEventListener('click', () => setLanguage(document.documentElement.lang === 'en' ? 'zh' : 'en'));
  try { const saved = localStorage.getItem('yh-language'); if (saved === 'zh') setLanguage(saved); } catch {}
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
