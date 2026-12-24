/* Chat Support English Trainer: the trainer screens, ported from the standalone
   version. Content arrives as globals (window.VOCAB, ...) set by bridge.ts;
   progress lives in the shared Store and is synced to the server by account.ts. */
/* eslint-disable */
import { createHelpdesk } from './helpdesk.js'
import { createShift } from './shift.js'

export function createTrainer({ store, track, wordArt, checkTranslation, model, course }) {
const T = (name, props) => { try { track(name, props || {}); } catch (e) { /* ignore */ } };

// ---------- Хранилище ----------
const DEF = { known: {}, again: {}, vocabQuiz: {}, sentences: {}, sentRound: {}, grammar: {}, phrasePractice: {}, phraseChats: {}, interview: {}, roleplay: {}, helpdesk: {}, desk: {}, shift: {}, shiftLog: [], typing: [], exams: [], plan: {}, startDate: null, rate: 0.85 };
let S = store.data;
function ensure() { S = store.data; for (const k in DEF) if (S[k] === undefined) S[k] = JSON.parse(JSON.stringify(DEF[k])); }
function save() { store.save(); }

// ---------- Утилиты ----------
let $app = null;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const norm = s => String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9'$% ]+/g, " ").replace(/\s+/g, " ").trim();
const words = s => norm(s).split(" ").filter(Boolean);
const hasCyr = s => /[а-яё]/i.test(s);
const bar = p => `<div class="bar"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></div>`;
const grade = p => p >= 85 ? "ok" : p >= 60 ? "warn" : "bad";
const allWords = () => VOCAB.flatMap(t => t.words.map(w => ({ en: w[0], ru: w[1], ex: w[2], topic: t.id })));

// ---------- Озвучка и микрофон ----------
let voice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang));
  voice = vs.find(v => /en[-_]US/i.test(v.lang) && /Samantha|Google|Natural|Aria|Jenny/i.test(v.name)) || vs.find(v => /en[-_]US/i.test(v.lang)) || vs[0] || null;
}
if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speak(text, rate) {
  T("pet.listen", { t: String(text).slice(0, 80) });
  if (!("speechSynthesis" in window)) return alert("Ваш браузер не поддерживает озвучку.");
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/___/g, "blank").replace(/–/g, " to "));
  u.lang = "en-US"; if (voice) u.voice = voice; u.rate = rate || S.rate;
  speechSynthesis.speak(u);
}
window.say = (el) => speak(el.getAttribute("data-say"));
const spk = t => `<button class="speak" title="Послушать" data-say="${esc(t)}" onclick="say(this)">🔊</button>`;

const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null;
function startListening(target, btn) {
  if (!SR) { alert("Распознавание речи не поддерживается в этом браузере. Откройте тренажёр в Google Chrome, или напишите ответ текстом."); return; }
  if (rec) { rec.stop(); return; }
  const ta = document.getElementById(target);
  const base = ta.value ? ta.value.trim() + " " : "";
  rec = new SR(); rec.lang = "en-US"; rec.interimResults = true; rec.continuous = true;
  let finalTxt = "";
  rec.onresult = e => {
    let interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (e.results[i].isFinal) finalTxt += e.results[i][0].transcript + " "; else interim += e.results[i][0].transcript;
    }
    ta.value = base + finalTxt + interim;
  };
  rec.onerror = e => { if (e.error === "not-allowed") alert("Нет доступа к микрофону. Разрешите доступ к микрофону в настройках браузера (значок замка в адресной строке)."); };
  rec.onend = () => { rec = null; btn.classList.remove("rec"); btn.innerHTML = "🎙️ Ответить голосом"; };
  rec.start(); btn.classList.add("rec"); btn.innerHTML = "⏹ Остановить запись";
}
window.listen = (target, btn) => startListening(target, btn);
const micBtn = target => `<button class="btn" onclick="listen('${target}', this)">🎙️ Ответить голосом</button>`;

