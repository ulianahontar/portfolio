// Builds the static site into /dist. No dependencies — run: node build.mjs
import { mkdir, writeFile, cp, rm, readFile } from 'node:fs/promises';
import site from './content/site.mjs';
import en from './content/en.mjs';
import ua from './content/ua.mjs';
import cases, { screens } from './content/cases.mjs';

const OUT = 'dist';
const LANGS = [
  { t: en, prefix: '', code: 'EN' },
  { t: ua, prefix: '/ua', code: 'UA' },
];

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// "black part‖ grey part" → two spans
const two = (s) => {
  const [a, b] = String(s).split('‖');
  return b === undefined ? esc(a) : `${esc(a)}<span class="mute">${esc(b)}</span>`;
};
const nl = (s) => esc(s).replace(/\n/g, '<br>');
const pills = (arr, cls = '') =>
  `<div class="pills ${cls}" aria-hidden="true">${arr
    .map((p, i) => `<span class="pill p${i}">${esc(p)}</span>`)
    .join('')}</div><p class="sr-only">${esc(arr.join(' '))}</p>`;
const label = (txt, cls = '') => `<p class="label ${cls}"><span class="dot"></span>${esc(txt)}</p>`;
const arrow = '<span class="arr" aria-hidden="true">→</span>';
const ext = '<span class="arr" aria-hidden="true">↗</span>';

function phone(img, alt, cls = '') {
  return `<figure class="phone ${cls}"><img src="/img/${img}.webp" alt="${esc(alt)}" width="393" height="852" loading="lazy" decoding="async"></figure>`;
}
function browser(img, alt) {
  return `<figure class="browser"><div class="bar"><i></i><i></i><i></i></div><img src="/img/${img}.webp" alt="${esc(alt)}" width="1440" height="900" loading="lazy" decoding="async"></figure>`;
}
// A real-feeling phone: status bar + the full-length page that scrolls inside the screen
function webPhone(img, alt, start = 0) {
  const sc = screens[img] || { h: 852, sb: '#fff', light: false };
  const sb = `<div class="sb${sc.light ? ' light' : ''}" style="background:${sc.sb}" aria-hidden="true"><b>9:41</b><i></i></div>`;
  return `<figure class="phone web">${sb}<div class="scr" tabindex="0" data-start="${start || sc.start || 0}" aria-label="${esc(alt)}"><img src="/img/${img}.webp" alt="${esc(alt)}" width="393" height="${sc.h}" loading="lazy" decoding="async"></div></figure>`;
}
function laptop(img, alt) {
  return `<figure class="laptop"><div class="screen"><img src="/img/${img}.webp" alt="${esc(alt)}" width="1440" height="900" loading="lazy" decoding="async"></div><div class="base" aria-hidden="true"></div></figure>`;
}
function visual(v, title) {
  if (v.type === 'laptop') return laptop(v.images[0], `${title} website`);
  if (v.type === 'phones')
    return `<div class="phones n${v.images.length}">${v.images.map((im, i) => phone(im, `${title} screen`, `ph${i}`)).join('')}</div>`;
  return browser(v.images[0], `${title} website`);
}

function nav(L, page, path) {
  const n = L.t.ui.nav;
  const other = LANGS.find((x) => x !== L);
  const link = (key, href, txt) =>
    `<a href="${L.prefix}${href}" class="${page === key ? 'on' : ''}"${page === key ? ' aria-current="page"' : ''}>${esc(txt)}</a>`;
  return `<header class="nav-wrap"><nav class="nav" aria-label="Main">
    ${link('home', '/#work', n.work).replace('<a ', '<a data-sec="work" ')}${link('about', '/about/', n.about)}<a href="#contact" data-sec="contact">${esc(n.contact)}</a>
    <span class="sep" aria-hidden="true"></span>
    <span class="langs"><span class="lang on" aria-current="true">${L.code}</span><a class="lang" data-lang href="${other.prefix}${path}" hreflang="${other.t.lang}" lang="${other.t.lang}">${other.code}</a></span>
  </nav></header>`;
}

