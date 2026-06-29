export type RobotStatus = 'CALISIYOR' | 'DURAKLATILDI' | 'DURDU' | 'BAGLANTI_YOK';

export interface FieldSummary {
  id: string;
  name: string;
  cropLabel: string;
  hectares: number;
  currentRow: number;
  startedAt: string; // "07:40"
}

export interface RobotTelemetry {
  status: RobotStatus;
  batteryPercent: number;
  estimatedRuntimeMin: number;
  isCharging: boolean;
  coveredHectaresToday: number;
  detectionsToday: number;
  chemicalUsedLiters: number;
  tankPercent: number;
  rowProgressMeters: number;
}

export interface MapPoint {
  id: string;
  xPercent: number; // 0-100, tarla görünümü içindeki bağıl konum
  yPercent: number;
  type: 'detection';
}

export interface CoverageInfo {
  percent: number;
  etaLabel: string; // "14:50"
}

export interface Detection {
  id: string;
  time: string;
  row: number;
  lat: number;
  lng: number;
  treated: boolean;
}

export type AlertSeverity = 'kritik' | 'uyari' | 'bilgi' | 'tamamlandi';

export interface AppAlert {
  id: string;
  severity: AlertSeverity;
  title: string;
  detail: string;
  time: string;
}

export type ConnectionQuality = 'guclu' | 'zayif' | 'baglanti_yok';