// ---------- Проверка ответов ----------
const COMMON = {
  greet: ["\\b(hi|hello|hey|good (morning|afternoon|evening)|welcome|dear)\\b", "приветствие (Hi / Hello)"],
  name: ["my name is|my name's|(i'm|i am|this is) [a-z]+ (from|with|and|your)", "ваше имя (My name is...)"],
  empathy: ["sorry|apologi[sz]e|understand|inconvenience|frustrat|unfortunate|i hear you", "эмпатия (sorry / I understand)"],
  polite: ["please|could you|would you|may i|kindly|can you", "вежливая просьба (please / could you)"],
  question: ["\\?", "вопрос клиенту (знак ?)"],
  hold: ["wait|moment|minute|second|hold|let me check|i'll check|i will check|checking", "попросить подождать / «проверяю»"],
  closing: ["anything else|other question|further question|more question|feel free|have a (great|nice|good|wonderful|lovely) day", "завершение (Anything else? / Have a great day)"],
  thanks: ["thank|thanks", "благодарность (Thank you)"]
};
function evaluate(text, checks) {
  const t = String(text).toLowerCase().replace(/[’‘`]/g, "'");
  const res = checks.map(c => {
    const [re, label] = typeof c === "string" ? COMMON[c] : c;
    return { label, ok: new RegExp(re, "i").test(t) };
  });
  const passed = res.filter(r => r.ok).length;
  const warnings = [];
  if (hasCyr(text)) warnings.push("В ответе есть русские буквы — пишите только по-английски.");
  if (words(text).length < 4) warnings.push("Ответ слишком короткий.");
  if (/^[a-z]/.test(String(text).trim())) warnings.push("Начинайте предложение с заглавной буквы — так выглядит профессиональнее.");
  let score = pct(passed, res.length);
  if (hasCyr(text)) score = Math.round(score * 0.5);
  if (words(text).length < 4) score = Math.min(score, 30);
  return { res, score, warnings };
}
function feedbackHTML(ev, model) {
  return `<div><b>Оценка: <span class="tag ${grade(ev.score)}">${ev.score}%</span></b>
  <ul>${ev.res.map(r => `<li class="${r.ok ? "chk-ok" : "chk-no"}">${r.ok ? "✓" : "✗"} ${esc(r.label)}</li>`).join("")}</ul>
  ${ev.warnings.map(w => `<div class="chk-no">⚠️ ${esc(w)}</div>`).join("")}
  ${model ? `<details ${ev.score < 100 ? "open" : ""}><summary>Пример хорошего ответа</summary><div class="row" style="margin-top:6px">${spk(model)}<i>${esc(model)}</i></div></details>` : ""}</div>`;
}
// похожесть фраз (по словам)
function similarity(a, b) {
  const A = words(a), B = words(b); if (!A.length || !B.length) return 0;
  const m = Array(A.length + 1).fill(0).map(() => Array(B.length + 1).fill(0));
  for (let i = 1; i <= A.length; i++) for (let j = 1; j <= B.length; j++) m[i][j] = A[i - 1] === B[j - 1] ? m[i - 1][j - 1] + 1 : Math.max(m[i - 1][j], m[i][j - 1]);
  return Math.round(2 * m[A.length][B.length] / (A.length + B.length) * 100);
}

// ---------- Маршрутизация ----------
const helpdesk = createHelpdesk({ getApp: () => $app, getS: () => S, save, T, esc, pct, grade, bar, spk, evaluate, hasCyr, words });
const shift = createShift({ getApp: () => $app, getS: () => S, save, T, esc, shuffle, pct, grade, spk, evaluate, hasCyr });
const routes = { helpdesk, shift, plan, feed, vocab, phrases, grammar, tools, roleplay, interview, typing, upwork, exam };
function router() {
  if (!$app || !$app.isConnected) return;
  ensure();
  if (rec) rec.stop();
  if (window.closeStory) closeStory();
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const parts = (location.hash.replace(/^#\/?/, "") || "home").split("/");
  const view = parts[0];
  if (!routes[view]) return;
  routes[view](parts.slice(1));
  window.scrollTo(0, 0);
}

// ---------- Прогресс ----------
function stats() {
  const W = allWords();
  const known = W.filter(w => S.known[w.en]).length;
  const gDone = GRAMMAR.filter(g => (S.grammar[g.id] || 0) >= 70).length;
  const rDone = ROLEPLAYS.filter(r => (S.roleplay[r.id] || 0) >= 70).length;
  const iDone = INTERVIEW.filter((q, i) => (S.interview[i] || 0) >= 70).length;
  const pTotal = PLAN.reduce((n, w) => n + w.days.reduce((m, d) => m + d.length, 0), 0);
  const pDone = Object.values(S.plan).filter(Boolean).length;
  const bestTyping = S.typing.length ? Math.max(...S.typing.map(t => t.wpm)) : 0;
  const bestExam = S.exams.length ? Math.max(...S.exams.map(e => e.total)) : null;
  return { W: W.length, known, gDone, rDone, iDone, pTotal, pDone, bestTyping, bestExam };
}
const currentDay = () => course.day();

function tile(href, ico, t, m, p) { return `<a class="tile" href="${href}"><div class="ico">${ico}</div><div class="t">${t}</div><div class="m">${m}</div>${bar(p)}</a>`; }
window.startPlan = () => { course.setDay(0); T("plan.start"); router(); };
window.setRate = v => { S.rate = parseFloat(v); save(); const e = document.getElementById("rateVal"); if (e) e.textContent = v; };
window.speak = t => speak(t);
window.exportProgress = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }));
  a.download = "chat-support-progress.json"; a.click();
};
window.importProgress = inp => {
  const f = inp.files[0]; if (!f) return;
  f.text().then(t => { try { store.replace(JSON.parse(t)); ensure(); router(); alert("Прогресс загружен!"); } catch (e) { alert("Не удалось прочитать файл."); } });
};

// ================= ПЛАН =================
function planTask(w, d, i, t) {
  const k = `${w}-${d}-${i}`, done = !!S.plan[k];
  return `<label><input type="checkbox" ${done ? "checked" : ""} onchange="togglePlan('${k}', this.checked)"><span class="${done ? "done-txt" : ""}">${esc(t)}</span></label>`;
}
window.planHere = n => { if (confirm(`Сделать сегодня днём ${n + 1}? Слова, грамматика и перевод будут на этот день. Отметки сохранятся.`)) { course.setDay(n); router(); } };
/** Ticks a plan task when its lesson is finished. */
function tickTask(text) { PLAN.forEach((w, i) => w.days.forEach((d, j) => d.forEach((t, k) => { if (t === text) S.plan[`${i}-${j}-${k}`] = true; }))); }
window.togglePlan = (k, v) => { S.plan[k] = v; save(); T("plan.task", { k, v }); router(); };
function plan() {
  const cd = currentDay(); const st = stats();
  $app.innerHTML = `<h1>📅 План на 4 недели</h1>
  <p class="sub">1,5–2 часа в день. Отмечайте выполненные задания. Если вы отстали или ушли вперёд, нажмите «Я здесь» у нужного дня. Выполнено: ${st.pDone} из ${st.pTotal}.</p>
  ${bar(pct(st.pDone, st.pTotal))}
  ${cd === null ? `<div class="info" style="margin-top:14px">План ещё не начат. <button class="btn small primary" onclick="startPlan()">Начать сегодня</button></div>` : `<div class="row" style="margin-top:10px"><span class="kbd">Старт: ${S.startDate}</span><button class="btn small" onclick="if(confirm('Начать план заново с сегодняшнего дня? Отметки сохранятся.'))startPlan()">Перезапустить с сегодня</button></div>`}
  ${PLAN.map((w, wi) => `<h2>${w.title}</h2><p class="sub" style="margin-bottom:8px">🎯 ${w.goal}</p><div class="card">
    ${w.days.map((d, di) => `<div class="plan-day ${cd === wi * 7 + di ? "today" : ""}"><div class="d">День ${wi * 7 + di + 1}${cd === wi * 7 + di ? "<br>сегодня" : cd === null ? "" : `<br><button class="day-set" onclick="planHere(${wi * 7 + di})">Я здесь</button>`}</div><div>${d.map((t, ti) => planTask(wi, di, ti, t)).join("")}</div></div>`).join("")}
  </div>`).join("")}
  <div class="tip">💡 <b>Совет:</b> начинайте откликаться на вакансии уже с 3-й недели — ответа от клиента часто приходится ждать несколько дней, а к тому времени вы будете готовы к интервью.</div>`;
}

// ================= ЛЕКСИКА =================
function vocab(p) {
  if (p[0]) return vocabTopic(p[0], p[1] || "cards");
  $app.innerHTML = `<h1>📚 Лексика</h1><p class="sub">120 самых нужных слов и выражений для чат-поддержки, 8 тем. Сначала карточки, потом перевод предложений с правками.</p>
  <div class="grid">${VOCAB.map(t => { const k = t.words.filter(w => S.known[w[0]]).length; const q = S.vocabQuiz[t.id];
    return tile(`#/vocab/${t.id}`, t.icon, t.title, `${k}/${t.words.length} выучено${q !== undefined ? ` · перевод: ${q}%` : ""}`, pct(k, t.words.length)); }).join("")}</div>`;
}
let fc = { topic: null, order: [], i: 0 };
function vocabTopic(id, mode) {
  if (mode === "quiz") mode = "write"; // old links
  const t = VOCAB.find(x => x.id === id); if (!t) return vocab([]);
  const tabs = `<div class="tabs">${[["cards", "🃏 Карточки"], ["list", "📋 Список"], ["write", "✍️ Перевод"]].map(([m, l]) => `<a class="btn ${mode === m ? "on" : ""}" href="#/vocab/${id}/${m}">${l}</a>`).join("")}</div>`;
  const head = `<a class="back" href="#/vocab">← Все темы</a><h1>${t.icon} ${t.title}</h1>${tabs}`;
  if (mode === "list") {
    $app.innerHTML = head + `<div class="card">${t.words.map(w => `<div class="list-item">${spk(w[0])}<div style="flex:1"><span class="en">${esc(w[0])}</span> — ${esc(w[1])}<div class="ru">${esc(w[2])}</div></div>${S.known[w[0]] ? '<span class="tag ok">знаю</span>' : ""}</div>`).join("")}</div>`;
    return;
  }
  if (mode === "write") return sentenceRound(t, head);
  // карточки: сначала невыученные
  if (fc.topic !== id) { fc = { topic: id, order: shuffle(t.words.filter(w => !S.known[w[0]])).concat(shuffle(t.words.filter(w => S.known[w[0]]))), i: 0 }; }
  const w = fc.order[fc.i];
  const k = t.words.filter(x => S.known[x[0]]).length;
  const pos = pct(fc.i + 1, fc.order.length);
  $app.innerHTML = head + `<div class="wordbox"><div class="catbar"><div class="bar"><i style="width:${pos}%"></i></div><span style="left:${pos}%">🐱</span><b>${fc.i + 1}/${fc.order.length}</b></div>
  <div class="flash" id="flash" role="button" tabindex="0" aria-label="Перевернуть карточку" onclick="this.classList.toggle('flipped')" onkeydown="if(event.target===this&&(event.key==='Enter'||event.key===' ')){event.preventDefault();this.click()}"><div class="flash-inner">
    <div class="face"><div class="art">${wordArt(w[0], t.icon)}</div><div class="big">${esc(w[0])}</div><div class="ru">Нажмите, чтобы увидеть перевод</div></div>
    <div class="face back"><div class="big">${esc(w[1])}</div><div class="en">${esc(w[0])}</div><div class="ex">${esc(w[2])}</div></div>
  </div></div>
  <div class="row word-acts">
    <button class="btn" onclick="fcMark(false)">Повторить</button>
    <button class="btn round" aria-label="Послушать" title="Послушать" onclick="speak(${esc(JSON.stringify(w[0] + ". " + w[2]))})">🔊</button>
    <button class="btn primary" onclick="fcMark(true)">Знаю ♡</button>
  </div><p class="center ru">Выучено в этой теме: ${k} из ${t.words.length}</p></div>`;
}
window.fcMark = known => {
  const w = fc.order[fc.i];
  if (known) { S.known[w[0]] = true; delete S.again[w[0]]; const t = VOCAB.find(x => x.words.some(y => y[0] === w[0])); if (t && t.words.every(y => S.known[y[0]])) tickTask(`Лексика: «${t.title}»`); T("pet.word", { w: w[0] }); } else { delete S.known[w[0]]; S.again[w[0]] = true; }
  save(); fc.i = (fc.i + 1) % fc.order.length; router();
};
// Перевод предложений: круги по 10, пока в круге не будет 8 верных.
const ROUND = 10, PASS = 8;
let sFb = null; // разбор последнего ответа: { topic, text, r }
const topicSentences = t => t.words.flatMap(w => ((t.sentences || {})[w[0]] || []).map((s, i) => ({ ...s, id: `${w[0]}#${i}`, word: w[0], tr: w[1] })));
const fits = open => x => (x.g || []).every(id => open.some(g => g.id === id));
const FOCUS = 6; // столько предложений круга — на грамматику дня, остальные на повторение
/** Новый круг: сначала предложения на грамматику дня, потом пройденная грамматика.
 *  Предложения прошлого круга берём, только если других не хватает. */
function newRound(t, n) {
  const { open, focus } = course.grammar(), all = topicSentences(t).filter(fits(open)), st = x => S.sentences[x.id];
  const prev = new Set((S.sentRound[t.id] || { ids: [] }).ids), other = shuffle(all.filter(x => !prev.has(x.id)));
  const rank = l => { const f = l.filter(x => st(x) === 0); return [...f.slice(0, 2), ...l.filter(x => st(x) === undefined), ...f.slice(2), ...l.filter(x => st(x) === 1)]; };
  const today = rank(other.filter(x => (x.g || []).includes(focus.id))), rest = rank(other.filter(x => !(x.g || []).includes(focus.id)));
  const last = shuffle(all.filter(x => prev.has(x.id))).sort((a, b) => (st(a) || 0) - (st(b) || 0));
  const list = [...today.slice(0, FOCUS), ...rest.slice(0, ROUND - Math.min(FOCUS, today.length)), ...today.slice(FOCUS), ...last].slice(0, ROUND);
  return S.sentRound[t.id] = { n, f: focus.id, d: course.day(), ids: shuffle(list).map(x => x.id), res: [] };
}
function grammarNote(open, focus, can, all) {
  const n = can.filter(x => (x.g || []).includes(focus.id)).length;
  return `<details class="card s-gram"><summary>Какие здесь предложения</summary><p>${n ? `Сначала идут предложения на грамматику дня: <a href="#/grammar/${focus.id}">${esc(focus.title)}</a> (${n}). Остальные — на повторение.` : `На грамматику дня (<a href="#/grammar/${focus.id}">${esc(focus.title)}</a>) в этой теме нет предложений, поэтому здесь повторение.`}</p>
  <p>Уже пройдено: ${open.map(g => esc(g.title)).join("; ")}. Открыто предложений: ${can.length} из ${all}. Новые появятся, когда вы дойдёте до следующей грамматики в плане.</p><a class="btn small" href="#/plan">Открыть план</a></details>`;
}
function sentenceRound(t, head) {
  const all = topicSentences(t), byId = Object.fromEntries(all.map(x => [x.id, x]));
  if (!all.length) { $app.innerHTML = head + `<div class="info">Для этой темы пока нет предложений.</div>`; return; }
  const { open, focus } = course.grammar(), can = all.filter(fits(open));
  if (!can.length) { $app.innerHTML = head + grammarNote(open, focus, can, all.length).replace("<details", "<details open"); return; }
  let r = S.sentRound[t.id];
  // Новый день плана или другая грамматика — новый круг; начатый в тот же день продолжаем.
  const stale = r && !(sFb && sFb.topic === t.id) && (r.f !== focus.id || r.res.length >= r.ids.length && r.d !== course.day() || r.ids.some(id => byId[id] && !fits(open)(byId[id])));
  if (!r || stale || r.ids.some(id => !byId[id])) { r = newRound(t, 1); save(); }
  const size = r.ids.length, need = Math.min(PASS, Math.ceil(size * PASS / ROUND)), fb = sFb && sFb.topic === t.id ? sFb : null;
  const learned = can.filter(x => S.sentences[x.id] === 1).length, ok = r.res.filter(Boolean).length;
  const dots = `<div class="sdots" aria-label="Верно ${ok} из ${size}">${r.ids.map((x, i) => `<i class="${r.res[i] === undefined ? (i === r.res.length ? "now" : "") : r.res[i] ? "y" : "n"}">${r.res[i] === undefined ? "" : r.res[i] ? "✓" : "✗"}</i>`).join("")}</div>`;
  const total = `<p class="center ru">Верно переведено в этой теме: ${learned} из ${can.length}</p>${grammarNote(open, focus, can, all.length)}`;
  if (r.res.length >= size && !fb) {
    const passed = ok >= need, wrong = r.ids.filter((x, i) => !r.res[i]).map(id => byId[id]);
    $app.innerHTML = head + `<div class="wordbox">${dots}<div class="card center"><div class="score-big" style="color:var(--${passed ? "ok" : "brand"})">${ok}<span style="font-size:24px;color:var(--muted)"> из ${size}</span></div>
      <p style="margin-top:10px">${passed ? "Получилось! Круг пройден." : `Для зачёта нужно ${need}. В следующем круге будут другие предложения, а эти вернутся позже.`}</p>
      <button class="btn primary block" id="snext" onclick="sentNewRound('${t.id}')">${passed ? "Следующие 10 предложений" : "Ещё один круг ♡"}</button></div>
      ${wrong.length ? `<h2>Повторите перед новым кругом</h2><div class="card">${wrong.map(x => `<div class="list-item">${spk(model(x.en))}<div><div class="en">${esc(model(x.en))}</div><div class="ru">${esc(x.ru)}</div></div></div>`).join("")}</div>` : ""}${total}</div>`;
    return;
  }
  const at = fb ? r.res.length - 1 : r.res.length, x = byId[r.ids[at]];
  $app.innerHTML = head + `<div class="wordbox"><p class="center" style="margin:0 0 4px"><b>Грамматика дня: ${esc(focus.title)}</b></p><p class="center ru" style="margin:0 0 6px">Круг ${r.n}. Нужно ${need} верных из ${size}</p>${dots}
  <div class="card"><div class="ru">Переведите на английский</div><div class="s-ru">${esc(x.ru)}</div>
    ${fb ? sentFeedback(fb) : `<label class="hidden" for="sin">Ваш перевод</label><textarea id="sin" rows="2" lang="en" autocapitalize="sentences" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Напечатайте перевод"></textarea>
    <div id="shint" class="ru hidden" style="margin-top:8px">Слово: <b>${esc(x.word)}</b> (${esc(x.tr)})</div>
    <div class="row" style="margin-top:12px"><button class="btn primary" style="flex:1" onclick="sentCheck('${t.id}')">Проверить</button><button class="btn" onclick="document.getElementById('shint').classList.remove('hidden');document.getElementById('sin').focus()">Подсказка</button></div>`}
  </div>${total}</div>`;
  const ta = document.getElementById("sin");
  if (ta) { ta.focus({ preventScroll: true }); ta.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); sentCheck(t.id); } }); }
  const nb = document.getElementById("snext"); if (nb) nb.focus({ preventScroll: true });
}
function sentFeedback(fb) {
  const c = fb.r, ok = c.ok || fb.forced;
  const marks = { ok: p => esc(p.text), typo: p => `<del>${esc(p.text)}</del> <ins>${esc(p.fix)}</ins>`, bad: p => `<del>${esc(p.text)}</del>${p.fix ? ` <ins>${esc(p.fix)}</ins>` : ""}`, extra: p => `<del>${esc(p.text)}</del>`, miss: p => `<ins>${esc(p.text)}</ins>` };
  const fixed = c.parts.map(p => marks[p.t](p)).join(" ");
  return `<div class="${ok ? "good" : "badbox"}"><b>${fb.forced ? "Засчитано" : c.perfect ? "Верно!" : c.ok ? "Верно, есть мелочь" : "Есть ошибки"}</b>
    <div class="s-you">${esc(fb.text || "—")}</div>
    ${c.perfect || !fb.text ? "" : `<div class="ru">Правки</div><div class="s-fix">${fixed}</div>`}</div>
  ${c.why.length ? `<ul class="s-why">${c.why.map(w => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
  <div class="row s-best">${spk(c.best)}<div><div class="ru">Правильный вариант</div><b>${esc(c.best)}</b></div></div>
  <div class="row"><button class="btn primary" style="flex:1" id="snext" onclick="sentNext()">Дальше</button>${!ok && fb.text && !hasCyr(fb.text) ? `<button class="btn" onclick="sentForce()">Мой ответ тоже верный</button>` : ""}</div>`;
}
window.sentCheck = id => {
  const t = VOCAB.find(x => x.id === id), r = S.sentRound[id], text = document.getElementById("sin").value.trim();
  const x = topicSentences(t).find(s => s.id === r.ids[r.res.length]);
  if (!text) { document.getElementById("shint").classList.remove("hidden"); return document.getElementById("sin").focus(); }
  const c = checkTranslation(text, x.en, x.note);
  r.res.push(c.ok ? 1 : 0); S.sentences[x.id] = c.ok ? 1 : 0; sFb = { topic: id, text, r: c, sid: x.id }; save();
  T("vocab.sentence", { id: x.id, ok: c.ok }); T("pet.answer", { ok: c.ok });
  router();
};
/** Проверка знает не все варианты перевода, поэтому ученик может засчитать свой. Такие ответы видны в аналитике. */
window.sentForce = () => {
  const r = S.sentRound[sFb.topic]; r.res[r.res.length - 1] = 1; S.sentences[sFb.sid] = 1; sFb.forced = true; save();
  T("vocab.sentence_accept", { id: sFb.sid, text: sFb.text.slice(0, 300) }); router();
};
window.sentNext = () => {
  const id = sFb.topic, r = S.sentRound[id], size = r.ids.length; sFb = null;
  if (r.res.length >= size) {
    const p = pct(r.res.filter(Boolean).length, size);
    S.vocabQuiz[id] = Math.max(S.vocabQuiz[id] || 0, p); save();
    T("vocab.round", { topic: id, round: r.n, score: p });
    if (p >= PASS / ROUND * 100) T("vocab.quiz", { topic: id, score: p });
  }
  router();
};
window.sentNewRound = id => {
  const t = VOCAB.find(x => x.id === id), r = S.sentRound[id];
  const passed = r.res.filter(Boolean).length >= r.ids.length * PASS / ROUND;
  newRound(t, passed ? 1 : r.n + 1); save(); router();
};
window.pick = (el, i, j) => { el.parentNode.querySelectorAll(".opt").forEach(o => o.classList.remove("sel")); el.classList.add("sel"); el.parentNode.dataset.sel = j; };

// ================= ФРАЗЫ =================
function phrases(p) {
  if (p[0] === "practice") return phrasePractice(p[1]);
  if (p[0] === "chat") return miniChat(p[1]);
  $app.innerHTML = `<h1>💬 Фразы для чата</h1><p class="sub">Готовые фразы для каждого этапа разговора с клиентом. Учите их наизусть — это 80% вашей работы.</p>
  <div class="info">Порядок хорошего чата: <b>Приветствие → Уточнение → Эмпатия → (Ожидание) → Решение → Завершение</b>.</div>
  <div class="row" style="margin:12px 0"><a class="btn primary" href="#/phrases/practice/all">✍️ Тренировка: перевести с русского</a></div>
  ${PHRASES.map(s => `<h2>${s.title}</h2><div class="tip">💡 ${esc(s.tip)}</div><div class="card">${s.items.map(it => `<div class="list-item">${spk(it[0])}<div><div class="en">${esc(it[0])}</div><div class="ru">${esc(it[1])}</div></div></div>`).join("")}
  <div class="row" style="margin-top:8px"><a class="btn small" href="#/phrases/practice/${s.id}">✍️ Тренировать этот раздел</a></div></div>${chatLinks(s)}`).join("")}`;
}
// ---------- Мини-чаты к главам: ответить клиенту фразой из этой или прошлых глав ----------
const CHAT_PASS = 70;
function chatLinks(s) {
  if (!s.chats || !s.chats.length) return "";
  return `<div class="card mini"><h3>Мини-чаты</h3><p class="ru">Ответьте клиенту фразами из ${PHRASES[0] === s ? "этой главы" : "этой и прошлых глав"}.</p>${s.chats.map(c => { const v = S.phraseChats[c.id];
    return `<a href="#/phrases/chat/${c.id}"><span class="mini-a">${c.avatar}</span><span class="mini-t"><b>${esc(c.title)}</b><small>${esc(c.customer)} · ${v === undefined ? "не пройден" : `лучший результат ${v}%`}</small></span><span class="mini-s">${v >= CHAT_PASS ? "✓" : "→"}</span></a>`; }).join("")}</div>`;
}
let mc = null;
const findChat = id => { for (const s of PHRASES) { const c = (s.chats || []).find(x => x.id === id); if (c) return { s, c }; } return null; };
const phraseOf = a => model(a.en);
/** Засчитываем, если фраза есть в ответе целиком: можно добавить имя клиента или ещё предложение. */
function checkPhrase(text, answers, customer) {
  const t = text.replace(new RegExp(`[, ]*\\b${customer}\\b`, "gi"), "").replace(/\bmy name(?: is|['’]s) \p{L}+/giu, "My name is Aikol");
  const bits = t.match(/[^.!?,;:\n]+[.!?,;:\n]*/g) || [t], runs = [t];
  for (let i = 0; i < bits.length; i++) for (let j = bits.length; j > i; j--) runs.push(bits.slice(i, j).join("").trim());
  const wrong = c => c.parts.filter(x => x.t !== "ok").length / Math.max(1, c.parts.length);
  let best = null;
  for (const a of answers) for (const r of new Set(runs)) {
    const c = checkTranslation(r, a.en);
    if (!best || c.ok && !best.ok || c.ok === best.ok && wrong(c) < wrong(best)) best = c;
  }
  return best;
}
function miniChat(id) {
  const f = findChat(id); if (!f) return phrases([]);
  const { s, c } = f, L = c.lines, total = L.filter(x => x.goal).length;
  if (!mc || mc.id !== id) mc = { id, i: 0, res: [], fb: null };
  while (mc.i < L.length && !L[mc.i].goal) mc.i++;
  const done = mc.i >= L.length, now = L[mc.i];
  const said = (who, name, text, ru) => `<div class="msg ${who}"><div class="who">${esc(name)}</div>${esc(text)}${ru ? `<details><summary>Перевод</summary>${esc(ru)}</details>` : ""}</div>`;
  let n = 0;
  const log = L.slice(0, mc.i).map(x => { if (x.customer) return said("cust", `${c.avatar} ${c.customer}`, x.customer, x.ru);
    if (x.agent) return said("agent", "Вы", x.agent, x.ru);
    const r = mc.res[n++]; return said("agent", r.ok ? "Вы ✓" : "Вы · исправлено", r.ok ? r.text : r.right); }).join("");
  let bottom;
  if (done) {
    const ok = mc.res.filter(r => r.ok).length, score = pct(ok, total), all = PHRASES.flatMap(x => x.chats || []), next = all[all.findIndex(x => x.id === id) + 1], wrong = mc.res.filter(r => !r.ok);
    if (!mc.saved) {
      mc.saved = true; S.phraseChats[id] = Math.max(S.phraseChats[id] || 0, score);
      if (s.chats.every(x => S.phraseChats[x.id] >= CHAT_PASS)) tickTask("Фразы: " + s.title);
      save(); T("phrases.chat", { id, score });
    }
    bottom = `<div class="card center"><div class="score-big" style="color:var(--${score >= CHAT_PASS ? "ok" : "brand"})">${ok}<span style="font-size:24px;color:var(--muted)"> из ${total}</span></div><p>${ok === total ? "Все фразы на месте!" : score >= CHAT_PASS ? "Чат пройден. Повторите фразы ниже." : "Повторите фразы ниже и пройдите чат ещё раз."}</p>
      <div class="row" style="justify-content:center"><button class="btn ${score >= CHAT_PASS ? "" : "primary"}" onclick="mcRestart()">Пройти ещё раз</button>${next ? `<a class="btn ${score >= CHAT_PASS ? "primary" : ""}" href="#/phrases/chat/${next.id}">Следующий чат</a>` : ""}</div></div>
      ${wrong.length ? `<h2>Повторите</h2><div class="card">${wrong.map(r => `<div class="list-item">${spk(r.right)}<div><div class="en">${esc(r.right)}</div><div class="ru">${esc(r.goal)}</div></div></div>`).join("")}</div>` : ""}`;
  } else if (mc.fb) {
    const { r, text, other } = mc.fb, ok = mc.res[mc.res.length - 1].ok;
    bottom = `<div class="msg agent"><div class="who">Вы</div>${esc(text)}</div></div><div class="card mini-fb">${other ? `<div class="badbox"><b>Фраза верная, но сюда не подходит</b><div class="ru">Задача: ${esc(now.goal)}</div></div>
      <div class="row s-best">${spk(phraseOf(now.answers[0]))}<div><div class="ru">Подходящая фраза</div><b>${esc(phraseOf(now.answers[0]))}</b></div></div><div class="row"><button class="btn primary" style="flex:1" id="snext" onclick="mcNext()">Дальше</button></div>`
      : sentFeedback({ r, text, forced: ok && !r.ok }).replace("sentNext()", "mcNext()").replace("sentForce()", "mcForce()")}</div>`;
  } else {
    bottom = `<div class="composer"><div class="tip"><b>Задача:</b> ${esc(now.goal)}</div><label class="hidden" for="mca">Ваш ответ клиенту</label>
      <textarea id="mca" rows="2" lang="en" autocapitalize="sentences" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Ответьте клиенту по-английски"></textarea>
      <div class="row" style="margin-top:8px"><button class="btn primary" style="flex:1" onclick="mcSend()">Отправить</button><button class="btn" onclick="mcHint()">Подсказка</button></div><div id="mchint"></div></div>`;
  }
  $app.innerHTML = `<a class="back" href="#/phrases">← Фразы</a><h1>${esc(c.title)}</h1><p class="sub">${esc(s.title)} · ${done ? "готово" : `ответ ${mc.fb ? mc.res.length : mc.res.length + 1} из ${total}`}</p><div class="info">${esc(c.situation)}</div>
  <div class="chat mini-chat" id="chat">${log}${mc.fb ? "" : "</div>"}${bottom}`;
  const ta = document.getElementById("mca");
  if (ta) { ta.focus({ preventScroll: true }); ta.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); mcSend(); } }); }
  const nb = document.getElementById("snext"); if (nb) nb.focus({ preventScroll: true });
  // Роутер возвращает страницу наверх, поэтому к ответу прокручиваем после него.
  if (mc.res.length) setTimeout(() => { const el = $app.querySelector(".mini-fb") || document.getElementById("mca") || $app.querySelector(".score-big"); if (el) el.scrollIntoView({ block: "center" }); }, 50);
}
window.mcSend = () => {
  const { c } = findChat(mc.id), now = c.lines[mc.i], text = document.getElementById("mca").value.trim();
  if (!text) return mcHint();
  const r = checkPhrase(text, now.answers, c.customer);
  const other = !r.ok && PHRASES.some(s => s.items.some(it => checkTranslation(text, it[0].replace(/[()[\]|]/g, "")).ok));
  mc.res.push({ ok: r.ok, text, right: other ? phraseOf(now.answers[0]) : r.best, goal: now.goal }); mc.fb = { r, text, other };
  T("pet.answer", { ok: r.ok }); router();
};
/** Три фразы на выбор: подходящая и две лишние. */
window.mcHint = () => {
  const box = document.getElementById("mchint"); if (box.innerHTML) return;
  const { s, c } = findChat(mc.id), now = c.lines[mc.i], fit = now.answers.map(a => a.phrase);
  const more = shuffle(PHRASES.slice(0, PHRASES.indexOf(s) + 1).flatMap(x => x.items).map(i => i[0]).filter(x => !fit.includes(x))).slice(0, 2);
  box.innerHTML = `<div class="card" style="margin-top:8px"><b>Подходит одна из этих фраз:</b><ul>${shuffle([phraseOf(now.answers[0]), ...more]).map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
  document.getElementById("mca").focus({ preventScroll: true }); box.scrollIntoView({ block: "center" });
};
window.mcForce = () => { const r = mc.res[mc.res.length - 1]; r.ok = true; T("phrases.forced", { id: mc.id, text: r.text }); router(); };
window.mcNext = () => { mc.fb = null; mc.i++; router(); };
window.mcRestart = () => { mc = null; router(); window.scrollTo(0, 0); };
let pp = null;
function phrasePractice(sec) {
  const gch = sec && sec.startsWith("g:") ? (GRAMMAR.find(g => g.id === sec.slice(2)) || {}).chunks : null;
  const pool = gch || (sec === "all" || !sec ? PHRASES.flatMap(s => s.items) : (PHRASES.find(s => s.id === sec) || PHRASES[0]).items);
  const backL = gch ? `<a class="back" href="#/grammar/${sec.slice(2)}">← К теме</a>` : `<a class="back" href="#/phrases">← Фразы</a>`;
  if (!pp || pp.sec !== sec) pp = { sec, items: shuffle(pool).slice(0, 10), i: 0, scores: [] };
  if (pp.i >= pp.items.length) {
    const avg = Math.round(pp.scores.reduce((a, b) => a + b, 0) / pp.scores.length);
    S.phrasePractice[sec] = Math.max(S.phrasePractice[sec] || 0, avg); save(); T("phrases.practice", { sec, score: avg });
    $app.innerHTML = `${backL}<h1>Результат: ${avg}%</h1><div class="${avg >= 70 ? "good" : "badbox"}">${avg >= 85 ? "Отлично! Вы хорошо знаете эти фразы." : avg >= 70 ? "Хорошо! Ещё немного практики." : "Повторите фразы (слушайте и проговаривайте) и попробуйте снова."}</div>
    <button class="btn primary" onclick="resetPP()">Ещё раз</button>`;
    pp = null; return;
  }
  const it = pp.items[pp.i];
  $app.innerHTML = `${backL}<h1>✍️ Перевод фраз</h1><p class="sub">Фраза ${pp.i + 1} из ${pp.items.length}. Переведите на английский (можно голосом). Небольшие отличия допускаются.</p>
  <div class="card"><h3>${esc(it[1])}</h3><textarea id="ppa" rows="2" placeholder="Type in English..."></textarea>
  <div class="row" style="margin-top:8px"><button class="btn primary" id="ppcheck" onclick="ppCheck()">Проверить</button>${micBtn("ppa")}</div><div id="ppres"></div></div>`;
  const ta = document.getElementById("ppa"); ta.focus();
  ta.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); document.getElementById("ppcheck").click(); } });
}
window.ppCheck = () => {
  const it = pp.items[pp.i], ans = document.getElementById("ppa").value;
  if (document.getElementById("ppres").innerHTML) { pp.i++; return router(); }
  const s = similarity(ans, it[0]); pp.scores.push(s); T("pet.answer", { ok: s >= 60 });
  document.getElementById("ppres").innerHTML = `<div class="${s >= 85 ? "good" : s >= 60 ? "tip" : "badbox"}">Совпадение: <b>${s}%</b><div class="row" style="margin-top:6px">${spk(it[0])}<b>${esc(it[0])}</b></div></div>`;
  document.getElementById("ppcheck").textContent = "Дальше →";
};

