export interface NivModeCard {
  id: string;
  title: string;
  badge: string;
  summary: string;
  clinicalPearl: string;
}

export interface NivContraindicationGroup {
  type: 'absolute' | 'relative';
  badge: string;
  items: string[];
  rationale: string;
}

export interface NivEvidenceCard {
  id: string;
  tier: 'strong' | 'conditional' | 'caution';
  tierLabel: string;
  title: string;
  citations: string;
  summary: string;
  nuanceOrWarning?: string;
}

export interface NivDiseaseProtocolRow {
  parameter: string;
  copd: string;
  acpe: string;
  hypoxemicPostop: string;
}

export interface NivSedationAgentRow {
  id: string;
  agent: string;
  badge: string;
  badgeTone: 'emerald' | 'amber' | 'sky' | 'rose';
  dose: string;
  advantages: string;
  risks: string;
  portalHref?: string;
}

export interface NivDayScheduleRow {
  day: string;
  daytimePlan: string;
  nightPlan: string;
  targetHours: string;
  intensityPct: number;
}

export interface NivHfncComboCard {
  id: string;
  badge: string;
  badgeTone: 'emerald' | 'sky' | 'teal' | 'amber';
  title: string;
  evidence: string;
  patientGroup: string;
  protocol: string;
  mechanismAndBenefit: string;
  bedsidePearl: string;
}

export interface NivHmvTransitionRow {
  group: string;
  timing: string;
  criteria: string;
  recommendedMode: string;
}

export interface NivAsynchronyRow {
  id: string;
  name: string;
  enName: string;
  mechanismAndWave: string;
  bedsideFix: string;
}

export interface NivComplicationRow {
  complication: string;
  incidence: string;
  preventionAndFix: string;
}

export interface NivClinicalCase {
  id: string;
  shortTag: string;
  title: string;
  setting: string;
  vitalsAndVent: string;
  abgAndLabs: string;
  stem: string;
  question: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
  takeaway: string;
}

export const NIV_MODES: NivModeCard[] = [
  {
    id: 'cpap',
    title: 'CPAP (Sürekli Pozitif Havayolu Basıncı)',
    badge: 'Sabit Tek Basınç',
    summary:
      'İnspiryum ve ekspiryum boyunca tek sabit pozitif basınç uygular; aktif inspiratuvar basınç desteği (PS) vermez. FRC’yi artırır, kollabe alveolleri açar, intrapulmoner şantı azaltır ve LV transmural basıncını düşürür.',
    clinicalPearl: 'Hiperkapni ve kas yorgunluğu olmayan AKPÖ, OSAS ve postoperatif atelektazide ilk tercihtir.'
  },
  {
    id: 'bipap',
    title: 'BiPAP ST / PSV + PEEP (İki Seviyeli Basınç)',
    badge: 'ΔP = IPAP − EPAP',
    summary:
      'EPAP (PEEP) üst havayolu açıklığını korur ve KOAH’ta intrinsik PEEP’i (PEEPi) dengeler. Alveoler ventilasyonu ve tidal volümü artıran asıl sürüş basıncı ΔP = IPAP − EPAP (Pressure Support / PS) farkıdır.',
    clinicalPearl:
      'PaCO₂’yi düşürmek için yalnız IPAP artırılır (ΔP büyür); hem IPAP hem EPAP eşit artırılırsa ΔP değişmez, yalnızca oksijenasyon artar!'
  },
  {
    id: 'nava',
    title: 'NAVA (Neurally Adjusted Ventilatory Assist)',
    badge: 'Nöral Senkroni (EAdi)',
    summary:
      'Özel nazogastrik/özofageal kateterle diyaframın elektriksel aktivitesini (EAdi) ölçerek tetikleme ve siklüs sonlandırmayı doğrudan solunum merkezine bağlar.',
    clinicalPearl: 'Maske kaçağından tamamen bağımsızdır; ağır KOAH ve zorlu NIV vakalarında hasta-ventilatör asenkronisini dramatik azaltır.'
  },
  {
    id: 'avaps',
    title: 'AVAPS / iVAPS (Hacim Garantili Hibrit Modlar)',
    badge: 'Hedef VT / VA Titrasyonu',
    summary:
      'Hedef tidal volümü (AVAPS: ~8 mL/kg PBW) veya hedef alveoler ventilasyonu (iVAPS) korumak için IPAP’ı belirlenen min–maks basınç penceresinde otomatik titre eder.',
    clinicalPearl:
      'OHS, nöromüsküler hastalıklar ve uyku evrelerine göre solunum dürtüsünün dalgalandığı kronik hiperkapnide etkindir; aşırı kaçakta ve akut ajitasyonda dikkatle izlenmelidir.'
  }
];

export const NIV_CONTRAINDICATIONS: NivContraindicationGroup[] = [
  {
    type: 'absolute',
    badge: 'Mutlak Kontrendikasyonlar',
    items: [
      'Kardiyak veya solunumsal arrest (apne / agonal solunum)',
      'Acil entübasyon gerektiren üst havayolu obstrüksiyonu (stridor, laringospazm, boyun hematomu)',
      'Kontrolsüz üst GİS kanaması veya durdurulamayan aktif kusma',
      'Maske oturmasını imkânsız kılan ağır yüz travması, yanık veya akut fasiyal cerrahi',
      'Drene edilmemiş (tüp takılmamış) pnömotoraks'
    ],
    rationale:
      'Pozitif basınç masif aspirasyonu ve tansiyon pnömotoraksı tetikler; arrest/obstrüksiyon varlığında endotrakeal entübasyonun gecikmesi ölümcüldür.'
  },
  {
    type: 'relative',
    badge: 'Göreceli Kontrendikasyonlar (Deneyimli YBÜ’de Seçilmiş İstisnalar)',
    items: [
      'Ağır bilinç bozukluğu (GKS < 10), şiddetli ajitasyon veya kooperasyon yokluğu (Hiperkapnik KOAH koması hariç!)',
      'Havayolu koruyucu reflekslerin kaybı, aşırı ve temizlenemeyen bronşiyal sekresyon',
      'Kontrolsüz şok (yüksek doz vazopressör ihtiyacı), malign ventriküler aritmi veya akut koroner iskemi/kardiyojenik şok',
      'Yakın dönem özofagus veya üst GİS/bariatrik anastomoz cerrahisi (cerrahi konsültasyon + pik basınç < 20 cmH₂O sınırı)',
      'Çoklu organ yetmezliği (≥ 3 organ) veya ağır P-SILI riski taşıyan derin hipoksemi (P/F < 100–150)'
    ],
    rationale:
      'Önemli İstisna (Scala et al., Chest 2005): Saf hiperkapnik KOAH ensefalopatisinde/komasında entübasyon hazırlığı yatak başında hazır tutularak yapılan 1–2 saatlik yakın YBÜ NIV denemesiyle CO₂ hızla düşürülüp bilinç açılabilir.'
  }
];

