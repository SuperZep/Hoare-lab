/* ================= quick extras: report a task, installable app, printable exam ================= */
const XT = {
  de: { report: 'Aufgabe melden', report_t: 'Fehler oder Unklarheit in dieser Aufgabe melden (öffnet GitHub)', install: 'Als App installieren', install_ios: 'Auf dem iPhone: Teilen-Symbol, dann „Zum Home-Bildschirm“.', installed: 'Als App installiert · funktioniert auch offline', offline: 'Offline: Die Seite läuft aus dem Speicher.',
        pr_kicker: 'Klausur · zum Ausdrucken', pr_title: 'Probeklausur auf Papier', pr_lede: 'Eine Probeklausur mit den sechs Aufgaben der echten Klausur (120 Punkte) zum Ausdrucken oder als PDF. Die Lösungen kommen auf eigene Seiten am Ende.',
        pr_parts: 'Teile', pr_hoare: 'Programm für den Hoare-Kalkül', pr_sol: 'Lösungen anhängen', pr_print: 'Drucken oder als PDF speichern', pr_note: 'Tipp: Im Druckdialog „Als PDF speichern“ wählen. Kopf- und Fußzeilen des Browsers am besten ausschalten.',
        pr_head: 'Probeklausur Programmierung', pr_sub: 'Übungsklausur aus dem Hoare Lab, keine Originalklausur der RWTH', pr_name: 'Name', pr_time: 'Bearbeitungszeit: {m} Minuten', pr_pts: 'Punkte', pr_sum: 'Summe', pr_task: 'Aufgabe', pr_sols: 'Lösungen',
        pr_inv: 'Invariante', pr_var: 'Variante', pr_fill: 'Ergänzen Sie die fehlenden Zusicherungen, die Schleifeninvariante und den Nachweis der Terminierung mit einer Variante.', pr_term: 'Terminierung', pr_notu: 'nicht unifizierbar', pr_ans: 'Antwort', pr_blocked: 'Das Drucken ist in dieser Vorschau gesperrt. Auf der öffentlichen Seite funktioniert es:', pr_open: 'Öffentliche Seite öffnen ↗', pr_tasks: 'Aufgaben', pr_variant: 'Zusammenstellung {n}', pr_other: '↻ Andere Zusammenstellung', pr_kh_a: 'Entwerfen Sie unter Berücksichtigung der Prinzipien der Datenkapselung eine geeignete Klassenhierarchie für die oben beschriebenen Klassen. Fassen Sie Gemeinsamkeiten in geeigneten Oberklassen oder Interfaces zusammen und markieren Sie Klassen als abstract, wo es sinnvoll ist. Notieren Sie keine Konstruktoren und keine Selektoren.', pr_kh_note: 'Notation: Kasten mit Name, Attributen und Methoden; «abstract», «interface»; − für private, + für alle anderen; Pfeil von B nach A, wenn A Oberklasse oder Interface von B ist; anderer Pfeil, wenn B Objekte vom Typ A benutzt.', pr_kh_b: 'Schreiben Sie in Java die folgende Methode. Gehen Sie davon aus, dass es zu allen Attributen Selektoren gibt. Das Array ist nicht null und enthält kein null.', pr_kh_t: 'Entwurf', pr_kh_tb: 'Methode',
        pf_h: 'Wer übt?', pf_txt: 'Teilen sich mehrere Personen diesen Computer? Mit Profilen hat jede und jeder eigenen Fortschritt: Täglich, Statistik, Übungen, Probeklausur und Wochenplan.', pf_first: 'Wie heißt du? Dein bisheriger Fortschritt kommt in dieses Profil.', pf_name: 'Name', pf_create: 'Profil anlegen', pf_now: 'Es übt: {n}', pf_switch: 'Wechseln zu', pf_new: 'Neues Profil', pf_add: 'Anlegen und wechseln', pf_del: 'Profil {n} löschen', pf_del_q: 'Profil {n} mit allem Fortschritt löschen? Klicke zur Bestätigung noch einmal.', pf_note: 'Profile bleiben nur in diesem Browser und haben kein Passwort: Wer am Computer sitzt, kann wechseln. Für ein anderes Gerät gibt es den Übertragungscode in Täglich.', pf_exists: 'Diesen Namen gibt es schon.', pf_short: 'Profil: {n}' },
  en: { report: 'Report this task', report_t: 'Report a mistake or something unclear in this task (opens GitHub)', install: 'Install as an app', install_ios: 'On iPhone: tap Share, then “Add to Home Screen”.', installed: 'Installed as an app · works offline too', offline: 'Offline: the page is running from storage.',
        pr_kicker: 'Exam · printable', pr_title: 'Practice exam on paper', pr_lede: 'A practice exam with the six tasks of the real exam (120 points) to print or save as PDF. The solutions come on separate pages at the end.',
        pr_parts: 'Parts', pr_hoare: 'Program for Hoare logic', pr_sol: 'Append solutions', pr_print: 'Print or save as PDF', pr_note: 'Tip: choose “Save as PDF” in the print dialog. It is best to switch off the browser’s headers and footers.',
        pr_head: 'Practice exam Programmierung', pr_sub: 'Practice exam from Hoare Lab, not an original RWTH exam', pr_name: 'Name', pr_time: 'Working time: {m} minutes', pr_pts: 'Points', pr_sum: 'Total', pr_task: 'Task', pr_sols: 'Solutions',
        pr_inv: 'Invariant', pr_var: 'Variant', pr_fill: 'Fill in the missing assertions, the loop invariant and the termination proof with a variant.', pr_term: 'Termination', pr_notu: 'not unifiable', pr_ans: 'Answer', pr_blocked: 'Printing is blocked in this preview. It works on the public site:', pr_open: 'Open the public site ↗', pr_tasks: 'Tasks', pr_variant: 'Selection {n}', pr_other: '↻ Another selection', pr_kh_a: 'Taking the principles of encapsulation into account, design a suitable class hierarchy for the classes described above. Put shared features into suitable superclasses or interfaces and mark classes as abstract where it makes sense. Do not write down constructors or selectors.', pr_kh_note: 'Notation: a box with name, attributes and methods; «abstract», «interface»; − for private, + for everything else; an arrow from B to A if A is the superclass or an interface of B; another arrow if B uses objects of type A.', pr_kh_b: 'Write the following method in Java. Assume that there are selectors for all attributes. The array is not null and contains no null.', pr_kh_t: 'Design', pr_kh_tb: 'Method',
        pf_h: 'Who is practising?', pf_txt: 'Do several people share this computer? With profiles everyone has their own progress: Daily, statistics, exercises, practice exam and week plan.', pf_first: 'What is your name? Your progress so far goes into this profile.', pf_name: 'Name', pf_create: 'Create profile', pf_now: 'Practising: {n}', pf_switch: 'Switch to', pf_new: 'New profile', pf_add: 'Create and switch', pf_del: 'Delete profile {n}', pf_del_q: 'Delete profile {n} with all its progress? Click again to confirm.', pf_note: 'Profiles stay only in this browser and have no password: whoever sits at the computer can switch. For another device there is the transfer code in Daily.', pf_exists: 'This name already exists.', pf_short: 'Profile: {n}' }
};
const xt = (k, rep) => { let s = XT[lang][k] ?? XT.de[k] ?? k; if (rep) for (const r in rep) s = s.split('{' + r + '}').join(rep[r]); return s; };
const xL = o => (o && typeof o === 'object' && !Array.isArray(o)) ? (o[lang] ?? o.de) : o;
const PUBLIC_URL = 'https://superzep.github.io/Hoare-lab/';
/* TI Lab and EIDI Lab are separate sites: subfolders on GitHub Pages, their own artifacts on claude.ai */
const LAB_ARTIFACT = { ti: 'https://claude.ai/artifact/P3CDzrrfpCkMP15BoB8y1B', eidi: 'https://claude.ai/artifact/KGkvY7eWuyiLJPuGo4QtC8' };
if (!/(github\.io|localhost)$/.test(location.hostname)) document.querySelectorAll('a[data-lab]').forEach(a => { a.href = LAB_ARTIFACT[a.dataset.lab]; a.target = '_blank'; a.rel = 'noopener'; });
const inPreview = () => { try { return !!(window.claude && typeof window.claude.use === 'function') && !/github\.io$/.test(location.hostname); } catch (e) { return false; } };

