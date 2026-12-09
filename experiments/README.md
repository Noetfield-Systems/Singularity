# Experimental program

## S001 — Access is not omniscience (executed)

Enumerate eight equally likely worlds containing three independent binary variables. Two observers access one bit each; a combined observer sees both terrestrial bits. The extended channel sees the third bit too. Test whether local parity, remote bit and global parity are uniquely determined by the observations. Exact enumeration, no random sampling or model weights.

| Channel | Remaining uncertainty (bits) | Local parity | Remote bit | Global parity |
| --- | ---: | --- | --- | --- |
| none | 3 | no | no | no |
| observerA | 2 | no | no | no |
| observerB | 2 | no | no | no |
| planetary | 1 | yes | no | no |
| extended | 0 | yes | yes | yes |

The combined observer can recover a relation inaccessible to either observer alone, while still lacking access to the third bit. Unlimited computation cannot distinguish worlds with identical available observations under this protocol. This demonstrates a basic information-theoretic distinction; it does not simulate Earth or demonstrate cosmic intelligence. Labels planetary and extended are analogies only.

[Source](s001.mjs) · [Exact results](s001-results.json). Run `node experiments/s001.mjs`.

## Proposed experiments

S002: compare access expansion with additional search budget on matched hidden-law tasks.
S003: compare representation, instrument and expressive evolution while holding observations fixed.
S004: measure distributed discovery with explicit communication costs and partial observations.
S005: compare inheritance, plasticity and independent developmental histories.
S006: test learning-rule discovery with independent held-out task families.

Report protocol, code, data, cost, independent validation and negative outcomes. Existing private laboratory results are not imported into this public repository.

## Horizon Lab — executed finite models

[Protocols and results](HORIZON-LAB.md) · [Source](horizon-lab.mjs) · [Raw data](horizon-lab-results.json).

S002 now has an exploratory exact execution of the original access-vs-computation protocol (not registered); the separate representation control remains open. HL02–HL05 are new bounded companion demonstrations: grammar lineages, collective diversity, semantic convergence, genesis trace and query-policy selection. They do not complete S003–S006 as originally proposed. Preserve all failures, including mixed-grammar superiority and distribution-shift regression.
