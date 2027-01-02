import { ComorbidityDefinition } from '../../types/comorbidities';

export const hypothyroidism: ComorbidityDefinition = {
  id: 'hypothyroidism',
  name: 'Hipotiroidizm & Miksödem Koması (Steroid Önceliği · Anestezik Aşırı Duyarlılık · Makroglossi/Zor Hava Yolu · Hipoventilasyon & aVWS)',
  englishName: 'Hypothyroidism & Myxedema Coma',
  shortCode: 'Hipotiroidizm · Miksödem',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['kardiyovaskuler', 'solunum'],
  aliases: [
    'Hypothyroidism',
    'Hipotiroidizm',
    'Hipotiroidi',
    'Myxedema Coma',
    'Miksödem Koması',
    'Miksödem',
    'Hashimoto Tiroiditi',
    'Levotiroksin',
    'Subklinik Hipotiroidi',
    'TSH Yüksekliği',
    'Santral Hipotiroidi',
    'Amiodaron Hipotiroidisi',
    'Edinsel von Willebrand',
  ],
  tags: [
    {
      label: 'Ağır Hipotiroidi / Miksödem: Elektif ERTELE! Acilde ÖNCE IV Hidrokortizon 100 mg → SONRA IV Levotiroksin!',
      tone: 'rose',
    },
    {
      label: 'Küntleşmiş Solunum Dürtüsü & Anestezik Aşırı Duyarlılık: Opioid / BZD = Uzamış Apne! (Etomidat / Ketamin · Kısa Etkili!)',
      tone: 'amber',
    },
    {
      label: 'Zor Hava Yolu (Makroglossi · Laringeal Ödem · Guatr) · Gecikmiş Mide Boşalması · Edinsel von Willebrand Kanaması!',
      tone: 'indigo',
    },
    {
      label: 'Subklinik & Hafif-Orta Hipotiroidide Elektif Cerrahi ERTELENMEZ! · Hipotermi · Bradikardi · Perikardiyal Efüzyon · ↓Na⁺',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'ATA Hypothyroidism Guidelines · ESAIC · Stoelting’s 8e · Miller’s Anesthesia',
  summary:
    'Tiroid hormonlarının eksikliğiyle bazal metabolizma hızının yavaşladığı hipotiroidizm; subklinik veya hafif-orta formlarda elektif cerrahi için ek erteleme gerektirmese de, ağır semptomatik hipotiroidi ve miksödem komasında derin bradikardi, düşük kalp debisi, perikardiyal efüzyon, makroglossi/laringeal ödem kaynaklı zor hava yolu, küntleşmiş hipoksik/hiperkapnik solunum dürtüsü, hipotermi, hiponatremi, hipoglisemi ve edinsel von Willebrand kanamasına yol açar. Anestezi güvenliği; ağır/miksödem tablosunda elektif cerrahiyi ertelemeye, acilde IV Levotiroksin öncesinde mutlaka IV Hidrokortizon (adrenal kriz koruması!) vermeye, opioid/sedatif dozlarını radikal azaltmaya ve kontrollü aktif ısıtmaya dayanır.',
  redFlagBanner: {
    title: 'Hipotiroidizm ve Miksödem Komasında 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Şiddet triyajı — Subklinik/hafif erteleme YOK, ağır/miksödem KESİN ERTELE: Subklinik (yüksek TSH, normal sT4) veya hafif-orta asemptomatik hipotiroidide elektif cerrahiyi ertelemeye gerek yoktur (Levotiroksin yarı ömrü ~7 gündür, ameliyat sabahı sürdürülür!). Buna karşın ağır semptomatik hipotiroidi (belirgin klinik, çok düşük sT4) veya miksödem komasında (bilinç değişikliği, hipotermi < 35 °C, bradikardi, hiperkapni, Na⁺ < 125) elektif cerrahi kesinlikle ertelenir! 2) Acil tiroid replasmanında “ÖNCE STEROİD, SONRA T4” altın kuralı: Santral (hipofizer) veya otoimmün (Hashimoto/APS-2) hipotiroidide gizli adrenal yetmezlik sık eşlik eder ve tiroid hormonu kortizol klirensini aniden hızlandırır — IV Levotiroksin (200–400 µg) vermeden ÖNCE mutlaka IV Hidrokortizon 100 mg (ardından 50 mg/6–8 sa) uygula; aksi halde ölümcül adrenal kriz tetiklenir! 3) Anestezik/opioid aşırı duyarlılığı ve solunum depresyonu: Hipoksik ve hiperkapnik solunum dürtüleri ağır biçimde küntleşmiş, ilaç klirensi yavaşlamış ve diyafram gücü azalmıştır — standart bir benzodiazepin veya uzun etkili opioid dozu saatlerce süren postoperatif apne ve CO₂ narkozu yapar! Ağır vakada indüksiyonda Propofol bolusu yerine Etomidat veya Ketamin, idamede kısa etkili Remifentanil/Sevofluran ve mümkünse rejyonal anestezi seç! 4) Zor hava yolu, gastroparezi ve kardiyak kırılganlık: Makroglossi, faringeal/vokal kord miksödemi ve büyük guatr zor ventilasyon/entübasyon (VL/FOB + küçük ETT hazır!), yavaş mide boşalması ise aspirasyon riski yaratır; azalmış kalp debisi, yüksek SVR, künt baroreseptör refleksi, uzun QTc ve perikardiyal efüzyon nedeniyle indüksiyonda ağır hipotansiyon/bradikardi gelişir (KAH varsa T4 replasmanını düşük dozla yavaş başlat!). 5) Hipotermi, hiponatremi, hipoglisemi ve edinsel von Willebrand kanaması: Hipotermi anestezik MAC’ini dramatik düşürür ve uyanmayı geciktirir (ancak miksödem şokunda aşırı hızlı dış ısıtma periferik vazodilatasyonla hipotansiyonu derinleştirir → ılımlı kontrollü ısıtma!); ayrıca ağır hipotiroidide edinsel von Willebrand hastalığı (↓vWF/FVIII → mukokütanöz/cerrahi kanama!) ve hiponatremi/hipoglisemi mutlaka taranmalıdır.',
  },
  cockpitHighlights: [
    {
      label: 'Erteleme & Önce Steroid!',
      value: 'Hafif İlerle · Ağır ERTELE',
      detail: 'Subklinik/hafif → erteleme! Ağır/miksödem acilde: ÖNCE IV Hidrokortizon 100 mg → SONRA IV Levotiroksin!',
      tone: 'rose',
    },
    {
      label: 'Solunum & İlaç Duyarlılığı',
      value: 'BZD / Uzun Opioid ✕ · Etomidat',
      detail: 'Hipoksik/hiperkapnik dürtü künt! İlaç klirensi çok yavaş → rejyonal veya Etomidat/Ketamin + Remifentanil!',
      tone: 'amber',
    },
    {
      label: 'Hava Yolu & Kardiyak',
      value: 'Makroglossi · Perikard · QTc',
      detail: 'Büyük dil/laringeal ödem/guatr (VL + küçük ETT!) · Düşük CO, bradikardi, perikardiyal efüzyon, uzun QTc!',
      tone: 'indigo',
    },
    {
      label: 'Metabolik & Hemostaz',
      value: 'Hipotermi · ↓Na⁺ · ↓KŞ · aVWS',
      detail: 'Ilımlı aktif ısıtma (miksödemde hızlı ısıtma şok yapar!) · Edinsel von Willebrand (vWF/FVIII ↓ → kanama)!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Etiyoloji (Primer vs Santral & İlaç İlişkili): Erişkin hipotiroidisinin > %95’i primerdir (Hashimoto otoimmün tiroiditi, tiroidektomi/radyoaktif iyot sonrası, iyot eksikliği veya ilaçlar: Amiodaron, Lityum, Tirozin Kinaz İnhibitörleri ve İmmün Kontrol Noktası İnhibitörleri [ICI!]). < %5 olgu santraldir (hipofiz adenomu/cerrahisi, Sheehan, ICI hipofiziti) — santral hipotiroidide TSH normal/düşük kalır (tanı yalnız düşük sT4 ile konur!) ve neredeyse daima eşlik eden adrenal yetmezlik (ACTH ↓) bulunur.',
    'Kardiyovasküler & Solunum Fizyolojisi: Tiroid hormonu eksikliği miyokard β-adrenerjik reseptör yoğunluğunu ve Ca²⁺-ATPaz aktivitesini azaltarak sinüs bradikardisi, %30–50 azalmış kalp debisi, diyastolik disfonksiyon, artmış SVR, daralmış intravasküler hacim, küntleşmiş baroreseptör refleksi, uzamış QTc (TdP riski!) ve seröz boşluklarda (özellikle perikardiyal!) efüzyon oluşturur. Solunumda hem santral kemoreseptör (hipoksi/hiperkapni) yanıtı hem de diyafram gücü belirgin azalır; makroglossi ve üst hava yolu mukopolisakkarit ödemi ağır OUA/OSAS ve zor entübasyon yaratır.',
    'Farmakokinetik vs Farmakodinamik (Klasik Sınav İncisi!): Volatil anesteziklerin intrensek MAC değeri ötermik hipotiroidide sanıldığı kadar düşmez (hafif azalır); ancak eşlik eden hipotermi MAC’i her 1 °C’de %5–7 düşürür! Asıl büyük tehlike hepatik/renal ilaç klirensinin ve dağılım hacminin daralmasıdır — bu nedenle IV anestezikler, benzodiazepinler, uzun etkili opioidler ve kas gevşeticiler çok daha uzun ve derin etki gösterir.',
    'Metabolik & Hematolojik Etkiler: Böbrek serbest su atılımı (GFR ↓ + uygunsuz ADH) bozulduğundan övolemik hiponatremi sıktır; karaciğer glukoneogenezi yavaşladığı için (özellikle eşlik eden adrenal yetmezlikte) hipoglisemi gelişir. Ayrıca ağır hipotiroidide endotelden von Willebrand faktörü (vWF) sentezi/salınımı azalarak Tip 1 benzeri Edinsel von Willebrand Sendromu (aVWS) ve mukokütanöz/cerrahi kanama eğilimi (PT/aPTT normal veya hafif uzamış!) gelişir.',
  ],
  severityClassification: {
    title: 'Hipotiroidizm Klinik Şiddet Evreleri ve Perioperatif Karar Matrisi',
    rows: [
      {
        stage: 'Evre 1 — Subklinik veya İyi Kontrollü Ötiroid Hasta (TSH 4,5–10 · Normal sT4)',
        criteria:
          'Asemptomatik veya Levotiroksin ile klinik olarak ötiroid; organ fonksiyonları normal.',
        anestheticImplication:
          'ELEKTİF CERRAHİ ERTELENMEZ! Sabah Levotiroksinini sürdür, standart anestezi ve normotermi uygula.',
      },
      {
        stage: 'Evre 2 — Hafif-Orta Aşikar Hipotiroidi (TSH > 10 · Hafif Düşük sT4 · Bilinç Açık)',
        criteria:
          'Yorgunluk, soğuk intoleransı, hafif bradikardi/kilo artışı; ciddi kardiyopulmoner/nörolojik dekompansasyon yok.',
        anestheticImplication:
          'ACİL VE ÇOĞU ELEKTİF CERRAHİDE İLERLENEBİLİR (MAJÖR ELEKTİFTE OPTİMİZASYON DÜŞÜN). Kısa etkili ajanlar, düşük opioid/BZD, aktif ısıtma, hava yolu/EKG/Na⁺ kontrolü.',
      },
      {
        stage: 'Evre 3 — Ağır Semptomatik Hipotiroidi (Çok Düşük sT4 · Bradikardi · Efüzyon · Hipoventilasyon)',
        criteria:
          'Belirgin miksödem, makroglossi, perikardiyal/plevral efüzyon, ağır bradikardi, Na⁺ < 130, anemi veya kanama eğilimi.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ KESİN ERTELE (Ötiroidi 4–8 hf; KAH varsa yavaş T4 titrasyonu!). Acil cerrahide ÖNCE IV Hidrokortizon + IV T4, Etomidat/Ketamin, arteriyel hat, YBÜ!',
      },
      {
        stage: 'Evre 4 — Miksödem Koması (Endokrin Acil · Mortalite %25–50)',
        criteria:
          'Bilinç bulanıklığı/koma, hipotermi (< 35 °C), hipoventilasyon/hiperkapni, ağır bradikardi/hipotansiyon, hiponatremi (< 125) ve hipoglisemi.',
        anestheticImplication:
          'YBÜ ACİL RESÜSİTASYON — CERRAHİ YALNIZCA HAYAT KURTARICIYSA! Derhal hava yolu/MV + IV Hidrokortizon 100 mg → IV Levotiroksin 200–400 µg + ılımlı ısıtma + tetikleyici (sepsis!) tedavisi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Ağır Hipotiroidi ve Miksödemde Acil T4 Replasmanından ÖNCE Mutlaka IV Hidrokortizon Ver',
      content:
        'Ağır hipotiroidili veya miksödem komasındaki bir hasta acil ameliyata alınıyorsa, bazal kortizol kanı alındıktan hemen sonra (sonucu beklemeden!) IV Hidrokortizon 100 mg (ardından 50–100 mg 6–8 saatte bir) uygulanır ve hemen ardından IV Levotiroksin (200–400 µg yükleme → 50–100 µg/gün; ileri yaş/KAH hastasında daha düşük doz 100–200 µg!) başlanır. Steroid vermeden T4 başlamak gizli adrenal yetmezliği ölümcül adrenal krize dönüştürür!',
    },
    {
      number: 2,
      title: 'Rejyonal Anesteziyi Öne Çıkar; Genel Anestezide Etomidat/Ketamin + Kısa Etkili Ajanlarla Dozları Radikal Azalt',
      content:
        'Uygun ekstremite/alt batın cerrahilerinde (koagülasyon ve kanama öyküsü uygunsa!) rejyonal anestezi entübasyon ve postoperatif solunum depresyonu riskini en aza indirir. Genel anestezi gerektiğinde ağır hipotiroidide Propofol bolusu şiddetli hipotansiyon yaptığından Etomidat (0,2–0,3 mg/kg) veya Ketamin (1–1,5 mg/kg — sempatomimetik destek!) tercih edilir; benzodiazepin premedikasyonundan ve uzun etkili opioidlerden (Morfin/Meperidin) kaçınılır, Remifentanil + Sevofluran/Desfluran (BIS/EEG kılavuzlu!) seçilir.',
    },
    {
      number: 3,
      title: 'Makroglossi / Laringeal Ödem (Zor Hava Yolu), Aspirasyon ve Uzamış Solunum Depresyonuna Hazır Ol',
      content:
        'Büyük dil, miksödematöz faringolaringeal şişlik ve eşlik eden guatr (trakeal bası/deviasyon!) nedeniyle videolaringoskop, fiberoptik bronkoskop ve bir-iki numara küçük ETT hazır bulundurulur. Gecikmiş mide boşalması nedeniyle ağır vakada modifiye RSI düşünülür. Ekstübasyon yalnızca tam uyanıklık, normotermi (≥ 36 °C), kantitatif TOF ≥ 0,95 ve yeterli spontan dakika ventilasyonu/PaCO₂ doğrulandığında yapılır; ağır hipotiroidi hastaları postoperatif mekanik ventilasyon/YBÜ izlemi gerektirebilir.',
    },
    {
      number: 4,
      title: 'Hipotermi, Hiponatremi, Hipoglisemi, QTc ve Edinsel von Willebrand Kanamasını Aktif Yönet',
      content:
        'Hafif-orta vakada erken aktif ısıtma (ısıtılmış sıvı + zorunlu sıcak hava battaniyesi) uygulanır; ancak miksödem komasında çok agresif dış ısıtma ani vazodilatasyonla şoku derinleştireceğinden pasif/ılımlı kontrollü ısıtma (0,5–1 °C/saat) seçilir. Uzun QTc nedeniyle Ondansetron/Haloperidol/Amiodaron dikkatli kullanılır; hiponatremide hipotonik sıvılardan kaçınılır; mukokütanöz kanama öyküsü veya uzamış aPTT/kanama varsa edinsel von Willebrand sendromu (dDAVP 0,3 µg/kg IV!) akla gelmelidir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kardiyak Debi, Kalp Hızı & Perfüzyon (OAB)',
      direction: 'stable',
      target: 'OAB ≥ 65–70 mmHg · Bradikardi/Hipotansiyonda Titre Vazopresör (Efedrin/NA)',
      rationale:
        'Künt baroreseptör refleksi, daralmış kan hacmi ve düşük kontraktilite nedeniyle indüksiyonda ani hipotansiyon gelişir (Atropin yanıtı sınırlı olabilir!).',
    },
    {
      parameter: 'Ventilasyon, Sıcaklık & Glisemi / Sodyum',
      direction: 'stable',
      target: 'Normokapni · Kor Sıcaklığı ≥ 36,0 °C · KŞ 100–180 · Na⁺ ≥ 130–135 mEq/L',
      rationale:
        'Hiperkapni CO₂ narkozuna, hipotermi MAC düşüşü/koagülopatiye, hiponatremi ve hipoglisemi ise komaya ve uyanmada gecikmeye yol açar.',
    },
    {
      parameter: 'KAH Eşlik Eden Ağır Hipotiroidide Miyokard O₂ Dengesi',
      direction: 'stable',
      target: 'KH 60–80 · Aşırı Agresif T4/T3 Yüklemesinden Kaçın · ST Segment İzle!',
      rationale:
        'Hızlı tiroid hormonu artışı koroner rezervi dar hastada ani miyokard iskemisi, angina veya ventriküler aritmi tetikler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Ağır Hipotiroidi / Miksödemde Steroid Vermeden Tek Başına IV Levotiroksin Başlanması',
        detail:
          'Kortizol metabolizmasını aniden hızlandırarak gizli adrenal yetmezlikte ölümcül adrenal kriz ve vazoplejik şok tetikler.',
        alternative: 'ÖNCE IV Hidrokortizon 100 mg, hemen ardından IV Levotiroksin (200–400 µg; KAH’ta düşük doz!).',
      },
      {
        agent: 'Benzodiazepin Premedikasyonu, Uzun Etkili Opioidler (Morfin/Meperidin) & Ağır Vakada Standart Propofol Bolusu',
        detail:
          'Künt solunum dürtüsü ve yavaş klirensle ağır/uzamış solunum arresti ve derin kardiyovasküler çöküş yapar.',
        alternative: 'Premedikasyonsuz yaklaşım, Etomidat/Ketamin indüksiyonu, Remifentanil ve rejyonal analjezi.',
      },
      {
        agent: 'Hipotonik Sıvılar (Ağır Hiponatremide!) & Miksödem Şokunda Aşırı Agresif Hızlı Dış Isıtma',
        detail:
          'Hipotonik sıvılar serbest su birikimini/beyin ödemini derinleştirir; hızlı dış ısıtma periferik vazodilatasyonla şoku ağırlaştırır.',
        alternative: 'İzotonik dengeli kristaloid / %0,9 SF (ağır semptomatik ↓Na⁺’da %3 NaCl) ve kontrollü ılımlı ısıtma.',
      },
    ],
    caution: [
      {
        agent: 'Nöromusküler Blokerler (Roküronyum, Veküronyum, Sisatrakuryum) & QTc Uzatan Ajanlar (Ondansetron, Haloperidol)',
        detail:
          'Yavaş metabolizma, hipotermi ve hipotiroid miyopati nedeniyle NMB etki süresi belirgin uzar; bazal uzun QTc zemininde TdP riski artar.',
        alternative: 'Düşük/titre NMB dozları, zorunlu kantitatif TOF ≥ 0,95 (Roküronyumda Sugammadeks) ve QTc izlemi.',
      },
      {
        agent: 'Nöroaksiyel Blokaj (Ağır Hipotiroidide Edinsel von Willebrand / Kanama Öyküsü Varsa)',
        detail:
          'aVWS’de trombosit sayısı normal olsa dahi mukokütanöz/cerrahi kanama eğilimi artabilir ve sempatik blokaj hipotansiyonu derinleştirebilir.',
        alternative: 'Ağır hipotiroidide kanama öyküsü ve aPTT/vWF doğrulanmadan nöroaksiyel yapma; hafif-orta ötiroid hastada güvenlidir.',
      },
    ],
    preferred: [
      {
        agent: 'Rejyonal Anestezi (Uygun Vakada) veya Etomidat / Ketamin + Remifentanil + Sevofluran / Desfluran (BIS Kılavuzlu)',
        detail:
          'Hemodinamiyi korur, birikim yapmaz ve ekstübasyon sonrası uzamış solunum depresyonu riskini en aza indirir.',
      },
      {
        agent: 'Parasetamol + Periferik Sinir Blokları / Lokal İnfiltrasyon (Opioid-Tasarruflu Analjezi)',
        detail:
          'Küntleşmiş hiperkapnik solunum dürtüsünü baskılamadan etkin postoperatif ağrı kontrolü sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Levotiroksin (Oral T4 — Kronik Replasman)',
        action: 'continue',
        actionLabel: 'Ameliyat Sabahı Devam (Yarı Ömrü ~7 Gün — 3–5 Günlük Kısa NPO’da Panik Yapma!)',
        timing: 'Ameliyat sabahı bir yudum suyla alınır; NPO > 5–7 gün uzarsa IV Levotiroksin (oral dozun ~%50–75’i!) geçilir',
        rationale:
          'Uzun yarı ömrü sayesinde 1–3 günlük geçici açlıkta akut hipotiroidi gelişmez ancak uzun NPO’da IV geçiş gerekir.',
      },
      {
        drugClass: 'Amiodaron / Lityum (İlaç İlişkili Hipotiroidi)',
        action: 'continue',
        actionLabel: 'Kardiyak / Psikiyatrik İlacı Aniden Kesme · Tiroid Fonksiyonunu Doğrula',
        timing: 'Amiodaron ciddi aritmi kontrolü için sürdürülür; eşlik eden bradikardi/QTc izlenir',
        rationale:
          'Amiodaronun yarı ömrü aylarca sürer ve kesilmesi hayatı tehdit eden aritmi nüksüne yol açar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Ağır Semptomatik Hipotiroidi (Çok Düşük sT4, Belirgin Miksödem, Perikardiyal Efüzyon, Hipoventilasyon, Na⁺ < 125–130) veya Miksödem Koması',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele · Ötiroidi Sağla (Acilde IV Hidrokortizon + IV T4)',
      detail:
        'Ağır hipotiroidide perioperatif şok, uzamış ventilasyon, koma, ileus ve kanama riski çok yüksektir; elektif vakada T4 titrasyonuyla ötiroidi (4–8 hafta) beklenir.',
    },
    {
      condition: 'Subklinik Hipotiroidi (Normal sT4) veya Hafif-Orta Asemptomatik / Stabil Hipotiroidi',
      decision: 'proceed',
      decisionLabel: 'Elektif Cerrahi Ertelenmeden İlerlenebilir (Sabah T4 Devam · Normotermi · Düşük Opioid)',
      detail:
        'Güncel kanıtlar subklinik ve hafif-orta hipotiroidide ertelemenin cerrahi sonucu iyileştirmediğini göstermektedir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Şiddet, Hava Yolu & Eşlikçi Endokrin Taraması: Bilinç durumu, soğuk intoleransı, ses kalınlaşması, makroglossi, büyük guatr/trakeal deviasyon/stridor, OUA/OSAS bulguları, bradikardi/dispne (perikardiyal efüzyon!), kolay morarma/diş eti kanaması (aVWS!), KAH öyküsü ve santral/otoimmün adrenal yetmezlik (hipofiz cerrahisi, ICI, vitiligo/Tip 1 DM!) taranır.',
      ],
      diagnosticsAndLabs: [
        'TSH ve Serbest T4 (santral hipotiroidide TSH normal olabilir — mutlaka sT4 gör!), Na⁺ (hiponatremi!), KŞ (hipoglisemi!), tam kan (normositik/makrositik anemi!), koagülasyon (kanama öyküsü varsa vWF/FVIII!), 12-derivasyon EKG (sinüs bradikardisi, düşük voltaj = perikardiyal efüzyon, uzun QTc, KAH!) ve ağır vakada akciğer grafisi/TTE + ABG (bazal hiperkapni!) + sabah kortizolü.',
      ],
      optimizationAndConsults: [
        'Ağır semptomatik/miksödem hastasında elektif cerrahi ertelenir ve endokrinoloji ile T4 replasmanı (KAH’ta düşük başlangıç dozuyla!) düzenlenir. Acil vakada IV Hidrokortizon 100 mg + IV Levotiroksin ve YBÜ yatağı hazırlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Rejyonal Anestezi (Uygun Vakada 1. Tercih) veya Kısa Etkili Kontrollü Genel Anestezi: Ağır hipotiroidide Etomidat veya Ketamin indüksiyonu + Remifentanil + Sevofluran/Desfluran (işlenmiş EEG/BIS ile en düşük etkili derinlik!) tercih edilir.',
      ],
      monitoringAndAccess: [
        'Sürekli Kor Sıcaklığı Probu (Zorunlu!), 5-Derivasyon EKG (Bradikardi/QTc/ST), Kantitatif TOF, İşlenmiş EEG (BIS — aşırı anestezik derinliğini önler!) ve Ağır Hipotiroidi / Miksödemde İnvaziv Arteriyel Hat + Seri ABG (Na⁺, KŞ, PaCO₂!).',
      ],
      airwayManagement: [
        'Zor Hava Yolu & Aspirasyon Hazırlığı: Makroglossi, miksödematöz larenks ve guatr nedeniyle 1. basamak videolaringoskop, FOB ve küçük çaplı ETT hazır bulundurulur; ağır vakada gastroparezi nedeniyle modifiye RSI uygulanır.',
      ],
      inductionAndMaintenance: [
        'Yavaş Titrasyon & Erken Vazopresör: İndüksiyon ilaçları %25–50 azaltılmış dozlarda yavaş verilir; dirençli bradikardi/hipotansiyonda Efedrin/Fenilefrin/Noradrenalin (gerekirse İzoproterenol veya geçici pacing!) kullanılır; ağır vakada IV Hidrokortizon (50 mg/6–8 sa) sürdürülür.',
      ],
      ventilationFluidPosition: [
        'Kontrollü Ventilasyon, İzotonik Sıvı & Dikkatli Isıtma: Hipoventilasyonu önleyen normokapnik ventilasyon, hiponatremiyi derinleştirmeyen izotonik dengeli kristaloid (hafif kısıtlı — miksödemde sıvı yükü!), aktif ısıtma (miksödem şokunda ılımlı/kontrollü!) ve kırılgan cilt/sinir basısı (karpal tünel sıktır!) koruması uygulanır.',
      ],
      emergenceAndExtubation: [
        'Sıkı Ekstübasyon Kriterleri: Tam uyanıklık, normotermi (≥ 36 °C), kantitatif TOF ≥ 0,95, normal PaCO₂ ve hava yolu ödemi dışlaması (kaflı kaçak testi!) olmadan ekstübe etme — ağır hipotiroidi ve miksödem hastaları entübe olarak YBÜ’de yavaşça uyandırılır!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Uzamış Solunum & Kardiyak Gözlem: Hafif-orta vakada bile OUA/opioid kaynaklı geç hipoventilasyon (SpO₂ + EtCO₂/solunum sayısı) izlenir; ağır hipotiroidi ve acil miksödem hastaları YBÜ’de mekanik ventilasyon, telemetri, seri Na⁺, KŞ, sıcaklık ve steroid/T4 tedavisiyle takip edilir.',
      ],
      analgesiaStrategy: [
        'Opioid-Minimal Analjezi: Rejyonal bloklar, lokal infiltrasyon ve Parasetamol ön plandadır; sistemik opioid gerekirse düşük doz titre Fentanil (bazal infüzyonlu PCA ✕!) yakın solunum monitörizasyonuyla verilir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geç Uyanma, İleus & Miksödem Tetiklenmesi: Cerrahi stres, enfeksiyon, soğuk ve opioidler gizli ağır hipotiroidiyi postoperatif 24–72 saatte miksödem komasına sokabilir — açıklanamayan geç uyanma, hipotermi, bradikardi veya hiponatremide derhal TSH/sT4/kortizol bak! Oral alım açılınca Levotiroksin hemen başlanır (uzun NPO’da IV geçilir).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hypothyroidism-anesthesia-pearls',
      title: 'Hipotiroidizmde 4 Kritik Ameliyathane İncisi (MAC · Steroid · aVWS · KAH)',
      badge: 'Endokrin Anestezi',
      tone: 'indigo',
      items: [
        '1. “MAC Çok Düşer” Miti vs Gerçek Tehlike: Ötermik hipotiroidide volatil MAC yalnızca hafif düşer; hastayı asıl uyutamayıp saatlerce apnede bırakan faktörler eşlik eden HİPOTERMİ + yavaş IV ilaç/opioid klirensi + küntleşmiş hiperkapnik solunum dürtüsüdür!',
        '2. Önce Hidrokortizon, Sonra Levotiroksin: Acil miksödemde tek başına IV T4 vermek kortizol yıkımını hızlandırarak saatler içinde ölümcül adrenal kriz başlatır — önce mutlaka IV Hidrokortizon 100 mg ver!',
        '3. Normal Trombosit Ama Durmayan Cerrahi Sızıntı = Edinsel von Willebrand (aVWS): Ağır hipotiroidi vWF ve FVIII düzeyini düşürür; mukokütanöz/cerrahi kanamada dDAVP (0,3 µg/kg IV) ve tiroid replasmanı hayat kurtarır!',
        '4. Ağır Hipotiroidi + Stabil Olmayan KAH İkilemi: KAH’lı ağır hipotiroid hastada tam doz hızlı T4/T3 replasmanı akut MI/VF tetikleyebilir — yavaş düşük doz T4 (12,5–25 µg) ile ilerlenir; acil koroner revaskülarizasyonda bazen ötiroidi beklenmeden sıkı hemodinamiyle ameliyat yapılır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Perioperatif Miksödem Koması veya Refrakter Hipotermi / Bradikardi / Geç Uyanma Krizi',
    subtitle: 'İlk 60 Saniyede Hava Yolu, IV Hidrokortizon → IV Levotiroksin ve Kontrollü Isıtma Protokolü',
    triggers: [
      'Tanı konmamış ağır hipotiroidide cerrahi stres, genel anestezi, opioid/sedatif, hipotermi veya sepsis',
      'Acil miksödem hastasında steroid verilmeden tek başına T4 uygulanması (adrenal kriz!)',
    ],
    recognition: [
      'Uyanmada ağır gecikme/koma, kor sıcaklığı < 35 °C, ağır sinüs bradikardisi/AV blok, vazopresöre zayıf yanıtlı hipotansiyon, ABG’de hiperkapni/hipoksemi, Na⁺ < 125 mEq/L ve hipoglisemi (< 70 mg/dL).',
    ],
    immediateSteps: [
      '1. HAVA YOLU, VENTİLASYON & KAN ÖRNEKLERİ: GKS düşük veya hiperkapni/hipoksi varsa derhal entübe et ve mekanik ventilasyona al (makroglossi için VL/küçük ETT!); acil TSH, sT4, kortizol, ABG (Na⁺, KŞ, PaCO₂) ve kan kültürleri al (sonucu beklemeden tedaviye başla!).',
      '2. ÖNCE IV HİDROKORTİZON → HEMEN ARDINDAN IV LEVOTİROKSİN: Derhal IV Hidrokortizon 100 mg bolus (ardından 50 mg 6–8 saatte bir), hemen ardından IV Levotiroksin 200–400 µg yavaş IV yükleme (yaşlı/KAH hastasında 100–200 µg; ağır şok/komada endokrinoloji ile düşük doz IV T3 [Liotironin 5–10 µg/8 sa] eklenebilir!).',
      '3. DESTEK, ILIMLI ISITMA & TETİKLEYİCİ TEDAVİSİ: Hipoglisemiye IV Dekstroz, ağır semptomatik hiponatremiye (%3 NaCl 100 mL bolus), hipotansiyona izotonik sıvı + Noradrenalin (dirençli bradikardide İzoproterenol/pacing), ılımlı/kontrollü ısıtma (hızlı dış ısıtmayla şok oluşturmadan!) ve şüpheli sepsise ampirik geniş spektrumlu IV antibiyotik başla!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=myxedema-coma',
    portalEmergencyLabel: 'Miksödem Koması Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Şiddet evresi netleştirildi: subklinik/hafif-orta (ertelenmez, sabah Levotiroksin devam!) vs ağır semptomatik/miksödem (elektif KESİN ERTELE!)',
    'Acil ağır hipotiroidi/miksödemde IV Levotiroksin ÖNCESİ mutlaka IV Hidrokortizon 100 mg uygulanması doğrulandı',
    'Zor hava yolu (makroglossi/ödem/guatr → VL, FOB, küçük ETT) ve gecikmiş mide boşalması (modifiye RSI) hazırlığı yapıldı',
    'Benzodiazepin ve uzun etkili opioidlerden kaçınıldı; uygun vakada rejyonal, GA’da Etomidat/Ketamin + Remifentanil + BIS + kantitatif TOF ≥ 0,95 planlandı',
    'Kor sıcaklığı izlemi, aktif/kontrollü ısıtma, EKG (bradikardi/QTc/perikard), Na⁺, KŞ ve kanama öyküsü (edinsel vWF!) kontrol edildi',
  ],
  contextualLinks: [
    {
      label: 'Hipertiroidizm, Tiroid Fırtınası & Tiroidektomi (5-B · Boyun Hematomu · RLN)',
      href: '#arac=comorbidities&sub=hyperthyroidism',
      badge: 'Endokrin',
    },
    {
      label: 'Miksödem Koması Acil Protokolü (Steroid Önceliği · IV T4/T3 · Kontrollü Isıtma)',
      href: '#arac=emergencies&sub=myxedema-coma',
      badge: 'Acil',
    },
    {
      label: 'Adrenal Kriz Acil Protokolü (IV Levotiroksin Öncesi HPA Stres Steroidi Koruması)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil',
    },
    {
      label: 'İntraoperatif Bradikardi Acil Protokolü (Refrakter Hipotiroid Bradikardi Yönetimi)',
      href: '#arac=emergencies&sub=intraop-bradycardia',
      badge: 'Acil',
    },
    {
      label: 'Adrenal Yetmezlik, Addison & HPA Stres Steroidi (Schmidt Sendromu · T4 Öncesi Hidrokortizon!)',
      href: '#arac=comorbidities&sub=adrenal-insufficiency',
      badge: 'Endokrin',
    },
    {
      label: 'Hiponatremi (Hipotiroidi Serbest Su Birikimi & Akut %3 NaCl Kuralları)',
      href: '#arac=comorbidities&sub=hyponatremia',
      badge: 'Elektrolit',
    },
    {
      label: 'Obstrüktif Uyku Apnesi — OUA / OSAS (Makroglossi & Post-Op Solunum Depresyonu)',
      href: '#arac=comorbidities&sub=obstructive-sleep-apnea',
      badge: 'Solunum',
    },
    {
      label: 'Kalp Yetersizliği — HFrEF (Düşük Kalp Debisi & Perikardiyal Efüzyon Yönetimi)',
      href: '#arac=comorbidities&sub=heart-failure-hfref',
      badge: 'KVS',
    },
    {
      label: 'Hidrokortizon Protokolü (Ağır Hipotiroidi / Miksödemde T4 Öncesi 100 mg IV!)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Ketamin Protokolü (Ağır Hipotiroidide Hemodinami Koruyan İndüksiyon Seçeneği)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
    {
      label: 'Amiodaron Protokolü (İlaç İlişkili Hipotiroidi & Uzun QTc / Bradikardi Uyarısı)',
      href: '#tedavi=amiodarone',
      badge: 'İlaç',
    },
    {
      label: 'Remifentanil Protokolü (Yavaş İlaç Klirensinde Birikimsiz Güvenli Analjezi)',
      href: '#tedavi=remifentanil',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Jonklaas J, Bianco AC, Bauer AJ, et al; American Thyroid Association Task Force on Thyroid Hormone Replacement. Guidelines for the Treatment of Hypothyroidism. Thyroid. 2014;24(12):1670–1751.',
      type: 'guideline',
      note: 'Miksödem komasında IV Hidrokortizon önceliği, IV Levotiroksin (200–400 µg) ± T3 dozları, yaşlı/KAH’ta düşük başlangıç dozu ve perioperatif Levotiroksin yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Hypothyroidism and Myxedema Coma.',
      type: 'textbook',
      note: 'Subklinik/hafif vs ağır hipotiroidi erteleme eşiği, ötermik MAC vs hipotermi/klirens farkı, makroglossi, künt solunum dürtüsü, perikardiyal efüzyon ve edinsel von Willebrand sendromu.',
    },
  ],
};
