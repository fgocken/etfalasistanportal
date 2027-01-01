import { ComorbidityDefinition } from '../../types/comorbidities';

export const tumorLysisAndUricAcidNephropathy: ComorbidityDefinition = {
  id: 'tumor-lysis-and-uric-acid-nephropathy',
  name: 'Akut Ürik Asit Nefropatisi & Tümör Lizis Sendromu — TLS (Steroid/PONV Deksametazon Tuzağı, Rasburikaz-G6PD & ↑K⁺ / ↑PO₄³⁻ / ↓Ca²⁺)',
  englishName: 'Acute Uric Acid Nephropathy & Tumor Lysis Syndrome (TLS)',
  shortCode: 'Ürik Asit Nefropatisi & TLS',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['hematolojik_onkolojik', 'endokrin_metabolik'],
  aliases: [
    'Uric Acid Nephropathy',
    'Acute Uric Acid Nephropathy',
    'Ürik Asit Nefropatisi',
    'Akut Ürik Asit Nefropatisi',
    'Ürat Nefropatisi',
    'Tumor Lysis Syndrome',
    'Tümör Lizis Sendromu',
    'TLS',
    'Cairo-Bishop',
    'Rasburikaz',
    'Rasburicase',
    'Allopurinol',
    'Hiperürisemi',
    'Hiperfosfatemi',
    'Burkitt Lenfoma',
    'ALL',
  ],
  tags: [
    {
      label: 'PONV Deksametazon Tuzağı! Yüksek Dereceli Lenfoma / ALL / Mediastinal Kitlede Tek Doz Steroid Fulminan TLS Tetikler!',
      tone: 'rose',
    },
    {
      label: 'Cairo-Bishop Ölümcül Dörtlüsü: ↑Ürik Asit + ↑K⁺ (Arrest!) + ↑PO₄³⁻ + ↓Ca²⁺ (Tetani/QTc) + Akut Oligürik ABH!',
      tone: 'amber',
    },
    {
      label: 'Rasburikaz (G6PD Eksikliğinde Hemoliz & MetHb KESİN YASAK! · Ürik Asit Tüpünü Buzda Gönder!) · Süksinilkolin ✕',
      tone: 'indigo',
    },
    {
      label: 'Asemptomatik ↓Ca²⁺’ye Kör IV Kalsiyum VERME (Ca-PO₄ Çökmesi!) · Rutin İdrar Alkalinizasyonu Artık ÖNERİLMEZ!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'BSH / ASCO TLS Guidelines · Cairo-Bishop Criteria · KDIGO AKI · Stoelting’s 8e',
  summary:
    'Hızla çoğalan hematolojik malignitelerin (Burkitt lenfoma, ALL, AML, yüksek tümör yüklü lenfomalar) spontan veya kemoterapi/kortikosteroid sonrası masif hücre yıkımıyla gelişen Tümör Lizis Sendromu (TLS) ve buna bağlı Akut Ürik Asit Nefropatisi; hiperürisemi, hiperkalemi, hiperfosfatemi, sekonder hipokalsemi ve intratübüler kristal tıkanıklığıyla akut oligürik böbrek hasarına yol açan yaşamı tehdit eden bir onkolojik acildir. Anestezi güvenliği; biyopsi/santral kateter vakalarında PONV amaçlı tek doz Deksametazon’u kesinlikle yasaklamaya, agresif potasyumsuz/fosfatsız hidrasyona, Süksinilkolin/NSAİİ/kör IV kalsiyum/rutin alkalinizasyondan kaçınmaya ve Rasburikaz öncesi G6PD eksikliği (hemoliz/methemoglobinemi!) taramasına dayanır.',
  redFlagBanner: {
    title: 'Akut Ürik Asit Nefropatisi ve Tümör Lizis Sendromunda (TLS) 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Anestezistin en büyük tuzağı — PONV için tek doz Deksametazon YASAĞI!: Tanı konmamış veya yeni tanı yüksek dereceli lenfoma, ALL veya anterior mediastinal kitle (biyopsi/port/kemik iliği vakası!) hastasına rutin bulantı profilaksisi için verilen TEK BİR 4–8 mg IV Deksametazon dozu bile 6–24 saat içinde fulminan Tümör Lizis Sendromu ve ani hiperkalemik arrest tetikleyebilir — onkoloji onayı olmadan kesinlikle kortikosteroid verme! 2) Ölümcül metabolik dörtlü (↑K⁺ · ↑PO₄³⁻ · ↓Ca²⁺ · ↑Ürik asit) ve Süksinilkolin yasağı: Hızlı hücre lizisi saatler içinde serum K⁺’unu > 6,5 mEq/L’ye fırlatabilir; bu nedenle TLS riskli veya aktif TLS hastasında Süksinilkolin, potasyumlu/fosfatlı sıvılar (Laktatlı Ringer / Plasmalyte dahil!) ve NSAİİ’ler KESİNLİKLE yasaktır! 3) İki klasik yanlışın düzeltilmesi — Kör IV Kalsiyum ve Rutin İdrar Alkalinizasyonu ✕!: Hiperfosfatemi varken asemptomatik hipokalsemiye IV kalsiyum vermek böbrek tübüllerinde ve miyokardda geri dönüşsüz kalsiyum-fosfat (Ca×PO₄ > 55–60!) çökelmesine yol açar — kalsiyum YALNIZCA tetani, nöbet, QTc uzaması/aritmi veya hiperkalemi kardiyoproteksiyonunda verilir! Ayrıca güncel kılavuzlarda rutin idrar alkalinizasyonu (NaHCO₃/Asetazolamid) artık önerilmez (alkali idrar ksantin ve kalsiyum fosfat çökelmesini artırıp hipokalsemiyi derinleştirir!). 4) Rasburikaz & G6PD eksikliği (hemoliz / methemoglobinemi) uyarısı: Rasburikaz (rekombinant ürat oksidaz) ürik asidi hızla çözünür allantoine çevirir ancak yan ürün olarak H₂O₂ oluşturur — G6PD eksikliğinde ölümcül akut hemoliz ve methemoglobinemi (SpO₂ %85’te sabit, Metilen Mavisi etkisiz/zararlı!) yapar; Rasburikaz öncesi G6PD mutlaka sorgulanmalıdır! 5) Anterior mediastinal kitle eşlikçiliği ve agresif hidrasyon: TLS riskli lenfoma/ALL hastalarının önemli bir kısmında anterior mediastinal kitle (hava yolu/SVC basısı!) birlikte bulunur — genel anestezi öncesi mutlaka toraks BT ve ortopne sorgulanmalı; böbrek koruması için potasyumsuz/fosfatsız izotonik sıvıyla ≥ 2 mL/kg/saat (100 mL/m²/saat) idrar çıkışı hedeflenmelidir.',
  },
  cockpitHighlights: [
    {
      label: 'PONV Steroid Yasağı!',
      value: 'Deksametazon KESİN ✕!',
      detail: 'Lenfoma / ALL / biyopsi vakasında tek doz 4–8 mg IV Deksametazon fulminan TLS & arrest tetikler!',
      tone: 'rose',
    },
    {
      label: 'Cairo-Bishop Dörtlüsü',
      value: '↑Ürat · ↑K⁺ · ↑PO₄³⁻ · ↓Ca²⁺',
      detail: 'Süksinilkolin ✕ · K⁺/PO₄³⁻’lü sıvı ✕ · Asemptomatik ↓Ca²⁺’ye kör IV Kalsiyum VERME (Ca-PO₄ çökmesi)!',
      tone: 'amber',
    },
    {
      label: 'Rasburikaz & G6PD',
      value: 'G6PD’de Hemoliz / MetHb!',
      detail: 'G6PD eksikliğinde Rasburikaz yasak (SpO₂ %85 MetHb!) · Ürik asit kan tüpünü BUZDA gönder!',
      tone: 'indigo',
    },
    {
      label: 'Renal Koruma & Kitle',
      value: '≥ 2 mL/kg/sa · Alkalinizasyon ✕',
      detail: 'K⁺/PO₄³⁻’süz izotonik hidrasyon! Rutin NaHCO₃ ✕ · Biyopsi öncesi mediastinal kitle (hava yolu!) tara!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Akut Ürik Asit Nefropatisi & Kalsiyum-Fosfat Kristal Tıkanıklığı: Tümör hücrelerinin masif yıkımı nükleik asitleri (pürin → ksantin → ürik asit), hücre içi potasyumu (K⁺) ve normal hücrelerin 4 katı kadar hücre içi fosfatı (PO₄³⁻) kana boşaltır. Asidik distal tübüllerde aşırı yoğunlaşan ürik asit kristalleri ile yüksek fosfatın kalsiyumla birleşip oluşturduğu kalsiyum-fosfat kristalleri tübülleri mekanik olarak tıkayarak, aynı zamanda mikrovasküler inflamasyon ve vazokonstriksiyonla akut oligürik ABH geliştirir.',
    'Cairo-Bishop Laboratuvar ve Klinik TLS Tanımı: Laboratuvar TLS, kemoterapiden 3 gün önce ile 7 gün sonra arasında şu 4 değerden ≥ 2’sinin eşik üstünde (veya bazalden %25 değişimde) olmasıdır: Ürik asit ≥ 8 mg/dL, K⁺ ≥ 6,0 mEq/L, Fosfat ≥ 4,5 mg/dL (çocuk ≥ 6,5), Kalsiyum ≤ 7,0 mg/dL (veya iyonize Ca²⁺ ≤ 1,12 mmol/L). Buna kreatinin artışı (ABH), kardiyak aritmi/ani ölüm veya nöbet eklendiğinde “Klinik TLS” tanısı konur ve mortalite hızla yükselir.',
    'Allopurinol vs Rasburikaz Farmakolojisi (ve Buz Tüpü Kuralı!): Allopurinol ksantin oksidazı inhibe ederek yeni ürik asit oluşumunu engeller ancak mevcut ürik asidi yok etmez (üstelik ksantin birikimi ksantin nefropatisi yapabilir!). Rasburikaz ise mevcut ürik asidi saatler içinde yüksek çözünürlüklü allantoine yıkar — ancak G6PD eksikliğinde oksidatif stresle ağır hemoliz/methemoglobinemi yapar ve kan alındıktan sonra tüp içinde de çalışmaya devam ettiği için ürik asit örneği mutlaka buzlu kapta (soğuk zincir) laboratuvara gönderilmelidir!',
    'Kronik Ürat Nefropatisi Ayrımı: Uzun süreli gut, kurşun nefropatisi veya Lesch-Nyhan sendromunda gelişen kronik ürat nefropatisi/ürik asit taşları yavaş seyirlidir (bkz. Gut & Lesch-Nyhan monografileri); buna karşın Akut Ürik Asit Nefropatisi/TLS saatler içinde oligüri, K⁺ > 6,5 ve kardiyak arrest geliştiren acil bir sendromdur.',
  ],
  severityClassification: {
    title: 'TLS & Akut Ürik Asit Nefropatisi Risk Sınıflaması ve Anestezi Yönetimi',
    rows: [
      {
        stage: 'Düşük-Orta TLS Riski (Tanı / Biyopsi / Port Vakası — KML, Solid Tümör, Düşük Lökositli Lösemi)',
        criteria:
          'Normal bazal elektrolitler ve böbrek fonksiyonu; ancak lenfoma/lösemi şüphesi veya yüksek LDH (> 2× üst sınır) mevcut.',
        anestheticImplication:
          'DEKSAMETAZON YASAK! K⁺/PO₄³⁻’süz hidrasyon başlat, pre-op elektrolit/ürat/LDH gör, Ondansetron ile PONV yönet, NSAİİ ✕.',
      },
      {
        stage: 'Yüksek TLS Riski / Laboratuvar TLS (Burkitt, ALL, WBC > 50–100 bin, Bulky Lenfoma)',
        criteria:
          '↑Ürik asit (≥ 8), ↑PO₄³⁻ (≥ 4,5), ↑K⁺ veya ↓Ca²⁺ başlangıcı; henüz aritmi/nöbet/ağır ABH yok; Allopurinol/Rasburikaz başlanmış.',
        anestheticImplication:
          'YÜKSEK RİSK — ACİL OLMAYAN CERRAHİYİ ERTELE! Zorunlu biyopsi/kateterde lokal/sedasyon tercih et; mediastinal kitle tara, Süksinilkolin & K⁺’lu sıvı ✕, seri K⁺/iCa²⁺/ABG!',
      },
      {
        stage: 'Klinik TLS & Akut Oligürik Ürik Asit Nefropatisi (ABH · Aritmi · Nöbet · K⁺ ≥ 6,0–6,5)',
        criteria:
          'Oligüri/anüri, hızla yükselen SCr, refrakter hiperkalemi, semptomatik hipokalsemi (tetani/QTc/nöbet) veya şiddetli hiperfosfatemi (> 6–8 mg/dL).',
        anestheticImplication:
          'YBÜ / ACİL CRRT KÖPRÜSÜ! Yalnızca hayat kurtarıcı acil girişim (ör. diyaliz kateteri!) — IV Kalsiyum (yalnızca semptomatik/↑K⁺ EKG!), Rasburikaz (G6PD normalse!), erken sürekli RRT (CRRT)!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Hematolojik Malignite / Lenfoma / Mediastinal Kitle Şüphesinde PONV Deksametazonunu Mutlaka Yasakla',
      content:
        'Ameliyathanede rutin olarak verilen tek bir 4–8 mg IV Deksametazon dozu, lenfoblastik hücrelerde (ALL, Burkitt, T-hücreli lenfoma) hızlı apoptoz başlatarak hem patolojik biyopsi tanısını bozar hem de saatler içinde ölümcül Tümör Lizis Sendromu ve hiperkalemik arrest tetikler! Hematoloji/onkoloji onayı olmadan kortikosteroid kesinlikle verilmez; PONV profilaksisinde (QTc normalse!) Ondansetron + Propofol TIVA seçilir.',
    },
    {
      number: 2,
      title: 'Agresif Potasyumsuz & Fosfatsız Hidrasyon Uygula; Rutin İdrar Alkalinizasyonundan Kaçın',
      content:
        'Akut ürik asit nefropatisini önlemenin ve tedavi etmenin temeli yüksek tübüler akıştır: potasyum ve fosfat içermeyen izotonik sıvılarla (ör. %0,9 SF veya %0,45 NaCl — dikkat: Laktatlı Ringer ve Plasmalyte potasyum içerdiği için aktif TLS/hiperkalemide KULLANILMAZ!) 2–3 L/m²/gün hidrasyon ve ≥ 2 mL/kg/saat (≥ 100 mL/m²/saat) idrar çıkışı hedeflenir. Eski kılavuzlardaki rutin NaHCO₃/Asetazolamid ile idrar alkalinizasyonu artık önerilmez; çünkü pH > 7,0 idrarda kalsiyum fosfat ve ksantin kristalleri daha kolay çöker ve alkalemi iyonize kalsiyumu daha da düşürür!',
    },
    {
      number: 3,
      title: 'Asemptomatik Hipokalsemiye Kör IV Kalsiyum Verme; Süksinilkolin ve NSAİİ’yi Yasakla',
      content:
        'TLS’deki hipokalsemi hiperfosfatemiye sekonderdir; kalsiyum-fosfat çarpımı yüksekken (Ca × PO₄ > 55–60) asemptomatik hastaya IV kalsiyum verilmesi böbrekte, kalpte ve damarlarda metastatik kalsifikasyon ve ABH kötüleşmesi yapar. IV Kalsiyum Glukonat YALNIZCA tetani, laringospazm, nöbet, uzamış QTc/aritmi veya hiperkalemi EKG değişikliğinde en düşük etkili dozda verilir. Hiperkalemi patlaması riskine karşı Süksinilkolin ve NSAİİ tüm TLS hastalarında kesinlikle yasaktır.',
    },
    {
      number: 4,
      title: 'Rasburikaz Öncesi G6PD Dışla; Biyopsi Vakalarında Mediastinal Kitle ve CRRT İhtiyacını Öngör',
      content:
        'Rasburikaz (0,15–0,2 mg/kg IV) ürik asidi 4 saat içinde normale indirir ancak G6PD eksikliğinde şiddetli hemoliz ve methemoglobinemi (ko-oksimetride yüksek MetHb, SpO₂ %85’te sabit; G6PD’de Metilen Mavisi KONTRENDİKE → askorbik asit/kan değişimi!) yapar; bu nedenle yüksek riskli etnik/aile öyküsünde ve mümkünse herkeste G6PD taranır. Lenfoma/ALL biyopsisine gelen çocuk/genç hastada genel anestezi öncesi anterior mediastinal kitle (hava yolu/SVC basısı!) mutlaka toraks BT ile dışlanır; medikal tedaviye dirençli ↑K⁺, ↑PO₄³⁻ (> 6–8) veya oligürik ABH’de sürekli RRT (CRRT — rebound fosfat/potasyum artışını önler!) başlatılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'İdrar Çıkışı & Hidrasyon (Tübüler Kristal Yıkaması)',
      direction: 'up',
      target: 'İdrar ≥ 2 mL/kg/saat (≥ 100 mL/m²/saat) · K⁺/PO₄³⁻ İçermeyen Sıvı',
      rationale:
        'Yüksek tübüler akış ürik asit ve kalsiyum-fosfat kristallerinin tübülleri tıkamasını önleyen ana koruyucudur.',
    },
    {
      parameter: 'Serum K⁺, PO₄³⁻, iCa²⁺ & Ürik Asit (Cairo-Bishop İzlemi)',
      direction: 'stable',
      target: 'K⁺ < 5,0 · Ürik Asit < 7–8 · PO₄³⁻ < 4,5 · İyonize Ca²⁺ Semptomsuz',
      rationale:
        'Hiperkalemi saatler içinde ani ventriküler arrest, semptomatik hipokalsemi ise laringospazm/nöbet/QTc uzaması yapar.',
    },
    {
      parameter: 'Oksijenasyon & Methemoglobin Uyanıklığı (Rasburikaz Alanlarda)',
      direction: 'stable',
      target: 'SpO₂ ≥ %95 · SpO₂ %85’te Sabit + Çikolata Kan → Ko-Oksimetri (MetHb!)',
      rationale:
        'G6PD eksikliğinde Rasburikaz kaynaklı methemoglobinemi klasik pulse oksimetrede %85 civarında sabitlenir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Kortikosteroidler (PONV Deksametazon, Metilprednizolon, Hidrokortizon — Onkoloji Onaysız!)',
        detail:
          'Yüksek dereceli lenfoma/ALL’de tek doz 4–8 mg IV Deksametazon bile fulminan TLS, hiperkalemik arrest ve biyopsi tanısında bozulma tetikler.',
        alternative: 'Propofol TIVA; QTc normalse Ondansetron veya Aprepitant.',
      },
      {
        agent: 'Süksinilkolin, Potasyumlu / Fosfatlı Sıvılar (Laktatlı Ringer, Plasmalyte!) & NSAİİ’ler',
        detail:
          'Aktif/gelişmekte olan TLS’de eksojen K⁺ ve Süksinilkolin ölümcül hiperkalemik arrest, NSAİİ ise ABH tetikler.',
        alternative: 'Roküronyum/Sisatrakuryum, %0,9 SF / %0,45 NaCl (K⁺/PO₄³⁻’süz) ve Parasetamol.',
      },
      {
        agent: 'G6PD Eksikliğinde Rasburikaz · Asemptomatik Hipokalsemide Kör IV Kalsiyum · Rutin İdrar Alkalinizasyonu',
        detail:
          'G6PD’de Rasburikaz ölümcül hemoliz/MetHb; kör IV kalsiyum ve alkali idrar böbrek/kalpte kalsiyum-fosfat çökelmesi yapar.',
        alternative: 'G6PD eksikliğinde Allopurinol + agresif hidrasyon + erken CRRT; kalsiyum yalnız semptomatik/↑K⁺ acilde.',
      },
    ],
    caution: [
      {
        agent: 'Kıvrım Diüretikleri (Furosemid — Yalnızca Övolemik / Volüm Yükünde!) & QTc Uzatan Ajanlar',
        detail:
          'Hipovolemik hastada Furosemid tübüler akışı azaltıp kristal tıkanıklığını ağırlaştırır; hipokalsemi zaten QTc’yi uzattığından Ondansetron/yüksek MAC Sevofluran dikkatli kullanılmalıdır.',
        alternative: 'Önce övolemi/hidrasyon sağla (Furosemid yalnız volüm yükünde!); QTc’yi seri EKG ile izle ve Propofol TIVA seç.',
      },
      {
        agent: 'İyotlu Kontrast Maddeler & Nefrotoksik Antibiyotikler (Aminoglikozid, Vankomisin)',
        detail:
          'Kristal nefropatisi zemininde ek nefrotoksisite geri dönüşsüz oligürik ABH’ye hızla ilerletir.',
        alternative: 'Kontrastsız görüntüleme/USG ve böbrek dostu antibiyotikler (Sefazolin vb.).',
      },
    ],
    preferred: [
      {
        agent: 'Lokal Anestezi / Sedasyon (Uygun Biyopsi & Kateterde) veya Propofol TIVA + Remifentanil + Sisatrakuryum',
        detail:
          'Deksametazon olmadan PONV’yi azaltır, QTc’yi uzatmaz, mediastinal kitle/ABH durumunda güvenli derlenme sağlar.',
      },
      {
        agent: 'Potasyumsuz/Fosfatsız İzotonik Hidrasyon (%0,9 SF / %0,45 NaCl) + Rasburikaz (G6PD Normalse) / Allopurinol',
        detail:
          'Tübüler ürik asit ve fosfat yıkamasını en etkin biçimde sağlayarak akut oligürik ABH’yi önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Allopurinol / Febuksostat / Rasburikaz (Onkoloji TLS Profilaksisi)',
        action: 'continue',
        actionLabel: 'Onkoloji Protokolüne Göre Kesintisiz Sürdür (Allopurinol + Azatioprin ✕!)',
        timing: 'Rasburikaz sonrası ürik asit kan örneğini mutlaka BUZDA gönder; G6PD durumunu doğrula',
        rationale:
          'Ürat düşürücü profilaksinin aksaması saatler içinde akut kristal nefropatisi tetikler.',
      },
      {
        drugClass: 'Oral Fosfat Bağlayıcılar (Sevelamer — Kalsiyumsuz!)',
        action: 'continue',
        actionLabel: 'Kalsiyum İçermeyen Fosfat Bağlayıcıyı Sürdür',
        timing: 'Oral alım mümkünse devam edilir (kalsiyum bazlı fosfat bağlayıcılar hiperfosfatemide tercih edilmez)',
        rationale:
          'Hiperfosfatemiyi azaltarak sekonder hipokalsemiyi ve kalsiyum-fosfat çökelmesini önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Klinik veya Laboratuvar TLS (K⁺ > 5,5, PO₄³⁻ > 6,0, Semptomatik ↓Ca²⁺, Hızla Yükselen SCr / Oligüri) — Elektif veya Ertelenebilir Girişimlerde',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce TLS Stabilizasyonu (Hidrasyon / Rasburikaz / CRRT)',
      detail:
        'Yalnızca hayat kurtarıcı acil girişimler (ör. diyaliz kateteri veya acil biyopsi — mümkünse lokal anesteziyle!) elektrolit koruması altında yapılır.',
    },
    {
      condition: 'Yüksek Riskli Ancak Stabil Hasta (Biyopsi / Santral Port) — Elektrolitler Normal, Hidrasyon Başlanmış, Mediastinal Kitle Dışlanmış',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Deksametazon ✕ · Süksinilkolin ✕ · K⁺’suz Sıvı)',
      detail:
        'Steroid ve Süksinilkolin mutlak yasağı, K⁺/PO₄³⁻’süz hidrasyon ve postoperatif 4–6 saatlik seri elektrolit takibiyle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'TLS Riski & Mediastinal Kitle Çift Taraması: Altta yatan malignite (ALL, Burkitt, AML, yüksek gradeli lenfoma), son 72 saatte kemoterapi/steroid başlanıp başlanmadığı, idrar çıkışı, tetani/parestezi/çarpıntı ve MUTLAKA ortopne/stridor/yüz-boyun ödemi (eşlik eden anterior mediastinal kitle / SVC sendromu!) sorgulanır; G6PD eksikliği öyküsü sorulur.',
      ],
      diagnosticsAndLabs: [
        'Zorunlu TLS Paneli (Ameliyat Öncesi Son 4–6 Saat!): K⁺, Na⁺, Fosfat (PO₄³⁻), Total ve İyonize Ca²⁺, Ürik Asit (Rasburikaz aldıysa buzlu tüp!), Kreatinin/eGFR, LDH, WBC, tam kan, koagülasyon (DIC!), ABG ve 12-derivasyon EKG (sivri T / uzamış QTc!). Biyopsi/lenfoma vakasında toraks grafisi/BT şarttır.',
      ],
      optimizationAndConsults: [
        'Hematoloji/Onkoloji ile koordineli olarak K⁺/PO₄³⁻’süz izotonik hidrasyon başlatılır; Deksametazon yasağı ekipçe teyit edilir; K⁺ > 5,5 veya oligüri varsa diyaliz/CRRT hazırlığı yapılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Mümkünse Lokal Anestezi / Hafif Sedasyon (Biyopsi & Kateterde) · Genel Anestezide Propofol TIVA + Remifentanil: Mediastinal kitle eşlik ediyorsa spontan solunum korunur; Deksametazon kesinlikle yapılmaz!',
      ],
      monitoringAndAccess: [
        '5-Derivasyon Sürekli EKG (Hiperkalemi T Dalgası & Hipokalsemik QTc!), Saatlik İdrar (Foley) ve Aktif TLS’de Arteriyel Hat: Her 2–4 saatte bir (aktif TLS’de daha sık!) K⁺, iyonize Ca²⁺, pH, laktat ve Rasburikaz aldıysa ko-oksimetri (MetHb) izlenir.',
      ],
      airwayManagement: [
        'Süksinilkolinsiz Entübasyon & Hipokalsemik Laringospazm Koruması: Roküronyum/Sisatrakuryum kullanılır; düşük iyonize Ca²⁺ laringospazm eşiğini düşürdüğünden derin anestezi altında entübe edilir; mediastinal kitle varsa uyanık FOB/spontan solunum planlanır.',
      ],
      inductionAndMaintenance: [
        'K⁺/PO₄³⁻’süz Hidrasyon & Organ-Bağımsız Ajanlar: %0,9 SF / %0,45 NaCl ile ≥ 2 mL/kg/saat idrar çıkışı korunur (Laktatlı Ringer/Plasmalyte, NSAİİ, HES ve Deksametazon ✕!).',
      ],
      ventilationFluidPosition: [
        'Asit-Baz Dengesi: Hipoventilasyon (asidoz → K⁺’u hücre dışına atar!) ve aşırı hiperventilasyon (alkaloz → iyonize Ca²⁺’u hızla düşürüp tetani/QTc uzaması yapar!) ikisinden de kaçınılır — sıkı normokapni!',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95 & İyonize Ca²⁺/K⁺ Doğrulaması: Ekstübasyon öncesi hipokalsemik laringospazm veya hiperkalemik aritmi dışlanarak yumuşak ekstübasyon sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        '4–6 Saatlik Seri TLS Laboratuvar Takibi & HDU/YBÜ: Cerrahi stres veya başlanan kemoterapi sonrası ilk 24–72 saatte her 4–6 saatte bir K⁺, PO₄³⁻, iCa²⁺, ürik asit (buzda!) ve kreatinin/saatlik idrar izlenir; sürekli telemetri önerilir.',
      ],
      analgesiaStrategy: [
        'NSAİİ ve Steroidsiz Analjezi: Parasetamol, rejyonal blok ve titre Fentanil/Oksikodon (ABH’de Morfin/Meperidin ✕!) kullanılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Erken CRRT Eşiği: Agresif hidrasyon ve Rasburikaz’a rağmen oligüri, refrakter hiperkalemi, ağır hiperfosfatemi (> 6–8 mg/dL) veya semptomatik hipokalsemi gelişirse sürekli venövenöz hemodiyafiltrasyon (CRRT) başlatılır (intermittan HD sonrası rebound ↑PO₄³⁻ ve ↑K⁺ sık görülür!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'tls-anesthesia-traps',
      title: 'TLS & Akut Ürik Asit Nefropatisinde 4 Kritik Ameliyathane İncisi',
      badge: 'Onko-Renal Acil',
      tone: 'indigo',
      items: [
        '1. Tek Doz PONV Deksametazon = Fulminan TLS: Çocuk/genç erişkinde lenf nodu biyopsisi, port takılması veya mediastinal kitle vakasında alışkanlıkla 4–8 mg IV Deksametazon yapmak 6–24 saatte ölümcül tümör lizisine yol açabilir — ASLA YAPMA!',
        '2. Buzlu Tüp Kuralı (Rasburikaz): Rasburikaz alan hastanın ürik asit tüpü oda sıcaklığında beklerse enzim tüp içinde ürik asidi parçalamaya devam eder ve sonuç yalancı < 1 mg/dL çıkar — örneği mutlaka buz üzerinde gönder!',
        '3. G6PD + Rasburikaz = SpO₂ %85 Methemoglobinemi: Rasburikaz sonrası SpO₂ %85’e düşüp O₂’ye yanıt vermiyor, kan koyu kahverengi ve hemoliz gelişiyorsa methemoglobinemi düşün — G6PD eksikliğinde Metilen Mavisi KULLANMA (hemolizi artırır; yüksek doz IV Askorbik Asit / kan değişimi)!',
        '4. Kronik Ürat Nefropatisi Farkı: Gut veya Lesch-Nyhan sendromundaki kronik ürat nefropatisi/ürik asit taşlarında idrar alkalinizasyonu (pH 6,5–7,0) hâlâ faydalı olabilir; ancak hiperfosfatemik Akut TLS’de rutin alkalinizasyon kalsiyum-fosfat çökmesi nedeniyle TERK EDİLMİŞTİR!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / PACU’da Akut TLS Hiperkalemik Arrest, Hipokalsemik Nöbet/Laringospazm veya Rasburikaz Methemoglobinemisi',
    subtitle: 'İlk 60 Saniyede Hiperkalemi Kardiyoproteksiyonu, Semptomatik Kalsiyum ve Acil CRRT Köprüsü',
    triggers: [
      'Masif tümör yıkımı (veya yanlışlıkla verilen Deksametazon / Süksinilkolin / K⁺’lu sıvı) ile K⁺ ≥ 6,5 mEq/L',
      'Ağır hiperfosfatemi + hiperventilasyon ile iyonize Ca²⁺ < 0,8–0,9 mmol/L (tetani, laringospazm, nöbet, TdP)',
      'G6PD eksikliği olan hastada Rasburikaz sonrası akut hemoliz & methemoglobinemi',
    ],
    recognition: [
      'HİPERKALEMİ: Sivri T dalgaları, PR uzaması, geniş QRS, sinüs dalgası veya VF/asistol.',
      'SEMPTOMATİK HİPOKALSEMİ: Laringospazm, karpopedal spazm, jeneralize nöbet, uzamış QTc / TdP ve hipotansiyon.',
      'RASBURİKAZ MetHb / HEMOLİZ: %100 O₂’ye yanıtsız SpO₂ ~%85, yüksek PaO₂ (satürasyon açığı!), koyu kahverengi kan ve hızla düşen Hb.',
    ],
    immediateSteps: [
      '1. HİPERKALEMİ (K⁺ ≥ 6,5 VEYA EKG DEĞİŞİKLİĞİ) İSE: Derhal %10 Kalsiyum Glukonat 10–30 mL IV (bu acil kardiyoproteksiyon endikasyonudur!) + 5–10 Ü Regüler İnsülin (ABH’de 5 Ü!) + 25–50 g Dekstroz + 10–20 mg Salbutamol nebül uygula; tüm K⁺’lu sıvıları kes ve acil CRRT/HD ekibini aktive et!',
      '2. SEMPTOMATİK HİPOKALSEMİ (NÖBET / LARİNGOSPAZM / TdP) İSE: Hiperventilasyonu durdur (normokapni!) ve yalnızca semptomu durduracak en düşük doz %10 Kalsiyum Glukonat 10 mL (100–200 mg elementer Ca²⁺, 5–10 dk’da) yavaş IV ver — asemptomatik değere ulaşmak için körlemesine tekrarlama!',
      '3. RASBURİKAZ MetHb / HEMOLİZDE: Rasburikaz’ı derhal durdur, ko-oksimetride MetHb ve hemoliz paneli doğrula, %100 O₂ + eritrosit transfüzyonu hazırla; G6PD şüphesinde Metilen Mavisi VERME → IV yüksek doz Askorbik Asit (1,5–2 g) ve ağır vakada kan değişimi (exchange transfüzyon) başlat!',
    ],
    portalEmergencyHref: '#arac=icu&sub=crrt',
    portalEmergencyLabel: 'YBÜ: Prismaflex CRRT Takip Rehberi (TLS Sürekli RRT)',
  },
  quickChecklist: [
    'Hematolojik malignite / lenfoma / biyopsi hastasında PONV Deksametazonu (tüm steroidler!) kesinlikle yasaklandı',
    'Son 4–6 saate ait K⁺, PO₄³⁻, iyonize Ca²⁺, ürik asit (Rasburikazda buzlu tüp!), kreatinin, LDH, EKG (QTc!) ve mediastinal kitle BT’si doğrulandı',
    'Süksinilkolin, Laktatlı Ringer/Plasmalyte (K⁺ içeren sıvılar!), NSAİİ, kör IV kalsiyum ve rutin idrar alkalinizasyonu dışlandı',
    'Potasyumsuz/fosfatsız izotonik hidrasyon (%0,9 SF / %0,45 NaCl) ile ≥ 2 mL/kg/saat idrar çıkışı ve normokapni sağlandı',
    'Rasburikaz öncesi G6PD durumu kontrol edildi ve postoperatif 4–6 saatlik seri TLS paneli + gerekirse CRRT planlandı',
  ],
  contextualLinks: [
    {
      label: 'Gut & Hiperürisemi (Kronik Ürat Nefropatisi, Ürik Asit Taşı & Allopurinol Yönetimi)',
      href: '#arac=comorbidities&sub=gout',
      badge: 'Metabolik',
    },
    {
      label: 'Lesch-Nyhan Sendromu (ORPHA:510 · Doğuştan Hiperürisemi & Ürat Nefropatisi)',
      href: '#arac=comorbidities&sub=lesch-nyhan-syndrome',
      badge: 'Öksüz',
    },
    {
      label: 'Mediastinal Kitleler (Lenfoma / ALL Biyopsisinde Eşlik Eden Hava Yolu & SVC Basısı!)',
      href: '#arac=comorbidities&sub=mediastinal-masses',
      badge: 'Solunum',
    },
    {
      label: 'Hiperkalemi (TLS’de Acil Kalsiyum, 5 Ü İnsülin & Süksinilkolin Yasağı)',
      href: '#arac=comorbidities&sub=hyperkalemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Hipokalsemi (Hiperfosfatemik TLS’de Semptomatik Kalsiyum & QTc Yönetimi)',
      href: '#arac=comorbidities&sub=hypocalcemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Akut Böbrek Hasarı — ABH (KDIGO Koruma & AEIOU Acil RRT)',
      href: '#arac=comorbidities&sub=acute-kidney-injury',
      badge: 'Renal',
    },
    {
      label: 'YBÜ: Prismaflex CRRT Rehberi (TLS’de Rebound ↑K⁺ / ↑PO₄³⁻ İçin Sürekli RRT)',
      href: '#arac=icu&sub=crrt',
      badge: 'YBÜ · CRRT',
    },
    {
      label: 'Deksametazon Protokolü (Lenfoma / ALL / TLS’de PONV Mutlak Kontrendikasyonu!)',
      href: '#tedavi=dexamethasone',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (Steroidsiz Güvenli PONV & TIVA Yönetimi)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Jones GL, Will A, Jackson GH, Webb NJ, Rule S; British Committee for Standards in Haematology. Guidelines for the management of tumour lysis syndrome in adults and children with haematological malignancies. Br J Haematol. 2015;169(5):661–671 & Howard SC, Jones DP, Pui CH. The Tumor Lysis Syndrome. N Engl J Med. 2011;364(19):1844–1854.',
      type: 'guideline',
      note: 'Cairo-Bishop kriterleri, agresif K⁺/PO₄³⁻’süz hidrasyon, Rasburikaz/G6PD hemoliz-methemoglobinemi yasağı, rutin alkalinizasyonun ve asemptomatik kör kalsiyumun terk edilmesi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Uric Acid Nephropathy & Tumor Lysis Syndrome.',
      type: 'textbook',
      note: 'PONV Deksametazon kaynaklı fulminan TLS riski, Süksinilkolin/NSAİİ yasağı, eşlik eden mediastinal kitle taraması ve sürekli RRT (CRRT) endikasyonları.',
    },
  ],
};
