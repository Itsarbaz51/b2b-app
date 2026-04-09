import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Button from "../components/ui/Button";

export default function InactiveScreen({ onRetry, onLogout, userData }) {
  const status = userData?.status || "UNKNOWN";

  const formatStatus = (status) => {
    if (status === "IN_ACTIVE") return "Inactive";
    if (status === "DELETE") return "Deleted";
    return status;
  };

  return (
    <View style={styles.container}>
      <Ionicons name="alert-circle" size={70} color="#ef4444" />

      <Text style={styles.title}>Account {formatStatus(status)}</Text>

      {userData?.deactivationReason && (
        <Text style={styles.reason}>Reason: {userData.deactivationReason}</Text>
      )}

      <Text style={styles.subtitle}>
        Your account is currently inactive.
        {"\n"}Please contact admin or try again.
      </Text>

      {/* Buttons */}
      <View style={styles.buttonRow}>
        <Button title="Refresh" onPress={onRetry} style={{ flex: 1 }} />
        <Button
          title="Logout"
          onPress={onLogout}
          style={{ flex: 1 }}
          variant="outline"
        />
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

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#ef4444",
    marginTop: 10,
  },

  reason: {
    fontSize: 14,
    color: "#999",
    marginTop: 5,
  },

  subtitle: {
    textAlign: "center",
    color: "#666",
    marginVertical: 15,
    lineHeight: 20,
  },

  buttonRow: {
    flexDirection: "row",
    gap: 10,
    width: "100%", // 🔥 important
  },
});
