import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  Dimensions,
  StyleSheet,
} from "react-native";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width / 2 - 24;

const allProducts = [
  {
    id: "1",
    name: "Ray-Ban Classic Aviator",
    price: 1599,
    image: "https://picsum.photos/300/200?1",
    category: "Sunglasses",
  },
  {
    id: "2",
    name: "Oakley Sports Vision",
    price: 2399,
    image: "https://picsum.photos/300/200?2",
    category: "Sunglasses",
  },
  {
    id: "3",
    name: "Urban Round Frames",
    price: 1299,
    image: "https://picsum.photos/300/200?3",
    category: "Eyeglasses",
  },
  {
    id: "4",
    name: "Blue Shield Spectacles",
    price: 999,
    image: "https://picsum.photos/300/200?4",
    category: "Eyeglasses",
  },
  {
    id: "5",
    name: "Kids Cartoon Glasses",
    price: 799,
    image: "https://picsum.photos/300/200?5",
    category: "Kids",
  },
];

export default function HomeScreen({ navigation }: any) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchText, setSearchText] = useState("");

  const filteredProducts = allProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Elite Vision Care 👓</Text>

      {/* Search Bar */}
      <TextInput
        placeholder="Search eyewear..."
        placeholderTextColor="#999"
        style={styles.searchInput}
        value={searchText}
        onChangeText={setSearchText}
      />

      {/* Category Buttons */}
      <View style={styles.categoryContainer}>
        {["All", "Eyeglasses", "Sunglasses", "Kids"].map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryButton,
              selectedCategory === cat && styles.categoryButtonActive,
            ]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === cat && styles.categoryTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Product Grid */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("ProductDetails", { product: item })}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.price}>₹{item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  headerText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#004CFF",
    textAlign: "center",
  },
  searchInput: {
    backgroundColor: "#F4F6F8",
    borderRadius: 12,
    padding: 12,
    marginTop: 16,
    fontSize: 16,
  },
  categoryContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 16,
  },
  categoryButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    backgroundColor: "#E9EEFF",
    borderRadius: 20,
  },
  categoryButtonActive: {
    backgroundColor: "#004CFF",
  },
  categoryText: {
    color: "#004CFF",
    fontWeight: "500",
  },
  categoryTextActive: {
    color: "#fff",
  },
  row: {
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    width: CARD_WIDTH,
    marginBottom: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    padding: 8,
  },
  image: {
    width: "100%",
    height: 120,
    borderRadius: 12,
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#001D4A",
    marginTop: 8,
  },
  price: {
    fontSize: 13,
    fontWeight: "500",
    color: "#004CFF",
    marginTop: 2,
  },
});
