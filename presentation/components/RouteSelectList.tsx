import { useLocationContext } from "@/context/LocationContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { RouteOption } from "../../domain/types/Route";

type Props = {
  routes: RouteOption[];
  onSelect: (route: RouteOption) => void;
};

const convertScoreToPercentage = (rawScore: number): number =>
  Math.round(rawScore * 85 + 15);

const checkScoreStyle = (percentage: number) => {
  if (percentage >= 80) return styles.scoreHigh;
  if (percentage >= 60) return styles.scoreMedium;
  return styles.scoreLow;
};

const RouteSelectList = ({ routes, onSelect }: Props) => {
  const { startLabel, endLabel } = useLocationContext();

  return (
    <FlatList
      data={routes}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => {
        const percentageScore = convertScoreToPercentage(item.score);

        return (
          <Pressable style={styles.card} onPress={() => onSelect(item)}>
            <View style={{ width: "60%" }}>
              <Text style={styles.routeTitle}>
                {startLabel} {"  "}
                <Ionicons name="arrow-forward" size={15} />
                {"  "}
                {endLabel}
              </Text>

              <View style={styles.routeDetails}>
                <Text style={styles.routeDetailsTime}>
                  {Math.round(item.duration / 60)} min
                </Text>
                <Text style={styles.routeDetailsText}>
                  {(item.distance / 1000).toFixed(1)} km
                </Text>

                <View style={{ flexDirection: "row" }}>
                  <Ionicons
                    name="caret-up-sharp"
                    size={14}
                    style={{ paddingTop: 4, paddingRight: 3 }}
                  />
                  <Text style={styles.routeDetailsText}>
                    {Math.round(item.elevationGain)} m
                  </Text>
                </View>
              </View>
            </View>

            <View>
              <Text style={checkScoreStyle(percentageScore)}>
                {percentageScore}% Match
              </Text>
            </View>
          </Pressable>
        );
      }}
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
  routeDetailsText: {
    fontSize: 14,
    color: "#444",
    paddingRight: 10,
  },
  routeDetailsTime: {
    fontSize: 14,
    color: "#1e90ff",
    fontWeight: "bold",
    paddingRight: 10,
  },
  scoreHigh: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: "800",
    color: "#1abf22",
  },
  scoreMedium: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: "800",
    color: "#ffcc00",
  },
  scoreLow: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: "800",
    color: "#f44336",
  },
  empty: {
    marginTop: 40,
    textAlign: "center",
    color: "#777",
  },
  duration: {
    padding: 10,
    fontWeight: "bold",
  },
  routeDetails: {
    flexDirection: "row",
  },
});
