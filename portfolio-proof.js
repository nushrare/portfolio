/* A same-page Search result changes only the fragment, so no navigation unloads the panel. */
document.querySelector('#search-results')?.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const destination = new URL(link.href, location.href);
  if (destination.origin === location.origin && destination.pathname === location.pathname && destination.hash) {
    const panel = link.closest('dialog');
    if (panel?.open) panel.close();
  }
});