export const NIV_EVIDENCE_MATRIX: NivEvidenceCard[] = [
  {
    id: 'ev-copd',
    tier: 'strong',
    tierLabel: 'Güçlü Öneri · 1. Basamak',
    title: '1. Akut Hiperkapnik KOAH Alevlenmesi (pH ≤ 7,35 ve PaCO₂ ≥ 45 mmHg)',
    citations: 'Brochard NEJM 1995 · Plant (YONIV) Lancet 2000 · Osadnik Cochrane 2017 · ERS/ATS 2017',
    summary:
      'NIV’in en yüksek kanıt düzeyine sahip endikasyonudur: endotrakeal entübasyon riskini ~%65, hastane mortalitesini ~%46 azaltır ve yatış süresini kısaltır.',
    nuanceOrWarning:
      'Asidozu olmayan (pH > 7,35) KOAH alevlenmesinde profilaktik NIV önerilmez (ERS/ATS 2017); kontrollü O₂ (%88–92) + bronkodilatör + steroid sonrası 60. dk AKG tekrarı yapılır.'
  },
  {
    id: 'ev-acpe',
    tier: 'strong',
    tierLabel: 'Güçlü Öneri · 1. Basamak',
    title: '2. Akut Kardiyojenik Pulmoner Ödem (AKPÖ / ACPE)',
    citations: 'Bersten NEJM 1991 · Masip Lancet 2000 · 3CPO NEJM 2008 · Berbenetz Cochrane 2019 · ESC',
    summary:
      'Hem CPAP hem BiPAP entübasyon oranını ve hastane mortalitesini anlamlı azaltır; dispne ve metabolik asidozu standart oksijenden çok daha hızlı düzeltir.',
    nuanceOrWarning:
      'Normokapnik AKPÖ’de kurulum kolaylığı nedeniyle CPAP (8–10 cmH₂O) ilk tercihtir; eşlik eden hiperkapni, KOAH veya solunum kası yorgunluğunda BiPAP ST seçilir. RV MI / hipovolemide hipotansiyona dikkat!'
  },
  {
    id: 'ev-postext-proph',
    tier: 'strong',
    tierLabel: 'Güçlü Öneri · Hibrit Üstünlük',
    title: '3. Yüksek Riskli Post-Ekstübasyon Profilaksisi & Hiperkapnik Weaning',
    citations: 'Nava Ann Intern Med 1998 · Ferrer AJRCCM 2003 · Thille (HIGH-WEAN) JAMA 2019',
    summary:
      'SBT’yi geçemeyen hiperkapnik KOAH’ta erken ekstübasyon + NIV geçişi VAP ve mortaliteyi azaltır. >65 yaş veya altta yatan kardiyopulmoner hastalığı olan yüksek riskli hastalarda ekstübasyondan hemen sonra başlanan HFNC + Aralıklı NIV kombinasyonu tek başına HFNC’ye üstündür (reentübasyon %11,8 vs %18,2).',
    nuanceOrWarning: 'Profilaktik NIV ekstübasyondan HEMEN SONRA başlanmalıdır; solunum yetmezliği yerleştikten sonra başlanırsa zararlıdır!'
  },
  {
    id: 'ev-preox',
    tier: 'strong',
    tierLabel: 'Güçlü Kanıt · NEJM 2024',
    title: '4. Acil / YBÜ Entübasyon Öncesi Preoksijenasyon (PREOXI)',
    citations: 'Gibbs et al. (PREOXI) NEJM 2024 · Casey et al. (PreVent) NEJM 2019 · Baillard AJRCCM 2006',
    summary:
      'PREOXI RKÇ (n=1.301): En az 3 dk NIV preoksijenasyonu (FiO₂ 1,0, EPAP ≥ 5, IPAP ≥ 10 cmH₂O, zorunlu Backup Rate ≥ 10/dk) standart oksijen maskesine göre entübasyon sırası hipoksemiyi (SpO₂ < %85) yarıya indirmiş (%9,1 vs %18,5; NNT = 11), kardiyak arresti azaltmış (%0,2 vs %1,1) ve aspirasyonu artırmamıştır.',
    nuanceOrWarning:
      'İndüksiyon ile laringoskopi arasındaki apneik pencerede de pozitif basınç sürdürülür (aktif kusma/hematemez/obstrüksiyon yoksa).'
  },
  {
    id: 'ev-postop-immuno',
    tier: 'conditional',
    tierLabel: 'Koşullu Öneri · Seçilmiş Olgu',
    title: '5. Postoperatif Solunum Yetmezliği, Göğüs Travması, İmmünkompromize & Palyatif/DNI',
    citations: 'NIVAS (Jaber) JAMA 2016 · Hernandez ICM 2010 · IVNICTUS JAMA 2015 · RENOVATE JAMA 2024/2025 · Nava Lancet Oncol 2013',
    summary:
      'Abdominal/torasik cerrahi sonrası atelektazi/hipoksemide (NIVAS) ve epidural/rejiyonel analjezi altındaki künt göğüs travmasında reentübasyonu azaltır. DNI/palyatif hastada dispneyi ve morfin ihtiyacını düşürür.',
    nuanceOrWarning:
      'RENOVATE (JAMA 2024/2025, n=1.766) Nüansı: HFNO, 4 akut solunum yetmezliği grubunda NIV’e non-inferior çıkarken, İMMÜNKOMPROMİZE HİPOKSEMİ grubunda non-inferiority gösteremedi (futilite ile erken durduruldu)! İmmünkompromize hastada dikkatli erken deneme yapılır ama entübasyon asla geciktirilmez.'
  },
  {
    id: 'ev-postext-rescue',
    tier: 'caution',
    tierLabel: 'Kaçınılmalı · Mortalite Artışı!',
    title: '6. Yerleşmiş (Established) Post-Ekstübasyon Solunum Yetmezliği (KOAH Dışı)',
    citations: 'Esteban et al. NEJM 2004 · Keenan CMAJ 2002 · ERS/ATS 2017',
    summary:
      'KOAH dışı genel YBÜ hastasında ekstübasyon sonrası solunum yetmezliği geliştikten sonra kurtarıcı (rescue) NIV reentübasyonu önlemez; reentübasyon süresini geciktirerek YBÜ mortalitesini anlamlı artırır (%25 vs %14)!',
    nuanceOrWarning: 'Tek istisna kronik hiperkapnik KOAH alevlenmesi zeminindeki post-ekstübasyon hiperkapnisidir.'
  },
  {
    id: 'ev-denovo-ards',
    tier: 'caution',
    tierLabel: 'Yüksek P-SILI & Başarısızlık Riski',
    title: '7. De Novo Hipoksemi / Orta-Ağır ARDS (P/F < 150) & Akut Astım Atağı',
    citations: 'FLORALI NEJM 2015 · LUNG SAFE AJRCCM 2017 · ESICM 2023 · RECOVERY-RS JAMA 2022 · Patel 2016 · HENIVOT 2021 · ARABIAN 2022',
    summary:
      'Non-COVID orta-ağır ARDS’de (P/F < 150) yüz maskesi NIV yüksek solunum dürtüsü nedeniyle dev tidal volümler (>9,5 mL/kg PBW → P-SILI) ve gecikmiş entübasyonla yüksek mortaliteye yol açar (ESICM 2023 HFNC veya erken IMV önerir). Akut astımda da kanıt yetersizdir ve barotravma riski yüksektir.',
    nuanceOrWarning:
      'Literatür Ayrımı: RECOVERY-RS (JAMA 2022) COVID-19’da yüz maskesi CPAP çalışmasıdır (entübasyonu azalttı, yan etki daha yüksek). Helmet (Kask) RKÇ’leri ise Patel (2016) ve HENIVOT (2021)’da olumlu iken ARABIAN (JAMA 2022)’da 28 günlük mortalite farkı göstermemiştir — yalnızca deneyimli merkezlerde VTe/HACOR-U takibiyle uygulanır.'
  }
];

