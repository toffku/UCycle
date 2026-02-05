import { RouteOption } from "@/domain/types/Route";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "saved_routes";

export const saveRoute = async (route: RouteOption) => {
  const existing = await getSavedRoutes();

  const updated = [
    ...existing.filter((r) => r.id !== route.id),
    { ...route, savedAt: Date.now() },
  ];

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const getSavedRoutes = async (): Promise<RouteOption[]> => {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
};

export const deleteRoute = async (routeId: string) => {
  const existing = await getSavedRoutes();
  const updated = existing.filter((r) => r.id !== routeId);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};
