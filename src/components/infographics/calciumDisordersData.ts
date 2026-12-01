export type CalciumPathwayId = 'hipokalsemi' | 'hiperkalsemi';
export type StepCategory = 'dx' | 'decision' | 'tx' | 'warn';

export interface CalciumPathwayStep {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  category: StepCategory;
  categoryLabel: string;
  edge: string;
  threshold: string;
  rationale: string;
  action: string;
}

export const CALCIUM_PATHWAYS: Record<CalciumPathwayId, CalciumPathwayStep[]> = {
  hipokalsemi: [
    {
      id: 'hypo-1',
      stepNumber: 1,
      title: 'Doğrudan iCa²⁺ Ölçümü & pH Kontrolü',
      subtitle: 'Kan gazında iCa²⁺ < 1,10 mmol/L doğrulaması',
      category: 'dx',
      categoryLabel: 'Tanı / Ölçüm',
      edge: 'Başlangıç',
      threshold: 'Normal: 1,10–1,30 mmol/L · Hipokalsemi: < 1,10 mmol/L',
      rationale:
        'Ameliyathane ve YBÜ’de albüminle düzeltilmiş kalsiyum güvenilmezdir. Her +0,1 pH artışı (alkaloz) iCa²⁺ düzeyini yaklaşık 0,04–0,05 mmol/L düşürür.',
      action:
        'Kan gazında doğrudan iCa²⁺ ve eşzamanlı pH değerini değerlendir. Mekanik ventilasyonda hiperventilasyondan (respiratuar alkaloz) derhal kaçın; normokapniyi (EtCO₂ 35–40 mmHg) koru.'
    },
    {
      id: 'hypo-2',
      stepNumber: 2,
      title: 'Semptomatik Tablo & Perioperatif Risk',
      subtitle: 'Uyanıkta tetani; anestezili/YBÜ’de hemodinami & QTc',
      category: 'decision',
      categoryLabel: 'Klinik Karar',
      edge: 'Değerlendir',
      threshold: 'Kritik eşik: Semptom, QTc uzaması (> 450–470 ms) veya iCa²⁺ < 0,80–0,90 mmol/L',
      rationale:
        'Anestezili ve sedatize hastada tetani maskelenir; vazopresöre dirençli hipotansiyon, QTc uzaması ve ekstübasyon sonrası laringospazm semptomatik hipokalsemi göstergesidir. Non-depolarizan NMB etkisi potansiyalize olur ve uzar.',
      action:
        'Semptomatik hipokalsemi, QTc uzaması veya iCa²⁺ < 0,90 mmol/L varsa elektif cerrahiyi ertele ve IV optimize et. İntraoperatif kantitatif TOF monitörizasyonu yap; volatiller ve propofolün derin negatif inotropisine dikkat et.'
    },
    {
      id: 'hypo-3',
      stepNumber: 3,
      title: 'Asemptomatik Hafif Tablo (Sepsis Paradoksu)',
      subtitle: 'iCa²⁺ > 0,80 mmol/L ve stabil YBÜ hastası (Marino Kuralı)',
      category: 'warn',
      categoryLabel: 'Sepsis Kuralı',
      edge: 'Semptom Yok & > 0,80',
      threshold: 'iCa²⁺ 0,80–1,09 mmol/L · Normal QTc · Stabil hemodinami',
      rationale:
        'Sepsis hastalarında iCa²⁺ > 0,80 mmol/L iken rutin agresif kalsiyum replasmanının mortalite yararı yoktur; hücre içi kalsiyum yüklenmesini ve organ hasarını artırabilir.',
      action:
        'Rutin IV bolus replasmandan kaçın. Altta yatan sepsisi, alkalozu ve seri iCa²⁺ trendini yakından izle.'
    },
    {
      id: 'hypo-4',
      stepNumber: 4,
      title: 'Akut IV Kalsiyum Replasmanı (TR Ampul)',
      subtitle: 'Semptomatik hasta veya iCa²⁺ < 0,80–0,90 mmol/L',
      category: 'tx',
      categoryLabel: 'Aktif Tedavi',
      edge: 'Semptomatik / < 0,80',
      threshold: 'Hedef: Semptom kontrolü ve iCa²⁺ > 0,90–1,00 mmol/L',
      rationale:
        'TR standart %10 ampul (~95 mg elementel Ca; Calcium Picken, Calciosel, Calciles, Calpines) yurtdışı 1 g Ca-glukonat ile 1:1, 1 g CaCl₂ ile 3:1 eşdeğerdir ve periferik venden seyreltilerek güvenle uygulanır.',
      action:
        '1–2 ampul TR (100–200 mg elementel Ca; ağır şok/arrestte 3 ampul ≈ 1 g CaCl₂) 50–100 mL %0,9 NaCl veya %5 D içinde 10–15 dk yavaş IV (EKG altında). Kan ürünü, NaHCO₃, seftriakson ve fosfatla aynı hattan ASLA verme.'
    },
    {
      id: 'hypo-5',
      stepNumber: 5,
      title: 'Eşlik Eden Hipomagnezemi Kontrolü',
      subtitle: 'Serum Mg²⁺ < 2,0 mg/dL ise eşzamanlı replasman',
      category: 'decision',
      categoryLabel: 'Kritik Kontrol',
      edge: 'Eşzamanlı',
      threshold: 'Hedef serum Mg²⁺ ≥ 2,0 mg/dL',
      rationale:
        'Hipomagnezemi parathormon (PTH) salınımını baskılar ve hedef organ PTH direnci oluşturur; magnezyum düzeltilmeden hipokalsemi dirençli kalır.',
      action:
        'Serum Mg²⁺ < 2,0 mg/dL ise 1–2 g MgSO₄ IV (15–30 dk) kalsiyumdan farklı bir IV hattan replase et.'
    },
    {
      id: 'hypo-6',
      stepNumber: 6,
      title: 'Titrasyon, Sürekli İnfüzyon & Oral Geçiş',
      subtitle: '15–30 dk kontrol; devam eden şelasyonda sürekli infüzyon',
      category: 'tx',
      categoryLabel: 'İdame / Titrasyon',
      edge: '15–30 dk sonra',
      threshold: 'İnfüzyon: 0,5–1,5 mg/kg/saat · RCA-CRRT Total Ca / iCa²⁺ ≤ 2,5',
      rationale:
        'Bolus pik etkisi 30–60 dk içinde redistribüsyonla geriler. Masif transfüzyon, RCA-CRRT, akut pankreatit ve aç kemik sendromunda sürekli infüzyon gerekir.',
      action:
        '10 ampul TR (100 mL) + 100 mL %0,9 NaCl/%5 D = 200 mL (~4,75 mg/mL) → 70 kg için ~7–22 mL/saat başla, 30–60 dk’da bir kan gazıyla titre et. Stabilleşince 1.000–3.000 mg/gün oral Ca ± Kalsitriol (0,25–1 mcg/gün) geç.'
    }
  ],
  hiperkalsemi: [
    {
      id: 'hyper-1',
      stepNumber: 1,
      title: 'Doğrulama, Şiddet & Preoperatif Karar',
      subtitle: 'iCa²⁺ > 1,35 mmol/L veya Total Ca > 10,5 mg/dL',
      category: 'dx',
      categoryLabel: 'Tanı / Ölçüm',
      edge: 'Başlangıç',
      threshold: 'Elektif erteleme: Total Ca > 12 mg/dL · Hiperkalsemik kriz: > 14 mg/dL',
      rationale:
        'Olguların %90’ından fazlası malignite (PTHrP / osteolitik metastaz) veya primer hiperparatiroidizmdir. Nefrojenik diabetes insipidus ağır hipovolemi yapar. EKG’de QTc kısalması, PR uzaması, Osborn (J) dalgaları ve digoksin toksisitesi riski gelişir.',
      action:
        'Total Ca > 12 mg/dL veya semptomatik tabloda elektif cerrahiyi ertele. EKG ve digoksin kullanımını sorgula. Ameliyatta patolojik kırık riskine karşı dikkatli pozisyonla; hipoventilasyondan (asidoz) kaçın ve NMB’yi TOF ile titre et.'
    },
    {
      id: 'hyper-2',
      stepNumber: 2,
      title: '1. Basamak: Agresif %0,9 NaCl Hidrasyonu',
      subtitle: 'Volüm resüsitasyonu ve kalsiürez (Ringer Laktat YOK)',
      category: 'tx',
      categoryLabel: 'İlk Müdahale',
      edge: 'Hemen Başla',
      threshold: 'Başlangıç: 200–300 mL/saat IV · Hedef idrar çıkışı: 100–150 mL/saat',
      rationale:
        'En önemli ilk adımdır. Hipovolemiyi düzeltir, GFR’yi artırır ve proksimal tübülde sodyumla birlikte kalsiyum geri emilimini azaltır. Ringer Laktat kalsiyum içerdiği için kullanılmaz.',
      action:
        '%0,9 NaCl 200–300 mL/saat IV başla; K⁺ ve Mg²⁺ düzeylerini izle. Furosemidi RUTİN VERME; yalnızca övolemi sağlandıktan sonra sıvı yükü veya kalp yetmezliği gelişirse ekle.'
    },
    {
      id: 'hyper-3',
      stepNumber: 3,
      title: '2. Basamak: Hızlı Köprü (Kalsitonin)',
      subtitle: 'Osteoklast inhibisyonu (etki 4–6 saat)',
      category: 'tx',
      categoryLabel: 'Hızlı Köprü',
      edge: 'Ağır / Semptomatik',
      threshold: 'Etki başlangıcı: 4–6 saat · Taşifilaksi: ~48 saat',
      rationale:
        'Bifosfonat etkisi 24–72 saatte başladığı için erken kalsiyum düşüşü sağlamak amacıyla köprü tedavi olarak kullanılır.',
      action:
        'Kalsitonin 4–8 IU/kg SC veya IM, 12 saatte bir uygula. 48 saatte taşifilaksi gelişeceği için tek başına uzun süreli kullanma.'
    },
    {
      id: 'hyper-4',
      stepNumber: 4,
      title: '3. Basamak: Kalıcı Kontrol (Bifosfonat / Denosumab)',
      subtitle: 'Kemik rezorpsiyonunun uzun süreli blokajı',
      category: 'tx',
      categoryLabel: 'Kalıcı Tedavi',
      edge: 'Eşzamanlı Başla',
      threshold: 'Etki başlangıcı: 24–72 saat · Etki süresi: 2–4 hafta',
      rationale:
        'Malignite hiperkalsemisinin temel kalıcı tedavisidir; ajan seçimi renal fonksiyona (CrCl) göre yapılır.',
      action:
        'CrCl ≥ 30 mL/dk: Zoledronik asit 4 mg IV (≥ 15 dk) veya Pamidronat 60–90 mg IV. Ağır böbrek yetmezliğinde (CrCl < 30 mL/dk): Denosumab 120 mg SC tercih et.'
    },
    {
      id: 'hyper-5',
      stepNumber: 5,
      title: 'Etiyolojiye Özgü Tedavi (Glukokortikoidler)',
      subtitle: 'Kalsitriol aracılı hiperkalsemide 1-α-hidroksilaz blokajı',
      category: 'decision',
      categoryLabel: 'Özel Etiyoloji',
      edge: 'Lenfoma / Sarkoidoz',
      threshold: 'Etki başlangıcı: 2–5 gün',
      rationale:
        'Yalnızca kalsitriol aracılı durumlarda (lenfoma, sarkoidoz, granülomatöz hastalıklar, D vitamini toksisitesi) ekstrarenal kalsitriol sentezini ve bağırsak Ca emilimini baskılar.',
      action:
        'Hidrokortizon 200–400 mg/gün IV veya Prednizon 40–60 mg/gün PO ekle.'
    },
    {
      id: 'hyper-6',
      stepNumber: 6,
      title: 'Kurtarma Tedavisi: Hemodiyaliz / CRRT',
      subtitle: 'Düşük veya sıfır kalsiyumlu diyalizat ile hızlı klirens',
      category: 'warn',
      categoryLabel: 'Kurtarma',
      edge: 'Dirençli / Kriz',
      threshold: 'Total Ca > 18 mg/dL · Koma · Ciddi aritmi · Sıvı intoleransı',
      rationale:
        'Sıvı yüklenmesine izin vermeyen kalp/böbrek yetmezliğinde veya hayatı tehdit eden hiperkalsemik krizde dakikalar–saatler içinde en hızlı kesin çözümdür.',
      action:
        'Düşük veya sıfır kalsiyumlu diyalizat ile acil hemodiyaliz / CRRT başlat; seri iCa²⁺ ve sürekli EKG monitörizasyonu yap.'
    }
  ]
};

