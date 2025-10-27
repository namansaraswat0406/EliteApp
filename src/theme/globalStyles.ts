import { Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export const spacing = {
  s: 8,
  m: 16,
  l: 24,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const layout = {
  screenPadding: spacing.m,
  cardWidth: width / 2 - spacing.l,
};

export const typography = {
  h1: {
    fontSize: 22,
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: 18,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 14,
    fontWeight: "400" as const,
  },
};
