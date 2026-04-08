import { View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function BottomNav() {
  return (
    <View style={styles.nav}>
      <Ionicons name="home" size={22} />
      <Ionicons name="compass-outline" size={22} />
      <Ionicons name="cart-outline" size={22} />
      <Ionicons name="notifications-outline" size={22} />
      <Ionicons name="person-outline" size={22} />
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    height: 60,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
});