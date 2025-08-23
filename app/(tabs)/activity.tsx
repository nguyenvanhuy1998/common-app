import { ThemedText } from "@/components/common";
import React from "react";
import { StyleSheet, View } from "react-native";

const ActivityScreen = () => {
  return (
    <View style={styles.container}>
      <ThemedText variant="h3">ActivityScreen</ThemedText>
    </View>
  );
};

export default ActivityScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
