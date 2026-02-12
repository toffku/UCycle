import { RouteOption } from "@/domain/types/Route";
import React, { createContext, useContext, useState } from "react";

type RouteResultsContextType = {
  routes: RouteOption[];
  selectedRoute: RouteOption | null;

  setRoutes: (routes: RouteOption[]) => void;
  selectRoute: (route: RouteOption | null) => void;
  setSelectedRoute: (route: RouteOption | null) => void;
  clearRoutes: () => void;
};

const RouteResultsContext = createContext<RouteResultsContextType | null>(null);

export const RouteResultsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [routes, setRoutesState] = useState<RouteOption[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<RouteOption | null>(null);

  const setRoutes = (routes: RouteOption[]) => {
    setRoutesState(routes);
    setSelectedRoute(null);
  };

  const selectRoute = (route: RouteOption | null) => {
    setSelectedRoute(route);
  };

  const clearRoutes = () => {
    setRoutesState([]);
    setSelectedRoute(null);
  };

  return (
    <RouteResultsContext.Provider
      value={{
        routes,
        selectedRoute,
        setRoutes,
        selectRoute,
        setSelectedRoute,
        clearRoutes,
      }}
    >
      {children}
    </RouteResultsContext.Provider>
  );
};

export const useRouteResultsContext = () => {
  const ctx = useContext(RouteResultsContext);
  if (!ctx) {
    throw new Error(
      "useRouteResultsContext must be used within RouteResultsProvider",
    );
  }
  return ctx;
};
