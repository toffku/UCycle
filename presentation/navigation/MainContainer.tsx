import { RouteProvider } from "../../context/RouteContext";
import StackNavigator from "./StackNavigator";

export default function MainContainer() {
  return (
    <RouteProvider>
      <StackNavigator />
    </RouteProvider>
  );
}
