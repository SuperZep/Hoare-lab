/* ================= Bäume: code blocks with a comment switch ================= */
/* each line: [code, comment DE, comment EN]; a line with empty code and a comment is a comment-only line */
const CMS = {};
const CMCH = { java: '//', hs: '--', pl: '%' };
const cmSrc = lines => lines.map(l => l[0]).join('\n');
function cmBlock(id, lg, lines) {
  const ch = CMCH[lg], on = CMS[id] !== false; // comments are on unless switched off
  const cw = Math.max(...lines.map(l => l[0].length)) + 1;
  const body = lines.map(([code, de, en]) => {
    const only = !code && de, txt2 = de ? `${ch} ${lang === 'de' ? de : (en || de)}` : '';
    return `<span class="cl${only ? ' cl-c' : ''}${de ? '' : ' cl-n'}" style="--in:${code.length - code.trimStart().length}ch"><span class="cc">${code ? esc(code) : ' '}</span>${de ? `<span class="cm">${esc(txt2)}</span>` : ''}</span>`;
  }).join('');
  const lab = lang === 'de' ? 'Kommentare' : 'Comments';
  return `<div class="cmb${on ? ' cm-on' : ''}" data-cmb="${id}"><label class="cmsw"><input type="checkbox" role="switch" data-cm="${id}"${on ? ' checked' : ''} aria-label="${lab}"><span class="sw" aria-hidden="true"></span><span>${lab}</span></label><pre class="code cmc" style="--cw:${cw}ch">${body}</pre></div>`;
}
function cmToggle(e) {
  const i = e.target.closest('[data-cm]'); if (!i) return false;
  CMS[i.dataset.cm] = i.checked;
  i.closest('.cmb')?.classList.toggle('cm-on', i.checked);
  return true;
}

/* section 07 */
const CODE_JAVA = [
  ['class Knoten {', 'Bauplan für einen Knoten', 'blueprint for one node'],
  ['  int wert;', 'der gespeicherte Wert', 'the stored value'],
  ['  Knoten links, rechts;', 'Referenzen auf die Kinder; null = kein Kind', 'references to the children; null = no child'],
  ['  Knoten(int wert) { this.wert = wert; }', 'Konstruktor: neuer Knoten, noch ohne Kinder', 'constructor: a new node, no children yet'],
  ['}', 'Ende der Klasse', 'end of the class'],
  [''],
  ['static int summe(Knoten n) {', 'Summe aller Werte im Teilbaum mit Wurzel n', 'sum of all values in the subtree rooted at n'],
  ['  if (n == null) return 0;', 'Basisfall: der leere Baum hat Summe 0', 'base case: the empty tree has sum 0'],
  ['  return n.wert + summe(n.links) + summe(n.rechts);', 'eigener Wert + Summe links + Summe rechts', 'own value + sum on the left + sum on the right'],
  ['}', 'Ende der Methode', 'end of the method'],
  [''],
  ['static Knoten fuegeEin(Knoten n, int k) {', 'fügt k ein und gibt die Wurzel zurück', 'inserts k and returns the root'],
  ['  if (n == null) return new Knoten(k);', 'freier Platz gefunden: hier entsteht ein neues Blatt', 'free spot found: a new leaf is created here'],
  ['  if (k < n.wert) n.links = fuegeEin(n.links, k);', 'kleiner: im linken Teilbaum weiter, Ergebnis wieder anhängen', 'smaller: continue in the left subtree and re-attach the result'],
  ['  else if (k > n.wert) n.rechts = fuegeEin(n.rechts, k);', 'größer: im rechten Teilbaum weiter', 'larger: continue in the right subtree'],
  ['  return n;', 'n bleibt die Wurzel (bei Gleichheit ändert sich nichts)', 'n stays the root (nothing changes if equal)'],
  ['}', 'Ende der Methode', 'end of the method']
];
const CODE_HS = [
  ['data Tree a = Leaf | Node (Tree a) a (Tree a)', 'ein Baum ist leer (Leaf) oder ein Knoten: links, Wert, rechts', 'a tree is empty (Leaf) or a node: left, value, right'],
  [''],
  ['sumTree :: Num a => Tree a -> a', 'Typ: Baum mit Zahlen hinein, eine Zahl heraus', 'type: a tree of numbers in, a number out'],
  ['sumTree Leaf         = 0', 'leerer Baum: Summe 0', 'empty tree: sum 0'],
  ['sumTree (Node l x r) = sumTree l + x + sumTree r', 'Knoten: Summe links + Wert + Summe rechts', 'node: sum on the left + value + sum on the right'],
  [''],
  ['insert :: Ord a => a -> Tree a -> Tree a', 'die Werte müssen vergleichbar sein (Ord)', 'the values must be comparable (Ord)'],
  ['insert k Leaf = Node Leaf k Leaf', 'leerer Platz: neuer Knoten ohne Kinder', 'empty spot: a new node without children'],
  ['insert k t@(Node l x r)', 't@ gibt dem ganzen Knoten den Namen t', 't@ gives the whole node the name t'],
  ['  | k < x     = Node (insert k l) x r', 'kleiner: neuer linker Teilbaum, der Rest wird übernommen', 'smaller: a new left subtree, the rest is reused'],
  ['  | k > x     = Node l x (insert k r)', 'größer: neuer rechter Teilbaum', 'larger: a new right subtree'],
  ['  | otherwise = t', 'gleich: den Baum unverändert zurückgeben', 'equal: return the tree unchanged']
];
const CODE_PL = [
  ['', 'nil = leerer Baum, node(L, X, R) = Knoten', 'nil = empty tree, node(L, X, R) = node'],
  ['summe(nil, 0).', 'Fakt: der leere Baum hat Summe 0', 'fact: the empty tree has sum 0'],
  ['summe(node(L, X, R), S) :-', 'Regel: S ist die Summe des Knotens, wenn …', 'rule: S is the sum of the node if …'],
  ['    summe(L, SL), summe(R, SR),', '… SL und SR die Summen der Teilbäume sind', '… SL and SR are the sums of the subtrees'],
  ['    S is SL + X + SR.', '… und S daraus berechnet wird (nur is rechnet)', '… and S is computed from them (only is computes)'],
  [''],
  ['einf(K, nil, node(nil, K, nil)).', 'in den leeren Baum: ein neues Blatt', 'into the empty tree: a new leaf'],
  ['einf(K, node(L, X, R), node(L1, X, R)) :-', 'links einfügen gibt einen neuen linken Teilbaum L1 …', 'inserting on the left gives a new left subtree L1 …'],
  ['    K < X, einf(K, L, L1).', '… falls K kleiner als X ist', '… if K is smaller than X'],
  ['einf(K, node(L, X, R), node(L, X, R1)) :-', 'rechts einfügen gibt einen neuen rechten Teilbaum R1 …', 'inserting on the right gives a new right subtree R1 …'],
  ['    K > X, einf(K, R, R1).', '… falls K größer als X ist', '… if K is larger than X'],
  ['einf(K, node(L, K, R), node(L, K, R)).', 'K ist schon da: der Baum bleibt gleich', 'K is already there: the tree stays the same']
];

