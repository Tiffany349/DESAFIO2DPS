// screens/PlaceDetailScreen.js
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import {
  Button,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getAllPlaces, updatePlace } from '../storage/placesStorage';
import { colors, typography } from '../theme';

function randomUser() {
  const names = ["Ana", "Carlos", "María", "José", "Lucía", "Pedro", "Sofía", "Diego"];
  const idx = Math.floor(Math.random() * names.length);
  return names[idx] + " #" + Math.floor(Math.random() * 1000);
}

export default function PlaceDetailScreen({ route }) {
  const { placeId } = route.params;
  const [place, setPlace] = useState(null);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    loadPlace();
  }, []);

  async function loadPlace() {
    const all = await getAllPlaces();
    const found = all.find(p => p.id === placeId);
    setPlace(found);
  }

  async function addReview() {
    if (!comment || rating === 0) return;
    const newReview = {
      id: Date.now(),
      user: randomUser(),
      rating,
      comment,
      photo,
      date: new Date().toISOString(),
    };
    const updated = { ...place, reviews: [...place.reviews, newReview] };
    await updatePlace(updated);
    setPlace(updated);
    setComment("");
    setRating(0);
    setPhoto(null);
  }

  async function pickPhotoFromGallery() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert("Se necesita permiso para acceder a la galería.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  }

  async function takePhotoWithCamera() {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      alert("Se necesita permiso para usar la cámara.");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      quality: 0.7,
    });
    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  }

  async function deleteReview(reviewId) {
    const updatedReviews = place.reviews.filter(r => r.id !== reviewId);
    const updated = { ...place, reviews: updatedReviews };
    await updatePlace(updated);
    setPlace(updated);
  }

  function renderStars() {
    return (
      <View style={styles.stars}>
        {[1, 2, 3, 4, 5].map(num => (
          <TouchableOpacity key={num} onPress={() => setRating(num)}>
            <Text style={rating >= num ? styles.starSelected : styles.star}>★</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {place && (
        <>
          <Text style={typography.title}>{place.name}</Text>
          <Text style={typography.body}>{place.description}</Text>

          <Text style={typography.subtitle}>Agregar Reseña:</Text>
          <TextInput
            style={styles.input}
            placeholder="Escribe tu reseña..."
            value={comment}
            onChangeText={setComment}
            multiline
          />
          {renderStars()}
          <View style={styles.buttonsRow}>
            <Button title="Galería" onPress={pickPhotoFromGallery} />
            <Button title="Cámara" onPress={takePhotoWithCamera} />
          </View>
          {photo && <Image source={{ uri: photo }} style={styles.preview} />}
          <Button title="Enviar Reseña" onPress={addReview} />

          <Text style={typography.subtitle}>Reseñas:</Text>
          <FlatList
            data={place.reviews}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.user}>{item.user}</Text>
                  <View style={styles.starsRow}>
                    {[...Array(item.rating)].map((_, i) => (
                      <Text key={i} style={styles.starSelected}>★</Text>
                    ))}
                  </View>
                </View>
                <Text style={styles.comment}>{item.comment}</Text>
                {item.photo && <Image source={{ uri: item.photo }} style={styles.reviewPhoto} />}
                <Text style={styles.date}>{new Date(item.date).toLocaleString()}</Text>
                {/* Botón discreto para eliminar */}
                <TouchableOpacity onPress={() => deleteReview(item.id)} style={styles.deleteButton}>
                  <Text style={styles.deleteText}>Eliminar</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    padding: 8,
    marginVertical: 8,
    backgroundColor: '#fff',
    minHeight: 60,
    textAlignVertical: 'top',
  },
  buttonsRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 8 },
  preview: { width: 100, height: 100, marginVertical: 8, borderRadius: 8 },
  reviewCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  user: { fontWeight: 'bold', fontSize: 16 },
  stars: { flexDirection: 'row', marginVertical: 8 },
  starsRow: { flexDirection: 'row' },
  star: { fontSize: 28, color: 'gray', marginHorizontal: 4 },
  starSelected: { fontSize: 28, color: 'gold', marginHorizontal: 4 },
  comment: { fontSize: 14, marginBottom: 6 },
  reviewPhoto: { width: 80, height: 80, borderRadius: 6, marginTop: 6 },
  date: { fontSize: 12, color: 'gray', marginTop: 4 },
  deleteButton: { alignSelf: 'flex-end', marginTop: 4 },
  deleteText: { fontSize: 12, color: 'red' },
});
