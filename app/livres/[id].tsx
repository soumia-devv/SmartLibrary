
import { router, useLocalSearchParams } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useBooks } from '../../src/context/BooksContext';

export default function BookDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { books } = useBooks();

  const livre = books.find(
    (item) => String(item.id) === String(id)
  );

  if (!livre) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Livre introuvable</Text>

        <Pressable
          style={styles.button}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>Retour</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Détail du livre</Text>

      <View style={styles.card}>
        <Text style={styles.bookTitle}>
          {livre.titre}
        </Text>

        <Text style={styles.info}>
          Auteur : {livre.auteur}
        </Text>

        <Text style={styles.info}>
          Catégorie : {livre.categorie}
        </Text>

        <Text style={styles.info}>
          Total des exemplaires : {livre.totalExemplaires}
        </Text>

        <Text style={styles.info}>
          Exemplaires disponibles : {livre.exemplairesDisponibles}
        </Text>

        <Text style={styles.descriptionTitle}>
          Description
        </Text>

        <Text style={styles.description}>
          {livre.description || 'Aucune description disponible.'}
        </Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>Retour</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    padding: 20,
  },

  content: {
    flexGrow: 1,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#234E70',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    elevation: 3,
  },

  bookTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#234E70',
    marginBottom: 18,
  },

  info: {
    fontSize: 15,
    color: '#444444',
    marginBottom: 12,
  },

  descriptionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#234E70',
    marginTop: 12,
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 22,
  },

  button: {
    backgroundColor: '#234E70',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 25,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
