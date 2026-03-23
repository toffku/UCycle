export type LatLng = {
  latitude: number;
  longitude: number;
};

export type RouteSummary = {
  id: string;

  distance: number;
  duration: number;
  elevationGain: number;

  score: number;
  path: LatLng[];
};

export type RouteOption = {
  id: string;

  profile: string;

  path: LatLng[];

  distance: number;
  duration: number;
  elevationGain: number;

  startLabel: string;
  endLabel: string;

  surfaceType: string;
  maxSpeed: number | null;
  laneType?: string;
  score: number;
};

export type SavedRoute = RouteOption & {
  name: string;
  description?: string;
  savedAt: number;
};
