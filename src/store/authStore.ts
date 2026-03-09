import { create } from 'zustand';
import type { User, Role } from '../types';
import { Storage } from '../utils/storage';

interface AuthState {
  user:      User | null;
  token:     string | null;
  role:      Role;
  isLogged:  boolean;
  isLoading: boolean;

  login:      (user: User, token: string) => Promise<void>;
  logout:     () => Promise<void>;
  setLoading: (loading: boolean) => void;
  updateUser: (updates: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user:      null,
  token:     null,
  role:      'visitor',
  isLogged:  false,
  isLoading: false,

  login: async (user, token) => {
    // Persiste dans SecureStore
    await Promise.all([
      Storage.setToken(token),
      Storage.setUser(user),
    ]);
    set({ user, token, role: user.role, isLogged: true });
  },

  logout: async () => {
    await Storage.clearAll();
    set({ user: null, token: null, role: 'visitor', isLogged: false });
  },

  setLoading: (isLoading) => set({ isLoading }),

  updateUser: (updates) => set((state) => {
    const updated = state.user ? { ...state.user, ...updates } : null;
    if (updated) Storage.setUser(updated); // Sync SecureStore
    return { user: updated };
  }),
}));