// ================= ГРАММАТИКА =================
function grammar(p) {
  if (p[0] && p[1] === "chunks") return phrasePractice("g:" + p[0]);
  if (p[0]) return lesson(p[0]);
  $app.innerHTML = `<h1>🧩 Грамматика для поддержки</h1><p class="sub">Только то, что нужно в чате с клиентом. Каждая тема объясняется маленькими шагами и простыми словами, а в конце — упражнения.</p>
  <div class="grid">${GRAMMAR.map((g, i) => { const s = S.grammar[g.id]; return tile(`#/grammar/${g.id}`, (["1️⃣","2️⃣","3️⃣","4️⃣","5️⃣","6️⃣","7️⃣","8️⃣","9️⃣","🔟","🔗","🧱"][i] || "📘"), g.title, s !== undefined ? `Лучший результат: ${s}%` : esc(g.why), s || 0); }).join("")}</div>`;
}
function lesson(id) {
  const g = GRAMMAR.find(x => x.id === id); if (!g) return grammar([]);
  const idx = GRAMMAR.indexOf(g), next = GRAMMAR[idx + 1];
  $app.innerHTML = `<a class="back" href="#/grammar">← Все темы</a><h1>${esc(g.title)}</h1><p class="sub">🎯 ${esc(g.why)}</p>
  ${g.steps ? stepsHTML(g.steps) : `<div class="card">${g.theory}</div>`}
  <h2>Примеры</h2><div class="card">${g.examples.map(e => `<div class="list-item">${spk(e[0])}<div><div class="en">${esc(e[0])}</div><div class="ru">${esc(e[1])}</div></div></div>`).join("")}</div>
  ${g.chunks ? `<h2>🧱 Устойчивые фразы</h2><p class="sub" style="margin-bottom:8px">Выражения, которые не переводят по словам. Запоминайте их целиком.</p><div class="card">${g.chunks.map(e => `<div class="list-item">${spk(e[0])}<div><div class="en">${esc(e[0])}</div><div class="ru">${esc(e[1])}</div></div></div>`).join("")}
  <div class="row" style="margin-top:8px"><a class="btn small" href="#/grammar/${g.id}/chunks">✍️ Тренировать фразы (перевод RU→EN)</a></div></div>` : ""}
  ${g.steps ? `<details class="card gl-sheet"><summary>📋 Шпаргалка: вся тема коротко</summary>${g.theory}</details>` : ""}
  <h2>Упражнения</h2><div class="card">${exercisesHTML(g.exercises, "gx")}
  <div class="row" style="margin-top:16px"><button class="btn primary" onclick="checkLesson('${g.id}')">Проверить</button>${next ? `<a class="btn" href="#/grammar/${next.id}">Следующая тема →</a>` : ""}</div><div id="gres"></div></div>`;
}
// Подробное объяснение: шаги с вопросом на понимание (js/data-lessons.js). Ответы на эти вопросы в результат темы не идут.
const rich = t => esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
const brickKind = l => /ing$|^Действие|^Глагол|^Третья/.test(l) ? "act" : /^(Мостик|Помощник|Будущее|Уже|В процессе|Совет|Не будет|Не$)/.test(l) ? "help" : /^(Вопрос|Предлагаем|Вежливо|Если)/.test(l) ? "ask" : /^(Кто|Что$)/.test(l) ? "who" : "";
const BLOCK = {
  p: b => `<p>${rich(b.text)}</p>`,
  list: b => `<ul>${b.items.map(i => `<li>${rich(i)}</li>`).join("")}</ul>`,
  tip: b => `<div class="tip gl-tip"><span>🐱</span><div>${rich(b.text)}</div></div>`,
  table: b => `<div class="gl-table"><table>${b.rows.map((r, i) => `<tr>${r.map(c => i ? `<td>${rich(c)}</td>` : `<th>${rich(c)}</th>`).join("")}</tr>`).join("")}</table></div>`,
  ex: b => b.items.map(e => `<div class="list-item">${spk(e[0])}<div><div class="en">${esc(e[0])}</div><div class="ru">${esc(e[1])}</div></div></div>`).join(""),
  fix: b => `<div class="gl-fix"><div class="chk-no">✗ <s>${esc(b.bad)}</s></div><div class="chk-ok">✓ ${esc(b.good)}</div>${b.why ? `<small>${rich(b.why)}</small>` : ""}</div>`,
  bricks: b => `<div class="gl-bricks">${spk(b.bricks.map(x => x[1]).join(" "))}<div><div class="gl-row">${b.bricks.map(([l, w]) => `<span class="gl-brick ${brickKind(l)}"><b>${esc(w)}</b><small>${esc(l)}</small></span>`).join("")}</div><div class="ru">${esc(b.ru)}</div></div></div>`,
  ask: b => `<div class="gl-ask"><div class="ex-q">🤔 ${rich(b.q)}</div><div class="opts ${b.options.some(o => o.length > 22) ? "col" : ""}" data-a="${b.a}">${b.options.map((o, j) => `<button class="opt" onclick="stepAsk(this,${j})">${esc(o)}</button>`).join("")}</div><div class="gl-why" hidden data-why="${esc(rich(b.why))}"></div></div>`
};
const stepsHTML = steps => steps.map((s, i) => `<section class="card gl-step"><h2><span>${i + 1}</span>${esc(s.title)}</h2>${s.blocks.map(b => (BLOCK[b.t] || (() => ""))(b)).join("")}</section>`).join("");
window.stepAsk = (el, j) => {
  const box = el.parentNode, ok = j === +box.dataset.a, why = box.nextElementSibling;
  box.querySelectorAll(".opt").forEach(o => o.classList.remove("right", "wrong"));
  el.classList.add(ok ? "right" : "wrong");
  why.hidden = false; why.className = "gl-why " + (ok ? "good" : "badbox");
  why.innerHTML = (ok ? "<b>Верно!</b> " : "<b>Пока нет.</b> Попробуйте ещё раз. Подсказка: ") + why.dataset.why;
};
function exercisesHTML(ex, pfx) {
  return ex.map((e, i) => `<div class="ex-q">${i + 1}. ${esc(e.q)}</div>` + (e.input
    ? `<input type="text" class="ex-in" id="${pfx}${i}" autocomplete="off"><div class="res" id="${pfx}r${i}"></div>`
    : `<div class="opts ${e.options.some(o => o.length > 30) ? "col" : ""}" data-q="${i}" id="${pfx}${i}">${e.options.map((o, j) => `<button class="opt" onclick="pick(this,${i},${j})">${esc(o)}</button>`).join("")}</div>`)).join("");
}
function checkExercises(ex, pfx) {
  let ok = 0;
  ex.forEach((e, i) => {
    if (e.input) {
      const inp = document.getElementById(pfx + i), v = inp.value.trim().replace(/[’‘]/g, "'");
      const right = e.answers.some(a => a.toLowerCase().replace(/[’‘]/g, "'") === v.toLowerCase());
      if (right) ok++;
      inp.style.borderColor = right ? "var(--ok)" : "var(--red)";
      document.getElementById(pfx + "r" + i).innerHTML = right ? '<span class="chk-ok">✓ Верно</span>' : `<span class="chk-no">✗ Правильно: <b>${esc(e.answers[0])}</b></span>`;
    } else {
      const box = document.getElementById(pfx + i), sel = box.dataset.sel;
      box.querySelectorAll(".opt").forEach((o, j) => { o.classList.remove("right", "wrong"); if (j === e.a) o.classList.add("right"); else if (String(j) === sel) o.classList.add("wrong"); });
      if (String(e.a) === sel) ok++;
    }
  });
  return ok;
}
window.checkLesson = id => {
  const g = GRAMMAR.find(x => x.id === id), ok = checkExercises(g.exercises, "gx"), p = pct(ok, g.exercises.length);
  S.grammar[id] = Math.max(S.grammar[id] || 0, p); if (p >= 70) tickTask("Грамматика: " + g.task); save(); T("grammar.check", { id, score: p });
  document.getElementById("gres").innerHTML = `<div class="${p >= 70 ? "good" : "badbox"}">Результат: <b>${ok} из ${g.exercises.length}</b> (${p}%). ${p >= 70 ? "Тема пройдена! ✅" : "Перечитайте объяснение и попробуйте ещё раз (нужно 70%+)."}</div>`;
};

