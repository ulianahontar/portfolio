// Home page motion: hero story and stacked cards. Shared bits (grain, Lenis, nav, reveals, cursor, copy) live in site.js.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => 1 - Math.pow(1 - t, 3);

  // story pieces
  const story = document.querySelector('.story');
  const pieces = [...document.querySelectorAll('.piece')].map(el => {
    const [l, t, w, h] = el.dataset.to.split(',').map(Number);
    const [fx, fy, fr, fs] = el.dataset.from.split(',').map(Number);
    Object.assign(el.style, { left: l + '%', top: t + '%', width: w + '%', height: h + '%' });
    return { el, note: el.querySelector('.note'), ui: el.querySelector('.ui'), fx, fy, fr, fs, d: +el.dataset.d };
  });
  const chrome = document.getElementById('chrome'), shot = document.getElementById('shot'), cap = document.getElementById('caption');
  const fill = document.querySelector('.h1 .l2');

  function storyFrame() {
    const r = story.getBoundingClientRect();
    const P = reduce ? 1 : clamp(-r.top / Math.max(1, r.height - innerHeight));
    for (const p of pieces) {
      const k = ease(clamp((P - p.d) / 0.42));
      const inv = 1 - k;
      p.el.style.transform = `translate(${p.fx * inv}vw, ${p.fy * inv}vh) rotate(${p.fr * inv}deg) scale(${1 + (p.fs - 1) * inv})`;
      const sw = clamp((k - 0.55) / 0.3);
      p.note.style.opacity = 1 - sw; p.ui.style.opacity = sw;
    }
    chrome.style.opacity = clamp((P - 0.48) / 0.14);
    const s = ease(clamp((P - 0.72) / 0.16));
    shot.style.opacity = s; shot.style.transform = `scale(${0.985 + 0.015 * s})`;
    cap.style.opacity = s;
    fill.style.setProperty('--rev', (ease(clamp((P - 0.25) / 0.45)) * 100).toFixed(1) + '%');
  }

  // stacked cards: earlier card dims as the next one slides over it
  const slots = [...document.querySelectorAll('.slot')];
  const desk = () => innerWidth > 760 && !reduce;
  function cardsFrame() {
    slots.forEach((slot, i) => {
      const card = slot.firstElementChild, img = card.querySelector('.pic .pz');
      const r = slot.getBoundingClientRect();
      if (desk()) {
        const next = slots[i + 1];
        let q = 0;
        if (next) { const nr = next.getBoundingClientRect(); q = clamp((r.bottom - nr.top) / r.height); }
        card.style.setProperty('--dim', (0.6 * q).toFixed(3));
      } else card.style.setProperty('--dim', 0);
      if (!reduce) {
        const t = clamp((innerHeight - r.top) / (innerHeight + r.height));
        img.style.setProperty('--py', ((0.5 - t) * 60).toFixed(1) + 'px');
        img.style.setProperty('--ps', (1.06 - 0.06 * t).toFixed(3));
      }
    });
  }

  let ticking = false;
  const loop = () => { storyFrame(); cardsFrame(); ticking = false; };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(loop); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
  if (window.siteLenis) window.siteLenis.on('scroll', req);
  loop();
})();
