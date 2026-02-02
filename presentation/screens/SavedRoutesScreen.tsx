import React from "react";
import { StyleSheet, Text, View } from "react-native";
import SavedRoutesList from "../components/SavedRoutesList";

type Props = {};

const savedRoutes = [
  {
    id: "1",
    name: "Morning Jog",
    distance: "5 km",
    start: "Park Entrance",
    end: "Lake Side",
    time: 30,
  },
  {
    id: "2",
    name: "Evening Walk",
    distance: "3 km",
    start: "Downtown",
    end: "City Park",
    time: 20,
  },
  {
    id: "3",
    name: "City Tour",
    distance: "10 km",
    start: "Museum",
    end: "Historic District",
    time: 60,
  },
];

const RoutesScreen = (props: Props) => {
  return (
    <View style={styles.container}>
      <View style={{ marginTop: 50, alignItems: "center", marginBottom: 20 }}>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>Saved Routes</Text>
      </View>
      <SavedRoutesList routes={savedRoutes} />
    </View>
  );
};

export default RoutesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 16,
  },
});
