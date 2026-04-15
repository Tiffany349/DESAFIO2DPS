// utils/permissions.js
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { Alert } from 'react-native';

// Ubicación
export async function requestLocationPermission() {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso requerido', 'Necesitamos acceso a tu ubicación para mostrar lugares cercanos.');
      return false;
    }
    return true;
  } catch (e) {
    console.error('requestLocationPermission', e);
    return false;
  }
}

export async function getCurrentLocation() {
  const ok = await requestLocationPermission();
  if (!ok) return null;
  try {
    const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Highest });
    return loc;
  } catch (e) {
    console.error('getCurrentLocation', e);
    return null;
  }
}

// Cámara y galería (expo-image-picker)
export async function requestCameraPermission() {
  try {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso requerido', 'Necesitamos acceso a la cámara para tomar fotos de los lugares.');
      return false;
    }
    return true;
  } catch (e) {
    console.error('requestCameraPermission', e);
    return false;
  }
}

export async function requestGalleryPermission() {
  try {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso requerido', 'Necesitamos acceso a tu galería para seleccionar imágenes.');
      return false;
    }
    return true;
  } catch (e) {
    console.error('requestGalleryPermission', e);
    return false;
  }
}

export async function takePhotoWithCamera() {
  const ok = await requestCameraPermission();
  if (!ok) return null;
  try {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });
    if (result.canceled) return null;
    return result.assets[0].uri;
  } catch (e) {
    console.error('takePhotoWithCamera', e);
    return null;
  }
}

export async function pickImageFromGallery() {
  const ok = await requestGalleryPermission();
  if (!ok) return null;
  try {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });
    if (result.canceled) return null;
    return result.assets[0].uri;
  } catch (e) {
    console.error('pickImageFromGallery', e);
    return null;
  }
}
