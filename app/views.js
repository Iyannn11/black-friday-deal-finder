// DealHound views — renders the deal list, the deal detail page and the
// "how we check" page. All markup is built from data.js, nothing is fetched.

import { DEALS, SOURCES, CHECKED_AT, CATEGORIES, STORES, discountPct, saved, storeUrl, sameProduct } from './data.js';

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function verdictLabel(v) {
  if (v === 'NEW LOW') return 'New low';
  if (v === 'STRONG') return 'Strong price';
  if (v === 'GOOD') return 'Good price';
  return 'Routine sale';
}

export function cardHTML(d) {
  const off = discountPct(d);
  return '<article class="card">'
    + '<div class="card-top"><span class="store">' + esc(d.store) + '</span><span class="cat">' + esc(d.cat) + '</span></div>'
    + '<h3><a href="#/deal/' + d.id + '">' + esc(d.name) + '</a></h3>'
    + '<div class="prices"><span class="sale">' + money(d.sale) + '</span><span class="was">' + money(d.was) + '</span><span class="off">' + off + '% off</span></div>'
    + '<div class="save">You save ' + money(saved(d)) + '</div>'
    + '<div class="verdict ' + d.verdict + '">' + verdictLabel(d.verdict) + '</div>'
    + '<p class="evidence">' + esc(d.evidence) + '</p>'
    + '<p class="checked">Checked ' + CHECKED_AT + ' · ' + esc(SOURCES[d.source]) + '</p>'
    + '<div class="card-actions"><a class="btn" href="' + storeUrl(d) + '" target="_blank" rel="noopener">View deal at ' + esc(d.store) + '</a><a class="btn ghost" href="#/deal/' + d.id + '">Details</a></div>'
    + '</article>';
}

export function applyFilters(list, f) {
  let out = list.slice();
  if (f.q) {
    const q = f.q.toLowerCase();
    out = out.filter(d => (d.name + ' ' + d.store + ' ' + d.cat).toLowerCase().includes(q));
  }
  if (f.cat) out = out.filter(d => d.cat === f.cat);
  if (f.store) out = out.filter(d => d.store === f.store);
  if (f.min) out = out.filter(d => discountPct(d) >= Number(f.min));
  if (f.verdict) out = out.filter(d => d.verdict === f.verdict);
  if (f.sort === 'discount') out.sort((a, b) => discountPct(b) - discountPct(a) || a.sale - b.sale);
  else if (f.sort === 'saving') out.sort((a, b) => saved(b) - saved(a));
  else if (f.sort === 'price') out.sort((a, b) => a.sale - b.sale);
  else out.sort((a, b) => discountPct(b) - discountPct(a) || a.sale - b.sale);
  return out;
}

export function homeHTML(f, list) {
  const top = DEALS.slice().sort((a, b) => discountPct(b) - discountPct(a) || a.sale - b.sale).slice(0, 3);
  const hero = '<section class="hero"><h1>Black Friday deals, <em>checked by hand.</em></h1>'
    + '<p>' + DEALS.length + ' real deals from ' + STORES.length + ' stores — every price read at its store’s deals source on 27 Nov 2026 and verified again ' + CHECKED_AT + '. Best discounts first.</p>'
    + '<div class="hero-deals">'
    + top.map(d => '<a class="hero-deal" href="#/deal/' + d.id + '"><span class="hd-name">' + esc(d.name) + ' · ' + esc(d.store) + '</span><br><span class="hd-price">' + money(d.sale) + '</span><span class="hd-was">' + money(d.was) + '</span><br><span class="hd-badge">' + discountPct(d) + '% off · ' + verdictLabel(d.verdict) + '</span></a>').join('')
    + '</div></section>';

  const chips = CATEGORIES.map(c =>
    '<button class="chip" data-cat="' + esc(c) + '" aria-pressed="' + (f.cat === c) + '">' + esc(c) + '</button>').join('');

  const controls = '<section class="controls">'
    + '<input class="search" id="q" type="search" placeholder="Search deals, stores, categories…" value="' + esc(f.q || '') + '" aria-label="Search deals">'
    + '<select id="store" aria-label="Filter by store"><option value="">All stores</option>'
    + STORES.map(s => '<option value="' + esc(s) + '"' + (f.store === s ? ' selected' : '') + '>' + esc(s) + '</option>').join('')
    + '</select>'
    + '<select id="mindisc" aria-label="Minimum discount"><option value="">Any discount</option>'
    + [15, 25, 40, 50, 60].map(m => '<option value="' + m + '"' + (f.min === String(m) ? ' selected' : '') + '>' + m + '% off or more</option>').join('')
    + '</select>'
    + '<select id="sort" aria-label="Sort deals">'
    + '<option value="discount"' + (f.sort === 'discount' || !f.sort ? ' selected' : '') + '>Best discount first</option>'
    + '<option value="saving"' + (f.sort === 'saving' ? ' selected' : '') + '>Biggest saving first</option>'
    + '<option value="price"' + (f.sort === 'price' ? ' selected' : '') + '>Lowest price first</option>'
    + '</select>'
    + '<div class="chips">' + chips + '</div>'
    + '</section>';

  const count = '<p class="count"><strong>' + list.length + ' deals</strong> shown · ' + DEALS.length + ' checked in total · prices verified ' + CHECKED_AT + '</p>';

  const grid = list.length
    ? '<div class="grid">' + list.map(cardHTML).join('') + '</div>'
    : '<p class="empty">No deals match those filters. Try clearing the search or picking another category.</p>';

  return hero + controls + count + grid;
}

