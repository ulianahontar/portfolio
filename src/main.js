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
