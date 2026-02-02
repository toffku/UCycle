import { createNativeStackNavigator } from "@react-navigation/native-stack";
import RouteSelectScreen from "../screens/RouteSelectScreen";
import SearchLocationScreen from "../screens/SearchLocationScreen";
import BottomTabs from "./TabNavigator";

export type RootStackParamList = {
  Main: undefined;
  RouteSelect: undefined;
  SearchLocation: { mode: "start" | "end" };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const StackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={BottomTabs} />
      <Stack.Screen name="RouteSelect" component={RouteSelectScreen} />
      <Stack.Screen name="SearchLocation" component={SearchLocationScreen} />
    </Stack.Navigator>
  );
};

export default StackNavigator;
