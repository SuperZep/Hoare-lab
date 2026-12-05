/* ================= Animated trace player for loops and recursion =================
   tpHTML(id, spec) → HTML. spec = { code: 'source' | [lines], frames: [...], title?: {de,en} }
   frame = { l: line index (0-based) or null, v: { name: value }, st: ['f(5)', …] call stack (bottom first),
             n: {de,en} note, viz: html (optional, language-neutral) }
   The player diffs v between frames and highlights changed variables. */
const TPS = {};
const TPT = {
  de: { play: 'Abspielen', pause: 'Pause', again: 'Nochmal', back: 'Schritt zurück', fwd: 'Schritt vor', first: 'Zum Anfang', step: 'Schritt {i} von {n}', speed: 'Tempo', slow: 'langsam', mid: 'mittel', fast: 'schnell',
        vars: 'Variablen', stack: 'Aufrufe (oben = aktiv)', stackH: 'Aufrufe (rechts = aktiv)', none: '—', title: 'Ablauf animiert' },
  en: { play: 'Play', pause: 'Pause', again: 'Again', back: 'Step back', fwd: 'Step forward', first: 'To the start', step: 'Step {i} of {n}', speed: 'Speed', slow: 'slow', mid: 'medium', fast: 'fast',
        vars: 'Variables', stack: 'Calls (top = active)', stackH: 'Calls (right = active)', none: '—', title: 'Animated run' }
};
const tpt = (k, rep) => { let s = TPT[lang][k] ?? TPT.de[k] ?? k; if (rep) for (const r in rep) s = s.split('{' + r + '}').join(rep[r]); return s; };
const TP_SPEED = { slow: 1500, mid: 850, fast: 320 };
let TP_PREF = 'mid';
try { TP_PREF = localStorage.getItem('hoarelab-tpspeed') || 'mid'; } catch (e) {}
const tpTx = m => m == null ? '' : typeof m === 'string' ? m : (m[lang] ?? m.de);

