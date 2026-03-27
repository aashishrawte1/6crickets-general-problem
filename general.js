class Camera {
  constructor(dMin, dMax, lMin, lMax) {
    this.dMin = dMin;
    this.dMax = dMax;
    this.lMin = lMin;
    this.lMax = lMax;
  }
}

function isCoverageSufficient(reqDMin, reqDMax, reqLMin, reqLMax, cameras) {
  const distancePoints = new Set([reqDMin, reqDMax]);
  const lightPoints = new Set([reqLMin, reqLMax]);

  // Collect all boundaries
  for (const cam of cameras) {
    distancePoints.add(cam.dMin);
    distancePoints.add(cam.dMax);
    lightPoints.add(cam.lMin);
    lightPoints.add(cam.lMax);
  }

  const dPoints = Array.from(distancePoints).sort((a, b) => a - b);
  const lPoints = Array.from(lightPoints).sort((a, b) => a - b);

  // Check each small rectangle
  for (let i = 0; i < dPoints.length - 1; i++) {
    for (let j = 0; j < lPoints.length - 1; j++) {
      let d1 = dPoints[i];
      let d2 = dPoints[i + 1];
      let l1 = lPoints[j];
      let l2 = lPoints[j + 1];

      // Skip if outside required range
      if (d2 <= reqDMin || d1 >= reqDMax) continue;
      if (l2 <= reqLMin || l1 >= reqLMax) continue;

      // Clamp to required region
      const d1c = Math.max(d1, reqDMin);
      const d2c = Math.min(d2, reqDMax);
      const l1c = Math.max(l1, reqLMin);
      const l2c = Math.min(l2, reqLMax);

      let covered = false;

      for (const cam of cameras) {
        if (
          cam.dMin <= d1c &&
          cam.dMax >= d2c &&
          cam.lMin <= l1c &&
          cam.lMax >= l2c
        ) {
          covered = true;
          break;
        }
      }

      // If any cell is not covered → FAIL
      if (!covered) return false;
    }
  }

  return true;
}