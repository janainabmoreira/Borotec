import { SANEAMENTO } from './saneamento';
import type { SectorContent } from './types';

// Lista das páginas de aplicação publicadas. A rota de cada uma é registrada
// em App.tsx; o hub /aplicacoes lê esta lista. Para criar uma nova aplicação:
// novo arquivo em src/content/setores, acrescentar aqui, em App.tsx (Route),
// em scripts/lineMap.mjs (STATIC_ROUTES) e em scripts/buildRoutes.mjs.
// Felipe (Borotec) vai ajudar com pelo menos uma aplicação por família.
export interface SectorEntry {
  content: SectorContent;
  /** Família de produtos a que a aplicação pertence. */
  family: 'Boroscópios' | 'Termografia' | 'Detectores de Gás';
  summary: string;
}

export const SECTORS: SectorEntry[] = [
  {
    content: SANEAMENTO,
    family: 'Detectores de Gás',
    summary: 'H2S, metano e falta de oxigênio em redes de esgoto, elevatórias e ETEs, com os limites da NR-15 e da NR-33.',
  },
];