export interface ComparisonRow {
  parameter: string;
  hypocalcemia: string;
  hypercalcemia: string;
}

export const OR_VS_ICU_COMPARISON: ComparisonRow[] = [
  {
    parameter: 'Kritik Ventilasyon Kuralı',
    hypocalcemia: 'Hiperventilasyondan kaçın — Respiratuar alkaloz iCa²⁺ düzeyini düşürür (EtCO₂ 35–40 mmHg koru)',
    hypercalcemia: 'Hipoventilasyondan kaçın — Asidoz serbest iCa²⁺ düzeyini tehlikeli biçimde yükseltir'
  },
  {
    parameter: 'IV Sıvı Seçimi',
    hypocalcemia: 'Dengeli kristalloidler (hızlı NaHCO₃ ve hızlı albümin infüzyonuna dikkat)',
    hypercalcemia: '%0,9 NaCl (200–300 mL/saat) — Ringer Laktat kalsiyum içerdiği için KULLANILMAZ'
  },
  {
    parameter: 'NMB & TOF Etkileşimi',
    hypocalcemia: 'Presinaptik ACh salınımı azalır; non-depolarizan NMB potansiyalize olur ve uzar (TOF şart)',
    hypercalcemia: 'Non-depolarizan NMB yanıtı öngörülemez (direnç veya kas güçsüzlüğünde duyarlılık — TOF ile titre et)'
  },
  {
    parameter: 'EKG & Kardiyak Risk',
    hypocalcemia: 'ST uzamasına bağlı QTc uzaması (> 450–470 ms), Torsades de Pointes, volatil/propofolle ağır hipotansiyon',
    hypercalcemia: 'QTc kısalması, PR uzaması, QRS genişlemesi, Osborn (J) dalgası, AV blok, yüksek digoksin toksisitesi riski'
  },
  {
    parameter: 'Özel Perioperatif Risk',
    hypocalcemia: 'Tiroid/paratiroid sonrası 24–72 sa aç kemik / ekstübasyon laringospazmı; masif transfüzyonda sitrat şelasyonu',
    hypercalcemia: 'Osteopeni/litik lezyonlarda transfer ve pozisyonlamada patolojik kırık; poliüriye bağlı ağır hipovolemi/ABH'
  },
  {
    parameter: 'YBÜ Spesifik Kuralı',
    hypocalcemia: 'Sepsiste iCa²⁺ > 0,80 mmol/L iken rutin bolus yok (Marino); mutlaka Mg²⁺ (< 2,0 mg/dL) düzelt',
    hypercalcemia: 'Furosemid rutin verilmez (yalnızca övolemi sonrası yüklenmede); krizde düşük/sıfır Ca diyalizatlı HD/CRRT'
  }
];