// ================= ПРОГРАММЫ ПОДДЕРЖКИ =================
function tools(p) {
  const T = TOOLS, mode = p[0] || "platforms";
  const tabs = `<div class="tabs">${[["platforms", "🖥️ Платформы"], ["terms", "📖 Термины и метрики"], ["team", "👥 Фразы для команды"], ["quiz", "✅ Квиз"]].map(([m, l]) => `<a class="btn ${mode === m ? "on" : ""}" href="#/tools/${m}">${l}</a>`).join("")}</div>`;
  let body = "";
  if (mode === "platforms") {
    body = `<div class="info">Не нужно знать все программы. Достаточно понимать, как устроен <b>хелпдеск</b> (тикеты, готовые ответы, статусы, заметки) — дальше они все похожи. Начните с <b>Zendesk</b>, <b>Intercom</b> и <b>Gorgias + Shopify</b>: они чаще всего встречаются в вакансиях на Upwork.</div>
    <a class="btn primary" style="margin-bottom:12px" href="#/helpdesk">🎫 Попробовать в тренажёре хелпдеска</a>
    ${T.platforms.map(g => `<h2>${esc(g.group)}</h2>${g.items.map(t => `<div class="card"><div class="row"><h3 style="flex:1;margin:0">${esc(t.name)}</h3>${t.url ? `<a class="btn small" href="${t.url}" target="_blank" rel="noopener">Сайт ↗</a>` : ""}</div>
      <p style="margin:8px 0 4px">${esc(t.what)}</p><p class="ru" style="margin:0 0 8px">👥 ${esc(t.who)}</p>
      <div class="row" style="margin-bottom:8px">${t.terms.map(x => `<span class="tag">${esc(x)}</span>`).join("")}</div>
      <div style="font-size:15px">🔧 <b>Как работает агент:</b> ${esc(t.how)}</div></div>`).join("")}`).join("")}
    <h2>💡 Как освоить за неделю</h2><div class="card"><ul>${T.tips.map(t => `<li style="margin-bottom:6px">${esc(t)}</li>`).join("")}</ul></div>`;
  } else if (mode === "terms") {
    body = `<p class="sub">Эти слова вы услышите на собеседовании и в первый рабочий день. Особенно важны статусы тикетов и метрики (CSAT, FRT, SLA).</p>
    <div class="card">${T.glossary.map(g => `<div class="list-item">${spk(g[0].replace(/\(.*?\)/g, ""))}<div><span class="en">${esc(g[0])}</span> — ${esc(g[1])}<div class="ru">${esc(g[2])}</div></div></div>`).join("")}</div>`;
  } else if (mode === "team") {
    body = `<p class="sub">С клиентом вы говорите очень вежливо, а с коллегами — короче и проще. Вот фразы для Slack и внутренних заметок.</p>
    <div class="card">${T.teamPhrases.map(t => `<div class="list-item">${spk(t[0])}<div><div class="en">${esc(t[0])}</div><div class="ru">${esc(t[1])}</div></div></div>`).join("")}</div>
    <div class="tip">💡 Хороший баг-репорт: <b>что случилось</b> + <b>шаги</b> (steps to reproduce) + <b>устройство/браузер</b> + <b>скриншот</b> + <b>email клиента</b> или номер тикета.</div>`;
  } else {
    window._tq = shuffle(T.quiz).slice(0, 10).map(mixOpts);
    body = `<div class="card">${exercisesHTML(window._tq, "tq")}<div class="row" style="margin-top:16px"><button class="btn primary" onclick="checkToolsQuiz()">Проверить</button><a class="btn" href="#/tools/quiz" onclick="router();return false">Новый квиз</a></div><div id="tqres"></div></div>`;
  }
  $app.innerHTML = `<h1>🖥️ Программы и платформы поддержки</h1><p class="sub">Какие программы использует служба поддержки, как в них работают и какие слова нужно знать.</p>${tabs}${body}`;
}
window.checkToolsQuiz = () => {
  const ok = checkExercises(window._tq, "tq"), p = pct(ok, window._tq.length);
  S.toolsQuiz = Math.max(S.toolsQuiz || 0, p); save(); T("tools.quiz", { score: p });
  document.getElementById("tqres").innerHTML = `<div class="${p >= 70 ? "good" : "badbox"}">Результат: <b>${ok} из ${window._tq.length}</b> (${p}%). ${p >= 70 ? "Отлично! ✅" : "Перечитайте «Термины» и попробуйте снова."}</div>`;
};

