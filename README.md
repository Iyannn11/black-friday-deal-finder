[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Iyannn11/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Iyannn11/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealHound — Black Friday Deal Finder

A deal finder for Black Friday and Cyber Monday with 41 real deals from 5 stores (Amazon, Best Buy, Walmart, Target, Newegg), checked by hand on 27–28 Nov 2026. Every deal shows its product, store, store link, sale price, usual price, discount, when the price was checked and where it was read — plus an honest verdict: New low, Strong price, Good price, or Routine sale.

Search and filters by category, store and discount all work; deals sort by best discount, biggest saving or lowest price; the same product compared across stores on each deal page.

Built for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01). The site is plain static files under `app/` — open `app/index.html` in a browser, no build step, no network requests at runtime.

Test it: serve `app/` with any static server (e.g. `python3 -m http.server 8080 --directory app`), then open http://localhost:8080. Build the hand-in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
