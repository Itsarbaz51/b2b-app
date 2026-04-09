import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { checkAuth } from "../store/slices/authSlice";
import { usePermissions } from "./usePermission";
import { SERVICES } from "../utils/constants";

export default function useFundAdd() {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((s) => s.auth);

  const user = currentUser?.data?.user;

  const [method, setMethod] = useState(null);
  const [alert, setAlert] = useState(null);

  const primaryWallet = user?.wallets?.find((w) => w.walletType === "PRIMARY");

  const balance = Number(primaryWallet?.balance || 0);

  const { canView, canProcess, providers } = usePermissions(
    SERVICES.FUND_REQUEST,
  );

  const razorpayProvider = providers.find((p) => p.providerCode === "RAZORPAY");

  const bankProvider = providers.find(
    (p) => p.providerCode === "BANK_TRANSFER",
  );

  const refreshWallet = () => dispatch(checkAuth());

  return {
    balance,
    method,
    alert,
    canView,
    canProcess,
    razorpayProvider,
    bankProvider,
    setMethod,
    setAlert,
    refreshWallet,
  };
}
