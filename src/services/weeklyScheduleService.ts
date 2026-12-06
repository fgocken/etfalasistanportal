import * as XLSX from 'xlsx';
import { WeeklyWorkSchedule, WorkDayInfo, UnitAssignmentRow, TodayPostOpStatus, WeeklyScheduleRegistry, WeekOption } from '../types/weeklySchedule';
import { getPreviousDayPostOpDuty, sanitizeDoctorName } from '../components/roster/DutyRosterService';

const REGISTRY_STORAGE_KEY = 'etfal_weekly_schedules_registry_v2';
const ACTIVE_WEEK_STORAGE_KEY = 'etfal_weekly_active_week_key_v2';

// 1. Hafta: 26 - 30 Ekim 2026
export const OFFICIAL_OCTOBER_WEEK_SCHEDULE: WeeklyWorkSchedule = {
  weekKey: '2026-W44',
  title: '26 - 30 Ekim 2026 Haftalık Mesai Programı',
  dateRangeText: '26.10.2026 - 30.10.2026',
  updatedAt: '2026-10-30T08:00:00Z',
  days: [
    { dateKey: '2026-10-26', dateFormatted: '26.10.2026', dayName: 'Pazartesi' },
    { dateKey: '2026-10-27', dateFormatted: '27.10.2026', dayName: 'Salı' },
    { dateKey: '2026-10-28', dateFormatted: '28.10.2026', dayName: 'Çarşamba' },
    { dateKey: '2026-10-29', dateFormatted: '29.10.2026', dayName: 'Perşembe', isHoliday: true, holidayNote: '29 Ekim Cumhuriyet Bayramı' },
    { dateKey: '2026-10-30', dateFormatted: '30.10.2026', dayName: 'Cuma' }
  ],
  rows: [
    {
      unitId: 'genel-cerrahi',
      unitName: 'GENEL CERRAHİ',
      category: 'ameliyathane',
      assignments: {
        '2026-10-26': ['EBRU', 'HAMİT'],
        '2026-10-27': ['FN YÜCE', 'HAMİT'],
        '2026-10-28': ['EBRU', 'HAMİT'],
        '2026-10-29': [],
        '2026-10-30': ['EBRU', 'MUSTAFA']
      }
    },
    {
      unitId: 'nrs',
      unitName: 'NRŞ (BEYİN CERRAHİSİ)',
      category: 'ameliyathane',
      assignments: {
        '2026-10-26': ['Y.DERTSİZ'],
        '2026-10-27': ['FURKAN G.'],
        '2026-10-28': ['Y.DERTSİZ'],
        '2026-10-29': [],
        '2026-10-30': ['FURKAN G.', 'Y.DERTSİZ']
      }
    },
    {
      unitId: 'ortopedi-acil',
      unitName: 'ORTOPEDİ - ACİL',
      category: 'ameliyathane',
      assignments: {
        '2026-10-26': ['FN YÜCE', 'ALPER'],
        '2026-10-27': ['HANİFE', 'ZEHRA E.', 'YAKUP'],
        '2026-10-28': ['HANİFE', 'AYŞEGÜL', 'ALPER'],
        '2026-10-29': [],
        '2026-10-30': ['HANİFE', 'ZEHRA E.', 'ALPER']
      }
    },
    {
      unitId: 'kbb',
      unitName: 'KBB',
      category: 'ameliyathane',
      assignments: {
        '2026-10-26': ['İMRAN'],
        '2026-10-27': ['İMRAN', 'İBRAHİM'],
        '2026-10-28': ['İMRAN', 'İBRAHİM'],
        '2026-10-29': [],
        '2026-10-30': ['İMRAN', 'İBRAHİM']
      }
    },
    {
      unitId: 'plastik-cerrahi',
      unitName: 'PLASTİK CERRAHİ',
      category: 'ameliyathane',
      assignments: {
        '2026-10-26': ['MERVE A.'],
        '2026-10-27': ['MERVE A.'],
        '2026-10-28': ['MERVE A.'],
        '2026-10-29': [],
        '2026-10-30': ['MERVE A.']
      }
    },
    {
      unitId: 'uroloji',
      unitName: 'ÜROLOJİ',
      category: 'ameliyathane',
      assignments: {
        '2026-10-26': ['YAĞMUR M.'],
        '2026-10-27': ['Y.DERTSİZ'],
        '2026-10-28': ['YAĞMUR M.'],
        '2026-10-29': [],
        '2026-10-30': ['YAĞMUR M.', 'HAMİT']
      }
    },
    {
      unitId: 'arka-kbb-goz',
      unitName: 'ARKA KBB + GÖZ',
      category: 'ameliyathane',
      assignments: {
        '2026-10-26': ['EMİR'],
        '2026-10-27': ['EMİR'],
        '2026-10-28': ['EMİR'],
        '2026-10-29': [],
        '2026-10-30': ['EMİR']
      }
    },
    {
      unitId: 'kvc',
      unitName: 'KVC',
      category: 'ameliyathane',
      assignments: {
        '2026-10-26': ['AYŞEGÜL'],
        '2026-10-27': ['AYŞEGÜL', 'EREN'],
        '2026-10-28': ['EREN'],
        '2026-10-29': [],
        '2026-10-30': ['AYŞEGÜL', 'EREN']
      }
    },
    {
      unitId: 'ybu',
      unitName: 'YBÜ (YOĞUN BAKIM)',
      category: 'yogun_bakim',
      assignments: {
        '2026-10-26': ['FATMA', 'İNCİ', 'ECEM'],
        '2026-10-27': ['FATMA', 'İNCİ', 'MUSTAFA'],
        '2026-10-28': ['FATMA', 'YAKUP', 'ECEM'],
        '2026-10-29': [],
        '2026-10-30': ['FATMA', 'İNCİ', 'ECEM']
      }
    },
    {
      unitId: 'post-op-ybu',
      unitName: 'POST-OP YBÜ (SEYRANTEPE)',
      category: 'yogun_bakim',
      isPostOp: 'seyrantepe',
      assignments: {
        '2026-10-26': ['EREN'],
        '2026-10-27': ['CAN'],
        '2026-10-28': ['CAN'],
        '2026-10-29': [],
        '2026-10-30': ['CAN']
      }
    },
    {
      unitId: 'dis-anestezi',
      unitName: 'DIŞ ANESTEZİ / ENDOSKOPİ',
      category: 'ameliyathane',
      assignments: {
        '2026-10-26': ['ÇAĞATAY', 'BURÇAK'],
        '2026-10-27': ['ÇAĞATAY', 'BURÇAK'],
        '2026-10-28': ['ÇAĞATAY', 'FN YÜCE'],
        '2026-10-29': [],
        '2026-10-30': ['ÇAĞATAY', 'BURÇAK']
      }
    },
    {
      unitId: 'poliklinik',
      unitName: 'ANESTEZİ POLİKLİNİĞİ',
      category: 'poliklinik',
      assignments: {
        '2026-10-26': ['ORKUT', 'NUMAN'],
        '2026-10-27': ['ORKUT', 'NUMAN'],
        '2026-10-28': ['ORKUT', 'NUMAN'],
        '2026-10-29': [],
        '2026-10-30': ['ORKUT', 'NUMAN']
      }
    },
    {
      unitId: 'sariyer-ybu',
      unitName: 'SARIYER YBÜ',
      category: 'yogun_bakim',
      assignments: {
        '2026-10-26': ['ŞEVKİ', 'BERKAN', 'MUSTAFA'],
        '2026-10-27': ['YAĞMUR D.', 'BERKAN', 'CEYDA'],
        '2026-10-28': ['ŞEVKİ', 'FURKAN G.', 'CEYDA'],
        '2026-10-29': [],
        '2026-10-30': ['ŞEVKİ', 'BERKAN', 'CEYDA']
      }
    },
    {
      unitId: 'sariyer-1-ybu',
      unitName: 'SARIYER -1 YBÜ (SARIYER POST-OP)',
      category: 'yogun_bakim',
      isPostOp: 'sariyer',
      assignments: {
        '2026-10-26': ['BERKAN'],
        '2026-10-27': ['BERKAN'],
        '2026-10-28': ['FURKAN G.'],
        '2026-10-29': [],
        '2026-10-30': ['BERKAN']
      }
    },
    {
      unitId: 'sariyer-2-ybu',
      unitName: 'SARIYER -2 YBÜ',
      category: 'yogun_bakim',
      assignments: {
        '2026-10-26': ['SÜLEYMAN'],
        '2026-10-27': ['SÜHEYLA O.'],
        '2026-10-28': ['SÜHEYLA O.'],
        '2026-10-29': [],
        '2026-10-30': ['SÜHEYLA O.']
      }
    },
    {
      unitId: 'sariyer-pol',
      unitName: 'SARIYER ANESTEZİ POLİKLİNİK',
      category: 'poliklinik',
      assignments: {
        '2026-10-26': ['ZEHRA P.'],
        '2026-10-27': ['ZEHRA P.'],
        '2026-10-28': ['ZEHRA P.'],
        '2026-10-29': [],
        '2026-10-30': ['ZEHRA P.']
      }
    },
    {
      unitId: 'cocuk-cerrahisi',
      unitName: 'ÇOCUK CERRAHİSİ',
      category: 'ameliyathane',
      assignments: {
        '2026-10-26': ['FN GÜNLÜ'],
        '2026-10-27': ['FN GÜNLÜ'],
        '2026-10-28': ['FN GÜNLÜ'],
        '2026-10-29': [],
        '2026-10-30': ['FN GÜNLÜ']
      }
    },
    {
      unitId: 'dogumhane',
      unitName: 'DOĞUMHANE (C/S)',
      category: 'ameliyathane',
      assignments: {
        '2026-10-26': ['MERVE İ.'],
        '2026-10-27': ['MERVE İ.'],
        '2026-10-28': ['MERVE İ.'],
        '2026-10-29': [],
        '2026-10-30': ['MERVE İ.']
      }
    },
    {
      unitId: 'kadin-dogum',
      unitName: 'KADIN DOĞUM',
      category: 'ameliyathane',
      assignments: {
        '2026-10-26': ['CELİL'],
        '2026-10-27': ['CELİL'],
        '2026-10-28': ['CELİL'],
        '2026-10-29': [],
        '2026-10-30': ['CELİL']
      }
    },
    {
      unitId: 'gogus-cerrahisi',
      unitName: 'GÖĞÜS CERRAHİSİ / MR-GÖĞÜS',
      category: 'ameliyathane',
      assignments: {
        '2026-10-26': [],
        '2026-10-27': ['SÜLEYMAN'],
        '2026-10-28': ['SÜLEYMAN'],
        '2026-10-29': [],
        '2026-10-30': ['SÜLEYMAN']
      }
    },
    {
      unitId: 'nobet-ertesi',
      unitName: 'NÖBET ERTESİ',
      category: 'diger',
      assignments: {
        '2026-10-26': [],
        '2026-10-27': [],
        '2026-10-28': [],
        '2026-10-29': [],
        '2026-10-30': ['YAĞMUR D.', 'FN YÜCE', 'YAKUP']
      }
    },
    {
      unitId: 'izin',
      unitName: 'İZİNLİ HEKİMLER',
      category: 'diger',
      assignments: {
        '2026-10-26': ['SEVCAN'],
        '2026-10-27': [],
        '2026-10-28': [],
        '2026-10-29': [],
        '2026-10-30': []
      }
    },
    {
      unitId: 'rotasyoner',
      unitName: 'ROTASYONER ASİSTANLAR',
      category: 'diger',
      assignments: {
        '2026-10-26': ['PELİN', 'ZEYNEP', 'BATUHAN', 'BETÜL'],
        '2026-10-27': ['PELİN', 'ZEYNEP', 'BATUHAN', 'BETÜL'],
        '2026-10-28': ['PELİN', 'ZEYNEP', 'BATUHAN', 'BETÜL'],
        '2026-10-29': [],
        '2026-10-30': ['PELİN', 'ZEYNEP', 'BATUHAN', 'BETÜL']
      }
    }
  ]
};

