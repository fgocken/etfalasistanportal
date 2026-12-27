import { ComorbidityDefinition } from '../../types/comorbidities';

export const limbGirdleMuscularDystrophy: ComorbidityDefinition = {
  id: 'limb-girdle-muscular-dystrophy',
  name: 'Limb-Girdle Musküler Distrofi (LGMD · ORPHA:263)',
  englishName:
    'Limb-Girdle Muscular Dystrophy (LGMDD / LGMDR — Sarcoglycanopathies, FKRP / LGMDR9, Calpainopathy, Dysferlinopathy & Laminopathy · ORPHA:263) — Subtype-Driven AIR, Cardiomyopathy & Diaphragm Risk',
  shortCode: 'Limb-Girdle MD (LGMD)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler',
  secondaryCategories: ['kardiyovaskuler', 'solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:263',
  aliases: [
    'Limb-Girdle Musküler Distrofi',
    'Limb-Girdle Muscular Dystrophy',
    'Ekstremite Kavşağı Musküler Distrofi',
    'LGMD',
    'LGMDR',
    'LGMDD',
    'ORPHA:263',
    'Sarkoglikanopati',
    'FKRP',
    'LGMDR9',
    'LGMD2I',
    'Kalpainopati',
    'Disferlinopati',
    'Laminopati',
    'LMNA',
    'Anestezi İlişkili Rabdomiyoliz',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:263) · > 30 Genetik Alt Tip (LGMDR / LGMDD) — Alt Tip Riski Belirler!', tone: 'indigo' },
    { label: 'Süksinilkolin TÜM Alt Tiplerde ✕ · Sarkoglikanopati / FKRP / Bilinmeyende Volatil ✕ (AIR!)', tone: 'rose' },
    { label: 'FKRP (LGMDR9): Yürürken Bile Diyafram Yetmezliği! · LMNA: Sessiz AV Blok & Ani Ölüm!', tone: 'amber' },
    { label: 'Uygun Vakada Rejyonal 1. Tercih · ENMC 2018 · AAN LGMD · OrphanAnesthesia · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Kılavuz & Öksüz Hastalık · ENMC LGMD Sınıflaması 2018 · Narayanaswami et al. AAN LGMD · AHA Neuromuscular Cardiomyopathy · OrphanAnesthesia (ORPHA:263) · Stoelting’s 8e',
  summary:
    'Limb-Girdle Musküler Distrofi (LGMD; ORPHA:263), pelvik ve omuz kuşağı proksimal kaslarında ilerleyici güçsüzlük ve atrofi ile giden, 30’dan fazla farklı gen mutasyonunu kapsayan heterojen bir miyopati grubudur (güncel ENMC isimlendirmesiyle otozomal dominant LGMDD ve olguların ~%90’ını oluşturan otozomal resesif LGMDR). Anestezi açısından temel gerçek, genetik alt tipin kardiyopulmoner ve metabolik riski doğrudan belirlemesidir: Sarkoglikanopatiler (LGMDR3–R6) distrofin-glikoprotein kompleksini tuttuğu için DMD/BMD ile aynı düzeyde Anestezi İlişkili Rabdomiyoliz (AIR) ve dilate kardiyomiyopati riski taşır; FKRP (LGMDR9 / eski 2I) hasta hâlâ yürüyebilirken bile erken diyafram güçsüzlüğü (supin FVC düşüşü / gece NIV), dilate KMP ve tekrarlayan rabdomiyoliz yapar; Laminopati (LMNA) ve Desminopatide ise hafif kas güçsüzlüğünde dahi ani kardiyak ölüm, tam AV blok ve malign VT/VF riski yüksektir. Klinikte genetik alt tip bilinmiyorsa hasta en yüksek riskli grup kabul edilerek (1) Süksinilkolin kesinlikle yasak, (2) Volatilsiz cihazda saf TIVA (veya uygun cerrahide rejyonal/nöraksiyel 1. tercih!), (3) Pre-op güncel EKO + EKG + oturur/supin FVC, (4) Mümkünse NMB’siz (zorunluysa düşük doz Roküronyum + TOF + Sugammadeks) ve (5) Aktif ısıtma + kısa turnike protokolü eksiksiz uygulanır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — SÜKSİNİLKOLİN YASAĞI, VOLATİLSİZ TIVA (ALT TİP BİLİNMİYORSA!), FKRP DİYAFRAM VE LMNA ANİ ÖLÜM',
    message:
      '1) SÜKSİNİLKOLİN TÜM LGMD ALT TİPLERİNDE KESİNLİKLE YASAKTIR (ANİ HİPERKALEMİK ARREST & RABDOMİYOLİZ)! 2) SARKOGLİKANOPATİ (LGMDR3–R6), FKRP (LGMDR9), LAMİNOPATİ VEYA GENETİK ALT TİPİ BİLİNMEYEN TÜM LGMD’LERDE VOLATİL AJANLARDAN (SEVOFLURAN / DESFLURAN / İZOFLURAN) KESİNLİKLE KAÇIN — VOLATİLSİZ CİHAZ (AKTİF KARBON FİLTRESİ) + SAF TIVA (VEYA UYGUNSA REJYONAL!) UYGULA (HEM AIR HEM NADİR RYR1 MİYOPATİ KARIŞIKLIĞINA KARŞI TAM KORUMA!). 3) FKRP (LGMDR9) HASTASI YÜRÜYEBİLİRKEN BİLE ERKEN DİYAFRAM GÜÇSÜZLÜĞÜ VE SUPİN FVC ÇÖKÜŞÜ GÖSTERİR → OTURUR + SUPİN FVC ÖLÇ VE NIV HAZIRLA! 4) LAMİNOPATİ (LMNA) VE SARKOGLİKANOPATİDE HAFİF KAS GÜÇSÜZLÜĞÜNDE BİLE SESSİZ DİLATE KMP, TAM AV BLOK VE MALİGN VT/VF GELİŞEBİLİR → PRE-OP EKO + EKG (+ PR > 200 / QRS > 120’DE YAPIŞIK PACİNG PEDLERİ!) ZORUNLUDUR! 5) NON-DEPOLARİZAN NMB’LERDE AŞIRI/UZAMIŞ DUYARLILIK → MÜMKÜNSE NMB’SİZ VEYA DÜŞÜK DOZ ROKÜRONYUM + TOF + SUGAMMADEKS!',
  },
  cockpitHighlights: [
    {
      label: 'AIR & RYR1 Koruma Şemsiyesi',
      value: 'Süks ✕ · Volatilsiz SAF TIVA',
      detail: 'Sarkoglikanopati, FKRP veya alt tipi bilinmeyen her LGMD’de volatilsiz cihaz + aktif karbon filtresi / rejyonal!',
      tone: 'rose',
    },
    {
      label: 'FKRP (LGMDR9) Diyafram',
      value: 'Yürürken Bile Supin FVC ↓!',
      detail: 'Erken diyafram yetmezliği + gece hiperkapnisi + dilate KMP (%30–50) + tekrarlayan rabdomiyoliz!',
      tone: 'amber',
    },
    {
      label: 'LMNA & Sarkoglikan Kalp',
      value: 'Sessiz KMP · AV Blok · VT/VF',
      detail: 'Laminopatide hafif kas zayıflığında ani ölüm/ICD! Her LGMD’de pre-op güncel EKO + 12 derivasyonlu EKG!',
      tone: 'indigo',
    },
    {
      label: 'Rejyonal & NMB Güvenliği',
      value: 'Rejyonal 1. Tercih · TOF',
      detail: 'Uygun vakada rejyonal/nöraksiyel AIR riskini sıfırlar! NMB gerekirse düşük Roküronyum + Sugammadeks.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Heterojen Genetik Spektrum (ENMC 2018 İsimlendirmesi): LGMD, omuz ve kalça/pelvik kuşağı proksimal kaslarında simetrik ilerleyici güçsüzlük yapan 30’dan fazla genetik kas hastalığının ortak adıdır. Güncel ENMC sınıflamasında otozomal dominant formlar LGMDD (eski LGMD1), olguların ~%90’ını oluşturan otozomal resesif formlar ise LGMDR (eski LGMD2) olarak adlandırılır; serum CK düzeyi alt tipe göre hafif yüksekten > 10.000 U/L’ye dek değişir.',
    'Sarkoglikanopatiler (LGMDR3–R6 · Eski 2C–2F) ve AIR Riski: Alfa, beta, gama veya delta sarkoglikan proteinleri kas zarında doğrudan distrofin kompleksinin ayrılmaz parçasıdır. Bu nedenle sarkoglikanopatiler biyokimyasal olarak DMD/BMD ile aynı sarkolemma kırılganlığını, Anestezi İlişkili Rabdomiyoliz (AIR — volatil ve Süksinilkolin kaynaklı hiperkalemik arrest!) riskini, dilate kardiyomiyopatiyi ve erken skolyoz/solunum yetmezliğini gösterir.',
    'FKRP (LGMDR9 · Eski 2I) — Erken Diyafram ve Kardiyak Paradoks: Glikozilasyon kusuru (alfa-distroglikanopati) sonucu hasta hâlâ yürüyebilir durumdayken bile orantısız erken diyafram güçsüzlüğü (oturur → sırtüstü pozisyonda > %20 FVC düşüşü ve gece hipoventilasyonu!), %30–50 oranında dilate kardiyomiyopati ve efor/stresle tekrarlayan miyoglobinüri/rabdomiyoliz gelişir.',
    'Laminopati (LMNA · Eski LGMD1B) ve Nadir RYR1 Karışıklığı: Nükleer zarf proteini Lamin A/C mutasyonları (ve Desminopati) hafif kas zayıflığında bile ilerleyici AV blok, atriyal/ventriküler malign aritmiler, dilate KMP ve yüksek ani kardiyak ölüm riski oluşturur (erken ICD endikasyonu!). Ayrıca bazı RYR1-ilişkili miyopatiler klinik olarak LGMD benzeri proksimal güçsüzlükle prezente olabileceğinden genetik alt tipi bilinmeyen LGMD hastasında volatilsiz saf TIVA hem AIR hem de olası gerçek MH riskine karşı mutlak güvenlik sağlar.',
  ],
  severityClassification: {
    title: 'ENMC Genetik Alt Tiplerine Göre LGMD Anestezi Risk Katmanlaması',
    rows: [
      {
        stage: '1. Düşük Kardiyopulmoner Riskli Alt Tipler (LGMDR1 Kalpainopati · LGMDR2 Disferlinopati · LGMDR12 ANO5)',
        criteria:
          'Genetik olarak doğrulanmış Kalpain-3, Disferlin veya Anoktamin-5 eksikliği; normal EKO/EKG ve normal FVC (çoğunlukla izole kas tutulumu)',
        anestheticImplication:
          'Kalp ve solunum tutulumu görece nadirdir; ancak Süksinilkolin KESİNLİKLE ✕, non-depolarizan NMB’de düşük doz + TOF + Sugammadeks, normotermi ve kısa turnike (özellikle ANO5/Disferlinopatide efor rabdomiyolizi!) şarttır.',
      },
      {
        stage: '2. Sarkoglikanopatiler (LGMDR3–R6 · Eski 2C–2F — “DMD Benzeri”)',
        criteria:
          'Distrofin-glikoprotein kompleksi bozukluğu; çocukluk–genç erişkin başlangıç, yüksek CK, dilate KMP ve progresif skolyoz/restriktif solunum yetmezliği',
        anestheticImplication:
          'DMD/BMD İLE BİREBİR AYNI AIR RİSKİ! Süksinilkolin ✕ + TÜM VOLATİLLER ✕ → volatilsiz cihaz (aktif karbon filtresi) + saf TIVA veya rejyonal! Pre-op EKO + EKG + SFT + post-op YBÜ/NIV hazırlığı!',
      },
      {
        stage: '3. FKRP / LGMDR9 (Eski 2I — Erken Diyafram & KMP & Rabdomiyoliz)',
        criteria:
          'Avrupa’da en sık formlardan; yürüyebiliyorken bile erken diyafram güçsüzlüğü (supin FVC ↓), gece NIV ihtiyacı, %30–50 dilate KMP, tekrarlayan miyoglobinüri',
        anestheticImplication:
          'YÜKSEK SOLUNUM, KARDİYAK VE RABDOMİYOLİZ RİSKİ! Volatilsiz kardiyostabil saf TIVA (veya rejyonal), oturur + supin FVC taraması, aktif ısıtma/kısa turnike ve doğrudan NIV’e ekstübasyon + YBÜ!',
      },
      {
        stage: '4. Kardiyak İletim / Aritmi Baskın (LMNA Laminopati · Desminopati) veya Alt Tipi Bilinmeyen LGMD',
        criteria:
          'LMNA/Desmin mutasyonu (PR > 200 ms, AV blok, VT/VF, dilate KMP, ICD) VEYA genetik alt tipi henüz doğrulanmamış herhangi bir LGMD hastası',
        anestheticImplication:
          'EN YÜKSEK GÜVENLİK ŞEMSİYESİ! LMNA’da pre-op EKO + Holter + yapışık pacing/defibrilatör pedleri (CIED planı!). Alt tip bilinmiyorsa daima Sarkoglikanopati/FKRP/LMNA varsayılarak volatilsiz saf TIVA + EKO + EKG + FVC uygulanır!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Süksinilkolin Tüm LGMD’lerde Kesinlikle Yasak — Alt Tip Bilinmiyorsa Volatilsiz Saf TIVA Uygula!',
      content:
        'Süksinilkolin tüm LGMD alt tiplerinde hiperkalemik arrest ve masif rabdomiyoliz riski nedeniyle mutlak kontrendikedir. Sarkoglikanopati (LGMDR3–R6), FKRP (LGMDR9), Laminopati veya genetik alt tipi kesinleşmemiş her LGMD hastasında volatil ajanlardan da (Sevofluran/Desfluran/İzofluran) kaçınıp vaporizatörsüz, aktif karbon filtreli cihazda SAF TIVA (veya rejyonal anestezi) uygulamak hem AIR hem de nadir RYR1 miyopati karışıklığını %100 önler!',
    },
    {
      number: 2,
      title: 'Alt Tipi Mutlaka Öğren — FKRP’de Supin FVC’yi, LMNA ve Sarkoglikanopatide Kalbi Ayrıntılı Tara',
      content:
        'Preoperatif vizitte hastanın genetik raporunu (ENMC alt tipini) mutlaka iste. FKRP (LGMDR9) hastası kendi yürüyerek polikliniğe gelse bile oturur → sırtüstü pozisyonda > %20 FVC düşüşü (erken diyafram yetmezliği!) ve gece hiperkapnisi olabilir. LMNA (Laminopati), Desminopati ve Sarkoglikanopatilerde ise güncel EKO, 12 derivasyonlu EKG (PR/QRS/aritmi) ve gerekirse Holter olmadan indüksiyona başlama!',
    },
    {
      number: 3,
      title: 'Uygun Cerrahilerde Rejyonal / Nöraksiyel Anesteziyi 1. Seçenek Olarak Değerlendir',
      content:
        'Periferik sinir blokları (frenik siniri bloke eden interskalen/supraklaviküler bloktan kaçınarak!) veya ağır skolyoz/antikoagülan yoksa kademeli nöraksiyel anestezi, hem AIR tetikleyicilerini hem NMB uzamasını hem de kardiyodepresan genel anesteziyi baypas eder. Uygulama öncesinde bazal motor/duyu muayenesini mutlaka belgele.',
    },
    {
      number: 4,
      title: 'Non-Depolarizan NMB’yi Mümkünse Verme — Zorunluysa Düşük Doz Roküronyum + TOF + Sugammadeks',
      content:
        'LGMD hastalarında non-depolarizan NMB’lere karşı artmış duyarlılık ve uzamış blok görülebilir. Mümkünse NMB’siz saf TIVA seç; cerrahi gevşeme şartsa düşük doz (%25–50) Roküronyum + kantitatif TOF + Sugammadeks (TOFR ≥ 0,95) ile tam derlenmeyi doğrula.',
    },
    {
      number: 5,
      title: 'Titreme, Hipotermi ve Uzun Turnikeyi Önle — Uzun TIVA’da PRIS ve Rabdomiyoliz İzle',
      content:
        'Özellikle FKRP, Sarkoglikanopati, Disferlinopati ve ANO5 (LGMDR12) hastalarında soğuk/titreme ve uzamış ekstremite turnikesi rabdomiyoliz ve miyoglobinüri başlatabilir. Aktif ısıtmayla kor ısıyı > 36,5 °C tut, turnike süresini kısıtla (< 60 dk), uzun TIVA’da Propofol dozunu Remifentanil + Deksmedetomidin ile düşük tut (< 4 mg/kg/sa) ve seri K⁺/laktat/idrar rengi izle!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Anestezi Cihazı ve AIR / MH Güvenliği',
      direction: 'stable',
      target: 'Süksinilkolin ✕ · Volatil ✕ (aktif karbon filtresi) · Saf TIVA veya Rejyonal',
      rationale:
        'Sarkoglikanopati, FKRP ve alt tipi bilinmeyen LGMD’lerde volatil/Süksinilkolin maruziyeti akut rabdomiyoliz ve hiperkalemik arrest riski taşır.',
    },
    {
      parameter: 'Kardiyak İletim ve Dilate KMP (LMNA · Sarkoglikanopati · FKRP)',
      direction: 'avoid_swing',
      target: 'OAB ≥ 65 mmHg · Sinüs ritmi · PR > 200 / QRS > 120’de yapışık pacing pedleri',
      rationale:
        'Laminopatide ani tam AV blok/VT-VF; Sarkoglikanopati ve FKRP’de sessiz dilate KMP perioperatif kollapsa yol açabilir.',
    },
    {
      parameter: 'Diyafram ve Solunum Rezervi (Özellikle FKRP / İleri LGMD)',
      direction: 'up',
      target: 'TOFR ≥ 0,95 (Sugammadeks) · Yarı oturur ekstübasyon · FVC < %50 ise doğrudan NIV’e geçiş',
      rationale:
        'FKRP’de yürüyen hastada dahi erken diyafram güçsüzlüğü supin pozisyonda ve rezidüel blokta hızla hiperkapnik solunum yetmezliği yapar.',
    },
    {
      parameter: 'Rabdomiyoliz ve PRIS Koruması',
      direction: 'stable',
      target: 'Kor ısı > 36,5 °C (titreme ✕) · Turnike minimal · K⁺ < 5,0 · Laktat < 2',
      rationale:
        'Hipotermi, titreme, turnike iskemisi ve yüksek doz uzun Propofol kas yıkımını ve hiperkalemiyi tetikler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin — Tüm LGMD Alt Tiplerinde Mutlak Kontrendikasyon',
        detail:
          'Sarkolemma kırılganlığı ve ekstrajonksiyonel AChR artışı nedeniyle ani masif hiperkalemi (K⁺ > 8 mEq/L), rabdomiyoliz ve kardiyak arrest yapar.',
        alternative: 'NMB’siz saf TIVA veya RSI gerekirse düşük–orta doz Roküronyum (+ Sugammadeks).',
      },
      {
        agent: 'Volatil İnhalasyon Ajanları (Sevofluran, Desfluran, İzofluran, Halotan) — Sarkoglikanopati, FKRP, LMNA veya Bilinmeyen Alt Tipte',
        detail:
          'Anestezi İlişkili Rabdomiyoliz (AIR) ve hiperkalemik arrest tetikleyebilir; ayrıca klinik olarak LGMD’yi taklit eden nadir RYR1 miyopatilerinde gerçek MH riski oluşturur!',
        alternative: 'Volatilsiz cihaz (aktif karbon filtresi) + saf TIVA veya uygun vakada rejyonal anestezi.',
      },
      {
        agent: 'İnterskalen ve Supraklaviküler Bloklar (FKRP veya Solunum Tutulumlu LGMD’de)',
        detail:
          'Frenik sinir paralizisi zaten zayıflamış diyaframı devre dışı bırakarak akut hiperkapnik solunum yetmezliği oluşturur.',
        alternative: 'Frenik sinirden uzak distal bloklar (aksiller, infraklaviküler, alt ekstremite) veya kontrollü genel anestezi.',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Nöromusküler Blokerler (Roküronyum, Veküronyum, Sisatrakuryum)',
        detail:
          'Artmış duyarlılık ve uzamış blok riski → mümkünse hiç verme; zorunluysa normal dozun %25–50’si + kantitatif TOF + Sugammadeks (TOFR ≥ 0,95)!',
      },
      {
        agent: 'Yüksek Doz / Uzun Süreli Propofol İnfüzyonu (> 4 mg/kg/sa veya > 4–6 saat)',
        detail:
          'PRIS (laktik asidoz, rabdomiyoliz, kardiyak depresyon) ve dilate KMP’de hipotansiyon riski → Remifentanil + Deksmedetomidin / Etomidat ile kardiyostabil, tasarruflu TIVA uygula ve seri AKG/laktat/K⁺ izle.',
      },
      {
        agent: 'AV Düğümü Baskılayan İlaçlar (Beta-Bloker Bolusu, Diltiazem/Verapamil, Neostigmin) — LMNA Laminopatide',
        detail:
          'Subklinik His–Purkinje fibrozisinde tam AV bloğa ilerletebilir → yapışık pacing pedleri ve NMB döndürmede Neostigmin yerine Sugammadeks!',
      },
    ],
    preferred: [
      {
        agent: 'Frenik Sinirden Uzak Periferik Sinir Blokları veya (Skolyoz/Antikoagülan Uygunsa) Kademeli Nöraksiyel Anestezi',
        detail:
          'AIR, NMB uzaması ve kardiyodepresan genel anestezi risklerini ortadan kaldıran güvenli 1. tercih (bazal nörolojik kayıtla!).',
      },
      {
        agent: 'Volatilsiz Cihazda Kardiyostabil Saf TIVA (Etomidat / Tasarruflu Propofol + Remifentanil ± Deksmedetomidin)',
        detail:
          'Hem AIR hem de olası nadir RYR1 karışıklığına karşı %100 güvenli, hızlı uyanmalı genel anestezi rejimi.',
      },
      {
        agent: 'Düşük Doz Roküronyum + Kantitatif TOF + Sugammadeks (NMB Zorunluysa)',
        detail:
          'Neostigmin kaynaklı AV blok riskini ve rezidüel nöromusküler güçsüzlüğü tamamen ortadan kaldırır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kalp Yetmezliği & Aritmi İlaçları (Beta-Bloker, ACEi / ARB / ARNI, MRA — Sarkoglikanopati / FKRP / LMNA)',
        action: 'individualize',
        actionLabel: 'BETA-BLOKER DEVAM · ACEi / ARNI VE ANTİKOAGÜLANI KARDİYOLOJİYLE PLANLA',
        timing: 'Beta-bloker ameliyat sabahı kesilmez; ICD/CRT-D varsa cihaz kontrolü ve mıknatıs planı yapılır.',
        rationale: 'Malign ventriküler aritmi ve kalp yetmezliği dekompansasyonunu önler.',
      },
      {
        drugClass: 'Ev Tipi NIV (BiPAP) ve CoughAssist (MI-E — Özellikle FKRP / İleri LGMD)',
        action: 'continue',
        actionLabel: 'HASTANEYE GETİR — POST-OP ERKEN KULLANIM',
        timing: 'Ekstübasyon sonrası doğrudan hastanın kendi maskesiyle destek sağlanır.',
        rationale: 'Diyafram güçsüzlüğüne bağlı postoperatif hiperkapni ve atelektaziyi önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Güncel 12 Derivasyonlu EKG, Transtorasik EKO (Son 6–12 Ay) ve (FKRP / İleri LGMD’de) Oturur + Supin FVC Eksikliği',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — KARDİYOPULMONER TARAMAYI TAMAMLA',
      detail:
        'Özellikle LMNA, Sarkoglikanopati, FKRP ve alt tipi bilinmeyen LGMD’lerde sessiz KMP, iletim bloğu ve erken diyafram güçsüzlüğü dışlanmadan elektif indüksiyon yapılmaz.',
    },
    {
      condition: 'LMNA Laminopatide Yeni Yüksek Dereceli AV Blok / Sık Ventriküler Aritmi veya Dekompanse KMP',
      decision: 'defer',
      decisionLabel: 'KARDİYOLOJİ / ICD OPTİMİZASYONUNA DEK ERTELE',
      detail:
        'Yüksek ani kardiyak ölüm riski nedeniyle önce elektrofizyolojik değerlendirme tamamlanmalıdır.',
    },
    {
      condition: 'Akut Solunum Yolu Enfeksiyonu veya FVC < %50 Olup Post-Op NIV / YBÜ Hazırlığının Bulunmaması',
      decision: 'defer',
      decisionLabel: 'OPTİMİZE EDİP YBÜ / NIV PLANLANANA DEK ERTELE',
      detail:
        'Diyafram ve öksürük rezervi kısıtlı hastada solunum enfeksiyonu uzamış ventilasyonla sonuçlanır.',
    },
    {
      condition: 'Volatilsiz Cihaz, Güncel EKO/EKG/FVC ve Alt Tipe Uygun İzlem Planı Hazır Stabil LGMD',
      decision: 'proceed',
      decisionLabel: 'REJYONAL VEYA VOLATİLSİZ SAF TIVA İLE DEVAM',
      detail:
        'Süksinilkolin yasağı, aktif ısıtma, kısa turnike ve TOF/Sugammadeks protokolüyle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Mümkünse genetik tanı raporunu (ENMC alt tipi: LGMDR1 Kalpain, LGMDR2 Disferlin, LGMDR3–R6 Sarkoglikan, LGMDR9 FKRP, LMNA Laminopati, ANO5 vb.) doğrudan gör; alt tip bilinmiyorsa en yüksek riskli senaryoyu seç!',
        'Kardiyak belirtileri (çarpıntı, presenkop/senkop, efor dispnesi, ortopne, mevcut ICD/pacemaker) ve ailede ani ölüm öyküsünü sorgula.',
        'Solunum ve diyafram taraması: Sırtüstü yatınca nefes darlığı (ortopne — FKRP erken diyafram güçsüzlüğü!), sabah baş ağrısı (gece hiperkapnisi!), ev NIV kullanımı ve öksürük gücü.',
        'Efor sonrası koyu idrar / rabdomiyoliz atakları ve bazal kas gücü/skolyoz durumunu kaydet.',
      ],
      diagnosticsAndLabs: [
        'Zorunlu Kardiyak Tarama: 12 Derivasyonlu EKG (PR > 200 ms, QRS > 120 ms, AV blok, AF, PVK!) ve güncel Transtorasik EKO (LVEF, LV dilatasyonu, RV) — LMNA veya çarpıntı varsa 24 saat Holter.',
        'Solunum Taraması (Özellikle FKRP, Sarkoglikanopati, İleri veya Bilinmeyen LGMD): Oturur VE Supin FVC (supin > %20 düşüş = diyafram güçsüzlüğü!), PCF, oda havası SpO₂ (+ FVC < %50’de AKG).',
        'Laboratuvar: Bazal serum K⁺, bazal CK (referans!), kreatinin (ileri kas kaybında yalancı düşük çıkabilir → şüphede Cystatin C!), hemogram ve koagülasyon.',
      ],
      optimizationAndConsults: [
        'Kardiyoloji / Göğüs Hastalıkları Koordinasyonu: LMNA/Sarkoglikanopati/FKRP’de kardiyak ve CIED (ICD/pacemaker) planı; FVC < %50 veya gece hipoventilasyonunda post-op NIV + YBÜ yatağı.',
        'Anestezi Cihazı Hazırlığı: Sarkoglikanopati, FKRP, LMNA veya alt tipi bilinmeyen her LGMD’de vaporizatörleri çıkar, yeni devre + aktif karbon filtresi tak (0 ppm volatil hazırlığı!).',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih (Uygun Cerrahilerde): Frenik sinirden uzak periferik sinir bloğu veya (ağır skolyoz/antikoagülan yoksa!) kademeli nöraksiyel anestezi + hafif TIVA sedasyonu.',
        'Genel Anestezi Gerektiğinde: Volatilsiz cihazda kardiyostabil SAF TIVA (Etomidat veya tasarruflu Propofol + Remifentanil ± Deksmedetomidin; mümkünse NMB’siz, zorunluysa düşük doz Roküronyum + TOF + Sugammadeks).',
      ],
      monitoringAndAccess: [
        'LMNA (PR > 200 / QRS > 120), dilate KMP (LVEF < %45), ICD/CRT-D veya büyük cerrahide indüksiyon öncesi invaziv arter + 5 derivasyonlu EKG + yapışık transkutanöz pacing / defibrilatör pedleri!',
        'Aktif ısıtma (ısıtıcı battaniye + sıvı ısıtıcı) + kor vücut ısısı monitörü (> 36,5 °C); uzun/büyük vakada idrar sondası (koyu idrar/miyoglobinüri!) ve seri AKG (K⁺, laktat, pH).',
      ],
      airwayManagement: [
        'Hava yolu çoğu LGMD’de normaldir; skolyoz veya boyun kontraktürü varsa video laringoskopi hazır bulundurulur.',
        'RSI gerekirse KESİNLİKLE Süksinilkolin KULLANMA → düşük–orta doz Roküronyum (+ Sugammadeks) veya derin Remifentanil + Etomidat/Propofol ile entübe et!',
      ],
      inductionAndMaintenance: [
        'Dilate KMP varsa kardiyostabil yavaş indüksiyon (Etomidat veya düşük doz Ketamin/yavaş titre Propofol + Remifentanil); hazır Noradrenalin/Dobutamin.',
        'Turnike Kullanılacaksa: Mümkünse turnikesiz; şartsa en düşük basınç ve kısa süre (< 60 dk) + açılırken K⁺/laktat/EKG takibi.',
        'Uzun TIVA (> 3–4 saat) boyunca Propofol < 4 mg/kg/sa tutulur ve 1–2 saatte bir K⁺/laktat/pH izlenir (PRIS ve AIR kontrolü).',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Akciğer koruyucu ventilasyon (VT 6–8 mL/kg PBW, PEEP 4–5 cmH₂O, normokapni); FKRP/diyafram güçsüzlüğünde supin pozisyonda bazal atelektaziyi önle.',
        'Pozisyonlama: Omuz ve kalça kuşağı eklem kontraktürleri zorlanmadan bol jel yastıklarla desteklenir.',
        'Sıvı Yönetimi: Hedefe yönelik övolemi (dilate KMP’de aşırı sıvıdan kaçın; rabdomiyoliz riskinde hipovolemiye izin verme).',
      ],
      emergenceAndExtubation: [
        'Normotermik (> 36,5 °C), titremesiz, kantitatif TOFR ≥ 0,95 (Sugammadeks ile — LMNA’da Neostigmin AV blok riski!) ve baş/gövde 30–45° yarı oturur pozisyonda (özellikle FKRP’de diyafram rahatlaması için!) ekstübe et.',
        'FVC < %50 veya gece NIV kullanan hastada doğrudan NIV’e ekstübasyon uygula.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'KMP (LVEF < %45), LMNA iletim bloğu, ICD, FKRP diyafram güçsüzlüğü (FVC < %50) veya uzun TIVA/turnike uygulanan hastalar en az 24 saat telemetri / ara YBÜ / YBÜ izleminde tutulur.',
        'İlk 24–48 saatte gecikmiş rabdomiyoliz açısından idrar rengi, kas ağrısı, K⁺ ve CK takip edilir.',
      ],
      analgesiaStrategy: [
        'Multimodal, opioid koruyucu analjezi: Parasetamol + frenik sinirden uzak rejyonal blok / yara infiltrasyonu + (KMP/böbrek uygunsa) NSAİİ; aşırı opioid özellikle FKRP’de hızlı hiperkapnik apne yapar!',
      ],
      delayedComplicationsAndResumeMeds: [
        'Kardiyak ilaçlar ve ev NIV desteği en erken güvenli zamanda sürdürülür; geçici olarak kapatılan ICD/CRT-D derlenme odasında yeniden aktive edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'lgmd-subtype-map',
      title: 'ENMC Genetik Alt Tip Haritası — Hangi LGMD’de Ne Öne Çıkar?',
      badge: 'Alt Tip Rehberi',
      tone: 'indigo',
      items: [
        'Sarkoglikanopatiler (LGMDR3–R6 · Eski 2C–2F): Distrofin kompleksi tutulumu → DMD/BMD ile AYNI yüksek AIR riski (volatil/Süks ✕!), dilate KMP ve skolyoz/solunum yetmezliği.',
        'FKRP (LGMDR9 · Eski 2I): Yürürken bile erken diyafram güçsüzlüğü (oturur → supin FVC > %20 düşüş!), %30–50 dilate KMP ve tekrarlayan rabdomiyoliz/miyoglobinüri.',
        'Laminopati (LMNA · Eski LGMD1B) & Desminopati: Hafif kas zayıflığında bile yüksek ani ölüm, tam AV blok, malign VT/VF ve dilate KMP → erken ICD / yapışık pacing pedleri!',
        'Kalpainopati (LGMDR1) · Disferlinopati (LGMDR2) · ANO5 (LGMDR12): Kardiyopulmoner risk görece düşük ama Süksinilkolin yine ✕, NMB dikkatli ve ANO5/Disferlinopatide efor/turnike rabdomiyolizine dikkat!',
        'Alt Tip Bilinmiyorsa Altın Kural: Hastayı daima yüksek riskli kabul et → volatilsiz cihaz + saf TIVA (veya rejyonal) + pre-op EKO + EKG + oturur/supin FVC!',
      ],
    },
    {
      id: 'lgmd-air-ryr1-regional',
      title: 'Volatilsiz Saf TIVA vs Rejyonal Önceliği ve Nadir RYR1-Miyopati Karışıklığı',
      badge: 'Güvenlik Şemsiyesi',
      tone: 'rose',
      items: [
        'Neden Volatilsiz Saf TIVA?: Sarkoglikanopati ve FKRP’de AIR (hiperkalemik rabdomiyoliz) riski vardır; üstelik klinik olarak LGMD benzeri proksimal güçsüzlük yapan bazı RYR1 mutasyonları gerçek Malign Hipertermi duyarlılığı taşır → volatilsiz cihaz + saf TIVA her iki riski tek hamlede sıfırlar!',
        'Rejyonal Avantajı: Uygun erişkin cerrahilerde frenik sinirden uzak periferik blok veya kademeli epidural en güvenli 1. seçenektir (bazal nörolojik muayene kaydedilerek!).',
      ],
    },
    {
      id: 'lgmd-fkrp-diaphragm',
      title: 'FKRP (LGMDR9) Erken Diyafram Yetmezliği ve Doğrudan NIV’e Ekstübasyon',
      badge: 'Solunum İncisi',
      tone: 'amber',
      items: [
        'Supin FVC Testi: Yürüyebilen FKRP hastasında ayakta/oturur FVC normal görünse bile sırtüstü yatınca diyafram yetersizliği ortaya çıkar (> %20 FVC düşüşü)!',
        'Yönetim: İnterskalen/supraklaviküler blok ✕ (frenik felç!), baş/gövde 30–45° yarı oturur ekstübasyon, TOFR ≥ 0,95 (Sugammadeks) ve FVC < %50 ise doğrudan NIV’e geçiş + CoughAssist!',
      ],
    },
    {
      id: 'lgmd-lmna-pregnancy',
      title: 'Laminopati (LMNA) Ani Ölüm / ICD Yönetimi ve Gebelikte LGMD',
      badge: 'Kardiyak & Obstetrik',
      tone: 'sky',
      items: [
        'LMNA Kardiyak Uyanıklığı: PR > 200 ms, QRS > 120 ms, sık PVK veya hafif LVEF düşüşü bile yüksek ani ölüm göstergesidir → indüksiyon öncesi yapışık pacing/defibrilatör pedleri ve Neostigmin yerine Sugammadeks!',
        'Gebelikte LGMD: Pelvik kuşak ve karın kaslarının güçsüzlüğü doğumun 2. evresini uzatabilir ve gebelikte geçici güç kaybı artışı görülebilir; erken kademeli epidural analjezi (bazal nörolojik kayıtla!) + yardımlı doğum ve (LMNA/FKRP/Sarkoglikanopatide) gebelik içi EKO + FVC takibi şarttır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut AIR / Hiperkalemik Arrest veya LMNA / KMP Malign Aritmi & Tam AV Blok',
    subtitle: 'Ani Geniş QRS / VF / Koyu İdrar (AIR) veya Laminopati Kaynaklı Ani Tam AV Blok / VT-VF',
    triggers: [
      'Süksinilkolin / volatil maruziyeti, uzun turnike veya yüksek doz Propofol PRIS kaynaklı akut hiperkalemik rabdomiyoliz (AIR)',
      'LMNA Laminopati / Sarkoglikanopati / FKRP zemininde ani tam AV blok, malign VT/VF veya dilate KMP kardiyojenik şoku',
    ],
    recognition: [
      'AIR / Hiperkalemik Arrest: Sivri T, geniş QRS, şoka dirençli VF/asistoli, acil AKG’de K⁺ > 6,5–8,0 mEq/L, laktik asidoz ve koyu kola rengi idrar (miyoglobinüri)!',
      'LMNA / KMP Kardiyak Krizi: Normal K⁺ ile birlikte ani tam AV blok (< 30/dk kaçış / asistoli) veya refrakter polimorfik/monomorfik VT/VF!',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİLERİ DERHAL KES VE KPR / DEFİBRİLASYON BAŞLAT: Volatil varsa kapat, FiO₂ %100 temiz devre/AMBU’ya geç, Propofol PRIS şüphesindeyse Propofol’ü durdur; VT/VF’de derhal defibrilasyon uygula!',
      '2. ACİL KAN GAZINDA HİPERKALEMİ (AIR) VARSA: IV Kalsiyum Klorür %10 1–2 g (veya Kalsiyum Glukonat %10 30 mL) yavaş puşe + 10 Ü Regüler İnsülin + %50 Dekstroz 50 mL IV + Sodyum Bikarbonat 50–100 mEq IV + nebülize Salbutamol + hiperventilasyon (gerçek RYR1 MH şüphesi — hızlı EtCO₂ fırlaması + rijidite + hipertermi — varsa eş zamanlı Dantrolen 2,5 mg/kg IV de ekle!).',
      '3. LMNA ANİ TAM AV BLOK / ASİSTOLİDE: Önceden yapışık pedlerle DERHAL TRANSKUTANÖZ PACİNG başlat, gerekirse KPR + Adrenalin/İzoproterenol ve acil geçici transvenöz pacemaker için kardiyolojiyi çağır!',
      '4. REFRAKTER ARRESTTE ECPR & ROSC SONRASI YBÜ: Erken ECPR (V-A ECMO) aktive et; ROSC sonrası potasyumsuz sıvılarla yüksek idrar çıkışı (miyoglobinüri koruması!) ve YBÜ transferi yap.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler / VF Arrest Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Genetik ENMC alt tipi (Sarkoglikanopati R3–R6, FKRP R9, LMNA Laminopati, Kalpain R1, Disferlin R2?) öğrenildi; bilinmiyorsa en yüksek risk protokolü seçildi.',
    'Süksinilkolin KESİNLİKLE yasaklandı; Sarkoglikanopati / FKRP / LMNA veya bilinmeyen alt tipte vaporizatörler çıkarılıp aktif karbon filtreli volatilsiz cihaz hazırlandı.',
    'Güncel 12 derivasyonlu EKG (LMNA PR/QRS/aritmi!) ve Transtorasik EKO (Sarkoglikanopati/FKRP/LMNA dilate KMP!) görüldü; iletim riskinde yapışık pacing/defibrilatör pedleri hazır.',
    'FKRP veya ileri LGMD’de oturur + supin FVC kontrol edildi; FVC < %50 ise hastanın ev NIV/CoughAssist cihazı ve YBÜ yatağı organize edildi.',
    'Uygun vakada frenik sinirden uzak rejyonal/nöraksiyel anestezi 1. seçenek olarak değerlendirildi (bazal nörolojik kayıtla!); GA’da kardiyostabil saf TIVA planlandı.',
    'NMB’siz teknik veya zorunluysa düşük doz Roküronyum + kantitatif TOF + Sugammadeks hazırlandı (LMNA’da Neostigmin ✕!).',
    'Aktif ısıtma (> 36,5 °C), titreme önleme, kısa turnike süresi (< 60 dk) ve post-op ilk 24–48 saat idrar rengi / K⁺ / CK izlemi planlandı.',
  ],
  contextualLinks: [
    {
      label: 'Duchenne Musküler Distrofi — DMD (Sarkoglikanopati AIR Karşılaştırması)',
      href: '#arac=comorbidities&sub=duchenne-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Becker Musküler Distrofi — BMD (Kardiyak Paradoks & Rejyonal)',
      href: '#arac=comorbidities&sub=becker-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Miyotonik Distrofi — DM1 / DM2 (İletim Bloğu & Pacing)',
      href: '#arac=comorbidities&sub=myotonic-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Fasiyoskapulohumeral MD — FSHD (ORPHA:269 · Volatil & TOF Farkı)',
      href: '#arac=comorbidities&sub=facioscapulohumeral-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Distal Kas Distrofisi — DD (ORPHA:599 · Miyoshi / DES / Ters TOF)',
      href: '#arac=comorbidities&sub=distal-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Emery-Dreifuss Musküler Distrofi — EDMD (ORPHA:261 · Ortak LMNA Laminopati, Atriyal Standstill & Rijit Boyun)',
      href: '#arac=comorbidities&sub=emery-dreifuss-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'CIED — Kalp Pili / ICD / CRT-D (LMNA Laminopati Yönetimi)',
      href: '#arac=comorbidities&sub=cardiac-implantable-electronic-devices',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Malign Aritmiler / VF Arrest — Acil Protokol',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil Kriz',
    },
    {
      label: 'Malign Hipertermi Acil Protokolü (AIR vs RYR1 MH Ayrımı)',
      href: '#arac=emergencies&sub=mh',
      badge: 'Acil Kriz',
    },
    {
      label: 'Preoperatif Kardiyak Risk Değerlendirmesi',
      href: '#arac=preop&sub=mace',
      badge: 'Pre-op Modül',
    },
    {
      label: 'Preoperatif Pulmoner Risk & SFT Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-op Modül',
    },
    {
      label: 'Roküronyum (Düşük Doz Titrasyon)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks (LMNA’da Neostigminsiz Güvenli Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Straub V, Murphy A, Udd B; LGMD workshop study group. 229th ENMC international workshop: Limb girdle muscular dystrophies — Nomenclature and reformed classification. Neuromuscul Disord. 2018;28(8):702-710.',
      type: 'guideline',
      note: 'Güncel ENMC LGMDD / LGMDR genetik alt tip sınıflaması (LGMDR1 Kalpain, R2 Disferlin, R3–R6 Sarkoglikan, R9 FKRP).',
    },
    {
      citation:
        'Narayanaswami P, Weiss M, Selcen D, et al. Evidence-based guideline summary: Diagnosis and treatment of limb-girdle and distal dystrophies (AAN). Neurology. 2014;83(16):1453-1463 & Feingold B, et al. AHA Neuromuscular Cardiomyopathy Statement. Circulation. 2017.',
      type: 'guideline',
      note: 'Alt tipe özgü kardiyak (LMNA, Sarkoglikanopati, FKRP) ve erken solunumsal/diyafram tarama önerileri.',
    },
    {
      citation:
        'Orphanet (ORPHA:263) & OrphanAnesthesia — Anaesthesia recommendations for Limb-girdle muscular dystrophies.',
      type: 'orphan',
      note: 'Süksinilkolin mutlak yasağı, bilinmeyen alt tipte volatilsiz saf TIVA (AIR + RYR1 koruması), rejyonal önceliği, FKRP supin FVC ve LMNA pacing güvenliği.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Limb-Girdle Muscular Dystrophies & Myopathies.',
      type: 'textbook',
      note: 'Non-depolarizan NMB duyarlılığı, rabdomiyoliz önleme ve obstetrik LGMD yönetimi.',
    },
  ],
};
