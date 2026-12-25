/* The part algotrade.hr does not have: where the funnel's candles go when the scroll continues.
   black-hole.js reads LAND while it draws; js/calendar.js fills in the places. */
const clamp = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
const ease = (x) => { const t = clamp(x); return t * t * t * (t * (t * 6 - 15) + 10); };

export const CELL = {
  size: 4,
  // The canvas has one pixel per cell of the artwork. The scene is drawn at twice that.
  fit(w, h) {
    const bw = Math.max(16, Math.round(w / this.size)), bh = Math.max(16, Math.round(h / this.size));
    return { bw, bh, w: bw * 2, h: bh * 2 };
  },
};

const NOWHERE = { k: -1, l: 0, body: [0, 0, 0, 0, 0, 0], wick: [0, 0, 0, 0, 0] };
const FIRST = 8; // the outermost candle that is fully drawn

export const LAND = {
  target: 0, now: 0, mesh: 0,
  plot: [-1, -1, 1, 1], cols: [18, 0.5], items: [], ringMax: 19,
  clock: 0, last: null, fall: 0,

  /** The hole hangs above the title; on the way in it comes to the middle, where the funnel opens. */
  lift() { return 1 - ease(this.fall / 0.8); },

  /** Takes the scene's time, returns the funnel's: it stops flowing while candles land. */
  tick(time) {
    const dt = this.last === null ? 0 : clamp(time - this.last, 0, 0.1);
    this.last = time;
    this.now += (this.target - this.now) * (1 - Math.exp(-dt / 0.09));
    if (Math.abs(this.target - this.now) < 1e-4) this.now = this.target;
    this.clock += dt * (1 - ease(this.now / 0.15));
    this.mesh = ease(this.now / 0.8);
    return this.clock;
  },
  /** Brings the spokes to rest on whole columns. */
  turn(raw) {
    return raw + (Math.round(raw) - raw) * ease((this.now - 0.15) / 0.5);
  },
  /** The place of the candle in this slot of the spiral, if it has one. */
  of(slot) {
    if (this.now <= 0) return NOWHERE;
    const n = Math.floor(slot) - FIRST, k = n >= 0 && n % 2 === 0 ? n / 2 : -1;
    const it = this.items[k];
    if (!it) return NOWHERE;
    const l = ease((this.now - 0.15 - 0.3 * (k / this.items.length)) / 0.55);
    return { k, l, body: [it.x, it.bottom, it.top, it.half, l, it.tint], wick: [it.x, it.low, it.high, l, it.tint] };
  },
  alpha(a, to) {
    return to.k >= 0 ? a + (1 - a) * to.l : a * (1 - ease(this.now / 0.5));
  },
};
