// components/forms/ForgotCredentialsForm.js

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useState } from "react";

export default function ForgotCredentialsForm({ onSubmit, loading }) {
  const [email, setEmail] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reset Password & PIN</Text>

      <TextInput
        placeholder="Enter Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity style={styles.btn} onPress={() => onSubmit(email)}>
        <Text style={styles.btnText}>
          {loading ? "Sending..." : "Send Reset Link"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 18, fontWeight: "bold" },
  input: {
    borderWidth: 1,
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
  },
  btn: {
    marginTop: 15,
    backgroundColor: "blue",
    padding: 12,
    borderRadius: 8,
  },
  btnText: { color: "#fff", textAlign: "center" },
});
