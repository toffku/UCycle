import { RouteOption, SavedRoute } from "@/domain/types/Route";

export function createSavedRoute(
  route: RouteOption,
  params: {
    name: string;
    description?: string;
  },
): SavedRoute {
  return {
    ...route,

    name: params.name,
    description: params.description,
    savedAt: Date.now(),

    score: route.score ?? 0,
  };
}
