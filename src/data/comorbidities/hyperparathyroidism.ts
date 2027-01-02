import { ComorbidityDefinition } from '../../types/comorbidities';

export const hyperparathyroidism: ComorbidityDefinition = {
  id: 'hyperparathyroidism',
  name: 'Hiperparatiroidizm & Paratiroidektomi (Primer / KBH Sekonder / Tersiyer · ioPTH · NİMM · Metilen Mavisi · Aç Kemik & Boyun Hematomu)',
  englishName: 'Hyperparathyroidism (Primary, Secondary / CKD, Tertiary) & Parathyroidectomy',
  shortCode: 'Hiperparatiroidizm',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['renal_elektrolit', 'kardiyovaskuler'],
  aliases: [
    'Hyperparathyroidism',
    'Hiperparatiroidizm',
    'Primer Hiperparatiroidizm',
    'Sekonder Hiperparatiroidizm',
    'Tersiyer Hiperparatiroidizm',
    'Paratiroid Adenomu',
    'Paratiroidektomi',
    'Parathyroidectomy',
    'ioPTH',
    'Miami Kriteri',
    'Aç Kemik Sendromu',
    'Hungry Bone Syndrome',
    'MEN 1',
    'MEN 2A',
    'Sinakalset',
    'Osteitis Fibrosa Sistika',
  ],
  tags: [
    {
      label: 'Primer (↑Ca²⁺ · MEN-2A Feo Dışla!) vs KBH Sekonder (AV Fistül · Diyaliz · Ağır Aç Kemik!) vs Post-Tx Tersiyer',
      tone: 'rose',
    },
    {
      label: 'ioPTH Örnekleme (Miami ≥ %50 Düşüş · Ayrı Damar Yolu!) & NİMM-ETT (İdame NMB ✕ · Öksürüksüz Ekstübasyon!)',
      tone: 'amber',
    },
    {
      label: 'Metilen Mavisi Tuzağı (SSRI Serotonin Sendromu · G6PD Hemoliz · SpO₂ Yalancı Düşüş!) · RL & Hipoventilasyon ✕!',
      tone: 'indigo',
    },
    {
      label: 'Post-Op İkili Acil: Boyun Hematomu (SCOOP!) & Aç Kemik Sendromu (↓↓Ca²⁺/PO₄³⁻/Mg²⁺ · Laringospazm · Uzun QTc!)',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'AAES Parathyroidectomy Guideline · 5th Int. Workshop pHPT (JBMR 2022) · KDIGO CKD-MBD · Stoelting’s 8e',
  summary:
    'Aşırı parathormon (PTH) salınımıyla seyreden hiperparatiroidizm; primer (paratiroid adenomu/hiperplazisi/karsinomu — hiperkalsemi, nefrolitiyazis, osteoporoz, MEN-1/2A), sekonder (son dönem böbrek yetmezliği/diyaliz — renal osteodistrofi, kalsifilaksi, AV fistül, ağır postoperatif Aç Kemik riski) ve tersiyer (böbrek nakli sonrası otonom hiperkalsemi) formlarında karşımıza çıkar. Paratiroidektomi anestezisi; preoperatif hiperkalsemi/MEN-2A (feokromositoma!) ve KBH optimizasyonuna, rekürren laringeal sinir NİMM-ETT ve ayrı damar yolundan ioPTH örneklemesine, Metilen Mavisi (serotonin sendromu/SpO₂) tuzağından kaçınmaya, patolojik kırık korumasına ve ameliyat sonrası boyun hematomu (SCOOP) ile ağır Aç Kemik Sendromunun erken yönetimine dayanır.',
  redFlagBanner: {
    title: 'Hiperparatiroidizm ve Paratiroidektomide 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Etiyolojiye göre iki zıt klinik tablo (MEN-2A Feokromositoma & KBH Sekonder HPT): Genç, aile öykülü veya çok bezli primer HPT hastasında paratiroidektomi öncesi mutlaka MEN-2A (sessiz FEOKROMOSİTOMA — plazma metanefrin!) ve MEN-1 (insülinoma/gastrinoma → hipoglisemi/ağır GERD!) dışlanır; FHH’de cerrahi kontrendikedir! Sekonder HPT (diyaliz) hastalarında ise hipokalsemi/hiperfosfatemi, AV fistül kol koruması, hiperkalemi, üremik kanama ve renal osteodistrofi eş zamanlı yönetilir! 2) Hiperkalsemi & sıvı/ventilasyon kuralları (RL ve hipoventilasyon YASAK!): Total Ca > 12 mg/dL (iCa²⁺ > 1,50 mmol/L) veya semptomatik hiperkalsemide elektif cerrahi ertelenip önce %0,9 NaCl ile övolemi sağlanır (Ringer Laktat Ca²⁺ içerir — ✕; övolemi öncesi rutin Furosemid — ✕!). İntraoperatif hipoventilasyon/asidoz serbest iCa²⁺’yı hızla yükselttiğinden normokapni (EtCO₂ 32–38 mmHg) korunur ve osteitis fibrosa sistika / osteoporozda boyun ekstansiyonu ile transferde patolojik kırık koruması yapılır! 3) NİMM-ETT (RLN koruması) & ioPTH (Miami kriteri) lojistiği: İntraoperatif sinir monitörizasyonunda (NİMM) entübasyon sonrası idame kas gevşetici KULLANILMAZ (Propofol + Remifentanil TIVA veya düşük doz Roküronyum + gerekirse Sugammadeks) ve elektrot vokal kord hizasında VL ile doğrulanır. Seri ioPTH kan örnekleri (eksizyon sonrası 10. dk’da bazalden ≥ %50 düşüş = Miami kriteri) için mutlaka infüzyonsuz ayrı bir geniş periferik damar yolu veya arteriyel hat ayrılır (ASLA Propofol hattından çekme — lipemi/seyrelme hatası!) ve sonuç beklenirken hasta normotermik tutulur! 4) Metilen Mavisi (paratiroid boyama) tuzağı — SSRI/SNRI Serotonin Sendromu & SpO₂ düşüşü: Cerrah paratiroid lokalizasyonu için IV Metilen Mavisi isterse hastanın SSRI/SNRI/MAOI/opioid kullanımı (ölümcül SEROTONİN SENDROMU — FDA uyarısı!) ve G6PD eksikliği (hemoliz!) mutlaka sorgulanır; verildiğinde nabız oksimetresi (SpO₂) 1–5 dakika içinde yalancı olarak %65–85’e düşer (PaO₂ normaldir — panikle entübasyon/cerrahi müdahale yapma!). 5) Postoperatif ikili ölümcül acil (Boyun Hematomu / SCOOP & Aç Kemik Sendromu): İlk 6–24 saatte boyun şişliği/stridor gelişirse entübasyon öncesi yatak başında derhal SCOOP sütür açılımı uygulanır! Özellikle yüksek ALP’li primer HPT ve KBH sekonder HPT paratiroidektomisi sonrası 6–72 saatte hızla düşen PTH nedeniyle kemiklerin kalsiyumu emmesiyle ağır Aç Kemik Sendromu (↓↓iCa²⁺, ↓PO₄³⁻, ↓Mg²⁺ → tetani, laringospazm, uzun QTc/TdP, KBH’de paradoksal ↑K⁺!) gelişebilir — seri iCa²⁺/Mg²⁺/PO₄³⁻/K⁺ takibi ve erken IV Kalsiyum Glukonat infüzyonu şarttır!',
  },
  cockpitHighlights: [
    {
      label: 'MEN-2A · KBH & Kırık',
      value: 'Feo Dışla · AV Fistül · Nazik',
      detail: 'MEN-2A’da pre-op Feo tara! KBH sHPT’de diyaliz/AV fistül/↑K⁺; osteitis fibrosada omuz rulosu/transfer kırık koruması!',
      tone: 'rose',
    },
    {
      label: 'NİMM-ETT & ioPTH (Miami)',
      value: 'İdame NMB ✕ · Ayrı Kan Hattı',
      detail: 'RLN NİMM için Propofol + Remifentanil · ioPTH (10. dk ≥ %50 ↓) için infüzyonsuz ayrı periferik/arter hattı!',
      tone: 'amber',
    },
    {
      label: 'Metilen Mavisi & RL ✕',
      value: 'SSRI ✕ · %0,9 NaCl · EtCO₂ 35',
      detail: 'Metilen mavisi SSRI’da serotonin sendromu + yalancı SpO₂ düşüşü! Hiperkalsemide RL ve hipoventilasyon kesin yasak!',
      tone: 'indigo',
    },
    {
      label: 'Post-Op SCOOP & Aç Kemik',
      value: 'Hematom 6–24 sa · ↓↓Ca²⁺/Mg²⁺',
      detail: 'Öksürüksüz ekstübasyon + SCOOP seti! sHPT/yüksek ALP’de 6–72 sa ağır Aç Kemik → IV Ca Glukonat + Mg²⁺ + Kalsitriol!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Primer, Sekonder ve Tersiyer HPT Fizyopatolojisi: Primer HPT (pHPT — %80–85 tek adenom, %10–15 dört bez hiperplazisi [MEN-1/2A], < %1 paratiroid karsinomu) otonom PTH artışıyla kemik rezorpsiyonu, renal Ca²⁺ geri emilimi ve kalsitriol artışı sonucu hiperkalsemi + hipofosfatemi + hiperkloremik NAGMA + nefrolitiyazis/nefrojenik DI hipovolemisi ve (nadiren) akut pankreatit/peptik ülser yapar. Sekonder HPT (sHPT — ileri KBH/diyaliz) fosfat retansiyonu, düşük kalsitriol ve hipokalsemiye yanıt olarak gelişen poliklonal paratiroid hiperplazisidir; şiddetli renal osteodistrofi, vasküler kalsifikasyon/kalsifilaksi ve KAH ile seyreder. Tersiyer HPT (tHPT) ise başarılı böbrek nakli sonrasında hiperplazik bezlerin otonomlaşıp hiperkalsemiyle grefti tehdit etmesidir.',
    'İntraoperatif PTH (ioPTH) Kinetiği & Miami Kriteri: Biyolojik aktif intakt PTH’nin plazma yarı ömrü yalnızca 3–5 dakikadır; bu sayede minimal invaziv odaklanmış paratiroidektomide hiperfonksiyone adenom çıkarıldıktan 10 dakika sonra alınan kanda bazal (pre-insizyon veya pre-eksizyon en yüksek) değere göre ≥ %50 düşüş saptanması (Miami kriteri) küratif eksizyonu > %95 doğrulukla kanıtlar. Eksizyon sırasında beze aşırı manipülasyon PTH’yi geçici zıplatabileceğinden bazal örneklerin zamanlaması ve infüzyonsuz ayrı damar yolundan hemolizsiz/seyrelmesiz çekim hayati önem taşır.',
    'Sinakalset (Kalsimimetik) & Antirezorptif Etkileşimleri: Kalsiyum duyarlı reseptör (CaSR) allosterik modülatörü Sinakalset, sHPT/tHPT ve inoperabl/karsinom pHPT’de PTH ve Ca²⁺’yı düşürür — ameliyat öncesi hipokalsemi, QTc uzaması ve güçlü CYP2D6 inhibisyonu (Kodein/Tramadol etkinliğini azaltır, Metoprolol/Flekanid düzeyini artırır!) açısından dikkate alınmalıdır. Preoperatif bifosfonat veya Denosumab alan hastalarda (özellikle KBH’de!) paratiroidektomi sonrası hipokalsemi çok daha derin ve uzamış seyreder.',
    'Aç Kemik Sendromu (Hungry Bone Syndrome): Uzun süreli yüksek PTH’ye maruz kalmış yüksek döngülü kemik dokusu (yüksek pre-op ALP, PTH > 800–1.000 pg/mL, osteitis fibrosa sistika, büyük adenom veya KBH sHPT subtotal/total paratiroidektomi), PTH’nin aniden düşmesiyle osteoklastik yıkımı durdurup hızla kalsiyum, fosfat ve magnezyum depolamaya başlar. İlk 6–72 saatte derin ve haftalarca sürebilen hipokalsemi (laringospazm, nöbet, uzun QTc/TdP, kalp yetersizliği!), hipofosfatemi, hipomagnezemi ve KBH hastalarında eşlik eden paradoksal hiperkalemi gelişebilir.',
  ],
  severityClassification: {
    title: 'Hiperparatiroidizm Klinik Alt Tipleri ve Perioperatif Anestezi Matrisi',
    rows: [
      {
        stage: 'Tip 1 — Hafif / Orta Primer HPT (Total Ca 10,5–12,0 mg/dL · Odaklanmış Paratiroidektomi)',
        criteria:
          'Soliter adenom (sestamibi/4D-BT lokalize), böbrek fonksiyonu korunmuş, EKG QTc/PR stabil.',
        anestheticImplication:
          'NİMM-ETT + AYRI ioPTH HATTI + %0,9 NaCl + ÖKSÜRÜKSÜZ EKSTÜBASYON! Genellikle günübirlik/24 sa gözlem; boyun hematomu (SCOOP) ve 6–24 sa iCa²⁺ izlemi.',
      },
      {
        stage: 'Tip 2 — Şiddetli Primer HPT / Paratiroid Karsinomu / Hiperkalsemik Kriz (Ca > 12–14 mg/dL)',
        criteria:
          'Derin nefrojenik DI hipovolemisi, kısa QTc/AV blok/Osborn dalgası, bilinç değişikliği, osteitis fibrosa, akut pankreatit.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! Önce %0,9 NaCl (200–300 mL/sa) + Kalsitonin ± Bifosfonat/Sinakalset/Diyaliz ile stabilizasyon; MEN-2A dışla; ağır post-op Aç Kemik hazırlığı!',
      },
      {
        stage: 'Tip 3 — Sekonder HPT (SDBY / Hemodiyaliz · Subtotal veya Total Paratiroidektomi + Ototransplantasyon)',
        criteria:
          'eGFR < 15 / diyaliz, AV fistül, ağır vasküler kalsifikasyon/KAH, yüksek ALP/PTH, renal osteodistrofi, anemi/üremik kanama.',
        anestheticImplication:
          'PRE-OP 24 SA İÇİNDE DİYALİZ + AV FİSTÜL KORUMASI + İNVAZİV ARTERİYEL HAT (diğer kol!) + AGRESİF AÇ KEMİK PROTOKOLÜ (post-op YBÜ/HDU, sürekli IV Ca + Mg²⁺ + K⁺ takibi!).',
      },
      {
        stage: 'Tip 4 — Tersiyer HPT (Böbrek Nakli Sonrası Otonom Hiperkalsemi) & MEN-1 / MEN-2A Sendromları',
        criteria:
          'İmmünosüpresif ilaçlar (Takrolimus/Siklosporin/Steroid HPA!), greft koruma gereksinimi; MEN-2A’da eşlik eden Feo/MTC!',
        anestheticImplication:
          'GREFT PERFÜZYONU (OAB ≥ 70–75, NSAİİ ✕) + KRONİK STEROİD VARSA HPA HİDROKORTİZON + MEN-2A’DA FEO DIŞLAMA ZORUNLU! Post-op greft kreatinini ve iCa²⁺ izle.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Paratiroidektomi Öncesi Hiperkalsemiyi Optimize Et, MEN-2A (Feokromositoma) ve FHH’yi Mutlaka Dışla',
      content:
        'Total Ca > 12 mg/dL (iCa²⁺ > 1,50 mmol/L) veya semptomatik hiperkalsemide elektif cerrahi ertelenir; önce %0,9 NaCl ile övolemi sağlanır (Ringer Laktat Ca²⁺ içerir — kullanma; övolemi sağlanmadan Furosemid verme!). Genç (< 40 yaş), aile öykülü veya çok bezli HPT’de MEN-2A kaynaklı sessiz feokromositoma plazma serbest metanefrinleriyle mutlaka dışlanır; MEN-1’de eşlik eden insülinoma (hipoglisemi!) ve gastrinoma (ağır GERD/peptik ülser!) sorgulanır.',
    },
    {
      number: 2,
      title: 'RLN NİMM-ETT ve Ayrı Damar Yolundan ioPTH Örneklemesi İçin Anestezi Planını Kusursuz Kur',
      content:
        'Rekürren laringeal sinir monitörizasyonu (NİMM-ETT) kullanılıyorsa entübasyonda tek küçük doz Roküronyum (veya NMB’siz Propofol + Remifentanil) uygulanır, idamede NMB verilmez ve elektrot teması VL ile doğrulanır. Seri ioPTH çekimleri (bazal + eksizyon sonrası 5–10–15. dk; Miami kriteri ≥ %50 düşüş) için mutlaka infüzyon gitmeyen ayrı bir geniş periferik ven veya arteriyel hat (KBH’de AV fistülsüz koldan!) ayrılır; Propofol/ilaç hattından kan çekilmez, ilk 5 mL ölü boşluk atılır ve bekleme süresinde normotermi korunur.',
    },
    {
      number: 3,
      title: 'Metilen Mavisi (SSRI Serotonin Sendromu / SpO₂), Osteoporoz Kırıkları ve KBH/Nakil İncilerini Yönet',
      content:
        'Cerrahi paratiroid boyaması için IV Metilen Mavisi istenirse SSRI/SNRI/MAOI/opioid kullananlarda ve G6PD eksikliğinde KESİNLİKLE kaçın (alternatif: NIRAF/ICG); uygulandığında nabız oksimetresindeki geçici yalancı SpO₂ düşüşünü (%65–85) gerçek hipoksemiden ayır. Şiddetli osteoporoz ve renal osteodistrofide omuz rulosu/boyun ekstansiyonu ve transfer sırasında kemik kırıklarını önle. KBH sHPT’de AV fistül kolunu koru, NSAİİ yasakla, diyaliz/K⁺/Hb dengesini doğrula; böbrek nakilli tHPT’de immünosüpresif steroid alıyorsa HPA Hidrokortizon ekle.',
    },
    {
      number: 4,
      title: 'Öksürüksüz Ekstübasyon (SCOOP Hematom Koruması) ve Post-Op Aç Kemik Sendromunu Erken Yakala',
      content:
        'Paratiroidektomi sonunda öksürme ve hipertansiyon boyun hematomunu tetiklediğinden Remifentanil/Lidokain eşliğinde yumuşak ekstübasyon yapılır ve başucu SCOOP sütür açma seti hazır tutulur. Ameliyat sonrası ilk 6–72 saatte (özellikle KBH sHPT ve yüksek ALP’li pHPT’de!) seri iCa²⁺, Mg²⁺, PO₄³⁻ ve K⁺ izlenir; perioral uyuşma, karpopedal spazm, stridor/laringospazm veya uzayan QTc gelişirse gecikmeden IV %10 Kalsiyum Glukonat bolus + sürekli infüzyon, IV MgSO₄ ve aktif D vitamini (Kalsitriol) başlatılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Volüm, Kan Basıncı & Böbrek / Greft Perfüzyonu',
      direction: 'stable',
      target: 'Övolemi (%0,9 NaCl) · OAB ≥ 65–75 mmHg (Nakil Greftinde ≥ 75) · Ekstübasyonda KB Piki ✕',
      rationale:
        'pHPT’de gizli nefrojenik DI hipovolemisi indüksiyon hipotansiyonu, ekstübasyonda ani SKB artışı ise ölümcül boyun hematomu yapar.',
    },
    {
      parameter: 'Kalsiyum (iCa²⁺), Asit-Baz & EKG (Kısa QTc → Post-Op Uzun QTc!)',
      direction: 'stable',
      target: 'Pre-Op Total Ca < 12 mg/dL · EtCO₂ 32–38 mmHg (Asidoz ✕!) · Post-Op iCa²⁺ ≥ 1,0–1,1 mmol/L',
      rationale:
        'İntraoperatif asidoz iCa²⁺’yı fırlatır; eksizyon sonrası ise Aç Kemik Sendromu hızla ağır hipokalsemi ve uzun QTc/TdP oluşturur.',
    },
    {
      parameter: 'Sinir Monitörizasyonu (NİMM) & ioPTH Süreci',
      direction: 'stable',
      target: 'İdame NMB ✕ (TOF %100) · Ayrı İnfüzyonsuz ioPTH Hattı · Normotermi (≥ 36 °C)',
      rationale:
        'NİMM sinyali kas gevşeticisiz ortam ister; ioPTH sonucu beklenirken anestezi süresi uzayabileceğinden hipotermi önlenmelidir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Hiperkalsemik pHPT/tHPT’de Ringer Laktat, Övolemi Öncesi Rutin Furosemid & NSAİİ’ler',
        detail:
          'Ringer Laktat Ca²⁺ içerir; hipovolemik hastada erken Furosemid ABH ve hiperkalsemiyi ağırlaştırır; NSAİİ’ler pHPT/KBH/greft böbreğinde ABH ve peptik ülser kanaması yapar.',
        alternative: '%0,9 NaCl hidrasyonu, Parasetamol ve yüzeyel servikal pleksus bloğu/lokal infiltrasyon.',
      },
      {
        agent: 'SSRI / SNRI / MAOI / Opioid Alanlarda veya G6PD Eksikliğinde IV Metilen Mavisi (Paratiroid Boyama)',
        detail:
          'Metilen mavisi güçlü MAO-A inhibitörüdür — serotonerjik ilaçlarla ölümcül serotonin sendromu (hipertermi, rijidite, koma, klonus) ve G6PD eksikliğinde hemoliz yapar.',
        alternative: 'Yakın kızılötesi otofloresans (NIRAF) veya İndosiyanin Yeşili (ICG) lokalizasyonu.',
      },
      {
        agent: 'NİMM-ETT İdamesinde Kas Gevşetici & KBH sHPT’de K⁺ ≥ 5,5 İken Süksinilkolin',
        detail:
          'İdame NMB rekürren laringeal sinir EMG yanıtını silerek bilateral kord paralizisi riskini artırır; KBH hiperkalemisinde Süksinilkolin kardiyak arrest tetikler.',
        alternative: 'Propofol + Remifentanil NMB’siz idame; gerekirse entübasyonda düşük doz Roküronyum (+ Sugammadeks) veya KBH’de Sisatrakuryum.',
      },
    ],
    caution: [
      {
        agent: 'Digoksin (Hiperkalsemide!) & Sinakalset (Hipokalsemi / CYP2D6 İnhibisyonu!)',
        detail:
          'Hiperkalsemi digoksin toksisitesi ve malign aritmi riskini katlar; Sinakalset pre-op hipokalsemi/QTc uzaması yapabilir ve CYP2D6 inhibisyonuyla Kodein/Tramadol etkisini bozar.',
        alternative: 'Pre-op EKG/digoksin düzeyi/iCa²⁺/K⁺/Mg²⁺ kontrolü; analjezide Kodein/Tramadol yerine Parasetamol + Remifentanil/Fentanil.',
      },
      {
        agent: 'Preoperatif Denosumab / Bifosfonat Maruziyeti & NMB Duyarlılığı',
        detail:
          'Antirezorptifler paratiroidektomi sonrası Aç Kemik hipokalsemisini dramatik derinleştirir; hiperkalsemi/miyopati veya KBH elektrolit bozuklukları NMB yanıtını öngörülemez kılar.',
        alternative: 'Zorunlu kantitatif TOF ≥ 0,95 ve post-op erken yoğun iCa²⁺/PO₄³⁻/Mg²⁺ izlemi.',
      },
    ],
    preferred: [
      {
        agent: 'Propofol + Remifentanil TIVA (veya Sevofluran + Remifentanil) + Yüzeyel Servikal Pleksus Bloğu',
        detail:
          'NİMM ile tam uyumludur, kas gevşeticisiz hareketsizlik sağlar, PONV’yi (boyun hematomu riskini!) azaltır ve öksürüksüz yumuşak ekstübasyon sunar.',
      },
      {
        agent: 'Post-Op Aç Kemik Kurtarmada %10 IV Kalsiyum Glukonat + IV Magnezyum Sülfat + Kalsitriol',
        detail:
          'Hipokalsemik laringospazm ve QTc uzamasını hızla geri döndürür (hipomagnezemi düzeltilmeden hipokalsemi dirençli kalır!).',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Sinakalset (Kalsimimetik) & Aktif D Vitamini (Kalsitriol / Alfakalsidol)',
        action: 'individualize',
        actionLabel: 'Endokrin/Nefroloji Planına Göre Yönet (sHPT’de Post-Op Aç Kemik İçin Pre-Op Kalsitriol Yüklemesi!)',
        timing: 'Paratiroidektomi sonrası Sinakalset derhal kesilir; yüksek Aç Kemik riskinde pre-op Kalsitriol başlanabilir',
        rationale:
          'Eksizyon sonrası Sinakalset’e devam edilmesi ağır hipokalsemiyi derinleştirir; pre-op Kalsitriol yüklemesi Aç Kemik şiddetini azaltabilir.',
      },
      {
        drugClass: 'İmmünosüpresifler (Tersiyer HPT — Böbrek Nakli: Takrolimus, MMF, Prednizolon)',
        action: 'stress_dose',
        actionLabel: 'İmmünosüpresifler Kesilmez · Prednizolon ≥ 5 mg/gün ≥ 4 Hafta İse HPA Stres Doz IV Hidrokortizon!',
        timing: 'Sabah dozları az suyla alınır; indüksiyonda gerekirse 100 mg IV Hidrokortizon uygulanır',
        rationale:
          'Akut greft rejeksiyonunu ve kronik steroid kaynaklı adrenal krizi önler.',
      },
      {
        drugClass: 'Tiyazid Diüretikler, Lityum & Digoksin',
        action: 'hold',
        actionLabel: 'Hiperkalsemik pHPT’de Tiyazidleri Kes · Lityum ve Digoksini Elektrolit/EKG ile Yakından İzle',
        timing: 'Preoperatif dönemde tiyazidler kesilerek Ca²⁺ tutulumu azaltılır',
        rationale:
          'Tiyazid ve lityum hiperkalsemiyi artırır; digoksin hiperkalsemide ölümcül aritmi riski taşır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Hiperkalsemik Kriz / Ağır Hiperkalsemi (Total Ca > 12–14 mg/dL, iCa²⁺ > 1,50 mmol/L, AV Blok/Aritmi, Bilinç Değişikliği), Dışlanmamış MEN-2A Feokromositoma veya Diyalize Girmemiş Hiperkalemik KBH (K⁺ > 5,5)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce %0,9 NaCl / Kalsitonin / Diyaliz veya Feo Dışlaması',
      detail:
        'Ağır hiperkalsemi indüksiyon şoku ve aritmiye, tanısız MEN-2A feokromositoma ise fatal hipertansif krize yol açar.',
    },
    {
      condition: 'Optimize Primer/Sekonder/Tersiyer HPT (Total Ca < 12 mg/dL, Övolemik, K⁺/EKG Stabil, MEN-2A Dışlanmış, NİMM & ioPTH Planı Hazır)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (NİMM-ETT · Ayrı ioPTH Hattı · SCOOP & Aç Kemik Planı)',
      detail:
        'Doğru sıvı, kırık koruması, sinir monitörizasyonu ve post-op kalsiyum takibiyle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Alt Tip & Sendromik Tarama: pHPT vs KBH sHPT vs nakil tHPT ayırt edilir. MEN-1 (hipofiz/pankreas NET/ülser) ve MEN-2A (feokromositoma/MTC!) aile öyküsü, önceki boyun cerrahisi/ses kısıklığı (pre-op vokal kord laringoskopisi!), kemik ağrısı/kırık riski, böbrek taşı/pankreatit öyküsü, AV fistül lokalizasyonu ve SSRI/SNRI/digoksin/Sinakalset/steroid kullanımı sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Serum Total Ca, albümin, doğrudan kan gazı iCa²⁺, PTH, PO₄³⁻, Mg²⁺, ALP (yüksek ALP = ağır Aç Kemik göstergesi!), Na⁺, K⁺, kreatinin/eGFR, tam kan, koagülasyon (üremik kanama!), 25-OH-D vitamini ve 12-derivasyon EKG (kısa QTc, PR/AV blok, Osborn dalgası, KBH’de LVH/hiperkalemi!). MEN-2A şüphesinde plazma serbest metanefrinler zorunludur.',
      ],
      optimizationAndConsults: [
        'Hiperkalsemik pHPT’de %0,9 NaCl ile övolemi sağlanır; sHPT diyaliz hastası ameliyattan önceki 24 saat içinde diyalize alınır (kuru ağırlık ve K⁺ < 5,0). Yüksek Aç Kemik riski (sHPT, ALP > 2× normal, PTH > 1.000) varsa endokrinoloji/nefroloji ile post-op IV kalsiyum/kalsitriol ve HDU/YBÜ yatağı önceden planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'NİMM Uyumlu TIVA veya Dengeli Genel Anestezi (Alternatif: Seçilmiş Odaklanmış Adenomda Servikal Pleksus Bloğu + Sedasyon): Propofol + Remifentanil TIVA, NİMM sinyallerini korur, PONV’yi azaltır ve yumuşak ekstübasyon sağlar. Çift taraflı eksplorasyon, ektopik mediastinal adenom (sternotomi/VATS riski!) veya KBH sHPT’de endotrakeal genel anestezi standarttır.',
      ],
      monitoringAndAccess: [
        'Çift Damar Yolu Stratejisi: 1) İnfüzyon/anestezi hattı + 2) ioPTH kan çekimi için infüzyonsuz ayrı geniş periferik ven veya invaziv arteriyel hat (KBH sHPT, ciddi KAH veya karsinomda AV fistülsüz koldan arteriyel hat!). 5-derivasyon EKG, NİMM-ETT, kantitatif TOF ve ısı probu (ioPTH bekleme süresinde aktif ısıtma!).',
      ],
      airwayManagement: [
        'NİMM-ETT Doğru Yerleşimi & Nazik Boyun Ekstansiyonu: Yüzey elektrotlu NİMM-ETT videolaringoskop ile vokal kordlar arasında konumlandırılır ve tüp sabitlenir (kayganlaştırıcı jel/topikal lidokain elektrot temasını bozabilir!). Osteoporoz/renal osteodistrofide omuz altı rulo aşırı hiperekstansiyon yapmadan nazikçe yerleştirilir.',
      ],
      inductionAndMaintenance: [
        'Normokapni, %0,9 NaCl & ioPTH Zamanlaması: Hipoventilasyondan kaçınılır (EtCO₂ 32–38 mmHg; asidoz iCa²⁺’yı yükseltir!). Cerrahi ekip ile bazal (pre-insizyon/pre-eksizyon) ve eksizyon sonrası 5–10–15. dk ioPTH saatleri kayıt altına alınır; cerrah Metilen Mavisi talep ederse SSRI/G6PD kontrolü yapılmadan uygulanmaz.',
      ],
      ventilationFluidPosition: [
        'Kalsiyumsuz İzotonik Sıvı, Kırık Koruması & Göz/AV Fistül Güvenliği: pHPT’de %0,9 NaCl tercih edilir (RL ✕!); KBH’de hacim kısıtlı/dengeli yaklaşım izlenir. Ters Trendelenburg (15–20°) venöz kanamayı azaltır; kollar gövde yanında pedlenirken AV fistül trili periyodik kontrol edilir ve tüm kemik çıkıntıları patolojik kırığa karşı kalın pedlenir.',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz Ekstübasyon & Ses / Hava Yolu Kontrolü: Boyun hematomunu önlemek için Remifentanil/Lidokain ile öksürme/ıkınma olmadan uyanık ekstübasyon yapılır; ekstübasyon anında stridor/ses kalitesi değerlendirilir (bilateral RLN hasarı veya erken hematom taraması!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İlk 6–24 Saat Boyun Hematomu (SCOOP) & 6–72 Saat Seri iCa²⁺/Mg²⁺/PO₄³⁻/K⁺ İzlemi: Tüm boyun cerrahilerinde baş 30° yüksekte, boyun sargısı şişlik/ekimoz yönünden görünebilir tutulur ve başucunda sütür açıcı (SCOOP) bulunur. sHPT/yüksek ALP’li hastalar ilk 24–72 saatte 4–6 saatlik iCa²⁺, Mg²⁺, PO₄³⁻, K⁺ ve telemetri (QTc!) takibiyle HDU/YBÜ’de izlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz & PONV-Korumalı Analjezi: Parasetamol, yara yeri lokal infiltrasyonu/yüzeyel servikal pleksus bloğu ve düşük doz Fentanil kullanılır; agresif PONV profilaksisi (Ondansetron + Deksametazon — uzun QTc gelişirse Ondansetron’a dikkat!) boyun içi venöz basıncı ve hematom riskini azaltır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Aç Kemik Sendromu & Kalıcı Hipoparatiroidizm Yönetimi: iCa²⁺ < 1,0 mmol/L veya semptomatik hipokalsemide (parestezi, Chvostek/Trousseau, kramp, laringospazm, uzun QTc) derhal 1–2 g IV %10 Kalsiyum Glukonat (10–20 dk’da, EKG eşliğinde) + ardından sürekli IV Kalsiyum infüzyonu (0,5–2 mg elemental Ca/kg/sa), IV MgSO₄ (Mg²⁺ ≥ 2,0 mg/dL!) ve yüksek doz oral Kalsiyum Karbonat + Kalsitriol başlanır; KBH’de eşlik eden paradoksal hiperkalemi yönünden K⁺ izlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hyperparathyroidism-anesthesia-pearls',
      title: 'Paratiroidektomi & Hiperparatiroidizmde 4 Kritik Ameliyathane İncisi',
      badge: 'Endokrin & KBH Anestezi',
      tone: 'indigo',
      items: [
        '1. Metilen Mavisi = Anesteziyolog İçin İkili Tuzak! Cerrah paratiroidi boyamak için yüksek doz IV Metilen Mavisi verdiğinde: (a) SpO₂ birkaç dakika içinde yalancı olarak %65–85’e düşer (660 nm ışık absorbsiyonu! — PaO₂ normaldir, kan gazıyla doğrula), (b) SSRI/SNRI/MAOI/Tramadol/Fentanil kombinasyonunda hayatı tehdit eden SEROTONİN SENDROMU gelişebilir!',
        '2. ioPTH (Miami Kriteri) İçin Damar Yolu Disiplini: PTH’nin yarı ömrü 3–5 dakikadır; eksizyon sonrası 10. dk’da ≥ %50 düşüş beklenir. Kan örneğini asla Propofol/sıvı giden hattan çekme — infüzyonsuz ayrı periferik ven veya arter hattı kullan ve tüpü hemolizsiz, buz/laboratuvar protokolüne uygun gönder!',
        '3. Aç Kemik Sendromu vs Geçici Hipoparatiroidizm: Her ikisinde de iCa²⁺ düşer; ancak Aç Kemik Sendromunda fosfat (PO₄³⁻) ve magnezyum (Mg²⁺) da DÜŞÜKTÜR (hipoparatiroidizmde PO₄³⁻ yüksektir!), kalsiyum ihtiyacı çok daha yüksektir (sürekli IV infüzyon!) ve KBH diyaliz hastalarında paradoksal HİPERKALEMİ eşlik edebilir!',
        '4. Ektopik Mediastinal Paratiroid Adenomu: Adenomların ~%1–2’si derin ön/orta mediastendedir (timus/aortopulmoner pencere) — VATS (tek akciğer ventilasyonu!) veya parsiyel sternotomi gerekebileceğinden pre-op görüntüleme (4D-BT/sestamibi) mutlaka anestezi ekibince incelenmelidir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Post-Paratiroidektomi Akut Boyun Hematomu (SCOOP) veya Ağır Hipokalsemik Laringospazm / TdP (Aç Kemik)',
    subtitle: 'Boyun Hematomunda Yatak Başında SCOOP Açılımı · Hipokalsemik Laringospazm / Uzun QTc’de Derhal IV %10 Kalsiyum Glukonat!',
    triggers: [
      'Ekstübasyon sırasında öksürme/hipertansiyon veya KBH üremik kanama zemininde boyun içi arteriyel/venöz kanama (ilk 6–24 sa)',
      'KBH sHPT veya yüksek ALP’li pHPT paratiroidektomisi sonrası hızla derinleşen Aç Kemik hipokalsemisi (iCa²⁺ < 0,85–0,90 mmol/L) ve hipomagnezemi',
    ],
    recognition: [
      'BOYUN HEMATOMU: Hızla büyüyen gergin boyun şişliği, ajitasyon, yutma güçlüğü, inspiratuvar stridor, taşipne ve geç dönemde desatürasyon/siyanöz!',
      'AÇ KEMİK / HİPOKALSEMİK ACİL: Perioral/parmak uyuşması, karpopedal tetani, ani inspiratuvar stridor/laringospazm, jeneralize nöbet, QTc > 500 ms → Torsades de Pointes veya ani hipotansiyon/kalp yetersizliği!',
    ],
    immediateSteps: [
      '1. AKUT BOYUN HEMATOMUNDA (SCOOP PROTOKOLÜ): %100 O₂ + yardım çağır; hava yolu tehdit altındaysa entübasyonu BEKLEMEDEN yatak başında cilt ve derin strap kas sütürlerini derhal açıp hematomu boşalt (dekompresyon!), ardından deneyimli ekip ile VL kullanarak küçük çaplı ETT ile güvenle entübe et ve hemostaz için ameliyathaneye al!',
      '2. AĞIR HİPOKALSEMİK LARİNGOSPAZM / TETANİ / UZUN QTc’DE: %100 O₂ + CPAP/hava yolu desteği sağla; derhal 10–20 mL (1–2 g) %10 IV Kalsiyum Glukonat (EKG monitörizasyonu altında 10 dk’da; arrest/ağır şokta santralden %10 CaCl₂ 5–10 mL) uygula ve hemen ardından sürekli IV Kalsiyum Glukonat infüzyonuna (0,5–2 mg elemental Ca/kg/sa) geç!',
      '3. MAGNEZYUM & TORSADES KORUMASI: Hipomagnezemiyi düzeltmeden hipokalsemi kırılmaz — 2 g IV MgSO₄ (10–20 dk’da; TdP’de 1–2 dk’da!) ver; seri 2–4 saatlik iCa²⁺, Mg²⁺, PO₄³⁻ ve (KBH’de!) K⁺ takibi başlat ve Kalsitriol ekle.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-obstruction',
    portalEmergencyLabel: 'Akut Hava Yolu Obstrüksiyonu (Hematom / Laringospazm) Protokolünü Aç',
  },
  quickChecklist: [
    'Alt tip (pHPT vs KBH sHPT vs nakil tHPT) belirlendi; MEN-2A şüphesinde pre-op feokromositoma, FHH ve (sHPT’de) diyaliz/K⁺/AV fistül doğrulandı',
    'Pre-op Total Ca (< 12 mg/dL) / iCa²⁺, ALP, PO₄³⁻, Mg²⁺, EKG (QTc/AV blok) ve digoksin/Sinakalset/steroid (HPA!) durumu kontrol edildi',
    'NİMM-ETT (idame NMB ✕) ve ioPTH (Miami kriteri) için infüzyonsuz ayrı damar yolu + aktif ısıtma hazırlandı',
    'RL ve hipoventilasyondan kaçınıldı; Metilen Mavisi istendiyse SSRI/SNRI serotonin sendromu, G6PD ve yalancı SpO₂ düşüşü kontrol edildi; osteoporoz kırık koruması yapıldı',
    'Öksürüksüz ekstübasyon + başucu SCOOP hematom seti ve 6–72 sa Aç Kemik (iCa²⁺/Mg²⁺/PO₄³⁻/K⁺ + IV Ca Glukonat) takip planı kuruldu',
  ],
  contextualLinks: [
    {
      label: 'Hiperkalsemi (4 Basamaklı Kriz Tedavisi · %0,9 NaCl · Kalsitonin · Zoledronat / Denosumab)',
      href: '#arac=comorbidities&sub=hypercalcemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Hipokalsemi (Post-Paratiroidektomi Aç Kemik Sendromu · IV Ca Glukonat & Laringospazm)',
      href: '#arac=comorbidities&sub=hypocalcemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Hipoparatiroidizm & Psödohipoparatiroidizm (Kalıcı Post-Cerrahi PTH Kaybı & ↑PO₄³⁻)',
      href: '#arac=comorbidities&sub=hypoparathyroidism',
      badge: 'Endokrin',
    },
    {
      label: 'Kalsiyum Bozuklukları İnteraktif İnfografik (Hiper & Hipokalsemi Yatak Başı Karar Aracı)',
      href: '#infografik=calcium-disorders-icu',
      badge: 'İnfografik',
    },
    {
      label: 'Feokromositoma (MEN-2A Paratiroidektomi Öncesi Zorunlu Tarama!)',
      href: '#arac=comorbidities&sub=pheochromocytoma',
      badge: 'Endokrin',
    },
    {
      label: 'Kronik Böbrek Hastalığı — KBH / Diyaliz (Sekonder HPT · AV Fistül · Üremik Kanama)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'Tiroid Tümörleri & Guatr (NİMM-ETT · RLN Koruması & Boyun Hematomu SCOOP)',
      href: '#arac=comorbidities&sub=thyroid-tumors-and-goiter',
      badge: 'Endokrin',
    },
    {
      label: 'Nefrolitiyazis (Primer HPT Böbrek Taşı Komplikasyonu & Perioperatif Yönetim)',
      href: '#arac=comorbidities&sub=nephrolithiasis',
      badge: 'Renal',
    },
    {
      label: 'Akut Hava Yolu Obstrüksiyonu Acil Protokolü (Boyun Hematomu SCOOP & Hipokalsemik Laringospazm)',
      href: '#arac=emergencies&sub=airway-obstruction',
      badge: 'Acil',
    },
    {
      label: 'Malign Aritmiler Acil Protokolü (Hiperkalsemi/Digoksin VF & Aç Kemik Uzun QTc / TdP)',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil',
    },
    {
      label: 'Magnezyum Sülfat Protokolü (Dirençli Aç Kemik Hipokalsemisi & Uzun QTc / TdP)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (NİMM Uyumlu TIVA & PONV / Boyun Hematomu Koruması)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Remifentanil Protokolü (NİMM’de NMB’siz İmmobilite & Öksürüksüz Ekstübasyon)',
      href: '#tedavi=remifentanil',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Wilhelm SM, Wang TS, Ruan DT, et al. The American Association of Endocrine Surgeons Guidelines for Definitive Management of Primary Hyperparathyroidism. JAMA Surg. 2016;151(10):959–968 & Bilezikian JP et al. Evaluation and Management of Primary Hyperparathyroidism (Fifth International Workshop). J Bone Miner Res. 2022;37(11):2293–2314.',
      type: 'guideline',
      note: 'Odaklanmış paratiroidektomi, ioPTH Miami kriteri (10. dk ≥ %50 düşüş), MEN-1/2A taraması, FHH kontrendikasyonu ve postoperatif boyun hematomu/hipokalsemi yönetimi.',
    },
    {
      citation:
        'KDIGO 2017 Clinical Practice Guideline Update for the Diagnosis, Evaluation, Prevention, and Treatment of Chronic Kidney Disease–Mineral and Bone Disorder (CKD-MBD). Kidney Int Suppl. 2017;7(1):1–59 & Witteveen JE et al. Hungry bone syndrome: still a challenge in the post-operative management of primary hyperparathyroidism. Eur J Endocrinol. 2013;168(3):R45–R53.',
      type: 'guideline',
      note: 'KBH sekonder/tersiyer HPT paratiroidektomi endikasyonları, Sinakalset/Kalsitriol yönetimi ve ağır Aç Kemik Sendromu (hipokalsemi, hipofosfatemi, hipomagnezemi, paradoksal hiperkalemi).',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Parathyroid Disease & Anesthesia for Endocrine Surgery.',
      type: 'textbook',
      note: 'NİMM-ETT anestezi yönetimi, Metilen Mavisi SSRI serotonin sendromu ve yalancı SpO₂ düşüşü, hiperkalsemide %0,9 NaCl/asidoz koruması ve osteitis fibrosa patolojik kırık önlemleri.',
    },
  ],
};
