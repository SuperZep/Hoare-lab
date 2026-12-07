/* ================= Bäume / Trees: data structures, drawings, playgrounds ================= */
const TRT = {
  de: { empty: 'leerer Baum', prev: 'Zurück', next: 'Weiter', all: 'Ende', first: 'Anfang', step: 'Schritt {i} von {n}',
        key: 'Schlüssel', ins: 'Einfügen', find: 'Suchen', del: 'Löschen', rnd: 'Zufallsbaum', sorted: '1 bis 7 der Reihe nach', clear: 'Leeren',
        height: 'Höhe', nodes: 'Knoten', inorder: 'Inorder', keyph: 'z. B. 42 oder 5, 3, 8', badkey: 'Bitte ganze Zahlen zwischen 0 und 999 eingeben.', full: 'Der Baum ist voll (höchstens 31 Knoten).',
        h_ins: 'Einfügen', h_max: 'Maximum entfernen', h_build: 'Aus Liste aufbauen', h_rnd: 'Zufallszahlen', h_arr: 'Als Array', h_idx: 'Index', h_emptyheap: 'Der Heap ist leer.',
        order: 'Reihenfolge', o_pre: 'Preorder', o_in: 'Inorder', o_post: 'Postorder', o_level: 'Level-Order', out: 'Ausgabe', tree: 'Baum', t_ex: 'Beispiel', t_expr: 'Rechenausdruck', t_rnd: 'Zufällig',
        w_click: 'Tippe auf einen Knoten.', w_root: 'Wurzel', w_leaf: 'Blatt', w_inner: 'innerer Knoten', w_depth: 'Tiefe', w_height: 'Höhe des Teilbaums', w_parent: 'Elternknoten', w_kids: 'Kinder', w_none: 'keine', w_sub: 'Der hervorgehobene Teil ist der Teilbaum mit Wurzel {k}.',
        calc_n: 'Einträge', calc_list: 'Liste durchgehen', calc_tree: 'Ausgeglichener Suchbaum', calc_up: 'bis zu {n} Vergleiche', calc_note: 'Jeder Vergleich halbiert im Suchbaum den Rest – wie beim Zahlenraten mit „größer“ und „kleiner“.',
        bf: 'Zahl am Knoten = Balance (Höhe rechts − Höhe links)' },
  en: { empty: 'empty tree', prev: 'Back', next: 'Next', all: 'End', first: 'Start', step: 'Step {i} of {n}',
        key: 'Key', ins: 'Insert', find: 'Search', del: 'Delete', rnd: 'Random tree', sorted: '1 to 7 in order', clear: 'Clear',
        height: 'Height', nodes: 'Nodes', inorder: 'In-order', keyph: 'e.g. 42 or 5, 3, 8', badkey: 'Please enter whole numbers between 0 and 999.', full: 'The tree is full (at most 31 nodes).',
        h_ins: 'Insert', h_max: 'Remove maximum', h_build: 'Build from list', h_rnd: 'Random numbers', h_arr: 'As an array', h_idx: 'Index', h_emptyheap: 'The heap is empty.',
        order: 'Order', o_pre: 'Pre-order', o_in: 'In-order', o_post: 'Post-order', o_level: 'Level order', out: 'Output', tree: 'Tree', t_ex: 'Example', t_expr: 'Arithmetic expression', t_rnd: 'Random',
        w_click: 'Tap a node.', w_root: 'root', w_leaf: 'leaf', w_inner: 'inner node', w_depth: 'Depth', w_height: 'Height of the subtree', w_parent: 'Parent', w_kids: 'Children', w_none: 'none', w_sub: 'The highlighted part is the subtree rooted at {k}.',
        calc_n: 'Entries', calc_list: 'Going through a list', calc_tree: 'Balanced search tree', calc_up: 'up to {n} comparisons', calc_note: 'In a search tree every comparison halves what is left – like a guessing game with “higher” and “lower”.',
        bf: 'Number at a node = balance (height right − height left)' }
};
const trt = (k, rep) => { let s = TRT[lang][k] ?? TRT.de[k] ?? k; if (rep) for (const r in rep) s = s.split('{' + r + '}').join(rep[r]); return s; };
const M = (de, en) => ({ de, en });
const tx = m => m == null ? '' : typeof m === 'string' ? m : (m[lang] ?? m.de);

