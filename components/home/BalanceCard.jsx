import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Colors from "../../constants/Color";
import { Ionicons } from "@expo/vector-icons";

export default function BalanceCard() {
  return (
    <View style={styles.card}>
      <View style={styles.balanceCard}>
        <Text style={styles.rupeeIcon}>₹</Text>
        <Text style={styles.balance}> ••••</Text>
      </View>

      <View style={styles.containerRow}>
        {/* LEFT */}
        <TouchableOpacity style={styles.row}>
          <Ionicons name="add-circle" size={20} />
          <Text style={styles.link}>Add Money</Text>
        </TouchableOpacity>

        {/* RIGHT */}
        <TouchableOpacity>
          <Text style={styles.link}>Overview</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 20,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
  },
  balanceCard: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 35,
    borderRadius: 10,
  },

  rupeeIcon: {
    fontSize: 30,
    fontWeight: "700",
  },

  balance: {
    fontSize: 45,
    fontWeight: "700",
  },

  // main row (left-right)
  containerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  // icon + text row
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  link: {
    fontWeight: "700",
    fontSize: 13,
  },
});
