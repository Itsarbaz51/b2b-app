import { createSlice } from "@reduxjs/toolkit";
import { api } from "../../services/api";

const initialState = {
  currentUser: null,
  isLoading: false,
  error: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.isLoading = action.payload;
      state.error = null;
    },
    setUser: (state, action) => {
      state.currentUser = action.payload;
      state.isAuthenticated = true;
      state.isLoading = false;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
      state.isAuthenticated = false;
    },
    logoutUser: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setLoading, setUser, setError, logoutUser } = authSlice.actions;

// # 🔥 LOGIN
export const login = (payload) => async (dispatch) => {
  try {
    dispatch(setLoading(true));

    await api.post("/auth/login", payload);

    // 🔥 login ke baad current user fetch
    const { data } = await api.get("/auth/me");

    dispatch(setUser(data));
  } catch (err) {
    dispatch(setError(err?.response?.data?.message || "Login failed"));
  }
};

// # 🔥 APP OPEN → AUTO LOGIN
export const checkAuth = () => async (dispatch) => {
  try {
    dispatch(setLoading(true));

    const { data } = await api.get("/auth/me");

    dispatch(setUser(data));
  } catch (err) {
    dispatch(setError(null));
  }
};

// # 🔥 LOGOUT
export const logout = () => async (dispatch) => {
  try {
    await api.post("/auth/logout");
  } catch {}

  dispatch(logoutUser());
};

export default authSlice.reducer;
