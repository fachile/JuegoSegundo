export type GameMode = 'classic' | 'variable' | 'chaos' | 'blind';

export interface GameModeConfig {
  id: GameMode;
  name: string;
  targetTime: number; // ms
  variableTargets?: number[]; // for variable mode
  chaosFactor: number; // 0 = no chaos, higher = more variation
  handVisible: boolean;
}

export const GAME_MODES: Record<GameMode, GameModeConfig> = {
  classic: {
    id: 'classic',
    name: 'Clásico',
    targetTime: 1000,
    chaosFactor: 0,
    handVisible: true,
  },
  variable: {
    id: 'variable',
    name: 'Variable',
    targetTime: 1000, // will be randomized
    variableTargets: [800, 1000, 1200, 1500],
    chaosFactor: 0,
    handVisible: true,
  },
  chaos: {
    id: 'chaos',
    name: 'Caos',
    targetTime: 1000,
    chaosFactor: 0.15, // 15% max speed variation
    handVisible: true,
  },
  blind: {
    id: 'blind',
    name: 'Ciego',
    targetTime: 1000,
    chaosFactor: 0,
    handVisible: false,
  },
};
