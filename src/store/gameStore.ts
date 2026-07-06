import { create } from 'zustand';

export type GameScreen = 'menu' | 'game';

export interface GameStore {
  screen: GameScreen;
  chapter: number;
  scene: string;
  flags: Record<string, boolean>;
  isLoading: boolean;
  loadProgress: number;

  startNewGame: () => void;
  returnToMenu: () => void;
  setScene: (scene: string) => void;
  setFlag: (key: string, value?: boolean) => void;
  setLoading: (loading: boolean) => void;
  setLoadProgress: (progress: number) => void;
  reset: () => void;
}

const initialState = {
  screen: 'menu' as GameScreen,
  chapter: 0,
  scene: '',
  flags: {} as Record<string, boolean>,
  isLoading: false,
  loadProgress: 0,
};

// Zustand — общее состояние для React и Phaser (глава, сцена, флаги квестов)
export const useGameStore = create<GameStore>((set) => ({
  ...initialState,

  startNewGame: () =>
    set({
      screen: 'game',
      chapter: 1,
      scene: 'BootScene',
      flags: {},
      isLoading: true,
      loadProgress: 0,
    }),

  returnToMenu: () =>
    set({
      ...initialState,
      screen: 'menu',
    }),

  setScene: (scene) => set({ scene }),

  setFlag: (key, value = true) =>
    set((state) => ({
      flags: { ...state.flags, [key]: value },
    })),

  setLoading: (isLoading) => set({ isLoading }),

  setLoadProgress: (loadProgress) => set({ loadProgress }),

  reset: () => set({ ...initialState, screen: 'menu' }),
}));
