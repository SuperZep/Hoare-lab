/* Lab engine – tick-box tasks and marking (shared by TI Lab and EIDI Lab) */
function quizGen(r, pool, k) { const neg = SITE.neg; const x = r.shuffle(pool).slice(0, k);
  return { quiz: neg, q: !neg ? L('Wahr oder falsch?', 'True or false?') : L('Wahr oder falsch? Eine falsche Antwort kostet so viel, wie eine richtige bringt. Lässt du sie offen, passiert nichts. Unter null geht es nicht.', 'True or false? A wrong answer costs as much as a right one gains. Leaving it open costs nothing. You cannot go below zero.'),
    f: x.map(s => S(esc(L(s[1], s[2])), s[0] ? 0 : 1, [L('wahr', 'true'), L('falsch', 'false')], { wide: 1, why: esc(L(s[3], s[4])) })), hint: L('Such bei jeder Aussage nach einem Gegenbeispiel.', 'Look for a counterexample to every statement.'), sol: x.map(s => `<b>${s[0] ? L('Wahr', 'True') : L('Falsch', 'False')}:</b> ${esc(L(s[1], s[2]))}<br>${esc(L(s[3], s[4]))}`) }; }

/* ---------- marking ---------- */
/* returns { st: 'ok'|'bad'|'none', msg } */
function check(f, v) {
  if (v === undefined || v === null || String(v).trim() === '') return { st: 'none' };
  const trap = x => { const t = (f.trap || []).find(t => typeof t[0] === 'number' && f.t === 'num' ? Math.abs(t[0] - x) <= Math.max(1e-9, Math.abs(t[0]) * .01) : t[0] === x); return t ? t[1] : ''; };
  if (f.chk) return f.chk(String(v));
  if (f.t === 'num') { const x = parseNum(v); if (x === null) return { st: 'bad', msg: L('Bitte eine Zahl eingeben.', 'Please enter a number.') }; const tol = Math.max(1e-9, Math.abs(f.a) * (f.tol || .005)); return Math.abs(x - f.a) <= tol ? { st: 'ok' } : { st: 'bad', msg: trap(x) }; }
  if (f.t === 'sel') return +v === f.a ? { st: 'ok' } : { st: 'bad', msg: trap(+v) || f.why || '' };
  if (f.t === 'bits') { const x = String(v).replace(/^0b/i, '').replace(/[\s_,.→]/g, ''); if (/[^01]/.test(x)) return { st: 'bad', msg: L('Hier sind nur 0 und 1 erlaubt.', 'Only 0 and 1 are allowed here.') }; if (f.any ? f.any.includes(x) : x === f.a) return { st: 'ok' }; const w = f.a.length; if (x.length !== w) return { st: 'bad', msg: !f.plain && !f.any && parseInt(x, 2) === parseInt(f.a, 2) ? L(`Der Wert stimmt, es müssen aber ${w} Stellen sein.`, `The value is right, but ${w} digits are required.`) : L(`Gefragt sind ${w} Stellen, du hast ${x.length}.`, `${w} digits are asked, you have ${x.length}.`) }; return { st: 'bad', msg: trap(x) }; }
  if (f.t === 'hex') { const x = String(v).replace(/^(0x|#|\$)/i, '').replace(/[\s_]/g, '').toUpperCase(); return x === f.a ? { st: 'ok' } : { st: 'bad', msg: /[^0-9A-F]/.test(x) ? L('Erlaubt sind 0–9 und A–F.', 'Only 0–9 and A–F are allowed.') : trap(x) }; }
  if (f.t === 'expr') { let e, T; try { e = parseExpr(v, f.vars); T = table(e, f.vars); } catch (x) { return { st: 'bad', msg: esc(x.message) }; } const n = f.vars.length, wrong = T.findIndex((y, i) => !f.dc.includes(i) && y !== +f.on.includes(i));
    if (wrong >= 0) return { st: 'bad', msg: L(`Für ${f.vars.join(' ')} = ${bin(wrong, n)} liefert dein Ausdruck ${T[wrong]}, richtig ist ${1 - T[wrong]}.`, `For ${f.vars.join(' ')} = ${bin(wrong, n)} your expression gives ${T[wrong]}, correct is ${1 - T[wrong]}.`) };
    const s = sop(e); if (!s) return { st: 'bad', half: 1, msg: L('Der Ausdruck ist logisch richtig, aber keine disjunktive Form (ODER von UND-Termen).', 'The expression is logically correct, but not a sum of products (OR of AND terms).') };
    if (f.canon !== undefined) return s.length === f.canon && s.every(k => k === n) ? { st: 'ok' } : { st: 'bad', half: 1, msg: L('Logisch richtig, aber keine DNF aus Mintermen: in jedem Term müssen alle Variablen stehen.', 'Logically correct, but not the canonical form: every term must contain all variables.') };
    const lits = s.reduce((a, b) => a + b, 0); return s.length <= f.min[0] && lits <= f.min[1] ? { st: 'ok' } : { st: 'bad', half: 1, msg: L(`Logisch richtig, aber nicht minimal: es geht mit ${f.min[0]} ${f.min[0] === 1 ? 'Term' : 'Termen'} und ${f.min[1]} Literalen.`, `Logically correct, but not minimal: ${f.min[0]} ${f.min[0] === 1 ? 'term' : 'terms'} and ${f.min[1]} literals are enough.`) }; }
  return { st: 'bad' };
}
/* share of points 0..1 */
function score(g, vals) { let s = 0; g.f.forEach((f, i) => { const c = check(f, vals[i]); s += c.st === 'ok' ? 1 : c.st === 'bad' ? (g.quiz ? -1 : c.half ? .5 : 0) : 0; }); return Math.max(0, s) / g.f.length; }