function tpHTML(id, spec) {
  let S = TPS[id];
  if (!S) S = TPS[id] = { spec, i: 0, playing: false, timer: null };
  else if (S.spec !== spec) { if (S.spec.frames.length !== spec.frames.length) { tpStop(S); S.i = 0; } S.spec = spec; }
  S.lines = Array.isArray(spec.code) ? spec.code : String(spec.code || '').split('\n');
  if (S.i >= spec.frames.length) S.i = spec.frames.length - 1;
  return `<div class="tp" data-tp="${esc(id)}">${tpInner(S)}</div>`;
}
function tpInner(S) {
  const F = S.spec.frames, f = F[S.i] || {}, prev = F[S.i - 1] || null, n = F.length;
  const cur = f.l == null ? [] : [].concat(f.l);
  const code = S.lines.length && S.lines.join('').trim() ? `<pre class="code tp-code">${S.lines.map((ln, k) => `<span class="tp-ln${cur.includes(k) ? ' cur' : ''}"><i aria-hidden="true">${cur.includes(k) ? '▶' : ''}</i>${esc(ln) || ' '}</span>`).join('')}</pre>` : '';
  const vs = f.v || {}, names = Object.keys(vs);
  const changed = k => !prev || !prev.v || JSON.stringify(prev.v[k]) !== JSON.stringify(vs[k]);
  const fmt = x => Array.isArray(x) ? `{${x.join(', ')}}` : x === null ? 'null' : typeof x === 'boolean' ? String(x) : String(x);
  const vars = names.length ? `<div class="tp-box"><b>${esc(tpt('vars'))}</b><dl class="tp-vars">${names.map(k => `<div class="${changed(k) && S.i > 0 ? 'ch' : ''}"><dt class="mono">${esc(k)}</dt><dd class="mono">${esc(fmt(vs[k]))}</dd></div>`).join('')}</dl></div>` : '';
  const st = f.st && f.st.length ? `<div class="tp-box"><b><span class="tp-st-v">${esc(tpt('stack'))}</span><span class="tp-st-h">${esc(tpt('stackH'))}</span></b><ol class="tp-stack" reversed>${f.st.slice().reverse().map((x, k) => `<li class="${k === 0 ? 'top' : ''} mono">${esc(x)}</li>`).join('')}</ol></div>` : '';
  const side = vars || st ? `<div class="tp-side">${vars}${st}</div>` : '';
  const playLab = S.playing ? '⏸ ' + tpt('pause') : S.i >= n - 1 ? '↻ ' + tpt('again') : '▶ ' + tpt('play');
  return `<div class="tp-bar"><button type="button" class="btn primary tp-play" data-tpa="play" aria-pressed="${S.playing}">${esc(playLab)}</button>
      <button type="button" class="btn ghost" data-tpa="first" ${S.i === 0 ? 'disabled' : ''} aria-label="${esc(tpt('first'))}" title="${esc(tpt('first'))}">⏮</button>
      <button type="button" class="btn ghost" data-tpa="prev" ${S.i === 0 ? 'disabled' : ''} aria-label="${esc(tpt('back'))}" title="${esc(tpt('back'))}">‹</button>
      <button type="button" class="btn ghost" data-tpa="next" ${S.i >= n - 1 ? 'disabled' : ''} aria-label="${esc(tpt('fwd'))}" title="${esc(tpt('fwd'))}">›</button>
      <label class="tp-speed"><span class="small muted">${esc(tpt('speed'))}</span><select data-tpspeed>${['slow', 'mid', 'fast'].map(k => `<option value="${k}" ${TP_PREF === k ? 'selected' : ''}>${esc(tpt(k))}</option>`).join('')}</select></label>
      <span class="small muted tp-count">${esc(tpt('step', { i: S.i + 1, n }))}</span></div>
    <div class="tp-prog" aria-hidden="true"><span style="width:${n > 1 ? (100 * S.i / (n - 1)).toFixed(1) : 100}%"></span></div>
    <div class="tp-main ${code ? '' : 'nocode'}">${code}${side}</div>
    ${f.viz ? `<div class="tp-viz">${typeof f.viz === 'function' ? f.viz() : f.viz}</div>` : ''}
    <div class="fb info tp-note" aria-live="polite">${esc(tpTx(f.n)) || '&nbsp;'}</div>`;
}
function tpRender(S, focusSel) {
  const box = document.querySelector(`.tp[data-tp="${CSS.escape(Object.keys(TPS).find(k => TPS[k] === S))}"]`);
  if (!box) { tpStop(S); return; }
  box.innerHTML = tpInner(S);
  if (S.spec.onFrame) S.spec.onFrame(S);
  if (focusSel) box.querySelector(focusSel)?.focus({ preventScroll: true });
}
function tpStop(S) { if (S.timer) clearInterval(S.timer); S.timer = null; S.playing = false; }
function tpPlay(S) {
  tpStop(S);
  if (S.i >= S.spec.frames.length - 1) S.i = 0;
  S.playing = true;
  S.timer = setInterval(() => {
    const id = Object.keys(TPS).find(k => TPS[k] === S), box = id && document.querySelector(`.tp[data-tp="${CSS.escape(id)}"]`);
    if (!box || !box.offsetParent) { tpStop(S); if (box) tpRender(S); return; }
    if (S.i >= S.spec.frames.length - 1) { tpStop(S); tpRender(S, '[data-tpa="play"]'); return; }
    S.i++; tpRender(S);
  }, TP_SPEED[TP_PREF] || 850);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-tpa]'); if (!b) return;
  const box = b.closest('.tp'), S = box && TPS[box.dataset.tp]; if (!S) return;
  const a = b.dataset.tpa, n = S.spec.frames.length;
  if (a === 'play') { if (S.playing) tpStop(S); else tpPlay(S); tpRender(S, '[data-tpa="play"]'); return; }
  tpStop(S);
  S.i = a === 'next' ? Math.min(n - 1, S.i + 1) : a === 'prev' ? Math.max(0, S.i - 1) : 0;
  tpRender(S, `[data-tpa="${a}"]:not([disabled])`);
});
document.addEventListener('change', e => {
  const s = e.target.closest('[data-tpspeed]'); if (!s) return;
  TP_PREF = s.value; try { localStorage.setItem('hoarelab-tpspeed', TP_PREF); } catch (er) {}
  document.querySelectorAll('[data-tpspeed]').forEach(x => { x.value = TP_PREF; });
  const box = s.closest('.tp'), S = box && TPS[box.dataset.tp]; if (S && S.playing) tpPlay(S);
});
/* small visual helpers for frames */
function tpArr(a, hl, labels) { // hl: {index: 'cur'|'ok'|'bad'|'vis'}, labels: {index: 'i'}
  return `<div class="tp-arr">${a.map((x, k) => `<span class="${(hl && hl[k]) || ''}"><b>${esc(x)}</b><i>${k}</i>${labels && labels[k] ? `<em>${esc(labels[k])}</em>` : ''}</span>`).join('')}</div>`;
}
function tpLine(lo, hi, u, o, m, opts = {}) { // two sizes: wide for desktop, narrow for phones (readable labels)
  return tpLine1(lo, hi, u, o, m, opts, 560, 'wide') + tpLine1(lo, hi, u, o, m, opts, 330, 'narrow');
}
function tpLine1(lo, hi, u, o, m, opts, W, cls) { // number line: whole [lo, hi], current [u, o], middle m
  const P = 16, X = x => P + (x - lo) / (hi - lo) * (W - 2 * P);
  const lab = x => { const s = String(+(+x).toPrecision(6)); return lang === 'de' ? s.replace('.', ',') : s; };
  const seg = (y, a, b, cls) => `<rect class="${cls}" x="${Math.min(X(a), X(b)).toFixed(2)}" y="${y}" width="${Math.max(1.5, Math.abs(X(b) - X(a))).toFixed(2)}" height="10" rx="3"/>`;
  // zoomed view: current interval stretched to the full width
  const Z = x => P + (x - u) / ((o - u) || 1) * (W - 2 * P);
  const mk = opts.target != null && opts.target >= lo && opts.target <= hi ? `<line class="tl-t" x1="${X(opts.target)}" x2="${X(opts.target)}" y1="14" y2="40"/>` : '';
  const zt = opts.target != null && opts.target >= u && opts.target <= o ? `<line class="tl-t" x1="${Z(opts.target)}" x2="${Z(opts.target)}" y1="72" y2="98"/>` : '';
  return `<svg class="tp-line ${cls}" viewBox="0 0 ${W} 118" role="img" aria-label="[${lab(u)}, ${lab(o)}]">
    <line class="tl-ax" x1="${P}" x2="${W - P}" y1="27" y2="27"/>${seg(22, lo, hi, 'tl-all')}${seg(22, u, o, 'tl-cur')}${m != null ? `<line class="tl-m" x1="${X(m)}" x2="${X(m)}" y1="16" y2="38"/>` : ''}${mk}
    <text class="tl-tx" x="${P}" y="12">${lab(lo)}</text><text class="tl-tx" x="${W - P}" y="12" text-anchor="end">${lab(hi)}</text>
    <line class="tl-zoom" x1="${X(u)}" y1="34" x2="${P}" y2="78"/><line class="tl-zoom" x1="${X(o)}" y1="34" x2="${W - P}" y2="78"/>
    ${seg(80, u, o, 'tl-cur').replace(/x="[^"]*"/, `x="${P}"`).replace(/width="[^"]*"/, `width="${W - 2 * P}"`)}${m != null ? `<line class="tl-m" x1="${Z(m)}" x2="${Z(m)}" y1="72" y2="98"/><text class="tl-tx m" x="${Z(m)}" y="112" text-anchor="middle">m = ${lab(m)}</text>` : ''}${zt}
    <text class="tl-tx" x="${P}" y="70">${lab(u)}</text><text class="tl-tx" x="${W - P}" y="70" text-anchor="end">${lab(o)}</text>
  </svg>`;
}

