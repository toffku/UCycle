import { LocationProvider } from "@/context/LocationContext";
import { RoutePreferencesProvider } from "@/context/RoutePreferencesContext";
import { RouteResultsProvider } from "@/context/RouteResultsContext";
import { SaveRoutesProvider } from "@/context/SaveRoutesContext";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

export default function RootLayout() {
  const [loaded, error] = useFonts({
    "Google-Sans-Regular": require("../assets/fonts/GoogleSans-Regular.ttf"),
    "Google-Sans-Bold": require("../assets/fonts/GoogleSans-Bold.ttf"),
    "Google-Sans-SemiBold": require("../assets/fonts/GoogleSans-SemiBold.ttf"),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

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
