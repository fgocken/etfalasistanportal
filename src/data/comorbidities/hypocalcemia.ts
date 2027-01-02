import { ComorbidityDefinition } from '../../types/comorbidities';

export const hypocalcemia: ComorbidityDefinition = {
  id: 'hypocalcemia',
  name: 'Hipokalsemi (İyonize Ca²⁺, Masif Transfüzyon Sitratı, Post-Tiroidektomi & Aç Kemik)',
  englishName: 'Hypocalcemia',
  shortCode: 'Hipokalsemi · iCa²⁺ & Sitrat',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['endokrin_metabolik', 'kardiyovaskuler', 'norolojik_noromuskuler'],
  aliases: [
    'Hypocalcemia',
    'Hipokalsemi',
    'Düşük Kalsiyum',
    'İyonize Kalsiyum',
    'iCa',
    'Sitrat Toksisitesi',
    'Sitrat Şelasyonu',
    'Masif Transfüzyon Hipokalsemisi',
    'Hipoparatiroidizm',
    'Post-Tiroidektomi Hipokalsemisi',
    'Aç Kemik Sendromu',
    'Hungry Bone Syndrome',
    'Tetani',
    'Laringospazm',
    'Chvostek',
    'Trousseau',
    'Calcium Picken',
    'Kalsiyum Glukonat',
    'Kalsiyum Klorür',
    'DiGeorge Sendromu',
  ],
  tags: [
    {
      label: 'Doğrudan iCa²⁺ (< 1,10 · Kritik < 0,80–0,90 mmol/L) · Hiperventilasyon (+0,1 pH = −0,04–0,05 iCa²⁺!)',
      tone: 'rose',
    },
    {
      label: 'Anestezide Maskelenen Tetani: Vazopresör Dirençli Şok · QTc ↑ · Faktör IV Koagülopati · Laringospazm',
      tone: 'amber',
    },
    {
      label: 'TR %10 Ampul (~95 mg): 1–2 Ampul (Şokta 3 ≈ 1 g CaCl₂) · Kan Ürünü / NaHCO₃ / Seftriakson / Fosfatla Aynı Hat ✕',
      tone: 'indigo',
    },
    {
      label: 'Mg²⁺ < 2,0 → 1,5 g MgSO₄ ≥ 1,5–2 sa Yavaş IV (Ayrı Hat!) · Sepsis > 0,80 Marino · NDNMB Uzar (TOF ≥ 0,95)',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'ESAIC Massive Bleeding 2023 · ESE Hypoparathyroidism · Marino ICU · Stoelting’s 8e',
  summary:
    'Kan gazında doğrudan ölçülen iyonize kalsiyumun (iCa²⁺) < 1,10 mmol/L olmasıyla tanımlanan hipokalsemi; uyanık hastada parestezi, tetani ve stridor yaratırken genel anestezi altında tamamen maskelenerek vazopresöre dirençli hipotansiyon, ST/QTc uzaması, Faktör IV koagülopatisi, non-depolarizan kas gevşetici uzaması ve ekstübasyon sonrası ani laringospazm olarak ortaya çıkar. Anestezi güvenliği; semptomatik veya iCa²⁺ < 0,90 mmol/L elektif vakaların ertelenmesine, normokapninin korunmasına, TR %10 kalsiyum ampulünün uyumsuz ilaç/kan hatlarından ayrı uygulanmasına, eşlik eden hipomagnezeminin yavaş düzeltilmesine ve masif transfüzyon/RCA-CRRT sitrat şelasyonunun sürekli takibine dayanır.',
  redFlagBanner: {
    title: 'Hipokalsemide 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Doğrudan kan gazı iCa²⁺ ölçümü ve hiperventilasyon yasağı: Ameliyathane ve YBÜ’de albüminle düzeltilmiş kalsiyum güvenilmezdir; kan gazında doğrudan iCa²⁺ (< 1,10 mmol/L; kritik < 0,80–0,90 mmol/L) esas alınır. Her +0,1 pH artışı (respiratuvar alkaloz / hiperventilasyon) iCa²⁺’yı ek ~0,04–0,05 mmol/L daha düşürerek tetani ve laringospazmı tetikler — normokapni (EtCO₂ 35–40 mmHg) kesinlikle korunur. 2) Genel anestezide maskelenen 4 kritik bulgu: Sedasyon ve NMB altında Chvostek/Trousseau ve tetani silinir; bunun yerine vazopresöre dirençli hipotansiyon ve derin negatif inotropi (volatiller ve propofolle sinerjik!), izoelektrik ST uzamasına bağlı QTc > 450–470 ms / Torsades, Faktör IV yetersizliğine bağlı koagülopati (masif kanamada "Ölümcül Elmas"), NDNMB bloğunda uzama (TOF ≥ 0,95 şart!) ve ekstübasyon sonrası ani obstrüktif laringospazm gelişir. 3) TR %10 kalsiyum ampulü ve damar yolu uyumsuzluk yasağı: TR standart %10 ampul (~95 mg elementel Ca; 1:1 1 g Ca-glukonat, 3:1 1 g CaCl₂) akut semptomatik veya iCa²⁺ < 0,80–0,90 mmol/L’de 1–2 ampul (100–200 mg elementel Ca; ağır şok/arrestte 3 ampul ≈ 1 g CaCl₂) 50–100 mL sıvıda 10–15 dk yavaş IV (EKG altında) verilir; kan ürünü, NaHCO₃, Seftriakson ve fosfatla AYNI HATTAN ASLA verilmez. 4) Magnezyum kilidi ve Sepsis Paradoksu (Marino Kuralı): Serum Mg²⁺ < 2,0 mg/dL ise PTH salınımı ve hedef organ yanıtı kilitlenir; ayrı IV hattan 1 ampul TR %15 MgSO₄ (1,5 g) en az 1,5–2 saatte yavaş IV verilmeden hipokalsemi düzelmez (hızlı infüzyon > %50 böbrekten atılır). Stabil asemptomatik sepsis hastasında iCa²⁺ > 0,80 mmol/L iken rutin agresif IV bolus mortalite yararı sağlamaz ve hücre içi Ca²⁺ toksisitesini artırabilir. 5) Elektif erteleme ve post-tiroidektomi / Aç Kemik ayrımı: Semptomatik hipokalsemi, QTc uzaması veya iCa²⁺ < 0,90 mmol/L varsa elektif cerrahi ertelenir. Boyun cerrahisi sonrası ilk 6–48 saatte ani stridor/laringospazmda boyun hematomuyla birlikte hipokalsemi ilk akla gelmelidir; cerrahi hipoparatiroidizmde fosfat yüksek (↑ PO₄³⁻), Aç Kemik Sendromunda ise çok düşüktür (↓↓ PO₄³⁻, ↓↓ Mg²⁺).',
  },
  cockpitHighlights: [
    {
      label: 'Doğrudan iCa²⁺ & pH',
      value: 'Kritik < 0,80–0,90 mmol/L',
      detail: 'Normal 1,10–1,30 · Albümin düzeltmesi YBÜ/OR’da güvenilmez · +0,1 pH = −0,04–0,05 iCa²⁺ (Hiperventilasyon ✕!)',
      tone: 'rose',
    },
    {
      label: 'TR %10 Ampul (~95 mg)',
      value: '1–2 Amp (Şokta 3 ≈ CaCl₂)',
      detail: '50–100 mL’de 10–15 dk EKG altında · Kan, NaHCO₃, Seftriakson & Fosfatla Aynı Hat ✕ · İnfüzyon 0,5–1,5 mg/kg/sa',
      tone: 'amber',
    },
    {
      label: 'Mg²⁺ Kilidi & Sepsis',
      value: 'Mg²⁺ ≥ 2,0 · Marino > 0,80',
      detail: '1,5 g MgSO₄ ≥ 1,5–2 sa yavaş IV (ayrı hat!) · Stabil asemptomatik sepsiste > 0,80 rutin bolus ✕',
      tone: 'indigo',
    },
    {
      label: 'Anestezi & Boyun Cerrahisi',
      value: 'Laringospazm · TOF ≥ 0,95',
      detail: 'Volatil/Propofol negatif inotropi ↑ · NDNMB uzar · Masif transfüzyon (Ölümcül Elmas) & RCA-CRRT (Oran > 2,5)',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Nöromusküler Hiperirritabilite vs Miyokardiyal Depresyon Paradoksu: Ekstraselüler iCa²⁺ düştüğünde sinir ve iskelet kası membranındaki voltaj-kapılı Na⁺ kanallarının eşik potansiyeli dinlenim potansiyeline yaklaşır; bu durum spontan depolarizasyon, perioral/parmak ucu parestezi, Chvostek/Trousseau pozitifliği, karpopedal spazm, bronkospazm, laringospazm ve nöbet yaratır. Buna karşın kalp kası ve vasküler düz kasta eksitasyon-kontraksiyon eşleşmesi hücre dışı Ca²⁺ girişine bağımlı olduğundan hipokalsemi şiddetli negatif inotropi, vazodilatasyon, vazopresör direnci ve kardiyak faz 2 plato uzamasına bağlı ST/QTc uzaması (> 450–470 ms → 2:1 AV blok, Torsades) oluşturur.',
    'pH – Albümin Etkileşimi & Hiperventilasyon Kısır Döngüsü: Plazma kalsiyumunun ~%40–45’i albümine bağlıdır ve H⁺ iyonlarıyla aynı negatif bağlanma bölgeleri için yarışır. Akut respiratuvar veya metabolik alkalozda (+0,1 pH) H⁺ iyonları albüminden ayrılır, boşalan yerlere serbest Ca²⁺ bağlanır ve biyolojik aktif iCa²⁺ yaklaşık 0,04–0,05 mmol/L düşer. Bu nedenle anksiyeteli hastanın veya mekanik ventilatörün yarattığı hiperventilasyon sınırda hipokalsemiyi saniyeler-dakikalar içinde akut tetaniye veya ekstübasyon laringospazmına dönüştürür.',
    'Masif Transfüzyon "Ölümcül Elmas" (Faktör IV) & RCA-CRRT Sitrat Akümülasyonu: Eritrosit süspansiyonu, TDP ve trombositlerde antikoagülan olarak bulunan sitrat sistemik dolaşımda serbest iCa²⁺’yı şelatlar; karaciğer yetmezliği, hipotermi veya şokta hepatik sitrat metabolizması (Krebs döngüsü) durduğu için hızla derin hipokalsemi gelişir. Kalsiyum pıhtılaşma kaskadının Faktör IV’ü ve trombosit aktivasyonunun zorunlu kofaktörü olduğundan iCa²⁺ < 0,80–0,90 mmol/L koagülopatiyi derinleştirir (hipotermi + asidoz + koagülopati + hipokalsemi = "Ölümcül Elmas"). Sitratlı CRRT’de (RCA-CRRT) Total Ca (mmol/L) / iCa²⁺ > 2,5 + artan anyon açıklı metabolik asidoz + yükselen Ca infüzyon ihtiyacı sitrat birikimini doğrular.',
    'Post-Tiroidektomi Hipoparatiroidizmi vs Aç Kemik Sendromu & Magnezyum Kilidi: Total tiroidektomi veya radikal boyun diseksiyonu sonrası paratiroid iskemisi/hasarıyla ilk 6–48 saatte gelişen cerrahi hipoparatiroidizmde PTH düşer ve fosfat yükselir (↓ Ca²⁺, ↑ PO₄³⁻). Ağır hiperparatiroidizm veya Graves nedeniyle paratiroidektomi/tiroidektomi sonrası gelişen Aç Kemik Sendromunda (Hungry Bone) ise osteoblastik kemik yapımı hızla devam ettiğinden dolaşımdaki Ca²⁺, PO₄³⁻ ve Mg²⁺ kemiğe hücum eder (↓↓ Ca²⁺, ↓↓ PO₄³⁻, ↓↓ Mg²⁺, ↑ ALP) ve günlerce yüksek doz sürekli IV kalsiyum gerektirir. Serum Mg²⁺ < 2,0 mg/dL varlığında ise PTH salınımı ve hedef organ yanıtı kilitlendiğinden Mg²⁺ düzeltilmeden hipokalsemi dirençli kalır.',
  ],
  severityClassification: {
    title: 'Hipokalsemi Şiddeti (Doğrudan iCa²⁺) ve Perioperatif Karar Evrelemesi',
    rows: [
      {
        stage: 'Evre 1 — Hafif Asemptomatik (iCa²⁺ 0,90–1,09 mmol/L · Normal QTc)',
        criteria:
          'Hemodinami stabil, QTc normal, nöromusküler semptom yok; kronik D vitamini eksikliği veya stabil YBÜ sepsisi.',
        anestheticImplication:
          'BİREYSELLEŞTİR / SEPSİSTE MARİNO KURALI. Stabil asemptomatik sepsis hastasında iCa²⁺ > 0,80 iken rutin agresif IV bolus önerilmez; ameliyatta normokapni ve seri iCa²⁺ izlemi sağlanır.',
      },
      {
        stage: 'Evre 2 — Orta / Perioperatif Erteleme Eşiği (iCa²⁺ 0,80–0,89 mmol/L veya QTc Uzaması)',
        criteria:
          'Perioral/el-ayak parestezisi, Chvostek/Trousseau pozitifliği, QTc > 450–470 ms, hafif hipotansiyon/NDNMB uzaması.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! IV TR %10 kalsiyum + Mg²⁺ kontrolü ile iCa²⁺ > 0,90–1,00 mmol/L ve normal QTc sağlanmadan elektif vakaya alınmaz.',
      },
      {
        stage: 'Evre 3 — Şiddetli / Semptomatik (iCa²⁺ < 0,80 mmol/L · Tetani · Laringospazm · Şok · Nöbet)',
        criteria:
          'Karpopedal spazm, stridor/laringospazm, bronkospazm, nöbet, vazopresöre dirençli hipotansiyon/kalp yetersizliği, Torsades.',
        anestheticImplication:
          'ACİL MÜDAHALE! Derhal 1–2 ampul (şok/arrestte 3 ampul ≈ 1 g CaCl₂) TR %10 kalsiyum IV (10–15 dk EKG altında) + Mg²⁺ düzeltmesi + normokapni.',
      },
      {
        stage: 'Evre 4 — Devam Eden Aktif Şelasyon / Tüketim (Masif Transfüzyon · RCA-CRRT · Pankreatit · Aç Kemik)',
        criteria:
          'Hızlı TDP/ES/trombosit transfüzyonu, sitratlı CRRT (Total Ca / iCa²⁺ > 2,5), akut pankreatit saponifikasyonu veya paratiroidektomi sonrası Aç Kemik.',
        anestheticImplication:
          'SÜREKLİ IV İNFÜZYON ŞART! Bolus etkisi 30–60 dk’da redistribüsyonla geriler; 0,5–1,5 mg/kg/sa sürekli IV kalsiyum (SVK konsantre veya FDA periferik dilüsyon) + 30–60 dk’da bir kan gazı iCa²⁺ titrasyonu!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Ameliyathane ve YBÜ’de Yalnız Doğrudan Kan Gazı iCa²⁺ Kullan; Hiperventilasyondan Kaçın',
      content:
        'Kritik ve perioperatif hastada albüminle düzeltilmiş kalsiyum formülleri pH ve protein bağlanma değişimleri nedeniyle yanıltıcıdır; doğrudan kan gazı iCa²⁺ (< 1,10 mmol/L; kritik < 0,80–0,90 mmol/L) ölçülür. Mekanik ventilasyonda her +0,1 pH yükselişi (respiratuvar alkaloz) iCa²⁺’yı ~0,04–0,05 mmol/L daha düşürür; normokapni (EtCO₂ 35–40 mmHg) kesinlikle korunur.',
    },
    {
      number: 2,
      title: 'TR %10 Kalsiyum Ampul Dozlama & Damar Yolu Uyumsuzluk Yasağı',
      content:
        'TR standart %10 kalsiyum ampulü (~95 mg elementel Ca; Calcium Picken, Calciosel, Calciles, Calpines) yurtdışı 1 g Ca-glukonat ile 1:1, 1 g CaCl₂ ile 3:1 eşdeğerdir. Semptomatik hipokalsemi veya iCa²⁺ < 0,80–0,90 mmol/L’de 1–2 ampul (100–200 mg elementel Ca; ağır şok/arrestte 3 ampul ≈ 1 g CaCl₂) 50–100 mL %0,9 NaCl veya %5 D içinde 10–15 dk yavaş IV (sürekli EKG altında!) uygulanır. Kan ürünleri (pıhtılaşma!), NaHCO₃ (CaCO₃ çökeltisi!), Seftriakson (ölümcül çökelme!) ve fosfatla AYNI HATTAN ASLA verilmez.',
    },
    {
      number: 3,
      title: 'Sürekli İnfüzyonda SVK vs FDA Periferik Dilüsyonu (Kalsinozis Kutis Koruması)',
      content:
        'Bolus kalsiyumun pik etkisi 30–60 dk içinde redistribüsyonla söner; masif transfüzyon, RCA-CRRT, akut pankreatit ve Aç Kemik Sendromunda 0,5–1,5 mg/kg/sa sürekli infüzyon gerekir. Yüksek derişimli sürekli kalsiyum periferik damarda kalsinozis kutis ve doku nekrozu yapar: SVK’da 10 ampul TR (100 mL) + 100 mL sıvı = 200 mL (~4,75 mg/mL; 70 kg için ~7–22 mL/sa), periferik hatta ise FDA DailyMed seyreltmesiyle 10 ampul TR + 900 mL = 1.000 mL (~0,95 mg/mL) kullanılıp 30–60 dk’da bir kan gazı iCa²⁺ ile titre edilir.',
    },
    {
      number: 4,
      title: 'Magnezyum Kilidini Yavaş İnfüzyonla Çöz & Sepsis Paradoksunu (Marino Kuralı) Unutma',
      content:
        'Serum Mg²⁺ < 2,0 mg/dL olduğunda PTH salınımı ve hedef organ PTH yanıtı baskılanır; rutin hipokalsemi replasmanında 1 ampul TR %15 MgSO₄ (1,5 g) ayrı bir IV hattan en az 1,5–2 saatte yavaş infüzyonla verilmeden iCa²⁺ kalıcı düzelmez (15–30 dk hızlı infüzyon > %50 böbrekten boşa atılır; 5–15 dk bolus yalnızca acil Torsades’te uygulanır). Stabil asemptomatik sepsis hastasında iCa²⁺ > 0,80 mmol/L ve QTc normalse rutin agresif IV kalsiyum bolusu mortaliteyi azaltmaz, hücre içi Ca²⁺ yüklenmesiyle organ hasarını artırabilir.',
    },
    {
      number: 5,
      title: 'Anestezik Negatif İnotropi, NDNMB Uzaması (TOF ≥ 0,95) ve Masif Transfüzyon Hedefi',
      content:
        'Hipokalsemi volatil ajanlar ve Propofolün negatif inotropik etkisini belirgin biçimde derinleştirir ve vazopresör yanıtını kırar; indüksiyon dozları titre edilir (şokta Etomidat/Ketamin avantajlıdır). Azalmış presinaptik ACh salınımı nedeniyle non-depolarizan NMB (roküronyum, vekuronyum, atrakuryum) bloğu uzar — kantitatif TOF ≥ 0,95 doğrulanmadan ekstübe edilmez. Masif transfüzyonda (özellikle TDP/trombosit yükünde ve karaciğer hastasında) her 4–6 ünitede bir kan gazı iCa²⁺ ölçülüp hedef iCa²⁺ > 0,90 mmol/L (ESAIC 2023: tercihen 1,10–1,30 mmol/L) korunur.',
    },
    {
      number: 6,
      title: 'Boyun Cerrahisi Sonrası Stridor/Laringospazm & Aç Kemik Sendromu Takibi',
      content:
        'Total tiroidektomi, paratiroidektomi ve radikal boyun diseksiyonu sonrası ilk 6–48 saatte seri iCa²⁺ takibi şarttır. Ekstübasyon anında veya PACU’da gelişen ani inspiratuvar stridor ve laringospazmda boyun hematomu (yara açma acili!) ve rekürren laringeal sinir hasarıyla birlikte akut hipokalsemi ilk akla gelmelidir. Paratiroidektomi sonrası Aç Kemik Sendromunda fosfatın yüksek değil çok düşük (↓↓ PO₄³⁻, ↓↓ Mg²⁺) olması cerrahi hipoparatiroidizmden ayırır ve agresif sürekli IV Ca²⁺ + Mg²⁺ + fosfat + kalsitriol gerektirir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'İyonize Kalsiyum (iCa²⁺ — Perioperatif & MTP Hedefi)',
      direction: 'up',
      target: 'Elektif ≥ 1,00–1,10 · Acil / MTP > 0,90–1,10 mmol/L',
      rationale:
        'iCa²⁺ < 0,90 mmol/L negatif inotropi, vazopresör direnci, koagülopati (Faktör IV) ve laringospazm riskini keskin artırır; ESAIC 2023 masif kanamada normal iCa²⁺ korunmasını önerir.',
    },
    {
      parameter: 'Ventilasyon & Asit-Baz (EtCO₂ / pH)',
      direction: 'stable',
      target: 'Normokapni: EtCO₂ 35–40 mmHg · pH 7,35–7,45 (Alkaloz ✕)',
      rationale:
        'Her +0,1 pH yükselmesi iCa²⁺’yı ~0,04–0,05 mmol/L daha aşağı çekerek sınırda hipokalsemiyi tetani/laringospazma çevirir.',
    },
    {
      parameter: 'Serum Magnezyum (PTH Salınımı & Yanıtı)',
      direction: 'up',
      target: 'Mg²⁺ ≥ 2,0 mg/dL (Yavaş ≥ 1,5–2 sa IV · Ayrı Hat)',
      rationale:
        'Hipomagnezemi fonksiyonel hipoparatiroidizm ve PTH direnci yapar; Mg²⁺ düzeltilmeden hipokalsemi tedaviye dirençli kalır.',
    },
    {
      parameter: 'QTc & Kardiyak Kontraktilite',
      direction: 'stable',
      target: 'QTc < 450–470 ms · OAB ≥ 65 mmHg · Bradikardiden Kaçın',
      rationale:
        'Hipokalsemi izoelektrik ST uzamasıyla QTc’yi uzatır ve volatil/propofol negatif inotropisiyle derin hipotansiyon oluşturur.',
    },
    {
      parameter: 'RCA-CRRT Sitrat Güvenlik Oranı',
      direction: 'stable',
      target: 'Total Ca (mmol/L) / Sistemik iCa²⁺ ≤ 2,5 (Sistemik iCa²⁺ 1,10–1,20)',
      rationale:
        'Oran > 2,5 + artan anyon açıklı asidoz + yükselen Ca infüzyon ihtiyacı hepatik sitrat birikimini gösterir (Qb düşür / Qd artır / sitratsız moda geç).',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Kalsiyumun Kan Ürünleri, NaHCO₃, Seftriakson veya Fosfatla Aynı Damar Yolundan Verilmesi',
        detail:
          'Sitratlı kan ürününde hat içi pıhtılaşma, NaHCO₃ ile CaCO₃ çökeltisi, fosfatla kalsiyum-fosfat çökeltisi ve Seftriaksonla özellikle yenidoğan/kritik hastada ölümcül mikrovasküler çökelme oluşturur.',
        alternative: 'Kalsiyumu daima ayrı, etiketli bir damar yolundan veya SVK’nın bağımsız lümeninden uygula.',
      },
      {
        agent: 'Hiperventilasyon / İyatrojenik Alkaloz ve Gereksiz Sodyum Bikarbonat',
        detail:
          'Her +0,1 pH artışı serbest iCa²⁺’yı albümine bağlayarak ~0,04–0,05 mmol/L düşürür; anestezi altında şok/QTc uzaması, ekstübasyonda ani laringospazm tetikler.',
        alternative: 'Kesin normokapni (EtCO₂ 35–40 mmHg) koru; NaHCO₃ gerekirse ayrı hattan iCa²⁺ destekleyerek ver.',
      },
      {
        agent: 'Periferik Damardan Konsantre Sürekli Kalsiyum İnfüzyonu veya CaCl₂ Uygulaması',
        detail:
          'Periferik ekstravazasyonda şiddetli kalsinozis kutis, cilt ve yumuşak doku nekrozu yapar.',
        alternative: 'Konsantre sürekli infüzyon ve CaCl₂ için SVK kullan; periferik sürekli infüzyon zorunluysa FDA DailyMed dilüsyonu (10 ampul TR + 900 mL = 1.000 mL, ~0,95 mg/mL) uygula.',
      },
      {
        agent: 'Stabil Asemptomatik Sepsis Hastasında iCa²⁺ > 0,80 mmol/L İken Rutin Agresif IV Kalsiyum Bolusu',
        detail:
          'Marino kuralına göre stabil sepsiste mortalite yararı yoktur; hücre içi kalsiyum yüklenmesiyle mitokondriyal/organ hasarını artırabilir.',
        alternative: 'Semptomatik tablo, QTc uzaması veya iCa²⁺ < 0,80–0,90 mmol/L dışında sepsisi ve alkalozu tedavi ederek seri iCa²⁺ izle.',
      },
    ],
    caution: [
      {
        agent: 'Volatil Anestezikler (Sevofluran, Desfluran, İzofluran) ve Propofol',
        detail:
          'Hem volatiller hem Propofol miyokard içi Ca²⁺ mobilizasyonunu azaltarak hipokalseminin negatif inotropisini ve hipotansiyonunu şiddetlendirir; ayrıca yüksek MAC Sevofluran QTc’yi uzatabilir.',
        alternative: 'Önce iCa²⁺’yı > 0,90–1,00 mmol/L üzerine çıkar; hemodinamik instabilitede Etomidat/Ketamin ve düşük doz titre indüksiyon kullan.',
      },
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Roküronyum, Vekuronyum, Atrakuryum)',
        detail:
          'Presinaptik ACh salınımı Ca²⁺ bağımlı olduğundan hipokalsemi non-depolarizan NMB etkisini potansiyalize eder ve uzatır.',
        alternative: 'Başlangıç/idame dozunu titre et, kantitatif TOF monitörizasyonu kullan ve TOF ≥ 0,95 (gerekirse Sugammadeks) ile ekstübe et.',
      },
      {
        agent: 'Hızlı IV Kalsiyum Bolusu (Özellikle Digoksin Kullanan Hastada) & Hızlı MgSO₄ İnfüzyonu',
        detail:
          'Çok hızlı IV kalsiyum (> 1–2 dk) bradikardi, vazospazm, bulantı ve digoksin zemininde aritmi tetikleyebilir; hızlı MgSO₄ infüzyonu (15–30 dk) ise > %50 renal kayıp ve hipotansiyon yapar.',
        alternative: 'Kalsiyumu 10–15 dk’da EKG altında yavaş ver (digoksinde daha yavaş/dikkatli); rutin MgSO₄’ı (1,5 g) ayrı hattan ≥ 1,5–2 saatte uygula.',
      },
      {
        agent: 'Denosumab / Bifosfonatlar (Özellikle KBH’de) & Uzun Süreli PPI / Aminoglikozid',
        detail:
          'Denosumab ve Zoledronik asit KBH’de (CrCl < 30) haftalar süren derin ve dirençli hipokalsemi yapar (FDA Kara Kutu Uyarısı); PPI’lar TRPM6 bağırsak emilimini bozarak hipomagnezemik hipokalsemi tetikler.',
        alternative: 'Bu ilaçları alan hastalarda preoperatif iCa²⁺, Mg²⁺ ve 25-OH-D mutlaka kontrol edilir.',
      },
    ],
    preferred: [
      {
        agent: 'TR %10 Kalsiyum Ampulü (~95 mg Elementel Ca) — Yavaş IV Bolus & Kontrollü İnfüzyon',
        detail:
          'Periferik damarda seyreltilerek güvenle uygulanabilir (1–2 ampul 50–100 mL’de 10–15 dk); 3 ampul ≈ 1 g CaCl₂ elementel kalsiyum eşdeğeri sağlar.',
      },
      {
        agent: '%10 Kalsiyum Klorür (CaCl₂ — 10 mL = 272 mg Elementel Ca, Yalnız SVK / Arrest)',
        detail:
          'Kalsiyum glukonata göre 3 kat fazla elementel Ca²⁺ içerir ve karaciğer metabolizması gerektirmediğinden ağır şok, karaciğer nakli anhepatik fazı ve masif transfüzyon arrestinde SVK üzerinden en hızlı etkiyi verir.',
      },
      {
        agent: 'Yavaş IV %15 MgSO₄ (1,5 g / ≥ 1,5–2 sa, Ayrı Hat) & Oral Kalsiyum + Kalsitriol',
        detail:
          'Hipomagnezemik PTH kilidini güvenli biçimde açar; akut dönem stabilleşince 1.000–3.000 mg/gün oral elementel kalsiyum ± Kalsitriol (0,25–1 mcg/gün) ile kalıcı denge kurulur.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Oral Kalsiyum Karbonat / Sitrat ve Kalsitriol / Alfakalsidol (Kronik Hipoparatiroidizm)',
        action: 'continue',
        actionLabel: 'Ameliyat Sabahı Devam Et (NPO’da IV Köprüle)',
        timing: 'Sabah dozu az suyla alınır; uzamış açlıkta seri iCa²⁺ ile IV kalsiyum köprüsü',
        rationale:
          'Kronik hipoparatiroidi hastasında kalsitriol ve kalsiyumun atlanması 24–48 saat içinde akut semptomatik hipokalsemi ve laringospazma yol açar.',
      },
      {
        drugClass: 'Kıvrım Diüretikleri (Furosemid), Aminoglikozidler, Sisplatin, Foskarnet ve Uzun Süreli PPI',
        action: 'individualize',
        actionLabel: 'Gözden Geçir · Ek iCa²⁺ ve Mg²⁺ Takibi',
        timing: 'Perioperatif dönemde seri iCa²⁺ ve Mg²⁺ kontrolü; gereksiz kıvrım diüretiğinden kaçın',
        rationale:
          'Furosemid kalsiüriyi artırır, aminoglikozid/sisplatin/PPI ise hipomagnezemi üzerinden dirençli hipokalsemiyi derinleştirir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Semptomatik Hipokalsemi (Tetani, Parestezi, Stridor, Nöbet), QTc Uzaması (> 450–470 ms) veya iCa²⁺ < 0,90 mmol/L',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele',
      detail:
        'Anestezi indüksiyonunda vazopresöre dirençli hipotansiyon, malign aritmi, koagülopati, NDNMB uzaması ve ekstübasyonda obstrüktif laringospazm riski yüksektir; IV kalsiyum + Mg²⁺ ile iCa²⁺ > 0,90–1,00 mmol/L ve normal QTc sağlanır.',
    },
    {
      condition: 'Asemptomatik Hafif Hipokalsemi (iCa²⁺ 0,90–1,09 mmol/L, Normal QTc, Stabil Hemodinami)',
      decision: 'individualize',
      decisionLabel: 'Bireyselleştir (Normokapni · Seri iCa²⁺ · TOF)',
      detail:
        'Düşük-orta riskli cerrahide (özellikle stabil kronik eksiklik veya Marino kuralı kapsamındaki stabil sepsiste) normokapni, seri iCa²⁺, kantitatif TOF ve hazır IV kalsiyum ile bireyselleştirilebilir; majör kanama/kardiyak cerrahide normal iCa²⁺ hedeflenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Semptom & Risk Taraması: Perioral/parmak ucu parestezi, kas krampları, stridor, ses kısıklığı, nöbet ve kalp yetersizliği bulgularını sorgula; uyanık hastada Chvostek ve daha spesifik (%94) Trousseau bulgusunu kontrol et. Boyun cerrahisi (tiroid/paratiroid), akut pankreatit, masif transfüzyon, KBH/Denosumab, uzun süreli PPI ve DiGeorge (22q11.2 — zor hava yolu + konjenital kalp!) öyküsünü belirle.',
      ],
      diagnosticsAndLabs: [
        'Doğrudan Kan Gazı iCa²⁺ + Eş Zamanlı pH: Albüminle düzeltilmiş kalsiyuma güvenme; mutlaka doğrudan iCa²⁺ ve pH bak.',
        'Zorunlu Eşlikçi Panel & 12-Derivasyon EKG: Serum Mg²⁺ (< 2,0 mg/dL → PTH kilidi!), fosfat (PO₄³⁻ — hipoparatiroidide ↑, Aç Kemik/D vit eksikliğinde ↓!), K⁺, kreatinin/eGFR, PTH, 25-OH-D ve 12-derivasyon EKG (izoelektrik ST uzaması, QTc > 450–470 ms).',
      ],
      optimizationAndConsults: [
        'Elektif Optimizasyon: Semptomatik hasta, QTc uzaması veya iCa²⁺ < 0,90 mmol/L ise elektif cerrahiyi ertele; 1–2 ampul TR %10 kalsiyum (10–15 dk IV) + Mg²⁺ < 2,0 ise ayrı hattan yavaş 1,5 g MgSO₄ (≥ 1,5–2 sa) ile iCa²⁺ > 0,90–1,00 mmol/L hedefle.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hemodinamik & Hava Yolu Odaklı Strateji: Hipokalsemik negatif inotropi ve vazopresör direnci nedeniyle derin volatil/propofol maruziyetinden kaçınılır; kardiyak rezervi sınırlı veya akut hipokalsemik acil hastada Etomidat/Ketamin indüksiyonu ve dengeli multimodal teknik tercih edilir. Uzun QTc varsa Sevofluran yerine Propofol TIVA (ancak hipotansiyona dikkatle titre edilerek!) ve QT-güvenli antiemetik (Deksametazon) seçilir.',
      ],
      monitoringAndAccess: [
        'Seri Kan Gazı iCa²⁺ & Ayrı Kalsiyum Hattı: Aktif replasman veya masif transfüzyonda her 30–60 dk (veya her 4–6 ünite kan ürününde) direkt kan gazı iCa²⁺ ve pH izlenir; kalsiyum infüzyonu için kan ürünü, NaHCO₃, Seftriakson ve fosfattan bağımsız ayrı bir IV hat/SVK lümeni ayrılır.',
        'Sürekli 5-Derivasyon EKG (QTc) & Kantitatif TOF: QTc/ST segment uzaması sürekli izlenir; NDNMB uzaması nedeniyle kantitatif TOF monitörizasyonu (ekstübasyon hedefi TOF ≥ 0,95) zorunludur.',
      ],
      airwayManagement: [
        'Nazik Hava Yolu & Post-Ekstübasyon Laringospazm Hazırlığı: Hipokalsemi hava yolu reflekslerini aşırı duyarlı hale getirerek ekstübasyonda ani obstrüktif laringospazm ve bronkospazm tetikler; özellikle tiroid/paratiroid cerrahisi sonunda ekstübasyon öncesi kan gazı iCa²⁺ doğrulanır, IV kalsiyum çekili hazır tutulur ve boyun hematomu ayrımı için cerrahi ekip salonda bulunur.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon ve NMB Titrasyonu: Volatiller ve Propofolün miyokard depresyonu hipokalsemide sinerjik olarak derinleştiğinden dozlar yavaş titre edilir. Non-depolarizan NMB dozları azaltılır ve kantitatif TOF ile yönetilir.',
      ],
      ventilationFluidPosition: [
        'Kesin Normokapni & Masif Transfüzyon Koruması: Hiperventilasyondan kesinlikle kaçınılır (EtCO₂ 35–40 mmHg). Masif transfüzyon ve karaciğer cerrahisinde sitrat metabolizması yavaşladığından erken ve proaktif iCa²⁺ takibiyle hedef iCa²⁺ > 0,90–1,10 mmol/L korunur; normotermi (≥ 36,5 °C) sağlanarak hem hepatik sitrat klirensi hem koagülasyon desteklenir.',
      ],
      emergenceAndExtubation: [
        'Ekstübasyon Güvenlik Kontrolü: Normokapni (hiperventilasyonsuz!), kantitatif TOF ≥ 0,95, iCa²⁺ ≥ 0,95–1,00 mmol/L ve normal QTc doğrulanmadan ekstübe edilmez; ekstübasyon sonrası ani stridorda hemen %100 O₂ CPAP + laringospazm/hematom değerlendirmesi + IV kalsiyum uygulanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Boyun Cerrahisi & Sürekli İnfüzyon İzlemi: Total tiroidektomi/paratiroidektomi sonrası ilk 6–48 saatte seri iCa²⁺ (ve 4.–24. saat PTH) izlenir; sürekli IV kalsiyum alan (Aç Kemik, akut pankreatit, RCA-CRRT) veya QTc uzaması bulunan hastalar telemetri/YBÜ’de 30–60 dk ila 2–4 saatte bir iCa²⁺ ile takip edilir.',
      ],
      analgesiaStrategy: [
        'Anksiyete & Ağrı Kaynaklı Hiperventilasyonu Önleme: Postoperatif ağrı veya panik atak kaynaklı hiperventilasyon dakikalar içinde akut alkalozla iCa²⁺’yı düşürüp tetani/laringospazm tetikleyebilir; etkin multimodal analjezi (parasetamol, rejyonal blok, titre opioid) ve sakinleştirici yaklaşım şarttır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Oral Geçiş & Aç Kemik Takibi: Akut IV gereksinim stabilize olunca 1.000–3.000 mg/gün oral elementel kalsiyum ± Kalsitriol (0,25–1 mcg/gün) başlanır; Aç Kemik Sendromunda PO₄³⁻ ve Mg²⁺ çöküşü günler-haftalar sürebileceğinden günlük elektrolit izlemi sürdürülür.',
        'RCA-CRRT Sitrat Akümülasyonu: Yoğun bakımda sitratlı CRRT alan hastada Total Ca / iCa²⁺ > 2,5, yükselen anyon açıklı asidoz ve artan Ca infüzyon ihtiyacı gelişirse derhal kan akımı (Qb) düşürülür, eflüent/diyalizat akımı artırılır veya sitratsız antikoagülasyona geçilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hypocalcemia-tr-ampoule-infusion',
      title: 'TR %10 Kalsiyum Ampul Eşdeğerliği, Sürekli İnfüzyon Dilüsyonu & Uyumsuzluk Yasağı',
      badge: 'TR Doz & Dilüsyon',
      tone: 'amber',
      items: [
        'TR Standart %10 Ampul (~95 mg Elementel Ca — Calcium Picken, Calciosel, Calciles, Calpines): Yurtdışı 1 g Ca-glukonat ile 1:1, 1 g CaCl₂ (272 mg elementel Ca) ile 3:1 eşdeğerdir.',
        'Akut IV Bolus (Semptomatik veya iCa²⁺ < 0,80–0,90 mmol/L): 1–2 ampul TR (100–200 mg elementel Ca; ağır şok/arrestte 3 ampul ≈ 1 g CaCl₂) 50–100 mL %0,9 NaCl veya %5 D içinde 10–15 dk yavaş IV (sürekli EKG altında!). Bolus etkisi 30–60 dk’da redistribüsyonla geriler.',
        'Sürekli IV İnfüzyon (0,5–1,5 mg/kg/sa — Masif Transfüzyon, RCA-CRRT, Pankreatit, Aç Kemik): SVK (Konsantre): 10 ampul TR (100 mL) + 100 mL %0,9 NaCl/%5 D = 200 mL (~4,75 mg/mL → 70 kg için ~7–22 mL/sa). Periferik Hat (FDA DailyMed — Kalsinozis Kutis Koruması): 10 ampul TR + 900 mL = 1.000 mL (~0,95 mg/mL → ~37–111 mL/sa).',
        'Aynı Damar Yolu Kesin Yasakları: Kan ürünleri (hat içi pıhtı!), NaHCO₃ (CaCO₃ çökeltisi!), Seftriakson (ölümcül çökelme!) ve fosfat solüsyonları ile ASLA aynı hattan verilmez.',
      ],
      note: 'Hasta bazlı elementel kalsiyum hesabı, SVK/periferik pompa hızı ve RCA-CRRT sitrat oranı kontrolü için aşağıdaki Kalsiyum Bozuklukları İnteraktif İnfografiğini açabilirsiniz.',
    },
    {
      id: 'hypocalcemia-citrate-thyroid-marino',
      title: 'Masif Transfüzyon, RCA-CRRT, Post-Tiroidektomi vs Aç Kemik & Marino Kuralı',
      badge: 'Klinik Senaryolar',
      tone: 'indigo',
      items: [
        'Masif Transfüzyon ("Ölümcül Elmas"): Her 4–6 ünite hızlı ES/TDP/trombosit transfüzyonunda (karaciğer yetersizliği/şokta daha erken!) kan gazı iCa²⁺ ölç; iCa²⁺ < 0,90 mmol/L koagülopati (Faktör IV) ve şoku derinleştirir — hedef > 0,90–1,10 mmol/L.',
        'RCA-CRRT Sitrat Akümülasyonu Triadı: Filtre sonrası iCa²⁺ 0,25–0,35, sistemik iCa²⁺ 1,10–1,20 mmol/L hedeflenir. Total Ca (mmol/L) / iCa²⁺ > 2,5 + artan anyon açıklı metabolik asidoz + artan Ca infüzyon ihtiyacı = sitrat birikimi!',
        'Cerrahi Hipoparatiroidizm vs Aç Kemik Sendromu: Tiroidektomi sonrası hipoparatiroidizmde ↓ PTH + ↑ PO₄³⁻ görülür; paratiroidektomi/Graves sonrası Aç Kemik Sendromunda ise ↓↓ Ca²⁺ + ↓↓ PO₄³⁻ + ↓↓ Mg²⁺ + ↑ ALP (yüksek doz sürekli IV Ca²⁺ + Mg²⁺ + PO₄³⁻ + kalsitriol!).',
        'Sepsis Paradoksu (Marino Kuralı) & Yavaş MgSO₄: Stabil asemptomatik sepsiste iCa²⁺ > 0,80 iken rutin agresif bolus önerilmez. Eşlik eden Mg²⁺ < 2,0 mg/dL için 1,5 g MgSO₄ ayrı hattan ≥ 1,5–2 saatte yavaş IV verilir (hızlı infüzyon > %50 böbrekten atılır!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Hipokalsemik Laringospazm / Tetani, Sitrat Şoku & Uzun QTc Torsades Krizi',
    subtitle:
      'Tiroid/paratiroid cerrahisi ekstübasyonunda ani stridor-laringospazm veya masif transfüzyonda vazopresöre dirençli şok ve koagülopati yönetimi',
    triggers: [
      'Total tiroidektomi / paratiroidektomi sonrası ekstübasyon anında veya ilk 6–48 saatte akut iCa²⁺ çöküşü',
      'Masif transfüzyon (hızlı TDP/ES/trombosit) veya karaciğer naklinde sitrat şelasyonu (iCa²⁺ < 0,80 mmol/L)',
      'Sınırda hipokalsemik hastada hiperventilasyon (+pH alkaloz) veya hızlı NaHCO₃ infüzyonu',
    ],
    recognition: [
      'Hava Yolu / Nöromusküler: Ekstübasyon sonrası ani inspiratuvar stridor, tam obstrüktif laringospazm, desatürasyon, bronkospazm, karpopedal spazm veya jeneralize nöbet',
      'Kardiyovasküler / Koagülasyon: Yüksek doz noradrenaline yanıtsız derin hipotansiyon, bradikardi, uzamış QTc (> 480–500 ms) / 2:1 AV blok / Torsades, cerrahi sahada yaygın mikrovasküler kanama (Faktör IV) ve kan gazında iCa²⁺ < 0,80 mmol/L',
    ],
    immediateSteps: [
      '1. HAVA YOLU + BOYUN HEMATOMU DIŞLAMA + NORMOKAPNİ: Laringospazm/stridorda derhal %100 O₂ pozitif basınç (CPAP) ve çene itme uygula; boyun cerrahisi sonrasıysa eş zamanlı boyun hematomunu kontrol et (gergin hematomda sütürleri anında aç!). Hiperventilasyonu derhal kes (EtCO₂ 35–40 mmHg)!',
      '2. DERHAL IV KALSİYUM (AYRI HATTAN!): Semptomatik laringospazm/tetani/nöbette 1–2 ampul TR %10 kalsiyum (100–200 mg elementel Ca) 50–100 mL sıvıda 10 dk yavaş IV (EKG altında); masif transfüzyon şoku/arrestinde 3 ampul TR %10 kalsiyum veya SVK’dan %10 CaCl₂ 10 mL (1 g) uygula! (Kan ürünü/NaHCO₃/Seftriaksonla AYNI HATTAN ✕!)',
      '3. MAGNEZYUM + SÜREKLİ İNFÜZYON + TORSADES: 15–30 dk sonra kan gazı iCa²⁺ tekrarla; devam eden sitrat şelasyonu/Aç Kemik’te 0,5–1,5 mg/kg/sa sürekli IV kalsiyum başlat. Torsades de Pointes gelişirse defibrilasyon + IV MgSO₄ 2 g (1–2 dk) uygula; dirençli hipokalsemide ayrı hattan yavaş 1,5 g MgSO₄ (≥ 1,5–2 sa) ekle!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Anestezi Acilleri: Masif Transfüzyon Protokolünü (MTP & iCa²⁺) Aç',
  },
  quickChecklist: [
    'Albümin düzeltmesi yerine doğrudan kan gazı iCa²⁺ (< 1,10; kritik < 0,80–0,90 mmol/L) ve eş zamanlı pH ölçüldü',
    'Elektif cerrahi eşiği kontrol edildi (semptomatik, QTc > 450–470 ms veya iCa²⁺ < 0,90 mmol/L = ertele; stabil sepsiste > 0,80 Marino kuralı)',
    'Serum Mg²⁺ kontrol edildi (< 2,0 mg/dL ise ayrı hattan 1,5 g MgSO₄ ≥ 1,5–2 sa yavaş IV planlandı)',
    'Kalsiyum için kan ürünü, NaHCO₃, Seftriakson ve fosfattan bağımsız ayrı IV hat ayrıldı; sürekli infüzyonda SVK konsantre veya FDA periferik dilüsyonu hazırlandı',
    'İntraoperatif kesin normokapni (EtCO₂ 35–40 mmHg), volatil/propofol negatif inotropisine karşı titrasyon ve kantitatif TOF ≥ 0,95 sağlandı',
    'Boyun cerrahisi sonrası ilk 6–48 sa seri iCa²⁺ + ekstübasyon laringospazm/hematom hazırlığı; masif transfüzyonda her 4–6 ünitede iCa²⁺ kontrolü planlandı',
  ],
  contextualLinks: [
    {
      label: 'Kalsiyum Bozuklukları İnteraktif İnfografik & Hesaplayıcı (TR Ampul · SVK/Periferik · RCA-CRRT)',
      href: '#infografik=calcium-disorders-icu',
      badge: 'İnfografik',
    },
    {
      label: 'Hiperkalsemi (Zıt Kalsiyum Spektrumu · Paratiroidektomi Sonrası Aç Kemik Geçişi)',
      href: '#arac=comorbidities&sub=hypercalcemia',
      badge: 'Renal',
    },
    {
      label: 'Hiperparatiroidizm & Paratiroidektomi (Aç Kemik Sendromu & Post-Op Hipokalsemi)',
      href: '#arac=comorbidities&sub=hyperparathyroidism',
      badge: 'Endokrin',
    },
    {
      label: 'Hipoparatiroidizm & Psödohipoparatiroidizm (Kronik PTH Eksikliği · DiGeorge · APS-1)',
      href: '#arac=comorbidities&sub=hypoparathyroidism',
      badge: 'Endokrin',
    },
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Sitrat Şelasyonu · Ölümcül Elmas · iCa²⁺ Hedefi)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Malign Aritmiler Kriz Protokolü (Hipokalsemik Uzun QTc & Torsades de Pointes)',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil',
    },
    {
      label: 'Yatak Başı AKG & Elektrolit Analizi (Doğrudan iCa²⁺ · pH–Alkaloz Etkisi)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Uzun QT Sendromu (ST Segment Uzaması & Torsades de Pointes Koruması)',
      href: '#arac=comorbidities&sub=long-qt-syndrome',
      badge: 'Aritmi',
    },
    {
      label: 'Hiperkalemi (IV Kalsiyum Membran Stabilizasyonu & Sitrat Hipokalsemisi Sinerjisi)',
      href: '#arac=comorbidities&sub=hyperkalemia',
      badge: 'Renal',
    },
    {
      label: 'Siroz & Portal Hipertansiyon (Bozulmuş Hepatik Sitrat Metabolizması & Ağır Sitrat Hipokalsemisi)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Magnezyum Sülfat Protokolü (PTH Kilidi İçin Yavaş IV Replasman & Torsades)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
    {
      label: 'Roküronyum Protokolü (Hipokalsemide NDNMB Uzaması & Doz Titrasyonu)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Kantitatif TOF ≥ 0,95 Tam Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Sodyum Bikarbonat Protokolü (Kalsiyumla Aynı Hat Çökelme & Alkaloz iCa²⁺ Düşüş Uyarısı)',
      href: '#tedavi=sodium-bicarbonate',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Kietaibl S, Ahmed A, Afshari A, et al. Management of severe peri-operative bleeding: Guidelines from the European Society of Anaesthesiology and Intensive Care (ESAIC) — Second update 2022/2023. Eur J Anaesthesiol. 2023;40(4):226–304.',
      type: 'guideline',
      note: 'Masif kanamada sitrat kaynaklı hipokalseminin erken tanısı, Faktör IV koagülopatisi ("Ölümcül Elmas") ve doğrudan iCa²⁺’nın normal aralıkta korunması önerileri.',
    },
    {
      citation:
        'Bollerslev J, Rejnmark L, Marcocci C, et al. European Society of Endocrinology (ESE) Clinical Guideline: Treatment of chronic hypoparathyroidism in adults. Eur J Endocrinol. 2015;173(2):G1–G20 & Pepe J, et al. Diagnosis and management of hypocalcemia. Endocrine. 2020;69(3):485–495.',
      type: 'guideline',
      note: 'Post-tiroidektomi hipoparatiroidizmi, Aç Kemik Sendromu, eşlik eden hipomagnezemi tedavisi ve akut IV → oral kalsiyum/kalsitriol geçiş ilkeleri.',
    },
    {
      citation:
        'Marino PL. Marino’s The ICU Book (5th Ed.) — Calcium and Magnesium & FDA DailyMed Calcium Gluconate Injection Prescribing Information.',
      type: 'textbook',
      note: 'Sepsis paradoksu (iCa²⁺ > 0,80 mmol/L stabil asemptomatik hastada rutin bolustan kaçınma), RCA-CRRT sitrat birikimi (Total Ca / iCa²⁺ > 2,5) ve periferik/SVK sürekli infüzyon dilüsyon güvenliği.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Fluid, Electrolyte, and Acid-Base Disorders.',
      type: 'textbook',
      note: 'Anestezi altında maskelenen tetani, volatil/propofol negatif inotropisi, hiperventilasyon pH–iCa²⁺ etkileşimi, NDNMB uzaması ve ekstübasyon sonrası laringospazm.',
    },
  ],
};
