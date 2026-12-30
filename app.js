/* ============ 3 Ejes del Sueño Capitular · App ============ */
(() => {
const W = 460, H = 613, PAD = 58, EDGE = 44;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const strip = h => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const baseUrl = () => location.origin + location.pathname;

/* ---------------- Shelves ---------------- */
const shelves = $('#shelves');
let lastCols = 0;
function renderShelves() {
  const w = innerWidth;
  const cols = w < 640 ? 2 : w < 1000 ? 3 : 6;
  if (cols === lastCols) return;
  lastCols = cols;
  shelves.innerHTML = '';
  for (let i = 0; i < BOOKS.length; i += cols) {
    const sh = document.createElement('div');
    sh.className = 'shelf';
    sh.innerHTML = `<div class="shadow"></div><div class="plane"></div><div class="row" style="grid-template-columns:repeat(${cols},1fr)">${
      BOOKS.slice(i, i + cols).map(b => `<button class="bk ${b.id === 'audacia' ? 'bk-star' : ''}" data-open="${b.id}" style="background-image:url(img/${b.img});--bc:${b.color}" aria-label="Abrir capítulo ${b.n}: ${esc(b.title)}">${b.id === 'audacia' ? '<span class="bk-ribbon">3er EJE</span>' : ''}<span class="lbl"><i>${b.n}</i>${esc(b.title)}</span></button>`).join('')
    }</div><div class="front"></div>`;
    shelves.appendChild(sh);
  }
}
renderShelves();
addEventListener('resize', () => { renderShelves(); if (cur) layout(true); hidePop(); });

/* ---------------- Viewer ---------------- */
const lb = $('#lb'), stage = $('#stage'), sizer = $('#sizer'), bw = $('#bw'), shiftEl = $('#shift'), bookEl = $('#book');
const stackL = $('#stackL'), stackR = $('#stackR'), edgeL = $('#edgeL'), edgeR = $('#edgeR'), tabsEl = $('#tabs'), bshadow = $('#bshadow');
const codiliEl = $('#codiliFlipper'), codiMsg = $('#codiMsg'), tCodili = $('#tCodili');
let cur = null, mode = 'double', leaves = [], n = 0, f = 0, zoom = 1;
let codiliOn = true, codiAnimTimer = null, codiMsgTimer = null, lastEdges = { left: 0, right: W };

const pageNumHtml = (p, i) => (p.kind === 'cover' || p.kind === 'back') ? '' : `<span class="pnum">${i}</span>`;

function chooseMode() {
  const r = stage.getBoundingClientRect();
  return r.width >= 720 ? 'double' : 'single';
}

function build(book, page) {
  cur = book;
  mode = chooseMode();
  shiftEl.classList.toggle('book-single', mode === 'single');
  const pages = book.pages;
  bookEl.innerHTML = '';
  leaves = [];
  if (mode === 'double') {
    n = pages.length / 2;
    for (let i = 0; i < n; i++) {
      const fp = pages[2 * i], bp = pages[2 * i + 1];
      leaves.push(mkLeaf(i, fp.html + pageNumHtml(fp, 2 * i), bp.html + pageNumHtml(bp, 2 * i + 1), W, i === 0));
    }
  } else {
    n = pages.length;
    for (let i = 0; i < n; i++) {
      const fp = pages[i];
      leaves.push(mkLeaf(i, fp.html + pageNumHtml(fp, i), '<div class="pg-text"></div>', 0, i === 0));
    }
  }
  leaves.forEach(l => bookEl.appendChild(l));
  layout(false);
  fitText();
  initCodiVideo();
  f = Math.min(maxF(), targetFor(page || 0));
  render(true);
}

function mkLeaf(i, front, back, left, isCover) {
  const l = document.createElement('div');
  l.className = 'leaf' + (isCover ? ' cover-leaf' : '');
  l.style.left = left + 'px';
  l.innerHTML = `<div class="face front">${front}</div><div class="face back">${back}</div>`;
  l._f = l.firstElementChild; l._b = l.lastElementChild; l._tok = 0;
  l.addEventListener('transitionend', e => {
    if (e.target !== l || e.propertyName !== 'transform') return;
    endFlight(l);
  });
  l.dataset.i = i;
  return l;
}

function showFaces(l, front, back) {
  l._f.classList.toggle('hid', !front);
  l._b.classList.toggle('hid', !back);
  l.classList.toggle('gone', !front && !back);
}
function restVis() {
  leaves.forEach((l, i) => {
    if (l.dataset.anim) return;
    const fl = l.classList.contains('flipped');
    if (mode === 'single') showFaces(l, !fl && i === f, false);
    else showFaces(l, !fl && i === f, fl && i === f - 1);
  });
}
function rangeVis(lo, hi) {
  for (let i = Math.max(0, lo - 1); i <= Math.min(n - 1, hi + 1); i++) {
    const l = leaves[i];
    if (l.dataset.anim) continue;
    const fl = l.classList.contains('flipped');
    showFaces(l, !fl, fl && mode === 'double');
  }
}
function endFlight(l) {
  if (!l.dataset.anim) return;
  l.classList.remove('turning');
  delete l.dataset.anim;
  setZ(l, +l.dataset.i);
  if (!leaves.some(x => x.dataset.anim)) { leaves.forEach((x, i) => setZ(x, i)); restVis(); }
}

function setZ(l, i) {
  if (l.dataset.anim) return;
  l.style.zIndex = l.classList.contains('flipped') ? i + 1 : n - i;
}

function fitText() {
  $$('.pt-body', bookEl).forEach(el => {
    let fs = 14.2;
    el.style.setProperty('--fs', fs + 'px');
    const over = () => el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1;
    while (over() && fs > 9.0) { fs -= 0.2; el.style.setProperty('--fs', fs.toFixed(2) + 'px'); }
    if (over()) console.warn('overflow', cur.id, el.closest('.face').textContent.slice(0, 60));
  });
}

function layout(rebuildIfNeeded) {
  if (rebuildIfNeeded && cur && chooseMode() !== mode) {
    const p = currentPage();
    build(cur, p);
    return;
  }
  const r = stage.getBoundingClientRect();
  const bwW = mode === 'double' ? 2 * W : W;
  let s = Math.min(r.width / (bwW + 2 * PAD), r.height / (H + 2 * PAD));
  s = Math.max(0.2, s) * zoom;
  sizer.style.width = (bwW + 2 * PAD) * s + 'px';
  sizer.style.height = (H + 2 * PAD) * s + 'px';
  bw.style.width = bwW + 'px';
  bw.style.height = H + 'px';
  bw.style.transform = `translate(${PAD * s}px,${PAD * s}px) scale(${s})`;
}

const targetFor = p => mode === 'double' ? Math.ceil(p / 2) : p;
function currentPage() {
  if (mode === 'double') return f === n ? 2 * n - 1 : 2 * f;
  return f;
}
function visiblePages() {
  if (mode === 'single') return [f];
  if (f === 0) return [0];
  if (f === n) return [2 * n - 1];
  return [2 * f - 1, 2 * f];
}

function render(instant) {
  if (instant) bookEl.classList.add('noanim');
  leaves.forEach((l, i) => {
    l.classList.toggle('flipped', i < f);
    if (instant) { l.style.transition = 'none'; delete l.dataset.anim; l.classList.remove('turning'); }
    setZ(l, i);
  });
  if (instant) restVis();
  if (instant) {
    shiftEl.style.transition = 'none';
    requestAnimationFrame(() => requestAnimationFrame(() => { leaves.forEach(l => l.style.transition = ''); shiftEl.style.transition = ''; }));
  }
  chrome();
}

function positionCodili(side) {
  if (!codiliEl) return;
  const s = side || (f >= maxF() ? 'l' : 'r');
  codiliEl.dataset.side = s;
  codiliEl.style.left = s === 'r' ? (lastEdges.right - 10) + 'px' : (lastEdges.left - 70) + 'px';
}

function chrome() {
  const total = cur.pages.length;
  let leftEdge = 0, rightEdge = W;
  if (mode === 'double') {
    const sx = f === 0 ? -W / 2 : f === n ? W / 2 : 0;
    shiftEl.style.transform = `translateX(${sx}px)`;
    leftEdge = f === 0 ? W : 0;
    rightEdge = f === n ? W : 2 * W;
  } else shiftEl.style.transform = '';
  lastEdges = { left: leftEdge, right: rightEdge };
  bshadow.style.left = leftEdge + 'px';
  bshadow.style.width = (rightEdge - leftEdge) + 'px';
  const tl = f > 0 && mode === 'double' ? 3 + 10 * f / n : 0;
  const tr = f < n ? 3 + 10 * (n - f) / n : 0;
  stackL.style.width = tl + 'px'; stackL.style.left = (leftEdge - tl) + 'px';
  stackR.style.width = tr + 'px'; stackR.style.left = rightEdge + 'px';
  edgeL.classList.toggle('off', f === 0);
  edgeR.classList.toggle('off', f === maxF());
  edgeL.style.left = leftEdge + 'px';
  edgeR.style.left = (rightEdge - EDGE) + 'px';
  const cp = currentPage();
  const active = [...cur.tabs].reverse().find(t => t.p <= Math.max(...visiblePages()));
  let li = 0, ri = 0;
  tabsEl.innerHTML = cur.tabs.map(t => {
    const passed = mode === 'double' ? t.p <= 2 * f - 1 : t.p < f;
    const idx = passed ? li++ : ri++;
    const x = passed ? leftEdge - tl - 28 : rightEdge + tr - 2;
    return `<button class="tab ${passed ? 'l' : 'r'} ${t === active ? 'active' : ''}" style="left:${x}px;top:${32 + idx * 72}px;--tc:${cur.color}" data-goto="${t.p}">${esc(t.l)}</button>`;
  }).join('');
  const vp = visiblePages();
  const shown = vp.map(p => p).join('–');
  $('#ptxt').innerHTML = `${shown}<br>/ ${total - 1}`;
  $('#progFill').style.height = (100 * Math.max(...vp) / (total - 1)) + '%';
  $('#cPrev').disabled = f === 0; $('#cNext').disabled = f === maxF();
  if (!codiAnimTimer) positionCodili();
  history.replaceState(null, '', `#b=${cur.id}&p=${cp}`);
}

const CODI_FLIP_LINES = [
  '¡Pasando hoja! 🐾',
  '¡Con Audacia! 🔥',
  '¡Mira lo que sigue! ✨',
  '¡Vamos al 3er Eje! 🚀',
  '¡Garra misionera! 💙'
];
let codiLineIdx = 0;

function codiliFlipAnim(dir) {
  if (!codiliOn || !codiliEl) return;
  clearTimeout(codiAnimTimer);
  const side = dir === 'next' ? 'r' : 'l';
  positionCodili(side);
  codiliEl.dataset.state = 'idle';
  void codiliEl.offsetWidth;
  codiliEl.dataset.state = dir === 'next' ? 'flip-next' : 'flip-prev';
  codiMsg.textContent = CODI_FLIP_LINES[codiLineIdx++ % CODI_FLIP_LINES.length];
  codiliEl.classList.add('talk');
  codiAnimTimer = setTimeout(() => {
    codiAnimTimer = null;
    codiliEl.dataset.state = 'idle';
    positionCodili();
  }, 940);
  clearTimeout(codiMsgTimer);
  codiMsgTimer = setTimeout(() => codiliEl.classList.remove('talk'), 1700);
}

const maxF = () => mode === 'double' ? n : n - 1;
function flipTo(t) {
  t = Math.max(0, Math.min(maxF(), t));
  if (t === f || !cur) return;
  const from = f, list = [];
  if (t > f) for (let i = f; i < t; i++) list.push(i);
  else for (let i = f - 1; i >= t; i--) list.push(i);
  f = t;
  codiliFlipAnim(t > from ? 'next' : 'prev');
  chrome();
  hidePop();
  rangeVis(Math.min(from, t), Math.max(from, t));
  const DUR = 900;
  list.forEach((i, k) => {
    const l = leaves[i], want = i < t, tok = ++l._tok;
    l.dataset.anim = '1';
    l.style.zIndex = n + 10 + (t > from ? k : list.length - k);
    const startFront = !l.classList.contains('flipped');
    showFaces(l, startFront, !startFront && mode === 'double');
    setTimeout(() => {
      if (l._tok !== tok) return;
      l.classList.add('turning');
      requestAnimationFrame(() => {
        l.classList.toggle('flipped', want);
        setTimeout(() => { if (l._tok === tok) showFaces(l, !want, want && mode === 'double'); }, DUR / 2);
        setTimeout(() => { if (l._tok === tok) endFlight(l); }, DUR + 120);
      });
    }, k * 110);
  });
  sfx();
}
const next = () => flipTo(f + 1), prev = () => flipTo(f - 1);
const goTo = p => flipTo(targetFor(p));

function openBook(id, page = 0) {
  const b = BOOKS.find(x => x.id === id) || BOOKS[0];
  lb.classList.add('show');
  document.body.classList.add('lb-open');
  document.body.style.overflow = 'hidden';
  zoom = 1; $('#tZoom').classList.remove('on');
  build(b, Math.max(0, Math.min(page, b.pages.length - 1)));
  startMusic();
}
function closeBook() {
  lb.classList.remove('show');
  document.body.classList.remove('lb-open');
  document.body.style.overflow = '';
  hidePop();
  stopCodiVideo();
  cur = null;
  history.replaceState(null, '', location.pathname);
}

/* soft page sound */
let actx;
function sfx() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const len = 0.32, buf = actx.createBuffer(1, actx.sampleRate * len, actx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) { const t = i / d.length; d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2) * Math.sin(Math.PI * Math.min(1, t * 6)) * 0.22; }
    const src = actx.createBufferSource(), fl = actx.createBiquadFilter(), g = actx.createGain();
    fl.type = 'bandpass'; fl.frequency.value = 2400; fl.Q.value = 0.6; g.gain.value = 0.5;
    src.buffer = buf; src.connect(fl); fl.connect(g); g.connect(actx.destination); src.start();
  } catch (e) {}
}

