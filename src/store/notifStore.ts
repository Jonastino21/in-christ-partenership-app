import { create } from 'zustand';

export interface Notif {
  id:     string;
  titre:  string;
  corps:  string;
  date:   string;
  lue:    boolean;
  type:   'yms' | 'don' | 'communaute' | 'general';
}

interface NotifStore {
  notifs:         Notif[];
  nonLues:        number;
  markAllAsRead:  () => void;
  markAsRead:     (id: string) => void;
  addNotif:       (n: Notif) => void;   // pour le temps réel plus tard
}

const MOCK_NOTIFS: Notif[] = [
  { id: '1', titre: 'Module débloqué !',       corps: 'Le module "Prière et Méditation" est maintenant disponible.', date: new Date().toISOString(), lue: false, type: 'yms' },
  { id: '2', titre: 'Don confirmé ✅',          corps: 'Votre don de 100 000 Ar a été confirmé par un responsable.',  date: new Date(Date.now() - 86400000).toISOString(), lue: false, type: 'don' },
  { id: '3', titre: 'Nouvelle actualité',       corps: 'Une nouvelle actualité a été publiée dans la communauté.',    date: new Date(Date.now() - 172800000).toISOString(), lue: true,  type: 'communaute' },
];

export const useNotifStore = create<NotifStore>((set, get) => ({
  notifs:   MOCK_NOTIFS,
  nonLues:  MOCK_NOTIFS.filter(n => !n.lue).length,

  markAllAsRead: () => set(s => ({
    notifs:  s.notifs.map(n => ({ ...n, lue: true })),
    nonLues: 0,
  })),

  markAsRead: (id) => set(s => {
    const notifs = s.notifs.map(n => n.id === id ? { ...n, lue: true } : n);
    return { notifs, nonLues: notifs.filter(n => !n.lue).length };
  }),

  addNotif: (n) => set(s => ({
    notifs:  [n, ...s.notifs],
    nonLues: s.nonLues + (n.lue ? 0 : 1),
  })),
}));