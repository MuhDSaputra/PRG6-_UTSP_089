import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./pages/LoginScreen";
import DashboardScreen from "./pages/DashboardScreen";
import SapiScreen from "./pages/SapiScreen";
import DombaScreen from "./pages/DombaScreen";
import KambingScreen from "./pages/KambingScreen";
import DetailScreen from "./pages/DetailScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Dashboard"
          component={DashboardScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Sapi"
          component={SapiScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Domba"
          component={DombaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Kambing"
          component={KambingScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