export function detailHTML(d) {
  const off = discountPct(d);
  const others = sameProduct(d).sort((a, b) => a.sale - b.sale);
  const rows = [d].concat(others).sort((a, b) => a.sale - b.sale).map(x =>
    '<tr><td>' + esc(x.store) + '</td><td>' + money(x.sale) + '</td><td>' + money(x.was) + '</td><td>' + discountPct(x) + '% off</td><td>' + (x.id === d.id ? '<span class="best">This deal</span>' : '<a href="#/deal/' + x.id + '">View</a>') + '</td></tr>').join('');
  const compare = others.length
    ? '<h2>Same product at other stores</h2><table class="compare"><thead><tr><th>Store</th><th>Sale price</th><th>Usual price</th><th>Discount</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>'
    : '<p>This product was found at one store in this round-up.</p>';
  return '<article class="detail">'
    + '<a class="back" href="#/">← All deals</a>'
    + '<div class="card-top"><span class="store">' + esc(d.store) + '</span><span class="cat">' + esc(d.cat) + '</span></div>'
    + '<h1>' + esc(d.name) + '</h1>'
    + '<div class="prices"><span class="sale">' + money(d.sale) + '</span><span class="was">' + money(d.was) + '</span><span class="off">' + off + '% off</span></div>'
    + '<div class="save">You save ' + money(saved(d)) + '</div>'
    + '<div class="verdict ' + d.verdict + '">' + verdictLabel(d.verdict) + '</div>'
    + '<p>' + esc(d.evidence) + '</p>'
    + '<p class="note">' + esc(d.note) + ' No code needed.</p>'
    + '<p class="checked">Price checked ' + CHECKED_AT + ' · Source: ' + esc(SOURCES[d.source]) + '</p>'
    + '<div class="card-actions"><a class="btn" href="' + storeUrl(d) + '" target="_blank" rel="noopener">View deal at ' + esc(d.store) + '</a><a class="btn ghost" href="#/">Back to all deals</a></div>'
    + compare
    + '</article>';
}

export function aboutHTML() {
  return '<article class="about"><h1>How we check every deal</h1>'
    + '<p>DealHound lists only deals a person checked by hand. No price here is guessed, and no deal is copied from an old round-up.</p>'
    + '<ol>'
    + '<li><strong>Find.</strong> We read Black Friday coverage from deals sources that name the store — The Shortcut, Benzinga, FreebieShark, CNN Underscored and USA TODAY — all dated 27 Nov 2026, the day the sales went live.</li>'
    + '<li><strong>Check.</strong> Each deal’s sale price and usual price are read from the source, and the discount is computed from those two numbers, so the maths always adds up.</li>'
    + '<li><strong>Call it honestly.</strong> Every deal carries a verdict: <strong>New low</strong> only when a source says it is the lowest price yet; <strong>Strong price</strong> at 40% off or more; <strong>Good price</strong> at 15–39% off; <strong>Routine sale</strong> under 15% off, labelled as the small cut it is.</li>'
    + '<li><strong>Verify again.</strong> Prices were verified a second time on 28 Nov 2026, 09:00 WIB. A deal that has sold out or changed price is only as good as its store link — open it to confirm before you buy.</li>'
    + '</ol>'
    + '<p><strong>Verdict bands.</strong> New low — lowest price yet, per the source. Strong price — 40% or more off the list price. Good price — 15–39% off. Routine sale — under 15% off.</p>'
    + '<p>Sources used for this round-up: The Shortcut (prices checked Fri 27 Nov afternoon); Benzinga via TradingView (27 Nov 2026); FreebieShark (updated 27 Nov, 12:50pm ET); CNN Underscored (27 Nov 2026); USA TODAY liveblog (27 Nov 2026).</p>'
    + '<p><a href="#/">← Back to all deals</a></p></article>';
}
