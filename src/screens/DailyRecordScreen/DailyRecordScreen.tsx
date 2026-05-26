import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Section } from '@/components/ui/Section';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { useAppStore } from '@/store/useAppStore';
import { DailyRecord } from '@/types/record';
import { todayKey } from '@/utils/date';

function createDemoRecord(): DailyRecord {
  const now = new Date().toISOString();

  return {
    id: `record-${todayKey()}`,
    userId: 'local-user',
    date: todayKey(),
    mood: 4,
    sleepHours: 7,
    sleepQuality: 4,
    stressLevel: 2,
    waterCups: 6,
    exerciseMinutes: 20,
    foodQuality: 4,
    bodyCondition: 4,
    note: '第一版先用示範資料，之後接上 Figma 表單元件。',
    createdAt: now,
    updatedAt: now,
  };
}

export function DailyRecordScreen() {
  const submitRecord = useAppStore((state) => state.submitRecord);

  return (
    <Screen>
      <Section title="每日紀錄">
        <View style={styles.panel}>
          <Text style={styles.text}>這裡會接 Figma 的心情、睡眠、飲水、運動與壓力輸入元件。</Text>
          <Text style={styles.muted}>目前按下按鈕會送出一筆示範紀錄，讓健康度與花園流程先跑起來。</Text>
        </View>
        <Button title="送出今日示範紀錄" onPress={() => submitRecord(createDemoRecord())} />
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.md,
  },
  text: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 24,
  },
  muted: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 21,
  },
});