// ================= РОЛЕВЫЕ ЧАТЫ =================
let rp = null;
function roleplay(p) {
  if (p[0]) return rpRun(p[0]);
  $app.innerHTML = `<h1>🎭 Ролевые чаты</h1><p class="sub">Симулятор работы: клиент пишет — вы отвечаете. Тренажёр проверяет, есть ли в вашем ответе всё нужное, и показывает пример хорошего ответа.</p>
  <div class="info">Уровни: ⭐ простой · ⭐⭐ средний · ⭐⭐⭐ сложный. Сначала прочитайте ситуацию (что вы знаете из системы), потом отвечайте клиенту.</div>
  <div class="grid">${ROLEPLAYS.map(r => { const s = S.roleplay[r.id]; return tile(`#/roleplay/${r.id}`, r.avatar, r.title, `${"⭐".repeat(r.level)} · ${s !== undefined ? `лучший результат ${s}%` : "не пройден"}`, s || 0); }).join("")}</div>`;
}
function rpRun(id) {
  const r = ROLEPLAYS.find(x => x.id === id); if (!r) return roleplay([]);
  if (!rp || rp.id !== id) rp = { id, step: 0, log: [], scores: [], waiting: false, hint: false };
  const done = rp.step >= r.steps.length;
  const st = r.steps[Math.min(rp.step, r.steps.length - 1)];
  let chat = rp.log.map(m => m.html).join("");
  if (!done && !rp.waiting) chat += `<div class="msg cust"><div class="who">${r.avatar} ${esc(r.customer)}</div>${esc(st.customer)}</div>`;
  let bottom = "";
  if (done) {
    const avg = Math.round(rp.scores.reduce((a, b) => a + b, 0) / rp.scores.length);
    S.roleplay[id] = Math.max(S.roleplay[id] || 0, avg); save();
    if (!rp.tracked) { rp.tracked = true; T("roleplay.finish", { id, score: avg }); }
    const idx = ROLEPLAYS.indexOf(r), next = ROLEPLAYS[idx + 1];
    bottom = `<div class="card center"><div class="score-big" style="color:var(--${avg >= 80 ? "ok" : avg >= 60 ? "amber" : "red"})">${avg}%</div><p>${avg >= 85 ? "Отлично! Вы готовы к таким чатам. 🎉" : avg >= 60 ? "Хорошо! Посмотрите на пропущенные пункты и попробуйте ещё раз." : "Нужно ещё потренироваться. Повторите фразы и пройдите чат снова."}</p>
    <div class="row" style="justify-content:center"><button class="btn" onclick="rpRestart()">🔁 Пройти заново</button>${next ? `<a class="btn primary" href="#/roleplay/${next.id}">Следующий чат →</a>` : `<a class="btn primary" href="#/roleplay">Все чаты</a>`}</div></div>`;
  } else if (rp.waiting) {
    bottom = `<div class="row composer"><button class="btn primary" id="rpnext" onclick="rpNext()">Дальше →</button></div>`;
  } else {
    bottom = `<div class="composer"><div class="tip">🎯 <b>Задача:</b> ${esc(st.goal)}</div>
    <textarea id="rpa" rows="3" placeholder="Type your reply to the customer... (Enter — отправить, Shift+Enter — новая строка)"></textarea>
    <div class="row" style="margin-top:8px"><button class="btn primary" onclick="rpSend()">Отправить</button><button class="btn" onclick="rpHint()">💡 Подсказка</button><span class="spacer"></span><span class="kbd">Шаг ${rp.step + 1} из ${r.steps.length}</span></div>
    <div id="rphint">${rp.hint ? hintHTML(st) : ""}</div></div>`;
  }
  $app.innerHTML = `<a class="back" href="#/roleplay">← Все чаты</a><h1>${r.avatar} ${esc(r.title)} <span class="tag">${"⭐".repeat(r.level)}</span></h1>
  <div class="info">📋 <b>Ситуация (информация из системы):</b> ${esc(r.situation)}</div>
  <div class="chat" id="chat">${chat}</div>${bottom}`;
  const ta = document.getElementById("rpa");
  if (ta) { ta.focus(); ta.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); rpSend(); } }); }
  const nb = document.getElementById("rpnext"); if (nb) nb.focus();
}
function hintHTML(st) {
  return `<div class="card" style="margin-top:8px"><b>Что должно быть в ответе:</b><ul>${st.checks.map(c => `<li>${esc(typeof c === "string" ? COMMON[c][1] : c[1])}</li>`).join("")}</ul><span class="ru">Используйте фразы из раздела «Фразы для чата».</span></div>`;
}
window.rpHint = () => { rp.hint = true; const r = ROLEPLAYS.find(x => x.id === rp.id); document.getElementById("rphint").innerHTML = hintHTML(r.steps[rp.step]); };
window.rpSend = () => {
  const r = ROLEPLAYS.find(x => x.id === rp.id), st = r.steps[rp.step], txt = document.getElementById("rpa").value.trim();
  if (!txt) return;
  const ev = evaluate(txt, st.checks);
  if (rp.hint) ev.score = Math.max(0, ev.score - 10);
  rp.scores.push(ev.score); T("pet.answer", { ok: ev.score >= 60 });
  rp.log.push({ html: `<div class="msg cust"><div class="who">${r.avatar} ${esc(r.customer)}</div>${esc(st.customer)}</div>` });
  rp.log.push({ html: `<div class="msg agent"><div class="who">Вы</div>${esc(txt)}</div>` });
  rp.log.push({ html: `<div class="fb">${feedbackHTML(ev, st.model)}${rp.hint ? '<div class="ru">(−10% за подсказку)</div>' : ""}</div>` });
  rp.waiting = true; rp.hint = false; router();
  setTimeout(() => { const c = document.getElementById("chat"); if (c) c.lastElementChild.scrollIntoView({ behavior: "smooth", block: "center" }); }, 50);
};
window.rpNext = () => { rp.step++; rp.waiting = false; router(); };
window.rpRestart = () => { rp = null; router(); };