function footer(L) {
  const u = L.t.ui;
  const btn = (href, txt, cls = '') => (href ? `<a class="btn ghost-d ${cls}" href="${href}" target="_blank" rel="noopener">${esc(txt)} ${ext}</a>` : '');
  return `<footer class="footer" id="contact"><div class="wrap">
    ${label(u.nav.contact, 'on-dark')}
    <h2 class="foot-title">${two(u.footerTitle)}</h2>
    <div class="mail"><a href="mailto:${site.email}" class="mail-link">${site.email}</a><button class="copy" type="button" data-copy="${site.email}" data-done="${esc(u.copied)}">${esc(u.copy)}</button></div>
    <div class="row">${btn(site.links.telegram, 'Telegram')}${btn(site.links.linkedin, 'LinkedIn')}<a class="btn lime" href="${site.links.cv}" target="_blank" rel="noopener">${esc(u.cv)} (PDF) ${ext}</a></div>
    <div class="foot-bottom"><span>© 2026 ${site.name}</span><a href="#top">${esc(u.backToTop)} ↑</a></div>
  </div></footer>`;
}

function layout(L, { title, description, page, path, body, theme = '', head = '' }) {
  const other = LANGS.find((x) => x !== L);
  return `<!doctype html>
<html lang="${L.t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">${head}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:image" content="${site.url}/img/og.png">
<meta name="theme-color" content="#EDEDEB">
<link rel="alternate" hreflang="${L.t.lang}" href="${site.url}${L.prefix}${path}">
<link rel="alternate" hreflang="${other.t.lang}" href="${site.url}${other.prefix}${path}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&display=swap">
<script>document.documentElement.className=('onpagereveal' in window?'vt':'no-vt')+(matchMedia('(prefers-reduced-motion: reduce)').matches?'':' motion');
addEventListener('pagereveal',function(){var h=location.hash,t=h.length>1&&document.getElementById(h.slice(1)),r=document.documentElement;if(t){r.style.scrollBehavior='auto';t.scrollIntoView();r.style.scrollBehavior=''}})</script>
<link rel="stylesheet" href="/styles.css">
<link rel="expect" href="#contact" blocking="render">
<script src="/main.js" defer></script>
</head>
<body class="${theme}" id="top">
<a class="skip" href="#main">${esc(L.t.ui.skipLink)}</a>
${nav(L, page, path)}
<main id="main">${body}</main>
${footer(L)}
</body>
</html>`;
}

// ---------- Home ----------
function caseCard(L, c, i) {
  const t = L.t.cases[c.slug];
  return `<article class="case-card" style="--bg:${c.bg};--fg:${c.fg};--muted:${c.muted};--accent:${c.accent};--line:${c.line};--i:${i}">
    <a class="card-link" href="${L.prefix}/work/${c.slug}/" aria-label="${esc(t.title)} — ${esc(L.t.ui.viewCase)}"></a>
    <div class="card-text">
      <p class="card-meta">${esc(t.meta)}</p>
      <h3 class="card-title">${esc(t.title)}</h3>
      <p class="card-sum">${esc(t.summary)}</p>
      <ul class="tags">${t.tags.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>
      <span class="btn on-card">${esc(L.t.ui.viewCase)} ${arrow}</span>
    </div>
    <span class="outline-num" aria-hidden="true">${c.num}</span>
    <div class="card-visual" style="view-transition-name: v-${c.slug}">${visual(c.card, t.title)}</div>
  </article>`;
}

