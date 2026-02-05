import { useRouteResultsContext } from "@/context/RouteResultsContext";
import { router } from "expo-router";
import { useState } from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Modal() {
  const { selectedRoute } = useRouteResultsContext();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  if (!selectedRoute) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>No route selected</Text>
      </SafeAreaView>
    );
  }

  const distanceKm = (selectedRoute.distance / 1000).toFixed(1);
  const elevation = Math.round(selectedRoute.elevationGain);
  const match = Math.round(selectedRoute.score * 100);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.headerText}>Save Route</Text>
      </View>

      <TextInput
        placeholder="Route Name"
        style={styles.routeNameInput}
        value={name}
        onChangeText={setName}
        autoFocus
      />

      <View style={styles.routeInfo}>
        <Text>Distance: {distanceKm} km</Text>
        <Text>Elevation Gain: {elevation} m</Text>
        <Text>Match: {match}%</Text>
      </View>

      <TextInput
        style={styles.descriptionInput}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <TouchableOpacity style={styles.saveButton}>
        <Text style={styles.saveButtonText}>Save</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelButton} onPress={router.back}>
        <Text style={styles.cancelButtonText}>Cancel</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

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
    fontWeight: "bold",
  },
  routeNameInput: {
    borderBottomWidth: 2,
    borderColor: "#1e90ff",
    padding: 10,
    marginBottom: 20,
    fontSize: 24,
  },
  routeInfo: {
    marginBottom: 20,
  },
  descriptionInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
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
});
