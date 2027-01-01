import { ComorbidityDefinition } from '../../types/comorbidities';

export const goodpastureSyndrome: ComorbidityDefinition = {
  id: 'goodpasture-syndrome',
  name: 'Goodpasture Sendromu — Anti-GBM Hastalığı (Diffüz Alveoler Hemoraji · RPGN · TDP’li Plazmaferez)',
  englishName: 'Goodpasture Syndrome (Anti-GBM Disease)',
  shortCode: 'Goodpasture · Anti-GBM',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['solunum', 'romatolojik_immunolojik'],
  isOrphan: true,
  orphaCode: 'ORPHA:375',
  aliases: [
    'Goodpasture Syndrome',
    'Goodpasture Sendromu',
    'Anti-GBM Hastalığı',
    'Anti-GBM Disease',
    'Pulmoner-Renal Sendrom',
    'Diffüz Alveoler Hemoraji',
    'DAH',
    'Masif Hemoptizi',
    'Tip IV Kollajen',
    'ORPHA:375',
    'TDP Plazmaferez',
    'Kresentik Glomerülonefrit',
  ],
  tags: [
    {
      label: 'ORPHA:375 · Pulmoner-Renal Kriz: Diffüz Alveoler Hemoraji (DAH) + Hızlı İlerleyen Glomerülonefrit (RPGN)!',
      tone: 'rose',
    },
    {
      label: 'Aktif DAH: Geniş ETT (≥ 8,0 · Bronkoskopi) · Yüksek PEEP Tamponadı · Antikoagülasyon ✕ (Heparinsiz CRRT!)',
      tone: 'amber',
    },
    {
      label: 'Zorunlu TDP’li Plazmaferez (Albüminle TPE Fatal Kanama!) · Psödokolinesteraz ↓ (Süksinilkolin ✕!) · iCa²⁺ ↓',
      tone: 'indigo',
    },
    {
      label: 'Aşırı FiO₂ / Volüm Yükü / Barotravma / Sigara DAH’ı Alevlendirir · Pulse Steroid (HPA) & Siklofosfamid!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'KDIGO 2021 Anti-GBM · ASFA 2023 · Orphanet ORPHA:375 · Stoelting’s 8e',
  summary:
    'Glomerüler ve alveoler bazal membrandaki Tip IV kollajenin α3 zincirine karşı gelişen otoantikorlarla karakterize Goodpasture sendromu (Anti-GBM hastalığı, ORPHA:375); yaşamı tehdit eden diffüz alveoler hemoraji (DAH / masif hemoptizi) ile hızlı ilerleyen kresentik glomerülonefriti (RPGN / oligürik ABH) bir araya getirir. Anestezi güvenliği; aktif pulmoner hemoraji fazında elektif cerrahinin kesin ertelenmesine, geniş ETT ve akciğer koruyucu yüksek PEEP tamponadına, aktif kanamada mutlaka TDP replasmanlı plazmafereze ve antikoagülasyon yasağına, TPE/Siklofosfamid kaynaklı psödokolinesteraz düşüşü nedeniyle Süksinilkolin/Mivakuryumdan kaçınmaya ve sıkı volüm/FiO₂ kontrolüne dayanır.',
  redFlagBanner: {
    title: 'Goodpasture Sendromunda (ORPHA:375) 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Aktif Diffüz Alveoler Hemoraji (DAH) hava yolu ve ventilasyon yönetimi: Masif hemoptizi ve hızlı hipoksemik solunum yetmezliği gelişebilir — bronkoskopik aspirasyon için mümkün olan en geniş ETT (erişkinde ≥ 8,0 mm; bilateral kanamada çift lümenli tüp genellikle gerekmez/zordur) seçilir; düşük tidal hacim (4–6 mL/kg IBW, plato ≤ 30 cmH₂O) ve yüksek PEEP (alveoler tamponad!) ile ventilasyon sağlanır; gereksiz yüksek FiO₂ (oksijen toksisitesi), barotravma ve sıvı yüklenmesi alveoler kanamayı doğrudan alevlendirir! 2) Aktif DAH’ta mutlaka TDP replasmanlı plazmaferez (TPE) ve antikoagülasyon yasağı: Anti-GBM antikorlarını hızla temizlemek için günlük acil plazmaferez şarttır — ancak aktif alveoler hemoraji, yakın biyopsi veya cerrahi varken albüminle TPE yapmak fibrinojeni ve pıhtılaşma faktörlerini tüketerek ölümcül akciğer kanamasına yol açar; mutlaka TDP (taze donmuş plazma) replasmanı kullanılır! DAH varlığında sistemik heparin ve nöroaksiyel blok KESİNLİKLE yasaktır (RRT gerekiyorsa heparinsiz veya bölgesel sitratlı CRRT!). 3) TPE + Siklofosfamid psödokolinesteraz tuzağı: Hem günlük plazmaferez hem de Siklofosfamid plazma psödokolinesterazını ağır biçimde baskıladığından Süksinilkolin ve Mivakuryum saatlerce süren apne yapar (ayrıca ABH’de hiperkalemi riski!) → Sisatrakuryum/Atrakuryum (Hofmann) veya Roküronyum + kantitatif TOF ≥ 0,95 kullan! 4) Pulse steroid (HPA), ağır immünosupresyon ve enfeksiyon maskelenmesi: KDIGO standart üçlü tedavisi (günlük TPE + pulse Metilprednizolon + Siklofosfamid) nedeniyle perioperatif HPA stres doz Hidrokortizon (50–100 mg IV), lökopeni/anemi kontrolü ve katı asepsi zorunludur (pulmoner enfeksiyon DAH alevlenmesini tetikler!). 5) Elektif erteleme ve "çift-pozitif" (ANCA + Anti-GBM) uyanıklığı: Aktif hemoptizi, yeni akciğer infiltratı, düşen Hb, pozitif Anti-GBM titresi veya aktif RPGN’de elektif cerrahi KESİN ERTELENİR; olguların ~%20–35’i eş zamanlı ANCA pozitiftir (vaskülit relapsı ve üst hava yolu tutulumu taranmalıdır!).',
  },
  cockpitHighlights: [
    {
      label: 'ORPHA:375 · Aktif DAH',
      value: 'Geniş ETT ≥ 8,0 · Yüksek PEEP',
      detail: 'Bronkoskopi uyumlu geniş ETT · 4–6 mL/kg TV + PEEP tamponadı · Aşırı FiO₂, barotravma & sıvı yükü ✕!',
      tone: 'rose',
    },
    {
      label: 'Acil Plazmaferez (TPE)',
      value: 'TDP’li TPE · Heparin ✕!',
      detail: 'Aktif DAH/cerrahide albüminle TPE fatal kanama yapar → TDP şart! CRRT gerekirse heparinsiz/sitratlı!',
      tone: 'amber',
    },
    {
      label: 'Psödokolinesteraz & NMB',
      value: 'Süksinilkolin & Mivakuryum ✕',
      detail: 'TPE + Siklofosfamid → psödokolinesteraz ↓↓! Sisatrakuryum/Atrakuryum (Hofmann) · Kantitatif TOF ≥ 0,95!',
      tone: 'indigo',
    },
    {
      label: 'Üçlü Tedavi & Erteleme',
      value: 'HPA Steroid · Anti-GBM (−) Bekle',
      detail: 'Aktif DAH/RPGN’de elektif ERTELE · Pulse steroidde HPA · %20–35 ANCA çift-pozitif! · NSAİİ & HES ✕',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Tip IV Kollajen α3 Otoimmünitesi & Pulmoner-Renal İkili Yıkım: Goodpasture sendromunda (ORPHA:375) dolaşan IgG otoantikorları glomerüler ve alveoler bazal membranlardaki Tip IV kollajenin non-kollajenöz (NC1) α3 zincirine bağlanıp kompleman aracılı nekroz başlatır. Böbrekte hızla kresentik RPGN ve anürik ABH gelişirken, akciğerde alveoler kapiller duvar yırtılarak diffüz alveoler hemoraji (DAH — hemoptizi, aniden düşen hemoglobin, bilateral buzlu cam/konsolidasyon, şiddetli V/Q şantı ve hipoksemi) oluşur.',
    'Alveoler Hemorajiyi Alevlendiren Tetikleyiciler (Sigara · Volüm · Yüksek FiO₂ · Barotravma · Enfeksiyon): Sağlam alveoler endotel normalde Anti-GBM antikorlarının alveoler bazal membrana ulaşmasını kısmen engeller. Sigara dumanı, hidrokarbon/solüt maruziyeti, akciğer enfeksiyonu, yüksek intratorasik/sol atriyal hidrostatik basınç (sıvı yüklenmesi!), yüksek hava yolu basıncı (barotravma) ve yüksek konsantrasyonlu oksijen (FiO₂ > %60–80 toksisitesi) kapiller geçirgenliği artırarak masif alveoler kanamayı doğrudan alevlendirir!',
    'Üçlü Acil Tedavi (TPE + Pulse Steroid + Siklofosfamid) & Anestezi Farmakolojisi: KDIGO 2021 uyarınca Anti-GBM hastalığında vakit kaybetmeden günlük plazmaferez (TPE — Anti-GBM antikorları negatifleşene dek ~14 gün) + yüksek doz Metilprednizolon + Siklofosfamid başlanır. Aktif DAH veya cerrahi girişim varken TPE’de albümin yerine TDP kullanılmazsa fibrinojen ve pıhtılaşma faktörleri hızla tükenerek fatal pulmoner/cerrahi kanama gelişir; ayrıca TPE + Siklofosfamid plazma psödokolinesterazını düşürür (Süksinilkolin/Mivakuryum uzaması!) ve TPE sitratı iyonize hipokalsemi (iCa²⁺ ↓) yapar.',
    'Çift-Pozitif (ANCA + Anti-GBM) Fenotip & Post-Transplant İlişki: Anti-GBM hastalarının ~%20–35’inde eş zamanlı MPO/PR3-ANCA pozitifliği bulunur (vaskülitik relaps ve üst hava yolu tutulumu riski!). Böbrek nakli planlanan Goodpasture hastalarında nakil öncesi Anti-GBM antikorlarının en az 6 ay negatif kalması gerekir; ayrıca nadir de olsa Alport sendromlu hastalar böbrek nakli sonrası de novo Anti-GBM nefriti geliştirebilir.',
  ],
  severityClassification: {
    title: 'Goodpasture Sendromu (Anti-GBM · ORPHA:375) Klinik Evrelemesi ve Anestezi Kararı',
    rows: [
      {
        stage: 'Evre 1 — Remisyon (Anti-GBM Negatif · Hemoptizi Yok · Stabil Böbrek / Nakil)',
        criteria:
          'Anti-GBM antikorları negatif, akciğer grafisi/DLCO stabil, aktif kanama yok; kronik KBH/diyaliz veya nakil altında olabilir.',
        anestheticImplication:
          'İLERLENEBİLİR (AKCİĞER & BÖBREK KORUMA). Sigara/irritan/volüm yükünden kaçın, akciğer koruyucu ventilasyon, en düşük güvenli FiO₂, HPA stres steroidi ve KBH/nakil ilaç kuralları.',
      },
      {
        stage: 'Evre 2 — İzole Renal Anti-GBM (Aktif RPGN · DAH Yok)',
        criteria:
          'Hızla yükselen kreatinin, hematüri, aktif günlük TPE + pulse steroid + Siklofosfamid; akciğer grafisi temiz.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ KESİN ERTELE! Acilde TPE sonrası PT/aPTT/Fibrinojen & iCa²⁺ doğrula, Süksinilkolin/Mivakuryum ✕, sıvı yükünden kaçın (gizli DAH tetiklenebilir!).',
      },
      {
        stage: 'Evre 3 — Aktif Diffüz Alveoler Hemoraji (DAH) + RPGN (Pulmoner-Renal Kriz)',
        criteria:
          'Hemoptizi, ani Hb düşüşü (≥ 1–2 g/dL), bilateral alveoler infiltratlar, ilerleyici hipoksemi, oligürik ABH.',
        anestheticImplication:
          'YBÜ / SOLUNUMSAL ACİL! Elektif cerrahi kesin kontrendike; geniş ETT (≥ 8,0), düşük TV + yüksek PEEP tamponadı, TDP’li acil TPE, antikoagülasyon ✕, heparinsiz CRRT!',
      },
      {
        stage: 'Evre 4 — Refrakter Hipoksemik DAH / Masif Hemoptizi (VV-ECMO Köprüsü)',
        criteria:
          'Konvansiyonel akciğer koruyucu ventilasyona yanıtsız ağır hipoksemi (PaO₂/FiO₂ < 80–100) ve durdurulamayan alveoler kanama.',
        anestheticImplication:
          'HEPARİNSİZ VV-ECMO DEĞERLENDİRMESİ! Deneyimli merkezde antikoagülasyonsuz VV-ECMO + eş zamanlı günlük TDP’li TPE + pulse steroid/Siklofosfamid hayat kurtarıcı olabilir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Aktif DAH Hava Yolu & Ventilasyon: Geniş ETT (≥ 8,0), Akciğer Koruyucu TV + Yüksek PEEP Tamponadı',
      content:
        'Aktif diffüz alveoler hemorajide kan ve pıhtıların fiberoptik bronkoskopla temizlenebilmesi için mümkün olan en geniş tek lümenli ETT (erişkinde ≥ 8,0 mm; kanama diffüz/bilateral olduğundan DLT genellikle gereksizdir ve dar lümeni pıhtıyla hızla tıkanır!) yerleştirilir. Akciğer koruyucu düşük tidal hacim (4–6 mL/kg IBW, plato basıncı ≤ 30 cmH₂O) ile birlikte yüksek PEEP (8–14+ cmH₂O) uygulanarak alveoler tamponad sağlanır; hedef SpO₂ %92–95’i koruyan en düşük FiO₂ seçilerek oksijen toksisitesi ve barotravma önlenir.',
    },
    {
      number: 2,
      title: 'Aktif Kanama veya Cerrahide Mutlaka TDP Replasmanlı TPE — Sistemik Antikoagülasyon Yasak!',
      content:
        'Anti-GBM hastalığında plazmaferez (TPE) böbrek ve yaşam kurtarıcıdır; ancak aktif DAH, yeni böbrek biyopsisi veya acil cerrahi varlığında albüminle TPE yapmak fibrinojeni ve faktörleri çökertip masif akciğer kanamasına neden olur — mutlaka TDP replasmanlı TPE uygulanır (hedef fibrinojen ≥ 150–200 mg/dL, normal PT/aPTT)! DAH sürerken sistemik heparin, LMWH, antitrombotikler ve nöroaksiyel blokaj KESİNLİKLE kontrendikedir; diyaliz gerekirse heparinsiz veya bölgesel sitratlı CRRT (RCA-CRRT) kullanılır.',
    },
    {
      number: 3,
      title: 'TPE + Siklofosfamid Psödokolinesteraz Uyarısı: Süksinilkolin & Mivakuryum Kullanma!',
      content:
        'Günlük plazmaferez ve Siklofosfamid kombinasyonu plazma psödokolinesterazını hızla tüketir; Süksinilkolin ve Mivakuryum saatlerce uzamış paralizi (ayrıca oligürik ABH’de hiperkalemik arrest!) yaratır. Kas gevşetici olarak Sisatrakuryum/Atrakuryum (Hofmann eliminasyonu — organ ve psödokolinesterazdan bağımsız!) veya RSI’da Roküronyum 1,2 mg/kg (+ kantitatif TOF ≥ 0,95) seçilir.',
    },
    {
      number: 4,
      title: 'Sıkı Sıvı Kısıtlaması, İrritan Volatillerden Kaçınma & Akut Kanama Desteği',
      content:
        'Sol atriyal/pulmoner kapiller hidrostatik basıncı artıran her fazla kristaloid bolusu alveoler kanamayı anında şiddetlendirir → sıkı kısıtlı/hedefe yönelik sıvı ve hipotansiyonda erken Noradrenalin tercih edilir (HES kesinlikle yasak!). Hava yolu irritasyonu ve öksürük refleksini tetikleyen Desfluran yerine Sevofluran veya Propofol/Remifentanil TIVA seçilir; kanamaya bağlı akut anemide lökofiltreli ES (gelecek nakil adayında HLA koruması!) ve dirençli DAH’ta koagülasyon faktörü/rFVIIa (seçili YBÜ kurtarması) değerlendirilir.',
    },
    {
      number: 5,
      title: 'Pulse Steroidde HPA Stres Dozu, Katı Asepsi & Çift-Pozitif ANCA Taraması',
      content:
        'Yüksek doz pulse Metilprednizolon ve Siklofosfamid altında HPA stres doz IV Hidrokortizon (50–100 mg), katı aseptik teknik, lökopeni/enfeksiyon taraması ve NSAİİ kesin yasağı uygulanır. Çift-pozitif (%20–35) ANCA varlığında üst hava yolu/subglottik stenoz ve vaskülitik relaps açısından ek dikkat gösterilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Oksijenasyon & En Düşük Güvenli FiO₂',
      direction: 'stable',
      target: 'SpO₂ %92–95 · Yüksek PEEP (8–14 cmH₂O) · TV 4–6 mL/kg · Plato ≤ 30',
      rationale:
        'PEEP alveoler kanamayı tamponlar; gereksiz yüksek FiO₂ ve yüksek tepe/plato basınçları alveoler membran hasarını ve DAH’ı alevlendirir.',
    },
    {
      parameter: 'Sıvı Dengesi & Pulmoner Hidrostatik Basınç',
      direction: 'down',
      target: 'Sıkı Kısıtlı / Negatif-Sıfır Balans · OAB ≥ 65–70 (Noradrenalin)',
      rationale:
        'Pulmoner kapiller hidrostatik basınç artışı doğrudan alveoler hemorajiyi şiddetlendirir; anürik/oligürik hastada erken heparinsiz ultrafiltrasyon gerekir.',
    },
    {
      parameter: 'Hemostaz & TPE Güvenliği',
      direction: 'up',
      target: 'Fibrinojen ≥ 150–200 mg/dL · Trombosit ≥ 50–100K · iCa²⁺ ≥ 1,10',
      rationale:
        'Aktif DAH’ta TDP’li TPE şarttır; TPE sitratı iCa²⁺’yı düşürerek koagülopatiyi (Faktör IV) ve şoku derinleştirir.',
    },
    {
      parameter: 'Hemoglobin & HLA Koruması',
      direction: 'stable',
      target: 'Hb ≥ 7–8 g/dL (Aktif DAH’ta ≥ 8–9 · Lökofiltreli ES)',
      rationale:
        'Ani Hb düşüşü gizli alveoler kanamanın habercisidir; olası gelecek böbrek nakli için lökofiltreli ES tercih edilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Aktif DAH’ta Albümin Replasmanlı TPE, Sistemik Heparin / LMWH / Antikoagülanlar & Nöroaksiyel Blok',
        detail:
          'Albüminli TPE fibrinojeni ve pıhtılaşma faktörlerini tüketir; antikoagülasyon ise ölümcül masif alveoler kanama ve epidural hematom yapar.',
        alternative: 'TDP replasmanlı TPE, heparinsiz veya bölgesel sitratlı CRRT (RCA-CRRT) ve genel anestezi.',
      },
      {
        agent: 'Süksinilkolin & Mivakuryum (TPE + Siklofosfamid + ABH Zemininde)',
        detail:
          'Psödokolinesteraz eksikliğiyle uzamış paralizi ve oligürik ABH’de fatal hiperkalemik arrest riski taşır.',
        alternative: 'Sisatrakuryum/Atrakuryum (Hofmann) veya RSI’da Roküronyum 1,2 mg/kg.',
      },
      {
        agent: 'NSAİİ’ler, HES Kolloidleri, Aşırı Sıvı Yüklemesi & İrritan Desfluran',
        detail:
          'NSAİİ ve HES böbrek hasarını ve trombosit disfonksiyonunu ağırlaştırır; aşırı sıvı ve öksürük/irritasyon DAH’ı alevlendirir.',
        alternative: 'Parasetamol, Remifentanil/Fentanil, Propofol TIVA veya Sevofluran ve kısıtlı dengeli sıvı.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek FiO₂ (> %60–80 Uzun Süreli) & Agresif Aspirasyon / Yüksek Hava Yolu Basınçları',
        detail:
          'Oksijen serbest radikalleri ve barotravma hasarlı alveoler bazal membrandan kanamayı artırır.',
        alternative: 'SpO₂ %92–95’i koruyan en düşük FiO₂, yüksek PEEP, düşük TV ve nazik bronkoskopik temizlik.',
      },
      {
        agent: 'Morfin, Meperidin ve Yüksek Doz Siklofosfamid (SIADH / Lökopeni)',
        detail:
          'ABH’de Morfin (M6G) ve Meperidin birikir; Siklofosfamid lökopeni, hemorajik sistit ve hiponatremi yapar.',
        alternative: 'Remifentanil/Fentanil, katı asepsi ve direkt ISE kan gazı Na⁺/K⁺/iCa²⁺ izlemi.',
      },
    ],
    preferred: [
      {
        agent: 'Remifentanil / Fentanil + Propofol TIVA (veya Sevofluran) + Sisatrakuryum / Atrakuryum',
        detail:
          'Hava yolu irritasyonu yapmadan, böbrek ve psödokolinesterazdan bağımsız güvenli anestezi ve yumuşak öksürüksüz derlenme sağlar.',
      },
      {
        agent: 'TDP Replasmanlı Plazmaferez (TPE) + Pulse Metilprednizolon / Hidrokortizon + Heparinsiz CRRT',
        detail:
          'Anti-GBM antikorlarını hemostazı bozmadan hızla temizler ve pulmoner-renal krizi kontrol altına alır.',
      },
      {
        agent: 'Lökofiltreli Eritrosit Süspansiyonu & Kriyopresipitat / TDP',
        detail:
          'Aktif DAH anemisinde nakil adayının HLA duyarlılığını azaltarak güvenli oksijen taşıma ve hemostaz desteği sunar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Pulse / Oral Kortikosteroidler (Metilprednizolon / Prednizolon)',
        action: 'stress_dose',
        actionLabel: 'Devam Et + HPA Stres Dozu Uygula',
        timing: 'Sabah dozu devam + orta/majör cerrahide IV Hidrokortizon 50–100 mg',
        rationale:
          'Yüksek doz steroid HPA eksenini hızla baskılar.',
      },
      {
        drugClass: 'Siklofosfamid / Rituksimab / İdame İmmünosupresifler',
        action: 'individualize',
        actionLabel: 'Nefroloji ile Koordine Et (Lökopeni & Psödokolinesteraz!)',
        timing: 'Aktif fazda kesilmez; ameliyat öncesi tam kan sayımı ve enfeksiyon taraması yapılır',
        rationale:
          'Anti-GBM remisyonunun korunması hayati önemdedir; Siklofosfamid psödokolinesteraz inhibisyonu unutulmaz.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Diffüz Alveoler Hemoraji (Hemoptizi, Yeni İnfiltrat, Düşen Hb), Pozitif Anti-GBM Titresi veya Aktif RPGN / Günlük TPE',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele',
      detail:
        'Fatal pulmoner hemoraji, ARDS ve TPE koagülopatisi riski nedeniyle Anti-GBM antikorları negatifleşip akciğer/böbrek stabilize olana dek tüm elektif cerrahiler ertelenir.',
    },
    {
      condition: 'Tam Remisyon (Anti-GBM Negatif · Akciğer Stabil · Kanama Yok)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Akciğer/Böbrek Koruma · HPA Steroid · KBH Kuralları)',
      detail:
        'Akciğer koruyucu ventilasyon, en düşük güvenli FiO₂, sıkı sıvı dengesi ve KBH/nakil ilaç kurallarıyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Pulmoner-Renal Aktivite Taraması: Hemoptizi (miktar ve zaman!), dispne, öksürük, sigara maruziyeti, son Anti-GBM ve ANCA titreleri (çift-pozitiflik!), son TPE tarihi ve replasman sıvısı (TDP vs albümin), diyaliz/idrar çıkışı ve steroid/Siklofosfamid rejimini eksiksiz değerlendir.',
      ],
      diagnosticsAndLabs: [
        'Zorunlu Panel & Görüntüleme: Seri hemoglobin (gizli DAH düşüşü!), trombosit, lökosit, PT/aPTT, fibrinojen, kreatinin/eGFR, K⁺, direkt kan gazı (PaO₂/FiO₂, pH, iCa²⁺), 12-derivasyon EKG, güncel akciğer grafisi/toraks BT ve kan grubu + lökofiltreli ES/TDP hazırlığı.',
      ],
      optimizationAndConsults: [
        'Multidisipliner Koordinasyon: Acil cerrahi (ör. bronkoskopi, diyaliz kateteri, acil batın) gerekiyorsa nefroloji, göğüs hastalıkları ve kan bankasıyla TDP’li TPE, fibrinojen/TDP desteği ve heparinsiz CRRT planı önceden kurulur.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Öksürüksüz, Organ-Bağımsız Genel Anestezi: Aktif DAH veya TPE koagülopatisinde nöroaksiyel blok kesinlikle yapılmaz. Propofol + Remifentanil TIVA (veya Sevofluran) ve Sisatrakuryum/Atrakuryum (Hofmann) ile yumuşak, irritasyonsuz idame sağlanır.',
      ],
      monitoringAndAccess: [
        'İnvaziv Arteriyel Kateter, SVK & Fiberoptik Bronkoskop Hazırlığı: Sık AKG (PaO₂/FiO₂, Hb, K⁺, iCa²⁺, pH) için arteriyel kateter, TPE/CRRT/vazopresör için USG kılavuzluğunda İJV santral erişim ve aktif DAH’ta yatak başı fiberoptik bronkoskop + güçlü aspiratör hazır bulundurulur.',
      ],
      airwayManagement: [
        'Geniş ETT (≥ 8,0 mm) & Atravmatik Entübasyon: Kan ve pıhtı temizliği için geniş tek lümenli ETT seçilir; öksürme/ıkınma ve yüksek hava yolu basıncını önlemek için derin, pürüzsüz indüksiyon uygulanır (Süksinilkolin ✕!).',
      ],
      inductionAndMaintenance: [
        'HPA Stres Steroidi & En Düşük Güvenli FiO₂: İndüksiyonda IV Hidrokortizon 50–100 mg uygulanır; SpO₂ %92–95’i koruyan en düşük FiO₂ titre edilir.',
      ],
      ventilationFluidPosition: [
        'Akciğer Koruyucu Yüksek PEEP Tamponadı & Kısıtlı Sıvı: TV 4–6 mL/kg IBW, plato basıncı ≤ 30 cmH₂O ve yüksek PEEP (8–14 cmH₂O) uygulanır; sıvı sıkı kısıtlanır (HES ✕!), hipotansiyonda erken Noradrenalin kullanılır.',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz Derlenme / YBÜ Devri: Aktif DAH, yüksek PEEP/FiO₂ ihtiyacı veya hemodinamik instabilite varsa ekstübasyon yapılmaz — hasta entübe şekilde YBÜ’ye devredilir. Remisyonda ekstübe edilecekse öksürüksüz (Remifentanil/Lidokain) ve kantitatif TOF ≥ 0,95 ile ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'YBÜ Takibi: Aktif veya yeni stabilize Goodpasture hastaları YBÜ’de seri hemoglobin, PaO₂/FiO₂, akciğer grafisi, fibrinojen/iCa²⁺, günlük TDP’li TPE ve heparinsiz/sitratlı CRRT ile izlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ Kesin Yasak: Parasetamol ve Remifentanil/Fentanil ile etkin analjezi sağlanır; ağrı/hipertansiyon/öksürük kaynaklı DAH alevlenmesi engellenir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Enfeksiyon & Relaps Uyanıklığı: İmmünosupresyon altında gelişen akciğer enfeksiyonları DAH’ı hızla alevlendireceğinden erken kültür ve profilaksi (PJP/TMP-SMX — K⁺ izlemiyle!) aksatılmaz; sigara kesinlikle yasaklanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'goodpasture-dah-tpe-protocol',
      title: 'Aktif Diffüz Alveoler Hemoraji (DAH) & TDP’li Plazmaferez Acil Kuralları',
      badge: 'ORPHA:375 Kriz',
      tone: 'rose',
      items: [
        'Hava Yolu & Ventilasyon: Geniş tek lümenli ETT (≥ 8,0 mm — bronkoskopi/pıhtı temizliği için!) · Düşük TV (4–6 mL/kg IBW) · Plato ≤ 30 cmH₂O · Yüksek PEEP (8–14 cmH₂O alveoler tamponad) · SpO₂ %92–95’i koruyan en düşük FiO₂.',
        'Zorunlu TDP Replasmanlı TPE: Aktif DAH veya cerrahi/biyopsi sonrası 48–72 saatte plazmaferez replasmanı albümin değil TDP olmalıdır (hedef fibrinojen ≥ 150–200 mg/dL, normal PT/aPTT)!',
        'Antikoagülasyon Yasağı & RRT: Sistemik heparin/LMWH/nöroaksiyel ✕ → RRT gerekiyorsa heparinsiz veya bölgesel sitratlı CRRT (RCA-CRRT); refrakter hipoksemide heparinsiz VV-ECMO köprüsü!',
        'İlaç & Sıvı Freni: Süksinilkolin & Mivakuryum ✕ (TPE + Siklofosfamid psödokolinesteraz düşüşü!), NSAİİ & HES ✕, sıkı sıvı kısıtlaması (pulmoner kapiller basınç artışı kanamayı alevlendirir!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Masif Hemoptizi / Akut Diffüz Alveoler Hemoraji (DAH) Krizi',
    subtitle:
      'ETT içinden aktif köpüklü kanama, hızla düşen SpO₂/Hb ve pıhtı kaynaklı hava yolu tıkanıklığı yönetimi',
    triggers: [
      'Volüm yüklenmesi, ani hipertansiyon/öksürük, yüksek hava yolu basıncı veya albüminli TPE/antikoagülasyon sonrası DAH alevlenmesi',
    ],
    recognition: [
      'Hava Yolu / Solunum: ETT’den taze kırmızı kanlı/köpüklü sekresyon, ani derin desatürasyon, hızla yükselen tepe hava yolu basıncı (pıhtı tıkanıklığı!), bilateral diffüz infiltratlar',
      'Hemodinamik / Laboratuvar: Hızla düşen hemoglobin, hipovolemik şok, uzamış PT/aPTT ve düşük fibrinojen (< 150 mg/dL)',
    ],
    immediateSteps: [
      '1. GENİŞ ETT + YÜKSEK PEEP TAMPONADI + BRONKOSKOPİK TEMİZLİK: Hava yolu güvende değilse derhal geniş ETT (≥ 8,0 mm; Süksinilkolin ✕, Roküronyum/Sisatrakuryum!) ile entübe et; 4–6 mL/kg TV ve yüksek PEEP (10–14+ cmH₂O) ile alveoler tamponad uygula, pıhtıları fiberoptik bronkoskopla nazikçe temizle (başlangıçta hayat kurtarıcı %100 O₂ → stabilleşince FiO₂’yi titre et)!',
      '2. HEMOSTAZI DERHAL DÜZELT & ANTİKOAGÜLASYONU KES: Tüm heparin/antikoagülanları anında durdur (verildiyse Protamin!). Fibrinojen, PT/aPTT, trombosit ve iCa²⁺ gönder; TDP + Kriyopresipitat (hedef fibrinojen ≥ 200 mg/dL) + lökofiltreli ES + gerekirse IV Traneksamik asit / seçili dirençli vakada rFVIIa uygula!',
      '3. ACİL PULSE STEROİD + TDP’Lİ TPE + VV-ECMO DEĞERLENDİRMESİ: Fazla kristaloid yüklemeden Noradrenalinle OAB’yi koru; yüksek doz IV Metilprednizolon (500–1.000 mg) + acil TDP replasmanlı plazmaferez başlat; konvansiyonel ventilasyona yanıtsız refrakter hipoksemide derhal heparinsiz VV-ECMO ekibini devreye al!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=ards',
    portalEmergencyLabel: 'ARDS Akciğer Koruyucu Ventilasyon & VV-ECMO Protokolünü Aç',
  },
  quickChecklist: [
    'Anti-GBM / ANCA (çift-pozitiflik!) titreleri, hemoptizi/akciğer grafisi, seri Hb ve son TPE replasman sıvısı (TDP vs albümin) doğrulandı',
    'Aktif DAH, pozitif Anti-GBM veya aktif RPGN’de elektif cerrahi ertelendi',
    'PT/aPTT, fibrinojen (≥ 150–200 mg/dL), trombosit ve TPE sitratına bağlı direkt kan gazı iCa²⁺ kontrol edildi; aktif DAH’ta sistemik heparin ve nöroaksiyel blok dışlandı',
    'TPE + Siklofosfamid nedeniyle Süksinilkolin ve Mivakuryum kesinlikle dışlandı (Sisatrakuryum/Atrakuryum veya Roküronyum + TOF ≥ 0,95!)',
    'Geniş ETT (≥ 8,0 mm), fiberoptik bronkoskop, akciğer koruyucu TV (4–6 mL/kg) + yüksek PEEP, en düşük güvenli FiO₂ ve sıkı sıvı kısıtlaması planlandı',
    'HPA stres doz IV Hidrokortizon (50–100 mg), NSAİİ/HES yasağı, lökofiltreli ES/TDP ve gerekirse heparinsiz/sitratlı CRRT hazırlandı',
  ],
  contextualLinks: [
    {
      label: 'Glomerülonefrit & RPGN (Nefritik Sendrom · TPE & Siklofosfamid Kuralları)',
      href: '#arac=comorbidities&sub=glomerulonephritis',
      badge: 'Renal',
    },
    {
      label: 'Granülomatoz Polianjiit — GPA (ORPHA:900 · Çift-Pozitif ANCA & Alveoler Hemoraji)',
      href: '#arac=comorbidities&sub=granulomatosis-with-polyangiitis',
      badge: 'Öksüz',
    },
    {
      label: 'ARDS (Diffüz Alveoler Hemorajide Akciğer Koruyucu TV 4–6 mL/kg · Yüksek PEEP & VV-ECMO)',
      href: '#arac=comorbidities&sub=ards',
      badge: 'Solunum',
    },
    {
      label: 'Akut Solunum Yetmezliği (Masif Hemoptizi & Hipoksemik Solunum Yönetimi)',
      href: '#arac=comorbidities&sub=acute-respiratory-failure',
      badge: 'Solunum',
    },
    {
      label: 'Akut Böbrek Hasarı — ABH (Kresentik RPGN · Organ-Bağımsız Ajanlar & CRRT)',
      href: '#arac=comorbidities&sub=acute-kidney-injury',
      badge: 'Renal',
    },
    {
      label: 'Prismaflex CRRT Takip Rehberi (Aktif DAH’ta Heparinsiz / Bölgesel Sitratlı CVVHDF)',
      href: '#arac=icu&sub=crrt',
      badge: 'YBÜ · CRRT',
    },
    {
      label: 'Renal Transplantasyon (Anti-GBM Negatiflik Bekleme Süresi & Greft Koruması)',
      href: '#arac=comorbidities&sub=renal-transplant',
      badge: 'Renal',
    },
    {
      label: 'Adrenal Kriz Protokolü (Pulse Metilprednizolonda HPA Stres Steroidi)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil',
    },
    {
      label: 'Hidrokortizon Protokolü (Perioperatif HPA Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Sıvı Yüklemeden OAB ≥ 65–70 Koruma)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Remifentanil Protokolü (Öksürüksüz, Organ-Bağımsız Güvenli Analjezi)',
      href: '#tedavi=remifentanil',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases — Chapter 10: Anti-GBM Antibody Glomerulonephritis. Kidney Int. 2021;100(4S):S231–S238.',
      type: 'guideline',
      note: 'Anti-GBM hastalığında acil günlük TPE (aktif DAH/biyopside TDP replasmanı!), pulse Metilprednizolon + Siklofosfamid, çift-pozitif ANCA ve nakil öncesi 6 ay antikor negatifliği kuralı.',
    },
    {
      citation:
        'McAdoo SP, Pusey CD. Anti-Glomerular Basement Membrane Disease. Clin J Am Soc Nephrol. 2017;12(7):1162–1172 & Orphanet ORPHA:375 (Goodpasture Syndrome).',
      type: 'orphan',
      note: 'Tip IV kollajen α3 patofizyolojisi, sigara/enfeksiyon/sıvı yüküyle DAH alevlenmesi, %20–35 ANCA çift-pozitifliği ve prognoz.',
    },
    {
      citation:
        'Connelly-Smith L, et al. ASFA Therapeutic Apheresis Guidelines (9th Special Issue). J Clin Apher. 2023 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'Aktif DAH’ta geniş ETT + PEEP tamponadı, en düşük güvenli FiO₂, TPE + Siklofosfamid psödokolinesteraz düşüşü ve heparinsiz CRRT/VV-ECMO ilkeleri.',
    },
  ],
};
