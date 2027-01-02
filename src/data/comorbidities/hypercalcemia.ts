import { ComorbidityDefinition } from '../../types/comorbidities';

export const hypercalcemia: ComorbidityDefinition = {
  id: 'hypercalcemia',
  name: 'Hiperkalsemi (Malignite, Primer Hiperparatiroidi, Hiperkalsemik Kriz & MEN-2A)',
  englishName: 'Hypercalcemia',
  shortCode: 'Hiperkalsemi · HCM & PHPT',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['endokrin_metabolik', 'kardiyovaskuler', 'hematolojik_onkolojik'],
  aliases: [
    'Hypercalcemia',
    'Hiperkalsemi',
    'Yüksek Kalsiyum',
    'Hiperkalsemik Kriz',
    'Malignite Hiperkalsemisi',
    'Primer Hiperparatiroidizm',
    'PHPT',
    'Paratiroidektomi',
    'MEN-2A',
    'FHH',
    'Osborn Dalgası',
    'Kısa QTc',
    'Zoledronik Asit',
    'Denosumab',
    'Kalsitonin',
    'Süt-Alkali Sendromu',
    'PTHrP',
    'Psödohiperkalsemi',
  ],
  tags: [
    {
      label: 'Total Ca > 12 (iCa²⁺ > 1,50) ERTELE · Kriz > 14 (iCa²⁺ > 1,65) · Miyelomda iCa²⁺ ile Psödo Dışla!',
      tone: 'rose',
    },
    {
      label: 'Nefrojenik DI = Gizli Hipovolemi → 1. Basamak %0,9 NaCl 200–300 mL/sa (Ringer Laktat & Rutin Furosemid ✕!)',
      tone: 'amber',
    },
    {
      label: 'EKG: Kısa QTc · AV Blok · Osborn (J) Dalgası · Digoksin VF · Hipoventilasyon (Asidoz) ✕ · Patolojik Kırık!',
      tone: 'indigo',
    },
    {
      label: 'Kalsitonin → Zoledronik (CrCl ≥ 30) / Denosumab (CrCl < 30: ↓Ca²⁺ Kara Kutu!) · MEN-2A’da Feo Dışla!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Endocrine Society HCM 2022/2023 · KDIGO · Stoelting’s 8e',
  summary:
    'Kan gazında doğrudan iCa²⁺ > 1,30 mmol/L veya Total Ca > 10,5 mg/dL olmasıyla tanımlanan hiperkalseminin > %90’ı malignite veya primer hiperparatiroidizm kaynaklıdır; nefrojenik diabetes insipidus üzerinden ağır gizli hipovolemi, QTc kısalması/AV blok/Osborn (J) dalgası, digoksin toksisitesi, gecikmiş uyanma ve patolojik kırık riski yaratır. Anestezi güvenliği; Total Ca > 12 mg/dL (iCa²⁺ > 1,50 mmol/L) veya semptomatik elektif vakaların ertelenmesine, agresif %0,9 NaCl hidrasyonuna (Ringer Laktat ve rutin Furosemid yasak!), asidozdan kaçınmaya, nazik pozisyonlamaya, MEN-2A’da feokromositoma dışlamasına ve kademeli antirezorptif/diyaliz tedavisine dayanır.',
  redFlagBanner: {
    title: 'Hiperkalsemide 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Doğrudan iCa²⁺ doğrulaması ve elektif erteleme eşiği: Multipl miyelom/paraproteinemi ve hemokonsantrasyonda Total Ca yalancı yüksek çıkabilir (psödohiperkalsemi) — tedavi öncesi kan gazı iCa²⁺ (> 1,30 mmol/L) mutlaka doğrulanır. Total Ca > 12 mg/dL (iCa²⁺ > 1,50 mmol/L) veya semptomatik tabloda elektif cerrahi ertelenir (> 14 mg/dL veya iCa²⁺ > 1,65 mmol/L = hiperkalsemik kriz). 2) Nefrojenik DI gizli hipovolemisi ve 1. basamak %0,9 NaCl (RL ve rutin Furosemid yasağı): CaSR uyarımı ADH direnci (nefrojenik DI) ve bol idrar çıkışı yarattığından yüksek idrar hacmi yanıltıcıdır; hasta ağır intravasküler hipovolemik olup indüksiyon/PPV’de ani şoka girer! 1. basamak tedavi %0,9 NaCl 200–300 mL/sa IV’dir (hedef idrar 100–150 mL/sa); Ringer Laktat (Ca²⁺ içerir!) ve rutin Furosemid (yalnız övolemi sonrası sıvı yükü/KKY’de!) kullanılmaz. 3) EKG, digoksin ve anestezide maskelenen kriz: Kısalmış QTc (< 340–360 ms), PR uzaması/tam AV blok, ağır krizde (> 15–16 mg/dL) Osborn (J) dalgası / STEMI taklidi ve digoksin kullanan hastada ölümcül VF riski vardır; genel anestezi sonunda açıklanamayan gecikmiş uyanma/koma ve dirençli paralitik ileus hiperkalsemiyi akla getirmelidir. 4) İntraoperatif koruma (Asidoz yasağı · Patolojik kırık · Öngörülemez NMB · MEN-2A): Hipoventilasyon ve asidoz kalsiyumu albüminden ayırarak iCa²⁺’yı daha da fırlatır (normokapni/hafif kontrollü ventilasyon!); osteolitik metastaz/osteitis fibrosada transfer ve pozisyonlamada sessiz patolojik kırık riskine karşı azami özen gösterilir; NDNMB yanıtı öngörülemez (direnç veya kas güçsüzlüğünde uzamış blok) olduğundan kantitatif TOF ≥ 0,95 şarttır. MEN-2A şüphesi olan paratiroidektomi hastasında ameliyat öncesi mutlaka Feokromositoma dışlanır! 5) Kademeli kalıcı tedavi ve Denosumab Kara Kutu uyarısı: Kalsitonin (4–8 IU/kg SC/IM q12h — 4–6 sa hızlı köprü, ~48 sa taşifilaksi) → CrCl ≥ 30: tam rehidratasyon sonrası Zoledronik asit 4 mg IV / Pamidronat; CrCl < 30 veya dirençlide: Denosumab (FDA Kara Kutu Uyarısı: KBH’de ağır/uzamış hipokalsemi — 60 mg veya 0,3 mg/kg SC azaltılmış doz ve 2–4 hafta yakın iCa²⁺ izlemi!); lenfoma/sarkoidoz/D vitamini toksisitesinde Glukokortikoid; > 18 mg/dL, koma veya sıvı intoleransında düşük/sıfır kalsiyumlu diyalizatla acil HD/CRRT.',
  },
  cockpitHighlights: [
    {
      label: 'Elektif Eşik & Kriz',
      value: 'Ca > 12 (iCa > 1,50) ERTELE',
      detail: 'Kriz > 14 mg/dL (iCa²⁺ > 1,65) · Miyelom/paraproteinemide kan gazı iCa²⁺ ile psödohiperkalsemiyi dışla!',
      tone: 'rose',
    },
    {
      label: '1. Basamak Hidrasyon',
      value: '%0,9 NaCl 200–300 mL/sa',
      detail: 'Hedef idrar 100–150 mL/sa · Ringer Laktat ✕ (Ca²⁺ içerir!) · Rutin Furosemid ✕ (yalnız sıvı yükünde!)',
      tone: 'amber',
    },
    {
      label: 'EKG, Asidoz & Pozisyon',
      value: 'Kısa QTc · Osborn · Dig VF',
      detail: 'Hipoventilasyon/asidoz ✕ (iCa²⁺ ↑!) · Patolojik kırık koruması · Öngörülemez NMB (TOF ≥ 0,95) · Gecikmiş uyanma',
      tone: 'indigo',
    },
    {
      label: 'Kalıcı Tedavi & MEN-2A',
      value: 'Kalsitonin → Zoled / Denos',
      detail: 'CrCl < 30 Denosumab: ağır ↓Ca²⁺ Kara Kutu! · Steroid (sarkoidoz/lenfoma) · MEN-2A’da preop Feo dışla!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Membran Stabilizasyonu, Kısa QTc & Osborn (J) Dalgası: Ekstraselüler iCa²⁺ yükseldiğinde hücre membranı dış yüklerini perdeleyerek voltaj-kapılı Na⁺ kanallarının eşik potansiyelini dinlenim potansiyelinden uzaklaştırır; bunun sonucunda nöronal ve düz kas depresyonu (letarji, konfüzyon, koma, paralitik ileus, proksimal kas güçsüzlüğü, hiporefleksi) gelişir. Miyokardda aksiyon potansiyeli faz 2 platosu kısalır (ST segment kısalması → QTc < 340–360 ms), AV düğüm iletimi yavaşlar (PR uzaması, tam AV blok) ve ağır krizde (> 15–16 mg/dL) Osborn (J) dalgaları ile akut STEMI’yi taklit eden ST elevasyonları gelişir; digoksin kullanan hastada kalsiyum artışı sinerjik olarak ölümcül ventriküler aritmi/VF tetikler.',
    'Nefrojenik Diabetes İnsipidus & Yanıltıcı Bol İdrar Tuzağı: Yüksek serum kalsiyumu Henle kulpu ve toplayıcı kanallardaki kalsiyum duyarlı reseptörleri (CaSR) aktive ederek ADH direnci (Nefrojenik Diabetes İnsipidus) ve aquaporin-2 kaybı yaratır. Eşlik eden bulantı-kusma ile birlikte şiddetli poliüri ağır intravasküler hipovolemiye ve prerenal ABH’ye yol açar; ameliyathanede veya YBÜ’de yüksek idrar çıkışı yanıltıcı biçimde "yeterli volüm" sanılırsa indüksiyon ve pozitif basınçlı ventilasyon anında derin hipotansiyon ve kardiyovasküler kollaps gelişir.',
    'Etiyoloji Spektrumu (> %90 PHPT & Malignite), MEN-2A & Psödohiperkalsemi: Ayaktan hastalarda Primer Hiperparatiroidizm (PHPT — ↑/uygunsuz normal PTH), yatan/YBÜ hastalarında ise Malignite Hiperkalsemisi (~%45 — %80 PTHrP aracılı hümoral, %20 osteolitik miyelom/meme metastazı; ↓↓ PTH) birinci sıradadır. Diğer önemli nedenler: kalsitriol aracılı granülomatöz hastalıklar/lenfoma/D vitamini toksisitesi (steroid duyarlı!), tiyazid/lityum/süt-alkali triadı (↑ Ca²⁺ + metabolik alkaloz + ABH), tirotoksikoz/adrenal kriz, uzun YBÜ immobilizasyonu ve rabdomiyoliz iyileşme fazı rebound hiperkalsemisidir. Multipl miyelom/Waldenström’de paraprotein bağlı psödohiperkalsemiyi dışlamak için doğrudan kan gazı iCa²⁺ şarttır; MEN-2A’da paratiroidektomi öncesi Feokromositoma dışlanmalı, FHH’de ise paratiroidektomiden kesinlikle kaçınılmalıdır.',
    'pH – iCa²⁺ Etkisi, Patolojik Kırık & NMB Öngörülemezliği: Asidoz (hipoventilasyon/hiperkapni veya metabolik asidoz) H⁺ iyonlarını albümine bağlayarak Ca²⁺’yı serbest bırakır ve aktif iCa²⁺’yı hızla daha da yükseltir (her −0,1 pH düşüşü iCa²⁺’yı ~0,04–0,05 mmol/L artırır). Yaygın litik kemik metastazı veya osteitis fibrosa cystica zemininde ameliyat masasına transfer, pozisyonlama ve laringoskopi sessiz patolojik kırığa yol açabilir. Nöromusküler kavşakta yüksek Ca²⁺ presinaptik ACh salınımını artırarak NDNMB direnci yaratabildiği gibi, eşlik eden ağır kas güçsüzlüğü ve hipotonisite zemininde uzamış blok da görülebilir — bu nedenle kantitatif TOF monitörizasyonu vazgeçilmezdir.',
  ],
  severityClassification: {
    title: 'Hiperkalsemi Şiddeti (Total Ca & iCa²⁺) ve Perioperatif Karar Evrelemesi',
    rows: [
      {
        stage: 'Evre 1 — Hafif (Total Ca 10,5–11,9 mg/dL · iCa²⁺ 1,31–1,49 mmol/L)',
        criteria:
          'Çoğunlukla asemptomatik veya hafif halsizlik/poliüri; sıklıkla kronik primer HPT, tiyazid veya lityum kullanımı.',
        anestheticImplication:
          'BİREYSELLEŞTİR. Asemptomatik ve normovolemikse elektif cerrahiye ilerlenebilir; RL ve asidozdan kaçın, digoksin/MEN-2A/FHH durumunu doğrula.',
      },
      {
        stage: 'Evre 2 — Orta Şiddetli (Total Ca 12,0–13,9 mg/dL · iCa²⁺ 1,50–1,64 mmol/L)',
        criteria:
          'Poliüri, gizli hipovolemi, bulantı-kusma, kabızlık/ileus, kas güçsüzlüğü, QTc kısalması, PR uzaması.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! Agresif %0,9 NaCl hidrasyonu (200–300 mL/sa) + etiyoloji tedavisiyle Total Ca < 12 mg/dL (iCa²⁺ < 1,50) ve övolemi sağlanır.',
      },
      {
        stage: 'Evre 3 — Şiddetli / Hiperkalsemik Kriz (Total Ca ≥ 14,0 mg/dL · iCa²⁺ ≥ 1,65 mmol/L veya Koma/Aritmi)',
        criteria:
          'Konfüzyon, deliryum, stupor/koma, akut pankreatit, ABH, ileri AV blok, Osborn (J) dalgası/psödo-STEMI, digoksin VF.',
        anestheticImplication:
          'ACİL TIBBİ KRİZ! Elektif cerrahi kesin kontrendike; derhal %0,9 NaCl + Kalsitonin (4–8 IU/kg) + Zoledronik asit (CrCl ≥ 30) veya Denosumab (CrCl < 30) (+ kalsitriol aracılıda steroid) başlat.',
      },
      {
        stage: 'Evre 4 — Refrakter / Sıvı İntoleranslı Kriz (Total Ca > 18 mg/dL · Koma · KKY/SDBY/Anüri)',
        criteria:
          'Agresif hidrasyona izin vermeyen kalp/böbrek yetmezliği, derin koma veya hayatı tehdit eden aritmi.',
        anestheticImplication:
          'ACİL HEMODİYALİZ / CRRT! Düşük veya sıfır kalsiyumlu diyalizatla dakikalar-saatler içinde en hızlı ve kesin kalsiyum klirensi + sürekli EKG/iCa²⁺ izlemi.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1. Basamak: Agresif %0,9 NaCl Hidrasyonu (Ringer Laktat ve Rutin Furosemid Yasak!)',
      content:
        'Hiperkalsemik krizin en önemli ilk adımı agresif %0,9 NaCl hidrasyonudur (başlangıç 200–300 mL/sa IV, hedef idrar çıkışı 100–150 mL/sa): hem nefrojenik DI kaynaklı ağır hipovolemiyi düzeltir hem de GFR’yi artırıp proksimal tübülde sodyumla birlikte kalsiyum geri emilimini azaltarak kalsiürez sağlar. Kalsiyum içeren Ringer Laktat kesinlikle kullanılmaz. Furosemid RUTİN VERİLMEZ (hipovolemiyi ve hiperkalsemiyi ağırlaştırır!); yalnızca tam övolemi sağlandıktan sonra sıvı yükü veya KKY gelişirse eklenir. Hidrasyon boyunca K⁺ ve Mg²⁺ düşüşü izlenir.',
    },
    {
      number: 2,
      title: 'Kademeli Antirezorptif Tedavi (Endocrine Society 2022/2023) & Denosumab Kara Kutu Uyarısı',
      content:
        'Ağır/semptomatik hiperkalsemide hızlı köprü için Kalsitonin (4–8 IU/kg SC/IM, 12 saatte bir; etki 4–6 sa, ~48 saatte taşifilaksi!) eklenir ve eş zamanlı kalıcı kemik rezorpsiyon blokeri (etki 24–72 sa, süre 2–4 hafta) başlanır: CrCl ≥ 30 mL/dk ise tam rehidratasyon sonrası Zoledronik asit 4 mg IV (≥ 15–30 dk) veya Pamidronat 60–90 mg IV (≥ 2–4 sa). CrCl < 30 mL/dk veya bifosfonata dirençli olguda Denosumab tercih edilir — ancak FDA Kara Kutu Uyarısı gereği KBH’de ağır ve haftalarca süren hipokalsemi riski taşır (60 mg veya 0,3 mg/kg SC azaltılmış doz değerlendir, 25-OH-D bak ve 2–4 hafta yakın iCa²⁺ izle!).',
    },
    {
      number: 3,
      title: 'Etiyolojiye Özgü Tedavi: Kalsitriol Aracılıda Steroid · Refrakter Krizde Düşük-Ca²⁺ Diyaliz',
      content:
        'Lenfoma, sarkoidoz, tüberküloz/granülomatöz hastalıklar ve D vitamini toksisitesinde ekstrarenal 1-α-hidroksilazı baskılamak için Glukokortikoidler (Hidrokortizon 200–400 mg/gün IV veya Prednizon 40–60 mg/gün PO; etki 2–5 gün) çok etkilidir. Total Ca > 18 mg/dL, koma, malign aritmi veya sıvı intoleransı (KKY/anürik SDBY) varlığında düşük veya sıfır kalsiyumlu diyalizatla Acil Hemodiyaliz / CRRT en hızlı kurtarma yöntemidir.',
    },
    {
      number: 4,
      title: 'İntraoperatif Hipoventilasyon Yasağı, Patolojik Kırık Koruması & Öngörülemez NMB',
      content:
        'Hiperkapni ve asidoz kalsiyumu albüminden ayırarak aktif iCa²⁺’yı hızla daha da yükseltir; hipoventilasyondan kesinlikle kaçınılır (normokapni veya hafif kontrollü ventilasyon). Osteolitik metastazı/osteitis fibrosası olan hastalarda ameliyat masasına aktarım, pozisyonlama (ekstremite/omurga jel ped desteği) ve laringoskopide patolojik kırık riskine karşı maksimum nazik davranılır. NDNMB yanıtı öngörülemez olduğundan (direnç veya ağır güçsüzlükte uzamış blok) kantitatif TOF ≥ 0,95 doğrulaması zorunludur.',
    },
    {
      number: 5,
      title: 'EKG, Digoksin Toksisitesi & Gecikmiş Uyanma Uyanıklığı',
      content:
        'Hiperkalsemi QTc kısalması (< 340–360 ms), PR uzaması, ileri AV blok, Osborn (J) dalgaları ve STEMI taklidi yapabilir; digoksin kullanan hastada ölümcül ventriküler aritmi riskini katlar (preop digoksin mutlaka sorgulanır ve K⁺/Mg²⁺ optimize edilir!). Genel anestezi veya sedasyon sonunda açıklanamayan gecikmiş uyanma/postoperatif koma veya inatçı paralitik ileus geliştiğinde rezidüel anestezik sanıp beklemeden kan gazı iCa²⁺ kontrol edilir.',
    },
    {
      number: 6,
      title: 'Paratiroidektomi Özel Kuralları: MEN-2A’da Feo Dışlama, FHH Yasağı & Post-Op Aç Kemik',
      content:
        'Primer HPT nedeniyle paratiroidektomiye gelen ve MEN-2A şüphesi (genç yaş, aile öyküsü, medüller tiroid Ca, ataklarla HT) taşıyan her hastada ameliyat öncesi mutlaka Feokromositoma (plazma/idrar metanefrinleri) dışlanmalıdır — gözden kaçan feokromositoma indüksiyonda fatal hipertansif krize yol açar! Ailesel Hipokalsiürik Hiperkalsemide (FHH) paratiroidektomi kontrendikedir. Başarılı paratiroidektomi sonrası ilk 6–48 saatte ise tam tersi tablo olan Aç Kemik Sendromu (↓↓ Ca²⁺, ↓↓ PO₄³⁻, ↓↓ Mg²⁺) ve ekstübasyon laringospazmı yakından izlenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Serum Kalsiyum Hedefi (Elektif Güvenlik)',
      direction: 'down',
      target: 'Total Ca < 12,0 mg/dL · iCa²⁺ < 1,50 mmol/L (Tercihen < 10,5 / < 1,30)',
      rationale:
        'Total Ca > 12 mg/dL veya iCa²⁺ > 1,50 mmol/L gizli hipovolemi, aritmi, koma ve yüksek perioperatif mortalite göstergesidir; elektif cerrahi ertelenir.',
    },
    {
      parameter: 'Hidrasyon & Kalsiürez İdrar Çıkışı',
      direction: 'up',
      target: 'İdrar 100–150 mL/sa (%0,9 NaCl 200–300 mL/sa ile · RL ✕)',
      rationale:
        'İntravasküler hacmi toparlar, GFR’yi artırır ve sodyumla eşleşmiş proksimal tübüler kalsiyum geri emilimini baskılar (bol idrarın hipovolemiyi maskelediği unutulmaz!).',
    },
    {
      parameter: 'Ventilasyon & Asit-Baz (EtCO₂ / pH)',
      direction: 'stable',
      target: 'Normokapni / Hafif Hipokapni (EtCO₂ 32–38 mmHg) · Asidoz ✕',
      rationale:
        'Asidoz (her −0,1 pH) albüminden Ca²⁺ kopararak aktif iCa²⁺’yı ~0,04–0,05 mmol/L daha yükseltir ve aritmi eşiğini düşürür.',
    },
    {
      parameter: 'EKG İletim & Eşlikçi Elektrolitler',
      direction: 'stable',
      target: 'Sinüs ritmi · PR/QTc/J dalgası izlemi · K⁺ ≥ 4,0 · Mg²⁺ ≥ 2,0',
      rationale:
        'Agresif %0,9 NaCl diürezi K⁺ ve Mg²⁺’yı düşürür; hipokalemi/hipomagnezemi hiperkalsemi + digoksin aritmi riskini katlar.',
    },
    {
      parameter: 'İndüksiyon Hemodinamisi',
      direction: 'stable',
      target: 'OAB ≥ 65 mmHg (İndüksiyon Öncesi %0,9 NaCl Volüm Optimizasyonu)',
      rationale:
        'Nefrojenik DI kaynaklı ağır gizli hipovolemi indüksiyon ve pozitif basınçlı ventilasyonda derin hipotansiyon ve ABH yaratır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Ringer Laktat ve Kalsiyum İçeren Dengeli Solüsyonlar',
        detail:
          'Ringer Laktat litre başına ~2,7–3 mEq (1,35–1,5 mmol) kalsiyum içerdiğinden hiperkalsemik hastada ek kalsiyum yükü yaratır ve kalsiürezi bozar.',
        alternative: '1. basamak hidrasyon ve idame sıvısı olarak %0,9 NaCl kullan.',
      },
      {
        agent: 'Övolemi Sağlanmadan Rutin Furosemid (Kıvrım Diüretiği) Kullanımı',
        detail:
          'Nefrojenik DI nedeniyle zaten ağır hipovolemik olan hastada erken Furosemid GFR’yi çökertir, ABH’yi ve proksimal Ca²⁺ geri emilimini artırarak hiperkalsemiyi paradoksal biçimde kötüleştirir.',
        alternative: 'Önce agresif %0,9 NaCl ile tam övolemi sağla; Furosemidi yalnızca sıvı yükü veya KKY gelişirse ekle.',
      },
      {
        agent: 'Tiyazid Diüretikler, Kalsiyum/D Vitamini Takviyeleri, A Vitamini ve Miyelomda NSAİİ/Nefrotoksikler',
        detail:
          'Tiyazidler distal tübülden kalsiyum geri emilimini doğrudan artırır; NSAİİ ve iyotlu kontrast multipl miyelom/hipovolemi zemininde akut böbrek hasarını ve hiperkalsemik krizi hızla derinleştirir.',
        alternative: 'Tiyazid, lityum ve Ca/D vit takviyelerini hemen kes; analjezide NSAİİ yerine parasetamol/rejyonal blok seç.',
      },
      {
        agent: 'Hipoventilasyon / Hiperkapnik Asidoz ve Kontrolsüz Digoksin Uygulaması',
        detail:
          'Asidoz iCa²⁺’yı hızla daha da yükseltir; hiperkalsemi zemininde digoksin ölümcül ventriküler fibrilasyon ve tam AV blok tetikler.',
        alternative: 'Etkin kontrollü ventilasyon (EtCO₂ 32–38 mmHg), digoksin toksisitesi taraması ve K⁺/Mg²⁺ koruması.',
      },
    ],
    caution: [
      {
        agent: 'Denosumab (KBH / CrCl < 30 mL/dk Hastasında FDA Kara Kutu Uyarısı)',
        detail:
          'Böbrek yetmezliğinde bifosfonatlara üstün alternatif olsa da derin, dirençli ve haftalar süren ağır hipokalsemi (laringospazm/QTc uzaması!) yapabilir.',
        alternative: '60 mg veya 0,3 mg/kg SC azaltılmış dozu değerlendir, 25-OH-D düzelt ve 2–4 hafta boyunca yakın iCa²⁺ izle.',
      },
      {
        agent: 'Zoledronik Asit / Pamidronat (Böbrek Fonksiyonu ve Çene Osteonekrozu)',
        detail:
          'CrCl < 30 mL/dk’da veya yetersiz hidrasyonda hızlı infüzyon akut tübüler nekroz/nefrotoksisite yapabilir.',
        alternative: 'Yalnızca tam rehidratasyon sonrası ve CrCl ≥ 30 mL/dk’da yavaş IV (Zoledronik ≥ 15–30 dk, Pamidronat ≥ 2–4 sa) uygula.',
      },
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Roküronyum, Vekuronyum, Atrakuryum)',
        detail:
          'Hiperkalsemi nöromusküler kavşakta öngörülemez etki yaratır (presinaptik ACh artışıyla direnç veya ağır miyopati/güçsüzlükte uzamış blok).',
        alternative: 'Başlangıç/idame dozlarını kantitatif TOF monitörizasyonuyla titre et (ekstübasyon TOF ≥ 0,95).',
      },
      {
        agent: 'İndüksiyon Anestezikleri (Propofol) ve Nöroaksiyel Blokaj',
        detail:
          'Nefrojenik DI’nın gizlediği ağır hipovolemi nedeniyle standart Propofol veya spinal/epidural sempatik blokaj derin hipotansiyon ve kollaps yaratır.',
        alternative: 'İndüksiyon öncesi %0,9 NaCl ile hacim resüsitasyonu, titre indüksiyon ve hazır vazopresör.',
      },
    ],
    preferred: [
      {
        agent: '%0,9 NaCl (İzotonik Sodyum Klorür — 200–300 mL/sa IV)',
        detail:
          'Hipovolemiyi düzeltir, GFR’yi artırır ve kalsiürezi başlatan tartışmasız 1. basamak tedavidir.',
      },
      {
        agent: 'Kalsitonin (4–8 IU/kg SC/IM q12h) + Zoledronik Asit 4 mg IV (CrCl ≥ 30) / Denosumab (CrCl < 30)',
        detail:
          'Kalsitonin ilk 4–6 saatte hızlı köprü düşüş sağlar (48 sa taşifilaksi); bifosfonat/Denosumab 24–72 saatte başlayıp 2–4 hafta kalıcı kemik rezorpsiyon blokajı sunar.',
      },
      {
        agent: 'Hidrokortizon (200–400 mg/gün IV) / Prednizon (40–60 mg PO — Kalsitriol Aracılıda)',
        detail:
          'Sarkoidoz, lenfoma, granülomatöz hastalıklar, D vitamini toksisitesi ve adrenal kriz ilişkili hiperkalsemide hedefe yönelik yüksek etkinlik sağlar.',
      },
      {
        agent: 'Düşük / Sıfır Kalsiyumlu Diyalizatla Acil Hemodiyaliz veya CRRT',
        detail:
          'Total Ca > 18 mg/dL, koma, ciddi aritmi veya sıvı intoleransı (KKY/anürik SDBY) durumunda en hızlı ve güvenli kesin çözümdür.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Tiyazid Diüretikler, Lityum, Kalsiyum/D Vitamini Takviyeleri ve Antasitler (Süt-Alkali)',
        action: 'hold',
        actionLabel: 'Derhal Kes',
        timing: 'Hiperkalsemi saptandığı anda durdurulur',
        rationale:
          'Renal kalsiyum tutulumunu veya bağırsak yükünü artırır; tiyazid kesildikten 2–4 hafta sonra Ca normale dönmezse altta yatan primer HPT araştırılır.',
      },
      {
        drugClass: 'Digoksin (Kalp Yetersizliği / Atriyal Fibrilasyon)',
        action: 'hold',
        actionLabel: 'Orta-Ağır Hiperkalsemide Kes / Toksisite Tara',
        timing: 'Ca > 12 mg/dL veya EKG değişikliğinde hekimiyle hemen durdurulur',
        rationale:
          'Hiperkalsemi digoksinin kardiyak toksisitesini doğrudan potansiyalize ederek ölümcül ventriküler aritmi ve ileri AV blok tetikler.',
      },
      {
        drugClass: 'Sinakalset (Kalsimimetik — Paratiroid Karsinomu / Tersiyer HPT)',
        action: 'continue',
        actionLabel: 'Devam Et (Paratiroidektomi Planı Hariç)',
        timing: 'Küratif paratiroidektomi sabahı dışında sürdürülür; post-op hipokalsemi izlenir',
        rationale:
          'CaSR duyarlılığını artırarak PTH’yı ve serum kalsiyumunu kontrol altında tutar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Total Ca > 12,0 mg/dL (iCa²⁺ > 1,50 mmol/L) veya Herhangi Bir Düzeyde Semptomatik Hiperkalsemi / EKG Değişikliği',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele',
      detail:
        'Ağır gizli hipovolemi, indüksiyon kollapsı, ileri AV blok/Osborn dalgası, digoksin VF ve postoperatif koma riski yüksektir; %0,9 NaCl hidrasyonu + etiyoloji tedavisiyle < 12 mg/dL (< 1,50 mmol/L) ve övolemi sağlanır.',
    },
    {
      condition: 'MEN-2A Şüphesi Olan Primer Hiperparatiroidizm Hastasında Feokromositoma Dışlanmamış Olması',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele · Önce Feo Dışla!',
      detail:
        'Tanısız feokromositoma paratiroidektomi indüksiyonunda ölümcül hipertansif kriz ve kardiyak arreste yol açar; plazma/idrar metanefrinleri negatiflenmeden (veya α-blokaj tamamlanmadan) ameliyata alınmaz.',
    },
    {
      condition: 'Hafif Kronik Asemptomatik Hiperkalsemi (Total Ca 10,5–11,9 mg/dL · iCa²⁺ 1,31–1,49 mmol/L · Normal EKG)',
      decision: 'proceed',
      decisionLabel: 'Genellikle İlerlenebilir',
      detail:
        'Normovolemik, EKG’si normal ve MEN-2A/digoksin riski dışlanmış hafif olgularda %0,9 NaCl, normokapni ve kantitatif TOF ile ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Semptom ("Stones, Bones, Groans & Overtones") & Volüm Taraması: Poliüri/polidipsi, bulantı-kusma, kabızlık/ileus, karın ağrısı (akut pankreatit!), kemik ağrısı/litik lezyonlar, proksimal kas güçsüzlüğü, letarji/konfüzyon ve ortostatik hipotansiyonu değerlendir.',
        'Etiyoloji & MEN-2A / FHH Kontrolü: Malignite, multipl miyelom, primer HPT, sarkoidoz/lenfoma, tiyazid/lityum/D vitamini, uzun immobilizasyon ve digoksin kullanımını sorgula. Paratiroidektomi adayında MEN-2A (Feokromositoma!) ve FHH (cerrahi kontrendike!) olasılığını mutlaka kontrol et.',
      ],
      diagnosticsAndLabs: [
        'Doğrudan Kan Gazı iCa²⁺ & Tam Panel: Multipl miyelom/hemokonsantrasyonda psödohiperkalsemiyi dışlamak için doğrudan iCa²⁺ ölç! Eş zamanlı Total Ca, albümin, PO₄³⁻, K⁺, Mg²⁺, BUN/kreatinin/eGFR, PTH, 25-OH-D ve (kalsitriol aracılı şüphede) 1,25(OH)₂D.',
        '12-Derivasyon EKG & Kemik Riski: QTc kısalması (< 340–360 ms), PR uzaması, AV blok, Osborn (J) dalgası ve digoksin etkisini tara; yaygın litik metastaz/osteitis fibrosada güncel grafi/BT ile kırık riskli bölgeleri belirle.',
      ],
      optimizationAndConsults: [
        'Preoperatif Optimizasyon: Total Ca > 12 mg/dL (iCa²⁺ > 1,50) vakalarda elektif cerrahiyi ertele ve %0,9 NaCl (200–300 mL/sa) + Kalsitonin + Zoledronik asit (CrCl ≥ 30) veya Denosumab (CrCl < 30) başlat. Acil cerrahi zorunluysa ameliyat öncesi mümkün olan en hızlı %0,9 NaCl hacim resüsitasyonu, K⁺/Mg²⁺ düzeltmesi ve Kalsitonin uygulanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Volüm-Koruyucu Teknik & Paratiroidektomi Özel Planı: Gizli hipovolemi nedeniyle indüksiyon öncesi %0,9 NaCl ile övolemi sağlanır; nöroaksiyel blokaj yapılacaksa sempatik vazodilatasyon riskine karşı hacim eksikliği mutlaka kapatılmış olmalıdır. Paratiroidektomide cerrahla intraoperatif hızlı PTH ölçümü ve rekürren laringeal sinir monitörizasyonu (NIM tüp → indüksiyon sonrası NMB’siz idame!) koordine edilir.',
      ],
      monitoringAndAccess: [
        'Sürekli 5-Derivasyon EKG, İnvaziv Arteriyel Kateter & Foley: Orta-ağır hiperkalsemide QTc/PR/AV blok/Osborn dalgası izlemi, sık kan gazı iCa²⁺/pH/K⁺/Mg²⁺ ölçümü ve anlık basınç için arteriyel kateter + Foley sonda (hedef 100–150 mL/sa; ancak yüksek idrarın nefrojenik DI kaynaklı olabileceği unutulmaz!) yerleştirilir.',
        'Kantitatif TOF Monitörizasyonu: Öngörülemez NDNMB yanıtı nedeniyle tüm genel anestezi vakalarında kantitatif TOF (hedef ≥ 0,95) zorunludur.',
      ],
      airwayManagement: [
        'Nazik Laringoskopi & İleus Aspirasyon Koruması: Osteolitik metastaz veya ağır osteopenide servikal omurga/mandibula kırık riskine karşı aşırı boyun ekstansiyonundan kaçınılır (videolaringoskopi avantajlıdır). Orta-ağır hiperkalsemide inatçı bulantı-kusma ve paralitik ileus sık olduğundan aspirasyon koruması (gerekirse modifiye RSI) uygulanır.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon Titrasyonu & Pozisyonlama Güvenliği: Hipovolemiye bağlı kollapsı önlemek için yavaş titre indüksiyon ve hazır vazopresör kullanılır. Ameliyat masasına transfer, çevirme ve ekstremite pozisyonlamasında tüm basınç noktaları jel pedlerle desteklenerek patolojik kırıklar önlenir.',
      ],
      ventilationFluidPosition: [
        'Asidoz / Hipoventilasyon Yasağı & Sıvı Seçimi: Kesinlikle hipoventilasyondan kaçınılır (EtCO₂ 32–38 mmHg; pH düşüşü iCa²⁺’yı hızla yükseltir!). İntraoperatif sıvı olarak %0,9 NaCl tercih edilir — Ringer Laktat (Ca²⁺ içerir!) kullanılmaz; hidrasyon sırasında K⁺ ve Mg²⁺ takviyesi ihmal edilmez.',
      ],
      emergenceAndExtubation: [
        'Gecikmiş Uyanma & Paratiroidektomi Ekstübasyonu: Ameliyat sonunda uyanma gecikirse rezidüel anestezik sanmadan hemen kan gazı iCa²⁺/Na⁺/glukoz kontrol et! Paratiroidektomi sonunda öksürme/ıkınmasız yumuşak ekstübasyon (boyun hematomu koruması!) ve kantitatif TOF ≥ 0,95 doğrulanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'YBÜ / Telemetri & Seri Elektrolit Takibi: Hiperkalsemik kriz, Total Ca > 12–14 mg/dL, AV blok/Osborn dalgası, digoksin kullanımı veya acil HD/CRRT gereksinimi olan hastalar telemetri/YBÜ’de izlenir; agresif %0,9 NaCl ve antirezorptif tedavi sırasında 4–6 saatte bir iCa²⁺, K⁺, Mg²⁺ ve böbrek fonksiyonu kontrol edilir.',
      ],
      analgesiaStrategy: [
        'NSAİİ Yasağı & İleus Dostu Analjezi: Hipovolemi, multipl miyelom ve ABH riski nedeniyle NSAİİ’lerden kesinlikle kaçınılır; parasetamol, rejyonal bloklar ve paralitik ileusu derinleştirmeyecek titre opioid stratejisi seçilir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Paratiroidektomi Sonrası Aç Kemik Sendromu (Tam Tersine Dönüş!): Başarılı paratiroidektomi sonrası ilk 6–48 saatte hızla düşen PTH nedeniyle ağır hipokalsemi, hipofosfatemi, hipomagnezemi ve laringospazm (Aç Kemik Sendromu!) gelişebilir — seri iCa²⁺/PO₄³⁻/Mg²⁺ takibi ve gerektiğinde sürekli IV kalsiyum şarttır.',
        'Denosumab Sonrası Gecikmiş Hipokalsemi (2–4 Hafta!): Özellikle CrCl < 30 mL/dk hastasında Denosumab sonrası haftalar içinde ağır hipokalsemi gelişebileceğinden taburculuk/YBÜ planına 2–4 haftalık iCa²⁺ takibi işlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hypercalcemia-4step-protocol',
      title: '4 Basamaklı Hiperkalsemik Kriz Tedavi Matrisi (Endocrine Society 2022/2023)',
      badge: 'Tedavi Protokolü',
      tone: 'rose',
      items: [
        '1. Basamak — Agresif %0,9 NaCl Hidrasyonu (Hemen): 200–300 mL/sa IV (hedef idrar 100–150 mL/sa); Ringer Laktat YASAK (Ca²⁺ içerir!). Rutin Furosemid YASAK (yalnız tam övolemi sonrası sıvı yükü/KKY’de); K⁺ ve Mg²⁺ düşüşünü izle.',
        '2. Basamak — Hızlı Köprü (Kalsitonin): 4–8 IU/kg SC veya IM, 12 saatte bir (etki 4–6 saatte başlar; ~48 saatte taşifilaksi geliştiğinden kalıcı tedaviyle birlikte kullanılır).',
        '3. Basamak — Kalıcı Kemik Rezorpsiyon Blokajı (24–72 sa Etki · 2–4 Hafta Süre): CrCl ≥ 30 mL/dk → tam rehidratasyon sonrası Zoledronik asit 4 mg IV (≥ 15–30 dk) veya Pamidronat 60–90 mg IV (≥ 2–4 sa). CrCl < 30 mL/dk veya bifosfonata dirençlide → Denosumab (FDA Kara Kutu: ağır/uzamış ↓Ca²⁺! 60 mg veya 0,3 mg/kg SC azaltılmış doz değerlendir, 25-OH-D bak, 2–4 hafta iCa²⁺ izle!).',
        '4. Basamak — Özel Etiyoloji & Kurtarma: Kalsitriol aracılı (lenfoma, sarkoidoz, granülomatöz, Vit D toksisitesi) → Hidrokortizon 200–400 mg/gün IV veya Prednizon 40–60 mg PO. Total Ca > 18 mg/dL, koma, malign aritmi veya sıvı intoleransı (KKY/SDBY) → Düşük/sıfır kalsiyumlu diyalizatla Acil Hemodiyaliz / CRRT!',
      ],
      note: 'Detaylı etiyoloji filtresi, vaka simülasyonu ve uyanık vs anestezili karşılaştırması için aşağıdaki Kalsiyum Bozuklukları İnteraktif İnfografiğini açabilirsiniz.',
    },
    {
      id: 'hypercalcemia-surgical-traps',
      title: 'Cerrahi & YBÜ Tuzakları: MEN-2A, FHH, Süt-Alkali, Rabdomiyoliz Rebound & Psödo',
      badge: 'Klinik Tuzaklar',
      tone: 'indigo',
      items: [
        'MEN-2A & FHH (Paratiroidektomi Öncesi Kırmızı Çizgiler): MEN-2A şüphesi olan paratiroidektomi hastasında ameliyat öncesi mutlaka Feokromositoma dışlanır; Ailesel Hipokalsiürik Hiperkalsemide (FHH — idrar Ca/Cr klirens oranı < 0,01) paratiroidektomi KONTRENDİKEDİR.',
        'Paraprotein Psödohiperkalsemisi: Multipl miyelom veya Waldenström’de anormal IgG/IgM kalsiyumu bağlayıp Total Ca’yı yükseltebilir ancak iCa²⁺ tamamen normaldir; agresif tedavi öncesi mutlaka kan gazı iCa²⁺ doğrula!',
        'Süt-Alkali (Kalsiyum-Alkali) Triadı: ↑ Ca²⁺ + Metabolik Alkaloz (↑ HCO₃⁻) + Akut Böbrek Hasarı (↓ PTH) — alkaloza bağlı renal kalsiyum kilitlenmesi %0,9 NaCl ile hızla açılır.',
        'Rabdomiyoliz İyileşme Fazı & YBÜ İmmobilizasyonu: Rabdomiyolizin oligürik fazında hasarlı kasa çöken Ca²⁺, poliürik iyileşme fazında dolaşıma dönüp ağır rebound hiperkalsemi yapar (erken fazda semptom/hiperkalemi yoksa agresif Ca verilmemesinin nedeni budur!). Uzun YBÜ immobilizasyonunda (özellikle genç/SCI/yanık) 1–4 haftada gelişen hiperkalsemide erken mobilizasyon + hidrasyon + düşük doz bifosfonat/kalsitonin etkilidir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Hiperkalsemik Kriz (> 14–18 mg/dL), İndüksiyon Şoku & AV Blok / Digoksin Aritmisi',
    subtitle:
      'Gizli nefrojenik DI hipovolemisinde derin hipotansiyon, ileri AV blok / Osborn dalgası, digoksin VF ve refrakter koma yönetimi',
    triggers: [
      'Hiperkalsemik krizde (Total Ca > 14 mg/dL / iCa²⁺ > 1,65 mmol/L) yetersiz hidrasyonla anestezi indüksiyonu veya PPV',
      'İntraoperatif hipoventilasyon / asidozla iCa²⁺’nın hızla yükselmesi veya yanlışlıkla Ringer Laktat / erken Furosemid verilmesi',
      'Hiperkalsemi + digoksin + hipokalemi/hipomagnezemi kombinasyonu',
    ],
    recognition: [
      'Hemodinamik / Nörolojik: İndüksiyonda derin dirençli hipotansiyon, yanıltıcı yüksek idrar çıkışı (nefrojenik DI), postoperatif uyanamama/koma, akut pankreatit',
      'EKG / Kan Gazı: Aşırı kısalmış QTc (< 340 ms), uzayan PR, ileri/tam AV blok, Osborn (J) dalgası / STEMI taklidi, polimorfik VT/VF (özellikle digoksinde) ve kan gazında iCa²⁺ ≥ 1,65 mmol/L',
    ],
    immediateSteps: [
      '1. AGRESİF %0,9 NaCl + ASİDOZU KES + RL’Yİ DURDUR: Ringer Laktatı ve tüm kalsiyum/digoksin/tiyazid kaynaklarını derhal kes! Geniş damar yolundan %0,9 NaCl hızlı resüsitasyonu (200–300 mL/sa ve şokta boluslarla, KKY yoksa) başlat; kontrollü ventilasyonla hipoventilasyonu/asidozu hemen düzelt (EtCO₂ 32–38 mmHg)!',
      '2. ARİTMİ / AV BLOK / DİGOKSİN KRİZİ YÖNETİMİ: Semptomatik tam AV blokta transkütan/transvenöz geçici pacing hazırla; digoksin ilişkili VT/VF’de ACLS + Digoksin-Fab antikoru + K⁺/Mg²⁺ düzeltmesi uygula (rutin Furosemidi övolemi sağlanmadan VERME!).',
      '3. KALSİTONİN + ANTİREZORPTİF + ACİL DÜŞÜK-Ca²⁺ DİYALİZ: Derhal Kalsitonin 4–8 IU/kg SC/IM + renal fonksiyona göre Zoledronik asit 4 mg IV (CrCl ≥ 30) veya Denosumab (CrCl < 30) başla (kalsitriol aracılıda Hidrokortizon 200–400 mg/gün IV ekle). Total Ca > 18 mg/dL, derin koma, dirençli aritmi veya sıvı intoleransı (KKY/anüri) varsa vakit kaybetmeden düşük/sıfır kalsiyumlu diyalizatla Acil Hemodiyaliz / CRRT başlat!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Anestezi Acilleri: Malign Aritmiler & İleti Bloğu Protokolünü Aç',
  },
  quickChecklist: [
    'Kan gazında doğrudan iCa²⁺ (> 1,30 mmol/L) doğrulandı; multipl miyelom/hemokonsantrasyonda psödohiperkalsemi dışlandı',
    'Elektif erteleme eşiği kontrol edildi (Total Ca > 12 mg/dL / iCa²⁺ > 1,50 veya semptomatik = ertele; MEN-2A şüphesinde preop Feo dışlandı!)',
    '1. basamak %0,9 NaCl hidrasyonu (200–300 mL/sa) ile övolemi sağlandı; Ringer Laktat ve erken rutin Furosemid yasaklandı',
    '12-derivasyon EKG (kısa QTc, PR/AV blok, Osborn dalgası), digoksin kullanımı, K⁺/Mg²⁺ ve böbrek fonksiyonu (CrCl) değerlendirildi',
    'İntraoperatif hipoventilasyon/asidoz (iCa²⁺ artışı!) engellendi, patolojik kırık için nazik pozisyonlama ve kantitatif TOF ≥ 0,95 sağlandı',
    'Paratiroidektomi sonrası 6–48 sa Aç Kemik Sendromu (↓↓ Ca²⁺/PO₄³⁻/Mg²⁺) ve KBH’de Denosumab sonrası 2–4 hafta gecikmiş hipokalsemi izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Kalsiyum Bozuklukları İnteraktif İnfografik (Hiperkalsemi 4 Basamak · Etiyoloji · Vakalar)',
      href: '#infografik=calcium-disorders-icu',
      badge: 'İnfografik',
    },
    {
      label: 'Hiperparatiroidizm & Paratiroidektomi (Primer/KBH/Tersiyer · ioPTH · NİMM · Aç Kemik)',
      href: '#arac=comorbidities&sub=hyperparathyroidism',
      badge: 'Endokrin',
    },
    {
      label: 'Hipokalsemi (Zıt Spektrum · Paratiroidektomi Sonrası Aç Kemik & Denosumab Kara Kutu)',
      href: '#arac=comorbidities&sub=hypocalcemia',
      badge: 'Renal',
    },
    {
      label: 'Feokromositoma (MEN-2A Paratiroidektomi Öncesi Zorunlu Dışlama!)',
      href: '#arac=comorbidities&sub=pheochromocytoma',
      badge: 'Endokrin',
    },
    {
      label: 'Feokromositoma Krizi Acil Protokolü (Tanısız MEN-2A İntraoperatif Kriz)',
      href: '#arac=emergencies&sub=pheochromocytoma-crisis',
      badge: 'Acil',
    },
    {
      label: 'Sarkoidoz (Kalsitriol Aracılı Glukokortikoid Duyarlı Hiperkalsemi)',
      href: '#arac=comorbidities&sub=sarcoidosis',
      badge: 'Solunum',
    },
    {
      label: 'Hipernatremi (Hiperkalsemik Nefrojenik Diabetes İnsipidus & Su Açığı)',
      href: '#arac=comorbidities&sub=hypernatremia',
      badge: 'Renal',
    },
    {
      label: 'Malign Aritmiler Kriz Protokolü (Osborn Dalgası · Digoksin VF · AV Blok)',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil',
    },
    {
      label: 'İntraoperatif Bradikardi & AV Blok Protokolü (Hiperkalsemik İleti Bloğu & Pacing)',
      href: '#arac=emergencies&sub=intraop-bradycardia',
      badge: 'Acil',
    },
    {
      label: 'Adrenal Kriz Protokolü (Addison Kaynaklı Hiperkalsemi & IV Hidrokortizon)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil',
    },
    {
      label: 'Yatak Başı AKG & Elektrolit Analizi (Doğrudan iCa²⁺ · Asidoz Etkisi)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Hidrokortizon Protokolü (Kalsitriol Aracılı Hiperkalsemi & Adrenal Kriz)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid Protokolü (Yalnız Övolemi Sonrası Sıvı Yükünde — Rutin ✕!)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
    {
      label: 'Roküronyum & Sugammadeks (Öngörülemez NMB Yanıtında Kantitatif TOF ≥ 0,95)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'El-Hajj Fuleihan G, Clines GA, Hu MI, et al. Treatment of Hypercalcemia of Malignancy in Adults: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2023;108(3):507–528.',
      type: 'guideline',
      note: 'Malignite hiperkalsemisinde %0,9 NaCl hidrasyonu, kalsitonin köprüsü, Zoledronik asit vs Denosumab seçimi (CrCl < 30 ve dirençli vakalar) ve Denosumab hipokalsemi izlemi.',
    },
    {
      citation:
        'Walker MD, Shane E. Hypercalcemia: A Review. JAMA. 2022;328(16):1624–1636 & Bilezikian JP, et al. Evaluation and Management of Primary Hyperparathyroidism (Fifth International Workshop). J Bone Miner Res. 2022;37(11):2293–2314.',
      type: 'guideline',
      note: 'Primer HPT vs malignite (> %90) ayırıcı tanısı, FHH dışlaması, MEN-2A feokromositoma taraması, kalsitriol aracılı steroid yanıtı ve acil diyaliz endikasyonları.',
    },
    {
      citation:
        'U.S. FDA Drug Safety Communication (2024): Denosumab (Prolia/Xgeva) Boxed Warning for Severe Hypocalcemia in Patients with Advanced Chronic Kidney Disease.',
      type: 'guideline',
      note: 'İleri KBH/diyaliz hastalarında Denosumab sonrası ağır, uzamış ve yaşamı tehdit eden hipokalsemi uyarısı ile 25-OH-D/iCa²⁺ yakın izlem gerekliliği.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Fluid, Electrolyte, and Acid-Base Disorders & Endocrine Disease (Parathyroid).',
      type: 'textbook',
      note: 'Perioperatif Ca > 12 mg/dL erteleme eşiği, nefrojenik DI gizli hipovolemisi, kısa QTc/Osborn dalgası/digoksin etkileşimi, patolojik kırık koruması ve paratiroidektomi sonrası Aç Kemik Sendromu.',
    },
  ],
};
