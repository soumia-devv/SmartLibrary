
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { books as livresInitiaux } from '../data/books';
import { Livre } from '../types';

type BooksContextType = {
  books: Livre[];
  addBook: (livre: Livre) => void;
  updateBook: (id: string, livreModifie: Livre) => void;
  deleteBook: (id: string) => void;
};

const BooksContext = createContext<BooksContextType | undefined>(undefined);

const STORAGE_KEY = '@smartlibrary_books';

export function BooksProvider({ children }: { children: ReactNode }) {
  const [books, setBooks] = useState<Livre[]>(livresInitiaux);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const chargerLivres = async () => {
      try {
        const donnees = await AsyncStorage.getItem(STORAGE_KEY);

        if (donnees !== null) {
          setBooks(JSON.parse(donnees));
        }
      } catch (error) {
        console.log('Erreur de chargement:', error);
      } finally {
        setIsLoaded(true);
      }
    };

    chargerLivres();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const sauvegarderLivres = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(books));
      } catch (error) {
        console.log('Erreur de sauvegarde:', error);
      }
    };

    sauvegarderLivres();
  }, [books, isLoaded]);

  const addBook = (livre: Livre) => {
    setBooks((anciensLivres) => [...anciensLivres, livre]);
  };

  const updateBook = (id: string, livreModifie: Livre) => {
    setBooks((anciensLivres) =>
      anciensLivres.map((livre) =>
        String(livre.id) === String(id) ? livreModifie : livre
      )
    );
  };

  const deleteBook = (id: string) => {
    setBooks((anciensLivres) =>
      anciensLivres.filter((livre) => String(livre.id) !== String(id))
    );
  };

  if (!isLoaded) return null;

  return (
    <BooksContext.Provider
      value={{ books, addBook, updateBook, deleteBook }}
    >
      {children}
    </BooksContext.Provider>
  );
}

export function useBooks() {
  const context = useContext(BooksContext);

  if (!context) {
    throw new Error('useBooks doit être utilisé dans BooksProvider');
  }

  return context;
}
