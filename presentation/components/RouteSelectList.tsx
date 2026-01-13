import React from "react";
import { FlatList, Pressable, StyleSheet, Text } from "react-native";
import { RouteOption } from "../../context/RouteContext";

type Props = {
  routes: RouteOption[];
  onSelect: (route: RouteOption) => void;
};

const RouteSelectList = ({ routes, onSelect }: Props) => {
  return (
    <FlatList
      data={routes}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item, index }) => (
        <Pressable style={styles.card} onPress={() => onSelect(item)}>
          <Text style={styles.routeTitle}>Route {index + 1}</Text>

          <Text style={styles.meta}>
            Distance: {(item.distance / 1000).toFixed(1)} km
          </Text>

          <Text style={styles.meta}>
            Elevation gain: {Math.round(item.elevationGain)} m
          </Text>

          <Text style={styles.score}>Score: {item.score.toFixed(2)}</Text>
        </Pressable>
      )}
      ListEmptyComponent={
        <Text style={styles.empty}>No routes available.</Text>
      }
    />
  );
};

export default RouteSelectList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 12,
  },
  list: {
    gap: 12,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#f2f2f2",
  },
  routeTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },
  meta: {
    fontSize: 14,
    color: "#444",
  },
  score: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: "500",
  },
  empty: {
    marginTop: 40,
    textAlign: "center",
    color: "#777",
  },
});
