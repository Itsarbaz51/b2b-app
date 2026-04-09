import NoPermissionScreen from "../screens/NoPermissionScreen";
import { useDispatch } from "react-redux";
import { checkAuth, logout } from "../store/slices/authSlice";

export default function NoPermission() {
  const dispatch = useDispatch();

  return (
    <NoPermissionScreen
      onRetry={() => {
        dispatch(checkAuth());
      }}
      onLogout={() => {
        dispatch(logout());
      }}
    />
  );
}
