import { fireEvent, render } from "@testing-library/react-native";
import React from "react";
import SuggestionList from "../../presentation/components/SuggestionList";

jest.mock("../../presentation/components/SuggestionListItem", () => {
  const { Text, Pressable } = jest.requireActual("react-native");

  return {
    __esModule: true,
    default: ({ item, onSelect }: any) => (
      <Pressable
        testID={`suggestion-${item.id}`}
        onPress={() => onSelect(item)}
      >
        <Text>{item.name}</Text>
      </Pressable>
    ),
  };
});

describe("SuggestionList", () => {
  const results = [
    {
      id: "1",
      name: "Glasgow",
      latitude: 55.86,
      longitude: -4.25,
    },
    {
      id: "2",
      name: "Edinburgh",
      latitude: 55.95,
      longitude: -3.19,
    },
  ] as any;

  test("renders all suggestions", () => {
    const { getByTestId } = render(
      <SuggestionList results={results} onSelect={jest.fn()} />,
    );

    expect(getByTestId("suggestion-1")).toBeTruthy();
    expect(getByTestId("suggestion-2")).toBeTruthy();
  });

  test("calls onSelect when an item is pressed", () => {
    const onSelect = jest.fn();

    const { getByTestId } = render(
      <SuggestionList results={results} onSelect={onSelect} />,
    );

    fireEvent.press(getByTestId("suggestion-1"));

    expect(onSelect).toHaveBeenCalledWith(results[0]);
  });

  test("renders no items when results list is empty", () => {
    const { queryAllByTestId } = render(
      <SuggestionList results={[]} onSelect={jest.fn()} />,
    );

    expect(queryAllByTestId(/suggestion-/)).toHaveLength(0);
  });
});
