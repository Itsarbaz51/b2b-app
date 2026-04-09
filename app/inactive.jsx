import { useDispatch, useSelector } from "react-redux";
import UserInactiveScreen from "../screens/InactiveScreen";
import { checkAuth, logout } from "../store/slices/authSlice";

export default function InactivePage() {
  const dispatch = useDispatch();
  const userData = useSelector((a) => a.auth?.currentUser?.data?.user);

  const handleRetry = () => {
    dispatch(checkAuth());
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <UserInactiveScreen
      onRetry={handleRetry}
      onLogout={handleLogout}
      userData={userData}
    />
  );
}
