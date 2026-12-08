/* ================= Probeklausur: mixed full exam ================= */
const MKT = {
  de: { kicker: 'Klausur · alle Teile', title: 'Probeklausur', lede: 'Eine komplette Klausur mit den sechs Aufgaben der echten Klausur: Programmanalyse, Hoare-Kalkül, Klassenhierarchie, Programmierung in Java, Haskell und Prolog, 120 Punkte. Jede Probeklausur wird neu zusammengestellt; ausgewertet wird erst beim Abgeben, wie in der echten Klausur.',
        start: 'Probeklausur starten', timed: 'Mit Zeitlimit ({m} Minuten)', rules: 'Während der Bearbeitung gibt es keine Rückmeldung. Nach dem Abgeben siehst du Punkte pro Teil, eine geschätzte Note, alle Lösungen und deine typischen Fehler. Dein Stand wird im Browser gespeichert, du kannst die Seite also auch neu laden.',
        resume: 'Weiterschreiben', discard: 'Verwerfen und neu beginnen', running: 'Eine Probeklausur ist noch offen.', submit: 'Abgeben und auswerten', submit_q: 'Wirklich abgeben? Danach ist keine Änderung mehr möglich.', left: 'übrig', timeup: 'Die Zeit ist abgelaufen, die Klausur wurde automatisch abgegeben.',
        part: 'Teil {n}', pts: '{n} Punkte', pt1: '1 Punkt', task: 'Aufgabe {n}', total: 'Gesamt', grade: 'Geschätzte Note', grade_note: 'übliche Skala mit Bestehensgrenze 50 %; die echte Notenskala legt der Lehrstuhl fest.', passed: 'bestanden', failed: 'nicht bestanden',
        score: '{p} von {t} Punkten ({q} %)', new: 'Neue Probeklausur', weak: 'Meine Schwächen ansehen →', errs: 'Typische Fehler in dieser Klausur', errs_none: 'Kein typischer Fehler erkannt.', review: 'Durchsicht mit Lösungen',
        unanswered: 'nicht beantwortet', compose: 'Zusammensetzung', hoare_prog: 'Programm verifizieren', items: '{n} Aufgaben', confirm: 'Abgeben', cancel: 'Weiterschreiben', ans_ph: 'Antwort', pts_h: '{n} Punkte', weights: 'Punkte wie in der Klausur vom 18.02.2019 (zusammen 120). Innerhalb einer Aufgabe zählen die Teilaufgaben nach ihrem Umfang; die Summe wird auf die Punkte der Aufgabe umgerechnet (auf halbe Punkte gerundet).', kh_a: 'Klassenhierarchie entwerfen', kh_b: 'Methode mit instanceof', model: 'Musterlösung', exam_task: 'Aufgabe {n}' },
  en: { kicker: 'Exam · all parts', title: 'Practice exam', lede: 'A complete exam with the six tasks of the real exam: program analysis, Hoare logic, class hierarchy, programming in Java, Haskell and Prolog, 120 points. Every practice exam is put together anew; grading happens only when you hand it in, as in the real exam.',
        start: 'Start the practice exam', timed: 'With time limit ({m} minutes)', rules: 'There is no feedback while you work. After handing in you see points per part, an estimated grade, all solutions and your typical mistakes. Your progress is saved in the browser, so you can reload the page.',
        resume: 'Continue', discard: 'Discard and start over', running: 'A practice exam is still open.', submit: 'Hand in and grade', submit_q: 'Really hand in? No changes are possible afterwards.', left: 'left', timeup: 'Time is up, the exam was handed in automatically.',
        part: 'Part {n}', pts: '{n} points', pt1: '1 point', task: 'Task {n}', total: 'Total', grade: 'Estimated grade', grade_note: 'usual German scale with a 50 % pass mark; the real scale is set by the chair.', passed: 'passed', failed: 'not passed',
        score: '{p} of {t} points ({q} %)', new: 'New practice exam', weak: 'See my weak spots →', errs: 'Typical mistakes in this exam', errs_none: 'No typical mistake detected.', review: 'Review with solutions',
        unanswered: 'not answered', compose: 'Composition', hoare_prog: 'Verify a program', items: '{n} tasks', confirm: 'Hand in', cancel: 'Keep writing', ans_ph: 'answer', pts_h: '{n} points', weights: 'Points as in the exam of 18 February 2019 (120 in total). Within a task the subtasks count by their size; the sum is converted to the points of the task (rounded to half points).', kh_a: 'Design the class hierarchy', kh_b: 'Method with instanceof', model: 'Model solution', exam_task: 'Task {n}' }
};
const mkt = (k, rep) => { let s = MKT[lang][k] ?? MKT.de[k] ?? k; if (rep) for (const r in rep) s = s.split('{' + r + '}').join(rep[r]); return s; };
const MKEY = 'hoarelab-mock';
/* the six tasks of the real exam with their points (Klausur 18.02.2019: 15/15/19/33/20/18 = 120; 16.03.2019: 16/15/19/32/20/18) */
const MK_PARTS = [
  ['ana', { de: 'Programmanalyse', en: 'Program analysis' }, 15, 'java'],
  ['hoare', { de: 'Hoare-Kalkül', en: 'Hoare logic' }, 15, 'hoare'],
  ['kh', { de: 'Klassenhierarchie', en: 'Class hierarchy' }, 19, 'classes'],
  ['prog', { de: 'Programmierung in Java', en: 'Programming in Java' }, 33, 'java'],
  ['haskell', { de: 'Haskell', en: 'Haskell' }, 20, 'haskell'],
  ['prolog', { de: 'Prolog', en: 'Prolog' }, 18, 'prolog']];
