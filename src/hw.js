/* ================= Hausaufgaben mit Lösung: Übungsblatt 6 (HA 3 Rekursion, HA 5 MinMaxTree) ================= */
const HWT = {
  de: { show: 'Lösung Schritt für Schritt', next: 'Nächster Schritt', all: 'Alle Schritte', hide: 'Lösung ausblenden', step: 'Schritt {i} von {n}', try: 'Erst selbst versuchen, dann Schritt für Schritt aufdecken.',
        check: 'Prüfen', call: 'Aufruf', ok: 'richtig', expected: 'richtig wäre', fill: 'Trage die Werte ein (Komma oder Punkt).',
        fun: 'Funktion', coef: 'Koeffizienten, höchster Grad zuerst', ivl: 'Intervall', l: 'l', r: 'r', ext: 'Extremstelle (Teil c)', roots: 'Nullstellen (Teil d, e)', guard: 'Schutz gegen Endlosrekursion (m == l || m == r)', run: 'Berechnen',
        calls: 'Aufrufe', dec: 'Entscheidung', left: 'links weiter', right: 'rechts weiter', done: 'fertig', exact: 'genau getroffen', small: 'Intervall ≤ ε', stuck: 'm == l oder m == r', more: '… {n} weitere Aufrufe …',
        so: 'Endlosrekursion: Der Rechner hat nach {n} Aufrufen abgebrochen, Java bricht mit StackOverflowError ab. Das Intervall wird nie schmaler als ε = 1e-15, weil benachbarte double-Zahlen hier weiter als 1e-15 auseinanderliegen.',
        res: 'Ergebnis', bad: 'Bitte Zahlen eingeben, l < r.', deg: 'Grad 1 bis 5.', extonly: 'Die Extremstelle gibt es hier nur für quadratische Funktionen.', noroots: 'Die Voraussetzung ist verletzt: Nicht alle Nullstellen liegen getrennt im Intervall.',
        newgame: 'Neues Spiel: du beginnst', cpu: 'Neues Spiel: Computer beginnt', you: 'Du bist O (Max), der Computer ist X (Min).', yturn: 'Du bist am Zug.', cturn: 'Der Computer denkt …', cturn2: 'Der Computer rechnet – folge dem Code.', skip: '⏭ Zug sofort zeigen', codesw: 'Code mitlaufen lassen', codewait: 'Mach deinen ersten Zug: Dann siehst du hier Zeile für Zeile, wie unfold, makeMove und score den Zug des Computers finden.', win_o: 'Du hast gewonnen! (Bewertung +1)', win_x: 'Der Computer hat gewonnen. (Bewertung −1)', draw: 'Unentschieden. (Bewertung 0)', hints: 'Bewertungen zeigen',
        hintx: 'Die Zahl in einem freien Feld ist score() des Nachfolgers, wenn du dort spielst: +1 du gewinnst sicher, 0 unentschieden, −1 du verlierst bei bestem Spiel des Computers.' },
  en: { show: 'Step-by-step solution', next: 'Next step', all: 'All steps', hide: 'Hide solution', step: 'Step {i} of {n}', try: 'Try it yourself first, then reveal step by step.',
        check: 'Check', call: 'Call', ok: 'correct', expected: 'correct would be', fill: 'Enter the values (comma or point).',
        fun: 'Function', coef: 'Coefficients, highest degree first', ivl: 'Interval', l: 'l', r: 'r', ext: 'Extremum (part c)', roots: 'Roots (parts d, e)', guard: 'Guard against infinite recursion (m == l || m == r)', run: 'Compute',
        calls: 'Calls', dec: 'Decision', left: 'go left', right: 'go right', done: 'done', exact: 'exact hit', small: 'interval ≤ ε', stuck: 'm == l or m == r', more: '… {n} more calls …',
        so: 'Infinite recursion: the calculator stopped after {n} calls, Java stops with a StackOverflowError. The interval never gets narrower than ε = 1e-15, because neighbouring double numbers are more than 1e-15 apart here.',
        res: 'Result', bad: 'Please enter numbers with l < r.', deg: 'Degree 1 to 5.', extonly: 'Here the extremum is only available for quadratic functions.', noroots: 'The precondition is violated: not all roots lie separately in the interval.',
        newgame: 'New game: you start', cpu: 'New game: computer starts', you: 'You are O (Max), the computer is X (Min).', yturn: 'Your move.', cturn: 'The computer is thinking …', cturn2: 'The computer is computing – follow the code.', skip: '⏭ Show the move now', codesw: 'Run the code alongside', codewait: 'Make your first move: then you will see here, line by line, how unfold, makeMove and score find the computer’s move.', win_o: 'You won! (score +1)', win_x: 'The computer won. (score −1)', draw: 'Draw. (score 0)', hints: 'Show scores',
        hintx: 'The number in a free square is score() of the successor if you play there: +1 you win for sure, 0 draw, −1 you lose if the computer plays its best.' }
};
const hwt = (k, rep) => { let s = HWT[lang][k] ?? HWT.de[k] ?? k; if (rep) for (const r in rep) s = s.split('{' + r + '}').join(rep[r]); return s; };

