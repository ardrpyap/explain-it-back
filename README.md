# Explain It Back — Jelasin Balik

**The tutor that refuses to answer.** A confused little sibling asks questions until you can
explain the idea yourself, in your own words. No score, no answer key.

Built for ConstructEd 2026 ("build beyond the right answer").

## The problem
Students can copy a correct answer from a textbook or an AI, score well, and still be unable to
explain *why*. In Indonesia there is a second barrier: textbooks and exams use formal written
Indonesian, while many junior-high students think in everyday Indonesian mixed with a regional
language. Assessment in the formal register hides understanding that is actually there.

## How it works
1. Pick a concept: photosynthesis, fractions, or warung supply-and-demand.
2. Explain it to Sinta, your younger sibling, in your own words — everyday and regional
   vocabulary explicitly welcome. Tap-chips help on a phone keyboard.
3. A deterministic concept graph on the device detects which of the five causal links your
   explanation contains. Lit links fill a visible **chain of understanding**.
4. Sinta never lectures. She only asks about the earliest missing link.
5. Keyword listing doesn't complete the chain — causal connectives (karena… terus… jadi…)
   are required. Then a transfer question moves the idea to a new everyday situation, and the
   session ends with your first explanation next to your complete one.

## Run it
Open `index.html` in any phone browser. No build step, no backend, no account, no API key,
no network needed after load. `engine.js` holds all concept data (links, synonym groups in
textbook/everyday/Javanese/Sundanese registers, follow-up questions, transfer items) — adding
a concept is a data-only change.

## Tests
- Engine: `node -e "const E=require('./engine.js'); …"` — sample explanations, keyword-stuffing
  gate, regional-language explanation, transfer checks.
- UI: `python3 test_ui.py` (Playwright, 390px viewport) — full flow, screenshots in
  `screenshots/`, overflow and JS-error checks.

## Honest limits
Keyword-group matching misses paraphrases it doesn't know; the fallback is "say it another
way", never a wrong-answer verdict. No student pilot has been run yet and no learning outcomes
are claimed — the pre-registered evaluation protocol is in `DEVPOST-WRITEUP.md`.

## AI disclosure
AI coding assistants helped build this prototype and draft the write-up, as ConstructEd rules
permit. The concept, learning design, Indonesian content, and final review are the author's.
The app itself contains no AI model and calls no AI API.
