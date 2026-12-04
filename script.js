(() => {
  document.querySelectorAll('.copy-email').forEach(button => {
    button.addEventListener('click', async () => {
      const status = document.querySelector('#copy-status');
      button.disabled = true;
      try {
        await navigator.clipboard.writeText(button.dataset.address);
        status.textContent = 'Copied: ' + button.dataset.address;
      } catch {
        const range = document.createRange();
        range.selectNodeContents(document.getElementById(button.dataset.target));
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = 'Automatic copy was unavailable. The address is selected for you to copy.';
      } finally {
        button.disabled = false;
      }
    });
  });
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
