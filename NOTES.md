# Notes

## User preferences
- Wants short answers in chat.
- Lesson format they asked for: short summary, important formulae, the catches, then 10–15 questions with mixed difficulty and three types (definition, intuition, rigorous formula application). 10–15 min reading per lesson, excluding questions.
- Slides are the scope ("they are enough"); past MT1s only as a style reference. Opted into a bonus SARSA/Q-learning lesson because every past MT1 had one.
- Exam within a week (as of 2026-10-31): compressed plan, ~2 lessons/day.
- Uses Claude Code remote control, so they may follow from another device.

## Working notes
- Exam patterns: Q1 open-ended MDP modelling; Q2 DP by hand (2 sweeps PE + 2 sweeps VI + extraction, sometimes exact linear solve); Q3 MC (first/every visit, often Q-values) + a TD/SARSA/Q-learning table. Spring 25 gave an unlabelled equation sheet.
- Instructor's grading notes reward consistency and justification in open-ended answers.
- Older-exam topics not in Fall 2026 slides: eligibility traces (Fall 19), function approximation and REINFORCE (Spring 23/25).

## MT2 (from 2026-11-29)
- Exam within a week of 2026-11-29. Scope: slides 5–8. Same lesson format as MT1. No bonus lessons.
- **Source icons:** anything not in the slides is marked `<span class="src" title="exact source">📖</span>` (Sutton & Barto) or `🌐` (other outside source: papers, Silver, past-paper-only topics). Past-exam questions on slide topics are just tagged Exam-style, no icon.
- Casual tone is fine ("bro"). Asks "why" about solutions. Visuals helped (asked to "visualize the cells" → `.world` component).
- Slide decks skip footer numbers; link by PDF page. D5: page = slide−1 from slide 5 on. D6: page = slide for ≤22, slide−1 for 24–35, slide−2 for ≥37. D7: ≤7 same; 9–14 → −1; 18–24 → −4; 26–32 → −5; ≥35 → −7. D8: ≤39 same; 41–42 → −1; ≥44 → −2.
- MT2 exam patterns: (1) derive ∇ln π for a given policy (every year PG is tested, 10–15 pts); (2) linear FA updates by hand (MC/TD/critic/actor); (3) Q-learning / SARSA tables and on/off-policy comparisons; (4) deep-RL tricks vs bias/variance/non-stationary targets/correlated samples — negative marking for wrong claims; (5) open-ended "pick an algorithm and justify"; T/F blocks. Spring 25 equation sheet lacks SARSA, REINFORCE, DQN loss.
- Publishing: public GitHub repo MelihOksak/comp538-rl-prep (PDFs gitignored); Netlify comp538-rl-prep (lessons-only, deploy from `git archive HEAD index.html lessons reference assets`). Never commit, push or deploy without asking.
- 2026-11-29: user wants ONE unified course, not per-midterm sections. Index lists all lessons 1–N in one list (tagged by slide deck); one formula sheet (reference/formula-sheet.html; formula-sheet-mt2.html is only a redirect); lesson kickers say "Lesson N of 19". Add future lessons to the same list and sheet. Work lives on `main`.

- 2026-12-03: user found lesson 14 hard to follow (TD fixed point vs best fit, deadly triad). Added `.box.story` "Backstory" boxes (plain-language setup + concrete numbers) before the hard passages, keeping existing content. Use this pattern when the user says a section is hard to follow.

- 2026-12-05: lesson 20 = Sample Midterm 2 (lessons/0020-sample-midterm-2.html): every past-exam question on slides 5–8 from all MTs, grouped by topic, no explanations/examples, official solutions (arithmetic slips in keys corrected and flagged). Kickers now say "of 20".