/* ---------------- Chroma-Key Video Engine for codi 3.mp4 (when over HTTP/HTTPS) ---------------- */
let codiVideoEl = null, codiRaf = null;
function stopCodiVideo() {
  if (codiRaf) { cancelAnimationFrame(codiRaf); codiRaf = null; }
  if (codiVideoEl) { try { codiVideoEl.pause(); } catch (e) {} codiVideoEl = null; }
}
function initCodiVideo() {
  stopCodiVideo();
  const canvas = $('#codiCanvas', bookEl);
  if (!canvas || location.protocol === 'file:') return;
  const fallback = canvas.parentElement.querySelector('.cv-fallback');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;

  const v = document.createElement('video');
  v.src = 'codi 3.mp4';
  v.muted = true;
  v.loop = true;
  v.playsInline = true;
  v.autoplay = true;
  codiVideoEl = v;

  let switched = false;
  const renderFrame = () => {
    if (!codiVideoEl || !document.body.contains(canvas)) { stopCodiVideo(); return; }
    if (v.readyState >= 2 && v.videoWidth > 0) {
      try {
        const w = canvas.width, h = canvas.height;
        // Crop bottom 6% slightly to keep out the small corner mark
        ctx.drawImage(v, 0, 0, v.videoWidth, v.videoHeight * 0.94, 0, 0, w, h);
        const frame = ctx.getImageData(0, 0, w, h);
        const d = frame.data;
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], g = d[i + 1], b = d[i + 2];
          if (g > 92 && g > r * 1.24 && g > b * 1.24) {
            const diff = g - Math.max(r, b);
            if (diff > 34) { d[i + 3] = 0; }
            else {
              d[i + 3] = Math.max(0, Math.min(255, (34 - diff) * 7));
              d[i + 1] = Math.min(g, Math.max(r, b));
            }
          }
        }
        ctx.putImageData(frame, 0, 0);
        if (!switched) {
          switched = true;
          canvas.style.display = 'block';
          if (fallback) fallback.style.display = 'none';
        }
      } catch (e) {
        stopCodiVideo();
        return;
      }
    }
    codiRaf = requestAnimationFrame(renderFrame);
  };
  v.play().then(() => { codiRaf = requestAnimationFrame(renderFrame); }).catch(() => {});
}

