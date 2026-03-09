import type { User } from '../types';

// Comptes de test pour le développement
export const MOCK_USERS = [
  {
    email: 'membre@icp.mg',
    password: 'password123',
    user: {
      id: '1',
      nom: 'Rakoto',
      prenom: 'Rado',
      email: 'membre@icp.mg',
      telephone: '+261 34 00 000 01',
      role: 'member',
      statut: 'actif',
      ymsInscrit: true,
      language: 'fr',
      notifPush: true,
      notifEmail: false,
      notifWhatsapp: true,
      createdAt: '2025-01-01T00:00:00Z',
    } as User,
  },
  {
    email: 'attente@icp.mg',
    password: 'password123',
    user: {
      id: '2',
      nom: 'Razafy',
      prenom: 'Tiana',
      email: 'attente@icp.mg',
      telephone: '+261 34 00 000 02',
      role: 'member',
      statut: 'en_attente',
      ymsInscrit: false,
      language: 'fr',
      notifPush: true,
      notifEmail: false,
      notifWhatsapp: false,
      createdAt: '2025-02-01T00:00:00Z',
    } as User,
  },
];

// Simule un appel API avec délai
export const mockLogin = async (
  email: string,
  password: string
): Promise<{ user: User; token: string } | null> => {
  await new Promise((r) => setTimeout(r, 1200)); // Simule latence réseau

  const found = MOCK_USERS.find(
    (u) => u.email === email && u.password === password
  );

  if (!found) return null;

  return {
    user:  found.user,
    token: 'mock_token_' + found.user.id,
  };
};

export const mockRegister = async (data: {
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  password: string;
}): Promise<boolean> => {
  await new Promise((r) => setTimeout(r, 1500));
  // Mock : toujours succès si email pas déjà pris
  const exists = MOCK_USERS.find((u) => u.email === data.email);
  return !exists;
};