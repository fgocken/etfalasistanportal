import { ComorbidityDefinition } from '../../types/comorbidities';

export const huntingtonDisease: ComorbidityDefinition = {
  id: 'huntington-disease',
  name: 'Huntington Hastalığı — HD (Aspirasyon / RSI, Atipik Psödokolinesteraz, VMAT2 / QTc, Disotonomi & Kore)',
  englishName:
    'Huntington’s Disease (HD — ORPHA:399 / Juvenile HD ORPHA:248111) — Severe Dysphagia / Aspiration (RSI), Atypical Pseudocholinesterase (Succinylcholine Caution) & TOF/Sugammadex, VMAT2 Inhibitors (Tetrabenazine/Deutetrabenazine) QTc & NMS, Cardiac Dysautonomia, Cachexia/Hypothermia & Emergence Chorea',
  shortCode: 'Huntington Hastalığı',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:399',
  aliases: [
    'Huntington Hastalığı',
    'Huntington Koresi',
    'Huntington Disease',
    'Huntington’s Disease',
    'HD',
    'ORPHA:399',
    'ORPHA:248111',
    'Jüvenil Huntington',
    'Westphal Varyantı',
    'Tetrabenazin',
    'Deutetrabenazin',
    'Valbenazin',
  ],
  tags: [
    { label: 'ORPHA:399 · 1. Ölüm Nedeni: Disfaji & Sessiz Aspirasyon (NPO Uyumsuzluğu!) → Modifiyeli RSI (Rokuronyum)!', tone: 'rose' },
    { label: 'Atipik Psödokolinesteraz (Sch Uzamış Apne!) · Barbitürat / BZD & Santral Antikolinerjik (Atropin) ✕!', tone: 'amber' },
    { label: 'VMAT2 (Tetrabenazin/Deutetrabenazin) & Antipsikotikler: QTc Uzaması, Ortostatik Hipotansiyon & NMS!', tone: 'indigo' },
    { label: 'Propofol + Remifentanil + Sugammadeks (TOF!) · Aktif Isıtma (Uyanma Koresi ✕) · OrphanAnesthesia & Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'OrphanAnesthesia (ORPHA:399) · Mayo Clinic Series · Stoelting’s 8e',
  summary:
    'Huntington Hastalığı (HD — ORPHA:399), 4p16.3’teki HTT geninde otozomal dominant CAG trinükleotid tekrar artışı (≥ 36–40 tekrar; paternal antisipasyon!) sonucu bazal gangliyon (striatum) ve serebral korteks yıkımıyla ilerleyen; istemsiz kore, subkortikal demans, psikiyatrik bozukluklar ve ağır orofaringeal disfajiyle seyreden nadir bir nörodejeneratif hastalıktır. Perioperatif dönemde altı anestezi kuralı hayat kurtarır: (1) Aspirasyon koruması (1 numaralı ölüm nedeni!): Faringeal kore-distoni, yutma koordinasyon kaybı ve demans kaynaklı NPO uyumsuzluğu nedeniyle tam dolu mide yaklaşımı ve Rokuronyum (1,2 mg/kg) ile modifiyeli RSI uygulanır; hasta tam uyanık ve TOF ≥ 0,95 olmadan ekstübe edilmez; (2) NMB & indüksiyon güvenliği: Genetik olarak artmış atipik plazma psödokolinesteraz sıklığı nedeniyle Süksinilkolin uzamış apne yapabilir (ayrıca ileri immobilite/rijiditede hiperkalemi riski!) → Rokuronyum + Sugammadeks + kantitatif TOF altın standarttır; Sodyum Tiyopental/Benzodiazepin (uzamış sedasyon/POD) ve santral antikolinerjikler (Atropin/Skopolamin — koreyi ve deliryumu alevlendirir → Glikopirolat!) kullanılmaz; (3) VMAT2 inhibitörleri (Tetrabenazin, Deutetrabenazin, Valbenazin) ve antipsikotikler kesilmez (rebound kore!), ancak preop EKG’de QTc uzaması, ortostatik hipotansiyon ve NMS riski taranır; (4) Kardiyak disotonomi & kaşeksi: Şiddetli indüksiyon/spinal hipotansiyonu, düşük albümine bağlı artmış serbest ilaç fraksiyonu ve hızlı hipotermi öngörülür (işlenmiş EEG/BIS + aktif ısıtma!); (5) Uyanma kore fırtınasını önlemek için ağrı/titreme sıfırlanır (Propofol/Deksmedetomidin + yastıklanmış yatak + aile eşliği!); (6) Jüvenil HD (ORPHA:248111 — Westphal varyantı) kore yerine ağır rijidite ve %30–50 epilepsiyle seyreder.',
  redFlagBanner: {
    title: 'HUNTİNGTON HASTALIĞI (ORPHA:399) 5 MUTLAK ANESTEZİ TUZAĞI — SESSİZ ASPİRASYON, ATİPİK PSÖDOKOLİNESTERAZ (SÜKSİNİLKOLİN), VMAT2 / ANTİPSİKOTİK QTc & NMS, SANTRAL ANTİKOLİNERJİK VE UYANMA KORE FIRTINASI',
    message:
      '1) SESSİZ ASPİRASYON (1 NUMARALI ÖLÜM NEDENİ!): FARİNGEAL DİSFONKSİYON + DEMANS KAYNAKLI NPO UYUMSUZLUĞU → DOLU MİDE YAKLAŞIMI, MODİFİYELİ RSI (ROKURONYUM 1,2 mg/kg) VE TAM UYANIK + TOF ≥ 0,95 OLMADAN EKSTÜBASYON ✕! 2) SÜKSİNİLKOLİN & BARBİTÜRAT / BZD DİKKATİ: ARTMIŞ ATİPİK PSÖDOKOLİNESTERAZ SIKLIĞI (UZAMIŞ APNE!) + RİJİDİTE HİPERKALEMİSİ NEDENİYLE SÜKSİNİLKOLİNDEN KAÇIN → ROKURONYUM + SUGAMMADEKS + TOF! TİYOPENTAL & BENZODİAZEPİN (UZAMIŞ SEDASYON/POD) VE ATROPİN/SKOPOLAMİN (KORE & POD ↑ → GLİKOPİROLAT!) ✕! 3) VMAT2 İNHİBİTÖRLERİ (TETRABENAZİN / DEUTETRABENAZİN / VALBENAZİN) & ANTİPSİKOTİKLER: KESİLİRSE ŞİDDETLİ REBOUND KORE YAPAR → DEVAM ET, ANCAK PREOP EKG’DE QTc UZAMASINI TARA & EK QTc UZATAN AJANLARDAN KAÇIN! 4) KARDİYAK DİSOTONOMİ & KAŞEKSİ: İNDÜKSİYONDA VE SPİNAL BLOKTA ANİ AĞIR HİPOTANSİYON + HİPOALBÜMİNEMİ (DOZ AZALT!) + HIZLI HİPOTERMİ! 5) UYANMA KORE FIRTINASI: TİTREME/AĞRI/MESANE DOLULUĞU ŞİDDETLİ KORE & KENDİNİ YARALAMA TETİKLER → AKTİF ISITMA + PÜRÜZSÜZ UYANMA!',
  },
  cockpitHighlights: [
    {
      label: 'Aspirasyon & Hava Yolu',
      value: 'Modifiyeli RSI (Rokuronyum!)',
      detail: 'Aspirasyon pnömonisi 1. ölüm nedeni! NPO uyumsuzluğu sık; tam uyanık + güçlü öksürük + TOF ≥ 0,95 olmadan ekstübe etme!',
      tone: 'rose',
    },
    {
      label: 'NMB, Sedatif & Antikolinerjik',
      value: 'Sch ✕ · BZD ✕ · Glikopirolat!',
      detail: 'Atipik psödokolinesteraz (Sch uzaması!) → Rokuronyum + Sugammadeks + TOF! Atropin/Skopolamin koreyi ve POD’u alevlendirir!',
      tone: 'amber',
    },
    {
      label: 'VMAT2 İlaçları & QTc / NMS',
      value: 'Kore İlacı Devam · EKG QTc!',
      detail: 'Tetrabenazin/Deutetrabenazin/antipsikotik kesilirse rebound kore! Preop QTc gör; SSRI varsa Meperidin/Tramadol ✕!',
      tone: 'indigo',
    },
    {
      label: 'Disotonomi, Kaşeksi & Isı',
      value: 'Spinal Dikkat · 36,0–37,0 °C',
      detail: 'Otonomik hipotansiyon + kaşeksi (doz azalt, BIS/EEG!) + hipotermi (titreme = şiddetli uyanma koresi!). Jüvenil HD: epilepsi!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'HTT Geni CAG Tekrar Artışı (4p16.3 · Paternal Antisipasyon) & Striatal Yıkım: ≥ 36–40 CAG tekrarı mutant huntingtin proteiniyle striatumdaki GABAerjik ve kolinerjik nöronları yok eder; dopaminerjik göreceli fazlalık istemsiz koreye yol açar (30–50 yaş başlangıç). Paternal aktarımda tekrar sayısı artarak < 20 yaşta Jüvenil HD (ORPHA:248111 — kore yerine ağır bradikinezi/rijidite [Westphal varyantı] + %30–50 epilepsi!) gelişebilir.',
    'Orofaringeal Disfaji, Kaşeksi & Aspirasyon Pnömonisi: Dil, yumuşak damak, farinks ve solunum kaslarının koordinasyonsuz koreik kasılmaları sessiz aspirasyona, boğulmaya ve tekrarlayan aspirasyon pnömonilerine yol açar (HD’de en sık ölüm nedeni!). Sürekli motor enerji harcaması + disfaji ağır kaşeksi, hipoalbüminemi (ilaçların serbest fraksiyonunu artırır!) ve cilt altı yağ kaybına bağlı hızlı hipotermi oluşturur.',
    'Farmakolojik Hassasiyetler (Psödokolinesteraz · VMAT2 · Antipsikotikler · SSRI): HD popülasyonunda genetik atipik psödokolinesteraz artışı bildirildiğinden Süksinilkolin uzamış apneye yol açabilir (Mayo Clinic serisi dikkatli titrasyonla normal yanıtlar gösterse de Rokuronyum + Sugammadeks çok daha güvenlidir!). Kore tedavisindeki VMAT2 inhibitörleri (Tetrabenazin/Deutetrabenazin/Valbenazin) ve antipsikotikler QTc uzaması, ortostatik hipotansiyon ve NMS; depresyon tedavisindeki SSRI/SNRI’lar ise opioidlerle Serotonin Sendromu riski taşır.',
    'Kardiyak Disotonomi & Nöropsikiyatrik Kırılganlık: İleri HD’de vagal-sempatik dengesizlik indüksiyonda ve spinal/epidural blokta ani, dirençli hipotansiyona yol açar. Subkortikal demans, impulsivite ve yüksek POD riski nedeniyle Benzodiazepinler ve santral antikolinerjikler bilişsel çöküşü hızlandırır.',
  ],
  severityClassification: {
    title: 'Huntington Hastalığı Klinik Evreleri ve Perioperatif Risk Triyajı',
    rows: [
      {
        stage: 'Evre 1 — Erken HD (Hafif Kore · Günlük Yaşam Bağımsız · Psikiyatrik Semptomlar)',
        criteria:
          'Minimal disfaji, hafif istemsiz hareketler, olası SSRI veya erken VMAT2 tedavisi.',
        anestheticImplication:
          'Standart elektif cerrahiye alınır: QTc kontrolü, Süksinilkolin/BZD/Atropin’den kaçınma, Propofol/Sevofluran + Rokuronyum/Sugammadeks (TOF) ve pürüzsüz uyanma!',
      },
      {
        stage: 'Evre 2 — Orta HD (Belirgin Kore · Disfaji · VMAT2 / Antipsikotikler · Kognitif Gerileme)',
        criteria:
          'Sık boğulma/disfaji, kilo kaybı, istemsiz hareketler nedeniyle uyanık kooperasyon zorluğu, QTc/ortostatik risk.',
        anestheticImplication:
          'Dolu mide / modifiyeli RSI (Rokuronyum 1,2 mg/kg), genel anestezi (kore nedeniyle uyanık rejyonal zor!), VMAT2/kore ilaçları devam, işlenmiş EEG (BIS), aktif ısıtma ve aile eşliğinde sakin derlenme!',
      },
      {
        stage: 'Evre 3 — İleri HD (Ağır Kaşeksi · Sessiz Aspirasyon / PEG · Disotonomi · Ağır Demans)',
        criteria:
          'Yatağa bağımlılık/rijidite, tekrarlayan aspirasyon pnömonisi, hipoalbüminemi, belirgin kardiyak disotonomi, karar ehliyeti kaybı.',
        anestheticImplication:
          'Yasal vasi onamı zorunlu! Doz azaltılmış Propofol/opioid (EEG kılavuzlu!), direkt vazopressör hazır (spinalde derin hipotansiyon riski!), tam uyanık + TOF ≥ 0,95 ekstübasyon ve HDU/YBÜ izlemi!',
      },
      {
        stage: 'Özel Alt Tip — Jüvenil Huntington Hastalığı (ORPHA:248111 · Westphal Varyantı · < 20 Yaş)',
        criteria:
          'Kore yerine ağır rijidite, bradikinezi, distoni, hızlı bilişsel gerileme ve %30–50 epilepsi.',
        anestheticImplication:
          'Antiepileptikler ameliyat sabahı kesilmez (TOF!), ağır rijidite/immobilitede Süksinilkolin MUTLAK ✕ (hiperkalemi!), epileptojenik ajanlar ✕ ve aspirasyon koruması!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1 Numaralı Kural — Aspirasyon Koruması (Modifiyeli RSI — Rokuronyum!) & NPO Uyumsuzluğu Farkındalığı',
      content:
        'Aspirasyon pnömonisi Huntington hastalığında 1 numaralı ölüm nedenidir; ayrıca demans ve impulsivite nedeniyle hastalar fark edilmeden açlık kuralını bozabilir! Her orta-ileri HD hastası dolu mide kabul edilerek baş yukarı pozisyonda, Rokuronyum (1,2 mg/kg) ile modifiyeli RSI uygulanır ve hasta tam uyanık, güçlü öksürükle ve TOF ≥ 0,95 olmadan ASLA ekstübe edilmez!',
    },
    {
      number: 2,
      title: 'Süksinilkolin, Tiyopental, Benzodiazepin & Santral Antikolinerjiklerden (Atropin/Skopolamin) Kaçın!',
      content:
        'Atipik plazma psödokolinesteraz riski (uzamış apne!) ve ileri rijidite/immobilitede hiperkalemi olasılığı nedeniyle Süksinilkolin yerine Rokuronyum + Sugammadeks + kantitatif TOF altın standarttır! Sodyum Tiyopental/Benzodiazepinler uzamış sedasyon ve POD; Atropin ve Skopolamin ise santral kolinerjik blokajla koreyi ve deliryumu şiddetlendirir (bradikardide Glikopirolat seçilir!).',
    },
    {
      number: 3,
      title: 'Kore İlaçları (Tetrabenazin · Deutetrabenazin · Valbenazin · Antipsikotikler) Kesilmez — QTc & NMS İzle!',
      content:
        'VMAT2 inhibitörleri ve nöroleptiklerin kesilmesi uyanmada şiddetli rebound koreye, yara açılmasına ve hipertermiye yol açar → ameliyat sabahı devam edilir! Ancak bu ajanlar belirgin QTc uzaması (Torsades de Pointes!), ortostatik hipotansiyon ve NMS riski taşıdığından preop 12-derivasyon EKG (QTc) görülür ve ek QTc uzatan ajanlardan (Droperidol, yüksek doz Ondansetron/Haloperidol) kaçınılır!',
    },
    {
      number: 4,
      title: 'Kardiyak Disotonomi & Kaşeksi: Spinal Hipotansiyon Dikkati · Doz Azaltımı (EEG/BIS!) · Direkt Vazopressör!',
      content:
        'Otonomik disfonksiyon indüksiyonda ve özellikle nöroaksiyel blokta ani ağır hipotansiyon yapar (OrphanAnesthesia: yüksek spinal/ağır hipotansiyon uyarısı!) → övolemi + titre Fenilefrin/Noradrenalin hazır tutulur! Kaşeksi ve hipoalbüminemi nedeniyle anestezi/opioid dozları işlenmiş EEG (BIS 40–60) eşliğinde düşükten titre edilir.',
    },
    {
      number: 5,
      title: 'Uyanma Kore Fırtınasını Önle — Aktif Normotermi (36,0–37,0 °C), Ağrısız Uyanma & Yatak Koruması!',
      content:
        'Hipotermi kaynaklı titreme, tedavisiz ağrı, mesane doluluğu ve yüzeyel anestezi uyanmada şiddetli kore fırtınasını, kendini yaralamayı ve IV/ETT çekimini tetikler → aktif zorunlu hava ısıtması, multimodal analjezi, düşük doz Propofol veya Deksmedetomidinle pürüzsüz uyanma, yastıklanmış yatak kenarlıkları ve derlenmede sakin ortam + aile eşliği sağlanır!',
    },
    {
      number: 6,
      title: 'SSRI / Serotonin Sendromu Koruması, Jüvenil HD (Epilepsi!) & Yasal Onam / İletişim',
      content:
        'HD’de depresyon nedeniyle yoğun SSRI/SNRI kullanımı vardır → Meperidin, Tramadol, Linezolid ve Metilen Mavisi (Serotonin Sendromu!) MUTLAK ✕! Jüvenil HD’de (ORPHA:248111 — Westphal varyantı) antiepileptikler kesilmez. İleri evre demans ve dizartride yasal vasi onamı doğrulanır ve hastaya yanıt vermesi için sabırlı süre tanınır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı (Kardiyak Disotonomi & VMAT2 Ortostatik Hipotansiyon)',
      direction: 'avoid_swing',
      target: 'Bazalin ±%15’i (MAP ≥ 65–75 mmHg · Direkt Fenilefrin / Noradrenalin Hazır)',
      rationale: 'Otonomik nöropati ve VMAT2/antipsikotiklerin sempatolitik etkisi ani indüksiyon ve spinal hipotansiyonu oluşturur.',
    },
    {
      parameter: 'Kardiyak Ritim & QTc (VMAT2 İnhibitörleri & Antipsikotikler)',
      direction: 'stable',
      target: '5-Derivasyon EKG · QTc < 470–500 ms · K⁺ ≥ 4,0 & Mg²⁺ ≥ 2,0 mg/dL',
      rationale: 'Tetrabenazin/Deutetrabenazin/Valbenazin ve antipsikotikler QTc uzaması ve Torsades de Pointes riskini artırır.',
    },
    {
      parameter: 'Sıcaklık & Anestezi Derinliği (Kaşeksi & Uyanma Koresi)',
      direction: 'stable',
      target: 'Aktif Normotermi 36,0–37,0 °C · İşlenmiş EEG (BIS 40–60 · Burst Suppression %0)',
      rationale: 'Kaşektik hasta hızla soğur; titreme şiddetli kore atağını, aşırı derin anestezi ise uzamış derlenme ve POD’u tetikler.',
    },
    {
      parameter: 'Nöromusküler Derlenme (Aspirasyon Koruması)',
      direction: 'stable',
      target: 'Kantitatif TOF ≥ 0,95 (Sugammadeks!) · Tam Uyanık + Güçlü Yutma/Öksürük',
      rationale: 'Minimal rezidüel kas güçsüzlüğü faringeal disfajili HD hastasında ölümcül sessiz aspirasyon yapar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (Atipik Psödokolinesteraz & İleri Rijidite/İmmobilite Hiperkalemisi!)',
        detail: 'Genetik atipik bütirilkolinesteraz nedeniyle uzamış apne ve ileri immobilite/Jüvenil HD rijiditesinde hiperkalemi riski taşır!',
        alternative: 'Rokuronyum (1,2 mg/kg modifiyeli RSI) + Sugammadeks + kantitatif TOF',
      },
      {
        agent: 'Santral Antikolinerjikler (Atropin, Skopolamin) & Sodyum Tiyopental / Rutin Benzodiazepinler',
        detail: 'Atropin/Skopolamin santral koreyi ve POD’u şiddetlendirir; barbitürat ve BZD’ler kaşektik/demansif hastada uzamış sedasyon ve solunum depresyonu yapar!',
        alternative: 'Bradikardide kan-beyin bariyerini geçmeyen Glikopirolat; indüksiyonda EEG kılavuzlu Propofol / Sevofluran',
      },
      {
        agent: 'Meperidin (Petidin), Tramadol, Linezolid & Metilen Mavisi (SSRI/SNRI Alanlarda!)',
        detail: 'HD depresyon tedavisindeki SSRI/SNRI’larla birleşerek Serotonin Sendromu ve (Jüvenil HD’de) nöbet tetikler!',
        alternative: 'Parasetamol + periferik sinir bloğu + dikkatli titre Fentanil / Remifentanil',
      },
      {
        agent: 'Ek QTc Uzatan Ajanlar (Droperidol, Yüksek Doz Haloperidol, Metoklopramid — VMAT2/Antipsikotik Alanlarda!)',
        detail: 'Tetrabenazin/antipsikotiklerle aditif QTc uzaması (Torsades de Pointes!) ve akut ekstrapiramidal distoni/NMS yapar!',
        alternative: 'PONV’da Deksametazon + düşük doz Ondansetron (QTc kontrolüyle!) ve Propofol TIVA',
      },
    ],
    caution: [
      {
        agent: 'Spinal / Epidural Anestezi & Uyanık Rejyonal Bloklar',
        detail: 'İstemsiz kore hareketleri iğne girişini ve cerrahi sahayı tehlikeye atabilir; ileri kardiyak disotonomide ise yüksek spinal derin hipotansiyon yapabilir!',
        alternative: 'Şiddetli korede genel anestezi + post-op analjezi için genel anestezi altında USG periferik sinir bloğu',
      },
      {
        agent: 'İnhalasyon Ajanları (Sevofluran / Desfluran — Uyanmada Titreme / Kore Riski)',
        detail: 'Tek başına volatil ajanlarla uyanma ajitasyonu ve titreme daha sık olduğundan post-op kore fırtınasını tetikleyebilir.',
        alternative: 'Propofol TIVA (hem antiemetik hem sakin uyanma!) veya volatil sonunda düşük doz Propofol / Deksmedetomidin',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA + Remifentanil + Rokuronyum (1,2 mg/kg RSI) / Sugammadeks',
        detail: 'Koreyi tam baskılar, PONV’u önler, hızlı ve berrak uyanma sağlar; Sugammadeks Atropin gerekmeden TOF ≥ 0,95 güvencesi sunar.',
      },
      {
        agent: 'Deksmedetomidin (Düşük Doz — Uyanma Koresi / Ajitasyonu Önleme) + Glikopirolat + Parasetamol',
        detail: 'Solunum depresyonu ve antikolinerjik deliryum yapmadan sakin, titresiz derlenme ve güvenli analjezi sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'VMAT2 İnhibitörleri (Tetrabenazin, Deutetrabenazin, Valbenazin) & Kore Antipsikotikleri (Tiaprid, Olanzapin, Risperidon)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM ET (KESİLİRSE REBOUND KORE!) — PREOP QTc KONTROLÜ ZORUNLU!',
        timing: 'Sabah devam; koter/ilaç etkileşimi ve QTc takibi yapılır',
        rationale: 'Postoperatif şiddetli kore fırtınasını ve yara/kateter travmasını önler.',
      },
      {
        drugClass: 'Antidepresanlar (SSRI / SNRI) & Antiepileptikler (Jüvenil HD’de)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM (SEROTONERJİK OPİOİD ✕!)',
        timing: 'Kesintisiz verilir',
        rationale: 'Yoksunluk sendromunu, ajitasyonu ve Jüvenil HD nöbetlerini önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Aspirasyon Pnömonisi, Kontrolsüz Nöroleptik Malign Sendrom (NMS) veya Uzamış QTc > 500 ms + Aritmi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ MUTLAK ERTELE — Önce Enfeksiyon / NMS / Elektrolit & QTc Düzeltmesi',
      detail: 'Aktif pulmoner enfeksiyon ve QTc > 500 ms ile genel anestezi yüksek solunum yetmezliği ve Torsades riski taşır.',
    },
    {
      condition: 'Yasal Onam / Vasi Belirsizliği (İleri Demansta) veya Şiddetli Düzeltilmemiş Malnütrisyon / Dehidratasyon',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Yasal Onam, Sıvı-Elektrolit & Beslenme Optimizasyonu',
      detail: 'İleri HD’de hipovolemi ve elektrolit bozukluğu indüksiyon kollapsı ve POD’u katlar.',
    },
    {
      condition: 'Stabil HD (Akciğerler Temiz · QTc & Elektrolitler Normal · Kore İlaçları Düzenli · Onam Net)',
      decision: 'proceed',
      decisionLabel: 'MODİFİYELİ RSI (ROKURONYUM), PROPOFOL TIVA, AKTİF ISITMA & SUGAMMADEKS İLE DEVAM',
      detail: 'Aspirasyon koruması ve sakin, yastıklanmış derlenme planıyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Kore/rijidite şiddeti, disfaji ve geçirilmiş aspirasyon pnömonisi öyküsü, kilo kaybı/kaşeksi, ortostatik baş dönmesi, psikiyatrik durum (depresyon, anksiyete, agresyon), demans düzeyi (yasal vasi/onam!), Jüvenil HD’de epilepsi ve tam ilaç listesi (VMAT2, antipsikotik, SSRI!) değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        '12-derivasyon EKG (VMAT2/antipsikotik QTc süresi — ZORUNLU!), tam kan, elektrolitler (K⁺, Mg²⁺, Ca²⁺!), albümin/böbrek/karaciğer testleri ve disfaji/öksürük öyküsünde akciğer grafisi.',
      ],
      optimizationAndConsults: [
        'Hasta sakin bir ortamda (mümkünse aile yakını eşliğinde!) bekletilir; açlık kuralına uyum (demans!) yakından teyit edilir ve IV erişim gerekirse preop sakinleştirici sözlü destekle (BZD premedikasyonu olmadan!) açılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Propofol TIVA + Remifentanil + Rokuronyum (1,2 mg/kg modifiyeli RSI) / Sugammadeks en kontrollü ve en güvenli yaklaşımdır. Uyanık rejyonal bloklar koreik hareketler ve disotonomik hipotansiyon nedeniyle genellikle zor olup post-op analjezi için genel anestezi altında USG periferik sinir bloğu tercih edilir.',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG (QTc takibi!), işlenmiş EEG (BIS 40–60 — kaşekside aşırı dozu önle!), kantitatif TOF, özofageal ısı probu ve ileri disotonomide / büyük cerrahide invaziv arter hattı (kore nedeniyle kol sabitlemesine dikkat!).',
      ],
      airwayManagement: [
        'Dolu mide / sessiz aspirasyon yaklaşımı: baş yukarı, preoksijenasyon ve Rokuronyum (1,2 mg/kg) ile modifiyeli RSI (Süksinilkolin ✕!). Ekstübasyonda aspiratör ve re-entübasyon ekipmanı hazır!',
      ],
      inductionAndMaintenance: [
        'İndüksiyonda hipotansiyona karşı direkt Fenilefrin/Noradrenalin hazır tutulur. Bradikardide Atropin yerine Glikopirolat; PONV’da Deksametazon (± QTc uygunsa düşük doz Ondansetron) verilir.',
      ],
      ventilationFluidPosition: [
        'Normokapni, dengeli izotonik sıvı, agresif aktif ısıtma (36,0–37,0 °C — titreme = uyanma koresi!) ve kaşektik kemik çıkıntılarında + koreik hareketlere karşı tüm basınç noktalarında kalın yastıklama!',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 kesin doğrulanır (Atropin + Neostigmin ✕!); düşük doz Propofol veya Deksmedetomidin desteğiyle sakin, titresiz ortamda hasta tam uyanık ve yutma/öksürük refleksi tam dönünce ekstübe edilir!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta-ileri HD hastaları PACU’da yastıklanmış yatak kenarlıklarıyla, sessiz ortamda (mümkünse aile eşliğinde!) solunum/aspirasyon, kore şiddeti, EKG/QTc ve 4AT deliryum taraması altında izlenir; ileri evrede 24 saat HDU/YBÜ düşünülür.',
      ],
      analgesiaStrategy: [
        'Parasetamol + genel anestezi altında yapılan USG periferik sinir bloğu/yara infiltrasyonu + dikkatli titre Fentanil (Meperidin/Tramadol SSRI nedeniyle MUTLAK ✕; tedavisiz ağrı koreyi alevlendirir!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'VMAT2 inhibitörleri, antipsikotikler ve antidepresanlar ilk ağızdan alımla (gerekirse PEG/NG’den!) hemen sürdürülür; post-op ateş, öksürük veya desatürasyonda derhal aspirasyon pnömonisi (ve rijidite/CK artışı varsa NMS!) dışlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hd-juvenile-and-psychiatric-care',
      title: 'İki Özel Klinik Senaryo: Jüvenil Huntington (Westphal Varyantı · ORPHA:248111) & VMAT2 / Psikiyatrik Güvenlik',
      badge: 'Jüvenil HD & VMAT2',
      tone: 'indigo',
      items: [
        'Jüvenil Huntington Hastalığı (ORPHA:248111 · < 20 Yaş · %6): Paternal geniş CAG tekrarına (> 60) bağlı olarak kore yerine ağır akinetik-rijid tablo (Westphal varyantı!), distoni, hızlı bilişsel yıkım ve %30–50 oranında dirençli epilepsiyle seyreder → antiepileptikler kesinlikle kesilmez (TOF!), ağır rijidite/immobilitede Süksinilkolin hiperkalemi riskiyle MUTLAK ✕ ve epileptojenik ajanlardan kaçınılır.',
        'VMAT2 İnhibitörleri (Tetrabenazin · Deutetrabenazin · Valbenazin) & Nöroleptik Malign Sendrom (NMS): Bu ilaçlar presinaptik dopamin/serotonin/noradrenalin depolarını boşaltır → (1) Preop QTc uzaması ve K⁺/Mg²⁺ kontrolü zorunludur; (2) Yüksek dozda veya antipsikotiklerle kombinasyonda ateş + rijidite + CK ↑↑↑ ile NMS gelişebilir; (3) İndirekt vazopressör (Efedrin) depolar boş olduğundan etkisiz kalabilir → hipotansiyonda direkt Fenilefrin/Noradrenalin seçilir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'HD’de Üç Akut Perioperatif Kriz: Akut Aspirasyon Pnömonisi vs Şiddetli Uyanma Kore Fırtınası vs NMS / Torsades de Pointes',
    subtitle: 'Desatürasyon, Kontrolsüz Kore/Ajitasyon veya QTc Aritmisinde İlk 60 Saniye',
    triggers: [
      'NPO uyumsuzluğu veya faringeal disfaji kaynaklı indüksiyon/ekstübasyon aspirasyonu',
      'Hipotermi/titreme, ağrı, mesane retansiyonu veya kore ilaçlarının atlanması (şiddetli uyanma kore fırtınası!)',
      'VMAT2/antipsikotik + ek QTc uzatan ajan (Torsades de Pointes!) veya NMS',
    ],
    recognition: [
      'ASPİRASYON: Ani desatürasyon, bronkospazm, yüksek pik basınç ve orofarenkste mide içeriği!',
      'UYANMA KORE FIRTINASI: Şiddetli istemsiz savurma hareketleri, IV hat/sonda/dikiş koparma, taşikardi ve hipertermi!',
      'NMS / TORSADES: Ateş + genel rijidite + CK ↑↑↑ (NMS) veya polimorfik VT (Torsades de Pointes)!',
    ],
    immediateSteps: [
      '1. ASPİRASYON İSE: Baş aşağı/yan pozisyonda derhal orofaringeal aspirasyon yap, FiO₂ 1,0 ver, Rokuronyum ile entübe edip ETT içi aspirasyon uygula (rutin lavaj/steroid yok; YBÜ takibi!).',
      '2. ŞİDDETLİ UYANMA KORE FIRTINASI İSE: Hastayı yaralanmadan koru (yastıklama!), önce hipoksi, ağrı, hipotermi ve mesane doluluğunu düzelt; küçük doz IV Propofol (10–30 mg titre) veya Deksmedetomidin infüzyonu (0,2–0,5 µg/kg/saat) ile sakinleştir ve atlanan kore ilacını (VMAT2/antipsikotik) en erken ver!',
      '3. TORSADES DE POINTES VEYA NMS İSE: Torsades’ta derhal IV Magnezyum Sülfat (2 g) + kararsızsa defibrilasyon yap ve tüm QTc uzatan ajanları kes! NMS’de ise VMAT2/antipsikotikleri durdur, aktif soğutma + IV hidrasyon + gerekirse IV Dantrolen / Bromokriptin başlat!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=aspiration',
    portalEmergencyLabel: 'Perioperatif Aspirasyon Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Disfaji/aspirasyon öyküsü, NPO uyumu, kaşeksi, yasal vasi onamı ve tüm kore/psikiyatri ilaçları (VMAT2, antipsikotik, SSRI) teyit edildi',
    'Preop 12-derivasyon EKG’de QTc ve serum K⁺/Mg²⁺ doğrulandı; VMAT2/kore ilaçları kesilmedi ve ek QTc uzatan ajanlar dışlandı',
    'Dolu mide / modifiyeli RSI (Rokuronyum 1,2 mg/kg) planlandı; Süksinilkolin, Tiyopental, rutin BZD, Atropin/Skopolamin ve Meperidin/Tramadol dışlandı',
    'Propofol TIVA, işlenmiş EEG (BIS 40–60), direkt vazopressör (Fenilefrin/NA), aktif ısıtma (36,0–37,0 °C) ve kalın pozisyon yastıklaması sağlandı',
    'Sugammadeks ile TOF ≥ 0,95 doğrulandı; titresiz, ağrısız, sakin ortamda tam uyanık ekstübasyon ve aile eşliğinde PACU takibi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Parkinson Hastalığı (Hareket Bozukluğu, Disfaji/Aspirasyon & NMS/PHS Karşılaştırması)',
      href: '#arac=comorbidities&sub=parkinsons-disease',
      badge: 'Nöroloji',
    },
    {
      label: 'Alzheimer Hastalığı ve Demans (ESAIC 2024 POD, BZD/Atropin Yasağı & EEG)',
      href: '#arac=comorbidities&sub=alzheimer-disease',
      badge: 'Nöroloji',
    },
    {
      label: 'Aspirasyon Acil Protokolü (HD 1 Numaralı Mortalite Nedeni — Hızlı Kurtarma)',
      href: '#arac=emergencies&sub=aspiration',
      badge: 'Acil Kriz',
    },
    {
      label: 'Malign Hipertermi Acil Protokolü (NMS Ayırıcı Tanısı & Dantrolen)',
      href: '#arac=emergencies&sub=mh',
      badge: 'Acil Kriz',
    },
    {
      label: 'Sugammadeks Protokolü (Atipik Psödokolinesteraz & Atropinsiz TOF ≥ 0,95)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (Kore Baskılayıcı & Antiemetik EEG-Kılavuzlu TIVA)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Deksmedetomidin Protokolü (Titreme & Uyanma Kore Fırtınası Koruması)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Magnezyum Sülfat Protokolü (VMAT2 / Antipsikotik QTc Uzaması & Torsades)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'White T, Wani SA, Anderson DG. OrphanAnesthesia — Anaesthesia Recommendations for Patients Suffering From Huntington’s Disease (ORPHA:399) & Orphanet Rare Disease Database (ORPHA:399 / ORPHA:248111).',
      type: 'orphan',
      note: 'ORPHA:399 anestezi kılavuzu: aspirasyon riski, atipik psödokolinesteraz, kardiyak disotonomi (spinal hipotansiyon) ve Mayo Clinic serisi.',
    },
    {
      citation:
        'Kivela JE, Sprung J, Southorn PA, et al. Anesthetic Management of Patients With Huntington Disease. Anesth Analg. 2010;110(2):515–523.',
      type: 'trial',
      note: 'Mayo Clinic serisi: modern anestezi ajanlarının titrasyonla güvenliği, aspirasyon profilaksisi ve postoperatif bakım sonuçları.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Abildtrup M, Shattock M. Cardiac Dysautonomia in Huntington’s Disease. J Huntingtons Dis. 2013;2:251–261.',
      type: 'textbook',
      note: 'Kardiyak disotonomi, VMAT2 inhibitörleri (QTc/ortostatik hipotansiyon), antikolinerjik/BZD kaçınması ve Jüvenil HD (Westphal varyantı).',
    },
  ],
};
