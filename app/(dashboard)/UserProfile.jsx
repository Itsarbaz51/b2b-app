import UserProfileScreen from "../../screens/UserProfileScreen";
import useUserProfile from "../../hooks/useUserProfile";
import NoPermission from "../no-permission";

export default function UserProfile({ onClose }) {
  const data = useUserProfile(onClose);

  if (!data.userData) return <NoPermission />;

  return <UserProfileScreen {...data} />;
}
