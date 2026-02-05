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

export type LatLng = {
  latitude: number;
  longitude: number;
};

export type RouteOption = {
  id: string;
  path: LatLng[];
  distance: number;
  elevationGain: number;
  score: number;
};
