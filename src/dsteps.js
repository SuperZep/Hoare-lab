/* ================= Täglich · simple explanations, step by step =================
   A button on every daily task opens a short explanation in very plain words.
   Each generator passes its raw data as G.xp; DXGEN[topic](xp) returns the steps:
   { t: title, h: () => html, sol: true from the first step that gives the answer away }.
   Open task: the steps up to that point are free help. Going further counts like "Lösung zeigen". */
const DXT = {
  de: { open: 'Einfach erklärt, Schritt für Schritt', close: 'Erklärung schließen', head: 'Einfach erklärt', of: 'Schritt {i} von {n}', next: 'Nächster Schritt', tosol: 'Weiter zur Lösung', all: 'Alle Schritte zeigen',
    warn: 'Versuch es jetzt selbst! Ab dem nächsten Schritt siehst du die Lösung. Die Aufgabe zählt dann als nicht gelöst und kommt morgen wieder.', warn2: 'Ab dem nächsten Schritt siehst du die Lösung.', end: 'Das war die ganze Erklärung.' },
  en: { open: 'Explained simply, step by step', close: 'Close the explanation', head: 'Explained simply', of: 'Step {i} of {n}', next: 'Next step', tosol: 'Go on to the solution', all: 'Show all steps',
    warn: 'Now try it yourself! The next step shows the solution. The task then counts as not solved and comes back tomorrow.', warn2: 'The next step shows the solution.', end: 'That was the whole explanation.' }
};
const dxt = (k, rep) => { let s = DXT[lang][k] ?? DXT.de[k]; if (rep) for (const r in rep) s = s.split('{' + r + '}').join(rep[r]); return s; };