export interface ReplacementStepRow {
  stage: string;
  context: string;
  dose: string;
  monitoring: string;
}

export const HYPO_REPLACEMENT_PROTOCOL: ReplacementStepRow[] = [
  {
    stage: '1. Akut IV Bolus',
    context: 'Semptomatik veya iCa²⁺ < 0,80–0,90 mmol/L',
    dose: '100–200 mg elementel Ca → 1–2 ampul TR (Ağır şok / arrestte 3 ampul TR ≈ 1 g CaCl₂)',
    monitoring: '50–100 mL %0,9 NaCl veya %5 D içinde 10–15 dk yavaş IV (EKG altında). 15–30 dk sonra kontrol iCa²⁺.'
  },
  {
    stage: '2. Sürekli IV İnfüzyon',
    context: 'Masif transfüzyon, RCA-CRRT, akut pankreatit, aç kemik sendromu',
    dose: '10 ampul TR (100 mL) + 100 mL %0,9 NaCl/%5 D = 200 mL (~4,75 mg/mL elementel Ca)',
    monitoring: '0,5–1,5 mg/kg/saat elementel Ca (70 kg için ~7,4–22,1 mL/saat). 30–60 dk’da bir kan gazıyla titre et.'
  },
  {
    stage: '3. Eşlik Eden Hipomagnezemi',
    context: 'Serum Mg²⁺ < 2,0 mg/dL',
    dose: '1–2 g MgSO₄ IV (15–30 dk)',
    monitoring: 'Mg düzeltilmeden hipokalsemi dirençli kalır. Kalsiyum ile farklı IV hattan verilir.'
  },
  {
    stage: '4. Oral İdame Geçişi',
    context: 'Stabil YBÜ / Post-op dönem',
    dose: '1.000–3.000 mg/gün elementel Ca (bölünmüş dozlarda) · Hipoparatiroidide Kalsitriol 0,25–1 mcg/gün',
    monitoring: 'Kalsiyum karbonat yemekle; PPI kullanan veya aklorhidrik hastada Kalsiyum sitrat tercih edilir.'
  }
];

export interface HyperProtocolStepRow {
  step: string;
  agent: string;
  onsetDuration: string;
  clinicalRole: string;
}

export const HYPER_ICU_PROTOCOL: HyperProtocolStepRow[] = [
  {
    step: '1. İlk Müdahale',
    agent: '%0,9 NaCl · 200–300 mL/saat IV',
    onsetDuration: 'Saatler içinde',
    clinicalRole: 'En önemli adım. Hipovolemiyi düzeltir, GFR’yi artırır ve kalsiürez sağlar. Hedef idrar çıkışı: 100–150 mL/saat. Ringer Laktat kullanılmaz.'
  },
  {
    step: '2. Seçilmiş Vaka',
    agent: 'Furosemid (Loop diüretik)',
    onsetDuration: '1–2 saat',
    clinicalRole: 'Rutin kullanılmaz. Erken verilirse hipovolemiyi ağırlaştırır. Yalnızca övolemi sonrası sıvı yükü / kalp yetmezliğinde eklenir.'
  },
  {
    step: '3. Hızlı Köprü',
    agent: 'Kalsitonin · 4–8 IU/kg SC/IM (12 saatte bir)',
    onsetDuration: '4–6 saat / ~48 saat',
    clinicalRole: 'Osteoklastları hızla baskılar. 48 saatte taşifilaksi gelişir; bifosfonat etkisi başlayana kadar köprü tedavi olarak kullanılır.'
  },
  {
    step: '4. Kalıcı Kontrol',
    agent: 'Zoledronik asit 4 mg IV (veya Pamidronat 60–90 mg IV)',
    onsetDuration: '24–72 saat / 2–4 hafta',
    clinicalRole: 'Malignite hiperkalsemisinin temel tedavisidir. Ağır böbrek yetmezliğinde (CrCl < 30 mL/dk) Denosumab 120 mg SC tercih edilir.'
  },
  {
    step: '5. Özel Etiyoloji',
    agent: 'Glukokortikoidler (Hidrokortizon 200–400 mg/gün IV veya Prednizon 40–60 mg PO)',
    onsetDuration: '2–5 gün',
    clinicalRole: 'Yalnızca kalsitriol aracılı durumlarda (lenfoma, sarkoidoz, D vitamini toksisitesi) etkilidir.'
  },
  {
    step: '6. Kurtarma',
    agent: 'Hemodiyaliz / CRRT (Düşük veya sıfır Ca diyalizat)',
    onsetDuration: 'Dakikalar–saatler',
    clinicalRole: 'Total Ca > 18 mg/dL, koma, ciddi aritmi veya sıvı yüklenmesine izin vermeyen kalp/böbrek yetmezliğinde en hızlı kesin çözümdür.'
  }
];

