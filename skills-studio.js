(() => {
  const section = document.querySelector('.skills-studio');
  if (!section) return;
  const filters = section.querySelector('.toolkit-filters');
  const buttons = [...filters.querySelectorAll('button')];
  const groups = [...section.querySelectorAll('[data-tool-group]')];
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const hindi = document.documentElement.lang === 'hi';
  const motion = section.querySelector('.motion-toggle');
  const view = document.createElement('button');
  view.type = 'button';
  view.className = 'toolkit-view-toggle';
  section.querySelector('.toolkit-actions').prepend(view);
  let showAll = preference.matches;
  let paused = preference.matches;
  const rows = [];
  for (const [index, group] of groups.entries()) {
    const list = group.querySelector('.tool-grid');
    if (!list) continue;
    const heading = group.querySelector('h3');
    heading.id = `tool-row-label-${index}`;
    const viewport = document.createElement('div');
    viewport.className = 'tool-marquee';
    viewport.tabIndex = 0;
    viewport.setAttribute('role', 'region');
    viewport.setAttribute('aria-labelledby', heading.id);
    const track = document.createElement('div');
    track.className = 'tool-track';
    const copy = list.cloneNode(true);
    copy.classList.add('tool-copy');
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    list.replaceWith(viewport);
    viewport.append(track);
    track.append(list, copy);
    rows.push(viewport);
  }
  const measure = () => rows.forEach(row => {
    const width = row.parentElement.clientWidth;
    if (!width) return;
    row.style.setProperty('--marquee-width', `${width}px`);
    row.style.setProperty('--marquee-duration', `${Math.max(34, width / 19)}s`);
  });
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure);
    rows.forEach(row => observer.observe(row));
  }
  function sync() {
    section.classList.toggle('tools-moving', !showAll && !preference.matches);
    section.classList.toggle('motion-paused', paused);
    document.documentElement.toggleAttribute('data-motion-paused', paused);
    motion.hidden = showAll || preference.matches;
    motion.setAttribute('aria-pressed', String(paused));
    const label = hindi ? (paused ? 'गति चलाएँ' : 'गति रोकें') : (paused ? 'Play motion' : 'Pause motion');
    motion.textContent = `${label} ${paused ? '▷' : 'Ⅱ'}`;
    view.setAttribute('aria-pressed', String(showAll));
    view.textContent = hindi ? (showAll ? 'चलती पंक्तियाँ देखें' : 'सभी टूल देखें') : (showAll ? 'Show moving rows' : 'Show all tools');
    view.disabled = preference.matches;
    if (preference.matches) view.textContent = hindi ? 'सभी टूल दिखाए गए हैं' : 'All tools shown';
    rows.forEach(row => row.tabIndex = showAll ? -1 : 0);
    measure();
  }
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('[data-tool-filter]');
    if (!button) return;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    groups.forEach(group => { group.hidden = button.dataset.toolFilter !== 'all' && button.dataset.toolFilter !== group.dataset.toolGroup; });
    measure();
  });
  motion.addEventListener('click', () => { paused = !paused; sync(); });
  view.addEventListener('click', () => { showAll = !showAll; sync(); });
  preference.addEventListener('change', event => { showAll = event.matches; paused = event.matches; sync(); });
  sync();
})();
