import { useLocationSearch } from "@/application/hooks/useLocationSearch";
import { useRoute as useRouteContext } from "@/context/RouteContext";
import { Location } from "@/domain/models/Location";
import { PhotonGeocodingService } from "@/infrastructure/geocoding/photonService";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";

import React, { useMemo, useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import SuggestionList from "../components/SuggestionList";
import { RootStackParamList } from "../navigation/StackNavigator";

const SearchLocationScreen = () => {
  const [query, setQuery] = useState("");
  const navigation = useNavigation();
  const { setStartFromLocation, setEndFromLocation } = useRouteContext();
  type SearchLocationRouteProp = RouteProp<
    RootStackParamList,
    "SearchLocation"
  >;

  const route = useRoute<SearchLocationRouteProp>();
  const mode = route.params?.mode ?? "start";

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

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputBox}>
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
