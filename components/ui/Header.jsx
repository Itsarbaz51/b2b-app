import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "../../constants/Color";

export default function Header() {
  return (
    <View style={styles.container}>
      {/* Top Row */}
      <View style={styles.topRow}>
        <TouchableOpacity style={styles.profileContainer}>
          <LinearGradient
            colors={[Colors.primary, "#fbbf24"]}
            style={styles.profileCircle}
          >
            <Text style={styles.profileText}>AK</Text>
          </LinearGradient>
          <View>
            <Text style={styles.welcomeText}>Welcome back,</Text>
            <Text style={styles.userName}>Arbaz Kayamkhani</Text>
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

      {/* Tabs / Quick Actions */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabs}
        contentContainerStyle={{ paddingRight: 20 }}
      >
        {["Fund add", "Payout", "Recharge", "BBPS", "AEPS", "DMT"].map(
          (tab, index) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                index === 0 && {
                  backgroundColor: Colors.primaryMuted,
                  borderColor: Colors.primary,
                },
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  index === 0 && { color: Colors.primary, fontWeight: "700" },
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ),
        )}
      </ScrollView>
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
  profileText: {
    color: Colors.background,
    fontWeight: "800",
    fontSize: 14,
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
});
