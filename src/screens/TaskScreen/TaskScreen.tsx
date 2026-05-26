import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/ui/Screen';
import { Section } from '@/components/ui/Section';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { useAppStore } from '@/store/useAppStore';

export function TaskScreen() {
  const { tasks, toggleTask } = useAppStore();

  return (
    <Screen>
      <Section title="今日任務">
        {tasks.map((task) => (
          <Pressable key={task.id} onPress={() => toggleTask(task.id)} style={styles.task}>
            <View style={[styles.check, task.completed && styles.checked]} />
            <View style={styles.copy}>
              <Text style={styles.title}>{task.title}</Text>
              <Text style={styles.reward}>
                +{task.rewardAmount} {task.rewardType}
              </Text>
            </View>
          </Pressable>
        ))}
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  task: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
  },
  check: {
    borderColor: colors.primary,
    borderRadius: 8,
    borderWidth: 2,
    height: 24,
    width: 24,
  },
  checked: {
    backgroundColor: colors.primary,
  },
  copy: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  reward: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
});
