/* Shift under pressure: several short chats at the same time, each with its own
   countdown. No feedback while it runs, as at work; the report at the end shows
   the numbers a support team looks at and goes through every mistake.
   The running shift lives in memory and stands still while the screen is not open. */
/* eslint-disable */
export function createShift({ getApp, getS, save, T, esc, shuffle, pct, grade, spk, evaluate, hasCyr }) {
const C = () => window.SHIFT || { levels: [] }, CHATS = () => window.SHIFT_CHATS || [];
const PASS = 70, GRACE = .6, HOLD = 45;
const any = a => a[Math.floor(Math.random() * a.length)] || "";
const $ = id => document.getElementById(id);
const mmss = s => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
let g = null; // the running or finished shift

function menu() {
  const S = getS(), log = S.shiftLog || [];
  if (!C().levels.length) { getApp().innerHTML = `<h1>⏱️ Смена под давлением</h1><div class="info">Чаты ещё не загрузились. Подключитесь к интернету и откройте страницу снова.</div>`; return; }
  getApp().innerHTML = `<h1>⏱️ Смена под давлением</h1><p class="sub">Пишут сразу несколько клиентов, и каждый ждёт ответа. Нужно отвечать быстро, вежливо и по делу.</p>
  <div class="sh-levels">${C().levels.map(l => { const b = S.shift[l.id]; return `<div class="card"><div class="sh-ico">${l.icon}</div><h3>${esc(l.title)}</h3><p>Чатов сразу: ${l.slots}, за смену: ${l.total}.<br>На ответ: ${mmss(l.sec)}.${l.help ? "<br>С переводом и подсказками." : ""}</p>${b === undefined ? "" : `<p>Лучший результат: <span class="tag ${grade(b)}">${b}%</span></p>`}<button class="btn primary block" onclick="shStart('${l.id}')">Начать</button></div>`; }).join("")}</div>
  <div class="card"><h3>Как проходит смена</h3><ul><li>Следите за таймерами и первым отвечайте тому, у кого осталось меньше времени.</li><li>Нужные факты написаны над чатом.</li><li>Не успеваете? Напишите «One moment, please»: клиент подождёт ещё ${HOLD} секунд. Так можно один раз на каждое сообщение.</li><li>Если время вышло, клиент напомнит о себе. Если не ответить и после этого, он уйдёт.</li><li>Ошибки разберём в конце. Цель: ${PASS}%.</li></ul></div>
  ${log.length ? `<h2>Последние смены</h2><div class="card">${log.slice(-5).reverse().map(x => `<div class="list-item"><div style="flex:1"><b>${esc((C().levels.find(l => l.id === x.level) || {}).title || "")}</b><div class="ru">${esc(x.date)} · средний ответ ${x.art} с · ушли: ${x.lost}</div></div><span class="tag ${grade(x.score)}">${x.score}%</span></div>`).join("")}</div>` : ""}`;
}

window.shStart = id => {
  const level = C().levels.find(l => l.id === id);
  const queue = shuffle(CHATS()).slice(0, level.total).map(d => ({ d, state: "queue", turn: 0, log: [], res: [], draft: "", late: 0, retry: 0, times: [], left: 0, wait: 0 }));
  g = { level, chats: queue, active: null, next: 0, paused: false, over: false };
  T("shift.start", { level: id });
  board();
};
const live = () => g.chats.filter(c => c.state === "wait" || c.state === "typing");
const urgent = () => live().filter(c => c.state === "wait").sort((a, b) => a.left - b.left)[0] || live()[0] || null;
const push = (c, who, text, ru) => { c.log.push({ who, text, ru }); if (c === g.active) thread(); };

/** The customer's next message arrives and the countdown starts. */
function ask(c) {
  const t = c.d.turns[c.turn];
  Object.assign(c, { state: "wait", left: g.level.sec, spent: 0, nudged: false, held: false, tried: false });
  if (!g.active || g.active.state === "lost") { g.active = c; push(c, "c", t.msg, t.ru); composer(); } else push(c, "c", t.msg, t.ru);
  tabs();
}
function close(c, state) {
  c.state = state;
  if (g.chats.every(x => x.state === "closed" || x.state === "lost")) return finish();
  g.next = 4;
  if (state === "closed" && c === g.active) { g.active = urgent(); thread(); composer(); }
  else if (c === g.active) composer();
  tabs();
}

function step(dt) {
  const waiting = g.chats.filter(c => c.state === "queue");
  if (waiting.length && live().length < g.level.slots && (g.next -= dt) <= 0) { g.next = 9; ask(waiting[0]); }
  for (const c of live()) {
    if (c.state === "typing") { if ((c.wait -= dt) <= 0) ask(c); continue; }
    c.left -= dt; c.spent += dt;
    if (c.left <= 0 && !c.nudged) { c.nudged = true; c.late++; push(c, "c", any(C().nudges)); }
    if (c.left <= -g.level.sec * GRACE) { push(c, "c", any(C().leave)); close(c, "lost"); if (g.over) return; }
  }
  timers();
}
// One clock for the page, even if the trainer is created again. Long gaps (a hidden tab) are not counted.
clearInterval(window._shClock);
let at = Date.now();
window._shClock = setInterval(() => {
  const now = Date.now(), dt = Math.min(1, (now - at) / 1000); at = now;
  if (g && !g.over && !g.paused && $("shbox")) step(dt);
}, 250);

function board() {
  getApp().innerHTML = `<div id="shbox"><div class="row sh-top"><b>${g.level.icon} ${esc(g.level.title)}</b><span class="spacer"></span><span class="kbd" id="shcount"></span><button class="btn small" onclick="shPause()">Пауза</button><button class="btn small" onclick="shStop()">Закончить</button></div>
  <div id="shtabs" class="sh-tabs"></div><div id="shpause"></div><div id="shmain"><div id="shfacts"></div><div class="chat sh-thread" id="shthread" aria-live="polite"></div><div id="shcomp"></div></div></div>`;
  tabs(); thread(); composer(); paused();
}
function paused() {
  $("shmain").hidden = $("shtabs").hidden = g.paused;
  $("shpause").innerHTML = g.paused ? `<div class="card center"><h3>Пауза</h3><p>Клиенты подождут. Время остановлено.</p><button class="btn primary" onclick="shPause()">Продолжить</button></div>` : "";
}
function tabs() {
  if (!$("shtabs") || g.over) return;
  const shown = g.chats.filter(c => live().includes(c) || c === g.active);
  $("shtabs").innerHTML = shown.map(c => `<button data-i="${g.chats.indexOf(c)}" class="sh-tab" aria-pressed="${c === g.active}" onclick="shOpen(${g.chats.indexOf(c)})"><span class="sh-av">${c.d.avatar}</span><span><b>${esc(c.d.customer)}</b><small></small></span><i><u></u></i></button>`).join("") || `<p class="ru">Ждём клиентов…</p>`;
  $("shcount").textContent = `Чат ${g.chats.filter(c => c.state !== "queue").length} из ${g.chats.length}`;
  timers();
}
function timers() {
  document.querySelectorAll(".sh-tab").forEach(el => {
    const c = g.chats[el.dataset.i], w = c.state === "wait", p = c.left / g.level.sec;
    el.classList.toggle("warn", w && p <= .4 && p > 0); el.classList.toggle("late", c.state === "lost" || w && p <= 0); el.classList.toggle("idle", c.state === "typing");
    el.querySelector("small").textContent = w ? (c.left > 0 ? mmss(c.left) : "ждёт!") : c.state === "lost" ? "ушёл" : "печатает…";
    el.querySelector("u").style.width = (w ? Math.max(0, Math.min(1, p)) * 100 : 0) + "%";
  });
}
function thread() {
  const c = g.active, el = $("shthread"); if (!el) return;
  $("shfacts").innerHTML = c ? `<div class="sh-facts"><b>${esc(c.d.topic)}</b>${c.d.facts.map(f => `<span>${esc(f)}</span>`).join("")}</div>` : "";
  el.innerHTML = c ? c.log.map(m => `<div class="msg ${m.who === "c" ? "cust" : "agent"}">${esc(m.text)}${m.ru && g.level.help ? `<details><summary>Перевод</summary>${esc(m.ru)}</details>` : ""}</div>`).join("") : `<p class="center ru">Клиент сейчас напишет…</p>`;
  el.scrollTop = el.scrollHeight;
}
function composer() {
  const c = g.active, el = $("shcomp"); if (!el) return;
  if (!c) { el.innerHTML = ""; return; }
  if (c.state === "lost") { el.innerHTML = `<div class="badbox">Клиент не дождался ответа и ушёл. ${live().length ? "Помогите остальным." : "Сейчас напишет следующий."}</div>`; return; }
  el.innerHTML = `${g.level.help ? `<div class="tip" id="shgoal"></div>` : ""}<div class="sh-canned">${C().canned.map((x, i) => `<button class="btn small" onclick="shCanned(${i})">${esc(x[0])}</button>`).join("")}</div>
  <div class="sh-send"><textarea id="shtext" rows="2" lang="en" aria-label="Ответ клиенту" placeholder="Reply to ${esc(c.d.customer)}" oninput="shDraft(this.value)">${esc(c.draft)}</textarea><button class="btn primary" onclick="shSend()">Send</button></div><div id="sherr" class="chk-no" role="alert"></div>`;
  goal();
  const ta = $("shtext"); ta.focus({ preventScroll: true }); ta.setSelectionRange(ta.value.length, ta.value.length);
  ta.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); shSend(); } });
}
const goal = () => { const c = g.active; if ($("shgoal")) $("shgoal").textContent = "🎯 " + c.d.turns[Math.min(c.turn, c.d.turns.length - 1)].goal; };

