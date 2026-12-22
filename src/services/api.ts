import type { Livre } from '../types';

// Adresse du serveur
export const API_BASE_URL = 'http://localhost:5000';

// Fonction générale pour communiquer avec le serveur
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

// Récupérer tous les livres
export async function getBooks(): Promise<Livre[]> {
  return apiRequest('/api/books');
}

// Ajouter un livre
export async function addBook(
  book: Omit<Livre, 'id'>
): Promise<Livre> {
  return apiRequest('/api/books', {
    method: 'POST',
    body: JSON.stringify(book),
  });
}

// Modifier un livre
export async function updateBook(
  id: string,
  book: Partial<Omit<Livre, 'id'>>
): Promise<Livre> {
  return apiRequest(`/api/books/${id}`, {
    method: 'PUT',
    body: JSON.stringify(book),
  });
}

// Supprimer un livre
export async function deleteBook(id: string): Promise<void> {
  return apiRequest(`/api/books/${id}`, {
    method: 'DELETE',
  });
}                                                                                                                                                                                                                                                                                                                                                                                                  