/* ---------- random numbers (seeded) ---------- */
function tRng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const rInt = (R, a, b) => a + Math.floor(R() * (b - a + 1));
const rPick = (R, arr) => arr[Math.floor(R() * arr.length)];
function rShuf(R, arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function rDistinct(R, n, lo, hi) { const s = new Set(); while (s.size < n) s.add(rInt(R, lo, hi)); return rShuf(R, [...s]); }
const newSeed = () => (Math.random() * 2 ** 31) >>> 0;

/* ---------- binary trees ---------- */
const tN = (k, l = null, r = null) => ({ k, l, r });
function tClone(n) { return n ? { ...n, l: tClone(n.l), r: tClone(n.r) } : null; }
function tH(n) { return n ? 1 + Math.max(tH(n.l), tH(n.r)) : -1; }
function tSize(n) { return n ? 1 + tSize(n.l) + tSize(n.r) : 0; }
function tPre(n, o = []) { if (n) { o.push(n); tPre(n.l, o); tPre(n.r, o); } return o; }
function tIn(n, o = []) { if (n) { tIn(n.l, o); o.push(n); tIn(n.r, o); } return o; }
function tPost(n, o = []) { if (n) { tPost(n.l, o); tPost(n.r, o); o.push(n); } return o; }
function tLevel(n) { const o = [], q = n ? [n] : []; while (q.length) { const x = q.shift(); o.push(x); if (x.l) q.push(x.l); if (x.r) q.push(x.r); } return o; }
const tKeys = arr => arr.map(n => n.k);
const tId = n => n.id ?? n.k;
function tParent(root, node) { for (const n of tPre(root)) if (n.l === node || n.r === node) return n; return null; }
function tDepth(root, node) { let d = 0, p = node; while ((p = tParent(root, p))) d++; return d; }
function tReplace(root, old, neu) { if (root === old) return neu; const p = tParent(root, old); if (p.l === old) p.l = neu; else p.r = neu; return root; }
const tBal = n => tH(n.r) - tH(n.l);
function tMirror(n) { return n ? { ...n, l: tMirror(n.r), r: tMirror(n.l) } : null; }
function tFindK(root, k) { return tPre(root).find(n => n.k === k) || null; }
/* plain BST insert (mutates, returns root) */
function bstAdd(root, k) { if (!root) return tN(k); let c = root; for (;;) { if (k === c.k) return root; const d = k < c.k ? 'l' : 'r'; if (!c[d]) { c[d] = tN(k); return root; } c = c[d]; } }
const bstBuild = keys => keys.reduce((t, k) => bstAdd(t, k), null);
/* random binary tree shape with labels */
function tRandShape(R, labels) { const order = rShuf(R, labels.map((_, i) => i)); const t = bstBuild(order); const lab = rShuf(R, labels); tPre(t).forEach(n => { n.k = lab[n.k]; }); return t; }
const LETTERS = 'ABCDEFGHIJKLMNOP'.split('');

/* ---------- SVG drawing ---------- */
function tSVG(root, o = {}) {
  if (!root) return `<div class="tv-wrap tv-empty"><span class="small muted">(${esc(trt('empty'))})</span></div>`;
  const nil = !!o.nil, dx = o.dx || (nil ? 32 : 46), dy = o.dy || 62, R = o.r || 17, labBelow = o.labPos === 'below';
  const pos = new Map(), nils = []; let i = 0, maxD = 0;
  const walk = (n, d) => {
    maxD = Math.max(maxD, d);
    if (n.l) walk(n.l, d + 1); else if (nil) nils.push({ p: n, x: i++, d: d + 1, side: 'l' });
    pos.set(n, { x: i++, d });
    if (n.r) walk(n.r, d + 1); else if (nil) nils.push({ p: n, x: i++, d: d + 1, side: 'r' });
  };
  walk(root, 0);
  if (nil) maxD++;
  const padX = labBelow ? 40 : 26, padT = o.lab && !labBelow ? 30 : 24, padB = labBelow ? 34 : 22;
  const W = Math.max(1, i - 1) * dx + 2 * padX, H = maxD * dy + padT + padB;
  const X = x => padX + x * dx, Y = d => padT + d * dy;
  const cls = o.cls || (() => ''), lab = o.lab || null;
  let edges = '', nodes = '';
  for (const [n, p] of pos) {
    for (const c of [n.l, n.r]) if (c) { const q = pos.get(c); edges += `<line class="te ${o.ecls ? o.ecls(n, c) : ''}" x1="${X(p.x)}" y1="${Y(p.d)}" x2="${X(q.x)}" y2="${Y(q.d)}"/>`; }
  }
  for (const nl of nils) { const p = pos.get(nl.p); edges += `<line class="te nil" x1="${X(p.x)}" y1="${Y(p.d)}" x2="${X(nl.x)}" y2="${Y(nl.d) - 6}"/>`; nodes += `<rect class="tnil ${o.nilCls ? o.nilCls(nl.p, nl.side) || '' : ''}" x="${X(nl.x) - 6}" y="${Y(nl.d) - 6}" width="12" height="12" rx="2"/>`; }
  for (const [n, p] of pos) {
    const id = tId(n), c = cls(n) || '', txt = String(o.text ? o.text(n) : n.k), L = lab ? lab(n) : null;
    const fs = txt.length > 2 ? ' style="font-size:12px"' : '';
    const click = o.click ? ` data-tk="${esc(id)}" tabindex="0" role="button" aria-label="${esc(txt)}"` : '';
    nodes += `<g class="tn ${c}" transform="translate(${X(p.x)},${Y(p.d)})"${click}><circle r="${R}"/><text dy=".35em"${fs}>${esc(txt)}</text>${L != null && L !== '' ? (labBelow ? `<text class="tlab" y="${R + 15}">${esc(L)}</text>` : `<text class="tlab" x="${R - 2}" y="${-R - 4}" text-anchor="start">${esc(L)}</text>`) : ''}</g>`;
  }
  const aria = o.aria || (lang === 'de' ? 'Baum, Preorder: ' : 'Tree, pre-order: ') + tKeys(tPre(root)).join(' ');
  return `<div class="tv-wrap"><svg class="tv" viewBox="0 0 ${W} ${H}" style="max-width:${W}px" role="img" aria-label="${esc(aria)}">${edges}${nodes}</svg></div>`;
}
const hlFn = hl => n => (hl && (hl[tId(n)] || '')) || '';
function arrHTML(a, hl) {
  if (!a) return '';
  return `<div class="harr" role="list">${a.map((v, i) => `<span class="hc ${(hl && hl[i]) || ''}" role="listitem"><b>${esc(v)}</b><i>${i}</i></span>`).join('')}</div>`;
}
function heapTree(a, i = 0) { return i < a.length ? { k: a[i], id: i, l: heapTree(a, 2 * i + 1), r: heapTree(a, 2 * i + 2) } : null; }

/* ---------- generic step viewer ---------- */
const TSTEP = {};
function stepView(scope, steps, opt = {}) {
  const S = TSTEP[scope] && TSTEP[scope].steps === steps ? TSTEP[scope] : (TSTEP[scope] = { steps, i: opt.start === 'end' ? steps.length - 1 : 0, opt });
  S.opt = opt;
  if (S.i >= steps.length) S.i = steps.length - 1;
  return `<div class="tst" data-scope="${esc(scope)}">${stepInner(S)}</div>`;
}
function stepInner(S) {
  const st = S.steps[S.i] || {}, n = S.steps.length, o = S.opt || {};
  const bar = n > 1 ? `<div class="tst-bar"><button type="button" class="btn primary" data-sa="play" aria-pressed="${!!S.timer}">${S.timer ? '⏸ ' + (lang === 'de' ? 'Pause' : 'Pause') : S.i >= n - 1 ? '↻ ' + (lang === 'de' ? 'Nochmal' : 'Again') : '▶ ' + (lang === 'de' ? 'Abspielen' : 'Play')}</button><button type="button" class="btn ghost" data-sa="first" ${S.i === 0 ? 'disabled' : ''}>⏮ ${esc(trt('first'))}</button><button type="button" class="btn" data-sa="prev" ${S.i === 0 ? 'disabled' : ''}>← ${esc(trt('prev'))}</button><button type="button" class="btn" data-sa="next" ${S.i >= n - 1 ? 'disabled' : ''}>${esc(trt('next'))} →</button><button type="button" class="btn ghost" data-sa="last" ${S.i >= n - 1 ? 'disabled' : ''}>${esc(trt('all'))} ⏭</button><span class="small muted">${esc(trt('step', { i: S.i + 1, n }))}</span></div>` : '';
  const labF = st.lab ? (n2 => st.lab[tId(n2)]) : null;
  return `${bar}${st.msg ? `<div class="fb info tst-x" aria-live="polite">${st.html ? tx(st.msg) : esc(tx(st.msg))}</div>` : ''}${st.svg || ''}${st.out ? `<p class="tst-out"><b>${esc(tx(st.outLab) || trt('out'))}:</b> <span class="mono">${esc(st.out)}</span></p>` : ''}${st.arr ? arrHTML(st.arr, st.ahl) : ''}${st.t !== undefined ? tSVG(st.t, { cls: st.rb ? (n2 => hlFn(st.hl)(n2) + (n2.c === 'r' ? ' rb-r' : ' rb-b')) : hlFn(st.hl), lab: labF, labPos: st.labPos || o.labPos, nil: st.nil, dx: st.dx || o.dx }) : ''}${st.note ? `<p class="small muted">${esc(tx(st.note))}</p>` : ''}`;
}
function stepClick(e) {
  const b = e.target.closest('[data-sa]'); if (!b) return false;
  const box = b.closest('.tst'), S = TSTEP[box.dataset.scope]; if (!S) return true;
  const a = b.dataset.sa, n = S.steps.length;
  if (a === 'play') {
    if (S.timer) { clearInterval(S.timer); S.timer = null; }
    else { if (S.i >= n - 1) S.i = 0; const scope = box.dataset.scope;
      S.timer = setInterval(() => { const bx = document.querySelector(`.tst[data-scope="${CSS.escape(scope)}"]`); if (!bx || !bx.offsetParent || S.i >= S.steps.length - 1 || TSTEP[scope] !== S) { clearInterval(S.timer); S.timer = null; if (bx) bx.innerHTML = stepInner(S); return; } S.i++; bx.innerHTML = stepInner(S); }, (TP_SPEED[TP_PREF] || 850) * 1.4); }
    box.innerHTML = stepInner(S); box.querySelector('[data-sa="play"]')?.focus({ preventScroll: true }); return true;
  }
  if (S.timer) { clearInterval(S.timer); S.timer = null; }
  S.i = a === 'next' ? Math.min(n - 1, S.i + 1) : a === 'prev' ? Math.max(0, S.i - 1) : a === 'first' ? 0 : n - 1;
  box.innerHTML = stepInner(S);
  const f = box.querySelector(`[data-sa="${a}"]`); (f && !f.disabled ? f : box.querySelector('[data-sa="next"]:not([disabled]), [data-sa="prev"]:not([disabled])'))?.focus({ preventScroll: true });
  return true;
}
const snap = (t, hl, msg, extra) => ({ t: tClone(t), hl: hl || {}, msg, ...(extra || {}) });
function bfLab(t) { const o = {}; tPre(t).forEach(n => { const b = tBal(n); o[tId(n)] = b > 0 ? '+' + b : String(b); }); return o; }
const pathHL = (path, extra) => Object.assign(Object.fromEntries(path.map(k => [k, 'path'])), extra || {});

/* ---------- BST operations with explanation steps ---------- */
function bstInsertSteps(root, k, avl, compact) {
  let t = tClone(root); const steps = [], path = [], cmp = [];
  const S = (hl, m) => { const s = snap(t, hl, m); if (avl) s.lab = bfLab(t); steps.push(s); };
  if (!t) { t = tN(k); S({ [k]: 'new' }, M(`Der Baum ist leer: ${k} wird die Wurzel.`, `The tree is empty: ${k} becomes the root.`)); return { root: t, steps, path }; }
  let c = t;
  for (;;) {
    path.push(c.k);
    if (k === c.k) { S(pathHL(path, { [k]: 'cur' }), M(`${k} steht schon im Baum. Ein Suchbaum speichert jeden Schlüssel nur einmal, es ändert sich nichts.`, `${k} is already in the tree. A search tree stores each key only once; nothing changes.`)); return { root: t, steps, path, dup: true }; }
    const d = k < c.k ? 'l' : 'r';
    cmp.push(`${k} ${d === 'l' ? '<' : '>'} ${c.k}`);
    if (!compact) S(pathHL(path, { [c.k]: 'cur' }), d === 'l' ? M(`Vergleich mit ${c.k}: ${k} < ${c.k}, also nach links.`, `Compare with ${c.k}: ${k} < ${c.k}, so go left.`) : M(`Vergleich mit ${c.k}: ${k} > ${c.k}, also nach rechts.`, `Compare with ${c.k}: ${k} > ${c.k}, so go right.`));
    if (!c[d]) {
      c[d] = tN(k);
      S(pathHL(path, { [k]: 'new' }), compact
        ? M(`${k} einfügen: ${cmp.join(', ')}. Der Platz ist frei, ${k} wird ${d === 'l' ? 'linkes' : 'rechtes'} Kind von ${c.k}.`, `Insert ${k}: ${cmp.join(', ')}. The spot is free, ${k} becomes the ${d === 'l' ? 'left' : 'right'} child of ${c.k}.`)
        : M(`Hier ist ${d === 'l' ? 'links' : 'rechts'} frei: ${k} wird ${d === 'l' ? 'linkes' : 'rechtes'} Kind von ${c.k}. Neue Schlüssel landen immer als Blatt.`, `The ${d === 'l' ? 'left' : 'right'} spot is free: ${k} becomes the ${d === 'l' ? 'left' : 'right'} child of ${c.k}. New keys always end up as leaves.`));
      return { root: t, steps, path };
    }
    c = c[d];
  }
}
function bstSearchSteps(root, k) {
  const steps = [], path = []; let c = root, n = 0;
  if (!c) return [snap(null, {}, M('Der Baum ist leer, es gibt nichts zu finden.', 'The tree is empty; there is nothing to find.'))];
  while (c) {
    n++; path.push(c.k);
    if (k === c.k) { steps.push(snap(root, pathHL(path, { [k]: 'new' }), M(`Gefunden nach ${n} Vergleich${n > 1 ? 'en' : ''}.`, `Found after ${n} comparison${n > 1 ? 's' : ''}.`))); return steps; }
    const d = k < c.k ? 'l' : 'r';
    steps.push(snap(root, pathHL(path, { [c.k]: 'cur' }), d === 'l' ? M(`${k} < ${c.k}: Wenn ${k} im Baum ist, dann links. Rechts müssen wir gar nicht suchen.`, `${k} < ${c.k}: if ${k} is in the tree, it is on the left. We do not need to look on the right at all.`) : M(`${k} > ${c.k}: Wenn ${k} im Baum ist, dann rechts.`, `${k} > ${c.k}: if ${k} is in the tree, it is on the right.`)));
    c = c[d];
  }
  steps.push(snap(root, pathHL(path), M(`Hier geht es nicht weiter (null). ${k} ist nicht im Baum. Wir haben ${n} Vergleich${n > 1 ? 'e' : ''} gebraucht.`, `There is nowhere left to go (null). ${k} is not in the tree. We needed ${n} comparison${n > 1 ? 's' : ''}.`)));
  return steps;
}
/* delete; pred=true uses the in-order predecessor instead of the successor */
function bstDeleteSteps(root, k, avl, pred) {
  let t = tClone(root); const steps = [], path = [];
  const S = (hl, m) => { const s = snap(t, hl, m); if (avl) s.lab = bfLab(t); steps.push(s); };
  let c = t;
  while (c && c.k !== k) { path.push(c.k); c = k < c.k ? c.l : c.r; }
  if (!c) { S(pathHL(path), M(`${k} ist nicht im Baum, es gibt nichts zu löschen.`, `${k} is not in the tree; there is nothing to delete.`)); return { root: t, steps }; }
  path.push(k);
  if (!c.l && !c.r) {
    S(pathHL(path, { [k]: 'bad' }), M(`${k} ist ein Blatt (keine Kinder). Fall 1: einfach entfernen.`, `${k} is a leaf (no children). Case 1: simply remove it.`));
    t = tReplace(t, c, null);
    S({}, M(`${k} ist gelöscht.`, `${k} is deleted.`));
  } else if (!c.l || !c.r) {
    const ch = c.l || c.r;
    S(pathHL(path, { [k]: 'bad', [ch.k]: 'cur' }), M(`${k} hat genau ein Kind (${ch.k}). Fall 2: Das Kind rückt mit seinem ganzen Teilbaum an die Stelle von ${k}.`, `${k} has exactly one child (${ch.k}). Case 2: the child moves up, with its whole subtree, into the place of ${k}.`));
    t = tReplace(t, c, ch);
    S({ [ch.k]: 'new' }, M(`${k} ist gelöscht, ${ch.k} steht jetzt an seiner Stelle. Die Ordnung bleibt erhalten.`, `${k} is deleted; ${ch.k} now stands in its place. The order is preserved.`));
  } else {
    let s = pred ? c.l : c.r; const sp = [s.k];
    while (pred ? s.r : s.l) { s = pred ? s.r : s.l; sp.push(s.k); }
    S(pathHL(path, { [k]: 'bad' }), M(`${k} hat zwei Kinder. Fall 3: Wir brauchen einen Ersatz, der zwischen die beiden Teilbäume passt: den ${pred ? 'größten Schlüssel im linken' : 'kleinsten Schlüssel im rechten'} Teilbaum (Inorder-${pred ? 'Vorgänger' : 'Nachfolger'}).`, `${k} has two children. Case 3: we need a replacement that fits between the two subtrees: the ${pred ? 'largest key in the left' : 'smallest key in the right'} subtree (in-order ${pred ? 'predecessor' : 'successor'}).`));
    S(Object.assign(pathHL(sp), { [k]: 'bad', [s.k]: 'cur' }), M(pred ? `Einmal nach links, dann immer nach rechts: ${sp.join(' → ')}. Ersatz ist ${s.k}.` : `Einmal nach rechts, dann immer nach links: ${sp.join(' → ')}. Ersatz ist ${s.k}.`, pred ? `Once left, then always right: ${sp.join(' → ')}. The replacement is ${s.k}.` : `Once right, then always left: ${sp.join(' → ')}. The replacement is ${s.k}.`));
    const sk = s.k, sch = pred ? s.l : s.r;
    t = tReplace(t, s, sch);
    c.k = sk;
    S({ [sk]: 'new' }, M(`${sk} übernimmt den Platz von ${k}. Am alten Platz von ${sk} ${sch ? `rückt sein Kind ${sch.k} nach` : 'bleibt nichts übrig (es war ein Blatt)'}.`, `${sk} takes the place of ${k}. At the old place of ${sk}, ${sch ? `its child ${sch.k} moves up` : 'nothing is left (it was a leaf)'}.`));
  }
  return { root: t, steps };
}
const ROTN = { R: M('Rechtsrotation', 'right rotation'), L: M('Linksrotation', 'left rotation'), LR: M('Doppelrotation links-rechts', 'left-right double rotation'), RL: M('Doppelrotation rechts-links', 'right-left double rotation') };
function rotL(x) { const y = x.r; x.r = y.l; y.l = x; return y; }
function rotR(x) { const y = x.l; x.l = y.r; y.r = x; return y; }
/* restore the AVL property, bottom-up; records the cases used */
function avlFix(t, steps, ev) {
  for (let guard = 0; guard < 40; guard++) {
    let z = null, zd = -1;
    const scan = (n, d) => { if (!n) return; scan(n.l, d + 1); scan(n.r, d + 1); if (Math.abs(tBal(n)) > 1 && d > zd) { z = n; zd = d; } };
    scan(t, 0);
    if (!z) return t;
    const b = tBal(z); let cs;
    if (b < -1) cs = tBal(z.l) <= 0 ? 'R' : 'LR'; else cs = tBal(z.r) >= 0 ? 'L' : 'RL';
    ev && ev.push(cs);
    const why = b < -1 ? M(`links ist es um ${-b} höher`, `the left side is ${-b} taller`) : M(`rechts ist es um ${b} höher`, `the right side is ${b} taller`);
    const ch = b < -1 ? z.l : z.r;
    const caseTxt = { R: M(`Das schwere Kind ${ch.k} hängt links und ist selbst links-lastig oder ausgeglichen: eine Rechtsrotation um ${z.k} genügt.`, `The heavy child ${ch.k} is on the left and is itself left-heavy or balanced: one right rotation around ${z.k} is enough.`),
      L: M(`Das schwere Kind ${ch.k} hängt rechts und ist selbst rechts-lastig oder ausgeglichen: eine Linksrotation um ${z.k} genügt.`, `The heavy child ${ch.k} is on the right and is itself right-heavy or balanced: one left rotation around ${z.k} is enough.`),
      LR: M(`Das schwere Kind ${ch.k} hängt links, ist aber rechts-lastig (Knick). Dann braucht es zwei Schritte: erst Linksrotation um ${ch.k}, dann Rechtsrotation um ${z.k}.`, `The heavy child ${ch.k} is on the left but is right-heavy (a kink). Then two steps are needed: first a left rotation around ${ch.k}, then a right rotation around ${z.k}.`),
      RL: M(`Das schwere Kind ${ch.k} hängt rechts, ist aber links-lastig (Knick). Dann braucht es zwei Schritte: erst Rechtsrotation um ${ch.k}, dann Linksrotation um ${z.k}.`, `The heavy child ${ch.k} is on the right but is left-heavy (a kink). Then two steps are needed: first a right rotation around ${ch.k}, then a left rotation around ${z.k}.`) }[cs];
    steps && steps.push({ ...snap(t, { [z.k]: 'bad', [ch.k]: 'cur' }, M(`Knoten ${z.k} hat Balance ${b > 0 ? '+' + b : b}: ${why.de}. Erlaubt sind nur −1, 0, +1. ${caseTxt.de}`, `Node ${z.k} has balance ${b > 0 ? '+' + b : b}: ${why.en}. Only −1, 0, +1 are allowed. ${caseTxt.en}`)), lab: bfLab(t) });
    if (cs === 'LR') { z.l = rotL(z.l); steps && steps.push({ ...snap(t, { [z.l.k]: 'cur' }, M(`Erster Teil: Linksrotation um ${ch.k}. Jetzt ist der Knick weg.`, `First part: left rotation around ${ch.k}. Now the kink is gone.`)), lab: bfLab(t) }); }
    if (cs === 'RL') { z.r = rotR(z.r); steps && steps.push({ ...snap(t, { [z.r.k]: 'cur' }, M(`Erster Teil: Rechtsrotation um ${ch.k}. Jetzt ist der Knick weg.`, `First part: right rotation around ${ch.k}. Now the kink is gone.`)), lab: bfLab(t) }); }
    const sub = cs === 'R' || cs === 'LR' ? rotR(z) : rotL(z);
    t = tReplace(t, z, sub);
    steps && steps.push({ ...snap(t, { [sub.k]: 'new' }, M(`${cs.length === 2 ? 'Zweiter Teil: ' : ''}${cs === 'R' || cs === 'LR' ? 'Rechtsrotation' : 'Linksrotation'} um ${z.k}: ${sub.k} steigt nach oben, ${z.k} rutscht ${cs === 'R' || cs === 'LR' ? 'nach rechts' : 'nach links'} darunter. Die Inorder-Reihenfolge bleibt gleich, aber der Baum ist wieder ausgeglichen.`, `${cs.length === 2 ? 'Second part: ' : ''}${cs === 'R' || cs === 'LR' ? 'right' : 'left'} rotation around ${z.k}: ${sub.k} moves up, ${z.k} slides down to the ${cs === 'R' || cs === 'LR' ? 'right' : 'left'}. The in-order sequence stays the same, but the tree is balanced again.`)), lab: bfLab(t) });
  }
  return t;
}
function avlInsertSteps(root, k, compact) {
  const r = bstInsertSteps(root, k, true, compact); if (r.dup) return r;
  const ev = [], n0 = r.steps.length;
  r.root = avlFix(r.root, r.steps, ev); r.ev = ev;
  if (r.steps.length === n0 && !compact) r.steps.push({ ...snap(r.root, {}, M('Alle Balancen liegen zwischen −1 und +1: Der Baum bleibt ein AVL-Baum, keine Rotation nötig.', 'All balances lie between −1 and +1: the tree is still an AVL tree, no rotation needed.')), lab: bfLab(r.root) });
  return r;
}
function avlDeleteSteps(root, k) {
  const r = bstDeleteSteps(root, k, true); const ev = [];
  r.root = avlFix(r.root, r.steps, ev); r.ev = ev; return r;
}
function avlBuild(keys, ev) { let t = null; for (const k of keys) { if (tFindK(t, k)) continue; t = bstAdd(t, k); t = avlFix(t, null, ev); } return t; }

/* ---------- heap (max-heap in an array, index from 0) ---------- */
function hSnap(a, ahl, msg) { const hl = {}; for (const i in ahl) hl[i] = ahl[i]; return { t: heapTree(a), hl, arr: a.slice(), ahl: { ...ahl }, msg }; }
function siftDown(a, i, n, steps) {
  for (;;) {
    const l = 2 * i + 1, r = 2 * i + 2; let m = i;
    if (l < n && a[l] > a[m]) m = l;
    if (r < n && a[r] > a[m]) m = r;
    if (m === i) { steps && steps.push(hSnap(a, { [i]: 'new' }, l >= n ? M(`${a[i]} hat keine Kinder mehr: Er ist an seinem Platz.`, `${a[i]} has no children left: it is in place.`) : M(`${a[i]} ist größer als ${r < n ? 'beide Kinder' : 'sein Kind'} (${[l, r].filter(x => x < n).map(x => a[x]).join(', ')}): Die Heap-Eigenschaft gilt hier.`, `${a[i]} is larger than ${r < n ? 'both children' : 'its child'} (${[l, r].filter(x => x < n).map(x => a[x]).join(', ')}): the heap property holds here.`))); return; }
    steps && steps.push(hSnap(a, { [i]: 'bad', [m]: 'cur' }, M(`${a[i]} ist kleiner als ${r < n && l < n ? 'das größere Kind' : 'sein Kind'} ${a[m]}: tauschen. (Immer mit dem größeren Kind, sonst stünde oben nicht das Maximum.)`, `${a[i]} is smaller than ${r < n && l < n ? 'the larger child' : 'its child'} ${a[m]}: swap. (Always with the larger child, otherwise the top would not hold the maximum.)`)));
    [a[i], a[m]] = [a[m], a[i]]; i = m;
  }
}
function heapInsertSteps(a0, x) {
  const a = a0.slice(), steps = []; a.push(x); let i = a.length - 1;
  steps.push(hSnap(a, { [i]: 'cur' }, M(`${x} kommt an die erste freie Stelle: Index ${i}, ganz unten links im Baum.`, `${x} goes into the first free slot: index ${i}, bottom left in the tree.`)));
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (a[i] > a[p]) { steps.push(hSnap(a, { [i]: 'cur', [p]: 'bad' }, M(`${a[i]} > Elternknoten ${a[p]} (Index ${p} = (${i} − 1) / 2, abgerundet): tauschen.`, `${a[i]} > parent ${a[p]} (index ${p} = (${i} − 1) / 2, rounded down): swap.`))); [a[i], a[p]] = [a[p], a[i]]; i = p; }
    else { steps.push(hSnap(a, { [i]: 'new' }, M(`${a[i]} ≤ Elternknoten ${a[p]}: fertig.`, `${a[i]} ≤ parent ${a[p]}: done.`))); return { a, steps }; }
  }
  steps.push(hSnap(a, { 0: 'new' }, M(`${a[0]} ist ganz oben angekommen: das neue Maximum.`, `${a[0]} has reached the top: the new maximum.`)));
  return { a, steps };
}
function heapExtractSteps(a0) {
  const a = a0.slice(), steps = [];
  if (!a.length) return { a, steps: [{ t: null, msg: M('Der Heap ist leer.', 'The heap is empty.') }] };
  const mx = a[0], last = a.length - 1;
  steps.push(hSnap(a, { 0: 'bad', [last]: 'cur' }, M(`Das Maximum ${mx} steht immer oben (Index 0). Es wird entfernt; das letzte Element ${a[last]} springt an seine Stelle.`, `The maximum ${mx} is always at the top (index 0). It is removed; the last element ${a[last]} jumps into its place.`)));
  a[0] = a[last]; a.pop();
  if (a.length) { steps.push(hSnap(a, { 0: 'cur' }, M(`${a[0]} steht jetzt oben, ist aber wohl zu klein. Es sinkt nach unten (versickern).`, `${a[0]} is now at the top but is probably too small. It sinks down (sift down).`))); siftDown(a, 0, a.length, steps); }
  steps.push(hSnap(a, {}, M(`Fertig: ${mx} wurde entfernt.`, `Done: ${mx} was removed.`)));
  return { a, steps, mx };
}
function buildHeapSteps(a0) {
  const a = a0.slice(), steps = [], n = a.length;
  steps.push(hSnap(a, {}, M(`Ausgangsarray. Die Blätter (ab Index ${n >> 1}) sind schon kleine Heaps. Wir reparieren von hinten nach vorn ab Index ${(n >> 1) - 1}.`, `Starting array. The leaves (from index ${n >> 1}) are already small heaps. We repair from back to front, starting at index ${(n >> 1) - 1}.`)));
  for (let i = (n >> 1) - 1; i >= 0; i--) { steps.push(hSnap(a, { [i]: 'cur' }, M(`Jetzt Index ${i} (Wert ${a[i]}) versickern lassen.`, `Now sift down index ${i} (value ${a[i]}).`))); siftDown(a, i, n, steps); }
  steps.push(hSnap(a, {}, M('Fertig: Jeder Knoten ist größer als seine Kinder.', 'Done: every node is larger than its children.')));
  return { a, steps };
}
const heapBuild = a => buildHeapSteps(a).a;
const heapInsertAll = a => a.reduce((h, x) => heapInsertSteps(h, x).a, []);

