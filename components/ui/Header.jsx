import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../../constants/Color";
import { useSelector } from "react-redux";
import { Image } from "expo-image";
import Feather from "@expo/vector-icons/Feather";
import { useRouter } from "expo-router";

export default function Header() {
  const { currentUser } = useSelector((a) => a.auth);
  const user = currentUser.data?.user;

  const router = useRouter();

  const TABS = [
    { label: "Fund Add", route: "/fund-add" },
    { label: "Payout", route: "/payout" },
    // { label: "Recharge", route: "/recharge" },
  ];

  const handleNavigate = (route) => {
    router.push(route);
  };
  return (
    <View style={styles.container}>
      {/* Top Row */}
      <View style={styles.topRow}>
        <TouchableOpacity style={styles.profileContainer}>
          <View style={styles.profileCircle}>
            {user.profileImage ? (
              <Image
                style={styles.image}
                source={{ uri: user.profileImage }}
                alt="img"
              />
            ) : (
              <Feather name="user" size={24} color="black" />
            )}
          </View>
          <View>
            <Text style={styles.welcomeText}>Welcome back,</Text>
            <Text
              style={styles.userName}
            >{`${user?.firstName} ${user?.lastName}`}</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.headerIcons}>
          <TouchableOpacity style={[styles.iconBtn, { marginLeft: 10 }]}>
            <Ionicons
              name="help-circle-outline"
              size={24}
              color={Colors.textPrimary}
            />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={TABS}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.tabs}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.tab}
            onPress={() => handleNavigate(item.route)}
          >
            <Text style={styles.tabText}>{item.label}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    borderBottomColor: Colors.border,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  welcomeText: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  userName: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: "700",
  },
  headerIcons: {
    flexDirection: "row",
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceLight,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tabs: {
    marginTop: 20,
  },
  tab: {
    backgroundColor: Colors.surfaceLight,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    marginRight: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tabText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: "500",
  },
  image: {
    flex: 1,
    width: 50,
    height: 50,
    borderRadius: 100,
    backgroundColor: "#0553",
  },
});
