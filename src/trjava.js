/* ================= Bäume in Java: code + tree animation, references (boxes and arrows), writing exercises ================= */
const TJN = (de, en) => ({ de, en });

/* ---------- 1) recursion on a tree: code line, current node, waiting calls, return values ---------- */
/* variants: sum | leaves | height | one | npe (missing base case) | path (iterative) */
const TJ_CODE = {
  sum: f => [`static int ${f}(Node n) {`, '    if (n == null) return 0;', `    return n.key + ${f}(n.left) + ${f}(n.right);`, '}'],
  leaves: f => [`static int ${f}(Node n) {`, '    if (n == null) return 0;', '    if (n.left == null && n.right == null) return 1;', `    return ${f}(n.left) + ${f}(n.right);`, '}'],
  height: f => [`static int ${f}(Node n) {`, '    if (n == null) return -1;', `    return 1 + Math.max(${f}(n.left), ${f}(n.right));`, '}'],
  one: f => [`static int ${f}(Node n) {`, '    if (n == null) return 0;', '    int c = 0;', '    if ((n.left == null) != (n.right == null)) c = 1;', `    return c + ${f}(n.left) + ${f}(n.right);`, '}'],
  npe: f => [`static int ${f}(Node n) {`, `    return n.key + ${f}(n.left) + ${f}(n.right);`, '}'],
  path: () => ['static int walk(Node root) {', '    int s = 0;', '    Node c = root;', '    while (c != null) {', '        s = s + c.key;', '        if (c.key % 2 == 0) c = c.left;', '        else c = c.right;', '    }', '    return s;', '}']
};
function tjRec(t, v, fname = 'f') {
  const code = TJ_CODE[v](fname), F = [], st = [], val = new Map(), wait = new Set(); let cur = null, curNil = null;
  const lab = () => { const o = {}; for (const [n, x] of val) o[n.k] = String(x); return o; };
  const push = (l, vars, note, extra) => {
    const L = lab(), W = new Set([...wait].map(n => n.k)), c = cur && cur.k, cn = curNil;
    F.push({ l, v: vars, st: st.slice(), n: note, ...(extra || {}), viz: () => tSVG(t, { nil: true, lab: n => L[n.k], cls: n => n.k === c ? 'cur' : W.has(n.k) ? 'path' : L[n.k] != null ? 'new' : '', nilCls: (p, side) => cn && cn.p === p && cn.side === side ? 'cur' : '' }) });
  };
  const nm = n => n ? `${fname}(${n.k})` : `${fname}(null)`;
  if (v === 'path') {
    let s = 0, c = t; const seen = [];
    const pv = () => { const L = new Set(seen.map(n => n.k)), ck = c && c.k; return () => tSVG(t, { nil: true, cls: n => n.k === ck ? 'cur' : L.has(n.k) ? 'path' : '' }); };
    F.push({ l: [1, 2], v: { s, 'c.key': c.k }, st: ['walk(root)'], n: TJN('s = 0, c zeigt auf die Wurzel.', 's = 0, c points to the root.'), viz: pv() });
    while (c) {
      F.push({ l: 3, v: { s, 'c.key': c.k }, st: ['walk(root)'], n: TJN(`c != null: Schleife läuft.`, `c != null: the loop runs.`), viz: pv() });
      s += c.k; seen.push(c);
      F.push({ l: 4, v: { s, 'c.key': c.k }, st: ['walk(root)'], n: TJN(`s = s + ${c.k} = ${s}`, `s = s + ${c.k} = ${s}`), viz: pv() });
      const even = c.k % 2 === 0, nx = even ? c.l : c.r;
      F.push({ l: even ? 5 : 6, v: { s, 'c.key': c.k }, st: ['walk(root)'], n: even ? TJN(`${c.k} ist gerade → c = c.left${nx ? ` (${nx.k})` : ' = null'}.`, `${c.k} is even → c = c.left${nx ? ` (${nx.k})` : ' = null'}.`) : TJN(`${c.k} ist ungerade → c = c.right${nx ? ` (${nx.k})` : ' = null'}.`, `${c.k} is odd → c = c.right${nx ? ` (${nx.k})` : ' = null'}.`), viz: pv() });
      c = nx;
    }
    F.push({ l: [3, 8], v: { s, c: 'null' }, st: ['walk(root)'], n: TJN(`c == null: die Schleife endet, Ergebnis s = ${s}.`, `c == null: the loop ends, result s = ${s}.`), viz: pv() });
    return { code, frames: F, result: s };
  }
  const base = v === 'height' ? -1 : 0;
  const recLine = { sum: 2, leaves: 3, height: 2, one: 4, npe: 1 }[v];
  const combine = (n, a, b) => v === 'sum' || v === 'npe' ? n.k + a + b : v === 'leaves' ? a + b : v === 'height' ? 1 + Math.max(a, b) : ((!n.l) !== (!n.r) ? 1 : 0) + a + b;
  const how = (n, a, b) => v === 'sum' || v === 'npe' ? `${n.k} + ${a} + ${b}` : v === 'leaves' ? `${a} + ${b}` : v === 'height' ? `1 + max(${a}, ${b})` : `${(!n.l) !== (!n.r) ? 1 : 0} + ${a} + ${b}`;
  let crashed = false;
  const go = (n, parent, side) => {
    if (crashed) return 0;
    st.push(nm(n));
    if (!n) {
      cur = null; curNil = { p: parent, side };
      if (v === 'npe') { crashed = true; push(1, { n: 'null' }, TJN(`${fname}(null): Es gibt keinen Basisfall, also wird sofort n.key gelesen – aber n ist null. NullPointerException! Das Programm bricht ab.`, `${fname}(null): there is no base case, so n.key is read at once – but n is null. NullPointerException! The program stops.`), { crash: 1 }); return 0; }
      push(1, { n: 'null' }, TJN(`${fname}(null): leerer Teilbaum unter ${parent.k} (${side === 'l' ? 'links' : 'rechts'}). Basisfall: Ergebnis ${base}.`, `${fname}(null): empty subtree below ${parent.k} (${side === 'l' ? 'left' : 'right'}). Base case: result ${base}.`));
      st.pop(); curNil = null; return base;
    }
    cur = n; curNil = null;
    if (v !== 'npe') push(1, { 'n.key': n.k }, TJN(`${nm(n)}: n ist nicht null, weiter.`, `${nm(n)}: n is not null, go on.`));
    if (v === 'leaves' && !n.l && !n.r) { push(2, { 'n.key': n.k }, TJN(`${n.k} hat keine Kinder: ein Blatt, Ergebnis 1.`, `${n.k} has no children: a leaf, result 1.`)); val.set(n, 1); st.pop(); return 1; }
    if (v === 'leaves') push(2, { 'n.key': n.k }, TJN(`${n.k} hat Kinder, ist also kein Blatt.`, `${n.k} has children, so it is not a leaf.`));
    if (v === 'one') { push(2, { 'n.key': n.k, c: 0 }, TJN('c = 0', 'c = 0')); const c1 = (!n.l) !== (!n.r) ? 1 : 0; push(3, { 'n.key': n.k, c: c1 }, c1 ? TJN(`Genau ein Kind fehlt bei ${n.k}: c = 1.`, `Exactly one child is missing at ${n.k}: c = 1.`) : TJN(`Bei ${n.k} fehlen keins oder beide Kinder: c bleibt 0.`, `At ${n.k} no child or both children are missing: c stays 0.`)); }
    push(recLine, { 'n.key': n.k }, TJN(`${nm(n)} braucht zuerst ${fname}(n.left) – es wartet (hell markiert), ein neuer Aufruf kommt oben auf den Stapel.`, `${nm(n)} first needs ${fname}(n.left) – it waits (lightly marked), a new call goes on top of the stack.`));
    wait.add(n); const a = go(n.l, n, 'l'); if (crashed) return 0;
    cur = n; wait.delete(n);
    push(recLine, { 'n.key': n.k, [lang === 'de' ? 'links' : 'left']: a }, TJN(`Zurück in ${nm(n)}: links kam ${a}. Jetzt ${fname}(n.right).`, `Back in ${nm(n)}: the left side gave ${a}. Now ${fname}(n.right).`));
    wait.add(n); const b = go(n.r, n, 'r'); if (crashed) return 0;
    cur = n; wait.delete(n);
    const r = combine(n, a, b); val.set(n, r);
    push(recLine, { 'n.key': n.k, [lang === 'de' ? 'links' : 'left']: a, [lang === 'de' ? 'rechts' : 'right']: b, return: r }, TJN(`${nm(n)} = ${how(n, a, b)} = ${r}. Der Aufruf ist fertig und verschwindet vom Stapel.`, `${nm(n)} = ${how(n, a, b)} = ${r}. The call is finished and leaves the stack.`));
    st.pop(); return r;
  };
  const res = go(t, null, null);
  if (!crashed) { cur = null; push(null, { [fname + '(root)']: res }, TJN(`Fertig: ${fname}(root) = ${res}. Die Ergebnisse entstehen von unten nach oben, in der Reihenfolge einer Postorder.`, `Done: ${fname}(root) = ${res}. The results arise from the bottom up, in post-order.`)); }
  return { code, frames: F, result: crashed ? 'NPE' : res };
}

