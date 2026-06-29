import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { colors, fontFamily, fontSize } from '@/theme';

interface GaugeProps {
  percent: number; // 0-100
  size?: number;
  strokeWidth?: number;
  label?: string;
}

/** Dairesel ilerleme göstergesi — batarya/kapsama oranı gibi yüzdesel değerler için. */
export function Gauge({ percent, size = 84, strokeWidth = 9, label = 'BATARYA' }: GaugeProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = circumference * (1 - percent / 100);

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.line}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.orange500}
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={progress}
          strokeLinecap="round"
          fill="none"
          // SVG çemberi 12 yönünden başlatmak için -90 derece döndürülür
          rotation={-90}
          originX={size / 2}
          originY={size / 2}
        />
      </Svg>
      <View style={[styles.center, { width: size, height: size }]}>
        <Text style={styles.value}>{percent}%</Text>
        <Text style={styles.label}>{label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    fontFamily: fontFamily.monoBold,
    fontSize: fontSize.lg,
    color: colors.sand100,
  },
  label: {
    fontFamily: fontFamily.body,
    fontSize: 8,
    color: colors.sand100,
    opacity: 0.6,
    letterSpacing: 0.5,
    marginTop: 1,
  },
});
