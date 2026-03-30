import { RouteOption } from "@/types/Route";
import { formatElevation, formatTime } from "@/utils/format";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  routes: RouteOption[];
  onSelect: (route: RouteOption) => void;
  item: RouteOption;
  startLabel: string;
  endLabel: string;
  percentageScore: number;
};

const checkScoreStyle = (percentage: number) => {
  if (percentage >= 80) return styles.scoreHigh;
  if (percentage >= 60) return styles.scoreMedium;
  return styles.scoreLow;
};

const RouteSelectListItem = ({
  routes,
  onSelect,
  item,
  startLabel,
  endLabel,
  percentageScore,
}: Props) => {
  return (
    <Pressable style={styles.card} onPress={() => onSelect(item)}>
      <View style={{ width: "50%" }}>
        <Text style={styles.routeTitle}>
          {startLabel} {"  "}
          <Ionicons name="arrow-forward" size={15} />
          {"  "}
          {endLabel}
        </Text>

        <View style={styles.routeDetails}>
          <Text style={styles.routeDetailsTime}>
            {formatTime(item.duration / 60)}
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
              {formatElevation(item.elevationGain)}
            </Text>
          </View>
        </View>
      </View>

      <View style={{ width: "30%" }}>
        <Text style={checkScoreStyle(percentageScore)}>
          {percentageScore}% Match
        </Text>
      </View>
    </Pressable>
  );
};

export default RouteSelectListItem;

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
    marginBottom: 6,
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
  },
  routeDetailsText: {
    fontSize: 14,
    color: "#444",
    paddingRight: 10,
    fontFamily: "Google-Sans-Regular",
    includeFontPadding: false,
  },
  routeDetailsTime: {
    fontSize: 14,
    color: "#1e90ff",
    paddingRight: 10,
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
  },
  scoreHigh: {
    marginTop: 6,
    fontSize: 16,
    color: "#1abf22",
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
  },
  scoreMedium: {
    marginTop: 6,
    fontSize: 16,
    color: "#ffcc00",
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
  },
  scoreLow: {
    marginTop: 6,
    fontSize: 16,
    color: "#f44336",
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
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
