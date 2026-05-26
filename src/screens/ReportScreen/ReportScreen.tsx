import { StyleSheet, Text } from 'react-native';

import { Screen } from '@/components/ui/Screen';
import { Section } from '@/components/ui/Section';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { useAppStore } from '@/store/useAppStore';

export function ReportScreen() {
  const records = useAppStore((state) => state.records);

  return (
    <Screen>
      <Section title="趨勢">
        <Text style={styles.text}>目前共有 {records.length} 筆紀錄。</Text>
        <Text style={styles.muted}>下一階段會在這裡加入週健康度、心情分布與睡眠/壓力關係圖。</Text>
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  text: {
    color: colors.text,
    fontSize: typography.body,
  },
  muted: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 21,
  },
});
