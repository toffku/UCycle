export type LatLng = {
  latitude: number;
  longitude: number;
};

/**
 * Lightweight route representation
 * (e.g. saved routes, lists, previews)
 */
export type RouteSummary = {
  id: string;

  distance: number; // meters
  duration: number; // seconds
  elevationGain: number; // meters

  score: number;
  path: LatLng[];
};

/**
 * Full routing result
 * (GraphHopper + app-enriched fields)
 */
export type RouteOption = {
  id: string;

  profile: "bike" | "racingbike" | "ecargobike";

  path: LatLng[];

  distance: number; // meters
  duration: number; // seconds
  elevationGain: number; // meters

  /** Human-readable labels (from geocoding / user input) */
  startLabel: string;
  endLabel: string;

  surfaceType: string;
  maxSpeed: number | null;

  score: number;
};

/**
 * Persisted route
 * (user-owned, stored in AsyncStorage)
 */
export type SavedRoute = RouteOption & {
  name: string;
  description?: string;
  savedAt: number;
};
