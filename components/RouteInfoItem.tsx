import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  label: string;
  value: string;
};

const RouteInfoItem = (props: Props) => {
  return (
    <View style={styles.routeInfoItem}>
      <Text style={styles.routeInfoLabel}>{props.label}</Text>
      <Text style={styles.routeInfoValue}>{props.value}</Text>
    </View>
  );
};

export default RouteInfoItem;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  header: {
    marginBottom: 28,
  },
  headerText: {
    fontSize: 20,
    fontWeight: "500",
  },
  routeNameInput: {
    borderBottomWidth: 2,
    borderColor: "#1e90ff",
    padding: 10,
    marginBottom: 20,
    fontSize: 24,
    fontWeight: "600",
  },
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
  saveButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  cancelButton: {
    padding: 15,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#555",
    fontSize: 16,
    fontWeight: "bold",
  },
  routeInfoItem: {
    marginBottom: 6,
  },
  routeInfoLabel: {
    fontWeight: "600",
    fontSize: 11,
    color: "rgba(0, 0, 0, 0.5)",
  },
  routeInfoValue: {
    fontSize: 16,
    color: "#1e90ff",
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
