import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { RouteOption, useRoute } from "../../context/RouteContext";
import RouteSelectList from "../components/RouteSelectList";

const RouteSelectScreen = () => {
  const navigation = useNavigation();
  const { routes: routeList, selectRoute } = useRoute();

  const handleSelect = (route: any) => {
    selectRoute(route);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select a Route</Text>
      <RouteSelectList
        routes={routeList}
        onSelect={function (route: RouteOption): void {
          handleSelect(route);
        }}
      />
    </View>
  );
};

export default RouteSelectScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#ffffff",
    marginTop: 60,
    textAlign: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 12,
  },
});
