/* ================= Bäume: exercises, levels 1–4 ================= */
const TXT = {
  de: { check: 'Prüfen', hint: 'Tipp', sol: 'Lösung Schritt für Schritt', solhide: 'Lösung ausblenden', fresh: 'Neue Aufgabe', expected: 'Richtig wäre:', any: 'Reihenfolge egal', yes: 'Ja', no: 'Nein',
        ifyes: 'Falls ja:', ifno: 'Falls nein:', score: '{p} von {t} richtig', list_ph: 'z. B. A B C', num_ph: 'Zahl', walk: 'Im Durchlauf-Stepper oben ansehen ↑', tests: 'Tests', t_ok: 'bestanden', t_fail: 'nicht bestanden', got: 'Prolog liefert:', want: 'Erwartet:', none: 'keine Antwort (false)', yes_t: 'true',
        lvl: 'Stufe', note: 'Eigene Aufgaben im Stil der Übungsblätter und Klausuren an der RWTH, keine Originalaufgaben. Jede Aufgabe wird neu erzeugt, wenn du „Neue Aufgabe“ wählst.' },
  en: { check: 'Check', hint: 'Hint', sol: 'Step-by-step solution', solhide: 'Hide solution', fresh: 'New task', expected: 'Correct would be:', any: 'any order', yes: 'Yes', no: 'No',
        ifyes: 'If yes:', ifno: 'If no:', score: '{p} of {t} correct', list_ph: 'e.g. A B C', num_ph: 'number', walk: 'View it in the traversal stepper above ↑', tests: 'Tests', t_ok: 'passed', t_fail: 'failed', got: 'Prolog returns:', want: 'Expected:', none: 'no answer (false)', yes_t: 'true',
        lvl: 'Level', note: 'Original tasks in the style of RWTH exercise sheets and exams, not actual exam questions. Each task is generated anew when you choose “New task”.' }
};
const txt = (k, rep) => { let s = TXT[lang][k] ?? TXT.de[k] ?? k; if (rep) for (const r in rep) s = s.split('{' + r + '}').join(rep[r]); return s; };
const tip = (de, en) => ({ m: M(de, en) });
const lsP = s => String(s ?? '').replace(/[\[\]]/g, ' ').split(/[\s,;]+/).filter(Boolean).map(x => x.toUpperCase());
const lsEq = (a, b) => a.length === b.length && a.every((x, i) => String(x) === String(b[i]).toUpperCase());
const setEq = (a, b) => lsEq([...a].sort(), [...b].map(x => String(x).toUpperCase()).sort());
const nP = s => { const t = String(s ?? '').trim().replace(/−/g, '-'); return /^-?\d+$/.test(t) ? +t : NaN; };
const jl = a => a.join(' ');
const codeB = (src, cls) => `<pre class="code ${cls || ''}">${esc(src)}</pre>`;
const ORDN = { pre: M('Preorder', 'pre-order'), in: M('Inorder', 'in-order'), post: M('Postorder', 'post-order'), level: M('Level-Order', 'level order') };

/* ---------- exercise definitions ---------- */
const TEX = [];
const LVL = {
  1: { t: M('Grundlagen', 'Basics'), d: M('Begriffe und Durchläufe. Damit beginnt fast jedes Übungsblatt zu Bäumen.', 'Terms and traversals. Almost every exercise sheet on trees starts here.') },
  2: { t: M('Binäre Suchbäume', 'Binary search trees'), d: M('Einfügen, Suchen, Löschen, Prüfen. Kommt in Programmierung vor und ist Kern von „Datenstrukturen und Algorithmen“ (DSAL, 2. Semester).', 'Insert, search, delete, check. Appears in Programmierung and is at the heart of “Datenstrukturen und Algorithmen” (DSAL, semester 2).') },
  3: { t: M('Bäume programmieren', 'Programming with trees'), d: M('Rekursion auf Bäumen in den drei Sprachen der Vorlesung Programmierung: Java, Haskell, Prolog.', 'Recursion on trees in the three languages of the Programmierung lecture: Java, Haskell, Prolog.') },
  4: { t: M('Balance, Heaps, Beweise', 'Balance, heaps, proofs'), d: M('AVL-Bäume, Heaps, Rot-Schwarz-Bäume und Abschätzungen, wie in den DSAL-Übungen.', 'AVL trees, heaps, red-black trees and bounds, as in the DSAL exercises.') }
};

/* 1.1 terms */
TEX.push({ id: 'b1', lvl: 1, n: '1.1', topic: 'tree-struct', title: M('Die Wörter am Baum', 'The words on a tree'), src: M('Grundlagen', 'basics'),
  gen(R) { const n = rInt(R, 7, 9), t = tRandShape(R, LETTERS.slice(0, n)); const cand = tPre(t).filter(x => tDepth(t, x) >= 2); const x = rPick(R, cand.length ? cand : tPre(t).slice(1)); return { t, x: x.k }; },
  body: I => `<p>${esc(tx(M('Schau dir den Baum an und beantworte die Fragen. Höhe und Tiefe zählen Kanten (Verbindungen), nicht Knoten.', 'Look at the tree and answer the questions. Height and depth count edges (connections), not nodes.')))}</p>${tSVG(I.t)}`,
  fields: I => [{ id: 'root', lab: M('Welcher Knoten ist die Wurzel?', 'Which node is the root?') }, { id: 'leaves', lab: M('Welche Knoten sind Blätter?', 'Which nodes are leaves?'), any: 1 }, { id: 'h', lab: M('Welche Höhe hat der Baum?', 'What is the height of the tree?'), num: 1 }, { id: 'd', lab: M(`Welche Tiefe hat ${I.x}?`, `What is the depth of ${I.x}?`), num: 1 }, { id: 'p', lab: M(`Wer ist der Elternknoten von ${I.x}?`, `Who is the parent of ${I.x}?`) }],
  check(I, V) {
    const t = I.t, x = tFindK(t, I.x), lv = tPre(t).filter(n => !n.l && !n.r).map(n => n.k), h = tH(t), d = tDepth(t, x), p = tParent(t, x).k, ans = lsP(V.leaves);
    const inner = ans.filter(a => { const n = tFindK(t, a); return n && (n.l || n.r); });
    return [
      { f: 'root', ok: lsEq(lsP(V.root), [t.k]), exp: t.k },
      { f: 'leaves', ok: setEq(ans, lv), exp: jl(lv), tip: inner.length ? tip(`${inner[0]} hat noch Kinder, ist also kein Blatt. Ein Blatt hat gar keine Kinder.`, `${inner[0]} still has children, so it is not a leaf. A leaf has no children at all.`) : null },
      { f: 'h', ok: nP(V.h) === h, exp: h, tip: nP(V.h) === h + 1 ? tip('Du hast Knoten gezählt. Die Höhe zählt die Kanten auf dem längsten Weg von der Wurzel nach unten: Ein einzelner Knoten hat Höhe 0.', 'You counted nodes. Height counts the edges on the longest path down from the root: a single node has height 0.') : null },
      { f: 'd', ok: nP(V.d) === d, exp: d, tip: nP(V.d) === d + 1 ? tip('Die Tiefe zählt Kanten von der Wurzel bis zum Knoten. Die Wurzel selbst hat Tiefe 0.', 'Depth counts edges from the root to the node. The root itself has depth 0.') : null },
      { f: 'p', ok: lsEq(lsP(V.p), [p]), exp: p }
    ];
  },
  hint: M('Die Wurzel ist der einzige Knoten ohne Elternknoten. Blätter sind die Knoten ganz unten in jedem Zweig, ohne Kinder.', 'The root is the only node without a parent. Leaves are the nodes at the very bottom of each branch, with no children.'),
  sol(I) {
    const t = I.t, x = tFindK(t, I.x), lv = tPre(t).filter(n => !n.l && !n.r).map(n => n.k), h = tH(t);
    let deep = t; const longest = [t.k]; while (deep.l || deep.r) { deep = tH(deep.l) >= tH(deep.r) ? deep.l : deep.r; longest.push(deep.k); }
    const up = []; let c = x; while (c) { up.unshift(c.k); c = tParent(t, c); }
    return { steps: [
      { t, hl: { [t.k]: 'cur' }, msg: M(`${t.k} ist die Wurzel: Sie steht oben und hat keinen Elternknoten.`, `${t.k} is the root: it is at the top and has no parent.`) },
      { t, hl: Object.fromEntries(lv.map(k => [k, 'new'])), msg: M(`Blätter (keine Kinder): ${lv.join(', ')}. Alle anderen Knoten sind innere Knoten.`, `Leaves (no children): ${lv.join(', ')}. All other nodes are inner nodes.`) },
      { t, hl: pathHL(longest), msg: M(`Längster Weg nach unten: ${longest.join(' – ')}. Das sind ${h} Kanten, also Höhe ${h}.`, `Longest path down: ${longest.join(' – ')}. That is ${h} edges, so height ${h}.`) },
      { t, hl: pathHL(up, { [I.x]: 'cur' }), msg: M(`Weg von der Wurzel zu ${I.x}: ${up.join(' – ')}. ${up.length - 1} Kanten, also Tiefe ${up.length - 1}. Der Knoten direkt darüber, ${up[up.length - 2]}, ist der Elternknoten.`, `Path from the root to ${I.x}: ${up.join(' – ')}. ${up.length - 1} edges, so depth ${up.length - 1}. The node directly above, ${up[up.length - 2]}, is the parent.`) }
    ] };
  } });