/* ---------- report a task (GitHub issue, prefilled) ---------- */
function reportURL(ctx) {
  const title = `[${ctx.area}] ${ctx.id}${ctx.name ? ' · ' + ctx.name : ''}`;
  const lines = [
    lang === 'de' ? '**Was ist falsch oder unklar?**' : '**What is wrong or unclear?**', '', '', '',
    '---', `Bereich / area: ${ctx.area}`, `Aufgabe / task: ${ctx.id}${ctx.name ? ' (' + ctx.name + ')' : ''}`,
    ctx.answer ? `Meine Antwort / my answer: \`${String(ctx.answer).replace(/\s*\n\s*/g, ' / ').slice(0, 300).replace(/`/g, "'")}\`` : '',
    `Seite / page: ${PUBLIC_URL}#${ST.view}`, `Sprache / language: ${lang}`, `Datum / date: ${new Date().toISOString().slice(0, 10)}`
  ].filter(x => x !== null);
  return `https://github.com/SuperZep/Hoare-lab/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(lines.join('\n'))}`;
}
function reportLink(ctx) { return `<a class="rep-link" href="${reportURL(ctx)}" target="_blank" rel="noopener" title="${esc(xt('report_t'))}">⚑ ${esc(xt('report'))}</a>`; }

/* ---------- installable app (PWA, only on the public site) ---------- */
let XPROMPT = null;
function pwaOK() { return /github\.io$/.test(location.hostname) || location.hostname === 'localhost'; }
function initPWA() {
  if (!pwaOK()) return;
  try {
    const head = document.head;
    const add = (rel, href, extra) => { const l = document.createElement('link'); l.rel = rel; l.href = href; Object.assign(l, extra || {}); head.appendChild(l); };
    add('manifest', 'manifest.webmanifest'); add('apple-touch-icon', 'apple-touch-icon.png');
    const m = document.createElement('meta'); m.name = 'theme-color'; m.content = '#2C40CF'; head.appendChild(m);
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  } catch (e) {}
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); XPROMPT = e; renderInstall(); });
  addEventListener('appinstalled', () => { XPROMPT = null; renderInstall(); gcEvent('app-installiert'); });
  addEventListener('online', renderInstall); addEventListener('offline', renderInstall);
  renderInstall();
}
function renderInstall() {
  const el = document.getElementById('install-box'); if (!el) return;
  if (!pwaOK()) { el.innerHTML = ''; return; }
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  let h = '';
  if (!navigator.onLine) h += `<span class="inst-off">● ${esc(xt('offline'))}</span> `;
  if (standalone) h += `<span class="inst-ok">✓ ${esc(xt('installed'))}</span>`;
  else if (XPROMPT) h += `<button type="button" class="btn" id="install-btn">⤓ ${esc(xt('install'))}</button>`;
  else if (ios) h += `<span class="small">${esc(xt('install_ios'))}</span>`;
  el.innerHTML = h;
  const b = document.getElementById('install-btn');
  if (b) b.addEventListener('click', async () => { try { XPROMPT.prompt(); await XPROMPT.userChoice; } catch (e) {} XPROMPT = null; renderInstall(); });
}

