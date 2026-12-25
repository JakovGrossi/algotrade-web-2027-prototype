/* Movement below the opening scene, after kioskconference.com: headings come up word by word, photos come in,
   the photo strip runs by itself. Without this file, or with reduced motion, everything simply stands there. */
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
  for (const img of all('.four img, .split figure img, .place img')) img.dataset.in = 'photo';
  for (const el of all('.prose > *, .place h3, .place p, .place .link, .partners__text > *, .tiers h3, .questions details')) el.dataset.in = 'rise';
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
  all('[data-in]').forEach((el) => seen.observe(el));
  // Nothing may stay hidden from someone who tabs or prints.
  document.addEventListener('focusin', (e) => e.target.closest('[data-in]')?.classList.add('is-in'));
  addEventListener('beforeprint', () => all('[data-in]').forEach((el) => el.classList.add('is-in')));
  calmly.addEventListener('change', () => { if (calmly.matches) html.classList.remove('moves'); });

  /* The strip runs until someone takes hold of it. */
  const strip = document.querySelector('.strip');
  if (strip) {
    const items = [...strip.children];
    for (const li of items) { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); strip.append(c); }
    strip.classList.add('strip--runs');
    let last = 0, at = 0, over = false, taken = false, near = false;
    const stop = () => { taken = true; strip.classList.remove('strip--runs'); };
    strip.addEventListener('pointerenter', (e) => { over = e.pointerType === 'mouse'; });
    strip.addEventListener('pointerleave', () => { over = false; });
    for (const type of ['pointerdown', 'focus', 'keydown']) strip.addEventListener(type, stop);
    strip.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) stop(); }, { passive: true });
    const run = (t) => {
      if (taken || !near || calmly.matches) { last = 0; return; }
      if (last && !over) {
        const loop = strip.children[items.length].offsetLeft - strip.children[0].offsetLeft;
        at = (at + Math.min(t - last, 50) * 0.045) % loop; strip.scrollLeft = at;
      }
      last = t; requestAnimationFrame(run);
    };
    new IntersectionObserver(([e]) => { const was = near; near = e.isIntersecting; if (near && !was) { at = strip.scrollLeft; requestAnimationFrame(run); } }).observe(strip);
  }
}
