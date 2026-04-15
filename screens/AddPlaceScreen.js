// screens/AddPlaceScreen.js
import { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { addPlace } from '../storage/placesStorage';
import { buttonStyles, colors, typography } from '../theme';
import { getCurrentLocation, pickImageFromGallery, takePhotoWithCamera } from '../utils/permissions';

export default function AddPlaceScreen({ navigation }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [description, setDescription] = useState('');
  const [coords, setCoords] = useState(null);
  const [photos, setPhotos] = useState([]);

  async function handleUseLocation() {
    const loc = await getCurrentLocation();
    if (!loc) {
      Alert.alert('Ubicación', 'No se pudo obtener la ubicación.');
      return;
    }
    setCoords({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
    Alert.alert('Ubicación', 'Ubicación actual guardada.');
  }

  async function handleTakePhoto() {
    const uri = await takePhotoWithCamera();
    if (!uri) return;
    setPhotos(prev => [...prev, uri]);
  }

  async function handlePickPhoto() {
    const uri = await pickImageFromGallery();
    if (!uri) return;
    setPhotos(prev => [...prev, uri]);
  }

  async function handleSavePlace() {
    if (!name.trim() || !type.trim()) {
      Alert.alert('Validación', 'Nombre y tipo son obligatorios.');
      return;
    }

    const place = {
      name: name.trim(),
      type: type.trim(),
      description: description.trim(),
      coords: coords || { latitude: 0, longitude: 0 },
      photos,
      reviews: [],
    };

    const newPlace = await addPlace(place);
    if (newPlace) {
      Alert.alert('Éxito', 'Lugar creado correctamente.');
      navigation.navigate('PlaceDetail', { placeId: newPlace.id });
    } else {
      Alert.alert('Error', 'No se pudo guardar el lugar.');
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={typography.title}>Crear Nuevo Lugar</Text>

        <Text style={typography.subtitle}>Nombre</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Ej. Biblioteca Central" placeholderTextColor={colors.textSecondary} />

        <Text style={typography.subtitle}>Tipo</Text>
        <TextInput style={styles.input} value={type} onChangeText={setType} placeholder="Ej. Edificio, Salón, Laboratorio" placeholderTextColor={colors.textSecondary} />

        <Text style={typography.subtitle}>Descripción</Text>
        <TextInput style={[styles.input, { minHeight: 80 }]} value={description} onChangeText={setDescription} placeholder="Descripción breve..." placeholderTextColor={colors.textSecondary} multiline />

        <Text style={[typography.subtitle, { marginTop: 12 }]}>Coordenadas</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
          <Text style={typography.body}>{coords ? `${coords.latitude.toFixed(6)}, ${coords.longitude.toFixed(6)}` : 'No definidas'}</Text>
          <TouchableOpacity style={[buttonStyles.base, buttonStyles.primary, { width: 140 }]} onPress={handleUseLocation}>
            <Text style={typography.buttonText}>Usar ubicación</Text>
          </TouchableOpacity>
        </View>

        <Text style={typography.subtitle}>Fotos</Text>
        <ScrollView horizontal style={{ marginVertical: 12 }}>
          {photos.length ? photos.map((uri, i) => (
            <Image key={i} source={{ uri }} style={styles.photo} />
          )) : <Text style={typography.body}>No hay fotos añadidas.</Text>}
        </ScrollView>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <TouchableOpacity style={[buttonStyles.base, buttonStyles.primary, { width: '48%' }]} onPress={handleTakePhoto}>
            <Text style={typography.buttonText}>Tomar Foto</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[buttonStyles.base, buttonStyles.secondary, { width: '48%' }]} onPress={handlePickPhoto}>
            <Text style={typography.buttonText}>Galería</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={[buttonStyles.base, buttonStyles.accent, { marginTop: 20 }]} onPress={handleSavePlace}>
          <Text style={typography.buttonText}>Guardar Lugar</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 12,
    color: colors.textPrimary,
    marginBottom: 12,
  },
  photo: {
    width: 160,
    height: 110,
    borderRadius: 8,
    marginRight: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
