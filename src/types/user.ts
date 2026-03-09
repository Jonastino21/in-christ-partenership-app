export type Role = 'visitor' | 'member' | 'admin';
export type StatutCompte = 'en_attente' | 'actif' | 'bloque';
export type Language = 'fr' | 'mg' | 'en';

export interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  role: Role;
  statut: StatutCompte;
  ymsInscrit: boolean;
  photoUrl?: string;
  language: Language;
  notifPush: boolean;
  notifEmail: boolean;
  notifWhatsapp: boolean;
  createdAt: string;
}