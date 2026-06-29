import { Feather } from '@expo/vector-icons';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/ScreenHeader';
import { ViewfinderFrame } from '@/components/ViewfinderFrame';
import { mockDetections } from '@/data/mockData';
import { colors, fontFamily, fontSize, radius, spacing } from '@/theme';
import { Detection } from '@/types';

export function DetectionsScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Tespit Kaydı" subtitle={`${mockDetections.length} KAYIT · BUGÜN`} />

      <View style={styles.filterRow}>
        <View style={styles.filterChip}>
          <Text style={styles.filterText}>Bugün</Text>
          <Feather name="chevron-down" size={13} color={colors.sand100} />
        </View>
      </View>

      <FlatList
        data={mockDetections}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <DetectionRow item={item} />}
      />
    </SafeAreaView>
  );
}

function DetectionRow({ item }: { item: Detection }) {
  return (
    <View style={styles.card}>
      <ViewfinderFrame style={styles.thumb}>
        <View style={styles.thumbInner}>
          <Feather name="camera" size={18} color={colors.sand100} />
        </View>
      </ViewfinderFrame>
      <View style={styles.meta}>
        <View style={styles.metaTop}>
          <Text style={styles.time}>{item.time}</Text>
          {item.treated && (
            <View style={styles.tag}>
              <Text style={styles.tagText}>İLAÇLANDI</Text>
            </View>
          )}
        </View>
        <Text style={styles.coords}>
          SIRA {item.row} · {item.lat.toFixed(3)}N {item.lng.toFixed(3)}E
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.sand100 },
  filterRow: { paddingHorizontal: spacing.xl, marginBottom: spacing.sm },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: colors.soil900,
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  filterText: {
    fontFamily: fontFamily.monoMedium,
    fontSize: fontSize.sm,
    color: colors.sand100,
  },
  list: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, gap: spacing.sm },
  card: {
    flexDirection: 'row',
    gap: 11,
    alignItems: 'center',
    backgroundColor: colors.sand200,
    borderRadius: radius.md,
    padding: 10,
  },
  thumb: { width: 46, height: 46, borderRadius: 10, backgroundColor: colors.soil800 },
  thumbInner: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  meta: { flex: 1 },
  metaTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  time: { fontFamily: fontFamily.bodyBold, fontSize: fontSize.base + 0.5, color: colors.ink900 },
  coords: {
    fontFamily: fontFamily.mono,
    fontSize: 9.5,
    color: colors.soil700,
    opacity: 0.65,
    marginTop: 3,
  },
  tag: {
    backgroundColor: 'rgba(92,122,69,0.16)',
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  tagText: {
    fontFamily: fontFamily.monoBold,
    fontSize: 8.5,
    color: colors.leaf700,
    letterSpacing: 0.3,
  },
});
