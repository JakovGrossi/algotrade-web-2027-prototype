/* Movement below the opening scene, after kioskconference.com: headings come up word by word,
   the photo strip runs by itself and can be dragged. Without this file, or with reduced motion, everything simply stands there. */
const all = (q, el = document) => [...el.querySelectorAll(q)];
const calmly = matchMedia('(prefers-reduced-motion: reduce)');

if (!calmly.matches && !/[?&]still\b/.test(location.search)) {
  const html = document.documentElement;
  for (const h of all('main > section h2')) {
    const words = h.textContent.trim().split(/\s+/);
    h.replaceChildren(...words.flatMap((w, i) => {
      const box = document.createElement('span'), word = document.createElement('span');
      box.className = 'word'; word.textContent = w; word.style.setProperty('--i', i); box.append(word);
      return i ? [' ', box] : [box];
    }));
    h.dataset.in = 'words';
  }
  for (const el of all('.prose > *, .place h3, .place p, .place .link, .partners__text > *, .tiers h3, .tiers h4, .questions details')) el.dataset.in = 'rise';
  for (const el of all('.rows > div')) el.dataset.in = 'row';
  for (const el of all('.tier li')) el.dataset.in = 'rise';
  for (const el of all('.podium')) el.dataset.in = 'podium';
  for (const el of all('[data-in]')) {
    const same = [...el.parentElement.children].filter((x) => x.dataset.in === el.dataset.in);
    if (el.dataset.in !== 'words') el.style.setProperty('--i', same.indexOf(el) % 7);
  }
  html.classList.add('moves');
  const seen = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting, boundingClientRect: box } of entries) {
      if (!isIntersecting && box.top > 0) continue; // also what was jumped over
      target.style.setProperty('--h', `${target.offsetHeight}px`);
      target.classList.add('is-in'); seen.unobserve(target);
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  const early = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting || e.boundingClientRect.top <= 0) { e.target.classList.add('is-in'); early.unobserve(e.target); }
  }, { rootMargin: '0px 0px -3% 0px' }); // the podium is tall: it starts as soon as it shows
  all('[data-in]').forEach((el) => (el.dataset.in === 'podium' ? early : seen).observe(el));
  // Nothing may stay hidden from someone who tabs or prints.
  document.addEventListener('focusin', (e) => e.target.closest('[data-in]')?.classList.add('is-in'));
  addEventListener('beforeprint', () => all('[data-in]').forEach((el) => el.classList.add('is-in')));
  calmly.addEventListener('change', () => { if (calmly.matches) html.classList.remove('moves'); });

  /* The strip runs by itself. A mouse takes it and drags it along, and it runs on when let go.
     A finger, the keyboard or a sideways wheel scroll it the usual way, and then it stays put. */
  const strip = document.querySelector('.strip');
  if (strip) {
    const items = [...strip.children];
    for (const li of items) { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); strip.append(c); }
    strip.classList.add('strip--runs');
    const wrap = (x) => { const loop = strip.children[items.length].offsetLeft - strip.children[0].offsetLeft; return ((x % loop) + loop) % loop; };
    let last = 0, at = 0, held = null, taken = false, near = false;
    const stop = () => { taken = true; strip.classList.remove('strip--runs'); };
    const run = (t) => {
      if (taken || !near || calmly.matches) { last = 0; return; }
      if (last && !held) { at = wrap(at + Math.min(t - last, 50) * 0.045); strip.scrollLeft = at; }
      last = t; requestAnimationFrame(run);
    };
    strip.addEventListener('pointerdown', (e) => {
      if (taken) return;
      if (e.pointerType !== 'mouse') return stop();
      if (e.button) return;
      e.preventDefault(); strip.setPointerCapture(e.pointerId); strip.classList.add('is-held');
      held = { x: e.clientX, from: strip.scrollLeft };
    });
    strip.addEventListener('pointermove', (e) => { if (held) { at = wrap(held.from - (e.clientX - held.x)); strip.scrollLeft = at; } });
    for (const type of ['pointerup', 'pointercancel']) strip.addEventListener(type, () => { held = null; strip.classList.remove('is-held'); });
    for (const type of ['focus', 'keydown']) strip.addEventListener(type, stop);
    strip.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) stop(); }, { passive: true });
    new IntersectionObserver(([e]) => { const was = near; near = e.isIntersecting; if (near && !was) { at = strip.scrollLeft; requestAnimationFrame(run); } }).observe(strip);
  }
}
