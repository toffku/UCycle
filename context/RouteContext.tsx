import { Location } from "@/domain/models/Location";
import React, { createContext, useContext, useState } from "react";

/* =======================
   Shared Types
======================= */

export type LatLng = {
  latitude: number;
  longitude: number;
};

export type RouteOption = {
  id: string;
  path: LatLng[];
  distance: number;
  elevationGain: number;
  score: number;
};

/* =======================
   Context Type
======================= */

type RouteContextType = {
  // Coordinates
  start: LatLng | null;
  end: LatLng | null;

  // Display labels
  startLabel: string;
  endLabel: string;

  // Routing
  routes: RouteOption[];
  selectedRoute: RouteOption | null;

  // Primitive setters
  setStart: (v: LatLng) => void;
  setEnd: (v: LatLng) => void;
  setStartLabel: (label: string) => void;
  setEndLabel: (label: string) => void;

  // Semantic setters (preferred)
  setStartFromLocation: (loc: Location) => void;
  setEndFromLocation: (loc: Location) => void;

  // Route management
  setRoutes: (v: RouteOption[]) => void;
  selectRoute: (route: RouteOption) => void;
  clearRoutes: () => void;
};

/* =======================
   Context
======================= */

export const RouteContext = createContext<RouteContextType | undefined>(
  undefined,
);

/* =======================
   Provider
======================= */

export const RouteProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Coordinates
  const [start, setStart] = useState<LatLng | null>(null);
  const [end, setEnd] = useState<LatLng | null>(null);

  // Labels
  const [startLabel, setStartLabel] = useState("");
  const [endLabel, setEndLabel] = useState("");

  // Routes
  const [routes, setRoutesState] = useState<RouteOption[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<RouteOption | null>(null);

  /* ===== Route helpers ===== */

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

  /* ===== Location helpers ===== */

  const setStartFromLocation = (loc: Location) => {
    setStart({
      latitude: loc.latitude,
      longitude: loc.longitude,
    });
    setStartLabel(loc.name);
  };

  const setEndFromLocation = (loc: Location) => {
    setEnd({
      latitude: loc.latitude,
      longitude: loc.longitude,
    });
    setEndLabel(loc.name);
  };

  return (
    <RouteContext.Provider
      value={{
        start,
        end,
        startLabel,
        endLabel,
        routes,
        selectedRoute,
        setStart,
        setEnd,
        setStartLabel,
        setEndLabel,
        setStartFromLocation,
        setEndFromLocation,
        setRoutes,
        selectRoute,
        clearRoutes,
      }}
    >
      {children}
    </RouteContext.Provider>
  );
};

/* =======================
   Hook
======================= */

export const useRoute = () => {
  const context = useContext(RouteContext);
  if (!context) {
    throw new Error("useRoute must be used within RouteProvider");
  }
  return context;
};
