import { View, Text, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const InputField = ({
  label,
  name,
  placeholder,
  required = true,
  value,
  onChange,
  error,
  maxLength,
  keyboardType,
  icon,
}) => {
  return (
    <View style={styles.container}>
      {/* Label */}
      <Text style={styles.label}>
        {label} {required && <Text style={styles.required}>*</Text>}
      </Text>

      {/* Input Box */}
      <View style={styles.inputWrapper}>
        {icon && (
          <Ionicons name={icon} size={18} color="#94a3b8" style={styles.icon} />
        )}

        <TextInput
          style={[
            styles.input,
            icon && { paddingLeft: 40 },
            error && styles.errorBorder,
          ]}
          placeholder={placeholder}
          value={value}
          onChangeText={onChange}
          maxLength={maxLength}
          keyboardType={keyboardType || "default"}
          placeholderTextColor="#94a3b8"
        />
      </View>

      {/* Error */}
      {error && (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle" size={14} color="#EF4444" />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
    </View>
  );
};

export default InputField;

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6,
  },

  required: {
    color: "#EF4444",
  },

  inputWrapper: {
    position: "relative",
  },

  icon: {
    position: "absolute",
    left: 12,
    top: 14,
    zIndex: 1,
  },

  input: {
    width: "100%",
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: "#F8FAFC",
    borderWidth: 2,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    fontSize: 14,
    color: "#0F172A",
  },

  errorBorder: {
    borderColor: "#EF4444",
  },

  errorRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: 4,
  },

  errorText: {
    color: "#EF4444",
    fontSize: 12,
  },
});
