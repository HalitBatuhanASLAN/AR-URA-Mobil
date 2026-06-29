import { Feather } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';

import { AlertsScreen } from '@/screens/AlertsScreen';
import { ControlScreen } from '@/screens/ControlScreen';
import { DashboardScreen } from '@/screens/DashboardScreen';
import { DetectionsScreen } from '@/screens/DetectionsScreen';
import { MapScreen } from '@/screens/MapScreen';
import { colors, fontFamily } from '@/theme';

export type RootTabParamList = {
  AnaSayfa: undefined;
  Harita: undefined;
  Tespitler: undefined;
  Bildirimler: undefined;
  Kontrol: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const ICONS: Record<keyof RootTabParamList, keyof typeof Feather.glyphMap> = {
  AnaSayfa: 'home',
  Harita: 'map',
  Tespitler: 'crosshair',
  Bildirimler: 'bell',
  Kontrol: 'sliders',
};

export function BottomTabs() {
  return (
    <Tab.Navigator
      initialRouteName="AnaSayfa"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.orange600,
        tabBarInactiveTintColor: colors.soil700,
        tabBarStyle: {
          backgroundColor: colors.sand100,
          borderTopColor: 'rgba(28,23,18,0.08)',
          height: 64,
          paddingTop: 6,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontFamily: fontFamily.mono,
          fontSize: 9.5,
        },
        tabBarIcon: ({ color, size }) => (
          <Feather
            name={ICONS[route.name as keyof RootTabParamList]}
            size={size - 4}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen name="AnaSayfa" component={DashboardScreen} options={{ title: 'Ana Sayfa' }} />
      <Tab.Screen name="Harita" component={MapScreen} options={{ title: 'Harita' }} />
      <Tab.Screen name="Tespitler" component={DetectionsScreen} options={{ title: 'Tespitler' }} />
      <Tab.Screen name="Bildirimler" component={AlertsScreen} options={{ title: 'Bildirim' }} />
      <Tab.Screen name="Kontrol" component={ControlScreen} options={{ title: 'Kontrol' }} />
    </Tab.Navigator>
  );
}
