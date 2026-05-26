export type PlantType = 'sleep' | 'mood' | 'exercise' | 'water' | 'food' | 'recovery';

export type Plant = {
  id: string;
  type: PlantType;
  level: number;
  growth: number;
  position: {
    x: number;
    y: number;
  };
};

export type GameState = {
  userId: string;
  level: number;
  exp: number;
  coins: number;
  gardenStage: number;
  plants: Plant[];
  unlockedItems: string[];
  activeDecorations: string[];
  lastUpdatedAt: string;
};
