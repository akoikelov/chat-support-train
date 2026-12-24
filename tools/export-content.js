// Exports the trainer content from js/data-*.js (the standalone version) into backend/db/content/content.json.
// Usage: node tools/export-content.js [js] [backend/db/content/content.json]
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = process.argv[2] || "js";
const out = process.argv[3] || "backend/db/content/content.json";
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f });
// GRAMMAR is used as a global by data-chunks.js (which adds two more topics; data-lessons.js then explains them all)
["data-vocab.js", "data-minichats.js", "data-sentences.js", "data-grammar.js"].forEach(run);
ctx.GRAMMAR = ctx.window.GRAMMAR;
["data-chunks.js", "data-lessons.js", "data-interview.js", "data-roleplay.js", "data-helpdesk.js", "data-shift.js", "data-exam.js", "data-tools.js", "data-feed.js", "data-comics.js"].forEach(run);
const W = ctx.window, items = [];
const add = (kind, key, data, position) => items.push({ kind, key: String(key).toLowerCase(), position, data: JSON.parse(JSON.stringify(data)) });
const pad = i => String(i + 1).padStart(2, "0");
// Every word needs its sentences to translate: { word: [{ ru, en, note? }] }.
W.VOCAB.forEach((t, i) => add("vocab", t.id, { ...t, sentences: Object.fromEntries(t.words.map(([w]) => {
  const list = W.SENTENCES[w] || [];
  if (list.length < 3) throw new Error(`data-sentences.js: "${w}" has ${list.length} sentences, needs at least 3`);
  const bad = list.find(s => !s.g.every(id => W.GRAMMAR.some(g => g.id === id)));
  if (bad) throw new Error(`data-sentences.js: unknown grammar topic in "${bad.ru}"`);
  return [w, list];
})) }, i));
W.PHRASES.forEach((s, i) => add("phrases", s.id, s, i));
W.GRAMMAR.forEach((g, i) => add("grammar", g.id, g, i));
W.INTERVIEW.forEach((q, i) => add("interview", "q" + pad(i), q, i));
add("survival", "main", { items: W.SURVIVAL }, 0);
add("upwork", "main", W.UPWORK, 0);
W.ROLEPLAYS.forEach((r, i) => add("roleplay", r.id, r, i));
add("helpdesk", "main", W.HELPDESK, 0);
W.TICKETS.forEach((t, i) => add("ticket", t.id, t, i));
add("shift", "main", W.SHIFT, 0);
W.SHIFT_CHATS.forEach((c, i) => add("shift_chat", c.id, c, i));
add("exam", "main", W.EXAM, 0);
W.PLAN.forEach((w, i) => add("plan", "week" + w.week, w, i));
add("tools", "main", W.TOOLS, 0);
add("feed_accounts", "main", { accounts: W.FEED_ACCOUNTS }, 0);
W.FEED_POSTS.forEach((p, i) => add("post", "h" + pad(i), p, i));
// Every grammar lesson must be findable in the plan: ticking it there opens its sentences.
const tasks = W.PLAN.flatMap(w => w.days.flat());
W.GRAMMAR.forEach(g => { if (!tasks.includes("Грамматика: " + g.task)) throw new Error(`plan has no task for grammar ${g.id}: ${g.task}`); });
// Comics use only what the plan has reached by their day, and every day with new words or grammar has one.
const days = W.PLAN.flatMap(w => w.days), dayOf = task => days.findIndex(d => d.includes(task)) + 1;
const wordDay = {}, lessonDays = new Set();
W.VOCAB.forEach(t => { const d = dayOf(`Лексика: «${t.title}»`); if (d) lessonDays.add(d); t.words.forEach(([w]) => { wordDay[w] = d || Infinity; }); });
const topicDay = Object.fromEntries(W.GRAMMAR.map(g => [g.id, dayOf("Грамматика: " + g.task)]));
Object.values(topicDay).forEach(d => lessonDays.add(d));
W.COMICS.forEach((c, i) => {
  const bad = m => { throw new Error(`data-comics.js, "${c.title}": ${m}`); };
  c.grammar.forEach(g => { if (!(topicDay[g] <= c.day)) bad(`grammar ${g} comes later than day ${c.day}`); });
  const words = new Set();
  for (const [, form, key] of JSON.stringify(c.panels).matchAll(/\[([A-Za-z][^\]:"{}]*)(?::([^\]"]+))?\]/g)) {
    const w = key || form.toLowerCase();
    if (!(wordDay[w] <= c.day)) bad(`word "${w}" is ${wordDay[w] ? "learned later" : "not in the vocabulary"}`);
    words.add(w);
  }
  add("comic", c.id, { ...c, words: [...words] }, i);
});
[...lessonDays].forEach(d => { if (!W.COMICS.some(c => c.day === d)) throw new Error(`data-comics.js: no comic for day ${d}`); });
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify({ items }, null, 1));
console.log(`${items.length} items → ${out}`);
