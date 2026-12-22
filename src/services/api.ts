
import type { Livre } from '../types';

export const API_BASE_URL = 'http://192.168.100.53:5000';

export async function apiRequest(
  endpoint: string,
  options: RequestInit = {}
) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Erreur HTTP: ${response.status}`);
  }

  return response.json();
}

// Convertir les données MongoDB vers le type Livre
function convertirLivre(book: any): Livre {
  return {
    id: book._id,
    titre: book.titre,
    auteur: book.auteur,
    categorie: book.categorie,
    totalExemplaires: book.totalExemplaires,
    exemplairesDisponibles: book.exemplairesDisponibles,
    description: book.description,
  };
}

export async function getBooks(): Promise<Livre[]> {
  const data = await apiRequest('/api/books');
  return data.map(convertirLivre);
}

export async function addBook(
  book: Omit<Livre, 'id'>
): Promise<Livre> {
  const data = await apiRequest('/api/books', {
    method: 'POST',
    body: JSON.stringify(book),
  });

  return convertirLivre(data);
}

export async function updateBook(
  id: string,
  book: Partial<Omit<Livre, 'id'>>
): Promise<Livre> {
  const data = await apiRequest(`/api/books/${id}`, {
    method: 'PUT',
    body: JSON.stringify(book),
  });

  return convertirLivre(data);
}

export async function deleteBook(id: string): Promise<void> {
  await apiRequest(`/api/books/${id}`, {
    method: 'DELETE',
  });
}
