import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../store/slices/authSlice";

export default function useAuth() {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  console.log(auth);

  return {
    ...auth,
    handleLogin: (data) => dispatch(login(data)),
    handleLogout: () => dispatch(logout()),
  };
}
