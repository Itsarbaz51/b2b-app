// store/slices/kycSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { api } from "../../services/api";

const initialState = {
  kycDetail: null,
  isLoading: false,
  error: null,
};

const slice = createSlice({
  name: "kyc",
  initialState,
  reducers: {
    request: (s) => {
      s.isLoading = true;
    },
    success: (s, a) => {
      s.isLoading = false;
      s.kycDetail = a.payload;
    },
    fail: (s, a) => {
      s.isLoading = false;
      s.error = a.payload;
    },
  },
});

export const { request, success, fail } = slice.actions;
export default slice.reducer;

// submit
export const kycSubmit = (data) => async (dispatch) => {
  try {
    dispatch(request());
    const res = await api.post("/kyc", data);
    dispatch(success(res.data));
    return res.data;
  } catch (e) {
    dispatch(fail(e.message));
    throw e.message;
  }
};
