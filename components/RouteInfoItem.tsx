import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  label: string;
  value: string;
  iconName?: string;
};

const RouteInfoItem = (props: Props) => {
  return (
    <View style={styles.routeInfoItem}>
      <MaterialCommunityIcons
        name={props.iconName}
        size={30}
        // color="rgba(0, 0, 0, 0.0)"
        color="#1e90ff"
        // color="#fff"
      />
      <Text style={styles.routeInfoValue}>{props.value}</Text>
      <Text style={styles.routeInfoLabel}>{props.label}</Text>
    </View>
  );
};

export default RouteInfoItem;

const styles = StyleSheet.create({
  routeInfo: {
    marginBottom: 20,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 70,
  },
  descriptionInput: {
    borderTopWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    height: 100,
    textAlignVertical: "top",
    marginBottom: 20,
  },
  saveButton: {
    backgroundColor: "#1e90ff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  routeInfoItem: {
    // backgroundColor: "#1e90ff",
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
    width: 100,
    height: 100,
    padding: 5,
    borderRadius: 16,
  },
  routeInfoLabel: {
    fontSize: 11,
    color: "rgba(0, 0, 0, 0.5)",
    fontFamily: "Google-Sans-Regular",
    includeFontPadding: false,
  },
  routeInfoValue: {
    // color: "#1e90ff",
    color: "#000",
    // color: "#fff",
    marginTop: 5,
    textAlign: "center",
    fontSize: 16,
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
  },
  viewButton: {
    borderColor: "#1e90ff",
    backgroundColor: "transparent",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
    borderWidth: 2,
  },
  viewButtonText: {
    color: "#1e90ff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
