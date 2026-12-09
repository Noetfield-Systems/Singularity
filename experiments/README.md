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

## D01 — Representation-bounded reachability (executed)

[D01 protocol, source and raw results](D01/README.md): nine conditions × twelve tasks. A stipulated square primitive changes the reach of a fixed arithmetic grammar under a fixed encoded-expression size bound. Replacement of the identity primitive demonstrates losses as well as gains. This complements S001, which changes observation channels rather than expression grammar. No S002–S006 protocol is replaced. No matched runtime or energy result is claimed.
