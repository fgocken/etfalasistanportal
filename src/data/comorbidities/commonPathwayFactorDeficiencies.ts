import { ComorbidityDefinition } from '../../types/comorbidities';

export const commonPathwayFactorDeficiencies: ComorbidityDefinition = {
  id: 'common-pathway-factor-deficiencies',
  name: 'Ortak Yol Faktör Eksiklikleri — Faktör II (Protrombin) · Faktör V · Faktör X (ORPHA:328 / 326 / 325 · Hem PT Hem aPTT Uzun · FV’de Yalnız TDP/Trombosit & FII/FX’te 4F-PCC Tromboz Sınırı)',
  englishName: 'Common Pathway Factor Deficiencies — Factor II, V & X (ORPHA:328 / 326 / 325)',
  shortCode: 'Faktör II · V · X',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:328',
  aliases: [
    'Factor X Deficiency',
    'Faktör X Eksikliği',
    'Faktör 10 Eksikliği',
    'Stuart-Prower',
    'Factor V Deficiency',
    'Faktör V Eksikliği',
    'Faktör 5 Eksikliği',
    'Owren Hastalığı',
    'Parahemofili',
    'Prothrombin Deficiency',
    'Factor II Deficiency',
    'Faktör II Eksikliği',
    'Faktör 2 Eksikliği',
    'Protrombin Eksikliği',
    'Kombine FV FVIII',
    'ORPHA:328',
    'ORPHA:326',
    'ORPHA:325',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:328 / 326 / 325) · Ortak Yol İmzası: HEM PT HEM aPTT BİRLİKTE UZUN (Fibrinojen & TT Normal)!',
      tone: 'rose',
    },
    {
      label: 'Faktör V (ORPHA:326): SAF KONSANTRESİ & PCC’DE FV YOK! Tek Replasman TDP (15–20 mL/kg → TACO!) + Refrakterde TROMBOSİT!',
      tone: 'amber',
    },
    {
      label: 'Faktör X (ORPHA:328 · t½ 40–60 sa) & Faktör II (ORPHA:325 · t½ 60–72 sa): Saf FX veya 4F-PCC (20–30 IU/kg) — Tekrar Dozda TROMBOZ/DIC!',
      tone: 'indigo',
    },
    {
      label: 'Gizli Tuzaklar: AL Amiloidozda Edinsel FX Eksikliği · Kombine FV + FVIII · Nöraksiyel Eşiği (> %30–40) & IM/NSAİİ ✕!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'UKHCDO Rare Coagulation Disorders Guidelines · EN-RBD Study · Orphanet (ORPHA:328 / 326 / 325) · Stoelting 8th Ed.',
  summary:
    'Ortak pıhtılaşma yolunda yer alan Faktör X (Stuart-Prower — ORPHA:328), Faktör V (Owren/Parahemofili — ORPHA:326) ve Faktör II (Protrombin — ORPHA:325) eksiklikleri; normal fibrinojen/TT yanında hem PT hem aPTT’yi birlikte uzatarak mukozal, cerrahi, eklem ve intrakraniyal kanamalara yol açar. Perioperatif yönetim ürüne özgü hayati farklılıklar taşır: FV için saf konsantre veya PCC bulunmadığından tek plazma tedavisi TDP (TACO izlemi!) ve refrakter kanamada trombosit içi FV desteğidir; FX ve FII’de ise uzun yarı ömürlü (40–72 sa) saf FX konsantresi veya 4-Faktörlü PCC kullanılırken kümülatif tromboz/DIC sınırları gözetilir.',
  redFlagBanner: {
    title: 'Ortak Yol Faktör Eksikliklerinde (FII · FV · FX) 5 Kritik Anestezi Kuralı',
    message:
      '1) Ortak Yol Laboratuvar İmzası (Hem PT Hem aPTT Uzun · Fibrinojen & TT Normal!): Karaciğer yetmezliği, Vitamin K eksikliği ve DIC dışlandığında izole faktör eksikliğinde hem PT hem aPTT’nin birlikte uzaması FII, FV veya FX eksikliğini gösterir (Kombine FV + FVIII eksikliği de unutulmamalıdır!). Replasman planı ve hedef aktivite doğrulanmadan hiçbir elektif cerrahi veya invaziv girişim başlatılmaz! 2) Faktör V Eksikliğinde (ORPHA:326) PCC ETKİSİZDİR — Tek Çare TDP (+ Refrakterde Trombosit Transfüzyonu!): Saf FV konsantresi mevcut değildir ve 4-Faktörlü PCC yalnızca Vitamin K bağımlı faktörleri (II, VII, IX, X) içerdiğinden FV EKSİKLİĞİNDE SIFIR ETKİLİDİR! Tedavi 15–20 mL/kg TDP yüklemesi (hedef FV > %15–25; yarı ömür 12–36 sa → 5–10 mL/kg/12–24 sa) ile TACO (akciğer ödemi!) korumasıdır! TDP’ye yanıtsız ağır kanamada veya volüm yükü sınırında TROMBOSİT TRANSFÜZYONU hayat kurtarır (trombosit α-granülleri ~%20 yüksek aktif FV taşır!) + TXA! 3) Faktör X (ORPHA:328 · t½ 40–60 sa) & Faktör II (ORPHA:325 · t½ 60–72 sa) — Saf FX veya 4F-PCC & Kümülatif Tromboz / DIC Sınırı: FX eksikliği nadir faktörler içinde en ağır kanama fenotiplerinden biridir (İKK, göbek kordonu, hemartroz!). FX için varsa Saf Plazma FX Konsantresi (25 IU/kg; hedef > %20–40, majör > %40–50), yoksa veya FII eksikliğinde 4-Faktörlü PCC (20–30 IU/kg; hedef > %20–40!) kullanılır. Hem FX (40–60 sa) hem FII (60–72 sa) çok uzun yarı ömürlüdür — 4F-PCC’nin gereksiz sık tekrarlanması diğer K-bağımlı faktörleri aşırı biriktirip TROMBOZ ve DIC tetikler! 4) İki Kritik Gizli Tuzak (AL Amiloidozda Edinsel FX Eksikliği & Kombine FV + FVIII): Erişkinde yeni gelişen izole FX eksikliği aksi kanıtlanana dek SİSTEMİK AL AMİLOİDOZ’dur (amiloid fibrilleri dolaşımdaki FX’u sünger gibi emer — standart PCC/FX çok hızlı tükenir, yüksek doz veya rFVIIa gerekebilir ve kardiyak amiloidoz taranmalıdır!). FV düşük bulunan hastada mutlaka FVIII de ölçülür (Kombine FV + FVIII eksikliğinde TDP’ye ek olarak FVIII veya DDAVP gerekir!). 5) Nöraksiyel Blok Sınırı, Atravmatik Hava Yolu & IM / NSAİİ Yasağı: Kontrolsüz FII, FV veya FX eksikliğinde nöraksiyel blok KESİN ✕ (yalnızca replasmanla hedef aktivite > %30–40 doğrulandığında hematoloji onayıyla bireysel değerlendirme — ağır vakada genel anestezi!). IM enjeksiyon, kör nazal entübasyon ve NSAİİ/Aspirin kesinlikle yasaktır!',
  },
  cockpitHighlights: [
    {
      label: 'Ortak Yol İmzası',
      value: 'PT ↑ + aPTT ↑ · TT Normal',
      detail: 'Fibrinojen & TT normalken hem PT hem aPTT uzar! KBH/K-vit/siroz/DIC dışla; FV düşükse FVIII’i de (FV+FVIII!) kontrol et!',
      tone: 'rose',
    },
    {
      label: 'Faktör V (PCC Etkisiz!)',
      value: 'TDP 15–20 mL/kg + Trombosit!',
      detail: 'Saf FV konsantresi & PCC’de FV YOK! TACO izle! Ağır/refrakter kanamada trombosit (α-granül FV!) + TXA hayat kurtarır!',
      tone: 'amber',
    },
    {
      label: 'Faktör X & Faktör II',
      value: 'Saf FX / 4F-PCC · t½ 40–72 sa',
      detail: 'FX (t½ 40–60 sa) & FII (60–72 sa) → 20–30 IU/kg 4F-PCC (veya saf FX)! Sık PCC tekrarı tromboz/DIC yapar — D-dimer izle!',
      tone: 'indigo',
    },
    {
      label: 'Amiloidoz FX & Güvenlik',
      value: 'AL Amiloidoz · IM/NSAİİ ✕',
      detail: 'Erişkinde edinsel FX eksikliği = AL Amiloidoz (hızlı tüketim + kalp tutulumu!)! Replasman öncesi nöraksiyel/IM/nazal ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Ortak Pıhtılaşma Yolu (Protrombinaz Kompleksi: FXa + FVa → FII → Trombin): Faktör X ve kofaktörü Faktör V birlikte protrombinaz kompleksini kurarak Faktör II’yi (protrombini) trombine çevirir. Bu üç faktörden herhangi birinin eksikliğinde hem ekstrinsik (PT) hem intrinsik (aPTT) yol birlikte uzar; fibrinojen ve trombin zamanı (TT) normal kalır.',
    'Faktör V (ORPHA:326 — Owren Hastalığı) ve Trombosit Rezervi: Plazma FV’si yanında toplam vücut FV’sinin ~%20’si trombosit α-granüllerinde kısmen aktive ve inhibitörlere dirençli halde depolanır — bu yüzden bazı ağır plazma FV (< %1) hastaları beklenenden hafif kanarken, TDP’ye yanıtsız/TACO sınırlı ağır kanamalarda trombosit transfüzyonu son derece güçlü lokal hemostaz sağlar! Ayrıca LMAN1/MCFD2 mutasyonuyla Kombine FV + FVIII eksikliği görülebilir.',
    'Faktör X (ORPHA:328 — Stuart-Prower) & AL Amiloidoz Bağlantısı: Konjenital ağır FX eksikliği (< %1) nadir faktörler içinde en ağır kanama tablosuna (yenidoğan İKK, hemartroz, GİS kanaması) sahiptir; hemostaz için %20–40 (majör %40–50) gerekir. Edinsel FX eksikliğinin en ünlü nedeni sistemik AL amiloidozda dalak/karaciğer amiloid fibrillerinin FX’u dolaşımdan hızla bağlamasıdır (replasman yarı ömrü dramatik kısalır!).',
    'Faktör II / Protrombin Eksikliği (ORPHA:325): Tam protrombin yokluğu embriyonik dönemde ölümcüldür; klinik vakalar hipoprotrombinemi (düzey %2–30) veya disprotrombinemidir. Yarı ömrü 60–72 saattir — 4F-PCC ile tek yükleme günlerce etki eder ancak gereksiz tekrarlar FVII/FIX/FX birikimiyle tromboz/DIC oluşturur.',
  ],
  severityClassification: {
    title: 'Ortak Yol Faktör Eksiklikleri (FII · FV · FX) Karşılaştırmalı Cerrahi Replasman Matrisi',
    rows: [
      {
        stage: 'Faktör V Eksikliği (ORPHA:326 · t½ 12–36 sa · Hedef > %15–25)',
        criteria:
          'PT & aPTT uzun; saf FV konsantresi YOK, 4F-PCC etkisiz; majör/mukozal cerrahi veya aktif kanama.',
        anestheticImplication:
          'İnsizyon ÖNCE 15–20 mL/kg TDP (± TXA), ardından 5–10 mL/kg/12–24 sa (TACO izle!). Refrakter kanama/TACO sınırında TROMBOSİT transfüzyonu!',
      },
      {
        stage: 'Kombine Faktör V + Faktör VIII Eksikliği (ORPHA:35909 / LMAN1-MCFD2)',
        criteria:
          'FV ve FVIII birlikte %5–30 bandında; PT hafif-orta uzun, aPTT belirgin uzun.',
        anestheticImplication:
          'TDP (FV için!) + FVIII Konsantresi veya hafif vakada DDAVP (FVIII için!) + TXA birlikte planlanır!',
      },
      {
        stage: 'Faktör X Eksikliği (ORPHA:328 · t½ 40–60 sa · Hedef Minör > %20, Majör > %40–50)',
        criteria:
          'En ağır kanayıcı nadir faktörlerden; PT, aPTT ve RVVT uzun (erişkinde AL Amiloidoz dışla!).',
        anestheticImplication:
          '1. Basamak Saf Plazma FX Konsantresi (25 IU/kg) veya 4F-PCC (20–30 IU/kg; 24–48 sa arayla, tromboz/DIC izle!).',
      },
      {
        stage: 'Faktör II — Protrombin Eksikliği (ORPHA:325 · t½ 60–72 sa · Hedef Minör > %20, Majör > %30–40)',
        criteria:
          'Hipoprotrombinemi veya disprotrombinemi; PT & aPTT uzun, uzun 60–72 saatlik yarı ömür.',
        anestheticImplication:
          '4-Faktörlü PCC (20–30 IU/kg; yoksa TDP 15–20 mL/kg) + TXA! Uzun t½ nedeniyle sık PCC tekrarından kaçın (tromboz/DIC ✕!).',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Faktör V Eksikliğinde 4F-PCC’nin Etkisiz Olduğunu Bil — TDP + TACO Koruması ve Refrakterde Trombosit Kullan',
      content:
        '4-Faktörlü PCC yalnızca FII, FVII, FIX ve FX içerir — FV eksikliğinde hiçbir fayda sağlamaz ve gereksiz tromboz riski ekler! FV eksikliğinde insizyon öncesi 15–20 mL/kg TDP ile > %15–25 hedeflenir; kalp/akciğer hastasında TACO gelişimini önlemek için yavaş infüzyon/diüretik planlanır ve dirençli kanamada α-granül FV kaynağı olarak trombosit transfüzyonu + TXA eklenir.',
    },
    {
      number: 2,
      title: 'Faktör X ve FII’de Saf FX Konsantresi veya 4F-PCC Kullan; Uzun Yarı Ömür (40–72 sa) Nedeniyle Kümülatif Trombozdan Kaçın',
      content:
        'FX eksikliğinde varsa saf plazma FX konsantresi (tromboz riski en düşük ürün!), yoksa veya FII eksikliğinde 4-Faktörlü PCC (20–30 IU/kg) tercih edilir. Uzun yarı ömürler (FX 40–60 sa, FII 60–72 sa) nedeniyle post-op 24–48 saatte bir faktör düzeyi görülmeden kör PCC tekrarı yapılmaz — aşırı PCC birikimi DIC, DVT/PE ve MI tetikler!',
    },
    {
      number: 3,
      title: 'İki Özel Örtüşmeyi Daima Tara: Erişkinde AL Amiloidoz (Edinsel FX) ve Kombine FV + FVIII',
      content:
        'Yaşlı/erişkin hastada aile öyküsü olmadan izole FX eksikliği saptandıysa AL amiloidoz (kardiyak/renal amiloidoz, makroglossi zor hava yolu, hızla tükenen FX!) mutlaka araştırılır. FV eksikliği tanısı alan her hastada eşlik eden FVIII eksikliği dışlanır.',
    },
    {
      number: 4,
      title: 'Replasman Öncesi Nöraksiyel Blok, IM Enjeksiyon, Kör Nazal Entübasyon ve NSAİİ/Aspirini Kesin Yasakla',
      content:
        'Hem PT hem aPTT uzunken hiçbir invaziv girişim veya nöraksiyel blok yapılmaz! Hedef replasman (FV > %20–25, FII/FX > %30–40) insizyon ve entübasyondan 30–60 dk önce tamamlanır; ağır vakalarda nöraksiyel yerine atravmatik oral VL genel anestezisi tercih edilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Faktör Aktivitesi & Volüm Dengesi',
      direction: 'stable',
      target: 'FV > %15–25 (TDP’de TACO ✕!) · FX > %20–50 (t½ 40–60 sa) · FII > %20–40 (t½ 60–72 sa)',
      rationale:
        'Yetersiz replasman İKK/cerrahi kanama yapar; FV’de aşırı TDP TACO, FII/FX’te aşırı PCC ise tromboz/DIC oluşturur.',
    },
    {
      parameter: 'Hemostaz Kofaktörleri & Hemodinami',
      direction: 'stable',
      target: 'Hipertansif Pik ✕ · Isı ≥ 36,5 °C · pH ≥ 7,35 · iCa²⁺ ≥ 1,10 (TDP Sitrat Hipokalsemisi!)',
      rationale:
        'FV eksikliğinde yüksek hacimli TDP infüzyonu sitrat aracılı hipokalsemi yaparak miyokard depresyonu ve koagülopatiyi ağırlaştırır!',
    },
    {
      parameter: 'PCC Tromboz / DIC İzlemi (FII & FX)',
      direction: 'stable',
      target: 'D-Dimer · Fibrinojen · Trombosit İzlemi · Mekanik IPC (4F-PCC Altında)',
      rationale:
        'Tekrarlayan 4F-PCC dozları FII/FVII/FIX/FX birikimiyle tromboz veya tüketim koagülopatisi başlatabilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Faktör V Eksikliğinde 4-Faktörlü PCC Vermek (Etkisiz!) & FII / FX Eksikliğinde Kör Sık 4F-PCC Yüklemesi',
        detail:
          'PCC içinde FV bulunmaz; FII/FX’te uzun yarı ömre rağmen sık PCC verilmesi tromboz ve DIC tetikler.',
        alternative: 'FV’de TDP (+ refrakterde trombosit + TXA); FX’te mümkünse saf FX konsantresi veya faktör düzeyine göre aralıklı 4F-PCC.',
      },
      {
        agent: 'NSAİİ’ler, Aspirin, IM Enjeksiyon, Kör Nazal Entübasyon & Replasman Öncesi Nöraksiyel Blok',
        detail:
          'Ağır cerrahi/mukozal kanama, retrofaringeal hematom ve spinal epidural hematom riskini katlar.',
        alternative: 'Parasetamol + IV PCA opioidler; replasman sonrası atravmatik oral VL genel anestezisi.',
      },
      {
        agent: '4F-PCC ile Eş Zamanlı Yüksek Doz TXA (Yüksek Tromboz Riskli Yaşlı Hastada!) & FV’de Sitrat Hipokalsemisini Gözden Kaçırmak',
        detail:
          'PCC + TXA kombinasyonu tromboz riskini artırabilir; hızlı TDP infüzyonu iCa²⁺’yi tehlikeli biçimde düşürür.',
        alternative: 'PCC + TXA kararını hematolojiyle bireyselleştir; TDP infüzyonu sırasında seri iCa²⁺ kontrolü ve IV Kalsiyum replasmanı yap.',
      },
    ],
    caution: [
      {
        agent: 'Faktör V Eksikliğinde Kalp/Böbrek Yetmezlikli Hastada 15–20 mL/kg TDP Yüklemesi (TACO!)',
        detail:
          '70 kg bir hastada 1.400 mL TDP hızlı verilirse akut akciğer ödemi (TACO) gelişir.',
        alternative: 'TDP’yi yavaş infüze et, gerekirse düşük doz Furosemid ekle ve refrakter kanamada/volüm sınırında trombosit transfüzyonunu kullan!',
      },
      {
        agent: 'AL Amiloidoz İlişkili Edinsel FX Eksikliği',
        detail:
          'Amiloid birikimi hem kardiyak restriktif KMP/otonom hipotansiyon hem de verilen FX’un saatler içinde tükenmesine yol açar.',
        alternative: 'Pre-op TTE/NT-proBNP ile kardiyak amiloidozu değerlendir ve hematolojiyle yüksek doz FX/PCC veya rFVIIa planla.',
      },
    ],
    preferred: [
      {
        agent: 'FV: TDP (+ Refrakterde Trombosit + TXA) · FX: Saf FX Konsantresi / 4F-PCC · FII: 4F-PCC',
        detail:
          'Ortak yol eksikliğine özgü en etkin ve kanıta dayalı hemostazı sağlar.',
      },
      {
        agent: 'Atravmatik Genel Anestezi + Parasetamol & IV PCA + Seri iCa²⁺ / Faktör Aktivitesi İzlemi',
        detail:
          'Hemodinamik ve hemostatik stabiliteyi korur, nöraksiyel hematom ve TACO/hipokalsemi komplikasyonlarını önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Profilaktik FX Konsantresi / 4F-PCC (Ağır FX < %1–5) & Antifibrinolitikler',
        action: 'individualize',
        actionLabel: 'İnsizyon 30–60 dk Önce Cerrahi Hedefe (FX > %40–50, FII > %30–40) Yükselt!',
        timing: 'Post-op 24–48 saatte bir faktör düzeyi ölçülerek 5–10 gün (yara iyileşene dek) sürdürülür',
        rationale:
          'Spontan kanamayı önleyen profilaksi çukuru majör cerrahi için yetersizdir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Hem PT Hem aPTT Uzun · Spesifik Ortak Yol Faktörü (FII / FV / FX) ve Kombine FV+FVIII / AL Amiloidoz Durumu Netleşmemiş veya Hedef Ürün (TDP / Saf FX / 4F-PCC) Hazır Değilse',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Spesifik Faktör Düzeyi, Hematoloji Protokolü & Ürün Replasmanı Sağla',
      detail:
        'Ortak yol eksiklikleri (özellikle FX!) replasman olmadan ağır cerrahi ve intrakraniyal kanama riski taşır.',
    },
    {
      condition: 'Spesifik Faktör Tanımlanmış, İnsizyon Önce Hedef Replasman (FV > %15–25, FII/FX > %20–50) Tamamlanmış ve TACO/Tromboz İzlem Planı Hazır',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Atravmatik VL · Seri iCa²⁺ / Faktör Düzeyi · IM/NSAİİ ✕)',
      detail:
        'Uygun ürün ve zamanlamayla cerrahi güvenle gerçekleştirilebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Eksik ortak yol faktörü (FII, FV veya FX), bazal aktivite %, önceki cerrahi/diş/doğum/İKK kanama öyküsü, Kombine FV+FVIII olasılığı, erişkinde edinsel FX için AL amiloidoz bulguları (makroglossi, kardiyomiyopati, nefrotik sendrom!) ve KVS/kalp yetmezliği (TDP TACO riski!) değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'PT/INR, aPTT, TT, fibrinojen (normal!), spesifik FII, FV, FX (ve FV düşükse FVIII!) aktivite düzeyleri, tam kan/trombosit, KCFT/böbrek fonksiyonları, kan grubu + antikor tarama ve TDP yüklemesi planlanan KVS hastasında TTE.',
      ],
      optimizationAndConsults: [
        'Hematoloji konsültasyonuyla replasman ürünü (FV: TDP + gerekirse trombosit; FX: saf FX konsantresi veya 4F-PCC; FII: 4F-PCC), hedef aktivite ve post-op 24–48 saatlik ölçüm takvimi yazılı belirlenir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Atravmatik Genel Anestezi (İlk Tercih): Replasman öncesi nöraksiyel blok kesin yasaktır; ağır FX/FII/FV eksikliklerinde replasman altında dahi genel anestezi en güvenli seçenektir.',
      ],
      monitoringAndAccess: [
        'Replasman Sonrası US-Rehberli Damar Yolları · FV TDP İnfüzyonunda Seri iCa²⁺ & Akciğer/TACO İzlemi: Yüksek hacimli TDP sitrat hipokalsemisi ve volüm yükü yapar; majör vakada arter hattı (seri PT/aPTT, Hb, iCa²⁺!) açılır.',
      ],
      airwayManagement: [
        'Replasman Sonrası Atravmatik Oral Video Laringoskopi (Kör Nazal ✕!): AL amiloidoz şüphesi varsa makroglossi/laringeal amiloid zor hava yolu açısından VL/FOB hazırlanır.',
      ],
      inductionAndMaintenance: [
        'İnsizyon Öncesi Yükleme + Normotermi + Kalsiyum Desteği: İnsizyondan 30–60 dk önce FV için 15–20 mL/kg TDP, FX/FII için 20–30 IU/kg saf FX veya 4F-PCC tamamlanır; normotermi (≥ 36,5 °C), pH ≥ 7,35 ve iCa²⁺ ≥ 1,10 sürdürülür.',
      ],
      ventilationFluidPosition: [
        'TACO Korumalı Sıvı Yönetimi (FV) · Mekanik IPC (4F-PCC Alan FII/FX) · Nazik Pedleme: TDP verilen hastada ek kristaloid kısıtlanır; 4F-PCC alan hastalarda IPC ile venöz tromboz riski azaltılır.',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz, Hipertansiyonsuz Yumuşak Ekstübasyon: İKK ve cerrahi hematom riskine karşı kan basıncı dalgalanmaları baskılanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Seri Faktör Düzeyi (24–48 sa Arayla) + TACO / DIC / Tromboz İzlemi: Yara iyileşene dek (5–10 gün) hedef trough düzeyleri korunur; 4F-PCC alanlarda D-dimer/fibrinojen/trombosit (DIC!) ve klinik tromboz taranır.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz ve IM Enjeksiyonsuz IV Multimodal Analjezi: Parasetamol ve IV PCA opioidler kullanılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geç Post-Op Kanama & Anti-FV İnhibitörü Farkındalığı: Çok nadir de olsa sığır trombini maruziyeti veya yoğun TDP sonrası edinsel anti-FV inhibitörü gelişebilir (TDP’ye yanıtsız kanamada trombosit transfüzyonu + rFVIIa + immünsüpresyon!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'common-pathway-anesthesia-pearls',
      title: 'Ortak Yol Faktör Eksikliklerinde (FII · FV · FX) 4 Kritik Ameliyathane İncisi',
      badge: 'UKHCDO · ORPHA:328 / 326 / 325',
      tone: 'indigo',
      items: [
        '1. “FV Eksikliğinde Acil 4-Faktörlü PCC Verelim, Hızlıca Düzelsin” = SIFIR ETKİ!: 4-Faktörlü PCC (Cofact/Beriplex/Kcentra) yalnızca II, VII, IX ve X içerir — içinde Faktör V yoktur! FV eksikliğinde tek plazma ürünü TDP’dir; dirençli kanamada ise TROMBOSİT transfüzyonu (α-granül FV!) hayat kurtarır!',
        '2. “Trombosit 260.000, FV Eksikliğinde Neden Trombosit Veriyoruz?”: Trombositlerin α-granüllerinde toplam vücut FV’sinin ~%20’si yüksek hemostatik aktif formda depolanır — ağır kanayan veya TACO sınırındaki FV eksikliği hastasında 1–2 ünite trombosit doğrudan yara yerinde pıhtılaşmayı başlatır!',
        '3. Erişkinde Yeni Ortaya Çıkan İzole FX Eksikliği = AL Amiloidozu Ara!: Konjenital FX eksikliği çocuklukta tanı alır; 60 yaşındaki hastada PT + aPTT uzun ve izole FX %10 ise sistemik AL amiloidoz düşün — amiloid fibrilleri verilen FX’u hızla bağladığı gibi kalp tutulumu (restriktif KMP!) anestezi indüksiyonunda ani arrest yapabilir!',
        '4. FII (60–72 sa) ve FX (40–60 sa) Uzun Yarı Ömürlüdür — Her Gün Kör PCC Yükleme!: 4F-PCC’yi her 12–24 saatte bir faktör düzeyi görmeden tekrarlamak diğer K-bağımlı faktörleri > %150–200’e fırlatıp postoperatif DIC, DVT/PE ve MI tetikler!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Ortak Yol Eksikliğinde (FII · FV · FX) Akut Cerrahi Hemoraji · İKK · TACO veya PCC Trombozu',
    subtitle: 'FV’de TDP + Acil Trombosit + TXA (PCC ✕!) · FX/FII’de Saf FX veya 4F-PCC (20–30 IU/kg) · TACO’da Diürez/NIV!',
    triggers: [
      'FII, FV veya FX eksikliğinde kontrolsüz cerrahi kanama, travma veya intrakraniyal kanama',
      'FV eksikliğinde yüksek hacimli TDP sonrası akut akciğer ödemi (TACO) + sitrat hipokalsemisi veya FII/FX’te tekrarlayan 4F-PCC sonrası tromboz/DIC',
    ],
    recognition: [
      'HEMORAJİK KRİZ: Pıhtı tutmayan yaygın sızıntı, uzayan PT + aPTT, hipovolemik şok veya bilinç kaybı (İKK).',
      'TACO / PCC TROMBOZU: TDP sırasında ani hipoksemi, pembe köpüklü sekresyon ve ↑CVP (TACO) + ↓iCa²⁺; PCC sonrası yükselen D-dimer, düşen fibrinojen/Plt veya akut PE/MI.',
    ],
    immediateSteps: [
      '1. EKSİKLİĞE ÖZGÜ ACİL HEMOSTAZ: FV → 15–20 mL/kg TDP + dirençli/hayati kanamada hemen 1–2 Ü TROMBOSİT (α-granül FV!) + 1 g IV TXA + IV Kalsiyum (iCa²⁺ ≥ 1,10!); FX → 25 IU/kg Saf FX Konsantresi (yoksa 20–30 IU/kg 4F-PCC!); FII → 20–30 IU/kg 4F-PCC (yoksa 15–20 mL/kg TDP)!',
      '2. AL AMİLOİDOZ EDİNSEL FX REFRAKTER KANAMASINDA: Standart PCC/FX hızla tüketiliyorsa hematolojiyle yüksek doz/sık aralık FX veya rFVIIa + TXA değerlendir.',
      '3. TACO GELİŞİRSE (FV TDP YÜKÜ): TDP’yi yavaşlat/durdur, başı yükselt, %100 O₂ / PEEP + IV Furosemid uygula ve ek FV ihtiyacı için düşük hacimli TROMBOSİT transfüzyonuna geç!',
      '4. PCC TROMBOZ / DIC GELİŞİRSE: 4F-PCC ve TXA’yı derhal durdur; seri D-dimer/fibrinojen/faktör düzeyi ve görüntülemeyle YBÜ’de hematolojiyle yönet.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon & Hemostaz Protokolünü Aç',
  },
  quickChecklist: [
    'Spesifik ortak yol faktörü (FII / FV / FX), bazal aktivite %, Kombine FV+FVIII ve (erişkin FX’te) AL Amiloidoz dışlandı',
    'FV eksikliğinde 4F-PCC dışlandı; TDP (15–20 mL/kg) + iCa²⁺ izlemi + TACO önlemi + refrakter kanama için trombosit stoğu hazırlandı',
    'FX ve FII eksikliğinde Saf FX Konsantresi veya 4F-PCC (20–30 IU/kg) hazırlandı; 40–72 saatlik yarı ömre göre aşırı tekrar/DIC önlendi',
    'Replasman öncesi nöraksiyel blok, IM enjeksiyon, kör nazal entübasyon ve NSAİİ/Aspirin kesin yasaklandı',
    'Post-op 24–48 saatte bir faktör düzeyi, D-dimer/fibrinojen (PCC) ve kanama izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Masif Transfüzyon Protokolü — MTP (TDP · Trombosit · 4F-PCC & Kalsiyum Yönetimi)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Özel Tuzaklı Nadir Faktörler — FVII · FXI · FXIII (İzole PT/aPTT & Normal Testli FXIII Karşılaştırması)',
      href: '#arac=comorbidities&sub=rare-factor-vii-xi-xiii-deficiencies',
      badge: 'Hematoloji',
    },
    {
      label: 'Konjenital Fibrinojen Bozuklukları (Ortak Yol Son Basamağı & Fibrinojen Yönetimi)',
      href: '#arac=comorbidities&sub=congenital-fibrinogen-disorders',
      badge: 'Hematoloji',
    },
    {
      label: 'Hemofili A & B (Kombine FV + FVIII Eksikliği & FVIII Replasman Dozu)',
      href: '#arac=comorbidities&sub=hemophilia-a-and-b',
      badge: 'Hematoloji',
    },
    {
      label: 'Hipokalsemi (FV Eksikliğinde Yüksek Hacimli TDP Sitrat Hipokalsemisi)',
      href: '#arac=comorbidities&sub=hypocalcemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Traneksamik Asit (TXA) Protokolü (FV Mukozal Kanamasında Adjuvan — 4F-PCC ile Dikkat!)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (NSAİİ / Aspirin Yasağında Güvenli Analjezi)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Mumford AD, Ackroyd S, Alikhan R, et al; UKHCDO. Guideline for the diagnosis and management of the rare coagulation disorders. Br J Haematol. 2014–2021 & Menegatti M, Peyvandi F. Treatment of rare factor deficiencies other than hemophilia. Blood. 2019;133(5):415–424.',
      type: 'guideline',
      note: 'FV eksikliğinde TDP ve trombosit içi FV desteği, FX’te saf plazma FX konsantresi/4F-PCC, FII uzun yarı ömrü ve 4F-PCC tromboz/DIC sınırı.',
    },
    {
      citation:
        'Orphanet (ORPHA:328 Congenital factor X deficiency; ORPHA:326 Congenital factor V deficiency; ORPHA:325 Congenital prothrombin deficiency) & EN-RBD Consensus.',
      type: 'orphan',
      note: 'Ortak yol laboratuvar profili, Kombine FV+FVIII taraması, AL amiloidoz edinsel FX eksikliği ve hemostatik aktivite eşikleri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Kietaibl S et al; ESAIC 2023 Perioperative Bleeding Guidelines.',
      type: 'textbook',
      note: 'TDP TACO ve sitrat hipokalsemisi koruması, nöraksiyel kontrendikasyonlar ve perioperatif atravmatik anestezi ilkeleri.',
    },
  ],
};