/* ================= page widgets ================= */
const TRS = {
  words: { sel: null, t: null },
  walk: { tree: 'ex', order: 'pre', seed: 7 },
  bst: { root: null, steps: null, op: 0 },
  avl: { root: null, steps: null, op: 0 },
  heap: { a: [], steps: null, op: 0 },
  calc: 1000
};
const TR_EXAMPLE = () => tN('A', tN('B', tN('D'), tN('E', tN('H'))), tN('C', null, tN('F', tN('G'))));
const TR_EXPR = () => tN('×', tN('+', tN('3'), tN('4')), tN('2'));
function trWords() {
  const root = document.getElementById('tr-words'); if (!root) return;
  const W = TRS.words; if (!W.t) W.t = TR_EXAMPLE();
  const t = W.t, sel = W.sel && tFindK(t, W.sel);
  let info = `<p class="small muted">${esc(trt('w_click'))}</p>`, cls = () => '';
  if (sel) {
    const par = tParent(t, sel), kids = [sel.l, sel.r].filter(Boolean), sub = new Set(tKeys(tPre(sel)));
    const kind = !par ? trt('w_root') : kids.length ? trt('w_inner') : trt('w_leaf');
    cls = n => n === sel ? 'cur' : sub.has(n.k) ? 'path' : '';
    info = `<dl class="tw-dl"><div><dt>${esc(trt('key'))}</dt><dd><b class="mono">${esc(sel.k)}</b> · ${esc(kind)}</dd></div>
      <div><dt>${esc(trt('w_parent'))}</dt><dd class="mono">${par ? esc(par.k) : '—'}</dd></div>
      <div><dt>${esc(trt('w_kids'))}</dt><dd class="mono">${kids.length ? kids.map(k => esc(k.k)).join(', ') : esc(trt('w_none'))}</dd></div>
      <div><dt>${esc(trt('w_depth'))}</dt><dd>${tDepth(t, sel)}</dd></div>
      <div><dt>${esc(trt('w_height'))}</dt><dd>${tH(sel)}</dd></div></dl>
      <p class="small">${esc(trt('w_sub', { k: sel.k }))}</p>`;
  }
  root.innerHTML = `<div class="tw-grid"><div>${tSVG(t, { click: true, cls })}</div><div class="tw-info">${info}</div></div>`;
}
function trCalc() {
  const root = document.getElementById('tr-calc'); if (!root) return;
  const n = TRS.calc, f = x => x.toLocaleString(lang === 'de' ? 'de-DE' : 'en-GB'), lg = Math.ceil(Math.log2(n + 1));
  const ex = [10, 100, 1000, 100000, 1000000, 1000000000];
  root.innerHTML = `<div class="tc-ctrl"><span class="small muted">${esc(trt('calc_n'))}:</span>${ex.map(v => `<button type="button" class="gl-chip ${v === n ? 'on' : ''}" data-tcn="${v}" aria-pressed="${v === n}">${f(v)}</button>`).join('')}</div>
    <div class="tc-bars"><div class="tc-row"><span>${esc(trt('calc_list'))}</span><span class="tc-bar"><span style="width:100%"></span></span><b>${esc(trt('calc_up', { n: f(n) }))}</b></div>
    <div class="tc-row"><span>${esc(trt('calc_tree'))}</span><span class="tc-bar"><span class="acc" style="width:${Math.max(1.2, 100 * lg / n).toFixed(2)}%"></span></span><b>${esc(trt('calc_up', { n: f(lg) }))}</b></div></div>
    <p class="small muted">${esc(trt('calc_note'))}</p>`;
}
function trExpr() { const el = document.getElementById('tr-expr'); if (el) el.innerHTML = tSVG(TR_EXPR(), { cls: n => /[+×]/.test(n.k) ? 'op' : '' }); }

