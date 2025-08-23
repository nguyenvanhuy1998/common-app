import { COLORS, SIZES } from "@/constants";
import React from "react";
import { ColorValue, StyleSheet, Text, TextProps } from "react-native";

const variants = {
  // --- Headings ---
  h1: {
    fontSize: SIZES.font_h1,
    fontWeight: "700" as const,
  },
  h2: { fontSize: SIZES.font_h2, fontWeight: "700" as const },
  h3: { fontSize: SIZES.font_h3, fontWeight: "600" as const },

  // --- Content ---
  title: { fontSize: SIZES.font_title, fontWeight: "600" as const },
  subtitle: { fontSize: SIZES.font_subtitle, fontWeight: "500" as const },
  body: { fontSize: SIZES.font_body, fontWeight: "400" as const },
  caption: { fontSize: SIZES.font_caption, fontWeight: "400" as const },

  // --- Component-specific ---
  tabLabel: {
    fontSize: SIZES.font_small,
    marginTop: SIZES.spacing_sm,
  },
};

type ColorKeys = keyof typeof COLORS;
type VariantKeys = keyof typeof variants;

interface ThemedTextProps extends TextProps {
  variant?: VariantKeys;
  color?: ColorKeys | ColorValue;
  textAlign?: "left" | "center" | "right" | "justify";
  fontWeight?: "400" | "500" | "600" | "700";
}
const ThemedText = ({
  variant = "body",
  color = "text",
  textAlign,
  fontWeight,
  style,
  ...rest
}: ThemedTextProps) => {
  const textStyle = [
    styles.base,
    variants[variant],
    textAlign ? { textAlign } : {},
    fontWeight ? { fontWeight } : {},
    { color: COLORS[color as ColorKeys] || color },
    style,
  ];
  return <Text style={textStyle} {...rest} />;
};

export default ThemedText;

const styles = StyleSheet.create({
  base: {},
});