// 2. Hafta: 02 - 06 Kasım 2026 (Yüklenen Yeni PDF)
export const OFFICIAL_NOVEMBER_WEEK_SCHEDULE: WeeklyWorkSchedule = {
  weekKey: '2026-W45',
  title: '02 - 06 Kasım 2026 Haftalık Mesai Programı',
  dateRangeText: '02.11.2026 - 06.11.2026',
  updatedAt: '2026-10-31T08:00:00Z',
  days: [
    { dateKey: '2026-11-02', dateFormatted: '02.11.2026', dayName: 'Pazartesi' },
    { dateKey: '2026-11-03', dateFormatted: '03.11.2026', dayName: 'Salı' },
    { dateKey: '2026-11-04', dateFormatted: '04.11.2026', dayName: 'Çarşamba' },
    { dateKey: '2026-11-05', dateFormatted: '05.11.2026', dayName: 'Perşembe' },
    { dateKey: '2026-11-06', dateFormatted: '06.11.2026', dayName: 'Cuma' }
  ],
  rows: [
    {
      unitId: 'genel-cerrahi',
      unitName: 'GENEL CERRAHİ',
      category: 'ameliyathane',
      assignments: {
        '2026-11-02': ['EBRU', 'FN YÜCE'],
        '2026-11-03': ['EBRU'],
        '2026-11-04': ['EBRU', 'MUSTAFA'],
        '2026-11-05': ['EBRU'],
        '2026-11-06': ['EBRU']
      }
    },
    {
      unitId: 'nrs',
      unitName: 'NRŞ (BEYİN CERRAHİSİ)',
      category: 'ameliyathane',
      assignments: {
        '2026-11-02': ['FURKAN G.'],
        '2026-11-03': ['YAKUP'],
        '2026-11-04': ['FURKAN G.'],
        '2026-11-05': ['Y.DERTSİZ'],
        '2026-11-06': ['BETÜL']
      }
    },
    {
      unitId: 'ortopedi-acil',
      unitName: 'ORTOPEDİ - ACİL',
      category: 'ameliyathane',
      assignments: {
        '2026-11-02': ['YAĞMUR D.', 'ZEHRA E.', 'SÜLEYMAN'],
        '2026-11-03': ['HANİFE', 'ZEHRA E.'],
        '2026-11-04': ['HANİFE', 'ZEHRA E.', 'ALPER'],
        '2026-11-05': ['HANİFE', 'ZEHRA E.'],
        '2026-11-06': ['BATUHAN', 'YAKUP']
      }
    },
    {
      unitId: 'kbb',
      unitName: 'KBB',
      category: 'ameliyathane',
      assignments: {
        '2026-11-02': ['İMRAN'],
        '2026-11-03': ['İMRAN', 'İBRAHİM'],
        '2026-11-04': ['İMRAN'],
        '2026-11-05': ['AYŞEGÜL'],
        '2026-11-06': ['AYŞEGÜL']
      }
    },
    {
      unitId: 'plastik-cerrahi',
      unitName: 'PLASTİK CERRAHİ',
      category: 'ameliyathane',
      assignments: {
        '2026-11-02': ['AYŞEGÜL'],
        '2026-11-03': ['AYŞEGÜL'],
        '2026-11-04': ['MERVE A.'],
        '2026-11-05': ['YAĞMUR M.'],
        '2026-11-06': ['YAĞMUR M.']
      }
    },
    {
      unitId: 'uroloji',
      unitName: 'ÜROLOJİ',
      category: 'ameliyathane',
      assignments: {
        '2026-11-02': ['YAĞMUR M.'],
        '2026-11-03': ['MERVE A.', 'HAMİT'],
        '2026-11-04': ['YAĞMUR M.'],
        '2026-11-05': ['MUSTAFA'],
        '2026-11-06': ['İBRAHİM']
      }
    },
    {
      unitId: 'arka-kbb-goz',
      unitName: 'ARKA KBB + GÖZ',
      category: 'ameliyathane',
      assignments: {
        '2026-11-02': ['EMİR'],
        '2026-11-03': ['EMİR'],
        '2026-11-04': ['EMİR'],
        '2026-11-05': [],
        '2026-11-06': ['HAMİT']
      }
    },
    {
      unitId: 'kvc',
      unitName: 'KVC',
      category: 'ameliyathane',
      assignments: {
        '2026-11-02': ['MERVE A.', 'EREN'],
        '2026-11-03': ['EREN'],
        '2026-11-04': ['EREN'],
        '2026-11-05': ['EREN'],
        '2026-11-06': ['EREN']
      }
    },
    {
      unitId: 'ybu',
      unitName: 'YBÜ (YOĞUN BAKIM)',
      category: 'yogun_bakim',
      assignments: {
        '2026-11-02': ['FATMA', 'İNCİ', 'ECEM'],
        '2026-11-03': ['FN YÜCE', 'İNCİ', 'ECEM'],
        '2026-11-04': ['FATMA', 'Y.DERTSİZ', 'İBRAHİM'],
        '2026-11-05': ['BATUHAN', 'İNCİ', 'ECEM'],
        '2026-11-06': ['FATMA', 'İNCİ']
      }
    },
    {
      unitId: 'post-op-ybu',
      unitName: 'POST-OP YBÜ (SEYRANTEPE)',
      category: 'yogun_bakim',
      isPostOp: 'seyrantepe',
      assignments: {
        '2026-11-02': ['CAN'],
        '2026-11-03': ['CAN'],
        '2026-11-04': ['CAN'],
        '2026-11-05': ['ALPER'],
        '2026-11-06': ['CAN']
      }
    },
    {
      unitId: 'dis-anestezi',
      unitName: 'DIŞ ANESTEZİ / ENDOSKOPİ',
      category: 'ameliyathane',
      assignments: {
        '2026-11-02': ['ÇAĞATAY', 'BURÇAK'],
        '2026-11-03': ['ÇAĞATAY', 'BURÇAK'],
        '2026-11-04': ['ÇAĞATAY', 'FN YÜCE'],
        '2026-11-05': ['ÇAĞATAY', 'BURÇAK'],
        '2026-11-06': ['ÇAĞATAY', 'BURÇAK']
      }
    },
    {
      unitId: 'poliklinik',
      unitName: 'ANESTEZİ POLİKLİNİĞİ',
      category: 'poliklinik',
      assignments: {
        '2026-11-02': ['ORKUT', 'NUMAN'],
        '2026-11-03': ['ORKUT', 'MUSTAFA'],
        '2026-11-04': ['ORKUT', 'NUMAN'],
        '2026-11-05': ['EMİR', 'NUMAN'],
        '2026-11-06': ['EMİR', 'NUMAN']
      }
    },
    {
      unitId: 'sariyer-ybu',
      unitName: 'SARIYER YBÜ',
      category: 'yogun_bakim',
      assignments: {
        '2026-11-02': ['ŞEVKİ', 'BERKAN', 'HAMİT'],
        '2026-11-03': ['ŞEVKİ', 'ALPER', 'CEYDA'],
        '2026-11-04': ['ŞEVKİ', 'BERKAN', 'CEYDA'],
        '2026-11-05': ['ŞEVKİ', 'BERKAN', 'HAMİT'],
        '2026-11-06': ['ŞEVKİ', 'BERKAN']
      }
    },
    {
      unitId: 'sariyer-1-ybu',
      unitName: 'SARIYER -1 YBÜ (SARIYER POST-OP)',
      category: 'yogun_bakim',
      isPostOp: 'sariyer',
      assignments: {
        '2026-11-02': ['BERKAN'],
        '2026-11-03': ['ALPER'],
        '2026-11-04': ['BERKAN'],
        '2026-11-05': ['BERKAN'],
        '2026-11-06': ['BERKAN']
      }
    },
    {
      unitId: 'sariyer-2-ybu',
      unitName: 'SARIYER -2 YBÜ',
      category: 'yogun_bakim',
      assignments: {
        '2026-11-02': ['SÜHEYLA O.'],
        '2026-11-03': ['SÜHEYLA O.'],
        '2026-11-04': ['SÜHEYLA O.'],
        '2026-11-05': ['FURKAN G.'],
        '2026-11-06': ['SÜHEYLA O.']
      }
    },
    {
      unitId: 'sariyer-pol',
      unitName: 'SARIYER ANESTEZİ POLİKLİNİK',
      category: 'poliklinik',
      assignments: {
        '2026-11-02': ['ZEHRA P.'],
        '2026-11-03': ['ZEHRA P.'],
        '2026-11-04': ['ZEHRA P.'],
        '2026-11-05': ['MERVE A.'],
        '2026-11-06': ['ZEHRA P.']
      }
    },
    {
      unitId: 'cocuk-cerrahisi',
      unitName: 'ÇOCUK CERRAHİSİ',
      category: 'ameliyathane',
      assignments: {
        '2026-11-02': ['FN GÜNLÜ'],
        '2026-11-03': ['YAĞMUR D.'],
        '2026-11-04': ['FN GÜNLÜ'],
        '2026-11-05': ['FN GÜNLÜ'],
        '2026-11-06': ['FN GÜNLÜ']
      }
    },
    {
      unitId: 'dogumhane',
      unitName: 'DOĞUMHANE (C/S)',
      category: 'ameliyathane',
      assignments: {
        '2026-11-02': ['MERVE İ.', 'Y.DERTSİZ'],
        '2026-11-03': ['MERVE İ.'],
        '2026-11-04': ['MERVE İ.'],
        '2026-11-05': ['MERVE İ.'],
        '2026-11-06': ['MERVE İ.']
      }
    },
    {
      unitId: 'kadin-dogum',
      unitName: 'KADIN DOĞUM',
      category: 'ameliyathane',
      assignments: {
        '2026-11-02': ['CELİL'],
        '2026-11-03': ['CELİL'],
        '2026-11-04': ['YAKUP'],
        '2026-11-05': ['CELİL'],
        '2026-11-06': ['CELİL']
      }
    },
    {
      unitId: 'gogus-cerrahisi',
      unitName: 'GÖĞÜS CERRAHİSİ / MR-GÖĞÜS',
      category: 'ameliyathane',
      assignments: {
        '2026-11-02': [],
        '2026-11-03': ['SÜLEYMAN'],
        '2026-11-04': ['SÜLEYMAN'],
        '2026-11-05': ['SÜLEYMAN'],
        '2026-11-06': ['ORKUT']
      }
    },
    {
      unitId: 'nobet-ertesi',
      unitName: 'NÖBET ERTESİ',
      category: 'diger',
      assignments: {
        '2026-11-02': [],
        '2026-11-03': [],
        '2026-11-04': [],
        '2026-11-05': [],
        '2026-11-06': ['YAĞMUR D.', 'FN YÜCE', 'YAKUP']
      }
    },
    {
      unitId: 'izin',
      unitName: 'İZİNLİ HEKİMLER',
      category: 'diger',
      assignments: {
        '2026-11-02': ['SEVCAN'],
        '2026-11-03': [],
        '2026-11-04': [],
        '2026-11-05': [],
        '2026-11-06': []
      }
    },
    {
      unitId: 'rotasyoner',
      unitName: 'ROTASYONER ASİSTANLAR',
      category: 'diger',
      assignments: {
        '2026-11-02': ['PELİN', 'ZEYNEP', 'BATUHAN', 'BETÜL'],
        '2026-11-03': [],
        '2026-11-04': [],
        '2026-11-05': [],
        '2026-11-06': ['PELİN', 'ZEYNEP', 'BATUHAN', 'BETÜL']
      }
    }
  ]
};

