
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function AccueilScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>📚 SmartLibrary</Text>

      <Text style={styles.subtitle}>
        Bienvenue dans votre bibliothèque universitaire
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Bienvenue !</Text>
        <Text style={styles.description}>
          Découvrez notre catalogue de livres et gérez vos emprunts
          facilement.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Nos services</Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push('/catalogue')}
      >
        <Text style={styles.buttonText}>📖 Consulter le catalogue</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => router.push('/emprunts')}
      >
        <Text style={styles.buttonText}>📋 Mes emprunts</Text>
      </Pressable>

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
    color: '#555',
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
    color: '#555',
    lineHeight: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#234E70',
    marginBottom: 15,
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
    color: '#777',
    marginTop: 30,
    fontSize: 12,
  },
});
