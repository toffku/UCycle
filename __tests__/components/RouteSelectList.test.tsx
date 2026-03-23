import { render } from "@testing-library/react-native";
import React from "react";
import RouteSelectList from "../../presentation/components/RouteSelectList";

import { useLocationContext } from "@/context/LocationContext";

jest.mock("@/context/LocationContext");

jest.mock("../../presentation/components/RouteSelectListItem", () => {
  const { Text } = jest.requireActual("react-native");

  return {
    __esModule: true,
    default: ({ item, percentageScore }: any) => (
      <Text testID={`route-item-${item.id}-${percentageScore}`}>
        {item.id}-{percentageScore}
      </Text>
    ),
  };
});

describe("RouteSelectList", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (useLocationContext as jest.Mock).mockReturnValue({
      startLabel: "Start",
      endLabel: "End",
    });
  });

  test("renders routes in the list", () => {
    const routes = [
      { id: "r1", score: 0.5 },
      { id: "r2", score: 0.8 },
    ] as any;

    const { getByTestId } = render(
      <RouteSelectList routes={routes} onSelect={jest.fn()} />,
    );

    // 0.5 * 85 + 15 = 57.5 -> 58
    // 0.8 * 85 + 15 = 83
    expect(getByTestId("route-item-r1-58")).toBeTruthy();
    expect(getByTestId("route-item-r2-83")).toBeTruthy();
  });

  test("shows empty message when no routes exist", () => {
    const { getByText } = render(
      <RouteSelectList routes={[]} onSelect={jest.fn()} />,
    );

    expect(getByText("No routes available.")).toBeTruthy();
  });

  test("converts score to percentage correctly", () => {
    const routes = [
      { id: "r1", score: 0.5 }, // 0.5 * 85 + 15 = 57.5 -> 58
    ] as any;

    const { getByText } = render(
      <RouteSelectList routes={routes} onSelect={jest.fn()} />,
    );

    expect(getByText("r1-58")).toBeTruthy();
  });
});
