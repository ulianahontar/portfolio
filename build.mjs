// Builds the static site into /dist. No dependencies — run: node build.mjs
import { mkdir, writeFile, cp, rm, readFile } from 'node:fs/promises';
import site from './content/site.mjs';
import en from './content/en.mjs';
import cases, { screens } from './content/cases.mjs';
import cv, { phone as cvPhone } from './content/cv.mjs';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
const ver = f => createHash('md5').update(readFileSync(f)).digest('hex').slice(0, 8);
const V = { css: ver('src/styles.css'), js: ver('src/main.js'), hcss: ver('src/home.css'), hjs: ver('src/home.js') };

const OUT = 'dist';
const LANGS = [
  { t: en, prefix: '', code: 'EN' },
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
// section labels: "[02] APPROACH" — small caps, a number in brackets when there is one
const label = (txt, cls = '') => {
  const m = String(txt).match(/^(\d+)\s*·\s*(.+)$/);
  return `<p class="label ${cls}">${m ? `<span class="lb-n">[${esc(m[1])}]</span>` : ''}<span>${esc(m ? m[2] : txt)}</span></p>`;
};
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
function trio(v, alt, eager = false) {
  return `<div class="trio"><img class="trio-map" src="/img/${v.map}.svg" alt="" aria-hidden="true" width="1110" height="720"><img class="trio-img" src="/img/${v.image}.webp" alt="${esc(alt)}" width="2400" height="1494"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}></div>`;
}
function visual(v, title) {
  if (v.type === 'trio') return trio(v, `${title}: three app screens`);
  if (v.type === 'cut') return `<figure class="card-cut"><img src="/img/${v.image}.webp" alt="${esc(v.alt || title)}" width="${v.w}" height="${v.h}" loading="lazy" decoding="async"></figure>`;
  if (v.type === 'image') return `<figure class="card-img"><img src="/img/${v.image}.webp" alt="${esc(v.alt || title)}" width="${v.w}" height="${v.h}" loading="lazy" decoding="async"></figure>`;
  if (v.type === 'laptop') return laptop(v.images[0], `${title} website`);
  if (v.type === 'phones')
    return `<div class="phones n${v.images.length}">${v.images.map((im, i) => phone(im, `${title} screen`, `ph${i}`)).join('')}</div>`;
  return browser(v.images[0], `${title} website`);
}

function nav(L, page, path) {
  const n = L.t.ui.nav;
  const link = (key, href, txt) =>
    `<a href="${L.prefix}${href}" class="${page === key ? 'on' : ''}"${page === key ? ' aria-current="page"' : ''}>${esc(txt)}</a>`;
  return `<header class="nav-wrap"><nav class="nav" aria-label="Main">
    <a class="nav-home" href="/" aria-label="Home">UH</a>${link('home', '/#work', n.work).replace('<a ', '<a data-sec="work" ')}${link('about', '/about/', n.about)}<a href="#contact" data-sec="contact">${esc(n.contact)}</a>
  </nav></header>`;
}

function footer(L) {
  const u = L.t.ui;
  const btn = (href, txt, cls = '') => (href ? `<a class="btn ghost-d ${cls}" href="${href}" target="_blank" rel="noopener">${esc(txt)} ${ext}</a>` : '');
  return `<footer class="footer" id="contact"><div class="wrap">
    <div class="foot-top">${label(u.footerLabel, 'on-dark')}<p class="avail"><span class="pulse" aria-hidden="true"></span>${esc(u.available)}</p></div>
    <h2 class="foot-title">${two(u.footerTitle)}</h2>
    <div class="mail"><a href="mailto:${site.email}" class="mail-link">${site.email}</a><button class="copy" type="button" data-copy="${site.email}" data-done="${esc(u.copied)}">${esc(u.copy)}</button></div>
    <div class="row">${btn(site.links.telegram, 'Telegram')}${btn(site.links.linkedin, 'LinkedIn')}<a class="btn lime" href="/cv/${cv.en.file}" target="_blank" rel="noopener">${esc(u.cv)} (PDF) ${ext}</a></div>
    <div class="foot-bottom"><span>© 2026 ${site.name}</span><span class="sig">${esc(u.signature)}</span></div>
  </div></footer>
  <a class="to-top" href="#top" aria-label="${esc(u.backToTop)}"><span aria-hidden="true">↑</span></a>`;
}

function layout(L, { title, description, page, path, body, theme = '', head = '' }) {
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
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&display=swap">
<script>try{var n=performance.getEntriesByType('navigation')[0];if(n&&n.type==='reload'&&!sessionStorage.getItem('scrollRatio')){history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search)}}catch(e){}
document.documentElement.className=('onpagereveal' in window?'vt':'no-vt')+(matchMedia('(prefers-reduced-motion: reduce)').matches?'':' motion');
addEventListener('pagereveal',function(){var h=location.hash,t=h.length>1&&document.getElementById(h.slice(1)),r=document.documentElement;if(t){r.style.scrollBehavior='auto';t.scrollIntoView();r.style.scrollBehavior=''}})</script>
<link rel="stylesheet" href="/styles.css?v=${V.css}">
<link rel="expect" href="#contact" blocking="render">
<script src="/main.js?v=${V.js}" defer></script>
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
  return `<article class="case-card" style="--bg:${c.bg};--fg:${c.fg};--muted:${c.muted};--accent:${c.accent};--line:${c.line};--i:${i}${c.glow ? `;--glow:${c.glow}` : ''}">
    <a class="card-link" href="${L.prefix}/work/${c.slug}/" aria-label="${esc(t.title)} — ${esc(L.t.ui.viewCase)}"></a>
    <div class="card-text">
      <p class="card-meta">${esc(t.coverMeta || t.meta)}</p>
      <h3 class="card-title">${esc(t.title)}</h3>
      <p class="card-sum">${esc(t.summary)}</p>
      <ul class="tags">${t.tags.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>
      <span class="btn on-card">${esc(L.t.ui.viewCase)} ${arrow}</span>
    </div>
    <span class="outline-num" aria-hidden="true" data-n="${c.num}">${c.num}</span>
    <div class="card-visual" style="view-transition-name: v-${c.slug}">${visual(c.card, t.title)}</div>
  </article>`;
}

