import { useLocationContext } from "@/context/LocationContext";
import React from "react";
import { FlatList, StyleSheet, Text } from "react-native";
import { RouteOption } from "../types/Route";
import RouteSelectListItem from "./RouteSelectListItem";

type Props = {
  routes: RouteOption[];
  onSelect: (route: RouteOption) => void;
};

const convertScoreToPercentage = (rawScore: number): number =>
  Math.round(rawScore * 85 + 15);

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
          <RouteSelectListItem
            routes={routes}
            onSelect={onSelect}
            item={item}
            startLabel={startLabel}
            endLabel={endLabel}
            percentageScore={percentageScore}
          />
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
    fontFamily: "Google-Sans-Regular",
    includeFontPadding: false,
  },
  duration: {
    padding: 10,
    fontWeight: "bold",
  },
  routeDetails: {
    flexDirection: "row",
  },
});
