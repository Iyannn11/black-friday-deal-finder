// DealHound router — hash routes only, no network, no framework.
// Routes: #/ (deal list, filters in the query part), #/deal/<id>, #/about.
// Filter state lives in the hash, so a filtered view is a plain link.

import { DEALS } from './data.js';
import { homeHTML, detailHTML, aboutHTML, applyFilters } from './views.js';

const view = document.getElementById('view');

function readFilters() {
  const hash = location.hash || '#/';
  const qIndex = hash.indexOf('?');
  const params = new URLSearchParams(qIndex >= 0 ? hash.slice(qIndex + 1) : '');
  return {
    q: params.get('q') || '',
    cat: params.get('cat') || '',
    store: params.get('store') || '',
    min: params.get('min') || '',
    verdict: params.get('verdict') || '',
    sort: params.get('sort') || 'discount'
  };
}

function writeFilters(f) {
  const params = new URLSearchParams();
  if (f.q) params.set('q', f.q);
  if (f.cat) params.set('cat', f.cat);
  if (f.store) params.set('store', f.store);
  if (f.min) params.set('min', f.min);
  if (f.verdict) params.set('verdict', f.verdict);
  if (f.sort && f.sort !== 'discount') params.set('sort', f.sort);
  const qs = params.toString();
  location.hash = '#/' + (qs ? '?' + qs : '');
}

function render() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/deal/')) {
    const id = decodeURIComponent(hash.slice(7).split('?')[0]);
    const deal = DEALS.find(d => d.id === id);
    view.innerHTML = deal ? detailHTML(deal) : '<p class="empty">That deal is not on the list. <a href="#/">Back to all deals</a></p>';
    document.title = deal ? deal.name + ' — ' + deal.store + ' · DealHound' : 'Deal not found · DealHound';
    window.scrollTo(0, 0);
    return;
  }
  if (hash.startsWith('#/about')) {
    view.innerHTML = aboutHTML();
    document.title = 'How we check every deal · DealHound';
    window.scrollTo(0, 0);
    return;
  }
  const f = readFilters();
  view.innerHTML = homeHTML(f, applyFilters(DEALS, f));

  const q = document.getElementById('q');
  const store = document.getElementById('store');
  const mindisc = document.getElementById('mindisc');
  const sort = document.getElementById('sort');
  let timer = null;
  q.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => { f.q = q.value.trim(); writeFilters(f); }, 250);
  });
  store.addEventListener('change', () => { f.store = store.value; writeFilters(f); });
  mindisc.addEventListener('change', () => { f.min = mindisc.value; writeFilters(f); });
  sort.addEventListener('change', () => { f.sort = sort.value; writeFilters(f); });
  view.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const cat = chip.getAttribute('data-cat');
      f.cat = (f.cat === cat) ? '' : cat;
      writeFilters(f);
    });
  });
}

window.addEventListener('hashchange', render);
render();
