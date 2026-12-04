/* ================= Bäume in Java: code + tree animation, references (boxes and arrows), writing exercises ================= */
const TJN = (de, en) => ({ de, en });

/* ---------- 1) recursion on a tree: code line, current node, waiting calls, return values ---------- */
/* variants: sum | leaves | height | one | npe (missing base case) | path (iterative) */
const TJ_CODE = {
  sum: f => [`static int ${f}(Knoten n) {`, '    if (n == null) return 0;', `    return n.wert + ${f}(n.links) + ${f}(n.rechts);`, '}'],
  leaves: f => [`static int ${f}(Knoten n) {`, '    if (n == null) return 0;', '    if (n.links == null && n.rechts == null) return 1;', `    return ${f}(n.links) + ${f}(n.rechts);`, '}'],
  height: f => [`static int ${f}(Knoten n) {`, '    if (n == null) return -1;', `    return 1 + Math.max(${f}(n.links), ${f}(n.rechts));`, '}'],
  one: f => [`static int ${f}(Knoten n) {`, '    if (n == null) return 0;', '    int c = 0;', '    if ((n.links == null) != (n.rechts == null)) c = 1;', `    return c + ${f}(n.links) + ${f}(n.rechts);`, '}'],
  npe: f => [`static int ${f}(Knoten n) {`, `    return n.wert + ${f}(n.links) + ${f}(n.rechts);`, '}'],
  path: () => ['static int pfad(Knoten wurzel) {', '    int s = 0;', '    Knoten c = wurzel;', '    while (c != null) {', '        s = s + c.wert;', '        if (c.wert % 2 == 0) c = c.links;', '        else c = c.rechts;', '    }', '    return s;', '}']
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
    F.push({ l: [1, 2], v: { s, 'c.wert': c.k }, st: ['pfad(wurzel)'], n: TJN('s = 0, c zeigt auf die Wurzel.', 's = 0, c points to the root.'), viz: pv() });
    while (c) {
      F.push({ l: 3, v: { s, 'c.wert': c.k }, st: ['pfad(wurzel)'], n: TJN(`c != null: Schleife läuft.`, `c != null: the loop runs.`), viz: pv() });
      s += c.k; seen.push(c);
      F.push({ l: 4, v: { s, 'c.wert': c.k }, st: ['pfad(wurzel)'], n: TJN(`s = s + ${c.k} = ${s}`, `s = s + ${c.k} = ${s}`), viz: pv() });
      const even = c.k % 2 === 0, nx = even ? c.l : c.r;
      F.push({ l: even ? 5 : 6, v: { s, 'c.wert': c.k }, st: ['pfad(wurzel)'], n: even ? TJN(`${c.k} ist gerade → c = c.links${nx ? ` (${nx.k})` : ' = null'}.`, `${c.k} is even → c = c.links${nx ? ` (${nx.k})` : ' = null'}.`) : TJN(`${c.k} ist ungerade → c = c.rechts${nx ? ` (${nx.k})` : ' = null'}.`, `${c.k} is odd → c = c.rechts${nx ? ` (${nx.k})` : ' = null'}.`), viz: pv() });
      c = nx;
    }
    F.push({ l: [3, 8], v: { s, c: 'null' }, st: ['pfad(wurzel)'], n: TJN(`c == null: die Schleife endet, Ergebnis s = ${s}.`, `c == null: the loop ends, result s = ${s}.`), viz: pv() });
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
      if (v === 'npe') { crashed = true; push(1, { n: 'null' }, TJN(`${fname}(null): Es gibt keinen Basisfall, also wird sofort n.wert gelesen – aber n ist null. NullPointerException! Das Programm bricht ab.`, `${fname}(null): there is no base case, so n.wert is read at once – but n is null. NullPointerException! The program stops.`), { crash: 1 }); return 0; }
      push(1, { n: 'null' }, TJN(`${fname}(null): leerer Teilbaum unter ${parent.k} (${side === 'l' ? 'links' : 'rechts'}). Basisfall: Ergebnis ${base}.`, `${fname}(null): empty subtree below ${parent.k} (${side === 'l' ? 'left' : 'right'}). Base case: result ${base}.`));
      st.pop(); curNil = null; return base;
    }
    cur = n; curNil = null;
    if (v !== 'npe') push(1, { 'n.wert': n.k }, TJN(`${nm(n)}: n ist nicht null, weiter.`, `${nm(n)}: n is not null, go on.`));
    if (v === 'leaves' && !n.l && !n.r) { push(2, { 'n.wert': n.k }, TJN(`${n.k} hat keine Kinder: ein Blatt, Ergebnis 1.`, `${n.k} has no children: a leaf, result 1.`)); val.set(n, 1); st.pop(); return 1; }
    if (v === 'leaves') push(2, { 'n.wert': n.k }, TJN(`${n.k} hat Kinder, ist also kein Blatt.`, `${n.k} has children, so it is not a leaf.`));
    if (v === 'one') { push(2, { 'n.wert': n.k, c: 0 }, TJN('c = 0', 'c = 0')); const c1 = (!n.l) !== (!n.r) ? 1 : 0; push(3, { 'n.wert': n.k, c: c1 }, c1 ? TJN(`Genau ein Kind fehlt bei ${n.k}: c = 1.`, `Exactly one child is missing at ${n.k}: c = 1.`) : TJN(`Bei ${n.k} fehlen keins oder beide Kinder: c bleibt 0.`, `At ${n.k} no child or both children are missing: c stays 0.`)); }
    push(recLine, { 'n.wert': n.k }, TJN(`${nm(n)} braucht zuerst ${fname}(n.links) – es wartet (hell markiert), ein neuer Aufruf kommt oben auf den Stapel.`, `${nm(n)} first needs ${fname}(n.links) – it waits (lightly marked), a new call goes on top of the stack.`));
    wait.add(n); const a = go(n.l, n, 'l'); if (crashed) return 0;
    cur = n; wait.delete(n);
    push(recLine, { 'n.wert': n.k, [lang === 'de' ? 'links' : 'left']: a }, TJN(`Zurück in ${nm(n)}: links kam ${a}. Jetzt ${fname}(n.rechts).`, `Back in ${nm(n)}: the left side gave ${a}. Now ${fname}(n.rechts).`));
    wait.add(n); const b = go(n.r, n, 'r'); if (crashed) return 0;
    cur = n; wait.delete(n);
    const r = combine(n, a, b); val.set(n, r);
    push(recLine, { 'n.wert': n.k, [lang === 'de' ? 'links' : 'left']: a, [lang === 'de' ? 'rechts' : 'right']: b, return: r }, TJN(`${nm(n)} = ${how(n, a, b)} = ${r}. Der Aufruf ist fertig und verschwindet vom Stapel.`, `${nm(n)} = ${how(n, a, b)} = ${r}. The call is finished and leaves the stack.`));
    st.pop(); return r;
  };
  const res = go(t, null, null);
  if (!crashed) { cur = null; push(null, { [fname + '(wurzel)']: res }, TJN(`Fertig: ${fname}(wurzel) = ${res}. Die Ergebnisse entstehen von unten nach oben, in der Reihenfolge einer Postorder.`, `Done: ${fname}(wurzel) = ${res}. The results arise from the bottom up, in post-order.`)); }
  return { code, frames: F, result: crashed ? 'NPE' : res };
}

