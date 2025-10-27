import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ThemeProvider, useThemeContext } from "./src/context/ThemeContext";
import AppNavigation from "./src/navigation/AppNavigator";
import { CartProvider } from "./src/context/CartContext";

function MainApp() {
  const { theme } = useThemeContext();

  return (
    // <SafeAreaProvider>
      <CartProvider>
      <NavigationContainer>
        <StatusBar
          style={theme.mode === "light" ? "dark" : "light"}
          backgroundColor={theme.background}
        />
        <AppNavigation />
      </NavigationContainer>
      </CartProvider>
    // </SafeAreaProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainApp />
    </ThemeProvider>
  );
}
