import { Task } from '@/types/task';

const dailyTaskTemplates = [
  { type: 'water', title: '今天喝 4 杯水', rewardType: 'coins', rewardAmount: 8 },
  { type: 'body', title: '散步或伸展 5 分鐘', rewardType: 'exp', rewardAmount: 12 },
  { type: 'mood', title: '寫下一件今天還可以的事', rewardType: 'seed', rewardAmount: 1 },
] as const;

export function generateDailyTasks(userId: string, date: string): Task[] {
  return dailyTaskTemplates.map((template, index) => ({
    id: `${date}-${template.type}-${index}`,
    userId,
    date,
    type: template.type,
    title: template.title,
    rewardType: template.rewardType,
    rewardAmount: template.rewardAmount,
    completed: false,
  }));
}
