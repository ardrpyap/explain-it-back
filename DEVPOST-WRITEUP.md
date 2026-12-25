# Devpost submission draft — ConstructEd 2026
<!-- Deadline: 29 Dec 2026, 12:45 WIB (00:45 EST). Only the write-up is required;
     prototype/repo/video are optional. Fill the two [LINK] placeholders after hosting.
     Final submit tap = Kawan's, on his Devpost account. -->

## Project name
Explain It Back — Jelasin Balik

## Tagline (one line)
The tutor that refuses to answer: a confused little sibling asks questions until you can explain the idea yourself, in your own words. No score.

## Inspiration
I learn from my phone, on my own, in Indonesia. And I keep seeing the same failure — in myself first:
I can copy a correct answer from a textbook or an AI, score well, and still be unable to explain *why*
the answer is true. ConstructEd's own framing names this exactly: grades stay high while real
understanding falls.

There is a second, quieter barrier underneath it. Indonesian textbooks and exams use formal written
Indonesian. But many junior-high (SMP) students *think* in everyday Indonesian mixed with a regional
language — Javanese, Sundanese, and hundreds of others. When a student cannot produce the formal
sentence, we often conclude they don't understand the concept. Frequently they understand it fine;
they just can't say it in the register the textbook demands. So the language of assessment hides the
understanding it is supposed to measure.

Explain It Back attacks both problems at once by reversing who does the explaining. You are not quizzed.
You teach. Your student is Sinta, a confused younger sibling who refuses to be lectured from the book:
"Explain it in your own words, not like the textbook." Everyday language is not tolerated here — it is
the entry point. The formal terms can come later, after the causal chain connects.

## What it does
Pick one of three concepts, each built as a chain of five causal links:

1. **Why do plants need sunlight?** (science / photosynthesis)
2. **What is a fraction, actually?** (maths, explained through sharing a martabak)
3. **Why do chili prices go up and down?** (social studies / supply and demand at a warung stall)

You type your explanation to Sinta, in whatever mix of everyday Indonesian and regional words you
actually think in. Tap-chips with everyday vocabulary ("akar nyedot air" — roots suck up water;
"karena… terus… jadi…" — because… then… so…) lower the typing burden on a cheap phone.

A deterministic concept graph running entirely on the device checks which causal links your
explanation already contains. Each link that is present lights up in a visible **chain of
understanding** at the top of the screen. Sinta never lectures and never gives the answer. She only
asks one targeted question about the earliest link you have *not* yet explained: "Besides sunlight,
what other ingredients does the plant need? Where does it get them from?"

Three design rules keep it honest to the theme "beyond the right answer":

- **No score, no right/wrong.** Progress is a chain lighting up, not points. If the engine doesn't
  recognize your phrasing, Sinta asks you to say it another way — she never declares you wrong.
- **Keyword listing doesn't finish the chain.** If every link's keywords appear but the explanation
  never connects them with causal language (karena / terus / jadi — because / then / so), Sinta pushes
  back: "That still sounds like a memorized list. Connect it for me: because… then… so…"
- **Understanding must transfer.** When the chain is complete, Sinta moves the idea to a new everyday
  situation — a plant wilting in a dark room, splitting a pizza four ways, chicken prices rising
  before Lebaran — and asks you to explain *that* with the same chain. The session ends by showing your
  first explanation next to your complete one, so you can see your own thinking grow.

## How we built it
A static web app (HTML/CSS/vanilla JS, two files, no build step, no backend, no account, no paid API)
designed phone-first at a 390px viewport, because the learner this is for may only have a phone and
intermittent data. Once loaded it needs no network: the whole engine is a concept graph of synonym
groups per causal link, including textbook Indonesian, everyday Indonesian, and common Javanese and
Sundanese everyday words (srengéngé / panonpoé for sun, banyu / cai for water, godhong for leaf).

That determinism is a deliberate choice, not a limitation we ran into. An AI tutor API would cost money
per student, need connectivity, and — worse — would happily hand over the finished explanation, which
is the exact failure this project exists to prevent. A small, inspectable concept graph can only do one
thing: notice which causal link is missing and ask about it. It cannot do the student's explaining for
them. Teachers can also read and edit every link, synonym, and follow-up question in one data file —
no black box.

**AI disclosure:** AI coding assistants were used to help build this prototype and draft this write-up,
as the rules permit. The concept, the learning design, the Indonesian everyday-language content, and
final review are the author's. The submitted app itself contains no AI model and calls no AI API.

## Challenges we ran into
- **The engine is only as good as its synonym lists.** Keyword-group matching will miss valid
  paraphrases. We mitigated rather than hid this: three registers of vocabulary per link, a
  "say it another way" fallback instead of a wrong-answer verdict, and tap-chips that teach the
  everyday phrasing the engine understands. A missed paraphrase costs one extra question, not a mark.
