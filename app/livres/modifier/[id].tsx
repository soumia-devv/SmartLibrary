
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Button,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { useBooks } from '../../../src/context/BooksContext';

export default function ModifierLivreScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { books, updateBook } = useBooks();

  const livre = books.find(
    (item) => String(item.id) === String(id)
  );

  const [titre, setTitre] = useState(livre?.titre ?? '');
  const [auteur, setAuteur] = useState(livre?.auteur ?? '');
  const [categorie, setCategorie] = useState(livre?.categorie ?? '');

  const [total, setTotal] = useState(
    livre ? String(livre.totalExemplaires) : ''
  );

  const [description, setDescription] = useState(
    livre?.description ?? ''
  );

  if (!livre) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Livre introuvable</Text>

        <Button
          title="Retour"
          onPress={() => router.back()}
        />
      </View>
    );
  }

  const modifierLivre = () => {
    const nombreTotal = Number(total);

    if (
      titre.trim() === '' ||
      auteur.trim() === '' ||
      categorie.trim() === '' ||
      total.trim() === '' ||
      !Number.isInteger(nombreTotal) ||
      nombreTotal < 0
    ) {
      Alert.alert(
        'Erreur',
        'Vérifiez les informations saisies.'
      );
      return;
    }

    const livreModifie = {
      ...livre,
      titre: titre.trim(),
      auteur: auteur.trim(),
      categorie: categorie.trim(),
      totalExemplaires: nombreTotal,
      exemplairesDisponibles: Math.min(
        livre.exemplairesDisponibles,
        nombreTotal
      ),
      description: description.trim(),
    };

    updateBook(id, livreModifie);

    Alert.alert(
      'Succès',
      'Livre modifié avec succès.'
    );

    router.replace('/(tabs)/gestion');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        Modifier un livre
      </Text>

      <Text style={styles.label}>Titre *</Text>
      <TextInput
        style={styles.input}
        value={titre}
        onChangeText={setTitre}
      />

      <Text style={styles.label}>Auteur *</Text>
      <TextInput
        style={styles.input}
        value={auteur}
        onChangeText={setAuteur}
      />

      <Text style={styles.label}>Catégorie *</Text>
      <TextInput
        style={styles.input}
        value={categorie}
        onChangeText={setCategorie}
      />

      <Text style={styles.label}>Nombre total *</Text>
      <TextInput
        style={styles.input}
        value={total}
        onChangeText={setTotal}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.description]}
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <View style={styles.button}>
        <Button
          title="Enregistrer les modifications"
          onPress={modifierLivre}
          color="#234E70"
        />
      </View>

      <View style={styles.button}>
        <Button
          title="Annuler"
          onPress={() => router.back()}
          color="#777777"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F5F7FB',
    padding: 20,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#234E70',
    marginBottom: 22,
  },

  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#234E70',
    marginBottom: 8,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D8DEE8',
    borderRadius: 10,
    padding: 13,
    marginBottom: 18,
    fontSize: 15,
  },

  description: {
    height: 100,
    textAlignVertical: 'top',
  },

  button: {
    marginTop: 10,
    marginBottom: 12,
  },
});
