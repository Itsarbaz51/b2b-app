import usePayout from "../../hooks/usePayout";
import useAddPayout from "../../hooks/usePayoutAdd";
import { usePermissions } from "../../hooks/usePermission";
import AddPayoutScreen from "../../screens/PayoutScreen";
import { SERVICES } from "../../utils/constants";
import NoPermission from "../no-permission";

export default function Payout() {
  const form = useAddPayout(); // 🧠 form logic
  const payout = usePayout(); // 🔌 API

  const { canView, canProcess } = usePermissions(SERVICES.PAYOUT);

  // ❌ no view permission
  if (!canView) return <NoPermission />;

  // 🔥 submit handler
  const handleSubmit = async () => {
    if (!form.validate()) return;

    try {
      await payout.handleCreatePayout(form.form);
      form.setForm({
        transferMode: "IMPS",
        accountNo: "",
        ifscCode: "",
        beneficiaryName: "",
        mobile: "",
        amount: "",
        vpa: "",
        beneficiaryId: "",
      });
    } catch (err) {}
  };

  return (
    <AddPayoutScreen
      {...form}
      {...payout}
      canProcess={canProcess}
      onSubmit={handleSubmit}
    />
  );
}