export const NIV_DISEASE_PROTOCOLS: NivDiseaseProtocolRow[] = [
  {
    parameter: 'Önerilen İlk Mod',
    copd: 'BiPAP ST / PSV + PEEP (Tek başına CPAP kontrendike!)',
    acpe: 'CPAP (Normokapnikse 1. tercih) · Hiperkapni/yorgunlukta BiPAP ST',
    hypoxemicPostop: 'CPAP veya BiPAP / PSV + PEEP'
  },
  {
    parameter: 'Başlangıç EPAP / PEEP',
    copd: '4–5 cmH₂O (PEEPi’nin ~%70–80’i; tek hatlıda <4 cmH₂O YASAK)',
    acpe: '8–10 cmH₂O (CPAP: 8–12 cmH₂O)',
    hypoxemicPostop: '6–8 cmH₂O (Helmet ise 10–12 cmH₂O)'
  },
  {
    parameter: 'Başlangıç IPAP (ve ΔP/PS)',
    copd: 'IPAP 10–12 cmH₂O (PS 6–8) → hızlı titrasyon!',
    acpe: 'BiPAP ise IPAP 14–16 cmH₂O (PS 6–8)',
    hypoxemicPostop: 'IPAP 12–14 cmH₂O (PS 6–8; üst GİS cerrahisinde pik < 20)'
  },
  {
    parameter: 'Titrasyon & VTe Hedefi',
    copd: '10–30 dk’da 2’şer artırarak IPAP 16–22 (maks 25–28); VTe 6–8 mL/kg PBW',
    acpe: 'Dispne/taşipne gerilemesi; sistolik KB > 90–100 mmHg korunması',
    hypoxemicPostop: 'VTe kesinlikle < 9,0 mL/kg PBW (> 9,5 = P-SILI entübasyon alarmı!)'
  },
  {
    parameter: 'SpO₂ Hedefi (Modül 01 Uyumlu)',
    copd: '%88–92 (HPV kalkışı [%50–70] + Haldane [%25–30] hiperkapnisini önler!)',
    acpe: 'BTS %94–98 / ESICM-YBÜ %92–96 (Aşırı hiperoksi koroner vazokonstriksiyon yapar)',
    hypoxemicPostop: 'BTS %94–98 / ESICM-YBÜ %92–96 (LOCO2: ARDS’de <%88–90 mezenter iskemi riski!)'
  },
  {
    parameter: 'Rise Time, ETS & Ti,max',
    copd: 'Hızlı Rise Time (0,1 sn) · Yüksek ETS (%40–50) · Ti,max 1,0–1,2 sn (ekspiryumu uzatır)',
    acpe: 'Orta Rise Time (0,15–0,2 sn) · Standart ETS (%25–30)',
    hypoxemicPostop: 'Orta Rise Time · Düşük/Standart ETS (%20–30, çift tetiklemeyi önle)'
  }
];

export const NIV_SEDATION_AGENTS: NivSedationAgentRow[] = [
  {
    id: 'dex',
    agent: 'Deksmedetomidin (α₂-Agonist)',
    badge: '1. Tercih (YBÜ)',
    badgeTone: 'emerald',
    dose: '0,2 – 0,7 mcg/kg/saat IV infüzyon (YÜKLEME BOLUSU YAPMA!)',
    advantages: 'Kooperatif sedasyon (RASS 0 / −1), solunum dürtüsünü ve üst havayolu tonusunu korur, deliryum ve entübasyon oranını azaltır.',
    risks: 'Bradikardi, AV blok ve hipotansiyon (özellikle hipovolemik/yaşlı hastada). Etki başlangıcı 15–20 dk.',
    portalHref: '#tedavi=dexmedetomidine'
  },
  {
    id: 'remi',
    agent: 'Remifentanil (Ultra-Kısa μ-Opioid)',
    badge: 'Düşük Doz Alternatif',
    badgeTone: 'amber',
    dose: '0,01 – 0,03 mcg/kg/dk IV (İdeal Vücut Ağırlığı [IBW] ile, BOLUSSUZ; maks 0,05)',
    advantages: 'Bağlamdan bağımsız yarı ömür ~3–4 dk; şiddetli dispne ("hava açlığı") ve postop ağrıyı hızla yatıştırır.',
    risks: 'Entübesiz hastada >0,03–0,05 mcg/kg/dk hızla apne, bradipne ve göğüs duvarı/glottik rijidite yapar! Sürekli kapnografi/YBÜ gözetimi şart.',
    portalHref: '#tedavi=remifentanil'
  },
  {
    id: 'ketamine',
    agent: 'Düşük Doz (Sub-disosiyatif) Ketamin',
    badge: 'Bronkospazm / Ağrı',
    badgeTone: 'sky',
    dose: '0,1 – 0,2 mg/kg yavaş IV veya 0,1 – 0,3 mg/kg/saat infüzyon',
    advantages: 'Solunum dürtüsünü ve faringeal refleksleri korur, bronkodilatasyon ve güçlü analjezi sağlar (kot kırığı / astım-KOAH).',
    risks: 'Siyalore (sekresyon artışı!), taşikardi/hipertansiyon (AKPÖ ve akut koroner iskemide KONTRENDİKE!), psikomimetik disfori.',
    portalHref: '#tedavi=ketamine'
  },
  {
    id: 'bzd',
    agent: 'Benzodiazepinler (Midazolam / Lorazepam)',
    badge: 'KAÇINILMALI!',
    badgeTone: 'rose',
    dose: 'Akut NIV intoleransında rutin KULLANILMAZ (yalnızca son dönem DNI/palyatif konforda)',
    advantages: 'Yalnızca anksiyoliz.',
    risks: 'Üst havayolu/farenks kollapsı, paradoksal ajitasyon/deliryum, CO₂ retansiyonu ve yüksek NIV başarısızlığı / gecikmiş entübasyon!',
    portalHref: '#tedavi=midazolam'
  }
];

export const NIV_DAY_SCHEDULE: NivDayScheduleRow[] = [
  {
    day: '1. Gün (Akut Faz)',
    daytimePlan:
      'Mümkün olduğunca kesintisiz; yalnızca yemek, su, ağız bakımı ve balgam için 15–30 dk kontrollü O₂ veya HFNC (35–50 L/dk) molaları',
    nightPlan: 'Kesintisiz (6–8 saat)',
    targetHours: '16 – 22 saat',
    intensityPct: 88
  },
  {
    day: '2. Gün (Stabilizasyon)',
    daytimePlan:
      'Gündüz aralıklı seanslar: örn. 2 saat NIV / 2 saat mola (kontrollü Ventüri/nazal O₂ veya yüksek riskli/sekresyonlu hastada HFNC ile)',
    nightPlan: 'Kesintisiz (6–8 saat)',
    targetHours: '12 – 14 saat',
    intensityPct: 56
  },
  {
    day: '3. Gün (Azaltma / SBT)',
    daytimePlan: 'Gündüz 1–2 kısa dinlenme seansı (toplam 4–6 sa); 4 saatlik desteksiz pH > 7,35 ise doğrudan kesme değerlendir!',
    nightPlan: 'Kesintisiz (6–8 saat)',
    targetHours: '8 – 12 saat',
    intensityPct: 40
  },
  {
    day: '4. (–5.) Gün (Sonlandırma)',
    daytimePlan: 'Gündüz tamamen desteksiz spontan solunum + kontrol AKG/pH doğrulaması',
    nightPlan: 'Yüksek relaps riskinde 1 son gece nokturnal NIV, ardından kesme',
    targetHours: '0 – 8 saat',
    intensityPct: 18
  }
];

