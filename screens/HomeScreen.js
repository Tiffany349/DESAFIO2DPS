// screens/HomeScreen.js
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { buttonStyles, colors, typography } from '../theme';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={typography.title}>Guía Interactiva UDB</Text>
      <Text style={typography.body}>
        Bienvenido estudiante de nuevo ingreso. Explora los edificios y salones del campus.
      </Text>

      <TouchableOpacity
        style={[buttonStyles.base, buttonStyles.primary, styles.button]}
        onPress={() => navigation.navigate('PlacesList')}
      >
        <Text style={typography.buttonText}>Ver todos los lugares</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[buttonStyles.base, buttonStyles.primary, styles.button]}
        onPress={() => navigation.navigate('NearbyPlaces')}
      >
        <Text style={typography.buttonText}>Lugares cercanos</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  button: { marginTop: 16 },
});
