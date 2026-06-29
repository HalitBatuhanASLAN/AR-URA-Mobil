import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/ScreenHeader';
import { ViewfinderFrame } from '@/components/ViewfinderFrame';
import { mockCoverage, mockField, mockMapPoints } from '@/data/mockData';
import { colors, fontFamily, fontSize, radius, spacing } from '@/theme';

/**
 * NOT: Bu ekran şimdilik tarlayı stilize bir görünümle temsil eder.
 * Gerçek GPS entegrasyonu için `react-native-maps` eklenip
 * robotun canlı konumu (lat/lng) bir Marker olarak gösterilebilir.
 * Saha denemeleri başladığında bu bileşenin yerini MapView alacaktır.
 */
export function MapScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader
        title="Canlı Harita"
        subtitle={`${mockField.name.toUpperCase()} · ${mockField.hectares} HEKTAR`}
      />

      <View style={styles.body}>
        <ViewfinderFrame style={styles.mapCard}>
          <View style={styles.rowLines} />
          <View style={styles.pathTrail} />
          <View style={styles.robotDot} />
          {mockMapPoints.map((p) => (
            <View
              key={p.id}
              style={[
                styles.pin,
                {
                  left: `${p.xPercent}%` as unknown as number,
                  top: `${p.yPercent}%` as unknown as number,
                },
              ]}
            />
          ))}
          <View style={styles.legend}>
            <LegendRow color={colors.orange500} label="Robot konumu" />
            <LegendRow color={colors.amber500} label="Tespit noktası" />
            <LegendRow color="transparent" outlined label="İzlenen güzergah" />
          </View>
        </ViewfinderFrame>

        <View style={styles.coverageCard}>
          <View>
            <Text style={styles.coverageBig}>%{mockCoverage.percent}</Text>
            <Text style={styles.coverageLbl}>Tarla Kapsama Oranı</Text>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${mockCoverage.percent}%` }]} />
            </View>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.coverageLbl}>Tahmini Bitiş</Text>
            <Text style={styles.etaValue}>{mockCoverage.etaLabel}</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

function LegendRow({
  color,
  label,
  outlined,
}: {
  color: string;
  label: string;
  outlined?: boolean;
}) {
  return (
    <View style={styles.legendRow}>
      <View
        style={[
          styles.legendSwatch,
          { backgroundColor: color },
          outlined && { borderWidth: 1.5, borderColor: colors.sand100, borderStyle: 'dashed' },
        ]}
      />
      <Text style={styles.legendLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.sand100 },
  body: { flex: 1, paddingHorizontal: spacing.xl, paddingBottom: spacing.xl, gap: spacing.lg },
  mapCard: {
    flex: 1,
    borderRadius: radius.xl,
    backgroundColor: '#3C4A2C',
    overflow: 'hidden',
  },
  rowLines: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.12,
    backgroundColor: 'transparent',
  },
  pathTrail: {
    position: 'absolute',
    left: '14%',
    top: '18%',
    width: '72%',
    height: '64%',
    borderWidth: 2.5,
    borderColor: 'rgba(244,236,220,0.55)',
    borderStyle: 'dashed',
    borderRadius: 80,
  },
  robotDot: {
    position: 'absolute',
    left: '55%',
    top: '48%',
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.orange500,
  },
  pin: {
    position: 'absolute',
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.amber500,
  },
  legend: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    backgroundColor: 'rgba(36,27,20,0.8)',
    borderRadius: 10,
    padding: 8,
    gap: 5,
  },
  legendRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendSwatch: { width: 8, height: 8, borderRadius: 4 },
  legendLabel: {
    fontFamily: fontFamily.mono,
    fontSize: 9,
    color: colors.sand100,
  },
  coverageCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.soil900,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  coverageBig: {
    fontFamily: fontFamily.monoBold,
    fontSize: 24,
    color: colors.orange500,
  },
  coverageLbl: {
    fontFamily: fontFamily.body,
    fontSize: 9.5,
    color: colors.sand100,
    opacity: 0.65,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 2,
  },
  barTrack: {
    width: 140,
    height: 6,
    borderRadius: 6,
    backgroundColor: 'rgba(244,236,220,0.14)',
    marginTop: 8,
    overflow: 'hidden',
  },
  barFill: { height: '100%', backgroundColor: colors.orange500, borderRadius: 6 },
  etaValue: {
    fontFamily: fontFamily.monoBold,
    fontSize: fontSize.lg,
    color: colors.sand100,
    marginTop: 4,
  },
});
