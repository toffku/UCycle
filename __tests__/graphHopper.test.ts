import type { LatLng } from "../context/RouteContext";
import { fetchMultipleRoutes } from "../infrastructure/geocoding/graphhopperGeocode";

global.fetch = jest.fn();

const start: LatLng = { latitude: 55.86, longitude: -4.25 };
const end: LatLng = { latitude: 55.87, longitude: -4.23 };

test("returns parsed route options when GraphHopper responds successfully", async () => {
  (fetch as jest.Mock).mockResolvedValueOnce({
    json: async () => ({
      paths: [
        {
          distance: 1200,
          ascend: 45,
          points: {
            coordinates: [
              [-4.25, 55.86],
              [-4.24, 55.865],
              [-4.23, 55.87],
            ],
          },
        },
      ],
    }),
  });

  const routes = await fetchMultipleRoutes(start, end);

  expect(routes).toHaveLength(1);
  expect(routes[0].distance).toBe(1200);
  expect(routes[0].elevationGain).toBe(45);
  expect(routes[0].path).toEqual([
    { latitude: 55.86, longitude: -4.25 },
    { latitude: 55.865, longitude: -4.24 },
    { latitude: 55.87, longitude: -4.23 },
  ]);
});

test("throws an error when no routes are returned", async () => {
  (fetch as jest.Mock).mockResolvedValueOnce({
    json: async () => ({ paths: [] }),
  });

  await expect(fetchMultipleRoutes(start, end)).rejects.toThrow(
    "No valid routes returned from GraphHopper",
  );
});

test("throws an error when GraphHopper response is malformed", async () => {
  (fetch as jest.Mock).mockResolvedValueOnce({
    json: async () => ({}),
  });
  await expect(fetchMultipleRoutes(start, end)).rejects.toThrow(
    "No valid routes returned from GraphHopper",
  );
});

test("propagates fetch errors", async () => {
  (fetch as jest.Mock).mockRejectedValueOnce(new Error("Network error"));

  await expect(fetchMultipleRoutes(start, end)).rejects.toThrow(
    "Network error",
  );
});