/* ---------- frames for Klausur-Training tasks ---------- */
const TPN = (de, en) => ({ de, en });
function tpFib(n0 = 5) { // j5: call tree of f(n) = f(n-1) + f(n-2)
  const code = ['static int f(int n) {', '    if (n <= 1) return n;', '    return f(n - 1) + f(n - 2);', '}'];
  let id = 0, calls = 0; const F = [], root = { k: `f(${n0})`, id: id++, n: n0 }, st = [];
  const lab = {}, state = {}; // id -> 'cur' | 'path' | 'new'
  const snapT = () => { const cp = x => x ? { k: x.k, id: x.id, l: cp(x.l), r: cp(x.r) } : null; return cp(root); };
  const frame = (node, l, note) => { const t = snapT(), hl = { ...state }, lb = { ...lab }; F.push({ l, v: { n: node.n, [lang === 'de' ? 'Aufrufe' : 'calls']: calls }, st: st.map(x => `f(${x.n})`), n: note, viz: () => tSVG(t, { cls: x => hl[x.id] || '', lab: x => lb[x.id], dx: 50 }) }); };
  const go = node => {
    calls++; st.push(node); state[node.id] = 'cur';
    if (node.n <= 1) { frame(node, 1, TPN(`f(${node.n}): Basisfall, Ergebnis ${node.n}. Das war Aufruf Nr. ${calls}.`, `f(${node.n}): base case, result ${node.n}. That was call no. ${calls}.`)); lab[node.id] = String(node.n); state[node.id] = 'new'; st.pop(); return node.n; }
    frame(node, 2, TPN(`f(${node.n}) braucht f(${node.n - 1}) und f(${node.n - 2}). Erst links: f(${node.n - 1}).`, `f(${node.n}) needs f(${node.n - 1}) and f(${node.n - 2}). Left first: f(${node.n - 1}).`));
    state[node.id] = 'path';
    node.l = { k: `f(${node.n - 1})`, id: id++, n: node.n - 1 }; const a = go(node.l);
    state[node.id] = 'cur'; frame(node, 2, TPN(`Zurück in f(${node.n}): f(${node.n - 1}) = ${a}. Jetzt rechts: f(${node.n - 2}).`, `Back in f(${node.n}): f(${node.n - 1}) = ${a}. Now right: f(${node.n - 2}).`)); state[node.id] = 'path';
    node.r = { k: `f(${node.n - 2})`, id: id++, n: node.n - 2 }; const b = go(node.r);
    lab[node.id] = String(a + b); state[node.id] = 'cur'; frame(node, 2, TPN(`f(${node.n}) = ${a} + ${b} = ${a + b}.`, `f(${node.n}) = ${a} + ${b} = ${a + b}.`)); state[node.id] = 'new'; st.pop(); return a + b;
  };
  const res = go(root);
  F.push({ l: null, v: { [lang === 'de' ? 'Aufrufe' : 'calls']: calls }, st: [], n: TPN(`Fertig: f(${n0}) = ${res}, insgesamt ${calls} Aufrufe. Viele Teilergebnisse werden mehrfach berechnet (z. B. f(2)) – deshalb wächst die Zahl der Aufrufe so schnell.`, `Done: f(${n0}) = ${res}, ${calls} calls in total. Many partial results are computed several times (e.g. f(2)) – that is why the number of calls grows so fast.`), viz: (() => { const t = snapT(), lb = { ...lab }; return () => tSVG(t, { cls: () => 'new', lab: x => lb[x.id], dx: 50 }); })() });
  return { code, frames: F };
}
function tpListRec() { // j6: g over 3 → 4 → 7 → 10
  const code = ['static int g(Element e) {', '    if (e == null) return 0;', '    if (e.wert % 2 == 0) return e.wert + g(e.next);', '    return g(e.next);', '}'];
  const L = [3, 4, 7, 10], F = [], st = [];
  const viz = (cur, done) => `<div class="tp-list">${L.map((x, k) => `<span class="${k === cur ? 'cur' : done && done.includes(k) ? 'ok' : k < cur ? 'vis' : ''}"><b>${x}</b></span><i aria-hidden="true">→</i>`).join('')}<span class="nil ${cur === L.length ? 'cur' : ''}">null</span></div>`;
  for (let k = 0; k <= L.length; k++) {
    st.push(k < L.length ? `g(${L[k]})` : 'g(null)');
    if (k === L.length) { F.push({ l: 1, v: { e: 'null' }, st: st.slice(), viz: viz(k), n: TPN('e == null: Ende der Liste, Ergebnis 0. Jetzt laufen die Ergebnisse zurück.', 'e == null: end of the list, result 0. Now the results travel back.') }); break; }
    const even = L[k] % 2 === 0;
    F.push({ l: even ? 2 : 3, v: { 'e.wert': L[k] }, st: st.slice(), viz: viz(k), n: even ? TPN(`${L[k]} ist gerade: ${L[k]} + g(nächstes). Der Aufruf wartet auf das Ergebnis.`, `${L[k]} is even: ${L[k]} + g(next). The call waits for the result.`) : TPN(`${L[k]} ist ungerade: nur g(nächstes), ${L[k]} zählt nicht.`, `${L[k]} is odd: just g(next), ${L[k]} does not count.`) });
  }
  let val = 0; const done = [];
  for (let k = L.length - 1; k >= 0; k--) { st.pop(); const even = L[k] % 2 === 0, o = val; if (even) { val += L[k]; done.push(k); }
    st[st.length - 1] = `g(${L[k]})`; F.push({ l: even ? 2 : 3, v: { 'e.wert': L[k], [lang === 'de' ? 'Ergebnis' : 'result']: val }, st: st.slice(), viz: viz(k, done), n: even ? TPN(`Zurück bei ${L[k]}: ${L[k]} + ${o} = ${val}.`, `Back at ${L[k]}: ${L[k]} + ${o} = ${val}.`) : TPN(`Zurück bei ${L[k]}: das Ergebnis ${val} wird nur weitergereicht.`, `Back at ${L[k]}: the result ${val} is just passed on.`) }); }
  st.pop(); F.push({ l: null, v: { [lang === 'de' ? 'Ausgabe' : 'output']: val }, st: [], viz: viz(-1, done), n: TPN(`println gibt ${val} aus.`, `println prints ${val}.`) });
  return { code, frames: F };
}
function tpPal() { // j8: istPalindrom on a palindrome and a non-palindrome
  const code = ['static boolean istPalindrom(int[] a) {', '    for (int i = 0; i < a.length / 2; i++) {', '        if (a[i] != a[a.length - 1 - i]) {', '            return false;', '        }', '    }', '    return true;', '}'];
  const F = [];
  for (const a of [[3, 1, 4, 1, 3], [2, 5, 8, 6, 2]]) {
    const h = Math.floor(a.length / 2);
    F.push({ l: 0, v: { a, 'a.length / 2': h }, st: [`istPalindrom({${a.join(', ')}})`], viz: tpArr(a), n: TPN(`Neuer Aufruf mit {${a.join(', ')}}. Die Schleife läuft nur bis zur Mitte: i < ${h}.`, `New call with {${a.join(', ')}}. The loop only runs to the middle: i < ${h}.`) });
    let res = true;
    for (let i = 0; i < h; i++) {
      const j = a.length - 1 - i, eq = a[i] === a[j];
      F.push({ l: [1, 2], v: { i, 'a.length - 1 - i': j }, st: [`istPalindrom(…)`], viz: tpArr(a, { [i]: eq ? 'ok' : 'bad', [j]: eq ? 'ok' : 'bad' }, { [i]: 'i', [j]: 'n−1−i' }), n: eq ? TPN(`a[${i}] = ${a[i]} und a[${j}] = ${a[j]} sind gleich: weiter.`, `a[${i}] = ${a[i]} and a[${j}] = ${a[j]} are equal: continue.`) : TPN(`a[${i}] = ${a[i]} ≠ a[${j}] = ${a[j]}: sofort return false, der Rest wird nicht mehr angesehen.`, `a[${i}] = ${a[i]} ≠ a[${j}] = ${a[j]}: return false at once, the rest is not looked at.`) });
      if (!eq) { res = false; F.push({ l: 3, v: { i, [lang === 'de' ? 'Ergebnis' : 'result']: false }, st: [], viz: tpArr(a, { [i]: 'bad', [j]: 'bad' }), n: TPN('Ergebnis: false.', 'Result: false.') }); break; }
    }
    if (res) F.push({ l: 6, v: { i: h, [lang === 'de' ? 'Ergebnis' : 'result']: true }, st: [], viz: tpArr(a, Object.fromEntries(a.map((_, k) => [k, 'ok']))), n: TPN(`i = ${h} ist nicht mehr < ${h}: alle Paare passten, return true. Das mittlere Element muss nie verglichen werden.`, `i = ${h} is no longer < ${h}: all pairs matched, return true. The middle element never has to be compared.`) });
  }
  return { code, frames: F };
}
