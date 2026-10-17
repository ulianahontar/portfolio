// Builds the static site into /dist. No dependencies — run: node build.mjs
import { mkdir, writeFile, cp, rm, readFile } from 'node:fs/promises';
import site from './content/site.mjs';
import en from './content/en.mjs';
import cases, { screens } from './content/cases.mjs';
import cv, { phone as cvPhone } from './content/cv.mjs';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
const ver = f => createHash('md5').update(readFileSync(f)).digest('hex').slice(0, 8);
const V = { css: ver('src/styles.css'), js: ver('src/main.js') };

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
function visual(v, title) {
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
      <p class="card-meta">${esc(t.meta)}</p>
      <h3 class="card-title">${esc(t.title)}</h3>
      <p class="card-sum">${esc(t.summary)}</p>
      <ul class="tags">${t.tags.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>
      <span class="btn on-card">${esc(L.t.ui.viewCase)} ${arrow}</span>
    </div>
    <span class="outline-num" aria-hidden="true" data-n="${c.num}">${c.num}</span>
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
      <div class="row"><a class="btn dark" href="#work">${esc(u.seeWork)} <span class="arr">↓</span></a><a class="btn light" href="/cv/${cv.en.file}" target="_blank" rel="noopener">${esc(u.cv)} ${ext}</a></div>
    </div>
  </section>
  <section class="work wrap" id="work">
    ${label(`01 · ${h.workLabel}`)}
    ${pills(h.pills, 'big work-pills')}
    <div class="cards">${cases.map((c, i) => caseCard(L, c, i)).join('')}</div>
  </section>
  <section class="marquee" aria-label="${esc(h.marquee.join(', '))}"><div class="band"><div class="track">${marq}${marq}</div></div></section>
  <section class="teaser wrap">
    <div>${label(`02 · ${h.aboutLabel}`)}<h2 class="h2">${two(h.aboutTitle)}</h2></div>
    <div class="teaser-text"><p class="lead">${esc(h.aboutText)}</p><a class="btn dark" href="${L.prefix}/about/">${esc(u.moreAbout)} ${arrow}</a></div>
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
      <p class="more-k">${esc(f.more.mobileLabel)} <span class="hint"><svg class="scroll-ic" viewBox="0 0 16 26" aria-hidden="true"><rect x="1" y="1" width="14" height="24" rx="7"/><circle class="wheel" cx="8" cy="8" r="2"/></svg>${esc(f.more.mobileHint)}</span></p>
      <div class="more-mob">${f.more.mobile.map(([im, cap, st]) => `<div>${webPhone(im, cap, st)}<p class="cap">${esc(cap)}</p></div>`).join('')}</div></div>`
    : '';
  const featureBlock = f.laptop
    ? `<div class="feat-rows">${f.items.map((it, i) => `<div class="feat-row${i % 2 ? ' rev' : ''}">${laptop(it[0], it[1])}<div class="feat-txt"><span class="n">0${i + 1}</span><h3>${esc(it[1])}</h3><p>${esc(it[2])}</p></div></div>`).join('')}</div>${more}`
    : `<div class="feat-phones">${f.items.map((it) => `<div>${phone(it[0], it[1])}<h3>${esc(it[1])}</h3><p>${esc(it[2])}</p></div>`).join('')}</div>${f.gallery ? `<div class="more"><h3 class="more-title">${esc(f.gallery.title)}</h3><div class="more-mob gal">${f.gallery.items.map(([im, cap]) => `<div>${phone(im, cap)}<p class="cap">${esc(cap)}</p></div>`).join('')}</div></div>` : ''}`;
  const dec = t.decisions.items.map((d, i) => `
    <article class="decision">
      <div class="dec-head"><span class="outline-num md" aria-hidden="true" data-n="0${i + 1}">0${i + 1}</span><h3>${esc(d.title)}</h3></div>
      <dl class="dec-body">
        <div><dt>${esc(u.problem)}</dt><dd>${esc(d.problem)}</dd></div>
        ${d.feedback ? `<div><dt>${esc(u.feedback)}</dt><dd>${esc(d.feedback)}</dd></div>` : `<div><dt>${esc(u.hypothesis)}</dt><dd>${esc(d.hypothesis)}</dd></div>`}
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

${t.finding ? `
  <section class="sec"><div class="wrap">
    ${label(`06 · ${u.testSec}`)}<h2 class="h2">${esc(t.finding.title)}</h2>
    <div class="decisions"><article class="decision finding">
      <dl class="dec-body">${t.finding.items.map((r) => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl>
    </article></div>
  </div></section>` : ''}

  <section class="sec soft"><div class="wrap">
    ${label(`${t.finding ? '07' : '06'} · ${u.sec[5]}`)}<h2 class="h2">${esc(t.result.title)}</h2>
    <div class="grid3 result">${t.result.items.map((r) => `<div><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p></div>`).join('')}</div>
    <p class="quote">${esc(t.result.quote)}</p>
    ${c.prototype || c.coded ? `<div class="row protos">${c.prototype ? `<a class="btn dark" href="${c.prototype}" target="_blank" rel="noopener">${esc(u.openPrototype)} ${ext}</a>` : ''}${c.coded ? `<a class="btn light" href="${c.coded}" target="_blank" rel="noopener">${esc(u.openCoded)} ${ext}</a>` : ''}</div>${c.coded ? `<p class="proto-note">${esc(u.codedNote)}</p>` : ''}` : ''}
  </div></section>

  <section class="sec"><div class="wrap">
    ${label(`${t.finding ? '08' : '07'} · ${u.sec[6]}`)}<h2 class="h2">${esc(t.next.title)}</h2>
    <ol class="grid3 nexts">${t.next.items.map((r, i) => `<li><span class="n">0${i + 1}</span><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p></li>`).join('')}</ol>
  </div></section>

  <section class="sec next-sec"><div class="wrap">
    <a class="next-card" href="${L.prefix}/work/${next.slug}/" style="--bg:${next.bg};--fg:${next.fg};--muted:${next.muted};--accent:${next.accent}${next.glow ? `;--glow:${next.glow}` : ''}${next.halo ? `;--halo:${next.halo}` : ''}">
      <span class="k">${esc(u.nextCase)}</span><span class="next-title">${esc(nt.title)} ${arrow}</span><span class="next-meta">${esc(nt.meta)}</span>
      <span class="outline-num" aria-hidden="true" data-n="${next.num}">${next.num}</span>
    </a>
  </div></section>`;
  return layout(L, { title: `${t.title} — ${site.name}`, description: t.lead, page: 'case', path: `/work/${c.slug}/`, body, theme: 'case' });
}

// ---------- CV (A4 page; the PDF is printed from it) ----------
// Minimal card graphics (inline SVG / text, CV palette only). Index: variant → slug → markup.
const cvG = (() => {
  const L = '#CFCFCA', P = '#E3E3DE', K = '#0B0B0B', Y = '#C6F24E';
  const svg = (body, cls = '') => `<svg class="g-svg ${cls}" viewBox="0 0 200 80" preserveAspectRatio="${cls ? 'xMidYMax slice' : 'xMidYMax meet'}" aria-hidden="true">${body}</svg>`;
  const scatter = [[12,14],[26,8],[40,20],[18,32],[34,40],[52,12],[60,30],[8,52],[24,60],[44,54],[58,66],[70,46],[14,72],[36,74],[66,10],[50,42],[76,24],[30,24],[64,58],[80,62],[20,44],[46,30],[74,72]];
  return {
    1: {
      'parking-app': `<span class="g-num"><span class="g-row"><s>60+</s><i>→</i><b>1</b></span></span>`,
      'rc-pto': `<span class="g-num"><span class="g-row"><s>23</s><i>→</i><b>7</b></span></span>`,
      'nova-sweets': `<span class="g-num sm"><span class="g-row"><s>Brief</s><i>→</i><b>Landing</b></span></span>`,
    },
    2: {
      'parking-app': svg(`<line x1="14" y1="44" x2="170" y2="44" stroke="${L}" stroke-width="1.2"/>${[14,62,110].map((x) => `<circle cx="${x}" cy="44" r="4.5" fill="#F7F7F5" stroke="${L}" stroke-width="1.2"/>`).join('')}<circle cx="170" cy="44" r="8" fill="${Y}"/><text x="170" y="70" text-anchor="middle" font-size="11" font-weight="500" fill="${K}">Pay</text>`),
      'rc-pto': svg(`${scatter.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${L}"/>`).join('')}<path d="M96 40h24m-5-5 5 5-5 5" fill="none" stroke="${K}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>${[0,1,2,3,4,5,6].map((i) => `<rect x="136" y="${10 + i * 9.6}" width="${i === 0 ? 56 : 56 - (i % 3) * 8}" height="4" rx="2" fill="${i === 0 ? 'var(--case)' : L}"/>`).join('')}`),
      'nova-sweets': svg(`<rect x="40" y="4" width="120" height="24" rx="3" fill="none" stroke="var(--case)" stroke-width="1.4"/><rect x="40" y="34" width="120" height="10" rx="2.5" fill="none" stroke="${L}" stroke-width="1.2"/><rect x="40" y="50" width="120" height="10" rx="2.5" fill="none" stroke="${L}" stroke-width="1.2"/><rect x="40" y="66" width="120" height="10" rx="2.5" fill="none" stroke="${L}" stroke-width="1.2"/>`),
    },
    3: {
      'parking-app': svg(`<rect x="76" y="3" width="48" height="74" rx="8" fill="#F7F7F5" stroke="${L}" stroke-width="1.2"/><rect x="84" y="14" width="24" height="4" rx="2" fill="${P}"/><rect x="84" y="24" width="32" height="4" rx="2" fill="${P}"/><rect x="84" y="34" width="28" height="4" rx="2" fill="${P}"/><rect x="83" y="58" width="34" height="11" rx="5.5" fill="${Y}"/>`),
      'rc-pto': svg(`<rect x="10" y="4" width="26" height="8" rx="4" fill="var(--case)"/><rect x="40" y="4" width="26" height="8" rx="4" fill="none" stroke="${L}"/><rect x="70" y="4" width="26" height="8" rx="4" fill="none" stroke="${L}"/>${[0,1,2].flatMap((c) => [0,1].map((r) => `<rect x="${10 + c * 62}" y="${22 + r * 30}" width="56" height="24" rx="3" fill="${P}"/>`)).join('')}`),
      'nova-sweets': svg(`<rect x="10" y="3" width="180" height="73" rx="4" fill="none" stroke="${L}" stroke-width="1.2"/><rect x="22" y="20" width="96" height="12" rx="2" fill="#D9D9D4"/><rect x="22" y="38" width="58" height="12" rx="2" fill="#D9D9D4"/><rect x="22" y="58" width="40" height="4" rx="2" fill="${L}"/><circle cx="152" cy="44" r="22" fill="var(--case)" opacity=".85"/>`),
    },
    4: {
      'parking-app': `<svg class="g-icon" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="${K}" stroke-width="1.5"/><path d="M15.5 28V12h6a5 5 0 0 1 0 10h-6" fill="none" stroke="${K}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="33" cy="7" r="3" fill="var(--case)"/></svg>`,
      'rc-pto': `<svg class="g-icon" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 11c-4-3-9-3.5-15-3v23c6-.5 11 0 15 3 4-3 9-3.5 15-3V8c-6-.5-11 0-15 3Z" fill="none" stroke="${K}" stroke-width="1.5" stroke-linejoin="round"/><path d="M20 11v23" stroke="${K}" stroke-width="1.5"/><circle cx="33" cy="7" r="3" fill="var(--case)"/></svg>`,
      'nova-sweets': `<svg class="g-icon" viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="16" width="28" height="18" rx="1.5" fill="none" stroke="${K}" stroke-width="1.5"/><rect x="4" y="11" width="32" height="6" rx="1.5" fill="none" stroke="${K}" stroke-width="1.5"/><path d="M20 11v23M20 11c-2-5-9-6-9-2s6 2 9 2Zm0 0c2-5 9-6 9-2s-6 2-9 2Z" fill="none" stroke="${K}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="35" cy="5" r="3" fill="var(--case)"/></svg>`,
    },
    5: {
      'parking-app': svg(`<circle cx="150" cy="86" r="44" fill="var(--case)"/><rect x="40" y="46" width="70" height="60" rx="14" fill="${P}"/><circle cx="104" cy="40" r="9" fill="${K}"/>`, 'bleed'),
      'rc-pto': svg(`<path d="M30 92a46 46 0 0 1 92 0Z" fill="${P}"/><rect x="118" y="30" width="54" height="70" rx="10" fill="var(--case)"/><circle cx="96" cy="30" r="7" fill="none" stroke="${K}" stroke-width="1.4"/>`, 'bleed'),
      'nova-sweets': svg(`<circle cx="70" cy="92" r="46" fill="var(--case)"/><rect x="112" y="44" width="62" height="60" rx="30" fill="${P}"/><circle cx="146" cy="26" r="6" fill="${Y}"/>`, 'bleed'),
    },
  };
})();
function cvCards(c, variant) {
  return `<div class="cv-cards g${variant}">${c.projects.map(([t, m, d, slug]) => {
    const k = cases.find((x) => x.slug === slug);
    return `<a class="cv-card" href="${site.url}/work/${slug}/" style="--case:${k.slug === 'nova-sweets' ? '#C9A27A' : k.slug === 'rc-pto' ? '#FFD600' : k.accent}">
      <span class="cv-g" aria-hidden="true">${cvG[variant][slug]}</span>
      <span class="cv-body"><span class="cv-title">${esc(t)} <i>↗</i></span><span class="cv-text">${esc(d)}</span></span>
      <span class="cv-foot"><span class="cv-dot" aria-hidden="true"></span><span class="cv-meta">${esc(m)}</span></span>
      <span class="cv-view" aria-hidden="true">View case ↗</span></a>`;
  }).join('')}</div>`;
}
const CV_VARIANT = 1;
const CV_EXP = 'a';
const CV_SK = 'a';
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
<body><main class="sheet">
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
      <section><h2>${esc(c.labels.skills)}</h2>${c.skills.map(([g, list, acc]) => `<div class="cv-skill${acc ? ' acc' : ''}"><h3>${esc(g)}</h3>${CV_SK === 'b' ? `<p class="cv-sktext">${list.map(esc).join('\u00a0· ')}</p>` : `<ul>${list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`}</div>`).join('')}</section>

    </div>
  </div>
</main>
<section class="cv-compare" aria-hidden="true">${[1, 2, 3, 4, 5].map((v) => `<div class="var"><p class="var-label">Variant ${v}</p>${cvCards(c, v)}</div>`).join('')}</section></body></html>`;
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
for (const L of LANGS) {
  await out(`${L.prefix}/`, home(L));
  await out(`${L.prefix}/about/`, about(L));
  for (const [i, c] of cases.entries()) await out(`${L.prefix}/work/${c.slug}/`, casePage(L, c, i));
}
await out('/cv/', cvPage('en'));

await cp('src/cv.css', `${OUT}/cv.css`);
await writeFile(`${OUT}/404.html`, notFound(LANGS[0]));
console.log('Built', (await readFile(`${OUT}/index.html`, 'utf8')).length, 'bytes home');
