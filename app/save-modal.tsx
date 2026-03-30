import RouteInfoItem from "@/components/RouteInfoItem";
import { useLocationContext } from "@/context/LocationContext";
import { useRouteResultsContext } from "@/context/RouteResultsContext";
import { useSaveRoutesContext } from "@/context/SaveRoutesContext";
import { saveRoute } from "@/services/routeStorage";
import { createSavedRoute } from "@/services/saveRouteFactory";
import { formatElevation, formatSurfaceType, formatTime } from "@/utils/format";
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
  const elevation = formatElevation(selectedRoute.elevationGain);
  const time = formatTime(selectedRoute.duration / 60);
  const score = Math.round(selectedRoute.score * 85 + 15);
  const surface = formatSurfaceType(selectedRoute.surfaceType);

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
              <Ionicons name="arrow-forward" size={16} />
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
              value={surface}
            />
            <RouteInfoItem
              iconName="speedometer"
              label="Max Speed"
              value={
                selectedRoute.maxSpeed ? `${selectedRoute.maxSpeed} mph` : "n/a"
              }
            />
            <RouteInfoItem
              iconName="auto-fix"
              label="Score"
              value={`${score}%`}
            />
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
    fontSize: 16,
    fontFamily: "Google-Sans-Regular",
    includeFontPadding: false,
  },
  routeNameInput: {
    // borderColor: "#1e90ff",
    backgroundColor: "#f0f0f0",
    borderRadius: 12,
    padding: 18,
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
    fontFamily: "Google-Sans-Regular",
    includeFontPadding: false,
  },
  saveButton: {
    backgroundColor: "#f0f0f0",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: 10,
  },
  saveButtonText: {
    color: "#1e90ff",
    fontSize: 16,
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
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
    fontWeight: "600",
    fontSize: 11,
    color: "rgba(0, 0, 0, 0.5)",
  },
  routeInfoValue: {
    fontSize: 16,
    color: "#1e90ff",
  },
  viewButton: {
    // borderColor: "#1e90ff",
    backgroundColor: "#1e90ff",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  viewButtonText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
  },
});
