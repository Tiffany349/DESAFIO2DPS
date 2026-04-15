// screens/PlacesListScreen.js
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { deletePlace, getAllPlaces } from '../storage/placesStorage';
import { colors, typography } from '../theme';

export default function PlacesListScreen({ navigation }) {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    loadPlaces();
  }, []);

  async function loadPlaces() {
    const all = await getAllPlaces();
    setPlaces(all);
  }

  async function handleDelete(placeId) {
    await deletePlace(placeId);
    loadPlaces(); // recargar lista después de borrar
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={typography.title}>Todos los Lugares</Text>
      <FlatList
        data={places}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <TouchableOpacity
              style={styles.info}
              onPress={() => navigation.navigate('PlaceDetail', { placeId: item.id })}
            >
              <Text style={typography.subtitle}>{item.name}</Text>
              <Text style={typography.body}>{item.type}</Text>
              <Text style={typography.body}>{item.description}</Text>
            </TouchableOpacity>
            {/* Botón discreto para eliminar */}
            <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteButton}>
              <Text style={styles.deleteText}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  item: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  info: { flex: 1 },
  deleteButton: { paddingHorizontal: 8, paddingVertical: 4 },
  deleteText: { fontSize: 12, color: 'red' }, // discreto y pequeño
});