/* ---------- printable practice exam ---------- */
let PR = { parts: { ana: true, hoare: true, kh: true, prog: true, haskell: true, prolog: true }, hoare: 'k1', sol: true, v: 1 };
const blank = (n = 1, cls = '') => `<div class="pr-blank ${cls}">${'<i></i>'.repeat(n)}</div>`;
function prTask(l, t, no, pts) {
  pts = pts ?? taskMax(t);
  let body = '';
  const code = t.code ? `<pre class="pr-code">${esc(t.code)}</pre>` : '';
  switch (t.type) {
    case 'lines': body = code + blank(t.answer.length); break;
    case 'nums': case 'hval': case 'htype': body = code + t.fields.map(f => `<div class="pr-f"><span class="mono">${esc(xL(f.label))}</span>${blank(1, 'inline')}</div>`).join(''); break;
    case 'mc': body = code + `<ul class="pr-mc">${t.options.map(o => `<li><span class="box"></span><span class="mono">${esc(o)}</span></li>`).join('')}</ul>`; break;
    case 'unify': body = t.pairs.map(([a, b]) => `<div class="pr-f"><span class="mono">${esc(a)} ≟ ${esc(b)}</span>${blank(1, 'inline')}</div>`).join(''); break;
    case 'pquery': body = `<pre class="pr-code">${esc(t.program)}</pre>` + t.queries.map(q => `<div class="pr-f"><span class="mono">?- ${esc(q)}.</span>${blank(1, 'inline')}</div>`).join(''); break;
    case 'pprog': body = blank(6); break;
    case 'self': body = blank(10); break;
    case 'parsons': { const all = lxParAll(t), ord = lxParOrder(t, ''); body = `<ol class="pr-par">${ord.map(i => `<li><span class="mono">${esc(all[i])}</span></li>`).join('')}</ol><p class="small">${esc(lang === 'de' ? 'Richtige Reihenfolge (Zeilennummern)' : 'Correct order (line numbers)')}${t.distract ? esc(lang === 'de' ? '; streichen Sie die Zeilen, die nicht dazugehören' : '; cross out the lines that do not belong') : ''}:</p>` + blank(1); break; }
    case 'gaps': body = `<pre class="pr-code">${esc(t.code).replace(/\{(\d+)\}/g, (_, j) => `<b>[${+j + 1}]</b>`)}</pre><ol class="pr-gapopts">${t.gaps.map((g, i) => `<li>[${i + 1}] ${lxGapOpts(t, i).map(o => `<span class="box"></span><span class="mono">${esc(o)}</span>`).join(' ')}</li>`).join('')}</ol>`; break;
  }
  return `<section class="pr-task"><h3><span>${esc(no)}</span> ${esc(xL(t.title))}<em>${pts} ${esc(xt('pr_pts'))}</em></h3><p>${esc(xL(t.q))}</p>${body}</section>`;
}
function prSol(l, t, no) {
  let a = '';
  switch (t.type) {
    case 'lines': a = `<pre class="pr-code">${esc(t.answer.join('\n'))}</pre>`; break;
    case 'nums': case 'hval': case 'htype': a = t.fields.map(f => `<div class="pr-f"><span class="mono">${esc(xL(f.label))}</span> <b class="mono">${esc(Array.isArray(f.a) ? f.a[0] : f.a)}</b></div>`).join(''); break;
    case 'mc': a = `<p><b class="mono">${esc(t.options[t.ok])}</b></p>`; break;
    case 'unify': a = t.pairs.map(([x, y]) => { const r = PL.refUnifier(x, y); return `<div class="pr-f"><span class="mono">${esc(x)} ≟ ${esc(y)}</span> <b class="mono">${esc(r === null ? xt('pr_notu') : '{ ' + r + ' }')}</b></div>`; }).join(''); break;
    case 'pquery': a = t.queries.map(q => `<div class="pr-f"><span class="mono">?- ${esc(q)}.</span> <b class="mono">${esc((expectedAnswers(t.program, q) || []).join(' ; '))}</b></div>`).join(''); break;
    case 'pprog': case 'self': a = `<pre class="pr-code">${esc(t.model)}</pre>`; break;
    case 'parsons': a = `<pre class="pr-code">${esc(t.lines.join('\n'))}</pre>`; break;
    case 'gaps': a = `<pre class="pr-code">${esc(t.code.replace(/\{(\d+)\}/g, (_, j) => t.gaps[+j][0]))}</pre>`; break;
  }
  return `<section class="pr-task sol"><h3><span>${esc(no)}</span> ${esc(xL(t.title))}</h3>${a}${t.expl ? `<p class="pr-expl">${esc(xL(t.expl))}</p>` : ''}</section>`;
}
function prHoare(ex, no, sol, pts) {
  const b = kBlankLines(ex), c = compile(ex);
  const line = (l, i, blankIt) => l.k === 'a'
    ? `<div class="pr-ln a" style="--ind:${l.ind || 0}">${blankIt ? '⟨<span class="pr-gap"></span>⟩' : '⟨' + esc(l.s) + '⟩'}</div>`
    : `<div class="pr-ln" style="--ind:${l.ind || 0}">${esc(l.s)}</div>`;
  const A = b.A.map((l, i) => line(l, i, !sol && b.aIdx.includes(i))).join('');
  const V = b.V.map((l, i) => line(l, i, !sol && b.vIdx.includes(i))).join('');
  pts = pts ?? kTotal(ex);
  return `<section class="pr-task ${sol ? 'sol' : ''}"><h3><span>${esc(no)}</span> Hoare-Kalkül: ${esc(xL(ex.title))}${sol ? '' : `<em>${pts} ${esc(xt('pr_pts'))}</em>`}</h3>
    ${sol ? '' : `<p>${esc(xt('pr_fill'))}</p>`}
    <div class="pr-prog">${A}</div>
    <div class="pr-f"><span>${esc(xt('pr_inv'))}:</span>${sol ? ` <b class="mono">⟨${esc(pr(c.inv))}⟩</b>` : blank(1, 'inline')}</div>
    <div class="pr-f"><span>${esc(xt('pr_var'))}:</span>${sol ? ` <b class="mono">V = ${esc(pr(c.variant))}</b>` : blank(1, 'inline')}</div>
    <h4>${esc(xt('pr_term'))}</h4><div class="pr-prog">${V}</div></section>`;
}
/* the same six tasks as the practice exam; subtask points are the task's points split by size */
function prCompose() {
  const r = dRng(PR.v * 7919 + 13), pick = (arr, n) => dShuffle(arr, r).slice(0, n);
  const sc = KH_POOL[(PR.v - 1) % KH_POOL.length];
  return { ana: pick(['j1', 'j2', 'j3', 'j4', 'j7'], 2), prog: [...pick(['j5', 'j6'], 1), 'j9', ...pick(['j10', 'j11'], 1), 'j8'], haskell: [...pick(['h1', 'h2'], 1), ...pick(['h3', 'h4', 'h5'], 1), ...pick(['h7', 'h8', 'h9'], 1), 'h6'], prolog: ['p1', ...pick(['p2', 'p3'], 1), ...pick(['p4', 'p5', 'p6'], 1)], kh: sc.id };
}
function prSplit(total, raws) { const sum = raws.reduce((a, b) => a + b, 0) || 1; const out = raws.map(x => Math.max(1, Math.round(x / sum * total))); out[out.length - 1] += total - out.reduce((a, b) => a + b, 0); return out; }
function prKh(sc, sol) {
  const b = sc.b, txt = `<ul class="pr-kh-text">${sc.text.map(([m]) => `<li>${esc(xL(m))}</li>`).join('')}</ul>`;
  if (!sol) return `<section class="pr-task pr-free"><p>${esc(xL(sc.title))}.</p>${txt}<h3><span>a)</span> ${esc(xt('pr_kh_t'))}<em>${MK_KH.a} ${esc(xt('pr_pts'))}</em></h3><p>${esc(xt('pr_kh_a'))}</p><p class="small">${esc(xt('pr_kh_note'))}</p><p class="small">${esc(lang === 'de' ? 'Verwenden Sie die Namen: ' : 'Use the names: ')}<span class="mono">${sc.items.map(i => esc(i.n)).join(', ')}</span></p><div class="pr-box"></div></section>
    <section class="pr-task"><h3><span>b)</span> ${esc(xt('pr_kh_tb'))}<em>${MK_KH.b} ${esc(xt('pr_pts'))}</em></h3><p>${esc(xL(b.task))} ${esc(xt('pr_kh_b'))}</p><pre class="pr-code">${esc(b.sig)} { … }</pre>${blank(12)}</section>`;
  const code = b.code.map(l => l.replace(/\{(\d)\}/g, (_, j) => b.gaps[+j][0])).join('\n');
  return `<section class="pr-task sol"><h3><span>a)</span> ${esc(xt('pr_kh_t'))}</h3>${khSVG(khModel(sc))}</section><section class="pr-task sol"><h3><span>b)</span> ${esc(xt('pr_kh_tb'))}</h3><pre class="pr-code">${esc(code)}</pre></section>`;
}
function renderPrint() {
  const root = document.getElementById('printexam'); if (!root) return;
  const C = prCompose(), sheet = [], sols = [], ptsRows = [];
  const T = id => mkTask(id);
  MK_PARTS.forEach(([p, name, w], pi) => {
    if (!PR.parts[p]) return;
    const no = pi + 1, head = `<h2 class="pr-ah">${esc(xt('pr_task'))} ${no} · ${esc(mkN(name))}<em>${w} ${esc(xt('pr_pts'))}</em></h2>`;
    const S = [head], L2 = [head];
    if (p === 'hoare') { const ex = EXAM.find(e => e.id === PR.hoare) || EXAM[0]; S.push(prHoare(ex, '', false, w)); L2.push(prHoare(ex, '', true)); }
    else if (p === 'kh') { const sc = khSc(C.kh); S.push(prKh(sc, false)); L2.push(prKh(sc, true)); }
    else {
      const ts = C[p].map(T).filter(x => x[1]), pts = prSplit(w, ts.map(([, t]) => taskMax(t)));
      ts.forEach(([l, t], i) => { S.push(prTask(l, t, 'abcdefg'[i] + ')', pts[i])); L2.push(prSol(l, t, 'abcdefg'[i] + ')')); });
    }
    sheet.push(`<div class="pr-aufgabe">${S.join('')}</div>`); sols.push(`<div class="pr-aufgabe">${L2.join('')}</div>`); ptsRows.push([no, mkN(name), w]);
  });
  const total = ptsRows.reduce((s, r) => s + r[2], 0), minutes = total;
  const cover = `<header class="pr-cover"><div><h2>${esc(xt('pr_head'))}</h2><p>${esc(xt('pr_sub'))} · ${esc(xt('pr_variant', { n: PR.v }))} · ${esc(xt('pr_time', { m: minutes }))}</p></div><div class="pr-name">${esc(xt('pr_name'))}: <span></span></div></header>
    <table class="pr-pts"><thead><tr><th>${esc(xt('pr_task'))}</th><th></th><th>${esc(xt('pr_pts'))}</th><th>✓</th></tr></thead><tbody>${ptsRows.map(r => `<tr><td>${r[0]}</td><td>${esc(r[1])}</td><td>${r[2]}</td><td></td></tr>`).join('')}<tr class="sum"><td></td><td>${esc(xt('pr_sum'))}</td><td>${total}</td><td></td></tr></tbody></table>`;
  const ctrl = `<div class="pr-ctrl">
      <fieldset><legend>${esc(xt('pr_tasks'))}</legend>${MK_PARTS.map(([k, n], i) => `<label class="kcheck"><input type="checkbox" data-pp="${k}" ${PR.parts[k] ? 'checked' : ''}> ${i + 1} · ${esc(mkN(n))}</label>`).join('')}</fieldset>
      <label class="f"><span>${esc(xt('pr_hoare'))}</span><select data-ph="1">${EXAM.map(e => `<option value="${e.id}" ${PR.hoare === e.id ? 'selected' : ''}>${esc(xL(e.title))}</option>`).join('')}</select></label>
      <button type="button" class="btn" data-pother="1">${esc(xt('pr_other'))}</button>
      <label class="kcheck"><input type="checkbox" data-ps="1" ${PR.sol ? 'checked' : ''}> ${esc(xt('pr_sol'))}</label>
      ${inPreview() ? `<p class="small">${esc(xt('pr_blocked'))} <a href="${PUBLIC_URL}#print" target="_blank" rel="noopener">${esc(xt('pr_open'))}</a></p>` : `<button type="button" class="btn primary" data-pprint="1">🖶 ${esc(xt('pr_print'))}</button>`}
      <p class="small muted">${esc(xt('pr_note'))}</p></div>`;
  root.innerHTML = ctrl + `<div class="pr-sheet">${cover}${sheet.join('')}${PR.sol ? `<div class="pr-solpart"><h2>${esc(xt('pr_sols'))}</h2>${sols.join('')}</div>` : ''}</div>`;
}
function initPrint() {
  const root = document.getElementById('printexam'); if (!root) return;
  root.addEventListener('change', e => {
    const p = e.target.closest('[data-pp]'); if (p) PR.parts[p.dataset.pp] = p.checked;
    if (e.target.closest('[data-ph]')) PR.hoare = e.target.value;
    if (e.target.closest('[data-ps]')) PR.sol = e.target.checked;
    renderPrint();
  });
  root.addEventListener('click', e => { if (e.target.closest('[data-pother]')) { PR.v++; renderPrint(); return; } if (e.target.closest('[data-pprint]')) { gcEvent('probeklausur-gedruckt'); try { window.print(); } catch (err) {} } });
}