/* ---------------- Events ---------------- */
edgeR.addEventListener('click', next);
edgeL.addEventListener('click', prev);
$('#cNext').addEventListener('click', next); $('#cPrev').addEventListener('click', prev);
$('#tNext').addEventListener('click', next); $('#tPrev').addEventListener('click', prev);
$('#tFirst').addEventListener('click', () => flipTo(0));
$('#lbClose').addEventListener('click', closeBook);
lb.addEventListener('click', e => { if (e.target === lb) closeBook(); });

/* Codili hover & buddy interactions */
const bindAim = (el, dir) => {
  if (!el) return;
  el.addEventListener('mouseenter', () => {
    if (!codiliOn || codiAnimTimer) return;
    positionCodili(dir === 'next' ? 'r' : 'l');
    codiliEl.dataset.state = dir === 'next' ? 'aim-next' : 'aim-prev';
    codiMsg.textContent = dir === 'next' ? '¿Pasamos esta hoja? 🐾' : '¿Volvemos atrás? 🐾';
    if (dir === 'next') edgeR.classList.add('curling'); else edgeL.classList.add('curling');
  });
  el.addEventListener('mouseleave', () => {
    edgeR.classList.remove('curling'); edgeL.classList.remove('curling');
    if (codiAnimTimer) return;
    codiliEl.dataset.state = 'idle';
    positionCodili();
  });
};
bindAim(edgeR, 'next'); bindAim($('#cNext'), 'next'); bindAim($('#tNext'), 'next');
bindAim(edgeL, 'prev'); bindAim($('#cPrev'), 'prev'); bindAim($('#tPrev'), 'prev');