/* 1.2 traversals */
TEX.push({ id: 'b2', lvl: 1, n: '1.2', topic: 'tree-struct', title: M('Vier Arten, einen Baum zu durchlaufen', 'Four ways to walk through a tree'), src: M('Klassiker in jeder Übung', 'a classic in every exercise class'),
  gen(R) { return { t: tRandShape(R, LETTERS.slice(0, rInt(R, 7, 8))) }; },
  body: I => `<p>${esc(tx(M('Schreibe die Knoten in der Reihenfolge auf, in der sie besucht werden. Trenne sie mit Leerzeichen.', 'Write the nodes down in the order in which they are visited. Separate them with spaces.')))}</p>${tSVG(I.t)}`,
  fields: () => ['pre', 'in', 'post', 'level'].map(o => ({ id: o, lab: ORDN[o], ph: 1 })),
  check(I, V) {
    const R = {}, Mi = {}; for (const o in ORDERS) { R[o] = tKeys(ORDERS[o](I.t)); Mi[o] = tKeys(ORDERS[o](tMirror(I.t))); }
    return ['pre', 'in', 'post', 'level'].map(o => {
      const a = lsP(V[o]), ok = lsEq(a, R[o]); let tp = null;
      if (!ok && a.length) {
        const other = Object.keys(R).find(q => q !== o && lsEq(a, R[q]));
        if (other) tp = tip(`Das ist die ${ORDN[other].de}. Gefragt ist die ${ORDN[o].de}.`, `That is the ${ORDN[other].en}. The ${ORDN[o].en} is asked for.`);
        else if (lsEq(a, Mi[o])) tp = tip('Du hast rechts vor links besucht. Links kommt immer zuerst.', 'You visited right before left. Left always comes first.');
        else if (o === 'post' && lsEq(a, R.pre.slice().reverse())) tp = tip('Postorder ist nicht einfach die umgedrehte Preorder. Umgedreht wäre „rechts, links, Knoten“ – in der Postorder kommt links aber vor rechts.', 'Post-order is not simply the reversed pre-order. Reversed would be “right, left, node” – but in post-order left comes before right.');
      }
      return { f: o, ok, exp: jl(R[o]), tip: tp };
    });
  },
  hint: M('Fahre mit dem Finger außen um den Baum herum, links an der Wurzel beginnend. Preorder: Knoten aufschreiben, wenn du links an ihm vorbeikommst. Inorder: wenn du unter ihm bist. Postorder: wenn du rechts an ihm vorbeikommst.', 'Run your finger around the outside of the tree, starting on the left of the root. Pre-order: write a node down when you pass it on its left. In-order: when you are below it. Post-order: when you pass it on its right.'),
  sol(I) {
    const lab = o => { const m = {}; ORDERS[o](I.t).forEach((n, i) => m[n.k] = String(i + 1)); return m; };
    const txs = { pre: M('Preorder: Knoten, links, rechts. Die Zahl am Knoten ist die Position in der Ausgabe.', 'Pre-order: node, left, right. The number at a node is its position in the output.'), in: M('Inorder: links, Knoten, rechts.', 'In-order: left, node, right.'), post: M('Postorder: links, rechts, Knoten. Die Wurzel kommt immer zuletzt.', 'Post-order: left, right, node. The root always comes last.'), level: M('Level-Order: Ebene für Ebene, jeweils von links nach rechts.', 'Level order: level by level, each from left to right.') };
    return { walk: 1, steps: ['pre', 'in', 'post', 'level'].map(o => ({ t: I.t, hl: {}, lab: lab(o), msg: M(`${txs[o].de} Ergebnis: ${jl(tKeys(ORDERS[o](I.t)))}`, `${txs[o].en} Result: ${jl(tKeys(ORDERS[o](I.t)))}`) })) };
  } });

/* 2.1 build + search */
TEX.push({ id: 'b3', lvl: 2, n: '2.1', topic: 'tree-struct', title: M('Suchbaum aufbauen und darin suchen', 'Build a search tree and search in it'), src: M('DSAL-Übung, auch Programmierung', 'DSAL exercise, also Programmierung'),
  gen(R) { const keys = rDistinct(R, 7, 1, 40), t = bstBuild(keys); let x; if (R() < 0.5) x = rPick(R, keys.slice(1)); else { do { x = rInt(R, 1, 42); } while (keys.includes(x)); } return { keys, t, x }; },
  body: I => `<p>${esc(tx(M(`Füge die Schlüssel der Reihe nach in einen leeren binären Suchbaum ein:`, `Insert the keys one after another into an empty binary search tree:`)))} <span class="mono tex-seq">${jl(I.keys)}</span></p><p class="small muted">${esc(tx(M('Zeichne den Baum auf Papier. Eingegeben wird die Preorder des fertigen Baums.', 'Draw the tree on paper. You enter the pre-order of the finished tree.')))}</p>`,
  fields: I => [{ id: 'pre', lab: M('Preorder des fertigen Baums', 'Pre-order of the finished tree'), ph: 1, phx: lang === 'de' ? 'z. B. 12 5 30' : 'e.g. 12 5 30' }, { id: 'path', lab: M(`Mit welchen Schlüsseln wird bei der Suche nach ${I.x} verglichen (in Reihenfolge)?`, `Which keys is ${I.x} compared with during the search (in order)?`), ph: 1, phx: lang === 'de' ? 'z. B. 12 5 30' : 'e.g. 12 5 30' }],
  check(I, V) {
    const pre = tKeys(tPre(I.t)), a = lsP(V.pre); let tp = null;
    if (!lsEq(a, pre) && a.length) {
      if (lsEq(a, I.keys)) tp = tip('Das ist die Einfügereihenfolge. Die Preorder beginnt auch mit der Wurzel, geht dann aber erst den ganzen linken Teilbaum durch.', 'That is the insertion order. The pre-order also starts with the root, but then goes through the whole left subtree first.');
      else if (lsEq(a, tKeys(tIn(I.t)))) tp = tip('Das ist die Inorder: Bei einem Suchbaum ist sie immer sortiert. Gefragt ist die Preorder (Knoten, links, rechts).', 'That is the in-order: for a search tree it is always sorted. The pre-order is asked for (node, left, right).');
      else if (lsEq(a, tKeys(tLevel(I.t)))) tp = tip('Das ist die Level-Order (Ebene für Ebene). Die Preorder geht zuerst in die Tiefe.', 'That is the level order (level by level). The pre-order goes deep first.');
    }
    const path = []; let c = I.t; while (c) { path.push(c.k); if (c.k === I.x) break; c = I.x < c.k ? c.l : c.r; }
    const b = lsP(V.path); let tp2 = null;
    if (!lsEq(b, path) && b.length) {
      if (b.some(k => !path.map(String).includes(k))) tp2 = tip('Die Suche geht nur einen einzigen Weg von der Wurzel nach unten. Nach jedem Vergleich fällt eine Seite ganz weg.', 'The search follows a single path from the root downwards. After each comparison one side is dropped completely.');
      else if (I.keys.includes(I.x) && !b.includes(String(I.x))) tp2 = tip('Der Vergleich mit dem gesuchten Schlüssel selbst zählt auch: So merkt die Suche, dass sie fertig ist.', 'The comparison with the key itself also counts: that is how the search knows it is done.');
    }
    return [{ f: 'pre', ok: lsEq(a, pre), exp: jl(pre), tip: tp }, { f: 'path', ok: lsEq(b, path), exp: jl(path), tip: tp2 }];
  },
  hint: M('Jeder neue Schlüssel startet an der Wurzel: kleiner → links, größer → rechts, bis ein Platz frei ist. Er wird immer ein Blatt.', 'Each new key starts at the root: smaller → left, larger → right, until a spot is free. It always becomes a leaf.'),
  sol(I) { let t = null, steps = []; for (const k of I.keys) { const r = bstInsertSteps(t, k, false, true); t = r.root; steps = steps.concat(r.steps); }
    steps.push({ t, hl: {}, lab: Object.fromEntries(tPre(t).map((n, i) => [n.k, String(i + 1)])), msg: M(`Fertig. Preorder (Zahlen am Knoten): ${jl(tKeys(tPre(t)))}`, `Done. Pre-order (numbers at the nodes): ${jl(tKeys(tPre(t)))}`) });
    return { steps: steps.concat(bstSearchSteps(t, I.x)) }; } });

/* 2.2 is it a BST? */
function bstBounds(t) { const out = new Map(); const go = (n, lo, hi) => { if (!n) return; out.set(n, [lo, hi]); go(n.l, lo, n.k); go(n.r, n.k, hi); }; go(t, -Infinity, Infinity); return out; }
function bstViol(t) { return [...bstBounds(t)].filter(([n, [lo, hi]]) => !(n.k > lo && n.k < hi)).map(([n]) => n.k); }
TEX.push({ id: 'b4', lvl: 2, n: '2.2', topic: 'tree-struct', title: M('Ist das ein Suchbaum?', 'Is this a search tree?'), src: M('typische Fangfrage', 'a typical trick question'),
  gen(R) {
    for (let tries = 0; tries < 60; tries++) {
      const keys = rDistinct(R, 7, 3, 60), t = bstBuild(keys); if (tH(t) < 3) continue;
      const kind = rPick(R, ['ok', 'local', 'deep', 'deep']); if (kind === 'ok') return { t, kind };
      const B = bstBounds(t), used = new Set(keys);
      for (const L of rShuf(R, tPre(t).filter(n => !n.l && !n.r && n !== t))) {
        const p = tParent(t, L), left = p.l === L, [lo, hi] = B.get(L); let nk = null;
        if (kind === 'local') nk = left ? p.k + rInt(R, 1, 4) : p.k - rInt(R, 1, 4);
        else if (left && lo > -Infinity) nk = lo - rInt(R, 1, 4); else if (!left && hi < Infinity) nk = hi + rInt(R, 1, 4);
        if (nk == null || nk < 1 || used.has(nk)) continue;
        const old = L.k; L.k = nk; if (bstViol(t).length === 1) return { t, kind }; L.k = old;
      }
    }
    const t = bstBuild([30, 15, 45, 8, 20, 40, 50]); return { t, kind: 'ok' };
  },
  body: I => `<p>${esc(tx(M('Ist dieser Binärbaum ein binärer Suchbaum? Zur Erinnerung: Für jeden Knoten sind alle Schlüssel in seinem linken Teilbaum kleiner und alle im rechten Teilbaum größer.', 'Is this binary tree a binary search tree? Reminder: for every node, all keys in its left subtree are smaller and all keys in its right subtree are larger.')))}</p>${tSVG(I.t)}`,
  fields: () => [{ id: 'ok', mc: [['y', M('Ja', 'Yes')], ['n', M('Nein', 'No')]], lab: M('Suchbaum?', 'Search tree?') }, { id: 'k', lab: M('Falls nein: Welcher Schlüssel steht an der falschen Stelle?', 'If no: which key is in the wrong place?'), short: 1 }],
  check(I, V) {
    const bad = bstViol(I.t), isOk = !bad.length, r = [{ f: 'ok', ok: V.ok === (isOk ? 'y' : 'n'), exp: isOk ? txt('yes') : txt('no'), tip: V.ok === 'y' && I.kind === 'deep' ? tip('Nur mit dem Elternknoten verglichen? Die Regel gilt für den ganzen Teilbaum: Alles links von einem Knoten muss kleiner sein als er, auch ganz unten.', 'Compared only with the parent? The rule applies to the whole subtree: everything to the left of a node must be smaller than it, all the way down.') : null }];
    if (!isOk) r.push({ f: 'k', ok: bad.map(String).includes(lsP(V.k)[0]), exp: bad.join(', ') });
    return r;
  },
  hint: M('Gib jedem Knoten einen erlaubten Bereich: Die Wurzel darf alles. Gehst du nach links, wird der Schlüssel des Knotens zur Obergrenze, nach rechts zur Untergrenze.', 'Give every node an allowed range: the root may be anything. Going left, the node’s key becomes the upper bound; going right, the lower bound.'),
  sol(I) {
    const B = bstBounds(I.t), f = v => v === -Infinity ? '−∞' : v === Infinity ? '∞' : v, bad = bstViol(I.t);
    const lab = {}; for (const [n, [lo, hi]] of B) lab[n.k] = `${f(lo)}..${f(hi)}`;
    return { steps: [{ t: I.t, hl: Object.fromEntries(bad.map(k => [k, 'bad'])), lab, labPos: 'below', dx: 66, msg: bad.length ? M(`Unter jedem Knoten steht der erlaubte Bereich (offen, also ohne die Grenzen). ${bad[0]} liegt nicht in seinem Bereich ${lab[bad[0]]}: Kein Suchbaum.${I.kind === 'deep' ? ' Mit seinem Elternknoten passt es zwar, aber nicht mit einem Knoten weiter oben.' : ''}`, `Below each node is its allowed range (open, i.e. without the bounds). ${bad[0]} is not in its range ${lab[bad[0]]}: not a search tree.${I.kind === 'deep' ? ' It fits with its parent, but not with a node further up.' : ''}`) : M('Unter jedem Knoten steht der erlaubte Bereich. Jeder Schlüssel liegt in seinem Bereich: Das ist ein Suchbaum. Probe: Die Inorder ist sortiert.', 'Below each node is its allowed range. Every key lies within its range: this is a search tree. Check: the in-order is sorted.') }] };
  } });

