import { useLocationSearch } from "@/application/hooks/useLocationSearch";
import { Location } from "@/domain/types/Location";
import { PhotonGeocodingService } from "@/infrastructure/geocoding/photonService";

import { useLocationContext } from "@/context/LocationContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import SuggestionList from "../presentation/components/SuggestionList";

type SearchLocationParams = {
  mode?: "start" | "end";
};

const SearchLocationScreen = () => {
  const [query, setQuery] = useState("");
  const { setStartFromLocation, setEndFromLocation } = useLocationContext();

  // Expo Router params
  const { mode = "start" } = useLocalSearchParams<SearchLocationParams>();

  // Inject infrastructure via interface
  const geocodingService = useMemo(() => new PhotonGeocodingService(), []);

  const { results, search } = useLocationSearch(geocodingService);

  const handleChange = async (text: string) => {
    setQuery(text);
    await search(text);
  };

  const handleSelect = (place: Location) => {
    if (mode === "start") {
      setStartFromLocation(place);
    } else {
      setEndFromLocation(place);
    }

    router.back();
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputBox}>
        <TouchableOpacity
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 16,
          }}
          onPress={router.back}
        >
          <Ionicons
            name="chevron-back"
            style={{ paddingTop: 2, paddingHorizontal: 3 }}
            size={16}
          />
          <Text style={{ fontWeight: 500, fontSize: 16 }}>Back</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Search location"
          autoFocus
          value={query}
          onChangeText={handleChange}
        />
      </View>

      <SuggestionList results={results} onSelect={handleSelect} />
    </View>
  );
};

export default SearchLocationScreen;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: 60,
  },
  inputBox: {
    width: "90%",
  },
  input: {
    color: "#000",
    backgroundColor: "white",
    padding: 20,
    borderRadius: 18,
    boxShadow: "0px 1px 6px 0px rgba(0, 0, 0, 0.4)",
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
