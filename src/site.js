// Shared behaviour for every page: grain, Lenis (desktop), smooth anchors, nav state,
// line reveals, cursor, copy e-mail. Page-specific motion lives in home.js / page.js.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // grain
  try {
    const g = document.querySelector('.grain');
    if (g) {
      const c = document.createElement('canvas'); c.width = c.height = 160;
      const x = c.getContext('2d'), d = x.createImageData(160, 160);
      for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
      x.putImageData(d, 0, 0); g.style.backgroundImage = `url(${c.toDataURL()})`;
    }
  } catch (e) {}

  // smooth scroll on desktop only
  let lenis = null;
  if (!reduce && fine && window.Lenis) {
    lenis = new Lenis({ duration: 1.25, easing: t => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
  }
  window.siteLenis = lenis;
  const go = (el, offset = -20) => {
    if (lenis) lenis.scrollTo(el, { offset, duration: 1.6 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };
  window.siteScrollTo = go;
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href*="#"]'); if (!a || e.defaultPrevented) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.pathname !== location.pathname || u.hash.length < 2) return;
    const el = document.getElementById(u.hash.slice(1)); if (!el) return;
    e.preventDefault();
    go(el, u.hash === '#top' ? 0 : -20);
  });

  // nav: lime on the section that is on screen; otherwise on the page's own item
  const links = [...document.querySelectorAll('.pnav a[data-sec]')];
  const base = document.querySelector('.pnav a[data-page]');
  const secs = links.map(a => document.getElementById(a.dataset.sec)).filter(Boolean);
  const navFrame = () => {
    let cur = null;
    for (const s of secs) if (s.getBoundingClientRect().top < innerHeight * 0.45) cur = s.id;
    links.forEach(a => a.classList.toggle('on', a.dataset.sec === cur));
    if (base) base.classList.toggle('on', !cur);
  };
  let q = false;
  const req = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; navFrame(); }); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
  navFrame();

  // headings marked .split are cut into real lines (by measuring where words wrap), each line in its own mask;
  // once revealed they go back to plain text so they reflow normally on resize
  const split = el => {
    const txt = el.textContent.trim(), words = txt.split(/\s+/);
    el.textContent = '';
    const spans = words.map((w, i) => { const s = document.createElement('span'); s.textContent = w + (i < words.length - 1 ? ' ' : ''); el.appendChild(s); return s; });
    const rows = [];
    spans.forEach(s => { const t = s.offsetTop; if (!rows.length || Math.abs(rows[rows.length - 1].t - t) > 2) rows.push({ t, w: [] }); rows[rows.length - 1].w.push(s.textContent); });
    el.textContent = '';
    rows.forEach((r, i) => {
      const o = document.createElement('span'); o.className = 'rl wait';
      const n = document.createElement('span'); n.textContent = r.w.join(''); n.style.transitionDelay = (i * 0.12) + 's';
      o.appendChild(n); el.appendChild(o);
    });
    el.setAttribute('aria-label', txt);
    el._plain = txt; el._rows = rows.length;
  };
  // hero lines (.rl.rl-in) slide in once the page is shown
  const intro = [...document.querySelectorAll('.rl.rl-in')];
  if (intro.length) requestAnimationFrame(() => requestAnimationFrame(() => intro.forEach((el, i) => { el.firstElementChild.style.transitionDelay = (0.1 + i * 0.12) + 's'; el.classList.add('in'); })));

  const rls = [...document.querySelectorAll('.rl:not(.rl-in)')];
  const splits = [...document.querySelectorAll('.split')];
  if (!reduce && 'IntersectionObserver' in window) {
    rls.forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight) {
        el.classList.add('wait');
        const i = [...el.parentElement.children].indexOf(el);
        el.firstElementChild.style.transitionDelay = (i % 3) * 0.12 + 's';
      }
    });
    splits.forEach(el => { if (el.getBoundingClientRect().top > innerHeight * 0.9) split(el); });
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target; io.unobserve(el);
      if (el._plain) {
        el.querySelectorAll('.rl').forEach(r => r.classList.remove('wait'));
        setTimeout(() => { el.textContent = el._plain; el.removeAttribute('aria-label'); }, 1200 + el._rows * 120);
      } else el.classList.remove('wait');
    }), { threshold: 0.2 });
    rls.forEach(el => io.observe(el));
    splits.forEach(el => el._plain && io.observe(el));
  }

  // page transitions (the incoming side is handled by the inline script in <head>): only morph the case card/cover pairs that are actually on screen,
  // otherwise a card far above the fold would fly in from nowhere
  const named = () => [...document.querySelectorAll('[style*="view-transition-name"]')];
  const offscreen = el => { const r = el.getBoundingClientRect(); return r.bottom < 0 || r.top > innerHeight; };
  const hide = () => named().forEach(el => { if (!el.dataset.vtn) el.dataset.vtn = el.style.viewTransitionName; if (offscreen(el.closest('[data-cursor], .ccover') || el)) el.style.viewTransitionName = 'none'; });
  const restore = () => named().forEach(el => { if (el.dataset.vtn) el.style.viewTransitionName = el.dataset.vtn; });
  addEventListener('pageswap', e => { if (e.viewTransition) hide(); });
  addEventListener('pageshow', e => { if (e.persisted) restore(); });

  // cursor
  const cur = document.querySelector('.cur');
  if (cur && fine && !reduce) {
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; cur.classList.toggle('big', !!e.target.closest('[data-cursor]')); }, { passive: true });
    const tick = () => { cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18; cur.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(tick); }; tick();
  }

  // copy e-mail
  const copy = document.getElementById('copy');
  if (copy) copy.addEventListener('click', () => {
    const t = document.getElementById('email').textContent;
    const set = txt => copy.querySelectorAll('.roll > span').forEach(s => (s.textContent = txt));
    const done = () => { set('Copied ✓'); clearTimeout(copy._t); copy._t = setTimeout(() => set('Copy'), 1600); };
    const select = () => getSelection().selectAllChildren(document.getElementById('email'));
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, select); else select();
  });
})();
