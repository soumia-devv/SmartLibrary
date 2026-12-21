import { View, Text, StyleSheet } from 'react-native';

export default function LoansScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Emprunts</Text>
      <Text>Les emprunts actifs et l'historique seront affichés ici.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
});
