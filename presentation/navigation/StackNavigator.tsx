import { createNativeStackNavigator } from "@react-navigation/native-stack";
import RouteSelectScreen from "../screens/RouteSelectScreen";
import BottomTabs from "./TabNavigator";

export type RootStackParamList = {
  Main: undefined;
  RouteSelect: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const StackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={BottomTabs} />
      <Stack.Screen name="RouteSelect" component={RouteSelectScreen} />
    </Stack.Navigator>
  );
};

export default StackNavigator;
