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
        tabBarIcon: ({ focused, size }) => (
          <Icons color={focused ? "blue" : "gray"} size={size} />
        ),
      }}
    >
      <Tab.Screen
        name="Map"
        component={MapScreen}
        options={{ tabBarIcon: ({ size }) => <Icons name="map" size={size} /> }}
      />
      <Tab.Screen
        name="Routes"
        component={RoutesScreen}
        options={{
          tabBarIcon: ({ size }) => <Icons name="bicycle" size={size} />,
        }}
      />
    </Tab.Navigator>
  );
}

export default BottomTabs;