/* 2.3 delete */
TEX.push({ id: 'b5', lvl: 2, n: '2.3', topic: 'tree-struct', title: M('Aus einem Suchbaum löschen', 'Deleting from a search tree'), src: M('DSAL-Übung', 'DSAL exercise'),
  gen(R) {
    for (let i = 0; i < 80; i++) {
      const keys = rDistinct(R, 9, 1, 60), t = bstBuild(keys);
      const b = rShuf(R, tPre(t).filter(n => n !== t && !(n.l && n.r)))[0]; if (!b) continue;
      const t1 = bstDeleteSteps(t, b.k).root, a = rShuf(R, tPre(t1).filter(n => n.l && n.r && (n.r.l || n.l.r)))[0]; if (!a) continue;
      return { keys, t, b: b.k, a: a.k };
    }
    return { keys: [40, 20, 60, 10, 30, 50, 70, 55, 65], t: bstBuild([40, 20, 60, 10, 30, 50, 70, 55, 65]), b: 10, a: 60 };
  },
  body: I => `<p>${esc(tx(M(`Lösche aus diesem Suchbaum zuerst ${I.b}, dann ${I.a}. Hat ein Knoten zwei Kinder, ersetze ihn durch den Inorder-Nachfolger (den kleinsten Schlüssel im rechten Teilbaum).`, `Delete ${I.b} from this search tree first, then ${I.a}. If a node has two children, replace it with its in-order successor (the smallest key in the right subtree).`)))}</p>${tSVG(I.t)}`,
  fields: () => [{ id: 'pre', lab: M('Preorder nach beiden Löschungen', 'Pre-order after both deletions'), ph: 1, phx: lang === 'de' ? 'z. B. 12 5 30' : 'e.g. 12 5 30' }],
  check(I, V) {
    const t1 = bstDeleteSteps(I.t, I.b).root, t2 = bstDeleteSteps(t1, I.a).root, exp = tKeys(tPre(t2)), a = lsP(V.pre); let tp = null;
    if (!lsEq(a, exp) && a.length) {
      if (lsEq(a, tKeys(tPre(bstDeleteSteps(t1, I.a, false, true).root)))) tp = tip('Du hast den Inorder-Vorgänger (größter Schlüssel links) genommen. Das ist auch ein korrektes Verfahren, gefragt ist hier aber der Nachfolger: kleinster Schlüssel im rechten Teilbaum.', 'You took the in-order predecessor (largest key on the left). That is also a correct method, but here the successor is asked for: the smallest key in the right subtree.');
      else if (lsEq(a, tKeys(tPre(t1))) || lsEq(a, tKeys(tPre(bstDeleteSteps(I.t, I.a).root)))) tp = tip('Es sollen beide Schlüssel gelöscht werden, nacheinander.', 'Both keys are to be deleted, one after the other.');
      else if (lsEq(a, tKeys(tIn(t2)))) tp = tip('Das ist die Inorder (sortiert). Gefragt ist die Preorder.', 'That is the in-order (sorted). The pre-order is asked for.');
    }
    return [{ f: 'pre', ok: lsEq(a, exp), exp: jl(exp), tip: tp }];
  },
  hint: M('Drei Fälle: Blatt → weg. Ein Kind → das Kind rückt hoch. Zwei Kinder → einmal nach rechts, dann immer nach links; dieser Schlüssel ersetzt den gelöschten.', 'Three cases: leaf → gone. One child → the child moves up. Two children → once right, then always left; that key replaces the deleted one.'),
  sol(I) { const r1 = bstDeleteSteps(I.t, I.b), r2 = bstDeleteSteps(r1.root, I.a); const end = r2.root;
    return { steps: [{ t: I.t, hl: {}, msg: M('Ausgangsbaum.', 'Starting tree.') }, ...r1.steps, ...r2.steps, { t: end, hl: {}, lab: Object.fromEntries(tPre(end).map((n, i) => [n.k, String(i + 1)])), msg: M(`Preorder (Zahlen am Knoten): ${jl(tKeys(tPre(end)))}`, `Pre-order (numbers at the nodes): ${jl(tKeys(tPre(end)))}`) }] }; } });

/* 2.4 reconstruction */
TEX.push({ id: 'b6', lvl: 2, n: '2.4', topic: 'tree-struct', title: M('Baum aus zwei Durchläufen rekonstruieren', 'Rebuild a tree from two traversals'), src: M('beliebte Klausuraufgabe', 'a popular exam task'),
  gen(R) { return { t: tRandShape(R, LETTERS.slice(0, 7)) }; },
  body: I => `<p>${esc(tx(M('Von einem Binärbaum (keine Suchbaum-Ordnung) kennst du nur zwei Durchläufe. Rekonstruiere den Baum auf Papier und gib die Postorder an.', 'Of a binary tree (no search-tree order) you only know two traversals. Rebuild the tree on paper and give the post-order.')))}</p>
    <p class="mono tex-seq">Preorder: ${jl(tKeys(tPre(I.t)))}<br>Inorder: ${jl(tKeys(tIn(I.t)))}</p>`,
  fields: () => [{ id: 'post', lab: M('Postorder', 'Post-order'), ph: 1 }],
  check(I, V) { const exp = tKeys(tPost(I.t)), a = lsP(V.post); let tp = null;
    if (!lsEq(a, exp) && a.length) { if (lsEq(a, tKeys(tPre(I.t)).reverse())) tp = tip('Postorder ist nicht die umgedrehte Preorder. Zeichne zuerst den Baum.', 'Post-order is not the reversed pre-order. Draw the tree first.'); else if (a[a.length - 1] !== String(I.t.k)) tp = tip(`In der Postorder steht die Wurzel ganz am Ende. Die Wurzel ist das erste Element der Preorder: ${I.t.k}.`, `In post-order the root is at the very end. The root is the first element of the pre-order: ${I.t.k}.`); }
    return [{ f: 'post', ok: lsEq(a, exp), exp: jl(exp), tip: tp }]; },
  hint: M('Das erste Element der Preorder ist die Wurzel. In der Inorder steht links von der Wurzel genau der linke Teilbaum, rechts davon der rechte. Dann wiederholst du das für jeden Teilbaum.', 'The first element of the pre-order is the root. In the in-order, exactly the left subtree stands to the left of the root, and the right subtree to the right. Then repeat this for each subtree.'),
  sol(I) {
    const order = tPre(I.t), inK = tKeys(tIn(I.t)), steps = [], shown = new Set();
    const restrict = n => n && shown.has(n.k) ? { ...n, l: restrict(n.l), r: restrict(n.r) } : null;
    for (const n of order) {
      shown.add(n.k); const sub = tKeys(tIn(n)), i = sub.indexOf(n.k), L = sub.slice(0, i), Rr = sub.slice(i + 1), par = tParent(I.t, n);
      steps.push({ t: restrict(I.t), hl: { [n.k]: 'new' }, msg: M(`${par ? `Im ${par.l === n ? 'linken' : 'rechten'} Teilbaum von ${par.k} kommt in der Preorder als Erstes ${n.k}: Das ist seine Wurzel.` : `Die Preorder beginnt mit ${n.k}: Das ist die Wurzel.`} In der Inorder stehen links von ${n.k}: ${L.length ? L.join(' ') : 'nichts'}, rechts: ${Rr.length ? Rr.join(' ') : 'nichts'}.`, `${par ? `In the ${par.l === n ? 'left' : 'right'} subtree of ${par.k}, ${n.k} comes first in the pre-order: it is its root.` : `The pre-order starts with ${n.k}: this is the root.`} In the in-order, to the left of ${n.k}: ${L.length ? L.join(' ') : 'nothing'}, to the right: ${Rr.length ? Rr.join(' ') : 'nothing'}.`) });
    }
    steps.push({ t: I.t, hl: {}, lab: Object.fromEntries(tPost(I.t).map((n, i) => [n.k, String(i + 1)])), msg: M(`Der Baum ist vollständig. Postorder (Zahlen am Knoten): ${jl(tKeys(tPost(I.t)))}`, `The tree is complete. Post-order (numbers at the nodes): ${jl(tKeys(tPost(I.t)))}`) });
    return { steps };
  } });

