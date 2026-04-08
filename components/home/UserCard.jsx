import { View, Text, StyleSheet, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "../../constants/Color";

export default function UserCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>NAME SDKFJSKDJFK</Text>

      <Image source={{ uri: "https://i.pravatar.cc/100" }} style={styles.img} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    // backgroundColor: "red",
    paddingVertical: 25,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    color: "#fff",
    fontSize: 14,
  },
  img: {
    width: 40,
    height: 40,
    borderRadius: 10,
  },
});
