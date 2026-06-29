/**
 * ARÇURA Tasarım Sistemi — Tipografi
 *
 * display : Archivo Black  -> başlıklar, sayfa adları (sert/endüstriyel his)
 * body    : Barlow         -> okunabilir gövde metni
 * mono    : JetBrains Mono -> telemetri verisi (batarya %, koordinat, saat)
 *
 * Fontlar App.tsx içinde useFonts() ile yüklenir.
 */
export const fontFamily = {
  display: 'ArchivoBlack_400Regular',
  body: 'Barlow_400Regular',
  bodyMedium: 'Barlow_500Medium',
  bodySemibold: 'Barlow_600SemiBold',
  bodyBold: 'Barlow_700Bold',
  mono: 'JetBrainsMono_400Regular',
  monoMedium: 'JetBrainsMono_500Medium',
  monoBold: 'JetBrainsMono_700Bold',
} as const;

export const fontSize = {
  xs: 10,
  sm: 11.5,
  base: 13,
  md: 14.5,
  lg: 17,
  xl: 19,
  display: 28,
} as const;