export interface CalciumPrepRow {
  type: string;
  brandForm: string;
  saltContent: string;
  elementalAndEquiv: string;
  routeNote: string;
}

export const TR_CALCIUM_PREPARATIONS: CalciumPrepRow[] = [
  {
    type: 'TR Standart IV Ampul (%10, 10 mL)',
    brandForm: 'Calcium Picken, Calciosel, Calciles, Calpines',
    saltContent: '225 mg Ca-glukonat monohidrat + 572 mg Ca-levülinat dihidrat',
    elementalAndEquiv: '~95 mg (2,37 mmol / 4,74 mEq) · Referans: 1 Ampul TR',
    routeNote: 'Periferik IV yavaş/seyreltilmiş uygulama için güvenli.'
  },
  {
    type: 'Yurtdışı %10 Ca-Glukonat (10 mL)',
    brandForm: 'ABD / AB standart glukonat (+ eser Ca-sakkarat)',
    saltContent: '1.000 mg Ca-glukonat monohidrat',
    elementalAndEquiv: '~90–93 mg (2,25–2,32 mmol) · 1:1 oranında 1 ampul TR’ye eşdeğer',
    routeNote: 'Periferik IV seyreltilmiş uygulama.'
  },
  {
    type: 'Yurtdışı %10 Ca-Klorür (10 mL)',
    brandForm: 'ABD / AB ACLS standart CaCl₂',
    saltContent: '1.000 mg Ca-klorür dihidrat',
    elementalAndEquiv: '~272 mg (6,8 mmol) · ≈ 3 ampul TR’ye eşdeğer',
    routeNote: 'Ekstravazasyonda doku nekrozu riski nedeniyle santral hat gerektirir.'
  },
  {
    type: 'Oral Tablet / Efervesan (TR)',
    brandForm: 'Calcimax-D3, Cal-D-Vita, Calcium Sandoz Forte',
    saltContent: 'Ca-karbonat (%40 elementel) veya Ca-laktat glukonat ± D3',
    elementalAndEquiv: '500–1.000 mg elementel Ca / tablet',
    routeNote: 'Mide asidi gerektirir; yemekle alınır.'
  },
  {
    type: 'Oral Kalsiyum Sitrat',
    brandForm: 'Sitrat formları (%21 elementel)',
    saltContent: 'Kalsiyum sitrat',
    elementalAndEquiv: '200–500 mg elementel Ca / tablet',
    routeNote: 'Mide asidinden bağımsız; PPI kullanan veya aklorhidrik hastalarda tercih.'
  }
];

export interface CalciumIndicationItem {
  number: number;
  title: string;
  mechanismAndContext: string;
  trDose: string;
  fullWidth?: boolean;
}

export const SEVEN_CALCIUM_INDICATIONS: CalciumIndicationItem[] = [
  {
    number: 1,
    title: 'Semptomatik veya Ağır Hipokalsemi',
    mechanismAndContext:
      'Tetani, laringospazm, nöbet, QTc uzaması, vazopresöre dirençli hipotansiyon veya iCa²⁺ < 0,80–0,90 mmol/L.',
    trDose:
      '1–2 ampul TR (ağır şokta 3 ampul) 10–15 dk yavaş IV; devamında gerekirse 0,5–1,5 mg/kg/saat sürekli infüzyon.'
  },
  {
    number: 2,
    title: 'Hiperkalemi Acilleri (Membran Stabilizasyonu)',
    mechanismAndContext:
      'Serum potasyumunu düşürmez; miyokardın eşik potansiyelini yükselterek 1–3 dk içinde aritmiyi önler (etki süresi 30–60 dk).',
    trDose:
      'Sivri T / PR uzamasında 1–2 ampul TR (3–5 dk); QRS geniş / sine-wave / arrestte 3 ampul TR (5–10 dk). Digoksin kullananlarda 20–30 dk yavaş infüzyon.'
  },
  {
    number: 3,
    title: 'Masif Transfüzyon (Sitrat Toksisitesi)',
    mechanismAndContext:
      'Özellikle TDP ve trombositlerdeki sitratın bağladığı kalsiyumu yerine koyarak koagülasyon (Faktör IV) ve hemodinamiyi korur.',
    trDose:
      'Hedef iCa²⁺ > 0,90 mmol/L (tercihen 1,10–1,30). Ampirik her 4–6 ünite kan ürününde 1–2 ampul TR veya sürekli infüzyon.'
  },
  {
    number: 4,
    title: 'Sitratlı CRRT (RCA-CRRT)',
    mechanismAndContext:
      'Filtre öncesinde sitratla şelatlanan kalsiyumu sistemik dolaşıma geri vererek bölgesel antikoagülasyon güvenliğini sağlar.',
    trDose:
      'Filtre iCa²⁺ 0,25–0,35 ve sistemik iCa²⁺ 1,10–1,20 mmol/L hedeflenecek şekilde ayrı santral/venöz hattan sürekli IV infüzyon.'
  },
  {
    number: 5,
    title: 'Kalsiyum Kanal Blokörü (KKB) & Beta Blokör Toksisitesi',
    mechanismAndContext:
      'L-tipi kalsiyum kanal blokajını yüksek ekstraselüler Ca²⁺ gradyanıyla aşarak miyokardiyal kontraktiliteyi ve SVR’yi destekler.',
    trDose:
      'Yüksek doz bolus (2–3 ampul TR, 10 dk’da bir tekrarlanabilir) ardından iCa²⁺ takibiyle yüksek doz sürekli infüzyon.'
  },
  {
    number: 6,
    title: 'Hipermagnezemi (Magnezyum Toksisitesi)',
    mechanismAndContext:
      'Özellikle preeklampsi/eklampsi MgSO₄ tedavisinde gelişen solunum depresyonu, DTR kaybı veya kardiyak arrestte fizyolojik antagonist.',
    trDose:
      '1–3 ampul TR preparatı 5–10 dakikada yavaş IV (sürekli EKG monitörizasyonu altında).'
  },
  {
    number: 7,
    title: 'Hidroflorik Asit (HF) Yanıkları ve İntoksikasyonu',
    mechanismAndContext:
      'Florür iyonlarının doku ve plazmada hızla kalsiyumu bağlayarak ölümcül hipokalsemi, hiperkalemi ve ventriküler fibrilasyon oluşturmasını önlemek için şelasyon tedavisi.',
    trDose:
      'Sistemik toksisitede agresif IV kalsiyum bolusu/infüzyonu; lokal yanıklarda topikal kalsiyum glukonat jeli veya seçilmiş olgularda subkutan/intraarteriyel uygulama.',
    fullWidth: true
  }
];

