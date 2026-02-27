import { create } from "zustand";

/**
 * App-wide store (Zustand).
 * Add more slices here as the app grows, or split into
 * separate stores under `stores/` directory.
 */

interface AppState {
  /** Whether onboarding has been completed */
  isOnboarded: boolean;
  setOnboarded: (value: boolean) => void;

  /** Current user profile (null = not logged in) */
  user: User | null;
  setUser: (user: User | null) => void;

  /** Reset entire store */
  reset: () => void;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

const initialState = {
  isOnboarded: false,
  user: null,
};

export const useAppStore = create<AppState>()((set) => ({
  ...initialState,

  setOnboarded: (value) => set({ isOnboarded: value }),

  setUser: (user) => set({ user }),

  reset: () => set(initialState),
}));
