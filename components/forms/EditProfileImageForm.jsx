// components/forms/EditProfileImageForm.js

import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";

export default function EditProfileImageForm({ user, onSubmit }) {
  const [image, setImage] = useState(user?.profileImage);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);

      onSubmit({
        uri: result.assets[0].uri,
        name: "profile.jpg",
        type: "image/jpeg",
      });
    }
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: image }} style={styles.image} />

      <TouchableOpacity style={styles.btn} onPress={pickImage}>
        <Text style={{ color: "#fff" }}>Change Image</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center" },
  image: { width: 100, height: 100, borderRadius: 50 },
  btn: { backgroundColor: "blue", padding: 10, marginTop: 10 },
});
