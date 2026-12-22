/* Helpdesk simulator: a queue of tickets from a made-up shop. The learner reads
   the customer card and the knowledge base, writes a reply (and an internal
   note), sets the ticket fields and submits. Each step is graded: 60% for the
   writing, 40% for the fields. State: S.desk[id] (tickets in work), S.helpdesk[id] (best scores). */
/* eslint-disable */
export function createHelpdesk({ getApp, getS, save, T, esc, pct, grade, bar, spk, evaluate, hasCyr, words }) {
const D = () => window.HELPDESK || {}, all = () => window.TICKETS || [];
const STATUS = { New: ["Новый", "ещё никто не ответил"], Open: ["В работе", "отвечать должны мы"], Pending: ["Ждём клиента", "нужен ответ клиента"], "On-hold": ["Ждём команду", "решает другая команда"], Solved: ["Решён", "всё готово"] };
const PRIORITY = { Low: "низкий", Normal: "обычный", High: "высокий", Urgent: "срочно" };
const LEVEL = l => "⭐".repeat(l);
const st = id => getS().desk[id];
const statusOf = t => st(t.id)?.status || "New";
const pill = s => `<span class="hd-st s-${s.toLowerCase()}">${s}</span>`;
let tab = "reply", hint = false, filter = "All"; // only about the open screen

function start(t) {
  return getS().desk[t.id] = { turn: 0, status: "New", log: [{ who: "c", text: t.turns[0].msg, ru: t.turns[0].ru }], scores: [], fb: null, draft: { reply: "", note: "" }, f: { priority: "", tags: [], group: "Support", status: "" } };
}

function list() {
  const ts = all(), S = getS();
  if (!ts.length) { getApp().innerHTML = `<h1>🎫 Тренажёр хелпдеска</h1><div class="info">Тикеты ещё не загрузились. Подключитесь к интернету и откройте страницу снова.</div>`; return; }
  const done = ts.filter(t => S.helpdesk[t.id] !== undefined).length, n = s => ts.filter(t => statusOf(t) === s).length;
  const shown = ts.filter(t => filter === "All" || statusOf(t) === filter);
  getApp().innerHTML = `<h1>🎫 Тренажёр хелпдеска</h1><p class="sub">Вы работаете в поддержке магазина Meow Shop. Разберите тикеты так, как это делают в Zendesk и похожих программах.</p>
  <details class="card hd-how" ${done ? "" : "open"}><summary>Как работать с тикетом</summary><ol><li>Прочитайте письмо и карточку клиента.</li><li>Найдите правило в базе знаний (Knowledge base).</li><li>Напишите ответ клиенту. Можно взять готовый шаблон (Macro).</li><li>Если нужна другая команда, выберите группу и оставьте ей заметку (Internal note).</li><li>Поставьте приоритет, тег и статус, потом нажмите Submit.</li></ol>
  <div class="hd-legend">${Object.entries(STATUS).map(([s, [a, b]]) => `<div>${pill(s)} ${a}: ${b}</div>`).join("")}</div></details>
  <div class="tabs hd-views">${["All", ...Object.keys(STATUS)].map(s => `<button class="btn small ${filter === s ? "on" : ""}" onclick="hdFilter('${s}')">${s === "All" ? "Все" : s} ${s === "All" ? ts.length : n(s)}</button>`).join("")}</div>
  <div class="card hd-list">${shown.map(t => { const b = S.helpdesk[t.id]; return `<a class="hd-row" href="#/helpdesk/${t.id}"><span class="hd-av">${t.avatar}</span><span class="hd-sub"><b>${esc(t.subject)}</b><small>#${t.num} · ${esc(t.customer)} · ${LEVEL(t.level)}</small></span><span class="hd-end">${pill(statusOf(t))}${b === undefined ? "" : `<span class="tag ${grade(b)}">${b}%</span>`}</span></a>`; }).join("") || `<p class="center ru">Здесь пока нет тикетов.</p>`}</div>
  <p class="center ru">Разобрано тикетов: ${done} из ${ts.length}</p>`;
}

function ticket(t) {
  const s = st(t.id) || start(t), turn = t.turns[s.turn], last = s.turn === t.turns.length - 1;
  const thread = s.log.map(m => `<div class="msg ${m.who === "c" ? "cust" : m.who === "n" ? "hd-note" : "agent"}"><div class="who">${m.who === "c" ? `${t.avatar} ${esc(t.customer)}` : m.who === "n" ? "🔒 Internal note: видит только команда" : "Вы"}</div>${esc(m.text)}${m.ru ? `<details><summary>Перевод</summary>${esc(m.ru)}</details>` : ""}</div>`).join("");
  getApp().innerHTML = `<a class="back" href="#/helpdesk">← Все тикеты</a>
  <h1 class="hd-title">${esc(t.subject)}</h1><p class="sub">${pill(s.status)} #${t.num} · ${esc(t.channel)} · ${LEVEL(t.level)}${t.turns.length > 1 ? ` · шаг ${s.turn + 1} из ${t.turns.length}` : ""}</p>
  <div class="hd"><div class="chat hd-thread">${thread}</div>
  <aside class="hd-side"><div class="card"><h3>${t.avatar} ${esc(t.customer)}</h3><div class="ru">${esc(t.email)}</div><dl>${t.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
  <details class="card hd-kb"><summary>📚 Knowledge base: база знаний</summary>${(D().articles || []).map(([en, ru, rows]) => `<details><summary>${esc(en)} <small>${esc(ru)}</small></summary><ul>${rows.map(r => `<li>${esc(r)}</li>`).join("")}</ul></details>`).join("")}</details></aside>
  <div class="hd-work">${s.fb ? result(t, s, last) : composer(t, s, turn)}</div></div>`;
}

function composer(t, s, turn) {
  const f = s.f, note = tab === "note";
  return `<div class="card hd-comp ${note ? "is-note" : ""}">
  <div class="hd-tabs" role="tablist"><button role="tab" aria-selected="${!note}" onclick="hdTab('reply')">Public reply<small>ответ клиенту</small></button><button role="tab" aria-selected="${note}" onclick="hdTab('note')">Internal note<small>заметка команде</small></button></div>
  ${note ? "" : `<select aria-label="Macro: готовый ответ" onchange="hdMacro(this)"><option value="">Macro: вставить готовый ответ…</option>${(D().macros || []).map((m, i) => `<option value="${i}">${esc(m[0])} (${esc(m[1])})</option>`).join("")}</select>`}
  <textarea id="hdtext" rows="${note ? 4 : 8}" lang="en" aria-label="${note ? "Заметка команде" : "Ответ клиенту"}" placeholder="${note ? "Note for your team: order number, what happened, what to do" : "Write a reply to the customer"}" oninput="hdDraft(this.value)">${esc(s.draft[tab])}</textarea>
  <div class="hd-fields"><label>Group <small>кто решает</small><select onchange="hdSet('group',this.value)">${(D().groups || []).map(([g, ru]) => `<option value="${g}" ${f.group === g ? "selected" : ""}>${g} (${ru})</option>`).join("")}</select></label>
  <label>Priority <small>приоритет</small><select onchange="hdSet('priority',this.value)"><option value="">Выберите</option>${Object.entries(PRIORITY).map(([p, ru]) => `<option value="${p}" ${f.priority === p ? "selected" : ""}>${p} (${ru})</option>`).join("")}</select></label></div>
  <div class="hd-lab">Tags <small>тема тикета</small></div><div class="hd-chips">${(D().tags || []).map(x => `<button aria-pressed="${f.tags.includes(x)}" onclick="hdTag(this,'${x}')">${x}</button>`).join("")}</div>
  <div class="hd-lab">Submit as <small>новый статус</small></div><div class="hd-chips hd-status">${Object.keys(STATUS).slice(1).map(x => `<button aria-pressed="${f.status === x}" onclick="hdStatus(this,'${x}')"><b>${x}</b><small>${STATUS[x][0]}</small></button>`).join("")}</div>
  <div id="hdhint">${hint || t.level === 1 ? `<div class="tip">🎯 ${esc(turn.goal)}</div>` : ""}</div>
  <div class="row"><button class="btn primary" style="flex:1" onclick="hdSubmit()">Submit</button>${t.level === 1 ? "" : `<button class="btn" onclick="hdHint()">Подсказка</button>`}</div><div id="hderr" class="chk-no" role="alert"></div></div>`;
}

const FIELD = { status: "Status", priority: "Priority", tags: "Tags", group: "Group" };
function check(t, s) {
  const turn = t.turns[s.turn], { reply, note } = s.draft, out = { writing: [], fields: [], warn: [] };
  let w = null;
  const add = (label, ok) => out.writing.push({ label, ok });
  if (turn.reply === false) add("на спам не отвечаем", !reply.trim());
  else {
    const ev = evaluate(reply, turn.checks);
    ev.res.forEach(r => add(r.label, r.ok));
    if (reply.trim()) out.warn.push(...ev.warnings); else out.warn.push(note.trim() ? "Ответ клиенту пустой. Заметку (Internal note) клиент не видит." : "Вы не написали ответ клиенту.");
    if (/\[[^\]]*\]/.test(reply)) add("заполните все места в [скобках] из шаблона", false);
    const text = reply.toLowerCase().replace(/[’‘`]/g, "'");
    (turn.forbid || []).forEach(([re, label]) => { if (new RegExp(re, "i").test(text)) { add("ошибка: " + label, false); out.serious = true; } });
  }
  if (turn.note) {
    const ev = evaluate(note, turn.note);
    ev.res.forEach(r => add("заметка: " + r.label, r.ok));
    if (!note.trim()) out.warn.push("Другой команде нужна заметка (Internal note): без неё непонятно, что делать.");
    else if (hasCyr(note)) out.warn.push("Заметку тоже пишем по-английски.");
  }
  w = pct(out.writing.filter(x => x.ok).length, out.writing.length);
  if (turn.reply !== false && (hasCyr(reply) || words(reply).length < 4)) w = Math.min(w, 30);
  for (const k of Object.keys(turn.do)) {
    const good = turn.do[k], mine = s.f[k], ok = k === "tags" ? mine.some(x => good.includes(x)) : good.includes(mine);
    out.fields.push({ k, ok, mine: k === "tags" ? mine.join(", ") : mine, good: good[0], why: (turn.why || {})[k] });
  }
  out.score = Math.round(w * .6 + pct(out.fields.filter(x => x.ok).length, out.fields.length) * .4);
  // A promise against the rules or leaked data is a fail at work, whatever else is right.
  if (out.serious) { out.score = Math.min(out.score, 40); out.warn.push("Это серьёзная ошибка для работы, поэтому оценка не выше 40%."); }
  if (hint && t.level > 1) { out.score = Math.max(0, out.score - 10); out.hint = true; }
  return out;
}