window.shOpen = i => { g.active = g.chats[i]; tabs(); thread(); composer(); };
window.shDraft = v => { if (g.active) g.active.draft = v; };
window.shCanned = i => { const c = g.active, ta = $("shtext"); c.draft = (c.draft && !/\s$/.test(c.draft) ? c.draft + " " : c.draft) + C().canned[i][1]; ta.value = c.draft; ta.focus({ preventScroll: true }); };
window.shPause = () => { g.paused = !g.paused; paused(); if (!g.paused) { thread(); composer(); } };
window.shStop = () => { if (!confirm("Закончить смену сейчас? Чаты без ответа не засчитаются.")) return; g.stopped = true; finish(); };
window.shSend = () => {
  const c = g.active, text = $("shtext").value.trim();
  if (!text) return;
  if (c.state !== "wait") { $("sherr").textContent = "Клиент печатает, подождите секунду."; return; }
  if (hasCyr(text)) { $("sherr").textContent = "В ответе русские буквы. Переключите раскладку."; return; }
  $("sherr").textContent = "";
  const t = c.d.turns[c.turn], ev = evaluate(text, t.checks), q = pct(ev.res.filter(r => r.ok).length, ev.res.length);
  c.draft = ""; $("shtext").value = ""; push(c, "a", text);
  // "One moment, please" buys time once per message.
  if (q < 50 && !c.held && evaluate(text, ["hold"]).res[0].ok) { c.held = true; c.left = Math.max(0, c.left) + HOLD; push(c, "c", any(C().hold)); return tabs(); }
  if (q < 50 && !c.tried) { c.tried = true; c.retry++; c.left = Math.max(c.left, g.level.sec / 2); push(c, "c", any(C().confused)); return tabs(); }
  c.times.push(c.spent);
  c.res.push({ q, text, late: c.nudged, miss: ev.res.filter(r => !r.ok).map(r => r.label) });
  c.turn++;
  if (c.turn >= c.d.turns.length) return close(c, "closed");
  c.state = "typing"; c.wait = 2 + Math.random() * 3; goal(); tabs();
};

