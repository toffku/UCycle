import { useLocationContext } from "@/context/LocationContext";
import { useRouteResultsContext } from "@/context/RouteResultsContext";
import React, { useEffect, useMemo, useRef } from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";

const Map = () => {
  const { start, end } = useLocationContext();
  const { selectedRoute } = useRouteResultsContext();
  const mapRef = useRef<MapView>(null);

  /**
   * Determine which coordinates to render
   * - Saved route → derive from route path
   * - Generated route → use LocationContext
   */
  const derivedStart = useMemo(() => {
    if (selectedRoute?.path?.length) {
      return selectedRoute.path[0];
    }
    return start ?? null;
  }, [selectedRoute, start]);

  const derivedEnd = useMemo(() => {
    if (selectedRoute?.path?.length) {
      return selectedRoute.path[selectedRoute.path.length - 1];
    }
    return end ?? null;
  }, [selectedRoute, end]);

  useEffect(() => {
    if (!selectedRoute?.path?.length) return;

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
        {derivedStart && <Marker coordinate={derivedStart} title="Start" />}

        {derivedEnd && <Marker coordinate={derivedEnd} title="Destination" />}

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
