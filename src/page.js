// About, case pages and 404: section list + reading progress, image reveals and parallax,
// staggered blocks, the Process line, phones that scroll inside.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const IO = 'IntersectionObserver' in window;
  const frames = [];
  let q = false;
  const run = () => { q = false; frames.forEach(f => f()); };
  const req = () => { if (!q) { q = true; requestAnimationFrame(run); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
  if (window.siteLenis) window.siteLenis.on('scroll', req);

  // case: active section in the list + reading progress beside it
  const cnav = document.querySelector('.case-nav');
  if (cnav) {
    const links = [...cnav.querySelectorAll('a[href^="#"]')];
    const secs = links.map(a => document.getElementById(a.hash.slice(1))).filter(Boolean);
    const bar = cnav.querySelector('.cn-prog i');
    const main = document.querySelector('.case-main');
    let current = '';
    frames.push(() => {
      let id = secs[0] && secs[0].id;
      for (const s of secs) if (s.getBoundingClientRect().top < innerHeight * 0.4) id = s.id;
      if (id !== current) {
        current = id;
        links.forEach(a => { const on = a.hash === '#' + id; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'); });
      }
      const r = main.getBoundingClientRect();
      bar.style.transform = `scaleY(${clamp((innerHeight * 0.4 - r.top) / r.height).toFixed(4)})`;
    });
  }

  // screenshots fade up once; big single images drift a little
  const shots = [...document.querySelectorAll('.case-main .cv-img, .case-main .cv-card, .case-main .cv-pair, .case-main .bento-c, .case-main .cv-note')]
    .filter(el => !el.parentElement.closest('.cv-card, .cv-img, .cv-pair, .bento-c'));
  if (!reduce && IO) {
    const later = shots.filter(el => el.getBoundingClientRect().top > innerHeight * 0.92);
    later.forEach(el => el.classList.add('fi'));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    later.forEach(el => io.observe(el));
  }
  const par = [...document.querySelectorAll('.case-main .cv-img > img, [data-par]')];
  if (!reduce && par.length) frames.push(() => {
    if (innerWidth < 761) { par.forEach(el => el.style.removeProperty('--py')); return; }
    par.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > innerHeight + 100) return;
      const amp = +(el.dataset.par || 24);
      const t = clamp((innerHeight - r.top) / (innerHeight + r.height));
      el.style.setProperty('--py', ((0.5 - t) * amp).toFixed(1) + 'px');
    });
  });

  // blocks that build up when they appear (About strengths)
  const blocks = [...document.querySelectorAll('[data-reveal]')];
  if (!reduce && IO) {
    blocks.forEach(el => { if (el.getBoundingClientRect().top > innerHeight * 0.85) el.classList.add('wait'); });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('wait'); io.unobserve(e.target); } }), { threshold: 0.25 });
    blocks.forEach(el => io.observe(el));
  }

  // About process: the line fills with lime while you scroll through, dots light up as it reaches them
  const proc = document.querySelector('[data-proc]');
  if (proc) {
    const fill = proc.querySelector('.pr-line i');
    const steps = [...proc.querySelectorAll('.pr-step')];
    frames.push(() => {
      const r = proc.getBoundingClientRect();
      const reach = reduce ? r.height : clamp(innerHeight * 0.6 - r.top, 0, r.height);
      fill.style.height = reach + 'px';
      steps.forEach(s => { const dot = s.querySelector('.pr-dot'); s.classList.toggle('lit', dot.offsetTop + s.offsetTop <= reach + 2); });
    });
  }

  // phones with a full page inside: open each at its section, nudge once to show it scrolls
  const scrs = [...document.querySelectorAll('.phone.web .scr')];
  const place = s => { s.scrollTop = Number(s.dataset.start || 0) * (s.clientWidth / 393); };
  scrs.forEach(s => {
    const img = s.querySelector('img');
    if (img.complete) place(s); else img.addEventListener('load', () => place(s), { once: true });
    s.addEventListener('scroll', () => (s.dataset.touched = '1'), { once: true, passive: true });
    s.setAttribute('data-lenis-prevent', '');
  });
  addEventListener('resize', () => scrs.forEach(s => !s.dataset.touched && place(s)));
  if (!reduce && IO) {
    const nudge = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      nudge.unobserve(e.target);
      const s = e.target, from = s.scrollTop;
      if (s.scrollHeight - s.clientHeight < 200 || s.dataset.touched) return;
      setTimeout(() => { s.scrollTo({ top: from + 160, behavior: 'smooth' }); setTimeout(() => s.scrollTo({ top: from, behavior: 'smooth' }), 900); }, 300 + Math.random() * 400);
    }), { threshold: 0.7 });
    scrs.forEach(s => nudge.observe(s));
  }

  run();
  addEventListener('load', req);
})();
