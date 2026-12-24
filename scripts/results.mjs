import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { varianceTrajectory, steadyStateVar } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.mixes.map(m=>({ ...m, v10: varianceTrajectory(10,m.human,0.12)[10].v*100, ss: steadyStateVar(m.human,0.12)*100 }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['mix,human_pct,var_gen10_pct,steady_state_pct', ...rows.map(r=>`${r.id},${Math.round(r.human*100)},${r.v10.toFixed(1)},${r.ss.toFixed(1)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — AI Synthetic-Data Model Collapse', '',
  `Training recursively on **100% synthetic outputs** (12%/gen tail loss) collapses variance to **${rows[0].v10.toFixed(1)}% by generation 10** and **0% asymptotically**. Mixing just **25% fresh human data** anchors steady-state variance at **${rows[2].ss.toFixed(1)}%**.`, '',
  '## What This Calculation Cannot Say',
  '- Curated *verified* synthetic data (math proofs, compilers, unit tests) avoids tail collapse because external ground truth filters errors.', ''
].join('\n'));
console.log('Wrote model collapse results');
