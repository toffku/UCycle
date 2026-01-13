import { LatLng } from "../../context/RouteContext";

const GRAPH_HOPPER_KEY = "4c523fd9-fee6-45ba-8889-06ef2ed3b0da";

export const fetchRoute = async (
  start: LatLng,
  end: LatLng
): Promise<LatLng[]> => {
  const url =
    `https://graphhopper.com/api/1/route?` +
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
    })
  );
};
