// Pure quiz logic: track registry, question selection and scoring. No DOM access, so it runs in Node tests too.

const TRACKS = [];

// Each file in tracks/ calls this once.
function addTrack(track) {
  TRACKS.push(track);
}

const timesDone = (seen, id) => seen[id]?.n || 0;
const lastDone = (seen, id) => seen[id]?.at || 0;

// No randomness: questions done the fewest times come first, then the ones done longest ago, then bank order.
// So each attempt continues through the bank and nothing repeats until every question has been done.
function pickQuestions(questions, size, seen = {}) {
  return questions
    .map((q, i) => [q, i])
    .sort(([a, i], [b, j]) => timesDone(seen, a.id) - timesDone(seen, b.id) || lastDone(seen, a.id) - lastDone(seen, b.id) || i - j)
    .slice(0, size)
    .map(([q]) => q);
}

// Records a finished attempt. Unfinished attempts are never recorded, so they come back with the same questions.
function markDone(seen, ids, at = Date.now()) {
  const out = { ...seen };
  for (const id of ids) out[id] = { n: timesDone(seen, id) + 1, at };
  return out;
}

// Open questions are self-checked, so only multiple choice counts toward the score.
function grade(questions, choices) {
  const mc = questions.filter((q) => q.type === "mc");
  const correct = mc.filter((q) => choices[q.id] === q.answer).length;
  return { correct, total: mc.length, percent: mc.length ? Math.round((correct / mc.length) * 100) : 0 };
}

if (typeof module !== "undefined") module.exports = { TRACKS, addTrack, pickQuestions, markDone, grade, timesDone };
