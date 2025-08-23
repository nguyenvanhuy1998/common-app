import { User } from "@/services/api";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "../common";
import { COLORS, SIZES } from "@/constants";

// Component để render mỗi item trong danh sách
const UserCard = ({ user }: { user: User }) => (
  <View style={styles.card}>
    <ThemedText variant="subtitle">{user.name}</ThemedText>
    <ThemedText variant="caption" color="textSecondary">
      {user.email}
    </ThemedText>
  </View>
);
export default UserCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    padding: SIZES.spacing_md,
    borderRadius: SIZES.radius_md,
    marginBottom: SIZES.spacing_sm,
    borderWidth: 1,
    borderColor: COLORS.gray100,
  },
});
