import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";

export default function BankTransferForm({ onBack }) {
  const [amount, setAmount] = useState("");
  const [rrn, setRrn] = useState("");
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync();

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (!amount || !rrn || !image) {
      return alert("All fields required");
    }

    alert("Request submitted");
  };

  return (
    <View style={styles.box}>
      <Text style={styles.back} onPress={onBack}>
        ← Change Method
      </Text>

      <TextInput
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        style={styles.input}
      />

      <TextInput
        placeholder="RRN"
        value={rrn}
        onChangeText={setRrn}
        style={styles.input}
      />

      <TouchableOpacity style={styles.upload} onPress={pickImage}>
        <Text>Select Receipt</Text>
      </TouchableOpacity>

      {image && <Image source={{ uri: image }} style={{ height: 100 }} />}

      <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
        <Text style={{ color: "#fff" }}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  box: { marginTop: 20 },

  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },

  btn: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  upload: {
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
  },

  back: {
    color: "#2563eb",
    marginBottom: 10,
  },
});
