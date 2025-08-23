import { FullScreenLoader, ThemedText } from "@/components/common";
import { UserCard } from "@/components/users";
import { COLORS, SIZES } from "@/constants";
import { useUsers } from "@/hooks/queries/useUsers";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";

const ProfileScreen = () => {
  const { data: users, isLoading, isError } = useUsers();

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (isError) {
    return (
      <View style={styles.container}>
        <ThemedText variant="subtitle" color="danger">
          Failed to fetch users.
        </ThemedText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ThemedText variant="h2" style={styles.title}>
        Users
      </ThemedText>
      <FlatList
        data={users}
        renderItem={({ item }) => <UserCard user={item} />}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  title: {
    paddingHorizontal: SIZES.spacing_base,
    paddingTop: SIZES.spacing_lg,
    paddingBottom: SIZES.spacing_sm,
  },
  listContent: {
    paddingHorizontal: SIZES.spacing_base,
    paddingBottom: SIZES.spacing_lg,
  },
});
