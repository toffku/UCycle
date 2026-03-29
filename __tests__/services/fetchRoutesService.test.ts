import { Alert } from "react-native";
import {
  fetchMultipleRoutes,
  geocodeAddress,
} from "../../services/fetchRoutesService";
import type { LatLng } from "../../types/Route";

global.fetch = jest.fn();

jest.spyOn(Alert, "alert").mockImplementation(() => {});

const start: LatLng = { latitude: 55.86, longitude: -4.25 };
const end: LatLng = { latitude: 55.87, longitude: -4.23 };

beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(Date, "now").mockReturnValue(1234567890);
});

test("returns parsed route options when GraphHopper responds successfully", async () => {
  (fetch as jest.Mock).mockResolvedValueOnce({
    json: async () => ({
      paths: [
        {
          distance: 1200,
          time: 600000,
          ascend: 45,
          points: {
            coordinates: [
              [-4.25, 55.86],
              [-4.24, 55.865],
              [-4.23, 55.87],
            ],
          },
          details: {
            surface: [[0, 2, "asphalt"]],
            max_speed: [[0, 2, 50]],
          },
        },
      ],
    }),
  });

  const routes = await fetchMultipleRoutes(start, end, "Start", "End", "bike");

  expect(routes).toHaveLength(1);

  const route = routes[0];

  expect(route.id).toBe("route-1234567890-0");
  expect(route.profile).toBe("bike");

  expect(route.path).toEqual([
    { latitude: 55.86, longitude: -4.25 },
    { latitude: 55.865, longitude: -4.24 },
    { latitude: 55.87, longitude: -4.23 },
  ]);

  expect(route.distance).toBe(1200);
  expect(route.duration).toBe(600);
  expect(route.elevationGain).toBe(45);

  expect(route.startLabel).toBe("Start");
  expect(route.endLabel).toBe("End");

  expect(route.surfaceType).toBe("asphalt");
  expect(route.maxSpeed).toBe(Math.round(50 * 0.621371));
  expect(route.score).toBeCloseTo(1 / 1200);
});

test("shows alert when no routes are returned", async () => {
  (fetch as jest.Mock).mockResolvedValueOnce({
    json: async () => ({ paths: [] }),
  });

  const routes = await fetchMultipleRoutes(start, end, "Start", "End", "bike");

  expect(Alert.alert).toHaveBeenCalledWith(
    "Oops!",
    "No valid routes are available for the selected locations",
  );

  expect(routes).toEqual([]);
});

test("propagates fetch errors", async () => {
  (fetch as jest.Mock).mockRejectedValueOnce(new Error("Network error"));

  await expect(
    fetchMultipleRoutes(start, end, "Start", "End", "bike"),
  ).rejects.toThrow("Network error");
});

test("geocodeAddress returns first hit as LatLng", async () => {
  (fetch as jest.Mock).mockResolvedValueOnce({
    json: async () => ({
      hits: [
        {
          point: { lat: 55.8642, lng: -4.2518 },
        },
      ],
    }),
  });

  const result = await geocodeAddress("Glasgow City Centre");

  expect(fetch).toHaveBeenCalledWith(
    expect.stringContaining("geocode?q=Glasgow%20City%20Centre"),
  );
  expect(result).toEqual({ latitude: 55.8642, longitude: -4.2518 });
});

test("geocodeAddress returns null when no hits are returned", async () => {
  (fetch as jest.Mock).mockResolvedValueOnce({
    json: async () => ({ hits: [] }),
  });

  const result = await geocodeAddress("Unknown Place");

  expect(result).toBeNull();
});
