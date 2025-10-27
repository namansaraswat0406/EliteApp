import React from "react";
import { View, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useThemeContext } from "../context/ThemeContext";

interface Props {
  value: string;
  onChange: (text: string) => void;
  placeholder?: string;
}

const SearchBar = ({ value, onChange, placeholder = "Search eyewear..." }: Props) => {
  const { theme } = useThemeContext();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: theme.card,
        margin: 16,
        borderRadius: 12,
        paddingHorizontal: 12,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 4,
      }}
    >
      <Ionicons name="search" size={20} color={theme.text} style={{ marginRight: 8 }} />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#888"
        value={value}
        onChangeText={onChange}
        style={{
          flex: 1,
          paddingVertical: 10,
          color: theme.text,
          fontFamily: "DMSans_400Regular",
        }}
      />
    </View>
  );
};

export default SearchBar;
