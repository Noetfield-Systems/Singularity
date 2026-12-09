# Horizon Validation — exploratory transfer and navigation

AI-assisted research, 2026-12-08. Executed deterministic synthetic studies, not preregistered or externally replicated. Historical S001–S008 and HL02–HL05 remain unchanged.

## HV01 — learning a reusable feature

Six deterministic settings, eight support tasks and 32 evaluation tasks per setting. Four input bits; ten observed labels and six withheld per task. The learner selects one of six conjunction features by support-task validation. Support and evaluation coefficient indices are disjoint within each setting; repetitions across settings are possible. Selection is not invention of a new primitive or learning law. The mismatched feature is a deliberately adverse control informed by the generator, not a random baseline.

| Method | Shared | Shifted | Affine | Cubic |
| --- | ---: | ---: | ---: | ---: |
| fixed-affine | 0/48 | 0/48 | 48/48 | 0/48 |
| fixed-all-pairs | 42/48 | 41/48 | 48/48 | 0/48 |
| learned-pair | 46/48 | 0/48 | 48/48 | 0/48 |
| mismatched-pair | 0/48 | 0/48 | 48/48 | 0/48 |

Exact means agreement on all sixteen labels. The selected feature matches the generator in 6/6 settings. On shared tasks the learned library uses 22,450 comparisons vs 56,540 for fixed all-pairs, solving 46/48 vs 42/48. However, acquisition costs 175,960 additional comparisons. Including acquisition, learned cost is 198,410, not a net saving. Conditional break-even under constant average savings is 248 aggregate shared-family tasks across these six settings. Support validation, candidate construction, retention and execution costs are not fully counted. Shifted targets yield 0/48 for the learned feature versus 41/48 for fixed all-pairs. Preserve this negative transfer.

## HV02 — finite Ocean Navigation pilot

Three distinct computational procedures receive the same ten labels: enumeration of affine-plus-one-pair expressions, depth-limited greedy decision trees, and Hamming nearest neighbor. 576 rows include exact targets, predictions, withheld-label errors and work proxies.

| Method | Shared | Shifted | Affine | Cubic |
| --- | ---: | ---: | ---: | ---: |
| symbolic-affine-pair | 42/48 | 41/48 | 48/48 | 0/48 |
| greedy-tree | 15/48 | 13/48 | 27/48 | 9/48 |
| nearest-neighbor | 5/48 | 3/48 | 8/48 | 4/48 |

Exact functional agreement certifies equivalence only on the finite domain. Coincident wrong predictions are not discoveries. Different procedures count different work units; this is not a matched-compute comparison or a test of independent general intelligences.

## HV03 — observation and inference controls

64 conditions over all 32 affine four-bit targets. Hiding the fourth bit gives half the targets an irreducible 50% decision ceiling and half exact identifiability. Full information permits 100% known-target accuracy. The learner fits from observed labels; full information is identification, not generalization. A separate Python verifier directly evaluates original S002 parity under complete, partial and invertibly recoded observations. This distinguishes executing a known rule from learning an unknown rule.

## HV04 — correction to HL04

For all sixteen two-input Boolean functions, construct all four observed labels, filter the full candidate space against those labels, and compare the recovered function to its target. This supersedes the original tautological uniqueness assertion, which is preserved in historical artifacts.

## Reproduce

[Source](horizon-validation.mjs) · [Raw results](horizon-validation-results.json) · [Python semantic checker](verify-horizon.py) · [Runtime harness](measure-runtime.mjs) · [Next protocol](HV-R01-protocol.md).

Run node experiments/test.mjs and python3 experiments/verify-horizon.py. The separate Python checker recomputes scoring, direct-law controls and identification; it is not external replication of the solvers. Whole-suite elapsed time, CPU time and process peak RSS are measured separately in CI; no energy measurement or per-method runtime claim. No pretrained model, human data or cosmic observation.