import { ComorbidityDefinition } from '../../types/comorbidities';

export const hypokalemia: ComorbidityDefinition = {
  id: 'hypokalemia',
  name: 'Hipokalemi (Akut, Kronik, Transselüler Şift & Perioperatif KCl Yönetimi)',
  englishName: 'Hypokalemia',
  shortCode: 'Hipokalemi · ROMK & TdP',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['kardiyovaskuler', 'endokrin_metabolik', 'norolojik_noromuskuler'],
  aliases: [
    'Hypokalemia',
    'Hipokalemi',
    'Düşük Potasyum',
    'Potasyum Düşüklüğü',
    'KCl Replasmanı',
    'Potasyum Klorür',
    'U Dalgası',
    'Torsades de Pointes',
    'ROMK',
    'Hipomagnezemi',
    'Tirotoksik Periyodik Paralizi',
    'Periyodik Paralizi',
    'Bartter Sendromu',
    'Gitelman Sendromu',
    'Primer Hiperaldosteronizm',
    'Conn Sendromu',
    'RTA',
    'Renal Tübüler Asidoz',
  ],
  tags: [
    {
      label: 'Akut K⁺ < 3,0 (EKG / Digoksin < 3,5) → Elektif ERTELE! Kardiyak/Majör Hedef ≥ 3,5–4,0 mEq/L',
      tone: 'rose',
    },
    {
      label: 'ROMK Kilidi: Mg²⁺ ≥ 2,0 mg/dL Olmadan K⁺ Düzelmez · DKA’da K⁺ < 3,3 İken İnsülin YASAK!',
      tone: 'amber',
    },
    {
      label: 'Hiperventilasyon (−10 mmHg PaCO₂ → −0,4–0,5 K⁺) & Katekolamin (−0,4–0,8) · Normokapni & TOF ≥ 0,95',
      tone: 'indigo',
    },
    {
      label: 'ISMP High-Alert KCl: Puşe & Dekstroz ✕ · Periferik ≤ 40 mEq/L & ≤ 10 mEq/sa · SVK ≤ 20 (Acil 40)',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'KDIGO / ERC / AHA · ADA DKA 2024 · ISMP High-Alert KCl · Stoelting’s 8e',
  summary:
    'Serum potasyumunun < 3,5 mEq/L olmasıyla tanımlanan hipokalemi; kardiyak faz 3 repolarizasyonunu uzatarak Torsades de Pointes ve digoksin toksisitesi, iskelet kasında non-depolarizan kas gevşeticilerin uzaması ve ağır evrede (< 2,5 mEq/L) solunum kas felci yaratır. Anestezi güvenliği; akut < 3,0 mEq/L (veya EKG/digoksin varlığında < 3,5) elektif vakaların ertelenmesine, eşlik eden hipomagnezeminin (ROMK kilidi) ve DKA insülin eşiğinin (K⁺ ≥ 3,3) kontrolüne, intraoperatif hiperventilasyondan kaçınmaya, dekstrozsuz %0,9 NaCl içinde pompa kontrollü KCl replasmanına ve kantitatif TOF ≥ 0,95 doğrulamasına dayanır.',
  redFlagBanner: {
    title: 'Hipokalemide 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Acil EKG, digoksin riski ve psödohipokalemiyi dışla: K⁺ < 3,0 mEq/L, semptom (kas güçsüzlüğü/paralizi/ileus), digoksin/akut miyokard iskemisi veya EKG değişikliği (ST çökmesi, T düzleşmesi, belirgin U dalgası, QU/psödo-QT uzaması, PVC/TdP) varsa acil monitörizasyon başlat; aşırı lökositozda (> 100.000/mm³, AML/KML) oda ısısında bekleyen tüpten kaynaklı psödohipokalemiyi heparinize kan gazıyla doğrula. 2) ROMK kilidi (Mg²⁺) ve DKA K⁺ < 3,3 yasağı: Hipokalemili hastaların %40–50’sinde hipomagnezemi eşlik eder; hücre içi Mg²⁺ olmadan distal ROMK kanalları kilitlenemez ve verilen KCl idrarla boşa atılır (hedef Mg²⁺ ≥ 2,0 mg/dL). DKA/HHS’de serum K⁺ < 3,3 mEq/L iken insülin ASLA başlanmaz — önce %0,9 SF + 20–40 mEq/sa KCl ile K⁺ ≥ 3,3–3,5 sağlanır. 3) Hiperventilasyon, katekolamin ve QT uzatan ajan tuzağı: İntraoperatif PaCO₂’yi her 10 mmHg düşürmek (pH +0,08–0,10) serum K⁺’yı ek ~0,4–0,5 mEq/L, indüksiyon/anksiyete katekolamin artışı ise β₂-reseptörler üzerinden ek 0,4–0,8 mEq/L daha çökertir; normokapni (EtCO₂ 35–40 mmHg) koru ve ek QT uzatan ilaçlardan (ondansetron, droperidol, haloperidol, yüksek MAC sevofluran) kaçın. 4) Güvenli IV KCl (ISMP High-Alert) — puşe ve dekstroz yasağı: Konsantre KCl ASLA IV puşe/bolus yapılmaz ve taşıyıcı sıvı daima dekstrozsuz %0,9 NaCl olur (dekstroz endojen insülinle K⁺’yı daha da düşürür); periferik üst sınır ≤ 40 mEq/L ve ≤ 10 mEq/sa, santral venöz kateterde rutin ≤ 20 mEq/sa’dır (yaşamı tehdit eden aritmi/paralizi + sürekli EKG’de 40 mEq/sa’ya çıkılabilir). 5) Elektif erteleme ve NMB uzaması: Akut K⁺ < 3,0 mEq/L veya EKG değişikliği/digoksin/semptom varsa < 3,5 mEq/L elektif cerrahi ertelenir (kardiyak/majör cerrahide ≥ 3,5–4,0 mEq/L hedeflenir); hipokalemi non-depolarizan kas gevşeticilerin etkisini uzattığından kantitatif TOF ≥ 0,95 doğrulanmadan ekstübe edilmez.',
  },
  cockpitHighlights: [
    {
      label: 'Elektif Cerrahi Eşiği',
      value: 'Akut < 3,0 · EKG/Dig < 3,5',
      detail: 'Kardiyak/majör cerrahi hedefi ≥ 3,5–4,0 · Kronik asemptomatik 3,0–3,4 (normal EKG): düşük riskte bireyselleştir',
      tone: 'rose',
    },
    {
      label: 'ROMK & DKA Kilidi',
      value: 'Mg²⁺ ≥ 2,0 · DKA K⁺ ≥ 3,3',
      detail: '%40–50 eşlik eden ↓Mg²⁺ (1,5–3 g IV MgSO₄) · DKA’da K⁺ < 3,3 iken insülin ✕ (ani VF/TdP riski!)',
      tone: 'amber',
    },
    {
      label: 'Ventilasyon & NMB',
      value: 'EtCO₂ 35–40 · TOF ≥ 0,95',
      detail: 'Hiperventilasyon ✕ (−10 mmHg PaCO₂ = −0,4–0,5 K⁺!) · Katekolamin −0,4–0,8 · NDNMB uzar · QT ilaçları ✕',
      tone: 'indigo',
    },
    {
      label: 'Güvenli KCl (High-Alert)',
      value: 'Periferik ≤ 10 · SVK ≤ 20/sa',
      detail: 'Puşe & Dekstroz ✕ (%0,9 SF taşıyıcı!) · Periferik ≤ 40 mEq/L · Şift hipokalemisinde rebound ↑K⁺ uyarısı!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Kardiyak Elektrofizyoloji, U Dalgası ve Torsades de Pointes: Hipokalemi, kardiyomiyositlerde istirahat zar potansiyelini hiperpolarize ederken paradoksal biçimde potasyum kanallarının (IKr ve Kir2.1) iletkenliğini baskılar; bunun sonucunda aksiyon potansiyeli faz 3 repolarizasyonu uzar, erken ard-depolarizasyonlar (EAD), EKG’de ST depresyonu, T dalgası düzleşmesi/inversiyonu, belirgin U dalgası (> 1 mm) ve QU (psödo-QT) uzaması oluşur. Bu zemin özellikle digoksin (Na⁺/K⁺-ATPaz bağlanma yarışı → K⁺ 3,2 mEq/L’de bile toksisite!), akut miyokard iskemisi, KKY, hipomagnezemi veya QT uzatan anestezik/antiemetiklerle birleştiğinde polimorfik VT (Torsades de Pointes) ve VF’yi tetikler.',
    'Transselüler Şift vs Gerçek Total Vücut Açığı & Non-Lineer Kinetik: Vücut potasyumunun %98’i hücre içindedir (~3.500 mEq). İnsülin, β₂-agonistler (salbutamol, adrenalin), akut metabolik/respiratuvar alkaloz (hiperventilasyon), hipotermi veya tirotoksik/ailesel periyodik paralizi potasyumu hızla hücre içine kaydırır; bu olgularda total vücut deposu normal olduğundan agresif IV KCl verilmesi tetikleyici düzeldiğinde saatler içinde ölümcül rebound hiperkalemi yaratır. Gerçek total açıkta ise serum düzeyi ile açık non-lineerdir: K⁺ 4,0 → 3,0 mEq/L düşüşü ~200–400 mEq, < 3,0 mEq/L altında her 1 mEq/L düşüş ise ~400–600 mEq total kayba karşılık gelir.',
    'ROMK Kanalı – Magnezyum Kilidi & Edelman K⁺–Na⁺ Etkileşimi: Distal nefronun toplayıcı kanallarında hücre içi Mg²⁺, ROMK potasyum kanallarını fizyolojik olarak bloke ederek gereksiz K⁺ atılımını önler. Hipokalemili hastaların %40–50’sinde eşlik eden hipomagnezemi nedeniyle ROMK kanalları açık kalır ve verilen IV KCl böbrekten boşa atılır; bu nedenle Mg²⁺ ≥ 2,0 mg/dL sağlanmadan hipokalemi düzelmez. Ayrıca eşlik eden kronik ağır hiponatremide (< 125 mEq/L) hızlı KCl replasmanı Edelman denklemi gereği serum Na⁺’yı da doğrudan yükselterek Osmotik Demiyelinizasyon Sendromu (ODS) riskini artırır.',
    'Nöromusküler & GİS / Renal Etkiler: Hipokalemi iskelet kası membranında hiperpolarizasyon yaratarak proksimal kas güçsüzlüğü, kramp, ağır evrede (< 2,5 mEq/L) asendan paralizi, diyafram güçsüzlüğü/solunum yetmezliği, rabdomiyoliz ve paralitik ileus (aspirasyon riski!) oluşturur. İntraoperatif olarak non-depolarizan kas gevşeticilere (roküronyum, vekuronyum, atrakuryum) duyarlılığı artırıp etki süresini uzatır; böbrekte ise amonyak üretimini artırarak sirotik hastada hepatik ensefalopatiyi tetikleyebilir ve kronik evrede nefrojenik diabetes insipidus yapabilir.',
  ],
  severityClassification: {
    title: 'Hipokalemi Şiddeti, EKG Profili ve Perioperatif Karar Evrelemesi',
    rows: [
      {
        stage: 'Evre 1 — Hafif (3,0–3,4 mEq/L)',
        criteria:
          'Çoğunlukla asemptomatik; EKG normal veya hafif T düzleşmesi (ancak digoksin, akut MI veya uzun QT zemini yüksek risklidir!).',
        anestheticImplication:
          'BİREYSELLEŞTİR / KARDİYAK-MAJÖRDE DÜZELT. Kronik asemptomatik ve EKG tamamen normalse düşük riskli cerrahi bireyselleştirilebilir; ancak digoksin, KAH/KKY, uzun QT veya majör/kardiyak cerrahide ≥ 3,5–4,0 mEq/L hedeflenir.',
      },
      {
        stage: 'Evre 2 — Orta Şiddetli (2,5–2,9 mEq/L)',
        criteria:
          'Kas güçsüzlüğü, yorgunluk, kramp, kabızlık/ileus, ST depresyonu, T düzleşmesi, belirgin U dalgası, sık PVC/PAC.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! Eşlik eden Mg²⁺ (< 2,0 mg/dL) ile birlikte oral veya dekstrozsuz %0,9 SF içinde pompa kontrollü IV KCl replasmanı tamamlanmadan elektif vakaya alınmaz.',
      },
      {
        stage: 'Evre 3 — Şiddetli (< 2,5 mEq/L veya EKG Değişikliği / Paralizi)',
        criteria:
          'Asendan kas paralizisi, diyafram/solunum yetmezliği, rabdomiyoliz, QU uzaması, digoksin toksisitesi, VT / Torsades de Pointes.',
        anestheticImplication:
          'KARDİYAK / SOLUNUMSAL ACİL! Sürekli EKG + defibrilatör, SVK, IV MgSO₄ (1,5–3 g) + kontrollü IV KCl (20–40 mEq/sa) ve normokapni; elektif cerrahi kesin kontrendikedir.',
      },
      {
        stage: 'Evre 4 — Transselüler Şift Hipokalemisi (Tirotoksik / Ailesel Paralizi · İnsülin · β₂)',
        criteria:
          'Akut ani paralizi veya hızlı düşüş; total vücut K⁺ deposu normal (idrar K/Cr < 13 mEq/g), yüksek rebound hiperkalemi riski.',
        anestheticImplication:
          'AGRESİF KCl YASAK! Küçük titre KCl dozları (genellikle toplam ≤ 60–90 mEq/24 sa) + sık K⁺ izlemi; tirotoksik periyodik paralizide non-selektif β-bloker (Propranolol) şifti hızla geri çevirir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '12-Derivasyon EKG, Digoksin / İskemi Riski ve Psödohipokalemiyi İlk Adımda Doğrula',
      content:
        'Her K⁺ < 3,5 mEq/L hastasında 12-derivasyon EKG (DII ve V2–V4’te T düzleşmesi, ST depresyonu, > 1 mm U dalgası, QU uzaması, PVC) değerlendirilir. Digoksin kullanan, akut koroner sendromlu, kalp yetersizlikli veya konjenital/edinsel uzun QT’li hastalarda K⁺ 3,2 mEq/L bile ölümcül ventriküler aritmi tetikleyebilir (hedef ≥ 4,0 mEq/L). Aşırı lökositozda (> 100.000/mm³, AML/KML) oda ısısında bekleyen tüpte lökositlerin K⁺’yı hücre içine çekmesine bağlı psödohipokalemiyi heparinize kan gazıyla dışlamadan agresif KCl başlama.',
    },
    {
      number: 2,
      title: 'ROMK Kilidi (Mg²⁺ ≥ 2,0 mg/dL) ve DKA / HHS K⁺ < 3,3 İnsülin Yasağı',
      content:
        'Orta-şiddetli veya tedaviye dirençli her hipokalemide serum Mg²⁺ mutlaka ölçülmeli; < 2,0 mg/dL (veya refrakter vakada ampirik) ise KCl ile birlikte veya öncesinde 1–2 ampul %15 MgSO₄ (1,5–3 g) IV uygulanmalıdır. DKA/HHS hastası normal görünen K⁺ ile başvursa bile 3–5 mEq/kg gerçek total K⁺ açığı taşır; serum K⁺ < 3,3 mEq/L ise insülin ASLA başlanmaz (önce %0,9 SF + 20–40 mEq/sa KCl → K⁺ ≥ 3,3–3,5), K⁺ 3,3–5,2 aralığında ise her litre sıvıya 20–30 mEq KCl eklenir.',
    },
    {
      number: 3,
      title: 'İntraoperatif Hiperventilasyon ve Katekolamin Fırtınasından Kaçın',
      content:
        'Ameliyat öncesi anksiyete ve laringoskopi sırasındaki adrenalin artışı β₂-reseptörler üzerinden serum K⁺’yı 0,4–0,8 mEq/L daha düşürebilir; üstüne mekanik ventilasyonda hiperventilasyon (PaCO₂’de her −10 mmHg düşüş → pH +0,08–0,10) K⁺’yı ek 0,4–0,5 mEq/L daha aşağı çeker. Sınırda 3,2 mEq/L ile alınan hasta dakikalar içinde 2,4 mEq/L’ye inip Torsades de Pointes’e girebilir! İntraoperatif kesin normokapni (EtCO₂ 35–40 mmHg), derin analjezi/anksiyoliz ve QT uzatan ajanlardan kaçınma zorunludur.',
    },
    {
      number: 4,
      title: 'Güvenli KCl Replasmanı (ISMP High-Alert): Puşe Yasak · Taşıyıcı Dekstrozsuz %0,9 SF',
      content:
        'GİS fonksiyonel ve hasta asemptomatikse oral/enteral yol en güvenlisidir (Kalinor® efervesan 40 mEq veya KCl solüsyonu, bölünmüş 40–80 mEq/gün). IV replasmanda taşıyıcı sıvı daima dekstrozsuz %0,9 NaCl olmalıdır (dekstroz endojen insülinle K⁺’yı daha da çökertir). Konsantre KCl ASLA IV puşe edilmez ve daima elektronik pompa/perfüzörle çift doğrulamalı verilir: periferik ven ≤ 40 mEq/L & ≤ 10 mEq/sa; SVK standart ≤ 80–100 mEq/L (sıvı kısıtlı YBÜ perfüzörde ≤ 400 mEq/L = 20 mL KCl + 30 mL SF = 50 mL) & rutin ≤ 20 mEq/sa (acil aritmi/paralizi + sürekli EKG ile 40 mEq/sa). Ağır KBY (eGFR < 30) veya oligüride ilk seans 20–30 mEq ile sınırlandırılıp kontrol K⁺ görülür.',
    },
    {
      number: 5,
      title: 'Nöromusküler Bloker Duyarlılığı (Kantitatif TOF ≥ 0,95) ve İleus Aspirasyon Koruması',
      content:
        'Hipokalemi non-depolarizan kas gevşeticilerin (roküronyum, vekuronyum, atrakuryum) etkisini uzatır ve postoperatif rezidüel kürarizasyon riskini artırır; başlangıç dozu titre edilir, kantitatif TOF monitörizasyonu uygulanır ve TOF ≥ 0,95 doğrulanmadan ekstübasyon yapılmaz (uygun vakada Sugammadeks tam derlenme güvenliği sağlar). Orta-şiddetli hipokalemide (< 3,0 mEq/L) paralitik ileus ve gecikmiş mide boşalması eşlik edebileceğinden aspirasyon koruması (gerekirse modifiye RSI) unutulmaz.',
    },
    {
      number: 6,
      title: 'Modern Etiyoloji Ayrımı (Spot İdrar K/Cr) ve Şift Rebound Koruması',
      content:
        'TTKG yerine güvenilir spot İdrar K/Cr oranı kullanılır: < 13 mEq/g (< 1,5 mEq/mmol Cr) böbreğin K⁺’yı koruduğunu (GİS kaybı, düşük alım, şift), ≥ 13 mEq/g ise renal kaybı (RTA/DKA asidozda; kusma/NG [İdrar Cl⁻ < 20], diüretik, Bartter/Gitelman normotansif alkalozda; hiperaldosteronizm/Cushing/Liddle hipertansif alkalozda) gösterir. Transselüler şift (tirotoksik periyodik paralizi, hipotermi) olgularında agresif KCl verilmesi ölümcül rebound hiperkalemi yapacağından düşük doz kontrollü replasman ve altta yatan tetikleyicinin tedavisi (tirotoksikozda Propranolol) esastır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Serum Potasyum Hedefi (Perioperatif)',
      direction: 'up',
      target: 'Genel ≥ 3,5 mEq/L · Kardiyak / Digoksin / Uzun QT ≥ 4,0 mEq/L',
      rationale:
        'Akut < 3,0 mEq/L elektif cerrahide ertelenir; kardiyak cerrahi, akut iskemi, KKY ve digoksin zemininde 4,0–4,5 mEq/L bandı ventriküler aritmi riskini belirgin azaltır.',
    },
    {
      parameter: 'Serum Magnezyum (ROMK & Torsades Koruması)',
      direction: 'up',
      target: 'Mg²⁺ ≥ 2,0 mg/dL (0,85–1,0 mmol/L)',
      rationale:
        'Hücre içi Mg²⁺ olmadan distal ROMK kanalları kapanmaz ve K⁺ replasmanı başarısız olur; ayrıca Mg²⁺ erken ard-depolarizasyonları baskılayarak Torsades’i önler.',
    },
    {
      parameter: 'Ventilasyon & Asit-Baz (EtCO₂ / PaCO₂)',
      direction: 'stable',
      target: 'Normokapni: EtCO₂ 35–40 mmHg · pH 7,35–7,45',
      rationale:
        'PaCO₂’de her −10 mmHg düşüş (respiratuvar alkaloz) serum K⁺’yı ~0,4–0,5 mEq/L daha aşağı çekerek intraoperatif ani aritmi tetikler.',
    },
    {
      parameter: 'Kalp Hızı & QTc / Ritim İzlemi',
      direction: 'stable',
      target: 'Sinüs ritmi · Bradikardiden kaçın (KH ≥ 60–70/dk) · QTc < 460 ms',
      rationale:
        'Bradikardi ve duraklamalar (pause-dependent) uzun QU/QT zemininde Torsades de Pointes’i doğrudan başlatır; sürekli 5-derivasyon EKG şarttır.',
    },
    {
      parameter: 'İdrar Çıkışı & Renal Güvenlik',
      direction: 'stable',
      target: 'İdrar ≥ 0,5 mL/kg/sa (Oligüride KCl hızını yarıla / 20–30 mEq ile sınırla)',
      rationale:
        'Oligürik veya ağır KBY (eGFR < 30) hastada kontrolsüz IV KCl hızla iyatrojenik hiperkalemi ve arreste yol açar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'IV KCl Puşe / Bolus Uygulaması (ISMP High-Alert Hatası)',
        detail:
          'Konsantre KCl ampulünün doğrudan IV puşe edilmesi saniyeler içinde ölümcül diyastolik asistoli veya ventriküler fibrilasyon yapar.',
        alternative: 'Daima seyreltilmiş halde elektronik infüzyon pompası/perfüzör ile çift hemşire/hekim doğrulamasıyla uygula.',
      },
      {
        agent: 'Dekstrozlu Taşıyıcı Sıvılar (%5 Dekstroz içinde KCl) ve DKA’da K⁺ < 3,3 İken İnsülin',
        detail:
          'Dekstroz endojen insülin salınımını uyararak, eksojen insülin ise doğrudan Na⁺/K⁺-ATPaz’ı aktive ederek K⁺’yı hücre içine çeker ve serum K⁺’yı dakikalar-saatler içinde kritik düzeye düşürür.',
        alternative: 'KCl taşıyıcısı olarak dekstrozsuz %0,9 NaCl kullan; DKA’da K⁺ ≥ 3,3–3,5 olmadan insülin başlama.',
      },
      {
        agent: 'QT Uzatan Ek İlaçlar (Droperidol, Haloperidol, Yüksek Doz Ondansetron, Amiodaron, Makrolidler)',
        detail:
          'Hipokalemi zaten faz 3 repolarizasyonunu ve QU aralığını uzattığından, ek IKr blokeri ilaçlar polimorfik VT (Torsades de Pointes) riskini katlar.',
        alternative: 'PONV için Deksametazon + Propofol TIVA; antiemetik/sedasyonda QTc monitörizasyonu ve Mg²⁺ ≥ 2,0 mg/dL koruması.',
      },
      {
        agent: 'Agresif Hiperventilasyon ve Gereksiz Sodyum Bikarbonat (NaHCO₃)',
        detail:
          'Hem respiratuvar hem metabolik alkaloz H⁺–K⁺ değişimiyle potasyumu hızla hücre içine iterek akut ağır hipokalemi ve aritmi tetikler.',
        alternative: 'Normokapni (EtCO₂ 35–40 mmHg) koru; metabolik alkalozda (kusma/NG) K⁺ ile birlikte Cl⁻ (%0,9 SF + KCl) replase et.',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Roküronyum, Vekuronyum, Atrakuryum)',
        detail:
          'Hipokalemi nöromusküler kavşak membranını hiperpolarize ederek non-depolarizan NMB etkisini potansiyalize eder ve uzatır; standart dozlarda uzamış blok ve postoperatif rezidüel kürarizasyon gelişir.',
        alternative: 'Başlangıç/idame dozlarını titre et, kantitatif TOF monitörizasyonu kullan ve TOF ≥ 0,95 doğrulaması (gerekirse Sugammadeks) yap.',
      },
      {
        agent: 'β₂-Agonistler (Salbutamol) ve Katekolaminler (Adrenalin, Dobutamin, Efedrin)',
        detail:
          'β₂-reseptör uyarısı Na⁺/K⁺-ATPaz pompasını aktive ederek serum K⁺’yı 0,4–0,8 mEq/L daha aşağı çeker; sınırda hipokalemik hastada indüksiyon/bronkospazm sırasında ani aritmi yaratabilir.',
        alternative: 'Bronkospazmda antikolinerjik (ipratropyum) desteği, hipotansiyonda saf α-agonist (Noradrenalin/Fenilefrin) tercihi ve seri kan gazı K⁺ izlemi.',
      },
      {
        agent: 'Sevofluran (Yüksek MAC) & Digoksin Kullanan Hasta',
        detail:
          'Sevofluran QTc aralığını hafif uzatabilir (TIVA/Propofol uzun QTc’de daha nötrdür). Digoksin kullanan hastada hipokalemi Na⁺/K⁺-ATPaz bağlanmasını artırarak normal serum digoksin düzeyinde bile ciddi toksisite ve VT/AV blok tetikler.',
        alternative: 'Belirgin uzun QU/QT varsa Propofol bazlı TIVA düşün; digoksinli hastada K⁺ ≥ 4,0 ve Mg²⁺ ≥ 2,0 mg/dL hedefle.',
      },
      {
        agent: 'Eşlik Eden Kronik Ağır Hiponatremide (Na⁺ < 125 mEq/L) Hızlı IV KCl',
        detail:
          'Edelman denklemi gereği verilen her 1 mEq K⁺ plazma Na⁺’yı yaklaşık 1 mEq Na⁺ kadar yükseltir; kronik hiponatremide hızlı KCl replasmanı Osmotik Demiyelinizasyon Sendromu (ODS) tetikleyebilir.',
        alternative: 'Eşlik eden kronik hiponatremide 2–4 saatte bir kan gazı Na⁺ ve K⁺ birlikte izlenir; gerekirse DDAVP clamp eklenir.',
      },
    ],
    preferred: [
      {
        agent: 'Oral / Enteral Potasyum (Kalinor® 40 mEq Efervesan · KCl Solüsyonu)',
        detail:
          'GİS fonksiyonel olan hafif-orta asemptomatik hastalarda en güvenli, fizyolojik ve flebit/aşırı doz riski en düşük replasman yoludur (günde bölünmüş 40–80 mEq).',
      },
      {
        agent: 'Dekstrozsuz %0,9 NaCl İçinde Pompa Kontrollü IV KCl',
        detail:
          'Acil, semptomatik, GİS çalışmayan veya NPO cerrahi hastalarında birinci basamak IV seçenektir; kusma/NG kaynaklı hipokloremik alkalozda hem Cl⁻ hem K⁺ açığını birlikte kapatır.',
      },
      {
        agent: 'İntravenöz Magnezyum Sülfat (%15 MgSO₄ — 1,5–3 g IV)',
        detail:
          'Eşlik eden hipomagnezemide distal ROMK kanallarını kilitleyerek K⁺ replasmanının tutunmasını sağlar ve Torsades de Pointes krizinde ilk 1–2 dakikada hayat kurtarıcı stabilizasyon sunar.',
      },
      {
        agent: 'Non-Selektif β-Bloker (Propranolol — Tirotoksik Periyodik Paralizide)',
        detail:
          'Tirotoksik periyodik paralizide aşırı β₂-aracılı hücre içi K⁺ şiftini doğrudan bloke ederek agresif KCl (ve rebound hiperkalemi) gereksinimi olmadan paraliziyi geri çevirir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kıvrım ve Tiazid Diüretikler (Furosemid, Torasemid, Hidroklorotiazid, İndapamid)',
        action: 'hold',
        actionLabel: 'Hipokalemi Düzeltilene Dek Kes / Değerlendir',
        timing: 'Preoperatif dönemde K⁺ < 3,0–3,5 iken (dekompanse KKY dışında) geçici ara',
        rationale:
          'Perioperatif hipokalemi ve hipomagnezeminin en sık nedenidir; kronik diüretik kullanan her hastada preoperatif K⁺, Mg²⁺ ve EKG mutlaka taranır.',
      },
      {
        drugClass: 'Digoksin (Kalp Yetersizliği / Atriyal Fibrilasyon)',
        action: 'individualize',
        actionLabel: 'K⁺ ≥ 4,0 Olana Dek Yakın İzlem / Toksisitede Kes',
        timing: 'Hipokalemi varlığında sabah dozu hekimiyle gözden geçirilir',
        rationale:
          'Hipokalemi digoksinin miyokard Na⁺/K⁺-ATPaz bağlanmasını artırarak terapötik düzeyde bile ölümcül ventriküler aritmi ve iletim bloğu tetikler.',
      },
      {
        drugClass: 'Potasyum Tutucu Diüretikler & RAAS İnhibitörleri (Spironolakton, Eplerenon, Amilorid)',
        action: 'individualize',
        actionLabel: 'Etiyolojiye Göre Bireyselleştir (Hiperaldosteronizmde Devam)',
        timing: 'Primer hiperaldosteronizm / Bartter-Gitelman’da K⁺ dengesini korur; KB/volüm izlenir',
        rationale:
          'Mineralokortikoid fazlalığında ameliyat öncesi spironolakton/eplerenon ile K⁺ ve kan basıncı optimizasyonu perioperatif aritmiyi önler.',
      },
      {
        drugClass: 'Laksatifler, Yüksek Doz Steroidler, Amfoterisin B ve İnhale β₂-Agonistler',
        action: 'individualize',
        actionLabel: 'Gözden Geçir · Ek K⁺/Mg²⁺ Takibi',
        timing: 'Perioperatif dönemde yoğun kullanılıyorsa seri K⁺ ve Mg²⁺ kontrolü',
        rationale:
          'Bağırsak hazırlığı (PEG/laksatif), yüksek doz glukokortikoid ve sık salbutamol nebulizasyonu ameliyat öncesi saatler içinde belirgin hipokalemi yaratır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Hipokalemi K⁺ < 3,0 mEq/L veya Herhangi Bir Düzeyde EKG Değişikliği / Semptom / Digoksin Toksisitesi',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele',
      detail:
        'Yüksek Torsades de Pointes, ventriküler aritmi, NMB uzaması ve solunum kas güçsüzlüğü riski nedeniyle elektif cerrahi ertelenir; Mg²⁺ (≥ 2,0 mg/dL) + kontrollü KCl replasmanıyla K⁺ ≥ 3,5 mEq/L hedeflenir.',
    },
    {
      condition: 'Serum K⁺ 3,0–3,4 mEq/L + Kardiyak/Majör Cerrahi, Digoksin, KAH/KKY veya Uzun QTc',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele / Önce ≥ 3,5–4,0 Hedefle',
      detail:
        'İndüksiyon katekolaminleri ve hafif hiperventilasyon bile bu sınır değeri < 2,6–2,8 mEq/L’ye düşürüp malign aritmi tetikleyebilir; majör ve kardiyak cerrahi öncesi mutlaka replase edilir.',
    },
    {
      condition: 'Kronik Asemptomatik K⁺ 3,0–3,4 mEq/L (12-Derivasyon EKG Tamamen Normal, Düşük Riskli Cerrahi)',
      decision: 'individualize',
      decisionLabel: 'Bireyselleştir (Normokapni · QT İlaçsız · TOF)',
      detail:
        'Digoksin, akut iskemi ve uzun QTc yoksa kısa ve düşük riskli cerrahide bireyselleştirilerek ilerlenebilir; ancak intraoperatif kesin normokapni, dekstrozsuz sıvı, Mg²⁺ kontrolü ve kantitatif TOF zorunludur.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Şiddet, Hız ve Nöromusküler Muayene: Akut (< 48 sa) vs kronik seyri belirle; kas güçsüzlüğü, kramp, kabızlık/ileus, çarpıntı, senkop ve solunum eforunu değerlendir. Tirotoksikoz, ağır bulantı-kusma (bulimiya/pilor stenozu), diyare, bağırsak hazırlığı veya yoğun diüretik/laksatif kullanımını sorgula.',
        'Kardiyak Risk Taraması: Digoksin kullanımı, kalp yetersizliği, koroner arter hastalığı, konjenital/edinsel uzun QT ve QT uzatan kronik ilaçları (amiodaron, sotalol, antipsikotik, makrolid/florokinolon) mutlaka not et.',
      ],
      diagnosticsAndLabs: [
        'Acil 12-Derivasyon EKG & Doğrulama: DII ve V2–V4’te T düzleşmesi, ST çökmesi, U dalgası (> 1 mm), QU/QTc uzaması ve ventriküler ektopi tara. Lökosit > 100.000/mm³ ise heparinize kan gazıyla psödohipokalemiyi dışla.',
        'Zorunlu Eşlikçi Biyokimya: Serum Mg²⁺ (ROMK kilidi — < 2,0 mg/dL ise mutlaka düzelt!), Na⁺ (Edelman/ODS uyarısı!), Ca²⁺, PO₄³⁻ (refeeding!), kreatinin/eGFR, kan şekeri (DKA!) ve arteriyel/venöz kan gazı (asit-baz durumu).',
        'Etiyoloji Net Değilse Spot İdrar Paneli: Spot İdrar K/Cr oranı (< 13 vs ≥ 13 mEq/g) ve metabolik alkaloz eşlik ediyorsa spot İdrar Cl⁻ (< 20 mEq/L = kusma/NG/klor-duyarlı; ≥ 20 = diüretik/hiperaldosteronizm/Bartter-Gitelman).',
      ],
      optimizationAndConsults: [
        'Preoperatif Güvenli Replasman: GİS açıksa oral replasman (Kalinor® / KCl solüsyonu); NPO veya K⁺ < 3,0 ise dekstrozsuz %0,9 SF içinde pompa kontrollü IV KCl + IV MgSO₄ (1,5–3 g) uygula. Her 20–40 mEq sonrası kontrol K⁺ bak (ağır KBY/oligüride ilk seansı 20–30 mEq ile sınırla!).',
        'Acil Cerrahi Zorunluysa: K⁺ < 2,5–3,0 mEq/L veya EKG değişikliği varken hasta acil ameliyata alınıyorsa indüksiyon öncesi SVK + sürekli EKG + defibrilatör pedleri hazırla, IV MgSO₄ 2 g uygula ve intraoperatif kontrollü KCl infüzyonunu başlat.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel vs Rejyonal Anestezi: Rejyonal/nöroaksiyel anestezi stres katekolamin salınımını ve sistemik NMB/QT uzatan ajan yükünü azalttığı için uygun cerrahilerde avantajlıdır; ancak lokal anestezik içerisine gereksiz yüksek doz adrenalin eklemekten kaçınılır (β₂-aracılı K⁺ düşüşü!).',
        'Uzun QU/QT Zemininde İdame: Belirgin QTc/QU uzaması veya ektopi varsa Sevofluran yerine Propofol bazlı TIVA (QTc üzerine nötr) tercih edilebilir.',
      ],
      monitoringAndAccess: [
        'Sürekli 5-Derivasyon EKG & Defibrilatör Hazırlığı: ST/T/U dalgası ve QTc/QU değişimini izlemek için DII + V5 eş zamanlı takip edilir; K⁺ < 3,0 mEq/L veya EKG değişikliği varsa defibrilatör pedleri erişilebilir tutulur.',
        'Santral Venöz Kateter (SVK) & İnvaziv Arteriyel Kateter: K⁺ < 2,5–2,8 mEq/L, hızlı IV KCl ihtiyacı (> 10 mEq/sa veya > 40 mEq/L) veya kardiyak/majör cerrahide SVK ve sık kan gazı K⁺ kontrolü (her 1–2 sa) için arteriyel kateter yerleştirilir.',
        'Kantitatif Nöromusküler Monitörizasyon (TOF): NDNMB uzaması nedeniyle indüksiyondan ekstübasyona dek kantitatif TOF monitörizasyonu (ekstübasyon hedefi TOF ≥ 0,95) zorunludur.',
      ],
      airwayManagement: [
        'İleus / Aspirasyon & Yeterli Analjezi: Orta-şiddetli hipokalemide (< 3,0) paralitik ileus ve gecikmiş mide boşalması olasılığına karşı aspirasyon koruması (gerekirse modifiye RSI) uygulanır. Laringoskopi sırasında ani katekolamin patlamasını (ve buna bağlı ek −0,4–0,8 mEq/L K⁺ düşüşünü) önlemek için yeterli indüksiyon derinliği ve opioid analjezisi sağlanır.',
      ],
      inductionAndMaintenance: [
        'Anestezik & NMB Titrasyonu: NDNMB (roküronyum/vekuronyum) başlangıç ve idame dozları titre edilerek azaltılır. Süksinilkolin hipokalemide mutlak kontrendike değildir (K⁺’yı geçici +0,5 mEq/L artırır), ancak ağır hipokalemik rabdomiyoliz veya paralizi eşlik ediyorsa tercih edilmez; Roküronyum + Sugammadeks daha öngörülebilir güvenlik sunar.',
        'PONV & Analjezi Seçimi: QTc’yi uzatan Droperidol, Haloperidol ve yüksek doz Ondansetron yerine Deksametazon ve Propofol TIVA tercih edilir; perioperatif stres/ağrı kontrolüyle katekolamin aracılı K⁺ düşüşü engellenir.',
      ],
      ventilationFluidPosition: [
        'Kesin Normokapni Kuralı: EtCO₂ 35–40 mmHg (PaCO₂ 35–45 mmHg) aralığında tutulur; kazara hiperventilasyonun (PaCO₂ < 30 mmHg) saniyeler-dakikalar içinde serum K⁺’yı çökertip Torsades tetikleyebileceği unutulmaz.',
        'Dekstrozsuz Sıvı & KCl Pompa Güvenliği: İntraoperatif dekstroz içeren sıvılar ve gereksiz NaHCO₃ kullanılmaz; IV KCl yalnızca dekstrozsuz %0,9 NaCl içinde, ayrı ve etiketli elektronik infüzyon pompasıyla (periferik ≤ 10 mEq/sa, SVK ≤ 20 mEq/sa) verilir, hızlı sıvı bolusu verilen ana hattan ASLA takılmaz!',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95 & Normokapnik Ekstübasyon: Hipokalemi hem diyafram gücünü azaltır hem NDNMB etkisini uzatır; ekstübasyon öncesi kantitatif TOF ≥ 0,95 doğrulanır (uygun vakada Sugammadeks), son kan gazı K⁺/Mg²⁺ kontrol edilir ve bradikardi/ajitasyonsuz yumuşak derlenme sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Telemetri / YBÜ İzlemi: Preoperatif K⁺ < 3,0 mEq/L olan, intraoperatif IV KCl/MgSO₄ alan, EKG değişikliği/ektopi gelişen veya şift hipokalemisi (rebound hiperkalemi riski!) bulunan hastalar postoperatif sürekli EKG telemetrisi ve 2–4 saatte bir serum K⁺/Mg²⁺ takibiyle izlenir.',
      ],
      analgesiaStrategy: [
        'Stres-Koruyucu & QT-Güvenli Analjezi: Ağrı kaynaklı katekolamin deşarjı postoperatif K⁺’yı tekrar düşürebileceğinden rejyonal blok, parasetamol ve titre opioidlerle etkin analjezi sağlanır; QT uzatan adjuvan/antiemetiklerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Rebound Hiperkalemi Uyanıklığı: İntraoperatif hipotermi ısındığında, tirotoksik periyodik paralizi düzeldiğinde veya yüksek doz KCl sonrası oligüri geliştiğinde potasyum hücre dışına dönerek saatler içinde tehlikeli hiperkalemi yapabilir — ilk 12–24 saat kontrol K⁺ ihmal edilmez.',
        'Altta Yatan Neden & İlaç Düzenlemesi: Tiazid/kıvrım diüretik, laksatif veya steroid gereksinimi gözden geçirilir; kalıcı hipokalemide potasyum tutucu ajan (spironolakton/amilorid) veya oral K⁺/Mg²⁺ desteği planlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hypokalemia-etiology-dka-shift',
      title: 'Spot İdrar K/Cr Etiyoloji Ayrımı, DKA K⁺ < 3,3 Kilidi & Şift Rebound Uyarısı',
      badge: 'Tanı & Fizyoloji',
      tone: 'indigo',
      items: [
        'Spot İdrar K/Cr Oranı (TTKG Yerine): < 13 mEq/g (< 1,5 mEq/mmol Cr) veya spot idrar K⁺ < 20 mEq/L → böbrek K⁺’yı koruyor (diyare, laksatif, düşük alım, transselüler şift). ≥ 13 mEq/g → uygunsuz renal kayıp (asit-baz ve kan basıncıyla daralt!).',
        'Renal Kayıp Alt Sınıflaması: Metabolik asidoz → Tip 1/Tip 2 RTA, asetazolamid, DKA; Metabolik alkaloz + Normotansif → Kusma/NG drenajı (İdrar Cl⁻ < 20 mEq/L — mide sıvısındaki K⁺ düşüktür, asıl kayıp ikincil aldosteronizm + HCO₃⁻ anyon yüküyle böbrektendir!), diüretik, Bartter/Gitelman; Metabolik alkaloz + Hipertansiyon → Primer hiperaldosteronizm, Cushing, renovasküler HT, Liddle.',
        'DKA / HHS Potasyum Kuralı (ADA 2024): Başvuru K⁺ normal (4,2) görünse bile 3–5 mEq/kg (200–350 mEq) gerçek total açık vardır. K⁺ < 3,3 mEq/L → İNSÜLİN BAŞLAMA (%0,9 SF + 20–40 mEq/sa KCl → K⁺ ≥ 3,3–3,5); K⁺ 3,3–5,2 → insülinle birlikte her litre sıvıya 20–30 mEq KCl ekle; yalnızca K⁺ > 5,2–5,3 ise potasyumsuz başla ve 2 saatte bir kontrol et.',
        'Transselüler Şift & Rebound Hiperkalemi: Tirotoksik/ailesel periyodik paralizi, insülin, salbutamol, akut alkaloz ve hipotermide total K⁺ normaldir; yüksek doz KCl saatler içinde ölümcül rebound hiperkalemi yapar (tirotoksik paralizide düşük doz KCl + Propranolol!).',
      ],
    },
    {
      id: 'hypokalemia-kcl-matrix',
      title: 'Güvenli KCl Replasman Matrisi (Oral · Periferik · SVK · Perfüzör · KBY)',
      badge: 'High-Alert Doz',
      tone: 'amber',
      items: [
        'Oral / Enteral (İlk Tercih — GİS Açık, Asemptomatik): Kalinor® efervesan (40 mEq K⁺) veya KCl solüsyonu — günde bölünmüş 40–80 mEq (en güvenli, flebitsiz yol).',
        'Periferik Venöz Yol: Maksimum derişim ≤ 40 mEq/L (> 60 mEq/L kimyasal flebit/nekroz!), maksimum hız ≤ 10 mEq/sa; taşıyıcı daima dekstrozsuz %0,9 NaCl (SF).',
        'Santral Venöz Kateter (SVK) & Perfüzör 50 mL Kuralı: Standart ≤ 80–100 mEq/L, sıvı kısıtlı YBÜ perfüzörde ≤ 400 mEq/L (ör. 20 mL [%7,5 KCl = 20 mEq] + 30 mL SF = toplam 50 mL!); rutin hız ≤ 20 mEq/sa, yaşamı tehdit eden aritmi/paralizi + sürekli EKG ile ≤ 40 mEq/sa.',
        'Magnezyum & KBY / Oligüri Koruması: Mg²⁺ < 2,0 mg/dL ise eş zamanlı 1–2 ampul %15 MgSO₄ (1,5–3 g IV) ver; ağır KBY (eGFR < 30) veya oligüride ilk seansı 20–30 mEq ile sınırla ve her 20–40 mEq replasman sonrası kontrol K⁺ bak.',
      ],
      note: 'Hasta bazlı KCl seyreltme, periferik/SVK hız sınırı ve eGFR güvenliği için aşağıdaki Potasyum Hesaplayıcısı ve İnteraktif İnfografik kısayollarını kullanabilirsiniz.',
    },
  ],
  crisisProtocol: {
    title: 'Hipokalemik Torsades de Pointes / Malign Aritmi & Ağır Kas Paralizisi Krizi',
    subtitle:
      'İntraoperatif hiperventilasyon, katekolamin artışı veya QT uzatan ilaçların tetiklediği ani polimorfik VT/VF ve solunum kas felci yönetimi',
    triggers: [
      'Sınırda hipokalemik (K⁺ 2,8–3,2 mEq/L) hastada indüksiyon katekolamin deşarjı + kazara hiperventilasyon (PaCO₂ < 30 mmHg)',
      'Hipokalemi + hipomagnezemi zemininde QT uzatan ilaçlar (ondansetron, droperidol, haloperidol, amiodaron) veya digoksin kullanımı',
      'DKA/HHS’de K⁺ < 3,3 mEq/L iken insülin veya dekstrozlu sıvı başlatılması',
    ],
    recognition: [
      'EKG / Monitör: Belirginleşen U dalgası, uzayan QU/QTc (> 500 ms), R-on-T PVC’ler, dönen aksa sahip polimorfik VT (Torsades de Pointes), VF veya digoksin ilişkili bidireksiyonel VT / ileri AV blok',
      'Solunumsal / Nöromusküler: Ekstübasyon sonrası derin kas güçsüzlüğü, sığ solunum/hiperkapni, düşük tidal hacim veya ağır (< 2,5 mEq/L) asendan paralizi',
    ],
    immediateSteps: [
      '1. TORSADES DE POINTES / NABIZSIZ VT-VF İSE: Hemodinami bozuk veya nabızsızsa DERHAL senkronize olmayan defibrilasyon + KPR uygula! Eş zamanlı (serum Mg²⁺ normal olsa bile!) IV MgSO₄ 2 g (1–2 dk’da) uygula ve gerekirse 5–15 dk sonra tekrarla!',
      '2. K⁺ DÜŞÜŞÜNÜ DURDUR VE SVK’DAN HIZLI KONTROLLÜ KCl BAŞLA: Hiperventilasyonu derhal kes (EtCO₂ 35–40 mmHg), dekstrozlu sıvıları/insülini/β₂-agonistleri/QT uzatan ajanları durdur! SVK üzerinden sürekli EKG altında pompa ile 20–40 mEq/sa KCl (%0,9 SF içinde — ASLA puşe etme!) başlat; hedef K⁺ ≥ 4,0–4,5 ve Mg²⁺ ≥ 2,0–2,5 mg/dL!',
      '3. DİRENÇLİ / DURAKLAMA BAĞIMLI (PAUSE-DEPENDENT) TORSADES & PARALİZİDE: Tekrarlayan Torsades’te kalp hızını 90–110/dk tutmak için geçici overdrive pacing (veya izoproterenol) uygula (Amiodaron KULLANMA — QTc’yi daha da uzatır!). Ağır hipokalemik solunum paralizisinde erken entübasyon + normokapnik ventilasyon + kontrollü KCl/MgSO₄ uygula!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Anestezi Acilleri: Malign Aritmiler & Torsades Kriz Protokolünü Aç',
  },
  quickChecklist: [
    '12-derivasyon EKG (U dalgası, ST çökmesi, QU/QTc, ektopi) ve aşırı lökositozda (> 100.000) heparinize kan gazıyla psödohipokalemi kontrol edildi',
    'Elektif cerrahi eşiği doğrulandı (akut < 3,0 veya EKG/digoksin < 3,5 = ertele; kardiyak/majör cerrahi hedefi ≥ 3,5–4,0 mEq/L)',
    'Serum Mg²⁺ ölçüldü ve < 2,0 mg/dL ise (ROMK kilidi) IV MgSO₄ (1,5–3 g) planlandı; DKA’da K⁺ < 3,3 iken insülin başlanmadığı doğrulandı',
    'Transselüler şift (rebound ↑K⁺ riski!) ile gerçek total açık ayrıldı; eşlik eden kronik hiponatremide Edelman Na⁺ artışı hesaba katıldı',
    'IV KCl taşıyıcısı dekstrozsuz %0,9 NaCl olarak seçildi, puşe yasaklandı, pompa sınırları (periferik ≤ 40 mEq/L & ≤ 10/sa; SVK ≤ 20/sa) çift doğrulandı',
    'İntraoperatif kesin normokapni (EtCO₂ 35–40 mmHg), QT-güvenli ilaç seçimi ve ekstübasyon öncesi kantitatif TOF ≥ 0,95 planlandı',
  ],
  contextualLinks: [
    {
      label: 'Potasyum Bozuklukları İnteraktif İnfografik (Hipokalemi / Hiperkalemi · EKG · Vakalar)',
      href: '#infografik=potassium-disorders-icu',
      badge: 'İnfografik',
    },
    {
      label: 'Potasyum Replasman Hesaplayıcısı (Periferik / SVK / Perfüzör · eGFR · ROMK)',
      href: '#tedavi=potassium',
      badge: 'Hesaplayıcı',
    },
    {
      label: 'Hiperkalemi (Zıt Potasyum Spektrumu · Rebound Hiperkalemi & Süksinilkolin Yasağı)',
      href: '#arac=comorbidities&sub=hyperkalemia',
      badge: 'Renal',
    },
    {
      label: 'Magnezyum Sülfat Protokolü (ROMK Kilidi & Torsades de Pointes İlk Basamak)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
    {
      label: 'Malign Aritmiler Kriz Protokolü (Torsades de Pointes · VT/VF Yönetimi)',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil',
    },
    {
      label: 'Uzun QT Sendromu (Hipokalemi & QTc > 500 ms · Torsades Koruması)',
      href: '#arac=comorbidities&sub=long-qt-syndrome',
      badge: 'Aritmi',
    },
    {
      label: 'Yatak Başı AKG & Elektrolit Analizi (Hipokloremik Alkaloz · İdrar Cl⁻ < 20)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Diabetes Mellitus (DKA / HHS · K⁺ < 3,3 İnsülin Yasağı & Total Açık)',
      href: '#arac=comorbidities&sub=diabetes-mellitus',
      badge: 'Endokrin',
    },
    {
      label: 'Ağır Malnütrisyon & Yeme Bozuklukları (Bulimiya Hipokalemisi & Refeeding Sendromu)',
      href: '#arac=comorbidities&sub=malnutrition-and-eating-disorders',
      badge: 'Özel Pop.',
    },
    {
      label: 'Hiponatremi (Edelman Denklemi: KCl Replasmanının Serum Na⁺’yı Yükseltmesi & ODS)',
      href: '#arac=comorbidities&sub=hyponatremia',
      badge: 'Renal',
    },
    {
      label: 'Roküronyum Protokolü (Hipokalemide NDNMB Uzaması & Doz Titrasyonu)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Kantitatif TOF ≥ 0,95 Tam Nöromusküler Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Kardalas E, Paschou SA, Anagnostis P, et al. Hypokalemia: a clinical update. Endocr Connect. 2018;7(4):R135–R146 & Palmer BF, Clegg DJ. Physiology and Pathophysiology of Potassium Homeostasis. Adv Physiol Educ. 2016;40(4):480–490.',
      type: 'textbook',
      note: 'Transselüler şift mekanizmaları, non-lineer total vücut potasyum açığı, ROMK kanalı–magnezyum kilidi ve spot İdrar K/Cr ayırıcı tanı algoritması.',
    },
    {
      citation:
        'Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic Crises in Adults With Diabetes: A Consensus Report (ADA / EASD / JBDS / AACE / DTS). Diabetes Care. 2024;47(8):1257–1275.',
      type: 'guideline',
      note: 'DKA ve HHS’de K⁺ < 3,3 mEq/L iken insülin başlanmaması ve K⁺ 3,3–5,2 aralığında sıvıya 20–30 mEq/L KCl eklenmesi kuralı.',
    },
    {
      citation:
        'ISMP (Institute for Safe Medication Practices). High-Alert Medications in Acute Care Settings — Concentrated Potassium Chloride Safety Standards & AHA / ERC Adult Advanced Life Support Guidelines (Torsades de Pointes & Electrolyte Arrest).',
      type: 'guideline',
      note: 'Konsantre KCl puşe yasağı, periferik/SVK derişim ve infüzyon hızı güvenlik sınırları ile Torsades de Pointes acil MgSO₄/overdrive yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Fluid, Electrolyte, and Acid-Base Disorders & Miller’s Anesthesia (9th Ed.).',
      type: 'textbook',
      note: 'Perioperatif hipokalemi elektif erteleme eşikleri, intraoperatif hiperventilasyon/katekolamin K⁺ düşüşü, NDNMB uzaması ve digoksin toksisitesi etkileşimi.',
    },
  ],
};
