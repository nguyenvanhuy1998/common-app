import { ThemedText } from "@/components/common";
import React from "react";
import { StyleSheet, View } from "react-native";

const DocumentsScreen = () => {
  return (
    <View style={styles.container}>
      <ThemedText variant="h3">DocumentsScreen</ThemedText>
    </View>
  );
};

export default DocumentsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
