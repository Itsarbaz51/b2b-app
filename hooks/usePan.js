// hooks/usePan.js
import { useDispatch } from "react-redux";
import { verifyPan } from "../store/slices/panSlice";

export default function usePan() {
  const dispatch = useDispatch();

  return {
    verifyPAN: (data) => dispatch(verifyPan(data)),
  };
}