// 3. Hafta: 09 - 13 Kasım 2026 (Eklenen Yeni Hafta)
export const OFFICIAL_NOVEMBER_9_13_SCHEDULE: WeeklyWorkSchedule = {
  weekKey: '2026-W46',
  title: '09 - 13 Kasım 2026 Haftalık Mesai Programı',
  dateRangeText: '09.11.2026 - 13.11.2026',
  updatedAt: '2026-11-09T08:00:00Z',
  days: [
    { dateKey: '2026-11-09', dateFormatted: '09.11.2026', dayName: 'Pazartesi' },
    { dateKey: '2026-11-10', dateFormatted: '10.11.2026', dayName: 'Salı' },
    { dateKey: '2026-11-11', dateFormatted: '11.11.2026', dayName: 'Çarşamba' },
    { dateKey: '2026-11-12', dateFormatted: '12.11.2026', dayName: 'Perşembe' },
    { dateKey: '2026-11-13', dateFormatted: '13.11.2026', dayName: 'Cuma' }
  ],
  rows: [
    {
      unitId: 'genel-cerrahi',
      unitName: 'GENEL CERRAHİ',
      category: 'ameliyathane',
      assignments: {
        '2026-11-09': ['SÜLEYMAN'],
        '2026-11-10': ['EBRU'],
        '2026-11-11': ['EBRU'],
        '2026-11-12': ['EBRU'],
        '2026-11-13': ['ZEYNEP', 'EBRU', 'MUSTAFA']
      }
    },
    {
      unitId: 'nrs',
      unitName: 'NRŞ (BEYİN CERRAHİSİ)',
      category: 'ameliyathane',
      assignments: {
        '2026-11-09': ['FURKAN G.'],
        '2026-11-10': ['Y.DERTSİZ'],
        '2026-11-11': ['FURKAN G.'],
        '2026-11-12': ['YAKUP'],
        '2026-11-13': ['Y.DERTSİZ']
      }
    },
    {
      unitId: 'ortopedi-acil',
      unitName: 'ORTOPEDİ - ACİL',
      category: 'ameliyathane',
      assignments: {
        '2026-11-09': ['HANİFE', 'ZEHRA E.'],
        '2026-11-10': ['HANİFE', 'YAĞMUR M.'],
        '2026-11-11': ['ZEHRA E.', 'YAKUP'],
        '2026-11-12': ['HANİFE', 'ZEHRA E.'],
        '2026-11-13': ['HANİFE', 'ZEHRA E.', 'ALPER']
      }
    },
    {
      unitId: 'kbb',
      unitName: 'KBB',
      category: 'ameliyathane',
      assignments: {
        '2026-11-09': ['İMRAN'],
        '2026-11-10': ['İMRAN', 'İBRAHİM'],
        '2026-11-11': ['İMRAN'],
        '2026-11-12': ['İMRAN'],
        '2026-11-13': ['İMRAN', 'İBRAHİM']
      }
    },
    {
      unitId: 'plastik-cerrahi',
      unitName: 'PLASTİK CERRAHİ',
      category: 'ameliyathane',
      assignments: {
        '2026-11-09': ['AYŞEGÜL'],
        '2026-11-10': ['AYŞEGÜL'],
        '2026-11-11': ['AYŞEGÜL'],
        '2026-11-12': ['MUSTAFA', 'PELİN'],
        '2026-11-13': ['AYŞEGÜL']
      }
    },
    {
      unitId: 'uroloji',
      unitName: 'ÜROLOJİ',
      category: 'ameliyathane',
      assignments: {
        '2026-11-09': ['YAĞMUR M.'],
        '2026-11-10': ['İBRAHİM'],
        '2026-11-11': ['İBRAHİM'],
        '2026-11-12': ['YAĞMUR M.'],
        '2026-11-13': ['MUSTAFA', 'HAMİT']
      }
    },
    {
      unitId: 'arka-kbb-goz',
      unitName: 'ARKA KBB + GÖZ',
      category: 'ameliyathane',
      assignments: {
        '2026-11-09': ['EMİR'],
        '2026-11-10': ['HAMİT'],
        '2026-11-11': ['HAMİT'],
        '2026-11-12': ['ZEYNEP'],
        '2026-11-13': ['İBRAHİM']
      }
    },
    {
      unitId: 'kvc',
      unitName: 'KVC',
      category: 'ameliyathane',
      assignments: {
        '2026-11-09': ['EREN', 'MERVE A.'],
        '2026-11-10': ['EREN'],
        '2026-11-11': ['EREN'],
        '2026-11-12': ['MERVE A.'],
        '2026-11-13': ['EREN', 'MERVE A.']
      }
    },
    {
      unitId: 'ybu',
      unitName: 'YBÜ (YOĞUN BAKIM)',
      category: 'yogun_bakim',
      assignments: {
        '2026-11-09': ['FATMA', 'ALPER', 'ECEM'],
        '2026-11-10': ['MERVE A.', 'İNCİ', 'ECEM'],
        '2026-11-11': ['FATMA', 'İNCİ', 'ECEM'],
        '2026-11-12': ['FATMA', 'İNCİ', 'İBRAHİM'],
        '2026-11-13': ['FATMA', 'YAĞMUR M.', 'ECEM']
      }
    },
    {
      unitId: 'post-op-ybu',
      unitName: 'POST-OP YBÜ (SEYRANTEPE)',
      category: 'yogun_bakim',
      isPostOp: 'seyrantepe',
      assignments: {
        '2026-11-09': ['YAKUP'],
        '2026-11-10': ['CAN'],
        '2026-11-11': ['CAN'],
        '2026-11-12': ['EMİR'],
        '2026-11-13': ['CAN']
      }
    },
    {
      unitId: 'dis-anestezi',
      unitName: 'DIŞ ANESTEZİ / ENDOSKOPİ',
      category: 'ameliyathane',
      assignments: {
        '2026-11-09': ['ÇAĞATAY', 'YAĞMUR D.'],
        '2026-11-10': ['SÜHEYLA O.', 'BURÇAK'],
        '2026-11-11': ['ORKUT', 'BURÇAK'],
        '2026-11-12': ['ÇAĞATAY', 'FURKAN G.'],
        '2026-11-13': ['ÇAĞATAY', 'BURÇAK']
      }
    },
    {
      unitId: 'poliklinik',
      unitName: 'ANESTEZİ POLİKLİNİĞİ',
      category: 'poliklinik',
      assignments: {
        '2026-11-09': ['MUSTAFA', 'Y.DERTSİZ'],
        '2026-11-10': ['MUSTAFA', 'NUMAN'],
        '2026-11-11': ['EMİR', 'NUMAN'],
        '2026-11-12': ['ORKUT', 'NUMAN'],
        '2026-11-13': ['ORKUT', 'NUMAN']
      }
    },
    {
      unitId: 'sariyer-ybu',
      unitName: 'SARIYER YBÜ',
      category: 'yogun_bakim',
      assignments: {
        '2026-11-09': ['ŞEVKİ', 'BERKAN', 'İBRAHİM'],
        '2026-11-10': ['ORKUT', 'ALPER', 'CEYDA'],
        '2026-11-11': ['ŞEVKİ', 'BERKAN', 'CEYDA'],
        '2026-11-12': ['ŞEVKİ', 'BERKAN', 'HAMİT'],
        '2026-11-13': ['ŞEVKİ', 'BERKAN', 'CEYDA']
      }
    },
    {
      unitId: 'sariyer-1-ybu',
      unitName: 'SARIYER -1 YBÜ (SARIYER POST-OP)',
      category: 'yogun_bakim',
      isPostOp: 'sariyer',
      assignments: {
        '2026-11-09': ['BERKAN'],
        '2026-11-10': ['ALPER'],
        '2026-11-11': ['BERKAN'],
        '2026-11-12': ['BERKAN'],
        '2026-11-13': ['BERKAN']
      }
    },
    {
      unitId: 'sariyer-2-ybu',
      unitName: 'SARIYER -2 YBÜ',
      category: 'yogun_bakim',
      assignments: {
        '2026-11-09': ['SÜHEYLA O.'],
        '2026-11-10': ['ÇAĞATAY'],
        '2026-11-11': ['YAĞMUR D.'],
        '2026-11-12': ['SÜHEYLA O.'],
        '2026-11-13': ['SÜHEYLA O.']
      }
    },
    {
      unitId: 'sariyer-pol',
      unitName: 'SARIYER ANESTEZİ POLİKLİNİK',
      category: 'poliklinik',
      assignments: {
        '2026-11-09': ['ZEHRA P.'],
        '2026-11-10': ['ZEHRA P.'],
        '2026-11-11': ['Y.DERTSİZ'],
        '2026-11-12': ['ZEHRA P.'],
        '2026-11-13': ['ZEHRA P.']
      }
    },
    {
      unitId: 'cocuk-cerrahisi',
      unitName: 'ÇOCUK CERRAHİSİ',
      category: 'ameliyathane',
      assignments: {
        '2026-11-09': ['FN GÜNLÜ'],
        '2026-11-10': ['FN GÜNLÜ'],
        '2026-11-11': ['FN GÜNLÜ'],
        '2026-11-12': ['FN GÜNLÜ'],
        '2026-11-13': ['YAĞMUR D.']
      }
    },
    {
      unitId: 'dogumhane',
      unitName: 'DOĞUMHANE (C/S)',
      category: 'ameliyathane',
      assignments: {
        '2026-11-09': ['MERVE İ.'],
        '2026-11-10': ['MERVE İ.'],
        '2026-11-11': ['MERVE İ.'],
        '2026-11-12': ['MERVE İ.'],
        '2026-11-13': ['MERVE İ.']
      }
    },
    {
      unitId: 'kadin-dogum',
      unitName: 'KADIN DOĞUM',
      category: 'ameliyathane',
      assignments: {
        '2026-11-09': ['CELİL'],
        '2026-11-10': ['CELİL'],
        '2026-11-11': ['ALPER'],
        '2026-11-12': ['CELİL'],
        '2026-11-13': ['CELİL']
      }
    },
    {
      unitId: 'gogus-cerrahisi',
      unitName: 'GÖĞÜS CERRAHİSİ / MR-GÖĞÜS',
      category: 'ameliyathane',
      assignments: {
        '2026-11-09': [],
        '2026-11-10': ['YAĞMUR D.'],
        '2026-11-11': ['SÜLEYMAN'],
        '2026-11-12': ['SÜLEYMAN'],
        '2026-11-13': ['PELİN']
      }
    },
    {
      unitId: 'nobet-ertesi',
      unitName: 'NÖBET ERTESİ',
      category: 'diger',
      assignments: {
        '2026-11-09': [],
        '2026-11-10': [],
        '2026-11-11': [],
        '2026-11-12': [],
        '2026-11-13': ['YAĞMUR D.', 'FN YÜCE', 'YAKUP']
      }
    },
    {
      unitId: 'izin',
      unitName: 'İZİNLİ HEKİMLER',
      category: 'diger',
      assignments: {
        '2026-11-09': ['SEVCAN'],
        '2026-11-10': [],
        '2026-11-11': [],
        '2026-11-12': [],
        '2026-11-13': []
      }
    },
    {
      unitId: 'rotasyoner',
      unitName: 'ROTASYONER ASİSTANLAR',
      category: 'diger',
      assignments: {
        '2026-11-09': ['PELİN', 'ZEYNEP', 'BATUHAN', 'BETÜL', 'FN YÜCE'],
        '2026-11-10': ['PELİN', 'ZEYNEP', 'BATUHAN', 'BETÜL', 'FN YÜCE'],
        '2026-11-11': ['PELİN', 'ZEYNEP', 'BATUHAN', 'BETÜL', 'FN YÜCE'],
        '2026-11-12': ['PELİN', 'ZEYNEP', 'BATUHAN', 'BETÜL', 'FN YÜCE'],
        '2026-11-13': ['PELİN', 'ZEYNEP', 'BATUHAN', 'BETÜL']
      }
    }
  ]
};