export type IvCompatStatus = 'incompatible' | 'separate-line' | 'compatible';

export interface IvCompatAgent {
  id: string;
  name: string;
  group: string;
  status: IvCompatStatus;
  statusLabel: string;
  mechanism: string;
  guidance: string;
}

export const IV_COMPATIBILITY_AGENTS: IvCompatAgent[] = [
  {
    id: 'blood-products',
    name: 'Kan Ürünleri (ES, TDP, Trombosit)',
    group: 'Transfüzyon',
    status: 'incompatible',
    statusLabel: 'Kesinlikle Geçimsiz — Pıhtılaşma',
    mechanism:
      'Kalsiyum, kan torbasındaki antikoagülan sitratı nötralize ederek hat içinde hızlı fibrin/pıhtı oluşumuna yol açar.',
    guidance:
      'Kalsiyumu mutlaka ayrı bir venöz lümen veya damar yolundan verin; transfüzyon setinden kesinlikle uygulamayın.'
  },
  {
    id: 'nahco3',
    name: 'Sodyum Bikarbonat (NaHCO₃)',
    group: 'Alkalinizan',
    status: 'incompatible',
    statusLabel: 'Kesinlikle Geçimsiz — Çökelme',
    mechanism:
      'Alkali ortamda çözünmeyen kalsiyum karbonat (CaCO₃) kristalleri anında çökelir; kateter tıkanması ve mikroemboli riski doğurur.',
    guidance:
      'Asla aynı IV hattan veya Y-porttan vermeyin. Ayrı lümen kullanın; zorunlu sıralı kullanımda hattı bol %0,9 NaCl ile yıkayın.'
  },
  {
    id: 'ceftriaxone',
    name: 'Seftriakson (IV Antibiyotik)',
    group: 'Antibiyotik',
    status: 'incompatible',
    statusLabel: 'Kesinlikle Geçimsiz — Ölümcül Çökelme',
    mechanism:
      'Seftriakson–kalsiyum kompleksi hızla çökelir; özellikle yenidoğanlarda akciğer ve böbreklerde ölümcül kristal embolisi bildirilmiştir.',
    guidance:
      'Yenidoğanlarda (≤ 28 gün) IV kalsiyum ve seftriakson birlikte KONTRENDİKEDİR. Erişkinde aynı Y-hattan kesinlikle verilmez; ayrı hat veya ara yıkama şarttır.'
  },
  {
    id: 'phosphate',
    name: 'Potasyum / Sodyum Fosfat Solüsyonları',
    group: 'Elektrolit',
    status: 'incompatible',
    statusLabel: 'Kesinlikle Geçimsiz — Çökelme',
    mechanism:
      'Kalsiyum fosfat (Ca₃(PO₄)₂) çökelmesi oluşturur; hem damar yolunu tıkar hem de biyoyararlanımı sıfırlar.',
    guidance:
      'Fosfat replasmanı ile kalsiyumu tamamen ayrı IV yollardan ve mümkünse farklı zaman pencerelerinde uygulayın.'
  },
  {
    id: 'mgso4',
    name: 'Magnezyum Sülfat (MgSO₄)',
    group: 'Elektrolit',
    status: 'separate-line',
    statusLabel: 'Ayrı IV Hattan Uygula',
    mechanism:
      'Yüksek konsantrasyonlarda kalsiyum sülfat (CaSO₄) çökelme riski ve farmakodinamik etkileşim nedeniyle aynı torba/hatta karıştırılmaz.',
    guidance:
      'Hipomagnezemi eşlik ediyorsa (Mg²⁺ < 2,0 mg/dL) 1–2 g MgSO₄’ı (15–30 dk) kalsiyumdan farklı bir IV damar yolundan eşzamanlı verin.'
  },
  {
    id: 'lipids-tpn',
    name: 'TPN / Lipid Emülsiyonları',
    group: 'Nütrisyon',
    status: 'separate-line',
    statusLabel: 'Ayrı Hat — Emülsiyon Bozulması',
    mechanism:
      'İki değerlikli katyon (Ca²⁺) lipid emülsiyonunun stabilitesini bozabilir ve TPN içindeki fosfatla çökebilir.',
    guidance:
      'Ek IV kalsiyum bolus veya infüzyonunu TPN/lipid lümeninden değil ayrı bir lümenden uygulayın.'
  },
  {
    id: 'saline-09',
    name: '%0,9 Sodyum Klorür (İzotonik NaCl)',
    group: 'Taşıyıcı Sıvı',
    status: 'compatible',
    statusLabel: 'Güvenli Taşıyıcı / Seyreltici',
    mechanism:
      'TR standart kalsiyum ampulleriyle kimyasal olarak uyumludur; hiperkalsemi tedavisinde de 1. basamak ana sıvıdır.',
    guidance:
      'Bolus için 50–100 mL, sürekli infüzyon için 10 ampul TR + 100 mL %0,9 NaCl (200 mL; 4,75 mg/mL) standart taşıyıcı olarak güvenle kullanılır.'
  },
  {
    id: 'd5w',
    name: '%5 Dekstroz (D5W)',
    group: 'Taşıyıcı Sıvı',
    status: 'compatible',
    statusLabel: 'Güvenli Taşıyıcı / Seyreltici',
    mechanism:
      'Kalsiyum glukonat/levülinat tuzlarıyla tam uyumludur; sodyum kısıtlaması gereken hastalarda tercih edilir.',
    guidance:
      'Akut bolus (50–100 mL içinde 10–15 dk) veya sürekli infüzyon çözeltisi hazırlamak için güvenle kullanılabilir.'
  },
  {
    id: 'ringer-lactate',
    name: 'Ringer Laktat (Kalsiyum İçerir)',
    group: 'Kristalloid',
    status: 'separate-line',
    statusLabel: 'Hiperkalsemide KULLANMA / Transfüzyon Uyarısı',
    mechanism:
      'Ringer Laktat (~1,4–1,5 mmol/L Ca²⁺ içerir) hipokalsemide sorun oluşturmaz; ancak hiperkalsemi tedavisinde kalsiyum yükünü artırır ve kan ürünleriyle aynı sette pıhtılaşmaya yol açar.',
    guidance:
      'Hiperkalsemi hidrasyonunda kesinlikle %0,9 NaCl seçin; Ringer Laktatı yalnızca hipokalsemik/normokalsemik dengeli sıvı replasmanında (kan setinden ayrı) kullanın.'
  }
];

