import { RouteOption } from "@/context";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { getSavedRoutes } from "../../infrastructure/storage/routeStorage";
import SavedRoutesList from "../../presentation/components/SavedRoutesList";

const SavedRoutesScreen = () => {
  const [routes, setRoutes] = useState<RouteOption[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRoutes = async () => {
      try {
        const savedRoutes = await getSavedRoutes();
        setRoutes(savedRoutes);
      } catch (error) {
        console.error("Failed to load saved routes", error);
      } finally {
        setLoading(false);
      }
    };

    loadRoutes();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading saved routes...</Text>
      </View>
    );
  }

  if (routes.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>No saved routes yet</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Saved Routes</Text>
      </View>

      <SavedRoutesList routes={routes} />
    </View>
  );
};

export default SavedRoutesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 16,
  },
  header: {
    marginTop: 50,
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#777",
  },
});
