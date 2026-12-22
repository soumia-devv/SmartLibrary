import { Livre } from '../types';

export const books: Livre[] = [
  {
    id: '1',
    titre: 'Introduction à Python',
    auteur: 'Guido van Rossum',
    categorie: 'Informatique',
    totalExemplaires: 3,
    exemplairesDisponibles: 3,
    description: 'Apprendre les bases du langage Python.',
  },
  {
    id: '2',
    titre: 'Les réseaux informatiques',
    auteur: 'Andrew S. Tanenbaum',
    categorie: 'Réseaux',
    totalExemplaires: 4,
    exemplairesDisponibles: 4,
    description: 'Découvrir les réseaux informatiques.',
  },
  {
    id: '3',
    titre: 'JavaScript pour débutants',
    auteur: 'John Resig',
    categorie: 'Programmation',
    totalExemplaires: 5,
    exemplairesDisponibles: 5,
    description: 'Apprendre les bases de JavaScript.',
  },
];