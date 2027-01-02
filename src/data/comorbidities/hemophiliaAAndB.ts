import { ComorbidityDefinition } from '../../types/comorbidities';

export const hemophiliaAAndB: ComorbidityDefinition = {
  id: 'hemophilia-a-and-b',
  name: 'Hemofili A & B — Konjenital FVIII / FIX Eksikliği (ORPHA:98878 / 98879 · Doz Formülü ×0,5 vs ×1,0 · Emisizumab aPTT/aPCC-TMA Tuzağı · Hafif Tip A’da DDAVP & Nöraksiyel Eşiği)',
  englishName: 'Hemophilia A & B — Congenital Factor VIII & IX Deficiency (ORPHA:98878 / 98879)',
  shortCode: 'Hemofili A & B',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:98878',
  aliases: [
    'Hemophilia A',
    'Hemophilia B',
    'Hemofili A',
    'Hemofili B',
    'Faktör VIII Eksikliği',
    'Faktör IX Eksikliği',
    'Factor VIII Deficiency',
    'Factor IX Deficiency',
    'Christmas Hastalığı',
    'Emisizumab',
    'Emicizumab',
    'Desmopressin',
    'DDAVP',
    'Bethesda İnhibitör',
    'ORPHA:98878',
    'ORPHA:98879',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:98878 / 98879) · İnsizyon & İnvaziv Öncesi Faktör ZORUNLU: Majör %80–100 · Minör %50–80!',
      tone: 'rose',
    },
    {
      label: 'Doz & Yarı Ömür: FVIII = kg × % × 0,5 (8–12 sa) · FIX = kg × % × 1,0–1,2 (18–24 sa) · Pre-Op İnhibitör (Bethesda) Tara!',
      tone: 'amber',
    },
    {
      label: 'EMİSİZUMAB TUZAĞI: aPTT Yalancı Normal! (Sığır Kromojenik FVIII Bak!) · Emisizumab + Yüksek Doz aPCC = TMA / Tromboz ✕ → rFVIIa!',
      tone: 'indigo',
    },
    {
      label: 'DDAVP Yalnız Hafif Hemofili A’da (B’de Etkisiz! ↓Na⁺!) · Nöraksiyel ≥ %50–80 (İnhibitörde ✕!) · IM / Nazal / NSAİİ KESİN ✕!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'WFH 2020–2023 Guidelines (3rd Ed.) · ESAIC 2023 Bleeding · OrphanAnesthesia (ORPHA:98878 / 98879) · Stoelting 8th Ed.',
  summary:
    'X’e bağlı resesif Faktör VIII (Hemofili A — ORPHA:98878) veya Faktör IX (Hemofili B — ORPHA:98879) eksikliği; şiddetine göre (< %1 ağır, %1–5 orta, > %5–40 hafif) spontan hemartroz, retroperitoneal/intrakraniyal kanama ve faktör replasmanı yapılmadan girilen cerrahilerde durdurulamayan hemorajiye yol açar. Perioperatif güvenlik; indüksiyon ve tüm invaziv girişimlerden 30–60 dk önce hedef aktiviteye (%80–100 majör, %50–80 minör) ulaştıran faktör bolus/infüzyonuna, pre-op inhibitör (Bethesda) taramasına, Emisizumab’ın yalancı normal aPTT ve aPCC-TMA tuzağına, hafif Tip A’da DDAVP’ye ve IM/nazal/NSAİİ yasağına dayanır.',
  redFlagBanner: {
    title: 'Konjenital Hemofili A & B’de (ORPHA:98878 / 98879) 5 Kritik Anestezi Kuralı',
    message:
      '1) Faktör Bolusu İndüksiyon & Tüm İnvazivlerden 30–60 dk ÖNCE Verilir (Doz Formülü ×0,5 vs ×1,0!): Hemofili A’da (FVIII, t½ 8–12 sa) 1 IU/kg aktiviteyi +%2 artırır → Doz = kg × İstenen % Artış × 0,5; Hemofili B’de (FIX, t½ 18–24 sa) 1 IU/kg +%1 artırır → Doz = kg × İstenen % Artış × 1,0 (rekombinant FIX’te × 1,2!). WFH hedefi: majör cerrahi/nöroşirürji/KVC için pik %80–100 (post-op 1–3. gün %60–80, 4–6. gün %40–60, 7–14. gün %30–50), minör cerrahi için pik %50–80! Faktör verilmeden santral/arteriyel hat veya laringoskopi/entübasyon YAPMA! 2) Pre-Op İnhibitör (Bethesda) Taraması & EMİSİZUMAB’ın İki Ölümcül Tuzağı: Her ameliyat öncesi mutlaka inhibitör titresi taranır — yüksek titreli inhibitörde (> 5 BU) standart FVIII/FIX etkisizdir, Bypass Ajanları (rFVIIa veya aPCC) gerekir! Hemofili A profilaksisindeki Emisizumab, standart aPTT’yi ve 1-aşamalı FVIII testini YALANCI NORMAL gösterir (gerçek düzey/inhibitör yalnız SIĞIR KROMOJENİK FVIII testiyle ölçülür!). Üstelik Emisizumab alan hastada yüksek doz aPCC (FEIBA > 100 U/kg/gün > 24 sa) KATASTROFİK TMA (trombotik mikroanjiyopati) ve tromboz yapar → bypass gerektiğinde mutlaka rFVIIa kullan! 3) Desmopressin (DDAVP) Yalnız Hafif Hemofili A’da Etkilidir (Hemofili B’de SIFIR Etki!) + TXA Kuralı: DDAVP (0,3 µg/kg IV, 30 dk) endotelden FVIII/vWF salarak yalnızca test yanıtı kanıtlanmış hafif Hemofili A’da etkilidir (Hemofili B’de ve ağır A’da etkisiz!); tekrarlayan dozlarda taşifilaksi ve ağır HİPONATREMİ/nöbet yapar (sıvı kısıtla, Na⁺ izle!). Traneksamik Asit (TXA) mukozal/dental/ortopedik cerrahide çok güçlüdür ancak renal hematüride (üreteral pıhtı obstrüksiyonu!) ve aPCC ile birlikte KESİN ✕! 4) Nöraksiyel Blok, Hava Yolu Hematomu & IM / Nazal / NSAİİ Yasağı: Nöraksiyel blok (spinal/epidural) ancak inhibitör dışlanmışsa ve hem girişimde hem kateter çekiminde faktör aktivitesi ≥ %50 (tercihen ≥ %80) düzeyinde korunuyorsa hematoloji onayıyla düşünülebilir (inhibitörlü hastada nöraksiyel KESİN ✕!). Atravmatik oral entübasyon şarttır (sublingual/retrofaringeal hematom saatler içinde hava yolunu tıkayabilir!); kör nazal entübasyon, IM enjeksiyon, NSAİİ ve Aspirin KESİN ✕! 5) Hemofilik Artropati Pozisyonlaması, Taşıyıcı Kadınlar & Kronik Hepatit / HIV Taraması: Tekrarlayan hemartrozlar diz, dirsek, kalça ve servikal/eklem kontraktürleri yaratır — nazik pedleme ve zor pozisyonlama planla! Hemofili taşıyıcısı kadınların %20–30’unda faktör düzeyi < %40–50 olabilir (kadın akrabada pre-op faktör düzeyi bak!); yaşlı hemofili hastalarında geçmiş plazma ürünlerine bağlı kronik HCV/siroz/HIV eşlik edebilir!',
  },
  cockpitHighlights: [
    {
      label: 'Doz Formülü & Hedefler',
      value: 'FVIII ×0,5 · FIX ×1,0–1,2',
      detail: 'Majör: %80–100 · Minör: %50–80! İlk bolus insizyon/entübasyondan 30–60 dk ÖNCE (FVIII t½ 8–12 sa, FIX 18–24 sa)!',
      tone: 'rose',
    },
    {
      label: 'Emisizumab & İnhibitör',
      value: 'aPTT Yalancı! · aPCC = TMA ✕',
      detail: 'Pre-op Bethesda tara! Emisizumab’da kromojenik FVIII bak; yüksek doz aPCC/FEIBA TMA yapar → rFVIIa seç!',
      tone: 'amber',
    },
    {
      label: 'DDAVP & TXA Sınırları',
      value: 'DDAVP Yalnız Hafif A · ↓Na⁺',
      detail: 'Hemofili B’de DDAVP etkisiz! Tekrar DDAVP’de hiponatremi izle! Hematüride ve aPCC ile birlikte TXA kesin ✕!',
      tone: 'indigo',
    },
    {
      label: 'Hava Yolu · Blok & Yasaklar',
      value: 'Nöraksiyel ≥ %50 · IM/NSAİİ ✕',
      detail: 'Atravmatik oral VL (kör nazal ✕!), IM enjeksiyon ve NSAİİ ✕! Artropati pedlemesi & taşıyıcı kadında faktör ölçümü!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'İntrinsik Yol Tenaz Kompleksi & Klinik Şiddet Sınıflaması: FVIII (kofaktör) ve FIX (serin proteaz) birlikte Faktör X’u aktive eden intrinsik tenaz kompleksini kurar — eksikliklerinde izole aPTT uzar (PT, trombosit ve kanama zamanı normal!). Klinik şiddet bazal faktör düzeyine göre ayrılır: Ağır (< %1 — spontan hemartroz/kas/İKK), Orta (%1–5 — minör travmada ağır kanama) ve Hafif (> %5–40 — yalnızca cerrahi/travma/diş çekiminde ortaya çıkabilir!).',
    'FVIII vs FIX Farmakokinetik Farkı (Hayati Doz Hatası Önleme): FVIII büyük bir molekül olup vWF’ye bağlı olarak ağırlıklı intravasküler alanda kalır (1 IU/kg → +%2 artış; t½ 8–12 sa). FIX ise daha küçük olduğundan ekstravasküler alana da dağılır (1 IU/kg plazma türevli → +%1, rekombinant FIX → ~+%0,8 artış; t½ 18–24 sa). Uzatılmış yarı ömürlü (EHL) faktörler (ör. Efanesoctocog alfa, Fc/albümin/PEG konjugatları) doz aralıklarını açar — mutlaka hastanın kendi ürün şemasına bakılır!',
    'İnhibitör Gelişimi & Emisizumab Biyokimyası: Ağır Hemofili A hastalarının %25–35’inde (Hemofili B’de %3–5 — FIX inhibitöründe ayrıca ciddi anafilaksi ve nefrotik sendrom riski!) replasmana karşı IgG nötralizan antikor (inhibitör) gelişir. Hemofili A’da subkütan profilakside kullanılan Emisizumab, FIXa ile FX’u köprüleyerek FVIIIa’yı taklit eder; bu nedenle standart aPTT’yi saniyeler içinde normalleştirir (klinik hemostaz %15–20 FVIII eşdeğerinde olsa bile!). Majör cerrahide Emisizumab tek başına yeterli değildir — ek FVIII (inhibitör yoksa) veya rFVIIa (inhibitör varsa) gerekir!',
    'Hemofilik Artropati, Psödotümörler & Geçmiş Transfüzyon Sekelleri: Yıllar içindeki tekrarlayan eklem içi kanamalar sinovyal hipertrofi, kıkırdak yıkımı ve şiddetli eklem kontraktürleri (diz, dirsek, kalça, ayak bileği) ile nadiren kemik/yumuşak doku hemofilik psödotümörleri oluşturur; 1980’ler öncesi tedavi gören erişkinlerde HCV/siroz ve HIV eşlik edebilir.',
  ],
  severityClassification: {
    title: 'Hemofili A & B Şiddeti, İnhibitör Durumu ve WFH Cerrahi Hedef Aktivite Matrisi',
    rows: [
      {
        stage: 'Grup 1 — Hafif Hemofili A (FVIII > %5–40 · İnhibitör Yok) — Minör Cerrahi / Dental',
        criteria:
          'Pre-op DDAVP test yanıtı pozitif (FVIII > %50–80’e çıkıyorsa), düşük kanama riskli yüzeyel/dental işlem.',
        anestheticImplication:
          'DDAVP (0,3 µg/kg IV, 30 dk öncesi) + TXA! Sıvı kısıtla + Na⁺ izle (hiponatremi!); majör cerrahide yine FVIII konsantresi seç!',
      },
      {
        stage: 'Grup 2 — Orta / Ağır Hemofili A veya Her Şiddette Hemofili B (İnhibitör Negatif) — Minör Cerrahi',
        criteria:
          'Fıtık, endoskopi biyopsisi, port/kateter, diş çekimi; inhibitör negatif (< 0,6 BU).',
        anestheticImplication:
          'İnsizyon 30–60 dk ÖNCE FVIII (×0,5) veya FIX (×1,0–1,2) → Hedef pik %50–80; post-op 1–5 gün > %30–50 + TXA (hematüri yoksa!).',
      },
      {
        stage: 'Grup 3 — Majör Cerrahi · Ortopedi · KVC · Nöroşirürji (İnhibitör Negatif)',
        criteria:
          'Eklem protezi, abdominal/torasik cerrahi, kraniyotomi veya yüksek kanama riski.',
        anestheticImplication:
          'PRE-OP PİK %80–100 (Sürekli İnfüzyon veya Sık Bolus)! Post-op 1–3. gün %60–80, 4–6. gün %40–60, 7–14. gün %30–50; seri pik/çukur faktör düzeyi!',
      },
      {
        stage: 'Grup 4 — İnhibitör Pozitif (> 5 BU) veya Emisizumab Altında Majör Cerrahi',
        criteria:
          'Standart FVIII/FIX nötralize edilir (veya Emisizumab tek başına majör hemostaza yetmez; FIX inhibitöründe anafilaksi riski!).',
        anestheticImplication:
          'HEMOFİLİ MERKEZİ & HEMATOLOJİ ZORUNLU! Emisizumab varsa MUTLAKA rFVIIa (aPCC/FEIBA = TMA ✕!) + kromojenik FVIII; nöraksiyel KESİN ✕!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Faktör Replasmanı Yapılmadan Hiçbir İnvaziv Girişim, Entübasyon veya İnsizyon Başlatma',
      content:
        'Ameliyat öncesi hematolojiyle yazılı faktör protokolü kesinleştirilir ve ilk yükleme dozu (FVIII = kg × % × 0,5; FIX = kg × % × 1,0–1,2) indüksiyon, santral/arteriyel kanülasyon ve insizyondan 30–60 dk ÖNCE tamamlanır! Majör cerrahide yükleme sonrası 15–30. dakikada pik faktör aktivitesi (%80–100) doğrulanıp ameliyathanede ek yedek faktör stoğu bulundurulur.',
    },
    {
      number: 2,
      title: 'Emisizumab’ın Yalancı Normal aPTT’sine Aldanma ve Emisizumab + Yüksek Doz aPCC (TMA!) Kombinasyonunu Yasakla',
      content:
        'Emisizumab alan Hemofili A hastasının aPTT’si her zaman normal çıkar — normal aPTT majör cerrahi için yeterli hemostaz anlamına GELMEZ! Gerçek FVIII ve inhibitör düzeyi yalnız sığır kromojenik testiyle ölçülür. İnhibitörlü Emisizumab hastasında majör cerrahi/kanamada aPCC (FEIBA) yüksek TMA/tromboz riski taşıdığından 1. seçenek daima rFVIIa’dır!',
    },
    {
      number: 3,
      title: 'Hafif Hemofili A’da DDAVP Sınırlarını, Hemofili B’de DDAVP Etkisizliğini & TXA Kontrendikasyonlarını Bil',
      content:
        'DDAVP (0,3 µg/kg IV) yalnızca test edilmiş hafif Hemofili A’da (minör cerrahi) etkilidir; Hemofili B’de işe yaramaz, 2–3 dozda taşifilaksi geliştirir ve özellikle çocuk/yaşlıda ciddi hiponatremi yapar. TXA (1 g IV veya 10–15 mg/kg) mukozal/ortopedik kanamayı azaltır ancak renal hematüride (üreter tıkanması!) ve aPCC ile eş zamanlı (tromboz!) kesinlikle kullanılmaz.',
    },
    {
      number: 4,
      title: 'Atravmatik Hava Yolu, IM/NSAİİ Yasağı, Katı Nöraksiyel Eşiği & Post-Op Çukur Faktör İzlemini Koru',
      content:
        'Tüm ilaçlar IV veya oral verilir (IM enjeksiyon derin hematom yapar — ✕!); NSAİİ ve Aspirin trombosit fonksiyonunu bozduğundan kesin yasaktır. Kör nazal entübasyon yerine video laringoskopla atravmatik oral entübasyon yapılır. Nöraksiyel blok yalnızca inhibitör negatifse ve hem yerleştirme hem kateter çekiminde faktör ≥ %50–80 korunabiliyorsa uygulanır; post-op 7–14 gün boyunca çukur faktör düzeyleri takip edilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Faktör Aktivitesi (WFH Pik / Çukur Hedefleri)',
      direction: 'stable',
      target: 'Majör Pre-Op Pik %80–100 (Post-Op %60–80 → %40–60 → %30–50) · Minör %50–80 · Nöraksiyel ≥ %50–80!',
      rationale:
        'FVIII (8–12 sa) ve FIX (18–24 sa) tüketimi cerrahi sırasında hızlanır; faktör çukura düştüğünde saatler içinde geç cerrahi hematom gelişir.',
    },
    {
      parameter: 'Hemodinami & Hemostaz Kofaktörleri',
      direction: 'stable',
      target: 'Hipertansif Pik ✕ (Özellikle Ekstübasyon/İKK!) · Isı ≥ 36,5 °C · pH ≥ 7,35 · iCa²⁺ ≥ 1,10',
      rationale:
        'Kan basıncı pikleri dikiş hatları ve kraniyal damarlardan kanamayı tetikler; hipotermi ve asidoz pıhtı oluşumunu bozar.',
    },
    {
      parameter: 'DDAVP Elektrolit Güvenliği (Hafif Hemofili A)',
      direction: 'stable',
      target: 'Sodyum (Na⁺) ≥ 135 mmol/L · DDAVP Sonrası 24 sa Sıvı Kısıtlaması (Hipotonik Sıvı ✕!)',
      rationale:
        'DDAVP güçlü V2 antidiüretik etkiyle özellikle çocuklarda ve yaşlılarda ağır hiponatremik nöbet yapabilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NSAİİ’ler (İbuprofen · Ketorolak · Diklofenak · Tenoksikam) & Aspirin · Tüm İntramüsküler (IM) Enjeksiyonlar',
        detail:
          'Zaten bozuk olan sekonder hemostaza primer trombosit disfonksiyonu eklenerek ağır GİS/cerrahi kanama yaratır; IM enjeksiyon dev derin kas hematomu ve kompartman sendromu yapar.',
        alternative: 'Parasetamol, COX-2 seçici ajanlar (yalnızca hematoloji onayıyla seçilmiş artropati ağrısında!), IV/oral opioidler ve güvenli bölgede yüzeyel bloklar.',
      },
      {
        agent: 'Emisizumab Altında Yüksek Doz aPCC (FEIBA > 100 U/kg/gün > 24 sa) & Hematüride / aPCC ile Birlikte TXA',
        detail:
          'Emisizumab + yüksek doz aPCC sinerjistik trombin patlamasıyla fatal TMA (trombotik mikroanjiyopati) ve tromboz yapar; hematüride TXA üreterde sert pıhtı obstrüksiyonu oluşturur.',
        alternative: 'Emisizumab’da bypass için rFVIIa (düşük/standart doz); hematüride agresif hidrasyon + faktör replasmanı (TXA ✕!).',
      },
      {
        agent: 'Faktör Replasmanı Öncesi İnvaziv Girişimler, Kör Nazal Entübasyon & İnhibitörlü Hastada Nöraksiyel Blok',
        detail:
          'Nazal/faringeal travma durdurulamayan retrofaringeal hematom ve hava yolu tıkanması; inhibitörlü hastada nöraksiyel girişim ise paraparezi yapan spinal epidural hematom doğurur.',
        alternative: 'Faktör pik aktivitesi sağlandıktan sonra atravmatik oral VL entübasyonu ve US-rehberli tek girişli damar yolu.',
      },
    ],
    caution: [
      {
        agent: 'Hemofili B’de FIX İnhibitörü Öyküsü (Anafilaksi!) & Tekrarlayan DDAVP Dozları (Hiponatremi / Taşifilaksi)',
        detail:
          'FIX inhibitörlü Hemofili B hastalarında FIX infüzyonu ağır IgE/kompleman aracılı anafilaksi ve nefrotik sendrom tetikleyebilir; tekrarlayan DDAVP ağır hiponatremi yapar.',
        alternative: 'FIX inhibitörü şüphesinde infüzyonu hastane/resüsitasyon koşullarında yap veya rFVIIa kullan; DDAVP’de hipotonik sıvı yasakla ve 24 sa Na⁺ izle.',
      },
      {
        agent: 'Hemofilik Hastada Postoperatif Farmakolojik VTE Profilaksisi (LMWH / UFH)',
        detail:
          'Eklem protezi yapılan ve faktör aktivitesi %80–100’e çıkarılan erişkin hemofili hastasında VTE riski sıfır değildir — ancak kör profilaksi kanama yapabilir.',
        alternative: 'Tüm vakalarda erken mekanik VTE profilaksisi (IPC + erken mobilizasyon); farmakolojik LMWH yalnızca hematolojiyle (yeterli faktör düzeyi doğrulanmış yüksek VTE riskli protezde!) bireyselleştirilir.',
      },
    ],
    preferred: [
      {
        agent: 'Rekombinant / EHL FVIII veya FIX Konsantresi (İnsizyon 30–60 dk Önce!) + Mukozal/Ortopedik Cerrahide TXA',
        detail:
          'Hedef faktör aktivitesini öngörülebilir biçimde sağlayarak perioperatif kanamayı normal popülasyon düzeyine indirir.',
      },
      {
        agent: 'Atravmatik Genel Anestezi (Propofol / Sevofluran + Remifentanil / Fentanil) + Parasetamol & IV PCA Analjezi',
        detail:
          'Hemodinamik pikleri ve öksürüğü baskılar, nöraksiyel hematom ve IM/NSAİİ kanama riskinden tamamen uzak durur.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Profilaktik FVIII / FIX Konsantreleri (Standart veya Uzatılmış Yarı Ömürlü — EHL)',
        action: 'individualize',
        actionLabel: 'Hematoloji Cerrahi Şemasına Geçir (İndüksiyondan 30–60 dk Önce Tam Yükleme + Post-Op 7–14 Gün İdame!)',
        timing: 'Rutindeki haftalık/gün aşırı profilaksi dozu cerrahi için YETERSİZDİR — cerrahi pik hedefine (%50–100) yükseltilir',
        rationale:
          'Cerrahi travma faktör tüketimini dramatik artırır; profilaktik çukur düzeylerle ameliyata girilemez.',
      },
      {
        drugClass: 'Emisizumab (Hemlibra — Subkütan Hemofili A Profilaksisi)',
        action: 'continue',
        actionLabel: 'Kesintisiz Devam Et — ANCAK Majör Cerrahide Ek FVIII (İnhibitör Yoksa) veya rFVIIa (İnhibitör Varsa) Ekle!',
        timing: 'Standart aPTT’ye bakma; gerçek FVIII için sığır kromojenik testi kullan; yüksek doz aPCC (FEIBA) KESİN ✕!',
        rationale:
          'Emisizumab bazal koruma sağlar ama majör cerrahi hemostazı için tek başına yeterli değildir.',
      },
      {
        drugClass: 'Kronik HCV / HIV Antiviralleri & Hemofilik Artropati Analjezikleri',
        action: 'continue',
        actionLabel: 'Antiviralleri Kesintisiz Sürdür · NSAİİ/Aspirin Alıyorsa Kes · Siroz/KCFT Kontrol Et!',
        timing: 'HIV proteaz inhibitörlerinin CYP3A4 etkileşimlerini (Midazolam/Fentanil!) anestezi ilaçlarında hesaba kat',
        rationale:
          'Geçmiş plazma ürünlerine bağlı HCV sirozu ek koagülopati ve trombositopeni yaratabilir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Hematoloji Cerrahi Replasman Planı Hazır Değil, Ameliyathanede Yeterli Faktör / Bypass Stoğu Yok, Güncel İnhibitör (Bethesda) Testi Yapılmamış veya Aktif Açıklanamayan Kanama Varsa',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele · Hematoloji Protokolü, İnhibitör Testi & Tam Faktör Stoğunu Tamamla',
      detail:
        'Faktör güvencesi ve inhibitör dışlaması olmadan elektif cerrahi ölümcül intra/postoperatif kanama riski taşır.',
    },
    {
      condition: 'Hematoloji Yazılı Protokolü Hazır, İnhibitör Testi Güncel, İndüksiyon 30–60 dk Önce Hedef Pik (%50–100) Sağlanmış ve Post-Op 7–14 Günlük Faktör Stoğu Garantilenmişse',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Atravmatik VL · IM/NSAİİ ✕ · Seri Pik/Çukur Faktör İzlemi)',
      detail:
        'Doğru faktör replasmanı ve hematoloji koordinasyonuyla majör ortopedik ve kardiyak cerrahiler dahi güvenle yapılabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Hemofili tipi (A vs B), şiddeti (ağır/orta/hafif), bazal faktör %, inhibitör öyküsü, kullanılan faktör markası (standart vs EHL) veya Emisizumab/gen tedavisi durumu, hemofilik artropati kontraktürleri (boyun/çene/eklemler!), taşıyıcı kadın öyküsü, HCV/HIV/karaciğer hastalığı ve önceki cerrahi kanama deneyimleri sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Bazal FVIII veya FIX aktivitesi (Emisizumab’da SIĞIR KROMOJENİK FVIII!), güncel inhibitör taraması (Bethesda ünitesi!), tam kan, trombosit, PT/aPTT, fibrinojen, KCFT (HCV/siroz!), Na⁺ (DDAVP planlanıyorsa!), kan grubu + antikor tarama; yükleme bolusu sonrası majör cerrahide 15–30. dk pik aktivite kontrolü.',
      ],
      optimizationAndConsults: [
        'Hematoloji / Hemofili Tedavi Merkezi konsültasyonu ZORUNLUDUR: cerrahi öncesi yükleme dozu, intraoperatif ek doz / sürekli infüzyon hızı, post-op 7–14 günlük hedef çukur düzeyleri, TXA/DDAVP kararı ve olası kanama durumunda kurtarma stoğu yazılı olarak ameliyathaneye teslim edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Atravmatik Genel Anestezi (Çoğu Majör ve Tüm İnhibitörlü Vakalarda İlk Tercih): Nöraksiyel blok yalnızca inhibitör negatif hastada, faktör aktivitesi ≥ %50–80 düzeyinde doğrulanıp hematoloji onayıyla (ve epidural kateter çekiminde de aynı faktör düzeyini sürdürme garantisiyle!) düşünülebilir.',
      ],
      monitoringAndAccess: [
        'Faktör Bolusu Sonrası US-Rehberli Tek Girişli IV / Arteriyel / Santral Hat: Körü körüne tekrarlayan damar/arter ponksiyonları derin hematom ve kompartman sendromu yapar — tüm hatlar faktör yüklendikten sonra US rehberliğinde açılır ve çıkarılırken uzatılmış kompresyon uygulanır! Kan basıncı manşonu aşırı sık/uzun şişirilmez (ekimoz/hematom!).',
      ],
      airwayManagement: [
        'Atravmatik Oral Video Laringoskopi (Kör Nazal Entübasyon & Travmatik Aspirasyon ✕!): Faktör yüklemesi tamamlandıktan sonra iyi yağlanmış tüp ve nazik laringoskopi kullanılır; sert aspirasyon veya travmatik girişim saatler sonra hava yolunu kapatan sublingual/retrofaringeal hematom oluşturur!',
      ],
      inductionAndMaintenance: [
        'Hipertansif Piklerden Kaçınan İndüksiyon · Uzun Vakalarda İntraoperatif Ek Faktör / Sürekli İnfüzyon: Cerrahi > 4–6 saat sürüyorsa veya > %20–30 kan kaybı olursa hematoloji protokolüne göre ek faktör bolusu (veya sürekli infüzyon: FVIII 2–4 IU/kg/sa, FIX 4–6 IU/kg/sa!) ve kontrendikasyon yoksa 1 g IV TXA uygulanır.',
      ],
      ventilationFluidPosition: [
        'Hemofilik Artropati Pozisyonlaması · Normotermi (≥ 36,5 °C) · DDAVP’de Sıvı Kısıtlaması: Kontraktürlü diz, dirsek, kalça ve omuzlar zorlanmadan kalın jel pedlerle desteklenir; normotermi ve iCa²⁺ korunur. DDAVP verildiyse hipotonik sıvılardan kaçınılır ve toplam sıvı dengeli kısıtlanır.',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz, Tansiyon Fırlamasız Yumuşak Ekstübasyon: Ekstübasyon sırasındaki şiddetli öksürük ve hipertansiyon intrakraniyal, boyun veya cerrahi saha kanamasını tetikler — Remifentanil/Deksmedetomidin/IV Lidokain ile yumuşak uyanma sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'HDU/Servis Yakın Kanama, Kompartman & Çukur Faktör İzlemi: Cerrahi saha, drenler, boyun/hava yolu şişliği, nörolojik durum ve ekstremite kompartman basıncı yakından izlenir; hematolojiyle günlük çukur (trough) FVIII/FIX aktivitesi ölçülerek 7–14 gün hedef aralık korunur!',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz & IM Enjeksiyonsuz Multimodal Analjezi: IV/oral Parasetamol, IV PCA (Fentanil/Morfin/Hidromorfon), IV Ketamin/Deksmedetomidin ve dikiş hattı infiltrasyonu kullanılır; NSAİİ, Aspirin ve tüm IM enjeksiyonlar kesinlikle yasaklanır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geç Post-Op Kanama (5–10. Gün!), Yeni İnhibitör Gelişimi & Mekanik VTE Koruması: Postoperatif 5–10. günde faktör düzeyi erken düşürülürse geç kanama gelişebilir; beklenmedik faktör yanıt düşüklüğünde yeni inhibitör (özellikle yoğun FVIII maruziyeti sonrası hafif/orta Hemofili A’da!) taranır. IPC + erken mobilizasyon uygulanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hemophilia-anesthesia-pearls',
      title: 'Hemofili A & B Anestezisinde 4 Kritik Ameliyathane İncisi',
      badge: 'WFH · ORPHA:98878 / 98879 · Emisizumab',
      tone: 'indigo',
      items: [
        '1. “Emisizumab Alan Hemofili A Hastasının aPTT’si 26 sn — Normal, Ameliyata Girelim!” = ÖLÜMCÜL YANILGI: Emisizumab standart aPTT reaktifleriyle anında reaksiyona girip aPTT’yi normal hatta kısa gösterir, oysa hastanın gerçek hemostatik gücü majör cerrahi için yetersiz (~%15–20) düzeydedir — mutlaka hematolojiyle ek FVIII (inhibitör yoksa) veya rFVIIa (inhibitör varsa) planla!',
        '2. Hemofili A (×0,5) ve Hemofili B (×1,0–1,2) Formülünü Karıştırma: 80 kg bir hastada aktiviteyi %0’dan %100’e çıkarmak için FVIII’de 80 × 100 × 0,5 = 4.000 IU gerekirken, rekombinant FIX’te 80 × 100 × 1,2 ≈ 9.600 IU gerekir — Hemofili B’ye 0,5 çarpanıyla doz hesaplamak hastayı yarı yarıya korumasız ameliyata almak demektir!',
        '3. “Taşıyıcı Kadın Kanamaz” Efsanesi: X-inaktivasyonu (Lyonizasyon) nedeniyle Hemofili A veya B taşıyıcısı kadınların %20–30’unda faktör düzeyi %15–40 bandına düşebilir — ailede hemofili öyküsü olan her kadın hastada epidural/sezaryen veya cerrahi öncesi FVIII/FIX düzeyi ölçülmelidir!',
        '4. “Diş Çekimi / KBB Sonrası Boğazda Hafif Şişlik” = Retrofaringeal Hematom Acili: Hemofili hastasında entübasyon veya KBB girişimi sonrası gelişen boğaz ağrısı, ses kısıklığı, yutma güçlüğü veya boyun dolgunluğu basit entübasyon tahrişi değildir — önce ACİL FAKTÖR BOLUSU (hedef %100) ver, ardından uyanık fiberoptik/VL ile erken hava yolu güvencesi sağla!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / Postoperatif Kontrolsüz Hemofilik Kanama, Hava Yolu Hematomu veya FIX Anafilaksisi',
    subtitle: 'Önce FAKTÖR (%100 Pik!) — İnhibitör / Emisizumab’da rFVIIa (aPCC = TMA ✕!) · Hava Yolu Hematomunda Faktör Sonrası Erken VL/FOB!',
    triggers: [
      'Beklenmedik cerrahi/mukozal kanama, travma/acil cerrahi (kafa travması, karın içi kanama), faktör çukuruna düşüş veya entübasyon sonrası retrofaringeal/sublingual hematom',
      'İnhibitörlü hastada standart faktöre yanıtsızlık veya FIX inhibitörlü Hemofili B hastasında infüzyon sırasında anafilaksi',
    ],
    recognition: [
      'HEMORAJİK KRİZ: Cerrahi sahada pıhtı tutmayan yaygın sızıntı, kateter/drenlerden hızlanan kanama, boğazda şişlik/stridor/disfaji (hava yolu hematomu!), nörolojik defisit/baş ağrısı (İKK — görüntüleme beklemeden önce faktör ver!).',
      'İNHİBİTÖR / ANAFİLAKSİ: Tam faktör dozuna rağmen 15–30. dk pik aktivitesinin yükselmemesi ve kanamanın sürmesi; FIX infüzyonunda ürtiker, bronkospazm ve şok.',
    ],
    immediateSteps: [
      '1. “ÖNCE FAKTÖR VER, SONRA TETKİK ET” KURALI (İKK / HAVA YOLU / MASİF KANAMA): Hayati kanamada BT veya laboratuvar sonucunu ASLA bekleme — inhibitör öyküsü yoksa derhal %100 pik hedefleyen tam yükleme dozu FVIII (50 IU/kg IV) veya FIX (100–120 IU/kg IV) uygula!',
      '2. İNHİBİTÖR POZİTİF VEYA EMİSİZUMAB ALAN HASTADA: Standart FVIII/FIX etkisizdir → derhal rFVIIa (90 µg/kg IV, her 2–3 sa; Emisizumab varsa aPCC/FEIBA KESİN ✕ — TMA riski!) başlat; Emisizumab yoksa ve rFVIIa yanıtı yetersizse hematolojiyle aPCC (50–100 U/kg) değerlendir!',
      '3. ADJUVAN HEMOSTAZ & HAVA YOLU GÜVENLİĞİ: Hematüri ve aPCC kullanımı YOKSA 1 g IV Traneksamik Asit (TXA) ekle; normotermi (≥ 36,5 °C), iCa²⁺ ≥ 1,10 ve MTP desteğini sağla. Retrofaringeal/boyun hematomunda faktör bolusunun hemen ardından erken, deneyimli VL/uyanık FOB ile hava yolunu güvenceye al (kör nazal/tekrarlı girişim ✕!).',
      '4. FIX İNHİBİTÖR ANAFİLAKSİSİNDE: FIX infüzyonunu anında durdur, anafilaksi algoritması (%100 O₂ + IV/IM Adrenalin + sıvı!) uygula ve hemostaz için rFVIIa’ya geç; ardından seri faktör aktivitesi (kromojenik!) ve Bethesda titresiyle YBÜ’de izle.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon & Hemostaz Protokolünü Aç',
  },
  quickChecklist: [
    'Hemofili tipi (A vs B), şiddeti, güncel inhibitör (Bethesda) sonucu ve Emisizumab / EHL faktör rejimi teyit edildi',
    'Hematoloji yazılı cerrahi şeması alındı; ilk faktör bolusu (FVIII ×0,5 / FIX ×1,0–1,2) indüksiyon ve invazivlerden 30–60 dk ÖNCE verildi (Majör %80–100, Minör %50–80)',
    'Emisizumab alan hastada standart aPTT’ye güvenilmedi (sığır kromojenik FVIII!) ve yüksek doz aPCC (FEIBA — TMA!) kesin yasaklandı',
    'Atravmatik oral VL, US-rehberli tek girişli damar yolları, IM enjeksiyon / NSAİİ / Aspirin yasağı ve hemofilik artropati pedlemesi hazırlandı',
    'Hafif Tip A’da DDAVP kullanıldıysa 24 sa sıvı kısıtlaması + Na⁺ izlemi; post-op 7–14 günlük çukur faktör ve IPC planı doğrulandı',
  ],
  contextualLinks: [
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Kontrolsüz Hemofilik Kanama & Hemostaz Desteği)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Anafilaksi Acil Protokolü (FIX İnhibitörlü Hemofili B İnfüzyon Anafilaksisi)',
      href: '#arac=emergencies&sub=anaphylaxis',
      badge: 'Acil',
    },
    {
      label: 'Zor Hava Yolu / CICO Acil Protokolü (Retrofaringeal / Sublingual Hematom Yönetimi)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil',
    },
    {
      label: 'Edinsel Hemofili — Edinsel FVIII / FIX İnhibitörleri (ORPHA:599480 · Bypass rFVIIa / aPCC / rpFVIII)',
      href: '#arac=comorbidities&sub=acquired-hemophilia',
      badge: 'Hematoloji',
    },
    {
      label: 'Perioperatif Anemi & Hasta Kan Yönetimi — PBM (Kan Koruma & Antifibrinolitik İlkeler)',
      href: '#arac=comorbidities&sub=perioperative-anemia-and-pbm',
      badge: 'Hematoloji',
    },
    {
      label: 'Hiponatremi (Hafif Hemofili A’da Tekrarlayan DDAVP Sonrası Dilüsyonel Hiponatremi)',
      href: '#arac=comorbidities&sub=hyponatremia',
      badge: 'Elektrolit',
    },
    {
      label: 'Siroz & Portal Hipertansiyon (Erişkin Hemofilide Geçmiş HCV Enfeksiyonu & Ek Koagülopati)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Traneksamik Asit (TXA) Protokolü (Mukozal/Ortopedik Adjuvan · Hematüri & aPCC’de ✕!)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (NSAİİ / Aspirin Yasağında Güvenli 1. Basamak Analjezik)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Srivastava A, Santagostino E, Dougall A, et al; WFH Guidelines for the Management of Hemophilia panel. WFH Guidelines for the Management of Hemophilia, 3rd edition. Haemophilia. 2020;26(Suppl 6):1–158.',
      type: 'guideline',
      note: 'Majör (%80–100) ve minör (%50–80) cerrahi pik/çukur faktör hedefleri, FVIII/FIX doz formülleri, DDAVP/TXA kuralları, Emisizumab kromojenik test ve aPCC-TMA uyarısı.',
    },
    {
      citation:
        'OrphanAnesthesia / Orphanet (ORPHA:98878 — Hemophilia A; ORPHA:98879 — Hemophilia B) & Kietaibl S et al; ESAIC 2023 Management of Severe Peri-operative Bleeding Guidelines.',
      type: 'orphan',
      note: 'Nöraksiyel blok faktör eşikleri (≥ %50–80), atravmatik hava yolu, retrofaringeal hematom acili, taşıyıcı kadın taraması ve artropati pozisyonlaması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Congenital Coagulation Disorders & Hemophilia.',
      type: 'textbook',
      note: 'FVIII vs FIX farmakokinetiği, inhibitörlü hastada rFVIIa bypass stratejisi, FIX inhibitör anafilaksisi ve postoperatif analjezi/VTE dengesi.',
    },
  ],
};
