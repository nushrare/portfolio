(() => {
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const fineHover = matchMedia('(hover: hover) and (pointer: fine)');
 let active = null, focusedCard = null;
 const cleanups = [];
 document.querySelectorAll('article[data-preview]').forEach(card => {
  const link = card.querySelector('.card-art');
  if (!link) return;
  let hovered = false, focused = false, attempted = false, video = null, timer;
  function stop(reset = false) {
   clearTimeout(timer); link.classList.remove('is-previewing'); link.querySelector('.preview-label')?.remove();
   if (video) { video.pause(); video.removeAttribute('src'); video.load(); video.remove(); video = null; }
   if (active === stop) active = null;
   if (reset) attempted = false;
  }
  function start() {
   if (link.closest('[data-dragging=true],[data-pointer-down=true]') || reduced.matches || attempted || card.closest('li')?.hidden || document.hidden) return;
   attempted = true;
   timer = setTimeout(() => {
    if (link.closest('[data-dragging=true],[data-pointer-down=true]') || reduced.matches || (!hovered && !focused) || document.hidden || (focusedCard && focusedCard !== card)) return;
    if (active) active(); active = stop;
    const player = document.createElement('video'); video = player;
    player.className = 'project-preview'; player.muted = true; player.defaultMuted = true;
    player.playsInline = true; player.preload = 'none'; player.tabIndex = -1;
    player.setAttribute('aria-hidden', 'true'); player.setAttribute('muted', '');
    player.disablePictureInPicture = true; player.src = card.dataset.preview;
    player.addEventListener('playing', () => { if (video === player) link.classList.add('is-previewing'); }, {once:true});
    player.addEventListener('ended', () => stop(), {once:true});
    player.addEventListener('error', () => stop(), {once:true});
    link.append(player);
    if (card.dataset.previewLabel) { const label = document.createElement('span'); label.className = 'preview-label'; label.textContent = card.dataset.previewLabel; label.setAttribute('aria-hidden','true'); link.append(label); }
    try { const playing = player.play(); if (playing?.catch) playing.catch(() => { if (video === player) stop(); }); }
    catch { stop(); }
   }, 160);
  }
  card.addEventListener('mousemove', () => { if (!fineHover.matches || hovered) return; hovered = true; if (!focusedCard || focusedCard === card) start(); });
  card.addEventListener('mouseleave', () => { hovered = false; if (!focused) stop(true); });
  card.addEventListener('focusin', event => { if (!event.target.matches(':focus-visible')) return; const newlyFocused = !focused; focused = true; focusedCard = card; if (newlyFocused && !video) attempted = false; if (active && active !== stop) active(); start(); });
  card.addEventListener('focusout', event => { if (card.contains(event.relatedTarget)) return; focused = false; if (focusedCard === card) focusedCard = null; if (!hovered) stop(true); });
  // Filtering a card out stops any active preview immediately.
  new MutationObserver(() => { if (card.closest('li')?.hidden) { hovered = focused = false; stop(true); } }).observe(card.closest('li'), {attributes:true,attributeFilter:['hidden']});
  cleanups.push(() => { hovered = focused = false; stop(true); });
 });
 document.addEventListener('project-preview-stop', () => { focusedCard = null; cleanups.forEach(stop => stop()); });
 const stopAll = () => { focusedCard = null; cleanups.forEach(stop => stop()); };
 reduced.addEventListener('change', stopAll);
 fineHover.addEventListener('change', stopAll);
 document.addEventListener('visibilitychange', () => { if (document.hidden) stopAll(); });
 window.addEventListener('pagehide', stopAll);
})();
