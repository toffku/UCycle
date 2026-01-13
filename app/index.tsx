import MainContainer from "@/presentation/navigation/MainContainer";
import { StatusBar } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />

      <MainContainer />
    </SafeAreaProvider>
  );
}
