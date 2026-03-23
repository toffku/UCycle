import { render } from "@testing-library/react-native";
import React from "react";
import SavedRoutesList from "../../presentation/components/SavedRoutesList";

jest.mock("../../presentation/components/SavedRouteItem", () => {
  const { Text } = jest.requireActual("react-native");

  return {
    __esModule: true,
    default: ({ route }: any) => (
      <Text testID={`saved-route-${route.id}`}>{route.name}</Text>
    ),
  };
});

describe("SavedRoutesList", () => {
  const routes = [
    {
      id: "1",
      name: "Route One",
      duration: 600,
      startLabel: "A",
      endLabel: "B",
    },
    {
      id: "2",
      name: "Route Two",
      duration: 900,
      startLabel: "C",
      endLabel: "D",
    },
  ] as any;

  test("renders all saved routes", () => {
    const { getByTestId } = render(<SavedRoutesList routes={routes} />);

    expect(getByTestId("saved-route-1")).toBeTruthy();
    expect(getByTestId("saved-route-2")).toBeTruthy();
  });

  test("renders correct number of routes", () => {
    const { getAllByTestId } = render(<SavedRoutesList routes={routes} />);

    expect(getAllByTestId(/saved-route-/)).toHaveLength(2);
  });

  test("renders nothing when routes list is empty", () => {
    const { queryAllByTestId } = render(<SavedRoutesList routes={[]} />);

    expect(queryAllByTestId(/saved-route-/)).toHaveLength(0);
  });
});
