import { View, ScrollView } from "react-native";
import AddPayoutForm from "../components/forms/PayoutForm";
import useAddPayout from "../hooks/usePayoutAdd";
import usePayout from "../hooks/usePayout";

export default function AddPayoutScreen() {
  const payout = usePayout();
  const formHook = useAddPayout();

  const handleSubmit = async () => {
    if (!formHook.validate()) return;

    await payout.handleCreatePayout(formHook.form);
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={{ padding: 16 }}>
        <AddPayoutForm {...formHook} onSubmit={handleSubmit} />
      </ScrollView>
    </View>
  );
}
