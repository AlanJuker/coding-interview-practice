# Coding interview practice

Practice quizzes for coding interviews and technical assessments. Each practice set ("track") is one file, so new interview topics can be added without touching the app.

Live site: https://alanjuker.github.io/coding-interview-practice/

## Tracks

| Track | What it practices |
|-------|-------------------|
| DataAnnotation: análisis de código | Reading code, best practices, edge cases, and justifying which of two AI answers is better |

All questions are original practice material, not questions from any real assessment.

## How it works

- Pick a track, answer one question at a time and get instant feedback with an explanation.
- Multiple-choice questions are scored. Open questions show a model answer to compare against.
- Each round picks the questions you have done the fewest times, so rounds keep moving through the bank. Progress is saved in `localStorage` only when a round is finished.

## Add a track

1. Create `tracks/<track-id>.js`:

   ```js
   addTrack({
     id: "python-basics",          // used in the URL: index.html#python-basics
     title: "Python basics",
     description: "One line shown on the track card.",
     size: 10,                     // questions per round
     questions: [
       { id: "py-01", type: "mc", topic: "Lists", prompt: "…", code: "optional", options: ["…", "…", "…", "…"], answer: 0, explanation: "…" },
       { id: "py-02", type: "open", topic: "Design", prompt: "…", modelAnswer: "…" },
     ],
   });
   ```

2. Add `<script src="tracks/<track-id>.js"></script>` to `index.html`, before `app.js`.
3. Run `npm test`. It checks every track is loaded and every question is well formed.

## Run locally

```sh
npm start   # serves on http://localhost:8000
npm test    # node --test
```

## Files

- `quiz.js`: pure logic (track registry, question selection, scoring). No DOM, so it is tested in Node.
- `app.js`: the UI. Routes by URL hash.
- `tracks/`: one file per practice set.
- `styles.css`: same look as the Advanced Databases quiz simulator, with dark mode.
