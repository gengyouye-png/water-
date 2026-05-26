export type TaskType = 'body' | 'sleep' | 'mood' | 'water' | 'food' | 'recovery';

export type Task = {
  id: string;
  userId: string;
  date: string;
  type: TaskType;
  title: string;
  rewardType: 'exp' | 'coins' | 'seed';
  rewardAmount: number;
  completed: boolean;
  completedAt?: string;
};
