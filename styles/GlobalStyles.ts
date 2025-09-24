import { StyleSheet } from "react-native";

export const COLORS = {
  primary: "#2563eb",
  secondary: "#6b7280",
  background: "#f3f4f6",
  text: "#111827",
  white: "#ffffff",
  border: "#ccc",
};

export const FONT_SIZES = {
  small: 14,
  medium: 16,
  large: 18,
  title: 24,
};

export const SPACING = {
  sm: 8,
  md: 16,
  lg: 32,
};

export const CONTAINER_STYLES = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
    padding: SPACING.md,
  },
});
