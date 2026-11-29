# Reinforcement Learning (COMP438/538) Resources

## Knowledge

- [Course slides 0–4 (local PDFs in this folder)](./1%20-%20Introduction.pdf)
  The scope of the exam and the notation to use (𝒯, ℛ, ℳ, v_π, q_π). Use for: every lesson; all worked examples are taken from them.
- [Past midterms with solutions (local)](./Previous%20Exams-20261031/)
  MT1s from Fall 19, Spring 21, Spring 23, Spring 25 define the question style. Use for: timed practice. Skip parts on eligibility traces, function approximation and policy gradients.
- [Book: _Reinforcement Learning: An Introduction_ (2nd ed.), Sutton & Barto — local copy](./RLbook2020.pdf) · [online](http://incompleteideas.net/book/RLbook2020.pdf)
  The course textbook. Use for: Ch. 3 (MDPs, returns, values), Ch. 4 (DP), Ch. 5.1–5.2 (MC), Ch. 6 (TD, Sarsa, Q-learning), §7.1 (n-step), §12.1 (λ-return). PDF page = book page + 22.
- [David Silver's RL course (lectures + slides)](https://www.davidsilver.uk/teaching/)
  Classic, clear lectures; listed in the course slides. Use for: a second explanation of Bellman equations (L2–3) and MC/TD (L4).
- [Shiyu Zhao, _Mathematical Foundations of RL_](https://github.com/MathFoundationRL/Book-Mathematical-Foundation-of-Reinforcement-Learning)
  Rigorous treatment of Bellman equations and contraction. Use for: proofs behind policy evaluation and policy improvement.

## Knowledge — Midterm 2 (slides 5–8)

- [Slides 5–8 (local PDFs)](./5%20-%20Model-Free%20Control.pdf): 5 Model-Free Control, 6 Value Function Approximation, 7 Deep Q-Learning, 8 Policy Gradients.
  The MT2 scope. Footer slide numbers skip; link by PDF page (see NOTES.md).
- [Past MT2s (local)](./Previous%20Exams-20261031/)
  Fall 19, Spring 21, Spring 23 (no solutions), Spring 25. Use for: timed practice. Skip bandits, TRPO/PPO, DPG, RLHF, traces, LSTD/batch least squares.
- Sutton & Barto (local/online as above): §5.3–5.5 (MC control, ε-soft), §6.4–6.7 (Sarsa, Q-learning, Expected Sarsa, maximization bias & Double Q), Ch. 9 (on-policy prediction with approximation), Ch. 10.1 (episodic semi-gradient control), §11.2–11.3 (Baird, deadly triad), Ch. 13.1–13.4 (policy gradients, REINFORCE, baseline), §13.5 (actor-critic).
- 🌐 [Mnih et al. 2015, “Human-level control through deep RL” (DQN)](https://www.nature.com/articles/nature14236). Use for: replay, target network, ablation table.
- 🌐 [van Hasselt, Guez & Silver 2016, “Deep RL with Double Q-learning”](https://arxiv.org/abs/1509.06461). Use for: overestimation plots, Double DQN target.
- 🌐 [David Silver, Lecture 5 (Model-free control), 6 (Value function approximation), 7 (Policy gradient)](https://www.davidsilver.uk/teaching/). Use for: a second explanation; deck 8 borrows from L7.

## Wisdom (Communities)

- Office hours: Barış Akgün (Eng 273, by appointment or open door after lectures); TAs Alper Saydam, Aydın Ahmadi.
  Use for: clarifying what's in scope and how open-ended answers are graded.
- Classmates: a study group to swap and grade each other's MDP-formulation answers.
- [r/reinforcementlearning](https://www.reddit.com/r/reinforcementlearning/)
  Use for: conceptual questions beyond the course; not for exam specifics.

## Gaps

- No official answer key for the open-ended modelling questions beyond the solution notes; grade against the rubric hints in the Spring 23 and Spring 25 solutions.
