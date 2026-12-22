
import { StyleSheet, Text, View } from 'react-native';
import { Livre } from '../types';

type Props = {
  livre: Livre;
};

export default function BookCard({ livre }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.titre}>{livre.titre}</Text>

      <Text style={styles.info}>
        Auteur : {livre.auteur}
      </Text>

      <Text style={styles.info}>
        Catégorie : {livre.categorie}
      </Text>

      <Text style={styles.info}>
        Exemplaires : {livre.exemplairesDisponibles} / {livre.totalExemplaires}
      </Text>

      <Text style={styles.description}>
        {livre.description}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 12,
    elevation: 3,
  },
  titre: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#234E70',
    marginBottom: 8,
  },
  info: {
    fontSize: 14,
    marginBottom: 5,
    color: '#444444',
  },
  description: {
    fontSize: 13,
    color: '#777777',
    marginTop: 8,
  },
});