export const NIV_HFNC_COMBINATION_PROTOCOLS: NivHfncComboCard[] = [
  {
    id: 'combo-high-wean',
    badge: 'Güçlü Kanıt · RKÇ Üstünlüğü',
    badgeTone: 'emerald',
    title: '1. Yüksek Riskli Post-Ekstübasyon Profilaksisi (HIGH-WEAN Protokolü)',
    evidence: 'Thille ve ark. (HIGH-WEAN) JAMA 2019 (n=641) · ERS HFNC Kılavuzu 2022',
    patientGroup:
      '> 65 yaş veya altta yatan kronik kardiyak/solunumsal hastalığı (KOAH, KKY, obezite, hiperkapni) olan yüksek re-entübasyon riskli hastalar.',
    protocol:
      'Ekstübasyondan HEMEN SONRA başlanarak ilk 48 saat boyunca aralıklı NIV seansları (ilk 24 saatte ≥ 4–8 saat, özellikle gece boyunca kesintisiz) + tüm NIV molalarında standart O₂ yerine HFNC (50 L/dk, 37°C, hedef SpO₂ titrasyonlu FiO₂).',
    mechanismAndBenefit:
      'Tek başına HFNC’ye kıyasla 7. gün re-entübasyon oranını %18,2’den %11,8’e, post-ekstübasyon solunum yetmezliğini %26,9’dan %17,9’a düşürmüştür; en belirgin mortalite/başarı farkı hiperkapnik (PaCO₂ > 45 mmHg) hastalardadır.',
    bedsidePearl:
      'Solunum yetmezliği gelişmesini beklemeyin; tüp çekilir çekilmez profilaktik başlanmalıdır (yerleşmiş post-ekstübasyon yetmezliğinde kurtarma NIV’i zararlıdır!).'
  },
  {
    id: 'combo-break-therapy',
    badge: 'Mola Terapisi · CO₂ & Mukosiliyer Destek',
    badgeTone: 'sky',
    title: '2. Akut NIV Molalarında Dönüşümlü Destek ("Break / Rotational Therapy")',
    evidence: 'Spoletini ERJ 2015 · Cortegiani / Bruni 2019–2020 · ERS 2022',
    patientGroup:
      'Akut KOAH alevlenmesi veya hipoksemik ASY nedeniyle NIV uygulanırken beslenme, su içme, ekspektorasyon, konuşma veya burun köprüsü cildi dinlendirme molası gereken hastalar.',
    protocol:
      'NIV maskesi çıkarıldığı anda düşük akımlı nazal kanül/maske yerine önceden ısıtılmış HFNC (KOAH’ta konfor için 35–50 L/dk, hipoksemik ASY’de 50–60 L/dk; hedef SpO₂ %88–92 veya %94–98) bağlanır.',
    mechanismAndBenefit:
      'Nazofaringeal anatomik ölü boşluğu yıkayarak (CO₂ washout) mola sırasında rebound hiperkapni, taşipne ve aksesuar kas yorgunluğunu önler; 37°C %100 bağıl nem koyu sekresyonların atılmasını kolaylaştırır.',
    bedsidePearl:
      'KOAH hastalarında > 50–60 L/dk aşırı akım ekspiratuvar direnç hissi yaratabilir; 35–45 L/dk akım hem ölü boşluk yıkaması hem hasta toleransı için genellikle idealdir.'
  },
  {
    id: 'combo-optiniv',
    badge: 'Entübasyon Köprüsü · Eşzamanlı',
    badgeTone: 'teal',
    title: '3. Ağır Hipoksemide Eşzamanlı Preoksijenasyon + Apneik O₂ (OPTINIV)',
    evidence: 'Jaber ve ark. (OPTINIV) Intensive Care Med 2016 · PREOXI NEJM 2024',
    patientGroup:
      'YBÜ’de orta-ağır hipoksemik solunum yetmezliği (PaO₂/FiO₂ < 200) nedeniyle acil endotrakeal entübasyon hazırlığı yapılan hastalar.',
    protocol:
      '3–4 dk Preoksijenasyon: Buruna HFNC (60 L/dk, FiO₂ 1,0) + üzerine sızdırmaz oro-nazal NIV (PS 5–10, PEEP 5 cmH₂O, FiO₂ 1,0, Backup Rate ≥ 10/dk) eşzamanlı uygulanır. Laringoskopi için NIV maskesi çekildiğinde HFNC kanülü burunda bırakılarak apneik oksijenasyon sürdürülür.',
    mechanismAndBenefit:
      'Preoksijenasyonda NIV pozitif basınçla alveolleri rekrüte ederken, apneik pencerede HFNC faringeal O₂ rezervuarını korur; tek başına NIV’e göre entübasyon sırası en düşük SpO₂ değerini anlamlı yükseltir ve SpO₂ < %80 derin desatürasyonu azaltır.',
    bedsidePearl:
      'Nazal kanül hortumunun maske yastığı altında oluşturacağı kaçağı çift el C-E maske tutuşu ve ventilatörde NIV kaçak kompanzasyonu ile dengeleyin.'
  },
  {
    id: 'combo-weaning-bridge',
    badge: 'De-eskalasyon & Gece Koruması',
    badgeTone: 'amber',
    title: '4. Kademeli Weaning Köprüsü: Gündüz HFNC + Gece NIV / Helmet Rotasyonu',
    evidence: 'HENIVOT (Grieco JAMA 2021) Protokolü · Post-op Atelektazi / OHS Pratiği',
    patientGroup:
      'Akut fazı kontrol altına alınan (pH ≥ 7,35 veya hipoksemisi gerileyen), ancak doğrudan standart oksijene geçildiğinde bazal atelektazi, takipne veya nokturnal hipoventilasyon gelişen hastalar.',
    protocol:
      'Gündüz mobilizasyon, solunum fizyoterapisi ve oral beslenme boyunca HFNC (40–50 L/dk) uygulanır; gece uykuda diyafram dinlenmesi, üst havayolu açıklığı ve FRC koruması için NIV (veya Helmet NIV) bağlanır.',
    mechanismAndBenefit:
      'Uzun süreli yüz maskesi veya kask kullanımına bağlı bası ülseri, aksiller bası ve klostrofobi/deliryumu azaltırken uykuda gelişen REM hipoventilasyonunu ve de-rekrütmanı engeller.',
    bedsidePearl:
      'Gündüz HFNC altında solunum sayısı < 22–25/dk, ROX ≥ 4,88 ve arter kan gazı stabil seyrediyorsa gece NIV desteği de kesilerek tam ayırma tamamlanır.'
  }
];

export const NIV_HMV_TRANSITION: NivHmvTransitionRow[] = [
  {
    group: 'KOAH (Kronik Hiperkapnik)',
    timing:
      'NIV’den ayrılabilenlerde taburculuktan 2–4 hafta sonra stabil AKG ile değerlendir (RESCUE 2014). Hastanede ayrılamayan veya yılda ≥2–3 ağır asidotik yatışı olanda doğrudan geçiş.',
    criteria:
      '2–4. hafta stabil gündüz PaCO₂ > 52–53 mmHg (>7 kPa) (HOT-HMV JAMA 2017 · ERS 2019 · ATS 2020) veya KOAH-OSAS Overlap.',
    recommendedMode:
      'Yüksek Yoğunluklu BiPAP ST (IPAP 18–28 cmH₂O, yüksek backup hız; hedef PaCO₂’yi ≥%20 düşürmek veya <48 mmHg, ≥5–6 sa/gece).'
  },
  {
    group: 'Obezite Hipoventilasyon (OHS)',
    timing:
      'ATS 2019 Kılavuzu: Akut asidotik dekompansasyonla yatan OHS hastası uyku testi beklenmeden DOĞRUDAN ev tipi BiPAP ST ile taburcu edilir; 2–3 ay içinde polisomnografi yapılır.',
    criteria:
      'BKİ ≥ 30 kg/m² + gündüz uyanık PaCO₂ > 45 mmHg. (Not: Stabil ayaktan OHS’nin %70’inde ağır OSAS [AHİ ≥ 30] vardır ve stabil başlangıçta CPAP BiPAP kadar etkindir — Pickwick RKÇ.)',
    recommendedMode:
      'Akut taburculukta BiPAP ST veya AVAPS/iVAPS (EPAP 8–14 cmH₂O, rampa pozisyonu); 2–3. ay uyku testinde uygun olanlar CPAP’a düşürülebilir.'
  },
  {
    group: 'Nöromüsküler (ALS/DMD) & Kifoskolyoz',
    timing:
      'Akut solunum yetmezliği atağı geçiren NMD/göğüs duvarı hastasında gece NIV KESİLMEDEN doğrudan ev tipi HMV’ye geçilir (BTS/ICS).',
    criteria:
      'Gündüz PaCO₂ > 45 mmHg, nokturnal desatürasyon/hipoventilasyon, ortopne, FVC < %50 (ALS’de < %80 + semptom) veya MIP/SNIP < 40 cmH₂O.',
    recommendedMode:
      'BiPAP ST veya AVAPS/iVAPS (düşük EPAP 4–6 cmH₂O) + sekresyon için MI-E (öksürük destek cihazı); gündüz bağımlılığında ağızlık (mouthpiece) NIV.'
  }
];

