/* TI Lab – drawings as SVG strings. Classes: .w wire, .hi active, .bx component box, .tx text, .dim muted */
const svg = (w, h, body, label, cls = '') => `<svg class="dr ${cls}" viewBox="0 0 ${w} ${h}" style="max-width:${w * 1.35}px" role="img" aria-label="${esc(label)}">${body}</svg>`;
const W = (d, c = '') => `<path class="w ${c}" d="${d}"/>`;
const SUBS = /\b([UIRt])_(ref|BE|CE|B|C|an|on)\b/g;
const T = (x, y, s, a = 'middle', c = '') => `<text class="tx ${c}" x="${x}" y="${y}" text-anchor="${a}">${esc(s).replace(SUBS, '$1<tspan dy="4" font-size="11">$2</tspan>')}</text>`;
const dot = (x, y) => `<circle class="nd" cx="${x}" cy="${y}" r="3.2"/>`;
const gnd = (x, y) => W(`M${x} ${y}v8M${x - 9} ${y + 8}h18M${x - 5} ${y + 12}h10M${x - 2} ${y + 16}h4`);
const resV = (x, y, l, right = 1) => `<rect class="bx" x="${x - 7}" y="${y}" width="14" height="36"/>` + T(x + (right ? 13 : -13), y + 22, l, right ? 'start' : 'end');
const resH = (x, y, l, below) => `<rect class="bx" x="${x}" y="${y - 7}" width="40" height="14"/>` + T(x + 20, y + (below ? 24 : -13), l);
const src = (x, y, l, right) => `<circle class="bx" cx="${x}" cy="${y}" r="14"/>` + W(`M${x} ${y - 14}v28`) + T(x + (right ? 20 : -20), y + 5, l, right ? 'start' : 'end');

