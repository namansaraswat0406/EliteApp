import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { categories } from "../data/categories";
import { useThemeContext } from "../context/ThemeContext";

interface Props {
  selected: string;
  onSelect: (category: string) => void;
}

const CategoryTabs = ({ selected, onSelect }: Props) => {
  const { theme } = useThemeContext();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, marginBottom: 10 }}
    >
      {categories.map(c => (
        <TouchableOpacity
          key={c.id}
          onPress={() => onSelect(c.title)}
          style={{
            backgroundColor:
              selected === c.title ? theme.text : theme.card,
            paddingVertical: 8,
            paddingHorizontal: 14,
            borderRadius: 20,
            marginRight: 8,
          }}
        >
          <Text
            style={{
              color: selected === c.title ? "#fff" : theme.text,
              fontFamily: "DMSans_400Regular",
            }}
          >
            {c.title}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default CategoryTabs;
