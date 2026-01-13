import { Location } from "@/domain/models/Location";
import { FlatList, Pressable, Text } from "react-native";

type Props = {
  results: Location[];
  onSelect: (place: Location) => void;
};

const SuggestionList = ({ results, onSelect }: Props) => {
  return (
    <FlatList
      style={styles.container}
      data={results}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Pressable onPress={() => onSelect(item)}>
          <Text>{item.name}</Text>
        </Pressable>
      )}
    />
  );
};

const styles = {
  container: {
    padding: 10,
    borderRadius: 5,
    elevation: 999,
    position: "absolute" as "absolute",
    top: 60,
    left: 10,
    right: 10,
    backgroundColor: "rgba(255, 255, 255, 1)",
  },
};

export default SuggestionList;
