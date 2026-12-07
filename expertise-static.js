(() => {
 const section = document.querySelector('body[data-page="expertise"] .skills-studio');
 if (!section) return;
 const filters = section.querySelector('.toolkit-filters');
 const buttons = [...filters.querySelectorAll('[data-tool-filter]')];
 const groups = [...section.querySelectorAll('[data-tool-group]')];
 filters.hidden = false;
 filters.addEventListener('click', event => {
  const selected = event.target.closest('[data-tool-filter]');
  if (!selected) return;
  buttons.forEach(button => button.setAttribute('aria-pressed', String(button === selected)));
  groups.forEach(group => { group.hidden = selected.dataset.toolFilter !== 'all' && selected.dataset.toolFilter !== group.dataset.toolGroup; });
 });
})();
