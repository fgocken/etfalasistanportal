/**
 * Perioperatif Komorbiditelerin Yönetimi (+Öksüz Anestezi)
 * Esnek / Modüler Veri Modeli ve Tip Tanımları
 *
 * Tasarım İlkesi:
 * - Yalnızca her hastalıkta doğal olarak bulunan çekirdek alanlar zorunludur.
 * - Hemodinamik hedefler, erteleme kriterleri, perioperatif kriz, ilaç güvenliği
 *   alt kırılımları ve pre/intra/post-op alt başlıklarının tamamı OPSİYONELDİR.
 * - Bir hastalıkta karşılığı olmayan modül veya alt başlık arayüzde hiç render edilmez
 *   (sıfır dolgu / zero-padding ilkesi).
 *
 * Şişli Hamidiye Etfal EAH Anesteziyoloji ve Reanimasyon Kliniği
 */

export type ComorbidityCategory =
  | 'kardiyovaskuler'
  | 'solunum'
  | 'endokrin_metabolik'
  | 'norolojik_noromuskuler'
  | 'renal_elektrolit'
  | 'hepatobilier_gis'
  | 'hematolojik_onkolojik'
  | 'romatolojik_immunolojik'
  | 'ozel_populasyon'
  | 'oksuz_hastaliklar';

export interface ComorbidityCategoryMeta {
  id: ComorbidityCategory;
  name: string;
  shortName: string;
  description: string;
  isOrphanBucket?: boolean;
}

export type EvidenceLevel = 'guideline_rct' | 'textbook_guideline' | 'orphan_consensus';

export type CockpitTone = 'teal' | 'sky' | 'amber' | 'rose' | 'indigo' | 'emerald';

export interface CockpitHighlight {
  label: string;
  value: string;
  detail?: string;
  tone: CockpitTone;
}

export interface ComorbidityRule {
  number: number;
  title: string;
  content: string;
}

export type TargetDirection = 'up' | 'stable' | 'down' | 'avoid_swing';

export interface HemodynamicTargetItem {
  parameter: string;
  direction: TargetDirection;
  target: string;
  rationale: string;
}

export interface DrugSafetyItem {
  agent: string;
  detail: string;
  alternative?: string;
}

export type ChronicMedAction = 'continue' | 'hold' | 'individualize' | 'stress_dose';

export interface ChronicMedItem {
  drugClass: string;
  action: ChronicMedAction;
  actionLabel: string;
  timing: string;
  rationale: string;
}

export interface ComorbidityDrugSafety {
  /** Kesin kontrendike veya kaçınılması gereken ilaçlar / yaklaşımlar (Kırmızı) */
  avoid?: DrugSafetyItem[];
  /** Dikkatli kullanım, doz ayarı veya yakın monitörizasyon gerekenler (Sarı) */
  caution?: DrugSafetyItem[];
  /** Tercih edilen / güvenli ajanlar (Yeşil) */
  preferred?: DrugSafetyItem[];
  /** Hastanın kronik kullandığı ilaçların ameliyat sabahı yönetimi */
  chronicMeds?: ChronicMedItem[];
}

export type DeferralDecision = 'defer' | 'proceed' | 'individualize';

export interface DeferralCriterion {
  condition: string;
  decision: DeferralDecision;
  decisionLabel: string;
  detail: string;
}

export interface SeverityStageItem {
  stage: string;
  criteria: string;
  anestheticImplication: string;
}

export interface SpecialFocusBlock {
  id: string;
  title: string;
  badge?: string;
  tone?: CockpitTone;
  items: string[];
  note?: string;
}

export interface CrisisProtocol {
  title: string;
  subtitle?: string;
  triggers?: string[];
  recognition: string[];
  immediateSteps: string[];
  portalEmergencyHref?: string;
  portalEmergencyLabel?: string;
}

export interface ContextualPortalLinkItem {
  label: string;
  href: string;
  badge?: string;
}

export interface ComorbidityReference {
  citation: string;
  type: 'textbook' | 'guideline' | 'trial' | 'orphan';
  note?: string;
}

export type EcgStripPatternId =
  | 'first-degree-av-block'
  | 'mobitz-1-av-block'
  | 'mobitz-2-av-block'
  | 'third-degree-av-block'
  | 'lbbb-v6'
  | 'lbbb-v1'
  | 'rbbb-v1'
  | 'rbbb-v6'
  | 'sinus-tachycardia'
  | 'premature-atrial-contractions'
  | 'atrial-fibrillation'
  | 'atrial-flutter'
  | 'atrial-flutter-2to1'
  | 'svt-avnrt'
  | 'wpw-preexcitation'
  | 'wpw-preexcited-af'
  | 'multifocal-atrial-tachycardia'
  | 'premature-ventricular-complexes'
  | 'vt-monomorphic'
  | 'vt-polymorphic'
  | 'vf-coarse'
  | 'vf-fine'
  | 'long-qt-baseline'
  | 'torsades-long-qt'
  | 'brugada-type-1'
  | 'sinus-bradycardia'
  | 'sick-sinus-syndrome'
  | 'cied-dual-chamber-paced'
  | 'cied-failure-to-capture';

