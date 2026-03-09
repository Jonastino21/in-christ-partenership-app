import { create } from 'zustand';
import type { Module } from '../types';

interface YmsState {
  modules:   Module[];
  isInscrit: boolean;

  setModules:   (modules: Module[]) => void;
  updateModule: (id: number, updates: Partial<Module>) => void;
  setInscrit:   (inscrit: boolean) => void;
  getProgression: () => { termine: number; total: number };
}

export const useYmsStore = create<YmsState>((set, get) => ({
  modules:   [],
  isInscrit: false,

  setModules: (modules) => set({ modules }),

  updateModule: (id, updates) => set((state) => ({
    modules: state.modules.map((m) =>
      m.id === id ? { ...m, ...updates } : m
    ),
  })),

  setInscrit: (isInscrit) => set({ isInscrit }),

  getProgression: () => {
    const { modules } = get();
    return {
      termine: modules.filter((m) => m.statut === 'termine').length,
      total:   modules.length,
    };
  },
}));