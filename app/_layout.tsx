import { LocationProvider } from "@/context/LocationContext";
import { RoutePreferencesProvider } from "@/context/RoutePreferencesContext";
import { RouteResultsProvider } from "@/context/RouteResultsContext";
import { SaveRoutesProvider } from "@/context/SaveRoutesContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <RoutePreferencesProvider>
      <RouteResultsProvider>
        <LocationProvider>
          <SaveRoutesProvider>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="welcome" />
              <Stack.Screen name="preference-select" />
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="route-select" />
              <Stack.Screen name="search-location" />
              <Stack.Screen
                name="save-modal"
                options={{
                  presentation: "modal",
                }}
              />
            </Stack>
          </SaveRoutesProvider>
        </LocationProvider>
      </RouteResultsProvider>
    </RoutePreferencesProvider>
  );
}
