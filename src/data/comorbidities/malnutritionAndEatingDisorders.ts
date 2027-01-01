import { ComorbidityDefinition } from '../../types/comorbidities';

export const malnutritionAndEatingDisorders: ComorbidityDefinition = {
  id: 'malnutrition-and-eating-disorders',
  name: 'Ağır Malnütrisyon, Yeme Bozuklukları (Anoreksiya / Bulimiya) & Refeeding / TPN Yönetimi (ESPEN · ASPEN · Hipoalbüminemi · QTc)',
  englishName: 'Severe Malnutrition, Eating Disorders (Anorexia/Bulimia) & Refeeding/TPN',
  shortCode: 'Malnütrisyon · Anoreksiya & Refeeding',
  category: 'ozel_populasyon',
  categoryName: 'Özel Popülasyon & Sendromlar',
  secondaryCategories: ['endokrin_metabolik', 'kardiyovaskuler', 'hepatobilier_gis'],
  aliases: [
    'Malnutrition',
    'Malnütrisyon',
    'Ağır Malnütrisyon',
    'Kaşeksi',
    'Cachexia',
    'Sarkopeni',
    'Anoreksiya Nervoza',
    'Anorexia Nervosa',
    'Bulimiya Nervoza',
    'Bulimia Nervosa',
    'Yeme Bozuklukları',
    'Refeeding Syndrome',
    'Refeeding Sendromu',
    'Yeniden Beslenme Sendromu',
    'Hipofosfatemi',
    'TPN',
    'Total Parenteral Nütrisyon',
    'Hipoalbüminemi',
    'ESPEN',
    'B12 Eksikliği',
  ],
  tags: [
    {
      label: 'Refeeding Sendromu: Glukoz/TPN Öncesi IV Tiamin + PO₄³⁻ / K⁺ / Mg²⁺ (PO₄³⁻ < 1,5 = Ekstübasyon Başarısızlığı!)',
      tone: 'rose',
    },
    {
      label: 'Hipoalbüminemi (< 2,5–3 g/dL): Propofol / Midazolam / Lokal Anestezik Serbest Fraksiyonu ↑ → Dozu %30–50 Azalt (LAST!)',
      tone: 'amber',
    },
    {
      label: 'Anoreksiya (Bradikardi · QTc > 460–500 · Dar LV) · Bulimiya (Hipokalemik Alkaloz · Gastroparezi / RSI)',
      tone: 'indigo',
    },
    {
      label: 'TPN Ani Kesim = Rebound Hipoglisemi (%10 Dekstroz Köprüsü!) · Gizli B₁₂ Eksikliğinde N₂O ✕ · ESPEN 7–14 Gün',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'ESPEN Surgical Nutrition 2021 · ASPEN 2020 Refeeding · Stoelting’s 8e',
  summary:
    'Ağır cerrahi malnütrisyon, kanser kaşeksisi ve yeme bozuklukları (anoreksiya/bulimiya nervoza); hipoalbüminemiye bağlı artmış serbest anestezik ve lokal anestezik toksisitesi (LAST), yeniden beslenme (refeeding) hipofosfatemisi, uzun QTc/bradikardi, gastroparezi/hipokalemik metabolik alkaloz ve intraoperatif TPN kesilmesine bağlı derin rebound hipoglisemiyle yüksek perioperatif risk taşır. Anestezi güvenliği; elektif majör cerrahide 7–14 günlük ESPEN beslenme optimizasyonuna, indüksiyon ve lokal anestezik dozlarının %30–50 azaltılmasına, glukoz öncesi IV Tiamin ile elektrolit/fosfat düzeltmesine, N₂O yasağına ve kesintisiz TPN/%10 dekstroz köprülemesine dayanır.',
  redFlagBanner: {
    title: 'Ağır Malnütrisyon, Yeme Bozuklukları ve Refeeding/TPN’de 5 Kritik Anestezi Tuzağı',
    message:
      '1) Yeniden beslenme (refeeding) sendromu ve akut hipofosfatemi: Uzun açlık sonrası karbonhidrat/TPN başlatılması insülin patlamasıyla ani PO₄³⁻, K⁺ ve Mg²⁺ çöküşü ile Tiamin tükenmesi yaratır; PO₄³⁻ < 1,5 mg/dL diyafram kontraktilitesini ve 2,3-DPG’yi bozarak ekstübasyon başarısızlığı, kalp yetersizliği, hemoliz ve Torsades tetikler (glukozdan ÖNCE mutlaka IV Tiamin + yavaş IV fosfat/K⁺/Mg²⁺ replasmanı!). 2) Hipoalbüminemi ve sarkopenide aşırı doz / LAST riski: Albümin < 2,5–3,0 g/dL olduğunda proteine yüksek bağlanan Propofol, Midazolam, Fentanil ve lokal anesteziklerin (Bupivakain/Ropivakain) serbest fraksiyonu dramatik artar; standart indüksiyon derin şok, standart blok dozu ise LAST yapabileceğinden dozlar %30–50 azaltılır ve sarkopenide kantitatif TOF ≥ 0,95 doğrulanır. 3) Anoreksiya kardiyak profili (QTc / bradikardi / dar LV) ve bulimiya aspirasyonu: Anoreksiya nervozada ağır sinüs bradikardisi, uzamış QTc (> 460–500 ms — Ondansetron/Droperidol/Haloperidol ✕!) ve azalmış LV kütlesi (aşırı sıvı = akciğer ödemi!) görülür; bulimiyada ise hipokloremik hipokalemik metabolik alkaloz (İdrar Cl⁻ < 20), gastroparezi (modifiye RSI!) ve erozyonlu kırılgan dişler vardır. 4) İntraoperatif TPN ani kesilmesine bağlı rebound hipoglisemi: Santral TPN ameliyatta aniden kapatılırsa yüksek endojen insülin 30–60 dk içinde ağır rebound hipoglisemi oluşturur → TPN ya hızı korunarak/yarıya inilerek sürdürülür ya da eşdeğer %10 Dekstroz ile köprülenir ve TPN lümeninden ASLA başka ilaç/bolus verilmez. 5) Gizli B₁₂ eksikliğinde N₂O yasağı ve derin hipotermi: Malnütrisyon, bariatrik cerrahi veya veganlık zeminindeki gizli B₁₂ eksikliğinde N₂O akut subakut kombine spinal kord dejenerasyonu tetikler; yağ dokusu kaybı nedeniyle derin hipotermi ve osteopeni/bası yaralarına karşı aktif ısıtma (≥ 36,5 °C) ve jel ped koruması zorunludur.',
  },
  cockpitHighlights: [
    {
      label: 'Refeeding & Fosfat',
      value: 'Önce Tiamin · PO₄³⁻ / K⁺ / Mg²⁺',
      detail: 'PO₄³⁻ < 1,5 = diyafram felci / ekstübasyon başarısızlığı + Torsades! Yavaş kalori (10–15 kcal/kg) + yavaş IV fosfat!',
      tone: 'rose',
    },
    {
      label: 'Hipoalbüminemi & LAST',
      value: 'İndüksiyon & LA Dozu %30–50 ↓',
      detail: 'Albümin < 2,5–3 → serbest Propofol/BZD/Bupivakain ↑! Psödokolinesteraz ↓ + sarkopenide kantitatif TOF ≥ 0,95!',
      tone: 'amber',
    },
    {
      label: 'Anoreksiya & Bulimiya',
      value: 'QTc / Dar LV · Alkaloz / RSI',
      detail: 'Anoreksiya: QTc > 460–500 (Ondansetron/Droperidol ✕!), kısıtlı sıvı · Bulimiya: K⁺ < 3 düzelt + gastroparezi RSI!',
      tone: 'indigo',
    },
    {
      label: 'TPN · N₂O ✕ · ESPEN',
      value: '%10 Dekstroz Köprüsü · 7–14 Gün',
      detail: 'TPN ani kesim = rebound hipoglisemi! TPN lümenine bolus ✕ · B₁₂ eksikliğinde N₂O ✕ · ESPEN majör cerrahide 7–14 g beslenme!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Hipoalbüminemi, Sarkopeni & Değişmiş İlaç Farmakokinetiği: Ağır malnütrisyonda serum albümini (< 2,5–3,0 g/dL) ve α₁-asit glikoprotein düşer; proteine yüksek oranda bağlanan Propofol, Midazolam, Fentanil, Tiopental ve lokal anesteziklerin (Bupivakain, Ropivakain) aktif serbest fraksiyonu belirgin artarak standart dozlarda derin kardiyovasküler depresyon ve lokal anestezik sistemik toksisitesi (LAST) oluşturur. Azalmış plazma psödokolinesteraz düzeyi Süksinilkolin ve Mivakuryum etkisini uzatır; iskelet kası sarkopenisi non-depolarizan NMB’lere ve opioid solunum depresyonuna aşırı duyarlılık yaratır.',
    'Refeeding (Yeniden Beslenme) Sendromu Fizyolojisi (ASPEN 2020): Açlıkta katabolik fazda olan vücut, enteral/parenteral glukoz veya TPN aldığında ani insülin salınımı gerçekleşir. İnsülin hücre içine hızla fosfat (PO₄³⁻), potasyum (K⁺), magnezyum (Mg²⁺) ve su çekerken karbonhidrat metabolizması kalan tiamin (B₁) depolarını tüketir. Sonuçta ağır hipofosfatemi (ATP ve 2,3-DPG çöküşü → diyafram güçsüzlüğü, solunum yetmezliği, kalp yetersizliği, hemoliz, rabdomiyoliz), hipokalemi/hipomagnezemi (Torsades de Pointes!), sıvı-sodyum retansiyonu (akciğer ödemi) ve akut Wernicke ensefalopatisi gelişir.',
    'Anoreksiya Nervoza vs Bulimiya Nervoza Organ Etkileri: Kısıtlayıcı Anoreksiya Nervozada (BKİ < 15–17) adaptif vagal hipertoniyle şiddetli sinüs bradikardisi (30–45/dk), miyokard atrofisi (düşük LV kütlesi, mitral kapak prolapsusu, dar diyastolik rezerv → aşırı sıvıyla ani akciğer ödemi!), uzamış QTc (> 460–500 ms → ani kardiyak ölüm!), kemik iliği baskılanması (anemi/lökopeni), hipoglisemi, derin hipotermi ve ağır osteoporoz görülür. Bulimiya Nervozada (kusma, laksatif/diüretik kötüye kullanımı) ise hipokloremik hipokalemik metabolik alkaloz (İdrar Cl⁻ < 20 mEq/L), gastroparezi/gecikmiş mide boşalması, özofajit/Mallory-Weiss, parotis hipertrofisi ve kırılgan/erozyonlu dişler baskındır.',
    'ESPEN Cerrahi Risk & B₁₂–N₂O Etkileşimi: BKİ < 18,5 kg/m², son 6 ayda > %10–15 kilo kaybı veya Albümin < 3,0 g/dL varlığı majör GİS/kanser cerrahisinde anastomoz kaçağı, yara ayrılması, nozokomiyal enfeksiyon ve 30 günlük mortaliteyi 2–4 kat artırır. Kronik malnütrisyon, bariatrik/gastrik rezeksiyon veya veganlık kaynaklı gizli Vitamin B₁₂ eksikliğinde N₂O (azot protoksit), metiyonin sentazı geri dönüşsüz inaktive ederek haftalar içinde geri dönüşsüz subakut kombine spinal kord dejenerasyonu (paraparezi/ataksi) tetikler.',
  ],
  severityClassification: {
    title: 'Malnütrisyon, Yeme Bozuklukları ve Refeeding / TPN Perioperatif Risk Evrelemesi',
    rows: [
      {
        stage: 'ESPEN Ağır Cerrahi Malnütrisyon / Kanser Kaşeksisi',
        criteria:
          'BKİ < 18,5 kg/m², son 6 ayda > %10–15 kilo kaybı, Albümin < 3,0 g/dL (karaciğer/böbrek yetmezliği olmadan) veya NRS-2002 ≥ 5.',
        anestheticImplication:
          'YÜKSEK CERRAHİ KOMPLİKASYON RİSKİ! ESPEN’e göre majör elektif cerrahi öncesi 7–14 gün beslenme optimizasyonu önerilir; indüksiyon/LA dozları %30–50 azaltılır, aktif ısıtma ve kantitatif TOF şarttır.',
      },
      {
        stage: 'Anoreksiya Nervoza (Kısıtlayıcı / Ağır BKİ < 15–17 kg/m²)',
        criteria:
          'Sinüs bradikardisi (30–45/dk), uzamış QTc (> 460–500 ms), düşük LV kütlesi/MVP, hipotermi, pansitopeni veya ağır osteoporoz.',
        anestheticImplication:
          'YÜKSEK ARİTMİ & AKCİĞER ÖDEMİ RİSKİ! QTc uzatan ilaçlar ✕ (Ondansetron/Droperidol/Haloperidol!), kısıtlı dikkatli sıvı, aktif ısıtma, nazik pozisyonlama ve post-op sürekli EKG telemetri!',
      },
      {
        stage: 'Bulimiya Nervoza (Kusma / Laksatif-Diüretik Kötüye Kullanımı)',
        criteria:
          'Hipokalemi (K⁺ < 3,0–3,5), hipokloremik metabolik alkaloz (İdrar Cl⁻ < 20), hipomagnezemi, gastroparezi, özofajit ve diş erozyonu.',
        anestheticImplication:
          'YÜKSEK ASPİRASYON & ELEKTROLİT RİSKİ! Elektif cerrahi öncesi K⁺/Cl⁻/Mg²⁺ düzeltilir (%0,9 NaCl + KCl); dolu mide kabul edilip modifiye RSI ve kırılgan diş koruması uygulanır.',
      },
      {
        stage: 'Yüksek Refeeding Riski (ASPEN 2020) & Aktif Santral TPN Alan Hasta',
        criteria:
          '5–10+ gün minimal/sıfır beslenme, düşük bazal PO₄³⁻/K⁺/Mg²⁺, kronik alkol/kaşeksi veya ameliyathaneye aktif TPN infüzyonuyla gelme.',
        anestheticImplication:
          'KRİTİK METABOLİK RİSK! Glukoz/beslenme öncesi IV Tiamin + yavaş fosfat/K⁺/Mg²⁺ replasmanı; TPN ameliyatta aniden kesilmez (%10 Dekstroz köprüsü + 1–2 sa KŞ!), TPN lümeninden asla bolus verilmez!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Hipoalbüminemi & Sarkopeni Doz Azaltımı (%30–50 ↓) + LAST & Kantitatif TOF Koruması',
      content:
        'Albümin < 2,5–3,0 g/dL olan malnütrisyonlu/kaşektik hastalarda Propofol, Midazolam ve Fentanil indüksiyon dozları %30–50 azaltılarak BIS kılavuzluğunda yavaş titre edilir. Rejyonal bloklarda artmış serbest lokal anestezik fraksiyonu nedeniyle maksimum Bupivakain/Ropivakain dozu %25–30 azaltılır ve %20 Lipid Emülsiyonu hazır bulundurulur. Sarkopeni ve düşük psödokolinesteraz nedeniyle kantitatif TOF ≥ 0,95 (Rokuronyum + Sugammadeks veya Sisatrakuryum) zorunludur.',
    },
    {
      number: 2,
      title: 'Refeeding Sendromu Koruması: Glukoz/TPN Öncesi IV Tiamin + PO₄³⁻ / K⁺ / Mg²⁺ Takibi',
      content:
        'Yüksek refeeding riskli hastada karbonhidrat/TPN başlamadan önce mutlaka IV Tiamin (100–300 mg) verilir; serum PO₄³⁻, K⁺ ve Mg²⁺ düzeltilir ve kalori yavaş (10–15 kcal/kg/gün) artırılır. Postoperatif ekstübasyon başarısızlığı veya kas güçsüzlüğünde mutlaka serum fosfatı kontrol edilir (PO₄³⁻ < 1,5 mg/dL ise yavaş IV potasyum/sodyum fosfat replasmanı — hızlı IV fosfat bolusu hipokalsemik tetani/aritmi yapar!).',
    },
    {
      number: 3,
      title: 'Anoreksiya Kardiyak Güvenliği (QTc > 460–500 ms · Dar LV Sıvı Penceresi) & Bulimiya RSI',
      content:
        'Anoreksiya nervozada uzamış QTc nedeniyle Ondansetron, Droperidol, Haloperidol, Metoklopramid ve yüksek doz Sevoflurandan kaçınılır (PONV için Deksametazon, Propofol, MgSO₄ tercih edilir; defibrilatör pedleri ve IV MgSO₄ hazır!). Küçük sol ventrikül aşırı sıvı yükünü tolere edemeyip hızla akciğer ödemine girer. Bulimiya veya ağır gastroparezide ise elektrolitler (K⁺ ≥ 3,5, Mg²⁺ ≥ 2,0, Cl⁻) düzeltilip modifiye RSI uygulanır.',
    },
    {
      number: 4,
      title: 'İntraoperatif TPN Protokolü: Aniden Kesme (Rebound Hipoglisemi!) & TPN Lümenine Bolus ✕',
      content:
        'Santral TPN infüzyonuyla ameliyathaneye gelen hastada TPN’yi aniden kapatmak, kanda dolaşan yüksek endojen insülin nedeniyle 30–60 dakika içinde derin rebound hipoglisemi (< 54 mg/dL) oluşturur! Kısa/stabil vakada TPN ayrı pompa hattında hızı korunarak (veya %50 azaltılarak) sürdürülebilir; uzun/kanamalı vakada kesilmesi gerekiyorsa hız 1–2 saatte kademeli indirilip eşdeğer %10 Dekstroz infüzyonuyla köprülenir ve 1–2 saatte bir KŞ ölçülür. TPN lümeninden ASLA başka ilaç, antibiyotik veya kan ürünü verilmez (CLABSI + çökelti + ani şeker bolusu!).',
    },
    {
      number: 5,
      title: 'Gizli B₁₂ Eksikliğinde N₂O Yasağı, Aktif Isıtma (≥ 36,5 °C) & Osteopeni / Bası Koruması',
      content:
        'Kronik malnütrisyon, bariatrik/gastrik cerrahi veya yeme bozukluklarında gizli Vitamin B₁₂ eksikliği sık olduğundan N₂O (azot protoksit) kullanılmaz (akut spinal kord demiyelinizasyonu!). Subkütan yağ yalıtımı kaybolduğu için çekirdek ısı hızla düşer → indüksiyon öncesinden itibaren zorlamalı sıcak hava + ısıtılmış IV sıvılar (≥ 36,5 °C) ve ağır osteoporoz/cilt kırılganlığına karşı tüm kemik çıkıntıları ile periferik sinirler (peroneal, ulnar) jel pedlerle korunur.',
    },
    {
      number: 6,
      title: 'ESPEN 7–14 Günlük Preoperatif Beslenme Optimizasyonu (Majör Elektif Cerrahide)',
      content:
        'Albümin < 3,0 g/dL, BKİ < 18,5 veya 6 ayda > %10–15 kilo kaybı olan ağır malnütrisyonlu hastada majör elektif GİS/onkoloji cerrahisi — kanser ilerlemesi izin veriyorsa — 7–14 gün ertelenerek enteral (mümkünse) veya parenteral beslenme optimizasyonu yapılması anastomoz kaçağı ve postoperatif mortaliteyi anlamlı azaltır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Elektrolitler, Fosfat & Kardiyak İletim (Refeeding & QTc!)',
      direction: 'stable',
      target: 'K⁺ ≥ 3,5–4,0 · Mg²⁺ ≥ 2,0 · PO₄³⁻ ≥ 2,5 mg/dL · QTc < 460 ms (Anoreksiya!)',
      rationale: 'Hipofosfatemi diyafram/kalp yetmezliği, hipokalemi/hipomagnezemi ve uzun QTc ise Torsades de Pointes tetikler.',
    },
    {
      parameter: 'Glisemi (TPN Köprüleme) & Dar Sıvı Dengesi (Küçük LV)',
      direction: 'stable',
      target: 'KŞ 100–180 mg/dL (TPN Kesilirse %10 Dekstroz Köprüsü · q1–2h KŞ!) · Hedefe Yönelik Kısıtlı Sıvı',
      rationale: 'TPN ani kesimi rebound hipoglisemi, anoreksik küçük sol ventriküle hızlı kristalloid bolusu ise akciğer ödemi yapar.',
    },
    {
      parameter: 'Çekirdek Sıcaklık & Nöromusküler Derlenme',
      direction: 'stable',
      target: 'Çekirdek Isı 36,5–37,2 °C (Aktif Isıtma!) · BIS 40–60 · Kantitatif TOF ≥ 0,95',
      rationale: 'Yağ dokusu yokluğu derin hipotermiyi, sarkopeni ve hipoalbüminemi ise uzamış NMB ve ilaç birikimini hızlandırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O — Gizli B₁₂ Eksikliği Riskinde!)',
        detail: 'Metiyonin sentazı geri dönüşsüz inhibe ederek malnütrisyonlu/bariatrik/vegan hastalarda akut subakut kombine spinal kord dejenerasyonu (paraparezi) tetikler.',
        alternative: 'Hava / O₂ + Sevofluran/Desfluran veya azaltılmış doz titre Propofol TIVA',
      },
      {
        agent: 'Uzamış QTc (> 460–500 ms) Olan Anoreksiyada Ondansetron, Droperidol, Haloperidol & Metoklopramid',
        detail: 'Hipokalemi/hipomagnezemi ve sinüs bradikardisi zemininde ölümcül Torsades de Pointes tetikler.',
        alternative: 'PONV için Deksametazon, düşük doz Propofol veya Aprepitant; K⁺ ≥ 4,0 ve Mg²⁺ ≥ 2,0 koru',
      },
      {
        agent: 'TPN Santral Lümeninden Başka İlaç / Bolus / Kan Ürünü Vermek veya TPN’yi Köprüsüz Aniden Kapatmak',
        detail: 'Kateter enfeksiyonu (CLABSI), ilaç çökeltisi/hiperglisemi bolusu veya ani kesimde derin rebound hipoglisemi (< 54 mg/dL) oluşturur.',
        alternative: 'İlaçlar için ayrı IV/lümen kullan; TPN kesilecekse hızını azaltıp %10 Dekstroz ile köprüle ve 1–2 sa KŞ ölç',
      },
      {
        agent: 'Hipoalbüminemide Standart (Tam) İndüksiyon & Maksimum Doz Lokal Anestezik (Bupivakain)',
        detail: 'Artmış serbest ilaç fraksiyonu derin hipotansiyon, koma ve lokal anestezik sistemik toksisitesi (LAST) riskini belirgin yükseltir.',
        alternative: 'İndüksiyon ve BZD/opioid dozunu %30–50 azalt (BIS kılavuzlu!); rejyonalde USG + %25–30 azaltılmış Ropivakain/Bupivakain',
      },
    ],
    caution: [
      {
        agent: 'Hızlı IV Fosfat Replasmanı (Refeeding Hipofosfatemisinde)',
        detail: 'Hızlı IV potasyum/sodyum fosfat bolusu iyonize kalsiyumu bağlayarak akut hipokalsemik tetani, hipotansiyon ve kardiyak arrest yapabilir.',
        alternative: 'IV fosfatı 4–6 saatlik yavaş infüzyonla (genellikle 15–30 mmol/4–6 sa) ver ve eşzamanlı iyonize Ca²⁺ izle',
      },
      {
        agent: 'Süksinilkolin & Non-Depolarizan NMB’ler',
        detail: 'Hipoalbüminemi/malnütrisyonda plazma psödokolinesterazı düşebilir (Süksinilkolin uzar!); sarkopeni ve hipokalemi non-depolarizan NMB etkisini güçlendirir.',
        alternative: 'Modifiye RSI’da düşük/titre Rokuronyum + kantitatif TOF ≥ 0,95 + Sugammadeks (veya Sisatrakuryum)',
      },
    ],
    preferred: [
      {
        agent: 'Düşük Doz Yavaş Titre Propofol (veya Etomidat) + Sevofluran/Desfluran (QTc İzlemi!) + Remifentanil + Sisatrakuryum / Rokuronyum (+ Sugammadeks)',
        detail: 'Hipoalbüminemide birikmeden, kısa etki süresiyle hızlı ve öngörülebilir derlenme sağlar.',
      },
      {
        agent: 'IV Tiamin (Glukoz Öncesi!) + Yavaş IV Fosfat/K⁺/Mg²⁺ + %10 Dekstroz TPN Köprüsü + Aktif Isıtma',
        detail: 'Refeeding sendromunu, Wernicke ensefalopatisini ve TPN rebound hipoglisemisini güvenle önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Total Parenteral Nütrisyon (TPN — Santral Hat)',
        action: 'individualize',
        actionLabel: 'KISA VAKADA DEVAM · KESİLECEKSE %10 DEKSTROZ KÖPRÜSÜ + q1–2h KŞ!',
        timing: 'Kısa/stabil vakada mevcut ayrı pompasında sürdürülür (veya %50 azaltılır); kesilecekse kademeli azaltılıp eşdeğer %10 Dekstroz açılır',
        rationale: 'Yüksek endojen insüline bağlı ani ve ağır intraoperatif rebound hipoglisemiyi önler.',
      },
      {
        drugClass: 'SSRI / Psikiyatrik Tedavi (Yeme Bozuklukları) & Elektrolit / Vitamin Replasmanı',
        action: 'continue',
        actionLabel: 'SSRI DEVAM (QTc & SEROTONİN İZLE!) · TİAMİN / K⁺ / PO₄³⁻ / Mg²⁺ REPLASE ET',
        timing: 'Kronik SSRI kesilmez (ancak Sitalopram/Essitalopram QTc uzatabilir!); ameliyat öncesi Tiamin ve elektrolitler tamamlanır',
        rationale: 'Çekilme/ajitasyonu önlerken Torsades ve refeeding komplikasyonlarını engeller.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Ağır Düzeltilmemiş Elektrolit Bozukluğu (K⁺ < 3,0 · PO₄³⁻ < 1,5 · Mg²⁺ < 1,4), QTc > 500 ms veya Aktif Akut Refeeding Kardiyopulmoner Dekompansasyonu',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele — Önce Yavaş Elektrolit / Tiamin / Kardiyak Stabilizasyon',
      detail: 'Ağır hipokalemi, hipofosfatemi ve QTc > 500 ms intraoperatif Torsades de Pointes ve postoperatif ekstübasyon başarısızlığına yol açar.',
    },
    {
      condition: 'ESPEN Ağır Cerrahi Malnütrisyon (Albümin < 3,0 · BKİ < 18,5 · > %10–15 Kilo Kaybı) — Majör Elektif GİS / Onkoloji Cerrahisi',
      decision: 'individualize',
      decisionLabel: 'Mümkünse 7–14 Gün Preoperatif Nütrisyon Optimizasyonu İçin Ertele (ESPEN 2021)',
      detail: 'Preoperatif enteral/immünonütrisyon desteği anastomoz kaçağını, enfeksiyonu ve cerrahi mortaliteyi anlamlı azaltır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'BKİ, son 3–6 aydaki kilo kaybı yüzdesi, beslenme açığı süresi (refeeding riski!), TPN/enteral tüp varlığı, kusma/laksatif-diüretik kullanımı (bulimiya!), baş dönmesi/senkop (anoreksiya bradikardi/QTc!), diş erozyonu, bariatrik/veganlık (B₁₂!) ve osteoporoz/kırık öyküsü sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Serum albümin/prealbümin, tam kan (anemi/lökopeni/trombositopeni), kreatinin/üre (düşük kas kütlesi nedeniyle kreatinin yalancı düşük görünebilir!), KCFT, INR, KŞ ve MUTLAKA tam elektrolit + mineral paneli (Na⁺, K⁺, Cl⁻, HCO₃⁻, Mg²⁺, PO₄³⁻, Ca²⁺!), 12-derivasyon EKG (QTc & bradikardi!) ve ağır anoreksiya/refeeding’de TTE (LV kütlesi, perikardiyal efüzyon, MVP!).',
      ],
      optimizationAndConsults: [
        'Elektrolit/fosfat replasmanı + glukozdan önce IV Tiamin; ESPEN ağır malnütrisyonda majör elektif cerrahi öncesi 7–14 gün klinik nütrisyon konsültasyonu; TPN alan hastada intraoperatif köprüleme planı netleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'N₂O ✕! Hipoalbüminemi nedeniyle tüm IV anestezikler %30–50 azaltılarak yavaş titre edilir (BIS 40–60!). Rejyonal blok planlanıyorsa USG kılavuzluğu + %25–30 azaltılmış lokal anestezik dozu ve hazır %20 Lipid Emülsiyonu şarttır.',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG (QTc & aritmi — anoreksiyada defibrilatör pedleri hazır!), sürekli çekirdek ısı (≥ 36,5 °C), BIS, kantitatif TOF, TPN/köprüleme hastasında 1–2 saatlik KŞ ve ağır olguda seri AKG/elektrolit (K⁺, PO₄³⁻, Ca²⁺) için invaziv arter hattı.',
      ],
      airwayManagement: [
        'Bulimiya, ağır gastroparezi veya enteral beslenme tüpü varsa modifiye RSI; kırılgan/erozyonlu dişler ve ince mukozaya karşı nazik videolaringoskopi.',
      ],
      inductionAndMaintenance: [
        'Anoreksik küçük LV’de aşırı sıvı yüklemesinden kaçın (hedefe yönelik kısıtlı sıvı!); TPN lümeninden asla bolus ilaç verme; QTc uzunsa Ondansetron/Droperidol yerine Deksametazon kullan.',
      ],
      ventilationFluidPosition: [
        'İndüksiyon öncesinden itibaren aktif ısıtma (zorlamalı hava + ısıtılmış sıvı); sarkopeni, ince cilt ve osteoporoz nedeniyle ulnar, peroneal sinirler ve tüm kemik çıkıntıları jel pedlerle özenle desteklenir.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95 (Sugammadeks!), normotermi (≥ 36,5 °C) ve normal PO₄³⁻/K⁺ doğrulanarak tam uyanık ekstübasyon (açıklanamayan solunum kası güçsüzlüğünde derhal PO₄³⁻ ve Mg²⁺ kontrol et!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Ağır anoreksiya (QTc/bradikardi) veya yüksek refeeding riskli hastalar ilk 24–72 saat HDU/YBÜ’de sürekli EKG telemetri, günlük/12 saatlik PO₄³⁻, K⁺, Mg²⁺, KŞ ve sıvı dengesi (akciğer ödemi!) açısından izlenir.',
      ],
      analgesiaStrategy: [
        'Ağır malnütrisyonda glutatyon depoları düşük olduğundan Parasetamol dozu ≤ 2–3 g/gün ile sınırlanır (kilo bazlı!); azaltılmış dozlu USG rejyonal blok + düşük doz titre kısa etkili opioid tercih edilir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif beslenme (enteral/TPN) refeeding riski varsa yavaş (10–15 kcal/kg/gün) + IV Tiamin + yakın PO₄³⁻/K⁺/Mg²⁺ takibiyle artırılır; yara iyileşmesi ve enfeksiyon yakından izlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'refeeding-aspen-2020-bedside',
      title: 'ASPEN 2020 Refeeding Sendromu Yatak Başı Protokolü & Güvenli Fosfat Replasmanı',
      badge: 'ASPEN 2020',
      tone: 'rose',
      items: [
        'Yüksek Risk Kriterleri (≥ 1 Majör veya ≥ 2 Minör): BKİ < 16 kg/m², 3–6 ayda > %10–15 kilo kaybı, > 5–10 gün ihmal edilebilir oral alım, başlangıçta düşük serum PO₄³⁻ / K⁺ / Mg²⁺ veya ağır alkol/anoreksiya/kanser kaşeksisi.',
        'Altın Sıra: (1) Kalori/glukoz başlamadan ÖNCE IV Tiamin 100–300 mg (× 3–5 gün), (2) Başlangıçta 10–15 kcal/kg/gün yavaş kalori ve 4–7 günde kademeli artış, (3) İlk 72 saatte her 12 saatte bir PO₄³⁻, K⁺, Mg²⁺ ve Ca²⁺ ölçümü, (4) Aşırı sodyum/sıvı yükünden kaçınma (sıfır ödeme dikkat!).',
        'Güvenli IV Fosfat Düzeltmesi: Orta hipofosfatemi (1,5–2,4 mg/dL) oral veya 15 mmol IV/4–6 saat; ağır hipofosfatemi (< 1,5 mg/dL — ekstübasyon başarısızlığı / kalp yetmezliği!) 30–45 mmol IV potasyum veya sodyum fosfat, 6–8 saatte yavaş infüzyonla verilir (ASLA hızlı bolus verme → akut hipokalsemi/tetani/arrest!).',
      ],
    },
    {
      id: 'intraop-tpn-bridging-and-espen',
      title: 'İntraoperatif TPN Köprüleme Şeması & ESPEN 7–14 Günlük Optimizasyon',
      badge: 'TPN · ESPEN',
      tone: 'sky',
      items: [
        'TPN’li Hasta Ameliyathaneye Geldiğinde 3 Kural: (1) TPN lümenine dokunma — yalnızca TPN’ye özel ayrı pompa/lümen kalır, asla antibiyotik/vazopresör/kan verilmez; (2) Kısa/stabil vakada TPN mevcut hızında (veya %50 azaltılarak) devam edilebilir; (3) Majör/uzun vakada kesilecekse hızını 1–2 saatte azalt ve kesildiği anda eşdeğer karbonhidrat hızında %10 Dekstroz infüzyonu başlat + 1–2 saatte bir KŞ ölç (rebound hipoglisemi koruması!).',
        'ESPEN Cerrahi Kılavuzu: Ağır malnütrisyonlu hastada (Albümin < 3,0, BKİ < 18,5, > %10–15 kilo kaybı) majör elektif GİS/onkoloji cerrahisi öncesi 7–14 gün beslenme desteği (tercihen oral/enteral, yetmiyorsa TPN) postoperatif enfeksiyon ve anastomoz kaçağını belirgin azaltır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Refeeding Hipofosfatemik Solunum Yetmezliği / Torsades · TPN Rebound Hipoglisemi · Hipoalbüminemik LAST',
    subtitle: 'İlk 60 Saniyede Glukoz, Magnezyum/Fosfat ve Lipid Emülsiyonu Kurtarma',
    triggers: [
      'TPN’nin ameliyathanede köprüsüz aniden kapatılması (derin rebound hipoglisemi!)',
      'Refeeding hipofosfatemisi (< 1,5 mg/dL) ve hipokalemi/uzun QTc (ekstübasyon başarısızlığı / Torsades!)',
      'Hipoalbüminemi zemininde standart doz lokal anestezik sonrası LAST (nöbet / kardiyak arrest!)',
    ],
    recognition: [
      'TPN REBOUND HİPOGLİSEMİ: TPN kesildikten 30–60 dk sonra KŞ < 54–70 mg/dL, açıklanamayan taşikardi, terleme veya gecikmiş uyanma/nöbet.',
      'REFEEDING / TORSADES: Ekstübasyonda yetersiz tidal volüm/diyafram güçsüzlüğü (PO₄³⁻ < 1,5!), akciğer ödemi veya polimorfik VT (Torsades de Pointes!).',
      'HİPOALBÜMİNEMİK LAST: Blok sonrası ani kulak çınlaması, ajitasyon, jeneralize nöbet veya bradikardi/asistoli/VT.',
    ],
    immediateSteps: [
      '1. TPN REBOUND HİPOGLİSEMİ (< 70 mg/dL) İSE: Derhal IV 15–25 g Dekstroz (%10 Dekstroz 150–250 mL yavaş IV — tiamin verilmediyse eşzamanlı IV Tiamin 100–200 mg!) ver, ardından sürekli %10 Dekstroz infüzyonu aç ve 15 dk sonra KŞ tekrarla!',
      '2. REFEEDING TORSADES / SOLUNUM YETMEZLİĞİ İSE: Torsades’te derhal IV MgSO₄ 2 g (1–2 dk’da) + hemodinami bozuksa defibrilasyon + K⁺ ≥ 4,0; hipofosfatemik solunum yetmezliğinde kalori hızını yarıya indir, güvenli solunum desteği (NIV/entübasyon) + yavaş IV fosfat (15–30 mmol/4–6 sa) + IV Tiamin uygula!',
      '3. HİPOALBÜMİNEMİK LAST İSE: Lokal anestezik enjeksiyonunu durdur, hava yolunu koru (%100 O₂), nöbette düşük doz Midazolam (Propofol değil!) ve derhal %20 Lipid Emülsiyonu (1,5 mL/kg bolus → 0,25 mL/kg/dk infüzyon) başlat!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-hypoglycemia',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Hipoglisemi Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'BKİ, kilo kaybı, serum albümin (< 3,0 → ESPEN 7–14 gün optimizasyon!), K⁺, Mg²⁺, PO₄³⁻, Ca²⁺ ve 12-derivasyon EKG (QTc!) kontrol edildi',
    'Refeeding riskinde karbonhidrat/TPN öncesi IV Tiamin (100–300 mg) ve elektrolit/fosfat replasmanı tamamlandı',
    'Hipoalbüminemi nedeniyle Propofol/BZD/opioid indüksiyonu %30–50, rejyonal lokal anestezik maksimum dozu %25–30 azaltıldı (%20 Lipid hazır!); N₂O dışlandı',
    'Anoreksiyada QTc uzatan ilaçlar (Ondansetron/Droperidol/Haloperidol) dışlandı ve dar sıvı dengesi planlandı; bulimiyada modifiye RSI hazır',
    'TPN ayrı lümende korundu (kesilecekse %10 Dekstroz köprüsü + q1–2h KŞ!), aktif ısıtma (≥ 36,5 °C), jel pedler ve kantitatif TOF ≥ 0,95 sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Obezite & Metabolik Sendrom (Nütrisyonel Spektrumun Karşı Ucu)',
      href: '#arac=comorbidities&sub=obesity',
      badge: 'Endokrin',
    },
    {
      label: 'Uzun QT Sendromu (Anoreksiyada QTc > 460–500 ms & Torsades Koruması)',
      href: '#arac=comorbidities&sub=long-qt-syndrome',
      badge: 'Aritmi',
    },
    {
      label: 'Alkol İlişkili Karaciğer Hastalığı (Wernicke Ensefalopatisi & IV Tiamin)',
      href: '#arac=comorbidities&sub=alcohol-associated-liver-disease',
      badge: 'Hepatobilier',
    },
    {
      label: 'İntraoperatif Hipoglisemi Krizi (TPN Ani Kesim Rebound Hipoglisemisi)',
      href: '#arac=emergencies&sub=intraop-hypoglycemia',
      badge: 'Acil',
    },
    {
      label: 'Lokal Anestezik Sistemik Toksisitesi — LAST (Hipoalbüminemi Riski & %20 Lipid)',
      href: '#arac=emergencies&sub=last',
      badge: 'Acil',
    },
    {
      label: 'Yatak Başı AKG Analizi (Bulimiya Hipokloremik Alkaloz · İdrar Cl⁻ < 20)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Magnezyum Sülfat Protokolü (Torsades & Refeeding Elektrolit Koruması)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Sarkopenide Kantitatif TOF ≥ 0,95 Tam Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Weimann A, Braga M, Carli F, et al. ESPEN practical guideline: Clinical nutrition in surgery. Clin Nutr. 2021;40(7):4745–4761.',
      type: 'guideline',
      note: 'Ağır cerrahi malnütrisyon kriterleri (Albümin < 3,0, BKİ < 18,5, > %10–15 kilo kaybı), 7–14 gün preoperatif beslenme optimizasyonu ve perioperatif TPN ilkeleri.',
    },
    {
      citation:
        'da Silva JSV, Seres DS, Sabino K, et al. ASPEN Consensus Recommendations for Refeeding Syndrome. Nutr Clin Pract. 2020;35(2):178–195.',
      type: 'guideline',
      note: 'Refeeding risk sınıflaması, glukoz öncesi IV Tiamin, yavaş kalori artışı ve güvenli fosfat/K⁺/Mg²⁺ replasman protokolü.',
    },
    {
      citation:
        'Seller CA, Ravalia A. Anaesthetic implications of anorexia nervosa. Anaesthesia. 2003;58(5):437–443 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Nutritional Diseases & Malnutrition.',
      type: 'textbook',
      note: 'Anoreksiya/bulimiya kardiyak (QTc, bradikardi, küçük LV) ve GİS (alkaloz, gastroparezi) etkileri, hipoalbüminemi farmakokinetiği ve B₁₂–N₂O yasağı.',
    },
  ],
};