/* ---- anonymous visit counter (GoatCounter: no cookies, no personal data) ----
   Loaded only on the public site, never in the claude.ai artifact or locally.
   Hash routes are counted as pages (/#daily, /#mock …); an #import code is never sent. */
function gcPath() {
  const h = location.hash.slice(1), v = h.startsWith('import=') ? 'import' : (h.split(/[?&=]/)[0] || 'plan');
  return '/#' + v;
}
/* a few anonymous actions, counted as events: only the name of the action, never answers, scores or codes */
const GC_Q = [];
function gcEvent(name) {
  try {
    if (!/\.github\.io$/.test(location.hostname)) return;
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'ev-' + name, title: name, event: true });
    else if (GC_Q.length < 20) GC_Q.push(name);
  } catch (e) {}
}
function initCounter() {
  if (!/\.github\.io$/.test(location.hostname)) return;
  try {
    window.goatcounter = { no_onload: true };
    let last = null;
    const count = () => { const p = gcPath(); if (p === last || !window.goatcounter || !window.goatcounter.count) return; last = p; window.goatcounter.count({ path: p }); };
    const s = document.createElement('script');
    s.async = true; s.src = 'https://gc.zgo.at/count.js';
    s.dataset.goatcounter = 'https://hoare-lab.goatcounter.com/count';
    s.onload = () => { count(); window.addEventListener('hashchange', () => setTimeout(count, 0)); GC_Q.splice(0).forEach(gcEvent); };
    document.head.appendChild(s);
  } catch (e) {}
}

