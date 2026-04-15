// screens/AddReviewScreen.js
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getAllPlaces, updatePlace } from '../storage/placesStorage';
import { buttonStyles, colors, typography } from '../theme';

export default function AddReviewScreen({ route, navigation }) {
  const { placeId } = route.params || {};
  const [review, setReview] = useState('');
  const [place, setPlace] = useState(null);

  useEffect(() => {
    loadPlace();
  }, []);

  async function loadPlace() {
    const all = await getAllPlaces();
    const p = all.find(x => x.id === placeId);
    setPlace(p);
  }

  async function handleSave() {
    if (!review.trim()) {
      Alert.alert('Validación', 'La reseña no puede estar vacía.');
      return;
    }
    const updated = {
      ...place,
      reviews: [...(place.reviews || []), review],
    };
    await updatePlace(updated);
    Alert.alert('Éxito', 'Reseña agregada.');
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
      <Text style={typography.title}>Agregar Reseña</Text>
      <Text style={typography.subtitle}>{place.name}</Text>

      <TextInput
        style={[styles.input, { minHeight: 80 }]}
        value={review}
        onChangeText={setReview}
        placeholder="Escribe tu reseña aquí..."
        multiline
      />

      <TouchableOpacity style={[buttonStyles.base, buttonStyles.primary]} onPress={handleSave}>
        <Text style={typography.buttonText}>Guardar Reseña</Text>
      </TouchableOpacity>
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
});