/* ---------- code (each line: [code, comment DE, comment EN]) ---------- */
const HWCODE = {
  sqrt: [
    ['public static float sqrt(float uG, float oG, float x) {', 'sucht √x im Intervall [uG, oG]', 'looks for √x in the interval [uG, oG]'],
    ['  float m, epsilon = 1e-3f;', 'm = Mitte, epsilon = gewünschte Genauigkeit', 'm = middle, epsilon = desired precision'],
    ['  m = (uG + oG) / 2;', 'Mitte des Intervalls', 'middle of the interval'],
    ['  if (oG - uG <= epsilon) return m;', 'Intervall schmal genug: m ist gut genug', 'interval narrow enough: m is good enough'],
    ['  else if (m * m > x) return sqrt(uG, m, x);', 'm zu groß: Wurzel liegt links, also [uG, m]', 'm too large: the root is on the left, so [uG, m]'],
    ['  else return sqrt(m, oG, x);', 'sonst rechts weiter: [m, oG]', 'otherwise continue on the right: [m, oG]'],
    ['}', 'Ende der Methode', 'end of the method']],
  sqrtFix: [
    ['  if (oG - uG <= epsilon || m * m == x) return m;', 'NEU: genau getroffen → sofort fertig', 'NEW: exact hit → done at once']],
  sqClass: [
    ['public class SquareFun {', 'stellt a·x² + b·x + c dar', 'represents a·x² + b·x + c'],
    ['  private double a, b, c;', 'private: nur die Klasse selbst sieht die Koeffizienten (Datenkapselung)', 'private: only the class itself sees the coefficients (encapsulation)'],
    [''],
    ['  public SquareFun(double a, double b, double c) {', 'Konstruktor mit drei formalen Parametern', 'constructor with three formal parameters'],
    ['    this.a = a;', 'this.a ist das Attribut, a der Parameter', 'this.a is the attribute, a the parameter'],
    ['    this.b = b;', 'ebenso für b', 'the same for b'],
    ['    this.c = c;', 'und für c', 'and for c'],
    ['  }', 'Ende des Konstruktors', 'end of the constructor'],
    ['}', 'Ende der Klasse', 'end of the class']],
  helpers: [
    ['private static final double EPSILON = 1e-15;', 'die Genauigkeit aus der Aufgabe, als Konstante', 'the precision from the task, as a constant'],
    [''],
    ['private double value(double x) {', 'Hilfsmethode: f(x)', 'helper method: f(x)'],
    ['  return a * x * x + b * x + c;', 'a·x² + b·x + c, ohne vordefinierte Methoden', 'a·x² + b·x + c, without predefined methods'],
    ['}', 'Ende der Methode', 'end of the method'],
    [''],
    ['private double slope(double x) {', 'Hilfsmethode: Ableitung f′(x)', 'helper method: derivative f′(x)'],
    ['  return 2 * a * x + b;', 'die Ableitung von a·x² + b·x + c', 'the derivative of a·x² + b·x + c'],
    ['}', 'Ende der Methode', 'end of the method']],
  ext: [
    ['public double findExtremum(double l, double r) {', 'nicht statisch: arbeitet mit a, b, c dieses Objekts', 'not static: works with a, b, c of this object'],
    ['  double m = (l + r) / 2;', 'Mitte des Intervalls', 'middle of the interval'],
    ['  double dm = slope(m);', 'Steigung in der Mitte', 'slope in the middle'],
    ['  if (r - l <= EPSILON || dm == 0 || m == l || m == r) return m;', 'fertig: schmal genug, genau getroffen oder kein Fortschritt mehr', 'done: narrow enough, exact hit, or no more progress'],
    ['  if ((dm > 0) == (a > 0)) return findExtremum(l, m);', 'gleiche Vorzeichen: Extremstelle liegt links', 'same signs: the extremum is on the left'],
    ['  return findExtremum(m, r);', 'verschiedene Vorzeichen: rechts', 'different signs: on the right'],
    ['}', 'Ende der Methode', 'end of the method']],
  roots: [
    ['private double findRoot(double u, double o) {', 'genau eine Nullstelle liegt in [u, o]', 'exactly one root lies in [u, o]'],
    ['  double m = (u + o) / 2;', 'Mitte', 'middle'],
    ['  double fm = value(m);', 'Funktionswert in der Mitte', 'function value in the middle'],
    ['  if (o - u <= EPSILON || fm == 0 || m == u || m == o) return m;', 'fertig wie oben, f(m) == 0 heißt genau getroffen', 'done as above, f(m) == 0 means an exact hit'],
    ['  if ((slope(m) > 0) == (fm > 0)) return findRoot(u, m);', 'Vorzeichen von f′(m) und f(m) gleich: Nullstelle links', 'signs of f′(m) and f(m) equal: root on the left'],
    ['  return findRoot(m, o);', 'sonst rechts', 'otherwise on the right'],
    ['}', 'Ende der Methode', 'end of the method'],
    [''],
    ['public double[] getRoots(double l, double r) {', 'beide Nullstellen als Array', 'both roots as an array'],
    ['  double x = findExtremum(l, r);', 'die Extremstelle trennt die beiden Nullstellen', 'the extremum separates the two roots'],
    ['  double[] roots = new double[2];', 'Platz für zwei Ergebnisse', 'room for two results'],
    ['  roots[0] = findRoot(l, x);', 'linke Nullstelle in [l, x]', 'left root in [l, x]'],
    ['  roots[1] = findRoot(x, r);', 'rechte Nullstelle in [x, r]', 'right root in [x, r]'],
    ['  return roots;', 'Ergebnis zurückgeben', 'return the result'],
    ['}', 'Ende der Methode', 'end of the method']],
  poly: [
    ['public class PolyFun {', 'c_n·xⁿ + … + c_1·x + c_0', 'c_n·xⁿ + … + c_1·x + c_0'],
    ['  private double[] c;', 'c[i] ist der Koeffizient von x^i', 'c[i] is the coefficient of x^i'],
    ['  private static final double EPSILON = 1e-15;', 'Genauigkeit wie vorher', 'precision as before'],
    [''],
    ['  public PolyFun(double[] c) {', 'Konstruktor', 'constructor'],
    ['    this.c = new double[c.length];', 'eigene Kopie: niemand von außen kann sie ändern', 'own copy: nobody outside can change it'],
    ['    for (int i = 0; i < c.length; i++) this.c[i] = c[i];', 'Werte übernehmen', 'copy the values'],
    ['  }', 'Ende des Konstruktors', 'end of the constructor'],
    [''],
    ['  private double value(double x) {', 'f(x) = Summe c[i]·x^i', 'f(x) = sum of c[i]·x^i'],
    ['    double s = 0;', 'Summe beginnt bei 0', 'the sum starts at 0'],
    ['    for (int i = 0; i < c.length; i++) s = s + c[i] * Math.pow(x, i);', 'Math.pow ist hier ausdrücklich erlaubt', 'Math.pow is explicitly allowed here'],
    ['    return s;', 'Ergebnis', 'result'],
    ['  }', 'Ende der Methode', 'end of the method'],
    [''],
    ['  private PolyFun derivative() {', 'die Ableitung ist wieder ein Polynom, Grad n − 1', 'the derivative is a polynomial again, degree n − 1'],
    ['    double[] d = new double[c.length - 1];', 'ein Koeffizient weniger', 'one coefficient fewer'],
    ['    for (int i = 1; i < c.length; i++) d[i - 1] = i * c[i];', '(c_i·x^i)′ = i·c_i·x^(i−1)', '(c_i·x^i)′ = i·c_i·x^(i−1)'],
    ['    return new PolyFun(d);', 'neues Objekt, das alte bleibt unverändert', 'a new object, the old one stays unchanged'],
    ['  }', 'Ende der Methode', 'end of the method'],
    [''],
    ['  private double findRoot(double u, double o, PolyFun d) {', 'wie bei SquareFun, d ist die Ableitung', 'as in SquareFun, d is the derivative'],
    ['    double m = (u + o) / 2;', 'Mitte', 'middle'],
    ['    double fm = value(m);', 'f(m)', 'f(m)'],
    ['    if (o - u <= EPSILON || fm == 0 || m == u || m == o) return m;', 'fertig', 'done'],
    ['    if ((d.value(m) > 0) == (fm > 0)) return findRoot(u, m, d);', 'gleiche Vorzeichen: links', 'same signs: left'],
    ['    return findRoot(m, o, d);', 'sonst rechts', 'otherwise right'],
    ['  }', 'Ende der Methode', 'end of the method'],
    [''],
    ['  public double[] getRoots(double l, double r) {', 'alle n Nullstellen', 'all n roots'],
    ['    int n = c.length - 1;', 'Grad des Polynoms', 'degree of the polynomial'],
    ['    double[] cut = new double[n + 1];', 'Trennstellen: l, die Extremstellen, r', 'cut points: l, the extrema, r'],
    ['    cut[0] = l;', 'linker Rand', 'left end'],
    ['    cut[n] = r;', 'rechter Rand', 'right end'],
    ['    PolyFun d = derivative();', 'Ableitung bilden', 'build the derivative'],
    ['    if (n > 1) {', 'ab Grad 2 gibt es Extremstellen', 'from degree 2 on there are extrema'],
    ['      double[] ext = d.getRoots(l, r);', 'Rekursion über den Grad: Nullstellen der Ableitung', 'recursion over the degree: roots of the derivative'],
    ['      for (int i = 0; i < n - 1; i++) cut[i + 1] = ext[i];', 'sie liegen sortiert zwischen l und r', 'they lie sorted between l and r'],
    ['    }', 'Ende der Fallunterscheidung', 'end of the case'],
    ['    double[] roots = new double[n];', 'Platz für n Nullstellen', 'room for n roots'],
    ['    for (int i = 0; i < n; i++) roots[i] = findRoot(cut[i], cut[i + 1], d);', 'in jedem Stück genau eine Nullstelle', 'exactly one root in each piece'],
    ['    return roots;', 'Ergebnis', 'result'],
    ['  }', 'Ende der Methode', 'end of the method'],
    ['}', 'Ende der Klasse', 'end of the class']],
  given: [
    ['public class MinMaxTree {', 'ein Knoten des Spielbaums (vorgegeben)', 'a node of the game tree (given)'],
    ['  private GameState state;', 'der Spielzustand in diesem Knoten', 'the game state in this node'],
    ['  private final boolean min;', 'true: Min (X, Computer) ist am Zug', 'true: Min (X, computer) is to move'],
    ['  private MinMaxTree[] successors;', 'die Kinder: ein Knoten pro möglichem Zug', 'the children: one node per possible move'],
    [''],
    ['  public MinMaxTree(boolean min, GameState state) {', 'Konstruktor', 'constructor'],
    ['    this.min = min;', 'wer am Zug ist', 'who is to move'],
    ['    this.state = state;', 'welcher Zustand', 'which state'],
    ['    this.successors = null;', 'Nachfolger sind noch nicht berechnet', 'successors are not computed yet'],
    ['  }', 'Ende des Konstruktors', 'end of the constructor'],
    ['  // dazu Getter: getSuccessors(), getState(), isMin()', '', '']],
  unfold: [
    ['public MinMaxTree unfold() {', 'eine Ebene ausklappen', 'unfold one level'],
    ['  MinMaxTree result = new MinMaxTree(min, state);', 'neues Objekt: this bleibt unverändert', 'a new object: this stays unchanged'],
    ['  GameState[] next = state.getSuccessors(min);', 'alle Zustände nach einem Zug des aktiven Spielers', 'all states after one move of the active player'],
    ['  result.successors = new MinMaxTree[next.length];', 'gleich viele Kinder wie Züge', 'as many children as moves'],
    ['  for (int i = 0; i < next.length; i++) {', 'für jeden Zug …', 'for every move …'],
    ['    result.successors[i] = new MinMaxTree(!min, next[i]);', '… ein Kind, und dort ist der andere Spieler am Zug', '… one child, where the other player is to move'],
    ['  }', 'Ende der Schleife', 'end of the loop'],
    ['  return result;', 'den neuen Baum zurückgeben', 'return the new tree'],
    ['}', 'Ende der Methode', 'end of the method']],
  unfoldD: [
    ['public MinMaxTree unfold(int depth) {', 'Überladen: gleicher Name, anderer Parameter', 'overloading: same name, different parameter'],
    ['  if (depth <= 0) {', 'Basisfall: Tiefe 0', 'base case: depth 0'],
    ['    return new MinMaxTree(min, state);', 'nur die Wurzel, ohne Nachfolger', 'just the root, without successors'],
    ['  }', 'Ende des Basisfalls', 'end of the base case'],
    ['  MinMaxTree result = unfold();', 'eine Ebene mit unfold() aus Teil a', 'one level with unfold() from part a'],
    ['  for (int i = 0; i < result.successors.length; i++) {', 'für jedes Kind …', 'for every child …'],
    ['    result.successors[i] = result.successors[i].unfold(depth - 1);', '… rekursiv eine Ebene weniger tief ausklappen', '… unfold recursively one level less deep'],
    ['  }', 'Ende der Schleife', 'end of the loop'],
    ['  return result;', 'fertiger Baum bis zur Tiefe depth', 'finished tree down to depth'],
    ['}', 'Ende der Methode', 'end of the method']],
  score: [
    ['private int score() {', 'private: nur innerhalb der Klasse nutzbar', 'private: only usable inside the class'],
    ['  if (successors == null || successors.length == 0) {', 'keine Nachfolger: Blatt des Baums', 'no successors: a leaf of the tree'],
    ['    return state.evaluate();', '−1 Min hat gewonnen, 1 Max, 0 sonst', '−1 Min has won, 1 Max, 0 otherwise'],
    ['  }', 'Ende des Basisfalls', 'end of the base case'],
    ['  int best = successors[0].score();', 'Startwert: Bewertung des ersten Kindes', 'start value: score of the first child'],
    ['  for (int i = 1; i < successors.length; i++) {', 'die übrigen Kinder', 'the remaining children'],
    ['    if (min) best = Math.min(best, successors[i].score());', 'Min am Zug: das Kleinste zählt', 'Min to move: the smallest counts'],
    ['    else best = Math.max(best, successors[i].score());', 'Max am Zug: das Größte zählt', 'Max to move: the largest counts'],
    ['  }', 'Ende der Schleife', 'end of the loop'],
    ['  return best;', 'Bewertung dieses Knotens', 'score of this node'],
    ['}', 'Ende der Methode', 'end of the method']],
  move: [
    ['public MinMaxTree makeMove() {', 'besten Nachfolger zurückgeben', 'return the best successor'],
    ['  MinMaxTree best = successors[0];', 'bisher bester: das erste Kind', 'best so far: the first child'],
    ['  int bestScore = best.score();', 'seine Bewertung (private, aber gleiche Klasse: erlaubt)', 'its score (private, but same class: allowed)'],
    ['  for (int i = 1; i < successors.length; i++) {', 'die übrigen Kinder vergleichen', 'compare the remaining children'],
    ['    int s = successors[i].score();', 'Bewertung des Kindes', 'score of the child'],
    ['    if (min ? s < bestScore : s > bestScore) {', 'Min will klein, Max will groß', 'Min wants small, Max wants large'],
    ['      best = successors[i];', 'neuer bester Nachfolger', 'new best successor'],
    ['      bestScore = s;', 'und seine Bewertung', 'and its score'],
    ['    }', 'Ende der Bedingung', 'end of the condition'],
    ['  }', 'Ende der Schleife', 'end of the loop'],
    ['  return best;', 'bei Gleichstand bleibt der erste – erlaubt', 'on a tie the first one stays – allowed'],
    ['}', 'Ende der Methode', 'end of the method']]
};
const hcode = (id, key) => cmBlock('hw-' + id, 'java', HWCODE[key]);

