import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, fontFamily, fontSize, radius } from '@/theme';

interface StatTileProps {
  value: string;
  label: string;
}

export function StatTile({ value, label }: StatTileProps) {
  return (
    <View style={styles.tile}>
      <Text style={styles.value} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    backgroundColor: colors.sand200,
    borderRadius: radius.md,
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  value: {
    fontFamily: fontFamily.monoBold,
    fontSize: fontSize.lg,
    color: colors.orange600,
  },
  label: {
    fontFamily: fontFamily.body,
    fontSize: fontSize.xs,
    color: colors.soil700,
    marginTop: 4,
    lineHeight: 13,
  },
});