if ($('#codiBuddy')) {
  $('#codiBuddy').addEventListener('click', e => {
    e.stopPropagation();
    if (!cur) return;
    if (f < maxF()) next();
    else prev();
  });
}

if (tCodili) {
  tCodili.addEventListener('click', () => {
    codiliOn = !codiliOn;
    tCodili.classList.toggle('on', codiliOn);
    codiliEl.classList.toggle('off', !codiliOn);
  });
}

$('#tZoom').addEventListener('click', () => {
  zoom = zoom === 1 ? 1.5 : zoom === 1.5 ? 2 : 1;
  $('#tZoom').classList.toggle('on', zoom > 1);
  layout(false);
});
const toggleFull = () => {
  const d = document;
  if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
  else { const el = d.documentElement; (el.requestFullscreen || el.webkitRequestFullscreen || (() => {})).call(el); }
};
$('#btnFull').addEventListener('click', toggleFull);
$('#tFull').addEventListener('click', toggleFull);
document.addEventListener('fullscreenchange', () => setTimeout(() => cur && layout(true), 120));
tabsEl.addEventListener('click', e => { const t = e.target.closest('[data-goto]'); if (t) goTo(+t.dataset.goto); });

let sx = null, sy = 0;
stage.addEventListener('pointerdown', e => { if (e.target.closest('[data-pop],.tab,.codi-buddy,[data-codi-jump]')) return; sx = e.clientX; sy = e.clientY; });
stage.addEventListener('pointerup', e => {
  if (sx === null || zoom > 1) { sx = null; return; }
  const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) dx < 0 ? next() : prev();
});