/* ---------- step-by-step solutions ---------- */
const HWSTEPS = {
  a: [
    { t: M('Den ersten Aufruf rechnen', 'Compute the first call'), p: M('sqrt(0, 4, 4): m = (0 + 4) / 2 = 2. Das Intervall ist 4 breit, also nicht fertig. m·m = 4 ist nicht größer als x = 4, also geht es mit sqrt(m, oG, x) = sqrt(2, 4, 4) rechts weiter.', 'sqrt(0, 4, 4): m = (0 + 4) / 2 = 2. The interval is 4 wide, so not done. m·m = 4 is not larger than x = 4, so it continues on the right with sqrt(m, oG, x) = sqrt(2, 4, 4).') },
    { t: M('Die nächsten drei Aufrufe', 'The next three calls'), p: M('sqrt(2, 4, 4): m = 3, 9 > 4 → links: sqrt(2, 3, 4). Dann m = 2,5, 6,25 > 4 → sqrt(2, 2.5, 4). Dann m = 2,25. Die Tabelle: (m, uG, oG) = (2, 0, 4), (3, 2, 4), (2,5; 2; 3), (2,25; 2; 2,5).', 'sqrt(2, 4, 4): m = 3, 9 > 4 → left: sqrt(2, 3, 4). Then m = 2.5, 6.25 > 4 → sqrt(2, 2.5, 4). Then m = 2.25. The table: (m, uG, oG) = (2, 0, 4), (3, 2, 4), (2.5, 2, 3), (2.25, 2, 2.5).'), table: 1 },
    { t: M('Was passiert hier?', 'What is happening here?'), anim: 'sqrt', p: M('Schon im ersten Aufruf ist m = 2 die exakte Wurzel. Die Methode bemerkt das aber nicht: Sie prüft nur m·m > x, und bei Gleichheit geht sie nach rechts. Danach ist uG immer 2, und das Intervall nähert sich der 2 nur noch von rechts. Erst nach 13 Aufrufen ist es höchstens 1e-3 breit; zurück kommt 2,0004883 statt 2.', 'Already in the first call, m = 2 is the exact root. But the method does not notice: it only checks m·m > x, and on equality it goes right. After that uG is always 2 and the interval only approaches 2 from the right. Only after 13 calls is it at most 1e-3 wide; the result is 2.0004883 instead of 2.') },
    { t: M('Das Problem beheben', 'Fixing the problem'), p: M('Eine kleine Änderung genügt: Bei einem Treffer sofort aufhören. Dann liefert sqrt(0, 4, 4) nach einem Aufruf genau 2. Mit float ist == hier unproblematisch, weil 2 · 2 = 4 exakt darstellbar ist. Allgemein trifft man den Wert selten genau; dann bleibt es bei der Näherung auf ε.', 'A small change is enough: stop at once on a hit. Then sqrt(0, 4, 4) returns exactly 2 after one call. With float, == is fine here because 2 · 2 = 4 is exactly representable. In general you rarely hit the value exactly; then the approximation to ε remains.'), code: 'sqrtFix' }
  ],
  b: [
    { t: M('Attribute privat machen', 'Make the attributes private'), p: M('Die Aufgabe verlangt Datenkapselung: Die Koeffizienten a, b, c sind private. Von außen kommt man nur über den Konstruktor (und die Methoden) an sie heran.', 'The task requires encapsulation: the coefficients a, b, c are private. From outside they can only be reached through the constructor (and the methods).') },
    { t: M('Konstruktor schreiben', 'Write the constructor'), p: M('Die Parameter heißen wie die Attribute. this.a meint das Attribut des Objekts, a allein den Parameter.', 'The parameters have the same names as the attributes. this.a means the attribute of the object, a alone the parameter.'), code: 'sqClass' }
  ],
  c: [
    { t: M('Die Idee in einem Satz', 'The idea in one sentence'), p: M('Wie beim Zahlenraten: Mitte m nehmen, die Steigung dm = 2am + b dort ansehen, und nur in der Hälfte weitersuchen, in der die Extremstelle liegen muss.', 'Like a guessing game: take the middle m, look at the slope dm = 2am + b there, and only keep searching in the half where the extremum must be.') },
    { t: M('Welche Hälfte?', 'Which half?'), p: M('Ist a > 0, ist die Parabel nach oben offen (Tiefpunkt). Steigt sie bei m (dm > 0), liegt der Tiefpunkt links. Bei a < 0 ist alles umgekehrt. Zusammengefasst: gleiche Vorzeichen von a und dm → links, verschiedene → rechts. In Java: (dm > 0) == (a > 0).', 'If a > 0, the parabola opens upwards (a minimum). If it rises at m (dm > 0), the minimum is on the left. With a < 0 everything is reversed. In short: same signs of a and dm → left, different → right. In Java: (dm > 0) == (a > 0).') },
    { t: M('Hilfsmethoden und Konstante', 'Helper methods and a constant'), p: M('Hilfsmethoden sind in dieser Aufgabe erlaubt. f(x) und f′(x) als eigene Methoden machen den Rest lesbarer und werden in Teil d wiederverwendet.', 'Helper methods are allowed in this task. f(x) and f′(x) as separate methods make the rest readable and are reused in part d.'), code: 'helpers' },
    { t: M('Abbruchbedingungen', 'Stopping conditions'), p: M('Fertig ist die Suche, wenn das Intervall höchstens ε breit ist oder dm == 0 (genau getroffen). Dazu kommt m == l || m == r: Mit ε = 1e-15 kann es passieren, dass die Mitte zweier benachbarter double-Zahlen wieder eine der beiden ist. Ohne diese Bedingung endet die Rekursion dann nie (siehe Rechner unten, Beispiel x² − 200).', 'The search is done when the interval is at most ε wide or dm == 0 (exact hit). In addition m == l || m == r: with ε = 1e-15 it can happen that the middle of two neighbouring double numbers is one of the two again. Without this condition the recursion then never ends (see the calculator below, example x² − 200).') },
    { t: M('Die fertige Methode', 'The finished method'), p: M('Rekursiv, nicht statisch, ohne vordefinierte Methoden.', 'Recursive, not static, without predefined methods.'), code: 'ext' }
  ],
  d: [
    { t: M('Erst die Extremstelle', 'First the extremum'), p: M('Zwischen zwei Nullstellen liegt immer die Extremstelle. Mit findExtremum aus Teil c teilen wir [l, r] in [l, x] und [x, r]: In jedem Stück liegt genau eine Nullstelle.', 'The extremum always lies between the two roots. With findExtremum from part c we split [l, r] into [l, x] and [x, r]: each piece contains exactly one root.') },
    { t: M('Eine Nullstelle per binärer Suche', 'One root by binary search'), p: M('In einem Stück mit genau einer Nullstelle: f(m) == 0 → genau getroffen. Haben f′(m) und f(m) dasselbe Vorzeichen, liegt die Nullstelle links von m, sonst rechts. Beispiel aus Abbildung 1 (x² − 4x + 3) in [2, 4]: m = 3,5 gibt f = 1,25 > 0 und f′ = 3 > 0 → links; tatsächlich liegt die Nullstelle bei 3.', 'In a piece with exactly one root: f(m) == 0 → exact hit. If f′(m) and f(m) have the same sign, the root is left of m, otherwise right. Example from figure 1 (x² − 4x + 3) in [2, 4]: m = 3.5 gives f = 1.25 > 0 and f′ = 3 > 0 → left; indeed the root is at 3.') },
    { t: M('Zusammensetzen', 'Putting it together'), p: M('getRoots ruft findExtremum einmal und die Hilfsmethode findRoot zweimal auf. Keine pq-Formel, wie verlangt.', 'getRoots calls findExtremum once and the helper findRoot twice. No quadratic formula, as required.'), code: 'roots' }
  ],
  e: [
    { t: M('Was aus d) übertragbar ist', 'What carries over from d)'), p: M('Bei der Parabel trennte die Extremstelle die zwei Nullstellen. Allgemein gilt (Satz von Rolle): Zwischen zwei benachbarten Nullstellen eines Polynoms liegt eine Nullstelle seiner Ableitung. Hat p n verschiedene Nullstellen, hat p′ n − 1 Nullstellen, und die liegen genau dazwischen.', 'For the parabola, the extremum separated the two roots. In general (Rolle’s theorem): between two neighbouring roots of a polynomial lies a root of its derivative. If p has n distinct roots, p′ has n − 1 roots, lying exactly between them.') },
    { t: M('Rekursion über den Grad', 'Recursion over the degree'), p: M('Die Nullstellen von p′ findet man mit derselben Methode, nur einen Grad tiefer – bis Grad 1, wo es keine Extremstellen gibt. l, die Nullstellen von p′ und r zerschneiden [l, r] in n Stücke, in jedem liegt genau eine Nullstelle von p und p ist dort monoton.', 'The roots of p′ are found with the same method, just one degree lower – down to degree 1, where there are no extrema. l, the roots of p′ and r cut [l, r] into n pieces; each contains exactly one root of p, and p is monotonic there.') },
    { t: M('Suche pro Stück', 'Search per piece'), p: M('In jedem Stück dieselbe Regel wie in d): gleiche Vorzeichen von p′(m) und p(m) → links. Math.pow ist erlaubt.', 'In each piece the same rule as in d): same signs of p′(m) and p(m) → left. Math.pow is allowed.'), code: 'poly' }
  ],
  h5a: [
    { t: M('Was soll entstehen?', 'What should come out?'), p: M('Ein neuer Knoten mit demselben Zustand und demselben Spieler, darunter ein Kind pro möglichem Zug. this darf nicht verändert werden, also nicht this.successors setzen, sondern ein neues Objekt bauen.', 'A new node with the same state and the same player, with one child per possible move below it. this must not be changed, so do not set this.successors but build a new object.') },
    { t: M('Wer ist im Kind am Zug?', 'Who is to move in the child?'), p: M('TicTacToe wird abwechselnd gespielt: Ist in der Wurzel Min am Zug, ist es in den Kindern Max, also !min.', 'TicTacToe alternates: if Min is to move at the root, it is Max in the children, so !min.') },
    { t: M('Die fertige Methode', 'The finished method'), p: M('result.successors ist privat, aber wir sind in derselben Klasse: Zugriff erlaubt. getSuccessors(min) von GameState liefert die Zustände.', 'result.successors is private, but we are in the same class: access is allowed. getSuccessors(min) of GameState delivers the states.'), code: 'unfold' }
  ],
  h5b: [
    { t: M('Rekursiv denken', 'Think recursively'), p: M('Ein Baum der Tiefe d ist: eine Ebene ausklappen (Teil a), dann jedes Kind bis zur Tiefe d − 1 ausklappen. Tiefe 0 ist nur die Wurzel.', 'A tree of depth d is: unfold one level (part a), then unfold each child to depth d − 1. Depth 0 is just the root.') },
    { t: M('Die fertige Methode', 'The finished method'), p: M('Endet ein Spiel früher, liefert getSuccessors ein leeres Array; die Schleife läuft dann einfach nicht. Hilfsmethoden sind in dieser Aufgabe verboten, unfold() aus Teil a darf man aber benutzen.', 'If a game ends earlier, getSuccessors returns an empty array; then the loop simply does not run. Helper methods are forbidden in this task, but unfold() from part a may be used.'), code: 'unfoldD' }
  ],
  h5c: [
    { t: M('Blätter bewerten', 'Score the leaves'), p: M('Ein Knoten ohne Nachfolger (null oder leeres Array) wird mit evaluate() bewertet: −1, 1 oder 0.', 'A node without successors (null or an empty array) is scored with evaluate(): −1, 1 or 0.') },
    { t: M('Innere Knoten: Minimum oder Maximum', 'Inner nodes: minimum or maximum'), p: M('Min sucht das Kleinste, Max das Größte unter den Bewertungen der Kinder. Startwert ist das erste Kind, nicht 0 – sonst wäre z. B. ein Knoten, dessen Kinder alle −1 haben, für Max falsch mit 0 bewertet.', 'Min looks for the smallest, Max for the largest of the children’s scores. The start value is the first child, not 0 – otherwise, e.g., a node whose children all have −1 would be wrongly scored 0 for Max.') },
    { t: M('Die fertige Methode', 'The finished method'), p: M('Math.min und Math.max sind ausdrücklich erlaubt.', 'Math.min and Math.max are explicitly allowed.'), code: 'score' }
  ],
  h5d: [
    { t: M('Bestes Kind suchen', 'Look for the best child'), p: M('Wie in score(), aber wir merken uns das Kind selbst, nicht nur die Zahl. Min nimmt die kleinste, Max die größte Bewertung. Bei Gleichstand ist jedes optimale Kind erlaubt.', 'As in score(), but we remember the child itself, not just the number. Min takes the smallest, Max the largest score. On a tie any optimal child is allowed.') },
    { t: M('Die fertige Methode', 'The finished method'), p: M('Ein Durchlauf über die Kinder; score() pro Kind nur einmal aufrufen spart Zeit, weil score() den ganzen Teilbaum durchläuft.', 'One pass over the children; calling score() only once per child saves time, because score() goes through the whole subtree.'), code: 'move' }
  ]
};
const HWS = {};
function hwSol(id) {
  const steps = HWSTEPS[id], k = HWS[id] || 0, n = steps.length;
  if (!k) return `<div class="hws" data-hws="${id}"><button type="button" class="btn" data-hwa="next">${esc(hwt('show'))}</button></div>`;
  const items = steps.slice(0, k).map((s, i) => `<li class="hws-i"><b>${esc(tx(s.t))}</b><p>${esc(tx(s.p))}</p>${s.table ? hwTableSol() : ''}${s.code ? hcode(id + '-' + i, s.code) : ''}${s.anim ? tpHTML('hw-' + s.anim + '-' + lang, (HWANIM[s.anim + lang] ||= hwAnimSqrt())) : ''}</li>`).join('');
  return `<div class="hws" data-hws="${id}"><ol class="hws-l">${items}</ol><div class="row">${k < n ? `<button type="button" class="btn primary" data-hwa="next">${esc(hwt('next'))} (${k + 1}/${n})</button><button type="button" class="btn ghost" data-hwa="all">${esc(hwt('all'))}</button>` : ''}<button type="button" class="btn ghost" data-hwa="hide">${esc(hwt('hide'))}</button><span class="small muted">${esc(hwt('step', { i: k, n }))}</span></div></div>`;
}

