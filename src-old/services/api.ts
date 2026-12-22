// Les fonctions fetch vers le serveur seront ajoutées ici.
export const API_BASE_URL = 'http://localhost:3000';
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
export async function getBooks() {
  return apiRequest('/api/books');
}

export async function addBook(book: any) {
  return apiRequest('/api/books', {
    method: 'POST',
    body: JSON.stringify(book),
  });
}

export async function updateBook(id: string, book: any) {
  return apiRequest(`/api/books/${id}`, {
    method: 'PUT',
    body: JSON.stringify(book),
  });
}

export async function deleteBook(id: string) {
  return apiRequest(`/api/books/${id}`, {
    method: 'DELETE',
  });
}