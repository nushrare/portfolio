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
    toggle.innerHTML = `<svg class="celestial-emblem" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
<defs><linearGradient id="celestial-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff1b9"/><stop offset=".45" stop-color="#edbf70"/><stop offset="1" stop-color="#af7337"/></linearGradient></defs>
<g class="celestial-sun"><g class="sun-rays" fill="url(#celestial-gold)"><path transform="rotate(0.0 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="1"/><path transform="rotate(22.5 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="0.65"/><path transform="rotate(45.0 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="1"/><path transform="rotate(67.5 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="0.65"/><path transform="rotate(90.0 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="1"/><path transform="rotate(112.5 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="0.65"/><path transform="rotate(135.0 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="1"/><path transform="rotate(157.5 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="0.65"/><path transform="rotate(180.0 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="1"/><path transform="rotate(202.5 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="0.65"/><path transform="rotate(225.0 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="1"/><path transform="rotate(247.5 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="0.65"/><path transform="rotate(270.0 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="1"/><path transform="rotate(292.5 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="0.65"/><path transform="rotate(315.0 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="1"/><path transform="rotate(337.5 32 32)" d="M30.3 18 C28.8 14.2 33.2 11.8 32 5.5 C37.1 12.3 34.6 14.9 33.7 18 Z" opacity="0.65"/></g><circle cx="32" cy="32" r="13" fill="url(#celestial-gold)"/><circle cx="32" cy="32" r="10.5" fill="none" stroke="#815128" stroke-width=".55" opacity=".7"/><path d="M27 31 Q28.5 29.5 30 31 M34 31 Q35.5 29.5 37 31 M29 36 Q32 38 35 36" fill="none" stroke="#815128" stroke-linecap="round" stroke-width=".8" opacity=".7"/></g>
<g class="celestial-moon"><path d="M41 9 C19 9 10 29 19 44 C27 57 46 56 54 40 C44 46 32 40 29 30 C26 20 32 12 41 9Z" fill="url(#celestial-gold)"/><path d="M31 13 C17 21 18 39 30 47" fill="none" stroke="#fff3c8" stroke-width=".65" opacity=".8"/><g fill="#a56e34" opacity=".65"><circle cx="22" cy="27" r="1.15"/><circle cx="24" cy="38" r=".8"/><circle cx="35" cy="47" r="1"/></g><path class="moon-star" d="M46 15 Q46 21 40 21 Q46 21 46 27 Q46 21 52 21 Q46 21 46 15Z" fill="#fff0b5"/><circle cx="53" cy="32" r=".9" fill="#e5b66b"/><circle cx="35" cy="8" r=".7" fill="#e5b66b"/></g>
</svg>`;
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
      try { localStorage.setItem('anushka-theme', choice); } catch {}
      sync();
    });
    toggle.addEventListener('animationend', () => toggle.classList.remove('celestial-turn'));
    system.addEventListener('change', sync);
    sync();
  });
})();
