import { Location } from "@/domain/models/Location";
import { FlatList, StyleSheet } from "react-native";
import SuggestionListItem from "./SuggestionListItem";

type Props = {
  results: Location[];
  onSelect: (place: Location) => void;
};

const SuggestionList = ({ results, onSelect }: Props) => {
  return (
    <FlatList
      style={styles.container}
      data={results}
      keyExtractor={(item, index) => `${item.id}-${index}`}
      keyboardShouldPersistTaps="handled"
      renderItem={({ item }) => (
        <SuggestionListItem item={item} onSelect={onSelect} />
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginTop: 10,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
});

export default SuggestionList;
