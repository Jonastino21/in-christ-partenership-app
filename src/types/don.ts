export type StatutDon = 'en_attente' | 'recu' | 'rejete';
export type ModePaiement = 'mobile_money' | 'banque' | 'western_union' | 'autre';
export type CanalNotification = 'push' | 'email' | 'whatsapp';
export type Periodicite = 'semaine_1' | 'semaine_2' | 'semaine_3' | 'semaine_4';

export interface Don {
  id: string;
  montant: number;
  mode: ModePaiement;
  reference?: string;
  statut: StatutDon;
  date: string;
  preuveUrl?: string;
  commentaire?: string;
}

export interface ConfigDon {
  montant: number;
  periodicite: Periodicite;
  canal: CanalNotification;
}