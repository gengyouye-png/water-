import { GameState } from '@/types/game';

export function createInitialGameState(userId: string): GameState {
  return {
    userId,
    level: 1,
    exp: 0,
    coins: 0,
    gardenStage: 1,
    unlockedItems: ['starter-path'],
    activeDecorations: [],
    lastUpdatedAt: new Date().toISOString(),
    plants: [
      { id: 'plant-sleep', type: 'sleep', level: 1, growth: 20, position: { x: 24, y: 58 } },
      { id: 'plant-mood', type: 'mood', level: 1, growth: 16, position: { x: 58, y: 44 } },
      { id: 'plant-water', type: 'water', level: 1, growth: 12, position: { x: 72, y: 70 } },
    ],
  };
}
