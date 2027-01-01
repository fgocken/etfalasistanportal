import { ComorbidityDefinition } from '../../types/comorbidities';

export const cirrhosis: ComorbidityDefinition = {
  id: 'cirrhosis',
  name: 'Siroz ve Portal Hipertansiyon (Child-Pugh · MELD 3.0 · VOCAL-Penn, Rebalanced Hemostaz / ROTEM, HRS, HPS, PoPH & HE)',
  englishName: 'Cirrhosis & Portal Hypertension',
  shortCode: 'Siroz & Portal HT',
  category: 'hepatobilier_gis',
  categoryName: 'Hepatobilier & GİS',
  secondaryCategories: ['kardiyovaskuler', 'solunum', 'renal_elektrolit', 'hematolojik_onkolojik'],
  aliases: [
    'Cirrhosis',
    'Siroz',
    'Karaciğer Sirozu',
    'Portal Hipertansiyon',
    'Child-Pugh',
    'MELD',
    'MELD 3.0',
    'VOCAL-Penn',
    'Rebalanced Hemostasis',
    'Hepatik Ensefalopati',
    'Hepatorenal Sendrom',
    'HRS',
    'Hepatopulmoner Sendrom',
    'HPS',
    'Portopulmoner Hipertansiyon',
    'PoPH',
    'Sirotik Kardiyomiyopati',
    'Hepatik Hidrotoraks',
    'Özofagus Varisi',
    'Asit',
  ],
  tags: [
    {
      label: 'Child-Pugh A/B/C · MELD 3.0 · VOCAL-Penn: Child-Pugh C & MELD > 15–20’de Elektif Majör Cerrahi ✕!',
      tone: 'rose',
    },
    {
      label: 'Rebalanced Hemostaz: Profilaktik TDP (FFP) ✕ (Portal Basınç ↑ / Varis!) → ROTEM / TEG Kılavuzlu Hemostaz!',
      tone: 'amber',
    },
    {
      label: 'HRS-AKI (Albümin + Terlipressin/NA · NSAİİ ✕) · HPS (Platipne/Ortodeoksi) · PoPH (mPAP ≥ 35–45 Ertele!)',
      tone: 'indigo',
    },
    {
      label: 'Sevofluran / Desfluran · Remifentanil · Sisatrakuryum · BZD ✕ · Hepatik Hidrotoraksta Göğüs Tüpü ✕ · AASLD / AGA',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'AGA 2022 · AASLD / EASL · VOCAL-Penn (Hepatology 2020) · Stoelting’s 8e',
  summary:
    'Siroz ve portal hipertansiyon, karaciğer sentez fonksiyonunun kaybına ek olarak splanknik vazodilatasyon, hiperdinamik dolaşım, yeniden dengelenmiş hemostaz (“rebalanced hemostasis”), hepatik ensefalopati (HE), hepatorenal sendrom (HRS-AKI), hepatopulmoner sendrom (HPS) ve portopulmoner hipertansiyon (PoPH) ile tüm organ sistemlerini etkileyen yüksek mortaliteli bir komorbiditedir. Perioperatif başarının anahtarı Child-Pugh / MELD 3.0 / VOCAL-Penn ile doğru cerrahi risk triyajı yapmak, profilaktik TDP yerine ROTEM/TEG kılavuzlu hemostaz uygulamak, hepatik ve renal perfüzyonu koruyarak NSAİİ/benzodiazepinlerden kaçınmaktır.',
  redFlagBanner: {
    title: 'Siroz ve Portal Hipertansiyonda 5 Kritik Anestezi Tuzağı',
    message:
      '1) Yüksek cerrahi mortalite ve erteleme eşiği: Child-Pugh C, MELD > 15–20 veya yüksek VOCAL-Penn skoru elektif abdominal/kardiyotorasik cerrahide çok yüksek (%30–80) mortalite taşır; dekompanse sirozda (asit, aktif HE, varis kanaması, HRS) elektif cerrahi ertelenir veya minimal invaziv alternatif değerlendirilir. 2) Rebalanced hemostaz ve profilaktik TDP yasağı: Yüksek INR tek başına kanama göstergesi değildir ve profilaktik TDP (FFP) hem INR’yi düzeltmez hem portal basıncı yükselterek varis kanaması/TRALI/TACO tetikler; kanama yönetiminde ROTEM/TEG kılavuzluğunda fibrinojen/kriyopresipitat ve trombosit kullanılır. 3) Hepatorenal sendrom (HRS) ve nefrotoksik yasağı: Splanknik vazodilatasyon nedeniyle böbrekler sınırda perfüzedir; NSAİİ ve aminoglikozitler MUTLAK yasaktır, büyük hacimli parasentezde (≥ 5 L) 6–8 g/L IV Albümin verilir ve HRS-AKI’de Albümin + Noradrenalin/Terlipressin uygulanır. 4) Portopulmoner hipertansiyon (PoPH) ve hepatik hidrotoraks: Orta-ağır PoPH (mPAP ≥ 35–45 mmHg) akut sağ ventrikül yetmezliğiyle ölümcüldür (preop TTE şart!); dekompanse sirozda hepatik hidrotoraksa tüp torakostomi takmak > %40 mortaliteye yol açar (göğüs tüpü ✕!). 5) Hepatik ensefalopati, dolu mide ve hepatik kan akımı: Benzodiazepinler ve uzun etkili opioidler HE’yi derinleştirir; masif asit dolu mide (RSI!) kabul edilir; hepatik perfüzyonu koruyan Sevofluran/Desfluran, Remifentanil ve Hoffman eliminasyonlu Sisatrakuryum tercih edilir.',
  },
  cockpitHighlights: [
    {
      label: 'Cerrahi Risk Triyajı',
      value: 'Child-Pugh · MELD · VOCAL-Penn',
      detail: 'Child-Pugh A (%10) · B (%30) · C (%75+)! MELD > 15–20 veya akut dekompansasyonda elektif majör cerrahiden kaçın!',
      tone: 'rose',
    },
    {
      label: 'Rebalanced Hemostaz',
      value: 'Profilaktik TDP ✕ → ROTEM / TEG',
      detail: 'Yüksek INR ≠ otomatik kanama (tromboz da sık)! Profilaktik TDP portal basıncı artırır → aktif kanamada Fib ≥ 150–200 & Plt ≥ 50.000!',
      tone: 'amber',
    },
    {
      label: 'HRS · HPS · PoPH',
      value: 'NSAİİ ✕ · TTE (PoPH!) · Albümin',
      detail: 'HRS’de Albümin + NA/Terlipressin; HPS’de platipne/ortodeoksi; PoPH’de mPAP ≥ 35–45 mmHg elektif cerrahi/nakil kontrendikasyonu!',
      tone: 'indigo',
    },
    {
      label: 'Güvenli Anestezi',
      value: 'Sevofluran · Remifentanil · Sisatrak.',
      detail: 'Hepatik kan akımını koru (OAB ≥ 65–70, düşük CVP)! BZD ✕, masif asitte RSI, hepatik hidrotoraksta göğüs tüpü MUTLAK ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Hiperdinamik Dolaşım, Portal Hipertansiyon & Sirotik Kardiyomiyopati: Nitrik oksit (NO) aracılı splanknik arteriyoler vazodilatasyon sistemik vasküler direnci (SVR) düşürür, kalp debisini (CO) artırır ancak efektif arteriyel kan hacmini (EABV) azaltarak RAAS ve vazopressin aktivasyonuyla tuz-su tutulumu (asit, dilüsyonel hiponatremi) oluşturur. Sirotik kardiyomiyopatide istirahatte LVEF normal görünür ancak cerrahi stres/vazopleji altında sistolik rezerv düşüktür, diyastolik disfonksiyon ve QTc uzaması (> 440–460 ms) bulunur.',
    'Rebalanced Hemostasis (Yeniden Dengelenmiş Hemostaz — Klasik Mitin Yıkılışı!): Sirozda karaciğerde üretilen prokoagülan faktörler (II, V, VII, IX, X) ve trombosit sayısı (hipersplenizm) azalırken, eşzamanlı olarak doğal antikoagülanlar (Protein C, Protein S, Antitrombin III) da azalır ve endotelden salınan vWF ile Faktör VIII belirgin artar. Sonuçta yüksek INR tek başına kanama riskini öngörmez (hatta portal ven trombozu/DVT riski de artmıştır!). Gereksiz TDP transfüzyonu intravasküler hacmi ve portal basıncı yükselterek varis ve cerrahi kanamayı paradoks biçimde artırır.',
    'Üç Kritik Ekstrahepatik Organ Sendromu (HRS · HPS · PoPH): (1) Hepatorenal Sendrom (HRS-AKI): Şiddetli splanknik vazodilatasyon ve renal vazokonstriksiyona bağlı fonksiyonel böbrek yetmezliğidir (NSAİİ/hipovolemi/SBP tetikler; tedavi: %20 Albümin + Terlipressin veya Noradrenalin); (2) Hepatopulmoner Sendrom (HPS): İntrapulmoner kapiller dilatasyon nedeniyle sağdan sola şant, platipne ve ortodeoksi (ayağa kalkınca SpO₂ düşer, yatınca düzelir); (3) Portopulmoner Hipertansiyon (PoPH): Pulmoner arteriyel vazokonstriksiyon/remodeling (mPAP > 20–25 mmHg, PVR > 2–3 WU) → mPAP ≥ 35–45 mmHg’de akut sağ ventrikül yetmezliği mortalitesi çok yüksektir!',
    'Farmakokinetik Değişiklikler & Hepatik Ensefalopati (HE): Hipoalbüminemi yüksek proteine bağlanan ajanların (Propofol, Fentanil, Midazolam, Bupivakain) serbest fraksiyonunu artırır; genişlemiş dağılım hacmi (asit/ödem) ilk hidrofilik NMB bolusunu seyreltirken azalmış hepatik klirens tekrarlayan steroid NMB (Rokuronyum/Vekuronyum), Morfin ve Benzodiazepin dozlarının etki süresini dramatik uzatıp HE’yi derinleştirir.',
  ],
  severityClassification: {
    title: 'Siroz Cerrahi Risk Evrelemesi (Child-Pugh · MELD 3.0 · VOCAL-Penn)',
    rows: [
      {
        stage: 'Child-Pugh Sınıf A (5–6 Puan) · MELD < 10 · Kompanse Siroz',
        criteria:
          'Bilirubin < 2, Albümin > 3,5, INR < 1,7, asit yok, HE yok; düşük VOCAL-Penn skoru.',
        anestheticImplication:
          'Klasik abdominal cerrahi mortalitesi ~%5–10. Çoğu elektif cerrahi dikkatli hepatik/renal koruma, NSAİİ/BZD yasağı ve ROTEM hazırlığıyla güvenle yapılabilir.',
      },
      {
        stage: 'Child-Pugh Sınıf B (7–9 Puan) · MELD 10–15 · Sınırda / Erken Dekompanse',
        criteria:
          'Bilirubin 2–3, Albümin 2,8–3,5, INR 1,7–2,2, kontrollü asit veya hafif HE öyküsü.',
        anestheticImplication:
          'ORTA–YÜKSEK RİSK (%20–30 abdominal mortalite!). Preop hepatoloji optimizasyonu (asit, Na⁺, beslenme, varis, TTE/PoPH taraması!), minimal invaziv yaklaşım, arter hattı, ROTEM ve HDU/YBÜ planlanır.',
      },
      {
        stage: 'Child-Pugh Sınıf C (10–15 Puan) · MELD > 15–20 · Ağır Dekompanse Siroz',
        criteria:
          'Bilirubin > 3, Albümin < 2,8, INR > 2,2, refrakter asit, aktif HE, HRS, tekrarlayan varis kanaması veya SBP.',
        anestheticImplication:
          'ELEKTİF MAJÖR CERRAHİ MUTLAK KONTRENDİKE (%50–82 mortalite!). Yalnızca hayat kurtarıcı acillerde veya karaciğer nakli merkezinde; agresif vazopresör, ROTEM, Albümin ve YBÜ ile!',
      },
      {
        stage: 'Özel Kırmızı Bayrak — Portopulmoner Hipertansiyon (PoPH) veya Akut Varis Kanaması / SBP',
        criteria:
          'TTE’de RVSP > 45–50 mmHg / kateterde mPAP ≥ 35–45 mmHg (PoPH) veya aktif GİS kanaması / spontan bakteriyel peritonit.',
        anestheticImplication:
          'ELEKTİF CERRAHİ ERTELENİR! PoPH’de önce PAH hedefli vazodilatör tedaviyle mPAP < 35 mmHg’ye düşürülür; SBP/variste önce antibiyotik + endoskopik bantlama/Oktreotid sağlanır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Risk Skorlaması (VOCAL-Penn · MELD 3.0 · Child-Pugh) & Pre-Op Dekompansasyon Optimizasyonu',
      content:
        'Her sirozlu hastada elektif cerrahi öncesi yalnızca Child-Pugh/MELD değil, cerrahi tipini de hesaba katan VOCAL-Penn skoru hesaplanır (Child-Pugh C veya MELD > 15–20’de elektif abdominal/torasik cerrahiden kaçınılır). Mümkünse ameliyat öncesi asit (diüretik/albüminli parasentez), hiponatremi, hipokalemi, HE (Laktuloz/Rifaksimin), beslenme ve TTE ile PoPH/sirotik KMP optimize edilir.',
    },
    {
      number: 2,
      title: 'Rebalanced Hemostaz — Profilaktik TDP (FFP) ✕, ROTEM / TEG Kılavuzlu Hedefe Yönelik Kanama Yönetimi!',
      content:
        'Yüksek INR’yi “düzeltmek” için profilaktik TDP vermek bilimsel olarak etkisizdir ve portal hipertansiyonu/varis kanamasını/TACO’yu kötüleştirir. Aktif kanama veya yüksek kanama riskli majör cerrahide viskoelastik test (ROTEM/TEG) kılavuzluğunda hareket edilir: fibrinojen < 150–200 mg/dL ise Fibrinojen konsantresi/Kriyopresipitat, trombosit < 50.000/µL ise trombosit, hiperfibrinoliz varsa TXA (tromboz dengesi gözetilerek!) verilir; malnütrisyon/kolestaz varsa IV K₁ Vitamini eklenir.',
    },
    {
      number: 3,
      title: 'Hepatik Kan Akımı & Renal Perfüzyon Koruması (OAB ≥ 65–70 · NSAİİ ✕ · Albümin!)',
      content:
        'Sirozlu karaciğer portal ven direnci yüksek olduğu için oksijenlenmede hepatik artere aşırı bağımlıdır; kısa süreli derin hipotansiyon bile akut-üzeri-kronik karaciğer yetmezliği (ACLF) ve HRS-AKI tetikler. OAB ≥ 65–70 mmHg (erken Noradrenalin ± Vazopressin!), düşük-normal CVP (aşırı kristalloid yüklemesi asit ve karaciğer konjesyonunu artırır — %5/%20 Albümin tercih edilir!), nefrotoksik (NSAİİ, aminoglikozit) mutlak yasağı ve büyük parasentezde (≥ 5 L) 6–8 g/L IV Albümin esastır.',
    },
    {
      number: 4,
      title: 'İlaç Seçimi: Sevofluran / Desfluran + Remifentanil + Sisatrakuryum (BZD & Uzun Opioid ✕!)',
      content:
        'Sevofluran ve Desfluran hepatik arteriyel tampon yanıtını en iyi koruyan volatillerdir. Analjezide plazma esterazıyla yıkılan Remifentanil (veya dikkatli titre Fentanil), kas gevşeticide Hoffman eliminasyonlu Sisatrakuryum (veya RSI’da Rokuronyum + kantitatif TOF + Sugammadeks) seçilir. Benzodiazepinler (Midazolam/Diazepam) ve Morfin/Meperidin aktif metabolit birikimiyle ağır hepatik ensefalopati tetiklediğinden kaçınılır; Parasetamol aktif alkol alımı yoksa kısa süreli ≤ 2 g/gün ile güvenlidir.',
    },
    {
      number: 5,
      title: 'Masif Asit (Dolu Mide / RSI), Özofagus Varisi (Kör NG / TEE Dikkat!) & Hepatik Hidrotoraks',
      content:
        'Masif asit karın içi basıncı yükselterek fonksiyonel rezidüel kapasiteyi (FRC) azaltır ve yüksek aspirasyon riski yaratır → RSI uygulanır. Büyük özofagus varisi veya yakın bantlama öyküsü varsa kör/sert nazogastrik sonda ve gereksiz TEE yerleştirmeden kaçınılır (varis rüptürü riski!). Dekompanse sirozlu hastanın hepatik hidrotoraksına asla rutin göğüs tüpü takılmaz (> %40 mortalite — tek seferlik kontrollü torasentez + Albümin!).',
    },
    {
      number: 6,
      title: 'Non-Selektif β-Bloker (NSBB) Pencere Hipotezi & Nöraksiyel Blok Sınırı',
      content:
        'Kompanse varisli sirozda Propranolol/Karvedilol portal basıncı düşürdüğü için devam edilir; ancak refrakter asit + SKB < 90 mmHg, Na⁺ < 130 mEq/L, HRS-AKI veya SBP geliştiğinde “terapötik pencere” kapandığından NSBB geçici kesilir. Nöraksiyel anestezi yalnızca koagülasyon (INR ≤ 1,4, trombosit ≥ 70–80 bin, ROTEM normal) ve hemodinami stabil kompanse sirozda düşünülebilir; dekompanse sirozda genel anestezi + yüzeyel USG bloklar daha güvenlidir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ortalama Arter Basıncı & Hepatik / Renal Perfüzyon',
      direction: 'up',
      target: 'OAB ≥ 65–70 mmHg · Erken Noradrenalin (± Vazopressin) · İdrar ≥ 0,5 mL/kg/saat',
      rationale: 'Splanknik vazopleji ve hepatik arter bağımlılığı nedeniyle hipotansiyon hızla ACLF ve HRS-AKI geliştirir.',
    },
    {
      parameter: 'Sıvı & Kolloid Dengesi (Asit / Portal Basınç Koruması)',
      direction: 'stable',
      target: 'Aşırı Kristalloidden Kaçın · Dengeli Kristalloid + %5 / %20 Albümin · Na⁺ Yavaş Yönetimi',
      rationale: 'Aşırı izotonik sıvı portal basıncı, varis kanamasını ve asiti artırır; kronik hiponatremide hızlı Na⁺ yükselmesi (> 6–8 mEq/L/24 sa) osmotik demiyelinizasyon yapar!',
    },
    {
      parameter: 'Hemostaz & Glisemi / Elektrolitler',
      direction: 'stable',
      target: 'ROTEM Kılavuzlu (Fib ≥ 150–200 · Plt ≥ 50.000) · Glukoz 110–180 mg/dL · K⁺ ≥ 4,0 (HE Tetikleme!)',
      rationale: 'Hipokalemi ve metabolik alkaloz amonyak üretimini artırarak hepatik ensefalopatiyi hızla tetikler; glikojen deposu azlığı hipoglisemi yapar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NSAİİ’ler (Ketorolak, Diklofenak, İbuprofen) & Aminoglikozitler',
        detail: 'Renal prostaglandinleri bloke ederek saatler içinde Hepatorenal Sendrom (HRS-AKI), GİS/varis kanaması ve diüretik direnci tetikler.',
        alternative: 'Kısa süreli düşük doz Parasetamol (≤ 2 g/gün, aktif alkol yoksa!) + titre Fentanil/Hidromorfon + USG yüzeyel karın bloğu',
      },
      {
        agent: 'Profilaktik TDP (FFP) Transfüzyonu (Yalnızca Yüksek INR’yi Düzeltmek İçin!)',
        detail: 'INR’yi anlamlı düzeltmez, intravasküler hacim ve portal basıncı yükselterek varis/cerrahi kanamasını ve TRALI/TACO riskini artırır.',
        alternative: 'Aktif kanamada ROTEM/TEG kılavuzlu Fibrinojen konsantresi/Kriyopresipitat, trombosit ve (kolestaz/malnütrisyonda) IV K₁ Vitamini',
      },
      {
        agent: 'Benzodiazepinler (Midazolam, Diazepam) & Morfin / Meperidin (Aktif Metabolitli Opioidler)',
        detail: 'Hepatik klirens çöküşü ve GABA aşırı duyarlılığı nedeniyle uzamış koma ve ağır hepatik ensefalopati oluşturur.',
        alternative: 'Premedikasyonsuz sakin yaklaşım; Remifentanil veya küçük titre Fentanil; gerekirse düşük doz Deksmedetomidin',
      },
      {
        agent: 'Hepatik Hidrotoraksta Rutin Göğüs Tüpü (Tüp Torakostomi)',
        detail: 'Durmayan masif asit/protein drenajı, hipovolemi, HRS-AKI, ampiyem ve > %40 mortaliteye yol açar.',
        alternative: 'Tuz kısıtlaması, diüretik, tek seferlik kontrollü torasentez + IV Albümin ve TIPS / nakil değerlendirmesi',
      },
    ],
    caution: [
      {
        agent: 'Propofol & Volatil Anestezikler (Dekompanse Vazoplejik Sirozda)',
        detail: 'Hipoalbüminemi serbest Propofol fraksiyonunu artırır ve vazoplejik zeminde derin indüksiyon hipotansiyonu yapabilir.',
        alternative: 'Yavaş düşük doz titre Propofol (veya Etomidat) + eşzamanlı düşük doz Noradrenalin + Sevofluran/Desfluran (BIS 40–60)',
      },
      {
        agent: 'Rokuronyum & Vekuronyum (Tekrarlayan Dozlarda)',
        detail: 'Biliyer/hepatik atılım azaldığı için tekrarlayan dozlarda blok süresi belirgin uzar.',
        alternative: 'İdamede Hoffman eliminasyonlu Sisatrakuryum; RSI için tek doz Rokuronyum + kantitatif TOF + Sugammadeks',
      },
      {
        agent: 'Kronik Hiponatremi (Na⁺ < 125–130 mEq/L) & Hızlı Sıvı/Sodyum Düzeltmesi',
        detail: 'Sirozlu beyin osmotik demiyelinizasyon sendromuna (ODS — santral pontin miyelinolizis) aşırı duyarlıdır!',
        alternative: '24 saatte Na⁺ artışını ≤ 6–8 mEq/L ile sınırla (özellikle karaciğer nakli ve masif transfüzyonda sık arteriyel Na⁺ takibi!)',
      },
    ],
    preferred: [
      {
        agent: 'Sevofluran / Desfluran + Remifentanil + Sisatrakuryum (veya RSI’da Rokuronyum + Sugammadeks)',
        detail: 'Hepatik arteriyel kan akımını korur, organ bağımsız derlenir ve hepatik ensefalopatiyi tetiklemez.',
      },
      {
        agent: 'Noradrenalin (± Vazopressin) + %5 / %20 Albümin + ROTEM Kılavuzlu Hemostaz',
        detail: 'Splanknik vazoplejiyi ve portal basıncı aşmadan renal/hepatik perfüzyon basıncını korur.',
      },
      {
        agent: 'Kısa Süreli Parasetamol (≤ 2 g/gün) + USG Yüzeyel Bloklar + Laktuloz / Rifaksimin Devamı',
        detail: 'NSAİİ ve benzodiazepinsiz güvenli analjezi ile postoperatif HE koruması sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Laktuloz & Rifaksimin (Hepatik Ensefalopati Profilaksisi)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI VE ERKEN POST-OP KESİNLİKLE DEVAM',
        timing: 'Sabah devam; konstipasyon ve hipokalemi mutlaka önlenir (gerekirse post-op NG/lavman Laktuloz)',
        rationale: 'Postoperatif hepatik ensefalopati ve uyanma gecikmesini önler.',
      },
      {
        drugClass: 'Non-Selektif β-Blokerler (Propranolol, Karvedilol — Varis Profilaksisi)',
        action: 'individualize',
        actionLabel: 'KOMPANSE SİROZDA DEVAM · ŞOK / SKB < 90 / HRS-AKI / SBP’DE GEÇİCİ KES!',
        timing: 'Kompanse hastada sabah devam (varis kanaması koruması); refrakter asit/hipotansiyon/AKI varsa geçici durdurulur',
        rationale: 'NSBB “terapötik pencere” ilkesine göre renal perfüzyon ile varis kanaması riskini dengeler.',
      },
      {
        drugClass: 'Spironolakton / Furosemid (Asit Diüretikleri) & SBP Antibiyotik Profilaksisi',
        action: 'individualize',
        actionLabel: 'DİÜRETİKLERDE K⁺ / Na⁺ / HACİM KONTROLÜ · SBP PROFİLAKSİSİ DEVAM',
        timing: 'Ameliyat sabahı diüretikler hipovolemi/elektrolit durumuna göre tutulabilir; SBP profilaksisi sürdürülür',
        rationale: 'Hipovolemi kaynaklı HRS-AKI’yi ve hipokalemi kaynaklı HE’yi önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Child-Pugh C, MELD > 15–20, Aktif Dekompansasyon (Akut Varis Kanaması, SBP, Evre II–IV HE, HRS-AKI) veya Orta-Ağır PoPH (mPAP ≥ 35–45 mmHg)',
      decision: 'defer',
      decisionLabel: 'Elektif Majör Cerrahiyi Kesin Ertele — Hepatoloji Optimizasyonu / Minimal İnvaziv Alternatif / Nakil Merkezi',
      detail: 'Dekompanse sirozda elektif majör cerrahi mortalitesi %30–80’e çıkar; önce dekompansasyonun veya PoPH’nin tedavisi şarttır.',
    },
    {
      condition: 'Kompanse Child-Pugh A (veya Optimize Child-Pugh B, MELD < 15, PoPH Dışlanmış, ROTEM & YBÜ/HDU Hazır)',
      decision: 'proceed',
      decisionLabel: 'Hepatik/Renal Koruma, ROTEM Kılavuzlu Hemostaz ve BZD/NSAİİ Yasağıyla Devam',
      detail: 'AGA 2022 ve AASLD ilkeleriyle güvenli perioperatif yönetim uygulanır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Siroz etiyolojisi (alkol, MASLD, HBV/HCV, otoimmün, kolestatik), Child-Pugh, MELD 3.0 ve VOCAL-Penn skoru; asit/parasentez sıklığı, özofagus varisi/kanama, HE öyküsü, ortopne/platipne-ortodeoksi (HPS!), efor dispnesi (PoPH!), alkol kullanım durumu ve bazal bilişsel düzey ayrıntılı belgelenir.',
      ],
      diagnosticsAndLabs: [
        'Tam kan (trombosit!), PT/INR, aPTT, fibrinojen, AST/ALT/ALP/bilirubin, albümin, kreatinin/üre, elektrolitler (Na⁺, K⁺, Mg²⁺), açlık kan şekeri, bazal ROTEM/TEG, 12-derivasyon EKG (QTc!), TTE (sirotik KMP + RVSP ile PoPH taraması! + şüphede kabarcıklı kontrast EKO ile HPS) ve akciğer grafisi (hidrotoraks!).',
      ],
      optimizationAndConsults: [
        'Hepatoloji konsültasyonu; gergin asitte preop kontrollü parasentez + IV Albümin (≥ 5 L’de 6–8 g/L); elektrolit/hipokalemi ve HE optimizasyonu; çapraz kan ürünleri, fibrinojen/kriyopresipitat ve post-op HDU/YBÜ yatağı önceden hazırlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Sevofluran veya Desfluran + Remifentanil (veya dikkatli titre Fentanil) + Sisatrakuryum (RSI’da Rokuronyum + Sugammadeks). Dekompanse sirozda nöraksiyel bloktan kaçınılır; yüzeyel USG karın duvarı blokları (koagülasyon uygunsa) seçilebilir.',
      ],
      monitoringAndAccess: [
        'Majör cerrahide veya Child-Pugh B–C’de invaziv arter hattı (seri AKG, laktat, Na⁺, K⁺, glukoz, ROTEM!), 2× geniş IV (gerektiğinde hızlı ısıtmalı infüzyon), SVK (vazopresörler için — USG kılavuzluğu!), 5-derivasyon EKG, SpO₂, BIS, kantitatif TOF, çekirdek ısı ve Foley sonda (saatlik idrar!).',
      ],
      airwayManagement: [
        'Asit veya GİS kanama riski nedeniyle modifiye RSI (Rokuronyum + Sugammadeks); büyük özofagus varisi varsa kör nazogastrik sonda ve travmatik faringeal aspirasyondan kaçınılır.',
      ],
      inductionAndMaintenance: [
        'Düşük doz titre indüksiyon + erken Noradrenalin (OAB ≥ 65–70 mmHg); aşırı kristalloid yerine dengeli sıvı + %5/%20 Albümin; aktif kanamada profilaktik TDP yerine ROTEM kılavuzlu Fibrinojen/Kriyopresipitat/Trombosit; kesin glukoz ve Na⁺ (hızlı düzeltme ✕!) izlemi.',
      ],
      ventilationFluidPosition: [
        'Asitli hastada FRC düşüklüğüne karşı akciğer koruyucu ventilasyon; HPS’de yüksek FiO₂ (ve oturur pozisyonda desatürasyon farkındalığı!); PoPH’de hipoksi/hiperkapni/asidoz sıfır tolerans (PVR artışı = RV yetmezliği!); aktif ısıtma (36,5–37,0 °C — hipotermi koagülopatiyi derinleştirir!).',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95, normotermi, normoglisemi ve tam uyanıklık doğrulanarak ekstübe edilir (HE nedeniyle gecikmiş uyanma riski!); Child-Pugh B–C majör cerrahi veya yüksek vazopresör/kanama varsa entübe YBÜ transferi.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Child-Pugh B–C veya majör cerrahi geçiren tüm siroz hastaları ilk 24–48 saat HDU/YBÜ’de saatlik idrar çıkışı, bilinç/HE (asteriksis), kan şekeri, Na⁺/K⁺, laktat ve kanama açısından izlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ ve benzodiazepin ✕! Kısa süreli Parasetamol (≤ 2 g/gün) + USG lokal/yüzeyel blok + minimal titre kısa etkili opioid.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif 1–5. günde gelişen akut dekompansasyon (ACLF), HRS-AKI, SBP, GİS/varis kanaması, alkol çekilmesi veya HE açısından erken hepatoloji takibi; Laktuloz/Rifaksimin erken başlanır ve konstipasyon/hipokalemi önlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'cirrhosis-hps-vs-poph-and-vocal-penn',
      title: 'İki Hayati Ayırım: HPS vs PoPH (Akciğer-Karaciğer Sendromları) & VOCAL-Penn Skoru',
      badge: 'HPS vs PoPH · VOCAL-Penn',
      tone: 'indigo',
      items: [
        'Hepatopulmoner Sendrom (HPS) vs Portopulmoner Hipertansiyon (PoPH): İkisi de hipoksemi/dispne yapar ama fizyolojileri tam zıttır! HPS’de pulmoner damarlar GENİŞLER (düşük PVR, sağ-sol şant, platipne/ortodeoksi — yatınca SpO₂ düzelir, yüksek O₂ ile kısmen artar, nakil küratiftir!). PoPH’de ise pulmoner arterler DARALIR (yüksek mPAP ve PVR → sağ ventrikül yetmezliği! mPAP ≥ 35–45 mmHg ise önce PAH vazodilatörü başlanmadan elektif cerrahi ve karaciğer nakli yapılmaz!).',
        'VOCAL-Penn Skoru (Mahmud et al., Hepatology 2020): Eski Child-Pugh ve Mayo skorları modern minimal invaziv cerrahide riski abartabiliyordu. VOCAL-Penn; yaş, albümin, trombosit, bilirubin, BMI, NAFLD, ASA sınıfı, aciliyet ve cerrahi tipini (karın duvarı, batın, vasküler, ortopedi, kardiyotorasik) birlikte kullanarak 30–90 günlük mortaliteyi en yüksek doğrulukla öngören güncel standarttır.',
      ],
    },
    {
      id: 'cirrhosis-hrs-aki-ica-2024-confirm',
      title: 'Hepatorenal Sendrom (HRS-AKI — ICA / ADQI 2024 & CONFIRM Terlipressin Pulmoner Ödem Uyarısı)',
      badge: 'HRS-AKI Güncel',
      tone: 'amber',
      items: [
        'Tanı & Fenotip (ICA/ADQI 2024): HRS-AKI (eski Tip 1 HRS), dekompanse siroz/asit zemininde şok, nefrotoksik (NSAİİ!) ve yapısal böbrek hasarı dışlandıktan sonra 24–48 saatlik %20 Albümin (1 g/kg/gün, maks 100 g) volüm denemesine yanıtsız gelişen fonksiyonel ABH’dir (HRS-NAKI / eski Tip 2 ise daha yavaş seyirli refrakter asit eşlikli KBH formudur).',
        'Vazokonstriktör + %20 Albümin & CONFIRM (NEJM 2021) Uyarısı: 1. basamak tedavi %20 Albümin (20–40 g/gün) + Terlipressin (sürekli infüzyon 2–12 mg/gün, boluslara göre iskemik yan etki daha az!) veya YBÜ/ameliyathanede Noradrenalin (OAB’yi bazalden +10–15 mmHg yükselterek ≥ 70–75 mmHg!) tedavisidir. Ancak CONFIRM çalışmasında Terlipressin + yoğun Albümin grubunda akut solunum yetmezliği / pulmoner ödem (%14 vs %5!) belirgin yüksek bulunmuştur — ACLF Evre 3, bazal SpO₂ < %90 veya volüm yükü/akciğer ödemi olan hastada Terlipressin’den kaçın, POCUS ile volüm izle ve gerekirse Noradrenalin + erken CRRT/nakil köprüsü kur!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Sirozda Üç Akut Perioperatif Kriz: Masif Varis / Cerrahi Kanama vs HRS-AKI / Vazoplejik Şok vs Akut PoPH Sağ Kalp Yetmezliği',
    subtitle: 'İlk 60 Saniyede ROTEM Hemostazı, Vazopresör ve Sağ Ventrikül Kurtarma',
    triggers: [
      'Aşırı sıvı/TDP yüklemesiyle portal basınç artışı veya koagülopatik cerrahi/varis kanaması',
      'İntraoperatif hipotansiyon, kanama, sepsis veya NSAİİ ile HRS-AKI / vazoplejik şok',
      'PoPH zemininde hipoksi, hiperkapni, asidoz veya aşırı sıvıyla akut sağ ventrikül çöküşü',
    ],
    recognition: [
      'MASİF KANAMA: Diffüz pıhtılaşmayan kanama veya ani hematemez/melena + hızla düşen Hb/OAB.',
      'VAZOPLEJİ / HRS: Sıvıya kısmi yanıtlı düşük OAB (< 60 mmHg), artan laktat ve oligüri (< 0,5 mL/kg/saat).',
      'PoPH RV KRİZİ: Yükselen CVP, düşen EtCO₂ ve OAB, hipoksemi, TEE/POCUS’ta dilate RV ve D-şekilli septum!',
    ],
    immediateSteps: [
      '1. MASİF KANAMA / VARİS KANAMASI İSE: Aşırı kristalloid ve kör TDP yerine ROTEM/TEG eşliğinde hedefe yönelik transfüzyon (Hb 7–8 g/dL, Fibrinojen konsantresi/Kriyopresipitat ile Fib ≥ 150–200, Trombosit ≥ 50.000, normotermi + Ca²⁺!). Aktif varis kanamasında derhal IV Oktreotid (50 µg bolus → 50 µg/saat) veya Terlipressin + IV Seftriakson (1 g) + acil endoskopi!',
      '2. VAZOPLEJİK ŞOK / HRS-AKI İSE: Erken Noradrenalin (dirençliyse Vazopressin 0,01–0,04 Ü/dk) + %20 Albümin ile OAB ≥ 65–70 mmHg sağla; SBP/sepsis dışla ve nefrotoksikleri derhal durdur.',
      '3. PoPH SAĞ VENTRİKÜL KRİZİ İSE: %100 O₂ + kesin normokapni/hafif alkaloz + aşırı sıvı yüklemesini durdur + Noradrenalin/Vazopressin ile koroner perfüzyonu koru + inhale Nitrik Oksit (iNO) veya inhale Epoprostenol/İloprosta geç!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
    portalEmergencyLabel: 'Pulmoner Hipertansiyon & Sağ Ventrikül Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Child-Pugh, MELD 3.0 ve VOCAL-Penn skoru hesaplandı; Child-Pugh C / MELD > 15–20 veya aktif dekompansasyonda elektif cerrahi dışlandı',
    'TTE ile sirotik kardiyomiyopati ve PoPH (RVSP/mPAP!), klinik olarak HPS (platipne/ortodeoksi) ve hidrotoraks tarandı',
    'Profilaktik TDP verilmedi; ROTEM/TEG, fibrinojen/kriyopresipitat, trombosit ve (gerektiğinde) %20 Albümin hazırlandı',
    'NSAİİ, aminoglikozit, benzodiazepin ve Morfin/Meperidin dışlandı; Sevofluran/Desfluran + Remifentanil + Sisatrakuryum (RSI’da Rokuronyum/Sugammadeks) planlandı',
    'İnvaziv arter, OAB ≥ 65–70 mmHg (Noradrenalin), Na⁺ hızlı düzeltme yasağı (≤ 6–8 mEq/L/24 sa), Laktuloz/Rifaksimin devamı ve HDU/YBÜ ayarlandı',
  ],
  contextualLinks: [
    {
      label: 'Akut Karaciğer Yetmezliği — ALF (Siroz vs Fulminan KİBAS / Beyin Ödemi Farkı!)',
      href: '#arac=comorbidities&sub=acute-liver-failure',
      badge: 'Hepatobilier',
    },
    {
      label: 'Pulmoner Arteriyel Hipertansiyon — PAH (Portopulmoner Hipertansiyon & RV Kriz Yönetimi)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Plevral Efüzyon (Hepatik Hidrotoraksta Göğüs Tüpü Mutlak Yasağı!)',
      href: '#arac=comorbidities&sub=pleural-effusion',
      badge: 'Solunum',
    },
    {
      label: 'Kolelitiazis & Tıkanma Sarılığı (Biliyer Koagülopati & Kolemik Nefropati)',
      href: '#arac=comorbidities&sub=cholelithiasis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Noradrenalin Protokolü (Splanknik Vazopleji & HRS-AKI Perfüzyon Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Vazopressin Protokolü (Dirençli Sirotik Vazopleji & Portal Basınç Düşürücü)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (RSI Rokuronyum Sonrası Güvenli TOF ≥ 0,95 Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (Sirozda Kısa Süreli ≤ 2 g/gün Güvenlik Sınırı)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Northup PG, Friedman LS, Kamath PS. AGA Clinical Practice Update on Surgical Risk Assessment and Perioperative Management in Cirrhosis: Expert Review. Clin Gastroenterol Hepatol. 2019;17(4):595–606 & Mahmud N et al. VOCAL-Penn Cirrhosis Surgical Risk Score. Hepatology. 2020;72(6):2055–2066.',
      type: 'guideline',
      note: 'VOCAL-Penn, Child-Pugh ve MELD cerrahi mortalite öngörüsü, preoperatif optimizasyon ve dekompanse sirozda elektif cerrahi sınırları.',
    },
    {
      citation:
        'European Association for the Study of the Liver (EASL). EASL Clinical Practice Guidelines on Prevention and Management of Bleeding and Thrombosis in Patients with Cirrhosis. J Hepatol. 2022;76(5):1151–1184.',
      type: 'guideline',
      note: 'Rebalanced hemostaz fizyolojisi, profilaktik TDP yasağı, viskoelastik (ROTEM/TEG) rehberli fibrinojen/trombosit hedefleri ve tromboz farkındalığı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Cirrhosis, Portal Hypertension, HRS, HPS & PoPH.',
      type: 'textbook',
      note: 'Sirotik kardiyomiyopati, NSBB pencere hipotezi, HPS vs PoPH ayırımı, hepatik kan akımı koruyan anestezikler ve hepatik hidrotoraks yönetimi.',
    },
  ],
};
