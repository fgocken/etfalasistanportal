import { ComorbidityDefinition } from '../../types/comorbidities';

export const hypomagnesemia: ComorbidityDefinition = {
  id: 'hypomagnesemia',
  name: 'Hipomagnezemi (Refrakter ↓K⁺ / ↓Ca²⁺ Kilidi, Torsades & TR %15 MgSO₄ Yönetimi)',
  englishName: 'Hypomagnesemia',
  shortCode: 'Hipomagnezemi · ROMK & TdP',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['kardiyovaskuler', 'endokrin_metabolik', 'norolojik_noromuskuler'],
  aliases: [
    'Hypomagnesemia',
    'Hipomagnezemi',
    'Düşük Magnezyum',
    'Magnezyum Eksikliği',
    'Magnezyum Sülfat',
    'MgSO4',
    'Torsades de Pointes',
    'ROMK Kilidi',
    'Refrakter Hipokalemi',
    'Refrakter Hipokalsemi',
    'PPI Hipomagnezemisi',
    'TRPM6',
    'FEMg',
    'Gitelman Sendromu',
    'Bartter Sendromu',
    'Alkolizm Hipomagnezemisi',
  ],
  tags: [
    {
      label: 'Üçlü Kilidi Aç: Mg²⁺ ≥ 2,0 mg/dL Olmadan Refrakter Hipokalemi (ROMK) & Hipokalsemi (PTH) Düzelmez!',
      tone: 'rose',
    },
    {
      label: 'Rutin Replasman: TR %15 (1,5 g) ≥ 1,5–2 sa Yavaş IV (Hızlıda > %50 İdrarla Atılır!) · Torsades: 2 g / 1–2 dk',
      tone: 'amber',
    },
    {
      label: 'KBH (eGFR < 30): Dozu %50 Azalt (Mathews 2022: ~0,285 mg/dL/Ampul) · DTR & Solunum İzle!',
      tone: 'indigo',
    },
    {
      label: 'Kardiyak/Majör Hedef ≥ 2,0–2,2 · İntraop MgSO₄ NDNMB’yi Potansiyalize Eder → Kantitatif TOF ≥ 0,95!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'AHA/ERC Torsades · KDIGO · Mathews et al. 2022 · Marino ICU · Stoelting’s 8e',
  summary:
    'Serum magnezyumunun < 1,7 mg/dL (< 0,70 mmol/L) olmasıyla tanımlanan hipomagnezemi, yoğun bakım ve perioperatif hastaların en sık gözden kaçan elektrolit bozukluğudur; distal ROMK kanallarını ve PTH salınımını kilitleyerek tedaviye dirençli hipokalemi ve hipokalsemiye, kardiyak repolarizasyon uzamasıyla Torsades de Pointes, digoksin toksisitesi ve koroner vazospazma yol açar. Anestezi güvenliği; ağır (< 1,0–1,2 mg/dL) veya semptomatik/QTc uzamalı elektif vakaların ertelenmesine, böbrekten kaybı önleyen yavaş IV TR %15 MgSO₄ replasmanına (≥ 1,5–2 sa/ampul), eGFR < 30’da %50 doz azaltımına, Torsades’te derhal 2 g IV bolusuna ve intraoperatif MgSO₄ altında kantitatif TOF ≥ 0,95 doğrulamasına dayanır.',
  redFlagBanner: {
    title: 'Hipomagnezemide 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Üçlü elektrolit kilidi (ROMK ve PTH): Serum Mg²⁺ < 1,7 mg/dL (özellikle < 1,0–1,2 mg/dL) distal tübüldeki ROMK kanallarını açık bırakarak dirençli hipokalemiye, paratiroid bezde ise PTH salınımını ve hedef organ yanıtını baskılayarak fonksiyonel hipoparatiroidizme (dirençli hipokalsemi) yol açar — Mg²⁺ ≥ 2,0 mg/dL sağlanmadan ne K⁺ ne de Ca²⁺ kalıcı olarak düzelir. 2) Torsades de Pointes, digoksin ve kardiyak cerrahi hedefi: Hipomagnezemi QTc uzaması, erken ard-depolarizasyonlar (EAD), polimorfik VT (Torsades de Pointes), digoksin toksisitesi, koroner vazospazm ve postoperatif atriyal fibrilasyon riskini katlar; Torsades krizinde serum Mg²⁺ normal olsa bile 1. basamak tedavi derhal 2 g MgSO₄ IV (1–2 dk) bolustur, kardiyak/majör cerrahide ise hedef ≥ 2,0–2,2 mg/dL’dir. 3) Yavaş IV replasman kuralı (TR %15 ampul = 1,5 g / 10 mL): Böbreğin magnezyum geri emilim eşiği düşük olduğundan rutin replasmanda 15–30 dk hızlı infüzyon verilen dozun > %50’sini idrarla boşa atar ve vazodilatasyon/hipotansiyon yapar; rutin replasman daima ≥ 1,5–2 saat/ampul yavaş IV uygulanır (5–15 dk bolus yalnız acil Torsades/eklampsi/nöbette!). 4) KBH (eGFR < 30) doz yarılaması ve hipermagnezemi koruması: Mathews et al. (2022) katsayılarına göre eGFR < 30’da 1 TR ampul (1,5 g) serum Mg²⁺’yı normale kıyasla neredeyse 2 kat fazla (~0,285 vs ~0,15 mg/dL) yükseltir; ağır KBH veya oligüride toplam doz %50 azaltılır, patella refleksi (DTR) ve solunum izlenir. 5) İntraoperatif MgSO₄–NMB etkileşimi ve elektif eşik: Akut semptomatik hipomagnezemi, Mg²⁺ < 1,0–1,2 mg/dL, uzamış QTc veya dirençli hipokalemi/hipokalsemi varlığında elektif cerrahi ertelenir; intraoperatif IV MgSO₄ verilirken presinaptik ACh salınımı azalarak non-depolarizan kas gevşeticiler belirgin potansiyalize olduğundan kantitatif TOF ≥ 0,95 doğrulanmadan ekstübasyon yapılmaz.',
  },
  cockpitHighlights: [
    {
      label: 'Üçlü Elektrolit Kilidi',
      value: 'Hedef Mg²⁺ ≥ 2,0 mg/dL',
      detail: 'Normal 1,7–2,4 mg/dL (0,70–1,00 mmol/L) · ROMK (↓K⁺) + PTH (↓Ca²⁺) kilidini aç · Kardiyak cerrahi ≥ 2,0–2,2',
      tone: 'rose',
    },
    {
      label: 'TR %15 Ampul (1,5 g)',
      value: 'Rutin ≥ 1,5–2 sa/Ampul',
      detail: '1 ampul = 1,5 g (~12 mEq / 6 mmol) · Hızlı 15–30 dk = > %50 idrar kaybı! · Torsades acil: 2 g / 1–2 dk IV',
      tone: 'amber',
    },
    {
      label: 'eGFR < 30 Doz Freni',
      value: 'KBH’de Dozu %50 Azalt',
      detail: 'Mathews 2022: eGFR ≥ 90 → +0,15 · 30–89 → +0,225 · < 30 → +0,285 mg/dL/Ampul! DTR & solunum izle!',
      tone: 'indigo',
    },
    {
      label: 'Anestezi & NMB',
      value: 'QTc · Digoksin · TOF ≥ 0,95',
      detail: 'İntraop IV MgSO₄ NDNMB etkisini uzatır! QT uzatan ilaçlar ✕ · Kalsiyum/NaHCO₃ ile aynı hattan ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Hücre İçi Dağılım & Gizli Açık Paradoksu: Toplam vücut magnezyumunun > %99’u kemik (~%55–60) ve iskelet kası/yumuşak dokuda (~%40), yalnızca < %1’i ekstraselüler plazmada bulunur (normal 1,7–2,4 mg/dL = 0,70–1,00 mmol/L = 1,4–2,0 mEq/L). Bu nedenle kronik alkolizm, ağır malnütrisyon/refeeding, kontrolsüz diyabet, uzun süreli PPI veya kardiyopulmoner baypas (KPB) hastasında normal sınırın alt ucundaki bir serum Mg²⁺ değeri bile ciddi hücre içi tükenmeyi gizleyebilir.',
    'Üçlü Elektrolit Kilidi (Na⁺/K⁺-ATPaz · ROMK · PTH): Magnezyum tüm ATP bağımlı pompaların zorunlu kofaktörüdür. Hücre içi Mg²⁺ düştüğünde distal nefrondaki ROMK potasyum kanallarının fizyolojik blokajı kalkar ve verilen KCl idrarla boşa atılır (hipokalemilerin %40–50’sinde eşlik eder). Ağır hipomagnezemide (< 1,0–1,2 mg/dL) ise paratiroid bezde G-protein sinyal iletimi bozularak PTH salınımı baskılanır ve kemik/böbrekte PTH direnci gelişir (fonksiyonel hipoparatiroidizm) — Mg²⁺ ≥ 2,0 mg/dL olmadan ne K⁺ ne de Ca²⁺ kalıcı olarak düzelir.',
    'Kardiyak Elektrofizyoloji, Torsades & Koroner Vazospazm: Hipomagnezemi kardiyomiyositlerde Na⁺/K⁺-ATPaz ve potasyum repolarizasyon kanallarını bozarak PR, QRS ve özellikle QTc uzaması, erken ard-depolarizasyonlar (EAD), polimorfik VT (Torsades de Pointes), digoksin toksisitesi, supraventriküler/atriyal fibrilasyon ve vasküler düz kas Ca²⁺ girişini artırarak koroner vazospazm oluşturur. Kardiyopulmoner baypas sırasında hemodilüsyon, katekolaminler ve diüretiklerle serum Mg²⁺ keskin düşer.',
    'Nöromusküler Hipereksitabilite vs IV MgSO₄ NMB Potansiyalizasyonu: Ağır hipomagnezeminin kendisi hipokalsemiye benzer biçimde tremor, fasikülasyon, Chvostek/Trousseau pozitifliği, karpopedal spazm, vertikal nistagmus, deliryum ve jeneralize nöbet yapar. Tersine, tedavi amacıyla intraoperatif IV MgSO₄ uygulandığında plazma Mg²⁺ yükselişi nöromusküler bileşkede presinaptik Ca²⁺ kanallarını bloke ederek ACh salınımını azaltır ve non-depolarizan kas gevşeticilerin (roküronyum, vekuronyum, atrakuryum) etkisini belirgin biçimde potansiyalize edip uzatır!',
  ],
  severityClassification: {
    title: 'Hipomagnezemi Şiddeti (mg/dL & mmol/L) ve Perioperatif Karar Evrelemesi',
    rows: [
      {
        stage: 'Evre 1 — Hafif (1,4–1,6 mg/dL · 0,58–0,69 mmol/L)',
        criteria:
          'Çoğunlukla asemptomatik; EKG normal (ancak kardiyak cerrahi, uzun QTc, digoksin veya ↓K⁺/↓Ca²⁺ varsa riskli).',
        anestheticImplication:
          'DÜŞÜK RİSKTE BİREYSELLEŞTİR · KARDİYAK/MAJÖRDE ≥ 2,0 HEDEFLE. Düşük riskli vakada normal EKG ile ilerlenebilir; kardiyak/torasik cerrahi, digoksin veya hipokalemi eşliğinde preop/intraop yavaş replasman yapılır.',
      },
      {
        stage: 'Evre 2 — Orta Şiddetli (1,0–1,3 mg/dL · 0,41–0,57 mmol/L)',
        criteria:
          'Tremor, kas krampları, hiperrefleksi, refrakter hipokalemi/hipokalsemi, QTc uzaması, sık PVC veya atriyal fibrilasyon.',
        anestheticImplication:
          'MAJÖR ELEKTİFTE ERTELE / ÖNCE DÜZELT! Yavaş IV TR %15 MgSO₄ (2–3 ampul = 3–4,5 g, ampul başına ≥ 1,5–2 sa) + eşlik eden K⁺/iCa²⁺ optimizasyonu sağlanır.',
      },
      {
        stage: 'Evre 3 — Şiddetli / Semptomatik (< 1,0 mg/dL · < 0,41 mmol/L veya Tetani / Nöbet / Torsades)',
        criteria:
          'Chvostek/Trousseau, karpopedal spazm, vertikal nistagmus, deliryum, jeneralize nöbet, koroner vazospazm, Torsades de Pointes.',
        anestheticImplication:
          'ELEKTİF CERRAHİ KESİN KONTRENDİKE! Sürekli EKG + defibrilatör; Torsades’te derhal 2 g IV (1–2 dk), nöbet/tetanide 1,5–2 g (5–15 dk) ardından günlere yayılı yavaş IV idame.',
      },
      {
        stage: 'Evre 4 — Gizli Hücre İçi Açık (Normal Sınırda Serum Mg²⁺ + Yüksek Risk Zemini)',
        criteria:
          'Kronik alkolizm, ağır malnütrisyon/refeeding, kontrolsüz diyabet/DKA, uzun süreli PPI, KPB veya aminoglikozid/sisplatin/takrolimus.',
        anestheticImplication:
          'PROAKTİF İZLEM & REPLASMAN. Serum Mg²⁺ < 1,8–2,0 mg/dL ise özellikle KPB/refeeding/dirençli hipokalemi zeminde yavaş IV destek verilir (KBH’de %50 azaltarak!).',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Rutin Replasman Daima Yavaş IV (≥ 1,5–2 sa / TR Ampul) — Hızlı İnfüzyon Boşa Gider!',
      content:
        'Böbrekte Henle çıkan kalın kolunun magnezyum geri emilim eşiği plazma düzeyinin hemen üzerindedir. Rutin hipomagnezemide 1–2 ampul TR %15 MgSO₄’ı (1,5–3 g) 15–30 dakikada hızlı vermek, plazma düzeyini aniden yükselterek verilen dozun > %50’sinin idrarla atılmasına, flushing ve hipotansiyona yol açar! Rutin replasman 1 ampul (1,5 g) başına en az 1,5–2 saatte yavaş IV (toplam 3–6 g için 4–6+ saat) yapılır ve hücre içi depoların dolması için 3–5 gün sürdürülür. Hızlı 1–2 dk (2 g) veya 5–15 dk (1,5–2 g) bolus YALNIZCA Torsades de Pointes, hayatı tehdit eden aritmi veya eklampsi/hipomagnezemik nöbette uygulanır.',
    },
    {
      number: 2,
      title: 'Mathews 2022 eGFR Katsayıları: Ağır KBH’de (eGFR < 30) Dozu %50 Azalt & DTR İzle!',
      content:
        'Magnezyum tamamen böbrekten atılır. Mathews et al. (2022) klinik verilerine göre 1 TR ampul (1,5 g %15 MgSO₄) beklenen serum Mg²⁺ artışı: eGFR ≥ 90’da ~0,15 mg/dL, eGFR 30–89’da ~0,225 mg/dL, eGFR < 30’da ise ~0,285 mg/dL’dir. Ağır KBH (eGFR < 30) veya oligüride replasman dozu %50 azaltılır, tek seferde 1 ampulden (1,5 g) fazla yükleme yapılmaz ve her doz sonrası serum Mg²⁺, patella refleksi (DTR) ve solunum sayısı kontrol edilir.',
    },
    {
      number: 3,
      title: 'Üçlü Elektrolit Kilidini Çöz: K⁺ ve iCa²⁺ ile Eş Zamanlı (Ancak Ayrı Hattan!) Yönet',
      content:
        'Dirençli hipokalemi (ROMK kaçağı) veya dirençli hipokalsemide (PTH baskılanması) serum Mg²⁺ mutlaka ≥ 2,0 mg/dL hedeflenir. Ancak MgSO₄ ile kalsiyum tuzları, NaHCO₃ veya fosfat ASLA aynı damar yolundan verilmez (çökelme ve inaktivasyon riski!). Ayrıca MgSO₄ infüzyonundan hemen sonra değil, dokuya dağılımın dengelenmesi için infüzyon bitiminden 4–6 saat sonra (acil aritmi dışında) kontrol serum Mg²⁺ bakmak gerçek düzeyi yansıtır.',
    },
    {
      number: 4,
      title: 'Torsades de Pointes’te Serum Mg²⁺ Normal Olsa Bile 1. Basamak Tedavi 2 g IV MgSO₄’tır',
      content:
        'QTc uzaması (> 470–500 ms) ve polimorfik VT (Torsades de Pointes) geliştiğinde serum Mg²⁺ sonucu beklenmez ve normal olsa bile derhal 2 g MgSO₄ IV (1–2 dk’da; 5–15 dk sonra tekrarlanabilir) uygulanır (erken ard-depolarizasyonları L-tipi Ca²⁺ kanal modülasyonuyla hızla söndürür). Eş zamanlı K⁺ ≥ 4,0–4,5 mEq/L hedeflenir, QT uzatan ajanlar (ondansetron, droperidol, haloperidol, amiodaron!) kesilir ve tekrarlayan vakada overdrive pacing uygulanır.',
    },
    {
      number: 5,
      title: 'İntraoperatif MgSO₄ Altında NMB Potansiyalizasyonu: Kantitatif TOF ≥ 0,95 Zorunlu!',
      content:
        'İntraoperatif dönemde IV MgSO₄ replasmanı veya profilaksisi (ör. kardiyak cerrahi / KPB / feokromositoma / preeklampsi) yapılırken non-depolarizan kas gevşeticilerin (roküronyum, vekuronyum, atrakuryum) etkisi dramatik biçimde potansiyalize olur ve uzar. NMB dozları titre edilerek azaltılır, kantitatif TOF monitörizasyonu uygulanır ve TOF ≥ 0,95 doğrulanmadan ekstübe edilmez (Sugammadeks tam derlenme sağlar ancak aktif MgSO₄ infüzyonu sürüyorsa derlenme sonrası da kas gücü izlenir).',
    },
    {
      number: 6,
      title: 'Etiyoloji Ayrımı (FEMg) & Gizli İlaç Kaynakları (Uzun Süreli PPI, Takrolimus, Amfoterisin)',
      content:
        'Etiyoloji belirsizse Fraksiyonel Magnezyum Atılımı (FEMg) veya 24 saatlik idrar Mg²⁺ (< 10–30 mg/gün) böbrek dışı ve renal kaybı ayırır: FEMg < %2 ekstrarenal kaybı (diyare, malabsorpsiyon, alkolizm, refeeding, uzun süreli PPI [bağırsak TRPM6 kanalı blokajı!]), FEMg > %2–4 ise renal kaybı (loop/tiyazid diüretikler, aminoglikozid, sisplatin, amfoterisin B, takrolimus/siklosporin, kontrolsüz glukozüri, Gitelman/Bartter) gösterir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Serum Magnezyum Hedefi (Perioperatif)',
      direction: 'up',
      target: 'Genel ≥ 2,0 mg/dL (0,85 mmol/L) · Kardiyak / Uzun QT ≥ 2,0–2,2 mg/dL',
      rationale:
        'ROMK kanal kilidini ve PTH yanıtını restore eder; kardiyak/torasik cerrahide postoperatif atriyal fibrilasyon ve ventriküler aritmi insidansını azaltır.',
    },
    {
      parameter: 'Rutin IV İnfüzyon Hızı & KBH Güvenliği',
      direction: 'avoid_swing',
      target: '≥ 1,5–2 sa / TR Ampul (1,5 g) · eGFR < 30’da %50 Doz Azalt',
      rationale:
        'Hızlı rutin infüzyonda > %50 idrarla boşa atılır ve hipotansiyon gelişir; eGFR < 30’da birikimle DTR kaybı ve solunum depresyonu riski doğar.',
    },
    {
      parameter: 'Eşlikçi Elektrolitler (K⁺ ve iCa²⁺)',
      direction: 'up',
      target: 'K⁺ ≥ 4,0 mEq/L · iCa²⁺ ≥ 1,10 mmol/L (Ayrı Hattan)',
      rationale:
        'Hipomagnezemi, hipokalemi ve hipokalsemi üçlüsü QTc uzaması ve Torsades de Pointes riskini katlayarak artırır.',
    },
    {
      parameter: 'QTc & Hemodinami (İnfüzyon Sırasında)',
      direction: 'stable',
      target: 'QTc < 460 ms · OAB ≥ 65 mmHg · Bradikardiden Kaçın',
      rationale:
        'Hızlı MgSO₄ infüzyonu doğrudan arteriyoler vazodilatasyon ve bradikardi/hipotansiyon yapabilir; bradikardi ise uzun QTc’de Torsades’i başlatır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Rutin Hipomagnezemide Hızlı (15–30 dk) IV MgSO₄ İnfüzyonu',
        detail:
          'Böbreğin geri emilim eşiğini aşarak verilen magnezyumun > %50’sinin idrarla boşa atılmasına, şiddetli sıcak basmasına, vazodilatasyona ve hipotansiyona yol açar.',
        alternative: 'Rutin replasmanda 1 TR ampulü (1,5 g) ≥ 1,5–2 saatte yavaş IV ver (hızlı bolus yalnız Torsades/nöbette!).',
      },
      {
        agent: 'QT Uzatan Ek İlaçlar (Droperidol, Haloperidol, Yüksek Doz Ondansetron, Amiodaron, Makrolidler)',
        detail:
          'Hipomagnezemi (+ eşlik eden hipokalemi/hipokalsemi) zemininde erken ard-depolarizasyonları artırarak Torsades de Pointes’i tetikler.',
        alternative: 'PONV için Deksametazon + Propofol TIVA; Torsades gelişirse Amiodaron değil IV MgSO₄ 2 g + overdrive pacing.',
      },
      {
        agent: 'MgSO₄’ın Kalsiyum Solüsyonları, NaHCO₃ veya Fosfatla Aynı Damar Yolundan Verilmesi',
        detail:
          'Hat içi kimyasal uyumsuzluk ve çökelme (kalsiyum sülfat/karbonat, magnezyum fosfat) oluşturur.',
        alternative: 'MgSO₄’ı %0,9 NaCl veya %5 D içinde ayrı damar yolundan/lümenden uygula.',
      },
      {
        agent: 'Ağır KBH (eGFR < 30) veya Miyastenia Gravis Hastasında Kontrolsüz MgSO₄ Yüklemesi',
        detail:
          'Ağır KBH’de tam doz MgSO₄ hızla DTR kaybı, solunum felci ve AV bloğa ilerler; Miyastenia Gravis’te ise düşük doz MgSO₄ bile akut miyastenik solunum krizi tetikler!',
        alternative: 'eGFR < 30’da %50 doz azaltımı + DTR takibi; Miyastenia Gravis’te MgSO₄’tan kesinlikle kaçın (yalnız yaşamı tehdit eden Torsades’te mekanik ventilasyon altında!).',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Roküronyum, Vekuronyum, Atrakuryum — IV MgSO₄ Eşliğinde)',
        detail:
          'İntraoperatif IV MgSO₄ uygulaması presinaptik ACh salınımını azaltarak NDNMB etki başlangıcını hızlandırır ve süresini belirgin uzatır.',
        alternative: 'NMB dozlarını titre et, kantitatif TOF monitörizasyonu kullan ve TOF ≥ 0,95 (gerekirse Sugammadeks) doğrula.',
      },
      {
        agent: 'Digoksin Kullanan Hasta',
        detail:
          'Hipomagnezemi Na⁺/K⁺-ATPaz pompasını baskılayarak digoksinin miyokarda bağlanmasını artırır ve terapötik düzeyde bile ölümcül ventriküler aritmi/AV blok tetikler.',
        alternative: 'Digoksinli hastada preoperatif Mg²⁺ ≥ 2,0 mg/dL ve K⁺ ≥ 4,0 mEq/L hedefle.',
      },
      {
        agent: 'Volatil Anestezikler & Kalsiyum Kanal Blokerleri (IV MgSO₄ İnfüzyonu Sırasında)',
        detail:
          'MgSO₄ fizyolojik bir kalsiyum antagonisti olduğundan volatil ajanlar ve kalsiyum kanal blokerleriyle sinerjik vazodilatasyon ve hipotansiyon yapabilir.',
        alternative: 'Yavaş infüzyon hızı, yakın tansiyon takibi ve hazır vazopresör.',
      },
    ],
    preferred: [
      {
        agent: 'TR %15 Magnezyum Sülfat Ampul (1,5 g / 10 mL ≈ 12 mEq / 6 mmol) — Yavaş IV İnfüzyon',
        detail:
          '100 mL %0,9 NaCl veya %5 D içinde ampul başına ≥ 1,5–2 saatte yavaş IV uygulandığında yüksek doku tutulumu ve hemodinamik güvenlik sağlar.',
      },
      {
        agent: 'Acil Torsades de Pointes’te 2 g IV MgSO₄ Bolusu (1–2 dk)',
        detail:
          'Serum Mg²⁺ düzeyinden bağımsız olarak polimorfik VT’yi sonlandıran birinci basamak hayat kurtarıcı tedavidir.',
      },
      {
        agent: 'Oral Magnezyum Tuzları (Magnezyum Glisinat, Laktat, Sitrat — Kronik/Hafif Eksiklikte)',
        detail:
          'Hafif asemptomatik ve kronik (PPI/diüretik) eksiklikte magnezyum oksite kıyasla daha yüksek biyoyararlanım ve çok daha az ozmotik diyare sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Uzun Süreli Proton Pompa İnhibitörleri (Omeprazol, Pantoprazol, Esomeprazol)',
        action: 'individualize',
        actionLabel: 'Gözden Geçir · İnatçı Hipomagnezemide H₂ Blokere Geç',
        timing: 'Açıklanamayan dirençli hipomagnezemi/hipokalsemide hekimiyle değerlendirilir',
        rationale:
          'Bağırsak TRPM6 kanallarını inhibe ederek ciddi gastrointestinal magnezyum emilim bozukluğu yapar (FEMg < %2!).',
      },
      {
        drugClass: 'Loop / Tiyazid Diüretikler, Aminoglikozidler, Sisplatin, Amfoterisin B ve Takrolimus/Siklosporin',
        action: 'individualize',
        actionLabel: 'Seri Mg²⁺, K⁺ ve iCa²⁺ Takibi (Renal Kayıp)',
        timing: 'Perioperatif dönemde yoğun kullanılıyorsa günlük elektrolit izlemi',
        rationale:
          'Henle kulpu ve distal tübülde renal magnezyum geri emilimini bozarak dirençli hipomagnezemi (FEMg > %2–4) oluşturur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Ağır Hipomagnezemi (< 1,0–1,2 mg/dL), Semptomatik Tablo (Tetani, Nöbet), QTc Uzaması (> 470 ms) veya Refrakter ↓K⁺ / ↓Ca²⁺',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele',
      detail:
        'Torsades de Pointes, koroner vazospazm, digoksin toksisitesi ve eşlik eden ağır hipokalemi/hipokalsemi riski yüksektir; yavaş IV TR %15 MgSO₄ ile Mg²⁺ ≥ 2,0 mg/dL ve normal EKG sağlanmadan elektif vakaya alınmaz.',
    },
    {
      condition: 'Orta Hipomagnezemi (1,0–1,3 mg/dL) + Kardiyak / Majör Cerrahi, Digoksin veya Uzun QT',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce ≥ 2,0–2,2 mg/dL Hedefle',
      detail:
        'Kardiyak/torasik cerrahide postoperatif AF ve malign ventriküler aritmi riskini belirgin artırır; yavaş IV replasmanla optimize edilir.',
    },
    {
      condition: 'Hafif Asemptomatik Hipomagnezemi (1,4–1,6 mg/dL · Normal EKG · Normal K⁺/iCa²⁺ · Düşük Riskli Cerrahi)',
      decision: 'individualize',
      decisionLabel: 'Bireyselleştir (İntraop Yavaş Replasman & TOF)',
      detail:
        'Digoksin ve uzun QTc yoksa düşük riskli cerrahide QT-güvenli strateji ve gerekirse intraoperatif yavaş 1 ampul (1,5 g / 2 sa) MgSO₄ + kantitatif TOF ile ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Yüksek Riskli Zemin Taraması: Kronik alkolizm, ağır malnütrisyon/refeeding, kronik diyare/inflamatuvar bağırsak hastalığı/kısa bağırsak, kontrolsüz diyabet, uzun süreli PPI, loop/tiyazid diüretikler, aminoglikozid/sisplatin/amfoterisin B/takrolimus ve digoksin kullanımını mutlaka sorgula.',
        'Nöromusküler & Kardiyak Muayene: Tremor, kas krampları, fasikülasyon, hiperrefleksi, Chvostek/Trousseau pozitifliği, vertikal nistagmus, çarpıntı ve senkop öyküsünü değerlendir.',
      ],
      diagnosticsAndLabs: [
        'Zorunlu Üçlü Elektrolit Paneli & 12-Derivasyon EKG: Serum Mg²⁺, K⁺, doğrudan kan gazı iCa²⁺, PO₄³⁻ (refeeding/alkolizm!), kreatinin/eGFR (Mathews 2022 dozaj ve %50 KBH indirimi için!) ve 12-derivasyon EKG (QTc, PR, QRS, ventriküler ektopi).',
        'Etiyoloji Belirsizse İdrar FEMg: FEMg = (İdrar Mg × Serum Cr) / (0,7 × Serum Mg × İdrar Cr) × 100 → < %2 ekstrarenal/PPI kaybı, > %2–4 renal/ilaç kaybı.',
      ],
      optimizationAndConsults: [
        'Preoperatif Yavaş Replasman: Orta-ağır hipomagnezemide (< 1,3–1,4 mg/dL) TR %15 MgSO₄ ampul başına ≥ 1,5–2 saatte yavaş IV infüzyonla (eGFR < 30’da %50 azaltarak!) Mg²⁺ ≥ 2,0 mg/dL hedefle; eşlik eden K⁺ ve iCa²⁺’yı ayrı hatlardan eş zamanlı düzelt.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'QT-Güvenli & Aritmi-Koruyucu Teknik: Uzun QTc eşlik ediyorsa Propofol bazlı TIVA (QTc nötr) ve Deksametazon antiemezisi tercih edilir; kardiyak cerrahide (KPB) hemodilüsyon kaynaklı ani düşüşü önlemek için cerrahi/perfüzyon ekibiyle yavaş MgSO₄ profilaksisi koordine edilir.',
      ],
      monitoringAndAccess: [
        'Sürekli 5-Derivasyon EKG (QTc / Ektopi) & Ayrı İnfüzyon Hattı: DII + V5 izlemi ve defibrilatör erişimi sağlanır; intraoperatif MgSO₄ uygulanacaksa kalsiyum/NaHCO₃/fosfattan bağımsız damar yolu kullanılır.',
        'Kantitatif TOF Monitörizasyonu: İntraoperatif IV MgSO₄ uygulanan her hastada NDNMB potansiyalizasyonu nedeniyle indüksiyondan ekstübasyona dek kantitatif TOF (hedef ≥ 0,95) zorunludur.',
      ],
      airwayManagement: [
        'Stres-Koruyucu Entübasyon: Laringoskopide ani katekolamin deşarjı koroner vazospazmı ve eşlik eden K⁺/Mg²⁺ düşüşü üzerinden ventriküler aritmiyi tetikleyebileceğinden yeterli indüksiyon derinliği ve analjezi sağlanır.',
      ],
      inductionAndMaintenance: [
        'NMB Titrasyonu & Hemodinami: İntraoperatif MgSO₄ infüzyonu sürerken non-depolarizan NMB başlangıç/idame dozları azaltılır; hızlı MgSO₄ infüzyonunun volatillerle sinerjik hipotansiyon yapabileceği akılda tutularak infüzyon pompasıyla yavaş hız korunur.',
      ],
      ventilationFluidPosition: [
        'Normokapni & Elektrolit Koruma: Hiperventilasyondan (alkaloz → eşlik eden K⁺ ve iCa²⁺’yı daha da çökertir!) kaçınılır; normokapni (EtCO₂ 35–40 mmHg) ve normotermi (≥ 36,5 °C) korunur.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95 & Ritim Güvenliği: İntraoperatif MgSO₄ alan hastada ekstübasyon öncesi kantitatif TOF ≥ 0,95 (uygun vakada Sugammadeks) ve stabil sinüs ritmi/QTc doğrulanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Telemetri & Gecikmiş Kontrol Mg²⁺ (4–6 sa Sonra!): Ağır hipomagnezemi (< 1,0–1,2), uzun QTc/ektopi veya kardiyak cerrahi hastaları telemetride izlenir. IV MgSO₄ biter bitmez alınan kan yapay yüksek çıkacağından gerçek doku dengesini görmek için infüzyondan 4–6 saat sonra kontrol serum Mg²⁺ (ve K⁺/iCa²⁺) bakılır.',
      ],
      analgesiaStrategy: [
        'QT-Güvenli Multimodal Analjezi: Ağrı kaynaklı katekolamin deşarjı aritmi ve koroner vazospazmı tetikleyebileceğinden rejyonal blok ve parasetamol ön planda tutulur; QT uzatan adjuvan/antiemetiklerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        '3–5 Günlük Depo Tamamlama & Oral Geçiş: Hücre içi magnezyum depolarının dolması günler alır; akut faz sonrası (özellikle alkolizm, refeeding ve KPB’de) 3–5 gün boyunca oral (glisinat/laktat/sitrat) veya bölünmüş yavaş IV idame sürdürülür. Kronik PPI, diüretik ve nefrotoksik ilaçlar gözden geçirilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hypomagnesemia-tr-mathews-dosing',
      title: 'TR %15 MgSO₄ Ampul Dozajı, Mathews 2022 eGFR Katsayıları & Yavaş İnfüzyon',
      badge: 'TR Doz & eGFR',
      tone: 'amber',
      items: [
        'TR Standart Ampul: 1 ampul = 10 mL %15 MgSO₄ = 1,5 g (1.500 mg) MgSO₄ ≈ 12,16 mEq ≈ 6,08 mmol elementel Mg²⁺. (Birim dönüşümü: 1 mmol/L = 2,43 mg/dL = 2 mEq/L · 1 mEq/L = 1,22 mg/dL).',
        'Mathews et al. (2022) Beklenen Serum Artışı / 1 TR Ampul (1,5 g): Normal böbrek (eGFR ≥ 90) → +0,15 mg/dL · Hafif-Orta KBH (eGFR 30–89) → +0,225 mg/dL · Ağır KBH (eGFR < 30) → +0,285 mg/dL (dozu %50 azalt, DTR ve solunum izle!).',
        'Rutin vs Acil Hız Kuralı: Rutin hipomagnezemide ampul başına ≥ 1,5–2 saat yavaş IV (100 mL %0,9 SF veya %5 D içinde — hızlı 15–30 dk infüzyonda > %50 böbrekten boşa atılır!). Yalnızca Torsades de Pointes’te 2 g IV (1–2 dk), ağır hipomagnezemik nöbet/tetanide 1,5–2 g (5–15 dk) hızlı uygulanır.',
        'Kontrol Zamanlaması: Doku dağılımı yavaş olduğundan rutin infüzyon bitiminden 4–6 saat sonra kontrol serum Mg²⁺ bakılır (hemen alınan örnek geçici yüksek görünür).',
      ],
      note: 'eGFR katmanına, taşıyıcı torba hacmine ve periferik/SVK yoluna göre otomatik TR ampul hesabı için aşağıdaki Magnezyum Sülfat Hesaplayıcısını kullanabilirsiniz.',
    },
    {
      id: 'hypomagnesemia-femg-triple-lock',
      title: 'Etiyoloji Ayrımı (FEMg), Gizli İlaçlar & Üçlü Elektrolit Kilidi (Mg²⁺ – K⁺ – Ca²⁺)',
      badge: 'Tanı & Fizyoloji',
      tone: 'indigo',
      items: [
        'FEMg < %2 (Böbrek Koruyor — Ekstrarenal Kayıp): Kronik diyare/fistül/malabsorpsiyon, kronik alkolizm, ağır malnütrisyon & refeeding sendromu, uzun süreli PPI kullanımı (bağırsak TRPM6 kanalı blokajı!), Aç Kemik Sendromu, akut pankreatit.',
        'FEMg > %2–4 (Uygunsuz Renal Kayıp): Loop ve tiyazid diüretikler, aminoglikozidler, sisplatin, amfoterisin B, kalsinörin inhibitörleri (takrolimus/siklosporin), kontrolsüz diyabet/glukozüri, Gitelman/Bartter sendromları ve ABH poliürik iyileşme fazı.',
        'Üçlü Elektrolit Kilidi: Mg²⁺ < 2,0 mg/dL → (1) Distal ROMK kanalları kapanamaz = KCl’ye dirençli hipokalemi; (2) Paratiroid PTH salınımı ve hedef organ yanıtı baskılanır = Ca²⁺’ya dirençli hipokalsemi; (3) Üçlü eksiklik QTc uzaması ve Torsades de Pointes riskini katlar!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Hipomagnezemik Torsades de Pointes, Nöbet/Tetani & Koroner Vazospazm Krizi',
    subtitle:
      'Serum Mg²⁺ normal olsa dahi 1. basamak 2 g IV MgSO₄ gerektiren polimorfik VT/VF ve ağır nöromusküler kriz yönetimi',
    triggers: [
      'Ağır hipomagnezemi (< 1,0 mg/dL) + hipokalemi/hipokalsemi zemininde QT uzatan ilaçlar veya bradikardi',
      'Kardiyopulmoner baypas (KPB) çıkışı, kronik alkolizm veya refeeding sendromunda ani elektrolit çöküşü',
      'Digoksin kullanan hastada fark edilmeyen hipomagnezemi',
    ],
    recognition: [
      'Kardiyak: Uzamış QTc (> 500 ms), R-on-T PVC’ler, dönen eksenli polimorfik VT (Torsades de Pointes), VF, refrakter koroner vazospazm (ST elevasyonu) veya digoksin aritmisi',
      'Nörolojik: Jeneralize tonik-klonik nöbet, karpopedal spazm, laringospazm, vertikal nistagmus veya deliryum',
    ],
    immediateSteps: [
      '1. TORSADES DE POINTES / NABIZSIZ VT-VF İSE: Hemodinami bozuk veya nabızsızsa DERHAL senkronize olmayan defibrilasyon + KPR uygula! Eş zamanlı (serum Mg²⁺ sonucunu beklemeden!) 2 g MgSO₄ IV (1–2 dk’da; TR stok ~1,3 ampul %15 MgSO₄) uygula; yanıt yoksa 5–15 dk sonra 2 g tekrarla!',
      '2. EŞLİKÇİ TETİKLEYİCİLERİ KES & K⁺/Ca²⁺ DÜZELT: Tüm QT uzatan ajanları durdur (Amiodaron KULLANMA!), normokapni sağla, K⁺ ≥ 4,0–4,5 mEq/L ve iCa²⁺ ≥ 1,10 mmol/L (ayrı hattan!) hedefle; tekrarlayan duraklama bağımlı (pause-dependent) Torsades’te overdrive pacing (90–110/dk) veya izoproterenol uygula!',
      '3. HİPOMAGNEZEMİK NÖBET / TETANİ / İYATROJENİK TOKSİSİTE: Ağır nöbet veya tetanide 1,5–2 g MgSO₄ 5–15 dk IV verip ardından yavaş idameye (0,5–1 g/sa) geç ve hava yolunu koru. Aşırı hızlı MgSO₄ sonrası DTR kaybı/solunum depresyonu/hipotansiyon gelişirse MgSO₄’ı derhal kes ve fizyolojik antidot olarak 1–2 ampul TR %10 Kalsiyum IV (5–10 dk) uygula!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Anestezi Acilleri: Malign Aritmiler & Torsades Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Üçlü elektrolit paneli (Mg²⁺, K⁺, doğrudan kan gazı iCa²⁺), eGFR ve 12-derivasyon EKG (QTc!) kontrol edildi',
    'Elektif erteleme eşiği doğrulandı (< 1,0–1,2 mg/dL, semptomatik, QTc > 470 ms veya dirençli ↓K⁺/↓Ca²⁺ = ertele; kardiyak/majör hedef ≥ 2,0–2,2)',
    'Rutin IV TR %15 MgSO₄ hızı ≥ 1,5–2 sa/ampul olarak ayarlandı; ağır KBH’de (eGFR < 30) doz %50 azaltıldı ve DTR takibi planlandı',
    'MgSO₄ için kalsiyum, NaHCO₃ ve fosfattan bağımsız damar yolu ayrıldı; QT uzatan ajanlar dışlandı',
    'İntraoperatif IV MgSO₄ altında NDNMB dozları titre edildi ve ekstübasyon öncesi kantitatif TOF ≥ 0,95 doğrulandı',
    'İnfüzyon bitiminden 4–6 saat sonra kontrol Mg²⁺ ve kronik/alkol/PPI/refeeding olgularında 3–5 günlük depo tamamlama planlandı',
  ],
  contextualLinks: [
    {
      label: 'Magnezyum Sülfat Replasman Hesaplayıcısı (TR %15 Ampul · Mathews 2022 · eGFR)',
      href: '#tedavi=magnesium',
      badge: 'Hesaplayıcı',
    },
    {
      label: 'Hipermagnezemi (Zıt Spektrum · Obstetrik MgSO₄ Toksisitesi, DTR Kaybı & IV Ca²⁺ Antidotu)',
      href: '#arac=comorbidities&sub=hypermagnesemia',
      badge: 'Renal',
    },
    {
      label: 'Hipokalemi (ROMK Kanalı–Magnezyum Kilidi & Dirençli Hipokalemi)',
      href: '#arac=comorbidities&sub=hypokalemia',
      badge: 'Renal',
    },
    {
      label: 'Hipokalsemi (Fonksiyonel Hipoparatiroidizm & Yavaş MgSO₄ Gerekliliği)',
      href: '#arac=comorbidities&sub=hypocalcemia',
      badge: 'Renal',
    },
    {
      label: 'Malign Aritmiler Kriz Protokolü (Torsades de Pointes · 2 g IV MgSO₄ İlk Basamak)',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil',
    },
    {
      label: 'Uzun QT Sendromu (QTc > 500 ms · Torsades Koruması)',
      href: '#arac=comorbidities&sub=long-qt-syndrome',
      badge: 'Aritmi',
    },
    {
      label: 'Ağır Malnütrisyon & Yeme Bozuklukları (Refeeding Sendromu Mg²⁺ / PO₄³⁻ / K⁺ Çöküşü)',
      href: '#arac=comorbidities&sub=malnutrition-and-eating-disorders',
      badge: 'Özel Pop.',
    },
    {
      label: 'Alkol İlişkili Karaciğer Hastalığı (Kronik Alkolizmde Derin Hücre İçi Mg²⁺ Açığı)',
      href: '#arac=comorbidities&sub=alcohol-associated-liver-disease',
      badge: 'Hepatobilier',
    },
    {
      label: 'Potasyum Replasman Hesaplayıcısı (Eş Zamanlı K⁺ ve Mg²⁺ Düzeltmesi)',
      href: '#tedavi=potassium',
      badge: 'Hesaplayıcı',
    },
    {
      label: 'Roküronyum & Sugammadeks (IV MgSO₄ Altında NMB Potansiyalizasyonu & TOF ≥ 0,95)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Yatak Başı AKG & Elektrolit Analizi (Eş Zamanlı K⁺ · iCa²⁺ · pH Kontrolü)',
      href: '#arac=abg',
      badge: 'AKG',
    },
  ],
  references: [
    {
      citation:
        'Mathews M, et al. Serum magnesium response to intravenous magnesium sulfate replacement stratified by renal function (eGFR). Pharmacotherapy / J Crit Care. 2022.',
      type: 'trial',
      note: 'Normal böbrek, orta KBH ve ağır KBH (eGFR < 30) alt gruplarında gram başına beklenen serum Mg²⁺ artışı ve KBH’de doz azaltımı gerekliliği.',
    },
    {
      citation:
        'Agus ZS. Mechanisms and causes of hypomagnesemia. Curr Opin Nephrol Hypertens. 2016;25(4):301–307 & Pham PC, et al. Hypomagnesemia: a clinical perspective. Int J Nephrol Renovasc Dis. 2014;7:219–230.',
      type: 'textbook',
      note: 'FEMg ayırıcı tanısı, PPI (TRPM6) ve nefrotoksik ilaç kaynaklı hipomagnezemi, ROMK hipokalemi ve fonksiyonel hipoparatiroidizm mekanizmaları.',
    },
    {
      citation:
        'AHA / ERC Adult Advanced Life Support Guidelines (Torsades de Pointes & Cardiac Arrest) & Marino PL. Marino’s The ICU Book (5th Ed.) — Calcium and Magnesium.',
      type: 'guideline',
      note: 'Torsades de Pointes’te 2 g IV MgSO₄ birinci basamak protokolü, yavaş rutin infüzyonla renal kaybın önlenmesi ve 4–6 saat sonra kontrol ölçüm ilkesi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Fluid, Electrolyte, and Acid-Base Disorders & Herroeder S, et al. Magnesium — essentials for anesthesiologists. Anesthesiology. 2011;114(4):971–993.',
      type: 'textbook',
      note: 'Perioperatif hipomagnezemi erteleme eşikleri, KPB’de Mg²⁺ düşüşü, digoksin/koroner vazospazm etkileşimi ve IV MgSO₄ altında NDNMB potansiyalizasyonu.',
    },
  ],
};
