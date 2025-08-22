import React from "react";
import { StyleSheet, Text, View } from "react-native";

const ActivityScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ActivityScreen</Text>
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
