// utils/filePicker.js
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";

export const pickImage = async () => {
  const res = await ImagePicker.launchImageLibraryAsync({});
  if (!res.canceled) return res.assets[0];
};

export const openCamera = async () => {
  const res = await ImagePicker.launchCameraAsync({
    cameraType: ImagePicker.CameraType.front,
  });
  if (!res.canceled) return res.assets[0];
};

export const pickPDF = async () => {
  const res = await DocumentPicker.getDocumentAsync({
    type: "application/pdf",
  });
  return res.assets[0];
};