const copy = (title, text) => `<details open><summary>${title}</summary><div class="row hd-model">${spk(text)}<div>${esc(text)}</div></div></details>`;
function result(t, s, last) {
  const fb = s.fb, turn = t.turns[s.turn], total = Math.round(s.scores.reduce((a, b) => a + b, 0) / s.scores.length);
  const next = all().find(x => getS().helpdesk[x.id] === undefined && x.id !== t.id);
  const stars = Math.max(1, Math.round(total / 20));
  return `<div class="card"><h3>Оценка шага: <span class="tag ${grade(fb.score)}">${fb.score}%</span></h3>${fb.hint ? `<div class="ru">−10% за подсказку</div>` : ""}
  <div class="hd-lab">Текст</div><ul class="hd-checks">${fb.writing.map(x => `<li class="${x.ok ? "chk-ok" : "chk-no"}">${x.ok ? "✓" : "✗"} ${esc(x.label)}</li>`).join("")}</ul>${fb.warn.map(x => `<div class="chk-no">${esc(x)}</div>`).join("")}
  <div class="hd-lab">Поля тикета</div><ul class="hd-checks">${fb.fields.map(x => `<li><span class="${x.ok ? "chk-ok" : "chk-no"}">${x.ok ? "✓" : "✗"} ${FIELD[x.k]}: ${esc(x.mine || "не выбрано")}${x.ok ? "" : ` → <b>${esc(x.good)}</b>`}</span>${x.why && (!x.ok || x.k === "status") ? `<div class="ru">${esc(x.why)}</div>` : ""}</li>`).join("")}</ul>
  ${turn.model ? copy("Пример хорошего ответа", turn.model) : ""}${turn.noteModel ? copy("Пример заметки", turn.noteModel) : ""}
  ${last ? `<div class="center hd-final"><div class="score-big" style="color:var(--${total >= 80 ? "ok" : total >= 60 ? "amber" : "red"})">${total}%</div><p>Оценка клиента (CSAT): <span aria-label="${stars} из 5">${"★".repeat(stars)}${"☆".repeat(5 - stars)}</span></p></div>
  <div class="row"><button class="btn" onclick="hdRestart()">Пройти заново</button>${next ? `<a class="btn primary" style="flex:1" href="#/helpdesk/${next.id}">Следующий тикет</a>` : `<a class="btn primary" style="flex:1" href="#/helpdesk">Все тикеты</a>`}</div>`
  : `<button class="btn primary block" onclick="hdNext()">Клиент ответил: продолжить</button>`}</div>`;
}