/* 3.1 Java tracing */
const JNODE = 'class Node {\n  int key;\n  Node left, right;   // null = kein Kind / no child\n}\n\n';
const JV = {
  sum: { code: 'static int f(Node n) {\n  if (n == null) return 0;\n  return n.key + f(n.left) + f(n.right);\n}', f: n => n ? n.k + JV.sum.f(n.l) + JV.sum.f(n.r) : 0, how: (n, a, b) => `${n.k} + ${a} + ${b}` },
  leaves: { code: 'static int f(Node n) {\n  if (n == null) return 0;\n  if (n.left == null && n.right == null) return 1;\n  return f(n.left) + f(n.right);\n}', f: n => !n ? 0 : !n.l && !n.r ? 1 : JV.leaves.f(n.l) + JV.leaves.f(n.r), how: (n, a, b) => !n.l && !n.r ? (lang === 'de' ? 'Blatt' : 'leaf') : `${a} + ${b}` },
  height: { code: 'static int f(Node n) {\n  if (n == null) return -1;\n  return 1 + Math.max(f(n.left), f(n.right));\n}', f: n => tH(n), how: (n, a, b) => `1 + max(${a}, ${b})` },
  one: { code: 'static int f(Node n) {\n  if (n == null) return 0;\n  int c = 0;\n  if ((n.left == null) != (n.right == null)) c = 1;\n  return c + f(n.left) + f(n.right);\n}', f: n => n ? ((!n.l) !== (!n.r) ? 1 : 0) + JV.one.f(n.l) + JV.one.f(n.r) : 0, how: (n, a, b) => `${(!n.l) !== (!n.r) ? 1 : 0} + ${a} + ${b}` },
  path: { code: 'static int walk(Node root) {\n  int s = 0;\n  Node c = root;\n  while (c != null) {\n    s = s + c.key;\n    if (c.key % 2 == 0) c = c.left;\n    else c = c.right;\n  }\n  return s;\n}' }
};
function jPath(t, even) { const p = []; let c = t; while (c) { p.push(c); c = (c.k % 2 === 0) === even ? c.l : c.r; } return p; }
TEX.push({ id: 'b7', lvl: 3, n: '3.1', topic: 'tree-prog', title: M('Java: Was berechnet die Methode?', 'Java: what does the method compute?'), src: M('Programmierung, Kap. II.3', 'Programmierung, ch. II.3'),
  gen(R) { const n = rInt(R, 6, 7); return { t: tRandShape(R, rDistinct(R, n, 1, 20)), v: rPick(R, ['sum', 'leaves', 'height', 'one', 'path']) }; },
  body: I => `<p>${esc(tx(M(`Der Baum unten ist mit der Klasse Node gebaut, root zeigt auf die Wurzel. Was liefert ${I.v === 'path' ? 'walk(root)' : 'f(root)'}?`, `The tree below is built from the class Node; root points to the root. What does ${I.v === 'path' ? 'walk(root)' : 'f(root)'} return?`)))}</p><div class="tex-2">${codeB(JNODE + JV[I.v].code)}${tSVG(I.t)}</div>`,
  fields: () => [{ id: 'v', lab: M('Rückgabewert', 'Return value'), num: 1 }],
  check(I, V) {
    const a = nP(V.v), t = I.t; let exp, tp = null;
    if (I.v === 'path') { exp = jPath(t, true).reduce((s, n) => s + n.k, 0); if (a === jPath(t, false).reduce((s, n) => s + n.k, 0) && a !== exp) tp = tip('Richtung vertauscht: Bei geradem Schlüssel (key % 2 == 0) geht es nach links.', 'Direction swapped: with an even key (key % 2 == 0) the walk goes left.'); }
    else { exp = JV[I.v].f(t);
      if (I.v === 'height' && a === exp + 1) tp = tip('Der Basisfall liefert −1, nicht 0. Ein Blatt hat damit Höhe 1 + max(−1, −1) = 0.', 'The base case returns −1, not 0. So a leaf has height 1 + max(−1, −1) = 0.');
      if (I.v === 'leaves' && a === tSize(t)) tp = tip('Gezählt werden nur Knoten ohne Kinder: Für alle anderen wird nur weitergereicht.', 'Only nodes without children are counted: all others just pass the results on.');
      if (I.v === 'one' && a === tPre(t).filter(n => n.l && n.r).length) tp = tip('!= zwischen den beiden Tests ist ein exklusives Oder: genau eines der Kinder fehlt.', '!= between the two tests is an exclusive or: exactly one of the children is missing.');
    }
    return [{ f: 'v', ok: a === exp, exp, tip: tp }];
  },
  hint: I => I.v === 'path' ? M('Gehe die Schleife Durchlauf für Durchlauf durch und schreibe s und c in eine Tabelle.', 'Go through the loop iteration by iteration and write s and c into a table.') : M('Rechne von unten nach oben: Zuerst f für die Blätter (dort ist f(null) bekannt), dann für ihre Elternknoten und so weiter bis zur Wurzel.', 'Compute from the bottom up: first f for the leaves (where f(null) is known), then for their parents, and so on up to the root.'),
  sol(I) {
    const t = I.t;
    if (I.v === 'path') { const p = jPath(t, true); let s = 0; return { steps: p.map((n, i) => { s += n.k; return { t, hl: pathHL(p.slice(0, i + 1).map(x => x.k), { [n.k]: 'cur' }), msg: M(`c = ${n.k}: s = ${s}. ${n.k} ist ${n.k % 2 === 0 ? 'gerade → links' : 'ungerade → rechts'}${(n.k % 2 === 0 ? n.l : n.r) ? '.' : ', dort ist null: Die Schleife endet.'}`, `c = ${n.k}: s = ${s}. ${n.k} is ${n.k % 2 === 0 ? 'even → left' : 'odd → right'}${(n.k % 2 === 0 ? n.l : n.r) ? '.' : '; there is null: the loop ends.'}`) }; }).concat([{ t, hl: pathHL(p.map(x => x.k)), msg: M(`Ergebnis: ${s}`, `Result: ${s}`) }]) }; }
    const J = JV[I.v], lab = {}, steps = [], base = I.v === 'height' ? -1 : 0;
    for (const n of tPost(t)) {
      const a = n.l ? J.f(n.l) : base, b = n.r ? J.f(n.r) : base, v = J.f(n); lab[n.k] = String(v);
      steps.push({ t, hl: Object.assign(Object.fromEntries(Object.keys(lab).map(k => [k, 'vis'])), { [n.k]: 'cur' }), lab: { ...lab }, msg: M(`f(${n.k}) = ${J.how(n, a, b)} = ${v}${!n.l || !n.r ? ` (f(null) = ${base})` : ''}`, `f(${n.k}) = ${J.how(n, a, b)} = ${v}${!n.l || !n.r ? ` (f(null) = ${base})` : ''}`) });
    }
    steps.push({ t, hl: { [t.k]: 'new' }, lab, msg: M(`Die Rekursion liefert die Werte von unten nach oben (wie eine Postorder). f(root) = ${J.f(t)}.`, `The recursion delivers the values from the bottom up (like a post-order). f(root) = ${J.f(t)}.`) });
    return { steps };
  } });

/* 3.2 Haskell foldTree */
const hsTerm = n => n ? `Node ${n.l ? '(' + hsTerm(n.l) + ')' : 'Leaf'} ${n.k} ${n.r ? '(' + hsTerm(n.r) + ')' : 'Leaf'}` : 'Leaf';
const HSDEF = 'data Tree a = Leaf | Node (Tree a) a (Tree a)\n\nfoldTree :: (b -> a -> b -> b) -> b -> Tree a -> b\nfoldTree f z Leaf         = z\nfoldTree f z (Node l x r) = f (foldTree f z l) x (foldTree f z r)\n\nt :: Tree Int\nt = ';
TEX.push({ id: 'b8', lvl: 3, n: '3.2', topic: 'tree-prog', title: M('Haskell: foldTree auswerten', 'Haskell: evaluating foldTree'), src: M('Programmierung, Kap. III, Klausurstil', 'Programmierung, ch. III, exam style'),
  gen(R) { const n = rInt(R, 4, 6); return { t: tRandShape(R, rDistinct(R, n, 1, 9)) }; },
  body: I => `<p>${esc(tx(M('Ein Baum mit Werten in den Knoten und eine Faltung, die jeden Node durch eine Funktion f ersetzt und jedes Leaf durch z.', 'A tree with values in its nodes and a fold that replaces every Node by a function f and every Leaf by z.')))}</p><div class="tex-stack">${codeB(HSDEF + hsTerm(I.t))}${tSVG(I.t)}</div>`,
  fields: () => [{ id: 'a', lab: M('foldTree (\\l x r -> l + x + r) 0 t', 'foldTree (\\l x r -> l + x + r) 0 t'), num: 1, code: 1 }, { id: 'b', lab: M('foldTree (\\l x r -> l ++ [x] ++ r) [] t', 'foldTree (\\l x r -> l ++ [x] ++ r) [] t'), code: 1, phx: '[1,2,3]' }, { id: 'c', lab: M('foldTree (\\l x r -> 1 + max l r) 0 t', 'foldTree (\\l x r -> 1 + max l r) 0 t'), num: 1, code: 1 }, { id: 'd', lab: M('Typ von foldTree (\\l x r -> l ++ [x] ++ r) []', 'Type of foldTree (\\l x r -> l ++ [x] ++ r) []'), code: 1, phx: 'Tree a -> …' }],
  check(I, V) {
    const t = I.t, s = tKeys(tPre(t)).reduce((a, b) => a + b, 0), inl = tKeys(tIn(t)), h = tH(t) + 1, b = lsP(V.b), te = HT.eq(String(V.d || ''), 'Tree a -> [a]');
    return [
      { f: 'a', ok: nP(V.a) === s, exp: s },
      { f: 'b', ok: lsEq(b, inl), exp: `[${inl.join(',')}]`, tip: !lsEq(b, inl) && lsEq(b, tKeys(tPre(t))) ? tip('Das wäre [x] ++ l ++ r (Preorder). Hier steht x zwischen l und r: Inorder.', 'That would be [x] ++ l ++ r (pre-order). Here x stands between l and r: in-order.') : null },
      { f: 'c', ok: nP(V.c) === h, exp: h, tip: nP(V.c) === h - 1 ? tip('Leaf liefert 0, und jeder Node zählt 1 dazu: Hier werden Knoten auf dem längsten Weg gezählt, nicht Kanten.', 'Leaf gives 0 and every Node adds 1: here the nodes on the longest path are counted, not the edges.') : null },
      { f: 'd', ok: te === true, exp: 'Tree a -> [a]', tip: te === null && String(V.d || '').trim() ? tip('Der Typ ist nicht lesbar. Beispiel: Tree a -> Int', 'The type cannot be read. Example: Tree a -> Int') : te === false ? tip('foldTree hat zwei von drei Argumenten bekommen, es fehlt noch der Baum. Der Startwert [] zeigt: b ist ein Listentyp, und wegen [x] gilt b = [a].', 'foldTree has received two of its three arguments; the tree is still missing. The start value [] shows that b is a list type, and because of [x], b = [a].') : null }
    ];
  },
  hint: M('Ersetze in Gedanken jedes Leaf durch z und jeden Node l x r durch f l x r. Dann rechnest du von den Blättern nach oben.', 'In your head, replace every Leaf by z and every Node l x r by f l x r. Then compute from the leaves upwards.'),
  sol(I) {
    const t = I.t, mk = (fn, fmt) => { const v = new Map(); for (const n of tPost(t)) v.set(n, fn(n.l ? v.get(n.l) : null, n.k, n.r ? v.get(n.r) : null)); return Object.fromEntries([...v].map(([n, x]) => [n.k, fmt(x)])); };
    const S = mk((l, x, r) => (l ?? 0) + x + (r ?? 0), String), L = mk((l, x, r) => [...(l || []), x, ...(r || [])], a => `[${a.join(',')}]`), H = mk((l, x, r) => 1 + Math.max(l ?? 0, r ?? 0), String);
    return { steps: [
      { t, hl: {}, lab: S, msg: M(`Summe: An jedem Knoten steht foldTree für seinen Teilbaum, Leaf zählt 0. Wurzel: ${S[t.k]}.`, `Sum: each node shows foldTree for its subtree, Leaf counts 0. Root: ${S[t.k]}.`) },
      { t, hl: {}, lab: L, labPos: 'below', dx: 70, msg: M(`Liste: l ++ [x] ++ r setzt den Knoten zwischen die Listen seiner Teilbäume – das ist die Inorder: ${L[t.k]}.`, `List: l ++ [x] ++ r puts the node between the lists of its subtrees – that is the in-order: ${L[t.k]}.`) },
      { t, hl: {}, lab: H, msg: M(`1 + max l r: Jeder Node zählt 1, Leaf 0. Das ist die Anzahl der Knoten auf dem längsten Weg: ${H[t.k]} (Höhe in Kanten + 1).`, `1 + max l r: every Node counts 1, Leaf 0. This is the number of nodes on the longest path: ${H[t.k]} (height in edges + 1).`) },
      { msg: M('Typ: foldTree :: (b -> a -> b -> b) -> b -> Tree a -> b. Die Funktion baut mit [x] und ++ Listen, der Startwert ist [], also b = [a]. Nach zwei Argumenten bleibt Tree a -> [a].', 'Type: foldTree :: (b -> a -> b -> b) -> b -> Tree a -> b. The function builds lists with [x] and ++, the start value is [], so b = [a]. After two arguments, Tree a -> [a] remains.') }
    ] };
  } });

