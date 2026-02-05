import Ionicons from "@expo/vector-icons/Ionicons";
import { Link } from "expo-router";
import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { RouteOption } from "../../domain/types/Route";

type Props = {
  routes: RouteOption[];
  onSelect: (route: RouteOption) => void;
  onSave: (route: RouteOption) => void;
};

const RouteSelectList = ({ routes, onSelect, onSave }: Props) => {
  return (
    <FlatList
      data={routes}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item, index }) => (
        <Pressable style={styles.card} onPress={() => onSelect(item)}>
          <View>
            <Text style={styles.routeTitle}>Route {index + 1}</Text>

            <Text style={styles.meta}>
              Distance: {(item.distance / 1000).toFixed(1)} km
            </Text>

            <Text style={styles.meta}>
              Elevation gain: {Math.round(item.elevationGain)} m
            </Text>

            <Text style={styles.score}>Score: {item.score.toFixed(2)}</Text>
          </View>
          <Pressable onPress={() => onSave(item)} style={styles.saveButton}>
            <Link href="../save-modal">
              <Ionicons name="bookmark-outline" size={32} color="#aaa" />
            </Link>
          </Pressable>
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
  saveButton: {
    padding: 10,
    backgroundColor: "transparent",
  },
});