export const NIV_ASYNCHRONY_ROWS: NivAsynchronyRow[] = [
  {
    id: 'delayed',
    name: '1. Gecikmiş Siklüs Sonlanması',
    enName: 'Delayed Cycling (NIV’de En Sık!)',
    mechanismAndWave:
      'Yüksek maske kaçağı nedeniyle inspiratuvar akım %25 siklüs eşiğine inemez (uzun akım platosu, Ti > 1,8–2,0 sn). Hasta ekspiryuma zorladığında basınç eğrisinin sonunda yukarı sivri pik oluşur.',
    bedsideFix:
      'Maske kaçağını <25 L/dk altına indir; ETS’yi (ekspiratuvar tetikleme eşiği) %40–50’ye yükselt ve Ti,max’ı 1,0–1,2 sn ile sınırla.'
  },
  {
    id: 'ineffective',
    name: '2. Etkisiz Tetikleme (Boşa Efor)',
    enName: 'Ineffective Effort',
    mechanismAndWave:
      'KOAH’ta yüksek intrinsik PEEP (PEEPi) veya aşırı yüksek PS (dinamik hiperinflasyon) yüzünden hasta eforu tetikleme eşiğini aşamaz. Ekspiratuvar akımda yukarı çentik + basınçta hafif çökme görülür ama soluk başlamaz.',
    bedsideFix:
      'Eksternal EPAP/PEEP’i kademeli artırarak (5 → 7–8 cmH₂O) PEEPi’yi dengele; aşırı yüksek PS’yi azalt ve jet nebülizatör varsa kapat.'
  },
  {
    id: 'auto',
    name: '3. Oto-Tetiklenme',
    enName: 'Auto-Triggering',
    mechanismAndWave:
      'Büyük kaçak, devredeki su birikintisi veya kardiyojenik osilasyonlar hasta çabası sanılır. Basınç eğrisinde başlangıç negatif defleksiyonu OLMAKSIZIN seri yapay soluklar tetiklenir.',
    bedsideFix:
      'Maske kaçağını düzelt (çift hatlı devrede Vented maske takılı mı kontrol et!), devre suyunu boşalt, akım tetikleme eşiğini hafifçe yükselt (örn. 1 → 3 L/dk).'
  },
  {
    id: 'starvation',
    name: '4. Akım Açlığı',
    enName: 'Flow Starvation',
    mechanismAndWave:
      'Yüksek solunum dürtülü hastada yavaş Rise Time veya düşük PS nedeniyle gaz akımı hastanın çekişine yetişemez; basınç platosu kare yerine içe doğru çukurlaşır (scooping).',
    bedsideFix:
      'Rise Time’ı hızlandır (0,05–0,10 sn), gerekirse PS’yi 2 cmH₂O artır; ateş, asidoz ve ağrıyı tedavi et.'
  },
  {
    id: 'premature',
    name: '5. Erken Siklüs Sonlanması',
    enName: 'Premature Cycling',
    mechanismAndWave:
      'Düşük kompliyanslı akciğerde veya çok yüksek ETS ayarında hastanın nöral inspiryumu bitmeden ventilatör ekspiryuma geçer; ekspiratuvar akımın hemen başında sıfıra doğru keskin geri çekilme görülür.',
    bedsideFix: 'ETS’yi düşür (%15–25), PS’yi optimize et veya Ti,min ayarını uzat.'
  },
  {
    id: 'double',
    name: '6. Çift Tetikleme (Breath Stacking)',
    enName: 'Double Triggering',
    mechanismAndWave:
      'Erken siklüs sonlanmasının ağır formudur: hastanın devam eden tek bir güçlü diyafram kasılması ardışık iki ventilatör soluğunu üst üste bindirir → VTe ikiye katlanır (ağır P-SILI riski!).',
    bedsideFix:
      'ETS’yi düşür (%15–20), Rise Time’ı optimize et; de novo hipoksemide yüksek dürtü ve stacking sürüyorsa gecikmeden entübe et!'
  }
];

export const NIV_COMPLICATIONS: NivComplicationRow[] = [
  {
    complication: 'Vented / Non-Vented Devre Asfiksisi',
    incidence: 'Nadir ama ÖLÜMCÜL (Asla Olay!)',
    preventionAndFix:
      'Tek hatlı Bilevel devrede daima Vented maske / ekshalasyon portu + EPAP ≥ 4 kullan; çift hatlı YBÜ devresinde yalnızca Non-Vented (mavi dirsek) maske + NIV modu kullan!'
  },
  {
    complication: 'Burun Köprüsü Bası Ülseri',
    incidence: '%5–20 (>24–48 sa kullanımda artar)',
    preventionAndFix:
      '0. dakikadan itibaren ince hidrokolloid/köpük koruyucu bant, iki parmak kayış kuralı ve arayüz rotasyonu (oronazal ↔ total face / helmet).'
  },
  {
    complication: 'Aerofaji & Gastrik Distansiyon',
    incidence: '%5–10 (IPAP > 20–25 cmH₂O)',
    preventionAndFix:
      'Alt özofageal sfinkter açılma basıncını (~20–25 cmH₂O) aşmamaya çalış; yatak başı 30–45°, gerekiyorsa kaçak adaptörlü ince NG dekompresyon (rutin profilaktik NG önerilmez).'
  },
  {
    complication: 'Hipotansiyon & Sağ Ventrikül Kollapsı',
    incidence: 'Hipovolemi, RV MI, PE, PHT’de sık',
    preventionAndFix:
      'EPAP/IPAP düşürülür, yatak başı EKO (RV/IVC) + akciğer USG (pnömotoraks dışlama) yapılır, önyük ve vazopressör optimize edilir.'
  },
  {
    complication: 'P-SILI & Barotravma / Pnömotoraks',
    incidence: 'ARDS / De novo hipoksemi / Astımda yüksek',
    preventionAndFix:
      'De novo hipoksemide VTe > 9,0–9,5 mL/kg PBW veya 1. saat HACOR-U > 10,5 ise NIV’de ısrar etme; ani desatürasyonda yatak başı USG ile lung sliding kontrol et.'
  },
  {
    complication: 'Mukoza Kuruluğu & Sekresyon Tıkaçları',
    incidence: '%15–30 (kuru gaz / HME kullanımında)',
    preventionAndFix:
      'NIV devresinde HME KULLANMA (ölü boşluk + direnç artırır!). >4–6 saat sürecek NIV’de aktif ısıtmalı nemlendirici kullan.'
  }
];

