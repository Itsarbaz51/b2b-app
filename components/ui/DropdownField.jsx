import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";

export const DropdownField = ({
  label,
  name,
  required = true,
  icon: Icon,
  value,
  onChange,
  options = [],
  error,
  placeholder = "Select an option",
  disabled = false,
}) => {
  const [visible, setVisible] = useState(false);

  const selectedItem = options.find((item) => item.id === value);

  return (
    <View style={styles.container}>
      {/* Label */}
      <Text style={styles.label}>
        {label} {required && <Text style={styles.required}>*</Text>}
      </Text>

      {/* Dropdown Button */}
      <TouchableOpacity
        style={[
          styles.dropdown,
          error && styles.errorBorder,
          disabled && styles.disabled,
        ]}
        onPress={() => !disabled && setVisible(true)}
      >
        {/* Left Icon */}
        {Icon && (
          <View style={styles.icon}>
            <Icon size={18} color="#9CA3AF" />
          </View>
        )}

        {/* Selected Value */}
        <Text style={[styles.text, !selectedItem && { color: "#9CA3AF" }]}>
          {selectedItem ? selectedItem.label : placeholder}
        </Text>

        {/* Right Icon */}
        <Ionicons name="chevron-down" size={18} color="#9CA3AF" />
      </TouchableOpacity>

      {/* Modal Dropdown */}
      <Modal visible={visible} transparent animationType="slide">
        <TouchableOpacity
          style={styles.overlay}
          onPress={() => setVisible(false)}
        >
          <View style={styles.modal}>
            <FlatList
              data={options}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => {
                    onChange({ target: { name, value: item.id } });
                    setVisible(false);
                  }}
                >
                  <Text style={styles.optionText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Error */}
      {error && (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={14} color="red" />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6,
  },

  required: {
    color: "red",
  },

  dropdown: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F9FAFB",
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },

  icon: {
    marginRight: 8,
  },

  text: {
    flex: 1,
    fontSize: 14,
    color: "#111827",
  },

  errorBorder: {
    borderColor: "red",
  },

  disabled: {
    backgroundColor: "#E5E7EB",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },

  modal: {
    backgroundColor: "white",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: "50%",
  },

  option: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  optionText: {
    fontSize: 16,
  },

  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },

  errorText: {
    color: "red",
    fontSize: 12,
    marginLeft: 4,
  },
});
