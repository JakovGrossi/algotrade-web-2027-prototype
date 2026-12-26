# Copied from algotrade.hr

| File | Original | Changes |
| --- | --- | --- |
| `black-hole.js` | `_astro/mount.BWskmxo8.js` | below |
| `well.js` | `_astro/well.DqC_bzys.js` | 50 spokes instead of 40 or 24, so they become the calendar's 25 columns |
| `params.js` | `_astro/params.DrGybx7U.js` | none |
| `market-book.js` | order book script, `MarketBook…DyAxZsyh.js` | none |
| `landing.js` | new | where the candles land |

Changes in `black-hole.js` (the look of the black hole, funnel and 3D candlesticks is the original one from `algotrade-web-2027`):

- Full-resolution ray-traced black hole (`diskRamp`, stars, ember dust, nebula, bloom, ACES grade, film grain, sharp text) and full-resolution Flamm's paraboloid funnel with 3D orange and blue candlesticks
- After the funnel, the hole swallows the grid from the edge inwards (`LAND.edge`), lets 25 candles go as the edge passes them, and they swing smoothly to their dates (`fly` in the shaders). A candle that lands in the other colour turns over on the way. The chart is a second drawing of the same mesh, ruled smoothly from left to right (`LAND.ruled`)
- The hole hangs centred above the title and comes to the middle of the screen on the way in (`LAND.lift`)
- Landed wicks take the colour of their body. A landed candle is orange, white or grey: the calendar says which (`tint` in `js/calendar.js`)
- The logo is the team's own (`js/mark.js`), with the width, the distance under the hole and the gravitational bending of the original
- `LAND.view` sets the framing: the original's, moved up so the date and the button fit under the logo (`frame` in `js/main.js`)
- Camera, lens, intro, pointer, dragging and the fall are the original's, with its default parameters
- The tuning panel is removed
