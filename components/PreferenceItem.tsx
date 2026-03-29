import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  item: {
    key: string;
    title: string;
    iconName: string;
  };
  isSelected: (key: string) => boolean;
  toggleSelect: (key: string) => void;
};

const PreferenceItem = (props: Props) => {
  const { item, isSelected, toggleSelect } = props;

  return (
    <TouchableOpacity
      style={[styles.optionContainer, isSelected(item.key) && styles.selected]}
      onPress={() => toggleSelect(item.key)}
    >
      <MaterialCommunityIcons
        name={item.iconName}
        size={28}
        color={isSelected(item.key) ? "white" : "#1e88e5"}
        style={{ marginRight: 15 }}
      />
      <View>
        <Text
          style={[
            styles.optionTitle,
            isSelected(item.key) && styles.selectedText,
          ]}
        >
          {item.key}
        </Text>

        <Text
          style={[
            styles.optionDescription,
            isSelected(item.key) && styles.selectedText,
          ]}
        >
          {item.title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default PreferenceItem;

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

    borderRadius: 10,
    padding: 18,
    justifyContent: "flex-start",
    alignItems: "center",
    flexDirection: "row",
    backgroundColor: "#fff",
    marginBottom: 12,
  },
  optionTitle: {
    fontSize: 16,
    fontFamily: "Google-Sans-Bold",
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
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: "GoogleSans-Bold",
    includeFontPadding: false,
  },
  selected: {
    backgroundColor: "#49b37f",
    // borderColor: "#11691d",
  },

  selectedText: {
    color: "white",
  },
  optionDescription: {
    fontFamily: "Google-Sans-Regular",
    includeFontPadding: false,
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
});
