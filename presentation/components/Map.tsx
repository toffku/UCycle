import { useLocationContext } from "@/context/LocationContext";
import { useRouteResultsContext } from "@/context/RouteResultsContext";
import React, { useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";

const Map = () => {
  const { start, end } = useLocationContext();
  const { selectedRoute } = useRouteResultsContext();
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    if (!selectedRoute) return;

    mapRef.current?.fitToCoordinates(selectedRoute.path, {
      edgePadding: { top: 50, right: 50, bottom: 50, left: 50 },
      animated: true,
    });
  }, [selectedRoute]);

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude: 55.860916,
          longitude: -4.251433,
          latitudeDelta: 0.1,
          longitudeDelta: 0.1,
        }}
      >
        {start && <Marker coordinate={start} title="Start" />}
        {end && <Marker coordinate={end} title="Destination" />}

        {selectedRoute && (
          <Polyline
            coordinates={selectedRoute.path}
            strokeWidth={4}
            strokeColor="#1e88e5"
          />
        )}
      </MapView>
    </View>
  );
};

export default Map;

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    elevation: -1,
  },
  map: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
});
