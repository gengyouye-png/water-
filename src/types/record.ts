export type Rating = 1 | 2 | 3 | 4 | 5;

export type DailyRecord = {
  id: string;
  userId: string;
  date: string;
  mood: Rating;
  sleepHours: number;
  sleepQuality: Rating;
  stressLevel: Rating;
  waterCups: number;
  exerciseMinutes: number;
  foodQuality: Rating;
  bodyCondition: Rating;
  note?: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateDailyRecordInput = Omit<DailyRecord, 'id' | 'createdAt' | 'updatedAt'>;
