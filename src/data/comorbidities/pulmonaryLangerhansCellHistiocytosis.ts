import { ComorbidityDefinition } from '../../types/comorbidities';

export const pulmonaryLangerhansCellHistiocytosis: ComorbidityDefinition = {
  id: 'pulmonary-langerhans-cell-histiocytosis',
  name: 'Pulmoner Langerhans Hücreli Histiyositoz (PLCH · ORPHA:79124)',
  englishName:
    'Pulmonary Langerhans Cell Histiocytosis (PLCH / Histiocytosis X · ORPHA:79124) — Cystic ILD, Spontaneous Pneumothorax, Group 5 PH & Central Diabetes Insipidus',
  shortCode: 'PLCH (Histiyositoz)',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['kardiyovaskuler', 'endokrin_metabolik', 'hematolojik_onkolojik'],
  isOrphan: true,
  orphaCode: 'ORPHA:79124',
  aliases: [
    'Pulmoner Langerhans Hücreli Histiyositoz',
    'Pulmonary Langerhans Cell Histiocytosis',
    'PLCH',
    'LCH',
    'Histiyositoz X',
    'Histiocytosis X',
    'Eozinofilik Granülom',
    'Kistik Akciğer Hastalığı',
    'ORPHA:79124',
    'ORPHA:389',
    'BRAF V600E',
    'MAP2K1',
    'Santral Diyabetes İnsipidus',
    'Kladribin',
    'Vemurafenib',
    'Trametinib',
    'Grup 5 Pulmoner Hipertansiyon',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:79124) · > %90 Sigara İlişkili Kistik İAH (Üst–Orta Lob)', tone: 'indigo' },
    { label: 'Yüksek Pnömotoraks Riski (%15–25) → N₂O KESİNLİKLE ✕ · Düşük PEEP (0–5 cmH₂O)', tone: 'rose' },
    { label: 'Orantısız Grup 5 PH (PVOD Benzeri!) · Ekstrapulmoner: Diyabetes İnsipidus / Kemik', tone: 'amber' },
    { label: 'Goyal LCH 2022 · ESC/ERS Grup 5 PH 2022 · Orphanet · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Uzlaşı & Öksüz Hastalık · Goyal et al. LCH Consensus (Blood 2022) · ERS/Vassallo PLCH · ESC/ERS Grup 5 PH 2022 · ORPHA:79124 · Stoelting’s 8e',
  summary:
    'Pulmoner Langerhans Hücreli Histiyositoz (PLCH; ORPHA:79124, sistemik LCH ORPHA:389), olguların > %90–95’inde genç erişkin yoğun sigara içicilerinde gelişen, sıklıkla BRAF V600E veya MAP2K1 mutasyonlarıyla seyreden klonal CD1a+/Langerin+ dendritik hücre proliferasyonu ve nadir bir kistik interstisyel akciğer hastalığıdır. Toraks BT’de klasik olarak üst ve orta loblarda baskın, kostofrenik açıları koruyan yıldızsı nodüller ve garip şekilli ince duvarlı kistler görülür; DLCO erken ve orantısız düşer. Perioperatif yönetimin beş kritik ekseni vardır: (1) İnce duvarlı kistlerin yırtılmasıyla yüksek spontan/barotravmatik pnömotoraks riski (%15–25) — N₂O kesinlikle yasak, düşük VT (5–6 mL/kg PBW), düşük PEEP (0–5 cmH₂O) ve mümkünse plevradan uzak rejyonal anestezi; (2) Pulmoner vaskülopati ve venöz (PVOD benzeri) tutulumla gelişen orantısız ağır WHO Grup 5 pulmoner hipertansiyon (ampirik vazodilatör akciğer ödemi yapabilir!); (3) Ekstrapulmoner LCH taraması — santral diyabetes insipidus (%10–15; poliüri, hipernatremi, DDAVP), hipopitüitarizm (stres doz Hidrokortizon) ve osteolitik vertebra lezyonları; (4) Kladribin (ışınlanmış kan ürünü!) ve BRAF/MEK inhibitörleri (QTc uzaması, kardiyotoksisite) güvenliği; (5) Sigara/vapingin kalıcı olarak bırakılmasıdır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — N₂O YASAĞI, KİST RÜPTÜRÜ, PVOD-BENZERİ PH VE DİYABETES İNSİPİDUS',
    message:
      '1) AZOT PROTOKSİT (N₂O) KESİNLİKLE YASAKTIR! İNCE DUVARLI ÜST–ORTA LOB KİSTLERİNİ HIZLA GENİŞLETİP YIRTARAK ANİ TANSİYON PNÖMOTORAKS (HATTA İKİ TARAFLI!) OLUŞTURUR! 2) YÜKSEK PEEP (> 5–6 cmH₂O), YÜKSEK TİDAL VOLÜM VE RECRUİTMENT MANEVRALARINDAN KAÇIN (VT 5–6 mL/kg PBW · Pplato < 25–28 cmH₂O · PEEP 0–5 cmH₂O) — ODADA POCUS VE ACİL DEKOMPRESYON SETİ (4.–5. İKA ÖN–ORTA AKSİLLER) HAZIR OLSUN! 3) PLCH İLİŞKİLİ GRUP 5 PH’DE PULMONER VENÜL TUTULUMU (PVOD BENZERİ!) SIKTIR — AMPİRİK PULMONER VAZODİLATÖR ANİ AKCİĞER ÖDEMİ YAPABİLİR! 4) EKSTRAPULMONER LCH’Yİ ASLA ATLAMA: SANTRAL DİYABETES İNSİPİDUS (POLİÜRİ / HİPERNATREMİ → DDAVP), HİPOPİTÜİTARİZM (STRES DOZ HİDROKORTİZON) VE SERVİKAL/SPİNAL OSTEOLİTİK LEZYON (PATOLOJİK KIRIK / NÖRAKSİYEL RİSK)! 5) KLADRİBİN ALMIŞ HASTADA TRANSFÜZYON GEREKİRSE MUTLAKA IŞINLANMIŞ KAN ÜRÜNÜ KULLAN (TA-GVHD ÖNLEME)!',
  },
  cockpitHighlights: [
    {
      label: 'Kist ve Pnömotoraks Riski',
      value: '%15–25 PTX · N₂O KESİNLİKLE ✕',
      detail: 'Üst–orta lob kistleri (kostofrenik açı korunur). VT 5–6 · PEEP 0–5 · Pplato < 25–28 · Plevral riskli blok ✕!',
      tone: 'rose',
    },
    {
      label: 'Orantısız Grup 5 PH',
      value: 'Vaskülopati + PVOD Benzeri',
      detail: 'SFT’ye göre orantısız ağır PH (%10–50)! Ampirik vazodilatör akciğer ödemi yapabilir · OAB ≥ mPAP (NA/Vazopressin).',
      tone: 'amber',
    },
    {
      label: 'Ekstrapulmoner LCH (%15–20)',
      value: 'Diyabetes İnsipidus · Kemik',
      detail: 'Poliüri / Na⁺ ↑ (DDAVP!) · Hipopitüitarizm (stres steroid) · Vertebra litik lezyonu (boyun / nöraksiyel kontrol!).',
      tone: 'indigo',
    },
    {
      label: 'Sistemik İlaç Tuzakları',
      value: 'Kladribin (Işınlı Kan) · BRAF (QTc)',
      detail: 'Kladribin: derin lenfopeni + ışınlanmış kan ürünü şart! Vemurafenib/Trametinib: QTc uzaması ve LVEF düşüşü!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Klonal MAPK Yolağı ve Sigara İlişkisi: PLCH artık basit bir reaktif inflamasyon değil, olguların ~%50–65’inde BRAF V600E veya MAP2K1 mutasyonu taşıyan klonal CD1a+/Langerin+ (CD207+) dendritik hücre neoplazisi olarak sınıflandırılır. Sigara dumanı bronşiyol epitelinden sitokin salınımını tetikleyerek bu hücrelerin birikmesine, bronşiyol duvarı yıkımına ve kistik yeniden şekillenmeye yol açar (> %90–95 hasta aktif veya eski sigara içicisidir).',
    'Kistik Akciğer Mekaniği ve Erken DLCO Kaybı: Üst ve orta loblarda yoğunlaşan, kostofrenik açıları koruyan (LAM ve IPF’den temel fark!) yıldızsı nodüller zamanla kalın ve ince duvarlı kistlere dönüşür. Bu kistler plevra yüzeyine ulaştığında %15–25 oranında (sıklıkla tekrarlayıcı ve bazen iki taraflı!) spontan pnömotoraks oluşturur. SFT erken dönemde normal veya obstrüktif/mikst olsa bile kapiller yatak tutulumu nedeniyle DLCO %70–90 hastada erken ve belirgin düşer.',
    'Orantısız WHO Grup 5 Pulmoner Hipertansiyon ve Venöz (PVOD Benzeri) Bileşen: PLCH hastalarında SFT ve hipokseminin derecesiyle açıklanamayan ağır PH gelişebilir; histolojide hem pulmoner arteriyollerde hem de pulmoner venüllerde yoğun histiyositik infiltrasyon ve intimal fibrozis (pulmoner veno-oklüzif hastalık [PVOD] benzeri tablo!) saptanır. Bu nedenle ampirik pulmoner vazodilatör başlanması kapiller hidrostatik basıncı artırarak ani akciğer ödemine yol açabilir.',
    'Ekstrapulmoner Tutulum (%15–20): Hipotalamus–hipofiz sapı infiltrasyonu santral diyabetes insipidus (DI — ADH eksikliği, poliüri, hipernatremi) ve ön hipofiz yetmezliğine (ACTH/TSH eksikliği); kemik tutulumu kafa tası, kot ve vertebralarda (vertebra plana) litik kırık odaklarına; karaciğer/safra yolu tutulumu sklerozan kolanjite yol açabilir.',
  ],
  severityClassification: {
    title: 'PLCH Klinik Evreleri ve Ekstrapulmoner Risk Katmanlaması',
    rows: [
      {
        stage: '1. Erken / Nodüler İzole PLCH (Sigara Bırakma ile Regresyon Potansiyelli)',
        criteria:
          'HRCT’de ağırlıklı üst–orta lob sentrilobüler/yıldızsı nodüller ve az sayıda küçük kist; normal veya hafif düşük DLCO (> %60), normal EKO, pnömotoraks öyküsü yok',
        anestheticImplication:
          'Düşük–orta risk; ancak yine de N₂O KESİNLİKLE YASAK! Düşük hava yolu basıncı (Pplato < 25–28 cmH₂O), düşük PEEP (0–5 cmH₂O), sigara/vaping kesimi teşviki ve ekstrapulmoner (DI/kemik) taraması yapılır.',
      },
      {
        stage: '2. Yaygın Kistik PLCH / Tekrarlayan Pnömotoraks Öyküsü',
        criteria:
          'Üst–orta lobda birleşik büyük ince duvarlı kistler, belirgin DLCO düşüşü (%40–60), obstrüktif/mikst SFT, geçirilmiş spontan pnömotoraks veya VATS plörodez öyküsü',
        anestheticImplication:
          'YÜKSEK BAROTRAVMA VE İNTRAOPERATİF TANSİYON PNÖMOTORAKS RİSKİ! Mümkünse plevradan uzak distal rejyonal blok (supraklaviküler/paravertebral/interskalen ✕!). Genel anestezide N₂O ✕, VT 5–6 mL/kg PBW, PEEP 0–5 cmH₂O, öksürüksüz ekstübasyon ve odada POCUS + dekompresyon seti hazır!',
      },
      {
        stage: '3. İleri PLCH + Orantısız WHO Grup 5 PH (DLCO < %40 · Ev O₂)',
        criteria:
          'İstirahatte/eforda hipoksemi, EKO’da TAPSE < 17 mm / sPAP > 45–50 mmHg, PVOD benzeri venöz tutulum olasılığı, ağır efor dispnesi; akciğer nakli değerlendirmesi adayı',
        anestheticImplication:
          'EKSTREM PERİOPERATİF MORTALİTE! Günübirlik cerrahi YASAK. Elektif cerrahiler konseyde sorgulanır; zorunlu vakada invaziv arter, OAB ≥ mPAP (Noradrenalin / Vazopressin), ampirik vazodilatör ✕ (akciğer ödemi riski!), düşük PEEP ve post-op YBÜ!',
      },
      {
        stage: '4. Multisistem LCH (Diyabetes İnsipidus · Kemik / Vertebra · Kladribin / BRAF İnhibitörü)',
        criteria:
          'Santral DI (DDAVP kullanımı), hipopitüitarizm, osteolitik kafa/omurga lezyonları, karaciğer/safra yolu tutulumu veya Kladribin / Vemurafenib / Dabrafenib / Trametinib tedavisi',
        anestheticImplication:
          'DI’da seri serum Na⁺ + idrar dansitesi + DDAVP; hipopitüitarizmde stres doz Hidrokortizon + tiroid kontrolü; vertebra lezyonunda nötral boyun/nöraksiyel öncesi MR; Kladribinde IŞINLANMIŞ kan ürünü; BRAF/MEK inhibitörlerinde QTc ve EKO (LVEF) kontrolü!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Azot Protoksit (N₂O) Kesinlikle Yasak — Kist Rüptürü ve Tansiyon Pnömotorakstan Korun',
      content:
        'PLCH’nin ince duvarlı, birleşik üst–orta lob kistleri N₂O ile dakikalar içinde genişleyip yırtılır ve intraoperatif ani tansiyon pnömotoraksa (bazen iki taraflı!) neden olur. Genel anestezide O₂/hava karışımı, VT 5–6 mL/kg PBW, düşük PEEP (0–5 cmH₂O — yüksek PEEP ve recruitment ✕!), Pplato < 25–28 cmH₂O ve sakin/öksürüksüz ekstübasyon uygula.',
    },
    {
      number: 2,
      title: 'Mümkünse Plevradan Uzak Distal Rejyonal Anestezi Seç — Plevral Riskli Blokları Yasakla',
      content:
        'Pozitif basınçlı ventilasyondan kaçınmak kist rüptürü riskini en aza indirir. Ekstremite cerrahilerinde aksiller, infraklaviküler veya alt ekstremite bloklarını tercih et; plevral ponksiyon riskli supraklaviküler, paravertebral, interkostal bloklar ile frenik siniri bloke eden interskalen blok KESİNLİKLE YASAKTIR! Nöraksiyel blok öncesinde vertebral osteolitik lezyon bulunmadığını doğrula.',
    },
    {
      number: 3,
      title: 'Orantısız Grup 5 PH’yi Preoperatif EKO ile Tara — Ampirik Pulmoner Vazodilatör Başlama!',
      content:
        'PLCH’de pulmoner arteriyol ve venül (PVOD benzeri) infiltrasyonu nedeniyle SFT’ye göre orantısız ağır PH sıktır. Tüm orta–ileri olgularda preoperatif EKO gör; PH varsa OAB ≥ mPAP (Noradrenalin / Vazopressin), hipoksi/hiperkapni/asidozdan kaçınma ve kısıtlayıcı övolemi uygula — PHT uzmanı onayı olmadan ampirik pulmoner vazodilatör (iNO / Sildenafil / prostasiklin) başlamak ani akciğer ödemi tetikleyebilir!',
    },
    {
      number: 4,
      title: 'Ekstrapulmoner LCH’yi Unutma: Santral Diyabetes İnsipidus (DDAVP), Hipopitüitarizm ve Osteolitik Kemik',
      content:
        'Poliüri (> 3 L/gün), polidipsi veya noktüri varsa preoperatif serum Na⁺, serum/idrar osmolalitesi ve ön hipofiz hormonları (kortizol, serbest T4) kontrol edilmelidir. Santral DI’da 2–4 saatte bir serum Na⁺ + idrar dansitesi takibi ve IV/SC Desmopressin (DDAVP); ACTH eksikliğinde stres doz Hidrokortizon; servikal/torakal kemik lezyonunda atravmatik pozisyonlama ve video laringoskopi şarttır!',
    },
    {
      number: 5,
      title: 'Kladribin (Işınlanmış Kan Ürünü!) ve BRAF / MEK İnhibitörlerinin (QTc / Kardiyotoksisite) Güvenliğini Sağla',
      content:
        'Dirençli/multisistem PLCH’de kullanılan pürin analoğu Kladribin (2-CdA) aylar–yıllar süren derin CD4+ lenfopeni yapar → transfüzyon gerekirse transfüzyon ilişkili GVHD’yi (TA-GVHD) önlemek için MUTLAKA IŞINLANMIŞ (irradiated) hücresel kan ürünleri kullan! BRAF/MEK inhibitörleri (Vemurafenib, Dabrafenib, Trametinib, Kobimetinib) alanlarda ise preoperatif 12 derivasyonlu EKG (QTc uzaması — ek QT uzatan ajanlardan kaçın!) ve güncel EKO (LVEF düşüşü!) doğrulanmalıdır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ventilasyon Mekanikleri (Kist Rüptürü Koruması)',
      direction: 'down',
      target: 'VT 5–6 mL/kg PBW · PEEP 0–5 cmH₂O · Pplato < 25–28 cmH₂O · N₂O ✕',
      rationale:
        'İnce duvarlı kistlerde yüksek plato basıncı ve yüksek PEEP spontan/barotravmatik tansiyon pnömotoraksı doğrudan tetikler.',
    },
    {
      parameter: 'Sağ Ventrikül ve Grup 5 PH Perfüzyonu',
      direction: 'up',
      target: 'OAB ≥ mPAP (≥ 65–70 mmHg · Noradrenalin / Vazopressin) · SpO₂ ≥ %92–95',
      rationale:
        'Hipoksi, hiperkapni ve sistemik hipotansiyon PLCH ilişkili Grup 5 PH’de hızla sağ ventrikül yetmezliği yaratır.',
    },
    {
      parameter: 'Sodyum ve Sıvı Dengesi (Diyabetes İnsipidus Varsa)',
      direction: 'stable',
      target: 'Serum Na⁺ 135–145 mEq/L · İdrar çıkışı < 200 mL/sa (aşırı poliüride DDAVP!)',
      rationale:
        'Kontrolsüz santral DI saatler içinde ağır hipernatremi, hiperosmolalite ve hipovolemik şoka ilerler; tersine fazla DDAVP + hipotonik sıvı hiponatremi yapar.',
    },
    {
      parameter: 'QTc Aralığı (BRAF İnhibitörü — Özellikle Vemurafenib Alanlarda)',
      direction: 'stable',
      target: 'QTc < 470–500 ms · K⁺ > 4,0 mEq/L · Mg²⁺ > 2,0 mg/dL',
      rationale:
        'Vemurafenib ve bazı MAPK inhibitörleri QTc uzaması ve Torsades de Pointes riskini artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O) — Mutlak Kontrendikasyon',
        detail:
          'İnce duvarlı PLCH akciğer kistlerini hızla genişleterek intraoperatif ani ve hatta iki taraflı tansiyon pnömotoraksa yol açar; ayrıca Grup 5 PH’de PVR’yi artırır.',
        alternative: 'O₂ / hava karışımı + Sevofluran veya Propofol TIVA.',
      },
      {
        agent: 'Kladribin (2-CdA) Almış Hastada Işınlanmamış (Non-Irradiated) Hücresel Kan Ürünleri',
        detail:
          'Kladribin uzun süreli derin T-lenfosit baskılanması oluşturur; ışınlanmamış eritrosit veya trombosit transfüzyonu > %90 mortaliteli Transfüzyon İlişkili Graft-versus-Host Hastalığına (TA-GVHD) yol açar!',
        alternative: 'Mutlaka gama/X-ray IŞINLANMIŞ (irradiated) eritrosit ve trombosit süspansiyonları kullan!',
      },
      {
        agent: 'Supraklaviküler, Paravertebral, İnterkostal ve İnterskalen Bloklar (ve Kör Subklavyen Kateter)',
        detail:
          'Kistik akciğer yüzeyinde plevral ponksiyon yüksek olasılıkla dirençli pnömotoraks ve hava kaçağı yapar; interskalen blok frenik paraliziyle solunumu çökertir.',
        alternative: 'USG eşliğinde plevradan uzak distal bloklar (aksiller, infraklaviküler, femoral/popliteal) ve santral hat gerekirse USG ile İJV/femoral.',
      },
      {
        agent: 'Yüksek PEEP (> 5–6 cmH₂O) ve Yüksek Basınçlı Recruitment Manevraları',
        detail:
          'Büyük üst–orta lob kistlerinde barotravma/pnömotoraks ve Grup 5 PH’de sağ ventrikül çöküşü yaratır.',
        alternative: 'VT 5–6 mL/kg PBW, PEEP 0–5 cmH₂O, Pplato < 25–28 cmH₂O.',
      },
      {
        agent: 'PLCH Grup 5 PH’de PHT Uzmanı Olmadan Ampirik Pulmoner Vazodilatör Başlanması',
        detail:
          'Altta yatan pulmoner venül (PVOD benzeri) tutulumu nedeniyle pulmoner arteriyoler dilatasyon kapiller hidrostatik basıncı fırlatarak fulminan akciğer ödemine yol açabilir.',
        alternative: 'Oksijenasyon, normokapni, düşük PEEP ve OAB ≥ mPAP (Noradrenalin / Vazopressin).',
      },
    ],
    caution: [
      {
        agent: 'QT Uzatan Anestezikler / Antiemetikler (Ondansetron, Droperidol, Haloperidol, Amiodaron) — BRAF İnhibitörü Alanlarda',
        detail:
          'Özellikle Vemurafenib (ve Dabrafenib/Kobimetinib) QTc uzaması ve kardiyotoksisite yapabilir → pre-op EKG/QTc kontrolü, K⁺/Mg²⁺ optimizasyonu ve alternatif antiemetik (Deksametazon / Aprepitant / Propofol TIVA) tercih et!',
      },
      {
        agent: 'Desfluran (Aktif Sigara İçicisi ve Bronşiyolitik Hava Yolunda)',
        detail:
          'Öksürük, laringospazm ve bronkospazmla intratorasik basıncı sıçratıp kist rüptürünü tetikleyebilir → Sevofluran veya Propofol TIVA daha güvenlidir.',
      },
      {
        agent: 'Nöraksiyel Anestezi (Multisistem LCH’de Kemik / Omurga Tutulumu Varsa)',
        detail:
          'Lomber/torakal vertebral osteolitik lezyon (vertebra plana) veya Kladribin/sitarabin kaynaklı trombositopeni dışlanmadan nöraksiyel girişim yapılmaz!',
      },
    ],
    preferred: [
      {
        agent: 'Plevradan Uzak Distal Periferik Sinir Blokları (Uygun Cerrahilerde 1. Tercih)',
        detail:
          'Pozitif basınçlı ventilasyon ve kist rüptürü riskini tamamen sıfırlar.',
      },
      {
        agent: 'Propofol + Remifentanil TIVA (veya O₂ / Hava + Sevofluran) + Sugammadeks',
        detail:
          'N₂O’suz, düşük hava yolu iritasyonlu ve öksürüksüz sakin ekstübasyon sağlar; Vemurafenib alanlarda Propofol TIVA QTc’yi uzatmaz!',
      },
      {
        agent: 'Desmopressin (DDAVP — Santral DI’da) ve IV Hidrokortizon (Hipopitüitarizm / Kronik Steroidde)',
        detail:
          'Perioperatif hipernatremi krizini ve sekonder adrenal yetmezliği güvenle önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Desmopressin (DDAVP — Santral Diyabetes İnsipidus Tedavisi)',
        action: 'continue',
        actionLabel: 'KESME — PERİOPERATİF SERİ Na⁺ VE İDRAR ÇIKIŞINA GÖRE IV / SC TİTRE ET',
        timing: 'Oral/nazal doz ameliyat günü sürdürülür veya perioperatif poliüri (> 200–250 mL/sa, dansite < 1.005) gelişirse 1–2 mcg IV/SC DDAVP verilir.',
        rationale: 'Kesilmesi saatler içinde ağır hipernatremi ve hipovolemik şok yapar.',
      },
      {
        drugClass: 'BRAF / MEK İnhibitörleri (Vemurafenib, Dabrafenib, Trametinib, Kobimetinib)',
        action: 'individualize',
        actionLabel: 'HEMATOLOJİ / ONKOLOJİ İLE KOORDİNE ET · PRE-OP EKG (QTc) VE EKO (LVEF) BAK',
        timing: 'Genellikle kısa cerrahilerde devam edilir veya majör cerrahide/ateş-kanama riskinde kısa ara verilir; CYP3A4 etkileşimleri kontrol edilir.',
        rationale: 'QTc uzaması, kardiyomiyopati (LVEF ↓), ilaca bağlı ateş ve hepatotoksisite izlenmelidir.',
      },
      {
        drugClass: 'Kladribin (2-CdA) veya Sistemik Kortikosteroidler',
        action: 'individualize',
        actionLabel: 'KLADRİBİN: IŞINLANMIŞ KAN ÜRÜNÜ + CBC · STEROİD: STRES DOZ HİDROKORTİZON',
        timing: 'Kladribin geçmişi kan bankasına mutlaka bildirilir (ömür boyu/uzun süreli ışınlı kan kuralı); kronik steroidde stres doz IV Hidrokortizon eklenir.',
        rationale: 'TA-GVHD, fırsatçı enfeksiyon ve adrenal krizi önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif / Rezolüsyona Uğramamış Spontan Pnömotoraks (Elektif Cerrahi Adayı)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE (TAM REZOLÜSYON + ≥ 2 HAFTA)',
      detail:
        'PLCH’de pnömotoraks nüks oranı yüksektir; tam düzelme doğrulanmadan ve gerekirse cerrahi plörodez tamamlanmadan elektif genel anestezi yapılmaz.',
    },
    {
      condition: 'Dekompanse Grup 5 PH / Sağ Kalp Yetmezliği, Kontrolsüz Santral DI (Na⁺ > 150 mEq/L) veya Değerlendirilmemiş QTc > 500 ms / LVEF Düşüşü',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · KARDİYOLOJİ / ENDOKRİN / GÖĞÜS OPTİMİZASYONU',
      detail:
        'Sağ ventrikül, elektrolit/DDAVP ve kardiyak güvenlik optimize edilmeden indüksiyon yapılmaz.',
    },
    {
      condition: 'Stabil PLCH (Aktif Pnömotoraks Yok, Sağ Ventrikül Korunmuş, DI / Elektrolitler Dengede)',
      decision: 'proceed',
      decisionLabel: 'N₂O YASAĞI VE DÜŞÜK BASINÇ PROTOKOLÜYLE İLERLENEBİLİR',
      detail:
        'Mümkünse distal rejyonal blok; genel anestezide N₂O ✕, düşük VT/PEEP, POCUS hazır ve sigara kesimi desteğiyle güvenle yönetilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Pulmoner ve Pnömotoraks Öyküsü: Sigara/esrar/vaping durumu (en kritik prognostik faktör!), geçirilmiş spontan pnömotoraks veya VATS plörodez sayısı, efor dispnesi ve istirahat/yürüyüş SpO₂.',
        'Ekstrapulmoner ve İlaç Taraması: Poliüri/polidipsi/noktüri (santral DI!), yorgunluk/hipotansiyon (hipopitüitarizm!), kemik/boyun/sırt ağrısı (osteolitik lezyon!), cilt döküntüsü, Kladribin (ışınlı kan!) ve BRAF/MEK inhibitörü kullanımı.',
      ],
      diagnosticsAndLabs: [
        'SFT + DLCO ve HRCT: Kist yaygınlığı (pnömotoraks riski!), DLCO düşüklüğü (< %40 yüksek risk!) ve güncel akciğer grafisi (gizli pnömotoraks dışlanması!).',
        '12 Derivasyonlu EKG ve EKO: Orantısız Grup 5 PH / sağ ventrikül fonksiyonu taraması; BRAF/MEK inhibitörü kullananlarda QTc aralığı ve LVEF!',
        'Laboratuvar: Tam kan (Kladribin lenfopenisi/sitopenisi!), serum Na⁺, K⁺, Mg²⁺, kreatinin, KCFT (sklerozan kolanjit!), DI şüphesinde idrar dansitesi/osmolalitesi ve hipopitüitarizm şüphesinde sabah kortizol / sT4.',
      ],
      optimizationAndConsults: [
        'Sigara/vapingin cerrahiden mümkün olduğunca erken kesilmesi sağlanır; Grup 5 PH’de Kardiyoloji/PHT ekibi, DI/hipopitüitarizmde Endokrinoloji, Kladribin öyküsünde Kan Bankası (ışınlanmış kan ürünü işaretlemesi!) koordine edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih (Uygun Vakada): Plevradan uzak distal periferik sinir bloğu (aksiller, infraklaviküler, femoral/popliteal) veya vertebral litik lezyon yoksa yavaş titre epidural.',
        'Genel Anestezi Gerekiyorsa: Propofol + Remifentanil TIVA (veya O₂/hava + Sevofluran); N₂O ve Desfluran KESİNLİKLE YASAKTIR!',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörüne ek: İleri kistik PLCH, Grup 5 PH veya DI’da invaziv arteriyel kateter (anlık KB, seri AKG ve 2 saatlik serum Na⁺!), saatlik idrar sondası (DI poliüri takibi!), sürekli spirometri (Pplato, kompliyans!), kantitatif TOF, 5 derivasyon EKG (QTc!) ve odada POCUS + acil dekompresyon seti!',
      ],
      airwayManagement: [
        'Servikal osteolitik lezyon varsa nötral boyun pozisyonu ve video laringoskopi; maske ventilasyonda yüksek tepe basınçlarından kaçın (< 15–20 cmH₂O).',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: VT 5–6 mL/kg PBW, düşük PEEP (0–5 cmH₂O), Pplato < 25–28 cmH₂O, yüksek basınçlı recruitment ✕, N₂O ✕! Ani tepe basıncı artışı ve hipotansiyonda derhal yatak başı USG ile pnömotoraks (iki taraflı olabilir!) kontrol et.',
        'Sıvı ve DI Yönetimi: Grup 5 PH’de dar övolemi; santral DI’da saatlik idrar > 200–250 mL ve dansite < 1.005 + Na⁺ yükseliyorsa 1–2 mcg IV/SC DDAVP uygula ve serbest su açığını dengeli karşıla.',
      ],
      emergenceAndExtubation: [
        'Öksürük ve ıkınma kist rüptürünün bir numaralı tetikleyicisidir! Kantitatif TOFR ≥ 0,95 (Sugammadeks) + düşük doz Remifentanil / IV Lidokain / Deksmedetomidin ile tamamen sakin ve öksürüksüz ekstübe et; ekstübasyon sonrası PACU’da POCUS ile lung sliding doğrula!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Yaygın kistik PLCH, Grup 5 PH veya santral DI’lı hastalar ilk 24 saat YBÜ / ara YBÜ’de yakın SpO₂, solunum, göğüs ağrısı (geç pnömotoraks!), EKG (QTc) ve 4–6 saatlik serum Na⁺ + idrar çıkışı takibinde tutulur.',
      ],
      analgesiaStrategy: [
        'Multimodal opioid koruyucu analjezi (Parasetamol, plevradan uzak rejyonal bloklar); ağır opioid/BZD solunum depresyonundan ve Vemurafenib alanlarda çoklu QT uzatan antiemetik kombinasyonundan kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geç spontan pnömotoraks, DI’da DDAVP sonrası rebound hiponatremi (veya yetersiz dozda hipernatremi), Kladribin sonrası fırsatçı enfeksiyonlar ve Grup 5 PH sağ ventrikül dekompansasyonu izlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'plch-cyst-vs-lam-vs-ipf',
      title: 'Kistik Akciğer Hastalıklarında Ayırıcı Tanı: PLCH vs LAM vs IPF',
      badge: 'HRCT · Ayırıcı Tanı',
      tone: 'indigo',
      items: [
        'PLCH (ORPHA:79124): Genç erişkin sigara içicisi (> %90), kadın/erkek benzer; HRCT’de ÜST–ORTA LOB baskın, KOSTOFRENİK AÇILARI KORUYAN garip şekilli kistler + nodüller; ekstrapulmoner diyabetes insipidus ve osteolitik kemik lezyonları; BRAF V600E / CD1a+!',
        'LAM (Lenfanjiyoleiyomiyomatozis): Neredeyse tamamen doğurganlık çağındaki kadınlar (sigara ilişkisi yok! TSC bağlantılı olabilir); HRCT’de TÜM AKCİĞERDE (kostofrenik açılar dahil!) düzgün yuvarlak ince duvarlı kistler + şilotoraks + böbrek anjiyomiyolipomu!',
        'IPF (UIP): İleri yaşlı erkek baskın; HRCT’de ALT LOB / BAZİLER ve subplevral bal peteği görünümü + traksiyon bronşektazisi; spontan pnömotoraks PLCH/LAM kadar baskın değil, asıl risk AE-IPF!',
      ],
    },
    {
      id: 'plch-cladribine-braf-anesthesia',
      title: 'Modern Sistemik LCH Tedavileri ve Anestezi Etkileşimleri (Kladribin · BRAF / MEK İnhibitörleri)',
      badge: 'Blood 2022 · İlaç Güvenliği',
      tone: 'amber',
      items: [
        'Kladribin (2-CdA — Pürin Analoğu): İleri/dirençli PLCH’de kistik ilerlemeyi durdurabilen güçlü ajandır ancak derin ve yıllarca sürebilen CD4+ lenfopeni bırakır → kan transfüzyonu gerektiğinde TA-GVHD’yi önlemek için MUTLAKA IŞINLANMIŞ eritrosit ve trombosit kullanılmalıdır!',
        'BRAF / MEK İnhibitörleri (Vemurafenib, Dabrafenib, Trametinib, Kobimetinib): BRAF V600E veya MAP2K1 mutasyonlu dirençli multisistem LCH’de yüksek yanıt sağlar. Perioperatif 3 önemli yan etki: (1) QTc uzaması (özellikle Vemurafenib → EKG + K⁺/Mg²⁺ + Propofol TIVA!), (2) Sol ventrikül disfonksiyonu / LVEF ↓ (Trametinib/Kobimetinib → pre-op EKO!), (3) İlaca bağlı yüksek ateş/titreme ve hepatotoksisite (post-op sepsis ile karışabilir!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'PLCH Perioperatif Kriz Protokolü: Ani Tansiyon Pnömotoraks (Tek veya İki Taraflı) veya Grup 5 PH Çöküşü',
    subtitle: 'Ani Tepe Basıncı Artışı + Hipoksemi + Hipotansiyonda İlk 60 Saniye',
    triggers: [
      'N₂O, yüksek PEEP, yüksek VT veya ekstübasyon öksürüğüyle ince duvarlı üst–orta lob kistinin yırtılması',
      'Hipoksi, hiperkapni veya hipotansiyonla Grup 5 PH sağ ventrikül çöküşü (veya ampirik vazodilatör sonrası PVOD-benzeri akciğer ödemi)',
      'Tedavisiz santral DI’da ağır hipernatremik şok / nöbet',
    ],
    recognition: [
      'Ani yükselen tepe/plato basınçları, düşen SpO₂ ve EtCO₂, derin hipotansiyon ve tek (veya iki!) taraflı solunum sesi / lung sliding kaybı (tansiyon pnömotoraks!)',
      'EKO’da dilate sağ ventrikül + D-şekilli LV (Grup 5 PH krizi) veya vazodilatör sonrası ani yaygın B-çizgileri + pembe köpük (PVOD-benzeri akciğer ödemi!)',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR · N₂O’YU KAPAT · %100 O₂ VER VE İKİ TARAFLI POCUS BAK: Ani yüksek basınç + şokta aksini kanıtlayana kadar TANSİYON PNÖMOTORAKS kabul et (PLCH’de iki taraflı olabilir!). Lung sliding kaybı olan tarafta 4.–5. İKA ön–orta aksiller hattan acil iğne/parmak dekompresyonu ve ardından göğüs tüpü!',
      '2. BASINCI DÜŞÜR VE SAĞ VENTRİKÜLÜ KURTAR: PEEP’i 0–5 cmH₂O’ya, VT’yi 5–6 mL/kg PBW’ye indir; hipotansiyonda Noradrenalin veya Vazopressin ile OAB ≥ mPAP sağla. Eğer ampirik pulmoner vazodilatör verildiyse ve akciğer ödemi patladıysa vazodilatörü DERHAL KES!',
      '3. SANTRAL DI / ADRENAL KRİZ KONTROLÜ: Açıklanamayan refrakter hipotansiyon ve poliüri (> 250 mL/sa) varsa acil serum Na⁺ bak + hipopitüitarizm için 100 mg IV Hidrokortizon + hipernatremik DI için 1–2 mcg IV/SC DDAVP uygula!',
      '4. YBÜ TRANSFERİ: Göğüs tüpünü klemplemeden, su altı drenajla ve sürekli monitörizasyonla YBÜ’ye naklet.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=tension-pneumothorax',
    portalEmergencyLabel: 'Tansiyon Pnömotoraks Acil Protokolünü Aç',
  },
  quickChecklist: [
    'PLCH yaygınlığı (HRCT kistler, DLCO < %40?) ve geçirilmiş pnömotoraks / VATS plörodez öyküsü incelendi',
    'Azot protoksit (N₂O) kesinlikle yasaklandı; VT 5–6 mL/kg PBW, düşük PEEP (0–5 cmH₂O), Pplato < 25–28 cmH₂O ve öksürüksüz ekstübasyon planlandı',
    'Orantısız Grup 5 PH için preoperatif EKO görüldü (PVOD benzeri tutulum nedeniyle ampirik vazodilatör ✕!)',
    'Ekstrapulmoner LCH tarandı: Santral DI (seri Na⁺ + DDAVP), hipopitüitarizm (stres doz Hidrokortizon) ve vertebral osteolitik lezyon',
    'Kladribin öyküsü varsa IŞINLANMIŞ kan ürünü kuralı kan bankasına bildirildi; BRAF/MEK inhibitöründe QTc ve LVEF kontrol edildi',
    'Plevral/frenik riskli bloklardan (supraklaviküler/paravertebral/interskalen) kaçınıldı; odada POCUS + 4.–5. İKA dekompresyon seti hazır',
  ],
  contextualLinks: [
    {
      label: 'Pnömotoraks (N₂O Fiziği · POCUS · ATLS 10e Dekompresyon)',
      href: '#arac=comorbidities&sub=pneumothorax',
      badge: 'Komorbidite',
    },
    {
      label: 'Tansiyon Pnömotoraks Acil Protokolü (İlk 60 Saniye)',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil',
    },
    {
      label: 'Pulmoner Hipertansiyon (WHO Grup 5 PH ve PVOD Uyarısı)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'İnterstisyel Akciğer Hastalığı (İAH / IPF Ayırıcı Tanı)',
      href: '#arac=comorbidities&sub=interstitial-lung-disease',
      badge: 'Komorbidite',
    },
    {
      label: 'Lenfanjiyoleiyomiyomatozis (LAM · Kistik Akciğer Ayırıcı Tanı)',
      href: '#arac=comorbidities&sub=lymphangioleiomyomatosis',
      badge: 'Öksüz · Kistik İAH',
    },
    {
      label: 'Uzun QT Sendromu (BRAF İnhibitörü QTc Güvenliği)',
      href: '#arac=comorbidities&sub=long-qt-syndrome',
      badge: 'EKG',
    },
    {
      label: 'Preoperatif Pulmoner Risk & SFT / DLCO Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-Op',
    },
  ],
  references: [
    {
      citation:
        'Goyal G, Tazi A, Go RS, et al. International expert consensus recommendations for the diagnosis and treatment of Langerhans cell histiocytosis in adults. Blood. 2022;139(17):2601-2621.',
      type: 'guideline',
      note: 'Erişkin PLCH ve multisistem LCH tanı, BRAF/MAP2K1 genetik profili, Kladribin, BRAF/MEK inhibitörleri, santral DI ve kemik tutulumu uluslararası uzlaşısı.',
    },
    {
      citation:
        'Vassallo R, Harari S, Tazi A. Current understanding and management of pulmonary Langerhans cell histiocytosis. Thorax. 2017;72(10):937-945 & Orphanet — Adult Pulmonary Langerhans Cell Histiocytosis (ORPHA:79124).',
      type: 'orphan',
      note: 'PLCH’de sigara ilişkisi (> %90), üst–orta lob kistik HRCT paterni, tekrarlayıcı pnömotoraks (%15–25) ve erken DLCO düşüşü.',
    },
    {
      citation:
        'Humbert M, Kovacs G, Hoeper MM, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension (Group 5 PH — PLCH) & Le Pavec J, et al. Pulmonary hypertension in PLCH. Am J Respir Crit Care Med. 2012.',
      type: 'guideline',
      note: 'PLCH ilişkili orantısız Grup 5 PH’de pulmoner venül (PVOD benzeri) tutulumu ve vazodilatörle akciğer ödemi riski.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Pulmonary Langerhans Cell Histiocytosis, Cystic Lung Disease & Diabetes Insipidus.',
      type: 'textbook',
      note: 'N₂O yasağı, düşük basınçlı ventilasyon, pnömotoraks önleme, santral diyabetes insipidus (DDAVP) ve Kladribin ışınlanmış kan ürünü güvenliği.',
    },
  ],
};
