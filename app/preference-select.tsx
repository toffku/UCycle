import PreferenceItem from "@/components/PreferenceItem";
import { useRoutePreferences } from "@/context/RoutePreferencesContext";
import { parameterData } from "@/utils/listData";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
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
      elevation: selectedOptions.includes("Elevation"),
      speed: selectedOptions.includes("Max Speed"),
      lanes: selectedOptions.includes("Lanes"),
      surface: selectedOptions.includes("Surface"),
      time: selectedOptions.includes("Time"),
      distance: selectedOptions.includes("Distance"),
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
          Select all that apply from the criteria below:
        </Text>

        <View style={{ marginVertical: 10, gap: 20 }}>
          <FlatList
            data={parameterData}
            renderItem={({ item }) => (
              <PreferenceItem
                item={item}
                isSelected={isSelected}
                toggleSelect={toggleSelect}
              />
            )}
            keyExtractor={(item) => item.key}
          />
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
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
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
    fontFamily: "Google-Sans-Regular",
    includeFontPadding: false,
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
    textAlign: "center",
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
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
