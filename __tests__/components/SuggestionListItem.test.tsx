import { fireEvent, render } from "@testing-library/react-native";
import React from "react";
import SuggestionListItem from "../../presentation/components/SuggestionListItem";
import { formatAddress } from "../../presentation/utils";

jest.mock("../../presentation/utils", () => ({
  formatAddress: jest.fn(),
}));

describe("SuggestionListItem", () => {
  const mockItem = {
    id: "1",
    name: "Glasgow Central",
    latitude: 55.86,
    longitude: -4.25,
  } as any;

  beforeEach(() => {
    jest.clearAllMocks();
    (formatAddress as jest.Mock).mockReturnValue("Glasgow, UK");
  });

  test("renders location name", () => {
    const { getByText } = render(
      <SuggestionListItem item={mockItem} onSelect={jest.fn()} />,
    );

    expect(getByText("Glasgow Central")).toBeTruthy();
  });

  test("renders formatted address", () => {
    const { getByText } = render(
      <SuggestionListItem item={mockItem} onSelect={jest.fn()} />,
    );

    expect(getByText("Glasgow, UK")).toBeTruthy();
  });

  test("calls onSelect when pressed", () => {
    const onSelect = jest.fn();

    const { getByText } = render(
      <SuggestionListItem item={mockItem} onSelect={onSelect} />,
    );

    fireEvent.press(getByText("Glasgow Central"));

    expect(onSelect).toHaveBeenCalledWith(mockItem);
  });
});