/* ---------- 2) references: Node objects as boxes, left/right as arrows, null as a slash ---------- */
function tjMemSVG(t, o = {}) {
  // o.extra: { node, parent, side, linked:false, lost:false } shown in its own place; o.tags: {nodeKey: ['root','n']}; o.cur: key; o.field: {k, side}
  const pos = new Map(); let i = 0, maxD = 0;
  const all = o.layout || t;
  const walk = (n, d) => { if (!n) return; maxD = Math.max(maxD, d); walk(n.l, d + 1); pos.set(n.k, { x: i++, d }); walk(n.r, d + 1); };
  walk(all, 0);
  const BW = 86, BH = 30, DX = 98, DY = 84, PX = 14, PT = 30;
  const W = Math.max(1, i) * DX + 2 * PX - (DX - BW), H = (maxD + 1) * DY + PT - (DY - BH) + 18;
  const X = k => PX + pos.get(k).x * DX, Y = k => PT + pos.get(k).d * DY;
  let arrows = '', boxes = '';
  const nodes = []; const coll = (n, linked = true) => { if (!n) return; nodes.push({ n, linked }); coll(n.l); coll(n.r); };
  coll(t);
  if (o.extra && !o.extra.linked) nodes.push({ n: o.extra.node, linked: false, lost: o.extra.lost });
  for (const { n, linked, lost } of nodes) {
    if (!pos.has(n.k)) continue;
    const x = X(n.k), y = Y(n.k), cls = [n.k === o.cur ? 'cur' : '', !linked ? (lost ? 'lost' : 'new') : ''].join(' ');
    const fld = side => o.field && o.field.k === n.k && o.field.side === side ? ' hl' : '';
    const cell = (side, cx) => (side === 'l' ? n.l : n.r) ? `<circle class="mdot" cx="${cx}" cy="${y + BH / 2}" r="3.2"/>` : `<line class="mnull" x1="${cx - 8}" y1="${y + BH - 5}" x2="${cx + 8}" y2="${y + 5}"/>`;
    boxes += `<g class="mbox ${cls}"><rect x="${x}" y="${y}" width="${BW}" height="${BH}" rx="5"/><line class="msep" x1="${x + 42}" y1="${y}" x2="${x + 42}" y2="${y + BH}"/><line class="msep" x1="${x + 64}" y1="${y}" x2="${x + 64}" y2="${y + BH}"/>
      <rect class="mf${fld('l')}" x="${x + 42}" y="${y}" width="22" height="${BH}"/><rect class="mf${fld('r')}" x="${x + 64}" y="${y}" width="22" height="${BH}" rx="0"/>
      <text class="mkey" x="${x + 21}" y="${y + BH / 2}" dy=".35em">${esc(n.k)}</text>${cell('l', x + 53)}${cell('r', x + 75)}
      ${lost ? `<text class="mtag lost" x="${x + BW / 2}" y="${y + BH + 14}">${esc(lang === 'de' ? 'verloren' : 'lost')}</text>` : !linked ? `<text class="mtag new" x="${x + BW / 2}" y="${y + BH + 14}">${esc(lang === 'de' ? 'neu, noch ohne Verweis' : 'new, no reference yet')}</text>` : ''}</g>`;
    for (const side of ['l', 'r']) { const c = side === 'l' ? n.l : n.r; if (c && pos.has(c.k)) { const sx = x + (side === 'l' ? 53 : 75), sy = y + BH / 2, tx = X(c.k) + BW / 2, ty = Y(c.k); arrows += `<path class="marr${fld(side)}" d="M${sx},${sy} C${sx},${sy + 30} ${tx},${ty - 34} ${tx},${ty - 2}" marker-end="url(#tjarr)"/>`; } }
  }
  let tags = '';
  for (const k in (o.tags || {})) if (pos.has(+k) || pos.has(k)) { const key = pos.has(+k) ? +k : k; tags += `<text class="mvar" x="${X(key) + BW / 2}" y="${Y(key) - 8}">${esc(o.tags[k].join(', '))} →</text>`; }
  return `<div class="tv-wrap tj-mem"><svg class="tv" viewBox="0 0 ${W} ${H}" style="max-width:${W}px" role="img" aria-label="${esc(lang === 'de' ? 'Objekte und Verweise' : 'Objects and references')}"><defs><marker id="tjarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="marrh"/></marker></defs>${arrows}${boxes}${tags}</svg></div>`;
}
const TJ_INS = { ok: ['static Node insert(Node n, int k) {', '    if (n == null) return new Node(k);', '    if (k < n.key) n.left = insert(n.left, k);', '    else if (k > n.key) n.right = insert(n.right, k);', '    return n;', '}', '', 'root = insert(root, K);'],
  bug: ['static Node insert(Node n, int k) {', '    if (n == null) return new Node(k);', '    if (k < n.key) insert(n.left, k);', '    else if (k > n.key) insert(n.right, k);', '    return n;', '}', '', 'insert(root, K);'] };
