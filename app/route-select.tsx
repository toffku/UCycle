import { useRouteResultsContext } from "@/context/RouteResultsContext";
import { RouteOption } from "@/domain/types/Route";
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
import RouteSelectList from "../presentation/components/RouteSelectList";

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
              style={{ paddingTop: 2, paddingHorizontal: 3 }}
              size={16}
            />
            <Text style={{ fontWeight: 500, fontSize: 16 }}>Back</Text>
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
    fontWeight: "600",
    marginBottom: 20,
    textAlign: "center",
  },
});
