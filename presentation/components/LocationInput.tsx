import { useLocationContext } from "@/context/LocationContext";
import { useRouteResultsContext } from "@/context/RouteResultsContext";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { fetchMultipleRoutes } from "../../infrastructure/geocoding/graphhopperGeocode";

const LocationInput = () => {
  const { start, end, startLabel, endLabel } = useLocationContext();
  const { setRoutes } = useRouteResultsContext();
  const [loading, setLoading] = useState(false);

  const handleSearch = async (): Promise<boolean> => {
    if (!start || !end) {
      Alert.alert("Missing input", "Please enter both locations.");
      return false;
    }

    setLoading(true);

    try {
      const routes = await fetchMultipleRoutes(start, end);
      setRoutes(routes);
      return true;
    } catch (error) {
      Alert.alert(
        "Error",
        "Failed to search for routes" + (error as Error).message,
      );
      return false;
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder="Start location"
          value={startLabel}
          onFocus={() =>
            router.push({
              pathname: "../search-location",
              params: { mode: "start" },
            })
          }
          showSoftInputOnFocus={false}
        />

        <TextInput
          style={styles.input}
          placeholder="Destination"
          value={endLabel}
          onFocus={() =>
            router.push({
              pathname: "../search-location",
              params: { mode: "end" },
            })
          }
          showSoftInputOnFocus={false}
        />

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={async () => {
            const success = await handleSearch();
            if (success) {
              router.push("../route-select");
            }
          }}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "Searching..." : "Search Routes"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default LocationInput;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: 60,
  },
  inputBox: {
    width: "90%",
    backgroundColor: "rgb(180, 200, 200, 0.8)",
    padding: 20,
    borderRadius: 12,
    gap: 15,
  },
  input: {
    height: 40,
    borderRadius: 12,
    paddingHorizontal: 10,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    color: "#000",
  },
  button: {
    marginTop: 10,
    backgroundColor: "#1e88e5",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
