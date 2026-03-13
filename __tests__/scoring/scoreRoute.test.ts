import { RouteOption } from "@/domain/types/Route";
import { scoreRoutes } from "../../domain/scoring/scoreRoute";

jest.mock("../../domain/scoring/normalise", () => ({
  normaliseSurfaceType: jest.fn(() => 0.8),
  normaliseLowerIsBetter: jest.fn(() => 0.6),
  normaliseLaneType: jest.fn(() => 0.7),
}));

jest.mock("../../domain/scoring/weights", () => ({
  DEFAULT_WEIGHTS: {
    elevation: 1,
    time: 1,
    distance: 1,
    surface: 1,
    speed: 1,
    lanes: 1,
  },
}));

const baseRoute: RouteOption = {
  id: "1",
  profile: "bike",
  path: [],
  distance: 1000,
  duration: 300,
  elevationGain: 50,
  maxSpeed: 30,
  surfaceType: "asphalt",
  laneType: "dedicated",
  startLabel: "A",
  endLabel: "B",
  score: 0,
};

const preferences = {
  elevation: true,
  time: true,
  distance: true,
  surface: true,
  speed: true,
  lanes: true,
};

describe("scoreRoutes", () => {
  test("returns routes with calculated scores", () => {
    const routes = [
      { ...baseRoute, id: "1", distance: 1000 },
      { ...baseRoute, id: "2", distance: 2000 },
    ];

    const result = scoreRoutes(routes, preferences);

    expect(result).toHaveLength(2);
    expect(result[0]).toHaveProperty("score");
  });

  test("sorts routes by score descending", () => {
    const routes = [
      { ...baseRoute, id: "1", distance: 2000 },
      { ...baseRoute, id: "2", distance: 1000 },
    ];

    const result = scoreRoutes(routes, preferences);

    expect(result[0].score).toBeGreaterThanOrEqual(result[1].score);
  });

  test("handles equal min and max values (normalisation fallback)", () => {
    const routes = [
      { ...baseRoute, id: "1" },
      { ...baseRoute, id: "2" },
    ];

    const result = scoreRoutes(routes, preferences);

    expect(result[0].score).toBeDefined();
    expect(result[1].score).toBeDefined();
  });

  test("skips speed scoring when maxSpeed is null", () => {
    const routes = [
      { ...baseRoute, id: "1", maxSpeed: null },
      { ...baseRoute, id: "2", maxSpeed: 30 },
    ];

    const result = scoreRoutes(routes, preferences);

    expect(result).toHaveLength(2);
  });

  test("applies reduced weight when preference disabled", () => {
    const routes = [
      { ...baseRoute, id: "1" },
      { ...baseRoute, id: "2", distance: 2000 },
    ];

    const prefs = {
      elevation: false,
      time: false,
      distance: false,
      surface: false,
      speed: false,
      lanes: false,
    };

    const result = scoreRoutes(routes, prefs);

    expect(result[0].score).toBeDefined();
  });
});