/* ---------- 2) references: Knoten objects as boxes, left/right as arrows, null as a slash ---------- */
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
const TJ_INS = { ok: ['static Knoten fuegeEin(Knoten n, int k) {', '    if (n == null) return new Knoten(k);', '    if (k < n.wert) n.links = fuegeEin(n.links, k);', '    else if (k > n.wert) n.rechts = fuegeEin(n.rechts, k);', '    return n;', '}', '', 'wurzel = fuegeEin(wurzel, K);'],
  bug: ['static Knoten fuegeEin(Knoten n, int k) {', '    if (n == null) return new Knoten(k);', '    if (k < n.wert) fuegeEin(n.links, k);', '    else if (k > n.wert) fuegeEin(n.rechts, k);', '    return n;', '}', '', 'fuegeEin(wurzel, K);'] };
function tjInsert(keys, k, bug) {
  const t = bstBuild(keys), fin = bstAdd(tClone(t), k), code = TJ_INS[bug ? 'bug' : 'ok'].map(l => l.replace('K', k)), F = [], st = ['main'];
  const fr = (l, cur, note, extra = {}) => { const sn = tClone(t), ex = extra.extra; F.push({ l, v: extra.v || {}, st: st.slice(), n: note, viz: () => tjMemSVG(sn, { layout: fin, cur, tags: extra.tags || { [t.k]: ['wurzel'] }, extra: ex, field: extra.field }) }); };
  const path = []; let c = t; while (c) { path.push(c); c = k < c.k ? c.l : c.r; }
  const nn = tN(k);
  fr(7, null, bug ? TJN(`Aufruf fuegeEin(wurzel, ${k}) – aber das Ergebnis wird nirgends gespeichert.`, `Call fuegeEin(wurzel, ${k}) – but the result is stored nowhere.`) : TJN(`Aufruf: wurzel = fuegeEin(wurzel, ${k}). Das Ergebnis wird wieder in wurzel gespeichert.`, `Call: wurzel = fuegeEin(wurzel, ${k}). The result is stored in wurzel again.`));
  path.forEach((n, d) => {
    st.push(`fuegeEin(${n.k}, ${k})`);
    const tags = { [t.k]: ['wurzel'] }; tags[n.k] = (tags[n.k] || []).concat('n');
    fr(1, n.k, TJN(`n zeigt auf das Objekt ${n.k}, also nicht null.`, `n points to the object ${n.k}, so not null.`), { tags, v: { 'n.wert': n.k, k } });
    const left = k < n.k;
    fr(left ? 2 : 3, n.k, TJN(`${k} ${left ? '<' : '>'} ${n.k}: weiter mit n.${left ? 'links' : 'rechts'}${(left ? n.l : n.r) ? ` (Objekt ${(left ? n.l : n.r).k})` : ' – dort ist null'}.`, `${k} ${left ? '<' : '>'} ${n.k}: continue with n.${left ? 'links' : 'rechts'}${(left ? n.l : n.r) ? ` (object ${(left ? n.l : n.r).k})` : ' – which is null'}.`), { tags, v: { 'n.wert': n.k, k }, field: { k: n.k, side: left ? 'l' : 'r' } });
  });
  st.push(`fuegeEin(null, ${k})`);
  fr(1, null, TJN(`n ist null: return new Knoten(${k}). Ein neues Objekt entsteht – noch zeigt kein Verweis darauf.`, `n is null: return new Knoten(${k}). A new object is created – no reference points to it yet.`), { extra: { node: nn, linked: false }, v: { n: 'null', k } });
  st.pop();
  const last = path[path.length - 1], side = k < last.k ? 'l' : 'r';
  if (bug) {
    fr(side === 'l' ? 2 : 3, last.k, TJN(`Zurück in fuegeEin(${last.k}, ${k}): Der Rückgabewert (das neue Objekt) wird nicht zugewiesen. n.${side === 'l' ? 'links' : 'rechts'} bleibt null.`, `Back in fuegeEin(${last.k}, ${k}): the return value (the new object) is not assigned. n.${side === 'l' ? 'links' : 'rechts'} stays null.`), { extra: { node: nn, linked: false, lost: true }, field: { k: last.k, side }, tags: { [t.k]: ['wurzel'], [last.k]: last.k === t.k ? ['wurzel', 'n'] : ['n'] } });
    for (let d = path.length - 1; d >= 0; d--) { st.pop(); }
    fr(7, null, TJN(`Fertig – aber ${k} fehlt im Baum. Auf das neue Objekt zeigt kein Verweis mehr; der Garbage Collector räumt es weg. Die Lösung: n.links = fuegeEin(n.links, k).`, `Done – but ${k} is missing from the tree. No reference points to the new object any more; the garbage collector removes it. The fix: n.links = fuegeEin(n.links, k).`), { extra: { node: nn, linked: false, lost: true } });
    return { code, frames: F };
  }
  (side === 'l' ? (last.l = nn) : (last.r = nn));
  fr(side === 'l' ? 2 : 3, last.k, TJN(`Zurück in fuegeEin(${last.k}, ${k}): n.${side === 'l' ? 'links' : 'rechts'} = (neues Objekt). Jetzt zeigt ein Pfeil auf ${k} – es hängt im Baum.`, `Back in fuegeEin(${last.k}, ${k}): n.${side === 'l' ? 'links' : 'rechts'} = (new object). Now an arrow points to ${k} – it is part of the tree.`), { field: { k: last.k, side }, tags: { [t.k]: ['wurzel'], [last.k]: last.k === t.k ? ['wurzel', 'n'] : ['n'] } });
  for (let d = path.length - 1; d >= 0; d--) {
    const n = path[d];
    fr(4, n.k, TJN(`return n: fuegeEin(${n.k}, ${k}) gibt das Objekt ${n.k} zurück.`, `return n: fuegeEin(${n.k}, ${k}) returns the object ${n.k}.`), { tags: { [t.k]: ['wurzel'], [n.k]: n.k === t.k ? ['wurzel', 'n'] : ['n'] } });
    st.pop();
    if (d > 0) { const p = path[d - 1], s2 = k < p.k ? 'l' : 'r'; fr(s2 === 'l' ? 2 : 3, p.k, TJN(`Zurück in fuegeEin(${p.k}, ${k}): n.${s2 === 'l' ? 'links' : 'rechts'} = Objekt ${n.k}. Das stand vorher schon da – die Zuweisung ändert hier nichts, schadet aber auch nicht.`, `Back in fuegeEin(${p.k}, ${k}): n.${s2 === 'l' ? 'links' : 'rechts'} = object ${n.k}. That was there before – the assignment changes nothing here, but does no harm either.`), { field: { k: p.k, side: s2 }, tags: { [t.k]: ['wurzel'], [p.k]: p.k === t.k ? ['wurzel', 'n'] : ['n'] } }); }
  }
  fr(7, null, TJN(`wurzel = Objekt ${t.k}: Die Wurzel bleibt dieselbe, ${k} hängt jetzt richtig im Baum.`, `wurzel = object ${t.k}: the root stays the same, ${k} now hangs correctly in the tree.`));
  return { code, frames: F };
}
const TJM = { k: 35, bug: false };
const TJ_KEYS = [50, 30, 70, 20, 40, 60];
function trMem() {
  const el = document.getElementById('tr-mem'); if (!el) return;
  const de = lang === 'de', id = `tj-mem-${TJM.k}-${TJM.bug ? 1 : 0}-${lang}`;
  TJM.cache = TJM.cache && TJM.cache.id === id ? TJM.cache : { id, spec: tjInsert(TJ_KEYS, TJM.k, TJM.bug) };
  el.innerHTML = `<div class="sld-ctrl"><label class="f"><span>${de ? 'Neuer Schlüssel' : 'New key'}</span><select data-tjkey>${[35, 65, 10, 45].map(k => `<option ${k === TJM.k ? 'selected' : ''}>${k}</option>`).join('')}</select></label>
    <div class="dl-seg" role="radiogroup" aria-label="${de ? 'Version' : 'Version'}"><button type="button" role="radio" aria-checked="${!TJM.bug}" class="${!TJM.bug ? 'on' : ''}" data-tjbug="0">${de ? 'richtig: n.links = fuegeEin(…)' : 'correct: n.links = fuegeEin(…)'}</button><button type="button" role="radio" aria-checked="${TJM.bug}" class="${TJM.bug ? 'on' : ''}" data-tjbug="1">${de ? 'Fehler: nur fuegeEin(…)' : 'bug: just fuegeEin(…)'}</button></div></div>
    <p class="small muted">${de ? 'Jedes Kästchen ist ein Knoten-Objekt: links der Schlüssel, dann die Felder links und rechts. Ein Punkt mit Pfeil ist ein Verweis, ein Schrägstrich bedeutet null.' : 'Every box is a Knoten object: the key on the left, then the fields links (left) and rechts (right). A dot with an arrow is a reference, a slash means null.'}</p>
    ${tpHTML(id, TJM.cache.spec)}`;
}
function trSumAnim() {
  const el = document.getElementById('tr-sum'); if (!el) return;
  const id = 'tj-sum-' + lang;
  TJM.sum = TJM.sum && TJM.sum.id === id ? TJM.sum : { id, spec: tjRec(bstBuild([5, 3, 8, 2, 4, 9]), 'sum', 'summe') };
  el.innerHTML = tpHTML(id, TJM.sum.spec);
}

