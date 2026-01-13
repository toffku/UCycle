export type RouteSummary = {
  id: string;
  distance: number; // meters
  time: number; // seconds
  elevationGain: number; // meters
  score: number;
  geometry: {
    latitude: number;
    longitude: number;
  }[];
};
