import { ComorbidityDefinition } from '../../types/comorbidities';

export const hellpSyndrome: ComorbidityDefinition = {
  id: 'hellp-syndrome',
  name: 'HELLP Sendromu — Hemoliz · Yüksek Karaciğer Enzimleri · Düşük Trombosit (ORPHA:244242 · SOAP Plt < 70 Bin Nöraksiyel Sınırı · İKK / Zor Hava Yolu · MgSO₄–NMB & Karaciğer Rüptürü)',
  englishName: 'HELLP Syndrome — Hemolysis, Elevated Liver Enzymes & Low Platelets (ORPHA:244242)',
  shortCode: 'HELLP Sendromu',
  category: 'ozel_populasyon',
  categoryName: 'Özel Popülasyon & Sendromlar',
  secondaryCategories: ['hematolojik_onkolojik', 'hepatobilier_gis'],
  isOrphan: true,
  orphaCode: 'ORPHA:244242',
  aliases: [
    'HELLP',
    'HELLP Syndrome',
    'HELLP Sendromu',
    'Ağır Preeklampsi',
    'Preeklampsi',
    'Eklampsi',
    'Mississippi Sınıf 1',
    'Subkapsüler Karaciğer Hematomu',
    'Karaciğer Rüptürü',
    'Magnezyum Sülfat',
    'Gebelik TMA',
    'ORPHA:244242',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:244242) · Kesin Tedavi: ACİL DOĞUM! · SOAP 2021 Nöraksiyel Eşiği: Stabil Plt ≥ 70 bin (< 70 bin / Hızlı Düşüş → GA!)',
      tone: 'rose',
    },
    {
      label: 'Genel Anestezide 2 Ölümcül Kriz: Ödemli Obstetrik ZOR HAVA YOLU (6,0–6,5 mm Tüp + VL!) & Laringoskopide İKK (SKB ≥ 160 ✕!)',
      tone: 'amber',
    },
    {
      label: 'MgSO₄ 3’lü Tuzağı: Non-Depolarizan NMB’yi Şiddetle Uzatır (TOF + Sugammadeks!) · Uterus Atonisi (Ergometrin ✕!) · Oligüride Toksisite (IV Ca²⁺)!',
      tone: 'indigo',
    },
    {
      label: 'Subkapsüler Karaciğer Rüptürü (%50+ Mortalite — Fundal Bası ✕!) · Postpartum 24–48 sa Kötüleşme · 72 sa Düzelmezse TTP / aHÜS!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'SOAP 2021 Thrombocytopenia Consensus · ACOG Preeclampsia/HELLP · ESAIC / OAA Obstetric Guidelines · Orphanet (ORPHA:244242)',
  summary:
    'Ağır preeklampsi spektrumunun en ölümcül formu olan HELLP sendromu (ORPHA:244242 — mikroanjiyopatik hemoliz, yükselen AST/ALT ve trombositopeni); maternal intrakraniyal kanama (İKK), subkapsüler karaciğer rüptürü, DIC, plasenta dekolmanı, akciğer ödemi ve ABH ile yüksek maternal-fetal mortalite taşır. Kesin tedavi acil doğum olup obstetrik anestezi yönetimi; güncel trombosit sayısı ve düşüş hızına göre (SOAP 2021: stabil Plt ≥ 70 bin) nöraksiyel vs genel anestezi seçimine, ödemli zor hava yolu ve laringoskopi hipertansiyonunun (İKK!) bastırılmasına, MgSO₄–NMB/uterotonik etkileşimlerine ve postpartum ilk 48–72 saat yakın HDU/YBÜ izlemine dayanır.',
  redFlagBanner: {
    title: 'HELLP Sendromunda (ORPHA:244242) 5 Kritik Obstetrik Anestezi Kuralı',
    message:
      '1) Nöraksiyel Blok vs Genel Anestezi Kararı (SOAP 2021 — Yalnız Sayıya Değil, Düşüş Hızına Bak!): HELLP’te trombositler saatler içinde dramatik düşebilir — mutlaka son 2–6 saat içindeki güncel tam kan + PT/aPTT/fibrinojeni gör! Stabil Plt ≥ 70.000/µL (hızlı düşüş yok, koagülopati/DIC yok!) → nöraksiyel blok güvenle düşünülebilir; Plt < 70.000/µL (özellikle < 50.000 / Mississippi Sınıf 1, hızlı düşüş trendi veya uzamış PT/aPTT / fibrinojen < 2,0 g/L!) → GENEL ANESTEZİ! (Epidural kateter varsa çekmeden önce de Plt ≥ 70 bin + normal koagülasyon doğrulanmalıdır!) 2) Genel Anestezide 2 Başlıca Ölüm Nedeni: Ödemli Obstetrik Zor Hava Yolu & Laringoskopide İKK (SKB ≥ 160 mmHg!): Preeklamptik/HELLP’li gebede faringolaringeal ödem hızla ilerler ve mukoza çok kırılgandır → video laringoskop (VL) + daha küçük ETT (6,0–6,5 mm) + zor hava yolu arabası hazır! Laringoskopi sırasındaki ani hipertansif fırlama maternal İKK’nın bir numaralı nedenidir → indüksiyonda mutlaka Remifentanil (1–2 µg/kg bolus — yenidoğan ekibine bildir!), IV Labetalol, Esmolol veya Nikardipin ile SKB < 140–150 / DKB < 90–100 mmHg tut! 3) Magnezyum Sülfat (MgSO₄) 3’lü Ameliyathane Tuzağı (NMB · Uterotonik · Toksisite!): (a) MgSO₄ tüm non-depolarizan NMB’leri (Roküronyum!) dramatik potansiyalize eder → düşük doz Roküronyum + kantitatif TOF + Sugammadeks! (Süksinilkolin RSI’da standart dozda güvenlidir, fasikülasyon azalabilir!), (b) MgSO₄ uterus tonusunu gevşetir → Oksitosin / Karbetosin / Misoprostol hazırla, ancak ERGOMETRİN / METİLERGONOVİN hipertansif kriz ve İKK yaptığından KESİN ✕!, (c) Oligüri/ABH varsa Mg hızla birikerek refleks kaybı → solunum arresti → kardiyak arrest yapar (antidot: 1 g IV KALSİYUM GLUKONAT!). 4) Subkapsüler Karaciğer Hematomu / Rüptürü (%50+ Mortalite!) & Akciğer Ödemi (Sıvı Kısıtlaması!): Sağ üst kadran/epigastrik veya sağ omuz ağrısı olan hastada sert batın muayenesi, eksternal fundal bası ve kusma/ıkınmadan kaçın — ani şok + hemoperitoneum gelişirse acil MTP + cerrahi tamponad/hepatik arter embolizasyonu! Kapiller kaçış ve düşük onkotik basınç nedeniyle aşırı kristaloid yüklemesi (≤ 80 mL/sa bazal!) hızla AKCİĞER ÖDEMİ yapar! 5) Postpartum İlk 24–48 sa “Önce Kötüleşir, Sonra Düzelir” Kuralı & Gebelik TMA Ayrımı (TTP / aHÜS / AFLP!): HELLP vakalarının %30’u doğumdan SONRA ortaya çıkar ve trombositler sıklıkla postpartum 24–48. saatte en dip noktayı görür → en az 48 saat HDU/YBÜ izlemi ve MgSO₄ (doğumdan sonra 24 sa!) şarttır! Doğumdan 48–72 saat sonra trombosit/LDH/kreatinin hâlâ düzelmiyor veya kötüleşiyorsa HELLP değil, acil POSTPARTUM aHÜS veya TTP (ya da hipoglisemi/koagülopatili AFLP!) düşün!',
  },
  cockpitHighlights: [
    {
      label: 'Nöraksiyel Eşiği (SOAP)',
      value: 'Stabil Plt ≥ 70 bin · Trend!',
      detail: 'Son 2–6 sa Plt + fibrinojen bak! < 70 bin, hızlı düşüş veya DIC → GENEL ANESTEZİ! Sezaryen için Plt < 50 binde trombosit!',
      tone: 'rose',
    },
    {
      label: 'Hava Yolu & İKK Önleme',
      value: '6,0–6,5 ETT + VL · SKB < 150',
      detail: 'Ödemli/kanamalı obstetrik hava yolu! Laringoskopi SKB pikini Remifentanil / Labetalol / Nikardipin ile mutlak bastır!',
      tone: 'amber',
    },
    {
      label: 'MgSO₄ 3’lü Tuzağı',
      value: 'NMB ↑↑ · Ergometrin ✕ · Ca²⁺',
      detail: 'Roküronyum etkisi katlanır (TOF + Sugammadeks!) · Atonide Ergometrin KESİN ✕ · Oligüride Mg toksisitesi → IV Kalsiyum!',
      tone: 'indigo',
    },
    {
      label: 'Karaciğer & Postpartum TMA',
      value: 'Rüptür · Sıvı ≤ 80 · 72 sa TMA',
      detail: 'Fundal bası ✕ (karaciğer rüptürü!) · Akciğer ödemine karşı kısıtlı sıvı · 48–72 sa düzelmezse aHÜS / TTP / AFLP!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Tennessee Tanı Kriterleri & Mississippi Şiddet Sınıflaması: HELLP = (1) Hemoliz (periferik yaymada şistosit, LDH ≥ 600 IU/L, indirekt bilirubin ≥ 1,2 mg/dL veya düşük haptoglobin), (2) Yüksek karaciğer enzimleri (AST veya ALT ≥ 2× normal / ≥ 70 IU/L), (3) Düşük trombosit (< 100.000/µL). Mississippi sınıflaması: Sınıf 1 (Plt ≤ 50.000 — en yüksek İKK, DIC ve karaciğer rüptürü riski!), Sınıf 2 (Plt 50–100.000), Sınıf 3 (Plt 100–150.000). Önemli tuzak: Vakaların %15–20’sinde klasik hipertansiyon veya proteinüri BAŞLANGIÇTA YOKTUR!',
    'Endotelyal Disfonksiyon, Kapiller Kaçış & Akciğer Ödemi: Anormal plasentasyon kaynaklı anti-anjiyojenik faktörler (sFlt-1, endoglin) yaygın sistemik vazospazm, intravasküler volüm daralması, karaciğer sinüzoidlerinde fibrin birikimi (periportal nekroz → kapsül gerilmesi → subkapsüler hematom/rüptür!) ve pulmoner kapiller geçirgenlik artışı yapar — gereksiz kristaloid yüklemesi hızla akut akciğer ödemine yol açar.',
    'Obstetrik Koagülopati & Gebelik TMA Ayırıcı Tanısı: HELLP hastalarının %15–20’sinde plasenta dekolmanı veya karaciğer yetmezliğiyle DIC gelişir (fibrinojen < 2,0 g/L — unutma gebelikte normal fibrinojen 4–6 g/L’dir!). Gebelikte akut yağlı karaciğer (AFLP) belirgin hipoglisemi, derin PT/INR uzaması ve düşük fibrinojenle; TTP ADAMTS13 < %10 ve ağır nörolojiyle; Postpartum aHÜS ise doğum sonrası 48–72 saatte düzelmeyen ağır oligürik ABH ile ayrılır!',
    'Magnezyum Sülfat (MgSO₄) Nöromusküler & Vasküler Farmakolojisi: Eklampsi profilaksisinde (4–6 g IV yükleme → 1–2 g/sa) Mg²⁺ presinaptik asetilkolin salımını azaltıp postsinaptik duyarlılığı düşürür → non-depolarizan kas gevşeticilerin (Roküronyum, Veküronyum, Atraküryum) etki süresini 2–3 kat uzatır, uterus düz kasını gevşetir (atoni!) ve böbrekten atıldığı için oligüride hızla toksik düzeye (> 5–7 mEq/L) ulaşır.',
  ],
  severityClassification: {
    title: 'HELLP Şiddeti (Mississippi Sınıfı / Koagülasyon) ve Obstetrik Anestezi Seçim Matrisi',
    rows: [
      {
        stage: 'Mississippi Sınıf 3 / Stabil Orta HELLP (Plt 70–150 bin · Son 6 sa Stabil · Normal PT/aPTT & Fibrinojen > 3 g/L)',
        criteria:
          'Aktif kanama/DIC yok, hızlı trombosit düşüşü yok, hipertansiyon kontrol altında.',
        anestheticImplication:
          'NÖRAKSİYEL BLOK (Spinal / KSE) TERCİH EDİLEBİLİR (SOAP 2021 — hava yolu ve İKK riskini önler)! Kateter çekmeden önce Plt ≥ 70 bin doğrula!',
      },
      {
        stage: 'Mississippi Sınıf 2 (Plt 50–70 bin) veya Hızlı Düşen Trombosit Trendi',
        criteria:
          'Trombosit son 4–6 saatte belirgin düşüyor veya sınırda (50–70 bin), koagülasyon normal.',
        anestheticImplication:
          'Çoğu vakada GENEL ANESTEZİ (VL + 6,0–6,5 ETT + Remifentanil/Labetalol)! Çok yüksek zor hava yolu riski varsa deneyimli obstetrik anesteziyle tek-doz ince spinal bireysel!',
      },
      {
        stage: 'Mississippi Sınıf 1 (Plt ≤ 50.000/µL) veya Eşlik Eden DIC (Fibrinojen < 2,0 g/L) / Plasenta Dekolmanı',
        criteria:
          'En yüksek İKK, kanama ve karaciğer rüptürü grubu; nöraksiyel blok kesin kontrendike.',
        anestheticImplication:
          'GENEL ANESTEZİ ZORUNLU! Sezaryen insizyonu öncesi Plt ≥ 50 bin hedefiyle TROMBOSİT + Fibrinojen (≥ 2,0 g/L) + TXA + İnvaziv Arter Hattı + MTP Hazır!',
      },
      {
        stage: 'Katastrofik HELLP (Subkapsüler Karaciğer Rüptürü · Eklampsi Statusu · Akut Akciğer Ödemi / İKK)',
        criteria:
          'Ani şok + sağ üst kadran/omuz ağrısı + fetal bradikardi veya dirençli nöbet/koma.',
        anestheticImplication:
          'ACİL GENEL ANESTEZİ + MTP + GENEL CERRAHİ / GİRİŞİMSEL RADYOLOJİ! Karaciğer tamponadı/embolizasyon + YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'SOAP 2021 Trombosit Eşiğini (≥ 70 bin + Stabil Trend + Normal Koagülasyon) Koru; Sezaryende Plt < 50 Binde Trombosit Ver',
      content:
        'HELLP’te 12 saat önceki normal trombosit değerine asla güvenme — son 2–6 saatlik taze CBC + PT/aPTT/fibrinojen gör! Stabil Plt ≥ 70.000/µL ve normal koagülasyonda nöraksiyel blok (spinal/KSE) ödemli hava yolunu ve laringoskopi İKK’sını bypass ettiği için avantajlıdır; Plt < 70 bin, hızlı düşüş veya DIC’te genel anesteziye geç ve sezaryen insizyonu öncesi Plt < 50.000/µL ise trombosit transfüze et (vajinal doğumda eşik < 20–30 bin)!',
    },
    {
      number: 2,
      title: 'Genel Anestezide Ödemli Obstetrik Zor Hava Yolunu Hazırla ve Laringoskopi SKB Pikini Mutlak Bastır (İKK #1 Ölüm Nedeni!)',
      content:
        'Preeklamptik/HELLP’li gebede laringeal ödem ve mukoza kırılganlığı nedeniyle video laringoskop, 6,0–6,5 mm tüpler ve 2. nesil SGA masada hazır tutulur (kör nazal girişim ✕!). Entübasyon öncesi SKB ≥ 160 / DKB ≥ 110 mmHg mutlaka IV Labetalol, Nikardipin veya Hidralazinle < 140–150/90–100 bandına indirilir ve laringoskopi yanıtı Remifentanil (1–2 µg/kg — neonatolojiye haber ver!) veya Esmolol ile söndürülür!',
    },
    {
      number: 3,
      title: 'Magnezyum Sülfatın NMB Uzamasını, Uterus Atonisini (Ergometrin ✕!) ve Oligürik Toksisitesini Yönet',
      content:
        'MgSO₄ infüzyonu cerrahi boyunca sürdürülür (eklampsi koruması!). Non-depolarizan NMB (Roküronyum) dozu yarıya yakın azaltılıp kantitatif TOF ve Sugammadeks ile yönetilir. Uterus atonisinde Oksitosin/Karbetosin/Misoprostol + TXA kullanılır; ERGOMETRİN / METİLERGONOVİN (ve hipertansiyonda Karboprost dikkat!) ağır vazospazm ve İKK yaptığından KESİN ✕! Oligüride (< 30 mL/sa) derin tendon refleksi/Mg düzeyi izlenir ve toksisitede 1 g IV Kalsiyum Glukonat verilir!',
    },
    {
      number: 4,
      title: 'Sıvıyı Kısıtla (Akciğer Ödemi ✕), Karaciğer Rüptürüne Karşı Fundal Basıdan Kaçın ve 48–72 sa Düzelmeyen Vakada aHÜS / TTP Ara',
      content:
        'Toplam idame sıvısı ~80 mL/sa düzeyinde kısıtlı tutulur (kanama yoksa gereksiz kristaloid yükleme!). Sağ üst kadran/omuz ağrısı olan hastada sert palpasyon ve eksternal fundal bası subkapsüler karaciğer hematomunu rüptüre edebilir! Postpartum ilk 48 saat HDU/YBÜ’de yakın izle; 48–72 saat sonra trombosit/LDH/kreatinin düzelmiyorsa vakit kaybetmeden aHÜS, TTP (ADAMTS13!) ve AFLP araştır!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Maternal Kan Basıncı (İKK vs Uteroplasental Perfüzyon)',
      direction: 'stable',
      target: 'Hedef SKB 130–150 / DKB 80–100 mmHg · ASLA SKB ≥ 160 / DKB ≥ 110 (İKK!) · Ani < 110 ✕ (Fetal İskemi!)',
      rationale:
        'SKB ≥ 160 mmHg maternal intrakraniyal kanamayı tetikler; ani aşırı düşüş ise vazospastik uteroplasental yatakta fetal bradikardi yapar.',
    },
    {
      parameter: 'Hemostaz Eşikleri (Obstetrik Fibrinojen ≥ 2,0 g/L!)',
      direction: 'stable',
      target: 'Nöraksiyel ≥ 70 bin (Stabil) · Sezaryen ≥ 50 bin · Obstetrik Fibrinojen ≥ 2,0 g/L (ROTEM FIBTEM A5 ≥ 12!)',
      rationale:
        'Gebelikte normal fibrinojen 4–6 g/L’dir; < 2,0 g/L postpartum masif hemoraji ve DIC’in en erken ve en güçlü habercisidir!',
    },
    {
      parameter: 'Sıvı Dengesi, MgSO₄ & Böbrek',
      direction: 'stable',
      target: 'Bazal Sıvı ≤ 80 mL/sa (Akciğer Ödemi ✕!) · Diürez ≥ 30 mL/sa · Terapötik Mg²⁺ 4–7 mEq/L (TOF İzle!)',
      rationale:
        'Kapiller kaçış akciğer ödemini kolaylaştırır; oligüri Mg²⁺ birikimine bağlı solunum/kardiyak arrest riskini katlar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Ergometrin / Metilergonovin (Uterotonik) & NSAİİ’ler (İbuprofen · Ketorolak · Diklofenak)',
        detail:
          'Ergometrin şiddetli sistemik/serebral vazokonstriksiyonla ani hipertansif kriz, eklampsi ve fatal İKK yapar; NSAİİ’ler trombositopenik kanamayı, hipertansiyonu ve HELLP ABH’sini ağırlaştırır.',
        alternative: 'Uterotonikte yavaş Oksitosin/Karbetosin + Misoprostol + 1 g IV TXA; analjezide Parasetamol + opioidler (+ uygunsa TAP/QLB bloğu!).',
      },
      {
        agent: 'Plt < 70 Bin / Hızlı Düşüş / DIC’te Nöraksiyel Blok · Kör Nazal Entübasyon · Eksternal Sert Fundal Bası',
        detail:
          'Spinal epidural hematom, durmayan ödemli nazal kanama ve subkapsüler karaciğer hematomunun katastrofik rüptürüne yol açar.',
        alternative: 'Genel anestezi (VL + 6,0–6,5 mm ETT), nazik cerrahi yaklaşım ve pre-op USG/BT ile sağ üst kadran ağrısının değerlendirilmesi.',
      },
      {
        agent: 'Aşırı Kristaloid Yüklemesi (> 80 mL/sa Bazal) & Standart Yüksek Doz Non-Depolarizan NMB (MgSO₄ Altında!)',
        detail:
          'Düşük onkotik basınç + endotel hasarı hızlı akciğer ödemi yapar; MgSO₄ altında normal doz Roküronyum/Veküronyum saatlerce süren paralizi oluşturur.',
        alternative: 'Kısıtlı dengeli sıvı (yalnız kanama varsa replasman/MTP!), düşük doz Roküronyum + TOF + Sugammadeks.',
      },
    ],
    caution: [
      {
        agent: 'İndüksiyonda Remifentanil (Yenidoğan Solunum Depresyonu) & Yüksek Doz Parasetamol (Karaciğer Nekrozu!)',
        detail:
          'Remifentanil maternal İKK’yı önlemede mükemmeldir ancak plasentayı geçip yenidoğanda kısa süreli apne yapabilir; ağır AST/ALT yüksekliğinde (> 5–10×) Parasetamol dozu karaciğer rezervine göre sınırlandırılmalıdır.',
        alternative: 'Remifentanil kullanılacağını doğum öncesi neonatoloji ekibine mutlaka bildir (balon-maske hazır!); ağır hepatik tutulumda Parasetamol dozunu azalt veya kes.',
      },
      {
        agent: 'Sezaryen Sonrası Düşük Doz Aspirin / LMWH Zamanlaması',
        detail:
          'HELLP’te trombositler doğumdan sonraki ilk 24–48 saatte daha da düşebilir — erken kontrolsüz antikoagülasyon yara/karaciğer hematomunu büyütebilir.',
        alternative: 'İlk 24–48 sa mekanik IPC kullan; trombositler yükselme trendine girip > 50–70 bin olduğunda ve kanama dışlandığında LMWH başlat!',
      },
    ],
    preferred: [
      {
        agent: 'Stabil Plt ≥ 70 Binde Spinal / KSE · < 70 Binde RSI Genel Anestezi (Propofol + Remifentanil + Süksinilkolin / Düşük Doz Roküronyum + Sugammadeks)',
        detail:
          'Trombosit eşiğine göre hem spinal hematomu hem de maternal İKK / obstetrik zor hava yolu mortalitesini en aza indirir.',
      },
      {
        agent: 'IV Nikardipin / Labetalol / Esmolol + Sürekli MgSO₄ (Antidot IV Kalsiyum Hazır!) + Oksitosin + 1 g IV TXA',
        detail:
          'Kan basıncını, eklampsi nöbetlerini ve postpartum hemorajiyi güvenli biçimde kontrol eder.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Magnezyum Sülfat (MgSO₄ — 4–6 g IV Yükleme → 1–2 g/sa İnfüzyon)',
        action: 'continue',
        actionLabel: 'Sezaryen / Doğum Boyunca ve Postpartum 24 Saat KESİNTİSİZ Sürdür (Oligüride Doz Azalt + Refleks/Mg²⁺ İzle!)',
        timing: 'Ameliyathanede pompayı asla kapatma; NMB dozunu azalt ve IV Kalsiyum Glukonat’ı masada hazır tut',
        rationale:
          'MgSO₄ eklampsi nöbetlerini ve maternal mortaliteyi yarıdan fazla azaltan kanıta dayalı tek 1. basamak ajandır.',
      },
      {
        drugClass: 'Antihipertansifler (Labetalol · Nifedipin · Metildopa · IV Nikardipin) & Fetal Akciğer Matürasyon Steroidleri (Betametazon / Deksametazon)',
        action: 'continue',
        actionLabel: 'Antihipertansifleri Sürdür (SKB < 150) · Deksametazonun HELLP Trombositine Etkisinin Sınırlı Olduğunu Bil',
        timing: 'Maternal stabilizasyonu ve doğum kararını steroid için gereksiz geciktirme',
        rationale:
          'HELLP’in tek küratif tedavisi plasentanın çıkarılmasıdır (acil doğum).',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Tanı Almış HELLP Sendromu (≥ 34 Hafta veya Herhangi Bir Gebelik Haftasında Maternal/Fetal İnstabilite, Sınıf 1, DIC, Karaciğer Hematomu, Dekolman)',
      decision: 'proceed',
      decisionLabel: 'ACİL DOĞUM (Erteleme ✕!) — Önce 15–30 dk Kısa Maternal Stabilizasyon (TA < 160 · MgSO₄ · Kan/Trombosit Hazırlığı!)',
      detail:
        'HELLP’te gebeliğin uzatılması maternal ölümü (İKK, karaciğer rüptürü, DIC) artırır — kan basıncı, MgSO₄ ve kan ürünleri hızla hazırlanıp acil doğum yapılır!',
    },
    {
      condition: 'Aktif Kontrolsüz Hipertansif Kriz (SKB > 180–200) veya Düzeltilmemiş Ağır Koagülopati (Fibrinojen < 1,5 / Plt < 30–50 Bin) ile Elektif / Non-Acil Girişim',
      decision: 'defer',
      decisionLabel: 'Obstetrik Dışı Elektif İşlemleri Ertele · Doğum Öncesi Acil TA Kontrolü + Trombosit / Fibrinojen Replasmanı Başlat',
      detail:
        'İndüksiyon öncesi birkaç dakikalık IV antihipertansif ve kan ürünü yüklemesi maternal İKK ve eksangünasyonu önler.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Sağ üst kadran/epigastrik veya sağ omuz ağrısı (karaciğer kapsül gerilmesi/hematom!), şiddetli baş ağrısı/görme bozukluğu/klonus (eklampsi/İKK!), dispne/raller (akciğer ödemi!), vajinal kanama/uterin hassasiyet (dekolman!), son 2–6 saatlik trombosit trendi, MgSO₄ infüzyon hızı, derin tendon refleksleri ve ödemli obstetrik hava yolu muayenesi değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Son 2–6 saatlik tam kan + trombosit (düşüş hızı!), periferik yayma (şistosit), LDH, haptoglobin, AST/ALT, bilirubin, PT/aPTT, FİBRİNOJEN (gebelikte < 2,0 g/L = DIC alarmı!), kreatinin/eGFR, K⁺, serum Mg²⁺ (oligüri varsa!), glukoz (AFLP hipoglisemisi dışlaması!), kan grubu + cross-match (ES + Trombosit + Fibrinojen/Kriyopresipitat rezervasyonu!) ve sağ üst kadran ağrısında yatak başı karaciğer USG.',
      ],
      optimizationAndConsults: [
        'Obstetri + Anestezi + Neonatoloji + Hematoloji/YBÜ eş zamanlı alarm: SKB < 150 mmHg hedefiyle IV Labetalol/Nikardipin, MgSO₄ infüzyonu, iki geniş IV damar yolu ve (Plt < 50 bin veya fibrinojen < 2,0 g/L ise) insizyon öncesi trombosit/fibrinojen hazırlığı tamamlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'SOAP 2021 Temelli Seçim: Stabil Plt ≥ 70.000/µL + normal koagülasyon + hızlı düşüş yoksa Spinal/KSE (maternal hava yolu ve İKK riskini önler!). Plt < 70.000/µL, hızlı düşüş, DIC, eklampsi veya karaciğer rüptürü şüphesinde RSI Genel Anestezi!',
      ],
      monitoringAndAccess: [
        '2 Geniş Periferik IV (16–18G), Şiddetli HT / Sınıf 1 / DIC / Akciğer Ödeminde İnvaziv Arteriyel Hat (anlık SKB kontrolü ve seri Hb/fibrinojen/AKG!), 5-Derivasyon EKG, Foley İdrar Sondası (saatlik diürez ≥ 30 mL/sa — Mg toksisitesi!), Kantitatif TOF (MgSO₄!) ve ROTEM/TEG.',
      ],
      airwayManagement: [
        'Ödemli Obstetrik Zor Hava Yolu Protokolü: Rampa pozisyonu, tam preoksijenasyon, 1. denemede Video Laringoskop + 6,0–6,5 mm tüp (kırılgan ödemli mukoza → kör nazal & tekrarlayan travmatik laringoskopi ✕!) + 2. nesil SGA ve CICO seti masada hazır!',
      ],
      inductionAndMaintenance: [
        'İKK Önleyici RSI (Remifentanil 1–2 µg/kg + Propofol + Süksinilkolin veya Roküronyum) + Sol Uterin Tilt: Laringoskopi SKB pikini mutlak bastır; neonatoloji ekibini Remifentanil konusunda uyar! MgSO₄’ı sürdür, bebek doğduktan sonra yavaş Oksitosin/Karbetosin + 1 g IV TXA ver (Ergometrin KESİN ✕!), yüksek volatil konsantrasyonundan (uterus atonisi!) kaçın.',
      ],
      ventilationFluidPosition: [
        'Kısıtlı Dengeli Sıvı (Bazal ≤ 80 mL/sa — Akciğer Ödemi ✕!) · Normotermi · Sert Fundal Bası Yasağı: Cerrahi ekibe subkapsüler karaciğer hematomu riski nedeniyle üst batın ekartasyonu ve fundal basıda nazik olunması hatırlatılır.',
      ],
      emergenceAndExtubation: [
        'Ödem Kontrolü (Kaçak Testi!), Tam TOF ≥ 0,9 & Hipertansiyonsuz Ekstübasyon: Ağır faringolaringeal ödem, pulmoner ödem, eklampsi veya masif kanamada hasta entübe olarak YBÜ’ye devredilir; ekstübe edilecekse tansiyon piki ve rezidüel MgSO₄–NMB blokajı mutlaka dışlanır!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Zorunlu 48–72 Saat HDU / YBÜ İzlemi: HELLP doğum sonrası ilk 24–48 saatte laboratuvar olarak önce kötüleşir! 6 saatte bir tam kan/trombosit, AST/ALT, LDH, kreatinin, fibrinojen, saatlik idrar çıkışı, derin tendon refleksleri ve kan basıncı izlenir; MgSO₄ doğumdan sonra en az 24 saat sürdürülür!',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz Multimodal Analjezi: IV PCA opioidler (Fentanil/Hidromorfon), uygun karaciğer enzim düzeyinde dikkatli Parasetamol ve koagülasyon/trombosit uygunsa US-rehberli TAP bloğu kullanılır; NSAİİ’ler kesinlikle yasaktır!',
      ],
      delayedComplicationsAndResumeMeds: [
        '48–72 Saat Kırmızı Çizgisi (Postpartum aHÜS / TTP / AFLP!) & Gecikmiş LMWH: Doğumdan 48–72 saat sonra trombosit ve LDH yükselmeye/düzelmeye başlamıyorsa veya böbrek yetmezliği derinleşiyorsa hemen ADAMTS13 örneği + hematoloji/nefroloji konsültasyonuyla Postpartum aHÜS (Ekulizumab!) veya TTP (TPE!) araştır! Trombosit > 50–70 bin yükseliş trendine girince LMWH başlat.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hellp-anesthesia-pearls',
      title: 'HELLP Anestezisinde 4 Kritik Doğumhane & Ameliyathane İncisi',
      badge: 'SOAP 2021 · ORPHA:244242 · Obstetrik',
      tone: 'indigo',
      items: [
        '1. “Sabah Trombosit 98.000’di, Şimdi Epidural Takalım” = GECE YARISI EPİDURAL HEMATOM TUZAĞI: HELLP’te trombosit sayısı 6 saat içinde 98.000’den 38.000’e çakılabilir! SOAP 2021 gereği hem nöraksiyel girişim hem de epidural kateter çekimi öncesinde son 2–6 saatlik güncel trombosit + fibrinojen görülmeden işlem yapılmaz!',
        '2. “Tansiyonu Normal, İdrarda Protein Yok — HELLP Olamaz” Yanılgısı: HELLP hastalarının %15–20’sinde klasik preeklampsi hipertansiyonu veya proteinürisi başlangıçta YOKTUR — 3. trimesterde sağ üst kadran ağrısı ve bulantıyla gelen her gebede “gastrit/reflü” demeden önce mutlaka tam kan + AST/ALT + LDH bak!',
        '3. Gebelikte Fibrinojen 1,8 g/L = “Normal Sınırda” Değil, AĞIR OBSTETRİK DIC!: Term gebede fizyolojik fibrinojen 4,0–6,0 g/L’dir — fibrinojen < 2,0 g/L düştüğünde postpartum masif hemoraji olasılığı %100’e yaklaşır; hemen 2–4 g Fibrinojen Konsantresi (veya Kriyopresipitat) + 1 g IV TXA ver!',
        '4. Uterus Atonisinde “Ergometrin Çekelim” Refleksini Durdur: MgSO₄ alan HELLP hastasında uterus gevşektir ve kanar — refleksle yapılan 0,2 mg IM/IV Metilergonovin (Ergometrin) dakikalar içinde SKB’yi 240 mmHg’ye fırlatıp hastayı masada intrakraniyal kanamayla kaybetmeye yol açar! Yalnız Oksitosin / Karbetosin / Misoprostol + TXA!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'HELLP’te Subkapsüler Karaciğer Rüptürü · Eklampsi / İKK · MgSO₄ Arresti veya Obstetrik Zor Hava Yolu Krizi',
    subtitle: 'Karaciğer Rüptüründe ACİL MTP + Cerrahi Tamponad · İKK/HT’de Nikardipin/Labetalol · Mg Toksisitesinde 1 g IV Kalsiyum Glukonat!',
    triggers: [
      'Sağ üst kadran/omuz ağrısı ardından ani derin hemorajik şok ve fetal bradikardi (subkapsüler karaciğer rüptürü!)',
      'Eklampsi nöbeti/İKK (SKB ≥ 160–200), oligürik MgSO₄ toksisitesi (apne/arrest), masif postpartum hemoraji/DIC veya ödemli obstetrik CICO',
    ],
    recognition: [
      'KARACİĞER RÜPTÜRÜ / DIC: Ani şiddetli karın/omuz ağrısı, hızla şişen karın, derin hipotansiyon, düşen Hb, fibrinojen < 2,0 g/L ve fetal distres.',
      'EKLAMPSİ / Mg TOKSİSİTESİ / HAVA YOLU: Tonik-klonik nöbet, fokal defisit/anizokori (İKK!), refleks kaybı + bradipne + geniş QRS (Mg²⁺ > 8–10 mEq/L!) veya 6,0 mm tüple bile zor entübasyon.',
    ],
    immediateSteps: [
      '1. SUBKAPSÜLER KARACİĞER RÜPTÜRÜ / MASİF HEMORAJİDE: Derhal MTP başlat (1:1:1 ES:TDP:Trombosit + 2–4 g Fibrinojen Konsantresi [hedef ≥ 2,0 g/L!] + 1 g IV TXA + iCa²⁺ ≥ 1,10!), genel cerrahi/hepatobilier ekibi ve girişimsel radyolojiyi (hepatik arter embolizasyonu!) çağır; acil laparotomide perihepatik tamponad (packing) + doğum sağla!',
      '2. EKLAMPSİ NÖBETİ & MALİGN HT / İKK’DA: Sol yan pozisyon + %100 O₂ + hava yolu koruması; MgSO₄ almıyorsa 4–6 g IV (15–20 dk), alıyorsa ek 2 g IV MgSO₄ bolusu (dirençliyse IV Midazolam/Propofol + entübasyon!); SKB ≥ 160 mmHg için derhal IV Labetalol (20→40→80 mg) veya IV Nikardipin (5–15 mg/sa) ile < 140–150 mmHg hedefle!',
      '3. MgSO₄ TOKSİSİTESİ / SOLUNUM-KARDİYAK ARRESTİNDE: MgSO₄ pompasını derhal durdur, %100 O₂ / ventilasyon sağla ve hemen 1 g (%10, 10 mL) IV KALSİYUM GLUKONAT (3 dk’da yavaş; arrestte Kalsiyum Klorür!) enjekte et!',
      '4. ÖDEMLİ OBSTETRİK ZOR HAVA YOLUNDA: Tekrarlı travmatik denemeleri bırak — 2. nesil SGA (ProSeal/i-gel) ile oksijenasyonu kurtar, deneyimli VL/FOB ile 6,0 mm tüp yerleştir veya OAA/DAS obstetrik CICO algoritmasını uygula!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon & Obstetrik Hemoraji Protokolünü Aç',
  },
  quickChecklist: [
    'Son 2–6 saatlik güncel trombosit (+ düşüş trendi!), PT/aPTT, fibrinojen (≥ 2,0 g/L!), AST/ALT, LDH, kreatinin ve glukoz (AFLP!) kontrol edildi',
    'SOAP 2021 kararı verildi: Stabil Plt ≥ 70 bin → Spinal/KSE; < 70 bin / hızlı düşüş / DIC → Genel Anestezi (Plt < 50 binde sezaryen öncesi trombosit!)',
    'Ödemli obstetrik hava yolu (VL + 6,0–6,5 mm ETT + 2. nesil SGA) ve laringoskopi İKK koruması (Remifentanil / Labetalol / Nikardipin — SKB < 150!) hazırlandı',
    'MgSO₄ kesintisiz sürdürüldü, düşük doz Roküronyum + TOF + Sugammadeks planlandı, IV Kalsiyum Glukonat hazırlandı ve Ergometrin / NSAİİ KESİN yasaklandı',
    'Bazal sıvı ≤ 80 mL/sa kısıtlandı, sert fundal bası dışlandı ve 48–72 sa HDU/YBÜ (+ düzelmezse aHÜS/TTP taraması!) planlandı',
  ],
  contextualLinks: [
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Karaciğer Rüptürü · Obstetrik DIC & Fibrinojen ≥ 2,0 g/L)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Zor Hava Yolu / CICO Acil Protokolü (Ödemli Preeklamptik Obstetrik Hava Yolu Yönetimi)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil',
    },
    {
      label: 'Trombotik Trombositopenik Purpura — TTP (Gebelik TMA Ayrımı · Doğum Sonrası 48–72 sa Düzelmeme)',
      href: '#arac=comorbidities&sub=thrombotic-thrombocytopenic-purpura',
      badge: 'Hematoloji',
    },
    {
      label: 'Hemolitik Üremik Sendrom — aHÜS (Postpartum aHÜS vs HELLP · Ekulizumab Kararı)',
      href: '#arac=comorbidities&sub=hemolytic-uremic-syndrome',
      badge: 'Hematoloji',
    },
    {
      label: 'Akut Karaciğer Yetmezliği — ALF (Gebelikte Akut Yağlı Karaciğer [AFLP] & Karaciğer Rüptürü Ayrımı)',
      href: '#arac=comorbidities&sub=acute-liver-failure',
      badge: 'Hepatobilier',
    },
    {
      label: 'Peripartum Kardiyomiyopati — PPCM (Ağır Preeklampsi / HELLP İlişkili Akciğer Ödemi Ayrımı)',
      href: '#arac=comorbidities&sub=peripartum-cardiomyopathy',
      badge: 'Obstetrik/KVS',
    },
    {
      label: 'Hipermagnezemi (Oligürik HELLP’te MgSO₄ Toksisitesi · NMB Uzaması & IV Kalsiyum Antidotu)',
      href: '#arac=comorbidities&sub=hypermagnesemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Akciğer Ödemi (Kapiller Kaçış · Düşük Onkotik Basınç & Kısıtlı Sıvı Protokolü)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Solunum',
    },
    {
      label: 'Magnezyum Sülfat Protokolü (Eklampsi Profilaksisi · NMB Etkileşimi & Toksisite Takibi)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
    {
      label: 'Nikardipin Protokolü (Laringoskopi & Ağır Preeklampsi/HELLP SKB < 150 mmHg Kontrolü)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Remifentanil Protokolü (RSI’da Maternal İKK Önleyici Tansiyon Kontrolü — Neonatoloji Uyarısı!)',
      href: '#tedavi=remifentanil',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (MgSO₄ Altında Uzamış Roküronyum Blokajının Tam Geri Dönüşü)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Traneksamik Asit (TXA) Protokolü (WOMAN Trial — Obstetrik Postpartum Hemorajide 1 g IV)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Bauer ME, Arendt K, Beilin Y, et al; Society for Obstetric Anesthesia and Perinatology (SOAP). The Society for Obstetric Anesthesia and Perinatology Interdisciplinary Consensus Statement on Neuraxial Procedures in Obstetric Patients With Thrombocytopenia. Anesth Analg. 2021;132(6):1531–1544.',
      type: 'guideline',
      note: 'HELLP’te güncel trombosit sayısı (≥ 70.000/µL) + düşüş hızı/trend ve koagülasyon doğrulamasıyla nöraksiyel blok güvenlik eşiği.',
    },
    {
      citation:
        'ACOG Practice Bulletin No. 222: Gestational Hypertension and Preeclampsia. Obstet Gynecol. 2020;135(6):e237–e260 & Orphanet (ORPHA:244242 — HELLP syndrome).',
      type: 'orphan',
      note: 'Tennessee/Mississippi kriterleri, acil doğum endikasyonu, MgSO₄ eklampsi profilaksisi, SKB ≥ 160 mmHg İKK acili, Ergometrin yasağı ve karaciğer rüptürü yönetimi.',
    },
    {
      citation:
        'Chestnut DH et al. Chestnut’s Obstetric Anesthesia: Principles and Practice (6th Ed.) & Fakhouri F et al. Pregnancy-associated hemolytic uremic syndrome / TTP vs HELLP differential (Blood / Kidney Int).',
      type: 'textbook',
      note: 'Ödemli obstetrik zor hava yolu, Remifentanil İKK koruması, MgSO₄–NMB potansiyalizasyonu, kısıtlı sıvı (≤ 80 mL/sa) ve postpartum 48–72 sa TTP/aHÜS ayırıcı tanısı.',
    },
  ],
};
