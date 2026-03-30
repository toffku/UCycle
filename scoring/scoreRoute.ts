import { RouteOption } from "@/types/Route";
import { RoutePreferences } from "@/types/RoutePreferences";
import {
  normaliseLaneType,
  normaliseLowerIsBetter,
  normaliseSurfaceType,
} from "./normalise";
import { DEFAULT_WEIGHTS } from "./weights";

export function scoreRoutes(
  routes: RouteOption[],
  preferences: RoutePreferences,
): RouteOption[] {
  const mins = {
    elevation: Math.min(...routes.map((r) => r.elevationGain)),
    time: Math.min(...routes.map((r) => r.duration)),
    distance: Math.min(...routes.map((r) => r.distance)),
    speed: Math.min(...routes.map((r) => r.maxSpeed ?? 0)),
  };

  const maxs = {
    elevation: Math.max(...routes.map((r) => r.elevationGain)),
    time: Math.max(...routes.map((r) => r.duration)),
    distance: Math.max(...routes.map((r) => r.distance)),
    speed: Math.max(...routes.map((r) => r.maxSpeed ?? 0)),
  };

  const activeWeights = {
    elevation: preferences.elevation ? DEFAULT_WEIGHTS.elevation : 0,
    time: preferences.time ? DEFAULT_WEIGHTS.time : 0,
    distance: preferences.distance ? DEFAULT_WEIGHTS.distance : 0,
    speed: preferences.speed ? DEFAULT_WEIGHTS.speed : 0,
    surface: preferences.surface ? DEFAULT_WEIGHTS.surface : 0,
    lanes: preferences.lanes ? DEFAULT_WEIGHTS.lanes : 0,
  };

  const totalActiveWeight = Object.values(activeWeights).reduce(
    (sum, weight) => sum + weight,
    0,
  );

  const weights =
    totalActiveWeight > 0
      ? {
          elevation: activeWeights.elevation / totalActiveWeight,
          time: activeWeights.time / totalActiveWeight,
          distance: activeWeights.distance / totalActiveWeight,
          speed: activeWeights.speed / totalActiveWeight,
          surface: activeWeights.surface / totalActiveWeight,
          lanes: activeWeights.lanes / totalActiveWeight,
        }
      : activeWeights;

  return routes
    .map((route) => {
      let score = 1;

      const elevationScore =
        maxs.elevation === mins.elevation
          ? 0.5
          : normaliseLowerIsBetter(
              route.elevationGain,
              mins.elevation,
              maxs.elevation,
            );

      score *= Math.pow(elevationScore, weights.elevation);

      const timeScore =
        maxs.time === mins.time
          ? 0.5
          : normaliseLowerIsBetter(route.duration, mins.time, maxs.time);

      score *= Math.pow(timeScore, weights.time);

      const distanceScore =
        maxs.distance === mins.distance
          ? 0.5
          : normaliseLowerIsBetter(
              route.distance,
              mins.distance,
              maxs.distance,
            );

      score *= Math.pow(distanceScore, weights.distance);

      const surfaceScore = normaliseSurfaceType(route.surfaceType);
      score *= Math.pow(surfaceScore, weights.surface);

      if (route.maxSpeed !== null) {
        const speedScore =
          maxs.speed === mins.speed
            ? 0.5
            : normaliseLowerIsBetter(route.maxSpeed, mins.speed, maxs.speed);

        score *= Math.pow(speedScore, weights.speed);
      }

      const laneScore = normaliseLaneType(route.laneType);
      score *= Math.pow(laneScore, weights.lanes);

      return {
        ...route,
        score,
      };
    })
    .sort((a, b) => b.score - a.score);
}
