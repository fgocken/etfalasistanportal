import { ComorbidityDefinition } from '../../types/comorbidities';

export const chiariMalformation: ComorbidityDefinition = {
  id: 'chiari-malformation',
  name: 'Chiari Malformasyonu — Tip I–II ve Siringomiyeli (Non-Nöroşirürjik Komorbidite, Obstetrik/Nöroaksiyel, CSA & Lateks-Free)',
  englishName:
    'Chiari Malformation Types I–II & Syringomyelia (ORPHA:268882 / ORPHA:3280) — Neutral Cervical Airway, Obstetric & Neuraxial Decision Tree (ADP Herniation Risk), Brainstem CSA / Opioid Hypersensitivity, Succinylcholine Ban in Syringomyelia/Chiari II, Latex-Free OR & Pseudo-Chiari (SIH) Trap',
  shortCode: 'Chiari I–II',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['solunum', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:268882',
  aliases: [
    'Chiari Malformasyonu',
    'Arnold-Chiari Malformasyonu',
    'Chiari Tip 1',
    'Chiari Tip 2',
    'Chiari Malformation',
    'Arnold-Chiari',
    'Siringomiyeli',
    'Syringomyelia',
    'ORPHA:268882',
    'ORPHA:3280',
    'Miyelomeningosel',
    'Tonsiller Herniasyon',
  ],
  tags: [
    { label: 'ORPHA:268882 · Aşırı Boyun Ekstansiyon/Fleksiyonu ✕ · Siringomiyeli & Chiari II’de Süksinilkolin MUTLAK ✕!', tone: 'rose' },
    { label: 'Nöroaksiyel Karar: Semptomatik / Syrinx / KİBAS / Chiari II’de Spinal ✕ · Obstetrikte Erken Epidural (ADP ✕!)', tone: 'amber' },
    { label: 'Beyin Sapı CSA & Aşırı Opioid Duyarlılığı · Chiari II’de %100 Lateks-Free OR + VP Şant + Vokal Kord!', tone: 'indigo' },
    { label: 'Nötr Video Laringoskopi · Valsalva / Öksürük ✕ · Pseudo-Chiari (SIH) Ayırımı · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'Orphanet ORPHA:268882 · Stoelting’s 8e · Chestnut’s Obstetric Anesthesia · NYSORA / ASRA',
  summary:
    'Chiari Malformasyonu (Tip I — ORPHA:268882: serebellar tonsillerin foramen magnumdan > 5 mm aşağı sarkması, sıklıkla siringomiyeli ORPHA:3280 ile birlikte; Tip II: miyelomeningosel/spina bifida + beyin sapı/4. ventrikül herniasyonu + hidrosefali/VP şant!), kraniyoservikal bileşkede BOS akımını tıkayan ve beyin sapı ile alt kraniyal sinirlere bası yapan doğumsal bir anomalidir. (Suboksipital posterior fossa / kraniyoservikal dekompresyon cerrahisinin kendi prosedür protokolü portalın Prosedürler modülündedir.) Non-nöroşirürjik cerrahiye, doğuma/sezaryene, ortopedik skolyoz cerrahisine veya pediatrik/ürolojik girişimlere gelen Chiari hastasında altı anestezi kuralı hayati önem taşır: (1) Nötr boyun pozisyonu — aşırı boyun hiperekstansiyonu veya aşırı fleksiyonu foramen magnumda beyin sapını sıkıştırarak ani bradikardi/asistol ve kuadriparezi yapar (nötr boyun + video laringoskopi / uyanık fiberoptik!); (2) Bulber disfonksiyon (IX, X, XII — sessiz aspirasyon, disfaji, Chiari II’de bilateral vokal kord paralizisi/stridor!) ve medüller Santral Uyku Apnesi (CSA) nedeniyle opioid/sedatiflere AŞIRI HASSASİYET vardır (opioid-sparing analjezi + tam uyanık ekstübasyon + sürekli kapnografi!); (3) Siringomiyeli veya Chiari II’de denervasyon nedeniyle SÜKSİNİLKOLİN MUTLAK ✕ (hiperkalemik arrest → Rokuronyum + TOF!); (4) Chiari II (miyelomeningosel) hastasında %100 LATEKS-FREE AMELİYATHANE ZORUNLU, VP şant açıklığı teyit edilir ve tethered cord (alçak konus) nedeniyle lomber nöroaksiyel yapılmaz; (5) Nöroaksiyel/obstetrik karar — asemptomatik veya başarıyla dekomprese edilmiş Chiari I’de (hidrosefali/KİBAS/geniş syrinx yoksa) deneyimli elde dural ponksiyon yapmadan erken kontrollü epidural 2. evre Valsalva’sını önler; buna karşın semptomatik/dekomprese edilmemiş Chiari I, KİBAS, geniş syrinx veya Chiari II’de SPİNAL ANESTEZİ MUTLAK ✕ (BOS kaçağı → tonsiller herniasyon!); (6) “Pseudo-Chiari” (Spontan İntrakraniyal Hipotansiyon — SIH) mutlaka dışlanır ve Valsalva/öksürük/dik Trendelenburg önlenir.',
  redFlagBanner: {
    title: 'CHİARİ MALFORMASYONU 5 MUTLAK ANESTEZİ TUZAĞI — AŞIRI BOYUN HAREKETİ, SİRİNGOMİYELİ / CHİARİ II’DE SÜKSİNİLKOLİN, DURAL PONKSİYON HERNİASYONU, SANTRAL APNE / OPİOİD HASSASİYETİ VE LATEKS ANAFİLAKSİSİ',
    message:
      '1) BOYUN POZİSYONU: AŞIRI BOYUN HİPEREKSTANSİYONU VEYA AŞIRI FLEKSİYONU MUTLAK ✕ (FORAMEN MAGNUMDA BEYİN SAPI BASISI → ANİ BRADİKARDİ/ASİSTOL & KUADRİPAREZİ!) → NÖTR BOYUN VİDEO LARİNGOSKOPİ / FİBEROPTİK! 2) SÜKSİNİLKOLİN MUTLAK ✕: SİRİNGOMİYELİ (ORPHA:3280) VEYA CHİARİ II (MİYELOMENİNGOSEL/PARAPLEJİ) VARSA DENERVASYON HİPERKALEMİK ARRESTİ NEDENİYLE SÜKSİNİLKOLİN ASLA VERİLMEZ → ROKURONYUM + TOF! 3) NÖROAKSİYEL / DURAL PONKSİYON TUZAĞI: SEMPTOMATİK DEKOMPRESE EDİLMEMİŞ CHİARİ I, KİBAS/HİDROSEFALİ, GENİŞ SİRİNGOMİYELİ, TETHERED CORD (CHİARİ II) VEYA PSEUDO-CHİARİ (SIH) VARSA SPİNAL ANESTEZİ MUTLAK ✕! 4) BEYİN SAPI CSA & OPİOİD HASSASİYETİ: ALT KRANİYAL SİNİR (ASPİRASYON / VOKAL KORD PARALİZİSİ) + SANTRAL UYKU APNESİ → KÜÇÜK DOZ OPİOİDLE UZAMIŞ POST-OP APNE! 5) CHİARİ II (MİYELOMENİNGOSEL): %100 LATEKS-FREE AMELİYATHANE ZORUNLU + VP ŞANT KONTROLÜ!',
  },
  cockpitHighlights: [
    {
      label: 'Boyun & Kraniyoservikal',
      value: 'Tam Nötr · Ekstansiyon ✕',
      detail: 'Baziler invajinasyon / Klippel-Feil tara! Aşırı ekstansiyon/fleksiyon beyin sapı basısı yapar → video laringoskopi / fiberoptik.',
      tone: 'rose',
    },
    {
      label: 'Nöroaksiyel & Obstetrik',
      value: 'Spinal ✕ · Stabilde Epidural',
      detail: 'Semptomatik / syrinx / KİBAS / Chiari II / SIH’de spinal MUTLAK ✕! Asemptomatik/dekomprese gebede ADP’siz erken epidural!',
      tone: 'amber',
    },
    {
      label: 'Solunum, CSA & Lateks',
      value: 'Opioid-Sparing · Lateks-Free!',
      detail: 'Medüller CSA + vokal kord/aspirasyon riski (sürekli EtCO₂!). Chiari II’de %100 Lateks-Free OR + VP şant kontrolü zorunlu!',
      tone: 'indigo',
    },
    {
      label: 'NMB, KİB & Siringomiyeli',
      value: 'Sch ✕ · Valsalva / Öksürük ✕',
      detail: 'Syrinx/Chiari II’de Süksinilkolin ✕ (Rokuronyum + TOF)! Propofol TIVA, normokapni, güçlü PONV, termal yanık koruması!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Chiari Tip I (ORPHA:268882) & Siringomiyeli (ORPHA:3280): Serebellar tonsillerin foramen magnumdan > 5 mm aşağı sarkması kraniyoservikal BOS akımını tıkar; oluşan basınç dalgaları %30–70 olguda omurilik içinde BOS dolu kavitasyona (siringomiyeli → pelerin tarzı dissosiye ağrı-ısı duyu kaybı, el kası atrofisi, skolyoz, alt/üst motor nöron denervasyonu!) yol açar. Klasik semptom öksürme/hapşırma/Valsalva ile tetiklenen suboksipital baş ağrısıdır.',
    'Chiari Tip II (Arnold-Chiari — Miyelomeningosel / Spina Bifida): Neredeyse tüm olgularda açık nöral tüp defektiyle birliktedir; yalnızca tonsiller değil vermis, 4. ventrikül ve beyin sapı aşağı sarkar. %80–90 hidrosefali/VP şant, alt kraniyal sinir paralizisi (bebek/çocukta stridor, bilateral vokal kord paralizisi, aspirasyon!), tethered cord (alçak konus medüllaris) ve çoklu operasyonlara bağlı ağır lateks alerjisi tipiktir.',
    'Beyin Sapı Kompresyonu — Santral Uyku Apnesi (CSA) & Otonomik Disfonksiyon: Medüller solunum kemoreseptörleri ve vagal çekirdeklerin basısı CO₂ yanıtını körelterek santral uyku apnesine, opioid/sedatiflere aşırı duyarlılığa, refleks bradikardi/asistol ataklarına ve ortostatik hipotansiyona yol açar.',
    'Kraniyospinal BOS Basınç Gradyanı & “Pseudo-Chiari” (SIH) Tuzağı: Aşağıdan ani BOS kaybı (spinal anestezi / istenmeyen dural ponksiyon) veya yukarıdan ani KİB/Valsalva sıçraması tonsilleri foramen magnuma sıkıştırır (impaksiyon!). Ayrıca Spontan İntrakraniyal Hipotansiyondaki (SIH) beyin sarkması MRG’de Chiari I’i birebir taklit eder (“pseudo-Chiari”) ve yanlışlıkla LP/spinal yapılırsa herniasyon gelişir!',
  ],
  severityClassification: {
    title: 'Chiari Malformasyonu Fenotipleri ve Non-Nöroşirürjik / Obstetrik Anestezi Triyajı',
    rows: [
      {
        stage: 'Fenotip 1 — Asemptomatik / Hafif Semptomatik veya Başarıyla Dekomprese Edilmiş Chiari I (Hidrosefali & Geniş Syrinx Yok)',
        criteria:
          'KİBAS yok, bulber/CSA bulgusu yok, kontrol MRG’de foramen magnum BOS geçişi açık (veya minimal rastlantısal sarkma).',
        anestheticImplication:
          'Elektif cerrahiye güvenle alınır: nötr boyun pozisyonu, Valsalva/öksürükten kaçınma; gebelikte 2. evre ıkınmasını önlemek için deneyimli elde ADP riski sıfırlanmış erken kontrollü epidural seçilebilir.',
      },
      {
        stage: 'Fenotip 2 — Semptomatik / Dekomprese Edilmemiş Chiari I + Siringomiyeli (ORPHA:3280) veya Bulber / CSA Bulguları',
        criteria:
          'Valsalva baş ağrısı, disfaji/aspirasyon, CSA, ataksi, miyelopati, skolyoz veya geniş servikotorasik syrinx.',
        anestheticImplication:
          'SPİNAL ANESTEZİ MUTLAK ✕! SÜKSİNİLKOLİN MUTLAK ✕! Nötr boyun video laringoskopi/fiberoptik, Propofol TIVA, opioid-sparing analjezi, termal yanık koruması ve post-op sürekli EtCO₂/YBÜ-HDU izlemi!',
      },
      {
        stage: 'Fenotip 3 — Chiari Tip II (Miyelomeningosel / Spina Bifida + Hidrosefali / VP Şant + Tethered Cord)',
        criteria:
          'Beyin sapı herniasyonu, VP şant (%80–90), alt kraniyal sinir paralizisi (stridor/aspirasyon), parapleji, skolyoz, nörojenik mesane.',
        anestheticImplication:
          '%100 LATEKS-FREE OR ZORUNLU! SÜKSİNİLKOLİN MUTLAK ✕! LOMBER NÖROAKSİYEL MUTLAK ✕ (tethered cord + hidrosefali)! Pre-op VP şant açıklığı + vokal kord/stridor değerlendirmesi şart!',
      },
      {
        stage: 'Fenotip 4 — “Pseudo-Chiari” Ayırıcı Tanı Tuzağı (SIH — Spontan İntrakraniyal Hipotansiyon)',
        criteria:
          'Ortostatik baş ağrısı + MRG’de tonsiller sarkma + diffüz pakimeningeal kontrastlanma / subdural sıvı.',
        anestheticImplication:
          'Gerçek Chiari I DEĞİLDİR — tüm spinal/LP girişimleri MUTLAK ✕! SIH komorbidite protokolü (genel anestezi, düz/hafif Trendelenburg, gerekirse hedefli EBP!) uygulanır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Tam Nötr Boyun Pozisyonu — Aşırı Ekstansiyon / Fleksiyon MUTLAK ✕ (Kraniyoservikal Bileşke Koruması!)',
      content:
        'Laringoskopi veya cerrahi pozisyon sırasında aşırı boyun ekstansiyonu/fleksiyonu foramen magnumda tonsilleri ve beyin sapını sıkıştırır (ayrıca Chiari I’e baziler invajinasyon, Klippel-Feil füzyonu ve atlantoaksiyel instabilite eşlik edebilir!) → video laringoskopi veya yüksek riskte uyanık fiberoptik entübasyonla tam nötr boyun korunur!',
    },
    {
      number: 2,
      title: 'Bulber Disfonksiyon, Vokal Kord Paralizisi & Santral Uyku Apnesi (CSA — Aşırı Opioid Duyarlılığı!)',
      content:
        'Alt kraniyal sinir (IX, X, XII) basısı sessiz aspirasyon, öğürme refleksi kaybı ve (özellikle Chiari II’de) bilateral abdüktör vokal kord paralizisi/stridor oluşturur. Medüller bası kaynaklı CSA nedeniyle standart opioid/sedatif dozları uzamış post-op santral apneye yol açar → multimodal opioid-sparing analjezi, tam uyanık/güçlü solunum olmadan ekstübasyon ✕ ve post-op sürekli kapnografi/SpO₂ izlemi şarttır!',
    },
    {
      number: 3,
      title: 'Siringomiyeli & Chiari II’de Süksinilkolin MUTLAK ✕ — Otonomik Bradikardi & Termal Yanık Koruması!',
      content:
        'Siringomiyeli (ORPHA:3280) ve Chiari II miyelomeningosel/paraplejisinde üst/alt motor nöron denervasyonu ölümcül Süksinilkolin hiperkalemisine yol açar → yalnızca Rokuronyum/Sugammadeks (etkilenmemiş ekstremiteden kantitatif TOF!). Otonomik yolak basısı nedeniyle ani bradikardi/ortostatik hipotansiyona karşı Atropin/vazopressör hazır tutulur; siringomiyelide ağrı-ısı duyu kaybı nedeniyle ısıtıcı battaniye yanığı ve bası yarası önlenir!',
    },
    {
      number: 4,
      title: 'Chiari Tip II (Miyelomeningosel) Altın Kuralları: %100 Lateks-Free OR, VP Şant & Tethered Cord!',
      content:
        'Spina bifida/miyelomeningoselli Chiari II hastaları tekrarlayan cerrahiler ve kateterizasyonlar nedeniyle en yüksek lateks anafilaksisi risk grubudur → eldiven, kateter, devre ve IV ekipman %100 LATEKS-FREE hazırlanır (sabah ilk vaka!). Ameliyat öncesi VP şant pompası/KİBAS bulguları sorgulanır; alçak konus medüllaris (tethered cord) nedeniyle lomber nöroaksiyel yapılmaz.',
    },
    {
      number: 5,
      title: 'BOS Basınç Gradyanı & Valsalva Yasağı: Öksürük, Kusma, Yüksek Pnömoperitonyum & Dik Trendelenburg ✕!',
      content:
        'Öksürme, kusma, ıkınma, aşırı PEEP ve laparoskopide yüksek karın içi basıncı + dik Trendelenburg pozisyonu kraniospinal BOS basınç gradyanını bozarak syrinx genişlemesi ve tonsiller sıkışma oluşturur → Propofol TIVA, kesin normokapni (PaCO₂ 35–40), güçlü ikili PONV profilaksisi ve pürüzsüz öksürüksüz ekstübasyon uygulanır.',
    },
    {
      number: 6,
      title: 'Nöroaksiyel & Obstetrik Karar Kuralı: Semptomatik / Syrinx / KİBAS’ta Spinal ✕ · Stabil Gebede Erken Epidural!',
      content:
        'Asemptomatik veya başarıyla dekomprese edilmiş Chiari I gebesinde (KİBAS, hidrosefali, geniş syrinx yok!) 2. evre Valsalva ıkınması tehlikelidir → deneyimli elde dural ponksiyon (ADP!) riski sıfırlanmış, yavaş düşük hacimli erken epidural analjezi + pasif enstrümantal 2. evre iyi bir seçenektir. Buna karşın semptomatik ağır Chiari I, KİBAS/hidrosefali, geniş syrinx, Chiari II veya Pseudo-Chiari (SIH) varsa SPİNAL ANESTEZİ MUTLAK ✕!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ortalama Arter Basıncı (MAP) & Kalp Hızı (Otonomik İnstabilite)',
      direction: 'avoid_swing',
      target: 'Bazalin ±%15’i (MAP ≥ 70–75 mmHg · Refleks Bradikardi / Ortostatik Hipotansiyon ✕)',
      rationale: 'Beyin sapı ve otonomik yolak basısı ani vagal bradikardiye ve pozisyonla şiddetli hipotansiyona (spinal kord/syrinx iskemisi!) yol açar.',
    },
    {
      parameter: 'Arteryel CO₂ (PaCO₂) & İntratorasik Basınç',
      direction: 'stable',
      target: 'Kesin Normokapni: PaCO₂ 35–40 mmHg · Düşük-Orta PEEP (≤ 5–8 cmH₂O)',
      rationale: 'Hiperkapni KİB’i ve tonsiller sıkışmayı artırır; aşırı PEEP/pik basınç venöz drenajı bozarak BOS basıncını yükseltir.',
    },
    {
      parameter: 'Sıcaklık & Bası / Termal Koruma (Siringomiyeli)',
      direction: 'stable',
      target: 'Normotermi 36,0–37,0 °C · Aktif Isıtıcı Temas Sıcaklığı ≤ 38–40 °C (Yanık Koruması!)',
      rationale: 'Siringomiyelide dissosiye ağrı-ısı duyu kaybı ve otonomik termoregülasyon bozukluğu ağrısız ciddi termal yanıklara yol açar.',
    },
    {
      parameter: 'Nöromusküler Derlenme & Post-Op Solunum',
      direction: 'stable',
      target: 'Kantitatif TOF ≥ 0,95 (Sugammadeks!) · Sürekli Post-Op EtCO₂ / SpO₂',
      rationale: 'Minimal rezidüel blok veya opioid fazlalığı bulber disfonksiyonlu/CSA’lı hastada sessiz aspirasyon ve santral apne yapar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (Siringomiyeli, Miyelopati veya Chiari II / Miyelomeningoselde!)',
        detail: 'Üst/alt motor nöron denervasyonuna bağlı ekstrasinaptik AChR artışı ölümcül hiperkalemik kardiyak arrest yapar!',
        alternative: 'Rokuronyum + Sugammadeks (etkilenmemiş ekstremiteden kantitatif TOF!)',
      },
      {
        agent: 'Lateks İçeren Tüm Malzemeler (Chiari Tip II / Miyelomeningosel / Spina Bifida!)',
        detail: 'Çoklu operasyon ve ürolojik kateterizasyon nedeniyle hayatı tehdit eden IgE aracılı anafilaksi riski çok yüksektir!',
        alternative: '%100 Lateks-Free eldiven, sonda, devre, IV setler ve ameliyathane sabah ilk vaka',
      },
      {
        agent: 'Semptomatik / Dekomprese Edilmemiş Chiari I, KİBAS, Geniş Syrinx, Chiari II veya SIH’de Spinal Anestezi',
        detail: 'Dural ponksiyon kaynaklı aşağı yönlü BOS basınç düşüşü akut tonsiller impaksiyon, beyin sapı herniasyonu veya tethered cord yaralanması yapar!',
        alternative: 'Nötr boyun video laringoskopi ile Propofol TIVA genel anestezi veya USG periferik sinir bloğu',
      },
      {
        agent: 'Uzun Etkili / Yüksek Doz Opioidler, Benzodiazepin Premedikasyonu & N₂O (KİBAS / Post-Op Dekompresyonda)',
        detail: 'Medüller CSA’da ağır uzamış santral apne ve CO₂ retansiyonu (→ KİB ↑!) yapar; N₂O KİB’i ve pnömosefali riskini artırır.',
        alternative: 'Propofol TIVA + kısa etkili Remifentanil + multimodal opioid-sparing (Parasetamol, infiltrasyon, periferik blok)',
      },
    ],
    caution: [
      {
        agent: 'Epidural Anestezi (Yalnızca Asemptomatik / Başarıyla Dekomprese Edilmiş Chiari I’de!)',
        detail: 'İstenmeyen dural ponksiyon (ADP) tonsiller herniasyon, hızlı yüksek hacimli epidural bolus ise ani BOS basınç dalgası oluşturabilir!',
        alternative: 'Deneyimli klinisyen, USG kılavuzluğu, yavaş düşük hacimli (3–5 mL) titrasyon ve ADP gelişirse yakın nörolojik izlem!',
      },
      {
        agent: 'Laparoskopik Pnömoperitonyum & Dik Trendelenburg / Prone Pozisyon',
        detail: 'Artan intraabdominal/intratorasik basınç epidural venöz pleksusu şişirip KİB’i ve syrinx basıncını yükseltir!',
        alternative: 'Düşük insuflasyon basıncı (≤ 10–12 mmHg), minimal Trendelenburg ve nötr boyun desteği',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA + Remifentanil + Rokuronyum / Sugammadeks + IV Lidokain',
        detail: 'KİB’i korur, öksürüksüz/pürüzsüz uyanma sağlar, denervasyon hiperkalemisi yapmaz ve post-op opioid yükünü en aza indirir.',
      },
      {
        agent: 'Multimodal Opioid-Sparing Analjezi (Parasetamol + USG Periferik Sinir Bloğu / Yara İnfiltrasyonu)',
        detail: 'Beyin sapı CSA’sında post-op santral solunum depresyonu riskini dramatik biçimde azaltır.',
      },
      {
        agent: 'Atropin & Vazopressör (Fenilefrin/Efedrin) Hazırlığı',
        detail: 'Beyin sapı basısına ve otonomik nöropatiye bağlı ani refleks bradikardi ve ortostatik hipotansiyonu hızla düzeltir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Nöropatik Ağrı / Spastisite İlaçları (Gabapentin, Pregabalin, Baklofen — Siringomiyeli)',
        action: 'individualize',
        actionLabel: 'BAKLOFENİ ASLA ANİ KESME · GABAPENTİNOİDDE OPİOİD SİNERJİSİNE DİKKAT!',
        timing: 'Baklofen kesintisiz devam (intratekal pompa varsa kontrol!); gabapentinoid alan hastada post-op opioid dozu yarıya indirilir',
        rationale: 'Ani Baklofen kesimi yaşamı tehdit eden yoksunluk; gabapentinoid + opioid kombinasyonu ise CSA’da ağır solunum depresyonu yapar.',
      },
      {
        drugClass: 'Antiepileptikler veya VP Şant / Asetazolamid Tedavisi (Eşlik Ediyorsa)',
        action: 'continue',
        actionLabel: 'SABAH DEVAM + ELEKTROLİT / KİBAS KONTROLÜ',
        timing: 'Zamanında verilir',
        rationale: 'Nöbet ve BOS basıncı sıçramasını önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Yeni / İlerleyici Bulber Bulgular (Disfaji, Stridor, Yeni Ses Kısıklığı), İlerleyici Miyelopati veya VP Şant Disfonksiyonu',
      decision: 'defer',
      decisionLabel: 'ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİYİ ERTELE — Önce Nöroşirürji & Kraniyoservikal MRG',
      detail: 'Dekompanse beyin sapı basısı veya tıkalı VP şantla elektif anestezi post-op solunum arresti ve herniasyon riski taşır.',
    },
    {
      condition: 'Ayrımı Yapılmamış Tonsiller Sarkma (Gerçek Chiari I vs Pseudo-Chiari / SIH) + Nöroaksiyel Planı',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Kontrastlı Beyin MRG ve Nöroloji / Nöroşirürji Görüşü',
      detail: 'SIH (pseudo-Chiari) hastasına yapılan spinal/epidural girişim akut beyin sarkması ve subdural hematom oluşturur.',
    },
    {
      condition: 'Stabil Asemptomatik / Dekomprese Chiari I veya Stabil Chiari II (Şant Fonksiyonel · Lateks-Free OR Hazır)',
      decision: 'proceed',
      decisionLabel: 'NÖTR BOYUN, SÜKSİNİLKOLİN YASAĞI, OPİOİD-SPARİNG & LATEKS-FREE (TİP II) İLE DEVAM',
      detail: 'Bazal nörolojik ve kraniyal sinir muayenesi belgelenerek güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Chiari tipi (Tip I vs Tip II), önceki posterior fossa dekompresyonu/duraplasti veya VP şant öyküsü, siringomiyeli varlığı, Valsalva ile suboksipital baş ağrısı, bulber semptomlar (disfaji, boğulma, ses kısıklığı/stridor), uyku apnesi (CSA/OSA) ve bazal fokal/duyusal defisitler belgelenir.',
        'Kraniyoservikal bileşke anomalisi (kısa boyun, Klippel-Feil hareket kısıtlılığı, baziler invajinasyon) ve Chiari II’de lateks alerjisi + skolyoz/restriktif solunum taraması yapılır.',
      ],
      diagnosticsAndLabs: [
        'Güncel Beyin + Servikal (ve syrinx varsa torakolomber) MRG raporu: tonsiller sarkma derecesi, hidrosefali, syrinx genişliği, tethered cord düzeyi ve SIH (pakimeningeal kontrastlanma) dışlaması!',
        'Semptomatik solunum/skolyoz/CSA hastasında bazal AKG (PaCO₂/HCO₃⁻), uyku testi/ev BiPAP-ST ayarları, SFT ve gerektiğinde KBB vokal kord muayenesi.',
      ],
      optimizationAndConsults: [
        'Gebe veya semptomatik hastada Nöroşirürji + (gebelikte) Kadın Doğum ile doğum şekli ve nöroaksiyel uygunluğu yazılı kararlaştırılır; Chiari II’de ameliyathane 24 saat önceden %100 Lateks-Free (sabah ilk vaka) planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezide Propofol TIVA + Remifentanil + Rokuronyum/Sugammadeks (siringomiyeli/Chiari II’de Süksinilkolin MUTLAK ✕!) idealdir. Uygun ekstremite cerrahisinde USG periferik sinir bloğu mükemmel bir alternatiftir; nöroaksiyel yalnızca semptomsuz/dekomprese Chiari I’de bireyselleştirilir.',
      ],
      monitoringAndAccess: [
        'Standart monitörizasyon + kantitatif TOF (etkilenmemiş koldan!), sürekli kapnografi, ısı probu; ileri otonomik instabilite/ağır bulber bası veya büyük cerrahide invaziv arter hattı. Atropin her an elde hazır!',
      ],
      airwayManagement: [
        'Tam nötr boyun pozisyonunda video laringoskopi (ağır hareket kısıtlılığı/baziler invajinasyon/instabilitede uyanık fiberoptik entübasyon!). Bulber disfonksiyon/aspirasyon öyküsünde modifiyeli RSI (Rokuronyum 1,2 mg/kg — Süksinilkolin ✕!); Chiari II çocuklarda vokal kord paralizisi için daha küçük çaplı ETT hazır!',
      ],
      inductionAndMaintenance: [
        'Laringoskopi HT piki ve öksürüğü sıfırlanır (Remifentanil + IV Lidokain); bazal MAP ±%15 korunur; güçlü ikili PONV profilaksisi (Deksametazon + Ondansetron — kusma/Valsalva ✕!) uygulanır.',
      ],
      ventilationFluidPosition: [
        'Kesin normokapni (PaCO₂ 35–40 mmHg), düşük-orta PEEP (≤ 5–8), nötr baş-boyun pozisyonu (dik Trendelenburg ve aşırı boyun rotasyonu/fleksiyonu ✕!), izotonik dengeli sıvılar, normotermi ve siringomiyelide titiz bası/termal yanık koruması!',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 doğrulanır; öksürüksüz ancak TAM UYANIK, güçlü solunum eforu ve hava yolu refleksleri (yutma/öksürük) geri dönmeden ASLA ekstübe edilmez (Chiari II’de ekstübasyon sonrası stridor/vokal kord paralizisine karşı re-entübasyon ve nebülize adrenalin hazır!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Semptomatik Chiari I, siringomiyeli, CSA veya Chiari II hastaları 12–24 saat sürekli SpO₂ + kapnografi (EtCO₂/TcCO₂) monitörlü HDU/YBÜ’de izlenir (ev BiPAP-ST/CPAP cihazı varsa erken bağlanır!).',
      ],
      analgesiaStrategy: [
        'Opioid-sparing multimodal analjezi (Parasetamol + NSAİİ kontrendike değilse + lokal infiltrasyon/periferik blok); sistemik opioid yalnızca mecbur kalınırsa yarı dozda, sürekli kapnografi altında titre edilir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Post-op yeni stridor, disfaji, oksipital baş ağrısı, ekstremite güçsüzlüğü veya uzamış santral apnede acil değerlendirme yapılır; epidural sonrası istenmeyen dural ponksiyon olduysa saatlik nörolojik izlem sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'chiari-obstetric-neuraxial-guide',
      title: 'Obstetrik Doğum & Nöroaksiyel Karar Ağacı (Chestnut’s) — İstenmeyen Dural Ponksiyon (ADP) Yönetimi',
      badge: 'Obstetrik & Nöroaksiyel',
      tone: 'indigo',
      items: [
        '1. Asemptomatik veya Başarıyla Dekomprese Edilmiş Chiari I (Hidrosefali/KİBAS & Geniş Syrinx Yok): Doğumda 2. evre Valsalva ıkınması BOS basınç pikleriyle tonsilleri aşağı iter → deneyimli elde dural ponksiyon yapmadan ERKEN KONTROLLÜ EPİDURAL ANALJEZİ (yavaş 3–5 mL fraksiyone enjeksiyon!) + pasif enstrümantal (vakum/forseps) 2. evre (veya obstetrik endikasyonda epidural sezaryen) genel anestezinin zor hava yolu/aspirasyon risklerinden korur.',
        '2. Semptomatik Ağır Chiari I, KİBAS / Hidrosefali, Geniş Servikotorasik Siringomiyeli veya Chiari Tip II (Tethered Cord): SPİNAL ANESTEZİ MUTLAK ✕ (aktif KİBAS/hidrosefalide tüm nöroaksiyeller MUTLAK ✕!) → elektif sezaryen ve tam nötr boyun video laringoskopi + Propofol TIVA genel anestezi (syrinx/Tip II’de Rokuronyum — Süksinilkolin ✕!).',
        '3. Epidural Sırasında İstenmeyen Dural Ponksiyon (ADP) Gelişirse: Ani BOS kaçağı saatler içinde tonsiller impaksiyon/herniasyon yapabilir → yüksek riskli nörolojik izleme alınır (suboksipital ağrı, diplopi, disfaji, bradikardi, apne!), nöroşirürji anında haberdar edilir ve şiddetli PDPH / semptomatik kötüleşmede deneyimli elde dikkatli, yavaş, düşük basınçlı erken Epidural Kan Yaması (EBP) değerlendirilir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Perioperatif Akut Tonsiller İmpaksiyon / Beyin Sapı Basısı (Ani Bradikardi-Asistol, Santral Apne veya Vokal Kord Paralizisi / Stridor)',
    subtitle: 'Kraniyoservikal Sıkışma, Post-Op Santral Solunum Arresti veya Chiari II Stridorunda İlk 60 Saniye',
    triggers: [
      'Entübasyon/pozisyon sırasında aşırı boyun ekstansiyonu veya fleksiyonu',
      'İstenmeyen dural ponksiyon (ADP) / spinal anestezi sonrası aşağı yönlü BOS basınç düşüşü',
      'CSA/bulber basılı hastada küçük doz opioid-sedatif fazlalığı veya Chiari II’de ekstübasyon sonrası bilateral vokal kord paralizisi',
    ],
    recognition: [
      'BEYİN SAPI BASISI / İMPAKSİYON: Ani açıklanamayan şiddetli bradikardi/asistol, ani hipotansiyon, bilinç kaybı, düzensiz/duran solunum veya yeni kuadriparezi!',
      'POST-OP SANTRAL APNE / VOKAL KORD PARALİZİSİ: Sessiz apne + yükselen EtCO₂ veya ekstübasyon sonrası şiddetli inspiratuvar stridor ve desatürasyon!',
    ],
    immediateSteps: [
      '1. BOYNU TAM NÖTRLEŞTİR & OKSİJENLE: Pozisyon kaynaklıysa baş-boyunu DERHAL tam nötr hatta getir (fleksiyonu/ekstansiyonu kaldır!); %100 O₂ ile pozitif basınçlı ventilasyona başla ve şiddetli bradikardi/asistolde hemen IV Atropin (0,5–1 mg) / Adrenalin uygula!',
      '2. GÜVENLİ HAVA YOLU & REVERSAL: Santral apnede opioid maruziyeti varsa titre IV Nalokson (20–40 µg) + TOF kontrolü/Sugammadeks uygula; stridor/vokal kord paralizisi veya yanıt vermeyen apnede nötr boyun video laringoskopi ile vakit kaybetmeden RE-ENTÜBE ET (PaCO₂ 35–40 normokapni koru!)!',
      '3. ACİL NÖROŞİRÜRJİ & GÖRÜNTÜLEME: ADP sonrası geliştiyse hastayı düz (0°) pozisyonda tut, acil Beyin/Kraniyoservikal BT-MRG çek ve Nöroşirürjiyi acil değerlendirme (şant/dekompresyon veya EBP kararı!) için aktive et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Acil Hava Yolu & Solunum Krizi Protokolünü Aç',
  },
  quickChecklist: [
    'Chiari tipi (Tip I vs Tip II), önceki dekompresyon/VP şant durumu, siringomiyeli varlığı, CSA/bulber semptomlar ve Pseudo-Chiari (SIH) dışlaması doğrulandı',
    'Tam nötr boyun pozisyonu planlandı (aşırı ekstansiyon/fleksiyon ✕ → video laringoskopi / fiberoptik!); baziler invajinasyon/Klippel-Feil tarandı',
    'Siringomiyeli veya Chiari II’de Süksinilkolin kesinlikle dışlandı (Rokuronyum + Sugammadeks + kantitatif TOF!) ve Chiari II’de %100 Lateks-Free OR hazırlandı',
    'Semptomatik Chiari I, KİBAS, geniş syrinx, Chiari II ve SIH’de spinal anestezi yasaklandı (stabil/dekomprese gebede ADP’siz erken epidural değerlendirildi!)',
    'Propofol TIVA, normokapni, güçlü PONV koruması, opioid-sparing analjezi, tam uyanık ekstübasyon ve post-op sürekli EtCO₂/SpO₂ izlemi sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Spontan İntrakraniyal Hipotansiyon — SIH (“Pseudo-Chiari” Ayırımı & LP Yasağı)',
      href: '#arac=comorbidities&sub=spontaneous-intracranial-hypotension',
      badge: 'Nöroloji',
    },
    {
      label: 'Santral Uyku Apnesi — CSA (Beyin Sapı Solunum Depresyonu & Opioid Hassasiyeti)',
      href: '#arac=comorbidities&sub=central-sleep-apnea',
      badge: 'Solunum',
    },
    {
      label: 'Obstrüktif Uyku Apnesi — OSA (Perioperatif Hava Yolu & Opioid-Sparing)',
      href: '#arac=comorbidities&sub=obstructive-sleep-apnea',
      badge: 'Solunum',
    },
    {
      label: 'Kifoskolyoz (Siringomiyeli & Chiari II Eşlikli Restriktif Akciğer Hastalığı)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Solunum',
    },
    {
      label: 'Spinal Disrafizm Spektrumu (Spina Bifida · Miyelomeningosel · Tethered Cord & Lateks)',
      href: '#arac=comorbidities&sub=spinal-dysraphism',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Siringomiyeli ve Siringobulbi (ORPHA:3280 · Sirinks BOS Basıncı & Siringobulbi)',
      href: '#arac=comorbidities&sub=syringomyelia',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'İdiyopatik İntrakraniyal Hipertansiyon — IIH (BOS Basınç Dinamiği Farkı)',
      href: '#arac=comorbidities&sub=idiopathic-intracranial-hypertension',
      badge: 'Nöroloji',
    },
    {
      label: 'Anafilaksi Acil Protokolü (Chiari II / Miyelomeningosel Lateks Alerjisi)',
      href: '#arac=emergencies&sub=anaphylaxis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Acil Hava Yolu Krizi Protokolü (Nötr Boyun & Vokal Kord Paralizisi / Stridor)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Propofol Protokolü (KİB Korumalı & Öksürüksüz TIVA)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Rokuronyum Protokolü (Siringomiyeli & Chiari II’de Süksinilkolinsiz Entübasyon)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (TOF ≥ 0,95 Tam Derlenme & Aspirasyon Koruması)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Orphanet Rare Disease Database — Arnold-Chiari malformation type I (ORPHA:268882) & Syringomyelia (ORPHA:3280).',
      type: 'orphan',
      note: 'ORPHA:268882 / ORPHA:3280 klinik profili, kraniyoservikal bileşke anomalileri, siringomiyeli ve santral uyku apnesi spektrumu.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Chestnut DH, Wong CA, Tsen LC, et al. Chestnut’s Obstetric Anesthesia (6th Ed.) — Chiari Malformation & Syringomyelia.',
      type: 'textbook',
      note: 'Nötr boyun hava yolu, siringomiyeli/Chiari II Süksinilkolin yasağı, lateks-free OR, gebelikte erken epidural vs spinal kontrendikasyonu ve ADP yönetimi.',
    },
    {
      citation:
        'Gruffi L, Peralta FM, Thakkar K, et al. Anesthetic Management of Parturients With Arnold Chiari Malformation-I: A Multicenter Retrospective Study. Int J Obstet Anesth. 2019;37:52–56 & NYSORA Chiari Malformation Anesthetic Management.',
      type: 'guideline',
      note: 'Asemptomatik/dekomprese vs semptomatik Chiari I hastalarında nöroaksiyel güvenlik ayrımı, bulber/CSA izlemi ve post-op solunum güvenliği.',
    },
  ],
};