/* ---------- 3) writing exercises: cloze, Parsons problem, find the bug ---------- */
const nrm = s => String(s ?? '').replace(/\s+/g, '').replace(/−/g, '-');
const TJ_CLOZE = {
  size: { name: M('anzahl: Anzahl der Knoten', 'anzahl: number of nodes'), parts: ['static int anzahl(Knoten n) {\n    if (n == ', 0, ') return ', 1, ';\n    return ', 2, ' + anzahl(n.links) + anzahl(', 3, ');\n}'], ans: [['null'], ['0'], ['1'], ['n.rechts']],
    tips: [{ k: 1, v: '1', t: TJN('Der leere Baum hat 0 Knoten, nicht 1.', 'The empty tree has 0 nodes, not 1.') }, { k: 2, v: '0', t: TJN('Der Knoten n selbst zählt mit: 1 + …', 'The node n itself counts too: 1 + …') }, { k: 3, v: 'n.links', t: TJN('Zweimal links? Der rechte Teilbaum würde nie gezählt.', 'Left twice? The right subtree would never be counted.') }] },
  height: { name: M('hoehe: Höhe in Kanten', 'hoehe: height in edges'), parts: ['static int hoehe(Knoten n) {\n    if (n == null) return ', 0, ';\n    return ', 1, ' + Math.', 2, '(hoehe(n.links), hoehe(', 3, '));\n}'], ans: [['-1'], ['1'], ['max'], ['n.rechts']],
    tips: [{ k: 0, v: '0', t: TJN('Mit 0 hätte ein Blatt Höhe 1. Damit ein Blatt Höhe 0 hat, liefert der leere Baum −1.', 'With 0 a leaf would have height 1. For a leaf to have height 0, the empty tree returns −1.') }, { k: 2, v: 'min', t: TJN('Die Höhe folgt dem längsten Weg nach unten: max, nicht min.', 'The height follows the longest path down: max, not min.') }] },
  contains: { name: M('enthaelt: Suche im Suchbaum', 'enthaelt: search in a search tree'), parts: ['static boolean enthaelt(Knoten n, int k) {\n    if (n == null) return ', 0, ';\n    if (k == n.wert) return ', 1, ';\n    if (k < n.wert) return enthaelt(', 2, ', k);\n    return enthaelt(', 3, ', k);\n}'], ans: [['false'], ['true'], ['n.links'], ['n.rechts']],
    tips: [{ k: 0, v: 'true', t: TJN('Ist der Teilbaum leer, kann k nicht darin sein: false.', 'If the subtree is empty, k cannot be in it: false.') }, { k: 2, v: 'n.rechts', t: TJN('Kleinere Schlüssel stehen im Suchbaum links.', 'Smaller keys are on the left in a search tree.') }] },
  leaves: { name: M('blaetter: Anzahl der Blätter', 'blaetter: number of leaves'), parts: ['static int blaetter(Knoten n) {\n    if (n == null) return ', 0, ';\n    if (n.links == null ', 1, ' n.rechts == null) return ', 2, ';\n    return blaetter(n.links) + blaetter(', 3, ');\n}'], ans: [['0'], ['&&'], ['1'], ['n.rechts']],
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
  insert: { name: M('fuegeEin: Einfügen in einen Suchbaum', 'fuegeEin: insert into a search tree'), lines: ['static Knoten fuegeEin(Knoten n, int k) {', '    if (n == null) return new Knoten(k);', '    if (k < n.wert) n.links = fuegeEin(n.links, k);', '    else if (k > n.wert) n.rechts = fuegeEin(n.rechts, k);', '    return n;', '}'], extra: ['    if (k < n.wert) fuegeEin(n.links, k);', '    return null;'] },
  sum: { name: M('summe: Summe aller Schlüssel', 'summe: sum of all keys'), lines: ['static int summe(Knoten n) {', '    if (n == null) return 0;', '    int l = summe(n.links);', '    int r = summe(n.rechts);', '    return n.wert + l + r;', '}'], extra: ['    if (n.links == null) return n.wert;'], free: [[2, 3]] },
  leaves: { name: M('blaetter: Anzahl der Blätter', 'blaetter: number of leaves'), lines: ['static int blaetter(Knoten n) {', '    if (n == null) return 0;', '    if (n.links == null && n.rechts == null) return 1;', '    return blaetter(n.links) + blaetter(n.rechts);', '}'], extra: ['    if (n.links == null || n.rechts == null) return 1;'] }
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
    const tipOut = usedBad.length ? { m: I.v === 'insert' && usedBad.includes(100) ? TJN('„fuegeEin(n.links, k);“ ohne Zuweisung verliert das neue Objekt – der Baum ändert sich nie.', '“fuegeEin(n.links, k);” without an assignment loses the new object – the tree never changes.') : I.v === 'leaves' ? TJN('Mit || wäre jeder Knoten mit nur einem Kind ein „Blatt“.', 'With || every node with only one child would be a “leaf”.') : TJN('Diese Zeile würde einen Teil des Baums überspringen.', 'This line would skip part of the tree.') } : null;
    const first = kept[0], last = kept[kept.length - 1];
    const tipOrd = !okOrder ? { m: first !== 0 ? TJN('Ganz oben steht der Methodenkopf, ganz unten die schließende Klammer.', 'The method header goes at the very top, the closing brace at the very bottom.') : kept[1] !== 1 ? TJN('Direkt nach dem Kopf kommt der Basisfall: Was passiert bei n == null? Sonst gibt es eine NullPointerException.', 'Right after the header comes the base case: what happens if n == null? Otherwise there is a NullPointerException.') : TJN('Das return mit dem Ergebnis steht am Ende, nach den rekursiven Aufrufen.', 'The return with the result comes at the end, after the recursive calls.') } : null;
    return [{ f: 'order', ok: okOrder, exp: P.lines.map(l => l.trim()).join('  '), tip: tipOrd }, { f: 'out', ok: okOut, exp: P.extra.map(l => l.trim()).join('  |  '), tip: tipOut }];
  },
  hint: M('Fang mit Kopf und schließender Klammer an. Dann der Basisfall für null, dann die rekursiven Aufrufe, zuletzt das return.', 'Start with the header and the closing brace. Then the base case for null, then the recursive calls, the return last.'),
  sol(I) { const P = TJ_PARSONS[I.v]; return { html: `<div>${codeB(P.lines.join('\n'))}<p class="small">${esc(tx(M('Nicht dazu gehört: ', 'Does not belong: ')))}${P.extra.map(l => `<code>${esc(l.trim())}</code>`).join(', ')}</p></div>` }; } });

