// app/(tabs)/_layout.tsx
import Icons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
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
