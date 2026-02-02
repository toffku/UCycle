import MapScreen from "@/presentation/screens/MapScreen";
import RoutesScreen from "@/presentation/screens/SavedRoutesScreen";
import Icons from "@expo/vector-icons/Ionicons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const Tab = createBottomTabNavigator();

function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#333",
          borderTopColor: "#e0e0e0",
        },
        tabBarActiveTintColor: "#1e88e5",
        tabBarInactiveTintColor: "rgba(255, 255, 255, 0.25)",
      }}
    >
      <Tab.Screen
        name="Map"
        component={MapScreen}
        options={{
          tabBarIcon: ({ focused, size }) => (
            <Icons
              name={focused ? "map" : "map-outline"}
              size={size}
              color={focused ? "#1e88e5" : "rgba(255, 255, 255, 0.25)"}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Routes"
        component={RoutesScreen}
        options={{
          tabBarIcon: ({ focused, size }) => (
            <Icons
              name="bicycle"
              size={size}
              color={focused ? "#1e88e5" : "rgba(255, 255, 255, 0.25)"}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default BottomTabs;
