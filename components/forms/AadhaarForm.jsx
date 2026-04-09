// components/modals/AadhaarModal.jsx
import { Modal, View, TextInput, Text } from "react-native";
import { useState } from "react";
import Button from "../ui/Button";
import useAadhaar from "../../hooks/useAadhaar";

export default function AadhaarForm({ visible, aadhaar, onClose, onSuccess }) {
  const { sendOtp, verifyOtp } = useAadhaar();

  const [otp, setOtp] = useState("");
  const [ref, setRef] = useState(null);

  const send = async () => {
    const res = await sendOtp({ aadhaarNumber: aadhaar });
    setRef(res.referenceId);
  };

  const verify = async () => {
    const res = await verifyOtp({ otp, referenceId: ref });
    if (res.status === "VALID") {
      onSuccess(res);
      onClose();
    }
  };

  return (
    <Modal visible={visible} transparent>
      <View style={{ flex: 1, justifyContent: "center" }}>
        <Text>Aadhaar OTP</Text>
        <Button title="Send OTP" onPress={send} />
        <TextInput value={otp} onChangeText={setOtp} />
        <Button title="Verify" onPress={verify} />
      </View>
    </Modal>
  );
}
