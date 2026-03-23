import Icons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "rgba(255, 255, 255, 0.6)",
          // borderTopColor: "#e0e0e0",
          position: "absolute",
          height: 60,
          marginBottom: 60,
          marginHorizontal: 40,
          paddingTop: 10,
          borderRadius: 18,
          elevation: 0.5,
          boxShadow: "0px 5px 5px 0px rgba(0, 0, 0, 0.2)",
        },
        tabBarActiveTintColor: "#1e88e5",
        tabBarInactiveTintColor: "rgba(0, 0, 0, 0.4)",
      }}
    >
      <Tabs.Screen
        name="map"
        options={{
          tabBarIcon: ({ focused, size, color }) => (
            <Icons
              name={focused ? "map" : "map-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="routes"
        options={{
          tabBarIcon: ({ size, color }) => (
            <Icons name="bicycle" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
