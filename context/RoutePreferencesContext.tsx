import { RoutePreferences } from "@/domain/types/RoutePreferences";
import React, { createContext, useContext, useState } from "react";

type RoutePreferencesContextType = {
  preferences: RoutePreferences;
  setPreferences: (prefs: RoutePreferences) => void;
};

const RoutePreferencesContext =
  createContext<RoutePreferencesContextType | null>(null);

export const RoutePreferencesProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [preferences, setPreferences] = useState<RoutePreferences>({
    elevation: false,
    speed: false,
    lanes: false,
    surface: false,
    time: false,
    distance: false,
  });

  return (
    <RoutePreferencesContext.Provider value={{ preferences, setPreferences }}>
      {children}
    </RoutePreferencesContext.Provider>
  );
};

export const useRoutePreferences = () => {
  const ctx = useContext(RoutePreferencesContext);
  if (!ctx) {
    throw new Error(
      "useRoutePreferences must be used within RoutePreferencesProvider",
    );
  }
  return ctx;
};
