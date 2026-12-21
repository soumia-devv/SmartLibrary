import { View, Text, StyleSheet } from 'react-native';

export default function BookFormScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ajouter / Modifier un livre</Text>
      <Text>Le formulaire sera développé dans cette page.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
});
