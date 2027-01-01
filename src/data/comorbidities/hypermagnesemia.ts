import { ComorbidityDefinition } from '../../types/comorbidities';

export const hypermagnesemia: ComorbidityDefinition = {
  id: 'hypermagnesemia',
  name: 'Hipermagnezemi (Obstetrik MgSO₄ Toksisitesi, KBH, NMB Potansiyalizasyonu & IV Ca²⁺ Antidotu)',
  englishName: 'Hypermagnesemia',
  shortCode: 'Hipermagnezemi · DTR & Ca²⁺',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['norolojik_noromuskuler', 'kardiyovaskuler', 'ozel_populasyon'],
  aliases: [
    'Hypermagnesemia',
    'Hipermagnezemi',
    'Yüksek Magnezyum',
    'Magnezyum Toksisitesi',
    'MgSO4 Toksisitesi',
    'Preeklampsi Magnezyum',
    'Eklampsi Magnezyum',
    'DTR Kaybı',
    'Patella Refleksi Kaybı',
    'Magnezi Kalsine',
    'Uterin Atoni',
    'NMB Potansiyalizasyonu',
    'Kalsiyum Antidotu',
  ],
  tags: [
    {
      label: 'DTR Kaybı: 8,5–12 mg/dL (7–10 mEq/L) · Apne / AV Blok: 12–18 · Asistoli: > 18 mg/dL (Birim Karıştırma!)',
      tone: 'rose',
    },
    {
      label: 'Kesin Antidot (1–3 dk): Tüm Mg²⁺’yı Kes + Derhal 1–2 Ampul TR %10 Kalsiyum (Arrestte 3 / CaCl₂) IV!',
      tone: 'amber',
    },
    {
      label: 'NDNMB 2–3× Uzar (İndüksiyon %30–50 ↓ · Kantitatif TOF ≥ 0,95!) · Miyastenia Gravis’te MgSO₄ MUTLAK YASAK!',
      tone: 'indigo',
    },
    {
      label: 'Obstetrik (Saatlik DTR · SS ≥ 12 · İdrar ≥ 30 mL/sa · Uterin Atoni!) · KBH/Oligüride Acil Hemodiyaliz!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'ACOG Preeclampsia / MgSO₄ · KDIGO · Marino ICU · Stoelting’s 8e',
  summary:
    'Serum magnezyumunun > 2,4–2,5 mg/dL (> 1,00 mmol/L) olmasıyla tanımlanan hipermagnezemi, pratikte neredeyse daima iki senaryoda gelişir: preeklampsi/eklampside MgSO₄ infüzyonu altındaki oligürik gebe veya magnezyum içeren laksatif/antasit/lavman kullanan ileri KBH hastası. Doğal bir kalsiyum kanal blokeri olarak presinaptik ACh salınımını ve kardiyak iletiyi baskıladığından non-depolarizan kas gevşeticileri 2–3 kat uzatır, derin vazoplejik hipotansiyon ve uterin atoni yapar, toksik düzeylerde ise patella DTR kaybından solunum felcine, tam AV bloğa ve asistoliye ilerler; acil antidotu derhal IV Kalsiyum, oligüri/KBH’de kesin çözümü acil hemodiyalizdir.',
  redFlagBanner: {
    title: 'Hipermagnezemide 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Birim karışıklığı uyarısı ve doz-bağımlı klinik toksisite merdiveni: Laboratuvar birimini mutlaka kontrol et (1 mmol/L = 2,43 mg/dL = 2 mEq/L)! Obstetrik terapötik aralık 4,8–8,4 mg/dL (2,0–3,5 mmol/L · 4–7 mEq/L)’dir; 8,5–12,0 mg/dL (7–10 mEq/L) patella DTR kaybı (ilk kritik klinik alarm!) + PR/QRS uzaması + hipotansiyon, 12,0–18,0 mg/dL (10–15 mEq/L) solunum depresyonu/diyafram felci/tam AV blok, > 18,0 mg/dL (> 15 mEq/L) kardiyak arrest (asistoli) yapar. 2) En sık 2 neden ve Miyastenia Gravis mutlak yasağı: Preeklampsi/eklampside MgSO₄ infüzyonu sırasında oligüri (< 30 mL/sa veya < 100 mL/4 sa) ya da pompa hatası ve ileri KBH’de (eGFR < 30) magnezyum içeren laksatif/antasit/lavman (Magnezi Kalsine, Mg-hidroksit/sitrat) olguların > %90’ını oluşturur. Miyastenia Gravis hastasında MgSO₄ düşük dozda bile akut solunum felci tetikler — MUTLAK KONTRENDİKEDİR! 3) Non-depolarizan NMB’lerde dramatik potansiyalizasyon (2–3× uzama!): Obstetrik terapötik düzeylerde (4,8–8,4 mg/dL) bile presinaptik Ca²⁺ kanal blokajıyla ACh salınımı azalır → Roküronyum/Vekuronyum/Atrakuryum etki süresi 2–3 kat uzar; indüksiyon dozunu %30–50 azalt, idameyi yalnız kantitatif TOF ile ver ve TOF ≥ 0,95 doğrulanmadan ekstübe etme (Süksinilkolin öncesi asla defasikülasyon dozu verme!). 4) Kesin fizyolojik antidot — derhal IV Kalsiyum ve eliminasyon: DTR kaybı, solunum depresyonu, ileri AV blok veya vazoplejik şokta tüm Mg²⁺ kaynaklarını anında kes ve 1–2 ampul TR %10 Kalsiyum (100–200 mg elementel Ca; arrest/şokta 3 ampul veya SVK %10 CaCl₂ 10 mL) 5–10 dk yavaş IV uygula (1–3 dk’da etki eder, 30–60 dk sonra tekrarlanabilir). Kalıcı eliminasyon: normal böbrekte %0,9 NaCl + Furosemid; oligüri/anüri/KBH veya ağır toksisitede Acil Hemodiyaliz / CRRT! 5) Hemodinamik, obstetrik ve elektif cerrahi eşiği: Volatil MAC ihtiyacını azaltır, indüksiyon/nöroaksiyel blokajda derin vazoplejik hipotansiyon yapar, obstetrikte uterin atoni/postpartum kanama ve neonatal hipotoni riskini artırır, CaSR uyarımıyla fonksiyonel hipokalsemi yapabilir; semptomatik hipermagnezemi, DTR kaybı, iletim bloğu veya obstetrik dışı Mg²⁺ > 3,5–4,0 mg/dL (> 1,5 mmol/L) elektif cerrahiyi erteler.',
  },
  cockpitHighlights: [
    {
      label: 'Klinik Toksisite Merdiveni',
      value: 'DTR Kaybı 8,5–12 · Apne > 12',
      detail: 'Normal 1,7–2,4 · Obstetrik terapötik 4,8–8,4 mg/dL (4–7 mEq/L) · > 18 mg/dL (> 15 mEq/L) = Asistoli!',
      tone: 'rose',
    },
    {
      label: 'Acil Antidot (1–3 dk)',
      value: 'Mg²⁺ Kes + IV Kalsiyum!',
      detail: '1–2 ampul TR %10 Ca (arrestte 3 / SVK CaCl₂ 10 mL) 5–10 dk IV · KBH/oligüri/ağırda Acil Hemodiyaliz!',
      tone: 'amber',
    },
    {
      label: 'NMB & Miyastenia Yasağı',
      value: 'NDNMB 2–3× Uzar · TOF ≥ 0,95',
      detail: 'İndüksiyon NDNMB %30–50 ↓ · Defasikülasyon ✕ · Miyastenia Gravis’te MgSO₄ MUTLAK YASAK!',
      tone: 'indigo',
    },
    {
      label: 'Obstetrik & Hemodinami',
      value: 'DTR · SS ≥ 12 · İdrar ≥ 30',
      detail: 'Derin vazopleji (indüksiyon/spinal!) · Uterin atoni / PPK · Neonatal hipotoni · Kalsiyum kanal blokeri dikkat!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Doğal Kalsiyum Kanal Blokeri & Nöromusküler Kavşak Blokajı: Magnezyum tüm voltaj-kapılı kalsiyum kanallarında kalsiyumun doğrudan fizyolojik antagonistidir. Ekstraselüler Mg²⁺ yükseldiğinde nöromusküler bileşkede presinaptik Ca²⁺ girişi engellenerek asetilkolin (ACh) salınımı keskin biçimde azalır ve motor son plağın ACh duyarlılığı düşer. Sonuçta derin tendon refleksleri (patella DTR) kaybolur, jeneralize flaksid güçsüzlük ve diyafram paralizisi (apne) gelişir; ayrıca tüm non-depolarizan kas gevşeticilerin (roküronyum, vekuronyum, atrakuryum) etkisi obstetrik terapötik düzeylerde (4,8–8,4 mg/dL) bile 2–3 kat uzar.',
    'Kardiyovasküler Vazopleji & İleti Sistemi Depresyonu: Vasküler düz kasta Ca²⁺ girişinin engellenmesi ve sempatik ganglionlardan katekolamin salınımının baskılanması derin arteriyoler vazodilatasyon ve vazoplejik hipotansiyon (özellikle anestezi indüksiyonu ve nöroaksiyel blokajla sinerjik!) yaratır. Miyokard ileti sisteminde SA/AV düğüm baskılanması PR uzaması, QRS genişlemesi, QT uzaması, bradikardi, ileri/tam AV blok ve > 18 mg/dL (> 15 mEq/L) düzeylerinde diyastolik kardiyak arreste (asistoli) ilerler.',
    'Obstetrik & Endokrin Etkiler (Uterin Atoni · Neonatal Hipotoni · Fonksiyonel Hipokalsemi): Preeklampsi/eklampsi nedeniyle MgSO₄ (4–6 g yükleme + 1–2 g/sa idame) alan gebede böbrek perfüzyonu bozulup idrar çıkışı < 30 mL/sa altına indiğinde saatler içinde toksik düzeylere çıkılır. Yüksek Mg²⁺ myometriyum düz kasını gevşeterek uterin atoni ve postpartum kanama (PPK) riskini artırır, plasentadan geçerek yenidoğanda hipotoni/apne yapar ve paratiroid bezindeki CaSR reseptörünü uyararak PTH salınımını baskılayıp fonksiyonel hipokalsemi oluşturabilir.',
    'Birim Karmaşası & Böbrek Klirens Bağımlılığı: Normal böbrekler günlük yüksek magnezyum yükünü hızla atabildiğinden, böbrek fonksiyonu normal olan bir erişkinde iyatrojenik IV yükleme (obstetrik MgSO₄, pompa hatası) dışında ağır hipermagnezemi nadirdir. Buna karşın eGFR < 30 mL/dk hastasında tek bir magnezyum içerikli laksatif, antasit (Magnezi Kalsine) veya lavman bile saatler içinde ölümcül toksisite yaratabilir. Laboratuvar raporlarında mg/dL, mmol/L ve mEq/L birimlerinin birbirine karıştırılması (1 mmol/L = 2,43 mg/dL = 2 mEq/L) klinik izlemde kritik hatalara yol açar.',
  ],
  severityClassification: {
    title: 'Hipermagnezemi Doz-Bağımlı Klinik Toksisite Merdiveni (3 Birimli) & Anestezi Kararı',
    rows: [
      {
        stage: 'Evre 1 — Hafif (2,5–4,8 mg/dL · 1,0–2,0 mmol/L · 2–4 mEq/L)',
        criteria:
          'Çoğunlukla asemptomatik; flushing, sıcak basması, hafif bulantı, hafif vazodilatasyon.',
        anestheticImplication:
          'OBSTETRİK DIŞI > 3,5–4,0’TE KAYNAĞI KES & DEĞERLENDİR. KBH’de laksatif/antasit kaynağı durdurulmadan elektif majör cerrahi planlanmaz; NMB TOF ile izlenir.',
      },
      {
        stage: 'Evre 2 — Obstetrik Terapötik / Orta (4,8–8,4 mg/dL · 2,0–3,5 mmol/L · 4–7 mEq/L)',
        criteria:
          'Preeklampsi/eklampsi hedef aralığı; DTR korunmuş, hafif sedasyon, vazodilatasyon, uterin atoni eğilimi.',
        anestheticImplication:
          'OBSTETRİK ACİL/SEZARYENDE İLERLE (NDNMB %30–50 ↓!). Saatlik DTR + SS ≥ 12/dk + idrar ≥ 30 mL/sa zorunlu; kantitatif TOF ≥ 0,95, uterotonik ve vazopresör hazır! Obstetrik dışı elektif cerrahi ertelenir.',
      },
      {
        stage: 'Evre 3 — Toksik / DTR Kaybı (8,5–12,0 mg/dL · 3,5–5,0 mmol/L · 7–10 mEq/L)',
        criteria:
          'Patella DTR kaybı (ilk kritik klinik alarm!), yaygın kas güçsüzlüğü, uyuklama, PR/QRS/QT uzaması, bradikardi, belirgin hipotansiyon.',
        anestheticImplication:
          'ACİL TEDAVİ! Tüm Mg²⁺ infüzyonlarını DERHAL kes; semptomatik/EKG değişikliğinde 1–2 ampul TR %10 Kalsiyum IV (5–10 dk), normal böbrekte %0,9 NaCl + Furosemid, KBH/oligüride HD hazırlığı.',
      },
      {
        stage: 'Evre 4 — Yaşamı Tehdit Eden Toksisite (12,0–18,0 → > 18,0 mg/dL · 5,0–7,5+ mmol/L · 10–15+ mEq/L)',
        criteria:
          'Diyafram felci / solunum depresyonu / apne, koma, ileri/tam AV blok, vazoplejik şok; > 18 mg/dL (> 15 mEq/L) = kardiyak arrest (asistoli).',
        anestheticImplication:
          'HAYATİ ACİL! Derhal entübasyon + mekanik ventilasyon + 2–3 ampul TR %10 Kalsiyum (veya SVK %10 CaCl₂ 10 mL) IV + vazopresör/pacing + ACİL HEMODİYALİZ / CRRT!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'DTR Kaybı (8,5–12 mg/dL) = İlk Kritik Alarm; Birimleri (mg/dL · mmol/L · mEq/L) Asla Karıştırma!',
      content:
        'Obstetrik MgSO₄ infüzyonu alan her gebede saatlik patella DTR, solunum sayısı (≥ 12–14/dk) ve idrar çıkışı (≥ 30 mL/sa veya ≥ 100 mL/4 sa) izlenir; DTR’nin kaybolması solunum depresyonunun hemen öncesindeki son klinik uyarıdır ve MgSO₄’ın derhal durdurulmasını gerektirir. Laboratuvar sonuçlarını yorumlarken dönüşümü doğrula: 1 mmol/L = 2,43 mg/dL = 2 mEq/L (ör. 4 mmol/L zararsız değil, 9,7 mg/dL / 8 mEq/L toksik düzeydir!).',
    },
    {
      number: 2,
      title: 'Acil Fizyolojik Antidot: Derhal IV Kalsiyum (1–3 dk Etki) — KBH/Oligüride Acil Hemodiyaliz!',
      content:
        'DTR kaybıyla birlikte solunum depresyonu, ileri AV blok, derin hipotansiyon veya arrest geliştiğinde tüm Mg²⁺ kaynakları anında kesilir ve derhal 1–2 ampul TR %10 Kalsiyum (100–200 mg elementel Ca; şok/arrestte 3 ampul veya SVK %10 CaCl₂ 10 mL) 5–10 dk yavaş IV (EKG altında!) uygulanır. IV Kalsiyum 1–3 dakikada solunum ve kardiyak iletiyi geçici olarak geri çevirir ancak serum Mg²⁺’yı düşürmez (30–60 dk sonra tekrarlanabilir!). Kalıcı eliminasyon: normal böbrekte %0,9 NaCl + Furosemid; oligüri, anüri, KBH (eGFR < 30) veya > 12–15 mg/dL ağır toksisitede tek kesin çözüm Acil Hemodiyaliz / CRRT’dir.',
    },
    {
      number: 3,
      title: 'Non-Depolarizan NMB 2–3 Kat Uzar: İndüksiyonu %30–50 Azalt & Kantitatif TOF ≥ 0,95 Doğrula!',
      content:
        'Obstetrik terapötik MgSO₄ (4,8–8,4 mg/dL) alan sezaryen hastasında bile Roküronyum, Vekuronyum ve Atrakuryum etki süresi 2–3 kat uzar. Non-depolarizan NMB indüksiyon dozu %30–50 azaltılır (veya entübasyon sonrası idame yalnız kantitatif TOF yanıtına göre verilir) ve TOF ≥ 0,95 doğrulanmadan ekstübasyon yapılmaz. Sugammadeks hızlı ve tam derlenme sağlar, ancak aktif MgSO₄ infüzyonu sürerken ekstübasyon sonrası kas gücü ve solunum yine yakından izlenir. Süksinilkolin RSI’da normal dozda etkilidir (fasikülasyonu azalır) ancak öncesinde ASLA defasikülasyon dozu verilmez!',
    },
    {
      number: 4,
      title: 'Miyastenia Gravis’te MgSO₄ Mutlak Yasaktır; Kalsiyum Kanal Blokerleriyle Sinerjiye Dikkat!',
      content:
        'Miyastenia Gravis ve Lambert-Eaton miyastenik sendromunda MgSO₄ terapötik/düşük dozlarda dahi akut solunum felci ve miyastenik kriz tetiklediğinden MUTLAK KONTRENDİKEDİR (preeklamptik MG hastasında nöbet profilaksisi için alternatif antikonvülzan [ör. Levetirasetam] değerlendirilir). Ayrıca preeklampside oral/IV kalsiyum kanal blokerleri (Nifedipin, Nikardipin, Diltiazem) MgSO₄ ile sinerjik derin hipotansiyon, AV blok ve artmış nöromusküler blokaj yapabileceğinden kan basıncı ve DTR/TOF çok yakından izlenir.',
    },
    {
      number: 5,
      title: 'Anestezik Vazopleji, Azalmış MAC, Uterin Atoni ve Neonatal Hipotoni Hazırlığı',
      content:
        'Hipermagnezemi santral depresyonla inhalasyon MAC ihtiyacını azaltır, indüksiyon (Propofol) ve nöroaksiyel blokajda derin vazoplejik hipotansiyon yapar (Noradrenalin/Fenilefrin infüzyonu hazır tutulur!). Sezaryende MgSO₄ myometriyumu gevşettiği için uterin atoni ve postpartum kanama (PPK) riski artar — Oksitosin yanında 2. basamak uterotonikler (Karbetosin, Metilergonovin [hipertansiyon/preeklampside ✕!], Misoprostol, Traneksamik asit) hazır bulundurulur ve pediatri ekibi neonatal hipotoni/apne açısından bilgilendirilir.',
    },
    {
      number: 6,
      title: 'KBH Hastasında Gizli Laksatif/Antasit Kaynaklarını ve Fonksiyonel Hipokalsemiyi Tara',
      content:
        'Açıklanamayan letarji, kas güçsüzlüğü, bradikardi veya dirençli hipotansiyonla gelen her KBH/SDBY veya yaşlı hastada serum Mg²⁺ bakılmalı; reçetesiz magnezyum içeren antasit, laksatif (Magnezi Kalsine), bağırsak hazırlığı veya lavman kullanımı sorgulanmalıdır. Yüksek Mg²⁺ paratiroid CaSR üzerinden PTH’yı baskılayıp eşlik eden hipokalsemi yapabileceğinden kan gazı iCa²⁺ da mutlaka izlenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Serum Magnezyum Hedefi',
      direction: 'down',
      target: 'Obstetrik Dışı < 2,5–3,5 mg/dL · Obstetrik Terapötik 4,8–8,4 mg/dL (4–7 mEq/L)',
      rationale:
        '> 8,5 mg/dL (7 mEq/L) DTR kaybı ve ileti bloğu, > 12 mg/dL solunum felci, > 18 mg/dL kardiyak arrest riskidir.',
    },
    {
      parameter: 'Obstetrik Güvenlik Triadı (Saatlik)',
      direction: 'stable',
      target: 'Patella DTR (+) · Solunum Sayısı ≥ 12–14/dk · İdrar ≥ 30 mL/sa',
      rationale:
        'Oligüri (< 30 mL/sa) Mg²⁺ klirensini durdurur; DTR kaybı solunum depresyonu ve arrestten önceki en erken klinik alarmdır.',
    },
    {
      parameter: 'İndüksiyon / Nöroaksiyel Kan Basıncı',
      direction: 'stable',
      target: 'OAB ≥ 65 mmHg (Preeklampside Hedef KB’ye Göre Kontrollü Vazopresör)',
      rationale:
        'MgSO₄’ın doğrudan vazodilatör ve sempatik blokaj etkisi anestezi indüksiyonu veya spinal anestezide derin hipotansiyon yaratır.',
    },
    {
      parameter: 'EKG İletim & İyonize Kalsiyum',
      direction: 'stable',
      target: 'Normal PR / QRS · KH ≥ 60/dk · iCa²⁺ ≥ 1,10 mmol/L',
      rationale:
        'PR/QRS uzaması ve bradikardi toksisite progresyonudur; yüksek Mg²⁺ CaSR üzerinden eşlik eden fonksiyonel hipokalsemi yapabilir.',
    },
    {
      parameter: 'Nöromusküler Derlenme (TOF)',
      direction: 'up',
      target: 'Kantitatif TOF ≥ 0,95 (Ekstübasyon Sonrası Rekürarizasyon İzlemi)',
      rationale:
        'NDNMB etki süresi 2–3 kat uzar; aktif MgSO₄ infüzyonu sürüyorsa ekstübasyon sonrası dahi solunum ve kas gücü yakından takip edilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'KBH (eGFR < 30) veya Oligürik Hastada Magnezyum İçeren Laksatif, Antasit ve Lavmanlar',
        detail:
          'Magnezi Kalsine, magnezyum hidroksit, magnezyum sitrat ve Mg içeren bağırsak hazırlıkları böbrekten atılamadığı için saatler içinde koma, apne ve kardiyak arreste yol açar.',
        alternative: 'KBH’de magnezyumsuz laksatifler (laktüloz, PEG) ve PPI/alüminyumsuz mide koruyucular seçilir.',
      },
      {
        agent: 'Miyastenia Gravis veya Lambert-Eaton Hastasında MgSO₄ Uygulaması',
        detail:
          'Presinaptik ACh salınımını daha da bloke ederek düşük/terapötik dozlarda dahi akut solunum felci ve miyastenik kriz tetikler.',
        alternative: 'Preeklamptik MG hastasında nöbet profilaksisi için nöroloji/obstetri ile alternatif antikonvülzan (ör. Levetirasetam) planla.',
      },
      {
        agent: 'Tam Doz Non-Depolarizan NMB, Defasikülasyon Dozu ve TOF’suz Ekstübasyon',
        detail:
          'Hipermagnezemide NDNMB bloğu 2–3 kat uzar; Süksinilkolin öncesi verilen küçük "defasikülasyon" NDNMB dozu bile uyanık hastada ani solunum paralizisi ve aspirasyon yapabilir!',
        alternative: 'NDNMB indüksiyon dozunu %30–50 azalt, idameyi yalnızca kantitatif TOF ile titre et ve TOF ≥ 0,95 doğrula.',
      },
      {
        agent: 'Preeklampsi/Hipertansiyon Zemininde Uterin Atoni İçin Metilergonovin (Methergin)',
        detail:
          'MgSO₄ kaynaklı uterin atonide hipertansif/preeklamptik gebeye Metilergonovin verilmesi şiddetli hipertansif kriz, inme ve koroner spazm yapar.',
        alternative: 'Oksitosin/Karbetosin, Misoprostol, Traneksamik asit ve gerekirse mekanik/cerrahi hemostaz.',
      },
    ],
    caution: [
      {
        agent: 'Kalsiyum Kanal Blokerleri (Nifedipin, Nikardipin, Diltiazem, Verapamil) + MgSO₄',
        detail:
          'Sinerjik arteriyoler vazodilatasyonla derin hipotansiyon, AV ileti bloğu ve artmış nöromusküler blokaj oluşturabilir (preeklampside Nifedipin + MgSO₄ kullanılıyorsa çok yakın KB/DTR izlemi gerekir!).',
        alternative: 'Yakın kan basıncı, EKG ve DTR/TOF monitörizasyonu; hipertansiyonda Labetalol/Hidralazin seçeneğini değerlendir.',
      },
      {
        agent: 'Volatil Anestezikler, Propofol ve Nöroaksiyel Blokaj',
        detail:
          'Hipermagnezemi MAC’ı azaltır ve derin vazoplejik hipotansiyonu potansiyalize eder.',
        alternative: 'Yavaş titre indüksiyon, düşük MAC titrasyonu (BIS) ve profilaktik/hazır Fenilefrin veya Noradrenalin.',
      },
      {
        agent: 'Sugammadeks (Aktif Yüksek MgSO₄ İnfüzyonu Sürerken)',
        detail:
          'Roküronyum bloğunu hızla geri çevirse de yüksek dolaşan Mg²⁺ presinaptik ACh salınımını baskılamaya devam eder ve nadiren ekstübasyon sonrası kas güçsüzlüğü/rekürarizasyon görülebilir.',
        alternative: 'Kantitatif TOF ≥ 0,95 doğrulaması + ekstübasyon sonrası PACU/doğumhanede solunum ve kas gücü izlemi.',
      },
    ],
    preferred: [
      {
        agent: 'TR %10 Kalsiyum Ampulü (1–2 Ampul; Arrestte 3 Ampul / SVK %10 CaCl₂ 10 mL) — Acil Antidot',
        detail:
          '1–3 dakikada nöromusküler ve kardiyak toksisiteyi geri çeviren fizyolojik antagonisttir (5–10 dk yavaş IV, EKG altında; 30–60 dk’da tekrarlanabilir).',
      },
      {
        agent: 'Acil Hemodiyaliz / CRRT (KBH, Oligüri, Anüri veya > 12–15 mg/dL Ağır Toksisitede)',
        detail:
          'Düşük magnezyumlu diyalizatla serum Mg²⁺ düzeyini 2–4 saat içinde güvenli aralığa indiren en hızlı ve kesin eliminasyon yöntemidir.',
      },
      {
        agent: '%0,9 NaCl + Furosemid (Böbrek Fonksiyonu Normal & İdrar Çıkışı Korunmuş Hastada)',
        detail:
          'İzotonik hidrasyonla birlikte kıvrım diüretiği Henle çıkan kalın kolunda Mg²⁺ geri emilimini bloke ederek renal atılımı hızlandırır (K⁺ ve iCa²⁺ izlenir).',
      },
      {
        agent: 'Rejyonal / Nöroaksiyel Anestezi (Stabil Preeklamptik Gebede Kontrendikasyon Yoksa)',
        detail:
          'Trombosit/koagülasyon uygunsa ve vazoplejik hipotansiyon dikkatle yönetilirse genel anestezideki zor hava yolu ve NMB potansiyalizasyonu risklerinden kaçınılır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Magnezyum İçeren Antasitler, Laksatifler (Magnezi Kalsine), Multivitaminler & Lityum',
        action: 'hold',
        actionLabel: 'Derhal Kes',
        timing: 'Hipermagnezemi veya eGFR < 30 saptandığı anda kesilir',
        rationale:
          'Gizli oral/rektal Mg²⁺ yükü KBH hastasında saatler içinde ölümcül toksisiteye yol açar; lityum ise renal Mg²⁺ atılımını azaltabilir.',
      },
      {
        drugClass: 'Obstetrik MgSO₄ İnfüzyonu (Preeklampsi / Eklampsi — Terapötik Aralıkta)',
        action: 'individualize',
        actionLabel: 'Terapötikse Sürdür · DTR Kaybı/Oligüride DERHAL Durdur!',
        timing: 'Sezaryen sırasında DTR (+) ve idrar ≥ 30 mL/sa ise genellikle sürdürülür; toksisitede anında kesilir',
        rationale:
          'Eklampsi nöbetini önlemek için terapötik aralıkta sürdürülürken anestezi ekibi NMB dozunu %30–50 azaltır ve uterin atoniye hazırlıklı olur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Semptomatik Hipermagnezemi, DTR Kaybı (> 8,5 mg/dL), EKG İletim Bloğu veya Obstetrik Dışı Mg²⁺ > 3,5–4,0 mg/dL',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele',
      detail:
        'Derin vazoplejik şok, NDNMB’de 2–3 kat uzama, solunum depresyonu ve AV blok riski yüksektir; tüm Mg²⁺ kaynakları kesilip renal eliminasyon veya hemodiyalizle normale çekilmeden elektif vakaya alınmaz.',
    },
    {
      condition: 'Preeklampsi / Eklampsi Nedeniyle Terapötik MgSO₄ (4,8–8,4 mg/dL) Alan Acil Sezaryen / Doğum',
      decision: 'proceed',
      decisionLabel: 'Acil Obstetrikte İlerle (NDNMB %30–50 ↓ · Uterotonik & IV Ca²⁺ Hazır)',
      detail:
        'Terapötik aralıktaki MgSO₄ acil sezaryene engel değildir; ancak DTR/SS/idrar doğrulaması, azaltılmış NDNMB + kantitatif TOF ≥ 0,95, vazopresör ve PPK hazırlığı şarttır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Kaynak & Klinik Toksisite Muayenesi: Obstetrik MgSO₄ pompa hızı/toplam dozu veya KBH hastasında reçetesiz antasit/laksatif/lavman (Magnezi Kalsine) kullanımını sorgula. Patella DTR (var/azalmış/yok!), solunum sayısı, bilinç durumu, kas gücü ve son 4 saatlik idrar çıkışını (< 30 mL/sa = oligüri alarmı!) değerlendir.',
        'Miyastenia Gravis Taraması: Nöromusküler hastalık öyküsünü mutlaka kontrol et (MG’de MgSO₄ kesin kontrendike!).',
      ],
      diagnosticsAndLabs: [
        'Serum Mg²⁺ (Birimini Doğrula!), Böbrek Fonksiyonu & 12-Derivasyon EKG: Serum Mg²⁺ değerini mutlaka mg/dL, mmol/L ve mEq/L cinsinden teyit et; eş zamanlı kreatinin/eGFR, kan gazı iCa²⁺ (CaSR aracılı hipokalsemi!), K⁺ ve 12-derivasyon EKG (PR, QRS, QT, bradikardi/AV blok) iste.',
      ],
      optimizationAndConsults: [
        'Toksisite Varsa Ameliyat Öncesi Düzeltme: Obstetrik dışı elektif vakaları ertele; DTR kaybı, EKG değişikliği veya Mg²⁺ > 8,5 mg/dL varsa MgSO₄’ı derhal durdur, semptomatikte IV Kalsiyum uygula ve KBH/oligüri varsa nefrologla acil HD/CRRT organize et.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Obstetrikte Rejyonal Avantajı: Trombosit/koagülasyon uygunsa preeklamptik gebede spinal/epidural anestezi genel anestezideki zor hava yolu ve NDNMB 2–3× uzama riskini önler; ancak MgSO₄ + sempatik blokaj kaynaklı derin hipotansiyona karşı profilaktik/hazır vazopresör (Fenilefrin/Noradrenalin) şarttır.',
        'Genel Anestezi Zorunluysa: İndüksiyonda RSI için Süksinilkolin (normal doz — defasikülasyon ✕!) veya Roküronyum (azaltılmış/titre doz + Sugammadeks) seçilir; volatil MAC gereksiniminin azaldığı unutulmaz.',
      ],
      monitoringAndAccess: [
        'Kantitatif TOF, Sürekli 5-Derivasyon EKG & Foley Sonda: Tüm genel anestezi vakalarında indüksiyondan ekstübasyona dek kantitatif TOF zorunludur; sürekli EKG’de PR/QRS/AV blok, Foley’de saatlik idrar (≥ 30 mL/sa) izlenir. Ağır toksisitede veya preeklampside invaziv arteriyel kateter ve çekili hazır IV Kalsiyum bulundurulur.',
      ],
      airwayManagement: [
        'Solunum Depresyonu & Aspirasyon Koruması: Mg²⁺ > 12 mg/dL veya uyuklama/kas güçsüzlüğü varsa solunum durması aniden gelişebileceğinden erken entübasyon planlanır; genel anestezide defasikülasyon dozu kesinlikle verilmez.',
      ],
      inductionAndMaintenance: [
        'NDNMB %30–50 Azaltımı & Vazopleji Kontrolü: Non-depolarizan NMB indüksiyon dozu %30–50 azaltılır, ek doz yalnızca kantitatif TOF yanıtına göre verilir. İndüksiyon ajanları ve volatiller derin hipotansiyon riskine karşı titre edilir; sezaryende plasenta çıkışı sonrası uterin tonus yakın izlenir (PPK hazırlığı!).',
      ],
      ventilationFluidPosition: [
        'Sıvı & Eliminasyon Dengesi: Böbrek fonksiyonu normal olan hipermagnezemik hastada %0,9 NaCl ile yeterli idrar çıkışı sağlanır (ancak preeklampside pulmoner ödem riskine karşı sıvı kısıtlı ve dengeli yönetilir!). Asidoz Mg²⁺’nın iyonize fraksiyonunu artırabileceğinden normokapni korunur.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95 & Rekürarizasyon İzlemi: Ekstübasyon öncesi kantitatif TOF ≥ 0,95, yeterli tidal hacim, uyanıklık ve patella DTR varlığı doğrulanır (Sugammadeks tam derlenme sağlar). Aktif MgSO₄ infüzyonu sürüyorsa ekstübasyon sonrası PACU’da solunum sayısı ve kas gücü yakından izlenir; şüphede IV Kalsiyum hazırdır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Saatlik Klinik İzlem / YBÜ: Toksik hipermagnezemi (> 8,5 mg/dL), EKG iletim bloğu, solunum depresyonu veya acil HD/CRRT gerektiren tüm hastalar YBÜ’de izlenir; obstetrikte MgSO₄ genellikle doğum sonrası 24 saat sürdüğünden saatlik DTR + SS ≥ 12/dk + idrar ≥ 30 mL/sa takibi kesintisiz devam eder.',
      ],
      analgesiaStrategy: [
        'Solunum Depresyonu & Böbrek Dostu Analjezi: Yüksek Mg²⁺ zaten santral sedasyon ve solunum depresyonu yarattığından aşırı opioid dozlarından kaçınılır; rejyonal blok/TAP blok ve parasetamol ön planda tutulur (oligürik/KBH/preeklamptik hastada NSAİİ’ler renal Mg²⁺ atılımını bozacağından kısıtlanır!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Neonatal Takip & Rebound İzlemi: Obstetrik MgSO₄ sonrası yenidoğanda ilk 24–48 saat hipotoni, zayıf emme ve apne açısından pediatri izlemi yapılır. Ağır KBH’de hemodiyaliz sonrası doku depolarından geri çıkışla serum Mg²⁺ hafif rebound yapabileceğinden 4–6 saat sonra kontrol ölçüm alınır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hypermagnesemia-3unit-ladder',
      title: '3 Birimli Toksisite Merdiveni (mg/dL · mmol/L · mEq/L) & Obstetrik Güvenlik Triadı',
      badge: 'Birim & Klinik',
      tone: 'rose',
      items: [
        'Birim Dönüşümü (Hata Yapma!): 1 mmol/L = 2,43 mg/dL = 2,0 mEq/L · 1 mEq/L = 1,22 mg/dL. Normal aralık: 1,7–2,4 mg/dL (0,70–1,00 mmol/L · 1,4–2,0 mEq/L).',
        '4,8–8,4 mg/dL (2,0–3,5 mmol/L · 4–7 mEq/L): Obstetrik terapötik aralık — DTR korunur; NDNMB 2–3× uzar, vazodilatasyon ve uterin atoni eğilimi başlar.',
        '8,5–12,0 mg/dL (3,5–5,0 mmol/L · 7–10 mEq/L): Patella DTR KAYBI (ilk klinik alarm!), yaygın güçsüzlük, PR/QRS/QT uzaması, bradikardi, belirgin hipotansiyon → MgSO₄’ı DERHAL DURDUR!',
        '12,0–18,0 mg/dL (5,0–7,5 mmol/L · 10–15 mEq/L): Diyafram felci, solunum depresyonu/apne, koma, ileri/tam AV blok → Entübasyon + IV Kalsiyum + Acil HD! · > 18,0 mg/dL (> 7,5 mmol/L · > 15 mEq/L): Kardiyak arrest (asistoli)!',
      ],
    },
    {
      id: 'hypermagnesemia-nmb-obstetric-pearls',
      title: 'Anestezik & Obstetrik Nüanslar (NDNMB · Süksinilkolin · MG · Uterin Atoni)',
      badge: 'Ameliyathane',
      tone: 'indigo',
      items: [
        'Non-Depolarizan NMB (Roküronyum/Vekuronyum/Atrakuryum): Etki başlangıcı hızlanır, süresi 2–3 kat uzar → indüksiyon dozunu %30–50 azalt, idameyi yalnızca kantitatif TOF ile ver, TOF ≥ 0,95 doğrula.',
        'Süksinilkolin: RSI’da normal dozda etkilidir ve fasikülasyonları azalır; ancak öncesinde ASLA "defasikülasyon" NDNMB dozu verme (uyanık hastada ani solunum felci!).',
        'Miyastenia Gravis Mutlak Yasağı: Düşük/terapötik MgSO₄ dahi akut miyastenik solunum krizi tetikler — KESİNLİKLE KULLANMA!',
        'Obstetrik Uterin Atoni & PPK: MgSO₄ myometriyumu gevşetir → Oksitosin/Karbetosin, Misoprostol ve Traneksamik asit hazır (hipertansif/preeklamptik gebede Metilergonovin ✕!); pediatri ekibi neonatal hipotoniye hazır olmalı.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Magnezyum Toksisitesi (DTR Kaybı → Solunum Felci → Tam AV Blok / Asistoli)',
    subtitle:
      'Obstetrik MgSO₄ pompa/oligüri kazası veya KBH hastasında ani apne, vazoplejik şok ve kardiyak arrest yönetimi',
    triggers: [
      'Preeklampsi/eklampside oligüri (< 30 mL/sa) veya infüzyon pompası hatasıyla aşırı MgSO₄ yüklenmesi',
      'İleri KBH (eGFR < 30) hastasında magnezyum içeren laksatif/antasit/lavman kullanımı',
      'Miyastenia Gravis hastasına yanlışlıkla MgSO₄ uygulanması',
    ],
    recognition: [
      'Erken Alarm: Patella DTR kaybı, konuşma peltekleşmesi, derin uyuklama, ani flushing ve hipotansiyon',
      'İleri / Hayati Kriz: Solunum sayısı < 10–12/dk, sığ solunum/apne, desatürasyon, belirgin PR/QRS uzaması, şiddetli bradikardi, tam AV blok, vazoplejik şok veya asistoli',
    ],
    immediateSteps: [
      '1. Mg²⁺ KAYNAĞINI DERHAL KES + HAVA YOLUNU KORU: MgSO₄ infüzyonunu anında kapat (hattı yıka/ayır!); solunum depresyonu veya apne varsa derhal %100 O₂ balon-maske ventilasyon ve erken endotrakeal entübasyon uygula (indüksiyon NDNMB dozunu azalt veya verme!)!',
      '2. ACİL FİZYOLOJİK ANTİDOT — IV KALSİYUM (1–3 dk ETKİ!): Derhal 1–2 ampul TR %10 Kalsiyum (100–200 mg elementel Ca; şok/arrestte 3 ampul veya SVK %10 CaCl₂ 10 mL) 5–10 dk yavaş IV (sürekli EKG altında!) uygula; solunum/ileti düzelmezse veya 30–60 dk sonra bulgular geri dönerse tekrarla!',
      '3. HEMODİNAMİ / PACİNG + KESİN ELİMİNASYON (HD / CRRT): Vazoplejik şokta Noradrenalin/Fenilefrin, tam AV blokta geçici transkütan/transvenöz pacing başlat! Böbrek fonksiyonu normalse %0,9 NaCl + Furosemid ile zorlu diürez uygula; oligüri, anüri, KBH (eGFR < 30) veya arrest/koma (> 12–15 mg/dL) varsa vakit kaybetmeden ACİL HEMODİYALİZ / CRRT başlat!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-bradycardia',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Bradikardi & AV Blok Protokolünü Aç',
  },
  quickChecklist: [
    'Serum Mg²⁺ birimi (mg/dL · mmol/L · mEq/L) doğrulandı; patella DTR, solunum sayısı ve saatlik idrar çıkışı (≥ 30 mL/sa) kontrol edildi',
    'Miyastenia Gravis dışlandı (MG’de MgSO₄ mutlak yasak!); obstetrik dışı Mg²⁺ > 3,5–4,0 mg/dL veya DTR kaybında elektif cerrahi ertelendi',
    '12-derivasyon EKG (PR, QRS, QT, AV blok), eGFR ve kan gazı iCa²⁺ (fonksiyonel hipokalsemi!) değerlendirildi',
    'Acil antidot çekili hazır: TR %10 Kalsiyum (1–2 ampul; arrestte 3 / SVK CaCl₂) + vazopresör (Noradrenalin/Fenilefrin)',
    'Genel anestezide NDNMB indüksiyon dozu %30–50 azaltıldı, defasikülasyon dozu yasaklandı ve kantitatif TOF ≥ 0,95 doğrulandı',
    'Obstetrikte uterin atoni / PPK hazırlığı (preeklampside Metilergonovin ✕!) ve neonatal hipotoni için pediatri bilgilendirmesi tamamlandı',
  ],
  contextualLinks: [
    {
      label: 'Magnezyum Sülfat Protokolü & Birim Dönüştürücü (mg/dL · mmol/L · mEq/L · eGFR)',
      href: '#tedavi=magnesium',
      badge: 'Hesaplayıcı',
    },
    {
      label: 'Hipomagnezemi (Zıt Spektrum · Yavaş Replasman & KBH %50 Doz Azaltımı)',
      href: '#arac=comorbidities&sub=hypomagnesemia',
      badge: 'Renal',
    },
    {
      label: 'Miyastenia Gravis (MgSO₄ Mutlak Kontrendikasyonu & Akut Solunum Krizi!)',
      href: '#arac=comorbidities&sub=myasthenia-gravis',
      badge: 'Nöromusküler',
    },
    {
      label: 'Hipokalsemi (Hipermagnezemiye Bağlı CaSR Fonksiyonel Hipokalsemisi & IV Ca²⁺ Dozu)',
      href: '#arac=comorbidities&sub=hypocalcemia',
      badge: 'Renal',
    },
    {
      label: 'Kalsiyum Bozuklukları İnteraktif İnfografik (TR %10 Kalsiyum Ampul Antidot Eşdeğerleri)',
      href: '#infografik=calcium-disorders-icu',
      badge: 'İnfografik',
    },
    {
      label: 'İntraoperatif Bradikardi & AV Blok Protokolü (Hipermagnezemik İleti Bloğu & Pacing)',
      href: '#arac=emergencies&sub=intraop-bradycardia',
      badge: 'Acil',
    },
    {
      label: 'Malign Aritmiler Kriz Protokolü (Ağır Toksisitede Asistoli / Arrest Yönetimi)',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil',
    },
    {
      label: 'Yatak Başı AKG & Elektrolit Analizi (iCa²⁺ · Asidoz · Elektrolit İzlemi)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Roküronyum Protokolü (Hipermagnezemide NDNMB 2–3× Uzama & %30–50 Doz Azaltımı)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Kantitatif TOF ≥ 0,95 & Rekürarizasyon İzlemi)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid Protokolü (Normal Böbrekte Zorlu Diürezle Mg²⁺ Eliminasyonu)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Hipermagnezemik Vazoplejik Hipotansiyon Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'ACOG Practice Bulletin No. 222: Gestational Hypertension and Preeclampsia. Obstet Gynecol. 2020;135(6):e237–e260.',
      type: 'guideline',
      note: 'Preeklampsi/eklampside MgSO₄ terapötik aralığı (4–7 mEq/L / 4,8–8,4 mg/dL), saatlik DTR/SS/idrar güvenliği, toksisite merdiveni, IV Kalsiyum antidotu ve Miyastenia Gravis kontrendikasyonu.',
    },
    {
      citation:
        'Van Laecke S. Hypomagnesemia and hypermagnesemia. Acta Clin Belg. 2019;74(1):41–47 & Cascella M, Vaqar S. Hypermagnesemia. StatPearls. 2024.',
      type: 'textbook',
      note: 'KBH’de laksatif/antasit kaynaklı hipermagnezemi, 3 birimli toksisite korelasyonu, %0,9 NaCl + Furosemid eliminasyonu ve acil hemodiyaliz endikasyonları.',
    },
    {
      citation:
        'Herroeder S, Schönherr ME, De Hert SG, Hollmann MW. Magnesium — essentials for anesthesiologists. Anesthesiology. 2011;114(4):971–993 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'Non-depolarizan NMB’lerde 2–3 kat potansiyalizasyon, defasikülasyon yasağı, volatil MAC azalması, vazoplejik hipotansiyon, uterin atoni ve Sugammadeks/TOF yönetimi.',
    },
  ],
};
