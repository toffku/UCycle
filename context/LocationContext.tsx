import { Location } from "@/domain/types/Location";
import { LatLng } from "@/domain/types/Route";
import React, { createContext, useContext, useState } from "react";

type LocationContextType = {
  start: LatLng | null;
  end: LatLng | null;
  startLabel: string;
  endLabel: string;

  setStart: (v: LatLng) => void;
  setEnd: (v: LatLng) => void;
  setStartLabel: (v: string) => void;
  setEndLabel: (v: string) => void;

  setStartFromLocation: (loc: Location) => void;
  setEndFromLocation: (loc: Location) => void;
};

const LocationContext = createContext<LocationContextType | null>(null);

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [start, setStart] = useState<LatLng | null>(null);
  const [end, setEnd] = useState<LatLng | null>(null);
  const [startLabel, setStartLabel] = useState("");
  const [endLabel, setEndLabel] = useState("");

  const setStartFromLocation = (loc: Location) => {
    setStart({ latitude: loc.latitude, longitude: loc.longitude });
    setStartLabel(loc.name);
  };

  const setEndFromLocation = (loc: Location) => {
    setEnd({ latitude: loc.latitude, longitude: loc.longitude });
    setEndLabel(loc.name);
  };

  return (
    <LocationContext.Provider
      value={{
        start,
        end,
        startLabel,
        endLabel,
        setStart,
        setEnd,
        setStartLabel,
        setEndLabel,
        setStartFromLocation,
        setEndFromLocation,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocationContext = () => {
  const ctx = useContext(LocationContext);
  if (!ctx) {
    throw new Error("useLocationContext must be used within LocationProvider");
  }
  return ctx;
};