/* ---------- part a: float trace + self-check table ---------- */
const f32 = Math.fround;
function sqrtTrace(uG, oG, x) {
  const rows = [], eps = f32(1e-3);
  for (let i = 0; i < 100; i++) {
    const m = f32(f32(uG + oG) / 2); rows.push({ m, uG, oG });
    if (f32(oG - uG) <= eps) return { rows, res: m };
    if (f32(m * m) > x) oG = m; else uG = m;
  }
  return { rows, res: NaN };
}
const hwNum = v => { const s = String(+v.toPrecision(8)); return lang === 'de' ? s.replace('.', ',') : s; };
const HWA = { vals: {}, res: null };
function hwTable() {
  const T = sqrtTrace(0, 4, 4).rows.slice(0, 4);
  const cell = (i, k) => { const id = k + i, v = HWA.vals[id] ?? '', r = HWA.res && HWA.res[id]; return `<td><input class="mono hw-in ${r === true ? 'yes' : r === false ? 'no' : ''}" data-hwin="${id}" value="${esc(v)}" inputmode="decimal" autocomplete="off" aria-label="${k} ${i + 1}">${r === false ? `<span class="small muted">${esc(hwt('expected'))} ${hwNum(T[i][k])}</span>` : ''}</td>`; };
  const ok = HWA.res ? Object.values(HWA.res).filter(Boolean).length : null;
  return `<p class="small muted">${esc(hwt('fill'))}</p><div class="scroll"><table class="hw-t"><thead><tr><th>${esc(hwt('call'))}</th><th>m</th><th>uG</th><th>oG</th></tr></thead><tbody>${T.map((_, i) => `<tr><th>${i === 0 ? 'sqrt(0, 4, 4)' : (lang === 'de' ? i + '. rekursiv' : 'recursive ' + i)}</th>${cell(i, 'm')}${cell(i, 'uG')}${cell(i, 'oG')}</tr>`).join('')}</tbody></table></div>
    <div class="row"><button type="button" class="btn primary" data-hwa="tcheck">${esc(hwt('check'))}</button>${ok !== null ? `<span class="lxbadge ${ok === 12 ? 'full' : ok ? 'part' : 'zero'}">${ok} / 12 ${esc(hwt('ok'))}</span>` : ''}</div>`;
}
function hwTableSol() { const T = sqrtTrace(0, 4, 4); return `<div class="scroll"><table class="hw-t sol"><thead><tr><th>${esc(hwt('call'))}</th><th>m</th><th>uG</th><th>oG</th><th>m·m &gt; 4?</th></tr></thead><tbody>${T.rows.slice(0, 4).map((r, i) => `<tr><th>${i + 1}</th><td>${hwNum(r.m)}</td><td>${hwNum(r.uG)}</td><td>${hwNum(r.oG)}</td><td>${f32(r.m * r.m) > 4 ? (lang === 'de' ? 'ja → links' : 'yes → left') : (lang === 'de' ? 'nein → rechts' : 'no → right')}</td></tr>`).join('')}</tbody></table></div><p class="small muted">${esc(lang === 'de' ? `Insgesamt ${T.rows.length} Aufrufe, Ergebnis ${hwNum(T.res)}.` : `${T.rows.length} calls in total, result ${hwNum(T.res)}.`)}</p>`; }
function hwTableCheck() {
  const T = sqrtTrace(0, 4, 4).rows.slice(0, 4), res = {};
  T.forEach((r, i) => ['m', 'uG', 'oG'].forEach(k => { const v = parseFloat(String(HWA.vals[k + i] ?? '').replace(',', '.').trim()); res[k + i] = Math.abs(v - r[k]) < 1e-9; }));
  HWA.res = res;
}

/* ---------- binary-search calculator (same double arithmetic as Java) ---------- */
const HWB = { coef: '1, -4, 3', l: '0', r: '4', mode: 'roots', guard: true, out: null };
const HWB_PRE = [
  ['x² − 4x + 3', '1, -4, 3', 0, 4, M('Abbildung 1', 'figure 1')], ['2x² − 3x − 4', '2, -3, -4', -5, 5, ''], ['−x² + 2x + 1', '-1, 2, 1', -10, 10, 'a < 0'],
  ['x² − 200', '1, 0, -200', -20, 20, M('Falle ohne Schutz', 'trap without guard')], ['x³ − 6x² + 11x − 6', '1, -6, 11, -6', 0, 5, 'Bonus'], ['x⁵ − 5x³ + 4x', '1, 0, -5, 0, 4, 0', -3, 3, 'Bonus']
];
function polyV(c, x) { let s = 0; for (let i = 0; i < c.length; i++) s = s + c[i] * Math.pow(x, i); return s; }
function polyD(c) { const d = []; for (let i = 1; i < c.length; i++) d[i - 1] = i * c[i]; return d; }
function hwRun() {
  const B = HWB, cs = B.coef.split(/[,;\s]+/).filter(Boolean).map(Number), l = Number(String(B.l).replace(',', '.')), r = Number(String(B.r).replace(',', '.'));
  if (!cs.length || cs.some(isNaN) || isNaN(l) || isNaN(r) || !(l < r) || cs[0] === 0) return { err: hwt('bad') };
  const c = cs.slice().reverse(), n = c.length - 1;
  if (n < 1 || n > 5) return { err: hwt('deg') };
  if (B.mode === 'ext' && n !== 2) return { err: hwt('extonly') };
  const EPS = 1e-15, calls = [], LIM = 7000; let overflow = false;
  const quad = n === 2, [c0, c1, c2] = c;
  const val = (cc, x) => cc.length === 3 && quad && cc === c ? c2 * x * x + c1 * x + c0 : polyV(cc, x);
  const ext = (lo, hi) => { // SquareFun.findExtremum
    for (let k = 0; ; k++) { const m = (lo + hi) / 2, dm = 2 * c2 * m + c1; let why = null;
      if (hi - lo <= EPS) why = 'small'; else if (dm === 0) why = 'exact'; else if (B.guard && (m === lo || m === hi)) why = 'stuck';
      if (calls.length < LIM) calls.push({ f: 'findExtremum', u: lo, o: hi, m, v: dm, vl: "f′(m)", d: why || ((dm > 0) === (c2 > 0) ? 'left' : 'right') });
      if (why) return m; if (k > LIM) { overflow = true; return NaN; }
      if ((dm > 0) === (c2 > 0)) hi = m; else lo = m; } };
  const root = (cc, dd, lo, hi, name) => {
    for (let k = 0; ; k++) { const m = (lo + hi) / 2, fm = val(cc, m); let why = null;
      if (hi - lo <= EPS) why = 'small'; else if (fm === 0) why = 'exact'; else if (B.guard && (m === lo || m === hi)) why = 'stuck';
      const left = (polyV(dd, m) > 0) === (fm > 0);
      if (calls.length < LIM) calls.push({ f: name, u: lo, o: hi, m, v: fm, vl: 'f(m)', d: why || (left ? 'left' : 'right') });
      if (why) return m; if (k > LIM) { overflow = true; return NaN; }
      if (left) hi = m; else lo = m; } };
  let result;
  if (B.mode === 'ext') result = [ext(l, r)];
  else if (quad) { const x = ext(l, r); result = overflow ? [] : [root(c, polyD(c), l, x, 'findRoot'), overflow ? NaN : root(c, polyD(c), x, r, 'findRoot')]; }
  else {
    const rootsOf = cc => { // PolyFun.getRoots, recursive over the degree
      const deg = cc.length - 1, cut = [l]; const d = polyD(cc);
      if (deg > 1) cut.push(...rootsOf(d)); cut.push(r);
      const out = []; for (let i = 0; i < deg && !overflow; i++) out.push(root(cc, d, cut[i], cut[i + 1], deg === n ? 'findRoot' : `findRoot (p${"′".repeat(n - deg)})`)); return out; };
    result = rootsOf(c);
  }
  const okPre = !overflow && result.length && result.every((x, i) => isFinite(x) && (i === 0 || x > result[i - 1]) && (B.mode === 'ext' || Math.abs(polyV(c, x)) < 1e-6 * Math.max(1, ...c.map(Math.abs))));
  return { calls, result, overflow, c, l, r, okPre };
}
function hwPlot(R) {
  const W = 560, H = 220, P = 26, c = R.c, l = R.l, r = R.r, N = 240;
  const xs = Array.from({ length: N + 1 }, (_, i) => l + (r - l) * i / N), ys = xs.map(x => polyV(c, x));
  const pts = [...ys, 0, ...(R.result || []).map(x => polyV(c, x))].filter(isFinite).sort((a, b) => a - b);
  let lo = pts[Math.floor(pts.length * 0.04)], hi = pts[Math.ceil(pts.length * 0.96) - 1]; if (hi - lo < 1e-9) { lo -= 1; hi += 1; } const pad = (hi - lo) * 0.12; lo -= pad; hi += pad;
  const X = x => P + (x - l) / (r - l) * (W - 2 * P), Y = y => H - P - (Math.min(hi, Math.max(lo, y)) - lo) / (hi - lo) * (H - 2 * P);
  const path = xs.map((x, i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)},${Y(ys[i]).toFixed(1)}`).join('');
  const zero = lo < 0 && hi > 0 ? `<line class="hp-ax" x1="${P}" x2="${W - P}" y1="${Y(0)}" y2="${Y(0)}"/>` : '';
  const dots = (R.result || []).filter(isFinite).map(x => `<circle class="hp-pt" cx="${X(x)}" cy="${Y(polyV(c, x))}" r="5"/>`).join('');
  return `<svg class="hw-plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(hwt('fun'))}">${zero}<line class="hp-ax" x1="${P}" x2="${P}" y1="${P / 2}" y2="${H - P}"/><path class="hp-f" d="${path}"/>${dots}<text class="hp-t" x="${P}" y="${H - 6}">${hwNum(l)}</text><text class="hp-t" x="${W - P}" y="${H - 6}" text-anchor="end">${hwNum(r)}</text></svg>`;
}
function hwCalc() {
  const el = document.getElementById('hw-calc'); if (!el) return;
  const B = HWB, R = B.out || (B.out = hwRun());
  const decT = d => hwt({ left: 'left', right: 'right', small: 'small', exact: 'exact', stuck: 'stuck' }[d]);
  const num = v => String(v);
  let table = '';
  if (!R.err) {
    const rows = R.calls, show = rows.length > 14 ? [...rows.slice(0, 9).map((x, i) => [x, i]), null, ...rows.slice(-4).map((x, i) => [x, rows.length - 4 + i])] : rows.map((x, i) => [x, i]);
    table = `<div class="scroll"><table class="hw-t calc"><thead><tr><th>#</th><th>${esc(lang === 'de' ? 'Methode' : 'method')}</th><th>${esc(lang === 'de' ? 'links' : 'left')}</th><th>${esc(lang === 'de' ? 'rechts' : 'right')}</th><th>m</th><th>${esc(lang === 'de' ? 'Wert' : 'value')}</th><th>${esc(hwt('dec'))}</th></tr></thead><tbody>${show.map(e => e ? `<tr class="${['small', 'exact', 'stuck'].includes(e[0].d) ? 'end' : ''}"><td>${e[1] + 1}</td><td class="mono">${esc(e[0].f)}</td><td class="mono">${num(e[0].u)}</td><td class="mono">${num(e[0].o)}</td><td class="mono">${num(e[0].m)}</td><td class="mono">${esc(e[0].vl)} = ${num(e[0].v)}</td><td>${esc(decT(e[0].d))}</td></tr>` : `<tr><td colspan="7" class="muted">${esc(hwt('more', { n: rows.length - 13 }))}</td></tr>`).join('')}</tbody></table></div>`;
  }
  el.innerHTML = `<div class="hw-pre">${HWB_PRE.map(([t, cf, l, r, note], i) => `<button type="button" class="gl-chip ${B.coef === cf && +B.l === l && +B.r === r ? 'on' : ''}" data-hwpre="${i}">${esc(t)}${note ? ` <span class="muted">· ${esc(tx(note))}</span>` : ''}</button>`).join('')}</div>
    <div class="hw-form"><label class="f"><span>${esc(hwt('coef'))}</span><input class="mono" data-hwb="coef" value="${esc(B.coef)}" autocomplete="off" spellcheck="false"></label>
      <label class="f"><span>l</span><input class="mono" data-hwb="l" value="${esc(B.l)}" inputmode="decimal"></label><label class="f"><span>r</span><input class="mono" data-hwb="r" value="${esc(B.r)}" inputmode="decimal"></label>
      <div class="dl-seg" role="radiogroup" aria-label="${esc(lang === 'de' ? 'Was suchen?' : 'What to find?')}"><button type="button" role="radio" aria-checked="${B.mode === 'ext'}" class="${B.mode === 'ext' ? 'on' : ''}" data-hwmode="ext">${esc(hwt('ext'))}</button><button type="button" role="radio" aria-checked="${B.mode === 'roots'}" class="${B.mode === 'roots' ? 'on' : ''}" data-hwmode="roots">${esc(hwt('roots'))}</button></div>
      <label class="cmsw"><input type="checkbox" role="switch" data-hwguard ${B.guard ? 'checked' : ''}><span class="sw" aria-hidden="true"></span><span>${esc(hwt('guard'))}</span></label>
      <button type="button" class="btn primary" data-hwa="run">${esc(hwt('run'))}</button></div>
    ${R.err ? `<div class="fb bad">${esc(R.err)}</div>` : `
    <div class="hw-res">${hwPlot(R)}<div class="fb ${R.overflow ? 'bad' : R.okPre ? 'ok' : 'info'}"><span class="lab">${esc(hwt('res'))}</span><span>${R.overflow ? esc(hwt('so', { n: R.calls.length })) : `<span class="mono">${R.result.map(x => String(x)).join(' · ')}</span> · ${R.calls.length} ${esc(hwt('calls'))}${R.okPre ? '' : ' · ' + esc(hwt('noroots'))}`}</span></div></div>
    ${table}
    ${(() => { const A = R.anim === undefined ? (R.anim = hwAnimCalc(R)) : R.anim; return A ? `<h4 class="hw-ah">${esc(lang === 'de' ? 'Als Animation: das Intervall schrumpft' : 'As an animation: the interval shrinks')}</h4><p class="small muted">${esc(lang === 'de' ? 'Oben das ganze Intervall [l, r] mit dem aktuellen Stück, unten das aktuelle Stück vergrößert. Die gestrichelte Linie ist das Ziel der laufenden Suche.' : 'Top: the whole interval [l, r] with the current piece; bottom: the current piece enlarged. The dashed line is the target of the running search.')}</p>${tpHTML('hw-calc-' + lang, A)}` : ''; })()}`}`;
}

