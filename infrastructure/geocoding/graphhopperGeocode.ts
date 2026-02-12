import { LatLng, RouteOption } from "@/domain/types/Route";

const GRAPHOPPER_API_KEY = process.env.EXPO_PUBLIC_GRAPHHOPPER_API_KEY;
const GRAPHOPPER_API_URL = process.env.EXPO_PUBLIC_GRAPHHOPPER_API_URL;

export async function geocodeAddress(query: string): Promise<LatLng | null> {
  const url = `${GRAPHOPPER_API_URL}geocode?q=${encodeURIComponent(
    query,
  )}&limit=1&key=${GRAPHOPPER_API_KEY}`;

  const res = await fetch(url);
  const data = await res.json();

  if (!data.hits || data.hits.length === 0) return null;

  return {
    latitude: data.hits[0].point.lat,
    longitude: data.hits[0].point.lng,
  };
}

export async function fetchMultipleRoutes(
  start: LatLng,
  end: LatLng,
  startLabel: string,
  endLabel: string,
): Promise<RouteOption[]> {
  const url =
    `${GRAPHOPPER_API_URL}route` +
    `?point=${start.latitude},${start.longitude}` +
    `&point=${end.latitude},${end.longitude}` +
    `&profile=bike` +
    `&algorithm=alternative_route` +
    `&alternative_route.max_paths=6` +
    `&alternative_route.max_weight_factor=1.4` +
    `&alternative_route.max_share_factor=0.6` +
    `&points_encoded=false` +
    `&details=surface` +
    `&details=time` +
    `&key=${GRAPHOPPER_API_KEY}`;

  const res = await fetch(url);
  const data = await res.json();

  if (!Array.isArray(data.paths) || data.paths.length === 0) {
    console.error("Unexpected GraphHopper response", data);
    throw new Error("No valid routes returned from GraphHopper");
  }

  return data.paths.map((path: any, index: number): RouteOption => {
    const surfaceDetails = path.details?.surface;

    const surfaceType =
      Array.isArray(surfaceDetails) && surfaceDetails.length > 0
        ? surfaceDetails[0][2]
        : "unknown";

    return {
      id: `route-${Date.now()}-${index}`,
      profile: "bike",

      path: path.points.coordinates.map(([lng, lat]: number[]) => ({
        latitude: lat,
        longitude: lng,
      })),

      distance: path.distance,
      duration: Math.round(path.time / 1000),
      elevationGain: path.ascend,

      startLabel: startLabel,
      endLabel: endLabel,

      surfaceType,
      maxSpeed: null,

      score: 1 / path.distance,
    };
  });
}