export interface ComorbidityEcgMetric {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface ComorbidityEcgStripConfig {
  patternId: EcgStripPatternId;
  tabLabel?: string;
  title: string;
  leadLabel: string;
  heartRateLabel: string;
  keyFinding: string;
  metrics: ComorbidityEcgMetric[];
  caption?: string;
}

export interface ComorbidityDefinition {
  id: string;
  name: string;
  englishName?: string;
  shortCode?: string;
  /** Ana organ sistemi kategorisi (Öksüz hastalıklar ayrıca isOrphan: true ile işaretlenir) */
  category: Exclude<ComorbidityCategory, 'oksuz_hastaliklar'>;
  categoryName: string;
  secondaryCategories?: Exclude<ComorbidityCategory, 'oksuz_hastaliklar'>[];

  /** Nadir / Öksüz hastalık (OrphanAnesthesia) bilgileri */
  isOrphan?: boolean;
  orphaCode?: string;

  /** Arama eşanlamlıları ve kısa klinik etiketler */
  aliases?: string[];
  tags?: { label: string; tone: CockpitTone }[];

  /** Kanıt profili şeffaflığı */
  evidenceLevel: EvidenceLevel;
  evidenceLabel: string;

  /** Anestezi perspektifinden kısa ve öz tanımlama */
  summary: string;

  /** Yalnızca gerçek hayati yasak / kırmızı bayrak varsa gösterilir */
  redFlagBanner?: {
    title: string;
    message: string;
  };

  /** Aritmi / iletim bozukluklarında kalibreli EKG ritim şeridi görseli (tekli veya çoklu sekmeli, opsiyonel) */
  ecgStrip?: ComorbidityEcgStripConfig;
  ecgStrips?: ComorbidityEcgStripConfig[];

  /** Hastalığa özgü 2–5 dinamik üst kokpit kartı */
  cockpitHighlights: CockpitHighlight[];

  /** Hastalığın anestezi açısından kritik patofizyoloji noktaları (opsiyonel) */
  pathophysiologyPoints?: string[];

  /** Şiddet / risk evrelemesi tablosu (opsiyonel) */
  severityClassification?: {
    title: string;
    rows: SeverityStageItem[];
  };

  /** Anestezinin vazgeçilmez kuralları (sayısı hastalığa göre 3–8 arası esnek) */
  keyRules: ComorbidityRule[];

  /** Yalnızca belirgin hemodinamik / fizyolojik hedef gerektiren hastalıklarda */
  hemodynamicTargets?: HemodynamicTargetItem[];

  /** Trafik ışığı ilaç güvenliği & kronik ilaç yönetimi (tüm alt alanlar opsiyonel) */
  drugSafety?: ComorbidityDrugSafety;

  /** Yalnızca kılavuz/textbook bazlı net elektif erteleme kriteri olan hastalıklarda */
  deferralCriteria?: DeferralCriterion[];

  /** Pre-op / İntra-op / Post-op akışı — yalnızca o hastalık için anlamlı alt başlıklar doldurulur */
  perioperative: {
    preoperative?: {
      historyAndPhysical?: string[];
      diagnosticsAndLabs?: string[];
      optimizationAndConsults?: string[];
    };
    intraoperative?: {
      anesthesiaTechnique?: string[];
      monitoringAndAccess?: string[];
      airwayManagement?: string[];
      inductionAndMaintenance?: string[];
      ventilationFluidPosition?: string[];
      emergenceAndExtubation?: string[];
    };
    postoperative?: {
      monitoringAndDisposition?: string[];
      analgesiaStrategy?: string[];
      delayedComplicationsAndResumeMeds?: string[];
    };
  };

  /** Standart akışa sığmayan, hastalığa özgü özel odak blokları (örn. Dönüm noktası çalışmalar, Cihaz hazırlığı, Cilt koruma) */
  specialFocusBlocks?: SpecialFocusBlock[];

  /** Yalnızca o hastalığa özgü akut kriz tablosu varsa */
  crisisProtocol?: CrisisProtocol;

  /** İnteraktif nöbet hazırlık kontrol listesi (opsiyonel) */
  quickChecklist?: string[];

  /** Portal içi ilgili modüllere / ilaçlara / acillere doğrudan bağlantılar */
  contextualLinks?: ContextualPortalLinkItem[];

  /** Doğrulanmış textbook, kılavuz, çalışma ve OrphanAnesthesia referansları */
  references: ComorbidityReference[];
}
