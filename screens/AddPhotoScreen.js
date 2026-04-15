// screens/AddPhotoScreen.js
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { Alert, Image, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getAllPlaces, updatePlace } from '../storage/placesStorage';
import { buttonStyles, colors, typography } from '../theme';

export default function AddPhotoScreen({ route, navigation }) {
  const { placeId } = route.params || {};
  const [place, setPlace] = useState(null);
  const [photoUri, setPhotoUri] = useState(null);

  useEffect(() => {
    loadPlace();
  }, []);

  async function loadPlace() {
    const all = await getAllPlaces();
    const p = all.find(x => x.id === placeId);
    setPlace(p);
  }

  async function pickImageFromGallery() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permiso denegado', 'No se puede acceder a la galería.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  }

  async function takePhotoWithCamera() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permiso denegado', 'No se puede acceder a la cámara.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  }

  async function handleSave() {
    if (!photoUri) {
      Alert.alert('Validación', 'Debes seleccionar o tomar una foto.');
      return;
    }
    const updated = {
      ...place,
      photos: [...(place.photos || []), photoUri],
    };
    await updatePlace(updated);
    Alert.alert('Éxito', 'Foto agregada.');
    navigation.goBack();
  }

  if (!place) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={typography.body}>Lugar no encontrado.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={typography.title}>Agregar Foto</Text>
      <Text style={typography.subtitle}>{place.name}</Text>

      <TouchableOpacity style={[buttonStyles.base, buttonStyles.primary]} onPress={pickImageFromGallery}>
        <Text style={typography.buttonText}>Seleccionar desde Galería</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[buttonStyles.base, buttonStyles.primary, { marginTop: 12 }]} onPress={takePhotoWithCamera}>
        <Text style={typography.buttonText}>Tomar Foto con Cámara</Text>
      </TouchableOpacity>

      {photoUri && <Image source={{ uri: photoUri }} style={styles.preview} />}

      <TouchableOpacity style={[buttonStyles.base, buttonStyles.primary, { marginTop: 12 }]} onPress={handleSave}>
        <Text style={typography.buttonText}>Guardar Foto</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  preview: { width: 200, height: 200, marginVertical: 16, borderRadius: 8 },
});
