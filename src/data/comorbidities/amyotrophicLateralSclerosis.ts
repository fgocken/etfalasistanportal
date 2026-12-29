import { ComorbidityDefinition } from '../../types/comorbidities';

export const amyotrophicLateralSclerosis: ComorbidityDefinition = {
  id: 'amyotrophic-lateral-sclerosis',
  name: 'Amiyotrofik Lateral Skleroz — ALS (Süksinilkolin Yasağı, NMB & Opioid Aşırı Duyarlılığı, FVC / Ev BiPAP, Bulber Aspirasyon & Rejyonal)',
  englishName:
    'Amyotrophic Lateral Sclerosis — ALS / Motor Neuron Disease (ORPHA:803) — Absolute Succinylcholine Hyperkalemia Ban, NMB-Free Technique / Quantitative TOF Discrepancy & Sugammadex, FVC < 50% & Home BiPAP/NIV in PACU, Bulbar Aspiration / Sialorrhea, Regional Double-Crush Balance & Riluzole / Edaravone / Tofersen',
  shortCode: 'ALS (ORPHA:803)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:803',
  aliases: [
    'ALS',
    'Amiyotrofik Lateral Skleroz',
    'Amyotrophic Lateral Sclerosis',
    'Motor Nöron Hastalığı',
    'Lou Gehrig Hastalığı',
    'Charcot Hastalığı',
    'Riluzol',
    'Edaravon',
    'Tofersen',
    'ORPHA:803',
  ],
  tags: [
    { label: 'Üst + Alt Motor Nöron Denervasyonu → SÜKSİNİLKOLİN MUTLAK ✕ (Ölümcül Hiperkalemik Arrest!)', tone: 'rose' },
    { label: 'Mümkünse NMB’siz Teknik / Rejyonal · Zorunluysa Düşük Doz Rokuronyum + TOF ≥ 0,95 (Sugammadeks!) + Klinik Kontrol!', tone: 'amber' },
    { label: 'FVC < %50 = Çok Yüksek Post-Op Ventilatör Riski → Ev BiPAP / NIV PACU’da Hazır · Opioid & Sedatif Aşırı Duyarlılığı!', tone: 'indigo' },
    { label: 'Bulber Disfaji / Siyalore (Glikopirolat!) · Otonomik Labilite · Riluzol / Edaravon / Tofersen · OrphanAnesthesia (ORPHA:803)', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'OrphanAnesthesia ALS Guideline (ORPHA:803) · Stoelting’s 8e · AAN ALS Practice Parameter',
  summary:
    'Amiyotrofik Lateral Skleroz (ALS — ORPHA:803), beyin korteksi, beyin sapı ve omurilikteki hem üst hem alt motor nöronların ilerleyici dejenerasyonuyla seyreden, duyusal ve okülomotor fonksiyonların genellikle korunduğu ölümcül bir nörodejeneratif hastalıktır (non-nörolojik cerrahi veya PEG/trakeostomi için sıklıkla ameliyathaneye gelirler). Perioperatif mortalitenin bir numaralı nedeni postoperatif solunum yetmezliği ve aspirasyondur; altı temel kural yaşam kurtarır: (1) Süksinilkolin MUTLAK ✕: Yaygın alt+üst motor nöron denervasyonuna bağlı ekstrasinaptik AChR up-regülasyonu ani ölümcül hiperkalemik kardiyak arrest yapar; (2) NMB’siz teknik önceliği & TOF uyumsuzluğu: Non-depolarizan kas gevşeticilere 2–4 kat artmış ve öngörülemez duyarlılık vardır → mümkünse rejyonal anestezi veya topikal laringeal Lidokain + Propofol/Remifentanil ile NMB’siz entübasyon/LMA seçilir; NMB zorunluysa minimal Rokuronyum + en az etkilenen ekstremiteden kantitatif TOF + Sugammadeks kullanılır (OrphanAnesthesia uyarısı: ALS’de tek başına TOF > 0,90 güvenli ekstübasyon garantisi değildir — mutlaka klinik solunum/öksürük gücüyle doğrulanmalıdır!); (3) Solunum rezervi (FVC < %50!), opioid aşırı duyarlılığı & ev BiPAP/NIV: Diyafram güçsüzlüğü ve kronik hiperkapni nedeniyle rutin opioid/sedatif dozları ani solunum arresti yapar → preop SFT (FVC/NIF) ve bazal AKG, opioid-sparing multimodal analjezi ve hastanın kendi ev BiPAP/NIV cihazının ameliyathane/PACU’da hazır olması şarttır; (4) Bulber tutulum, sessiz aspirasyon & siyalore: Disfaji, zayıf öksürük ve yoğun tükürük birikimi (premedikasyonda Glikopirolat yardımcı olabilir!) ciddi aspirasyon riski doğurur — uzun süreli yüksek doz oksijen kronik hiperkapnik hastada hipoksik dürtüyü baskılayabileceğinden SpO₂ %90–94 hedefiyle titre edilir; (5) Rejyonal & nöroaksiyel (“double-crush”): Mutlak kontrendike değildir — aksine solunum/entübasyon riskini ortadan kaldırdığı için seçilmiş olgularda (PEG, ortopedi, alt ekstremite) çok değerlidir; ancak bazal defisitler yazılı belgelenir, en düşük etkin lokal anestezik konsantrasyonu seçilir ve solunum kaslarını felç edecek yüksek torasik motor bloktan kaçınılır; (6) Otonomik labilite, DVT koruması, Riluzol (KCFT!), Edaravon, Tofersen (SOD1) ve iletişim/ileri bakım direktiflerinin (entübasyon/trakeostomi tercihi!) preop netleştirilmesi.',
  redFlagBanner: {
    title: 'ALS’DE (ORPHA:803) 5 MUTLAK ANESTEZİ TUZAĞI — SÜKSİNİLKOLİN HİPERKALEMİSİ, NMB AŞIRI DUYARLILIĞI & TOF UYUMSUZLUĞU, FVC < %50 / EV BiPAP HAZIRLIĞI, OPİOİD APNESİ VE BULBER ASPİRASYON',
    message:
      '1) SÜKSİNİLKOLİN MUTLAK ✕: HEM ÜST HEM ALT MOTOR NÖRON DENERVASYONU ANİ ÖLÜMCÜL HİPERKALEMİK ARREST YAPAR! 2) MÜMKÜNSE NMB’SİZ TEKNİK (REJYONAL / LOKAL / PROPOFOL + REMİFENTANİL + TOPİKAL LİDOKAİN!) — ZORUNLUYSA MİNİMAL ROKURONYUM + KANTİTATİF TOF + SUGAMMADEKS (YALNIZCA TOF > 0,90 YETMEZ, KLİNİK SOLUNUM GÜCÜNÜ DOĞRULA!). 3) FVC < %50 VEYA KRONİK HİPERKAPNİDE ÇOK YÜKSEK POST-OP VENTİLATÖR RİSKİ: HASTANIN EV BiPAP / NIV CİHAZI PACU’DA HAZIR OLMALI & AĞIR OPİOİD / BZD SEDASYONUNDAN KAÇINILMALIDIR! 4) BULBER TUTULUM (DİSFAJİ, SİYALORE, ZAYIF ÖKSÜRÜK): SESSİZ ASPİRASYON RİSKİ YÜKSEKTİR — SÜREKLİ ASPİRASYON HAZIRLIĞI & GEREKİRSE GLİKOPİROLAT! 5) AMELİYAT ÖNCESİ UZAMIŞ MEKANİK VENTİLASYON / TRAKEOSTOMİ TERCİHİ (İLERİ BAKIM DİREKTİFİ) HASTA VE AİLESİYLE AÇIKÇA KONUŞULMALIDIR!',
  },
  cockpitHighlights: [
    {
      label: 'NMB & Süksinilkolin',
      value: 'Sch ✕ · NMB’siz Öncelik!',
      detail: 'Süksinilkolin MUTLAK ✕! Rejyonal veya Propofol/Remifentanil NMB’siz; zorunluysa düşük doz Rokuronyum + TOF + Sugammadeks!',
      tone: 'rose',
    },
    {
      label: 'Solunum & Ev BiPAP',
      value: 'FVC < %50 · PACU’da NIV!',
      detail: 'Preop FVC/NIF & AKG! Ev BiPAP/NIV cihazı PACU’da hazır; opioid/BZD aşırı duyarlılığı & kronik hiperkapnide aşırı O₂ ✕!',
      tone: 'amber',
    },
    {
      label: 'Bulber & Otonomi',
      value: 'Aspirasyon · Glikopirolat',
      detail: 'Siyalore/disfaji/zayıf öksürük → aspirasyon koruması & Glikopirolat; otonomik hemodinamik dalgalanma için arter hattı!',
      tone: 'indigo',
    },
    {
      label: 'Rejyonal & İlaçlar',
      value: 'Rejyonal ✓ · Riluzol · Tofersen',
      detail: 'Rejyonal solunumu korur (düşük LA dozu, yüksek blok ✕, bazal defisit kaydı!). Riluzol (KCFT!), Baklofen devam!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Üst + Alt Motor Nöron Dejenerasyonu & AChR Up-Regülasyonu: Hem kortikospinal yol (spastisite, hiperrefleksi) hem ön boynuz / beyin sapı motor çekirdekleri (kas atrofisi, fasikülasyon, flask güçsüzlük) eşzamanlı yıkılır. Yaygın kas denervasyonu ekstrajunksiyonel nikotinik ACh reseptörlerini masif artırır (Süksinilkolinle fatal hiperkalemi!) ve aynı zamanda sinaptik güvenlik marjını daraltarak non-depolarizanlara 2–4 kat aşırı duyarlılık yaratır.',
    'Restriktif Diyafram Yetmezliği & Kronik Hiperkapni: Diyafram ve interkostal kas güçsüzlüğü FVC’yi progresif düşürür (supin pozisyonda ortopne — diyafram güçsüzlüğü işareti!). FVC < %50 veya NIF < −30 cmH₂O olan hastalarda genel anestezi sonrası ekstübasyon başarısızlığı çok yüksektir; kronik CO₂ retansiyonlu hastalarda yüksek konsantrasyonlu kontrolsüz O₂ verilmesi hipoventilasyonu/CO₂ narkozunu derinleştirebilir.',
    'Bulber Disfonksiyon, Siyalore & Kognitif/İletişim Profili: Olguların ~%30’u bulber başlangıçlıdır (disartri, disfaji, nazal regürjitasyon, tükürük göllenmesi/siyalore, laringospazm eğilimi ve sessiz aspirasyon). Olguların çoğunda bilinç/zeka tamamen berraktır ancak konuşma/yazma kaybı (locked-in benzeri) veya %15–20 frontotemporal demans eşlik edebilir → preop iletişim yöntemi (göz kırpma/tablet) ve ileri bakım/trakeostomi direktifi netleştirilmelidir.',
    'Otonomik Disfonksiyon & Yeni ALS Tedavileri: Subklinik otonomik tutulum indüksiyonda ani hipotansiyon veya sempatik piklere yol açabilir. Riluzol (glutamat salınım inhibitörü — hepatotoksisite/KCFT yüksekliği ve nötropeni!), Edaravon (serbest radikal temizleyici), Tofersen (SOD1-ALS için intratekal antisens oligonükleotid!) ve spastisite/siyalore için Baklofen/Skopolamin/Glikopirolat yaygın kullanılır.',
  ],
  severityClassification: {
    title: 'ALS Klinik Evrelemesi ve Perioperatif Solunum / Anestezi Triyajı',
    rows: [
      {
        stage: 'Evre 1 — Erken Ekstremite Başlangıçlı ALS (FVC ≥ %75 · Bulber Bulgu Yok)',
        criteria:
          'Fokal kol/bacak güçsüzlüğü ve fasikülasyonlar; yutma normal, ortopne yok, FVC ≥ %75, bazal PaCO₂ normal.',
        anestheticImplication:
          'SÜKSİNİLKOLİN MUTLAK ✕! Rejyonal veya NMB’siz kısa etkili genel anestezi (Propofol/Remifentanil), zorunluysa minimal Rokuronyum + TOF + Sugammadeks ve bazal defisit yazılı kaydı.',
      },
      {
        stage: 'Evre 2 — Orta Evre / Bulber Tutulumlu ALS (Disfaji · Siyalore · FVC %50–75)',
        criteria:
          'Disartri, disfaji, tükürük göllenmesi, zayıf öksürük, sessiz aspirasyon riski, sınırlı solunum rezervi.',
        anestheticImplication:
          'ASPİRASYON KORUMASI + GLİKOPİROLAT! NMB’siz veya minimal Rokuronyum/Sugammadeks, opioid-sparing analjezi, baş 30° yukarıda ekstübasyon ve yakın HDU/PACU solunum/öksürük asisti!',
      },
      {
        stage: 'Evre 3 — İleri Solunum Tutulumlu ALS (FVC < %50 · Ortopne · Ev BiPAP / NIV Kullanımı)',
        criteria:
          'Diyafram güçsüzlüğü, supinde nefes darlığı, gece/gündüz ev NIV/BiPAP bağımlılığı, bazal hiperkapni (PaCO₂ > 45 mmHg).',
        anestheticImplication:
          'ÇOK YÜKSEK POST-OP VENTİLATÖR RİSKİ! Mümkünse genel anesteziden kaçın (lokal/rejyonal + minimal sedasyon + intraop/PACU NIV — örn. PEG için!); GA şartsa ev BiPAP PACU’da hazır, post-op YBÜ ve preop trakeostomi/entübasyon direktifi şart!',
      },
      {
        stage: 'Evre 4 — Kronik Trakeostomili / İnvaziv Ventilatör Bağımlı ALS',
        criteria:
          'Kalıcı trakeostomi ve ev mekanik ventilatörüyle yaşayan ileri ALS hastası.',
        anestheticImplication:
          'Kendi ev ventilatör parametreleri baz alınır, kaf/devre sızıntısı ve sekresyon temizliği yönetilir; Süksinilkolin ✕, BIS (locked-in hastada farkındalık önleme!) ve otonomi/VTE koruması!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1 Numaralı Kural — Süksinilkolin MUTLAK ✕ & NMB’siz Teknik Önceliği (TOF Tek Başına Yetmez!)',
      content:
        'ALS’nin tüm evrelerinde (erken fokal tutulum dahil!) SÜKSİNİLKOLİN ekstrasinaptik AChR up-regülasyonuyla ölümcül hiperkalemik arrest yapar (MUTLAK ✕)! Non-depolarizanlara 2–4 kat artmış duyarlılık olduğundan ilk tercih rejyonal anestezi veya Propofol + Remifentanil + topikal vokal kord Lidokainiyle NMB’siz hava yoludur. NMB kaçınılmazsa düşük doz Rokuronyum (0,3–0,4 mg/kg; aspirasyon RSI’da titre doz!) en az etkilenen kastan kantitatif TOF ile izlenip Sugammadeks ile TOF ≥ 0,95’e döndürülür — ancak OrphanAnesthesia uyarınca TOF > 0,90 tek başına güvenli ekstübasyon garantisi değildir, mutlaka klinik öksürük/vital kapasiteyle doğrulanır!',
    },
    {
      number: 2,
      title: 'Solunum Rezervi (FVC < %50!), Ev BiPAP/NIV Hazırlığı & Opioid / Sedatif Aşırı Duyarlılığı',
      content:
        'FVC < %50, NIF < −30 cmH₂O, ortopne veya bazal hiperkapni (PaCO₂ > 45 mmHg) yüksek ekstübasyon başarısızlığı göstergesidir! Hastanın kendi ev BiPAP/NIV cihazı ve maskesi ameliyathane/PACU’da hazır bulundurulmalı; ekstübasyon doğrudan NIV üzerine (veya mekanik öksürük asisti cihazıyla) yapılmalıdır! Rutin opioid ve benzodiazepin dozları ani solunum arresti yaptığından kısa etkili Remifentanil, Parasetamol ve rejyonal analjezi seçilir; kronik hiperkapnik hastada kontrolsüz yüksek FiO₂ yerine hedef SpO₂ %90–94 korunur.',
    },
    {
      number: 3,
      title: 'Bulber Disfaji, Siyalore & Sessiz Aspirasyon Koruması',
      content:
        'Bulber tutulumlu hastada yoğun tükürük göllenmesi ve zayıf öksürük indüksiyonda ve uyanmada aspirasyon ve laringospazma yol açar → preop ağız içi aspirasyon hazırlığı, gerekirse Glikopirolat (0,2 mg IV — santral geçişsiz antisiyalogog!) ve yüksek aspirasyon riskinde LMA yerine kafı şişik endotrakeal tüp tercih edilir.',
    },
    {
      number: 4,
      title: 'Rejyonal & Nöroaksiyel Anestezi Kararı (“Double-Crush” — Mutlak Yasak Değil, Çok Değerli!)',
      content:
        'Eski çekincelerin aksine nöroaksiyel ve USG periferik sinir blokları ALS’de mutlak kontrendike değildir — aksine genel anestezi, NMB ve mekanik ventilasyon riskini tamamen ortadan kaldırdığı için (ör. alt ekstremite ortopedisi, üroloji, sezaryen!) sıklıkla en güvenli seçenektir! Koşullar: (1) mevcut tüm defisitlerin preop yazılı belgelenmesi, (2) nörotoksisite/uzamış motor blok riskine karşı en düşük etkin lokal anestezik konsantrasyonu, (3) interkostal kasları felç edecek yüksek torasik (> T6) motor bloktan ve frenik siniri bloke eden interskalen bloktan (FVC < %60’ta ✕!) kaçınma!',
    },
    {
      number: 5,
      title: 'İntraoperatif Otonomik Labilite, BIS (Farkındalık Koruması!) & VTE / Bası Koruması',
      content:
        'Otonomik tutulum nedeniyle indüksiyonda beklenmedik hipotansiyon veya hemodinamik dalgalanma görülebilir → ileri ALS ve büyük cerrahide invaziv arter hattı (hem TA hem seri AKG/PaCO₂!) yerleştirilir. Ağır paralizili/locked-in benzeri hastada motor hareket olamayacağından farkındalığı önlemek için BIS monitörizasyonu değerlidir! Hareketsizliğe bağlı yüksek DVT riski (mekanik IPC + profilaksi!) ve atrofik ekstremitelerde kalın bası yastıklaması unutulmaz.',
    },
    {
      number: 6,
      title: 'ALS İlaçları (Riluzol · Edaravon · Tofersen · Baklofen) & Preop İleri Bakım Direktifi',
      content:
        'Riluzol (hepatotoksisite → preop KCFT!), Edaravon ve spastisite için kullanılan oral/intratekal Baklofen (ani kesim = ölümcül yoksunluk!) sürdürülür; Tofersen (intratekal SOD1 tedavisi) alanlarda lomber ponksiyon/BOS sızıntısı ve miyelit/radikülit öyküsü sorgulanır. Ameliyat öncesi hastanın (konuşamıyorsa göz/tablet iletişim aracıyla!) post-op uzamış entübasyon veya kalıcı trakeostomi konusundaki kendi tercihi mutlaka belgelenir!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Solunum & Gaz Değişimi (Kronik Hiperkapni / FVC < %50!)',
      direction: 'stable',
      target: 'PaCO₂ Hastanın Bazal Değerinde · Kronik Hiperkapnide SpO₂ %90–94 (Aşırı O₂ ✕!) · PACU’da Ev BiPAP!',
      rationale: 'Aşırı O₂ kronik CO₂ retansiyonlu ALS’de hipoventilasyonu derinleştirir; bazal PaCO₂ üstü ise solunum yorgunluğu alarmıdır.',
    },
    {
      parameter: 'Nöromusküler Derlenme (TOF + Klinik Doğrulama!)',
      direction: 'stable',
      target: 'Mümkünse NMB’siz · Kullanıldıysa Sağlam Koldan TOF ≥ 0,95 (Sugammadeks) + Güçlü Klinik Solunum!',
      rationale: 'OrphanAnesthesia’ya göre ALS’de tek başına TOF > 0,90 güvenli ekstübasyon garantisi değildir; diyafram/bulber gücü klinikle doğrula.',
    },
    {
      parameter: 'Kan Basıncı & Otonomik Stabilite',
      direction: 'avoid_swing',
      target: 'MAP Bazalin ±%15’i (İleri ALS’de İnvaziv Arter Hattı + Seri AKG!)',
      rationale: 'Subklinik otonomik disfonksiyon indüksiyonda ve pozisyon değişiminde ani hipotansiyon yaratabilir.',
    },
    {
      parameter: 'Çekirdek Sıcaklık & Anestezi Derinliği',
      direction: 'stable',
      target: '36,5–37,0 °C (Hipotermi NMB’yi & Solunum Depresyonunu Uzatır!) · BIS 40–60',
      rationale: 'Hipotermi güçsüzlüğü ağırlaştırır; paralitik hastada BIS farkındalığı ve aşırı derin anesteziyi önler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (ALS’nin Tüm Evrelerinde — Erken Fokal Tutulum Dahil!)',
        detail: 'Üst + alt motor nöron denervasyonu masif ekstrasinaptik AChR artışı ve ani ölümcül hiperkalemik kardiyak arrest yapar!',
        alternative: 'NMB’siz teknik (Propofol + Remifentanil + topikal Lidokain) veya düşük doz Rokuronyum + Sugammadeks',
      },
      {
        agent: 'Uzun Etkili Opioidler, Benzodiazepin Premedikasyonu & Kontrolsüz Sedasyon (FVC < %60 / Bulber ALS!)',
        detail: 'Zayıf diyafram ve bulber kaslarda ani apne, sessiz aspirasyon ve hiperkapnik solunum arresti tetikler!',
        alternative: 'Kısa etkili Remifentanil, Parasetamol, USG periferik blok (frenik koruyucu!) veya minimal Deksmedetomidin',
      },
      {
        agent: 'İnterskalen Brakiyal Pleksus Bloğu (FVC < %60–70 veya Diyafram Güçsüzlüğü Olan ALS’de!)',
        detail: '%100’e yakın ipsilateral frenik sinir felciyle sınırda solunum rezervini anında solunum yetmezliğine sürükler!',
        alternative: 'Supraklaviküler/aksiller/distal USG bloklar veya frenik koruyucu genel/lokal anestezi',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Rokuronyum / Vekuronyum / Sisatrakuryum)',
        detail: '2–4 kat artmış duyarlılık ve uzamış rezidüel blok riski vardır; üstelik TOF ile klinik solunum gücü arasında uyumsuzluk olabilir!',
        alternative: 'Mümkünse hiç kullanma; şartsa 0,3–0,4 mg/kg düşük doz Rokuronyum + en az etkilenen koldan kantitatif TOF + Sugammadeks + klinik test!',
      },
      {
        agent: 'Yüksek Torasik Nöroaksiyel Motor Blok (> T6) & Neostigmin + Atropin',
        detail: 'Yüksek motor blok interkostal/abdominal ekspiratuvar kasları felç eder; Neostigmin sekresyon/bradikardi artırır ve ALS’de güvenilmezdir!',
        alternative: 'Düşük konsantrasyonlu titre epidural/spinal (alt ekstremite/pelvis!) ve NMB geri dönüşünde daima Sugammadeks!',
      },
      {
        agent: 'Kronik Hiperkapnik Hastada Kontrolsüz Yüksek Akımlı %100 Oksijen',
        detail: 'Haldane etkisi ve hipoksik solunum dürtüsü baskılanmasıyla post-op akut CO₂ narkozu oluşturabilir!',
        alternative: 'SpO₂ %90–94 hedefiyle titre oksijen + erken ev BiPAP/NIV desteği!',
      },
    ],
    preferred: [
      {
        agent: 'USG Kılavuzlu Periferik Blok (Frenik Koruyucu!) / Düşük Konsantrasyonlu Nöroaksiyel Anestezi',
        detail: 'Genel anestezi, NMB ve post-op entübasyon riskini ortadan kaldıran en yüksek solunum güvenlikli seçenektir.',
      },
      {
        agent: 'NMB’siz Kısa Etkili Genel Anestezi (Propofol TIVA + Remifentanil + Topikal Laringeal Lidokain) ± Ev NIV Köprüsü',
        detail: 'Hızlı, kalıntısız derlenme sunar ve NMB aşırı duyarlılığını tamamen devre dışı bırakır.',
      },
      {
        agent: 'IV Glikopirolat (0,2 mg — Siyalore / Aşırı Sekresyon Kontrolü) & Rokuronyum / Sugammadeks (NMB Şartsa)',
        detail: 'Santral sedasyon yapmadan tükürük göllenmesini azaltır; Sugammadeks hızlı ve tam geri dönüş sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Riluzol & Edaravon (Hastalık Modifiye Edici ALS Tedavileri)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM (RİLUZOLDE PREOP KCFT KONTROLÜ!)',
        timing: 'Sabah dozları alınır; Riluzol CYP1A2 üzerinden metabolize olur ve KCFT yüksekliği yapabilir',
        rationale: 'Nöronal eksitotoksisite korumasının kesintiye uğramamasını sağlar.',
      },
      {
        drugClass: 'Oral veya İntratekal Baklofen (Spastisite) & Siyalore İlaçları (Glikopirolat / Skopolamin Bandı)',
        action: 'continue',
        actionLabel: 'BAKLOFEN ASLA KESİLMEZ! (YOKSUNLUK KRİZİ ✕)',
        timing: 'Oral alamayacaksa PEG/NG veya geçici IV BZD köprüsü; Skopolamin bandı varsa sedasyon/deliryum izlenir',
        rationale: 'Rebound spastisite, rabdomiyoliz ve sekresyon artışını önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Aspirasyon Pnömonisi, Kontrolsüz Solunum Enfeksiyonu veya Ev NIV’ye Rağmen Akut Dekompanse Hiperkapnik Asidoz (pH < 7,30)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — Önce Solunum / Enfeksiyon & NIV Optimizasyonu',
      detail: 'Akut pulmoner enfeksiyon zemininde genel anestezi yüksek mortaliteli uzamış ventilatör bağımlılığına yol açar.',
    },
    {
      condition: 'FVC < %50 veya İleri Bulber ALS’de Preop İleri Bakım Direktifi (Uzamış Entübasyon / Trakeostomi Tercihi) ve Post-Op YBÜ/NIV Planı Yapılmamış Olması',
      decision: 'defer',
      decisionLabel: 'ERTELE — Hasta/Aileyle Solunum Planını & YBÜ/Ev BiPAP Hazırlığını Tamamla',
      detail: 'Beklenmedik ekstübasyon başarısızlığında etik ve klinik kriz yaşanmaması için ön planlama zorunludur.',
    },
    {
      condition: 'Stabil ALS (SFT/AKG Güncel · Ev BiPAP PACU’da Hazır · NMB’siz/Rejyonal & Aspirasyon Planı Net)',
      decision: 'proceed',
      decisionLabel: 'SÜKSİNİLKOLİN YASAĞI, MİNİMAL OPİOİD & TAM KLİNİK DERLENMEYLE DEVAM',
      detail: 'OrphanAnesthesia ilkeleriyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'ALS alt tipi (ekstremite vs bulber), ortopne (düz yatamama!), öksürük gücü, disfaji/aspirasyon/siyalore, ev BiPAP/NIV kullanımı ve ayarları, bazal kas gücü (yazılı kayıt!), iletişim yöntemi (göz/tablet!), Riluzol/Baklofen/Tofersen öyküsü ve uzamış ventilasyon/trakeostomi direktifi eksiksiz belgelenir.',
      ],
      diagnosticsAndLabs: [
        'Zorunlu preop SFT (FVC ve mümkünse supin FVC + NIF/MIP — FVC < %50 yüksek risk!), bazal AKG (kronik PaCO₂!), elektrolitler (K⁺), KCFT (Riluzol!), 12-derivasyon EKG ve aspirasyon şüphesinde akciğer grafisi.',
      ],
      optimizationAndConsults: [
        'Hastanın kendi ev BiPAP/NIV cihazı ve maskesi ameliyat günü yanında getirtilip PACU’da hazır edilir; göğüs fizyoterapisi/öksürük asisti planlanır; PEG gibi girişimlerde genel anestezi yerine lokal + NIV + minimal sedasyon değerlendirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Mümkünse USG periferik blok (frenik koruyucu!) veya düşük konsantrasyonlu nöroaksiyel blok (yüksek torasik blok ✕!). Genel anestezi şartsa Propofol TIVA + Remifentanil + topikal Lidokain ile NMB’siz teknik ilk tercihtir; NMB zorunluysa minimal Rokuronyum + kantitatif TOF + Sugammadeks!',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG, sürekli çekirdek ısı (36,5–37,0 °C!), BIS (farkındalık & aşırı derinlik önleme!), sağlam kastan kantitatif TOF ve orta-ileri ALS’de seri AKG/PaCO₂ + otonomi için invaziv arter hattı!',
      ],
      airwayManagement: [
        'SÜKSİNİLKOLİN MUTLAK ✕! Siyalore için aspirasyon + IV Glikopirolat (0,2 mg); bulber disfajide LMA yerine kafı şişik ETT tercih edilir.',
      ],
      inductionAndMaintenance: [
        'Kısa etkili, birikmeyen ajanlar (Propofol/Remifentanil veya Desfluran/Sevofluran) kullanılır; otonomik hipotansiyonda titre Noradrenalin/Fenilefrin hazırdır.',
      ],
      ventilationFluidPosition: [
        'Hastanın bazal PaCO₂’sine uyumlu akciğer koruyucu ventilasyon, aktif ısıtma (36,5–37,0 °C), DVT için mekanik IPC ve atrofik ekstremitelerde kalın bası koruması sağlanır.',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 + güçlü klinik tidal hacim/öksürük doğrulanır; baş 30–45° yukarıda, tam uyanık ve gerekirse doğrudan ev BiPAP/NIV üzerine ekstübasyon yapılır!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'FVC < %50, bulber tutulum veya genel anestezi/NMB almış her ALS hastası HDU/YBÜ’de sürekli SpO₂, kapnografi/seri AKG, ev BiPAP desteği ve öksürük asisti/sekresyon temizliği altında izlenir (günübirlik taburculuk yapılmaz!).',
      ],
      analgesiaStrategy: [
        'Opioid-sparing multimodal analjezi (Parasetamol + NSAİİ + frenik koruyucu rejyonal/infiltrasyon); uzun etkili sistemik opioid ve sedatiflerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Riluzol ve Baklofen (PEG/NG ile!) kesintisiz sürdürülür; ilk 48 saatte geç başlangıçlı hiperkapnik solunum yorgunluğu ve sessiz aspirasyon pnömonisi açısından yakın takip şarttır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'als-peg-niv-and-tof-discrepancy',
      title: 'ALS’de İki Kritik Klinik Pratik: PEG / Küçük İşlemlerde NIV-Destekli Sedasyon & TOF–Klinik Uyumsuzluğu',
      badge: 'PEG / NIV & TOF Uyarısı',
      tone: 'indigo',
      items: [
        'PEG (Perkütan Endoskopik Gastrostomi) & Küçük Cerrahilerde Altın Kural: FVC < %50 olan ALS hastalarında PEG için genel anestezi + entübasyon yüksek ekstübasyon başarısızlığı taşır → mümkünse endoskopik/radyolojik girişim sırasında hastanın kendi NIV/BiPAP cihazı (nazal maske veya özel endoskopi portlu maske!) takılı halde topikal faringeal Lidokain + ultra-düşük titre Remifentanil/Propofol/Deksmedetomidin ile entübasyonsuz yönetim en düşük mortaliteyi sunar!',
        'OrphanAnesthesia TOF Uyarısı: Denerve ve reinnerve olmuş ALS kaslarında ulnar sinir/adduktor pollisis TOF oranı > 0,90 ölçülse bile diyafram ve faringeal kaslarda anlamlı rezidüel güçsüzlük sürebilir → NMB kullanıldıysa Sugammadeks tam doz uygulanmalı ve ekstübasyon kararı mutlaka uyanıklık, baş kaldırma/vital kapasite, yutma ve öksürük gücüyle birlikte verilmelidir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'ALS’de İki Akut Perioperatif Kriz: Ekstübasyon Sonrası Akut Hiperkapnik Solunum Yetmezliği / Aspirasyon vs Yanlışlıkla Süksinilkolin Hiperkalemisi',
    subtitle: 'PACU’da Hızlı Desatürasyon / CO₂ Narkozu veya İndüksiyon Sonrası Sivri T / Geniş QRS Arrestinde İlk 60 Saniye',
    triggers: [
      'Rezidüel NMB, opioid/sedatif etkisi, sekresyon tıkacı veya diyafram yorgunluğu (Post-op solunum yetmezliği!)',
      'Yanlışlıkla Süksinilkolin uygulanması (Ani hiperkalemik VF / asistoli!)',
    ],
    recognition: [
      'SOLUNUM YETMEZLİĞİ: Hızlı yüzeyel solunum, paradoksal karın hareketi, terleme, uykuya meyil (CO₂ ↑), tükürük/sekresyon hırıltısı ve SpO₂ düşüşü!',
      'HİPERKALEMİK ARREST: Süksinilkolin sonrası 2–5 dk içinde sivri T dalgaları, geniş QRS, sinüs dalgası ve VF/asistoli!',
    ],
    immediateSteps: [
      '1. POST-OP SOLUNUM YETMEZLİĞİ / ASPİRASYON İSE: Başı 45° yükselt, ağız/farenksi derhal aspire et; NMB kullanıldıysa tam doz IV SUGAMMADEKS (2–4 mg/kg), opioid şüphesinde titre düşük doz IV Nalokson ver ve DERHAL hastanın EV BiPAP / NIV cihazını bağla (hedef SpO₂ %90–94, aşırı kör O₂ verme!). Bilinç kapanıyor, sekresyon temizlenemiyor veya pH < 7,25 ilerliyorsa ileri bakım direktifine uygun biçimde Rokuronyumsuz/NMB’siz acil reentübasyon uygula!',
      '2. SÜKSİNİLKOLİN HİPERKALEMİK ARRESTİ İSE: KPR başlat + DERHAL IV %10 Kalsiyum Klorür (10 mL) veya Kalsiyum Glukonat (30 mL) (miyokard membran stabilizasyonu!), IV 10 Ü Regular İnsülin + %50 Dekstroz 50 mL, IV Sodyum Bikarbonat (50–100 mEq), inhale/IV Salbutamol ve refrakterse ECMO/diyaliz!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Hava Yolu Kriz & Acil Solunum Kurtarma Protokolünü Aç',
  },
  quickChecklist: [
    'Preop FVC (FVC < %50!), bazal AKG (PaCO₂), bulber disfaji/siyalore, Riluzol KCFT, Baklofen ve uzamış ventilasyon/trakeostomi direktifi belgelendi',
    'Süksinilkolin kesinlikle dışlandı; mümkünse rejyonal (frenik koruyucu!) veya NMB’siz Propofol/Remifentanil + topikal Lidokain planlandı',
    'NMB zorunluysa düşük doz Rokuronyum + sağlam kastan kantitatif TOF + Sugammadeks hazırlandı (TOF > 0,90 tek başına yetmez — klinik doğrulama!)',
    'Hastanın kendi ev BiPAP/NIV cihazı PACU’da hazırlandı; opioid-sparing analjezi, IV Glikopirolat ve kronik hiperkapnide SpO₂ %90–94 hedefi belirlendi',
    'İnvaziv arter (orta-ileri ALS!), BIS, aktif normotermi (36,5–37,0 °C), DVT IPC ve post-op HDU/YBÜ yatağı ayarlandı',
  ],
  contextualLinks: [
    {
      label: 'Miyastenia Gravis — MG (NMB Aşırı Duyarlılığı, Bulber Kriz & Sugammadeks Karşılaştırması)',
      href: '#arac=comorbidities&sub=myasthenia-gravis',
      badge: 'Nöroloji',
    },
    {
      label: 'Guillain-Barré Sendromu — GBS (Motor Nöron / Polinöropati Sch Yasağı & Otonomi)',
      href: '#arac=comorbidities&sub=guillain-barre-syndrome',
      badge: 'Nöroloji',
    },
    {
      label: 'Post-Polio Sendromu — PPS (ORPHA:2942 · Ön Boynuz Motor Nöron, 2–4× NMB & Soğuk İntoleransı)',
      href: '#arac=comorbidities&sub=post-polio-syndrome',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Friedreich Ataksisi (ORPHA:95 · Kalıtsal Nörodejeneratif Hastalık, HKMP & Kifoskolyoz)',
      href: '#arac=comorbidities&sub=friedreich-ataxia',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Multipl Skleroz — MS (İntratekal Baklofen Yoksunluğu & Üst Motor Nöron Sch Yasağı)',
      href: '#arac=comorbidities&sub=multiple-sclerosis',
      badge: 'Nöroloji',
    },
    {
      label: 'Aspirasyon Pnömonisi Acil Protokolü (Bulber Disfaji & Sessiz Aspirasyon)',
      href: '#arac=emergencies&sub=aspiration',
      badge: 'Acil Kriz',
    },
    {
      label: 'Hava Yolu Kriz Protokolü (Ekstübasyon Başarısızlığı & Solunum Yetmezliği)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Sugammadeks Protokolü (ALS’de Kalıntısız NMB Geri Dönüşü)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (NMB’siz Kısa Etkili TIVA Yönetimi)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia — Anaesthesia Recommendations for Amyotrophic Lateral Sclerosis (ORPHA:803, Update 2021/2026). German Society of Anaesthesiology and Intensive Care Medicine.',
      type: 'orphan',
      note: 'Süksinilkolin mutlak yasağı, NMB’siz TIVA/topikal Lidokain seçeneği, TOF–klinik uyumsuzluğu, Glikopirolat siyalore kontrolü, otonomik labilite ve gebelikte Riluzol.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Hoeper MM / Brambrink AM. Anesthetic Management of Amyotrophic Lateral Sclerosis.',
      type: 'textbook',
      note: 'FVC < %50 solunum riski, ev BiPAP/NIV hazırlığı, opioid aşırı duyarlılığı, double-crush rejyonal analjezi ve bulber aspirasyon koruması.',
    },
    {
      citation:
        'Miller RG, Jackson CE, Kasarskis EJ, et al. Practice Parameter Update: The Care of the Patient With Amyotrophic Lateral Sclerosis (AAN) & Orphanet (ORPHA:803).',
      type: 'guideline',
      note: 'FVC/NIF solunum izlemi, erken NIV/PEG yönetimi, Riluzol/Edaravon/Tofersen ve ileri bakım direktifleri.',
    },
  ],
};