function tjInsert(keys, k, bug) {
  const t = bstBuild(keys), fin = bstAdd(tClone(t), k), code = TJ_INS[bug ? 'bug' : 'ok'].map(l => l.replace('K', k)), F = [], st = ['main'];
  const fr = (l, cur, note, extra = {}) => { const sn = tClone(t), ex = extra.extra; F.push({ l, v: extra.v || {}, st: st.slice(), n: note, viz: () => tjMemSVG(sn, { layout: fin, cur, tags: extra.tags || { [t.k]: ['root'] }, extra: ex, field: extra.field }) }); };
  const path = []; let c = t; while (c) { path.push(c); c = k < c.k ? c.l : c.r; }
  const nn = tN(k);
  fr(7, null, bug ? TJN(`Aufruf insert(root, ${k}) – aber das Ergebnis wird nirgends gespeichert.`, `Call insert(root, ${k}) – but the result is stored nowhere.`) : TJN(`Aufruf: root = insert(root, ${k}). Das Ergebnis wird wieder in root gespeichert.`, `Call: root = insert(root, ${k}). The result is stored in root again.`));
  path.forEach((n, d) => {
    st.push(`insert(${n.k}, ${k})`);
    const tags = { [t.k]: ['root'] }; tags[n.k] = (tags[n.k] || []).concat('n');
    fr(1, n.k, TJN(`n zeigt auf das Objekt ${n.k}, also nicht null.`, `n points to the object ${n.k}, so not null.`), { tags, v: { 'n.key': n.k, k } });
    const left = k < n.k;
    fr(left ? 2 : 3, n.k, TJN(`${k} ${left ? '<' : '>'} ${n.k}: weiter mit n.${left ? 'left' : 'right'}${(left ? n.l : n.r) ? ` (Objekt ${(left ? n.l : n.r).k})` : ' – dort ist null'}.`, `${k} ${left ? '<' : '>'} ${n.k}: continue with n.${left ? 'left' : 'right'}${(left ? n.l : n.r) ? ` (object ${(left ? n.l : n.r).k})` : ' – which is null'}.`), { tags, v: { 'n.key': n.k, k }, field: { k: n.k, side: left ? 'l' : 'r' } });
  });
  st.push(`insert(null, ${k})`);
  fr(1, null, TJN(`n ist null: return new Node(${k}). Ein neues Objekt entsteht – noch zeigt kein Verweis darauf.`, `n is null: return new Node(${k}). A new object is created – no reference points to it yet.`), { extra: { node: nn, linked: false }, v: { n: 'null', k } });
  st.pop();
  const last = path[path.length - 1], side = k < last.k ? 'l' : 'r';
  if (bug) {
    fr(side === 'l' ? 2 : 3, last.k, TJN(`Zurück in insert(${last.k}, ${k}): Der Rückgabewert (das neue Objekt) wird nicht zugewiesen. n.${side === 'l' ? 'left' : 'right'} bleibt null.`, `Back in insert(${last.k}, ${k}): the return value (the new object) is not assigned. n.${side === 'l' ? 'left' : 'right'} stays null.`), { extra: { node: nn, linked: false, lost: true }, field: { k: last.k, side }, tags: { [t.k]: ['root'], [last.k]: last.k === t.k ? ['root', 'n'] : ['n'] } });
    for (let d = path.length - 1; d >= 0; d--) { st.pop(); }
    fr(7, null, TJN(`Fertig – aber ${k} fehlt im Baum. Auf das neue Objekt zeigt kein Verweis mehr; der Garbage Collector räumt es weg. Die Lösung: n.left = insert(n.left, k).`, `Done – but ${k} is missing from the tree. No reference points to the new object any more; the garbage collector removes it. The fix: n.left = insert(n.left, k).`), { extra: { node: nn, linked: false, lost: true } });
    return { code, frames: F };
  }
  (side === 'l' ? (last.l = nn) : (last.r = nn));
  fr(side === 'l' ? 2 : 3, last.k, TJN(`Zurück in insert(${last.k}, ${k}): n.${side === 'l' ? 'left' : 'right'} = (neues Objekt). Jetzt zeigt ein Pfeil auf ${k} – es hängt im Baum.`, `Back in insert(${last.k}, ${k}): n.${side === 'l' ? 'left' : 'right'} = (new object). Now an arrow points to ${k} – it is part of the tree.`), { field: { k: last.k, side }, tags: { [t.k]: ['root'], [last.k]: last.k === t.k ? ['root', 'n'] : ['n'] } });
  for (let d = path.length - 1; d >= 0; d--) {
    const n = path[d];
    fr(4, n.k, TJN(`return n: insert(${n.k}, ${k}) gibt das Objekt ${n.k} zurück.`, `return n: insert(${n.k}, ${k}) returns the object ${n.k}.`), { tags: { [t.k]: ['root'], [n.k]: n.k === t.k ? ['root', 'n'] : ['n'] } });
    st.pop();
    if (d > 0) { const p = path[d - 1], s2 = k < p.k ? 'l' : 'r'; fr(s2 === 'l' ? 2 : 3, p.k, TJN(`Zurück in insert(${p.k}, ${k}): n.${s2 === 'l' ? 'left' : 'right'} = Objekt ${n.k}. Das stand vorher schon da – die Zuweisung ändert hier nichts, schadet aber auch nicht.`, `Back in insert(${p.k}, ${k}): n.${s2 === 'l' ? 'left' : 'right'} = object ${n.k}. That was there before – the assignment changes nothing here, but does no harm either.`), { field: { k: p.k, side: s2 }, tags: { [t.k]: ['root'], [p.k]: p.k === t.k ? ['root', 'n'] : ['n'] } }); }
  }
  fr(7, null, TJN(`root = Objekt ${t.k}: Die Wurzel bleibt dieselbe, ${k} hängt jetzt richtig im Baum.`, `root = object ${t.k}: the root stays the same, ${k} now hangs correctly in the tree.`));
  return { code, frames: F };
}
const TJM = { key: 35, bug: false };
const TJ_KEYS = [50, 30, 70, 20, 40, 60];
function trMem() {
  const el = document.getElementById('tr-mem'); if (!el) return;
  const de = lang === 'de', id = `tj-mem-${TJM.key}-${TJM.bug ? 1 : 0}-${lang}`;
  TJM.cache = TJM.cache && TJM.cache.id === id ? TJM.cache : { id, spec: tjInsert(TJ_KEYS, TJM.key, TJM.bug) };
  el.innerHTML = `<div class="sld-ctrl"><label class="f"><span>${de ? 'Neuer Schlüssel' : 'New key'}</span><select data-tjkey>${[35, 65, 10, 45].map(k => `<option ${k === TJM.key ? 'selected' : ''}>${k}</option>`).join('')}</select></label>
    <div class="dl-seg" role="radiogroup" aria-label="${de ? 'Version' : 'Version'}"><button type="button" role="radio" aria-checked="${!TJM.bug}" class="${!TJM.bug ? 'on' : ''}" data-tjbug="0">${de ? 'richtig: n.left = insert(…)' : 'correct: n.left = insert(…)'}</button><button type="button" role="radio" aria-checked="${TJM.bug}" class="${TJM.bug ? 'on' : ''}" data-tjbug="1">${de ? 'Fehler: nur insert(…)' : 'bug: just insert(…)'}</button></div></div>
    <p class="small muted">${de ? 'Jedes Kästchen ist ein Node-Objekt: links der Schlüssel, dann die Felder left und right. Ein Punkt mit Pfeil ist ein Verweis, ein Schrägstrich bedeutet null.' : 'Every box is a Node object: the key on the left, then the fields left and right. A dot with an arrow is a reference, a slash means null.'}</p>
    ${tpHTML(id, TJM.cache.spec)}`;
}
function trSumAnim() {
  const el = document.getElementById('tr-sum'); if (!el) return;
  const id = 'tj-sum-' + lang;
  TJM.sum = TJM.sum && TJM.sum.id === id ? TJM.sum : { id, spec: tjRec(bstBuild([5, 3, 8, 2, 4, 9]), 'sum', 'sum') };
  el.innerHTML = tpHTML(id, TJM.sum.spec);
}

