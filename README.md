# AI Synthetic-Data Model Collapse

**Question:** What happens to a model’s variance if it trains recursively on 100% AI-generated outputs for 20 generations?

> Exact recursive-sampling variance shrinkage Var(g) = Var₀·(1 − 1/n)^g (or preserved floor when mixing fresh human data).

Part of the open-calculation Tier 3 series (`#397`, `Meta-patterns & edge of civilization`). Parent scaffold: `MedScopeWorkbench`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/llm-synthetic-data-model-collapse-gen/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Accumulating original data alongside synthetic avoids replacement-style collapse.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
