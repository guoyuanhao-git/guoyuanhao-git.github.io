(() => {
  const toggle = document.querySelector('#language');
  const emailAddress = button => document.getElementById(button.dataset.target).textContent.trim();
  function setLanguage(lang) {
    const zh = lang === 'zh';
    document.documentElement.lang = zh ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-en][data-zh]').forEach(el => { el.textContent = el.dataset[lang]; });
    toggle.textContent = zh ? 'EN' : '中文';
    toggle.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
    document.querySelectorAll('.copy-email').forEach(button => {
      button.setAttribute('aria-label', (zh ? '复制邮箱地址：' : 'Copy email address: ') + emailAddress(button));
    });
    document.querySelector('#copy-status').textContent = '';
    try { localStorage.setItem('yh-language', lang); } catch {}
  }
  toggle.addEventListener('click', () => setLanguage(document.documentElement.lang === 'en' ? 'zh' : 'en'));
  try { const saved = localStorage.getItem('yh-language'); if (saved === 'zh') setLanguage(saved); } catch {}
  document.querySelectorAll('.copy-email').forEach(button => {
    button.addEventListener('click', async () => {
      const status = document.querySelector('#copy-status');
      const address = emailAddress(button);
      button.disabled = true;
      try {
        await navigator.clipboard.writeText(address);
        const zh = document.documentElement.lang === 'zh-CN';
        status.textContent = (zh ? '已复制：' : 'Copied: ') + address;
      } catch {
        const range = document.createRange();
        range.selectNodeContents(document.getElementById(button.dataset.target));
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        const zh = document.documentElement.lang === 'zh-CN';
        status.textContent = zh ? '自动复制未成功，已选中邮箱，请手动复制。' : 'Automatic copy was unavailable. The address is selected for you to copy.';
      } finally {
        button.disabled = false;
      }
    });
  });
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