function home(L) {
  const h = L.t.home, u = L.t.ui;
  const marq = h.marquee.map((m) => `<span>${esc(m)}</span><i aria-hidden="true"></i>`).join('');
  const body = `
  <section class="hero wrap">
    ${label(h.label)}
    <h1 class="name">${site.name}</h1>
    <div class="hero-row">
      <p class="intro">${two(h.intro)}</p>
      <div class="row"><a class="btn dark" href="#work">${esc(u.seeWork)} <span class="arr">↓</span></a><a class="btn light" href="${site.links.cv}" target="_blank" rel="noopener">${esc(u.cv)} ${ext}</a></div>
    </div>
    <div class="hero-foot"><p class="status"><span class="dot green"></span>${esc(h.status)}</p><span class="mute small">${esc(u.scroll)} ↓</span></div>
  </section>
  <section class="pills-sec wrap">${pills(h.pills, 'big')}</section>
  <section class="work wrap" id="work">
    ${label(`${h.workLabel}  (0${cases.length})`)}
    <h2 class="h2">${two(h.workTitle)}</h2>
    <div class="cards">${cases.map((c, i) => caseCard(L, c, i)).join('')}</div>
  </section>
  <section class="marquee" aria-label="${esc(h.marquee.join(', '))}"><div class="band"><div class="track">${marq}${marq}</div></div></section>
  <section class="teaser wrap">
    <div>${label(h.aboutLabel)}<h2 class="h2">${two(h.aboutTitle)}</h2></div>
    <div class="teaser-text"><p class="lead">${esc(h.aboutText)}</p><a class="btn dark" href="${L.prefix}/about/">${esc(u.moreAbout)} ${arrow}</a></div>
    <div class="teaser-pills">${pills(h.aboutPills)}</div>
  </section>`;
  return layout(L, { title: L.t.meta.title, description: L.t.meta.description, page: 'home', path: '/', body });
}

