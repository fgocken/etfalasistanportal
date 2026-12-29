import React, { useState, useEffect } from 'react';
import { 
  Pill, 
  FlaskConical, 
  Activity, 
  Syringe, 
  Brain, 
  Droplet, 
  Droplets,
  Zap, 
  Layers, 
  BookOpen,
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  Wind,
  Flame,
  HeartPulse
} from 'lucide-react';
import { buildHashHref, parseHashRoute, updateHashRoute } from '../../utils/deepLink';
import { MagnesiumCalculator } from './MagnesiumCalculator';
import { HypomagnesemiaInfographic } from './HypomagnesemiaInfographic';
import { PotassiumDisordersInfographic } from '../infographics/PotassiumDisordersInfographic';
import { SodiumDisordersInfographic } from '../infographics/SodiumDisordersInfographic';
import { DexmedetomidineProtocol } from './DexmedetomidineProtocol';
import { RemifentanilProtocol } from './RemifentanilProtocol';
import { FentanylProtocol } from './FentanylProtocol';
import { PropofolProtocol } from './PropofolProtocol';
import { MidazolamProtocol } from './MidazolamProtocol';
import { LidocaineProtocol } from './LidocaineProtocol';
import { KetamineProtocol } from './KetamineProtocol';
import { NorepinephrineProtocol } from './NorepinephrineProtocol';
import { EpinephrineProtocol } from './EpinephrineProtocol';
import { SevofluraneProtocol } from './SevofluraneProtocol';
import { DesfluraneProtocol } from './DesfluraneProtocol';
import { AcetazolamideProtocol } from './AcetazolamideProtocol';
import { FurosemideProtocol } from './FurosemideProtocol';
import { AtropineProtocol } from './AtropineProtocol';
import { EphedrineProtocol } from './EphedrineProtocol';
import { NaloxoneProtocol } from './NaloxoneProtocol';
import { FlumazenilProtocol } from './FlumazenilProtocol';
import { DopamineProtocol } from './DopamineProtocol';
import { DobutamineProtocol } from './DobutamineProtocol';
import { MilrinoneProtocol } from './MilrinoneProtocol';
import { LevosimendanProtocol } from './LevosimendanProtocol';
import { VasopressinProtocol } from './VasopressinProtocol';
import { SugammadexProtocol } from './SugammadexProtocol';
import { DantroleneProtocol } from './DantroleneProtocol';
import { IntralipidProtocol } from './IntralipidProtocol';
import { RocuroniumProtocol } from './RocuroniumProtocol';
import { HydrocortisoneProtocol } from './HydrocortisoneProtocol';
import { DexamethasoneProtocol } from './DexamethasoneProtocol';
import { MethylprednisoloneProtocol } from './MethylprednisoloneProtocol';
import { ThiopentalProtocol } from './ThiopentalProtocol';
import { TranexamicAcidProtocol } from './TranexamicAcidProtocol';
import { EsmololProtocol } from './EsmololProtocol';
import { AdenosineProtocol } from './AdenosineProtocol';
import { AmiodaroneProtocol } from './AmiodaroneProtocol';
import { MetoprololProtocol } from './MetoprololProtocol';
import { DiltiazemProtocol } from './DiltiazemProtocol';
import { DigoxinProtocol } from './DigoxinProtocol';
import { NicardipineProtocol } from './NicardipineProtocol';
import { GlycerylTrinitrateProtocol } from './GlycerylTrinitrateProtocol';
import { SodiumNitroprussideProtocol } from './SodiumNitroprussideProtocol';
import { PheniramineProtocol } from './PheniramineProtocol';
import { PantoprazoleProtocol } from './PantoprazoleProtocol';
import { SodiumBicarbonateProtocol } from './SodiumBicarbonateProtocol';
import { ParacetamolProtocol } from './ParacetamolProtocol';
import { IbuprofenProtocol } from './IbuprofenProtocol';
import { MetamizoleProtocol } from './MetamizoleProtocol';
import { TenoxicamProtocol } from './TenoxicamProtocol';
import { AcetylsalicylicAcidProtocol } from './AcetylsalicylicAcidProtocol';
import { ClopidogrelProtocol } from './ClopidogrelProtocol';
import { PrasugrelProtocol } from './PrasugrelProtocol';
import { TicagrelorProtocol } from './TicagrelorProtocol';
import { UnfractionatedHeparinProtocol } from './UnfractionatedHeparinProtocol';
import { EnoxaparinProtocol } from './EnoxaparinProtocol';
import { FondaparinuxProtocol } from './FondaparinuxProtocol';
import { WarfarinProtocol } from './WarfarinProtocol';
import { ApixabanProtocol } from './ApixabanProtocol';
import { RivaroxabanProtocol } from './RivaroxabanProtocol';
import { AntimicrobialMonographView } from './AntimicrobialMonographView';
import { ALL_ANTIMICROBIALS, ANTIMICROBIAL_ALIAS_MAP, ANTIMICROBIAL_MAP } from '../../data/antimicrobials';

interface Props {
  isDark: boolean;
  initialProtocolId?: string | null;
}

type TreatmentCategory = 'medications' | 'general_anesthetics' | 'analgesics' | 'antipyretics' | 'antithrombotics' | 'antiarrhythmics' | 'antihypertensives' | 'antibiotics' | 'sedation' | 'antidotes' | 'diuretics' | 'electrolyte' | 'vasoactive' | 'hemostasis';
type MagnesiumViewMode = 'all' | 'calc' | 'infographic';

interface ProtocolCardItem {
  id: string;
  category: TreatmentCategory;
  categories?: TreatmentCategory[];
  categoryLabel: string;
  badge: string;
  title: string;
  shortDesc: string;
  status: 'active' | 'upcoming';
  hasStandaloneHeader?: boolean;
  accentColor: 'teal' | 'cyan' | 'purple' | 'rose';
  highlightsHeader: string;
  highlights: { 
    label: string; 
    value: string; 
    subtext?: string;
    tooltip?: string;
    colorClass: string; 
    bgClass: string; 
    borderClass: string;
  }[];
}

