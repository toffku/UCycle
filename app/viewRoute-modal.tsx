import RouteInfoItem from "@/components/RouteInfoItem";
import { useRouteResultsContext } from "@/context/RouteResultsContext";
import { useSaveRoutesContext } from "@/context/SaveRoutesContext";
import { formatElevation, formatSurfaceType, formatTime } from "@/utils/format";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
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
  const elevation = formatElevation(selectedSavedRoute.elevationGain);
  const time = formatTime(selectedSavedRoute.duration / 60);
  const score = Math.round(selectedSavedRoute.score * 85 + 15);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.headerText}>
          {selectedSavedRoute.startLabel}
          {"  "}
          <Ionicons name="arrow-forward" size={16} />
          {"  "}
          {selectedSavedRoute.endLabel}
        </Text>
      </View>

      <Text style={styles.routeNameInput}>{selectedSavedRoute.name}</Text>

      <View style={styles.routeInfo}>
        <RouteInfoItem
          iconName="map-marker-distance"
          label="Distance"
          value={`${distanceKm} km`}
        />
        <RouteInfoItem iconName="clock" label="Time" value={time} />
        <RouteInfoItem
          iconName="slope-uphill"
          label="Elevation"
          value={elevation}
        />
        <RouteInfoItem
          iconName="road-variant"
          label="Surface"
          value={formatSurfaceType(selectedSavedRoute.surfaceType)}
        />
        <RouteInfoItem
          iconName="speedometer"
          label="Max Speed"
          value={
            selectedSavedRoute.maxSpeed
              ? `${selectedSavedRoute.maxSpeed} mph`
              : "n/a"
          }
        />
        <RouteInfoItem iconName="auto-fix" label="Score" value={`${score}%`} />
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
          Delete{" "}
          <MaterialCommunityIcons
            name="trash-can"
            size={18}
            style={styles.deleteButtonIcon}
          />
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
    fontSize: 16,
    fontFamily: "Google-Sans-Regular",
    includeFontPadding: false,
  },
  routeNameInput: {
    padding: 10,
    marginBottom: 20,
    fontSize: 24,
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
  },
  routeInfo: {
    marginBottom: 20,
    flexDirection: "row",
    display: "flex",
    flexWrap: "wrap",
    gap: 30,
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
    fontFamily: "Google-Sans-Regular",
    includeFontPadding: false,
  },
  saveButton: {
    backgroundColor: "#1e90ff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  cancelButton: {
    padding: 15,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#555",
    fontSize: 16,
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
  },
  routeInfoItem: {
    marginBottom: 6,
  },
  routeInfoLabel: {
    fontSize: 11,
    color: "rgba(0, 0, 0, 0.5)",
    fontFamily: "Google-Sans-Regular",
    includeFontPadding: false,
  },

  viewButton: {
    // borderColor: "#1e90ff",
    backgroundColor: "#1e90ff",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: 10,
  },
  viewButtonText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
  },
  deleteButton: {
    backgroundColor: "#ff4d4d",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: 10,
  },
  deleteButtonText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
  },
  deleteButtonIcon: {
    paddingLeft: 6,
    marginTop: 6,
    marginRight: 10,
  },
});
