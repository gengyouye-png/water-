# Health Realm 系統圖

## 模組架構

```mermaid
flowchart TD
  UI[UI Layer Screens + Components] --> Store[Zustand App Store]
  Store --> Record[Daily Record Feature]
  Store --> Health[Health Score Engine]
  Store --> Game[Game Engine]
  Store --> Tasks[Task Generator]
  Store --> Reports[Reports Feature]
  Health --> Types[Shared Types]
  Game --> Types
  Tasks --> Types
```

## 每日紀錄流程

```mermaid
flowchart LR
  A[使用者填寫每日狀態] --> B[DailyRecord]
  B --> C[calculateHealthStatus]
  C --> D[HealthStatus]
  D --> E[updateGameState]
  E --> F[GameState]
  F --> G[首頁花園更新]
```

## 資料生命週期

```mermaid
sequenceDiagram
  participant U as User
  participant R as DailyRecordScreen
  participant S as AppStore
  participant H as HealthScoreEngine
  participant G as GameEngine
  participant Home as HomeScreen

  U->>R: 送出今日狀態
  R->>S: submitRecord(record)
  S->>H: calculateHealthStatus(record)
  H-->>S: healthStatus
  S->>G: updateGameState(gameState, healthStatus, record)
  G-->>S: nextGameState
  S-->>Home: 重新渲染健康度與花園
```

## 未來後端接法

```mermaid
flowchart TD
  App[React Native App] --> Local[Local Storage]
  App --> API[Service Layer]
  API --> Auth[Auth Service]
  API --> DB[(Supabase/Firebase)]
  DB --> Records[daily_records]
  DB --> Health[health_statuses]
  DB --> Game[game_states + plants]
  DB --> Tasks[tasks]
```

## 核心檔案

- `src/features/health-score/healthScore.engine.ts`：健康度計算，不碰 UI。
- `src/features/game/game.engine.ts`：花園成長規則，不碰畫面。
- `src/features/tasks/task.generator.ts`：每日任務產生。
- `src/store/useAppStore.ts`：第一版本地狀態中心，之後可接資料庫。
- `src/components/game/GardenView.tsx`：花園呈現層，之後替換成正式圖片素材。
