import * as SecureStore from 'expo-secure-store';
import type { User } from '../types';

const KEYS = {
  TOKEN: 'icp_token',
  USER:  'icp_user',
} as const;

export const Storage = {
  getToken:    () => SecureStore.getItemAsync(KEYS.TOKEN),
  setToken:    (token: string) => SecureStore.setItemAsync(KEYS.TOKEN, token),
  removeToken: () => SecureStore.deleteItemAsync(KEYS.TOKEN),

  getUser: async (): Promise<User | null> => {
    const raw = await SecureStore.getItemAsync(KEYS.USER);
    return raw ? JSON.parse(raw) : null;
  },
  setUser: (user: User) =>
    SecureStore.setItemAsync(KEYS.USER, JSON.stringify(user)),
  removeUser: () => SecureStore.deleteItemAsync(KEYS.USER),

  clearAll: async () => {
    await Promise.all([
      SecureStore.deleteItemAsync(KEYS.TOKEN),
      SecureStore.deleteItemAsync(KEYS.USER),
    ]);
  },
};