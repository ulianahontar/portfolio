// Builds the static site into /dist. No dependencies — run: node build.mjs
import { mkdir, writeFile, cp, rm, readFile } from 'node:fs/promises';
import site from './content/site.mjs';
import en from './content/en.mjs';
import cases, { screens } from './content/cases.mjs';
import cv, { phone as cvPhone } from './content/cv.mjs';
import { createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
const ver = f => createHash('md5').update(readFileSync(f)).digest('hex').slice(0, 8);
const V = { css: ver('src/styles.css'), hcss: ver('src/home.css'), hjs: ver('src/home.js'), scss: ver('src/site.css'), sjs: ver('src/site.js'), dcss: ver('src/dark.css'), pjs: ver('src/page.js') };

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

// Arrow icons: inline SVG so they don't depend on the font and sit the same way in every button
const ICON = {
  up: '<path d="M4.5 11.5l7-7M5.5 4.5h6v6"/>',
  right: '<path d="M2.5 8h11M9 3.5 13.5 8 9 12.5"/>',
  down: '<path d="M8 2.5v11M3.5 9 8 13.5 12.5 9"/>',
};
const icon = (dir) => `<span class="ar ${dir}" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICON[dir]}</svg></span>`;
const DIR = { '↗': 'up', '→': 'right', '↓': 'down' };
const roll = (txt, arr = '', dir = '') => {
  // only the words roll (two copies in a one-line window); the arrow is a separate icon that just shifts on hover
  return `<span class="roll"><span>${esc(txt)}</span><span aria-hidden="true">${esc(txt)}</span></span>${arr ? icon(dir || DIR[arr]) : ''}`;
};
// The picture each case uses on its home card, its cover and the "Next case" block
const pics = { 'parking-app': ['pv-trio', 2400, 1494], 'rc-pto': ['rc2-catalog', 2400, 1683], 'nova-sweets': ['nv2-duo', 1970, 1800] };
const alts = { 'parking-app': 'Three Parking App screens: parking setup, map of Lviv, active session timer', 'rc-pto': 'Laptop with the new professions catalog of RC PTO No.1', 'nova-sweets': 'MacBook and iPhone with the NOVA Sweets hero and gift box' };
const casePic = (slug, eager = false) => {
  const [im, w, h] = pics[slug];
  return `<img src="/img/${im}.webp" alt="${esc(alts[slug])}" width="${w}" height="${h}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
};
const cvars = (c) => `--c-bg:${c.bg};--c-fg:${c.fg};--c-mu:${c.muted};--c-ac:${c.accent};--c-line:${c.line}`;
// "first line‖ second line" → two masked lines for the line-by-line reveal; the second one muted
const lines = (s, cls = '') => String(s).split('‖').map((p, i) => `<span class="rl${cls ? ' ' + cls : ''}"><span${i ? ' class="mu"' : ''}>${esc(p.trim())}</span></span>`).join('');

// ---------- Shared dark shell (every page) ----------
function pnav(L, page) {
  const n = L.t.ui.nav;
  if (page === 'home') return `<nav class="pnav" aria-label="Main">
  <a class="nav-home" href="#top" aria-label="Back to top">UH</a>
  <a href="#work" data-sec="work">${esc(n.work)}</a>
  <a href="#about" data-sec="about">${esc(n.about)}</a>
  <a href="#contact" data-sec="contact">${esc(n.contact)}</a>
</nav>`;
  return `<nav class="pnav" aria-label="Main">
  <a class="nav-home" href="${L.prefix}/" aria-label="Home">UH</a>
  <a href="${L.prefix}/#work"${page === 'case' ? ' data-page class="on"' : ''}>${esc(n.work)}</a>
  <a href="${L.prefix}/about/"${page === 'about' ? ' data-page class="on" aria-current="page"' : ''}>${esc(n.about)}</a>
  <a href="#contact" data-sec="contact">${esc(n.contact)}</a>
</nav>`;
}
function contact(L) {
  const u = L.t.ui, ln = site.links;
  const ext = (href, txt, cls = '') => (href ? `<a class="pb${cls}" href="${href}" target="_blank" rel="noopener">${roll(txt, '↗', 'up')}</a>` : '');
  return `<footer class="contact" id="contact">
  <div class="ct-wrap">
    <p class="ct-eyebrow">Get in touch · open to work</p>
    <h2 class="ct-h">${lines(u.footerTitle)}</h2>
    <div class="mail"><strong id="email">${site.email}</strong><button type="button" id="copy" class="pb">${roll(u.copy)}</button></div>
    <div class="links">${ext(ln.telegram, 'Telegram')}${ext(ln.linkedin, 'LinkedIn')}${ext(ln.cv, 'CV (PDF)', ' cv')}</div>
    <div class="foot"><span>© 2026 ${site.name}</span><span>${esc(u.signature)}</span></div>
  </div>
</footer>`;
}
function doc(L, { title, description, page, body, css = [], js = [], head = '', bodyClass = '' }) {
  return `<!doctype html>
<html lang="${L.t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:image" content="${site.url}/img/og.png">
<meta name="theme-color" content="#0D0D0C">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap">
<script>if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('mo');
addEventListener('pagereveal',function(e){if(!e.viewTransition)return;var a=[].slice.call(document.querySelectorAll('[style*="view-transition-name"]'));a.forEach(function(el){var b=el.closest('[data-cursor],.ccover')||el,r=b.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight){el.dataset.vtn=el.style.viewTransitionName;el.style.viewTransitionName='none'}});e.viewTransition.finished.finally(function(){a.forEach(function(el){if(el.dataset.vtn)el.style.viewTransitionName=el.dataset.vtn})})})</script>${head}
${page === 'home' ? '' : `<link rel="stylesheet" href="/styles.css?v=${V.css}">\n`}<link rel="stylesheet" href="/site.css?v=${V.scss}">
${page === 'home' ? css.map((f) => `<link rel="stylesheet" href="${f}">`).join('\n') : `<link rel="stylesheet" href="/dark.css?v=${V.dcss}">`}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
<a class="skip" href="#main">${esc(L.t.ui.skipLink)}</a>
<div class="grain" aria-hidden="true"></div>
<div class="cur" aria-hidden="true"><span>View</span></div>
${pnav(L, page)}
<main id="main">${body}</main>
${contact(L)}
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js" defer></script>
<script src="/site.js?v=${V.sjs}" defer></script>
${js.map((f) => `<script src="${f}" defer></script>`).join('\n')}
</body>
</html>`;
}

function home(L) {
  // Dark home page: hero story → stacked case cards → about → contacts.
  const u = L.t.ui;
  const card = (c, i) => {
    const t = L.t.cases[c.slug];
    return `<div class="slot" style="--i:${i}">
      <a class="case" href="${L.prefix}/work/${c.slug}/" data-cursor style="${cvars(c)};view-transition-name:case-${c.slug}">
        <span class="glow" aria-hidden="true"></span>
        <div class="txt">
          <p class="kick">${esc(t.homeKick || t.coverMeta || t.meta)}</p>
          <h3 style="view-transition-name:case-title-${c.slug}">${esc(t.title)}</h3>
          <p class="d">${esc(t.summary)}</p>
          <div class="chips">${t.tags.map((g) => `<span>${esc(g)}</span>`).join('')}</div>
          <span class="view pb">${roll(u.viewCase, '→', 'right')}</span>
        </div>
        <div class="pic"><span class="pz" style="view-transition-name:case-pic-${c.slug}">${casePic(c.slug)}</span></div>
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
  const cta = `<a class="pb main" href="#work">${roll('See work', '↓', 'down')}</a><a class="pb sec" href="${site.links.cv}" target="_blank" rel="noopener">${roll('CV', '↗', 'up')}</a>`;
  const body = `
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
    <h2 class="h2"><span class="rl"><span>Selected <em>work</em></span></span></h2>
    <span class="count">Three cases · 2026</span>
  </div>
  <div class="stack" id="stack">
    ${cases.map(card).join('\n    ')}
  </div>
</section>

<section class="wrap about" id="about">
  <h2 class="h2"><span class="rl"><span>From working with people</span></span><span class="rl"><span><em>to designing for them</em></span></span></h2>
  <div><p>Before UI/UX I worked in sales and communication — <b>talking to clients every day</b>, handling objections and coordinating a team for nine months.</p><a class="more" href="${L.prefix}/about/">${esc(u.moreAbout)} →</a></div>
</section>`;
  return doc(L, {
    title: L.t.meta.title, description: L.t.meta.description, page: 'home', body,
    head: '\n<link rel="preload" as="image" href="/img/nv-hero.webp">',
    css: [`/home.css?v=${V.hcss}`], js: [`/home.js?v=${V.hjs}`],
  });
}

