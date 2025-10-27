import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { useThemeContext } from "../context/ThemeContext";

interface Props {
  title: string;
  onPress: () => void;
  fullWidth?: boolean;
}

const ButtonPrimary = ({ title, onPress, fullWidth = true }: Props) => {
  const { theme } = useThemeContext();

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: theme.text,
          width: fullWidth ? "100%" : "auto",
        },
      ]}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 6,
  },
  text: {
    color: "#fff",
    fontFamily: "DMSans_700Bold",
    fontSize: 16,
  },
});

export default ButtonPrimary;
