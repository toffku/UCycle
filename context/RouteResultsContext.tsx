import { useRoutePreferences } from "@/context/RoutePreferencesContext";
import { scoreRoutes } from "@/domain/scoring/scoreRoute";
import { RouteOption } from "@/domain/types/Route";
import React, { createContext, useContext, useEffect, useState } from "react";

type RouteResultsContextType = {
  routes: RouteOption[]; // scored + ordered
  rawRoutes: RouteOption[]; // unmodified GraphHopper output
  selectedRoute: RouteOption | null;

  setRoutes: (routes: RouteOption[]) => void;
  selectRoute: (route: RouteOption | null) => void;
  clearRoutes: () => void;
};

const RouteResultsContext = createContext<RouteResultsContextType | null>(null);

export const RouteResultsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { preferences } = useRoutePreferences();

  const [rawRoutes, setRawRoutes] = useState<RouteOption[]>([]);
  const [routes, setRoutes] = useState<RouteOption[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<RouteOption | null>(null);

  /**
   * Called once after GraphHopper returns routes
   */
  const setRoutesFromApi = (routes: RouteOption[]) => {
    setRawRoutes(routes);
    setSelectedRoute(null);
  };

  /**
   * Re-score & reorder whenever:
   * - routes change
   * - preferences change
   */
  useEffect(() => {
    if (!rawRoutes.length) {
      setRoutes([]);
      return;
    }

    const scored = scoreRoutes(rawRoutes, preferences);
    setRoutes(scored);
  }, [rawRoutes, preferences]);

  const selectRoute = (route: RouteOption | null) => {
    setSelectedRoute(route);
  };

  const clearRoutes = () => {
    setRawRoutes([]);
    setRoutes([]);
    setSelectedRoute(null);
  };

  return (
    <RouteResultsContext.Provider
      value={{
        routes,
        rawRoutes,
        selectedRoute,
        setRoutes: setRoutesFromApi,
        selectRoute,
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
