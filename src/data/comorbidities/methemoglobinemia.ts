import { ComorbidityDefinition } from '../../types/comorbidities';

export const methemoglobinemia: ComorbidityDefinition = {
  id: 'methemoglobinemia',
  name: 'Methemoglobinemi — Konjenital (CYB5R3 · HbM) & Edinsel İlaç İlişkili (ORPHA:621 · SpO₂ %85 Sabitlenmesi · Çikolata Kan · Metilen Mavisi · G6PD & Serotonin Sendromu)',
  englishName: 'Methemoglobinemia (Congenital CYB5R3/HbM & Acquired Drug-Induced · ORPHA:621)',
  shortCode: 'Methemoglobinemi',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['solunum', 'kardiyovaskuler'],
  isOrphan: true,
  orphaCode: 'ORPHA:621',
  aliases: [
    'Methemoglobinemia',
    'Methemoglobinemi',
    'MetHb',
    'Sitokrom b5 Redüktaz',
    'CYB5R3',
    'Hemoglobin M',
    'HbM',
    'Metilen Mavisi',
    'Methylene Blue',
    'Benzokain',
    'Prilokain',
    'EMLA',
    'Dapson',
    'Saturation Gap',
    'Çikolata Kan',
    'ORPHA:621',
    'ORPHA:330041',
    'ORPHA:464453',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:621 / HbM ORPHA:330041) · %100 O₂’ye Yanıtsız SpO₂ ≈ %85 + Normal PaO₂ (Saturation Gap) + Çikolata Kan!',
      tone: 'rose',
    },
    {
      label: 'Tetikleyiciler KESİN ✕: Benzokain Sprey (TEE/FOB!) · Prilokain (EMLA!) · Dapson · Nitrat/SNP · iNO · Metoklopramid · Rasburikaz!',
      tone: 'amber',
    },
    {
      label: 'Tedavi: Metilen Mavisi 1–2 mg/kg IV (5 dk, Maks 7 mg/kg) — G6PD’de KESİN ✕! · SSRI/SNRI/Linezolid’de SEROTONİN SENDROMU!',
      tone: 'indigo',
    },
    {
      label: 'Alternatif: IV Askorbik Asit & Eksçeynj Transfüzyon · HbM Hastalığı Metilen Mavisine YANITSIZ! · Dapson’da 24–72 sa Rebound!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'BSH / UpToDate Methemoglobinemia Consensus · FDA Methylene Blue Boxed Warning · Orphanet (ORPHA:621 / 330041) · Stoelting 8th Ed.',
  summary:
    'Hem demirinin oksitlenerek ferrik (Fe³⁺) forma dönmesiyle gelişen methemoglobinemi (konjenital CYB5R3 eksikliği [ORPHA:621], HbM hastalığı [ORPHA:330041] veya edinsel lokal anestezik/oksidan ilaç maruziyeti [ORPHA:464453]); hem O₂ bağlanmasını engeller hem de oksihemoglobin eğrisini sola kaydırarak ağır doku hipoksisi yapar. Perioperatif tanı %100 O₂’ye yanıtsız SpO₂ ≈ %85 sabitlenmesi, normal PaO₂ (saturation gap), çikolata rengi kan ve ko-oksimetri ile konur; yönetim oksidan tetikleyicilerin (Benzokain/Prilokain!) yasaklanmasına, uygun hastada IV Metilen Mavisine (G6PD’de ✕, serotonerjik ilaçlarda Serotonin Sendromu uyarısı!) ve gerekirse IV Askorbik Asit / eksçeynj transfüzyona dayanır.',
  redFlagBanner: {
    title: 'Methemoglobinemide (ORPHA:621 · Edinsel / Konjenital) 5 Kritik Anestezi Kuralı',
    message:
      '1) Klasik Ameliyathane Triadı & Ko-Oksimetri Zorunluluğu (Standart SpO₂ Yanılgısı!): Standart 2-dalga boylu pulse oksimetre yüksek MetHb (> %30) varlığında SpO₂’yi %85 civarında kilitler — %100 O₂ verilse de yükselmez! Buna karşın AKG’de PaO₂ normal/yüksek (saturation gap > %5!) ve arter kanı çikolata kahverengisidir (havayla kızarmaz!). Kesin tanı yalnızca çok dalga boylu KO-OKSİMETRİDE ölçülen MetHb % değeriyle konur (standart AKG’nin hesaplanmış SaO₂’sine aldanma!). 2) Anestezideki Başlıca Oksidan Tetikleyicileri Sıfırla: Topikal Benzokain spreyi (TEE, bronkoskopi, uyanık FOB — tek uzun püskürtme bile > %30 MetHb!), Prilokain (rejyonal blok ve pediatrik EMLA kremi!), yüksek doz Lidokain/Artikain, Dapson, Sulfonamidler, Nitratlar/Sodyum Nitroprussid, iNO, Metoklopramid, Rasburikaz ve Fenazopiridin KESİN ✕! Güvenli alternatifler: Propofol, Sevofluran, Fentanil, Remifentanil, Roküronyum ve düşük-standart doz Bupivakain/Ropivakain! 3) Metilen Mavisi Dozu & 3 HAYATİ TUZAK (G6PD · Serotonin Sendromu · > 7 mg/kg Paradoksal Toksisite!): Semptomatik > %20 (KVS/anemide daha erken!) veya asemptomatik > %30 MetHb’de 1–2 mg/kg IV (%1 solüsyon, 5 dk yavaş infüzyon; maks kümülatif 7 mg/kg — fazlası bizzat MetHb ve hemoliz yapar!). ANCAK: (a) G6PD eksikliğinde NADPH olmadığından ETKİSİZDİR ve ağır hemoliz tetikler (KESİN ✕!), (b) Güçlü MAO-A inhibitörüdür — SSRI, SNRI, TCA, Linezolid, Tramadol veya Meperidin alanlarda ölümcül SEROTONİN SENDROMU (FDA Kara Kutu!) yapar, (c) İnfüzyondan hemen sonra 1–2 dk SpO₂’yi yapay olarak %65–80’e düşürür (boya artefaktı)! 4) Alternatif Kurtarma (IV Askorbik Asit · Eksçeynj) & Dapson 24–72 Saat Rebound Tuzağı: G6PD eksikliği veya serotonerjik ilaç kullanımında 1. alternatif yüksek doz IV Askorbik Asit (1,5–2 g veya 30–50 mg/kg IV, 6 sa arayla — etkisi daha yavaştır!); hayatı tehdit eden dirençli MetHb’de (> %40–50, şok, koma, ağır asidoz) acil EKSÇEYNJ TRANSFÜZYON (eritroferez) + FiO₂ 1,0 çözünmüş O₂ desteği hayat kurtarır! Dapson uzun yarı ömrü nedeniyle 24–72 saat rebound MetHb yapar — tek dozla taburcu etme! 5) Konjenital Alt Tipleri Ayır (CYB5R3 Tip I/II vs HbM Hastalığı!): Otozomal resesif Sitokrom b5 Redüktaz (CYB5R3) Tip I izole kronik siyanozla seyreder ve Metilen Mavisi/Askorbik Aside çok iyi yanıt verir; Tip II’de ağır nörolojik tutulum (spastisite, epilepsi, disfaji/aspirasyon!) eşlik eder. Otozomal dominant Hemoglobin M (HbM — ORPHA:330041) hastalığında ise Fe³⁺ yapısal olarak kilitlidir → Metilen Mavisine YANITSIZDIR; iyi kompanse hastada gereksiz yüksek doz Metilen Mavisi zehirlenmesi YAPMA!',
  },
  cockpitHighlights: [
    {
      label: 'Tanısal Triad (Ko-Oksimetri)',
      value: 'SpO₂ ≈ %85 · PaO₂ Normal',
      detail: '%100 O₂’ye yanıtsız SpO₂ %85 + yüksek PaO₂ (saturation gap) + çikolata rengi kan → kesin tanı yalnızca KO-OKSİMETRİ!',
      tone: 'rose',
    },
    {
      label: 'Tetikleyici Yasağı',
      value: 'Benzokain · Prilokain ✕',
      detail: 'TEE/FOB Benzokain spreyi, EMLA (Prilokain), Dapson, Nitrat/SNP, iNO, Metoklopramid & Rasburikaz kesin ✕!',
      tone: 'amber',
    },
    {
      label: 'Metilen Mavisi & Tuzaklar',
      value: '1–2 mg/kg · G6PD / SSRI ✕!',
      detail: '5 dk IV (maks 7 mg/kg). G6PD’de ağır hemoliz (✕!) · SSRI/SNRI/Linezolid’de MAO-A Serotonin Sendromu (FDA uyarısı)!',
      tone: 'indigo',
    },
    {
      label: 'Kurtarma & Konjenital Tipler',
      value: 'IV Vit-C · Eksçeynj · HbM',
      detail: 'G6PD/SSRI’da IV Askorbik Asit; ağır/refrakterde Eksçeynj! HbM (ORPHA:330041) Metilen Mavisine yanıtsızdır!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Çift Hipoksi Mekanizması (Fonksiyonel Anemi + Sola Kayma): Normalde kanda MetHb < %1–2’dir (NADH-sitokrom b5 redüktaz [CYB5R3] sürekli Fe³⁺’ü Fe²⁺’ye indirger). Hem grubundaki demir ferrik (Fe³⁺) forma oksitlendiğinde yalnızca o alt birim O₂ bağlayamaz hale gelmez, aynı tetramerdeki diğer sağlam Fe²⁺ birimlerinin de O₂ afinitesi artar (oksihemoglobin eğrisi SOLA kayar!) → dokulara O₂ bırakılması dramatik azalır ve mevcut anemi/KAH/KOAH varlığında çok daha düşük MetHb yüzdelerinde bile laktik asidoz ve miyokard iskemisi gelişir!',
    'Pulse Oksimetre Fiziği & Saturation Gap: Geleneksel pulse oksimetreler yalnızca 660 nm (kırmızı) ve 940 nm (kızılötesi) ışık oranını (R oranı) okur. Methemoglobin her iki dalga boyunu eşit (1:1) soğurduğundan, MetHb > %30–35 olduğunda R oranı 1,0’a yaklaşır ve cihaz hastanın gerçek oksijenasyonundan bağımsız olarak SpO₂’yi ~%85 gösterir! Yüksek MetHb’de gerçek satürasyonu abartır (sahte güven!), düşük MetHb’de ise (%10–20) gerçek PaO₂ normalken alarm verdirir — doğru ölçüm için ko-oksimetri (veya çok dalga boylu Masimo SpMet) şarttır.',
    'Konjenital Formlar (CYB5R3 Tip I / Tip II vs HbM Hastalığı): (1) Otozomal resesif CYB5R3 eksikliği (ORPHA:621): Tip I yalnızca eritrositleri tutar (bazal MetHb %10–35, hafif yorgunluk/siyanoz, sekonder eritrositoz, normal yaşam; Metilen Mavisine hızlı yanıt!). Tip II tüm dokuları tutar (ağır ensefalopati, mikrosefali, distoni, nöbet, disfaji/aspirasyon!). (2) Otozomal dominant HbM hastalığı (ORPHA:330041): Globin aminoasit mutasyonu Fe³⁺’ü sabitleyip indirgenmesini engeller → iyi tolere edilen yaşam boyu siyanoz, Metilen Mavisi etkisizdir!',
    'Metilen Mavisi Farmakolojisi (NADPH Bağımlılığı & MAO-A İnhibisyonu): Metilen Mavisi, eritrosit içindeki NADPH-MetHb redüktaz ile lökomethylene blue’ya dönüşüp MetHb’yi 30–60 dk içinde hızla normale indirir (bu yüzden G6PD eksikliğinde NADPH yokluğu nedeniyle etkisizdir ve bizzat oksidan hemoliz yapar!). Aynı zamanda nanomolar düzeyde güçlü bir MAO-A inhibitörü olduğundan serotonerjik ilaç kullanan hastalarda fatal Serotonin Sendromuna yol açar.',
  ],
  severityClassification: {
    title: 'Methemoglobin Düzeyine (Ko-Oksimetri) Göre Klinik Şiddet ve Müdahale Matrisi',
    rows: [
      {
        stage: 'Evre 1 — Hafif / Subklinik (%3–15 MetHb veya Kompanse Konjenital CYB5R3 Tip I / HbM)',
        criteria:
          'Çoğunlukla asemptomatik; %10–15’te soluk gri-mavi santral siyanoz ve çikolata rengi kan başlar (Hb < 8 ise daha geç görülür!).',
        anestheticImplication:
          'Oksidan etkeni kes, %100 O₂ ver, seri ko-oksimetri izle; kompanse HbM veya asemptomatik hafif vakada Metilen Mavisi gerekmez!',
      },
      {
        stage: 'Evre 2 — Orta / Semptomatik (%20–30 MetHb — KAH / Anemi / KOAH’ta %10–20’de Semptomatik!)',
        criteria:
          'SpO₂ %85’e doğru düşer, baş ağrısı, dispne, taşikardi, halsizlik, anjina/ST depresyonu veya erken laktat yükselişi.',
        anestheticImplication:
          'SEMPTOMATİK > %20 (veya asemptomatik > %30!) → METİLEN MAVİSİ 1–2 mg/kg IV (G6PD & SSRI/SNRI dışla! Risk varsa IV Askorbik Asit!).',
      },
      {
        stage: 'Evre 3 — Ağır (%30–50 MetHb)',
        criteria:
          'SpO₂ ~%85’te kilitli, ağır metabolik/laktik asidoz, konfüzyon/deliryum, senkop, takipne ve aritmiler.',
        anestheticImplication:
          'ACİL METİLEN MAVİSİ (G6PD/SSRI ✕ → IV Askorbik Asit + erken Eksçeynj hazırlığı!), %100 O₂, invaziv AKG/ko-oksimetri, YBÜ!',
      },
      {
        stage: 'Evre 4 — Hayatı Tehdit Eden / Kritik (> %50–70 MetHb)',
        criteria:
          'Nöbet, koma, derin şok, bradikardi/VF, refrakter laktik asidoz (> %70 tedavi edilmezse genellikle fatal!).',
        anestheticImplication:
          'ACİL ENTÜBASYON + FiO₂ 1,0 + IV METİLEN MAVİSİ (kontrendike/yanıtsızsa ACİL EKSÇEYNJ TRANSFÜZYON!) + ACLS/YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'SpO₂ ≈ %85 + Normal PaO₂ + Çikolata Kan Gördüğünde Anında Ko-Oksimetri İste',
      content:
        'TEE, bronkoskopi, topikal sprey, EMLA, Dapson, nitrat veya iNO sonrası %100 O₂’ye rağmen SpO₂ %85 civarında takılı kalıyorsa (ventilasyon/tüp/akciğer normalken!) ilk akla gelecek tanı methemoglobinemidir! Standart AKG’deki hesaplanmış SaO₂’ye değil, çok dalga boylu ko-oksimetrideki doğrudan ölçülmüş MetHb % değerine bak.',
    },
    {
      number: 2,
      title: 'Bilinen Konjenital veya Geçmiş Methemoglobinemide Tüm Oksidan Ajanları Sıfırla',
      content:
        'Benzokain spreyi, Prilokain (EMLA dahil!), yüksek doz Lidokain/Artikain, Dapson, Sulfonamidler, Nitratlar/Nitroprussid, iNO, Metoklopramid ve Rasburikaz kesinlikle yasaktır. Konjenital CYB5R3 Tip I’de preoperatif oral/IV Askorbik Asit veya gerekirse Metilen Mavisi ile bazal MetHb düşürülebilir; Tip II’de nörolojik/aspirasyon riski yönetilir; HbM’de ise bazal düşük SpO₂ “normal” kabul edilip gereksiz Metilen Mavisinden kaçınılır!',
    },
    {
      number: 3,
      title: 'Metilen Mavisi Vermeden Önce Daima 2 Soruyu Sor: G6PD Eksikliği Var mı? SSRI / SNRI / Linezolid Alıyor mu?',
      content:
        'Metilen Mavisi (1–2 mg/kg IV, 5 dk, maks 7 mg/kg) edinsel ve CYB5R3 kaynaklı MetHb’de mucizevi hızda (30–60 dk) etki eder — ANCAK G6PD eksikliğinde etkisiz olup ağır hemoliz tetikler ve SSRI/SNRI/TCA/Linezolid/Tramadol/Meperidin kullananlarda MAO-A blokajıyla ölümcül Serotonin Sendromu yapar! Bu iki grupta yüksek doz IV Askorbik Asit ve ağır vakada eksçeynj transfüzyon seç!',
    },
    {
      number: 4,
      title: 'İlaç Yarı Ömrüne Göre Rebound MetHb (Özellikle Dapson & Benzokain!) ve Eşlik Eden Anemiyi İzle',
      content:
        'Metilen Mavisinin yarı ömrü (~5 sa) Dapson (20–30+ sa) veya uzun etkili oksidanlardan çok daha kısadır — ilk düzelmeden 6–24 saat sonra (Dapson’da 72 saate dek!) şiddetli rebound MetHb gelişebilir! Mutlaka 24 saat seri ko-oksimetri izle; eşlik eden anemi fonksiyonel Hb’yi daha da düşürdüğünden anemik hastada kan/O₂ desteğini erken sağla.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Fonksiyonel Oksijenasyon & MetHb % (Ko-Oksimetri!)',
      direction: 'stable',
      target: 'FiO₂ 1,0 (Akut Krizde!) · Hedef MetHb < %10 (HbM’de Bazal Düzey!) · Laktat < 2,0',
      rationale:
        'Akut krizde FiO₂ 1,0 çözünmüş plazma O₂’sini (0,003 × PaO₂) maksimize ederek kritik doku hipoksisine karşı köprü kurar.',
    },
    {
      parameter: 'Kardiyak Debi & O₂ Tüketimi (DO₂ / VO₂ Dengesi)',
      direction: 'stable',
      target: 'OAB ≥ 65–75 mmHg · Normovolemi · Normotermi (≥ 36,5 °C — Titreme ✕!) · Hb Optimizasyonu',
      rationale:
        'Fonksiyonel Hb düştüğü için taşikardi, titreme, ateş ve hipotansiyon doku hipoksisini ve miyokard iskemisini hızla derinleştirir.',
    },
    {
      parameter: 'İlaç Güvenliği & Nöromonitörizasyon',
      direction: 'stable',
      target: 'SpMet / Seri Ko-Oksimetri · G6PD & Serotonin Sendromu Taraması · NIRS (Serebral Oksimetri Dikkat!)',
      rationale:
        'Serebral NIRS ve standart SpO₂ MetHb ve Metilen Mavisi boyasından etkilenebilir — klinik karar daima ko-oksimetri + laktata dayanır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Topikal Benzokain Spreyi, Prilokain (EMLA Dahil!), Dapson, Sulfonamidler, Nitratlar / Nitroprussid, iNO, Metoklopramid & Rasburikaz',
        detail:
          'Doğrudan veya metabolitleri (ör. Prilokain → o-toluidin!) aracılığıyla hem demirini hızla Fe³⁺’e okside ederek akut hayatı tehdit eden MetHb oluşturur.',
        alternative: 'Topikal/rejyonalde düşük-standart doz Lidokain veya Bupivakain/Ropivakain; antiemetikte Ondansetron/Deksametazon; vazodilatasyonda Nikardipin/Klevidipin.',
      },
      {
        agent: 'G6PD Eksikliğinde & HbM Hastalığında Metilen Mavisi; Ayrıca > 7 mg/kg Kümülatif Metilen Mavisi',
        detail:
          'G6PD’de NADPH yokluğuyla etkisiz kalıp ağır hemoliz yapar; HbM’de yapısal olarak etkisizdir; > 7 mg/kg yüksek doz ise paradoksal olarak MetHb’yi kendisi yükseltir!',
        alternative: 'G6PD’de yüksek doz IV Askorbik Asit veya acil Eksçeynj Transfüzyon; HbM’de destekleyici izlem ve tetikleyici kaçınımı.',
      },
      {
        agent: 'SSRI / SNRI / TCA / Linezolid / Tramadol / Meperidin Alan Hastada Rutin IV Metilen Mavisi (MAO-A Serotonin Sendromu!)',
        detail:
          'Metilen Mavisi güçlü MAO-A inhibisyonuyla hipertermi, rijidite, klonus, ajitasyon ve kardiyovasküler kollapsla seyreden fatal Serotonin Sendromu tetikler.',
        alternative: 'Hafif–orta MetHb’de yüksek doz IV Askorbik Asit; hayatı tehdit eden vakada eksçeynj transfüzyon veya YBÜ’de çok yakın izlemle zorunlu karar.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz Lidokain / Artikain & Metilen Mavisi İnfüzyonu Sırasındaki Geçici SpO₂ Düşüşü',
        detail:
          'Lidokain nadiren çok yüksek dozlarda MetHb bildirilmiştir; IV Metilen Mavisi 660 nm ışığı soğurduğu için enjeksiyondan hemen sonra 1–2 dk boyunca SpO₂’yi yapay olarak %65–80 gösterir!',
        alternative: 'Lokal anestezik doz limitlerine uy (Bupivakain/Ropivakain tercih et!); Metilen Mavisi sonrası SpO₂ düşüşünü artefakt bilip ko-oksimetri ile takip et.',
      },
      {
        agent: 'Böbrek Yetmezliği / Böbrek Taşı Öyküsünde Yüksek Doz IV Askorbik Asit & Gebelikte Metilen Mavisi',
        detail:
          'Çok yüksek doz Askorbik Asit hiperoksalüri/oksalat nefropatisi yapabilir; Metilen Mavisi gebelikte (özellikle 1. trimester/amniyosentez) teratojenik/jejunal atrezi riski taşır (ancak hayatı tehdit eden maternal hipokside hayat kurtarıcıdır!).',
        alternative: 'Askorbik asitte böbrek fonksiyonu ve hidrasyonu izle; gebelikte hafif vakada O₂/Askorbik Asit, ağır maternal hipokside risk-yarar ile tedavi.',
      },
    ],
    preferred: [
      {
        agent: 'Oksidan Olmayan Genel Anestezi (Propofol · Sevofluran · Desfluran · Midazolam · Fentanil · Remifentanil · Roküronyum · Sugammadeks)',
        detail:
          'Hem demirini okside etmezler; kararlı kardiyak debi ve normotermiyle doku O₂ sunumunu korurlar.',
      },
      {
        agent: 'Rejyonal Anestezide Bupivakain / Ropivakain (Prilokain/Benzokain ✕!) & Antiemetikte Deksametazon / Ondansetron (Metoklopramid ✕!)',
        detail:
          'Lokal anestezik ve antiemetik kaynaklı iyatrojenik methemoglobinemi riskini pratik olarak sıfırlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Konjenital CYB5R3 Tip I Tedavisi (Oral Askorbik Asit · Riboflavin · Oral Metilen Mavisi)',
        action: 'continue',
        actionLabel: 'Perioperatif Dönemde Kesintisiz Devam Et (Bazal MetHb’yi Düşük Tut!)',
        timing: 'Sabah dozları alınır; majör cerrahi öncesi bazal ko-oksimetri MetHb % düzeyi belgelenir',
        rationale:
          'Bazal MetHb’yi %5–10 altında tutmak cerrahi stres ve kanama sırasında O₂ rezervini korur.',
      },
      {
        drugClass: 'Dapson (Dermatitis Herpetiformis / PCP Profilaksisi) & Kronik Nitratlar',
        action: 'individualize',
        actionLabel: 'Bilinen MetHb Öyküsü veya Yüksek Bazal MetHb’de Hematolojiyle Alternatife Geçişi Değerlendir',
        timing: 'Aktif Dapson alanlarda pre-op ko-oksimetri bak; kronik anjina nitratlarını aniden kesmeden alternatif anti-iskemik planla',
        rationale:
          'Dapson edinsel methemoglobineminin en inatçı ve uzun rebound yapan nedenidir.',
      },
      {
        drugClass: 'SSRI / SNRI / MAOI / Linezolid / Tramadol (Serotonerjik İlaçlar)',
        action: 'continue',
        actionLabel: 'Aniden Kesme — Ancak Metilen Mavisi Kontrendikasyonunu Anestezi Formuna Kırmızı İşaretle!',
        timing: 'MetHb gelişirse ilk seçenek olarak IV Askorbik Asit / Eksçeynj protokolünü hazır bulundur',
        rationale:
          'Serotonerjik ilaç + IV Metilen Mavisi kombinasyonu önlenebilir fatal Serotonin Sendromu nedenidir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Semptomatik Edinsel Methemoglobinemi (MetHb > %15–20, Laktik Asidoz, İskemi) veya Kontrolsüz Yüksek Bazal MetHb (> %20–30, HbM Dışı CYB5R3)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Etkeni Kes, Ko-Oksimetriyle MetHb < %10’a İndir & Rebound’u Dışla',
      detail:
        'Anestezi indüksiyonu ve cerrahi kanama zaten sola kaymış oksihemoglobin eğrisinde hızla doku hipoksisi ve arrest yaratır.',
    },
    {
      condition: 'Kompanse Konjenital CYB5R3 Tip I (Bazal MetHb Düşük/Optimize) veya HbM Hastalığı (Stabil Bazal MetHb, Aktif İskemi/Asidoz Yok, Oksidan Yasağı & Ko-Oksimetri Hazır)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Oksidan İlaç ✕ · Ko-Oksimetri / SpMet · Yüksek DO₂ Koruması)',
      detail:
        'HbM hastalarında bazal siyanoz ve düşük SpO₂ fizyolojik durumlarıdır; gereksiz erteleme veya Metilen Mavisi verilmez.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Konjenital tip (CYB5R3 Tip I vs ağır nörolojik Tip II vs HbM hastalığı!) veya geçmiş ilaç kaynaklı MetHb atakları, G6PD eksikliği durumu, aktif serotonerjik ilaçlar (SSRI, SNRI, TCA, Linezolid, Tramadol!), Dapson/nitrat/topikal krem (EMLA) kullanımı, anemi/KAH/KOAH varlığı ve Tip II’de epilepsi/disfaji/aspirasyon öyküsü sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Bazal arteriyel/venöz KO-OKSİMETRİ (doğrudan MetHb %, O₂Hb %, COHb, laktat!), tam kan (Hb — anemi MetHb toksisitesini ağırlaştırır ve sekonder eritrositoz konjenital vakalarda sıktır!), mümkünse G6PD taraması (şüphede!), böbrek/karaciğer fonksiyonları ve KVS riskinde 12-derivasyon EKG.',
      ],
      optimizationAndConsults: [
        'Ameliyathane, endoskopi/TEE ve hemşire ekibine “Benzokain / Prilokain / EMLA / Nitrat / Metoklopramid YASAK!” uyarısı yapılır. Konjenital CYB5R3 Tip I’de bazal MetHb > %20 ise hematolojiyle pre-op Askorbik Asit veya Metilen Mavisi optimizasyonu değerlendirilir; ameliyathanede IV Metilen Mavisi (%1) ve IV Askorbik Asit hazır bulundurulur.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Oksidan İçermeyen Genel veya Güvenli Rejyonal Anestezi: Propofol/Sevofluran/opioid genel anestezisi veya Bupivakain/Ropivakain ile rejyonal blok güvenlidir (Prilokain, Benzokain ve yüksek doz Lidokain ✕!).',
      ],
      monitoringAndAccess: [
        'Çok Dalga Boylu Pulse Ko-Oksimetre (SpMet — Varsa!), İnvaziv Arteriyel Hat (Majör Cerrahi / Yüksek Bazal MetHb’de seri ko-oksimetri MetHb % ve laktat izlemi!), 5-Derivasyon EKG (ST iskemisi!) ve Çekirdek Isı Probu (normotermi!). Standart SpO₂’nin tek başına yanıltıcı olacağını ekibe hatırlat.',
      ],
      airwayManagement: [
        'Benzokain Spreyi KESİN ✕! Uyanık entübasyon, bronkoskopi veya TEE sırasında boğaz topikal anestezisinde asla Benzokain spreyi kullanılmaz (sınırlı doz topikal Lidokain veya sinir bloğu seçilir!). CYB5R3 Tip II’de ağır nörolojik disfaji/aspirasyon varsa RSI ve nazik pozisyonlama uygulanır.',
      ],
      inductionAndMaintenance: [
        'Yüksek O₂ Rezervi + Hemodinamik Kararlılık: Konjenital veya riskli vakada yüksek FiO₂ (≥ 0,5–1,0 gerektiğinde!), normovolemi ve yeterli Hb ile DO₂ maksimize edilir. Kanama/anemi fonksiyonel Hb’yi katlayarak düşürdüğünden erken kanama kontrolü ve düşük transfüzyon eşiği gözetilir.',
      ],
      ventilationFluidPosition: [
        'Normokapni / Normotermi / Asidozdan Kaçınma: Respiratuvar veya metabolik asidoz ve hipotermi doku oksijenasyonunu daha da bozar; aktif ısıtma ile titreme (VO₂ artışı!) önlenir.',
      ],
      emergenceAndExtubation: [
        'Tam Uyanık, Titremesiz, Oksijen Destekli Ekstübasyon: PACU ekibine konjenital MetHb/HbM hastasının bazal düşük SpO₂ değeri ve oksidan ilaç (özellikle Metoklopramid!) yasağı yazılı olarak devredilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        '24–72 Saat Rebound İzlemi (Edinsel / Tedavi Edilmiş Vakada!): Metilen Mavisi sonrası başlangıçta düzelen MetHb (özellikle Dapson, yüksek doz Benzokain veya yağda çözünen oksidanlarda!) 6–24+ saat sonra yeniden fırlayabilir — 2–4 saatte bir seri ko-oksimetri ile en az 24 saat (Dapson’da 48–72 sa!) izle!',
      ],
      analgesiaStrategy: [
        'Oksidan ve Serotonerjik Etkileşimden Uzak Analjezi: Parasetamol, NSAİİ (uygunsa), Fentanil/Morfin/Hidromorfon ve Bupivakain/Ropivakain blokları kullanılır; Metilen Mavisi verildiyse Tramadol, Meperidin ve diğer serotonerjiklerden kesinlikle kaçınılır (Serotonin Sendromu!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Metilen Mavisi Sonrası Hemoliz & Mavi-Yeşil İdrar Bilgilendirmesi: Metilen Mavisi idrar ve sekresyonları 24–48 saat zararsız biçimde mavi-yeşil boyar; ancak 24–72 saat içinde gelişen koyu/kırmızı idrar, sarılık veya Hb düşüşünde (tanısız G6PD’de!) gecikmiş hemolitik anemi taranır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'methemoglobinemia-anesthesia-pearls',
      title: 'Methemoglobinemi Anestezisinde 4 Kritik Ameliyathane İncisi',
      badge: 'Ko-Oksimetri · Metilen Mavisi · FDA Uyarısı',
      tone: 'indigo',
      items: [
        '1. “TEE / Bronkoskopi Öncesi İki Fıs Benzokain Sıktık, SpO₂ %85’e Çakıldı”: Benzokain spreyi nozül basılı tutulduğunda saniyede 200+ mg püskürtür — birkaç saniyede toksik doza ulaşır ve 15–30 dk içinde %100 O₂’ye yanıtsız SpO₂ %85 + çikolata rengi kan tablosu yaratır! EMLA (Prilokain) da bebeklerde geniş alana sürüldüğünde aynı tabloyu yapar.',
        '2. Metilen Mavisi Enjekte Edilince SpO₂’nin %65’e Düşmesi = Kötüleşme Değil, Boya Artefaktı!: IV Metilen Mavisi dolaşımdan geçerken 660 nm kırmızı ışığı yoğun soğurduğundan 1–3 dakika boyunca pulse oksimetreyi dramatik aşağı çeker; ardından gerçek klinik düzelmeyle SpO₂ yükselir — bu geçici düşüşte panikleyip ikinci doz yükleme!',
        '3. Metilen Mavisi + SSRI / Linezolid = Gizli Ölümcül Serotonin Sendromu: Yoğun bakımda vazopleji veya MetHb için verilen Metilen Mavisi, depresyon için SSRI/SNRI ya da enfeksiyon için Linezolid alan hastada güçlü MAO-A inhibisyonuyla saatler içinde > 40 °C hipertermi, klonus ve ölüme yol açabilir — ilaç listesini (son 2–5 hafta Fluoksetin dahil!) mutlaka kontrol et!',
        '4. “Hasta Mor, SpO₂ %84 Ama Rahatça Sohbet Ediyor” = Hemoglobin M (HbM) Düşün!: Yaşam boyu asemptomatik çikolata-gri siyanozu, normal PaO₂’si ve aile öyküsü olan hastada HbM (ORPHA:330041) akla gelmelidir — gereksiz entübasyon veya tekrarlayan yüksek doz Metilen Mavisi (> 7 mg/kg) sağlıklı hastayı iyatrojenik toksisiteye sokar!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut İntraoperatif / Periprosedürel Methemoglobinemi Krizi (SpO₂ ≈ %85 · Çikolata Kan · Laktik Asidoz)',
    subtitle: 'Oksidanı Kes + FiO₂ 1,0 + Ko-Oksimetri · Metilen Mavisi 1–2 mg/kg IV (G6PD / SSRI Dışla!) · Kontrendike/Yanıtsızsa IV Askorbik Asit & Acil Eksçeynj!',
    triggers: [
      'TEE/bronkoskopi Benzokain spreyi, Prilokain/EMLA, Dapson, nitrat/SNP, iNO, Rasburikaz veya Metoklopramid sonrası ani O₂’ye yanıtsız SpO₂ ≈ %85 düşüşü',
      'Konjenital CYB5R3 hastasında cerrahi/enfeksiyon/ilaç stresiyle hızla yükselen MetHb (> %20–30), ST depresyonu, laktik asidoz veya şok',
    ],
    recognition: [
      'KLİNİK & MONİTÖR: Tüp yeri/ventilasyon/dinleme normalken %100 O₂ ile düzelmeyen SpO₂ ≈ %85, gri-mavi santral siyanoz ve arteriyel kan alımında havayla kızarmayan ÇİKOLATA KAHVERENGİSİ kan!',
      'KESİN TANI: AKG’de normal/yüksek PaO₂ (> 200–400 mmHg) + KO-OKSİMETRİDE yüksek MetHb (> %20 semptomatik / > %30 ağır!) + yükselen laktat.',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİYİ ANINDA KES + FiO₂ 1,0 + KO-OKSİMETRİ: Oksidan ilacı/infüzyonu (iNO, SNP, lokal anestezik, Rasburikaz) derhal durdur (ciltte EMLA varsa sil/yıka!), %100 O₂ (FiO₂ 1,0 — çözünmüş O₂ köprüsü!) aç ve acil arteriyel KO-OKSİMETRİ + laktat + Hb gönder.',
      '2. 2 SANİYELİK GÜVENLİK KONTROLÜ → METİLEN MAVİSİ (1–2 mg/kg IV): G6PD eksikliği, HbM ve aktif serotonerjik ilaç (SSRI/SNRI/Linezolid/MAOI) YOKSA, semptomatik MetHb > %20 (veya > %30) için 1–2 mg/kg IV (%1 solüsyon, 5 dk yavaş infüzyon!) uygula; 30–60 dk sonra MetHb > %20 sürerse 1 mg/kg tekrarla (TOPLAM ASLA > 7 mg/kg!).',
      '3. G6PD EKSİKLİĞİ VEYA SEROTONERJİK İLAÇ VARSA (METİLEN MAVİSİ ✕!): Derhal yüksek doz IV ASKORBİK ASİT (1,5–2 g [veya 30–50 mg/kg] IV, 6 sa arayla) başlat; ağır/kritik tabloda (> %40–50, iskemi, şok, laktik asidoz, koma) veya Metilen Mavisine yanıtsızlıkta vakit kaybetmeden ACİL EKSÇEYNJ TRANSFÜZYON (eritroferez) + eritrosit desteği + YBÜ (mümkünse Hiperbarik O₂) aktive et!',
      '4. SERİ İZLEM & REBOUND KORUMASI: İlk 1–2 saatte 30–60 dk’da bir, ardından en az 24 saat (Dapson’da 48–72 sa + oral aktif kömür!) ko-oksimetri, Hb/hemoliz (LDH, idrar rengi) ve Serotonin Sendromu (ateş, klonus) açısından YBÜ’de izle.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=acls',
    portalEmergencyLabel: 'ACLS & İleri Kardiyak Yaşam Desteği Protokolünü Aç',
  },
  quickChecklist: [
    'Konjenital MetHb tipi (CYB5R3 Tip I/II vs HbM), G6PD durumu ve serotonerjik ilaçlar (SSRI/SNRI/TCA/Linezolid/Tramadol) pre-op sorgulandı',
    'Tüm oksidan tetikleyiciler (Benzokain sprey, Prilokain/EMLA, Dapson, nitrat/SNP, iNO, Metoklopramid, Rasburikaz) kesin olarak dışlandı',
    'Bazal ko-oksimetri (doğrudan MetHb %) ve Hb belgelendi; standart 2-dalga boylu SpO₂ yanılgısı ekiple paylaşıldı',
    'Ameliyathanede IV Metilen Mavisi (%1, 1–2 mg/kg, maks 7 mg/kg) ve G6PD/SSRI alternatifi yüksek doz IV Askorbik Asit hazır bulunduruldu',
    'Edinsel/tedavi edilmiş vakada 24–72 saat rebound MetHb (özellikle Dapson!) ve Metilen Mavisi sonrası hemoliz izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Yatak Başı AKG & Ko-Oksimetri Analizi (Saturation Gap · PaO₂ vs SpO₂ %85 & Laktat)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'ACLS Acil Protokolü (Kritik > %50–70 MetHb Hipoksik Arrest & Resüsitasyon)',
      href: '#arac=emergencies&sub=acls',
      badge: 'Acil',
    },
    {
      label: 'Hemolitik Anemiler — G6PD Eksikliği (Metilen Mavisi KESİN ✕ · IV Askorbik Asit & Hemoliz)',
      href: '#arac=comorbidities&sub=hemolytic-anemias',
      badge: 'Hematoloji',
    },
    {
      label: 'Perioperatif Anemi & Hasta Kan Yönetimi — PBM (Anemi + MetHb Çift DO₂ Darbesi & FiO₂ 1,0)',
      href: '#arac=comorbidities&sub=perioperative-anemia-and-pbm',
      badge: 'Hematoloji',
    },
    {
      label: 'Tümör Lizis Sendromu — TLS (Rasburikaz + G6PD İlişkili Akut Methemoglobinemi)',
      href: '#arac=comorbidities&sub=tumor-lysis-and-uric-acid-nephropathy',
      badge: 'Onkoloji',
    },
    {
      label: 'Koroner Arter Hastalığı — KAH (Düşük MetHb Düzeyinde Erken Miyokard İskemisi)',
      href: '#arac=comorbidities&sub=coronary-artery-disease',
      badge: 'KVS',
    },
    {
      label: 'Metabolik Asidoz (MetHb Doku Hipoksisi & Sola Kayma Kaynaklı Laktik Asidoz)',
      href: '#arac=comorbidities&sub=metabolic-acidosis',
      badge: 'Asit-Baz',
    },
    {
      label: 'Linezolid Protokolü (MAO-A İnhibisyonu — IV Metilen Mavisi ile Serotonin Sendromu Riski!)',
      href: '#tedavi=linezolid',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (Oksidan Olmayan Güvenli Anestezi İndüksiyonu ve İdamesi)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Kritik MetHb Şokunda Koroner & Serebral Perfüzyon Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Iolascon A, Bianchi P, Andolfo I, et al; SWG of Red Cell and Iron of EHA & EuroBloodNet. Recommendations for diagnosis and treatment of methemoglobinemia. Am J Hematol. 2021;96(12):1666–1678.',
      type: 'guideline',
      note: 'Konjenital (CYB5R3 Tip I/II, HbM) ve edinsel methemoglobinemide ko-oksimetri tanısı, Metilen Mavisi (1–2 mg/kg, maks 7 mg/kg), G6PD kontrendikasyonu, IV Askorbik Asit ve eksçeynj transfüzyon algoritması.',
    },
    {
      citation:
        'U.S. FDA Drug Safety Communication: Serious CNS reactions possible when methylene blue is given to patients taking certain psychiatric medications (MAO-A Serotonin Syndrome) & Orphanet (ORPHA:621 Autosomal recessive methemoglobinemia; ORPHA:330041 Hemoglobin M disease; ORPHA:464453 Acquired methemoglobinemia).',
      type: 'orphan',
      note: 'Metilen Mavisinin SSRI/SNRI/Linezolid ile Serotonin Sendromu kara kutu uyarısı ve HbM hastalığının Metilen Mavisine yanıtsızlığı.',
    },
    {
      citation:
        'Cefalu JN, Joshi TV, Spalitta MJ, et al. Methemoglobinemia in the Operating Room and Intensive Care Unit: Early Recognition, Pathophysiology, and Management. Adv Ther. 2020;37(5):1714–1723 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'Ameliyathanede Benzokain/Prilokain/EMLA/Dapson/iNO tetiklemesi, SpO₂ %85 saturation gap fiziği, Metilen Mavisi pulse oksimetre artefaktı ve 24–72 saat rebound izlemi.',
    },
  ],
};
