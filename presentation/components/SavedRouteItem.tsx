import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  route: {
    id: string;
    name: string;
    distance: string;
    start: string;
    end: string;
    time: number;
  };
};

const SavedRouteItem = (props: Props) => {
  return (
    <TouchableOpacity style={styles.routeItem}>
      <View style={styles.routeInfo}>
        <Text style={styles.routeName}>{props.route.name}</Text>
        <Text>
          {props.route.start} to {props.route.end}
        </Text>
        <Text style={styles.routeDistance}>{props.route.distance}</Text>
      </View>
      <Text style={styles.routeTime}>{props.route.time} min</Text>
    </TouchableOpacity>
  );
};

export default SavedRouteItem;

const styles = StyleSheet.create({
  routeItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 25,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e6e6e6",
  },
  routeName: {
    fontSize: 16,
    paddingBottom: 4,
    color: "#222",
    fontWeight: "bold",
  },
  routeDistance: {
    fontSize: 14,
    color: "#666",
  },
  routeInfo: {
    flexDirection: "column",
  },
  routeTime: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
});
