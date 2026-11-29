# Mission: Reinforcement Learning — COMP438/538 Midterm 2

## Why
Score high on Midterm 2 of COMP438/538 (Fall 2026, Barış Akgün, Koç University), and own the model-free control, function approximation, deep Q-learning and policy-gradient ideas that the course project builds on. Midterm 1 (slides 0–4, lessons 1–9) is done.

## Success looks like
- Compute ε-greedy probabilities and fill MC-control, SARSA, Expected SARSA and Q-learning update tables by hand; say which target each uses and whether it is on- or off-policy.
- Do one or two linear function-approximation updates by hand (features → prediction → δ → Δw) for gradient MC, semi-gradient TD, semi-gradient Sarsa and approximate Q-learning.
- Explain the deadly triad, TD fixed point vs best fit, and read the convergence tables.
- Build DQN labels for a minibatch (terminal mask, target network, Double DQN) and say what replay, target networks and multiple rollouts do to bias, variance, non-stationary targets and correlated samples.
- Derive the score ∇ln π for softmax, Gaussian or an unfamiliar distribution, and do a REINFORCE / baseline / critic-weighted update by hand.
- Defend an algorithm choice for an open-ended scenario in two or three sentences.

## Constraints
- Exam within a week of 2026-11-29: ~2 lessons/day, then timed past MT2s.
- Likely closed book with an unlabelled equation sheet (Spring 25 format).
- Scope = lecture slides 5–8; past MT2s set the question style.
- Each lesson: 10–15 min reading + 13–14 questions (definition, intuition, apply, exam-style).

## Out of scope
- Bandits, TRPO/PPO, natural gradients, DPG, RLHF, eligibility traces, LSTD / batch least squares (in older MT2s, not in slides 5–8). User declined bonus lessons on these.
