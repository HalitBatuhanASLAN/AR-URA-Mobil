import React, { PropsWithChildren } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { colors } from '@/theme';

interface ViewfinderFrameProps extends PropsWithChildren {
  style?: StyleProp<ViewStyle>;
}

/**
 * İmza tasarım öğesi: kamera vizör köşeleri.
 * Robotun görüntü işleme tabanlı tespit sistemine gönderme yapar.
 * Harita ve Tespit Kaydı ekranlarında kullanılır.
 */
export function ViewfinderFrame({ children, style }: ViewfinderFrameProps) {
  return (
    <View style={[styles.wrap, style]}>
      {children}
      <View style={[styles.corner, styles.topLeft]} />
      <View style={[styles.corner, styles.topRight]} />
      <View style={[styles.corner, styles.bottomLeft]} />
      <View style={[styles.corner, styles.bottomRight]} />
    </View>
  );
}

const CORNER_SIZE = 14;
const THICK = 2.5;

const styles = StyleSheet.create({
  wrap: {
    position: 'relative',
    overflow: 'hidden',
  },
  corner: {
    position: 'absolute',
    width: CORNER_SIZE,
    height: CORNER_SIZE,
    borderColor: colors.orange500,
  },
  topLeft: {
    top: -1,
    left: -1,
    borderTopWidth: THICK,
    borderLeftWidth: THICK,
    borderTopLeftRadius: 6,
  },
  topRight: {
    top: -1,
    right: -1,
    borderTopWidth: THICK,
    borderRightWidth: THICK,
    borderTopRightRadius: 6,
  },
  bottomLeft: {
    bottom: -1,
    left: -1,
    borderBottomWidth: THICK,
    borderLeftWidth: THICK,
    borderBottomLeftRadius: 6,
  },
  bottomRight: {
    bottom: -1,
    right: -1,
    borderBottomWidth: THICK,
    borderRightWidth: THICK,
    borderBottomRightRadius: 6,
  },
});
