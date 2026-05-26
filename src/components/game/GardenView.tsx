import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { GameState } from '@/types/game';

type GardenViewProps = {
  gameState: GameState;
};

export function GardenView({ gameState }: GardenViewProps) {
  return (
    <View style={styles.garden}>
      <View style={styles.sky} />
      <View style={styles.ground}>
        {gameState.plants.map((plant) => (
          <View
            key={plant.id}
            style={[
              styles.plant,
              {
                left: `${plant.position.x}%`,
                top: `${plant.position.y}%`,
                height: 32 + plant.level * 8,
              },
            ]}
          >
            <Text style={styles.plantIcon}>{plant.type === 'water' ? '滴' : '芽'}</Text>
          </View>
        ))}
      </View>
      <View style={styles.meta}>
        <Text style={styles.metaText}>Lv.{gameState.level}</Text>
        <Text style={styles.metaText}>{gameState.exp} EXP</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  garden: {
    aspectRatio: 1.35,
    backgroundColor: colors.surfaceAlt,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    overflow: 'hidden',
  },
  sky: {
    backgroundColor: '#CFE5EA',
    height: '42%',
  },
  ground: {
    backgroundColor: '#A8C98C',
    flex: 1,
    position: 'relative',
  },
  plant: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 8,
    justifyContent: 'flex-start',
    paddingTop: spacing.xs,
    position: 'absolute',
    width: 34,
  },
  plantIcon: {
    color: colors.surface,
    fontSize: 13,
    fontWeight: '800',
  },
  meta: {
    bottom: spacing.sm,
    flexDirection: 'row',
    gap: spacing.sm,
    position: 'absolute',
    right: spacing.sm,
  },
  metaText: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    color: colors.primaryDark,
    fontSize: 12,
    fontWeight: '800',
    overflow: 'hidden',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
});