/* ---------- HA 5: figure 2 and a playable game ---------- */
const TT_LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const ttWin = b => { for (const L of TT_LINES) if (b[L[0]] !== ' ' && b[L[0]] === b[L[1]] && b[L[1]] === b[L[2]]) return b[L[0]]; return ' '; };
const ttSucc = (b, min) => ttWin(b) !== ' ' ? [] : [...Array(9).keys()].filter(i => b[i] === ' ').map(i => { const c = b.split(''); c[i] = min ? 'X' : 'O'; return c.join(''); });
const ttEval = b => { const w = ttWin(b); return w === 'X' ? -1 : w === 'O' ? 1 : 0; };
const TTM = new Map();
function ttScore(b, min) { const k = b + min; if (TTM.has(k)) return TTM.get(k); const s = ttSucc(b, min); const v = !s.length ? ttEval(b) : s.reduce((acc, x) => { const y = ttScore(x, !min); return acc === null ? y : min ? Math.min(acc, y) : Math.max(acc, y); }, null); TTM.set(k, v); return v; }
const ttBoard = (b, cls, extra) => `<div class="tt ${cls || ''}" role="img" aria-label="${esc(b.split('').map(c => c === ' ' ? '·' : c).join(''))}">${b.split('').map((c, i) => `<span class="${c === 'X' ? 'x' : c === 'O' ? 'o' : ''}">${c === ' ' ? (extra ? extra(i) : '') : c}</span>`).join('')}</div>`;
const HWF2 = { root: 'X XXXOOO ', a: 'XOXXXOOO ', b: 'X XXXOOOO', a1: 'XOXXXOOOX' };
const HWF2S = [
  M('Tiefe 0: In der Wurzel ist Max (O) am Zug. Frei sind oben Mitte und unten rechts.', 'Depth 0: at the root, Max (O) is to move. Top middle and bottom right are free.'),
  M('unfold(): ein Kind pro freiem Feld. In den Kindern ist Min (X) am Zug – das ist das !min im Code.', 'unfold(): one child per free square. In the children Min (X) is to move – that is the !min in the code.'),
  M('unfold(2): auch die Kinder bekommen Nachfolger. Rechts hat O schon gewonnen: getSuccessors liefert ein leeres Array, dort hört der Baum auf.', 'unfold(2): the children get successors too. On the right, O has already won: getSuccessors returns an empty array, the tree ends there.'),
  M('score() an den Blättern mit evaluate(): Links unten hat X gewonnen → −1. Rechts hat O gewonnen → +1.', 'score() at the leaves with evaluate(): bottom left, X has won → −1. On the right, O has won → +1.'),
  M('Linkes Kind: Min ist am Zug, also das Minimum seiner Kinder: min(−1) = −1.', 'Left child: Min is to move, so the minimum of its children: min(−1) = −1.'),
  M('Wurzel: Max ist am Zug, also max(−1, +1) = +1. Die Wurzel hat Bewertung 1 – Max kann sofort gewinnen.', 'Root: Max is to move, so max(−1, +1) = +1. The root has score 1 – Max can win at once.'),
  M('makeMove(): Max wählt das Kind mit der größten Bewertung, also rechts: O unten rechts gewinnt.', 'makeMove(): Max chooses the child with the largest score, so the right one: O bottom right wins.')
];
const HWF = { i: 0 };
function hwFig() {
  const el = document.getElementById('hw-fig'); if (!el) return;
  const de = lang === 'de', i = HWF.i, sc = (k, v) => i >= v ? `<span class="tt-sc">${k}</span>` : '';
  const node = (b, who, show, score, cls) => show ? `<div class="tt-n ${cls || ''}">${ttBoard(b)}<span class="tt-who">${who}</span>${score || ''}</div>` : '<div class="tt-n ghost"></div>';
  el.innerHTML = `<div class="tst-bar"><button type="button" class="btn primary" data-hwf="play" aria-pressed="${!!HWFA.timer}">${HWFA.timer ? '⏸ ' + (de ? 'Pause' : 'Pause') : i >= HWF2S.length - 1 ? '↻ ' + (de ? 'Nochmal' : 'Again') : '▶ ' + (de ? 'Abspielen' : 'Play')}</button><button type="button" class="btn ghost" data-hwf="first" ${i === 0 ? 'disabled' : ''}>⏮</button><button type="button" class="btn" data-hwf="prev" ${i === 0 ? 'disabled' : ''}>← ${esc(lang === 'de' ? 'Zurück' : 'Back')}</button><button type="button" class="btn" data-hwf="next" ${i >= HWF2S.length - 1 ? 'disabled' : ''}>${esc(lang === 'de' ? 'Weiter' : 'Next')} →</button><span class="small muted">${esc(hwt('step', { i: i + 1, n: HWF2S.length }))}</span></div>
    <div class="fb info" aria-live="polite">${esc(tx(HWF2S[i]))}</div>
    <div class="tt-tree">
      <div class="tt-lv">${node(HWF2.root, de ? 'Tiefe 0 · Max (O) am Zug' : 'depth 0 · Max (O) to move', true, sc('+1', 5), i === 6 ? 'pick-root' : '')}</div>
      <div class="tt-lv two">${node(HWF2.a, de ? 'O spielt oben Mitte · Min (X) am Zug' : 'O plays top middle · Min (X) to move', i >= 1, sc('−1', 4), '')}${node(HWF2.b, de ? 'O spielt unten rechts · O gewinnt' : 'O plays bottom right · O wins', i >= 1, sc('+1', 3), i === 6 ? 'pick' : '')}</div>
      <div class="tt-lv two">${node(HWF2.a1, de ? 'X spielt unten rechts · X gewinnt' : 'X plays bottom right · X wins', i >= 2, sc('−1', 3), '')}<div class="tt-n ghost"></div></div>
    </div>`;
}
const HWG = { b: '         ', turn: 'o', hints: false, code: true, anim: null, round: 0, cpuFirst: false };
/* the game next to its code: every round becomes a line-by-line trace (anim.js); the board follows the frames */
const TT_SQ = { de: ['oben links', 'oben Mitte', 'oben rechts', 'Mitte links', 'Mitte', 'Mitte rechts', 'unten links', 'unten Mitte', 'unten rechts'], en: ['top left', 'top middle', 'top right', 'middle left', 'centre', 'middle right', 'bottom left', 'bottom middle', 'bottom right'] };
const ttSq = i => TT_SQ[lang][i];
const ttDiff = (a, b) => [...a].findIndex((c, i) => c !== b[i]);
const TTC = new Map();
function ttCount(b, min) { const k = b + min; if (TTC.has(k)) return TTC.get(k); const v = 1 + ttSucc(b, min).reduce((a, x) => a + ttCount(x, !min), 0); TTC.set(k, v); return v; }
const TT_LOOP = cpuFirst => { const de = lang === 'de'; return [
  `GameState g = new GameState();  // ${de ? 'vereinfacht: leeres Brett' : 'simplified: empty board'}`,
  `boolean min = ${cpuFirst};${cpuFirst ? `             // ${de ? 'der Computer (X) beginnt' : 'the computer (X) starts'}` : `            // ${de ? 'du (O, Max) beginnst' : 'you (O, Max) start'}`}`,
  'while (g.getSuccessors(min).length > 0) {',
  '    if (!min) {',
  `        g = zugVomMenschen(g);  // ${de ? 'du klickst ein Feld' : 'you click a square'}`,
  '    } else {',
  '        MinMaxTree t = new MinMaxTree(true, g).unfold(9);',
  '        g = t.makeMove().getState();',
  '    }',
  '    min = !min;',
  '}',
  `int ergebnis = g.evaluate();    // ${de ? '−1, 0 oder 1' : '−1, 0 or 1'}`]; };
