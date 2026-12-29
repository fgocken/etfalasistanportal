import { ComorbidityDefinition } from '../../types/comorbidities';

export const sturgeWeberSyndrome: ComorbidityDefinition = {
  id: 'sturge-weber-syndrome',
  name: 'Sturge-Weber Sendromu — SWS / Ensefalotrigeminal Anjiyomatozis (Hava Yolu Anjiyomu, Glokom/GİB, Stroke-Like Atak & Lazer)',
  englishName:
    'Sturge-Weber Syndrome (SWS — ORPHA:3205 / Encephalotrigeminal Angiomatosis, GNAQ) — Oral/Laryngeal Airway Angiomas (Nasal ETT Ban), Glaucoma & Choroidal Hemangioma (IOP/Expulsive Hemorrhage), Leptomeningeal Venous Stasis & Stroke-Like Episodes, Aspirin/AED Continuation, Glaucoma Drop Toxicity & Laser Airway Fire Safety',
  shortCode: 'Sturge-Weber (SWS)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:3205',
  aliases: [
    'Sturge-Weber Sendromu',
    'Sturge-Weber Syndrome',
    'SWS',
    'Ensefalotrigeminal Anjiyomatozis',
    'ORPHA:3205',
    'GNAQ',
    'Porto Şarabı Lekesi',
    'Leptomeningeal Anjiyom',
    'Koroidal Hemanjiyom',
  ],
  tags: [
    { label: 'ORPHA:3205 · Oral/Faringeal/Laringeal Anjiyom (Kanama!): Nazal ETT & Sert Aspirasyon MUTLAK ✕!', tone: 'rose' },
    { label: 'Glokom & Koroidal Hemanjiyom: GİB Piki, Öksürük, Süksinilkolin & Ketamin ✕ (Ekspulsif Kanama!)', tone: 'amber' },
    { label: 'Leptomeningeal Venöz Staz: Hipotansiyon / Dehidratasyon / Ateş = Stroke-Like Atak · Aspirin & AED Devam!', tone: 'indigo' },
    { label: 'Glokom Damla Toksisitesi (Timolol / Brimonidin) · Santral Hipotiroidi · PDL Lazer Yangın Koruması · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'OrphanAnesthesia (ORPHA:3205) · 2021–2025 SWS Consensus · Stoelting’s 8e',
  summary:
    'Sturge-Weber Sendromu (SWS — ORPHA:3205; ensefalotrigeminal anjiyomatozis), somatik mozaik GNAQ (R183Q) mutasyonuyla gelişen ve klasik olarak (1) trigeminal (özellikle V1 alın/göz kapağı) yüzde porto şarabı lekesi, (2) ipsilateral leptomeningeal venöz anjiyom (%75–90 epilepsi + “stroke-like” inme benzeri ataklar + kontralateral hemiparezi) ve (3) ipsilateral glokom + koroidal hemanjiyom (%30–70) triadıyla seyreden nadir bir nörokutanöz sendromdur. (Pediatrik glokom/EUA ve hemisferektomi epilepsi cerrahisinin kendi prosedür protokolleri portalın Prosedürler modülündedir.) Tekrarlayan yüz lazeri (PDL), diş/KBB, oftalmik, genel veya obstetrik cerrahiye gelen SWS hastasında altı anestezi kuralı hayati önem taşır: (1) Hava yolu anjiyomları (özellikle V2/V3 dudak-damak-dil-larenks tutulumunda!): Mukozal hemanjiyomlar dokunmakla durmayan kanama yapar → nazik oral video laringoskopi, NAZAL ENTÜBASYON / NG / SERT ASPİRASYON MUTLAK ✕; (2) Glokom & koroidal hemanjiyom: Öksürük, HT piki, Süksinilkolin, Ketamin, baş aşağı Trendelenburg ve yüz maskesi göz basısı GİB’i fırlatarak ekspulsif koroidal kanama/körlük yapar; ayrıca topikal Timolol (bradikardi/bronkospazm) ve Brimonidin (< 2 yaş santral apne!) toksisiteleri sorgulanır; (3) Leptomeningeal venöz staz koruması: Hipotansiyon, dehidratasyon, ateş ve hipokapni (< 35) stroke-like inme ataklarını; hipertansif pik ve hiperkapni (> 45) ise KİB/anjiyom kanamasını tetikler → preop kısa açlık + izotonik övolemi + kesin normokapni (PaCO₂ 35–40); (4) Kronik düşük doz Aspirin (stroke-like profilaksisi!) ve antiepileptikler kesilmez (TOF!; hemiparezide Süksinilkolin ✕); (5) KİBAS/geniş leptomeningeal anjiyomda spinal anestezi ✕; santral hipotiroidi (%10–25) taranır; (6) Yüz PDL lazer işlemlerinde düşük FiO₂ (≤ %30) ile hava yolu yangını ve korneal kalkan koruması şarttır.',
  redFlagBanner: {
    title: 'STURGE-WEBER SENDROMU (ORPHA:3205) 5 MUTLAK ANESTEZİ TUZAĞI — HAVA YOLU ANJİYOM KANAMASI, GLOKOM / EKSPULSİF KOROİDAL HEMORAJİ, VENÖZ STAZ STROKE-LIKE ATAK, GLOKOM DAMLA TOKSİSİTESİ VE LAZER YANGINI',
    message:
      '1) HAVA YOLU ANJİYOMLARI (V2/V3 TUTULUMU!): DUDAK, DAMAK, DİL, FARENKS VE LARENKSTEKİ HEMANJİYOMLAR EN UFAK TRAVMADA DURDURULAMAYAN KANAMA YAPAR → NAZAL ENTÜBASYON, NAZOGASTRİK SONDA, SERT ORAL AİRWAY VE AGRESİF ASPİRASYON MUTLAK ✕ (NAZİK ORAL VİDEO LARİNGOSKOPİ!). 2) GLOKOM & KOROİDAL HEMANJİYOM (GİB KORUMASI!): SÜKSİNİLKOLİN, KETAMİN, ÖKSÜRÜK, HT PİKİ, TRENDELENBURG VE MASKE GÖZ BASISI MUTLAK ✕ (EKSPULSİF KOROİDAL KANAMA / KÖRLÜK!). 3) VENÖZ STAZ & STROKE-LIKE ATAK: UZUN AÇLIK/DEHİDRATASYON, HİPOTANSİYON, ATEŞ VE HİPOKAPNİ (< 35) VENÖZ MİKROTROMBOZ VE İNME BENZERİ HEMİPAREZİ TETİKLER → PREOP İZOTONİK HİDRASYON, ASPİRİN & AED DEVAM, KESİN NORMOKAPNİ (PaCO₂ 35–40)! 4) GLOKOM DAMLALARI & SANTRAL HİPOTİROİDİ: TİMOLOL (BRADİKARDİ / BRONKOSPAZM!), BRİMONİDİN (< 2 YAŞ SANTRAL APNE!), ASETAZOLAMİD (ASİDOZ/K⁺ ↓) & SERBEST T4 TARA! 5) PDL YÜZ LAZERİNDE FiO₂ ≤ %30 (HAVA YOLU YANGINI ✕!) & HEMİPAREZİDE SÜKSİNİLKOLİN ✕!',
  },
  cockpitHighlights: [
    {
      label: 'Hava Yolu Anjiyom Koruması',
      value: 'Nazal ETT ✕ · Nazik VL',
      detail: 'V2/V3 dudak-damak-larenks anjiyomları şiddetli kanar! Sert airway/aspirasyon ✕, yumuşak küçük kaflı ETT hazırla.',
      tone: 'rose',
    },
    {
      label: 'Glokom & Koroidal Hemanjiyom',
      value: 'GİB Piki, Sch & Ketamin ✕',
      detail: 'Öksürüksüz indüksiyon/ekstübasyon + sıfır göz basısı! Topikal Timolol/Brimonidin/Asetazolamid yan etkilerini tara!',
      tone: 'amber',
    },
    {
      label: 'Venöz Staz & Stroke-Like Atak',
      value: 'Övolemi · PaCO₂ 35–40 · ASA',
      detail: 'Hipotansiyon/dehidratasyon/ateş inme benzeri atak yapar! Düşük doz Aspirin & AED kesilmez (TOF!); baş 15–30° yukarı.',
      tone: 'indigo',
    },
    {
      label: 'Lazer Güvenliği & Hipotiroidi',
      value: 'FiO₂ ≤ %30 · sT4/TSH Tara',
      detail: 'Yüz PDL lazerde düşük FiO₂ (yangın ✕) + korneal kalkan! Santral hipotiroidi (~%10–25) unutulmaz; KİBAS’ta spinal ✕.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Somatik Mozaik GNAQ (R183Q) Mutasyonu & Klasik Triad (Roach Tip I–III): Kalıtsal değil, erken embriyogenezde gelişen somatik mozaik mutasyondur (Tip I: yüz + beyin ± glokom; Tip II: yüz + glokom, beyin yok; Tip III: yalnızca beyin, yüz lekesi yok!). Yüzde özellikle V1 (alın/üst göz kapağı) tutulumu beyin ve göz tutulumu için en güçlü belirteçtir.',
    'Leptomeningeal Venöz Anjiyom, Kronik Venöz Staz & “Stroke-Like” Ataklar: Normal kortikal drenaj venleri gelişmediğinden leptomeningeal kılcal-venöz ağda kan yavaşlar; kronik hipoksi, kortikal atrofi ve “tramvay rayı” kalsifikasyonları gelişir. Dehidratasyon, hipotansiyon, ateş, hipoksi veya nöbet sırasında bu venöz ağda mikrotromboz oluşarak saatler-günler süren geçici veya kalıcı hemiparezi (“stroke-like” atak!) tetiklenir.',
    'Hava Yolu Mukozal Anjiyomları & Oftalmik Glokom / Koroidal Hemanjiyom: V2/V3 dermatomlu olgularda dudak, gingiva, sert/yumuşak damak, dil, farinks ve supraglottik/subglottik mukozada anjiyomlar ve yumuşak doku hipertrofisi bulunur. Gözde ise artmış episkleral venöz basınç dirençli konjenital/juvenil glokoma (buftalmos), diffüz koroidal hemanjiyom ise GİB veya KB dalgalanmasında ekspulsif suprakoroidal kanamaya yol açar.',
    'Endokrin & İlaç Etkileşimleri: Hipotalamo-hipofizer dolaşım etkilenmesiyle santral hipotiroidi (%10–25) ve büyüme hormonu eksikliği sık görülür (yalnızca TSH bakmak santral hipotiroidiyi atlar — serbest T4 şart!). Ayrıca kronik çoklu AED (enzim indüksiyonu → NMB direnci), düşük doz Aspirin ve glokom damlalarının (Timolol, Brimonidin, Asetazolamid) sistemik etkileri anesteziyi doğrudan belirler.',
  ],
  severityClassification: {
    title: 'Sturge-Weber Sendromu Klinik Fenotipleri ve Perioperatif Risk Triyajı',
    rows: [
      {
        stage: 'Fenotip 1 — Roach Tip II (İzole Yüz Porto Şarabı Lekesi ± Glokom · Beyin MRG Normal)',
        criteria:
          'Leptomeningeal anjiyom ve epilepsi yok; ancak V2/V3 hava yolu mukozal anjiyomu ve/veya glokom-koroidal hemanjiyom mevcut.',
        anestheticImplication:
          'Ana odak: nazik oral hava yolu (nazal ETT ✕!), GİB koruması (Sch/Ketamin/öksürük ✕), glokom damla toksisitesi taraması ve PDL lazerde hava yolu yangın güvenliği (FiO₂ ≤ %30)!',
      },
      {
        stage: 'Fenotip 2 — Roach Tip I (Klasik Triad: Yüz + Leptomeningeal Anjiyom + Epilepsi ± Glokom)',
        criteria:
          'Dirençli fokal nöbetler, stroke-like atak öyküsü, kontralateral hemiparezi, düşük doz Aspirin + çoklu AED kullanımı.',
        anestheticImplication:
          'Preop kısa açlık + izotonik IV hidrasyon, Aspirin & AED devam, kesin PaCO₂ 35–40, bazal MAP %95–110, Propofol TIVA, TOF monitörizasyonu, hemiparezide Sch ✕, GİB & hava yolu koruması!',
      },
      {
        stage: 'Fenotip 3 — Bilateral Leptomeningeal Tutulum, Yakın Stroke-Like Atak veya Dirençli Status Epileptikus',
        criteria:
          'İki hemisferde yaygın venöz staz, sık nöbetler, gelişimsel gecikme, ağır hemiparezi veya yakın (< 4–6 hafta) stroke-like atak.',
        anestheticImplication:
          'ELEKTİF NON-ACİL CERRAHİLERİ STABİLİZASYONA KADAR ERTELE! Acil/gerekli girişimde invaziv arter hattı, derin nöbet koruması (Propofol TIVA + IV AED hazır), aktif normotermi ve post-op Pediatrik/Nöro-YBÜ!',
      },
      {
        stage: 'Fenotip 4 — Tekrarlayan Yüz PDL Lazer / EUA (Glokom Muayenesi) Prosedürleri',
        criteria:
          'Pediatrik/erişkin hastada seri lazer tedavisi veya anestezi altında göz içi basınç ölçümü.',
        anestheticImplication:
          'PDL lazerde: alkolsüz hazırlık, korneal göz kalkanı, düşük FiO₂ (≤ %30) ile kaflı ETT/LMA (yangın ✕!). EUA’da: Sevofluran/Propofol GİB’i %20–30 düşürdüğünden oftalmologla erken tonometri zamanlaması!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Hava Yolu Anjiyom Güvenliği — Nazal ETT, NG & Sert Aspirasyon MUTLAK ✕ (Nazik Video Laringoskopi!)',
      content:
        'Özellikle V2/V3 dudak, damak, dil ve yanak tutulumu olan SWS hastalarında orofaringeal/laringeal anjiyomlar kolayca yırtılıp durdurulamayan hava yolu kanamasına yol açar! Yüz asimetrisi maske ventilasyonunu zorlaştırabilir → atravmatik oral video laringoskopi, iyi kayganlaştırılmış/daha küçük kaflı ETT, nazal yol/NG yasağı ve yumuşak kateterle görerek nazik aspirasyon şarttır!',
    },
    {
      number: 2,
      title: 'Glokom & Koroidal Hemanjiyom Koruması — GİB Piki, Öksürük, Süksinilkolin, Ketamin & Göz Basısı MUTLAK ✕!',
      content:
        'Artmış episkleral venöz basınç ve koroidal hemanjiyom nedeniyle entübasyon/ekstübasyonda öksürük, hipertansif pik, Trendelenburg pozisyonu, Süksinilkolin, Ketamin veya yüz maskesinin göze basısı GİB’i fırlatarak ekspulsif koroidal kanama ve kalıcı körlük yapar! Baş 15–30° yukarıda, Propofol TIVA + Remifentanil + IV Lidokainle pürüzsüz indüksiyon/ekstübasyon ve güçlü PONV koruması zorunludur!',
    },
    {
      number: 3,
      title: 'Leptomeningeal Venöz Staz & Stroke-Like Atak Önleme: Övolemi, Normotermi & Kesin Normokapni (PaCO₂ 35–40)!',
      content:
        'Dehidratasyon, hipotansiyon, ateş (> 37,5 °C), hipoksi ve hipokapni (< 35) leptomeningeal venöz stazı derinleştirerek saatler içinde stroke-like hemiparezi ve nöbet tetikler; hiperkapni (> 45) ve aşırı HT piki ise venöz konjesyon/KİB ve GİB artışı yapar! Kısa açlık + preop izotonik IV hidrasyon, bazal MAP koruması, aktif normotermi ve kesin PaCO₂ 35–40 mmHg temeldir.',
    },
    {
      number: 4,
      title: 'Düşük Doz Aspirin & Antiepileptikler Kesilmez — Enzim İndüksiyonunda TOF Zorunlu, Hemiparezide Sch ✕!',
      content:
        'Venöz mikrotromboz ve stroke-like atak profilaksisi için kullanılan düşük doz Aspirin (3–5 mg/kg/gün) ve tüm antiepileptikler ameliyat sabahı kesintisiz sürdürülür! Karbamazepin/Fenitoin/Okskarbazepin kullananlarda non-depolarizan direnci nedeniyle kantitatif TOF şarttır; kontralateral hemiparezisi olan hastada Süksinilkolin hem hiperkalemik arrest hem GİB artışı nedeniyle MUTLAK ✕!',
    },
    {
      number: 5,
      title: 'Glokom Göz Damlalarının Sistemik Toksisitesi & Santral Hipotiroidi (%10–25) Taraması!',
      content:
        'Bebek ve çocuklarda topikal Timolol sistemik emilimle ağır bradikardi, bronkospazm ve hipoglisemi; Brimonidin (< 2 yaş KESİN YASAK!) santral apne, hipotansiyon ve koma; Asetazolamid ise hiperkloremik metabolik asidoz ve hipokalemi yapar! Ayrıca SWS’de santral hipotiroidi sık olduğundan preop TSH + SERBEST T4 kontrolü unutulmaz.',
    },
    {
      number: 6,
      title: 'Yüz PDL Lazer Yangın Güvenliği (FiO₂ ≤ %30!) & Obstetrik / Nöroaksiyel Karar Kuralı',
      content:
        'Porto şarabı lekesi lazerinde açık O₂ akışı yüz/hava yolu yangını yapar → kaflı ETT veya iyi sızdırmaz LMA ile FiO₂ ≤ %30 (hava/O₂ — N₂O ✕!), alkolsüz cilt hazırlığı ve metal korneal kalkan şarttır! Obstetrik/nöroaksiyelde: geniş leptomeningeal anjiyom/KİBAS varsa SPİNAL ANESTEZİ ✕ (BOS basınç düşüşü kanama/herniasyon yapar!); KİBAS dışlanmış stabil gebede 2. evre Valsalva’sını (GİB + venöz basınç piki!) önlemek için dikkatli erken epidural + pasif 2. evre değerlendirilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & Serebral Venöz Perfüzyon',
      direction: 'avoid_swing',
      target: 'Bazalin %95–110’u (Hipotansiyon ✕ → Stroke-Like Atak! · HT Piki ✕ → Koroidal/Anjiyom Kanama!)',
      rationale: 'Venöz staz altındaki korteks hipotansiyona, koroidal/leptomeningeal hemanjiyomlar ise ani HT pikine karşı son derece kırılgandır.',
    },
    {
      parameter: 'Arteryel CO₂ (PaCO₂) & Venöz Drenaj',
      direction: 'stable',
      target: 'Kesin Normokapni: PaCO₂ 35–40 mmHg · Baş 15–30° Yukarı · Düşük-Orta PEEP (≤ 5)',
      rationale: 'Hipokapni venöz staz bölgesinde iskemiyi, hiperkapni ve yüksek PEEP ise episkleral/intrakraniyal venöz basıncı (GİB & KİB) artırır.',
    },
    {
      parameter: 'Hidrasyon, Elektrolit & Sıcaklık',
      direction: 'stable',
      target: 'Preop İzotonik Övolemik Hidrasyon (%0,9 NaCl / Dengeli) · K⁺/HCO₃⁻ (Asetazolamid!) · 36,0–37,0 °C',
      rationale: 'Dehidratasyon ve ateş stroke-like atakların başlıca tetikleyicisidir; Asetazolamid hipokalemi ve metabolik asidoz yapar.',
    },
    {
      parameter: 'Göz İçi Basıncı (GİB) & Nöromusküler Derlenme',
      direction: 'down',
      target: 'Öksürüksüz / Valsalvasız İndüksiyon & Ekstübasyon · Kantitatif TOF ≥ 0,95 (Sugammadeks!)',
      rationale: 'Ani GİB sıçraması koroidal hemanjiyomda ekspulsif kanama yapar; AED direncinde TOF tam derlenmeyi güvenceye alır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin & Ketamin (Glokom, Koroidal Hemanjiyom, Epilepsi veya Hemiparezide!)',
        detail: 'Süksinilkolin hem GİB/KİB’i fırlatır hem hemiparezide hiperkalemik arrest yapar; Ketamin GİB’i, HT pikini ve epileptik uyarımı artırır!',
        alternative: 'Propofol TIVA + Remifentanil + Rokuronyum / Sugammadeks',
      },
      {
        agent: 'Nazal Entübasyon, Nazogastrik Sonda & Sert Oral Airway / Agresif Aspirasyon',
        detail: 'Oral, damak, nazofaringeal ve laringeal anjiyomları yırtarak durdurulamayan hava yolu hemorajisi ve aspirasyon yapar!',
        alternative: 'Atravmatik oral video laringoskopi + iyi kayganlaştırılmış yumuşak kaflı ETT',
      },
      {
        agent: 'Epileptojenik Ajanlar (Meperidin / Tramadol, Hiperventilasyon + Yüksek Sevofluran) & Lazerde Yüksek FiO₂ / N₂O',
        detail: 'Nöbet eşiğini düşürüp stroke-like atağı tetikler; yüz PDL lazerinde yüksek FiO₂ veya N₂O hava yolu yangınına yol açar!',
        alternative: 'Propofol TIVA (güçlü antikonvülzan + GİB düşürücü!) ve lazerde FiO₂ ≤ %30 hava/O₂ karışımı',
      },
      {
        agent: 'Topikal Brimonidin (< 2 Yaş!) & KİBAS / Geniş Leptomeningeal Anjiyomda Spinal Anestezi',
        detail: 'Brimonidin bebeklerde ağır santral apne/koma; KİBAS’ta spinal anestezi ise tonsiller herniasyon veya kırılgan anjiyom kanaması yapar!',
        alternative: 'Pediatride oftalmik damla kontrolü ve genel anestezi / uygun ekstremitede USG periferik sinir bloğu',
      },
    ],
    caution: [
      {
        agent: 'Topikal Timolol & Oral/IV Asetazolamid Kullanan SWS Hastaları',
        detail: 'Timolol sistemik β-blokajla bradikardi/bronkospazm/hipoglisemi; Asetazolamid metabolik asidoz ve hipokalemi oluşturur!',
        alternative: 'Preop K⁺/HCO₃⁻ kontrolü, Atropin/bronkodilatör hazırlığı ve bebekte kan şekeri takibi',
      },
      {
        agent: 'Sevofluran / Propofol Altında GİB Ölçümü (EUA)',
        detail: 'Genel anestezikler GİB’i %20–30 düşürerek gerçek glokom yüksekliğini maskeleyebilir!',
        alternative: 'Oftalmologla anlaşarak tonometriyi indüksiyonun hemen başında, derinleşmeden önce yaptır',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA + Remifentanil + Rokuronyum / Sugammadeks + IV Lidokain',
        detail: 'Hem GİB’i ve KİB’i düşürür, hem güçlü antikonvülzan koruma sağlar, hem de öksürüksüz/PONV’suz pürüzsüz uyanma sunar.',
      },
      {
        agent: 'İzotonik Övolemik Hidrasyon + Güçlü İkili PONV Profilaksisi (Ondansetron + Deksametazon)',
        detail: 'Venöz staz kaynaklı stroke-like atağı ve kusmaya bağlı GİB/KİB piklerini kaynağında önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Antiepileptikler (Okskarbazepin, Levetirasetam, Karbamazepin, Valproat, Fenitoin)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM (ORAL ALAMAZSA IV!)',
        timing: 'Kesintisiz sürdürülür (Okskarbazepin/Karbamazepin SIADH/hiponatremi yapabilir → Na⁺ kontrol!)',
        rationale: 'Perioperatif nöbetler SWS’de kalıcı nörolojik gerileme ve stroke-like atak tetikler.',
      },
      {
        drugClass: 'Düşük Doz Aspirin (3–5 mg/kg/gün — Stroke-Like Atak Profilaksisi)',
        action: 'continue',
        actionLabel: 'CERRAHİ MUTLAK ENGEL YOKSA KESME!',
        timing: 'Ameliyat sabahı devam (kapalı göz içi veya intrakraniyal cerrahide oftalmoloji/nöroloji ortak kararı)',
        rationale: 'Leptomeningeal venöz anjiyomda mikrotromboz ve inme benzeri atakları önler.',
      },
      {
        drugClass: 'Glokom Damlaları (Timolol, Latanoprost, Dorzolamid) & Levotiroksin (Santral Hipotiroidi)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM (TİMOLOL BRADİKARDİ / BRONKOSPAZMINA DİKKAT!)',
        timing: 'Zamanında uygulanır (göz damlası sonrası nazolakrimal kese basısı sistemik emilimi azaltır!)',
        rationale: 'Perioperatif GİB yükselmesini ve hipotiroidik uyanma gecikmesini önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Yakın (< 4–6 Hafta) Stroke-Like Atak, Kontrolsüz Sık Nöbetler veya Dekompanse Glokom Krizi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF NON-ACİL CERRAHİYİ ERTELE — Önce Nöroloji / Oftalmoloji Stabilizasyonu',
      detail: 'Venöz staz krizi sırasında anestezi kalıcı hemiparezi ve ekspulsif koroidal kanama riskini dramatik artırır.',
    },
    {
      condition: 'Değerlendirilmemiş Oral/Faringeal/Laringeal Anjiyom Bulguları (Stridor, Disfaji, Kanama) veya Tedavisiz Santral Hipotiroidi',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce KBB Hava Yolu Değerlendirmesi & Serbest T4 / Tiroid Replasmanı',
      detail: 'Beklenmedik laringeal anjiyom travması ve ağır hipotiroidi önlenebilir perioperatif acillerdir.',
    },
    {
      condition: 'Nöbetleri & GİB’i Kontrollü, Hava Yolu Değerlendirilmiş, Ötiroid & Hidrate Stabil SWS',
      decision: 'proceed',
      decisionLabel: 'NAZİK ORAL VL, GİB KORUMASI, ÖVOLEMİ, NORMOKAPNİ & AED/ASPİRİN DEVAMIYLA DEVAM',
      detail: 'Lazer yapılacaksa FiO₂ ≤ %30 ve korneal kalkan hazırlığıyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Porto şarabı lekesinin dermatomu (V1 göz/beyin, V2/V3 ağız içi/damak/dil/farenks anjiyomu!), diş eti hiperplazisi, glokom/koroidal hemanjiyom öyküsü, son nöbet ve stroke-like atak tarihi, kontralateral hemiparezi, bilişsel düzey ve kullanılan tüm AED + Aspirin + glokom damlaları sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Güncel Beyin MRG raporu (tek/iki taraflı leptomeningeal anjiyom, atrofi, KİBAS), tam kan, elektrolitler (Okskarbazepin/Karbamazepin hiponatremisi ve Asetazolamid hipokalemisi/asidozu!), TSH + SERBEST T4 (santral hipotiroidi!) ve V2/V3 yaygın anjiyomda KBB değerlendirmesi.',
      ],
      optimizationAndConsults: [
        'Uzun açlık kesinlikle önlenir (ESAIC berrak sıvı 1 saat kuralı veya erken preop izotonik IV hidrasyon!); bilişsel gecikmesi/anksiyetesi olan çocukta ağlamayı (GİB ↑ + hipokapni!) önlemek için sakin preop anksiyoliz (oral/IN Midazolam veya Deksmedetomidin!) planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Propofol TIVA + Remifentanil + Rokuronyum/Sugammadeks (Süksinilkolin ve Ketamin MUTLAK ✕!) hem GİB’i hem KİB’i düşürür ve nöbet eşiğini yükseltir. Nöroaksiyel blok yalnızca KİBAS/geniş anjiyom dışlanmışsa bireyselleştirilir.',
      ],
      monitoringAndAccess: [
        'Standart monitörizasyon + sağlam koldan kantitatif TOF (AED direnci!), özofageal/cilt ısı probu (ateş = stroke-like atak!), yaygın bilateral SWS veya büyük cerrahide invaziv arter hattı; zor IV erişim varsa (ekstremite vasküler malformasyon — Klippel-Trenaunay örtüşmesi!) USG kılavuzlu sağlam ekstremite damar yolu!',
      ],
      airwayManagement: [
        'Atravmatik oral video laringoskopi + iyi kayganlaştırılmış yumuşak kaflı ETT (nazal ETT, NG ve sert oral airway MUTLAK ✕!). Yüz maskesi tutarken lezyonlu/glokomlu göze kesinlikle bası yapılmaz!',
      ],
      inductionAndMaintenance: [
        'Laringoskopi HT piki ve öksürüğü sıfırlanır (Remifentanil + IV Lidokain); bazal MAP %95–110 korunur; güçlü ikili PONV profilaksisi uygulanır; yüz PDL lazerde FiO₂ ≤ %30 (hava/O₂ — N₂O ✕!) ve korneal göz kalkanı şarttır!',
      ],
      ventilationFluidPosition: [
        'Kesin normokapni (PaCO₂ 35–40), baş 15–30° yukarı + nötr boyun (Trendelenburg ✕!), düşük-orta PEEP (≤ 5), izotonik övolemik sıvı (%5 Dekstroz ✕!) ve aktif normotermi (36,0–37,0 °C — ateş ✕!).',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 doğrulanır; tamamen öksürüksüz, ağlamasız ve HT piksiz ekstübasyon (IV Lidokain / düşük doz Remifentanil / Deksmedetomidin!) ve uyanır uyanmaz fokal motor + görsel muayene!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Sık nöbet, yakın stroke-like atak, bilateral beyin tutulumu veya hava yolu anjiyom kanaması riski olan hastalar 12–24 saat yakın nörolojik/solunum izleminde tutulur; oral alana dek IV izotonik hidrasyon ve ateş kontrolü sürdürülür.',
      ],
      analgesiaStrategy: [
        'Parasetamol + dikkatli titre kısa etkili opioid + uygun yara infiltrasyonu (Meperidin/Tramadol epilepsi nedeniyle ✕; ağrı ve ağlamaya bağlı GİB artışı kesinlikle önlenir!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Antiepileptikler, düşük doz Aspirin, glokom damlaları ve Levotiroksin aksatılmadan verilir; post-op yeni/artan hemiparezi, afazi, nöbet veya ani göz ağrısı/görme kaybında acil nöroloji (stroke-like atak!) veya acil oftalmoloji (glokom/koroidal kanama!) aktive edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'sws-laser-eua-obstetric',
      title: 'İki Sık Klinik Senaryo: Yüz PDL Lazer / Glokom EUA Güvenliği & Gebelikte SWS',
      badge: 'Lazer · Oftalmik · Obstetrik',
      tone: 'indigo',
      items: [
        'Pulsed Dye Lazer (PDL) & Hava Yolu Yangını Koruması: SWS çocukları/erişkinleri porto şarabı lekesi için defalarca lazer anestezisi alır. (1) Açık yüz maskesiyle yüksek O₂ akışı lazer ışınıyla ölümcül yüz/hava yolu yangını yapar → kaflı ETT veya tam sızdırmaz LMA ile FiO₂ ≤ %30 (hava/O₂; N₂O ✕!) kullan; (2) Alkol bazlı cilt antiseptiği kullanma; (3) Tüm ekip uygun dalga boylu lazer gözlüğü takar, hastanın glokomlu gözüne basısız metal korneal kalkan yerleştirilir!',
        'Glokom EUA & Obstetrik Doğum: EUA’da Sevofluran/Propofol GİB’i %20–30 düşürdüğünden tonometri indüksiyonun hemen başında yapılır; < 2 yaşta Brimonidin göz damlası kesinlikle yasaktır! Gebelikte SWS’de 2. evre Valsalva ıkınması hem GİB’i (koroidal kanama!) hem leptomeningeal venöz basıncı artırır → Beyin MRG’de KİBAS/geniş anjiyom yoksa dikkatli erken epidural + pasif 2. evre (veya KİBAS/aktif glokomda nötr genel anestezi + sezaryen) planlanır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'SWS’de Üç Akut Perioperatif Kriz: Hava Yolu Anjiyom Kanaması vs Stroke-Like Atak / Status Epileptikus vs PDL Lazer Yangını',
    subtitle: 'Aktif Orofaringeal Hemoraji, Akut Nöbet/Hemiparezi veya Lazer Yangınında İlk 60 Saniye',
    triggers: [
      'Atravmatik olmayan entübasyon, nazal sonda veya sert aspirasyon (hava yolu anjiyom yırtılması!)',
      'Dehidratasyon, hipotansiyon, ateş veya AED atlanması (stroke-like atak / status epileptikus!)',
      'Yüz lazeri sırasında yüksek FiO₂ / kaçak O₂ (hava yolu veya örtü yangını!)',
    ],
    recognition: [
      'HAVA YOLU ANJİYOM KANAMASI: Laringoskopide hızla görüşü kapatan parlak kırmızı orofaringeal/laringeal kanama ve aspirasyon riski!',
      'STROKE-LIKE ATAK / STATUS EPİLEPTİKUS: Post-op uzamış fokal/jeneralize nöbet, uyanma gecikmesi veya yeni kontralateral hemiparezi!',
      'LAZER YANGINI: Alev, duman, koku veya ani SpO₂/devre kaybı!',
    ],
    immediateSteps: [
      '1. HAVA YOLU ANJİYOM KANAMASI İSE: Nazal/sert manipülasyonu DERHAL durdur, başı hafif yan/aşağı değil kontrollü pozisyonda nazikçe aspire ederek video laringoskopi ile kaflı ETT’yi yerleştir (kaf şişirilerek tamponad + aspirasyon koruması!), gerekirse topikal adrenalinli gaz + acil KBB çağır!',
      '2. STROKE-LIKE ATAK / STATUS EPİLEPTİKUS İSE: Hemen IV Midazolam (0,1–0,2 mg/kg; erişkin 2–5 mg) veya Propofol bolusuyla nöbeti durdur, IV Levetirasetam yükleme (40–60 mg/kg) yap; izotonik %0,9 NaCl bolusu (10–20 mL/kg) + bazal MAP restorasyonu + aktif ateş düşürme (Parasetamol/soğutma) + normokapni (PaCO₂ 35–40) sağla ve acil Beyin BT/MRG çek!',
      '3. LAZER YANGINI İSE: Lazeri durdur, TÜM GAZLARI (O₂!) ANINDA KES, yanan tüpü/örtüyü çıkar, salinle söndür, hava yolunu %100 O₂ ile maskeyle ventile edip bronkoskopiyle termal hasarı değerlendir!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-fire',
    portalEmergencyLabel: 'Hava Yolu Yangını Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Porto şarabı lekesi dermatomu (V1 göz/beyin · V2/V3 ağız içi/larenks anjiyomu), glokom/koroidal hemanjiyom, son nöbet/stroke-like atak ve hemiparezi doğrulandı',
    'Atravmatik oral video laringoskopi planlandı (nazal ETT, NG ve sert oral airway kesinlikle dışlandı!); yüz maskesi göz basısı sıfırlandı',
    'Süksinilkolin ve Ketamin yasaklandı; Propofol TIVA, kesin PaCO₂ 35–40, baş 15–30° yukarı ve öksürüksüz/HT-piksiz ekstübasyon sağlandı',
    'Preop kısa açlık + izotonik IV hidrasyon, düşük doz Aspirin & antiepileptikler (kantitatif TOF!) kesilmeden verildi; santral hipotiroidi (sT4) ve glokom damlaları (Timolol/Brimonidin/Asetazolamid) tarandı',
    'Yüz PDL lazerde FiO₂ ≤ %30, alkolsüz hazırlık ve metal korneal kalkan doğrulandı',
  ],
  contextualLinks: [
    {
      label: 'Tüberoz Skleroz Kompleksi — TSC (Diğer Öksüz Nörokutanöz Sendrom — ORPHA:805)',
      href: '#arac=comorbidities&sub=tuberous-sclerosis',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Von Hippel-Lindau Hastalığı — VHL (Retinal Hemanjiyom GİB & Nörokutanöz Sendrom)',
      href: '#arac=comorbidities&sub=von-hippel-lindau',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Nörofibromatozis — NF1 / NF2 (Oral/Laringeal Hava Yolu Tümörü & Fakomatoz)',
      href: '#arac=comorbidities&sub=neurofibromatosis',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'İnme / Serebrovasküler Olay — Stroke (Venöz Staz & Stroke-Like Atak Perfüzyonu)',
      href: '#arac=comorbidities&sub=stroke',
      badge: 'Nöroloji',
    },
    {
      label: 'Hava Yolu Yangını Acil Protokolü (PDL Yüz Lazeri Güvenliği)',
      href: '#arac=emergencies&sub=airway-fire',
      badge: 'Acil Kriz',
    },
    {
      label: 'Acil Hava Yolu Krizi Protokolü (Oro-Laringeal Anjiyom Kanaması)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Propofol Protokolü (GİB & KİB Düşüren Antikonvülzan TIVA)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Midazolam Protokolü (Pediatrik Anksiyoliz & Status Epileptikus İlk Basamak)',
      href: '#tedavi=midazolam',
      badge: 'İlaç',
    },
    {
      label: 'Aspirin Protokolü (SWS Stroke-Like Atak Profilaksisi Devamı)',
      href: '#tedavi=aspirin',
      badge: 'İlaç',
    },
    {
      label: 'Asetazolamid Protokolü (Glokom Tedavisi — Metabolik Asidoz & Hipokalemi Dikkati)',
      href: '#tedavi=acetazolamide',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Orphanet Rare Disease Database — Sturge-Weber Syndrome (ORPHA:3205) & OrphanAnesthesia Guideline: Sturge-Weber Syndrome.',
      type: 'orphan',
      note: 'ORPHA:3205 anestezi önerileri: hava yolu anjiyomları, glokom/GİB kontrolü, leptomeningeal venöz staz, Aspirin/AED devamı ve lazer güvenliği.',
    },
    {
      citation:
        'Shirley MD, Tang H, Gallione CJ, et al. Sturge-Weber Syndrome and Port-Wine Stains Caused by Somatic Mutation in GNAQ. N Engl J Med. 2013;368(21):1971–1979 & Sabeti S, et al. Consensus Statement for the Management and Treatment of Sturge-Weber Syndrome. JAMA Dermatol. 2021.',
      type: 'guideline',
      note: 'Somatik mozaik GNAQ patofizyolojisi, glokom/koroidal hemanjiyom takibi, düşük doz Aspirin ve santral hipotiroidi taraması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Batra RK, Gulaya V, Madan R, et al. Anaesthesia and the Sturge-Weber Syndrome. Can J Anaesth. 1994;41(2):133–136.',
      type: 'textbook',
      note: 'SWS’de nazal entübasyon yasağı, ekspulsif koroidal kanama önlemi, glokom damla toksisiteleri ve stroke-like atak önleme ilkeleri.',
    },
  ],
};
