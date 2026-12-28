import { ComorbidityDefinition } from '../../types/comorbidities';

export const coronaryArteryDisease: ComorbidityDefinition = {
  id: 'coronary-artery-disease',
  name: 'Koroner Arter Hastalığı (KAH · Stentli Hasta & Perioperatif İskemi)',
  englishName: 'Coronary Artery Disease (CAD), Coronary Stents & Perioperative Myocardial Ischemia',
  shortCode: 'KAH / DES',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'KAH',
    'Koroner Arter Hastalığı',
    'CAD',
    'İskemik Kalp Hastalığı',
    'Koroner Stent',
    'DES',
    'BMS',
    'DAPT',
    'MINS',
    'PMI',
    'Miyokard İskemisi',
    'Miyokard İnfarktüsü',
    'Anjina',
    'CABG',
    'Bypass',
    'CARP',
    'POISE-2',
    'MINT',
  ],
  tags: [
    { label: 'HR 55–75 · OAB ≥ 65', tone: 'sky' },
    { label: 'DES: 6 Ay (AKS 12 Ay)', tone: 'amber' },
    { label: 'Stentte Aspirin DEVAM', tone: 'rose' },
    { label: 'MINS Troponin 24–48 sa', tone: 'teal' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · AHA/ACC 2024 · ESC/ESAIC 2022 · CARP · POISE-2 · MINT',
  summary:
    'Koroner arter hastalığında perioperatif yönetimin temeli; miyokard oksijen sunumu (diyastolik koroner perfüzyon basıncı, diyastol süresi, hemoglobin) ile tüketimi (kalp hızı, duvar gerilimi, kontraktilite) arasındaki dengeyi korumak, koroner stent trombozunu önlemek (doğru cerrahi zamanlama ve antiplatelet yönetimi) ve çoğunlukla sessiz seyreden postoperatif miyokard hasarını (MINS) erken yakalamaktır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI',
    message:
      '1) Son ≤ 30 gün içinde koroner stent (BMS/DES) takılmış hastada antiplatelet kesmeyi gerektiren elektif cerrahi KESİN KONTRENDİKEDİR (fatal stent trombozu!). 2) Stentli hastalarda Aspirin’i mümkün olan tüm cerrahilerde DEVAM ET. 3) Stabil KAH’da yalnızca ameliyatı atlatmak için rutin profilaktik anjiyo/stent YAPILMAZ (CARP). 4) Kronik β-bloker ve statini ASLA kesme; cerrahi günü yeni yüksek doz β-bloker BAŞLAMA (POISE-1)!',
  },
  cockpitHighlights: [
    {
      label: 'Miyokard Dengesi (O₂)',
      value: 'HR 55–75 · OAB ≥ 65 · DKB Koru',
      detail: 'Taşikardi + hipotansiyon kombinasyonu Tip 2 MI / MINS’in en güçlü tetikleyicisidir',
      tone: 'sky',
    },
    {
      label: 'Stent & MI Erteleme',
      value: 'DES ≥ 6 Ay · AKS ≥ 12 Ay',
      detail: 'Zaman-duyarlı KKH DES: ≥ 3 ay (AHA 2024) / ≥ 1 ay (ESC 2022) · ≤ 30 gün DAPT kesme YASAK',
      tone: 'amber',
    },
    {
      label: 'Antiplatelet & Statin',
      value: 'Stentte Aspirin & Statin DEVAM',
      detail: 'P2Y₁₂ kesilecekse: Tikagrelor 3 gün · Klopidogrel 5 gün · Prasugrel 7 gün önce',
      tone: 'rose',
    },
    {
      label: 'Post-op Sessiz MI (MINS)',
      value: 'hs-cTn (Pre-op + 24 & 48 sa)',
      detail: 'Perioperatif MI’ların >%80’i ağrısız/sessiz seyreder (ESC 2022 Class I sürveyans)',
      tone: 'teal',
    },
  ],
  pathophysiologyPoints: [
    'Koroner Perfüzyon & MVO₂ Dengesi: Sol ventrikül miyokard perfüzyonu esas olarak DİYASTOLDE gerçekleşir (Koroner Perfüzyon Basıncı = Aort Diyastolik Basıncı − LVEDP). Kalp hızı arttığında diyastolik doluş süresi dramatik biçimde kısalırken aynı anda miyokard O₂ tüketimi (MVO₂) yükselir; bu nedenle KAH’da taşikardi, hipotansiyondan bile daha hızlı iskemi oluşturur.',
    'Tip 1 vs. Tip 2 Perioperatif Miyokard İnfarktüsü (PMI): Cerrahi stres hiperkoagülabilite ve inflamasyonla plak rüptürü/stent trombozuna (Tip 1 MI) yol açabileceği gibi, perioperatif MI ve MINS olgularının büyük bölümü sabit koroner darlık zemininde sunum–tüketim dengesizliğinden (Tip 2 MI: taşikardi, hipotansiyon, anemi, hipoksemi, titreme) kaynaklanır.',
    'Profilaktik Revaskülarizasyon Tuzağı: Stabil KAH’da (sol ana koroner >%50 darlık veya AKS hariç) cerrahi öncesi rutin koroner stent takmak perioperatif MI ve mortaliteyi azaltmaz (CARP RKÇ); aksine cerrahiyi geciktirir ve hastayı DAPT/stent trombozu riskine sokar.',
  ],
  severityClassification: {
    title: 'Koroner Stent & Revaskülarizasyon Sonrası Cerrahi Zamanlama (AHA/ACC 2024 · ESC 2022)',
    rows: [
      {
        stage: 'Balon Anjiyoplasti (Stentsiz / POBA)',
        criteria: 'Stent yerleştirilmemiş balon dilatasyon',
        anestheticImplication: 'Elektif cerrahi en az 14 gün ertelenir (AHA/ACC 2024).',
      },
      {
        stage: 'Çıplak Metal Stent (BMS) veya Yeni DES (≤ 30 Gün)',
        criteria: 'İlk 30 gün (endotelizasyon öncesi kritik tromboz penceresi)',
        anestheticImplication: 'DAPT kesmeyi gerektiren elektif cerrahi KESİN YASAK (Class III Harm). Acil/yaşam kurtarıcı cerrahide mümkünse DAPT devam edilir.',
      },
      {
        stage: 'Kronik Koroner Hastalık (KKH) İçin İlaç Salınımlı Stent (DES)',
        criteria: 'Stabil anjina / elektif PKG sonrası DES',
        anestheticImplication: 'Elektif cerrahi ≥ 6 ay ertelenir. Zaman-duyarlı (onkolojik vb.) cerrahide gecikme riski yüksekse AHA/ACC 2024 ≥ 3 ay (ESC 2022 düşük tromboz riskinde ≥ 1 ay) sonrası Aspirin devamıyla değerlendirilir.',
      },
      {
        stage: 'Akut Koroner Sendrom (STEMI / NSTEMI) Sonrası DES',
        criteria: 'AKS zemininde PKG + DAPT',
        anestheticImplication: 'Elektif cerrahi ≥ 12 ay ertelenir (AHA/ACC 2024 & ESC 2022). Zaman-duyarlı cerrahide multidisipliner kararla minimum ≥ 3 ay DAPT hedeflenir.',
      },
      {
        stage: 'Yüksek Stent Trombozu Riski (ESC 2022)',
        criteria: 'Sol ana koroner/bifürkasyon/uzun kompleks stent, önceki stent trombozu, EF < %40, kötü kontrollü DM, SDBY',
        anestheticImplication: 'DAPT kesilmesi çok yüksek risklidir; Kardiyoloji ile IV kısa etkili köprüleme (Kangrelor/Tirofiban) veya DAPT altında cerrahi tartışılmalıdır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '“Yavaş, Dolu, Sıcak ve Ağrısız”: Taşikardiyi ve Hipotansiyonu Birlikte Önle',
      content:
        'Kalp hızını 55–75 atım/dk bandında, OAB’yi ≥ 65 mmHg (ve DKB’yi korunmuş), sıcaklığı normotermik (> 36 °C — post-op titreme MVO₂’yi %200–400 artırır!) ve analjeziyi kusursuz tutmak perioperatif miyokard korumasının omurgasıdır.',
    },
    {
      number: 2,
      title: 'Stentli Hastada Aspirin’i Kesme; P2Y₁₂ Kesimini ve Köprülemeyi Multidisipliner Planla',
      content:
        'AHA/ACC 2024: Stent tipi ve süresinden bağımsız olarak koroner stentli tüm hastalarda kanama riski felaket boyutunda değilse (intrakraniyal, intraspinal, arka kamera göz cerrahisi hariç) düşük doz Aspirin perioperatif DEVAM ettirilir. P2Y₁₂ kesilmesi gerekiyorsa Tikagrelor 3 gün, Klopidogrel 5 gün, Prasugrel 7 gün önce kesilir ve hemostaz sağlanır sağlanmaz (24–72 sa) yeniden başlanır.',
    },
    {
      number: 3,
      title: 'Stabil KAH’da Gereksiz Stres Testi ve Profilaktik Stentten Kaçın',
      content:
        'İyi fonksiyonel kapasitesi (≥ 4 MET / 2 kat merdiven çıkabilen veya DASI > 34) olan stabil KAH hastasında ileri kardiyak stres testi cerrahi yönetimi değiştirmez. Profilaktik revaskülarizasyon yalnızca cerrahiden bağımsız klasik endikasyonlarda (AKS, sol ana koroner >%50 darlık, refrakter anjina) yapılır (CARP, AHA/ACC 2024).',
    },
    {
      number: 4,
      title: 'Kronik Beta-Bloker ve Statini Asla Kesme; Cerrahi Günü Yeni Beta-Bloker Başlama',
      content:
        'Kronik β-bloker ve statinlerin perioperatif devamı Class I öneridir; statinin ani kesilmesi plak instabilitesine ve rebound kardiyovasküler olaylara yol açabilir. Yeni β-bloker başlanması gerekiyorsa en az > 7 gün önceden düşük dozla titre edilmelidir — cerrahi günü başlama kesin kontrendikedir (POISE-1).',
    },
    {
      number: 5,
      title: 'Hemoglobin Eşiğini Akıllı Yönet: Stabil KAH’da 8 g/dL, Akut İskemide Bireyselleştir (MINT)',
      content:
        'Stabil KAH’da genel olarak Hb ≥ 8 g/dL korunur (AABB 2023). Aktif miyokard iskemisi veya akut MI gelişen anemik hastada MINT çalışması (NEJM 2023) kısıtlayıcı stratejinin (7–8 g/dL) olası zararını dışlayamadığı için 8–10 g/dL aralığında klinik/iskemi odaklı daha liberal yaklaşım değerlendirilir.',
    },
    {
      number: 6,
      title: 'Postoperatif Sessiz Miyokard Hasarını (MINS) Troponin ile Aktif Olarak Ara',
      content:
        'Analjezikler ve anestezi etkisi nedeniyle perioperatif MI’ların >%80’inde tipik göğüs ağrısı yoktur. ESC 2022 (Class I) ve AHA/ACC 2024 yüksek riskli KAH hastalarında orta-yüksek riskli non-kardiyak cerrahi öncesi bazal ve post-op 24. + 48. saat hs-cTn ölçümünü önerir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'down',
      target: '55 – 75 atım/dk · Sinüs ritmi korunmalı',
      rationale:
        'Taşikardi hem diyastolik koroner doluş süresini kısaltır hem de MVO₂’yi hızla artırır; perioperatif iskeminin en sık tetikleyicisidir.',
    },
    {
      parameter: 'Ortalama & Diyastolik Arter Basıncı',
      direction: 'up',
      target: 'OAB ≥ 65 mmHg (Bazal ±%10–20) · DKB korunmalı',
      rationale:
        'Sol ventrikül koroner akımı diyastolde oluşur (CPP = Aort DKB − LVEDP). Hipotansiyon darlık distalinde kritik perfüzyon kaybına yol açar.',
    },
    {
      parameter: 'Ön Yük (LVEDP)',
      direction: 'stable',
      target: 'Övolemi (aşırı sıvı yükünden kaçın)',
      rationale:
        'Artmış LVEDP hem sol ventrikül duvar gerilimini (MVO₂) yükseltir hem de subendokardiyal koroner perfüzyon basıncını düşürür.',
    },
    {
      parameter: 'Ard Yük (SVR) & Kontraktilite',
      direction: 'avoid_swing',
      target: 'Ani hipertansif sıçrama ve aşırı inotropik uyarıdan kaçın',
      rationale:
        'Laringoskopi/ağrı ile artan SVR ve katekolamin deşarjı duvar stresini ve MVO₂’yi artırarak Tip 2 MI veya plak rüptürünü tetikleyebilir.',
    },
    {
      parameter: 'Oksijen Sunumu (Hb, SpO₂, Sıcaklık)',
      direction: 'up',
      target: 'Hb ≥ 8 g/dL (aktif iskemide 8–10) · SpO₂ ≥ %94 · T ≥ 36,0 °C',
      rationale:
        'Anemi, hipoksemi ve post-op hipotermik titreme koroner O₂ sunum/tüketim oranını hızla bozar.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Aspirin (Düşük Doz 75–100 mg)',
        action: 'continue',
        actionLabel: 'STENTTE DEVAM · STENTSİZDE BİREYSELLEŞTİR',
        timing: 'Koroner stentli tüm hastalarda kesmeden devam (yüksek kapalı-alan kanama riskli cerrahi hariç)',
        rationale:
          'AHA/ACC 2024: Stentli hastalarda Aspirin kesilmesi stent trombozunu dramatik artırır. Stentsiz sekonder korunmada iskemik vs kanama riski tartılır; primer korunmada POISE-2 (majör kanama %4,6 vs %3,8) nedeniyle genellikle 4–5 gün önce kesilir.',
      },
      {
        drugClass: 'P2Y₁₂ İnhibitörleri (Klopidogrel, Tikagrelor, Prasugrel)',
        action: 'individualize',
        actionLabel: 'KRİTİK PENCEREDE DEVAM / KESME SÜRELERİNE UY',
        timing: 'Kesilecekse: Tikagrelor 3 gün (bazı protokollerde 3–5 gün) · Klopidogrel 5 gün · Prasugrel 7 gün önce',
        rationale:
          'BMS ≤ 30 gün veya DES ≤ 3 ay içinde mümkünse kesilmez. Nöraksiyel blok planlanıyorsa ASRA 2025 / ESAIC 2022 kesme sürelerine kesinlikle uyulmalıdır.',
      },
      {
        drugClass: 'Beta-Blokerler (Metoprolol, Bisoprolol, Karvedilol vb.)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM (Class I)',
        timing: 'Sabah az su ile al · Cerrahi günü YENİ başlama YASAK (POISE-1)',
        rationale:
          'Kronik β-blokerin ani kesilmesi rebound taşikardi ve perioperatif MI’ı tetikler; intra-op bradikardi/hipotansiyon eşlik ederse doz titre edilir ama kesilmez.',
      },
      {
        drugClass: 'Statinler (Atorvastatin, Rosuvastatin vb.)',
        action: 'continue',
        actionLabel: 'DEVAM ET (Class I)',
        timing: 'Ameliyat sabahı dahil kesintisiz devam · Endikasyonu olup almayanlarda pre-op başlanabilir',
        rationale:
          'Pleiotropik antiinflamatuvar ve koroner plak stabilize edici etki sağlar; kesilmesi rebound vasküler olay riskiyle ilişkilidir.',
      },
      {
        drugClass: 'Nitratlar (İzosorbid mononitrat / transdermal NTG)',
        action: 'continue',
        actionLabel: 'DEVAM ET',
        timing: 'Ameliyat sabahı al (hipotansiyon eğilimi gözetilerek)',
        rationale: 'Anjina kontrolünü korur; ancak indüksiyon hipotansiyonuna katkı yapabileceği unutulmamalıdır.',
      },
      {
        drugClass: 'ACEi / ARB (Eşlik eden HT / KKY varsa)',
        action: 'individualize',
        actionLabel: 'KKY’DE DEVAM · İZOLE HT’DE BİREYSELLEŞTİR',
        timing: 'STOP-or-NOT (JAMA 2024): Düşük EF/KKY’de devam tercih edilir; izole HT’de hipotansiyon riskine göre sabah ara verilebilir',
        rationale: 'İntraoperatif hipotansiyondan kaçınmak KAH hastasında kritik önem taşır.',
      },
    ],
    avoid: [
      {
        agent: 'Cerrahi günü yeni yüksek doz β-bloker başlanması',
        detail: 'POISE-1’de hipotansiyon, bradikardi, inme ve total mortaliteyi anlamlı artırmıştır (Class III Harm).',
        alternative: 'İntraoperatif taşikardi/iskemi gelişirse kısa etkili titre edilebilir IV Esmolol kullanın.',
      },
      {
        agent: 'Nitrogliserin + Son 24–48 Saatte PDE-5 İnhibitörü (Sildenafil, Vardenafil, Tadalafil) veya Sağ Ventrikül İnfarktüsü',
        detail: 'Ölümcül, dirençli refrakter hipotansiyon ve koroner perfüzyon çöküşüne yol açar.',
        alternative: 'RV infarktüsünde ön yükü (kristalloid) koru; PDE-5 öyküsünde nitrat verme.',
      },
      {
        agent: 'Ketamin, Pankuronyum, Hızlı Artırılan Desfluran ve Kontrolsüz Sempatomimetikler',
        detail: 'Taşikardi ve miyokard O₂ tüketimini (MVO₂) hızla artırarak akut iskemi/Tip 2 MI tetikler.',
        alternative: 'Propofol/Etomidat + Fentanil/Remifentanil + Sevofluran + Roküronyum/Sisatrakuryum.',
      },
      {
        agent: 'Selektif COX-2 İnhibitörleri ve Yüksek Riskli KAH’da / CABG Sonrası NSAİİ’ler',
        detail: 'Protrombotik etki, sıvı retansiyonu, HT ve akut miyokard infarktüsü riskinde artış; ayrıca İbuprofen Aspirin’in antiplatelet etkisini yarışmalı olarak engelleyebilir.',
        alternative: 'Parasetamol, rejyonal analjezi/sinir blokları ve titre opioidler.',
      },
    ],
    caution: [
      {
        agent: 'Nöraksiyel Anestezi (Spinal / Yüksek Epidural) — İki Yönlü Dikkat',
        detail:
          '(1) P2Y₁₂ / antikoagülan kullanımı varsa spinal/epidural hematom riski (ASRA 2025 süreleri şart!), (2) Yüksek sempatik blokaja bağlı ani DKB/OAB düşüşü koroner perfüzyonu bozabilir.',
        alternative: 'Antitrombotik güvenlik uygunsa düşük doz/titre epidural ve proaktif Fenilefrin/Noradrenalin ile OAB korunarak yapılabilir.',
      },
      {
        agent: 'Neostigmin + Atropin/Glikopirolat ile NMB Reversali',
        detail: 'Antikolinerjik bileşen ani taşikardi tetikleyebilir; iskemik hastada Sugammadeks hemodinamik olarak çok daha stabildir.',
      },
    ],
    preferred: [
      {
        agent: 'Hemodinamik Stabil İndüksiyon: Etomidat (düşük EF/ağır KAH) veya Yavaş Titre Propofol + Yüksek Doz Opioid (Fentanil / Remifentanil)',
        detail: 'Hem indüksiyon hipotansiyonunu hem de laringoskopi taşikardisini aynı anda önler.',
      },
      {
        agent: 'Vazopressör Seçimi: Fenilefrin (taşikardik hipotansiyonda refleks bradikardi avantajıyla) veya Düşük Doz Noradrenalin',
        detail: 'Diyastolik arter basıncını ve koroner perfüzyonu kalp hızını artırmadan hızla geri kazandırır.',
      },
      {
        agent: 'Akut İntra-op İskemi Ajanları: Esmolol (hız/MVO₂ kontrolü) & Nitrogliserin (koroner vazodilatasyon + preload/LVEDP azaltma — KB izin veriyorsa!)',
        detail: 'İskemi mekanizmasına göre (taşikardi baskınsa Esmolol; hipertansiyon/LVEDP artışı baskınsa NTG) titre edilir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Koroner Sendrom (STEMI / NSTEMI / Unstabil Anjina) — Yakın Dönem (< 60 Gün)',
      decision: 'defer',
      decisionLabel: 'KESİN ERTELE (≥ 60 GÜN / AKS DES ≥ 12 AY)',
      detail:
        'Akut MI sonrası ilk 30–60 günde perioperatif re-infarktüs ve mortalite çok yüksektir; AHA/ACC 2024 elektif cerrahiyi MI sonrası en az 60 gün (AKS nedeniyle DES takıldıysa ideal olarak 12 ay) ertelemeyi önerir.',
    },
    {
      condition: 'Son ≤ 30 Gün İçinde Stent (BMS veya DES) + Antiplatelet Kesme Gereksinimi',
      decision: 'defer',
      decisionLabel: 'KESİN KONTRENDİKE (ERTELE)',
      detail: 'AHA/ACC 2024 Class III (Harm): İlk 30 günde DAPT kesilmesi yüksek fatal stent trombozu riski taşır.',
    },
    {
      condition: 'Kronik Koroner Hastalık İçin DES (< 6 Ay — Elektif Cerrahi)',
      decision: 'defer',
      decisionLabel: '6 AY ERTELE (ZAMAN-DUYARLI ≥ 3 AY)',
      detail:
        'AHA/ACC 2024 & ESC 2022: Elektif cerrahi 6 ay ertelenir. Onkolojik/zaman-duyarlı cerrahide gecikme riski ağır basıyorsa AHA/ACC ≥ 3 ay (ESC seçilmiş vakada ≥ 1 ay) sonrası Aspirin devamıyla değerlendirilebilir.',
    },
    {
      condition: 'Stabil KAH + İyi Fonksiyonel Kapasite (≥ 4 MET / 2 Kat Merdiven) + Stent Penceresi Tamamlanmış',
      decision: 'proceed',
      decisionLabel: 'ERTELEME · İLERLE',
      detail: 'Ek stres testi veya profilaktik revaskülarizasyon gerekmez; medikal tedavi devamıyla cerrahiye alınır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Anjina şiddeti ve stabilitesi (CCS sınıfı, son haftalarda kötüleşme/istirahat ağrısı = Unstabil Anjina!), geçirilmiş MI tarihi, PKG/stent tipi-tarihi-lokalizasyonu (epikriz/anjiyo raporu mutlaka görülmeli!) ve CABG öyküsü sorgulanmalıdır.',
        'Fonksiyonel Kapasite Değerlendirmesi: DASI anketi (> 34 puan düşük risk) veya 2 kat merdiven çıkabilme (≥ 4 MET). Risk skorlaması (RCRI / NSQIP MICA-Gupta) hesaplanmalıdır.',
        'Risk Modifiye Ediciler (AHA/ACC 2024): Eşlik eden KKY, ciddi kapak hastalığı, pulmoner HT, kırılganlık ve CIED (PM/ICD) varlığı kontrol edilmelidir.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu Bazal EKG: İntraoperatif ST/T değişikliklerini kıyaslamak için zorunlu referanstır.',
        'Kardiyak Biyobelirteçler (ESC 2022 & AHA/ACC 2024): Yüksek riskli KAH hastasında orta-yüksek riskli cerrahi öncesi bazal hs-cTn ve/veya BNP/NT-proBNP ölçümü risk sınıflamasına ve post-op MINS karşılaştırmasına yol gösterir.',
        'Hemogram (pre-op aneminin düzeltilmesi!), Kreatinin/eGFR, Elektrolitler (K⁺ ve Mg²⁺ — hipokalemi/hipomagnezemi aritmi eşiğini düşürür).',
        'EKO / İleri İskemi Testi: Yalnızca sonucu perioperatif yönetimi değiştirecekse (yeni/açıklanamayan dispne, KKY şüphesi, kötü fonksiyonel kapasite + yüksek riskli cerrahi + yüksek biyobelirteç) istenir.',
      ],
      optimizationAndConsults: [
        'Stentli hastalarda antiplatelet kesimi veya yüksek tromboz riskinde IV köprüleme kararı mutlaka Kardiyoloji + Cerrahi + Anestezi ortak konseyinde (yazılı planla) alınmalıdır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hem genel anestezi hem rejyonal anestezi (antitrombotik güvenlik uygunsa) benzer kardiyak sonlanım sağlar; belirleyici olan teknik değil, kalp hızı ve OAB istikrarıdır.',
        'İnhalasyon anesteziklerinin (Sevofluran/İzofluran) miyokardiyal ön-koşullama (preconditioning) etkileri tanımlanmıştır; ancak yüksek kaliteli kanıtlarda TIVA’ya karşı kesin mortalite üstünlüğü kanıtlanmamıştır — her iki yöntem de hemodinami korunduğunda güvenlidir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (DII + V5 — miyokard iskemisinin ~%80–90’ını yakalar; V4+V5+DII ile >%95 duyarlılık) ve otomatik ST-segment trend analizi ZORUNLUDUR.',
        'İnvaziv Arteriyel Kateterizasyon: Majör cerrahide, düşük EF/ciddi çok damar hastalığında veya yakın dönem stent/labil hemodinami beklentisinde indüksiyon öncesi arteriyel hat önerilir.',
        'Sıcaklık monitörizasyonu ve aktif ısıtma (normotermi > 36 °C) şarttır; refrakter iskemi/şokta TEE yeni bölgesel duvar hareket bozukluğunu (RWMA) EKG’den daha erken saptar.',
      ],
      inductionAndMaintenance: [
        'Laringoskopi sempatik yanıtını Fentanil/Remifentanil ± IV Lidokain/Esmolol ile baskıla; indüksiyon hipotansiyonuna karşı Fenilefrin/Noradrenalin hazır beklesin.',
        'Klinik hedef: HR 55–75/dk, OAB ≥ 65 mmHg (DKB korunmuş), Hb ≥ 8 g/dL, normokapni ve normotermi.',
      ],
      emergenceAndExtubation: [
        'Ekstübasyon sırasındaki taşikardi, hipertansiyon, ağrı ve titreme postoperatif iskeminin en sık başlangıç noktasıdır; yumuşak ekstübasyon, etkin multimodal analjezi ve aktif ısıtma sağlanmalıdır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'ESC 2022 (Class I) & AHA/ACC 2024: Bilinen KAH hastasında orta-yüksek riskli non-kardiyak cerrahide post-op 24. ve 48. saatlerde seri hs-cTn ölçümü ile sessiz MINS sürveyansı yapılmalıdır.',
        'Postoperatif hipotansiyon (OAB < 60 / SKB < 90), taşikardi, hipoksemi, anemi ve şiddetli ağrı gecikmeksizin düzeltilmelidir.',
      ],
      analgesiaStrategy: [
        'Etkin ağrı kontrolü sempatik taşikardiyi önler (parasetamol, uygun hastalarda rejyonal blok/kateter, titre opioid); yüksek riskli KAH’da NSAİİ/COX-2 inhibitörlerinden kaçının.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geçici olarak kesilen P2Y₁₂ inhibitörleri (Klopidogrel/Tikagrelor/Prasugrel) cerrahi hemostaz sağlanır sağlanmaz (genellikle 24–72 saat içinde, yüksek tromboz riskinde yükleme dozu değerlendirilerek) yeniden başlanmalıdır.',
        'Postoperatif MINS saptanırsa (yeni hs-cTn yükselmesi + iskemik köken) Kardiyoloji konsültasyonu ile sekonder korunma (Aspirin, yüksek yoğunluklu Statin, gerekirse Dabigatran — MANAGE çalışması ve iskemi değerlendirmesi) başlatılmalıdır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'cad-landmark-trials',
      title: 'Dönüm Noktası Klinik Çalışmalar — Kanıt Özeti',
      badge: 'RKÇ Kanıtları',
      tone: 'indigo',
      items: [
        'CARP (McFalls et al., NEJM 2004; n=510): Elektif majör vasküler cerrahi öncesi stabil KAH’da profilaktik koroner revaskülarizasyon (PKG/CABG), medikal tedaviye kıyasla 30 günlük MI’ı veya uzun dönem mortaliteyi azaltmadı; aksine cerrahiyi geciktirdi (54 vs 18 gün).',
        'POISE-2 (Devereaux et al., NEJM 2014; n=10.010): Yakın dönem stent dışındaki non-kardiyak cerrahi hastalarında perioperatif Aspirin, 30 günlük ölüm/MI’ı azaltmadı (%7,0 vs %7,1; p=0,92) ancak majör kanamayı artırdı (%4,6 vs %3,8; p=0,04) → Stentli hastalarda Aspirin devam ederken, stentsiz primer korunmada rutin devam edilmemesinin temel kanıtı.',
        'MINT (Carson et al., NEJM 2023; n=3.504): Akut MI + anemi (Hb < 10 g/dL) hastalarında kısıtlayıcı (7–8 g/dL) vs liberal (10 g/dL) transfüzyon karşılaştırıldı; 30 günlük ölüm/re-MI %16,9 vs %14,5 (RR 1,15; p=0,07) — istatistiksel anlamlılık sınırında kalsa da kısıtlayıcı stratejinin olası zararı dışlanamadı.',
        'POISE-1 (Devereaux et al., Lancet 2008; n=8.351): Cerrahi günü yüksek doz yeni β-bloker başlanması MI’ı azaltırken inme ve tüm nedenlere bağlı mortaliteyi artırdı.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Miyokard İskemisi & Akut Koroner Sendrom (PMI / MINS)',
    subtitle: 'Yeni ST depresyonu/elevasyonu (≥ 1 mm), yeni T negatifliği, malign aritmi veya TEE’de yeni RWMA',
    triggers: [
      'Tip 2 MI (en sık): Taşikardi, derin hipotansiyon, akut kanama/anemi, hipoksemi, yüzeyel anestezi, titreme',
      'Tip 1 MI: Antiplatelet kesilmesi sonucu akut stent trombozu veya cerrahi stresle koroner plak rüptürü',
    ],
    recognition: [
      '5-Derivasyonlu EKG’de (özellikle V5 ve DII) ≥ 1 mm yeni ST depresyonu (subendokardiyal iskemi) veya ST elevasyonu (transmural iskemi / akut stent trombozu).',
      'Açıklanamayan hemodinamik çöküş, yeni ventriküler aritmi, akut pulmoner ödem veya TEE’de yeni bölgesel duvar hareket bozukluğu (RWMA).',
    ],
    immediateSteps: [
      '1. OKSİJENASYON & CERRAHİ İLETİŞİM: FiO₂’yi artır (SpO₂ ≥ %95), anestezi/analjezi derinliğini optimize et, cerrahı bilgilendir (mümkünse cerrahiyi hızla sonlandır veya geçici duraklat) ve 12-derivasyonlu EKG + hs-cTn + tam kan/AKG iste.',
      '2. TİP 2 NEDENLERİ DERHAL DÜZELT (MVO₂ ↓ · DO₂ ↑): Taşikardi (> 80–90) varsa ve KB/EF izin veriyorsa Esmolol (0,5 mg/kg bolus + infüzyon) ile HR’yi 60–70 bandına çek; hipotansiyon varsa Fenilefrin/Noradrenalin ile DKB/OAB ≥ 65–70 mmHg sağla; akut anemi varsa (özellikle Hb < 8–9 g/dL + aktif iskemi) eritrosit transfüzyonu yap.',
      '3. NİTROGLİSERİN (KB izin veriyorsa & RV İnfarktüsü / PDE-5 YOKSA!): Hipertansiyon, LVEDP artışı veya koroner vazospazm eşlik ediyorsa IV Nitrogliserin (5–10 mcg/dk başla, titre et) başlat.',
      '4. ST ELEVASİYONU / AKUT STENT TROMBOZU ŞÜPHESİ (Tip 1 MI): Derhal Girişimsel Kardiyoloji’yi çağır; cerrahla kanama riskini anlık tartarak Aspirin ± UFH ve acil koroner anjiyografi / primer PKG planla.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-mi',
    portalEmergencyLabel: 'Anestezi Acilleri: Tam 10 Aşamalı İntraoperatif MI / AKS Protokolünü Aç',
  },
  quickChecklist: [
    'Stent tipi, takılma tarihi ve endikasyonu (KKH vs AKS) anjiyo raporundan doğrulandı (≤ 30 gün DAPT kesme yasağı!).',
    'RCRI / Gupta MACE skoru ve fonksiyonel kapasite (≥ 4 MET / 2 kat merdiven) belgelendi.',
    'Kronik β-bloker, Statin ve (stentli hastada) Aspirin ameliyat sabahı verildi; P2Y₁₂ kesme/köprüleme planı yazılı.',
    '5-Derivasyonlu EKG (DII + V5 ST trend), normotermi ısıtıcısı, Fenilefrin/Noradrenalin, Esmolol ve Nitrogliserin hazır.',
    'Yüksek riskli KAH’da pre-op + post-op 24 & 48. saat hs-cTn (MINS sürveyansı) istemi planlandı.',
    'Post-op kesilen P2Y₁₂ inhibitörüne dönüş zamanı (24–72 sa) cerrahla netleştirildi.',
  ],
  contextualLinks: [
    { label: 'Düşük EF’li Kalp Yetmezliği — HFrEF (İskemik KY & GDMT)', href: '#arac=comorbidities&sub=heart-failure-hfref', badge: 'Kardiyovasküler' },
    { label: 'Dressler Sendromu & PCIS (Post-Mİ Geç Perikardit & NSAİİ Yasağı)', href: '#arac=comorbidities&sub=dressler-syndrome', badge: 'Post-Mİ' },
    { label: 'Periferik Arter Hastalığı — PAD (Maskelenmiş KAH %60–80 & COMPASS)', href: '#arac=comorbidities&sub=peripheral-artery-disease', badge: 'Vasküler' },
    { label: 'Subklavyen & Koroner-Subklavyen Çalma — CSSS (LİMA-CABG Anterior İskemi)', href: '#arac=comorbidities&sub=subclavian-steal-syndrome', badge: 'LİMA-CABG' },
    { label: 'İntraoperatif MI & AKS Krizi (10 Aşama)', href: '#arac=emergencies&sub=intraop-mi', badge: 'Acil' },
    { label: 'MACE Risk Hesaplayıcı (RCRI / Gupta)', href: '#arac=preop&sub=mace', badge: 'Skor' },
    { label: 'Antitrombotik & Rejyonal Matris (ASRA 2025)', href: '#arac=preop&sub=antithrombotic-matrix', badge: 'DAPT' },
    { label: 'Pre-op Erteleme Karar Matrisi', href: '#arac=preop&sub=cancellation-matrix', badge: 'Pre-op' },
    { label: 'Nitrogliserin Protokolü', href: '#tedavi=glyceryl-trinitrate', badge: 'İlaç' },
    { label: 'Esmolol Protokolü', href: '#tedavi=esmolol', badge: 'İlaç' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Thompson A, Fleischmann KE, Smilowitz NR, et al. 2024 AHA/ACC/ACS/ASNC/HRS/SCA/SCCT/SCMR/SVM Guideline for Perioperative Cardiovascular Management for Noncardiac Surgery. Circulation / JACC. 2024.',
      note: 'DES sonrası 6 ay (zaman-duyarlı ≥ 3 ay), AKS sonrası 12 ay, POBA ≥ 14 gün, ≤ 30 gün DAPT kesme yasağı, stentte Aspirin devamı ve biyobelirteç/MINS sürveyansı.',
    },
    {
      type: 'guideline',
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery (endorsed by ESAIC). Eur Heart J. 2022;43(39):3826–3924.',
      note: 'Pre-op + 24/48 sa hs-cTn sürveyansı (Class I), yüksek stent trombozu risk kriterleri ve antiplatelet yönetimi.',
    },
    {
      type: 'trial',
      citation:
        'McFalls EO, Ward HB, Moritz TE, et al. Coronary-artery revascularization before elective major vascular surgery (CARP Trial). N Engl J Med. 2004;351(27):2795–2804.',
      note: 'n=510 RKÇ: Stabil KAH’da profilaktik revaskülarizasyon mortalite/MI’ı azaltmaz.',
    },
    {
      type: 'trial',
      citation:
        'Devereaux PJ, Mrkobrada M, Sessler DI, et al.; POISE-2 Investigators. Aspirin in patients undergoing noncardiac surgery. N Engl J Med. 2014;370(16):1494–1503.',
      note: 'n=10.010 RKÇ: Yakın dönem stent dışındaki hastalarda Aspirin ölüm/MI’ı azaltmadı (%7,0 vs %7,1), majör kanamayı artırdı (%4,6 vs %3,8).',
    },
    {
      type: 'trial',
      citation:
        'Carson JL, Brooks MM, Hébert PC, et al.; MINT Investigators. Restrictive or Liberal Transfusion Strategy in Myocardial Infarction and Anemia. N Engl J Med. 2023;389(26):2446–2456.',
      note: 'n=3.504 RKÇ: Akut MI + anemide 7–8 vs 10 g/dL hedefinde 30 günlük ölüm/re-MI %16,9 vs %14,5 (RR 1,15; p=0,07).',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Ischemic Heart Disease.',
      note: 'Miyokard O₂ sunum/tüketim fizyolojisi, diyastolik koroner perfüzyon basıncı ve intraoperatif iskemi monitörizasyonu.',
    },
  ],
};
