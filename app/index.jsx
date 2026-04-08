import { useEffect } from "react";
import { Redirect } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import { checkAuth } from "../store/slices/authSlice";
import { View, ActivityIndicator } from "react-native";
// import "../global.css";


export default function Index() {
  const dispatch = useDispatch();
  const { isAuthenticated, isLoading } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(checkAuth());
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  return isAuthenticated ? (
    <Redirect href="/(dashboard)/home" />
  ) : (
    <Redirect href="/(auth)/login" />
  );
}
