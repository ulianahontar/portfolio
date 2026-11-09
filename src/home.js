// Home page motion: hero story, stacked cards, nav state, reveals, cursor, copy. Plain JS + Lenis (desktop only).

(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => 1 - Math.pow(1 - t, 3);

  // grain
  try {
    const c = document.createElement('canvas'); c.width = c.height = 160;
    const x = c.getContext('2d'), d = x.createImageData(160, 160);
    for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0); document.querySelector('.grain').style.backgroundImage = `url(${c.toDataURL()})`;
  } catch (e) {}

  // smooth scroll on desktop
  let lenis = null;
  if (!reduce && fine && window.Lenis) {
    lenis = new Lenis({ duration: 1.25, easing: t => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const el = document.querySelector(a.getAttribute('href')); if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: a.getAttribute('href') === '#top' ? 0 : -20, duration: 1.6 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  // story pieces
  const story = document.querySelector('.story'), stage = document.querySelector('.stage');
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
    stage.style.setProperty('--p', P.toFixed(3));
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

  // stacked cards: earlier card shrinks and dims as the next one slides over it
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
        card.style.transform = '';
        card.style.setProperty('--dim', (0.6 * q).toFixed(3));
      } else { card.style.transform = ''; card.style.setProperty('--dim', 0); }
      if (!reduce) {
        const t = clamp((innerHeight - r.top) / (innerHeight + r.height));
        img.style.setProperty('--py', ((0.5 - t) * 60).toFixed(1) + 'px');
        img.style.setProperty('--ps', (1.06 - 0.06 * t).toFixed(3));
      }
    });
  }

  // nav state
  const secs = ['work', 'about', 'contact'].map(id => document.getElementById(id));
  const links = [...document.querySelectorAll('.nav a[data-sec]')];
  function navFrame() {
    let cur = null;
    for (const s of secs) if (s.getBoundingClientRect().top < innerHeight * 0.45) cur = s.id;
    links.forEach(a => a.classList.toggle('on', a.dataset.sec === cur));
  }

  let ticking = false;
  const loop = () => { storyFrame(); cardsFrame(); navFrame(); ticking = false; };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(loop); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
  if (lenis) lenis.on('scroll', req);
  loop();

  // line reveals: only for headings that start below the fold
  const rvs = [...document.querySelectorAll('.rv')];
  if (!reduce && 'IntersectionObserver' in window) {
    rvs.forEach((el, i) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); el.firstElementChild.style.transitionDelay = (i % 2) * 0.12 + 's'; } });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('wait'); io.unobserve(e.target); } }), { threshold: 0.2 });
    rvs.forEach(el => io.observe(el));
  }

  // cursor
  if (fine && !reduce) {
    const cur = document.querySelector('.cur'); let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; cur.classList.toggle('big', !!e.target.closest('[data-cursor]')); }, { passive: true });
    const tick = () => { cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18; cur.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(tick); }; tick();
  }

  // copy email
  document.getElementById('copy').addEventListener('click', e => {
    const b = e.currentTarget, t = document.getElementById('email').textContent;
    const set = (txt) => b.querySelectorAll('.roll > span').forEach(s => (s.textContent = txt));
    const done = () => { set('Copied ✓'); clearTimeout(b._t); b._t = setTimeout(() => set('Copy'), 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, () => { getSelection().selectAllChildren(document.getElementById('email')); });
    else getSelection().selectAllChildren(document.getElementById('email'));
  });
})();
