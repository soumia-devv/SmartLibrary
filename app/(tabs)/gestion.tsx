
import { Link } from 'expo-router';
import { useState } from 'react';
import {
    Button,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { useBooks } from '../../src/context/BooksContext';
import { Livre } from '../../src/types';

export default function GestionLivresScreen() {
  const [recherche, setRecherche] = useState('');
  const [message, setMessage] = useState('');

  const { books, deleteBook } = useBooks();

  const livresFiltres: Livre[] = books.filter((livre) =>
    livre.titre.toLowerCase().includes(recherche.toLowerCase()) ||
    livre.auteur.toLowerCase().includes(recherche.toLowerCase())
  );

  const supprimerLivre = (id: string) => {
    deleteBook(id);
    setMessage('Livre supprimé avec succès.');
  };

  const afficherLivre = ({ item }: { item: Livre }) => (
    <View style={styles.card}>
      <Text style={styles.titre}>{item.titre}</Text>

      <Text style={styles.info}>Auteur : {item.auteur}</Text>
      <Text style={styles.info}>Catégorie : {item.categorie}</Text>

      <Text style={styles.info}>
        Disponibles : {item.exemplairesDisponibles} / {item.totalExemplaires}
      </Text>

      <View style={styles.button}>
        <Link
          href={{
            pathname: '/livres/[id]',
            params: { id: String(item.id) },
          }}
          style={styles.link}
        >
          Voir les détails
        </Link>
      </View>

      <View style={styles.button}>
        <Link
          href={{
            pathname: '/livres/modifier/[id]',
            params: { id: String(item.id) },
          }}
          style={styles.link}
        >
          Modifier
        </Link>
      </View>

      <View style={styles.button}>
        <Button
          title="Supprimer"
          onPress={() => supprimerLivre(String(item.id))}
          color="#C0392B"
        />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gestion des livres</Text>

      <TextInput
        style={styles.search}
        placeholder="Rechercher par titre ou auteur..."
        value={recherche}
        onChangeText={setRecherche}
      />

      <View style={styles.button}>
        <Link href="/livres/formulaire" style={styles.link}>
          + Ajouter un livre
        </Link>
      </View>

      <Text style={styles.count}>
        Nombre de livres : {livresFiltres.length}
      </Text>

      {message !== '' && (
        <Text style={styles.message}>{message}</Text>
      )}

      <FlatList
        data={livresFiltres}
        keyExtractor={(item) => String(item.id)}
        renderItem={afficherLivre}
        ListEmptyComponent={
          <Text style={styles.empty}>Aucun livre trouvé.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    padding: 16,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#234E70',
    marginBottom: 18,
  },
  search: {
    backgroundColor: '#FFFFFF',
    padding: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D8DEE8',
    marginBottom: 12,
  },
  count: {
    fontSize: 15,
    color: '#555555',
    marginBottom: 10,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 14,
    elevation: 2,
  },
  titre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#234E70',
    marginBottom: 10,
  },
  info: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 6,
  },
  button: {
    marginTop: 8,
    marginBottom: 5,
  },
  link: {
    color: '#FFFFFF',
    backgroundColor: '#234E70',
    padding: 12,
    borderRadius: 6,
    textAlign: 'center',
    overflow: 'hidden',
    fontWeight: 'bold',
  },
  message: {
    color: '#16803C',
    marginBottom: 10,
  },
  empty: {
    textAlign: 'center',
    color: '#777777',
    marginTop: 30,
    fontSize: 15,
  },
});
