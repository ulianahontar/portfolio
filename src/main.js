// First visit always starts at the top: no remembered scroll, no jump to an old #section from a shared link
try {
  const nav = performance.getEntriesByType('navigation')[0];
  const fromSite = document.referrer && new URL(document.referrer).origin === location.origin;
  const fresh = (nav && nav.type === 'reload') || (!fromSite && (!nav || nav.type === 'navigate'));
  if (fresh && !sessionStorage.getItem('scrollRatio')) {
    history.scrollRestoration = 'manual';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    const top = () => { document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, 0); document.documentElement.style.scrollBehavior = ''; };
    top();
    addEventListener('load', top, { once: true });
  }
} catch {}

// Arriving at /#work or /#contact from another page: be on that section before anything animates
if (location.hash.length > 1) {
  const t = document.getElementById(location.hash.slice(1));
  if (t) { document.documentElement.style.scrollBehavior = 'auto'; t.scrollIntoView(); document.documentElement.style.scrollBehavior = ''; }
}

// Copy e-mail button
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-copy]');
  if (!btn) return;
  const text = btn.dataset.copy;
  const label = btn.textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const r = document.createRange();
    r.selectNodeContents(btn.previousElementSibling);
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  btn.textContent = btn.dataset.done;
  setTimeout(() => (btn.textContent = label), 1800);
});

// Language switch keeps the reader at the same place on the page
document.querySelectorAll('[data-lang]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const max = document.documentElement.scrollHeight - innerHeight;
    try { sessionStorage.setItem('scrollRatio', String(max > 0 ? scrollY / max : 0)); } catch {}
    // let the thumb slide to the new language before the page changes
    if (e.metaKey || e.ctrlKey || e.shiftKey || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    a.closest('.langs').classList.add('go');
    setTimeout(() => (location.href = a.href), 380);
  });
});
addEventListener('pageshow', (e) => { if (e.persisted) document.querySelectorAll('.langs.go').forEach((l) => l.classList.remove('go')); });
try {
  const r = sessionStorage.getItem('scrollRatio');
  if (r !== null) {
    sessionStorage.removeItem('scrollRatio');
    const go = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.scrollBehavior = 'auto';
      scrollTo(0, Number(r) * max);
      document.documentElement.style.scrollBehavior = '';
    };
    if (document.readyState === 'complete') go(); else addEventListener('load', go);
  }
} catch {}

// Highlight Work / Contact in the nav while their section is on screen
const navLinks = [...document.querySelectorAll('.nav [data-sec]')];
const sections = navLinks.map((a) => document.getElementById(a.dataset.sec)).filter(Boolean);
if (sections.length && 'IntersectionObserver' in window) {
  const base = document.querySelector('.nav a[aria-current="page"]');
  const visible = new Set();
  const update = () => {
    const id = sections.map((s) => s.id).reverse().find((x) => visible.has(x));
    navLinks.forEach((a) => a.classList.toggle('on', a.dataset.sec === id));
    if (base && !base.dataset.sec) base.classList.toggle('on', !id);
    if (base && base.dataset.sec === 'work' && !id) base.classList.remove('on');
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
    update();
  }, { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach((s) => io.observe(s));
}

// Card click: short press + ripple, then go to the case (the view transition takes over)
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.case-card .card-link').forEach((a) => {
  a.addEventListener('click', (e) => {
    if (calm || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    const card = a.closest('.case-card');
    const r = card.getBoundingClientRect();
    const dot = document.createElement('span');
    dot.className = 'ripple';
    dot.style.left = `${e.clientX - r.left}px`;
    dot.style.top = `${e.clientY - r.top}px`;
    card.appendChild(dot);
    card.classList.add('leaving');
    setTimeout(() => (location.href = a.href), 280);
  });
});
// Coming back with the browser's Back button: undo the pressed state
addEventListener('pageshow', (e) => {
  if (e.persisted) document.querySelectorAll('.case-card.leaving').forEach((c) => { c.classList.remove('leaving'); c.querySelector('.ripple')?.remove(); });
});

