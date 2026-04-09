import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../constants/Color";
import Button from "../components/ui/Button";

export default function NoPermissionScreen({ onRetry, onLogout }) {
  return (
    <View style={styles.container}>
      {/* Icon */}
      <View style={styles.iconBox}>
        <Ionicons name="lock-closed" size={60} color={Colors.primary} />
      </View>

      {/* Title */}
      <Text style={styles.title}>Access Restricted</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        You don’t have permission to access this feature.
        {"\n"}Please contact admin or try again later.
      </Text>

      {/* Buttons */}
      <View style={styles.buttonRow}>
        {onRetry && (
          <Button
            title="Retry"
            onPress={onRetry}
            style={styles.btn}
            icon={<Ionicons name="refresh" size={16} color="#fff" />}
          />
        )}

        {onLogout && (
          <Button
            title="Logout"
            onPress={onLogout}
            style={styles.btn}
            icon={<Ionicons name="log-out-outline" size={16} color="#fff" />}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },

  iconBox: {
    backgroundColor: "#eef2ff",
    padding: 22,
    borderRadius: 60,
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.textPrimary,
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 20,
  },

  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },

  btn: {
    minWidth: 120,
  },
});