/**
 * Yalnızca en güncel 2 hafta tutulur.
 * Yeni haftalık program eklendikçe en eski haftalar otomatik silinir.
 */
export const MAX_RETAINED_WEEKS = 2;

export function toTrUpper(value: string): string {
  return (value || '').toLocaleUpperCase('tr-TR');
}

function getScheduleSortKey(sch: WeeklyWorkSchedule | undefined, fallbackKey: string): string {
  const firstDateKey = sch?.days?.[0]?.dateKey;
  if (firstDateKey && /^\d{4}-\d{2}-\d{2}$/.test(firstDateKey)) {
    return firstDateKey;
  }
  return fallbackKey;
}

/**
 * Keeps only the latest `maxWeeks` (default: latest 2 weeks)
 * sorted chronologically descending, returning the pruned registry and removed keys.
 */
export function pruneWeeklyScheduleRegistry(
  registry: WeeklyScheduleRegistry,
  maxWeeks = MAX_RETAINED_WEEKS
): { pruned: WeeklyScheduleRegistry; removedKeys: string[] } {
  const validEntries = Object.entries(registry).filter(
    ([, sch]) => Boolean(sch && Array.isArray(sch.days) && sch.days.length > 0 && Array.isArray(sch.rows))
  );

  // Sort chronologically newest -> oldest
  validEntries.sort(([keyA, schA], [keyB, schB]) => {
    const sortA = getScheduleSortKey(schA, keyA);
    const sortB = getScheduleSortKey(schB, keyB);
    return sortB.localeCompare(sortA);
  });

  const kept = validEntries.slice(0, maxWeeks);
  const removedKeys = validEntries.slice(maxWeeks).map(([key]) => key);

  const pruned: WeeklyScheduleRegistry = {};
  for (const [key, sch] of kept) {
    pruned[key] = sch;
  }

  return { pruned, removedKeys };
}

function getNewestWeekKey(registry: WeeklyScheduleRegistry): string {
  const entries = Object.entries(registry);
  if (entries.length === 0) return OFFICIAL_NOVEMBER_9_13_SCHEDULE.weekKey;
  entries.sort(([keyA, schA], [keyB, schB]) =>
    getScheduleSortKey(schB, keyB).localeCompare(getScheduleSortKey(schA, keyA))
  );
  return entries[0][0];
}

/**
 * Retrieves the multi-week schedule registry from LocalStorage.
 * Seeds built-in defaults only when storage has no valid schedules,
 * and enforces the latest-2-weeks retention cap.
 */
export function getWeeklyScheduleRegistry(): WeeklyScheduleRegistry {
  let registry: WeeklyScheduleRegistry = {};
  try {
    const raw = localStorage.getItem(REGISTRY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        registry = parsed;
      }
    }
  } catch (e) {
    console.error('Error reading weekly schedule registry:', e);
  }

  const hasValidStoredWeeks = Object.values(registry).some(
    sch => Boolean(sch && Array.isArray(sch.days) && sch.days.length > 0 && Array.isArray(sch.rows))
  );

  if (!hasValidStoredWeeks) {
    registry = {
      '2026-W45': OFFICIAL_NOVEMBER_WEEK_SCHEDULE,
      '2026-W46': OFFICIAL_NOVEMBER_9_13_SCHEDULE
    };
  }

  const { pruned, removedKeys } = pruneWeeklyScheduleRegistry(registry, MAX_RETAINED_WEEKS);
  if (removedKeys.length > 0) {
    saveWeeklyScheduleRegistry(pruned);
  }

  return pruned;
}

export function saveWeeklyScheduleRegistry(registry: WeeklyScheduleRegistry): void {
  try {
    const { pruned } = pruneWeeklyScheduleRegistry(registry, MAX_RETAINED_WEEKS);
    localStorage.setItem(REGISTRY_STORAGE_KEY, JSON.stringify(pruned));
  } catch (e) {
    console.error('Error saving weekly schedule registry:', e);
  }
}

export function getActiveWeekKey(): string {
  const registry = getWeeklyScheduleRegistry();
  try {
    const saved = localStorage.getItem(ACTIVE_WEEK_STORAGE_KEY);
    if (saved && registry[saved]) return saved;
  } catch {}
  return getNewestWeekKey(registry);
}

export function setActiveWeekKey(weekKey: string): void {
  try {
    localStorage.setItem(ACTIVE_WEEK_STORAGE_KEY, weekKey);
    window.dispatchEvent(new CustomEvent('etfal-active-week-changed', { detail: { weekKey } }));
  } catch {}
}

export function getAvailableWeekOptions(): WeekOption[] {
  const registry = getWeeklyScheduleRegistry();
  // Chronological order (oldest -> newest) for intuitive left-to-right tabs
  const keys = Object.keys(registry).sort((keyA, keyB) =>
    getScheduleSortKey(registry[keyA], keyA).localeCompare(getScheduleSortKey(registry[keyB], keyB))
  );
  const currentKey = getActiveWeekKey();

  return keys.map(key => {
    const sch = registry[key];
    return {
      key,
      title: sch?.title || key,
      dateRangeText: sch?.dateRangeText || key,
      displayName: sch?.dateRangeText || key,
      isCurrent: key === currentKey
    };
  });
}

/**
 * Retrieve saved schedule for a specific week or the currently active week
 */
export function getSavedWeeklySchedule(specificWeekKey?: string): WeeklyWorkSchedule {
  const registry = getWeeklyScheduleRegistry();
  const targetKey = specificWeekKey || getActiveWeekKey();

  if (registry[targetKey] && Array.isArray(registry[targetKey].days)) {
    return registry[targetKey];
  }

  const newestKey = getNewestWeekKey(registry);
  if (registry[newestKey]) return registry[newestKey];
  return OFFICIAL_NOVEMBER_9_13_SCHEDULE;
}

