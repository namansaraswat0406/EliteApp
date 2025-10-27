import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useThemeContext } from "../context/ThemeContext";

interface Props {
  title?: string;
  showBack?: boolean;
  onBackPress?: () => void;
}

const Header = ({ title = "Elite Vision Care", showBack, onBackPress }: Props) => {
  const { theme } = useThemeContext();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: theme.background,
        borderBottomWidth: 1,
        borderBottomColor: "#E0E0E0",
      }}
    >
      {showBack ? (
        <TouchableOpacity onPress={onBackPress}>
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </TouchableOpacity>
      ) : (
        <Ionicons name="glasses-outline" size={26} color={theme.text} />
      )}
      <Text style={{ fontFamily: "DMSans_700Bold", fontSize: 18, color: theme.text }}>
        {title}
      </Text>
      <View style={{ width: 26 }} />
    </View>
  );
};

export default Header;
