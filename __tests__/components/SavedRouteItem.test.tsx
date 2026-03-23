import { fireEvent, render } from "@testing-library/react-native";
import { router } from "expo-router";
import React from "react";
import SavedRouteItem from "../../presentation/components/SavedRouteItem";

jest.mock("expo-router", () => ({
  router: { push: jest.fn() },
}));

jest.mock("@expo/vector-icons", () => {
  const { Text } = jest.requireActual("react-native");
  return {
    Ionicons: () => <Text>→</Text>,
  };
});

describe("SavedRouteItem", () => {
  const mockRoute = {
    id: "route-1",
    name: "Morning Ride",
    startLabel: "Glasgow",
    endLabel: "Paisley",
    duration: 600,
  } as any;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders route information", () => {
    const { getByText } = render(<SavedRouteItem route={mockRoute} />);

    expect(getByText("Morning Ride")).toBeTruthy();
    expect(getByText(/Glasgow/)).toBeTruthy();
    expect(getByText(/Paisley/)).toBeTruthy();
  });

  test("displays duration in minutes", () => {
    const { getByText } = render(<SavedRouteItem route={mockRoute} />);

    expect(getByText("10 min")).toBeTruthy();
  });

  test("navigates to saved route when pressed", () => {
    const { getByText } = render(<SavedRouteItem route={mockRoute} />);

    fireEvent.press(getByText("Morning Ride"));

    expect(router.push).toHaveBeenCalledWith({
      pathname: "/viewRoute-modal",
      params: { routeId: "route-1" },
    });
  });
});
