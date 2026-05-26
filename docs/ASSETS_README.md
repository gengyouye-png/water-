# Health Realm 圖片素材 README

這份文件給 Figma 設計與後續切圖使用。第一版程式已可用色塊跑流程；正式視覺進場後，再把下列圖片放到 `assets/` 對應資料夾。

## 建議資料夾

```text
assets/
├─ app/
├─ garden/backgrounds/
├─ garden/plants/
├─ garden/decorations/
└─ icons/
```

## App 基礎素材

| 檔名 | 用途 | 建議規格 |
| --- | --- | --- |
| `app_icon.png` | App icon | 1024x1024 PNG |
| `splash.png` | App 啟動畫面 | 2048x2048 PNG |
| `adaptive_icon_foreground.png` | Android adaptive icon 前景 | 透明背景 PNG |

## 花園場景

| 檔名 | 用途 |
| --- | --- |
| `garden_background_stage_1.png` | 初始花園背景 |
| `garden_background_stage_2.png` | 花園擴張背景 |
| `garden_background_stage_3.png` | 豐盛花園背景 |
| `garden_ground_tile.png` | 地面可重複材質 |
| `garden_sky_day.png` | 白天背景 |
| `garden_sky_evening.png` | 傍晚背景 |
| `garden_sky_rain.png` | 壓力偏高或恢復期背景 |

## 植物素材

每一種植物建議至少 3 個成長階段，方便對應 `Plant.level`。

| 類型 | 對應健康資料 | 檔名範例 |
| --- | --- | --- |
| Sleep plant | 睡眠 | `plant_sleep_lv1.png` / `plant_sleep_lv2.png` / `plant_sleep_lv3.png` |
| Mood plant | 心情 | `plant_mood_lv1.png` / `plant_mood_lv2.png` / `plant_mood_lv3.png` |
| Water plant | 飲水 | `plant_water_lv1.png` / `plant_water_lv2.png` / `plant_water_lv3.png` |
| Exercise plant | 運動 | `plant_exercise_lv1.png` / `plant_exercise_lv2.png` / `plant_exercise_lv3.png` |
| Food plant | 飲食 | `plant_food_lv1.png` / `plant_food_lv2.png` / `plant_food_lv3.png` |
| Recovery plant | 恢復力 | `plant_recovery_lv1.png` / `plant_recovery_lv2.png` / `plant_recovery_lv3.png` |

## UI 圖示

- 心情 5 段圖示：非常好、好、普通、低落、疲憊
- 睡眠圖示
- 飲水圖示
- 運動圖示
- 壓力圖示
- 飲食圖示
- 身體狀態圖示
- 任務完成圖示
- 種子圖示
- 金幣圖示
- 經驗值圖示

## Figma 命名建議

- `Icon/Mood/Great`
- `Icon/Mood/Good`
- `Icon/Mood/Neutral`
- `Icon/Mood/Low`
- `Icon/Mood/Tired`
- `Garden/Background/Stage1`
- `Garden/Plant/Sleep/Lv1`
- `Garden/Plant/Mood/Lv1`
- `Reward/Seed`
- `Reward/Coin`
- `Reward/Exp`

## 設計備註

- 第一版請維持溫柔、清楚、可長期看的視覺，不要讓低健康度畫面太像懲罰。
- 場景要能承接不同狀態：明亮、普通、疲憊、恢復中。
- 植物素材最好有透明背景，方便放進 `GardenView`。
- 背景圖請避免過暗，首頁需要同時顯示健康度與任務入口。