/* ---------- 3) writing exercises: cloze, Parsons problem, find the bug ---------- */
const nrm = s => String(s ?? '').replace(/\s+/g, '').replace(/−/g, '-');
const TJ_CLOZE = {
  size: { name: M('size: Anzahl der Knoten', 'size: number of nodes'), parts: ['static int size(Node n) {\n    if (n == ', 0, ') return ', 1, ';\n    return ', 2, ' + size(n.left) + size(', 3, ');\n}'], ans: [['null'], ['0'], ['1'], ['n.right']],
    tips: [{ k: 1, v: '1', t: TJN('Der leere Baum hat 0 Knoten, nicht 1.', 'The empty tree has 0 nodes, not 1.') }, { k: 2, v: '0', t: TJN('Der Knoten n selbst zählt mit: 1 + …', 'The node n itself counts too: 1 + …') }, { k: 3, v: 'n.left', t: TJN('Zweimal links? Der rechte Teilbaum würde nie gezählt.', 'Left twice? The right subtree would never be counted.') }] },
  height: { name: M('height: Höhe in Kanten', 'height: height in edges'), parts: ['static int height(Node n) {\n    if (n == null) return ', 0, ';\n    return ', 1, ' + Math.', 2, '(height(n.left), height(', 3, '));\n}'], ans: [['-1'], ['1'], ['max'], ['n.right']],
    tips: [{ k: 0, v: '0', t: TJN('Mit 0 hätte ein Blatt Höhe 1. Damit ein Blatt Höhe 0 hat, liefert der leere Baum −1.', 'With 0 a leaf would have height 1. For a leaf to have height 0, the empty tree returns −1.') }, { k: 2, v: 'min', t: TJN('Die Höhe folgt dem längsten Weg nach unten: max, nicht min.', 'The height follows the longest path down: max, not min.') }] },
  contains: { name: M('contains: Suche im Suchbaum', 'contains: search in a search tree'), parts: ['static boolean contains(Node n, int k) {\n    if (n == null) return ', 0, ';\n    if (k == n.key) return ', 1, ';\n    if (k < n.key) return contains(', 2, ', k);\n    return contains(', 3, ', k);\n}'], ans: [['false'], ['true'], ['n.left'], ['n.right']],
    tips: [{ k: 0, v: 'true', t: TJN('Ist der Teilbaum leer, kann k nicht darin sein: false.', 'If the subtree is empty, k cannot be in it: false.') }, { k: 2, v: 'n.right', t: TJN('Kleinere Schlüssel stehen im Suchbaum links.', 'Smaller keys are on the left in a search tree.') }] },
  leaves: { name: M('leaves: Anzahl der Blätter', 'leaves: number of leaves'), parts: ['static int leaves(Node n) {\n    if (n == null) return ', 0, ';\n    if (n.left == null ', 1, ' n.right == null) return ', 2, ';\n    return leaves(n.left) + leaves(', 3, ');\n}'], ans: [['0'], ['&&'], ['1'], ['n.right']],
    tips: [{ k: 1, v: '||', t: TJN('Mit || wäre schon ein Knoten mit nur einem Kind ein „Blatt“ – und sein Teilbaum würde nicht mehr durchsucht. Ein Blatt hat beide Kinder null: &&.', 'With || a node with only one child would already be a “leaf” – and its subtree would not be searched any more. A leaf has both children null: &&.') }] }
};
TEX.push({ id: 'b15', lvl: 3, n: '3.4', topic: 'tree-prog', title: M('Java: Lücken im Code füllen', 'Java: fill the gaps in the code'), src: M('Programmierung, Kap. II.3', 'Programmierung, ch. II.3'),
  gen(R) { return { v: rPick(R, Object.keys(TJ_CLOZE)) }; },
  body: (I, s) => {
    const C = TJ_CLOZE[I.v], res = s && s.res;
    const code = C.parts.map(p => typeof p === 'number' ? (() => { const r = res && res.find(x => x.f === 'g' + p); const v = (s && s.vals['g' + p]) ?? ''; return `<input class="tj-gap ${r ? (r.ok ? 'yes' : 'no') : ''}" data-xf="g${p}" value="${esc(v)}" size="${Math.max(4, C.ans[p][0].length + 1)}" autocomplete="off" spellcheck="false" aria-label="${esc((lang === 'de' ? 'Lücke ' : 'Gap ') + (p + 1))}">`; })() : esc(p)).join('');
    return `<p>${esc(tx(M(`Ergänze die Methode ${tx(C.name)}. Jede Lücke ist ein kurzer Ausdruck oder Operator.`, `Complete the method ${tx(C.name)}. Each gap is a short expression or operator.`)))}</p><pre class="code tj-cloze">${code}</pre>`;
  },
  fields: () => [],
  check(I, V) {
    const C = TJ_CLOZE[I.v];
    return C.ans.map((acc, k) => { const a = nrm(V['g' + k]), ok = acc.map(nrm).includes(a), tp = !ok && C.tips.find(t => t.k === k && nrm(t.v) === a); return { f: 'g' + k, ok, exp: acc[0], tip: tp ? { m: tp.t } : null }; });
  },
  hint: M('Jede rekursive Baum-Methode hat dasselbe Gerüst: Was gilt für den leeren Baum (null)? Und wie setzt man das Ergebnis aus dem Knoten und den Ergebnissen links und rechts zusammen?', 'Every recursive tree method has the same skeleton: what holds for the empty tree (null)? And how is the result built from the node and the results on the left and right?'),
  sol(I) { const C = TJ_CLOZE[I.v]; let k = 0; const full = C.parts.map(p => typeof p === 'number' ? C.ans[p][0] : p).join('');
    return { html: `<div>${codeB(full)}<p class="small">${esc(tx(M('Lücke für Lücke: ', 'Gap by gap: ')))}${C.ans.map((a, i) => `<span class="mono">${i + 1}: ${esc(a[0])}</span>`).join(' · ')}</p></div>` }; } });

