import { ComorbidityDefinition } from '../../types/comorbidities';

export const cholelithiasis: ComorbidityDefinition = {
  id: 'cholelithiasis',
  name: 'Kolelitiazis, Koledokolitiazis ve Akut Biliyer Hastalıklar (Tıkanma Sarılığı, K Vitamini Koagülopatisi, Kolemik Nefropati, Oddi Spazmı & TG18 Kolanjit)',
  englishName: 'Cholelithiasis, Choledocholithiasis & Acute Biliary Disease',
  shortCode: 'Kolelitiazis & Koledokolitiazis',
  category: 'hepatobilier_gis',
  categoryName: 'Hepatobilier & GİS',
  secondaryCategories: ['renal_elektrolit', 'hematolojik_onkolojik'],
  aliases: [
    'Cholelithiasis',
    'Choledocholithiasis',
    'Kolelitiazis',
    'Koledokolitiazis',
    'Safra Taşı',
    'Safra Kesesi Taşı',
    'Koledok Taşı',
    'Biliyer Kolik',
    'Akut Kolesistit',
    'Acute Cholecystitis',
    'Akut Kolanjit',
    'Acute Cholangitis',
    'Tıkanma Sarılığı',
    'Obstrüktif Sarılık',
    'Oddi Sfinkteri',
    'Tokyo Kriterleri',
    'TG18',
    'Kolemik Nefropati',
    'Reynolds Pentadı',
    'Charcot Triadı',
  ],
  tags: [
    {
      label: 'Tıkanma Sarılığı: K Vitamini Koagülopatisi (INR > 1,4’te Nöraksiyel ✕!) · Kolemik Nefropati · Endotoksemi!',
      tone: 'rose',
    },
    {
      label: 'Biliyer NMB Uzaması (Rokuronyum / Vekuronyum) → Sisatrakuryum veya Rokuronyum + TOF + Sugammadeks!',
      tone: 'amber',
    },
    {
      label: 'Opioid Oddi Sfinkter Spazmı (Kolanjiyografide Yalancı Taş!) → IV Glukagon 1–2 mg / Nitrogliserin!',
      tone: 'indigo',
    },
    {
      label: 'Tokyo 2018 (TG18) Grade I–III · Akut Kolanjit Sepsisi · SpO₂ Bozulmaz Ama Jaffe Kreatinin Yalancı Düşebilir!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Tokyo Guidelines 2018 (TG18) · EASL · ASHP/SIS · Stoelting’s 8e',
  summary:
    'Kolelitiazis ve koledokolitiazis spektrumu; asemptomatik safra taşından biliyer koliğe, akut kolesistite (TG18 Grade I–III), tıkanma sarılığına, biliyer pankreatite ve hayatı tehdit eden akut kolanjit septik şokuna (Charcot triadı / Reynolds pentadı) kadar uzanan hepatobilier bir hastalık grubudur. Perioperatif anestezi güvenliğinin temeli tıkanma sarılığına bağlı K vitamini koagülopatisini, kolemik nefropati/endotoksemi kaynaklı böbrek yetmezliğini, safra tuzu kardiyodepresyonunu (“jaundiced heart”), biliyer atılımlı NMB uzamasını ve opioid kaynaklı Oddi sfinkter spazmını yönetmektir.',
  redFlagBanner: {
    title: 'Kolelitiazis, Koledokolitiazis ve Tıkanma Sarılığında 5 Kritik Anestezi Tuzağı',
    message:
      '1) Obstrüktif sarılıkta K vitamini koagülopatisi ve nöraksiyel blok yasağı: Safra tuzları bağırsağa ulaşamadığından yağda eriyen K vitamini emilemez (F II, VII, IX, X eksikliği → uzamış PT/INR); preop IV K₁ Vitamini (10 mg yavaş IV; acilde 4F-PCC/TDP) verilir ve INR > 1,4 iken spinal/epidural blok yapılmaz. 2) Kolemik nefropati ve bağırsak endotoksemisi: Tıkanma sarılığında postoperatif ABH riski ve mortalitesi yüksektir; preop agresif IV övolemi sağlanır, idrar çıkışı ≥ 0,5–1 mL/kg/saat tutulur ve NSAİİ/aminoglikozit gibi nefrotoksiklerden kaçınılır (şiddetli sarılıkta Jaffe kreatinin yalancı düşük çıkabilir!). 3) Biliyer atılımlı NMB uzaması ve “jaundiced heart”: Rokuronyum ve Vekuronyum ağırlıklı safra yoluyla atıldığından obstrüktif sarılıkta etkileri belirgin uzar (Sisatrakuryum veya kantitatif TOF + Sugammadeks!); ayrıca safra asitleri bradikardi ve katekolamin direnci yaratarak indüksiyon hipotansiyonunu derinleştirir. 4) Opioid kaynaklı Oddi sfinkter spazmı: Morfin, Fentanil, Remifentanil ve Meperidin dahil tüm μ-opioidler Oddi basıncını artırıp intraoperatif kolanjiyografide yalancı koledok taşı görünümü oluşturabilir; analjeziyi bozmadan spazmı çözen ilk seçenek IV Glukagon (1–2 mg) veya Nitrogliserin’dir. 5) Akut kolesistitte dolu mide ve TG18 Grade III / kolanjit sepsisi: Akut kolesistit ve biliyer kolik gastroparezi/kusma nedeniyle dolu mide (RSI!) kabul edilir; TG18 Grade III organ yetmezliği veya Reynolds pentadlı kolanjitte acil laparoskopi yerine önce sepsis resüsitasyonu, geniş spektrumlu biliyer antibiyotik ve acil ERCP / perkütan drenaj önceliklidir.',
  },
  cockpitHighlights: [
    {
      label: 'Tıkanma Sarılığı & INR',
      value: 'IV K₁ Vitamini · INR > 1,4 Blok ✕',
      detail: 'K vitamini malabsorpsiyonu → PT/INR uzaması! Elektifte 10 mg yavaş IV K₁ (24–48 sa), acilde 4F-PCC/TDP; düzeltilmeden nöraksiyel ✕!',
      tone: 'rose',
    },
    {
      label: 'Renal & Endotoksemi',
      value: 'Övolemi · İdrar ≥ 0,5–1 mL/kg/sa',
      detail: 'Kolemik nefropati + portal endotoksemi → yüksek post-op ABH riski! NSAİİ/aminoglikozit ✕; Jaffe kreatinin yalancı düşük çıkabilir!',
      tone: 'amber',
    },
    {
      label: 'Oddi & Biliyer NMB',
      value: 'Glukagon 1–2 mg · Sisatrakuryum/TOF',
      detail: 'Tüm μ-opioidler Oddi spazmı yapar (kolanjiyografide yalancı taş → IV Glukagon!). Obstrüksiyonda Rokuronyum uzar → TOF + Sugammadeks!',
      tone: 'indigo',
    },
    {
      label: 'TG18 & Dolu Mide',
      value: 'Akut Kolesistit RSI · Kolanjit ERCP',
      detail: 'Akut kolesistit/kolikte gastroparezi → RSI! TG18 Grade III / Reynolds pentadında önce sepsis resüsitasyonu + biliyer dekompresyon!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Tıkanma Sarılığında (Koledokolitiazis) K Vitamini Koagülopatisi & Endotoksemi: Koledok tıkanıklığı safra tuzlarının duodenuma akışını kestiğinde iki eşzamanlı tehlike doğar: (1) yağda eriyen K vitamini emilemez → F II, VII, IX ve X sentezi azalır (PT/INR uzar; safra kanalı açılmadan veya parenteral K₁ verilmeden düzelmez — buna karşın gerçek sirozdan farklı olarak IV K₁’e 24–48 saatte iyi yanıt verir!); (2) bağırsak lümenindeki safra tuzlarının endotoksin bağlayıcı etkisi kaybolduğundan portal dolaşıma bakteriyel endotoksin transloke olur → sistemik vazodilatasyon, miyokard depresyonu, DİK ve ağır renal hasar.',
    'Kolemik Nefropati (“Bile Cast Nephropathy”) & Jaffe Kreatinin Tuzağı: Yüksek konjuge bilirubin (özellikle > 10–15 mg/dL) ve safra asitleri renal tübüllerde direkt toksik hasar ve safra silendirleri (bile casts) oluşturur; endotoksemi ve hipovolemiyle birleşince postoperatif ABH gelişir (%8–10 mortalite!). Kritik laboratuvar tuzağı: Şiddetli hiperbilirubinemi klasik Jaffe kolorimetrik yönteminde serum kreatinini yalancı düşük ölçtürebilir (enzimatik yöntem veya sistatin C daha güvenilirdir); buna karşılık pulse oksimetre (SpO₂ — 660/940 nm) bilirubin 450 nm’de absorbe ettiği için yüksek sarılıkta bile güvenilir kalır!',
    '“Jaundiced Heart” & Biliyer Farmakokinetik Değişiklikler: Dolaşımdaki yüksek safra asitleri sinoatriyal düğümü baskılayarak bradikardiye yol açar, vasküler α/β-adrenerjik duyarlılığı azaltır ve indüksiyon/kanama sırasında derin hipotansiyon eğilimi yaratır. Karaciğerden safra yoluyla atılan non-depolarizan kas gevşeticilerin (Rokuronyum %70+, Vekuronyum) klirensi tıkanma sarılığında belirgin yavaşlayarak etki sürelerini uzatır; albümin düşüşü ve bilirubin yarışması nedeniyle yüksek proteine bağlanan ajanların (Propofol, Fentanil, Midazolam) serbest fraksiyonu artar.',
    'Oddi Sfinkter Farmakolojisi & Akut Biliyer Sepsis: Morfin, Fentanil, Remifentanil ve eski inanışın aksine Meperidin (Petidin) dahil tüm μ-opioid agonistleri Oddi sfinkter tonusunu ve safra yolu içi basıncı artırır (intraoperatif kolanjiyografide kontrastın duodenuma geçişini engelleyip yalancı koledok taşı görünümü verebilir!). Akut kolanjitte safra yolu basıncı > 20–25 cmH₂O’yu aştığında kolanjiovenöz reflüyle saniyeler/saatler içinde Gram-negatif (E. coli, Klebsiella) ve anaerobik bakteriyemi + septik şok (Reynolds pentadı: ateş, sarılık, sağ üst kadran ağrısı, hipotansiyon, bilinç değişikliği) gelişir.',
  ],
  severityClassification: {
    title: 'Kolelitiazis / Koledokolitiazis & Tokyo Guidelines 2018 (TG18) Şiddet Evrelemesi',
    rows: [
      {
        stage: 'Asemptomatik Kolelitiazis / Komplike Olmayan Biliyer Kolik',
        criteria:
          'Normal LFT, bilirubin ve INR; ateş, lökositoz, pankreatit veya sepsis yok.',
        anestheticImplication:
          'Elektif non-biliyer cerrahi ertelenmez. Kolik atağı varsa dolu mide (RSI!) ve NSAİİ + titre opioid (Oddi spazmı farkındalığı!) uygulanır.',
      },
      {
        stage: 'Akut Kolesistit — TG18 Grade I (Hafif) & Grade II (Orta)',
        criteria:
          'Grade I: Sağ üst kadran ağrısı, Murphy (+), ateş/CRP ↑, organ yetmezliği yok · Grade II: WBC > 18.000, > 72 saat semptom, gangrenöz/amfizematöz kolesistit veya apse.',
        anestheticImplication:
          'Dolu mide (RSI!), erken biliyer antibiyotik (Ampisilin-Sulbaktam / Seftriakson + Metronidazol) ve övolemik resüsitasyon ile erken laparoskopik kolesistektomi güvenlidir (elektif non-biliyer cerrahi ertelenir!).',
      },
      {
        stage: 'Koledokolitiazis & Tıkanma Sarılığı (Obstrüktif Sarılık)',
        criteria:
          'Konjuge bilirubin > 2–10 mg/dL, ALP/GGT yüksekliği, koledok dilatasyonu/taşı; olası uzamış PT/INR ve gizli renal disfonksiyon.',
        anestheticImplication:
          'YÜKSEK PERİOPERATİF RİSK! Preop IV K₁ Vitamini (10 mg), agresif IV hidrasyon, nefrotoksik (NSAİİ/aminoglikozit) ✕, INR > 1,4’te nöraksiyel ✕, Sisatrakuryum veya TOF + Sugammadeks ve öncelikli ERCP dekompresyonu!',
      },
      {
        stage: 'TG18 Grade III Ağır Akut Kolesistit veya Akut Kolanjit (Reynolds Pentadı)',
        criteria:
          'En az bir organ yetmezliği: vazopresör gerektiren hipotansiyon, bilinç değişikliği, PaO₂/FiO₂ < 300, Cr > 2,0, INR > 1,5 veya trombosit < 100.000.',
        anestheticImplication:
          'KRİTİK SEPTİK ŞOK ACİLİ! Önce sepsis demeti (Noradrenalin, dengeli sıvı, geniş spektrumlu Piperasilin-Tazobaktam / Meropenem), acil ERCP (kolanjit) veya perkütan kolesistostomi (Grade III kolesistit) + YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Obstrüktif Sarılıkta Koagülopatiyi Düzelt — INR > 1,4 İken Nöraksiyel Blok MUTLAK ✕!',
      content:
        'Tıkanma sarılığı veya akut kolanjiti olan her hastada preoperatif PT/INR, aPTT ve trombosit görülür. Elektif veya yarı-acil olguda IV K₁ Vitamini (10 mg, 50 mL içinde ≥ 30 dk yavaş infüzyon — anafilaktoid reaksiyon önleme!) 24–48 saatte INR’yi hızla düzeltir; acil kanamalı girişimde 4F-PCC veya TDP hazırlanır. INR ≤ 1,4 ve trombosit ≥ 70.000–80.000 doğrulanmadan spinal/epidural blok kesinlikle yapılmaz.',
    },
    {
      number: 2,
      title: 'Kolemik Nefropati & Endotoksemi Koruması — Pre-Op Övolemi & Nefrotoksik Yasağı!',
      content:
        'Sarılıklı hastada (özellikle bilirubin > 5–10 mg/dL) cerrahi stres ve hipovolemi hızla akut böbrek hasarına (kolemik nefropati) yol açar. Ameliyat öncesi geceden dengeli izotonik IV hidrasyon başlatılır, intraoperatif OAB ≥ 65–70 mmHg ve idrar çıkışı ≥ 0,5–1 mL/kg/saat hedeflenir; NSAİİ (Ketorolak/Diklofenak/İbuprofen), aminoglikozitler ve gereksiz IV kontrast kesinlikle verilmez. Jaffe kreatinin yalancı düşük çıkabileceğinden idrar çıkışı ve enzimatik kreatinin/üre takibi esastır.',
    },
    {
      number: 3,
      title: 'Opioid Oddi Sfinkter Spazmı → İntraoperatif Kolanjiyografide IV Glukagon (1–2 mg) Kurtarması!',
      content:
        'Morfin, Fentanil, Remifentanil ve Meperidin dahil tüm μ-opioid agonistleri Oddi sfinkterini kasarak intraoperatif kolanjiyografide duodenuma kontrast geçişini engelleyebilir (yalancı koledok taşı!). Bu durum geliştiğinde cerrah gereksiz koledok eksplorasyonu yapmadan önce analjeziyi bozmayan IV Glukagon (1–2 mg yavaş IV — 1–2 dk’da Oddi’yi gevşetir; hafif bulantı/hiperglisemi yapabilir) veya IV Nitrogliserin (50–100 µg) uygulanır.',
    },
    {
      number: 4,
      title: 'Biliyer Atılımlı NMB Uzaması — Sisatrakuryum veya Rokuronyum + Kantitatif TOF + Sugammadeks!',
      content:
        'Koledok tıkanıklığında Rokuronyum ve Vekuronyum’un safra yoluyla atılımı bozulduğundan standart dozların etki süresi belirgin uzar. Obstrüktif sarılıkta organ bağımsız Hoffman eliminasyonlu Sisatrakuryum mükemmel bir seçenektir; RSI veya hızlı geri dönüş gerekiyorsa Rokuronyum mutlaka kantitatif TOF kılavuzluğunda verilir ve Sugammadeks ile TOF ≥ 0,95 doğrulanır.',
    },
    {
      number: 5,
      title: 'Akut Kolesistitte Dolu Mide (RSI!) & Biliyer Pankreatit / Kolanjit Dışlaması',
      content:
        'Akut kolesistit, biliyer kolik ve kolanjit hastalarında refleks gastroparezi, bulantı-kusma ve acil serviste verilen opioidler nedeniyle açlık süresi ne olursa olsun mide dolu kabul edilir → modifiye RSI + nazogastrik/orogastrik dekompresyon uygulanır. Ameliyat öncesi serum lipaz/amilaz (eşlikçi akut biliyer pankreatit!) ve kan kültürü/ateş (kolanjit!) mutlaka kontrol edilir.',
    },
    {
      number: 6,
      title: 'TG18 Biliyer Antibiyotik & Prosedür Stratejisi (Laparoskopi vs ERCP vs Kolesistostomi)',
      content:
        'Komplike olmayan düşük riskli elektif laparoskopik kolesistektomide tek doz profilaksi gerekmeyebilir (yüksek riskte > 60 yaş, DM, akut kolesistit, sarılık veya ERCP öyküsünde Sefazolin / Ampisilin-Sulbaktam / Seftriakson!). Orta-ağır kolesistit ve akut kolanjitte enterik Gram-negatif + anaerob kapsamlı geniş spektrum (Piperasilin-Tazobaktam veya Sefepim/Seftriakson + Metronidazol; septik şokta Meropenem) ilk saat içinde başlatılır. Prosedürel pnömoperitonyum/ERCP detayları için portalın Prosedürler modülündeki ilgili kartlara geçilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & Renal Perfüzyon (Kolemik Nefropati & “Jaundiced Heart”)',
      direction: 'up',
      target: 'OAB ≥ 65–70 mmHg · Övolemik Dengeli Kristalloid · İdrar Çıkışı ≥ 0,5–1 mL/kg/saat',
      rationale: 'Safra asitleri bradikardi ve katekolamin direnci yapar; endotoksemi ve hipovolemiyle birleşince hızla kolemik nefropati (ABH) gelişir.',
    },
    {
      parameter: 'Hemostaz & Koagülasyon (Obstrüktif Sarılık)',
      direction: 'stable',
      target: 'INR ≤ 1,4 (Pre-Op IV K₁ Vitamini / Acilde 4F-PCC-TDP) · Trombosit ≥ 70.000–80.000',
      rationale: 'K vitamini eksikliği cerrahi kanamayı ve nöraksiyel/epidural hematom riskini keskin biçimde artırır.',
    },
    {
      parameter: 'Nöromusküler Derlenme & Glukoz / Isı',
      direction: 'stable',
      target: 'Kantitatif TOF ≥ 0,95 (Biliyer NMB Uzaması!) · Glukoz 110–180 mg/dL · 36,5–37,0 °C',
      rationale: 'Obstrüktif sarılıkta Rokuronyum/Vekuronyum uzar; sepsis/karaciğer yetmezliğinde hipoglisemi ve hipotermi koagülopatiyi derinleştirir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NSAİİ’ler (Diklofenak, Ketorolak, İbuprofen) & Aminoglikozitler — Tıkanma Sarılığı, Kolanjit veya ABH’de!',
        detail: 'Kolemik nefropati ve endotoksemi zemininde renal prostaglandin sentezini keserek ağır akut böbrek yetmezliği ve kanama tetikler.',
        alternative: 'Renal fonksiyon normal komplike olmayan biliyer kolikte NSAİİ yararlıdır; ancak sarılık/sepsiste Parasetamol (KCFT normal ise ≤ 2–3 g/gün) + titre Fentanil + TAP/rektus blok!',
      },
      {
        agent: 'Spinal / Epidural Blok (Düzeltilmemiş Obstrüktif Koagülopatide INR > 1,4 veya Kolanjit Sepsisinde!)',
        detail: 'K vitamini eksikliği kanaması ve bakteriyemi zemininde spinal/epidural hematom ve apse riski taşır.',
        alternative: 'Genel anestezi + USG kılavuzlu yüzeyel karın duvarı blokları (bilateral subkostal TAP / rektus kılıf bloğu — koagülopati kontrolüyle!)',
      },
      {
        agent: 'Yüksek Doz Halotan / Eski Volatiller & Kontrolsüz Hipotansiyon',
        detail: 'Hepatik arteriyel kan akımını azaltarak kolestatik karaciğerde iskemik hepatit riskini artırır.',
        alternative: 'Sevofluran veya Desfluran (hepatik kan akımını iyi korur!) veya düşük doz titre Propofol TIVA',
      },
    ],
    caution: [
      {
        agent: 'Rokuronyum & Vekuronyum (Koledokolitiazis / Tıkanma Sarılığında!)',
        detail: 'Ağırlıklı safra yoluyla atıldıklarından obstrüktif sarılıkta etki süreleri belirgin uzar ve tekrarlanan dozlarda birikir.',
        alternative: 'İdamede organ bağımsız Sisatrakuryum; RSI gerekiyorsa Rokuronyum + kantitatif TOF + Sugammadeks',
      },
      {
        agent: 'Tüm μ-Opioid Agonistleri (Morfin, Fentanil, Remifentanil, Meperidin) — İntraoperatif Kolanjiyografide!',
        detail: 'Oddi sfinkter spazmı yaparak kolanjiyografide yalancı koledok taşı görünümü verebilir (Meperidin’in spazm yapmadığı eski bir mittir!).',
        alternative: 'Standart analjezi verilir; kolanjiyografide geçiş olmazsa derhal IV Glukagon (1–2 mg) veya IV Nitrogliserin uygulanır',
      },
      {
        agent: 'Parasetamol (Şiddetli Kolestatik Hepatit / Alkolik Karaciğer / Malnütrisyonda)',
        detail: 'Bozulmuş hepatik glutatyon rezervi olan ağır kolestaz/sepsiste yüksek doz (> 4 g/gün) hepatotoksik olabilir.',
        alternative: 'Ağır karaciğer hasarı yoksa güvenlidir; transaminazlar belirgin yüksek veya malnütre ise günlük maksimum doz ≤ 2 g/gün ile sınırlandırılır',
      },
    ],
    preferred: [
      {
        agent: 'Sevofluran / Desfluran + Kısa Etkili Opioid (Fentanil / Remifentanil) + Sisatrakuryum (veya Rokuronyum + TOF + Sugammadeks)',
        detail: 'Hepatik kan akımını korur, obstrüktif sarılıkta öngörülebilir derlenme sağlar.',
      },
      {
        agent: 'IV Glukagon (1–2 mg) — Oddi Sfinkter Spazmı Kurtarıcısı',
        detail: 'Opioid analjezisini geri çevirmeden 1–2 dakikada Oddi sfinkterini gevşeterek kolanjiyografi geçişini netleştirir.',
      },
      {
        agent: 'Pre-Op IV K₁ Vitamini (10 mg Yavaş IV) + Dengeli Kristalloid Övolemisi + USG Subkostal TAP Bloğu',
        detail: 'Koagülopatiyi düzeltir, kolemik nefropatiyi önler ve postoperatif opioid yükünü azaltır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Ursodeoksikolik Asit (UDCA) & Kolestiramin (Safra Asidi Bağlayıcı)',
        action: 'individualize',
        actionLabel: 'UDCA DEVAM · KOLESTİRAMİN K VİTAMİNİ / İLAÇ EMİLİMİNİ AZALTIR (DİKKAT!)',
        timing: 'Kolestiramin kullanan kaşıntılı tıkanma sarılığı hastasında K vitamini eksikliği derinleşebilir → preop INR mutlaka görülür',
        rationale: 'Koagülopati ve oral ilaç emilim etkileşimini öngörür.',
      },
      {
        drugClass: 'Biliyer Antibiyotikler (Ampisilin-Sulbaktam, Seftriakson, Piperasilin-Tazobaktam, Meropenem)',
        action: 'continue',
        actionLabel: 'AKUT KOLESİSTİT / KOLANJİTTE SAATİNDE KESİNTİSİZ DEVAM (İNTRAOP REDOZAJ!)',
        timing: 'Kolanjit sepsisi varsa ilk 1 saatte yükleme dozu tamamlanır; uzun cerrahide intraoperatif ek doz saatinde verilir',
        rationale: 'Biliyer bakteriyemi ve septik şok mortalitesini doğrudan azaltır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Akut Kolesistit, Biliyer Pankreatit, Akut Kolanjit veya Düzeltilmemiş Tıkanma Sarılığı Koagülopatisi (INR > 1,5) — Elektif Non-Biliyer Cerrahi',
      decision: 'defer',
      decisionLabel: 'Elektif Non-Biliyer Cerrahiyi Ertele — Önce Biliyer Enfeksiyon / Sarılık / Koagülopati Tedavisi',
      detail: 'Aktif biliyer sepsis, pankreatit veya sarılıkla elektif başka bir ameliyata girmek yüksek ABH, kanama ve mortalite riski taşır.',
    },
    {
      condition: 'TG18 Grade III Ağır Kolesistit / Reynolds Pentadlı Kolanjit (Şok, Çoklu Organ Yetmezliği)',
      decision: 'defer',
      decisionLabel: 'Acil Kolesistektomi Yerine Önce Sepsis Resüsitasyonu + Acil ERCP / Perkütan Kolesistostomi',
      detail: 'Tokyo 2018 kılavuzuna göre ağır septik şoktaki hastada erken biliyer drenaj + YBÜ stabilizasyonu primer cerrahiden çok daha düşük mortalitelidir.',
    },
    {
      condition: 'Asemptomatik Kolelitiazis veya Resüsite/Antibiyotikli TG18 Grade I–II Kolesistit / Stabil Koledokolitiazis (INR ≤ 1,4, Hidrate)',
      decision: 'proceed',
      decisionLabel: 'Övolemi, Aspirasyon Koruması, Biliyer NMB/TOF ve Glukagon Hazırlığıyla Devam',
      detail: 'Uygun prosedür protokolüyle (Laparoskopik Kolesistektomi / ERCP) güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Semptom spektrumu (asemptomatik, biliyer kolik, akut kolesistit, sarılık/akolik dışkı/koyu idrar, ateş-üşüme-titreme = Charcot triadı, şok/konfüzyon = Reynolds pentadı!), eşlikçi pankreatit, gebelik, obezite/DM, hemolitik anemi (pigment taşı!) ve önceki ERCP/stent öyküsü sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Tam kan (WBC > 18.000 = TG18 Grade II; trombosit < 100.000 = Grade III!), AST/ALT, ALP/GGT, total ve direkt bilirubin, serum lipaz/amilaz (biliyer pankreatit!), PT/INR & aPTT (K vitamini koagülopatisi!), böbrek fonksiyonu (şiddetli sarılıkta enzimatik kreatinin/üre!), elektrolitler ve batın USG/MRCP.',
      ],
      optimizationAndConsults: [
        'Tıkanma sarılığında preop IV K₁ Vitamini (10 mg yavaş IV) + agresif IV dengeli kristalloid hidrasyonu; akut kolesistit/kolanjitte erken geniş spektrumlu biliyer antibiyotik ve kan kültürü; koledok taşında Gastroenteroloji (ERCP) koordinasyonu.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Endotrakeal entübasyonlu genel anestezi standarttır (Sevofluran/Desfluran + Fentanil/Remifentanil + Sisatrakuryum veya Rokuronyum/Sugammadeks). INR normal açık kolesistektomide torasik epidural; laparoskopide USG bilateral subkostal TAP bloğu opioid yükünü azaltır.',
      ],
      monitoringAndAccess: [
        'Standart 5-derivasyon EKG (safra tuzu bradikardisi!), SpO₂ (yüksek bilirubinde de güvenilirdir!), EtCO₂, çekirdek ısı, kantitatif TOF ve tıkanma sarılığı/kolanjitte saatlik idrar çıkışı (Foley ≥ 0,5–1 mL/kg/saat!) + invaziv arter hattı.',
      ],
      airwayManagement: [
        'Akut kolesistit, biliyer kolik, obstrüksiyon veya opioid kullanımında dolu mide kabul edilerek modifiye RSI (Rokuronyum + Sugammadeks) ve entübasyon sonrası mide dekompresyonu (OG/NG sonda) uygulanır.',
      ],
      inductionAndMaintenance: [
        '“Jaundiced heart” indüksiyon hipotansiyonuna karşı övolemik yavaş titre indüksiyon + çekili Noradrenalin/Fenilefrin; kolanjiyografi planlanıyorsa IV Glukagon (1–2 mg) hazır; ikili POBK profilaksisi (Ondansetron + Deksametazon).',
      ],
      ventilationFluidPosition: [
        'Ters Trendelenburg + sol lateral tilt (laparoskopi) venöz dönüşü azalttığından övolemi korunur; CO₂ pnömoperitonyumu 12–14 mmHg ile sınırlandırılır; tıkanma sarılığında nefrotoksikler ve hipovolemiden kesinlikle kaçınılır.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95 (biliyer atılımlı NMB uzaması dışlanarak!), normotermi ve tam uyanıklıkla ekstübasyon; septik şoklu TG18 Grade III / kolanjit hastası entübe olarak YBÜ’ye alınır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Komplike olmayan kolelitiazis/Grade I kolesistit servise çıkabilir; obstrüktif sarılık (bilirubin > 5–10), ABH riski, koagülopati veya kolanjit sepsisi olan hastalar ilk 24–48 saat HDU/YBÜ’de idrar çıkışı, kreatinin, INR ve laktat açısından izlenir.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi: Parasetamol (ağır KC hasarı yoksa) + USG subkostal TAP/port infiltrasyonu + titre düşük doz opioid; tıkanma sarılığı ve sepsiste NSAİİ’lerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif artan sarılık, şiddetli karın ağrısı, ateş, safra drenajı veya şok gelişirse erken safra yolu yaralanması/kaçağı, biloma, hemobilia veya kolanjit açısından acil cerrahi/görüntüleme değerlendirmesi yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'biliary-oddi-glucagon-and-pregnancy',
      title: 'İki Klinik İnci: İntraoperatif Kolanjiyografide Oddi Spazmı & Gebelikte Kolelitiazis',
      badge: 'Oddi Spazmı & Gebelik',
      tone: 'indigo',
      items: [
        'Oddi Sfinkter Spazmı & IV Glukagon (1–2 mg): İntraoperatif kolanjiyografide kontrast duodenuma geçmiyorsa bunun nedeni koledok taşı olabileceği gibi indüksiyon/idamede verilen Fentanil, Remifentanil veya Morfin’in yaptığı Oddi sfinkter spazmı da olabilir. IV Glukagon (1–2 mg yavaş IV) analjeziyi bozmadan 1–2 dakikada sfinkteri gevşetir ve gereksiz koledokotomi/ERCP’yi önler; ikinci seçenek IV Nitrogliserin (50–100 µg) veya düşük doz Nalokson’dur.',
        'Gebelikte Semptomatik Kolelitiazis / Akut Kolesistit: Apandisitten sonra gebelikte en sık 2. non-obstetrik cerrahi nedenidir (progesteron safra kesesi boşalmasını yavaşlatır). SAGES kılavuzuna göre laparoskopik kolesistektomi tüm trimesterlerde (ideal olarak 2. trimesterde) güvenle yapılabilir: sol lateral uterus kaydırması (≥ 20 hf), düşük pnömoperitonyum basıncı (10–12 mmHg), EtCO₂ 30–34 mmHg (gebelik normokapnisi!), RSI aspirasyon koruması ve pre/post-op fetal kalp hızı izlemi şarttır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Kolanjit Septik Şoku (Reynolds Pentadı) veya Obstrüktif Sarılıkta Refrakter Hipotansiyon / Kanama Kurtarma',
    subtitle: 'Biliyer Bakteriyemi, Vazopleji ve K Vitamini Koagülopatisinde İlk Adımlar',
    triggers: [
      'Koledokolitiazise bağlı yüksek basınçlı biliyer obstrüksiyon ve kolanjiovenöz Gram-negatif bakteriyemi (ERCP veya cerrahi manipülasyon anında ani sepsis boşalması!)',
      '“Jaundiced heart” + endotoksemi zemininde indüksiyon veya pnömoperitonyum hipotansiyonu',
      'Düzeltilmemiş K vitamini eksikliğine bağlı diffüz cerrahi kanama',
    ],
    recognition: [
      'KOLANJİT SEPTİK ŞOKU: Ani ateş/titreme veya hipotermi, refrakter vazoplejik hipotansiyon (OAB < 60 mmHg), taşikardi, yükselen laktat, oligüri ve konfüzyon.',
      'OBSTRÜKTİF KANAMA: Karaciğer yatağından veya girişim alanından pıhtılaşmayan diffüz sızıntı + uzamış PT/INR.',
    ],
    immediateSteps: [
      '1. SEPSİS RESÜSİTASYONU & ERKEN NORADRENALİN: İnvaziv arter hattı aç, %100 O₂ ver, dengeli kristalloid (30 mL/kg kontrollü) ve erken Noradrenalin infüzyonuyla OAB ≥ 65 mmHg sağla (dirençli vazoplejide Vazopressin + IV Hidrokortizon 200 mg/gün ekle).',
      '2. İLK SAAT GENİŞ SPEKTRUMLU ANTİBİYOTİK & ACİL DEKOMPRESYON: Kan kültürü alıp gecikmeden biliyer geçişli geniş spektrumlu antibiyotik (Piperasilin-Tazobaktam veya Meropenem) uygula; kaynak kontrolü için acil ERCP / perkütan biliyer drenajı hızlandır.',
      '3. AKUT KOAGÜLOPATİ & RENAL KORUMA: Aktif kanamada acil IV 4F-PCC (veya TDP 10–15 mL/kg) + IV K₁ Vitamini (10 mg yavaş IV) ver; nefrotoksikleri kes, saatlik idrar çıkışı ve seri laktat/enzimatik kreatinin takibiyle YBÜ’ye al.',
    ],
    portalEmergencyHref: '#arac=procedures&sub=ercp',
    portalEmergencyLabel: 'ERCP Anestezi & Biliyer Dekompresyon Protokolünü Aç',
  },
  quickChecklist: [
    'TG18 şiddet evresi (kolik / Grade I–III kolesistit / koledokolitiazis / kolanjit) ve eşlikçi biliyer pankreatit (lipaz!) değerlendirildi',
    'Obstrüktif sarılıkta PT/INR, trombosit ve böbrek fonksiyonu (Jaffe kreatinin tuzağı!) kontrol edildi; gerekirse IV K₁ Vitamini (10 mg) verildi ve INR > 1,4’te nöraksiyel blok dışlandı',
    'Kolemik nefropati koruması için pre-op dengeli IV hidrasyon başlatıldı; sarılık/sepsiste NSAİİ ve aminoglikozit dışlandı',
    'Akut kolesistit/kolikte dolu mide (RSI) uygulandı; obstrüktif sarılıkta Sisatrakuryum veya Rokuronyum + kantitatif TOF + Sugammadeks seçildi',
    'İntraoperatif kolanjiyografi Oddi spazmı için IV Glukagon (1–2 mg) ve yüksek riskli/enfekte vakada biliyer antibiyotik hazırlandı',
  ],
  contextualLinks: [
    {
      label: 'Laparoskopik Kolesistektomi Prosedür Protokolü (Pnömoperitonyum, TAP Blok & POBK)',
      href: '#arac=procedures&sub=lap-chole',
      badge: 'Prosedür',
    },
    {
      label: 'Açık Kolesistektomi Prosedür Protokolü (Subkostal İnsizyon & Epidural/Analjezi)',
      href: '#arac=procedures&sub=open-chole',
      badge: 'Prosedür',
    },
    {
      label: 'ERCP Prosedür Protokolü (Koledokolitiazis, Kolanjit & Pron Hava Yolu)',
      href: '#arac=procedures&sub=ercp',
      badge: 'Prosedür',
    },
    {
      label: 'Seftriakson Monografisi (Biliyer Cerrahi Profilaksisi & Kolesistit Tedavisi)',
      href: '#tedavi=ceftriaxone',
      badge: 'Antimikrobiyal',
    },
    {
      label: 'Ampisilin-Sulbaktam Monografisi (Biliyer Profilaksi & Hafif-Orta Kolesistit)',
      href: '#tedavi=ampicillin-sulbactam',
      badge: 'Antimikrobiyal',
    },
    {
      label: 'Piperasilin-Tazobaktam Monografisi (Ağır Kolesistit, Kolanjit & HPB Sepsisi)',
      href: '#tedavi=piperacillin-tazobactam',
      badge: 'Antimikrobiyal',
    },
    {
      label: 'Meropenem Monografisi (TG18 Grade III Kolanjit & Septik Şok)',
      href: '#tedavi=meropenem',
      badge: 'Antimikrobiyal',
    },
    {
      label: 'Sugammadeks Protokolü (Obstrüktif Sarılıkta Uzamış Rokuronyumun Hızlı Derlenmesi)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Yokoe M, Hata J, Takada T, et al. Tokyo Guidelines 2018: Diagnostic Criteria and Severity Grading of Acute Cholecystitis & Kiriyama S et al. Tokyo Guidelines 2018: Acute Cholangitis. J Hepatobiliary Pancreat Sci. 2018;25(1):17–54.',
      type: 'guideline',
      note: 'TG18 Grade I–III akut kolesistit ve akut kolanjit evrelemesi, biliyer antibiyotik seçimi, acil ERCP ve Grade III’te perkütan kolesistostomi endikasyonları.',
    },
    {
      citation:
        'European Association for the Study of the Liver (EASL). EASL Clinical Practice Guidelines on the Prevention, Diagnosis and Treatment of Gallstones. J Hepatol. 2016;65(1):146–181.',
      type: 'guideline',
      note: 'Kolelitiazis, koledokolitiazis, biliyer kolik, gebelikte kolesistektomi ve endoskopik/cerrahi zamanlama önerileri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Diseases of the Liver and Biliary Tract.',
      type: 'textbook',
      note: 'Obstrüktif sarılıkta K vitamini koagülopatisi, kolemik nefropati/endotoksemi, “jaundiced heart”, biliyer NMB uzaması, Jaffe kreatinin/SpO₂ farkı ve opioid Oddi sfinkter spazmında IV Glukagon kurtarması.',
    },
  ],
};