let cur = null; // the ticket on the screen
const draw = () => ticket(cur);
window.hdFilter = s => { filter = s; list(); };
window.hdTab = x => { tab = x; draw(); document.getElementById("hdtext").focus({ preventScroll: true }); };
window.hdDraft = v => { st(cur.id).draft[tab] = v; save(); };
window.hdMacro = el => {
  const m = D().macros[el.value], d = st(cur.id).draft; el.value = "";
  if (!m || (d.reply.trim() && !confirm("Заменить ваш текст шаблоном?"))) return;
  d.reply = m[2].replace("[name]", cur.level === 1 ? cur.customer.split(" ")[0] : "[name]"); save(); draw();
};
window.hdSet = (k, v) => { st(cur.id).f[k] = v; save(); };
window.hdTag = (el, x) => { const f = st(cur.id).f, on = !f.tags.includes(x); f.tags = on ? [...f.tags, x] : f.tags.filter(y => y !== x); el.setAttribute("aria-pressed", on); save(); };
window.hdStatus = (el, x) => { st(cur.id).f.status = x; el.parentNode.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === el)); save(); };
window.hdHint = () => { hint = true; document.getElementById("hdhint").innerHTML = `<div class="tip">🎯 ${esc(cur.turns[st(cur.id).turn].goal)}</div>`; };
window.hdSubmit = () => {
  const s = st(cur.id), miss = [!s.f.priority && "Priority", !s.f.tags.length && "Tags", !s.f.status && "Submit as"].filter(Boolean);
  if (miss.length) { document.getElementById("hderr").textContent = "Заполните поля: " + miss.join(", ") + "."; return; }
  s.fb = check(cur, s); s.scores.push(s.fb.score); s.status = s.f.status;
  if (s.draft.note.trim()) s.log.push({ who: "n", text: s.draft.note.trim() });
  if (s.draft.reply.trim()) s.log.push({ who: "a", text: s.draft.reply.trim() });
  s.draft = { reply: "", note: "" }; tab = "reply"; hint = false;
  if (s.scores.length === cur.turns.length) {
    const S = getS(), total = Math.round(s.scores.reduce((a, b) => a + b, 0) / s.scores.length);
    S.helpdesk[cur.id] = Math.max(S.helpdesk[cur.id] || 0, total); save(); T("helpdesk.ticket", { id: cur.id, score: total });
  } else { save(); T("pet.answer", { ok: s.fb.score >= 60 }); }
  draw(); document.querySelector(".hd-work").scrollIntoView({ block: "start" });
};
window.hdNext = () => {
  const s = st(cur.id), n = cur.turns[++s.turn];
  s.log.push({ who: "c", text: n.msg, ru: n.ru }); s.fb = null; s.status = "Open"; s.f.status = ""; save();
  draw(); document.querySelector(".hd-thread").lastElementChild.scrollIntoView({ block: "center" });
};
window.hdRestart = () => { start(cur); save(); draw(); window.scrollTo(0, 0); };

return function helpdesk(p) {
  cur = all().find(t => t.id === p[0]) || null; tab = "reply"; hint = false;
  // A ticket edited in the admin may have fewer steps than the saved work.
  if (cur && st(cur.id) && !cur.turns[st(cur.id).turn]) start(cur);
  cur ? draw() : list();
};
}
