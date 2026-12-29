import { ComorbidityDefinition } from '../../types/comorbidities';

export const lymphangioleiomyomatosis: ComorbidityDefinition = {
  id: 'lymphangioleiomyomatosis',
  name: 'Lenfanjiyoleiyomiyomatozis (LAM · ORPHA:538)',
  englishName:
    'Lymphangioleiomyomatosis (Sporadic LAM & TSC-LAM · ORPHA:538) — Cystic Lung Disease, Recurrent Pneumothorax, Chylothorax, Renal AML & Sirolimus',
  shortCode: 'LAM (Lenfanjiyoleiyomiyomatozis)',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['renal_elektrolit', 'ozel_populasyon', 'kardiyovaskuler'],
  isOrphan: true,
  orphaCode: 'ORPHA:538',
  aliases: [
    'Lenfanjiyoleiyomiyomatozis',
    'Lymphangioleiomyomatosis',
    'LAM',
    'Sporadik LAM',
    'S-LAM',
    'TSC-LAM',
    'Tüberoskleroz',
    'Tuberous Sclerosis',
    'ORPHA:538',
    'Sirolimus',
    'Everolimus',
    'Rapamisin',
    'mTOR İnhibitörü',
    'Renal Anjiyomiyolipom',
    'AML',
    'Wunderlich Sendromu',
    'Şilotoraks',
    'VEGF-D',
    'Kistik Akciğer Hastalığı',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:538) · Doğurganlık Çağı Kadın · Yaygın Kistik Akciğer (Bazaller Dahil)', tone: 'indigo' },
    { label: 'Çok Yüksek Pnömotoraks (%50–80 · Nüks > %70) → N₂O KESİNLİKLE ✕ · Düşük PEEP + Uzun Ekspiryum', tone: 'rose' },
    { label: 'Renal AML (> 4 cm Kanama / Wunderlich!) · Şilotoraks · Gebelik / Östrojen Yasağı', tone: 'amber' },
    { label: 'Sirolimus (Yara İyileşmesi!) · ATS/JRS LAM 2016–2017 · MILES · OrphanAnesthesia', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Uzlaşı & Öksüz Hastalık · ATS/JRS LAM Kılavuzu 2016–2017 · ERS LAM · MILES Çalışması (NEJM) · TSC 2021 · ORPHA:538 · Stoelting’s 8e',
  summary:
    'Lenfanjiyoleiyomiyomatozis (LAM; ORPHA:538), neredeyse tamamen doğurganlık çağındaki kadınları etkileyen, TSC1/TSC2 mutasyonlarına bağlı kontrolsüz mTOR aktivasyonu sonucu düz kas benzeri LAM hücrelerinin akciğer parankimi, hava yolları, lenfatikler ve böbreklerde çoğalmasıyla karakterize nadir, düşük dereceli metastaz yapabilen multisistem bir neoplazidir (Sporadik LAM veya Tüberoskleroz Kompleksi [TSC-LAM]). Toraks BT’de PLCH’nin aksine kostofrenik açılar ve bazaller dahil tüm akciğer alanlarına homojen dağılmış ince duvarlı yuvarlak kistler görülür; hava hapsi (obstrüktif SFT) ve erken DLCO düşüşü belirgindir. Perioperatif yönetimin altı hayati ekseni vardır: (1) Yaşam boyu %50–80 (bazen iki taraflı!) spontan/barotravmatik pnömotoraks riski — N₂O kesinlikle yasak, mümkünse plevradan uzak rejyonal/nöraksiyel anestezi, genel anestezide düşük VT (5–6 mL/kg PBW), düşük PEEP (0–5 cmH₂O) ve oto-PEEP’i önleyen uzun ekspiryum (I:E 1:2,5–1:3); (2) Renal anjiyomiyolipom (AML > 4 cm) kaynaklı ani retroperitoneal kanama (Wunderlich sendromu) riski — hipertansiyon dalgaları ve pron abdominal basıdan kaçınma; (3) Şilotoraks/şilöz asit (hipoalbüminemi, lenfopeni, K vitamini eksikliğine bağlı INR uzaması!); (4) mTOR inhibitörü (Sirolimus/Everolimus) kullananlarda büyük cerrahilerde yara ayrışması/lenfosel nedeniyle multidisipliner preoperatif kesme planı; (5) Östrojen içeren ilaçların kesin yasağı ve gebelikte erken epidural ile Valsalva’dan kaçınma; (6) TSC-LAM’da nörolojik (SEGA/epilepsi), oral anjiyofibrom ve kardiyak rabdomiyom taramasıdır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — N₂O YASAĞI, İKİ TARAFLI PNÖMOTORAKS, RENAL AML KANAMASI VE SİROLİMUS',
    message:
      '1) AZOT PROTOKSİT (N₂O) KESİNLİKLE YASAKTIR! TÜM AKCİĞER ALANLARINA YAYGIN İNCE DUVARLI KİSTLERİ DAKİKALAR İÇİNDE GENİŞLETİP YIRTARAK TEK VEYA İKİ TARAFLI TANSİYON PNÖMOTORAKS YAPAR! 2) MÜMKÜNSE POZİTİF BASINÇLI VENTİLASYONDAN KAÇIN (PLEVRADAN UZAK REJYONAL / UYGUNSA NÖRAKSİYEL) — GENEL ANESTEZİDE VT 5–6 mL/kg PBW · PEEP 0–5 cmH₂O · Pplato < 25–28 cmH₂O · UZUN EKSPİRYUM (I:E 1:2,5–1:3 · OTO-PEEP ✕!) · ODADA POCUS + ACİL TORAKOSTOMİ SETİ HAZIR OLSUN! 3) RENAL ANJİYOMİYOLİPOM (AML > 4 cm) VARSA HİPERTANSİYON PİKLERİ, ÖKSÜRÜK/IKINMA, ANTİKOAGÜLASYON VE PRON ABDOMİNAL BASI ANİ MASİF RETROPERİTONEAL KANAMA (WUNDERLİCH SENDROMU!) TETİKLEYEBİLİR! 4) SİROLİMUS / EVEROLİMUS KULLANAN HASTADA BÜYÜK ELEKTİF CERRAHİ ÖNCESİ YARA AYRIŞMASI VE LENFOSEL RİSKİ NEDENİYLE GÖĞÜS HASTALIKLARI + CERRAH İLE PREOPERATİF İLAÇ KESİMİ (7–14 GÜN) PLANLANMALIDIR! 5) ÖSTROJEN İÇEREN İLAÇLAR KESİNLİKLE YASAKTIR; GEBELİKTE ERKEN EPİDURAL İLE VALSALVA ÖNLENMELİDİR!',
  },
  cockpitHighlights: [
    {
      label: 'Aşırı Pnömotoraks Riski',
      value: '%50–80 PTX · N₂O KESİNLİKLE ✕',
      detail: 'Tüm loblarda yaygın kist (bazaller dahil!). VT 5–6 · PEEP 0–5 · I:E 1:2,5–1:3 (oto-PEEP ✕) · Plevral blok ✕!',
      tone: 'rose',
    },
    {
      label: 'Renal AML & Wunderlich',
      value: 'AML > 4 cm → Ani Kanama!',
      detail: 'S-LAM’da %30–50, TSC-LAM’da %70–80! Hipertansiyon dalgası, öksürük ve pron karın basısından kaçın · Kan hazırlığı!',
      tone: 'amber',
    },
    {
      label: 'Sirolimus / Everolimus',
      value: 'mTOR → Yara Dehisensi!',
      detail: 'Büyük elektif cerrahide 7–14 gün önce kesme + tam yara iyileşmesinde (2–4 hf) yeniden başlama (konsey kararı).',
      tone: 'sky',
    },
    {
      label: 'Şilotoraks & Gebelik',
      value: 'INR / Albümin · Östrojen ✕',
      detail: 'Şilöz kayıpta K vit eksikliği (INR ↑) & lenfopeni! Gebelikte PTX/AML kanaması riski yüksek → erken epidural!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'TSC1/TSC2 Mutasyonu ve mTOR Aktivasyonu: LAM, düz kas belirteçleri (SMA, HMB-45) ve östrojen/progesteron reseptörleri taşıyan klonal LAM hücrelerinin küçük hava yolları, pulmoner damarlar, lenfatikler ve böbreklerde proliferasyonu ile gider. Sporadik LAM (somatik TSC2 mutasyonu) ağırlıklı olarak akciğer, lenfatik ve böbreği tutarken; TSC-LAM (germline TSC1/TSC2) beyin (SEGA, kortikal tüber, epilepsi), kalp (rabdomiyom), cilt/ağız (anjiyofibrom) ve böbrek (çoklu AML, polikistik böbrek) tutulumuyla birliktedir. Serum VEGF-D ≥ 800 pg/mL uyumlu HRCT varlığında cerrahi biyopsi gerektirmeyen yüksek özgüllüklü tanı belirtecidir.',
    'Yaygın Kistik Yıkım, Hava Hapsi (Oto-PEEP) ve Aşırı Pnömotoraks Eğilimi: PLCH’den farklı olarak LAM kistleri ince duvarlı, yuvarlak ve kostofrenik açılar dahil tüm akciğer alanlarına homojen dağılımlıdır. Küçük hava yollarının LAM hücreleriyle daralması ve elastik geri çekilme (recoil) kaybı belirgin obstrüksiyon, hava hapsi (dinamik hiperinflasyon / oto-PEEP) ve erken DLCO düşüşüne yol açar. Hastaların %50–80’inde spontan pnömotoraks gelişir ve plörodez yapılmazsa nüks > %70’tir; pozitif basınçlı ventilasyonda yüksek pik/plato basıncı veya oto-PEEP hızla tek ya da iki taraflı tansiyon pnömotoraksa dönüşür.',
    'Lenfatik Obstrüksiyon — Şilotoraks, Şilöz Asit ve Retroperitoneal Lenfanjiyoleiyomiyomlar: Duktus torasikus ve aksiyel lenfatiklerin infiltrasyonu %10–30 olguda şilotoraks (trigliserit > 110 mg/dL, sütsü efüzyon) ve büyük kistik retroperitoneal/pelvik kitleler oluşturur. Kronik şilöz kayıp hipoalbüminemi, lenfopeni, hipogamaglobülinemi, hipovolemi ve yağda eriyen vitamin (özellikle K vitamini → INR uzaması!) eksikliğine neden olur. Retroperitoneal kitlelere gereksiz biyopsi veya rezeksiyon durdurulamayan şilöz kaçağa yol açabilir.',
    'Renal Anjiyomiyolipom (AML) ve Östrojen Duyarlılığı: Anormal kan damarları, düz kas ve yağ dokusundan oluşan renal AML’ler (> 4 cm veya > 5 mm intralezyonel anevrizma) hipertansif pikler, abdominal travma/bası veya gebelik sırasında ani, yaşamı tehdit eden retroperitoneal hemoraji (Wunderlich sendromu) oluşturabilir. Östrojen LAM hücre proliferasyonunu ve kist/AML komplikasyonlarını doğrudan hızlandırır.',
  ],
  severityClassification: {
    title: 'LAM Klinik Fenotipi, Solunumsal Evre ve Ekstrapulmoner Risk Katmanlaması',
    rows: [
      {
        stage: '1. Hafif / Stabil LAM (FEV1 > %70 · DLCO > %60 · AML < 4 cm)',
        criteria:
          'Az sayıda yaygın ince duvarlı kist, efor toleransı iyi, pnömotoraks veya şilotoraks öyküsü yok, Sirolimus kullanmıyor veya stabil',
        anestheticImplication:
          'Klinik hafif görünse de N₂O KESİNLİKLE YASAK ve kist rüptürü riski daima vardır! Mümkünse plevradan uzak rejyonal/nöraksiyel anestezi; genel anestezide düşük VT, düşük PEEP (0–5 cmH₂O), uzun ekspiryum ve hipertansif pikten kaçınma.',
      },
      {
        stage: '2. Orta–Yaygın Kistik LAM / Tekrarlayan Pnömotoraks veya Şilotoraks',
        criteria:
          'FEV1 %40–70, DLCO %40–60, tekrarlayan pnömotoraks veya plörodez öyküsü, aktif şilotoraks, Sirolimus tedavisi altında',
        anestheticImplication:
          'YÜKSEK BAROTRAVMA, HAVA HAPSİ VE YARA İYİLEŞMESİ RİSKİ! Büyük elektif cerrahide Sirolimus kesim zamanlamasını (7–14 gün) konseyde planla; şilotoraksta INR + albümin + lenfosit gör; odada POCUS + acil torakostomi seti bulundur!',
      },
      {
        stage: '3. İleri LAM / Solunum Yetmezliği veya WHO Grup 5 PH (FEV1 < %40 · DLCO < %40 · Ev O₂)',
        criteria:
          'Ağır obstrüksiyon + hava hapsi, kronik hipoksemi/hiperkapni, EKO’da PH / sağ ventrikül yüklenmesi (olguların ~%7–10’u), akciğer nakli listesinde/adayı',
        anestheticImplication:
          'EKSTREM PERİOPERATİF RİSK! Günübirlik cerrahi YASAK. Mutlaka plevradan uzak rejyonal teknik sorgulanır; genel anestezi zorunluysa invaziv arter, OAB ≥ mPAP, oto-PEEP izlemi, düşük PEEP, post-op ara YBÜ / YBÜ!',
      },
      {
        stage: '4. Yüksek Riskli Ekstrapulmoner / Özel Durum: Büyük Renal AML (> 4 cm), Gebelik veya TSC-LAM',
        criteria:
          'Renal AML > 4 cm / intralezyonel anevrizma, gebelik/doğum, büyük retroperitoneal lenfanjiyoleiyomiyom veya TSC-LAM (SEGA, epilepsi, oral anjiyofibrom, kardiyak rabdomiyom)',
        anestheticImplication:
          'AML > 4 cm’de kan hazırlığı + sıkı KB kontrolü + pron basıdan kaçınma (mümkünse elektif cerrahi öncesi embolizasyon/mTOR); gebelikte erken epidural ile Valsalva’yı kes; TSC’de kraniyal MR/antikonvülzan etkileşimi/zor hava yolu/EKO tara!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Azot Protoksit (N₂O) Kesinlikle Yasak — Düşük PEEP ve Uzun Ekspiryumla Oto-PEEP’i Önle',
      content:
        'LAM’da tüm akciğer alanlarına yayılmış ince duvarlı kistler ve obstrüktif hava hapsi bir aradadır. N₂O kesinlikle kullanılmaz. Genel anestezi kaçınılmazsa O₂/hava karışımı, VT 5–6 mL/kg PBW, düşük PEEP (0–5 cmH₂O), Pplato < 25–28 cmH₂O ve akım–zaman eğrisinin sıfıra dönmesini sağlayan uzun ekspiryum (I:E 1:2,5–1:3, düşük solunum hızı 10–12/dk) uygula; recruitment manevrası yapma!',
    },
    {
      number: 2,
      title: 'Mümkünse Pozitif Basınçlı Ventilasyondan Kaçın — Plevral Riskli Blokları Yasakla',
      content:
        'Spontan solunumu koruyan distal periferik sinir blokları (aksiller, infraklaviküler, femoral/popliteal) veya uygun cerrahilerde nöraksiyel anestezi kist rüptürü riskini dramatik biçimde azaltır. Supraklaviküler, paravertebral, interkostal bloklar ile frenik paralizi yapan interskalen blok ve kör subklavyen kateter KESİNLİKLE YASAKTIR! Nöraksiyel blok öncesinde şilotoraksa bağlı INR uzaması, Sirolimus trombositopenisi, paraspinal lenfanjiyoleiyomiyom veya TSC spinal/intrakraniyal lezyon (KİBAS/SEGA!) dışlanmalıdır.',
    },
    {
      number: 3,
      title: 'Renal Anjiyomiyolipomu (AML > 4 cm) Sorgula — Hipertansiyon Piklerini ve Pron Karın Basısını Önle',
      content:
        'LAM hastalarında renal AML sıklığı %30–80’dir; > 4 cm AML’lerde ani retroperitoneal kanama (Wunderlich sendromu) gelişebilir. Ameliyat öncesi güncel batın BT/MR’ı incele; entübasyon, cerrahi uyarı ve ekstübasyonda ani kan basıncı sıçramalarını (Remifentanil / Esmolol / derin anestezi) önle; pron pozisyonda karın serbest kalacak yastıklama kullan ve açıklanamayan intraoperatif hipotansiyon/Hb düşüşünde ilk ayırıcı tanıya AML kanamasını koy!',
    },
    {
      number: 4,
      title: 'Sirolimus / Everolimus (mTOR İnhibitörü) Yönetimini Cerrah ve Göğüs Hastalıkları ile Planla',
      content:
        'Sirolimus ve Everolimus fibrozis/anjiyogenezi baskılayarak cerrahi yara ayrışması (dehisens), enfeksiyon, bronş anastomoz kaçağı ve lenfosel riskini belirgin artırır. Büyük elektif cerrahilerden 7–14 gün önce (Everolimus için ~5–7 gün) kesilmesi ve yara iyileşmesi güvenceye alınınca (~2–4 hafta sonra) yeniden başlanması standart yaklaşımdır; ancak ağır şilotoraks veya minör girişimlerde bireyselleştirilmiş uzman kararı şarttır.',
    },
    {
      number: 5,
      title: 'Östrojen Yasağı, Gebelikte Erken Epidural ve Şilotoraks Metabolik/Koagülasyon Hazırlığı',
      content:
        'Östrojen içeren ilaçlar LAM progresyonu, pnömotoraks ve AML kanamasını tetiklediği için kesinlikle yasaktır. Gebe LAM hastasında doğumdaki ıkınma/Valsalva intratorasik ve retroperitoneal basıncı tehlikeli düzeyde yükseltir → erken epidural analjezi + yardımlı ikinci evre tercih edilir. Şilotoraks/şilöz asit varsa pre-op INR (K vitamini eksikliği!), albümin, elektrolit ve lenfosit sayısını mutlaka düzelt; retroperitoneal lenfanjiyoleiyomiyomlara gereksiz cerrahi/biyopsi müdahalesinden kaçınılmalıdır.',
    },
    {
      number: 6,
      title: 'TSC-LAM İse Çoklu Sistem Taramasını (Beyin, Hava Yolu, Kalp, Böbrek) Eksiksiz Yap',
      content:
        'Tüberoskleroz eşlik ediyorsa: (1) İntrakraniyal SEGA/hidrosefali (KİBAS varsa spinal/epidural ✕!); (2) Epilepsi ve antikonvülzanların (Karbamazepin, Fenitoin, Fenobarbital) CYP indüksiyonu ile non-depolarizan NMB/opioid direnci ve Sirolimus düzey düşüşü; (3) Gingival/faringeal/laringeal anjiyofibromlara bağlı kanamalı zor hava yolu; (4) Kardiyak rabdomiyom ve WPW/aritmi riski için EKG + EKO kontrolü şarttır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ventilasyon ve Hava Hapsi (Oto-PEEP) Koruması',
      direction: 'down',
      target: 'VT 5–6 mL/kg PBW · PEEP 0–5 cmH₂O · Pplato < 25–28 cmH₂O · I:E 1:2,5–1:3 · N₂O ✕',
      rationale:
        'Yaygın ince duvarlı kistler ve obstrüktif hava hapsinde oto-PEEP veya yüksek plato basıncı tek/iki taraflı tansiyon pnömotoraksı doğrudan tetikler.',
    },
    {
      parameter: 'Kan Basıncı Stabilitesi (Renal AML > 4 cm Varsa)',
      direction: 'avoid_swing',
      target: 'SKB bazalin ±%15–20 içinde · Ani hipertansiyon piklerini (> 140–150 mmHg) kesin önle',
      rationale:
        'İntralezyonel anevrizmalı renal AML’lerde laringoskopi, ağrı veya öksürük kaynaklı hipertansif pikler ani Wunderlich retroperitoneal kanaması başlatabilir.',
    },
    {
      parameter: 'Oksijenasyon ve Sağ Ventrikül (İleri LAM / Grup 5 PH Varsa)',
      direction: 'up',
      target: 'SpO₂ ≥ %92–95 · OAB ≥ 65–70 mmHg (≥ mPAP) · Hiperkapni/asidozdan kaçın',
      rationale:
        'İleri LAM’da (%7–10) gelişen WHO Grup 5 PH, hipoksemi ve hava hapsiyle hızla sağ ventrikül yetmezliğine ilerleyebilir.',
    },
    {
      parameter: 'Sıvı ve Koagülasyon Dengesi (Şilotoraks / AML Riskinde)',
      direction: 'stable',
      target: 'INR < 1,4 (nöraksiyel öncesi) · Övolemi (aşırı kristalloid şilotoraksı artırır!)',
      rationale:
        'Şilöz kayıpta hipoalbüminemi ve K vitamini eksikliği sıktır; aşırı sıvı yüklenmesi plevral effüzyonu ve gaz değişimini bozar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O) — Mutlak Kontrendikasyon',
        detail:
          'Tüm loblardaki yaygın ince duvarlı LAM kistlerine hızla difüze olarak intraoperatif ani ve hatta iki taraflı tansiyon pnömotoraksa yol açar.',
        alternative: 'O₂ / hava karışımı + Sevofluran veya Propofol + Remifentanil TIVA.',
      },
      {
        agent: 'Östrojen İçeren Preparatlar (Kombine OKS, Östrojen HRT) — Mutlak Kontrendikasyon',
        detail:
          'LAM hücreleri östrojen reseptörü taşır; östrojen kistik akciğer yıkımını, pnömotoraks sıklığını ve renal AML büyüme/kanamasını belirgin hızlandırır.',
        alternative: 'ATS/JRS kılavuzu gereği östrojen içermeyen alternatifler (non-hormonal yöntemler veya uzman onayıyla progestinli RİA).',
      },
      {
        agent: 'Supraklaviküler, Paravertebral, İnterkostal ve İnterskalen Bloklar (ve Kör Subklavyen Kateter)',
        detail:
          'Tüm akciğer yüzeyindeki kistlerde iatrojenik plevral ponksiyon dirençli hava kaçağı ve pnömotoraksa; interskalen blok ise frenik sinir felciyle solunum yetmezliğine yol açar.',
        alternative: 'USG eşliğinde plevradan uzak distal bloklar (aksiller, infraklaviküler, femoral/popliteal) veya uygun vakada nöraksiyel anestezi.',
      },
      {
        agent: 'Yüksek PEEP (> 5–6 cmH₂O), Yüksek Tidal Volüm ve Recruitment Manevraları',
        detail:
          'Obstrüktif hava hapsiyle (oto-PEEP) birleştiğinde toplam intratorasik basıncı sıçratıp kist rüptürü ve hemodinamik çöküş yaratır.',
        alternative: 'VT 5–6 mL/kg PBW, PEEP 0–5 cmH₂O, Pplato < 25–28 cmH₂O, uzun ekspiryum (I:E 1:2,5–1:3).',
      },
      {
        agent: 'Ergometrin / Metilergonovin (Obstetrikte — Büyük AML veya Grup 5 PH Varsa)',
        detail:
          'Şiddetli sistemik hipertansiyon pikiyle renal AML rüptürü (Wunderlich) ve pulmoner vazokonstriksiyonla sağ ventrikül çöküşü tetikleyebilir.',
        alternative: 'Yavaş titre edilmiş Oksitosin infüzyonu (bolustan kaçın!) ve gerekirse Misoprostol.',
      },
    ],
    caution: [
      {
        agent: 'Desfluran (Hava Yolu İritasyonu ve Öksürük Riski)',
        detail:
          'Laringospazm ve öksürük intratorasik basıncı fırlatarak hem kist rüptürünü hem de büyük AML’de hipertansif kanamayı tetikleyebilir → Sevofluran veya Propofol TIVA tercih et!',
      },
      {
        agent: 'Antikoagülanlar, Antiagreganlar ve NSAİİ’ler (Renal AML > 4 cm Varsa)',
        detail:
          'Büyük veya anevrizmalı renal AML’de spontan retroperitoneal kanama riskini katlar! Perioperatif tromboprofilaksi ve analjezi kararını üroloji/girişimsel radyoloji ile birlikte ver.',
      },
      {
        agent: 'Güçlü CYP3A4 İnhibitörleri / İndükleyicileri (Sirolimus / Everolimus Alanlarda)',
        detail:
          'Sirolimus/Everolimus CYP3A4 ve P-gp substratıdır! Flukonazol/vorikonazol, klaritromisin, diltiazem/verapamil mTOR toksisitesini (sitopeni, pnömonit) artırırken; rifampisin veya TSC’deki enzim indükleyici antikonvülzanlar (karbamazepin, fenitoin) mTOR düzeyini düşürür.',
      },
      {
        agent: 'Nöraksiyel Anestezi (Şilotoraks Koagülopatisi, Sirolimus Trombositopenisi, Paraspinal Kitle veya TSC-SEGA)',
        detail:
          'Nöraksiyel teknik LAM’da genellikle çok avantajlıdır; ancak öncesinde mutlaka güncel trombosit + INR (K vitamini eksikliği!), paraspinal lenfanjiyoleiyomiyom ve TSC’de intrakraniyal KİBAS (SEGA) dışlanmalıdır!',
      },
      {
        agent: 'Non-Depolarizan NMB ve Opioid Dozları (TSC-LAM’da Antikonvülzan Kullananlarda)',
        detail:
          'Fenitoin/karbamazepin kronik kullanımında Roküronyum/Veküronyum ve Fentanil direnci gelişebilir → kantitatif TOF monitörizasyonu ve Sugammadeks ile tam derlenme doğrula.',
      },
    ],
    preferred: [
      {
        agent: 'Plevradan Uzak Distal Periferik Sinir Blokları ve (Uygun Kontrendikasyonsuz Vakada) Nöraksiyel Anestezi',
        detail:
          'Pozitif basınçlı ventilasyondan ve entübasyon/ekstübasyon basınç piklerinden tamamen kaçınarak LAM’daki en güvenli anestezi yaklaşımını sunar.',
      },
      {
        agent: 'Propofol + Remifentanil TIVA (veya O₂ / Hava + Sevofluran) + Sugammadeks',
        detail:
          'N₂O’suz, düşük hava yolu reaktiviteli, hipertansif pikleri baskılayan (AML koruması!) ve öksürüksüz sakin ekstübasyon sağlayan ideal genel anestezi rejimi.',
      },
      {
        agent: 'İnhale Kısa/Uzun Etkili Bronkodilatörler (Salbutamol / İpratropium)',
        detail:
          'LAM hastalarının %20–30’unda reversibl hava yolu obstrüksiyonu bulunur; perioperatif hava hapsini (oto-PEEP) ve pik basınçlarını azaltmaya yardımcı olur.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'mTOR İnhibitörleri — Sirolimus (Rapamisin) ve Everolimus',
        action: 'individualize',
        actionLabel: 'BÜYÜK ELEKTİF CERRAHİDE 7–14 GÜN ÖNCE KES — MİNÖRDE UZMANLA BİREYSELLEŞTİR',
        timing: 'Büyük açık/torasik/abdominal/pelvik cerrahide Sirolimus (t½ ~60 sa) 7–14 gün, Everolimus (t½ ~30 sa) 5–7 gün önce kesilir; yara iyileşmesi tamamlanınca (~2–4 hafta) yeniden başlanır.',
        rationale: 'mTOR inhibisyonu yara iyileşmesini, anjiyogenezi ve anastomoz sağlamlığını ciddi bozar (dehisens, lenfosel, enfeksiyon); ancak ağır şilotoraks/akciğer fonksiyonunda rebound riski göğüs hastalıkları ile dengelenmelidir!',
      },
      {
        drugClass: 'İnhale Bronkodilatörler (LABA / LAMA / SABA — Obstrüktif LAM’da)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM ET',
        timing: 'Ameliyat sabahı normal doz alınır; gerekirse indüksiyon öncesi nebülize Salbutamol/İpratropium eklenir.',
        rationale: 'Reversibl bronkokonstriksiyonu ve intraoperatif dinamik hiperinflasyonu (oto-PEEP) azaltır.',
      },
      {
        drugClass: 'Antiepileptik İlaçlar (TSC-LAM’da — Levetirasetam, Karbamazepin, Valproat, Vigabatrin vb.)',
        action: 'continue',
        actionLabel: 'KESME — AMELİYAT SABAHI AZ SUYLA VEYA IV EŞDEĞERİYLE DEVAM ET',
        timing: 'Kesintisiz sürdürülür; oral alınamayacaksa IV formülasyona geçilir.',
        rationale: 'Perioperatif nöbetler hem ağır hipoksi hem de yüksek intratorasik/arteriyel basınçla kist ve AML rüptürü tetikler!',
      },
      {
        drugClass: 'Östrojen İçeren Hormonal İlaçlar (Eğer Hâlâ Kullanılıyorsa)',
        action: 'hold',
        actionLabel: 'DERHAL VE KALICI OLARAK KES (ATS/JRS KILAVUZU)',
        timing: 'Tanı veya preoperatif değerlendirme anında kalıcı olarak durdurulur.',
        rationale: 'Östrojen LAM progresyonunu, pnömotoraksı ve renal AML kanamasını hızlandırır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Tedavi Edilmemiş Pnömotoraks veya Stabilize Olmamış Yeni Şilotoraks',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE',
      detail:
        'Pozitif basınçlı ventilasyon altında hızla tansiyon pnömotoraksa ilerler; önce tüp torakostomi / drenaj (ve gerekirse plörodez / Sirolimus ile kontrol) sağlanmalıdır.',
    },
    {
      condition: 'Büyük (> 4 cm) veya Anevrizmalı (> 5 mm) / Yeni Kanamış Semptomatik Renal AML (Büyük Elektif Cerrahi Öncesi)',
      decision: 'defer',
      decisionLabel: 'ERTELE — ÖNCE EMBOLİZASYON / mTOR DEĞERLENDİR',
      detail:
        'Perioperatif hipertansif pikler veya antikoagülasyonla katastrofik Wunderlich retroperitoneal kanama riski yüksektir; üroloji/girişimsel radyoloji ile profilaktik selektif arteriyel embolizasyon veya mTOR küçültmesi planlanır.',
    },
    {
      condition: 'Büyük Elektif Cerrahi Öncesi Sirolimus / Everolimus Kesim Planı Yapılmamış Olması',
      decision: 'individualize',
      decisionLabel: 'CERRAH + GÖĞÜS HASTALIKLARI KONSEYİYLE PLANLA',
      detail:
        'Yüksek yara ayrışması, anastomoz kaçağı veya lenfosel riskli büyük elektif ameliyatlarda 7–14 günlük pre-op ara verilmesi için takvim ortak belirlenir.',
    },
    {
      condition: 'Şilotoraksa Bağlı Düzeltilmemiş Koagülopati (INR ↑), Ağır Hipoalbüminemi veya Solunumsal Alevlenme',
      decision: 'defer',
      decisionLabel: 'OPTİMİZE EDENE KADAR ERTELE',
      detail:
        'K vitamini replasmanı, beslenme/elektrolit desteği (orta zincirli trigliserit [MCT] diyeti / Sirolimus) ve solunumsal stabilizasyon sağlanmalıdır.',
    },
    {
      condition: 'Stabil Kistik LAM (Aktif PTX / Büyük Kanamalı AML Yok, Güncel SFT/BT/EKO Tamam)',
      decision: 'proceed',
      decisionLabel: 'KİST VE AML KORUYUCU PROTOKOLLE DEVAM',
      detail:
        'N₂O yasağı, mümkünse plevradan uzak rejyonal/nöraksiyel teknik, genel anestezide düşük PEEP + uzun ekspiryum ve POCUS/torakostomi hazırlığıyla güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'LAM alt tipini (Sporadik LAM vs TSC-LAM), tanı yılını, geçmiş spontan/iki taraflı pnömotoraks sayısını ve plörodez/toraks cerrahisi öyküsünü ayrıntılı sorgula (geçirilmiş plörodez toraks içi yoğun yapışıklık yaratır ama kontralateral pnömotoraks riskini ortadan kaldırmaz!).',
        'Şilotoraks, şilöz asit veya retroperitoneal/pelvik lenfanjiyoleiyomiyom öyküsünü (karın şişliği, gün içi değişen kitle, alt ekstremite ödemi) sorgula.',
        'Renal anjiyomiyolipom (AML) varlığını, en büyük çapını (> 4 cm kritik eşik!), intralezyonel anevrizma veya geçirilmiş retroperitoneal kanama/embolizasyon öyküsünü mutlaka belgele.',
        'mTOR inhibitörü (Sirolimus / Everolimus) dozunu, son kan düzeyini, oral mukozit/stomatit veya ilaç ilişkili pnömonit belirtilerini ve östrojen maruziyetini sorgula.',
        'TSC-LAM şüphesi/tanısında nöbet öyküsü, antiepileptik ilaçlar, baş ağrısı/KİBAS (SEGA), ağız içi/gingival/faringeal anjiyofibromlar (kanamalı zor hava yolu!) ve böbrek fonksiyonlarını muayene et.',
      ],
      diagnosticsAndLabs: [
        'Güncel Toraks HRCT ve Akciğer Grafisi: Kist yoğunluğu, gizli küçük pnömotoraks, şilotoraks (plevral effüzyon) ve geçirilmiş plörodez bulgularını gör.',
        'Güncel SFT + DLCO + Oda Havası SpO₂ (+ ileri vakada AKG): FEV1, FEV1/FVC (obstrüksiyon/hava hapsi) ve DLCO (erken gaz değişim kaybı) değerlerini kaydet.',
        'Batın / Pelvis BT veya MR (Son 6–12 Ay): Renal AML boyutu (> 4 cm!), intralezyonel anevrizma, retroperitoneal lenfanjiyoleiyomiyom (vena kava/üreter/paraspinal bası) taraması — büyük cerrahi öncesi zorunludur!',
        'Transtorasik EKO + 12 Derivasyonlu EKG: FEV1 < %50, DLCO < %50, hipoksemi veya TSC-LAM varsa WHO Grup 5 PH (sPAP, TAPSE, RV) ve TSC kardiyak rabdomiyom/WPW açısından değerlendir.',
        'Laboratuvar: Hemogram (Sirolimus kaynaklı anemi/trombositopeni, şilöz kayıpta lenfopeni), PT/INR + aPTT (şilotoraksta K vitamini eksikliği!), albümin, kreatinin/eGFR (AML veya TSC2/PKD1 böbrek tutulumu), elektrolitler ve gereğinde kan grubu/cross-match (AML > 4 cm!).',
      ],
      optimizationAndConsults: [
        'Göğüs Hastalıkları + Cerrah + Anestezi Ortak Konseyi: Büyük elektif cerrahi öncesi Sirolimus/Everolimus kesim zamanlaması (7–14 gün) ve post-op yeniden başlama planı yazılı olarak kararlaştırılmalıdır.',
        'Üroloji / Girişimsel Radyoloji Konsültasyonu: > 4 cm veya anevrizmalı renal AML varsa büyük elektif cerrahi veya planlı gebelik öncesi selektif arteriyel embolizasyon veya mTOR tedavisiyle küçültme değerlendirilir.',
        'Şilotoraks/şilöz kayıp varsa K vitamini/albümin düzeltmesi ve solunum sıkıntısı yapan geniş effüzyonda preoperatif torasentez planlanır.',
        'Doğurganlık çağındaki her LAM hastasında gebelik testi yap ve östrojen içeren tüm ilaçların kesildiğini doğrula.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih — Pozitif Basınçlı Ventilasyondan Kaçınan Teknikler: Uygun ekstremite cerrahilerinde USG eşliğinde plevradan uzak distal bloklar (aksiller, infraklaviküler, femoral/popliteal); uygun alt batın/pelvik/obstetrik cerrahilerde (INR, trombosit, paraspinal kitle ve TSC-SEGA dışlandıktan sonra!) nöraksiyel anestezi (spinal / epidural / CSE).',
        'Supraklaviküler, paravertebral, interkostal ve interskalen bloklar ile kör subklavyen ven kateteri KESİNLİKLE YASAKTIR!',
        'Genel anestezi gerekliyse N₂O’suz O₂/hava + Propofol/Remifentanil TIVA (veya Sevofluran); kısa seçilmiş vakalarda düşük basınçlı supraglottik hava yolu (LMA) ile spontan/asiste ventilasyon düşünülebilir (aspirasyon riski yoksa ve düşük tepe basınçlarında sızıntısız oturuyorsa!).',
      ],
      monitoringAndAccess: [
        'Büyük cerrahi, ileri LAM (FEV1/DLCO < %40), Grup 5 PH veya büyük renal AML (> 4 cm) varlığında indüksiyon öncesi invaziv arteriyel kateterizasyon (ani hipertansiyon piklerini ve olası Wunderlich/pnömotoraks şokunu saniyeler içinde yakalamak için!).',
        'AML > 4 cm veya torasik (plörodezli) cerrahide iki adet geniş çaplı IV damar yolu ve hazır cross-match eritrosit süspansiyonu.',
        'Sürekli kapnografi, inspiratuvar/ekspiratuvar akım–zaman ve basınç–hacim eğrileri (oto-PEEP ve ani kompliyans düşüşünü anında görmek için!), nöromusküler TOF monitörü.',
        'Ameliyathanede yatak başı POCUS (akciğer kayması + batın/retroperiton serbest sıvı değerlendirmesi!) ve acil iğne/parmak torakostomi + göğüs tüpü seti el altında hazır bulundurulur.',
      ],
      airwayManagement: [
        'Laringoskopi sırasında sempatik/hipertansif yanıtı (AML kanama riski!) ve öksürüğü (kist rüptürü riski!) tam baskılamak için yeterli derinlikte indüksiyon (Remifentanil / Fentanil + Propofol + Lidokain) sağla.',
        'TSC-LAM’da gingival, faringeal veya laringeal anjiyofibromlar kolay kanayabilir → video laringoskop ile nazik, atravmatik entübasyon yap; nazotrakeal entübasyondan kaçın.',
        'Maske ventilasyonda yüksek inspiratuvar basınçlardan (< 15–18 cmH₂O) kaçın; indüksiyon sonrası solunum seslerini iki taraflı ve eşit olarak hemen doğrula.',
      ],
      inductionAndMaintenance: [
        'N₂O KESİNLİKLE KULLANILMAZ! Propofol + Remifentanil TIVA veya O₂/hava + Sevofluran ile pürüzsüz anestezi idamesi sağla (Desfluran’dan kaçın).',
        'Renal AML > 4 cm olan hastalarda cerrahi uyarıya bağlı hipertansif sıçramaları kısa etkili titre ajanlarla (Remifentanil, Esmolol veya Nikardipin/Clevidipin) derhal bastır.',
        'Laparoskopi gerekiyorsa pnömoperitoneum basıncını mümkün olan en düşük düzeyde (8–10 mmHg) tut, Trendelenburg süresini kısalt ve tepe/plato basınçları yükselirse (veya açıklanamayan hipoksemi/hipotansiyon gelişirse) pnömotoraks/kapnotoraks açısından derhal POCUS yap!',
      ],
      ventilationFluidPosition: [
        'Kist ve Oto-PEEP Koruyucu Ventilasyon: VT 5–6 mL/kg PBW, düşük PEEP (0–5 cmH₂O), Pplato < 25–28 cmH₂O (ideal < 25 cmH₂O), düşük solunum hızı (10–12/dk) ve uzun ekspiryum (I:E 1:2,5–1:3). Her ekspiryum sonunda akım eğrisinin sıfıra döndüğünü kontrol et (oto-PEEP varsa hızı düşür ve ekspiryumu uzat!). Recruitment manevrası YAPMA!',
        'Sıvı Yönetimi: Hedefe yönelik kısıtlayıcı övolemi — şilotoraks/hipoalbüminemi veya PH zemininde aşırı kristalloid akciğer ödemi ve effüzyon artışına yol açar; AML kanamasında dengeli kan ürünü replasmanına hazır ol.',
        'Pozisyonlama: Büyük renal AML veya retroperitoneal lenfanjiyoleiyomiyom varlığında pron pozisyonda karın/böbrek üzerine doğrudan basıdan kesinlikle kaçın (karın boşta kalacak çerçeve/yastıklama kullan); vena kava basısına dikkat et.',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz, ıkınmasız ve hipertansif piksiz sakin ekstübasyon şarttır! (Düşük doz Remifentanil infüzyonu, IV Lidokain 1–1,5 mg/kg veya Deksmedetomidin desteği + Sugammadeks ile TOF ≥ 0,95 tam derlenme).',
        'Ekstübasyon öncesi ve sonrası iki taraflı akciğer oskültasyonu + gereğinde hızlı POCUS ile gizli pnömotoraks dışlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İleri LAM (FEV1/DLCO < %40), Grup 5 PH, büyük AML (> 4 cm), torasik/abdominal büyük cerrahi veya intraoperatif yüksek hava yolu basıncı yaşayan hastalar en az 24 saat yakın izlem (ara YBÜ / YBÜ) altında tutulmalıdır.',
        'Geç başlangıçlı pnömotoraks (ilk 24–72 saatte yeni göğüs ağrısı, dispne, taşikardi, SpO₂ düşüşü) ve geç AML kanaması (yan/karın ağrısı, Hb düşüşü, hipotansiyon, hematüri) açısından düşük eşikli POCUS / akciğer grafisi / BT çekilmelidir.',
        'Post-op rutin yüksek basınçlı NIV/CPAP’tan kaçın; gerekirse düşük basınçlı destek veya nazal oksijen / HFNC tercih edilir.',
      ],
      analgesiaStrategy: [
        'Multimodal, opioid koruyucu analjezi (Parasetamol, plevradan uzak rejyonal bloklar veya uygun vakada epidural) — aşırı opioid solunum depresyonu ve hiperkapniyle PH’yi kötüleştirirken, yetersiz analjezi taşikardi/hipertansiyonla AML kanaması ve öksürükle kist rüptürü riskini artırır.',
        'Büyük renal AML (> 4 cm) veya böbrek fonksiyon bozukluğu (TSC2/PKD1) varsa NSAİİ’lerden kaçın!',
      ],
      delayedComplicationsAndResumeMeds: [
        'mTOR İnhibitörü (Sirolimus / Everolimus) Yeniden Başlanması: Cerrah yara kenarlarının sağlıklı kapandığını ve drenajın/lenfoselin gerilediğini doğruladıktan sonra (genellikle post-op 2–4. hafta) göğüs hastalıkları onayıyla yeniden başlanır; bu dönemde şilotoraks nüksü veya dispne artışı açısından yakın izlem yapılır.',
        'Hava Yolculuğu ve Dalış Uyarısı (Taburculuk Eğitimi): Aktif/yeni pnömotoraksı olan hasta iyileşmeden uçağa binmemelidir; stabil LAM hastasında uçuş riski bireysel değerlendirilir, tüplü dalış (SCUBA) ise kalıcı olarak yasaktır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'lam-obstetric-estrogen',
      title: 'Gebelik, Obstetrik Anestezi ve Östrojen Yasağı',
      badge: 'Obstetrik Yüksek Risk',
      tone: 'rose',
      items: [
        'Östrojen Yasağı: LAM hücreleri östrojen/progesteron reseptörü içerir; tüm östrojen içeren kontraseptifler ve hormon replasman tedavileri kesinlikle yasaktır.',
        'Gebelik Riskleri: Gebelikte spontan pnömotoraks, şilotoraks, hızlı FEV1 kaybı ve renal AML rüptürü (Wunderlich sendromu) sıklığı belirgin artar (özellikle 2.–3. trimester ve doğum sırasında!). Pre-konsepsiyon veya erken gebelikte > 4 cm AML embolizasyonu gündeme gelir.',
        'Vajinal Doğumda Erken Epidural: Doğum eyleminde ağrıya bağlı hipertansiyonu ve 2. evredeki şiddetli ıkınma/Valsalva basınç piklerini engellemek için ERKEN EPİDURAL ANALJEZİ + yardımlı 2. evre (vakum/forseps) en güvenli yaklaşımdır.',
        'Sezaryen Anestezisi: Pozitif basınçlı ventilasyondan kaçınmak için nöraksiyel anestezi (spinal / CSE / epidural) genel anesteziye güçlü biçimde tercih edilir! Genel anestezi zorunluysa N₂O ✕, düşük VT/PEEP, uzun ekspiryum ve odada torakostomi seti hazır olmalıdır.',
        'Uterotonik Seçimi: Oksitosin yavaş infüzyonla verilir; Ergometrin/Metilergonovin (ve ağır PH varsa Karboprost) hipertansif pikle AML rüptürü ve PVR artışı yapabileceğinden kaçınılır.',
      ],
      note: 'Sirolimus gebelikte teratojenite/fetal büyüme kısıtlılığı nedeniyle rutin olarak kesilir veya yalnızca hayati endikasyonda multidisipliner kararla değerlendirilir.',
    },
    {
      id: 'lam-aml-wunderlich',
      title: 'Renal Anjiyomiyolipom (AML > 4 cm) ve Wunderlich Sendromu Yönetimi',
      badge: 'Kanama Tuzağı',
      tone: 'amber',
      items: [
        'Sıklık ve Kritik Eşik: Sporadik LAM’da %30–50, TSC-LAM’da %70–80 oranında böbrekte AML bulunur. Çapı > 4 cm olan veya içinde > 5 mm mikroanevrizma barındıran AML’ler spontan/perioperatif retroperitoneal kanama (Wunderlich sendromu) açısından yüksek risklidir.',
        'İntraoperatif Tetikleyiciler: Laringoskopi/ekstübasyondaki ani hipertansiyon pikleri, yetersiz analjezi, öksürük/ıkınma, pron pozisyonda doğrudan karın basısı ve perioperatif antikoagülasyon/antiagreganlar.',
        'Tanıma ve Müdahale: Açıklanamayan ani hipotansiyon, taşikardi, hızlı hemoglobin düşüşü, karın/yan dolgunluğu veya hematüri geliştiğinde (tansiyon pnömotoraks dışlandıktan hemen sonra!) yatak başı FAST/batın USG yap, agresif kan ürünü replasmanı başlat ve acil selektif renal arter embolizasyonu (girişimsel radyoloji) / üroloji çağır.',
      ],
    },
    {
      id: 'lam-sirolimus-mtor',
      title: 'Sirolimus / Everolimus (MILES Çalışması) — Perioperatif Kesme & Başlama Protokolü',
      badge: 'mTOR Farmakolojisi',
      tone: 'sky',
      items: [
        'Neden Kullanılır?: MILES çalışması (McCormack et al., NEJM 2011) Sirolimus’un FEV1 ≤ %70 olan LAM hastalarında akciğer fonksiyon kaybını durdurduğunu, yaşam kalitesini artırdığını ve şilöz efüzyon/lenfanjiyoleiyomiyomları küçülttüğünü göstermiştir.',
        'Neden Cerrahide Sorun Yaratır?: mTOR inhibisyonu fibroblast çoğalmasını, anjiyogenezi ve doku iyileşmesini baskılar → cerrahi yara ayrışması (dehisens), bronş/bağırsak anastomoz kaçağı, dirençli lenfosel, mukozit ve sitopeni (trombositopeni/anemi) riskini artırır.',
        'Zamanlama Kuralı: Büyük elektif cerrahilerden 7–14 gün önce Sirolimus (yarı ömür ~60 saat), 5–7 gün önce Everolimus (yarı ömür ~30 saat) göğüs hastalıkları + cerrah onayıyla kesilir; yara iyileşmesi güvenceye alındığında (~2–4 hafta sonra) yeniden başlanır. Minör yüzeyel girişimlerde genellikle kesilmesi gerekmez; ağır şilotoraksta ise kesim sırasında efüzyon artışı yakın izlenmelidir.',
        'Akciğer Nakli Notu: Akciğer nakli sonrası erken dönemde bronşiyal anastomoz ayrışması riski nedeniyle mTOR inhibitörleri nakil öncesi kesilir ve anastomoz tam iyileşene dek (en az 3 ay) başlanmaz.',
      ],
    },
    {
      id: 'lam-chylothorax-tsc',
      title: 'Şilotoraks / Retroperitoneal Kitleler ve TSC-LAM Çoklu Sistem Kontrolü',
      badge: 'Multisistem',
      tone: 'indigo',
      items: [
        'Şilotoraks Metabolik ve Koagülasyon Etkileri: Kronik şilöz drenaj ciddi hipoalbüminemi, lenfopeni (fırsatçı enfeksiyon!), hipogamaglobülinemi, hipovolemi ve yağda eriyen K vitamini eksikliğine bağlı INR uzaması yapar → nöraksiyel blok öncesi INR mutlaka kontrol edilmeli ve gerekirse K vitamini verilmelidir.',
        'Retroperitoneal Lenfanjiyoleiyomiyom Tuzağı: Büyük kistik retroperitoneal/pelvik kitleler over/lenfoma tümörüyle karıştırılabilir; bu kitlelerin gereksiz cerrahi biyopsi veya eksizyonu durdurulamayan şilöz asit ve lenfatik fistüle yol açar (birinci basamak tedavi cerrahi değil Sirolimus’tur!).',
        'TSC-LAM Kontrol Listesi: (1) Beyin: Subependimal dev hücreli astrositom (SEGA) / obstrüktif hidrosefali (KİBAS varsa nöraksiyel ✕!) ve dirençli epilepsi; (2) Hava Yolu: Gingival/oral/faringeal anjiyofibrom kanaması; (3) Kalp: Rabdomiyom, WPW ve aritmiler; (4) Böbrek: Çoklu AML ve TSC2/PKD1 bitişik gen sendromuna bağlı erken polikistik böbrek yetmezliği.',
      ],
    },
    {
      id: 'lam-vs-plch',
      title: 'Kistik Akciğer Ayırıcı Tanı Özeti — LAM vs PLCH (Nöbet Karşılaştırması)',
      badge: 'Ayırıcı Tanı',
      tone: 'teal',
      items: [
        'Demografi & Sigara: LAM neredeyse tamamen doğurganlık çağı kadınlarda ve sigaradan BAĞIMSIZDIR (östrojen duyarlı); PLCH > %90–95 yoğun sigara içicilerinde (kadın/erkek eşit) görülür.',
        'Toraks BT Dağılımı: LAM’da kostofrenik açılar ve bazaller dahil TÜM loblarda homojen, ince duvarlı yuvarlak kistler vardır; PLCH’de üst–orta lob baskın, kostofrenik açıları koruyan yıldızsı nodüller ve garip şekilli kistler görülür.',
        'Ortak Kırmızı Bayrak: Her ikisinde de N₂O KESİNLİKLE YASAK, yüksek PEEP ve recruitment ✕, plevral riskli bloklar ✕; ancak LAM’da pnömotoraks riski (%50–80) ve obstrüktif hava hapsi (oto-PEEP) daha da belirgindir.',
        'Ayırt Edici Ekstrapulmoner Tuzaklar: LAM’da renal AML (Wunderlich kanaması!), şilotoraks, gebelik/östrojen krizi, Sirolimus yara iyileşmesi ve TSC tutulumu; PLCH’de ise orantısız PVOD-benzeri Grup 5 PH, santral diyabetes insipidus (DDAVP), osteolitik kemik/vertebra lezyonu ve Kladribin (ışınlanmış kan ürünü) ön plandadır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut Kist Rüptürü / Tansiyon Pnömotoraks Krizi (ve AML Wunderlich Ayrımı)',
    subtitle: 'Ani Pik/Plato Basınç Artışı + Hipoksemi + Hipotansiyon (Tek veya İki Taraflı PTX vs Retroperitoneal Kanama)',
    triggers: [
      'Yanlışlıkla N₂O uygulanması, yüksek PEEP / recruitment manevrası veya fark edilmeyen oto-PEEP (hava hapsi)',
      'Öksürük, yüzeyel anestezi, laparoskopik pnömoperitoneum veya santral venöz kateter / blok girişimi',
      'Hipertansif pik, ıkınma veya pron basıyla tetiklenen renal AML rüptürü (hava yolu basıncı normal kalırken derin hemorajik şok!)',
    ],
    recognition: [
      'Tansiyon Pnömotoraks: Ani pik/plato hava yolu basıncı artışı, kompliyans çöküşü, tek taraflı (bazen İKİ TARAFLI!) solunum sesi kaybı, ani SpO₂ + EtCO₂ düşüşü, boyun ven dolgunluğu ve obstrüktif şok (POCUS: akciğer kayması ✕ + stratosfer/barkod işareti!).',
      'Ayırıcı Tanı — Renal AML Rüptürü (Wunderlich): Hava yolu basınçları ve akciğer kayması NORMAL iken açıklanamayan ani derin hipotansiyon, taşikardi, hızlı Hb düşüşü ve FAST/batın USG’de retroperitoneal/perinefrik hematom veya serbest sıvı!',
    ],
    immediateSteps: [
      '1. N₂O varsa DERHAL KAPAT, FiO₂ %100’e çıkar, PEEP’i 0 cmH₂O’ya indir, manuel düşük basınçlı ventilasyona geç ve cerrahı uyar (laparoskopiyse pnömoperitoneumu derhal söndür!).',
      '2. Yatak başı hızlı POCUS ile iki hemitoraksta akciğer kaymasını kontrol et (LAM’da pnömotoraks İKİ TARAFLI olabilir!); ETT tıkanıklığı/bronkospazmı hızlıca dışla.',
      '3. Tansiyon Pnömotoraks Doğrulanırsa / Klinik Ağırsa GRAFİ BEKLEME: Etkilenen tarafa 4.–5. interkostal aralık ön–orta aksiller hattan (veya 2. İKA midklaviküler) acil iğne / parmak torakostomi yap ve kapalı su altı drenajlı göğüs tüpü yerleştir (iki taraflıysa her iki tarafa!).',
      '4. Akciğerler normal ve PTX dışlandıysa (özellikle AML > 4 cm hastada): Acil FAST/retroperitoneal USG + kan gazı/Hb bak, masif hemoraji protokolünü (eritrosit/TDP/TXA) aktive et ve acil selektif renal arter embolizasyonu / üroloji müdahalesi organize et.',
      '5. Hemodinami stabilize olduktan sonra hasta ekstübe edilmeden veya kontrollü olarak YBÜ’ye alınır; göğüs cerrahisi ile kalıcı hava kaçağı/plörodez planı yapılır.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=tension-pneumothorax',
    portalEmergencyLabel: 'Tansiyon Pnömotoraks Acil Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'N₂O kapalı / gaz mikseri kilitli (O₂ / hava hazır); PEEP 0–5 cmH₂O, VT 5–6 mL/kg PBW, uzun ekspiryum (I:E 1:2,5–1:3) ayarlandı.',
    'Plevral riskli blok (supraklaviküler/paravertebral/interkostal/interskalen) ve kör subklavyen girişim kesinlikle plan dışı.',
    'Güncel batın BT/MR’da renal AML boyutu (< 4 cm vs > 4 cm) kontrol edildi; > 4 cm ise kan ürünü + sıkı KB kontrolü + pron bası önlemi hazır.',
    'Sirolimus / Everolimus kullanımı ve büyük cerrahi öncesi 7–14 günlük kesim kararı göğüs hastalıkları + cerrah ile teyit edildi.',
    'Şilotoraks / şilöz asit varsa INR (K vitamini!), albümin, trombosit ve lenfosit kontrol edildi.',
    'TSC-LAM ise SEGA/KİBAS, epilepsi/antikonvülzan etkileşimi, oral anjiyofibrom (zor hava yolu) ve EKG/EKO tarandı.',
    'Doğurganlık çağında östrojen yasağı doğrulandı; gebelik varsa erken epidural ve Ergometrin yasağı planlandı.',
    'Ameliyathanede yatak başı POCUS ve acil iğne/parmak torakostomi + göğüs tüpü seti el altında hazır.',
  ],
  contextualLinks: [
    {
      label: 'Pnömotoraks (Perioperatif Yönetim, N₂O Fiziği ve POCUS)',
      href: '#arac=comorbidities&sub=pneumothorax',
      badge: 'Komorbidite',
    },
    {
      label: 'Tansiyon Pnömotoraks — Acil Dekompresyon Protokolü',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil Kriz',
    },
    {
      label: 'Plevral Efüzyonlar (Şilotoraks ve Torasentez Yönetimi)',
      href: '#arac=comorbidities&sub=pleural-effusion',
      badge: 'Komorbidite',
    },
    {
      label: 'Tüberoz Skleroz Kompleksi — TSC (ORPHA:805 · SEGA, Rabdomiyom, AML & TSC-LAM)',
      href: '#arac=comorbidities&sub=tuberous-sclerosis',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Pulmoner Langerhans Hücreli Histiyositoz (PLCH — Kistik Ayırıcı Tanı)',
      href: '#arac=comorbidities&sub=pulmonary-langerhans-cell-histiocytosis',
      badge: 'Öksüz · Kistik İAH',
    },
    {
      label: 'Pulmoner Hipertansiyon (WHO Grup 5 & Sağ Ventrikül)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'Preoperatif Pulmoner Risk & Solunum Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-op Modül',
    },
  ],
  references: [
    {
      citation:
        'McCormack FX, Gupta N, Finlay GR, et al. Official American Thoracic Society/Japanese Respiratory Society Clinical Practice Guidelines: Lymphangioleiomyomatosis Diagnosis and Management. Am J Respir Crit Care Med. 2016;194(6):748-761.',
      type: 'guideline',
      note: 'Sirolimus endikasyonları, VEGF-D ≥ 800 pg/mL, plörodez ve östrojen yasağı için temel kılavuz.',
    },
    {
      citation:
        'Gupta N, Finlay GA, Kotloff RM, et al. Lymphangioleiomyomatosis Diagnosis and Management: High-Resolution Chest Computed Tomography, Transbronchial Lung Biopsy, and Pleural Disease Management (ATS/JRS Guideline). Am J Respir Crit Care Med. 2017;196(10):1337-1348.',
      type: 'guideline',
      note: 'İlk pnömotoraksta plörodez ve şilotoraks yönetim önerileri.',
    },
    {
      citation:
        'McCormack FX, Inoue Y, Moss J, et al. Efficacy and safety of sirolimus in lymphangioleiomyomatosis (MILES Trial). N Engl J Med. 2011;364(17):1595-1606.',
      type: 'trial',
      note: 'Sirolimus’un FEV1 kaybını stabilize ettiğini kanıtlayan dönüm noktası randomize kontrollü çalışma.',
    },
    {
      citation:
        'Orphanet (ORPHA:538) & OrphanAnesthesia — Anaesthesia recommendations for Lymphangioleiomyomatosis / Tuberous Sclerosis Complex; Johnson SR, Cordier JF, Lazor R, et al. European Respiratory Society guidelines for the diagnosis and management of LAM. Eur Respir J. 2010;35(1):14-26.',
      type: 'orphan',
      note: 'N₂O yasağı, düşük PEEP/oto-PEEP koruması, obstetrik epidural, AML kanaması ve mTOR perioperatif yönetimi.',
    },
    {
      citation:
        'Northrup H, Aronow ME, Bebin EM, et al. Updated International Tuberous Sclerosis Complex Diagnostic Criteria and Surveillance and Management Recommendations. Pediatr Neurol. 2021;123:50-66.',
      type: 'guideline',
      note: 'TSC-LAM’da AML (> 4 cm embolizasyon/mTOR), SEGA, epilepsi ve kardiyak rabdomiyom taraması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th ed. Elsevier, 2022; Chapter on Restrictive/Cystic Lung Diseases & Rare Multisystem Disorders.',
      type: 'textbook',
    },
  ],
};
