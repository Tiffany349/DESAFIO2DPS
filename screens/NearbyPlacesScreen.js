// screens/NearbyPlacesScreen.js
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getAllPlaces, loadInitialPlaces } from '../storage/placesStorage';
import { colors, typography } from '../theme';

// Función para calcular distancia en metros (Haversine)
function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371e3;
  const φ1 = lat1 * Math.PI / 180;
  const φ2 = lat2 * Math.PI / 180;
  const Δφ = (lat2 - lat1) * Math.PI / 180;
  const Δλ = (lon2 - lon1) * Math.PI / 180;

  const a = Math.sin(Δφ / 2) ** 2 +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

export default function NearbyPlacesScreen({ navigation }) {
  const [nearby, setNearby] = useState([]);

  useEffect(() => {
    // Inicializa solo si no hay datos
    loadInitialPlaces().then(() => loadNearbyPlaces());
  }, []);

  async function loadNearbyPlaces() {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permiso denegado', 'Activa el GPS para continuar.');
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Highest,
      });
      const { latitude, longitude } = location.coords;

      console.log("Ubicación actual:", latitude, longitude);

      const all = await getAllPlaces();

      const placesWithDistance = all.map(p => {
        if (!p.latitude || !p.longitude) return null;
        const distance = getDistance(latitude, longitude, p.latitude, p.longitude);
        return { ...p, distance };
      }).filter(Boolean);

      const nearbyPlaces = placesWithDistance
        .filter(p => p.distance <= 500)
        .sort((a, b) => a.distance - b.distance);

      setNearby(nearbyPlaces);
    } catch (error) {
      console.log("Error ubicación:", error);
      Alert.alert('Error', 'No se pudo obtener la ubicación.');
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={typography.title}>Lugares Cercanos</Text>
      {nearby.length === 0 ? (
        <Text style={typography.body}>No se encontraron lugares cercanos.</Text>
      ) : (
        <FlatList
          data={nearby}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() => navigation.navigate('PlaceDetail', { placeId: item.id })}
            >
              <Text style={typography.subtitle}>{item.name}</Text>
              <Text style={typography.body}>{item.type}</Text>
              <Text style={typography.body}>{item.description}</Text>
              <Text style={typography.body}>Distancia: {item.distance.toFixed(0)} m</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  item: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
});
