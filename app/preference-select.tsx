import { useRoutePreferences } from "@/context/RoutePreferencesContext";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PreferenceSelect = () => {
  const { setPreferences } = useRoutePreferences();

  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const handleSubmit = () => {
    setPreferences({
      elevation: selectedOptions.includes("elevation"),
      speed: selectedOptions.includes("speed"),
      lanes: selectedOptions.includes("lanes"),
      surface: selectedOptions.includes("surface"),
      time: selectedOptions.includes("time"),
      distance: selectedOptions.includes("distance"),
    });

    router.push("/(tabs)/map");
  };

  const toggleSelect = (key: string) => {
    setSelectedOptions((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    );
  };

  const isSelected = (key: string) => selectedOptions.includes(key);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView>
        <Text style={styles.questionText}>
          Select all that apply from the specific criteria below:
        </Text>

        <View style={{ marginVertical: 10, gap: 20 }}>
          <TouchableOpacity
            style={[
              styles.optionContainer,
              isSelected("elevation") && styles.selected,
            ]}
            onPress={() => toggleSelect("elevation")}
          >
            <Text
              style={[
                styles.optionTitle,
                isSelected("elevation") && styles.selectedText,
              ]}
            >
              I’d rather avoid routes with lots of hills or steep climbs
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionContainer,
              isSelected("speed") && styles.selected,
            ]}
            onPress={() => toggleSelect("speed")}
          >
            <Text
              style={[
                styles.optionTitle,
                isSelected("speed") && styles.selectedText,
              ]}
            >
              I prefer routes that avoid roads with speed limits higher than 30
              mph
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionContainer,
              isSelected("lanes") && styles.selected,
            ]}
            onPress={() => toggleSelect("lanes")}
          >
            <Text
              style={[
                styles.optionTitle,
                isSelected("lanes") && styles.selectedText,
              ]}
            >
              I like routes that use cycle lanes whenever possible
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionContainer,
              isSelected("surface") && styles.selected,
            ]}
            onPress={() => toggleSelect("surface")}
          >
            <Text
              style={[
                styles.optionTitle,
                isSelected("surface") && styles.selectedText,
              ]}
            >
              I prefer smoother surfaces over rougher ones
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionContainer,
              isSelected("time") && styles.selected,
            ]}
            onPress={() => toggleSelect("time")}
          >
            <Text
              style={[
                styles.optionTitle,
                isSelected("time") && styles.selectedText,
              ]}
            >
              I prefer to reach my destination in as little time as possible
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionContainer,
              isSelected("distance") && styles.selected,
            ]}
            onPress={() => toggleSelect("distance")}
          >
            <Text
              style={[
                styles.optionTitle,
                isSelected("distance") && styles.selectedText,
              ]}
            >
              I prefer routes that are direct and avoid unnecessary detours
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.finishedBtn} onPress={handleSubmit}>
          <Text style={styles.finishedBtnText}>Finish</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

export default PreferenceSelect;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
  },
  questionText: {
    fontSize: 24,
    // fontWeight: "bold",
    color: "#1e88e5",
    marginBottom: 20,
  },
  optionContainer: {
    // borderWidth: 1,
    // borderColor: "#ccc",
    boxShadow:
      "inset 0px 0px 8px 0px rgba(0,0,0,0.1), 0 2px 5px 0 rgba(0,0,0,0.1)",
    borderRadius: 10,
    padding: 16,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  optionTitle: {
    fontSize: 16,
  },
  finishedBtn: {
    marginVertical: 20,
    width: "100%",
    paddingVertical: 18,
    backgroundColor: "#1e88e5",
    borderRadius: 15,
  },
  finishedBtnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  selected: {
    backgroundColor: "#49b37f",
    // borderColor: "#11691d",
    boxShadow:
      "inset 0px 0px 6px 0px rgba(0, 100, 20, 0.523), 0 1px 3px 0 rgb(7, 57, 17)",
  },

  selectedText: {
    color: "white",
  },
});
