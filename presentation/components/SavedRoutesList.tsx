import React from "react";
import { StyleSheet, View } from "react-native";
import SavedRouteItem from "./SavedRouteItem";

type Props = {
  routes: {
    id: string;
    name: string;
    distance: string;
    start: string;
    end: string;
    time: number;
  }[];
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