const TJ_BUGS = {
  npe: { code: ['static int summe(Knoten n) {', '    return n.wert + summe(n.links) + summe(n.rechts);', '}'], line: 1, cons: 'npe', fix: ['static int summe(Knoten n) {', '    if (n == null) return 0;', '    return n.wert + summe(n.links) + summe(n.rechts);', '}'],
    why: TJN('Es fehlt der Basisfall. Spätestens beim leeren Teilbaum unter einem Blatt ist n == null, und n.wert wirft eine NullPointerException.', 'The base case is missing. At the latest at the empty subtree below a leaf, n == null, and n.wert throws a NullPointerException.') },
  lost: { code: ['static Knoten fuegeEin(Knoten n, int k) {', '    if (n == null) return new Knoten(k);', '    if (k < n.wert) fuegeEin(n.links, k);', '    else if (k > n.wert) fuegeEin(n.rechts, k);', '    return n;', '}'], line: [2, 3], cons: 'lost', fix: TJ_INS.ok.slice(0, 6),
    why: TJN('Der Rückgabewert von fuegeEin wird weggeworfen. Das neue Objekt entsteht zwar, aber kein Verweis zeigt darauf: Der Baum bleibt, wie er ist.', 'The return value of fuegeEin is thrown away. The new object is created, but no reference points to it: the tree stays as it is.') },
  height0: { code: ['static int hoehe(Knoten n) {', '    if (n == null) return 0;', '    return 1 + Math.max(hoehe(n.links), hoehe(n.rechts));', '}'], line: 1, cons: 'off', fix: ['static int hoehe(Knoten n) {', '    if (n == null) return -1;', '    return 1 + Math.max(hoehe(n.links), hoehe(n.rechts));', '}'],
    why: TJN('Mit 0 im Basisfall hat ein Blatt Höhe 1, und jedes Ergebnis ist um 1 zu groß. Gezählt werden so Knoten statt Kanten.', 'With 0 in the base case a leaf has height 1, and every result is 1 too large. This counts nodes instead of edges.') },
  wrongside: { code: ['static boolean enthaelt(Knoten n, int k) {', '    if (n == null) return false;', '    if (k == n.wert) return true;', '    if (k < n.wert) return enthaelt(n.rechts, k);', '    return enthaelt(n.links, k);', '}'], line: [3, 4], cons: 'off', fix: TJ_CLOZE.contains.parts.map(p => typeof p === 'number' ? TJ_CLOZE.contains.ans[p][0] : p).join('').split('\n'),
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
    const anim = I.v === 'npe' ? tpHTML('tj-bug-npe-' + lang, TJM.npe && TJM.npe.lang === lang ? TJM.npe.spec : (TJM.npe = { lang, spec: tjRec(bstBuild([5, 3, 8, 2]), 'npe', 'summe') }).spec)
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

/* ---------- 4) the common recipe: same four parts in every method ---------- */
const TJ_RZP = { b: TJN('Basisfall: leerer Baum', 'base case: empty tree'), l: TJN('Aufruf links', 'call on the left'), r: TJN('Aufruf rechts', 'call on the right'), c: TJN('Kombination', 'combination') };
const TJ_RZ = [
  { name: 'summe', what: TJN('Summe aller Werte', 'sum of all values'), how: TJN('eigener Wert + beide Teilsummen', 'own value + both partial sums'),
    code: ['static int summe(Knoten n) {', '    «b:if (n == null) return 0;»', '    «l:int l = summe(n.links);»', '    «r:int r = summe(n.rechts);»', '    «c:return n.wert + l + r;»', '}'] },
  { name: 'anzahl', what: TJN('Anzahl der Knoten', 'number of nodes'), how: TJN('1 für diesen Knoten + beide Anzahlen', '1 for this node + both counts'),
    code: ['static int anzahl(Knoten n) {', '    «b:if (n == null) return 0;»', '    «l:int l = anzahl(n.links);»', '    «r:int r = anzahl(n.rechts);»', '    «c:return 1 + l + r;»', '}'] },
  { name: 'hoehe', what: TJN('Höhe (in Kanten)', 'height (in edges)'), how: TJN('1 Kante nach unten + die größere Höhe', '1 edge down + the larger height'),
    code: ['static int hoehe(Knoten n) {', '    «b:if (n == null) return -1;»', '    «l:int l = hoehe(n.links);»', '    «r:int r = hoehe(n.rechts);»', '    «c:return 1 + Math.max(l, r);»', '}'] },
  { name: 'blaetter', what: TJN('Anzahl der Blätter', 'number of leaves'), how: TJN('ein Blatt zählt 1, sonst nur die Summe beider Seiten', 'a leaf counts 1, otherwise just the sum of both sides'), extra: TJN('Zweiter Basisfall: Ein Blatt beantwortet die Frage selbst.', 'Second base case: a leaf answers the question itself.'),
    code: ['static int blaetter(Knoten n) {', '    «b:if (n == null) return 0;»', '    «b:if (n.links == null && n.rechts == null) return 1;»', '    «l:int l = blaetter(n.links);»', '    «r:int r = blaetter(n.rechts);»', '    «c:return l + r;»', '}'] },
  { name: 'enthaelt', what: TJN('Suche im Suchbaum', 'search in a search tree'), how: TJN('gefunden – oder nur die passende Seite fragen', 'found – or ask only the matching side'), extra: TJN('Variante: Im Suchbaum entscheidet der Vergleich, welche Seite gefragt wird. Die andere fällt weg, kombiniert wird nichts.', 'Variation: in a search tree the comparison decides which side is asked. The other one is dropped, nothing is combined.'),
    code: ['static boolean enthaelt(Knoten n, int k) {', '    «b:if (n == null) return false;»', '    «c:if (k == n.wert) return true;»', '    «l:if (k < n.wert) return enthaelt(n.links, k);»', '    «r:return enthaelt(n.rechts, k);»', '}'] }
];
const tjRzLine = s => esc(s).replace(/«([blrc]):(.*?)»/g, (_, c, t) => `<span class="rzs ${c}">${t}</span>`);
/* the student's own method: three choices, checked with small unit tests */
const TJ_RZB = { base: ['0', '1', '-1', 'Integer.MIN_VALUE'], own: ['n.wert', '1', '(n.wert % 2 == 0 ? 1 : 0)', '(n.links != null && n.rechts != null ? 1 : 0)'], comb: ['+', '*', 'max'] };
const TJ_RZT = {
  gerade: { what: TJN('Wie viele Werte im Baum sind gerade?', 'How many values in the tree are even?'), ans: { base: '0', own: '(n.wert % 2 == 0 ? 1 : 0)', comb: '+' } },
  maximum: { what: TJN('Welcher Wert ist der größte? (Für den leeren Baum soll der kleinste int-Wert herauskommen.)', 'Which value is the largest? (The empty tree should give the smallest int value.)'), ans: { base: 'Integer.MIN_VALUE', own: 'n.wert', comb: 'max' } },
  zweiKinder: { what: TJN('Wie viele Knoten haben zwei Kinder?', 'How many nodes have two children?'), ans: { base: '0', own: '(n.links != null && n.rechts != null ? 1 : 0)', comb: '+' } },
  produkt: { what: TJN('Was ist das Produkt aller Werte?', 'What is the product of all values?'), ans: { base: '1', own: 'n.wert', comb: '*' } }
};
const TJ_RZ_TREES = [[5, 3, 8, 2, 4, 9], [7], [6, 4, 10, 1, 12], [-3, -7, -1], []];
function tjRzEval(t, ch) {
  const bv = { '0': 0, '1': 1, '-1': -1, 'Integer.MIN_VALUE': -2147483648 }[ch.base];
  const ov = n => ({ 'n.wert': n.k, '1': 1, '(n.wert % 2 == 0 ? 1 : 0)': n.k % 2 === 0 ? 1 : 0, '(n.links != null && n.rechts != null ? 1 : 0)': n.l && n.r ? 1 : 0 })[ch.own];
  const go = n => { if (!n) return bv; const o = ov(n), l = go(n.l), r = go(n.r); return ch.comb === '+' ? o + l + r : ch.comb === '*' ? o * l * r : Math.max(o, Math.max(l, r)); };
  return go(t);
}
const tjRzComb = c => c === 'max' ? 'Math.max(«o», Math.max(l, r))' : `«o» ${c} l ${c} r`;
function tjRzCode(name, ch) {
  const ret = tjRzComb(ch.comb).replace('«o»', ch.own);
  return [`static int ${name}(Knoten n) {`, `    «b:if (n == null) return ${ch.base};»`, `    «l:int l = ${name}(n.links);»`, `    «r:int r = ${name}(n.rechts);»`, `    «c:return ${ret};»`, '}'];
}
TJM.rz = { task: 'gerade', base: '', own: '', comb: '', res: null, f: null };
function trRezept() {
  const el = document.getElementById('tr-rezept'); if (!el) return;
  const de = lang === 'de', Z = TJM.rz, T = TJ_RZT[Z.task];
  const legend = ['b', 'l', 'r', 'c'].map(c => `<button type="button" class="rz-chip ${c} ${Z.f === c ? 'on' : ''}" data-rzf="${c}" aria-pressed="${Z.f === c}"><i></i>${esc(tx(TJ_RZP[c]))}</button>`).join('');
  const cards = TJ_RZ.map(m => `<div class="rz-card"><div class="rz-h"><b class="mono">${m.name}</b><span>${esc(tx(m.what))}</span></div><pre class="code rz-code">${m.code.map(tjRzLine).join('\n')}</pre><p class="small"><span class="rzs c rz-mini">${esc(de ? 'kombiniert' : 'combines')}</span> ${esc(tx(m.how))}</p>${m.extra ? `<p class="small muted">${esc(tx(m.extra))}</p>` : ''}</div>`).join('');
  const sel = (k, lab) => `<label class="f"><span>${lab}</span><select data-rzb="${k}"><option value="">–</option>${TJ_RZB[k].map(o => `<option value="${esc(o)}" ${Z[k] === o ? 'selected' : ''}>${esc(k === 'comb' ? (o === 'max' ? 'Math.max(…)' : `… ${o} … ${o} …`) : o)}</option>`).join('')}</select></label>`;
  let out = '';
  if (Z.res && Z.res.inc) out = `<div class="fb info">${esc(de ? 'Wähle in allen drei Feldern etwas aus.' : 'Choose something in all three fields.')}</div>`;
  else if (Z.res) {
    const R = Z.res, okAll = R.tests.every(x => x.ok);
    out = `<pre class="code rz-code">${tjRzCode(Z.task, Z).map(tjRzLine).join('\n')}</pre>
      <table class="tbl rz-tests"><thead><tr><th>${de ? 'Testbaum (Einfügereihenfolge)' : 'test tree (insertion order)'}</th><th>${de ? 'dein Ergebnis' : 'your result'}</th><th>${de ? 'erwartet' : 'expected'}</th><th></th></tr></thead><tbody>${R.tests.map(x => `<tr class="${x.ok ? 'yes' : 'no'}"><td class="mono">${x.keys.length ? x.keys.join(', ') : (de ? 'leer (null)' : 'empty (null)')}</td><td class="mono">${x.got}</td><td class="mono">${x.exp}</td><td>${x.ok ? '✓' : '✗'}</td></tr>`).join('')}</tbody></table>
      <div class="fb ${okAll ? 'ok' : 'bad'}">${okAll ? esc(de ? 'Alle Tests bestanden. Genau so baust du jede neue Baum-Methode: vier Teile, drei Entscheidungen.' : 'All tests passed. This is how you build any new tree method: four parts, three decisions.') : esc(R.tip)}</div>`;
  }
  el.innerHTML = `<div class="rz-legend" role="group" aria-label="${de ? 'Teile hervorheben' : 'Highlight parts'}">${legend}</div>
    <div class="rz-grid ${Z.f ? 'rzf-' + Z.f : ''}">${cards}</div>
    <div class="rz-you"><h4>${de ? 'Jetzt du: eine neue Methode nach dem Rezept' : 'Your turn: a new method from the recipe'}</h4>
      <div class="sld-ctrl"><label class="f"><span>${de ? 'Aufgabe' : 'Task'}</span><select data-rzb="task">${Object.keys(TJ_RZT).map(k => `<option value="${k}" ${k === Z.task ? 'selected' : ''}>${k}</option>`).join('')}</select></label></div>
      <p><b class="mono">${Z.task}</b>: ${esc(tx(T.what))}</p>
      <div class="rz-sel">${sel('base', `<span class="rzs b">1</span> ${de ? 'Was liefert der leere Baum?' : 'What does the empty tree return?'}`)}${sel('own', `<span class="rzs c">2</span> ${de ? 'Was trägt der Knoten selbst bei?' : 'What does the node itself contribute?'}`)}${sel('comb', `<span class="rzs c">3</span> ${de ? 'Wie wird mit l und r verbunden?' : 'How is it joined with l and r?'}`)}</div>
      <div class="row"><button type="button" class="btn primary" data-rza="test">${de ? 'Zusammensetzen und testen' : 'Assemble and test'}</button></div>
      <div aria-live="polite">${out}</div></div>`;
}
function tjRzTest() {
  const Z = TJM.rz, T = TJ_RZT[Z.task], de = lang === 'de';
  if (!Z.base || !Z.own || !Z.comb) { Z.res = { inc: true }; return; }
  const tests = TJ_RZ_TREES.map(keys => { const t = keys.length ? bstBuild(keys) : null, got = tjRzEval(t, Z), exp = tjRzEval(t, T.ans); return { keys, got, exp, ok: got === exp }; });
  let tip = '';
  if (Z.base !== T.ans.base) tip = T.ans.base === 'Integer.MIN_VALUE' ? (de ? 'Basisfall: Beim Maximum darf der leere Baum nie gewinnen. 0 wäre falsch, wenn alle Werte negativ sind – darum der kleinste int-Wert.' : 'Base case: for the maximum, the empty tree must never win. 0 would be wrong if all values are negative – hence the smallest int value.') : T.ans.base === '1' ? (de ? 'Basisfall: Beim Produkt ist 1 das neutrale Element. Mit 0 wäre jedes Produkt 0.' : 'Base case: for a product, 1 is the neutral element. With 0 every product would be 0.') : (de ? 'Basisfall: Im leeren Baum gibt es nichts zu zählen – also 0.' : 'Base case: there is nothing to count in an empty tree – so 0.');
  else if (Z.own !== T.ans.own) tip = de ? 'Beitrag des Knotens: Frag dich, was dieser eine Knoten zur Antwort beiträgt, wenn du die Teilbäume ganz vergisst.' : 'Contribution of the node: ask what this one node adds to the answer if you forget the subtrees entirely.';
  else if (Z.comb !== T.ans.comb) tip = de ? 'Kombination: Zählen und Summieren heißt +, ein Produkt heißt *, das Größte findet Math.max.' : 'Combination: counting and summing means +, a product means *, the largest is found by Math.max.';
  Z.res = { tests, tip };
}

/* ---------- 5) the complete series in Java, with the lecture's names ---------- */
const TJ_SER = {
  klasse: [
    ['class Knoten {', 'ein Knoten: Wert und zwei Verweise', 'a node: value and two references'],
    ['    int wert;', 'Name wie in der Vorlesung (II.3.2)', 'name as in the lecture (II.3.2)'],
    ['    Knoten links, rechts;', 'null = kein Kind auf dieser Seite', 'null = no child on this side'],
    ['    Knoten(int wert) { this.wert = wert; }', 'neuer Knoten, noch ohne Kinder', 'new node, no children yet'],
    ['}', ''], [''],
    ['public class Baum {', 'der ganze Baum: kennt nur seine Wurzel', 'the whole tree: it only knows its root'],
    ['    private Knoten wurzel;', 'private: von außen nicht erreichbar (Datenkapselung)', 'private: not reachable from outside (encapsulation)'], [''],
    ['    public Baum() { wurzel = null; }', 'ein neuer Baum ist leer', 'a new tree is empty'],
    ['    public boolean istLeer() { return wurzel == null; }', ''], [''],
    ['    public void fuegeEin(int k) {', 'öffentliche Methode: ruft die Hilfsmethode mit der Wurzel auf', 'public method: calls the helper with the root'],
    ['        wurzel = fuegeEin(wurzel, k);', 'Ergebnis wieder speichern – die Wurzel kann sich ändern', 'store the result again – the root may change'],
    ['    }', ''],
    ['    private static Knoten fuegeEin(Knoten n, int k) { … }', 'rekursive Hilfsmethode (Reiter „Einfügen“)', 'recursive helper (tab “Insert”)'], [''],
    ['    public static void main(String[] args) {', 'ausprobieren', 'try it out'],
    ['        Baum b = new Baum();', ''],
    ['        int[] werte = {5, 3, 8, 2, 4, 9};', ''],
    ['        for (int x : werte) b.fuegeEin(x);', 'der Beispielbaum von oben', 'the example tree from above'],
    ['        b.druckeInorder();', 'Ausgabe: 2 3 4 5 8 9 (sortiert!)', 'output: 2 3 4 5 8 9 (sorted!)'],
    ['        b.loesche(5);', 'die Wurzel löschen: Fall 3', 'delete the root: case 3'],
    ['        b.druckePreorder();', 'Ausgabe: 8 3 2 4 9', 'output: 8 3 2 4 9'],
    ['    }', ''],
    ['}', '']
  ],
  durch: [
    ['public void druckePreorder()  { preorder(wurzel);  System.out.println(); }', 'öffentlich: starten an der Wurzel,', 'public: they start at the root,'],
    ['public void druckeInorder()   { inorder(wurzel);   System.out.println(); }', 'am Ende ein Zeilenumbruch', 'with a line break at the end'],
    ['public void druckePostorder() { postorder(wurzel); System.out.println(); }', ''], [''],
    ['private static void preorder(Knoten n) {', 'Knoten – links – rechts', 'node – left – right'],
    ['    if (n == null) return;', 'leerer Teilbaum: nichts ausgeben', 'empty subtree: print nothing'],
    ['    System.out.print(n.wert + " ");', 'ZUERST der Knoten', 'FIRST the node'],
    ['    preorder(n.links);', ''],
    ['    preorder(n.rechts);', ''],
    ['}', ''], [''],
    ['private static void inorder(Knoten n) {', 'links – Knoten – rechts', 'left – node – right'],
    ['    if (n == null) return;', ''],
    ['    inorder(n.links);', ''],
    ['    System.out.print(n.wert + " ");', 'der Knoten in der MITTE: im Suchbaum sortiert', 'the node in the MIDDLE: sorted in a search tree'],
    ['    inorder(n.rechts);', ''],
    ['}', ''], [''],
    ['private static void postorder(Knoten n) {', 'links – rechts – Knoten', 'left – right – node'],
    ['    if (n == null) return;', ''],
    ['    postorder(n.links);', ''],
    ['    postorder(n.rechts);', ''],
    ['    System.out.print(n.wert + " ");', 'der Knoten ZULETZT', 'the node LAST'],
    ['}', '']
  ],
  suche: [
    ['public boolean enthaelt(int k) {', 'öffentlich: true oder false', 'public: true or false'],
    ['    return suche(wurzel, k) != null;', ''],
    ['}', ''], [''],
    ['private static Knoten suche(Knoten n, int k) {', 'liefert den Knoten mit Wert k oder null', 'returns the node with value k or null'],
    ['    if (n == null || n.wert == k) return n;', 'leer (nicht da) oder gefunden: fertig', 'empty (not there) or found: done'],
    ['    if (k < n.wert) return suche(n.links, k);', 'kleiner: nur links weitersuchen', 'smaller: only search on the left'],
    ['    return suche(n.rechts, k);', 'größer: nur rechts weitersuchen', 'larger: only search on the right'],
    ['}', '']
  ],
  einfRek: [
    ['private static Knoten fuegeEin(Knoten n, int k) {', 'gibt die (evtl. neue) Wurzel des Teilbaums zurück', 'returns the (possibly new) root of the subtree'],
    ['    if (n == null) return new Knoten(k);', 'freier Platz: neues Blatt', 'free spot: a new leaf'],
    ['    if (k < n.wert) n.links = fuegeEin(n.links, k);', 'Ergebnis wieder anhängen!', 're-attach the result!'],
    ['    else if (k > n.wert) n.rechts = fuegeEin(n.rechts, k);', ''],
    ['    return n;', 'gleich: nichts tun', 'equal: do nothing'],
    ['}', '']
  ],
  einfIt: [
    ['public void fuegeEinIterativ(int k) {', 'ohne Rekursion: eine Schleife läuft nach unten', 'without recursion: a loop walks down'],
    ['    Knoten neu = new Knoten(k);', ''],
    ['    if (wurzel == null) { wurzel = neu; return; }', 'leerer Baum: neu wird die Wurzel', 'empty tree: neu becomes the root'],
    ['    Knoten n = wurzel;', 'n wandert von der Wurzel nach unten', 'n walks down from the root'],
    ['    while (true) {', ''],
    ['        if (k < n.wert) {', ''],
    ['            if (n.links == null) { n.links = neu; return; }', 'Platz frei: direkt anhängen', 'spot free: attach directly'],
    ['            n = n.links;', 'sonst einen Schritt nach links', 'otherwise one step to the left'],
    ['        } else if (k > n.wert) {', ''],
    ['            if (n.rechts == null) { n.rechts = neu; return; }', ''],
    ['            n = n.rechts;', ''],
    ['        } else {', ''],
    ['            return;', 'schon vorhanden', 'already there'],
    ['        }', ''],
    ['    }', ''],
    ['}', '']
  ],
  loesch: [
    ['public void loesche(int k) {', ''],
    ['    wurzel = loesche(wurzel, k);', 'auch die Wurzel kann verschwinden', 'the root can disappear too'],
    ['}', ''], [''],
    ['private static Knoten loesche(Knoten n, int k) {', 'gibt die neue Wurzel des Teilbaums zurück', 'returns the new root of the subtree'],
    ['    if (n == null) return null;', 'k ist nicht im Baum', 'k is not in the tree'],
    ['    if (k < n.wert) {', ''],
    ['        n.links = loesche(n.links, k);', 'links löschen und wieder anhängen', 'delete on the left and re-attach'],
    ['        return n;', ''],
    ['    }', ''],
    ['    if (k > n.wert) {', ''],
    ['        n.rechts = loesche(n.rechts, k);', ''],
    ['        return n;', ''],
    ['    }', ''],
    ['', 'gefunden: n.wert == k', 'found: n.wert == k'],
    ['    if (n.links == null) return n.rechts;', 'Fall 1 und 2: kein Kind oder nur rechts – das Kind rückt nach', 'cases 1 and 2: no child or only right – the child moves up'],
    ['    if (n.rechts == null) return n.links;', 'Fall 2: nur ein linkes Kind', 'case 2: only a left child'],
    ['    Knoten m = n.rechts;', 'Fall 3: zwei Kinder', 'case 3: two children'],
    ['    while (m.links != null) m = m.links;', 'kleinster Wert rechts = Inorder-Nachfolger', 'smallest value on the right = in-order successor'],
    ['    n.wert = m.wert;', 'Nachfolger-Wert übernehmen', 'take over the successor’s value'],
    ['    n.rechts = loesche(n.rechts, m.wert);', 'den Nachfolger unten löschen (er hat kein linkes Kind)', 'delete the successor below (it has no left child)'],
    ['    return n;', ''],
    ['}', '']
  ]
};
const TJ_SER_TABS = [['klasse', TJN('Klasse Baum', 'class Baum')], ['durch', TJN('Durchlaufen', 'Traversal')], ['suche', TJN('Suchen', 'Search')], ['einf', TJN('Einfügen', 'Insert')], ['loesch', TJN('Löschen', 'Delete')]];
TJM.ser = 'klasse';
function trSeries() {
  const el = document.getElementById('tr-series'); if (!el) return;
  const de = lang === 'de', t = TJM.ser, L = l => l.map(x => x.length === 1 ? [x[0]] : [x[0], x[1] || '', x[2] || x[1] || '']).map(x => x[1] ? x : [x[0]]);
  const tabs = `<div class="dl-seg tj-tabs" role="tablist" aria-label="${de ? 'Teil der Klasse' : 'Part of the class'}">${TJ_SER_TABS.map(([k, n]) => `<button type="button" role="tab" aria-selected="${k === t}" class="${k === t ? 'on' : ''}" data-tjser="${k}">${esc(tx(n))}</button>`).join('')}</div>`;
  const intro = {
    klasse: TJN('Wie bei der Liste (Klasse Liste mit dem Feld kopf) gibt es zwei Klassen: Knoten für einen Knoten und Baum für den ganzen Baum. Die öffentlichen Methoden von Baum rufen jeweils eine private, rekursive Hilfsmethode mit der Wurzel auf.', 'As with the list (class Liste with the field kopf) there are two classes: Knoten for a single node and Baum for the whole tree. The public methods of Baum each call a private, recursive helper with the root.'),
    durch: TJN('Die drei Durchläufe unterscheiden sich nur in einer Sache: wo die Ausgabe-Zeile steht – vor, zwischen oder nach den beiden Aufrufen.', 'The three traversals differ in one thing only: where the print line stands – before, between or after the two calls.'),
    suche: TJN('Im Suchbaum geht die Suche nur einen einzigen Weg nach unten. Deshalb braucht sie bei einem ausgeglichenen Baum nur etwa log₂(n) Vergleiche.', 'In a search tree the search follows a single path down. That is why it needs only about log₂(n) comparisons in a balanced tree.'),
    einf: TJN('Oben die rekursive Fassung (wie am Anfang von Teil 07), darunter dieselbe Aufgabe mit einer Schleife. Die Schleife muss sich merken, wo sie anhängt; die Rekursion erledigt das über den Rückgabewert.', 'At the top the recursive version (as at the start of part 07), below it the same task with a loop. The loop has to remember where to attach; recursion does that via the return value.'),
    loesch: TJN('Die drei Fälle aus Teil 04: kein Kind, ein Kind, zwei Kinder. Im Fall 3 wird der Inorder-Nachfolger genommen – wie in der Spielwiese oben.', 'The three cases from part 04: no child, one child, two children. In case 3 the in-order successor is used – as in the playground above.')
  }[t];
  const body = t === 'einf' ? `<div class="tcode"><div><h4>${de ? 'rekursiv' : 'recursive'}</h4>${cmBlock('tj-ser-einfRek', 'java', L(TJ_SER.einfRek))}</div><div><h4>${de ? 'iterativ' : 'iterative'}</h4>${cmBlock('tj-ser-einfIt', 'java', L(TJ_SER.einfIt))}</div></div>`
    : cmBlock('tj-ser-' + t, 'java', L(TJ_SER[t]));
  el.innerHTML = `${tabs}<p class="small">${esc(tx(intro))}${t === 'loesch' ? ` <a class="linkbtn strong" href="#trees-bst">${de ? 'Zur Spielwiese ↑' : 'To the playground ↑'}</a>` : ''}</p>${body}`;
}
