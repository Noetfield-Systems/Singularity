# Cognitive elements and algebra: candidate specification v0.1

The periodic table is a research metaphor, not an established periodic law. Treat operations as typed transformations, not as independent atomic faculties. A candidate must declare input, output, failure modes, composition, cost, and an operational test. Cognition includes perception, representation, reasoning, discovery and evolution; no assumption that this taxonomy exhausts intelligence.

| Family | Candidate elements | Example typed interface |
| --- | --- | --- |
| Perception | Observe, Distinguish, Detect, Recognize | channel × state → observation |
| Representation | Encode, Abstract, Compress, Find invariant | observation × language → representation |
| Reasoning | Predict, Induce, Deduce, Analogize | model × premises → candidate conclusion |
| Discovery | Explore, Synthesize, Invent, Validate | problem × instruments → candidate or verdict |
| Evolution | Adapt, Meta-rule, Recurse, Genesis | system × evidence → revised system |

An operation can be partial, stochastic, or resource dependent. Composition is defined only when output and input types match. Costs and information loss must be accounted for; associativity of function composition does not imply that arbitrary learning procedures commute or have inverses. A lossy abstraction followed by validation may discard counterexamples; validating first can retain them. The operations cannot be declared fundamental merely because their names differ.

## Research tests

1. Define an implementation and independent target for each proposed element. Measure functional equivalence, decomposition, redundancy and failure under ablation.
2. Compare alternative bases of operations; ask whether a candidate is expressible by composition within a declared budget, and report cost differences.
3. Study order dependence, closure, expressive limits, invariance and feedback. Record negative results when an apparent primitive is derivable.
4. Distinguish fixed object language, reusable macro library, new object-language primitive and change of meta-rule. No escape from the declared computational substrate is claimed.

DreamCoder demonstrates learned abstractions and search policy in a specified program-synthesis system; it is relevant prior art, not validation of this candidate taxonomy. [Paper](https://doi.org/10.1145/3453483.3454080). Work with the existing [LOGOS](https://github.com/Noetfield-Systems/LOGOS) mathematical research and LIMEN experiments. Preserve the independent inquiry into biological discovery and information reception.
## CA01 — implemented

The advisor's later 20-symbol taxonomy is instantiated as a typed finite algebra with exact composition, equivalence, inversion, ablation, synthesis and certified macros. [Protocol, results and limitations](../experiments/CA01.md). Retain this earlier candidate catalog for comparison; the implemented proxies are not asserted to be fundamental faculties.
