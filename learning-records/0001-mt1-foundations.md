# MT1 foundations done; known stumbling blocks

Lessons 0001–0009 (MDPs, DP, MC/TD prediction, n-step/λ, bonus SARSA/Q-learning) were completed for Midterm 1. During that work the user tripped on: misreading γ (used 0.5 when it was 1), constant vs periodic reward streams (1/(1−γ) vs 1/(1−γᵏ)), carrying a TD table forward between episodes and that a zero TD error leaves a value unchanged, whether the Markov property drops past actions (it does), and PI vs VI per-sweep cost.

**Implications:** MT2 lessons can assume TD targets, MC returns and the SARSA/Q-learning mechanics from 0009. Re-check γ and "current table" carry-over in every hand-computation question; visual `.world` diagrams helped.
