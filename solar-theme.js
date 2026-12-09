(() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  let choice = null;
  try { choice = sessionStorage.getItem('anushka-theme-session-v1'); } catch {}
  if (choice !== 'light' && choice !== 'dark') choice = null;
  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.documentElement.dataset.themeSource = choice ? 'session' : 'system';
  }
  apply(choice === 'light' || choice === 'dark' ? choice : system.matches ? 'dark' : 'light');
  system.addEventListener('change', () => {
    if (!choice) apply(system.matches ? 'dark' : 'light');
  });
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;
    toggle.innerHTML = '<span class="celestial-pair" aria-hidden="true"><img class="celestial-sun" src="assets/surya-gold.svg" alt="" width="44" height="44"><img class="celestial-moon" src="assets/chandra-gold.svg" alt="" width="44" height="44"></span>';
    function sync() {
      const dark = document.documentElement.dataset.theme === 'dark';
      toggle.setAttribute('aria-pressed', String(dark));
      const hindi = document.documentElement.lang === 'hi';
      const label = hindi
        ? dark ? 'उजली थीम चुनें' : 'गहरी थीम चुनें'
        : dark ? 'Switch to light appearance' : 'Switch to dark appearance';
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
    }
    toggle.addEventListener('click', () => {
      choice = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      toggle.classList.remove('celestial-turn');
      apply(choice);
      requestAnimationFrame(() => toggle.classList.add('celestial-turn'));
      try { sessionStorage.setItem('anushka-theme-session-v1', choice); } catch {}
      sync();
    });
    toggle.addEventListener('animationend', () => toggle.classList.remove('celestial-turn'));
    system.addEventListener('change', sync);
    sync();
  });
})();
