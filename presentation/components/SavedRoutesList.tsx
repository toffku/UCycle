import { SavedRoute } from "@/domain/types/Route";
import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import SavedRouteItem from "./SavedRouteItem";

type Props = {
  routes: SavedRoute[];
};

const SavedRoutesList = (props: Props) => {
  return (
    <ScrollView style={styles.container}>
      {props.routes.map((route) => (
        <SavedRouteItem key={route.id} route={route} />
      ))}
    </ScrollView>
  );
};

export default SavedRoutesList;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "transparent",
  },
});
