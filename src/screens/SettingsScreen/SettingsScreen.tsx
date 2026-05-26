import { StyleSheet, Text } from 'react-native';

import { Screen } from '@/components/ui/Screen';
import { Section } from '@/components/ui/Section';
import { colors } from '@/constants/colors';

export function SettingsScreen() {
  return (
    <Screen>
      <Section title="設定">
        <Text style={styles.text}>之後會加入個人目標、提醒時間、資料同步與隱私設定。</Text>
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  text: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 24,
  },
});