// ---------- About ----------
// Phrases in the story that stay bright (--paper); the rest of the paragraph is muted. Text itself is unchanged.
const KEYS = ['junior UI/UX designer from Lviv', 'talked to clients every day', 'coordinated a team for nine months', 'listen first, structure second', 'three projects, each with reviews and iterations'];
const keyed = (p) => KEYS.reduce((h, k) => h.replace(esc(k), `<b>${esc(k)}</b>`), esc(p));
const secHead = (lab, title) => `<div class="sh"><p class="eyebrow">${esc(lab)}</p><h2 class="sh-h split">${esc(title)}</h2></div>`;
function about(L) {
  const a = L.t.about, u = L.t.ui;
  const photo = existsSync('public/img/about-photo.webp');
  const body = `
<section class="ab-hero wrap">
  <div class="ab-txt">
    <p class="eyebrow">${esc(a.label)}</p>
    <h1 class="ab-h1">${lines(a.headline, 'rl-in')}</h1>
    <div class="ab-story">${a.story.map((p) => `<p>${keyed(p)}</p>`).join('')}</div>
    <div class="cta"><a class="pb main" href="${site.links.cv}" target="_blank" rel="noopener">${roll(u.downloadCv, '↗', 'up')}</a><a class="pb sec" href="#contact">${roll(u.getInTouch)}</a></div>
  </div>
  ${photo
    ? `<figure class="ab-photo"><span class="pz" data-par="40"><img src="/img/about-photo.webp" alt="${site.name}" width="852" height="1057" fetchpriority="high"></span></figure>`
    : `<figure class="ab-photo empty" aria-hidden="true"><span>photo</span></figure>`}
</section>

<section class="ab-sec wrap" aria-label="${esc(a.bringLabel)}">
  ${secHead(a.bringLabel, a.bringTitle)}
  <div class="bring3" data-reveal>${a.bring.map((b, i) => `<div class="b3" style="--d:${(i * 0.12).toFixed(2)}s"><h3>${esc(b[0])}</h3><p>${esc(b[1])}</p></div>`).join('')}</div>
</section>

<section class="ab-sec wrap" aria-label="${esc(a.skillsLabel)}">
  ${secHead(a.skillsLabel, a.skillsTitle)}
  <div class="sk">
    ${a.skills.map(([g, list, acc]) => `<div class="sk-row"><h3${acc ? ' class="acc"' : ''}>${esc(g)}</h3><ul class="tg">${list.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>`).join('\n    ')}
    ${a.learning.length ? `<div class="sk-row learn"><h3>${esc(a.learningLabel)}</h3><ul class="tg quiet">${a.learning.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>` : ''}
  </div>
</section>

<section class="ab-sec wrap" aria-label="${esc(a.processLabel)}">
  ${secHead(a.processLabel, a.processTitle)}
  <ol class="pr" data-proc>
    <li class="pr-line" aria-hidden="true"><i></i></li>
    ${a.process.map((s, i) => `<li class="pr-step"><span class="pr-dot" aria-hidden="true"></span><span class="pr-n">${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div></li>`).join('\n    ')}
  </ol>
</section>

<section class="ab-sec wrap last" aria-label="${esc(a.timelineLabel)}">
  ${secHead(a.timelineLabel, a.timelineTitle)}
  <ul class="tl">
    ${a.timeline.map((r) => `<li><span class="tl-when">${esc(r[0])}</span><div class="tl-mid"><h3>${esc(r[1])}</h3><p>${esc(r[2])}</p>${r[4] && site.links.certificate ? `<a class="ul-link cert" href="${site.links.certificate}" target="_blank" rel="noopener">${esc(r[4])}${icon('up')}</a>` : ''}</div><span class="tl-kind">${esc(r[3])}</span></li>`).join('\n    ')}
  </ul>
</section>`;
  return doc(L, { title: a.title, description: L.t.meta.description, page: 'about', body, js: [`/page.js?v=${V.pjs}`], bodyClass: 'pg-about' });
}

// ---------- Case ----------
// One template for every case: cover, then numbered sections with a sticky list on the left (desktop).
// Each section: label, heading, optional paragraph, visuals below at full column width.
const img = (name, alt, w, h, cls = '') =>
  `<img${cls ? ` class="${cls}"` : ''} src="/img/${name}.webp" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async">`;
function protoBtns(c, u, cls = '') {
  const list = c.protos || [c.prototype && [u.openPrototype, c.prototype], c.coded && [u.openCoded, c.coded]].filter(Boolean);
  if (!list.length) return '';
  return `<div class="pbtns ${cls}">${list.map(([txt, href], i) => `<a class="pb ${i ? 'sec' : 'main'}" href="${href}" target="_blank" rel="noopener">${roll(txt, '↗', 'up')}</a>`).join('')}</div>`;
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
  const head = (title, text, cls = '') => `<h2 class="cs-h split">${esc(title)}</h2>${text ? `<p class="lead cs-p ${cls}">${esc(text)}</p>` : ''}`;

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
  // Problem → (hypothesis / feedback) → Solution → Proof; Proof carries a validated / not validated pill
  const dec = t.decisions.items.map((d, i) => {
    const steps = [
      d.problem && [u.problem, d.problem],
      d.feedback ? [u.feedback, d.feedback] : d.hypothesis ? [u.hypothesis, d.hypothesis] : null,
      d.solution && [u.solution, d.solution],
      d.proof ? [u.proof, d.proof, d.validated ? 'validated' : 'not validated'] : null,
    ].filter(Boolean);
    const flow = `<ol class="psp n${steps.length}">${steps.map(([k, v, pill], j) => `<li><p class="k">${j ? '<i aria-hidden="true">→</i>' : ''}${esc(k)}${pill ? ` <span class="vpill ${pill === 'validated' ? 'yes' : 'no'}">${pill}</span>` : ''}</p><p class="v">${esc(v)}</p></li>`).join('')}</ol>`;
    return `<article class="dec">
      <div class="dec-row${d.text ? ' one' : ''}"><div class="dec-name"><p class="k">${esc(u.decision)} 0${i + 1}</p><h3>${esc(d.title)}</h3></div>${d.text ? `<p class="dec-text">${esc(d.text)}</p>` : flow}</div>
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

  const body = `
<header class="ccover" style="${cvars(c)};view-transition-name:case-${c.slug}">
  <span class="glow" aria-hidden="true"></span>
  <div class="wrap cc-grid">
    <div class="cc-txt">
      <p class="cc-top"><a class="ul-link" href="${L.prefix}/#work">← ${esc(u.allWork)}</a><span>${c.num} / 0${cases.length}</span></p>
      <p class="cc-kick">${esc(t.homeKick || t.coverMeta || t.meta)}</p>
      <h1 class="cc-title"><span style="view-transition-name:case-title-${c.slug}">${esc(t.title)}</span></h1>
      <p class="cc-lead">${esc(t.lead)}</p>
      ${protoBtns(c, u)}
    </div>
    <div class="cc-pic"><span class="pz" data-par="30" style="view-transition-name:case-pic-${c.slug}">${casePic(c.slug, true)}</span></div>
    <dl class="cc-meta">
      <div><dt>${esc(u.role)}</dt><dd>${esc(t.facts.role)}</dd></div>
      <div><dt>${esc(u.format)}</dt><dd>${esc(t.facts.format)}</dd></div>
      <div><dt>${esc(u.tools)}</dt><dd>${esc(t.facts.tools)}</dd></div>
      <div><dt>${esc(u.year)}</dt><dd>${esc(t.facts.year)}</dd></div>
    </dl>
  </div>
</header>

<div class="wrap case-body" style="--case:${c.bg};--ac:${c.accent}">
  <nav class="case-nav" aria-label="${esc(u.caseNav)}">
    <div class="cn-list"><span class="cn-prog" aria-hidden="true"><i></i></span><ol>${navList}</ol></div>
    ${protoBtns(c, u, 'sm')}
  </nav>
  <div class="case-main">
${sections}
  </div>
</div>

<a class="nx" href="${L.prefix}/work/${next.slug}/" data-cursor style="${cvars(next)};view-transition-name:case-${next.slug}">
  <span class="glow" aria-hidden="true"></span>
  <div class="nx-in wrap">
    <div class="nx-txt">
      <p class="nx-k">${esc(u.nextCase)} · ${next.num} / 0${cases.length}</p>
      <h2 class="nx-title"><span style="view-transition-name:case-title-${next.slug}">${esc(nt.title)}</span></h2>
      <p class="nx-d">${esc(nt.summary)}</p>
      <span class="pb nx-btn">${roll(u.viewCase, '→', 'right')}</span>
    </div>
    <div class="nx-pic"><span style="view-transition-name:case-pic-${next.slug}">${casePic(next.slug)}</span></div>
  </div>
</a>`;
  const extraHead = c.fonts ? `\n<link rel="stylesheet" href="${c.fonts}">` : '';
  return doc(L, { title: `${t.title} — ${site.name}`, description: t.lead, page: 'case', body, head: extraHead, js: [`/page.js?v=${V.pjs}`], bodyClass: 'pg-case' });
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
  const body = `<section class="nf wrap"><p class="nf-n" aria-hidden="true">404</p><h1 class="nf-h">${esc(L.t.ui.notFound)}</h1><a class="pb main" href="${L.prefix}/#work">${roll(L.t.ui.notFoundLink, '→', 'right')}</a></section>`;
  return doc(L, { title: `404 — ${site.name}`, description: L.t.meta.description, page: '404', body, js: [`/page.js?v=${V.pjs}`] });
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
await cp('src/home.css', `${OUT}/home.css`);
await cp('src/home.js', `${OUT}/home.js`);
for (const f of ['site.css', 'site.js', 'dark.css', 'page.js']) await cp(`src/${f}`, `${OUT}/${f}`);
for (const L of LANGS) {
  await out(`${L.prefix}/`, home(L));
  await out(`${L.prefix}/about/`, about(L));
  for (const [i, c] of cases.entries()) await out(`${L.prefix}/work/${c.slug}/`, casePage(L, c, i));
}
await out('/cv/', cvPage('en'));

await cp('src/cv.css', `${OUT}/cv.css`);
await writeFile(`${OUT}/404.html`, notFound(LANGS[0]));
console.log('Built', (await readFile(`${OUT}/index.html`, 'utf8')).length, 'bytes home');
