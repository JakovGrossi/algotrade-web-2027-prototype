# AlgoTrade 2027, hybrid prototype

Open `index.html`, or serve the folder with `python -m http.server 4827` and go to http://localhost:4827.
Add `?still` to the address to see the version for reduced motion and for browsers without WebGL2.
Add `?today=2027-03-10` to see the page as it will be on that day: the "Today" mark and the main button.

- `index.html`, `css/site.css`: the page
- `js/main.js`: scroll, the main button, links. `js/calendar.js`: the calendar's weeks and days
- `vendor/`: code copied from algotrade.hr, see `vendor/README.md`
- `js/site.bundle.js`: all scripts joined. After a change run `python tools/bundle.py`

Before launch: set `APPLY_URL` in `js/main.js`, and remove `noindex` in `index.html`.
