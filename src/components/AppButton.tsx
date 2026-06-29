import React from 'react';
import { GestureResponderEvent, StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';

import { colors, fontFamily, fontSize, radius } from '@/theme';

type Variant = 'primary' | 'danger' | 'success' | 'ghost' | 'neutral';

interface AppButtonProps {
  label: string;
  onPress?: (e: GestureResponderEvent) => void;
  variant?: Variant;
  icon?: React.ReactNode;
  style?: ViewStyle;
  fullWidth?: boolean;
}

const VARIANT_STYLE: Record<Variant, { bg: string; fg: string; border?: string }> = {
  primary: { bg: colors.rust600, fg: colors.sand100 },
  danger: { bg: colors.rust600, fg: colors.sand100 },
  success: { bg: colors.leaf600, fg: colors.sand100 },
  neutral: { bg: colors.sand200, fg: colors.ink900 },
  ghost: { bg: 'transparent', fg: colors.soil700, border: colors.soil700 },
};

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  icon,
  style,
  fullWidth,
}: AppButtonProps) {
  const v = VARIANT_STYLE[variant];
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.base,
        {
          backgroundColor: v.bg,
          borderColor: v.border ?? 'transparent',
          borderWidth: v.border ? 1.6 : 0,
          flex: fullWidth ? 1 : undefined,
        },
        style,
      ]}
    >
      {icon}
      <Text style={[styles.label, { color: v.fg }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 14,
    borderRadius: radius.md,
  },
  label: {
    fontFamily: fontFamily.bodyBold,
    fontSize: fontSize.base,
  },
});
