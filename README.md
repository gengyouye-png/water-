# Health Realm

Health Realm 是一款以「每日健康狀態」驅動遊戲世界的紀錄 App。第一版主軸是生命花園：使用者每天記錄睡眠、心情、壓力、飲水、運動與飲食，系統會計算健康度並讓花園成長。

## 技術選型

- React Native / Expo
- TypeScript
- Zustand
- React Navigation
- 後端預留：Supabase 或 Firebase

## 啟動方式

```bash
npm install
npm run start
```

目前專案已先建立程式骨架，尚未安裝依賴。安裝後可用 Expo Go 或模擬器預覽。

備註：Expo 官方 SDK 頁面顯示 SDK 56 於 2026-05-21 發布，並標示 React Native 0.85 與 React 19.2，因此本專案先以 SDK 56 作為基準。

## 系統架構

```mermaid
flowchart TD
  A[DailyRecordScreen 每日紀錄] --> B[record state]
  B --> C[HealthScoreEngine 健康度計算]
  C --> D[GameEngine 遊戲世界更新]
  D --> E[Zustand Store]
  E --> F[HomeScreen 花園首頁]
  E --> G[TaskScreen 今日任務]
  E --> H[ReportScreen 趨勢]
```

## 資料流程

```mermaid
sequenceDiagram
  participant User as 使用者
  participant Record as 每日紀錄頁
  participant Health as HealthScoreEngine
  participant Game as GameEngine
  participant Store as App Store
  participant Home as 花園首頁

  User->>Record: 填寫今日狀態
  Record->>Health: calculateHealthStatus(record)
  Health-->>Record: HealthStatus
  Record->>Game: updateGameState(gameState, healthStatus, record)
  Game-->>Store: nextGameState
  Store-->>Home: 更新健康度與花園
```

## 主要資料夾

```text
src/
├─ app/                 App 入口
├─ navigation/          底部導覽與路由
├─ screens/             頁面
├─ components/          共用 UI、健康元件、遊戲元件
├─ features/            健康度、遊戲、任務等核心邏輯
├─ store/               Zustand 狀態管理
├─ types/               TypeScript 型別
├─ constants/           顏色、間距、字體
└─ utils/               日期、分數等工具
```

## Figma 對應元件命名

- `Button/Primary` -> `src/components/ui/Button.tsx`
- `Health/ScoreBadge` -> `src/components/health/HealthScoreBadge.tsx`
- `Game/GardenView` -> `src/components/game/GardenView.tsx`
- `Input/MoodPicker` -> 待建立
- `Input/SleepInput` -> 待建立
- `Input/StressSlider` -> 待建立
- `Task/TaskItem` -> 目前在 `TaskScreen`，之後可拆成元件
- `Report/LineChart` -> 待建立

## 圖片與系統文件

- 圖片與美術素材需求：`docs/ASSETS_README.md`
- 系統圖與流程備註：`docs/SYSTEM_DIAGRAM.md`

## 第一版狀態

目前已完成：

- Expo/TypeScript 專案骨架
- 底部導覽架構
- 首頁花園佔位畫面
- 每日示範紀錄流程
- 健康度計算 engine
- 遊戲成長 engine
- 任務產生與完成狀態
- README、圖片需求與系統圖

下一步建議：

- 依照 Figma 設計拆出 `MoodPicker`、`SleepInput`、`StressSlider`
- 把示範紀錄改成真實表單
- 加入本地儲存
- 接 Supabase/Firebase
