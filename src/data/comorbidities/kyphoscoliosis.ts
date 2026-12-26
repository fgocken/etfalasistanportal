import { ComorbidityDefinition } from '../../types/comorbidities';

export const kyphoscoliosis: ComorbidityDefinition = {
  id: 'kyphoscoliosis',
  name: 'Kifoskolyoz (Kifoz ve Skolyoz)',
  englishName:
    'Kyphoscoliosis (Kyphosis & Scoliosis) — Extrinsic Restrictive Lung Disease, Non-Spine Surgery, Obstetrical / Neuraxial Approach & Corrective Spine Pearls',
  shortCode: 'Kifoskolyoz',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['norolojik_noromuskuler', 'kardiyovaskuler'],
  aliases: [
    'Kifoskolyoz',
    'Kyphoscoliosis',
    'Skolyoz',
    'Scoliosis',
    'Kifoz',
    'Kyphosis',
    'Kostovertebral Deformite',
    'Cobb Açısı',
    'Cobb Angle',
    'Göğüs Duvarı Restriktif Hastalığı',
    'Ekstrensek Restriktif Akciğer',
    'Kulaç Uzunluğu',
    'Arm Span',
    'Skolyoz Gebelik',
    'Skolyoz Sezaryen',
    'Spinal Füzyon Epidural',
    'Omurga USG',
    'Skolyoz Cerrahisi',
    'IONM',
    'SSEP',
    'TcMEP',
    'POVL',
    'Postoperatif Görme Kaybı',
    'Stagnara Wake-Up Testi',
  ],
  tags: [
    { label: 'Cobb > 65° Restriktif · > 70° Semptomatik · > 100° Hiperkapni ve Grup 3 PH', tone: 'indigo' },
    { label: 'Omurga Dışı Cerrahi: Sırtüstü Yatamama · Laparoskopi CO₂ · Nöraksiyel USG', tone: 'amber' },
    { label: 'Etiyolojiyi Dışla: Nöromusküler (DMD / SMA!) · Marfan · Ankilozan Spondilit', tone: 'rose' },
    { label: 'Kulaç Uzunluğu (SFT / PBW) · Frenik Blok ✕ · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ESC/ERS Grup 3 PH 2022 · Chin et al. Omurga USG RKÇ · ASA POVL 2019 · Stoelting’s 8. Baskı · Miller’s 10. Baskı',
  summary:
    'Kifoz (torasik ön-arka eğrilik artışı), skolyoz (≥ 10° lateral eğrilik + vertebral rotasyon) ve kifoskolyoz, göğüs duvarı kompliyansını azaltarak ekstrensek restriktif akciğer hastalığına yol açar. İnterstisyel akciğer hastalığından (İAH) temel farkı alveolokapiller membranın sağlam olmasıdır (FVC ↓, TLC ↓, FRC ↓, FEV₁/FVC normal, hacme düzeltilmiş DLCO/VA [KCO] normal!). Solunumsal risk Cobb açısıyla paraleldir: > 60–65° restriktif bozukluk, > 70° efor dispnesi ve uyku hipoventilasyonu, > 100° ise kronik hiperkapni ve WHO Grup 3 pulmoner hipertansiyon (kor pulmonale) gelişir. Günlük anestezi pratiğinde bu hastalar en sık omurga dışı cerrahilerle (genel cerrahi/laparoskopi, ortopedi, sezaryen/doğum analjezisi, üroloji) karşımıza çıkar: (1) Altta yatan nöromusküler (DMD/SMA — Süksinilkolin ve DMD’de volatil yasağı!) veya sendromik (Marfan, Ankilozan Spondilit) etiyolojiyi dışla; (2) Kısaltılmış boy yerine kulaç uzunluğuyla SFT ve PBW hesapla; (3) Ağır kifozda sırtüstü yatamama ve zor hava yolunu yönet; (4) Laparoskopide düşük basınçlı pnömoperitonyum (8–10 mmHg) ve CO₂/RV kontrolü sağla; (5) Nöraksiyel girişimde omurga USG kullan, dar kanalda yüksek spinal bloktan ve üst ekstremitede interskalen bloktan kaçın!',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ALTTA YATAN HASTALIK, COBB > 100°, LAPAROSKOPİ VE YÜKSEK SPİNAL',
    message:
      '1) HER SKOLYOZU İDİYOPATİK SANMA! NÖROMUSKÜLER SKOLYOZDA (DMD, SMA, MİYOPATİ) SÜKSİNİLKOLİN (VE DMD’DE VOLATİL ANESTEZİKLER) ÖLÜMCÜL HİPERKALEMİK ARREST / RABDOMİYOLİZ YAPAR; MARFAN’DA AORT DİSEKSİYONU; ANKİLOZAN SPONDİLİTTE İSE ZORLAYICI BOYUN EKSTANSİYONUYLA SERVİKAL KIRIK RİSKİ VARDIR! 2) AĞIR KİFOZLU HASTAYI AMELİYAT MASASINDA ZORLA DÜZ YATIRMA — BAŞ/OMUZ RAMPA DESTEĞİ KUR VE ÇENE–STERNUM TEMASINDA VİDEO LARİNGOSKOP / UYANIK FİBEROPTİK HAZIRLA! 3) COBB > 70–100° HASTADA LAPAROSKOPİK PNÖMOPERİTONYUM + TRENDELENBURG GÖĞÜS DUVARINI SIKIŞTIRIP AĞIR HİPERKAPNİ VE GRUP 3 PH / SAĞ VENTRİKÜL ÇÖKÜŞÜ YAPAR (8–10 mmHg DÜŞÜK BASINÇ VEYA AÇIK CERRAHİ!). 4) DARALMIŞ / ROTASYONLU SPİNAL KANALDA STANDART TEK-DOZ SPİNAL BEKLENMEDİK YÜKSEK BLOK VE İNTERKOSTAL KAS FELCİYLE SOLUNUM YETMEZLİĞİ YAPAR — OMURGA USG + DÜŞÜK DOZ TİTRE KSE / SÜREKLİ SPİNAL SEÇ; İNTERSKALEN BLOK (FRENİK FELÇ) YASAKTIR!',
  },
  cockpitHighlights: [
    {
      label: 'Cobb Açısı ve Kulaç Kuralı',
      value: '> 65° Restriktif · > 100° Kor Pulm.',
      detail: 'FVC ↓, FRC ↓, normal DLCO/VA. Ayakta boy kısaldığı için SFT ve PBW (VT!) hesabında kulaç uzunluğunu (arm span) kullan!',
      tone: 'indigo',
    },
    {
      label: 'Omurga Dışı #1 Riskler',
      value: 'Laparoskopi CO₂ · Sırtüstü ✕',
      detail: 'Ağır kifozda rampa/yastık + zor hava yolu · Laparoskopide ≤ 8–10 mmHg basınç, gerekirse açık cerrahi!',
      tone: 'amber',
    },
    {
      label: 'Nöraksiyel ve Obstetrik',
      value: 'Omurga USG · Yüksek Blok ✕',
      detail: 'Spinöz çıkıntı konkav tarafa döner! Füzyonlu/skolyozlu hastada USG + düşük doz KSE / yavaş titre epidural · İnterskalen ✕!',
      tone: 'sky',
    },
    {
      label: 'Etiyoloji Kırmızı Bayrakları',
      value: 'DMD / SMA · Marfan · AS',
      detail: 'Nöromuskülerde Süksinilkolin ✕ (DMD’de TIVA!) · Marfan: aort EKO · Kronik hiperkapnide ev BiPAP-ST PACU’da hazır!',
      tone: 'rose',
    },
  ],
  pathophysiologyPoints: [
    'Ekstrensek Restriktif Mekanik ve Kulaç Uzunluğu (Arm Span) Kuralı: Göğüs duvarı deformitesi ve kostovertebral eklem sertliği göğüs duvarı kompliyansını (CCW) belirgin düşürür; TLC, FVC, FRC ve vital kapasite azalır, solunum işi artar ve hasta hızlı-sığ solunum paternine geçer. İnterstisyel akciğer hastalığının (İAH) aksine akciğer parankimi ve alveolokapiller membran sağlamdır → hacme düzeltilmiş difüzyon kapasitesi (DLCO/VA veya KCO) normaldir! Kifoskolyozda ayakta boy 10–25 cm kısaldığı için SFT beklenen değerleri ve PBW (tidal volüm!) mutlaka kulaç uzunluğundan (arm span) hesaplanmalıdır.',
    'Sert Göğüs Duvarında Hava Yolu Basıncı Nüansı: Genel anestezi altında yüksek görünen plato basıncının (Pplato) önemli bir bölümü akciğer dokusundan değil sertleşmiş göğüs duvarının elastansından kaynaklanır (gerçek akciğer stresi = transpulmoner basınç = Palv − Pplevra). Yine de yüksek intratorasik basınç venöz dönüşü ve sağ ventrikülü baskılayacağından düşük VT (6 mL/kg kulaç PBW) ve düşük–orta PEEP (4–6 cmH₂O) tercih edilir.',
    'Cobb Açısı, Erken Başlangıç ve Grup 3 Pulmoner Hipertansiyon: 5–8 yaşından önce başlayan ağır skolyoz postnatal alveoler gelişimi bozarak hipoplastik akciğer bırakır. Torasik Cobb açısı > 60–65° olduğunda restriktif bozukluk, > 70°’de egzersiz kısıtlanması ve gece hipoventilasyonu, > 100°’de ise kronik hiperkapni (PaCO₂ ↑), kronik hipoksemi, hipoksik pulmoner vazokonstriksiyon (HPV) ve geri dönüşümsüz WHO Grup 3 PH / sağ kalp yetmezliği (kor pulmonale) gelişir.',
    'Laparoskopi, Gebelik ve Nöraksiyel Anatomi Etkileri: Laparoskopik CO₂ pnömoperitonyumu + Trendelenburg pozisyonu veya 3. trimester gebe uterusu diyaframı yukarı iterek zaten düşük olan FRC’yi daha da küçültür ve CO₂ eliminasyonunu bozar. Spinal anatomide ise skolyotik rotasyon nedeniyle spinöz çıkıntılar eğriliğin konkav (içbükey) tarafına sapar, interlaminar aralıklar asimetrik daralır ve daralmış BOS hacmi nedeniyle standart spinal dozlar beklenmedik yüksek duyusal/motor blok oluşturabilir.',
  ],
  severityClassification: {
    title: 'Cobb Açısı ve Etiyolojiye Göre Omurga Dışı ve Omurga Cerrahisi Risk Katmanlaması',
    rows: [
      {
        stage: 'Hafif Kifoz / Skolyoz (Torasik Cobb < 40–60° · İdiyopatik · Normal SFT)',
        criteria:
          'Asemptomatik, kulaç uzunluğuna göre FVC > %75–80, oda havası SpO₂ ve efor kapasitesi normal; altta yatan nöromusküler/sendromik hastalık yok',
        anestheticImplication:
          'Düşük kardiyopulmoner risk. Omurga dışı cerrahilerde standart anestezi güvenli; nöraksiyel blok yapılacaksa (örn. sezaryen/ortopedi) rotasyon nedeniyle pre-prosedürel omurga USG başarıyı belirgin artırır.',
      },
      {
        stage: 'Orta Şiddetli Kifoskolyoz (Cobb 60–100° · Belirgin Restriktif SFT)',
        criteria:
          'FVC %40–70 (kulaç uzunluğu!), efor dispnesi, gece hipoventilasyonu / uyku bozukluğu; ağır torasik kifozda sırtüstü yatma ve boyun ekstansiyon güçlüğü',
        anestheticImplication:
          'Pre-op SFT (kulaç!), AKG ve EKO (PH taraması) bak. Laparoskopide düşük basınç (8–10 mmHg), ağır kifozda rampa/baş desteği + video laringoskop, nöraksiyelde USG + yavaş titre epidural/düşük doz KSE, frenik blok ✕, post-op ara YBÜ / NIV hazırlığı!',
      },
      {
        stage: 'Ağır Kifoskolyoz (Cobb > 100° · FVC < %40 · Kronik Hiperkapni / Grup 3 PH)',
        criteria:
          'PaCO₂ > 45 mmHg, kronik hipoksemi (ev O₂ / gece BiPAP-ST), EKO’da sağ ventrikül dilatasyonu / sPAP > 40–50 mmHg, sık solunum yolu enfeksiyonları',
        anestheticImplication:
          'YÜKSEK MORTALİTE VE POST-OP VENTİLATÖR BAĞIMLILIĞI! Günübirlik cerrahi YASAK. Mümkünse periferik sinir bloğu (interskalen ✕!) veya açık cerrahi (uzun laparoskopi/Trendelenburg ✕!); genel anestezide invaziv arter, bazal PaCO₂’yi koruma, OAB ≥ mPAP, N₂O ✕ ve PACU’da ev BiPAP-ST / YBÜ!',
      },
      {
        stage: 'Nöromusküler veya Sendromik Kifoskolyoz (DMD · SMA · Marfan · Ankilozan Spondilit)',
        criteria:
          'Cobb açısından bağımsız altta yatan sistemik patoloji: DMD/SMA (kardiyomiyopati + miyopati), Marfan (aort dilatasyonu/diseksiyonu), AS (bambu servikal omurga)',
        anestheticImplication:
          'ETİYOLOJİ YÖNETİMİ ÖNCELİKLİDİR! DMD/SMA: Süksinilkolin ✕ (DMD’de TIVA şart, volatil ✕!), EKO + post-op NIV! Marfan: aort çapı EKO/BT + sıkı KB kontrolü! AS: uyanık fiberoptik entübasyon + zorlayıcı boyun ekstansiyonu YASAK!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Her Skolyozu İdiyopatik Sanma — Altta Yatan DMD / SMA, Marfan ve Ankilozan Spondiliti Dışla',
      content:
        'Olguların %70–80’i idiyopatiktir; ancak geri kalan nöromusküler ve sendromik grup en ağır anestezi komplikasyonlarını taşır. Duchenne/Becker ve SMA’da Süksinilkolin (DMD’de ayrıca volatil anestezikler → rabdomiyoliz!) kesinlikle yasaktır; Marfan’da aort kökü EKO/BT’si gerekir; Ankilozan Spondilitte ise bambu servikal omurgada zorlayıcı laringoskopi servikal kırık yapar (uyanık fiberoptik!).',
    },
    {
      number: 2,
      title: 'Kısalmış Boya Aldanma — SFT ve Tidal Volüm (PBW) Hesabında Kulaç Uzunluğunu (Arm Span) Kullan',
      content:
        'Ağır kifoskolyozda ayakta boy 10–25 cm kısaldığından boyla hesaplanan FVC% hastayı olduğundan iyi, PBW ise gerçek ihtiyacından düşük gösterir. Parmak ucundan parmak ucuna kulaç uzunluğunu ölçerek gerçek beklenen FVC’yi ve akciğer koruyucu VT’yi (6 mL/kg PBW) hesapla.',
    },
    {
      number: 3,
      title: 'Ağır Kifozda Hastayı Zorla Düz Yatırma — Rampa / Yastık Desteği ve Zor Hava Yolu Hazırlığı Yap',
      content:
        'İleri torasik veya servikotorasik kifozda hasta sırtüstü yattığında başı masadan yüksekte kalır, çene sternuma yaklaşır ve trakea deviye olabilir. Baş ve omuz altını yastık/rampa ile hastanın doğal açısında destekle, kifotik çıkıntıyı (gibbus) jel pedlerle koru; video laringoskopi veya uyanık fiberoptik entübasyonu baştan hazırla!',
    },
    {
      number: 4,
      title: 'Laparoskopik Cerrahide Düşük Pnömoperitonyum Basıncı (8–10 mmHg), Sınırlı Trendelenburg ve Erken AKG!',
      content:
        'Cobb > 60–70° olan bir hastada standart 14–15 mmHg CO₂ pnömoperitonyumu ve dik Trendelenburg pozisyonu kısıtlı göğüs duvarını kilitleyerek ağır hiperkapnik asidoz, hipoksemi ve Grup 3 PH / sağ ventrikül çöküşü yaratır. Cerrahla baştan düşük basınç (8–10 mmHg) anlaşması yap, seri AKG izle; tolere edilmiyorsa açık cerrahiye geçilmesini iste!',
    },
    {
      number: 5,
      title: 'Nöraksiyel Anestezide (Özellikle Sezaryen / Ortopedi) Omurga USG Kullan — Yüksek Spinal ve İnterskalen Bloktan Kaçın!',
      content:
        'Skolyotik omurgada spinöz çıkıntı konkav tarafa döner, geçirilmiş spinal füzyonda ise enstrümantasyon ve epidural skar vardır. Pre-prosedürel omurga USG ile orta hat, açık aralık (genellikle L4–L5 / L5–S1) ve derinliği işaretle! Daralmış kanalda tek-doz yüksek spinal yerine düşük doz KSE, sürekli spinal veya yavaş titre epidural tercih et (T4 üstü blok interkostal kasları felç eder!). Üst ekstremitede frenik paralizi yapan interskalen blok KESİNLİKLE YASAKTIR!',
    },
    {
      number: 6,
      title: 'Kronik Hiperkapnik Hastada İntraoperatif Bazal PaCO₂’yi Koru ve Ev BiPAP-ST’sini PACU’da Hazırla',
      content:
        'Cobb > 80–100° ve kronik hiperkapnili (PaCO₂ 50–60 mmHg, kompanze yüksek HCO₃⁻) hastayı ameliyatta PaCO₂ 35 mmHg’ye agresif hiperventile edersen uyanmada santral solunum dürtüsü gecikir ve uzamış apne/post-hiperkapnik alkaloz gelişir! Hastanın bazal PaCO₂’sini ve SpO₂ %88–92’yi koru, kantitatif TOFR ≥ 0,95 + Sugammadeks ile tam uyanık ekstübe et ve ev BiPAP-ST cihazını PACU’da derhal uygula!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Oksijenasyon ve Hiperkapni (Cobb > 70–100°)',
      direction: 'stable',
      target: 'Genel: SpO₂ ≥ %92–95 · Kronik Hiperkapnide: SpO₂ %88–92 ve hastanın bazal PaCO₂’si',
      rationale:
        'Hipoksi Grup 3 PH’yi ağırlaştırır; kronik hiperkapnik hastada kontrolsüz %100 O₂ veya agresif hiperventilasyon post-op apneye yol açar.',
    },
    {
      parameter: 'Ventilasyon Mekanikleri (Omurga Dışı Genel Anestezi)',
      direction: 'down',
      target: 'VT 6 mL/kg (kulaç PBW) · PEEP 4–6 cmH₂O · Laparoskopide İAB ≤ 8–10 mmHg',
      rationale:
        'Sert göğüs duvarında yüksek PEEP ve yüksek pnömoperitonyum basıncı venöz dönüşü ve sağ ventrikülü hızla baskılar.',
    },
    {
      parameter: 'Sağ Ventrikül Perfüzyonu (Grup 3 PH Eşlik Ediyorsa)',
      direction: 'up',
      target: 'OAB ≥ mPAP (≥ 65–70 mmHg · Noradrenalin / Vazopressin 1. basamak)',
      rationale:
        'Cobb > 100° hastalarında gelişen kor pulmonalede sistemik hipotansiyon sağ koroner perfüzyonu çökertir.',
    },
    {
      parameter: 'Sıvı Dengesi',
      direction: 'stable',
      target: 'Dar kısıtlayıcı övolemi (aşırı kristaloid yükünden kaçın)',
      rationale:
        'Kısıtlı solunum rezervli ve Grup 3 PH’li hastada pozitif sıvı dengesi postoperatif solunum yetmezliği ve reentübasyonu artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Nöromusküler Skolyozda (DMD, Becker, SMA, Miyopatiler) Süksinilkolin — ve DMD’de Volatil Anestezikler!',
        detail:
          'Denervasyon ve sarkolemma kırılganlığı nedeniyle Süksinilkolin ölümcül hiperkalemik arrest ve rabdomiyoliz tetikler; DMD/Becker’da volatil ajanlar da anestezi kaynaklı rabdomiyoliz yapabilir.',
        alternative: 'Propofol + Remifentanil TIVA ve Roküronyum (kantitatif TOF + Sugammadeks).',
      },
      {
        agent: 'Orta–Ağır Kifoskolyozda (FVC < %60 / Cobb > 65°) İnterskalen Brakiyal Pleksus Bloğu',
        detail:
          'İpsilateral frenik sinir felci zaten kısıtlı olan FVC ve FRC’yi %25–30 daha düşürerek akut solunum yetmezliğine yol açar.',
        alternative: 'USG eşliğinde aksiller, infraklaviküler veya diyafram koruyucu distal bloklar.',
      },
      {
        agent: 'Ağır Kifoskolyoz + Grup 3 PH’de N₂O ve Standart Yüksek Doz Tek-Doz Spinal Anestezi',
        detail:
          'N₂O PVR’yi artırır; daralmış/deforme spinal kanalda standart tek-doz spinal beklenmedik T4 üstü yüksek blokla interkostal kasları felç edip ani solunum ve sağ ventrikül çöküşü yapabilir.',
        alternative: 'O₂/hava + kısa etkili genel anestezi, periferik sinir bloğu veya USG rehberliğinde düşük doz KSE / yavaş titre epidural.',
      },
      {
        agent: 'Ağır Restriktif / Kronik Hiperkapnik Hastada Bazal Opioid PCA İnfüzyonu ve Benzodiazepinler',
        detail:
          'Düşük solunum rezervi ve gece hipoventilasyonu eğilimi nedeniyle sessiz hiperkapnik solunum arresti tetikler.',
        alternative: 'Multimodal opioid koruyucu analjezi (Parasetamol, NSAİİ, frenik koruyucu rejyonal blok) + gerektiğinde yalnız düşük doz bolus + sürekli EtCO₂.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Basınçlı Laparoskopik CO₂ Pnömoperitonyumu (> 12 mmHg) ve Dik Trendelenburg',
        detail:
          'Kısıtlı göğüs duvarı nedeniyle ağır hiperkapni, yüksek hava yolu basıncı ve venöz dönüş çöküşü yapar — 8–10 mmHg düşük basınç ve erken arteriyel AKG kontrolü gerekir.',
      },
      {
        agent: 'Ağır Kifozda / Ankilozan Spondilitte Zorlayıcı Direkt Laringoskopi ve Boyun Ekstansiyonu',
        detail:
          'Çene–sternum yakınlığı ve sert servikal omurgada zorlama hem başarısız entübasyona hem de ankilozan spondilitte servikal kırığa yol açabilir → video laringoskopi veya uyanık fiberoptik!',
      },
      {
        agent: 'Nöromusküler Blokerler (Özellikle Düşük FVC veya Nöromusküler Etiyolojide)',
        detail:
          'En hafif rezidüel blok bile zayıf öksürük ve atelektaziyle postoperatif solunum yetmezliği yapar → kantitatif TOFR ≥ 0,95 ve Sugammadeks zorunludur.',
      },
    ],
    preferred: [
      {
        agent: 'Frenik Koruyucu Periferik Sinir Blokları (Aksiller / İnfraklaviküler / Femoral / PENG / Popliteal / TAP)',
        detail:
          'Özellikle ekstremite ve fıtık/alt batın cerrahilerinde genel anestezi, mekanik ventilasyon ve zor hava yolundan tamamen kaçınmayı sağlar.',
      },
      {
        agent: 'Pre-Prosedürel Omurga USG Eşliğinde Düşük Doz KSE veya Yavaş Titre Epidural',
        detail:
          'Sezaryen, ortopedi ve ürolojide yüksek spinal blok riskini azaltır, rotasyonlu/füzyonlu omurgada başarı oranını anlamlı artırır.',
      },
      {
        agent: 'Kısa Etkili Genel Anestezi (Propofol / Sevofluran + Remifentanil + Sugammadeks)',
        detail:
          'Hızlı ve temiz derlenme sağlar; postoperatif rezidüel solunum depresyonunu en aza indirir (DMD’de yalnızca TIVA!).',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Ev Tipi Gece Noninvaziv Ventilasyonu (BiPAP-ST / AVAPS — Cobb > 70–100° veya Nöromusküler)',
        action: 'continue',
        actionLabel: 'CİHAZI HASTANEYE GETİR · EKSTÜBASYON SONRASI PACU’DA HEMEN TAK',
        timing: 'Cihaz, maske ve basınç/yedek hız ayarları ameliyat günü hazır bulundurulur.',
        rationale: 'Ağır kifoskolyozda postoperatif hipoventilasyon ve reentübasyonu önlemenin en etkili yoludur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Dekompanse Kronik Hiperkapnik Solunum Yetmezliği (Akut pH < 7,35) veya Dekompanse Sağ Kalp Yetmezliği / Grup 3 PH',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · GÖĞÜS / KARDİYOLOJİ / NIV OPTİMİZASYONU',
      detail:
        'Preoperatif BiPAP-ST optimizasyonu, enfeksiyon tedavisi ve sağ ventrikül volüm dengesi sağlanmadan elektif cerrahiye alınmamalıdır.',
    },
    {
      condition: 'Aydınlatılmamış Nöromusküler / Sendromik Şüphe (DMD, Marfan, Ankilozan Spondilit) veya Eksik EKO / SFT (Cobb > 60–70°)',
      decision: 'defer',
      decisionLabel: 'ETİYOLOJİ, EKO (PH / KMP / AORT) VE KULAÇ SFT TAMAMLANANA KADAR ERTELE',
      detail:
        'Gizli kardiyomiyopati, aort dilatasyonu veya Grup 3 PH değerlendirilmeden indüksiyon yapılmaz.',
    },
    {
      condition: 'Stabil İdiyopatik Kifoz / Skolyoz (Kulaç FVC > %50, Normal EKO, Optimize Komorbidite)',
      decision: 'proceed',
      decisionLabel: 'POZİSYONLAMA, HAVA YOLU VE REJYONAL PLANLA İLERLENEBİLİR',
      detail:
        'Omurga dışı elektif cerrahiler güvenle yapılabilir; ağır deformitede günübirlik cerrahiden kaçınılır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyoloji ve Deformite Özellikleri: Başlangıç yaşı (< 5–8 yaş en yüksek solunum riski!), Cobb açısı, önceki spinal füzyon seviyeleri (hangi lomber aralıklar açık?), nöromusküler/sendromik bulgular (DMD, SMA, Marfan, Ankilozan Spondilit).',
        'Sırtüstü Yatabilme ve Hava Yolu Muayenesi: Hastanın ameliyat masasında düz sırtüstü yatıp yatamadığını preoperatif mutlaka test et! Boyun hareket kısıtlılığı, çene–sternum mesafesi, trakeal deviasyon, efor kapasitesi, sabah baş ağrısı (gece hiperkapnisi!) ve sağ kalp yetmezliği bulguları değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'SFT (Kulaç Uzunluğuna Göre!): Kulaç uzunluğu ölçülerek gerçek FVC (< %40–50 post-op ventilatör/NIV riski!), TLC ve FEV₁/FVC hesaplanır; Cobb > 70°’de bazal AKG (PaCO₂, HCO₃⁻, PaO₂).',
        'Kardiyak Değerlendirme: 12 derivasyonlu EKG ve Cobb > 60–70° veya nöromusküler/Marfan öyküsünde EKO (Grup 3 PH, sağ ventrikül fonksiyonu, aort kökü, kardiyomiyopati).',
        'Omurga Görüntülemesi (Nöraksiyel Planlanıyorsa): Mevcut grafi/füzyon raporu incelenerek enstrümantasyonun bittiği en alt açık lomber seviye belirlenir.',
      ],
      optimizationAndConsults: [
        'Cobb > 70–100° veya FVC < %40–50 olan hastalarda Göğüs Hastalıkları konsültasyonu, gerekiyorsa preoperatif gece BiPAP-ST adaptasyonu, cerrahi ekiple laparoskopi vs açık cerrahi / pozisyonlama paylaşımı ve postoperatif YBÜ / ara YBÜ yatağı planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Omurga Dışı Cerrahilerde 1. Tercih: Frenik siniri koruyan periferik sinir bloğu veya pre-prosedürel omurga USG eşliğinde düşük doz KSE / yavaş titre epidural (özellikle ortopedi, üroloji ve obstetrikte!).',
        'Genel Anestezi Gerekiyorsa: Kısa etkili ajanlar (Propofol veya Sevofluran + Remifentanil — DMD’de yalnızca TIVA!), N₂O kullanmadan, laparoskopide düşük pnömoperitonyum basıncı (8–10 mmHg).',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörüne ek: Cobb > 70°, Grup 3 PH veya laparoskopik/majör cerrahide invaziv arteriyel kateter (seri AKG/PaCO₂ ve OAB takibi!), kantitatif TOF monitörü, sıcaklık probu ve spirometri.',
      ],
      airwayManagement: [
        'Ağır Torasik/Servikal Kifozda: Baş ve omuz altını yastık/rampa ile destekleyip hastanın doğal eğimine uyum sağla (zorla düzleştirme!). Video laringoskopi ve gerekirse uyanık fiberoptik entübasyonu hazır bulundur.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Kulaç PBW ile VT 6 mL/kg, düşük–orta PEEP (4–6 cmH₂O), yüksek tepe basıncında göğüs duvarı elastansı katkısını ve RV yükünü dengele; kronik hiperkapnide hastanın bazal PaCO₂’sini koru!',
        'Pozisyonlama ve Bası Koruması: Kifotik çıkıntı (gibbus), omuzlar, ulnar sinir ve diz/topuklar jel pedlerle özenle desteklenir; litotomi/Trendelenburg açıları solunum mekaniğine göre sınırlandırılır.',
        'Sıvı Yönetimi: Kısıtlayıcı dengeli övolemi; Grup 3 PH’de hipotansiyonda fazla kristaloid yerine Noradrenalin/Vazopressin.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOFR ≥ 0,95 (Sugammadeks ile), tam uyanık, normotermik ve baş 30–45° yukarıda ekstübasyon! Ağır restriktif veya ev BiPAP-ST kullanan hastada ekstübasyon sonrası PACU’da doğrudan NIV/CPAP’a geçilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Cobb > 70–100°, FVC < %40–50, Grup 3 PH veya majör abdominal/torasik cerrahi geçiren hastalar en az 24 saat YBÜ / ara YBÜ’de sürekli SpO₂ + EtCO₂ + telemetri ile izlenir (günübirlik taburculuk yapılmaz).',
      ],
      analgesiaStrategy: [
        'Parasetamol, NSAİİ (kontrendikasyon yoksa) ve frenik koruyucu rejyonal blok/kateter ile opioid koruyucu analjezi; bazal opioid PCA ve benzodiazepinler yasaktır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif 1.–3. günlerde atelektazi, sekresyon birikimi ve hiperkapnik solunum yetmezliği (Tip II/III) riski yüksektir — baş 30–45° yukarıda tutma, erken mobilizasyon, öksürük yardımı/fizyoterapi ve gece BiPAP-ST kesintisiz sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ks-non-spine-laparoscopy-position',
      title: 'Omurga Dışı Cerrahilerde 3 Kritik Senaryo: Laparoskopi, Ağır Kifoz Pozisyonlaması ve Sezaryen',
      badge: 'Günlük Pratik · Omurga Dışı',
      tone: 'indigo',
      items: [
        '1. Laparoskopik Cerrahi (Kolesistektomi / Jinekoloji / Kolorektal): CO₂ pnömoperitonyumu ve Trendelenburg pozisyonu kısıtlı diyafram hareketini kilitleyerek şiddetli hiperkapni, yüksek hava yolu basıncı ve Grup 3 PH/sağ ventrikül dekompansasyonu yapabilir. Çözüm: Cerrahla baştan düşük basınç (8–10 mmHg) ve minimal Trendelenburg anlaşması, erken arteriyel AKG (EtCO₂–PaCO₂ farkı açılır!) ve tolere edilemezse gecikmeden açık cerrahiye dönüş!',
        '2. Sırtüstü Yatamayan Ağır Kifozlu Hasta (Genel Cerrahi / Ortopedi / Göz): Hasta masada sırtüstü yattığında başı havada kalır ve zorla yastıksız yatırmak boyun ağrısı, sinir gerilmesi veya ankilozda kırık yapar. Baş-omuz rampa yastıklaması, gibbus (kifotik tepe) için halka/jel bası koruması, oftalmik/KBB vakalarında yarı oturur (beach-chair) modifikasyon ve video laringoskopi / uyanık fiberoptik planlanmalıdır.',
        '3. Skolyozlu / Füzyonlu Gebede Doğum ve Sezaryen: 3. trimester uterusu ek FRC kaybı yapar (Cobb > 60–70° yüksek solunum riski!). Erken dönemde omurga USG rehberliğinde epidural/KSE yerleştirilmesi en güvenli stratejidir; füzyonlu hastada en alt açık aralık (çoğunlukla L4–L5 / L5–S1) hedeflenir, yamalı/asimetrik blok olasılığı gebeyle önceden paylaşılır ve standart yüksek doz spinal yerine düşük doz KSE ile yüksek blok önlenir!',
      ],
    },
    {
      id: 'ks-neuraxial-usg-technique',
      title: 'Skolyotik ve Spinal Füzyonlu Hastada Nöraksiyel Anestezi: Omurga USG ve İğne Yönü İncileri',
      badge: 'Omurga USG · Rejyonal',
      tone: 'sky',
      items: [
        'Rotasyon Anatomisi: Skolyozda spinöz çıkıntılar eğriliğin konkav (içbükey) tarafına doğru döner — yüzeyde orta hat gibi palpe edilen hat aslında lamina üzerindedir; klasik orta hat iğne girişi kemik temasıyla başarısız olur ve iğnenin hafif konveks (dışbükey) tarafa doğru yönlendirilmesi gerekir.',
        'Pre-Prosedürel Omurga USG (Chin et al., Anesthesiology): Konveks prob ile paramedian sagital oblik ve transvers tarama yapılarak (1) gerçek orta hat, (2) füzyonun bittiği en alt açık interlaminar aralık, (3) cilt–epidural/dura derinliği ve (4) en uygun iğne açısı işaretlenir — ilk geçiş başarısını dramatik artırır.',
        'Yüksek Blok ve Dural Ponksiyon Uyarısı: Daralmış ve kısalmış spinal kanalda standart spinal lokal anestezik hacmi beklenmedik şekilde T2–T4 üstüne çıkarak interkostal kasları felç edebilir; geçirilmiş füzyonda ise epidural skar nedeniyle kazara dural ponksiyon (ve zor kan yaması) riski artmıştır → düşük doz KSE veya sürekli spinal en güvenli seçenektir.',
      ],
    },
    {
      id: 'ks-corrective-spine-surgery-pearls',
      title: 'Özel Durum: Düzeltici Omurga Cerrahisinde (Spinal Füzyon) Ek Anestezi İlkeleri',
      badge: 'IONM · TIVA · POVL · TXA',
      tone: 'amber',
      items: [
        'IONM (SSEP / TcMEP) İçin TIVA Standardı: İnhalasyon anestezikleri (> 0,5 MAK), N₂O ve idame NMB motor/duyu uyarılmış potansiyelleri baskılar → Propofol + Remifentanil (veya Sufentanil) TIVA + BIS + çift taraflı yumuşak gazlı bez ısırma bloğu (TcMEP çene kasılmasında dil/ETT koruması!) ve rod düzeltmesi sırasında OAB ≥ 80–85 mmHg koru!',
        'IONM Sinyal Kaybı (> %50 Düşüş): Cerrahı anında durdur (rodu gevşet!), OAB’yi ≥ 85–95 mmHg’ye yükselt, FiO₂ %100 + Hb (> 9 g/dL) + AKG + ısı + derinlik/TOF kontrol et; gerekirse Stagnara wake-up testi uygula.',
        'Prone Pozisyon, Kan Koruma ve POVL (ASA 2019): Jackson/Wilson çerçevesinde karın tamamen serbest (IVC/Batson venöz pleksus kanamasını önler!), göz kürelerine sıfır bası + baş kalp seviyesinde/hafif yukarıda (iskemik optik nöropati / CRAO önleme!), erken Traneksamik Asit (TXA 10–30 mg/kg + 1–5 mg/kg/sa) + cell saver + dengeli kolloid/kristaloid; uzun prone (> 4–6 sa) sonrası ekstübasyon öncesi mutlaka KAF KAÇAK TESTİ ve uyanınca erken motor/görme muayenesi yap!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Kifoskolyoz Perioperatif Kriz Protokolü: Akut Solunum / Grup 3 PH Çöküşü, Yüksek Spinal veya IONM Kaybı',
    subtitle: 'Omurga Dışı ve Omurga Cerrahisinde İlk 60 Saniye Müdahalesi',
    triggers: [
      'Laparoskopi pnömoperitonyumu veya ağır hiperkapni/hipoksiyle tetiklenen Grup 3 PH / sağ ventrikül çöküşü',
      'Daralmış spinal kanalda tek-doz spinal sonrası beklenmedik yüksek spinal blok (T4 üstü interkostal felç)',
      'Ağır kifozda beklenmedik zor hava yolu veya düzeltici omurga cerrahisinde ani IONM sinyal kaybı',
    ],
    recognition: [
      'Laparoskopide sert yükselen tepe basıncı, hızla artan PaCO₂/asidoz, düşen SpO₂ ve hipotansiyon (sağ ventrikül çöküşü!)',
      'Spinal blok sonrası hızlı dispne, konuşma güçlüğü, bradikardi, hipotansiyon ve desatürasyon (yüksek spinal!)',
      'Omurga cerrahisinde > %50 SSEP/TcMEP kaybı veya prone pozisyonda ani EtCO₂ kaybı (kazara ekstübasyon)',
    ],
    immediateSteps: [
      '1. LAPAROSKOPİDE SOLUNUM / RV ÇÖKÜŞÜ: Pnömoperitonyumu ANINDA BOŞALT ve hastayı düzleştir! %100 O₂ ver, N₂O kapalı olduğundan emin ol, PEEP’i 4–6 cmH₂O’ya indir, Noradrenalin veya Vazopressin ile OAB ≥ mPAP sağla ve cerrahla açık cerrahiye dönüşü kararlaştır.',
      '2. YÜKSEK SPİNAL BLOK KRİZİ: %100 O₂ + pozitif basınçlı ventilasyon / erken güvenli entübasyon (video laringoskop!), bacakları hafif yükselt, IV Atropin + Noradrenalin/Adrenalin ile bradikardi ve hipotansiyonu hızla düzelt (düşük solunum rezervi nedeniyle erken hava yolu güvencesi hayat kurtarır!).',
      '3. DÜZELTİCİ OMURGA CERRAHİSİNDE IONM KAYBI VEYA PRONE HAVA YOLU KAYBI: IONM kaybında cerrahı durdur (rod gevşet) + OAB ≥ 85–95 mmHg + Hb/AKG/ısı kontrolü. Prone kazara ekstübasyonda 2. nesil SGA ile acil köprü veya yarayı örtüp derhal sırtüstü çevirerek yeniden entübe et!',
      '4. POST-KRİZ İZLEM: Acil AKG ve EKO (RV fonksiyonu) değerlendir; ağır kifoskolyoz hastasını ev BiPAP-ST / mekanik ventilasyon desteği hazır YBÜ’ye transfer et.',
    ],
    portalEmergencyHref: '#arac=mechanical-ventilation&sub=niv',
    portalEmergencyLabel: 'Non-İnvaziv Ventilasyon (BiPAP-ST / NIV) Modülünü Aç',
  },
  quickChecklist: [
    'Etiyoloji netleştirildi: İdiyopatik vs nöromusküler (DMD/SMA — Süksinilkolin/volatil yasağı!), Marfan (aort) veya Ankilozan Spondilit (servikal)',
    'Kulaç uzunluğu (arm span) ölçülerek gerçek FVC% ve akciğer koruyucu PBW tidal hacmi (6 mL/kg) hesaplandı',
    'Ağır kifozda sırtüstü yatabilme test edildi; rampa/yastık desteği, gibbus bası koruması ve video laringoskopi hazırlandı',
    'Laparoskopide düşük basınç (8–10 mmHg) anlaşması; nöraksiyelde pre-prosedürel omurga USG + düşük doz KSE/epidural; interskalen blok yasağı işaretlendi',
    'Cobb > 70–100° / kronik hiperkapnide EKO (Grup 3 PH), bazal AKG (bazal PaCO₂ koruma) ve PACU’da ev BiPAP-ST / YBÜ hazırlandı',
    'Düzeltici omurga cerrahisi ise IONM TIVA, OAB ≥ 80–85 mmHg, TXA, serbest karın, POVL göz koruması ve uzun prone sonrası kaf kaçak testi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Pektus Deformiteleri (Pektus Ekskavatum ve Karinatum)',
      href: '#arac=comorbidities&sub=pectus-deformities',
      badge: 'Komorbidite',
    },
    {
      label: 'Preoperatif Pulmoner Risk & SFT Değerlendirmesi (ARISCAT)',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-Op',
    },
    {
      label: 'İnterstisyel Akciğer Hastalığı (İntrensek vs Ekstrensek Farkı)',
      href: '#arac=comorbidities&sub=interstitial-lung-disease',
      badge: 'Komorbidite',
    },
    {
      label: 'Pulmoner Hipertansiyon (Cobb > 100° Grup 3 PH ve RV Koruma)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'Non-İnvaziv Ventilasyon (BiPAP-ST / Ev NIV Modülü)',
      href: '#arac=mechanical-ventilation&sub=niv',
      badge: 'Solunum',
    },
    {
      label: 'Traneksamik Asit (TXA — Omurga Cerrahisinde Kan Koruma)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
    {
      label: 'Yatak Başı AKG Analizi (Kronik Hiperkapni ve Kompanzasyon)',
      href: '#arac=abg',
      badge: 'Araç',
    },
  ],
  references: [
    {
      citation:
        'Chin KJ, Perlas A, Chan V, et al. Ultrasound imaging facilitates spinal anesthesia in adults with difficult surface anatomic landmarks. Anesthesiology. 2011;115(1):94-101.',
      type: 'trial',
      note: 'Skolyozlu ve spinal füzyon geçirmiş erişkinlerde pre-prosedürel omurga USG’nin nöraksiyel ilk geçiş başarısını anlamlı artırdığını gösteren RKÇ.',
    },
    {
      citation:
        'Koumbourlis AC. Scoliosis and the respiratory system. Paediatr Respir Rev. 2006;7(2):152-160 & Tsiligiannis T, Grivas T. Pulmonary function in children with idiopathic scoliosis. Scoliosis. 2012;7(1):7.',
      type: 'trial',
      note: 'Cobb açısı solunumsal eşikleri (> 60° restriktif, > 70° semptomatik, > 100° hiperkapni/kor pulmonale) ve kulaç uzunluğuyla (arm span) gerçek SFT/PBW hesabı.',
    },
    {
      citation:
        'Ko JY, Leffert LR. Clinical implications of neuraxial anesthesia in the parturient with scoliosis. Anesth Analg. 2009;109(6):1930-1940.',
      type: 'trial',
      note: 'Skolyozlu ve spinal füzyonlu gebelerde epidural/spinal başarı oranları, yamalı blok, dural ponksiyon ve yüksek spinal risklerinin analizi.',
    },
    {
      citation:
        'American Society of Anesthesiologists Task Force on Perioperative Visual Loss. Practice Advisory for Perioperative Visual Loss Associated with Spine Surgery 2019. Anesthesiology. 2019;130(1):12-30 & Vitale MG, et al. IONM Checklist. Spine Deform. 2014;2(5):333-339.',
      type: 'guideline',
      note: 'Düzeltici omurga cerrahisinde prone POVL koruması ve IONM (SSEP/TcMEP) sinyal kaybı kurtarma algoritması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Kyphoscoliosis, Restrictive Chest Wall Disease & Anesthesia for Non-Spine and Spine Surgery.',
      type: 'textbook',
      note: 'Ekstrensek restriktif göğüs duvarı mekaniği, omurga dışı cerrahi/laparoskopi/pozisyonlama yönetimi, Grup 3 PH ve nöromusküler/sendromik ayrımlar.',
    },
  ],
};