const PROTOCOL_CARDS: ProtocolCardItem[] = [
  {
    id: 'magnesium',
    category: 'electrolyte',
    categories: ['electrolyte'],
    categoryLabel: 'Elektrolit Replasmanı',
    badge: 'Mathews et al. 2022',
    title: 'Magnezyum Sülfat (MgSO₄) Replasmanı ve Hipomagnezemi',
    shortDesc: 'Yoğun bakım prospektif verilerine göre eGFR kademeli hedef serum dozu, Türkiye standart 10 mL %15 ampul hesabı, damar yolu flebit güvenliği ve EKG/semptom kartları.',
    status: 'active',
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      { 
        label: 'Ampul İçeriği', 
        value: '10 mL %15 (1.5 g)', 
        subtext: '~12.2 mEq Mg²⁺ / ampul',
        colorClass: 'text-emerald-700 dark:text-emerald-300', 
        bgClass: 'bg-emerald-500/10', 
        borderClass: 'border-emerald-500/30' 
      },
      { 
        label: 'Klinik Hedef Düzey', 
        value: '2.0 – 2.5 mg/dL', 
        subtext: 'Aritmi & YB hedef aralığı',
        colorClass: 'text-teal-700 dark:text-teal-300', 
        bgClass: 'bg-teal-500/10', 
        borderClass: 'border-teal-500/30' 
      },
      { 
        label: 'Maks İnfüzyon Hızı', 
        value: '≤ 1.0 g / saat', 
        subtext: 'Rutin replasman (≥1.5 sa/amp)',
        colorClass: 'text-amber-700 dark:text-amber-300', 
        bgClass: 'bg-amber-500/10', 
        borderClass: 'border-amber-500/30' 
      },
      { 
        label: 'Periferik Sınır', 
        value: '≤ %2.0 Derişim', 
        subtext: '100 mL torbaya maks 1 ampul',
        colorClass: 'text-cyan-700 dark:text-cyan-300', 
        bgClass: 'bg-cyan-500/10', 
        borderClass: 'border-cyan-500/30' 
      }
    ]
  },
  {
    id: 'potassium',
    category: 'electrolyte',
    categories: ['electrolyte'],
    categoryLabel: 'Elektrolit Replasmanı',
    badge: 'Melez Stüdyo · KCl & HiperK',
    title: 'Potasyum Bozukluklarına Yaklaşım & KCl / Kaliphos Stüdyosu',
    shortDesc: '%7,5 KCl ve Kaliphos® ampul/derişim hesaplayıcısı, canlı SVG EKG & Nernst (IV Ca²⁺) simülatörü, 6+6 adımlı hipokalemi/hiperkalemi karar ağacı, 8+8 etiyoloji, acil hiperkalemi + TR dekstroz, pH–K⁺ şift, idrar K/Cr ve 6 klinik vaka tek stüdyoda.',
    status: 'active',
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      { 
        label: 'Standart Ampuller', 
        value: 'KCl: 10 mEq · K-Fos: 30 mEq', 
        subtext: '10 mL ampul K⁺ içerikleri',
        colorClass: 'text-teal-700 dark:text-teal-300', 
        bgClass: 'bg-teal-500/10', 
        borderClass: 'border-teal-500/30' 
      },
      { 
        label: 'Acil Hiperkalemi', 
        value: 'Ca²⁺ → İnsülin + Salb', 
        subtext: '1–3 dk membran · 5–10 Ü KBY',
        colorClass: 'text-rose-700 dark:text-rose-300', 
        bgClass: 'bg-rose-500/10', 
        borderClass: 'border-rose-500/30' 
      },
      { 
        label: 'Periferik Damar Yolu', 
        value: '≤ 40 mEq/L · ≤ 10 mEq/sa', 
        subtext: 'Flebit & venöz ağrı tavanı',
        colorClass: 'text-amber-700 dark:text-amber-300', 
        bgClass: 'bg-amber-500/10', 
        borderClass: 'border-amber-500/30' 
      },
      { 
        label: 'SVK / Santral Güvenlik', 
        value: 'Maks ≤ 20 mEq/saat', 
        subtext: 'Monitörizasyon & infüzyon pompası',
        colorClass: 'text-indigo-700 dark:text-indigo-300', 
        bgClass: 'bg-indigo-500/10', 
        borderClass: 'border-indigo-500/30' 
      }
    ]
  },
  {
    id: 'sodium',
    category: 'electrolyte',
    categories: ['electrolyte'],
    categoryLabel: 'Elektrolit Replasmanı',
    badge: 'Adrogué-Madias & MDCalc',
    title: 'Sodyum Bozukluklarına Yaklaşım & Adrogué-Madias Stüdyosu',
    shortDesc: 'Adrogué-Madias kütle dengesi hesaplayıcısı, canlı SVG beyin hücresi & ODS simülatörü, 6+6 adımlı karar ağacı, 8+8 etiyoloji, Furst/EWC, Osmolar Açık, acil %3 NaCl bolus/hazırlama, dDAVP protokolleri ve 6 klinik vaka tek stüdyoda.',
    status: 'active',
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      { 
        label: 'Hiponatremi 24 Sa Sınırı', 
        value: 'Maks 6–8 mEq/L / 24 sa', 
        subtext: 'ODS koruma (yüksek riskte 4-6)',
        colorClass: 'text-teal-700 dark:text-teal-300', 
        bgClass: 'bg-teal-500/10', 
        borderClass: 'border-teal-500/30' 
      },
      { 
        label: 'Hipernatremi Düşüş Hızı', 
        value: 'Maks 10–12 mEq/L / 24 sa', 
        subtext: 'Serebral ödem koruma (≤0.5/sa)',
        colorClass: 'text-amber-700 dark:text-amber-300', 
        bgClass: 'bg-amber-500/10', 
        borderClass: 'border-amber-500/30' 
      },
      { 
        label: 'Akut Şiddetli Semptom', 
        value: '100–150 mL %3 NaCl', 
        subtext: '10–20 dk IV bolus (nöbet/koma)',
        colorClass: 'text-rose-700 dark:text-rose-300', 
        bgClass: 'bg-rose-500/10', 
        borderClass: 'border-rose-500/30' 
      },
      { 
        label: 'Referans Sıvı Katyonları', 
        value: '%3: 513 mEq · D5W: 0 mEq', 
        subtext: 'Hipertonik SF vs Saf serbest su',
        colorClass: 'text-cyan-700 dark:text-cyan-300', 
        bgClass: 'bg-cyan-500/10', 
        borderClass: 'border-cyan-500/30' 
      }
    ]
  },
  {
    id: 'dexmedetomidine',
    category: 'medications',
    categories: ['medications', 'sedation', 'analgesics'],
    categoryLabel: 'Sedoanaljezi',
    badge: 'Precedex · Alfa-2 Agonist',
    title: 'Deksmedetomidin',
    shortDesc: 'Uyanabilir kooperatif sedasyon (RASS -1/-2), mekanik ventilasyon, deliryum kontrolü ve weaning için altın standart ilaç monografisi ve infüzyon pompası hesaplayıcısı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      { 
        label: 'YBÜ İdame Doz Aralığı', 
        value: '0.2 – 1.4 mcg/kg/sa', 
        subtext: 'RASS -1 / -2 kooperatif sedasyon',
        colorClass: 'text-teal-700 dark:text-teal-300', 
        bgClass: 'bg-teal-500/10', 
        borderClass: 'border-teal-500/30' 
      },
      { 
        label: 'Standart Çözelti', 
        value: '4 mcg/mL (200 mcg / 50 mL)', 
        subtext: 'Hazır flakon veya SF/D5W seyreltme',
        colorClass: 'text-cyan-700 dark:text-cyan-300', 
        bgClass: 'bg-cyan-500/10', 
        borderClass: 'border-cyan-500/30' 
      },
      { 
        label: 'Solunum Güvenliği', 
        value: 'Solunum Depresyonu Yok', 
        subtext: 'Spontan solunumu & weaningi korur',
        colorClass: 'text-emerald-700 dark:text-emerald-300', 
        bgClass: 'bg-emerald-500/10', 
        borderClass: 'border-emerald-500/30' 
      },
      { 
        label: 'Kardiyovasküler Limit', 
        value: 'Bradikardi & Hipotansiyon', 
        subtext: 'KTA < 50 veya MAP < 60 mmHg izlemi',
        colorClass: 'text-amber-700 dark:text-amber-300', 
        bgClass: 'bg-amber-500/10', 
        borderClass: 'border-amber-500/30' 
      }
    ]
  },
  {
    id: 'remifentanil',
    category: 'medications',
    categories: ['medications', 'sedation', 'analgesics'],
    categoryLabel: 'Sedoanaljezi',
    badge: 'Ultiva · Ultra-Kısa Opioid',
    title: 'Remifentanil',
    shortDesc: 'Organ-bağımsız esteraz metabolizması, 3-4 dk sabit bağlam duyarlı yarı ömür, anestezi ve YBÜ analgosedasyonu için altın standart ilaç monografisi ve infüzyon pompası hesaplayıcısı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      { 
        label: 'İdame Doz Aralığı', 
        value: '0.05 – 0.5 mcg/kg/dk', 
        subtext: 'Cerrahi idame & analgosedasyon',
        colorClass: 'text-rose-700 dark:text-rose-300', 
        bgClass: 'bg-rose-500/10', 
        borderClass: 'border-rose-500/30' 
      },
      { 
        label: 'Standart Çözelti', 
        value: '20 – 40 mcg/mL', 
        subtext: '1–2 mg / 50 mL SF veya D5W',
        colorClass: 'text-teal-700 dark:text-teal-300', 
        bgClass: 'bg-teal-500/10', 
        borderClass: 'border-teal-500/30' 
      },
      { 
        label: 'Eliminasyon Yolağı', 
        value: 'Doku & Plazma Esterazları', 
        subtext: 'Karaciğer/böbrek yetmezliğinden bağımsız',
        colorClass: 'text-indigo-700 dark:text-indigo-300', 
        bgClass: 'bg-indigo-500/10', 
        borderClass: 'border-indigo-500/30' 
      },
      { 
        label: 'Bağlam Duyarlı t½', 
        value: '3 – 4 Dakika (Sabit)', 
        subtext: 'Akümülasyon yapmaz, anında uyanma',
        colorClass: 'text-amber-700 dark:text-amber-300', 
        bgClass: 'bg-amber-500/10', 
        borderClass: 'border-amber-500/30' 
      }
    ]
  },
  {
    id: 'fentanyl',
    category: 'medications',
    categories: ['medications', 'sedation', 'analgesics'],
    categoryLabel: 'Sedoanaljezi',
    badge: 'TALINAT · FENTAVER · DUROGESIC',
    title: 'Fentanil',
    shortDesc: 'Yüksek potensli lipofilik μ-agonist, CYP3A4 metabolizması, kümülasyon sayacı, cerrahi ve YBÜ analgosedasyonu için altın standart ilaç monografisi ve infüzyon pompası hesaplayıcısı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'purple',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      { 
        label: 'YBÜ İdame Dozu', 
        value: '0.7 – 2.0 mcg/kg/saat', 
        subtext: '25 – 150 mcg/saat (CPOT/BPS hedefli)',
        colorClass: 'text-purple-700 dark:text-purple-300', 
        bgClass: 'bg-purple-500/10', 
        borderClass: 'border-purple-500/30' 
      },
      { 
        label: 'Standart Çözelti', 
        value: '10 – 20 mcg/mL', 
        subtext: '500–1000 mcg / 50 mL SF veya D5W',
        colorClass: 'text-teal-700 dark:text-teal-300', 
        bgClass: 'bg-teal-500/10', 
        borderClass: 'border-teal-500/30' 
      },
      { 
        label: 'Eliminasyon Yolağı', 
        value: 'Hepatik CYP3A4 (İnaktif)', 
        subtext: 'Norfentanil oluşur; böbreğe güvenli',
        colorClass: 'text-indigo-700 dark:text-indigo-300', 
        bgClass: 'bg-indigo-500/10', 
        borderClass: 'border-indigo-500/30' 
      },
      { 
        label: 'Bağlam Duyarlı t½', 
        value: '30 dk ➔ 300 dk!', 
        subtext: 'Uzayan infüzyonda yağda kümülasyon',
        colorClass: 'text-amber-700 dark:text-amber-300', 
        bgClass: 'bg-amber-500/10', 
        borderClass: 'border-amber-500/30' 
      }
    ]
  },
  {
    id: 'propofol',
    category: 'medications',
    categories: ['medications', 'general_anesthetics', 'sedation'],
    categoryLabel: 'Genel Anestezik / Sedoanaljezi',
    badge: 'Diprivan · GABA-A Hipnotik',
    title: 'Propofol',
    shortDesc: 'Genel anestezi indüksiyonu ve idamesi (TIVA), YBÜ sedasyonu, PRIS risk monitörizasyonu ve 24 saatlik lipid kalori yönetimi için altın standart ilaç monografisi.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      { 
        label: 'YBÜ İdame Dozu', 
        value: '0.3 – 3.0 mg/kg/sa', 
        subtext: 'RASS -1 / -2; PRIS tavanı ≤ 4.0',
        tooltip: '0.3 – 3.0 mg/kg/saat = 5.0 – 50.0 mcg/kg/dk (PRIS tavanı: ≤ 66.7 mcg/kg/dk)',
        colorClass: 'text-teal-700 dark:text-teal-300', 
        bgClass: 'bg-teal-500/10', 
        borderClass: 'border-teal-500/30' 
      },
      { 
        label: 'Formülasyonlar', 
        value: '%1 (10 mg/mL) & %2', 
        subtext: '1.1 kcal / mL lipid enerji yükü',
        colorClass: 'text-cyan-700 dark:text-cyan-300', 
        bgClass: 'bg-cyan-500/10', 
        borderClass: 'border-cyan-500/30' 
      },
      { 
        label: 'İndüksiyon Dozu', 
        value: '1.5 – 2.5 mg/kg IV', 
        subtext: 'Yaşlıda 0.8–1.5; Obezitede LBW!',
        colorClass: 'text-indigo-700 dark:text-indigo-300', 
        bgClass: 'bg-indigo-500/10', 
        borderClass: 'border-indigo-500/30' 
      },
      { 
        label: 'Kritik Güvenlik', 
        value: '12 Saatlik Flakon Kuralı', 
        subtext: 'Koruyucusuz lipid; asepsi şart',
        colorClass: 'text-rose-700 dark:text-rose-300', 
        bgClass: 'bg-rose-500/10', 
        borderClass: 'border-rose-500/30' 
      }
    ]
  },
  {
    id: 'midazolam',
    category: 'medications',
    categories: ['medications', 'sedation'],
    categoryLabel: 'Sedoanaljezi',
    badge: 'Dormicum · Benzodiazepin',
    title: 'Midazolam',
    shortDesc: 'Suda çözünür imidazobenzodiazepin; akut nöbet (IM/IN/IV), akut ciddi ajitasyon, sempatomimetik intoksikasyonlar, alkol yoksunluğu / DT, YBÜ sedasyon infüzyonu ve flumazenil antidot takibi için altın standart ilaç monografisi.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'purple',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      { 
        label: 'YBÜ İdame Dozu', 
        value: '0.02 – 0.10 mg/kg/sa', 
        subtext: 'RASS -1/-2; 1 – 7 mg/saat',
        tooltip: '0.02 – 0.10 mg/kg/saat = 1.4 – 7.0 mg/saat (70 kg için; Maks: ≤ 14 mg/saat)',
        colorClass: 'text-purple-700 dark:text-purple-300', 
        bgClass: 'bg-purple-500/10', 
        borderClass: 'border-purple-500/30' 
      },
      { 
        label: 'Akut Nöbet (IM/IN)', 
        value: '10 mg IM / 0.2 mg/kg IN', 
        subtext: 'Hastane öncesi acil 1. basamak',
        tooltip: 'Damar yolu yoksa 10 mg IM (erişkin) veya 0.2 mg/kg İntranazal MAD',
        colorClass: 'text-rose-700 dark:text-rose-300', 
        bgClass: 'bg-rose-500/10', 
        borderClass: 'border-rose-500/30' 
      },
      { 
        label: 'Spesifik Antidot', 
        value: 'Flumazenil (Anexate)', 
        subtext: '0.2 mg IV yavaş (Re-sedasyon uyarısı!)',
        tooltip: 'Flumazenil t½ (50 dk) < Midazolam t½ (2 saat); re-sedasyon riski!',
        colorClass: 'text-emerald-700 dark:text-emerald-300', 
        bgClass: 'bg-emerald-500/10', 
        borderClass: 'border-emerald-500/30' 
      },
      { 
        label: 'Eliminasyon & Kümülasyon', 
        value: 'CYP3A4 & Renal 1-OH', 
        subtext: 'Böbrek yetmezliğinde aktif metabolit birikir',
        tooltip: '1-OH-midazolam glukuronid böbrekle atılır; renal yetmezlikte sedasyon uzar',
        colorClass: 'text-amber-700 dark:text-amber-300', 
        bgClass: 'bg-amber-500/10', 
        borderClass: 'border-amber-500/30' 
      }
    ]
  },
  {
    id: 'lidocaine',
    category: 'medications',
    categories: ['medications', 'analgesics', 'antiarrhythmics'],
    categoryLabel: 'Lokal / Antiaritmik',
    badge: 'Aritmal · Jetokain · Sınıf Ib',
    title: 'Lidokain',
    shortDesc: 'Amid yapılı prototip lokal anestezik ve Sınıf Ib antiaritmik; lokal infiltrasyon, sinir blokları, RSI KİB premedikasyonu, perioperatif IV analjezi, ACLS VF/VT resüsitasyonu ve ASRA LAST İntralipid kurtarma için altın standart ilaç monografisi.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'cyan',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      { 
        label: 'Maks Doz (Saf)', 
        value: '4.5 mg/kg', 
        subtext: 'Maksimum tavan: 300 mg',
        tooltip: '70 kg için maksimum 300 mg (30 mL %1 veya 15 mL %2)',
        colorClass: 'text-blue-700 dark:text-blue-300', 
        bgClass: 'bg-blue-500/10', 
        borderClass: 'border-blue-500/30' 
      },
      { 
        label: 'Maks Doz (+Adrenalin)', 
        value: '7.0 mg/kg', 
        subtext: '1:200k Adrenalin; Maks: 500 mg',
        tooltip: 'Vazokonstriksiyon ile sistemik emilim yavaşlar; 70 kg için maksimum 500 mg (50 mL %1)',
        colorClass: 'text-emerald-700 dark:text-emerald-300', 
        bgClass: 'bg-emerald-500/10', 
        borderClass: 'border-emerald-500/30' 
      },
      { 
        label: 'ACLS Arrest (VF/pVT)', 
        value: '1.0 – 1.5 mg/kg', 
        subtext: 'Ek doz: 0.5–0.75; Maks: 3 mg/kg',
        tooltip: '3. şok sonrası refrakter VF/pVT için IV/IO bolus; Amiodaron alternatifi',
        colorClass: 'text-rose-700 dark:text-rose-300', 
        bgClass: 'bg-rose-500/10', 
        borderClass: 'border-rose-500/30' 
      },
      { 
        label: 'Spesifik Antidot (LAST)', 
        value: '%20 İntralipid', 
        subtext: '1.5 mL/kg bolus + 0.25 mL/kg/dk',
        tooltip: 'ASRA LAST Kurtarma Kılavuzu: 1 dakikada 1.5 mL/kg IV bolus + 15 mL/kg/saat infüzyon',
        colorClass: 'text-amber-700 dark:text-amber-300', 
        bgClass: 'bg-amber-500/10', 
        borderClass: 'border-amber-500/30' 
      }
    ]
  },
  {
    id: 'ketamine',
    category: 'medications',
    categories: ['medications', 'general_anesthetics', 'sedation', 'analgesics'],
    categoryLabel: 'Genel Anestezik / Sedoanaljezi',
    badge: 'Ketalar · NMDA Antagonisti',
    title: 'Ketamin',
    shortDesc: 'NMDA reseptör blokajı ile disosiyatif anestezi ve analjezi; RSI şok indüksiyonu, Ketofol protokolü, akut ağrı sub-dissosiyatif dozu, refrakter bronkospazm, deliryum yönetimi ve YBÜ infüzyonu için altın standart ilaç monografisi.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'purple',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      { 
        label: 'RSI İndüksiyon (Şok/Astım)', 
        value: '1.5 – 2.0 mg/kg IV', 
        subtext: 'Şokta 1.0–1.2 mg/kg; Solunum (+)',
        tooltip: 'Hemodinamik şok, travma ve ağır astım krizinde birinci tercih indüksiyon ajanı',
        colorClass: 'text-indigo-700 dark:text-indigo-300', 
        bgClass: 'bg-indigo-500/10', 
        borderClass: 'border-indigo-500/30' 
      },
      { 
        label: 'Sub-dissosiyatif Ağrı', 
        value: '0.15 – 0.30 mg/kg', 
        subtext: 'Opioid koruyucu; 15 dk infüzyon',
        tooltip: 'Kortikal dissosiasyon yaratmadan derin analjezi; disfori yapmaz',
        colorClass: 'text-emerald-700 dark:text-emerald-300', 
        bgClass: 'bg-emerald-500/10', 
        borderClass: 'border-emerald-500/30' 
      },
      { 
        label: 'Ketofol Kombinasyonu', 
        value: '1:1 veya 1:4 Oranı', 
        subtext: 'Propofol ile kombine; stabil',
        tooltip: 'Propofolün hipotansiyon ve apnesini, ketaminin deliryumunu dengeler',
        colorClass: 'text-purple-700 dark:text-purple-300', 
        bgClass: 'bg-purple-500/10', 
        borderClass: 'border-purple-500/30' 
      },
      { 
        label: 'Acil Sedasyon (IM)', 
        value: '4.0 – 5.0 mg/kg IM', 
        subtext: 'Damar yolu yoksa 3-5 dk etki',
        tooltip: 'Excited delirium ve şiddetli ajitasyonda hızlı ve güvenli kimyasal kısıtlama',
        colorClass: 'text-rose-700 dark:text-rose-300', 
        bgClass: 'bg-rose-500/10', 
        borderClass: 'border-rose-500/30' 
      }
    ]
  },
  {
    id: 'norepinephrine',
    category: 'vasoactive',
    categories: ['vasoactive', 'medications'],
    categoryLabel: 'Vazopressör / Şok',
    badge: 'Levophed · 1. Tercih Vazopressör',
    title: 'Noradrenalin (Norepinefrin)',
    shortDesc: 'Septik şok (Surviving Sepsis 1A), vazodilatatuar şok, kardiyojenik şok, perioperatif vazopleji, Push-Dose bolus protokolü, Fentolamin ekstravazasyon antidot yönetimi için altın standart ilaç monografisi ve infüzyon pompası hesaplayıcısı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      { 
        label: 'Standart Ampul', 
        value: '4 mg / 4 mL (1 mg/mL)', 
        subtext: '4 mg BAZ = 8 mg Bitartrat (2:1)',
        tooltip: '1 ampul = 4 mg baz norepinefrin içerir (bitartrat tuzu formu)',
        colorClass: 'text-rose-700 dark:text-rose-300', 
        bgClass: 'bg-rose-500/10', 
        borderClass: 'border-rose-500/30' 
      },
      { 
        label: 'İdame Doz Aralığı', 
        value: '0.05 – 0.25 mcg/kg/dk', 
        subtext: '4 – 18 mcg/dk · MAP ≥ 65',
        tooltip: 'Hedef MAP ≥ 65 mmHg olacak şekilde her 2–5 dakikada titre edilir',
        colorClass: 'text-teal-700 dark:text-teal-300', 
        bgClass: 'bg-teal-500/10', 
        borderClass: 'border-teal-500/30' 
      },
      { 
        label: 'Standart Çözelti', 
        value: '80 mcg/mL (4 mg / 50 mL)', 
        subtext: '%5 Dextroz (tercih) veya SF',
        tooltip: '%5 Dextroz (D5W) katekolamin oksidasyonunu önler ve stabilite sağlar',
        colorClass: 'text-cyan-700 dark:text-cyan-300', 
        bgClass: 'bg-cyan-500/10', 
        borderClass: 'border-cyan-500/30' 
      },
      { 
        label: 'Vazopressin Eşiği', 
        value: '> 0.25 mcg/kg/dk', 
        subtext: '2. ajan: Vazopressin + Steroid',
        tooltip: 'Surviving Sepsis Kılavuzu: >0.25 mcg/kg/dk aşılınca Vazopressin 0.03 U/dk ve Hidrokortizon eklenmelidir',
        colorClass: 'text-amber-700 dark:text-amber-300', 
        bgClass: 'bg-amber-500/10', 
        borderClass: 'border-amber-500/30' 
      }
    ]
  },
  {
    id: 'epinephrine',
    category: 'vasoactive',
    categories: ['vasoactive', 'medications'],
    categoryLabel: 'İnopressör / Acil Resüsitasyon',
    badge: 'ACLS · Anafilaksi · İnotrop',
    title: 'Adrenalin (Epinefrin)',
    shortDesc: 'Kardiyak arrest (ACLS/PALS 1 mg), perioperatif anafilaksi (0.5 mg IM / 50–200 mcg IV), LAST modifiye düşük doz (≤1 mcg/kg), Push-Dose, nebülize stridor ve bifazik doz-reseptör infüzyon pompası hesaplayıcısı için altın standart ilaç monografisi.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      { 
        label: 'TR Ampul Formları', 
        value: '0.25 · 0.5 · 1 mg / mL', 
        subtext: '1:1.000 (1000 mcg/mL) etiketi kontrol et',
        tooltip: 'Türkiye klinik ampulleri farklı mg içerip hepsi 1 mL hacimdedir; IV uygulamadan önce 1:10.000 veya 10 mcg/mL olarak seyreltilmelidir',
        colorClass: 'text-rose-700 dark:text-rose-300', 
        bgClass: 'bg-rose-500/10', 
        borderClass: 'border-rose-500/30' 
      },
      { 
        label: 'İnfüzyon Aralığı', 
        value: '0.01 – 0.50 mcg/kg/dk', 
        subtext: 'β₂/β₁ inotrop (≤0.05) · α₁ (>0.15)',
        tooltip: 'Doz bağımlı bifazik yanıt: düşük dozda β₂/β₁ baskın, yüksek dozda α₁ vazokonstriksiyon',
        colorClass: 'text-amber-700 dark:text-amber-300', 
        bgClass: 'bg-amber-500/10', 
        borderClass: 'border-amber-500/30' 
      },
      { 
        label: 'Anafilaksi / ACLS', 
        value: '0.5 mg IM · 1 mg IV', 
        subtext: 'Ameliyathane IV titrasyon: 50–200 mcg',
        tooltip: 'NAP6 / WAO: Anafilakside M. vastus lateralis IM veya monitörize IV titrasyon; ACLS arrestte 3-5 dk 1 mg IV',
        colorClass: 'text-cyan-700 dark:text-cyan-300', 
        bgClass: 'bg-cyan-500/10', 
        borderClass: 'border-cyan-500/30' 
      },
      { 
        label: 'LAST Modifiye Doz', 
        value: '≤ 1 mcg/kg IV', 
        subtext: 'Standart 1 mg IV VERİLMEZ!',
        tooltip: 'ASRA 2020 LAST Kılavuzu: Yüksek doz adrenalin İntralipid etkisini bozar; 70 kg için maks 50–70 mcg',
        colorClass: 'text-emerald-700 dark:text-emerald-300', 
        bgClass: 'bg-emerald-500/10', 
        borderClass: 'border-emerald-500/30' 
      }
    ]
  },
  {
    id: 'sevoflurane',
    category: 'medications',
    categories: ['medications', 'general_anesthetics'],
    categoryLabel: 'Volatil Genel Anestezik',
    badge: 'Sevorane · Sarı Kod · MAC %2.05',
    title: 'Sevofluran (sevoFLURANE)',
    shortDesc: 'Hava yolunu irrite etmeyen, düşük kan/gaz çözünürlüklü (0.65) volatil anestezik; pediatrik/erişkin maske indüksiyonu, bronkodilatasyon, yaş-düzeltmeli MAC, Compound A güvenliği ve CO₂e tüketim hesabı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      { 
        label: 'MAC (40 Yaş · O₂)', 
        value: '%2.05 (%60 N₂O: ~%0.8)', 
        subtext: 'Pediatrik tepe (1–6 ay): %3.2',
        tooltip: 'Mapleson denklemiyle her dekatta ~%6 azalır',
        colorClass: 'text-amber-700 dark:text-amber-300', 
        bgClass: 'bg-amber-500/10', 
        borderClass: 'border-amber-500/30' 
      },
      { 
        label: 'Kan / Gaz Katsayısı', 
        value: '0.65 (Yağ/Gaz: 47–53)', 
        subtext: 'Hızlı maske indüksiyonu & uyanma',
        colorClass: 'text-teal-700 dark:text-teal-300', 
        bgClass: 'bg-teal-500/10', 
        borderClass: 'border-teal-500/30' 
      },
      { 
        label: 'Hava Yolu Profili', 
        value: 'İrritasyon Yok · Bronkodilatör', 
        subtext: 'Astım & pediatri maske 1. tercih',
        colorClass: 'text-emerald-700 dark:text-emerald-300', 
        bgClass: 'bg-emerald-500/10', 
        borderClass: 'border-emerald-500/30' 
      },
      { 
        label: 'Güvenlik & Absorban', 
        value: 'MH Tetikleyici · Compound A', 
        subtext: 'Asla IV verilmez; KOH-free absorban',
        colorClass: 'text-rose-700 dark:text-rose-300', 
        bgClass: 'bg-rose-500/10', 
        borderClass: 'border-rose-500/30' 
      }
    ]
  },
  {
    id: 'desflurane',
    category: 'medications',
    categories: ['medications', 'general_anesthetics'],
    categoryLabel: 'Volatil Genel Anestezik',
    badge: 'Suprane · Mavi Kod · MAC %6.0',
    title: 'Desfluran (desFLURANE)',
    shortDesc: 'En düşük kan/gaz çözünürlüklü (0.42–0.45) volatil; morbid obezite & uzun vakalarda en hızlı uyanma, 22.8°C kaynama (TEC-6 zorunlu), >%6 sempatik pik/laringospazm, kuru absorbanda CO zehirlenmesi ve GWP₁₀₀ 2540.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'cyan',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      { 
        label: 'MAC (40 Yaş · O₂)', 
        value: '%6.0 (%60 N₂O: ~%2.8)', 
        subtext: '6–12 ay pik: %9.9 · Yaşlıda ↓',
        tooltip: 'Düşük potensli; TEC-6 / D-Vapor 39°C ısıtmalı vaporizatör gerektirir',
        colorClass: 'text-cyan-700 dark:text-cyan-300', 
        bgClass: 'bg-cyan-500/10', 
        borderClass: 'border-cyan-500/30' 
      },
      { 
        label: 'Kan / Gaz · Yağ/Gaz', 
        value: '0.42–0.45 · 18.7', 
        subtext: 'Obezitede en hızlı derlenme',
        colorClass: 'text-emerald-700 dark:text-emerald-300', 
        bgClass: 'bg-emerald-500/10', 
        borderClass: 'border-emerald-500/30' 
      },
      { 
        label: 'Hava Yolu & Sempatik', 
        value: 'İndüksiyonda KONTRENDİKE', 
        subtext: '>%6 hızlı artışta taşikardi & spazm',
        colorClass: 'text-rose-700 dark:text-rose-300', 
        bgClass: 'bg-rose-500/10', 
        borderClass: 'border-rose-500/30' 
      },
      { 
        label: 'Metabolizma & CO Riski', 
        value: '%0.02 · En Yüksek CO / GWP', 
        subtext: 'Kuru absorbanda COHb! ≤1 L/dk FGF',
        colorClass: 'text-amber-700 dark:text-amber-300', 
        bgClass: 'bg-amber-500/10', 
        borderClass: 'border-amber-500/30' 
      }
    ]
  },
  {
    id: 'acetazolamide',
    category: 'medications',
    categories: ['medications', 'diuretics'],
    categoryLabel: 'Karbonik Anhidraz İnh. / Diüretik',
    badge: 'Diazomid · ADVOR · DIABOLO',
    title: 'Asetazolamid (acetaZOLAMIDE)',
    shortDesc: 'Proksimal tübülde karbonik anhidraz inhibisyonuyla bikarbonatüri; YBÜ dirençli metabolik alkalozu, ADVOR akut kalp yetmezliği dekonjesyonu, KİB / İİH / BOS kaçağı azaltımı ve akut glokom için altın standart ilaç monografisi ve renal güvenlik hesaplayıcısı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      { 
        label: 'YBÜ Metabolik Alkaloz', 
        value: '250 – 500 mg / gün', 
        subtext: 'PO/NG veya IV · 1–3 gün kısa kür',
        tooltip: 'Mazur RCT: Tek doz 500 mg IV, 4×250 mg IV kadar etkin HCO₃⁻ düşüşü sağlar',
        colorClass: 'text-teal-700 dark:text-teal-300', 
        bgClass: 'bg-teal-500/10', 
        borderClass: 'border-teal-500/30' 
      },
      { 
        label: 'ADVOR (Kalp Yetmezliği)', 
        value: '500 mg IV 1×1 (3 gün)', 
        subtext: 'Loop diüretiğe ek sequential blokaj',
        tooltip: 'NEJM 2022 ADVOR çalışması: 3 günde tam dekonjesyon oranını anlamlı artırır',
        colorClass: 'text-cyan-700 dark:text-cyan-300', 
        bgClass: 'bg-cyan-500/10', 
        borderClass: 'border-cyan-500/30' 
      },
      { 
        label: 'KİB / BOS & Glokom', 
        value: '250 – 500 mg × 2–4', 
        subtext: 'BOS & aköz hümör üretimini ↓%50',
        tooltip: 'NORDIC İİH protokolü, BOS rinoresi ve akut açı kapanması glokomu acil tedavisi',
        colorClass: 'text-indigo-700 dark:text-indigo-300', 
        bgClass: 'bg-indigo-500/10', 
        borderClass: 'border-indigo-500/30' 
      },
      { 
        label: 'Kritik Kontrendikasyon', 
        value: 'Siroz & CrCl < 10 mL/dk', 
        subtext: 'NH₃↑ (koma) · Salisilat zehir. YASAK',
        tooltip: '%100 renal atılım; sirozda hepatik ensefalopatiyi, salisilat toksisitesinde SSS geçişini artırır',
        colorClass: 'text-rose-700 dark:text-rose-300', 
        bgClass: 'bg-rose-500/10', 
        borderClass: 'border-rose-500/30' 
      }
    ]
  },
  {
    id: 'furosemide',
    category: 'medications',
    categories: ['medications', 'diuretics'],
    categoryLabel: 'Loop Diüretiği · NKCC2',
    badge: 'Lasix · DOSE · FST',
    title: 'Furosemid (furoSEMIDE)',
    shortDesc: 'Henle çıkan kalın kolda NKCC2 inhibisyonuyla hızlı natriürez ve venodilatasyon; akut pulmoner ödem (ESC/DOSE), TACO, hiperkalemi, sürekli IV infüzyon pompası, Furosemid Stres Testi (FST) ve ototoksisite (≤ 4 mg/dk) güvenlik hesaplayıcısı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'cyan',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Standart Ampul',
        value: '20 mg / 2 mL',
        subtext: 'Lasix / Desal · 10 mg/mL · 40 mg tb',
        tooltip: 'Standart IV ampul 20 mg/2 mL (10 mg/mL); yüksek doz infüzyon için 250 mg/25 mL flakon mevcuttur',
        colorClass: 'text-cyan-700 dark:text-cyan-300',
        bgClass: 'bg-cyan-500/10',
        borderClass: 'border-cyan-500/30'
      },
      {
        label: 'IV İnfüzyon (YBÜ)',
        value: '5 – 40 mg/saat',
        subtext: '20–40 mg IV bolus sonrası pompa',
        tooltip: 'DOSE çalışması: Sürekli infüzyon öncesi 20–40 mg IV yükleme bolusu gerekir; ışık koruması önerilir',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'FST Test Dozu',
        value: '1,0 – 1,5 mg/kg IV',
        subtext: '2 sa idrar < 200 mL → Evre 3 AKI',
        tooltip: 'Chawla 2013: Loop-naif 1,0 mg/kg, son 7 günde loop alan 1,5 mg/kg IV; 2 saatlik idrar < 200 mL yüksek risk',
        colorClass: 'text-indigo-700 dark:text-indigo-300',
        bgClass: 'bg-indigo-500/10',
        borderClass: 'border-indigo-500/30'
      },
      {
        label: 'Ototoksisite Sınırı',
        value: '≤ 4 mg / dk',
        subtext: 'Yüksek doz (> 80 mg) yavaş IV',
        tooltip: '4 mg/dk üzerindeki hızlı yüksek doz IV uygulama (özellikle ABY ve aminoglikozid varlığında) ototoksisite yapar',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'atropine',
    category: 'medications',
    categories: ['medications', 'antiarrhythmics', 'antidotes'],
    categoryLabel: 'Antikolinerjik · M₁–M₅',
    badge: 'ACLS 1 mg · NMB · Antidot',
    title: 'Atropin Sülfat (ATROPINE)',
    shortDesc: 'Non-selektif muskarinik antagonist; AHA 2020 erişkin/pediatrik semptomatik bradikardi, intraoperatif vagal refleksler, Neostigmin NMB reversal, organofosfat doubling-dose atropinizasyon ve TR 0,25/0,5/1 mg ampul güvenlik hesaplayıcısı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Standart Ampuller',
        value: '0,25 · 0,5 · 1 mg/mL',
        subtext: 'Hepsi 1 mL — Etiketi teyit et!',
        tooltip: 'Türkiye’de 3 farklı konsantrasyonun tamamı 1 mL ampuldür; çekmeden önce mg/mL değerini yüksek sesle teyit edin',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'ACLS Bradikardi',
        value: '1,0 mg IV bolus',
        subtext: 'q3–5 dk · Maks 3,0 mg',
        tooltip: 'AHA 2020 ACLS güncellemesiyle erişkin semptomatik bradikardi başlangıç dozu 0,5 mg’dan 1,0 mg IV’ye yükseltilmiştir',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'NMB Reversal',
        value: '0,4 mg / 1 mg Neo',
        subtext: '0,015–0,02 mg/kg · Aynı enjektör',
        tooltip: 'ASA 2023: Neostigmin muskarinik etkilerini bloke eder; kantitatif TOF ≥ 0,90 doğrulanmadan ekstübasyon yapılmaz',
        colorClass: 'text-cyan-700 dark:text-cyan-300',
        bgClass: 'bg-cyan-500/10',
        borderClass: 'border-cyan-500/30'
      },
      {
        label: 'Paradoksal Eşik',
        value: '< 0,5 mg YASAK',
        subtext: 'Denerve kalp · Mobitz II/III dikkat',
        tooltip: 'Erişkinde < 0,5 mg yavaş uygulama paradoksal bradikardi yapabilir; kalp naklinde ve infranodal AV blokta etkisizdir',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'ephedrine',
    category: 'medications',
    categories: ['medications', 'vasoactive'],
    categoryLabel: 'Vazopresör · Karma α/β Agonist',
    badge: '5 mg/mL · Taşiflaksi · Obstetrik',
    title: 'Efedrin Hidroklorür (EPHEDRINE)',
    shortDesc: 'Karma direkt + indirekt (NE salıcı) sempatomimetik; genel/nöroaksiyel anestezi hipotansiyonu (5–10 mg IV), TR 50 mg/1 mL ampul sulandırma (5 mg/mL), kümülatif 50 mg taşiflaksi takibi, MAOI/Linezolid alarmı ve sezaryen karar destek hesaplayıcısı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'purple',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Ampul & Dilüsyon',
        value: '50 mg/mL → 5 mg/mL',
        subtext: '1 amp + 9 mL SF · SULANDIRMADAN VERME!',
        tooltip: 'Türkiye standart ampulü 50 mg/1 mL konsantredir; 9 mL %0,9 NaCl ile 10 mL’ye (5 mg/mL) sulandırılır',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Erişkin IV Bolus',
        value: '5 – 10 mg IV',
        subtext: '1–2 mL (5 mg/mL) · Süre 10–20 dk',
        tooltip: 'Düşük/normal KTA eşlik eden anestezi ilişkili hipotansiyonda 3–5 dk’da bir tekrarlanır',
        colorClass: 'text-purple-700 dark:text-purple-300',
        bgClass: 'bg-purple-500/10',
        borderClass: 'border-purple-500/30'
      },
      {
        label: 'Taşiflaksi Tavanı',
        value: 'Maks 50 mg IV',
        subtext: '> 30 mg sonrası direkt ajana geç',
        tooltip: 'Presinaptik NE depoları tükendiği için > 30–50 mg sonrası yanıt düşer → Noradrenalin / Fenilefrin’e geçin',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Obstetrik & MAOI',
        value: 'Fetal pH↓ · MAOI YASAK',
        subtext: 'Kinsella 2018 · Linezolid krizi!',
        tooltip: 'Sezaryende 1. tercih Fenilefrin/Noradrenalin’dir; MAOI veya Linezolid alan hastada ölümcül hipertansif kriz yapar',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      }
    ]
  },
  {
    id: 'naloxone',
    category: 'medications',
    categories: ['medications', 'sedation', 'antidotes'],
    categoryLabel: 'Opioid Antagonisti · Antidot',
    badge: 'PACU 40 mcg · 2/3 İnfüzyon',
    title: 'Nalokson Hidroklorür (NALOXONE)',
    shortDesc: 'Saf kompetitif μ-opioid antagonisti; postoperatif PACU solunum depresyonunda (OIRD) analjezi koruyucu 40 mcg mikro-titrasyon, Boyer 2/3 sürekli IV infüzyon pompası, renarkotizasyon takibi ve nöroaksiyel kaşıntı protokolü.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Ampul & PACU Sulandırma',
        value: '0,4 mg/mL → 40 mcg/mL',
        subtext: '1 amp + 9 mL SF · Tam ampul VERME!',
        tooltip: 'TR standart ampul 0,4 mg (400 mcg)/1 mL’dir; PACU’da 10 mL’ye sulandırıp 1 mL (40 mcg) dilimlerle titre edilir',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'PACU Titrasyonu (OIRD)',
        value: '40 mcg (1 mL) IV',
        subtext: 'q2–3 dk · Analjeziyi koru!',
        tooltip: 'Dahan 2010: Yalnızca yeterli spontan ventilasyonu (SS ≥ 10–12/dk) sağlamak amaçlanır; KAH/kronik opioidde 20 mcg başla',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      },
      {
        label: 'Renarkotizasyon & İnfüzyon',
        value: '30–60 dk · 2/3 Uyanma/sa',
        subtext: 'Son doz sonrası ≥ 2 sa izlem şart',
        tooltip: 'Boyer NEJM 2012: Etki süresi uzun etkili opioidlerden kısadır; sürekli infüzyon ilk uyanma dozunun 2/3’ü/saat',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Nöroaksiyel Kaşıntı',
        value: '0,25–2 mcg/kg/sa',
        subtext: 'Spinal/epidural morfin kaşıntısı',
        tooltip: 'Murphy 2011 / Kjellberg 2001: ≤ 2 mcg/kg/saat hızında analjeziyi bozmadan opioid kaşıntısı ve PONV’u giderir',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      }
    ]
  },
  {
    id: 'flumazenil',
    category: 'medications',
    categories: ['medications', 'sedation', 'antidotes'],
    categoryLabel: 'Benzodiazepin Antagonisti · Antidot',
    badge: '0,2 mg IV q60 sn · Maks 1 mg',
    title: 'Flumazenil (FLUMAZENIL · Anexate)',
    shortDesc: 'Spesifik kompetitif GABA_A benzodiazepin bağlanma bölgesi antagonisti; prosedürel sedasyon/genel anestezi BZD reversali (0,2 mg q60 sn, maks 1 mg), pediatrik 0,01 mg/kg protokolü, resedasyon takibi ve TSA/kronik BZD nöbet kontrendikasyonları.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'purple',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Ampul (Anexate)',
        value: '0,5 mg / 5 mL (0,1 mg/mL)',
        subtext: '1 mL = 0,1 mg · 2 mL = 0,2 mg',
        tooltip: 'Türkiye standart ampul 0,5 mg/5 mL (ve 1 mg/10 mL) = 0,1 mg/mL (100 mcg/mL); direkt sulandırmadan veya SF/%5 Dekstroz ile uygulanır',
        colorClass: 'text-purple-700 dark:text-purple-300',
        bgClass: 'bg-purple-500/10',
        borderClass: 'border-purple-500/30'
      },
      {
        label: 'Prosedürel / PACU Reversal',
        value: '0,2 mg (2 mL) IV / 15 sn',
        subtext: 'q60 sn · Maks 1 mg (5 doz)',
        tooltip: '45 sn bekle; hedef bilinç sağlanmazsa her 60 sn’de 0,1–0,2 mg tekrarla (prosedürel maks 1 mg, saf BZD intoksikasyonunda maks 3 mg)',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      },
      {
        label: 'Resedasyon & Yarı Ömür',
        value: 't½ 40–80 dk · 0,1–0,4 mg/sa',
        subtext: 'Son doz sonrası ≥ 2 sa izlem şart',
        tooltip: 'Whitwam 1995: Etki süresi (30–60 dk) midazolam/diazepam/lorazepamdan kısadır; tekrarlayan resedasyonda 0,1–0,4 mg/saat infüzyon',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Mutlak Kontrendikasyon',
        value: 'TSA & Kronik BZD Nöbeti!',
        subtext: 'Geniş QRS / epilepsi → VERME!',
        tooltip: 'Sivilotti 2016 / Penninga 2016: Trisiklik antidepresan (QRS > 100 ms), kronik BZD bağımlılığı ve bilinmeyen mikst intoksikasyonda refrakter status epileptikus ve ventriküler aritmi tetikler',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'dopamine',
    category: 'vasoactive',
    categories: ['vasoactive', 'medications'],
    categoryLabel: 'İnopressör / Kronotrop · Katekolamin',
    badge: 'Bradikardi 5–20 mcg/kg/dk · D1/β1/α1',
    title: 'Dopamin Hidroklorür (DOPamin · Dopmin)',
    shortDesc: 'Endojen noradrenalin prekürsörü ve doz-bağımlı D1/D2 → β1 → α1 agonisti; atropine yanıtsız semptomatik bradikardi (AHA 5–20 mcg/kg/dk), SOAP-II aritmi/kardiyojenik şok kanıtı, ANZICS "renal doz" çürütmesi ve Fentolamin ekstravazasyon protokolü.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'cyan',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Ampul & Standart Sulandırma',
        value: '200 mg / 5 mL (40 mg/mL)',
        subtext: '250 mL’de 800 veya 1600 mcg/mL',
        tooltip: '1 amp (200 mg) + 245 mL SF/%5 Dekstroz = 800 mcg/mL; 2 amp (400 mg) / 250 mL = 1600 mcg/mL; 50 mL enjektörde 1 amp = 4000 mcg/mL (SVK şart!)',
        colorClass: 'text-cyan-700 dark:text-cyan-300',
        bgClass: 'bg-cyan-500/10',
        borderClass: 'border-cyan-500/30'
      },
      {
        label: 'β1 İnotrop / Bradikardi',
        value: '5 – 10 mcg/kg/dk',
        subtext: 'ACLS Bradikardi: 5–20 mcg/kg/dk',
        tooltip: 'AHA/ACC/HRS: Atropine yanıtsız semptomatik bradikardi ve düşük CO’da β1 inotropik/kronotropik etki + presinaptik noradrenalin salınımı',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      },
      {
        label: 'α1 Vazopressör & SOAP-II',
        value: '10 – 20 mcg/kg/dk',
        subtext: '%24,1 Aritmi · Şokta 1. tercih DEĞİL!',
        tooltip: 'De Backer NEJM 2010 (SOAP-II): Noradrenaline göre 2 kat aritmi (%24,1 vs %12,4) ve kardiyojenik şokta artmış mortalite; >20 mcg/kg/dk çıkma!',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: '"Renal Doz" & LASA Uyarısı',
        value: '1–3 mcg/kg/dk ÖNERİLMEZ',
        subtext: 'DOPamin ≠ DOBUTamin · Bolus VERME!',
        tooltip: 'Bellomo Lancet 2000 (ANZICS): Düşük doz dopamin ABH veya RRT’yi önlemez (Sınıf III). DOBUTamin ile en sık karışan LASA inotroptur',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'dobutamine',
    category: 'vasoactive',
    categories: ['vasoactive', 'medications'],
    categoryLabel: 'İnodilatör (β₁ >> β₂) · Katekolamin',
    badge: 'Kardiyojenik & Septik Şok 2–20 mcg/kg/dk',
    title: 'Dobutamin Hidroklorür (DOBUTamin · Dobutasel)',
    shortDesc: 'Doğrudan β₁-adrenerjik ağırlıklı rasemik inodilatör; kardiyojenik şok (ESC 2021 / DOREMI), septik kardiyomiyopati (SSC 2021 Noradrenalin + Dobutamin), KPB sonrası düşük debi (LCOS), stres ekokardiyografi ve β₂ vazodilatasyon/LVOTO yönetimi.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Flakon & Standart Çözelti',
        value: '250 mg / 20 mL (12,5 mg/mL)',
        subtext: '250 mL’de 1000 veya 2000 mcg/mL',
        tooltip: '1 flakon (250 mg / 20 mL) + 230 mL SF/%5 Dekstroz = 1000 mcg/mL (1 mg/mL); 50 mL enjektörde 1 flakon + 30 mL = 5000 mcg/mL (5 mg/mL)',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'İnodilatör İdame Dozu',
        value: '2 – 20 mcg/kg/dk',
        subtext: 'Optimal: 5–10 mcg/kg/dk (CO↑ PCWP↓)',
        tooltip: 'ESC 2021 / DOREMI NEJM 2021: Doğrudan β₁ inotropi + hafif β₂ vazodilatasyon ile SV ve CO artırırken LVEDP/PCWP ve SVR’yi düşürür',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      },
      {
        label: 'İnodilatör Hipotansiyon Tuzağı',
        value: 'Vazopresör DEĞİLDİR (SVR↓)',
        subtext: 'MAP < 65 ise Noradrenalin ile ver!',
        tooltip: 'SSC 2021 / CATS Lancet 2007: β₂ vazodilatasyon nedeniyle derin hipotansiyonda tek başına başlanırsa MAP’ı düşürür; Noradrenaline eklenir',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Mutlak Kontrendikasyon & LASA',
        value: 'IHSS / LVOTO & DOPamin!',
        subtext: 'Dinamik LVOT obstrüksiyonunda VERME!',
        tooltip: 'Hipertrofik kardiyomiyopati (HOCM/IHSS) ve Takotsubo LVOTO’da gradyenti artırarak şoku derinleştirir; DOPamin ile LASA çift kontrol şarttır',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'milrinone',
    category: 'vasoactive',
    categories: ['vasoactive', 'medications'],
    categoryLabel: 'İnodilatör (PDE-3) · Katekolamin Dışı',
    badge: '0,25–0,75 mcg/kg/dk · CrCl Ayarlı',
    title: 'Milrinon Laktat (Corotrope® · Primacor®)',
    shortDesc: 'Beta-reseptörden bağımsız selektif PDE-3 inodilatör; kronik Beta-bloker altındaki HFrEF/ADHF (DOREMI), sağ kalp yetmezliği / PH (IV & inhale 2–5 mg), zorunlu CrCl renal doz tavanı ve Furosemid Y-hattı çökelti koruması.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'purple',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Ampul & Standart Enjektör',
        value: '10 mg / 10 mL (1 mg/mL)',
        subtext: '50 mL’de 200 veya 400 mcg/mL',
        tooltip: '1 ampul (10 mg/10 mL) + 40 mL SF/%5 Dekstroz = 200 mcg/mL; sıvı kısıtlıda 2 ampul (20 mg) + 30 mL = 400 mcg/mL',
        colorClass: 'text-indigo-700 dark:text-indigo-300',
        bgClass: 'bg-indigo-500/10',
        borderClass: 'border-indigo-500/30'
      },
      {
        label: 'İdame & Yükleme Kuralı',
        value: '0,25–0,75 mcg/kg/dk',
        subtext: 'Şokta yükleme ATLA! · İnhale 2–5 mg',
        tooltip: '50 mcg/kg yükleme bolusu ağır hipotansiyon yapar — şok/ameliyathanede yüklemesiz başla + Noradrenalin/Vazopresin',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      },
      {
        label: 'Renal Atılım (%80–85)',
        value: 'CrCl < 50 → Doz Azalt!',
        subtext: 'CrCl 30: ≤0,33 · CrCl 10: ≤0,23',
        tooltip: 'Böbrek yetmezliğinde yarı ömür 2,3 saatten 4–6+ saate uzar — zorunlu doz tavanı uygulanır',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Kritik Geçimsizlik & Yasak',
        value: 'Furosemid Y-Hattı ✕ · HOCM ✕',
        subtext: 'Furosemid ile ANİ BEYAZ ÇÖKELTİ!',
        tooltip: 'Furosemid/Bumetanid ile aynı Y-hattında anında çökelir; HOCM / dinamik LVOT obstrüksiyonunda kontrendikedir',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'levosimendan',
    category: 'vasoactive',
    categories: ['vasoactive', 'medications'],
    categoryLabel: 'Ca²⁺ Duyarlaştırıcı & K-ATP Açıcı',
    badge: '0,05–0,20 mcg/kg/dk · 24 sa (7–9 Gün Etki)',
    title: 'Levosimendan (Simdax® · Levosim®)',
    shortDesc: 'Miyokard O₂ tüketimini artırmadan Troponin C duyarlaştıran katekolamin dışı inodilatör; LVOT dışlanmış Takotsubo şoku (1. seçenek!), Beta-bloker altında HFrEF/ADHF, 24 saatlik %5 Dekstroz infüzyonu ve 7–9 günlük OR-1896 metaboliti.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Flakon & Tek Seyreltici',
        value: '12,5 mg / 5 mL (2–8 °C)',
        subtext: 'YALNIZCA %5 Dekstroz (50–250 mcg/mL)',
        tooltip: '1 flakon (12,5 mg/5 mL) + 245 mL %5 Dekstroz = 50 mcg/mL (santral sıvı kısıtlı: + 45 mL = 250 mcg/mL). Buzdolabında saklanır',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: '24 Saat İdame & Yükleme',
        value: '0,05 – 0,20 mcg/kg/dk',
        subtext: 'SKB < 100 / Şokta Yükleme ATLA!',
        tooltip: 'ESC 2021 / LEVO-CTS: 6–12 mcg/kg yükleme bolusu ağır hipotansiyon yaptığından klinik pratikte çoğunlukla atlanır',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      },
      {
        label: 'Aktif Metabolit (OR-1896)',
        value: '7 – 9 Gün Süren Etki!',
        subtext: 't½ 70–80 sa · Takotsubo 1. Seçenek',
        tooltip: '24 saatlik infüzyon sonrası etki 1 haftadan uzun sürer; LVOT dışlanmış Takotsubo şokunda katekolamin dışı 1. seçenektir',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Kontrendikasyon & Elektrolit',
        value: 'LVOTO ✕ · CrCl < 30 ✕ · K⁺ ≥ 4,0',
        subtext: 'Torsades / QTc & Child-Pugh C ✕!',
        tooltip: 'HOCM/Takotsubo LVOTO, Torsades öyküsü, CrCl < 30 ve Child-Pugh C’de kontrendikedir; başlamadan önce K⁺ ≥ 4,0 yap',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'vasopressin',
    category: 'vasoactive',
    categories: ['vasoactive', 'medications'],
    categoryLabel: 'Vazopresör (V₁a / V₂) · Katekolamin Dışı',
    badge: 'Kilo Bağımsız Sabit 0,01–0,04 Ü/dk',
    title: 'Vazopresin (AVP · Empressin® · Vasostrict®)',
    shortDesc: 'Kilo bağımsız sabit Ü/dk katekolamin dışı vazopresör; septik şok (SSC 2021 · 0,03 Ü/dk), sağ kalp yetmezliği/PH/LVAD (PVR nötr!), ARNI/KPB vazoplejisi (VANCS), HOCM/SAM ve santral hat / Fentolamin etkisizliği güvenliği.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'Ampul & Standart Enjektör',
        value: '20 Ü/1 mL · 40 Ü/2 mL',
        subtext: '20 Ü / 50 mL → 0,03 Ü/dk = 4,5 mL/sa',
        tooltip: '20 Ü + 49 mL SF/%5 Dekstroz = 0,4 Ü/mL (0,03 Ü/dk = 4,5 mL/sa; 0,04 Ü/dk = 6,0 mL/sa); Empressin® 40 IU/2 mL + 38 mL = 1 Ü/mL',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Sabit Doz (Kilo Bağımsız!)',
        value: '0,01 – 0,04 Ü/dk',
        subtext: 'Septik Şok: 0,03 Ü/dk · Tavan 0,04!',
        tooltip: 'SSC 2021 / VANCS: Kilo bazlı değildir! > 0,04 Ü/dk üzerinde dijital nekroz ve mezenterik iskemi riski hızla artar',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      },
      {
        label: 'RHF / PH / ARNI Üstünlüğü',
        value: 'PVR Nötr · Sıfır β₁ Taşikardi',
        subtext: 'MAP > PAB · ARNI & KPB Vazoplejisi!',
        tooltip: 'Pulmoner yatakta NO salınımıyla PVR’yi artırmadan SVR’yi yükseltir; VANCS’ta KPB vazoplejisinde daha az AF ve ABH sağlamıştır',
        colorClass: 'text-indigo-700 dark:text-indigo-300',
        bgClass: 'bg-indigo-500/10',
        borderClass: 'border-indigo-500/30'
      },
      {
        label: 'Ekstravazasyon & LAST Yasağı',
        value: 'Santral Hat! · LAST’ta ✕!',
        subtext: 'Fentolamin ETKİSİZ (V₁a) · Ani Kesme!',
        tooltip: 'V₁a aracılı olduğu için Fentolamin ekstravazasyonu geri çevirmez → zorunlu santral hat! LAST arrestinde kesinlikle yasaktır',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      }
    ]
  },
  {
    id: 'sugammadex',
    category: 'medications',
    categories: ['medications', 'sedation', 'antidotes'],
    categoryLabel: 'NMB Antagonisti (SRBA) · Antidot',
    badge: '2 · 4 · 16 mg/kg IV · TOF ≥ 0,9',
    title: 'Sugammadeks Sodyum (SUGAMMADEX · Bridion)',
    shortDesc: 'Modifiye γ-siklodekstrin yapılı selektif gevşetici bağlayıcı ajan (SRBA); Roküronyum/Veküronyum bloğunda 1:1 moleküler enkapsülasyon, orta/derin/CICO (16 mg/kg) flakon hesaplayıcı, Re-NMB bekleme süreleri ve 7 günlük kontraseptif uyarısı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'purple',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Flakon (Bridion / Brimadeks)',
        value: '200 mg/2 mL & 500 mg/5 mL',
        subtext: '100 mg/mL · 10 sn hızlı IV bolus',
        tooltip: 'İki flakon da 100 mg/mL konsantrasyondadır; sulandırmadan tek hızlı IV bolus uygulanır (CICO 16 mg/kg için 500 mg flakon hazır olmalı)',
        colorClass: 'text-purple-700 dark:text-purple-300',
        bgClass: 'bg-purple-500/10',
        borderClass: 'border-purple-500/30'
      },
      {
        label: 'TOF / PTC Doz Basamakları',
        value: '2 · 4 · 16 mg/kg (TBW)',
        subtext: 'T2: 2 · PTC 1–2: 4 · CICO: 16 mg/kg',
        tooltip: 'ASA/ESAIC 2023 (1A): Gerçek vücut ağırlığı (TBW) üzerinden dozlanır; IBW ile dozlama obezlerde rekürarizasyon riski doğurur',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      },
      {
        label: 'Sadece Aminosteroid NMB!',
        value: 'Roküronyum > Veküronyum',
        subtext: 'Atraküryum / Süksinilkolinde ETKİSİZ',
        tooltip: 'Benzilizokinolin (Sisatraküryum, Atraküryum, Mivaküryum) ve Süksinilkolin bloğunu KESİNLİKLE çevirmez; Atropin eklenmesi gerekmez',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Kritik Güvenlik Uyarıları',
        value: 'Bradikardi · 7 Gün Bariyer',
        subtext: 'CrCl < 30 mL/dk · Anafilaksi takibi',
        tooltip: 'Progesteron bağladığı için 7 gün ek bariyer kontrasepsiyon şarttır; uygulama sırasında ani bradikardi/asistoli için sürekli EKG ve Atropin hazır olmalı',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'dantrolene',
    category: 'medications',
    categories: ['medications', 'antidotes'],
    categoryLabel: 'RYR1 Antagonisti · MH Spesifik Antidotu',
    badge: 'MH: 2,5 mg/kg IV (TBW) · Sadece Steril Su!',
    title: 'Dantrolen Sodyum (DANTROLENE · Dantrium® / Agilus® / Ryanodex®)',
    shortDesc: 'Malign Hipertermi (MH) krizinin tek spesifik antidotu (RYR1 antagonisti); Dantrium® 20 mg (+60 mL AQUA), Agilus® 120 mg (+20 mL AQUA) ve Ryanodex® 250 mg flakon/steril su/mannitol hesaplayıcısı, 24–48 sa rekrüdesans idamesi, NMS rejimi ve KKB (Verapamil/Diltiazem) X-düzeyi yasağı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'MH Akut Kriz Dozu (MHAUS/EMHG)',
        value: '2,5 mg/kg IV (TBW)',
        subtext: 'q5–10 dk 1–2,5 mg/kg · 10 mg/kg stok',
        tooltip: 'Gerçek vücut ağırlığı (TBW) üzerinden hızlı IV bolus; yanıt alınana dek q5–10 dk tekrarlanır. Post-kriz 24–48 sa 1 mg/kg q4–6h veya 0,25 mg/kg/sa idame şarttır (%20–25 nüks!)',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Sadece Steril Su (AQUA)!',
        value: '20 mg + 60 mL · 120 mg + 20 mL',
        subtext: 'ASLA SF (%0,9 NaCl) / D5W KULLANMA!',
        tooltip: 'Dantrium®/Revonto® 20 mg (+60 mL AQUA = 0,333 mg/mL, 3 g mannitol), Agilus® 120 mg (+20 mL AQUA = 5,3 mg/mL, mannitolsüz), Ryanodex® 250 mg (+5 mL AQUA = 50 mg/mL). SF/D5W çökeltir!',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'X-Düzeyi Ölümcül Etkileşim',
        value: 'Verapamil / Diltiazem YASAK!',
        subtext: 'Hiperkalemi + Kardiyak Arrest!',
        tooltip: 'Kalsiyum kanal blokerleri (özellikle Verapamil/Diltiazem) ile kombine edilirse ölümcül hiperkalemi ve kardiyovasküler kollaps gelişir — MH aritmilerinde Amiodaron / Lidokain / Esmolol seç!',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Damar Yolu & MH Arabası Stoğu',
        value: 'pH ~9,5 (SVK) · ≥ 36 Flakon',
        subtext: '6 sa ışık korumalı · Buzdolabı YASAK',
        tooltip: 'Kuvvetli alkali çözelti ekstravazasyonda doku nekrozu yapar (krizde geniş periferik venden gecikmeden başla, sonra SVK!). Ameliyathanede < 10 dk’da ≥ 36 flakon (720 mg) hazır olmalıdır',
        colorClass: 'text-sky-700 dark:text-sky-300',
        bgClass: 'bg-sky-500/10',
        borderClass: 'border-sky-500/30'
      }
    ]
  },
  {
    id: 'intralipid',
    category: 'medications',
    categories: ['medications', 'antidotes'],
    categoryLabel: '%20 Lipid Emülsiyonu · LAST Antidotu',
    badge: 'ASRA 2020 · 100 mL / 1,5 mL/kg · Maks 12 mL/kg',
    title: 'İntralipid %20 (LIPID EMULSION · LAST Antidotu)',
    shortDesc: 'Lokal Anestezik Sistemik Toksisitesinin (LAST) tek spesifik antidotu; ASRA 2020 ≥70 kg sabit (100 mL + 200–250 mL) vs <70 kg kilo bazlı (1,5 mL/kg + 0,25 mL/kg/dk) hesaplayıcı, Modifiye ACLS (Adrenalin ≤1 mcg/kg), Non-LA kurtarma ve TPN/Propofol kalori bütçesi.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'ASRA 2020 LAST Kurtarma',
        value: '≥70 kg: 100 mL · <70 kg: 1,5 mL/kg',
        subtext: '2–3 dk IV bolus · Maks 12 mL/kg IBW',
        tooltip: '≥70 kg: 100 mL bolus → 200–250 mL (15–20 dk). <70 kg: 1,5 mL/kg → 0,25 mL/kg/dk. Arrest bekleme — ilk ciddi MSS/KVS bulgusunda başla!',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Modifiye ACLS Kuralları',
        value: 'Adrenalin ≤1 mcg/kg!',
        subtext: '1 mg Adrenalin · Lidokain · Propofol ✕',
        tooltip: 'Standart 1 mg Adrenalin, Lidokain, Vazopressin, KKB, β-bloker ve Propofol LAST’ta YASAKTIR! Nöbette IV Midazolam, ventriküler aritmide Amiodaron seçilir',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'TR %20 Preparat & LAST Kutusu',
        value: 'Intralipid® · Lipofundin® · ClinOleic®',
        subtext: 'Sadece %20! · Stok ≥ 1.000 mL',
        tooltip: '250 mL & 500 mL %20 torbalar (200 mg/mL = 2 kcal/mL); 0,22 µm filtre KULLANILMAZ! Acilde eldeki %20 emülsiyonla saniye kaybetmeden başla',
        colorClass: 'text-sky-700 dark:text-sky-300',
        bgClass: 'bg-sky-500/10',
        borderClass: 'border-sky-500/30'
      },
      {
        label: 'Post-LAST İzlem & VA-ECMO',
        value: '15–20 dk ROSC Yoksa ECMO!',
        subtext: 'Lipemi · Pankreatit · TG <400',
        tooltip: 'MSS: ≥2 sa, KVS: ≥4–6 sa, Arrest: ≥24 sa YBÜ takibi; laboratuvarı lipemi paraziti konusunda uyar, amilaz/lipaz ve ECMO/CRRT devre basıncını izle',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      }
    ]
  },
  {
    id: 'rocuronium',
    category: 'medications',
    categories: ['medications', 'sedation'],
    categoryLabel: 'Non-Depolarizan Aminosteroid NMB · Kas Gevşetici',
    badge: '0,6 mg/kg · RSI 1,2 mg/kg (IBW) · TOFR ≥ 0,9',
    title: 'Roküronyum Bromür (ROCURONIUM · Esmeron® / Myocron®)',
    shortDesc: 'En hızlı başlangıçlı non-depolarizan aminosteroid NMB (ED95 = 0,3 mg/kg); standart entübasyon (0,6 mg/kg IBW), Süksinilkolin eşdeğeri RSI (1,2 mg/kg · 45–60 sn), OR/YBÜ infüzyon pompası, IBW/LBW obezite skaler ve Sugammadeks/TOF karar okuyucu.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'purple',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Flakon & Soğuk Zincir',
        value: '50 mg/5 mL · 100 mg/10 mL',
        subtext: '10 mg/mL · 2–8 °C (Oda: maks 12 hf)',
        tooltip: 'Esmeron® / Myocron® / Curon® 10 mg/mL standart derişimdedir; oda sıcaklığına çıkarıldığında üzerine tarih yazılır (maks 12 hafta) ve tekrar buzdolabına KONULMAZ',
        colorClass: 'text-purple-700 dark:text-purple-300',
        bgClass: 'bg-purple-500/10',
        borderClass: 'border-purple-500/30'
      },
      {
        label: 'Entübasyon & RSI (IBW / LBW!)',
        value: '0,6 mg/kg · RSI 1,2 mg/kg',
        subtext: 'Onset 60–90 sn · RSI 45–60 sn',
        tooltip: 'Obezitede IBW/LBW ile dozlanır (TBW süreyi 2× uzatır!); antidotu Sugammadeks ise TBW ile dozlanır. 1,2 mg/kg RSI’da Süksinilkolin eşdeğeridir (60–90 dk sürer)',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      },
      {
        label: 'Y-Site Çökelti & Reversal',
        value: 'Tiyopentalde SF Flush!',
        subtext: 'Sugammadeks 2·4·16 · TOFR ≥ 0,9',
        tooltip: 'pH 3,8–4,2 asidik olduğundan Tiyopental ve NaHCO₃ ile anında beyaz çökelti yapar! ASA/ESAIC 2023 (1A): Kantitatif Adduktor Pollisis TOFR ≥ 0,90 olmadan ekstübe etme',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'High-Alert & Anafilaksi (NAP6)',
        value: 'KIRMIZI Etiket · Biliyer %70–85',
        subtext: 'Sirozda 1,5–2× · MG’de 0,15–0,2',
        tooltip: 'Sedatif etkisi yoktur — kırmızı NMB şırınga etiketi zorunludur! NAP6’da en sık perioperatif anafilaksi tetikleyicilerindendir; Child-Pugh B–C’de süre uzar, Myastenia Gravis’te doz %70 düşülür',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'hydrocortisone',
    category: 'medications',
    categories: ['medications'],
    categoryLabel: 'Kortikosteroid (1:1) · Septik Şok & Adrenal Kriz',
    badge: 'Septik Şok 200 mg/gün · Adrenal Kriz 100 mg',
    title: 'Hidrokortizon Sodyum Süksinat (HYDROCORTISONE · Hydrocort-Liyo)',
    shortDesc: 'Endojen kortizol (1:1 glukokortikoid/mineralokortikoid); refrakter septik şok (SSC 2021 / ADRENAL / APROCCHSS 200 mg/gün IV), akut adrenal kriz (100 mg bolus), perioperatif stres dozu (Woodcock 2020) ve steroid eşdeğerlik dönüştürücüsü.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Flakon / Ampul',
        value: '100 mg + 2 mL (50 mg/mL)',
        subtext: 'Hydrocort-Liyo® · Hidrozon® · Solu-Cortef®',
        tooltip: '100 mg liyofilize toz + 2 mL enjeksiyonluk su = 50 mg/mL; 100 mg IV bolus en az 1–3 dk’da verilir (hızlı puşede perineal yanma!)',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Refrakter Septik Şok (SSC 2021)',
        value: '200 mg / gün IV',
        subtext: '50 mg q6h veya 8,3 mg/saat infüzyon',
        tooltip: 'ADRENAL & APROCCHSS NEJM 2018: Noradrenalin ≥ 0,25 mcg/kg/dk gereksinimi sürdüğünde şoktan çıkış süresini ve vazopresör ihtiyacını azaltır',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      },
      {
        label: 'Adrenal Kriz & Perioperatif Stres',
        value: '100 mg IV + 200 mg/24 sa',
        subtext: 'Woodcock 2020 · Majör cerrahi protokolü',
        tooltip: 'Primer/sekonder adrenal yetmezlik veya HPA aksı baskılı hastada indüksiyonda 100 mg IV bolus + 200 mg/24 saat sürekli infüzyon',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Eşdeğerlik & Metabolik İzlem',
        value: '20 mg = 4 mg MP = 0,75 mg Deksa',
        subtext: 'Hiperglisemi · Na⁺↑ · K⁺↓ takibi',
        tooltip: 'Eşit (1:1) mineralokortikoid aktivitesi sayesinde şokta idealdir; ancak hiperglisemi, hipernatremi ve hipokalemi yakından izlenmelidir',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'dexamethasone',
    category: 'medications',
    categories: ['medications'],
    categoryLabel: 'Saf Glukokortikoid (25–30× · 0 MK) · PONV & Anti-Ödem',
    badge: 'PONV 4–8 mg · ARDS 20 mg · 36–72 sa',
    title: 'Deksametazon Sodyum Fosfat (DEXAMETHASONE · Dekort)',
    shortDesc: 'Uzun etkili (36–72 sa) saf glukokortikoid (0 mineralokortikoid); PONV profilaksisi (Gan 2020 4–8 mg), PNB analjezik adjuvanı, post-ekstübasyon stridor/krup, beyin tümörü vazojenik ödemi (TBH’de kontrendike!), COVID-19 (RECOVERY) & ARDS (DEXA-ARDS) protokolü.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'purple',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Ampul (Kullanıma Hazır)',
        value: '8 mg / 2 mL (4 mg/mL)',
        subtext: 'Dekort® · Onadron® · Deksamet® · Gadexon®',
        tooltip: '1 ampul = 8 mg/2 mL (4 mg/mL) berrak çözelti; uyanık hastada hızlı IV puşe şiddetli perineal yanma yapar — en az 1–3 dk’da veya 50–100 mL SF içinde yavaş verin',
        colorClass: 'text-purple-700 dark:text-purple-300',
        bgClass: 'bg-purple-500/10',
        borderClass: 'border-purple-500/30'
      },
      {
        label: 'PONV & PNB Adjuvanı',
        value: '4–8 mg IV (İndüksiyonda)',
        subtext: 'Gan 2020 · IV 4–8 mg PNB uzatma',
        tooltip: 'PONV için indüksiyonda 4–8 mg IV (0,15 mg/kg pediatrik, maks 8 mg); PNB süresini 4–8 saat uzatmak için IV yol perinöral kadar etkilidir ve nörotoksisite riski taşımaz',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'COVID-19 & Orta-Ağır ARDS',
        value: '6 mg/gün · 20→10 mg/gün',
        subtext: 'RECOVERY NEJM 2021 · DEXA-ARDS 2020',
        tooltip: 'Hipoksemik COVID-19’da 6 mg/gün × 10 gün (RECOVERY); orta-ağır ARDS’de 20 mg/gün × 5 gün → 10 mg/gün × 5 gün (DEXA-ARDS)',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: '0 Mineralokortikoid & TBH Uyarısı',
        value: 'Tümör Ödemi ✓ · TBH ✗',
        subtext: 'CRASH: TBH’de mortalite ↑ · 0,75 mg = 20 mg HC',
        tooltip: 'Sıfır mineralokortikoid etkisi ile beyin tümörü vazojenik ödeminde idealdir; ancak travmatik beyin hasarında (TBH) CRASH çalışması nedeniyle KESİNLİKLE KONTRENDİKEDİR',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'methylprednisolone',
    category: 'medications',
    categories: ['medications'],
    categoryLabel: 'Orta Etkili Steroid (5× · 0,5 MK) · ARDS & Pulse',
    badge: 'Bronkospazm 40–125 mg · ARDS · Pulse',
    title: 'Metilprednizolon Sodyum Süksinat (METHYLPREDNISOLONE · Prednol-L)',
    shortDesc: 'Orta etkili (12–36 sa) yüksek akciğer penetrasyonlu glukokortikoid; akut astım/KOAH bronkospazmı (40–125 mg IV), post-ekstübasyon stridor (François Lancet 2007), erken ağır ARDS (Meduri 1 mg/kg/gün infüzyon), pulse tedavi (250–1000 mg) ve MRC CRASH TBH kontrendikasyonu.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'cyan',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Liyofilize Ampul / Flakon',
        value: '20 · 40 · 250 mg',
        subtext: 'Prednol-L® · Precort-Liyo® · Solu-Medrol®',
        tooltip: 'Prednol-L® 20/40/250 mg liyofilize ampul ve Solu-Medrol® 40–1000 mg flakon; ≥250 mg pulse dozlar ASLA hızlı puşe edilmez (≥30–60 dk infüzyon + EKG)',
        colorClass: 'text-cyan-700 dark:text-cyan-300',
        bgClass: 'bg-cyan-500/10',
        borderClass: 'border-cyan-500/30'
      },
      {
        label: 'Bronkospazm & Post-Ekstübasyon',
        value: '40–125 mg · 20 mg q4h×4',
        subtext: 'Astım/KOAH · François Lancet 2007',
        tooltip: 'Akut astım/KOAH’da 40–125 mg IV; post-ekstübasyon stridor profilaksisinde ekstübasyondan 12 sa önce başlayarak 20 mg IV q4h × 4 doz (toplam 80 mg)',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Erken Ağır ARDS (Meduri)',
        value: '1 mg/kg → 1 mg/kg/gün',
        subtext: 'Sürekli IV infüzyon × 14 gün · SCCM 2024',
        tooltip: 'Meduri (Chest 2007) & SCCM 2024: 1 mg/kg IV yükleme ardından 1 mg/kg/gün sürekli infüzyon × 14 gün ve kademeli azaltma (ani kesme rebound ARDS yapar)',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Pulse Aritmi & CRASH TBH',
        value: '≥30–60 dk İnfüzyon · TBH ✗',
        subtext: '4 mg MP = 20 mg HC = 0,75 mg Deksa',
        tooltip: 'Hızlı pulse (>250–1000 mg) kardiyak arrest/bradikardi yapabilir; travmatik beyin hasarında (MRC CRASH Lancet 2004) mortaliteyi artırdığı için KESİNLİKLE KONTRENDİKEDİR',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'thiopental',
    category: 'general_anesthetics',
    categories: ['general_anesthetics', 'medications', 'sedation'],
    categoryLabel: 'IV Barbitürat · İndüksiyon, İKB & SRSE',
    badge: '%2,5 (25 mg/mL) · pH 10,5 · Barbitürat Koması',
    title: 'Tiyopental Sodyum (THIOPENTAL · Pental Sodyum)',
    shortDesc: 'Ultra-kısa başlangıçlı (15–30 sn) IV tiyobarbitürat; genel anestezi/RSI indüksiyonu (3–5 mg/kg), refrakter İKB barbitürat koması (BTF 2017), süper-refrakter status epileptikus (SRSE), porfiri kontrendikasyonu ve intra-arteriyel enjeksiyon acil kurtarma protokolü.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'purple',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Flakon & %2,5 Sulandırma',
        value: '0,5 g / 1 g → 25 mg/mL',
        subtext: 'Pental Sodyum® · Tyosod® · pH ~10,5',
        tooltip: '0,5 g + 20 mL veya 1 g + 40 mL SF/enj. su = %2,5 (25 mg/mL); kuvvetli alkali çözeltidir — NMB/asidik ilaçlarla Y-site çökelti yapar (araya SF flush şart!)',
        colorClass: 'text-purple-700 dark:text-purple-300',
        bgClass: 'bg-purple-500/10',
        borderClass: 'border-purple-500/30'
      },
      {
        label: 'İndüksiyon & Obstetrik RSI',
        value: '3–5 mg/kg IV (15–30 sn)',
        subtext: 'Geriatrik/Şok: 1,5–2,5 · Ped: 5–6 mg/kg',
        tooltip: '1 kol-beyin dolaşım süresinde (15–30 sn) bilinç kaybı; uyanma metabolizmayla değil redistribüsyonla (5–10 dk) gerçekleşir',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Refrakter İKB & SRSE İnfüzyon',
        value: '3–5 mg/kg → 1–5 mg/kg/sa',
        subtext: 'BTF 2017 Level IIB · EEG Burst-Supresyon',
        tooltip: 'Maksimum tedaviye dirençli İKB ve SRSE’de EEG burst-supresyona titre edilir; uzun infüzyonda sıfır-derece kinetik ve hipokalemi → rebound hiperkalemi riski!',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Porfiri & İntra-Arteriyel Felaket',
        value: 'AIP Yasak · Kateteri Çekme!',
        subtext: 'ALA sentaz indüksiyonu · Kristalleşme nekrozu',
        tooltip: 'Akut intermitan porfiride kesin kontrendikedir; kazara intra-arteriyel enjeksiyonda kateteri çekmeden SF + Lidokain/Papaverin + Heparin + Stellat blok uygulanır',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'tranexamic-acid',
    category: 'hemostasis',
    categories: ['hemostasis', 'medications'],
    categoryLabel: 'Hemostaz · Antifibrinolitik (Lizin Analoğu)',
    badge: 'CRASH-2 / WOMAN / POISE-3 · İlk 3 Saat',
    title: 'Traneksamik Asit (TXA · Transamine® / Herajit®)',
    shortDesc: 'Plazminojen lizin bağlanma bölgesini bloke eden sentetik antifibrinolitik; travma/PPH ilk 3 saat 1 g + 1 g protokolü, non-kardiyak cerrahi (POISE-3), CPB yüksek doz nöbet uyarısı, renal doz ayarlama ve ölümcül intratekal LASA güvenlik önlemleri.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Ampul & Sunum',
        value: '250 mg / 500 mg (100 mg/mL)',
        subtext: 'Transamine® · Herajit® · Tranex®',
        tooltip: '250 mg/2,5 mL ve 500 mg/5 mL IV ampul; kan ürünleri ve penisilinlerle aynı lümenden asla verilmez',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Travma / PPH (İlk 3 Saat!)',
        value: '1 g IV (10 dk) → 1 g / 8 sa',
        subtext: 'CRASH-2 · CRASH-3 · WOMAN',
        tooltip: 'Kanama başlangıcından >3 saat sonra uygulanması faydasızdır ve kanamaya bağlı mortaliteyi artırabilir',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Majör Cerrahi & CPB Nöbet Eşiği',
        value: 'POISE-3: 1+1 g · CPB <50 mg/kg',
        subtext: '>100 mg/kg: GABA_A/Glisin Nöbet Riski',
        tooltip: 'Kardiyak cerrahide kümülatif yüksek doz (>50–100 mg/kg) ve böbrek yetmezliğinde doz-bağımlı postop nöbet riski belirgin artar',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'WHO / ISMP LASA Never-Event',
        value: 'İNTRATEKAL = ÖLÜMCÜL!',
        subtext: 'Bupivakain ampul karışma riski',
        tooltip: 'Kazara spinal/intratekal enjeksiyon refrakter miyoklonus, status epileptikus, VF ve >%50 mortaliteye yol açar — nöraksiyel masadan kesinlikle ayrı tutulmalıdır',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'esmolol',
    category: 'vasoactive',
    categories: ['antiarrhythmics', 'antihypertensives', 'vasoactive', 'medications'],
    categoryLabel: 'Vazoaktif · Ultra-Kısa Kardiyoselektif β₁-Bloker',
    badge: 't½ 9 dk · Eritrosit Esteraz · Brevibloc®',
    title: 'Esmolol (ESmolol · Brevibloc®)',
    shortDesc: 'Eritrosit sitozolik esterazlarıyla organ-bağımsız yıkılan ultra-kısa etkili (t½ 9 dk) kardiyoselektif β₁-bloker; entübasyon yanıtı, SVT/AF hız kontrolü, aort diseksiyonu dP/dt kontrolü, 250 mg/mL konsantre ampul tuzağı ve feokromositoma güvenliği.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'cyan',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'Ultra-Kısa PK (Organ-Bağımsız)',
        value: 'Başlangıç 1–2 dk · t½ 9 dk',
        subtext: 'Eritrosit Esteraz Hidrolizi',
        tooltip: 'Böbrek ve karaciğer yetmezliğinden bağımsız yıkılır (plazma psödokolinesteraz DEĞİL, eritrosit esterazı); kesilince 10–30 dk’da etki silinir',
        colorClass: 'text-cyan-700 dark:text-cyan-300',
        bgClass: 'bg-cyan-500/10',
        borderClass: 'border-cyan-500/30'
      },
      {
        label: 'Bolus & İnfüzyon Aralığı',
        value: '0,5–1 mg/kg → 50–300 mcg/kg/dk',
        subtext: 'Hazır flakon: 100 mg / 10 mL (10 mg/mL)',
        tooltip: 'SVT/AF için 500 mcg/kg/dk 1 dk yükleme → 50–200 mcg/kg/dk titrasyon; >300 mcg/kg/dk’da β₁ selektivitesi azalır',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Konsantre Ampul Tuzağı',
        value: '250 mg/mL ASLA DİREKT PUŞE!',
        subtext: 'Periferik maks 10 mg/mL · SVK 20 mg/mL',
        tooltip: '2500 mg/10 mL konsantre ampul seyreltilmeden puşelenirse 25× doz aşımı ve kardiyak arrest yapar; >10 mg/mL periferik nekroz riski taşır',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Aort Diseksiyonu & Feokromositoma',
        value: 'Diseksiyon: Önce β · Feo: Önce α!',
        subtext: 'Antidot: Atropin · Glukagon 3–5 mg',
        tooltip: 'Aort diseksiyonunda vazodilatatörden önce KH <60/dk hedeflenir; feokromositoma ve kokain krizinde α-blokaj öncesi tek başına β-bloker yasaktır',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      }
    ]
  },
  {
    id: 'adenosine',
    category: 'antiarrhythmics',
    categories: ['antiarrhythmics', 'medications'],
    categoryLabel: 'Antiaritmik · Endojen Pürin Nükleozidi (Sınıf V)',
    badge: 't½ < 10 sn · PSVT 6→12 mg · Adozin® / Adenosin-L.M.®',
    title: 'Adenozin (Adozin® · Adenosin-L.M.® · Adenotek®)',
    shortDesc: 'AV düğümde geçici tam ileti bloğuyla stabil düzenli dar QRS SVT’yi (> %90) saniyeler içinde sonlandıran ultra-kısa etkili (t½ < 10 sn) endojen nükleozid; Türkiye 3 mg/mL vs 5 mg/mL ampul hesaplayıcısı, SVK/Dipiridamol/Kalp Nakli 3 mg kuralı ve pre-eksite WPW AF yasağı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'Erişkin PSVT & PALS Dozu',
        value: '6 mg → 12 mg → 12/18 mg',
        subtext: 'Pediatri: 0,1 → 0,2 mg/kg (maks 6/12)',
        tooltip: 'Proksimal geniş venden 3-yollu muslukla 1–2 sn’de sert puşe + anında 20 mL SF hızlı flush + kol elevasyonu',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'TR Ampul Tuzağı (2 mL!)',
        value: '3 mg/mL (6 mg) vs 5 mg/mL (10 mg)',
        subtext: '6 mg = 2,0 mL vs 1,2 mL! · Soğutma ✕',
        tooltip: 'Türkiye’de Adozin/Adenotek 6 mg/2 mL ile Adenosin-L.M./Adozin 10 mg/2 mL aynı 2 mL hacimdedir; buzdolabında kristalleşir!',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Yarı Doz (3 mg) & Yasaklar',
        value: 'SVK · Dipiridamol · Nakil: ≤ 3 mg',
        subtext: 'Pre-Eksite WPW AF & Astım ✕',
        tooltip: 'Pre-eksite AF (“FBI”) VF yapar; aktif bronkospazmda kaçın; kalp naklinde denervasyon hipersensitivitesi uzun asistol yapar!',
        colorClass: 'text-indigo-700 dark:text-indigo-300',
        bgClass: 'bg-indigo-500/10',
        borderClass: 'border-indigo-500/30'
      },
      {
        label: 'Organ & Gebelik · Antidot',
        value: 'Organ-Bağımsız · Gebelik 1. Tercih',
        subtext: 'Antidot: IV Aminofilin 100–250 mg',
        tooltip: 't½ < 10 sn (ENT1 eritrosit alımı): KBY/CRRT, siroz ve gebelikte doz değişmez; ağır yan etkide IV Aminofilin kompetitif antidottur',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      }
    ]
  },
  {
    id: 'amiodarone',
    category: 'antiarrhythmics',
    categories: ['antiarrhythmics', 'medications'],
    categoryLabel: 'Antiaritmik · Sınıf III (Geniş Spektrumlu I–IV)',
    badge: '300→150 mg · SADECE %5 Dekstroz · Cordarone®',
    title: 'Amiodaron (Cordarone® · Miyocord® · Cordalin®)',
    shortDesc: 'Şoklanabilir VF/nabızsız VT arrest (300→150 mg), LVEF < %40 stabil VT/elektriksel fırtına ve kritik bakım AF/POAF’ın temel antiaritmiği; %5 Dekstroz (D5W) pompa hesaplayıcısı, > 2 mg/mL SVK & DEHP/0,22 µm filtre kuralı, yüksek FiO₂ ARDS ve Varfarin/Digoksin etkileşimleri.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'Arrest & Nabızlı VT Dozu',
        value: 'Arrest: 300→150 mg · VT: 150 mg',
        subtext: 'İdame: 1→0,5 mg/dk (ERC: 900 mg/24 sa)',
        tooltip: 'Arrestte 3. şok sonrası 300 mg, 5. şok sonrası 150 mg IV/IO; PALS 5 mg/kg (maks 300/150 mg). Nabızlı hastada hızlı puşe YASAKTIR!',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Seyreltici & Damar Yolu',
        value: 'SADECE %5 Dekstroz · > 2 mg/mL SVK',
        subtext: '%0,9 NaCl ✕ Çökelir · 0,22 µm filtre',
        tooltip: 'SF ile geçimsizdir! >2 saatte cam/poliolefin + DEHP-free set; >2 mg/mL veya >1 saatte zorunlu santral ven (vezikan flebit riski)',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Perioperatif & Yasaklar',
        value: 'Pre-Eksite WPW AF ✕ · FiO₂ En Düşük',
        subtext: 't½ 40–55 gün · Atropine dirençli KH↓',
        tooltip: 'Pre-eksite AF’de VF tetikler; kronik kullanıcıda yüksek FiO₂ ARDS yapabilir; intraop bradikardide pacing hazırlığı şarttır',
        colorClass: 'text-indigo-700 dark:text-indigo-300',
        bgClass: 'bg-indigo-500/10',
        borderClass: 'border-indigo-500/30'
      },
      {
        label: 'Organ & Kritik Etkileşim',
        value: 'Renal/Diyaliz %100 · KC Child C ✕',
        subtext: 'Varfarin −%30–50 · Digoksin −%50',
        tooltip: 'Böbrekten <%1 atılır ve diyaliz/CRRT ile temizlenmez; akut IV hepatit (Polisorbat 80) için AST/ALT izleyin; Sofosbuvir kontrendike!',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      }
    ]
  },
  {
    id: 'metoprolol',
    category: 'antiarrhythmics',
    categories: ['antiarrhythmics', 'antihypertensives', 'medications'],
    categoryLabel: 'Antiaritmik (Sınıf II) · Kardiyoselektif β₁-Bloker',
    badge: '2,5–5 mg IV (Maks 15 mg) · Beloc® / Beloc® ZOK',
    title: 'Metoprolol (Beloc® 5 mg/5 mL IV · Beloc® ZOK · Saneloc®)',
    shortDesc: 'Hızlı AF/flutter/SVT hız kontrolü ve stabil perioperatif taşikardinin temel kardiyoselektif β₁-blokeri; Beloc® 1 mg/mL IV doz titrasyonu, POISE devam/de novo yasağı, COMMIT Killip ≥ II şok uyarısı, Beloc® ZOK NG ezme yasağı ve Glukagon+HIET kurtarma.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'cyan',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'IV Doz (Beloc® 1 mg/mL)',
        value: '2,5 – 5 mg IV (1–2 dk)',
        subtext: '5 dk arayla · Maks 15 mg (3 amp)',
        tooltip: 'Sulandırmadan yavaş puşe (maks 1–2 mg/dk); t½ 3–5 sa; kırılgan/kanamalı hastada önce 9 dk yarı ömürlü Esmolol seç!',
        colorClass: 'text-sky-700 dark:text-sky-300',
        bgClass: 'bg-sky-500/10',
        borderClass: 'border-sky-500/30'
      },
      {
        label: 'POISE & COMMIT Kuralı',
        value: 'Kronik: DEVAM · De Novo ✕',
        subtext: 'Killip ≥ II · SKB < 110 · WPW AF ✕',
        tooltip: 'Ameliyat günü yüksek doz başlama inme/mortaliteyi artırır (POISE); akut MI’da Killip ≥ II’de kardiyojenik şoku %30 artırır (COMMIT)',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Tuz & NG Tüp Tuzağı',
        value: 'Beloc® ZOK ASLA Ezilmez!',
        subtext: 'NG’de Tartarat (IR) veya IV Beloc®',
        tooltip: 'Süksinat ZOK ezilirse 24 sa doz anında boşalır (dose-dumping); IV Verapamil/Diltiazem ile eşzamanlı IV asistol yapar!',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Organ & Toksisite Antidotu',
        value: 'Renal/HD %100 · Child C −%50–75',
        subtext: 'Antidot: Glukagon + HIET İnsülin',
        tooltip: 'CYP2D6 (%95 hepatik) yıkımı; böbrek yetmezliğinde birikmez (HD ile atılmaz); ağır toksisitede Glukagon 3–5 mg + HIET 1 Ü/kg!',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      }
    ]
  },
  {
    id: 'diltiazem',
    category: 'antiarrhythmics',
    categories: ['antiarrhythmics', 'antihypertensives', 'medications'],
    categoryLabel: 'Antiaritmik (Sınıf IV) · Non-DHP Benzotiazepin KKB',
    badge: '0,25→0,35 mg/kg · 5–15 mg/sa · Diltizem-L®',
    title: 'Diltiazem (Diltizem-L® 25 mg IV · Diltizem-SR® · Altizem-SR®)',
    shortDesc: 'LVEF ≥ %40 hızlı AF/flutter, KOAH/astım ve MAT hız kontrolü ile KVC radyal arter grefti spazmının seçkin Sınıf IV KKB’si; 5 mg/mL bolus & 1 mg/mL pompa hesaplayıcısı, IV→Oral geçiş formülü, HFrEF (< %40) / Dantrolen yasağı ve Ca²⁺+HIET kurtarma.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'IV Bolus & İnfüzyon (5 mg/mL)',
        value: '0,25 → 0,35 mg/kg · 5–15 mg/sa',
        subtext: 'Yaşlı/Kırılgan: 0,15 mg/kg (10 mg)',
        tooltip: 'Diltizem-L® 25 mg toz + 5 mL çözücü = 5 mg/mL; 2 dk yavaş bolus; 1 mg/mL pompa 5–15 mL/sa (maks 24 sa)',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: '3 Mutlak Yasak',
        value: 'HFrEF (< %40) · WPW · Dantrolen',
        subtext: 'IV β-Blokerle Eşzamanlı ✕ (Asistol)',
        tooltip: 'HFrEF’te kardiyojenik şok (Sınıf III Zararlı); pre-eksite WPW AF’de VF; Malign Hipertermide Dantrolen ile fatal hiperkalemi!',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Klinik Süper Güç & CYP3A4',
        value: 'KOAH/MAT · KVC Radyal Greft',
        subtext: 'CYP3A4↓ (Simvastatin ≤10 · Midazolam↑)',
        tooltip: 'β₂ blokajı yapmadığı için astım/KOAH ve MAT’ta 1. tercih; KVC radyal arter grefti 0,5–1 mcg/kg/dk; SR tabletler ASLA ezilmez!',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Organ & KKB Antidot',
        value: 'Renal/HD %100 · Child C −%50',
        subtext: 'Antidot: IV Ca²⁺ + HIET İnsülin',
        tooltip: 'Böbrekten %2–4 atılır (diyalizle atılmaz); zehirlenmede hiperglisemi ipucu + IV Kalsiyum + HIET 1 Ü/kg + Noradrenalin!',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      }
    ]
  },
  {
    id: 'digoxin',
    category: 'antiarrhythmics',
    categories: ['antiarrhythmics', 'medications'],
    categoryLabel: 'Antiaritmik (Sınıf V) · Kardiyak Glikozid',
    badge: 'Hedef 0,5–0,9 ng/mL · DigiFab® · Digoxin-Assos®',
    title: 'Digoksin (Digoxin-Assos® 0,5 mg/2 mL IV · 0,25 mg Tablet)',
    shortDesc: 'Hipotansiyon yapmadan AV düğümü yavaşlatan ve pozitif inotropik etkili kardiyak glikozid (HFrEF + hızlı AF ve gebelikte 1. basamak); 0,5 mg/2 mL ampul hacim hesabı, eGFR/P-gp idame, DigiFab® flakon hesaplayıcısı ve Salvador Dalí vs Bidireksiyonel VT EKG.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'purple',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'IV Yükleme (0,5 mg/2 mL!)',
        value: '0,25–0,5 → 0,25 q6h (0,75–1 mg)',
        subtext: '0,25 mg = 1,0 mL (Yarım Ampul!)',
        tooltip: 'En az 4× SF/D5W ile sulandırıp 10–15 dk’da yavaş ver; KBY/yaşlıda yüklemeyi 0,5–0,75 mg ile sınırla; IBW kullan!',
        colorClass: 'text-purple-700 dark:text-purple-300',
        bgClass: 'bg-purple-500/10',
        borderClass: 'border-purple-500/30'
      },
      {
        label: 'Hedef TDM & Elektrolit',
        value: '0,5–0,9 ng/mL (AF < 1,2)',
        subtext: 'K⁺ > 4,0 & Mg²⁺ > 2,0 Şart!',
        tooltip: 'Kan son dozdan ≥6–8 sa sonra alınır; hipokalemi normal düzeyde bile ölümcül dijital aritmisi (Bidireksiyonel VT) tetikler!',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Böbrek & P-gp Etkileşimi',
        value: '%75 Renal · HD İle ATILMAZ!',
        subtext: 'Amiodaron / Verapamil: Doz −%50',
        tooltip: 'Anüride t½ 4–5 güne uzar ve Vd küçülür; ≥65 yaşta maks 0,125 mg/gün (Beers); pre-eksite WPW AF & HOCM’de YASAK!',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Spesifik Antidot & Anestezi',
        value: 'DigiFab®: (ng/mL × kg) / 100',
        subtext: 'Süksinilkolin & Hiperventilasyon ✕',
        tooltip: '1 flakon DigiFab = 0,5 mg digoksin bağlar (arrestte 5–10 flakon); intraop hiperventilasyon K⁺ düşürüp toksisite yapar!',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      }
    ]
  },
  {
    id: 'nicardipine',
    category: 'vasoactive',
    categories: ['antihypertensives', 'vasoactive', 'medications'],
    categoryLabel: 'Vazoaktif · IV Vasküler Selektif KKB',
    badge: '5–15 mg/sa · ATACH-2 / İKH / Preeklampsi',
    title: 'Nikardipin (niCARdipine · Cardene® / Loxen®)',
    shortDesc: '2. kuşak dihidropiridin L-tipi Ca²⁺ kanal blokeri; minimal miyokard depresyonuyla öngörülebilir arteriyoler vazodilatasyon, nöroşirürji/İKH, intraoperatif HT (5–15 mg/sa & mikro-bolus), şiddetli preeklampsi, flebit ve RL/NaHCO₃ geçimsizliği.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'Standart İnfüzyon & Mikro-Bolus',
        value: '5 mg/sa → Maks 15 mg/sa',
        subtext: 'Mikro-bolus: 100–500 mcg IV',
        tooltip: '5–15 dk aralıklarla 2,5 mg/sa artırılır; hedefe ulaşınca 3 mg/sa idameye inilir. Pediatri: 0,5–3 (maks 5) mcg/kg/dk',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Serebral & Koroner Profil',
        value: 'Yüksek Vasküler Selektivite',
        subtext: 'Başlangıç 1–5 dk · Offset 30–60 dk',
        tooltip: 'İntraserebral kanama (ATACH-2), kraniyotomi ve karotis cerrahisinde KİBAS’ı SNP/GTN gibi artırmadan güvenli kan basıncı kontrolü sağlar',
        colorClass: 'text-cyan-700 dark:text-cyan-300',
        bgClass: 'bg-cyan-500/10',
        borderClass: 'border-cyan-500/30'
      },
      {
        label: 'Flebit & Y-Site Geçimsizlik',
        value: '0,1 mg/mL (12 sa) · RL/NaHCO₃ Yasak',
        subtext: 'Yalnızca SF veya %5 Dekstroz',
        tooltip: 'Ringer Laktat ve %8,4 Sodyum Bikarbonat ile çökelti oluşturur; periferik 0,1 mg/mL hatta 12 saatte bir damar yolu değişimi şarttır',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Aort Darlığı & MgSO₄ Etkileşimi',
        value: 'İleri AD: Yasak · MgSO₄ Sinerji',
        subtext: 'Hepatik CYP3A4 · Antidot: CaCl₂ + VP',
        tooltip: 'İleri aort darlığında kontrendikedir; preeklampside MgSO₄ ile kombine kullanımda derin hipotansiyon ve NDMB potansiyalizasyonu gelişebilir',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'glyceryl-trinitrate',
    category: 'vasoactive',
    categories: ['antihypertensives', 'vasoactive', 'medications'],
    categoryLabel: 'Vazoaktif · Organik Nitrat / NO Donörü',
    badge: 'Perlinganit® 1 mg/mL · Venodilatatör & Tokoliz',
    title: 'Gliserol Trinitrat (Nitrogliserin · Perlinganit®)',
    shortDesc: 'Düşük dozda baskın venodilatatör, yüksek dozda arteriyoler/koroner vazodilatatör; intraoperatif MI, SCAPE pulmoner ödem, akut obstetrik uterin relaksasyon (50–100 mcg bolus), PDE-5/RV MI yasakları, PVC adsorpsiyonu ve methemoglobinemi.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'purple',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Ampul & Standart İnfüzyon',
        value: '5–200 mcg/dk (Perlinganit®)',
        subtext: '10 mg/10 mL (1 mg/mL) · t½ 1–4 dk',
        tooltip: 'Düşük doz (<40–50 mcg/dk) baskın venodilatasyon (↓preload/↓LVEDP), yüksek doz (>50–200 mcg/dk) arteriyoler + epikardiyal koroner vazodilatasyon',
        colorClass: 'text-purple-700 dark:text-purple-300',
        bgClass: 'bg-purple-500/10',
        borderClass: 'border-purple-500/30'
      },
      {
        label: 'Obstetrik Akut Tokoliz Bolusu',
        value: '50–100 mcg IV Puşe',
        subtext: 'Retansiyo Plasenta · İkiz Baş Takılması',
        tooltip: '60–90 sn içinde geçici hızlı uterin gevşeme sağlar (gerekirse tekrar, maks 500 mcg); kısa süreli hipotansiyon için vazopressör hazır bulundurulur',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'PVC Adsorpsiyon & Tolerans',
        value: 'PVC: %40–80 Kayıp → PE Hat!',
        subtext: '24–48 sa Nitrat Toleransı · MetHb',
        tooltip: 'Standart PVC setlere hızla adsorbe olur — Polietilen (PE) hat kullanın; >7 mcg/kg/dk veya uzamış infüzyonda MetHb (Metilen Mavisi) izleyin',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Ölümcül Mutlak Kontrendikasyon',
        value: 'PDE-5 (24–48 sa) · RV İnfarktı',
        subtext: 'İleri AD · Tamponad · KİBAS',
        tooltip: 'Sildenafil/Vardenafil sonrası 24 sa, Tadalafil sonrası 48 sa içinde ve sağ ventrikül infarktında (V4R ST↑) refrakter ölümcül kollaps yapar',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'sodium-nitroprusside',
    category: 'vasoactive',
    categories: ['antihypertensives', 'vasoactive', 'medications'],
    categoryLabel: 'Vazoaktif · Dengeli Direkt NO Donörü (High-Alert)',
    badge: 'Nipruss® · 30–60 sn · Siyanür Güvenliği',
    title: 'Sodyum Nitroprussid (Nipruss® · SNP)',
    shortDesc: '30–60 saniyede etki eden dengeli arteriyel/venöz ultra-hızlı vazodilatatör; zorunlu invaziv arter izlemi, yalnızca %5 Dekstroz & ışıktan koruma, KİBAS/koroner çalma yasakları, kümülatif siyanür/tiyosiyanat hesaplayıcı ve Hidroksokobalamin/Tiyosülfat antidotları.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'Güvenli Aralık & Tavan Doz',
        value: '0,3–2 mcg/kg/dk (Tavan 10 / 10 dk)',
        subtext: 'Başlangıç 30–60 sn · Offset 1–3 dk',
        tooltip: '>2 mcg/kg/dk üzerinde siyanür birikim hızı hepatik rodanaz kapasitesini aşar; 10 mcg/kg/dk kesinlikle 10 dakikadan uzun verilmez',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Yalnızca D5W & Işıktan Koruma',
        value: '%5 Dekstroz + Opak Enjektör/Hat',
        subtext: 'Mavi/Yeşil Renk = Fotoliz → İMHA!',
        tooltip: 'SF ile değil yalnızca %5 Dekstroz ile sulandırılır (Nipruss® 60 mg / 50 mg flakon); ışığa maruziyet hızla serbest siyanür (CN⁻) oluşturur',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Siyanür & Tiyosiyanat Antidotu',
        value: 'Hidroksokobalamin 5 g IV',
        subtext: 'Alternatif: Na-Tiyosülfat %25 12,5 g',
        tooltip: 'Erken triad: Taşiflaksi + açıklanamayan laktik asidoz + artmış SvO₂ (venöz hiperoksi). KC yetmezliğinde CN⁻, böbrek yetmezliğinde Tiyosiyanat birikir',
        colorClass: 'text-cyan-700 dark:text-cyan-300',
        bgClass: 'bg-cyan-500/10',
        borderClass: 'border-cyan-500/30'
      },
      {
        label: 'İnvaziv Arter & Kritik Yasaklar',
        value: 'A-Line Zorunlu · KİBAS / Steal Yasak',
        subtext: 'Aort Diseksiyonunda Önce Esmolol!',
        tooltip: 'KİBAS (↑ICP), koroner çalma (KAH’ta GTN tercih), gebelik (fetal CN⁻) ve beta-blokaj öncesi aort diseksiyonunda tehlikelidir',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'pheniramine',
    category: 'medications',
    categories: ['medications'],
    categoryLabel: 'Antihistaminik · 1. Kuşak Parenteral H₁ Bloker',
    badge: 'Avil® 45,5 mg/2 mL · Anafilaksi 2. Basamak',
    title: 'Feniramin Maleat (Avil® 45,5 mg/2 mL)',
    shortDesc: 'Türkiye hastane pratiğinin temel parenteral 1. kuşak H₁ antihistaminiği (Avil®); anafilakside Adrenalin’i geciktirmeyen 2.–3. basamak adjuvan rolü, ≥1–2 dk yavaş IV uygulaması, <2 yaş bebek kontrendikasyonu ve AGS Beers geriatrik deliryum uyarısı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Ampul & Erişkin Doz',
        value: '45,5 mg / 2 mL (Yavaş IV ≥1–2 dk)',
        subtext: 'Avil® · Maks 2 ampul/gün (91 mg)',
        tooltip: 'Tercihen 1 ampul (2 mL) + 8 mL %0,9 NaCl ile 10 mL’ye tamamlanarak (4,55 mg/mL) ≥1–2 dk yavaş IV veya derin IM verilir; hızlı IV puşe hipotansiyon/nöbet yapabilir',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Anafilaksi Altın Kuralı (WAO/EAACI)',
        value: 'ASLA 1. BASAMAK DEĞİLDİR!',
        subtext: 'Önce ADRENALİN · Avil® = Cilt Adjuvanı',
        tooltip: 'H₁ antihistaminikler şoku, laringeal ödemi veya bronkospazmı düzeltmez; yalnızca stabilizasyon sonrası ürtiker ve kaşıntı için adjuvan olarak verilir',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Pediatrik Yaş Sınırı',
        value: '<2 Yaş Bebeklerde KONTRENDİKE!',
        subtext: '≥2 Yaş: 0,5–1 mg/kg (Maks 45,5 mg)',
        tooltip: 'Yenidoğan ve <1–2 yaş süt çocuklarında paradoksal SSS eksitasyonu, konvülsiyon ve solunum depresyonu riski nedeniyle kontrendikedir',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Geriatri (Beers 2023) & Opioid Kaşıntısı',
        value: 'M₁ Antikolinerjik Deliryum Riski',
        subtext: 'Nöraksiyel Morfin: Ondansetron/Nalokson',
        tooltip: '>65 yaşta postop deliryum, idrar retansiyonu ve dar açılı glokom tetikler; nöraksiyel opioid kaşıntısı histamin değil µ-reseptör aracılıdır',
        colorClass: 'text-purple-700 dark:text-purple-300',
        bgClass: 'bg-purple-500/10',
        borderClass: 'border-purple-500/30'
      }
    ]
  },
  {
    id: 'pantoprazole',
    category: 'medications',
    categories: ['medications'],
    categoryLabel: 'Proton Pompa İnhibitörü (PPI · IV / PO)',
    badge: 'Pantpas® / Pulcet® 40 mg · REVISE / SUP-ICU',
    title: 'Pantoprazol Sodyum (PANTOprazole · Pantpas® / Pulcet®)',
    shortDesc: 'En düşük CYP2C19 inhibisyonuna sahip IV/PO proton pompa inhibitörü; akut üst GİS kanaması (80 mg bolus → 8 mg/sa vs 40 mg q12sa), YBÜ stres ülseri profilaksisi (SUP-ICU & REVISE NEJM 2024), aspirasyon profilaksisi ve pH 9–10,5 Y-site güvenliği.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'Akut Üst GİS Kanaması (ACG/ESGE)',
        value: '80 mg IV → 8 mg/sa (72 sa)',
        subtext: 'Alternatif: 40 mg IV q12sa (Sachar)',
        tooltip: '80 mg / 100 mL SF (0,8 mg/mL → 10 mL/sa) veya 40 mg IV q12sa aralıklı rejim non-varisiyel yüksek riskli ülser kanamasında etkindir',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'YBÜ Stres Ülseri (REVISE 2024)',
        value: '40 mg IV q24sa (Yüksek Risk)',
        subtext: 'Mekanik Ventilasyon / Koagülopati',
        tooltip: 'REVISE (NEJM 2024) ve SUP-ICU (NEJM 2018): Klinik anlamlı GİS kanamasını azaltır, mortaliteye nötrdür; risk geçince kesilmelidir',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Klopidogrel & CYP2C19 Avantajı',
        value: 'En Düşük CYP2C19 İnhibisyonu',
        subtext: 'Omeprazol Yerine 1. Tercih PPI',
        tooltip: 'Klopidogrelin aktif metabolite dönüşümünü anlamlı bozmaz; dual antiplatelet kullanan hastalarda tercih edilen PPI’dir',
        colorClass: 'text-cyan-700 dark:text-cyan-300',
        bgClass: 'bg-cyan-500/10',
        borderClass: 'border-cyan-500/30'
      },
      {
        label: 'Alkali pH & Uzun Süreli Riskler',
        value: 'pH 9–10,5 · Mg²⁺ / C. diff / Beers',
        subtext: 'Midazolam / NA / Vankomisin Uyumsuz',
        tooltip: 'Alkali çözelti nedeniyle Y-site çökelti yapar (ayrı lümen/SF flush); kronik kullanımda hipomagnezemi, C. difficile ve AIN riski izlenir',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      }
    ]
  },
  {
    id: 'sodium-bicarbonate',
    category: 'medications',
    categories: ['medications', 'electrolyte', 'antidotes'],
    categoryLabel: 'Sistemik Alkalinizan · Elektrolit & Antidot (IV)',
    badge: '%8,4 Molar (1 mEq/mL) · BICAR-ICU / TCA / Alkalinizasyon',
    title: 'Sodyum Bikarbonat %8,4 (NaHCO₃ · 10 mL Ampul = 10 mEq)',
    shortDesc: 'Ekstrem hiperozmolar (~2.000 mOsm/L) 1 mEq/mL sistemik alkalinizan; TCA/Na⁺ kanal blokeri antidotu, salisilat/MTX idrar alkalinizasyonu, AKIN 2–3 ABH + ağır asidemi (BICAR-ICU), asidozlu hiperkalemi, Lidokain 1:10 tamponlama ve yenidoğan %4,2 güvenliği.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'cyan',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR Ampul & Konsantrasyon',
        value: '10 mL %8,4 = 10 mEq (840 mg)',
        subtext: '1 mL = 1 mEq · ~2.000 mOsm/L',
        tooltip: 'Her 10 mL %8,4 ampul 10 mEq (230 mg) Na⁺ ve 10 mEq HCO₃⁻ içerir; izotonik infüzyon SF ile DEĞİL D5W ile (150 mEq + 850 mL D5W) hazırlanır!',
        colorClass: 'text-cyan-700 dark:text-cyan-300',
        bgClass: 'bg-cyan-500/10',
        borderClass: 'border-cyan-500/30'
      },
      {
        label: 'TCA / Na⁺ Blokeri & Salisilat',
        value: '1–2 mEq/kg IV → 150 mEq / D5W',
        subtext: 'TCA pH 7,45–7,55 · İdrar pH 7,5–8',
        tooltip: 'QRS >100 ms TCA/Na⁺ kanal blokeri zehirlenmesinde 1. basamak antidot; idrar alkalinizasyonunda K⁺ 4,0–4,5 tutulmazsa paradoksal asidüri gelişir!',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Ağır Asidoz (BICAR-ICU)',
        value: 'pH ≤7,20 + AKIN 2–3 ABH',
        subtext: 'İlk %50 Açık (4–8 sa) · pH ≥7,30',
        tooltip: 'BICAR-ICU (Lancet 2018): AKIN 2–3 ABH alt grubunda mortalite ve RRT azalır; rutin KPR (AHA 2020), pH ≥7,0 DKA ve CIN (PRESERVE 2018) için önerilmez',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Kırmızı Çizgiler (Y-Site & YD)',
        value: 'Ca²⁺ Çöker · Katekolamin Bozulur',
        subtext: 'Yenidoğan: Zorunlu %4,2 (1:1)',
        tooltip: 'Kalsiyumla anında CaCO₃ çökeltisi, Adrenalin/Noradrenalin ile inaktivasyon! Yenidoğanda %8,4 hızlı puşe İVH yapar → 1:1 steril su ile %4,2 hazırla',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      }
    ]
  },
  {
    id: 'paracetamol',
    category: 'medications',
    categories: ['medications', 'analgesics', 'antipyretics'],
    categoryLabel: 'Analjezik & Antipiretik (Non-Opioid · IV / PO)',
    badge: 'Parol® / Perfalgan® 10 mg/mL · ERAS / HEAT / NAC',
    title: 'Parasetamol / Asetaminofen (Parol® · Perfalgan® · Partemol®)',
    shortDesc: 'Santral POX/AM404 etkili temel analjezik ve antipiretik; ERAS multimodal opioid-tasarruflu analjezi, <50 kg & KC risk tavanları, pediatrik 10× mg/mL hata koruması, YBÜ IV hipotansiyon uyarısı ve 2-torbalı SNAP / 3-torbalı NAC antidot hesaplayıcısı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'teal',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'Erişkin IV (≥50 kg vs <50 kg)',
        value: '1000 mg q6sa (Maks 4 g/gün)',
        subtext: '<50 kg: 15 mg/kg · Riskli: ≤2 g',
        tooltip: '100 mL (10 mg/mL) şişe ≥15 dk IV infüze edilir; <50 kg erişkinde 15 mg/kg (maks 60 mg/kg/gün), alkolizm/malnütrisyon/Child A–B’de ≤2 g/gün!',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Pediatri 10× Hata Koruması',
        value: '10 mg/mL → Ayrı Enjektör!',
        subtext: '≥2y: 15 · YD: 7,5 mg/kg IV',
        tooltip: '1000 mg / 100 mL şişeyi ASLA doğrudan çocuğa takma — hesaplanan mL ayrı enjektöre çekilerek 15 dk infüze edilir (150 mg = 15 mL!)',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Organ & Gebelik Güvenliği',
        value: 'KBY · Gebelik · Hemostaz 1. Tercih',
        subtext: 'Child-Pugh C’de IV KONTRENDİKE',
        tooltip: 'Trombosit, GİS ve renal prostaglandinleri bozmaz; ancak ağır/aktif karaciğer yetmezliğinde IV parasetamol kontrendikedir',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      },
      {
        label: 'YBÜ Hipotansiyon & Antidot',
        value: 'MAP ↓ Riski · Antidot: NAC',
        subtext: '2-Torba SNAP (200→100 mg/kg)',
        tooltip: 'Kritik/septik hastada IV infüzyondan 15–60 dk sonra MAP −10–15 mmHg düşebilir; aşırı dozda ilk 8 saatte N-Asetilsistein hayat kurtarıcıdır',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      }
    ]
  },
  {
    id: 'ibuprofen',
    category: 'medications',
    categories: ['medications', 'analgesics', 'antipyretics'],
    categoryLabel: 'NSAİİ · Analjezik, Antipiretik & Antiinflamatuar (IV / PO)',
    badge: 'İntrafen® 400–800 mg IV · Brufen® · Dolven® · Pedea®',
    title: 'İbuprofen (İntrafen® IV · Brufen® · Dolven® · Pedea®)',
    shortDesc: 'Non-selektif COX-1/COX-2 inhibitörü NSAİİ; perioperatif multimodal analjezi, ateş, akut perikardit (ESC), gut, pediatrik (≥6 ay) ve preterm PDA kapatma (Pedea® 10–5–5 mg/kg), 100 mg/mL seyreltme tuzağı (≤4 mg/mL · ≥30 dk), Aspirin zamanlama & Triple Whammy denetleyici.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'TR IV Seyreltme & Süre',
        value: '≤4 mg/mL · ≥30 dk İV',
        subtext: '100 mg/mL konsantreyi ASLA direkt verme!',
        tooltip: 'İntrafen® 400/800 mg (100 mg/mL) konsantre flakonlar mutlaka ≥100 mL (400 mg) veya ≥200 mL (800 mg) %0,9 NaCl / %5 Dekstroz ile ≤4 mg/mL olacak şekilde seyreltilip ≥30 dk infüze edilir (hazır 4 mg/mL torbalar hariç).',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Erişkin & ESC Perikardit',
        value: '400–600 mg q6–8sa',
        subtext: 'Analjezik tavan ~400 mg · Maks 3200 mg/gün',
        tooltip: 'Akut ağrı/ateşte 400 mg (tavan etki) q6sa; akut perikarditte ESC kılavuzuna göre 600 mg q8sa + kolşisin + PPI; perioperatif hidrasyonu sağla.',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Pediatri (≥6 Ay) & PDA',
        value: '5–10 mg/kg q6–8sa · PDA 10–5–5',
        subtext: '<6 ay rutin analjezi/ateş YOK',
        tooltip: 'Pediatride 5–10 mg/kg (tek maks 400 mg, günlük maks 40 mg/kg veya 2400 mg). Preterm PDA kapatmada Pedea® 5 mg/mL: 1. gün 10 mg/kg, 2. ve 3. gün 5 mg/kg IV (24 saat arayla, 15 dk infüzyon).',
        colorClass: 'text-indigo-700 dark:text-indigo-300',
        bgClass: 'bg-indigo-500/10',
        borderClass: 'border-indigo-500/30'
      },
      {
        label: 'Kırmızı Çizgiler & Etkileşim',
        value: 'CABG · ≥20/30 hf · Triple Whammy',
        subtext: 'Aspirin’den ≥30–60 dk SONRA ver!',
        tooltip: 'CABG perioperatif dönemde FDA Kara Kutu kontrendike; gebelik ≥20 hf oligohidramnios / ≥30 hf PDA kapanması; ACEi/ARB + Diüretik + NSAİİ böbrek hasarı; düşük doz Aspirin’den önce verilirse COX-1 blokajı antiagregan etkiyi bozar.',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      }
    ]
  },
  {
    id: 'metamizole',
    category: 'medications',
    categories: ['medications', 'analgesics', 'antipyretics'],
    categoryLabel: 'Pirazolon · Analjezik, Antipiretik & Spazmolitik (IV / PO)',
    badge: 'Novalgin® 1 g/2 mL IV · Andolor® · Adepiron® · EMA PRAC 2024',
    title: 'Metamizol Sodyum / Dipiron (Novalgin® · Andolor® · Adepiron®)',
    shortDesc: 'Güçlü santral/periferik non-opioid analjezik, antipiretik ve spazmolitik; perioperatif multimodal analjezi, renal/biliyer kolik, dirençli ateş, 15–30 dk yavaş IV hipotansiyon koruması, pediatrik damla (25 mg/damla)/IV hesabı ve EMA PRAC 2024 agranülositoz & DILI triyajı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'Yavaş IV İnfüzyon (Hipotansiyon!)',
        value: '500–1000 mg · ≥15–30 dk IV',
        subtext: 'Hızlı puşe YASAK (≤1 mL/dk) · Maks 4 g/gün',
        tooltip: 'Novalgin® 1 g/2 mL (500 mg/mL) ampulü 50–100 mL SF/%5D içinde 15–30 dk yavaş infüze edin; hasta supin ve KB izlemli olmalıdır — hızlı IV puşe ciddi vazodilatatör şok tetikler!',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Spazmolitik & Düşük GİS Riski',
        value: 'Kolik & Visseral Ağrı 1. Tercih',
        subtext: 'Parasetamol ile sinerjik kombine',
        tooltip: 'Renal/biliyer kolik ve postoperatif visseral ağrıda düz kas spazmolizi sağlar; klasik NSAİİ’lere göre GİS ülser/kanama ve perioperatif ABH riski belirgin düşüktür.',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Pediatri (EMA 2018)',
        value: '8–16 mg/kg q6–8sa (≥3 Ay)',
        subtext: '<1 yaş IV YASAK · Damla 25 mg/damla',
        tooltip: '<3 ay (<5 kg) tüm yollar kontrendike; 3–11 ay (<9 kg) IV kontrendike (sadece PO damla/şurup); ≥1 yaşta 500 mg/mL ampulden hassas çekilip 25–50 mL SF içinde ≥20 dk infüze edilir.',
        colorClass: 'text-indigo-700 dark:text-indigo-300',
        bgClass: 'bg-indigo-500/10',
        borderClass: 'border-indigo-500/30'
      },
      {
        label: 'EMA PRAC 2024 Agranülositoz & DILI',
        value: 'Ateş / Boğaz Ağrısı / Ülser → KES!',
        subtext: '3. Trimester & Aspirin (<30 dk) Uyarı',
        tooltip: 'Agranülositoz dozdan/süreden bağımsızdır — uyarı bulgusu çıkarsa derhal kesip acil CBC (ANC) alın! Gebelik 3. trimesterde yasak; düşük doz Aspirin’den ≥30 dk SONRA verin.',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      }
    ]
  },
  {
    id: 'tenoxicam',
    category: 'medications',
    categories: ['medications', 'analgesics'],
    categoryLabel: 'Oksikam NSAİİ · Uzun Etkili Analjezik & Antiinflamatuar (IV / IM / PO)',
    badge: 'Oksamen-L® · Tilcotil® 20 mg · q24sa · t½ ~72 sa',
    title: 'Tenoksikam (Oksamen-L® · Tilcotil® · Tenoktil® 20 mg)',
    shortDesc: 'Ultra-uzun yarı ömürlü (~72 saat) oksikam NSAİİ; ameliyathanede tek doz 20 mg IV multimodal analjezi, osteoartrit/RA/gut, 2 mL WFI sulandırma & yavaş IV bolus kuralı, 72sa birikim/washout simülatörü, Triple Whammy, AGS Beers & OR analjezik kıyaslayıcı.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'Standart Doz & IV Kuralı',
        value: '20 mg q24sa · ≥15–30 sn IV',
        subtext: 'ASLA q8/q12sa verme · Sürekli inf. YASAK',
        tooltip: '20 mg sarı liyofilize flakon yalnızca kutudaki 2 mL steril enjeksiyonluk su ile sulandırılıp HEMEN ≥15–30 sn yavaş IV bolus veya derin IM uygulanır; parenteral maks 1–2 gün!',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Ultra-Uzun Yarı Ömür (PK)',
        value: 't½ ≈ 72 Saat (~3 Gün)',
        subtext: 'Kararlı durum 10–15g · >%99 Albumin',
        tooltip: 'Tam eliminasyon ~12–15 gün sürer ve hemodiyaliz/CRRT ile temizlenmez; serviste aynı gün başka NSAİİ eklenmemesine (çift NSAİİ!) dikkat edin.',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Akut Gut & PO Eşdeğerlik',
        value: 'Gut: 40 mg ×2g → 20 mg ×5g',
        subtext: 'PO biyoyararlanım ~%100 · <18y YOK',
        tooltip: 'Oral emilimi ~%100 olduğundan oral alabilen hastada IV forma üstünlüğü yoktur; <18 yaş pediatride önerilmez.',
        colorClass: 'text-indigo-700 dark:text-indigo-300',
        bgClass: 'bg-indigo-500/10',
        borderClass: 'border-indigo-500/30'
      },
      {
        label: 'Oksikam Kırmızı Çizgileri',
        value: '>65y · KBY · CABG · SJS/TEN',
        subtext: 'Emzirme & 3. Trimester & Çift NSAİİ YASAK',
        tooltip: 'Oksikam sınıfı yüksek üst GİS kanama ve SJS/TEN riski taşır; >65 yaşta (AGS Beers 2023), KBY’de, emzirmede ve Triple Whammy’de kaçının; riskli hastada Pantoprazol 40 mg/gün ekleyin.',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      }
    ]
  },
  {
    id: 'aspirin',
    category: 'medications',
    categories: ['medications', 'antithrombotics', 'analgesics', 'antipyretics'],
    categoryLabel: 'Antitrombotik (Antiplatelet) · Analjezik & Antipiretik (PO)',
    badge: 'Coraspin® · Ecopirin® 81–300 mg · ESC 2022/2023 · ASRA 2018 · EXTRIP',
    title: 'Asetilsalisilik Asit / Aspirin (Coraspin® · Ecopirin® · Aspirin®)',
    shortDesc: 'Geri dönüşsüz trombosit COX-1 inhibitörü (7–10 gün etki); AKS 150–300 mg çiğneme yüklemesi, 75–100 mg sekonder koruma, ASPRE preeklampsi (100–150 mg/gece), ESC 2022 & ASRA 2018 perioperatif/nöraksiyel karar motoru, Reye sendromu ve salisilat toksisitesi (NaHCO₃ / EXTRIP HD).',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'AKS / İnme Yükleme & İdame',
        value: '150–300 mg ÇİĞNE → 100 mg/gün',
        subtext: 'Enterik tableti AKS’de bütün YUTMA!',
        tooltip: 'STEMI/NSTEMI’de non-enterik 150–300 mg çiğnenerek 15–30 dk’da etki eder; akut inmede tPA sonrası 24 saat dolmadan ASA başlanmaz!',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Perioperatif & ASRA 2018',
        value: 'Nöraksiyel & KABG: DEVAM',
        subtext: 'Primer koruma (POISE-2): 7g önce KES',
        tooltip: 'İzole düşük doz ASA (75–100 mg) spinal/epidural blok için kontrendike değildir; sekonder KAH/stent ve KABG’de sürdürülür!',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Preeklampsi & Perikardit',
        value: '100–150 mg Gece (12–36 hf)',
        subtext: 'Perikardit: 750–1000 mg q8sa + PPI',
        tooltip: 'ASPRE / ACOG: Yüksek riskli gebelikte düşük doz ASA güvenlidir ve preeklampsiyi >%60 azaltır; yüksek doz 3. trimesterde yasaktır!',
        colorClass: 'text-indigo-700 dark:text-indigo-300',
        bgClass: 'bg-indigo-500/10',
        borderClass: 'border-indigo-500/30'
      },
      {
        label: 'Reye · COX-1 · Toksisite',
        value: '<18y Reye · NaHCO₃ / EXTRIP HD',
        subtext: 'İbuprofen/Metamizol ≥30–60 dk SONRA',
        tooltip: '<16–18 yaş viral ateşte Reye sendromu nedeniyle yasak; salisilat zehirlenmesinde gereksiz entübasyondan kaçın, IV NaHCO₃ + HD uygula!',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      }
    ]
  },
  {
    id: 'clopidogrel',
    category: 'medications',
    categories: ['medications', 'antithrombotics'],
    categoryLabel: 'Antitrombotik · Geri Dönüşsüz P2Y₁₂ İnhibitörü (Tiyenopiridin · PO)',
    badge: 'Plavix® · Pingel® · Karum® 75 mg · CYP2C19 · ASRA 5–7g',
    title: 'Klopidogrel (Plavix® · Pingel® · Karum® · Planor® 75 mg)',
    shortDesc: 'İki basamaklı CYP2C19 ön-ilacı P2Y₁₂ antiplatelet; AKS/PCI 600 mg, STEMI fibrinoliz (>75y yükleme yok), minör inme/TIA 21 gün DAPT, AF+PCI (DOAC ile 1. tercih), ASRA 5–7g kesme & acil trombosit transfüzyonu (>4–6 sa), Omeprazol vs Pantoprazol & P2Y₁₂ kıyaslama.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'Yükleme & İdame (ESC 2023)',
        value: '300–600 mg → 75 mg/gün',
        subtext: 'Fibrinoliz >75y: Yükleme YOK!',
        tooltip: 'PCI/HBR AKS’de 600 mg yükleme (2–4 sa etki); STEMI fibrinolizinde ≤75 yaş 300 mg, >75 yaş yüklemesiz 75 mg/gün; minör inme/TIA’da 21 gün DAPT!',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Cerrahi & ASRA 2018 Kesme',
        value: 'Cerrahi 5g · Nöraksiyel 5–7g',
        subtext: 'Taze stentte (<1 ay) ERTELE!',
        tooltip: 'Spinal/epidural ponksiyon ve derin blok için 5–7 gün, elektif cerrahi/KABG için 5 gün önceden kesilir (Aspirin 75–100 mg sürdürülür!).',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'CYP2C19 & Doğru PPI',
        value: 'Pantoprazol ✓ · Omeprazol ✕',
        subtext: 'Repaglinid (CYP2C8) = Ağır Hipoglisemi',
        tooltip: 'Omeprazol/Esomeprazol CYP2C19’u bloke ederek stent trombozu riskini artırır — DAPT’ta daima Pantoprazol 40 mg/gün seçin!',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Acil Kanama & Özel Roller',
        value: '2 Ü Aferez Plt (>4–6 sa)',
        subtext: 'AF+DOAC 1. P2Y₁₂ · TTP (İlk 2 hf)',
        tooltip: 'Aktif metabolit plazmada ~30 dk’da temizlendiği için son dozdan ≥4–6 sa sonra verilen trombosit transfüzyonu etkindir (Tikagrelordan farkı!).',
        colorClass: 'text-indigo-700 dark:text-indigo-300',
        bgClass: 'bg-indigo-500/10',
        borderClass: 'border-indigo-500/30'
      }
    ]
  },
  {
    id: 'prasugrel',
    category: 'medications',
    categories: ['medications', 'antithrombotics'],
    categoryLabel: 'Antitrombotik · 3. Kuşak Geri Dönüşsüz P2Y₁₂ İnhibitörü (PO)',
    badge: 'Effient® · Prasugel® 10/5 mg · ISAR-REACT 5 · ASRA 7–10g',
    title: 'Prasugrel (Effient® · Efient® · Prasugel® · Prensor®)',
    shortDesc: 'Hızlı 1-basamaklı CYP3A4/2B6 aktivasyonlu (CYP2C19 & PPI bağımsız) geri dönüşsüz P2Y₁₂ antiplatelet; PCI’ya giden NSTE-ACS’de ESC 2023 tercih ajanı (60→10 mg, <60 kg/≥75y: 5 mg), inme/TIA mutlak kontrendike, anjiyo öncesi yasak (ACCOAST), cerrahi/KABG 7g & ASRA 7–10g kesme.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'PCI Yükleme & Doz Azaltımı',
        value: '60 mg → 10 mg q24sa',
        subtext: '<60 kg veya seçilmiş ≥75y: 5 mg!',
        tooltip: 'ISAR-REACT 5 / ESC 2023: Anjiyo sonrası PCI kararıyla 60 mg yükleme (30–60 dk etki), ≥60 kg ve <75 yaşta 10 mg/gün; <60 kg’da mutlaka 5 mg/gün!',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: '3 Mutlak Kırmızı Çizgi',
        value: 'İnme/TIA · Anjiyo Öncesi YASAK',
        subtext: 'Fibrinoliz & AF+DOAC’ta KULLANMA!',
        tooltip: 'Geçirilmiş inme/TIA’da FDA Kutu Uyarısı MUTLAK KONTRENDİKE (TRITON-TIMI 38); NSTE-ACS’de anjiyografi öncesi ön-tedavi ESC Sınıf III ZARAR (ACCOAST)!',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'En Uzun Kesme Süresi!',
        value: 'Cerrahi/KABG 7g · ASRA 7–10g',
        subtext: 'KABG <7g = 4× Majör Kanama!',
        tooltip: 'Oral P2Y₁₂’ler içinde en uzun kesme süresi gerekir: elektif cerrahi/KABG ≥7 gün, spinal/epidural blok 7–10 gün önceden kesilir!',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'CYP2C19 Bağımsız & Acil Plt',
        value: 'PPI Etkileşimsiz · 2 Ü Plt (>6 sa)',
        subtext: 'Dispne/bradikardi YOK · Günde 1×',
        tooltip: 'Omeprazol/CYP2C19 polimorfizminden etkilenmez; acil kanamada son dozdan ≥4–6 sa sonra 2 ünite aferez trombosit etkindir.',
        colorClass: 'text-indigo-700 dark:text-indigo-300',
        bgClass: 'bg-indigo-500/10',
        borderClass: 'border-indigo-500/30'
      }
    ]
  },
  {
    id: 'ticagrelor',
    category: 'medications',
    categories: ['medications', 'antithrombotics'],
    categoryLabel: 'Antitrombotik · Doğrudan Geri Dönüşlü P2Y₁₂ İnhibitörü (PO)',
    badge: 'Brilinta® · Tikagrel® 90/60 mg · ASA ≤100 mg · Cerrahi 3–5g',
    title: 'Tikagrelor (Brilinta® · Brilique® · Tikagrel® · Tikalor®)',
    shortDesc: 'Doğrudan aktif, geri dönüşlü P2Y₁₂ antiplatelet (CYP2C19 & PPI bağımsız); AKS 180→90 mg q12sa (PLATO), >12 ay 60 mg (PEGASUS), 3. ay monoterapi (TWILIGHT), ASA ≤100 mg kilidi, cerrahi 3–5g / ASRA 5–7g, acil kanamada trombosit etkisizliği (CytoSorb®), CYP3A4 & adenozin dispnesi.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'AKS & >12 Ay (Günde 2×!)',
        value: '180 → 90 mg q12sa',
        subtext: '>12 ay PEGASUS: 60 mg · ASA ≤100 mg!',
        tooltip: 'FDA Kutu Uyarısı: Eşzamanlı Aspirin idame dozu KESİNLİKLE 75–100 mg/gün olmalıdır (>100 mg etkinliği azaltır)! Medikal AKS & iskemik inmede de kullanılabilir.',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Cerrahi & ASRA 2018 · Acil Plt!',
        value: 'Cerrahi 3–5g · ASRA 5–7g',
        subtext: 'Acil Plt ETKİSİZ (<24sa · CytoSorb®!)',
        tooltip: 'Geri dönüşlü olduğundan cerrahi öncesi 3–5 gün kesmek yeterlidir; ancak serbest dolaştığı için ilk 24 saatte trombosit transfüzyonu ETKİSİZDİR (TXA + KPB’de CytoSorb®)!',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'CYP3A4 & İKK Kırmızı Çizgileri',
        value: 'İKK · CYP3A4 İnh. YASAK',
        subtext: 'Simvastatin >40 mg & Child-Pugh C ✕',
        tooltip: 'Geçmiş İKK, Child-Pugh C ve güçlü CYP3A4 inhibitörleri (Klaritromisin, Vorikonazol, Paxlovid) mutlak kontrendikedir; Simvastatin >40 mg rabdomiyoliz yapar!',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'ENT-1 Adenozin Etkileri',
        value: 'Dispne (~%14) · Bradikardi',
        subtext: 'SpO₂ normal · Hiperürisemi / Gut',
        tooltip: 'Adenozin artışı ~%14–15 hastada normal SpO₂ ile benign dispne ve erken noktürnal ventriküler duraklamalar yapabilir; tolere edilemezse 24 sa sonra Prasugrel/Klopidogrele geçilir.',
        colorClass: 'text-indigo-700 dark:text-indigo-300',
        bgClass: 'bg-indigo-500/10',
        borderClass: 'border-indigo-500/30'
      }
    ]
  },
  {
    id: 'heparin',
    category: 'medications',
    categories: ['medications', 'antithrombotics'],
    categoryLabel: 'Antitrombotik · Parenteral Antikoagülan (İndirekt FIIa/FXa · IV / SC)',
    badge: 'ISMP High-Alert · Nevparin® 25.000 IU / 5 mL · Protamin · HIT 4T',
    title: 'Standart Heparin / UFH (Nevparin® · Vasparin® · Koparin®)',
    shortDesc: 'AT-III aracılı 1:1 FIIa/FXa inhibitörü; VTE (80/18 Raschke), AKS (60/12), KPB (300–400 IU/kg · ACT ≥480), vasküler klemp, KBY/ABH 1. tercih SC profilaksi, zaman bazlı Protamin antidot hesaplayıcısı, HIT 4T skoru ve ASRA 2018 nöraksiyel rehberi.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'VTE / AKS & KPB / Vasküler',
        value: 'VTE 80/18 · KPB 300–400 IU/kg',
        subtext: 'AKS 60/12 (4.000 / 1.000 tavan) · SC 5.000',
        tooltip: 'VTE: 80 IU/kg bolus → 18 IU/kg/sa (aPTT 1,5–2,5×); AKS: 60 IU/kg (maks 4.000) → 12 IU/kg/sa (maks 1.000); KPB: 300–400 IU/kg (ACT ≥480 sn).',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: '%100 Antidot: Protamin Sülfat',
        value: '1 mg / 100 IU · ≤5 mg/dk IV',
        subtext: 'Non-KPB maks 50 mg · ≥10–15 dk yavaş!',
        tooltip: 'Hızlı Protamin puşesi hipotansiyon, anafilaksi ve ani pulmoner hipertansiyon/RV yetmezliği (Tip III) tetikler; bolustan geçen süreye göre doz azaltılır!',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'KBY/ABH & Gebelik Avantajı',
        value: 'eGFR <30 1. Tercih · Plasenta ✕',
        subtext: 'Diyalizlenmez · 36. hf doğum geçişi',
        tooltip: 'DMAH’tan farklı olarak ağır böbrek yetmezliğinde birikmez, Protaminle anında nötralize olur, plasentaya ve anne sütüne geçmez!',
        colorClass: 'text-indigo-700 dark:text-indigo-300',
        bgClass: 'bg-indigo-500/10',
        borderClass: 'border-indigo-500/30'
      },
      {
        label: 'HIT Tip II (4T) & ASRA 2018',
        value: '4T ≥4 → KES · ASRA 4–6 sa + aPTT',
        subtext: '5.000 IU/mL flakonu ASLA flush yapma!',
        tooltip: 'HIT’te DMAH, erken Varfarin (<150.000 Plt) ve profilaktik trombosit YASAK! ASRA: Terapötik IV 4–6 sa kes + normal aPTT; intraop vasküler heparin ponksiyondan ≥1 sa sonra!',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      }
    ]
  },
  {
    id: 'enoxaparin',
    category: 'medications',
    categories: ['medications', 'antithrombotics'],
    categoryLabel: 'Antitrombotik · Düşük Molekül Ağırlıklı Heparin (DMAH · Anti-Xa 4:1)',
    badge: 'Clexane® · Oksapar® 0,2–1,0 mL · ASRA 12/24 sa · CrCl <30 Azalt',
    title: 'Enoksaparin Sodyum / DMAH (Clexane® · Oksapar® · Enoksa®)',
    shortDesc: 'Seçici Anti-Xa DMAH (1 mg = 100 IU); VTE profilaksi (40 mg q24sa) ve tedavi (1 mg/kg q12sa), STEMI fibrinolizi (≥75y IV bolus yok), CrCl 15–29 q24sa azaltımı / <15 UFH, ASRA 2018 12/24 sa nöraksiyel rehberi, ~%60 Protamin kısmi reversal & UFH vs DMAH kıyaslama.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'Profilaksi & Tedavi (CrCl ≥30)',
        value: '40 mg q24sa · 1 mg/kg q12sa',
        subtext: 'Obez ≥120 kg prof: 40 mg q12sa · 0,1 mL = 10 mg',
        tooltip: '1 mg = 100 Anti-Xa IU = 0,01 mL; hazır enjektördeki hava kabarcığını çıkarmadan karın duvarına derin SC uygulanır (IM yasak!).',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'ASRA 2018 Nöraksiyel Kuralı',
        value: 'Prof: 12 sa · Tedavi: 24 sa',
        subtext: 'Kateter çekimi +4 sa · Kateterde q12sa ✕',
        tooltip: 'Profilaktik (≤40 mg q24sa) ponksiyon ve kateter çekiminden 12 saat, terapötik 24 saat önce kesilir; kalıcı epidural kateterde q12sa/terapötik DMAH YASAK!',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Böbrek (CrCl <30) & STEMI ≥75y',
        value: 'CrCl 15–29: q24sa · <15: UFH!',
        subtext: 'STEMI ≥75y: IV bolus YOK · 0,75 mg/kg',
        tooltip: 'Renal atılımlıdır ve diyalizlenmez! CrCl 15–29’da profilaksi 20 mg q24sa, tedavi 1 mg/kg q24sa; CrCl <15 / ABH’de UFH seç!',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Protamin (~%60) & Gebelik',
        value: 'Protamin %60 · 4.sa Anti-Xa',
        subtext: 'aPTT güvenilmez · Gebelik 1. tercih',
        tooltip: 'Protamin Anti-Xa’yı yalnızca ~%60 nötralize eder (≤8 sa: 1 mg/mg); plasentaya ve anne sütüne geçmez (36. hf sonrası doğum/epidural için UFH’ye geçiş).',
        colorClass: 'text-indigo-700 dark:text-indigo-300',
        bgClass: 'bg-indigo-500/10',
        borderClass: 'border-indigo-500/30'
      }
    ]
  },
  {
    id: 'fondaparinux',
    category: 'medications',
    categories: ['medications', 'antithrombotics'],
    categoryLabel: 'Antitrombotik · Selektif Faktör Xa İnhibitörü (Sentetik Pentasakkarit)',
    badge: 'Arixtra® 2,5 / 7,5 mg · t½ 17–21 sa · CrCl <30 YASAK · Protamin %0',
    title: 'Fondaparinuks Sodyum (Arixtra® 2,5 mg · 7,5 mg)',
    shortDesc: 'Saf Anti-Xa sentetik pentasakkarit (anti-IIa = 0); VTE profilaksi (2,5 mg ≥6–8 sa postop), kilo basamaklı DVT/PE (5/7,5/10 mg q24sa), NSTE-AKS (OASIS-5 + PKG’de zorunlu IV UFH 70–85 IU/kg), SVT (CALISTO 45g), stabil HIT (ASH 2018), ESAIC/ASRA 36–42 sa / 3–4g nöraksiyel & rFVIIa kurtarma.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'cyan',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'Günde Tek Doz (t½ 17–21 sa)',
        value: 'Prof: 2,5 mg · DVT/PE: 5 / 7,5 / 10 mg',
        subtext: 'Postop EN ERKEN 6–8. saat · <50 kg prof. ✕',
        tooltip: 'VTE profilaksisi 2,5 mg SC q24sa (hemostazdan ≥6–8 sa sonra, <50 kg’da FDA kontrendike); DVT/PE kilo basamaklı (<50 kg: 5 mg, 50–100: 7,5 mg, >100: 10 mg).',
        colorClass: 'text-cyan-700 dark:text-cyan-300',
        bgClass: 'bg-cyan-500/10',
        borderClass: 'border-cyan-500/30'
      },
      {
        label: 'Renal & Antidot Kırmızı Çizgisi',
        value: 'CrCl <30 YASAK · Protamin %0',
        subtext: 'HD ~%20 · Masif kanama: rFVIIa / aPCC',
        tooltip: '%100’e yakın değişmeden böbrekten atılır; CrCl <30 mL/dk ve diyalizde mutlak kontrendike! Protamin etkisizdir (%0); kurtarma için rFVIIa (90 mcg/kg) veya aPCC düşünülür.',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'NSTE-AKS (OASIS-5) & PKG Kuralı',
        value: '2,5 mg q24sa + PKG’de IV UFH!',
        subtext: 'PKG: 70–85 IU/kg UFH · STEMI pPKG ✕',
        tooltip: 'OASIS-5: NSTE-AKS’de majör kanamayı yarıya indirir; ancak PKG sırasında kateter trombozunu önlemek için tam doz IV UFH (70–85 IU/kg) eklemek ZORUNLUDUR!',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Nöraksiyel (ESAIC) & HIT Rolü',
        value: '36–42 sa / 3–4g · HIT Güvenli',
        subtext: 'Epidural kateter ✕ · ASH 2018 HIT',
        tooltip: 'En uzun nöraksiyel bekleme (profilaksi 36–42 sa, tedavi 72–96 sa; kalıcı epidural kateter YASAK). Anti-PF4 çapraz reaksiyonu yapmadığı için stabil HIT’te (CrCl ≥30) kullanılır.',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      }
    ]
  },
  {
    id: 'warfarin',
    category: 'medications',
    categories: ['medications', 'antithrombotics'],
    categoryLabel: 'Antitrombotik · Oral Vitamin K Antagonisti (VKA · VKORC1)',
    badge: 'Coumadin® · Orfarin® · INR 2–3 / 2,5–3,5 · 4F-PCC + IV K1',
    title: 'Varfarin Sodyum (Coumadin® 5/10 mg · Orfarin® 5 mg)',
    shortDesc: 'Oral VKORC1 inhibitörü (Faktör II, VII, IX, X & Protein C/S); mekanik kalp kapağı, mitral darlık ve APS altın standardı; 4F-PCC (25/35/50 IU/kg) + IV K1 Vitamini reversal, BRIDGE/CHEST 2022 perioperatif köprüleme, ASRA nöraksiyel INR ≤1,4 & CYP2C9 etkileşim rehberi.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'Hedef INR & Başlangıç',
        value: '2,0–3,0 · Mitral 2,5–3,5',
        subtext: 'Başlangıç 5 mg (yaşlı 2,5 mg) · Tam etki 5–7g',
        tooltip: 'Yükleme dozu verilmez! Akut VTE’de en az 5 gün parenteral antikoagülanla köprülenip ardışık 2 gün INR ≥2,0 olunca kesilir.',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Acil Reversal (ACC 2020)',
        value: '4F-PCC 25–50 IU/kg + IV K1',
        subtext: 'IV K1 5–10 mg ≥30 dk inf. (Rebound önle!)',
        tooltip: 'Majör/İKK kanamada 1. tercih 4F-PCC (INR 2–<4: 25 · 4–6: 35 · >6: 50 IU/kg) + mutlaka 5–10 mg IV K1 vitamini (FVII ömrü 6 sa!).',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Perioperatif & Nöraksiyel',
        value: '5 Gün Kes · INR ≤1,4',
        subtext: 'Düşük risk AF: Köprüleme YOK (BRIDGE)',
        tooltip: 'BRIDGE Trial / CHEST 2022: Düşük-orta risk AF’de köprüleme kanamayı 3 kat artırır; yalnızca mekanik mitral, son 3 ay VTE/inme ve APS’de köprüle! ASRA: Blok INR ≤1,4, kateter çekimi <1,5.',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'Gebelik, Laktasyon & Renal',
        value: 'Gebelik ✕ · Emzirme ✓',
        subtext: 'IHD’de doz ayarı yok · Kalsifilaksi uyarısı',
        tooltip: '6–12. haftalarda teratojen (Fetal Varfarin Sendromu); anne sütüne GEÇMEZ (emzirme tamamen güvenli). Hemodiyalizle temizlenmez.',
        colorClass: 'text-indigo-700 dark:text-indigo-300',
        bgClass: 'bg-indigo-500/10',
        borderClass: 'border-indigo-500/30'
      }
    ]
  },
  {
    id: 'apixaban',
    category: 'medications',
    categories: ['medications', 'antithrombotics'],
    categoryLabel: 'Antitrombotik · Oral Direkt Faktör Xa İnhibitörü (DOAC)',
    badge: 'Eliquis® 2,5 / 5 mg · ABC (≥2/3) · PAUSE 1–2g · %27 Renal',
    title: 'Apiksaban (Eliquis® 2,5 mg · 5 mg)',
    shortDesc: 'Oral direkt FXa inhibitörü (yemek şartı yok, en düşük %27 renal atılım); NVAF ABC (≥2/3: Yaş ≥80, Kilo ≤60, Cr ≥1,5) doz hesaplayıcısı, Akut DVT/PE (10 mg × 7g → 5 mg), CARAVAGGIO kanser VTE, PAUSE köprülemesiz perioperatif kesme, ASRA 72 sa nöraksiyel & 4F-PCC/Andeksanet reversal.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'cyan',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'NVAF & ABC (≥2/3) Kuralı',
        value: '5 mg q12sa · ≥2/3: 2,5 mg',
        subtext: 'Yaş ≥80 · Kilo ≤60 · Cr ≥1,5 (Tek kriter YETMEZ!)',
        tooltip: 'ARISTOTLE: Standart 5 mg PO q12sa; yalnızca ≥2/3 ABC kriteri veya EMA CrCl 15–29 mL/dk varsa 2,5 mg q12sa! Tek kriterle 2,5 mg vermek inmeyi artırır.',
        colorClass: 'text-sky-700 dark:text-sky-300',
        bgClass: 'bg-sky-500/10',
        borderClass: 'border-sky-500/30'
      },
      {
        label: 'Akut DVT/PE & Kanser VTE',
        value: '10 mg × 7g → 5 mg q12sa',
        subtext: 'Heparin ön tedavisi YOK · Uzatma 2,5 mg q12sa',
        tooltip: 'AMPLIFY & CARAVAGGIO: İlk 7 gün 10 mg q12sa, sonra 5 mg q12sa (NVAF ABC azaltımı VTE’de geçerli değildir!). ≥6 ay sonrası sekonder profilaksi 2,5 mg q12sa.',
        colorClass: 'text-emerald-700 dark:text-emerald-300',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'border-emerald-500/30'
      },
      {
        label: 'PAUSE & ASRA Nöraksiyel',
        value: 'Cerrahi 1–2g · Blok 72 sa',
        subtext: 'Perioperatif köprüleme YOK · Kateter ✕',
        tooltip: 'PAUSE: Düşük risk cerrahi 1 gün, yüksek risk 2 gün kes (köprüleme yapılmaz!). ASRA/ESAIC: Terapötik blok öncesi 72 saat bekle; normal PT/aPTT ilacı dışlamaz!',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      },
      {
        label: 'Acil Reversal & Renal (%27)',
        value: '4F-PCC 50 IU/kg / Andeksanet',
        subtext: 'Protamin & K1 %0 · Mekanik kapak ✕',
        tooltip: 'Majör kanamada Andeksanet Alfa veya TR 1. basamak 4F-PCC (50 IU/kg / sabit 2.000 IU) + ≤4 sa aktif kömür 50 g. Mekanik kapak, mitral darlık ve APS’de kontrendike!',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      }
    ]
  },
  {
    id: 'rivaroxaban',
    category: 'medications',
    categories: ['medications', 'antithrombotics'],
    categoryLabel: 'Antitrombotik · Oral Direkt Faktör Xa İnhibitörü (DOAC)',
    badge: 'Xarelto® 2,5–20 mg · 15/20 mg TOK! · COMPASS · PAUSE',
    title: 'Rivaroksaban (Xarelto® 2,5 · 10 · 15 · 20 mg)',
    shortDesc: 'Günde tek doz (q24sa) oral direkt FXa inhibitörü; NVAF (20 mg · CrCl <50: 15 mg YEMEKLE!), Akut DVT/PE (15 mg q12sa × 21g → 20 mg), Uzatma (10 mg), COMPASS/VOYAGER KAH-PAH (2,5 mg q12sa + ASA), PAUSE 1–2g kesme, ASRA 72 sa nöraksiyel & 4F-PCC/Andeksanet reversal.',
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: 'rose',
    highlightsHeader: 'Protokol Temel Parametreleri:',
    highlights: [
      {
        label: 'NVAF & Yemek Zorunluluğu',
        value: '20 mg · CrCl <50: 15 mg q24sa',
        subtext: '15 & 20 mg MUTLAKA YEMEKLE! (Aç %66)',
        tooltip: 'ROCKET-AF: Tek azaltım kriteri CrCl <50 mL/dk! 15 mg ve 20 mg tabletler yemekle alınmazsa emilim %39 düşer; 2,5 ve 10 mg aç/tok alınabilir.',
        colorClass: 'text-rose-700 dark:text-rose-300',
        bgClass: 'bg-rose-500/10',
        borderClass: 'border-rose-500/30'
      },
      {
        label: 'Akut VTE & Uzatılmış Profilaksi',
        value: '15 mg q12sa × 21g → 20 mg',
        subtext: 'Uzatma (≥6 ay): 10 mg q24sa · Ortopedi 10 mg',
        tooltip: 'EINSTEIN-DVT/PE: İlk 21 gün 15 mg q12sa, 22. günden itibaren 20 mg q24sa (heparin ön tedavisi yok!). EINSTEIN-CHOICE: 10 mg q24sa.',
        colorClass: 'text-sky-700 dark:text-sky-300',
        bgClass: 'bg-sky-500/10',
        borderClass: 'border-sky-500/30'
      },
      {
        label: 'KAH / PAH (COMPASS & VOYAGER)',
        value: '2,5 mg q12sa + ASA 100 mg',
        subtext: 'Dual Pathway · AF/VTE koruması SAĞLAMAZ!',
        tooltip: 'COMPASS & VOYAGER-PAD: Stabil KAH/PAH ve revaskülarizasyon sonrası MACE −%24, amputasyon −%70! Düşük vasküler doz NVAF/VTE’de kullanılmaz.',
        colorClass: 'text-teal-700 dark:text-teal-300',
        bgClass: 'bg-teal-500/10',
        borderClass: 'border-teal-500/30'
      },
      {
        label: 'PAUSE · ASRA · Reversal',
        value: 'Cerrahi 1–2g · Blok 72 sa',
        subtext: '4F-PCC 50 IU/kg · Child-Pugh B–C ✕',
        tooltip: 'PAUSE: Köprüleme yapılmaz! Terapötik blok öncesi 72 sa bekle; normal PT ilacı dışlamaz! Child-Pugh B–C, mekanik kapak, APS ve jejunostomide kullanılmaz.',
        colorClass: 'text-amber-700 dark:text-amber-300',
        bgClass: 'bg-amber-500/10',
        borderClass: 'border-amber-500/30'
      }
    ]
  },
  ...ALL_ANTIMICROBIALS.map<ProtocolCardItem>((abx) => ({
    id: abx.id,
    category: 'antibiotics',
    categories: ['antibiotics', 'medications'],
    categoryLabel: abx.cardCategoryLabel,
    badge: abx.cardBadge,
    title: abx.cardTitle,
    shortDesc: abx.cardShortDesc,
    status: 'active',
    hasStandaloneHeader: true,
    accentColor: abx.accentColor,
    highlightsHeader: abx.calculator.perioperative.applicable
      ? 'YBÜ & Perioperatif Temel Parametreler:'
      : 'YBÜ & Klinik Temel Parametreler:',
    highlights: abx.cardHighlights
  }))
];

