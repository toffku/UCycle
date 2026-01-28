import { NavigationContainer } from "@react-navigation/native";
import { fireEvent, render, waitFor } from "@testing-library/react-native";
import React from "react";
import { RouteContext } from "../context/RouteContext";
import LocationInput from "../presentation/components/LocationInput";

import { geocodeAddress } from "../infrastructure/geocoding/graphhopperGeocode";

jest.mock("../infrastructure/geocoding/graphhopperGeocode", () => ({
  geocodeAddress: jest.fn(),
}));

test("sets start and end locations when user inputs locations and presses Search Routes", async () => {
  const setStartMock = jest.fn();
  const setEndMock = jest.fn();

  (geocodeAddress as jest.Mock)
    .mockResolvedValueOnce({ latitude: 55.86, longitude: -4.25 }) // start
    .mockResolvedValueOnce({ latitude: 55.87, longitude: -4.23 }); // end

  const { getByPlaceholderText, getByText } = render(
    <NavigationContainer>
      <RouteContext.Provider
        value={{
          start: null,
          end: null,
          setStart: setStartMock,
          setEnd: setEndMock,
          routes: [],
          setRoutes: () => {},
          selectedRoute: null,
          selectRoute: jest.fn(),
          clearRoutes: jest.fn(),
        }}
      >
        <LocationInput />
      </RouteContext.Provider>
    </NavigationContainer>
  );

  fireEvent.changeText(
    getByPlaceholderText("Start location"),
    "Glasgow Central"
  );
  fireEvent.changeText(
    getByPlaceholderText("Destination"),
    "University of Glasgow"
  );

  fireEvent.press(getByText("Search Routes"));

  await waitFor(() => {
    expect(geocodeAddress).toHaveBeenCalledTimes(2);
    expect(setStartMock).toHaveBeenCalledWith({
      latitude: 55.86,
      longitude: -4.25,
    });
    expect(setEndMock).toHaveBeenCalledWith({
      latitude: 55.87,
      longitude: -4.23,
    });
  });
});
