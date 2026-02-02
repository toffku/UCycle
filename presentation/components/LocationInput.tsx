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
import { fetchMultipleRoutes } from "../../infrastructure/geocoding/graphhopperGeocode";
import type { RootStackParamList } from "../navigation/StackNavigator";

type LocationInputNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "RouteSelect"
>;

const LocationInput = () => {
  const navigation = useNavigation<LocationInputNavigationProp>();
  const { start, end, setRoutes, startLabel, endLabel } = useRoute();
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
            navigation.navigate("SearchLocation", { mode: "start" })
          }
          showSoftInputOnFocus={false}
        />

        <TextInput
          style={styles.input}
          placeholder="Destination"
          value={endLabel}
          onFocus={() => navigation.navigate("SearchLocation", { mode: "end" })}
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

export default LocationInput;
