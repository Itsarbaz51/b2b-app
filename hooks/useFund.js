import { useDispatch, useSelector } from "react-redux";
import {
  createFundRequest,
  verifyFundRequest,
  checkStatus,
  clearFundError,
  clearFundSuccess,
} from "../store/slices/fundSlice";

export default function useFund() {
  const dispatch = useDispatch();
  const fund = useSelector((state) => state.fund);

  return {
    ...fund,

    // 🔥 Create Fund Request
    handleCreateFund: async (payload) => {
      console.log(payload);

      try {
        const res = await dispatch(createFundRequest(payload));
        return res;
      } catch (err) {
        throw err;
      }
    },

    // 🔥 Verify Payment
    handleVerifyFund: async (payload) => {
      try {
        const res = await dispatch(verifyFundRequest(payload));
        return res;
      } catch (err) {
        throw err;
      }
    },

    // 🔥 Check Status
    handleCheckStatus: async (payload) => {
      try {
        const res = await dispatch(checkStatus(payload));
        return res;
      } catch (err) {
        throw err;
      }
    },

    // 🔥 Clear states
    clearError: () => dispatch(clearFundError()),
    clearSuccess: () => dispatch(clearFundSuccess()),
  };
}
