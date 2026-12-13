import { ComorbidityDefinition } from '../../types/comorbidities';

export const longQtSyndrome: ComorbidityDefinition = {
  id: 'long-qt-syndrome',
  name: 'Uzun QT Sendromu (LQTS — Konjenital & Kazanılmış) & Torsades de Pointes',
  englishName:
    'Long QT Syndrome (Congenital ORPHA:768 & Acquired LQTS) & Torsades de Pointes — Propofol TIVA, CredibleMeds & IV MgSO₄',
  shortCode: 'Uzun QT / TdP',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  isOrphan: true,
  orphaCode: 'ORPHA:768',
  aliases: [
    'Uzun QT Sendromu',
    'Long QT Syndrome',
    'LQTS',
    'LQT1',
    'LQT2',
    'LQT3',
    'Romano-Ward',
    'Jervell ve Lange-Nielsen',
    'Torsades de Pointes',
    'TdP',
    'QTc',
    'ORPHA:768',
    'CredibleMeds',
    'Aritmi',
  ],
  tags: [
    { label: 'ORPHA:768 · OrphanAnesthesia Rehberi', tone: 'indigo' },
    { label: 'Propofol TIVA > Volatiller · Sugammadeks!', tone: 'emerald' },
    { label: 'TdP = IV MgSO₄ 2 g + K⁺ ≥ 4,5 (Amiodaron YASAK!)', tone: 'rose' },
    { label: 'Ketamin · Süksinilkolin · Droperidol · Adrenalin YASAK', tone: 'amber' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'OrphanAnesthesia (ORPHA:768) · ESC VA/SCD 2022 · CredibleMeds · Stoelting’s 8. Baskı',
  summary:
    'Uzun QT sendromu (LQTS; konjenital **ORPHA:768** veya ilaç/elektrolit kaynaklı kazanılmış), ventriküler repolarizasyonun uzaması (**QTc > 480 ms**; **> 500 ms** yüksek torsadojenik risk!) ile karakterize kardiyak iyon kanalopatisidir ve hayatı tehdit eden polimorfik VT’ye — **Torsades de Pointes (TdP)** ve VF’ye — zemin hazırlar. **OrphanAnesthesia (ORPHA:768)** rehberine göre perioperatif yönetimin 4 altın taşı: (1) **Propofol TIVA** (QTc uzatan volatil anesteziklere üstün!) + opioid + Roküronyum + **Sugammadeks** (QTc-nötr!), (2) **QT uzatan & sempatomimetik ajanlardan kesin kaçınma** (**Ketamin, Süksinilkolin, Pankuronyum, Droperidol, Haloperidol, Adrenalin** — mutlaka *CredibleMeds.org* kontrolü!), (3) **LQT1/LQT2’de kronik β-blokerin kesintisiz devamı + sessiz/stressiz ameliyathane** (akustik uyaran LQT2’de TdP tetikler!), (4) **TdP gelişirse Amiodaron DEĞİL → IV MgSO₄ (2 g / 30 mg/kg) + K⁺ ≥ 4,5 + Overdrive Pacing / 200 J Defibrilasyon!**',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA (ORPHANANESTHESIA ORPHA:768)',
    message:
      '1) TORSADES DE POINTES (UZUN QTc POLİMORFİK VT) TEDAVİSİNDE ASLA IV AMİODARON, PROKAİNAMİD VEYA SOTALOL VERME — QTc’Yİ DAHA DA UZATIP ÖLÜMCÜL VF FIRTINASI YAPAR → 1. İLAÇ IV MAGNEZYUM SÜLFAT (2 g / 30 mg/kg) + K⁺ ≥ 4,5 + OVERDRIVE PACİNG (NABIZSIZSA 200 J DEFİB)! 2) KETAMİN, SÜKSİNİLKOLİN, PANKURONYUM, DROPERİDOL, HALOPERİDOL, ADRENALİN VE METOKLOPRAMİD’DEN KESİNLİKLE KAÇIN (CREDIBLEMEDS)! 3) KRONİK β-BLOKERİ (NADOLOL / PROPRANOLOL) ASLA KESME, HİPOKALEMİ/HİPOMAGNEZEMİ VE LQT2’DE ANİ YÜKSEK GÜRÜLTÜYÜ ÖNLE!',
  },
  ecgStrips: [
    {
      patternId: 'long-qt-baseline',
      tabLabel: 'Bazal Uzun QTc (540 ms > ½ R–R)',
      title: 'Kalibreli EKG — Uzun QT Sendromu (Bazal Sinüs Ritmi · QTc = 540 ms)',
      leadLabel: 'Derivasyon II (DII)',
      heartRateLabel: 'KH: 60/dk (R–R = 1000 ms) · QTc = 540 ms',
      keyFinding: 'Belirgin Uzun QT = 540 ms (> ½ R–R · > 500 ms Yüksek TdP Riski!) · Geniş Gecikmiş T Dalgası',
      metrics: [
        { label: 'QT / QTc Aralığı', value: 'QT = 540 ms · QTc = 540 ms (> 500 ms = YÜKSEK RİSK!)', highlight: true },
        { label: 'Pratik Göz Kuralı', value: 'QT Aralığı R–R Mesafesinin YARISINDAN (> ½ R–R) Uzun!', highlight: true },
        { label: 'T Dalgası İpucu', value: 'Geniş/Gecikmiş T · T-Dalgası Alternansı = Yaklaşan TdP!' },
        { label: 'Tercih Anestezi', value: 'Propofol TIVA + Opioid + Roküronyum / Sugammadeks' },
      ],
      caption:
        '60/dk sinüs ritminde (R–R = 1000 ms) QTc = QT / √1,0 = 540 ms ölçülmektedir (normal üst sınır: erkek < 450 ms, kadın < 460 ms; > 480 ms tanısal, > 500 ms yüksek Torsades riski!). Pratisyen göz kuralı: T dalgası bitişi R–R aralığının orta noktasını geçiyorsa mutlaka QTc hesapla!',
    },
    {
      patternId: 'torsades-long-qt',
      tabLabel: 'Torsades de Pointes (R-on-T → İğcik!)',
      title: 'Kalibreli EKG — Torsades de Pointes (“Noktaların Dönüşü” · R-on-T Tetikli)',
      leadLabel: 'Derivasyon II (Acil Monitör)',
      heartRateLabel: 'KH: ~230/dk (İğcik Polimorfik VT)',
      keyFinding: 'Uzun T Üzerine R-on-T PVC → Eksen Etrafında Dönen İğcik (Spindle) Polimorfik VT · IV MgSO₄!',
      metrics: [
        { label: 'Başlatıcı', value: 'Uzun QT T-Dalgasına Düşen R-on-T PVC (Kısa-Uzun-Kısa!)', highlight: true },
        { label: '1. Basamak İlaç', value: 'IV MgSO₄ 2 g (30 mg/kg) → 2–4 mg/dk · K⁺ ≥ 4,5 mEq/L!', highlight: true },
        { label: 'İnstabil / Nabızsız', value: 'ANINDA 200 J ASENKRON DEFİBRİLASYON!' },
        { label: 'Yasak İlaç', value: 'IV AMİODARON / PROKAİNAMİD / SOTALOL VERME!' },
      ],
      caption:
        'Uzun QT’li sinüs vurusunun gecikmiş T dalgasına düşen tek bir erken PVC (R-on-T fenomeni), izoelektrik hat etrafında iğcik şeklinde dönen Torsades de Pointes’i başlatmıştır. Çoğu atak kendi kendine sonlansa da saniyeler içinde VF ve ani ölüme ilerleyebilir — ilk ilaç serum Mg²⁺ normal olsa dahi IV MgSO₄ 2 g’dır!',
    },
  ],
  cockpitHighlights: [
    {
      label: 'Anestezi Altın Standardı',
      value: 'PROPOFOL TIVA + SUGAMMADEKS + DEKSAMETAZON',
      detail: 'Volatiller (Sevofluran/Desfluran/İzofluran) QTc’yi uzatır → Propofol TIVA + Fentanil/Remifentanil + Roküronyum!',
      tone: 'emerald',
    },
    {
      label: 'Kesin Yasak Ajanlar',
      value: 'KETAMİN · SÜKSİNİLKOLİN · DROPERİDOL · ADRENALİN',
      detail: 'OrphanAnesthesia & CredibleMeds: Pankuronyum, Haloperidol, Amiodaron, Metoklopramid ve yüksek doz Ondansetrondan kaçın!',
      tone: 'rose',
    },
    {
      label: 'Torsades (TdP) 1. İlaç',
      value: 'IV MgSO₄ 2 g (30 mg/kg) + K⁺ ≥ 4,5 + PACİNG',
      detail: 'Serum Mg²⁺ normal olsa bile anında IV MgSO₄! Nabızsız/instabilse 200 J Defibrilasyon; Amiodaron YASAK!',
      tone: 'amber',
    },
    {
      label: 'LQT1 / LQT2 / LQT3 Farkı',
      value: 'LQT1: STRES · LQT2: GÜRÜLTÜ! · LQT3: BRADİKARDİ',
      detail: 'Kronik β-bloker (Nadolol/Propranolol) sabah devam; indüksiyon/uyanmada sessiz sakin ameliyathane sağla!',
      tone: 'indigo',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Elektrolitler (Torsades Kalkanı!)',
      direction: 'up',
      target: 'K⁺ ≥ 4,5 mEq/L · Mg²⁺ ≥ 2,2 mg/dL · İyonize Ca²⁺ Normal (Hipokalsemiden Kaçın!)',
      rationale:
        'Hipokalemi, hipomagnezemi ve hipokalsemi repolarizasyon rezervini tüketerek QTc’yi dramatik uzatır ve erken ard-depolarizasyon (EAD → R-on-T → TdP) tetikler.',
    },
    {
      parameter: 'Kalp Hızı & Sempatik Denge',
      direction: 'stable',
      target: 'Sakin stabil hız (60–85/dk) · Hem katekolamin piklerinden hem aşırı bradikardiden (< 50/dk) kaçın',
      rationale:
        'LQT1/LQT2’de ani katekolamin piki (ağrı, laringoskopi, gürültü!) TdP tetiklerken; kazanılmış LQTS ve LQT3’te bradikardi/duraklama (kısa-uzun-kısa) QTc’yi tehlikeli biçimde uzatır!',
    },
    {
      parameter: 'Vücut Isısı & Solunum (PaCO₂)',
      direction: 'stable',
      target: 'Normotermi (36,5–37,0 °C) · Normokapni (Hiperventilasyon alkalozu K⁺’yı düşürür!)',
      rationale:
        'Hipotermi QTc aralığını doğrudan uzatır ve bradikardi yapar; respiratuar alkaloz ise serum K⁺’yı hücre içine çekerek akut hipokalemi yaratır.',
    },
    {
      parameter: 'Vazopresör Tercihi',
      direction: 'avoid_swing',
      target: 'Yavaş sıvı + Düşük Doz Fenilefrin (Adrenalin / Efedrin / İzoproterenol Konjenital LQTS’te Kaçın!)',
      rationale:
        'Katekolaminler (Adrenalin, Efedrin) LQT1/LQT2’de doğrudan torsadojeniktir (İzoproterenol yalnızca kazanılmış duraklama-bağımlı TdP’de kullanılır, konjenital LQTS’te KULLANILMAZ!).',
    },
  ],
  pathophysiologyPoints: [
    'İyon Kanalopatisi & Erken Ard-Depolarizasyon (EAD): Konjenital LQTS (**ORPHA:768**, ~1:2000) başlıca potasyum kanallarında fonksiyon kaybı (**LQT1: KCNQ1 ~%45**, **LQT2: KCNH2 ~%40**) veya sodyum kanalında fonksiyon kazanımı (**LQT3: SCN5A ~%8**) nedeniyle aksiyon potansiyeli süresini (QT) uzatır. Uzamış plato fazında L-tipi Ca²⁺ kanalları yeniden aktive olarak **erken ard-depolarizasyon (EAD)** ve **R-on-T** oluşturur → **Torsades de Pointes**!',
    'Genotip-Spesifik Tetikleyiciler (OrphanAnesthesia ORPHA:768): (1) **LQT1:** Egzersiz (yüzme!) ve **sempatik stres** (laringoskopi, ağrı, anksiyete) — β-blokerler (Nadolol/Propranolol) en koruyucudur! (2) **LQT2:** Ani **akustik uyaranlar (alarm sesi, telefon, kapı çarpması!)**, emosyonel stres ve post-partum dönem — indüksiyon ve uyanmada **sessiz ameliyathane** şarttır! (3) **LQT3:** İstirahat/uyku ve **bradikardi/vagotonik** durumlar — kronik **Meksiletin** etkilidir!',
    'Kazanılmış (İlaç/Elektrolit) LQTS: Ameliyathane ve YBÜ’de çok daha sıktır — makrolid/florokinolon antibiyotikler, antipsikotikler (Haloperidol, Droperidol), antiemetikler (Ondansetron yüksek doz), Amiodaron/Sotalol, Metadon, **Sevofluran/Desfluran**, hipokalemi, hipomagnezemi, hipokalsemi ve bradikardinin birleşimiyle sessiz QTc > 500 ms’ye fırlayabilir!',
  ],
  severityClassification: {
    title: 'QTc Risk Katmanları & Genotip Bazlı Anestezi Stratejisi (OrphanAnesthesia · ESC 2022)',
    rows: [
      {
        stage: 'Sınırda / Hafif Kazanılmış QTc Uzaması (460–480 ms · Asemptomatik)',
        criteria: 'İlaç veya hafif K⁺/Mg²⁺ düşüklüğüne bağlı · Senkop / aile öyküsü yok',
        anestheticImplication:
          'Elektif cerrahi ertelenmez; ancak K⁺/Mg²⁺ düzeltilir, ek QT uzatan ajanlardan (Droperidol, yüksek doz Ondansetron, Haloperidol) kaçınılır ve mümkünse Propofol TIVA seçilir.',
      },
      {
        stage: 'Konjenital LQTS (ORPHA:768 · QTc > 480 ms) veya Yüksek Riskli QTc > 500 ms',
        criteria: 'Bilinen LQT1/2/3 (β-bloker ± Meksiletin ± ICD), Romano-Ward veya sağırlıklı Jervell–Lange-Nielsen sendromu',
        anestheticImplication:
          'OrphanAnesthesia protokolü zorunlu: **Propofol TIVA**, kronik β-bloker devamı, **indüksiyon öncesi defibrilatör pedleri**, IV MgSO₄ hazır, sessiz ortam, K⁺ ≥ 4,5 / Mg²⁺ ≥ 2,2, **günübirlik taburculuk YAPILMAZ** (post-op ≥ 24 sa monitörizasyon)!',
      },
      {
        stage: 'Aktif T-Dalgası Alternansı · R-on-T · Tekrarlayan Torsades de Pointes (TdP)',
        criteria: 'Atımdan atıma T dalgası amplitüd/yön değişimi (yaklaşan TdP habercisi!) veya aktif polimorfik VT',
        anestheticImplication:
          'Tüm elektif cerrahiler derhal ertelenir! Anında **IV MgSO₄ 2 g**, K⁺ ≥ 4,5, QT uzatan tüm ilaçları kes, **Overdrive Pacing** (90–110/dk) ve instabil/nabızsızsa **200 J Defibrilasyon**!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Propofol TIVA + Roküronyum / Sugammadeks = LQTS’te Altın Standart (OrphanAnesthesia ORPHA:768)!',
      content:
        'Tüm halojenli volatil anestezikler (**Sevofluran, Desfluran, İzofluran**) IKr kanalını inhibe ederek QTc’yi doz-bağımlı uzatır! Buna karşılık **Propofol** (QTc’yi uzatmaz/kısaltabilir!), **Midazolam**, **Fentanil/Remifentanil**, **Roküronyum** ve **Sugammadeks** (kapsamlı QT çalışmasında tamamen QTc-nötr!) en güvenli genel anestezi kombinasyonudur.',
    },
    {
      number: 2,
      title: 'Her İlaçtan Önce CredibleMeds.org Kuralı — “Asla Verme” 6’lısı!',
      content:
        'OrphanAnesthesia’nın kesin kaçınma listesi: **Ketamin**, **Süksinilkolin**, **Pankuronyum**, **Droperidol / Haloperidol**, **Adrenalin** (lokal anestezik içindeki dahil!) ve **Amiodaron / Metoklopramid**. PONV profilaksisinde 1. seçenek **Propofol TIVA + Deksametazon**dur!',
    },
    {
      number: 3,
      title: 'Torsades de Pointes Geliştiğinde Serum Mg²⁺ Normal Olsa Bile 1. İlaç IV MgSO₄ (2 g / 30 mg/kg) — ASLA Amiodaron Verme!',
      content:
        'IV Magnezyum Sülfat QTc’yi kısaltmasa da L-tipi Ca²⁺ akımını bloke ederek EAD’leri saniyeler içinde durdurur! Nabızsız/instabil TdP’de anında **200 J Defibrilasyon**; bradikardi-bağımlı inatçı TdP’de **geçici Overdrive Pacing (90–110/dk)** uygulanır (İzoproterenol yalnızca **kazanılmış** TdP’de kullanılır, konjenital LQT1/LQT2’de kontrendikedir!).',
    },
    {
      number: 4,
      title: 'LQT2 İçin Sessiz Ameliyathane & Kronik β-Blokerin Kesintisiz Devamı + Günübirlik Taburculuk Yasağı!',
      content:
        'Preoperatif anksiyoliz (**Midazolam**), monitör alarmlarının/ortam sesinin indüksiyon ve uyanmada kısılması, normotermi, kronik **Nadolol/Propranolol/Meksiletin**’in sabah mutlaka verilmesi ve **post-op en az 24 saat sürekli EKG monitörizasyonu** (OrphanAnesthesia: günübirlik cerrahi önerilmez!) hayat kurtarır.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Kronik β-Blokerler (Nadolol / Propranolol — LQT1 & LQT2) & Meksiletin (LQT3)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNTİSİZ DEVAM!',
        timing: 'Sabah az su ile mutlaka ver; post-op PO alamıyorsa IV Esmolol/Propranolol köprüsü düşün',
        rationale:
          'β-blokerin kesilmesi perioperatif sempatik deşarjla ölümcül Torsades de Pointes ve ani kardiyak ölüm riskini katlayarak artırır.',
      },
    ],
    avoid: [
      {
        agent: 'Ketamin, Süksinilkolin, Pankuronyum, Adrenalin (Lokal Anestezik Adjuvanı Dahil!) & Efedrin',
        detail:
          'Güçlü sempatik deşarj + doğrudan QTc uzaması (özellikle Süksinilkolin ve Ketamin) ile LQT1/LQT2’de anında Torsades tetikler (OrphanAnesthesia ORPHA:768)!',
        alternative: 'Propofol TIVA · Roküronyum / Sugammadeks · Adrenalinsiz LA · Düşük doz Fenilefrin',
      },
      {
        agent: 'Droperidol, Haloperidol, Metoklopramid, Amiodaron, Sotalol, Prokainamid, Makrolid / Florokinolon Antibiyotikler',
        detail:
          'Potasyum kanallarını (hERG / IKr) bloke ederek QTc’yi belirgin uzatır ve refrakter TdP başlatır (*CredibleMeds.org — Known Risk of TdP!*).',
        alternative: 'PONV: Propofol TIVA + Deksametazon · TdP: IV MgSO₄ 2 g + Overdrive Pacing · Cerrahi profilaksi: Sefazolin',
      },
      {
        agent: 'Konjenital LQTS’te (LQT1/LQT2) İzoproterenol',
        detail:
          'Kazanılmış duraklama-bağımlı TdP’de hız artırmak için kullanılabilse de konjenital LQT1/LQT2’de β-adrenerjik uyarı TdP’yi paradoksal olarak şiddetlendirir!',
        alternative: 'Bradikardi/duraklama-bağımlı TdP’de geçici **Overdrive Pacing**!',
      },
    ],
    caution: [
      {
        agent: 'Volatil Anestezikler (Sevofluran, Desfluran, İzofluran)',
        detail:
          'Doz-bağımlı olarak QTc’yi uzatırlar — OrphanAnesthesia rehberi konjenital LQTS’te volatiller yerine **Propofol TIVA**’yı açıkça tercih eder.',
      },
      {
        agent: '5-HT₃ Antagonistleri (Ondansetron), Oksitosin (Sezaryen!) & Neostigmin + Atropin',
        detail:
          'Ondansetron doz-bağımlı QTc uzatır (zorunluysa yalnızca düşük doz ve Deksametazon öncelikli!); Oksitosin sezaryende QTc uzaması ve taşikardi yapabilir (yavaş titre infüzyon!); Neostigmin/Atropin yerine **Sugammadeks** seçilir!',
      },
    ],
    preferred: [
      {
        agent: 'Genel Anestezi: Midazolam Anksiyoliz + Propofol TIVA + Fentanil / Remifentanil + Roküronyum / Sugammadeks',
        detail: 'OrphanAnesthesia (ORPHA:768) ve QTc güvenlik çalışmalarında en yüksek kanıtlı torsadojenik-nötr rejimdir.',
      },
      {
        agent: 'PONV Profilaksisi: Propofol TIVA + IV Deksametazon (4–8 mg)',
        detail: 'QTc’yi uzatmadan güçlü antiemetik koruma sağlar (kusmanın vagal/elektrolit stresini de önler!).',
      },
      {
        agent: 'Akut Torsades de Pointes (TdP): IV Magnezyum Sülfat (2 g / 30 mg/kg bolus → 2–4 mg/dk infüzyon) + K⁺ ≥ 4,5 + Overdrive Pacing / 200 J Defibrilasyon',
        detail: 'TdP’de tartışmasız 1. basamak hayati tedavidir (NMB alan hastada MgSO₄ sonrası TOF izle!).',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Bilinen Stabil Konjenital LQTS (β-Bloker/Meksiletin/ICD Optimize, Elektrolitler Normal, QTc Stabil)',
      decision: 'proceed',
      decisionLabel: 'ORPHANANESTHESIA PROTOKOLÜYLE İLERLENEBİLİR',
      detail:
        'Propofol TIVA, kronik β-bloker devamı, K⁺ ≥ 4,5 / Mg²⁺ ≥ 2,2, CredibleMeds kontrolü, defibrilatör pedleri ve post-op ≥ 24 sa monitörizasyonla güvenle ilerlenir.',
    },
    {
      condition: 'Yeni Saptanan Açıklanamayan QTc > 500 ms, Yakın Dönem Senkop / T-Dalgası Alternansı / TdP veya Düzeltilmemiş Hipokalemi (< 3,5) / Hipomagnezemi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · KARDİYOLOJİ & ELEKTROLİT',
      detail:
        'Sorumlu ilaçlar kesilmeden, K⁺/Mg²⁺/Ca²⁺ düzeltilmeden ve kardiyoloji/EP (β-bloker/ICD) değerlendirmesi tamamlanmadan elektif vakaya girilmez.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Konjenital alt tip (**LQT1 / LQT2 / LQT3**, sağırlık = Jervell–Lange-Nielsen!), senkop/nöbet benzeri bayılma, ailede ani ölüm, **ICD kartı/sorgulaması** ve hastanın kullandığı TÜM ilaçların **CredibleMeds.org** taraması yapılır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: Bazal QTc ölçümü (**DII veya V5**, Bazett/Fridericia), T-dalgası morfolojisi ve alternansı.',
        'Serum **K⁺** (hedef ≥ 4,5 mEq/L), **Mg²⁺** (hedef ≥ 2,2 mg/dL), **iyonize Ca²⁺** (hipokalsemi QT’yi uzatır!) ve kreatinin.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezide **Propofol TIVA** + Fentanil/Remifentanil + **Roküronyum/Sugammadeks**; rejyonal anestezide **adrenalinsiz** lokal anesteziklerle kademeli epidural / CSE (ani hipotansiyon ve sempatik refleksten kaçın!) tercih edilir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (DII + V5; sürekli QTc ve T-alternansı izlemi!), **indüksiyon öncesi yapıştırılmış multifonksiyon defibrilatör/pacing pedleri**, vücut ısısı (aktif ısıtma!) ve hazırda **2 g IV MgSO₄** enjektörü.',
      ],
      inductionAndMaintenance: [
        '**Sessiz, sakin ameliyathane** (özellikle LQT2’de indüksiyon/uyanmada yüksek ses/alarm kapatılır!), yeterli Midazolam anksiyolizi, laringoskopi stres yanıtını bastırmak için yeterli opioid (Remifentanil/Fentanil) + IV Lidokain (veya Esmolol), normotermi ve normokapni!',
      ],
      emergenceAndExtubation: [
        'Ağrı, titreme, gürültü ve bulantı-kusma uyanmada TdP tetikleyicisidir → multimodal analjezi, Deksametazon, aktif ısıtma ve **Sugammadeks** (Atropin/Neostigmin taşikardisinden kaçın!) ile sessiz uyanma sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        '**OrphanAnesthesia (ORPHA:768):** Konjenital LQTS hastalarında **günübirlik (ambulatory) taburculuk önerilmez!** Tüm hastalar (ICD’li dahil — ICD ayarları geri yüklenerek!) post-op en az **24 saat sürekli EKG monitörizasyonunda** izlenir; K⁺/Mg²⁺ normal tutulur ve kronik β-bloker aksatılmaz.',
      ],
    },
  },
  crisisProtocol: {
    title: 'İntraoperatif Torsades de Pointes (TdP) Acil Protokolü (OrphanAnesthesia · ESC 2022)',
    subtitle: 'Nabızsız / İnstabil = 200 J Defibrilasyon · 1. İlaç = IV MgSO₄ 2 g + K⁺ ≥ 4,5 + Overdrive Pacing · Amiodaron YASAK!',
    triggers: [
      'QT uzatan ilaçlar (volatiller, Droperidol, Haloperidol, Ondansetron, Ketamin, Süksinilkolin, Amiodaron)',
      'Hipokalemi (< 4,0), hipomagnezemi, hipokalsemi veya hiperventilasyon alkalozu',
      'Laringoskopi/ağrı katekolamin piki (LQT1), ani yüksek ses (LQT2) veya bradikardi/duraklama (LQT3 / kazanılmış LQTS)',
    ],
    recognition: [
      'Uzun QTc (> 480–500 ms) zemininde R-on-T ile başlayan, izoelektrik hat etrafında dönen iğcik şeklinde **Polimorfik VT** (200–250/dk)!',
      'Öncü uyarı işareti: **T-dalgası alternansı** veya kısa-uzun-kısa döngülerle artan sık PVC’ler!',
    ],
    immediateSteps: [
      '1) **NABIZSIZ VEYA HEMODİNAMİK İNSTABİL TdP:** Cerrahiyi durdur, %100 O₂ ver ve **ANINDA 200 J BIFAZİK ASENKRON DEFİBRİLASYON** uygula (nabızsızsa kesintisiz KPR)!',
      '2) **1. BASAMAK İLAÇ (STABİL VEYA ŞOK SONRASI NÜKSÜ ÖNLEME):** Serum Mg²⁺ normal olsa dahi **ANINDA IV MAGNEZYUM SÜLFAT 2 g** (30 mg/kg, 1–2 dk’da yavaş bolus; ardından 2–4 mg/dk infüzyon; gerekirse 10 dk’da 2. kez 2 g)!',
      '3) **ASLA AMİODARON, PROKAİNAMİD VEYA SOTALOL VERME!** Volatil anestezik açıksa hemen kapatıp **Propofol TIVA**’ya geç; tüm QT uzatan ilaçları kes!',
      '4) **ELEKTROLİT & HIZ YÖNETİMİ:** Serum **K⁺’yı ≥ 4,5–5,0 mEq/L**’ye yükselt; bradikardi/duraklama-bağımlı tekrarlayan TdP’de **geçici Overdrive Pacing (90–110/dk)** başlat! *(Not: **IV İzoproterenol** yalnızca **kazanılmış** duraklama-bağımlı TdP’de pacing gelene kadar köprüdür — konjenital LQT1/LQT2’de VERME; konjenital LQT1/LQT2’de **IV Lidokain / Esmolol** ve pacing düşün!)*',
      '5) Sinüs ritmine dönünce 12-derivasyon EKG, AKG/elektrolitler ve YBÜ sürekli EKG takibine devret.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler & Torsades Acil Protokolünü Aç',
  },
  specialFocusBlocks: [
    {
      id: 'lqts-obstetric-and-crediblemeds-pearl',
      title: 'OrphanAnesthesia (ORPHA:768) Özel Notları: Obstetrik Anestezi · Postpartum LQT2 Pik Riski',
      badge: 'ORPHA:768 Özel',
      tone: 'indigo',
      items: [
        'Obstetrik / Sezaryen Yönetimi: Elektif sezaryende **adrenalinsiz epidural veya kombine spinal-epidural (CSE)** en dengeli seçenektir (kademeli KB kontrolü + stres yanıtı baskılama!). Acil genel anestezide **Propofol TIVA + Roküronyum** (Süksinilkolin ve volatil yerine!) tercih edilir.',
        'Uterotonik Uyarısı: **Oksitosin** bolus verildiğinde hipotansiyon + refleks taşikardi + QTc uzaması yapabilir — obstetri ekibiyle konsensüs içinde **yavaş titre infüzyonla** uygulanır (tokolitik β₂-agonistlerden kaçınılır!).',
        'Postpartum LQT2 Tehlikesi: Özellikle **LQT2**’li annelerde doğum sonrası ilk 9 ayda (uykusuzluk + bebeğin ağlama sesi = akustik tetikleyici!) TdP riski dramatik yükselir — kronik β-bloker asla kesilmez!',
      ],
    },
  ],
  quickChecklist: [
    'Tüm perioperatif ilaçlar CredibleMeds.org kriterlerine göre tarandı; Ketamin, Süksinilkolin, Pankuronyum, Droperidol, Haloperidol, Adrenalin ve Amiodaron kesinlikle dışlandı.',
    'Kronik β-bloker (Nadolol/Propranolol) veya Meksiletin (LQT3) ameliyat sabahı verildi; K⁺ ≥ 4,5 mEq/L, Mg²⁺ ≥ 2,2 mg/dL ve Ca²⁺ optimize edildi.',
    'Genel anestezide volatiller yerine Propofol TIVA + opioid + Roküronyum / Sugammadeks + Deksametazon seçildi; indüksiyon/uyanmada sessiz ortam ve normotermi sağlandı.',
    'İndüksiyon öncesi defibrilatör/pacing pedleri yapıştırıldı ve IV Magnezyum Sülfat (2 g) enjektörü odada hazırlandı.',
    'Günübirlik taburculuk yapılmadı; post-op en az 24 saat sürekli EKG monitörizasyonu ve (varsa) ICD ayar geri yüklemesi planlandı.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & Torsades Acil Protokolü', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Ventriküler Taşikardi (Polimorfik VT — İskemi vs Uzun QT)', href: '#arac=comorbidities&sub=ventricular-tachycardia', badge: 'Komorbidite' },
    { label: 'Ventriküler Fibrilasyon (TdP → VF Defibrilasyon)', href: '#arac=comorbidities&sub=ventricular-fibrillation', badge: 'Komorbidite' },
    { label: 'Brugada Sendromu (ORPHA:130 — Karşıt Kanalopati!)', href: '#arac=comorbidities&sub=brugada-syndrome', badge: 'Öksüz' },
  ],
  references: [
    {
      type: 'orphan',
      citation:
        'OrphanAnesthesia (DGAI). Anaesthesia recommendations for Long-QT syndrome (ORPHA:768 · ICD-10: I49.8). www.orphananesthesia.eu.',
      note: 'Propofol TIVA tercihi, Ketamin/Süksinilkolin/Pankuronyum/Droperidol/Adrenalin yasağı, CredibleMeds.org zorunluluğu, IV MgSO₄ 30 mg/kg ve günübirlik taburculuk yapılmaması.',
    },
    {
      type: 'guideline',
      citation:
        'Zeppenfeld K, Tfelt-Hansen J, de Riva M, et al. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. Eur Heart J. 2022;43(40):3997–4126.',
      note: 'Konjenital (LQT1/2/3) ve kazanılmış LQTS risk sınıflaması, β-bloker/Meksiletin ve Torsades de Pointes akut algoritması.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease. 8th ed. Philadelphia: Elsevier; 2022. Chapter 4: Abnormalities of Cardiac Conduction and Cardiac Rhythm.',
      note: 'Anestezik ajanların QTc aralığına etkileri, Sugammadeks güvenliği ve perioperatif elektrolit/sıcaklık kontrolü.',
    },
  ],
};
