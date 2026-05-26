import { create } from 'zustand';

import { calculateHealthStatus } from '@/features/health-score/healthScore.engine';
import { createInitialGameState } from '@/features/game/initialGameState';
import { updateGameState } from '@/features/game/game.engine';
import { generateDailyTasks } from '@/features/tasks/task.generator';
import { DailyRecord } from '@/types/record';
import { GameState } from '@/types/game';
import { HealthStatus } from '@/types/health';
import { Task } from '@/types/task';
import { todayKey } from '@/utils/date';

const demoUserId = 'local-user';

type AppState = {
  records: DailyRecord[];
  healthStatus?: HealthStatus;
  gameState: GameState;
  tasks: Task[];
  submitRecord: (record: DailyRecord) => void;
  toggleTask: (taskId: string) => void;
};

export const useAppStore = create<AppState>((set, get) => ({
  records: [],
  gameState: createInitialGameState(demoUserId),
  tasks: generateDailyTasks(demoUserId, todayKey()),
  submitRecord: (record) => {
    const healthStatus = calculateHealthStatus(record);
    const gameState = updateGameState(get().gameState, healthStatus, record);

    set((state) => ({
      records: [record, ...state.records.filter((item) => item.date !== record.date)],
      healthStatus,
      gameState,
    }));
  },
  toggleTask: (taskId) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed: !task.completed,
              completedAt: task.completed ? undefined : new Date().toISOString(),
            }
          : task,
      ),
    }));
  },
}));
