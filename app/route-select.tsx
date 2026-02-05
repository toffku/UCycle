import { useRouteResultsContext } from "@/context/RouteResultsContext";
import { RouteOption } from "@/domain/types/Route";
import { saveRoute } from "@/infrastructure/storage/routeStorage";
import { router } from "expo-router";
import React from "react";
import { Alert, StatusBar, StyleSheet, Text, View } from "react-native";
import RouteSelectList from "../presentation/components/RouteSelectList";

const RouteSelectScreen = () => {
  const { routes, selectRoute } = useRouteResultsContext();

  const handleSelect = (route: RouteOption) => {
    selectRoute(route);
    router.back();
  };

  const handleSave = async (route: RouteOption) => {
    try {
      await saveRoute(route);
      Alert.alert("Saved", "Route saved successfully");
    } catch (e) {
      Alert.alert("Error", "Failed to save route");
      console.error(e);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>Select a Route</Text>

      <RouteSelectList
        routes={routes}
        onSelect={handleSelect}
        onSave={handleSave}
      />
    </View>
  );
};

export default RouteSelectScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#ffffff",
    marginTop: 60,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 12,
    textAlign: "center",
  },
});
