import { ComorbidityDefinition } from '../../types/comorbidities';

export const alpha1AntitrypsinDeficiency: ComorbidityDefinition = {
  id: 'alpha1-antitrypsin-deficiency',
  name: 'Alfa-1 Antitripsin Eksikliği — AATD (Bazal Panlobüler Amfizem, Dev Bül / N₂O Yasağı, Siroz & AAT Augmentasyon)',
  englishName: 'Alpha-1 Antitrypsin Deficiency',
  shortCode: 'Alfa-1 Antitripsin (AATD)',
  category: 'hepatobilier_gis',
  categoryName: 'Hepatobilier & GİS',
  secondaryCategories: ['solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:60',
  aliases: [
    'Alpha-1 Antitrypsin Deficiency',
    'α1-Antitrypsin Deficiency',
    'Alfa-1 Antitripsin Eksikliği',
    'AATD',
    'AAT Eksikliği',
    'SERPINA1',
    'PiZZ',
    'PiSZ',
    'Panlobüler Amfizem',
    'Prolastin',
    'ORPHA:60',
  ],
  tags: [
    {
      label: 'Çift Organ Hastalığı (PiZZ): Genç Yaşta Bazal Panlobüler Amfizem / Dev Bül + Progresif Karaciğer Sirozu!',
      tone: 'rose',
    },
    {
      label: 'N₂O (Azot Protoksit) MUTLAK ✕ (Bül Rüptürü → Tansiyon Pnömotoraks!) · Uzun Ekspiryum (I:E 1:3–1:4) & Düşük Pplato!',
      tone: 'amber',
    },
    {
      label: 'Pre-Op Çift Tarama: SFT (FEV₁/DLCO) + Toraks BT (Bül!) + Karaciğer/Siroz (LFT/INR/Trombosit) + ANCA Vaskülit!',
      tone: 'indigo',
    },
    {
      label: 'Rejyonal Öncelik (Koagülasyon Uygunsa · İnterskalen ✕!) · Sevofluran · IV AAT Augmentasyon · ORPHA:60 · OrphanAnesthesia',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia · ATS/ERS · GOLD 2024 · Orphanet (ORPHA:60) · Stoelting’s 8e',
  summary:
    'Alfa-1 Antitripsin Eksikliği (AATD — ORPHA:60), SERPINA1 gen mutasyonuna (en ağır PiZZ) bağlı olarak nötrofil elastazın inhibe edilememesiyle erken başlangıçlı bazal panlobüler amfizem/dev büllere ve yanlış katlanmış Z-protein polimerlerinin hepatositlerde birikmesiyle kronik karaciğer hastalığı ve siroza yol açan otozomal kodominant bir çift organ hastalığıdır. Perioperatif anestezi yönetimi hem bül rüptürü/oto-PEEP/tansiyon pnömotoraks korumasına (N₂O mutlak yasağı, akciğer koruyucu uzun ekspiryumlu ventilasyon) hem de eşlikçi gizli siroz/koagülopati taramasına dayanır.',
  redFlagBanner: {
    title: 'Alfa-1 Antitripsin Eksikliğinde (AATD · ORPHA:60) 5 Kritik Anestezi Tuzağı',
    message:
      '1) Azot protoksit (N₂O) mutlak yasağı ve dev bül rüptürü: AATD’de alt loblarda belirgin panlobüler amfizem ve dev büller sıktır; N₂O bül içine difüze olarak ani bül rüptürü ve tansiyon pnömotoraks tetikler, bu nedenle N₂O kesinlikle kullanılmaz. 2) Oto-PEEP, dinamik hiperinflasyon ve barotravma: Pozitif basınçlı ventilasyonda yüksek tidal hacim veya kısa ekspiryum süresi hava hapsi, oto-PEEP, hemodinamik kollaps ve pnömotoraks oluşturur; düşük Vt (6–8 mL/kg PBW), düşük solunum hızı (10–12/dk), uzun ekspiryum (I:E 1:3–1:4) ve Pplato < 28–30 cmH₂O hedeflenir. 3) Gizli çift organ (karaciğer + akciğer) tuzağı: Akciğer bulgusuyla gelen PiZZ hastasında sessiz karaciğer sirozu/portal HT, sirozla gelen hastada ise ağır amfizem/bronşektazi bulunabilir; her hastada hem SFT/toraks BT hem LFT/INR/trombosit/Child-Pugh taranır. 4) Rejyonal anestezi önceliği ve frenik sinir sınırı: Koagülasyon normalse nöraksiyel veya distal periferik blok genel anestezi/barotravma riskini ortadan kaldırır; ancak ağır amfizemde frenik siniri bloke eden interskalen/supraklaviküler blok ve yüksek torasik motor blok akut solunum yetmezliği yapar. 5) IgA eksikliği ve ekstrapulmoner eşlikçiler: Haftalık IV AAT augmentasyon (Prolastin®/Respreeza®) alan hastalarda IgA eksikliği varsa anafilaksi riski unutulmaz; ayrıca c-ANCA (PR3) ilişkili vaskülit (hava yolu/böbrek!) ve nekrotizan pannikülit eşlikçisi sorgulanır.',
  },
  cockpitHighlights: [
    {
      label: 'Bül & Pnömotoraks',
      value: 'N₂O MUTLAK ✕ · Pplato < 28',
      detail: 'Bazal panlobüler amfizem + dev büller! N₂O bülleri şişirip tansiyon pnömotoraks yapar; düşük Vt + I:E 1:3–1:4 + düşük PEEP!',
      tone: 'rose',
    },
    {
      label: 'Çift Organ Tarama',
      value: 'SFT/BT + Karaciğer/INR!',
      detail: 'PiZZ hem ağır KOAH/bronşektazi hem siroz/HCC yapar (PiNull yalnızca akciğer!). İki sistemi de ameliyat öncesi değerlendir!',
      tone: 'amber',
    },
    {
      label: 'Rejyonal & İlaçlar',
      value: 'Rejyonal ✓ (İnterskalen ✕) · Sevofluran',
      detail: 'INR uygunsa rejyonal/LMA mekanik ventilasyonu önler! Genelde bronkodilatör + hepatik güvenli Sevofluran + Remifentanil + Sisatrakuryum!',
      tone: 'indigo',
    },
    {
      label: 'AAT & Ekstraorgan',
      value: 'IV AAT Devam · ANCA Vaskülit',
      detail: 'Haftalık IV AAT augmentasyonu ve inhale LAMA/LABA sürdürülür; c-ANCA vaskülit (subglottik darlık/GN) ve IgA anafilaksisi sorgulanır!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'İki Ayrı Moleküler Mekanizma (Akciğerde Kayıp · Karaciğerde Toksik Birikim): Normalde karaciğerde üretilen AAT, akciğerde nötrofil elastazı nötralize eder. PiZZ genotipinde (%95 ağır olgu) yanlış katlanmış Z-protein polimerleri hepatosit ER’sinde hapsolur → (1) Karaciğerde “toksik kazanım” (neonatal kolestaz, kronik hepatit, siroz, portal HT, HCC); (2) Akciğerde “fonksiyon kaybı” (serum AAT < 11 µM / < 57 mg/dL → elastin yıkımı, genç yaşta alt lob baskın panlobüler amfizem, dev büller ve bronşektazi!). Buna karşılık nadir PiNull genotipinde hiç protein sentezlenmediği için yalnız ağır amfizem görülür, karaciğer sağlam kalır.',
    'Akciğer Mekaniği & Tansiyon Pnömotoraks Riski: Elastik geri çekilme (elastic recoil) kaybı nedeniyle küçük hava yolları ekspiryumda erken kapanır → belirgin hava hapsi, oto-PEEP, artmış ölü boşluk ve hiperkapni eğilimi. İnce duvarlı amfizematöz büller N₂O difüzyonuna veya yüksek hava yolu tepe/plato basınçlarına (entübasyon/öksürme/laparoskopi!) maruz kalırsa ani tansiyon pnömotoraks ve kardiyovasküler kollaps gelişir.',
    'Eşlikçi Karaciğer Sirozu & İlaç Kinetiği: İleri PiZZ erişkinlerin %10–30’unda klinik veya subklinik karaciğer fibrozisi/sirozu bulunur (Child-Pugh, MELD, rebalanced hemostaz/ROTEM, NSAİİ/BZD yasağı ve hepatik atılımlı NMB uzaması!).',
    'Ekstrapulmoner Tutulum (c-ANCA Vaskülit & Pannikülit): AATD hastalarında PR3/c-ANCA pozitif granülomatozis polianjiit (GPA — subglottik darlık, alveoler hemoraji, glomerülonefrit!) ve nekrotizan pannikülit sıklığı genel popülasyondan anlamlı yüksektir.',
  ],
  severityClassification: {
    title: 'Alfa-1 Antitripsin Eksikliği (AATD) Fenotipleri ve Perioperatif Risk Evrelemesi',
    rows: [
      {
        stage: 'Taşıyıcı / Hafif Genotip (PiMZ · PiMS — Sigara İçmeyen)',
        criteria:
          'Serum AAT düzeyi koruyucu eşiğin (> 11 µM) üzerinde; normal SFT ve normal karaciğer fonksiyonu.',
        anestheticImplication:
          'Düşük risk; standart preoperatif değerlendirme yeterlidir (ancak sigara/alkol öyküsü varsa KOAH veya karaciğer fibrozisi taranır).',
      },
      {
        stage: 'Pulmoner Baskın Ağır AATD (PiZZ / PiSZ / PiNull — Panlobüler Amfizem / Bronşektazi)',
        criteria:
          'FEV₁ < %50–60, düşük DLCO, alt lob bülleri, kronik hipoksemi/hiperkapni, haftalık IV AAT augmentasyonu, olası kor pulmonale.',
        anestheticImplication:
          'N₂O MUTLAK ✕! Rejyonal öncelik (interskalen ✕!); genel anestezide Sevofluran, düşük Vt, I:E 1:3–1:4, Pplato < 28, derin ekstübasyon/bronkodilatör ve post-op NIV/HDU!',
      },
      {
        stage: 'Hepatik Baskın / Sirotik AATD (PiZZ — Çocuk veya Erişkin Siroz / Portal HT)',
        criteria:
          'Yüksek transaminaz/bilirubin/INR, trombositopeni, asit, varis, Child-Pugh B–C (karaciğer nakli adayı!).',
        anestheticImplication:
          'Tam siroz protokolü (Child-Pugh/MELD/VOCAL-Penn, ROTEM, NSAİİ/BZD ✕, Sisatrakuryum/Remifentanil) + eşzamanlı gizli amfizem/bül taraması!',
      },
      {
        stage: 'Kombine Çift Organ Tutulumu (Ağır Amfizem + Dekompanse Siroz) veya ANCA Vaskülit',
        criteria:
          'Hem FEV₁ < %50 / dev bül hem Child-Pugh B–C siroz (veya eşlikçi GPA/subglottik darlık/renal tutulum).',
        anestheticImplication:
          'EN YÜKSEK RİSK! Elektif majör cerrahide multidisipliner (Göğüs + Hepatoloji) karar; invaziv arter, ROTEM, sıfır barotravma, göğüs tüpü hazır ve zorunlu YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'N₂O (Azot Protoksit) MUTLAK ✕ — Dev Bül Rüptürü & Tansiyon Pnömotoraks Koruması!',
      content:
        'AATD’nin imzası olan bazal panlobüler amfizem ve ince duvarlı büllerde N₂O kapalı hava boşluklarına hızla difüze olarak bül hacmini büyütür ve ani tansiyon pnömotoraksa yol açar. O₂/Hava karışımı zorunludur; laparoskopik cerrahide düşük insuflasyon basıncı (≤ 10–12 mmHg) ve ani tepe basıncı artışı/hipotansiyon gelişirse derhal yatak başı akciğer USG (lung sliding kaybı!) ve iğne/tüp dekompresyonu hazır tutulur.',
    },
    {
      number: 2,
      title: 'Oto-PEEP & Dinamik Hiperinflasyon Korumalı Ventilasyon (Uzun Ekspiryum I:E 1:3–1:4!)',
      content:
        'Hava hapsini ve barotravmayı önlemek için düşük tidal hacim (6–8 mL/kg PBW), düşük solunum hızı (10–12/dk), uzun ekspiryum süresi (I:E 1:3–1:4 — akım-zaman eğrisinde ekspiryum sıfıra inmeden yeni nefes başlamamalı!), düşük plato basıncı (< 28–30 cmH₂O), mütevazı PEEP (≤ 5 cmH₂O) ve kronik hiperkapnik hastada bazal PaCO₂’yi koruyan permisif hiperkapni uygulanır.',
    },
    {
      number: 3,
      title: 'Çift Organ Preoperatif Değerlendirme — Akciğeri Görürken Karaciğeri (ve Tersini!) Asla Atlama!',
      content:
        'PiZZ genotipli her hastada (solunum şikayetiyle gelse bile!) AST/ALT, bilirubin, albümin, INR, trombosit ve gerekirse karaciğer USG/elastografi; sirozla gelen her hastada ise SFT (FEV₁/DLCO), bazal AKG, toraks BT (dev bül/bronşektazi!) ve sağ kalp/pulmoner HT için TTE değerlendirilir.',
    },
    {
      number: 4,
      title: 'Rejyonal Anestezi Önceliği (Koagülasyon Normalse!) — Ancak İnterskalen Blok ✕!',
      content:
        'Siroz/koagülopati yoksa rejyonal veya nöroaksiyel anestezi pozitif basınçlı ventilasyonu, bronkospazmı ve bül rüptürünü tamamen önlediği için en güvenli seçenektir. Ancak ağır amfizemde ipsilateral frenik siniri felç eden interskalen/supraklaviküler bloktan ve interkostal kasları zayıflatan yüksek torasik motor bloktan kesinlikle kaçınılır.',
    },
    {
      number: 5,
      title: 'Bronkodilatör + Hepatik Güvenli Genel Anestezi: Sevofluran + Remifentanil + Sisatrakuryum',
      content:
        'Preoperatif tüm inhale bronkodilatörler (LAMA/LABA/SABA ± ICS) sürdürülür. Genel anestezide güçlü bronkodilatör ve hepatik kan akımı koruyucu Sevofluran, organ bağımsız Remifentanil ve histamin salmayan Hoffman eliminasyonlu Sisatrakuryum (veya Rokuronyum + Sugammadeks) altın standarttır; histamin salgılatan Atrakuryum/Mivakuryum/Morfin ve (siroz varsa) NSAİİ/BZD’den kaçınılır.',
    },
    {
      number: 6,
      title: 'Haftalık IV AAT Augmentasyonu, IgA Eksikliği & Post-Op Solunum Koruması',
      content:
        'Haftalık IV insan AAT (Prolastin®/Respreeza®) tedavisi perioperatif aksatılmaz (kan ürünlerine/IgA eksikliğine bağlı anafilaksi öyküsü sorgulanır!). Postoperatif opioid-sparing analjezi, erken nebülize bronkodilatör, solunum fizyoterapisi ve gerekirse düşük basınçlı NIV/HFNC ile atelektazi ve hiperkapnik yetmezlik önlenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Hava Yolu Basıncı & Ekspiryum (Bül & Oto-PEEP Koruması)',
      direction: 'down',
      target: 'Pplato < 28–30 cmH₂O · I:E 1:3–1:4 · PEEP ≤ 5 cmH₂O · N₂O ✕',
      rationale: 'Yüksek basınç ve hava hapsi hem dev bül rüptürüne (tansiyon pnömotoraks) hem venöz dönüş çöküşüne yol açar.',
    },
    {
      parameter: 'Oksijenasyon & Bazal PaCO₂ (KOAH / Kor Pulmonale)',
      direction: 'stable',
      target: 'SpO₂ %88–92 (Kronik Hiperkapnikte Aşırı O₂ ✕) · PaCO₂ Bazalde · pH ≥ 7,30',
      rationale: 'Kronik CO₂ retansiyonunda aşırı oksijen V/Q uyumsuzluğunu ve hiperkapniyi artırır; hipoksi/asidoz ise PVR’yi yükselterek sağ kalbi zorlar.',
    },
    {
      parameter: 'Hepatik Perfüzyon & Hemostaz (Siroz Eşlikçisinde)',
      direction: 'stable',
      target: 'OAB ≥ 65–70 mmHg · Siroz Varsa ROTEM Kılavuzlu Hemostaz · NSAİİ / BZD ✕',
      rationale: 'Eşlikçi PiZZ sirozunda hipotansiyon ve nefrotoksikler ACLF/HRS-AKI tetikler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O — Tüm Amfizematöz / Büllöz AATD Hastalarında!)',
        detail: 'Amfizematöz büllerin içine hızla difüze olarak bül rüptürü ve fatal tansiyon pnömotoraks oluşturur.',
        alternative: 'O₂/Hava ile Sevofluran veya Propofol/Remifentanil TIVA',
      },
      {
        agent: 'İnterskalen / Supraklaviküler Blok & Yüksek Torasik Motor Blok (Ağır Amfizemde!)',
        detail: 'Frenik sinir veya interkostal kas paralizisi sınırda solunum rezervini akut solunum yetmezliğine sokar.',
        alternative: 'Frenik koruyucu aksiller/distal blok, düşük seviye lumbar epidural veya bül koruyucu genel anestezi',
      },
      {
        agent: 'Histamin Salgılatıcılar (Atrakuryum, Mivakuryum, Morfin) & Non-Selektif β-Blokerler (Ağır Obstrüktif KOAH’ta)',
        detail: 'Bronkospazm ve dinamik hiperinflasyonu tetikler (siroz varsa ayrıca NSAİİ ve benzodiazepinler yasaktır!).',
        alternative: 'Sisatrakuryum veya Rokuronyum + Sugammadeks; Remifentanil / Fentanil; gerekirse kardiyoselektif Esmolol',
      },
      {
        agent: 'Hızlı Artırılan Desfluran (Reaktif Hava Yolu / Bronşektazide)',
        detail: 'Hava yolu iritasyonuyla şiddetli öksürük, laringospazm ve bül rüptürüne yol açan tepe basınç sıçraması yapabilir.',
        alternative: 'Bronkodilatör ve hava yolu dostu Sevofluran',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz Opioidler & Benzodiazepinler',
        detail: 'Hem kronik hiperkapnik solunum dürtüsünü baskılar hem eşlikçi sirozda hepatik ensefalopati tetikler.',
        alternative: 'Opioid-sparing multimodal analjezi (rejyonal blok + kısa süreli düşük doz Parasetamol + Remifentanil)',
      },
      {
        agent: 'Laparoskopik CO₂ Pnömoperitonyumu',
        detail: 'Yüksek karın içi basıncı ve CO₂ emilimi ağır amfizemde Pplato’yu ve hiperkapniyi hızla artırır.',
        alternative: 'Düşük insuflasyon basıncı (≤ 10–12 mmHg), uzun ekspiryumlu ventilasyon ve seri AKG takibi',
      },
    ],
    preferred: [
      {
        agent: 'USG Distal Periferik Blok / Düşük Seviye Nöraksiyel Anestezi (INR & Trombosit Uygunsa)',
        detail: 'Pozitif basınçlı ventilasyon ve barotravma riskini tamamen ortadan kaldırır.',
      },
      {
        agent: 'Sevofluran (O₂/Hava) + Remifentanil + Sisatrakuryum (veya Rokuronyum + Sugammadeks)',
        detail: 'Hem bronkodilatör hem hepatik güvenli, histamin salmayan ve hızlı derlenen ideal genel anestezi kombinasyonudur.',
      },
      {
        agent: 'Pre-Op Nebülize Salbutamol + İpratropium & Akciğer Koruyucu Uzun Ekspiryumlu Ventilasyon',
        detail: 'Hava yolu direncini ve oto-PEEP’i en aza indirir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'İnhale Bronkodilatörler (LAMA / LABA / SABA ± ICS)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM (+ İNDÜKSİYON ÖNCESİ NEBÜL!)',
        timing: 'Sabah dozları alınır; obstrüktif hastada indüksiyon öncesi kısa etkili bronkodilatör uygulanır',
        rationale: 'İntraoperatif bronkospazm ve oto-PEEP’i önler.',
      },
      {
        drugClass: 'Haftalık IV İnsan AAT Augmentasyon Tedavisi (Prolastin® / Respreeza®)',
        action: 'continue',
        actionLabel: 'PERİOPERATİF PROGRAMINA UYGUN DEVAM (IgA EKSİKLİĞİ ANAFİLAKSİSİNE DİKKAT!)',
        timing: 'Rutin haftalık infüzyon takvimi sürdürülür; IgA eksikliği/anti-IgA antikoru öyküsü sorgulanır',
        rationale: 'Cerrahi inflamasyon sırasında akciğer elastin yıkımını sınırlar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut KOAH/Bronşektazi Alevlenmesi (Pürülan Balgam, Yeni Bronkospazm), Dekompanse Child-Pugh C Siroz veya Tedavisiz Ağır Pulmoner Hipertansiyon',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Göğüs (Bronkodilatör/Antibiyotik/Steroid) & Hepatoloji Optimizasyonu',
      detail: 'Aktif bronşiyal enfeksiyon veya dekompanse sirozda perioperatif solunum yetmezliği ve pnömotoraks riski katlanır.',
    },
    {
      condition: 'Stabil AATD (SFT/BT + Karaciğer/Koagülasyon Değerlendirilmiş, Bronkodilatör Optimize, N₂O Dışlanmış)',
      decision: 'proceed',
      decisionLabel: 'N₂O Yasağı, Bül/Oto-PEEP Korumalı Ventilasyon veya Rejyonal Planla Devam',
      detail: 'OrphanAnesthesia AATD ilkeleriyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'AATD genotipi (PiZZ, PiSZ, PiNull), sigara öyküsü, dispne/efor kapasitesi (mMRC), balgam/bronşektazi, ev O₂/NIV, spontan pnömotoraks öyküsü, haftalık IV AAT kullanımı, karaciğer sirozu/asit/varis ve c-ANCA vaskülit (sinüzit, subglottik darlık, hematüri!) sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'SFT (FEV₁, FVC, DLCO), bazal AKG (kronik PaCO₂!), toraks BT / grafi (dev bül lokalizasyonu!), 12-derivasyon EKG + TTE (kor pulmonale/PoPH?), tam kan, AST/ALT, bilirubin, albümin, INR/fibrinojen ve karaciğer USG/elastografi.',
      ],
      optimizationAndConsults: [
        'Sigaranın kesilmesi, bronkodilatör optimizasyonu ve sekresyon temizliği; siroz varsa Hepatoloji (Child-Pugh/MELD/VOCAL-Penn) değerlendirmesi; postoperatif HDU/YBÜ ve NIV planlaması.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Koagülasyon uygunsa USG periferik blok (interskalen ✕!) veya düşük seviye nöroaksiyel blok önceliklidir. Genel anestezide O₂/Hava + Sevofluran + Remifentanil + Sisatrakuryum (N₂O MUTLAK ✕!).',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG, SpO₂, EtCO₂ (ekspiratuvar akım-zaman ve kapnogram eğimi!), tepe/plato basıncı, kantitatif TOF; ağır amfizem veya sirozda seri AKG (PaCO₂/pH) için invaziv arter hattı.',
      ],
      airwayManagement: [
        'Bronkospazm ve öksürüğü tetiklemeyen derin/yumuşak entübasyon (LMA uygunsa daha düşük hava yolu basıncı!); c-ANCA/GPA eşlikçisinde subglottik darlık için küçük ETT hazır.',
      ],
      inductionAndMaintenance: [
        'N₂O kesinlikle kapalı; Sevofluran idamesi; oto-PEEP/hipotansiyon gelişirse derhal ventilatörü ayırıp pasif ekshalasyon sağla!',
      ],
      ventilationFluidPosition: [
        'Vt 6–8 mL/kg PBW, RR 10–12/dk, I:E 1:3–1:4, Pplato < 28–30 cmH₂O, PEEP ≤ 5 cmH₂O; aşırı sıvı yükünden kaçınma; aktif normotermi.',
      ],
      emergenceAndExtubation: [
        'TOF ≥ 0,95 (Sugammadeks!), bronkodilatör desteği ve öksürüksüz/ıkınmasız (bül rüptürü ✕!) yumuşak ekstübasyon; ağır KOAH’ta doğrudan NIV/HFNC üzerine geçiş.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'FEV₁ < %50, kronik hiperkapni, dev bül veya Child-Pugh B–C sirozu olan hastalar ilk 24 saat HDU/YBÜ’de sürekli SpO₂/kapnografi/AKG altında izlenir.',
      ],
      analgesiaStrategy: [
        'Opioid-sparing multimodal analjezi (rejyonal/infiltrasyon + kısa süreli düşük doz Parasetamol; siroz yoksa NSAİİ; ağır solunumda uzun opioid ve BZD ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif ani dispne, tek taraflı göğüs ağrısı veya hipokside geç bül rüptürü / pnömotoraks derhal yatak başı USG/grafi ile dışlanır; inhale bronkodilatörler ve haftalık IV AAT kesintisiz sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'aatd-pizz-vs-pinull-and-auto-peep',
      title: 'İki Klinik İnci: Genotip (PiZZ vs PiNull) Farkı & İntraoperatif Oto-PEEP Hipotansiyonu',
      badge: 'Genotip & Oto-PEEP',
      tone: 'indigo',
      items: [
        'PiZZ vs PiNull Farkı: PiZZ hastalarında yanlış katlanmış protein karaciğerde biriktiği için hem akciğer hem karaciğer (siroz/HCC) tutulur; buna karşılık PiNull hastalarında hiç AAT üretilmediğinden karaciğer tamamen normaldir ama amfizem çok erken ve şiddetli seyreder!',
        '“Devre Ayırma Testi” (Oto-PEEP Hipotansiyonu): AATD hastasında entübasyon sonrası ani açıklanamayan hipotansiyon + yüksek tepe basıncı gelişirse iki nedeni hemen ayır: (1) Dinamik hiperinflasyon / oto-PEEP (tüpü 10–15 sn devreden ayırıp göğsün boşalmasına izin verdiğinde tansiyon hızla yükselir!); (2) Dev bül rüptürü / tansiyon pnömotoraks (tek taraflı solunum sesi ve USG lung sliding kaybı → derhal iğne/tüp dekompresyon!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'AATD’de İntraoperatif Tansiyon Pnömotoraks (Dev Bül Rüptürü) vs Şiddetli Oto-PEEP Hipotansiyonu Kurtarma',
    subtitle: 'Yükselen Hava Yolu Basıncı + Ani Hipotansiyon / Desatürasyonda İlk 60 Saniye',
    triggers: [
      'Yanlışlıkla N₂O açılması veya yüksek Pplato / öksürme ile dev amfizematöz bül rüptürü',
      'Yüksek solunum hızı / kısa ekspiryum süresiyle ağır oto-PEEP ve dinamik hiperinflasyon',
      'Şiddetli bronkospazm (histamin salgılatıcı ilaç / yüzeyel anestezi)',
    ],
    recognition: [
      'Ani yükselen tepe/plato basıncı (> 35 cmH₂O), derin hipotansiyon, düşen SpO₂ ve EtCO₂; pnömotoraksta tek taraflı solunum sesi kaybı, trakeal sapma ve USG’de lung sliding yokluğu.',
    ],
    immediateSteps: [
      '1. İLK 10 SANİYE — N₂O’YU KAPAT, %100 O₂ & DEVRE AYIRMA TESTİ: Varsa N₂O’yu derhal kapat, solunum devresini 10–15 saniye ayırarak hapsolmuş havanın pasif boşalmasını sağla (oto-PEEP kaynaklıysa tansiyon saniyeler içinde toparlar → ardından RR 8–10/dk, I:E 1:4’e çek!).',
      '2. TANSİYON PNÖMOTORAKS ŞÜPHESİ SÜRÜYORSA: Tek taraflı solunum sesi kaybı ve USG’de lung sliding yokluğu varsa (grafi beklemeden!) etkilenen taraftan 4.–5. interkostal aralık ön/orta aksiller hattan (veya 2. İKA midklaviküler) acil iğne dekompresyonu → hemen ardından tüp torakostomi uygula!',
      '3. BRONKOSPAZM EŞLİK EDİYORSA: Sevofluran’ı derinleştir, endotrakeal tüpten Salbutamol + İpratropium, gerekirse IV Magnezyum (2 g) ve düşük titre IV Adrenalin (10–20 µg) uygula.',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=pneumothorax',
    portalEmergencyLabel: 'Pnömotoraks & Tansiyon Dekompresyon Protokolünü Aç',
  },
  quickChecklist: [
    'AATD genotipi (PiZZ/PiSZ/PiNull), SFT (FEV₁/DLCO), toraks BT (dev bül!), bazal AKG ve eşlikçi karaciğer/siroz (LFT, INR, trombosit) değerlendirildi',
    'N₂O (Azot Protoksit) kesinlikle dışlandı; bül rüptürüne karşı acil iğne/tüp dekompresyon ekipmanı hazırlandı',
    'Koagülasyon normalse rejyonal anestezi (interskalen ✕!) önceliklendirildi; genel anestezide Sevofluran + Remifentanil + Sisatrakuryum seçildi',
    'Oto-PEEP korumalı ventilasyon (Vt 6–8 mL/kg PBW, RR 10–12, I:E 1:3–1:4, Pplato < 28, PEEP ≤ 5) ve pre-op bronkodilatör uygulandı',
    'Haftalık IV AAT augmentasyonu ve (siroz varsa) ROTEM/NSAİİ yasağı ile post-op NIV/HDU izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'KOAH (Oto-PEEP, Dinamik Hiperinflasyon & Kronik Hiperkapni Yönetimi)',
      href: '#arac=comorbidities&sub=copd',
      badge: 'Solunum',
    },
    {
      label: 'Pnömotoraks (Bül Rüptürü, N₂O Yasağı & Acil Tansiyon Dekompresyonu)',
      href: '#arac=comorbidities&sub=pneumothorax',
      badge: 'Solunum',
    },
    {
      label: 'Siroz ve Portal Hipertansiyon (PiZZ Karaciğer Sirozu & ROTEM Yönetimi)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Sugammadeks Protokolü (Histamin Salmadan & Öksürüksüz TOF ≥ 0,95 Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia — Anaesthesia Recommendations for Patients Suffering from Alpha-1 Antitrypsin Deficiency (ORPHA:60; DGAI).',
      type: 'orphan',
      note: 'N₂O yasağı, dev bül ve oto-PEEP korumalı ventilasyon, çift organ (akciğer + karaciğer) preoperatif taraması, rejyonal öncelik ve IV AAT augmentasyonu.',
    },
    {
      citation:
        'Miravitlles M, Dirksen A, Ferrarotti I, et al. European Respiratory Society Statement: Diagnosis and Treatment of Pulmonary Disease in α1-Antitrypsin Deficiency. Eur Respir J. 2017;50(5):1700610 & GOLD 2024.',
      type: 'guideline',
      note: 'PiZZ/PiSZ/PiNull fenotipleri, bazal panlobüler amfizem, bronşektazi ve haftalık IV AAT augmentasyon tedavisi ilkeleri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Alpha-1 Antitrypsin Deficiency.',
      type: 'textbook',
      note: 'Solunum/karaciğer kombine anestezi yönetimi, bronkodilatör Sevofluran stratejisi ve c-ANCA vaskülit birlikteliği.',
    },
  ],
};
