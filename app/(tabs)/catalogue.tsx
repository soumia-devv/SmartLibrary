
import { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';

import { useLibrary } from '../../src/context/LibraryContext';

export default function CatalogueScreen() {
  const { livres, ajouterEmprunt } = useLibrary();

  const [recherche, setRecherche] = useState('');
  const [emprunteur, setEmprunteur] = useState('');
  const [categorieSelectionnee, setCategorieSelectionnee] =
    useState('Toutes');
  const [disponiblesUniquement, setDisponiblesUniquement] =
    useState(false);

  const livresFiltres = livres.filter((livre) => {
    const correspondRecherche =
      livre.titre.toLowerCase().includes(recherche.toLowerCase()) ||
      livre.auteur.toLowerCase().includes(recherche.toLowerCase());

    const correspondCategorie =
      categorieSelectionnee === 'Toutes' ||
      livre.categorie === categorieSelectionnee;

    const correspondDisponibilite =
      !disponiblesUniquement || livre.exemplairesDisponibles > 0;

    return (
      correspondRecherche &&
      correspondCategorie &&
      correspondDisponibilite
    );
  });

  const emprunter = (livreId: string) => {
    if (!emprunteur.trim()) {
      Alert.alert('Attention', 'Entrez le nom de l’emprunteur.');
      return;
    }

    const succes = ajouterEmprunt(livreId, emprunteur.trim());

    if (succes) {
      Alert.alert('Succès', 'Le livre a été emprunté.');
      setEmprunteur('');
    } else {
      Alert.alert('Indisponible', 'Aucun exemplaire disponible.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Catalogue des livres</Text>

      <TextInput
        style={styles.input}
        placeholder="Rechercher un livre..."
        value={recherche}
        onChangeText={setRecherche}
      />

      <TextInput
        style={styles.input}
        placeholder="Nom de l'emprunteur"
        value={emprunteur}
        onChangeText={setEmprunteur}
      />

      <View style={styles.categories}>
        {['Toutes', 'Informatique', 'Réseaux'].map((categorie) => (
          <Pressable
            key={categorie}
            style={[
              styles.categoryButton,
              categorieSelectionnee === categorie &&
                styles.selectedCategory,
            ]}
            onPress={() => setCategorieSelectionnee(categorie)}
          >
            <Text
              style={
                categorieSelectionnee === categorie
                  ? styles.selectedText
                  : styles.categoryText
              }
            >
              {categorie}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        style={styles.filterButton}
        onPress={() =>
          setDisponiblesUniquement(!disponiblesUniquement)
        }
      >
        <Text style={styles.filterText}>
          {disponiblesUniquement
            ? 'Afficher tous les livres'
            : 'Disponibles uniquement'}
        </Text>
      </Pressable>

      <FlatList
        style={styles.list}
        data={livresFiltres}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text>Aucun livre trouvé.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.bookTitle}>{item.titre}</Text>
            <Text>Auteur : {item.auteur}</Text>
            <Text>Catégorie : {item.categorie}</Text>
            <Text>Exemplaires : {item.totalExemplaires}</Text>
            <Text>
              Disponibles : {item.exemplairesDisponibles}
            </Text>

            <Pressable
              style={[
                styles.borrowButton,
                item.exemplairesDisponibles === 0 &&
                  styles.disabledButton,
              ]}
              disabled={item.exemplairesDisponibles === 0}
              onPress={() => emprunter(item.id)}
            >
              <Text style={styles.borrowText}>
                {item.exemplairesDisponibles > 0
                  ? 'Emprunter'
                  : 'Indisponible'}
              </Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 15,
  },
  categoryButton: {
    padding: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
  },
  selectedCategory: {
    backgroundColor: '#315b8a',
  },
  categoryText: {
    color: '#222',
  },
  selectedText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  filterButton: {
    padding: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  filterText: {
    color: '#222',
  },
  list: {
    marginTop: 15,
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
  borrowButton: {
    backgroundColor: '#315b8a',
    padding: 11,
    borderRadius: 8,
    marginTop: 12,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#999',
  },
  borrowText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