export const NIV_CLINICAL_CASES: NivClinicalCase[] = [
  {
    id: 'niv-case-1',
    shortTag: 'V1 · KOAH + Gecikmiş Siklüs',
    title: 'Vaka 1: KOAH Alevlenmesinde 45. Dakikada Kötüleşen Asidoz & Maskeyi İten Hasta',
    setting: 'YBÜ · 68 yaş erkek · Ağır KOAH alevlenmesi · BiPAP ST (IPAP 16 / EPAP 5, ETS %25, Ti,max tanımsız)',
    vitalsAndVent: 'SS 32/dk · Kaçak: 44 L/dk · Monitörde inspiryum 2,3 sn sürüyor, basınç sonunda sivri pik var',
    abgAndLabs: 'pH: 7,26 → 7,21 · PaCO₂: 72 → 79 mmHg · PaO₂: 64 mmHg (SpO₂ %90)',
    stem: 'Hasta maskeyi yüzünden çekmeye çalışıyor ve her ekspiryumda karın kaslarını kasarak ventilatöre karşı koyuyor. GKS 14 (hafif uykuya eğilim). İlk ve en doğru yatak başı yaklaşım nedir?',
    question: 'Bu asenkroninin mekanizması ve ilk müdahale paketi hangisidir?',
    options: [
      {
        id: 'a',
        label: 'Yüksek kaçağa bağlı Gecikmiş Siklüs Sonlanması (Delayed Cycling): Maskeyi yeniden oturtup kaçağı <25 L/dk indir, ETS’yi %45–50’ye çıkar, Ti,max’ı 1,0–1,2 sn sınırla ve ardından ΔP’yi (IPAP 18–20) titre edip 30–60 dk sonra AKG tekrarla',
        isCorrect: true,
        feedback:
          'Tam isabet! Kaçak 44 L/dk iken akım %25 siklüs eşiğine inemez, inspiryum 2,3 sn uzar ve KOAH hastasının ekspiryum zamanı çalınarak dinamik hiperinflasyon + hiperkapni derinleşir. Önce kaçak + ETS %45–50 + Ti,max düzeltilir; 30–60 dk içinde pH dönmezse entübe edilir.'
      },
      {
        id: 'b',
        label: 'Hastayı sakinleştirmek için Midazolam 3 mg IV puşe yap ve ETS’yi %10’a düşür',
        isCorrect: false,
        feedback:
          'Tehlikeli! Ajitasyonun nedeni asenkroni ve artan PaCO₂’dir; midazolam üst havayolu kollapsı ve hipoventilasyonla hiperkapnik komayı hızlandırır. ETS’yi %10’a düşürmek ise inspiryumu daha da uzatır!'
      },
      {
        id: 'c',
        label: 'BiPAP’tan CPAP 10 cmH₂O moduna geç ve FiO₂’yi %80’e çıkararak SpO₂’yi %99 yap',
        isCorrect: false,
        feedback:
          'İki ağır hata: Hiperkapnik asidotik KOAH’ta CPAP ventilatuvar destek (ΔP) sağlamaz; aşırı oksijen (SpO₂ %99) ise HPV’yi kaldırıp Haldane etkisiyle PaCO₂’yi daha da yükseltir.'
      }
    ],
    takeaway:
      'NIV’de en sık asenkroni kaçak kaynaklı Delayed Cycling’dir: KOAH’ta daima ETS %40–50 + Ti,max 1,0–1,2 sn ayarla ve ajite hastada sedasyondan önce dalga formunu/kaçağı düzelt!'
  },
  {
    id: 'niv-case-2',
    shortTag: 'V2 · ARDS + P-SILI / HACOR-U',
    title: 'Vaka 2: Bilateral Pnömonide Düşük PS’ye Rağmen VTe 760 mL & P/F 135',
    setting: 'YBÜ · 54 yaş erkek · PBW 68 kg · Toplum kökenli ağır pnömoni / pulmoner ARDS · Yüz maskesi NIV (PS 6, PEEP 8, FiO₂ 0,70)',
    vitalsAndVent: '90. dk: SS 34/dk · NB 124/dk · GKS 15 · Ekspire edilen VTe: 760 mL (11,2 mL/kg PBW!)',
    abgAndLabs: 'pH 7,44 · PaO₂ 94 mmHg (P/F = 134) · PaCO₂ 31 mmHg · SOFA: 6',
    stem: 'Basınç desteği sadece 6 cmH₂O olmasına rağmen hastanın yüksek solunum dürtüsü nedeniyle VTe 11,2 mL/kg PBW ölçülüyor. Klasik HACOR = 6 (>5), Updated HACOR > 14. En doğru karar nedir?',
    question: '90. dakikadaki bu tabloda yönetim ne olmalıdır?',
    options: [
      {
        id: 'a',
        label: 'NIV başarısızlığı + aktif P-SILI: Zaman kaybetmeden NIV preoksijenasyonu (PREOXI) eşliğinde kontrollü endotrakeal entübasyon ve akciğer koruyucu IMV (6 mL/kg PBW) uygula',
        isCorrect: true,
        feedback:
          'Doğru! De novo hipoksemide P/F < 150 + VTe > 9,5 mL/kg PBW (Carteaux 2016) + 1–2. saat HACOR > 5 / HACOR-U > 14 varlığında NIV’i uzatmak transpulmoner basıncı büyüterek P-SILI ve gecikmiş entübasyon mortalitesine yol açar (FLORALI, LUNG SAFE, ESICM 2023).'
      },
      {
        id: 'b',
        label: 'PS’yi 0’a (CPAP 8) indirip 12 saat daha yüz maskesiyle izle; GKS 15 olduğu için entübasyona gerek yok',
        isCorrect: false,
        feedback:
          'Yanlış! Güçlü spontan inspiratuvar efor negatif plevral basınçla transpulmoner basıncı yükseltmeye devam eder; GKS 15 olması ARDS’de geç entübasyon felaketini önlemez.'
      },
      {
        id: 'c',
        label: 'VTe’yi düşürmek için yüksek doz Remifentanil (0,1 mcg/kg/dk) ve Midazolam ile solunum dürtüsünü baskıla',
        isCorrect: false,
        feedback:
          'Entübesiz P/F 134 hastada solunum dürtüsünü ağır opioid/benzodiazepinle baskılamak ani apne ve hipoksemik kardiyak arreste neden olur.'
      }
    ],
    takeaway:
      'De novo hipoksemik solunum yetmezliğinde 1.–2. saatte VTe > 9,5 mL/kg PBW ve HACOR > 5 / HACOR-U > 10,5–14 en güçlü erken entübasyon sinyalleridir.'
  },
  {
    id: 'niv-case-3',
    shortTag: 'V3 · CPAP Sonrası Şok',
    title: 'Vaka 3: "AKPÖ" Ön Tanısıyla CPAP 10 Başlanan Hastada 10. Dakikada Derin Hipotansiyon',
    setting: 'Acil / Koroner YBÜ · 74 yaş kadın · Ani dispne · CPAP 10 cmH₂O başlandı',
    vitalsAndVent: 'KB 115/70 → 76/44 mmHg · NB 118/dk · Boyun venleri belirgin dolgun · SpO₂ %85',
    abgAndLabs: 'Oskültasyonda akciğer bazalleri beklenenden temiz; ekstremiteler soğuk',
    stem: 'CPAP 10 cmH₂O takıldıktan 10 dakika sonra kan basıncı çöktü ve desatürasyon derinleşti. İlk 3 hamleniz ne olmalıdır?',
    question: 'Pozitif basınç sonrası gelişen bu ani hemodinamik çöküşü nasıl yönetirsiniz?',
    options: [
      {
        id: 'a',
        label: 'Pozitif basıncı derhal düşür/ayır (oksijenasyonu sürdür) → yatak başı Akciğer USG (pnömotoraks/B-çizgisi) + Fokus EKO (RV MI / Masif PE / Tamponad / Hipovolemi) + sağ derivasyonlu EKG çek',
        isCorrect: true,
        feedback:
          'Mükemmel! Dolgun boyun venleri + temiz akciğer + pozitif basınçla ani şok tablosu; izole sol kalp ödeminden ziyade önyük bağımlı Sağ Ventrikül MI, Masif Pulmoner Emboli, Tamponad veya Tansiyon Pnömotoraksı düşündürür. Pozitif intratorasik basınç venöz dönüşü kesip PVR’yi artırarak RV kollapsı yapmıştır!'
      },
      {
        id: 'b',
        label: 'Ödem çözülmediği için CPAP’ı 15 cmH₂O’ya çıkar ve IV Furosemid 80 mg + Nitrogliserin infüzyonu başla',
        isCorrect: false,
        feedback:
          'Ölümcül hata! Sağ ventrikül infarktüsü, PE veya tansiyon pnömotoraksta PEEP artışı + nitrat + diüretik önyükü sıfırlayarak kardiyak arrest yapar.'
      },
      {
        id: 'c',
        label: 'CPAP yerine IPAP 22 / EPAP 12 BiPAP’a geç',
        isCorrect: false,
        feedback:
          'Ortalama havayolu ve intratorasik basıncı daha da yükseltir; altta yatan obstrüktif/RV şoku hızla derinleştirir.'
      }
    ],
    takeaway:
      'Pozitif basınç sol ventrikülü rahatlatır ama sağ ventrikül yetmezliği, PE, hipovolemi ve pnömotoraksta saniyeler-dakikalar içinde hemodinamik kollaps yapar — POCUS (USG + EKO) hayat kurtarır!'
  },
  {
    id: 'niv-case-4',
    shortTag: 'V4 · Jet Nebülizatör Tuzağı',
    title: 'Vaka 4: Çift Hatlı YBÜ Ventilatöründe Nebül Sonrası Başlayan "Tetiklememe" Krizi',
    setting: 'YBÜ · 62 yaş kadın · KOAH alevlenmesi · Çift hatlı YBÜ ventilatörü (NIV-PSV, SpO₂ hedef %88–92)',
    vitalsAndVent: 'Duvardan 8 L/dk %100 O₂ ile çalışan Jet Nebülizatör devreye eklendi → SpO₂ %98, boşa eforlar başladı!',
    abgAndLabs: 'Hasta inspiryum yapıyor ama ventilatör tetiklemiyor; yüksek basınç ve dakika hacmi alarmları çalıyor',
    stem: 'Stabil giden KOAH hastasına hemşire duvardan 8 L/dk O₂ akımıyla çalışan jet nebülizatör bağladıktan hemen sonra hasta ventilatörle kavga etmeye ve SpO₂ %98’e çıkmaya başladı. Neden ve çözüm nedir?',
    question: 'Bu ani bozulmanın mekanizması ve en doğru çözümü hangisidir?',
    options: [
      {
        id: 'a',
        label: 'Dışarıdan devreye basılan 8 L/dk sürekli O₂ akımı akım sensörünü körleştirip Etkisiz Tetikleme ve kontrolsüz hiperoksi yaptı: Jet nebülizatörü çıkar, ek akım vermeyen Vibrating Mesh Nebülizatör (VMN) veya pMDI+spacer kullan!',
        isCorrect: true,
        feedback:
          'Harika! Çift hatlı YBÜ devresine harici 8 L/dk gaz verildiğinde bazal akım yükselir, hastanın negatif akım çekişi sensöre ulaşamaz (boşa efor) ve saf O₂ nedeniyle KOAH hastasında SpO₂ %98’e fırlayıp hiperkapniyi tetikler. VMN ek gaz akımı eklemeden 2–3 kat daha yüksek akciğer depozisyonu sağlar.'
      },
      {
        id: 'b',
        label: 'Nebülizatör akımını 15 L/dk’ya çıkar ve devreye HME filtresi ekle',
        isCorrect: false,
        feedback:
          'Tam tersi! Akımı 15 L/dk yapmak tetiklemeyi tamamen kilitler; HME filtresi ise hem ilacı tutar/tıkanır hem de ölü boşluğu büyütür.'
      },
      {
        id: 'c',
        label: 'Ventilatör bozulmuştur; hastayı hemen entübe et',
        isCorrect: false,
        feedback:
          'Tamamen iyatrojenik ve saniyeler içinde geri döndürülebilir bir devre hatasıdır; gereksiz entübasyondan kaçınılmalıdır.'
      }
    ],
    takeaway:
      'NIV altında aerosol tedavisinde altın standart Vibrating Mesh Nebülizatördür (VMN). Tek hatlı devrede ise nebülizatör daima kaçak portu ile maske arasına takılmalıdır!'
  },
  {
    id: 'niv-case-5',
    shortTag: 'V5 · Sahte Kronikleşme',
    title: 'Vaka 5: 6. Günde NIV Kesilince PaCO₂ 68 mmHg — Gerçek Kronikleşme mi, Alkaloz Tuzağı mı?',
    setting: 'YBÜ / Göğüs Servisi · 71 yaş erkek · KOAH + KY · 6 gündür yüksek doz IV Furosemid + Metilprednizolon',
    vitalsAndVent: 'Enfeksiyon tam geriledi, ateş yok, sekresyon az; fakat NIV çıkarılınca PaCO₂ 68 mmHg oluyor',
    abgAndLabs: 'pH: 7,43 · PaCO₂: 68 mmHg · HCO₃⁻: 43 mEq/L · K⁺: 3,0 mEq/L · Cl⁻: 89 mEq/L',
    stem: 'Vizitte "Hasta 6. günde hâlâ PaCO₂ 68 ile NIV’den ayrılamıyor, kronikleşti; hemen ev BiPAP raporu çıkaralım" deniyor. Kan gazı ve elektrolitlere bakarak kararınız nedir?',
    question: 'Bu hastada PaCO₂ yüksekliğinin asıl nedeni ve doğru yönetimi nedir?',
    options: [
      {
        id: 'a',
        label: 'Sahte Kronikleşme (İyatrojenik hipokloremik/hipokalemik metabolik alkaloza sekonder kompansatuvar hipoventilasyon): KCl + Cl⁻ replasmanı yap, diüretik/steroidi azalt, gerekirse Asetazolamid (250–500 mg/gün) ver; ev HMV kararını 2–4 hafta sonraki stabil AKG’ye bırak!',
        isCorrect: true,
        feedback:
          'Mükemmel klinik sentez! pH 7,43 (alkalemik!) ve HCO₃⁻ 43 iken beyin sapı pH’ı normale çekmek için bilerek hipoventilasyon yapar. KCl/Cl⁻ açığı kapatılıp HCO₃⁻ düşürüldüğünde PaCO₂ düşecek ve hasta NIV’den kolayca ayrılacaktır (RESCUE & HOT-HMV uyarınca KOAH’ta HMV 2–4. haftada değerlendirilir).'
      },
      {
        id: 'b',
        label: 'IPAP’ı 28 cmH₂O’ya çıkararak PaCO₂’yi zorla 40 mmHg’ye indir ve yarın ev tipi BiPAP ile taburcu et',
        isCorrect: false,
        feedback:
          'Tehlikeli! HCO₃⁻ 43 mEq/L iken PaCO₂’yi hızla 40 mmHg’ye çekmek pH’ı > 7,60’a fırlatır → ağır post-hiperkapnik alkaloz, nöbet, hipokalemi/hipokalsemi ve ölümcül aritmi yapar!'
      },
      {
        id: 'c',
        label: 'Uzamış weaning başarısızlığı kabul edip elektif trakeostomi aç',
        isCorrect: false,
        feedback:
          'Tamamen geri döndürülebilir metabolik bir neden varken trakeostomi endikasyonu kesinlikle yoktur.'
      }
    ],
    takeaway:
      '5–7. günde NIV’den ayrılamayan her hastada pH > 7,38 ve HCO₃⁻ > 35 ise önce diüretik/steroid kaynaklı metabolik alkalozu (KCl + gerekirse Asetazolamid) düzelt — post-hiperkapnik alkaloz tuzağına düşme!'
  },
  {
    id: 'niv-case-6',
    shortTag: 'V6 · Mavi Dirsek Asfiksisi!',
    title: 'Vaka 6: Servis Bilevel Cihazına "Mavi Dirsekli" Maske Takıldıktan 10 Dakika Sonra Koma!',
    setting: 'Ara Yoğun Bakım · 65 yaş erkek · OHS alevlenmesi · Tek hatlı portatif Bilevel cihaz (IPAP 18 / EPAP 8)',
    vitalsAndVent: '10. dk: Yüzde kızarıklık, terleme, taşikardi (132/dk) ve hızla gelişen bilinç kaybı (GKS 7)!',
    abgAndLabs: 'Cihaz ekranında "Kaçak: 0 L/dk" yazıyor! Maske mavi dirsekli (Non-Vented), devrede ekshalasyon portu yok',
    stem: 'YBÜ’den ara yoğun bakıma alınan hastaya tek hatlı portatif Bilevel cihaz bağlandı; yoğun bakımdan gelen mavi dirsekli (Non-Vented) maskesi değiştirilmeden tek hatlı hortuma takıldı. 10 dakika içinde hasta komaya girdi. Ne oldu ve ilk saniyede ne yapmalısınız?',
    question: 'Bu akut katastrofinin nedeni ve acil müdahalesi nedir?',
    options: [
      {
        id: 'a',
        label: 'Ölümcül CO₂ Geri Soluma (Asfiksi): Maskeyi DERHAL hastanın yüzünden çıkar, BVM (%100 O₂) ile ventile et; tek hatlı devrede yalnızca ekshalasyon portlu (Vented / şeffaf dirsekli) maske veya devre içi whisper-swivel valf kullan (bilinç hemen açılmazsa entübe et!)',
        isCorrect: true,
        feedback:
          'Hayat kurtarıcı refleks! Mavi dirsekli (Non-Vented) maskeler yalnızca çift hatlı YBÜ ventilatörleri içindir; ne maskede delik ne de anti-asfiksi valfi vardır. Ekshalasyon portsuz tek hatlı hortuma takıldığında verilen ekspiryum havası %100 geri solunur ("Kaçak: 0 L/dk" en büyük kırmızı bayraktır!) ve dakikalar içinde fulminan hiperkapnik arrest gelişir.'
      },
      {
        id: 'b',
        label: 'Kaçak 0 L/dk olduğu için maske çok iyi oturmuştur; sadece IPAP’ı 18’den 24’e çıkar',
        isCorrect: false,
        feedback:
          'Ölümcül hata! Tek hatlı Bilevel devrede kasıtlı port kaçağı (20–35 L/dk) olmak ZORUNDADIR; 0 L/dk kaçak ekshalasyon portunun tıkalı veya Non-Vented maske takılı olduğunu gösterir!'
      },
      {
        id: 'c',
        label: 'Devreye HME filtresi ekleyip EPAP’ı 4 cmH₂O’ya düşür',
        isCorrect: false,
        feedback:
          'Ekshalasyon çıkışı olmayan kapalı devrede CO₂ birikimini çözmez; maske saniyeler içinde çıkarılmalıdır.'
      }
    ],
    takeaway:
      'ALTIN DONANIM KURALI: Mavi dirsek (Non-Vented) = Yalnızca Çift Hatlı YBÜ Ventilatörü! Tek hatlı Bilevel cihazda Vented (delikli + anti-asfiksi valfli) maske ve EPAP ≥ 4 cmH₂O hayati zorunluluktur.'
  }
];

