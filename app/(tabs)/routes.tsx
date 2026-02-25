import { useSaveRoutesContext } from "@/context/SaveRoutesContext";
import SavedRoutesList from "@/presentation/components/SavedRoutesList";
import { StyleSheet, Text, View } from "react-native";

const SavedRoutesScreen = () => {
  const { routes, loading } = useSaveRoutesContext();

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading saved routes...</Text>
      </View>
    );
  }

  if (routes.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Saved Routes</Text>
        </View>

        <View style={styles.center}>
          <Text style={styles.emptyText}>No saved routes yet</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Saved Routes</Text>
      </View>

      <SavedRoutesList routes={routes} />
    </View>
  );
};

export default SavedRoutesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 16,
  },
  header: {
    marginTop: 50,
    alignItems: "center",
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#777",
  },
  selectText: {
    color: "#1e90ff",
    fontSize: 16,
    fontWeight: "500",
  },
});