document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button][data-pop]')) { e.preventDefault(); showPop(e.target.dataset.pop, e.target); return; }
  if (e.key === 'Escape') { if (pop.classList.contains('show')) hidePop(); else if ($('.panel.show')) closePanels(); else if (cur) closeBook(); return; }
  if (!cur || $('.panel.show') || e.target.matches('input')) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') next();
  if (e.key === 'ArrowLeft' || e.key === 'PageUp') prev();
  if (e.key === 'Home') flipTo(0);
  if (e.key === 'End') flipTo(maxF());
});

document.addEventListener('click', e => {
  const cj = e.target.closest('[data-codi-jump]');
  if (cj) {
    e.preventDefault(); e.stopPropagation();
    if (!codiliOn) { codiliOn = true; tCodili.classList.add('on'); codiliEl.classList.remove('off'); }
    if (cur && f < maxF()) next();
    else if (cur) prev();
    return;
  }
  const o = e.target.closest('[data-open]');
  if (o) { e.preventDefault(); openBook(o.dataset.open, +(o.dataset.page || 0)); return; }
  const p = e.target.closest('[data-pop]');
  if (p) { e.preventDefault(); e.stopPropagation(); showPop(p.dataset.pop, p); return; }
  if (!e.target.closest('#pop')) hidePop();
});

