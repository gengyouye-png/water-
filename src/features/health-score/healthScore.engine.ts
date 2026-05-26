import { healthScoreWeights } from '@/features/health-score/healthScore.config';
import { DailyRecord } from '@/types/record';
import { HealthStatus } from '@/types/health';
import { clampScore } from '@/utils/score';

function calculateSleepScore(hours: number, quality: number) {
  // 以 7.5 小時當作第一版的理想睡眠中心，品質分數用來修正主觀感受。
  const hourScore = clampScore((hours / 7.5) * 100);
  const qualityScore = quality * 20;

  return Math.round(hourScore * 0.65 + qualityScore * 0.35);
}

export function calculateHealthStatus(record: DailyRecord): HealthStatus {
  const sleepScore = calculateSleepScore(record.sleepHours, record.sleepQuality);
  const moodScore = record.mood * 20;
  const stressScore = (6 - record.stressLevel) * 20;
  const waterScore = clampScore((record.waterCups / 8) * 100);
  const exerciseScore = clampScore((record.exerciseMinutes / 30) * 100);
  const foodScore = record.foodQuality * 20;

  const healthScore =
    sleepScore * healthScoreWeights.sleep +
    moodScore * healthScoreWeights.mood +
    stressScore * healthScoreWeights.stress +
    waterScore * healthScoreWeights.water +
    exerciseScore * healthScoreWeights.exercise +
    foodScore * healthScoreWeights.food;

  return {
    userId: record.userId,
    date: record.date,
    healthScore: Math.round(healthScore),
    energy: Math.round((sleepScore + exerciseScore) / 2),
    moodScore,
    recovery: Math.round((sleepScore + stressScore) / 2),
    balance: Math.round((healthScore + stressScore) / 2),
  };
}
