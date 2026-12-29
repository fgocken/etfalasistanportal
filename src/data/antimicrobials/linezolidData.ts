import type { AntimicrobialMonographData } from './types';

export const LINEZOLID_ANTIMICROBIAL: AntimicrobialMonographData = {
  id: 'linezolid',
  classTag: 'oxazolidinone',
  accentColor: 'purple',
  atcCode: 'J01XX08',
  classLabel: 'Oksazolidinon Antibiyotik (MRSA Pnömonisi / VRE · Geri Dönüşlü MAO-I)',
  tradeNamesTr:
    'Zyvoxid® 600 mg/300 mL IV torba & 600 mg tablet, Polinoksid® 600 mg/300 mL IV, Lynozid® / Zizolid® 600 mg/300 mL IV',
  title:
    'Linezolid — YBÜ MRSA Pnömonisi / VRE, MAO-I Serotonin Sendromu & Mitokondriyal Toksisite Monografisi',
  cardTitle: 'Linezolid (IV / PO)',
  cardBadge: 'MRSA Pnömoni · MAO-I!',
  cardCategoryLabel: 'Oksazolidinon • MRSA/VRE',
  cardShortDesc:
    'MRSA pnömonisinde (ELF > %100–400!) ve VRE’de %100 oral biyoyararlanımlı oksazolidinon. Zayıf MAO-I etkisiyle Serotonin Sendromu (Metilen Mavisi/Meperidin/Tramadol/SSRI!) ve >14 günde trombositopeni / Tip B laktik asidoz izlemi şarttır.',
  cardHighlights: [
    {
      label: 'Standart Doz (IV = PO)',
      value: '600 mg q12sa',
      subtext: '30–120 dk IV • %100 oral geçiş',
      tooltip: '≥12 yaş ve erişkinde yükleme gerekmez; <12 yaş pediatri 10 mg/kg q8sa',
      colorClass: 'text-purple-700 dark:text-purple-300',
      bgClass: 'bg-purple-500/10',
      borderClass: 'border-purple-500/30',
    },
    {
      label: 'Akciğer (ELF) & Toksin',
      value: 'ELF > %100–400',
      subtext: 'ZEPHyR MRSA Pnömonisi · PVL ✕',
      tooltip: 'Daptomisin pnömonide sürfaktanla inaktive olurken Linezolid akciğerde çok yüksek düzeye ulaşır',
      colorClass: 'text-teal-700 dark:text-teal-300',
      bgClass: 'bg-teal-500/10',
      borderClass: 'border-teal-500/30',
    },
    {
      label: 'ANESTEZİ ALARMI (MAO-I)',
      value: 'Serotonin Sendromu!',
      subtext: 'Metilen Mavisi · Meperidin · SSRI',
      tooltip: 'Geri dönüşlü non-selektif MAO-A/B inhibisyonu: Metilen Mavisi, Meperidin, Tramadol, SSRI ve Efedrin!',
      colorClass: 'text-rose-700 dark:text-rose-300',
      bgClass: 'bg-rose-500/10',
      borderClass: 'border-rose-500/30',
    },
    {
      label: 'Mitokondriyal İzlem',
      value: 'Haftalık Tam Kan!',
      subtext: '>14 gün Trombosit ↓ · Laktik Asidoz',
      tooltip: 'eGFR <30–40 ve Child-Pugh C’de metabolit birikimi trombositopeni ve laktik asidozu 2–4 kat artırır',
      colorClass: 'text-amber-700 dark:text-amber-300',
      bgClass: 'bg-amber-500/10',
      borderClass: 'border-amber-500/30',
    },
  ],
  aliases: ['Linezolid', 'Zyvoxid', 'Polinoksid', 'Lynozid', 'Zizolid', 'Oksazolidinon'],
  searchKeywords: [
    'linezolid',
    'zyvoxid',
    'polinoksid',
    'lynozid',
    'zizolid',
    'oksazolidinon',
    'oxazolidinone',
    'mrsa',
    'mrsa pnömoni',
    'vre',
    'zephyr',
    'mao inhibitörü',
    'serotonin sendromu',
    'metilen mavisi',
    'trombositopeni',
    'miyelosüpresyon',
    'laktik asidoz',
    'optik nöropati',
    'toksin baskılama',
    'pvl',
  ],
  highAlert: {
    tallManName: 'LİNEzolid (lineZOLID)',
    confusionRiskWith:
      'Lisinopril, Lidokain; ayrıca Linezolid 600 mg/300 mL hazır torbanın 15 g dekstroz (%5 glukoz) içerdiği unutularak ketojenik diyetli veya ağır diyabetik hastaya farkında olmadan şeker yüklenmesi!',
    criticalAlerts: [
      'MAO-A/B İNHİBİSYONU & SEROTONİN SENDROMU (ANESTEZİ / YBÜ KRİTİK ALARM!): Geri dönüşlü non-selektif MAO inhibitörüdür → Metilen Mavisi (vazopleji tedavisinde Linezolid alan hastaya Metilen Mavisi = ani ölümcül serotonin sendromu!), Meperidin (Petidin), Tramadol, Metadon, SSRI/SNRI/TCA ve Parkinson MAO-B inhibitörleriyle (Selejilin/Rasajilin) birlikte kullanılmaz; yüksek doz Fentanil/Remifentanil + SSRI zemininde yakın izlem gerekir!',
      'VAZOPRESSÖR & ADRENALİN / EFEDRİN TUZAĞI: İndirekt sempatomimetikler (Efedrin, Psödoefedrin) ve tiraminden zengin gıdalarla abartılı hipertansif kriz yapabilir → hipotansiyonda direkt vazopressörler (Noradrenalin, Fenilefrin, Adrenalin) düşük başlangıç dozuyla titre edilmelidir.',
      'MİTOKONDRİYAL TOKSİSİTE (>14 GÜN TROMBOSİTOPENİ · TİP B LAKTİK ASİDOZ · >28 GÜN OPTİK NÖROPATİ): İnsan mitokondriyal 55S ribozomlarını baskıladığından >14 günde %10–30 trombositopeni/anemi (haftalık tam kan zorunlu!), açıklanamayan Tip B laktik asidoz (mitokondriyal hastalıklarda [LHON/MELAS/KSS] kontrendike!) ve >28 günde geri dönüşsüz olabilen optik/periferik nöropati gelişebilir.',
      'HAZIR TORBADA GİZLİ GLUKOZ (~15 G / 300 mL) & GRAM-NEGATİF UYARISI: Zyvoxid® 600 mg/300 mL torba 50,24 mg/mL glukoz (~15 g dekstroz) içerir (ketojenik diyette ketozu kırar!). Ayrıca Gram-negatiflere sıfır etkilidir — ampirik kateter/sepsis tedavisinde Gram-negatif kapsamayla kombine edilmeden monoterapi olarak kullanılmaz (FDA uyarısı)!',
    ],
    antidoteOrRescue:
      'Spesifik kimyasal antidot yoktur. Serotonin Sendromunda (Hunter kriterleri: klonus, hiperrefleksi, ajitasyon, diyaferez, hipertermi >38,5°C): Linezolid ve tüm serotonerjikleri DERHAL kes → IV Benzodiazepin (Midazolam/Diazepam), aktif soğutma, agresif sıvı ve orta-ağır olguda 5-HT₂A antagonisti Siproheptadin (12 mg PO/NG yükleme → 2 mg q2sa; maks 32 mg/gün; ağır hipertermide entübasyon + non-depolarizan NMB — Süksinilkolin ✕!). Tip B laktik asidoz veya ciddi trombositopenide (<50.000/µL) ilacı derhal kes ve destek/alternatif Gram-pozitif ajana (Daptomisin/Vankomisin) geç; yüksek akımlı hemodiyaliz 3 saatte dozun ~%30’unu uzaklaştırır.',
  },
  identitySummary:
    'Linezolid, sentetik oksazolidinon sınıfının prototip antibiyotiğidir. Bakteriyel 50S ribozomal alt birime bağlanarak 70S başlangıç kompleksinin oluşumunu en erken basamakta bloke eder; MRSA, VRE (vankomisine dirençli Enterococcus faecium/faecalis) ve çoklu dirençli Gram-pozitif patojenlere karşı güçlü etkinlik gösterir. Pulmoner epitelyal kaplayıcı sıvıya (ELF) >%100–400 oranında geçmesi (ZEPHyR çalışmasında MRSA nozokomiyal pnömonisinde yüksek klinik kür), %100’e yakın oral biyoyararlanımı (1:1 IV→PO geçiş), nefrotoksik olmaması ve bakteriyel ekzotoksin (PVL, TSST-1) üretimini baskılaması en güçlü klinik avantajlarıdır.',
  spectrumHighlights: [
    {
      title: 'Güçlü Kapsama (MRSA, VRE & Toksin Üreten Gram-Pozitifler)',
      detail:
        'MRSA (hVISA/VISA ve yüksek vankomisin MİK’li suşlar dahil), MSSA, MRSE/KNS, VRE (E. faecium ve E. faecalis — temel kurtarma ajanı!), penisilin-dirençli S. pneumoniae, β-hemolitik streptokoklar (GAS toksin baskılama!), Corynebacterium spp., Nocardia spp. ve MDR/XDR tüberküloz (uzman rejimi).',
      tone: 'emerald',
    },
    {
      title: 'Bakteriyostatik Profil & Bakteriyemi Nüansı',
      detail:
        'Stafilokok ve enterokoklara karşı genel olarak bakteriyostatiktir (streptokoklarda bakterisidal). Kateter ilişkili veya endokarditik MRSA/VRE bakteriyemisinde hızlı bakterisidal ajanlar (Vankomisin/Daptomisin) genellikle ilk sıradadır; ancak yüksek MİK, ABH veya VRE’de kurtarma olarak etkin biçimde kullanılır.',
      tone: 'amber',
    },
    {
      title: 'Doğal Direnç / Kapsam Dışı',
      detail:
        'TÜM klinik Gram-negatif basiller (Enterobacterales, P. aeruginosa, Acinetobacter — dış membran efluks pompaları nedeniyle tamamen etkisiz!). Ampirik YBÜ sepsisi veya kateter enfeksiyonunda Gram-negatif kapsama olmadan tek başına verilmesi mortalite artışı ile ilişkilendirilmiştir.',
      tone: 'rose',
    },
  ],
  mechanismSummary:
    'Bakteriyel 50S ribozomal alt birimin 23S rRNA peptidil transferaz merkezindeki P-bölgesine bağlanarak 30S alt birim, mRNA ve fMet-tRNA ile fonksiyonel 70S başlangıç kompleksinin kurulmasını engeller. Diğer protein sentezi inhibitörlerinden farklı olarak translasyonu en erken başlangıç basamağında durdurduğundan çapraz direnç nadirdir ve ekzotoksin (PVL, TSST-1) sentezini hızla keser.',
  mechanismPillars: [
    {
      title: '70S Başlangıç Kompleksi Blokajı (23S rRNA)',
      detail:
        'Peptid zinciri uzamasını değil, doğrudan 50S + 30S birleşmesini (70S inisiyasyon kompleksi) engelleyerek makrolid, linkozamid ve tetrasiklinlerle çapraz direnç göstermeyen benzersiz bir bağlanma cebi kullanır.',
    },
    {
      title: 'Ekzotoksin Baskılama (PVL & TSST-1)',
      detail:
        'Hücre duvarını parçalayan β-laktam/glikopeptidlerin aksine ribozomal toksin sentezini doğrudan durdurur; nekrotizan MRSA pnömonisi, nekrotizan fasiit ve toksik şok sendromunda Klindamisin’e güçlü (ve C. difficile riski daha düşük) bir alternatiftir.',
    },
    {
      title: 'Hedef Dışı İki Kritik Mekanizma: mt-55S Ribozom & MAO-A/B',
      detail:
        'İnsan mitokondriyal 16S rRNA’sı bakteriyel 23S rRNA ile yapısal benzerlik taşır → uzamış maruziyette Kompleks I/IV protein sentezi durur (trombositopeni, Tip B laktik asidoz, optik nöropati!). Ayrıca zayıf, geri dönüşlü non-selektif MAO-A/B inhibisyonu yapar (serotonin sendromu ve adrenerjik etkileşim!).',
    },
  ],
  pkCards: [
    {
      label: 'PK/PD Endeksi',
      value: 'AUC₂₄/MIC ≥ 80–120',
      detail: 'Eşzamanlı %T > MIC ≥ %85 hedeflenir; TDM mevcutsa vadi (Cmin) 2–7 mg/L idealdir (>8 mg/L trombositopeni riski!).',
    },
    {
      label: 'Oral Biyoyararlanım',
      value: '%100 (IV = PO 1:1)',
      detail: 'GİS emilimi tamdır; hemodinamik stabil ve enteral alabilen YBÜ/servis hastasında aynı 600 mg q12sa dozla PO’ya geçilir.',
    },
    {
      label: 'Akciğer (ELF) & BOS Geçişi',
      value: 'ELF > %100–400 · BOS %65–70',
      detail: 'Pulmoner epitelyal sıvı, yumuşak doku, kemik ve BOS penetrasyonu Vankomisin’e kıyasla belirgin üstündür!',
    },
    {
      label: 'Protein Bağlanması & Vd',
      value: '%31 Bağlanma · Vd 40–50 L',
      detail: 'Hipoalbüminemiden çok az etkilenir; tüm vücut suyuna dengeli dağılır.',
    },
    {
      label: 'Eliminasyon & t½',
      value: 't½ 4,5–5,5 sa · Non-CYP',
      detail: '~%65 non-renal oksidasyon (CYP450’den bağımsız!) + ~%30 değişmeden renal atılım; iki ana inaktif metabolit böbrekten atılır.',
    },
    {
      label: 'İnfüzyon Süresi & Torba',
      value: '30–120 dk (Hazır 300 mL)',
      detail: '600 mg/300 mL (2 mg/mL) kullanıma hazır izotonik glukozlu torba; ek sulandırma yapılmaz!',
    },
  ],
  contraindications: {
    absoluteItems: [
      'Linezolide veya yardımcı maddelere karşı belgelenmiş aşırı duyarlılık / anafilaksi.',
      'Son 14 gün içinde başka bir MAO-A veya MAO-B inhibitörü (Fenelzin, Tranilsipromin, İzokarboksazid, Selejilin, Rasajilin, Safinamid) kullanımı — şiddetli serotonin sendromu / hipertansif kriz riski!',
      'Eşzamanlı IV Metilen Mavisi (vazopleji / methemoglobinemi tedavisi) uygulaması — ani, yaşamı tehdit eden serotonin sendromu riski (hayati zorunlulukta sıkı YBÜ serotonerjik monitörizasyon ve alternatif vazopleji ajanları [Hidroksikobalamin!] tercih edilir).',
      'Yakın izlem ve TA kontrolü sağlanamayan kontrolsüz hipertansiyon, feokromositoma, karsinoid sendrom, tirotoksikoz veya bipolar depresyon / akut konfüzyon.',
    ],
    relativeItems: [
      'Eşzamanlı serotonerjik ajanlar (SSRI, SNRI, TCA, Meperidin, Tramadol, Metadon, Triptanlar, Buspiron, yüksek doz Fentanil) — alternatif Gram-pozitif antibiyotik (Vankomisin/Daptomisin/Teikoplanin) yoksa çok yakın Hunter kriteri izlemi ve gerekirse serotonerjik kesimi şarttır.',
      'Primer mitokondriyal hastalıklar (LHON, MELAS, MERRF, Kearns-Sayre, Leigh) — mitokondriyal 55S ribozom blokajıyla ağır laktik asidoz ve optik nöropatiyi hızla tetikler; mümkünse kaçınılır!',
      'Bazal trombositopeni (<100.000/µL), ağır kemik iliği baskılanması, eGFR <30–40 mL/dk veya Child-Pugh C siroz — yüksek trough ve metabolit birikimiyle erken trombositopeni ve laktik asidoz riski (yakın tam kan, laktat ve mümkünse TDM!).',
      'Ketojenik diyet alan dirençli epilepsi hastaları — 300 mL IV torba ~15 g glukoz içerdiğinden ketozu kırıp status epileptikus tetikleyebilir (oral tablet veya alternatif antibiyotik!).',
    ],
    clinicalNote:
      'Ampirik YBÜ sepsisinde veya kateter ilişkili bakteriyemide Gram-negatif patojen olasılığı dışlanmadan Linezolid tek başına başlanmaz; mutlaka uygun Gram-negatif ajanla kombine edilir.',
  },
  regimenCards: [
    {
      title: 'MRSA Nozokomiyal Pnömonisi — HAP / VAP (ZEPHyR & IDSA/ATS)',
      setting: 'icu',
      badge: 'ZEPHyR RCT · Yüksek ELF',
      dose: '600 mg IV (veya %100 eşdeğer PO) q12sa',
      infusionDuration: '30–120 dk IV infüzyon (300 mL hazır torba)',
      interval: 'q12sa (7 gün; nekrotizan/kaviter MRSA’da 10–14 gün)',
      note: 'ZEPHyR çalışmasında MRSA pnömonisinde Vankomisin’e göre daha yüksek klinik kür ve belirgin düşük nefrotoksisite göstermiştir. ELF konsantrasyonu plazmanın 1–4 katıdır; PVL toksinini baskılar!',
    },
    {
      title: 'VRE (Vankomisine Dirençli Enterokok) Enfeksiyonları (İntraabdominal / İYE / Bakteriyemi)',
      setting: 'icu',
      badge: 'FDA Onaylı VRE İlk Seçeneklerinden',
      dose: '600 mg IV / PO q12sa',
      infusionDuration: '30–120 dk IV infüzyon',
      interval: 'q12sa (10–14 gün; komplike bakteriyemide 14–28 gün — haftalık tam kan!)',
      note: 'Hem E. faecium hem E. faecalis VRE suşlarına etkilidir; böbrek yetmezliğinde vankomisin/aminoglikozid toksisitesi olmadan ve oral ardışık tedavi avantajıyla uygulanır.',
    },
    {
      title: 'Komplike Deri ve Yumuşak Doku Enfeksiyonu (cSSTI), Diyabetik Ayak & Nekrotizan Fasiit (Toksin Baskılama)',
      setting: 'core',
      badge: 'FDA / IDSA SSTI',
      dose: '600 mg IV / PO q12sa (nekrotizan fasiitte anti-psödomonal/anaerobik ajanla kombine)',
      infusionDuration: '30–120 dk IV infüzyon',
      interval: 'q12sa (7–14 gün)',
      note: 'Yüksek deri/yumuşak doku penetrasyonu ve PVL/streptokokal ekzotoksin inhibisyonu sayesinde nekrotizan enfeksiyonlarda Klindamisin’e (C. difficile riski daha düşük) güçlü alternatiftir.',
    },
    {
      title: 'MSS Enfeksiyonları (MRSA / VRE Menenjit · Ventrikülit · Beyin Apsesi — Kurtarma)',
      setting: 'icu',
      badge: 'Yüksek BOS Penetrasyonu (%65–70)',
      dose: '600 mg IV q12sa',
      infusionDuration: '30–120 dk IV infüzyon',
      interval: 'q12sa (2–4 hafta; >14 günde haftalık tam kan + görme/nöropati izlemi!)',
      note: 'BOS/plazma oranı ~%65–70 ile Vankomisin’e (%10–20) kıyasla çok yüksektir; vankomisin direnci, yüksek MİK veya intoleransında güçlü MSS kurtarma seçeneğidir.',
    },
    {
      title: 'ARC (Hiperfiltrasyon · CrCl >130 mL/dk) / Morbid Obezite (>120–140 kg) / Ağır Septik Şok (TDM Rejimi)',
      setting: 'special',
      badge: 'YBÜ PK/PD Optimizasyon (Off-Label)',
      dose: 'TDM kılavuzlu 600 mg IV q8sa veya 300 mg yükleme → 1200–1800 mg/24 sa sürekli infüzyon',
      infusionDuration: '30–120 dk (q8sa) veya 24 saat sürekli infüzyon',
      interval: 'TDM vadi hedefi 2–7 mg/L (>8 mg/L ise q12sa’ya dön!)',
      note: 'Ağır septik şok, yanık, morbid obezite ve ARC hastalarında standart 600 mg q12sa %40–60 olguda subterapötik kalabilir; ancak q8sa rejimi trombositopeni riskini hızla artırdığından TDM/sık trombosit kontrolüyle uygulanmalıdır.',
    },
    {
      title: 'Pediatrik Dozaj (<12 Yaş — Yenidoğan & Çocuk)',
      setting: 'special',
      badge: 'FDA / TİTCK Pediatrik · q8sa!',
      dose: '<12 yaş: 10 mg/kg IV / PO q8sa (maks 600 mg/doz) | ≥12 yaş: erişkin dozu 600 mg q12sa',
      infusionDuration: '30–120 dk IV infüzyon',
      interval: 'q8sa (<12 yaş; preterm <7 günlük yenidoğanda 10 mg/kg q12sa başlanıp 7. günde q8sa’ya geçilir)',
      note: '12 yaş altı çocuklarda Linezolid klirensi erişkinden belirgin hızlıdır → q12sa yetersiz kalır, mutlaka q8sa (10 mg/kg) verilir!',
    },
  ],
  calculator: {
    defaultWeightKg: 75,
    weightScalar: 'TBW',
    secondaryScalar: {
      type: 'AdjBW',
      context: 'Erişkin Linezolid sabit doz (600 mg q12sa) kullanılır; >120–140 kg morbid obezitede yetersiz AUC riski nedeniyle TDM veya q8sa değerlendirilir',
    },
    obesityRationale:
      'Linezolid erişkinlerde (≥12 yaş) sabit 600 mg q12sa dozlanır. Ancak TBW >120–140 kg (BMI ≥40) morbid obezlerde ve hiperfiltrasyonda (ARC) artmış dağılım hacmi ve klirens nedeniyle AUC₂₄/MIC <80 kalabilir — bu hastalarda mümkünse TDM (hedef trough 2–7 mg/L) eşliğinde 600 mg q8sa veya sürekli infüzyon düşünülebilir.',
    perioperative: {
      applicable: false,
      summaryTitle: 'Rutin Perioperatif Cerrahi Profilakside KULLANILMAZ',
      timingWindow: 'Profilaksi endikasyonu yoktur',
      standardDoseLabel: 'Profilakside endike değil',
      adultStandardDoseMg: 0,
      infusionTimeText: '—',
      clinicalNote:
        'Rutin cerrahi profilakside Sefazolin (MRSA riski veya ağır β-laktam alerjisinde Vankomisin veya Teikoplanin) seçilir. Linezolid kullanan hasta ameliyata alınacaksa MAO-I etkileşimleri (Meperidin/Tramadol/Metilen Mavisi/Efedrin ✕!) ve tam kan/trombosit düzeyi mutlaka kontrol edilmelidir.',
      nonProphylaxisReason:
        'Bakteriyostatik profili, MAO-I anestezi etkileşim riski (serotonin sendromu ve vazopressör etkileşimi) ve VRE/MRSA kurtarma ajanı olarak dirençten korunması gerekliliği nedeniyle cerrahi profilakside kullanılmaz.',
    },
    icu: {
      pkPdTarget: 'AUC₂₄/MIC ≥ 80–120 • %T > MIC ≥ %85 (TDM Trough 2–7 mg/L)',
      pkPdBadge: 'Maruziyet & Zaman Bağımlı',
      loadingDoseLabel: 'Özel yükleme gerekmez — Doğrudan 600 mg IV q12sa başlanır',
      loadingFixedMg: 600,
      loadingUnit: 'mg',
      loadingInfusionText: '30–120 dk IV infüzyon (300 mL kullanıma hazır torba — ek sulandırma yok!)',
      maintenanceLabel: 'YBÜ Rejim Seçeneği (Sabit Doz · IV = PO 1:1)',
      maintenanceMode: 'fixed_regimen',
      fixedOptions: [
        {
          id: 'lzd-std-600-q12',
          label: 'Standart YBÜ / MRSA Pnömonisi / VRE (600 mg q12sa · 60 dk IV)',
          singleDoseMg: 600,
          intervalHours: 12,
          infusionHours: 1,
          diluentVolumeMl: 300,
          loadingOverrideMg: null,
          loadingOverrideLabel: 'Yükleme gerekmez — İlk doz 600 mg q12sa (30–120 dk)',
          note: '1200 mg/gün. 300 mL kullanıma hazır (2 mg/mL) torba 30–120 dk’da infüze edilir (15 g glukoz içerir!). Haftalık tam kan ve laktat izlemi şarttır.',
        },
        {
          id: 'lzd-arc-obese-600-q8',
          label: 'ARC (CrCl >130) / Morbid Obezite >120 kg (TDM ile 600 mg q8sa)',
          singleDoseMg: 600,
          intervalHours: 8,
          infusionHours: 1,
          diluentVolumeMl: 300,
          loadingOverrideMg: null,
          loadingOverrideLabel: 'Yükleme gerekmez — TDM eşliğinde 600 mg q8sa (off-label)',
          note: '1800 mg/gün (off-label). Ağır septik şok/ARC/morbid obezitede yetersiz maruziyeti önler; ancak trombositopeni riski yüksek olduğundan TDM (trough 2–7 mg/L) ve haftada 2× tam kan gerekir!',
        },
        {
          id: 'lzd-ci-1200',
          label: 'Septik Şok / ARC Sürekli İnfüzyon (300 mg Yükleme → 1200 mg/24 sa CI)',
          singleDoseMg: 600,
          intervalHours: 12,
          infusionHours: 12,
          diluentVolumeMl: 300,
          loadingOverrideMg: 300,
          loadingOverrideLabel: '300 mg (150 mL) 30 dk yükleme → hemen 1200 mg/24 sa CI (50 mg/sa = 25 mL/sa)',
          loadingInfusionOverrideText: '30 dk yükleme sonrası 2 torba/gün (her 300 mL torba 12 saatte)',
          note: 'YBÜ’de %100 T>MIC sağlar ve pik/vadi dalgalanmasını azaltır (off-label; ışıktan koruyucu set ve TDM idealdir).',
        },
      ],
      tdmNote:
        'Pea ve ark. TDM uzlaşısına göre hedef vadi (Cmin) 2–7 mg/L’dir. Cmin >8 mg/L (özellikle eGFR <30–40 veya Child-Pugh C’de) 2 hafta içinde >%50 trombositopeni olasılığıyla ilişkilidir; Cmin <2 mg/L ise ARC/septik şokta tedavi başarısızlığı riskini gösterir.',
      specialConversionNote:
        'IV → PO GEÇİŞ: %100 oral biyoyararlanımı sayesinde enteral alabilen ve hemodinamik olarak stabil hastada doz değiştirmeden 600 mg PO q12sa’ya geçilir (hem sıvı/glukoz yükünü hem kateter riskini azaltır!).',
    },
    renalTiers: [
      {
        id: 'lzd-egfr-60',
        label: 'Normal – Hafif/Orta Böbrek (eGFR ≥40)',
        egfrRange: '≥ 40 mL/dk',
        recommendation: 'Standart 600 mg q12sa',
        doseText: '600 mg IV / PO q12sa (haftalık tam kan izlemi)',
        note: 'Standart doz güvenle uygulanır; ARC (CrCl >130 mL/dk) varsa subterapötik kalma riski akılda tutulmalıdır.',
        tone: 'emerald',
      },
      {
        id: 'lzd-egfr-low',
        label: 'Ağır Böbrek Yetmezliği (eGFR <30–40, Diyalizsiz)',
        egfrRange: '< 30–40 mL/dk',
        recommendation: 'KÜB: 600 mg q12sa — ANCAK Yüksek Trombositopeni Riski!',
        doseText: '600 mg q12sa (TDM varsa Cmin >8’de 300 mg q12sa veya 600 mg q24sa!)',
        note: 'Resmi KÜB doz azaltımı önermez; fakat ana ilaç ve 2 metaboliti birikerek trombositopeni ve laktik asidoz riskini 2–4 kat artırır → haftada 2× tam kan + laktat ve mümkünse TDM!',
        tone: 'rose',
      },
      {
        id: 'lzd-hd',
        label: 'İntermittan Hemodiyaliz (HD)',
        egfrRange: 'IHD',
        recommendation: '600 mg q12sa — Dozu HD SONRASI Ver!',
        doseText: '600 mg IV / PO q12sa (diyaliz günlerinde seans bitiminde!)',
        note: '3 saatlik hemodiyaliz dozun ~%30’unu temizler; bu nedenle HD günündeki doz diyaliz tamamlandıktan sonra uygulanır ve haftada 2× trombosit izlenir.',
        tone: 'amber',
      },
      {
        id: 'lzd-crrt',
        label: 'CRRT (CVVH / CVVHDF)',
        egfrRange: 'Effluent 25–35 mL/kg/sa',
        recommendation: 'Standart 600 mg IV q12sa (TDM İdeal)',
        doseText: '600 mg IV q12sa (yüksek effluentte 600 mg q8–12sa TDM’ye göre)',
        note: 'Düşük protein bağlanması (%31) ve küçük molekül ağırlığı (337 Da) nedeniyle CRRT ile anlamlı oranda filtre edilir; standart 600 mg q12sa ile başlanıp trombosit ve laktat yakından izlenir.',
        tone: 'sky',
      },
    ],
    crrtSummary:
      'Linezolid küçük (337 Da) ve düşük protein bağlı (%31) olduğundan CRRT’de eleme katsayısı ~0,7–0,85’tir. Standart 600 mg IV q12sa başlanır; yüksek effluentte (>30–35 mL/kg/sa) yetersiz kalma, düşük akımda ise metabolit birikimiyle trombositopeni gelişebileceğinden haftada 2× tam kan/laktat ve mümkünse TDM önerilir.',
    hdSummary:
      'Hemodiyaliz ~%30 klirens sağladığından 600 mg q12sa dozunun diyaliz günlerindeki dozu mutlaka hemodiyaliz seansı bitiminde uygulanmalıdır; KBY hastalarında trombositopeni 2–4 kat daha sıktır.',
  },
  turkeyFormulations: {
    preparations: [
      {
        name: 'Zyvoxid® / Polinoksid® / Lynozid® / Zizolid® 600 mg/300 mL IV Torba',
        presentation: '300 mL kullanıma hazır IV infüzyon torbası (ışıktan koruyucu folyo dış ambalaj)',
        concentration: '2 mg/mL (hazır solüsyon — ek sulandırma yapılmaz)',
        saltOrBaseNote:
          'Her 300 mL torba ~15 g glukoz (50,24 mg/mL dekstroz) ve ~114 mg (5 mEq) sodyum içerir! Folyo ambalajından yalnızca uygulama anında çıkarılır; zamanla hafif sarı renk alması etkinliği bozmaz.',
        alertLevel: 'high',
      },
      {
        name: 'Zyvoxid® / Jenerik Linezolid 600 mg Film Tablet',
        presentation: '600 mg oral film kaplı tablet (%100 biyoyararlanım)',
        concentration: '600 mg / tablet (yemekle veya aç karnına alınabilir)',
        saltOrBaseNote:
          'IV ile 1:1 biyoeşdeğerdir; GİS emilimi normal olan hastada erken PO geçiş hem 15 g/doz IV glukoz yükünü hem kateter komplikasyonlarını önler.',
        alertLevel: 'standard',
      },
    ],
    standardDilutions: [
      'Kullanıma hazır 600 mg / 300 mL (2 mg/mL) torba doğrudan infüzyon setine bağlanır — başka bir sıvıyla sulandırılmaz ve torba içine HİÇBİR ek ilaç enjekte edilmez!',
      'Erişkin (≥12 yaş): 300 mL torba 30 ila 120 dakika içinde (tipik YBÜ uygulaması: 60 dakika, 300 mL/saat) infüze edilir.',
      'Pediatri (<12 yaş): Hazır 2 mg/mL çözeltiden hesaplanan hacim (10 mg/kg = 5 mL/kg) steril enjektöre çekilerek 30–120 dk’da infüze edilir; kalan solüsyon atılır.',
      'Y-site uygulanacaksa başka bir ilaçla aynı hattan geçirmeden önce ve sonra mutlaka %0,9 NaCl veya %5 Dekstroz ile yıkama (flush) yapılmalıdır.',
    ],
    concentrationTrapWarning:
      'GİZLİ GLUKOZ & TORBAYA İLAÇ EKLEME YASAĞI: Hazır 300 mL Linezolid torbası ~15 g glukoz (%5 dekstroz) içerir (günde 2 doz = 30 g IV glukoz → ketojenik diyetli epilepsi hastasında ketozu kırar, diyabetikte KŞ’yi yükseltir!). Torba içine kesinlikle başka ilaç eklenmez.',
  },
  compatibility: {
    accessRequirement: 'peripheral-ok',
    accessSummary:
      'İzotonik ve iyi tolere edilen (2 mg/mL) hazır çözeltisi sayesinde periferik veya santral venöz yoldan 30–120 dk’da güvenle infüze edilebilir.',
    phRange: 'pH ~4,8 (sitrat tamponlu kullanıma hazır solüsyon)',
    osmolalityNote: '~290–310 mOsm/kg (izoozmolar; %5 glukoz bazı nedeniyle diyabet/ketojenik diyet dikkati!).',
    compatibleDiluents: [
      'Kullanıma hazır 2 mg/mL torba (ek sulandırma gerekmez)',
      'Hat yıkama (flush): %0,9 NaCl (SF), %5 Dekstroz (D5W) veya Laktatlı Ringer',
    ],
    ySiteCompatible: [
      'Sefazolin',
      'Sefepim',
      'Meropenem',
      'Piperasilin-Tazobaktam',
      'Vankomisin',
      'Amikasin',
      'Gentamisin',
      'Fentanil (fiziksel uyumlu — ancak serotonerjik farmakodinamik etkileşimi unutma!)',
      'Midazolam',
      'Heparin',
      'Potasyum Klorür',
    ],
    ySiteIncompatible: [
      'Seftriakson (fiziksel geçimsiz — ayrı hat!)',
      'Fenitoin (çökelme!)',
      'Diazepam (çökelme!)',
      'Amfoterisin B (çökelme!)',
      'Klorpromazin (geçimsiz!)',
      'Eritromisin / TMP-SMX / Pentamidin (geçimsiz!)',
    ],
    stabilityNote:
      '25°C altında, dondurulmadan ve ışıktan koruyucu folyo dış ambalajında saklanır. Folyo açıldıktan sonra bekletilmeden uygulanmalı, artan solüsyon atılmalıdır. Hafif sarı renk değişikliği potens kaybı anlamına gelmez.',
    extravasationProtocol:
      'Vezikan değildir; ekstravazasyonda infüzyonu durdur, ekstremiteyi eleve et ve lokal semptomatik bakım uygula.',
  },
  organImpairment: {
    renalSummary:
      'Resmi KÜB eGFR’ye göre doz azaltımı zorunlu kılmaz (600 mg q12sa); ancak eGFR <30–40 mL/dk’da ana ilaç ve metabolit birikimi trombositopeni ve Tip B laktik asidoz riskini 2–4 kat artırır!',
    renalDetails: [
      'Ana molekülün ~%30’u böbrekten değişmeden, iki ana inaktif metaboliti (PNU-142300 ve PNU-142586) ise büyük ölçüde böbrekten atılır; ağır KBY’de bu metabolitler 7–8 kat birikir.',
      'eGFR <30–40 mL/dk veya HD hastalarında haftada en az 2 kez tam kan (trombosit!) + laktat bakılmalı; TDM mevcutsa trough >8 mg/L saptandığında doz 300 mg q12sa veya 600 mg q24sa’ya düşürülmelidir.',
      'Nefrotoksik olmaması nedeniyle vankomisin ilişkili ABH gelişen MRSA pnömoni/cSSTI hastalarında en önemli alternatiftir.',
    ],
    hepaticSummary:
      'Child-Pugh A–B’de doz ayarı gerekmez; Child-Pugh C ağır sirozda Linezolid klirensi %40–50 azalır → yüksek trough, şiddetli trombositopeni ve ağır laktik asidoz riski!',
    hepaticDetails: [
      'Karaciğerde CYP450 enzimlerini kullanmaz (non-enzimatik kimyasal oksidasyonla metabolize olur), ancak ağır sirozda (Child-Pugh C) metabolik klirens belirgin yavaşlar ve zaten düşük olan bazal trombositler hızla derin trombositopeniye iner.',
      'Child-Pugh C’de mümkünse TDM (hedef trough 2–7 mg/L; yüksekse 300 mg q12sa) veya alternatif Gram-pozitif ajan seçilmelidir.',
    ],
    renalMatrix: [
      {
        stage: 'ARC (eGFR >130 mL/dk)',
        doseBadge: '600 mg IV q12sa (Yetersiz Kalabilir!)',
        severeDoseBadge: 'TDM Kılavuzlu 600 mg q8sa veya 1200 mg/24 sa CI',
        note: 'Genç travma/yanık/septik şok ARC hastalarında standart 600 mg q12sa subterapötik (Cmin <2 mg/L) kalabilir; mümkünse TDM veya sürekli infüzyon değerlendirilir.',
        tone: 'indigo',
      },
      {
        stage: 'Normal – Orta Böbrek (eGFR ≥40 mL/dk)',
        doseBadge: '600 mg IV / PO q12sa',
        severeDoseBadge: '600 mg IV / PO q12sa',
        note: 'Doz ayarı gerekmez; >7–14 gün tedavide haftalık tam kan izlemi standarttır.',
        tone: 'emerald',
      },
      {
        stage: 'Ağır Böbrek Yetmezliği (eGFR <30–40 mL/dk, Diyalizsiz)',
        doseBadge: 'KÜB: 600 mg q12sa (Yüksek Toksisite!)',
        severeDoseBadge: 'TDM Cmin >8 mg/L ise 300 mg q12sa / 600 mg q24sa',
        note: 'KÜB resmi azaltım istemese de gerçek dünya YBÜ verileri eGFR <30–40’ta trombositopeni oranının %40–60’a çıktığını göstermiştir → haftada 2× trombosit + laktat ve TDM şart!',
        tone: 'rose',
      },
      {
        stage: 'İntermittan Hemodiyaliz (IHD)',
        doseBadge: '600 mg IV / PO q12sa (HD Sonrası!)',
        severeDoseBadge: '600 mg q12sa (HD Bitiminde · Haftada 2× Trombosit)',
        note: '3 saatlik HD dozun ~%30’unu temizler; diyaliz günündeki doz mutlaka seans sonrası verilir.',
        tone: 'amber',
      },
      {
        stage: 'CRRT (CVVH / CVVHDF)',
        doseBadge: '600 mg IV q12sa',
        severeDoseBadge: '600 mg IV q12sa (TDM ile 2–7 mg/L)',
        note: 'Düşük protein bağlanması (%31) nedeniyle CRRT’de iyi temizlenir; standart 600 mg q12sa ile başlanıp trombosit ve laktat izlenir.',
        tone: 'sky',
      },
    ],
    hepaticMatrix: [
      {
        childPugh: 'Child-Pugh A (5–6 puan)',
        badge: 'Doz Ayarı Gerekmez',
        detail: 'Standart 600 mg q12sa güvenle uygulanır; haftalık tam kan izlenir.',
        tone: 'emerald',
      },
      {
        childPugh: 'Child-Pugh B (7–9 puan)',
        badge: 'Standart Doz • Yakın Trombosit İzlemi',
        detail: 'Klirenste hafif azalma olabilir; özellikle bazal trombosit <150.000 ise haftada 2× tam kan önerilir.',
        tone: 'amber',
      },
      {
        childPugh: 'Child-Pugh C (10–15 puan)',
        badge: 'Yüksek Birikim & Laktik Asidoz Riski!',
        detail:
          'Ağır sirozda Linezolid klirensi %40–50 düşer ve Cmin hızla >10–15 mg/L’ye tırmanır → derin trombositopeni ve fatal Tip B laktik asidoz riski çok yüksektir; alternatif ajan veya TDM (300 mg q12sa) önerilir!',
        tone: 'rose',
      },
    ],
    dualOrganNote:
      'Kombine Siroz (Child-Pugh C) + ABH/KBY Hastası: Hem non-renal hepatik klirens hem renal atılım eşzamanlı bozulduğundan Linezolid toksik düzeylere hızla ulaşır (erken ağır trombositopeni + refrakter laktik asidoz!). Bu hasta grubunda pnömoni dışı endikasyonda Daptomisin/Vankomisin tercih edilmeli; Linezolid zorunluysa TDM + 48–72 saatte bir tam kan ve arteriyel laktat izlenmelidir.',
  },
  geriatricObesity: {
    geriatricReductionBadge: 'Geriatri: Resmi Azaltım Yok — Ancak >70 Yaşta Yüksek Trombositopeni!',
    geriatricPoints: [
      'Yaşlılarda (>70–75 yaş) gizli GFR düşüşü ve düşük vücut ağırlığı (<60 kg) nedeniyle Linezolid trough düzeyleri belirgin yükselir.',
      'Polifarmasi (SSRI, Tramadol, Amiodaron/antidepresan) nedeniyle serotonin sendromu açısından ev ilaç listesi ameliyat/YBÜ yatışında tek tek taranmalıdır.',
    ],
    obesityWeightScalarBadge: 'Obezitede Sabit 600 mg q12sa (>120–140 kg’da TDM / q8sa Dikkati)',
    obesityPoints: [
      'Erişkinde standart 600 mg q12sa uygulanır; ancak BMI ≥40 (TBW >120–140 kg) hastalarda dağılım hacmi ve klirens arttığından AUC₂₄/MIC yetersiz kalabilir.',
      'Morbid obez ağır MRSA pnömonisi/septik şokta TDM (Cmin 2–7 mg/L) eşliğinde 600 mg q8sa veya sürekli infüzyon değerlendirilir.',
    ],
    clinicalNote:
      'Düşük kilolu yaşlı (<55 kg) + eGFR <40 hastada standart 600 mg q12sa çok hızlı toksik birikime yol açarken, >130 kg morbid obez + ARC hastasında aynı doz yetersiz kalabilir — Linezolid YBÜ’de TDM’den en çok fayda gören antibiyotiklerden biridir.',
  },
  pregnancyLactation: {
    pregnancySummary:
      'İnsan gebeliği verisi sınırlıdır (eski FDA Kategori C); yalnızca ağır MRSA/VRE enfeksiyonlarında beklenen anne yararı olası fetal riske ağır bastığında kullanılır.',
    pregnancyDetails: [
      'Hayvan çalışmalarında yüksek dozlarda embriyotoksisite bildirilmiştir; gebelikte MRSA için ilk sıra genellikle Vankomisin’dir.',
    ],
    lactationSummary:
      'Anne sütüne anlamlı miktarda geçer (infant dozunun ~%6–9’u); TİTCK/Zyvoxid® KÜB emzirme sırasında kullanımını önermez.',
    lactationDetails: [
      'Anne sütüne geçen miktar bebekte GİS flora değişikliği veya nadir hematolojik yan etki potansiyeli taşıdığından tedavi süresince emzirmeye ara verilmesi veya alternatif ajan seçimi önerilir.',
    ],
  },
  adverseEffects: [
    {
      title: 'Miyelosüpresyon — Özellikle Geri Dönüşlü Trombositopeni',
      incidenceOrSeverity: '%10–30 (>14 Gün veya eGFR <30’da %40–60!)',
      detail:
        'Mitokondriyal protein sentezi inhibisyonuyla megakaryosit olgunlaşmasını baskılar (ayrıca sideroblastik anemi ve lökopeni). HAFTALIK TAM KAN zorunludur (eGFR <40 / Child-Pugh C’de haftada 2×!); trombosit bazalden >%50 düşerse veya <50–75.000/µL olursa ilacı kes! (Piridoksin [B6] rutin olarak trombositopeniyi önlemez.)',
      tone: 'rose',
    },
    {
      title: 'Serotonin Sendromu (MAO-A/B İnhibisyonu)',
      incidenceOrSeverity: 'Nadir ama Fatal (Özellikle Metilen Mavisi / Meperidin / SSRI ile!)',
      detail:
        'Hunter kriterleri: Spontan/indüklenebilir klonus, oküler klonus, ajitasyon, diyaferez, hiperrefleksi, hipertoni ve >38,5°C ateş! Tüm serotonerjikleri hemen kes, IV Benzodiazepin + soğutma + Siproheptadin başlat.',
      tone: 'rose',
    },
    {
      title: 'Tip B Laktik Asidoz (Mitokondriyal Toksisite)',
      incidenceOrSeverity: '%1–5 (Ağır / Mortalite ~%25 · Genellikle >2–4 Hafta, Siroz/KBY’de Daha Erken!)',
      detail:
        'Doku hipoperfüzyonu/şok olmaksızın açıklanamayan inatçı yüksek anyon açıklı laktik asidoz, bulantı-kusma ve takipne! İlacı DERHAL kes; destek tedavisi ve ağır asidemide CRRT/bikarbonat uygula.',
      tone: 'rose',
    },
    {
      title: 'Optik Nöropati & Periferik Nöropati (>28 Gün)',
      incidenceOrSeverity: 'Uzamış Tedavide (>28 Gün) Artan Risk',
      detail:
        'Ağrısız görme keskinliği azalması, renkli görme bozukluğu (diskromatopsi), skotom ve eldiven-çorap parestezi. Optik nöropati ilaç kesilince genellikle düzelir, periferik nöropati kalıcı olabilir → >28 günde aylık oftalmoloji şarttır!',
      tone: 'amber',
    },
    {
      title: 'Hipoglisemi (Özellikle İnsülin / Sülfonilüre Alan Diyabetiklerde) & GİS Yan Etkileri',
      incidenceOrSeverity: '%1–5 • MAO İnhibisyonu',
      detail:
        'MAO inhibisyonu insülin duyarlılığını artırarak diyabetiklerde semptomatik hipoglisemi yapabilir; öte yandan 300 mL IV torbadaki 15 g dekstroz infüzyon sırasında hiperglisemi yaratabilir — sık KŞ takibi gerekir. Ayrıca dilde renk değişikliği ve diyare (C. difficile riski Klindamisin’e göre daha düşüktür) görülebilir.',
      tone: 'indigo',
    },
  ],
  specialClinicalCautions: [
    {
      title: 'Ameliyathanede Vazopleji & Metilen Mavisi Tuzağı!',
      detail:
        'Kalp cerrahisi (KPB sonrası) veya septik şok vazoplejisinde kurtarma olarak IV Metilen Mavisi (kendisi de çok güçlü bir MAO-A inhibitörüdür!) verilmeden önce hastanın YBÜ order’ında Linezolid olup olmadığı MUTLAKA kontrol edilmelidir! Linezolid alan hastada vazopleji için Metilen Mavisi yerine Hidroksikobalamin (Vitamin B12a) veya Anjiyotensin II seçilmelidir.',
    },
    {
      title: 'Perioperatif Opioid & Vazopressör Seçimi',
      detail:
        'Linezolid alan cerrahi hastasında Meperidin (Petidin), Tramadol ve Metadon KESİNLİKLE YASAKTIR! Analjezide Morfin, Hidromorfon veya Oksikodon (serotonerjik potansiyeli en düşük opioidler!) ilk tercihtir; Fentanil/Remifentanil fenilpiperidin sınıfından olup düşük riskli kabul edilse de eşzamanlı SSRI/SNRI alan hastada dikkatli izlem gerektirir. Hipotansiyonda Efedrin yerine direkt Noradrenalin/Fenilefrin düşük dozdan titre edilir!',
    },
    {
      title: 'Nöroaksiyel Anestezi & Linezolid Trombositopenisi',
      detail:
        'Özellikle >10–14 gündür Linezolid alan veya eGFR <40 / sirozlu hastada spinal/epidural girişim veya epidural kateter çekimi öncesinde güncel (son 24 saat) TROMBOSİT SAYISI mutlaka görülmelidir!',
    },
    {
      title: 'Bilinmeyen Laktat Yüksekliği (Sepsis Kötüleşmesi mi, Linezolid Tip B Laktik Asidozu mu?)',
      detail:
        'YBÜ’de hemodinamisi ve ScvO₂/kapiller dolumu iyi olan, enfeksiyonu gerileyen bir hastada laktat paradoksal olarak yükselmeye devam ediyorsa sepsis progresyonu sanıp sıvı/antibiyotik artırmadan önce Linezolid ilişkili Tip B mitokondriyal laktik asidozu düşün!',
    },
  ],
  deepPharmacodynamics: {
    receptorMechanism: {
      title: '1. Kademe — 50S Ribozomal Alt Birim / 23S rRNA P-Bölgesi Bağlanması',
      summary:
        'Linezolid, bakteriyel 50S ribozomal alt birimin peptidil transferaz merkezindeki (PTC) A/P sınır bölgesine yüksek afiniteyle yerleşerek fMet-tRNA’nın P-bölgesine doğru konumlanmasını sterik olarak bloke eder.',
      points: [
        '30S alt birim + mRNA + fMet-tRNA + 50S birleşmesiyle oluşan fonksiyonel 70S başlangıç kompleksi kurulamaz — protein sentezi henüz 1. peptid bağı oluşmadan durur.',
        'Direnç gelişimi (23S rRNA G2576T nokta mutasyonu veya plazmid kaynaklı cfr metiltransferaz geni) nadirdir ancak uzun süreli yetersiz dozajda ortaya çıkabilir.',
      ],
    },
    intracellularSignaling: {
      title: '2. Kademe — Bakteriyel Ekzotoksin Durdurma & İnsan Mitokondriyal 55S Homolojisi',
      summary:
        'Bakteride mRNA çevirisini en baştan kestiği için Panton-Valentine Lökosidin (PVL), α-hemolizin ve TSST-1 gibi virülans toksinlerinin sentezi dakikalarda durur; ancak ökaryotik mitokondriyal ribozomlarla yapısal homoloji taşır.',
      points: [
        'Evrimsel endosimbiyoz nedeniyle insan mitokondrilerindeki 55S ribozomun 16S rRNA’sı bakteriyel 23S rRNA’ya çok benzer → yüksek/uzamış Linezolid maruziyeti mtDNA kodlu Kompleks I, III, IV ve V alt birimlerinin sentezini baskılar.',
        'Oksidatif fosforilasyonun (OXPHOS) çökmesi pirüvatı anaerobik laktata kaydırarak Tip B laktik asidoz, kemik iliği megakaryosit baskılanması (trombositopeni) ve yüksek ATP bağımlı retinal ganglion/optik sinir hasarı (optik nöropati) yaratır.',
      ],
    },
    tissueOrganSystems: [
      {
        systemTitle: 'Pulmoner Parankim & Alveoler ELF',
        tissueTarget: 'Epitelyal Kaplayıcı Sıvı (ELF) & Alveoler Makrofajlar',
        accent: 'teal',
        points: [
          'Amfipatik yapısı ve düşük protein bağlanması (%31) sayesinde ELF konsantrasyonu eşzamanlı plazma düzeyinin %100–400’üne ulaşır — MRSA HAP/VAP tedavisinde Daptomisin’in (sürfaktan inaktivasyonu!) ve Vankomisin’in (düşük ELF) açık önüne geçer.',
        ],
      },
      {
        systemTitle: 'Santral Sinir Sistemi & Sinaptik MAO-A/B',
        tissueTarget: 'Presinaptik Serotonerjik / Noradrenerjik Terminaller & BOS',
        accent: 'rose',
        points: [
          'BOS geçişi ~%65–70 olup MSS enfeksiyonlarında çok etkilidir; ancak aynı yüksek MSS geçişi beyindeki MAO-A ve MAO-B enzimlerini geri dönüşlü olarak inhibe eder.',
          'Serotonin (5-HT) ve noradrenalin yıkımı yavaşladığından Metilen Mavisi, Meperidin, Tramadol veya SSRI/SNRI eklendiğinde sinaptik aralıkta ani 5-HT taşması (Serotonin Sendromu) gelişir.',
        ],
      },
      {
        systemTitle: 'Hematopoetik Sistem & Mitokondriyal Metabolizma',
        tissueTarget: 'Kemik İliği Megakaryositleri & Karaciğer/Kas Mitokondrileri',
        accent: 'amber',
        points: [
          'Trombositopeni büyük ölçüde maruziyet-süre bağımlıdır (Cmin >8 mg/L veya >14 gün); ilaç kesildikten sonra 1–2 haftada geri döner.',
          'eGFR <30–40 ve Child-Pugh C sirozda artan sistemik maruziyet hem trombositopeniyi hem de Tip B laktik asidozu belirgin hızlandırır.',
        ],
      },
      {
        systemTitle: 'Optik Sinir & Periferik Aksonlar',
        tissueTarget: 'Retinal Ganglion Hücreleri & Uzun Periferik Aksonlar',
        accent: 'indigo',
        points: [
          'Retinal ganglion hücrelerinin miyelinsiz aksonları vücuttaki en yüksek mitokondri yoğunluğuna sahiptir → >28 gün Linezolid kullanımında LHON’a benzer ağrısız santral skotom ve renkli görme kaybı gelişebilir.',
        ],
      },
    ],
    synergyAndCeiling: {
      title: '4. Kademe — TDM Penceresi (2–7 mg/L), Etkinlik vs Toksisite Dengesi',
      summary:
        'Linezolid’in terapötik penceresi dar değildir ancak YBÜ hastalarındaki uç farmakokinetik değişkenlik (ARC vs KBY/siroz) standart 600 mg q12sa dozunda hem yetersiz maruziyet hem de ağır toksisiteye yol açabilir.',
      points: [
        'Trough (Cmin) <2 mg/L → ARC/morbid obez/septik şokta tedavi başarısızlığı ve direnç seçilimi riski.',
        'Trough (Cmin) >8 mg/L → >%50 trombositopeni ve artmış Tip B laktik asidoz olasılığı; bu aralıkta doz aralığını uzatmak veya 300 mg q12sa’ya inmek toksisiteyi dramatik azaltır.',
      ],
    },
    clinicalPearls: [
      'MRSA pnömonisi = Linezolid (ELF >%100–400; Daptomisin ASLA!). MRSA/VRE bakteriyemi-endokardit = Vankomisin/Daptomisin ön planda!',
      'Linezolid alan hastada ameliyathanede 4 şeyden uzak dur: (1) Metilen Mavisi, (2) Meperidin/Tramadol/Metadon, (3) Efedrin, (4) Ketojenik diyetteki 15 g’lık IV glukoz yükü!',
      'Haftalık tam kan (eGFR <40 veya sirozda haftada 2×!) ve açıklanamayan laktat artışında Tip B laktik asidoz taraması hayat kurtarır.',
    ],
  },
  referencesAndInteractions: {
    drugName: 'Linezolid',
    structuredInteractions: [
      {
        severity: 'X',
        agent: 'Metilen Mavisi (IV Vazopleji / Methemoglobinemi Tedavisi) & Diğer MAO-A/B İnhibitörleri (Selejilin, Rasajilin, Safinamid, Fenelzin)',
        mechanism: 'Güçlü sinerjik geri dönüşlü/geri dönüşsüz MAO-A inhibisyonu ile sinaptik 5-HT yıkımının tamamen durması.',
        clinicalEffect: 'Dakikalar–saatler içinde ölümcül Serotonin Sendromu (hipertermi >40°C, klonus, rijidite, otonomik fırtına, kardiyovasküler kollaps).',
        management: 'MUTLAK KAÇIN! Linezolid alan hastada vazopleji için Metilen Mavisi yerine Hidroksikobalamin (Vit B12a) veya Anjiyotensin II kullan; Parkinson MAO-B inhibitörleri son 14 günde alındıysa Linezolid yerine Vankomisin/Daptomisin seç!',
      },
      {
        severity: 'X',
        agent: 'Serotonerjik Opioidler (Meperidin / Petidin, Tramadol, Metadon, Dekstrometorfan)',
        mechanism: 'SERT (serotonin geri alım) inhibisyonu + Linezolid MAO-A inhibisyonu kombinasyonu.',
        clinicalEffect: 'Ağır Serotonin Sendromu, konvülsiyon, hipertermi ve deliryum.',
        management: 'KESİNLİKLE KONTRENDİKE! Perioperatif analjezide serotonerjik potansiyeli olmayan Morfin, Hidromorfon veya Oksikodon (+ Parasetamol/rejyonal) tercih et.',
      },
      {
        severity: 'D',
        agent: 'SSRI / SNRI / TCA Antidepresanlar (Fluoksetin, Sertralin, Venlafaksin, Duloksetin, Amitriptilin) & Yüksek Doz Fentanil',
        mechanism: 'Artmış sinaptik serotonin birikimi + Linezolid kaynaklı MAO-A inhibisyonu (Fluoksetin’in aktif metaboliti 5 haftaya kadar kalır!).',
        clinicalEffect: 'Orta-ağır Serotonin Sendromu riski (özellikle çoklu serotonerjik + Fentanil kombinasyonunda).',
        management: 'Mümkünse Linezolid yerine Vankomisin/Daptomisin/Teikoplanin seç; Linezolid zorunluysa serotonerjik ajanı geçici kes ve 2 hafta boyunca Hunter kriterleri açısından yakın izle.',
      },
      {
        severity: 'D',
        agent: 'İndirekt Sempatomimetikler (Efedrin, Psödoefedrin) & Direkt Katekolaminler (Noradrenalin, Adrenalin, Dopamin)',
        mechanism: 'Presinaptik noradrenalin depolarının MAO inhibisyonuyla artması ve salınımın potansiyalizasyonu.',
        clinicalEffect: 'Efedrin ile abartılı hipertansif kriz ve taşiaritmi; direkt vazopressörlere artmış pressör duyarlılık.',
        management: 'İndirekt Efedrin’den kaçın! Direkt vazopressörleri (Noradrenalin/Fenilefrin/Adrenalin) standarttan düşük başlangıç dozuyla dikkatle titre et.',
      },
      {
        severity: 'C',
        agent: 'Rifampisin (Güçlü Enzim / P-gp İndükleyici) & Mitokondriyal Toksinler (Metformin, Uzun Yüksek Doz Propofol)',
        mechanism: 'Rifampisin Linezolid AUC’sini %30–35 düşürür; Metformin/Propofol ise mitokondriyal laktik asidoz riskini artırır.',
        clinicalEffect: 'Rifampisin ile subterapötik Linezolid düzeyi; Metformin/Propofol ile aditif Tip B laktik asidoz riski.',
        management: 'Rifampisin kombinasyonunda TDM (veya alternatif) düşün; seri arteriyel laktat izle.',
      },
    ],
    references: [
      {
        authors: 'Wunderink RG, Niederman MS, Kollef MH, Shorr AF, Kunkel MJ, Baruch A, et al.',
        title: 'Linezolid in methicillin-resistant Staphylococcus aureus nosocomial pneumonia: a randomized, controlled study (ZEPHyR Trial)',
        journal: 'Clinical Infectious Diseases',
        year: 2012,
        note: 'MRSA nozokomiyal pnömonisinde Linezolid’in (600 mg q12sa) Vankomisin’e göre daha yüksek klinik başarı (%57,6 vs %46,6) ve daha düşük nefrotoksisite gösterdiği dönüm noktası RCT.',
      },
      {
        authors: 'Kalil AC, Metersky ML, Klompas M, Muscedere J, Sweeney DA, Palmer LB, et al.',
        title: 'Management of Adults With Hospital-acquired and Ventilator-associated Pneumonia: 2016 Clinical Practice Guidelines by the IDSA and ATS',
        journal: 'Clinical Infectious Diseases',
        year: 2016,
        note: 'HAP/VAP MRSA ampirik ve hedefe yönelik tedavisinde Linezolid (600 mg IV q12sa) ve Vankomisin eşdeğer birinci basamak önerisi.',
      },
      {
        authors: 'Pea F, Viale P, Cojutti P, Del Pin B, Zamparini E, Furlanut M.',
        title: 'Therapeutic drug monitoring may improve safety outcomes of long-term treatment with linezolid in adult patients',
        journal: 'Journal of Antimicrobial Chemotherapy',
        year: 2012,
        note: 'Linezolid TDM penceresinin (hedef trough 2–7 mg/L; >8 mg/L yüksek trombositopeni riski) ve böbrek/karaciğer yetmezliğinde doz bireyselleştirmesinin temel kanıtı.',
      },
      {
        authors: 'Pfizer PFE İlaçları A.Ş. (TİTCK Onaylı) & US FDA Drug Safety Communication.',
        title: 'Zyvoxid® 2 mg/mL IV İnfüzyon Çözeltisi Kısa Ürün Bilgisi (KÜB) & FDA Serotonin Syndrome Warning (Linezolid + Serotonergic Drugs / Methylene Blue)',
        journal: 'TİTCK / FDA',
        year: 2023,
        note: 'Türkiye 600 mg/300 mL torba (50,24 mg/mL glukoz), pediatrik q8sa dozaj, haftalık tam kan, >28 gün oftalmoloji ve Metilen Mavisi/SSRI serotonin sendromu güvenliği.',
      },
    ],
    drugsComUrl: 'https://www.drugs.com/monograph/linezolid.html',
    medscapeUrl: 'https://reference.medscape.com/drug-interactionchecker',
    medscapeLabel: 'Medscape İlaç Etkileşim Kontrolü',
  },
};
