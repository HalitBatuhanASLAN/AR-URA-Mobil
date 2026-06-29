import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, fontFamily, fontSize, radius } from '@/theme';
import { RobotStatus } from '@/types';

const STATUS_LABEL: Record<RobotStatus, string> = {
  CALISIYOR: 'ÇALIŞIYOR',
  DURAKLATILDI: 'DURAKLATILDI',
  DURDU: 'DURDU',
  BAGLANTI_YOK: 'BAĞLANTI YOK',
};

const STATUS_COLOR: Record<RobotStatus, string> = {
  CALISIYOR: colors.leaf600,
  DURAKLATILDI: colors.amber500,
  DURDU: colors.rust600,
  BAGLANTI_YOK: colors.soil700,
};

export function StatusPill({ status }: { status: RobotStatus }) {
  const tint = STATUS_COLOR[status];
  return (
    <View style={[styles.pill, { borderColor: tint, backgroundColor: `${tint}1F` }]}>
      <View style={[styles.dot, { backgroundColor: tint }]} />
      <Text style={[styles.label, { color: tint }]}>{STATUS_LABEL[status]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  label: {
    fontFamily: fontFamily.monoBold,
    fontSize: fontSize.sm,
    letterSpacing: 0.4,
  },
});
