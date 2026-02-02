import { Location } from "@/domain/models/Location";
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { formatAddress } from "../utils/formatAddress";

type Props = {
  item: Location;
  onSelect: (place: Location) => void;
};

const SuggestionListItem = ({ item, onSelect }: Props) => {
  return (
    <TouchableOpacity style={styles.item} onPress={() => onSelect(item)}>
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.text}>{formatAddress(item)}</Text>
    </TouchableOpacity>
  );
};

export default SuggestionListItem;

const styles = StyleSheet.create({
  item: {
    padding: 25,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e6e6e6",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
    marginBottom: 4,
  },
  text: {
    fontSize: 14,
    color: "#000",
  },
});