/* ---------------- Popover ---------------- */
const pop = $('#pop');
let popAnchor = null;
function showPop(key, anchor) {
  const d = POPS[key]; if (!d) return;
  if (popAnchor === anchor && pop.classList.contains('show')) { hidePop(); return; }
  popAnchor = anchor;
  pop.style.setProperty('--pc', d.color || '#7C3AED');
  $('.ph img', pop).src = d.rawImg || `img/${d.img}.png`;
  $('.ph b', pop).textContent = d.t;
  $('.pb', pop).innerHTML = d.h;
  pop.classList.remove('show', 'up');
  const r = anchor.getBoundingClientRect();
  const pw = pop.offsetWidth, ph = pop.offsetHeight;
  let left = r.left + r.width / 2 - pw / 2;
  left = Math.max(10, Math.min(innerWidth - pw - 10, left));
  let top = r.bottom + 10;
  if (top + ph > innerHeight - 10) { top = r.top - ph - 10; pop.classList.add('up'); }
  if (top < 10) top = 10;
  pop.style.left = left + 'px'; pop.style.top = top + 'px';
  requestAnimationFrame(() => pop.classList.add('show'));
}
function hidePop() { pop.classList.remove('show'); popAnchor = null; }
$('.px', pop).addEventListener('click', hidePop);
stage.addEventListener('scroll', hidePop);

/* ---------------- Panels ---------------- */
const veil = $('#veil');
function openPanel(id) { closePanels(); veil.classList.add('show'); $('#' + id).classList.add('show'); hidePop(); }
function closePanels() { veil.classList.remove('show'); $$('.panel').forEach(p => p.classList.remove('show')); }
veil.addEventListener('click', closePanels);
$$('[data-close]').forEach(b => b.addEventListener('click', closePanels));

/* Search */
const INDEX = [];
BOOKS.forEach(b => b.pages.forEach((p, i) => {
  const keys = [...p.html.matchAll(/data-pop="([^"]+)"/g)].map(m => m[1]);
  const extra = keys.map(k => POPS[k] ? POPS[k].t + ' ' + strip(POPS[k].h) : '').join(' ');
  const txt = strip(p.html) + ' ' + extra;
  INDEX.push({ b, i, txt, n: norm(txt) });
}));
const openSearch = () => { openPanel('search'); setTimeout(() => $('#q').focus(), 60); doSearch(); };
$('#btnSearch').addEventListener('click', openSearch);
$('#tSearch').addEventListener('click', openSearch);
let st;
$('#q').addEventListener('input', () => { clearTimeout(st); st = setTimeout(doSearch, 120); });
function doSearch() {
  const q = norm($('#q').value.trim());
  const out = $('#sres');
  if (q.length < 2) { out.innerHTML = `<div class="sempty">Escribe al menos 2 letras. Prueba con <b>Audacia</b>, <b>Trascendencia</b>, <b>Fraternidad</b>, <b>Claret</b> o <b>Codili</b>.</div>`; return; }
  const groups = new Map();
  INDEX.forEach(r => { const k = r.n.indexOf(q); if (k >= 0) { if (!groups.has(r.b)) groups.set(r.b, []); groups.get(r.b).push({ ...r, k }); } });
  if (!groups.size) { out.innerHTML = `<div class="sempty">Sin resultados para “${esc($('#q').value)}”.</div>`; return; }
  out.innerHTML = [...groups].map(([b, hits]) => {
    const h = hits[0], a = Math.max(0, h.k - 60), z = Math.min(h.txt.length, h.k + q.length + 80);
    const snip = (a > 0 ? '…' : '') + esc(h.txt.slice(a, h.k)) + '<mark>' + esc(h.txt.slice(h.k, h.k + q.length)) + '</mark>' + esc(h.txt.slice(h.k + q.length, z)) + '…';
    return `<div class="sgroup"><img src="img/${b.img}" alt=""><div><b>Capítulo ${b.n} · ${esc(b.title)}</b><p class="snip">${snip}</p><div class="badges">${hits.map(x => `<button class="badge" data-b="${b.id}" data-p="${x.i}">p${x.i}</button>`).join('')}</div></div></div>`;
  }).join('');
}
$('#sres').addEventListener('click', e => {
  const t = e.target.closest('.badge'); if (!t) return;
  closePanels();
  if (cur && cur.id === t.dataset.b) goTo(+t.dataset.p); else openBook(t.dataset.b, +t.dataset.p);
});