// ================= СОБЕСЕДОВАНИЕ =================
let mock = null;
function interview(p) {
  if (p[0] === "mock") return mockRun();
  if (p[0] !== undefined && INTERVIEW[p[0]]) return iqRun(+p[0]);
  $app.innerHTML = `<h1>🎤 Подготовка к собеседованию</h1><p class="sub">${INTERVIEW.length} самых частых вопросов на собеседовании в чат-поддержку. Для каждого — совет по-русски, шаблон и пример ответа для уровня Elementary.</p>
  <div class="info">Как готовиться: 1) прочитайте совет; 2) заполните шаблон своими данными; 3) ответьте <b>вслух</b> с микрофоном; 4) сравните с примером; 5) повторяйте, пока не будете отвечать без бумажки.</div>
  <div class="row" style="margin:12px 0"><a class="btn primary" href="#/interview/mock" onclick="resetMock(true)">🎬 Мок-интервью: 5 случайных вопросов</a></div>
  <div class="card">${INTERVIEW.map((q, i) => { const s = S.interview[i]; return `<div class="list-item">${spk(q.q)}<div style="flex:1"><a href="#/interview/${i}" class="en" style="color:inherit">${i + 1}. ${esc(q.q)}</a><div class="ru">${esc(q.ru)}</div></div>${s !== undefined ? `<span class="tag ${grade(s)}">${s}%</span>` : ""}</div>`; }).join("")}</div>
  <h2>🆘 Фразы-спасатели</h2><p class="sub">Если не поняли вопрос или нужно время подумать — это нормально! Главное — не молчать.</p>
  <div class="card">${SURVIVAL.map(s => `<div class="list-item">${spk(s[0])}<div><div class="en">${esc(s[0])}</div><div class="ru">${esc(s[1])}</div></div></div>`).join("")}</div>
  <div class="tip">💡 На Upwork собеседование часто проходит <b>в чате</b> (письменно) или коротким видеозвонком (Zoom / Google Meet / Upwork). Иногда клиент присылает тест — ответить на сообщения «клиентов». Тренируйтесь в обоих форматах.</div>`;
}
function scoreAnswer(text, q) {
  const ev = evaluate(text, q.keys.map(k => [k[0], k[1]]));
  const n = words(text).length;
  const lenScore = Math.min(n / 25, 1);
  let score = Math.round(ev.score * 0.75 + lenScore * 25);
  if (hasCyr(text)) score = Math.round(score * 0.5);
  ev.warnings = ev.warnings.filter(w => !/заглавной/.test(w));
  if (n < 15 && n >= 4) ev.warnings.push(`Ответ короткий (${n} слов). Хороший ответ — 25–60 слов, 3–5 предложений.`);
  ev.score = score; ev.n = n; return ev;
}
function iqRun(i) {
  const q = INTERVIEW[i];
  $app.innerHTML = `<a class="back" href="#/interview">← Все вопросы</a>
  <h1 class="row">${spk(q.q)} ${esc(q.q)}</h1><p class="sub">${esc(q.ru)}</p>
  <div class="tip">💡 ${esc(q.tip)}</div>
  <div class="card"><h3>📝 Шаблон</h3><p><i>${esc(q.template)}</i></p></div>
  <div class="card"><h3>🎙️ Ваш ответ</h3><textarea id="iqa" rows="5" placeholder="Нажмите «Ответить голосом» и говорите по-английски, или напишите ответ..."></textarea>
  <div class="row" style="margin-top:8px">${micBtn("iqa")}<button class="btn primary" onclick="iqCheck(${i})">Проверить</button><button class="btn" onclick="document.getElementById('iqm').classList.toggle('hidden')">👀 Показать пример</button></div>
  <div id="iqres"></div>
  <div id="iqm" class="hidden good"><div class="row">${spk(q.model)}<b>Пример ответа:</b></div><p>${esc(q.model)}</p></div></div>
  <div class="row">${i > 0 ? `<a class="btn" href="#/interview/${i - 1}">← Предыдущий</a>` : ""}<span class="spacer"></span>${i < INTERVIEW.length - 1 ? `<a class="btn" href="#/interview/${i + 1}">Следующий →</a>` : ""}</div>`;
}
window.iqCheck = i => {
  const q = INTERVIEW[i], txt = document.getElementById("iqa").value.trim(); if (!txt) return;
  const ev = scoreAnswer(txt, q);
  S.interview[i] = Math.max(S.interview[i] || 0, ev.score); save(); T("interview.answer", { q: i, score: ev.score });
  document.getElementById("iqres").innerHTML = `<div class="fb" style="margin-top:10px">${feedbackHTML(ev, "")}<div class="ru">Слов: ${ev.n}. Оценка учитывает ключевые пункты (75%) и полноту ответа (25%).</div></div>`;
  document.getElementById("iqm").classList.remove("hidden");
};
function mockRun() {
  if (!mock) mock = { qs: shuffle(INTERVIEW.map((q, i) => i)).slice(0, 5), i: 0, res: [] };
  if (mock.i >= mock.qs.length) {
    const avg = Math.round(mock.res.reduce((a, r) => a + r.score, 0) / mock.res.length);
    T("interview.mock", { score: avg });
    $app.innerHTML = `<a class="back" href="#/interview">← Собеседование</a><h1>🎬 Итог мок-интервью: ${avg}%</h1>
    <div class="${avg >= 70 ? "good" : "badbox"}">${avg >= 80 ? "Отлично! Вы хорошо отвечаете на вопросы." : avg >= 60 ? "Неплохо! Поработайте над вопросами с низкой оценкой." : "Нужно больше практики. Выучите шаблоны ответов."}</div>
    ${mock.res.map(r => `<div class="card"><div class="row"><b style="flex:1">${esc(INTERVIEW[r.i].q)}</b><span class="tag ${grade(r.score)}">${r.score}%</span></div><p class="ru">Ваш ответ: ${esc(r.txt)}</p><p><b>Пример:</b> ${esc(INTERVIEW[r.i].model)}</p></div>`).join("")}
    <button class="btn primary" onclick="resetMock()">Ещё одно интервью</button>`;
    mock = null; return;
  }
  const qi = mock.qs[mock.i], q = INTERVIEW[qi];
  $app.innerHTML = `<a class="back" href="#/interview">← Собеседование</a><h1>🎬 Мок-интервью · вопрос ${mock.i + 1} из 5</h1>
  <p class="sub">Интервьюер задаёт вопрос голосом. Постарайтесь сначала <b>послушать, не читая</b>. Если не поняли — нажмите «Показать текст».</p>
  <div class="card center"><div style="font-size:60px">🧑‍💼</div><div class="row" style="justify-content:center"><button class="btn" onclick="speak(${esc(JSON.stringify(q.q))})">🔊 Повторить вопрос</button><button class="btn" onclick="document.getElementById('mq').classList.toggle('hidden')">👁 Показать текст</button></div>
  <h3 id="mq" class="hidden" style="margin-top:12px">${esc(q.q)}<br><span class="ru">${esc(q.ru)}</span></h3></div>
  <div class="card"><textarea id="mka" rows="5" placeholder="Ответьте голосом или текстом..."></textarea>
  <div class="row" style="margin-top:8px">${micBtn("mka")}<button class="btn primary" onclick="mockNext()">Ответить и дальше →</button></div></div>`;
  setTimeout(() => speak(q.q), 400);
}
window.mockNext = () => {
  const txt = document.getElementById("mka").value.trim(); if (!txt) return alert("Сначала ответьте на вопрос 🙂");
  const qi = mock.qs[mock.i], ev = scoreAnswer(txt, INTERVIEW[qi]);
  S.interview[qi] = Math.max(S.interview[qi] || 0, ev.score); save();
  mock.res.push({ i: qi, txt, score: ev.score }); mock.i++; router();
};

// ================= ПЕЧАТЬ =================
const TYPE_TEXTS = PHRASES.flatMap(s => s.items.map(i => i[0]));
let ty = null;
function typing() {
  const best = S.typing.length ? Math.max(...S.typing.map(t => t.wpm)) : 0;
  ty = { text: shuffle(TYPE_TEXTS).slice(0, 3).join(" "), start: 0, done: false };
  $app.innerHTML = `<h1>⌨️ Скорость печати</h1><p class="sub">В чат-поддержке важно печатать быстро и без ошибок. Многие работодатели просят 35–45 слов в минуту. Тексты — реальные фразы поддержки, так вы учите их ещё и пальцами.</p>
  <div class="card"><div class="stat"><b>${best || "—"}</b><span>рекорд, слов/мин</span></div><div class="stat"><b>${S.typing.length}</b><span>тестов пройдено</span></div>
  ${S.typing.length ? `<div class="stat"><b>${S.typing.slice(-1)[0].acc}%</b><span>точность (последний)</span></div>` : ""}</div>
  <div class="card"><div class="typing-box" id="tbox"></div>
  <input type="text" id="tin" autocomplete="off" spellcheck="false" placeholder="Начните печатать здесь — таймер запустится автоматически" style="margin-top:12px">
  <div id="tres"></div><div class="row" style="margin-top:10px"><button class="btn" onclick="router()">🔁 Новый текст</button></div></div>
  <div class="tip">💡 Совет: смотрите на экран, а не на клавиатуру. Ошибки снижают точность — лучше медленнее, но правильно. Тренируйтесь 10 минут в день — за месяц скорость заметно вырастет.</div>`;
  const inp = document.getElementById("tin"); inp.focus();
  drawTyping("");
  inp.addEventListener("input", () => {
    if (ty.done) return;
    if (!ty.start) ty.start = Date.now();
    drawTyping(inp.value);
    if (inp.value.length >= ty.text.length) {
      ty.done = true;
      const min = (Date.now() - ty.start) / 60000;
      let ok = 0; for (let i = 0; i < ty.text.length; i++) if (inp.value[i] === ty.text[i]) ok++;
      const acc = pct(ok, ty.text.length), wpm = Math.round((ok / 5) / min);
      S.typing.push({ wpm, acc, date: new Date().toISOString().slice(0, 10) }); save(); T("typing.test", { wpm, acc });
      document.getElementById("tres").innerHTML = `<div class="${wpm >= 35 && acc >= 95 ? "good" : "tip"}" style="margin-top:12px"><b>${wpm} слов/мин</b>, точность <b>${acc}%</b>. ${wpm >= 40 ? "Отличная скорость для чат-поддержки! 🚀" : wpm >= 30 ? "Хорошо! Цель — 40 слов/мин." : "Тренируйтесь каждый день — скорость придёт."}</div>`;
      inp.disabled = true;
    }
  });
}
function drawTyping(v) {
  const t = ty.text; let h = "";
  for (let i = 0; i < t.length; i++) {
    const c = esc(t[i]);
    if (i < v.length) h += `<span class="${v[i] === t[i] ? "ok" : "no"}">${c}</span>`;
    else h += i === v.length ? `<span class="cur">${c}</span>` : c;
  }
  document.getElementById("tbox").innerHTML = h;
}

// ================= UPWORK =================
function upwork() {
  const U = UPWORK;
  $app.innerHTML = `<h1>🟢 Upwork: профиль и отклики</h1><p class="sub">Готовые шаблоны на простом английском. Скопируйте и замените данные в [скобках] на свои.</p>
  <h2>Заголовок профиля (Title)</h2><div class="card">${U.title.map(t => `<div class="list-item"><div style="flex:1" class="en">${esc(t)}</div><button class="btn small" onclick="copyTxt(this, ${esc(JSON.stringify(t))})">Копировать</button></div>`).join("")}</div>
  <h2>Описание профиля (Overview)</h2><div class="card"><pre class="tpl">${esc(U.overview)}</pre><button class="btn small" onclick="copyTxt(this, ${esc(JSON.stringify(U.overview))})">Копировать</button></div>
  <h2>Отклик на вакансию (Proposal / Cover letter)</h2><div class="card"><pre class="tpl">${esc(U.proposal)}</pre><button class="btn small" onclick="copyTxt(this, ${esc(JSON.stringify(U.proposal))})">Копировать</button></div>
  <h2>Советы</h2><div class="card"><ul>${U.tips.map(t => `<li style="margin-bottom:6px">${esc(t)}</li>`).join("")}</ul></div>
  <div class="info">Перед отправкой отклика проверьте: имя клиента, ответили ли на вопросы из вакансии, нет ли ошибок. Пишите честно о своём уровне — клиенты ценят честность и мотивацию.</div>`;
}
window.copyTxt = (btn, t) => { navigator.clipboard.writeText(t).then(() => { btn.textContent = "✓ Скопировано"; setTimeout(() => btn.textContent = "Копировать", 1500); }, () => alert("Не удалось скопировать — выделите текст вручную.")); };

