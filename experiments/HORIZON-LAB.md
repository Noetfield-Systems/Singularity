# Horizon Lab — finite observation and developmental controls

**Executed deterministic computational models; independent replication outstanding.** Reproduce with `node experiments/horizon-lab.mjs` and `node experiments/test.mjs`. [Source](horizon-lab.mjs) · [Raw results](horizon-lab-results.json).

## S002 — access versus computation

The existing prospective draft is preserved. This execution implements its 256 worlds, target parity of bits 0, 1, 7 and budgets 16, 64, 256, 1024 per query. Additional implementation decisions: scan candidate worlds in ascending numeric order, take majority among matching observations, predict zero for ties or no match, stop at 256 distinct candidates. Count actual candidate checks across all 256 queries. No registration was made; the separate representation comparison without information change is not part of this S002 run.

| Budget per query | A correct | B correct | Checks per channel |
| --- | ---: | ---: | ---: |
| 16 | 128/256 | 136/256 | 4096 |
| 64 | 128/256 | 160/256 | 16384 |
| 256 | 128/256 | 256/256 | 65536 |
| 1024 | 128/256 | 256/256 | 65536 |

Exact grouping yields maximum 128/256 and 1 bit conditional target entropy for A; 256/256 and 0 bits for B. Increased search cannot resolve non-identifiability under the specified uniform protocol. This is an information-theoretic control, not an observation of an additional natural channel.

## HL02 — developmental grammars and cognitive diversity

All sixteen two-input Boolean functions are truth-table masks on input order 00, 01, 10, 11. Constants 0,1 and x,y are one-node leaves. Each unary/binary application adds one node. Enumerate all expressions by increasing encoded size, retain the first minimal witness per truth table, and substitute only semantically equivalent subexpressions. Deduplication is exact for this grammar and objective. No training data, randomized seed, pretrained model or outside knowledge is used.

| Nodes | Monotone | Affine | NAND | Mixed | Diverse union (monotone, affine, NAND) |
| --- | ---: | ---: | ---: | ---: | ---: |
| 3 | 6 | 7 | 7 | 8 | 10 |
| 5 | 6 | 8 | 10 | 15 | 13 |
| 7 | 6 | 8 | 13 | 16 | 15 |

All homogeneous three-member baselines repeat their deterministic grammar. Raw results include generated candidate counts: at size 3 the diverse union uses 82 generated candidates versus 126 for three mixed copies; at size 7 the respective counts are 226 and 876. These counts do not establish equal computation; primitive costs and communication/coordination are not measured. A mixed single grammar can outperform diversity at larger bounds. No universal diversity superiority follows.

## HL03 — convergence atlas

Six pairs of distinct grammars at bound seven compare canonical truth-table identities, not expression text. Shared counts are 4, 6, 6, 6, 8 and 13; the raw atlas records both witnesses and union size. Identical outputs can have different symbolic derivations. The enumerators share a task universe and code; this is not independent discovery by separate minds or evidence of transfer.

## HL04 — origin trace and identification

Four pairs of observed labels on inputs 00 and 11, three completion policies (ascending mask, descending mask, affine-first). Each policy selects a consistent truth table among four possibilities. The unseen labels can differ even when observed fit is identical. With the full table supplied, exactly one candidate remains. All 12 conditions and candidate sets are retained. This is partial-information completion, not neural training or creator-biological imprinting.

## HL05 — bounded query-policy learning

Four stipulated codewords, six possible fixed orders of three diagnostic queries. Stop as soon as a world is uniquely identified. Select the order with minimum weighted training query count. Three training frequency distributions; report every candidate, weighted costs, uniform evaluation and reversed-distribution costs. In the second distribution the learned order needs 30 vs 52 baseline queries, but after reversal 51 vs 38: negative transfer. Exhaustive selection scores 252 weighted meta-training queries in that case; no net efficiency claim without amortization. This is selection among predefined sequences, not invention of an outer learning rule, not independent empirical validation.

HL02–HL05 are companion demonstrations toward proposed S003–S006, not substitutes for their full protocols. Next: learned representations, held-out families, matched total resources, physical substrates and independent implementations.

## Audit correction
The original HL04 fullEvidenceRecovered field only checked uniqueness of distinct candidate indices, not recovery from all four labels. Historical data remain intact; HV04 constructs full observations and recovers targets. S002 ascending scan is not a strong known-law baseline; HV03 adds direct parity and recoding controls. See [Horizon Validation](HORIZON-VALIDATION.md).
