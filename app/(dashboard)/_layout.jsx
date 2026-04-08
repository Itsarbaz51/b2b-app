import { Stack } from "expo-router";
import Header from "../../components/ui/Header";
import { View } from "react-native";

export default function DashboardLayout() {
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <Stack screenOptions={{ headerShown: false }} />
      </View>
    </View>
  );
}