// Phones with full pages inside: open each at its section, and give a small hint that it scrolls
const scrs = [...document.querySelectorAll('.phone.web .scr')];
const place = (s) => { s.scrollTop = Number(s.dataset.start || 0) * (s.clientWidth / 393); };
scrs.forEach((s) => {
  const img = s.querySelector('img');
  if (img.complete) place(s); else img.addEventListener('load', () => place(s), { once: true });
  s.addEventListener('scroll', () => (s.dataset.touched = '1'), { once: true, passive: true });
});
addEventListener('resize', () => scrs.forEach((s) => !s.dataset.touched && place(s)));
if (!calm && 'IntersectionObserver' in window) {
  const nudge = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    nudge.unobserve(e.target);
    const s = e.target, from = s.scrollTop;
    if (s.scrollHeight - s.clientHeight < 200 || s.dataset.touched) return;
    setTimeout(() => { s.scrollTo({ top: from + 160, behavior: 'smooth' }); setTimeout(() => s.scrollTo({ top: from, behavior: 'smooth' }), 900); }, 300 + Math.random() * 400);
  }), { threshold: 0.7 });
  scrs.forEach((s) => nudge.observe(s));
}

// Sections ease in as they enter the screen
if (document.documentElement.classList.contains('motion') && 'IntersectionObserver' in window) {
  const sel = '.sec .label, .sec .h2, .sec .lead, .ctx-card, .approach li, .process li, .feat-row, .feat-phones > div, .more-desk > div, .more-mob > div, .decision, .result > div, .quote, .nexts li, .bring, .skill-group, .steps li, .timeline li, .teaser > div, .work .h2';
  const els = [...document.querySelectorAll(sel)].filter((el) => el.getBoundingClientRect().top > innerHeight * 0.9);
  els.forEach((el) => {
    const sibs = [...el.parentElement.children].filter((x) => x.matches(sel));
    el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 5) * 0.1}s`);
    el.classList.add('rv');
  });
  const rio = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((el) => rio.observe(el));
}

// Without cross-page transitions: fade the page out before leaving
if (document.documentElement.classList.contains('no-vt') && !calm) {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || a.target || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || (u.pathname === location.pathname && u.hash)) return;
    e.preventDefault();
    document.body.classList.add('leaving-page');
    setTimeout(() => (location.href = u.href), 260);
  });
  addEventListener('pageshow', (e) => e.persisted && document.body.classList.remove('leaving-page'));
}

// "See work" in the hero: a slow, eased scroll down to the work section
document.querySelectorAll('.hero a[href="#work"]').forEach((a) => a.addEventListener('click', (e) => {
  const t = document.querySelector('#work .work-pills') || document.getElementById('work');
  if (!t || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  e.stopPropagation();
  const root = document.documentElement;
  const pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
  const to = Math.min(root.scrollHeight - innerHeight, t.getBoundingClientRect().top + scrollY - 84);
  if (calm) { root.style.scrollBehavior = 'auto'; scrollTo(0, to); root.style.scrollBehavior = ''; return; }
  const from = scrollY, dist = to - from, dur = Math.min(1600, Math.max(900, Math.abs(dist) * 1.1));
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  let start = null, stop = false;
  const cancel = () => (stop = true);
  addEventListener('wheel', cancel, { once: true, passive: true });
  addEventListener('touchstart', cancel, { once: true, passive: true });
  root.style.scrollBehavior = 'auto';
  const step = (now) => {
    if (stop) { root.style.scrollBehavior = ''; return; }
    start ??= now;
    const k = Math.min(1, (now - start) / dur);
    scrollTo(0, from + dist * ease(k));
    if (k < 1) requestAnimationFrame(step); else root.style.scrollBehavior = '';
  };
  requestAnimationFrame(step);
}));

// In-page links (Work, Contacts, See work, Back to top) use the same fade as moving between pages
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href*="#"]');
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin || u.pathname !== location.pathname || !u.hash) return;
  const target = u.hash === '#top' ? document.body : document.getElementById(u.hash.slice(1));
  if (!target) return;
  e.preventDefault();
  const jump = () => {
    document.documentElement.style.scrollBehavior = 'auto';
    if (target === document.body) scrollTo(0, 0); else target.scrollIntoView();
    document.documentElement.style.scrollBehavior = '';
  };
  if (calm) return jump();
  if (document.startViewTransition) {
    const root = document.documentElement;
    root.classList.add('vt-local');
    document.startViewTransition(jump).finished.finally(() => root.classList.remove('vt-local'));
  } else {
    const m = document.querySelector('main'), f = document.querySelector('footer');
    [m, f].forEach((x) => (x.style.cssText = 'transition:opacity .3s ease;opacity:0'));
    setTimeout(() => { jump(); requestAnimationFrame(() => [m, f].forEach((x) => (x.style.cssText = 'transition:opacity .6s ease;opacity:1'))); }, 300);
  }
});

// Work cards: while the next card slides over, the one underneath shrinks a little and dims,
// so at the end the three cards sit as a visible stack instead of merging into one
const stack = [...document.querySelectorAll('.case-card')];
if (stack.length > 1) {
  let busy = false;
  const layer = () => {
    busy = false;
    if (getComputedStyle(stack[0]).position !== 'sticky') { stack.forEach((c) => { c.style.removeProperty('--s'); c.style.removeProperty('--b'); }); return; }
    const rects = stack.map((c) => c.getBoundingClientRect());
    stack.forEach((c, i) => {
      let depth = 0;
      for (let j = i + 1; j < stack.length; j++) {
        const stuckTop = parseFloat(getComputedStyle(stack[j]).top);
        const p = 1 - (rects[j].top - stuckTop) / rects[i].height;
        depth += Math.max(0, Math.min(1, p));
      }
      c.style.setProperty('--s', (1 - depth * 0.045).toFixed(4));
      c.style.setProperty('--b', (1 - depth * 0.12).toFixed(3));
    });
  };
  addEventListener('scroll', () => { if (!busy) { busy = true; requestAnimationFrame(layer); } }, { passive: true });
  addEventListener('resize', layer);
  layer();
}

// Touch screens have no hover: light up the block that crosses the middle of the screen instead
if (matchMedia('(hover: none)').matches) {
  const els = [...document.querySelectorAll('.case-card, .next-card, .decision, .bring, .steps li')];
  let queued = false;
  const mark = () => {
    queued = false;
    const mid = innerHeight / 2;
    els.forEach((el) => { const r = el.getBoundingClientRect(); el.classList.toggle('lit', r.top <= mid && r.bottom >= mid); });
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
  mark();
}

// Floating "back to top" button: shown once the first screen is scrolled past
const toTop = document.querySelector('.to-top');
if (toTop) {
  let q = false;
  const upd = () => { q = false; toTop.classList.toggle('show', scrollY > innerHeight * 0.9); };
  addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(upd); } }, { passive: true });
  upd();
}

// Custom cursor: the "→" pill from the slogans follows the mouse and turns toward where it moves
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !calm) {
  const root = document.documentElement;
  const cur = document.createElement('div'); cur.className = 'cur';
  const uk = root.lang === 'uk';
  cur.innerHTML = `<div class="cur-pill"><span class="cur-txt">${uk ? 'Переглянути кейс' : 'View case'}</span><span class="cur-arr">→</span></div>`;
  document.body.appendChild(cur);
  const arr = cur.querySelector('.cur-arr');
  let x = -100, y = -100, cx = -100, cy = -100, ang = 0, lx = 0, ly = 0;
  addEventListener('mousemove', (e) => {
    x = e.clientX; y = e.clientY;
    const dx = x - lx, dy = y - ly; lx = x; ly = y;
    if (dx * dx + dy * dy > 9) {
      let target = Math.atan2(dy, dx) * 180 / Math.PI;
      let diff = ((target - ang + 540) % 360) - 180;   // shortest turn
      ang += diff * 0.35;
      arr.style.setProperty('--a', `${ang.toFixed(1)}deg`);
    }
    root.classList.add('cur-on');
    const t = e.target;
    const view = !!t.closest('.case-card, .next-card');
    root.classList.toggle('cur-view', view);
    root.classList.toggle('cur-link', !view && !!t.closest('a, button, [data-copy]'));
    root.classList.toggle('cur-dark', !!t.closest('.footer, .case-card, .next-card, .cover, .sec.themed, .sec.dark, .marquee, .nav'));
  }, { passive: true });
  document.addEventListener('mouseleave', () => root.classList.remove('cur-on'));
  addEventListener('mousedown', () => root.classList.add('cur-down'));
  addEventListener('mouseup', () => root.classList.remove('cur-down'));
  const loop = () => {
    cx += (x - cx) * 0.35; cy += (y - cy) * 0.35;
    cur.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(loop);
  };
  loop();
}
