import { View, Text, StyleSheet } from "react-native";

export default function Transactions() {
  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.title}>TRANSACTIONS</Text>
        <Text style={styles.link}>VIEW MORE</Text>
      </View>

      {[
        { title: "FUND ADD", amount: "+₹1000", color: "green" },
        { title: "PAYOUT", amount: "-₹500", color: "red" },
      ].map((tx, i) => (
        <View key={i} style={styles.row}>
          <View style={styles.icon}>
            <Text style={{ color: "#fff" }}>ICON</Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text>{tx.title}</Text>
            <Text style={styles.date}>DATE AND TIME</Text>
          </View>

          <Text style={{ color: tx.color }}>{tx.amount}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginTop: 10,
  },
  title: {
    fontWeight: "600",
    fontSize: 12,
  },
  link: {
    color: "#2563EB",
    fontSize: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  icon: {
    backgroundColor: "#4F46E5",
    width: 45,
    height: 45,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  date: {
    fontSize: 11,
    color: "#888",
  },
});