/* TI Lab – engines: language helper, seeded random, Boolean algebra, two's complement, IEEE 754, MMIX subset. No DOM. */
let lang = 'de';
const L = (de, en) => lang === 'en' ? en : de;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- seeded random ---------- */
function rng(seed) {
  let a = seed >>> 0;
  const f = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const r = { f, int: (a, b) => a + Math.floor(f() * (b - a + 1)), pick: x => x[Math.floor(f() * x.length)], bool: () => f() < .5,
    shuffle: x => { x = x.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; } };
  return r;
}
const hashStr = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

/* ---------- numbers ---------- */
const bin = (n, w) => (n >>> 0).toString(2).padStart(w, '0').slice(-w);
const hex = (n, w) => (n >>> 0).toString(16).toUpperCase().padStart(w, '0').slice(-w);
const grp = s => { let o = ''; for (let i = 0; i < s.length; i++) { if (i && (s.length - i) % 4 === 0) o += ' '; o += s[i]; } return o; };
const signed = (n, w) => n >= 2 ** (w - 1) ? n - 2 ** w : n;
const num = (x, d = 3) => { let s = String(+(+x).toFixed(d)); s = s.replace('-', '−'); return lang === 'de' ? s.replace('.', ',') : s; };
function float32(x) { const b = new DataView(new ArrayBuffer(4)); b.setFloat32(0, x); const u = b.getUint32(0); const s = bin(u, 32) ; return { hex: hex(u, 8), s: s[0], e: s.slice(1, 9), m: s.slice(9) }; }
function parseNum(s) {
  s = String(s).trim().replace(/[−–]/g, '-').replace(/\s/g, '').replace(',', '.');
  const m = s.match(/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i); return m ? parseFloat(m[0]) : null;
}

/* ---------- Boolean expressions ---------- */
function parseExpr(src, vars) {
  const vs = vars.slice().sort((a, b) => b.length - a.length), toks = []; let s = String(src).replace(/[₀₁₂₃]/g, c => '₀₁₂₃'.indexOf(c)), i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const v = vs.find(v => s.substr(i, v.length).toLowerCase() === v.toLowerCase());
    if (v) { toks.push({ t: 'v', v }); i += v.length; continue; }
    if ('01'.includes(c)) { toks.push({ t: 'c', v: +c }); i++; continue; }
    if ('¬!~/-−'.includes(c)) { toks.push({ t: '!' }); i++; continue; }
    if ("'’´".includes(c)) { toks.push({ t: "'" }); i++; continue; }
    if ('∧&*·'.includes(c)) { toks.push({ t: '&' }); i += s[i + 1] === c && c === '&' ? 2 : 1; continue; }
    if ('∨|+vV'.includes(c)) { toks.push({ t: '|' }); i += s[i + 1] === c && c === '|' ? 2 : 1; continue; }
    if ('⊕^'.includes(c)) { toks.push({ t: '^' }); i++; continue; }
    if ('()'.includes(c)) { toks.push({ t: c }); i++; continue; }
    throw new Error(L('Zeichen nicht erkannt: ', 'Unknown character: ') + c);
  }
  let p = 0; const pk = () => toks[p] && toks[p].t;
  const or = () => { let a = [xor()]; while (pk() === '|') { p++; a.push(xor()); } return a.length > 1 ? { o: '|', a } : a[0]; };
  const xor = () => { let a = and(); while (pk() === '^') { p++; a = { o: '^', a: [a, and()] }; } return a; };
  const and = () => { let a = [un()]; for (;;) { if (pk() === '&') { p++; a.push(un()); } else if (['v', 'c', '!', '('].includes(pk())) a.push(un()); else break; } return a.length > 1 ? { o: '&', a } : a[0]; };
  const un = () => { if (pk() === '!') { p++; return { o: '!', a: [un()] }; } let e = at(); while (pk() === "'") { p++; e = { o: '!', a: [e] }; } return e; };
  const at = () => { const t = toks[p]; if (!t) throw new Error(L('Der Ausdruck ist unvollständig.', 'The expression is incomplete.')); p++;
    if (t.t === 'v') return { o: 'v', v: t.v }; if (t.t === 'c') return { o: 'c', v: t.v };
    if (t.t === '(') { const e = or(); if (pk() !== ')') throw new Error(L('Eine Klammer fehlt.', 'A bracket is missing.')); p++; return e; }
    throw new Error(L('Hier fehlt eine Variable.', 'A variable is missing here.')); };
  const e = or(); if (p < toks.length) throw new Error(L('Nach dem Ausdruck steht noch etwas.', 'There is something left after the expression.')); return e;
}
function evalExpr(e, env) {
  if (e.o === 'v') return env[e.v]; if (e.o === 'c') return e.v; if (e.o === '!') return 1 - evalExpr(e.a[0], env);
  if (e.o === '^') return evalExpr(e.a[0], env) ^ evalExpr(e.a[1], env);
  return e.o === '&' ? +e.a.every(x => evalExpr(x, env)) : +e.a.some(x => evalExpr(x, env));
}
const envOf = (i, vars) => Object.fromEntries(vars.map((v, k) => [v, (i >> (vars.length - 1 - k)) & 1]));
const table = (e, vars) => Array.from({ length: 1 << vars.length }, (_, i) => evalExpr(e, envOf(i, vars)));
/* sum of products? returns the literals per term or null */
function sop(e) {
  if (e.o === 'c') return [];
  const lit = x => x.o === 'v' || (x.o === '!' && x.a[0].o === 'v');
  const flat = (x, o) => x.o === o ? x.a.flatMap(y => flat(y, o)) : [x];
  const T = flat(e, '|').map(t => flat(t, '&')); return T.every(t => t.every(lit)) ? T.map(t => t.length) : null;
}

