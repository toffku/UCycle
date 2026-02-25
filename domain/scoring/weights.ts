import { RoutePreferenceKey } from "../types/RoutePreferences";

export const DEFAULT_WEIGHTS: Record<RoutePreferenceKey, number> = {
  elevation: 0.25,
  speed: 0.2,
  lanes: 0.25,
  surface: 0.15,
  time: 0.2,
  distance: 0.2,
};

// Why fixed weights?

// User expresses importance via selection

// Weighting stays predictable

// Easier to tune later
