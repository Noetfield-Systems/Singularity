# D01 — A changing mathematical horizon

**Status:** executed deterministic demonstrator, December 2026. Independent replication outstanding.

## Question

Does changing a language of elementary expressions alter the set of target polynomial functions representable under a fixed encoded AST-size bound, while the target relations stay unchanged?

## Protocol

Enumerate exact integer-coefficient polynomial normal forms using binary addition, subtraction and multiplication. Retain the smallest encoded expression for each polynomial. Compare three primitive sets: {0,1,x}; the same set with a stipulated square macro q=x²; and {0,1,q} replacing x. Budgets are 3, 5 and 7 encoded nodes. A macro counts as one encoded node; acquisition, storage and expanded execution costs are not included. The fixed 12-task suite includes an all-real absolute-value negative control, which is not a polynomial. The suite is illustrative and not a blind generalization benchmark.

## Executed results

| Bound | Baseline | Augmented | Replacement |
| --- | --- | --- | --- |
| 3 | 4/12 | 8/12 | 4/12 |
| 5 | 7/12 | 10/12 | 4/12 |
| 7 | 9/12 | 11/12 | 4/12 |

The augmented representation cannot lose reachable expressions because it retains the baseline grammar. The replacement can lose odd-power and linear functions: all expressions in q alone are even functions of x. The absolute-value target remains outside the grammar in every condition.

The raw file includes each task, witness or failure, candidate count and gained/lost tasks. Polynomial equivalence is exact, not fitted from samples. The result demonstrates a representation-dependent horizon within a finite model, not intelligence genesis, learning, or a physical information ocean. Equal encoded length is not equal runtime or energy; the stipulated macro is not a discovered abstraction.

## Reproduce

From the root with Node.js 20+:

```sh
node experiments/D01/horizon.mjs
node tests/reproduce.mjs
```

[Source](horizon.mjs) · [Complete results](results.json) · [Formalism](../../FORMALISM.md)
