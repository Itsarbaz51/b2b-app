import { View, ScrollView, StyleSheet } from "react-native";
import BalanceCard from "../../components/home/BalanceCard";
import UserCard from "../../components/home/UserCard";
import ActionButtons from "../../components/home/ActionButtons";
import Transactions from "../../components/home/Transactions";
import Header from "../../components/ui/Header";
import BottomNav from "../../components/home/BottomNav";
import Colors from "../../constants/Color";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.topSection}>
          <Header />
          <BalanceCard />
        </View>

        <UserCard />

        <View style={styles.bottomSection}>
          <ActionButtons />
          <Transactions />
        </View>
      </ScrollView>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  topSection: {
    backgroundColor: Colors.surface,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingBottom: 10,
  },

  bottomSection: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,

    minHeight: 500,
    paddingBottom: 20,
  },
});