// ================= ЭКЗАМЕН =================
let ex = null;
const SECTIONS = [
  { id: "vocab", title: "1. Лексика", max: 20, desc: "10 вопросов на знание слов. 2 балла за ответ." },
  { id: "grammar", title: "2. Грамматика", max: 20, desc: "10 вопросов. 2 балла за ответ." },
  { id: "situations", title: "3. Ситуации в чате", max: 20, desc: "10 вопросов: лучший ответ клиенту и работа с программами поддержки. 2 балла за ответ." },
  { id: "writing", title: "4. Письменный чат с клиентом", max: 24, desc: "3 сообщения клиента. Напишите ответ сами. До 8 баллов за ответ." },
  { id: "speaking", title: "5. Устное собеседование", max: 16, desc: "2 вопроса интервьюера. Ответьте голосом (или текстом). До 8 баллов за ответ." }
];
function mixOpts(q) { const o = shuffle(q.options.map((t, i) => ({ t, ok: i === q.a }))); return { q: q.q, options: o.map(x => x.t), a: o.findIndex(x => x.ok) }; }
function buildExam() {
  const W = allWords();
  const vq = shuffle(W).slice(0, 10).map((w, i) => {
    const enToRu = i % 2 === 0, wrong = shuffle(W.filter(x => x.en !== w.en)).slice(0, 3);
    const opts = shuffle([w].concat(wrong));
    return { q: enToRu ? `Как переводится «${w.en}»?` : `Как по-английски «${w.ru}»?`, options: opts.map(o => enToRu ? o.ru : o.en), a: opts.indexOf(w) };
  });
  return { sec: 0, started: Date.now(), answers: {}, q: {
    vocab: vq, grammar: shuffle(EXAM.grammar).slice(0, 10).map(mixOpts), situations: shuffle(shuffle(EXAM.situations).slice(0, 7).concat(shuffle(TOOLS.quiz).slice(0, 3))).map(mixOpts),
    writing: shuffle(EXAM.writing).slice(0, 3), speaking: shuffle(INTERVIEW.map((x, i) => i)).slice(0, 2)
  }, scores: {} };
}
function exam(p) {
  if (p[0] === "result" && S.exams.length) return examResult(S.exams[+(p[1] || S.exams.length - 1)]);
  if (!ex) {
    $app.innerHTML = `<h1>🎓 Финальный экзамен</h1><p class="sub">Проверка всех навыков, которые нужны для работы в чат-поддержке. Около 30–40 минут. Вопросы каждый раз разные.</p>
    <div class="card"><table><tr><th>Раздел</th><th>Что проверяется</th><th>Баллы</th></tr>
    ${SECTIONS.map(s => `<tr><td><b>${s.title}</b></td><td>${s.desc}</td><td>${s.max}</td></tr>`).join("")}<tr><td colspan="2"><b>Итого</b></td><td><b>100</b></td></tr></table>
    <p><b>Шкала:</b> 85–100 — готовы к работе 🟢 · 70–84 — почти готовы 🟡 · 50–69 — нужно ещё практики 🟠 · меньше 50 — повторите курс 🔴</p>
    <div class="info">Правила: подсказок нет, вернуться к предыдущему разделу нельзя. Отвечайте честно — так вы увидите реальный уровень. Пробный экзамен — в конце 3-й недели, финальный — в конце 4-й.</div>
    <button class="btn primary" onclick="examStart()">Начать экзамен</button></div>
    ${S.exams.length ? `<h2>История попыток</h2><div class="card">${S.exams.map((e, i) => `<div class="list-item"><div style="flex:1">${e.date} — <b>${e.total}/100</b> ${verdict(e.total).emoji}</div><a class="btn small" href="#/exam/result/${i}">Подробнее</a></div>`).join("")}</div>` : ""}`;
    return;
  }
  const s = SECTIONS[ex.sec], qs = ex.q[s.id];
  let body = "";
  if (["vocab", "grammar", "situations"].includes(s.id)) body = exercisesHTML(qs, "ex");
  else if (s.id === "writing") body = qs.map((w, i) => `<div class="chat" style="min-height:0;margin-top:14px"><div class="msg cust"><div class="who">👤 Customer</div>${esc(w.customer)}</div></div><div class="tip">🎯 ${esc(w.task)}</div><textarea id="exw${i}" rows="3" placeholder="Your reply..."></textarea>`).join("");
  else body = qs.map((qi, i) => `<div class="card" style="margin-top:12px"><div class="row">${spk(INTERVIEW[qi].q)}<b>${esc(INTERVIEW[qi].q)}</b></div><div class="ru" style="margin:4px 0 8px">${esc(INTERVIEW[qi].ru)}</div><textarea id="exs${i}" rows="4" placeholder="Ответьте голосом или напишите..."></textarea><div class="row" style="margin-top:6px">${micBtn("exs" + i)}</div></div>`).join("");
  $app.innerHTML = `<h1>🎓 Экзамен · ${s.title}</h1><p class="sub">Раздел ${ex.sec + 1} из ${SECTIONS.length}. ${s.desc}</p>${bar(pct(ex.sec, SECTIONS.length))}
  <div class="card" style="margin-top:14px">${body}<div class="row" style="margin-top:18px"><button class="btn primary" onclick="examNext()">${ex.sec < SECTIONS.length - 1 ? "Следующий раздел →" : "Завершить экзамен ✓"}</button><span class="spacer"></span><button class="btn small" onclick="if(confirm('Прервать экзамен? Результат не сохранится.')){abortExam()}">Прервать</button></div></div>`;
}
window.examStart = () => { ex = buildExam(); router(); };
window.examNext = () => {
  const s = SECTIONS[ex.sec], qs = ex.q[s.id], detail = [];
  if (["vocab", "grammar", "situations"].includes(s.id)) {
    const unanswered = qs.filter((q, i) => document.getElementById("ex" + i).dataset.sel === undefined).length;
    if (unanswered && !confirm(`Без ответа: ${unanswered}. Продолжить?`)) return;
    let ok = 0;
    qs.forEach((q, i) => { const sel = document.getElementById("ex" + i).dataset.sel; const right = String(q.a) === sel; if (right) ok++; else detail.push({ q: q.q, your: sel !== undefined ? q.options[sel] : "—", right: q.options[q.a] }); });
    ex.scores[s.id] = ok * 2;
  } else if (s.id === "writing") {
    let tot = 0;
    qs.forEach((w, i) => { const t = document.getElementById("exw" + i).value.trim(); const ev = evaluate(t, w.checks); const pts = Math.round(ev.score / 100 * 8 * 10) / 10; tot += pts;
      detail.push({ q: w.customer, your: t || "—", right: w.model, pts, max: 8, missed: ev.res.filter(r => !r.ok).map(r => r.label) }); });
    ex.scores[s.id] = Math.round(tot);
  } else {
    let tot = 0;
    qs.forEach((qi, i) => { const t = document.getElementById("exs" + i).value.trim(); const ev = t ? scoreAnswer(t, INTERVIEW[qi]) : { score: 0, res: [] }; const pts = Math.round(ev.score / 100 * 8 * 10) / 10; tot += pts;
      detail.push({ q: INTERVIEW[qi].q, your: t || "—", right: INTERVIEW[qi].model, pts, max: 8, missed: (ev.res || []).filter(r => !r.ok).map(r => r.label) }); });
    ex.scores[s.id] = Math.round(tot);
  }
  ex.answers[s.id] = detail;
  if (rec) rec.stop();
  if (ex.sec < SECTIONS.length - 1) { ex.sec++; return router(); }
  const total = SECTIONS.reduce((n, s) => n + (ex.scores[s.id] || 0), 0);
  const result = { date: new Date().toLocaleString("ru-RU"), total, scores: ex.scores, details: ex.answers, minutes: Math.round((Date.now() - ex.started) / 60000) };
  S.exams.push(result); save(); ex = null; T("exam.finish", { total, scores: result.scores });
  location.hash = `#/exam/result/${S.exams.length - 1}`;
};
function verdict(t) {
  if (t >= 85) return { emoji: "🟢", text: "Готовы к работе в чат-поддержке!", color: "ok" };
  if (t >= 70) return { emoji: "🟡", text: "Почти готовы. Можно откликаться на вакансии и параллельно подтянуть слабые разделы.", color: "amber" };
  if (t >= 50) return { emoji: "🟠", text: "Нужно ещё практики. Повторите слабые разделы и сдайте экзамен снова через несколько дней.", color: "amber" };
  return { emoji: "🔴", text: "Пока рано. Пройдите план ещё раз, особенно фразы и ролевые чаты.", color: "red" };
}
const ADVICE = {
  vocab: "Повторите карточки в разделе «Лексика», особенно слова с пометкой «Повторить», и переводите предложения, пока не будет 8 верных из 10.",
  grammar: "Повторите темы в разделе «Грамматика», где результат ниже 70%.",
  situations: "Перечитайте «Фразы для чата» — особенно разделы «Эмпатия», «Плохие новости» и «Передача специалисту».",
  writing: "Больше практикуйтесь в «Ролевых чатах» без подсказок. Помните структуру: приветствие → эмпатия → вопрос/решение → завершение.",
  speaking: "Тренируйте ответы на собеседовании вслух с микрофоном. Отвечайте полнее: 3–5 предложений."
};
function examResult(r) {
  const v = verdict(r.total);
  $app.innerHTML = `<a class="back" href="#/exam">← Экзамен</a><h1>🎓 Результат экзамена</h1><p class="sub">${r.date} · ${r.minutes} мин</p>
  <div class="card center"><div class="score-big" style="color:var(--${v.color})">${r.total}<span style="font-size:24px;color:var(--muted)">/100</span></div><p style="font-size:18px">${v.emoji} ${v.text}</p></div>
  <div class="card">${SECTIONS.map(s => { const sc = r.scores[s.id] || 0, p = pct(sc, s.max); return `<div style="margin-bottom:12px"><div class="row"><b style="flex:1">${s.title}</b><span class="tag ${grade(p)}">${sc} / ${s.max}</span></div>${bar(p)}${p < 70 ? `<div class="ru" style="margin-top:4px">📌 ${ADVICE[s.id]}</div>` : ""}</div>`; }).join("")}</div>
  <h2>Разбор ответов</h2>
  ${SECTIONS.map(s => { const d = (r.details || {})[s.id] || []; if (!d.length) return "";
    return `<div class="card"><h3>${s.title}</h3>${d.map(x => `<div class="list-item"><div style="flex:1"><div><b>${esc(x.q)}</b>${x.max ? ` <span class="tag ${grade(pct(x.pts, x.max))}">${x.pts}/${x.max}</span>` : ""}</div>
      <div class="ru">Ваш ответ: ${esc(x.your)}</div>${x.missed && x.missed.length ? `<div class="chk-no" style="font-size:14px">Не хватило: ${x.missed.map(esc).join(", ")}</div>` : ""}<div style="font-size:14px">✅ ${x.max ? "Пример" : "Правильно"}: ${esc(x.right)}</div></div></div>`).join("")}</div>`; }).join("") || '<div class="info">В тестовых разделах ошибок нет — отлично!</div>'}
  <div class="row"><button class="btn primary" onclick="examStart()">Сдать ещё раз</button><a class="btn" href="#/home">На главную</a></div>`;
}

