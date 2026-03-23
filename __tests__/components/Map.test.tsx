import { render } from "@testing-library/react-native";
import React from "react";
import Map from "../../presentation/components/Map";

import { useLocationContext } from "@/context/LocationContext";
import { useRouteResultsContext } from "@/context/RouteResultsContext";

jest.mock("@/context/LocationContext");
jest.mock("@/context/RouteResultsContext");

jest.mock("react-native-maps", () => {
  const { View } = jest.requireActual("react-native");

  return {
    __esModule: true,
    default: (props: any) => <View testID="map-view" {...props} />,
    Marker: (props: any) => (
      <View testID={`marker-${props.title}`} {...props} />
    ),
    Polyline: (props: any) => <View testID="route-polyline" {...props} />,
  };
});

describe("MapComponent", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders map with correct props", () => {
    (useLocationContext as jest.Mock).mockReturnValue({
      start: { latitude: 55.86, longitude: -4.25 },
      end: { latitude: 55.87, longitude: -4.23 },
    });

    (useRouteResultsContext as jest.Mock).mockReturnValue({
      selectedRoute: null,
    });

    const { getByTestId } = render(<Map />);

    expect(getByTestId("map-view")).toBeTruthy();
  });

  test("renders start and destination markers", () => {
    (useLocationContext as jest.Mock).mockReturnValue({
      start: { latitude: 55.86, longitude: -4.25 },
      end: { latitude: 55.87, longitude: -4.23 },
    });

    (useRouteResultsContext as jest.Mock).mockReturnValue({
      selectedRoute: null,
    });

    const { getByTestId } = render(<Map />);

    expect(getByTestId("marker-Start")).toBeTruthy();
    expect(getByTestId("marker-Destination")).toBeTruthy();
  });
});
