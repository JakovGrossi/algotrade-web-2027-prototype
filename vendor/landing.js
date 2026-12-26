/* The part algotrade.hr does not have: where the funnel's candles go when the scroll continues.
   black-hole.js reads LAND while it draws; js/calendar.js fills in the places. */
const clamp = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
const ease = (x) => { const t = clamp(x); return t * t * t * (t * (t * 6 - 15) + 10); };

export const CELL = {
  size: 4,
  px: 4, // the same in canvas pixels
  // The scene is drawn at two pixels per cell of the artwork. The canvas has the screen's own pixels,
  // because the logo is not made of cells.
  fit(w, h) {
    const x = Math.max(16, Math.round(w / this.size)), y = Math.max(16, Math.round(h / this.size));
    this.px = Math.max(1, Math.round(this.size * (globalThis.devicePixelRatio || 1)));
    return { bw: x * this.px, bh: y * this.px, w: x * 2, h: y * 2 };
  },
};

const NOWHERE = { k: -1, l: 0, body: [0, 0, 0, 0, 0, 0], wick: [0, 0, 0, 0, 0] };
const FIRST = 8; // the outermost candle that is fully drawn
const SWALLOW = 0.62, FLIGHT = 0.5; // shares of the landing

export const LAND = {
  target: 0, now: 0,
  plot: [-1, -1, 1, 1], cols: [18, 0.5], items: [], ringMax: 19,
  down: false, // phones: the chart lies down, time runs down the screen
  clock: 0, last: null, fall: 0,

  /** The hole hangs above the title; on the way in it comes to the middle, where the funnel opens. */
  lift() { return this.liftAt(this.fall); },
  liftAt(fall) { return 1 - ease(fall / 0.8); },

  /** The original scene's measures, on its image plane (tan of the angle from the hole): width of the
      logo and its upper edge under the hole. The second set is the original one for phones. */
  sizes: { wide: { logo: 1.12, top: 0.2025 }, compact: { logo: 0.8, top: 0.2025 } },
  /** Where that stands on the canvas: pixels for one unit, and the place of the hole. */
  frame: { unit: 1000, x: 720, y: 360, logo: 1.12, top: 0.2025 },
  view(w, h, params) {
    const { unit, x, y, logo, top } = this.frame;
    return { P: { ...params, bhX: 2 * x / w - 1, bhY: 1 - 2 * y / h, logoX: 0, logoW: logo, logoTop: -top }, tx: w / 2 / unit, ty: h / 2 / unit };
  },

  /** Takes the scene's time, returns the funnel's: it stops flowing while candles land. */
  tick(time) {
    const dt = this.last === null ? 0 : clamp(time - this.last, 0, 0.1);
    this.last = time;
    this.now += (this.target - this.now) * (1 - Math.exp(-dt / 0.09));
    if (Math.abs(this.target - this.now) < 1e-4) this.now = this.target;
    this.clock += dt * (1 - ease(this.now / 0.15));
    return this.clock;
  },
  /** The hole swallows the funnel's grid from the edge inwards: the radius that is still there. */
  edge(outer) { return outer * (1 - clamp(this.now / SWALLOW)) + 0.4 * clamp(this.now / SWALLOW); },
  open() { return this.now < SWALLOW; },
  /** The chart's paper is ruled from left to right, under the candles as they land; lying down, from the top. */
  ruled() {
    const [l, b, r, t] = this.plot, e = ease((this.now - 0.3) / 0.6);
    return this.down ? t - (t - b + 0.04) * e : l + (r - l + 0.04) * e;
  },
  /** The place of the candle in this slot of the spiral, if it has one. */
  of(slot) {
    if (this.now <= 0) return NOWHERE;
    const n = Math.floor(slot) - FIRST, k = n >= 0 && n % 2 === 0 ? n / 2 : -1;
    const it = this.items[k];
    if (!it) return NOWHERE;
    const l = ease((this.now - 0.04 - 0.4 * (k / this.items.length)) / FLIGHT) // let go as the edge of the grid passes it;
    return { k, l, body: [it.x, it.bottom, it.top, it.half, l, it.tint], wick: [it.x, it.low, it.high, l, it.tint] };
  },
  alpha(a, to) { return to.k >= 0 ? a + (1 - a) * Math.min(1, to.l * 4) : a; },
  /** Candles without a date go down with the grid. */
  size(slot, to) { return to.k >= 0 || this.now <= 0 ? 1 : 1 - ease((this.now - 0.005 * slot) / 0.14); },
};