export const TreatmentsWorkspace: React.FC<Props> = ({ isDark, initialProtocolId }) => {
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('medications');
  // null = kartlar galerisi, 'magnesium', 'potassium', 'sodium', 'dexmedetomidine', 'remifentanil', 'fentanyl', etc.
  const [activeProtocolId, setActiveProtocolId] = useState<string | null>(initialProtocolId || null);
  const [mgViewMode, setMgViewMode] = useState<MagnesiumViewMode>('all');

  useEffect(() => {
    if (initialProtocolId !== undefined) {
      setActiveProtocolId(initialProtocolId || null);
    }
  }, [initialProtocolId]);

  useEffect(() => {
    const handleHash = () => {
      const route = parseHashRoute();
      if (route.type === 'tedavi' && route.id) {
        setActiveProtocolId(route.id);
      } else if (route.type === 'arac' && route.id === 'treatments' && !route.subId) {
        setActiveProtocolId(null);
      }
    };
    window.addEventListener('hashchange', handleHash);
    window.addEventListener('popstate', handleHash);
    return () => {
      window.removeEventListener('hashchange', handleHash);
      window.removeEventListener('popstate', handleHash);
    };
  }, []);

  const handleSelectProtocol = (id: string) => {
    setActiveProtocolId(id);
    updateHashRoute('tedavi', id);
  };

  const handleCloseProtocol = () => {
    setActiveProtocolId(null);
    updateHashRoute('arac', 'treatments');
  };

  const getCategoryCount = (cat: TreatmentCategory) => {
    return PROTOCOL_CARDS.filter(card => {
      if (card.categories && card.categories.length > 0) {
        return card.categories.includes(cat);
      }
      return card.category === cat;
    }).length;
  };

  const medCount = getCategoryCount('medications');
  const generalAnestheticsCount = getCategoryCount('general_anesthetics');
  const analgesicsCount = getCategoryCount('analgesics');
  const antipyreticsCount = getCategoryCount('antipyretics');
  const antithromboticsCount = getCategoryCount('antithrombotics');
  const antiarrhythmicsCount = getCategoryCount('antiarrhythmics');
  const antihypertensivesCount = getCategoryCount('antihypertensives');
  const antibioticsCount = getCategoryCount('antibiotics');
  const sedationCount = getCategoryCount('sedation');
  const antidotesCount = getCategoryCount('antidotes');
  const diureticsCount = getCategoryCount('diuretics');
  const electrolyteCount = getCategoryCount('electrolyte');
  const vasoactiveCount = getCategoryCount('vasoactive');
  const hemostasisCount = getCategoryCount('hemostasis');

  const filteredCards = PROTOCOL_CARDS.filter(card => {
    if (card.categories && card.categories.length > 0) {
      return card.categories.includes(activeCategory);
    }
    return card.category === activeCategory;
  });
  const aliasMap: Record<string, string> = {
    magnezyum: 'magnesium',
    mg: 'magnesium',
    mgso4: 'magnesium',
    'magnezyum-sulfat': 'magnesium',
    potasyum: 'potassium',
    kcl: 'potassium',
    'potasyum-klorur': 'potassium',
    sodyum: 'sodium',
    hiponatremi: 'sodium',
    hipernatremi: 'sodium',
    nacl: 'sodium',
    deksmedetomidin: 'dexmedetomidine',
    precedex: 'dexmedetomidine',
    sedodomi: 'dexmedetomidine',
    deksdor: 'dexmedetomidine',
    dexdor: 'dexmedetomidine',
    ultiva: 'remifentanil',
    rentanil: 'remifentanil',
    fentanil: 'fentanyl',
    talinat: 'fentanyl',
    'fentanyl-citrate': 'fentanyl',
    diprivan: 'propofol',
    'propofol-lipuro': 'propofol',
    pofol: 'propofol',
    fresofol: 'propofol',
    dormicum: 'midazolam',
    demizolam: 'midazolam',
    sedozolam: 'midazolam',
    zolamid: 'midazolam',
    lidokain: 'lidocaine',
    aritmal: 'lidocaine',
    jetmonal: 'lidocaine',
    xylocaine: 'lidocaine',
    ketamin: 'ketamine',
    ketalar: 'ketamine',
    noradrenalin: 'norepinephrine',
    adrenalin: 'epinephrine',
    sevofloran: 'sevoflurane',
    desfloran: 'desflurane',
    asetazolamid: 'acetazolamide',
    diazomid: 'acetazolamide',
    furosemid: 'furosemide',
    lasix: 'furosemide',
    desal: 'furosemide',
    atropin: 'atropine',
    'atropin-sulfat': 'atropine',
    efedrin: 'ephedrine',
    'efedrin-hcl': 'ephedrine',
    nalokson: 'naloxone',
    narcan: 'naloxone',
    anexate: 'flumazenil',
    dopamin: 'dopamine',
    dopmin: 'dopamine',
    dopadren: 'dopamine',
    dobutamin: 'dobutamine',
    dobutasel: 'dobutamine',
    dobuthaver: 'dobutamine',
    milrinon: 'milrinone',
    corotrope: 'milrinone',
    primacor: 'milrinone',
    milriven: 'milrinone',
    simdax: 'levosimendan',
    levosim: 'levosimendan',
    vazopresin: 'vasopressin',
    vazopressin: 'vasopressin',
    avp: 'vasopressin',
    empressin: 'vasopressin',
    vasostrict: 'vasopressin',
    pitressin: 'vasopressin',
    sugammadeks: 'sugammadex',
    bridion: 'sugammadex',
    brimadeks: 'sugammadex',
    dantrolen: 'dantrolene',
    'dantrolen-sodyum': 'dantrolene',
    dantrium: 'dantrolene',
    revonto: 'dantrolene',
    agilus: 'dantrolene',
    ryanodex: 'dantrolene',
    'intralipid-20': 'intralipid',
    'intralipid-%20': 'intralipid',
    lipid: 'intralipid',
    'lipid-emulsiyonu': 'intralipid',
    'lipid-rescue': 'intralipid',
    lipofundin: 'intralipid',
    clinoleic: 'intralipid',
    smoflipid: 'intralipid',
    'last-antidotu': 'intralipid',
    roküronyum: 'rocuronium',
    rokuronyum: 'rocuronium',
    'rokuronyum-bromur': 'rocuronium',
    esmeron: 'rocuronium',
    myocron: 'rocuronium',
    curon: 'rocuronium',
    rocuron: 'rocuronium',
    romero: 'rocuronium',
    hidrokortizon: 'hydrocortisone',
    'hydrocort-liyo': 'hydrocortisone',
    hidrozon: 'hydrocortisone',
    'solu-cortef': 'hydrocortisone',
    deksametazon: 'dexamethasone',
    dekort: 'dexamethasone',
    onadron: 'dexamethasone',
    deksamet: 'dexamethasone',
    gadexon: 'dexamethasone',
    metilprednizolon: 'methylprednisolone',
    prednol: 'methylprednisolone',
    'prednol-l': 'methylprednisolone',
    precort: 'methylprednisolone',
    'precort-liyo': 'methylprednisolone',
    cortipol: 'methylprednisolone',
    'solu-medrol': 'methylprednisolone',
    tiyopental: 'thiopental',
    'tiyopental-sodyum': 'thiopental',
    pental: 'thiopental',
    'pental-sodyum': 'thiopental',
    tyosod: 'thiopental',
    txa: 'tranexamic-acid',
    'traneksamik-asit': 'tranexamic-acid',
    traneksamik: 'tranexamic-acid',
    transamine: 'tranexamic-acid',
    herajit: 'tranexamic-acid',
    tranex: 'tranexamic-acid',
    esmelol: 'esmolol',
    'esmolol-hcl': 'esmolol',
    brevibloc: 'esmolol',
    nikardipin: 'nicardipine',
    cardene: 'nicardipine',
    loxen: 'nicardipine',
    'gliserol-trinitrat': 'glyceryl-trinitrate',
    nitrogliserin: 'glyceryl-trinitrate',
    nitroglycerin: 'glyceryl-trinitrate',
    perlinganit: 'glyceryl-trinitrate',
    nitronal: 'glyceryl-trinitrate',
    gtn: 'glyceryl-trinitrate',
    ntg: 'glyceryl-trinitrate',
    'sodyum-nitroprussid': 'sodium-nitroprusside',
    'sodyum-nitroprusid': 'sodium-nitroprusside',
    nitroprussid: 'sodium-nitroprusside',
    nitroprusid: 'sodium-nitroprusside',
    nipruss: 'sodium-nitroprusside',
    snp: 'sodium-nitroprusside',
    feniramin: 'pheniramine',
    'feniramin-maleat': 'pheniramine',
    'pheniramine-maleate': 'pheniramine',
    avil: 'pheniramine',
    pantoprazol: 'pantoprazole',
    pantpas: 'pantoprazole',
    pulcet: 'pantoprazole',
    panto: 'pantoprazole',
    protonix: 'pantoprazole',
    'sodyum-bikarbonat': 'sodium-bicarbonate',
    'sodyum-bikarbonat-8-4': 'sodium-bicarbonate',
    bikarbonat: 'sodium-bicarbonate',
    bicarbonate: 'sodium-bicarbonate',
    nahco3: 'sodium-bicarbonate',
    bicarb: 'sodium-bicarbonate',
    'molar-bikarbonat': 'sodium-bicarbonate',
    parasetamol: 'paracetamol',
    asetaminofen: 'paracetamol',
    acetaminophen: 'paracetamol',
    parol: 'paracetamol',
    perfalgan: 'paracetamol',
    partemol: 'paracetamol',
    minoset: 'paracetamol',
    tylol: 'paracetamol',
    ibuprufen: 'ibuprofen',
    intrafen: 'ibuprofen',
    brufen: 'ibuprofen',
    dolven: 'ibuprofen',
    nurofen: 'ibuprofen',
    advil: 'ibuprofen',
    arfen: 'ibuprofen',
    pedifen: 'ibuprofen',
    ibufen: 'ibuprofen',
    pedea: 'ibuprofen',
    caldolor: 'ibuprofen',
    metamizol: 'metamizole',
    dipiron: 'metamizole',
    dipyrone: 'metamizole',
    novalgin: 'metamizole',
    andolor: 'metamizole',
    adepiron: 'metamizole',
    devaljin: 'metamizole',
    baralgin: 'metamizole',
    tenoksikam: 'tenoxicam',
    oksamen: 'tenoxicam',
    'oksamen-l': 'tenoxicam',
    tilcotil: 'tenoxicam',
    tenoktil: 'tenoxicam',
    viena: 'tenoxicam',
    tenox: 'tenoxicam',
    'asetilsalisilik-asit': 'aspirin',
    asetilsalisilik: 'aspirin',
    asa: 'aspirin',
    coraspin: 'aspirin',
    ecopirin: 'aspirin',
    'aspirin-protect': 'aspirin',
    dispril: 'aspirin',
    salisilat: 'aspirin',
    klopidogrel: 'clopidogrel',
    plavix: 'clopidogrel',
    pingel: 'clopidogrel',
    karum: 'clopidogrel',
    planor: 'clopidogrel',
    atervix: 'clopidogrel',
    baclan: 'clopidogrel',
    klogel: 'clopidogrel',
    duoplavin: 'clopidogrel',
    effient: 'prasugrel',
    efient: 'prasugrel',
    prasugel: 'prasugrel',
    prensor: 'prasugrel',
    pragrel: 'prasugrel',
    tikagrelor: 'ticagrelor',
    brilinta: 'ticagrelor',
    brilique: 'ticagrelor',
    tikagrel: 'ticagrelor',
    tikalor: 'ticagrelor',
    tikarda: 'ticagrelor',
    ufh: 'heparin',
    'standart-heparin': 'heparin',
    'unfractionated-heparin': 'heparin',
    nevparin: 'heparin',
    vasparin: 'heparin',
    koparin: 'heparin',
    poliparin: 'heparin',
    enoksaparin: 'enoxaparin',
    dmah: 'enoxaparin',
    lmwh: 'enoxaparin',
    clexane: 'enoxaparin',
    oksapar: 'enoxaparin',
    enoksa: 'enoxaparin',
    klexane: 'enoxaparin',
    enox: 'enoxaparin',
    fondaparinuks: 'fondaparinux',
    arixtra: 'fondaparinux',
    pentasakkarit: 'fondaparinux',
    fonda: 'fondaparinux',
    varfarin: 'warfarin',
    coumadin: 'warfarin',
    kumadin: 'warfarin',
    orfarin: 'warfarin',
    vka: 'warfarin',
    apiksaban: 'apixaban',
    eliquis: 'apixaban',
    eliqus: 'apixaban',
    rivaroksaban: 'rivaroxaban',
    xarelto: 'rivaroxaban',
    riva: 'rivaroxaban',
    adenozin: 'adenosine',
    adenosin: 'adenosine',
    adozin: 'adenosine',
    adenotek: 'adenosine',
    adesan: 'adenosine',
    'adenosin-lm': 'adenosine',
    'adenosin-l-m': 'adenosine',
    adenocor: 'adenosine',
    adenocard: 'adenosine',
    krenosin: 'adenosine',
    amiodaron: 'amiodarone',
    cordarone: 'amiodarone',
    kordaron: 'amiodarone',
    miyocord: 'amiodarone',
    cordalin: 'amiodarone',
    amidovin: 'amiodarone',
    pacerone: 'amiodarone',
    nexterone: 'amiodarone',
    beloc: 'metoprolol',
    'beloc-zok': 'metoprolol',
    beloczok: 'metoprolol',
    saneloc: 'metoprolol',
    lopresor: 'metoprolol',
    toprol: 'metoprolol',
    'metoprolol-tartarat': 'metoprolol',
    'metoprolol-suksinat': 'metoprolol',
    diltizem: 'diltiazem',
    'diltizem-l': 'diltiazem',
    'diltizem-sr': 'diltiazem',
    altizem: 'diltiazem',
    'altizem-sr': 'diltiazem',
    cardizem: 'diltiazem',
    tiazac: 'diltiazem',
    digoksin: 'digoxin',
    'digoxin-assos': 'digoxin',
    'digoxin-sandoz': 'digoxin',
    lanoxin: 'digoxin',
    dijital: 'digoxin',
    digifab: 'digoxin',
    ...ANTIMICROBIAL_ALIAS_MAP
  };
  const normalizedProtocolId = activeProtocolId ? (aliasMap[activeProtocolId.toLowerCase()] || activeProtocolId.toLowerCase()) : null;
  const selectedProtocol = PROTOCOL_CARDS.find(card => card.id === normalizedProtocolId);
  const activeAntimicrobial = normalizedProtocolId ? ANTIMICROBIAL_MAP[normalizedProtocolId] : undefined;

  return (
    <div className="space-y-6">
      {/* Üst Modül Başlığı ve Kategori Sekmeleri */}
      <div className={`p-4 sm:p-5 rounded-xl border transition-all ${
        isDark ? 'bg-slate-900/90 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900 shadow-xs'
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            {activeProtocolId ? (
              <button
                type="button"
                onClick={handleCloseProtocol}
                className={`p-2 rounded-xl border transition-colors cursor-pointer flex items-center justify-center ${
                  isDark 
                    ? 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700' 
                    : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                }`}
                title="Tedavi protokollerine geri dön"
              >
                <ArrowLeft className="w-5 h-5 text-teal-500" />
              </button>
            ) : (
              <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
                <Pill className="w-6 h-6" />
              </div>
            )}
            
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
                  {activeProtocolId ? (selectedProtocol?.title || activeAntimicrobial?.cardTitle || 'Protokol Bulunamadı') : 'Tedaviler ve İlaçlar'}
                </h1>
                {!(activeProtocolId && selectedProtocol?.hasStandaloneHeader) && (
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 font-mono">
                    {activeProtocolId ? 'Protokol Detayı' : 'Klinik Protokoller'}
                  </span>
                )}
              </div>
              {!(activeProtocolId && selectedProtocol?.hasStandaloneHeader) && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {activeProtocolId
                    ? 'Protokolü kapatıp listeye dönmek için geri butonunu kullanabilir veya alt sekmelerle görünümü özelleştirebilirsiniz.'
                    : 'Anestezi, reanimasyon ve yoğun bakımda kanıta dayalı ilaç hazırlama, doz hesaplayıcıları ve klinik replasman protokolleri'
                  }
                </p>
              )}
            </div>
          </div>

          {activeProtocolId && (
            <button
              type="button"
              onClick={handleCloseProtocol}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer self-start md:self-auto ${
                isDark 
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700' 
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-xs'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5 text-teal-500" />
              <span>Tüm Tedavi Protokollerine Dön</span>
            </button>
          )}
        </div>

        {/* Kategoriler (Sadece liste görünümündeyken göster) */}
        {!activeProtocolId && (
          <div className="flex flex-wrap items-center gap-2 pt-3">
            {/* 1. İlaçlar (Yeni Eklenen Bölüm) */}
            <button
              type="button"
              onClick={() => setActiveCategory('medications')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === 'medications'
                  ? isDark 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/50 shadow-xs' 
                    : 'bg-rose-50 text-rose-800 border border-rose-400 shadow-xs'
                  : isDark 
                    ? 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent' 
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent'
              }`}
            >
              <Pill className="w-3.5 h-3.5 text-rose-500" />
              <span>İlaçlar</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-600 dark:text-rose-400 font-mono font-bold">
                {medCount} İlaç
              </span>
            </button>

            {/* 2. Genel Anestezikler */}
            <button
              type="button"
              onClick={() => setActiveCategory('general_anesthetics')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === 'general_anesthetics'
                  ? isDark 
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-xs' 
                    : 'bg-amber-50 text-amber-800 border border-amber-400 shadow-xs'
                  : isDark 
                    ? 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent' 
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent'
              }`}
            >
              <Wind className="w-3.5 h-3.5 text-amber-500" />
              <span>Genel Anestezikler</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 font-mono font-bold">
                {generalAnestheticsCount} İlaç
              </span>
            </button>

            {/* 3. Sedoanaljezi & Nöromüsküler */}
            <button
              type="button"
              onClick={() => setActiveCategory('sedation')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === 'sedation'
                  ? isDark 
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/50 shadow-xs' 
                    : 'bg-purple-50 text-purple-800 border border-purple-400 shadow-xs'
                  : isDark 
                    ? 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent' 
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent'
              }`}
            >
              <Brain className="w-3.5 h-3.5 text-purple-500" />
              <span>Sedoanaljezi &amp; Nöromüsküler</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-600 dark:text-purple-400 font-mono font-bold">
                {sedationCount} İlaç
              </span>
            </button>

            {/* Analjezikler & Opioidler */}
            <button
              type="button"
              onClick={() => setActiveCategory('analgesics')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === 'analgesics'
                  ? isDark
                    ? 'bg-pink-500/20 text-pink-300 border border-pink-500/50 shadow-xs'
                    : 'bg-pink-50 text-pink-800 border border-pink-400 shadow-xs'
                  : isDark
                    ? 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent'
              }`}
            >
              <HeartPulse className="w-3.5 h-3.5 text-pink-500" />
              <span>Analjezikler &amp; Opioidler</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-pink-500/20 text-pink-700 dark:text-pink-300 font-mono font-bold">
                {analgesicsCount} İlaç
              </span>
            </button>

            {/* Antipiretikler */}
            <button
              type="button"
              onClick={() => setActiveCategory('antipyretics')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === 'antipyretics'
                  ? isDark
                    ? 'bg-orange-500/20 text-orange-300 border border-orange-500/50 shadow-xs'
                    : 'bg-orange-50 text-orange-800 border border-orange-400 shadow-xs'
                  : isDark
                    ? 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-orange-500" />
              <span>Antipiretikler</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-orange-500/20 text-orange-700 dark:text-orange-300 font-mono font-bold">
                {antipyreticsCount} İlaç
              </span>
            </button>

            {/* 4. Antidotlar */}
            <button
              type="button"
              onClick={() => setActiveCategory('antidotes')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === 'antidotes'
                  ? isDark 
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-xs' 
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-400 shadow-xs'
                  : isDark 
                    ? 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent' 
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Antidotlar</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-mono font-bold">
                {antidotesCount} İlaç
              </span>
            </button>

            {/* 4. Diüretikler */}
            <button
              type="button"
              onClick={() => setActiveCategory('diuretics')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === 'diuretics'
                  ? isDark 
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/50 shadow-xs' 
                    : 'bg-sky-50 text-sky-800 border border-sky-400 shadow-xs'
                  : isDark 
                    ? 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent' 
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent'
              }`}
            >
              <Droplets className="w-3.5 h-3.5 text-sky-500" />
              <span>Diüretikler</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-700 dark:text-sky-300 font-mono font-bold">
                {diureticsCount} İlaç
              </span>
            </button>

            {/* 5. Elektrolit & Sıvı Replasmanı */}
            <button
              type="button"
              onClick={() => setActiveCategory('electrolyte')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === 'electrolyte'
                  ? isDark 
                    ? 'bg-teal-500/20 text-teal-300 border border-teal-500/50 shadow-xs' 
                    : 'bg-teal-50 text-teal-800 border border-teal-400 shadow-xs'
                  : isDark 
                    ? 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent' 
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-teal-500" />
              <span>Elektrolit &amp; Sıvı Replasmanı</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-teal-500/20 text-teal-600 dark:text-teal-400 font-mono font-bold">
                {electrolyteCount} Protokol
              </span>
            </button>

            {/* Sürekli İnfüzyon & Vazoaktif Protokolleri */}
            <button
              type="button"
              onClick={() => setActiveCategory('vasoactive')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === 'vasoactive'
                  ? isDark 
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-xs' 
                    : 'bg-cyan-50 text-cyan-800 border border-cyan-400 shadow-xs'
                  : isDark 
                    ? 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent' 
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent'
              }`}
            >
              <Syringe className="w-3.5 h-3.5 text-cyan-500" />
              <span>Sürekli İnfüzyon &amp; Vazoaktif Protokolleri</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono font-bold ${
                vasoactiveCount > 0 
                  ? 'bg-cyan-500/20 text-cyan-600 dark:text-cyan-400' 
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 font-sans'
              }`}>
                {vasoactiveCount > 0 ? `${vasoactiveCount} Protokol` : 'Modüler'}
              </span>
            </button>

            {/* Antiaritmikler */}
            <button
              type="button"
              onClick={() => setActiveCategory('antiarrhythmics')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === 'antiarrhythmics'
                  ? isDark
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/50 shadow-xs'
                    : 'bg-rose-50 text-rose-800 border border-rose-400 shadow-xs'
                  : isDark
                    ? 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-rose-500" />
              <span>Antiaritmikler</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-700 dark:text-rose-300 font-mono font-bold">
                {antiarrhythmicsCount} İlaç
              </span>
            </button>

            {/* Anti-hipertansifler */}
            <button
              type="button"
              onClick={() => setActiveCategory('antihypertensives')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === 'antihypertensives'
                  ? isDark
                    ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/50 shadow-xs'
                    : 'bg-indigo-50 text-indigo-800 border border-indigo-400 shadow-xs'
                  : isDark
                    ? 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent'
              }`}
            >
              <Activity className="w-3.5 h-3.5 text-indigo-500" />
              <span>Anti-hipertansifler</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 font-mono font-bold">
                {antihypertensivesCount} İlaç
              </span>
            </button>

            {/* Antibiyotikler (YBÜ & Perioperatif) */}
            <button
              type="button"
              onClick={() => setActiveCategory('antibiotics')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === 'antibiotics'
                  ? isDark
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-xs'
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-400 shadow-xs'
                  : isDark
                    ? 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5 text-emerald-500" />
              <span>Antibiyotikler &amp; Antifungaller</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-mono font-bold">
                {antibioticsCount} Ajan
              </span>
            </button>

            {/* Antitrombotikler */}
            <button
              type="button"
              onClick={() => setActiveCategory('antithrombotics')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === 'antithrombotics'
                  ? isDark 
                    ? 'bg-red-500/20 text-red-300 border border-red-500/50 shadow-xs' 
                    : 'bg-red-50 text-red-800 border border-red-400 shadow-xs'
                  : isDark 
                    ? 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent' 
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent'
              }`}
            >
              <HeartPulse className="w-3.5 h-3.5 text-red-500" />
              <span>Antitrombotikler</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-red-500/20 text-red-700 dark:text-red-300 font-mono font-bold">
                {antithromboticsCount} İlaç
              </span>
            </button>

            {/* Hemostaz & Kan Transfüzyon Yönetimi */}
            <button
              type="button"
              onClick={() => setActiveCategory('hemostasis')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === 'hemostasis'
                  ? isDark 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/50 shadow-xs' 
                    : 'bg-rose-50 text-rose-800 border border-rose-400 shadow-xs'
                  : isDark 
                    ? 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent' 
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent'
              }`}
            >
              <Droplet className="w-3.5 h-3.5 text-rose-500" />
              <span>Hemostaz &amp; Kan Transfüzyon Yönetimi</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono font-bold ${
                hemostasisCount > 0 
                  ? 'bg-rose-500/20 text-rose-600 dark:text-rose-400' 
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 font-sans'
              }`}>
                {hemostasisCount > 0 ? `${hemostasisCount} Protokol` : 'Modüler'}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* GÖRÜNÜM 1: PROTOKOL KARTLARI GALERİSİ (activeProtocolId === null) */}
      {!activeProtocolId && filteredCards.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Uygulamak veya incelemek istediğiniz ilaç ve tedavi protokolünü seçin:</span>
            <span className="font-mono text-[11px] font-semibold">{filteredCards.length} Protokol</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCards.map((card) => {
              const isActive = card.status === 'active';
              return (
                <a
                  key={card.id}
                  href={isActive ? buildHashHref('tedavi', card.id) : undefined}
                  onClick={(e) => {
                    if (!isActive) {
                      e.preventDefault();
                      return;
                    }
                    // Standart sol tık yapıldıysa (Ctrl/Cmd/Shift tuşları basılı değilse) SPA içi hızlı geçiş
                    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
                      e.preventDefault();
                      handleSelectProtocol(card.id);
                    }
                  }}
                  className={`group relative p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between select-none block no-underline text-inherit ${
                    isActive 
                      ? isDark 
                        ? 'bg-slate-900/90 border-slate-800 hover:border-teal-500/60 hover:bg-slate-800/70 shadow-xs cursor-pointer' 
                        : 'bg-white border-slate-200 hover:border-teal-400 hover:shadow-md cursor-pointer'
                      : isDark
                        ? 'bg-slate-900/40 border-slate-800/60 opacity-60 cursor-not-allowed'
                        : 'bg-slate-50 border-slate-200 opacity-60 cursor-not-allowed'
                  }`}
                >
                  <div>
                    {/* Üst Rozet & Kaynak */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded font-bold bg-teal-500/15 text-teal-700 dark:text-teal-300">
                        {card.categoryLabel}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono font-bold">
                        {card.badge}
                      </span>
                    </div>

                    {/* Başlık & Kısa Açıklama */}
                    <h3 className={`text-sm font-bold transition-colors ${
                      isActive ? 'group-hover:text-teal-600 dark:group-hover:text-teal-400 text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'
                    }`}>
                      {card.title}
                    </h3>
                    <p className="text-xs mt-1.5 leading-relaxed line-clamp-3 text-slate-500 dark:text-slate-400">
                      {card.shortDesc}
                    </p>

                    {/* Parametre Şeridi */}
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                      <div className="text-[10px] font-semibold text-slate-400 mb-2 flex items-center justify-between">
                        <span className="flex items-center gap-1">
                          <Activity className="w-3 h-3 text-teal-500" />
                          <span>{card.highlightsHeader}</span>
                        </span>
                        <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono font-medium">4 Temel Eşik</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {card.highlights.map((h, idx) => (
                          <div
                            key={idx}
                            title={h.tooltip}
                            className={`p-2 rounded-lg border flex flex-col justify-between text-left transition-colors ${h.bgClass} ${h.borderClass} ${h.tooltip ? 'cursor-help' : ''}`}
                          >
                            <div>
                              <span className="block text-[9px] text-slate-500 dark:text-slate-400 font-semibold tracking-wide uppercase">
                                {h.label}
                              </span>
                              <span className={`block text-[10.5px] font-bold font-mono mt-0.5 leading-tight ${h.colorClass}`}>
                                {h.value}
                              </span>
                            </div>
                            {h.subtext && (
                              <span className="block text-[8.5px] text-slate-400 dark:text-slate-400 mt-1 leading-tight font-sans">
                                {h.subtext}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Alt Aksiyon Butonu / Gösterge */}
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate-400">
                      {isActive ? 'Tam interaktif hesaplayıcı' : 'Geliştirme aşamasında'}
                    </span>
                    {isActive ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 dark:text-teal-400 group-hover:translate-x-0.5 transition-transform">
                        <span>Aç ve Hesapla</span>
                        <ChevronRight className="w-4 h-4" />
                      </span>
                    ) : (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-500">
                        Yakında
                      </span>
                    )}
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      )}

      {/* GÖRÜNÜM 2: SEÇİLİ PROTOKOLÜN DETAYI (normalizedProtocolId === 'magnesium') */}
      {normalizedProtocolId === 'magnesium' && (
        <div className="space-y-6">
          {/* Alt Görünüm Modu Filtresi */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl border bg-slate-50/80 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Görünüm Seçimi:
              </span>
            </div>

            <div className={`inline-flex p-1 rounded-lg border text-xs font-medium self-start sm:self-auto ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}>
              <button
                type="button"
                onClick={() => setMgViewMode('all')}
                className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                  mgViewMode === 'all'
                    ? isDark ? 'bg-slate-800 text-teal-400 font-bold shadow-xs' : 'bg-teal-50 text-teal-800 font-bold shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Tam Görünüm (Tümü)
              </button>
              <button
                type="button"
                onClick={() => setMgViewMode('calc')}
                className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                  mgViewMode === 'calc'
                    ? isDark ? 'bg-slate-800 text-teal-400 font-bold shadow-xs' : 'bg-teal-50 text-teal-800 font-bold shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Hesaplayıcı &amp; Protokol
              </button>
              <button
                type="button"
                onClick={() => setMgViewMode('infographic')}
                className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                  mgViewMode === 'infographic'
                    ? isDark ? 'bg-slate-800 text-teal-400 font-bold shadow-xs' : 'bg-teal-50 text-teal-800 font-bold shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Klinik &amp; EKG İnfografiği
              </button>
            </div>
          </div>

          {/* Magnezyum Hesaplayıcısı */}
          {(mgViewMode === 'all' || mgViewMode === 'calc') && (
            <MagnesiumCalculator isDark={isDark} />
          )}

          {/* Hipomagnezemi Klinik Bulguları ve EKG İnfografiği */}
          {(mgViewMode === 'all' || mgViewMode === 'infographic') && (
            <HypomagnesemiaInfographic isDark={isDark} />
          )}
        </div>
      )}

      {/* GÖRÜNÜM 2B: SEÇİLİ PROTOKOLÜN DETAYI (normalizedProtocolId === 'potassium') — Melez Stüdyo (Hesaplayıcı Sekmesi Öncelikli) */}
      {normalizedProtocolId === 'potassium' && (
        <PotassiumDisordersInfographic isDark={isDark} initialTab="calculator" context="treatments" />
      )}

      {/* GÖRÜNÜM 2C: SEÇİLİ PROTOKOLÜN DETAYI (normalizedProtocolId === 'sodium') — Melez Stüdyo (Hesaplayıcı Sekmesi Öncelikli) */}
      {normalizedProtocolId === 'sodium' && (
        <SodiumDisordersInfographic isDark={isDark} initialTab="calculator" context="treatments" />
      )}

      {/* GÖRÜNÜM 5: DEKSMEDETOMİDİN PROTOKOLÜ VE DOZ HESAPLAYICISI (normalizedProtocolId === 'dexmedetomidine') */}
      {normalizedProtocolId === 'dexmedetomidine' && (
        <DexmedetomidineProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 6: REMİFENTANİL PROTOKOLÜ VE DOZ HESAPLAYICISI (normalizedProtocolId === 'remifentanil') */}
      {normalizedProtocolId === 'remifentanil' && (
        <RemifentanilProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 7: FENTANİL PROTOKOLÜ VE DOZ HESAPLAYICISI (normalizedProtocolId === 'fentanyl') */}
      {normalizedProtocolId === 'fentanyl' && (
        <FentanylProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 8: PROPOFOL PROTOKOLÜ VE DOZ HESAPLAYICISI (normalizedProtocolId === 'propofol') */}
      {normalizedProtocolId === 'propofol' && (
        <PropofolProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 9: MİDAZOLAM PROTOKOLÜ VE DOZ HESAPLAYICISI (normalizedProtocolId === 'midazolam') */}
      {normalizedProtocolId === 'midazolam' && (
        <MidazolamProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 10: LİDOKAİN PROTOKOLÜ VE DOZ HESAPLAYICISI (normalizedProtocolId === 'lidocaine') */}
      {normalizedProtocolId === 'lidocaine' && (
        <LidocaineProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 11: KETAMİN PROTOKOLÜ VE DOZ HESAPLAYICISI (normalizedProtocolId === 'ketamine') */}
      {normalizedProtocolId === 'ketamine' && (
        <KetamineProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 12: NORADRENALİN (NOREPİNEFRİN) PROTOKOLÜ VE DOZ HESAPLAYICISI */}
      {normalizedProtocolId === 'norepinephrine' && (
        <NorepinephrineProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 13: ADRENALİN (EPİNEFRİN) PROTOKOLÜ VE DOZ HESAPLAYICISI */}
      {normalizedProtocolId === 'epinephrine' && (
        <EpinephrineProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 14: SEVOFLURAN MONOGRAFİSİ & MAC HESAPLAYICISI */}
      {normalizedProtocolId === 'sevoflurane' && (
        <SevofluraneProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 15: DESFLURAN MONOGRAFİSİ & MAC / CO2e HESAPLAYICISI */}
      {normalizedProtocolId === 'desflurane' && (
        <DesfluraneProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 16: ASETAZOLAMİD MONOGRAFİSİ & RENAL / DOZ HESAPLAYICISI */}
      {normalizedProtocolId === 'acetazolamide' && (
        <AcetazolamideProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 17: FUROSEMİD MONOGRAFİSİ & DOSE / İNFÜZYON / FST HESAPLAYICISI */}
      {normalizedProtocolId === 'furosemide' && (
        <FurosemideProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 18: ATROPİN SÜLFAT MONOGRAFİSİ & ACLS / NMB / ORGANOFOSFAT HESAPLAYICISI */}
      {normalizedProtocolId === 'atropine' && (
        <AtropineProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 19: EFEDRİN HİDROKLORÜR MONOGRAFİSİ & BOLUS / TAŞİFLAKSİ / OBSTETRİK HESAPLAYICISI */}
      {normalizedProtocolId === 'ephedrine' && (
        <EphedrineProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 20: NALOKSON HİDROKLORÜR MONOGRAFİSİ & PACU / BOYER İNFÜZYON / KAŞINTI HESAPLAYICISI */}
      {normalizedProtocolId === 'naloxone' && (
        <NaloxoneProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 21: FLUMAZENİL MONOGRAFİSİ & PROSEDÜREL REVERSAL / PEDİATRİK / ZEHİRLENME / İNFÜZYON HESAPLAYICISI */}
      {normalizedProtocolId === 'flumazenil' && (
        <FlumazenilProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 22: DOPAMİN HİDROKLORÜR MONOGRAFİSİ & D1/β1/α1 DOZ-BAĞIMLI İNFÜZYON HESAPLAYICISI */}
      {normalizedProtocolId === 'dopamine' && (
        <DopamineProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 23: DOBUTAMİN HİDROKLORÜR MONOGRAFİSİ & İNODİLATÖR (β1 >> β2) İNFÜZYON HESAPLAYICISI */}
      {normalizedProtocolId === 'dobutamine' && (
        <DobutamineProtocol isDark={isDark} />
      )}

      {/* MİLRİNON LAKTAT MONOGRAFİSİ & RENAL AYARLI (CrCl) İNFÜZYON HESAPLAYICISI */}
      {normalizedProtocolId === 'milrinone' && (
        <MilrinoneProtocol isDark={isDark} />
      )}

      {/* LEVOSİMENDAN (Simdax®) MONOGRAFİSİ & 24 SAATLİK %5 DEKSTROZ İNFÜZYON HESAPLAYICISI */}
      {normalizedProtocolId === 'levosimendan' && (
        <LevosimendanProtocol isDark={isDark} />
      )}

      {/* VAZOPRESİN (AVP · Empressin® / Vasostrict®) MONOGRAFİSİ & SABİT Ü/DK HESAPLAYICISI */}
      {normalizedProtocolId === 'vasopressin' && (
        <VasopressinProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 24: SUGAMMADEKS SODYUM MONOGRAFİSİ & TOF / PTC / CICO FLAKON HESAPLAYICISI */}
      {normalizedProtocolId === 'sugammadex' && (
        <SugammadexProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 25: HİDROKORTİZON SODYUM SÜKSİNAT MONOGRAFİSİ & SEPTİK ŞOK / ADRENAL KRİZ / STEROİD EŞDEĞERLİK HESAPLAYICISI */}
      {normalizedProtocolId === 'hydrocortisone' && (
        <HydrocortisoneProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 26: DEKSAMETAZON SODYUM FOSFAT MONOGRAFİSİ & PONV / HAVAYOLU / BEYİN ÖDEMİ / ARDS HESAPLAYICISI */}
      {normalizedProtocolId === 'dexamethasone' && (
        <DexamethasoneProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 27: METİLPREDNİZOLON SODYUM SÜKSİNAT MONOGRAFİSİ & BRONKOSPAZM / STRİDOR / ARDS / PULSE HESAPLAYICISI */}
      {normalizedProtocolId === 'methylprednisolone' && (
        <MethylprednisoloneProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 28: TİYOPENTAL SODYUM MONOGRAFİSİ & İNDÜKSİYON / BARBİTÜRAT KOMASI / SRSE / IA ACİL HESAPLAYICISI */}
      {normalizedProtocolId === 'thiopental' && (
        <ThiopentalProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 29: TRANEKSAMİK ASİT (TXA) MONOGRAFİSİ & HEMOSTAZ / CPB / RENAL HESAPLAYICISI */}
      {normalizedProtocolId === 'tranexamic-acid' && (
        <TranexamicAcidProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 30: ESMOLOL MONOGRAFİSİ & ULTRA-KISA β₁ İNFÜZYON / AORT DİSEKSİYONU HESAPLAYICISI */}
      {normalizedProtocolId === 'esmolol' && (
        <EsmololProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 31: NİKARDİPİN MONOGRAFİSİ & VASKÜLER SELEKTİF KKB / İKH / PREEKLAMPSİ HESAPLAYICISI */}
      {normalizedProtocolId === 'nicardipine' && (
        <NicardipineProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 32: GLİSEROL TRİNİTRAT (NİTROGLİSERİN / PERLINGANIT) MONOGRAFİSİ & VENODİLATATÖR / TOKOLİZ HESAPLAYICISI */}
      {normalizedProtocolId === 'glyceryl-trinitrate' && (
        <GlycerylTrinitrateProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 33: SODYUM NİTROPRUSSİD (NİPRUSS / SNP) MONOGRAFİSİ & SİYANÜR TOKSİSİTESİ HESAPLAYICISI */}
      {normalizedProtocolId === 'sodium-nitroprusside' && (
        <SodiumNitroprussideProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 34: FENİRAMİN MALEAT (AVİL) MONOGRAFİSİ & H₁ ANTİHİSTAMİNİK / PEDİATRİK / ANAFİLAKSİ ADJUVAN HESAPLAYICISI */}
      {normalizedProtocolId === 'pheniramine' && (
        <PheniramineProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 35: PANTOPRAZOL SODYUM MONOGRAFİSİ & GİS KANAMA / YBÜ SUP / ASPİRASYON HESAPLAYICISI */}
      {normalizedProtocolId === 'pantoprazole' && (
        <PantoprazoleProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 36: SODYUM BİKARBONAT %8,4 MONOGRAFİSİ & ASİDOZ / TOKSİKOLOJİ / LA TAMPON / PEDİATRİ HESAPLAYICISI */}
      {normalizedProtocolId === 'sodium-bicarbonate' && (
        <SodiumBicarbonateProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 37: PARASETAMOL / ASETAMİNOFEN MONOGRAFİSİ & ERİŞKİN / PEDİATRİK / KÜMÜLATİF / NAC HESAPLAYICISI */}
      {normalizedProtocolId === 'paracetamol' && (
        <ParacetamolProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 38: İBUPROFEN MONOGRAFİSİ & ERİŞKİN / PEDİATRİK / PDA / GÜVENLİK DENETLEYİCİ HESAPLAYICISI */}
      {normalizedProtocolId === 'ibuprofen' && (
        <IbuprofenProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 39: METAMİZOL SODYUM (DİPİRON) MONOGRAFİSİ & IV İNFÜZYON / PEDİATRİ / AGRANÜLOSİTOZ TRİYAJ HESAPLAYICISI */}
      {normalizedProtocolId === 'metamizole' && (
        <MetamizoleProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 40: TENOKSİKAM (OKSİKAM NSAİİ) MONOGRAFİSİ & 72SA WASHOUT / TRIPLE WHAMMY / OR KIYAS HESAPLAYICISI */}
      {normalizedProtocolId === 'tenoxicam' && (
        <TenoxicamProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 41: ASETİLSALİSİLİK ASİT / ASPİRİN MONOGRAFİSİ & AKS / ASRA 2018 / SALİSİLAT TOKSİKOLOJİ HESAPLAYICISI */}
      {normalizedProtocolId === 'aspirin' && (
        <AcetylsalicylicAcidProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 42: KLOPİDOGREL (P2Y12 İNHİBİTÖRÜ) MONOGRAFİSİ & ESC / ASRA 2018 / CYP2C19-PPI / P2Y12 KIYAS HESAPLAYICISI */}
      {normalizedProtocolId === 'clopidogrel' && (
        <ClopidogrelProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 43: PRASUGREL (3. KUŞAK P2Y12 İNHİBİTÖRÜ) MONOGRAFİSİ & TRITON/ACCOAST/ISAR-REACT 5 / ASRA 7–10G HESAPLAYICISI */}
      {normalizedProtocolId === 'prasugrel' && (
        <PrasugrelProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 44: TİKAGRELOR (GERİ DÖNÜŞLÜ P2Y12 İNHİBİTÖRÜ) MONOGRAFİSİ & PLATO/PEGASUS/TWILIGHT / CYTOSORB / CYP3A4 HESAPLAYICISI */}
      {normalizedProtocolId === 'ticagrelor' && (
        <TicagrelorProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 45: STANDART HEPARİN (UFH) MONOGRAFİSİ & RASCHKE / KPB / PROTAMİN / HIT 4T / ASRA 2018 HESAPLAYICISI */}
      {normalizedProtocolId === 'heparin' && (
        <UnfractionatedHeparinProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 46: ENOKSAPARİN SODYUM (DMAH) MONOGRAFİSİ & CrCl/OBEZİTE/ExTRACT / ASRA 12-24SA / PROTAMİN %60 HESAPLAYICISI */}
      {normalizedProtocolId === 'enoxaparin' && (
        <EnoxaparinProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 47: FONDAPARİNUKS SODYUM (Arixtra®) MONOGRAFİSİ & DOZ/PKG-UFH / ESAIC 36-96SA / PROTAMİN %0 HESAPLAYICISI */}
      {normalizedProtocolId === 'fondaparinux' && (
        <FondaparinuxProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 48: VARFARİN SODYUM (Coumadin® / Orfarin®) MONOGRAFİSİ & 4F-PCC / BRIDGE / ASRA INR HESAPLAYICISI */}
      {normalizedProtocolId === 'warfarin' && (
        <WarfarinProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 49: APİKSABAN (Eliquis®) MONOGRAFİSİ & ABC (≥2/3) / PAUSE / 4F-PCC HESAPLAYICISI */}
      {normalizedProtocolId === 'apixaban' && (
        <ApixabanProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 50: RİVAROKSABAN (Xarelto®) MONOGRAFİSİ & CrCl / COMPASS / PAUSE / 4F-PCC HESAPLAYICISI */}
      {normalizedProtocolId === 'rivaroxaban' && (
        <RivaroxabanProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 51: ADENOZİN (Adozin® / Adenotek® / Adenosin-L.M.®) MONOGRAFİSİ & 3 vs 5 mg/mL AMPUL / PSVT / RİTİM ÇÖZÜCÜ */}
      {normalizedProtocolId === 'adenosine' && (
        <AdenosineProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 52: AMİODARON (Cordarone® / Miyocord® / Cordalin®) MONOGRAFİSİ & VF/VT / D5W POMPA / PERİOPERATİF FiO₂ */}
      {normalizedProtocolId === 'amiodarone' && (
        <AmiodaroneProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 53: METOPROLOL (Beloc® 5 mg/5 mL IV · Beloc® ZOK) MONOGRAFİSİ & POISE / COMMIT / TİTRASYON */}
      {normalizedProtocolId === 'metoprolol' && (
        <MetoprololProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 54: DİLTİAZEM (Diltizem-L® 25 mg IV · Diltizem-SR®) MONOGRAFİSİ & BOLUS / POMPA / IV→ORAL / KKB KURTARMA */}
      {normalizedProtocolId === 'diltiazem' && (
        <DiltiazemProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 55: DİGOKSİN (Digoxin-Assos® 0,5 mg/2 mL IV · 0,25 mg Tablet) MONOGRAFİSİ & YÜKLEME / RENAL / DIGIFAB® */}
      {normalizedProtocolId === 'digoxin' && (
        <DigoxinProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 56: DANTROLEN SODYUM (Dantrium® 20 mg · Agilus® 120 mg · Ryanodex® 250 mg) MONOGRAFİSİ & MH KRİZ / SULANDIRMA HESAPLAYICISI */}
      {normalizedProtocolId === 'dantrolene' && (
        <DantroleneProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 57: İNTRALİPİD %20 (LAST ANTİDOTU · ASRA 2020) MONOGRAFİSİ & KURTARMA / TPN HESAPLAYICISI */}
      {normalizedProtocolId === 'intralipid' && (
        <IntralipidProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 58: ROKÜRONYUM BROMÜR (Esmeron® / Myocron® / Curon® 50 mg/5 mL) MONOGRAFİSİ & ENTÜBASYON / RSI / POMPA / TOF HESAPLAYICISI */}
      {normalizedProtocolId === 'rocuronium' && (
        <RocuroniumProtocol isDark={isDark} />
      )}

      {/* GÖRÜNÜM 58–74: 17 YBÜ & PERİOPERATİF ANTİMİKROBİYAL (ANTİBİYOTİKLER & ANTİFUNGAL) MONOGRAFİLERİ */}
      {activeAntimicrobial && (
        <AntimicrobialMonographView data={activeAntimicrobial} isDark={isDark} />
      )}

      {/* GEÇERSİZ / BİLİNMEYEN PROTOKOL KİMLİĞİ İÇİN GERİ DÖNÜŞ KARTI */}
      {activeProtocolId && !selectedProtocol && !activeAntimicrobial && (
        <div className={`p-8 rounded-xl border text-center space-y-3 ${
          isDark ? 'bg-slate-900/60 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-600'
        }`}>
          <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center bg-rose-500/10 text-rose-500">
            <Pill className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Protokol Bulunamadı
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Aradığınız <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">{activeProtocolId}</span> kimliğine sahip bir ilaç veya tedavi protokolü bulunamadı. Bağlantı güncel olmayabilir veya yazım hatası içerebilir.
          </p>
          <button
            type="button"
            onClick={handleCloseProtocol}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Tüm İlaç ve Tedavilere Dön</span>
          </button>
        </div>
      )}

      {/* HENÜZ PROTOKOL EKLENMEMİŞ DİĞER KATEGORİLER İÇİN MODÜLER GÖRÜNÜM */}
      {!activeProtocolId && filteredCards.length === 0 && (
        <div className={`p-8 rounded-xl border text-center space-y-3 ${
          isDark ? 'bg-slate-900/60 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-600'
        }`}>
          <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center bg-teal-500/10 text-teal-500">
            <Layers className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {activeCategory === 'general_anesthetics' && 'Genel Anestezikler (İnhalasyon & IV)'}
            {activeCategory === 'analgesics' && 'Analjezikler & Opioidler'}
            {activeCategory === 'antipyretics' && 'Antipiretikler'}
            {activeCategory === 'antithrombotics' && 'Antitrombotikler (Antiplatelet & Antikoagülanlar)'}
            {activeCategory === 'antiarrhythmics' && 'Antiaritmikler'}
            {activeCategory === 'antihypertensives' && 'Anti-hipertansifler'}
            {activeCategory === 'antibiotics' && 'Antibiyotikler & Antifungaller'}
            {activeCategory === 'antidotes' && 'Antidotlar'}
            {activeCategory === 'diuretics' && 'Diüretikler'}
            {activeCategory === 'vasoactive' && 'Sürekli İnfüzyon & Vazoaktif Protokolleri'}
            {activeCategory === 'sedation' && 'Sedoanaljezi & Nöromüsküler Blokaj'}
            {activeCategory === 'hemostasis' && 'Hemostaz & Kan Transfüzyon Yönetimi'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Bu bölüm yeni tedavi protokolleri için modüler olarak hazırlanmıştır. Klinik pratiğimizde kullanılan diğer ilaç ve protokolleri eklemek için talepte bulunabilirsiniz.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory('medications')}
            className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer transition-colors"
          >
            İlaçlar Bölümüne Dön
          </button>
        </div>
      )}
    </div>
  );
};
