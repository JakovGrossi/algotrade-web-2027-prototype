# Copied from algotrade.hr

| File | Original | Changes |
| --- | --- | --- |
| `black-hole.js` | `_astro/mount.BWskmxo8.js` | below |
| `well.js` | `_astro/well.DqC_bzys.js` | 50 spokes instead of 40 or 24, so they become the calendar's 25 columns |
| `params.js` | `_astro/params.DrGybx7U.js` | none |
| `market-book.js` | order book script, `MarketBook…DyAxZsyh.js` | none |
| `landing.js` | new | where the candles land |

Changes in `black-hole.js` (the look of the hole and the funnel is the original one):

- Candles orange and light grey instead of orange and blue
- After the funnel, spokes straighten into columns, rings into levels, and 25 candles fly to their dates
- Landed candles are flat orange or white with wicks in the same colour; the columns fade once they stand
- The hole hangs above the title and comes to the middle of the screen on the way in (`LAND.lift`)
- Fonts load from `assets/fonts` (Poppins, SIL Open Font License)
- The tuning panel is removed
