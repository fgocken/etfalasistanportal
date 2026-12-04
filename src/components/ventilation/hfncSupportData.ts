export interface HfncComponentCard {
  num: string;
  title: string;
  desc: string;
}

export interface HfncMechanismCard {
  code: string;
  title: string;
  summary: string;
  clinicalPearl: string;
}

export interface HfncContraindicationGroup {
  type: 'absolute' | 'relative';
  badge: string;
  items: string[];
  rationale: string;
}

export interface HfncVsNivRow {
  parameter: string;
  hfnc: string;
  niv: string;
}

export interface HfncEvidenceCard {
  id: string;
  tier: 'strong' | 'conditional' | 'caution';
  tierLabel: string;
  title: string;
  citations: string;
  summary: string;
  nuanceOrWarning: string;
}

export interface HfncDiseaseSettingRow {
  parameter: string;
  ahrfArds: string;
  postExtPostOp: string;
  copdBreakOrMild: string;
  periIntubationThrive: string;
}

export interface HfncRoxThresholdRow {
  timepoint: string;
  lowRisk: string;
  greyZone: string;
  highRiskFail: string;
}

export interface HfncComplicationRow {
  complication: string;
  severityBadge: string;
  severityTone: 'rose' | 'amber' | 'sky';
  mechanism: string;
  preventionAndFix: string;
}

