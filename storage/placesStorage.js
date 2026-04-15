import AsyncStorage from '@react-native-async-storage/async-storage';

// Lugares iniciales (puedes agregar más edificios aquí)
const initialPlaces = [
  {
    id: 'casa',
    name: 'mi casa',
    type: 'casa',
    description: 'mi casaaaaaaa',
    latitude: 13.721410,
    longitude: -89.103360,
    reviews: [],
    photos: [],
  },
  // Agrega aquí los demás edificios del campus si quieres que aparezcan desde el inicio
];

// 🔹 Cargar lugares iniciales si no existen en AsyncStorage
export async function loadInitialPlaces() {
  const existing = await AsyncStorage.getItem('places');
  if (!existing) {
    await AsyncStorage.setItem('places', JSON.stringify(initialPlaces));
  }
}

// 🔹 Obtener todos los lugares guardados
export async function getAllPlaces() {
  const data = await AsyncStorage.getItem('places');
  return data ? JSON.parse(data) : [];
}

// 🔹 Actualizar un lugar (ejemplo: añadir reseña o foto)
export async function updatePlace(updatedPlace) {
  const all = await getAllPlaces();
  const idx = all.findIndex(p => p.id === updatedPlace.id);
  if (idx !== -1) {
    all[idx] = updatedPlace;
    await AsyncStorage.setItem('places', JSON.stringify(all));
  }
}

// 🔹 Eliminar un lugar específico por su id
export async function deletePlace(placeId) {
  const all = await getAllPlaces();
  const updated = all.filter(p => p.id !== placeId);
  await AsyncStorage.setItem('places', JSON.stringify(updated));
}

// 🔹 Eliminar todos los lugares (reinicia la lista)
export async function clearAllPlaces() {
  await AsyncStorage.removeItem('places');
}
