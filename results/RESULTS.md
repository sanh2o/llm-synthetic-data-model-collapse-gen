# Results — AI Synthetic-Data Model Collapse

Training recursively on **100% synthetic outputs** (12%/gen tail loss) collapses variance to **27.9% by generation 10** and **0% asymptotically**. Mixing just **25% fresh human data** anchors steady-state variance at **73.5%**.

## What This Calculation Cannot Say
- Curated *verified* synthetic data (math proofs, compilers, unit tests) avoids tail collapse because external ground truth filters errors.
