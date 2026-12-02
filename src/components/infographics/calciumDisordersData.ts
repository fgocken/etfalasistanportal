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

export type EtiologyFilterGroup = 'all' | 'surgical-endo' | 'icu-chelation' | 'drugs' | 'renal-metabolic';

export interface CalciumEtiologyRow {
  id: string;
  group: Exclude<EtiologyFilterGroup, 'all'>;
  groupLabel: string;
  categoryTitle: string;
  specificCauses: string[];
  labProfile: string;
  mechanism: string;
  perioperativeIcuNote: string;
}

export interface AwakeVsSedatedFinding {
  system: string;
  awakePresentation: string;
  sedatedAnesthetizedPresentation: string;
}

export interface DisorderClinicalProfile {
  id: CalciumPathwayId;
  name: string;
  rangeBadge: string;
  shortSummary: string;
  pathophysiologyNote: string;
  awakeTitle: string;
  awakeSubtitle: string;
  sedatedTitle: string;
  sedatedSubtitle: string;
  findings: AwakeVsSedatedFinding[];
  perioperativeRules: { title: string; detail: string }[];
  icuRules: { title: string; detail: string }[];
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
        'Serum Mg²⁺ < 2,0 mg/dL ise rutin replasmanda 1 ampul TR %15 (1,5 g) MgSO₄’ı en az 1,5–2 saatte yavaş IV infüzyonla kalsiyumdan farklı bir IV hattan ver (hızlı 15–30 dk infüzyon >%50 renal kayıp ve hipotansiyon yapar; 5–15 dk bolus yalnız acil Torsades de Pointes’te uygulanır).'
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
        'Bolus pik etkisi 30–60 dk içinde redistribüsyonla geriler. Masif transfüzyon, RCA-CRRT, akut pankreatit ve aç kemik sendromunda sürekli infüzyon gerekir; yüksek derişimli sürekli infüzyon periferik damarda kalsinozis kutis ve nekroz yapabileceğinden SVK veya FDA dilüsyonu şarttır.',
      action:
        'SVK (Konsantre): 10 ampul TR (100 mL) + 100 mL %0,9 NaCl/%5 D = 200 mL (~4,75 mg/mL) → 70 kg için ~7–22 mL/saat. Periferik Hat (FDA DailyMed): 10 ampul TR + 900 mL = 1.000 mL (~0,95 mg/mL; ~37–111 mL/saat). 30–60 dk’da bir kan gazıyla titre et; stabilleşince 1.000–3.000 mg/gün oral Ca ± Kalsitriol (0,25–1 mcg/gün) geç.'
    }
  ],
  hiperkalsemi: [
    {
      id: 'hyper-1',
      stepNumber: 1,
      title: 'Doğrulama, Şiddet & Preoperatif Karar',
      subtitle: 'iCa²⁺ > 1,30 mmol/L veya Total Ca > 10,5 mg/dL',
      category: 'dx',
      categoryLabel: 'Tanı / Ölçüm',
      edge: 'Başlangıç',
      threshold: 'Normal: 1,10–1,30 · Erteleme: Total Ca > 12 (iCa²⁺ > 1,50) · Kriz: > 14 (iCa²⁺ > 1,65)',
      rationale:
        'Olguların %90’ından fazlası malignite (PTHrP / osteolitik metastaz) veya primer hiperparatiroidizmdir. Nefrojenik diabetes insipidus ağır hipovolemi yapar. EKG’de QTc kısalması, PR uzaması, Osborn (J) dalgaları ve digoksin toksisitesi riski gelişir.',
      action:
        'Total Ca > 12 mg/dL (iCa²⁺ > 1,50 mmol/L) veya semptomatik tabloda elektif cerrahiyi ertele. EKG ve digoksin kullanımını sorgula. Ameliyatta patolojik kırık riskine karşı dikkatli pozisyonla; hipoventilasyondan (asidoz) kaçın ve NMB’yi TOF ile titre et.'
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
      subtitle: 'Kemik rezorpsiyonunun uzun süreli blokajı (Endocrine Society 2023)',
      category: 'tx',
      categoryLabel: 'Kalıcı Tedavi',
      edge: 'Eşzamanlı Başla',
      threshold: 'Etki başlangıcı: 24–72 saat · Etki süresi: 2–4 hafta',
      rationale:
        'Malignite hiperkalsemisinin temel kalıcı tedavisidir; Endocrine Society (2022/2023) kılavuzu malignite hiperkalsemisinde Denosumab’ı koşullu ilk seçenek ve bifosfonata dirençli olgularda standart olarak önerir. Ajan seçimi renal fonksiyona (CrCl) göre yapılır.',
      action:
        'CrCl ≥ 30 mL/dk: Tam rehidratasyon sonrası Zoledronik asit 4 mg IV (≥ 15–30 dk; FDA akut HCM tek dozunda hafif-orta KBH’de doz düşürme zorunlu değildir) veya Pamidronat 60–90 mg IV (≥ 2–4 saat yavaş infüzyon). CrCl < 30 mL/dk: Denosumab (FDA Kara Kutu Uyarısı: ağır/uzamış hipokalsemi riski! 60 mg veya 0,3 mg/kg SC azaltılmış dozu değerlendir, 25-OH-D bak ve 2–4 hafta yakın iCa²⁺ izle).'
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

export const HYPOCALCEMIA_ETIOLOGIES: CalciumEtiologyRow[] = [
  {
    id: 'hypo-et-1',
    group: 'surgical-endo',
    groupLabel: 'Cerrahi & Endokrin',
    categoryTitle: '1. Paratiroid / PTH Eksikliği (Hipoparatiroidizm)',
    specificCauses: [
      'Cerrahi Hipoparatiroidizm (En sık kalıcı/geçici neden: Total tiroidektomi, paratiroidektomi, radikal boyun/larinks diseksiyonu)',
      'Otoimmün Hipoparatiroidizm (Otoimmün Poliglandüler Sendrom Tip 1 — kandidiyazis + Addison + hipoparatiroidi)',
      'Konjenital / Genetik: DiGeorge Sendromu (22q11.2 delesyonu), aktive edici CaSR mutasyonu (otozomal dominant hipokalsemi)',
      'İnfiltratif / Destrüktif: Hemokromatoz, Wilson hastalığı, metastatik infiltrasyon, boyun radyoterapisi'
    ],
    labProfile: '↓ PTH · ↑ Fosfat (PO₄³⁻) · ↓ 1,25(OH)₂D',
    mechanism:
      'PTH yokluğunda osteoklastik kemik rezorpsiyonu, distal tübüler Ca²⁺ geri emilimi ve renal 1-α-hidroksilaz aktivitesi durur; fosfat atılamaz.',
    perioperativeIcuNote:
      'Boyun cerrahisi sonrası ilk 6–48 saatte seri iCa²⁺ izlenmeli; ekstübasyon sonrası ani stridor/laringospazmda hematomla birlikte ilk akla gelmelidir.'
  },
  {
    id: 'hypo-et-2',
    group: 'surgical-endo',
    groupLabel: 'Cerrahi & Endokrin',
    categoryTitle: '2. Aç Kemik Sendromu (Hungry Bone Syndrome)',
    specificCauses: [
      'Ağır Primer veya Tersiyer Hiperparatiroidizm nedeniyle paratiroidektomi sonrası',
      'Ağır Tirotoksikoz / Graves hastalığında tiroidektomi sonrası',
      'İleri osteitis fibrosa cystica, preoperatif çok yüksek ALP ve büyük paratiroid adenomu varlığı'
    ],
    labProfile: '↓↓ Ca²⁺ · ↓↓ Fosfat (PO₄³⁻) · ↓↓ Mg²⁺ · ↑ ALP',
    mechanism:
      'PTH’nın aniden düşmesiyle osteoklastik yıkım durur, osteoblastik kemik yapımı hızla devam eder; dolaşımdaki Ca²⁺, PO₄³⁻ ve Mg²⁺ kemik matriksine hücum eder.',
    perioperativeIcuNote:
      'Cerrahi hipoparatiroidizmden farkı fosfatın YÜKSEK değil DÜŞÜK olmasıdır. Yüksek doz sürekli IV kalsiyum infüzyonu + Mg + fosfat + kalsitriol gerektirir.'
  },
  {
    id: 'hypo-et-3',
    group: 'renal-metabolic',
    groupLabel: 'Renal & Metabolik',
    categoryTitle: '3. Magnezyum Bozuklukları (Fonksiyonel Hipoparatiroidizm)',
    specificCauses: [
      'Ağır Hipomagnezemi (Serum Mg²⁺ < 1,0–1,2 mg/dL): Kronik alkolizm, malnütrisyon, kronik diyare/fistül',
      'Renal Mg Kaybı Yapan İlaçlar: Sisplatin, aminoglikozidler, amfoterisin B, loop/tiyazid diüretikler, siklosporin/takrolimus',
      'Uzun süreli Proton Pompa İnhibitörü (PPI) kullanımı (TRPM6 bağırsak kanalı inhibisyonu)',
      'Ağır Hipermagnezemi (Preeklampsi/eklampside yüksek doz MgSO₄ infüzyonu → CaSR üzerinden PTH baskılanması)'
    ],
    labProfile: '↓↓ Mg²⁺ (veya ↑↑ Mg²⁺) · ↓/Normal PTH · Dirençli ↓ iCa²⁺',
    mechanism:
      'Hücre içi Mg²⁺ adenilat siklaz için zorunlu kofaktördür; eksikliğinde hem paratiroidden PTH sekresyonu durur hem de kemik/böbrekte PTH direnci gelişir.',
    perioperativeIcuNote:
      'Magnezyum (< 2,0 mg/dL) düzeltilmeden verilen IV kalsiyum bolusları yalnızca geçici etki gösterir; farklı IV hattan 1 ampul TR %15 (1,5 g) MgSO₄ en az 1,5–2 saatte yavaş IV verilmelidir (5–15 dk hızlı bolus yalnız Torsades acilinde).'
  },
  {
    id: 'hypo-et-4',
    group: 'icu-chelation',
    groupLabel: 'YBÜ & Şelasyon',
    categoryTitle: '4. İntravasküler Şelasyon & Akut Kompleksleşme (OR/YBÜ #1)',
    specificCauses: [
      'Masif Kan Transfüzyonu (Özellikle TDP ve trombosit süspansiyonlarındaki sitrat antikoagülanı)',
      'Sitratlı Sürekli Renal Replasman Tedavisi (RCA-CRRT) ve terapötik plazmaferez / lökoferez',
      'Akut Hiperfosfatemi: Rabdomiyoliz, Tümör Lizis Sendromu (TLS), akut böbrek hasarı, IV/oral/enema (Fleet) fosfat yükü',
      'Akut Nekrotizan Pankreatit (Peripankreatik yağ nekrozunda serbest yağ asitleriyle Ca²⁺ sabunlaşması + glukagon/kalsitonin salınımı)',
      'Toksik Şelasyon: Hidroflorik asit (HF) yanığı, etilen glikol intoksikasyonu (Ca-oksalat), hızlı yüksek hacimli albümin infüzyonu'
    ],
    labProfile: '↓↓ iCa²⁺ · Total Ca Normal veya ↑ (Sitrat birikiminde Total/iCa > 2,5)',
    mechanism:
      'Serbest iCa²⁺ sitrat, fosfat, yağ asitleri veya florür ile biyolojik olarak inaktif kompleksler oluşturur; total kalsiyum normal görünse bile aktif iCa²⁺ çökebilir.',
    perioperativeIcuNote:
      'Şok, hipotermi (< 35°C) ve karaciğer yetmezliğinde sitratın hepatik metabolizması durur; masif transfüzyonda iCa²⁺ > 0,90 mmol/L hedeflenmelidir.'
  },
  {
    id: 'hypo-et-5',
    group: 'icu-chelation',
    groupLabel: 'YBÜ & Şelasyon',
    categoryTitle: '5. Akut Alkaloz & Mekanik Ventilasyon Kaymaları',
    specificCauses: [
      'İatrojenik mekanik hiperventilasyon (Respiratuar alkaloz — PaCO₂ < 30 mmHg)',
      'Uyanık hastada ağrı, anksiyete veya post-op stridor/hipoksi kaynaklı hiperventilasyon',
      'Hızlı IV Sodyum Bikarbonat (NaHCO₃) infüzyonu, masif NG aspirasyon veya diüretik kaynaklı metabolik alkaloz'
    ],
    labProfile: '↑ pH (> 7,45) · ↓ iCa²⁺ (Her +0,1 pH → −0,04/0,05 mmol/L) · Total Ca Sabit',
    mechanism:
      'Alkalozda albüminin negatif yüklü karboksil gruplarından H⁺ ayrılır ve serbest Ca²⁺ albümine bağlanır; toplam kalsiyum değişmeden iCa²⁺ hızla düşer.',
    perioperativeIcuNote:
      'Anestezi sırasında hipokalsemik hastayı hiperventile etmek laringospazm, hipotansiyon ve QTc uzamasını anında tetikler.'
  },
  {
    id: 'hypo-et-6',
    group: 'icu-chelation',
    groupLabel: 'YBÜ & Şelasyon',
    categoryTitle: '6. Sepsis, Ağır Yanık ve Kritik Hastalık (YBÜ Hipokalsemisi)',
    specificCauses: [
      'Gram-negatif ve Gram-pozitif septik şok, ağır SIRS, politravma',
      'Geniş yüzeyli termal yanıklar',
      'Kardiyopulmoner bypass (KPB) ve ekstrakorporeal membran oksijenasyonu (ECMO)'
    ],
    labProfile: '↓ iCa²⁺ (sıklıkla 0,80–1,05 mmol/L) · ↑ IL-6 / Prokalsitonin · ↓ Albümin',
    mechanism:
      'Proinflamatuar sitokinler (IL-1β, IL-6, TNF-α) paratiroid CaSR ekspresyonunu artırarak PTH salınımını baskılar, renal 1-α-hidroksilazı inhibe eder ve hücre içine Ca²⁺ sızıntısına yol açar.',
    perioperativeIcuNote:
      'Marino Sepsis Paradoksu: iCa²⁺ < 0,80 mmol/L veya semptom/QTc uzaması kesin tedavi edilir; stabil sepsiste > 0,80 iken agresif bolus hücresel Ca yükünü artırabilir.'
  },
  {
    id: 'hypo-et-7',
    group: 'renal-metabolic',
    groupLabel: 'Renal & Metabolik',
    categoryTitle: '7. D Vitamini Eksikliği, KBH ve PTH Direnci',
    specificCauses: [
      'D Vitamini Eksikliği / Malabsorpsiyon: Bariatrik cerrahi (Roux-en-Y), çölyak, kısa bağırsak, kronik pankreatit, kolestaz',
      'Kronik Böbrek Hastalığı (KBH Evre 4–5): Renal 1-α-hidroksilaz kaybı (↓ Kalsitriol) + hiperfosfatemi',
      'Ağır Karaciğer Sirozu (25-hidroksilasyon bozukluğu)',
      'Psödohipoparatiroidizm (Tip 1a Albright kalıtsal osteodistrofisi — uç organ Gsα reseptör direnci; PTH yüksek!)'
    ],
    labProfile: '↑↑ PTH (Sekonder HPT) · ↓ veya ↑ PO₄³⁻ (KBH’de ↑) · ↓ 25-OH-D / 1,25(OH)₂D',
    mechanism:
      'Aktif D vitamini (kalsitriol) olmadığında intestinal kalsiyum emilimi %10–15’e düşer; paratiroid kompansatuar olarak PTH salgısını artırır.',
    perioperativeIcuNote:
      'KBH hastalarında hem bazal hipokalsemi hem de metabolik asidoz vardır; asidoz NaHCO₃ ile hızla düzeltilirse maskelenmiş hipokalsemi akut tetani/aritmiye dönüşür!'
  },
  {
    id: 'hypo-et-8',
    group: 'drugs',
    groupLabel: 'İlaçlar & Psödo',
    categoryTitle: '8. İlaç Kaynaklı Hipokalsemi & Psödohipokalsemi',
    specificCauses: [
      'Güçlü Antirezorptifler: Zoledronik asit, Pamidronat, Denosumab (özellikle KBH veya D vit eksikliği varsa ağır/uzamış hipokalsemi!), Kalsitonin',
      'Kalsimimetikler: Sinakalset (Cinacalcet — diyaliz hastalarında CaSR duyarlılığını artırır)',
      'Şelatör / Nefrotoksik İlaçlar: Foskarnet (doğrudan iCa²⁺ şelasyonu!), Sisplatin, Pentamidin, Aminoglikozidler',
      'Diğer İlaçlar: Loop diüretikleri (Furosemid → hiperkalsiüri), Fenitoin / Fenobarbital / Karbamazepin (D vit katabolizması)',
      'Psödohipokalsemi (iCa²⁺ NORMAL!): Hipoalbüminemi ve Gadolinyum kontrast ajanları (gadodiamid kolorimetrik total Ca ölçümünü bozar)'
    ],
    labProfile: 'İlaçlarda ↓ iCa²⁺ · Psödohipokalsemide ↓ Total Ca ama NORMAL iCa²⁺ (1,10–1,30)',
    mechanism:
      'Osteoklast blokajı, renal Ca/Mg kaybı veya doğrudan şelasyon. Psödohipokalsemide ise yalnız bağlı fraksiyon veya laboratuvar ölçümü etkilenir.',
    perioperativeIcuNote:
      'Düşük total kalsiyum gördüğünüzde tedavi vermeden önce mutlaka kan gazında iCa²⁺ ile gerçek hipokalsemiyi doğrulayın.'
  }
];

export const HYPERCALCEMIA_ETIOLOGIES: CalciumEtiologyRow[] = [
  {
    id: 'hyper-et-1',
    group: 'surgical-endo',
    groupLabel: 'Cerrahi & Endokrin',
    categoryTitle: '1. Primer & Tersiyer Hiperparatiroidizm (PTH Bağımlı — ~%45)',
    specificCauses: [
      'Primer Hiperparatiroidizm (PHPT — Ayaktan hastada #1 neden): Soliter Paratiroid Adenomu (%80–85)',
      'Paratiroid Hiperplazisi (%10–15 — Sporadik veya MEN-1 [Paratiroid + Pankreas + Hipofiz] / MEN-2A [Paratiroid +MTK + Feokromositoma])',
      'Paratiroid Karsinomu (<%1 — Genellikle Total Ca > 14–15 mg/dL, boyunda kitle ve ağır kemik/böbrek tutulumu)',
      'Tersiyer Hiperparatiroidizm (Uzun süreli KBH / diyaliz veya renal transplant sonrası otonom PTH salınımı)',
      'Ailesel Hipokalsiürik Hiperkalsemi (FHH — İnaktive edici CaSR mutasyonu; İdrar Ca/Kr klirens oranı < 0,01)'
    ],
    labProfile: '↑ veya Uygunsuz Normal PTH · ↓ Fosfat (Tersiyerde ↑) · ↑ Kalsitriol · Hiperkalsiüri (FHH’de hipokalsiüri)',
    mechanism:
      'Otonom PTH salınımı osteoklastik kemik rezorpsiyonunu, renal tübüler Ca²⁺ geri emilimini ve kalsitriol aracılı bağırsak emilimini sürekli uyarır.',
    perioperativeIcuNote:
      'MEN-2A şüphesi olan paratiroidektomi hastasında ameliyat öncesi mutlaka Feokromositoma dışlanmalıdır! FHH’de paratiroidektomi kontrendikedir.'
  },
  {
    id: 'hyper-et-2',
    group: 'icu-chelation',
    groupLabel: 'Malignite & YBÜ',
    categoryTitle: '2. Malignite İlişkili Hiperkalsemi (Yatan/YBÜ Hastasında #1 — ~%45)',
    specificCauses: [
      'Hümoral Malignite Hiperkalsemisi (%80 — PTHrP Aracılı): Skuamöz hücreli karsinomlar (akciğer, baş-boyun, özofagus, serviks), renal hücreli Ca, mesane, meme ve over Ca',
      'Lokal Osteolitik Hiperkalsemi (%20 — RANKL / IL-6 / MIP-1α Aracılı): Multipl Miyelom, meme kanseri yaygın kemik metastazları, lösemi',
      'Kalsitriol (1,25(OH)₂D) Üreten Tümörler: Hodgkin ve Non-Hodgkin Lenfomalar',
      'Ektopik PTH Salgılayan Tümörler (Çok nadir: Küçük hücreli akciğer Ca, nöroendokrin tümörler)'
    ],
    labProfile: '↓↓ PTH (Baskılı < 20 pg/mL) · ↑ PTHrP veya Osteolitik Lezyon · Hızlı Yükselen Ca (> 13–14 mg/dL)',
    mechanism:
      'Tümör kaynaklı PTHrP veya lokal osteolitik sitokinler masif kemik yıkımı yapar; PHPT’ye göre çok daha hızlı geliştiği için ağır semptom ve hiperkalsemik krizle başvurur.',
    perioperativeIcuNote:
      'Ameliyat masasına transferde patolojik kırık riski çok yüksektir. Multipl miyelomda böbrek yetmezliği sık olduğundan nefrotoksik ajanlardan ve NSAİİ’lerden kaçının.'
  },
  {
    id: 'hyper-et-3',
    group: 'renal-metabolic',
    groupLabel: 'Granülomatöz & Vit D',
    categoryTitle: '3. D Vitamini Toksisitesi ve Granülomatöz Hastalıklar (Kalsitriol Aracılı)',
    specificCauses: [
      'Eksojen D Vitamini İntoksikasyonu (Yüksek doz D3/D2 ampul/damla veya Kalsitriol / Alfakalsidol kullanımı)',
      'Sarkoidoz (En sık granülomatöz neden)',
      'Tüberküloz, mantar enfeksiyonları (histoplazmoz, koksidioidomikoz), berilyoz, lepra',
      'Hodgkin / Non-Hodgkin lenfoma, Crohn hastalığı, yabancı cisim / silikon granülomları'
    ],
    labProfile: '↓↓ PTH · ↑↑ 1,25(OH)₂D (Kalsitriol) veya ↑↑ 25-OH-D (> 150 ng/mL) · ↑ Fosfat',
    mechanism:
      'Aktive makrofajlardaki 1-α-hidroksilaz enzimi PTH ve negatif feedback’ten bağımsız olarak aşırı kalsitriol üretir; bağırsaktan Ca²⁺ ve PO₄³⁻ emilimi patlar.',
    perioperativeIcuNote:
      'Bu grup Glukokortikoid tedavisine (Hidrokortizon 200–400 mg/gün IV veya Prednizon 40–60 mg PO) en iyi yanıt veren hiperkalsemi etiyolojisidir.'
  },
  {
    id: 'hyper-et-4',
    group: 'drugs',
    groupLabel: 'İlaçlar & İatrojenik',
    categoryTitle: '4. İlaç Kaynaklı Hiperkalsemi & Süt-Alkali Sendromu',
    specificCauses: [
      'Tiyazid Diüretikleri (Hidroklorotiyazid, İndapamid, Klortalidon — distal tübülde Ca²⁺ geri emilimini artırır)',
      'Lityum (Paratiroid CaSR eşiğini yükselterek PTH salınımını uyarır)',
      'Süt-Alkali (Kalsiyum-Alkali) Sendromu: Osteoporoz/dispepsi için aşırı Kalsiyum Karbonat + bikarbonat/antasit alımı',
      'A Vitamini İntoksikasyonu ve Retinoidler (İzotretinoin, ATRA — doğrudan osteoklast aktivasyonu)',
      'Teofilin toksisitesi, Teriparatid (rekombinant PTH), yoğun bakımda aşırı IV kalsiyum / TPN uygulaması'
    ],
    labProfile: 'Süt-Alkali Triadı: ↑ Ca²⁺ + Metabolik Alkaloz (↑ HCO₃⁻) + Akut Böbrek Hasarı (↓ PTH)',
    mechanism:
      'Azalmış renal kalsiyum atılımı (tiyazid/alkaloz), artmış bağırsak yükü veya doğrudan kemik rezorpsiyonu. Alkaloz böbrekten kalsiyum atılımını daha da kilitler.',
    perioperativeIcuNote:
      'Tiyazid kullanan hastada hafif hiperkalsemi saptandığında ilaç kesilir; 2–4 hafta sonra kalsiyum normale dönmezse altta yatan Primer HPT araştırılır.'
  },
  {
    id: 'hyper-et-5',
    group: 'surgical-endo',
    groupLabel: 'Cerrahi & Endokrin',
    categoryTitle: '5. PTH Dışı Endokrin Nedenler (Tiroid, Adrenal, Feokromositoma)',
    specificCauses: [
      'Tirotoksikoz / Hipertiroidi (T3 ve T4’ün doğrudan osteoklastik kemik rezorpsiyonunu hızlandırması — %15–20 hastada)',
      'Akut Adrenal Yetmezlik / Addison Krizi (Hemokonsantrasyon, azalmış GFR, artmış proksimal tübüler Ca emilimi)',
      'Feokromositoma (MEN-2A kapsamında PHPT ile birlikte veya tümörden doğrudan PTHrP üretimi)',
      'VIPoma (WDHA sendromu — vazoaktif intestinal peptid aracılı osteoklast uyarımı) ve Akromegali'
    ],
    labProfile: '↓↓ PTH · Spesifik hormon bozukluğu (↓ TSH / ↑ sT4, ↓ Kortizol, ↑ Metanefrin)',
    mechanism:
      'Tiroid hormonları kemik döngüsünü hızlandırır; adrenal krizde ise kortizol eksikliği ve ağır hipovolemi renal kalsiyum klirensini düşürür.',
    perioperativeIcuNote:
      'Adrenal krizdeki hiperkalsemi %0,9 NaCl + IV Hidrokortizon (100 mg bolus → 200 mg/gün) tedavisiyle hızla normale döner.'
  },
  {
    id: 'hyper-et-6',
    group: 'icu-chelation',
    groupLabel: 'Malignite & YBÜ',
    categoryTitle: '6. İmmobilizasyon ve Yüksek Kemik Döngüsü (YBÜ Hiperkalsemisi)',
    specificCauses: [
      'Uzamış YBÜ Yatışı ve Tam İmmobilizasyon (Özellikle genç/adolesan hastalar)',
      'Spinal Kord Yaralanması (Parapleji / Kuadripleji) ve yaygın çoklu kırıklar / politravma',
      'Geniş yanıklar (kronik fazda immobilizasyonla birlikte)',
      'Paget Kemik Hastalığı olan hastanın yatak istirahatine alınması'
    ],
    labProfile: '↓ PTH · ↑ İdrar Kalsiyumu (Hiperkalsiüri) · ↑ İyonize Ca²⁺ (Başlangıç: 1–4 hafta)',
    mechanism:
      'İskelet üzerindeki mekanik yük kalktığında osteoblastik yapım durur, osteoklastik yıkım hızlanır; böbrek yetmezliği de varsa kalsiyum hızla yükselir.',
    perioperativeIcuNote:
      'Erken mobilizasyon, %0,9 NaCl hidrasyonu ve dirençli YBÜ immobilizasyon hiperkalsemisinde düşük doz Zoledronik asit / Pamidronat veya Kalsitonin etkilidir.'
  },
  {
    id: 'hyper-et-7',
    group: 'renal-metabolic',
    groupLabel: 'Granülomatöz & Vit D',
    categoryTitle: '7. Rabdomiyoliz İyileşme Fazı ve Kronik Böbrek Hastalığı',
    specificCauses: [
      'Rabdomiyoliz kaynaklı Akut Böbrek Hasarının (ABH) poliürik iyileşme (diüretik) fazı',
      'KBH’de Adinamik Kemik Hastalığı (Düşük kemik döngüsü nedeniyle kalsiyumun kemiğe tamponlanamaması)',
      'KBH hastasında yüksek doz kalsiyum bazlı fosfat bağlayıcılar (Ca-asetat / Ca-karbonat) + D vitamini analogları veya yüksek Ca diyalizatı'
    ],
    labProfile: 'Bifazik seyir: Oligürik fazda ↓↓ Ca²⁺ → Poliürik iyileşme fazında ↑↑ Ca²⁺',
    mechanism:
      'Rabdomiyolizin akut fazında hasarlı kas dokusuna çöken kalsiyum-fosfat tuzları, böbrek iyileşip poliüri başladığında ve kalsitriol yükseldiğinde dolaşıma geri mobilize olur.',
    perioperativeIcuNote:
      'Rabdomiyolizin erken fazında (ağır semptom/hiperkalemi yoksa) agresif kalsiyum verilmesinden kaçınılmasının temel nedeni bu geç faz "rebound hiperkalsemi" riskidir!'
  },
  {
    id: 'hyper-et-8',
    group: 'drugs',
    groupLabel: 'İlaçlar & İatrojenik',
    categoryTitle: '8. Yalancı (Psödo) Hiperkalsemi (Total Ca Yüksek, iCa²⁺ Normal!)',
    specificCauses: [
      'Hiperalbüminemi (Şiddetli dehidratasyon, hemokonsantrasyon veya kan alırken uzun süreli turnike uygulanması)',
      'Paraproteinemi: Multipl Miyelom veya Waldenström makroglobulinemisinde anormal IgG/IgM’nin kalsiyumu bağlaması',
      'Esansiyel trombositoz / ağır lökositoz (in vitro potasyum ve kalsiyum artefaktı)'
    ],
    labProfile: '↑ Total Kalsiyum · NORMAL Kan Gazı iCa²⁺ (1,10–1,30 mmol/L) · Semptom Yok',
    mechanism:
      'Protein/paraprotein bağlı kalsiyum fraksiyonu artmıştır ancak biyolojik aktif serbest iCa²⁺ tamamen normaldir.',
    perioperativeIcuNote:
      'Multipl miyelomda hem gerçek osteolitik hiperkalsemi hem de paraproteine bağlı psödohiperkalsemi görülebilir; agresif tedavi öncesi mutlaka kan gazı iCa²⁺ bakılmalıdır!'
  }
];

export const DISORDER_CLINICAL_PROFILES: Record<CalciumPathwayId, DisorderClinicalProfile> = {
  hipokalsemi: {
    id: 'hipokalsemi',
    name: 'Hipokalsemi',
    rangeBadge: 'iCa²⁺ < 1,10 mmol/L · Total Ca < 8,5 mg/dL',
    shortSummary:
      'Ekstraselüler iCa²⁺ düştüğünde voltaj kapılı sodyum kanallarının eşik potansiyeli dinlenim potansiyeline yaklaşır (nöromüsküler hiperirritabilite / tetani) ancak miyokard ve damar düz kasında hücre içi Ca²⁺ azlığına bağlı kontraktilite çöküşü (negatif inotropi ve vazopresör direnci) gelişir.',
    pathophysiologyNote:
      'Uyanık hastada nöromüsküler hipereksitabilite ön plandayken, genel anestezi ve NMB altındaki hastada tüm iskelet kası bulguları silinir ve tablo doğrudan kardiyovasküler kollaps veya ekstübasyon laringospazmı olarak ortaya çıkar.',
    awakeTitle: 'Uyanık Hastada Hipokalsemi (Klasik Nöromüsküler Tablo)',
    awakeSubtitle: 'Servis · Preoperatif · PACU / Post-op',
    sedatedTitle: 'Anestezili / Sedatize Hastada Hipokalsemi (Maskelenmiş Tablo)',
    sedatedSubtitle: 'Ameliyathane · Entübe YBÜ',
    findings: [
      {
        system: 'Nöromüsküler & Duyusal',
        awakePresentation:
          'Erken dönemde ağız çevresinde (perioral), dilde, el ve ayak parmak uçlarında uyuşma/karıncalanma (parestezi), kas krampları, fasikülasyonlar ve hiperrefleksi.',
        sedatedAnesthetizedPresentation:
          'İnhalasyon/IV anestezikler, sedatifler ve kas gevşeticiler (NMB) parestezi ile tetaniyi TAMAMEN GİZLER. Bunun yerine non-depolarizan NMB bloğu beklenenden çok uzun sürer (uzamış TOF toparlanması).'
      },
      {
        system: 'Tetani & Provokasyon Testleri',
        awakePresentation:
          'Karpopedal spazm ("ebelik eli"), Chvostek bulgusu (fasiyal sinire kulak önünde vurmakla yüz kaslarında seğirme) ve Trousseau bulgusu (Tansiyon manşonu sistolik +20 mmHg’de 3 dk şişirilince karpopedal spazm — daha spesifik, %94).',
        sedatedAnesthetizedPresentation:
          'Chvostek ve Trousseau anestezi altında değerlendirilemez; ancak turnike veya tansiyon manşonu şişirilen kolda NMB etkisi geçerken lokal spazm görülebilir.'
      },
      {
        system: 'Hava Yolu & Solunum',
        awakePresentation:
          'Akut inspiratuar stridor, ses kısıklığı, laringospazm, bronkospazm (astım atağını taklit eden wheezing) ve anksiyete kaynaklı hiperventilasyon (alkaloz yaptıkça tabloyu kısır döngüyle ağırlaştırır!).',
        sedatedAnesthetizedPresentation:
          'Entübe iken fark edilmez (yalnızca bronkospazm / havayolu basıncı artışı olabilir); ancak EKSTÜBASYON ANINDA özellikle tiroid/paratiroid cerrahisi sonrası ani, tam obstrüktif laringospazm ve desatürasyonla patlak verir.'
      },
      {
        system: 'Kardiyovasküler & Hemodinami',
        awakePresentation:
          'Hafif-orta olguda tansiyon normaldir; ağır/kronik hipokalsemide çarpıntı, dispne ve geri dönüşümlü dilate kardiyomiyopati / kalp yetmezliği gelişebilir.',
        sedatedAnesthetizedPresentation:
          'EN ÖNEMLİ İNTRAOPERATİF BULGU: Sıvı ve yüksek doz vazopresörlere (noradrenalin/adrenalin) dirençli derin hipotansiyon, miyokardiyal depresyon (volatil ve propofol ile sinerjik!), bradikardi ve elektromekanik disosiasyon (PEA).'
      },
      {
        system: 'EKG & Ritim',
        awakePresentation:
          'Faz 2 plato uzamasına bağlı izoelektrik ST segment uzaması ve QTc uzaması (> 450–470 ms); T dalgası genellikle normal kalır.',
        sedatedAnesthetizedPresentation:
          'Monitörde ilerleyici QTc uzaması (> 480–500 ms), 2:1 AV blok ve polimorfik VT (Torsades de Pointes) — özellikle hipomagnezemi ve hipokalemi de eşlik ediyorsa.'
      },
      {
        system: 'SSS & Koagülasyon (Faktör IV)',
        awakePresentation:
          'Huzursuzluk, irritabilite, konfüzyon, deliryum, fokal veya jeneralize tonik-klonik nöbetler (tetani olmadan ilk bulgu olabilir!), kronikte bazal ganglion kalsifikasyonu.',
        sedatedAnesthetizedPresentation:
          'Nöbet sedasyonla maskelenir (non-konvülzif status veya gecikmiş uyanma). Masif transfüzyonda iCa²⁺ < 0,80 mmol/L altına indiğinde Faktör IV yetersizliği ve trombosit disfonksiyonuyla cerrahi sahada yaygın mikrovasküler sızıntı/koagülopati.'
      }
    ],
    perioperativeRules: [
      {
        title: 'Preoperatif Erteleme Eşiği',
        detail:
          'Semptomatik hipokalsemi, QTc uzaması (> 450–470 ms) veya iCa²⁺ < 0,90 mmol/L varsa elektif cerrahi ertelenir ve ameliyat öncesi IV kalsiyum + magnezyum ile optimize edilir.'
      },
      {
        title: 'Anestezik Ajan & Hemodinami',
        detail:
          'Volatil anestezikler (sevofluran, desfluran) ve propofolün negatif inotropik/vazodilatatör etkisi ağırlaşır; indüksiyonda yavaş titrasyon veya ketamin/etomidat tercih edilir.'
      },
      {
        title: 'Ventilasyon Kuralı (Alkaloz Yasağı)',
        detail:
          'Hiperventilasyondan kesinlikle kaçınılır! Her +0,1 pH artışı iCa²⁺ düzeyini ~0,04–0,05 mmol/L düşürür; normokapni (EtCO₂ 35–40 mmHg) korunmalıdır.'
      },
      {
        title: 'NMB & Kantitatif TOF',
        detail:
          'Azalmış presinaptik ACh salınımı nedeniyle non-depolarizan NMB (roküronyum, veküronyum, atraküryum) etkisi potansiyalize olur ve uzar; kantitatif TOF monitörizasyonu şarttır.'
      }
    ],
    icuRules: [
      {
        title: 'Sepsis Paradoksu (Marino Kuralı)',
        detail:
          'Semptomatik hasta, QTc uzaması veya iCa²⁺ < 0,80–0,90 mmol/L kesin tedavi edilir. Ancak stabil sepsiste iCa²⁺ > 0,80 mmol/L iken rutin agresif bolus mortaliteyi azaltmaz, hücre içi Ca²⁺ yüklenmesiyle organ hasarını artırabilir.'
      },
      {
        title: 'Sitratlı CRRT (RCA-CRRT) & Oran > 2,5 Triadı',
        detail:
          'Filtre sonrası iCa²⁺ 0,25–0,35, sistemik iCa²⁺ 1,10–1,20 mmol/L hedeflenir. Total Ca (mmol/L) / sistemik iCa²⁺ > 2,5 + artan anyon açıklı metabolik asidoz + yükselen Ca infüzyon ihtiyacı sitrat birikimini doğrular; kan akımını (Qb) düşür, eflüent/diyalizat akımını (Qd/Qeff) artır veya sitratsız moda geç.'
      },
      {
        title: 'Zorunlu Magnezyum Kontrolü (Yavaş İnfüzyon)',
        detail:
          'Serum Mg²⁺ < 2,0 mg/dL ise PTH salınımı ve etkisi kilitlenir; farklı IV hattan 1 ampul TR %15 (1,5 g) MgSO₄ en az 1,5–2 saatte yavaş IV verilmeden hipokalsemi düzelmez (5–15 dk bolus yalnız acil Torsades’te).'
      },
      {
        title: 'Masif Transfüzyon & Şelasyon',
        detail:
          'TDP ve trombosit hızı yüksekse her 4–6 ünitede kan gazı iCa²⁺ bakılır; hedef iCa²⁺ > 0,90 mmol/L (tercihen 1,10–1,30 mmol/L) olacak şekilde ayrı hattan bolus/infüzyon uygulanır.'
      }
    ]
  },
  hiperkalsemi: {
    id: 'hiperkalsemi',
    name: 'Hiperkalsemi',
    rangeBadge: 'iCa²⁺ > 1,30 mmol/L · Total Ca > 10,5 mg/dL (Kriz > 14 mg/dL / iCa²⁺ > 1,65)',
    shortSummary:
      'Ekstraselüler iCa²⁺ yükseldiğinde dış membran yüzey yüklerini perdeleyerek voltaj kapılı Na⁺ kanallarının eşik potansiyelini daha pozitif (daha az negatif) değere kaydırır (dinlenim potansiyelinden uzaklaşır → nöronal/düz kas depresyonu, letarji, ileus), miyokard aksiyon potansiyeli Faz 2 platosu kısalır (QTc kısalması, aritmi) ve renal tübülde CaSR uyarımıyla ADH direnci (nefrojenik Dİ ve ağır hipovolemi) gelişir.',
    pathophysiologyNote:
      'Uyanık hastada klasik "Stones, Bones, Groans, Thrones & Psychiatric Overtones" tablosu görülürken; anestezili veya YBÜ’de sedatize hastada bu yakınmalar gizlenir ve tablo indüksiyon şoku, psödo-STEMI / Osborn dalgası, AV blok, digoksin toksisitesi veya ameliyat sonrası uyanmama (koma) ile karşımıza çıkar.',
    awakeTitle: 'Uyanık Hastada Hiperkalsemi ("Stones, Bones, Groans & Overtones")',
    awakeSubtitle: 'Servis · Preoperatif Poliklinik · Acil',
    sedatedTitle: 'Anestezili / Sedatize Hastada Hiperkalsemi (Maskelenmiş Kriz)',
    sedatedSubtitle: 'Ameliyathane · Entübe YBÜ',
    findings: [
      {
        system: 'Nöropsikiyatrik & Bilinç ("Overtones")',
        awakePresentation:
          'Hafifte halsizlik, yorgunluk, anksiyete, depresyon, konsantrasyon güçlüğü; orta-ağırda (> 12–14 mg/dL) konfüzyon, dizartri, halüsinasyon, deliryum, somnolans, stupor ve hiperkalsemik koma.',
        sedatedAnesthetizedPresentation:
          'Anestezi ve sedasyon altında deliryum/letarji fark edilmez; ameliyat sonunda veya sedasyon kesildiğinde "GECİKMİŞ UYANMA / POSTOPERATİF KOMA" olarak ortaya çıkar ve yanlışlıkla rezidüel anestezik/opioid etkisi sanılabilir!'
      },
      {
        system: 'Renal & Volüm ("Stones & Thrones")',
        awakePresentation:
          'Henle kulpu ve toplayıcı kanalda CaSR aktivasyonuyla ADH direnci (Nefrojenik Diabetes İnsipidus) → yoğun poliüri, noktüri ve şiddetli susama (polidipsi); böbrek taşı (nefrolitiyazis) ve nefrokalsinozis.',
        sedatedAnesthetizedPresentation:
          'Entübe/anestezili hasta su içemediği için poliüri hızla AĞIR İNTRAVASKÜLER HİPOVOLEMİ ve prerenal Akut Böbrek Hasarına (ABH) ilerler. Yüksek idrar çıkışı yanıltıcı biçimde "yeterli volüm" sanılarak hipovolemi gözden kaçırılabilir!'
      },
      {
        system: 'Kardiyovasküler & Hemodinami',
        awakePresentation:
          'Vasküler düz kas tonusu artışına bağlı kronik hipertansiyon veya ağır poliüri/kusmaya bağlı ortostatik hipotansiyon, taşikardi ve mukozal kuruluk.',
        sedatedAnesthetizedPresentation:
          'Gizli ağır hipovolemi nedeniyle ANESTEZİ İNDÜKSİYONUNDA VE POZİTİF BASINÇLI VENTİLASYONDA ANİ DERİN HİPOTANSİYON / KARDİYOVASKÜLER KOLLAPS. Akut iyatrojenik kalsiyum yüklenmesinde ise şiddetli vazokonstriksiyon ve hipertansiyon.'
      },
      {
        system: 'EKG & İleti Sistemi',
        awakePresentation:
          'ST segment kısalmasına bağlı QTc kısalması (< 360 ms), PR uzaması (1. derece AV blok) ve sinüs bradikardisi.',
        sedatedAnesthetizedPresentation:
          'Monitörde belirgin QTc kısalması (< 340 ms), QRS genişlemesi, ileri AV blok / tam kalp bloğu, ağır krizde (> 15–16 mg/dL) OSBORN (J) DALGASI, ST elevasyonu (akut MI / STEMI taklidi!) ve DİGOKSİN KULLANAN HASTADA ÖLÜMCÜL VENTRİKÜLER ARİTMİ / VF!'
      },
      {
        system: 'Gastrointestinal ("Groans")',
        awakePresentation:
          'İştahsızlık, inatçı bulantı-kusma (hipovolemiyi derinleştirir), düz kas hipotonisine bağlı ağır kabızlık, peptik ülser (gastrin uyarımı) ve akut pankreatit kaynaklı kuşak tarzı karın ağrısı.',
        sedatedAnesthetizedPresentation:
          'Karın ağrısı ve bulantı maskelenir; postoperatif veya YBÜ’de dirençli PARALİTİK İLEUS, yüksek nazogastrik drenaj, enteral beslenme intoleransı, batın distansiyonu ve sessiz akut pankreatit ile bulgu verir.'
      },
      {
        system: 'Kas-İskelet & NMB ("Bones")',
        awakePresentation:
          'Proksimal kas güçsüzlüğü, hipotonisite, derin tendon reflekslerinde azalma (hiporefleksi), yaygın kemik ağrıları, osteopeni ve litik metastaz/osteitis fibrosada spontan kırıklar.',
        sedatedAnesthetizedPresentation:
          'Ameliyat masasına transfer ve pozisyonlamada SESSİZ PATOLOJİK KIRIK (vertebralar, uzun kemikler) veya laringoskopide servikal/mandibular hasar riski! Non-depolarizan NMB ajanlarına ÖNGÖRÜLEMEZ YANIT (direnç veya kas güçsüzlüğünde uzamış blok — TOF şart).'
      }
    ],
    perioperativeRules: [
      {
        title: 'Preoperatif Erteleme Eşiği (> 12 mg/dL · iCa²⁺ > 1,50)',
        detail:
          'Total Ca > 12 mg/dL (iCa²⁺ > 1,50 mmol/L) veya semptomatik hiperkalsemi elektif cerrahi için KONTRENDİKEDİR (> 14 mg/dL veya iCa²⁺ > 1,65 = hiperkalsemik kriz). Önce %0,9 NaCl hidrasyonu ve antirezorptif tedavi ile optimize edilir.'
      },
      {
        title: 'Sıvı Seçimi (%0,9 NaCl vs Ringer Laktat Yasağı)',
        detail:
          'Perioperatif sıvı olarak yalnızca %0,9 NaCl kullanılır (idrar çıkışı > 100–150 mL/saat hedeflenir). Ringer Laktat kalsiyum (~1,4–1,5 mmol/L) içerdiği için KESİNLİKLE KULLANILMAZ.'
      },
      {
        title: 'Ventilasyon Kuralı (Asidoz / Hipoventilasyon Yasağı)',
        detail:
          'Hipoventilasyondan (respiratuar asidoz) kesinlikle kaçınılır! Asidozda H⁺ iyonları kalsiyumu albüminden kopararak serbest iCa²⁺ düzeyini akut aritmi/arrest eşiğine yükseltir.'
      },
      {
        title: 'Pozisyonlama, TOF & Digoksin Uyarısı',
        detail:
          'Osteopeni ve litik kemik lezyonları nedeniyle masa transferi ve pozisyonlama çok nazik yapılmalıdır. NMB dozu kantitatif TOF ile titre edilir; digoksin kullananlarda hipokalemi ve kalsiyum yüksekliği ölümcül aritmi yapar.'
      }
    ],
    icuRules: [
      {
        title: '1. Basamak: Agresif %0,9 NaCl Hidrasyonu',
        detail:
          'Tedavinin temel taşıdır: 200–300 mL/saat IV %0,9 NaCl ile ağır hipovolemi düzeltilir, GFR artırılır ve proksimal tübülde sodyumla yarışmalı kalsiürez sağlanır (hedef idrar 100–150 mL/saat).'
      },
      {
        title: 'Furosemid Tuzağı (Rutin Verilmez!)',
        detail:
          'Hipovolemik hastaya erken Furosemid verilmesi volüm kaybını derinleştirip tübüler kalsiyum geri emilimini artırarak hiperkalsemiyi KÖTÜLEŞTİRİR. Yalnızca tam övolemi sonrası sıvı yükü / kalp yetmezliği varsa eklenir.'
      },
      {
        title: 'Köprü Kalsitonin + Kalıcı Bifosfonat / Denosumab',
        detail:
          'Hızlı düşüş için Kalsitonin (4–8 IU/kg SC/IM 12 saatte bir; 4–6 sa başlar, 48 sa taşifilaksi) ile eşzamanlı Zoledronik asit 4 mg IV (≥15–30 dk) veya Pamidronat 60–90 mg IV (≥2–4 sa). CrCl < 30 mL/dk ise Denosumab (FDA Kara Kutu Uyarısı: ağır/ölümcül hipokalsemi riski → 60 mg / 0,3 mg/kg SC düşün, 25-OH-D ve 2–4 hafta iCa²⁺ izle).'
      },
      {
        title: 'Kalsitriol Aracılıda Steroid & Krizde Diyaliz',
        detail:
          'Lenfoma, sarkoidoz ve D vit toksisitesinde Hidrokortizon 200–400 mg/gün IV (veya Prednizon 40–60 mg PO). Total Ca > 18 mg/dL, koma, aritmi veya anürik KKY/ABH’de düşük/sıfır Ca diyalizatlı acil HD/CRRT.'
      }
    ]
  }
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
    dose: 'SVK (Konsantre): 10 ampul TR + 100 mL = 200 mL (4,75 mg/mL) · Periferik (FDA): 10 ampul TR + 900 mL = 1.000 mL (0,95 mg/mL)',
    monitoring: '0,5–1,5 mg/kg/saat elementel Ca (70 kg: SVK 7,4–22,1 mL/sa · Periferik 36,8–110,5 mL/sa). 4,75 mg/mL yalnız SVK’dan verilir (periferikte kalsinozis kutis/nekroz riski). 30–60 dk’da bir iCa²⁺ ile titre et.'
  },
  {
    stage: '3. Eşlik Eden Hipomagnezemi',
    context: 'Serum Mg²⁺ < 2,0 mg/dL',
    dose: '1 ampul TR %15 (1,5 g) MgSO₄ IV (en az 1,5–2 saat yavaş infüzyon)',
    monitoring: 'Mg düzeltilmeden hipokalsemi dirençli kalır. Kalsiyumdan farklı IV hattan yavaş verilir (15–30 dk hızlı infüzyon >%50 renal kayıp ve hipotansiyon yapar; 5–15 dk bolus yalnız acil Torsades’te).'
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
    agent: 'Zoledronik asit 4 mg IV (≥15–30 dk) veya Pamidronat 60–90 mg IV (≥2–4 sa)',
    onsetDuration: '24–72 saat / 2–4 hafta',
    clinicalRole: 'Malignite hiperkalsemisinin temel tedavisidir (Endocrine Society 2023 Denosumab’ı koşullu ilk seçenek / dirençli olgularda önerir). CrCl < 30 mL/dk’da bifosfonat yerine Denosumab seçilir; ancak FDA Kara Kutu Uyarısı nedeniyle ağır/ölümcül hipokalsemiye karşı azaltılmış doz (60 mg veya 0,3 mg/kg SC), 25-OH-D kontrolü ve 2–4 hafta sık iCa²⁺ takibi şarttır.'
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

export interface HyperContraindicatedItem {
  id: string;
  agent: string;
  category: string;
  riskLevel: 'contraindicated' | 'caution';
  riskLabel: string;
  mechanism: string;
  safeAlternative: string;
}

export const HYPERCALCEMIA_AVOID_MATRIX: HyperContraindicatedItem[] = [
  {
    id: 'avoid-rl',
    agent: 'Ringer Laktat / Kalsiyumlu Dengeli Solüsyonlar',
    category: 'IV Sıvı',
    riskLevel: 'contraindicated',
    riskLabel: 'Kesinlikle Kullanılmaz',
    mechanism: 'Ringer Laktat ~1,4–1,5 mmol/L (2,7–3 mEq/L) kalsiyum içerir; kalsiyum yükünü artırır ve kalsiürezi engeller.',
    safeAlternative: '%0,9 Sodyum Klorür (İzotonik NaCl) 200–300 mL/saat IV (proksimal tübülde Na-Ca yarışmasıyla kalsiürez sağlar).'
  },
  {
    id: 'avoid-thiazide',
    agent: 'Tiyazid Diüretikleri (Hidroklorotiyazid, İndapamid, Klortalidon)',
    category: 'Diüretik',
    riskLevel: 'contraindicated',
    riskLabel: 'Kesinlikle Kesilmeli',
    mechanism: 'Distal kıvrımlı tübülde kalsiyum geri emilimini doğrudan artırır ve volüm daralmasıyla hiperkalsemiyi derinleştirir.',
    safeAlternative: 'Derhal kesilir; yalnızca tam övolemi sağlandıktan sonra sıvı yükü gelişirse Loop diüretiği (Furosemid) kullanılır.'
  },
  {
    id: 'avoid-early-furosemide',
    agent: 'Dehidrate Hastada Erken / Rutin Furosemid',
    category: 'Diüretik Tuzağı',
    riskLevel: 'contraindicated',
    riskLabel: 'Övolemi Öncesi Kontrendike',
    mechanism: 'Nefrojenik Dİ nedeniyle zaten ağır hipovolemik olan hastada erken Furosemid GFR’yi düşürür ve proksimal Ca geri emilimini artırır.',
    safeAlternative: 'Önce %0,9 NaCl ile tam intravasküler doluluk ve 100–150 mL/saat idrar çıkışı sağla; sadece konjesyon/KKY varsa Furosemid ekle.'
  },
  {
    id: 'avoid-digoxin',
    agent: 'Digoksin / Kardiyak Glikozidler',
    category: 'Antiartmik / İnotrop',
    riskLevel: 'contraindicated',
    riskLabel: 'Ölümcül Aritmi / VF Riski',
    mechanism: 'Hiperkalsemi hücre içi Ca²⁺ yükünü artırarak digoksinin Na⁺/K⁺-ATPaz inhibisyonuyla güçlü sinerji yapar; AV blok ve refrakter VF tetikler.',
    safeAlternative: 'Digoksini durdur, eşlik eden hipokalemi ve hipomagnezemiyi agresif düzelt, hız kontrolü için beta-blokör veya amiodaron düşün.'
  },
  {
    id: 'avoid-zoledronate-ckd',
    agent: 'Ağır Böbrek Yetmezliğinde (CrCl < 30 mL/dk) Zoledronik Asit',
    category: 'Antirezorptif',
    riskLevel: 'caution',
    riskLabel: 'CrCl < 30 mL/dk’da Kaçın',
    mechanism: 'Zoledronik asit renal yolla atılır ve akut tübüler nekroz / kollapsing FSGS ile böbrek hasarını ağırlaştırabilir.',
    safeAlternative: 'CrCl < 30 mL/dk veya diyalizde Denosumab tercih edilir; ancak FDA Kara Kutu Uyarısı (ağır/uzamış hipokalsemi) nedeniyle 60 mg / 0,3 mg/kg SC azaltılmış doz düşün, 25-OH-D bak ve 2–4 hafta sık iCa²⁺ izle (alternatif: yavaş ≥4 sa düşük doz Pamidronat + HD).'
  },
  {
    id: 'avoid-lithium-vitd',
    agent: 'Lityum, Kalsiyum Takviyeleri, D/A Vitamini ve Antasitler',
    category: 'Eksojen Yük',
    riskLevel: 'contraindicated',
    riskLabel: 'Derhal Kesilmeli',
    mechanism: 'Bağırsak Ca emilimini (D vit/kalsiyum), kemik rezorpsiyonunu (A vit/retinoid) veya PTH eşiğini (lityum) artırarak tedaviyi bozar.',
    safeAlternative: 'TPN ve oral ilaç listesindeki tüm kalsiyum, D/A vitamini ve emilebilir alkali preparatlarını sıfırla.'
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
    routeNote: 'Periferik IV yavaş/seyreltilmiş bolus için güvenli; konsantre sürekli infüzyonda (4,75 mg/mL) SVK gerekir.'
  },
  {
    type: 'Yurtdışı %10 Ca-Glukonat (10 mL)',
    brandForm: 'ABD / AB standart glukonat (+ eser Ca-sakkarat)',
    saltContent: '1.000 mg Ca-glukonat monohidrat',
    elementalAndEquiv: '~90–93 mg (2,25–2,32 mmol) · 1:1 oranında 1 ampul TR’ye eşdeğer',
    routeNote: 'Periferik IV seyreltilmiş uygulama (sürekli infüzyon FDA standardı: 5,8–10 mg/mL).'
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
      '1–2 ampul TR (ağır şokta 3 ampul) 10–15 dk yavaş IV; devamında gerekirse 0,5–1,5 mg/kg/saat sürekli infüzyon (SVK konsantre 200 mL veya periferik dilüe 1.000 mL).'
  },
  {
    number: 2,
    title: 'Hiperkalemi Acilleri (Membran Stabilizasyonu)',
    mechanismAndContext:
      'Serum potasyumunu düşürmez; miyokardın eşik potansiyelini yükselterek 1–3 dk içinde aritmiyi önler (etki süresi 30–60 dk).',
    trDose:
      'Sivri T / PR uzamasında 1 ampul TR (2–5 dk); geniş QRS / sine-wave’de 2–3 ampul TR (2–5 dk; aktif kardiyak arrestte 1–2 dk). 5–10 dk sonra EKG düzelmezse tekrarlanabilir! Digoksin toksisitesinde öncelikle Digoksin-Fab düşün; kalsiyum zorunluysa 20–30 dk yavaş infüzyon.'
  },
  {
    number: 3,
    title: 'Masif Transfüzyon (Sitrat Toksisitesi)',
    mechanismAndContext:
      'Özellikle TDP ve trombositlerdeki sitratın bağladığı kalsiyumu yerine koyarak koagülasyon (Faktör IV) ve hemodinamiyi korur.',
    trDose:
      'Hedef iCa²⁺ > 0,90 mmol/L (tercihen 1,10–1,30). Ampirik her 4–6 ünite kan ürününde 1–2 ampul TR (hızlı TDP’de 2–3 ampul) veya sürekli infüzyon.'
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
    title: 'Kalsiyum Kanal Blokörü (KKB) Toksisitesi (Adjuvan)',
    mechanismAndContext:
      'L-tipi kalsiyum kanal blokajını yüksek ekstraselüler Ca²⁺ gradyanıyla aşarak miyokardiyal kontraktiliteyi ve SVR’yi destekler. Refrakter KKB şokunda temel kurtarma Yüksek Doz İnsülin Öglisemi (HIET) + vazopresördür; saf beta-blokör toksisitesinde kalsiyum kanıtı glukagon/HIET’e göre sınırlıdır.',
    trDose:
      'Yüksek doz bolus (2–3 ampul TR, 10 dk’da bir tekrarlanabilir) ardından iCa²⁺ takibiyle yüksek doz sürekli infüzyon (+ HIET & vazopresör).'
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
      'Sistemik toksisitede agresif IV kalsiyum bolusu/infüzyonu; lokal yanıklarda topikal %2,5 Ca-glukonat jeli veya seçilmiş ciddi olgularda intraarteriyel Ca-glukonat infüzyonu. Parmak/dijital yanıklarda SC enjeksiyon kompartman/iskemi riski nedeniyle önerilmez; %10 CaCl₂ ASLA SC veya intraarteriyel uygulanmaz!',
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
    statusLabel: 'Ayrı IV Hattan Yavaş Uygula',
    mechanism:
      'Yüksek konsantrasyonlarda kalsiyum sülfat (CaSO₄) çökelme riski ve farmakodinamik etkileşim nedeniyle aynı torba/hatta karıştırılmaz.',
    guidance:
      'Hipomagnezemi eşlik ediyorsa (Mg²⁺ < 2,0 mg/dL) rutin replasmanda 1 ampul TR %15 (1,5 g) MgSO₄’ı en az 1,5–2 saatte kalsiyumdan farklı bir IV damar yolundan verin (5–15 dk bolus yalnız acil Torsades’te).'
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
      'Bolus için 50–100 mL; sürekli infüzyonda SVK için 10 ampul TR + 100 mL (200 mL; 4,75 mg/mL), periferik hat için 10 ampul TR + 900 mL (1.000 mL; 0,95 mg/mL) kullanılır.'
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
  disorder: CalciumPathwayId | 'both';
  label: string;
  baseICa: number;
  startPh: number;
  targetPh: number;
  note: string;
}

export const ECG_PH_PRESETS: EcgPhPreset[] = [
  {
    id: 'normal',
    disorder: 'both',
    label: 'Normal Fizyoloji',
    baseICa: 1.20,
    startPh: 7.40,
    targetPh: 7.40,
    note: 'Normokalsemik bazal durum (iCa²⁺ 1,20 mmol/L, pH 7,40, normal QTc).'
  },
  {
    id: 'hyperventilation',
    disorder: 'hipokalsemi',
    label: 'Hiperventilasyon Alkalozu',
    baseICa: 1.02,
    startPh: 7.36,
    targetPh: 7.56,
    note: 'pH +0,20 artışıyla albümin bağlanması artar; sınırda olan iCa²⁺ semptomatik eşiğe (<0,95) geriler.'
  },
  {
    id: 'massive-tx',
    disorder: 'hipokalsemi',
    label: 'Masif Transfüzyon / Sitrat',
    baseICa: 0.72,
    startPh: 7.32,
    targetPh: 7.42,
    note: 'Sitrat şelasyonu + pH düzeltilmesiyle ağır hipokalsemi, QTc uzaması ve vazopresör direnci.'
  },
  {
    id: 'acidosis',
    disorder: 'hiperkalsemi',
    label: 'Hipoventilasyon Asidozu',
    baseICa: 1.42,
    startPh: 7.40,
    targetPh: 7.18,
    note: 'H⁺ artışı Ca²⁺’yı albüminden ayırır; serbest iCa²⁺ hızla kriz eşiğine (>1,50) yükselir!'
  },
  {
    id: 'hypercalcemic-crisis',
    disorder: 'hiperkalsemi',
    label: 'Hiperkalsemik Kriz (Osborn)',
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
  disorder: CalciumPathwayId;
  shortTag?: string;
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
    disorder: 'hipokalsemi',
    badge: 'Vaka 1 · Hipokalsemi · Ameliyathane',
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
        text: 'Ayrı IV hattan 2–3 ampul TR kalsiyumu 10–15 dk yavaş IV verip ardından 0,5–1,5 mg/kg/saat infüzyon ve farklı hattan 1 ampul TR %15 (1,5 g) MgSO₄’ı ≥ 1,5–2 saatte yavaş IV eklemek',
        isCorrect: true,
        feedback:
          'Doğru! Sitrat şelasyonuna bağlı ağır semptomatik hipokalsemide (iCa²⁺ 0,72 + şok + QTc uzaması) ayrı hattan 2–3 ampul TR yavaş bolus (≈ 190–285 mg elementel Ca), devam eden transfüzyonda sürekli infüzyon (SVK konsantre veya periferik FDA dilüe) ve eşlik eden hipomagnezeminin (< 2,0 mg/dL) ayrı hattan 1 ampul TR %15 (1,5 g) MgSO₄ ≥ 1,5–2 saatte yavaş infüzyonla düzeltilmesi gerekir.'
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
    disorder: 'hipokalsemi',
    badge: 'Vaka 2 · Hipokalsemi · PACU / Post-op',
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
    disorder: 'hipokalsemi',
    badge: 'Vaka 3 · Hipokalsemi · Yoğun Bakım',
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
    disorder: 'hiperkalsemi',
    badge: 'Vaka 4 · Hiperkalsemi · Preop & YBÜ',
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
          'Doğru! Hiperkalsemik krizde (> 14 mg/dL veya iCa²⁺ > 1,65 mmol/L) elektif cerrahi kesinlikle ertelenir. 1. basamak %0,9 NaCl hidrasyonudur (Furosemid rutin değil!). Hızlı etki için Kalsitonin (4–6 sa) + kalıcı kontrol için akut HCM tek doz Zoledronik asit 4 mg IV (≥ 15–30 dk, rehidratasyon sonrası; alternatif olarak Denosumab) başlanır ve digoksin toksisitesi izlenir.'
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
      'Total Ca > 12 mg/dL (iCa²⁺ > 1,50 mmol/L) elektif cerrahiye kontrendikedir. Ringer Laktat yok, erken Furosemid yok, hipoventilasyon yok; CrCl < 30 ise bifosfonat yerine Denosumab (60–120 mg SC + 25-OH-D ve yakın iCa²⁺ izlemi).'
  },
  {
    id: 'case-hyper-anesthesia',
    disorder: 'hiperkalsemi',
    badge: 'Vaka 5 · Hiperkalsemi · Ameliyathane & YBÜ',
    setting: 'Multipl Miyelom · Acil Dekompresyon & Ağır Böbrek Yetmezliği',
    title: 'Anestezi Altında Maskelenmiş Hiperkalsemi, Osborn Dalgası ve CrCl < 30 Seçimi',
    vignette:
      'Multipl miyelom ve akut kord basısı nedeniyle acil laminektomiye alınan 69 yaşındaki hastada indüksiyon sonrası derin hipotansiyon (OAB 48 mmHg), monitörde kısa QTc (328 ms) + Osborn (J) dalgası ve ameliyat sonunda uyanmama (koma) gelişiyor. Kan gazında iCa²⁺ 1,84 mmol/L (Total Ca 15,6 mg/dL), pH 7,22 (PaCO₂ 56 mmHg), kreatinin 3,8 mg/dL (CrCl 18 mL/dk).',
    vitals: [
      { label: 'iCa²⁺ / Total Ca', value: '1,84 / 15,6', critical: true },
      { label: 'pH / PaCO₂', value: '7,22 / 56 mmHg', critical: true },
      { label: 'EKG', value: 'QTc 328 ms · Osborn (+)', critical: true },
      { label: 'CrCl', value: '18 mL/dk (ABH)', critical: true }
    ],
    question: 'Anestezi altındaki bu hastada gecikmiş uyanma ve hiperkalsemik krizi yönetmek için en doğru kombinasyon nedir?',
    options: [
      {
        id: 'a',
        text: 'Hipoventilasyonu (PaCO₂ 56) derhal düzelterek normokapni sağla, %0,9 NaCl ile volümü yerine koy, Kalsitonin + Denosumab (60–120 mg SC; 25-OH-D ve yakın iCa²⁺ izlemiyle) başla ve düşük/sıfır Ca diyalizatlı acil HD/CRRT planla',
        isCorrect: true,
        feedback:
          'Doğru! Respiratuar asidoz (pH 7,22) kalsiyumu albüminden ayırarak iCa²⁺’yı daha da fırlatmıştır; normoventilasyon hemen sağlanmalıdır. Ağır böbrek yetmezliğinde (CrCl < 30 mL/dk) Zoledronik asit nefrotoksik olduğundan Denosumab + Kalsitonin tercih edilir; ancak FDA kara kutu uyarısı gereği CrCl < 30’da ciddi/uzamış hipokalsemi riski nedeniyle azaltılmış doz (60 mg veya 0,3 mg/kg SC) değerlendirilir, 25-OH-D ölçülür ve 2–4 hafta yakın iCa²⁺ izlenir. Komadaki krizde düşük/sıfır Ca diyalizatlı HD/CRRT en hızlı kurtarmadır.'
      },
      {
        id: 'b',
        text: 'Tam doz Zoledronik asit 4 mg IV 5 dakikada hızlı puşe yap ve Ringer Laktat ile sıvı yükle',
        isCorrect: false,
        feedback:
          'Yanlış! CrCl 18 mL/dk iken hızlı Zoledronik asit akut tübüler nekroz yapar ve Ringer Laktat kalsiyum içerdiği için kontrendikedir.'
      },
      {
        id: 'c',
        text: 'Uyanmamayı yalnızca rezidüel anestezik etkisine bağlayıp ekstübe ederek servise gönder',
        isCorrect: false,
        feedback:
          'Yanlış! Anestezi altındaki hastada hiperkalsemik kriz kendini indüksiyon hipotansiyonu, QTc kısalması/Osborn dalgası ve postoperatif koma ile gösterir.'
      },
      {
        id: 'd',
        text: 'Hiperkalsemiyi düşürmek için hastayı PaCO₂ 65 mmHg olacak şekilde hipoventile etmeye devam et',
        isCorrect: false,
        feedback:
          'Yanlış! Asidoz serbest iCa²⁺ düzeyini düşürmez, tam tersine albüminden kopararak ölümcül aritmi eşiğine yükseltir.'
      }
    ],
    pearl:
      'Anestezili hastada hiperkalsemik kriz: İndüksiyonda ağır hipovolemik şok + EKG’de QTc kısalması/Osborn dalgası + post-op uyanmama (koma). CrCl < 30 mL/dk ise düşük Ca diyalizatlı HD/CRRT + Denosumab (60–120 mg SC; FDA ağır hipokalsemi uyarısı nedeniyle 25-OH-D ve 2–4 hafta yakın iCa²⁺ takibi).'
  },
  {
    id: 'case-hyperk',
    disorder: 'hipokalsemi',
    shortTag: 'Hiperkalemi',
    badge: 'Vaka 6 · IV Kalsiyum Endikasyonu · Acil / YBÜ',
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
        text: '3 ampul TR kalsiyumu (~285 mg elementel Ca ≈ 1 g CaCl₂) EKG altında 2–5 dk yavaş IV vererek membranı stabilize et (5–10 dk’da QRS daralmazsa tekrarla); NaHCO₃’ı aynı hattan ASLA verme',
        isCorrect: true,
        feedback:
          'Doğru! Geniş QRS / sine-wave hiperkalemi acilinde 1 g CaCl₂ eşdeğeri olarak 3 ampul TR kalsiyum EKG altında 2–5 dk yavaş IV uygulanır (etki 1–3 dk’da başlar; 5–10 dk’da EKG düzelmezse tekrarlanır; aktif arrestte 1–2 dk). NaHCO₃ ile aynı hattan verilirse CaCO₃ çökelmesi oluşur — ayrı hat veya bol %0,9 NaCl yıkama şarttır.'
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
      'Hiperkalemide sivri T / PR uzamasında 1–2 ampul TR (2–5 dk), geniş QRS / sine-wave’de 3 ampul TR (2–5 dk; aktif arrestte 1–2 dk; 5–10 dk’da EKG düzelmezse tekrarla). Digoksin toksisitesi şüphesinde öncelik Digoksin-Fab antikorudur; zorunlu kalsiyum gerekiyorsa 20–30 dk yavaş infüzyon.'
  }
];
