import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../constants/Color";
import RazorpayForm from "../components/forms/RazorpayForm";
import BankTransferForm from "../components/forms/BankTransferForm";
import AlertMessage from "../components/ui/AlertMessage";
import { useRouter } from "expo-router";

export default function FundAddScreen({
  balance,
  method,
  alert,
  canProcess,
  razorpayProvider,
  bankProvider,
  setMethod,
  setAlert,
  refreshWallet,
}) {
  const router = useRouter();

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>

          <Text style={styles.title}>Add Funds</Text>

          <View style={{ width: 24 }} />
        </View>

        <Text style={styles.subtitle}>
          Add money using Razorpay or Bank Transfer
        </Text>

        {/* Wallet */}
        <View style={styles.card}>
          <View style={styles.row}>
            <Ionicons name="wallet" size={24} color={Colors.primary} />

            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Wallet Balance</Text>
              <Text style={styles.balance}>₹{balance.toFixed(2)}</Text>
            </View>

            <TouchableOpacity onPress={refreshWallet}>
              <Ionicons name="refresh" size={20} color={Colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Method Selection */}
        {!method && (
          <View style={styles.methodRow}>
            {razorpayProvider && (
              <TouchableOpacity
                style={[styles.methodCard, !canProcess && styles.disabledCard]}
                onPress={() => {
                  if (!canProcess) {
                    setAlert({
                      type: "warning",
                      message: "You are not allowed to perform this action",
                    });
                    return;
                  }
                  setMethod("razorpay");
                }}
              >
                <Ionicons
                  name="card"
                  size={30}
                  color={canProcess ? "blue" : "#aaa"}
                />
                <Text style={{ color: canProcess ? "#000" : "#aaa" }}>
                  Razorpay
                </Text>

                {!canProcess && (
                  <Text style={styles.notAllowedText}>Not allowed</Text>
                )}
              </TouchableOpacity>
            )}

            {bankProvider && (
              <TouchableOpacity
                style={[styles.methodCard, !canProcess && styles.disabledCard]}
                onPress={() => {
                  if (!canProcess) {
                    setAlert({
                      type: "warning",
                      message: "You are not allowed to perform this action",
                    });
                    return;
                  }
                  setMethod("bank");
                }}
              >
                <Ionicons
                  name="business"
                  size={30}
                  color={canProcess ? "green" : "#aaa"}
                />
                <Text style={{ color: canProcess ? "#000" : "#aaa" }}>
                  Bank Transfer
                </Text>

                {!canProcess && (
                  <Text style={styles.notAllowedText}>Not allowed</Text>
                )}
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Forms */}
        {method === "razorpay" && (
          <RazorpayForm
            onBack={() => setMethod(null)}
            onAlert={setAlert}
            provider={razorpayProvider}
          />
        )}

        {method === "bank" && (
          <BankTransferForm onBack={() => setMethod(null)} />
        )}
      </ScrollView>

      {/* Alert */}
      {alert && (
        <View style={styles.overlay}>
          <AlertMessage
            type={alert.type}
            title={alert.type === "success" ? "Success" : "Warning"}
            message={alert.message}
            onClose={() => setAlert(null)}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  headerRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
  },
  subtitle: {
    textAlign: "center",
    color: Colors.textSecondary,
    marginBottom: 15,
  },
  card: {
    width: "100%",
    backgroundColor: Colors.background,
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  label: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  balance: {
    fontSize: 18,
    fontWeight: "700",
  },
  methodRow: {
    flexDirection: "row",
    gap: 10,
    width: "100%",
  },
  methodCard: {
    flex: 1,
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
  },
  disabledCard: {
    opacity: 0.5,
  },
  notAllowedText: {
    fontSize: 10,
    color: "red",
    marginTop: 4,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: 20,
  },
});
