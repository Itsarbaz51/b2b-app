import { useDispatch, useSelector } from "react-redux";
import { kycSubmit } from "../store/slices/kycSlice";

export default function useKYC() {
  const dispatch = useDispatch();
  const state = useSelector((s) => s.kyc);

  return {
    ...state,
    submitKYC: (data) => dispatch(kycSubmit(data)),
  };
}
