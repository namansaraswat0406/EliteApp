import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert,
} from "react-native";
import { spacing, radius, typography } from "../theme/globalStyles";
import { useCart } from "../context/CartContext"; // ✅ import CartContext
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

export default function ProductDetailsScreen({ route }: any) {
  const { product } = route.params;
  const { addToCart } = useCart(); // ✅ access addToCart
  const navigation = useNavigation<any>();

  // ✅ Add to Cart handler
  const handleAddToCart = () => {
    addToCart(product);
    // Alert.alert("✅ Added to Cart", `${product.name} has been added to your cart.`);
  };

  // ✅ Buy Now handler (adds to cart and goes to checkout)
  const handleBuyNow = () => {
    addToCart(product);
    navigation.navigate("Checkout", { product });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: spacing.l }}
      showsVerticalScrollIndicator={false}
    >
      {/* Product Image */}
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Product Info */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>

        <Text style={styles.price}>₹{product.price}</Text>

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.desc}>
          {product.description
            ? product.description
            : `These ${product.name} are designed for premium comfort and modern style. Perfect for daily use with a durable frame and UV protection.`}
        </Text>

        {/* Action Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.cartButton]}
            activeOpacity={0.8}
            onPress={handleAddToCart}
          >
            <Text style={styles.cartButtonText}>Add to Cart</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.buyButton]}
            activeOpacity={0.8}
            onPress={handleBuyNow}
          >
            <Text style={styles.buyButtonText}>Buy Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  image: {
    width: width,
    height: width * 0.9,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  info: {
    paddingHorizontal: spacing.m,
    paddingTop: spacing.m,
  },
  name: {
    ...typography.h1,
    color: "#002F6C",
    marginBottom: spacing.s / 2,
  },
  price: {
    ...typography.h2,
    color: "#4B7BF5",
    marginBottom: spacing.m,
  },
  sectionTitle: {
    ...typography.h2,
    color: "#333",
    marginBottom: spacing.s,
  },
  desc: {
    ...typography.body,
    color: "#555",
    lineHeight: 20,
    marginBottom: spacing.l,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.m,
  },
  button: {
    flex: 1,
    paddingVertical: spacing.m,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  cartButton: {
    backgroundColor: "#4B7BF5",
  },
  buyButton: {
    backgroundColor: "#FF6B00",
  },
  cartButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  buyButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
