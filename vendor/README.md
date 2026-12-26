# Copied from algotrade.hr

| File | Original | Changes |
| --- | --- | --- |
| `black-hole.js` | `_astro/mount.BWskmxo8.js` | below |
| `well.js` | `_astro/well.DqC_bzys.js` | 50 spokes instead of 40 or 24, so they become the calendar's 25 columns |
| `params.js` | `_astro/params.DrGybx7U.js` | none |
| `market-book.js` | order book script, `MarketBook…DyAxZsyh.js` | none |
| `landing.js` | new | where the candles land |

Changes in `black-hole.js`:

- One canvas pixel per pixel of the poster artwork (331 across at 1920), without smoothing
- Output snapped to the artwork's greys and `#fc5837`; no film grain
- Disk in greys, torn into strokes, with a few orange ones and a few that stay grey. It was orange to white. The orange and grey patches grow in and shrink away with each of the two copies of the pattern, so they never switch in one frame
- Rising candles light grey instead of blue
- Funnel lines one pixel wide and a little stronger
- After the funnel, the hole swallows the grid from the edge inwards (`LAND.edge`), lets 25 candles go as the edge passes them, and they swing to their dates (`fly` in the shaders). A candle that lands in the other colour turns over on the way. The chart is a second drawing of the same mesh, ruled from left to right (`LAND.ruled`)
- The hole hangs centred above the title and comes to the middle of the screen on the way in (`LAND.lift`)
- Landed wicks take the colour of their body. A landed candle is orange, white or grey: the calendar says which (`tint` in `js/calendar.js`)
- The logo is the team's own (`js/mark.js`), with the width, the distance under the hole and the bending of the original. It is drawn in the screen's pixels, everything else in cells
- `LAND.view` sets the framing: the original's, moved up so the date and the button fit under the logo (`frame` in `js/main.js`)
- Camera, lens, intro, pointer, dragging and the fall are the original's, with its default parameters
- The tuning panel is removed
- The orange line on which the funnel opens is thicker and has torn edges instead of being a clean circle (`crest` in the funnel's shader)