const roll = (txt, arr = '', dir = '') => {
  // text rolls up on hover (two identical lines in an overflow box); the arrow sits outside so its shift is not clipped
  return `<span class="roll"><span>${esc(txt)}</span><span aria-hidden="true">${esc(txt)}</span></span>${arr ? `<i class="ar ${dir}" aria-hidden="true">${arr}</i>` : ''}`;
};
function home(L) {
  // Dark home page (own CSS/JS): hero story → stacked case cards → about → contacts.
  const h = L.t.home, u = L.t.ui;
  const pics = { 'parking-app': ['pv-trio', 2400, 1494], 'rc-pto': ['rc2-catalog', 2400, 1683], 'nova-sweets': ['nv2-duo', 1970, 1800] };
  const alts = { 'parking-app': 'Three Parking App screens: parking setup, map of Lviv, active session timer', 'rc-pto': 'Laptop with the new professions catalog of RC PTO No.1', 'nova-sweets': 'MacBook and iPhone with the NOVA Sweets hero and gift box' };
  const card = (c, i) => {
    const t = L.t.cases[c.slug], [im, w, ht] = pics[c.slug];
    return `<div class="slot" style="--i:${i}">
      <a class="case" href="${L.prefix}/work/${c.slug}/" data-cursor style="--c-bg:${c.bg};--c-fg:${c.fg};--c-mu:${c.muted};--c-ac:${c.accent};--c-line:${c.line}">
        <span class="glow" aria-hidden="true"></span>
        <div class="txt">
          <p class="kick">${esc(t.homeKick || t.coverMeta || t.meta)}</p>
          <h3>${esc(t.title)}</h3>
          <p class="d">${esc(t.summary)}</p>
          <div class="chips">${t.tags.map((g) => `<span>${esc(g)}</span>`).join('')}</div>
          <span class="view pb">${roll(u.viewCase, '→', 'right')}</span>
        </div>
        <div class="pic"><span class="pz"><img src="/img/${im}.webp" alt="${esc(alts[c.slug])}" width="${w}" height="${ht}" loading="lazy" decoding="async"></span></div>
      </a>
    </div>`;
  };
  const pieces = [
    ['4,6,92,6', '-4,24,-5,1', '0', 'note', 'Client: “make it modern. and make it pop.”', 'bar'],
    ['6,19,46,15', '-26,4,7,1', '.04', 'note hand', 'Where is the CTA??', 'title'],
    ['6,38,36,5', '40,30,-6,1.05', '.08', 'note', '3 audiences, 1 homepage', 'line'],
    ['6,45,26,5', '-38,20,11,1.1', '.1', 'note tag', 'logo bigger', 'line'],
    ['6,55,16,8', '30,26,-14,1.15', '.12', 'note lime', 'Deadline: Fri', 'btn'],
    ['56,17,38,50', '18,-8,6,.9', '.02', 'note sketch', '', 'img'],
    ['6,74,27,20', '-20,30,-8,1', '.14', 'note', 'hotels? cafés? companies?', 'card'],
    ['36.5,74,27,20', '8,34,12,1.05', '.16', 'note hand', 'Price → ?', 'card'],
    ['67,74,27,20', '34,6,-10,1', '.18', 'note', 'send it to the director first', 'card'],
  ].map(([to, from, d, cls, txt, ui]) => `<div class="piece" data-to="${to}" data-from="${from}" data-d="${d}">
          <div class="${cls}">${cls.includes('sketch') ? '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0 L100 100 M100 0 L0 100" stroke="rgba(236,236,230,.35)" stroke-width=".6" fill="none" vector-effect="non-scaling-stroke"/></svg><span>hero photo?</span>' : esc(txt)}</div><div class="ui ${ui}"></div></div>`).join('\n        ');
  const n = u.nav;
  const cta = `<a class="pb main" href="#work">${roll('See work', '↓', 'down')}</a><a class="pb sec" href="${site.links.cv}" target="_blank" rel="noopener">${roll('CV', '↗', 'up')}</a>`;
  return `<!doctype html>
<html lang="${L.t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(L.t.meta.title)}</title>
<meta name="description" content="${esc(L.t.meta.description)}">
<meta property="og:title" content="${esc(L.t.meta.title)}">
<meta property="og:description" content="${esc(L.t.meta.description)}">
<meta property="og:type" content="website">
<meta property="og:image" content="${site.url}/img/og.png">
<meta name="theme-color" content="#0D0D0C">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap">
<link rel="preload" as="image" href="/img/nv-hero.webp">
<link rel="stylesheet" href="/home.css?v=${V.hcss}">
</head>
<body>
<a class="skip" href="#work">${esc(u.skipLink)}</a>
<div class="grain" aria-hidden="true"></div>
<div class="cur" aria-hidden="true"><span>View</span></div>

<nav class="nav" aria-label="Main">
  <a class="nav-home" href="#top" aria-label="Back to top">UH</a>
  <a href="#work" data-sec="work">${esc(n.work)}</a>
  <a href="#about" data-sec="about">${esc(n.about)}</a>
  <a href="#contact" data-sec="contact">${esc(n.contact)}</a>
</nav>

<main>
<section class="story" id="top">
  <div class="stage">
    <div class="wrap head">
      <div>
        <p class="who"><span class="nm">${site.name}</span><span class="role">Junior UI/UX designer · Lviv / Remote</span></p>
        <h1 class="h1">Messy briefs,
          <span class="l2" aria-hidden="true">clear interfaces.<span class="fill">clear interfaces.</span></span>
          <span class="sr">clear interfaces.</span>
        </h1>
        <div class="cta cta-m">${cta}</div>
      </div>
      <div>
        <p class="side">Clients bring notes, wishes and deadlines. <b>I turn them into calm, usable products</b> — research first, then structure, then visuals.</p>
        <div class="cta cta-d">${cta}</div>
        <span class="hint" aria-hidden="true"><i></i>Scroll to tidy it up</span>
      </div>
    </div>

    <div class="canvas wrap">
      <div class="frame" id="frame" aria-hidden="true">
        <div class="chrome" id="chrome"></div>
        ${pieces}
        <div class="shot" id="shot"><img src="/img/nv-hero.webp" alt="" width="1960" height="1451"></div>
      </div>
      <p class="caption" id="caption"><b>NOVA Sweets</b> — a long B2B brief turned into one calm landing page.</p>
    </div>
  </div>
</section>

<section class="work wrap" id="work">
  <div class="sec-head">
    <h2 class="h2"><span class="rv"><span>Selected <em>work</em></span></span></h2>
    <span class="count">Three cases · 2026</span>
  </div>
  <div class="stack" id="stack">
    ${cases.map(card).join('\n    ')}
  </div>
</section>

<section class="wrap about" id="about">
  <h2 class="h2"><span class="rv"><span>From working with people</span></span><span class="rv"><span><em>to designing for them</em></span></span></h2>
  <div><p>Before UI/UX I worked in sales and communication — <b>talking to clients every day</b>, handling objections and coordinating a team for nine months.</p><a class="more" href="${L.prefix}/about/">${esc(u.moreAbout)} →</a></div>
</section>
</main>

<footer class="contact" id="contact">
  <div class="wrap">
    <p class="eyebrow" style="color:#6b6b64">Get in touch · open to work</p>
    <h2 class="h2"><span class="rv"><span>Great things start</span></span><span class="rv"><span><em>with a hello</em></span></span></h2>
    <div class="mail"><strong id="email">${site.email}</strong><button type="button" id="copy" class="pb">${roll('Copy')}</button></div>
    <div class="links">${site.links.telegram ? `<a class="pb ul" href="${site.links.telegram}" target="_blank" rel="noopener">${roll('Telegram', '↗', 'up')}</a>` : ''}${site.links.linkedin ? `<a class="pb ul" href="${site.links.linkedin}" target="_blank" rel="noopener">${roll('LinkedIn', '↗', 'up')}</a>` : ''}<a class="cv pb ul" href="${site.links.cv}" target="_blank" rel="noopener">${roll('CV (PDF)', '↗', 'up')}</a></div>
    <div class="foot"><span>© 2026 ${site.name}</span><span>${esc(u.signature)}</span></div>
  </div>
</footer>

<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js" defer></script>
<script src="/home.js?v=${V.hjs}" defer></script>
</body>
</html>`;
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
      <div class="row"><a class="btn dark" href="/cv/${cv.en.file}" target="_blank" rel="noopener">${esc(u.downloadCv)} ${ext}</a><a class="btn light" href="#contact">${esc(u.getInTouch)}</a></div>
    </div>
  </section>
  <section class="sec soft"><div class="wrap">
    ${label(`01 · ${a.bringLabel}`)}<h2 class="h2">${esc(a.bringTitle)}</h2>
    <div class="grid3">${a.bring.map((b, i) => `<div class="bring"><span class="outline-num sm" aria-hidden="true" data-n="0${i + 1}">0${i + 1}</span><h3>${esc(b[0])}</h3><p>${esc(b[1])}</p></div>`).join('')}</div>
  </div></section>
  <section class="sec dark"><div class="wrap">
    ${label(`02 · ${a.skillsLabel}`, 'on-dark')}<h2 class="h2">${esc(a.skillsTitle)}</h2>
    <div class="skills">${a.skills.map(([g, list, acc]) => `<div class="skill-group"><h3 class="${acc ? 'acc' : ''}">${esc(g)}</h3><ul class="chips">${list.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>`).join('')}</div>
    <div class="learning"><h3>${esc(a.learningLabel)}</h3><ul class="chips quiet">${a.learning.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
  </div></section>
  <section class="sec"><div class="wrap">
    ${label(`03 · ${a.processLabel}`)}<h2 class="h2">${esc(a.processTitle)}</h2>
    <ol class="steps">${a.process.map((s, i) => `<li><span class="n outline-num st" aria-hidden="true" data-n="0${i + 1}">0${i + 1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></li>`).join('')}</ol>
  </div></section>
  <section class="sec soft"><div class="wrap">
    ${label(`04 · ${a.timelineLabel}`)}<h2 class="h2">${esc(a.timelineTitle)}</h2>
    <ul class="timeline">${a.timeline.map((r) => `<li><span class="when">${esc(r[0])}</span><div><h3>${esc(r[1])}</h3><p>${esc(r[2])}</p>${r[4] && site.links.certificate ? `<a class="cert" href="${site.links.certificate}" target="_blank" rel="noopener">${esc(r[4])} ${ext}</a>` : ''}</div><span class="kind">${esc(r[3])}</span></li>`).join('')}</ul>
  </div></section>`;
  return layout(L, { title: a.title, description: L.t.meta.description, page: 'about', path: '/about/', body });
}

// ---------- Case ----------
// One template for every case: cover, then numbered sections with a sticky list on the left (desktop).
// Each section: label, heading, optional paragraph, visuals below at full column width.
const img = (name, alt, w, h, cls = '') =>
  `<img${cls ? ` class="${cls}"` : ''} src="/img/${name}.webp" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async">`;
function protoBtns(c, u, cls = '') {
  const list = c.protos || [c.prototype && [u.openPrototype, c.prototype], c.coded && [u.openCoded, c.coded]].filter(Boolean);
  if (!list.length) return '';
  return `<div class="pbtns">${list.map(([txt, href], i) => `<a class="btn pbtn ${i ? 'line' : 'fill'} ${cls}" href="${href}" target="_blank" rel="noopener">${esc(txt)} ${ext}</a>`).join('')}</div>`;
}
const arches = (list) => `<div class="arches" aria-hidden="true">${list.map(([cls, l, t, w, h]) => `<i class="${cls}" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%"></i>`).join('')}</div>`;
const cols = (items, n) => `<ol class="cols n${n}">${items.map((k) => `<li><h3>${esc(k[0])}</h3><p>${esc(k[1])}</p></li>`).join('')}</ol>`;
function caseVisual(v) {
  if (!v) return '';
  if (v.type === 'image') return `<figure class="cv-img${v.light ? ' light' : ''}">${img(v.img, v.alt, v.w, v.h)}</figure>`;
  if (v.type === 'cols') return cols(v.items, v.n || Math.min(v.items.length, 3));
  if (v.type === 'pair') return `<div class="cv-pair">${v.items.map(([im, w, h, alt]) => `<figure class="cv-img">${img(im, alt, w, h)}</figure>`).join('')}</div>`;
  if (v.type === 'screens')
    return `<div class="cv-card cv-screens n${v.items.length}${v.small ? ' small' : ''}">${v.items.map(([im, h, p, alt]) => `<figure>${img(im, alt, 786, 1704, 'scr')}${h || p ? `<figcaption>${h ? `<b>${esc(h)}</b>` : ''}${p ? `<span>${esc(p)}</span>` : ''}</figcaption>` : ''}</figure>`).join('')}${v.items.some((x) => x[2]) ? `<ul class="cv-notes">${v.items.map(([, h, p]) => `<li><b>${esc(h)}</b> — ${esc(p)}</li>`).join('')}</ul>` : ''}</div>`;
  if (v.type === 'note') return `<div class="cv-note"><span class="chip">${esc(v.chip)}</span><p>${esc(v.text)}</p></div>`;
  if (v.type === 'ia') {
    const ol = (n, cls) => `<span class="ia-num ${cls}" aria-hidden="true">${n}</span>`;
    return `<div class="cv-card cv-ia">
      <div class="ia-col"><p class="ia-k"><span class="sr-only">${esc(v.before.num)} </span>${ol(esc(v.before.num), '')}${esc(v.before.label)}</p><ul class="ia-old">${v.before.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="ia-col"><p class="ia-k"><span class="sr-only">${esc(v.after.num)} </span>${ol(esc(v.after.num), 'blue')}${esc(v.after.label)}</p>
        <div class="ia-new"><ul>${v.after.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><div class="ia-act"><span class="apply">${esc(v.after.action)}</span><p>${esc(v.after.note)}</p></div></div></div>
    </div>`;
  }
  if (v.type === 'flow')
    return `<ol class="cv-card case cv-flow">${v.steps.map(([n, h, p, im, w, ht, alt]) => `<li><div class="fl-head"><span class="fl-n">${esc(n)}</span><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></div><div class="fl-img">${img(im, alt, w, ht)}</div></li>`).join('<li class="fl-arr" aria-hidden="true">↓</li>')}</ol>`;
  if (v.type === 'devices')
    return `<div class="cv-card case cv-devices n${v.items.length}">${v.items.map(([im, cap, alt]) => `<figure>${phone(im, alt)}<figcaption>${esc(cap)}</figcaption></figure>`).join('')}</div>`;
  if (v.type === 'stage')
    return `<figure class="cv-card case cv-stage ${v.cls || ''}">${v.arches ? arches(v.arches) : ''}${img(v.img, v.alt, v.w, v.h, 'st-img')}</figure>`;
  if (v.type === 'panels')
    return `<div class="cv-card case cv-panels">${v.arches ? arches(v.arches) : ''}${v.items.map(([cap, im, w, h, alt, cls]) => `<figure class="pn ${cls || ''}"><figcaption>${esc(cap)}</figcaption>${img(im, alt, w, h)}</figure>`).join('')}</div>`;
  if (v.type === 'stack')
    return `<div class="cv-card cv-stack">${v.items.map(([cap, im, w, h, alt]) => `<figure><figcaption>${esc(cap)}</figcaption>${img(im, alt, w, h)}</figure>`).join('')}</div>`;
  if (v.type === 'kit')
    return `<div class="cv-card cv-kit" style="--k-bg:${v.bg};--k-ink:${v.ink};--k-serif:${v.serif};--k-sans:${v.sans}">
      ${v.colours ? `<div class="kit-row kit-colours">${v.colours.map(([n, c]) => `<span><i style="background:${c}"></i><b>${esc(n)}</b><small>${c}</small></span>`).join('')}</div>` : ''}
      ${v.serifName ? `<div class="kit-row kit-type"><div><span class="kt-serif">Aa</span><b>${esc(v.serifName)}</b><small>${esc(v.serifUse)}</small></div><div><span class="kt-sans">Aa</span><b>${esc(v.sansName)}</b><small>${esc(v.sansUse)}</small></div></div>` : ''}
      ${v.shapes ? `<div class="kit-row kit-shapes">${v.shapes.map(([k, cap, demo]) => `<div class="ks ks-${k}"><div class="ks-demo">${demo}</div><b>${esc(cap[0])}</b><small>${esc(cap[1])}</small></div>`).join('')}</div>` : ''}
    </div>`;
  if (v.type === 'wall')
    return `<figure class="cv-card case cv-wall">${img(v.img, v.alt, v.w, v.h)}<figcaption>${esc(v.caption)}</figcaption></figure>`;
  return '';
}
function rcBento(b) {
  const card = (cls, inner, k) => `<div class="bento-c ${cls}">${inner}<div class="bc-txt">${k.title ? `<h3>${esc(k.title)}</h3>` : ''}${k.text ? `<p>${esc(k.text)}</p>` : ''}</div></div>`;
  return `<div class="bento rc">
    ${card('case big', `${arches([['blue', 62, 50, 42, 70]])}<div class="bc-phones">${b.mobile.screens.map(([im, alt], i) => `<div class="bp bp${i}">${phone(im, alt)}</div>`).join('')}</div>`, b.mobile)}
    ${card('light', `<span class="bc-big" aria-hidden="true">${esc(b.ia.big)}</span>`, b.ia).replace('<h3>', `<h3><span class="sr-only">${esc(b.ia.big)}: </span>`)}
    ${card('blue', `<span class="bc-out" aria-hidden="true">${esc(b.catalog.num)}</span>`, { title: b.catalog.title }).replace('<h3>', `<h3><span class="sr-only">${esc(b.catalog.num)} </span>`)}
    ${card('light wide', `<div class="bc-sw" aria-hidden="true">${b.palette.colours.map(([n, c]) => `<span><i style="background:${c}"></i>${esc(n)}</span>`).join('')}</div>`, b.palette)}
    ${card('light', `<div class="bc-bases" aria-hidden="true">${b.bases.pills.map((p, i) => `<span class="${i ? '' : 'on'}">${esc(p)}</span>`).join('')}</div>`, b.bases)}
    ${card('case wide', `<div class="bc-arches" aria-hidden="true"><i class="blue" style="height:60%"></i><i class="yellow" style="height:84%"></i><i class="white" style="height:46%"></i><i class="blue" style="height:72%"></i></div>`, b.arches)}
    ${card('light', `<span class="bc-aa" aria-hidden="true">Aa</span>`, b.type)}
  </div>`;
}
function bento(b) {
  if (b.kind === 'rc') return rcBento(b);
  const card = (cls, inner, k) => `<div class="bento-c ${cls}">${inner}<div class="bc-txt"><h3>${esc(k.title)}</h3><p>${esc(k.text)}</p></div></div>`;
  const pin = (p, cls = '') => `<span class="pin ${cls}">₴${p}</span>`;
  return `<div class="bento">
    ${card('dark big', `<div class="bc-wall">${img(b.screens.img, b.screens.alt, 960, 1040)}</div><span class="bc-num" aria-hidden="true">${esc(b.screens.num)}</span>`, { title: b.screens.title, text: b.screens.text }).replace('<h3>', `<h3><span class="sr-only">${esc(b.screens.num)} </span>`)}
    ${card('light', `<span class="bc-out" aria-hidden="true">${esc(b.wireframes.num)}</span>`, b.wireframes).replace('<h3>', `<h3><span class="sr-only">${esc(b.wireframes.num)} </span>`)}
    ${card('dark', `<div class="bc-timers" aria-hidden="true"><span>01:24:36</span><span class="t-act">00:15:00</span><span class="t-over">00:00:00</span></div>`, b.states)}
    ${card('light wide', `<div class="bc-colour" aria-hidden="true"><div class="bar"><i class="c60"></i><i class="c30"></i><i class="c10"></i></div><div class="bar-k"><span class="c60">Base · 60%</span><span class="c30">Surfaces · 30%</span><span class="c10">Action</span></div><div class="dots"><span><i class="urgent"></i>Urgent</span><span><i class="success"></i>Success</span></div></div>`, b.colour)}
    ${card('dark', `<div class="bc-pins" aria-hidden="true">${pin(30, 'p1')}${pin(35, 'p2')}${pin(40, 'p3')}${pin(45, 'sel')}</div>`, b.pins)}
    ${card('light wide', `<div class="bc-push">${img(b.reminder.img, b.reminder.alt, 975, 240)}</div>`, b.reminder)}
    ${card('dark', `<span class="bc-out" aria-hidden="true">${esc(b.prototypes.num)}</span>`, b.prototypes).replace('<h3>', `<h3><span class="sr-only">${esc(b.prototypes.num)} </span>`)}
  </div>`;
}
function casePage(L, c, idx) {
  const t = L.t.cases[c.slug], u = L.t.ui;
  const next = cases[(idx + 1) % cases.length];
  const nt = L.t.cases[next.slug];
  const vars = `--bg:${c.bg};--fg:${c.fg};--muted:${c.muted};--accent:${c.accent};--line:${c.line}`;
  const S = [];
  const add = (name, html) => S.push({ name, html });
  const names = t.secNames || [u.sec[0], u.sec[1], u.sec[2], u.sec[3], u.sec[4], u.testSec, u.sec[5], u.sec[6]];
  const head = (title, text, cls = '') => `<h2 class="h2 cs-h">${esc(title)}</h2>${text ? `<p class="lead cs-p ${cls}">${esc(text)}</p>` : ''}`;

  // 01 Context
  add(names[0], head(t.context.title, t.context.text) + cols(t.context.cards, Math.min(t.context.cards.length, 3)));
  // 02 Approach
  if (t.business) add(t.business.name, head(t.business.title, t.business.text) + (t.business.visuals || []).map(caseVisual).join(''));
  if (t.approach) add(names[1], head(t.approach.title, t.approach.text) +
    (t.approach.steps ? `<ol class="approach">${t.approach.steps.map((s, i) => `<li class="${i === t.approach.steps.length - 1 ? 'final' : ''}" style="${vars}"><span class="k">${esc(s[0])}</span><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p></li>`).join('')}</ol>` : '') +
    (t.approach.visuals || []).map(caseVisual).join(''));
  // 03 Process
  if (t.process) add(names[2], head(t.process.title, t.process.text) + cols(t.process.steps, t.process.steps.length) + (t.process.visuals || []).map(caseVisual).join(''));
  // 04 Key feature(s)
  if (t.feature) add(names[3], head(t.feature.title, t.feature.text) + (t.feature.visuals || [t.feature.visual]).map(caseVisual).join(''));
  else if (t.features) {
    const f = t.features;
    const items = f.items.map((it, i) => `<div class="feat">
      <div class="feat-head"><span class="n">0${i + 1}</span><h3>${esc(it[1])}</h3><p>${esc(it[2])}</p></div>
      <div class="cv-card themed" style="${vars}">${f.laptop ? laptop(it[0], it[1]) : phone(it[0], it[1])}</div></div>`).join('');
    const m = f.more;
    const more = m ? `<div class="feat more2"><div class="feat-head"><h3>${esc(m.title)}</h3></div>
      <div class="cv-card themed" style="${vars}">
        <p class="more-k">${esc(m.desktopLabel)}</p>
        <div class="more-desk n${m.desktop.length}">${m.desktop.map(([im, cap]) => `<div>${laptop(im, cap)}<p class="cap">${esc(cap)}</p></div>`).join('')}</div>
        <p class="more-k">${esc(m.mobileLabel)} <span class="hint"><svg class="scroll-ic" viewBox="0 0 16 26" aria-hidden="true"><rect x="1" y="1" width="14" height="24" rx="7"/><circle class="wheel" cx="8" cy="8" r="2"/></svg>${esc(m.mobileHint)}</span></p>
        <div class="more-mob">${m.mobile.map(([im, cap, st]) => `<div>${webPhone(im, cap, st)}<p class="cap">${esc(cap)}</p></div>`).join('')}</div>
      </div></div>` : '';
    add(names[3], head(f.title) + `<div class="feats">${items}${more}</div>`);
  }
  // 05 Key decisions
  const dec = t.decisions.items.map((d, i) => {
    const mid = [d.problem && [u.problem, d.problem], d.feedback ? [u.feedback, d.feedback] : d.hypothesis ? [u.hypothesis, d.hypothesis] : null].filter(Boolean);
    const right = [d.solution && [u.solution, d.solution], d.proof ? [u.proof, d.proof, d.validated ? 'yes' : 'no'] : null].filter(Boolean);
    const dl = (rows) => `<dl>${rows.map(([k, v, p]) => `<div${p ? ` class="proof ${p}"` : ''}><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
    return `<article class="dec">
      <div class="dec-row${d.text ? ' one' : ''}"><div class="dec-name"><p class="k">${esc(u.decision)} 0${i + 1}</p><h3>${esc(d.title)}</h3></div>${d.text ? `<p class="dec-text">${esc(d.text)}</p>` : dl(mid) + dl(right)}</div>
      ${caseVisual(d.visual)}
    </article>`;
  }).join('');
  add(names[4], head(t.decisions.title.replace('‖', '')) + `<div class="decs">${dec}</div>`);
  // 06 Testing (only when the case has a test)
  if (t.finding) add(names[5], head(t.finding.title) + `<div class="decisions"><article class="decision finding"><dl class="dec-body">${t.finding.items.map((r) => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl></article></div>`);
  // Result
  const rn = t.secNames ? names[6] : u.sec[5];
  if (t.result.bento) add(rn, head(t.result.title) + (t.result.visuals || []).map(caseVisual).join('') + bento(t.result.bento));
  else if (!t.result.items) add(rn, head(t.result.title, t.result.text) + (t.result.visuals || []).map(caseVisual).join(''));
  else add(rn, head(t.result.title) + `<ol class="cols n${t.result.items.length} result">${t.result.items.map((r) => `<li><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p></li>`).join('')}</ol>${t.result.quote ? `<p class="quote">${esc(t.result.quote)}</p>` : ''}`);
  // Reflection / Next steps
  const ln = t.secNames ? names[7] : u.sec[6];
  if (t.reflection) add(ln, head(t.reflection.title, t.reflection.text));
  else if (t.next) add(ln, head(t.next.title) + cols(t.next.items, Math.min(t.next.items.length, 4)));

  const id = (s) => 's-' + s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
  const num = (i) => String(i + 1).padStart(2, '0');
  const sections = S.map((s, i) => `<section class="cs" id="${id(s)}" aria-labelledby="${id(s)}-h">${label(`${num(i)} · ${s.name}`).replace('<p class="label', `<p id="${id(s)}-h" class="label`)}${s.html}</section>`).join('\n');
  const navList = S.map((s, i) => `<li><a href="#${id(s)}"><i aria-hidden="true"></i><span class="n">${num(i)}</span> ${esc(s.name)}</a></li>`).join('');

  const coverVisual = c.cover.type === 'trio'
    ? trio(c.cover, t.coverAlt, true)
    : c.cover.type === 'cut' ? `<figure class="cover-cut">${img(c.cover.image, t.coverAlt, c.cover.w, c.cover.h).replace(' loading="lazy"', ' fetchpriority="high"')}</figure>`
    : c.cover.type === 'image' ? `<figure class="cover-img">${img(c.cover.image, t.coverAlt, c.cover.w, c.cover.h).replace(' loading="lazy"', ' fetchpriority="high"')}</figure>`
    : visual(c.cover, t.title);

  const body = `
  <section class="cover" style="${vars}">
    <div class="wrap cover-grid">
      <div class="cover-text">
        <a class="back" href="${L.prefix}/#work">← ${esc(u.allWork)}</a><span class="count">${c.num} / 0${cases.length}</span>
        <p class="card-meta">${esc(t.coverMeta || t.meta)}</p>
        <h1 class="case-title">${esc(t.title)}</h1>
        <p class="case-lead">${esc(t.lead)}</p>
        ${protoBtns(c, u)}
        <dl class="facts">
          <div><dt>${esc(u.role)}</dt><dd>${esc(t.facts.role)}</dd></div>
          <div><dt>${esc(u.format)}</dt><dd>${esc(t.facts.format)}</dd></div>
          <div><dt>${esc(u.tools)}</dt><dd>${esc(t.facts.tools)}</dd></div>
          <div><dt>${esc(u.year)}</dt><dd>${esc(t.facts.year)}</dd></div>
        </dl>
      </div>
      <div class="cover-visual" style="view-transition-name: v-${c.slug}">${coverVisual}</div>
    </div>
  </section>

  <div class="wrap case-body" style="--case:${c.bg}">
    <nav class="case-nav" aria-label="${esc(u.caseNav)}">
      <ol>${navList}</ol>
      ${protoBtns(c, u, 'sm')}
    </nav>
    <div class="case-main">
${sections}
      <div class="next-wrap">
        <a class="next-card" href="${L.prefix}/work/${next.slug}/" style="--bg:${next.bg};--fg:${next.fg};--muted:${next.muted};--accent:${next.accent}${next.glow ? `;--glow:${next.glow}` : ''}${next.halo ? `;--halo:${next.halo}` : ''}">
          <span class="k">${esc(u.nextCase)}</span><span class="next-title">${esc(nt.title)} ${arrow}</span><span class="next-meta">${esc(nt.meta)}</span>
          <span class="outline-num" aria-hidden="true" data-n="${next.num}">${next.num}</span>
        </a>
      </div>
    </div>
  </div>`;
  const extraHead = c.fonts ? `\n<link rel="stylesheet" href="${c.fonts}">` : '';
  return layout(L, { title: `${t.title} — ${site.name}`, description: t.lead, page: 'case', path: `/work/${c.slug}/`, body, theme: 'case', head: extraHead });
}

// ---------- CV (A4 page; the PDF is printed from it) ----------
// Minimal card graphics: thin lines, CV palette only (greys, ink, lime, the card's dot colour).
const cvG = (() => {
  const L = '#CFCFCA', P = '#E3E3DE', K = '#0B0B0B', Y = '#C6F24E';
  const svg = (body) => `<svg class="g-svg" viewBox="0 0 200 80" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${body}</svg>`;
  const scatter = [[12,14],[26,8],[40,20],[18,32],[34,40],[52,12],[60,30],[8,52],[24,60],[44,54],[58,66],[70,46],[14,72],[36,74],[66,10],[50,42],[76,24],[30,24],[64,58],[80,62],[20,44],[46,30],[74,72]];
  const box = (x, y, w, h, lid, stroke = L, lidFill = 'none') => {
    const lh = Math.max(4, h * .26);
    return `<rect x="${x}" y="${y + lh}" width="${w}" height="${h - lh}" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>` +
      `<rect x="${x - w * .06}" y="${y}" width="${w * 1.12}" height="${lh}" rx="1.5" fill="${lidFill}" stroke="${stroke}" stroke-width="1.2"/>` +
      `<line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="${stroke}" stroke-width="1.2"/>` +
      (lid ? `<path d="M${x + w / 2} ${y}c-3-6-12-7-12-2s8 2 12 2Zm0 0c3-6 12-7 12-2s-8 2-12 2Z" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/>` : '');
  };
  return {
    'park-flow': svg(`<line x1="14" y1="40" x2="170" y2="40" stroke="${L}" stroke-width="1.2"/>${[14,62,110].map((x) => `<circle cx="${x}" cy="40" r="4.5" fill="#F7F7F5" stroke="${L}" stroke-width="1.2"/>`).join('')}<circle cx="170" cy="40" r="8" fill="${Y}"/><text x="170" y="66" text-anchor="middle" font-size="11" font-weight="500" fill="${K}">Pay</text>`),
    'park-phone': svg(`<rect x="76" y="3" width="48" height="74" rx="8" fill="none" stroke="${L}" stroke-width="1.2"/><rect x="84" y="14" width="24" height="4" rx="2" fill="${P}"/><rect x="84" y="24" width="32" height="4" rx="2" fill="${P}"/><rect x="84" y="34" width="28" height="4" rx="2" fill="${P}"/><rect x="83" y="58" width="34" height="11" rx="5.5" fill="${Y}"/>`),
    'rc': svg(`${scatter.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${L}"/>`).join('')}<path d="M96 40h24m-5-5 5 5-5 5" fill="none" stroke="${K}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>${[0,1,2,3,4,5,6].map((i) => `<rect x="136" y="${10 + i * 9.6}" width="${i === 0 ? 56 : 56 - (i % 3) * 8}" height="4" rx="2" fill="${i === 0 ? 'var(--case)' : L}"/>`).join('')}`),
    'nova-1': svg(`<g transform="translate(12 0)">${box(22, 22, 40, 40, true, 'var(--case)')}${[8, 26, 44, 62].map((y) => `<path d="M66 44C100 44 104 ${y + 7} 136 ${y + 7}" fill="none" stroke="${L}" stroke-width="1.2"/>${box(142, y, 14, 14, false)}`).join('')}</g>`),
    'nova-2': svg(`${box(78, 18, 44, 56, true, L, 'var(--case)')}`),
    'nova-3': svg(`<rect x="16" y="16" width="96" height="11" rx="2" fill="#D9D9D4"/><rect x="16" y="33" width="62" height="11" rx="2" fill="#D9D9D4"/><rect x="16" y="56" width="34" height="11" rx="5.5" fill="${Y}"/><circle cx="152" cy="40" r="23" fill="var(--case)"/>`),
  };
})();
const CV_SETS = {
  B: { 'parking-app': 'park-phone', 'rc-pto': 'rc', 'nova-sweets': 'nova-1' },
};
function cvCard(c, slug, g, extra = '') {
  const [t, m, d] = c.projects.find((p) => p[3] === slug);
  const k = cases.find((x) => x.slug === slug);
  return `<a class="cv-card" href="${site.url}/work/${slug}/" style="--case:${slug === 'nova-sweets' ? '#C9A27A' : slug === 'rc-pto' ? '#FFD600' : k.accent}">${extra}
      <span class="cv-g" aria-hidden="true">${cvG[g]}</span>
      <span class="cv-body"><span class="cv-title">${esc(t)} <i>↗</i></span><span class="cv-text">${esc(d)}</span></span>
      <span class="cv-foot"><span class="cv-dot" aria-hidden="true"></span><span class="cv-meta">${esc(m)}</span></span>
      <span class="cv-view" aria-hidden="true">View case ↗</span></a>`;
}
function cvCards(c, set) {
  return `<div class="cv-cards">${c.projects.map((p) => cvCard(c, p[3], CV_SETS[set][p[3]])).join('')}</div>`;
}
const CV_VARIANT = 'B';
const CV_EXP = 'b';
const CV_SK = 'a';
const CV_DIV = 'l';
function cvPage(key, variant = CV_VARIANT) {
  const c = cv[key], lang = 'en', pre = '';
  const proj = cvCards(c, variant);
  const row = (when, title, place, note, list) => `<div class="cv-row"><span class="cv-when">${esc(when)}</span><div><h3>${esc(title)}</h3><p class="cv-place">${place.includes('<a ') ? place : esc(place)}</p>${note ? `<p class="cv-note">${esc(note)}</p>` : ''}${list ? `<ul>${list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div></div>`;
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>CV — ${site.name}</title><meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/cv.css"></head>
<body class="d${CV_DIV}"><main class="sheet">
  <header class="cv-head">
    <div class="cv-id">
      <span class="cv-photo"><img src="/cv/photo.jpg" alt="Uliana Hontar"></span>
      <div><p class="cv-label">${esc(c.role)} · ${esc(c.location)}</p>
      <h1>${site.name}</h1></div>
    </div>
    <ul class="cv-contacts">
      <li><a href="mailto:${site.email}">${site.email}</a></li>
      <li>${esc(cvPhone)}</li>
      <li class="cv-links"><a class="lk" href="${site.links.telegram}">Telegram <i>↗</i></a><a class="lk" href="${site.links.linkedin}">LinkedIn <i>↗</i></a><a class="lk pf" href="${site.url}${pre}/">Portfolio <i>↗</i></a></li>
    </ul>
  </header>
  <section class="cv-profile"><h2>${esc(c.labels.profile)}</h2><p>${esc(c.profile)}</p></section>
  <section><h2>${esc(c.labels.projects)}</h2>${proj}</section>
  <div class="cv-cols x${CV_EXP} s${CV_SK}">
    <div>
      <section><h2>${esc(c.labels.experience)}</h2>${c.experience.map((e) => row(e[0], e[1], e[2], '', e[3])).join('')}</section>
      <section><h2>${esc(c.labels.education)}</h2>${c.education.map((e) => row(e[0], e[1], e[3] ? `${esc(e[2])} · <a class="cv-hon" href="${site.links.certificate}">${esc(e[3])} ↗</a>` : e[2])).join('')}</section>
      <section><h2>${esc(c.labels.languages)}</h2><ul class="cv-langs">${c.languages.map(([l, v]) => `<li><span>${esc(l)}</span><b>${esc(v)}</b></li>`).join('')}</ul></section>
    </div>
    <div>
      <section><h2>${esc(c.labels.skills)}</h2>${c.skills.map(([g, list, acc]) => `<div class="cv-skill${acc ? ' acc' : ''}${g === 'Tools' ? ' tools' : ''}"><h3>${esc(g)}</h3>${CV_SK === 'b' ? `<p class="cv-sktext">${list.map(esc).join('\u00a0· ')}</p>` : `<ul>${list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`}</div>`).join('')}</section>

    </div>
  </div>
</main></body></html>`;
}

function notFound(L) {
  const body = `<section class="nf wrap"><span class="outline-num xl" aria-hidden="true" data-n="404">404</span><h1 class="h2">${esc(L.t.ui.notFound)}</h1><a class="btn dark" href="${L.prefix}/#work">${esc(L.t.ui.notFoundLink)} ${arrow}</a></section>`;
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
await cp('src/home.css', `${OUT}/home.css`);
await cp('src/home.js', `${OUT}/home.js`);
for (const L of LANGS) {
  await out(`${L.prefix}/`, home(L));
  await out(`${L.prefix}/about/`, about(L));
  for (const [i, c] of cases.entries()) await out(`${L.prefix}/work/${c.slug}/`, casePage(L, c, i));
}
await out('/cv/', cvPage('en'));

await cp('src/cv.css', `${OUT}/cv.css`);
await writeFile(`${OUT}/404.html`, notFound(LANGS[0]));
console.log('Built', (await readFile(`${OUT}/index.html`, 'utf8')).length, 'bytes home');
