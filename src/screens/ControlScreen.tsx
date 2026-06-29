import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton } from '@/components/AppButton';
import { ScreenHeader } from '@/components/ScreenHeader';
import { mockField } from '@/data/mockData';
import { colors, fontFamily, fontSize, radius, spacing } from '@/theme';
import { ConnectionQuality, RobotStatus } from '@/types';

const CONNECTION_LABEL: Record<ConnectionQuality, string> = {
  guclu: 'Bağlı · Sinyal Güçlü',
  zayif: 'Bağlı · Sinyal Zayıf',
  baglanti_yok: 'Bağlantı Yok',
};

export function ControlScreen() {
  const [status, setStatus] = useState<RobotStatus>('CALISIYOR');
  const connection: ConnectionQuality = 'guclu';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Kontrol" subtitle="MANUEL YÖNETİM" />

      <View style={styles.body}>
        <View style={styles.connRow}>
          <View style={styles.connLeft}>
            <View style={styles.connDot} />
            <Text style={styles.connLabel}>{CONNECTION_LABEL[connection]}</Text>
          </View>
          <Text style={styles.connRight}>LoRa</Text>
        </View>

        <View style={styles.controlGroup}>
          <AppButton
            label="Başlat"
            variant="success"
            fullWidth
            icon={<Feather name="play" size={18} color={colors.sand100} />}
            onPress={() => setStatus('CALISIYOR')}
            style={styles.ctrlBtn}
          />
          <AppButton
            label="Duraklat"
            variant="neutral"
            fullWidth
            icon={<Feather name="pause" size={18} color={colors.ink900} />}
            onPress={() => setStatus('DURAKLATILDI')}
            style={styles.ctrlBtn}
          />
          <AppButton
            label="Durdur"
            variant="danger"
            fullWidth
            icon={<Feather name="square" size={18} color={colors.sand100} />}
            onPress={() => setStatus('DURDU')}
            style={styles.ctrlBtn}
          />
        </View>

        <View style={styles.fieldSelect}>
          <View>
            <Text style={styles.fieldLabel}>AKTİF TARLA</Text>
            <Text style={styles.fieldValue}>
              {mockField.name} — {mockField.cropLabel}
            </Text>
          </View>
          <Feather name="chevron-down" size={18} color={colors.ink900} />
        </View>

        <AppButton
          label="Üsse Dön"
          variant="ghost"
          icon={<Feather name="arrow-left" size={15} color={colors.soil700} />}
          onPress={() => {}}
          style={styles.returnBtn}
        />

        <Text style={styles.debugLine}>Durum: {status}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.sand100 },
  body: { flex: 1, paddingHorizontal: spacing.xl, gap: spacing.lg },
  connRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.soil900,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  connLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  connDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.leaf600 },
  connLabel: {
    fontFamily: fontFamily.bodySemibold,
    fontSize: fontSize.base,
    color: colors.sand100,
  },
  connRight: {
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    color: colors.sand100,
    opacity: 0.6,
  },
  controlGroup: { flexDirection: 'row', gap: 8 },
  ctrlBtn: { paddingVertical: 16, flexDirection: 'column', gap: 6 },
  fieldSelect: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.sand200,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  fieldLabel: {
    fontFamily: fontFamily.body,
    fontSize: 9.5,
    color: colors.ink900,
    opacity: 0.55,
    letterSpacing: 0.4,
    marginBottom: 3,
  },
  fieldValue: { fontFamily: fontFamily.bodyBold, fontSize: fontSize.base, color: colors.ink900 },
  returnBtn: { marginTop: 'auto', marginBottom: spacing.lg },
  debugLine: {
    fontFamily: fontFamily.mono,
    fontSize: 9,
    color: colors.soil700,
    opacity: 0.4,
    textAlign: 'center',
  },
});
