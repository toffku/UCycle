import { fireEvent, render, waitFor } from "@testing-library/react-native";
import React from "react";
import { Alert } from "react-native";
import LocationInput from "../../presentation/components/LocationInput";

import { useLocationContext } from "@/context/LocationContext";
import { useRoutePreferences } from "@/context/RoutePreferencesContext";
import { useRouteResultsContext } from "@/context/RouteResultsContext";

import { scoreRoutes } from "@/domain/scoring/scoreRoute";
import { fetchMultipleRoutes } from "@/infrastructure/geocoding/graphhopperGeocode";

import { router } from "expo-router";

jest.mock("@/context/LocationContext");
jest.mock("@/context/RouteResultsContext");
jest.mock("@/context/RoutePreferencesContext");

jest.mock("@/infrastructure/geocoding/graphhopperGeocode");
jest.mock("@/domain/scoring/scoreRoute");

jest.mock("expo-router", () => ({
  router: { push: jest.fn() },
}));

describe("LocationInput", () => {
  const mockSetRoutes = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("shows alert when start or end is missing", async () => {
    jest.spyOn(Alert, "alert");

    (useLocationContext as jest.Mock).mockReturnValue({
      start: null,
      end: null,
      startLabel: "",
      endLabel: "",
    });

    (useRouteResultsContext as jest.Mock).mockReturnValue({
      setRoutes: mockSetRoutes,
    });

    (useRoutePreferences as jest.Mock).mockReturnValue({
      preferences: {},
    });

    const { getByText } = render(<LocationInput />);

    fireEvent.press(getByText("Search Routes"));

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith(
        "Missing input",
        "Please enter both locations.",
      );
    });
  });

  test("fetches and scores routes when search pressed", async () => {
    const mockRoutes = [{ id: "1", path: [] }];
    const mockScoredRoutes = [{ id: "1", path: [], score: 0.8 }];

    (useLocationContext as jest.Mock).mockReturnValue({
      start: { latitude: 55.86, longitude: -4.25 },
      end: { latitude: 55.87, longitude: -4.23 },
      startLabel: "A",
      endLabel: "B",
    });

    (useRouteResultsContext as jest.Mock).mockReturnValue({
      setRoutes: mockSetRoutes,
    });

    (useRoutePreferences as jest.Mock).mockReturnValue({
      preferences: {},
    });

    (fetchMultipleRoutes as jest.Mock).mockResolvedValue(mockRoutes);
    (scoreRoutes as jest.Mock).mockReturnValue(mockScoredRoutes);

    const { getByText } = render(<LocationInput />);

    fireEvent.press(getByText("Search Routes"));

    await waitFor(() => {
      expect(fetchMultipleRoutes).toHaveBeenCalled();
      expect(scoreRoutes).toHaveBeenCalledWith(mockRoutes, {});
      expect(mockSetRoutes).toHaveBeenCalledWith(mockScoredRoutes);
    });
  });

  test("navigates to route-select after successful search", async () => {
    const mockRoutes = [{ id: "1", path: [] }];
    const mockScoredRoutes = [{ id: "1", score: 1 }];

    (useLocationContext as jest.Mock).mockReturnValue({
      start: { latitude: 55.86, longitude: -4.25 },
      end: { latitude: 55.87, longitude: -4.23 },
      startLabel: "A",
      endLabel: "B",
    });

    (useRouteResultsContext as jest.Mock).mockReturnValue({
      setRoutes: mockSetRoutes,
    });

    (useRoutePreferences as jest.Mock).mockReturnValue({
      preferences: {},
    });

    (fetchMultipleRoutes as jest.Mock).mockResolvedValue(mockRoutes);
    (scoreRoutes as jest.Mock).mockReturnValue(mockScoredRoutes);

    const { getByText } = render(<LocationInput />);

    fireEvent.press(getByText("Search Routes"));

    await waitFor(() => {
      expect(router.push).toHaveBeenCalledWith("../route-select");
    });
  });

  test("shows loading state while fetching routes", async () => {
    (useLocationContext as jest.Mock).mockReturnValue({
      start: { latitude: 55.86, longitude: -4.25 },
      end: { latitude: 55.87, longitude: -4.23 },
      startLabel: "A",
      endLabel: "B",
    });

    (useRouteResultsContext as jest.Mock).mockReturnValue({
      setRoutes: mockSetRoutes,
    });

    (useRoutePreferences as jest.Mock).mockReturnValue({
      preferences: {},
    });

    (fetchMultipleRoutes as jest.Mock).mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve([]), 50)),
    );

    const { getByText } = render(<LocationInput />);

    fireEvent.press(getByText("Search Routes"));

    expect(getByText("Searching...")).toBeTruthy();
  });
});