const MK_KH = { a: 11, b: 8 };
const mkN = n => (n && typeof n === 'object') ? (n[lang] ?? n.de) : n;
const mkHalf = x => Math.round(x * 2) / 2;
const mkFmt = x => { const s = Number.isInteger(x) ? String(x) : x.toFixed(1); return lang === 'de' ? s.replace('.', ',') : s; };
let MOCK = (() => { try { const j = JSON.parse(localStorage.getItem(MKEY)); if (j && j.v === 2) return j; if (j && j.v === 1) return { v: 2, phase: 'start', timed: j.timed !== false }; } catch (e) {} return { v: 2, phase: 'start', timed: true }; })();
let mkTimer = null, mkConfirm = false;
function mkSave() { try { localStorage.setItem(MKEY, JSON.stringify(MOCK)); } catch (e) {} }
function mkGrade(p) { const s = [[.95, '1,0'], [.90, '1,3'], [.85, '1,7'], [.80, '2,0'], [.75, '2,3'], [.70, '2,7'], [.65, '3,0'], [.60, '3,3'], [.55, '3,7'], [.50, '4,0']]; for (const [x, g] of s) if (p >= x - 1e-9) return lang === 'de' ? g : g.replace(',', '.'); return lang === 'de' ? '5,0' : '5.0'; }
function mkCompose() {
  const r = dRng(Date.now() >>> 0), pickN = (arr, n) => dShuffle(arr, r).slice(0, n), sd = () => Math.floor(r() * 4294967296) >>> 0;
  const pool = POOL();
  const gens = [['ana', 'java'], ['ana', 'java'], ['prog', 'jtree'], ['prog', 'jtree'], ['haskell', 'htype'], ['haskell', 'htype'], ['prolog', 'unify'], ['prolog', 'unify']].map(([part, g]) => ({ part, g, s: sd() }));
  const lxp = {};
  const add = (ids, p) => ids.forEach(id => { lxp[id] = p; });
  add(pickN(['j1', 'j2', 'j3', 'j4', 'j7'], 2), 'ana');
  add(['j9', ...pickN(['j10', 'j11'], 1), 'j8'], 'prog');
  add([...pickN(['h3', 'h4', 'h5'], 1), ...pickN(['h7', 'h8', 'h9'], 1), 'h6'], 'haskell');
  add([...pickN(['p2', 'p3'], 1), ...pickN(['p4', 'p5', 'p6'], 1)], 'prolog');
  const sc = KH_POOL[Math.floor(r() * KH_POOL.length)];
  const kh = { sc: sc.id, o: sc.b.gaps.map(g => dShuffle([g[0], ...g.slice(1).map(x => x[0])], r)), va: {}, vb: {} };
  return { hoare: pool[Math.floor(r() * pool.length)].id, gens, lx: Object.keys(lxp), lxp, kh };
}
const mkTask = id => { for (const l of ['java', 'haskell', 'prolog']) { const t = LX[l].tasks.find(x => x.id === id); if (t) return [l, t]; } return [null, null]; };
function mkPartOf(id) { return (MOCK.lxp || {})[id] || (id[0] === 'j' ? 'prog' : id[0] === 'h' ? 'haskell' : 'prolog'); }
function mkSetupLX() {
  LX.mock = { title: lang === 'de' ? 'Probeklausur' : 'Practice exam', tasks: (MOCK.lx || []).map(id => mkTask(id)[1]).filter(Boolean) };
  ST.LX = ST.LX || {}; MOCK.lxv = MOCK.lxv || {};
  ST.LX.mock = { v: MOCK.lxv, r: MOCK.lxr || {}, sol: MOCK.phase === 'done' ? Object.fromEntries(LX.mock.tasks.map(t => [t.id, true])) : {} };
}
/* raw points of the items in each task (before conversion) */
function mkMax() {
  const m = { ana: 0, hoare: kTotal(exById(MOCK.hoare)), kh: MK_KH.a + MK_KH.b, prog: 0, haskell: 0, prolog: 0 };
  MOCK.gens.forEach(x => { m[x.part] += 1; });
  MOCK.lx.forEach(id => { const [, t] = mkTask(id); if (t) m[mkPartOf(id)] += taskMax(t); });
  return m;
}
const mkKhI = () => ({ sc: MOCK.kh.sc, o: MOCK.kh.o });
function mkStart() {
  const c = mkCompose();
  Object.assign(MOCK, { v: 2, phase: 'run', created: Date.now(), hoare: c.hoare, gens: c.gens, lx: c.lx, lxp: c.lxp, kh: c.kh, hv: {}, gv: {}, lxv: {}, lxr: {}, res: null, timeup: false });
  MOCK.minutes = 120;
  MOCK.ends = MOCK.timed ? Date.now() + MOCK.minutes * 60000 : 0;
  mkSave(); mkSetupLX(); renderMock(); window.scrollTo(0, 0); mkArm(); gcEvent('probeklausur-begonnen');
}
function mkArm() {
  clearInterval(mkTimer); mkTimer = null;
  if (MOCK.phase !== 'run' || !MOCK.ends) return;
  const tick = () => {
    const left = MOCK.ends - Date.now(), el = document.getElementById('mk-clock');
    if (left <= 0) { MOCK.timeup = true; mkSubmit(); return; }
    if (el) { const m = Math.floor(left / 60000), s = Math.floor(left / 1000) % 60; el.textContent = `${m}:${String(s).padStart(2, '0')}`; el.classList.toggle('warn', left < 5 * 60000); }
  };
  tick(); mkTimer = setInterval(tick, 1000);
}
function mkSubmit() {
  clearInterval(mkTimer); mkTimer = null; mkConfirm = false;
  const gres = MOCK.gens.map((x, i) => { const G = dItem(x), v = MOCK.gv[i] || {}; let r; try { r = G.check(v); } catch (e) { r = { err: '' }; } const ok = r.err === undefined && !!r.ok, empty = !String(v.a || '').trim() && v.n !== '1'; return { ok, tip: ok || empty ? null : (r.tip || null), empty }; });
  const ex = exById(MOCK.hoare), H = hoareGradeWith(ex, MOCK.hv);
  mkSetupLX();
  const S = ST.LX.mock;
  LX.mock.tasks.forEach(t => { S.r[t.id] = gradeTask('mock', t); S.sol[t.id] = true; });
  MOCK.lxr = S.r;
  const kha = khDef('k2').check(mkKhI(), MOCK.kh.va), khb = khDef('k4').check(mkKhI(), MOCK.kh.vb);
  const khA = mkHalf(kha.filter(x => x.ok).length / kha.length * MK_KH.a), khB = mkHalf(khb.filter(x => x.ok).length / khb.length * MK_KH.b);
  const pts = { ana: 0, hoare: H.pts, kh: khA + khB, prog: 0, haskell: 0, prolog: 0 };
  MOCK.gens.forEach((x, i) => { if (gres[i].ok) pts[x.part]++; });
  LX.mock.tasks.forEach(t => { pts[mkPartOf(t.id)] += S.r[t.id].pts; });
  try {
    MOCK.gens.forEach((x, i) => { if (!gres[i].empty) stRecord(GEN_TOPIC[x.g], gres[i].ok, gres[i].tip); });
    if (Object.values(MOCK.hv).some(v => String(v).trim())) hoareRecord(H);
    LX.mock.tasks.forEach(t => { if (Object.entries(S.v).some(([k, v]) => k.startsWith(t.id + ':') && String(v).trim())) stRecordTask(t, S.r[t.id]); });
    if (Object.keys(MOCK.kh.va).length || Object.keys(MOCK.kh.vb).length) [...kha, ...khb].forEach(x => stRecord('oo-design', x.ok, x.tip));
  } catch (e) {}
  const max = mkMax();
  const sp = Object.fromEntries(MK_PARTS.map(([p, , w]) => [p, p === 'kh' ? pts.kh : mkHalf(max[p] ? pts[p] / max[p] * w : 0)]));
  const P = Object.values(sp).reduce((a, b) => a + b, 0), M = MK_PARTS.reduce((a, x) => a + x[2], 0);
  MOCK.res = { gres, hoare: H, pts, max, sp, P, M, kha, khb, khA, khB };
  MOCK.phase = 'done'; mkSave(); gcEvent(MOCK.timeup ? 'probeklausur-zeit-abgelaufen' : 'probeklausur-abgegeben'); renderMock(); window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' });
}
function mkGenHTML(i, done) {
  const x = MOCK.gens[i], G = dItem(x), v = MOCK.gv[i] || {}, r = done ? MOCK.res.gres[i] : null;
  let input;
  if (G.kind === 'mc') input = `<div class="dl-opts">${G.opts.map((o, k) => { const sel = v.a === String(k); return `<button type="button" class="dl-opt ${sel ? 'sel' : ''} ${done && k === G.answer ? 'right' : ''} ${done && sel && k !== G.answer ? 'wrong' : ''}" data-mopt="${i}:${k}" ${done ? 'disabled' : ''} aria-pressed="${sel}"><span class="k">${'ABCD'[k]}</span>${esc(dt(o))}</button>`; }).join('')}</div>`;
  else {
    const ph = G.kind === 'num' ? dt('java_ph') : G.kind === 'unify' ? dt('unify_ph') : G.kind === 'text' ? dt(G.ph) : 'x + 2 > 5';
    input = `<div class="dl-in"><input class="mono" data-mg="${i}" value="${esc(v.a || '')}" placeholder="${esc(ph)}" autocomplete="off" spellcheck="false" autocapitalize="off" ${done || v.n === '1' ? 'disabled' : ''}>${G.kind === 'unify' ? `<label class="kcheck small"><input type="checkbox" data-mgn="${i}" ${v.n === '1' ? 'checked' : ''} ${done ? 'disabled' : ''}> ${esc(dt('not_unif'))}</label>` : ''}</div>`;
  }
  const fb = done ? `<div class="fb ${r.ok ? 'ok' : 'bad'}"><span class="lab">${r.ok ? esc(dt('right')) : r.empty ? esc(mkt('unanswered')) : esc(dt('wrong'))}</span>${dgBox(r.tip)}${G.solution()}</div>` : '';
  return `<div class="mk-q">${G.body()}${input}${fb}</div>`;
}
const MK_ABC = 'abcdefghij';
function mkTaskHead(k, pts, mark) { return `<header class="mk-th"><span class="xt-n">${MK_ABC[k]})</span>${mark || ''}<span class="mk-pts">${pts === 1 ? esc(mkt('pt1')) : esc(mkt('pts', { n: mkFmt(pts) }))}</span></header>`; }
function mkBadge(p, t) { return `<span class="lxbadge ${p >= t ? 'full' : p > 0 ? 'part' : 'zero'}">${mkFmt(p)} / ${mkFmt(t)}</span>`; }
function mkKhHTML(done) {
  const R = MOCK.res, I = mkKhI(), sc = khSc(I.sc), da = khDef('k2'), db = khDef('k4');
  const sa = { vals: MOCK.kh.va, res: done ? R.kha : null, nm: 'mk' }, sb = { vals: MOCK.kh.vb, res: done ? R.khb : null };
  const a = `<article class="mk-task">${mkTaskHead(0, MK_KH.a, done ? mkBadge(R.khA, MK_KH.a) : '')}<h3>${esc(mkt('kh_a'))}</h3>${da.body(I, sa)}<div class="mk-kh" data-mkkh="a">${khFormHTML(da, I, sa)}</div>${done ? `<div class="tex-sol"><span class="lab">${esc(mkt('model'))}</span>${khSVG(khModel(sc))}</div>` : ''}</article>`;
  const bBody = db.body(I, sb).replace(/<details class="kh-det">[\s\S]*?<\/details>/, '');
  const b = `<article class="mk-task">${mkTaskHead(1, MK_KH.b, done ? mkBadge(R.khB, MK_KH.b) : '')}<h3>${esc(mkt('kh_b'))}</h3><div class="mk-kh" data-mkkh="b">${bBody}</div>${done ? `${khClozeFb(db, sb)}<div class="tex-sol"><span class="lab">${esc(mkt('model'))}</span>${db.sol(I).html}</div>` : ''}</article>`;
  return a + b;
}
function renderMock() {
  const root = document.getElementById('mock'); if (!root) return;
  if (MOCK.phase !== 'start' && (!MOCK.gens || !exById(MOCK.hoare) || !MOCK.kh || !khSc(MOCK.kh.sc))) MOCK.phase = 'start';
  if (MOCK.phase === 'run' && MOCK.ends && Date.now() > MOCK.ends) { MOCK.timeup = true; mkSetupLX(); mkSubmit(); return; }
  const tasksDe = lang === 'de' ? 'Klausuraufgaben' : 'exam tasks';
  if (MOCK.phase === 'start') {
    const what = {
      ana: `${dt('t_java')} (2) + 2 ${tasksDe}`, hoare: mkt('hoare_prog'), kh: `${mkt('kh_a')} + ${mkt('kh_b')}`,
      prog: `${dt('t_jtree')} (2) + 3 ${tasksDe}`, haskell: `${dt('t_htype')} (2) + 3 ${tasksDe}`, prolog: `${dt('t_unify')} (2) + 2 ${tasksDe}` };
    root.innerHTML = `<div class="mk-start">
      <div class="mk-compose"><h2>${esc(mkt('compose'))}</h2><ol>${MK_PARTS.map(([p, n, w, sk]) => `<li>${skHTML(sk)} <b>${esc(mkN(n))}</b> · ${esc(mkt('pts_h', { n: w }))} · ${esc(what[p])}</li>`).join('')}</ol>
      <p class="small muted">${esc(mkt('weights'))}</p></div>
      <label class="kcheck"><input type="checkbox" data-mtimed="1" ${MOCK.timed ? 'checked' : ''}> ${esc(mkt('timed', { m: 120 }))}</label>
      <p class="small muted">${esc(mkt('rules'))}</p>
      <div class="row"><button type="button" class="btn primary" data-mact="start">${esc(mkt('start'))}</button></div></div>`;
    return;
  }
  const done = MOCK.phase === 'done', R = MOCK.res, max = mkMax();
  let html = '';
  MK_PARTS.forEach(([p, name, w, sk], pi) => {
    let body = '', k = 0;
    if (p === 'hoare') {
      const ex = exById(MOCK.hoare), H = done ? R.hoare : null;
      body += `<article class="mk-task">${mkTaskHead(k++, kTotal(ex), done ? mkBadge(H.pts, H.total) : '')}<h3>${esc(mkt('hoare_prog'))}: ${esc(L(ex.title))}</h3>${syntaxHTML(ex)}<div class="kpaper mk-kp">${hoarePaperHTML(ex, MOCK.hv, done, H)}</div></article>`;
    }
    if (p === 'kh') body += mkKhHTML(done);
    MOCK.gens.forEach((x, i) => { if (x.part !== p) return; const r = done ? R.gres[i] : null;
      body += `<article class="mk-task">${mkTaskHead(k++, 1, done ? mkBadge(r.ok ? 1 : 0, 1) : '')}<h3>${esc(dt('t_' + x.g))}</h3>${mkGenHTML(i, done)}</article>`; });
    LX.mock.tasks.forEach(t => { if (mkPartOf(t.id) !== p) return; const kk = k++;
      body += taskHTML('mock', t, kk).replace(/(id|for|name)="(xt|lx)-/g, '$1="mk$2-').replace(/<span class="xt-n">[^<]*<\/span>/, `<span class="xt-n">${MK_ABC[kk]})</span>`); });
    const pp = done ? `${mkFmt(R.sp[p])} / ${w}` : mkt('pts_h', { n: w });
    html += `<section class="mk-part" id="mk-part-${p}"><h2><span>${esc(mkt('exam_task', { n: pi + 1 }))}</span> ${skHTML(sk)}${esc(mkN(name))}<em>${esc(pp)}</em></h2>${body}</section>`;
  });
  let head;
  if (done) {
    const q = R.P / R.M, g = mkGrade(q), ok = q >= 0.5 - 1e-9;
    const tips = [];
    R.gres.forEach(r => r.tip && tips.push(r.tip));
    if (R.hoare.invTip) tips.push(R.hoare.invTip); if (R.hoare.varTip) tips.push(R.hoare.varTip);
    LX.mock.tasks.forEach(t => { const r = ST.LX.mock.r[t.id]; if (!r) return; if (r.tip) tips.push(r.tip); (r.items || []).forEach(it => it.tip && tips.push(it.tip)); });
    [...(R.kha || []), ...(R.khb || [])].forEach(x => x.tip && tips.push(x.tip));
    const seen = new Set(), uniq = tips.filter(tp => { const kk = stTipKey(tp); if (seen.has(kk)) return false; seen.add(kk); return true; });
    head = `<div class="mk-result">
      ${MOCK.timeup ? `<div class="fb info">${esc(mkt('timeup'))}</div>` : ''}
      <div class="mk-res-top"><div><span class="mk-gl">${esc(mkt('grade'))}</span><b class="mk-grade ${ok ? 'ok' : 'bad'}">${g}</b><span class="mk-pass ${ok ? 'ok' : 'bad'}">${esc(mkt(ok ? 'passed' : 'failed'))}</span></div>
        <div class="mk-res-sc"><b>${esc(mkt('score', { p: mkFmt(R.P), t: R.M, q: Math.round(q * 100) }))}</b><span class="small muted">${esc(mkt('grade_note'))}</span></div></div>
      <div class="mk-bars">${MK_PARTS.map(([p, name, w], i) => `<div class="mk-bar"><span>${i + 1} · ${esc(mkN(name))}</span><i><b style="width:${Math.round(R.sp[p] / w * 100)}%"></b></i><em>${mkFmt(R.sp[p])} / ${w}</em></div>`).join('')}</div>
      <div class="mk-errs"><h3>${esc(mkt('errs'))}</h3>${uniq.length ? uniq.slice(0, 12).map(dgBox).join('') : `<p class="muted">${esc(mkt('errs_none'))}</p>`}</div>
      <div class="row"><button type="button" class="btn primary" data-mact="new">${esc(mkt('new'))}</button><a class="btn" href="#progress">${esc(mkt('weak'))}</a></div></div>
      <h2 class="mk-review">${esc(mkt('review'))}</h2>`;
  } else {
    head = `<div class="mk-bar-top"><span class="badge">${esc(mkt('pts', { n: MK_PARTS.reduce((a, x) => a + x[2], 0) }))}</span>${MOCK.ends ? `<span class="kclock"><span id="mk-clock">–</span> ${esc(mkt('left'))}</span>` : ''}
      <span class="mk-jump">${MK_PARTS.map(([p, n, w, sk], i) => `<a href="#mock" data-mjump="${p}" title="${esc(mkN(n))}">${skHTML(sk)}${i + 1}<span class="mk-jn"> · ${esc(mkN(n))}</span></a>`).join('')}</span>
      <button type="button" class="btn primary" data-mact="submit">${esc(mkt('submit'))}</button></div>
      ${mkConfirm ? `<div class="fb info mk-confirm">${esc(mkt('submit_q'))} <span class="row"><button type="button" class="btn primary" data-mact="confirm">${esc(mkt('confirm'))}</button><button type="button" class="btn" data-mact="cancel">${esc(mkt('cancel'))}</button></span></div>` : ''}`;
  }
  root.innerHTML = `<div class="mk ${done ? 'mk-done' : 'mk-run'}">${head}${html}${done ? '' : `<div class="row mk-end"><button type="button" class="btn primary" data-mact="submit">${esc(mkt('submit'))}</button></div>`}</div>`;
  if (done) root.querySelectorAll('input, textarea, select, .kh-chip, .lxpar-btn').forEach(el => { if (!el.closest('.mk-result')) el.disabled = true; });
  else mkArm();
}
/* class hierarchy inside the practice exam: same form as on the page, no feedback before handing in */
function mkKhEvent(e) {
  const box = e.target.closest('[data-mkkh]'); if (!box || MOCK.phase !== 'run') return false;
  const t = e.target, va = MOCK.kh.va;
  if (box.dataset.mkkh === 'b') { const g = t.closest('[data-xf]'); if (!g || e.type === 'click') return !!g; MOCK.kh.vb[g.dataset.xf] = g.value; mkSave(); return true; }
  const ub = t.closest('[data-khu]');
  if (ub && e.type === 'click') { const U = va.u || (va.u = {}), n = ub.dataset.khu, p = ub.dataset.p, a = U[n] || (U[n] = []), i = a.indexOf(p); if (i >= 0) a.splice(i, 1); else a.push(p); ub.setAttribute('aria-pressed', String(i < 0)); }
  else if (e.type === 'click') return false;
  else if (t.dataset.khnm) { (va.nm = va.nm || {})[t.dataset.khnm] = t.value; t.classList.toggle('bad', !!t.value.trim() && !khNameOk(t.value)); mkSave(); const live = box.querySelector('[data-khlive]'); if (live) live.innerHTML = khLiveHTML(khSc(MOCK.kh.sc), va); if (e.type === 'change') renderMock(); return true; }
  else if (t.dataset.khk) (va.k = va.k || {})[t.dataset.khk] = t.value;
  else if (t.dataset.kha !== undefined) (va.a = va.a || {})[t.dataset.kha] = t.value;
  else if (t.dataset.khm !== undefined) (va.m = va.m || {})[t.dataset.khm] = t.value;
  else if (t.dataset.khv) va.vis = t.dataset.khv;
  else return false;
  mkSave();
  const live = box.querySelector('[data-khlive]'); if (live) live.innerHTML = khLiveHTML(khSc(MOCK.kh.sc), va);
  return true;
}
function initMock() {
  const root = document.getElementById('mock'); if (!root) return;
  root.addEventListener('click', e => {
    if (mkKhEvent(e)) return;
    const o = e.target.closest('[data-mopt]');
    if (o) { if (MOCK.phase !== 'run') return; const [i, k] = o.dataset.mopt.split(':'); MOCK.gv[i] = { a: k }; mkSave(); root.querySelectorAll(`[data-mopt^="${i}:"]`).forEach(b => { const on = b.dataset.mopt === o.dataset.mopt; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); }); return; }
    const j = e.target.closest('[data-mjump]'); if (j) { e.preventDefault(); const el = document.getElementById('mk-part-' + j.dataset.mjump); if (el) el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' }); return; }
    const b = e.target.closest('[data-mact]');
    if (b) {
      const a = b.dataset.mact;
      if (a === 'start') mkStart();
      else if (a === 'submit') { mkConfirm = true; renderMock(); const c = root.querySelector('.mk-confirm'); if (c) { c.scrollIntoView({ block: 'center' }); const cb = c.querySelector('[data-mact="confirm"]'); if (cb) cb.focus({ preventScroll: true }); } }
      else if (a === 'confirm') mkSubmit();
      else if (a === 'cancel') { mkConfirm = false; renderMock(); }
      else if (a === 'new') { MOCK = { v: 2, phase: 'start', timed: MOCK.timed }; mkSave(); renderMock(); window.scrollTo(0, 0); }
      return;
    }
  });
  root.addEventListener('change', e => { if (mkKhEvent(e)) return; const tm = e.target.closest('[data-mtimed]'); if (tm) { MOCK.timed = tm.checked; mkSave(); } });
  const onInput = e => {
    if (e.type === 'input' && e.target.closest('[data-khnm]')) { mkKhEvent(e); return; }
    if (e.target.closest('[data-mkkh]')) return;
    const g = e.target.closest('[data-mg]'); if (g) { const i = g.dataset.mg; MOCK.gv[i] = Object.assign(MOCK.gv[i] || {}, { a: g.value }); mkSave(); return; }
    const n = e.target.closest('[data-mgn]'); if (n) { const i = n.dataset.mgn; MOCK.gv[i] = Object.assign(MOCK.gv[i] || {}, { n: n.checked ? '1' : '' }); const inp = root.querySelector(`[data-mg="${i}"]`); if (inp) inp.disabled = n.checked; mkSave(); return; }
    if (MOCK.phase !== 'run') return;
    if (e.target.closest('[data-lx="mock"]')) { handleLXInput(e); MOCK.lxv = ST.LX.mock.v; mkSave(); return; }
    const k = e.target.closest('[data-k]'); if (k && MOCK.hv) { MOCK.hv[k.dataset.k] = k.value; mkSave(); }
  };
  root.addEventListener('input', onInput); root.addEventListener('change', onInput);
  if (MOCK.phase !== 'start' && MOCK.gens) mkSetupLX();
}
