import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Colors from "../../constants/Color";
import { Ionicons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import { useState } from "react";

export default function BalanceCard() {
  const [showBalance, setShowBalance] = useState(false);

  const toggleBalance = () => {
    setShowBalance(!showBalance);
  };

  const { currentUser } = useSelector((a) => a.auth);
  const user = currentUser?.data?.user;

  const wallets = user?.wallets || [];

  const getWallet = (type) => wallets.find((w) => w.walletType === type);

  const primaryWallet = getWallet("PRIMARY");
  const commissionWallet = getWallet("COMMISSION");

  const getAvailableBalance = (balance = 0, hold = 0) => {
    return Number(balance || 0) - Number(hold || 0);
  };

  return (
    <View style={styles.card}>
      {/* MAIN BALANCE */}
      <TouchableOpacity style={styles.balanceCard} onPress={toggleBalance}>
        <Text style={styles.balance}>
          {showBalance
            ? `₹ ${getAvailableBalance(
                primaryWallet?.balance,
                primaryWallet?.holdBalance,
              )}`
            : "₹ ••••"}
        </Text>

        <Ionicons
          name={showBalance ? "eye-off" : "eye"}
          size={18}
          color="#666"
          style={{ marginTop: 5 }}
        />
      </TouchableOpacity>

      {/* WALLET DETAILS */}
      <View style={styles.walletSection}>
        {/* PRIMARY */}
        <View style={styles.walletBox}>
          <View style={styles.walletRow}>
            <Text style={styles.label}>Primary</Text>
            <Text style={styles.amount}>
              ₹
              {getAvailableBalance(
                primaryWallet?.balance,
                primaryWallet?.holdBalance,
              )}
            </Text>
          </View>

          {Number(primaryWallet?.holdBalance) > 0 && (
            <View style={styles.walletRow}>
              <Text style={styles.holdLabel}>Hold</Text>
              <Text style={styles.holdAmount}>
                ₹{primaryWallet?.holdBalance}
              </Text>
            </View>
          )}
        </View>

        {/* COMMISSION */}
        <View style={styles.walletBox}>
          <View style={styles.walletRow}>
            <Text style={styles.label}>Commission</Text>
            <Text style={styles.amount}>
              ₹
              {getAvailableBalance(
                commissionWallet?.balance,
                commissionWallet?.holdBalance,
              )}
            </Text>
          </View>

          {Number(commissionWallet?.holdBalance) > 0 && (
            <View style={styles.walletRow}>
              <Text style={styles.holdLabel}>Hold</Text>
              <Text style={styles.holdAmount}>
                ₹{commissionWallet?.holdBalance}
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* ACTIONS */}
      <View style={styles.containerRow}>
        <TouchableOpacity style={styles.row}>
          <Ionicons name="add-circle" size={20} color={Colors.primary} />
          <Text style={styles.link}>Add Money</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.link}>Overview</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    margin: 16,
    elevation: 3,
  },

  balanceCard: {
    alignItems: "center",
    marginBottom: 16,
  },

  balance: {
    fontSize: 32,
    fontWeight: "700",
  },

  walletSection: {
    gap: 10,
    marginBottom: 16,
  },

  walletBox: {
    backgroundColor: "#f5f7fb",
    padding: 10,
    borderRadius: 10,
  },

  walletRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  label: {
    fontSize: 13,
    color: "#666",
  },

  amount: {
    fontSize: 14,
    fontWeight: "700",
  },

  holdLabel: {
    fontSize: 11,
    color: "red",
  },

  holdAmount: {
    fontSize: 11,
    color: "red",
  },

  containerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  link: {
    fontWeight: "700",
    fontSize: 13,
    color: Colors.primary,
  },
});
