import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton } from '@/components/AppButton';
import { Gauge } from '@/components/Gauge';
import { ScreenHeader } from '@/components/ScreenHeader';
import { StatTile } from '@/components/StatTile';
import { StatusPill } from '@/components/StatusPill';
import { mockField, mockTelemetry } from '@/data/mockData';
import { colors, fontFamily, fontSize, radius, spacing } from '@/theme';

export function DashboardScreen() {
  const t = mockTelemetry;
  const hours = Math.floor(t.estimatedRuntimeMin / 60);
  const minutes = t.estimatedRuntimeMin % 60;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader
        title={`${mockField.name} — ${mockField.cropLabel}`}
        subtitle={`SIRA ${mockField.currentRow} · BAŞLANGIÇ ${mockField.startedAt}`}
      />

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <StatusPill status={t.status} />

        <View style={styles.gaugeCard}>
          <Gauge percent={t.batteryPercent} />
          <View style={styles.gaugeMeta}>
            <Text style={styles.gaugeHeadline}>
              Tahmini {hours} sa {minutes} dk çalışma süresi kaldı
            </Text>
            <Text style={styles.gaugeSub}>
              {t.isCharging ? 'GÜNEŞ PANELİ · ŞARJ EDİYOR' : 'GÜNEŞ PANELİ · ŞARJ YOK'}
            </Text>
          </View>
        </View>

        <View style={styles.statRow}>
          <StatTile value={`${t.coveredHectaresToday} ha`} label="Bugün taranan alan" />
          <StatTile value={`${t.detectionsToday}`} label="Tespit edilen yabani ot" />
          <StatTile value={`${t.chemicalUsedLiters} L`} label="Kullanılan ilaç" />
        </View>

        <View style={styles.infoBlock}>
          <View style={styles.infoLine}>
            <Text style={styles.infoLabel}>Konum</Text>
            <Text style={styles.infoValue}>
              Sıra {mockField.currentRow} · {t.rowProgressMeters} m ilerlemiş
            </Text>
          </View>
          <View style={styles.infoLine}>
            <Text style={styles.infoLabel}>İlaç haznesi</Text>
            <Text style={styles.infoValue}>%{t.tankPercent} dolu</Text>
          </View>
        </View>

        <View style={styles.btnRow}>
          <AppButton label="Durdur" variant="danger" fullWidth onPress={() => {}} />
          <AppButton label="Haritada Gör" variant="ghost" fullWidth onPress={() => {}} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.sand100 },
  body: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
  },
  gaugeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    backgroundColor: colors.soil900,
    borderRadius: radius.xl,
    padding: spacing.lg,
  },
  gaugeMeta: { flex: 1 },
  gaugeHeadline: {
    fontFamily: fontFamily.bodyBold,
    fontSize: fontSize.md,
    color: colors.sand100,
    marginBottom: 6,
    lineHeight: 19,
  },
  gaugeSub: {
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    color: colors.sand100,
    opacity: 0.65,
  },
  statRow: { flexDirection: 'row', gap: spacing.sm },
  infoBlock: { gap: 4 },
  infoLine: { flexDirection: 'row', justifyContent: 'space-between' },
  infoLabel: {
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    color: colors.soil700,
    opacity: 0.7,
  },
  infoValue: {
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    color: colors.soil700,
    opacity: 0.7,
  },
  btnRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
});
