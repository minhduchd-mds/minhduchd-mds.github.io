/* Preserve explorer filter when leaving a detail page. */
(() => {
  let saved;
  try { saved = JSON.parse(sessionStorage.getItem('project2027-filters') || '{}'); } catch { return; }
  if (!saved || typeof saved !== 'object') return;
  const group = ['All','Featured','Figma','Design','Research','System','Tools'].includes(saved.group) ? saved.group : 'All';
  const q = typeof saved.q === 'string' ? saved.q.slice(0,120) : '';
  for (const a of document.querySelectorAll('a[href="../#projects"]')) {
    const url = new URL('../', location.href);
    if (group !== 'All') url.searchParams.set('group', group);
    if (q) url.searchParams.set('q', q);
    url.hash = 'projects';
    a.href = url.href;
  }
})();
