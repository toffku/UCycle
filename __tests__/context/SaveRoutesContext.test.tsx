import {
  SaveRoutesProvider,
  useSaveRoutesContext,
} from "@/context/SaveRoutesContext";
import {
  deleteRoute,
  getSavedRoutes,
  saveRoute as persistRoute,
} from "@/services/routeStorage";
import { SavedRoute } from "@/types/Route";
import { fireEvent, render, waitFor } from "@testing-library/react-native";
import { Text, View } from "react-native";

jest.mock("@/services/routeStorage", () => ({
  deleteRoute: jest.fn(),
  getSavedRoutes: jest.fn(),
  saveRoute: jest.fn(),
}));

const testRoute: SavedRoute = {
  id: "1",
  name: "Test Route",
  distance: 1000,
  duration: 600,
  elevationGain: 50,
  maxSpeed: 20,
  surfaceType: "asphalt",
  laneType: "cycleway",
  profile: "",
  path: [],
  startLabel: "",
  endLabel: "",
  score: 0,
  savedAt: 0,
};

const TestComponent = () => {
  const {
    routes,
    loading,
    selectedRoute,
    selectRoute,
    saveRoute,
    reload,
    remove,
  } = useSaveRoutesContext();

  return (
    <View>
      <Text testID="loading">{loading ? "true" : "false"}</Text>
      <Text testID="routes">{JSON.stringify(routes)}</Text>
      <Text testID="selected">
        {selectedRoute ? selectedRoute.name : "null"}
      </Text>

      <Text
        onPress={() =>
          saveRoute({
            id: "1",
            name: "Test Route",
            distance: 1000,
            duration: 600,
            elevationGain: 50,
            maxSpeed: 20,
            surfaceType: "asphalt",
            laneType: "cycleway",
            profile: "",
            path: [],
            startLabel: "",
            endLabel: "",
            score: 0,
            savedAt: 0,
          })
        }
        testID="saveRouteBtn"
      >
        Save Route
      </Text>
      <Text onPress={() => reload()} testID="reloadBtn">
        Reload Routes
      </Text>
      <Text onPress={() => selectRoute(routes[0])} testID="selectRouteBtn">
        Select First Route
      </Text>
      <Text onPress={() => remove("1")} testID="removeRouteBtn">
        Remove First Route
      </Text>
    </View>
  );
};

describe("SaveRoutesContext", () => {
  it("provides default state and allows saving, selecting, and removing routes", async () => {
    const inMemoryRoutes: SavedRoute[] = [];

    (getSavedRoutes as jest.Mock).mockImplementation(async () => [
      ...inMemoryRoutes,
    ]);
    (persistRoute as jest.Mock).mockImplementation(
      async (route: SavedRoute) => {
        const updatedRoute = { ...route, savedAt: 123456 };
        const existingIndex = inMemoryRoutes.findIndex(
          (r) => r.id === route.id,
        );

        if (existingIndex === -1) {
          inMemoryRoutes.push(updatedRoute);
        } else {
          inMemoryRoutes[existingIndex] = updatedRoute;
        }
      },
    );
    (deleteRoute as jest.Mock).mockImplementation(async (id: string) => {
      const idx = inMemoryRoutes.findIndex((r) => r.id === id);
      if (idx !== -1) {
        inMemoryRoutes.splice(idx, 1);
      }
    });

    const { getByTestId } = render(
      <SaveRoutesProvider>
        <TestComponent />
      </SaveRoutesProvider>,
    );

    expect(getByTestId("loading").props.children).toBe("true");

    await waitFor(() => {
      expect(getByTestId("loading").props.children).toBe("false");
    });

    expect(getByTestId("routes").props.children).toBe("[]");
    expect(getByTestId("selected").props.children).toBe("null");

    fireEvent.press(getByTestId("saveRouteBtn"));

    await waitFor(() => {
      const routes = JSON.parse(getByTestId("routes").props.children);
      expect(routes).toHaveLength(1);
      expect(routes[0]).toMatchObject({
        ...testRoute,
        savedAt: 123456,
      });
    });
    expect(persistRoute).toHaveBeenCalledWith(testRoute);

    fireEvent.press(getByTestId("selectRouteBtn"));
    expect(getByTestId("selected").props.children).toBe("Test Route");

    fireEvent.press(getByTestId("removeRouteBtn"));

    await waitFor(() => {
      expect(getByTestId("routes").props.children).toBe("[]");
    });
    expect(deleteRoute).toHaveBeenCalledWith("1");

    fireEvent.press(getByTestId("reloadBtn"));

    await waitFor(() => {
      expect(getSavedRoutes).toHaveBeenCalled();
    });
  });
});