export interface EcgPhPreset {
  id: string;
  label: string;
  baseICa: number;
  startPh: number;
  targetPh: number;
  note: string;
}

export const ECG_PH_PRESETS: EcgPhPreset[] = [
  {
    id: 'normal',
    label: 'Normal Fizyoloji',
    baseICa: 1.20,
    startPh: 7.40,
    targetPh: 7.40,
    note: 'Normokalsemik bazal durum (iCa²⁺ 1,20 mmol/L, pH 7,40, normal QTc).'
  },
  {
    id: 'hyperventilation',
    label: 'Hiperventilasyon Alkalozu',
    baseICa: 1.02,
    startPh: 7.36,
    targetPh: 7.56,
    note: 'pH +0,20 artışıyla albümin bağlanması artar; sınırda olan iCa²⁺ semptomatik eşiğe (<0,95) geriler.'
  },
  {
    id: 'massive-tx',
    label: 'Masif Transfüzyon',
    baseICa: 0.72,
    startPh: 7.32,
    targetPh: 7.42,
    note: 'Sitrat şelasyonu + pH düzeltilmesiyle ağır hipokalsemi, QTc uzaması ve vazopresör direnci.'
  },
  {
    id: 'acidosis',
    label: 'Respiratuar Asidoz',
    baseICa: 1.26,
    startPh: 7.40,
    targetPh: 7.20,
    note: 'H⁺ artışı Ca²⁺’yı albüminden ayırır; serbest iCa²⁺ yükselir (hiperkalsemik hastada tehlikeli!).'
  },
  {
    id: 'hypercalcemic-crisis',
    label: 'Hiperkalsemik Kriz',
    baseICa: 1.78,
    startPh: 7.38,
    targetPh: 7.30,
    note: 'Belirgin ST/QTc kısalması, Osborn (J) dalgası, AV blok ve digoksin toksisitesi riski.'
  }
];

