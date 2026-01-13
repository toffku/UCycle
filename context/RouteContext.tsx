import React, { createContext, useContext, useState } from "react";

/* ---------- Shared Types ---------- */

export type LatLng = {
  latitude: number;
  longitude: number;
};

export type RouteOption = {
  id: string;
  path: LatLng[];
  distance: number; // metres
  elevationGain: number; // metres
  score: number; // MCDA score
};

/* ---------- Context Type ---------- */

type RouteContextType = {
  start: LatLng | null;
  end: LatLng | null;

  routes: RouteOption[];
  selectedRoute: RouteOption | null;

  setStart: (v: LatLng) => void;
  setEnd: (v: LatLng) => void;

  setRoutes: (v: RouteOption[]) => void;
  selectRoute: (route: RouteOption) => void;
  clearRoutes: () => void;
};

/* ---------- Context ---------- */

export const RouteContext = createContext<RouteContextType | undefined>(
  undefined
);

/* ---------- Provider ---------- */

export const RouteProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [start, setStart] = useState<LatLng | null>(null);
  const [end, setEnd] = useState<LatLng | null>(null);

  const [routes, setRoutesState] = useState<RouteOption[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<RouteOption | null>(null);

  const setRoutes = (newRoutes: RouteOption[]) => {
    setRoutesState(newRoutes);
    setSelectedRoute(null);
  };

  const selectRoute = (route: RouteOption) => {
    setSelectedRoute(route);
  };

  const clearRoutes = () => {
    setRoutesState([]);
    setSelectedRoute(null);
  };

  return (
    <RouteContext.Provider
      value={{
        start,
        end,
        routes,
        selectedRoute,
        setStart,
        setEnd,
        setRoutes,
        selectRoute,
        clearRoutes,
      }}
    >
      {children}
    </RouteContext.Provider>
  );
};

/* ---------- Hook ---------- */

export const useRoute = () => {
  const context = useContext(RouteContext);
  if (!context) {
    throw new Error("useRoute must be used within RouteProvider");
  }
  return context;
};