/**
 * Save schedule locally, enforce max 2 retained weeks (latest 2 weeks only), and notify.
 * Returns any weekKeys that were automatically pruned.
 */
export function saveWeeklyScheduleLocally(schedule: WeeklyWorkSchedule, cleanOverwrite = true): string[] {
  try {
    const registry = getWeeklyScheduleRegistry();
    if (cleanOverwrite && registry[schedule.weekKey]) {
      delete registry[schedule.weekKey];
    }
    const updatedSchedule: WeeklyWorkSchedule = {
      ...schedule,
      updatedAt: new Date().toISOString()
    };
    registry[schedule.weekKey] = updatedSchedule;

    const { pruned, removedKeys } = pruneWeeklyScheduleRegistry(registry, MAX_RETAINED_WEEKS);
    saveWeeklyScheduleRegistry(pruned);

    const nextActive = pruned[schedule.weekKey] ? schedule.weekKey : getNewestWeekKey(pruned);
    setActiveWeekKey(nextActive);
    window.dispatchEvent(new CustomEvent('etfal-schedule-updated', { detail: pruned[nextActive] || updatedSchedule }));
    return removedKeys;
  } catch (e) {
    console.error('Error saving weekly schedule locally:', e);
    return [];
  }
}

const UNSYNCED_WEEKLY_KEYS_STORAGE_KEY = 'etfal_unsynced_weekly_keys_v1';

export function getUnsyncedWeeklyKeys(): string[] {
  try {
    const raw = localStorage.getItem(UNSYNCED_WEEKLY_KEYS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((k) => typeof k === 'string') : [];
  } catch {
    return [];
  }
}

export function markWeeklySyncStatus(weekKey: string, synced: boolean): void {
  if (!weekKey) return;
  try {
    const current = new Set(getUnsyncedWeeklyKeys());
    if (synced) {
      current.delete(weekKey);
    } else {
      current.add(weekKey);
    }
    localStorage.setItem(UNSYNCED_WEEKLY_KEYS_STORAGE_KEY, JSON.stringify(Array.from(current)));
  } catch {
    // ignore storage write errors
  }
}

export interface SaveWeeklyScheduleResult {
  ok: boolean;
  cloudSynced: boolean;
  prunedWeeks: string[];
  error?: string;
}

/**
 * Save schedule to Firestore and local storage / Express backend with clean overwrite guarantee,
 * and automatically delete any old schedules exceeding the latest-2-weeks retention policy.
 */
export async function saveWeeklyScheduleToServer(
  schedule: WeeklyWorkSchedule,
  cleanOverwrite = true
): Promise<SaveWeeklyScheduleResult> {
  const localPrunedWeeks = saveWeeklyScheduleLocally(schedule, cleanOverwrite);
  const prunedSet = new Set<string>(localPrunedWeeks);

  let firestoreOk = false;
  let apiOk = false;
  let lastError: string | undefined;

  // Push to Firebase Firestore for permanent real-time cloud sync with clean overwrite
  try {
    const {
      pushWeeklyScheduleToFirestore,
      deleteWeeklyScheduleFromFirestore,
      pruneExcessWeeklySchedulesInFirestore
    } = await import('./firestoreSyncService');
    firestoreOk = await pushWeeklyScheduleToFirestore(schedule, cleanOverwrite);
    if (firestoreOk) {
      console.log('[Firestore] Haftalık çalışma programı buluta kaydedildi (Temiz Üzerine Yazma):', schedule.weekKey);
    }

    // Auto-delete locally pruned old weeks from Firestore
    for (const oldKey of localPrunedWeeks) {
      try {
        await deleteWeeklyScheduleFromFirestore(oldKey);
        markWeeklySyncStatus(oldKey, true);
        console.log('[Firestore] Eski haftalık program otomatik silindi:', oldKey);
      } catch (pruneErr) {
        console.warn('[Firestore] Eski hafta silinirken uyarı:', oldKey, pruneErr);
      }
    }

    // Also prune any pre-existing older weeks in Firestore beyond the latest MAX_RETAINED_WEEKS (2)
    if (firestoreOk) {
      const cloudPruned = await pruneExcessWeeklySchedulesInFirestore(MAX_RETAINED_WEEKS);
      cloudPruned.forEach((k) => prunedSet.add(k));
    }
  } catch (fsErr: any) {
    lastError = fsErr?.message || String(fsErr);
    console.warn('[Firestore] Haftalık program kaydında Firestore uyarısı:', fsErr);
  }

  const prunedWeeks = Array.from(prunedSet);

  try {
    const res = await fetch('/api/schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(schedule)
    });
    apiOk = res.ok;

    for (const oldKey of prunedWeeks) {
      try {
        await fetch(`/api/schedule/${encodeURIComponent(oldKey)}`, { method: 'DELETE' });
      } catch {}
    }
  } catch (e) {
    console.warn('Network error saving weekly schedule to server, locally preserved:', e);
  }

  const ok = firestoreOk || apiOk;
  markWeeklySyncStatus(schedule.weekKey, ok);

  return {
    ok,
    cloudSynced: firestoreOk,
    prunedWeeks,
    error: ok ? undefined : lastError
  };
}

/**
 * Delete a specific week entirely from local storage, Express backend, and Firestore
 */
export async function deleteWeeklyScheduleLocallyAndServer(weekKey: string): Promise<boolean> {
  try {
    const registry = getWeeklyScheduleRegistry();
    if (registry[weekKey]) {
      delete registry[weekKey];
      localStorage.setItem(REGISTRY_STORAGE_KEY, JSON.stringify(registry));
    }

    try {
      const { deleteWeeklyScheduleFromFirestore, updateActiveSettingsInFirestore } = await import('./firestoreSyncService');
      await deleteWeeklyScheduleFromFirestore(weekKey);
      const nextKey = getNewestWeekKey(registry);
      if (Object.keys(registry).length > 0) {
        await updateActiveSettingsInFirestore({ activeWeekKey: nextKey });
      }
    } catch {}

    try {
      await fetch(`/api/schedule/${encodeURIComponent(weekKey)}`, { method: 'DELETE' });
    } catch {}

    // Reset active week to newest remaining
    const remainingKeys = Object.keys(registry);
    if (remainingKeys.length > 0) {
      setActiveWeekKey(getNewestWeekKey(registry));
    }

    window.dispatchEvent(new CustomEvent('etfal-active-week-changed', { detail: { weekKey: getActiveWeekKey() } }));
    return true;
  } catch (err) {
    console.error('Error deleting weekly schedule:', err);
    return false;
  }
}

/**
 * Fetch latest weekly schedules from server Express backend
 */
export async function fetchServerWeeklySchedule(): Promise<WeeklyWorkSchedule> {
  try {
    const res = await fetch('/api/schedule');
    if (res.ok) {
      const data = await res.json();
      if (data) {
        if (data.schedules && typeof data.schedules === 'object') {
          const { pruned } = pruneWeeklyScheduleRegistry(data.schedules, MAX_RETAINED_WEEKS);
          saveWeeklyScheduleRegistry(pruned);
          if (data.activeWeekKey && pruned[data.activeWeekKey]) {
            setActiveWeekKey(data.activeWeekKey);
          }
          return getSavedWeeklySchedule(data.activeWeekKey);
        } else if (Array.isArray(data.days) && Array.isArray(data.rows)) {
          saveWeeklyScheduleLocally(data);
          return data;
        }
      }
    }
  } catch (e) {
    console.warn('Server schedule fetch failed, using cached/default:', e);
  }
  return getSavedWeeklySchedule();
}

/**
 * Helper to get Istanbul local date info
 */
export function getIstanbulDateInfo(targetDate?: Date): {
  dateKey: string;      // 'YYYY-MM-DD'
  dateFormatted: string; // 'DD.MM.YYYY'
  dayOfWeek: number;    // 0: Pazar, 1: Pazartesi, ..., 6: Cumartesi
  dayName: string;
} {
  const d = targetDate || new Date();
  const istanbulFormatter = new Intl.DateTimeFormat('tr-TR', {
    timeZone: 'Europe/Istanbul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'long'
  });
  const parts = istanbulFormatter.formatToParts(d);
  const partMap: Record<string, string> = {};
  for (const p of parts) partMap[p.type] = p.value;

  const year = partMap.year || `${d.getFullYear()}`;
  const month = partMap.month || `${d.getMonth() + 1}`.padStart(2, '0');
  const day = partMap.day || `${d.getDate()}`.padStart(2, '0');
  const dayName = partMap.weekday || '';

  const isoDateStr = `${year}-${month}-${day}T12:00:00Z`;
  const midDay = new Date(isoDateStr);
  const dayOfWeek = midDay.getUTCDay();

  return {
    dateKey: `${year}-${month}-${day}`,
    dateFormatted: `${day}.${month}.${year}`,
    dayOfWeek,
    dayName
  };
}

/**
 * Determines whether today is a work day (Pazartesi - Cuma) or weekend (Cumartesi - Pazar).
 * Hafta içi ise günün post-op hekimlerini ve dünkü nöbetçiden devir bilgisini döndürür.
 * Hafta sonu (Cumartesi / Pazar) ise Pazartesi gününün post-op hekimlerini ve Pazar nöbetçisinden
 * devir alacağı bilgiyi hazırlar.
 */