/* ---------- local profiles ("Wer übt?"): swap the progress keys in localStorage ---------- */
const PF_KEYS = ['hoarelab-daily', 'hoarelab-stats', 'hoarelab-trees', 'hoarelab-classes', 'hoarelab-mock', 'hoarelab-weeks', 'hoarelab-weekpos', 'hoarelab-files'];
const PFKEY = 'hoarelab-profiles';
let PF = (() => { try { const j = JSON.parse(localStorage.getItem(PFKEY)); if (j && Array.isArray(j.list) && typeof j.cur === 'string') return j; } catch (e) {} return { cur: '', list: [] }; })();
let PFDEL = '';
function pfSave() { try { localStorage.setItem(PFKEY, JSON.stringify(PF)); } catch (e) {} }
const pfClean = s => String(s || '').replace(/\s+/g, ' ').trim().slice(0, 30);
function pfStash(name) { const b = {}; PF_KEYS.forEach(k => { const v = localStorage.getItem(k); if (v !== null) b[k] = v; }); localStorage.setItem('hoarelab-p:' + name, JSON.stringify(b)); }
function pfLoad(name) { let b = {}; try { b = JSON.parse(localStorage.getItem('hoarelab-p:' + name)) || {}; } catch (e) {} PF_KEYS.forEach(k => { if (k in b) localStorage.setItem(k, b[k]); else localStorage.removeItem(k); }); localStorage.removeItem('hoarelab-p:' + name); }
function pfSwitch(name) {
  if (!PF.list.includes(name) || name === PF.cur) return;
  try { pfStash(PF.cur); pfLoad(name); PF.cur = name; pfSave(); gcEvent('profil-gewechselt'); location.reload(); } catch (e) {}
}
function pfHTML() {
  const pending = PFDEL;
  if (!PF.list.length) return `<details class="pf"><summary>${esc(xt('pf_h'))}</summary><p class="small">${esc(xt('pf_txt'))}</p><form class="pf-row" data-pfform="first"><label class="f"><span>${esc(xt('pf_first'))}</span><input name="n" maxlength="30" autocomplete="off" aria-label="${esc(xt('pf_name'))}"></label><button class="btn primary" type="submit">${esc(xt('pf_create'))}</button></form><p class="small muted">${esc(xt('pf_note'))}</p></details>`;
  const others = PF.list.filter(n => n !== PF.cur);
  return `<details class="pf" open><summary>${esc(xt('pf_now', { n: PF.cur }))}</summary>
    ${others.length ? `<div class="pf-row"><span class="small">${esc(xt('pf_switch'))}</span>${others.map(n => `<button type="button" class="btn" data-pfgo="${esc(n)}">${esc(n)}</button><button type="button" class="linkbtn small pf-del" data-pfdel="${esc(n)}" aria-label="${esc(xt('pf_del', { n }))}">✕</button>`).join('')}</div>` : ''}
    ${pending ? `<div class="fb info">${esc(xt('pf_del_q', { n: pending }))}</div>` : ''}
    <form class="pf-row" data-pfform="new"><label class="f"><span>${esc(xt('pf_new'))}</span><input name="n" maxlength="30" autocomplete="off" aria-label="${esc(xt('pf_new'))}"></label><button class="btn" type="submit">${esc(xt('pf_add'))}</button></form>
    <p class="small muted">${esc(xt('pf_note'))}</p></details>`;
}
function renderProfiles() {
  ['pf-progress', 'pf-daily'].forEach(id => { const el = document.getElementById(id); if (!el) return; el.innerHTML = id === 'pf-daily' ? (PF.list.length ? `<p class="small pf-badge">${esc(xt('pf_short', { n: PF.cur }))} · <a href="#progress">${esc(xt('pf_switch'))} …</a></p>` : '') : pfHTML(); });
}
function initProfiles() {
  const prog = document.getElementById('progress'), daily = document.getElementById('daily');
  if (prog && !document.getElementById('pf-progress')) { const d = document.createElement('div'); d.id = 'pf-progress'; prog.parentNode.insertBefore(d, prog); }
  if (daily && !document.getElementById('pf-daily')) { const d = document.createElement('div'); d.id = 'pf-daily'; daily.parentNode.insertBefore(d, daily); }
  const box = document.getElementById('pf-progress'); if (!box) return;
  box.addEventListener('submit', e => {
    const f = e.target.closest('[data-pfform]'); if (!f) return; e.preventDefault();
    const n = pfClean(f.querySelector('input').value); if (!n) return;
    if (PF.list.includes(n)) { f.querySelector('input').setCustomValidity(xt('pf_exists')); f.querySelector('input').reportValidity(); return; }
    if (f.dataset.pfform === 'first') { PF = { cur: n, list: [n] }; pfSave(); renderProfiles(); gcEvent('profil-angelegt'); return; }
    PF.list.push(n); pfSave(); gcEvent('profil-angelegt');
    try { pfStash(PF.cur); PF_KEYS.forEach(k => localStorage.removeItem(k)); PF.cur = n; pfSave(); location.reload(); } catch (err) {}
  });
  box.addEventListener('input', e => { if (e.target.matches('input')) e.target.setCustomValidity(''); });
  box.addEventListener('click', e => {
    const g = e.target.closest('[data-pfgo]'); if (g) { pfSwitch(g.dataset.pfgo); return; }
    const d = e.target.closest('[data-pfdel]');
    if (d) { const n = d.dataset.pfdel; if (PFDEL === n) { try { localStorage.removeItem('hoarelab-p:' + n); } catch (err) {} PF.list = PF.list.filter(x => x !== n); PFDEL = ''; pfSave(); } else PFDEL = n; renderProfiles(); }
  });
  renderProfiles();
}