// ================= ЛЕНТА (как в Instagram) =================
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function seededShuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const dayNum = () => Math.floor((Date.now() + 6 * 3600000) / 86400000);
const THEMES = ["green", "violet", "blue", "teal", "pink", "amber", "rose", "dark"];
function genPosts() {
  const W = allWords().map((w, i) => ({ id: "w" + i, acc: "support", theme: THEMES[i % THEMES.length], caption: `Слово для чат-поддержки: «${w.en}» 📌 Сохрани и повтори вечером!`, tags: "#словодня #лексика",
    slides: [{ emoji: "📚", label: "Слово", big: w.en, ru: w.ru }, { emoji: "💬", label: "В чате", big: w.ex }] }));
  const P = PHRASES.flatMap((s, si) => s.items.map((it, j) => ({ id: `p${si}_${j}`, acc: "support", theme: THEMES[(si + j) % THEMES.length], caption: `${s.title.replace(/^\d+\.\s*/, "")} — готовая фраза. ${s.tip}`, tags: "#фразадня #chatsupport",
    slides: [{ emoji: "💬", label: s.title.replace(/^\d+\.\s*/, ""), big: it[0], ru: it[1] }] })));
  const T = TOOLS.glossary.map((g, i) => ({ id: "t" + i, acc: "helpdesk", theme: "blue", caption: `Термин из хелпдеска: ${g[0]}. ${g[2]}`, tags: "#helpdesk #термины",
    slides: [{ emoji: "🖥️", label: "Термин", big: g[0], ru: g[1] }, { emoji: "💡", label: "Что это", big: g[1], ru: g[2] }] }));
  const I = INTERVIEW.map((q, i) => ({ id: "i" + i, acc: "upwork", theme: "dark", caption: `Вопрос с собеседования. ${q.tip}`, tags: "#собеседование #interview",
    slides: [{ emoji: "🎤", label: "Вопрос на интервью", big: q.q, ru: q.ru }, { emoji: "✅", label: "Пример ответа", big: q.model.length > 170 ? q.model.split(". ").slice(0, 3).join(". ") + "." : q.model }] }));
  return { W, P, T, I };
}
let FEED = null;
function buildFeed() {
  const r = rng(dayNum()), g = genPosts();
  const hand = seededShuffle(FEED_POSTS.map((p, i) => Object.assign({ id: "h" + i }, p)), r);
  const gen = seededShuffle([].concat(g.W, g.P, g.T, g.I), r);
  const out = [];
  while (hand.length || gen.length) { if (hand.length) out.push(hand.shift()); if (gen.length) out.push(gen.shift()); if (gen.length) out.push(gen.shift()); }
  const all = {}; out.forEach(p => all[p.id] = p);
  return { list: out, all, shown: 0 };
}
function slideHTML(s) {
  return `${s.emoji ? `<div class="emo">${s.emoji}</div>` : ""}${s.label ? `<div class="lbl">${esc(s.label)}</div>` : ""}${s.chat ? `<div class="cht">${s.chat.map(m => `<div class="${m[0]}">${esc(m[1])}</div>`).join("")}</div>` : ""}${s.big ? `<div class="bg">${esc(s.big)}</div>` : ""}${s.ru ? `<div class="rt">${esc(s.ru)}</div>` : ""}`;
}
function postHTML(p) {
  const a = FEED_ACCOUNTS[p.acc], liked = !!(S.liked || {})[p.id], saved = !!(S.savedPosts || {})[p.id];
  const likes = 40 + (p.id.split("").reduce((n, c) => n * 31 + c.charCodeAt(0), 7) % 900) + (liked ? 1 : 0);
  const n = p.slides.length;
  return `<article class="post" data-id="${p.id}">
    <div class="post-h"><div class="ava" style="--c:${a.color}">${a.avatar}</div><div><b>${a.name}</b> <span class="when">· ${1 + (likes % 20)} ч</span></div></div>
    <div class="media" ondblclick="likePost('${p.id}', true)">
      <div class="slides" onscroll="slideDots(this)">${p.slides.map(s => `<div class="slide th-${p.theme}">${slideHTML(s)}</div>`).join("")}</div>
      ${n > 1 ? `<span class="count">1/${n}</span>` : ""}<div class="bigheart">❤️</div></div>
    ${n > 1 ? `<div class="dots" style="margin-top:8px">${p.slides.map((s, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>` : ""}
    <div class="acts"><button onclick="likePost('${p.id}')" title="Нравится">${liked ? "❤️" : "🤍"}</button><button onclick="speakPost('${p.id}', this)" title="Послушать">🔊</button><span class="spacer"></span><button onclick="savePost('${p.id}', this)" title="Сохранить">${saved ? "🔖" : "📑"}</button></div>
    <div class="post-b"><b>${likes} отметок «Нравится»</b><br><b>${a.name}</b> ${esc(p.caption)} <span class="tags">${esc(p.tags || "")}</span></div>
    ${p.quiz ? `<div class="reveal">👉 Листайте, чтобы увидеть ответ</div>` : ""}
  </article>`;
}
window.slideDots = el => {
  const i = Math.round(el.scrollLeft / el.clientWidth), post = el.closest(".post");
  post.querySelectorAll(".dots i").forEach((d, j) => d.classList.toggle("on", i === j));
  const c = post.querySelector(".count"); if (c) c.textContent = `${i + 1}/${el.children.length}`;
};
window.likePost = (id, dbl) => {
  S.liked = S.liked || {};
  const post = document.querySelector(`.post[data-id="${id}"]`);
  if (dbl) { const h = post.querySelector(".bigheart"); h.classList.add("show"); setTimeout(() => h.classList.remove("show"), 700); if (S.liked[id]) return; }
  S.liked[id] = !S.liked[id]; save(); if (S.liked[id]) T("feed.like", { id });
  const old = post; old.outerHTML = postHTML(FEED.all[id]);
  const nb = document.querySelector(`.post[data-id="${id}"] .acts button`); if (nb && S.liked[id]) nb.classList.add("liked");
};
window.savePost = (id, btn) => { S.savedPosts = S.savedPosts || {}; if (S.savedPosts[id]) delete S.savedPosts[id]; else S.savedPosts[id] = Date.now(); save(); if (S.savedPosts[id]) T("feed.save", { id }); btn.textContent = S.savedPosts[id] ? "🔖" : "📑"; };
function enText(slide) { if (slide.emoji === "❌" || /^❌/.test(slide.label || "")) return ""; const parts = []; if (slide.chat) slide.chat.forEach(m => { if (!hasCyr(m[1])) parts.push(m[1]); }); if (slide.big && !hasCyr(slide.big)) parts.push(slide.big); return parts.join(" "); }
window.speakPost = (id, btn) => {
  const p = FEED.all[id], el = btn.closest(".post").querySelector(".slides");
  const i = Math.round(el.scrollLeft / el.clientWidth); const t = enText(p.slides[i]) || p.slides.map(enText).filter(Boolean).join(". ");
  if (t) speak(t);
};
let feedObs = null;
function feedMore() {
  const box = document.getElementById("feedlist"); if (!box) return;
  const next = FEED.list.slice(FEED.shown, FEED.shown + 6); FEED.shown += next.length;
  box.insertAdjacentHTML("beforeend", next.map(postHTML).join(""));
  if (FEED.shown >= FEED.list.length) { const s = document.getElementById("feedsentinel"); if (s) s.innerHTML = "<p class='center ru'>🎉 Вы посмотрели все посты на сегодня! Завтра лента перемешается.</p>"; }
}
function storiesToday() {
  const r = rng(dayNum() * 7 + 3), W = allWords(), PH = PHRASES.flatMap(s => s.items);
  const mistakes = FEED_POSTS.filter(p => p.acc === "mistakes"), tips = FEED_POSTS.filter(p => ["upwork", "mindset", "helpdesk"].includes(p.acc) && !p.quiz);
  const quizzes = FEED_POSTS.filter(p => p.quiz);
  const pick = a => a[Math.floor(r() * a.length)];
  const w = pick(W), ph = pick(PH), m = pick(mistakes), t = pick(tips), q = pick(quizzes), iq = pick(INTERVIEW);
  return [
    { key: "word", title: "Слово дня", icon: "📚", theme: "green", slides: [{ emoji: "📚", label: "Слово дня", big: w.en, ru: w.ru }, { emoji: "💬", label: "Пример", big: w.ex }] },
    { key: "phrase", title: "Фраза дня", icon: "💬", theme: "teal", slides: [{ emoji: "💬", label: "Фраза дня", big: ph[0], ru: ph[1] }] },
    { key: "mistake", title: "Ошибка дня", icon: "✏️", theme: "rose", slides: m.slides },
    { key: "quiz", title: "Квиз", icon: "🤔", theme: "violet", slides: q.slides },
    { key: "interview", title: "Интервью", icon: "🎤", theme: "dark", slides: [{ emoji: "🎤", label: "Вопрос дня", big: iq.q, ru: iq.ru + "\n\nПодумайте, как ответите, и листайте →" }, { emoji: "✅", label: "Пример ответа", big: iq.model.split(". ").slice(0, 3).join(". ") }] },
    { key: "tip", title: "Совет", icon: "💡", theme: t.theme, slides: t.slides }
  ];
}
let stv = null;
window.openStory = i => {
  const st = storiesToday(); stv = { st, i, s: 0, timer: null };
  document.body.insertAdjacentHTML("beforeend", `<div class="st-view" id="stview" onclick="if(event.target.id==='stview')closeStory()"><div class="st-box" id="stbox"></div></div>`);
  document.addEventListener("keydown", stKey); drawStory();
};
function stKey(e) { if (e.key === "Escape") closeStory(); if (e.key === "ArrowRight") storyStep(1); if (e.key === "ArrowLeft") storyStep(-1); }
function drawStory() {
  clearTimeout(stv.timer);
  const story = stv.st[stv.i], sl = story.slides[stv.s];
  S.storiesSeen = S.storiesSeen || {}; S.storiesSeen[dayNum() + story.key] = 1; save();
  const box = document.getElementById("stbox"); box.className = "st-box th-" + story.theme;
  box.innerHTML = `<div class="st-bars">${story.slides.map((x, j) => `<i><b style="width:${j < stv.s ? 100 : 0}%"></b></i>`).join("")}</div>
    <div class="st-top"><span style="font-size:20px">${story.icon}</span><b>${story.title}</b><button onclick="closeStory()">✕</button></div>
    <div class="st-nav" style="left:0" onclick="storyStep(-1)"></div><div class="st-nav" style="right:0" onclick="storyStep(1)"></div>
    ${slideHTML(sl)}${enText(sl) ? `<button class="st-snd" onclick="speak(${esc(JSON.stringify(enText(sl)))})">🔊 Послушать</button>` : ""}`;
  const bar = box.querySelectorAll(".st-bars b")[stv.s];
  requestAnimationFrame(() => { bar.style.transition = "width 8s linear"; bar.style.width = "100%"; });
  stv.timer = setTimeout(() => storyStep(1), 8000);
}
window.storyStep = d => {
  const story = stv.st[stv.i]; stv.s += d;
  if (stv.s >= story.slides.length) { stv.i++; stv.s = 0; }
  if (stv.s < 0) { stv.i--; stv.s = 0; }
  if (stv.i < 0) stv.i = 0;
  if (stv.i >= stv.st.length) return closeStory();
  drawStory();
};
window.closeStory = () => { if (!stv) return; clearTimeout(stv.timer); stv = null; document.removeEventListener("keydown", stKey); const v = document.getElementById("stview"); if (v) v.remove(); if ("speechSynthesis" in window) speechSynthesis.cancel(); const r = document.getElementById("storyrow"); if (r) r.outerHTML = storiesHTML(); };
function storiesHTML() {
  const seen = S.storiesSeen || {};
  return `<div class="stories" id="storyrow">${storiesToday().map((s, i) => `<div class="story ${seen[dayNum() + s.key] ? "seen" : ""}" onclick="openStory(${i})"><div class="ring"><div class="in">${s.icon}</div></div><small>${s.title}</small></div>`).join("")}</div>`;
}
function feed(p) {
  if (!FEED || FEED.day !== dayNum()) { FEED = buildFeed(); FEED.day = dayNum(); }
  FEED.shown = 0;
  const tab = p[0] === "saved" ? "saved" : "feed";
  const tabs = `<div class="tabs" style="justify-content:center"><a class="btn ${tab === "feed" ? "on" : ""}" href="#/feed">📱 Лента</a><a class="btn ${tab === "saved" ? "on" : ""}" href="#/feed/saved">🔖 Сохранённые (${Object.keys(S.savedPosts || {}).length})</a></div>`;
  if (tab === "saved") {
    const ids = Object.entries(S.savedPosts || {}).sort((a, b) => b[1] - a[1]).map(x => x[0]).filter(id => FEED.all[id]);
    $app.innerHTML = `<div class="feed">${tabs}${ids.length ? ids.map(id => postHTML(FEED.all[id])).join("") : "<p class='center ru'>Здесь будут посты, которые вы сохраните (📑).</p>"}</div>`;
    return;
  }
  $app.innerHTML = `<div class="feed">${tabs}${storiesHTML()}<div id="feedlist"></div><div id="feedsentinel" style="height:40px"></div></div>`;
  feedMore();
  if (feedObs) feedObs.disconnect();
  feedObs = new IntersectionObserver(es => { if (es[0].isIntersecting && document.getElementById("feedlist")) feedMore(); }, { rootMargin: "600px" });
  feedObs.observe(document.getElementById("feedsentinel"));
}

window.router = router;
window.resetPP = () => { pp = null; router(); };
window.resetMock = (noRender) => { mock = null; if (!noRender) router(); };
window.abortExam = () => { ex = null; router(); };
return { render(el) { $app = el; router(); }, stop() { if (rec) rec.stop(); if (window.closeStory) closeStory(); if ("speechSynthesis" in window) speechSynthesis.cancel(); $app = null; } };
}