export function getTodayPostOpStatus(
  customSchedule?: WeeklyWorkSchedule,
  overrideDate?: Date
): TodayPostOpStatus | null {
  const registry = getWeeklyScheduleRegistry();
  const dateInfo = getIstanbulDateInfo(overrideDate);

  // 1 = Pazartesi, 2 = Salı, 3 = Çarşamba, 4 = Perşembe, 5 = Cuma, 6 = Cumartesi, 0 = Pazar
  const isWeekend = dateInfo.dayOfWeek === 0 || dateInfo.dayOfWeek === 6;
  const isWeekday = !isWeekend;

  let targetDateInfo = dateInfo;
  let isWeekendPreview = false;

  if (isWeekend) {
    isWeekendPreview = true;
    // Hafta sonu (Cumartesi ise +2 gün, Pazar ise +1 gün) -> Önümüzdeki Pazartesi
    const d = overrideDate ? new Date(overrideDate.getTime()) : new Date();
    const daysUntilMonday = dateInfo.dayOfWeek === 6 ? 2 : 1;
    const mondayDate = new Date(d.getTime() + daysUntilMonday * 24 * 60 * 60 * 1000);
    targetDateInfo = getIstanbulDateInfo(mondayDate);
  }

  // Find which schedule contains targetDateInfo.dateKey
  let targetSchedule = customSchedule;
  if (!targetSchedule) {
    const allWeeks = Object.values(registry);
    targetSchedule = allWeeks.find(w => w.days.some(d => d.dateKey === targetDateInfo.dateKey));
    if (!targetSchedule) {
      targetSchedule = getSavedWeeklySchedule();
    }
  }

  // Find day in schedule
  let matchedDay = targetSchedule.days.find(d => d.dateKey === targetDateInfo.dateKey);
  const isExactDateMatch = Boolean(matchedDay);

  // If exact dateKey not in week, match by day of week index (Pazartesi = 0)
  if (!matchedDay) {
    const dayIndexMap: Record<number, number> = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4 };
    const idx = isWeekend ? 0 : dayIndexMap[dateInfo.dayOfWeek];
    if (idx !== undefined && targetSchedule.days[idx]) {
      matchedDay = targetSchedule.days[idx];
    }
  }

  if (!matchedDay) return null;

  if (matchedDay.isHoliday) {
    return {
      isWeekday,
      isHoliday: true,
      isWeekendPreview,
      isFallbackDate: !isExactDateMatch,
      holidayNote: matchedDay.holidayNote || 'Resmi Tatil',
      dateKey: matchedDay.dateKey,
      dateFormatted: matchedDay.dateFormatted,
      previewTargetDateFormatted: isWeekendPreview ? matchedDay.dateFormatted : undefined,
      dayName: matchedDay.dayName,
      seyrantepePostOp: [],
      sariyerPostOp: []
    };
  }

  // Extract Seyrantepe Post-op ('POST-OP YBÜ' row)
  const seyRow = targetSchedule.rows.find(r => r.isPostOp === 'seyrantepe' || toTrUpper(r.unitName).includes('POST-OP YBÜ'));
  const seyDocs = (seyRow && seyRow.assignments[matchedDay.dateKey]) || [];

  // Extract Sarıyer Post-op ('SARIYER -1 YBÜ' row)
  const sarRow = targetSchedule.rows.find(r => r.isPostOp === 'sariyer' || toTrUpper(r.unitName).includes('SARIYER -1 YBÜ'));
  const sarDocs = (sarRow && sarRow.assignments[matchedDay.dateKey]) || [];

  // Get previous day's duty doctors (Pazartesi için Pazar günkü Seyrantepe-3 ve Sarıyer-3 nöbetçileri)
  const handover = getPreviousDayPostOpDuty(matchedDay.dateKey);

  return {
    isWeekday,
    isHoliday: false,
    isWeekendPreview,
    isFallbackDate: !isExactDateMatch,
    dateKey: matchedDay.dateKey,
    dateFormatted: matchedDay.dateFormatted,
    previewTargetDateFormatted: isWeekendPreview ? matchedDay.dateFormatted : undefined,
    dayName: matchedDay.dayName,
    seyrantepePostOp: seyDocs,
    sariyerPostOp: sarDocs,
    seyrantepeHandoverFrom: handover.seyrantepeDutyDoc || undefined,
    sariyerHandoverFrom: handover.sariyerDutyDoc || undefined
  };
}

/**
 * Calculates ISO 8601 week year and week number (e.g. '2026-W46', handles year boundaries)
 */
export function getISOWeekInfo(d: Date): { isoYear: number; weekNum: number; weekKey: string } {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const isoYear = date.getUTCFullYear();
  const yearStart = new Date(Date.UTC(isoYear, 0, 1));
  const weekNum = Math.ceil((((date.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return {
    isoYear,
    weekNum,
    weekKey: `${isoYear}-W${String(weekNum).padStart(2, '0')}`
  };
}

export function getISOWeekNumber(d: Date): number {
  return getISOWeekInfo(d).weekNum;
}

function getTurkishFixedHolidayNote(month: number, day: number): string | undefined {
  if (month === 1 && day === 1) return '1 Ocak Yılbaşı';
  if (month === 4 && day === 23) return '23 Nisan Ulusal Egemenlik ve Çocuk Bayramı';
  if (month === 5 && day === 1) return '1 Mayıs Emek ve Dayanışma Günü';
  if (month === 5 && day === 19) return '19 Mayıs Atatürk’ü Anma, Gençlik ve Spor Bayramı';
  if (month === 7 && day === 15) return '15 Temmuz Demokrasi ve Millî Birlik Günü';
  if (month === 8 && day === 30) return '30 Ağustos Zafer Bayramı';
  if (month === 10 && day === 29) return '29 Ekim Cumhuriyet Bayramı';
  return undefined;
}

/**
 * Converts a browser File to base64 data URL
 */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Dosya verisi okunamadı.'));
    reader.readAsDataURL(file);
  });
}

// Salon Normalizer for Hospital Template matching standard names
function normalizeHospitalSalon(raw: string): { 
  unitId: string; 
  unitName: string; 
  category: 'ameliyathane' | 'yogun_bakim' | 'poliklinik' | 'diger'; 
  isPostOp?: 'seyrantepe' | 'sariyer' 
} {
  const clean = raw.trim().replace(/^[:\s-]+|[:\s-]+$/g, '');
  const u = toTrUpper(clean);

  if (/^GENEL CERRAH[İI]$|^GC$/.test(u)) {
    return { unitId: 'genel-cerrahi', unitName: 'GENEL CERRAHİ', category: 'ameliyathane' };
  }
  if (/^NR[ŞS]|^BEY[İI]N CERRAH/.test(u)) {
    return { unitId: 'nrs', unitName: 'NRŞ (BEYİN CERRAHİSİ)', category: 'ameliyathane' };
  }
  if (/^ORTOPED[İI]/.test(u)) {
    return { unitId: 'ortopedi-acil', unitName: 'ORTOPEDİ - ACİL', category: 'ameliyathane' };
  }
  if (/^KBB$/.test(u)) {
    return { unitId: 'kbb', unitName: 'KBB', category: 'ameliyathane' };
  }
  if (/^PLAST[İI]K|^PRC$/.test(u)) {
    return { unitId: 'plastik-cerrahi', unitName: 'PLASTİK CERRAHİ', category: 'ameliyathane' };
  }
  if (/^[ÜU]ROLOJ[İI]|^[ÜU]RO$/.test(u)) {
    return { unitId: 'uroloji', unitName: 'ÜROLOJİ', category: 'ameliyathane' };
  }
  if (/ARKA KBB|KBB\s*\+\s*G[ÖO]Z/.test(u)) {
    return { unitId: 'arka-kbb-goz', unitName: 'ARKA KBB + GÖZ', category: 'ameliyathane' };
  }
  if (/^KVC$/.test(u)) {
    return { unitId: 'kvc', unitName: 'KVC', category: 'ameliyathane' };
  }
  if (/^YB[ÜU]$|^YO[ĞG]UN BAKIM$/.test(u)) {
    return { unitId: 'ybu', unitName: 'YBÜ (YOĞUN BAKIM)', category: 'yogun_bakim' };
  }
  if (/POST-OP YB[ÜU]|POST OP YB[ÜU]|POSTOP YB[ÜU]/.test(u)) {
    return { unitId: 'post-op-ybu', unitName: 'POST-OP YBÜ (SEYRANTEPE)', category: 'yogun_bakim', isPostOp: 'seyrantepe' };
  }
  if (/DI[ŞS] ANESTEZ[İI]|ENDOSKOP[İI]/.test(u) && !u.includes('MR')) {
    return { unitId: 'dis-anestezi', unitName: 'DIŞ ANESTEZİ / ENDOSKOPİ', category: 'ameliyathane' };
  }
  if (/^POL[İI]KL[İI]N[İI]K|^POL$|ANESTEZ[İI] POL[İI]KL[İI]N[İI][ĞG][İI]/.test(u)) {
    return { unitId: 'poliklinik', unitName: 'ANESTEZİ POLİKLİNİĞİ', category: 'poliklinik' };
  }
  if (/^SARIYER YB[ÜU]$|^SYB[ÜU]$/.test(u)) {
    return { unitId: 'sariyer-ybu', unitName: 'SARIYER YBÜ', category: 'yogun_bakim' };
  }
  if (/SARIYER\s*-?1|S-1 YB[ÜU]/.test(u)) {
    return { unitId: 'sariyer-1-ybu', unitName: 'SARIYER -1 YBÜ (SARIYER POST-OP)', category: 'yogun_bakim', isPostOp: 'sariyer' };
  }
  if (/SARIYER\s*-?2|S-2 YB[ÜU]/.test(u)) {
    return { unitId: 'sariyer-2-ybu', unitName: 'SARIYER -2 YBÜ', category: 'yogun_bakim' };
  }
  if (/SARIYER.*POL/.test(u)) {
    return { unitId: 'sariyer-pol', unitName: 'SARIYER ANESTEZİ POLİKLİNİK', category: 'poliklinik' };
  }
  if (/ÇOCUK|COCUK/.test(u)) {
    return { unitId: 'cocuk-cerrahisi', unitName: 'ÇOCUK CERRAHİSİ', category: 'ameliyathane' };
  }
  if (/DO[ĞG]UMHANE/.test(u)) {
    return { unitId: 'dogumhane', unitName: 'DOĞUMHANE (C/S)', category: 'ameliyathane' };
  }
  if (/KADIN DO[ĞG]UM/.test(u)) {
    return { unitId: 'kadin-dogum', unitName: 'KADIN DOĞUM', category: 'ameliyathane' };
  }
  if (/G[ÖO][ĞG][ÜU]S|MR.*G[ÖO][ĞG][ÜU]S|MR\\Ç/.test(u)) {
    return { unitId: 'gogus-cerrahisi', unitName: 'GÖĞÜS CERRAHİSİ / MR-GÖĞÜS', category: 'ameliyathane' };
  }
  if (/N[ÖO]BET ERTES[İI]/.test(u)) {
    return { unitId: 'nobet-ertesi', unitName: 'NÖBET ERTESİ', category: 'diger' };
  }
  if (/^İZ[İI]N|^IZIN/.test(u)) {
    return { unitId: 'izin', unitName: 'İZİNLİ HEKİMLER', category: 'diger' };
  }
  if (/ROTASYON/.test(u)) {
    return { unitId: 'rotasyoner', unitName: 'ROTASYONER ASİSTANLAR', category: 'diger' };
  }

  return {
    unitId: u.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'unit',
    unitName: clean,
    category: 'ameliyathane'
  };
}

function parseExcelCellDate(rawVal: unknown, formattedVal: string): { dateStr: string; dateObj: Date } | null {
  // 1. Check formatted string (e.g. '09.11.2026', '09/11/26', '2026-11-09')
  const trimmed = formattedVal.trim();
  const dmY = trimmed.match(/(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})/);
  if (dmY) {
    const day = parseInt(dmY[1], 10);
    const month = parseInt(dmY[2], 10);
    let year = parseInt(dmY[3], 10);
    if (year < 100) year += 2000;
    if (day >= 1 && day <= 31 && month >= 1 && month <= 12 && year >= 2020 && year <= 2100) {
      return {
        dateStr: `${String(day).padStart(2, '0')}.${String(month).padStart(2, '0')}.${year}`,
        dateObj: new Date(year, month - 1, day, 12, 0, 0)
      };
    }
  }
  const isoYmd = trimmed.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (isoYmd) {
    const year = parseInt(isoYmd[1], 10);
    const month = parseInt(isoYmd[2], 10);
    const day = parseInt(isoYmd[3], 10);
    if (day >= 1 && day <= 31 && month >= 1 && month <= 12 && year >= 2020 && year <= 2100) {
      return {
        dateStr: `${String(day).padStart(2, '0')}.${String(month).padStart(2, '0')}.${year}`,
        dateObj: new Date(year, month - 1, day, 12, 0, 0)
      };
    }
  }

  // 2. Fallback: raw numeric Excel serial date (e.g. 46335 -> 2026-11-09)
  if (typeof rawVal === 'number' && rawVal > 40000 && rawVal < 70000) {
    const parsed = XLSX.SSF.parse_date_code(rawVal);
    if (parsed && parsed.y && parsed.m && parsed.d) {
      return {
        dateStr: `${String(parsed.d).padStart(2, '0')}.${String(parsed.m).padStart(2, '0')}.${parsed.y}`,
        dateObj: new Date(parsed.y, parsed.m - 1, parsed.d, 12, 0, 0)
      };
    }
  }

  return null;
}

