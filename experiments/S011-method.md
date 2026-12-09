# S011 — Active access with model expansion and uncertainty

Executed exploratory finite model. 24 seeds, three target families, two known noise levels, three query budgets and four policies: 1728 rows. Four-bit truth tables, narrow affine dictionary (32) and wide affine-plus-pair dictionary (224). Explicit out-of-dictionary targets. Compare random-wide, active-narrow, active-wide and active-adaptive (surprise-triggered expansion and replay of observed labels). Query budgets identical; work and expansion costs counted separately. Threshold and noise supplied, not learned; full-mask recovery and accuracy on unqueried points retained. Confidence threshold .8 is a descriptive selective-prediction diagnostic, not a calibrated guarantee. Summary across the equal-weight synthetic conditions:

- random-wide: mean held accuracy 0.6081211419753086, exact 68, expansions 0, mean candidate visits 5376
- active-narrow: mean held accuracy 0.6358024691358024, exact 75, expansions 0, mean candidate visits 3797.3333333333335
- active-wide: mean held accuracy 0.6240354938271602, exact 84, expansions 0, mean candidate visits 26581.333333333332
- adaptive: mean held accuracy 0.6395640432098765, exact 76, expansions 60, mean candidate visits 4987.851851851852

No general improvement, new primitive or ontology inference. All raw rows and unfavorable conditions retained. [Source](S011-model-expansion.mjs) · [Results](S011-results.json).
