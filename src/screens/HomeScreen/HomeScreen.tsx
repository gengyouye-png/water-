import { StyleSheet, Text, View } from 'react-native';

import { GardenView } from '@/components/game/GardenView';
import { HealthScoreBadge } from '@/components/health/HealthScoreBadge';
import { Screen } from '@/components/ui/Screen';
import { Section } from '@/components/ui/Section';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { useAppStore } from '@/store/useAppStore';

export function HomeScreen() {
  const { gameState, healthStatus } = useAppStore();

  return (
    <Screen>
      <View>
        <Text style={styles.title}>Health Realm</Text>
        <Text style={styles.subtitle}>今天的狀態，會長成你的花園。</Text>
      </View>
      <GardenView gameState={gameState} />
      <HealthScoreBadge score={healthStatus?.healthScore} />
      <Section title="今日回饋">
        <Text style={styles.body}>
          {healthStatus
            ? `能量 ${healthStatus.energy}，恢復力 ${healthStatus.recovery}。`
            : '先完成一筆每日紀錄，花園就會開始回應你。'}
        </Text>
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.primaryDark,
    fontSize: typography.title,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: typography.body,
    marginTop: 4,
  },
  body: {
    color: colors.text,
    fontSize: typography.body,
    lineHeight: 24,
  },
});
