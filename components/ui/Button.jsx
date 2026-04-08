import { Text, StyleSheet, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "../../constants/Color";

export default function Button({ title, onPress, loading }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <LinearGradient colors={Colors.gradient} style={styles.button}>
        <Text style={styles.text}>
          {loading ? "Loading..." : title}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  text: {
    color: "#fff",
    fontWeight: "600",
  },
});