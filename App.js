// App.js
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useEffect } from 'react';

import AddPhotoScreen from './screens/AddPhotoScreen';
import AddReviewScreen from './screens/AddReviewScreen';
import EditPlaceScreen from './screens/EditPlaceScreen';
import HomeScreen from './screens/HomeScreen';
import NearbyPlacesScreen from './screens/NearbyPlacesScreen';
import PlaceDetailScreen from './screens/PlaceDetailScreen';
import PlacesListScreen from './screens/PlacesListScreen';

import { loadInitialPlaces } from './storage/placesStorage';

const Stack = createStackNavigator();

export default function App() {
  useEffect(() => {
    loadInitialPlaces();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio' }} />
        <Stack.Screen name="PlacesList" component={PlacesListScreen} options={{ title: 'Lugares del Campus' }} />
        <Stack.Screen name="PlaceDetail" component={PlaceDetailScreen} options={{ title: 'Detalle del Lugar' }} />
        <Stack.Screen name="AddReview" component={AddReviewScreen} options={{ title: 'Agregar Reseña' }} />
        <Stack.Screen name="NearbyPlaces" component={NearbyPlacesScreen} options={{ title: 'Lugares Cercanos' }} />
        <Stack.Screen name="EditPlace" component={EditPlaceScreen} options={{ title: 'Editar Lugar' }} />
        <Stack.Screen name="AddPhoto" component={AddPhotoScreen} options={{ title: 'Agregar Foto' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
