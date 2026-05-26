import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';

type HealthScoreBadgeProps = {
  score?: number;
};

export function HealthScoreBadge({ score }: HealthScoreBadgeProps) {
  const displayScore = score ?? 0;

  return (
    <View style={styles.badge}>
      <Text style={styles.label}>今日健康度</Text>
      <Text style={styles.score}>{displayScore}</Text>
      <Text style={styles.helper}>{score ? '花園正在吸收今天的狀態' : '完成紀錄後會更新'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: spacing.xs,
    padding: spacing.md,
  },
  label: {
    color: colors.textMuted,
    fontSize: 13,
  },
  score: {
    color: colors.primaryDark,
    fontSize: 44,
    fontWeight: '900',
  },
  helper: {
    color: colors.text,
    fontSize: 14,
  },
});
