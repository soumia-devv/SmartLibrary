
import { Livre } from '../types';

export const API_BASE_URL = 'http://192.168.100.182:5000/api';

// Récupérer les livres
export async function getBooks(): Promise<Livre[]> {
  const response = await fetch(`${API_BASE_URL}/books`);

  if (!response.ok) {
    throw new Error('Erreur chargement livres');
  }

  const data = await response.json();

  return data.map((book: any) => ({
    id: book._id,
    titre: book.titre,
    auteur: book.auteur,
    categorie: book.categorie,
    totalExemplaires: book.totalExemplaires,
    exemplairesDisponibles: book.exemplairesDisponibles,
    description: book.description,
  }));
}

// Ajouter un livre
export async function addBook(livre: Livre) {
  const response = await fetch(`${API_BASE_URL}/books`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(livre),
  });

  if (!response.ok) throw new Error('Erreur ajout livre');

  return response.json();
}

// Modifier un livre
export async function updateBook(id: string, livre: Livre) {
  const response = await fetch(`${API_BASE_URL}/books/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(livre),
  });

  if (!response.ok) throw new Error('Erreur modification livre');

  return response.json();
}

// Supprimer un livre
export async function deleteBook(id: string) {
  const response = await fetch(`${API_BASE_URL}/books/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) throw new Error('Erreur suppression livre');
}