/**
 * Parse Weekly Work Schedule from Excel (.xlsx, .xls)
 */
export async function parseWeeklyScheduleExcel(file: File): Promise<WeeklyWorkSchedule> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const buffer = e.target?.result as ArrayBuffer;
        if (!buffer) throw new Error('Dosya verisi okunamadı');

        const workbook = XLSX.read(buffer, { type: 'array' });
        if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
          throw new Error('Excel dosyasında çalışma sayfası bulunamadı');
        }

        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const rawGrid: any[][] = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '', raw: false });
        const rawNumericGrid: any[][] = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '', raw: true });

        if (!rawGrid || rawGrid.length === 0) {
          throw new Error('Seçilen sayfada veri satırları bulunamadı');
        }

        // 1. Detect Header Row:
        // Priority A: Row containing multiple date cells (e.g. 09.11.2026, 10.11.2026, ... or Excel date serials)
        // Priority B: Row containing Turkish day names (PAZARTESİ, SALI, ...)
        let headerRowIdx = -1;
        interface DayColumnRange {
          dayIndex: number;
          startCol: number;
          endCol: number;
          dateStr?: string;
          dateObj?: Date;
        }

        let dayRanges: DayColumnRange[] = [];
        const dayNames = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'];

        // Search for date headers in rows 0..15
        for (let r = 0; r < Math.min(rawGrid.length, 16); r++) {
          const row = rawGrid[r];
          const numRow = rawNumericGrid[r] || [];
          if (!row || row.length === 0) continue;

          const dateMatches: { col: number; dateStr: string; dateObj: Date }[] = [];
          for (let c = 0; c < row.length; c++) {
            const parsed = parseExcelCellDate(numRow[c], String(row[c] || ''));
            if (parsed) {
              dateMatches.push({
                col: c,
                dateStr: parsed.dateStr,
                dateObj: parsed.dateObj
              });
            }
          }

          if (dateMatches.length >= 3) {
            headerRowIdx = r;
            // Build ranges: Each day spans from its start col until the next date column
            for (let i = 0; i < Math.min(dateMatches.length, 5); i++) {
              const cur = dateMatches[i];
              const next = dateMatches[i + 1];
              const endCol = next ? (next.col - 1) : (cur.col + 2);
              dayRanges.push({
                dayIndex: i,
                startCol: cur.col,
                endCol,
                dateStr: cur.dateStr,
                dateObj: cur.dateObj
              });
            }
            break;
          }
        }

        // Priority B: Day name keywords if date cells were not found in row
        if (headerRowIdx === -1) {
          const dayKeywords = [
            ['PAZARTESİ', 'PAZARTESI', 'PZT', 'MON'],
            ['SALI', 'SAL', 'TUE'],
            ['ÇARŞAMBA', 'CARSAMBA', 'ÇAR', 'WED'],
            ['PERŞEMBE', 'PERSEMBE', 'PER', 'THU'],
            ['CUMA', 'CUM', 'FRI']
          ];

          for (let r = 0; r < Math.min(rawGrid.length, 16); r++) {
            const row = rawGrid[r];
            const matchedDayCols: { dayIdx: number; col: number }[] = [];
            for (let c = 0; c < row.length; c++) {
              const cellVal = toTrUpper(String(row[c] || '').trim());
              dayKeywords.forEach((keywords, dIdx) => {
                if (keywords.some(k => cellVal.includes(k))) {
                  matchedDayCols.push({ dayIdx: dIdx, col: c });
                }
              });
            }

            if (matchedDayCols.length >= 3) {
              headerRowIdx = r;
              matchedDayCols.sort((a, b) => a.col - b.col);
              for (let i = 0; i < matchedDayCols.length; i++) {
                const cur = matchedDayCols[i];
                const next = matchedDayCols[i + 1];
                const endCol = next ? (next.col - 1) : (cur.col + 2);
                dayRanges.push({
                  dayIndex: cur.dayIdx,
                  startCol: cur.col,
                  endCol
                });
              }
              break;
            }
          }
        }

        // Fallback if neither date nor day names detected: Monday=cols 1..3, Salı=cols 4..6, etc.
        if (headerRowIdx === -1 || dayRanges.length < 3) {
          headerRowIdx = 9; // Common row in hospital template
          dayRanges = [
            { dayIndex: 0, startCol: 1, endCol: 3 },
            { dayIndex: 1, startCol: 4, endCol: 6 },
            { dayIndex: 2, startCol: 7, endCol: 9 },
            { dayIndex: 3, startCol: 10, endCol: 12 },
            { dayIndex: 4, startCol: 13, endCol: 15 }
          ];
        }

        // 2. Generate Days and Week Info (do NOT silently default to an old hardcoded week!)
        let startDay: number | null = null;
        let month: number | null = null;
        let year: number = new Date().getFullYear();

        if (dayRanges[0]?.dateObj) {
          startDay = dayRanges[0].dateObj.getDate();
          month = dayRanges[0].dateObj.getMonth() + 1;
          year = dayRanges[0].dateObj.getFullYear();
        } else {
          // Detect from sheet context or filename
          const searchContext = toTrUpper(
            rawGrid.slice(0, 12).flat().map(v => String(v || '').trim()).join(' ') + ' ' + file.name
          );
          const TURKISH_MONTHS: Record<string, number> = {
            'OCAK': 1, 'ŞUBAT': 2, 'SUBAT': 2, 'MART': 3, 'NİSAN': 4, 'NISAN': 4,
            'MAYIS': 5, 'HAZİRAN': 6, 'HAZIRAN': 6, 'TEMMUZ': 7, 'AĞUSTOS': 8, 'AGUSTOS': 8,
            'EYLÜL': 9, 'EYLUL': 9, 'EKİM': 10, 'EKIM': 10, 'KASIM': 11, 'ARALIK': 12
          };

          const rangeMatch = searchContext.match(/(\d{1,2})\s*[-–—/]\s*(\d{1,2})\s+([A-ZÇĞİÖŞÜ]+)\s*(\d{4})?/);
          const crossMonthMatch = searchContext.match(/(\d{1,2})\s+([A-ZÇĞİÖŞÜ]+)\s*[-–—/]\s*(\d{1,2})\s+([A-ZÇĞİÖŞÜ]+)\s*(\d{4})?/);
          const dotRangeMatch = searchContext.match(/(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})/);

          if (crossMonthMatch && TURKISH_MONTHS[crossMonthMatch[2]]) {
            startDay = parseInt(crossMonthMatch[1], 10);
            month = TURKISH_MONTHS[crossMonthMatch[2]];
            if (crossMonthMatch[5]) year = parseInt(crossMonthMatch[5], 10);
          } else if (rangeMatch && TURKISH_MONTHS[rangeMatch[3]]) {
            startDay = parseInt(rangeMatch[1], 10);
            month = TURKISH_MONTHS[rangeMatch[3]];
            if (rangeMatch[4]) year = parseInt(rangeMatch[4], 10);
          } else if (dotRangeMatch) {
            startDay = parseInt(dotRangeMatch[1], 10);
            month = parseInt(dotRangeMatch[2], 10);
            let y = parseInt(dotRangeMatch[3], 10);
            if (y < 100) y += 2000;
            year = y;
          }
        }

        if (startDay === null || month === null) {
          throw new Error(
            'Excel dosyasında hafta tarihleri algılanamadı. Lütfen başlık satırında gün tarihlerinin (örn. 16.11.2026) veya dosya adında hafta aralığının (örn. 16-20 Kasim 2026.xlsx) bulunduğundan emin olun.'
          );
        }

        const days: WorkDayInfo[] = [];
        const mondayDate = new Date(year, month - 1, startDay, 12, 0, 0);

        for (let i = 0; i < 5; i++) {
          const curDate = dayRanges[i]?.dateObj || new Date(year, month - 1, startDay + i, 12, 0, 0);
          const cYear = curDate.getFullYear();
          const cMonth = curDate.getMonth() + 1;
          const cDay = curDate.getDate();
          const dateKey = `${cYear}-${String(cMonth).padStart(2, '0')}-${String(cDay).padStart(2, '0')}`;
          const dateFormatted = `${String(cDay).padStart(2, '0')}.${String(cMonth).padStart(2, '0')}.${cYear}`;

          const holidayNote = getTurkishFixedHolidayNote(cMonth, cDay);
          const isHoliday = Boolean(holidayNote);

          days.push({
            dateKey,
            dateFormatted,
            dayName: dayNames[i],
            isHoliday,
            ...(holidayNote ? { holidayNote } : {})
          });
        }

        const { weekKey } = getISOWeekInfo(mondayDate);
        const monthNames = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
        const firstDate = dayRanges[0]?.dateObj || mondayDate;
        const lastDate = dayRanges[4]?.dateObj || new Date(year, month - 1, startDay + 4, 12, 0, 0);
        const firstMonthName = monthNames[firstDate.getMonth()] || '';
        const lastMonthName = monthNames[lastDate.getMonth()] || '';
        const firstDayStr = String(firstDate.getDate()).padStart(2, '0');
        const lastDayStr = String(lastDate.getDate()).padStart(2, '0');

        const title =
          firstDate.getMonth() === lastDate.getMonth()
            ? `${firstDayStr} - ${lastDayStr} ${firstMonthName} ${lastDate.getFullYear()} Haftalık Mesai Programı`
            : firstDate.getFullYear() === lastDate.getFullYear()
              ? `${firstDayStr} ${firstMonthName} - ${lastDayStr} ${lastMonthName} ${lastDate.getFullYear()} Haftalık Mesai Programı`
              : `${firstDayStr} ${firstMonthName} ${firstDate.getFullYear()} - ${lastDayStr} ${lastMonthName} ${lastDate.getFullYear()} Haftalık Mesai Programı`;
        const dateRangeText = `${days[0].dateFormatted} - ${days[4].dateFormatted}`;

        // 3. Parse Salon / Unit Rows: Column A (row[0]) is strictly the Unit Name!
        const rows: UnitAssignmentRow[] = [];
        const unmappedRows: { rowNumber: number; rawFirstCells: string[]; reason: string }[] = [];
        const detectedUnitsMeta: { unitName: string; category: string; doctorCount: number }[] = [];

        // Check if there's a side table in Column Q (index 16) for Nöbet Ertesi
        let nobetErtesiFromSideTable: string[] = [];

        for (let r = headerRowIdx + 1; r < rawGrid.length; r++) {
          const row = rawGrid[r];
          if (!row || row.length === 0) continue;

          // Check if Col Q (index 16) has "NÖBET ERTESİ"
          const sideHeader = toTrUpper(String(row[16] || '').trim());
          if (sideHeader.includes('NÖBET ERTESİ') || sideHeader.includes('NOBET ERTESI')) {
            const sideDocs: string[] = [];
            for (let sc = 17; sc < Math.min(row.length, 22); sc++) {
              const val = String(row[sc] || '').trim();
              if (val && !/^\d+$/.test(val)) {
                const cleaned = sanitizeDoctorName(val);
                if (cleaned && !sideDocs.includes(cleaned)) sideDocs.push(cleaned);
              }
            }
            if (sideDocs.length > 0) {
              nobetErtesiFromSideTable = sideDocs;
            }
          }

          // Column A is strictly the unit name
          let rawUnit = String(row[0] || '').trim();
          if (!rawUnit) {
            continue;
          }

          const upperUnit = toTrUpper(rawUnit);

          // Skip date headers, signature or total rows
          if (/^\d{1,2}[./-]\d{1,2}|İMZA|IMZA|HAZIRLAYAN|BAŞHEKİM|BASHEKIM|TOPLAM|ONAY|TARİH|TARIH|GÜNLÜK|HAFTALIK|PROGRAM/.test(upperUnit)) {
            unmappedRows.push({
              rowNumber: r + 1,
              rawFirstCells: [rawUnit],
              reason: 'İmza / onay / tarih satırı olarak atlandı.'
            });
            continue;
          }

          // Normalize salon name according to hospital standard template
          const normalized = normalizeHospitalSalon(rawUnit);

          // Extract doctors across each day's column range (e.g. Pazartesi = cols B, C, D)
          const assignments: Record<string, string[]> = {};
          let totalDocCount = 0;

          for (let dIdx = 0; dIdx < 5; dIdx++) {
            const dateKey = days[dIdx].dateKey;
            const range = dayRanges[dIdx] || { startCol: dIdx * 3 + 1, endCol: dIdx * 3 + 3 };
            const dayDocs: string[] = [];

            for (let c = range.startCol; c <= range.endCol; c++) {
              const cellVal = String(row[c] || '').trim();
              const upperCell = toTrUpper(cellVal);
              if (cellVal && cellVal !== '-' && cellVal !== '/' && upperCell !== 'BOŞ' && upperCell !== 'BOS') {
                const parts = cellVal.split(/[,/;|\n\r]+/).map(p => p.trim()).filter(Boolean);
                parts.forEach(p => {
                  const cleaned = sanitizeDoctorName(p);
                  if (cleaned && !dayDocs.includes(cleaned)) {
                    dayDocs.push(cleaned);
                  }
                });
              }
            }

            // ROTASYONER: Gün hücresi boşsa Pazartesi listesini göster
            if (normalized.unitId === 'rotasyoner' && dIdx > 0 && dayDocs.length === 0 && assignments[days[0].dateKey]?.length) {
              assignments[dateKey] = [...assignments[days[0].dateKey]];
              totalDocCount += assignments[dateKey].length;
              continue;
            }

            assignments[dateKey] = dayDocs;
            totalDocCount += dayDocs.length;
          }

          // Deduplicate / merge rows by unitId (e.g. GÖĞÜS CERRAHİSİ and MR-GÖĞÜS must strictly be one single row)
          const existingRow = rows.find(r => r.unitId === normalized.unitId);
          if (existingRow) {
            days.forEach(d => {
              const prevDocs = existingRow.assignments[d.dateKey] || [];
              const newDocs = assignments[d.dateKey] || [];
              newDocs.forEach(doc => {
                if (!prevDocs.includes(doc)) prevDocs.push(doc);
              });
              existingRow.assignments[d.dateKey] = prevDocs;
            });
          } else {
            rows.push({
              unitId: normalized.unitId,
              unitName: normalized.unitName,
              category: normalized.category,
              ...(normalized.isPostOp ? { isPostOp: normalized.isPostOp } : {}),
              assignments
            });

            detectedUnitsMeta.push({
              unitName: normalized.unitName,
              category: normalized.category,
              doctorCount: totalDocCount
            });
          }
        }

        // If Nöbet Ertesi wasn't in Column A but was found in Column Q side table, add it
        const hasNobetErtesi = rows.some(r => r.unitId === 'nobet-ertesi');
        if (!hasNobetErtesi && nobetErtesiFromSideTable.length > 0) {
          const fridayDateKey = days[4].dateKey;
          const nobetAssignments: Record<string, string[]> = {
            [days[0].dateKey]: [],
            [days[1].dateKey]: [],
            [days[2].dateKey]: [],
            [days[3].dateKey]: [],
            [fridayDateKey]: nobetErtesiFromSideTable
          };
          rows.push({
            unitId: 'nobet-ertesi',
            unitName: 'NÖBET ERTESİ',
            category: 'diger',
            assignments: nobetAssignments
          });
          detectedUnitsMeta.push({
            unitName: 'NÖBET ERTESİ',
            category: 'diger',
            doctorCount: nobetErtesiFromSideTable.length
          });
        }

        if (rows.length === 0) {
          throw new Error('Excel dosyasında ameliyathane veya birim satırları tespit edilemedi.');
        }

        // Diagnostic information (use XLSX.utils.encode_col so > Z columns like AA, AB work cleanly)
        const dayColumnsDiag = [0, 1, 2, 3, 4].map(idx => {
          const r = dayRanges[idx] || { startCol: idx + 1, endCol: idx + 1 };
          const startLetter = XLSX.utils.encode_col(r.startCol);
          const endLetter = XLSX.utils.encode_col(r.endCol);
          const colLetter = startLetter === endLetter ? startLetter : `${startLetter}..${endLetter}`;
          return {
            dayName: dayNames[idx],
            colIndex: r.startCol,
            colLetter
          };
        });

        const diagnostics = {
          headerRowIndex: headerRowIdx + 1,
          dayColumns: dayColumnsDiag,
          detectedUnitCount: rows.length,
          unmappedRows,
          detectedUnits: detectedUnitsMeta
        };

        const schedule: WeeklyWorkSchedule = {
          weekKey,
          title,
          dateRangeText,
          days,
          rows,
          diagnostics,
          updatedAt: new Date().toISOString()
        };

        resolve(schedule);
      } catch (err: any) {
        reject(new Error(`Excel dosyası işlenirken hata: ${err?.message || err}`));
      }
    };
    reader.onerror = () => reject(new Error('Dosya okunamadı.'));
    reader.readAsArrayBuffer(file);
  });
}

