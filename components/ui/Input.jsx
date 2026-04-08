import {
  TextInput,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from "react-native";
import { useState } from "react";
import Colors from "../../constants/Color";
import { Ionicons } from "@expo/vector-icons";

export default function Input({
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  error,
}) {
  const [show, setShow] = useState(false);

  return (
    <View style={styles.wrapper}>
      <View style={styles.inputContainer}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={Colors.textSecondary}
          secureTextEntry={secureTextEntry && !show}
          style={styles.input}
        />

        {/* 👁 Password Toggle */}
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setShow(!show)}>
            <Ionicons
              name={show ? "eye-off" : "eye"}
              size={20}
              color={Colors.textSecondary}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* 🔴 Error */}
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 15,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
  },

  input: {
    flex: 1,
    color: Colors.textPrimary,
    paddingVertical: 14,
    outlineStyle: "none",
  },

  error: {
    color: "red",
    marginTop: 5,
    fontSize: 12,
  },
});
