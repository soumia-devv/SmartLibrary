
export interface Livre {
  id: string;
  titre: string;
  auteur: string;
  categorie: string;
  totalExemplaires: number;
  exemplairesDisponibles: number;
  description?: string;
}

export type Emprunt = {
  id: string;
  livreId: string;
  emprunteur: string;
  dateEmprunt: string;
  dateRetour?: string;
};