/* Share */
const ICONS = {
  wa: '<svg viewBox="0 0 24 24"><path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 1.8a7.9 7.9 0 1 1-4.1 14.7l-.3-.2-2.9.8.8-2.8-.2-.3A7.9 7.9 0 0 1 12 4zm-3.2 3.9c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3 2.4.9 2.9.8 3.4.7.5 0 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4l-.4-.3-1.9-.9c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3l.1-.4-.9-2.1c-.2-.5-.4-.5-.6-.5h-.5z"/></svg>',
  fb: '<svg viewBox="0 0 24 24"><path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.9 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>',
  li: '<svg viewBox="0 0 24 24"><path d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 9h3v12H3zm6 0h2.9v1.7c.4-.8 1.4-1.9 3.2-1.9 3.1 0 3.9 2 3.9 4.8V21h-3v-6.6c0-1.4-.3-2.6-1.8-2.6s-2.2 1.1-2.2 2.6V21H9z"/></svg>',
  tg: '<svg viewBox="0 0 24 24"><path d="M21.4 4.1 2.9 11.2c-1.2.5-1.2 1.2 0 1.6l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.5-1.4zM9.5 14.3l8.6-7.6c.4-.3-.1-.5-.6-.2l-10.5 6.7z"/></svg>',
  em: '<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zm2 2v.5l7 4.8 7-4.8V7zm14 2.9-7 4.8-7-4.8V17h14z"/></svg>',
  more: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>'
};
function openShare(url, title) {
  const u = encodeURIComponent(url), t = encodeURIComponent(title);
  $('#shareTitle').textContent = title === '3 Ejes del Sueño Capitular' ? 'Compartir los 3 Ejes del Sueño Capitular' : 'Compartir: ' + title;
  $('#shareUrl').value = url;
  $('#socials').innerHTML = [
    ['wa', 'WhatsApp', `https://wa.me/?text=${t}%20${u}`],
    ['fb', 'Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ['x', 'X', `https://twitter.com/intent/tweet?url=${u}&text=${t}`],
    ['li', 'LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ['tg', 'Telegram', `https://t.me/share/url?url=${u}&text=${t}`],
    ['em', 'Correo', `mailto:?subject=${t}&body=${u}`]
  ].map(([k, l, h]) => `<a href="${h}" target="_blank" rel="noopener" title="${l}" aria-label="${l}">${ICONS[k]}</a>`).join('') +
    (navigator.share ? `<button id="nshare" title="Más opciones" aria-label="Más opciones">${ICONS.more}</button>` : '');
  const ns = $('#nshare'); if (ns) ns.onclick = () => navigator.share({ title, url }).catch(() => {});
  $('#copyBtn').textContent = 'Copiar'; $('#copyBtn').classList.remove('ok');
  openPanel('share');
}
$('#btnShare').addEventListener('click', () => openShare(baseUrl(), '3 Ejes del Sueño Capitular'));
$('#tShare').addEventListener('click', () => openShare(`${baseUrl()}#b=${cur.id}&p=${currentPage()}`, `${cur.title} (p. ${currentPage()})`));
$('#copyBtn').addEventListener('click', async () => {
  const inp = $('#shareUrl');
  try { await navigator.clipboard.writeText(inp.value); } catch (e) { inp.select(); document.execCommand('copy'); }
  $('#copyBtn').textContent = '¡Copiado!'; $('#copyBtn').classList.add('ok');
});

/* ---------------- Background music (YouTube) ---------------- */
const VIDEO = '5Y2qAeC3EXM';
const pill = $('#music'), ptxt = $('#musicTxt');
let player = null, ready = false, want = true, failed = false, wasPlaying = false;
window.onYouTubeIframeAPIReady = () => {
  player = new YT.Player('ytPlayer', {
    width: 200, height: 200, videoId: VIDEO,
    playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: VIDEO, playsinline: 1, rel: 0, disablekb: 1, fs: 0 },
    events: {
      onReady: () => { ready = true; player.setVolume(45); if (want && userGestured) player.playVideo(); },
      onStateChange: e => {
        const on = e.data === YT.PlayerState.PLAYING;
        pill.classList.toggle('on', on);
        ptxt.textContent = on ? 'Música · pausar' : want ? 'Activar música' : 'Música en pausa';
      },
      onError: () => { failed = true; pill.classList.remove('on'); ptxt.textContent = 'Abrir música en YouTube'; }
    }
  });
};
(() => { const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s); })();
let userGestured = false;
function startMusic() { if (want && ready && !failed) try { player.playVideo(); } catch (e) {} }
document.addEventListener('pointerdown', e => {
  if (userGestured || e.target.closest('#music')) return;
  userGestured = true; startMusic();
}, true);
pill.addEventListener('click', () => {
  userGestured = true;
  if (failed) { open('https://www.youtube.com/watch?v=' + VIDEO, '_blank'); return; }
  if (!ready) { want = true; ptxt.textContent = 'Cargando música…'; return; }
  const st = player.getPlayerState();
  if (st === YT.PlayerState.PLAYING) { want = false; player.pauseVideo(); }
  else { want = true; player.playVideo(); }
});
document.addEventListener('visibilitychange', () => {
  if (!ready || failed) return;
  if (document.hidden) { wasPlaying = player.getPlayerState() === YT.PlayerState.PLAYING; if (wasPlaying) player.pauseVideo(); }
  else if (want && wasPlaying) player.playVideo();
});

