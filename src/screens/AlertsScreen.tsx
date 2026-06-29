import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/ScreenHeader';
import { mockAlerts } from '@/data/mockData';
import { colors, fontFamily, fontSize, radius, spacing } from '@/theme';
import { AlertSeverity, AppAlert } from '@/types';

const SEVERITY_COLOR: Record<AlertSeverity, string> = {
  kritik: colors.rust600,
  uyari: colors.amber500,
  bilgi: colors.soil700,
  tamamlandi: colors.leaf600,
};

const SEVERITY_LABEL: Record<AlertSeverity, string> = {
  kritik: 'KRİTİK',
  uyari: 'UYARI',
  bilgi: 'BİLGİ',
  tamamlandi: 'TAMAMLANDI',
};

export function AlertsScreen() {
  const criticalCount = mockAlerts.filter((a) => a.severity === 'kritik').length;
  const infoCount = mockAlerts.length - criticalCount;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Bildirimler" subtitle={`${criticalCount} KRİTİK · ${infoCount} BİLGİ`} />

      <FlatList
        data={mockAlerts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <AlertCard item={item} />}
      />
    </SafeAreaView>
  );
}

function AlertCard({ item }: { item: AppAlert }) {
  const tint = SEVERITY_COLOR[item.severity];
  return (
    <View style={[styles.card, { borderLeftColor: tint }]}>
      <View style={styles.cardTop}>
        <Text style={[styles.severity, { color: tint }]}>{SEVERITY_LABEL[item.severity]}</Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.detail}>{item.detail}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.sand100 },
  list: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, gap: spacing.sm },
  card: {
    backgroundColor: colors.sand200,
    borderRadius: radius.sm,
    padding: 13,
    borderLeftWidth: 4,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  severity: {
    fontFamily: fontFamily.monoBold,
    fontSize: 8.5,
    letterSpacing: 0.5,
  },
  time: {
    fontFamily: fontFamily.mono,
    fontSize: 9,
    color: colors.ink900,
    opacity: 0.5,
  },
  title: {
    fontFamily: fontFamily.bodyBold,
    fontSize: fontSize.base,
    color: colors.ink900,
    marginTop: 5,
  },
  detail: {
    fontFamily: fontFamily.body,
    fontSize: fontSize.sm,
    color: colors.ink900,
    opacity: 0.65,
    marginTop: 3,
    lineHeight: 16,
  },
});
