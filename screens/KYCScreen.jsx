import { View, Text, StyleSheet } from "react-native";
import { useState } from "react";
import Button from "../components/ui/Button";
import InputField from "../components/ui/InputField";
import AadhaarModal from "../components/forms/AadhaarForm";
import usePan from "../hooks/usePan";
import useKYC from "../hooks/useKYC";
import { pickImage, openCamera } from "../utils/filePicker";

export default function KYCScreen() {
  const { verifyPAN } = usePan();
  const { submitKYC } = useKYC();

  const [showAadhaar, setShowAadhaar] = useState(false);

  const [form, setForm] = useState({
    pan: "",
    aadhaar: "",
    firstName: "",
  });

  const [photo, setPhoto] = useState(null);

  const handlePan = async () => {
    const res = await verifyPAN({ panNumber: form.pan });

    const name = res.name.split(" ");
    setForm({
      ...form,
      firstName: name[0],
    });
  };

  const handleAadhaar = (data) => {
    setForm({
      ...form,
      firstName: data.name,
    });
  };

  const handleSubmit = async () => {
    const fd = new FormData();
    Object.keys(form).forEach((k) => fd.append(k, form[k]));

    if (photo) {
      fd.append("photo", {
        uri: photo.uri,
        name: "photo.jpg",
        type: "image/jpeg",
      });
    }

    await submitKYC(fd);
  };

  return (
    <View>
      <Text>KYC</Text>

      <InputField
        label="PAN"
        value={form.pan}
        onChange={(v) => setForm({ ...form, pan: v })}
      />

      <Button title="Verify PAN" onPress={handlePan} />

      <InputField
        label="Aadhaar"
        value={form.aadhaar}
        onChange={(v) => setForm({ ...form, aadhaar: v })}
      />

      <Button title="Verify Aadhaar" onPress={() => setShowAadhaar(true)} />

      <Button
        title="Capture Selfie"
        onPress={async () => {
          const img = await openCamera();
          setPhoto(img);
        }}
      />

      <Button title="Submit KYC" onPress={handleSubmit} />

      <AadhaarModal
        visible={showAadhaar}
        aadhaar={form.aadhaar}
        onClose={() => setShowAadhaar(false)}
        onSuccess={handleAadhaar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },

  back: {
    marginTop: 10,
    color: "#2563eb",
  },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
});
