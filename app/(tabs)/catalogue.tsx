import { View, Text, StyleSheet } from 'react-native';

export default function CatalogueScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Catalogue des livres</Text>
      <Text>La liste des livres sera ajoutée ici.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
});