const TJ_PARSONS = {
  insert: { name: M('insert in einen Suchbaum', 'insert into a search tree'), lines: ['static Node insert(Node n, int k) {', '    if (n == null) return new Node(k);', '    if (k < n.key) n.left = insert(n.left, k);', '    else if (k > n.key) n.right = insert(n.right, k);', '    return n;', '}'], extra: ['    if (k < n.key) insert(n.left, k);', '    return null;'] },
  sum: { name: M('sum: Summe aller Schlüssel', 'sum: sum of all keys'), lines: ['static int sum(Node n) {', '    if (n == null) return 0;', '    int l = sum(n.left);', '    int r = sum(n.right);', '    return n.key + l + r;', '}'], extra: ['    if (n.left == null) return n.key;'], free: [[2, 3]] },
  leaves: { name: M('leaves: Anzahl der Blätter', 'leaves: number of leaves'), lines: ['static int leaves(Node n) {', '    if (n == null) return 0;', '    if (n.left == null && n.right == null) return 1;', '    return leaves(n.left) + leaves(n.right);', '}'], extra: ['    if (n.left == null || n.right == null) return 1;'] }
};
TEX.push({ id: 'b16', lvl: 3, n: '3.5', topic: 'tree-prog', title: M('Java: Zeilen in die richtige Reihenfolge bringen', 'Java: put the lines in the right order'), src: M('Parsons-Aufgabe', 'Parsons problem'),
  gen(R) { const v = rPick(R, Object.keys(TJ_PARSONS)), P = TJ_PARSONS[v]; const items = P.lines.map((t, i) => ({ t, i })).concat(P.extra.map((t, j) => ({ t, i: 100 + j }))); return { v, order: rShuf(R, items.map(x => x.i)), items }; },
  body: (I, s) => {
    const P = TJ_PARSONS[I.v], ord = s && s.vals.order ? s.vals.order.split(',').map(Number) : I.order, out = new Set(s && s.vals.out ? s.vals.out.split(',').filter(Boolean).map(Number) : []);
    const item = i => I.items.find(x => x.i === i);
    return `<p>${esc(tx(M(`So soll die Methode ${tx(P.name)} aussehen – nur sind die Zeilen durcheinander. Bring sie mit ↑ und ↓ in die richtige Reihenfolge. ${P.extra.length > 1 ? `${P.extra.length} Zeilen gehören` : 'Eine Zeile gehört'} nicht dazu: Markiere sie mit „weg“.`, `This is what the method ${tx(P.name)} should look like – only the lines are mixed up. Use ↑ and ↓ to put them in the right order. ${P.extra.length > 1 ? `${P.extra.length} lines do` : 'One line does'} not belong: mark ${P.extra.length > 1 ? 'them' : 'it'} with “out”.`)))}</p>
      <ol class="tj-par">${ord.map((i, k) => `<li class="${out.has(i) ? 'out' : ''}"><code>${esc(item(i).t)}</code><span class="tj-par-b"><button type="button" class="btn ghost" data-xpar="up" data-i="${i}" ${k === 0 ? 'disabled' : ''} aria-label="${lang === 'de' ? 'nach oben' : 'move up'}">↑</button><button type="button" class="btn ghost" data-xpar="down" data-i="${i}" ${k === ord.length - 1 ? 'disabled' : ''} aria-label="${lang === 'de' ? 'nach unten' : 'move down'}">↓</button><button type="button" class="btn ghost ${out.has(i) ? 'on' : ''}" data-xpar="out" data-i="${i}" aria-pressed="${out.has(i)}">${lang === 'de' ? 'weg' : 'out'}</button></span></li>`).join('')}</ol>`;
  },
  fields: () => [],
  check(I, V) {
    const P = TJ_PARSONS[I.v], ord = V.order ? V.order.split(',').map(Number) : I.order, out = new Set(V.out ? V.out.split(',').filter(Boolean).map(Number) : []);
    const kept = ord.filter(i => !out.has(i)), extras = P.extra.map((_, j) => 100 + j);
    const okOut = extras.every(i => out.has(i)) && [...out].every(i => i >= 100);
    let okOrder = kept.length === P.lines.length && kept.every((i, k) => i === k);
    if (!okOrder && P.free && kept.length === P.lines.length) okOrder = kept.every((i, k) => i === k || P.free.some(g => g.includes(i) && g.includes(k)));
    const usedBad = extras.filter(i => !out.has(i));
    const tipOut = usedBad.length ? { m: I.v === 'insert' && usedBad.includes(100) ? TJN('„insert(n.left, k);“ ohne Zuweisung verliert das neue Objekt – der Baum ändert sich nie.', '“insert(n.left, k);” without an assignment loses the new object – the tree never changes.') : I.v === 'leaves' ? TJN('Mit || wäre jeder Knoten mit nur einem Kind ein „Blatt“.', 'With || every node with only one child would be a “leaf”.') : TJN('Diese Zeile würde einen Teil des Baums überspringen.', 'This line would skip part of the tree.') } : null;
    const first = kept[0], last = kept[kept.length - 1];
    const tipOrd = !okOrder ? { m: first !== 0 ? TJN('Ganz oben steht der Methodenkopf, ganz unten die schließende Klammer.', 'The method header goes at the very top, the closing brace at the very bottom.') : kept[1] !== 1 ? TJN('Direkt nach dem Kopf kommt der Basisfall: Was passiert bei n == null? Sonst gibt es eine NullPointerException.', 'Right after the header comes the base case: what happens if n == null? Otherwise there is a NullPointerException.') : TJN('Das return mit dem Ergebnis steht am Ende, nach den rekursiven Aufrufen.', 'The return with the result comes at the end, after the recursive calls.') } : null;
    return [{ f: 'order', ok: okOrder, exp: P.lines.map(l => l.trim()).join('  '), tip: tipOrd }, { f: 'out', ok: okOut, exp: P.extra.map(l => l.trim()).join('  |  '), tip: tipOut }];
  },
  hint: M('Fang mit Kopf und schließender Klammer an. Dann der Basisfall für null, dann die rekursiven Aufrufe, zuletzt das return.', 'Start with the header and the closing brace. Then the base case for null, then the recursive calls, the return last.'),
  sol(I) { const P = TJ_PARSONS[I.v]; return { html: `<div>${codeB(P.lines.join('\n'))}<p class="small">${esc(tx(M('Nicht dazu gehört: ', 'Does not belong: ')))}${P.extra.map(l => `<code>${esc(l.trim())}</code>`).join(', ')}</p></div>` }; } });