/* ---------- Quine–McCluskey with exact minimal cover ---------- */
function primes(on, dc, n) {
  let cur = new Map([...on, ...dc].map(v => [v + ',0', { v, m: 0 }])); const out = [];
  while (cur.size) {
    const next = new Map(), used = new Set(), a = [...cur.entries()];
    for (const [k, x] of a) for (let b = 0; b < n; b++) { const bit = 1 << b; if (x.m & bit || x.v & bit) continue; const k2 = (x.v | bit) + ',' + x.m; if (cur.has(k2)) { used.add(k); used.add(k2); next.set(x.v + ',' + (x.m | bit), { v: x.v, m: x.m | bit }); } }
    for (const [k, x] of a) if (!used.has(k)) out.push(x); cur = next;
  }
  return out.filter(p => on.some(m => covers(p, m)));
}
const covers = (p, m) => (m & ~p.m) === p.v;
const popc = x => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; };
function minimise(on, dc, n) {
  if (!on.length) return { primes: [], ess: [], covers: [[]], terms: 0, lits: 0 };
  const P = primes(on, dc, n), ess = P.filter(p => on.some(m => covers(p, m) && P.filter(q => covers(q, m)).length === 1));
  const rest = P.filter(p => !ess.includes(p)), open = on.filter(m => !ess.some(p => covers(p, m)));
  let best = [], cost = [99, 99];
  for (let s = 0; s < 1 << rest.length; s++) { const k = popc(s); if (ess.length + k > cost[0]) continue; const c = rest.filter((_, i) => s >> i & 1); if (!open.every(m => c.some(p => covers(p, m)))) continue;
    const all = ess.concat(c), l = all.reduce((a, p) => a + n - popc(p.m), 0); if (all.length < cost[0] || l < cost[1]) { best = [all]; cost = [all.length, l]; } else if (all.length === cost[0] && l === cost[1]) best.push(all); }
  return { primes: P, ess, covers: best, terms: cost[0], lits: cost[1] };
}
const termStr = (p, vars) => { const n = vars.length, t = vars.map((v, k) => { const b = 1 << (n - 1 - k); return p.m & b ? null : (p.v & b ? '' : '¬') + v; }).filter(Boolean); return t.length ? t.join(' ∧ ') : '1'; };
const dnfStr = (c, vars) => c.length ? c.map(p => { const t = termStr(p, vars); return c.length > 1 && t.includes('∧') ? `(${t})` : t; }).join(' ∨ ') : '0';

/* ---------- MMIX subset ---------- */
const M64 = (1n << 64n) - 1n, u64 = x => x & M64, s64 = x => { x &= M64; return x >> 63n ? x - (1n << 64n) : x; };
const pop64 = x => { let c = 0n; x &= M64; while (x) { c += x & 1n; x >>= 1n; } return c; };
const ALU = { ADD: (a, b) => a + b, ADDU: (a, b) => a + b, SUB: (a, b) => a - b, SUBU: (a, b) => a - b, MUL: (a, b) => a * b,
  AND: (a, b) => a & b, OR: (a, b) => a | b, XOR: (a, b) => a ^ b, NAND: (a, b) => ~(a & b), NOR: (a, b) => ~(a | b), NXOR: (a, b) => ~(a ^ b), ANDN: (a, b) => a & ~b, ORN: (a, b) => a | ~b,
  SADD: (a, b) => pop64(a & ~b), CMP: (a, b) => { a = s64(a); b = s64(b); return a < b ? -1n : a > b ? 1n : 0n; }, CMPU: (a, b) => a < b ? -1n : a > b ? 1n : 0n,
  SL: (a, b) => b > 63n ? 0n : a << b, SLU: (a, b) => b > 63n ? 0n : a << b, SR: (a, b) => s64(a) >> (b > 63n ? 63n : b), SRU: (a, b) => b > 63n ? 0n : a >> b };