- **Gaming.** Listing every keyword lights every link. So completion also requires causal connectives
  and a minimum explanation length; a stuffed list gets sent back to be connected. We tested this
  adversarially (below).
- **Scope.** Five half-built topics would demo worse than three complete ones, so we shipped three
  concepts across science, maths, and social studies, each with its own transfer question, and made
  adding a concept a data-only change.

## Accomplishments that we're proud of
- A complete explain-back loop — explain → targeted missing-link question → chain lights up → transfer
  to a new context → before/after reflection — running fully offline on a phone, at zero marginal cost
  per learner.
- The register bridge works in practice: an explanation written with Javanese everyday words
  ("Godhong kena srengenge terus banyu disedot akar…") lights the same chain as the textbook version.
- Technical validation we actually ran (developer testing, not student results): scripted UI tests at
  390px covering the full flow on all three concepts (half explanation lights 3/5 links and triggers
  the right follow-up; complete explanation lights 5/5 and opens the transfer question; transfer
  answer produces the before/after summary); engine tests confirming a keyword-stuffed list is blocked
  by the causal-connective gate; zero horizontal overflow and zero JS errors at phone width.

## What we learned
The hard part of "beyond the right answer" is not generating better answers — it is refusing to.
Every design decision that made the app *less* helpful in the conventional sense (no answer key, no
score, no lecture, only questions about the missing link) made it more faithful to how understanding
actually forms: you find out what you don't understand at the exact moment you try to explain it to
someone who keeps asking "but why?"

## Evaluation plan (designed, not yet run — no results claimed)
We have **not** run a student pilot yet, and we claim no learning outcomes. What we have is a
pre-registered protocol, written before data collection so the analysis can't be quietly reshaped
afterwards:

- **Design:** within-subject, counterbalanced. Each participant explains two concepts: one with
  Explain It Back, one after re-reading the textbook section for the same time. Order and concept
  assignment are counterbalanced across participants.
- **Sample target:** 24–30 SMP students (grades 7–9), one 45-minute session, phones only, no accounts,
  explanations stored as anonymized text with consent from the school/parents.
- **Primary measure:** pre/post explanation of the same prompt, scored blind by two raters who don't
  know which condition produced which text, using a 0–2 rubric per causal link
  (0 = absent, 1 = mentioned without causal role, 2 = correctly connected cause→effect).
  Inter-rater agreement reported (Cohen's κ); disagreements resolved by a third rater.
- **Secondary measures:** transfer-item score (same rubric on the new-context question); delayed
  retention explanation after 48 hours; number of follow-up questions needed per completed chain;
  engine miss rate (explanations a human rater credits but the graph doesn't — our main validity threat,
  logged verbatim to grow the synonym lists).
- **Analysis, decided in advance:** paired comparison of link-score gains between conditions
  (Wilcoxon signed-rank, given small n), reported with effect size and raw distributions, including
  null or negative results.
- **Known threats we will report, not bury:** keyword gaming, paraphrase misses penalizing regional
  vocabulary the graph doesn't know yet, novelty effect of the sibling character, and rater drift.
- **Results table:** intentionally empty until the pilot runs.

| Condition | n | Pre link score (mean) | Post link score (mean) | Transfer score | 48h retention |
|---|---|---|---|---|---|
| Explain It Back | — | not yet run | not yet run | not yet run | not yet run |
| Textbook re-read | — | not yet run | not yet run | not yet run | not yet run |

## What's next
Run the pilot above with one partner classroom; grow the synonym graph from real student phrasing
(especially regional languages beyond Javanese/Sundanese); let teachers author their own concept
chains in the same data format; add a gentle "now say it in textbook words" final step, so the register
bridge is crossed in both directions — understanding first in your own language, then the formal terms
attached to a chain you already own.

## Built with
html · css · javascript · concept-graphs · no-backend · offline-first

## Try it out
- Prototype: https://ardrpyap.github.io/explain-it-back/
- Code: https://github.com/ardrpyap/explain-it-back
- Demo tip for judges: open the photosynthesis concept, tap "Contoh: penjelasan setengah jadi"
  (half-finished example), send it, watch 3 of 5 links light up and read Sinta's follow-up question;
  then send the complete example and answer her transfer question about the plant in the dark room.

## Submission checklist (internal, delete before submitting)
- [x] Host prototype (GitHub Pages) → https://ardrpyap.github.io/explain-it-back/ (verified live 200, 25 Dec 2026)
- [x] Publish repo → https://github.com/ardrpyap/explain-it-back
- [ ] Upload screenshots: 01-home, 02-session-half, 03-chain-complete, 04-summary (in screenshots/)
- [ ] Optional 60–90s demo video following the judge tip above
- [ ] Kawan logs into / creates Devpost account and presses final submit before 29 Dec 2026 12:45 WIB
