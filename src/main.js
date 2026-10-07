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
    setTimeout(() => (location.href = a.href), 320);
  });
});
// Coming back with the browser's Back button: undo the pressed state
addEventListener('pageshow', (e) => {
  if (e.persisted) document.querySelectorAll('.case-card.leaving').forEach((c) => { c.classList.remove('leaving'); c.querySelector('.ripple')?.remove(); });
});
