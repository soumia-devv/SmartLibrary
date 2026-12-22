import type { Livre } from '../types';

export const livresInitiaux: Livre[] = [
  { id: 'l1',
     titre: 'Introduction à Python',
      auteur: 'Mark Lutz', 
      categorie: 'Informatique',
       totalExemplaires: 3 ,
     exemplairesDisponibles: 2, },
  { id: 'l2',
     titre: 'Les réseaux informatiques',
      auteur: 'Andrew Tanenbaum',
       categorie: 'Réseaux',
        totalExemplaires: 2,
      exemplairesDisponibles: 0, },
];
