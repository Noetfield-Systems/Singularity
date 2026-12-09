# Intelligence horizons — mathematical specification

AI-assisted extension of OOI-01 and ST-01, not a claim of a new general theory or scientific priority.

Let T be a measurable task universe with distribution μ, W a world model, O an observation kernel, G a representation language, S a discovery procedure, B a resource vector and V a fixed independent validation rule. Let p_i(f;O,G,S,B,V) be probability of finding a valid solution to f within B over declared randomness. The horizon H_i(B,α)={f:p_i(f)≥α}. A finite benchmark estimates this object, not the totality of reality.

Weighted reach is ∫p_i dμ. Thresholded reach is μ(H_i). Directional gain and loss are μ(H_j minus H_i) and μ(H_i minus H_j). Weighted Jaccard overlap is μ(H_i∩H_j)/μ(H_i∪H_j) when the denominator is positive. Symmetric difference measure is a pseudometric on measurable sets, a metric modulo null sets, not a distance between minds. Compare cost vectors with Pareto dominance or explicit weights; do not silently add incommensurable units.

## Information order is not bounded learning

For finite target Y, Bayes-optimal zero-one accuracy is Σ_o P(o)max_y P(y|o). If O1 is a garbling of O2, any decision rule using O1 can be simulated using O2 with unconstrained computation and sampling; optimal value cannot decrease. This is a special case of Blackwell's established information order. A bounded learner need not improve monotonically. With deterministic maps, a target is identifiable iff constant on every observation fiber. Bijective recoding preserves fibers and optimal value, but may change computational costs.

## Evolution and transitions

Distinguish knowledge, instrument, expressive and genesis evolution. Changes remain relative to a meta-language and substrate. Net benefit is avoided future task cost minus acquisition, validation, retention and integration costs. HV01 exhibits local transfer but not net savings even with incomplete cost accounting. Report gains and losses together. An epistemic transition is a predeclared change in reach across an interval at specified resources and confidence, not necessarily a mathematical singularity. A changed benchmark or validation rule can create apparent gains.

## Comparative literature

Blackwell orders experiments by decision value; Legg and Hutter measure intelligence across environments; Chollet emphasizes skill-acquisition efficiency, priors and scope; DreamCoder learns reusable libraries and search guidance; AutoML-Zero searches learning algorithms; LLM-SRBench evaluates equation discovery. This proposal combines access, reach and developmental change as an agenda. Novelty relative to the full literature remains unestablished. No ontological conclusion follows from the definitions.

[Blackwell](https://doi.org/10.1214/aoms/1177729032) · [Legg and Hutter](https://arxiv.org/abs/0712.3329) · [Chollet](https://arxiv.org/abs/1911.01547) · [DreamCoder](https://doi.org/10.1145/3453483.3454080) · [AutoML-Zero](https://proceedings.mlr.press/v119/real20a.html) · [LLM-SRBench](https://proceedings.mlr.press/v267/shojaee25a.html) · [Experiments](../experiments/HORIZON-VALIDATION.md).