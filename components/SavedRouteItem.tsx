import { SavedRoute } from "@/types/Route";
import { formatTime } from "@/utils/format";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  route: SavedRoute;
};

const SavedRouteItem = ({ route }: Props) => {
  const time = formatTime(route.duration / 60);
  const handleViewSavedRoute = () => {
    router.push({
      pathname: "/viewRoute-modal",
      params: { routeId: route.id },
    });
  };

  return (
    <TouchableOpacity style={styles.routeItem} onPress={handleViewSavedRoute}>
      <View style={{ maxWidth: "70%" }}>
        <Text style={styles.routeName}>{route.name}</Text>

        <Text style={styles.routeLocations}>
          {route.startLabel}
          {"  "}
          <Ionicons name="arrow-forward" size={15} />
          {"  "}
          {route.endLabel}
        </Text>
      </View>
      <Text style={styles.routeTime}>{time}</Text>
    </TouchableOpacity>
  );
};

export default SavedRouteItem;

const styles = StyleSheet.create({
  routeItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: "#e6e6e6",
    backgroundColor: "#fff",
  },
  routeName: {
    fontSize: 16,
    paddingBottom: 4,
    color: "#222",
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
  },
  routeDistance: {
    fontSize: 14,
    color: "#666",
    fontFamily: "Google-Sans-Regular",
    includeFontPadding: false,
  },
  routeTime: {
    fontSize: 16,
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
    color: "#1e90ff",
  },
  routeLocations: {
    color: "#555",
    fontFamily: "Google-Sans-Regular",
    includeFontPadding: false,
  },
});
