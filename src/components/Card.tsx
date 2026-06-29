import React, { PropsWithChildren } from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';

import { colors, radius } from '@/theme';

interface CardProps extends PropsWithChildren {
  style?: StyleProp<ViewStyle>;
  variant?: 'sand' | 'dark';
}

/** Genel amaçlı kart kabuğu. Dashboard, Tespitler ve Bildirimler ekranlarında kullanılır. */
export function Card({ children, style, variant = 'sand' }: CardProps) {
  return (
    <View
      style={[
        {
          backgroundColor: variant === 'sand' ? colors.sand200 : colors.soil900,
          borderRadius: radius.lg,
          padding: 14,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
