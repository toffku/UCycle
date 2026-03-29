import RouteSelectList from "@/components/RouteSelectList";
import { useRouteResultsContext } from "@/context/RouteResultsContext";
import { RouteOption } from "@/types/Route";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import React from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const RouteSelectScreen = () => {
  const { routes, selectRoute } = useRouteResultsContext();

  const handleSelect = (route: RouteOption) => {
    selectRoute(route);
    router.push("/save-modal");
  };

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <View>
          <TouchableOpacity
            style={{ flexDirection: "row", alignItems: "center" }}
            onPress={router.back}
          >
            <Ionicons
              name="chevron-back"
              style={{ paddingHorizontal: 3, paddingBottom: 6 }}
              size={16}
            />
            <Text style={{ fontFamily: "Google-Sans-Bold", fontSize: 16 }}>
              Back
            </Text>
          </TouchableOpacity>
          <Text style={styles.title}>Select a Route</Text>
        </View>

        <RouteSelectList routes={routes} onSelect={handleSelect} />
      </View>
    </>
  );
};

export default RouteSelectScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#ffffff",
    marginTop: 60,
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: "center",
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
  },
});
