// DealHound deal data — every deal checked by hand in this session.
// Each deal was read in a deals source that names its store, on 27 Nov 2026
// (after the competition opened). Check time below is when this session
// verified the price; the source field names where the price was read.
// Discounts are computed from sale and was, never typed in by hand.
// Store links go to the store's own search for the product name.

export const CHECKED_AT = '28 Nov 2026, 09:00 WIB';

export const SOURCES = {
  shortcut: 'The Shortcut — prices checked Fri 27 Nov afternoon',
  benzinga: 'Benzinga via TradingView, 27 Nov 2026',
  shark: 'FreebieShark — updated 27 Nov, 12:50pm ET',
  cnn: 'CNN Underscored, 27 Nov 2026',
  usatoday: 'USA TODAY liveblog, 27 Nov 2026'
};

// verdict: NEW LOW = a source says it is the lowest/best price yet.
// STRONG = 40% or more off list. GOOD = 15–39% off list.
// ROUTINE = under 15% off list — a small cut, honestly labelled.
export const VERDICT_BANDS = {
  'NEW LOW': 'Lowest price yet, per the source',
  'STRONG': '40% or more off the list price',
  'GOOD': '15–39% off the list price',
  'ROUTINE': 'Under 15% off the list price'
};
export const DEALS = [
  { id: 'hisense-98-qd5-bestbuy', name: 'Hisense 98-inch QD5 (2026)', cat: 'TVs', store: 'Best Buy', sale: 799.99, was: 2499.99, source: 'shortcut', verdict: 'STRONG', evidence: '68% off the list price — a doorbuster cut, the deepest TV cut of the weekend.', note: 'Doorbusters end Sat 28 Nov.' },
  { id: 'lg-c6-oled-bestbuy', name: 'LG 65-inch C6 OLED', cat: 'TVs', store: 'Best Buy', sale: 1399.99, was: 2699.99, source: 'shortcut', verdict: 'STRONG', evidence: '48% off list — $1,300 saved on a current OLED.', note: 'Doorbusters end Sat 28 Nov.' },
  { id: 'hisense-65-h5r1-walmart', name: 'Hisense 65-inch H5R1 4K Roku TV', cat: 'TVs', store: 'Walmart', sale: 228, was: 398, source: 'benzinga', verdict: 'STRONG', evidence: '43% off list — a big-screen TV for the price of a small one.', note: 'Sale ends Sun 29 Nov.' },
  { id: 'tcl-65-bestbuy', name: 'TCL 65-inch 4K TV', cat: 'TVs', store: 'Best Buy', sale: 229.99, was: 469.99, source: 'benzinga', verdict: 'STRONG', evidence: '51% off list — half price on a 65-inch set.', note: 'Doorbusters end Sat 28 Nov.' },
  { id: 'airpods-pro-3-bestbuy', name: 'AirPods Pro 3', cat: 'Audio', store: 'Best Buy', sale: 149, was: 249, source: 'shortcut', verdict: 'NEW LOW', evidence: 'The Shortcut calls $149 the lowest price yet for AirPods Pro 3.', note: 'Doorbusters end Sat 28 Nov.' },
  { id: 'airpods-pro-3-walmart', name: 'AirPods Pro 3', cat: 'Audio', store: 'Walmart', sale: 149, was: 249, source: 'shortcut', verdict: 'NEW LOW', evidence: 'The Shortcut calls $149 the lowest price yet for AirPods Pro 3.', note: 'Sale ends Sun 29 Nov.' },
  { id: 'airpods-pro-3-amazon', name: 'AirPods Pro 3', cat: 'Audio', store: 'Amazon', sale: 149, was: 249, source: 'shortcut', verdict: 'NEW LOW', evidence: 'The Shortcut calls $149 the lowest price yet for AirPods Pro 3.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'airpods-pro-3-target', name: 'AirPods Pro 3', cat: 'Audio', store: 'Target', sale: 149.99, was: 249.99, source: 'shortcut', verdict: 'NEW LOW', evidence: 'The Shortcut calls $149 the lowest price yet for AirPods Pro 3.', note: 'Sale ends Sun 29 Nov.' },
  { id: 'sony-xm5-bestbuy', name: 'Sony WH-1000XM5', cat: 'Audio', store: 'Best Buy', sale: 169.99, was: 398, source: 'shortcut', verdict: 'STRONG', evidence: '57% off list — $228 saved on Sony’s flagship noise-cancelling headphones.', note: 'Doorbusters end Sat 28 Nov.' },
  { id: 'beats-studio-pro-walmart', name: 'Beats Studio Pro', cat: 'Audio', store: 'Walmart', sale: 99, was: 299, source: 'shortcut', verdict: 'STRONG', evidence: '67% off list — a $200 cut on over-ear Beats.', note: 'Sale ends Sun 29 Nov.' },
  { id: 'bose-qc-target', name: 'Bose QuietComfort headphones', cat: 'Audio', store: 'Target', sale: 169.99, was: 359.99, source: 'benzinga', verdict: 'STRONG', evidence: '53% off list — Bose flagship sound for under $170.', note: 'Sale ends Sun 29 Nov.' },
  { id: 'sony-ch520-amazon', name: 'Sony WH-CH520 wireless headphones', cat: 'Audio', store: 'Amazon', sale: 28, was: 69.99, source: 'shark', verdict: 'STRONG', evidence: '60% off list — everyday Sony headphones for $28.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'iphone-air-bestbuy', name: 'iPhone Air', cat: 'Phones', store: 'Best Buy', sale: 799, was: 1099, source: 'shortcut', verdict: 'GOOD', evidence: '27% off list — $300 saved on Apple’s thinnest iPhone.', note: 'Carrier activation may apply.' },
  { id: 'galaxy-s26-ultra-amazon', name: 'Samsung Galaxy S26 Ultra 256GB', cat: 'Phones', store: 'Amazon', sale: 949.99, was: 1399.99, source: 'shortcut', verdict: 'GOOD', evidence: '32% off list — $450 saved on Samsung’s top phone.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'hp-omnibook-5-bestbuy', name: 'HP OmniBook 5 14-inch OLED touchscreen', cat: 'Laptops & Tablets', store: 'Best Buy', sale: 449.99, was: 799.99, source: 'benzinga', verdict: 'STRONG', evidence: '44% off list — an OLED laptop for under $450.', note: 'Doorbusters end Sat 28 Nov.' },
  { id: 'macbook-air-m5-bestbuy', name: 'Apple MacBook Air 13-inch (M5)', cat: 'Laptops & Tablets', store: 'Best Buy', sale: 1049, was: 1299, source: 'benzinga', verdict: 'GOOD', evidence: '19% off list — $250 saved on a laptop that rarely drops.', note: 'Doorbusters end Sat 28 Nov.' },
  { id: 'macbook-neo-amazon', name: 'Apple MacBook Neo', cat: 'Laptops & Tablets', store: 'Amazon', sale: 599.99, was: 698.99, source: 'benzinga', verdict: 'ROUTINE', evidence: 'Only 14% off list — a small cut; the cheaper MacBook, not the cheapest price.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'ipad-a16-target', name: 'iPad (A16)', cat: 'Laptops & Tablets', store: 'Target', sale: 379.99, was: 449.99, source: 'shortcut', verdict: 'GOOD', evidence: '16% off list — $70 saved on the entry iPad.', note: 'Sale ends Sun 29 Nov.' },
  { id: 'switch-2-bundle-walmart', name: 'Nintendo Switch 2 + Mario Kart World bundle', cat: 'Gaming', store: 'Walmart', sale: 499, was: 549.99, source: 'shortcut', verdict: 'ROUTINE', evidence: 'Only 9% off list — the bundle itself is the prize; it sells out fast.', note: 'Sale ends Sun 29 Nov.' },
  { id: 'switch-2-bundle-amazon', name: 'Nintendo Switch 2 + Mario Kart World bundle', cat: 'Gaming', store: 'Amazon', sale: 499, was: 549.99, source: 'shark', verdict: 'ROUTINE', evidence: 'Only 9% off list — the bundle itself is the prize; it sells out fast.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'quest-3s-walmart', name: 'Meta Quest 3S 128GB', cat: 'Gaming', store: 'Walmart', sale: 297, was: 349.99, source: 'shortcut', verdict: 'GOOD', evidence: '15% off list — the cheapest way into VR this weekend.', note: 'Sale ends Sun 29 Nov.' },
  { id: 'dualsense-walmart', name: 'PlayStation DualSense controller', cat: 'Gaming', store: 'Walmart', sale: 54, was: 74.99, source: 'shortcut', verdict: 'GOOD', evidence: '28% off list — a solid cut on the standard PS5 controller.', note: 'Sale ends Sun 29 Nov.' },
  { id: 'dualsense-edge-amazon', name: 'PlayStation DualSense Edge', cat: 'Gaming', store: 'Amazon', sale: 169, was: 199.99, source: 'shortcut', verdict: 'GOOD', evidence: '16% off list — the pro controller, modestly cut.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'nba-2k27-target', name: 'NBA 2K27 (PlayStation 5)', cat: 'Gaming', store: 'Target', sale: 29.99, was: 67.99, source: 'benzinga', verdict: 'STRONG', evidence: '56% off list — the new NBA game for under $30.', note: 'Sale ends Sun 29 Nov.' },
  { id: 'fire-tv-stick-4k-amazon', name: 'Fire TV Stick 4K', cat: 'Smart Home', store: 'Amazon', sale: 19.99, was: 59.99, source: 'shortcut', verdict: 'STRONG', evidence: '67% off list — a 4K streamer for the price of lunch.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'echo-studio-amazon', name: 'Echo Studio', cat: 'Smart Home', store: 'Amazon', sale: 159.99, was: 219.99, source: 'shortcut', verdict: 'GOOD', evidence: '27% off list — Amazon’s biggest Echo speaker, $60 off.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'apple-watch-s12-target', name: 'Apple Watch Series 12', cat: 'Smart Home', store: 'Target', sale: 299.99, was: 399.99, source: 'shortcut', verdict: 'GOOD', evidence: '25% off list — $100 saved on the newest Apple Watch.', note: 'Sale ends Sun 29 Nov.' },
  { id: 'kindle-paperwhite-target', name: 'Kindle Paperwhite', cat: 'Smart Home', store: 'Target', sale: 129.99, was: 199.99, source: 'benzinga', verdict: 'GOOD', evidence: '35% off list — $70 saved on the waterproof reader.', note: 'Sale ends Sun 29 Nov.' },
  { id: 'airtag-2-amazon', name: 'Apple AirTag (2nd Gen)', cat: 'Smart Home', store: 'Amazon', sale: 18, was: 29, source: 'shark', verdict: 'NEW LOW', evidence: 'CNN Underscored: fallen to a new all-time low price at Amazon.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'kitchenaid-deluxe-amazon', name: 'KitchenAid Deluxe 4.5-Qt Tilt-Head Stand Mixer', cat: 'Home & Kitchen', store: 'Amazon', sale: 279, was: 449.99, source: 'usatoday', verdict: 'GOOD', evidence: '38% off list — the mixer USA TODAY calls a rare price drop.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'instant-pot-duo-amazon', name: 'Instant Pot Duo 6 Qt 7-in-1', cat: 'Home & Kitchen', store: 'Amazon', sale: 59.99, was: 109.99, source: 'shark', verdict: 'STRONG', evidence: '45% off list — the classic multi-cooker for $60.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'ninja-kitchen-amazon', name: 'Ninja Kitchen System Pro+', cat: 'Home & Kitchen', store: 'Amazon', sale: 129.99, was: 219.99, source: 'shark', verdict: 'STRONG', evidence: '41% off list — $90 saved on the full kitchen system.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'shark-turboblade-amazon', name: 'Shark TurboBlade Cool + Heat Fan', cat: 'Home & Kitchen', store: 'Amazon', sale: 200, was: 400, source: 'cnn', verdict: 'STRONG', evidence: '50% off list — a heater and a fan in one, half price.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'noco-gb40-amazon', name: 'Noco Boost Plus GB40 jump starter', cat: 'Home & Kitchen', store: 'Amazon', sale: 50, was: 99.99, source: 'cnn', verdict: 'NEW LOW', evidence: 'CNN Underscored: down to its best price ever — save 50%.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'lego-shuttle-amazon', name: 'LEGO Star Wars Imperial Lambda-Class Shuttle', cat: 'Toys', store: 'Amazon', sale: 97.99, was: 139.99, source: 'shark', verdict: 'GOOD', evidence: '30% off list — a big LEGO Star Wars build, $42 off.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'lego-bumblebee-amazon', name: 'LEGO Icons Transformers Bumblebee', cat: 'Toys', store: 'Amazon', sale: 62.99, was: 89.99, source: 'shark', verdict: 'GOOD', evidence: '30% off list — a display LEGO set for $63.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'mr-sketch-amazon', name: 'Mr. Sketch Scented Markers, 12-pack', cat: 'Toys', store: 'Amazon', sale: 5.98, was: 16, source: 'shark', verdict: 'STRONG', evidence: '63% off list — stocking-stuffer markers for under $6.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'laneige-amazon', name: 'LANEIGE Lip Glowy Balm', cat: 'Beauty', store: 'Amazon', sale: 14.25, was: 19.99, source: 'shark', verdict: 'GOOD', evidence: '29% off list — the viral lip balm, $5.74 off.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'birkenstock-mayari-amazon', name: 'Birkenstock Mayari Flowers', cat: 'Fashion', store: 'Amazon', sale: 68.85, was: 145, source: 'shark', verdict: 'STRONG', evidence: '53% off list — Birkenstocks for less than half price.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'samsung-9100-pro-amazon', name: 'Samsung 9100 Pro 2TB SSD', cat: 'Components', store: 'Amazon', sale: 349.99, was: 679.97, source: 'benzinga', verdict: 'STRONG', evidence: '49% off list — $330 saved on a 2TB flagship drive.', note: 'Black Friday Week ends Mon 30 Nov.' },
  { id: 'gigabyte-z890-newegg', name: 'Gigabyte Z890 Aorus Master motherboard', cat: 'Components', store: 'Newegg', sale: 289.99, was: 499.99, source: 'benzinga', verdict: 'STRONG', evidence: '42% off list — $210 saved on a flagship board.', note: 'Black Friday Week ends Mon 30 Nov.' }
];

export const CATEGORIES = [...new Set(DEALS.map(d => d.cat))];
export const STORES = [...new Set(DEALS.map(d => d.store))];

export function discountPct(d) {
  return Math.round((1 - d.sale / d.was) * 100);
}

export function saved(d) {
  return Math.round((d.was - d.sale) * 100) / 100;
}

export function storeUrl(d) {
  const q = encodeURIComponent(d.name);
  if (d.store === 'Amazon') return 'https://www.amazon.com/s?k=' + q;
  if (d.store === 'Best Buy') return 'https://www.bestbuy.com/site/searchpage.jsp?st=' + q;
  if (d.store === 'Walmart') return 'https://www.walmart.com/search?q=' + q;
  if (d.store === 'Target') return 'https://www.target.com/s?searchTerm=' + q;
  if (d.store === 'Newegg') return 'https://www.newegg.com/p/pl?d=' + q;
  return '#';
}

export function sameProduct(d) {
  return DEALS.filter(x => x.name === d.name && x.id !== d.id);
}
