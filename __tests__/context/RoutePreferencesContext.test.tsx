import {
  RoutePreferencesProvider,
  useRoutePreferences,
} from "@/context/RoutePreferencesContext";
import { fireEvent, render } from "@testing-library/react-native";
import { Pressable, Text, View } from "react-native";

const TestComponent = () => {
  const { preferences, setPreferences } = useRoutePreferences();

  return (
    <View>
      <Text testID="prefs">{JSON.stringify(preferences)}</Text>
      <Pressable
        onPress={() =>
          setPreferences({
            elevation: true,
            speed: true,
            lanes: false,
            surface: false,
            time: false,
            distance: false,
          })
        }
      >
        <Text>Update Preferences</Text>
      </Pressable>
    </View>
  );
};

describe("RoutePreferencesContext", () => {
  it("provides default preferences and allows updates", () => {
    const { getByTestId, getByText } = render(
      <RoutePreferencesProvider>
        <TestComponent />
      </RoutePreferencesProvider>,
    );

    expect(getByTestId("prefs").props.children).toBe(
      JSON.stringify({
        elevation: false,
        speed: false,
        lanes: false,
        surface: false,
        time: false,
        distance: false,
      }),
    );

    fireEvent.press(getByText("Update Preferences"));

    expect(getByTestId("prefs").props.children).toBe(
      JSON.stringify({
        elevation: true,
        speed: true,
        lanes: false,
        surface: false,
        time: false,
        distance: false,
      }),
    );
  });
});
