import { RouteOption } from "@/domain/types/Route";
import { createSavedRoute } from "../../domain/factories/saveRouteFactory";

describe("createSavedRoute", () => {
  const baseRoute: RouteOption = {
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
    score: 0.8,
  };

  beforeEach(() => {
    jest.spyOn(Date, "now").mockReturnValue(1234567890);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("creates a saved route with name and description", () => {
    const saved = createSavedRoute(baseRoute, {
      name: "Morning Ride",
      description: "Nice scenic route",
    });

    expect(saved).toEqual({
      ...baseRoute,
      name: "Morning Ride",
      description: "Nice scenic route",
      savedAt: 1234567890,
      score: 0.8,
    });
  });

  test("works without description", () => {
    const saved = createSavedRoute(baseRoute, {
      name: "Quick Ride",
    });

    expect(saved.name).toBe("Quick Ride");
    expect(saved.description).toBeUndefined();
    expect(saved.savedAt).toBe(1234567890);
  });

  test("defaults score to 0 when route.score is undefined", () => {
    const routeWithoutScore = { ...baseRoute, score: undefined };

    const saved = createSavedRoute(routeWithoutScore, {
      name: "No Score Route",
    });

    expect(saved.score).toBe(0);
  });
});