export const NIV_REFERENCES: string[] = [
  'Rochwerg B, Brochard L, Elliott MW, et al. Official ERS/ATS clinical practice guidelines: noninvasive ventilation for acute respiratory failure. Eur Respir J. 2017;50(2):1602426.',
  'Davidson AC, Banham S, Elliott M, et al. BTS/ICS guideline for the ventilatory management of acute hypercapnic respiratory failure in adults. Thorax. 2016;71(Suppl 2):ii1–ii35. · NCEPOD Inspiring Change: Acute NIV Report. 2017.',
  'Grasselli G, Calfee CS, Camporota L, et al. ESICM guidelines on acute respiratory distress syndrome: definition, phenotyping and respiratory support strategies. Intensive Care Med. 2023;49:727–759.',
  'Gibbs KW, Semler MW, Driver BE, et al. (PREOXI Investigators). Noninvasive Ventilation for Preoxygenation during Emergency Intubation. N Engl J Med. 2024;390(23):2165–2177.',
  'Maia IS, Kawano-Dourado L, Tramujas L, et al. (RENOVATE Investigators). High-Flow Nasal Oxygen vs Noninvasive Ventilation in Patients With Acute Respiratory Failure: The RENOVATE Randomized Clinical Trial. JAMA. 2025;333(10):875–890 (Epub Dec 2024).',
  'Duan J, Han X, Bai L, et al. Assessment of heart rate, acidosis, consciousness, oxygenation, and respiratory rate to predict noninvasive ventilation failure (HACOR). Intensive Care Med. 2017;43:192–199.',
  'Duan J, Chen L, Liu X, et al. An updated HACOR score for predicting the failure of noninvasive ventilation: a multicenter prospective observational study. Crit Care. 2022;26:196.',
  'Carteaux G, Millán-Guilarte T, De Prost N, et al. Failure of Noninvasive Ventilation for De Novo Acute Hypoxemic Respiratory Failure: Role of Tidal Volume (P-SILI > 9.5 mL/kg PBW). Crit Care Med. 2016;44(2):282–290.',
  'Sellares J, Ferrer M, Anton A, et al. Discontinuing noninvasive ventilation in severe chronic obstructive pulmonary disease exacerbations: a randomised controlled trial. Eur Respir J. 2017;50(1):1601448.',
  'Thille AW, Muller G, Gacouin A, et al. (HIGH-WEAN). Effect of Postextubation High-Flow Nasal Oxygen With Noninvasive Ventilation vs High-Flow Nasal Oxygen Alone on Reintubation Among Patients at High Risk of Extubation Failure. JAMA. 2019;322(15):1465–1475. · Esteban A, et al. N Engl J Med. 2004;350:2452–2460.',
  'Oczkowski S, Ergan B, Bos L, et al. ERS clinical practice guidelines: high-flow nasal cannula in acute respiratory failure. Eur Respir J. 2022;59(4):2101574. · Jaber S, Monnin M, Girard M, et al. (OPTINIV: NIV + HFNC preoxygenation). Intensive Care Med. 2016;42:1877–1887. · Spoletini G, et al. Eur Respir J. 2015;46:1301–1311.',
  'Murphy PB, Rehal S, Arbane G, et al. (HOT-HMV). JAMA. 2017;317:2177–2186. · Struik FM, et al. (RESCUE). Thorax. 2014;69:826–834. · Ergan B, et al. ERS Long-Term Home NIV Guideline. Eur Respir J. 2019;54:1901003.',
  'Mokhlesi B, Masa JF, Brozek JL, et al. Evaluation and Management of Obesity Hypoventilation Syndrome: An Official ATS Clinical Practice Guideline. Am J Respir Crit Care Med. 2019;200(3):e6–e24. · Masa JF, et al. (Pickwick). Lancet. 2019;393:1721–1732.',
  'Frat JP, et al. (FLORALI). N Engl J Med. 2015;372:2185–2196. · Perkins GD, et al. (RECOVERY-RS). JAMA. 2022;327:546–558. · Patel BK, et al. JAMA. 2016;315:2435–2441. · Grieco DL, et al. (HENIVOT). JAMA. 2021;325:1731–1743. · Arabi YM, et al. (ARABIAN). JAMA. 2022;328:1951–1961.',
  'Jaber S, et al. (NIVAS). JAMA. 2016;315:1345–1353. · Lemiale V, et al. (IVNICTUS). JAMA. 2015;314:1711–1719. · Vignaux L, et al. (NIV Asynchrony). Intensive Care Med. 2009;35:840–846. · Tobin MJ, Principles and Practice of Mechanical Ventilation; Marino PL, The ICU Book; Gropper MA, Miller’s Anesthesia.'
];
