import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import ProductDetailsScreen from "../screens/ProductDetails";
import CheckoutScreen from "../screens/CheckoutScreen";
import CartScreen from "../screens/CartScreen"; // ✅ Import Cart screen

export type HomeStackParamList = {
  Home: undefined;
  ProductDetails: { product: any };
  Cart: undefined; // ✅ Added Cart
  Checkout: undefined;
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="ProductDetails"
        component={ProductDetailsScreen}
        options={{
          title: "Product Details",
          headerTitleAlign: "center",
          headerTintColor: "#004CFF",
          headerStyle: { backgroundColor: "#fff" },
        }}
      />

      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: "Your Cart",
          headerTitleAlign: "center",
          headerTintColor: "#004CFF",
          headerStyle: { backgroundColor: "#fff" },
        }}
      />

      <Stack.Screen
        name="Checkout"
        component={CheckoutScreen}
        options={{
          title: "Checkout",
          headerTitleAlign: "center",
          headerTintColor: "#004CFF",
          headerStyle: { backgroundColor: "#fff" },
        }}
      />
    </Stack.Navigator>
  );
}
