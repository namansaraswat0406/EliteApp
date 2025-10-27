import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import ScreenWrapper from "../components/ScreenWrapper";
import { useCart } from "../context/CartContext"; // ✅ Import cart context

export default function CheckoutScreen({ navigation }: any) {
  const { cart } = useCart(); // ✅ Use cart data
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");

  // ✅ Calculate dynamic total
  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  const handleConfirm = () => {
    if (!address.trim()) {
      Alert.alert("Missing Details", "Please enter your delivery address.");
      return;
    }

    Alert.alert(
      "Order Placed 🎉",
      "Your Elite Vision Care order has been placed successfully!",
      [{ text: "OK", onPress: () => navigation.navigate("Home") }]
    );
  };

  return (
    <ScreenWrapper>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Checkout</Text>

        {/* Delivery Address */}
        <View style={styles.section}>
          <Text style={styles.label}>Delivery Address</Text>
          <TextInput
            placeholder="Enter your full address"
            placeholderTextColor={colors.textLight}
            style={styles.input}
            value={address}
            onChangeText={setAddress}
            multiline
          />
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.label}>Payment Method</Text>

          <TouchableOpacity
            style={[
              styles.option,
              paymentMethod === "COD" && styles.optionActive,
            ]}
            onPress={() => setPaymentMethod("COD")}
          >
            <Ionicons
              name={
                paymentMethod === "COD"
                  ? "checkmark-circle"
                  : "ellipse-outline"
              }
              size={22}
              color={colors.primary}
            />
            <Text style={styles.optionText}>Cash on Delivery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.option,
              paymentMethod === "Card" && styles.optionActive,
            ]}
            onPress={() => setPaymentMethod("Card")}
          >
            <Ionicons
              name={
                paymentMethod === "Card"
                  ? "checkmark-circle"
                  : "ellipse-outline"
              }
              size={22}
              color={colors.primary}
            />
            <Text style={styles.optionText}>Credit / Debit Card</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.option,
              paymentMethod === "UPI" && styles.optionActive,
            ]}
            onPress={() => setPaymentMethod("UPI")}
          >
            <Ionicons
              name={
                paymentMethod === "UPI"
                  ? "checkmark-circle"
                  : "ellipse-outline"
              }
              size={22}
              color={colors.primary}
            />
            <Text style={styles.optionText}>UPI (Google Pay / PhonePe)</Text>
          </TouchableOpacity>
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.label}>Order Summary</Text>

          {cart.map((item) => (
            <View key={item.id} style={styles.summaryItem}>
              <Text style={styles.summaryText}>
                {item.name} × {item.quantity}
              </Text>
              <Text style={styles.summaryText}>
                ₹{item.price * (item.quantity || 1)}
              </Text>
            </View>
          ))}

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Subtotal</Text>
            <Text style={styles.summaryText}>₹{total}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Delivery</Text>
            <Text style={styles.summaryText}>Free</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalText}>Total</Text>
            <Text style={styles.totalText}>₹{total}</Text>
          </View>
        </View>

        {/* Confirm Button */}
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
          <Text style={styles.confirmText}>Confirm Order</Text>
        </TouchableOpacity>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 16,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: 16,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.textDark,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 10,
    height: 80,
    textAlignVertical: "top",
    color: colors.textDark,
    backgroundColor: "#F9FAFB",
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginVertical: 6,
  },
  optionActive: {
    backgroundColor: "#EAF3FF",
    borderColor: colors.primary,
    borderWidth: 1,
  },
  optionText: {
    fontSize: 15,
    color: colors.textDark,
    marginLeft: 10,
  },
  summaryItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  summaryText: {
    fontSize: 14,
    color: colors.textDark,
  },
  totalText: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 8,
  },
  confirmButton: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },
  confirmText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },
});
