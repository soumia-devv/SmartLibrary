
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';

import {
  addBook as apiAddBook,
  deleteBook as apiDeleteBook,
  updateBook as apiUpdateBook,
  getBooks,
} from '../services/api';

import { Livre } from '../types';

type BooksContextType = {
  books: Livre[];
  addBook: (livre: Livre) => Promise<void>;
  updateBook: (id: string, livre: Livre) => Promise<void>;
  deleteBook: (id: string) => Promise<void>;
};

const BooksContext = createContext<BooksContextType | undefined>(undefined);

export function BooksProvider({ children }: { children: ReactNode }) {
  const [books, setBooks] = useState<Livre[]>([]);

  useEffect(() => {
    getBooks()
      .then(setBooks)
      .catch(error => console.log('Erreur chargement:', error));
  }, []);

  const addBook = async (livre: Livre) => {
    const data = await apiAddBook(livre);
    const nouveauLivre: Livre = {
      ...livre,
      id: data._id,
    };
    setBooks(old => [...old, nouveauLivre]);
  };

  const updateBook = async (id: string, livre: Livre) => {
    const data = await apiUpdateBook(id, livre);
    const livreModifie: Livre = {
      ...livre,
      id: data._id,
    };
    setBooks(old => old.map(b => b.id === id ? livreModifie : b));
  };

  const deleteBook = async (id: string) => {
    await apiDeleteBook(id);
    setBooks(old => old.filter(b => b.id !== id));
  };

  return (
    <BooksContext.Provider value={{ books, addBook, updateBook, deleteBook }}>
      {children}
    </BooksContext.Provider>
  );
}

export function useBooks() {
  const context = useContext(BooksContext);
  if (!context) throw new Error('useBooks doit être utilisé dans BooksProvider');
  return context;
}
