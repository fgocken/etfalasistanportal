export interface UnitAssignmentRow {
  unitId: string;
  unitName: string;
  category: 'ameliyathane' | 'yogun_bakim' | 'poliklinik' | 'diger';
  isPostOp?: 'seyrantepe' | 'sariyer';
  /**
   * Doctors assigned per date key (e.g. '2026-10-26': ['EBRU', 'HAMİT'])
   */
  assignments: Record<string, string[]>;
}

export interface WorkDayInfo {
  dateKey: string;      // '2026-10-26'
  dateFormatted: string; // '26.10.2026'
  dayName: string;      // 'Pazartesi'
  isHoliday?: boolean;
  holidayNote?: string; // 'Cumhuriyet Bayramı'
}

export interface ScheduleRowDiagnostic {
  rowNumber: number;
  rawFirstCells: string[];
  reason: string;
}

export interface ScheduleParseDiagnostics {
  headerRowIndex: number;
  dayColumns: { dayName: string; colIndex: number; colLetter: string }[];
  detectedUnitCount: number;
  unmappedRows: ScheduleRowDiagnostic[];
  detectedUnits: { unitName: string; category: string; doctorCount: number }[];
}

export interface WeeklyWorkSchedule {
  weekKey: string;          // '2026-W44', '2026-W45'
  title: string;            // '26 - 30 Ekim 2026 Haftalık Mesai Programı'
  dateRangeText: string;    // '26.10.2026 - 30.10.2026'
  days: WorkDayInfo[];      // 5 weekdays Monday to Friday
  rows: UnitAssignmentRow[];
  updatedAt?: string;
  pdfUrl?: string;          // Optional original official PDF document
  pdfFileName?: string;     // e.g. '02-06_kasim_mesai_programi.pdf'
  diagnostics?: ScheduleParseDiagnostics;
}

export type WeeklyScheduleRegistry = Record<string, WeeklyWorkSchedule>;

export interface WeekOption {
  key: string;              // '2026-W44', '2026-W45'
  title: string;
  dateRangeText: string;
  displayName: string;
  isCurrent?: boolean;
}

export interface TodayPostOpStatus {
  isWeekday: boolean;
  isHoliday: boolean;
  isWeekendPreview?: boolean;      // Hafta sonlarında Pazartesi önizlemesi aktifse true
  isFallbackDate?: boolean;        // Güncel hafta yüklü değilse eski haftadan gün eşleşmesi yapıldığını belirtir
  previewTargetDateFormatted?: string;
  holidayNote?: string;
  dateKey: string;
  dateFormatted: string;
  dayName: string;
  seyrantepePostOp: string[];
  sariyerPostOp: string[];
  seyrantepeHandoverFrom?: string; // e.g. 'YAĞMUR M.' (Dünkü / Pazar günkü Seyrantepe-3 nöbetçisi)
  sariyerHandoverFrom?: string;    // e.g. 'CEYDA' (Dünkü / Pazar günkü Sarıyer-3 nöbetçisi)
}
