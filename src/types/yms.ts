export type StatutModule = 'verrouille' | 'en_cours' | 'termine' | 'echec_reparation';
export type SectionYMS = 'A' | 'B' | 'C' | 'parallele';

export interface Module {
  id: number;
  titre: string;
  section: SectionYMS;
  ordre: number;
  statut: StatutModule;
  note?: number;
  noteRepechage?: number;
  tentatives: number;
  contenu?: string;
  pdfUrl?: string;
}

export interface Question {
  id: number;
  texte: string;
  options: string[];
  correctIndex: number;
}

export interface ResultatExamen {
  moduleId: number;
  note: number;
  estRepechage: boolean;
  succes: boolean;
  moduleSuivantDebloque?: number;
}