function finish() {
  g.over = true;
  for (const c of g.chats) {
    const n = c.d.turns.length;
    c.quality = Math.round(c.res.reduce((a, r) => a + r.q, 0) / n);
    c.score = Math.round(c.quality * .7 + pct(c.res.filter(r => !r.late).length, n) * .3);
    c.csat = c.state === "closed" ? Math.max(1, 5 - c.late - c.retry - (c.quality < 75 ? 1 : 0)) : 1;
  }
  const seen = g.chats.filter(c => c.state !== "queue");
  g.sum = { score: Math.round(avg(g.chats.map(c => c.score))), lost: g.chats.filter(c => c.state === "lost").length, frt: Math.round(avg(seen.filter(c => c.times.length).map(c => c.times[0]))), art: Math.round(avg(g.chats.flatMap(c => c.times))), csat: avg(seen.map(c => c.csat)), quality: Math.round(avg(g.chats.map(c => c.quality))) };
  if (seen.some(c => c.res.length)) {
    const S = getS(), id = g.level.id;
    S.shift[id] = Math.max(S.shift[id] || 0, g.sum.score);
    S.shiftLog = [...(S.shiftLog || []), { level: id, date: new Date().toLocaleDateString("ru-RU"), score: g.sum.score, art: g.sum.art, lost: g.sum.lost }].slice(-20);
    save(); T("shift.finish", { id, score: g.sum.score, lost: g.sum.lost, art: g.sum.art });
  }
  report(); window.scrollTo(0, 0);
}
function report() {
  const s = g.sum, stat = (v, en, ru) => `<div class="card center"><div class="sh-num">${v}</div><b>${en}</b><div class="ru">${ru}</div></div>`;
  const late = g.chats.reduce((n, c) => n + c.late, 0);
  const tip = s.score >= PASS && !s.lost ? "Отличная смена! Попробуйте уровень сложнее." : s.lost || late > 2 ? "Главное сейчас — скорость. Когда не успеваете, сначала отправьте «One moment, please», потом ищите ответ." : "Скорость хорошая. Теперь следите, чтобы в ответе были все нужные факты из карточки.";
  getApp().innerHTML = `<a class="back" href="#/shift" onclick="shMenu();return false">← К выбору смены</a><h1>Отчёт о смене</h1><p class="sub">${esc(g.level.title)}</p>
  <div class="card center"><div class="score-big" style="color:var(--${s.score >= PASS ? "ok" : s.score >= 50 ? "amber" : "red"})">${s.score}%</div><p>${tip}</p><div class="row" style="justify-content:center"><button class="btn primary" onclick="shStart('${g.level.id}')">Ещё одна смена</button><button class="btn" onclick="shMenu()">Другой уровень</button></div></div>
  <div class="sh-stats">${stat(s.frt ? s.frt + " с" : "—", "FRT", "первый ответ")}${stat(s.art ? s.art + " с" : "—", "ART", "средний ответ")}${stat(s.csat.toFixed(1), "CSAT", "оценка из 5")}${stat(s.quality + "%", "Quality", "качество ответов")}${stat(s.lost, "Missed", "клиенты ушли")}</div>
  <h2>Разбор чатов</h2>${g.chats.map(c => `<details class="card sh-rev" ${c.score < PASS ? "open" : ""}><summary>${c.d.avatar} ${esc(c.d.customer)}: ${esc(c.d.topic)} <span class="tag ${grade(c.score)}">${c.state === "queue" ? "не начат" : c.score + "%"}</span></summary>
  ${c.d.turns.map((t, i) => { const r = c.res[i]; return `<div class="sh-turn"><div><b>${esc(t.msg)}</b><div class="ru">${esc(t.ru)}</div></div>${r ? `<div>Вы: ${esc(r.text)}</div>${r.miss.length ? `<div class="chk-no">Не хватило: ${r.miss.map(esc).join("; ")}</div>` : `<div class="chk-ok">✓ Всё нужное есть</div>`}${r.late ? `<div class="chk-no">Ответ опоздал</div>` : ""}` : `<div class="chk-no">Нет ответа</div>`}${!r || r.miss.length ? `<div class="row sh-model">${spk(t.model)}<span>${esc(t.model)}</span></div>` : ""}</div>`; }).join("")}</details>`).join("")}`;
}
window.shMenu = () => { g = null; menu(); window.scrollTo(0, 0); };

return function shift() {
  if (!g) return menu();
  if (g.over) return report();
  g.paused = true; board(); // came back to a running shift: continue when ready
};
}