/* 3.3 Prolog predicates on trees */
const PT1 = 'node(node(nil, 1, nil), 2, node(nil, 3, nil))', PT3 = 'node(node(node(nil, 4, nil), 5, nil), 6, nil)';
const PV = {
  summe: { q: M('Schreibe summe(T, S): S ist die Summe aller Zahlen im Baum T.', 'Write summe(T, S): S is the sum of all numbers in the tree T.'), model: 'summe(nil, 0).\nsumme(node(L, X, R), S) :- summe(L, SL), summe(R, SR), S is SL + X + SR.',
    tests: [{ q: 'summe(nil, S)', exp: ['S = 0'] }, { q: `summe(${PT1}, S)`, exp: ['S = 6'] }, { q: `summe(${PT3}, S)`, exp: ['S = 15'] }, { q: `summe(${PT1}, 5)`, exp: false }] },
  anzahl: { q: M('Schreibe anzahl(T, N): N ist die Anzahl der Knoten im Baum T.', 'Write anzahl(T, N): N is the number of nodes in the tree T.'), model: 'anzahl(nil, 0).\nanzahl(node(L, _, R), N) :- anzahl(L, NL), anzahl(R, NR), N is NL + NR + 1.',
    tests: [{ q: 'anzahl(nil, N)', exp: ['N = 0'] }, { q: `anzahl(${PT1}, N)`, exp: ['N = 3'] }, { q: `anzahl(node(${PT1}, 9, ${PT3}), N)`, exp: ['N = 7'] }, { q: 'anzahl(node(nil, a, nil), 1)', exp: true }] },
  blaetter: { q: M('Schreibe blaetter(T, N): N ist die Anzahl der Blätter von T. Ein Blatt ist ein Knoten node(nil, X, nil). Jede Anfrage soll genau eine Antwort liefern.', 'Write blaetter(T, N): N is the number of leaves of T. A leaf is a node node(nil, X, nil). Every query should give exactly one answer.'),
    model: 'blaetter(nil, 0).\nblaetter(node(nil, _, nil), 1).\nblaetter(node(L, _, R), N) :- L \\= nil, blaetter(L, NL), blaetter(R, NR), N is NL + NR.\nblaetter(node(nil, _, R), N) :- R \\= nil, blaetter(R, N).',
    tests: [{ q: 'blaetter(nil, N)', exp: ['N = 0'] }, { q: 'blaetter(node(nil, 5, nil), N)', exp: ['N = 1'] }, { q: `blaetter(${PT1}, N)`, exp: ['N = 2'] }, { q: `blaetter(${PT3}, N)`, exp: ['N = 1'] }] },
  spiegel: { q: M('Schreibe spiegel(T, S): S ist T gespiegelt, also mit vertauschten linken und rechten Teilbäumen auf allen Ebenen.', 'Write spiegel(T, S): S is T mirrored, i.e. with left and right subtrees swapped on every level.'), model: 'spiegel(nil, nil).\nspiegel(node(L, X, R), node(R2, X, L2)) :- spiegel(L, L2), spiegel(R, R2).',
    tests: [{ q: 'spiegel(nil, S)', exp: ['S = nil'] }, { q: `spiegel(${PT1}, S)`, exp: ['S = node(node(nil,3,nil),2,node(nil,1,nil))'] }, { q: `spiegel(${PT3}, S)`, exp: ['S = node(nil,6,node(nil,5,node(nil,4,nil)))'] }, { q: 'spiegel(node(nil, 1, nil), node(nil, 1, nil))', exp: true }] }
};
TEX.push({ id: 'b9', lvl: 3, n: '3.3', topic: 'tree-prog', title: M('Prolog: Prädikate über Bäume', 'Prolog: predicates on trees'), src: M('Programmierung, Kap. IV', 'Programmierung, ch. IV'),
  gen(R) { return { v: rPick(R, Object.keys(PV)) }; },
  body: I => `<p>${esc(tx(M('Bäume sind in Prolog Terme: nil ist der leere Baum, node(L, X, R) ein Knoten mit linkem Teilbaum L, Wert X und rechtem Teilbaum R.', 'In Prolog, trees are terms: nil is the empty tree, node(L, X, R) a node with left subtree L, value X and right subtree R.')))}</p><p><b>${esc(tx(PV[I.v].q))}</b></p>`,
  fields: I => [{ id: 'code', area: 1, lab: M('Dein Programm', 'Your program'), start: `% ${I.v}(T, ...)\n` }],
  check(I, V) {
    const P = PV[I.v], prog = V.code || '', items = []; let tp = null;
    P.tests.forEach(ts => {
      const r = PL.run(prog, ts.q); let ok = false, got = null, err = null;
      if (r.error) err = r.error === 'unknown' ? lt('perr_unknown', { d: r.detail }) : r.error === 'limit' ? lt('perr_limit') : r.error === 'inst' ? lt('perr_inst') : lt('perr_syntax');
      else { got = [...new Set(r.answers.map(fmtAns))]; ok = ts.exp === false ? !r.answers.length : ts.exp === true ? r.answers.length > 0 : got.length === ts.exp.length && ts.exp.every(e => got.map(normV).includes(normV(e))); }
      items.push({ f: 'code', test: ts, ok, got, err });
    });
    if (!items.every(i => i.ok) && prog.trim()) {
      const gotAll = items.flatMap(i => i.got || []).join(' ');
      if (/\d\s*\+|\+\s*\d/.test(gotAll)) tp = tip('Prolog rechnet nur mit is: S is SL + X + SR. Mit = wird der Ausdruck nur als Term gespeichert.', 'Prolog only computes with is: S is SL + X + SR. With = the expression is merely stored as a term.');
      else if (items.some(i => i.err === lt('perr_limit'))) tp = tip('Endlosschleife: Ruft sich das Prädikat mit demselben Baum wieder auf? Rekursiv geht es immer mit den Teilbäumen L und R weiter.', 'Infinite loop: does the predicate call itself with the same tree again? The recursion always continues with the subtrees L and R.');
      else if (!items[0].ok && !items[0].err && (items[0].got || []).length === 0) tp = tip('Der leere Baum nil braucht eine eigene Klausel (Basisfall).', 'The empty tree nil needs its own clause (base case).');
      else if (I.v === 'blaetter' && items.some(i => (i.got || []).length > 1)) tp = tip('Für ein Blatt passen zwei Klauseln: die Blatt-Klausel und die allgemeine Knoten-Klausel. Schließe in der allgemeinen Klausel mit L \\= nil bzw. R \\= nil aus, dass beide Teilbäume leer sind.', 'Two clauses match a leaf: the leaf clause and the general node clause. In the general clause, use L \\= nil or R \\= nil to rule out that both subtrees are empty.');
    }
    if (tp) items[items.length - 1].tip = tp;
    return items;
  },
  hint: M('Zwei Fälle wie bei Listen: eine Klausel für nil, eine für node(L, X, R), die das Prädikat für L und R aufruft und die Ergebnisse verbindet.', 'Two cases, as with lists: one clause for nil, one for node(L, X, R) that calls the predicate for L and R and combines the results.'),
  sol(I) { return { html: `<div class="lxsol"><span class="lab">${esc(lt('solution'))}</span>${codeB(PV[I.v].model)}<p class="small muted">${esc(tx(M('Der Aufbau folgt dem Datentyp: Für jeden Konstruktor (nil, node) gibt es eine Klausel. Der rekursive Aufruf geht nur auf die Teilbäume, deshalb endet er immer.', 'The structure follows the data type: one clause per constructor (nil, node). The recursive call only goes to the subtrees, which is why it always terminates.')))}</p></div>` }; } });

/* 4.1 AVL */
TEX.push({ id: 'b10', lvl: 4, n: '4.1', topic: 'tree-struct', title: M('AVL-Baum: einfügen und rotieren', 'AVL tree: insert and rotate'), src: M('DSAL-Übung', 'DSAL exercise'),
  gen(R) { let best = null; for (let i = 0; i < 60; i++) { const keys = rDistinct(R, 7, 1, 60), ev = []; avlBuild(keys, ev); const sc = ev.length + (ev.some(e => e.length === 2) ? 3 : 0); if (!best || sc > best.sc) best = { keys, sc }; if (sc >= 5) break; } return { keys: best.sc ? best.keys : [10, 20, 30, 25, 28, 5, 3] }; },
  body: I => `<p>${esc(tx(M('Füge die Schlüssel der Reihe nach in einen leeren AVL-Baum ein. Nach jedem Einfügen wird sofort ausgeglichen, wenn eine Balance −2 oder +2 entsteht.', 'Insert the keys one after another into an empty AVL tree. After each insertion, rebalance immediately when a balance of −2 or +2 appears.')))} <span class="mono tex-seq">${jl(I.keys)}</span></p>`,
  fields: () => [{ id: 'pre', lab: M('Preorder des fertigen AVL-Baums', 'Pre-order of the finished AVL tree'), ph: 1, phx: lang === 'de' ? 'z. B. 12 5 30' : 'e.g. 12 5 30' }, { id: 'first', lab: M('Welche Rotation ist beim ersten Ausgleich nötig?', 'Which rotation is needed for the first rebalancing?'), mc: Object.entries(ROTN) }, { id: 'n', lab: M('Wie oft wird insgesamt ausgeglichen (einfache oder Doppelrotation)?', 'How many times is the tree rebalanced in total (single or double rotation)?'), num: 1 }],
  check(I, V) {
    const ev = [], t = avlBuild(I.keys, ev), exp = tKeys(tPre(t)), a = lsP(V.pre);
    return [
      { f: 'pre', ok: lsEq(a, exp), exp: jl(exp), tip: !lsEq(a, exp) && lsEq(a, tKeys(tPre(bstBuild(I.keys)))) ? tip('Das ist der gewöhnliche Suchbaum ohne Ausgleich. Nach jedem Einfügen musst du die Balancen auf dem Weg zur Wurzel prüfen und sofort rotieren.', 'That is the ordinary search tree without rebalancing. After each insertion you must check the balances on the way up to the root and rotate immediately.') : null },
      { f: 'first', ok: V.first === ev[0], exp: tx(ROTN[ev[0]]), tip: V.first && V.first.length !== ev[0].length ? (ev[0].length === 2 ? tip('Schau dir das Kind auf der schweren Seite an: Ist es zur anderen Seite geneigt (ein Knick), reicht eine einfache Rotation nicht.', 'Look at the child on the heavy side: if it leans the other way (a kink), a single rotation is not enough.') : tip('Hier liegen schwerer Knoten und schweres Kind auf derselben Seite (gerade Linie): Eine einfache Rotation genügt.', 'Here the heavy node and the heavy child are on the same side (a straight line): a single rotation is enough.')) : null },
      { f: 'n', ok: nP(V.n) === ev.length, exp: ev.length }
    ];
  },
  hint: M('Balance = Höhe(rechts) − Höhe(links). Nach dem Einfügen gehst du vom neuen Blatt nach oben; der erste Knoten mit −2 oder +2 wird repariert. Gleiches Vorzeichen beim Kind: einfache Rotation. Verschiedenes Vorzeichen: Doppelrotation.', 'Balance = height(right) − height(left). After inserting, walk up from the new leaf; the first node with −2 or +2 is repaired. Same sign at the child: single rotation. Different sign: double rotation.'),
  sol(I) { let t = null, steps = []; for (const k of I.keys) { const r = avlInsertSteps(t, k, true); t = r.root; steps = steps.concat(r.steps); }
    steps.push({ t, hl: {}, lab: bfLab(t), msg: M(`Fertig. Preorder: ${jl(tKeys(tPre(t)))}`, `Done. Pre-order: ${jl(tKeys(tPre(t)))}`) }); return { steps }; } });