/* ---------- Karnaugh map: columns ab, rows cd ---------- */
const GRAY = [0, 1, 3, 2];
function kv(vals, vars, loops = [], o = {}) {
  const c = 46, x0 = 58, y0 = 46, idx = (r, k) => GRAY[k] * 4 + GRAY[r]; let b = '';
  b += W(`M${x0} ${y0}L${x0 - 30} ${y0 - 30}`, 'thin') + T(x0 - 8, y0 - 24, vars[0] + ' ' + vars[1], 'middle', 'var') + T(x0 - 42, y0 - 4, vars[2] + ' ' + vars[3], 'middle', 'var');
  for (let k = 0; k < 4; k++) b += T(x0 + c * k + c / 2, y0 - 8, bin(GRAY[k], 2), 'middle', 'dim') + T(x0 - 10, y0 + c * k + c / 2 + 5, bin(GRAY[k], 2), 'end', 'dim');
  for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { const i = idx(r, k), v = vals[i]; b += `<g ${o.click ? `data-kv="${i}" role="button" tabindex="0" aria-label="${vars.join('')}=${bin(i, 4)}: ${v}"` : ''}><rect class="cell v${v === '-' ? 'x' : v}" x="${x0 + c * k}" y="${y0 + c * r}" width="${c}" height="${c}"/>${T(x0 + c * k + c / 2, y0 + c * r + c / 2 + 6, v === '-' ? '–' : v, 'middle', 'big' + (v === 1 ? '' : ' dim'))}</g>`; }
  const runs = s => { if (s.length === 4) return [[0, 4]]; if (s.length === 1) return [[s[0], 1]]; if (s[0] === 0 && s[1] === 3) return [[-.17, 1.17], [3, 1.17]]; return [[s[0], 2]]; };
  loops.forEach((p, n) => { const cs = [0, 1, 2, 3].filter(k => covers({ v: p.v & 12, m: p.m & 12 }, GRAY[k] * 4)), rs = [0, 1, 2, 3].filter(r => covers({ v: p.v & 3, m: p.m & 3 }, GRAY[r])), ins = 4 + (n % 3) * 3.5;
    for (const [cx, cw] of runs(cs)) for (const [ry, rh] of runs(rs)) b += `<rect class="loop l${n % 6}" x="${x0 + cx * c + ins}" y="${y0 + ry * c + ins}" width="${cw * c - 2 * ins}" height="${rh * c - 2 * ins}" rx="11"/>`; });
  return svg(x0 + 4 * c + 18, y0 + 4 * c + 18, b, L('KV-Diagramm', 'Karnaugh map'), 'kv');
}
/* ---------- waveforms ---------- */
function waves(rows, o = {}) {
  const w = o.w || 40, n = Math.max(...rows.map(r => r.v.length)), x0 = 52, rh = 42; let b = '';
  if (o.edges) for (const e of o.edges) b += W(`M${x0 + e * w} 6V${rows.length * rh + 4}`, 'edge');
  rows.forEach((r, i) => { const y = v => 12 + i * rh + (v ? 0 : 22); b += T(x0 - 10, 12 + i * rh + 17, r.n, 'end', 'var');
    if (r.ask) { b += `<rect class="ask" x="${x0}" y="${10 + i * rh}" width="${n * w}" height="26"/>` + T(x0 + n * w / 2, 12 + i * rh + 17, '?', 'middle', 'big'); return; }
    let d = ''; r.v.forEach((v, k) => { d += k ? `V${y(v)}H${x0 + (k + 1) * w}` : `M${x0} ${y(v)}H${x0 + w}`; }); b += W(d, r.c || 'wave'); });
  if (o.num) for (let k = 0; k < o.num; k++) b += T(x0 + (o.numAt ? o.numAt[k] : k + .5) * w, rows.length * rh + 18, String(k + 1), 'middle', 'dim');
  return `<div class="scroll">${svg(x0 + n * w + 8, rows.length * rh + (o.num ? 24 : 6), b, L('Zeitdiagramm', 'Timing diagram'), 'wv')}</div>`;
}
/* ---------- gate circuits ---------- */
const GSYM = { AND: '&', OR: '≥1', NAND: '&', NOR: '≥1', XOR: '=1' }, GNEG = { NAND: 1, NOR: 1 };
const gate = (x, y, g, h = 44) => `<rect class="bx" x="${x}" y="${y}" width="40" height="${h}"/>` + T(x + 20, y + 19, GSYM[g], 'middle', 'big') + (GNEG[g] ? `<circle class="bx" cx="${x + 44}" cy="${y + h / 2}" r="4"/>` : '');
function gates(c, o = {}) {
  let b = ''; const ys = [28, 52, 98, 122], nm = ['a', 'b', 'c', 'd'], ox = g => GNEG[g] ? 168 : 160;
  ys.forEach((y, i) => { b += T(16, y + 5, nm[i], 'middle', 'var'); const inv = c.inv === i; b += W(`M26 ${y}H${inv ? 112 : 120}`); if (inv) b += `<circle class="bx" cx="116" cy="${y}" r="4"/>`; });
  b += gate(120, 18, c.g1) + gate(120, 88, c.g2) + W(`M${ox(c.g1)} 40H196V64H226`) + W(`M${ox(c.g2)} 110H196V86H226`) + gate(226, 53, c.g3) + W(`M${GNEG[c.g3] ? 274 : 266} 75H306`) + T(318, 80, 'y', 'middle', 'var');
  b += T(186, 32, 'p', 'middle', 'dim') + T(186, 128, 'q', 'middle', 'dim');
  if (o.fault) { const p = { p: [196, 52], q: [196, 98], a: [80, 28], b: [80, 52], c: [80, 98], d: [80, 122] }[o.fault.at]; b += `<path class="flt" d="M${p[0] - 7} ${p[1] - 7}l14 14m0 -14l-14 14"/>` + T(p[0] + 12, p[1] + (o.fault.at === 'p' ? 0 : o.fault.at === 'q' ? 10 : -8), 's-a-' + o.fault.v, 'start', 'bad'); }
  return svg(332, 146, b, L('Schaltnetz', 'Combinational circuit'));
}
function muxSVG(l) { let b = `<path class="bx" d="M120 14L172 38V142L120 166Z"/>` + T(145, 95, 'MUX', 'middle', 'dim'); for (let i = 0; i < 4; i++) { const y = 38 + i * 35; b += W(`M80 ${y}H120`) + T(72, y + 5, l ? l[i] : 'I' + i, 'end', 'var') + T(126, y + 5, bin(i, 2), 'start', 'dim'); } b += W('M172 90H220') + T(232, 95, 'y', 'middle', 'var') + W('M140 156V182M154 149V182') + T(134, 196, 'a', 'middle', 'var') + T(160, 196, 'b', 'middle', 'var'); return svg(250, 204, b, 'Multiplexer 4:1'); }
/* ---------- electrical circuits ---------- */
const E = {
  div: (U, a, b, c) => svg(300, 176, src(54, 92, U) + W('M54 78V22H130V34M130 70V88M130 88V100M130 136V154H54V106') + resV(130, 34, a) + resV(130, 100, b) + (c ? W('M130 88H216V100M216 136V154H130') + resV(216, 100, c) + dot(130, 154) : W('M130 88H216') + `<circle class="bx" cx="219" cy="88" r="3"/>` + T(232, 93, 'U₂', 'start', 'var')) + dot(130, 88) + gnd(92, 154), L('Spannungsteiler', 'Voltage divider')),
  node: (U1, U2, a, b, c) => svg(330, 182, src(54, 100, U1) + src(276, 100, U2, 1) + W('M54 86V34H80M120 34H210M250 34H276V86M54 114V152H276V114M165 34V62M165 98V152') + resH(80, 34, a) + resH(210, 34, b) + resV(165, 62, c) + dot(165, 34) + dot(165, 152) + gnd(165, 152) + T(165, 22, 'φ', 'middle', 'var') + W('M126 44h18m-5 -4l5 4l-5 4', 'cur') + T(135, 62, 'I₁', 'middle', 'cur') + W('M204 44h-18m5 -4l-5 4l5 4', 'cur') + T(195, 62, 'I₂', 'middle', 'cur') + W('M154 106v20m-4 -5l4 5l4 -5', 'cur') + T(144, 122, 'I₃', 'end', 'cur'), L('Netzwerk mit zwei Quellen', 'Network with two sources')),
  rc: (U, R, C) => svg(290, 160, src(54, 88, U) + W('M54 74V30H72M100 30H118M158 30H214V74M214 86V138H54V102M214 30H250M200 74h28M200 86h28') + W('M72 30L96 16') + dot(72, 30) + dot(100, 30) + resH(118, 30, R) + T(236, 85, C, 'start') + dot(214, 30) + T(262, 35, 'u', 'middle', 'var') + gnd(134, 138), L('RC-Glied mit Schalter', 'RC circuit with switch')),
  diode: and => { const d = (x, y) => and ? `<path class="bx" d="M${x + 20} ${y - 8}V${y + 8}L${x + 6} ${y}Z"/>` + W(`M${x + 6} ${y - 8}V${y + 8}`) : `<path class="bx" d="M${x + 6} ${y - 8}V${y + 8}L${x + 20} ${y}Z"/>` + W(`M${x + 20} ${y - 8}V${y + 8}`);
    return svg(280, 170, T(26, 75, 'U₁', 'middle', 'var') + T(26, 115, 'U₂', 'middle', 'var') + W('M40 70H76M90 70H170M40 110H76M90 110H140V70') + d(70, 70) + d(70, 110) + dot(140, 70) + (and ? W('M170 70V54M170 18V10') + resV(170, 18, 'R') + T(170, 8, '+5 V', 'start') : W('M170 70V88M170 124V140') + resV(170, 88, 'R') + gnd(170, 140)) + dot(170, 70) + W('M170 70H226') + T(242, 75, 'Uₐ', 'middle', 'var'), L('Diodenschaltung', 'Diode circuit')); },
  npn: (V, RC, RB) => svg(290, 200, T(168, 14, V) + W('M168 20V34M168 70V92L142 106M142 126L168 140V166') + resV(168, 34, RC) + `<circle class="th" cx="154" cy="116" r="28"/>` + W('M142 98V134', 'thick') + W('M160 142l8 -2l-4 -7') + W('M142 116H110M70 116H46') + resH(70, 116, RB) + T(28, 121, 'Uₑ', 'middle', 'var') + gnd(168, 166) + dot(168, 80) + W('M168 80H222') + T(238, 85, 'Uₐ', 'middle', 'var'), L('Transistor als Schalter', 'Transistor as a switch')),
  op: (kind, a, b) => { const inv = kind === 'inv', tri = `<path class="bx" d="M150 56V136L222 96Z"/>`, pm = (t, bt) => T(161, 81, t, 'middle', 'big') + T(161, 121, bt, 'middle', 'big'), out = W('M222 96H276') + T(290, 101, 'Uₐ', 'middle', 'var');
    if (inv) return svg(306, 176, tri + pm('−', '+') + out + W('M36 76H50M90 76H150M112 76V26H150M190 26H244V96M150 116H126V136') + resH(50, 76, a, 1) + resH(150, 26, b) + dot(112, 76) + dot(244, 96) + gnd(126, 136) + T(22, 81, 'Uₑ', 'middle', 'var'), L('Invertierender Verstärker', 'Inverting amplifier'));
    const f = W('M244 96V160H190M150 160H112V116H150M112 160H98M58 160H46V166') + resH(150, 160, b) + resH(58, 160, a) + dot(112, 160) + dot(244, 96) + gnd(46, 166);
    return svg(306, 200, tri + (kind === 'non' ? pm('+', '−') : pm('−', '+')) + out + W('M36 76H150') + T(22, 81, 'Uₑ', 'middle', 'var') + f, kind === 'non' ? L('Nicht-invertierender Verstärker', 'Non-inverting amplifier') : 'Schmitt-Trigger'); }
};
/* line plot for the RC curve */
function curve(f, tmax, ymax, mark, lab) { const X = t => 40 + t / tmax * 260, Y = y => 140 - y / ymax * 120; let d = ''; for (let i = 0; i <= 80; i++) { const t = tmax * i / 80; d += (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(f(t)).toFixed(1); }
  let b = W('M40 14V140H310') + W(`M40 ${Y(ymax)}H300`, 'edge') + T(34, Y(ymax) + 5, lab.y, 'end') + T(34, 144, '0', 'end'); for (let k = 1; k <= 5; k++) b += W(`M${X(tmax * k / 5)} 140v5`) + T(X(tmax * k / 5), 160, k + 'τ', 'middle', 'dim');
  if (mark) b += W(`M${X(mark)} 140V${Y(f(mark))}H40`, 'edge'); return svg(320, 168, b + W(d, 'wave') + (mark ? `<circle class="mk" cx="${X(mark)}" cy="${Y(f(mark))}" r="5"/>` : ''), lab.t); }