const TT_M0 = 13; // first line of makeMove in the listing
const ttCode = cpuFirst => TT_LOOP(cpuFirst).concat([''], HWCODE.move.map(x => x[0]));
const TJT = (de, en) => ({ de, en });
function ttRound(b0, human, cpuFirst) {
  // b0: board before this round's moves; human: index the person just played (or null when the computer opens)
  const F = [], fr = (l, m, n, o = {}) => F.push({ l, n, m, st: o.st || ['main'], v: o.v || {}, board: o.board, viz: o.viz, free: o.free });
  let b = b0;
  if (human == null) {
    fr([0, 1], 'loop', TJT('Neues Spiel: leeres Brett, min = true – der Computer (X, Min) beginnt.', 'New game: empty board, min = true – the computer (X, Min) starts.'), { v: { min: true }, board: b });
  } else {
    const c = b.split(''); c[human] = 'O'; b = c.join('');
    fr(4, 'loop', TJT(`Du hast ${TT_SQ.de[human]} gewählt: g ist der neue Zustand mit deinem O.`, `You chose ${TT_SQ.en[human]}: g is the new state with your O.`), { v: { min: false }, board: b });
    fr(9, 'loop', TJT('min = !min: jetzt ist Min (der Computer) am Zug.', 'min = !min: now Min (the computer) is to move.'), { v: { min: true }, board: b });
  }
  const end = (bb, minNow) => {
    const w = ttWin(bb), r = w === 'X' ? -1 : w === 'O' ? 1 : 0;
    fr(2, 'loop', TJT(`getSuccessors liefert ein leeres Array (${w !== ' ' ? 'es gibt einen Gewinner' : 'das Brett ist voll'}): die Schleife endet.`, `getSuccessors returns an empty array (${w !== ' ' ? 'there is a winner' : 'the board is full'}): the loop ends.`), { v: { min: minNow }, board: bb });
    fr(11, 'loop', r < 0 ? TJT('evaluate() = −1: Min (der Computer) hat gewonnen.', 'evaluate() = −1: Min (the computer) has won.') : r > 0 ? TJT('evaluate() = 1: Max (du) hast gewonnen.', 'evaluate() = 1: Max (you) won.') : TJT('evaluate() = 0: unentschieden.', 'evaluate() = 0: a draw.'), { v: { min: minNow, ergebnis: r }, board: bb, free: true });
  };
  if (!ttSucc(b, true).length) { end(b, true); return { code: ttCode(cpuFirst), frames: F, final: b }; }
  fr(2, 'loop', TJT('Es gibt noch freie Felder und keinen Gewinner: die Schleife läuft weiter.', 'There are free squares and no winner: the loop goes on.'), { v: { min: true }, board: b });
  fr(3, 'loop', TJT('min ist true, also !min falsch: weiter im else-Zweig – der Computer zieht.', 'min is true, so !min is false: on to the else branch – the computer moves.'), { v: { min: true }, board: b });
  const kids = ttSucc(b, true), sc = kids.map(k => ttScore(k, false)), sz = kids.map(k => ttCount(k, false)), sq = kids.map(k => ttDiff(b, k)), N = ttCount(b, true);
  const known = new Set(); let cur = -1, best = -1;
  const viz = () => { const K = new Set(known), c = cur, bb = best; return () => `<div class="tt-kids">${kids.map((k, i) => `<div class="tt-kid ${i === c ? 'cur' : ''} ${i === bb ? 'best' : ''}">${ttMini(k, sq[i])}<span class="tt-kl"><span class="mono">[${i}]</span>${K.has(i) ? `<b class="tt-ks ${sc[i] > 0 ? 'p' : sc[i] < 0 ? 'm' : ''}">${sc[i] > 0 ? '+1' : sc[i] < 0 ? '−1' : '0'}</b>` : '<b class="tt-ks q">?</b>'}</span>${i === bb ? '<span class="tt-star" aria-label="best">★</span>' : ''}</div>`).join('')}</div>`; };
  fr(6, 'unfold', TJT(`unfold(9) klappt den ganzen restlichen Spielbaum aus: ${N} Knoten. Die Wurzel ist das Brett links, darunter ${kids.length} Kinder – ein Kind pro freiem Feld.`, `unfold(9) unfolds the whole remaining game tree: ${N} nodes. The root is the board on the left, below it ${kids.length} children – one child per free square.`), { v: { min: true, Knoten: N }, board: b, viz: viz() });
  const st = ['main', 't.makeMove()'], fv = o => Object.assign({ min: true }, o);
  fr(7, 'move', TJT('makeMove() wird auf der Wurzel aufgerufen: welches Kind ist das beste?', 'makeMove() is called on the root: which child is the best?'), { v: fv({}), board: b, viz: viz() });
  cur = 0; best = 0;
  fr(TT_M0 + 1, 'move', TJT(`best = successors[0]: zunächst ist das erste Kind der beste Zug (X ${TT_SQ.de[sq[0]]}).`, `best = successors[0]: at first the first child is the best move (X ${TT_SQ.en[sq[0]]}).`), { st, v: fv({ best: '[0]' }), board: b, viz: viz() });
  known.add(0);
  const what = v => v > 0 ? TJT('+1: dann gewinnst du bei bestem Spiel', '+1: then you win with best play') : v < 0 ? TJT('−1: dann gewinnt der Computer bei bestem Spiel', '−1: then the computer wins with best play') : TJT('0: dann wird es unentschieden', '0: then it ends in a draw');
  fr(TT_M0 + 2, 'score', TJT(`best.score() geht rekursiv durch alle ${sz[0]} Knoten unter diesem Kind – Max und Min abwechselnd, an den Blättern evaluate(). Ergebnis ${what(sc[0]).de}.`, `best.score() walks recursively through all ${sz[0]} nodes below this child – Max and Min taking turns, evaluate() at the leaves. Result ${what(sc[0]).en}.`), { st: st.concat('successors[0].score()'), v: fv({ best: '[0]', bestScore: sc[0] }), board: b, viz: viz() });
  let bs = sc[0];
  for (let i = 1; i < kids.length; i++) {
    cur = i;
    fr(TT_M0 + 3, 'move', TJT(`i = ${i} < ${kids.length}: das nächste Kind (X ${TT_SQ.de[sq[i]]}).`, `i = ${i} < ${kids.length}: the next child (X ${TT_SQ.en[sq[i]]}).`), { st, v: fv({ i, best: `[${best}]`, bestScore: bs }), board: b, viz: viz() });
    known.add(i);
    fr(TT_M0 + 4, 'score', TJT(`successors[${i}].score(): ${sz[i]} Knoten, Ergebnis ${what(sc[i]).de}.`, `successors[${i}].score(): ${sz[i]} nodes, result ${what(sc[i]).en}.`), { st: st.concat(`successors[${i}].score()`), v: fv({ i, s: sc[i], best: `[${best}]`, bestScore: bs }), board: b, viz: viz() });
    const better = sc[i] < bs;
    fr(TT_M0 + 5, 'move', better ? TJT(`min ist true, also zählt s < bestScore: ${sc[i]} < ${bs} – ja, kleiner ist besser für den Computer.`, `min is true, so s < bestScore counts: ${sc[i]} < ${bs} – yes, smaller is better for the computer.`) : TJT(`min ist true, also zählt s < bestScore: ${sc[i]} < ${bs} – nein, best bleibt.`, `min is true, so s < bestScore counts: ${sc[i]} < ${bs} – no, best stays.`), { st, v: fv({ i, s: sc[i], best: `[${best}]`, bestScore: bs }), board: b, viz: viz() });
    if (better) { best = i; bs = sc[i]; fr([TT_M0 + 6, TT_M0 + 7], 'move', TJT(`Neuer bester Zug: Kind [${i}], X ${TT_SQ.de[sq[i]]}, Bewertung ${bs}.`, `New best move: child [${i}], X ${TT_SQ.en[sq[i]]}, score ${bs}.`), { st, v: fv({ i, s: sc[i], best: `[${best}]`, bestScore: bs }), board: b, viz: viz() }); }
  }
  cur = -1;
  fr(TT_M0 + 3, 'move', TJT(`i = ${kids.length}: alle Kinder verglichen, die Schleife endet.`, `i = ${kids.length}: all children compared, the loop ends.`), { st, v: fv({ i: kids.length, best: `[${best}]`, bestScore: bs }), board: b, viz: viz() });
  fr(TT_M0 + 10, 'move', TJT(`return best: Kind [${best}] mit Bewertung ${bs}. Bei Gleichstand bleibt das erste gefundene – deshalb spielt der Computer bei mehreren gleich guten Zügen immer das Feld mit der kleinsten Nummer.`, `return best: child [${best}] with score ${bs}. On a tie the first one found stays – that is why, among equally good moves, the computer always plays the square with the lowest number.`), { st, v: fv({ best: `[${best}]`, bestScore: bs }), board: b, viz: viz() });
  const b1 = kids[best];
  fr(7, 'loop', TJT(`getState(): g ist jetzt der Zustand dieses Kindes – links erscheint das X ${TT_SQ.de[sq[best]]}.`, `getState(): g is now the state of this child – on the left the X appears ${TT_SQ.en[sq[best]]}.`), { v: { min: true }, board: b1 });
  fr(9, 'loop', TJT('min = !min: du bist wieder am Zug.', 'min = !min: it is your turn again.'), { v: { min: false }, board: b1 });
  if (!ttSucc(b1, false).length) end(b1, false);
  else fr(2, 'loop', TJT('Es gibt noch Züge: die Schleife läuft weiter, und bei !min wartet zugVomMenschen auf deinen Klick.', 'There are moves left: the loop goes on, and with !min zugVomMenschen waits for your click.'), { v: { min: false }, board: b1, free: true });
  return { code: ttCode(cpuFirst), frames: F, final: b1 };
}
function ttStruct(m, view, nx) {
  const de = lang === 'de', it = (k, code, d) => `<li class="${m === k ? 'on' : ''}"><code>${code}</code><span class="small muted">${esc(d)}</span></li>`;
  return `<div class="tt-struct" aria-label="${de ? 'Aufbau des Codes' : 'Structure of the code'}">${view ? `<div class="tt-mob" aria-hidden="true">${ttMini(view, nx)}<span class="small muted">${de ? 'das Brett von oben' : 'the board from above'}</span></div>` : ''}<b class="small">${de ? 'Aufbau des Codes' : 'Structure of the code'}</b>
    <ul><li class="${m === 'loop' ? 'on' : ''}"><code>main</code><span class="small muted">${de ? 'Spielschleife: wer ist am Zug?' : 'game loop: who is to move?'}</span>
      <ul class="tt-st-in"><li class="${m === 'loop' ? 'on' : ''} tt-st-main"><code>main</code><span class="small muted">${de ? 'Spielschleife: wer ist am Zug?' : 'game loop: who is to move?'}</span></li>${it('unfold', 'unfold(9) → unfold()', de ? 'HA 5 a, b: Spielbaum bauen' : 'HA 5 a, b: build the game tree')}${it('move', 'makeMove()', de ? 'HA 5 d: bestes Kind wählen' : 'HA 5 d: choose the best child')}
        <li class="${m === 'score' ? 'on' : ''}"><code>score()</code><span class="small muted">${de ? 'HA 5 c: rekursiv, Blätter mit evaluate()' : 'HA 5 c: recursive, leaves with evaluate()'}</span></li></ul></li></ul></div>`;
}
const ttMini = (b, nx) => `<div class="tt" role="img" aria-label="${esc(b.split('').map(c => c === ' ' ? '·' : c).join(''))}">${b.split('').map((c, i) => `<span class="${c === 'X' ? 'x' : c === 'O' ? 'o' : ''}${i === nx ? ' nx' : ''}">${c === ' ' ? '' : c}</span>`).join('')}</div>`;
const ttAnimId = () => 'hw-tt-' + HWG.round;
function ttFrame() { const A = HWG.anim; if (!A) return null; const S = TPS[ttAnimId()]; return S ? A.frames[S.i] : A.frames[0]; }
function ttBusy() { const A = HWG.anim; if (!A || !HWG.code) return false; const S = TPS[ttAnimId()]; return !S || !A.frames[S.i].free; }
function hwGameBoard() {
  const el = document.getElementById('hw-tt-left'); if (!el) return;
  const G = HWG, f = HWG.code ? ttFrame() : null, view = f ? f.board : G.b, busy = ttBusy();
  const w = ttWin(view), full = !view.includes(' '), over = !busy && (w !== ' ' || full);
  const status = busy ? hwt('cturn2') : w === 'O' ? hwt('win_o') : w === 'X' ? hwt('win_x') : full ? hwt('draw') : G.turn === 'o' ? hwt('yturn') : hwt('cturn');
  const can = !busy && !over && G.turn === 'o';
  const hint = i => G.hints && can ? (() => { const c = G.b.split(''); c[i] = 'O'; const v = ttScore(c.join(''), true); return `<i class="tt-h ${v > 0 ? 'p' : v < 0 ? 'm' : ''}">${v > 0 ? '+1' : v < 0 ? '−1' : '0'}</i>`; })() : '';
  const nx = f && G.anim.frames[0].board !== view ? ttDiff(G.anim.frames[0].board, view) : -1;
  el.innerHTML = `<div class="tt big" role="grid">${view.split('').map((c, i) => `<button type="button" class="${c === 'X' ? 'x' : c === 'O' ? 'o' : ''}${c === 'X' && i === nx ? ' nx' : ''}" data-tt="${i}" ${c !== ' ' || !can ? 'disabled' : ''} aria-label="${i + 1}: ${c === ' ' ? (lang === 'de' ? 'frei' : 'free') : c}">${c === ' ' ? hint(i) : c}</button>`).join('')}</div>
    <div class="fb ${!busy && w === 'O' ? 'ok' : !busy && w === 'X' ? 'bad' : 'info'}" aria-live="polite">${esc(status)}</div>
    ${busy ? `<button type="button" class="btn ghost" data-ttskip>${esc(hwt('skip'))}</button>` : ''}`;
  const sEl = document.getElementById('hw-tt-struct'); if (sEl) sEl.innerHTML = ttStruct(f ? f.m : null, view, nx);
}
function hwGame() {
  const el = document.getElementById('hw-game'); if (!el) return;
  const G = HWG, de = lang === 'de';
  el.innerHTML = `<p class="small muted">${esc(hwt('you'))}</p>
    <div class="tt-game ${G.code ? 'with-code' : ''}"><div class="tt-left"><div id="hw-tt-left"></div>
      <label class="cmsw"><input type="checkbox" role="switch" data-tthint ${G.hints ? 'checked' : ''}><span class="sw" aria-hidden="true"></span><span>${esc(hwt('hints'))}</span></label>
      ${G.hints ? `<p class="small muted">${esc(hwt('hintx'))}</p>` : ''}
      <label class="cmsw"><input type="checkbox" role="switch" data-ttcode ${G.code ? 'checked' : ''}><span class="sw" aria-hidden="true"></span><span>${esc(hwt('codesw'))}</span></label>
      <div class="row"><button type="button" class="btn" data-ttnew="o">${esc(hwt('newgame'))}</button><button type="button" class="btn ghost" data-ttnew="x">${esc(hwt('cpu'))}</button></div></div>
      ${G.code ? `<div class="tt-code"><div id="hw-tt-struct"></div>${G.anim ? tpHTML(ttAnimId(), Object.assign(G.anim, { code: ttCode(G.cpuFirst) })) : `<div class="fb info">${esc(hwt('codewait'))}</div><pre class="code tp-code tt-idle">${esc(ttCode(G.cpuFirst).join('\n'))}</pre>`}</div>` : ''}</div>`;
  hwGameBoard();
}
function ttStart(human) { // a new round: the person played `human` (or null: the computer opens)
  const G = HWG, b0 = G.b;
  const A = ttRound(b0, human, G.cpuFirst);
  G.b = A.final; G.turn = 'o'; G.round++;
  A.onFrame = () => hwGameBoard();
  G.anim = A;
  if (!G.code) { hwGame(); return; }
  hwGame();
  const S = TPS[ttAnimId()]; if (S) { S.i = 0; tpPlay(S); tpRender(S); }
}
function ttCpu() { // makeMove() for Min: first successor with the smallest score
  const s = ttSucc(HWG.b, true); if (!s.length) return;
  let best = s[0], bs = ttScore(best, false);
  for (let i = 1; i < s.length; i++) { const v = ttScore(s[i], false); if (v < bs) { best = s[i]; bs = v; } }
  HWG.b = best; HWG.turn = 'o';
}

