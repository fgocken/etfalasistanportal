import { ComorbidityDefinition } from '../../types/comorbidities';

export const hyperkalemia: ComorbidityDefinition = {
  id: 'hyperkalemia',
  name: 'Hiperkalemi (Akut, Kronik SDBY, Süksinilkolin & Masif Transfüzyon Krizleri)',
  englishName: 'Hyperkalemia',
  shortCode: 'Hiperkalemi · Ca²⁺ & Şift',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['kardiyovaskuler', 'endokrin_metabolik', 'norolojik_noromuskuler'],
  aliases: [
    'Hyperkalemia',
    'Hiperkalemi',
    'Yüksek Potasyum',
    'Potasyum Yüksekliği',
    'Sivri T',
    'Sine-Wave',
    'Kalsiyum Glukonat',
    'Kalsiyum Klorür',
    'İnsülin Dekstroz',
    'Salbutamol Nebül',
    'Süksinilkolin Hiperkalemisi',
    'nAChR Up-Regülasyonu',
    'Masif Transfüzyon Hiperkalemisi',
    'Reperfüzyon Sendromu',
    'Rabdomiyoliz',
    'Tümör Lizis',
    'Psödohiperkalemi',
    'Anti-Potasyum',
    'Hemodiyaliz',
  ],
  tags: [
    {
      label: 'EKG Değişikliği veya K⁺ ≥ 6,5 = Derhal IV Kalsiyum (1–3 dk Etki · ΔK = 0 · NaHCO₃ ile Aynı Hat ✕)',
      tone: 'rose',
    },
    {
      label: 'Şift: 5–10 Ü İnsülin + 25 g Dekstroz (KBY’de 5 Ü!) + 10–20 mg Salbutamol · 1–6. sa KŞ Takibi!',
      tone: 'amber',
    },
    {
      label: 'Süksinilkolin Mutlak Yasak Listesi (Yanık/SCI/GBS/DMD/MH/K > 5,5) → RSI: Roküronyum 1,2 mg/kg!',
      tone: 'indigo',
    },
    {
      label: 'Akut K⁺ > 5,5 ERTELE · Hipoventilasyon ✕ · Eski/Işınlı ES (< 7 gün Taze!) · Post-Op CPS/SPS ✕',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'KDIGO 2020 · UKKA / ERC / AHA · SMART / SALT-ED / BEST-Fluids · Stoelting’s 8e',
  summary:
    'Serum potasyumunun > 5,0 mEq/L olmasıyla tanımlanan hiperkalemi, anestezi ve yoğun bakımın en ölümcül elektrolit acilidir; kardiyomiyosit istirahat zar potansiyelini depolarize ederek sodyum kanallarını inaktive eder ve dakikalar içinde iletim bloğu, sine-wave ve VF/asistoliye ilerleyebilir. Anestezi güvenliği; EKG değişikliği veya K⁺ ≥ 6,5 mEq/L’de saniyeler içinde IV Kalsiyum ile membran stabilizasyonuna, KBY’de gecikmiş hipoglisemiyi önleyen 5 Ü insülin-dekstroz + 10–20 mg salbutamol şiftine, katı süksinilkolin yasak listesine, hipoventilasyon ile eski/ışınlanmış banka kanından kaçınmaya ve acil hemodiyaliz/CRRT erişimine dayanır.',
  redFlagBanner: {
    title: 'Hiperkalemide 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) EKG değişikliği veya K⁺ ≥ 6,5 mEq/L’de saniyeler içinde IV Kalsiyum: Sivri çadır T → P düzleşmesi/kaybı → geniş QRS (> 120 ms) → sine-wave → VF/asistoli sırası ağır vakaların %50’ye varanında atlanabilir ve normal EKG ağır hiperkalemiyi dışlamaz; derhal %10 Kalsiyum Glukonat 10–30 mL (periferik güvenli) veya %10 CaCl₂ 10 mL (SVK/arrest — 3× güçlü; NaHCO₃ ile aynı hattan ✕!) uygula. EKG normalse hemoliz, trombositoz (> 500.000) veya KLL kaynaklı psödohiperkalemiyi heparinize kan gazıyla doğrula (KLL’de pnömatik tüp ✕, elden taşı). 2) 3 basamaklı tedavi (Stabilizasyon → Şift → Eliminasyon): IV Kalsiyum K⁺’yı düşürmez ve yalnızca 30–60 dk korur; hemen 5–10 Ü Regüler İnsülin + 25 g Dekstroz (KBY [eGFR < 30], ABH, < 60 kg veya bazal KŞ < 120 mg/dL’de 2.–4. saat sessiz hipoglisemiyi önlemek için 5 Ü İnsülin + 25–50 g Dekstroz!) + 10–20 mg Salbutamol nebül (4–8 adet 2,5 mg flakon!) + ağır asidemi (pH < 7,20) varsa NaHCO₃ ile şift başlat; kalıcı çözüm Furosemid (idrar varsa) veya acil hemodiyaliz/CRRT’dir. 3) Süksinilkolin mutlak yasak listesi (nAChR up-regülasyonu): Majör yanık (> 24–48 sa), spinal kord yaralanması/inme/GBS/ALS (> 24–72 sa), uzun YBÜ immobilizasyonu, rabdomiyoliz/ezilme travması, musküler distrofiler (DMD/BMD), MH öyküsü ve akut hiperkalemide (> 5,5 veya EKG değişikliği) süksinilkolin +3–5 mEq/L ani pikle dirençli arrest yapar → RSI’da Roküronyum 1,2 mg/kg (+ Sugammadeks) kullan! 4) Hipoventilasyon, banka kanı ve reperfüzyon tuzakları: Hiperkapnik asidoz K⁺’yı hücre dışına iter (acil krizde hafif kontrollü hiperventilasyon PaCO₂ 30–35 mmHg geçici destek sağlar); eski (> 14–21 gün) veya önceden ışınlanmış ES süpernatantında K⁺ 30–60 mEq/L’ye çıkar (infant/masif transfüzyonda < 7 günlük taze veya yıkanmış ES kullan!); turnike açılması, aort/karaciğer reperfüzyonu ve MH krizinde IV Kalsiyum çekili hazır bulundur. 5) Elektif erteleme ve post-op GI bağlayıcı yasağı: Akut K⁺ > 5,5 mEq/L veya herhangi bir EKG değişikliği elektif cerrahiyi erteler (stabil kronik SDBY’de normal EKG ile 5,1–5,5 bireyselleştirilebilir); postoperatif batın cerrahisi, ileus, obstrüksiyon veya şok/vazopresör hastasında Anti-Potasyum® (CPS) / Kayexalate® (SPS) fatal kolonik nekroz riski nedeniyle KESİNLİKLE kullanılmaz.',
  },
  cockpitHighlights: [
    {
      label: 'Adım 1 · Membran Stabilizasyonu',
      value: '%10 Ca Gluk 10–30 · CaCl₂ 10',
      detail: 'Etki 1–3 dk · Süre 30–60 dk · ΔK = 0! CaCl₂ = 3× güçlü (SVK/arrest) · NaHCO₃ ile aynı hattan ✕!',
      tone: 'rose',
    },
    {
      label: 'Adım 2 · İntraselüler Şift',
      value: '5–10 Ü İnsülin + Salbutamol',
      detail: 'KBY/ABH/< 60 kg → 5 Ü İnsülin + 25–50 g Dekstroz (1–6. sa KŞ!) · Salbutamol 10–20 mg nebül (4–8 flakon!)',
      tone: 'amber',
    },
    {
      label: 'Süksinilkolin Mutlak Yasak',
      value: 'Up-Regülasyon = +3–5 Pik!',
      detail: 'Yanık · SCI/GBS/ALS · DMD/BMD · Crush · MH · K⁺ > 5,5 → RSI alternatifi Roküronyum 1,2 mg/kg!',
      tone: 'indigo',
    },
    {
      label: 'Elektif Eşik & Banka Kanı',
      value: 'Akut > 5,5 ERTELE · ES < 7 g',
      detail: 'Hipoventilasyon ✕ (Acilde PaCO₂ 30–35) · Eski/ışınlı ES K⁺ 30–60 mEq/L! · Post-op CPS/SPS ✕ (kolon nekrozu!)',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Kardiyak Depolarizasyon Bloğu & EKG Paradoksu: Ekstraselüler K⁺ yükseldiğinde kardiyomiyosit istirahat zar potansiyeli daha az negatif (eşiğe yakın) hale gelir; başlangıçta repolarizasyon hızlanır (sivri, dar tabanlı çadır T dalgası), ancak süreğen depolarizasyon voltaj-kapılı hızlı Na⁺ kanallarını inaktive ederek iletim hızını ağır biçimde yavaşlatır (PR uzaması, P düzleşmesi/kaybı, QRS genişlemesi > 120 ms, sine-wave paterni ve VF/asistoli). Kritik klinik tuzak: Özellikle kronik KBY ve ani yükselmelerde ağır vakaların %50’ye varanında klasik EKG sırası atlanıp doğrudan ani bradikardi, yüksek dereceli AV blok veya arrest gelişebilir; normal EKG ağır hiperkalemiyi dışlamaz!',
    'Süksinilkolin & Ekstrajunksiyonel nAChR Up-Regülasyonu: Normal bireyde süksinilkolin depolarizasyonu serum K⁺’yı ~0,5 mEq/L artırır. Ancak denervasyon, majör yanık (> 24–48 sa), spinal kord yaralanması/inme/GBS/ALS (> 24–72 sa), uzun süreli YBÜ immobilizasyonu, rabdomiyoliz/ezilme travması veya musküler distrofilerde (DMD/BMD) tüm kas membranı boyunca immatür ekstrajunksiyonel nikotinik ACh reseptörleri (nAChR) çoğalır; bu reseptörler süksinilkolinle çok daha uzun süre açık kalarak saniyeler içinde +3–5 mEq/L masif K⁺ boşalması ve dirençli VF/asistoli yaratır.',
    'Masif Transfüzyon "Kardiyopleji Etkisi" & Reperfüzyon / MH Krizleri: Saklanan eritrosit süspansiyonlarında (ES) Na⁺/K⁺-ATPaz durduğu için süpernatant K⁺ düzeyi 14–21 gün sonra 30–50 mEq/L’ye, ışınlanmış ES’de ise 24 saat içinde 40–60 mEq/L’ye ulaşır. Pediatrik/infant olgularda veya hızlı santral venöz masif transfüzyonda soğuk eski ES’nin eşlik eden sitrat hipokalsemisiyle birlikte koronerlere ulaşması kardiyopleji etkisiyle saniyeler içinde asistoli yapar. Benzer biçimde ekstremite turnikesi açılması, aort/karaciğer reperfüzyonu, tümör lizis ve Malign Hipertermi (MH) krizleri ani asidoz + masif K⁺ salınımıyla perioperatif arrest tetikler.',
    'KBY İnsülin Hipoglisemisi & Dengeli Kristaloid (SMART / BEST-Fluids) Fizyolojisi: İnsülinin yaklaşık %30–50’si böbrekte yıkıldığından KBY (eGFR < 30) veya ABH hastasında verilen 10 Ü insülinin etkisi 4–6 saat sürerken 25 g dekstrozun etkisi 60–90 dakikada tükenir ve 2.–4. saatte sessiz ağır hipoglisemi gelişir (bu nedenle KBY/ABH’de 5 Ü insülin + 25–50 g dekstroz + 6 saat KŞ izlemi şarttır!). Sıvı seçiminde ise büyük RKÇ’ler (SMART, SALT-ED, BEST-Fluids) dengeli kristaloidlerin (K⁺ 4–5 mEq/L) %0,9 SF’ye göre daha fazla hiperkalemi yapmadığını — aksine %0,9 SF’nin hiperkloremik asidozla K⁺’yı hafif artırabildiğini — göstermiştir.',
  ],
  severityClassification: {
    title: 'Hiperkalemi Şiddeti, EKG Bulguları ve Perioperatif Karar Evrelemesi',
    rows: [
      {
        stage: 'Evre 1 — Hafif (5,1–5,9 mEq/L, Normal EKG)',
        criteria:
          'EKG tamamen normal, kas güçsüzlüğü yok; sıklıkla kronik SDBY/diyaliz, ACEi/ARB, spironolakton veya hafif asidoz.',
        anestheticImplication:
          'AKUT > 5,5 ERTELE · KRONİK SDBY 5,1–5,5 BİREYSELLEŞTİR. Akut K⁺ > 5,5 mEq/L elektif cerrahiyi erteler; kronik stabil diyaliz hastasında normal EKG ile 5,1–5,5 bireyselleştirilip diyaliz günü optimize edilir.',
      },
      {
        stage: 'Evre 2 — Orta Şiddetli (6,0–6,4 mEq/L, Normal EKG)',
        criteria:
          'Yüksek ani aritmi progresyonu riski; özellikle akut yükselme, ABH, asidoz veya eşlik eden hipokalsemi varsa tehlikelidir.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ KESİN ERTELE! Hızlı şift (İnsülin-Dekstroz + Salbutamol) + eliminasyon (Furosemid veya diyaliz) ve sürekli 5-derivasyon EKG takibi gerekir.',
      },
      {
        stage: 'Evre 3 — Şiddetli (≥ 6,5 mEq/L veya Herhangi Bir EKG Değişikliği)',
        criteria:
          'Sivri T, PR uzaması, P kaybı, QRS > 120 ms, bradikardi/AV blok, sine-wave, kas güçsüzlüğü/flaksid paralizi.',
        anestheticImplication:
          'HAYATİ KARDİYAK ACİL! Saniyeler içinde IV Kalsiyum + İnsülin-Dekstroz + 10–20 mg Salbutamol + acil Hemodiyaliz/CRRT; defibrilatör ve geçici pacing hazır!',
      },
      {
        stage: 'Evre 4 — İntraoperatif Ani Hiperkalemik Kriz (Süksinilkolin · Banka Kanı · MH · Reperfüzyon)',
        criteria:
          'Saniyeler-dakikalar içinde +2–5 mEq/L sıçrama, ani geniş QRS/peaked T/VF/asistoli, eşlik eden asidoz veya sitrat hipokalsemisi.',
        anestheticImplication:
          'ANINDA ARREST / PERİ-ARREST PROTOKOLÜ! Tetikleyiciyi (ES/potasyum) kes, %10 CaCl₂ 10 mL (veya Ca Glukonat 20–30 mL) IV, insülin-dekstroz, hiperventilasyon (PaCO₂ 30–35), MH’de Dantrolen + E-KPR/CRRT hazırlığı.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'EKG Değişikliği veya K⁺ ≥ 6,5’te Saniyeler İçinde IV Kalsiyum (Psödohiperkalemi Tuzağına Dikkat)',
      content:
        'Herhangi bir hiperkalemik EKG değişikliğinde (KDIGO/ERC eşiği: sivri T dahil, P kaybı/QRS genişlemesi mutlak!) veya K⁺ ≥ 6,5–7,0 mEq/L’de doğrulama beklenmeden derhal IV Kalsiyum verilir: periferik güvenli %10 Kalsiyum Glukonat 10–30 mL (1–3 g, 2–5 dk IV) veya SVK/arrestte %10 CaCl₂ 10 mL (1 g = 272 mg elementel Ca²⁺, 3× güçlü; periferik ekstravazasyonda doku nekrozu yapar!). 5–10 dk içinde EKG düzelmezse tekrarlanır ve ASLA NaHCO₃ ile aynı hattan verilmez. EKG tamamen normalse ve klinik uyumsuzsa hemoliz/trombositoz/KLL psödohiperkalemisini heparinize kan gazıyla (KLL’de elden taşıyarak) doğrula.',
    },
    {
      number: 2,
      title: 'Hızlı İntraselüler Şift: KBY’de 5 Ü İnsülin Kuralı + 10–20 mg Salbutamol + Asidemide NaHCO₃',
      content:
        'Kalsiyum K⁺’yı düşürmez ve etkisi 30–60 dk sürer; derhal şift başlatılır: Regüler İnsülin standart 10 Ü + 25 g Dekstroz (%10 250 mL, %20 125 mL [geniş/SVK], %30 85 mL [SVK]), ancak ağır KBY (eGFR < 30), ABH, < 60 kg veya bazal KŞ < 120 mg/dL’de gecikmiş 2.–4. saat hipoglisemisini önlemek için 5 Ü Regüler İnsülin + 25–50 g Dekstroz seç! (Bazal KŞ ≥ 250 mg/dL ise ek dekstroz gerekmez; tüm hastalarda 1., 2., 3., 4. ve 6. saat KŞ takibi zorunlu!). Additif olarak 10–20 mg Salbutamol nebül (4–8 adet 2,5 mg flakon! — astım dozu 2,5 mg yetersizdir) ekle; %8,4 NaHCO₃ (50–100 mEq yavaş IV) yalnızca ağır metabolik asidemide (pH < 7,20 veya HCO₃⁻ < 15–18) etkilidir.',
    },
    {
      number: 3,
      title: 'Kalıcı Eliminasyon: Acil HD/CRRT, 2,0 mEq/L Banyo ve Post-Op GI Bağlayıcı (CPS/SPS) Yasağı',
      content:
        'Şift etkisi 2–4 saatte biter; kalıcı K⁺ atılımı şarttır. İdrar çıkışı olan övolemik/hipervolemik hastada Furosemid (40–80 mg IV; hipovolemide önce volüm doldur!). Anüri/oligüri, refrakter K⁺ > 6,5, EKG instabilitesi, rabdomiyoliz veya tümör liziste kesin çözüm Acil Hemodiyaliz / CRRT’dir (ilk 1 saatte −1,0 ila −1,5 mEq/L). Hemodiyalizde "0 mEq/L K⁺" banyosu ani aritmi riski nedeniyle kullanılmaz (pratikte 2,0 mEq/L, çok ağırda 1,0–1,5) ve HD bitiminden 1–3 saat sonra rebound yükseliş beklenir. Batın cerrahisi sonrası, ileus, obstrüksiyon, şok/vazopresör veya sorbitol eşliğinde Anti-Potasyum® (CPS) / Kayexalate® (SPS) fatal kolonik nekroz riski nedeniyle ASLA verilmez!',
    },
    {
      number: 4,
      title: 'Süksinilkolin Mutlak Yasak Listesi & MH + Kalsiyum Kanal Blokeri Kontrendikasyonu',
      content:
        'Majör yanık (> 24–48 sa), spinal kord yaralanması/inme/GBS/ALS (> 24–72 sa), uzun YBÜ immobilizasyonu, rabdomiyoliz/ezilme travması, musküler distrofiler (DMD/BMD), MH öyküsü ve akut hiperkalemide (> 5,5 veya EKG değişikliği) süksinilkolin KESİNLİKLE çekilmez; RSI için Roküronyum 1,2 mg/kg (+ Sugammadeks 16 mg/kg kurtarma) kullanılır. Malign Hipertermi krizinde hiperkalemi geliştiğinde Dantrolen + IV Kalsiyum + insülin-dekstroz yürütülür; ancak Dantrolen ile kalsiyum kanal blokeri (Verapamil/Diltiazem) ASLA birlikte verilmez (ağır hiperkalemi ve kardiyak kollaps!).',
    },
    {
      number: 5,
      title: 'Hipoventilasyondan Kaçın; Masif Transfüzyonda < 7 Günlük / Yıkanmış ES ve iCa²⁺ Koruması',
      content:
        'Hiperkapnik asidoz potasyumu hücre dışına iterek QRS genişlemesini hızlandırır; hipoventilasyondan kesinlikle kaçınılır ve akut krizde hafif kontrollü hiperventilasyon (PaCO₂ 30–35 mmHg) geçici şift desteği sağlar. Pediatrik/infant olgularda veya santral hattan hızlı masif transfüzyonda < 7 günlük taze veya yıkanmış ES istenir, ışınlanmış ES ışınlamadan hemen sonra kullanılır, eşlik eden sitrat hipokalsemisi (iCa²⁺ < 1,0 mmol/L aritmi eşiğini çökertir!) seri kan gazıyla izlenip IV Kalsiyumla düzeltilir.',
    },
    {
      number: 6,
      title: 'Sıvı Seçimi Nüansı (SMART / BEST-Fluids) ve Digoksin Toksisitesi + Hiperkalemi Yönetimi',
      content:
        'Böbrek nakli ve YBÜ RKÇ’leri (SMART, SALT-ED, BEST-Fluids) dengeli kristaloidlerin (K⁺ 4–5 mEq/L) %0,9 SF’ye göre daha fazla hiperkalemi yapmadığını, aksine %0,9 SF’nin hiperkloremik asidozla K⁺’yı hafif artırabildiğini göstermiştir; ancak akut ağır hiperkalemi krizinde (K⁺ > 6,5) veya primer adrenal krizde asit-baz ve potasyumsuz/dengeli seçim klinik bağlama göre yönetilir. Digoksin toksisitesi + hiperkalemide kesin tedavi Digoksin-Fab antikorudur; yaşamı tehdit eden QRS genişlemesi/sine-wave varsa IV Kalsiyum Glukonat 20–30 dk yavaş infüzyonla uygulanabilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Serum Potasyum (Perioperatif Hedef)',
      direction: 'down',
      target: 'Elektif ≤ 5,0–5,5 mEq/L (Normal EKG) · Krizde İlk 1–2 sa < 5,5–6,0',
      rationale:
        'Akut K⁺ > 5,5 mEq/L veya EKG değişikliği elektif cerrahide ertelenir; kronik SDBY’de normal EKG ile 5,1–5,5 bireyselleştirilip diyaliz zamanlaması optimize edilir.',
    },
    {
      parameter: 'İyonize Kalsiyum (iCa²⁺ — Membran Koruması)',
      direction: 'up',
      target: 'iCa²⁺ ≥ 1,15–1,25 mmol/L (Masif Transfüzyonda > 1,0 Şart!)',
      rationale:
        'Eşlik eden sitrat hipokalsemisi hiperkalemik aritmi eşiğini dramatik düşürür; IV Kalsiyum 1–3 dakikada kardiyak membranı stabilize eder.',
    },
    {
      parameter: 'Ventilasyon & Asit-Baz (EtCO₂ / pH)',
      direction: 'down',
      target: 'Hipoventilasyon ✕ · Akut Krizde PaCO₂ 30–35 mmHg · pH ≥ 7,35',
      rationale:
        'Hiperkapni ve metabolik asidoz potasyumu hücre dışına iter; kontrollü hafif hiperventilasyon şift tedavileri etki edene dek geçici K⁺ düşüşü sağlar.',
    },
    {
      parameter: 'Kan Şekeri (İnsülin-Dekstroz Sonrası 1–6. Saat)',
      direction: 'stable',
      target: '110–180 mg/dL (1., 2., 3., 4. ve 6. Saat Zorunlu KŞ!)',
      rationale:
        'KBY/ABH’de insülinin renal yıkımı bozulduğundan 2.–4. saatte sessiz ağır hipoglisemi gelişir; bu risk grubunda 5 Ü insülin + 25–50 g dekstroz seçilir.',
    },
    {
      parameter: 'Hemodiyaliz Banyosu & Post-HD Rebound',
      direction: 'avoid_swing',
      target: 'Diyalizat K⁺ 2,0 mEq/L (Ağırda 1,0–1,5; 0 mEq/L ✕) · 1–3 sa Sonra Kontrol',
      rationale:
        '0 mEq/L K⁺ banyosu ani transmembran gradientle VF/ani ölüm riskini artırır; HD bitiminden 1–3 saat sonra hücre içi geri çıkışla rebound yükselme izlenmelidir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (Akut Hiperkalemi > 5,5, EKG Değişikliği veya nAChR Up-Regülasyon Zemininde)',
        detail:
          'Majör yanık (> 24–48 sa), SCI/inme/GBS/ALS (> 24–72 sa), uzun YBÜ immobilizasyonu, rabdomiyoliz/ezilme, DMD/BMD, MH ve akut hiperkalemide saniyeler içinde +3–5 mEq/L pikle dirençli VF/asistoli yapar.',
        alternative: 'RSI için Roküronyum 1,2 mg/kg (+ gerekirse Sugammadeks 16 mg/kg).',
      },
      {
        agent: 'Postoperatif / Cerrahi / Şok Hastasında Anti-Potasyum® (CPS) ve Kayexalate® (SPS)',
        detail:
          'Etki başlangıcı 2–6+ saat olduğundan akut krizde etkisizdir; batın cerrahisi sonrası, ileus, obstrüksiyon, hipoperfüzyon/vazopresör kullanımı veya sorbitol eşliğinde transmural kolonik nekroz ve perforasyon yapar!',
        alternative: 'Akut krizde İnsülin-Dekstroz + Salbutamol + Furosemid/Acil HD; uygun kronik hastada SZC (Lokelma®) veya Patiromer.',
      },
      {
        agent: 'IV Kalsiyum ile Sodyum Bikarbonatın (NaHCO₃) Aynı Damar Yolundan Verilmesi',
        detail:
          'Kalsiyum ve bikarbonat aynı hatta temas ettiğinde çözünmeyen kalsiyum karbonat (CaCO₃) çökeltisi oluşturarak kateteri tıkar ve her iki ilacı da inaktive eder.',
        alternative: 'Ayrı damar yolları kullan veya aralarında hattı bol %0,9 SF ile yıka.',
      },
      {
        agent: 'Malign Hipertermi (Dantrolen) ile Birlikte Verapamil / Diltiazem',
        detail:
          'Dantrolen ile nondihidropiridin kalsiyum kanal blokerlerinin eş zamanlı kullanımı şiddetli hiperkalemi, ağır miyokard depresyonu ve dirençli kardiyak kollaps tetikler.',
        alternative: 'MH krizinde yalnızca Dantrolen + IV Kalsiyum + insülin-dekstroz; taşiaritmide gerektiğinde kısa etkili β-bloker (Esmolol) veya Amiodaron.',
      },
      {
        agent: 'Eski (> 14–21 Gün) veya Önceden Işınlanmış ES’nin Hızlı Santral Transfüzyonu',
        detail:
          'Süpernatant K⁺ düzeyi 30–60 mEq/L’ye ulaşır; özellikle pediatrik/infant olgularda ve sitrat hipokalsemisi eşliğinde koronerlere doğrudan ulaşıp saniyeler içinde asistoli yapar.',
        alternative: 'Masif/pediatrik transfüzyonda < 7 günlük taze veya yıkanmış ES, ışınlamadan hemen sonra transfüzyon, hızlı ısıtıcı ve seri iCa²⁺/K⁺ takibi.',
      },
    ],
    caution: [
      {
        agent: 'Standart 10 Ü Regüler İnsülin (KBY eGFR < 30, ABH, < 60 kg veya Bazal KŞ < 120’de)',
        detail:
          'Böbrek yetmezliğinde insülin klirensi bozulduğu için 10 Ü insülin 2.–4. saatte sessiz ağır nöroglikopenik hipoglisemi yapar.',
        alternative: '5 Ü Regüler İnsülin + 25–50 g Dekstroz uygula ve 1., 2., 3., 4., 6. saatlerde kapiller KŞ izle.',
      },
      {
        agent: 'Salbutamol Nebül (10–20 mg) — Akut Koroner İskemi / Taşiaritmi / β-Bloker Kullanımı',
        detail:
          'Hiperkalemi dozu (10–20 mg) taşikardi ve miyokard oksijen tüketimi artışı yaratabilir; non-selektif β-bloker kullananların %20–40’ında şift yanıtı azalır.',
        alternative: 'İnsülin-dekstrozla kombine et; koroner iskemide kalp hızını ve ST segmentini yakından izleyerek 10 mg ile başla.',
      },
      {
        agent: 'Sodyum Bikarbonat (%8,4 NaHCO₃) — Asidemisiz veya Hipervolemik Hastada',
        detail:
          'Metabolik asidemi (pH < 7,20) olmayan hastada NaHCO₃’nin akut K⁺ düşürücü etkisi minimaldir; aşırı kullanım sodyum yükü, akciğer ödemi, hipernatremi ve iyonize Ca²⁺ düşüşü yaratır.',
        alternative: 'Yalnızca eşlik eden ağır metabolik asidemide (pH < 7,20 veya HCO₃⁻ < 15–18) 50–100 mEq yavaş IV (ayrı hattan!) uygula.',
      },
      {
        agent: 'Hipoventilasyon, Derin Opioid Solunum Depresyonu ve Non-Depolarizan NMB',
        detail:
          'Hiperkapni K⁺’yı hücre dışına iter; ayrıca ağır hiperkalemide eşlik eden kas güçsüzlüğü ve asidoz NDNMB derlenmesini bozabilir.',
        alternative: 'Kontrollü ventilasyonla normokapni/hafif hipokapni, kantitatif TOF ≥ 0,95 ve Sugammadeks.',
      },
    ],
    preferred: [
      {
        agent: '%10 Kalsiyum Glukonat (10–30 mL Periferik) & %10 CaCl₂ (10 mL SVK / Arrest)',
        detail:
          'Hiperkalemik EKG değişikliğinde 1–3 dakikada kardiyak aksiyon potansiyeli eşiğini stabilize ederek VF/asistoliyi önleyen birinci basamak hayat kurtarıcıdır.',
      },
      {
        agent: 'Regüler İnsülin (5–10 Ü) + TR Dekstroz (%10 250 mL) + Salbutamol 10–20 mg Nebül',
        detail:
          'Na⁺/K⁺-ATPaz üzerinden additif şift sağlayarak 15–30 dakika içinde serum K⁺’yı −0,8 ila −1,5 mEq/L düşürür ve diyaliz/eliminasyon için kritik zaman kazandırır.',
      },
      {
        agent: 'Roküronyum (1,2 mg/kg RSI) + Sugammadeks (Gerektiğinde 16 mg/kg)',
        detail:
          'Serum potasyumunu yükseltmeden süksinilkoline eşdeğer hızlı entübasyon koşulları sağlar; tüm hiperkalemi ve up-regülasyon riskli hastalarda RSI’nin tartışmasız ilk seçeneğidir.',
      },
      {
        agent: 'Acil Hemodiyaliz (HD) / CRRT & Furosemid (İdrar Çıkışı Varsa)',
        detail:
          'Toplam vücut potasyum yükünü kalıcı olarak uzaklaştırır; hemodiyaliz ilk 1 saatte −1,0 ila −1,5 mEq/L (saatte 25–50 mEq klirens) ile en güçlü ve güvenilir yöntemdir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'ACEi, ARB, ARNI, Spironolakton, Eplerenon, Amilorid ve Aliskiren',
        action: 'hold',
        actionLabel: 'Hiperkalemide Kes / Ertele',
        timing: 'Preoperatif K⁺ > 5,5 veya ABH geliştiğinde derhal kesilir',
        rationale:
          'Aldosteron eksenini ve distal K⁺ sekresyonunu baskılar; akut hiperkalemi ve perioperatif ABH’de geçici olarak durdurulur.',
      },
      {
        drugClass: 'NSAİİ, TMP-SMX (Ko-trimoksazol), Kalsinörin İnhibitörleri (Takrolimus/Siklosporin) ve Heparin/LMWH',
        action: 'individualize',
        actionLabel: 'Gözden Geçir / Tetikleyiciyi Kes',
        timing: 'NSAİİ ve TMP-SMX hiperkalemide kesilir; heparin/takrolimus yakın izlenir',
        rationale:
          'TMP-SMX amilorid benzeri ENaC blokajı, heparin/LMWH ise adrenal aldosteron sentezi baskılanmasıyla (4–5 gün içinde) gizli hiperkalemi oluşturur!',
      },
      {
        drugClass: 'Non-Selektif β-Blokerler (Propranolol, Karvedilol, Labetalol)',
        action: 'individualize',
        actionLabel: 'Kardiyak Endikasyona Göre Sürdür (Salbutamol Yanıtı ↓)',
        timing: 'Ani kesilmez (rebound iskemi!), ancak şift direnci hesaba katılır',
        rationale:
          'β₂-blokaj hücre içine K⁺ girişini yavaşlatır ve salbutamol nebülün etkinliğini %20–40 oranında azaltabilir; bu hastalarda insülin-dekstroz ve HD ön plandadır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Hiperkalemi K⁺ > 5,5 mEq/L veya Herhangi Bir Düzeyde Hiperkalemik EKG Değişikliği',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele',
      detail:
        'İndüksiyon, hipoventilasyon, asidoz veya transfüzyonla dakikalar içinde sine-wave ve VF/asistoli riski yüksektir; altta yatan neden düzeltilip K⁺ ≤ 5,0–5,5 ve normal EKG sağlanmadan elektif vakaya alınmaz.',
    },
    {
      condition: 'Kronik SDBY / Hemodiyaliz Hastasında K⁺ 5,1–5,5 mEq/L (12-Derivasyon EKG Tamamen Normal)',
      decision: 'individualize',
      decisionLabel: 'Bireyselleştir · Diyaliz Zamanlamasını Optimize Et',
      detail:
        'Kronik SDBY hastaları hafif hiperkalemiyi daha iyi tolere eder; EKG tamamen normalse, süksinilkolin ve hipoventilasyondan kaçınılarak ve mümkünse ameliyat öncesi diyaliz planlanarak bireyselleştirilebilir (majör/kardiyak cerrahide < 5,0 hedeflenir).',
    },
    {
      condition: 'Şiddetli Hiperkalemi K⁺ ≥ 6,5 mEq/L, Anüri/ABH veya Refrakter Kriz',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahi Kontrendike · Önce Acil Stabilizasyon & HD',
      detail:
        'Yalnızca yaşam/organ kurtarıcı acil cerrahi (ör. bağırsak iskemisi, kompartman/amputasyon) zorunluysa eş zamanlı IV Kalsiyum + şift tedavisi (gerekirse intraoperatif CRRT/HD hazırlığı) altında ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Aciliyet, Hız & Tetikleyici Taraması: Akut yükselme (< 24–48 sa) kronik SDBY’ye kıyasla çok daha yüksek arrest riski taşır. Son diyaliz zamanı, idrar çıkışı (oligüri/anüri), rabdomiyoliz/ezilme, yanık, spinal kord yaralanması, masif transfüzyon, tümör lizis ve hiperkalemi yapan ilaçları (ACEi/ARB, spironolakton, TMP-SMX, NSAİİ, heparin/LMWH, takrolimus, KCl) sorgula.',
        'Süksinilkolin Risk Taraması: Yanık, nöromusküler hastalık, inme/SCI/GBS, uzun YBÜ yatışı ve ailede MH öyküsünü preoperatif dosyaya kırmızı uyarıyla işle.',
      ],
      diagnosticsAndLabs: [
        'Acil 12-Derivasyon EKG & Psödohiperkalemi Doğrulaması: Sivri T, PR uzaması, P kaybı, QRS > 120 ms, bradikardi/AV blok tara (EKG normalse ve hemoliz/trombositoz > 500.000/KLL şüphesi varsa heparinize tam kan gazı K⁺ ile doğrula — KLL’de elden taşı!). EKG değişikliği varsa doğrulama beklemeden IV Kalsiyum başla.',
        'Tam Elektrolit & Renal Panel: Direkt ISE kan gazı K⁺, pH/HCO₃⁻ (asidoz?), iCa²⁺ (hipokalsemi aritmiyi katlar!), kan şekeri (insülin-dekstroz öncesi bazal KŞ!), kreatinin/eGFR, CK/miyoglobin (rabdomiyoliz?) ve diyaliz hastasında son post-HD K⁺.',
      ],
      optimizationAndConsults: [
        'Diyaliz Zamanlaması & Preoperatif Stabilizasyon: Kronik HD hastalarında elektif majör cerrahi diyalizden sonraki 12–24 saat içinde (ancak hemen post-HD hipotansiyon/heparin ve 1–3 sa K⁺ rebound dönemi geçtikten sonra) planlanır. Acil cerrahi zorunluysa indüksiyon öncesi IV Kalsiyum + İnsülin-Dekstroz + 10–20 mg Salbutamol tamamlanır ve nefrologla acil HD/CRRT hattı hazırlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'RSI & Hava Yolu Stratejisi: Süksinilkolin kesinlikle kullanılmaz; RSI için Roküronyum 1,2 mg/kg (+ Sugammadeks) tercih edilir. Rejyonal anestezi (ör. AV fistül veya ekstremite cerrahisinde brakiyal pleksus bloğu) sistemik NMB ve ventilasyon dalgalanmalarını azalttığı için uygunsa avantajlıdır (ancak üremik koagülopati/heparin ve LAST eşiği kontrol edilir).',
      ],
      monitoringAndAccess: [
        'Sürekli 5-Derivasyon EKG + Defibrilatör / Pacing Pedleri: T dalga amplitüdü ve QRS genişliği sürekli izlenir; K⁺ ≥ 6,0 mEq/L, EKG değişikliği veya reperfüzyon/masif transfüzyon riskinde defibrilatör (eksternal pacing özellikli) hazır tutulur.',
        'İnvaziv Arteriyel Kateter & SVK: Ağır hiperkalemi, acil cerrahi, masif transfüzyon, karaciğer/aort reperfüzyonu veya %10 CaCl₂/CRRT gereksiniminde arteriyel kateter (her 30–60 dk direkt ISE K⁺, pH, iCa²⁺, KŞ!) ve geniş lümenli santral venöz erişim şarttır.',
      ],
      airwayManagement: [
        'Hipoventilasyon & Hiperkapni Yasağı: İndüksiyon/entübasyon sırasında uzamış apne ve hiperkapni pH’yı düşürerek K⁺’yı saniyeler içinde yükseltir; etkin preoksijenasyon, Roküronyum 1,2 mg/kg ile hızlı ilk-geçiş entübasyon ve entübasyon sonrası hemen kontrollü ventilasyon sağlanır.',
      ],
      inductionAndMaintenance: [
        'Hemodinamik & İlaç Koruması: Asidoz ve hiperkalemi miyokard kontraktilitesini baskıladığından indüksiyon ajanları titre edilir; potasyum içeren tüm infüzyonlar kesilir. MH bulgusu (yükselen EtCO₂, rijidite, taşikardi) eşlik ediyorsa anında volatil ajanlar kesilip Dantrolen + IV Kalsiyum + insülin-dekstroz başlatılır (Verapamil/Diltiazem ✕!).',
      ],
      ventilationFluidPosition: [
        'Ventilasyon Hedefi: Hipoventilasyon kesinlikle yasaktır; akut hiperkalemi krizinde geçici şift desteği için hafif kontrollü hiperventilasyon (PaCO₂ 30–35 mmHg) uygulanabilir.',
        'Sıvı ve Transfüzyon Güvenliği: Sıvı seçiminde SMART/BEST-Fluids verileri dengeli kristaloidlerin hiperkalemiyi artırmadığını gösterse de ağır akut hiperkalemi krizinde (K⁺ > 6,5) potasyumsuz izotonik/asit-baz dengesi birlikte yönetilir. Masif veya pediatrik transfüzyonda < 7 günlük taze/yıkanmış ES, hızlı kan ısıtıcı, seri iCa²⁺ ve çekili hazır IV Kalsiyum zorunludur; turnike/aort/karaciğer reperfüzyonu öncesi AKG + IV Kalsiyum hazır tutulur.',
      ],
      emergenceAndExtubation: [
        'Ekstübasyon Öncesi Güvenlik Kontrolü: Derlenme sırasında hipoventilasyon (opioid/rezidüel blok kaynaklı hiperkapni!) dakikalar içinde K⁺’yı yeniden yükselterek ekstübasyon sonrası ani arrest yapabilir! Kantitatif TOF ≥ 0,95 (Sugammadeks), tam uyanıklık, normal PaCO₂, kontrol kan gazı K⁺/KŞ ve stabil QRS doğrulanmadan ekstübasyon yapılmaz.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'YBÜ / Sürekli EKG Telemetrisi & 6 Saatlik KŞ İzlemi: İntraoperatif hiperkalemi krizi geçiren, insülin-dekstroz alan, K⁺ > 5,5 mEq/L seyreden veya acil HD/CRRT gereken tüm hastalar telemetri/YBÜ’de izlenir. İnsülin-dekstroz sonrası 1., 2., 3., 4. ve 6. saatlerde kapiller KŞ zorunludur (KBY’de 2.–4. saat sessiz hipoglisemi!).',
      ],
      analgesiaStrategy: [
        'Renal & Solunum Dostu Analjezi: NSAİİ’ler kesinlikle kullanılmaz (renal K⁺ atılımını ve GFR’yi bozar!); aşırı opioid sedasyonuyla hiperkapnik asidoz yaratmamak için rejyonal blok ve parasetamol ön planda tutulur.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Rebound Hiperkalemi İzlemi: İnsülin-dekstroz ve salbutamolün şift etkisi 2–4 saatte, hemodiyalizin akut düşüşü ise 1–3 saatte hücre içi K⁺ geri çıkışıyla rebound gösterebilir — seri K⁺ kontrolü şarttır.',
        'GI Bağlayıcı Yasağı & İlaç Gözden Geçirme: Postoperatif dönemde Anti-Potasyum® (CPS) / Kayexalate® (SPS) kolonik nekroz riski nedeniyle verilmez; ACEi/ARB, spironolakton, TMP-SMX ve heparin/LMWH gereksinimi böbrek fonksiyonuna göre yeniden düzenlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hyperkalemia-3step-matrix',
      title: '3 Basamaklı Hiperkalemi Acil Tedavi Matrisi (Stabilizasyon → Şift → Eliminasyon)',
      badge: 'Acil Doz Matrisi',
      tone: 'rose',
      items: [
        'ADIM 1 — Membran Stabilizasyonu (1–3 dk Etki · Süre 30–60 dk · ΔK = 0): %10 Kalsiyum Glukonat 10–30 mL (1–3 g, 10 mL = 93 mg elementel Ca²⁺, periferik güvenli, 2–5 dk IV) VEYA SVK/arrestte %10 CaCl₂ 10 mL (1 g = 272 mg elementel Ca²⁺, 3× güçlü!). 5–10 dk’da EKG düzelmezse tekrarla; NaHCO₃ ile AYNI HATTAN ASLA VERME!',
        'ADIM 2 — Hücre İçi Şift (15–30 dk Etki · Süre 2–4 sa · ΔK −0,8 ila −1,5): Regüler İnsülin 10 Ü + 25 g Dekstroz (KBY [eGFR < 30], ABH, < 60 kg veya KŞ < 120 → 5 Ü İnsülin + 25–50 g Dekstroz! TR stok: %10 250 mL, %20 125 mL [geniş/SVK], %30 85 mL [SVK]; KŞ ≥ 250 ise ek dekstroz gerekmez; 1–6. sa KŞ takibi!) + Salbutamol 10–20 mg nebül (4–8 adet 2,5 mg flakon, 10–15 dk’da) + yalnız ağır metabolik asidemide (pH < 7,20) %8,4 NaHCO₃ 50–100 mEq yavaş IV.',
        'ADIM 3 — Kalıcı Eliminasyon: İdrar çıkışı varsa Furosemid 40–80 mg IV (hipovolemide önce volüm doldur); anüri/refrakter/EKG instabilitesi/rabdomiyolizde Acil Hemodiyaliz (ilk 1 saatte −1,0 ila −1,5 mEq/L; banyo 2,0 mEq/L [0 mEq/L ✕!]; 1–3 sa sonra rebound kontrolü) veya CRRT. Postoperatif/şok/ileus hastasında Anti-Potasyum® (CPS)/SPS YASAK (kolonik nekroz!).',
      ],
      note: 'Hızlı doz, TR dekstroz hacmi ve eGFR’ye göre 5 Ü / 10 Ü insülin hesabı için aşağıdaki Potasyum Hesaplayıcısı ve İnteraktif İnfografik kısayollarını kullanabilirsiniz.',
    },
    {
      id: 'hyperkalemia-sux-transfusion-fluids',
      title: 'Süksinilkolin Yasak Listesi, Banka Kanı "Kardiyoplejisi" & SMART/BEST-Fluids Kanıtı',
      badge: 'Ameliyathane',
      tone: 'indigo',
      items: [
        'Süksinilkolin Mutlak Yasak Listesi (nAChR Up-Regülasyonu = +3–5 mEq/L Ani Pik): Majör yanık (> 24–48 sa), spinal kord yaralanması/inme/GBS/ALS (> 24–72 sa), uzun YBÜ immobilizasyonu ve kritik hastalık nöromiyopatisi, rabdomiyoliz/ezilme travması, musküler distrofiler (DMD/BMD), MH öyküsü ve akut hiperkalemi (> 5,5 veya EKG değişikliği) → RSI’da Roküronyum 1,2 mg/kg (+ Sugammadeks)!',
        'Masif Transfüzyon & Pediatrik Banka Kanı: Eski (> 14–21 gün) veya önceden ışınlanmış ES süpernatantında K⁺ 30–60 mEq/L’ye ulaşır; soğuk eski ES’nin hızlı santral infüzyonu + sitrat hipokalsemisi koronerlere doğrudan ulaşıp saniyeler içinde asistoli yapar (< 7 günlük taze veya yıkanmış ES + seri iCa²⁺!).',
        'Sıvı Seçimi (SMART · SALT-ED · BEST-Fluids): Büyük RKÇ’ler dengeli kristaloidlerin (K⁺ 4–5 mEq/L) %0,9 SF’ye göre daha fazla hiperkalemi yapmadığını — aksine %0,9 SF’nin hiperkloremik asidozla K⁺’yı hafif artırabildiğini — göstermiştir; ağır akut hiperkalemi krizinde (K⁺ > 6,5) ise asidoz ve böbrek fonksiyonu birlikte değerlendirilir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Hiperkalemik Aritmi / Sine-Wave / Kardiyak Arrest Krizi',
    subtitle:
      'Süksinilkolin, masif eski ES transfüzyonu, turnike/aort reperfüzyonu, MH veya anürik SDBY’de saniyeler içinde gelişen geniş QRS / VF / asistoli yönetimi',
    triggers: [
      'Up-regülasyon riskli veya hiperkalemik hastada süksinilkolin uygulanması',
      'Eski (> 14–21 gün) / önceden ışınlanmış ES’nin hızlı santral veya pediatrik masif transfüzyonu',
      'Aort/karaciğer reperfüzyonu, ekstremite turnike çözülmesi, Malign Hipertermi (MH) krizi veya hipoventilasyon/asidoz',
    ],
    recognition: [
      'EKG / Monitör: Aniden sivrileşen yüksek çadır T dalgaları, P dalgasının silinmesi, hızla genişleyen QRS (> 120 ms), sine-wave paterni, ani derin bradikardi/tam AV blok, dirençli VF veya asistoli',
      'Kan Gazı / Klinik: Direkt ISE K⁺ ≥ 6,5 mEq/L (veya bazalden ani +2–5 mEq/L sıçrama), sıklıkla eşlik eden iCa²⁺ < 1,0 mmol/L ve pH < 7,20 (MH’de ayrıca hızla yükselen EtCO₂ ve rijidite)',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİYİ DURDUR + DERHAL IV KALSİYUM: Tüm potasyum kaynaklarını ve şüpheli eski ES transfüzyonunu anında kes, nabızsızsa yüksek kaliteli KPR + defibrilasyon başlat! Saniyeler içinde %10 CaCl₂ 10 mL (SVK/arrest) VEYA %10 Kalsiyum Glukonat 20–30 mL (periferik) 2–5 dk IV ver (5 dk’da QRS daralmazsa tekrarla)!',
      '2. ÇOKLU ŞİFT + HİPERVENTİLASYON: Eş zamanlı Regüler İnsülin 5–10 Ü (KBY’de 5 Ü!) + 25 g Dekstroz IV + endotrakeal tüp içi/nebül Salbutamol 10–20 mg + kontrollü hafif hiperventilasyon (PaCO₂ 30–35 mmHg) başlat; pH < 7,20 ise AYRI HATTAN %8,4 NaHCO₃ 50–100 mEq yavaş IV ekle!',
      '3. MH DIŞLAMA & KESİN ELİMİNASYON (HD / E-KPR): Yükselen EtCO₂/rijidite varsa derhal volatil ajanları kapatıp Dantrolen 2,5 mg/kg IV (Verapamil/Diltiazem ✕!) başlat! Dirençli hiperkalemik arrestte KPR’yi erken sonlandırma — acil Hemodiyaliz / CRRT veya E-KPR (ECMO) ile K⁺ temizlenene dek dolaşımı sürdür!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Anestezi Acilleri: Malign Aritmiler & Hiperkalemik Arrest Protokolünü Aç',
  },
  quickChecklist: [
    '12-derivasyon EKG (sivri T, P kaybı, QRS > 120 ms, AV blok) çekildi; normal EKG’de trombositoz/KLL/hemoliz psödohiperkalemisi heparinize kan gazıyla dışlandı',
    'Elektif erteleme eşiği kontrol edildi (akut > 5,5 veya herhangi bir EKG değişikliği = ertele; stabil kronik SDBY 5,1–5,5 normal EKG = diyaliz zamanlamasını optimize et)',
    'Süksinilkolin kesinlikle dışlandı; RSI için Roküronyum 1,2 mg/kg (+ Sugammadeks) ve masif/pediatrik transfüzyonda < 7 günlük taze/yıkanmış ES hazırlandı',
    'Acil kriz seti çekili hazır: %10 Kalsiyum Glukonat / CaCl₂ (NaHCO₃ ile ayrı hat!), Regüler İnsülin (KBY’de 5 Ü!) + TR Dekstroz, Salbutamol 10–20 mg nebül',
    'İntraoperatif hipoventilasyon engellendi (krizde PaCO₂ 30–35 mmHg), seri direkt ISE K⁺/iCa²⁺/pH planlandı ve ekstübasyon öncesi kantitatif TOF ≥ 0,95 doğrulandı',
    'İnsülin-dekstroz sonrası 1., 2., 3., 4. ve 6. saat kapiller KŞ + post-HD 1–3. saat rebound K⁺ izlemi planlandı; postoperatif CPS/SPS (kolon nekrozu!) yasaklandı',
  ],
  contextualLinks: [
    {
      label: 'Potasyum Bozuklukları İnteraktif İnfografik (Hiperkalemi / Hipokalemi · EKG · Vakalar)',
      href: '#infografik=potassium-disorders-icu',
      badge: 'İnfografik',
    },
    {
      label: 'Potasyum Hesaplayıcısı & Hiperkalemi Acil Protokolü (Ca²⁺ · 5/10 Ü İnsülin · TR Dekstroz)',
      href: '#tedavi=potassium',
      badge: 'Hesaplayıcı',
    },
    {
      label: 'Hipokalemi (Zıt Potasyum Spektrumu · Rebound Hiperkalemi & ROMK Kilidi)',
      href: '#arac=comorbidities&sub=hypokalemia',
      badge: 'Renal',
    },
    {
      label: 'Malign Aritmiler Kriz Protokolü (Hiperkalemik Sine-Wave · VF / Asistoli)',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil',
    },
    {
      label: 'Malign Hipertermi Acil Protokolü (Ani Hiperkalemi · Dantrolen & Verapamil Yasağı)',
      href: '#arac=emergencies&sub=mh',
      badge: 'Acil',
    },
    {
      label: 'Adrenal Kriz Protokolü (Primer Adrenal Yetmezlik Hiperkalemisi & Sıvı Yönetimi)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil',
    },
    {
      label: 'Yatak Başı AKG & Elektrolit Analizi (Direkt ISE K⁺ · iCa²⁺ · Asit-Baz)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Spinal Kord Yaralanması (Süksinilkolin nAChR Up-Regülasyon Yasağı)',
      href: '#arac=comorbidities&sub=spinal-cord-injury',
      badge: 'Nöro',
    },
    {
      label: 'Duchenne Musküler Distrofi (Anestezi İlişkili Rabdomiyoliz & Hiperkalemik Arrest)',
      href: '#arac=comorbidities&sub=duchenne-muscular-dystrophy',
      badge: 'Öksüz',
    },
    {
      label: 'Roküronyum Protokolü (Hiperkalemide Süksinilkolin Yerine 1,2 mg/kg RSI)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (16 mg/kg Kurtarma & Hiperkapnisiz Tam Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid Protokolü (İdrar Çıkışı Olan Hiperkalemide Renal Eliminasyon)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
    {
      label: 'Sodyum Bikarbonat Protokolü (Yalnız Ağır Asidemide pH < 7,20 · Kalsiyumla Ayrı Hat!)',
      href: '#tedavi=sodium-bicarbonate',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Clase CM, Carrero JJ, Ellison DH, et al. Potassium homeostasis and management of dyskalemia in kidney diseases: conclusions from a Kidney Disease: Improving Global Outcomes (KDIGO) Controversies Conference. Kidney Int. 2020;97(1):42–61.',
      type: 'guideline',
      note: 'KDIGO hiperkalemi şiddet sınıflaması, EKG-odaklı acil IV Kalsiyum, KBY’de 5 Ü insülinle hipoglisemi koruması, 2,0 mEq/L HD banyosu ve GI bağlayıcı güvenlik profili.',
    },
    {
      citation:
        'Alfonzo A, Harrison A, Baines R, et al. Clinical Practice Guidelines: Treatment of Acute Hyperkalaemia in Adults (UK Kidney Association / Resuscitation Council UK). 2020–2023 & Lott C, et al. ERC Guidelines 2021: Cardiac arrest in special circumstances.',
      type: 'guideline',
      note: '3 basamaklı akut hiperkalemi algoritması (stabilizasyon, insülin-dekstroz + 10–20 mg salbutamol şift, eliminasyon/acil HD) ve hiperkalemik arrestte E-KPR/diyaliz ilkeleri.',
    },
    {
      citation:
        'Collins MG, Fahim MA, Pascoe EM, et al. Balanced crystalloid solution versus saline in deceased donor kidney transplantation (BEST-Fluids): a pragmatic, double-blind, randomised, controlled trial. Lancet. 2023;402(10396):105–117 & Semler MW, et al. SMART Trial. N Engl J Med. 2018;378(9):829–839.',
      type: 'trial',
      note: 'Dengeli kristaloidlerin %0,9 SF’ye kıyasla hiperkalemi riskini artırmadığını, aksine hiperkloremik asidoz ve gecikmiş greft fonksiyonunu azalttığını gösteren dönüm noktası RKÇ’ler.',
    },
    {
      citation:
        'Martyn JAJ, Richtsfeld M. Succinylcholine-induced hyperkalemia in acquired pathologic states: etiologic factors and molecular mechanisms. Anesthesiology. 2006;104(1):158–169 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'Ekstrajunksiyonel nAChR up-regülasyonu, süksinilkolin mutlak yasak listesi, perioperatif erteleme eşikleri ve masif transfüzyon banka kanı hiperkalemisi.',
    },
  ],
};
