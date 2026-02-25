import { useRouteResultsContext } from "@/context/RouteResultsContext";
import { useSaveRoutesContext } from "@/context/SaveRoutesContext";
import RouteInfoItem from "@/presentation/components/RouteInfoItem";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import {
  Alert,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const options = {
  presentation: "modal",
};

export default function ViewRouteModal() {
  const { routeId } = useLocalSearchParams<{ routeId: string }>();
  const { routes, remove } = useSaveRoutesContext();
  const { selectRoute } = useRouteResultsContext();

  const selectedSavedRoute = routes.find((r) => r.id === routeId);

  const handleDelete = () => {
    if (!selectedSavedRoute) return;

    Alert.alert("Delete route", `Are you sure you want to delete this route?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await remove(selectedSavedRoute.id);
          router.back();
        },
      },
    ]);
  };

  const handleViewRoute = () => {
    if (!selectedSavedRoute) return;

    selectRoute(selectedSavedRoute);
    router.push("/(tabs)/map");
  };

  if (!selectedSavedRoute) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>No route selected</Text>
      </SafeAreaView>
    );
  }

  const distanceKm = (selectedSavedRoute.distance / 1000).toFixed(1);
  const elevation = Math.round(selectedSavedRoute.elevationGain);
  const minutes = Math.round(selectedSavedRoute.duration / 60);
  const score = Math.round(selectedSavedRoute.score * 85 + 15);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.headerText}>
          {selectedSavedRoute.startLabel}
          {"  "}
          <Ionicons name="arrow-forward" size={20} />
          {"  "}
          {selectedSavedRoute.endLabel}
        </Text>
      </View>

      <Text style={styles.routeNameInput}>{selectedSavedRoute.name}</Text>

      <View style={styles.routeInfo}>
        <RouteInfoItem label="Distance" value={`${distanceKm} km`} />
        <RouteInfoItem label="Time" value={`${minutes} min`} />
        <RouteInfoItem label="Elevation Gain" value={`${elevation} m`} />
        <RouteInfoItem label="Surface" value={selectedSavedRoute.surfaceType} />
        <RouteInfoItem
          label="Max Speed"
          value={
            selectedSavedRoute.maxSpeed
              ? `${selectedSavedRoute.maxSpeed} mph`
              : "n/a"
          }
        />
        <RouteInfoItem label="Score" value={`${score}%`} />
      </View>

      {selectedSavedRoute.description && (
        <>
          <Text style={styles.routeInfoLabel}>Description</Text>
          <Text style={styles.description}>
            {selectedSavedRoute.description}
          </Text>
        </>
      )}

      <TouchableOpacity style={styles.viewButton} onPress={handleViewRoute}>
        <Text style={styles.viewButtonText}>View on Map</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.deleteButtonText}>
          Delete <Ionicons name="trash" size={16} color="#ff4d4d" />
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelButton} onPress={router.back}>
        <Text style={styles.cancelButtonText}>Back</Text>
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
    fontWeight: "500",
  },
  routeNameInput: {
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
  description: {
    fontSize: 16,
    color: "#000",
    marginBottom: 20,
    marginTop: 8,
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
  deleteButton: {
    borderColor: "#ff4d4d",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
    borderWidth: 2,
  },
  deleteButtonText: {
    color: "#ff4d4d",
    fontSize: 16,
    fontWeight: "bold",
  },
});
