import { Stack, Redirect, usePathname } from "expo-router";
import { useSelector } from "react-redux";
import { View, ActivityIndicator } from "react-native";

export default function DashboardLayout() {
  const pathname = usePathname();

  const { isAuthenticated, currentUser, isLoading } = useSelector(
    (state) => state.auth,
  );

  const user = currentUser?.data?.user;

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!isAuthenticated || !user) {
    return <Redirect href="/(auth)/login" />;
  }

  if (
    ["DELETE", "IN_ACTIVE"].includes(user?.status) &&
    pathname !== "/inactive"
  ) {
    return <Redirect href="/inactive" />;
  }

  const primaryWallet = user?.wallets?.find((w) => w.walletType === "PRIMARY");
  const balance = Number(primaryWallet?.balance || 0);
  const isBusiness = user?.role?.type === "business";

  if (
    isBusiness &&
    balance === 0 &&
    !user?.isKycVerified &&
    pathname !== "/fund-add"
  ) {
    return <Redirect href="/fund-add" />;
  }

  if (
    isBusiness &&
    balance > 0 &&
    !user?.isKycVerified &&
    pathname !== "/kyc-submit"
  ) {
    return <Redirect href="/kyc-submit" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
