export function varianceTrajectory(gens = 20, humanFrac = 0.0, lossPerGen = 0.12) {
  let v = 1.0;
  const pts = [{ g: 0, v }];
  for (let g = 1; g <= gens; g++) {
    // Accumulating fresh human data restores variance toward 1.0; synthetic shrinks it
    v = humanFrac * 1.0 + (1 - humanFrac) * v * (1 - lossPerGen);
    pts.push({ g, v });
  }
  return pts;
}
export function steadyStateVar(humanFrac, lossPerGen = 0.12) {
  if (humanFrac <= 0) return 0;
  return humanFrac / (humanFrac + (1 - humanFrac) * lossPerGen);
}
