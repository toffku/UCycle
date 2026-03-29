import { RoutePreferencesProvider } from "@/context/RoutePreferencesContext";
import {
  RouteResultsProvider,
  useRouteResultsContext,
} from "@/context/RouteResultsContext";
import { fireEvent, render } from "@testing-library/react-native";
import { Text, View } from "react-native";

const TestComponent = () => {
  const { selectRoute, selectedRoute, routes, setRoutes, clearRoutes } =
    useRouteResultsContext();

  return (
    <View>
      <Text testID="start">
        {selectedRoute ? selectedRoute.startLabel : "null"}
      </Text>
      <Text testID="end">
        {selectedRoute ? selectedRoute.endLabel : "null"}
      </Text>
      <Text testID="routes">{JSON.stringify(routes)}</Text>

      <Text
        onPress={() =>
          setRoutes([
            {
              id: "1",
              startLabel: "A",
              endLabel: "B",
              distance: 1000,
              duration: 600,
              elevationGain: 50,
              maxSpeed: 20,
              surfaceType: "asphalt",
              laneType: "cycleway",
              profile: "",
              path: [],
              score: 0,
            },
          ])
        }
        testID="setRoutesBtn"
      >
        Set Routes
      </Text>
      <Text onPress={() => selectRoute(routes[0])} testID="selectRouteBtn">
        {" "}
        Select Route
      </Text>
      <Text onPress={() => clearRoutes()} testID="clearRoutesBtn">
        Clear Routes
      </Text>
    </View>
  );
};

describe("RouteResultsContext", () => {
  it("provides default state and allows updates", () => {
    const { getByTestId } = render(
      <RoutePreferencesProvider>
        <RouteResultsProvider>
          <TestComponent />
        </RouteResultsProvider>
      </RoutePreferencesProvider>,
    );

    expect(getByTestId("start").props.children).toBe("null");
    expect(getByTestId("end").props.children).toBe("null");
    expect(getByTestId("routes").props.children).toBe("[]");

    fireEvent.press(getByTestId("setRoutesBtn"));

    const parsedRoutes = JSON.parse(getByTestId("routes").props.children);
    expect(parsedRoutes).toHaveLength(1);
    expect(parsedRoutes[0]).toMatchObject({
      id: "1",
      startLabel: "A",
      endLabel: "B",
      distance: 1000,
      duration: 600,
      elevationGain: 50,
      maxSpeed: 20,
      surfaceType: "asphalt",
      laneType: "cycleway",
      profile: "",
      path: [],
    });
    expect(parsedRoutes[0].score).toEqual(expect.any(Number));
  });
});
