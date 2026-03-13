import { useLocationContext } from "@/context/LocationContext";
import { useRouteResultsContext } from "@/context/RouteResultsContext";
import { useSaveRoutesContext } from "@/context/SaveRoutesContext";
import { createSavedRoute } from "@/domain/factories/saveRouteFactory";
import { saveRoute } from "@/infrastructure/storage/routeStorage";
import RouteInfoItem from "@/presentation/components/RouteInfoItem";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Keyboard,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Modal() {
  const { selectedRoute } = useRouteResultsContext();
  const { startLabel, endLabel } = useLocationContext();
  const { reload } = useSaveRoutesContext();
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
  const score = Math.round(selectedRoute.score * 85 + 15);
  const minutes = Math.round(selectedRoute.duration / 60);
  const surface = selectedRoute.surfaceType;

  const handleViewRoute = () => {
    router.push("/(tabs)/map");
  };

  const handleSave = async () => {
    if (!name.trim()) {
      alert("Name is required");
      return;
    }

    const savedRoute = createSavedRoute(
      {
        ...selectedRoute,
        startLabel: startLabel,
        endLabel: endLabel,
      },
      {
        name,
        description,
      },
    );

    await saveRoute(savedRoute);

    reload();

    router.push("/(tabs)/routes");
  };

  const DismissKeyboard = ({ children }: { children: React.ReactNode }) => (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      {children}
    </TouchableWithoutFeedback>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <DismissKeyboard>
        <View>
          <View style={styles.header}>
            <Text style={styles.headerText}>
              {startLabel}
              {"  "}
              <Ionicons name="arrow-forward" size={20} />
              {"  "}
              {endLabel}
            </Text>
          </View>

          <TextInput
            placeholder="Route Name"
            style={styles.routeNameInput}
            value={name}
            onChangeText={setName}
            autoFocus
          />

          <View style={styles.routeInfo}>
            <RouteInfoItem label="Distance" value={`${distanceKm} km`} />
            <RouteInfoItem label="Time" value={`${minutes} min`} />
            <RouteInfoItem label="Elevation Gain" value={`${elevation} m`} />
            <RouteInfoItem label="Surface" value={surface} />
            <RouteInfoItem
              label="Max Speed"
              value={
                selectedRoute.maxSpeed ? `${selectedRoute.maxSpeed} mph` : "n/a"
              }
            />
            <RouteInfoItem label="Score" value={`${score}%`} />
          </View>

          <TextInput
            style={styles.descriptionInput}
            placeholder="Write any notes here..."
            placeholderTextColor="#888"
            value={description}
            onChangeText={setDescription}
            multiline
          />

          <TouchableOpacity style={styles.viewButton} onPress={handleViewRoute}>
            <Text style={styles.viewButtonText}>View on Map</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelButton} onPress={router.back}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </DismissKeyboard>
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
