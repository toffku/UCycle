// import { SavedRoute } from "@/domain/types/Route";
// import * as SecureStore from "expo-secure-store";

// const SAVED_ROUTES_KEY = "saved_routes";

// export const getSavedRoutes = async (): Promise<SavedRoute[]> => {
//   const raw = await SecureStore.getItemAsync(SAVED_ROUTES_KEY);
//   if (!raw) return [];

//   try {
//     return JSON.parse(raw) as SavedRoute[];
//   } catch (e) {
//     console.error("Failed to parse saved routes", e);
//     return [];
//   }
// };

// export const saveRoute = async (route: SavedRoute) => {
//   const existing = await getSavedRoutes();

//   const updated = [...existing.filter((r) => r.id !== route.id), route];

//   await SecureStore.setItemAsync(SAVED_ROUTES_KEY, JSON.stringify(updated));
// };

// export const deleteRoute = async (routeId: string) => {
//   const existing = await getSavedRoutes();
//   const updated = existing.filter((r) => r.id !== routeId);
//   await SecureStore.setItemAsync(SAVED_ROUTES_KEY, JSON.stringify(updated));
// };
