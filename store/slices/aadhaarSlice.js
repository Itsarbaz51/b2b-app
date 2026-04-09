// store/slices/aadhaarSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { api } from "../../services/api";

const slice = createSlice({
  name: "aadhaar",
  initialState: {},
  reducers: {},
});

export default slice.reducer;

export const sendAadhaarOtp = (data) => async () => {
  const res = await api.post("/aadhaar/send-otp", data);
  return res.data;
};

export const verifyAadhaarOtp = (data) => async () => {
  const res = await api.post("/aadhaar/verify-otp", data);
  return res.data;
};
