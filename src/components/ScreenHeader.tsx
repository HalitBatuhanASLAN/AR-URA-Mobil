import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, fontFamily, fontSize } from '@/theme';

interface ScreenHeaderProps {
  title: string;
  subtitle: string;
}

/** ARÇURA wordmark + ekran başlığı. Tüm ekranların üst kısmında tekrarlanır. */
export function ScreenHeader({ title, subtitle }: ScreenHeaderProps) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.brand}>
        ARÇURA<Text style={{ color: colors.orange500 }}>•</Text>
      </Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 14,
  },
  brand: {
    fontFamily: fontFamily.display,
    fontSize: 13,
    color: colors.ink900,
    letterSpacing: 0.5,
  },
  title: {
    fontFamily: fontFamily.bodyBold,
    fontSize: fontSize.xl,
    color: colors.ink900,
    marginTop: 2,
  },
  subtitle: {
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    color: colors.soil700,
    opacity: 0.75,
    marginTop: 2,
    letterSpacing: 0.4,
  },
});
