import { RouteOption } from "@/domain/types/Route";
import React from "react";
import { StyleSheet, View } from "react-native";
import SavedRouteItem from "./SavedRouteItem";

type Props = {
  routes: RouteOption[];
};

const SavedRoutesList = (props: Props) => {
  return (
    <View style={styles.container}>
      {props.routes.map((route) => (
        <SavedRouteItem key={route.id} route={route} />
      ))}
    </View>
  );
};

export default SavedRoutesList;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
  },
});