export interface ClinicalScenarioOption {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface ClinicalScenario {
  id: string;
  badge: string;
  setting: string;
  title: string;
  vignette: string;
  vitals: { label: string; value: string; critical?: boolean }[];
  question: string;
  options: ClinicalScenarioOption[];
  pearl: string;
}

export const CALCIUM_CLINICAL_SCENARIOS: ClinicalScenario[] = [
  {
    id: 'case-mtp',
    badge: 'Vaka 1 · Ameliyathane',
    setting: 'Acil Travma Laparotomisi',
    title: 'Masif Transfüzyon & Vazopresöre Dirençli Hipotansiyon',
    vignette:
      'Pelvik kırık ve dalak laserasyonu nedeniyle acil laparotomi altındaki 70 kg hastaya son 45 dakikada 6 Ü ES ve 4 Ü TDP verildi. Noradrenalin 0,25 mcg/kg/dk’ya çıkılmasına rağmen OAB 52 mmHg, EKG’de QTc 510 ms ölçüldü.',
    vitals: [
      { label: 'iCa²⁺', value: '0,72 mmol/L', critical: true },
      { label: 'pH / EtCO₂', value: '7,34 / 36 mmHg' },
      { label: 'QTc', value: '510 ms', critical: true },
      { label: 'Mg²⁺', value: '1,7 mg/dL', critical: true }
    ],
    question: 'Bu aşamada Türkiye preparatlarıyla en doğru ve güvenli acil müdahale hangisidir?',
    options: [
      {
        id: 'a',
        text: 'Kan transfüzyon setinden 1 ampul TR kalsiyum 30 saniyede hızlı IV puşe etmek',
        isCorrect: false,
        feedback:
          'İki kritik güvenlik ihlali: (1) Kan setinden kalsiyum vermek hat içi pıhtılaşmaya yol açar; (2) < 2 dk hızlı IV puşe bradikardi ve ağır hipotansiyon yapar.'
      },
      {
        id: 'b',
        text: 'Ayrı IV hattan 2–3 ampul TR kalsiyumu 10–15 dk yavaş IV verip ardından 0,5–1,5 mg/kg/saat infüzyon ve farklı hattan 2 g MgSO₄ eklemek',
        isCorrect: true,
        feedback:
          'Doğru! Sitrat şelasyonuna bağlı ağır semptomatik hipokalsemide (iCa²⁺ 0,72 + şok + QTc uzaması) ayrı hattan 2–3 ampul TR yavaş bolus (≈ 190–285 mg elementel Ca), devam eden transfüzyonda sürekli infüzyon ve eşlik eden hipomagnezeminin (< 2,0 mg/dL) ayrı hattan düzeltilmesi gerekir.'
      },
      {
        id: 'c',
        text: 'Asidozu düzeltmek için önce 2 ampul NaHCO₃ verip aynı lümenden 1 ampul kalsiyum uygulamak',
        isCorrect: false,
        feedback:
          'Yanlış! NaHCO₃ alkaloz yaratarak iCa²⁺’yı daha da düşürür ve aynı hattan kalsiyumla birleştiğinde CaCO₃ çökelmesi yapar.'
      },
      {
        id: 'd',
        text: 'Kan ürünü bittikten sonra total kalsiyum/albümin düzeltmesiyle karar vermek',
        isCorrect: false,
        feedback:
          'Yanlış! Kritik cerrahi hastada düzeltilmiş kalsiyum güvenilmezdir ve iCa²⁺ < 0,80 mmol/L koagülopati + vazopresör direnci yarattığından acil tedavi geciktirilemez.'
      }
    ],
    pearl:
      'Masif transfüzyonda hedef iCa²⁺ > 0,90 mmol/L (tercihen 1,10–1,30 mmol/L). 1 g CaCl₂ ≈ 3 ampul TR eşdeğerliğini unutmayın.'
  },
  {
    id: 'case-thyroid',
    badge: 'Vaka 2 · PACU / Post-op',
    setting: 'Total Tiroidektomi Sonrası 18. Saat',
    title: 'Ekstübasyon Sonrası Stridor ve Perioral Uyuşma',
    vignette:
      'Büyük multinodüler guatr nedeniyle total tiroidektomi yapılan 54 yaşındaki kadın hastada post-op 18. saatte ağız çevresinde karıncalanma, ellerde kasılma ve giderek artan inspiratuar stridor gelişiyor. Boyun pansumanında hematom yok.',
    vitals: [
      { label: 'iCa²⁺', value: '0,78 mmol/L', critical: true },
      { label: 'pH / PaCO₂', value: '7,49 / 28 mmHg', critical: true },
      { label: 'Trousseau', value: 'Pozitif (+)', critical: true },
      { label: 'QTc', value: '488 ms', critical: true }
    ],
    question: 'Bu hastada öncelikli yönetim yaklaşımı nasıl olmalıdır?',
    options: [
      {
        id: 'a',
        text: 'Hastayı sakinleştirip hiperventilasyona devam etmesini sağlamak ve oral kalsiyum karbonat başlamak',
        isCorrect: false,
        feedback:
          'Yanlış! Hiperventilasyonun yarattığı respiratuar alkaloz (pH 7,49) iCa²⁺’yı daha da düşürerek laringospazmı ağırlaştırır; akut stridorda oral tedavi yetersizdir.'
      },
      {
        id: 'b',
        text: 'Havayolunu güvenceye hazırlarken EKG altında 1–2 ampul TR kalsiyumu 50–100 mL izotonik içinde 10–15 dk yavaş IV uygulamak, anksiyeteyi/hiperventilasyonu yatıştırmak ve 15–30 dk sonra iCa²⁺ + Mg²⁺ kontrolü yapmak',
        isCorrect: true,
        feedback:
          'Doğru! Post-tiroidektomi laringospazmı hayatı tehdit eden semptomatik hipokalsemi acilidir. Acil yavaş IV kalsiyum bolusu + hiperventilasyonun kontrolü + 15–30 dk sonra kan gazı ve Mg²⁺ kontrolü temel yaklaşımdır.'
      },
      {
        id: 'c',
        text: 'Sadece IV steroid ve soğuk buhar verip kalsiyum düzeyi < 0,70 mmol/L olursa replasman yapmak',
        isCorrect: false,
        feedback:
          'Yanlış! Semptomatik laringospazm ve tetani varlığında düzey 0,78 olsa bile derhal IV kalsiyum replasmanı endikedir.'
      },
      {
        id: 'd',
        text: 'Tek başına 1 ampul IM kalsiyum uygulamak',
        isCorrect: false,
        feedback:
          'Yanlış! Kalsiyum tuzları IM veya SC uygulandığında ciddi doku nekrozu yapar ve akut laringospazmda hızla etki etmez.'
      }
    ],
    pearl:
      'Tiroid/paratiroid cerrahisi sonrası ilk 24–72 saatte paratiroid iskemisi veya aç kemik sendromu ekstübasyon sonrası stridor/laringospazm ayırıcı tanısında ilk sıradadır.'
  },
  {
    id: 'case-sepsis',
    badge: 'Vaka 3 · Yoğun Bakım',
    setting: 'YBÜ · Ürosepsis',
    title: 'Septik Şokta Asemptomatik Hafif Hipokalsemi (Marino Paradoksu)',
    vignette:
      'Ürosepsis nedeniyle YBÜ’de izlenen, düşük doz noradrenalinle (0,06 mcg/kg/dk) hemodinamisi stabil 68 yaşındaki entübe hastanın rutin sabah kan gazında iCa²⁺ 0,92 mmol/L saptanıyor. EKG’de QTc 420 ms, kanama yok.',
    vitals: [
      { label: 'iCa²⁺', value: '0,92 mmol/L' },
      { label: 'pH', value: '7,38' },
      { label: 'QTc', value: '420 ms' },
      { label: 'Hemodinami', value: 'Stabil (OAB 72)' }
    ],
    question: 'Marino & YBÜ kanıtlarına göre en doğru klinik karar nedir?',
    options: [
      {
        id: 'a',
        text: 'iCa²⁺ 1,25 mmol/L olana kadar her 4 saatte bir 3 ampul TR kalsiyum bolusu vermek',
        isCorrect: false,
        feedback:
          'Yanlış! Sepsiste iCa²⁺ > 0,80 mmol/L iken agresif rutin replasman mortaliteyi azaltmaz; aksine hücre içi kalsiyum yüklenmesiyle organ hasarını artırabilir.'
      },
      {
        id: 'b',
        text: 'Rutin IV kalsiyum bolusundan kaçınmak; altta yatan sepsisi tedavi etmek, alkalozdan kaçınmak ve iCa²⁺ + Mg²⁺ trendini yakından izlemek',
        isCorrect: true,
        feedback:
          'Doğru! Sepsis paradoksu (Marino kuralı): Semptomatik tablo, QTc uzaması veya iCa²⁺ < 0,80 mmol/L yoksa stabil sepsis hastasında rutin agresif IV kalsiyum replasmanı önerilmez.'
      },
      {
        id: 'c',
        text: 'Albümin 2,4 g/dL olduğu için düzeltilmiş kalsiyum formülüyle tedaviye başlamak',
        isCorrect: false,
        feedback:
          'Yanlış! YBÜ’de albümin düzeltme formülü güvenilmezdir; karar daima doğrudan kan gazı iCa²⁺ ve klinik bulgularla verilir.'
      },
      {
        id: 'd',
        text: 'Hastayı hiperventile ederek iCa²⁺ düzeyini yükseltmek',
        isCorrect: false,
        feedback:
          'Yanlış! Hiperventilasyon alkaloz oluşturarak iCa²⁺ düzeyini yükseltmez, tam tersine düşürür.'
      }
    ],
    pearl:
      'Sepsis Paradoksu: iCa²⁺ < 0,80 mmol/L veya semptom/QTc uzaması kesin tedavi edilir; stabil sepsiste > 0,80 mmol/L için rutin agresif bolus yapılmaz.'
  },
  {
    id: 'case-hyper-crisis',
    badge: 'Vaka 4 · Preop & YBÜ',
    setting: 'Akciğer Ca · Elektif Ortopedi Konsültasyonu',
    title: 'Hiperkalsemik Kriz, Digoksin Kullanımı ve Preoperatif Karar',
    vignette:
      'Metastatik skuamöz hücreli akciğer kanseri olan, kronik atriyal fibrilasyon nedeniyle digoksin kullanan 65 yaşındaki hasta elektif kalça operasyonu öncesi konfüze ve yoğun poliürik. Total Ca 14,8 mg/dL, iCa²⁺ 1,76 mmol/L, kreatinin 1,9 mg/dL (CrCl 38 mL/dk).',
    vitals: [
      { label: 'Total Ca / iCa²⁺', value: '14,8 / 1,76', critical: true },
      { label: 'QTc / PR', value: '335 ms / 230 ms', critical: true },
      { label: 'Volüm', value: 'Ağır Hipovolemi', critical: true },
      { label: 'İlaç', value: 'Digoksin (+)', critical: true }
    ],
    question: 'Bu hastada ilk basamak doğru yönetim sırası hangisidir?',
    options: [
      {
        id: 'a',
        text: 'Elektif cerrahiyi erteleme; Ringer Laktat 250 mL/saat + hemen 80 mg IV Furosemid başla',
        isCorrect: false,
        feedback:
          'Üç kritik hata: (1) Total Ca > 12 mg/dL elektif cerrahi için kontrendikasyondur; (2) Ringer Laktat kalsiyum içerir; (3) Hipovolemik hastaya erken Furosemid verilmesi ABH ve hiperkalsemiyi ağırlaştırır.'
      },
      {
        id: 'b',
        text: 'Elektif cerrahiyi ertele; %0,9 NaCl 200–300 mL/saat ile agresif hidrasyon (hedef idrar 100–150 mL/saat), köprü Kalsitonin + Zoledronik asit 4 mg IV planla ve digoksin toksisitesi için sürekli EKG izle',
        isCorrect: true,
        feedback:
          'Doğru! Hiperkalsemik krizde (> 14 mg/dL) elektif cerrahi kesinlikle ertelenir. 1. basamak %0,9 NaCl hidrasyonudur (Furosemid rutin değil!). Hızlı etki için Kalsitonin (4–6 sa) + kalıcı kontrol için Zoledronik asit (CrCl ≥ 30) başlanır ve digoksin toksisitesi izlenir.'
      },
      {
        id: 'c',
        text: 'Hipoventilasyon sağlayarak hafif respiratuar asidoz ile kalsiyumu düşür',
        isCorrect: false,
        feedback:
          'Yanlış! Asidoz (hipoventilasyon) kalsiyumu albüminden ayırarak serbest iCa²⁺ düzeyini tehlikeli biçimde daha da yükseltir.'
      },
      {
        id: 'd',
        text: 'Tek başına Prednizon 40 mg PO başla ve ertesi gün ameliyata al',
        isCorrect: false,
        feedback:
          'Yanlış! Glukokortikoidler yalnızca kalsitriol aracılı (lenfoma, sarkoidoz, D vit toksisitesi) hiperkalsemide etkilidir ve etkisi 2–5 günde başlar.'
      }
    ],
    pearl:
      'Total Ca > 12 mg/dL elektif cerrahiye kontrendikedir. Ringer Laktat yok, erken Furosemid yok, hipoventilasyon yok; CrCl < 30 ise bifosfonat yerine Denosumab 120 mg SC.'
  },
  {
    id: 'case-hyperk',
    badge: 'Vaka 5 · Acil / YBÜ',
    setting: 'Akut Böbrek Hasarı · Monitör Alarmı',
    title: 'Hiperkalemik Geniş QRS (Sine-Wave) & TR Ampul Dozu',
    vignette:
      'Anürik böbrek yetmezliği olan 72 yaşındaki hastanın monitöründe aniden QRS genişliyor ve sine-wave paterni beliriyor; kan gazında K⁺ 7,5 mEq/L, pH 7,24. Hastanın tek periferik 18G damar yolu var ve hemşire NaHCO₃ ampulünü aynı puşeye hazırlamış.',
    vitals: [
      { label: 'K⁺', value: '7,5 mEq/L', critical: true },
      { label: 'EKG', value: 'Geniş QRS / Sine-Wave', critical: true },
      { label: 'pH', value: '7,24', critical: true },
      { label: 'Damar Yolu', value: '18G Periferik' }
    ],
    question: 'Kardiyak arresti önlemek için ilk 5 dakikada en doğru uygulama nedir?',
    options: [
      {
        id: 'a',
        text: '3 ampul TR kalsiyumu (~285 mg elementel Ca ≈ 1 g CaCl₂) 5–10 dk yavaş IV vererek membranı stabilize et; NaHCO₃’ı aynı hattan ASLA verme (ayrı hat veya bol %0,9 NaCl yıkama)',
        isCorrect: true,
        feedback:
          'Doğru! Geniş QRS / sine-wave hiperkalemi acilinde 1 g CaCl₂ eşdeğeri olarak 3 ampul TR kalsiyum 5–10 dk yavaş IV uygulanır (1–3 dk’da membran stabilizasyonu). NaHCO₃ ile aynı hattan verilirse CaCO₃ çökelmesi oluşur.'
      },
      {
        id: 'b',
        text: 'Kalsiyum potasyumu düşürdüğü için tek başına 1 ampul TR verip başka tedaviye gerek duymamak',
        isCorrect: false,
        feedback:
          'Yanlış! Kalsiyum serum K⁺ düzeyini düşürmez, yalnızca 30–60 dk süreyle miyokardı korur; eşzamanlı insülin+dekstroz, beta-2 agonist ve diyaliz planlanmalıdır. Ayrıca sine-wave’de 1 ampul yetersiz kalabilir.'
      },
      {
        id: 'c',
        text: 'Kalsiyumu NaHCO₃ ile aynı enjektörde karıştırıp tek seferde vermek',
        isCorrect: false,
        feedback:
          'Yanlış! Kalsiyum + NaHCO₃ anında çözünmeyen kalsiyum karbonat çökeltisi oluşturur.'
      },
      {
        id: 'd',
        text: 'Periferik hattan doğrudan seyreltmeden CaCl₂ vermek',
        isCorrect: false,
        feedback:
          'Yanlış! Türkiye’de standart periferik güvenli form Ca-glukonat/levülinat (~95 mg/ampul) olup 3 ampul TR eşdeğeri kullanılır; %10 CaCl₂ ekstravazasyonda ağır doku nekrozu nedeniyle santral hat gerektirir.'
      }
    ],
    pearl:
      'Hiperkalemide sivri T / PR uzamasında 1–2 ampul TR (3–5 dk), geniş QRS / sine-wave / arrestte 3 ampul TR (5–10 dk); digoksin kullananlarda 20–30 dk yavaş infüzyon.'
  }
];
