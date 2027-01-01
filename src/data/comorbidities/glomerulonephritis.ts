import { ComorbidityDefinition } from '../../types/comorbidities';

export const glomerulonephritis: ComorbidityDefinition = {
  id: 'glomerulonephritis',
  name: 'Glomerülonefrit (Akut / Kronik Nefritik Sendrom, IgA Nefropatisi & Hızlı İlerleyen RPGN)',
  englishName: 'Glomerulonephritis (Nephritic Syndrome & RPGN)',
  shortCode: 'Glomerülonefrit · RPGN & TPE',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['kardiyovaskuler', 'romatolojik_immunolojik'],
  aliases: [
    'Glomerulonephritis',
    'Glomerülonefrit',
    'Nefritik Sendrom',
    'Nephritic Syndrome',
    'RPGN',
    'Hızlı İlerleyen Glomerülonefrit',
    'Kresentik Glomerülonefrit',
    'IgA Nefropatisi',
    'Post-Streptokokal Glomerülonefrit',
    'PSGN',
    'Lupus Nefriti',
    'ANCA Vaskülit',
    'Plazmaferez',
    'TPE',
    'Siklofosfamid',
  ],
  tags: [
    {
      label: 'Akut Nefritik Triad: Ani Ağır Hipertansiyon · Tuz-Su Tutulumu (Akciğer Ödemi!) · Oligürik ABH / Hematüri',
      tone: 'rose',
    },
    {
      label: 'Plazmaferez (TPE) & Siklofosfamid: Psödokolinesteraz ↓ (Süksinilkolin Uzar!) · Fibrinojen ↓ (Nöroaksiyel ✕!)',
      tone: 'amber',
    },
    {
      label: 'Aktif Nefritik Alevlenme / RPGN = Elektif ERTELE! · Pulse Steroidde HPA Stres Dozu · NSAİİ & HES ✕',
      tone: 'indigo',
    },
    {
      label: 'Organ-Bağımsız Ajanlar (Remifentanil · Sisatrakuryum) · K⁺ / Asidoz İzlemi · KDIGO 2021',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'KDIGO 2021 Glomerular Diseases · ASFA Apheresis · Stoelting’s 8e',
  summary:
    'Glomerüler kapiller inflamasyonla hematüri, oligürik ABH, ani sodyum-su retansiyonu ve şiddetli volüm-bağımlı hipertansiyona yol açan glomerülonefritler (akut nefritik sendrom, IgA nefropatisi, lupus nefriti ve hızlı ilerleyen kresentik RPGN); perioperatif flaş akciğer ödemi, hipertansif ensefalopati, hiperkalemi ve immünosupresyon/plazmaferez komplikasyonlarıyla yüksek anestezi riski taşır. Anestezi güvenliği; aktif nefritik alevlenme veya RPGN’de elektif cerrahinin ertelenmesine, agresif kan basıncı ve volüm kontrolüne, plazmaferez/siklofosfamid kaynaklı psödokolinesteraz ve koagülasyon faktörü düşüşlerinin doğrulanmasına, HPA stres steroidine ve NSAİİ/HES yasağına dayanır.',
  redFlagBanner: {
    title: 'Glomerülonefrit ve RPGN’de 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Aktif nefritik alevlenme ve RPGN’de elektif cerrahi KESİN ERTELEME: Ani hipertansiyon (ensefalopati/PRES riski!), tuz-su tutulumuyla flaş akciğer ödemi ve hızla bozulan GFR (oligürik ABH) zemininde elektif cerrahi kontrendikedir; kan basıncı, volüm ve böbrek fonksiyonları stabilize olmadan ameliyata alınmaz. 2) Plazmaferez (TPE) ve Siklofosfamid tuzağı (psödokolinesteraz ve koagülasyon!): Terapötik plazmaferez hem plazma psödokolinesterazını hem de fibrinojen ve pıhtılaşma faktörlerini keskin biçimde düşürür; ayrıca Siklofosfamid plazma psödokolinesterazını doğrudan inhibe eder → Süksinilkolin ve Mivakuryum etkisi saatlerce uzayabilir (Sisatrakuryum/Roküronyum seç!), nöroaksiyel blok veya majör cerrahi öncesi mutlaka PT/aPTT ve fibrinojen (> 150–200 mg/dL) doğrulanır ve TPE sitrat hipokalsemisi (iCa²⁺) kontrol edilir. 3) Nefritik hipertansiyon ve volüm yükü yönetimi: Nefritik hipertansiyon esasen tuz-su retansiyonuna bağlıdır — aşırı kristaloid yüklemesi saniyeler içinde akciğer ödemi tetikler; tedavide sıkı sıvı kısıtlaması, kıvrım diüretiği (Furosemid) ve titre IV vazodilatör (Nikardipin, Labetalol, Esmolol — laringoskopide hipertansif piki baskıla!) kullanılır. 4) Pulse steroid (HPA), ağır immünosupresyon ve sistemik vaskülit taraması: RPGN/lupus nefriti/ANCA vaskülitinde yüksek doz pulse Metilprednizolon, Siklofosfamid, Rituksimab veya CNI kullanılır → perioperatif HPA stres doz Hidrokortizon (50–100 mg IV), katı asepsi (fırsatçı enfeksiyon/lökopeni!) ve gizli pulmoner hemoraji/perikardit taraması zorunludur. 5) NSAİİ/HES yasağı ve organ-bağımsız farmakoloji: NSAİİ’ler (akut ABH ve hiperkalemi!) ve HES kolloidleri kesinlikle yasaktır; GFR düşmüşse Remifentanil/Fentanil (Morfin/Meperidin ✕), Sisatrakuryum/Atrakuryum (Hofmann) ve K⁺ > 5,5’te Süksinilkolin yasağı uygulanır.',
  },
  cockpitHighlights: [
    {
      label: 'Nefritik Kriz Triadı',
      value: 'Ağır HT · Akciğer Ödemi · ABH',
      detail: 'Tuz-su tutulumu → sıvı kısıtlaması + IV Furosemid + titre Nikardipin/Labetalol · Aktif fazda elektif ERTELE!',
      tone: 'rose',
    },
    {
      label: 'Plazmaferez (TPE) & Siklo',
      value: 'Psödokolinesteraz & Fibrinojen ↓',
      detail: 'Süksinilkolin/Mivakuryum uzar! Nöroaksiyel öncesi PT/aPTT/Fibrinojen + direkt iCa²⁺ (TPE sitratı!) doğrula!',
      tone: 'amber',
    },
    {
      label: 'İmmünosupresyon & HPA',
      value: 'Stres Steroidi · Katı Asepsi',
      detail: 'Pulse Metilprednizolon / Rituksimab / Siklofosfamid → HPA Hidrokortizon + lökopeni & pulmoner-renal tarama!',
      tone: 'indigo',
    },
    {
      label: 'Renal İlaç Güvenliği',
      value: 'NSAİİ & HES ✕ · Organ-Bağımsız',
      detail: 'Remifentanil/Fentanil · Sisatrakuryum · Morfin/Meperidin/LMWH (< 30) ✕ · K⁺ > 5,5’te Süksinilkolin ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Nefritik vs Nefrotik Farkı & Akut Volüm-Bağımlı Hipertansiyon: Nefrotik sendromda ağır proteinüri/hipoalbüminemi ve tromboz ön plandayken, akut nefritik sendromda glomerüler inflamasyon (endokapiller proliferasyon/kresent oluşumu) GFR’yi aniden düşürür, distal sodyum-su geri emilimi artar ve hızla intravasküler hipervolemi, şiddetli hipertansiyon (hipertansif ensefalopati/PRES/nöbet!), flaş akciğer ödemi, dismorfik hematüri/eritrosit silendirleri ve hiperkalemik metabolik asidoz gelişir.',
    'Hızlı İlerleyen Glomerülonefrit (RPGN) 3 İmmünopatolojik Tipi: Günler-haftalar içinde böbrek fonksiyonunu %50+ kaybettiren kresentik RPGN üç ana gruba ayrılır: (1) Tip 1 — Anti-GBM (Goodpasture sendromu — pulmoner hemoraji!), (2) Tip 2 — İmmün Kompleks (Lupus nefriti, IgA nefropatisi, enfeksiyon sonrası/endokardit GN, kriyoglobulinemi), (3) Tip 3 — Pauci-immün (ANCA ilişkili vaskülitler — GPA/MPA; subglottik stenoz ve alveoler hemoraji eşlik edebilir!).',
    'Terapötik Plazmaferez (TPE) & Siklofosfamid Anestezi Etkileri: RPGN tedavisinde sık uygulanan plazmaferez (özellikle albümin replasmanlı TPE) plazma psödokolinesterazını %50–70 oranında azaltarak Süksinilkolin ve Mivakuryum etkisini belirgin uzatır; aynı zamanda fibrinojen ve Faktör II/V/VII/X düzeylerini düşürerek 24–48 saat süren kanama diyatezi oluşturur ve sitrat antikoagülasyonuyla akut iyonize hipokalsemi (iCa²⁺ ↓) yapar. Siklofosfamid ise hem psödokolinesterazı doğrudan inhibe eder hem de kemik iliği baskılanması (lökopeni/trombositopeni), SIADH hiponatremisi ve hemorajik sistit yapar.',
    'Sistemik Tutulum & Akut-Kronik Böbrek Kırılganlığı: Lupus nefriti veya ANCA vaskülitine bağlı glomerülonefritlerde eşlik eden perikardit/miyokardit, pulmoner hemoraji, üst hava yolu ülserasyonu/subglottik stenoz (GPA), sekonder antifosfolipid sendromu (tromboz!) ve kronik steroid/CNI toksisitesi perioperatif riski katlar.',
  ],
  severityClassification: {
    title: 'Glomerülonefrit Klinik Evrelemesi ve Perioperatif Karar Matrisi',
    rows: [
      {
        stage: 'Evre 1 — Remisyon / Stabil Kronik GN (ör. Stabil IgA Nefropatisi · eGFR ≥ 60)',
        criteria:
          'Kan basıncı kontrol altında, ödem/akciğer ödemi yok, kreatinin stabil, hafif mikroskopik hematüri/proteinüri.',
        anestheticImplication:
          'İLERLENEBİLİR. OAB ≥ 65–70, NSAİİ/HES yasağı, kronik steroid varsa HPA stres dozu ve standart renal koruma ile yönetilir.',
      },
      {
        stage: 'Evre 2 — Akut Nefritik Sendrom (PSGN · Enfeksiyon İlişkili GN · Aktif IgA Alevlenmesi)',
        criteria:
          'Ani hipertansiyon, periorbital/yaygın ödem, oligüri, yükselen kreatinin, hiperkalemi veya pulmoner konjesyon.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ KESİN ERTELE! Önce sıvı kısıtlaması + IV Furosemid + hipertansiyon kontrolü; acil cerrahide arteriyel kateter, kısıtlı sıvı ve organ-bağımsız ajanlar.',
      },
      {
        stage: 'Evre 3 — Hızlı İlerleyen Glomerülonefrit (RPGN / Lupus / ANCA — Aktif İmmünosupresyon / TPE)',
        criteria:
          'Hızla bozulan GFR (Evre 2–3 ABH), pulse Metilprednizolon, Siklofosfamid/Rituksimab, aktif plazmaferez (TPE) veya diyaliz.',
        anestheticImplication:
          'ELEKTİF CERRAHİ KONTRENDİKE! Acilde TPE sonrası PT/aPTT/Fibrinojen & iCa²⁺ doğrula, Süksinilkolin/Mivakuryum ✕, HPA stres steroidi ve gizli pulmoner hemoraji taraması!',
      },
      {
        stage: 'Evre 4 — Son Dönem Kronik GN (KBH Evre 4–5 / SDBY)',
        criteria:
          'Kalıcı ileri eGFR kaybı, anemi, AV fistül veya diyaliz bağımlılığı.',
        anestheticImplication:
          'KBH / SDBY PROTOKOLÜ! AV fistül koruması, HD’den 12–24 sa penceresi, Remifentanil/Fentanil + Sisatrakuryum ve sıkı K⁺/sıvı yönetimi.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Aktif Nefritik Hipertansiyon & Volüm Yükünde Elektif Cerrahiyi Ertele — Laringoskopi Pikini Baskıla!',
      content:
        'Akut nefritik sendromda hipertansiyon ani ve şiddetlidir; yetersiz kontrolle yapılan anestezi indüksiyonu ve laringoskopi hipertansif ensefalopati (PRES), intrakraniyal kanama veya ani flaş akciğer ödemi tetikler. Elektif cerrahi mutlaka ertelenir; acil cerrahide indüksiyon öncesi arteriyel kateter yerleştirilir, sıvı sıkı kısıtlanır (gerekirse IV Furosemid), laringoskopide Esmolol/Labetalol/Nikardipin ve Remifentanil ile sempatik pik tamamen baskılanır.',
    },
    {
      number: 2,
      title: 'Plazmaferez (TPE) & Siklofosfamid Kuralı: Psödokolinesteraz ↓ · Fibrinojen ↓ · Sitrat ↓iCa²⁺!',
      content:
        'Son 48–72 saat içinde plazmaferez (TPE) geçirmiş veya Siklofosfamid kullanan hastada plazma psödokolinesteraz aktivitesi belirgin düşer — Süksinilkolin ve Mivakuryum saatlerce süren apne yapabileceğinden Sisatrakuryum/Atrakuryum veya Roküronyum seçilir. Ayrıca albümin replasmanlı TPE sonrası fibrinojen (< 150 mg/dL!) ve pıhtılaşma faktörleri tükendiğinden nöroaksiyel blok veya cerrahi öncesi mutlaka PT/aPTT, fibrinojen ve direkt kan gazı iCa²⁺ doğrulanır (aktif kanama/acil cerrahide TDP replasmanlı TPE veya kriyopresipitat gerekir!).',
    },
    {
      number: 3,
      title: 'Pulse Steroidde HPA Stres Dozu, Enfeksiyon Koruması & Sistemik Vaskülit Taraması',
      content:
        'RPGN/lupus/ANCA hastaları yüksek doz pulse Metilprednizolon, Siklofosfamid, MMF, Rituksimab veya CNI altındadır: orta-majör cerrahide IV Hidrokortizon 50–100 mg stres dozu uygulanır, lökopeni/trombositopeni taranır ve katı asepsi sağlanır. ANCA vasküliti (GPA) varsa subglottik stenoz (küçük ETT!), lupus varsa perikardit/antifosfolipid trombozu ve Anti-GBM varsa diffüz alveoler hemoraji (DAH) mutlaka preoperatif sorgulanır.',
    },
    {
      number: 4,
      title: 'NSAİİ & HES Kesin Yasağı; Böbrek Fonksiyonuna Göre Organ-Bağımsız Anestezik Seçimi',
      content:
        'Aktif veya kronik tüm glomerülonefritlerde NSAİİ’ler ve HES kolloidleri akut böbrek hasarını ve hiperkalemiyi hızlandırdığından kesinlikle yasaktır. eGFR < 45–60 olan hastalarda Morfin (M6G), Meperidin (normeperidin) ve eGFR < 30’da LMWH yerine Remifentanil/Fentanil, Sisatrakuryum/Atrakuryum, Parasetamol ve UFH kullanılır; kantitatif TOF ≥ 0,95 doğrulanır.',
    },
    {
      number: 5,
      title: 'Siklofosfamid SIADH Hiponatremisi & İlaç Kaynaklı K⁺ / Asidoz İzlemi',
      content:
        'Yüksek doz IV Siklofosfamid doğrudan distal tübülde su geri emilimini artırarak (SIADH benzeri) ağır akut hiponatremi tetikleyebilir — perioperatif hipotonik sıvılardan kesinlikle kaçınılır ve direkt ISE kan gazında Na⁺, K⁺, iCa²⁺ ve pH birlikte izlenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & Laringoskopi Kontrolü',
      direction: 'down',
      target: 'SKB < 140–160 · OAB 70–90 mmHg (Hipertansif Pik & Hipotansiyon ✕)',
      rationale:
        'Ani nefritik hipertansiyon ensefalopati/PRES ve akciğer ödemi yaparken, aşırı düşüş (OAB < 65) glomerüler iskemiyi derinleştirir.',
    },
    {
      parameter: 'Sıvı Dengesi & Volüm Yükü',
      direction: 'avoid_swing',
      target: 'Sıkı Sıvı Kısıtlaması (Nefritik Ödemde Dengeli Kristaloid · HES ✕)',
      rationale:
        'Nefritik sendromda primer tuz-su tutulumu nedeniyle fazla kristaloid hızla flaş akciğer ödemine yol açar.',
    },
    {
      parameter: 'Plazmaferez Sonrası Koagülasyon & iCa²⁺',
      direction: 'up',
      target: 'Fibrinojen ≥ 150–200 mg/dL · Normal PT/aPTT · iCa²⁺ ≥ 1,10 mmol/L',
      rationale:
        'Albümin replasmanlı TPE fibrinojeni, koagülasyon faktörlerini ve sitrat yoluyla iCa²⁺’yı hızla düşürür.',
    },
    {
      parameter: 'Elektrolitler & Asit-Baz',
      direction: 'stable',
      target: 'K⁺ < 5,5 mEq/L · Na⁺ ≥ 130 (Siklofosfamid SIADH!) · pH ≥ 7,30',
      rationale:
        'Oligürik GN hızla hiperkalemi ve asidoza, Siklofosfamid ise akut hiponatremiye eğilim yaratır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NSAİİ’ler (İbuprofen, Diklofenak, Ketorolak, COX-2) ve HES Kolloidleri',
        detail:
          'İnflamasyonlu glomerüllerde afferent vazokonstriksiyonla ani GFR çöküşü, hiperkalemi ve tuz-su retansiyonu/akciğer ödemi yaratır.',
        alternative: 'Parasetamol, uygun koagülasyonda rejyonal blok ve Remifentanil/Fentanil.',
      },
      {
        agent: 'Plazmaferez (TPE) veya Siklofosfamid Alan Hastada Süksinilkolin & Mivakuryum',
        detail:
          'Hem TPE hem Siklofosfamid plazma psödokolinesteraz düzeyini belirgin düşürür (uzamış apne!); ayrıca oligürik hiperkalemide (K⁺ > 5,5) Süksinilkolin fatal arrest yapar.',
        alternative: 'Sisatrakuryum/Atrakuryum (Hofmann) veya RSI’da Roküronyum 1,2 mg/kg (+ Sugammadeks).',
      },
      {
        agent: 'TPE Sonrası Koagülasyon / Fibrinojen Doğrulanmadan Nöroaksiyel Blokaj',
        detail:
          'Plazmaferez sonrası azalan fibrinojen/faktörler ve üremik trombosit disfonksiyonu epidural hematom riskini artırır.',
        alternative: 'PT/aPTT, fibrinojen ve trombosit doğrulanmadan nöroaksiyel yapma; şüphede genel anestezi veya yüzeyel periferik blok.',
      },
      {
        agent: 'Oligürik Nefritik Alevlenmede Morfin, Meperidin ve Hipotonik Sıvılar',
        detail:
          'Morfin (M6G) ve Meperidin (normeperidin) ABH’de birikir; hipotonik sıvılar Siklofosfamid/ADH zemininde ağır akut hiponatremi ve akciğer ödemi yapar.',
        alternative: 'Remifentanil/Fentanil ve kısıtlı dengeli kristaloid.',
      },
    ],
    caution: [
      {
        agent: 'Siklofosfamid, Rituksimab, CNI ve Yüksek Doz Steroidler',
        detail:
          'Lökopeni/trombositopeni, fırsatçı enfeksiyon, HPA baskılanması, Siklosporin–NDNMB uzaması ve Siklofosfamid hemorajik sistiti/SIADH riski taşır.',
        alternative: 'Preop tam kan sayımı, katı asepsi, HPA stres steroidi ve kantitatif TOF ≥ 0,95.',
      },
      {
        agent: 'ACEi / ARB (Kronik Antiproteinürik Kullanım)',
        detail:
          'Aktif oligürik ABH veya majör cerrahide hipotansiyonla birlikte GFR’yi düşürüp hiperkalemiyi ağırlaştırabilir.',
        alternative: 'Akut alevlenmede veya majör cerrahi sabahında kes; indüksiyonda titre Esmolol/Nikardipin kullan.',
      },
    ],
    preferred: [
      {
        agent: 'Remifentanil / Fentanil + Sisatrakuryum / Atrakuryum + Parasetamol',
        detail:
          'Böbrek fonksiyonundan ve plazma psödokolinesteraz düzeyinden bağımsız güvenli anestezi sağlar.',
      },
      {
        agent: 'IV Furosemid + Titre IV Antihipertansifler (Nikardipin, Labetalol, Esmolol)',
        detail:
          'Nefritik volüm yükü ve akut hipertansif pikleri kontrollü biçimde baskılar.',
      },
      {
        agent: 'Hidrokortizon (HPA Stres Dozu) & TDP / Kriyopresipitat (TPE Sonrası Kanamada)',
        detail:
          'Pulse/kronik steroidde adrenal krizi önler; TPE sonrası hipofibrinojenemik kanamayı hızla düzeltir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kortikosteroidler (Pulse Metilprednizolon / Oral Prednizolon)',
        action: 'stress_dose',
        actionLabel: 'Devam Et + HPA Stres Dozu Uygula',
        timing: 'Ameliyat sabahı alınır + orta/majör cerrahide indüksiyonda IV Hidrokortizon 50–100 mg',
        rationale:
          'HPA baskılanmasına bağlı intraoperatif dirençli hipotansiyonu önler.',
      },
      {
        drugClass: 'CNI (Takrolimus / Siklosporin), MMF & Azatiyoprin',
        action: 'continue',
        actionLabel: 'Ameliyat Sabahı Devam Et (Siklofosfamid/Rituksimab Zamanlamasını Koordine Et)',
        timing: 'Günlük idame immünosupresifler sürdürülür; sitotoksik ajanlarda tam kan sayımı kontrol edilir',
        rationale:
          'Ani kesim RPGN alevlenmesi yapar; lökopeni/trombositopeni ve Siklosporin–NMB etkileşimi izlenir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Nefritik Alevlenme / RPGN (Kontrolsüz HT > 180/110, Akciğer Ödemi, Hızla Yükselen Kreatinin, Aktif TPE veya K⁺ > 5,5)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele',
      detail:
        'Hipertansif ensefalopati, flaş akciğer ödemi, TPE koagülopatisi ve akut SDBY progresyonu riski çok yüksektir; remisyon ve biyokimyasal stabilite sağlanana dek ertelenir.',
    },
    {
      condition: 'Stabil Kronik GN / Remisyon (KB Kontrollü · Ödem Yok · Bazal SCr ve K⁺ Stabil)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (NSAİİ ✕ · HPA Steroid · Renal Koruma)',
      detail:
        'Standart renal koruma, HPA stres steroidi ve sıkı kan basıncı/sıvı kontrolüyle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Nefritik Aktivite & Sistemik Tutulum Taraması: Etiyolojiyi (PSGN, IgA, lupus, ANCA/GPA, Anti-GBM), kan basıncı seyrini, ortopne/ödemi, hemoptizi/dispneyi (pulmoner-renal sendrom!), nörolojik bulguları (baş ağrısı/görme değişikliği = PRES!) ve son plazmaferez (TPE) / Siklofosfamid tarihini sorgula.',
      ],
      diagnosticsAndLabs: [
        'Renal, Elektrolit, Koagülasyon & Göğüs Paneli: Kreatinin/eGFR trendi, BUN, K⁺, Na⁺ (Siklofosfamid SIADH!), direkt iCa²⁺ (TPE sitratı!), tam kan sayımı (anemi/lökopeni/trombositopeni), TPE geçirdiyse zorunlu PT/aPTT + fibrinojen, idrar tahlili, 12-derivasyon EKG ve akciğer grafisi (pulmoner ödem / alveoler infiltrat!).',
      ],
      optimizationAndConsults: [
        'Preoperatif Stabilizasyon: Acil cerrahi zorunluysa ameliyat öncesi hipertansiyonu IV Nikardipin/Labetalol ile kontrollü indir, volüm yükünde IV Furosemid (anürikse acil HD/ultrafiltrasyon) uygula, TPE sonrası fibrinojen < 150 ise kriyopresipitat/TDP ile düzelt.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hemodinami & Koagülasyon-Güvenli Genel Anestezi: Aktif nefritik alevlenme, TPE koagülopatisi veya ağır hipertansiyonda arteriyel monitörizasyonlu genel anestezi (Remifentanil/Fentanil + Sisatrakuryum/Atrakuryum) tercih edilir; remisyonda ve normal koagülasyonda rejyonal blok güvenlidir.',
      ],
      monitoringAndAccess: [
        'İnvaziv Arteriyel Kateter, 5-Derivasyon EKG & Foley: Aktif GN/RPGN veya kontrolsüz HT’de anlık kan basıncı + seri AKG (K⁺, pH, iCa²⁺, Na⁺, Hb) için arteriyel kateter, saatlik idrar için Foley sonda ve kantitatif TOF monitörizasyonu şarttır.',
      ],
      airwayManagement: [
        'Laringoskopi Piki & Vaskülit Hava Yolu: Hipertansif piki önlemek için yeterli indüksiyon derinliği + Remifentanil/Esmolol uygulanır; ANCA/GPA öyküsü varsa subglottik stenoz açısından küçük ETT ve videolaringoskopi hazır bulundurulur.',
      ],
      inductionAndMaintenance: [
        'HPA Stres Steroidi & Psödokolinesteraz Koruması: Pulse/kronik steroid alanlara IV Hidrokortizon 50–100 mg verilir; TPE/Siklofosfamid öyküsünde Süksinilkolin ve Mivakuryum kullanılmaz.',
      ],
      ventilationFluidPosition: [
        'Sıkı Sıvı Kısıtlaması & Normokapni: Nefritik ödemli hastada aşırı kristaloid yüklemesinden (flaş akciğer ödemi!) ve hipotonik sıvılardan (Siklofosfamid SIADH!) kaçınılır; normokapniyle hiperkalemi ve KİB/PRES artışı önlenir.',
      ],
      emergenceAndExtubation: [
        'Yumuşak Hipertansiyonsuz Ekstübasyon: Ekstübasyonda ani tansiyon sıçramasını ve akciğer ödemini önlemek için kısa etkili β-bloker/Remifentanil desteği, kantitatif TOF ≥ 0,95 ve stabil oksijenasyon doğrulanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'YBÜ / Telemetri İzlemi: Aktif nefritik HT, RPGN, oligüri, TPE sonrası kanama riski veya pulmoner konjesyonu olan hastalar YBÜ’de saatlik idrar, kan basıncı, seri K⁺/kreatinin ve solunum takibiyle izlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ Kesin Yasak: Parasetamol, koagülasyon uygunsa rejyonal/fasyal plan blokları ve Remifentanil/Fentanil kullanılır; ağrı kaynaklı hipertansiyon önlenir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'İmmünosupresyon & Enfeksiyon Takibi: Günlük CNI/MMF/steroid rejimi nefrolojiyle aksatmadan sürdürülür; ateş, yeni hemoptizi veya ani oligüri gelişiminde acil nefroloji/YBÜ değerlendirmesi yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'gn-tpe-cyclophosphamide-anesthesia',
      title: 'Plazmaferez (TPE) & Siklofosfamid Geçiren Hastada 4 Kritik Anestezi Kontrolü',
      badge: 'TPE & İmmün',
      tone: 'amber',
      items: [
        '1. Psödokolinesteraz Kaybı: Hem albüminli TPE hem Siklofosfamid plazma psödokolinesterazını düşürür → Süksinilkolin ve Mivakuryum uzamış apne yapar (Sisatrakuryum/Atrakuryum veya Roküronyum seç!).',
        '2. Koagülopati & Hipofibrinojenemi: Albüminli TPE sonrası fibrinojen ve faktörler %50–70 düşer → cerrahi/nöroaksiyel öncesi mutlaka PT/aPTT + fibrinojen (hedef ≥ 150–200 mg/dL) bak; kanama riskinde TDP’li TPE veya kriyopresipitat kullan.',
        '3. TPE Sitrat Hipokalsemisi: Aferes sırasında verilen sitrat doğrudan iCa²⁺’yı düşürür → kan gazı iCa²⁺ kontrol et ve gerekirse ayrı hattan IV Kalsiyum ver.',
        '4. İlaç Klirensi & SIADH: Ameliyat öncesi verilen yüksek proteine bağlı antibiyotikler/antihipertansifler TPE ile kandan temizlenebilir (doz zamanlamasını TPE sonrasına al!); yüksek doz Siklofosfamid ise SIADH hiponatremisi yapar.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Nefritik Hipertansif Kriz (PRES / Akciğer Ödemi) & TPE Sonrası Kanama',
    subtitle:
      'Kontrolsüz volüm-bağımlı hipertansiyon, flaş pulmoner ödem, nöbet veya hipofibrinojenemik cerrahi kanama yönetimi',
    triggers: [
      'Aktif nefritik sendromda laringoskopi/ağrı veya aşırı kristaloid yüklemesi',
      'Albümin replasmanlı TPE sonrası fibrinojen < 100–150 mg/dL iken cerrahi girişim',
    ],
    recognition: [
      'Hipertansif / Volüm Krizi: KB > 180–200/110–120 mmHg, ani desatürasyon ve pembe köpüklü sekresyon (flaş akciğer ödemi), baş ağrısı/görme kaybı/nöbet (PRES)',
      'TPE Kanaması: Cerrahi sahada yaygın sızıntı, uzamış PT/aPTT ve düşük fibrinojen (< 150 mg/dL)',
    ],
    immediateSteps: [
      '1. HİPERTANSİF KRİZ / FLAŞ AKCİĞER ÖDEMİNDE: Tüm IV sıvıları derhal kes, başı yükselt, %100 O₂ + yüksek PEEP/NIV başlat! Titre IV Nikardipin veya Labetalol (+ akciğer ödeminde IV Nitrogliserin) ile OAB’yi ilk 1 saatte kontrollü %15–25 indir (ani çökertme — glomerüler iskemi!) ve yüksek doz IV Furosemid (40–160 mg) uygula; anürikse acil HD/ultrafiltrasyon çağır!',
      '2. PRES / HİPERTANSİF NÖBETTE: Hava yolunu koru, IV benzodiazepin (Midazolam/Lorazepam) ile nöbeti durdur ve kan basıncını hızla güvenli banda çek!',
      '3. TPE SONRASI KANAMADA: Derhal fibrinojen, PT/aPTT ve iCa²⁺ gönder; fibrinojen < 150–200 mg/dL ise Kriyopresipitat veya Fibrinojen konsantresi + uzamış PT/aPTT’de TDP ver, üremik bileşen varsa dDAVP 0,3 mcg/kg IV ekle!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=pulmonary-edema',
    portalEmergencyLabel: 'Akut Akciğer Ödemi Yönetim Protokolünü Aç',
  },
  quickChecklist: [
    'Nefritik aktivite (KB, ödem/akciğer ödemi, kreatinin trendi) ve sistemik vaskülit/pulmoner hemoraji (Anti-GBM, GPA, Lupus) tarandı',
    'Aktif nefritik alevlenme veya RPGN’de elektif cerrahi ertelendi',
    'Son 72 sa TPE veya Siklofosfamid varsa Süksinilkolin/Mivakuryum dışlandı; PT/aPTT, fibrinojen ve direkt iCa²⁺ doğrulandı',
    'Pulse/kronik steroidde HPA stres doz IV Hidrokortizon (50–100 mg) hazırlandı; NSAİİ ve HES kesinlikle dışlandı',
    'Sıkı sıvı kısıtlaması, laringoskopide antihipertansif pik kontrolü (Esmolol/Nikardipin) ve organ-bağımsız ajanlar (Remifentanil/Sisatrakuryum) planlandı',
    'Kantitatif TOF ≥ 0,95, normokapni ve postoperatif saatlik idrar/KB/K⁺/Na⁺ (Siklofosfamid SIADH!) izlemi kuruldu',
  ],
  contextualLinks: [
    {
      label: 'Goodpasture Sendromu — Anti-GBM (ORPHA:375 · Pulmoner-Renal Kriz & TDP’li TPE)',
      href: '#arac=comorbidities&sub=goodpasture-syndrome',
      badge: 'Öksüz',
    },
    {
      label: 'Nefrotik Sendrom (Zıt Glomerüler Tablo · Hipoalbüminemi & AT-III Trombozu)',
      href: '#arac=comorbidities&sub=nephrotic-syndrome',
      badge: 'Renal',
    },
    {
      label: 'Akut Böbrek Hasarı — ABH (KDIGO Koruma Paketi · AEIOU & CRRT)',
      href: '#arac=comorbidities&sub=acute-kidney-injury',
      badge: 'Renal',
    },
    {
      label: 'Kronik Böbrek Hastalığı (KBH) & SDBY / Diyaliz (AVF & Organ-Bağımsız İlaçlar)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'Granülomatoz Polianjiit — GPA (ANCA Vaskülit · Subglottik Stenoz & Alveoler Hemoraji)',
      href: '#arac=comorbidities&sub=granulomatosis-with-polyangiitis',
      badge: 'Öksüz',
    },
    {
      label: 'Akut Akciğer Ödemi (Nefritik Volüm Yükü · PEEP & Nitrogliserin/Furosemid)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Solunum',
    },
    {
      label: 'Hipertansiyon (Nefritik Hipertansif Kriz & Laringoskopi Pik Koruması)',
      href: '#arac=comorbidities&sub=hypertension',
      badge: 'Kardiyak',
    },
    {
      label: 'Adrenal Kriz Protokolü (Pulse/Kronik Steroidde HPA Stres Dozu)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil',
    },
    {
      label: 'Hidrokortizon Protokolü (Perioperatif HPA Stres Steroidi)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid Protokolü (Nefritik Tuz-Su Tutulumu & Hipertansiyon Yönetimi)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol Protokolü (Laringoskopi & Ekstübasyon Hipertansif Pik Kontrolü)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'İbuprofen / NSAİİ Protokolü (Glomerülonefritte Akut ABH Kesin Yasağı)',
      href: '#tedavi=ibuprofen',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases. Kidney Int. 2021;100(4S):S1–S276.',
      type: 'guideline',
      note: 'IgA nefropatisi, lupus nefriti, ANCA-vaskülit ve kresentik RPGN immünosupresyon, plazmaferez ve kan basıncı yönetimi.',
    },
    {
      citation:
        'Connelly-Smith L, Alquist CR, Aqui NA, et al. Guidelines on the Use of Therapeutic Apheresis in Clinical Practice (ASFA 9th Special Issue). J Clin Apher. 2023;38(2):77–278.',
      type: 'guideline',
      note: 'RPGN’de terapötik plazmaferez (TPE) endikasyonları, fibrinojen/koagülasyon faktörü tükenmesi, psödokolinesteraz azalması ve sitrat hipokalsemisi güvenliği.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Renal Disease (Glomerulonephritis) & Miller’s Anesthesia (9th Ed.).',
      type: 'textbook',
      note: 'Nefritik hipertansiyon ve flaş akciğer ödemi kontrolü, Siklofosfamid psödokolinesteraz inhibisyonu/SIADH, HPA stres steroidi ve organ-bağımsız anestezik farmakoloji.',
    },
  ],
};
