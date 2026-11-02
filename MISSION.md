# Mission: Reinforcement Learning — COMP438/538 Midterm 1

## Why
Score high on Midterm 1 of COMP438/538 (Fall 2026, Barış Akgün, Koç University; 15% of the grade), and own the foundations (MDPs, dynamic programming, model-free prediction) that the next two midterms and the course project build on.

## Success looks like
- Formulate an open-ended scenario as an MDP (states, actions, transitions, rewards, start, γ, episodic/continuing, stationarity) and justify DP vs RL, MC vs TD, tabular vs approximation.
- Run two sweeps of iterative policy evaluation and of value iteration by hand without slips, under any reward convention (R(s), R(s,a), R(s,a,s'), R(s')), and extract a greedy policy.
- Solve a fixed policy's values exactly via a small linear system; reason about optimality.
- Compute first-/every-visit MC estimates (V and Q), incremental MC, TD(0), n-step and λ-return targets from given episodes.
- Fill SARSA / Q-learning update tables (bonus, beyond slides).
- Explain the "why" (bootstrapping vs sampling, bias/variance, PI vs VI) in one or two sentences.

## Constraints
- Exam is within a week of 2026-10-31: ~2 lessons/day plus mixed review and timed past papers.
- Likely closed book with an unlabelled equation sheet (Spring 25 format).
- Scope = lecture slides 0–4; past MT1s set the question style.
- Each lesson: 10–15 min reading + 10–15 questions (definition, intuition, rigorous application).

## Out of scope
- Function approximation, policy gradients, eligibility traces (in older MT1s, not in the Fall 2026 slides).
