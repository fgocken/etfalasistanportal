import { ComorbidityDefinition } from '../../types/comorbidities';

export const congenitalFibrinogenDisorders: ComorbidityDefinition = {
  id: 'congenital-fibrinogen-disorders',
  name: 'Konjenital Fibrinojen Bozuklukları — Afibrinojenemi · Hipofibrinojenemi · Disfibrinojenemi (ORPHA:98880 / 101041 / 98881 · Clauss vs Antijen · Paradoksal Tromboz & Fibrinojen Konsantresi)',
  englishName: 'Congenital Fibrinogen Disorders (Afibrinogenemia, Hypofibrinogenemia & Dysfibrinogenemia · ORPHA:98880)',
  shortCode: 'Fibrinojen Bozuklukları',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:98880',
  aliases: [
    'Afibrinogenemia',
    'Hypofibrinogenemia',
    'Dysfibrinogenemia',
    'Afibrinojenemi',
    'Hipofibrinojenemi',
    'Disfibrinojenemi',
    'Faktör I Eksikliği',
    'Factor I Deficiency',
    'Fibrinojen Konsantresi',
    'Clauss Fibrinojen',
    'FIBTEM',
    'ORPHA:98880',
    'ORPHA:101041',
    'ORPHA:98881',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:98880 / 101041 / 98881) · Afibrinojenemide PT, aPTT & TT Ölçülemez (∞) · Clauss vs Antijen Oranı!',
      tone: 'rose',
    },
    {
      label: 'Hedef Fibrinojen (Clauss): Majör Cerrahi ≥ 1,5 g/L · Minör ≥ 1,0 g/L · Gebelik/Doğum ≥ 1,5–2,0 g/L (ROTEM FIBTEM!)',
      tone: 'amber',
    },
    {
      label: '1. Basamak: Fibrinojen Konsantresi (50–70 mg/kg, t½ 3–4 gün) veya Kriyopresipitat — Aşırı Yükleme (> 2,0–2,5 g/L) = TROMBOZ!',
      tone: 'indigo',
    },
    {
      label: 'PARADOKSAL TROMBOZ TUZAĞI: Hem Afibrinojenemi Hem Trombotik Disfibrinojenemi Arteriyel/Venöz Tromboz Yapar → LMWH Dengesi!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'EAHAD / ISTH Congenital Fibrinogen Guidelines · UKHCDO 2021 · Orphanet (ORPHA:98880 / 101041 / 98881) · Stoelting 8th Ed.',
  summary:
    'Faktör I (fibrinojen) genlerindeki (FGA, FGB, FGG) mutasyonlarla oluşan afibrinojenemi (< 0,1 g/L — ORPHA:98880), hipofibrinojenemi (0,1–1,5 g/L — ORPHA:101041) ve niteliksel disfibrinojenemi (ORPHA:98881); hem yaşamı tehdit eden cerrahi/intrakraniyal kanamaya hem de paradoksal arteriyel/venöz tromboza yol açar. Perioperatif yönetim; Clauss fonksiyonel fibrinojen ve ROTEM FIBTEM eşliğinde 1. basamak Fibrinojen Konsantresi (hedef minör ≥ 1,0 g/L, majör ≥ 1,5 g/L), aşırı yüklemeden kaçınma, disfibrinojenemide trombotik fenotipin (LMWH!) tanınması ve obstetrik/nöraksiyel eşiklerin titizlikle korunmasına dayanır.',
  redFlagBanner: {
    title: 'Konjenital Fibrinojen Bozukluklarında (ORPHA:98880 / 98881) 5 Kritik Anestezi Kuralı',
    message:
      '1) Clauss Fonksiyonel vs Antijenik Fibrinojen & Ölçülemez PT/aPTT Tuzağı: Afibrinojenemide (< 0,1 g/L) PT, aPTT ve trombin zamanı (TT) pıhtı oluşmadığı için sonsuz/ölçülemez çıkar; Disfibrinojenemide ise antijenik fibrinojen normal görünse de fonksiyonel (Clauss) fibrinojen düşüktür ve TT/Reptilaz zamanı uzundur! Ameliyat öncesi fenotipi (kanayıcı vs trombotik disfibrinojenemi!) ve bazal Clauss fibrinojen + ROTEM FIBTEM değerini mutlaka teyit et! 2) 1. Basamak Replasman — Fibrinojen Konsantresi (Hedef ≥ 1,0–1,5 g/L, ASLA Aşırı Yükleme!): Standart TDP büyük hacim (TACO!) gerektirdiğinden 1. basamak saf Fibrinojen Konsantresidir (yoksa Kriyopresipitat). EAHAD/ISTH hedefleri: Minör cerrahi ≥ 1,0 g/L (trough > 0,5–1,0), Majör cerrahi/nöroşirürji/doğum ≥ 1,5 g/L (pik 1,5–2,0 g/L; 1 g konsantre 70 kg erişkinde ~+0,25–0,30 g/L artırır; yarı ömür 3–4 gün!). Fibrinojeni > 2,0–2,5 g/L üzerine çıkarmak tromboz riskini katlar! 3) PARADOKSAL TROMBOZ TUZAĞI (Hem Afibrinojenemide Hem Disfibrinojenemide!): Fibrin pıhtısı dolaşımdaki serbest trombini bağlayıp nötralize eden “antitrombin I” işlevi görür — afibrinojenemide serbest trombin kontrolsüz kalır; disfibrinojenemilerin ~%20’si ise fibrinolize dirençli pıhtı yapan TROMBOTİK fenotiptir! Bu nedenle fibrinojen replasmanı sırasında (veya trombotik disfibrinojenemide!) arteriyel/venöz tromboz (DVT, PE, inme, MI!) gelişebilir — hematolojiyle mekanik IPC ve seçilmiş vakalarda profilaktik LMWH dengesi kurulur! 4) Traneksamik Asit (TXA) & Nöraksiyel Blok Sınırları: Kanayıcı hipo/disfibrinojenemide mukozal cerrahi için TXA yararlıdır; ANCAK trombotik fenotipte veya afibrinojenemide yüksek doz fibrinojen konsantresiyle birlikte rutin TXA trombozu alevlendirebilir (hematoloji onayı şart!). Nöraksiyel blok (spinal/epidural) ancak kanama fenotipi kontrol altındayken, Clauss fibrinojen ≥ 1,5 g/L düzeyinde sabitlenip hematoloji onayı alındığında düşünülebilir (kontrolsüz afibrinojenemide KESİN ✕!). 5) Obstetrik Anestezi & Kötü Yara İyileşmesi / Spontan Dalak Rüptürü: Gebelikte fibrinojen plasental implantasyon için şarttır — afibrinojenemide doğum ve sezaryen sırasında hedef ≥ 1,5–2,0 g/L tutulmazsa masif postpartum hemoraji ve plasenta dekolmanı gelişir! Ayrıca afibrinojenemi hastaları spontan dalak rüptürü, intrakraniyal kanama ve bozulmuş yara iyileşmesi açısından yüksek risklidir — IM enjeksiyon, NSAİİ ve Aspirin KESİN ✕!',
  },
  cockpitHighlights: [
    {
      label: 'Tanı & Yatak Başı İzlem',
      value: 'Clauss · TT · ROTEM FIBTEM',
      detail: 'Afibrinojenemide PT/aPTT = ∞! Disfibrinojenemide antijen normal, Clauss düşük + TT uzun! FIBTEM A5/MCF ile titre et!',
      tone: 'rose',
    },
    {
      label: 'Fibrinojen Hedefleri',
      value: 'Minör ≥ 1,0 · Majör ≥ 1,5 g/L',
      detail: '1. basamak Fibrinojen Konsantresi (50–70 mg/kg, t½ 3–4 gün) veya Kriyopresipitat! Pik > 2,0–2,5 g/L aşma (tromboz!)!',
      tone: 'amber',
    },
    {
      label: 'Paradoksal Tromboz!',
      value: 'Antitrombin-I Kaybı · LMWH',
      detail: 'Afibrinojenemi & trombotik disfibrinojenemi (%20!) ağır DVT/PE/arteriyel tromboz yapar → IPC + hematolojiyle LMWH!',
      tone: 'indigo',
    },
    {
      label: 'Obstetrik & Nöraksiyel',
      value: 'Doğum ≥ 1,5–2,0 · IM/NSAİİ ✕',
      detail: 'Nöraksiyel yalnız Clauss ≥ 1,5 g/L + hematoloji onayıyla! Trombotik fenotipte TXA ✕; IM enjeksiyon & NSAİİ kesin ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Fibrinojenin (Faktör I) İkili Görevi (Pıhtı İskelesi + Antitrombin I): Karaciğerde sentezlenen fibrinojen, trombinle fibrine dönüşerek son pıhtı ağını kurar ve trombosit GPIIb/IIIa köprülemesini sağlar. Aynı zamanda fibrin, serbest trombini hapseden “antitrombin I” görevi görür — afibrinojenemide bu fren kalktığından trombin aktivitesi artıp paradoksal arteriyel/venöz tromboz oluşur.',
    'Üç Klinik Fenotip Farkı: (1) Afibrinojenemi (< 0,1 g/L, otozomal resesif — ORPHA:98880): Yenidoğan göbek kordonu kanaması, ağır mukozal/eklem/İKK, spontan dalak rüptürü, yara iyileşmesi bozukluğu ve paradoksal tromboz. (2) Hipofibrinojenemi (0,1–1,5 g/L — ORPHA:101041): Düzeyle orantılı kanama (bazı mutasyonlarda karaciğerde fibrinojen birikimi → fibrozis/siroz!). (3) Disfibrinojenemi (otozomal dominant — ORPHA:98881): Yapısal olarak bozuk fibrinojen; %55 asemptomatik, %25 kanama, %20 fibrinolize dirençli pıhtılarla ağır TROMBOZ!',
    'Laboratuvar & Viskoelastik Profil: Clauss yöntemi fonksiyonel fibrinojeni, immünolojik test ise fibrinojen antijenini ölçer (Disfibrinojenemide Clauss/Antijen oranı < 0,7!). Afibrinojenemide PT, aPTT ve TT ölçülemez; ROTEM FIBTEM düz çizgidir. Fibrinojen konsantresinin plazma yarı ömrü 3–4 gündür (ancak majör cerrahi ve kanamada tüketimle kısalır).',
    'Obstetrik & Yara İyileşmesi Riski: Fibrinojen trofoblast tutunması ve yara matriksi için vazgeçilmezdir — tedavisiz afibrinojenemide erken düşük, plasenta dekolmanı, postpartum masif kanama ve cerrahi yara ayrılması sık görülür.',
  ],
  severityClassification: {
    title: 'Konjenital Fibrinojen Fenotipi ve Cerrahi Replasman / Tromboprofilaksi Matrisi',
    rows: [
      {
        stage: 'Fenotip 1 — Asemptomatik / Hafif Hipofibrinojenemi (Clauss 1,0–1,5 g/L · Kanama Öyküsü Yok)',
        criteria:
          'Düşük kanama riskli yüzeyel/minör cerrahi; aile veya kişisel tromboz öyküsü yok.',
        anestheticImplication:
          'Çoğunlukla ek replasman gerekmez (sınırda/mukozal işlemde TXA + yedek Fibrinojen Konsantresi hazır tut); Clauss ≥ 1,0 g/L doğrula.',
      },
      {
        stage: 'Fenotip 2 — Afibrinojenemi (< 0,1 g/L) veya Ağır Hipofibrinojenemi (< 0,5–1,0 g/L)',
        criteria:
          'PT/aPTT/TT uzun veya ölçülemez; majör cerrahi, travma, gebelik/doğum veya İKK riski.',
        anestheticImplication:
          'İNSİZYON ÖNCE FİBRİNOJEN KONSANTRESİ! Minör ≥ 1,0 g/L · Majör/Doğum ≥ 1,5 g/L (pik ≤ 2,0 g/L — aşırı yükleme ✕!) + FIBTEM + IPC (± LMWH)!',
      },
      {
        stage: 'Fenotip 3 — Kanayıcı Disfibrinojenemi (Clauss Düşük · Antijen Normal · Kanama Öyküsü +)',
        criteria:
          'TT ve Reptilaz zamanı uzun, aile/kişisel mukozal veya cerrahi kanama öyküsü mevcut.',
        anestheticImplication:
          'Majör cerrahide Fibrinojen Konsantresi (hedef fonksiyonel Clauss ≥ 1,5 g/L) + TXA (tromboz öyküsü yoksa!) + ROTEM FIBTEM izlemi!',
      },
      {
        stage: 'Fenotip 4 — Trombotik Disfibrinojenemi (Önceki DVT / PE / Arteriyel Tromboz veya Trombotik Mutasyon)',
        criteria:
          'Fonksiyonel Clauss düşük görünse bile hasta kanamadan çok ölümcül tromboza yatkındır!',
        anestheticImplication:
          'RUTİN FİBRİNOJEN KONSANTRESİ & TXA VERME! Zorunlu post-op LMWH + IPC uygula; yalnızca aktif kanama gelişirse dikkatli düşük doz fibrinojen!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Ameliyat Öncesi Fenotipi (Kanayıcı vs Trombotik) Ayır ve Clauss + ROTEM FIBTEM ile Yönet',
      content:
        'Disfibrinojenemi tanılı bir hastada yalnızca düşük Clauss sayısına bakarak refleksle yüksek doz fibrinojen ve TXA vermek trombotik fenotipte ölümcül PE/inme tetikleyebilir! Pre-op hematoloji notundan kişisel/ailesel kanama-tromboz fenotipi doğrulanır, Clauss fibrinojen ve ROTEM FIBTEM ile tedavi titre edilir.',
    },
    {
      number: 2,
      title: '1. Basamak Fibrinojen Konsantresi ile Hedefi Tuttur (≥ 1,0–1,5 g/L), Ancak > 2,0–2,5 g/L Aşırı Yüklemeden Kaçın',
      content:
        'TDP düşük fibrinojen içeriği nedeniyle TACO yapar; 1. basamak Fibrinojen Konsantresi (50–70 mg/kg; erişkinde 1 g ~+0,25–0,30 g/L), yoksa Kriyopresipitat (10 ünite ≈ 2–2,5 g fibrinojen!) kullanılır. İnsizyon 30–60 dk önce hedefe (minör ≥ 1,0, majör/doğum ≥ 1,5 g/L) ulaşılır; yarı ömrü 3–4 gün olduğundan post-op 24–48 saatte bir Clauss kontrolüyle yara iyileşene dek sürdürülür.',
    },
    {
      number: 3,
      title: 'Paradoksal Tromboza Karşı Mekanik IPC + Hematolojiyle LMWH Dengesini Kur',
      content:
        'Afibrinojenemide yüksek doz replasman sırasında ve trombotik disfibrinojenemide arteriyel/venöz tromboz riski gerçektir! Tüm majör cerrahilerde indüksiyon öncesi IPC başlatılır; afibrinojenemide fibrinojen > 1,0–1,5 g/L hedefinde tutulduğunda ve tüm trombotik disfibrinojenemilerde hematoloji onayıyla profilaktik LMWH eklenir.',
    },
    {
      number: 4,
      title: 'Nöraksiyel Eşiği (≥ 1,5 g/L), IM/NSAİİ Yasağı & Hepatik Birikim / Dalak Rüptürü Farkındalığını Koru',
      content:
        'Nöraksiyel blok yalnızca Clauss fibrinojen ≥ 1,5 g/L (ve trombotik/LMWH zamanlaması uyumlu!) olduğunda hematoloji onayıyla değerlendirilir. IM enjeksiyon, kör nazal entübasyon ve NSAİİ/Aspirin yasaktır. Hipofibrinojenemili hastada karaciğerde anormal fibrinojen birikimine bağlı KCFT/fibrozis ve afibrinojenemide spontan dalak rüptürü akılda tutulur.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Fonksiyonel Fibrinojen (Clauss) & ROTEM FIBTEM',
      direction: 'stable',
      target: 'Minör ≥ 1,0 g/L · Majör / Doğum ≥ 1,5 g/L (Pik ≤ 2,0 g/L!) · FIBTEM A5 ≥ 10–12 mm',
      rationale:
        '1,0–1,5 g/L altı cerrahi kanama yapar; > 2,0–2,5 g/L aşırı yükleme ise afibrinojenemi/disfibrinojenemide tromboz tetikler.',
    },
    {
      parameter: 'Hemostaz Kofaktörleri & Hemodinami',
      direction: 'stable',
      target: 'Isı ≥ 36,5 °C · pH ≥ 7,35 · iCa²⁺ ≥ 1,10 · Hipertansif Pik ✕ (İKK / Dikiş Kanaması!)',
      rationale:
        'Hipotermi ve asidoz fibrin polimerizasyonunu yavaşlatır; hipertansif pikler intrakraniyal ve cerrahi saha kanamasını artırır.',
    },
    {
      parameter: 'Tromboz – Kanama Dengesi',
      direction: 'stable',
      target: 'IPC Tüm Vakalarda · Trombotik Fenotip / Stabil Replasman Sonrası Hematolojiyle LMWH',
      rationale:
        'Fibrinojen bozukluklarında cerrahi hem kanama hem de paradoksal DVT/PE/arteriyel tromboz açısından çift yönlü risk taşır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Trombotik Disfibrinojenemide Rutin Fibrinojen Konsantresi / TXA & Afibrinojenemide > 2,0–2,5 g/L Aşırı Replasman',
        detail:
          'Fibrinolize dirençli pıhtı oluşturan trombotik fenotipte fibrinojen ve TXA yüklemesi ani PE, inme ve arteriyel tromboz tetikler.',
        alternative: 'Trombotik fenotipte LMWH + IPC; kanayıcı fenotipte Clauss/FIBTEM rehberliğinde hedefe titre Fibrinojen Konsantresi.',
      },
      {
        agent: 'NSAİİ’ler, Aspirin (Kanayıcı Fenotipte!), IM Enjeksiyon, Kör Nazal Entübasyon & Kontrolsüz Afibrinojenemide Nöraksiyel Blok',
        detail:
          'Primer trombosit blokajı ve mukozal/nöral travma durdurulamayan kanama ve spinal epidural hematom yapar.',
        alternative: 'Parasetamol + IV PCA opioidler; fibrinojen ≥ 1,5 g/L sağlanmadan hiçbir invaziv/nöraksiyel girişim yapmama.',
      },
      {
        agent: 'Fibrinojen Replasmanı İçin 1. Basamak Olarak Yüksek Hacimli TDP Kullanmak',
        detail:
          '1,5 g/L hedefi için litrelerce TDP gerekir → TACO (akciğer ödemi) ve TRALI riski çok yüksektir.',
        alternative: '1. basamak saf Fibrinojen Konsantresi; bulunamıyorsa Kriyopresipitat.',
      },
    ],
    caution: [
      {
        agent: 'Afibrinojenemide Fibrinojen Konsantresi ile Eş Zamanlı Traneksamik Asit (TXA)',
        detail:
          'Yüksek doz fibrinojen replasmanı sırasında eş zamanlı TXA paradoksal tromboz riskini artırabilir.',
        alternative: 'Yalnızca mukozal kanamalarda ve hematoloji onayıyla, tromboz öyküsü yoksa sınırlı sürede kullan.',
      },
      {
        agent: 'Hipofibrinojenemide Eşlik Eden Karaciğer Depo Hastalığı (Fibrozis / Siroz)',
        detail:
          'Bazı FGG mutasyonları hepatositlerde fibrinojen agregatları biriktirerek gizli karaciğer fibrozisi/sirozu yapar.',
        alternative: 'Pre-op KCFT, albümin ve trombosit kontrol et; hepatotoksik ilaçları ve Parasetamol dozunu ayarla.',
      },
    ],
    preferred: [
      {
        agent: 'Saf Fibrinojen Konsantresi (ROTEM FIBTEM & Clauss Rehberliğinde) + Atravmatik Genel Anestezi',
        detail:
          'Düşük hacimle öngörülebilir pıhtı gücü sağlar, TACO’yu önler ve aşırı yükleme trombozundan korur.',
      },
      {
        agent: 'Aralıklı Pnömatik Kompresyon (IPC) + Trombotik Fenotip / Uygun Replasman Altında LMWH (Enoksaparin)',
        detail:
          'Konjenital fibrinojen bozukluklarının gözden kaçan en büyük komplikasyonu olan perioperatif trombozu engeller.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Profilaktik Fibrinojen Konsantresi (Afibrinojenemi — Haftalık / Gebelik Rejimi)',
        action: 'individualize',
        actionLabel: 'Cerrahi / Doğum Hedefine Yükselt (İnsizyon Öncesi ≥ 1,0–1,5 g/L; Gebelikte ≥ 1,5–2,0 g/L!)',
        timing: 'İndüksiyon 30–60 dk önce yükleme bolusu; post-op 24–48 sa arayla Clauss kontrolüyle yara iyileşene dek sürdür',
        rationale:
          'Cerrahi tüketim yarı ömrü kısalttığından bazal profilaksi dozu ameliyat için yetersizdir.',
      },
      {
        drugClass: 'Kronik Antikoagülanlar (Trombotik Disfibrinojenemi veya Geçmiş Afibrinojenemi Trombozu)',
        action: 'individualize',
        actionLabel: 'Hematolojiyle Köprüle · Hemostaz Sağlanır Sağlanmaz LMWH’yi Yeniden Başlat!',
        timing: 'Standart ASRA/ESAIC sürelerine göre kes, trombotik fenotipte gereksiz uzun antikoagülan boşluğu bırakma',
        rationale:
          'Trombotik disfibrinojenemide postoperatif DVT/PE/inme riski çok yüksektir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Afibrinojenemi / Ağır Hipofibrinojenemide Fibrinojen Konsantresi (veya Kriyopresipitat) Stoğu Hazır Değil, Fenotip (Kanayıcı vs Trombotik) Netleşmemiş veya Clauss < 1,0–1,5 g/L (Majör Cerrahide) İse',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Hematoloji Fenotip Doğrulaması & Fibrinojen Konsantresi Replasmanı Sağla',
      detail:
        'Hazırlıksız cerrahi hem durdurulamayan hemoraji hem de yanlış yönetimde paradoksal tromboz riski taşır.',
    },
    {
      condition: 'Fenotip Netleştirilmiş, Kanayıcı Tiplerde İnsizyon Önce Clauss ≥ 1,0–1,5 g/L (FIBTEM Doğrulanmış) ve Yedek Konsantre Hazır; Trombotik Fenotipte LMWH/IPC Planlı',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (ROTEM FIBTEM · Aşırı Yükleme ✕ · IPC ± LMWH)',
      detail:
        'Hedefe yönelik fibrinojen yönetimi ve tromboz farkındalığıyla cerrahi güvenle yürütülebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Alt tip (afibrinojenemi, hipofibrinojenemi, disfibrinojenemi), kişisel/ailesel kanama vs tromboz öyküsü, önceki gebelik/düşük/postpartum kanama veya dalak rüptürü, karaciğer hastalığı ve antikoagülan kullanımı sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Clauss fonksiyonel fibrinojen + antijenik fibrinojen (oran!), PT, aPTT, Trombin Zamanı (TT), Reptilaz zamanı, bazal ROTEM (FIBTEM/EXTEM), tam kan, KCFT (hepatik birikim!), böbrek fonksiyonları ve kan grubu + antikor tarama.',
      ],
      optimizationAndConsults: [
        'Hematoloji konsültasyonuyla insizyon öncesi Fibrinojen Konsantresi dozu (hedef ≥ 1,0–1,5 g/L, pik ≤ 2,0 g/L), post-op idame gün sayısı, TXA uygunluğu ve IPC/LMWH tromboprofilaksi planı yazılı alınır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Atravmatik Genel Anestezi (İlk Tercih): Nöraksiyel blok yalnızca Clauss ≥ 1,5 g/L hedefi stabil sağlandığında, trombotik/LMWH zamanlaması uyumluysa ve hematoloji onayı varsa bireysel değerlendirilir.',
      ],
      monitoringAndAccess: [
        'Yatak Başı ROTEM / TEG (FIBTEM A5/MCF — En Hızlı Hedef Doğrulaması!), Fibrinojen Yüklemesi Sonrası US-Rehberli Damar Yolu ve Majör Cerrahide İnvaziv Arteriyel Hat (seri Clauss fibrinojen ve Hb!).',
      ],
      airwayManagement: [
        'Replasman Sonrası Atravmatik Oral Video Laringoskopi (Kör Nazal Girişim ✕!): Mukozal kanama riskine karşı nazik oral entübasyon uygulanır.',
      ],
      inductionAndMaintenance: [
        'İnsizyon 30–60 dk Önce Fibrinojen Konsantresi + FIBTEM Doğrulaması: 50–70 mg/kg Fibrinojen Konsantresi (veya 10 Ü Kriyopresipitat) infüze edilir; masif kanama varsa ek dozlar Clauss/FIBTEM’e göre titre edilir (2,0–2,5 g/L üstüne çıkma!).',
      ],
      ventilationFluidPosition: [
        'Normotermi (≥ 36,5 °C) · iCa²⁺ ≥ 1,10 · IPC Başlatma: Hipotermi fibrin ağını zayıflatır; indüksiyon öncesi IPC takılarak paradoksal venöz tromboz önlenir.',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz, Tansiyon Fırlamasız Yumuşak Ekstübasyon: İKK ve dikiş hattı kanamasını önlemek için hipertansif piklerden kaçınılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Seri Clauss Fibrinojen (24–48 sa Arayla) + Çift Yönlü Kanama & Tromboz İzlemi: Yara iyileşmesi (genelde 5–10 gün) tamamlanana dek hedef trough (> 0,5–1,0 g/L) korunur; aynı anda bacak şişliği, dispne, göğüs ağrısı veya nörolojik bulgu (paradoksal tromboz!) taranır.',
      ],
      analgesiaStrategy: [
        'Kanayıcı Fenotipte NSAİİ’siz & IM’siz Multimodal Analjezi: Parasetamol (KCFT uygunsa!) ve IV PCA opioidler kullanılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Yara Ayrılması, Geç Kanama & Erken Tromboprofilaksi: Düşük fibrinojen yara iyileşmesini bozduğundan erken replasman kesiminden kaçınılır; trombotik fenotipte veya replasman altındaki yüksek VTE riskli afibrinojenemide LMWH hematolojiyle erken başlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'fibrinogen-disorders-pearls',
      title: 'Konjenital Fibrinojen Bozukluklarında 4 Kritik Ameliyathane İncisi',
      badge: 'EAHAD · ORPHA:98880 / 98881 · FIBTEM',
      tone: 'indigo',
      items: [
        '1. “Afibrinojenemide Hem PT Hem aPTT Sonsuz — Demek ki Karaciğer Yetmezliği/DIC Var!” Yanılgısı: PT ve aPTT testlerinin son noktası fibrin pıhtısı oluşumudur — fibrinojen sıfırken diğer tüm faktörler %100 normal olsa bile PT, aPTT ve TT sonsuz (> 120–300 sn) çıkar! Hemen Clauss fibrinojen ve FIBTEM bak.',
        '2. “Fibrinojeni Sıfır Olan Hasta Pıhtı Atmaz” Efsanesi: Afibrinojenemide pıhtı oluşmadığı halde serbest trombini hapseden fibrin (antitrombin I) olmadığı için trombositler aşırı aktive olur — özellikle yüksek doz fibrinojen konsantresi infüzyonu sonrası ağır arteriyel ve venöz tromboz gelişebilir!',
        '3. Disfibrinojenemide Antijen Normal Çıkar — Clauss’a Bakmadan Ameliyata Girme: İmmünolojik fibrinojen normal (3,0 g/L) görünürken fonksiyonel Clauss 0,6 g/L olabilir; üstelik hastanın kanayıcı mı yoksa trombotik (%20!) mutasyon mu taşıdığı mutlaka hematoloji dosyasından doğrulanmalıdır!',
        '4. Gebelikte / Sezaryende Hedef Daha Yüksektir (≥ 1,5–2,0 g/L): Normal gebeliğin 3. trimesterinde fibrinojen fizyolojik olarak 4–6 g/L’ye çıkar — afibrinojenemili gebede doğumda ≥ 1,5–2,0 g/L hedeflenmezse plasenta ayrılır ayrılmaz durdurulamayan postpartum hemoraji gelişir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Afibrinojenemik Hemoraji / Dalak Rüptürü / Postpartum Kanama veya Paradoksal Tromboz Krizi',
    subtitle: 'Kanamada Acil Fibrinojen Konsantresi (50–70 mg/kg · FIBTEM!) · Trombozda Aşırı Replasmanı Durdur + Hematolojiyle UFH / LMWH!',
    triggers: [
      'Afibrinojenemi/hipofibrinojenemide masif cerrahi/postpartum kanama, spontan dalak rüptürü veya intrakraniyal kanama',
      'Fibrinojen replasmanı sırasında veya trombotik disfibrinojenemide ani PE, DVT, arteriyel oklüzyon veya inme',
    ],
    recognition: [
      'KANAMA KRİZİ: Pıhtılaşmayan yaygın cerrahi/uterin kanama, ROTEM FIBTEM düz çizgi (A5 < 5 mm), Clauss < 1,0 g/L ve hipovolemik şok.',
      'PARADOKSAL TROMBOZ: Ani hipoksemi/RV yüklenmesi (PE), akut ekstremite iskemisi/soğukluk, göğüs ağrısı veya fokal nörolojik defisit.',
    ],
    immediateSteps: [
      '1. MASİF KANAMADA ACİL FİBRİNOJEN YÜKLEMESİ: Derhal 50–70 mg/kg (erişkinde 3–4 g) IV FİBRİNOJEN KONSANTRESİ (yoksa 10–15 ünite Kriyopresipitat!) uygula — hedef Clauss ≥ 1,5 g/L (postpartum/İKK’da 1,5–2,0 g/L) ve FIBTEM A5 ≥ 10–12 mm!',
      '2. HEMOSTAZ DESTEĞİ: ES + normotermi (≥ 36,5 °C) + iCa²⁺ ≥ 1,10 + pH ≥ 7,35 sağla; tromboz öyküsü yoksa kanayıcı fenotipte 1 g IV TXA değerlendir; spontan dalak rüptürü/cerrahi kaynakta acil hemostaz yap.',
      '3. PARADOKSAL TROMBOZ KRİZİNDE: Ek fibrinojen infüzyonunu ve TXA’yı derhal durdur! Acil görüntüleme (BT anjiyo/Doppler) sonrası hematolojiyle derhal terapötik IV UFH veya LMWH başlat (afibrinojenemide kanama eşiği için Clauss’ı güvenli minimal bantta [~0,5–1,0 g/L] dengeleyerek!).',
      '4. YBÜ & SERİ İZLEM: 6–12 saatte bir Clauss fibrinojen, ROTEM FIBTEM, Hb ve organ perfüzyon takibiyle YBÜ’de stabilize et.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon & Hemostaz Protokolünü Aç',
  },
  quickChecklist: [
    'Fibrinojen bozukluğu alt tipi (afibrinojenemi / hipofibrinojenemi / kanayıcı vs trombotik disfibrinojenemi) ve Clauss + antijen düzeyi teyit edildi',
    'Kanayıcı tiplerde insizyon 30–60 dk önce Fibrinojen Konsantresi (minör ≥ 1,0, majör/doğum ≥ 1,5 g/L; pik ≤ 2,0 g/L!) ve ROTEM FIBTEM hazırlandı',
    'Trombotik disfibrinojenemide rutin fibrinojen/TXA dışlandı; IPC + erken post-op LMWH planlandı',
    'Nöraksiyel blok için Clauss ≥ 1,5 g/L + hematoloji onayı şartı; IM enjeksiyon, kör nazal entübasyon ve NSAİİ yasağı doğrulandı',
    'Post-op 5–10 gün seri Clauss (24–48 sa arayla), yara iyileşmesi ve paradoksal tromboz izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Fibrinojen Konsantresi · Kriyopresipitat & ROTEM FIBTEM)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Pulmoner Emboli (PE) Acil Protokolü (Afibrinojenemi & Trombotik Disfibrinojenemi Trombozu)',
      href: '#arac=emergencies&sub=pe',
      badge: 'Acil',
    },
    {
      label: 'Hemofili A & B (Faktör Eksikliği Replasman İlkeleri & Atravmatik Hava Yolu Karşılaştırması)',
      href: '#arac=comorbidities&sub=hemophilia-a-and-b',
      badge: 'Hematoloji',
    },
    {
      label: 'Venöz Tromboemboli — DVT / PE (Paradoksal Tromboz & Antikoagülasyon Dengesi)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Vasküler',
    },
    {
      label: 'Enoksaparin / LMWH Protokolü (Trombotik Disfibrinojenemi & Replasman Altında VTE Koruması)',
      href: '#tedavi=enoxaparin',
      badge: 'İlaç',
    },
    {
      label: 'Heparin (UFH) Protokolü (Akut Paradoksal Trombozda Hızlı Titre Antikoagülasyon)',
      href: '#tedavi=heparin',
      badge: 'İlaç',
    },
    {
      label: 'Traneksamik Asit (TXA) Protokolü (Kanayıcı Fenotipte Adjuvan — Trombotik Fenotipte ✕!)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Casini A, Undas A, Palla R, Thachil J, de Moerloose P; ISTH Subcommittee on Factor XIII and Fibrinogen. Diagnosis and classification of congenital fibrinogen disorders: communication from the SSC of the ISTH. J Thromb Haemost. 2018;16(9):1887–1890 & Mumford AD et al; UKHCDO Guidelines on Rare Coagulation Disorders.',
      type: 'guideline',
      note: 'Clauss vs antijen oranı, minör (≥ 1,0 g/L) ve majör/obstetrik (≥ 1,5 g/L) fibrinojen hedefleri, 1. basamak Fibrinojen Konsantresi ve trombotik disfibrinojenemi yönetimi.',
    },
    {
      citation:
        'Orphanet (ORPHA:98880 — Familial afibrinogenemia; ORPHA:101041 — Familial hypofibrinogenemia; ORPHA:98881 — Familial dysfibrinogenemia) & Kietaibl S et al; ESAIC 2023 Perioperative Bleeding Guidelines.',
      type: 'orphan',
      note: 'Afibrinojenemide paradoksal antitrombin-I kaybı trombozu, ROTEM FIBTEM rehberliği, aşırı yükleme sınırı ve gebelik/doğum protokolleri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Peyvandi F et al. Rare Bleeding Disorders (Haemophilia / Blood Rev).',
      type: 'textbook',
      note: 'Ölçülemez PT/aPTT tuzağı, spontan dalak rüptürü, hepatik fibrinojen depo hastalığı ve nöraksiyel/perioperatif hemostaz güvenliği.',
    },
  ],
};