/* 4.2 build heap */
TEX.push({ id: 'b11', lvl: 4, n: '4.2', topic: 'tree-struct', title: M('Max-Heap aufbauen: zwei Wege', 'Building a max-heap: two ways'), src: M('DSAL-Übung (Heapsort)', 'DSAL exercise (heapsort)'),
  gen(R) { for (let i = 0; i < 30; i++) { const a = rDistinct(R, 7, 1, 50); if (!lsEq(heapBuild(a).map(String), heapInsertAll(a))) return { a }; } return { a: [3, 9, 2, 7, 5, 8, 1] }; },
  body: I => `<p>${esc(tx(M('Gegeben ist das Array (Index ab 0):', 'Given the array (index from 0):')))}</p>${arrHTML(I.a)}<p class="small muted">${esc(tx(M('Kinder von Index i: 2i + 1 und 2i + 2. Gib Arrays mit Leerzeichen getrennt ein.', 'Children of index i: 2i + 1 and 2i + 2. Enter arrays separated by spaces.')))}</p>`,
  fields: () => [{ id: 'b', lab: M('Ergebnis von Build-Max-Heap (von unten nach oben, im Array selbst)', 'Result of Build-Max-Heap (bottom-up, in place)'), ph: 1, phx: lang === 'de' ? 'z. B. 12 5 30' : 'e.g. 12 5 30' }, { id: 's', lab: M('Ergebnis, wenn man die Zahlen von links nach rechts nacheinander in einen leeren Max-Heap einfügt', 'Result of inserting the numbers from left to right, one by one, into an empty max-heap'), ph: 1, phx: lang === 'de' ? 'z. B. 12 5 30' : 'e.g. 12 5 30' }],
  check(I, V) {
    const B = heapBuild(I.a), S = heapInsertAll(I.a), b = lsP(V.b), s = lsP(V.s), desc = I.a.slice().sort((x, y) => y - x);
    const t1 = !lsEq(b, B) && lsEq(b, S) ? tip('Das ist das Ergebnis des Einfügens nacheinander. Build-Max-Heap lässt das Array, wie es ist, und lässt die Knoten von Index ⌊n/2⌋ − 1 rückwärts bis 0 versickern.', 'That is the result of inserting one by one. Build-Max-Heap leaves the array as it is and sifts down the nodes from index ⌊n/2⌋ − 1 backwards to 0.') : !lsEq(b, B) && lsEq(b, desc) ? tip('Ein Heap ist nicht sortiert: Es muss nur jeder Elternknoten größer als seine Kinder sein.', 'A heap is not sorted: each parent only has to be larger than its children.') : null;
    const t2 = !lsEq(s, S) && lsEq(s, B) ? tip('Das ist Build-Max-Heap. Beim Einfügen kommt jede Zahl ans Ende und steigt nach oben, solange sie größer als ihr Elternknoten ist.', 'That is Build-Max-Heap. When inserting, each number goes to the end and rises as long as it is larger than its parent.') : null;
    return [{ f: 'b', ok: lsEq(b, B), exp: jl(B), tip: t1 }, { f: 's', ok: lsEq(s, S), exp: jl(S), tip: t2 }];
  },
  hint: M('Build-Max-Heap: Starte beim letzten Knoten mit Kind (Index ⌊n/2⌋ − 1) und gehe rückwärts. Jeden Knoten tauschst du nach unten mit dem größeren Kind, bis er größer als beide Kinder ist.', 'Build-Max-Heap: start at the last node that has a child (index ⌊n/2⌋ − 1) and go backwards. Swap each node down with its larger child until it is larger than both children.'),
  sol(I) { let h = [], steps = buildHeapSteps(I.a).steps; steps = steps.concat([{ msg: M('Jetzt der zweite Weg: nacheinander einfügen.', 'Now the second way: inserting one by one.') }]); for (const x of I.a) { const r = heapInsertSteps(h, x); h = r.a; steps = steps.concat(r.steps); } return { steps }; } });

/* 4.3 extract max */
function extractLeftFirst(a0) { const a = a0.slice(); a[0] = a[a.length - 1]; a.pop(); let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && a[l] > a[i]) m = l; else if (r < a.length && a[r] > a[i]) m = r; if (m === i) return a; [a[i], a[m]] = [a[m], a[i]]; i = m; } }
TEX.push({ id: 'b12', lvl: 4, n: '4.3', topic: 'tree-struct', title: M('Zweimal das Maximum entfernen', 'Removing the maximum twice'), src: M('DSAL-Übung (Prioritätswarteschlange)', 'DSAL exercise (priority queue)'),
  gen(R) { return { a: heapBuild(rDistinct(R, 9, 1, 60)) }; },
  body: I => `<p>${esc(tx(M('Dieses Array ist ein Max-Heap. Entferne zweimal das Maximum (extractMax). Wie sieht das Array danach jeweils aus?', 'This array is a max-heap. Remove the maximum twice (extractMax). What does the array look like after each step?')))}</p>${arrHTML(I.a)}${tSVG(heapTree(I.a))}`,
  fields: () => [{ id: 'a1', lab: M('Array nach dem ersten extractMax', 'Array after the first extractMax'), ph: 1, phx: lang === 'de' ? 'z. B. 12 5 30' : 'e.g. 12 5 30' }, { id: 'a2', lab: M('Array nach dem zweiten extractMax', 'Array after the second extractMax'), ph: 1, phx: lang === 'de' ? 'z. B. 12 5 30' : 'e.g. 12 5 30' }],
  check(I, V) {
    const r1 = heapExtractSteps(I.a).a, r2 = heapExtractSteps(r1).a, x = lsP(V.a1), y = lsP(V.a2);
    const tp = (ans, base, exp) => lsEq(ans, exp) || !ans.length ? null : lsEq(ans, extractLeftFirst(base)) ? tip('Du hast mit dem ersten Kind getauscht, das größer ist. Getauscht wird immer mit dem größeren der beiden Kinder, sonst stünde das kleinere Kind über dem größeren.', 'You swapped with the first child that is larger. Always swap with the larger of the two children, otherwise the smaller child would end up above the larger one.') : lsEq(ans, base.slice(1)) ? tip('Nicht alles nach vorn schieben: Das letzte Element kommt an die Wurzel und sinkt dann nach unten.', 'Do not shift everything forward: the last element goes to the root and then sinks down.') : null;
    return [{ f: 'a1', ok: lsEq(x, r1), exp: jl(r1), tip: tp(x, I.a, r1) }, { f: 'a2', ok: lsEq(y, r2), exp: jl(r2), tip: tp(y, r1, r2) }];
  },
  hint: M('Maximum oben weg, letztes Element an die Wurzel, dann versickern: immer mit dem größeren Kind tauschen, bis beide Kinder kleiner sind.', 'Remove the top, move the last element to the root, then sift down: always swap with the larger child until both children are smaller.'),
  sol(I) { const r1 = heapExtractSteps(I.a), r2 = heapExtractSteps(r1.a); return { steps: r1.steps.concat(r2.steps) }; } });

