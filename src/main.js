// First visit always starts at the top: no remembered scroll, no jump to an old #section from a shared link
try {
  const nav = performance.getEntriesByType('navigation')[0];
  const fromSite = document.referrer && new URL(document.referrer).origin === location.origin;
  const fresh = !fromSite && (!nav || nav.type === 'navigate' || nav.type === 'reload');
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
  a.addEventListener('click', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    try { sessionStorage.setItem('scrollRatio', String(max > 0 ? scrollY / max : 0)); } catch {}
  });
});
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
  }, { rootMargin: '-40% 0px -40% 0px' });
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
    history.pushState(null, '', u.hash === '#top' ? location.pathname : u.hash);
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

// Decorative numerals
const decos = [...document.querySelectorAll('.outline-num')];
if (document.documentElement.classList.contains('motion') && decos.length) {
  const cardNum = (d) => d.closest('.case-card, .next-card');
  // odometer markup for every numeral outside the case cards
  decos.filter((d) => !cardNum(d)).forEach((d) => {
    const txt = d.textContent.trim();
    d.innerHTML = [...txt].map((ch, i) => /\d/.test(ch)
      ? `<span class="odo"><span style="--n:${ch};--i:${i}">${'01234567890123456789'.split('').map((x) => `<i>${x}</i>`).join('')}</span></span>`
      : ch).join('');
    d.classList.add('odo-on');
  });
  if ('IntersectionObserver' in window) {
    decos.filter(cardNum).forEach((d) => d.classList.add('deco'));
    // card numerals are clipped while hidden, so watch their card instead of the numeral itself
    const dio = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const d = e.target.matches('.outline-num') ? e.target : e.target.querySelector('.outline-num');
      d.classList.add(d.classList.contains('odo-on') ? 'rolled' : 'drawn');
      dio.unobserve(e.target);
    }), { rootMargin: '0px 0px -10% 0px', threshold: 0.25 });
    decos.forEach((d) => dio.observe(cardNum(d) || d));
  } else decos.forEach((d) => d.classList.add('rolled', 'drawn'));
  let ticking = false;
  const drift = () => {
    ticking = false;
    const h = innerHeight;
    decos.forEach((d) => {
      if (cardNum(d)) return;
      const r = d.getBoundingClientRect();
      if (r.bottom < -200 || r.top > h + 200) return;
      const k = ((r.top + r.height / 2) - h / 2) / h;
      const amp = Math.min(70, r.height * 0.35);
      d.style.setProperty('--py', `${(k * -amp).toFixed(1)}px`);
    });
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(drift); } }, { passive: true });
  drift();
}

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
