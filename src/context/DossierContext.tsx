import { createContext, useContext } from 'react';
import type { fetchDossierData } from '../lib/dossierService';

export type LiveDossierData = Awaited<ReturnType<typeof fetchDossierData>>;

const DossierContext = createContext<LiveDossierData | null>(null);

export const DossierProvider = DossierContext.Provider;

export function useDossier() {
    return useContext(DossierContext);
}