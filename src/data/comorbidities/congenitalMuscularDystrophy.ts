import { ComorbidityDefinition } from '../../types/comorbidities';

export const congenitalMuscularDystrophy: ComorbidityDefinition = {
  id: 'congenital-muscular-dystrophy',
  name: 'Konjenital Musküler Distrofi (CMD · ORPHA:97242)',
  englishName:
    'Congenital Muscular Dystrophy (Ullrich / Bethlem Collagen VI, LAMA2 / MDC1A, SELENON / SEPN1 Rigid Spine, Alpha-Dystroglycanopathies & LMNA-CMD · ORPHA:97242) — Rigid Airway, Early Diaphragm Failure & Trigger-Free TIVA',
  shortCode: 'Konjenital MD (CMD)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler',
  secondaryCategories: ['solunum', 'kardiyovaskuler', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:97242',
  aliases: [
    'Konjenital Musküler Distrofi',
    'Congenital Muscular Dystrophy',
    'CMD',
    'ORPHA:97242',
    'Ullrich CMD',
    'Bethlem Miyopatisi',
    'Kollajen VI',
    'LAMA2',
    'MDC1A',
    'Merozin Eksik CMD',
    'SEPN1',
    'SELENON',
    'Rijit Omurga Sendromu',
    'Rigid Spine Syndrome',
    'Fukuyama CMD',
    'Walker-Warburg Sendromu',
    'Muscle-Eye-Brain',
    'Alfa-Distroglikanopati',
    'LMNA CMD',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:97242) · Doğumdan Kontraktür · Rijit Omurga (SEPN1) & Erken Skolyoz', tone: 'indigo' },
    { label: 'Süksinilkolin TÜM CMD’lerde ✕ · Bilinmeyen / Yüksek Riskli Alt Tipte Volatilsiz SAF TIVA (AIR / RYR1!)', tone: 'rose' },
    { label: 'SEPN1 / Ullrich: Yürüyen Çocukta Bile Gece Diyafram Yetmezliği → Doğrudan NIV’e Ekstübasyon!', tone: 'amber' },
    { label: 'Açlık Hipoglisemisi · Zor IV · LAMA2 / Distroglikanopati SSS & Kalp · AAN CMD 2015 · OrphanAnesthesia', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Kılavuz & Öksüz Hastalık · Kang et al. AAN CMD Guideline (Neurology 2015) · OrphanAnesthesia (ORPHA:97242) · Stoelting’s 8e · Coté’s Pediatric Anesthesia',
  summary:
    'Konjenital Musküler Distrofi (CMD; ORPHA:97242), doğumda veya yaşamın ilk aylarında hipotoni, erken eklem kontraktürleri, motor gelişim geriliği ve progresif omurga deformitesiyle ortaya çıkan heterojen bir genetik kas hastalıkları grubudur (Kollajen VI-ilişkili Ullrich/Bethlem, LAMA2/Merozin-eksik MDC1A, SELENON/SEPN1 Rijit Omurga Sendromu, LMNA-CMD ve Alfa-Distroglikanopatiler [Fukuyama, Walker-Warburg, Muscle-Eye-Brain]). Perioperatif yönetimde diğer distrofilerden ayrılan beş kritik eksen vardır: (1) Çok erken başlangıçlı servikal/torakal rijit omurga (SEPN1, LMNA, Ullrich), mikrognati ve TME kontraktürü nedeniyle aşırı zor hava yolu (video laringoskopi ve pediatrik FOB ilk hamlede hazır!); (2) SEPN1 ve Ullrich CMD’de çocuk hâlâ yürüyebilirken bile erken orantısız diyafram yetmezliği ve gece hiperkapnisi (oturur/supin FVC taraması + doğrudan NIV’e ekstübasyon + CoughAssist!); (3) Süksinilkolin TÜM CMD’lerde kesinlikle yasak; Alfa-Distroglikanopati, LMNA veya genetik alt tipi bilinmeyen her CMD’de AIR ve nadir RYR1-CMD overlap’ine karşı volatilsiz cihaz + aktif karbon filtresi + saf TIVA; (4) LAMA2 ve Alfa-Distroglikanopatilerde SSS malformasyonları (epilepsi, hidrosefali/VP şant, ağır aspirasyon) ve LMNA/Distroglikanopatilerde dilate KMP/AV blok; (5) Düşük kas kütlesine bağlı açlık hipoglisemisi, hızlı hipotermi, zor IV erişim (EMLA + USG!) ve yalancı düşük kreatinindir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — SÜKSİNİLKOLİN ✕, RİJİT OMURGA ZOR HAVA YOLU, VOLATİLSİZ TIVA VE YÜRÜRKEN DİYAFRAM YETMEZLİĞİ',
    message:
      '1) SÜKSİNİLKOLİN TÜM CMD ALT TİPLERİNDE KESİNLİKLE YASAKTIR (ANİ HİPERKALEMİK ARREST & RABDOMİYOLİZ)! 2) ALFA-DİSTROGLİKANOPATİ, LMNA, RYR1 İLİŞKİLİ KONJENİTAL MİYOPATİ/CMD VEYA GENETİK ALT TİPİ BİLİNMEYEN HER CMD HASTASINDA VOLATİL AJANLARDAN KAÇIN — VAPORİZATÖRSÜZ, AKTİF KARBON FİLTRELİ CİHAZDA SAF TIVA UYGULA (EMLA + USG İLE GAZSIZ IV AÇ)! 3) SEPN1 (RİJİT OMURGA), ULLRİCH VE LAMA2’DE SERVİKAL FÜZYON / RİJİDİTE, MİKROGNATİ VE KISITLI AĞIZ AÇMA NEDENİYLE AŞIRI ZOR ENTÜBASYON RİSKİ VARDIR → VİDEO LARİNGOSKOPİ VE PEDİATRİK FOB İLK HAMLEDE HAZIR OLSUN! 4) SEPN1 VE ULLRİCH HASTASI YÜRÜYEBİLİRKEN BİLE AĞIR GECE DİYAFRAM YETMEZLİĞİ YAŞAR → OTURUR + SUPİN FVC GÖR, DOĞRUDAN NIV’E EKSTÜBASYON + COUGHASSİST PLANLA VE KÖR YÜKSEK O₂ İLE CO₂ NARKOZUNDAN KAÇIN! 5) DÜŞÜK KAS KÜTLESİ NEDENİYLE UZUN AÇLIKTA ANİ HİPOGLİSEMİ + HIZLI HİPOTERMİ GELİŞİR → AÇLIĞI KISALT / DEKSTROZLU IV İDAME + AKTİF ISITMA!',
  },
  cockpitHighlights: [
    {
      label: 'AIR / RYR1 Güvenlik Şemsiyesi',
      value: 'Süks ✕ · Volatilsiz SAF TIVA',
      detail: 'Alt tip bilinmiyorsa veya Distroglikanopati/LMNA/RYR1 olasılığında aktif karbon filtreli cihaz + saf TIVA!',
      tone: 'rose',
    },
    {
      label: 'Rijit Omurga & Zor Hava Yolu',
      value: 'SEPN1 · Mikrognati · VL / FOB',
      detail: 'Boyun ekstansiyon kaybı + TME kontraktürü + ağır skolyoz → zor entübasyon arabası & pediatrik FOB hazır!',
      tone: 'indigo',
    },
    {
      label: 'Yürürken Diyafram Yetmezliği',
      value: 'Supin FVC ↓ · Doğrudan NIV!',
      detail: 'SEPN1 ve Ullrich yürürken bile gece hiperkapnisi yapar! Doğrudan NIV’e ekstübasyon + MI-E (CoughAssist) + ÇYBÜ!',
      tone: 'amber',
    },
    {
      label: 'Düşük Kas Kütlesi & SSS/Kalp',
      value: 'Hipoglisemi · Zor IV · EKO',
      detail: 'Açlık hipoglisemisi + hızlı hipotermi + EMLA/USG IV! LAMA2/Distroglikanopatide epilepsi/VP şant & KMP tara!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Doğumdan Başlayan Yapısal Kas ve Bağ Dokusu Bozukluğu: CMD’ler, ekstraselüler matriks (Kollajen VI, Laminin-α2 / Merozin), sarkolemma glikozilasyonu (Alfa-distroglikanopatiler), endoplazmik retikulum oksidatif dengesi (SELENON/SEPN1) veya nükleer zarf (LMNA) mutasyonlarıyla yaşamın ilk aylarında başlayan hipotoni, eklem kontraktürleri ve erken ağır kifoskolyoza yol açar.',
    'Rijit Omurga (Rigid Spine) ve Erken Diyafram Paradoksu: Özellikle SELENON (SEPN1) ve Ullrich (Kollajen VI) CMD’de servikal–torakal omurga erken yaşta sertleşip ekstansiyonunu kaybeder (zor hava yolu!) ve hasta hâlâ bağımsız yürüyebilir durumdayken bile orantısız erken diyafram güçsüzlüğü (oturur → supin > %20 FVC düşüşü ve gece hipoventilasyonu / ev NIV bağımlılığı) gelişir.',
    'SSS, Epilepsi, Aspirasyon ve Kardiyak Tutulum (Alt Tipe Özgü): LAMA2 (MDC1A) beyaz cevher değişiklikleri ve %20–30 epilepsi ile; Alfa-Distroglikanopatiler (Fukuyama, Walker-Warburg, Muscle-Eye-Brain) lizensefali, hidrosefali/VP şant, oküler anomaliler, dirençli epilepsi, ağır disfaji/aspirasyon ve %30–50 dilate kardiyomiyopati ile; LMNA-CMD ise çok erken yaşta tam AV blok, malign VT/VF ve ani kardiyak ölüm riski ile seyreder.',
    'RYR1-CMD Örtüşmesi ve Düşük Kas Kütlesi Metabolizması: Klinik olarak CMD tablosuyla başvuran bazı bebek/çocuklarda altta yatan neden RYR1-ilişkili konjenital miyopati (gerçek Malign Hipertermi duyarlılığı!) olabilir; Alfa-Distroglikanopatiler ve LMNA’da ise AIR/rabdomiyoliz riski vardır. Ayrıca çok düşük kas kütlesi nedeniyle glikojen depoları sınırlıdır (uzun açlıkta hızla hipoglisemi/ketozis!), vücut ısısı hızla düşer ve serum kreatinin gerçek böbrek fonksiyonunu gizleyecek kadar düşük çıkar.',
  ],
  severityClassification: {
    title: 'CMD Ana Genetik Alt Tipleri (AAN 2015) ve Perioperatif Risk Katmanlaması',
    rows: [
      {
        stage: '1. Kollajen VI-İlişkili CMD (Ullrich CMD & Bethlem Miyopatisi)',
        criteria:
          'Proksimal eklem kontraktürleri + distal hiperlaksite, yürürken bile erken gece diyafram yetmezliği (ev NIV), erken skolyoz, keloid / zayıf yara iyileşmesi; kalp genellikle normal',
        anestheticImplication:
          'Süksinilkolin ✕! Zor hava yolu (boyun/TME kontraktürü), oturur+supin FVC taraması, doğrudan NIV’e ekstübasyon + CoughAssist, keloid/cilt koruması; volatil MH/AIR riski düşük ama bilinmeyen/şüpheli vakada TIVA güvenli!',
      },
      {
        stage: '2. LAMA2 (Merozin-Eksik CMD · MDC1A)',
        criteria:
          'Ağır bebeklik hipotonisi, erken kontraktür/skolyoz, beyaz cevher değişiklikleri, %20–30 epilepsi, ağır disfaji/reflü (PEG / Nissen ihtiyacı), hafif–orta KMP olasılığı',
        anestheticImplication:
          'Yüksek aspirasyon, zor IV, epilepsi (antikonvülzan devam + CYP etkileşimi!), skolyoz/solunum yetmezliği (NIV + ÇYBÜ) ve pre-op EKO gereksinimi! Süksinilkolin ✕, düşük doz Roküronyum + TOF + Sugammadeks.',
      },
      {
        stage: '3. SELENON (SEPN1 — Rijit Omurga Sendromu) & LMNA-CMD',
        criteria:
          'SEPN1: Aşırı rijit servikal/torakal omurga + yürüyen çocukta ağır gece diyafram yetmezliği · LMNA: Erken boyun düşmesi ("dropped head"), rijit omurga, dilate KMP, AV blok ve malign VT/VF',
        anestheticImplication:
          'AŞIRI ZOR HAVA YOLU + SOLUNUM / KARDİYAK KRİZ! İlk hamlede video laringoskopi + pediatrik FOB! LMNA’da güncel EKO + Holter + yapışık pacing/defibrilatör pedleri ve volatilsiz kardiyostabil saf TIVA!',
      },
      {
        stage: '4. Alfa-Distroglikanopatiler (Fukuyama · Walker-Warburg · MEB · FKRP) veya Alt Tipi Bilinmeyen CMD',
        criteria:
          'Ağır SSS malformasyonu (hidrosefali/VP şant, epilepsi, ağır aspirasyon), %30–50 dilate KMP, rabdomiyoliz/AIR riski VEYA genetik alt tipi henüz bilinmeyen CMD (olası RYR1 overlap!)',
        anestheticImplication:
          'EN YÜKSEK GÜVENLİK ŞEMSİYESİ! Süksinilkolin ✕ + TÜM VOLATİLLER ✕ → vaporizatörsüz aktif karbon filtreli cihaz + saf TIVA (EMLA + USG ile gazsız IV!), EKO + EKG + KİBAS/VP şant kontrolü + ÇYBÜ/YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Süksinilkolin Tüm CMD’lerde Kesinlikle Yasak — Alt Tip Bilinmiyorsa Volatilsiz Saf TIVA Uygula!',
      content:
        'Süksinilkolin tüm CMD alt tiplerinde ölümcül hiperkalemik arrest ve rabdomiyoliz riski nedeniyle mutlak kontrendikedir. Alfa-Distroglikanopati, LMNA, olası RYR1-ilişkili konjenital miyopati/CMD veya genetik alt tipi doğrulanmamış her CMD hastasında anestezi cihazı volatilsiz hazırlanır (vaporizatörler çıkarılmış, temiz devre + aktif karbon filtresi) ve saf TIVA (veya uygun vakada rejyonal anestezi) uygulanır!',
    },
    {
      number: 2,
      title: 'Rijit Servikal Omurga (SEPN1 / LMNA) ve Mikrognati = İlk Hamlede Zor Hava Yolu Hazırlığı!',
      content:
        'Rijit boyun ekstansiyon kaybı, TME kontraktürü, yüksek damak ve mikrognati nedeniyle direkt laringoskopi sıklıkla başarısız olur. İlk hamlede video laringoskopi, yaşa uygun ince kaflı ETT’ler, supraglottik hava yolu ve pediatrik/uygun fiberoptik bronkoskop (FOB) odada hazır olmalıdır — sert boyun manipülasyonuyla servikal yaralanma yaratma!',
    },
    {
      number: 3,
      title: 'Yürüyen Çocukta Bile Gece Diyafram Yetmezliğini Tara — Doğrudan NIV’e Ekstübasyon + CoughAssist!',
      content:
        'SEPN1 ve Ullrich CMD hastaları yürüyebilirken dahi ağır diyafram güçsüzlüğü ve gece hiperkapnisi yaşar. Preoperatif oturur + supin FVC (> %20 düşüş = diyafram yetmezliği!) ve uyku/CO₂ taraması yap; FVC < %50 veya ev NIV kullanan hastayı doğrudan NIV’e ekstübe et, CoughAssist (MI-E) ile sekresyon temizle ve NIV olmadan kör yüksek O₂ (CO₂ narkozu!) verme!',
    },
    {
      number: 4,
      title: 'Düşük Kas Kütlesi Kırılganlığı: Uzun Açlık Hipoglisemisi, Hızlı Hipotermi ve Gazsız Zor IV!',
      content:
        'İleri kas kaybı nedeniyle glikojen deposu çok küçüktür → berrak karbonhidratlı sıvıları kılavuz sınırına (1–2 saat) dek ver veya erken dekstrozlu IV idame başlatıp seri kan şekeri izle! Kor vücut ısısı dakikalar içinde düşer → aktif ısıtma (> 36,5 °C) şarttır. Volatilsiz indüksiyon öncesi damar yolu için 45–60 dk önceden topikal EMLA krem + USG eşliğinde atravmatik IV planla!',
    },
    {
      number: 5,
      title: 'Alt Tipe Özgü Kalp (EKO/EKG) ve SSS (Epilepsi / VP Şant / Aspirasyon) Taramasını Eksiksiz Yap',
      content:
        'LMNA ve Alfa-Distroglikanopatilerde pre-op güncel EKO + 12 derivasyonlu EKG (LMNA’da PR > 200 / QRS > 120 için yapışık pacing pedleri!) zorunludur. LAMA2 ve Distroglikanopatilerde antiepileptikleri ameliyat sabahı kesme (IV eşdeğeri!), VP şant fonksiyonu/KİBAS bulgularını kontrol et ve ağır reflü/disfaji nedeniyle Süksinilkolinsiz aspirasyon önlemi uygula!',
    },
    {
      number: 6,
      title: 'Non-Depolarizan NMB’yi Mümkünse Kullanma — Skolyoz (VEPTR / Growing Rod) İçin Saf TIVA + TXA!',
      content:
        'CMD’nin en sık büyük cerrahileri olan erken skolyoz / büyüyen çubuk (growing rod / VEPTR) ve posterior spinal füzyonlarda saf TIVA zaten SSEP/MEP nöromonitörizasyon için altın standarttır; NMB gerekirse düşük doz Roküronyum + kantitatif TOF + Sugammadeks (TOFR ≥ 0,95) kullan, aşırı kanamaya karşı TXA ve kan ürünleri hazırla!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Anestezi Cihazı ve AIR / RYR1-MH Güvenliği',
      direction: 'stable',
      target: 'Süksinilkolin ✕ · Bilinmeyen / Yüksek Riskli Alt Tipte Volatil ✕ (0 ppm / aktif karbon filtresi)',
      rationale:
        'Alfa-Distroglikanopati/LMNA’da AIR, olası RYR1 overlap’inde ise gerçek Malign Hipertermi tetiklenmesini sıfırlar.',
    },
    {
      parameter: 'Metabolik ve Termoregülasyon Koruması (Düşük Kas Kütlesi)',
      direction: 'stable',
      target: 'Kan şekeri 90–160 mg/dL (açlık hipoglisemisi ✕!) · Kor ısı > 36,5 °C · K⁺ < 5,0 · Laktat < 2',
      rationale:
        'Çok düşük glikojen ve kas kütlesi uzun açlıkta hızla hipoglisemi/ketozise, soğukta ise derin hipotermiye yol açar.',
    },
    {
      parameter: 'Solunum ve Ekstübasyon (Özellikle SEPN1 / Ullrich / Skolyoz)',
      direction: 'up',
      target: 'TOFR ≥ 0,95 (Sugammadeks) · Yarı oturur · FVC < %50 ise doğrudan NIV + CoughAssist (kör O₂ ✕!)',
      rationale:
        'Erken diyafram güçsüzlüğü ve rijit toraksta en hafif rezidüel blok veya opioid sedasyonu hiperkapnik solunum arresti yapar.',
    },
    {
      parameter: 'Kardiyak İletim ve KMP (LMNA / Alfa-Distroglikanopati)',
      direction: 'avoid_swing',
      target: 'OAB yaşa uygun normal · LMNA’da yapışık pacing/defibrilatör pedleri · Övolemi',
      rationale:
        'LMNA’da ani tam AV blok/VT-VF, Alfa-Distroglikanopatide sessiz dilate KMP ani kollapsa yol açabilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin — Tüm CMD Alt Tiplerinde Mutlak Kontrendikasyon',
        detail:
          'Sarkolemma kırılganlığı ve ekstrajonksiyonel AChR artışı nedeniyle ani masif hiperkalemi (K⁺ > 8 mEq/L), rabdomiyoliz ve refrakter kardiyak arrest oluşturur.',
        alternative: 'NMB’siz saf TIVA veya RSI gerekirse düşük–orta doz Roküronyum (+ Sugammadeks).',
      },
      {
        agent: 'Volatil İnhalasyon Ajanları (Sevofluran, Desfluran, İzofluran, Halotan) — Alfa-Distroglikanopati, LMNA, RYR1 Şüphesi veya Bilinmeyen Alt Tipte',
        detail:
          'AIR (hiperkalemik rabdomiyoliz) veya olası RYR1 konjenital miyopati/CMD örtüşmesinde gerçek Malign Hipertermi tetikleyebilir!',
        alternative: 'Vaporizatörsüz, aktif karbon filtreli cihazda saf TIVA (Propofol tasarruflu + Remifentanil ± Ketamin / Deksmedetomidin) veya rejyonal anestezi.',
      },
      {
        agent: 'Kör Yüksek Akımlı Oksijen Monoterapisi (Kronik Hiperkapnik / Ev NIV Kullanan CMD’de)',
        detail:
          'Solunum dürtüsünü baskılayıp hiperkapniyi maskeleyerek CO₂ narkozu ve solunum arrestine yol açar.',
        alternative: 'NIV (BiPAP) + Mekanik İnsüflasyon–Eksüflasyon (CoughAssist) eşliğinde oksijenasyon.',
      },
      {
        agent: 'İnterskalen / Supraklaviküler Bloklar (Diyafram Güçsüzlüğü Olan SEPN1 / Ullrich / İleri CMD’de)',
        detail:
          'Tek taraflı frenik sinir felci zaten zayıflamış diyaframda akut solunum yetmezliği oluşturur.',
        alternative: 'Frenik sinirden uzak distal periferik bloklar veya kontrollü genel anestezi.',
      },
    ],
    caution: [
      {
        agent: 'Uzun Süreli Yüksek Doz Propofol İnfüzyonu (> 4 mg/kg/sa veya > 4 saat — Özellikle Küçük Çocukta)',
        detail:
          'PRIS (laktik asidoz, rabdomiyoliz, kardiyak yetmezlik) riski çocuklarda daha belirgindir → Remifentanil + Deksmedetomidin/Ketamin ekleyerek Propofol dozunu düşür ve seri AKG/laktat/pH/K⁺ izle!',
      },
      {
        agent: 'Non-Depolarizan NMB’ler (Roküronyum, Veküronyum, Sisatrakuryum)',
        detail:
          'Aşırı/uzamış duyarlılık! Mümkünse hiç verme; zorunluysa düşük doz (%25–50) Roküronyum + kantitatif TOF + Sugammadeks (TOFR ≥ 0,95); LMNA’da Neostigmin AV blok riski taşır!',
      },
      {
        agent: 'Benzodiazepin Premedikasyonu ve Uzun Etkili Opioidler',
        detail:
          'Erken diyafram yetmezliği ve ağır disfaji zemininde hızlı hipoventilasyon ve aspirasyon oluşturur → minimal/sıfır sedasyon + Remifentanil + multimodal non-opioid/rejyonal analjezi!',
      },
    ],
    preferred: [
      {
        agent: 'Volatilsiz Cihazda Saf TIVA (Tasarruflu Propofol + Remifentanil ± Deksmedetomidin / Ketamin)',
        detail:
          'Hem AIR hem RYR1 MH’ye karşı %100 güvenli, SSEP/MEP skolyoz nöromonitörizasyonuyla tam uyumlu ve hızlı derlenmeli rejim.',
      },
      {
        agent: 'Frenik Sinirden Uzak Periferik Sinir Blokları / Kaudal-Lokal İnfiltrasyon (Aşil / Kontraktür Gevşetme ve PEG’de)',
        detail:
          'Opioid ve NMB ihtiyacını dramatik azaltır (kontraktür/skolyozda USG rehberliği!).',
      },
      {
        agent: 'Sugammadeks (Roküronyum Kullanıldıysa)',
        detail:
          'Uzamış blok ve LMNA’daki Neostigmin bradikardi riskini ortadan kaldırır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Antiepileptik İlaçlar (LAMA2 / Alfa-Distroglikanopatilerde — Levetirasetam, Valproat, Karbamazepin vb.)',
        action: 'continue',
        actionLabel: 'KESME — AMELİYAT SABAHI DEVAM ET (ORAL ALAMAZSA IV EŞDEĞERİ)',
        timing: 'Kesintisiz sürdürülür; enzim indükleyici antikonvülzanlarda NMB/opioid doz yanıtı izlenir.',
        rationale: 'Perioperatif nöbetler ağır hipoksi ve aspirasyon tetikler.',
      },
      {
        drugClass: 'Kardiyak İlaçlar (Beta-Bloker / ACEi — LMNA & Alfa-Distroglikanopatide)',
        action: 'individualize',
        actionLabel: 'BETA-BLOKER DEVAM · ACEi’Yİ KARDİYOLOJİYLE BİREYSELLEŞTİR',
        timing: 'Sabah Beta-bloker sürdürülür; ICD/pacemaker varsa CIED planı yapılır.',
        rationale: 'Malign aritmi ve kalp yetmezliği dekompansasyonunu önler.',
      },
      {
        drugClass: 'Ev Tipi NIV (BiPAP) ve CoughAssist (MI-E — SEPN1 · Ullrich · LAMA2)',
        action: 'continue',
        actionLabel: 'MUTLAKA HASTANEYE GETİR — DOĞRUDAN NIV’E EKSTÜBASYON',
        timing: 'Ekstübasyon anından itibaren kendi maskesiyle destek sağlanır.',
        rationale: 'Yüksek postoperatif solunum yetmezliği ve reentübasyon riskini önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Güncel SFT (Oturur + Supin FVC — Uyumlu Yaşta), Kardiyak Tarama (EKO + EKG — Özellikle LMNA / Distroglikanopati / Bilinmeyen Alt Tip) Eksikliği',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — KARDİYOPULMONER TARAMAYI TAMAMLA',
      detail:
        'Yürüyen çocukta bile gizli gece diyafram yetmezliği (SEPN1/Ullrich) ve sessiz KMP/AV blok (LMNA/Distroglikanopati) dışlanmadan elektif indüksiyon yapılmaz.',
    },
    {
      condition: 'Akut Solunum Yolu Enfeksiyonu veya Ev NIV / FVC < %50 Olup ÇYBÜ / YBÜ Yatağının Bulunmaması',
      decision: 'defer',
      decisionLabel: 'ENFEKSİYON DÜZELİP ÇYBÜ / YBÜ KESİNLEŞENE DEK ERTELE',
      detail:
        'Çok dar solunum rezervinde hafif bir viral enfeksiyon dahi ağır pnömoni ve uzamış ventilasyona yol açar.',
    },
    {
      condition: 'Zor Hava Yolu (Video Laringoskopi + Pediatrik FOB) ve Volatilsiz Cihaz Hazırlığı Tam Stabil CMD',
      decision: 'proceed',
      decisionLabel: 'SAF TIVA, HİPOGLİSEMİ/ISITMA VE NIV PLANIYLA DEVAM',
      detail:
        'Süksinilkolin yasağı, EMLA/USG IV, aktif ısıtma, dekstrozlu idame ve ÇYBÜ/NIV planıyla güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Kesin genetik CMD alt tipini (Ullrich/Kollajen VI, LAMA2, SEPN1, LMNA, Alfa-Distroglikanopati?) ve genetik raporu gör; alt tip bilinmiyorsa en yüksek riskli (AIR + RYR1 MH) protokolü seç!',
        'Hava yolunu ayrıntılı muayene et: Boyun ekstansiyon/fleksiyon kısıtlılığı (SEPN1/LMNA rijit omurga!), ağız açma mesafesi (TME kontraktürü), mikrognati, yüksek damak ve eski zor entübasyon kayıtları.',
        'Solunum ve beslenme taraması: Yürüyen çocukta bile sabah baş ağrısı/gündüz uykululuğu/horlama (SEPN1/Ullrich gece hipoventilasyonu!), ev NIV ve CoughAssist kullanımı, disfaji, gastroözofageal reflü, PEG varlığı ve tekrarlayan aspirasyon pnömonisi.',
        'SSS ve kalp taraması: Epilepsi/antikonvülzanlar, hidrosefali/VP şant (LAMA2/Walker-Warburg/MEB!), çarpıntı/senkop (LMNA) ve damar yolu için ekstremite kontraktür haritası.',
      ],
      diagnosticsAndLabs: [
        'Solunum (Uyumlu Yaşta): Oturur VE Supin FVC (> %20 supin düşüş = diyafram yetmezliği!), PCF, oda havası SpO₂ ve FVC < %50 / gece semptomunda uyku CO₂ / bazal AKG.',
        'Kardiyak (LMNA, Alfa-Distroglikanopati, LAMA2 ve Bilinmeyen Alt Tipte Zorunlu!): 12 Derivasyonlu EKG (PR > 200 ms, QRS > 120 ms, aritmi!) ve güncel Transtorasik EKO.',
        'Laboratuvar: Bazal serum K⁺, kan glukozu, bazal CK (referans!), kreatinin (düşük kas kütlesi nedeniyle yalancı çok düşük çıkar → şüphede Cystatin C!), hemogram, koagülasyon ve büyük skolyoz cerrahisinde cross-match kan.',
      ],
      optimizationAndConsults: [
        'Multidisipliner Konsey: Pediatrik nöroloji, göğüs hastalıkları (pre-op NIV + MI-E alışkanlığı!), kardiyoloji (LMNA/Distroglikanopati) ve ÇYBÜ / YBÜ yatağı.',
        'Anestezi Cihazı ve Damar Yolu Hazırlığı: Yüksek riskli/bilinmeyen alt tipte vaporizatörleri çıkar, yeni devre + aktif karbon filtresi tak; gazsız indüksiyon için vaka öncesi 45–60 dk topikal EMLA krem uygula ve USG ile IV açmayı planla!',
        'Açlık Hipoglisemisi Önleme: Uzun açlığa kesinlikle izin verme — berrak karbonhidratlı sıvıları kılavuz sınırına (1–2 saat) dek sürdür veya serviste erken dekstrozlu IV idame başla!',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih (Genel Anestezi — Skolyoz/VEPTR/Growing Rod, PEG/Nissen, Aşil Gevşetme): Volatilsiz cihazda SAF TIVA (tasarruflu Propofol + Remifentanil ± Deksmedetomidin / Ketamin) — hem AIR/RYR1 güvenli hem SSEP/MEP nöromonitörizasyonla %100 uyumlu!',
        'Uygun Ekstremite Kontraktür Gevşetmelerinde: Frenik sinirden uzak periferik sinir bloğu veya kaudal/rejyonal blok + hafif TIVA sedasyonu (keloid eğilimi olan Ullrich’te atravmatik cilt bakımı!).',
      ],
      monitoringAndAccess: [
        'EMLA + USG ile atravmatik periferik IV (kontraktürler nedeniyle çok zor olabilir — deneyimli elde!); büyük cerrahi (skolyoz/growing rod), LMNA veya KMP’de invaziv arter + 2 geniş IV.',
        'LMNA’da (veya PR > 200 / QRS > 120’de) indüksiyon öncesi yapışık transkutanöz pacing / defibrilatör pedleri!',
        'Sürekli kor vücut ısısı + aktif ısıtma (ısıtıcı battaniye + sıvı ısıtıcı + sıcak oda), seri kan glukozu + AKG (K⁺, laktat, pH — PRIS & hipoglisemi izlemi!) ve NMB verildiyse kantitatif TOF.',
      ],
      airwayManagement: [
        'Rijit servikal omurga (SEPN1/LMNA), TME kontraktürü ve mikrognati için ilk hamlede video laringoskopi ve pediatrik/uygun FOB hazır! Aşırı boyun ekstansiyonu zorlanmaz!',
        'Ağır reflü/disfajide aspirasyon önlemi uygula — RSI gerekirse Süksinilkolin KESİNLİKLE ✕ → düşük–orta doz Roküronyum (+ Sugammadeks) veya derin Remifentanil + Propofol/Ketamin!',
      ],
      inductionAndMaintenance: [
        'Gazsız IV indüksiyon (EMLA + USG IV → Propofol / Etomidat / Ketamin + Remifentanil); dilate KMP varsa yavaş kardiyostabil titrasyon.',
        'Uzun skolyoz/growing rod vakalarında Propofol < 4 mg/kg/sa tut (Remifentanil + Deksmedetomidin/Ketamin desteğiyle PRIS önle!), TXA ile kanamayı azalt ve 1–2 saatte bir AKG (K⁺/laktat/glukoz) kontrol et.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Akciğer koruyucu ventilasyon (PCV/VCV, VT 5–6 mL/kg PBW, PEEP 4–5 cmH₂O, normokapni veya kronik bazal PaCO₂).',
        'Pozisyonlama: Erken eklem kontraktürleri, kırılgan osteopenik kemikler ve (Ullrich’te) keloid/hiperlaksite nedeniyle hiçbir eklem zorlanmaz; tüm basınç noktaları bol jel pedlerle desteklenir!',
        'Sıvı Yönetimi: Hipoglisemiyi önleyen dengeli + kontrollü dekstroz içeren idame (seri glukozla!) ve KMP’de aşırı sıvı yükünden kaçınma.',
      ],
      emergenceAndExtubation: [
        'Normotermik (> 36,5 °C), normoglisemik, tam uyanık, kantitatif TOFR ≥ 0,95 (Sugammadeks ile — LMNA’da Neostigmin ✕!) ve baş/gövde 30–45° yarı oturur konumda ekstübe et!',
        'FVC < %50, SEPN1/Ullrich gece hipoventilasyonu veya ev NIV kullanan çocukta doğrudan NIV’e ekstübasyon + MI-E (CoughAssist) uygula; büyük skolyoz cerrahisinde entübe ÇYBÜ transferi düşün!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta–ağır CMD, SEPN1/Ullrich solunum tutulumu, LAMA2/Distroglikanopati epilepsi-aspirasyon riski, LMNA kardiyak riski ve tüm skolyoz/PEG-Nissen vakaları en az 24–48 saat ÇYBÜ / YBÜ’de izlenir.',
        'NIV + düzenli MI-E (CoughAssist) ile sekresyon temizliği, sürekli SpO₂/transkutanöz CO₂, kan şekeri ve idrar rengi (gecikmiş rabdomiyoliz!) takibi yapılır.',
      ],
      analgesiaStrategy: [
        'Opioid koruyucu multimodal analjezi: Parasetamol + uygun rejyonal blok/yara infiltrasyonu + (böbrek/KMP uygunsa) NSAİİ + yalnızca çok dikkatli titre düşük doz opioid / Deksmedetomidin.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Antiepileptikler, kardiyak ilaçlar ve ev NIV desteği kesintisiz sürdürülür; geç post-op atelektazi, aspirasyon pnömonisi ve hipoglisemi/rabdomiyoliz açısından ilk 48 saat yakın izlem yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'cmd-subtype-map',
      title: 'CMD Alt Tip Haritası — Hangisinde Beyin, Hangisinde Kalp, Hangisinde Rijit Boyun?',
      badge: 'Alt Tip Rehberi',
      tone: 'indigo',
      items: [
        'Ullrich CMD / Bethlem (Kollajen VI): Proksimal kontraktür + distal hiperlaksite, yürürken erken gece diyafram yetmezliği (NIV), erken skolyoz, keloid eğilimi; kalp genellikle normal.',
        'LAMA2 (Merozin-Eksik MDC1A): Ağır hipotoni, beyaz cevher değişiklikleri, %20–30 epilepsi, ağır reflü/disfaji (PEG/Nissen), erken skolyoz.',
        'SELENON (SEPN1) & LMNA-CMD: Aşırı rijit servikal/torakal omurga (zor entübasyon!) + SEPN1’de yürürken ağır diyafram yetmezliği + LMNA’da ani kardiyak ölüm, tam AV blok ve dilate KMP!',
        'Alfa-Distroglikanopatiler (Fukuyama · Walker-Warburg · MEB): Lizensefali, hidrosefali/VP şant, epilepsi, oküler anomali, %30–50 dilate KMP ve AIR/rabdomiyoliz!',
      ],
    },
    {
      id: 'cmd-ryr1-trigger-free-iv',
      title: '“RYR1 Overlap & Bilinmeyen Alt Tip” Kuralı ve Çocukta Gazsız Atravmatik IV Stratejisi',
      badge: 'Güvenlik Şemsiyesi',
      tone: 'rose',
      items: [
        'Neden Volatilsiz Saf TIVA?: Genetik alt tipi kesinleşmemiş CMD hastalarında hem Alfa-Distroglikanopati/LMNA kaynaklı AIR hem de klinik olarak CMD’yi taklit eden RYR1 konjenital miyopati (gerçek Malign Hipertermi!) riski vardır → vaporizatörsüz + aktif karbon filtreli cihaz + saf TIVA her iki felaketi sıfırlar!',
        'Çocukta Gazsız IV Pratiği: Volatil maske indüksiyonu yapılamadığından 45–60 dk önceden her iki el/ayak sırtına topikal EMLA krem sürülür, ebeveyn/oyun desteği ve USG rehberliğiyle atravmatik uyanık IV açılır (solunum rezervi darsa ağır sedatif premedikasyondan kaçın!).',
      ],
    },
    {
      id: 'cmd-rigid-spine-scoliosis-peg',
      title: 'Rijit Omurga, Erken Diyafram Yetmezliği ve Skolyoz (VEPTR / Growing Rod) / PEG–Nissen',
      badge: 'Cerrahi & Solunum',
      tone: 'amber',
      items: [
        'Skolyoz / Büyüyen Çubuk (Growing Rod / VEPTR): Çocuk büyüdükçe 6–12 ayda bir seri uzatma anestezisi gerekir → saf TIVA SSEP/MEP nöromonitörizasyonla tam uyumludur; TXA + kan hazırlığı + kümülatif hava yolu değerlendirmesi şarttır.',
        'PEG / Nissen Funduplikasyon: Ağır disfaji ve aspirasyon pnömonisi nedeniyle sık yapılır; laparoskopi yapılacaksa düşük insüflasyon basıncı (≤ 8–10 mmHg — diyaframı kilitleme!) ve Süksinilkolinsiz aspirasyon koruması uygulanır.',
        'Doğrudan NIV’e Ekstübasyon: SEPN1/Ullrich veya FVC < %50 çocukta ekstübasyon anından itibaren NIV + CoughAssist (MI-E) başlatılır.',
      ],
    },
    {
      id: 'cmd-low-muscle-metabolic',
      title: 'Düşük Kas Kütlesi Tuzakları: Hipoglisemi, Hipotermi, Yalancı Kreatinin ve VP Şant',
      badge: 'Pediatrik Metabolizma',
      tone: 'sky',
      items: [
        'Açlık Hipoglisemisi & Hızlı Hipotermi: Düşük glikojen deposu nedeniyle uzun açlık hızla hipoglisemi ve ketozis oluşturur → kısa berrak sıvı açlığı / erken dekstrozlu IV idame + seri glukoz + sıcak oda ve aktif ısıtma (> 36,5 °C)!',
        'Yalancı Düşük Kreatinin: İleri kas azlığında serum kreatinin 0,1–0,2 mg/dL çıkıp böbrek yetmezliğini maskeleyebilir (şüphede Cystatin C!).',
        'SSS / VP Şant & Epilepsi: Walker-Warburg/MEB/LAMA2 hastalarında VP şant basısı/tıkanıklığı (KİBAS!) dışlanır ve antikonvülzanlar kesintisiz sürdürülür.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'CMD’de İntraoperatif Zor Hava Yolu (Rijit Boyun / Mikrognati) veya Akut AIR / RYR1-MH Krizi',
    subtitle: 'Ventile/Entübe Edememe — veya Ani Hiperkalemik Arrest / EtCO₂ Fırlaması ve Rijidite',
    triggers: [
      'SEPN1 / LMNA rijit servikal omurga, TME kontraktürü ve mikrognatide beklenmedik başarısız direkt laringoskopi',
      'Volatil / Süksinilkolin maruziyeti sonrası akut hiperkalemik AIR veya olası RYR1 overlap’inde gerçek Malign Hipertermi',
      'LMNA-CMD’de ani tam AV blok / malign VT-VF',
    ],
    recognition: [
      'Zor Hava Yolu: Sıfır boyun ekstansiyonu + dar ağız açıklığında gagalama/desatürasyon (pediatrik hastada saniyeler içinde hipoksik bradikardi!).',
      'AIR vs RYR1-MH: Ani geniş QRS/VF + K⁺ > 6,5–8,0 + koyu idrar (AIR); buna ek hızla fırlayan EtCO₂ (> 60–80 mmHg), kas rijiditesi ve yükselen ısı varsa gerçek RYR1 MH!',
    ],
    immediateSteps: [
      '1. ZOR HAVA YOLUNDA (CICO ÖNLEME): Kör tekrarlayıcı laringoskopiyi DERHAL bırak, FiO₂ %100 iki elli maske veya yaşa uygun supraglottik hava yolu (LMA) ile oksijenasyonu sağla, pediatrik FOB ile LMA içinden veya video laringoskopi ile entübe et; Roküronyum verildiyse Sugammadeks 16 mg/kg IV ile spontan solunuma dön!',
      '2. AKUT HİPERKALEMİK AIR / RYR1-MH ŞÜPHESİNDE: Tüm volatilleri DERHAL kapat, FiO₂ %100 temiz devre/AMBU’ya geç, KPR başlat ve acil hiperkalemi resüsitasyonu uygula — IV Kalsiyum Klorür %10 10–20 mg/kg (erişkin 1–2 g) + Regüler İnsülin (0,1 Ü/kg) + Dekstroz + Sodyum Bikarbonat 1–2 mEq/kg + nebülize Salbutamol!',
      '3. GERÇEK RYR1 MH BULGULARI VARSA (Hızlı EtCO₂ Fırlaması · Rijidite · Hipertermi): Hiperkalemi tedavisine EK OLARAK DERHAL IV Dantrolen 2,5 mg/kg bolus (yanıta göre tekrar, maks 10 mg/kg) ve aktif soğutma ekle!',
      '4. LMNA TAM AV BLOK / REFRAKTER ARRESTTE: Yapışık pedlerle derhal transkutanöz pacing / defibrilasyon ve refrakter arrestte erken ECPR (V-A ECMO) + ROSC sonrası ÇYBÜ / YBÜ transferi!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Hava Yolu Krizi (CICO) Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Genetik CMD alt tipi (Ullrich, LAMA2, SEPN1, LMNA, Alfa-Distroglikanopati?) belgelendi; bilinmiyorsa en yüksek risk (AIR + RYR1) protokolü seçildi.',
    'Süksinilkolin KESİNLİKLE yasaklandı; yüksek riskli/bilinmeyen alt tipte vaporizatörler çıkarılıp aktif karbon filtreli volatilsiz cihaz ve saf TIVA hazırlandı.',
    'Zor hava yolu arabası (video laringoskopi, pediatrik/uygun FOB, küçük kaflı ETT’ler, LMA) ilk hamlede odada hazır (SEPN1/LMNA rijit omurga!).',
    'Gazsız IV için 45–60 dk önceden EMLA krem + USG hazırlandı; uzun açlık hipoglisemisi önlendi (seri kan glukozu + dekstrozlu idame + aktif ısıtma > 36,5 °C).',
    'Pre-op oturur + supin FVC (SEPN1/Ullrich diyafram!), 12 derivasyonlu EKG + EKO (LMNA/Distroglikanopati!) ve LAMA2/Distroglikanopatide antiepileptik/VP şant kontrol edildi.',
    'NMB’siz teknik veya zorunluysa düşük doz Roküronyum + kantitatif TOF + Sugammadeks hazırlandı; uzun skolyoz TIVA’sında PRIS izlemi ve TXA planlandı.',
    'Hastanın ev NIV + CoughAssist (MI-E) cihazı ve post-op ÇYBÜ / YBÜ yatağı kesinleştirildi.',
  ],
  contextualLinks: [
    {
      label: 'Duchenne Musküler Distrofi — DMD (AIR & NIV Ekstübasyon Protokolü)',
      href: '#arac=comorbidities&sub=duchenne-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Limb-Girdle Musküler Distrofi — LGMD (FKRP & LMNA Ortak Riskler)',
      href: '#arac=comorbidities&sub=limb-girdle-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Kifoskolyoz (Erken Skolyoz & Büyüyen Çubuk / Spinal Füzyon)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Komorbidite',
    },
    {
      label: 'Jeune Sendromu (VEPTR & Pediatrik Restriktif Toraks)',
      href: '#arac=comorbidities&sub=jeune-syndrome',
      badge: 'Öksüz · Toraks',
    },
    {
      label: 'Malign Hipertermi Acil Protokolü (RYR1-CMD Overlap & Dantrolen)',
      href: '#arac=emergencies&sub=mh',
      badge: 'Acil Kriz',
    },
    {
      label: 'Hava Yolu Krizi (CICO — Rijit Omurga Zor Hava Yolu)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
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
      label: 'Sugammadeks (Tam NMB Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Kang PB, Morrison L, Iannaccone ST, et al. Evidence-based guideline summary: Evaluation, diagnosis, and management of congenital muscular dystrophy (AAN). Neurology. 2015;84(13):1369-1378.',
      type: 'guideline',
      note: 'Ullrich/Kollajen VI, LAMA2, SEPN1, LMNA ve Alfa-Distroglikanopatilerde solunum, kardiyak, SSS/epilepsi ve ortopedik yönetim temel kılavuzu.',
    },
    {
      citation:
        'Orphanet (ORPHA:97242) & OrphanAnesthesia — Anaesthesia recommendations for Congenital muscular dystrophies (Ullrich, LAMA2, SEPN1 & Alpha-Dystroglycanopathies).',
      type: 'orphan',
      note: 'Süksinilkolin mutlak yasağı, bilinmeyen/yüksek riskli alt tipte volatilsiz saf TIVA (AIR + RYR1 overlap), rijit omurga zor hava yolu ve hipoglisemi/hipotermi koruması.',
    },
    {
      citation:
        'Wang CH, Bonnemann CG, Rutkowski A, et al. Consensus statement on standard of care for congenital muscular dystrophies. J Child Neurol. 2010;25(12):1559-1581.',
      type: 'guideline',
      note: 'SEPN1 ve Ullrich’te yürürken gece diyafram yetmezliği (oturur/supin FVC), doğrudan NIV’e ekstübasyon, CoughAssist ve beslenme/skolyoz bakımı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Coté CJ, Lerman J, Anderson BJ. A Practice of Anesthesia for Infants and Children (6th Ed.) — Congenital Muscular Dystrophies & Myopathies.',
      type: 'textbook',
      note: 'Pediatrik düşük kas kütlesi farmakolojisi, gazsız IV indüksiyon, PRIS izlemi ve VEPTR/growing rod anestezisi.',
    },
  ],
};
