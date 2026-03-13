import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./src/screens/HomeScreen";
import EditProductScreen from "./src/screens/EditScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Apanini" }}/>
        <Stack.Screen
          name="EditProduct"
          component={EditProductScreen}
          options={{ title: "Rediger produkt" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}