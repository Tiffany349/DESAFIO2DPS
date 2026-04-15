// screens/EditPlaceScreen.js
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getAllPlaces, updatePlace } from '../storage/placesStorage';
import { buttonStyles, colors, typography } from '../theme';

export default function EditPlaceScreen({ route, navigation }) {
  const { placeId } = route.params || {};
  const [place, setPlace] = useState(null);
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    loadPlace();
  }, []);

  async function loadPlace() {
    const all = await getAllPlaces();
    const p = all.find(x => x.id === placeId);
    if (p) {
      setPlace(p);
      setName(p.name);
      setType(p.type);
      setDescription(p.description);
    }
  }

  async function handleSave() {
    if (!name.trim() || !type.trim() || !description.trim()) {
      Alert.alert('Validación', 'Todos los campos son obligatorios.');
      return;
    }
    const updated = {
      ...place,
      name,
      type,
      description,
    };
    await updatePlace(updated);
    Alert.alert('Éxito', 'Lugar actualizado.');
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
      <Text style={typography.title}>Editar Lugar</Text>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Nombre del lugar"
      />

      <TextInput
        style={styles.input}
        value={type}
        onChangeText={setType}
        placeholder="Tipo de lugar (Edificio, Salón, Oficina...)"
      />

      <TextInput
        style={[styles.input, { minHeight: 80 }]}
        value={description}
        onChangeText={setDescription}
        placeholder="Descripción breve"
        multiline
      />

      <TouchableOpacity style={[buttonStyles.base, buttonStyles.primary]} onPress={handleSave}>
        <Text style={typography.buttonText}>Guardar Cambios</Text>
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