/* 4.4 red-black */
function rbInfo(t) {
  const v = { rootRed: !!t && t.c === 'r', redRed: [], bh: null, bhDiff: false, lab: {} };
  const go = n => { if (!n) return 1; const a = go(n.l), b = go(n.r); if (n.c === 'r' && ((n.l && n.l.c === 'r') || (n.r && n.r.c === 'r'))) v.redRed.push(n.k); if (a !== b || a < 0 || b < 0) { v.bhDiff = true; v.lab[n.k] = '≠'; return -99; } v.lab[n.k] = String(a); return a + (n.c === 'b' ? 1 : 0); };
  const r = go(t); v.bh = v.bhDiff ? null : r - (t.c === 'b' ? 1 : 0);
  v.rules = [v.rootRed && 'root', v.redRed.length && 'rr', v.bhDiff && 'bh'].filter(Boolean); return v;
}
function balanced(keys) { if (!keys.length) return null; const m = keys.length >> 1; return { k: keys[m], l: balanced(keys.slice(0, m)), r: balanced(keys.slice(m + 1)) }; }
const RBR = { root: M('Die Wurzel ist rot.', 'The root is red.'), rr: M('Ein roter Knoten hat ein rotes Kind.', 'A red node has a red child.'), bh: M('Nicht alle Wege haben gleich viele schwarze Knoten.', 'Not all paths have the same number of black nodes.') };
TEX.push({ id: 'b13', lvl: 4, n: '4.4', topic: 'tree-struct', title: M('Rot-Schwarz-Baum prüfen', 'Checking a red-black tree'), src: M('DSAL-Übung', 'DSAL exercise'),
  gen(R) {
    for (let tries = 0; tries < 80; tries++) {
      const keys = rDistinct(R, rInt(R, 6, 10), 1, 60).sort((a, b) => a - b), t = balanced(keys), d = tH(t);
      const red = new Set(); for (let L = 1; L <= d; L++) if (!red.has(L - 1) && R() < 0.55) red.add(L);
      tPre(t).forEach(n => n.c = red.has(tDepth(t, n)) ? 'r' : 'b');
      if (rbInfo(t).rules.length) continue;
      const kind = rPick(R, ['ok', 'ok', 'root', 'rr', 'bh']);
      if (kind === 'root') t.c = 'r';
      if (kind === 'rr') { const c = rShuf(R, tPre(t).filter(n => n.c === 'r' && tParent(t, n) && tParent(t, n) !== t))[0]; if (!c) continue; tParent(t, c).c = 'r'; }
      if (kind === 'bh') { const c = rShuf(R, tPre(t).filter(n => n !== t && n.c === 'r'))[0]; if (!c) continue; c.c = 'b'; }
      const inf = rbInfo(t); if (kind !== 'ok' && !inf.rules.length) continue;
      return { t, kind };
    }
    const t = balanced([10, 20, 30]); t.c = 'b'; t.l.c = 'r'; t.r.c = 'r'; return { t, kind: 'ok' };
  },
  body: I => `<p>${esc(tx(M('Ein Rot-Schwarz-Baum ist ein Suchbaum mit Farben. Regeln: (1) Jeder Knoten ist rot oder schwarz. (2) Die Wurzel ist schwarz. (3) Die nil-Blätter (kleine Quadrate) sind schwarz. (4) Ein roter Knoten hat nur schwarze Kinder. (5) Jeder Weg von einem Knoten nach unten zu einem nil-Blatt hat gleich viele schwarze Knoten.', 'A red-black tree is a search tree with colours. Rules: (1) Every node is red or black. (2) The root is black. (3) The nil leaves (small squares) are black. (4) A red node has only black children. (5) Every path from a node down to a nil leaf contains the same number of black nodes.')))}</p>${tSVG(I.t, { nil: true, cls: n => n.c === 'r' ? 'rb-r' : 'rb-b' })}`,
  fields: () => [{ id: 'ok', lab: M('Gültiger Rot-Schwarz-Baum?', 'Valid red-black tree?'), mc: [['y', M('Ja', 'Yes')], ['n', M('Nein', 'No')]] }, { id: 'bh', lab: M('Falls ja: Schwarzhöhe der Wurzel (schwarze Knoten auf dem Weg nach unten, ohne die Wurzel, mit dem nil-Blatt)', 'If yes: black height of the root (black nodes on the way down, without the root, including the nil leaf)'), num: 1, short: 1 }, { id: 'rule', lab: M('Falls nein: Welche Regel ist verletzt?', 'If no: which rule is broken?'), mc: Object.entries(RBR) }],
  check(I, V) {
    const inf = rbInfo(I.t), ok = !inf.rules.length, r = [{ f: 'ok', ok: V.ok === (ok ? 'y' : 'n'), exp: ok ? txt('yes') : txt('no') }];
    if (ok) { const a = nP(V.bh); r.push({ f: 'bh', ok: a === inf.bh, exp: inf.bh, tip: a === inf.bh - 1 ? tip('Die nil-Blätter zählen mit, sie sind schwarz.', 'The nil leaves count too; they are black.') : a === inf.bh + 1 ? tip('Die Wurzel selbst wird nicht mitgezählt.', 'The root itself is not counted.') : null }); }
    else r.push({ f: 'rule', ok: inf.rules.includes(V.rule), exp: inf.rules.map(x => tx(RBR[x])).join(' / ') });
    return r;
  },
  hint: M('Prüfe drei Dinge: Farbe der Wurzel, rote Knoten mit rotem Kind, und zähle auf ein paar Wegen von oben bis zum nil-Quadrat die schwarzen Knoten.', 'Check three things: the colour of the root, red nodes with a red child, and count the black nodes on a few paths from the top down to a nil square.'),
  sol(I) { const inf = rbInfo(I.t), hl = Object.fromEntries(inf.redRed.map(k => [k, 'bad']));
    return { steps: [{ t: I.t, nil: true, rb: 1, hl, lab: inf.lab, msg: M(`Die Zahl an jedem Knoten ist seine Schwarzhöhe (≠: die Wege darunter sind ungleich). ${inf.rules.length ? 'Verletzt: ' + inf.rules.map(x => RBR[x].de).join(' ') : `Alles in Ordnung. Schwarzhöhe der Wurzel: ${inf.bh}.`}${inf.redRed.length ? ` Rot-rot bei ${inf.redRed.join(', ')}.` : ''}`, `The number at each node is its black height (≠: the paths below it differ). ${inf.rules.length ? 'Broken: ' + inf.rules.map(x => RBR[x].en).join(' ') : `Everything is fine. Black height of the root: ${inf.bh}.`}${inf.redRed.length ? ` Red-red at ${inf.redRed.join(', ')}.` : ''}`) }] }; } });

/* 4.5 counting + proof */
const avlMin = h => h < 0 ? 0 : h === 0 ? 1 : avlMin(h - 1) + avlMin(h - 2) + 1;
function fibTree(h) { if (h < 0) return null; if (h === 0) return tN(0); return tN(0, fibTree(h - 1), fibTree(h - 2)); }
TEX.push({ id: 'b14', lvl: 4, n: '4.5', topic: 'tree-struct', title: M('Zählen und beweisen', 'Counting and proving'), src: M('DSAL-Übung, „Beweisen Sie …“', 'DSAL exercise, “Prove that …”'),
  gen(R) { let n; do { n = rInt(R, 9, 60); } while ((n & (n + 1)) === 0); return { h: rInt(R, 2, 5), n, ha: rInt(R, 2, 5), m: rInt(R, 5, 30) }; },
  body: I => `<p>${esc(tx(M('Höhe zählt Kanten (ein einzelner Knoten hat Höhe 0). Rechne zuerst an kleinen Beispielen und erkenne das Muster.', 'Height counts edges (a single node has height 0). Work out small examples first and spot the pattern.')))}</p>`,
  fields: I => [{ id: 'a', lab: M(`Höchstens wie viele Knoten hat ein Binärbaum der Höhe ${I.h}?`, `At most how many nodes does a binary tree of height ${I.h} have?`), num: 1 }, { id: 'b', lab: M(`Wie klein kann die Höhe eines Binärbaums mit ${I.n} Knoten höchstens werden (minimale Höhe)?`, `How small can the height of a binary tree with ${I.n} nodes be (minimum height)?`), num: 1 }, { id: 'c', lab: M(`Wie viele Knoten hat ein AVL-Baum der Höhe ${I.ha} mindestens?`, `At least how many nodes does an AVL tree of height ${I.ha} have?`), num: 1 }, { id: 'd', lab: M(`Wie viele null-Referenzen (leere Teilbäume) hat ein Binärbaum mit ${I.m} Knoten?`, `How many null references (empty subtrees) does a binary tree with ${I.m} nodes have?`), num: 1 }],
  check(I, V) {
    const A = 2 ** (I.h + 1) - 1, B = Math.floor(Math.log2(I.n)), C = avlMin(I.ha), D = I.m + 1, a = nP(V.a), b = nP(V.b), c = nP(V.c), d = nP(V.d);
    return [
      { f: 'a', ok: a === A, exp: A, tip: a === 2 ** I.h - 1 ? tip(`Höhe ${I.h} heißt ${I.h + 1} Ebenen (0 bis ${I.h}). Ebene i hat höchstens 2^i Knoten.`, `Height ${I.h} means ${I.h + 1} levels (0 to ${I.h}). Level i has at most 2^i nodes.`) : a === 2 ** (I.h + 1) ? tip('Fast: 1 + 2 + 4 + … + 2^h = 2^(h+1) − 1.', 'Almost: 1 + 2 + 4 + … + 2^h = 2^(h+1) − 1.') : null },
      { f: 'b', ok: b === B, exp: B, tip: b === B + 1 ? tip('Das wäre die Zahl der Ebenen. Die Höhe ist eins kleiner: ⌊log₂ n⌋.', 'That would be the number of levels. The height is one less: ⌊log₂ n⌋.') : null },
      { f: 'c', ok: c === C, exp: C, tip: c === 2 ** I.ha ? tip('Der dünnste AVL-Baum: Wurzel + ein Teilbaum der Höhe h−1 + einer der Höhe h−2. Also N(h) = N(h−1) + N(h−2) + 1 mit N(0) = 1, N(1) = 2.', 'The thinnest AVL tree: root + a subtree of height h−1 + one of height h−2. So N(h) = N(h−1) + N(h−2) + 1 with N(0) = 1, N(1) = 2.') : null },
      { f: 'd', ok: d === D, exp: D, tip: d === I.m - 1 ? tip('n − 1 ist die Zahl der Kanten. Jeder Knoten hat zwei Kinder-Plätze, insgesamt 2n; davon sind n − 1 belegt.', 'n − 1 is the number of edges. Each node has two child slots, 2n in total; n − 1 of them are taken.') : d === I.m ? tip('Probiere es an einem einzelnen Knoten: Er hat zwei null-Referenzen.', 'Try it on a single node: it has two null references.') : null }
    ];
  },
  hint: M('Male für kleine Höhen (0, 1, 2) den vollsten bzw. dünnsten Baum und zähle. Für die null-Referenzen: Zähle Kinder-Plätze (2 pro Knoten) und Kanten.', 'For small heights (0, 1, 2), draw the fullest or the thinnest tree and count. For the null references: count child slots (2 per node) and edges.'),
  sol(I) {
    const A = 2 ** (I.h + 1) - 1, full = I.h <= 3 ? heapTree(Array.from({ length: A }, (_, i) => i + 1)) : heapTree(Array.from({ length: 7 }, (_, i) => i + 1));
    const ft = fibTree(Math.min(I.ha, 4)); let c = 1; tIn(ft).forEach(n => n.k = c++);
    return { steps: [
      { t: full, hl: {}, msg: M(`a) Der vollste Baum hat auf Ebene i genau 2^i Knoten. Für Höhe ${I.h}: 1 + 2 + … + 2^${I.h} = 2^${I.h + 1} − 1 = ${A}.${I.h > 3 ? ' (Bild: Höhe 2.)' : ''}`, `a) The fullest tree has exactly 2^i nodes on level i. For height ${I.h}: 1 + 2 + … + 2^${I.h} = 2^${I.h + 1} − 1 = ${A}.${I.h > 3 ? ' (Picture: height 2.)' : ''}`) },
      { msg: M(`b) Mit Höhe h passen höchstens 2^(h+1) − 1 Knoten hinein. Gesucht ist das kleinste h mit 2^(h+1) − 1 ≥ ${I.n}, also h = ⌊log₂ ${I.n}⌋ = ${Math.floor(Math.log2(I.n))}.`, `b) A tree of height h holds at most 2^(h+1) − 1 nodes. We need the smallest h with 2^(h+1) − 1 ≥ ${I.n}, i.e. h = ⌊log₂ ${I.n}⌋ = ${Math.floor(Math.log2(I.n))}.`) },
      { t: ft, hl: {}, lab: bfLab(ft), msg: M(`c) Der dünnste AVL-Baum der Höhe h: Wurzel, darunter ein dünnster Baum der Höhe h−1 und einer der Höhe h−2. N(0) = 1, N(1) = 2, N(h) = N(h−1) + N(h−2) + 1. Werte: ${[0, 1, 2, 3, 4, 5].map(h => avlMin(h)).join(', ')}. Für Höhe ${I.ha}: ${avlMin(I.ha)}.${I.ha > 4 ? ' (Bild: Höhe 4.)' : ''} Weil N(h) wie die Fibonacci-Zahlen wächst, ist die Höhe eines AVL-Baums höchstens etwa 1,44 · log₂ n.`, `c) The thinnest AVL tree of height h: a root with a thinnest tree of height h−1 and one of height h−2 below. N(0) = 1, N(1) = 2, N(h) = N(h−1) + N(h−2) + 1. Values: ${[0, 1, 2, 3, 4, 5].map(h => avlMin(h)).join(', ')}. For height ${I.ha}: ${avlMin(I.ha)}.${I.ha > 4 ? ' (Picture: height 4.)' : ''} Since N(h) grows like the Fibonacci numbers, the height of an AVL tree is at most about 1.44 · log₂ n.`) },
      { msg: M(`d) Behauptung: Ein Binärbaum mit n Knoten hat n + 1 null-Referenzen. Für n = ${I.m}: ${I.m + 1}. Beweis mit struktureller Induktion über den Aufbau des Baums – weiter mit dem nächsten Schritt.`, `d) Claim: a binary tree with n nodes has n + 1 null references. For n = ${I.m}: ${I.m + 1}. Proof by structural induction over how the tree is built – continue with the next step.`) },
      { msg: M('Induktionsanfang: Der leere Baum (null) hat 0 Knoten und ist selbst genau 1 null-Referenz. 0 + 1 = 1 ✓', 'Base case: the empty tree (null) has 0 nodes and is itself exactly 1 null reference. 0 + 1 = 1 ✓') },
      { msg: M('Induktionsvoraussetzung: Für die Teilbäume L (mit nL Knoten) und R (mit nR Knoten) gilt die Behauptung schon: L hat nL + 1, R hat nR + 1 null-Referenzen.', 'Induction hypothesis: the claim already holds for the subtrees L (with nL nodes) and R (with nR nodes): L has nL + 1, R has nR + 1 null references.') },
      { msg: M('Induktionsschritt: Der Baum Node(L, x, R) hat n = nL + nR + 1 Knoten. Seine null-Referenzen sind genau die von L und R: (nL + 1) + (nR + 1) = (nL + nR + 1) + 1 = n + 1 ✓. Damit gilt die Behauptung für alle Binärbäume. ∎', 'Induction step: the tree Node(L, x, R) has n = nL + nR + 1 nodes. Its null references are exactly those of L and R: (nL + 1) + (nR + 1) = (nL + nR + 1) + 1 = n + 1 ✓. So the claim holds for all binary trees. ∎') }
    ] };
  } });

