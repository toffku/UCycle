import { RouteOption } from "@/domain/types/Route";
import { RoutePreferences } from "../types/RoutePreferences";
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

      score *= Math.pow(
        elevationScore,
        preferences.elevation ? DEFAULT_WEIGHTS.elevation : 0.05,
      );

      const timeScore =
        maxs.time === mins.time
          ? 0.5
          : normaliseLowerIsBetter(route.duration, mins.time, maxs.time);

      score *= Math.pow(
        timeScore,
        preferences.time ? DEFAULT_WEIGHTS.time : 0.05,
      );

      const distanceScore =
        maxs.distance === mins.distance
          ? 0.5
          : normaliseLowerIsBetter(
              route.distance,
              mins.distance,
              maxs.distance,
            );

      const surfaceScore = normaliseSurfaceType(route.surfaceType);

      score *= Math.pow(
        surfaceScore,
        preferences.surface ? DEFAULT_WEIGHTS.surface : 0,
      );

      score *= Math.pow(
        distanceScore,
        preferences.distance ? DEFAULT_WEIGHTS.distance : 0.05,
      );

      if (route.maxSpeed !== null) {
        const speedScore =
          maxs.speed === mins.speed
            ? 0.5
            : normaliseLowerIsBetter(route.maxSpeed, mins.speed, maxs.speed);

        score *= Math.pow(
          speedScore,
          preferences.speed ? DEFAULT_WEIGHTS.speed : 0.05,
        );
      }

      const laneScore = normaliseLaneType(route.laneType);
      score *= Math.pow(
        laneScore,
        preferences.lanes ? DEFAULT_WEIGHTS.lanes : 0,
      );

      return {
        ...route,
        score,
      };
    })
    .sort((a, b) => b.score - a.score);
}
