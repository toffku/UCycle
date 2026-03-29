import {
  LocationProvider,
  useLocationContext,
} from "@/context/LocationContext";
import { fireEvent, render } from "@testing-library/react-native";
import React from "react";
import { Pressable, Text, View } from "react-native";

const TestComponent = () => {
  const {
    start,
    end,
    startLabel,
    endLabel,
    setStart,
    setEnd,
    setStartLabel,
    setEndLabel,
    setStartFromLocation,
    setEndFromLocation,
  } = useLocationContext();

  return (
    <View>
      <Text testID="start">
        {start ? `${start.latitude},${start.longitude}` : "null"}
      </Text>
      <Text testID="end">
        {end ? `${end.latitude},${end.longitude}` : "null"}
      </Text>
      <Text testID="startLabel">{startLabel}</Text>
      <Text testID="endLabel">{endLabel}</Text>

      <Pressable
        onPress={() => setStart({ latitude: 51.5074, longitude: -0.1278 })}
        testID="setStartBtn"
      >
        <Text>Set Start</Text>
      </Pressable>
      <Pressable
        onPress={() => setEnd({ latitude: 51.5174, longitude: -0.1378 })}
        testID="setEndBtn"
      >
        <Text>Set End</Text>
      </Pressable>
      <Pressable
        onPress={() => setStartLabel("London")}
        testID="setStartLabelBtn"
      >
        <Text>Set Start Label</Text>
      </Pressable>
      <Pressable onPress={() => setEndLabel("Paris")} testID="setEndLabelBtn">
        <Text>Set End Label</Text>
      </Pressable>
      <Pressable
        onPress={() =>
          setStartFromLocation({
            latitude: 52.52,
            longitude: 13.405,
            name: "Berlin",
            id: "",
          })
        }
        testID="setStartFromLocationBtn"
      >
        <Text>Set Start From Location</Text>
      </Pressable>
      <Pressable
        onPress={() =>
          setEndFromLocation({
            latitude: 48.8566,
            longitude: 2.3522,
            name: "Paris",
            id: "",
          })
        }
        testID="setEndFromLocationBtn"
      >
        <Text>Set End From Location</Text>
      </Pressable>
    </View>
  );
};

describe("LocationContext", () => {
  test("initial state is null and empty", () => {
    const { getByTestId } = render(
      <LocationProvider>
        <TestComponent />
      </LocationProvider>,
    );

    expect(getByTestId("start").props.children).toBe("null");
    expect(getByTestId("end").props.children).toBe("null");
    expect(getByTestId("startLabel").props.children).toBe("");
    expect(getByTestId("endLabel").props.children).toBe("");
  });

  test("setters update the state correctly", () => {
    const { getByTestId } = render(
      <LocationProvider>
        <TestComponent />
      </LocationProvider>,
    );
    fireEvent.press(getByTestId("setStartBtn"));
    fireEvent.press(getByTestId("setEndBtn"));
    fireEvent.press(getByTestId("setStartLabelBtn"));
    fireEvent.press(getByTestId("setEndLabelBtn"));

    expect(getByTestId("start").props.children).toBe("51.5074,-0.1278");
    expect(getByTestId("end").props.children).toBe("51.5174,-0.1378");
    expect(getByTestId("startLabel").props.children).toBe("London");
    expect(getByTestId("endLabel").props.children).toBe("Paris");
  });

  test("setFromLocation setters update state correctly", () => {
    const { getByTestId } = render(
      <LocationProvider>
        <TestComponent />
      </LocationProvider>,
    );
    fireEvent.press(getByTestId("setStartFromLocationBtn"));
    fireEvent.press(getByTestId("setEndFromLocationBtn"));

    expect(getByTestId("start").props.children).toBe("52.52,13.405");
    expect(getByTestId("end").props.children).toBe("48.8566,2.3522");
    expect(getByTestId("startLabel").props.children).toBe("Berlin");
    expect(getByTestId("endLabel").props.children).toBe("Paris");
  });
});