/* ---------- the user's own PDF of the sheet: shown locally, remembered on this device (IndexedDB), never uploaded ---------- */
const HWPDF = { url: null, name: '', page: 1, loaded: false };
const HWDB = { name: 'hoarelab-files', store: 'f', key: 'blatt6' };
function hwDb() { return new Promise((res, rej) => { try { const r = indexedDB.open(HWDB.name, 1); r.onupgradeneeded = () => r.result.createObjectStore(HWDB.store); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }); }
async function hwDbPut(v) { try { const db = await hwDb(); await new Promise((res, rej) => { const t = db.transaction(HWDB.store, 'readwrite'); v ? t.objectStore(HWDB.store).put(v, HWDB.key) : t.objectStore(HWDB.store).delete(HWDB.key); t.oncomplete = res; t.onerror = () => rej(t.error); }); } catch (e) {} }
async function hwDbGet() { try { const db = await hwDb(); return await new Promise(res => { const r = db.transaction(HWDB.store).objectStore(HWDB.store).get(HWDB.key); r.onsuccess = () => res(r.result || null); r.onerror = () => res(null); }); } catch (e) { return null; } }
function hwPdfSet(blob, name, save) {
  if (HWPDF.url) URL.revokeObjectURL(HWPDF.url);
  HWPDF.url = blob ? URL.createObjectURL(blob) : null; HWPDF.name = blob ? name : ''; HWPDF.page = 1;
  if (save) hwDbPut(blob ? { blob, name } : null);
  hwPdf();
}
function hwPdf() {
  const el = document.getElementById('hw-pdf'); if (!el) return;
  const de = lang === 'de';
  if (!HWPDF.url) {
    el.innerHTML = `<label class="hw-drop" data-hwdrop><input type="file" accept="application/pdf,.pdf" data-hwfile><b>${esc(de ? 'PDF auswählen oder hierher ziehen' : 'Choose a PDF or drop it here')}</b><span class="small muted">${esc(de ? 'z. B. Blatt06-Hausaufgaben.pdf aus dem Moodle-Lernraum' : 'e.g. Blatt06-Hausaufgaben.pdf from the Moodle course')}</span></label>`;
    return;
  }
  el.innerHTML = `<div class="hw-pdf-bar"><span class="mono small">${esc(HWPDF.name)}</span><span class="small muted">· ${esc(de ? 'Seite' : 'page')} ${HWPDF.page}</span><a class="btn ghost" href="${HWPDF.url}#page=${HWPDF.page}" target="_blank" rel="noopener">${esc(de ? 'In neuem Tab öffnen' : 'Open in a new tab')}</a><button type="button" class="btn ghost" data-hwpdfrm>${esc(de ? 'Von diesem Gerät entfernen' : 'Remove from this device')}</button></div>
    <iframe class="hw-pdf-frame" src="${HWPDF.url}#page=${HWPDF.page}" title="${esc(de ? 'Originalblatt' : 'Original sheet')}"></iframe>
    <p class="small muted">${esc(de ? 'Wird das PDF hier nicht angezeigt (manche Browser und eingebettete Ansichten blockieren das), öffne es im neuen Tab.' : 'If the PDF is not shown here (some browsers and embedded views block it), open it in a new tab.')}</p>`;
}
async function hwPdfLoad() { if (HWPDF.loaded) return; HWPDF.loaded = true; const v = await hwDbGet(); if (v && v.blob) hwPdfSet(v.blob, v.name, false); }
function hwPdfFile(f) { if (!f) return; if (!/pdf$/i.test(f.type) && !/\.pdf$/i.test(f.name)) return; hwPdfSet(f, f.name, true); }


/* ---------- animations ---------- */
const HWANIM = {};
function hwAnimSqrt() {
  const code = HWCODE.sqrt.map(l => l[0]), F = [], N = TPN, eps = f32(1e-3), x = 4; let uG = 0, oG = 4, d = 0; const st = [];
  for (;;) {
    d++; st.push(`sqrt(${hwNum(uG)}, ${hwNum(oG)}, 4)`);
    const m = f32(f32(uG + oG) / 2), w = f32(oG - uG), mm = f32(m * m);
    F.push({ l: [0, 2], v: { uG, oG, m }, st: st.slice(), viz: tpLine(0, 4, uG, oG, m, { target: 2 }), n: N(`Aufruf ${d}: m = (${hwNum(uG)} + ${hwNum(oG)}) / 2 = ${hwNum(m)}.`, `Call ${d}: m = (${hwNum(uG)} + ${hwNum(oG)}) / 2 = ${hwNum(m)}.`) });
    if (w <= eps) { F.push({ l: 3, v: { uG, oG, m }, st: st.slice(), viz: tpLine(0, 4, uG, oG, m, { target: 2 }), n: N(`oG − uG = ${hwNum(w)} ≤ 0,001: fertig. Zurück kommt ${hwNum(m)} – nicht genau 2.`, `oG − uG = ${hwNum(w)} ≤ 0.001: done. The result is ${hwNum(m)} – not exactly 2.`) }); break; }
    const left = mm > x;
    F.push({ l: left ? 4 : 5, v: { uG, oG, m, 'm·m': mm }, st: st.slice(), viz: tpLine(0, 4, uG, oG, m, { target: 2 }), n: left ? N(`m·m = ${hwNum(mm)} > 4: links weiter, oG = ${hwNum(m)}.`, `m·m = ${hwNum(mm)} > 4: continue left, oG = ${hwNum(m)}.`) : N(`m·m = ${hwNum(mm)} ist nicht > 4${mm === x ? ' – obwohl m genau die Wurzel ist!' : ''} → rechts weiter, uG = ${hwNum(m)}.`, `m·m = ${hwNum(mm)} is not > 4${mm === x ? ' – although m is exactly the root!' : ''} → continue right, uG = ${hwNum(m)}.`) });
    if (left) oG = m; else uG = m;
  }
  return { code, frames: F };
}
function hwAnimCalc(R) {
  if (!R || R.err || !R.calls.length) return null;
  const F = [], N = TPN, calls = R.overflow ? R.calls.slice(0, 80) : R.calls;
  let seg = 0;
  calls.forEach((c, k) => {
    if (k === 0 || calls[k - 1].f !== c.f || (c.f.startsWith('findRoot') && calls[k - 1].d && ['small', 'exact', 'stuck'].includes(calls[k - 1].d))) seg++;
    const endIdx = (() => { for (let j = k; j < calls.length; j++) if (['small', 'exact', 'stuck'].includes(calls[j].d)) return j; return calls.length - 1; })();
    const tg = calls[endIdx].m;
    const dec = c.d === 'left' ? N('links weiter', 'go left') : c.d === 'right' ? N('rechts weiter', 'go right') : c.d === 'exact' ? N('genau getroffen: fertig', 'exact hit: done') : c.d === 'stuck' ? N('m == l oder m == r: fertig', 'm == l or m == r: done') : N('Intervall ≤ ε: fertig', 'interval ≤ ε: done');
    const w = c.o - c.u;
    F.push({ l: null, v: { [c.f.startsWith('findRoot') ? 'u' : 'l']: c.u, [c.f.startsWith('findRoot') ? 'o' : 'r']: c.o, m: c.m, [c.vl]: c.v }, st: [B_TOP(R), `${c.f}(…)` + ` #${k + 1}`],
      viz: () => tpLine(R.l, R.r, c.u, c.o, c.m, { target: tg }),
      n: N(`Aufruf ${k + 1} (${c.f}): Breite ${w.toPrecision(3).replace('.', ',')} → ${dec.de}.`, `Call ${k + 1} (${c.f}): width ${w.toPrecision(3)} → ${dec.en}.`) });
  });
  if (R.overflow) F.push({ l: null, v: {}, st: [], n: N(`… und so weiter ohne Ende: Das Intervall bleibt bei ${(calls[calls.length - 1].o - calls[calls.length - 1].u).toPrecision(3)} stehen.`, `… and so on forever: the interval stays at ${(calls[calls.length - 1].o - calls[calls.length - 1].u).toPrecision(3)}.`) });
  return { code: '', frames: F };
}
const B_TOP = R => HWB.mode === 'ext' ? 'findExtremum(l, r)' : (R.c.length === 3 ? 'getRoots(l, r)' : 'PolyFun.getRoots(l, r)');
const HWFA = { timer: null };

/* ---------- render + events ---------- */
function renderHW() {
  document.querySelectorAll('[data-hwsol]').forEach(el => { el.innerHTML = hwSol(el.dataset.hwsol); });
  document.querySelectorAll('[data-hwcode]').forEach(el => { el.innerHTML = hcode(el.dataset.hwcode, el.dataset.hwcode); });
  const t = document.getElementById('hw-table'); if (t) t.innerHTML = hwTable();
  hwCalc(); hwFig(); hwGame(); hwPdf(); hwPdfLoad();
}
function initHW() {
  const v = document.getElementById('view-homework'); if (!v) return;
  v.addEventListener('click', e => {
    const a = e.target.closest('[data-hwa]');
    if (a) {
      const act = a.dataset.hwa, box = a.closest('[data-hws]');
      if (box) { const id = box.dataset.hws; HWS[id] = act === 'next' ? (HWS[id] || 0) + 1 : act === 'all' ? HWSTEPS[id].length : 0; const host = box.parentElement; host.innerHTML = hwSol(id); host.querySelector(act === 'hide' ? '[data-hwa="next"]' : '[data-hwa="next"], [data-hwa="hide"]')?.focus({ preventScroll: true }); if (act !== 'hide') { const items = host.querySelectorAll('.hws-i'); items[items.length - 1]?.classList.add('fresh'); } return; }
      if (act === 'tcheck') { v.querySelectorAll('[data-hwin]').forEach(i => { HWA.vals[i.dataset.hwin] = i.value; }); hwTableCheck(); document.getElementById('hw-table').innerHTML = hwTable(); try { const ok = Object.values(HWA.res).every(Boolean); stRecord('java-trace', ok, null); } catch (er) {} return; }
      if (act === 'run') { v.querySelectorAll('[data-hwb]').forEach(i => { HWB[i.dataset.hwb] = i.value; }); HWB.out = null; hwCalc(); return; }
    }
    const p = e.target.closest('[data-hwpre]'); if (p) { const [, cf, l, r] = HWB_PRE[+p.dataset.hwpre]; Object.assign(HWB, { coef: cf, l: String(l), r: String(r), out: null }); if (cf.split(',').length !== 3) HWB.mode = 'roots'; hwCalc(); return; }
    const md = e.target.closest('[data-hwmode]'); if (md) { v.querySelectorAll('[data-hwb]').forEach(i => { HWB[i.dataset.hwb] = i.value; }); HWB.mode = md.dataset.hwmode; HWB.out = null; hwCalc(); return; }
    const f = e.target.closest('[data-hwf]'); if (f && f.dataset.hwf === 'play') {
      if (HWFA.timer) { clearInterval(HWFA.timer); HWFA.timer = null; } else { if (HWF.i >= HWF2S.length - 1) HWF.i = 0; HWFA.timer = setInterval(() => { const el = document.getElementById('hw-fig'); if (!el || !el.offsetParent || HWF.i >= HWF2S.length - 1) { clearInterval(HWFA.timer); HWFA.timer = null; hwFig(); return; } HWF.i++; hwFig(); }, (TP_SPEED[TP_PREF] || 850) * 1.6); }
      hwFig(); document.querySelector('#hw-fig [data-hwf="play"]')?.focus({ preventScroll: true }); return; }
    if (f) { if (HWFA.timer) { clearInterval(HWFA.timer); HWFA.timer = null; } }
    if (f) { const k = f.dataset.hwf; HWF.i = k === 'next' ? Math.min(HWF2S.length - 1, HWF.i + 1) : k === 'prev' ? Math.max(0, HWF.i - 1) : 0; hwFig(); document.querySelector(`#hw-fig [data-hwf="${k}"]:not([disabled])`)?.focus({ preventScroll: true }); return; }
    const tt = e.target.closest('[data-tt]'); if (tt) { ttStart(+tt.dataset.tt); if (!HWG.code) document.querySelector('#hw-game [data-tt]:not([disabled])')?.focus({ preventScroll: true }); else document.querySelector('#hw-game .tp [data-tpa="play"]')?.focus({ preventScroll: true }); return; }
    if (e.target.closest('[data-ttskip]')) { const S = TPS[ttAnimId()]; if (S) { tpStop(S); S.i = S.spec.frames.length - 1; tpRender(S); } document.querySelector('#hw-game [data-tt]:not([disabled])')?.focus({ preventScroll: true }); return; }
    const og = e.target.closest('[data-hwpage]'); if (og) { const box = document.getElementById('hw-pdf-box'); if (HWPDF.url) { HWPDF.page = +og.dataset.hwpage; hwPdf(); } box?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' }); if (!HWPDF.url) box?.querySelector('[data-hwfile]')?.focus({ preventScroll: true }); return; }
    if (e.target.closest('[data-hwpdfrm]')) { hwPdfSet(null, '', true); return; }
    const nw = e.target.closest('[data-ttnew]'); if (nw) { const S = TPS[ttAnimId()]; if (S) tpStop(S); HWG.b = '         '; HWG.turn = 'o'; HWG.anim = null; HWG.round++; HWG.cpuFirst = nw.dataset.ttnew === 'x'; if (HWG.cpuFirst) ttStart(null); else hwGame(); return; }
  });
  v.addEventListener('change', e => {
    if (cmToggle(e)) return;
    if (e.target.closest('[data-hwfile]')) { hwPdfFile(e.target.files && e.target.files[0]); return; }
    if (e.target.closest('[data-hwguard]')) { HWB.guard = e.target.checked; v.querySelectorAll('[data-hwb]').forEach(i => { HWB[i.dataset.hwb] = i.value; }); HWB.out = null; hwCalc(); return; }
    if (e.target.closest('[data-tthint]')) { HWG.hints = e.target.checked; hwGame(); document.querySelector('[data-tthint]')?.focus(); }
    if (e.target.closest('[data-ttcode]')) { HWG.code = e.target.checked; const S = TPS[ttAnimId()]; if (S) { tpStop(S); S.i = S.spec.frames.length - 1; } hwGame(); document.querySelector('[data-ttcode]')?.focus(); }
  });
  v.addEventListener('dragover', e => { const d = e.target.closest('[data-hwdrop]'); if (d) { e.preventDefault(); d.classList.add('over'); } });
  v.addEventListener('dragleave', e => { const d = e.target.closest('[data-hwdrop]'); if (d) d.classList.remove('over'); });
  v.addEventListener('drop', e => { const d = e.target.closest('[data-hwdrop]'); if (d) { e.preventDefault(); hwPdfFile(e.dataTransfer.files && e.dataTransfer.files[0]); } });
  v.addEventListener('input', e => { const i = e.target.closest('[data-hwin]'); if (i) HWA.vals[i.dataset.hwin] = i.value; });
  v.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.closest('[data-hwb]')) { e.preventDefault(); v.querySelector('[data-hwa="run"]').click(); } });
}
