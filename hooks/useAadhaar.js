// hooks/useAadhaar.js
import { useDispatch } from "react-redux";
import {
  sendAadhaarOtp,
  verifyAadhaarOtp,
} from "../store/slices/aadhaarSlice";

export default function useAadhaar() {
  const dispatch = useDispatch();

  return {
    sendOtp: (d) => dispatch(sendAadhaarOtp(d)),
    verifyOtp: (d) => dispatch(verifyAadhaarOtp(d)),
  };
}