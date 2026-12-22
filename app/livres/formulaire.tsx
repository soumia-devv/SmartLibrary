
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useBooks } from '../../src/context/BooksContext';
import { Livre } from '../../src/types';

export default function FormulaireLivre() {
  const { addBook } = useBooks();

  const [titre, setTitre] = useState('');
  const [auteur, setAuteur] = useState('');
  const [categorie, setCategorie] = useState('');
  const [totalExemplaires, setTotalExemplaires] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');

  const ajouterLivre = () => {
    if (
      !titre.trim() ||
      !auteur.trim() ||
      !categorie.trim() ||
      !totalExemplaires.trim()
    ) {
      setMessage('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    const nombre = Number(totalExemplaires);

    if (!Number.isInteger(nombre) || nombre <= 0) {
      setMessage('Le nombre doit être un entier positif.');
      return;
    }

    const nouveauLivre: Livre = {
      id: Date.now().toString(),
      titre: titre.trim(),
      auteur: auteur.trim(),
      categorie: categorie.trim(),
      totalExemplaires: nombre,
      exemplairesDisponibles: nombre,
      description: description.trim(),
    };

    addBook(nouveauLivre);

    router.replace('/gestion');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Ajouter un livre</Text>

      <Text style={styles.subtitle}>
        Remplissez les informations du nouveau livre.
      </Text>

      <Text style={styles.label}>Titre *</Text>
      <TextInput
        style={styles.input}
        placeholder="Titre du livre"
        value={titre}
        onChangeText={setTitre}
      />

      <Text style={styles.label}>Auteur *</Text>
      <TextInput
        style={styles.input}
        placeholder="Nom de l'auteur"
        value={auteur}
        onChangeText={setAuteur}
      />

      <Text style={styles.label}>Catégorie *</Text>
      <TextInput
        style={styles.input}
        placeholder="Exemple : Informatique"
        value={categorie}
        onChangeText={setCategorie}
      />

      <Text style={styles.label}>
        Nombre total d'exemplaires *
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Exemple : 3"
        value={totalExemplaires}
        onChangeText={setTotalExemplaires}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.description]}
        placeholder="Description du livre..."
        value={description}
        onChangeText={setDescription}
        multiline
      />

      {message !== '' && (
        <Text style={styles.error}>{message}</Text>
      )}

      <View style={styles.button}>
        <Button
          title="Ajouter le livre"
          onPress={ajouterLivre}
          color="#234E70"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#F5F7FB',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#234E70',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 25,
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
    marginBottom: 30,
  },
  error: {
    color: '#C0392B',
    marginBottom: 12,
    fontWeight: 'bold',
  },
});
