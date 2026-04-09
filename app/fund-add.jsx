import FundAddScreen from "../screens/FundAddScreen";
import useFundAdd from "../hooks/useFundAdd";
import NoPermission from "./no-permission";

export default function FundAddPage() {
  const data = useFundAdd();

  if (!data.canView) return <NoPermission />;

  if (!data.razorpayProvider && !data.bankProvider) {
    return <NoPermission />;
  }

  return <FundAddScreen {...data} />;
}
