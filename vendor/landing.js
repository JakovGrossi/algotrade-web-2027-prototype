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

export const LAND = {
  target: 0, now: 0, mesh: 0,
  plot: [-1, -1, 1, 1], cols: [18, 0.5], items: [], ringMax: 19,
  clock: 0, last: null, fall: 0,

  /** The hole hangs above the title; on the way in it comes to the middle, where the funnel opens. */
  lift() { return 1 - ease(this.fall / 0.8); },

  /** Where the logo stands at rest, as parts of the canvas: middle, lower edge, width, height. */
  mark: { x: 0.5, low: 0.7, w: 0.4, h: 0.1 },
  /** Its place on the image plane, seen from the hole, and how much of the bending it keeps at rest.
      A lens moves a point at distance t outwards, further the closer it is to the hole. So the middle
      of the logo moves furthest. `bend` makes that the same on every screen. Bent, the logo still
      keeps the width and the lower edge that the page gives it. */
  place(holeX, holeY, tanX, tanY, near, behind) {
    const { mark } = this, half = mark.w * tanX, tall = mark.h * tanY;
    // How far the hole moves what is seen at t: the ray passes it at b and turns by 2 / b, and a little more.
    const moved = (t) => {
      const angle = Math.atan(t), sin = Math.sin(angle), cos = Math.cos(angle), b = near * sin;
      const turn = 2 * cos / b + 15 * Math.PI / 16 / (b * b);
      return t - (near * sin * cos + (behind + near * sin * sin) * Math.tan(angle - turn)) / (near + behind);
    };
    const low = Math.max(holeY - (1 - 2 * mark.low) * tanY, 0.05 + tall), down = low - tall, end = Math.hypot(down, half);
    const bend = Math.min(this.arch * 2 * half / (moved(down) - moved(end) * down / end), 2.5);
    const from = (t) => t - bend * moved(t); // what is seen at t
    const to = (u) => { let a = u, b = u + 2; for (let n = 0; n < 40; n++) { const m = (a + b) / 2; if (from(m) < u) a = m; else b = m; } return b; };
    let s = half, h = tall, y = down;
    for (let n = 0; n < 24; n++) {
      h = s * tall / half; y = from(low) - h;
      const corner = Math.hypot(s, y - h); // the upper corners reach furthest out
      s *= half / (s * to(corner) / corner);
    }
    const far = Math.hypot(s, y + h), at = to(far);
    // `reach`: with more bending than the hole has, rays from further out on the plane still meet the logo
    return { x: (2 * mark.x - 1) * tanX - holeX, y: -y, s, bend, reach: Math.max(1, (at - moved(at)) / far) * 1.05 };
  },
  arch: 0.075, // how much lower the middle of the logo hangs than its ends, against its width
  /** The logo reads straight from one camera angle only and gravity bends it from every other one.
      So the camera drifts, slowly. */
  phase: 0, side: 0,
  drift(cam, dt, settled, hold) {
    this.phase += dt * settled;
    const az = 8 * Math.sin(this.phase * 0.5) * hold, rad = az * Math.PI / 180;
    cam.az += az;
    cam.el += (1 - Math.cos(this.phase * 0.31)) * hold;
    // The letters stand 30 behind the hole and the camera 30 before it, so they slide sideways as it
    // turns. The view follows them most of the way: logo and hole both stay close to the middle.
    // An upright screen has no room beside the logo, so there it follows all the way.
    this.side = clamp(1.3 - 0.5 * innerWidth / innerHeight, 0.6, 1) * 30 * Math.sin(rad) / (30 + 30 * Math.cos(rad));
  },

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
