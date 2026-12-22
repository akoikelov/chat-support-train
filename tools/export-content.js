// Exports the trainer content from js/data-*.js (the standalone version) into backend/db/content/content.json.
// Usage: node tools/export-content.js [js] [backend/db/content/content.json]
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = process.argv[2] || "js";
const out = process.argv[3] || "backend/db/content/content.json";
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f });
// GRAMMAR is used as a global by data-chunks.js
["data-vocab.js", "data-grammar.js"].forEach(run);
ctx.GRAMMAR = ctx.window.GRAMMAR;
["data-chunks.js", "data-interview.js", "data-roleplay.js", "data-exam.js", "data-tools.js", "data-feed.js"].forEach(run);
const W = ctx.window, items = [];
const add = (kind, key, data, position) => items.push({ kind, key: String(key).toLowerCase(), position, data: JSON.parse(JSON.stringify(data)) });
const pad = i => String(i + 1).padStart(2, "0");
W.VOCAB.forEach((t, i) => add("vocab", t.id, t, i));
W.PHRASES.forEach((s, i) => add("phrases", s.id, s, i));
W.GRAMMAR.forEach((g, i) => add("grammar", g.id, g, i));
W.INTERVIEW.forEach((q, i) => add("interview", "q" + pad(i), q, i));
add("survival", "main", { items: W.SURVIVAL }, 0);
add("upwork", "main", W.UPWORK, 0);
W.ROLEPLAYS.forEach((r, i) => add("roleplay", r.id, r, i));
add("exam", "main", W.EXAM, 0);
W.PLAN.forEach((w, i) => add("plan", "week" + w.week, w, i));
add("tools", "main", W.TOOLS, 0);
add("feed_accounts", "main", { accounts: W.FEED_ACCOUNTS }, 0);
W.FEED_POSTS.forEach((p, i) => add("post", "h" + pad(i), p, i));
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify({ items }, null, 1));
console.log(`${items.length} items → ${out}`);
