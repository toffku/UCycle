import { SavedRoute } from "@/domain/types/Route";
import {
  deleteRoute,
  getSavedRoutes,
  saveRoute as persistRoute,
} from "@/infrastructure/storage/routeStorage";
import React, { createContext, useContext, useEffect, useState } from "react";

type SaveRoutesContextType = {
  routes: SavedRoute[];
  loading: boolean;

  selectedRoute: SavedRoute | null;
  selectRoute: (route: SavedRoute) => void;

  saveRoute: (route: SavedRoute) => Promise<void>;
  reload: () => Promise<void>;
  remove: (id: string) => Promise<void>;
};

const SaveRoutesContext = createContext<SaveRoutesContextType | null>(null);

export const SaveRoutesProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [routes, setRoutes] = useState<SavedRoute[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRoute, setSelectedRoute] = useState<SavedRoute | null>(null);

  const loadRoutes = async () => {
    try {
      setLoading(true);
      const saved = await getSavedRoutes();
      setRoutes(saved);
    } catch (e) {
      console.error("Failed to load saved routes", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRoutes();
  }, []);

  const saveRoute = async (route: SavedRoute) => {
    await persistRoute(route);
    await loadRoutes();
  };

  const remove = async (id: string) => {
    await deleteRoute(id);
    await loadRoutes();
  };

  const selectRoute = (route: SavedRoute) => {
    setSelectedRoute(route);
  };

  return (
    <SaveRoutesContext.Provider
      value={{
        routes,
        loading,
        selectedRoute,
        selectRoute,
        saveRoute,
        reload: loadRoutes,
        remove,
      }}
    >
      {children}
    </SaveRoutesContext.Provider>
  );
};

export const useSaveRoutesContext = () => {
  const ctx = useContext(SaveRoutesContext);
  if (!ctx) {
    throw new Error(
      "useSaveRoutesContext must be used within SaveRoutesProvider",
    );
  }
  return ctx;
};
