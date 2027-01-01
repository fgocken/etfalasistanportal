import { ComorbidityDefinition } from '../../types/comorbidities';

export const interstitialNephritis: ComorbidityDefinition = {
  id: 'interstitial-nephritis',
  name: 'İnterstisyel Nefrit — Akut (AIN) & Kronik (CIN) (İlaç Alerjisi, ICI, Tip 4 RTA & Tübüler Tuz Kaybı)',
  englishName: 'Interstitial Nephritis (Acute AIN & Chronic CIN)',
  shortCode: 'İnterstisyel Nefrit · AIN / CIN',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['romatolojik_immunolojik'],
  aliases: [
    'Interstitial Nephritis',
    'İnterstisyel Nefrit',
    'Akut İnterstisyel Nefrit',
    'AIN',
    'ATIN',
    'Kronik İnterstisyel Nefrit',
    'CIN',
    'Tübülointerstisyel Nefrit',
    'İlaç İlişkili Nefrit',
    'Analjezik Nefropatisi',
    'ICI Nefriti',
    'Tip 4 RTA',
    'Tuz Kaybeden Nefropati',
    'Lityum Nefropatisi',
    'PPI Nefriti',
  ],
  tags: [
    {
      label: 'Alerjik AIN Öyküsü: Sorumlu Sefazolin / β-Laktam, NSAİİ veya PPI’ya Yeniden Maruziyet KESİN YASAK!',
      tone: 'rose',
    },
    {
      label: 'Tübüler Profil: Tip 4 RTA (Hiperkalemi + NAGMA) · Tuz Kaybı (Hipovolemi) · Nefrojenik DI (Poliüri / ↑Na⁺)',
      tone: 'amber',
    },
    {
      label: 'İmmün Kontrol Noktası İnhibitörü (ICI) & Steroid Tedavili AIN: HPA Stres Steroidi + Gizli Endokrinopati!',
      tone: 'indigo',
    },
    {
      label: 'Klasik Triad (Ateş/Döküntü/Eozinofili) < %10–30’da Görülür · Aktif AIN’de Elektif ERTELE · NSAİİ & HES ✕',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'KDIGO · ASCO/ESMO ICI Toxicity · Perazella NEJM / CJASN · Stoelting’s 8e',
  summary:
    'Böbrek tübülleri ve interstisyumun immün-alerjik (akut AIN: β-laktamlar, NSAİİ, PPI, immün kontrol noktası inhibitörleri [ICI]) veya kronik toksik/metabolik (CIN: analjezikler, lityum, obstrüksiyon) hasarıyla gelişen interstisyel nefrit; akut oligürik/non-oligürik ABH yanında tübüler tuz kaybı, nefrojenik diabetes insipidus ve Tip 4 RTA kaynaklı hiperkalemik metabolik asidoza yol açar. Anestezi güvenliği; sorumlu perioperatif antibiyotik (özellikle Sefazolin/β-laktam), NSAİİ veya PPI’ya yeniden maruziyetin kesin önlenmesine, aktif AIN’de elektif cerrahinin ertelenmesine, kortikosteroid alanlarda HPA stres dozuna ve tübüler volüm/K⁺/asit-baz dengesinin yönetimine dayanır.',
  redFlagBanner: {
    title: 'İnterstisyel Nefritte (AIN / CIN) 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Sorumlu ilaca yeniden maruziyet KESİN YASAK (özellikle Sefazolin / β-laktam, NSAİİ ve PPI!): İlaç ilişkili AIN olgularının > %70’i β-laktam antibiyotikler (penisilinler, sefalosporinler), NSAİİ’ler, PPI’lar, florokinolonlar, rifampisin, allopurinol veya sulfonamidler kaynaklıdır — perioperatif cerrahi profilaksi (Sefazolin!), mide koruyucu (PPI) veya analjezik (NSAİİ) verirken hastanın alerjik AIN öyküsünü mutlaka kontrol et; yeniden maruziyet saatler-günler içinde fulminan ABH tetikler! 2) Klasik alerjik triad yanılgısı: Ateş + döküntü + eozinofili triadı AIN hastalarının yalnızca < %10–30’unda görülür; özellikle PPI ve NSAİİ ilişkili AIN tamamen sessiz seyreder (steril piyüri, beyaz küre silendirleri ve açıklanamayan kreatinin yükselişi!). 3) Tübüler disfonksiyon triadı (Tip 4 RTA · Tuz kaybı · Nefrojenik DI): Glomerüler hastalıklardan farklı olarak interstisyel nefritte GFR göreceli orta düzeydeyken bile belirgin hiperkalemi + normal anyon açıklı metabolik asidoz (Tip 4 RTA / hiporeninemik hipoaldosteronizm), poliüriye rağmen gizli intravasküler hipovolemi (tuz kaybı) ve lityum/CIN zemininde nefrojenik diabetes insipidus (hipernatremi!) sık görülür. 4) İmmün kontrol noktası inhibitörü (ICI) ilişkili AIN ve steroid HPA koruması: Onkoloji hastalarında anti-PD-1/PD-L1/CTLA-4 (pembrolizumab, nivolumab, ipilimumab) kaynaklı AIN yüksek doz kortikosteroidle tedavi edilir — perioperatif HPA stres doz Hidrokortizon (50–100 mg IV) uygula ve eşlik edebilen ICI endokrinopatilerini (hipofizit/adrenal yetmezlik, tiroidit, miyokardit!) mutlaka tara! 5) Aktif AIN’de elektif erteleme ve organ-bağımsız farmakoloji: Aktif AIN (yükselen kreatinin, Tip 4 RTA hiperkalemisi > 5,5, asidoz) elektif cerrahiyi erteler; acil cerrahide NSAİİ/HES kesin yasak, Remifentanil/Fentanil + Sisatrakuryum seçilir ve tübüler tuz/su kaybı dengeli kristaloidlerle karşılanır.',
  },
  cockpitHighlights: [
    {
      label: 'İlaç Alerjisi & Profilaksi',
      value: 'Sefazolin / NSAİİ / PPI ✕!',
      detail: 'AIN öyküsü olan sınıfa yeniden maruziyet fulminan ABH yapar! Profilaksi & mide koruyucuyu mutlaka kontrol et!',
      tone: 'rose',
    },
    {
      label: 'Tübüler İmza (CIN / AIN)',
      value: 'Tip 4 RTA · Tuz Kaybı · DI',
      detail: 'Orta GFR’de bile ↑K⁺ + NAGMA · Bol idrar ≠ övolemi (gizli hipovolemi!) · Lityum CIN’de nefrojenik DI (↑Na⁺)!',
      tone: 'amber',
    },
    {
      label: 'ICI Nefriti & Steroid',
      value: 'HPA Stres · ICI Miyokardit?',
      detail: 'Pembrolizumab/Nivolumab AIN → yüksek doz steroid (HPA!) · Eşlik eden ICI hipofizit/tiroidit/miyokarditi tara!',
      tone: 'indigo',
    },
    {
      label: 'Anestezi & Erteleme',
      value: 'Aktif AIN ERTELE · NSAİİ ✕',
      detail: 'Klasik triad < %10–30! Acilde OAB ≥ 65–70, dengeli kristaloid, Remifentanil/Sisatrakuryum · K⁺ & pH izle!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Akut İnterstisyel Nefrit (AIN — T-Hücre Aracılı Gecikmiş Hipersensitivite): Olguların > %70’i ilaçlara (β-laktamlar, NSAİİ’ler, PPI’lar, florokinolonlar, rifampisin, TMP-SMX, allopurinol, immün kontrol noktası inhibitörleri [ICI]), ~%15–20’si enfeksiyonlara ve ~%10’u sistemik otoimmün hastalıklara (sarkoidoz, Sjögren, IgG4 ilişkili hastalık, TINU) bağlıdır. Klasik ateş-döküntü-eozinofili triadı < %10–30 oranında görülür; tedavi sorumlu ilacın derhal kesilmesi ve iyileşme gecikirse erken kortikosteroiddir.',
    'Kronik İnterstisyel Nefrit (CIN) & Özgün Tübüler Fizyoloji: Kronik analjezik nefropatisi, uzun süreli lityum kullanımı, kronik üriner obstrüksiyon, kurşun/aristolokik asit, Sjögren veya sarkoidoz medüller tübül hasarı yapar. Glomerüler hastalıklardan farklı olarak, belirgin proteinüri veya ağır ödem olmadan önce (1) idrar konsantrasyon kaybı / nefrojenik DI (poliüri + hipernatremi), (2) renal sodyum tutamama (tuz kaybeden nefropati → indüksiyonda gizli hipovolemik şok!) ve (3) Tip 4 RTA (hiperkalemi + hiperkloremik NAGMA) baskındır.',
    'İmmün Kontrol Noktası İnhibitörü (ICI) İlişkili AIN: Kanser immünoterapisinin (anti-PD-1/PD-L1/CTLA-4) yaygınlaşmasıyla ameliyathanede sıklaşan ICI nefriti haftalar-aylar sonra ortaya çıkar, genellikle PPI/NSAİİ eşlikçiliğiyle tetiklenir ve eş zamanlı diğer immün ilişkili advers olayları (hipofizit/adrenal yetmezlik, hipotiroidi, miyokardit, pnömonit) barındırabilir.',
  ],
  severityClassification: {
    title: 'İnterstisyel Nefrit (AIN / CIN) Klinik Profilleri ve Perioperatif Karar',
    rows: [
      {
        stage: 'Profil 1 — İyileşmiş İlaç İlişkili AIN Öyküsü (Normal / Stabil eGFR)',
        criteria:
          'Geçmişte β-laktam, NSAİİ veya PPI kaynaklı AIN; böbrek fonksiyonu toparlanmış, sorumlu ilaç sınıfı belgeli.',
        anestheticImplication:
          'İLERLENEBİLİR (SORUMLU İLAÇ SINIFI KESİN YASAK!). Cerrahi antibiyotik profilaksisi (Sefazolin yerine alternatif!), analjezi (NSAİİ ✕) ve reflü korumasını (PPI yerine H₂ bloker) güvenle uyarla.',
      },
      {
        stage: 'Profil 2 — Aktif Akut İnterstisyel Nefrit (AIN · İlaç / ICI Kaynaklı)',
        criteria:
          'Yükselen kreatinin (KDIGO Evre 1–3 ABH), steril piyüri, aktif yüksek doz steroid tedavisi, olası Tip 4 RTA hiperkalemisi.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ KESİN ERTELE! Acil cerrahide HPA stres steroidi, ABH organ-bağımsız ajanları, sorumlu ilaç yasağı ve ICI varsa miyokardit/endokrinopati taraması.',
      },
      {
        stage: 'Profil 3 — Kronik İnterstisyel Nefrit (CIN · Tuz Kaybı / Nefrojenik DI / Tip 4 RTA)',
        criteria:
          'Kronik lityum, analjezik veya obstrüktif nefropati; poliüri, hipovolemi eğilimi, hipernatremi veya hiperkalemik NAGMA.',
        anestheticImplication:
          'VOLÜM, Na⁺ VE K⁺/pH OPTİMİZASYONU! Poliüriye rağmen gizli hipovolemiyi dengeli kristaloidle düzelt; Tip 4 RTA hiperkalemisi > 5,5 veya pH < 7,30 ise elektifi ertele.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Perioperatif İlaç Çapraz Kontrolü: AIN Öyküsünde Sefazolin / β-Laktam, NSAİİ ve PPI’ya Dikkat!',
      content:
        'Ameliyathanede rutin olarak verilen cerrahi profilaksi antibiyotikleri (Sefazolin, Ampisilin-Sulbaktam, Piperasilin-Tazobaktam), postoperatif NSAİİ’ler ve stres ülseri PPI’ları AIN’nin en sık 3 tetikleyicisidir! Geçmişte alerjik AIN öyküsü olan hastada sorumlu sınıfa yeniden maruziyet hızla ağır tekrarlayan ABH yapar — alerji bilekliği/dosyası mutlaka kontrol edilip güvenli alternatifler (ör. β-laktam AIN’de Klindamisin/Vankomisin; PPI AIN’de H₂ bloker; NSAİİ yerine Parasetamol/rejyonal) seçilir.',
    },
    {
      number: 2,
      title: 'Poliüri ≠ Övolemi: Tübüler Tuz Kaybı, Nefrojenik DI & Tip 4 RTA Hiperkalemisini Yönet',
      content:
        'Kronik interstisyel nefritte tübüler konsantrasyon ve sodyum geri emilimi bozulduğundan hasta bol idrar çıkarırken dahi ağır intravasküler hipovolemik (tuz kaybı!) veya hipernatremik (lityum nefrojenik DI!) olabilir — indüksiyon öncesi volüm ve Na⁺ doğrulanır, NPO süresince su/tuz açığı kapatılır. Tip 4 RTA eşlik ediyorsa orta eGFR’de dahi K⁺ > 5,5 mEq/L ve hiperkloremik NAGMA gelişebileceğinden Süksinilkolin, %0,9 SF yüklemesi ve ACEi/ARB/TMP-SMX’ten kaçınılır.',
    },
    {
      number: 3,
      title: 'ICI İlişkili AIN’de HPA Stres Steroidi & Eşlik Eden İmmün Toksisite (Miyokardit / Hipofizit) Taraması',
      content:
        'İmmün kontrol noktası inhibitörü (pembrolizumab, nivolumab, atezolizumab, ipilimumab) nedeniyle steroid alan AIN hastasında orta-majör cerrahide IV Hidrokortizon 50–100 mg HPA stres dozu uygulanır. Ayrıca ICI alan her hastada eş zamanlı sessiz immün miyokardit (EKG + troponin!), hipofizit (sabah kortizolü/TSH!) ve pnömonit olasılığı preoperatif sorgulanır.',
    },
    {
      number: 4,
      title: 'Aktif AIN’de Elektif Cerrahiyi Ertele; Acilde ABH Organ-Bağımsız Ajanlarını Kullan',
      content:
        'Aktif AIN ve yükselen kreatinin zemininde elektif cerrahi ertelenir. Acil cerrahide NSAİİ ve HES kesinlikle yasaklanır; OAB ≥ 65–70 mmHg dengeli kristaloid ve Noradrenalinle korunur, Remifentanil/Fentanil (Morfin/Meperidin ✕) + Sisatrakuryum/Atrakuryum (lityum CIN’de NMB uzayabileceğinden kantitatif TOF ≥ 0,95!) seçilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'İntravasküler Volüm & OAB (Tuz Kaybı / Poliüri)',
      direction: 'stable',
      target: 'OAB ≥ 65–70 mmHg · Dinamik Övolemi (Poliüriye Kanma!)',
      rationale:
        'Tübüler tuz ve su kaybı nedeniyle bol idrar çıkışı gizli hipovolemiyi maskeleyip indüksiyonda derin şok ve ek ATN yaratabilir.',
    },
    {
      parameter: 'Tip 4 RTA (K⁺ & pH) ve Nefrojenik DI (Na⁺)',
      direction: 'stable',
      target: 'K⁺ ≤ 5,0–5,5 · pH ≥ 7,30 (Dengeli Kristaloid) · Na⁺ 135–145',
      rationale:
        'Tip 4 RTA hiperkalemik NAGMA, lityum CIN ise NPO açlığında hızla hipernatremi oluşturur.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'AIN Tetikleyicisi İlaç Sınıfı (Özellikle Sefazolin / β-Laktam, NSAİİ, PPI, Rifampisin, TMP-SMX)',
        detail:
          'Alerjik AIN öyküsünde sorumlu ilaç sınıfına yeniden maruziyet günler içinde ağır nüks ABH ve kalıcı interstisyel fibrozis tetikler.',
        alternative: 'Alerji kaydına göre güvenli alternatif antibiyotik, Parasetamol/rejyonal analjezi ve H₂ bloker.',
      },
      {
        agent: 'NSAİİ’ler, HES Kolloidleri, Morfin, Meperidin ve Tip 4 RTA Hiperkalemisinde Süksinilkolin',
        detail:
          'NSAİİ hem doğrudan AIN/analjezik nefropatisi yapar hem GFR’yi çökertir; K⁺ > 5,5’te Süksinilkolin arrest riski taşır.',
        alternative: 'Parasetamol, Remifentanil/Fentanil ve Sisatrakuryum/Roküronyum.',
      },
    ],
    caution: [
      {
        agent: 'Lityum Kullanan CIN Hastasında Nöromusküler Blokerler & Uzun NPO Açlığı',
        detail:
          'Lityum NMB süresini uzatır ve nefrojenik DI nedeniyle NPO açlığında saatler içinde hipernatremi + lityum toksisitesi yaratır.',
        alternative: 'Kantitatif TOF ≥ 0,95, serbest su/dengeli sıvı dengesi ve NSAİİ yasağı.',
      },
      {
        agent: 'Büyük Hacimli %0,9 NaCl (Tip 4 RTA Hiperkloremik NAGMA Zemininde)',
        detail:
          'Mevcut hiperkloremik metabolik asidozu ve hiperkalemiyi ağırlaştırır.',
        alternative: 'Dengeli tamponlu kristaloidler (İsolyte-S / Plasma-Lyte).',
      },
    ],
    preferred: [
      {
        agent: 'Remifentanil / Fentanil + Sisatrakuryum / Atrakuryum + Parasetamol',
        detail:
          'Böbrek fonksiyonundan bağımsız temizlenir ve interstisyel alerjik nefrotoksisite riski taşımaz.',
      },
      {
        agent: 'Hidrokortizon (Steroid Tedavili AIN / ICI Nefritinde HPA Stres Dozu) & Dengeli Kristaloidler',
        detail:
          'Adrenal krizi önler ve Tip 4 RTA’da hiperkloremik asidozu artırmadan tuz/volüm açığını kapatır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kortikosteroidler (Aktif AIN / ICI Nefriti Tedavisi)',
        action: 'stress_dose',
        actionLabel: 'Devam Et + Orta-Majör Cerrahide HPA Stres Dozu',
        timing: 'Sabah dozu alınır + orta/majör cerrahide IV Hidrokortizon 50–100 mg',
        rationale:
          'Yüksek doz steroid HPA baskılanması yaratır.',
      },
      {
        drugClass: 'Fludrokortizon / Oral Bikarbonat (Tip 4 RTA Tedavisi) & Lityum (CIN)',
        action: 'individualize',
        actionLabel: 'Tip 4 RTA İlaçlarını Sürdür · Lityumu Yakın Hidrasyonla Yönet',
        timing: 'Tip 4 RTA’da K⁺ ve HCO₃⁻ dengesi korunur; akut lityum toksisitesinde kesilir',
        rationale:
          'Tip 4 RTA’nın kontrolü perioperatif hiperkalemi ve asidozu önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif AIN (Yükselen Kreatinin / Evre 1–3 ABH), Kontrolsüz Tip 4 RTA (K⁺ > 5,5 · pH < 7,30) veya Araştırılmamış ICI Miyokardit/Endokrinopatisi',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele',
      detail:
        'Sorumlu ilaç kesilip steroid/destekle böbrek fonksiyonu ve elektrolitler stabilize olmadan (ve ICI toksisiteleri dışlanmadan) elektif vakaya alınmaz.',
    },
    {
      condition: 'İyileşmiş AIN Öyküsü veya Stabil CIN (eGFR, K⁺, Na⁺ ve Volüm Stabil · Sorumlu İlaç Dışlanmış)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Sorumlu Sınıf & NSAİİ ✕ · Dengeli Sıvı)',
      detail:
        'Güvenli antibiyotik/analjezi seçimi ve tübüler volüm/elektrolit korumasıyla ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Detaylı İlaç Alerjisi & ICI / Lityum Öyküsü: Geçmişte AIN’ye yol açan tüm antibiyotik, NSAİİ, PPI ve diğer ilaçları belirle; kanser hastasında ICI (anti-PD-1/CTLA-4) kullanımını, göğüs ağrısı/dispne (miyokardit/pnömonit!) ve poliüri/ortostazı (tuz kaybı/nefrojenik DI!) sorgula.',
      ],
      diagnosticsAndLabs: [
        'Renal, Tip 4 RTA & ICI Paneli: Kreatinin/eGFR trendi, K⁺, Na⁺, Cl⁻, HCO₃⁻ (hiperkloremik NAGMA!), kan gazı pH, tam kan sayımı (eozinofili), idrar tahlili ve 12-derivasyon EKG (ICI hastasında ayrıca TSH, sabah kortizolü ve troponin!).',
      ],
      optimizationAndConsults: [
        'Profilaksi & Sıvı Planı: Cerrahi ekiple sorumlu antibiyotik sınıfını içermeyen güvenli profilaksi belirlenir; tuz/su kaybı olan CIN hastasında ameliyat öncesi NPO açığı dengeli kristaloidle kapatılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Güvenli İlaç Profiliyle Genel veya Rejyonal Anestezi: Böbrek ve koagülasyon uygunsa rejyonal blok NSAİİ ihtiyacını ortadan kaldırır; genel anestezide Remifentanil/Fentanil + Sisatrakuryum/Atrakuryum seçilir.',
      ],
      monitoringAndAccess: [
        'OAB, Saatlik İdrar & Seri AKG: Orta-ağır AIN/CIN’de OAB ≥ 65–70 mmHg, Foley sonda (poliüri/tuz kaybı izlemi!), seri direkt ISE K⁺/Na⁺/pH ve lityum/ileri KBH’de kantitatif TOF ≥ 0,95 izlenir.',
      ],
      airwayManagement: [
        'Tip 4 RTA Hiperkalemisi Koruması: K⁺ > 5,5 veya EKG değişikliği varsa Süksinilkolin kesinlikle kullanılmaz → Roküronyum 1,2 mg/kg!',
      ],
      inductionAndMaintenance: [
        'HPA Stres Steroidi & Gizli Hipovolemi: Steroid alan AIN/ICI hastasına IV Hidrokortizon 50–100 mg verilir; tuz kaybeden CIN hastasında indüksiyon yavaş titre edilir.',
      ],
      ventilationFluidPosition: [
        'Dengeli Kristaloid & Normokapni: Tip 4 RTA’da hiperkloremik asidozu ve hiperkalemiyi artırmamak için dengeli kristaloid seçilir ve hipoventilasyondan kaçınılır.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95 & Normokapni: Lityum/KBH zemininde tam nöromusküler derlenme ve stabil elektrolitlerle ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İdrar, Elektrolit & Kreatinin İzlemi: Aktif AIN veya tuz kaybeden/nefrojenik DI’lı CIN hastasında ilk 24–48 saat saatlik idrar, Na⁺, K⁺, HCO₃⁻ ve kreatinin yakından izlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ & Sorumlu PPI Yasağı: Order’da NSAİİ’ler kesinlikle engellenir; PPI ilişkili AIN öyküsünde mide koruması için H₂ reseptör blokeri (Famotidin — eGFR’ye göre doz ayarlı!) kullanılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Steroid Azaltımı & Nefroloji Takibi: Aktif AIN/ICI steroid rejimi ani kesilmeden nefroloji/onkolojiyle sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ain-cin-perioperative-pearls',
      title: 'İnterstisyel Nefritte (AIN / CIN) 3 Özgün Ameliyathane İncisi',
      badge: 'İlaç & Tübül',
      tone: 'amber',
      items: [
        '1. Profilaksi & Analjezi Tuzağı: Sefazolin/β-laktam, NSAİİ veya PPI ilişkili AIN öyküsünde bu sınıfların rutin ameliyathane order’larından dışlanması zorunludur (klasik ateş/döküntü/eozinofili triadı < %10–30’da görülür!).',
        '2. Tübüler İmza: Glomerüler hastalıklardan farklı olarak ağır ödem yokken bile Tip 4 RTA (hiperkalemi + NAGMA), tuz kaybı (poliüriye rağmen gizli hipovolemi!) ve lityum CIN’de nefrojenik DI (hipernatremi!) baskındır.',
        '3. ICI Nefriti: Anti-PD-1/PD-L1/CTLA-4 alan onkoloji hastasında AIN tedavisindeki steroid için HPA stres dozu ve eşlik eden sessiz ICI miyokardit/hipofizit taraması unutulmaz.',
      ],
    },
  ],
  quickChecklist: [
    'Geçmişte AIN’ye yol açan ilaç sınıfı (β-laktam/Sefazolin, NSAİİ, PPI, TMP-SMX) doğrulandı ve cerrahi profilaksi/analjezi order’ından dışlandı',
    'Aktif AIN (yükselen SCr) veya kontrolsüz Tip 4 RTA (K⁺ > 5,5, pH < 7,30) varsa elektif cerrahi ertelendi',
    'ICI (immünoterapi) veya steroid tedavisi varsa HPA stres doz IV Hidrokortizon (50–100 mg) ve ICI miyokardit/endokrinopati taraması yapıldı',
    'CIN’de tübüler tuz kaybı (poliüriye rağmen hipovolemi!) ve lityum nefrojenik DI (Na⁺!) değerlendirildi',
    'NSAİİ ve HES dışlandı; Tip 4 RTA’da dengeli kristaloid, organ-bağımsız ajanlar (Remifentanil/Sisatrakuryum) ve kantitatif TOF ≥ 0,95 sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Akut Böbrek Hasarı — ABH (KDIGO Evrelemesi · Organ-Bağımsız İlaçlar & CRRT)',
      href: '#arac=comorbidities&sub=acute-kidney-injury',
      badge: 'Renal',
    },
    {
      label: 'Kronik Böbrek Hastalığı (KBH) & SDBY / Diyaliz (İleri CIN & İlaç Güvenliği)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'Hiperkalemi (Tip 4 RTA Hiperkalemisi & Süksinilkolin Yasağı)',
      href: '#arac=comorbidities&sub=hyperkalemia',
      badge: 'Renal',
    },
    {
      label: 'Metabolik Asidoz (Tip 4 RTA Hiperkloremik NAGMA & Dengeli Kristaloidler)',
      href: '#arac=comorbidities&sub=metabolic-acidosis',
      badge: 'Renal',
    },
    {
      label: 'Hipernatremi (Lityum İlişkili CIN Nefrojenik Diabetes İnsipidus & Su Açığı)',
      href: '#arac=comorbidities&sub=hypernatremia',
      badge: 'Renal',
    },
    {
      label: 'Adrenal Kriz Protokolü (Steroid Tedavili AIN & ICI Hipofiziti HPA Stres Dozu)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil',
    },
    {
      label: 'Sefazolin Protokolü (β-Laktam AIN Öyküsünde Yeniden Maruziyet Uyarısı!)',
      href: '#tedavi=cefazolin',
      badge: 'İlaç',
    },
    {
      label: 'İbuprofen / NSAİİ Protokolü (AIN & Analjezik Nefropatisinde Kesin Yasak)',
      href: '#tedavi=ibuprofen',
      badge: 'İlaç',
    },
    {
      label: 'Hidrokortizon Protokolü (AIN / ICI Steroidinde HPA Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Yatak Başı AKG & Elektrolit Analizi (Tip 4 RTA NAGMA · K⁺ · Na⁺ Takibi)',
      href: '#arac=abg',
      badge: 'AKG',
    },
  ],
  references: [
    {
      citation:
        'Praga M, González E. Acute interstitial nephritis. Kidney Int. 2010;77(11):956–961 & Perazella MA. Clinical Approach to Diagnosing Acute and Chronic Tubulointerstitial Disease. Adv Chronic Kidney Dis. 2017;24(2):57–63.',
      type: 'textbook',
      note: 'İlaç ilişkili AIN etiyolojisi (β-laktam, NSAİİ, PPI), klasik triadın nadirliği (< %10–30), erken steroid tedavisi ve CIN tübüler tuz kaybı / Tip 4 RTA fizyolojisi.',
    },
    {
      citation:
        'Schneider BJ, Naidoo J, Santomasso BD, et al. Management of Immune-Related Adverse Events in Patients Treated With Immune Checkpoint Inhibitor Therapy (ASCO Guideline Update). J Clin Oncol. 2021;39(36):4073–4126.',
      type: 'guideline',
      note: 'ICI ilişkili akut interstisyel nefrit yönetimi, yüksek doz steroid rejimi ve eşlik eden immün endokrinopati/miyokardit taraması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Renal Disease (Interstitial Nephritis).',
      type: 'textbook',
      note: 'Perioperatif sorumlu ilaçtan kaçınma, analjezik/lityum nefropatisi (nefrojenik DI, NMB uzaması), Tip 4 RTA hiperkalemisi ve dengeli kristaloid yönetimi.',
    },
  ],
};
