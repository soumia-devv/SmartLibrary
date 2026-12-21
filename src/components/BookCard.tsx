import { View, Text, StyleSheet } from 'react-native';
import type { Livre } from '../types';

type Props = { livre: Livre };

export function BookCard({ livre }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{livre.titre}</Text>
      <Text>{livre.auteur}</Text>
      <Text>{livre.categorie}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14, borderWidth: 1, borderColor: '#ddd', borderRadius: 10, marginBottom: 10 },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
});
