# S009–S010 — Active observation and noisy cognitive ecology

Executed exploratory synthetic continuation, AI-assisted. S009 evaluates 3888 cases across 144 target instances, three noise levels, three query budgets and three policies. Bayesian active entropy, fixed and seeded random observation orders use the same observation budget. The posterior is over a supplied finite grammar (64 masks), with uniform reset on zero likelihood; outside-grammar targets are explicit. No labels of unqueried points reach the solver. Report full-mask exact recovery, accuracy on unqueried points and candidate-scoring work. Active query selection consumes work and can be worse on some settings. Full summaries and rows retained.

S010 extends S004-P1 and CE01 with actual finite solver procedures (affine enumeration, larger dictionary enumeration and nearest neighbor). 864 rows, six total labels per team, two unobserved points, two noise levels. Central solver consumes all labels; homogeneous and diverse teams each partition labels into three groups and majority-vote predicted masks. Two 8-bit messages to the receiver, excluding framing. Not equal runtime or evidence that a distributed civilization outperforms centralized intelligence.

[Raw outcomes](S009-S010-results.json) · [Code](S009-S010.mjs). For theory see [horizons](../docs/horizon-theory.md). G10 LOGOS independently shows that in-support agreement cannot certify law identity; see [public G10 study](https://github.com/Noetfield-Systems/LOGOS/blob/b380ff8f281d758bf253de2db27914c46de55502/experiments/next-lab-method.md). This is a research connection, not independent validation of G10. No cosmic or consciousness claim.


## Corrected mask generation
Original exploratory archive is retained at [exact prior commit](https://github.com/Noetfield-Systems/Singularity/tree/f1ee51b3366893db96742f3a9872953305f076b9/experiments). The conjunction previously returned a nonzero bitmask instead of a Boolean; that introduced invalid truth tables. Corrected Boolean normalization and explicit domain assertions precede the new replay. Only the corrected results should be used; previous numbers are superseded, not erased. Hypothesis count 64.

