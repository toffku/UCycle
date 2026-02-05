// app/_layout.tsx
import { LocationProvider } from "@/context/LocationContext";
import { RouteResultsProvider } from "@/context/RouteResultsContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <RouteResultsProvider>
      <LocationProvider>
        <Stack screenOptions={{ headerShown: false }}>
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
      </LocationProvider>
    </RouteResultsProvider>
  );
}
