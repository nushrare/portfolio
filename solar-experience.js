(() => {
  const hero = document.querySelector('.landing');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const aperture = document.createElement('div');
  aperture.className = 'solar-aperture';
  aperture.setAttribute('aria-hidden', 'true');
  const atmosphere = document.createElement('div');
  atmosphere.className = 'solar-atmosphere';
  atmosphere.setAttribute('aria-hidden', 'true');
  hero.prepend(aperture, atmosphere);
  const lotusDust = document.querySelector('.lotus-dust');
  for (let index = 0; index < 18; index += 1) {
    const mote = document.createElement('span');
    mote.style.cssText = `--x:${(index * 31) % 100}%;--drift:${index % 2 ? -9 : 9}px;--duration:${3.5 + index % 5 * .6}s;--delay:-${index * .41}s;--size:${index % 5 === 0 ? 2 : 1}px`;
    lotusDust.append(mote);
  }

  for (let index = 0; index < 28; index += 1) {
    const dust = document.createElement('span');
    dust.className = 'solar-dust';
    dust.style.cssText = `left:${(index * 37.7 + 9) % 100}%;top:${(index * 23.3 + 11) % 94}%;--size:${index % 4 === 0 ? 2 : 1}px;--opacity:${.12 + index % 5 * .06};--duration:${7 + index % 6}s;--delay:-${index % 9}s`;
    atmosphere.append(dust);
  }

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let frame = 0;

  function updateLight() {
    currentX += (targetX - currentX) * .065;
    currentY += (targetY - currentY) * .065;
    hero.style.setProperty('--light-x', `${currentX.toFixed(2)}px`);
    hero.style.setProperty('--light-y', `${currentY.toFixed(2)}px`);
    frame = 0;
    if (Math.abs(targetX - currentX) + Math.abs(targetY - currentY) > .1) {
      frame = requestAnimationFrame(updateLight);
    }
  }

  function scheduleLight() {
    if (!frame) frame = requestAnimationFrame(updateLight);
  }

  hero.addEventListener('pointermove', (event) => {
    if (reducedMotion.matches || !finePointer.matches) return;
    const bounds = hero.getBoundingClientRect();
    targetX = ((event.clientX - bounds.left) / bounds.width - .5) * 30;
    targetY = ((event.clientY - bounds.top) / bounds.height - .5) * 22;
    scheduleLight();
  }, {passive: true});

  hero.addEventListener('pointerleave', () => {
    targetX = 0;
    targetY = 0;
    scheduleLight();
  });

  let scrollFrame = 0;
  function updateDeparture() {
    const bounds = hero.getBoundingClientRect();
    const progress = reducedMotion.matches ? 0 : Math.min(1, Math.max(0, -bounds.top / bounds.height));
    hero.style.setProperty('--departure', progress.toFixed(3));
    scrollFrame = 0;
  }
  window.addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateDeparture);
  }, {passive: true});
  updateDeparture();

  const reveals = document.querySelectorAll('.project-feature, .project-grid article');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    }, {threshold: .08});
    reveals.forEach((element) => {
      element.classList.add('solar-reveal');
      observer.observe(element);
    });
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) {
        reveals.forEach(element => element.classList.add('is-visible'));
        observer.disconnect();
        targetX = targetY = 0;
        scheduleLight();
        updateDeparture();
      }
    });
  }
})();
