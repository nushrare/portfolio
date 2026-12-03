(() => {
  const section = document.querySelector('.skills-studio');
  if (!section) return;
  const selector = section.querySelector('.skills-selector');
  const tabs = [...selector.querySelectorAll('[data-skill-tab]')];
  const panels = [...section.querySelectorAll('[data-skill-panel]')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  selector.hidden = false;
  selector.setAttribute('role', 'tablist');
  selector.setAttribute('aria-orientation', 'vertical');
  section.querySelector('.skills-stage').classList.add('is-interactive');
  tabs.forEach(tab => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', `skill-panel-${tab.dataset.skillTab}`);
  });
  panels.forEach(panel => {
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `skill-tab-${panel.dataset.skillPanel}`);
    panel.tabIndex = 0;
  });

  function selectTab(tab, animate = true) {
    for (const control of tabs) {
      const selected = control === tab;
      control.setAttribute('aria-selected', String(selected));
      control.tabIndex = selected ? 0 : -1;
    }
    for (const panel of panels) {
      panel.hidden = panel.dataset.skillPanel !== tab.dataset.skillTab;
      if (!panel.hidden && animate && !reducedMotion.matches) {
        panel.getAnimations().forEach(animation => animation.cancel());
        panel.animate([{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'translateY(0)'}], {
          duration: 350,
          easing: 'cubic-bezier(.2,.75,.25,1)'
        });
      }
    }
  }

  selector.addEventListener('click', event => {
    const tab = event.target.closest('[data-skill-tab]');
    if (tab && tab.getAttribute('aria-selected') !== 'true') selectTab(tab);
  });
  selector.addEventListener('keydown', event => {
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) return;
    let next;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight': next = (current + 1) % tabs.length; break;
      case 'ArrowUp':
      case 'ArrowLeft': next = (current - 1 + tabs.length) % tabs.length; break;
      case 'Home': next = 0; break;
      case 'End': next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    tabs[next].focus({preventScroll: true});
    selectTab(tabs[next]);
  });
  selectTab(tabs[0], false);
})();
