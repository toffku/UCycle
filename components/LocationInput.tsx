import { useLocationContext } from "@/context/LocationContext";
import { useRoutePreferences } from "@/context/RoutePreferencesContext";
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
import { scoreRoutes } from "../scoring/scoreRoute";
import { fetchMultipleRoutes } from "../services/fetchRoutesService";

const LocationInput = () => {
  const { start, end, startLabel, endLabel } = useLocationContext();
  const { setRoutes } = useRouteResultsContext();
  const [loading, setLoading] = useState(false);
  const { preferences } = useRoutePreferences();

  const handleSearch = async (): Promise<boolean> => {
    if (!start || !end) {
      Alert.alert("Missing input", "Please enter both locations.");
      return false;
    }

    setLoading(true);

    try {
      const routes = await fetchMultipleRoutes(
        start,
        end,
        startLabel,
        endLabel,
        "bike",
      );

      const scoredRoutes = scoreRoutes(routes, preferences);

      setRoutes(scoredRoutes);
      return true;
    } catch (error) {
      console.error("Error fetching routes:", error);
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
          placeholderTextColor="#888"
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
          placeholderTextColor="#888"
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
    // backgroundColor: "rgb(180, 200, 200, 0.8)",
    padding: 20,
    // borderRadius: 12,
    gap: 15,
    backgroundColor: "rgba(238, 238, 238, 0.6)",
    borderTopColor: "#e0e0e0",

    borderRadius: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    boxShadow: "0px 7px 10px 0px rgba(0, 0, 0, 0.2)",
  },
  input: {
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: "white",
    // borderWidth: 1,
    // borderColor: "#ccc",
    color: "#000",
    fontFamily: "Google-Sans-Regular",
    includeFontPadding: false,

    boxShadow: "inset 0px 0px 5px 0px rgba(0, 0, 0, 0.3)",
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
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
  },
});