/* ---------- small building blocks (text: ~code~ becomes <code>) ---------- */
const dxI = m => esc(tx(m)).replace(/~([^~]+)~/g, (_, c) => `<code${c.length <= 22 ? ' class="nw"' : ''}>${c}</code>`);
const dxP = (de, en) => `<p>${dxI(M(de, en))}</p>`;
const dxRes = s => `<div class="dx-res">${esc(s)}</div>`;
const dxCode = s => `<pre class="code">${esc(s)}</pre>`;
const dxOk = b => b ? '<span class="y">✓</span>' : '<span class="x">✗</span>';
const dxTab = (head, rows) => `<div class="dx-tab"><table class="vt"><thead><tr>${head.map(h => `<th>${dxI(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c && c.html !== undefined ? c.html : dxI(String(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const dxS = (de, en, h, sol) => ({ t: M(de, en), h, sol: !!sol });
const dxNum = n => n < 0 ? '−' + (-n) : String(n);          // for text
const dxPar = n => n < 0 ? '(−' + (-n) + ')' : String(n);    // inside a calculation
const dxAnd = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + tx(M(' und ', ' and ')) + a[a.length - 1];

/* ---------- Hoare: shared helpers ---------- */
const dxVarRe = v => new RegExp('\\b' + v + '\\b', 'g');
const dxPlug = (f, s) => pr(f).replace(/\b[a-z]+\b/g, w => w in s ? dxPar(s[w]) : w);
const dxConj = f => f.t === 'and' ? [...dxConj(f.a), ...dxConj(f.b)] : [f];
const dxCheck = (f, s) => dxTab([M('Formel', 'formula'), M('mit Zahlen', 'with numbers'), ''], dxConj(f).map(c => [`~${pr(c)}~`, `~${dxPlug(c, s)}~`, { html: dxOk(tryEv(c, s) === true) }]));
const dxVals = (s, ns) => ns.map(n => `~${n} = ${dxNum(s[n])}~`).join(', ');

/* 1 · weakest precondition */
function dxHwp(X) {
  const { stmts, comp, chain, post } = X, S = [], n = stmts.length;
  S.push(dxS('Worum geht es?', 'What is this about?', () =>
    dxP(`Das Programm läuft von oben nach unten. Ganz unten steht unser Ziel: ~${pr(post)}~.`, `The program runs from top to bottom. At the very bottom is our goal: ~${pr(post)}~.`) +
    dxP('Die Frage ist: Was muss ganz oben gelten, damit wir das Ziel sicher erreichen?', 'The question is: what has to hold at the very top so that we are sure to reach the goal?')));
  S.push(dxS('Ein Beispiel mit Geld', 'An example with money', () =>
    dxP('Du bekommst gleich 3 € geschenkt. Danach willst du mehr als 10 € haben. Wie viel brauchst du jetzt?', 'You are about to be given €3. Afterwards you want to have more than €10. How much do you need now?') +
    dxP('Du rechnest rückwärts: ~Geld + 3 > 10~, also mehr als 7 €. Genau das machen wir auch mit dem Programm.', 'You calculate backwards: ~money + 3 > 10~, so more than €7. We do exactly the same with the program.')));
  S.push(dxS('Der Trick: von unten nach oben ersetzen', 'The trick: replace from the bottom up', () =>
    dxP('Nimm das Ziel und geh Zeile für Zeile nach oben. Bei jeder Zeile machst du nur eines: Schau, welche Variable links vom ~=~ steht. Ersetze sie in der Formel überall durch das, was rechts vom ~=~ steht.', 'Take the goal and go up line by line. At each line you do just one thing: look at which variable is to the left of ~=~. Replace it everywhere in the formula by what is to the right of ~=~.') +
    dxP('Setze dabei immer Klammern um das Neue. Dann geht nichts schief.', 'Always put parentheses around the new part. Then nothing can go wrong.') +
    dxP(n > 1 ? `Hier sind es ${n} Zeilen. Fang mit der untersten an: ~${stmts[n - 1][0]} = ${stmts[n - 1][1]};~` : `Hier ist es nur eine Zeile: ~${stmts[0][0]} = ${stmts[0][1]};~`, n > 1 ? `Here there are ${n} lines. Start with the bottom one: ~${stmts[n - 1][0]} = ${stmts[n - 1][1]};~` : `Here there is only one line: ~${stmts[0][0]} = ${stmts[0][1]};~`)));
  for (let i = n - 1; i >= 0; i--) {
    const [x, src] = stmts[i], f = pr(chain[i + 1]), rhs = pr(comp[i].e), has = dxVarRe(x).test(f), g = pr(chain[i]), raw = f.replace(dxVarRe(x), `(${rhs})`);
    S.push(dxS(`Die Zeile ${x} = ${src};`, `The line ${x} = ${src};`, () => has
      ? dxP(`Ersetze jedes ~${x}~ durch ~(${rhs})~. Alles andere bleibt stehen.`, `Replace every ~${x}~ by ~(${rhs})~. Everything else stays.`) +
        `<div class="dx-f"><span class="l">${dxI(M('vorher', 'before'))}</span><span>${esc(f).replace(dxVarRe(x), '<mark>$&</mark>')}</span><span class="l">${dxI(M('ersetzt', 'replaced'))}</span><span>${esc(f).replace(dxVarRe(x), `<mark>(${esc(rhs)})</mark>`)}</span>${raw !== g ? `<span class="l">${dxI(M('dasselbe, ohne überflüssige Klammern', 'the same, without unnecessary parentheses'))}</span><span>${esc(g)}</span>` : ''}</div>`
      : dxP(`In der Formel ~${f}~ kommt ~${x}~ gar nicht vor. Es gibt also nichts zu ersetzen, und die Formel bleibt gleich.`, `The formula ~${f}~ does not contain ~${x}~ at all. So there is nothing to replace, and the formula stays the same.`), true));
  }
  const m = pr(chain[0]).match(/^([xy]) ([+−]) (\d+) ([><≤≥=]) (\d+)$/);
  S.push(dxS('Oben angekommen', 'We have reached the top', () =>
    dxP('Über der ersten Zeile steht jetzt die Antwort:', 'Above the first line we now have the answer:') + dxRes(pr(chain[0])) +
    (m ? dxP(`Du darfst sie auch kürzer schreiben: ~${m[1]} ${m[4]} ${dxNum(m[2] === '+' ? m[5] - m[3] : +m[5] + +m[3])}~. Das bedeutet dasselbe.`, `You may also write it shorter: ~${m[1]} ${m[4]} ${dxNum(m[2] === '+' ? m[5] - m[3] : +m[5] + +m[3])}~. It means the same.`) : dxP('Umformen darfst du, musst du aber nicht.', 'You may rearrange it, but you do not have to.')), true));
  const st = []; for (let x = -40; x <= 40; x++) for (let y = -40; y <= 40; y++) st.push({ x, y, w: (x < 0 ? 50 : x ? 0 : 5) + (y < 0 ? 50 : y ? 0 : 5) + Math.abs(x) + Math.abs(y) });
  st.sort((a, b) => a.w - b.w); // small positive numbers first
  const good = st.find(s => tryEv(chain[0], s) === true), bad = st.find(s => tryEv(chain[0], s) === false);
  const runT = s0 => { const rows = [[M('Start', 'start'), s0.x, s0.y].map(v => typeof v === 'number' ? dxNum(v) : tx(v))]; let s = { ...s0 }; comp.forEach((c, i) => { s = run([c], s); rows.push([`~${stmts[i][0]} = ${stmts[i][1]};~`, dxNum(s.x), dxNum(s.y)]); }); return dxTab([M('Zeile', 'line'), 'x', 'y'], rows) + `<p>${dxI(M('Ziel:', 'Goal:'))} <code>${esc(dxPlug(post, s))}</code> ${dxOk(tryEv(post, s) === true)}</p>`; };
  S.push(dxS('Probe mit echten Zahlen', 'Check with real numbers', () =>
    (good ? dxP(`Nimm ~x = ${dxNum(good.x)}~ und ~y = ${dxNum(good.y)}~. Dafür stimmt unsere Antwort, also muss das Ziel am Ende erreicht sein:`, `Take ~x = ${dxNum(good.x)}~ and ~y = ${dxNum(good.y)}~. Our answer is true for them, so the goal must be reached at the end:`) + runT(good) : dxP('Hier gibt es keine ganzen Zahlen, für die unsere Antwort stimmt. Das Ziel ist also nie zu erreichen. Auch das ist eine gültige Antwort.', 'Here there are no whole numbers for which our answer is true. So the goal can never be reached. That is a valid answer too.')) +
    (bad ? dxP(`${good ? 'Jetzt' : 'Ein Beispiel:'} ~x = ${dxNum(bad.x)}~ und ~y = ${dxNum(bad.y)}~. Dafür stimmt unsere Antwort nicht, also wird das Ziel verfehlt:`, `${good ? 'Now' : 'An example:'} ~x = ${dxNum(bad.x)}~ and ~y = ${dxNum(bad.y)}~. Our answer is false for them, so the goal is missed:`) + runT(bad) : dxP('Unsere Antwort stimmt hier sogar für alle Zahlen. Das Ziel wird also immer erreicht.', 'Here our answer is even true for all numbers. So the goal is always reached.')), true));
  return S;
}

/* 2 · is this an invariant? */
const DXINV = {
  g1: { what: M('Das Programm rechnet ~3 · n~, aber nur mit Plus. In jeder Runde legt es eine 3 auf den Stapel ~res~. ~i~ zählt die Runden.', 'The program computes ~3 · n~ using only plus. In every round it puts a 3 on the pile ~res~. ~i~ counts the rounds.'),
    rel: M('~i~ wird um 1 größer und ~res~ um 3. Also bleibt ~res~ immer das Dreifache von ~i~.', '~i~ grows by 1 and ~res~ by 3. So ~res~ always stays three times ~i~.'),
    end: M('Die Schleife ist vorbei, also ist ~i < n~ falsch. Dazu wissen wir ~i ≤ n~. Beides geht nur zusammen, wenn ~i = n~ ist. Aus „dreimal ~i~“ wird also „dreimal ~n~“, und das ist das Ziel.', 'The loop is over, so ~i < n~ is false. We also know ~i ≤ n~. Both are possible only if ~i = n~. So “three times ~i~” becomes “three times ~n~”, and that is the goal.') },
  g2: { what: M('Das Programm zählt 1 + 2 + 3 + … bis ~n~ zusammen. ~i~ ist die Zahl, die gerade dazukommt, ~s~ ist die Summe bisher.', 'The program adds up 1 + 2 + 3 + … up to ~n~. ~i~ is the number being added, ~s~ is the sum so far.'),
    rel: M('Zu ~s~ kommt genau die nächste Zahl dazu. „~s~ ist die Summe von 1 bis ~i~“ stimmt danach wieder, nur mit dem neuen ~i~. Die Formel ~2 · s = i · (i + 1)~ sagt genau das.', 'Exactly the next number is added to ~s~. Afterwards “~s~ is the sum from 1 to ~i~” is true again, just with the new ~i~. The formula ~2 · s = i · (i + 1)~ says exactly that.'),
    end: M('Die Schleife ist vorbei, also ist ~i < n~ falsch. Dazu wissen wir ~i ≤ n~. Beides geht nur zusammen, wenn ~i = n~ ist. Schreib in der Invariante ~n~ statt ~i~, und da steht das Ziel.', 'The loop is over, so ~i < n~ is false. We also know ~i ≤ n~. Both are possible only if ~i = n~. Write ~n~ instead of ~i~ in the invariant, and there is the goal.') },
  g3: { what: M('Das Programm rechnet ~x^y~, also ~x~ mal ~x~ mal ~x~ …, insgesamt ~y~-mal. ~z~ zählt, wie oft noch multipliziert werden muss, ~res~ ist das Ergebnis bisher.', 'The program computes ~x^y~, that is ~x~ times ~x~ times ~x~ …, ~y~ times in total. ~z~ counts how many multiplications are left, ~res~ is the result so far.'),
    rel: M('Ein ~x~ wandert hinüber: ~res~ bekommt ein ~x~ dazu, und in ~x^z~ gibt es eines weniger. Das Ganze zusammen bleibt gleich.', 'One ~x~ moves across: ~res~ gets one more ~x~, and ~x^z~ has one less. Together the total stays the same.'),
    end: M('Die Schleife ist vorbei, also ist ~z > 0~ falsch. Dazu wissen wir ~z ≥ 0~. Also ist ~z = 0~: Es ist nichts mehr zu multiplizieren. ~x^0~ ist 1, also bleibt ~res = x^y~ übrig, und das ist das Ziel.', 'The loop is over, so ~z > 0~ is false. We also know ~z ≥ 0~. So ~z = 0~: nothing is left to multiply. ~x^0~ is 1, which leaves ~res = x^y~, and that is the goal.') }
};
const DXKEEP = {
  'i ≤ n': M('Die Runde beginnt nur, wenn ~i < n~ ist. Einen Schritt weiter ist ~i~ also höchstens ~n~.', 'A round starts only if ~i < n~. One step later ~i~ is therefore at most ~n~.'),
  'i ≤ n + 1': M('Die Runde beginnt nur, wenn ~i < n~ ist. Einen Schritt weiter ist ~i~ höchstens ~n~, also erst recht höchstens ~n + 1~.', 'A round starts only if ~i < n~. One step later ~i~ is at most ~n~, so certainly at most ~n + 1~.'),
  'i ≥ 0': M('~i~ wird nur größer, also nie negativ.', '~i~ only grows, so it never becomes negative.'),
  'n > 0': M('~n~ ändert sich in der Schleife nicht.', '~n~ does not change in the loop.'), 'n ≥ 1': M('~n~ ändert sich in der Schleife nicht.', '~n~ does not change in the loop.'),
  'y > 0': M('~y~ ändert sich in der Schleife nicht.', '~y~ does not change in the loop.'),
  'z ≥ 0': M('Die Runde beginnt nur, wenn ~z > 0~ ist. Einen Schritt weiter ist ~z~ also mindestens 0.', 'A round starts only if ~z > 0~. One step later ~z~ is therefore at least 0.'),
  'z ≤ y': M('~z~ wird nur kleiner, und ~y~ bleibt gleich.', '~z~ only gets smaller, and ~y~ stays the same.')
};
function dxHinv(X) {
  const { ex, inv, res } = X, c = compile(ex), W = DXINV[ex.id], cond = pr(c.cond), R = res.R, S = [], T = trace(ex, ex.sample), ns = c.names, I = pr(inv);
  const pickV = s => pickNames(s, ns);
  S.push(dxS('Was ist eine Invariante?', 'What is an invariant?', () =>
    dxP('Eine Invariante ist ein Satz, der bei jeder Runde der Schleife stimmt.', 'An invariant is a sentence that is true in every round of the loop.') +
    dxP('Denk an eine Treppe: „Die Nummer meiner Stufe ist die Zahl meiner Schritte.“ Das stimmt vor dem ersten Schritt, nach jedem Schritt und ganz oben.', 'Think of a staircase: “The number of the stair I am on equals the number of steps I have taken.” That is true before the first step, after every step and at the top.')));
  S.push(dxS('Was macht das Programm?', 'What does the program do?', () => `<p>${dxI(W.what)}</p>` +
    dxP(`Ein Beispiel mit ${dxAnd(ex.inputs.map(v => `~${v} = ${ex.sample[v]}~`))}:`, `An example with ${dxAnd(ex.inputs.map(v => `~${v} = ${ex.sample[v]}~`))}:`) +
    dxTab([M('Runde', 'round'), ...ns], T.map(r => [r.it === 0 ? tx(M('vor der Schleife', 'before the loop')) : String(r.it), ...ns.map(n => dxNum(r.s[n]))]))));
  S.push(dxS('Drei Fragen musst du stellen', 'You have to ask three questions', () =>
    dxP('1. Anfang: Stimmt der Satz schon, bevor die Schleife losgeht? Setze die Startwerte ein, auch die kleinste erlaubte Eingabe.', '1. Start: is the sentence already true before the loop begins? Plug in the starting values, including the smallest allowed input.') +
    dxP('2. Jede Runde: Wenn er vor einer Runde stimmt, stimmt er dann auch danach? Spiele eine Runde durch, auch mit großen Zahlen.', '2. Every round: if it is true before a round, is it still true afterwards? Play through one round, also with large numbers.') +
    dxP(`3. Ende: Die Schleife ist vorbei, ~${cond}~ ist also falsch. Reicht der Satz dann, um das Ziel ~${pr(c.post)}~ sicher zu wissen?`, `3. End: the loop is over, so ~${cond}~ is false. Is the sentence then enough to be sure of the goal ~${pr(c.post)}~?`) +
    dxP('Sobald eine Antwort Nein ist, taugt die Invariante nicht.', 'As soon as one answer is no, the invariant is not suitable.')));
  // question 1
  const s1 = res.ans === 0 ? R.start.state : T[0].s;
  S.push(dxS(res.ans === 0 ? 'Frage 1, Anfang: Nein' : 'Frage 1, Anfang: Ja', res.ans === 0 ? 'Question 1, start: no' : 'Question 1, start: yes', () =>
    (res.ans === 0 ? dxP(`Nimm die erlaubte Eingabe ${dxAnd(ex.inputs.map(v => `~${v} = ${dxNum(R.start.input[v])}~`))}. Vor der Schleife ist dann ${dxVals(s1, ns)}. Setze ein:`, `Take the allowed input ${dxAnd(ex.inputs.map(v => `~${v} = ${dxNum(R.start.input[v])}~`))}. Before the loop we then have ${dxVals(s1, ns)}. Plug in:`)
      : dxP(`Vor der Schleife ist in unserem Beispiel ${dxVals(s1, ns)}. Setze ein:`, `Before the loop, our example has ${dxVals(s1, ns)}. Plug in:`)) + dxCheck(inv, s1) +
    (res.ans === 0 ? dxP('Mindestens eine Zeile ist falsch. Der Satz stimmt also nicht für jede Eingabe, und wir können aufhören.', 'At least one line is false. So the sentence is not true for every input, and we can stop.')
      : dxP('Alles stimmt. Das klappt auch bei jeder anderen erlaubten Eingabe.', 'Everything is true. It also works for every other allowed input.')), true));
  // question 2
  if (res.ans !== 0) {
    const bad = res.ans === 1, b = bad ? R.keep.before : T[1].s, a = bad ? R.keep.after : T[2].s;
    S.push(dxS(bad ? 'Frage 2, jede Runde: Nein' : 'Frage 2, jede Runde: Ja', bad ? 'Question 2, every round: no' : 'Question 2, every round: yes', () =>
      dxP(`Wir starten eine Runde bei ${dxVals(b, ns)}. Hier stimmt der Satz:`, `We start a round at ${dxVals(b, ns)}. Here the sentence is true:`) + dxCheck(inv, b) +
      dxP(`Nach der Runde ist ${dxVals(a, ns)}:`, `After the round we have ${dxVals(a, ns)}:`) + dxCheck(inv, a) +
      (bad ? dxP('Vorher richtig, nachher falsch: Eine einzige Runde macht den Satz kaputt.', 'True before, false after: a single round breaks the sentence.')
        : dxP('Der Satz stimmt immer noch. Und das ist kein Zufall:', 'The sentence is still true. And that is no accident:') + dxConj(inv).map(k => `<p>• ${dxI(DXKEEP[pr(k)] || W.rel)}</p>`).join('')), true));
  }
  // question 3
  if (res.ans >= 2) {
    const bad = res.ans === 2;
    S.push(dxS(bad ? 'Frage 3, Ende: Nein' : 'Frage 3, Ende: Ja', bad ? 'Question 3, end: no' : 'Question 3, end: yes', () => bad
      ? dxP(`Nach der Schleife wissen wir nur zwei Dinge: Der Satz stimmt, und ~${cond}~ ist falsch. Zu beidem passt zum Beispiel ${dxVals(R.end.state, ns)}.`, `After the loop we know only two things: the sentence is true, and ~${cond}~ is false. Both fit, for example, ${dxVals(R.end.state, ns)}.`) +
        dxCheck(inv, R.end.state) + dxP('Jetzt das Ziel mit denselben Zahlen:', 'Now the goal with the same numbers:') + dxCheck(c.post, R.end.state) +
        dxP('Das Ziel ist falsch. In einem echten Lauf kommen diese Zahlen vielleicht nie vor, aber unser Satz schließt sie nicht aus. Er sagt zu wenig.', 'The goal is false. These numbers may never occur in a real run, but our sentence does not rule them out. It says too little.')
      : `<p>${dxI(W.end)}</p>`, true));
  }
  const fin = [M('Die Invariante gilt nicht vor der Schleife.', 'The invariant does not hold before the loop.'), M('Die Invariante bleibt im Schleifenrumpf nicht erhalten.', 'The invariant is not preserved by the loop body.'), M('Die Invariante liefert am Ende nicht die Nachbedingung.', 'The invariant does not give the postcondition at the end.'), M('Dreimal Ja: eine korrekte Invariante.', 'Three times yes: a correct invariant.')][res.ans];
  S.push(dxS('Die Antwort', 'The answer', () => dxP(`Geprüft haben wir ~${I}~.`, `We checked ~${I}~.`) + dxRes(tx(fin)) + dxP('Merke: Anfang, jede Runde, Ende. Alle drei müssen stimmen.', 'Remember: start, every round, end. All three have to be right.'), true));
  return S;
}

/* 3 · Java tracing */
function dxJava(X) {
  const S = [], { kind, v, ans } = X, E = (a, b) => S.push(dxS('Das Ergebnis', 'The result', () => dxP(a, b) + dxRes(`${v} = ${dxNum(ans)}`), true));
  S.push(dxS('Spiel selbst den Computer', 'Play the computer yourself', () =>
    dxP('Eine Variable ist wie eine Schachtel mit einem Namen. Es liegt immer nur ein Wert darin. Kommt ein neuer hinein, ist der alte weg.', 'A variable is like a box with a name. There is only ever one value in it. When a new one goes in, the old one is gone.') +
    dxP('Geh das Programm Zeile für Zeile durch und schreib auf, was in jeder Schachtel liegt. Mehr macht der Computer auch nicht.', 'Go through the program line by line and write down what is in each box. The computer does nothing more than that.')));
  if (kind === 0) {
    const { a, b, k } = X, is = []; for (let i = a; i < b; i++) is.push(i);
    S.push(dxS('Wie läuft die Schleife?', 'How does the loop run?', () => dxP(`In der Klammer stehen drei Dinge: ~i~ beginnt bei ${a}. Es geht weiter, solange ~i < ${b}~ ist. Nach jeder Runde wird ~i~ um 1 größer (~i++~).`, `The parentheses contain three things: ~i~ starts at ${a}. It goes on as long as ~i < ${b}~. After each round ~i~ grows by 1 (~i++~).`) +
      dxP(`~<~ heißt „kleiner als“. Bei ~i = ${b}~ ist also Schluss, die ${b} kommt nicht mehr dran. ~i~ ist der Reihe nach ${is.join(', ')}.`, `~<~ means “less than”. So at ~i = ${b}~ it stops; ${b} itself is not used. ~i~ is ${is.join(', ')} in turn.`)));
    S.push(dxS('Was passiert in einer Runde?', 'What happens in one round?', () => dxP(`Rechne ~${k} · i~ aus und lege es zu ~s~ dazu. Am Anfang ist ~s = 0~.`, `Work out ~${k} · i~ and add it to ~s~. At the start ~s = 0~.`)));
    S.push(dxS('Runde für Runde', 'Round by round', () => { let s = 0; return dxTab(['i', `${k} · i`, M('s vorher', 's before'), M('s nachher', 's after')], is.map(i => { const o = s; s += k * i; return [i, k * i, o, `${o} + ${k * i} = ${s}`]; })); }, true));
    E(`Jetzt wäre ~i = ${b}~, und ~${b} < ${b}~ ist falsch. Die Schleife ist vorbei. In ~s~ liegt der letzte Wert:`, `Now ~i~ would be ${b}, and ~${b} < ${b}~ is false. The loop is over. ~s~ holds the last value:`);
  } else if (kind === 1) {
    const { X: x0, c } = X;
    S.push(dxS('Wie läuft die Schleife?', 'How does the loop run?', () => dxP('~while~ heißt „solange“. Vor jeder Runde fragt das Programm: Ist ~x~ größer als 0? Bei Ja läuft eine Runde, bei Nein ist Schluss.', '~while~ means “as long as”. Before every round the program asks: is ~x~ greater than 0? If yes, a round runs; if no, it stops.') +
      dxP(`In jeder Runde wird ~x~ um ${c} kleiner und ~y~ um 1 größer. ~y~ ist also ein Strichzähler: ein Strich pro Runde.`, `In every round ~x~ gets smaller by ${c} and ~y~ grows by 1. So ~y~ is a tally: one mark per round.`)));
    S.push(dxS('Runde für Runde', 'Round by round', () => { const rows = []; let x = x0, y = 0; while (x > 0) { const o = x; x -= c; y++; rows.push([y, `~${o} > 0~ ${tx(M('ja', 'yes'))}`, `${o} − ${c} = ${dxNum(x)}`, y]); } rows.push(['–', `~${dxNum(x)} > 0~ ${tx(M('nein, Schluss', 'no, stop'))}`, dxNum(x), y]); return dxTab([M('Runde', 'round'), M('Frage', 'question'), M('x nachher', 'x after'), 'y'], rows); }, true));
    E('Zähl die Runden, das ist ~y~. Pass auf die letzte auf: Auch wenn ~x~ dabei unter 0 fällt, hat diese Runde noch stattgefunden.', 'Count the rounds, that is ~y~. Watch the last one: even if ~x~ drops below 0 in it, that round did take place.');
  } else if (kind === 2) {
    const { p, q } = X, d = Math.trunc(p / q), m = p - q * d, dec = (Math.round(p / q * 100) / 100), ds = dxNum(dec).replace('.', lang === 'de' ? ',' : '.'), exact = m === 0, eq = dec * q === p || Math.abs(dec * q - p) < 1e-9;
    S.push(dxS('Zwei Rechenzeichen', 'Two operators', () => dxP('~/~ ist Teilen. Mit ganzen Zahlen liefert Java aber nur eine ganze Zahl: Alles nach dem Komma wird einfach abgeschnitten, nicht gerundet.', '~/~ is division. With whole numbers, though, Java returns only a whole number: everything after the decimal point is simply cut off, not rounded.') +
      dxP('~%~ ist der Rest, der beim Teilen übrig bleibt. Beispiel mit 7 Bonbons für 2 Kinder: ~7 / 2 = 3~, jedes Kind bekommt 3. Und ~7 % 2 = 1~, einer bleibt übrig.', '~%~ is the remainder left over after dividing. Example with 7 sweets for 2 children: ~7 / 2 = 3~, each child gets 3. And ~7 % 2 = 1~, one is left over.') +
      (p < 0 ? dxP('Bei negativen Zahlen ist es genauso: erst teilen, dann das Komma abschneiden. Aus −3,5 wird −3.', 'With negative numbers it is the same: divide first, then cut off the decimals. −3.5 becomes −3.') : '')));
    S.push(dxS('Erst das Teilen', 'First the division', () => dxP(exact ? `~${dxNum(p)}~ geteilt durch ~${q}~ geht genau auf: ~${dxNum(d)}~.` : `~${dxNum(p)}~ geteilt durch ~${q}~ ist ${eq ? '' : 'ungefähr '}~${ds}~. Komma abschneiden: ~${dxNum(d)}~.`, exact ? `~${dxNum(p)}~ divided by ~${q}~ is exactly ~${dxNum(d)}~.` : `~${dxNum(p)}~ divided by ~${q}~ is ${eq ? '' : 'about '}~${ds}~. Cut off the decimals: ~${dxNum(d)}~.`) + `<div class="dx-f">p / q = ${dxNum(d)}</div>`, true));
    S.push(dxS('Dann der Rest', 'Then the remainder', () => dxP(`Wie viel haben wir verteilt? ~${q} · ${dxPar(d)} = ${dxNum(q * d)}~. Was fehlt noch bis ~${dxNum(p)}~?`, `How much have we handed out? ~${q} · ${dxPar(d)} = ${dxNum(q * d)}~. What is missing to reach ~${dxNum(p)}~?`) + `<div class="dx-f">p % q = ${dxNum(p)} − ${dxPar(q * d)} = ${dxNum(m)}</div>` + (m < 0 ? dxP('Der Rest ist negativ, weil ~p~ negativ ist. So macht es Java.', 'The remainder is negative because ~p~ is negative. That is how Java does it.') : ''), true));
    E(`Beides zusammenzählen: ~${dxNum(d)} + ${dxPar(m)} = ${dxNum(ans)}~.`, `Add the two: ~${dxNum(d)} + ${dxPar(m)} = ${dxNum(ans)}~.`);
  } else if (kind === 3) {
    const { a } = X;
    S.push(dxS('Wo steht das ++?', 'Where is the ++?', () => dxP('~++~ heißt immer: ~i~ wird um 1 größer. Die Stelle sagt, wann.', '~++~ always means: ~i~ grows by 1. Its position says when.') +
      dxP('~i++~ (hinten): erst den alten Wert benutzen, danach erhöhen. Wie ein Foto, das du machst, bevor sich etwas ändert.', '~i++~ (after): first use the old value, then increase. Like a photo you take before something changes.') +
      dxP('~++i~ (vorne): erst erhöhen, dann den neuen Wert benutzen.', '~++i~ (before): first increase, then use the new value.') + dxP('Java rechnet von links nach rechts.', 'Java evaluates from left to right.')));
    S.push(dxS('Von links nach rechts', 'From left to right', () => dxTab([M('Teil', 'part'), M('liefert', 'gives'), M('i danach', 'i afterwards')], [[`~int i = ${a};~`, '–', a], ['~i++~', a, a + 1], ['~++i~', a + 2, a + 2]]) + dxP(`Beim ~++i~ ist ~i~ schon ${a + 1}. Deshalb kommt ${a + 2} heraus.`, `When we reach ~++i~, ~i~ is already ${a + 1}. That is why it gives ${a + 2}.`), true));
    E(`Zähl die beiden gelieferten Werte zusammen: ~${a} + ${a + 2} = ${ans}~.`, `Add the two values we got: ~${a} + ${a + 2} = ${ans}~.`);
  } else if (kind === 4) {
    const { arr } = X, N = arr.length, idx = arr.map((_, i) => i).filter(i => i % 2 === 0);
    S.push(dxS('Was ist ein Array?', 'What is an array?', () => dxP('Ein Array ist eine Reihe von Fächern nebeneinander. Jedes Fach hat eine Nummer, und die erste Nummer ist 0, nicht 1.', 'An array is a row of compartments. Each compartment has a number, and the first number is 0, not 1.') +
      dxTab([M('Fach', 'compartment'), ...arr.map((_, i) => String(i))], [[tx(M('Inhalt', 'content')), ...arr.map(dxNum)]]) + dxP(`~a.length~ ist die Anzahl der Fächer: ${N}.`, `~a.length~ is the number of compartments: ${N}.`)));
    S.push(dxS('Welche Fächer kommen dran?', 'Which compartments are used?', () => dxP(`~i += 2~ heißt: immer zwei weiter. ~i~ ist also ${idx.join(', ')}. Danach wäre ~i = ${idx[idx.length - 1] + 2}~, und das ist nicht mehr kleiner als ${N}.`, `~i += 2~ means: always two further. So ~i~ is ${idx.join(', ')}. Next ~i~ would be ${idx[idx.length - 1] + 2}, which is no longer less than ${N}.`) +
      dxP('Achtung: Es geht um die Nummer des Fachs, nicht darum, ob der Inhalt gerade ist.', 'Careful: it is about the number of the compartment, not about whether the content is even.')));
    S.push(dxS('Runde für Runde', 'Round by round', () => { let s = 0; return dxTab(['i', 'a[i]', M('s nachher', 's after')], idx.map(i => { const o = s; s += arr[i]; return [i, dxNum(arr[i]), `${dxNum(o)} + ${dxPar(arr[i])} = ${dxNum(s)}`]; })); }, true));
    E('Alle passenden Fächer sind zusammengezählt:', 'All the matching compartments have been added up:');
  } else if (kind === 5) {
    const { n } = X, ch = []; for (let k = n; ; k -= 2) { ch.push(k); if (k <= 1) break; }
    S.push(dxS('Eine Methode, die sich selbst fragt', 'A method that asks itself', () => dxP('~f~ ruft in der eigenen Rechnung wieder ~f~ auf, nur mit einer kleineren Zahl. Das heißt Rekursion.', 'In its own calculation, ~f~ calls ~f~ again, only with a smaller number. That is called recursion.') +
      dxP('Denk an ineinander gesteckte Puppen: Du öffnest eine nach der anderen, bis die kleinste kommt. Dann setzt du alles wieder zusammen.', 'Think of nesting dolls: you open one after the other until you reach the smallest. Then you put everything back together.')));
    S.push(dxS('Die zwei Regeln', 'The two rules', () => dxP('Ist ~n~ höchstens 1, ist die Antwort sofort 1. Das ist die kleinste Puppe.', 'If ~n~ is at most 1, the answer is 1 straight away. That is the smallest doll.') + dxP('Sonst: ~n~ mal die Antwort für ~n − 2~. Die Zahl wird also jedes Mal um 2 kleiner.', 'Otherwise: ~n~ times the answer for ~n − 2~. So the number gets smaller by 2 each time.')));
    S.push(dxS('Hinunter: Puppen öffnen', 'Down: open the dolls', () => `<div class="dx-f">${ch.map(k => `<span>f(${k}) = ${k <= 1 ? '1' : `${k} · f(${k - 2})`}</span>`).join('')}</div>` + dxP(`Bei ~f(${ch[ch.length - 1]})~ ist Schluss, denn ~${ch[ch.length - 1]} <= 1~.`, `At ~f(${ch[ch.length - 1]})~ we stop, because ~${ch[ch.length - 1]} <= 1~.`), true));
    S.push(dxS('Hinauf: alles ausrechnen', 'Up: work everything out', () => { let r = 1; return `<div class="dx-f">${ch.slice().reverse().map(k => { if (k <= 1) return `<span>f(${k}) = 1</span>`; const o = r; r *= k; return `<span>f(${k}) = ${k} · ${o} = ${r}</span>`; }).join('')}</div>`; }, true));
    E(`Die oberste Antwort, ~f(${n})~, landet in ~v~:`, `The topmost answer, ~f(${n})~, goes into ~v~:`);
  } else {
    const { n } = X, row = i => [...Array(n - i)].map((_, k) => i + k);
    S.push(dxS('Eine Schleife in einer Schleife', 'A loop inside a loop', () => dxP('Denk an eine Uhr: Während der Stundenzeiger einmal weitergeht, läuft der Minutenzeiger einmal ganz herum. Für jedes ~i~ läuft die innere Schleife mit ~j~ komplett durch.', 'Think of a clock: while the hour hand moves on once, the minute hand goes all the way round. For every ~i~ the inner loop with ~j~ runs completely.') +
      dxP('~c++~ macht bei jedem inneren Durchlauf einen Strich. Gefragt ist die Zahl der Striche.', '~c++~ makes one mark in every inner pass. The question is how many marks there are.')));
    S.push(dxS('Wo beginnt j?', 'Where does j start?', () => dxP(`~j~ beginnt nicht bei 0, sondern bei ~i~. Und es hört vor ${n} auf. Je größer ~i~, desto weniger Durchläufe bleiben also.`, `~j~ does not start at 0 but at ~i~. And it stops before ${n}. So the larger ~i~ is, the fewer passes are left.`)));
    S.push(dxS('Zeile für Zeile zählen', 'Count row by row', () => dxTab(['i', M('Werte von j', 'values of j'), M('Striche', 'marks')], [...Array(n)].map((_, i) => [i, row(i).join(', '), n - i])), true));
    E(`Zähl alle Striche zusammen: ~${[...Array(n)].map((_, i) => n - i).join(' + ')} = ${ans}~.`, `Add up all the marks: ~${[...Array(n)].map((_, i) => n - i).join(' + ')} = ${ans}~.`);
  }
  return S;
}

/* 4 · Haskell types: what it does, an example, the parts, the reasoning, how to read the type */
const DXH = {
  '\\x y -> x': [M('Die Funktion bekommt zwei Dinge und gibt das erste zurück. Das zweite wirft sie weg.', 'The function gets two things and returns the first. It throws the second away.'), "(\\x y -> x) 5 'c'  =  5", [],
    M('Mit ~x~ und ~y~ wird nichts gemacht, sie dürfen also alles sein. Nenne den Typ von ~x~ ~a~ und den von ~y~ ~b~. Heraus kommt ~x~, also wieder ein ~a~.', 'Nothing is done with ~x~ and ~y~, so they may be anything. Call the type of ~x~ ~a~ and that of ~y~ ~b~. What comes out is ~x~, so an ~a~ again.')],
  '\\f x -> f (f x)': [M('~f~ ist selbst eine Funktion. Sie wird auf ~x~ angewendet und dann noch einmal auf das, was herauskommt.', '~f~ is itself a function. It is applied to ~x~ and then once more to what comes out.'), '(\\f x -> f (f x)) (+3) 10  =  16', [],
    M('Was aus ~f~ herauskommt, geht gleich wieder in ~f~ hinein. Beides muss also dieselbe Art sein: ~f :: a -> a~. ~x~ ist dann auch ein ~a~, und das Ergebnis ebenso. ~f~ ist eine Funktion, deshalb stehen Klammern um ~a -> a~.', 'What comes out of ~f~ goes straight back into ~f~. So both must be the same kind: ~f :: a -> a~. Then ~x~ is an ~a~ too, and so is the result. ~f~ is a function, so there are parentheses around ~a -> a~.')],
  'map not': [M('~not~ dreht Wahr und Falsch um. ~map~ macht das mit jedem Element einer Liste.', '~not~ flips true and false. ~map~ does this to every element of a list.'), 'map not [True, False]  =  [False, True]', [['map', '(a -> b) -> [a] -> [b]'], ['not', 'Bool -> Bool']],
    M('~not~ steht an der Stelle von ~a -> b~. Also ist ~a~ gleich ~Bool~ und ~b~ auch. ~map~ hat sein erstes Stück schon bekommen, es fehlt nur noch die Liste.', '~not~ takes the place of ~a -> b~. So ~a~ is ~Bool~ and ~b~ is too. ~map~ already has its first piece; only the list is missing.')],
  'filter even': [M('~even~ fragt: Ist die Zahl gerade? ~filter~ behält nur die Elemente, bei denen die Antwort Ja ist.', '~even~ asks: is the number even? ~filter~ keeps only the elements for which the answer is yes.'), 'filter even [1, 2, 3, 4]  =  [2, 4]', [['filter', '(a -> Bool) -> [a] -> [a]'], ['even', 'Integral a => a -> Bool']],
    M('~filter~ hat die Frage schon bekommen, es fehlt nur noch die Liste. Heraus kommt eine Liste derselben Art. Aber ~even~ klappt nur mit ganzen Zahlen. Diese Bedingung nehmen wir mit: ~Integral a =>~.', '~filter~ already has the question; only the list is missing. A list of the same kind comes out. But ~even~ works only with whole numbers. We take this condition along: ~Integral a =>~.')],
  '\\(x, y) -> (y, x)': [M('Hinein geht ein Paar. Heraus kommt dasselbe Paar, nur vertauscht.', 'A pair goes in. The same pair comes out, just swapped.'), "(\\(x, y) -> (y, x)) (1, 'c')  =  ('c', 1)", [],
    M('Die zwei Teile dürfen verschieden sein: ~x~ ist ein ~a~, ~y~ ein ~b~. Hinein geht ~(a, b)~, heraus ~(b, a)~. Es ist ein einziges Argument, nämlich ein Paar.', 'The two parts may differ: ~x~ is an ~a~, ~y~ a ~b~. ~(a, b)~ goes in, ~(b, a)~ comes out. It is a single argument, namely a pair.')],
  'head . tail': [M('Der Punkt verbindet zwei Funktionen. Die rechte kommt zuerst: ~tail~ wirft das erste Element weg. Dann nimmt ~head~ das erste vom Rest. Zusammen ist das das zweite Element.', 'The dot joins two functions. The right one comes first: ~tail~ throws away the first element. Then ~head~ takes the first of the rest. Together that is the second element.'), '(head . tail) [7, 8, 9]  =  8', [['tail', '[a] -> [a]'], ['head', '[a] -> a']],
    M('Hinein geht eine Liste ~[a]~. Nach ~tail~ ist es immer noch eine Liste ~[a]~. ~head~ holt ein einzelnes Element heraus, also ein ~a~.', 'A list ~[a]~ goes in. After ~tail~ it is still a list ~[a]~. ~head~ takes out a single element, so an ~a~.')],
  '\\x xs -> x : x : xs': [M('Der Doppelpunkt hängt ein Element vorne an eine Liste. Hier passiert das zweimal mit demselben ~x~.', 'The colon puts an element at the front of a list. Here this happens twice with the same ~x~.'), '(\\x xs -> x : x : xs) 1 [2, 3]  =  [1, 1, 2, 3]', [['(:)', 'a -> [a] -> [a]']],
    M('In einer Liste sind alle Elemente von derselben Art. Ist ~x~ ein ~a~, muss ~xs~ also eine Liste ~[a]~ sein. Heraus kommt wieder eine Liste ~[a]~.', 'In a list all elements are of the same kind. If ~x~ is an ~a~, then ~xs~ must be a list ~[a]~. What comes out is a list ~[a]~ again.')],
  'fst . snd': [M('Die rechte Funktion kommt zuerst: ~snd~ nimmt den zweiten Teil eines Paars. Davon nimmt ~fst~ den ersten Teil.', 'The right function comes first: ~snd~ takes the second part of a pair. From that, ~fst~ takes the first part.'), "(fst . snd) (1, (True, 'c'))  =  True", [['snd', '(a, b) -> b'], ['fst', '(a, b) -> a']],
    M('~fst~ braucht ein Paar. Also muss der zweite Teil selbst ein Paar sein: ~(b, c)~. Hinein geht ein Paar mit einem Paar darin: ~(a, (b, c))~. Heraus kommt das ~b~.', '~fst~ needs a pair. So the second part must itself be a pair: ~(b, c)~. What goes in is a pair with a pair inside: ~(a, (b, c))~. The ~b~ comes out.')],
  '\\f g x -> g (f x)': [M('Zwei Funktionen hintereinander, wie am Fließband: Erst bearbeitet ~f~ das ~x~, dann bearbeitet ~g~ das Zwischenergebnis.', 'Two functions one after the other, as on an assembly line: first ~f~ works on ~x~, then ~g~ works on the intermediate result.'), '(\\f g x -> g (f x)) (+1) show 4  =  "5"', [],
    M('~x~ ist ein ~a~. ~f~ macht daraus etwas Neues, ein ~b~: ~f :: a -> b~. ~g~ nimmt dieses ~b~ und macht ein ~c~: ~g :: b -> c~. Die Argumente stehen in der Reihenfolge ~f~, ~g~, ~x~, am Ende kommt ~c~ heraus.', '~x~ is an ~a~. ~f~ turns it into something new, a ~b~: ~f :: a -> b~. ~g~ takes this ~b~ and makes a ~c~: ~g :: b -> c~. The arguments come in the order ~f~, ~g~, ~x~; in the end ~c~ comes out.')],
  '\\x y -> x == y': [M('Die Funktion fragt: Sind die beiden Dinge gleich?', 'The function asks: are the two things equal?'), '(\\x y -> x == y) 3 3  =  True', [['(==)', 'Eq a => a -> a -> Bool']],
    M('Vergleichen kann man nur Dinge derselben Art, also sind beide ein ~a~. Nicht alles lässt sich vergleichen, darum die Bedingung ~Eq a =>~. Die Antwort ist Wahr oder Falsch: ~Bool~.', 'You can only compare things of the same kind, so both are an ~a~. Not everything can be compared, hence the condition ~Eq a =>~. The answer is true or false: ~Bool~.')],
  '\\x -> if x then 1 else 0': [M('Ist ~x~ wahr, kommt 1 heraus, sonst 0.', 'If ~x~ is true, 1 comes out, otherwise 0.'), '(\\x -> if x then 1 else 0) True  =  1', [['1', 'Num a => a']],
    M('Hinter ~if~ steht immer Wahr oder Falsch, also ist ~x~ ein ~Bool~. Heraus kommt eine Zahl. Welche Art von Zahl, ist offen. Deshalb schreibt man ~a~ mit der Bedingung ~Num a =>~.', 'After ~if~ there is always true or false, so ~x~ is a ~Bool~. A number comes out. Which kind of number is open. So we write ~a~ with the condition ~Num a =>~.')],
  'map (\\x -> (x, x))': [M('Jedes Element der Liste wird verdoppelt und als Paar verpackt.', 'Every element of the list is doubled up and wrapped as a pair.'), 'map (\\x -> (x, x)) [1, 2]  =  [(1, 1), (2, 2)]', [['map', '(a -> b) -> [a] -> [b]'], ['\\x -> (x, x)', 'a -> (a, a)']],
    M('Aus jedem ~a~ wird ein Paar ~(a, a)~. Hinein geht eine Liste von ~a~, heraus eine Liste von solchen Paaren.', 'Each ~a~ becomes a pair ~(a, a)~. A list of ~a~ goes in, a list of such pairs comes out.')],
  '\\xs -> map show xs': [M('~show~ macht aus einem Wert einen Text. ~map~ macht das mit jedem Element.', '~show~ turns a value into text. ~map~ does this to every element.'), '(\\xs -> map show xs) [1, 2]  =  ["1", "2"]', [['map', '(a -> b) -> [a] -> [b]'], ['show', 'Show a => a -> String']],
    M('Hinein geht eine Liste ~[a]~, heraus eine Liste von Texten: ~[String]~. Aber nicht alles lässt sich als Text zeigen, darum die Bedingung ~Show a =>~.', 'A list ~[a]~ goes in, a list of texts comes out: ~[String]~. But not everything can be shown as text, hence the condition ~Show a =>~.')],
  '\\x y -> x < y || x == y': [M('Die Funktion fragt: Ist ~x~ kleiner oder gleich ~y~? ~||~ heißt „oder“.', 'The function asks: is ~x~ less than or equal to ~y~? ~||~ means “or”.'), '(\\x y -> x < y || x == y) 2 3  =  True', [['(<)', 'Ord a => a -> a -> Bool'], ['(==)', 'Eq a => a -> a -> Bool']],
    M('Beide müssen dieselbe Art sein, also ~a~ und ~a~. ~<~ verlangt ~Ord a~ (man kann ordnen). ~==~ verlangt ~Eq a~ (man kann vergleichen). Was man ordnen kann, kann man immer auch vergleichen. ~Ord a~ allein reicht also.', 'Both must be the same kind, so ~a~ and ~a~. ~<~ requires ~Ord a~ (it can be ordered). ~==~ requires ~Eq a~ (it can be compared). Whatever can be ordered can always be compared too. So ~Ord a~ alone is enough.')],
  '\\f -> f 1': [M('Die Funktion bekommt eine andere Funktion ~f~ und füttert sie mit der Zahl 1.', 'The function gets another function ~f~ and feeds it the number 1.'), '(\\f -> f 1) (+4)  =  5', [['1', 'Num a => a']],
    M('In ~f~ geht eine Zahl hinein: ein ~a~ mit der Bedingung ~Num a =>~. Was ~f~ daraus macht, wissen wir nicht, nenn es ~b~. Also ~f :: a -> b~. Und genau dieses ~b~ kommt am Ende heraus.', 'A number goes into ~f~: an ~a~ with the condition ~Num a =>~. We do not know what ~f~ makes of it; call it ~b~. So ~f :: a -> b~. And exactly this ~b~ comes out at the end.')],
  '\\p -> filter (not . p)': [M('~p~ ist eine Ja-Nein-Frage. ~not . p~ dreht die Antwort um. Übrig bleiben also die Elemente, bei denen ~p~ Nein sagt.', '~p~ is a yes-no question. ~not . p~ flips the answer. So what is left are the elements for which ~p~ says no.'), '(\\p -> filter (not . p)) even [1, 2, 3]  =  [1, 3]', [['filter', '(a -> Bool) -> [a] -> [a]'], ['not', 'Bool -> Bool']],
    M('~p~ bekommt ein Element und sagt Ja oder Nein: ~a -> Bool~. Danach fehlt ~filter~ noch die Liste ~[a]~, und heraus kommt wieder eine Liste ~[a]~.', '~p~ gets an element and says yes or no: ~a -> Bool~. After that, ~filter~ still needs the list ~[a]~, and a list ~[a]~ comes out again.')],
  'zip [True]': [M('~zip~ macht aus zwei Listen eine Liste von Paaren, wie ein Reißverschluss. Die erste Liste ist hier schon da: ~[True]~.', '~zip~ turns two lists into a list of pairs, like a zip fastener. Here the first list is already given: ~[True]~.'), "zip [True] \"ab\"  =  [(True, 'a')]", [['zip', '[a] -> [b] -> [(a, b)]'], ['[True]', '[Bool]']],
    M('Die erste Liste enthält ~Bool~, also ist ~a~ gleich ~Bool~. Es fehlt nur noch die zweite Liste ~[b]~, die alles enthalten darf. Heraus kommen Paare ~(Bool, b)~.', 'The first list contains ~Bool~, so ~a~ is ~Bool~. Only the second list ~[b]~ is missing, and it may contain anything. Pairs ~(Bool, b)~ come out.')],
  '\\x -> [x, x + 1]': [M('Aus einer Zahl wird eine Liste mit zwei Zahlen: die Zahl selbst und die nächste.', 'A number becomes a list of two numbers: the number itself and the next one.'), '(\\x -> [x, x + 1]) 5  =  [5, 6]', [['(+)', 'Num a => a -> a -> a']],
    M('Mit ~x~ wird gerechnet (~+ 1~), also muss ~x~ eine Zahl sein: ~Num a =>~. Heraus kommt eine Liste von Zahlen derselben Art: ~[a]~.', 'We calculate with ~x~ (~+ 1~), so ~x~ must be a number: ~Num a =>~. A list of numbers of the same kind comes out: ~[a]~.')],
  '(++ "!")': [M('~++~ klebt zwei Listen zusammen. Hier wird hinten ein Ausrufezeichen angeklebt.', '~++~ glues two lists together. Here an exclamation mark is glued to the end.'), '(++ "!") "Hallo"  =  "Hallo!"', [['(++)', '[a] -> [a] -> [a]'], ['"!"', 'String']],
    M('Ein ~String~ ist eine Liste von Zeichen: ~[Char]~. Beide Seiten von ~++~ müssen dieselbe Art von Liste sein. Das andere Stück ist also auch ein ~String~, und das Ergebnis ebenfalls.', 'A ~String~ is a list of characters: ~[Char]~. Both sides of ~++~ must be the same kind of list. So the other piece is a ~String~ too, and so is the result.')],
  '\\f xs -> map f (map f xs)': [M('~f~ wird auf jedes Element angewendet, und danach gleich noch einmal auf jedes Ergebnis.', '~f~ is applied to every element, and then straight away once more to every result.'), '(\\f xs -> map f (map f xs)) (+1) [1, 2]  =  [3, 4]', [['map', '(a -> b) -> [a] -> [b]']],
    M('Was aus ~f~ herauskommt, geht ein zweites Mal in ~f~ hinein. Hinein und heraus müssen also dieselbe Art sein: ~f :: a -> a~. Dann ist ~xs~ eine Liste ~[a]~, und das Ergebnis auch.', 'What comes out of ~f~ goes into ~f~ a second time. So in and out must be the same kind: ~f :: a -> a~. Then ~xs~ is a list ~[a]~, and so is the result.')]
};
function dxHtype(X) {
  const { e, t } = X, D = DXH[e], S = [];
  S.push(dxS('Was ist ein Typ?', 'What is a type?', () => dxP('Ein Typ sagt, was hineingeht und was herauskommt. ~a -> b~ heißt: „Gib mir ein ~a~, dann bekommst du ein ~b~.“ Das Letzte in der Kette ist immer das Ergebnis.', 'A type says what goes in and what comes out. ~a -> b~ means: “Give me an ~a~ and you get a ~b~.” The last thing in the chain is always the result.') +
    dxP('Kleine Buchstaben wie ~a~ und ~b~ heißen „egal was“. Steht zweimal derselbe Buchstabe da, muss es beide Male dieselbe Art sein. ~[a]~ ist eine Liste, ~(a, b)~ ein Paar.', 'Small letters such as ~a~ and ~b~ mean “anything”. If the same letter appears twice, it must be the same kind both times. ~[a]~ is a list, ~(a, b)~ a pair.')));
  S.push(dxS('Was macht der Ausdruck?', 'What does the expression do?', () => `<p>${dxI(D[0])}</p>` + dxP('Ein Beispiel:', 'An example:') + dxCode(D[1]) + (e.includes('\\') ? dxP('Der Strich ~\\~ heißt „Funktion“: Vor dem Pfeil stehen die Argumente, dahinter steht, was herauskommt.', 'The backslash ~\\~ means “function”: before the arrow are the arguments, after it is what comes out.') : '')));
  S.push(dxS('Die Bausteine und die Bedingungen', 'The parts and the conditions', () => (D[2].length ? dxP('Das sind die Typen der Teile, die hier vorkommen:', 'These are the types of the parts used here:') + `<div class="dx-f">${D[2].map(([a, b]) => `<span>${esc(a)} :: ${esc(b)}</span>`).join('')}</div>` : dxP('Hier kommt keine fertige Funktion vor. Überlege nur: Was geht hinein, was kommt heraus, und was muss dieselbe Art sein?', 'No ready-made function is used here. Just ask: what goes in, what comes out, and what has to be the same kind?')) +
    dxP('Manchmal darf ~a~ nicht ganz egal sein. Dann steht vorne eine Bedingung:', 'Sometimes ~a~ may not be just anything. Then there is a condition in front:') +
    dxTab([M('Bedingung', 'condition'), M('wann?', 'when?')], [['~Num a =>~', tx(M('man rechnet damit, oder es steht eine Zahl da', 'you calculate with it, or there is a number'))], ['~Integral a =>~', tx(M('es muss eine ganze Zahl sein', 'it must be a whole number'))], ['~Eq a =>~', tx(M('man prüft mit ~==~', 'you test with ~==~'))], ['~Ord a =>~', tx(M('man vergleicht mit ~<~ oder ~>~', 'you compare with ~<~ or ~>~'))], ['~Show a =>~', tx(M('man macht mit ~show~ einen Text daraus', 'you turn it into text with ~show~'))]])));
  S.push(dxS('Jetzt zusammensetzen', 'Now put it together', () => `<p>${dxI(D[3])}</p>`, true));
  S.push(dxS('Die Antwort', 'The answer', () => dxRes(`${e} :: ${t}`) + dxP('Die Buchstaben darfst du anders nennen. Wichtig ist nur, wo gleiche und wo verschiedene stehen.', 'You may use other letters. All that matters is where they are the same and where they differ.'), true));
  return S;
}

/* 5 · unification: the same order as uUnify, but every comparison is written down */
function dxUnifyLog(t1, t2) {
  const s = {}, parts = []; let fail = null;
  const go = (a, b, L) => {
    if (fail) return;
    const x = uWalk(a, s), y = uWalk(b, s), A = uFmt(a), B = uFmt(b), pre = [];
    if (a.v && !(x.v && x.v === a.v)) pre.push([a.v, uFmt(x)]); if (b.v && !(y.v && y.v === b.v) && b.v !== a.v) pre.push([b.v, uFmt(y)]);
    const row = { a: A, b: B, pre, ax: uFmt(x), bx: uFmt(y) }; L.push(row);
    if (x.v && y.v && x.v === y.v) { row.k = 'same'; return; }
    if (x.v || y.v) { const [v, t] = x.v ? [x, y] : [y, x]; row.v = v.v; row.t = uFmt(t); row.full = uFmt(uRes(t, s)); if (uOcc(v.v, t, s)) { row.k = 'occurs'; fail = row; return; } row.k = t.v ? 'link' : 'bind'; s[v.v] = t; return; }
    if (x.f !== y.f || x.a.length !== y.a.length) { row.k = 'clash'; fail = row; return; }
    row.k = x.a.length ? 'open' : 'const'; row.f = x.f; row.n = x.a.length;
    x.a.forEach((p, i) => go(p, y.a[i], L));
  };
  const root = t1.f === t2.f && t1.a.length === t2.a.length;
  if (root) t1.a.forEach((p, i) => { if (!fail) { const L = []; parts.push(L); go(p, t2.a[i], L); } }); else fail = { k: 'clash', ax: uFmt(t1), bx: uFmt(t2) };
  return { s, parts, fail, root };
}
function dxUnify(X) {
  const { t1, t2 } = X, G = dxUnifyLog(t1, t2), S = [], A = uFmt(t1), B = uFmt(t2);
  S.push(dxS('Worum geht es?', 'What is this about?', () => dxP('Große Buchstaben wie ~X~, ~Y~ und ~Z~ sind leere Kästchen. Kleine Namen wie ~a~ oder ~f~ sind fest gedruckt.', 'Capital letters such as ~X~, ~Y~ and ~Z~ are empty boxes. Small names such as ~a~ or ~f~ are printed and fixed.') +
    dxP('Die Frage: Kannst du die Kästchen so füllen, dass links und rechts genau dasselbe steht? Dasselbe Kästchen bekommt überall denselben Inhalt.', 'The question: can you fill the boxes so that exactly the same text stands on the left and on the right? The same box gets the same content everywhere.')));
  S.push(dxS('Die vier Regeln', 'The four rules', () => dxP('1. Gleicher Name, gleich viele Teile: gut. Vergleiche die Teile der Reihe nach.', '1. Same name, same number of parts: good. Compare the parts one by one.') +
    dxP('2. Ein leeres Kästchen trifft auf etwas: Leg es hinein. Ab jetzt ist das Kästchen voll.', '2. An empty box meets something: put it in. From now on the box is full.') +
    dxP('3. Zwei verschiedene feste Namen, zum Beispiel ~a~ und ~b~: Das geht nie.', '3. Two different fixed names, for example ~a~ and ~b~: that never works.') +
    dxP('4. Ein Kästchen soll etwas enthalten, in dem es selbst steckt, zum Beispiel ~X = g(X)~: Das geht auch nicht. Eine Schachtel passt nicht in sich selbst. Das nennt man Occurs-Check.', '4. A box would have to contain something that contains the box itself, for example ~X = g(X)~: that does not work either. A box does not fit inside itself. This is called the occurs check.')));
  if (G.root) S.push(dxS('Von außen anfangen', 'Start from the outside', () => dxP(`Beide heißen ~${t1.f}~ und haben ${t1.a.length} Teile. Das passt. Jetzt vergleichst du Teil für Teil:`, `Both are called ~${t1.f}~ and have ${t1.a.length} parts. That fits. Now compare part by part:`) +
    dxTab([M('Teil', 'part'), M('links', 'left'), M('rechts', 'right')], t1.a.map((p, i) => [i + 1, `~${uFmt(p)}~`, `~${uFmt(t2.a[i])}~`]))));
  const line = r => {
    const pre = r.pre && r.pre.length ? r.pre.map(([v, c]) => dxI(M(`In ~${v}~ liegt schon ~${c}~. `, `~${v}~ already contains ~${c}~. `))).join('') : '';
    const T = { same: M('Das ist schon dasselbe. Nichts zu tun.', 'That is already the same. Nothing to do.'),
      const: M(`Beide Male ~${r.f}~. Passt.`, `~${r.f}~ both times. Fits.`),
      open: M(`Beide heißen ~${r.f}~ und haben ${r.n} ${r.n === 1 ? 'Teil' : 'Teile'}. Also schauen wir hinein.`, `Both are called ~${r.f}~ and have ${r.n} ${r.n === 1 ? 'part' : 'parts'}. So we look inside.`),
      bind: M(`~${r.v}~ ist leer. Leg ~${r.t}~ hinein: ~${r.v} = ${r.t}~`, `~${r.v}~ is empty. Put ~${r.t}~ in: ~${r.v} = ${r.t}~`),
      link: M(`Beide Kästchen sind leer. Sie sollen einfach denselben Inhalt haben: ~${r.v} = ${r.t}~`, `Both boxes are empty. They should simply have the same content: ~${r.v} = ${r.t}~`),
      clash: M(`~${r.ax}~ und ~${r.bx}~ sind fest und verschieden. Regel 3: Das geht nie.`, `~${r.ax}~ and ~${r.bx}~ are fixed and different. Rule 3: that never works.`),
      occurs: M(`~${r.v}~ müsste ~${r.full}~ enthalten. Aber darin steckt ~${r.v}~ selbst. Regel 4: Das geht nicht.`, `~${r.v}~ would have to contain ~${r.full}~. But ~${r.v}~ itself is inside. Rule 4: that does not work.`) }[r.k];
    return `<p><code>${esc(r.a)}</code> ${dxI(M('gegen', 'against'))} <code>${esc(r.b)}</code>: ${pre}${dxI(T)} ${r.k === 'clash' || r.k === 'occurs' ? dxOk(false) : ''}</p>`;
  };
  G.parts.forEach((L, i) => S.push(dxS(`Teil ${i + 1} vergleichen`, `Compare part ${i + 1}`, () => L.map(line).join(''), true)));
  if (G.fail) S.push(dxS('Die Antwort', 'The answer', () => (G.root ? '' : line(Object.assign({ a: A, b: B }, G.fail))) + dxP('Eine einzige Stelle, die nicht passt, genügt. Dann hilft kein Füllen der Kästchen mehr.', 'A single place that does not fit is enough. Then no way of filling the boxes helps.') + dxRes(dt('not_unif')), true));
  else {
    const one = ['X', 'Y', 'Z'].filter(v => G.s[v]), mg = one.map(v => `${v} = ${uFmt(uRes({ v }, G.s))}`), chg = one.some(v => uFmt(G.s[v]) !== uFmt(uRes({ v }, G.s)));
    S.push(dxS('Die Antwort', 'The answer', () => (chg ? dxP('Manche Inhalte enthalten selbst noch ein gefülltes Kästchen. Setze dessen Inhalt auch dort ein. Dann steht da:', 'Some contents still contain a filled box themselves. Put its content in there too. Then we have:') : dxP('Alles passt. In den Kästchen liegt:', 'Everything fits. The boxes contain:')) + dxRes(mg.join(', ')), true));
    S.push(dxS('Probe', 'Check', () => dxP('Setze die Inhalte links und rechts ein. Es muss zweimal dasselbe herauskommen:', 'Put the contents in on the left and on the right. The same must come out twice:') + `<div class="dx-f"><span class="l">${dxI(M('links', 'left'))}</span><span>${esc(uFmt(uRes(t1, G.s)))}</span><span class="l">${dxI(M('rechts', 'right'))}</span><span>${esc(uFmt(uRes(t2, G.s)))}</span></div>`, true));
  }
  return S;
}

/* 6 · a Java method on a tree */
function dxTreeVals(t, v) {
  const base = v === 'height' ? -1 : 0, rows = [], val = new Map();
  const go = n => { if (!n) return base; const a = go(n.l), b = go(n.r), leaf = !n.l && !n.r, one = !n.l !== !n.r;
    const r = v === 'sum' ? n.k + a + b : v === 'leaves' ? (leaf ? 1 : a + b) : v === 'height' ? 1 + Math.max(a, b) : (one ? 1 : 0) + a + b;
    const how = v === 'sum' ? `${n.k} + ${a} + ${b} = ${r}` : v === 'leaves' ? (leaf ? tx(M('Blatt: 1', 'leaf: 1')) : `${a} + ${b} = ${r}`) : v === 'height' ? `1 + max(${dxNum(a)}, ${dxNum(b)}) = ${r}` : `${one ? 1 : 0} + ${a} + ${b} = ${r}`;
    val.set(n, r); rows.push([n, a, b, how]); return r; };
  return { res: go(t), rows, val, base };
}
function dxJtree(X) {
  const { t, v, ans, call } = X, S = [];
  S.push(dxS('Wie liest man den Baum?', 'How do you read the tree?', () => dxP(`Der Kreis ganz oben ist die Wurzel, hier die ${t.k}. Unter jedem Kreis hängen höchstens zwei Kinder: eines links, eines rechts.`, `The circle at the very top is the root, here ${t.k}. Below each circle hang at most two children: one on the left, one on the right.`) +
    dxP('Wo kein Kind hängt, steht in Java ~null~. Das heißt: hier ist nichts. Ein Kreis ganz ohne Kinder heißt Blatt.', 'Where there is no child, Java has ~null~. That means: nothing here. A circle with no children at all is called a leaf.')));
  if (v === 'path') {
    S.push(dxS('Was macht die Methode?', 'What does the method do?', () => dxP('Sie läuft einen einzigen Weg von oben nach unten, wie eine Kugel, die durch den Baum rollt. An jedem Kreis zählt sie die Zahl zu ~s~ dazu.', 'It follows a single path from top to bottom, like a ball rolling through the tree. At every circle it adds the number to ~s~.') +
      dxP('Wohin rollt die Kugel? ~c.wert % 2 == 0~ heißt „die Zahl ist gerade“. Gerade: nach links. Ungerade: nach rechts. Ist dort nichts mehr, ist Schluss.', 'Where does the ball roll? ~c.wert % 2 == 0~ means “the number is even”. Even: to the left. Odd: to the right. If there is nothing there, it stops.')));
    const W = []; let c = t, s = 0; while (c) { const ev = c.k % 2 === 0, nx = ev ? c.l : c.r, o = s; s += c.k; W.push([c, ev, nx, `${o} + ${c.k} = ${s}`]); c = nx; }
    S.push(dxS('Der Kugel folgen', 'Follow the ball', () => { const on = new Set(W.map(w => w[0].k)); return tSVG(t, { cls: n => on.has(n.k) ? 'new' : '' }) + dxTab([M('Kreis', 'circle'), M('gerade?', 'even?'), M('weiter nach', 'go on to'), 's'], W.map(w => [w[0].k, tx(w[1] ? M('ja', 'yes') : M('nein', 'no')), tx(w[1] ? M('links', 'left') : M('rechts', 'right')) + ': ' + (w[2] ? w[2].k : tx(M('nichts, Schluss', 'nothing, stop'))), w[3]])); }, true));
    S.push(dxS('Das Ergebnis', 'The result', () => dxP('Nur die Zahlen auf dem Weg zählen, alle anderen Kreise besucht die Methode nie.', 'Only the numbers on the path count; the method never visits the other circles.') + dxRes(`${call} = ${ans}`), true));
    return S;
  }
  S.push(dxS('Jeder Kreis fragt seine Kinder', 'Every circle asks its children', () => dxP('Die Methode ruft sich selbst auf. Stell dir vor, jeder Kreis ist eine Person. Sie fragt zuerst das linke Kind, dann das rechte, und wartet auf beide Antworten. Dann rechnet sie ihre eigene Antwort aus und gibt sie nach oben weiter.', 'The method calls itself. Imagine every circle is a person. They first ask the left child, then the right child, and wait for both answers. Then they work out their own answer and pass it up.') +
    dxP(v === 'height' ? 'Wo kein Kind ist (~null~), kommt sofort die Antwort −1.' : 'Wo kein Kind ist (~null~), kommt sofort die Antwort 0.', v === 'height' ? 'Where there is no child (~null~), the answer −1 comes at once.' : 'Where there is no child (~null~), the answer 0 comes at once.')));
  const what = { sum: [M('Was rechnet ein Kreis aus?', 'What does a circle work out?'), M('Meine eigene Zahl, plus die Antwort von links, plus die Antwort von rechts. Am Ende sind alle Zahlen im Baum zusammengezählt.', 'My own number, plus the answer from the left, plus the answer from the right. In the end all the numbers in the tree are added up.')],
    leaves: [M('Was rechnet ein Kreis aus?', 'What does a circle work out?'), M('Habe ich keine Kinder, bin ich ein Blatt und antworte 1. Sonst zähle ich nur die beiden Antworten meiner Kinder zusammen, mich selbst nicht. Die Methode zählt also die Blätter. Die Zahlen in den Kreisen sind egal.', 'If I have no children, I am a leaf and answer 1. Otherwise I only add up my children’s two answers, not counting myself. So the method counts the leaves. The numbers in the circles do not matter.')],
    height: [M('Was rechnet ein Kreis aus?', 'What does a circle work out?'), M('~Math.max~ nimmt die größere der beiden Antworten. Dazu kommt 1. Ein Blatt antwortet also ~1 + (−1) = 0~. Die Methode zählt die Striche auf dem längsten Weg nach unten. Die Zahlen in den Kreisen sind egal.', '~Math.max~ takes the larger of the two answers. Then 1 is added. So a leaf answers ~1 + (−1) = 0~. The method counts the lines on the longest path down. The numbers in the circles do not matter.')],
    one: [M('Was rechnet ein Kreis aus?', 'What does a circle work out?'), M('~(n.links == null) != (n.rechts == null)~ fragt: Fehlt genau eines der beiden Kinder? Wenn ja, ist ~c = 1~, sonst bleibt ~c = 0~. Dazu kommen die Antworten der Kinder. Die Methode zählt also die Kreise mit genau einem Kind. Die Zahlen in den Kreisen sind egal.', '~(n.links == null) != (n.rechts == null)~ asks: is exactly one of the two children missing? If so, ~c = 1~, otherwise ~c~ stays 0. Then the children’s answers are added. So the method counts the circles with exactly one child. The numbers in the circles do not matter.')] }[v];
  S.push({ t: what[0], h: () => `<p>${dxI(what[1])}</p>`, sol: false });
  const V = dxTreeVals(t, v);
  S.push(dxS('Von unten nach oben rechnen', 'Work from the bottom up', () => dxP('Fang bei den Blättern an, denn sie müssen auf niemanden warten. Neben jedem Kreis steht seine Antwort:', 'Start with the leaves, because they do not have to wait for anyone. Next to each circle is its answer:') + tSVG(t, { lab: n => String(V.val.get(n)), cls: () => '' }) +
    dxTab([M('Kreis', 'circle'), M('seine Antwort', 'its answer')], V.rows.map(([n, a, b, how]) => [n.k, how])), true));
  S.push(dxS('Das Ergebnis', 'The result', () => dxP(`Die Antwort der Wurzel (${t.k}) ist das Ergebnis der ganzen Methode:`, `The answer of the root (${t.k}) is the result of the whole method:`) + dxRes(`${call} = ${dxNum(ans)}`), true));
  return S;
}

/* 7 · class hierarchy: sentence → building block */
const DXK = {
  abs: [M('Der Satz zählt alle Arten auf: „Jedes … ist ein A, ein B oder ein C.“ Es gibt nichts anderes.', 'The sentence lists all the kinds: “Every … is an A, a B or a C.” There is nothing else.'), M('Im Laden liegt nie einfach „Obst“. Es liegt dort ein Apfel oder eine Birne. ~Obst~ ist nur der gemeinsame Name, also ~abstract~. ~Apfel~ und ~Birne~ bekommen einen Pfeil zu ~Obst~.', 'In a shop you never find just “fruit”. You find an apple or a pear. ~Obst~ (fruit) is only the common name, so ~abstract~. ~Apfel~ and ~Birne~ get an arrow to ~Obst~.'), 'abstract class Obst { }\nclass Apfel extends Obst { }\nclass Birne extends Obst { }'],
  sub: [M('Der Satz sagt: Das eine ist eine besondere Form des anderen.', 'The sentence says: one thing is a special form of the other.'), M('Mach die Ist-ein-Probe: „Ein Rennrad ist ein Fahrrad.“ Klingt richtig, also ist ~Rennrad~ eine Unterklasse. Ein Pfeil geht von ~Rennrad~ zu ~Fahrrad~.', 'Do the is-a test: “A racing bike is a bicycle.” That sounds right, so ~Rennrad~ is a subclass. An arrow goes from ~Rennrad~ to ~Fahrrad~.'), 'class Rennrad extends Fahrrad { }'],
  conc: [M('Der Satz sagt: Es gibt auch welche, die keine der besonderen Formen sind.', 'The sentence says: there are also some that are none of the special forms.'), M('Es gibt Rennräder, aber auch ganz normale Fahrräder. Man muss also ~new Fahrrad()~ schreiben dürfen. Das verbietet ~abstract~, darum bleibt ~Fahrrad~ eine normale Klasse.', 'There are racing bikes, but also perfectly ordinary bicycles. So you must be allowed to write ~new Fahrrad()~. ~abstract~ forbids that, so ~Fahrrad~ stays an ordinary class.'), 'class Fahrrad { }            // new Fahrrad() ✓\nclass Rennrad extends Fahrrad { }'],
  iface: [M('Der Satz nennt etwas, das mehrere können, und dazu die Methoden.', 'The sentence names something that several classes can do, together with the methods.'), M('Eine Ente und ein Boot können schwimmen, sind sonst aber ganz verschieden. Schwimmen ist eine gemeinsame Fähigkeit. Dafür gibt es das Interface: eine Liste von Methoden, die jede dieser Klassen haben muss.', 'A duck and a boat can both swim, but otherwise they are completely different. Swimming is a shared ability. That is what an interface is for: a list of methods that each of these classes must have.'), 'interface Schwimmfaehig { void schwimmen(); }\nclass Boot implements Schwimmfaehig { … }'],
  attr: [M('Der Satz sagt, was man sich zu einem Ding merkt: eine Zahl, einen Text oder Ja/Nein.', 'The sentence says what we remember about a thing: a number, a text or yes/no.'), M('Zu einem Fahrrad merkst du dir die Farbe und die Zahl der Gänge. Das sind einfache Werte, also Attribute in der Klasse. Dafür braucht man keine neue Klasse und keinen Pfeil.', 'For a bicycle you remember the colour and the number of gears. These are simple values, so attributes inside the class. No new class and no arrow are needed.'), 'class Fahrrad {\n  private String farbe;\n  private int gaenge;\n}'],
  arr: [M('Der Satz sagt: Ein Ding hat viele andere Dinge, und niemand weiß vorher, wie viele.', 'The sentence says: one thing has many other things, and nobody knows in advance how many.'), M('In einer Garage stehen beliebig viele Fahrräder. Eine Garage hat Fahrräder, sie ist kein Fahrrad. Also keine Vererbung, sondern ein Array als Attribut. Ein Benutzt-Pfeil geht von ~Garage~ zu ~Fahrrad~.', 'A garage holds any number of bicycles. A garage has bicycles; it is not a bicycle. So no inheritance, but an array as an attribute. A uses arrow goes from ~Garage~ to ~Fahrrad~.'), 'class Garage {\n  private Fahrrad[] raeder;\n}']
};
function dxKhs(X) {
  const { tag } = X, D = DXK[tag];
  return [
    dxS('Worum geht es?', 'What is this about?', () => dxP('Ein Klassendiagramm ist ein Bauplan aus Kästen und Pfeilen. Jeder Satz im Aufgabentext sagt dir, was du zeichnen sollst.', 'A class diagram is a building plan made of boxes and arrows. Every sentence in the task tells you what to draw.') + dxP('Du musst noch nichts zeichnen. Du sollst nur erkennen, welche Art von Satz das ist.', 'You do not have to draw anything yet. You only need to recognise what kind of sentence this is.')),
    dxS('Vier einfache Fragen', 'Four simple questions', () => dxP('1. Nennt der Satz nur Werte, also Zahlen, Texte, Ja/Nein? Das sind Attribute.', '1. Does the sentence only name values, i.e. numbers, texts, yes/no? Those are attributes.') + dxP('2. Hat ein Ding viele andere Dinge? Das ist ein Array mit Benutzt-Pfeil.', '2. Does one thing have many other things? That is an array with a uses arrow.') + dxP('3. Können mehrere Klassen dasselbe, mit Methoden? Das ist ein Interface.', '3. Can several classes do the same thing, with methods? That is an interface.') +
      dxP('4. Geht es um Arten („ist ein“)? Dann schau genau hin: Werden alle Arten aufgezählt (Oberklasse abstract), kommt eine besondere Art dazu (Unterklasse), oder gibt es auch ganz normale ohne besondere Art (Oberklasse nicht abstract)?', '4. Is it about kinds (“is a”)? Then look closely: are all kinds listed (superclass abstract), is a special kind added (subclass), or are there also ordinary ones of no special kind (superclass not abstract)?')),
    dxS('Was sagt unser Satz?', 'What does our sentence say?', () => `<blockquote class="dl-khq">${esc(tx(X.q))}</blockquote><p>${dxI(D[0])}</p>`, true),
    dxS('Dasselbe im Alltag', 'The same in everyday life', () => `<p>${dxI(D[1])}</p>` + dxCode(D[2]), true),
    dxS('Die Antwort', 'The answer', () => dxRes(kt('tag_' + tag)), true)
  ];
}

/* 8 · class hierarchy: the Java header of a box */
function dxKhh(X) {
  const { sc, n, right } = X, it = khItem(sc, n), cp = it.up.filter(p => !khIsIf(sc, p)), ip = it.up.filter(p => khIsIf(sc, p)), kids = khKids(sc, n), S = [];
  S.push(dxS('Was zeigt das Bild?', 'What does the picture show?', () => dxP(`Jeder Kasten ist eine Klasse oder ein Interface. Der markierte Kasten heißt ~${n}~.`, `Every box is a class or an interface. The marked box is called ~${n}~.`) +
    dxP('Wichtig sind nur die Pfeile, die von diesem Kasten weggehen. Pfeile, die bei ihm ankommen, gehören zu den anderen Kästen und kommen nicht in seinen Kopf.', 'Only the arrows leaving this box matter. Arrows arriving at it belong to the other boxes and do not go into its header.')));
  S.push(dxS('Drei Fragen für den Kopf', 'Three questions for the header', () => dxTab([M('Frage', 'question'), M('in Java', 'in Java')], [
    [tx(M('1. Was steht über dem Namen?', '1. What is written above the name?')), tx(M('«interface»: ~interface~, «abstract»: ~abstract class~, nichts: ~class~', '«interface»: ~interface~, «abstract»: ~abstract class~, nothing: ~class~'))],
    [tx(M('2. Geht ein Pfeil zu einer Klasse?', '2. Is there an arrow to a class?')), tx(M('~extends~ und ihr Name, höchstens einer', '~extends~ and its name, at most one'))],
    [tx(M('3. Gehen Pfeile zu Interfaces?', '3. Are there arrows to interfaces?')), tx(M('~implements~ und die Namen, mit Komma', '~implements~ and the names, with commas'))]]) +
    dxP('Merke: Von einer Klasse erbst du (~extends~). Ein Interface ist ein Versprechen, das du einhältst (~implements~).', 'Remember: you inherit from a class (~extends~). An interface is a promise that you keep (~implements~).')));
  const kw = it.k === 'interface' ? 'interface' : it.k === 'abstract' ? 'abstract class' : 'class';
  S.push(dxS('Die Fragen beantworten', 'Answer the questions', () =>
    `<p>1. ${dxI(it.k === 'interface' ? M('Über dem Namen steht «interface».', 'Above the name it says «interface».') : it.k === 'abstract' ? M('Über dem Namen steht «abstract». Von dieser Klasse gibt es keine eigenen Objekte.', 'Above the name it says «abstract». There are no objects of this class itself.') : M('Über dem Namen steht nichts Besonderes: eine normale Klasse.', 'There is nothing special above the name: an ordinary class.'))} → <code>${esc(kw)} ${esc(n)}</code></p>` +
    `<p>2. ${dxI(cp.length ? M(`Ein Pfeil geht zur Klasse ~${cp[0]}~.`, `An arrow goes to the class ~${cp[0]}~.`) : M('Kein Pfeil geht zu einer Klasse. Also kein ~extends~.', 'No arrow goes to a class. So no ~extends~.'))}${cp.length ? ` → <code>extends ${esc(cp[0])}</code>` : ''}</p>` +
    `<p>3. ${dxI(ip.length ? M(`${ip.length > 1 ? 'Pfeile gehen zu den Interfaces' : 'Ein Pfeil geht zum Interface'} ${dxAnd(ip.map(x => `~${x}~`))}.`, `${ip.length > 1 ? 'Arrows go to the interfaces' : 'An arrow goes to the interface'} ${dxAnd(ip.map(x => `~${x}~`))}.`) : M('Kein Pfeil geht zu einem Interface. Also kein ~implements~.', 'No arrow goes to an interface. So no ~implements~.'))}${ip.length ? ` → <code>implements ${esc(ip.join(', '))}</code>` : ''}</p>` +
    (kids.length ? dxP(`Die Pfeile von ${dxAnd(kids.map(x => `~${x}~`))} kommen bei ~${n}~ an. Sie gehören nicht in diesen Kopf.`, `The arrows from ${dxAnd(kids.map(x => `~${x}~`))} arrive at ~${n}~. They do not belong in this header.`) : ''), true));
  S.push(dxS('Alles hintereinander schreiben', 'Write it all in a row', () => dxP('Immer in dieser Reihenfolge: ~public~, Art, Name, ~extends~, ~implements~. Was es nicht gibt, lässt du weg.', 'Always in this order: ~public~, kind, name, ~extends~, ~implements~. Leave out whatever does not exist.') + dxRes(right), true));
  return S;
}

/* ---------- panel ---------- */
const DXGEN = { hwp: dxHwp, hinv: dxHinv, java: dxJava, htype: dxHtype, unify: dxUnify, jtree: dxJtree, khs: dxKhs, khh: dxKhh };
const dxSolved = () => !!(DC.shown || (DC.fb && DC.fb.ok));
function dxSteps(G) { return G._dx || (G._dx = DXGEN[G.topic](G.xp)); }
function dxBtn() { return `<button type="button" class="btn dx-btn" data-dact="dx-toggle" aria-expanded="${!!DC.dx}" aria-controls="dx-panel">${esc(dxt(DC.dx ? 'close' : 'open'))}</button>`; }
function dxPanel(G) {
  if (!DC.dx) return '<div id="dx-panel" hidden></div>';
  const A = dxSteps(G), n = Math.min(DC.dx, A.length), done = n >= A.length, gate = !done && A[n].sol && !dxSolved(), first = !dSession().res[dSession().idx];
  return `<section class="dx" id="dx-panel" aria-label="${esc(dxt('head'))}">
    <div class="dx-h"><b>${esc(dxt('head'))}</b><span class="small muted">${esc(dxt('of', { i: n, n: A.length }))}</span></div>
    <ol class="dx-list">${A.slice(0, n).map((s, i) => `<li class="dx-s" tabindex="-1"><span class="dx-n" aria-hidden="true">${i + 1}</span><div class="dx-b"><h3>${esc(tx(s.t))}</h3>${s.h()}</div></li>`).join('')}</ol>
    <div class="dx-foot">${gate ? `<p>${esc(dxt(first ? 'warn' : 'warn2'))}</p>` : ''}${done ? `<p>${esc(dxt('end'))}</p>` : `<button type="button" class="btn${gate ? '' : ' primary'}" data-dact="dx-next">${esc(dxt(gate ? 'tosol' : 'next'))}</button>`}${!done && dxSolved() ? `<button type="button" class="btn ghost" data-dact="dx-all">${esc(dxt('all'))}</button>` : ''}</div>
  </section>`;
}
function dxAct(a) {
  const S = dSession(); if (S.done) return;
  const it = S.items[S.idx], G = dItem(it), A = dxSteps(G), was = DC.dx || 0; let full = false;
  if (a === 'dx-toggle') { if (DC.dx) { DC.dxLast = DC.dx; DC.dx = 0; } else DC.dx = DC.dxLast || 1; }
  else if (a === 'dx-next') {
    if (!DC.dx || DC.dx >= A.length) return;
    if (A[DC.dx].sol && !dxSolved()) { // same bookkeeping as "Lösung zeigen"
      if (!S.res[S.idx]) { S.res[S.idx] = { ok: false }; dRecord(it, false); dSave(); try { stRecord(GEN_TOPIC[it.g], false, null); } catch (e) {} }
      DC.shown = true; DC.swap = false; full = true;
    }
    DC.dx++;
  } else if (a === 'dx-all') { if (dxSolved()) DC.dx = A.length; }
  if (full) renderDaily();
  else { const p = document.getElementById('dx-panel'), b = document.querySelector('#daily .dx-btn'); if (!p || !b) renderDaily(); else { p.outerHTML = dxPanel(G); b.outerHTML = dxBtn(); } }
  if (a === 'dx-toggle') dFocusAfter('.dx-btn'); else if (DC.dx >= A.length) dFocusAfter('.dx-s:last-child'); else dFocusAfter('[data-dact="dx-next"]');
  const li = document.querySelectorAll('#daily .dx-s'), to = DC.dx ? li[a === 'dx-all' ? Math.min(was, li.length - 1) : a === 'dx-toggle' ? 0 : li.length - 1] : null;
  if (to) to.scrollIntoView({ block: a === 'dx-toggle' && !DC.dxLast ? 'nearest' : 'start', behavior: reduceMotion() ? 'auto' : 'smooth' });
}
