import LocationInput from "@/presentation/components/LocationInput";
import Map from "@/presentation/components/Map";
import React from "react";

type Props = {};

const MapScreen = (props: Props) => {
  return (
    <>
      <Map />
      <LocationInput />
    </>
  );
};

export default MapScreen;
