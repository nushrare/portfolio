(() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  let choice = null;
  try { choice = localStorage.getItem('anushka-theme'); } catch {}
  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }
  apply(choice === 'light' || choice === 'dark' ? choice : system.matches ? 'dark' : 'light');
  system.addEventListener('change', () => {
    if (!choice) apply(system.matches ? 'dark' : 'light');
  });
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;
    function sync() {
      const dark = document.documentElement.dataset.theme === 'dark';
      toggle.setAttribute('aria-pressed', String(dark));
      toggle.setAttribute('aria-label', dark ? 'Switch to light appearance' : 'Switch to dark appearance');
      toggle.title = dark ? 'Light appearance' : 'Dark appearance';
    }
    toggle.addEventListener('click', () => {
      choice = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(choice);
      try { localStorage.setItem('anushka-theme', choice); } catch {}
      sync();
    });
    system.addEventListener('change', sync);
    sync();
  });
})();
