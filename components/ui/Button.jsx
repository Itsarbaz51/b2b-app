import {
  Text,
  StyleSheet,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "../../constants/Color";

export default function Button({
  title,
  onPress,
  loading = false,
  disabled = false,
  style,
  variant = "filled", // filled | outline | ghost
  icon,
}) {
  const isDisabled = loading || disabled;

  // 🔹 OUTLINE BUTTON
  if (variant === "outline") {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        style={[styles.outlineBtn, isDisabled && styles.disabled, style]}
      >
        {loading ? (
          <ActivityIndicator size="small" color={Colors.primary} />
        ) : (
          <View style={styles.row}>
            {icon && icon}
            <Text style={styles.outlineText}>{title}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  }

  // 🔹 GHOST BUTTON
  if (variant === "ghost") {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        style={[styles.ghostBtn, style]}
      >
        <Text style={styles.ghostText}>{title}</Text>
      </TouchableOpacity>
    );
  }

  // 🔹 FILLED (DEFAULT)
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      style={[style, isDisabled && { opacity: 0.7 }]}
    >
      <LinearGradient colors={Colors.gradient} style={styles.button}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <View style={styles.row}>
            {icon && icon}
            <Text style={styles.text}>{title}</Text>
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  text: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },

  outlineBtn: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
  },

  outlineText: {
    color: "#333",
    fontWeight: "600",
    fontSize: 15,
  },

  ghostBtn: {
    paddingVertical: 10,
    alignItems: "center",
  },

  ghostText: {
    color: Colors.primary,
    fontWeight: "600",
  },

  disabled: {
    opacity: 0.6,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
});