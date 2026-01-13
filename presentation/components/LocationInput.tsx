import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRoute } from "../../context/RouteContext";
import {
  fetchMultipleRoutes,
  geocodeAddress,
} from "../../infrastructure/geocoding/graphhopperGeocode";
import type { RootStackParamList } from "../navigation/StackNavigator";

type LocationInputNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "RouteSelect"
>;

const LocationInput = () => {
  const { setStart, setEnd, setRoutes } = useRoute();
  const navigation = useNavigation<LocationInputNavigationProp>();
  const [startText, setStartText] = useState("");
  const [endText, setEndText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (): Promise<boolean> => {
    if (!startText || !endText) {
      Alert.alert("Missing input", "Please enter both locations.");
      return false;
    }

    setLoading(true);

    try {
      const [startCoords, endCoords] = await Promise.all([
        geocodeAddress(startText),
        geocodeAddress(endText),
      ]);

      if (!startCoords || !endCoords) {
        Alert.alert(
          "Location not found",
          "One or both locations could not be resolved."
        );
        return false;
      }

      setStart(startCoords);
      setEnd(endCoords);

      const routes = await fetchMultipleRoutes(startCoords, endCoords);
      setRoutes(routes);

      return true;
    } catch (error) {
      Alert.alert("Error", "Failed to search for locations: " + error);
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
          value={startText}
          onChangeText={setStartText}
        />

        <TextInput
          style={styles.input}
          placeholder="Destination"
          value={endText}
          onChangeText={setEndText}
        />

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={async () => {
            const success = await handleSearch();
            if (success) {
              navigation.navigate("RouteSelect");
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

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: 60,
  },
  inputBox: {
    width: "90%",
    backgroundColor: "rgb(221, 221, 221, 0.7)",
    padding: 20,
    borderRadius: 12,
    gap: 15,
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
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

export default LocationInput;
