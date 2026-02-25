export type RoutePreferenceKey =
  | "elevation"
  | "speed"
  | "lanes"
  | "surface"
  | "time"
  | "distance";

export type RoutePreferences = Record<RoutePreferenceKey, boolean>;
