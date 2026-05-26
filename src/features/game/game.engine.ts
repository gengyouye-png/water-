import { GameState, Plant, PlantType } from '@/types/game';
import { HealthStatus } from '@/types/health';
import { DailyRecord } from '@/types/record';
import { clampScore } from '@/utils/score';

const plantGrowthByRecord: Record<PlantType, (record: DailyRecord, health: HealthStatus) => number> = {
  sleep: (record) => record.sleepQuality * 6,
  mood: (record) => record.mood * 5,
  exercise: (record) => Math.min(record.exerciseMinutes, 45),
  water: (record) => Math.min(record.waterCups * 8, 60),
  food: (record) => record.foodQuality * 5,
  recovery: (_record, health) => health.recovery * 0.35,
};

function calculateExpGain(health: HealthStatus) {
  // 分數高會有較多成長，但低分也會給基本經驗，避免使用者覺得被懲罰。
  return Math.round(12 + health.healthScore * 0.35);
}

function calculateCoinsGain(record: DailyRecord) {
  const basicCareActions = [
    record.waterCups >= 4,
    record.exerciseMinutes >= 10,
    record.sleepHours >= 6,
    record.foodQuality >= 3,
  ];

  return basicCareActions.filter(Boolean).length * 3;
}

function calculateGardenStage(exp: number) {
  return Math.max(1, Math.floor(exp / 120) + 1);
}

function growPlant(plant: Plant, record: DailyRecord, health: HealthStatus): Plant {
  const growthGain = plantGrowthByRecord[plant.type](record, health);
  const nextGrowth = clampScore(plant.growth + growthGain);
  const levelGain = nextGrowth >= 100 ? 1 : 0;

  return {
    ...plant,
    level: plant.level + levelGain,
    growth: levelGain ? nextGrowth - 100 : nextGrowth,
  };
}

export function updateGameState(
  currentGameState: GameState,
  healthStatus: HealthStatus,
  record: DailyRecord,
): GameState {
  const expGain = calculateExpGain(healthStatus);
  const nextExp = currentGameState.exp + expGain;

  return {
    ...currentGameState,
    exp: nextExp,
    level: calculateGardenStage(nextExp),
    coins: currentGameState.coins + calculateCoinsGain(record),
    plants: currentGameState.plants.map((plant) => growPlant(plant, record, healthStatus)),
    gardenStage: calculateGardenStage(nextExp),
    lastUpdatedAt: new Date().toISOString(),
  };
}
