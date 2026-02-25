const SURFACE_SCORES: Record<string, number> = {
  asphalt: 1,
  concrete: 0.75,
  gravel: 0.4,
  dirt: 0.2,
};

export function normaliseSurfaceType(surfaceType: string): number {
  return SURFACE_SCORES[surfaceType] ?? 0.5;
}

export function normaliseLowerIsBetter(
  value: number,
  min: number,
  max: number,
): number {
  if (max === min) return 0.5;
  return (max - value) / (max - min);
}

export function normaliseLaneType(laneType?: string): number {
  switch (laneType) {
    case "dedicated":
      return 1; // segregated cycle lane
    case "shared":
      return 0.6; // painted lane / shared
    case "none":
      return 0.2; // no cycling infrastructure
    default:
      return 0.4;
  }
}
