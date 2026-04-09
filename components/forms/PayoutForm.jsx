import { View, Text, StyleSheet } from "react-native";
import InputField from "../ui/InputField";
import Button from "../ui/Button";
import DropdownField from "../ui/DropdownField";

export default function PayoutForm({
  form,
  errors,
  isVerified,
  beneficiaries,
  handleChange,
  onSubmit,
}) {
  return (
    <View style={styles.container}>
      {/* Transfer Mode */}
      <DropdownField
        label="Transfer Mode"
        value={form.transferMode}
        onChange={(v) => handleChange("transferMode", v)}
        options={[
          { label: "IMPS", value: "IMPS" },
          { label: "NEFT", value: "NEFT" },
          { label: "UPI", value: "UPI" },
        ]}
      />

      <InputField
        label="Mobile"
        value={form.mobile}
        onChangeText={(v) => handleChange("mobile", v)}
        error={errors.mobile}
      />

      <InputField
        label="Amount"
        value={form.amount}
        onChangeText={(v) => handleChange("amount", v)}
        error={errors.amount}
      />

      {form.transferMode === "UPI" ? (
        <InputField
          label="VPA"
          value={form.vpa}
          onChangeText={(v) => handleChange("vpa", v)}
          error={errors.vpa}
        />
      ) : (
        <>
          <InputField
            label="Account Number"
            value={form.accountNo}
            onChangeText={(v) => handleChange("accountNo", v)}
            error={errors.accountNo}
          />

          <InputField
            label="IFSC"
            value={form.ifscCode}
            onChangeText={(v) => handleChange("ifscCode", v)}
            error={errors.ifscCode}
          />
        </>
      )}

      <Button title="Send Payout" onPress={onSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
});
