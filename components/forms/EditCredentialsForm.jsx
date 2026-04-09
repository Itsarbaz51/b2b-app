// components/forms/EditCredentialsForm.js

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useState } from "react";

export default function EditCredentialsForm({
  type,
  onSubmit,
  onClose,
  loading,
}) {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
    currentTransactionPin: "",
    newTransactionPin: "",
    confirmNewTransactionPin: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (key, value) => {
    if (key.toLowerCase().includes("pin")) {
      value = value.replace(/[^0-9]/g, "");
    }

    setForm({ ...form, [key]: value });
  };

  const validate = () => {
    let err = {};

    if (!form.currentPassword) {
      err.currentPassword = "Current password required";
    }

    if (type === "password") {
      if (!form.newPassword || form.newPassword.length < 8) {
        err.newPassword = "Min 8 chars required";
      }

      if (form.newPassword !== form.confirmNewPassword) {
        err.confirmNewPassword = "Passwords do not match";
      }
    }

    if (type === "pin") {
      if (!form.currentTransactionPin) {
        err.currentTransactionPin = "Current PIN required";
      }

      if (form.newTransactionPin.length < 4) {
        err.newTransactionPin = "Min 4 digits";
      }

      if (form.newTransactionPin !== form.confirmNewTransactionPin) {
        err.confirmNewTransactionPin = "PIN mismatch";
      }
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const payload = {
      currentPassword: form.currentPassword,
    };

    if (type === "password") {
      payload.newPassword = form.newPassword;
      payload.confirmNewPassword = form.confirmNewPassword;
    }

    if (type === "pin") {
      payload.currentTransactionPin = form.currentTransactionPin;
      payload.newTransactionPin = form.newTransactionPin;
      payload.confirmNewTransactionPin = form.confirmNewTransactionPin;
    }

    onSubmit(payload);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {type === "password" ? "Change Password" : "Change PIN"}
      </Text>

      <TextInput
        placeholder="Current Password"
        secureTextEntry
        style={styles.input}
        onChangeText={(v) => handleChange("currentPassword", v)}
      />
      {errors.currentPassword && (
        <Text style={styles.error}>{errors.currentPassword}</Text>
      )}

      {type === "password" && (
        <>
          <TextInput
            placeholder="New Password"
            secureTextEntry
            style={styles.input}
            onChangeText={(v) => handleChange("newPassword", v)}
          />
          {errors.newPassword && (
            <Text style={styles.error}>{errors.newPassword}</Text>
          )}

          <TextInput
            placeholder="Confirm Password"
            secureTextEntry
            style={styles.input}
            onChangeText={(v) => handleChange("confirmNewPassword", v)}
          />
        </>
      )}

      {type === "pin" && (
        <>
          <TextInput
            placeholder="Current PIN"
            keyboardType="number-pad"
            style={styles.input}
            maxLength={6}
            onChangeText={(v) => handleChange("currentTransactionPin", v)}
          />

          <TextInput
            placeholder="New PIN"
            keyboardType="number-pad"
            style={styles.input}
            maxLength={6}
            onChangeText={(v) => handleChange("newTransactionPin", v)}
          />

          <TextInput
            placeholder="Confirm PIN"
            keyboardType="number-pad"
            style={styles.input}
            maxLength={6}
            onChangeText={(v) => handleChange("confirmNewTransactionPin", v)}
          />
        </>
      )}

      <View style={styles.row}>
        <TouchableOpacity style={styles.cancel} onPress={onClose}>
          <Text>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
          <Text style={styles.btnText}>
            {loading ? "Updating..." : "Update"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  input: {
    borderWidth: 1,
    padding: 10,
    marginTop: 10,
    borderRadius: 8,
  },
  row: { flexDirection: "row", justifyContent: "space-between", marginTop: 15 },
  btn: { backgroundColor: "blue", padding: 12, borderRadius: 8 },
  btnText: { color: "#fff" },
  cancel: { padding: 12 },
  error: { color: "red", fontSize: 12 },
});
