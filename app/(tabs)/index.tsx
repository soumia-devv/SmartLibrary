
import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useBooks } from '../../src/context/BooksContext';

export default function AccueilScreen() {
  const { books } = useBooks();

  const premierLivre = books.length > 0 ? books[0] : null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>📚 SmartLibrary</Text>

      <Text style={styles.subtitle}>
        Bienvenue dans votre bibliothèque universitaire
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Bienvenue !</Text>
        <Text style={styles.description}>
          Découvrez notre bibliothèque universitaire et gérez facilement
          les informations de vos livres.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Gestion de la bibliothèque</Text>

      <Link href="/gestion" style={styles.button}>
        <Text style={styles.buttonText}>📚 Gestion des livres</Text>
      </Link>

      <Link href="/livres/formulaire" style={styles.button}>
        <Text style={styles.buttonText}>➕ Ajouter un livre</Text>
      </Link>

      {premierLivre ? (
        <Link
          href={{
            pathname: '/livres/[id]',
            params: { id: String(premierLivre.id) },
          }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>
            📖 Détail d'un livre
          </Text>
        </Link>
      ) : (
        <View style={styles.button}>
          <Text style={styles.buttonText}>
            Aucun livre disponible
          </Text>
        </View>
      )}

      <Text style={styles.sectionTitle}>Nos services</Text>

      <Link href="/catalogue" style={styles.button}>
        <Text style={styles.buttonText}>📖 Consulter le catalogue</Text>
      </Link>

      <Link href="/emprunts" style={styles.button}>
        <Text style={styles.buttonText}>📋 Mes emprunts</Text>
      </Link>

      <Text style={styles.footer}>
        SmartLibrary - Votre bibliothèque universitaire
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 25,
    backgroundColor: '#F5F7FB',
    justifyContent: 'center',
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#234E70',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#555555',
    textAlign: 'center',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 15,
    marginBottom: 30,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#234E70',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: '#555555',
    lineHeight: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#234E70',
    marginBottom: 15,
    marginTop: 10,
  },
  button: {
    backgroundColor: '#234E70',
    padding: 17,
    borderRadius: 10,
    marginBottom: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  footer: {
    textAlign: 'center',
    color: '#777777',
    marginTop: 30,
    fontSize: 12,
  },
});
