# Cognitive algebra — a provisional typed language

The periodic table of cognition is a research taxonomy, not a claim that the elements are minimal, independent or exhaustive. Treat an instrument as a typed operator on an explicitly defined object.

| Family | Candidate operations | Domain → codomain |
| --- | --- | --- |
| Perception | observe, discriminate, detect, recognize | world/protocol → observations or distinctions |
| Representation | encode, abstract, compress, normalize | observations/expressions → representations |
| Inference | predict, induce, deduce, analogize | model/evidence → predictions or propositions |
| Discovery | explore, synthesize, invent, validate | hypothesis space/evidence → candidate or verified instrument |
| Evolution | adapt, modify rule, recurse, generate lineage | learner/history → new learner or instrument library |

For typed maps f:A→B and g:B→C, composition g∘f is defined. Associativity of composition follows for ordinary functions when types agree; commutativity does not generally follow. A lossy encoding may destroy a distinction needed by a later inference, so g∘f need not preserve the attainable task set of g alone. An operation that changes its own domain requires a higher-order type or explicit state transition, not an undefined self-application.

Candidate invariants: predictive equivalence under context, exact semantic equivalence, preservation of task-relevant information, resource-bounded reach and compositional closure. Distinguish an operation's implementation from its abstract type. Boolean truth tables in the [lab](../experiments/README.md) provide exact equality controls, not a complete algebra of cognition.

Next work: derive a minimal candidate basis per domain, test redundancy and impossibility, compare alternative type systems and identify counterexamples. Include memory, uncertainty, agency, social cognition and embodiment as open extensions, rather than force all cognition into these five families.
## Executable CA01 v1.0

The twenty-element advisor taxonomy has a concrete finite-map implementation. [Mathematical specification and exact results](../experiments/CA01.md) · [Source](../experiments/cognitive-algebra.mjs) · [Raw data](../experiments/CA01-results.json). The earlier taxonomy above remains a candidate comparison, not a competing implementation. The browser laboratory is available at `/cognitive-table/`.
