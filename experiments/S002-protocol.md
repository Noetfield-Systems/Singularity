# S002 — Access versus computation (prospective draft; not registered or executed)

Question: Does increasing computation recover a hidden relation when the observation channel is non-identifying? Can a defined additional observation change that limit?

Primary hypothesis: For a balanced finite world in which two states have identical available observations but different binary targets, a deterministic observation-only predictor cannot achieve perfect accuracy on both states. A channel that separates these states can remove that specific ambiguity.

Design: enumerate all 256 eight-bit worlds with equal weight. Target is parity of bits 0, 1 and 7. Channel A reveals bits 0–6; channel B reveals all eight. Compare exact grouping by observation against a bounded lookup/search implementation with declared budgets of 16, 64, 256 and 1024 candidate checks. Use the same enumeration in both channels. A separate test will compare alternative observation representations without changing information content.

Primary metrics: exact maximum achievable classification accuracy per observation equivalence class, observed predictor accuracy, candidate checks, remaining conditional entropy. Report all budget levels including failures. No random exclusions. Any implementation changes after registration must be dated and justified; report deviations from the prospective protocol. Synthetic exact enumeration, no human data or cosmic inference.

No registration or result is claimed. S001 is a completed prior demonstration and is not part of the prospective test.

## Dated execution note — 2026-12-08

The historical prospective draft above is preserved. The access-vs-computation portion was implemented and executed as an exploratory exact demonstration; see [Horizon Lab](HORIZON-LAB.md). No prospective registration or independent replication occurred. The separate alternative-observation representation control remains proposed.
