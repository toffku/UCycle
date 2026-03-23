import {
  deleteRoute,
  getSavedRoutes,
  saveRoute,
} from "../../infrastructure/storage/routeStorage";

import { SavedRoute } from "@/domain/types/Route";
import AsyncStorage from "@react-native-async-storage/async-storage";

jest.mock("@react-native-async-storage/async-storage", () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
}));

const mockRoute: SavedRoute = {
  id: "route-1",
  profile: "bike",
  path: [],
  distance: 1000,
  duration: 300,
  elevationGain: 50,
  maxSpeed: 25,
  surfaceType: "asphalt",
  laneType: "dedicated",
  startLabel: "Start",
  endLabel: "End",
  name: "Test Route",
  description: "Nice ride",
  savedAt: 0,
  score: 0.8,
};

beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(Date, "now").mockReturnValue(123456);
});

describe("getSavedRoutes", () => {
  test("returns empty array when storage empty", async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

    const routes = await getSavedRoutes();

    expect(routes).toEqual([]);
  });

  test("returns parsed routes from storage", async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
      JSON.stringify([mockRoute]),
    );

    const routes = await getSavedRoutes();

    expect(routes).toEqual([mockRoute]);
  });

  test("returns empty array when JSON is invalid", async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue("invalid-json");

    const routes = await getSavedRoutes();

    expect(routes).toEqual([]);
  });
});

describe("saveRoute", () => {
  test("saves a new route", async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify([]));

    await saveRoute(mockRoute);

    expect(AsyncStorage.setItem).toHaveBeenCalled();

    const stored = JSON.parse(
      (AsyncStorage.setItem as jest.Mock).mock.calls[0][1],
    );

    expect(stored[0].id).toBe("route-1");
    expect(stored[0].savedAt).toBe(123456);
  });

  test("replaces existing route with same id", async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
      JSON.stringify([mockRoute]),
    );

    await saveRoute(mockRoute);

    const stored = JSON.parse(
      (AsyncStorage.setItem as jest.Mock).mock.calls[0][1],
    );

    expect(stored).toHaveLength(1);
    expect(stored[0].id).toBe("route-1");
  });
});

describe("deleteRoute", () => {
  test("removes route by id", async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
      JSON.stringify([mockRoute]),
    );

    await deleteRoute("route-1");

    const stored = JSON.parse(
      (AsyncStorage.setItem as jest.Mock).mock.calls[0][1],
    );

    expect(stored).toEqual([]);
  });
});
