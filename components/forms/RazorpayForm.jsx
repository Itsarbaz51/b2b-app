import "react-native-get-random-values";
import { View, Text, StyleSheet } from "react-native";
import RazorpayCheckout from "react-native-razorpay";
import { useState } from "react";
import InputField from "../ui/InputField";
import Button from "../ui/Button";
import { v4 as uuidv4 } from "uuid";
import useFund from "../../hooks/useFund";

export default function RazorpayForm({ onBack, onAlert, provider }) {
  const [amount, setAmount] = useState("");
  const [amountError, setAmountError] = useState("");
  const [loading, setLoading] = useState(false);
  const [idempotencyKey] = useState(uuidv4());

  const { handleCreateFund, handleVerifyFund } = useFund();

  const handlePayment = async () => {
    if (!amount) {
      setAmountError("Amount is required");
      return;
    }

    if (isNaN(amount) || Number(amount) <= 0) {
      setAmountError("Enter valid amount");
      return;
    }

    if (!provider?.serviceProviderMappingId) {
      onAlert({
        type: "error",
        message: "Service not available",
      });
      return;
    }

    try {
      setLoading(true);

      const res = await handleCreateFund({
        amount: Number(amount) * 100,
        serviceProviderMappingId: provider.serviceProviderMappingId,
        idempotencyKey,
      });

      const data = res?.data;

      if (!data) {
        throw new Error("Order creation failed");
      }

      const options = {
        key: data.key,
        amount: data.amount,
        currency: "INR",
        name: "Wallet Topup",
        description: "Add funds to wallet",
        order_id: data.orderId,
        theme: { color: "#2563EB" },
      };

      RazorpayCheckout.open(options)
        .then(async (response) => {
          const verifyRes = await handleVerifyFund({
            transactionId: data.transactionId,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_signature: response.razorpay_signature,
            serviceProviderMappingId: provider.serviceProviderMappingId,
          });

          if (verifyRes?.status === "SUCCESS") {
            onAlert({
              type: "success",
              message: "Payment successful",
            });
            onBack();
          } else {
            throw new Error("Verification failed");
          }
        })
        .catch(async (err) => {
          await handleVerifyFund({
            transactionId: data.transactionId,
            action: "FAILED",
            reason: err?.description || "Payment failed",
            serviceProviderMappingId: provider.serviceProviderMappingId,
          });

          onAlert({
            type: "error",
            message: "Payment failed",
          });
        });
    } catch (err) {
      console.log(err);

      onAlert({
        type: "error",
        message: err?.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.box}>
      <Text style={styles.back} onPress={onBack}>
        ← Change Method
      </Text>

      <InputField
        label="Amount"
        placeholder="Enter amount"
        value={amount}
        onChange={(val) => {
          setAmount(val);
          if (amountError) setAmountError("");
        }}
        keyboardType="numeric"
        icon="cash-outline"
        error={amountError}
      />

      <Button title="Pay Now" onPress={handlePayment} loading={loading} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    marginTop: 20,
    width: "100%",
  },

  back: {
    color: "#2563eb",
    marginBottom: 10,
    fontWeight: "500",
  },
});
