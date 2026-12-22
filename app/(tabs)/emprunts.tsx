
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';

import { useLibrary } from '../../src/context/LibraryContext';

export default function LoansScreen() {
  const { livres, emprunts, retournerEmprunt } = useLibrary();

  const empruntsActifs = emprunts.filter(
    (emprunt) => !emprunt.dateRetour
  );

  const historique = emprunts.filter(
    (emprunt) => emprunt.dateRetour
  );

  return (
    <ScrollView style={styles.container}
      contentContainerStyle={styles.content}>

      <Text style={styles.title}>Emprunts actifs</Text>

      <Text style={styles.count}>
        Nombre d'emprunts actifs : {empruntsActifs.length}
      </Text>

      {empruntsActifs.length === 0 ? (
        <Text style={styles.empty}>Aucun emprunt actif.</Text>
      ) : (
        empruntsActifs.map((item) => {
          const livre = livres.find(
            (l) => l.id === item.livreId
          );

          return (
            <View style={styles.card} key={item.id}>
              <Text style={styles.bookTitle}>
                {livre ? livre.titre : 'Livre inconnu'}
              </Text>

              <Text>Emprunteur : {item.emprunteur}</Text>
              <Text>Date d'emprunt : {item.dateEmprunt}</Text>

              <Pressable
                style={styles.button}
                onPress={() => retournerEmprunt(item.id)}
              >
                <Text style={styles.buttonText}>
                  Retourner le livre
                </Text>
              </Pressable>
            </View>
          );
        })
      )}

      <Text style={styles.title}>Historique des retours</Text>

      {historique.length === 0 ? (
        <Text style={styles.empty}>
          Aucun retour enregistré.
        </Text>
      ) : (
        historique.map((item) => {
          const livre = livres.find(
            (l) => l.id === item.livreId
          );

          return (
            <View style={styles.card} key={item.id}>
              <Text style={styles.bookTitle}>
                {livre ? livre.titre : 'Livre inconnu'}
              </Text>

              <Text>Emprunteur : {item.emprunteur}</Text>
              <Text>Date d'emprunt : {item.dateEmprunt}</Text>
              <Text>Date de retour : {item.dateRetour}</Text>
              <Text style={styles.returned}>
                Livre retourné
              </Text>
            </View>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 12,
    marginTop: 15,
  },
  count: {
    marginBottom: 15,
    color: '#555',
  },
  card: {
    padding: 15,
    marginBottom: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
  },
  bookTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#315b8a',
    padding: 11,
    borderRadius: 8,
    marginTop: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  empty: {
    color: '#777',
    marginBottom: 15,
  },
  returned: {
    color: 'green',
    fontWeight: 'bold',
    marginTop: 5,
  },
});
