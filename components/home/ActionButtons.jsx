import { View, Text, StyleSheet } from "react-native";

export default function ActionButtons() {
  const actions = ["ADD FUND", "RECHARGE", "BILL PAY"];

  return (
    <View style={styles.container}>
      {actions.map((item) => (
        <View key={item} style={styles.item}>
          <View style={styles.icon}>
            <Text style={{ color: "#fff" }}>ICON</Text>
          </View>
          <Text style={styles.text}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    margin: 12,
    borderRadius: 20,
    padding: 15,
  },
  item: {
    alignItems: "center",
  },
  icon: {
    backgroundColor: "#4F46E5",
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 5,
  },
  text: {
    fontSize: 11,
  },
});