/**
 * Parse Weekly Work Schedule from PDF (.pdf) via backend /api/parse-schedule-pdf
 */
export async function parseWeeklySchedulePDF(file: File): Promise<WeeklyWorkSchedule> {
  const base64 = await fileToBase64(file);
  const res = await fetch('/api/parse-schedule-pdf', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      pdfBase64: base64,
      fileName: file.name
    })
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData?.error || 'PDF dosyası sunucu tarafından analiz edilemedi');
  }

  const data = await res.json();
  if (!data || !data.schedule) {
    throw new Error('PDF dosyasından geçerli bir haftalık mesai programı çıkarılamadı');
  }

  return data.schedule as WeeklyWorkSchedule;
}

/**
 * Universal Weekly Schedule parser supporting both Excel (.xlsx, .xls) and PDF (.pdf)
 */
export async function parseWeeklyScheduleFile(file: File): Promise<WeeklyWorkSchedule> {
  const ext = file.name.toLowerCase();
  if (ext.endsWith('.xlsx') || ext.endsWith('.xls')) {
    return parseWeeklyScheduleExcel(file);
  } else if (ext.endsWith('.pdf')) {
    return parseWeeklySchedulePDF(file);
  } else {
    throw new Error('Desteklenmeyen dosya formatı. Lütfen .xlsx, .xls veya .pdf dosyası seçiniz.');
  }
}