/* exercise 3.1 (Java) – comments describe each line, they do not reveal the result */
const JNODE_L = [
  ['class Knoten {', 'ein Knoten des Baums', 'a node of the tree'],
  ['  int wert;', 'Wert des Knotens', 'value of the node'],
  ['  Knoten links, rechts;', 'Kinder; null = kein Kind', 'children; null = no child'],
  ['}', 'Ende der Klasse', 'end of the class'],
  ['']
];
const JV_L = {
  sum: [['static int f(Knoten n) {', 'f bekommt die Wurzel eines Teilbaums', 'f receives the root of a subtree'], ['  if (n == null) return 0;', 'leerer Baum: Ergebnis 0', 'empty tree: result 0'], ['  return n.wert + f(n.links) + f(n.rechts);', 'eigener Wert plus die Ergebnisse beider Teilbäume', 'own value plus the results of both subtrees'], ['}', 'Ende der Methode', 'end of the method']],
  leaves: [['static int f(Knoten n) {', 'f bekommt die Wurzel eines Teilbaums', 'f receives the root of a subtree'], ['  if (n == null) return 0;', 'leerer Baum: Ergebnis 0', 'empty tree: result 0'], ['  if (n.links == null && n.rechts == null) return 1;', 'Knoten ohne Kinder: Ergebnis 1', 'node without children: result 1'], ['  return f(n.links) + f(n.rechts);', 'sonst: Ergebnisse der Teilbäume addieren (der Knoten selbst zählt nicht)', 'otherwise: add the results of the subtrees (the node itself does not count)'], ['}', 'Ende der Methode', 'end of the method']],
  height: [['static int f(Knoten n) {', 'f bekommt die Wurzel eines Teilbaums', 'f receives the root of a subtree'], ['  if (n == null) return -1;', 'leerer Baum: Ergebnis −1 (nicht 0!)', 'empty tree: result −1 (not 0!)'], ['  return 1 + Math.max(f(n.links), f(n.rechts));', '1 plus das größere der beiden Teilergebnisse', '1 plus the larger of the two partial results'], ['}', 'Ende der Methode', 'end of the method']],
  one: [['static int f(Knoten n) {', 'f bekommt die Wurzel eines Teilbaums', 'f receives the root of a subtree'], ['  if (n == null) return 0;', 'leerer Baum: Ergebnis 0', 'empty tree: result 0'], ['  int c = 0;', 'Beitrag dieses Knotens, zunächst 0', 'contribution of this node, 0 at first'], ['  if ((n.links == null) != (n.rechts == null)) c = 1;', 'wahr, wenn genau eins der beiden Kinder fehlt', 'true if exactly one of the two children is missing'], ['  return c + f(n.links) + f(n.rechts);', 'eigener Beitrag plus die Ergebnisse der Teilbäume', 'own contribution plus the results of the subtrees'], ['}', 'Ende der Methode', 'end of the method']],
  path: [['static int pfad(Knoten wurzel) {', 'keine Rekursion: eine Schleife läuft durch den Baum', 'no recursion: a loop walks through the tree'], ['  int s = 0;', 'die Summe beginnt bei 0', 'the sum starts at 0'], ['  Knoten c = wurzel;', 'c ist der aktuelle Knoten, Start an der Wurzel', 'c is the current node, starting at the root'], ['  while (c != null) {', 'solange es einen Knoten gibt', 'as long as there is a node'], ['    s = s + c.wert;', 'Wert des aktuellen Knotens dazuzählen', 'add the value of the current node'], ['    if (c.wert % 2 == 0) c = c.links;', 'gerader Wert (Rest 0 beim Teilen durch 2): nach links', 'even value (remainder 0 when divided by 2): go left'], ['    else c = c.rechts;', 'ungerader Wert: nach rechts', 'odd value: go right'], ['  }', 'Ende der Schleife', 'end of the loop'], ['  return s;', 'die gesammelte Summe', 'the collected sum'], ['}', 'Ende der Methode', 'end of the method']]
};
/* exercise 3.2 (Haskell) */
const HSDEF_L = t => [
  ['data Tree a = Leaf | Node (Tree a) a (Tree a)', 'leer (Leaf) oder Knoten: links, Wert, rechts', 'empty (Leaf) or a node: left, value, right'],
  [''],
  ['foldTree :: (b -> a -> b -> b) -> b -> Tree a -> b', 'f verarbeitet einen Knoten, z ersetzt jedes Leaf', 'f handles a node, z replaces every Leaf'],
  ['foldTree f z Leaf         = z', 'leerer Baum: einfach der Startwert z', 'empty tree: simply the start value z'],
  ['foldTree f z (Node l x r) = f (foldTree f z l) x (foldTree f z r)', 'erst beide Teilbäume falten, dann f auf (links, Wert, rechts) anwenden', 'fold both subtrees first, then apply f to (left, value, right)'],
  [''],
  ['t :: Tree Int', 'ein Baum mit ganzen Zahlen', 'a tree of integers'],
  ['t = ' + t, 'derselbe Baum wie im Bild', 'the same tree as in the picture']
];
/* exercise 3.3 (Prolog) model solutions */
const PV_L = {
  summe: [['summe(nil, 0).', 'leerer Baum: Summe 0', 'empty tree: sum 0'], ['summe(node(L, X, R), S) :-', 'ein Knoten mit Wert X …', 'a node with value X …'], ['    summe(L, SL), summe(R, SR),', '… Summen der beiden Teilbäume bestimmen', '… determine the sums of both subtrees'], ['    S is SL + X + SR.', '… und mit is ausrechnen', '… and compute with is']],
  anzahl: [['anzahl(nil, 0).', 'leerer Baum: 0 Knoten', 'empty tree: 0 nodes'], ['anzahl(node(L, _, R), N) :-', 'ein Knoten (der Wert ist egal: _) …', 'a node (the value does not matter: _) …'], ['    anzahl(L, NL), anzahl(R, NR),', '… Knoten links und rechts zählen', '… count the nodes on the left and right'], ['    N is NL + NR + 1.', '… plus 1 für den Knoten selbst', '… plus 1 for the node itself']],
  blaetter: [['blaetter(nil, 0).', 'leerer Baum: keine Blätter', 'empty tree: no leaves'], ['blaetter(node(nil, _, nil), 1).', 'ein Blatt: beide Teilbäume sind leer', 'a leaf: both subtrees are empty'], ['blaetter(node(L, _, R), N) :-', 'linker Teilbaum nicht leer:', 'left subtree not empty:'], ['    L \\= nil,', 'schließt den Fall „Blatt“ aus, sonst zwei Antworten', 'rules out the leaf case, otherwise two answers'], ['    blaetter(L, NL), blaetter(R, NR),', 'Blätter auf beiden Seiten zählen', 'count the leaves on both sides'], ['    N is NL + NR.', 'und addieren', 'and add them'], ['blaetter(node(nil, _, R), N) :-', 'links leer, rechts nicht:', 'left empty, right not:'], ['    R \\= nil, blaetter(R, N).', 'nur die rechte Seite zählt', 'only the right side counts']],
  spiegel: [['spiegel(nil, nil).', 'der leere Baum bleibt leer', 'the empty tree stays empty'], ['spiegel(node(L, X, R), node(R2, X, L2)) :-', 'Seiten tauschen: gespiegeltes R kommt nach links', 'swap sides: the mirrored R goes to the left'], ['    spiegel(L, L2), spiegel(R, R2).', 'beide Teilbäume selbst spiegeln', 'mirror both subtrees themselves']]
};
function trCode() {
  const put = (id, lg, L) => { const el = document.getElementById(id); if (el) el.innerHTML = cmBlock(id, lg, L); };
  put('tr-code-java', 'java', CODE_JAVA); put('tr-code-hs', 'hs', CODE_HS); put('tr-code-pl', 'pl', CODE_PL);
}
