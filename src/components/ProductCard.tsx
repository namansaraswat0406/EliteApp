import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useThemeContext } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";

interface Product {
  id: string;
  name: string;
  price: number;
  image: any;
  category: string;
}

interface Props {
  item: Product;
  onPress: () => void;
}

const ProductCard = ({ item, onPress }: Props) => {
  const { theme } = useThemeContext();
  const { addToCart } = useCart();

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: theme.card,
        borderRadius: 16,
        margin: 8,
        padding: 10,
        flexBasis: "47%",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 5,
      }}
    >
      <Image
        source={item.image}
        style={{ width: "100%", height: 120, borderRadius: 12 }}
        resizeMode="contain"
      />
      <Text
        style={{
          marginTop: 8,
          fontFamily: "DMSans_700Bold",
          fontSize: 14,
          color: theme.text,
        }}
      >
        {item.name}
      </Text>
      <Text
        style={{
          fontFamily: "DMSans_400Regular",
          fontSize: 13,
          color: "#666",
          marginBottom: 8,
        }}
      >
        ₹{item.price}
      </Text>
      <TouchableOpacity
        onPress={() =>
          addToCart({ ...item, quantity: 1 })
        }
        style={{
          backgroundColor: "#0A2647",
          paddingVertical: 8,
          borderRadius: 8,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontFamily: "DMSans_700Bold" }}>
          Add to Cart
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default ProductCard;
