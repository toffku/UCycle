import { router } from "expo-router";
import React from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ProfileSelect = () => {
  const handleSelect = () => {
    router.push("/preference-select");
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView>
        <Text style={styles.questionText}>
          Which best describes your cycle tendencies:
        </Text>

        <View style={{ marginVertical: 10, gap: 20 }}>
          {/* profile: foot */}
          <TouchableOpacity
            style={styles.optionContainer}
            onPress={handleSelect}
          >
            <Text style={styles.optionTitle}>Safe Coaster</Text>
            <Text>
              Slow, low-stress routes using pedestrian paths and shared spaces.
            </Text>
          </TouchableOpacity>

          {/* profile: bike */}
          <TouchableOpacity
            style={styles.optionContainer}
            onPress={handleSelect}
          >
            <Text style={styles.optionTitle}>Chill Rider</Text>
            <Text>
              Comfortable cycling on bike lanes and quiet streets, with a
              preference for flatter routes and minimal traffic.
            </Text>
          </TouchableOpacity>

          {/* profile: scooter */}
          <TouchableOpacity
            style={styles.optionContainer}
            onPress={handleSelect}
          >
            <Text style={styles.optionTitle}>City Zoomer</Text>
            <Text>
              Fast inner-city routing that prioritises direct paths. Suitable
              for scooters or delivery riding.
            </Text>
          </TouchableOpacity>

          {/* profile: racingbike */}
          <TouchableOpacity
            style={styles.optionContainer}
            onPress={handleSelect}
          >
            <Text style={styles.optionTitle}>Speedy Wheels</Text>
            <Text>
              Prefers smooth surfaces and faster streets over bike paths or
              rough terrain.
            </Text>
          </TouchableOpacity>

          {/* profile: ecargobike */}
          <TouchableOpacity style={styles.optionContainer}>
            <Text style={styles.optionTitle}>Road Racer</Text>
            <Text>
              Avoids steps, footways, and narrow paths, optimised for long,
              uninterrupted stretches.
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default ProfileSelect;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
  },
  questionText: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1e88e5",
    marginBottom: 20,
  },
  optionContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 16,
    justifyContent: "center",
    backgroundColor: "#eeeeee",
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