// ---------- About ----------
function about(L) {
  const a = L.t.about, u = L.t.ui;
  const body = `
  <section class="about-hero wrap">
    ${label(a.label)}
    <h1 class="h1">${two(a.headline)}</h1>
    <div class="about-row">
      <div class="story">${a.story.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="row"><a class="btn dark" href="${site.links.cv}" target="_blank" rel="noopener">${esc(u.downloadCv)} ${ext}</a><a class="btn light" href="#contact">${esc(u.getInTouch)}</a></div>
    </div>
  </section>
  <section class="sec soft"><div class="wrap">
    ${label(a.bringLabel)}<h2 class="h2">${esc(a.bringTitle)}</h2>
    <div class="grid3">${a.bring.map((b, i) => `<div class="bring"><span class="outline-num sm" aria-hidden="true">0${i + 1}</span><h3>${esc(b[0])}</h3><p>${esc(b[1])}</p></div>`).join('')}</div>
  </div></section>
  <section class="sec dark"><div class="wrap">
    ${label(a.skillsLabel, 'on-dark')}<h2 class="h2">${esc(a.skillsTitle)}</h2>
    <div class="skills">${a.skills.map(([g, list, acc]) => `<div class="skill-group"><h3 class="${acc ? 'acc' : ''}">${esc(g)}</h3><ul class="chips">${list.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>`).join('')}</div>
    <div class="learning"><h3>${esc(a.learningLabel)}</h3><ul class="chips quiet">${a.learning.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
  </div></section>
  <section class="sec"><div class="wrap">
    ${label(a.processLabel)}<h2 class="h2">${esc(a.processTitle)}</h2>
    <ol class="steps">${a.process.map((s, i) => `<li><span class="n outline-num st" aria-hidden="true">0${i + 1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></li>`).join('')}</ol>
  </div></section>
  <section class="sec soft"><div class="wrap">
    ${label(a.timelineLabel)}<h2 class="h2">${esc(a.timelineTitle)}</h2>
    <ul class="timeline">${a.timeline.map((r) => `<li><span class="when">${esc(r[0])}</span><div><h3>${esc(r[1])}</h3><p>${esc(r[2])}</p></div><span class="kind">${esc(r[3])}</span></li>`).join('')}</ul>
  </div></section>
  <section class="sec"><div class="wrap">${pills(L.t.home.aboutPills)}</div></section>`;
  return layout(L, { title: a.title, description: L.t.meta.description, page: 'about', path: '/about/', body });
}

// ---------- Case ----------
function casePage(L, c, idx) {
  const t = L.t.cases[c.slug], u = L.t.ui;
  const next = cases[(idx + 1) % cases.length];
  const nt = L.t.cases[next.slug];
  const vars = `--bg:${c.bg};--fg:${c.fg};--muted:${c.muted};--accent:${c.accent};--line:${c.line}`;
  const f = t.features;
  const more = f.more
    ? `<div class="more"><h3 class="more-title">${esc(f.more.title)}</h3>
      <p class="more-k">${esc(f.more.desktopLabel)}</p>
      <div class="more-desk n${f.more.desktop.length}">${f.more.desktop.map(([im, cap]) => `<div>${laptop(im, cap)}<p class="cap">${esc(cap)}</p></div>`).join('')}</div>
      <p class="more-k">${esc(f.more.mobileLabel)} <span class="hint">↕ ${esc(f.more.mobileHint)}</span></p>
      <div class="more-mob">${f.more.mobile.map(([im, cap, st]) => `<div>${webPhone(im, cap, st)}<p class="cap">${esc(cap)}</p></div>`).join('')}</div></div>`
    : '';
  const featureBlock = f.laptop
    ? `<div class="feat-rows">${f.items.map((it, i) => `<div class="feat-row${i % 2 ? ' rev' : ''}">${laptop(it[0], it[1])}<div class="feat-txt"><span class="n">0${i + 1}</span><h3>${esc(it[1])}</h3><p>${esc(it[2])}</p></div></div>`).join('')}</div>${more}`
    : `<div class="feat-phones">${f.items.map((it) => `<div>${phone(it[0], it[1])}<h3>${esc(it[1])}</h3><p>${esc(it[2])}</p></div>`).join('')}</div>`;
  const dec = t.decisions.items.map((d, i) => `
    <article class="decision">
      <div class="dec-head"><span class="outline-num md" aria-hidden="true">0${i + 1}</span><h3>${esc(d.title)}</h3></div>
      <dl class="dec-body">
        <div><dt>${esc(u.problem)}</dt><dd>${esc(d.problem)}</dd></div>
        <div><dt>${esc(u.hypothesis)}</dt><dd>${esc(d.hypothesis)}</dd></div>
        <div><dt>${esc(u.solution)}</dt><dd>${esc(d.solution)}</dd></div>
        <div class="proof ${d.validated ? 'yes' : 'no'}"><dt>${esc(u.proof)}</dt><dd>${esc(d.proof)}</dd></div>
      </dl>
    </article>`).join('');
  const body = `
  <section class="cover" style="${vars}">
    <div class="wrap cover-grid">
      <div class="cover-text">
        <a class="back" href="${L.prefix}/#work">← ${esc(u.allWork)}</a><span class="count">${c.num} / 0${cases.length}</span>
        <p class="card-meta">${esc(t.meta)}</p>
        <h1 class="case-title">${esc(t.title)}</h1>
        <p class="case-lead">${esc(t.lead)}</p>
        <dl class="facts">
          <div><dt>${esc(u.role)}</dt><dd>${esc(t.facts.role)}</dd></div>
          <div><dt>${esc(u.format)}</dt><dd>${esc(t.facts.format)}</dd></div>
          <div><dt>${esc(u.tools)}</dt><dd>${esc(t.facts.tools)}</dd></div>
          <div><dt>${esc(u.year)}</dt><dd>${esc(t.facts.year)}</dd></div>
        </dl>
      </div>
      <div class="cover-visual" style="view-transition-name: v-${c.slug}">${visual(c.cover, t.title)}</div>
    </div>
  </section>

  <section class="sec"><div class="wrap ctx">
    <div>${label(`01 · ${u.sec[0]}`)}<h2 class="h2">${esc(t.context.title)}</h2><p class="lead">${esc(t.context.text)}</p></div>
    <div class="ctx-cards">${t.context.cards.map((k) => `<div class="ctx-card"><h3>${esc(k[0])}</h3><p>${esc(k[1])}</p></div>`).join('')}</div>
  </div></section>

  <section class="sec soft"><div class="wrap">
    ${label(`02 · ${u.sec[1]}`)}<h2 class="h2">${esc(t.approach.title)}</h2><p class="lead narrow">${esc(t.approach.text)}</p>
    <ol class="approach">${t.approach.steps.map((s, i) => `<li class="${i === t.approach.steps.length - 1 ? 'final' : ''}" style="${vars}"><span class="k">${esc(s[0])}</span><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p></li>`).join('')}</ol>
  </div></section>

  <section class="sec"><div class="wrap">
    ${label(`03 · ${u.sec[2]}`)}<h2 class="h2">${esc(t.process.title)}</h2>
    <ol class="process">${t.process.steps.map((s, i) => `<li><span class="n">0${i + 1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></li>`).join('')}</ol>
  </div></section>

  <section class="sec themed" style="${vars}"><div class="wrap">
    ${label(`04 · ${u.sec[3]}`, 'on-dark')}<h2 class="h2">${esc(f.title)}</h2>
    ${featureBlock}
  </div></section>

  <section class="sec"><div class="wrap">
    ${label(`05 · ${u.sec[4]}`)}<h2 class="h2">${two(t.decisions.title)}</h2>
    <div class="decisions">${dec}</div>
  </div></section>

  <section class="sec soft"><div class="wrap">
    ${label(`06 · ${u.sec[5]}`)}<h2 class="h2">${esc(t.result.title)}</h2>
    <div class="grid3 result">${t.result.items.map((r) => `<div><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p></div>`).join('')}</div>
    <p class="quote">${esc(t.result.quote)}</p>
    ${c.prototype ? `<a class="btn dark" href="${c.prototype}" target="_blank" rel="noopener">${esc(u.openPrototype)} ${ext}</a>` : ''}
  </div></section>

  <section class="sec"><div class="wrap">
    ${label(`07 · ${u.sec[6]}`)}<h2 class="h2">${esc(t.next.title)}</h2>
    <ol class="grid3 nexts">${t.next.items.map((r, i) => `<li><span class="n">0${i + 1}</span><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p></li>`).join('')}</ol>
  </div></section>

  <section class="sec next-sec"><div class="wrap">
    <a class="next-card" href="${L.prefix}/work/${next.slug}/" style="--bg:${next.bg};--fg:${next.fg};--muted:${next.muted};--accent:${next.accent}${next.glow ? `;--glow:${next.glow}` : ''}">
      <span class="k">${esc(u.nextCase)}</span><span class="next-title">${esc(nt.title)} ${arrow}</span><span class="next-meta">${esc(nt.meta)}</span>
      <span class="outline-num" aria-hidden="true">${next.num}</span>
    </a>
  </div></section>`;
  return layout(L, { title: `${t.title} — ${site.name}`, description: t.lead, page: 'case', path: `/work/${c.slug}/`, body, theme: 'case' });
}

// ---------- Lab: numeral styles to choose from (not linked anywhere, not indexed) ----------
function lab(L) {
  const styles = [
    ['a', 'A · Суцільні жирні', 'Без контуру: щільні жирні цифри Onest. На світлому — чорні, на картках — кольором кейсу.'],
    ['b', 'B · Ледь помітний водяний знак', 'Величезні суцільні цифри майже в тон фону, частково виходять за край блоку. Тихий фон, а не акцент.'],
    ['c', 'C · Курсивний serif', 'Редакційний акцент: тонкий курсив з засічками (Instrument Serif) у парі з гротеском Onest.'],
    ['d', 'D · Моно-лічильник', 'Технічний стиль, як в інтерфейсі: моноширинний шрифт, номер і загальна кількість — 01 / 05.'],
    ['e', 'E · Точкова матриця', 'Цифри з крапок, як на табло (шрифт Doto). Перегукується з лаймовими крапками в мітках секцій.'],
    ['f', 'F · Лаймова плашка', 'Цифра всередині лаймової «пігулки», як pills на сайті. Найбільш графічний варіант.'],
  ];
  const nums = ['01', '02', '03'];
  const cards = [['#141414', '#FF8E39'], ['#062653', '#FFD600'], ['#362110', '#E9C9A6']];
  const n = (st, x, i) => st === 'd' ? `<span class="ln ${st}">${x}<small> / 0${nums.length}</small></span>` : `<span class="ln ${st}">${x}</span>`;
  const body = `
  <section class="sec"><div class="wrap">
    ${label('Lab · numerals')}
    <h1 class="h2">Як можуть виглядати‖ великі цифри.</h1>
    <p class="lead narrow">Тестова сторінка, на сайті її не видно. Тут тільки вигляд, без анімацій — спершу обираємо стиль, потім рух.</p>
    ${styles.map(([st, t, d]) => `<section class="lab-block">
      <h2 class="lab-t">${esc(t)}</h2><p class="lab-d">${esc(d)}</p>
      <div class="lab-light">${nums.map((x, i) => `<div>${n(st, x, i)}<p>${esc(L.t.about.process[i][0])}</p></div>`).join('')}</div>
      <div class="lab-dark">${cards.map(([bg, ac], i) => `<div style="--cbg:${bg};--cac:${ac}">${n(st, nums[i], i)}</div>`).join('')}</div>
      ${st === 'b' ? `<p class="lab-sub">Неон при наведенні · варіант 1: по краю знака загорається тонка неонова лінія</p>
      <div class="lab-dark glow1">${cards.map(([bg, ac], i) => `<div style="--cbg:${bg};--cac:${ac}">${n(st, nums[i], i)}</div>`).join('')}</div>
      <p class="lab-sub">Неон при наведенні · варіант 2: сам знак розгоряється кольором зсередини</p>
      <div class="lab-dark glow2">${cards.map(([bg, ac], i) => `<div style="--cbg:${bg};--cac:${ac}">${n(st, nums[i], i)}</div>`).join('')}</div>
      <p class="lab-sub">На світлому фоні · варіант 1</p>
      <div class="lab-light glow1">${nums.map((x, i) => `<div>${n(st, x, i)}<p>${esc(L.t.about.process[i][0])}</p></div>`).join('')}</div>` : ''}
    </section>`).join('')}
  </div></section>`;
  return layout(L, { title: `Lab — ${site.name}`, description: 'Numeral styles', page: '', path: '/lab/', body,
    head: '\n<meta name="robots" content="noindex">\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Doto:wght@700;900&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@300;500&display=swap">' });
}

function notFound(L) {
  const body = `<section class="nf wrap"><span class="outline-num xl" aria-hidden="true">404</span><h1 class="h2">${esc(L.t.ui.notFound)}</h1><a class="btn dark" href="${L.prefix}/#work">${esc(L.t.ui.notFoundLink)} ${arrow}</a></section>`;
  return layout(L, { title: `404 — ${site.name}`, description: L.t.meta.description, page: '', path: '/', body });
}

// ---------- Write ----------
async function out(path, html) {
  const file = `${OUT}${path}${path.endsWith('/') ? 'index.html' : ''}`;
  await mkdir(file.slice(0, file.lastIndexOf('/')), { recursive: true });
  await writeFile(file, html);
}

await rm(OUT, { recursive: true, force: true });
await cp('public', OUT, { recursive: true });
await cp('src/styles.css', `${OUT}/styles.css`);
await cp('src/main.js', `${OUT}/main.js`);
for (const L of LANGS) {
  await out(`${L.prefix}/`, home(L));
  await out(`${L.prefix}/about/`, about(L));
  for (const [i, c] of cases.entries()) await out(`${L.prefix}/work/${c.slug}/`, casePage(L, c, i));
}
await out('/lab/', lab(LANGS[0]));
await writeFile(`${OUT}/404.html`, notFound(LANGS[0]));
console.log('Built', (await readFile(`${OUT}/index.html`, 'utf8')).length, 'bytes home');