/* ---------------- Header characters & tiles ---------------- */
const SAY = {
  'kid-l': [
    '¡Hola! Soy Codili. ¡Hoy anunciamos el 3er Eje: Audacia Transformadora! 🐾',
    'Abre cualquier libro y verás cómo paso cada hoja con mi garrita 📖',
    'Trascendencia + Fraternidad nos lanzan hacia la Audacia Transformadora 🔥'
  ],
  'kid-r': [
    'En lo urgente con atención, en lo oportuno con discernimiento, en lo eficaz con creatividad 🔥',
    '¡Toca los bloques 2027 para descubrir los tres sueños capitulares! ✨',
    '¡Seamos como una lámpara que enciende a otros! 🕯️'
  ]
};
$$('.kid').forEach(k => {
  const key = k.classList.contains('kid-l') ? 'kid-l' : 'kid-r';
  let i = 0, tm;
  k.addEventListener('click', () => {
    $('.bubble', k).textContent = SAY[key][i++ % SAY[key].length];
    k.classList.remove('wave'); void k.offsetWidth; k.classList.add('wave', 'talk');
    clearTimeout(tm); tm = setTimeout(() => k.classList.remove('talk', 'wave'), 3800);
  });
});
$$('.tile').forEach(t => t.addEventListener('click', () => { t.classList.remove('jump'); void t.offsetWidth; t.classList.add('jump'); }));
setTimeout(() => { const k = $('.kid-l'); if (k && !cur) k.click(); }, 1800);

/* ---------------- Deep link ---------------- */
function fromHash() {
  const m = location.hash.match(/b=([\w-]+)(?:&p=(\d+))?/);
  if (m && BOOKS.find(b => b.id === m[1])) openBook(m[1], +(m[2] || 0));
}
fromHash();
window.AUDACIA = { openBook, goTo, next, prev, get state() { return { id: cur && cur.id, f, n, mode, page: cur && currentPage() }; } };
window.CASA = window.AUDACIA;
})();
