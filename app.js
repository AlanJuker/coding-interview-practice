// UI: track picker, one question at a time with instant feedback, then results. Routes by URL hash (#track-id).
const app = document.getElementById("app");
const LETTERS = "ABCD";
let state = null; // { track, questions, index, choices: { id: optionIndex }, revealed: bool }

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const seenKey = (track) => `cip.seen.${track.id}`;
const loadSeen = (track) => JSON.parse(localStorage.getItem(seenKey(track)) || "{}");

function render() {
  const track = TRACKS.find((t) => t.id === location.hash.slice(1));
  if (!track) return renderHome();
  if (state?.track !== track) startQuiz(track);
  if (state.index < state.questions.length) renderQuestion();
  else renderResults();
}

function renderHome() {
  state = null;
  document.title = "Coding Interview Practice";
  app.innerHTML = `<section class="card">
    <h2>Pick a practice set</h2>
    <div class="modes">${TRACKS.map((t) => {
      const seen = loadSeen(t);
      const done = t.questions.filter((q) => timesDone(seen, q.id) > 0).length;
      return `<a class="mode" href="#${esc(t.id)}">
        <strong>${esc(t.title)}</strong>
        <span class="muted small">${esc(t.description)}</span>
        <span class="muted small">${t.questions.length} questions · ${done} seen</span>
      </a>`;
    }).join("")}</div>
  </section>`;
}

function startQuiz(track) {
  state = { track, questions: pickQuestions(track.questions, track.size, loadSeen(track)), index: 0, choices: {}, revealed: false };
}

function renderQuestion() {
  const { track, questions, index, choices, revealed } = state;
  const q = questions[index];
  document.title = `${track.title} · ${index + 1}/${questions.length}`;
  const optionClass = (i) => (!revealed ? "" : i === q.answer ? "right" : i === choices[q.id] ? "wrong" : "");

  app.innerHTML = `<section class="card">
    <div class="topbar">
      <a href="#">← Practice sets</a>
      <span class="muted">Question ${index + 1} of ${questions.length}</span>
    </div>
    <div class="progress" aria-hidden="true"><span style="width: ${(index / questions.length) * 100}%"></span></div>
    <div class="badges"><span class="badge">${esc(q.topic)}</span>${q.type === "open" ? '<span class="badge code">Open answer</span>' : ""}</div>
    <p class="prompt" id="prompt">${esc(q.prompt)}</p>
    ${q.code ? `<pre><code>${esc(q.code)}</code></pre>` : ""}
    ${q.type === "mc"
      ? `<div class="options" role="group" aria-labelledby="prompt">${q.options.map((o, i) =>
          `<button class="option ${optionClass(i)}" data-act="choose" data-i="${i}" ${revealed ? "disabled" : ""}>
            <span class="letter">${LETTERS[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>`
      : `<textarea aria-labelledby="prompt" placeholder="Write your answer…" ${revealed ? "readonly" : ""}>${esc(choices[q.id] ?? "")}</textarea>
         ${revealed ? "" : '<div class="row"><button data-act="reveal">Show model answer</button></div>'}`}
    ${revealed ? feedback(q) : ""}
    ${revealed ? `<div class="row"><button class="primary" data-act="next">${index + 1 < questions.length ? "Next →" : "See results"}</button></div>` : ""}
  </section>`;
  app.querySelector(revealed ? "[data-act=next]" : "button, textarea")?.focus();
}

function feedback(q) {
  if (q.type === "open") return `<div class="feedback" role="status"><strong>Model answer</strong><p>${esc(q.modelAnswer)}</p></div>`;
  const right = state.choices[q.id] === q.answer;
  return `<div class="feedback ${right ? "right" : "wrong"}" role="status">
    <strong>${right ? "Correct" : `Incorrect: the answer is ${LETTERS[q.answer]}`}</strong><p>${esc(q.explanation)}</p></div>`;
}

function renderResults() {
  const { track, questions, choices } = state;
  const { correct, total, percent } = grade(questions, choices);
  document.title = `${track.title} · results`;
  app.innerHTML = `<section class="card">
    <h2>${esc(track.title)}</h2>
    <div class="score">${percent}%</div>
    <p class="muted">${correct} of ${total} multiple-choice questions correct. Check your open answers against the model answers.</p>
    <div class="row">
      <button class="primary" data-act="again">Another round</button>
      <a href="#">Pick another practice set</a>
    </div>
  </section>
  ${questions.map((q, i) => {
    const status = q.type === "open" ? "" : choices[q.id] === q.answer ? "correct" : "wrong";
    return `<section class="card review-item ${status}">
      <p class="muted small">${i + 1}. ${esc(q.topic)}</p>
      <p>${esc(q.prompt)}</p>
      ${q.type === "mc"
        ? `${status === "wrong" ? `<p class="answer-line bad">Your answer: ${esc(q.options[choices[q.id]])}</p>` : ""}
           <p class="answer-line good">Correct: ${esc(q.options[q.answer])}</p><p class="explanation">${esc(q.explanation)}</p>`
        : `<p class="user-answer">${esc(choices[q.id] || "(no answer)")}</p><p class="model-answer">${esc(q.modelAnswer)}</p>`}
    </section>`;
  }).join("")}`;
}

app.addEventListener("click", (e) => {
  const button = e.target.closest("[data-act]");
  if (!button) return;
  const q = state.questions[state.index];
  switch (button.dataset.act) {
    case "choose":
      state.choices[q.id] = Number(button.dataset.i);
      state.revealed = true;
      break;
    case "reveal":
      state.choices[q.id] = app.querySelector("textarea").value.trim();
      state.revealed = true;
      break;
    case "next":
      state.index++;
      state.revealed = false;
      // The attempt is recorded only once it is finished.
      if (state.index === state.questions.length) {
        localStorage.setItem(seenKey(state.track), JSON.stringify(markDone(loadSeen(state.track), state.questions.map((x) => x.id))));
      }
      break;
    case "again":
      startQuiz(state.track);
      break;
  }
  render();
});

addEventListener("hashchange", () => {
  state = null;
  render();
});
render();
