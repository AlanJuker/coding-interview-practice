const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const quiz = require("../quiz.js");

// Track files call the global addTrack, like they do in the browser.
globalThis.addTrack = quiz.addTrack;
const trackDir = path.join(__dirname, "..", "tracks");
const trackFiles = fs.readdirSync(trackDir).filter((f) => f.endsWith(".js"));
for (const f of trackFiles) require(path.join(trackDir, f));
const { TRACKS, pickQuestions, markDone, grade } = quiz;

test("every track file is loaded by index.html", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  for (const f of trackFiles) assert.ok(html.includes(`tracks/${f}`), `${f} is missing from index.html`);
});

test("tracks and questions are well formed", () => {
  const trackIds = new Set();
  const questionIds = new Set();
  for (const t of TRACKS) {
    assert.ok(!trackIds.has(t.id), `duplicate track ${t.id}`);
    trackIds.add(t.id);
    assert.match(t.id, /^[a-z0-9-]+$/, t.id);
    assert.ok(t.title && t.description && t.size > 0, t.id);
    for (const q of t.questions) {
      assert.ok(!questionIds.has(q.id), `duplicate question ${q.id}`);
      questionIds.add(q.id);
      assert.ok(q.topic && q.prompt.length > 10, q.id);
      if (q.type === "mc") {
        assert.equal(q.options.length, 4, q.id);
        assert.equal(new Set(q.options).size, 4, `${q.id} has duplicate options`);
        assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, q.id);
        assert.ok(q.explanation, q.id);
      } else {
        assert.equal(q.type, "open", q.id);
        assert.ok(q.modelAnswer, q.id);
      }
    }
  }
});

test("unseen questions come first, then the ones done longest ago", () => {
  const qs = ["a", "b", "c", "d"].map((id) => ({ id }));
  assert.deepEqual(pickQuestions(qs, 2).map((q) => q.id), ["a", "b"]);
  let seen = markDone({}, ["a", "b"], 1);
  assert.deepEqual(pickQuestions(qs, 2, seen).map((q) => q.id), ["c", "d"]);
  seen = markDone(seen, ["c", "d"], 2);
  seen = markDone(seen, ["a"], 3);
  assert.deepEqual(pickQuestions(qs, 3, seen).map((q) => q.id), ["b", "c", "d"]);
});

test("only multiple choice counts toward the score", () => {
  const qs = [
    { id: "1", type: "mc", answer: 0 },
    { id: "2", type: "mc", answer: 2 },
    { id: "3", type: "open" },
  ];
  assert.deepEqual(grade(qs, { 1: 0, 2: 1, 3: "texto" }), { correct: 1, total: 2, percent: 50 });
});