const TJ_BUGS = {
  npe: { code: ['static int sum(Node n) {', '    return n.key + sum(n.left) + sum(n.right);', '}'], line: 1, cons: 'npe', fix: ['static int sum(Node n) {', '    if (n == null) return 0;', '    return n.key + sum(n.left) + sum(n.right);', '}'],
    why: TJN('Es fehlt der Basisfall. Spätestens beim leeren Teilbaum unter einem Blatt ist n == null, und n.key wirft eine NullPointerException.', 'The base case is missing. At the latest at the empty subtree below a leaf, n == null, and n.key throws a NullPointerException.') },
  lost: { code: ['static Node insert(Node n, int k) {', '    if (n == null) return new Node(k);', '    if (k < n.key) insert(n.left, k);', '    else if (k > n.key) insert(n.right, k);', '    return n;', '}'], line: [2, 3], cons: 'lost', fix: TJ_INS.ok.slice(0, 6),
    why: TJN('Der Rückgabewert von insert wird weggeworfen. Das neue Objekt entsteht zwar, aber kein Verweis zeigt darauf: Der Baum bleibt, wie er ist.', 'The return value of insert is thrown away. The new object is created, but no reference points to it: the tree stays as it is.') },
  height0: { code: ['static int height(Node n) {', '    if (n == null) return 0;', '    return 1 + Math.max(height(n.left), height(n.right));', '}'], line: 1, cons: 'off', fix: ['static int height(Node n) {', '    if (n == null) return -1;', '    return 1 + Math.max(height(n.left), height(n.right));', '}'],
    why: TJN('Mit 0 im Basisfall hat ein Blatt Höhe 1, und jedes Ergebnis ist um 1 zu groß. Gezählt werden so Knoten statt Kanten.', 'With 0 in the base case a leaf has height 1, and every result is 1 too large. This counts nodes instead of edges.') },
  wrongside: { code: ['static boolean contains(Node n, int k) {', '    if (n == null) return false;', '    if (k == n.key) return true;', '    if (k < n.key) return contains(n.right, k);', '    return contains(n.left, k);', '}'], line: [3, 4], cons: 'off', fix: TJ_CLOZE.contains.parts.map(p => typeof p === 'number' ? TJ_CLOZE.contains.ans[p][0] : p).join('').split('\n'),
    why: TJN('Die Seiten sind vertauscht: Kleinere Schlüssel stehen links. So sucht die Methode auf der falschen Seite und liefert für fast alle vorhandenen Schlüssel false.', 'The sides are swapped: smaller keys are on the left. So the method searches the wrong side and returns false for almost every key that is present.') }
};
const TJ_CONS = [['npe', TJN('NullPointerException', 'NullPointerException')], ['lost', TJN('Neue Schlüssel kommen nie im Baum an', 'New keys never arrive in the tree')], ['off', TJN('Falsches Ergebnis, aber kein Absturz', 'Wrong result, but no crash')], ['loop', TJN('Endlosrekursion (StackOverflowError)', 'Infinite recursion (StackOverflowError)')]];
TEX.push({ id: 'b17', lvl: 3, n: '3.6', topic: 'tree-prog', title: M('Java: Finde den Fehler', 'Java: find the bug'), src: M('typische Fehler in Klausuren', 'typical exam mistakes'),
  gen(R) { return { v: rPick(R, Object.keys(TJ_BUGS)) }; },
  body: (I, s) => {
    const B = TJ_BUGS[I.v], v = s && s.vals.line, res = s && s.res && s.res.find(x => x.f === 'line');
    const lines = [].concat(B.line);
    return `<p>${esc(tx(M('Diese Methode enthält genau einen Fehler (er kann zwei zusammengehörige Zeilen betreffen). Tippe die fehlerhafte Zeile an und wähle, was beim Ausführen passiert.', 'This method contains exactly one bug (it may affect two lines that belong together). Tap the faulty line and choose what happens when it runs.')))}</p>
      <div class="tj-bug" role="radiogroup" aria-label="${lang === 'de' ? 'Zeile' : 'Line'}">${B.code.map((l, k) => `<label class="tj-bl ${res ? (lines.includes(k) ? 'is-bug' : String(k) === v ? 'no' : '') : ''}"><input type="radio" name="tj-${I.v}-line" data-xf="line" value="${k}" ${String(k) === v ? 'checked' : ''}><span class="ln">${k + 1}</span><code>${esc(l) || ' '}</code></label>`).join('')}</div>`;
  },
  fields: () => [{ id: 'cons', lab: M('Was passiert?', 'What happens?'), mc: TJ_CONS }],
  check(I, V) {
    const B = TJ_BUGS[I.v], lines = [].concat(B.line);
    return [{ f: 'line', ok: lines.map(String).includes(V.line), exp: lines.map(k => k + 1).join(lang === 'de' ? ' und ' : ' and ') }, { f: 'cons', ok: V.cons === B.cons, exp: tx(TJ_CONS.find(c => c[0] === B.cons)[1]) }];
  },
  hint: M('Prüfe die drei Stellen, an denen Baum-Methoden fast immer scheitern: den Basisfall (was passiert bei null?), was mit dem Ergebnis der rekursiven Aufrufe geschieht, und ob links und rechts richtig herum sind.', 'Check the three places where tree methods almost always fail: the base case (what happens with null?), what is done with the result of the recursive calls, and whether left and right are the right way round.'),
  sol(I) {
    const B = TJ_BUGS[I.v];
    const anim = I.v === 'npe' ? tpHTML('tj-bug-npe-' + lang, TJM.npe && TJM.npe.lang === lang ? TJM.npe.spec : (TJM.npe = { lang, spec: tjRec(bstBuild([5, 3, 8, 2]), 'npe', 'sum') }).spec)
      : I.v === 'lost' ? tpHTML('tj-bug-lost-' + lang, TJM.lost && TJM.lost.lang === lang ? TJM.lost.spec : (TJM.lost = { lang, spec: tjInsert([50, 30, 70, 20, 40], 35, true) }).spec) : '';
    return { html: `<div><p>${esc(tx(B.why))}</p>${codeB(B.fix.join('\n'))}${anim}</div>` };
  } });

function tjParClick(b) {
  const card = b.closest('[data-tex]'), id = card.dataset.tex, def = txDef(id), st = txSt(id), I = txInst(def).I;
  const ord = st.vals.order ? st.vals.order.split(',').map(Number) : I.order.slice(), out = new Set(st.vals.out ? st.vals.out.split(',').filter(Boolean).map(Number) : []);
  const i = +b.dataset.i, k = ord.indexOf(i), a = b.dataset.xpar;
  if (a === 'up' && k > 0) [ord[k - 1], ord[k]] = [ord[k], ord[k - 1]];
  if (a === 'down' && k < ord.length - 1) [ord[k + 1], ord[k]] = [ord[k], ord[k + 1]];
  if (a === 'out') { if (out.has(i)) out.delete(i); else out.add(i); }
  st.vals.order = ord.join(','); st.vals.out = [...out].join(','); st.res = null; txSave();
  txRerender(id, `[data-xpar="${a}"][data-i="${i}"]:not([disabled])`);
}
