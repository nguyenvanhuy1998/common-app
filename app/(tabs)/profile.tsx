import { ThemedText } from "@/components/common";
import React from "react";
import { StyleSheet, View } from "react-native";

const ProfileScreen = () => {
  return (
    <View style={styles.container}>
      <ThemedText variant="h3">ProfileScreen</ThemedText>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
