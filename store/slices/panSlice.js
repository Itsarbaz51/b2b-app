// store/slices/panSlice.js
import { api } from "../../services/api";

export const verifyPan = (data) => async () => {
  const res = await api.post("/pan/verify", data);
  return res.data;
};