import { AppAlert, Detection, FieldSummary, MapPoint, RobotTelemetry } from '@/types';

/**
 * NOT: Bu dosyadaki veriler sahte (mock) verilerdir.
 * Gerçek entegrasyonda bu değerler robotun backend/API'sinden
 * (örn. Jetson Nano üzerinden REST/MQTT ile) çekilecektir.
 * Bkz. src/services/api.ts (eklenmesi önerilir).
 */

export const mockField: FieldSummary = {
  id: 'field-4',
  name: 'Tarla 4',
  cropLabel: 'Şeker Pancarı',
  hectares: 6.2,
  currentRow: 12,
  startedAt: '07:40',
};

export const mockTelemetry: RobotTelemetry = {
  status: 'CALISIYOR',
  batteryPercent: 78,
  estimatedRuntimeMin: 250,
  isCharging: true,
  coveredHectaresToday: 2.4,
  detectionsToday: 146,
  chemicalUsedLiters: 1.2,
  tankPercent: 64,
  rowProgressMeters: 480,
};

export const mockMapPoints: MapPoint[] = [
  { id: 'p1', xPercent: 30, yPercent: 32, type: 'detection' },
  { id: 'p2', xPercent: 68, yPercent: 30, type: 'detection' },
  { id: 'p3', xPercent: 40, yPercent: 70, type: 'detection' },
];

export const mockCoverage = {
  percent: 62,
  etaLabel: '14:50',
};

export const mockDetections: Detection[] = [
  { id: 'd1', time: '09:21', row: 12, lat: 40.621, lng: 35.834, treated: true },
  { id: 'd2', time: '09:18', row: 12, lat: 40.621, lng: 35.833, treated: true },
  { id: 'd3', time: '09:14', row: 11, lat: 40.62, lng: 35.833, treated: true },
  { id: 'd4', time: '09:09', row: 11, lat: 40.62, lng: 35.832, treated: true },
  { id: 'd5', time: '09:02', row: 10, lat: 40.619, lng: 35.832, treated: true },
];

export const mockAlerts: AppAlert[] = [
  {
    id: 'a1',
    severity: 'kritik',
    title: 'İlaç deposu boşaldı',
    detail: "Sıra 18'e gelindiğinde dolum yapılması gerekiyor.",
    time: '09:12',
  },
  {
    id: 'a2',
    severity: 'uyari',
    title: "Batarya %20'nin altına düştü",
    detail: 'Güneş paneli şarjı yetersiz, üsse dönüş önerilir.',
    time: '08:47',
  },
  {
    id: 'a3',
    severity: 'tamamlandi',
    title: 'Tarla 3 taraması tamamlandı',
    detail: '5.1 hektar tarandı, 98 yabani ot tespit edildi.',
    time: 'Dün 18:30',
  },
  {
    id: 'a4',
    severity: 'bilgi',
    title: 'Yazılım güncellemesi mevcut',
    detail: 'Tespit modeli için yeni sürüm indirilmeye hazır.',
    time: 'Dün 09:05',
  },
];
