import React, { createContext, useContext, useState, ReactNode } from "react";
import { colors } from "../theme/colors";

interface Theme {
  mode: "light" | "dark";
  background: string;
  text: string;
  card: string;
}

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setMode] = useState<"light" | "dark">("light");

  const toggleTheme = () => setMode(prev => (prev === "light" ? "dark" : "light"));

  const theme: Theme = {
    mode,
    background: mode === "light" ? colors.background : "#0A192F",
    text: mode === "light" ? colors.textPrimary : "#F0F0F0",
    card: mode === "light" ? colors.cardBackground : "#1E2A47",
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useThemeContext must be used within ThemeProvider");
  return context;
};
