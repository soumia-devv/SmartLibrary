
import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

import { livresInitiaux } from '../data/books';
import type { Livre, Emprunt } from '../types';

const empruntsInitiaux: Emprunt[] = [
  {
    id: 'e1',
    livreId: 'l1',
    emprunteur: 'Amine',
    dateEmprunt: '2026-12-20',
  },
  {
    id: 'e2',
    livreId: 'l2',
    emprunteur: 'Salma',
    dateEmprunt: '2026-12-21',
  },
  {
    id: 'e3',
    livreId: 'l2',
    emprunteur: 'Omar',
    dateEmprunt: '2026-12-21',
  },
];

type LibraryContextType = {
  livres: Livre[];
  emprunts: Emprunt[];
  ajouterEmprunt: (livreId: string, emprunteur: string) => boolean;
  retournerEmprunt: (empruntId: string) => void;
};

const LibraryContext = createContext<LibraryContextType | undefined>(
  undefined
);

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [livres, setLivres] = useState(livresInitiaux);
  const [emprunts, setEmprunts] = useState(empruntsInitiaux);

  const ajouterEmprunt = (livreId: string, emprunteur: string) => {
    const livre = livres.find((l) => l.id === livreId);

    if (!livre || livre.exemplairesDisponibles <= 0) {
      return false;
    }

    setLivres((anciens) =>
      anciens.map((l) =>
        l.id === livreId
          ? { ...l, exemplairesDisponibles: l.exemplairesDisponibles - 1 }
          : l
      )
    );

    const nouvelEmprunt: Emprunt = {
      id: Date.now().toString(),
      livreId,
      emprunteur,
      dateEmprunt: new Date().toISOString().slice(0, 10),
    };

    setEmprunts((anciens) => [...anciens, nouvelEmprunt]);

    return true;
  };

  const retournerEmprunt = (empruntId: string) => {
    const emprunt = emprunts.find((e) => e.id === empruntId);

    if (!emprunt || emprunt.dateRetour) return;

    setEmprunts((anciens) =>
      anciens.map((e) =>
        e.id === empruntId
          ? { ...e, dateRetour: new Date().toISOString().slice(0, 10) }
          : e
      )
    );

    setLivres((anciens) =>
      anciens.map((l) =>
        l.id === emprunt.livreId
          ? {
              ...l,
              exemplairesDisponibles: Math.min(
                l.totalExemplaires,
                l.exemplairesDisponibles + 1
              ),
            }
          : l
      )
    );
  };

  return (
    <LibraryContext.Provider
      value={{
        livres,
        emprunts,
        ajouterEmprunt,
        retournerEmprunt,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);

  if (!context) {
    throw new Error('useLibrary doit être utilisé dans LibraryProvider');
  }

  return context;
}
