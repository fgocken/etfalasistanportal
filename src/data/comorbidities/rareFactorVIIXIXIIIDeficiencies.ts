import { ComorbidityDefinition } from '../../types/comorbidities';

export const rareFactorVIIXIXIIIDeficiencies: ComorbidityDefinition = {
  id: 'rare-factor-vii-xi-xiii-deficiencies',
  name: 'Özel Tuzaklı Nadir Faktör Eksiklikleri — Faktör VII · Faktör XI (Hemofili C) · Faktör XIII (ORPHA:327 / 329 / 331 · İzole PT · Mukozal TXA & Tüm Testleri Normal Gecikmiş FXIII Kanaması)',
  englishName: 'Rare Factor VII, XI & XIII Deficiencies (ORPHA:327 / 329 / 331)',
  shortCode: 'Faktör VII · XI · XIII',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:327',
  aliases: [
    'Factor VII Deficiency',
    'Faktör VII Eksikliği',
    'Faktör 7 Eksikliği',
    'Factor XI Deficiency',
    'Faktör XI Eksikliği',
    'Faktör 11 Eksikliği',
    'Hemofili C',
    'Rosenthal Sendromu',
    'Factor XIII Deficiency',
    'Faktör XIII Eksikliği',
    'Faktör 13 Eksikliği',
    'rFVIIa',
    'Gecikmiş Kanama',
    'ORPHA:327',
    'ORPHA:329',
    'ORPHA:331',
  ],
  tags: [
    {
      label: 'Faktör VII (ORPHA:327): İzole Uzun PT/INR · En Kısa Yarı Ömür (3–6 sa!) → DÜŞÜK Doz rFVIIa (15–30 µg/kg, 90 ✕ Tromboz!)',
      tone: 'rose',
    },
    {
      label: 'Faktör XI / Hemofili C (ORPHA:329): İzole Uzun aPTT · Düzeyle Korele Değil! Mukozal/KBB/Üroloji Kanaması → 1. Basamak TXA + TDP!',
      tone: 'amber',
    },
    {
      label: 'Faktör XIII (ORPHA:331 — EN SİNSİ TUZAK!): PT, aPTT, Plt & Fibrinojen TAMAMEN NORMAL! 12–36 sa Gecikmiş Kanama → FXIII Konsantresi!',
      tone: 'indigo',
    },
    {
      label: 'Nöraksiyel Eşiği (FVII > %20–30 · FXI > %30–45 · FXIII > %30–50) · FXI Konsantresi / Yüksek rFVIIa Tromboz Riski & IM/NSAİİ ✕!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'UKHCDO 2021 Rare Bleeding Disorders · ISTH SSC FXIII Guidelines · Orphanet (ORPHA:327 / 329 / 331) · Stoelting 8th Ed.',
  summary:
    'Üç farklı ve kritik anestezi laboratuvar tuzağı barındıran nadir kalıtsal eksiklikler: Faktör VII eksikliği (ORPHA:327 — izole uzun PT, çok kısa 3–6 saat yarı ömür, düşük doz rFVIIa!), Faktör XI eksikliği / Hemofili C (ORPHA:329 — izole uzun aPTT, faktör düzeyiyle uyumsuz mukozal hiperfibrinolitik kanama, TXA + TDP!) ve Faktör XIII eksikliği (ORPHA:331 — tüm rutin PT/aPTT/trombosit/fibrinojen testleri tamamen normal iken ameliyattan 12–36 saat sonra gecikmiş ağır kanama, yara ayrılması ve İKK!).',
  redFlagBanner: {
    title: 'Faktör VII, XI ve XIII Eksikliklerinde (ORPHA:327 / 329 / 331) 5 Kritik Anestezi Kuralı',
    message:
      '1) Faktör XIII Eksikliği (ORPHA:331) = ANESTEZİNİN EN SİNSİ LABORATUVAR TUZAĞI (Rutin Testler %100 NORMAL!): PT, aPTT, TT, trombosit ve fibrinojen TAMAMEN NORMALDİR — hasta ameliyatta normal pıhtılaşır, ancak çapraz bağlanma olmadığından 12–36 SAAT SONRA pıhtı dağılıp şiddetli gecikmiş kanama, yara açılması ve yüksek spontan İKK (%30!) gelişir! Tanı yalnız FXIII aktivitesi (veya ROTEM geç lizis) ile konur; tedavi FXIII Konsantresi (20–40 IU/kg, yarı ömür 9–14 gün; hedef majör > %50, minör > %20–30!) veya Kriyopresipitattır! 2) Faktör VII Eksikliğinde (ORPHA:327) Çok Kısa Yarı Ömür (3–6 sa!) & DÜŞÜK Doz rFVIIa Kuralı (90 µg/kg VERME!): İzole uzun PT/INR (aPTT normal!) yapar; yarı ömrü tüm faktörlerin en kısasıdır (3–6 saat) → uzun ameliyatlarda ve ilk 24–48 saatte 4–6 saatte bir sık tekrar şarttır! Hemofili inhibitöründeki 90 µg/kg yerine DÜŞÜK DOZ rFVIIa (15–30 µg/kg IV, her 4–6 sa; hedef FVII > %15–30!) kullanılır — yüksek doz gereksiz tromboz yapar (rFVIIa yoksa 4F-PCC/TDP)! 3) Faktör XI Eksikliğinde (Hemofili C — ORPHA:329) Düzey ≠ Kanama Riski & Mukozal Fibrinoliz (TXA + TDP!): İzole uzun aPTT yapar ancak kanama şiddeti FXI düzeyinden çok önceki kanama öyküsüne ve cerrahi bölgeye bağlıdır! En ağır kanama yüksek fibrinolitik aktiviteli KBB, ağız/diş, burun ve ürogenital cerrahilerde çıkar → 1. basamak Traneksamik Asit (TXA) + majör/kanayıcı vakada TDP (15–20 mL/kg, TACO dikkat; FXI yarı ömrü 45–52 sa!) veya FXI konsantresidir! 4) FXI Konsantresi ve rFVIIa’da TROMBOZ / DIC Sınırı: Plazma türevli FXI konsantresi yaşlı, obez, KVS riskli veya kanserli hastalarda yüksek arteriyel/venöz tromboz ve DIC riski taşır — hedef FXI > %30–45’i aşma (asla > %70’e çıkarma!) ve FXI konsantresiyle eş zamanlı TXA kullanırken hematoloji onayı al! Aynı şekilde FVII eksikliğinde rFVIIa dozunu 15–30 µg/kg bandında tut! 5) Nöraksiyel Blok Eşikleri, Atravmatik Hava Yolu & Post-Op Geç Kanama İzlemi: Nöraksiyel blok yalnızca yeterli replasman sağlandığında (FVII > %20–30, FXI > %30–45 [kanama öyküsü yoksa bireysel], FXIII > %30–50) ve hematoloji onayıyla düşünülebilir; tümünde IM enjeksiyon, kör nazal entübasyon ve NSAİİ/Aspirin KESİN ✕! Özellikle FXIII’te ilk 48–72 saat geç kanama izlemi hayat kurtarır!',
  },
  cockpitHighlights: [
    {
      label: 'Faktör VII (İzole PT ↑)',
      value: 't½ 3–6 sa · rFVIIa 15–30 µg/kg',
      detail: 'En kısa yarı ömür! İntra-op 4–6 sa tekrar şart! Hemofili dozu (90 µg/kg) VERME (tromboz!) · Hedef > %15–30!',
      tone: 'rose',
    },
    {
      label: 'Faktör XI (İzole aPTT ↑)',
      value: 'Mukozal TXA · TDP / FXI',
      detail: 'Düzeyle uyumsuz! KBB/dental/ürolojide TXA 1. basamak! Majörde TDP (15–20 mL/kg) veya FXI konsantresi (≤ %45, tromboz ✕)!',
      tone: 'amber',
    },
    {
      label: 'Faktör XIII (Testler Normal!)',
      value: 'PT/aPTT Normal · 12–36 sa Kanama!',
      detail: 'Tüm rutin taramalar normal! Gecikmiş kanama & İKK (%30)! FXIII konsantresi (20–40 IU/kg, t½ 9–14 gün) veya Kriyopresipitat!',
      tone: 'indigo',
    },
    {
      label: 'Nöraksiyel & Güvenlik',
      value: 'Replasman Şart · IM/NSAİİ ✕',
      detail: 'FVII > %20–30 · FXI > %30–45 · FXIII > %30–50 + hematoloji onayı! Atravmatik oral VL, IM enjeksiyon ve NSAİİ kesin ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Faktör VII Eksikliği (ORPHA:327 — Ekstrinsik Yol, Otozomal Resesif): Doku faktörüyle birleşip pıhtılaşmayı başlatan FVII eksikliğinde yalnızca PT/INR uzar (aPTT normal!). Klinik şiddet her zaman düzeyle tam paralel olmasa da < %1–2 ağır kanama (İKK, GİS, hemartroz) yapar; hemostaz için çoğu vakada %15–30 aktivite yeterlidir. Yarı ömrü yalnızca 3–6 saattir — bu yüzden tek pre-op doz uzun ameliyatlarda hızla tükenir!',
    'Faktör XI Eksikliği / Hemofili C (ORPHA:329 — İntrinsik Amplifikasyon & TAFI): FXI, trombinle geri aktive olarak hem pıhtıyı güçlendirir hem de TAFI (trombinle aktive olan fibrinoliz inhibitörü) üzerinden pıhtının erimesini engeller. Eksikliğinde izole aPTT uzar; spontan kanama nadirdir ama fibrinolizin çok yoğun olduğu ağız, burun, tonsil, prostat ve uterusta ameliyat sonrası ağır kanama gelişir! Yarı ömrü uzundur (45–52 sa).',
    'Faktör XIII Eksikliği (ORPHA:331 — Fibrin Çapraz Bağlayıcı Transglutaminaz): FXIII, pıhtılaşmanın en son adımında yumuşak fibrin ağını kovalent çapraz bağlarla mekanik ve fibrinolitik olarak dayanıklı hale getirir. PT, aPTT, TT, fibrinojen ve trombosit tamamen normal olduğu için standart pre-op taramada %100 KAÇIRILIR! Yenidoğanda göbek kordonu kanaması, erişkinde 12–36 saat gecikmiş post-op kanama, tekrarlayan düşük, yara açılması ve yüksek spontan İKK (%30) ile seyreder. Yarı ömrü çok uzundur (9–14 gün!).',
    'Hedef Hemostaz Eşikleri & İnhibitör Farkındalığı: Her üç eksiklikte de normalin %100’üne ulaşmak gerekmez — ancak FXI < %1 olan bazı ağır homozigot hastalarda TDP/FXI maruziyeti sonrası anti-FXI inhibitörü gelişebilir (bu vakalarda düşük doz rFVIIa + TXA kullanılır!).',
  ],
  severityClassification: {
    title: 'Faktör VII, XI ve XIII Karşılaştırmalı Laboratuvar, Yarı Ömür ve Replasman Matrisi',
    rows: [
      {
        stage: 'Faktör VII Eksikliği (ORPHA:327 · İzole Uzun PT/INR · t½ 3–6 sa)',
        criteria:
          'Hemostatik eşik ~%15–20 (majör cerrahi > %20–30); ağır (< %1–2) veya önceki cerrahi kanama öyküsü yüksek risk.',
        anestheticImplication:
          'İnsizyon 15–30 dk ÖNCE DÜŞÜK DOZ rFVIIa (15–30 µg/kg IV) → her 4–6 sa tekrarla (kısa t½!)! 90 µg/kg VERME (tromboz!); yoksa 4F-PCC/TDP.',
      },
      {
        stage: 'Faktör XI Eksikliği — Hafif/Orta (%20–60) veya Kanama Öyküsü Yok (ORPHA:329 · İzole Uzun aPTT · t½ 45–52 sa)',
        criteria:
          'Yüzeyel/düşük fibrinolizli cerrahi veya dental/KBB mukozal girişim; kanama öyküsü belirleyicidir.',
        anestheticImplication:
          '1. BASAMAK TRANEKSAMİK ASİT (TXA — 1 g IV / 3×1 g PO 5–7 gün)! Çoğu minör/düşük riskli vakada TDP/FXI konsantresi gerekmez!',
      },
      {
        stage: 'Faktör XI Eksikliği — Ağır (< %15–20) veya Majör / Mukozal Kanayıcı Cerrahi (ORPHA:329)',
        criteria:
          'Tonsillektomi, TURP, majör abdominal/ortopedik cerrahi, doğum veya pozitif kanama öyküsü.',
        anestheticImplication:
          'TDP (15–20 mL/kg; TACO dikkat!) veya FXI Konsantresi (10–20 IU/kg; hedef %30–45, ASLA > %70 — tromboz!) + TXA (FXI konsantresiyle dikkat!).',
      },
      {
        stage: 'Faktör XIII Eksikliği (ORPHA:331 · PT/aPTT/Plt/Fibrinojen TAMAMEN NORMAL! · t½ 9–14 gün)',
        criteria:
          'FXIII aktivitesi < %1–5 (ağır) veya %5–30 (orta); 12–36 saat gecikmiş kanama, yara ayrılması ve %30 İKK riski.',
        anestheticImplication:
          'İNSİZYON ÖNCE FXIII KONSANTRESİ (20–40 IU/kg; majör hedef > %50, minör > %20–30; yoksa Kriyopresipitat)! Uzun t½ (9–14 gün) sayesinde tek doz 1–2 hafta korur!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Faktör VII Eksikliğinde Düşük Doz rFVIIa (15–30 µg/kg) Kullan ve 3–6 Saatlik Kısa Yarı Ömrü Asla Unutma',
      content:
        'Faktör VII eksikliğinde hemofili inhibitör dozu olan 90 µg/kg kesinlikle gereksiz ve trombojeniktir — 15–30 µg/kg IV rFVIIa PT/INR’yi anında düzeltir! Ancak yarı ömrü 3–6 saat olduğu için 4 saati aşan ameliyatlarda intraoperatif, ardından ilk 24–48 saatte 4–6 saatte bir düzenli tekrar şarttır.',
    },
    {
      number: 2,
      title: 'Faktör XI Eksikliğinde Kanama Öyküsü + Fibrinolitik Bölgeye Odaklan: 1. Basamak TXA, Aşırı FXI Konsantresinden Kaçın',
      content:
        'FXI düzeyi %10 olup hiç kanamayan veya %45 olup tonsillektomide masif kanayan hastalar vardır! Ağız, burun, KBB ve ürolojik işlemlerde (hematüri yoksa!) TXA temel taştır. Majör cerrahide TDP (15–20 mL/kg, TACO izle!) veya FXI konsantresi (hedef %30–45 — yaşlı/KVS hastasında > %70’e çıkmak MI/inme/DIC yapar!) seçilir; anti-FXI inhibitörü varsa düşük doz rFVIIa + TXA kullanılır.',
    },
    {
      number: 3,
      title: 'Faktör XIII Eksikliğinde Normal PT/aPTT’ye Aldanma — İnsizyon Öncesi FXIII Yükle ve 48–72 Saat Geç Kanama İzle',
      content:
        'FXIII eksikliğinde tüm rutin pıhtılaşma testleri normaldir ve ameliyat sırasında kanama olmayabilir — ancak replasman yapılmadıysa 12–36 saat sonra ani dren/yara/intrakraniyal kanama gelişir! İnsizyon öncesi 20–40 IU/kg FXIII Konsantresi (yoksa Kriyopresipitat; TDP çok düşük FXIII içerir!) verilir; 9–14 günlük yarı ömür sayesinde genelde tek pre-op doz tüm yara iyileşme dönemini kapsar.',
    },
    {
      number: 4,
      title: 'Nöraksiyel Blokları Yalnız Replasman Doğrulamasıyla Düşün; IM, Kör Nazal ve NSAİİ/Aspirini Yasakla',
      content:
        'Üç eksiklikte de replasman olmadan nöraksiyel blok yapılmaz (FVII > %20–30, FXI > %30–45, FXIII > %30–50 + hematoloji onayı şart; ağır FXI/FXIII’te genel anestezi daha güvenlidir!). IM enjeksiyon, kör nazal entübasyon ve NSAİİ/Aspirin kesin yasaktır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Faktör Hedef Düzeyleri & Doz Aralığı',
      direction: 'stable',
      target: 'FVII > %15–30 (4–6 sa Tekrar!) · FXI %30–45 (ASLA > %70!) · FXIII > %30–50 (t½ 9–14 gün)',
      rationale:
        'FVII hızlı tükenir (geç doz = kanama!), FXI aşırı yüklemesi tromboz yapar, FXIII ise tek dozla uzun koruma sağlar.',
    },
    {
      parameter: 'Hemodinami, Volüm & Tromboz Koruması',
      direction: 'stable',
      target: 'Hipertansif Pik ✕ (FXIII/FVII İKK!) · TDP’de TACO İzle · FXI Konsantresi / rFVIIa’da IPC & Tromboz Takibi',
      rationale:
        'Ağır FVII ve FXIII eksiklikleri yüksek İKK riski taşır; FXI için verilen yüksek hacimli TDP TACO yapabilir.',
    },
    {
      parameter: 'Hemostaz Kofaktörleri',
      direction: 'stable',
      target: 'Isı ≥ 36,5 °C · pH ≥ 7,35 · iCa²⁺ ≥ 1,10 · FXIII’te ROTEM Geç Lizis (ML) Kontrolü',
      rationale:
        'Normotermi ve normokalsemi hem ekzojen rFVIIa hem de fibrin çapraz bağlanma etkinliğini korur.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Faktör VII Eksikliğinde Hemofili Dozu rFVIIa (90 µg/kg!) & FXI Eksikliğinde Aşırı FXI Konsantresi (> %70 Hedef) + Rutin TXA',
        detail:
          'Yüksek doz rFVIIa ve FXI konsantresi yaşlı/KVS hastalarında akut MI, inme, DVT/PE ve DIC riskini ciddi artırır.',
        alternative: 'FVII’de düşük doz rFVIIa (15–30 µg/kg); FXI’de hedef %30–45 ve tromboz riskli hastada TDP/TXA dengesi.',
      },
      {
        agent: 'NSAİİ’ler, Aspirin, IM Enjeksiyon, Kör Nazal Entübasyon & Replasman Öncesi Nöraksiyel Blok',
        detail:
          'Trombosit disfonksiyonu ve travma mukozal, retrofaringeal ve spinal epidural kanamayı tetikler.',
        alternative: 'Parasetamol + IV PCA opioidler; atravmatik oral VL; replasman sonrası güvenli girişim.',
      },
      {
        agent: 'Faktör XIII Eksikliğinde Yalnızca Rutin PT/aPTT’ye Güvenmek veya TDP’yi Tek Yeterli Ürün Sanmak',
        detail:
          'PT/aPTT daima normaldir ve TDP’deki FXIII konsantrasyonu düşüktür; yetersiz replasman 12–36 saat sonra gecikmiş kanama/İKK yapar.',
        alternative: 'Saf FXIII Konsantresi (rekombinant A-subünit veya plazma türevli FXIII); yoksa Kriyopresipitat.',
      },
    ],
    caution: [
      {
        agent: 'FXI Eksikliğinde Yüksek Hacimli TDP (15–20 mL/kg) Transfüzyonu & Ürolojik Cerrahide TXA',
        detail:
          'Yaşlı/kalp yetmezlikli hastada 15–20 mL/kg TDP TACO (akciğer ödemi) yapar; üst üriner sistem kanamasında TXA üreteral pıhtı tıkanması yaratabilir.',
        alternative: 'TDP’yi yavaş (± diüretik) ver veya seçilmiş vakada düşük doz FXI konsantresi seç; renal hematüride TXA’dan kaçın (prostat/TURP’ta hematolojiyle değerlendir!).',
      },
      {
        agent: 'Ağır FXI (< %1) Eksikliğinde Geçmiş Plazma Maruziyeti (Anti-FXI İnhibitörü!)',
        detail:
          'Ağır FXI eksikliği olan hastaların bir kısmında TDP/FXI konsantresine karşı inhibitör gelişip replasmanı etkisiz kılabilir.',
        alternative: 'Pre-op FXI inhibitörü tara; pozitifse hematolojiyle düşük doz rFVIIa (15–30 µg/kg) + TXA kullan.',
      },
    ],
    preferred: [
      {
        agent: 'Eksikliğe Özgü Hedef Ürün: FVII’de Düşük Doz rFVIIa · FXI’de TXA ± TDP/FXI · FXIII’te Saf FXIII Konsantresi',
        detail:
          'Minimum hacim ve minimum tromboz riskiyle tam cerrahi hemostaz sağlar.',
      },
      {
        agent: 'Atravmatik Genel Anestezi + Parasetamol & IV PCA + Mekanik IPC',
        detail:
          'Hemodinamik pikleri ve nöraksiyel/mukozal kanama riskini ortadan kaldırır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Profilaktik FXIII Konsantresi (Ağır FXIII < %1–5 — Aylık Profilaksi) & Profilaktik FVII',
        action: 'individualize',
        actionLabel: 'Ameliyat Günü Ek Cerrahi Doz Uygula (FXIII > %50, FVII > %20–30 Hedefiyle!)',
        timing: 'FXIII’te ameliyat sabahı ek 20–40 IU/kg; FVII’de insizyon 15–30 dk önce 15–30 µg/kg + 4–6 sa arayla devam',
        rationale:
          'Spontan kanamayı önleyen aylık/bazal profilaksi çukur düzeyi majör cerrahi hemostazı için yetersiz kalabilir.',
      },
      {
        drugClass: 'Antiagreganlar & Antikoagülanlar (Eşlik Eden KVS Hastalığında)',
        action: 'individualize',
        actionLabel: 'Hematoloji + Kardiyoloji Ortak Kararıyla Yönet (Kanama Riski Yüksekse Kes!)',
        timing: 'Faktör replasmanı yapıldığında dahi antitrombotiklerle kanama riski artar; ancak FXI/FVII konsantrelerinde tromboz dengesi gözetilir',
        rationale:
          'Nadir faktör eksiklikleri kalp/vasküler tromboza karşı tam koruma sağlamaz; ancak kontrolsüz antitrombotik ağır kanama yapar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Hematoloji Replasman Planı ve Hedef Ürün (rFVIIa / TDP-FXI / FXIII Konsantresi) Ameliyathanede Hazır Değil, Ağır Eksiklikte İnhibitör Taranmamış veya Aktif Kanama Varsa',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Spesifik Faktör Düzeyi, İnhibitör Taraması & Ürün Stoğunu Tamamla',
      detail:
        'Özellikle FVII’nin 3–6 saatlik yarı ömrü ve FXIII’ün 12–36 saat gecikmiş kanaması plansız cerrahide hayati tehlike yaratır.',
    },
    {
      condition: 'Hematoloji Protokolü Hazır, İnsizyon Öncesi Hedef Replasman (FVII / FXI-TXA / FXIII) Yapılmış ve Post-Op Doz/İzlem Planı Netse',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (FVII’de 4–6 sa Tekrar · FXI’de TXA · FXIII’te 48–72 sa Geç Kanama İzlemi)',
      detail:
        'Doğru ürün ve zamanlama ile tüm majör ve minör cerrahiler güvenle gerçekleştirilebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Hangi faktörün eksik olduğu (FVII, FXI veya FXIII!), bazal aktivite %, önceki cerrahi/diş çekimi/doğum kanama öyküsü (özellikle FXI’de en önemli öngörücü!), geç post-op kanama/yara ayrılması (FXIII!), İKK öyküsü, KVS/tromboz risk faktörleri (FXI konsantresi ve rFVIIa güvenliği!) sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Spesifik faktör aktivitesi (FVII, FXI veya FXIII — rutin PT/aPTT FXIII’ü yakalamaz!), PT/INR, aPTT, fibrinojen, tam kan/trombosit, ağır FXI (< %1) ve geçmiş maruziyette inhibitör taraması, gerekirse bazal ROTEM (FXIII’te geç lizis!) ve kan grubu + antikor tarama.',
      ],
      optimizationAndConsults: [
        'Hematoloji konsültasyonuyla spesifik ürün (FVII: düşük doz rFVIIa 15–30 µg/kg; FXI: TXA ± TDP/FXI konsantresi; FXIII: FXIII konsantresi 20–40 IU/kg), intraoperatif tekrar saatleri ve post-op gün planı yazılı olarak ameliyathaneye ulaştırılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Atravmatik Genel Anestezi (İlk Tercih): Replasman yapılmadan nöraksiyel blok kesinlikle uygulanmaz; replasman altında dahi ağır FVII/FXI/FXIII vakalarında genel anestezi en güvenli seçenektir.',
      ],
      monitoringAndAccess: [
        'Replasman Sonrası US-Rehberli Tek Girişli Damar Yolları · FVII’de 4–6 Saatlik Doz Alarmı: FVII eksikliğinde uzun ameliyatta 4–6. saatte rFVIIa tekrarı kaçırılırsa cerrahi sahada ani sızıntı başlar! FXI için TDP verilirken TACO (akciğer dinleme/SpO₂!) izlenir.',
      ],
      airwayManagement: [
        'Replasman Sonrası Atravmatik Oral Video Laringoskopi (Kör Nazal Girişim ✕!): Özellikle FXI eksikliğinde burun/orofarenks mukozası yüksek fibrinolitik olduğundan nazal travma inatçı kanama yapar!',
      ],
      inductionAndMaintenance: [
        'İnsizyon Öncesi Hedef Yükleme + Bölgeye Özgü TXA + Normotermi: FVII’de 15–30 µg/kg rFVIIa (insizyon 15–30 dk önce), FXI’de 1 g IV TXA (± TDP/FXI konsantresi), FXIII’te 20–40 IU/kg FXIII konsantresi insizyon öncesinde verilir; normotermi (≥ 36,5 °C) ve iCa²⁺ ≥ 1,10 korunur.',
      ],
      ventilationFluidPosition: [
        'IPC Tromboprofilaksisi · Hipertansif Piklerden Kaçınma · TACO Koruması: FXI konsantresi veya rFVIIa alan hastalarda mekanik IPC uygulanır; TDP infüzyonu dengeli sıvı bilançosuyla verilir.',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz, Tansiyon Fırlamasız Yumuşak Ekstübasyon: KBB/ağız cerrahisinde (FXI!) ve İKK riskli FVII/FXIII hastalarında ekstübasyon hipertansiyonu mutlaka bastırılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Eksikliğe Özgü Post-Op Pencere İzlemi: FVII’de ilk 24–72 saat 4–6 saatte bir düzenli rFVIIa tekrarı ve PT/FVII takibi; FXI’de 5–7 gün oral/IV TXA + mukozal kanama/tromboz izlemi; FXIII’te özellikle 12–72. saatlerde GEÇ KANAMA ve yara ayrılması kontrolü!',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz ve IM Enjeksiyonsuz Multimodal Analjezi: IV/oral Parasetamol ve IV PCA opioidler kullanılır; NSAİİ ve Aspirin kesinlikle yasaktır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Gecikmiş Hemoraji, Tromboz & Yara İyileşmesi: FXIII eksikliğinde yara iyileşmesi geç olduğundan dikiş alımı geciktirilebilir ve gerekirse 7–10. günde ek doz değerlendirilir; FXI konsantresi veya rFVIIa alan yaşlı hastalarda DVT/PE/MI bulguları taranır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'rare-factors-vii-xi-xiii-pearls',
      title: 'Faktör VII, XI ve XIII Anestezisinde 4 Kritik Ameliyathane İncisi',
      badge: 'UKHCDO · ORPHA:327 / 329 / 331',
      tone: 'indigo',
      items: [
        '1. “PT 11 sn, aPTT 27 sn, Plt 280.000, Fibrinojen 3,2 g/L — Hasta Ameliyattan 24 Saat Sonra Drenlerden Litrelerce Kanadı!” = FAKTÖR XIII EKSİKLİĞİ!: Rutin koagülasyon panelinin kör noktasıdır! Açıklanamayan 12–36 saat gecikmiş post-op kanama ve yara açılmasında hemen FXIII aktivitesi iste ve FXIII konsantresi/Kriyopresipitat ver!',
        '2. Faktör VII Eksikliğinde 90 µg/kg rFVIIa Vermek = 4 Kat Fazla Doz!: Hemofili A/B inhibitörü için ezberlenen 90 µg/kg rFVIIa dozu konjenital FVII eksikliği için çok yüksektir — 15–30 µg/kg yeterli hemostaz sağlar ve tromboz riskini önler; asıl kritik nokta yüksek doz değil, 3–6 saatlik kısa yarı ömür nedeniyle 4–6 saatte bir zamanında tekrardır!',
        '3. Faktör XI Eksikliğinde “aPTT 65 sn, Hemen FXI Konsantresi Verelim” Refleksi Tehlikelidir: FXI konsantresi KVS riskli/yaşlı hastalarda %10’a varan tromboz/DIC bildirimleri taşır — kanama öyküsü olmayan veya düşük riskli cerrahide yalnızca TXA (veya gerekirse kontrollü TDP) çok daha güvenlidir!',
        '4. Gebelikte FVII Artar Ama FXI ve FXIII Değişmez / Düşebilir: Gebelikte östrojen FVII düzeyini kısmen yükseltebilirken, FXIII düzeyi gebelik boyunca düşer (düşük ve postpartum geç kanama riski!) — FXIII eksikliği olan gebede doğum öncesi mutlaka FXIII konsantresi (> %30–50) gerekir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Faktör VII / XI / XIII Eksikliğinde Akut veya Gecikmiş Post-Op Hemoraji / İKK Krizi',
    subtitle: 'FVII’de Düşük Doz rFVIIa (15–30 µg/kg) · FXI’de TXA + TDP / FXI Konsantresi · FXIII’te Acil FXIII Konsantresi / Kriyopresipitat!',
    triggers: [
      'FVII eksikliğinde atlanan 4–6 saatlik doz sonrası ani cerrahi/İKK kanaması',
      'FXI eksikliğinde KBB/üroloji/dental sonrası inatçı mukozal hemoraji veya FXIII eksikliğinde ameliyattan 12–36 saat sonra ani pıhtı dağılması / gecikmiş kanama',
    ],
    recognition: [
      'FVII / FXI KRİZİ: Cerrahi sahadan veya KBB/ağız mukozasından durmayan aktif kanama, FVII’de yeniden uzayan PT/INR, nörolojik defisit (İKK).',
      'FXIII GEÇ KANAMA KRİZİ: Normal PT/aPTT’ye rağmen ameliyattan 12–36 saat sonra drenlerde ani taze kanama, dev yara hematomu veya ani baş ağrısı/koma (İKK!).',
    ],
    immediateSteps: [
      '1. EKSİKLİĞE ÖZGÜ ACİL FAKTÖR YÜKLEMESİ (İKK’da Görüntüleme Beklemeden!): FVII → 15–30 µg/kg IV rFVIIa (yoksa 4F-PCC 25–30 IU/kg!); FXI → 1 g IV TXA (hematüri yoksa) + 15–20 mL/kg TDP veya 10–20 IU/kg FXI konsantresi (inhibitör varsa düşük doz rFVIIa!); FXIII → 20–40 IU/kg IV FXIII Konsantresi (yoksa 10–15 Ü Kriyopresipitat!).',
      '2. ADJUVAN HEMOSTAZ & MTP: Cerrahi/mekanik hemostaz, ES desteği, normotermi (≥ 36,5 °C), iCa²⁺ ≥ 1,10 ve pH ≥ 7,35 sağla; FXI konsantresiyle birlikte rutin yüksek doz TXA’dan kaçın (tromboz!).',
      '3. TROMBOZ / TACO KONTROLÜ: TDP yüklemesinde akciğer ödemini (TACO), rFVIIa/FXI konsantresinde göğüs ağrısı/nörolojik/D-dimer (DIC/tromboz) bulgularını yakından izle.',
      '4. YBÜ & HEMATOLOJİ İZLEMİ: FVII’de 4–6 saatte bir planlı tekrar, FXI’de 5–7 gün TXA ve FXIII’te aktivite doğrulamasıyla YBÜ/HDU’da izle.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon & Hemostaz Protokolünü Aç',
  },
  quickChecklist: [
    'Spesifik eksiklik (FVII / FXI / FXIII), bazal aktivite %, kişisel kanama öyküsü ve (ağır FXI’de) inhibitör durumu doğrulandı',
    'FVII eksikliğinde düşük doz rFVIIa (15–30 µg/kg, ASLA 90 µg/kg!) ve 4–6 saatlik intra/post-op tekrar alarmı kuruldu',
    'FXI eksikliğinde KBB/mukozal cerrahi için 1. basamak TXA ± TDP / FXI konsantresi (hedef ≤ %45 — tromboz sınırı!) planlandı',
    'FXIII eksikliğinde normal PT/aPTT tuzağı not edildi; insizyon öncesi FXIII Konsantresi (20–40 IU/kg) ve 48–72 sa geç kanama izlemi hazırlandı',
    'Replasman öncesi nöraksiyel blok, IM enjeksiyon, kör nazal entübasyon ve NSAİİ/Aspirin kesin yasaklandı',
  ],
  contextualLinks: [
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Kontrolsüz Kanama · Kriyopresipitat & TDP Desteği)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Hemofili A & B (İntrinsik Faktör Eksiklikleri & Atravmatik Perioperatif Yönetim)',
      href: '#arac=comorbidities&sub=hemophilia-a-and-b',
      badge: 'Hematoloji',
    },
    {
      label: 'Konjenital Fibrinojen Bozuklukları (Fibrin Ağı & Paradoksal Tromboz Dengesi)',
      href: '#arac=comorbidities&sub=congenital-fibrinogen-disorders',
      badge: 'Hematoloji',
    },
    {
      label: 'Ortak Yol Faktör Eksiklikleri — FII · FV · FX (Hem PT Hem aPTT Uzun · TDP vs 4F-PCC)',
      href: '#arac=comorbidities&sub=common-pathway-factor-deficiencies',
      badge: 'Hematoloji',
    },
    {
      label: 'Traneksamik Asit (TXA) Protokolü (Faktör XI Mukozal Fibrinolizinde 1. Basamak Tedavi)',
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
        'Mumford AD, Ackroyd S, Alikhan R, et al; UKHCDO. Guideline for the diagnosis and management of the rare coagulation disorders. Br J Haematol. 2014–2021 & Peyvandi F, Palla R, Menegatti M, et al; EN-RBD Study. Coagulation factor activity and clinical bleeding severity in rare bleeding disorders. J Thromb Haemost. 2012;10(4):615–621.',
      type: 'guideline',
      note: 'FVII düşük doz rFVIIa (15–30 µg/kg) ve 3–6 sa yarı ömrü, FXI mukozal TXA / konsantre tromboz sınırı ve FXIII hemostatik eşikleri.',
    },
    {
      citation:
        'Orphanet (ORPHA:327 Congenital factor VII deficiency; ORPHA:329 Congenital factor XI deficiency; ORPHA:331 Congenital factor XIII deficiency) & ISTH SSC Recommendations on Factor XIII Deficiency.',
      type: 'orphan',
      note: 'FXIII eksikliğinde normal rutin koagülasyon testleri, 12–36 saat gecikmiş kanama/İKK, 9–14 gün yarı ömür ve gebelik/cerrahi profilaksi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Kietaibl S et al; ESAIC 2023 Perioperative Bleeding Guidelines.',
      type: 'textbook',
      note: 'Nadir faktör eksikliklerinde nöraksiyel blok eşikleri, TDP TACO koruması ve perioperatif atravmatik hava yolu/analjezi kuralları.',
    },
  ],
};
