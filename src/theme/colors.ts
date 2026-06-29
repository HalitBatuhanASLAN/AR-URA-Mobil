/**
 * ARÇURA Tasarım Sistemi — Renk Token'ları
 * Web mockup'taki (arcura_app_mockups.html) paletle birebir uyumludur.
 */
export const colors = {
  soil900: '#241B14',
  soil800: '#2E2218',
  soil700: '#473423',

  sand100: '#F4ECDC',
  sand200: '#E9DEC7',

  leaf600: '#5C7A45',
  leaf700: '#466034',

  orange500: '#EF6420',
  orange600: '#D6500F',

  amber500: '#E2A324',
  rust600: '#B8402A',

  ink900: '#1C1712',

  line: 'rgba(244, 236, 220, 0.14)',
} as const;

export type ColorToken = keyof typeof colors;