const BR = { BZ: x => x === 0n, BNZ: x => x !== 0n, BP: x => x > 0n, BN: x => x < 0n, BNN: x => x >= 0n, BNP: x => x <= 0n };
const mmix = (op, a, b) => u64(ALU[op](u64(a), u64(b)));
function mmixParse(src) {
  const code = [], labels = {};
  src.split('\n').forEach((raw, ln) => {
    const line = raw.replace(/[%;].*$/, '').trim(); if (!line) return;
    let w = line.split(/\s+/); const isOp = o => ALU[o] || BR[o] || ['SET', 'SETL', 'NEG', 'JMP', 'TRAP'].includes(o);
    const bad = m => { throw new Error(L('Zeile ', 'Line ') + (ln + 1) + ': ' + m); };
    if (!isOp(w[0].toUpperCase())) { if (w.length < 2) bad(L('Befehl nicht bekannt: ', 'unknown instruction: ') + w[0]); labels[w[0]] = code.length; w = w.slice(1); }
    const op = w[0].toUpperCase(); if (!isOp(op)) bad(L('Befehl nicht bekannt: ', 'unknown instruction: ') + w[0]);
    const args = w.slice(1).join('').split(',').filter(Boolean);
    const val = (x, max) => { let m; if ((m = /^\$(\d+)$/.exec(x || '')) && +m[1] < 256) return { r: +m[1] }; if (/^(#[0-9a-f]+|\d+)$/i.test(x || '')) { const v = x[0] === '#' ? BigInt('0x' + x.slice(1)) : BigInt(x); if (v <= BigInt(max)) return { i: v }; bad(L('Konstante zu groß: ', 'constant too large: ') + x); } bad(L('Operand fehlt oder ist falsch', 'missing or wrong operand') + (x ? ': ' + x : '')); };
    const reg = x => { const v = val(x, 0); if (v.r === undefined) bad(L('hier muss ein Register stehen', 'a register is required here')); return v.r; };
    if (op === 'TRAP') code.push({ op, ln }); else if (op === 'JMP') code.push({ op, to: args[0], ln });
    else if (BR[op]) code.push({ op, x: reg(args[0]), to: args[1], ln }); else if (op === 'SET' || op === 'SETL') code.push({ op, x: reg(args[0]), z: val(args[1], 65535), ln });
    else if (op === 'NEG') { const y = args.length === 3 ? val(args[1], 255) : { i: 0n }; code.push({ op, x: reg(args[0]), y, z: val(args[args.length - 1], 255), ln }); }
    else { if (args.length !== 3) bad(op + L(' braucht drei Operanden', ' needs three operands')); code.push({ op, x: reg(args[0]), y: { r: reg(args[1]) }, z: val(args[2], 255), ln }); }
  });
  for (const c of code) if (c.to !== undefined && !(c.to in labels)) throw new Error(L('Marke fehlt: ', 'missing label: ') + c.to);
  return { code, labels };
}
function mmixStep(P, st) {
  const c = P.code[st.pc]; if (!c || c.op === 'TRAP') { st.halt = true; return null; }
  const g = v => v.i !== undefined ? v.i : (st.r[v.r] ?? 0n); let next = st.pc + 1;
  if (c.op === 'JMP') next = P.labels[c.to]; else if (BR[c.op]) { if (BR[c.op](s64(st.r[c.x] ?? 0n))) next = P.labels[c.to]; }
  else st.r[c.x] = c.op === 'SET' || c.op === 'SETL' ? u64(g(c.z)) : c.op === 'NEG' ? u64(g(c.y) - g(c.z)) : mmix(c.op, g(c.y), g(c.z));
  st.pc = next; st.n++; if (st.pc >= P.code.length) st.halt = true; return c;
}
function mmixRun(src, regs = {}, max = 5000) { const P = mmixParse(src), st = { r: { ...regs }, pc: 0, n: 0 }; while (!st.halt && st.n < max) mmixStep(P, st); return st; }

/* ---------- gates and flip-flops ---------- */
const GATE = { AND: x => +x.every(Boolean), OR: x => +x.some(Boolean), NAND: x => 1 - x.every(Boolean), NOR: x => 1 - x.some(Boolean), XOR: x => x.reduce((a, b) => a ^ b, 0) };
const FF = { RS: (q, s, r) => s ? 1 : r ? 0 : q, JK: (q, j, k) => j && k ? 1 - q : j ? 1 : k ? 0 : q, D: (q, d) => d, T: (q, t) => t ? 1 - q : q };
