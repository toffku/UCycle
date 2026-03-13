import { SavedRoute } from "@/domain/types/Route";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "saved_routes";

export const saveRoute = async (route: SavedRoute) => {
  const existing = await getSavedRoutes();

  const updated = [
    ...existing.filter((r) => r.id !== route.id),
    { ...route, savedAt: Date.now() },
  ];

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const getSavedRoutes = async (): Promise<SavedRoute[]> => {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    // console.log("Loaded saved routes:", raw);
    return JSON.parse(raw) as SavedRoute[];
  } catch (e) {
    console.error("Failed to parse saved routes", e);
    return [];
  }
};

export const deleteRoute = async (routeId: string) => {
  const existing = await getSavedRoutes();
  const updated = existing.filter((r) => r.id !== routeId);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};