/* ---------- state ---------- */
const TXKEY = 'hoarelab-trees';
let TXS = (() => { try { const j = JSON.parse(localStorage.getItem(TXKEY)); if (j && j.v === 1) return j; } catch (e) {} return { v: 1, x: {} }; })();
function txSave() { try { localStorage.setItem(TXKEY, JSON.stringify(TXS)); } catch (e) {} }
const TXI = {};
function txSt(id) { const s = TXS.x[id] || (TXS.x[id] = { seed: newSeed(), vals: {} }); return s; }
function txInst(def) { const s = txSt(def.id); if (!TXI[def.id] || TXI[def.id].seed !== s.seed) TXI[def.id] = { seed: s.seed, I: def.gen(tRng(s.seed)), sol: null }; return TXI[def.id]; }
const txDef = id => TEX.find(d => d.id === id);

/* ---------- rendering ---------- */
function txFieldHTML(def, f, s, res) {
  const v = s.vals[f.id] ?? '', it = res ? res.filter(r => r.f === f.id) : [], dis = '';
  const lab = f.code ? `<code>${esc(tx(f.lab))}</code>` : esc(tx(f.lab));
  let inp;
  if (f.mc) inp = `<div class="lxmc tex-mc">${f.mc.map(([k, l]) => `<label class="lxopt ${it.length && !it[0].ok && it[0].exp === tx(l) ? 'right' : ''}"><input type="radio" name="tx-${def.id}-${f.id}" data-xf="${f.id}" value="${k}" ${v === k ? 'checked' : ''}${dis}> <span>${esc(tx(l))}</span></label>`).join('')}</div>`;
  else if (f.area) inp = `<textarea class="lxarea mono" rows="6" data-xf="${f.id}" spellcheck="false" autocomplete="off">${esc(v || f.start || '')}</textarea>`;
  else inp = `<span class="row"><input data-xf="${f.id}" class="${f.short || f.num ? 'tex-short' : ''} mono" value="${esc(v)}" placeholder="${esc(f.phx || (f.num ? txt('num_ph') : f.ph ? txt('list_ph') : ''))}" autocomplete="off" spellcheck="false" ${f.num ? 'inputmode="numeric"' : ''}>${f.any ? `<span class="small muted">${esc(txt('any'))}</span>` : ''}${it.length && !f.area ? (it[0].ok ? '<span class="lxm yes" aria-label="ok">✓</span>' : '<span class="lxm no" aria-label="falsch">✗</span>') : ''}</span>`;
  let fb = '';
  if (it.length && f.area) fb = `<div class="lxtests">${it.map((r, i) => `<div class="lxtest ${r.ok ? 'yes' : 'no'}"><span class="mono">Test ${i + 1}: ?- ${esc(r.test.q)}.</span><span class="small">${esc(r.ok ? txt('t_ok') : txt('t_fail'))}${r.err ? ' · ' + esc(r.err) : ''}</span>${!r.ok && !r.err ? `<span class="small">${esc(txt('got'))} <span class="mono">${esc(r.got && r.got.length ? r.got.join(' ; ') : txt('none'))}</span> · ${esc(txt('want'))} <span class="mono">${esc(r.test.exp === false ? txt('none') : r.test.exp === true ? txt('yes_t') : r.test.exp.join(' ; '))}</span></span>` : ''}</div>`).join('')}</div>${it.map(r => dgBox(r.tip)).join('')}`;
  else if (it.length && !it[0].ok) fb = `<span class="lxexp">${esc(txt('expected'))} <span class="mono">${esc(it[0].exp)}</span></span>${dgBox(it[0].tip)}`;
  else if (it.length) fb = dgBox(null);
  return f.mc ? `<fieldset class="lxf tex-fs"><legend>${lab}</legend>${inp}${fb}</fieldset>` : `<label class="lxf"><span>${lab}</span>${inp}${fb}</label>`;
}
function txCardHTML(def) {
  const s = txSt(def.id), X = txInst(def), I = X.I, res = s.res || null, fields = def.fields(I);
  const pts = res ? res.filter(r => r.ok).length : 0, tot = res ? res.length : 0;
  const badge = res ? `<span class="lxbadge ${pts === tot ? 'full' : pts ? 'part' : 'zero'}">${esc(txt('score', { p: pts, t: tot }))}</span>` : '';
  let sol = '';
  if (s.sol) {
    if (!X.sol) X.sol = def.sol(I);
    const S = X.sol;
    sol = `<div class="tex-sol"><span class="lab">${esc(lt('solution'))}</span>${S.html || ''}${S.steps ? stepView('sol-' + def.id + '-' + X.seed, S.steps) : ''}${S.walk ? `<button type="button" class="btn ghost" data-xa="walk">${esc(txt('walk'))}</button>` : ''}</div>`;
  }
  const hint = s.hint ? `<div class="fb info"><span class="lab">${esc(txt('hint'))}</span><span>${esc(tx(typeof def.hint === 'function' ? def.hint(I) : def.hint))}</span></div>` : '';
  const ans = fields.map(f => s.vals[f.id]).filter(Boolean).join(' | ');
  return `<article class="xt tex" data-tex="${def.id}" id="tex-${def.id}">
    <div class="xt-h"><span class="xt-n">${def.n}</span><h3>${esc(tx(def.title))}</h3><span class="tex-src">${esc(tx(def.src))}</span>${badge}</div>
    ${def.body(I)}
    <div class="lxfields">${fields.map(f => txFieldHTML(def, f, s, res)).join('')}</div>
    <div class="row"><button type="button" class="btn primary" data-xa="check">${esc(def.id === 'b9' ? lt('run_tests') : txt('check'))}</button><button type="button" class="btn" data-xa="hint" aria-pressed="${!!s.hint}">${esc(txt('hint'))}</button><button type="button" class="btn" data-xa="sol" aria-expanded="${!!s.sol}">${esc(s.sol ? txt('solhide') : txt('sol'))}</button><button type="button" class="btn ghost" data-xa="new">↻ ${esc(txt('fresh'))}</button>${reportLink({ area: 'Bäume', id: def.id + '#' + X.seed, name: tx(def.title), answer: ans })}</div>
    ${hint}${sol}
  </article>`;
}
function renderTrEx() {
  const root = document.getElementById('tr-ex'); if (!root) return;
  root.innerHTML = `<p class="small muted">${esc(txt('note'))}</p>` + [1, 2, 3, 4].map(l => `<div class="tex-lvl"><div class="tex-lh"><span class="tex-ln">${esc(txt('lvl'))} ${l}</span><h3>${esc(tx(LVL[l].t))}</h3><p class="small muted">${esc(tx(LVL[l].d))}</p></div><div class="xts">${TEX.filter(d => d.lvl === l).map(txCardHTML).join('')}</div></div>`).join('');
}
function txRerender(id, focusSel) {
  const el = document.getElementById('tex-' + id); if (!el) return;
  const tmp = document.createElement('div'); tmp.innerHTML = txCardHTML(txDef(id)); const neu = tmp.firstElementChild; el.replaceWith(neu);
  if (focusSel) neu.querySelector(focusSel)?.focus({ preventScroll: true });
}
function trExClick(e) {
  const b = e.target.closest('[data-xa]'); if (!b) return;
  const card = b.closest('[data-tex]'), id = card.dataset.tex, def = txDef(id), s = txSt(id), a = b.dataset.xa;
  if (a === 'check') {
    card.querySelectorAll('[data-xf]').forEach(i => { if (i.type === 'radio') { if (i.checked) s.vals[i.dataset.xf] = i.value; } else s.vals[i.dataset.xf] = i.value; });
    s.res = def.check(txInst(def).I, s.vals);
    if (def.id === 'b9') { const all = s.res.every(r => r.ok); try { stRecord(def.topic, all, s.res.map(r => r.tip).find(Boolean)); } catch (er) {} }
    else s.res.forEach(r => { try { stRecord(def.topic, r.ok, r.tip); } catch (er) {} });
  }
  if (a === 'hint') s.hint = !s.hint;
  if (a === 'sol') s.sol = !s.sol;
  if (a === 'new') { TXS.x[id] = { seed: newSeed(), vals: {} }; }
  if (a === 'walk') { const I = txInst(def).I; TRS.walk.custom = tClone(I.t); TRS.walk.tree = 'custom'; TRS.walk.cache = null; trWalk(); document.getElementById('trees-walk')?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' }); return; }
  txSave(); txRerender(id, `[data-xa="${a}"]`);
}
function trExInput(e) {
  const i = e.target.closest('[data-xf]'); if (!i) return;
  const id = i.closest('[data-tex]').dataset.tex, s = txSt(id);
  if (i.type === 'radio') { if (i.checked) s.vals[i.dataset.xf] = i.value; } else s.vals[i.dataset.xf] = i.value;
  txSave();
}
