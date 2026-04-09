import { useDispatch, useSelector } from "react-redux";
import {
  createPayout,
  checkPayoutStatus,
  checkPayoutBalance,
  clearPayoutError,
  clearPayoutSuccess,
} from "../store/slices/payoutSlice";

export default function usePayout() {
  const dispatch = useDispatch();
  const payout = useSelector((s) => s.payout);

  return {
    ...payout,

    handleCreatePayout: async (payload) => {
      return await dispatch(createPayout(payload));
    },

    handleCheckStatus: async (payload) => {
      return await dispatch(checkPayoutStatus(payload));
    },

    handleCheckBalance: async (payload) => {
      return await dispatch(checkPayoutBalance(payload));
    },

    clearError: () => dispatch(clearPayoutError()),
    clearSuccess: () => dispatch(clearPayoutSuccess()),
  };
}