/* traversal stepper */
function walkTree() { const W = TRS.walk; return W.tree === 'expr' ? TR_EXPR() : W.tree === 'rnd' ? tRandShape(tRng(W.seed), LETTERS.slice(0, 8)) : W.tree === 'custom' && W.custom ? tClone(W.custom) : TR_EXAMPLE(); }
const ORDERS = { pre: tPre, in: tIn, post: tPost, level: tLevel };
function walkSteps(t, order) {
  const seq = ORDERS[order](t), steps = [], seen = [];
  const why = {
    pre: n => M(`Preorder: Knoten zuerst, dann links, dann rechts. Wir kommen bei ${n.k} an und schreiben es sofort auf.`, `Pre-order: node first, then left, then right. We arrive at ${n.k} and write it down at once.`),
    in: n => M(`Inorder: erst den ganzen linken Teilbaum, dann den Knoten, dann rechts. Links von ${n.k} ist alles erledigt, also kommt jetzt ${n.k}.`, `In-order: first the whole left subtree, then the node, then right. Everything left of ${n.k} is done, so ${n.k} comes now.`),
    post: n => M(`Postorder: erst links, dann rechts, ganz zum Schluss der Knoten. Beide Teilbäume von ${n.k} sind fertig, jetzt ${n.k}.`, `Post-order: first left, then right, the node last. Both subtrees of ${n.k} are done; now ${n.k}.`),
    level: n => M(`Level-Order: Ebene für Ebene von oben nach unten, jede Ebene von links nach rechts. ${n.k} steht auf Tiefe ${tDepth(t, n)}.`, `Level order: level by level from top to bottom, each level from left to right. ${n.k} is at depth ${tDepth(t, n)}.`)
  }[order];
  steps.push({ t, hl: {}, msg: M('Start. Die Ausgabe ist noch leer.', 'Start. The output is still empty.'), out: '—' });
  seq.forEach(n => { seen.push(n.k); const hl = Object.fromEntries(seen.map(k => [k, 'vis'])); hl[n.k] = 'cur'; steps.push({ t, hl, msg: why(n), out: seen.join(' ') }); });
  return steps;
}
function trWalk() {
  const root = document.getElementById('tr-walk'); if (!root) return;
  const W = TRS.walk;
  if (!W.cache || W.cache.key !== W.tree + W.order + W.seed + lang) { W.cache = { key: W.tree + W.order + W.seed + lang, steps: walkSteps(walkTree(), W.order) }; }
  const sel = (name, opts, cur) => `<select data-tw="${name}">${opts.map(([v, l]) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
  root.innerHTML = `<div class="sld-ctrl"><label class="f"><span>${esc(trt('order'))}</span>${sel('order', [['pre', trt('o_pre')], ['in', trt('o_in')], ['post', trt('o_post')], ['level', trt('o_level')]], W.order)}</label>
    <label class="f"><span>${esc(trt('tree'))}</span>${sel('tree', [['ex', trt('t_ex')], ['expr', trt('t_expr')], ['rnd', trt('t_rnd')]].concat(W.custom ? [['custom', lang === 'de' ? 'aus der Übung' : 'from the exercise']] : []), W.tree)}</label>
    ${W.tree === 'rnd' ? `<button type="button" class="btn ghost" data-tw-new="1">↻ ${esc(trt('t_rnd'))}</button>` : ''}</div>
    ${stepView('walk', W.cache.steps)}`;
}

/* BST / AVL playground */
function pgParse(s) { const xs = String(s).split(/[\s,;]+/).filter(Boolean).map(Number); return xs.length && xs.every(x => Number.isInteger(x) && x >= 0 && x <= 999) ? xs.slice(0, 31) : null; }
function pgRun(scope, act, val) {
  const P = TRS[scope], avl = scope === 'avl';
  if (act === 'clear') { P.root = null; P.steps = [{ t: null, msg: M('Der Baum ist leer. Füge Schlüssel ein.', 'The tree is empty. Insert some keys.') }]; P.op++; return; }
  if (act === 'rnd' || act === 'sorted') {
    const keys = act === 'sorted' ? [1, 2, 3, 4, 5, 6, 7] : rDistinct(tRng(newSeed()), 8, 1, 60);
    P.root = null; act = 'ins'; val = keys.join(' ');
  }
  const xs = pgParse(val);
  if (!xs) { P.err = trt('badkey'); return; }
  P.err = null; let steps = [];
  for (const k of xs) {
    if (act === 'ins') {
      if (tSize(P.root) >= 31) { P.err = trt('full'); break; }
      const r = avl ? avlInsertSteps(P.root, k, xs.length > 1) : bstInsertSteps(P.root, k, false, xs.length > 1);
      P.root = r.root; steps = steps.concat(r.steps);
    } else if (act === 'find') { steps = steps.concat(bstSearchSteps(P.root, k)); }
    else if (act === 'del') { const r = avl ? avlDeleteSteps(P.root, k) : bstDeleteSteps(P.root, k); P.root = r.root; steps = steps.concat(r.steps); }
  }
  if (act === 'ins' && xs.length > 1) {
    const h = tH(P.root), n = tSize(P.root), best = Math.floor(Math.log2(n));
    steps.push({ ...snap(P.root, {}, h > best + 1 && !avl ? M(`Fertig. Höhe ${h} bei ${n} Knoten – möglich wäre Höhe ${best}. Sortiert eingefügt wird der Suchbaum zur Liste: Genau dagegen helfen balancierte Bäume (AVL, Abschnitt 05).`, `Done. Height ${h} with ${n} nodes – height ${best} would be possible. Inserted in sorted order, the search tree turns into a list: balanced trees (AVL, section 05) fix exactly this.`) : M(`Fertig: ${n} Knoten, Höhe ${h}.`, `Done: ${n} nodes, height ${h}.`)), lab: avl ? bfLab(P.root) : null });
  }
  if (steps.length) { P.steps = steps; P.op++; }
}
function trPlay(scope) {
  const root = document.getElementById('tr-' + scope); if (!root) return;
  const P = TRS[scope];
  if (!P.steps) { if (scope === 'avl') pgRun('avl', 'ins', '30 20 10 25 40 22'); else pgRun('bst', 'ins', '50 30 70 20 40 60 80'); }
  const S = stepView(scope + ':' + P.op, P.steps, { start: P.steps.length > 6 ? 'end' : 0 });
  const vals = tKeys(tIn(P.root));
  root.innerHTML = `<div class="sld-ctrl pg-ctrl"><label class="f sld-q"><span>${esc(trt('key'))}</span><span class="row"><input class="mono" data-pgin="${scope}" inputmode="numeric" placeholder="${esc(trt('keyph'))}" autocomplete="off" value="${esc(P.inp || '')}"><button type="button" class="btn primary" data-pg="ins">${esc(trt('ins'))}</button><button type="button" class="btn" data-pg="find">${esc(trt('find'))}</button><button type="button" class="btn" data-pg="del">${esc(trt('del'))}</button></span></label>
      <div class="row"><button type="button" class="btn ghost" data-pg="rnd">↻ ${esc(trt('rnd'))}</button><button type="button" class="btn ghost" data-pg="sorted">${esc(trt('sorted'))}</button><button type="button" class="btn ghost" data-pg="clear">${esc(trt('clear'))}</button></div></div>
    ${P.err ? `<div class="fb bad">${esc(P.err)}</div>` : ''}
    ${S}
    <p class="small muted">${esc(trt('nodes'))}: ${tSize(P.root)} · ${esc(trt('height'))}: ${tH(P.root)} · ${esc(trt('inorder'))}: <span class="mono">${vals.length ? vals.join(' ') : '—'}</span>${scope === 'avl' ? ' · ' + esc(trt('bf')) : ''}</p>`;
}
function trHeap() {
  const root = document.getElementById('tr-heap'); if (!root) return;
  const H = TRS.heap;
  if (!H.steps) { const r = buildHeapSteps([4, 10, 3, 5, 1, 8, 9]); H.a = r.a; H.steps = r.steps; }
  root.innerHTML = `<div class="sld-ctrl pg-ctrl"><label class="f sld-q"><span>${esc(trt('key'))}</span><span class="row"><input class="mono" data-hpin="1" inputmode="numeric" placeholder="${esc(trt('keyph'))}" autocomplete="off" value="${esc(H.inp || '')}"><button type="button" class="btn primary" data-hp="ins">${esc(trt('h_ins'))}</button><button type="button" class="btn" data-hp="build">${esc(trt('h_build'))}</button></span></label>
      <div class="row"><button type="button" class="btn" data-hp="max">${esc(trt('h_max'))}</button><button type="button" class="btn ghost" data-hp="rnd">↻ ${esc(trt('h_rnd'))}</button><button type="button" class="btn ghost" data-hp="clear">${esc(trt('clear'))}</button></div></div>
    ${H.err ? `<div class="fb bad">${esc(H.err)}</div>` : ''}
    ${stepView('heap:' + H.op, H.steps)}`;
}
function hpRun(act, val) {
  const H = TRS.heap; H.err = null; let steps = [];
  if (act === 'clear') { H.a = []; steps = [{ t: null, arr: [], msg: M('Der Heap ist leer.', 'The heap is empty.') }]; }
  else if (act === 'max') { const r = heapExtractSteps(H.a); H.a = r.a; steps = r.steps; }
  else if (act === 'rnd' || act === 'build') {
    const xs = act === 'rnd' ? rDistinct(tRng(newSeed()), 9, 1, 99) : pgParse(val);
    if (!xs) { H.err = trt('badkey'); return; }
    const r = buildHeapSteps(xs.slice(0, 15)); H.a = r.a; steps = r.steps;
  } else if (act === 'ins') {
    const xs = pgParse(val); if (!xs) { H.err = trt('badkey'); return; }
    for (const x of xs) { if (H.a.length >= 15) { H.err = lang === 'de' ? 'Höchstens 15 Elemente.' : 'At most 15 elements.'; break; } const r = heapInsertSteps(H.a, x); H.a = r.a; steps = steps.concat(r.steps); }
  }
  if (steps.length) { H.steps = steps; H.op++; }
}

/* ---------- render + events ---------- */
function renderTrees() {
  trCalc(); trExpr(); trCode(); trRezept(); trSumAnim(); trMem(); trSeries(); trWords(); trWalk(); trPlay('bst'); trPlay('avl'); trHeap();
  try { renderTrEx(); } catch (e) { console.error(e); }
}
function initTrees() {
  const view = document.getElementById('view-trees'); if (!view) return;
  view.addEventListener('click', e => {
    if (stepClick(e)) return;
    const tc = e.target.closest('[data-tcn]'); if (tc) { TRS.calc = +tc.dataset.tcn; trCalc(); return; }
    const tk = e.target.closest('#tr-words [data-tk]'); if (tk) { TRS.words.sel = TRS.words.sel === tk.dataset.tk ? null : tk.dataset.tk; trWords(); document.querySelector(`#tr-words [data-tk="${tk.dataset.tk}"]`)?.focus({ preventScroll: true }); return; }
    const rzf = e.target.closest('[data-rzf]'); if (rzf) { TJM.rz.f = TJM.rz.f === rzf.dataset.rzf ? null : rzf.dataset.rzf; trRezept(); document.querySelector(`[data-rzf="${rzf.dataset.rzf}"]`)?.focus(); return; }
    if (e.target.closest('[data-rza="test"]')) { tjRzTest(); trRezept(); document.querySelector('[data-rza="test"]')?.focus(); return; }
    const tsr = e.target.closest('[data-tjser]'); if (tsr) { TJM.ser = tsr.dataset.tjser; trSeries(); document.querySelector(`[data-tjser="${TJM.ser}"]`)?.focus(); return; }
    const tb = e.target.closest('[data-tjbug]'); if (tb) { TJM.bug = tb.dataset.tjbug === '1'; trMem(); document.querySelector(`[data-tjbug="${tb.dataset.tjbug}"]`)?.focus(); return; }
    if (e.target.closest('[data-tw-new]')) { TRS.walk.seed = newSeed(); trWalk(); return; }
    const pg = e.target.closest('[data-pg]');
    if (pg) { const box = pg.closest('[id^="tr-"]'), scope = box.id.slice(3), inp = box.querySelector('[data-pgin]'); TRS[scope].inp = inp ? inp.value : ''; pgRun(scope, pg.dataset.pg, inp ? inp.value : ''); if (!TRS[scope].err && ['ins', 'del', 'find'].includes(pg.dataset.pg)) TRS[scope].inp = ''; trPlay(scope); box.querySelector(`[data-pg="${pg.dataset.pg}"]`)?.focus({ preventScroll: true }); return; }
    const hp = e.target.closest('[data-hp]');
    if (hp) { const inp = document.querySelector('[data-hpin]'); TRS.heap.inp = inp ? inp.value : ''; hpRun(hp.dataset.hp, TRS.heap.inp); if (!TRS.heap.err && ['ins', 'build'].includes(hp.dataset.hp)) TRS.heap.inp = ''; trHeap(); document.querySelector(`[data-hp="${hp.dataset.hp}"]`)?.focus({ preventScroll: true }); return; }
    trExClick(e);
  });
  view.addEventListener('keydown', e => {
    const tk = e.target.closest('#tr-words [data-tk]');
    if (tk && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tk.dispatchEvent(new MouseEvent('click', { bubbles: true })); return; }
    if (e.key !== 'Enter') return;
    const pi = e.target.closest('[data-pgin]'); if (pi) { e.preventDefault(); pi.closest('[id^="tr-"]').querySelector('[data-pg="ins"]').click(); return; }
    const hi = e.target.closest('[data-hpin]'); if (hi) { e.preventDefault(); document.querySelector('[data-hp="ins"]').click(); return; }
    const xi = e.target.closest('[data-xf]'); if (xi && xi.tagName === 'INPUT') { e.preventDefault(); const card = xi.closest('[data-tex]'); card.querySelector('[data-xa="check"]')?.click(); }
  });
  view.addEventListener('change', e => {
    if (cmToggle(e)) return;
    const rzb = e.target.closest('[data-rzb]'); if (rzb) { const k = rzb.dataset.rzb; if (k === 'task') TJM.rz = { task: rzb.value, base: '', own: '', comb: '', res: null, f: TJM.rz.f }; else { TJM.rz[k] = rzb.value; TJM.rz.res = null; } trRezept(); document.querySelector(`[data-rzb="${k}"]`)?.focus(); return; }
    if (e.target.closest('[data-tjkey]')) { TJM.k = +e.target.value; trMem(); document.querySelector('[data-tjkey]')?.focus(); return; }
    const s = e.target.closest('[data-tw]'); if (s) { TRS.walk[s.dataset.tw] = s.value; trWalk(); view.querySelector(`[data-tw="${s.dataset.tw}"]`)?.focus(); return; }
    trExInput(e);
  });
  view.addEventListener('input', e => { trExInput(e); });
}
