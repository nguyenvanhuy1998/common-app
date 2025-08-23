import { COLORS } from "@/constants";
import React from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";

const FullScreenLoader = () => (
  <View style={styles.container}>
    <ActivityIndicator size="large" color={COLORS.primary} />
  </View>
);
export default FullScreenLoader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
});