export interface HfncClinicalCase {
  id: string;
  shortTag: string;
  title: string;
  setting: string;
  vitalsAndDevice: string;
  labsAndIndices: string;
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

export const HFNC_COMPONENTS: HfncComponentCard[] = [
  {
    num: '01',
    title: 'Hava–O₂ Karıştırıcı / Entegre Türbin',
    desc: 'Akım hızından bağımsız olarak FiO₂’yi %21–100 arasında hassas ayarlar. Türbinli cihazlar (örn. Airvo) oda havasını kendisi çeker; duvar blender sistemleri ise basınçlı tıbbi hava + O₂ hattı gerektirir.'
  },
  {
    num: '02',
    title: 'Aktif Isıtmalı Nemlendirici (HH)',
    desc: '37 °C çiğlenme noktasında %100 bağıl nem ve 44 mg H₂O/L mutlak nem üretir. Hazneye YALNIZCA steril distile su konur (izotonik salin kristalize olup ısıtıcı plakayı bozar ve tuz inhalasyonu yapar).'
  },
  {
    num: '03',
    title: 'Isıtmalı Tek Hatlı İnspiratuvar Devre',
    desc: 'İç rezistans teli sayesinde sıcak gazın kanüle ulaşana dek soğuyup yoğunlaşmasını (rainout) engeller; hortum hastanın baş seviyesinden aşağı eğimli tutulmalıdır.'
  },
  {
    num: '04',
    title: 'Yumuşak Silikon Nazal Kanül (<%50 Çap)',
    desc: 'Prong dış çapı burun deliği (nares) iç çapının %50’sinden küçük olmalıdır; aksi halde ekspiratuvar çıkış tıkanır, CO₂ yıkanması bozulur ve barotravma/ülser riski artar.'
  }
];

export const HFNC_FIVE_MECHANISMS: HfncMechanismCard[] = [
  {
    code: 'MEKANİZMA 01',
    title: 'Pik İnspiratuvar Akımı (PIFR) Karşılama & Güvenilir FiO₂',
    summary:
      'Akut solunum sıkıntısında hastanın pik inspiratuvar akımı (PIFR) 30–60+ L/dk’ya ulaşır. Düşük akımlı maskelerde aradaki fark %21 oda havasının sürüklenmesiyle (room air entrainment) kapanır ve gerçek trakeal FiO₂ düşer.',
    clinicalPearl: 'HFNO akımı ≥ hasta PIFR olduğunda oda havası karışımı sıfırlanır ve ayarlanan FiO₂ alveole birebir ulaşır.'
  },
  {
    code: 'MEKANİZMA 02',
    title: 'Nazofaringeal Anatomik Ölü Boşluk Yıkanması (CO₂ Washout)',
    summary:
      'Ekspiryumun son fazında nazofarinks ve orofarinkste biriken CO₂’den zengin gazı sürekli yüksek taze gaz akımıyla süpürerek üst havayolunu temiz oksijen rezervuarına dönüştürür.',
    clinicalPearl:
      'Efektif anatomik ölü boşluk küçüldüğü için aynı dakika ventilasyonuyla daha yüksek alveoler ventilasyon sağlanır; solunum sayısı ve PaCO₂ düşer.'
  },
  {
    code: 'MEKANİZMA 03',
    title: 'Akıma ve Ağız Pozisyonuna Bağımlı Dinamik PEEP',
    summary:
      'Ekspiratuvar akıma karşı oluşturduğu dirençle düşük düzeyli pozitif nazofaringeal basınç üretir: ağız kapalıyken her 10 L/dk akım ~0,7–1,0 cmH₂O basınç sağlar (50–60 L/dk’da ~3–5,5 cmH₂O).',
    clinicalPearl:
      'Hasta ağzını açtığı anda dinamik PEEP ~1–2 cmH₂O’ya düşer! Yüksek ve sabit PEEP (8–12 cmH₂O) gereken AKPÖ veya ağır atelektazide CPAP/NIV’in yerini tutmaz.'
  },
  {
    code: 'MEKANİZMA 04',
    title: 'Mukosiliyer Klirens & Metabolik Enerji Tasarrufu',
    summary:
      '37 °C ve 44 mg H₂O/L tam doygun nem, siliyer epitel fonksiyonunu korur, koyu sekresyonların reolojisini iyileştirir ve soğuk-kuru gazın yarattığı refleks bronkokonstriksiyonu önler.',
    clinicalPearl: 'Bronşektazi, pnömoni ve yoğun sekresyonlu KOAH molalarında yüz maskesi NIV’e kıyasla ekspektorasyon avantajı sağlar.'
  },
  {
    code: 'MEKANİZMA 05',
    title: 'Solunum İşi (WOB) Azalması ve P-SILI Dengesi',
    summary:
      'Ölü boşluk yıkaması + düşük PEEP + azalmış nazofaringeal direnç sayesinde özofageal basınç salınımları (ΔPes), diyafram enerji tüketimi ve solunum sayısı azalır (Mauri et al., AJRCCM 2017).',
    clinicalPearl:
      'Dışarıdan yüksek inspiratuvar basınç (IPAP/PS) eklemediği için de novo AHRF’de dev tidal volüm riskini yüz maskesi NIV’den daha iyi sınırlar; ancak aşırı solunum dürtüsü sürüyorsa HFNO altında da P-SILI gelişebilir!'
  }
];

export const HFNC_CONTRAINDICATIONS: HfncContraindicationGroup[] = [
  {
    type: 'absolute',
    badge: 'Mutlak Kontrendikasyonlar',
    items: [
      'Solunumsal veya kardiyak arrest / spontan solunum yokluğu (apneik oksijenasyon protokolleri hariç)',
      'Acil entübasyon gerektiren üst havayolu obstrüksiyonu veya havayolu koruyucu refleks kaybı (ağır koma, GKS ≤ 8)',
      'Ağır kafa tabanı kırığı (kribriform plak hasarı), maksillofasiyal travma veya kontrolsüz aktif epistaksis',
      'Tam bilateral nazal obstrüksiyon / koanal tıkanıklık',
      'Drenaj uygulanmamış (tüpsüz) pnömotoraks'
    ],
    rationale:
      'HFNO aktif ventilasyon (ΔP) sağlamaz; kafa tabanı kırığında yüksek akım pnömosefaliye, drene edilmemiş pnömotoraksta ise tansiyon pnömotoraksa yol açabilir.'
  },
  {
    type: 'relative',
    badge: 'Göreceli Kontrendikasyonlar & Yanlış İlk Tercih Tuzakları',
    items: [
      'Akut asidotik hiperkapnik solunum yetmezliği (pH ≤ 7,35 ve PaCO₂ > 45 mmHg — 1. basamak mutlaka NIV/BiPAP!)',
      'Akut kardiyojenik pulmoner ödem (AKPÖ — LV afterload azaltmak için 1. basamak CPAP/BiPAP!)',
      'Kontrolsüz şok / ağır hemodinamik instabilite veya derin metabolik asidoz',
      'Yakın dönem transsfenoidal hipofiz cerrahisi veya majör endonazal cerrahi',
      'Ajitasyon, deliryum, aktif kusma veya sürekli ağız açık soluma nedeniyle tam uyumsuzluk'
    ],
    rationale:
      'ERS 2022 kılavuzu uyarınca pH ≤ 7,35 KOAH alevlenmesinde doğrudan HFNO ile başlamak kanıtlı NIV tedavisini geciktirir; HFNO yalnızca NIV molalarında veya gerçek maske intoleransında yakın AKG takibiyle kullanılır.'
  }
];

export const HFNC_VS_NIV_ROWS: HfncVsNivRow[] = [
  {
    parameter: 'İnspiratuvar Basınç Desteği (ΔP = IPAP − EPAP)',
    hfnc: 'Yoktur (aktif olarak tidal volüm basmaz; anatomik ölü boşluğu yıkarak ventilasyonu rahatlatır).',
    niv: 'Vardır (BiPAP ST doğrudan alveoler ventilasyonu artırır ve PaCO₂’yi düşürür).'
  },
  {
    parameter: 'Üretilen PEEP Düzeyi',
    hfnc: 'Düşük ve değişkendir: ağız kapalıyken ~3–5,5 cmH₂O (50–60 L/dk); ağız açılınca ~1–2 cmH₂O’ya düşer.',
    niv: 'Yüksek ve ayarlanabilirdir: 5–14 cmH₂O (Kask/Helmet ile sızdırmaz yüksek PEEP).'
  },
  {
    parameter: 'Hasta Konforu, İletişim & Ekspektorasyon',
    hfnc: 'Çok yüksektir: klostrofobi ve burun köprüsü ülseri yapmaz; konuşma ve balgam çıkarma serbesttir.',
    niv: 'Yüz bası ülseri (%5–20), hava kaçağı, aerofaji, klostrofobi ve iletişim kısıtlılığı sık görülür.'
  },
  {
    parameter: 'Kanıta Dayalı Birinci Tercih Alanları',
    hfnc: 'De novo hipoksemik ASY (pnömoni / hafif-orta ARDS), düşük-orta riskli post-ekstübasyon, NIV molaları, AFOI & prosedürel sedasyon.',
    niv: 'Asidotik KOAH (pH ≤ 7,35), AKPÖ, yüksek riskli post-ekstübasyon (+ aralarda HFNC), acil YBÜ entübasyon preoksijenasyonu (PREOXI), OHS/NMD.'
  },
  {
    parameter: 'Objektif Yatak Başı Başarısızlık Skoru',
    hfnc: 'ROX İndeksi (2., 6., 12. saat: ≥ 4,88 düşük risk; < 2,85 / 3,47 / 3,85 alarm) ve ROX-HR.',
    niv: 'Updated HACOR (Duan 2022: > 10,5–14 yüksek risk), 1. saat pH yanıtı ve VTe > 9,5 mL/kg PBW (P-SILI).'
  },
  {
    parameter: 'Hastane İçi Transport & O₂ Tüketimi',
    hfnc: 'Çok yüksek O₂ tüketir (60 L/dk %100 FiO₂’de 10 L tüp ~20 dk!); türbinli üniteler kesintisiz batarya/UPS ister.',
    niv: 'Türbinli transport ventilatörleri düşük/orta FiO₂’de daha az O₂ harcar; ancak yüz maskesinde kusma/aspirasyon gözetimi şarttır.'
  }
];

export const HFNC_EVIDENCE_MATRIX: HfncEvidenceCard[] = [
  {
    id: 'hfnc-ev-ahrf',
    tier: 'strong',
    tierLabel: '1. Basamak Öneri · ERS 2022 / ESICM 2023',
    title: '1. De Novo Akut Hipoksemik Solunum Yetmezliği (Pnömoni, Viral/COVID-19, ARDS)',
    citations: 'FLORALI NEJM 2015 · HiFLo-Covid JAMA 2021 · SOHO-COVID JAMA 2022 · RENOVATE JAMA 2025 · SOHO NEJM 2026',
    summary:
      'ERS 2022 ve ESICM ARDS 2023 kılavuzları, non-hiperkapnik de novo AHRF’de standart oksijen tedavisine (COT) kıyasla endotrakeal entübasyon gereksinimini ve dispneyi anlamlı azalttığı için HFNO’yu birinci basamak solunum desteği olarak önerir.',
    nuanceOrWarning:
      'KRİTİK KANIT GÜNCELLEMESİ (SOHO NEJM 2026, n=1.110 & SOHO-COVID JAMA 2022): HFNO standart oksijene kıyasla entübasyon oranını düşürse de (%42,4 vs %48,4) 28 günlük mortalitede tek başına üstünlük göstermemiştir (%14,6 vs %14,6)! HFNO bir "mortalite mucizesi" değil, entübasyon azaltıcı konforlu destektir; yanıtsız hastada entübasyon geciktirilmemelidir.'
  },
  {
    id: 'hfnc-ev-postext-low',
    tier: 'strong',
    tierLabel: 'Güçlü Klinik Öneri · ERS 2022',
    title: '2. Planlı Ekstübasyon Sonrası Düşük–Orta Riskli Hastalar',
    citations: 'Hernández et al. JAMA 2016 (n=527) · Maggiore AJRCCM 2014 · ERS 2022',
    summary:
      'Düşük re-entübasyon riskli yoğun bakım hastalarında ekstübasyondan hemen sonra 24 saat uygulanan HFNO, standart oksijene göre 72 saatlik re-entübasyonu (%4,9 vs %12,2) ve post-ekstübasyon solunum yetmezliğini anlamlı azaltır.',
    nuanceOrWarning:
      'Post-ekstübasyon stridor (laringeal ödem) veya rezidüel nöromüsküler blokaj varlığında HFNO altta yatan mekanik/farmakolojik nedeni tedavi etmez; etiyolojik müdahale şarttır.'
  },
  {
    id: 'hfnc-ev-postext-high',
    tier: 'strong',
    tierLabel: 'Hibrit Üstünlük · HIGH-WEAN',
    title: '3. Yüksek Riskli Post-Ekstübasyonda NIV + HFNO Kombinasyonu vs Tek Başına HFNO',
    citations: 'Thille et al. (HIGH-WEAN) JAMA 2019 · Hernández et al. JAMA 2016 (n=604) · ERS 2022',
    summary:
      '>65 yaş veya kronik kalp/akciğer hastalığı olan yüksek riskli hastalarda, ilk 48 saat aralıklı NIV + molalarda HFNO (hibrit strateji) 7. gün re-entübasyonu tek başına HFNO’ya göre anlamlı düşürür (%11,8 vs %18,2). NIV kontrendike veya tolere edilemiyorsa tek başına HFNO, NIV’e non-inferior geçerli alternatiftir.',
    nuanceOrWarning:
      'Solunum yetmezliği yerleştikten sonra "kurtarma" amacıyla yapılan non-invaziv destek re-entübasyonu geciktirip mortaliteyi artırır; destek ekstübasyondan hemen sonra profilaktik başlanmalıdır.'
  },
  {
    id: 'hfnc-ev-postop',
    tier: 'conditional',
    tierLabel: 'Koşullu Öneri · BiPOP vs OPERA',
    title: '4. Postoperatif Kardiyotorasik ve Yüksek Riskli Cerrahi Hastalar',
    citations: 'Stéphan et al. (BiPOP) JAMA 2015 · Futier et al. (OPERA) ICM 2016 · ERS 2022',
    summary:
      'Kardiyotorasik cerrahi sonrası gelişen veya yüksek riskli akut solunum yetmezliğinde HFNO, BiPAP’a non-inferior bulunmuş (%21,0 vs %21,9 başarısızlık) ve cilt/konfor açısından çok daha iyi tolere edilmiştir (BiPOP).',
    nuanceOrWarning:
      'OPERA Çalışması Nüansı: Düşük-orta riskli majör abdominal cerrahi sonrası tüm hastalara rutin profilaktik HFNO uygulanması standart oksijene göre hipoksemi veya pulmoner komplikasyonu azaltmamıştır; yüksek riskli/obez/hipoksemik olgular seçilmelidir.'
  },
  {
    id: 'hfnc-ev-immuno',
    tier: 'conditional',
    tierLabel: 'Dikkatli Seçim · HIGH & RENOVATE',
    title: '5. İmmünkompromize Akut Hipoksemik Solunum Yetmezliği',
    citations: 'Azoulay et al. (HIGH) JAMA 2018 (n=776) · Maia et al. (RENOVATE) JAMA 2025 · FLORALI-IM 2022',
    summary:
      'HIGH çalışmasında immünkompromize AHRF hastalarında HFNO ile standart oksijen arasında 28. gün mortalite farkı (%35,6 vs %35,9) saptanmamıştır; yüksek konfor nedeniyle erken oksijenasyon amacıyla kullanılabilir.',
    nuanceOrWarning:
      'RENOVATE (JAMA 2024/2025) UYARISI: 4 akut solunum yetmezliği kohortu içinde YALNIZCA immünkompromize hipoksemik grupta HFNO, NIV’e karşı non-inferiorite kriterini karşılayamamış ve yararsızlık (futility) nedeniyle erken durdurulmuştur! Yanıtsızlıkta entübasyon asla geciktirilmemelidir.'
  },
  {
    id: 'hfnc-ev-copd',
    tier: 'conditional',
    tierLabel: 'NIV Molası / İntolerans · ERS 2022',
    title: '6. Hiperkapnik KOAH: NIV Molaları, Hafif Asidoz ve Kronik Ev H-HFNO',
    citations: 'ERS 2022 · Cortegiani et al. Crit Care 2020 · Tan et al. 2024 · Nagata (FLOCOP) AJRCCM 2022',
    summary:
      'NIV molalarında (yemek, iletişim, balgam) standart O₂ yerine HFNO (30–45 L/dk) kullanılması rebound PaCO₂ artışını ve dispneyi önler. Stabil kronik hiperkapnik/sık alevlenen KOAH’ta ev tipi H-HFNO akut atakları azaltır (Aalborg, FLOCOP).',
    nuanceOrWarning:
      'Asidotik KOAH’ta (pH ≤ 7,35) 1. tercih KESİNLİKLE BiPAP/NIV’dir! Cortegiani (2020) hafif-orta asidozda (pH 7,25–7,35) 2. saat PaCO₂ düşüşünde non-inferiorite bildirse de HFNO kolundaki hastaların %32’si 6 saat içinde kurtarıcı NIV’e ihtiyaç duymuştur.'
  },
  {
    id: 'hfnc-ev-acpe',
    tier: 'caution',
    tierLabel: '1. Tercih Değil · CPAP/NIV Üstün',
    title: '7. Akut Kardiyojenik Pulmoner Ödem (AKPÖ) ve Ağır Hiperkapnik Asidoz (pH < 7,30)',
    citations: 'ESC Akut KY Kılavuzu · ERS/ATS 2017 · RENOVATE 2025 (ağır asidoz dışlandı)',
    summary:
      'AKPÖ’de sol ventrikül transmural basıncını (ard-yük) düşürmek ve alveoler ödemi hızla geriletmek için 8–12 cmH₂O pozitif intratorasik basınç gerekir; HFNO’nun 3–5 cmH₂O dinamik PEEP’i hemodinamik deşarj için yetersizdir.',
    nuanceOrWarning:
      'AKPÖ’de ilk seçenek CPAP (8–10 cmH₂O) veya BiPAP’tır. HFNO yalnızca maskeyi kesinlikle tolere edemeyen veya IV diüretik/vazodilatatörle hızla düzelen rezidüel hipoksemili hastalarda kullanılır.'
  }
];

export const HFNC_DISEASE_SETTINGS: HfncDiseaseSettingRow[] = [
  {
    parameter: 'Başlangıç Akım Hızı',
    ahrfArds: '50 – 60 L/dk (intoleransta 35–40 L/dk ile başla, 5–10 dk içinde 50–60 L/dk’ya çık)',
    postExtPostOp: '35 – 50 L/dk (atelektazi/taşipne belirginse 50 L/dk)',
    copdBreakOrMild: '30 – 45 L/dk (CO₂ washout için ≥30 L/dk; >50 L/dk ekspiratuvar rahatsızlık yapabilir)',
    periIntubationThrive: 'Uyanık Preoks / AFOI: 40–60 L/dk · Apneik THRIVE: 60–70 L/dk (Kesintisiz Jaw Thrust!)'
  },
  {
    parameter: 'Başlangıç FiO₂',
    ahrfArds: '%60 – 100 ile başla → hedef SpO₂’yi sağlayan en düşük FiO₂’ye hızla titre et',
    postExtPostOp: '%35 – 50 (bazal gereksinime göre titre)',
    copdBreakOrMild: '%24 – 35 (kontrollü düşük FiO₂ — hiperoksik hiperkapniden kaçın!)',
    periIntubationThrive: '%100 (FiO₂ 1,0) — DİKKAT: Lazer / Koter açılacaksa FiO₂ ≤ %30 veya akımı kes!'
  },
  {
    parameter: 'Hedef SpO₂ Aralığı',
    ahrfArds: 'YBÜ / ESICM: %92 – 96 · Genel Akut (BTS): %94 – 98 (LOCO2: <%88–90 aşırı kısıtlamadan kaçın)',
    postExtPostOp: '%94 – 98 (YBÜ %92–96; eşlik eden KOAH/OHS varsa %88–92)',
    copdBreakOrMild: 'KESİNLİKLE %88 – 92 (>%92’de HPV çözülmesi [%50–70] + Haldane [%25–30] ile PaCO₂ fırlar!)',
    periIntubationThrive: 'Preoksijenasyonda %100 · Gebelikte maternal hedef ≥ %95'
  },
  {
    parameter: 'Hedef Sıcaklık (Nem)',
    ahrfArds: '37 °C (44 mg H₂O/L tam nem; sıcaklık intoleransında 34 °C)',
    postExtPostOp: '34 – 37 °C (sekresyon yoğunsa 37 °C tercih edilir)',
    copdBreakOrMild: '34 – 37 °C (mukosiliyer klirens için 37 °C optimaldir, konfora göre 34 °C)',
    periIntubationThrive: '37 °C (uyanık girişimde hasta konforuna göre 34–37 °C)'
  },
  {
    parameter: 'Kritik İzlem & Eskalasyon',
    ahrfArds: '2., 6., 12. saat ROX + ROX-HR; uygun hastada ≥8 sa/gün Uyanık Pron; yanıt yoksa gecikmeden IMV',
    postExtPostOp: 'SS, yardımcı kas, yutma/öksürük ve cerrahi komplikasyon (kanama, kaçak, pnömotoraks) izlemi',
    copdBreakOrMild: '1.–2. saatte ZORUNLU arter kan gazı: pH ≤ 7,35 veya PaCO₂ artışı varsa derhal BiPAP ST’ye geç!',
    periIntubationThrive: 'Apnede EtCO₂ ÇALIŞMAZ! Gerçek PaCO₂ ilk dk 8–12, sonra ~3–4 mmHg/dk yükselir; AKG/tcCO₂ izle!'
  }
];

export const HFNC_ROX_THRESHOLDS: HfncRoxThresholdRow[] = [
  {
    timepoint: '2. Saat',
    lowRisk: '≥ 4,88 (Yüksek başarı olasılığı)',
    greyZone: '2,85 – 4,87 (Akımı 50–60 L/dk’ya çıkar, ağız kapalı tut, uyanık pron düşün, 1–2 sa sonra tekrarla)',
    highRiskFail: '< 2,85 (Yüksek başarısızlık — Acil eskalasyon / Entübasyon hazırlığı!)'
  },
  {
    timepoint: '6. Saat',
    lowRisk: '≥ 4,88 (Mevcut desteğe devam & FiO₂ titrasyonu)',
    greyZone: '3,47 – 4,87 (2. saate göre ROX düşüyorsa veya ROX-HR < 6,80 ise entübasyon geciktirilmemeli!)',
    highRiskFail: '< 3,47 (Yüksek başarısızlık — Erken kontrollü entübasyon!)'
  },
  {
    timepoint: '12. Saat',
    lowRisk: '≥ 4,88 (Stabil seyir — şartlar uygunsa FiO₂ azaltma fazına geç)',
    greyZone: '3,85 – 4,87 (Sebat eden sınırda solunum çabası / P-SILI riski — kıdemli yeniden değerlendirmesi)',
    highRiskFail: '< 3,85 (Başarısızlık öngörüsü — 48 saati beklemeden entübe et [Kang 2015]!)'
  }
];

export const HFNC_COMPLICATIONS: HfncComplicationRow[] = [
  {
    complication: 'Gecikmiş Entübasyon & Sessiz P-SILI',
    severityBadge: 'En Ölümcül Tuzak!',
    severityTone: 'rose',
    mechanism:
      'Yüksek FiO₂ SpO₂’yi >%92 tutarak ağır solunum işi ve diyafram yorgunluğunu maskeler. Kang ve ark. (ICM 2015): 48 saatten geç entübe edilen HFNO başarısızlıklarında YBÜ mortalitesi %39,2’den %66,7’ye fırlar!',
    preventionAndFix:
      '2., 6., 12. saat ROX / ROX-HR takibi, boyun yardımcı kas kasılması ve torakoabdominal paradoks izlemi yapın; düşen ROX trendinde 48 saati beklemeden kontrollü entübasyona geçin.'
  },
  {
    complication: 'Havayolu Yangını (Lazer / Elektrokoter + THRIVE) & Vazelin Yanıcılığı',
    severityBadge: 'Yangın Güvenliği',
    severityTone: 'rose',
    mechanism:
      'KBB/havayolu cerrahisinde %100 O₂ yüksek akım açık devrede lazer veya koter kıvılcımıyla ani alev alır. Ayrıca burun kuruluğu için sürülen vazelin/petrolatum yüksek O₂’de ekzotermik/yanıcıdır.',
    preventionAndFix:
      'Lazer/koter öncesi FiO₂’yi ≤%30’a düşürün (veya yüksek akımı durdurup 30–60 sn bekleyin). Nazal nemlendirme için YALNIZCA su bazlı jel kullanın; vazelin kesinlikle yasaktır!'
  },
  {
    complication: 'KOAH / OHS’de Oksijen Kaynaklı Hiperkapnik Koma',
    severityBadge: 'Fizyolojik Tuzak',
    severityTone: 'rose',
    mechanism:
      'Aşırı FiO₂ ile SpO₂ >%92 yapıldığında hipoksik pulmoner vazokonstriksiyon (HPV) çözülerek ölü boşluk artar (%50–70 katkı) ve Haldane etkisi (%25–30 katkı) PaCO₂’yi hızla yükseltir.',
    preventionAndFix:
      'Kronik hiperkapni riskinde hedef SpO₂ kesinlikle %88–92 olmalıdır; 1. saat AKG’de pH ≤ 7,35 ise HFNO’da ısrar etmeyip BiPAP ST’ye geçin.'
  },
  {
    complication: 'Transportta Hızlı O₂ Tüpü ve Batarya Tükenmesi',
    severityBadge: 'Lojistik Kriz',
    severityTone: 'amber',
    mechanism:
      '60 L/dk ve %100 FiO₂ ayarında dakikada 60 L saf O₂ harcanır (10 L 150 bar tüp 20 bar rezervle ~21 dakikada biter!). Ayrıca türbinli cihazlarda elektrik kesildiği an akım tamamen durur.',
    preventionAndFix:
      'Transport öncesi 4. sekmedeki hesaplayıcı ile saf O₂ tüketimini hesaplayın, çift dolu 10 L tüp + tam şarjlı UPS batarya alın ve hedef ünitede derhal duvar prizine/hattına geçin.'
  },
  {
    complication: 'Devre Yoğunlaşması (Rainout) & Su Aspirasyonu',
    severityBadge: 'Sık Teknik Sorun',
    severityTone: 'amber',
    mechanism:
      'Soğuk oda havası/klima hortum dışını soğuttuğunda biriken sıcak su hastanın burnuna sıçrayarak ani öksürük krizi, laringospazm ve desatürasyon yaratır.',
    preventionAndFix:
      'Isıtmalı hortumu her zaman hasta baş seviyesinden aşağı eğimli konumlandırın, biriken suyu hazneye geri dökmeyip boşaltın; gerekirse sıcaklığı 37 → 34 °C’ye indirin.'
  },
  {
    complication: 'Yüksek Akımda Sessiz Aspirasyon, Epistaksis & Tıkayıcı Barotravma',
    severityBadge: 'Arayüz & Yutma',
    severityTone: 'sky',
    mechanism:
      '>50 L/dk akım ve SS >28/dk taşipnede yutma-solunum koordinasyonu bozulabilir. Burun deliğini >%50 tıkayan büyük kanül ekspiratuvar çıkışı kapatıp aşırı basınç ve mukozal kanama yapar.',
    preventionAndFix:
      '<%50 kanül çapı kuralına uyun, su haznesini kuru bırakmayın; oral beslenmeyi yalnızca SS <25–28/dk, uyanık ve yutma refleksi tam hastalarda başlatın.'
  }
];

export const HFNC_CLINICAL_CASES: HfncClinicalCase[] = [
  {
    id: 'hfnc-case-1',
    shortTag: 'V1 · ROX Düşüşü (3,16)',
    title: 'Vaka 1: De Novo Pnömonide SpO₂ %91 Görünürken 6. Saat ROX 4,30 → 3,16 Düşüşü!',
    setting: 'YBÜ · 59 yaş erkek · Bilateral toplum kökenli pnömoni (De Novo AHRF)',
    vitalsAndDevice: 'HFNO 60 L/dk, FiO₂ %80, 37 °C · SS: 36/dk, KH: 126/dk, KB: 135/78 mmHg · Skalen kaslar belirgin kasılıyor',
    labsAndIndices: 'SpO₂: %91 · 2. saat ROX: 4,30 → 6. saat ROX: (91 / 0,80) / 36 = 3,16! · ROX-HR: 2,51',
    stem: 'Hasta "SpO₂’si %91, idare ediyor" denilerek izlenirken 6. saat değerlendirmesinde solunum sayısı 36/dk’ya çıkmış ve ROX indeksi 4,30’dan 3,16’ya gerilemiştir. En doğru klinik yaklaşım nedir?',
    question: 'Bu hastada gecikmiş mortaliteyi önlemek için ilk kararınız ne olmalıdır?',
    options: [
      {
        id: 'a',
        label: 'HFNO başarısızlığı kabul et (6. sa ROX < 3,47 + düşüş trendi + yüksek solunum çabası): Beklemeden OPTINIV/PREOXI preoksijenasyonu ile erken kontrollü endotrakeal entübasyon ve akciğer koruyucu IMV’ye geç',
        isCorrect: true,
        feedback:
          'Tam isabet! Roca (2019) kriterlerine göre 6. saat ROX < 3,47 yüksek entübasyon alarmıdır; üstelik 2. saatten 6. saate düşüş trendi ve ROX-HR < 6,80 mevcuttur. Kang ve ark. (ICM 2015) çalışmasında HFNO başarısızlığını uzatıp >48 saatte entübe etmenin mortaliteyi %39’dan %66,7’ye çıkardığı gösterilmiştir.'
      },
      {
        id: 'b',
        label: 'SpO₂ %90 üzerinde olduğu için FiO₂’yi %100’e çıkarıp sabaha kadar (24. saate dek) HFNO ile izle',
        isCorrect: false,
        feedback:
          'Klasik "yüksek FiO₂ maskelemesi" tuzağı! FiO₂’yi %100 yapmak SpO₂’yi geçici %94 gösterirken ROX’u daha da düşürür (94 / 1,0 / 36 = 2,61) ve P-SILI + ani hipoksik kardiyak arrestle sonuçlanır.'
      },
      {
        id: 'c',
        label: 'Solunum sayısını düşürmek için morfin IV bolus yapıp HFNO akımını 30 L/dk’ya indir',
        isCorrect: false,
        feedback:
          'Tehlikeli! Hipoksemik solunum yorgunluğunda akımı kısmak oda havası sürüklenmesini artırır, opioid bolus ise apne ve arrest tetikler.'
      }
    ],
    takeaway:
      'HFNO altında tek başına SpO₂’ye bakmak aldatıcıdır! 6. saat ROX < 3,47 + düşüş trendi + aksesuar kas kullanımında P-SILI ve Kang (2015) gecikmiş entübasyon mortalitesini önlemek için erken kontrollü entübasyon hayat kurtarır.'
  },
  {
    id: 'hfnc-case-2',
    shortTag: 'V2 · KOAH Yüksek FiO₂',
    title: 'Vaka 2: Acil Serviste KOAH Alevlenmesine HFNO %60 FiO₂ Başlandıktan 1 Saat Sonra Somnolans!',
    setting: 'Acil Kritik Bakım · 67 yaş erkek · Ağır KOAH alevlenmesi',
    vitalsAndDevice: 'HFNO 50 L/dk, FiO₂ %60 · SpO₂: %98! · Hasta uykuya meyilli (GKS 12), SS: 28/dk yüzeye yakın',
    labsAndIndices: '1. Saat AKG: pH 7,26, PaCO₂ 78 mmHg, PaO₂ 112 mmHg, HCO₃⁻ 34 mEq/L',
    stem: 'Acil başvuruda dispneik olan KOAH hastasına doğrudan HFNO (50 L/dk, FiO₂ %60) takılmış; 1 saat sonra SpO₂ %98 olmasına rağmen hasta somnolan hale gelmiş ve pH 7,26 saptanmıştır. Yapılan iki temel hata ve acil doğrulama hamlesi nedir?',
    question: 'Yatak başında ilk ve en doğru müdahale sıralaması hangisidir?',
    options: [
      {
        id: 'a',
        label: 'FiO₂’yi derhal SpO₂ %88–92 hedefine çek + HFNO’yu kesip birinci basamak BiPAP ST (örn. EPAP 5, IPAP 16–20 cmH₂O, uygun siklüs/backup hız) başlat + 1 saat sonra AKG ve bilinç kontrolü yap (kötüleşirse entübe et)',
        isCorrect: true,
        feedback:
          'Mükemmel! İki hata birden düzeltildi: (1) Asidotik KOAH’ta (pH ≤ 7,35) ERS 2022’ye göre 1. basamak tedavi HFNO değil aktif ΔP sağlayan NIV (BiPAP)’dir; (2) FiO₂ %60 ile SpO₂’nin %98 yapılması HPV’yi çözerek (%50–70) ve Haldane etkisiyle (%25–30) hiperkapnik narkozu derinleştirmiştir.'
      },
      {
        id: 'b',
        label: 'HFNO akımını 50’den 60 L/dk’ya çıkarıp FiO₂ %60’ı koru; CO₂ washout 2 saat içinde PaCO₂’yi normale indirir',
        isCorrect: false,
        feedback:
          'Yanlış! pH 7,26 ve gelişen hiperkapnik ensefalopatide (GKS 12) aktif inspiratuvar basınç desteği (ΔP) olmayan HFNO yetersizdir ve hiperoksi sürdükçe PaCO₂ yükselmeye devam eder.'
      },
      {
        id: 'c',
        label: 'Oksijeni tamamen kapatıp oda havasında nebül ver, BiPAP için pH < 7,20 olmasını bekle',
        isCorrect: false,
        feedback:
          'Kontrolsüz oksijen kesilmesi ani rebound hipoksemi yapar (hedef %88–92 kontrollü titrasyondur); ayrıca BiPAP endikasyonu pH ≤ 7,35’te başlar, 7,20’ye kadar beklemek entübasyon oranını fırlatır.'
      }
    ],
    takeaway:
      'Asidotik hiperkapnik KOAH’ta (pH ≤ 7,35) birinci basamak tedavi daima BiPAP/NIV’dir ve hedef SpO₂ kesinlikle %88–92 tutulmalıdır; HFNO bu grupta ancak stabilleşme sonrası NIV molalarında kullanılır.'
  },
  {
    id: 'hfnc-case-3',
    shortTag: 'V3 · Sıcaklık & Ağız Kaçağı',
    title: 'Vaka 3: Postoperatif Atelektazide "Çok Sıcak Üflüyor" Diyerek Ağzı Açık Soluyan Hasta',
    setting: 'PACU / Cerrahi YBÜ · 48 yaş kadın · Üst abdominal cerrahi sonrası bazal atelektazi',
    vitalsAndDevice: 'HFNO 50 L/dk, FiO₂ %50, Sıcaklık: 37 °C · Hasta kanülü çekiştiriyor ve sürekli ağzı açık nefes alıyor',
    labsAndIndices: 'SpO₂: %89 (hedef %94–98), SS: 24/dk, pH 7,41, PaCO₂ 37 mmHg, ağrı skoru NRS 2/10',
    stem: 'Epidural analjezisi etkin olan hasta "burnuma kaynar buhar geliyor" diyerek ağzını sürekli açık tutuyor ve SpO₂ %89’da takılı kalıyor. Fizyolojik mekanizma ve ilk pratik çözüm nedir?',
    question: 'Akım ve PEEP etkisini kaybetmeden toleransı sağlamanın doğru yolu nedir?',
    options: [
      {
        id: 'a',
        label: 'Akımı (50 L/dk) düşürmeden önce nemlendirici sıcaklığını 37 °C → 34 °C’ye (gerekirse 31 °C) indir, <%50 kanül uyumunu doğrula ve hastayı ağzını kapatıp burundan solumaya yönlendir (atelektazi sebat ederse aralıklı CPAP/NIV ekle)',
        isCorrect: true,
        feedback:
          'Harika yatak başı refleksi! Ağız açık kaldığında HFNO’nun dinamik PEEP’i ~4,5 cmH₂O’dan ~1–1,5 cmH₂O’ya düşer. Hastaların en sık intolerans nedeni akım değil 37 °C sıcaklıktır; sıcaklığı 34 °C’ye çekmek akımı (dolayısıyla PIFR karşılama ve PEEP’i) koruyarak uyumu hızla düzeltir.'
      },
      {
        id: 'b',
        label: 'Sıcaklığı 37 °C’de sabit tutup akımı 50 L/dk’dan 15 L/dk’ya düşür',
        isCorrect: false,
        feedback:
          'Akımı 15 L/dk’ya indirmek hem dinamik PEEP’i sıfırlar hem de PIFR altında kaldığı için oda havası karışımıyla gerçek FiO₂’yi düşürerek hipoksemiyi derinleştirir!'
      },
      {
        id: 'c',
        label: 'Nemlendiriciyi tamamen kapatıp 50 L/dk kuru soğuk oksijen ver',
        isCorrect: false,
        feedback:
          'Kuru soğuk yüksek akım dakikalar içinde şiddetli nazal mukoza hasarı, epistaksis ve refleks bronkokonstriksiyon yapar; kesinlikle kontrendikedir.'
      }
    ],
    takeaway:
      'HFNO intoleransında altın kural: Akımı kısmadan önce sıcaklığı 37 °C → 34 °C’ye düşür ve ağız kapalı burun solunumunu sağla!'
  },
  {
    id: 'hfnc-case-4',
    shortTag: 'V4 · HIGH-WEAN Hibrit',
    title: 'Vaka 4: 4 Günlük IMV Sonrası Ekstübe Edilecek 72 Yaş KOAH + Kalp Yetmezliği Hastası',
    setting: 'Genel YBÜ · 72 yaş erkek · Kronik KOAH + HFrEF (EF %35) · Pnömoni sonrası 4. gün',
    vitalsAndDevice: 'SBT (PS 7 / PEEP 5) 30. dakikada başarılı · Bilinç açık, öksürük yeterli, sekresyon orta',
    labsAndIndices: 'SBT sonu AKG: pH 7,37, PaCO₂ 49 mmHg, PaO₂ 72 mmHg (FiO₂ 0,35) · TOF ≥ 0,95',
    stem: 'Yüksek re-entübasyon riski taşıyan (>65 yaş + KOAH + KKY + PaCO₂ 49 mmHg) bu hastada ekstübasyon sonrası ilk 48 saat için en güçlü kanıta sahip profilaktik solunum desteği hangisidir?',
    question: 'HIGH-WEAN (JAMA 2019) ve ERS 2022 kılavuzuna göre en üstün strateji nedir?',
    options: [
      {
        id: 'a',
        label: 'Ekstübasyondan HEMEN SONRA başlanan Hibrit Protokol: İlk 48 saat aralıklı NIV seansları (günde ≥ 4–8 sa, özellikle gece boyunca) + tüm NIV molalarında HFNO (35–50 L/dk, hedef SpO₂ %88–92)',
        isCorrect: true,
        feedback:
          'Kanıta dayalı altın standart! Thille ve ark. (HIGH-WEAN, JAMA 2019, n=641) yüksek riskli hastalarda aralıklı NIV + molalarda HFNO kombinasyonunun, tek başına HFNO’ya kıyasla 7. gün re-entübasyon oranını %18,2’den %11,8’e düşürdüğünü (özellikle hiperkapnik grupta) kanıtlamıştır.'
      },
      {
        id: 'b',
        label: 'Standart 3 L/dk nazal kanül takıp solunum sıkıntısı gelişirse kurtarma (rescue) NIV’i başla',
        isCorrect: false,
        feedback:
          'Tehlikeli! Esteban (NEJM 2004) çalışmasının gösterdiği gibi, post-ekstübasyon solunum yetmezliği yerleştikten sonra başlanan kurtarma NIV’i mortaliteyi artırır; destek ekstübasyon anında profilaktik başlanmalıdır.'
      },
      {
        id: 'c',
        label: 'Hastayı ekstübe etmeyip profilaktik trakeostomi aç',
        isCorrect: false,
        feedback:
          'SBT’yi başarıyla geçen, bilinci ve öksürüğü yeterli 4. gün hastasında trakeostomi endikasyonu yoktur.'
      }
    ],
    takeaway:
      'Düşük riskli ekstübasyonda doğrudan HFNO yeterliyken, yüksek riskli (>65 yaş, KOAH, KKY, hiperkapni) ekstübasyonda "Aralıklı NIV + Molalarda HFNO (HIGH-WEAN)" en düşük re-entübasyon oranını sağlar.'
  },
  {
    id: 'hfnc-case-5',
    shortTag: 'V5 · Transport Tüp & UPS',
    title: 'Vaka 5: HFNO 55 L/dk, FiO₂ %70 Alan Hastanın 35–40 Dakikalık BT Transportu!',
    setting: 'YBÜ → Radyoloji Transportu · 64 yaş kadın · Ağır pnömoni · Türbinli HFNO cihazı (Airvo)',
    vitalsAndDevice: 'Akım: 55 L/dk, FiO₂: %70 · Sedyede 1 adet 10 L su hacimli, manometresi 140 bar gösteren O₂ tüpü var',
    labsAndIndices: 'SpO₂: %93, SS: 26/dk · Tahmini gidiş-çekim-dönüş süresi: 35–40 dakika',
    stem: 'Asistan transport öncesi sedyedeki tek 10 L (140 bar) tüpün "nasıl olsa 1.400 litre O₂ var, saatlerce yeter" düşüncesiyle çıkmak üzeredir. Gerçek fiziksel hesap ve güvenlik gereksinimi nedir?',
    question: 'Bu transport planındaki hayati risk ve doğru hazırlık nedir?',
    options: [
      {
        id: 'a',
        label: 'Saf O₂ çekişi = 55 × (0,70 − 0,21) / 0,79 = 34,1 L/dk’dır; 20 bar rezerv düşülünce 1.200 L kullanılabilir O₂ ~35 dakikada BİTER! Ayrıca türbinli cihaz elektrik kesilirse durur: Çift tam dolu (200 bar) 10 L tüp + kesintisiz UPS batarya al ve BT odasında hemen duvar hattına/prizine geç',
        isCorrect: true,
        feedback:
          'Hayat kurtaran hesap! Yüksek akım ve yüksek FiO₂ kombinasyonu tüpü dakikalar içinde tüketir (34,1 L/dk saf O₂ = 2.046 L/saat!). Üstelik türbinli HFNO cihazlarının dahili uzun süreli bataryası yoksa harici tıbbi UPS olmadan fiş çekildiği anda akım 0 L/dk’ya iner.'
      },
      {
        id: 'b',
        label: '140 bar × 10 L = 1.400 L olduğu için 5 L/dk nazal kanül gibi ~280 dakika yeter; ek tüpe gerek yoktur',
        isCorrect: false,
        feedback:
          'Çok tehlikeli yanılgı! Cihaz dakikada 5 L değil, %70 FiO₂ üretmek için dakikada 34,1 L saf oksijen çekmektedir; asansörde tüp biter!'
      },
      {
        id: 'c',
        label: 'Tüp bitmesin diye transport boyunca hastayı 2 L/dk basit nazal kanüle indir',
        isCorrect: false,
        feedback:
          '55 L/dk %70 FiO₂ ile ancak %93 satüre olan hastayı 2 L/dk nazal kanüle indirmek sedyede dakikalar içinde ağır hipoksemik arrest geliştirir.'
      }
    ],
    takeaway:
      'HFNO transportunda iki altın kontrol: (1) Saf O₂ tüketimini [Akım × (FiO₂ − 0,21) / 0,79] formülüyle hesaplayıp en az 2 kat yedek tüp al; (2) Türbinli cihazın UPS batarya süresini doğrula!'
  },
  {
    id: 'hfnc-case-6',
    shortTag: 'V6 · THRIVE Lazer & PaCO₂!',
    title: 'Vaka 6: KBB Mikrolaringoskopide THRIVE (70 L/dk, %100 O₂) Altında Lazer & Hiperkapni Krizleri!',
    setting: 'Ameliyathane (KBB) · 54 yaş erkek · Vokal kord kitle eksizyonu · Tüpsüz saha için THRIVE',
    vitalsAndDevice: 'TIVA + Roküronyum (apneik 14. dakika) · THRIVE 70 L/dk, FiO₂ 1,0, Jaw Thrust uygulanıyor · SpO₂: %99, EtCO₂: 0 (okunmuyor)',
    labsAndIndices: 'Cerrah CO₂ lazer / monopolar koter kullanmak üzere! · Eşzamanlı arter kan gazı: pH 7,16, PaCO₂ 76 mmHg, K⁺ 5,4 mEq/L',
    stem: 'Apnenin 14. dakikasında SpO₂ %99 olduğu için ekip rahattır; kapnografta dalga yoktur ve cerrah "lazerle lezyonu yakıyorum" der. Bu anda karşı karşıya olduğunuz iki ölümcül tehlike ve doğru müdahale nedir?',
    question: 'Anestezi uzmanı olarak derhal ne yapmalısınız?',
    options: [
      {
        id: 'a',
        label: 'CERRAHI DERHAL DURDUR (Lazer/koter YASAK!): %100 O₂ 70 L/dk altında lazer/koter ani havayolu yangını çıkarır; ayrıca 14 dk apnede gerçek PaCO₂ ~3–4 mmHg/dk (ilk dk 8–12) artarak ağır respiratuvar asidoz (pH 7,16) yapmıştır → Hemen entübe et (veya jet/BVM ile ventile edip CO₂’yi yıka) ve lazer öncesi FiO₂’yi ≤ %30’a indir!',
        isCorrect: true,
        feedback:
          'Kusursuz anestezi yönetimi! THRIVE sırasında iki dev tuzak vardır: (1) Apnede kapnograf (EtCO₂) gaz çıkışı olmadığı için 0 gösterir, oysa arteriyel PaCO₂ ilk dakikada 8–12 mmHg, sonra her dakika ~3–4 mmHg yükselir; (2) %100 O₂ yüksek akım açık sahada lazer/elektrokoter ile birleştiğinde saniyeler içinde ölümcül havayolu yangını (airway fire) başlatır!'
      },
      {
        id: 'b',
        label: 'SpO₂ %99 ve kapnograf 0 olduğu için CO₂ birikimi yoktur; ayarları değiştirmeden lazer kullanımına izin ver',
        isCorrect: false,
        feedback:
          'Ölümcül hata! Apneik hastada ekspiryum olmadığı için EtCO₂ 0 görünür ama kanda PaCO₂ 76 mmHg’dir; %100 O₂ altında lazer ise doğrudan havayolu yangını çıkarır!'
      },
      {
        id: 'c',
        label: 'Sadece akımı 70’ten 80 L/dk’ya çıkararak hem CO₂’yi tamamen temizle hem de lazeri soğut',
        isCorrect: false,
        feedback:
          '80 L/dk %100 O₂ yangını soğutmaz, tam tersine körükler; ayrıca apneik yüksek akım kardiyojenik salınımlarla CO₂ artışını biraz yavaşlatsa da normokapni sağlayamaz.'
      }
    ],
    takeaway:
      'THRIVE Kuralları: (1) Lazer veya elektrokoter kullanılacaksa FiO₂ ≤ %30’a düşürülmeli veya akım kesilmelidir (Yangın Üçgeni!); (2) Apnede EtCO₂ çalışmaz ve arteriyel PaCO₂ ~3–4 mmHg/dk yükselir (KİBAS, PHT, hiperkalemi ve aritmi hastalarında kaçının!).'
  }
];

export const HFNC_REFERENCES: string[] = [
  'Oczkowski S, Ergan B, Bos L, et al. ERS clinical practice guidelines: high-flow nasal cannula in acute respiratory failure. Eur Respir J. 2022;59(4):2101574.',
  'Grasselli G, Calfee CS, Camporota L, et al. ESICM guidelines on acute respiratory distress syndrome: definition, phenotyping and respiratory support strategies. Intensive Care Med. 2023;49:727–759.',
  'Matthay MA, Arabi Y, Arroliga AC, et al. A New Global Definition of Acute Respiratory Distress Syndrome (Non-intubated HFNO ≥ 30 L/min ARDS criteria). Am J Respir Crit Care Med. 2024;209(1):37–47.',
  'Frat JP, Quenot JP, Guitton C, et al. (SOHO Trial Group). High-Flow or Standard Oxygen in Acute Hypoxemic Respiratory Failure. N Engl J Med. 2026;394(21):2095–2106. · Frat JP, et al. (SOHO-COVID). JAMA. 2022;328(12):1212–1222. · Frat JP, et al. (FLORALI). N Engl J Med. 2015;372:2185–2196.',
  'Maia IS, Kawano-Dourado L, Tramujas L, et al. (RENOVATE Investigators). High-Flow Nasal Oxygen vs Noninvasive Ventilation in Patients With Acute Respiratory Failure. JAMA. 2025;333(10):875–890.',
  'Ehrmann S, Li J, Ibarra-Estrada M, et al. Awake prone positioning for COVID-19 acute hypoxaemic respiratory failure: a randomised, controlled, multinational, open-label meta-trial. Lancet Respir Med. 2021;9(12):1387–1395.',
  'Roca O, Caralt B, Messika J, et al. An Index Combining Respiratory Rate and Oxygenation to Predict Outcome of Nasal High-Flow Therapy (ROX Index). Am J Respir Crit Care Med. 2019;199(11):1368–1376. · Goh KJ, et al. (ROX-HR). J Intensive Care. 2020;8:41.',
  'Kang BJ, Koh Y, Lim CM, et al. Failure of high-flow nasal cannula therapy may delay intubation and increase mortality. Intensive Care Med. 2015;41(4):623–632.',
  'Hernández G, Vaquero C, González P, et al. (Low-Risk & High-Risk Postextubation HFNC RCTs). JAMA. 2016;315:1354–1361 & JAMA. 2016;316:1565–1574. · Thille AW, et al. (HIGH-WEAN). JAMA. 2019;322:1465–1475.',
  'Stéphan F, Barrucand B, Petit P, et al. (BiPOP — Post-cardiothoracic HFNC vs BiPAP). JAMA. 2015;313:2331–2339. · Futier E, et al. (OPERA — Post-abdominal). Intensive Care Med. 2016;42:1888–1898.',
  'Azoulay E, Lemiale V, Mokart D, et al. (HIGH Trial — Immunocompromised AHRF). JAMA. 2018;320:2099–2107.',
  'Patel A, Nouraei SA. Transnasal Humidified Rapid-Insufflation Ventilatory Exchange (THRIVE). Anaesthesia. 2015;70:323–329. · Gustafsson IM, et al. (THRIVE arterial PaCO₂ kinetics). Br J Anaesth. 2017;118:610–617. · Semler MW, et al. (FELLOW). AJRCCM. 2016;193:273–280. · Jaber S, et al. (OPTINIV). ICM. 2016;42:1877–1887. · Gibbs KW, et al. (PREOXI). NEJM. 2024;390:2165–2177.',
  'Cortegiani A, Longhini F, Madotto F, et al. High flow nasal therapy versus noninvasive ventilation as initial ventilatory strategy in COPD exacerbation: a multicenter non-inferiority randomized trial. Crit Care. 2020;24:692.',
  'Storgaard LH, Hockey HU, Laursen BS, Weinreich UM. (Aalborg Home HFNC in COPD). Int J Chron Obstruct Pulmon Dis. 2018;13:1195–1205. · Nagata K, et al. (FLOCOP). Am J Respir Crit Care Med. 2022;206:1326–1335.',
  'Mauri T, Turrini C, Eronia N, et al. Physiologic Effects of High-Flow Nasal Cannula in Acute Hypoxemic Respiratory Failure. Am J Respir Crit Care Med. 2017;195:1207–1215. · Li J, Fink JB, Ehrmann S. (Aerosol delivery via HFNC). Respir Care. 2019–2021. · Gropper MA, Miller’s Anesthesia; Lumb AB, Nunn & Lumb’s Applied Respiratory Physiology; Tobin MJ, Principles and Practice of Mechanical Ventilation; Marino PL, The ICU Book.'
];
