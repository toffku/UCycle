import { render } from "@testing-library/react-native";
import React from "react";
import RouteInfoItem from "../../presentation/components/RouteInfoItem";

describe("RouteInfoItem", () => {
  test("renders label and value", () => {
    const { getByText } = render(
      <RouteInfoItem label="Distance" value="5 km" />,
    );

    expect(getByText("Distance")).toBeTruthy();
    expect(getByText("5 km")).toBeTruthy();
  });

  test("renders different values correctly", () => {
    const { getByText } = render(<RouteInfoItem label="Time" value="20 min" />);

    expect(getByText("Time")).toBeTruthy();
    expect(getByText("20 min")).toBeTruthy();
  });
});
