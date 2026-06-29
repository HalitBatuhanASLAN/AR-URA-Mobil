import {
  useFonts as useArchivoBlack,
  ArchivoBlack_400Regular,
} from '@expo-google-fonts/archivo-black';
import {
  useFonts as useBarlow,
  Barlow_400Regular,
  Barlow_500Medium,
  Barlow_600SemiBold,
  Barlow_700Bold,
} from '@expo-google-fonts/barlow';
import {
  useFonts as useJetBrainsMono,
  JetBrainsMono_400Regular,
  JetBrainsMono_500Medium,
  JetBrainsMono_700Bold,
} from '@expo-google-fonts/jetbrains-mono';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { BottomTabs } from '@/navigation/BottomTabs';
import { colors } from '@/theme';

export default function App() {
  const [archivoLoaded] = useArchivoBlack({ ArchivoBlack_400Regular });
  const [barlowLoaded] = useBarlow({
    Barlow_400Regular,
    Barlow_500Medium,
    Barlow_600SemiBold,
    Barlow_700Bold,
  });
  const [monoLoaded] = useJetBrainsMono({
    JetBrainsMono_400Regular,
    JetBrainsMono_500Medium,
    JetBrainsMono_700Bold,
  });

  const fontsReady = archivoLoaded && barlowLoaded && monoLoaded;

  if (!fontsReady) {
    // Fontlar yüklenene kadar düz bir arka plan göster (splash ekranı zaten bunu kapsar)
    return <View style={{ flex: 1, backgroundColor: colors.soil900 }} />;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        <BottomTabs />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
