import { RoutePreferenceKey } from "../../types/RoutePreferences";

export const DEFAULT_WEIGHTS: Record<RoutePreferenceKey, number> = {
  elevation: 0.25,
  speed: 0.15,
  lanes: 0.2,
  surface: 0.2,
  time: 0.2,
  distance: 0.2,
};
