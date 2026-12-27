'use strict';
const $ = selector => document.querySelector(selector);
const cards = [...document.querySelectorAll('.card')];
const filters = [...document.querySelectorAll('[data-filter]')];
const search = $('#search');
const dialog = $('#preview');
const form = $('#controls');
let active = 'All';

function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd').toLowerCase();
}
function matches(card, group) {
  return card.dataset.tags.split(' ').includes(group);
}
function render(save = true) {
  const terms = normalize(search.value.trim()).split(/\s+/);
  let count = 0;
  for (const card of cards) {
    const content = normalize(card.querySelector('.copy').textContent + ' ' + card.dataset.tags);
    card.hidden = !matches(card, active) || !terms.every(term => content.includes(term));
    if (!card.hidden) count++;
  }
  $('#group').value = active;
  for (const b of filters) b.setAttribute('aria-pressed', String(b.dataset.filter === active));
  $('#result').textContent = count + ' / ' + cards.length + ' dự án';
  $('#empty').hidden = count !== 0;
  $('#clear').hidden = !count || (active === 'All' && !search.value);
  if (save) {
    try { sessionStorage.setItem('project2027-filters', JSON.stringify({group: active, q: search.value})); } catch {}
    const url = new URL(location.href);
    if (active === 'All') url.searchParams.delete('group');
    else url.searchParams.set('group', active);
    if (search.value) url.searchParams.set('q', search.value);
    else url.searchParams.delete('q');
    url.hash = 'projects';
    if (location.protocol !== 'file:') history.replaceState(history.state, '', url);
  }
}
function restore() {
  const params = new URLSearchParams(location.search);
  active = filters.find(b => b.dataset.filter === params.get('group'))?.dataset.filter || 'All';
  search.value = params.get('q') || '';
  render(false);
}
for (const b of filters) {
  b.querySelector('span').textContent = cards.filter(c => matches(c, b.dataset.filter)).length;
  $('#group').add(new Option(b.firstChild.textContent.trim() + ' (' + b.querySelector('span').textContent + ')', b.dataset.filter));
  b.addEventListener('click', () => {
    active = b.dataset.filter;
    render();
  });
}
$('#group').addEventListener('change', event => {
  active = event.target.value;
  render();
});
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('reset', event => {
  event.preventDefault();
  active = 'All';
  search.value = '';
  render();
  search.focus();
});
search.addEventListener('input', () => render());
window.addEventListener('popstate', restore);
window.addEventListener('pageshow', restore);
restore();
form.hidden = false;
for (const card of cards) {
  card.querySelector('a').addEventListener('click', () => {try { sessionStorage.setItem('project2027-filters', JSON.stringify({group: active, q: search.value})); } catch {}});
}

for (const card of cards) {
  const button = card.querySelector('.quick');
  if (!dialog.showModal) continue;
  button.hidden = false;
  button.addEventListener('click', () => {
    $('#preview-title').textContent = card.querySelector('h3').textContent;
    $('#preview-meta').textContent = card.querySelector('.badge').textContent + ' · ' + card.querySelector('.tech').textContent;
    $('#preview-summary').textContent = card.querySelector('p').textContent;
    $('#preview-note').textContent = card.dataset.note;
    $('#preview-link').href = card.querySelector('a').href;
    const art = card.querySelector('.visual').cloneNode(true);
    art.querySelectorAll('img').forEach(img => img.loading = 'eager');
    $('#preview-art').replaceChildren(art);
    dialog.showModal();
  });
}
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  }
});
$('#menu').hidden = false;
function toggleNav(open) {
  $('#menu').setAttribute('aria-expanded', String(open));
  $('#nav').classList.toggle('open', open);
}
$('#menu').addEventListener('click', () => toggleNav(!$('#nav').classList.contains('open')));
document.addEventListener('click', event => {
  if (!event.target.closest('#menu')) toggleNav(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('#nav').classList.contains('open')) {
    toggleNav(false);
    $('#menu').focus();
  }
});
$('header').addEventListener('focusout', event => {
  if (!$('header').contains(event.relatedTarget)) toggleNav(false);
});
if (navigator.clipboard) {
  const copy = $('#copy');
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('#email').textContent);
      $('#copied').textContent = 'Đã sao chép email.';
    } catch {
      $('#copied').textContent = 'Hãy chọn địa chỉ email để sao chép thủ công.';
    }
  });
}