(() => {
  const section = document.querySelector('.skills-studio');
  if (!section) return;
  const filters = section.querySelector('.toolkit-filters');
  const buttons = [...filters.querySelectorAll('button')];
  const groups = [...section.querySelectorAll('[data-tool-group]')];
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('[data-tool-filter]');
    if (!button) return;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    groups.forEach(group => { group.hidden = button.dataset.toolFilter !== 'all' && button.dataset.toolFilter !== group.dataset.toolGroup; });
  });
  const motion = section.querySelector('.motion-toggle');
  motion.hidden = false;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const hindi = document.documentElement.lang === 'hi';
  function setPaused(paused) {
    section.classList.toggle('motion-paused', paused);
    motion.setAttribute('aria-pressed', String(paused));
    const label = hindi ? (paused ? 'गति चलाएँ' : 'गति रोकें') : (paused ? 'Play motion' : 'Pause motion');
    motion.innerHTML = `${label} <span aria-hidden="true">${paused ? '▷' : 'Ⅱ'}</span>`;
  }
  setPaused(preference.matches);
  motion.addEventListener('click', () => setPaused(motion.getAttribute('aria-pressed') !== 'true'));
  preference.addEventListener('change', event => setPaused(event.matches));
})();
