import { LatLng } from "../../context/RouteContext";

const GRAPH_HOPPER_KEY = process.env.EXPO_PUBLIC_GRAPHHOPPER_API_KEY;
const GRAPH_HOPPER_URL = process.env.EXPO_PUBLIC_GRAPHHOPPER_API_URL;

export const fetchRoute = async (
  start: LatLng,
  end: LatLng,
): Promise<LatLng[]> => {
  const url =
    `${GRAPH_HOPPER_URL}/route?` +
    `point=${start.latitude},${start.longitude}` +
    `&point=${end.latitude},${end.longitude}` +
    `&profile=bike` +
    `&points_encoded=false` +
    `&key=${GRAPH_HOPPER_KEY}`;

  const res = await fetch(url);
  const data = await res.json();

  return data.paths[0].points.coordinates.map(
    ([lng, lat]: [number, number]) => ({
      latitude: lat,
      longitude: lng,
    }),
  );
};
