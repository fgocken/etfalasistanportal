import { ComorbidityDefinition } from '../../types/comorbidities';

export const mitralStenosis: ComorbidityDefinition = {
  id: 'mitral-stenosis',
  name: 'Mitral Stenoz (Mitral Darlığı — MS)',
  englishName: 'Mitral Stenosis (MS) — Perioperative Hemodynamic & Pulmonary Vascular Management',
  shortCode: 'MS',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'MS',
    'Mitral Stenoz',
    'Mitral Darlığı',
    'Mitral Darlık',
    'Mitral Stenosis',
    'Romatizmal Kapak',
    'MVA',
    'PMC',
    'PMBV',
    'INVICTUS',
    'Flash Pulmoner Ödem',
    'Ortner Sendromu',
    'Kapak Hastalığı',
  ],
  tags: [
    { label: 'HR 55–70 (Taşikardi YASAK!)', tone: 'rose' },
    { label: 'İnce Övolemi · PVR Düşük', tone: 'sky' },
    { label: 'SPAP > 50 → Önce PMC', tone: 'amber' },
    { label: 'Romatizmal AF: Varfarin (DOAC Yok)', tone: 'indigo' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · ESC/ESAIC 2022 · AHA/ACC 2024 · ESC/EACTS 2025 · INVICTUS',
  summary:
    'Mitral stenozda (çoğunlukla romatizmal kökenli) daralmış mitral kapak sol ventrikülün diyastolik doluşunu kısıtlar; sol atriyum basıncı (LAP) yükselir ve zamanla pulmoner hipertansiyon, sağ ventrikül (RV) yetmezliği ve atriyal fibrilasyon gelişir. Anestezi yönetiminin mutlak merkezi; kalp hızını yavaş tutarak diyastolik doluş süresini korumak (HR 55–70/dk), ince sıvı dengesiyle flash pulmoner ödemden kaçınmak ve PVR artışını (hipoksi, hiperkapni, asidoz, N₂O) önlemektir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) TAŞİKARDİYE (HR > 80–90/dk) ASLA İZİN VERME — diyastol süresi kısaldığı anda transmitral gradyent ve sol atriyum basıncı katlanarak yükselir → saniyeler-dakikalar içinde FLASH PULMONER ÖDEM ve düşük kalp debisi gelişir! 2) Aşırı sıvı yüklemesi veya ani Trendelenburg’dan kaçın! 3) PVR’yi fırlatan hipoksi, hiperkapni, asidoz ve N₂O’dan kaçın (akut RV yetmezliği!). 4) Hipotansiyonda taşikardi yapan Efedrin yerine saf α₁-agonist (Fenilefrin) veya Noradrenalin kullan!',
  },
  cockpitHighlights: [
    {
      label: 'Kalp Hızı (1. Öncelik!)',
      value: '55 – 70 atım/dk · SİNÜS / Hız Kontrol',
      detail: 'Diyastolik doluş süresini uzatmak esastır; taşikardi ve hızlı AF hızla flash pulmoner ödem yapar',
      tone: 'rose',
    },
    {
      label: 'Ön Yük & SVR Dengesi',
      value: 'İnce Övolemi · SVR Korunmuş',
      detail: 'Ne fazla sıvı (pulmoner ödem!) ne hipovolemi (sabit düşük debi!); 1. basamak vazopressör: Fenilefrin',
      tone: 'sky',
    },
    {
      label: 'PVR & Sağ Ventrikül',
      value: 'PVR DÜŞÜK TUT (N₂O Kullanma)',
      detail: 'Hipoksi, hiperkapni, asidoz, ağrı, hipotermi ve aşırı PEEP akut pulmoner HT / RV krizini tetikler',
      tone: 'amber',
    },
    {
      label: 'Cerrahi Erteleme (ESC/AHA)',
      value: 'MVA ≤ 1,5 cm² + Semptom / SPAP > 50',
      detail: 'Orta-yüksek riskli elektif cerrahi öncesi Perkütan Mitral Komissürotomi (PMC) / cerrahi değerlendirilir',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Transmitral Akım ve Diyastol Süresi Matematiği (Gorlin İlişkisi): Transmitral basınç gradyenti, kapak üzerinden geçen akım hızının KARESİ ile orantılıdır. Kalp hızı arttığında diyastol süresi orantısız biçimde kısalır; aynı kalp debisini dar kapaktan (MVA ≤ 1,5 cm²) daha kısa sürede geçirmek için sol atriyum basıncı (LAP) dramatik şekilde fırlamak zorunda kalır ve pulmoner kapiller basınç > 25 mmHg’yi aştığında ani flash pulmoner ödem gelişir.',
    'Sol Ventrikül Genellikle “Korunmuştur”, Asıl Yük Sağ Ventriküldedir: İzole MS’de sol ventrikül kronik düşük ön yük (underfilled) altındadır ve sistolik fonksiyonu çoğunlukla normaldir. Kronik geriye doğru basınç yansıması önce pasif, ardından reaktif/sabit pulmoner hipertansiyon, triküspit yetmezliği ve sağ ventrikül (RV) yetmezliği doğurur.',
    'Atriyal Fibrilasyon & Tromboemboli Riski: Genişlemiş sol atriyum AF’ye zemin hazırlar (%40+ olgu); sinüs ritmindeki hastada ani başlayan hızlı AF hem atriyal katkıyı (LV doluşunun ~%20–30’u) hem diyastol süresini aynı anda yok ederek akut dekompansasyon yaratır. Sol atriyal apendiks (LAA) trombüs riski çok yüksektir (INVICTUS: romatizmal MS+AF’de VKA/Varfarin zorunludur!).',
    'Düşük Gradyentli Ciddi MS Tuzağı (ESC/EACTS 2025): Ortalama transmitral gradyent kalp hızına ve debiye sıkı bağımlıdır. Yavaş kalp hızında veya düşük atım hacminde ortalama gradyent < 10 mmHg (hatta < 5 mmHg) ölçülse bile MVA ≤ 1,5 cm² ile gerçek ciddi MS bulunabilir; gradyent her zaman o anki kalp hızıyla birlikte yorumlanmalıdır.',
  ],
  severityClassification: {
    title: 'Ekokardiyografik Mitral Stenoz Şiddeti (ACC/AHA 2020 · ESC/EACTS 2025)',
    rows: [
      {
        stage: 'İlerleyici (Hafif–Orta) MS',
        criteria: 'MVA > 1,5 cm² · PHT < 150 ms · Ort. Gradyent genellikle < 5 mmHg (HR 60–80’de)',
        anestheticImplication: 'Semptom ve pulmoner HT yoksa elektif cerrahi ertelenmez; yine de taşikardiden kaçınılır.',
      },
      {
        stage: 'Klinik Olarak Ciddi MS (Müdahale Eşiği)',
        criteria: 'MVA ≤ 1,5 cm² · PHT ≥ 150 ms · Ort. Gradyent genellikle 5–10+ mmHg (HR bağımlı)',
        anestheticImplication: 'Asemptomatik + SPAP < 50 mmHg ise sıkı hız kontrolüyle cerrahi yapılabilir; semptomatik veya SPAP > 50 mmHg ise önce PMC/kapak cerrahisi önerilir.',
      },
      {
        stage: 'Çok Ciddi (Kritik) MS',
        criteria: 'MVA ≤ 1,0 cm² · PHT ≥ 220 ms · Ort. Gradyent > 10 mmHg · Çoğunlukla SPAP > 50 mmHg',
        anestheticImplication: 'En yüksek perioperatif pulmoner ödem ve RV yetmezliği riski; elektif cerrahi öncesi mutlaka Kalp Takımı / PMC değerlendirilir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '“Yavaş Kalp Hızı Her Şeydir”: HR 55–70/dk Bandında Kal (Diyastol Süresini Koru)',
      content:
        'Ağrı, anksiyete, yüzeyel anestezi, laringoskopi, atropin, efedrin, ketamin veya hipovolemi kaynaklı en küçük taşikardi atağı bile sol atriyum basıncını hızla artırarak akut pulmoner ödemi tetikler. Kronik hız kontrol ilaçları (β-bloker, diltiazem/verapamil, digoksin) ameliyat sabahı kesinlikle verilmeli; intraoperatif taşikardide Esmolol ilk seçenektir.',
    },
    {
      number: 2,
      title: 'Sıvı Yönetiminde Bıçak Sırtı Övolemi: Aşırı Sıvı = Pulmoner Ödem, Hipovolemi = Düşük Debi',
      content:
        'Rutin bol kristalloid yüklemesi yapma! Dar mitral kapak nedeniyle sol atriyum basıncı zaten yüksektir; hızlı 1 L sıvı bolusu veya dik Trendelenburg pozisyonu anında flash pulmoner ödem oluşturabilir. Buna karşılık derin hipovolemi de transmitral doluş basıncını azaltıp debiyi düşürür — küçük kontrollü boluslarla (100–200 mL) titre et.',
    },
    {
      number: 3,
      title: 'Hipotansiyonda Saf α₁-Agonist (Fenilefrin) veya Noradrenalin Seç; Efedrinden Kaçın',
      content:
        'Fenilefrin SVR’yi ve diyastolik basıncı toparlarken refleks bradikardiyle diyastolik doluş süresini de uzatır (ancak ciddi pulmoner HT/RV yetmezliği baskınsa PVR artışı açısından düşük doz Noradrenalin veya Vazopressin daha avantajlıdır!). Efedrin taşikardi yaptığı için kaçınılır.',
    },
    {
      number: 4,
      title: 'PVR’yi Yükselten Tüm Tetikleyicilerden (Hipoksi, Hiperkapni, Asidoz, N₂O, Aşırı PEEP) Kaçın',
      content:
        'Özellikle SPAP > 40–50 mmHg olan hastalarda sağ ventrikül ard yüküne son derece hassastır. Normokapni/hafif hipokapni, iyi oksijenasyon, normotermi, derin analjezi ve N₂O’suz anestezi standarttır.',
    },
    {
      number: 5,
      title: 'Romatizmal MS + AF Hastasında Antikoagülasyon VARFARİN’dir (INVICTUS) — Nöraksiyel Zamanlamaya Dikkat',
      content:
        'Romatizmal kalp hastalığına bağlı AF’de DOAC’lar (rivaroksaban vb.) VKA’ya (Varfarin) göre daha yüksek inme ve mortaliteyle sonuçlandığı için (INVICTUS, NEJM 2022) bu hastalar Varfarin kullanır. Pre-op INR, yüksek tromboemboli riskinde DMAH/UFH köprülemesi ve nöraksiyel blok öncesi ASRA 2025 süreleri titizlikle yönetilmelidir.',
    },
    {
      number: 6,
      title: 'Yeni Başlayan Hızlı AF’de Acil Kardiyoversiyon; Kronik AF’de LAA Trombüsünü Unutma',
      content:
        'Sinüs ritminde girdiği ameliyatta yeni hızlı AF + hemodinamik çöküş/pulmoner ödem gelişirse derhal senkronize DC kardiyoversiyon uygulanır. Ancak kronik AF’li hastada sol atriyal apendiks (LAA) trombüsü olabileceğinden acil şok gereksinimi dışında ritim yerine sıkı hız kontrolü (Esmolol / Diltiazem / Amiodaron) tercih edilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı (Mutlak 1. Öncelik)',
      direction: 'down',
      target: '55 – 70 atım/dk (AF’de ventrikül yanıtı < 75/dk)',
      rationale:
        'Diyastolik doluş süresinin kısalması transmitral gradyenti karesiyle artırıp ani flash pulmoner ödem oluşturur.',
    },
    {
      parameter: 'Kardiyak Ritim',
      direction: 'stable',
      target: 'Sinüs ritmi korunmalı (kronik AF’de sıkı hız kontrolü)',
      rationale:
        'Sinüs ritmindeki MS hastasında ani AF gelişimi hem atriyal katkıyı hem diyastol süresini ortadan kaldırarak akut şok yapar.',
    },
    {
      parameter: 'Ön Yük (Preload / Sıvı)',
      direction: 'stable',
      target: 'Dar Övolemi Bandı (Aşırı yükleme = Pulmoner Ödem · Açık = Düşük Debi)',
      rationale:
        'Sol ventrikül doluşu için yeterli LAP gerekir ama eşik aşıldığı anda pulmoner kapiller filtrasyon hızla ödem yapar.',
    },
    {
      parameter: 'Ard Yük (SVR)',
      direction: 'up',
      target: 'Normal – Korunmuş (Ani düşüş ve refleks taşikardiden kaçın)',
      rationale:
        'Sabit kısıtlı atım hacmi nedeniyle vazodilatasyon tansiyonu düşürür ve tehlikeli refleks taşikardi tetikler.',
    },
    {
      parameter: 'Pulmoner Vasküler Direnç (PVR) & RV',
      direction: 'down',
      target: 'PVR Düşük Tut (SpO₂ ≥ %95 · Normokapni · pH normal · N₂O yok)',
      rationale:
        'Kronik pulmoner HT zemininde ani PVR artışı akut sağ ventrikül yetmezliği ve kardiyak arreste yol açar.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Hız Kontrol Ajanları (β-Blokerler, Diltiazem/Verapamil, Digoksin)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI MUTLAKA DEVAM',
        timing: 'Sabah az su ile al (asla atlama!)',
        rationale:
          'Perioperatif taşikardi ve hızlı ventrikül yanıtlı AF’yi önlemenin en güçlü kalkanıdır.',
      },
      {
        drugClass: 'Varfarin (VKA — Romatizmal MS + AF / Önceki Emboli / Dev LA)',
        action: 'individualize',
        actionLabel: 'INR & KÖPRÜLEME PLANLA (ASRA 2025)',
        timing: 'Yüksek kanama riskli cerrahide 5 gün önce kes + yüksek tromboemboli riskinde (MS+AF!) terapötik DMAH/UFH köprülemesi Kardiyoloji ile planlanır',
        rationale:
          'INVICTUS (NEJM 2022): Romatizmal MS+AF’de VKA standarttır (DOAC kontrendike). Nöraksiyel blok için normal INR ve DMAH bekleme süreleri şarttır.',
      },
      {
        drugClass: 'Diüretikler (Furosemid vb.)',
        action: 'individualize',
        actionLabel: 'KONJESYON DURUMUNA GÖRE',
        timing: 'Pulmoner konjesyon/ödem varsa devam; kuru/övolemik hastada sabah aşırı hipovolemi ve hipokalemiye dikkat (K⁺ > 4,0 mEq/L hedefle!)',
        rationale: 'Hipokalemi AF ve digoksin toksisitesi/ventriküler aritmi riskini artırır.',
      },
    ],
    avoid: [
      {
        agent: 'Taşikardi Yapan İlaçlar (Efedrin, Ketamin, Pankuronyum, Rutin Atropin/Glikopirolat, İzoproterenol)',
        detail:
          'Kalp hızını artırarak diyastol süresini kısaltır ve saniyeler-dakikalar içinde flash pulmoner ödemi tetikler.',
        alternative: 'İndüksiyonda Etomidat/Opioid; NMB için Roküronyum/Veküronyum/Sisatrakuryum; vazopressör için Fenilefrin/Noradrenalin; NMB reversalinde antikolinerjik taşikardi yapmayan Sugammadeks!',
      },
      {
        agent: 'Azot Protoksit (N₂O)',
        detail: 'Pulmoner vasküler direnci (PVR) artırarak eşlik eden pulmoner hipertansiyonu ve sağ ventrikül yükünü kötüleştirir.',
        alternative: 'O₂ / Medikal Hava karışımı ile Sevofluran veya TIVA.',
      },
      {
        agent: 'Tek-Doz Yüksek Spinal Anestezi (Hızlı Sempatik Blok)',
        detail:
          'Ani venodilatasyon (ön yük kaybı) + SVR düşüşü + refleks taşikardi kombinasyonu ciddi MS’de şiddetli hemodinamik çöküş yapar.',
        alternative: 'Genel anestezi, periferik sinir bloğu veya (özellikle obstetride!) yavaş ve küçük dozlarda titre edilen epidural anestezi.',
      },
      {
        agent: 'Obstetrikte Hızlı IV Oksitosin Bolusu & Ergometrin / Karboprost (PGF₂α)',
        detail:
          'Hızlı Oksitosin bolusu ani SVR düşüşü + refleks taşikardi + PVR artışı yapar; Ergometrin ve Karboprost ise şiddetli sistemik/pulmoner vazokonstriksiyon ile flash pulmoner ödem ve RV krizini tetikler.',
        alternative: 'Oksitosini çok yavaş dilüe infüzyonla titre et (bolus yapma!).',
      },
    ],
    caution: [
      {
        agent: 'Neostigmin + Atropin/Glikopirolat Reversali',
        detail: 'Antikolinerjik bileşen ani taşikardi tetikleyebilir; ciddi MS’de Roküronyum + Sugammadeks çok daha güvenlidir.',
      },
      {
        agent: 'Hızlı Propofol Bolusu & Yüksek PEEP',
        detail: 'Hem venöz dönüşü hem SVR’yi ani düşürerek refleks taşikardiye yol açabilir; yavaş titre edilmeli ve düşük-orta PEEP (5 cmH₂O) tercih edilmelidir.',
      },
    ],
    preferred: [
      {
        agent: 'İndüksiyon & Laringoskopi Kontrolü: Etomidat + Yüksek Doz Opioid (Fentanil / Sufentanil / Remifentanil) + IV Lidokain / Esmolol + Roküronyum',
        detail: 'Entübasyon sırasındaki sempatik taşikardiyi kusursuz baskılarken SVR’yi korur.',
      },
      {
        agent: 'Hipotansiyon Tedavisi: Fenilefrin (izole MS’de 1. basamak — HR düşürücü refleks avantajı!) veya Noradrenalin / Vazopressin (ciddi Pulmoner HT + RV yetmezliği baskınsa)',
        detail: 'Kalp hızını artırmadan OAB’yi ve sağ ventrikül koroner perfüzyonunu korur.',
      },
      {
        agent: 'İntraoperatif Taşikardi / Hızlı AF Kontrolü: Esmolol (kısa etkili β₁-bloker) · Amiodaron (yapısal kalp/düşük EF/dirençli AF’de)',
        detail: 'Esmolol hızla diyastol süresini geri kazandırır (ağır RV yetmezliği / bronkospazm varsa dikkatle titre edilir).',
      },
      {
        agent: 'Doğum Analjezisi & Seçilmiş Cerrahi: Yavaş Titre Epidural Analjezi (antikoagülasyon uygunsa)',
        detail: 'Ağrıya bağlı katekolamin taşikardisini ve SVR artışını önleyerek MS’li gebede en koruyucu yaklaşımdır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Orta–Ciddi Romatizmal MS (MVA ≤ 1,5 cm²) + Semptomlar VEYA SPAP > 50 mmHg — Elektif Orta/Yüksek Riskli Cerrahi',
      decision: 'defer',
      decisionLabel: 'KESİN ERTELE · ÖNCE PMC / KAPAK GİRİŞİMİ',
      detail:
        'ESC 2022 (Class I) & AHA/ACC 2024: Elektif orta-yüksek riskli non-kardiyak cerrahi ertelenmeli ve uygun anatomide Perkütan Mitral Komissürotomi (PMC/PMBV) veya cerrahi kapak girişimi öncelikle yapılmalıdır.',
    },
    {
      condition: 'Asemptomatik Ciddi MS (MVA ≤ 1,5 cm²) + SPAP < 50 mmHg',
      decision: 'proceed',
      decisionLabel: 'SIKI HIZ KONTROLÜYLE İLERLENEBİLİR',
      detail:
        'AHA/ACC 2024 & ESC 2022: Düşük-orta riskli cerrahi sıkı kalp hızı kontrolü (55–70/dk), ince sıvı dengesi ve invaziv monitörizasyonla güvenle yapılabilir.',
    },
    {
      condition: 'Son 12 Ay İçinde TTE Yokluğu veya Yeni Başlayan Dispne / Hemoptizi / Hızlı AF',
      decision: 'defer',
      decisionLabel: 'ÖNCE TTE & HIZ KONTROLÜ (ELEKTİF)',
      detail: 'MVA, ortalama gradyent (HR ile birlikte), SPAP, RV fonksiyonu ve LAA trombüsü değerlendirilmeden elektif vakaya girilmez.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Efor dispnesi, ortopne, PND, hemoptizi (pulmoner venöz hipertansiyon), çarpıntı/AF ve ses kısıklığı (Ortner Sendromu — dev sol atriyumun sol rekürren laringeal sinire basısı!) sorgulanmalıdır.',
        'Antikoagülasyon öyküsü (Varfarin + INR) ve geçmiş tromboembolik olaylar/inme mutlaka kaydedilmelidir.',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE): MVA (3D planimetri/PHT), ortalama gradyent (ve ölçüm sırasındaki kalp hızı!), SPAP, RV sistolik fonksiyonu (TAPSE), eşlik eden MY/TY ve sol atriyum boyutu.',
        '12-Derivasyonlu EKG: Sinüs ritmi (P mitrale) vs Atriyal Fibrilasyon ve bazal ventrikül hızı, sağ aks/RVH bulguları.',
        'INR / Koagülasyon (Varfarin köprüleme için!), Serum K⁺ & Mg²⁺ (hipokalemi hızlı AF ve digoksin toksisitesini tetikler!) ve Hemogram (anemi taşikardi yaparak MS’yi hızla dekompanse eder!).',
      ],
      optimizationAndConsults: [
        'Semptomatik veya SPAP > 50 mmHg olgularda Kalp Takımı (PMC uygunluğu — Wilkins skoru, LAA trombüsü ve eşlik eden MY derecesi) değerlendirmesi; yüksek riskli vakada post-op YBÜ/HDU yatağı planlaması.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel Anestezi: Etomidat/opioid bazlı yavaş indüksiyon, Sevofluran (N₂O YOK!) veya TIVA, Roküronyum + Sugammadeks. Laringoskopi öncesi derin analjezi + gerekirse profilaktik Esmolol ile taşikardiyi kesinlikle engelle.',
        'Rejyonal Anestezi: Periferik sinir blokları ve (INR/DMAH güvenlik süreleri tam karşılanıyorsa!) yavaş titre edilen epidural anestezi iyi seçeneklerdir; tek-doz standart spinalden kaçın.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG + Ciddi MS (MVA ≤ 1,5 cm²), SPAP > 50 mmHg veya orta-yüksek riskli cerrahide Pre-indüksiyon İnvaziv Arteriyel Kateter + göğüste hazır defibrilatör/kardiyoversiyon pedleri.',
        'Ağır pulmoner HT / RV disfonksiyonu veya majör sıvı şiftli cerrahide SVK ve TEE (LV doluşu, RV fonksiyonu, LAA trombüsü ve gerçek zamanlı sıvı rehberliği!) son derece değerlidir. *Not: Pulmoner arter kateteri (PAC) kullanılırsa PCWP sol atriyum basıncını yansıtır ama LVEDP’yi FAZLA gösterir; ciddi pulmoner HT’de pulmoner arter rüptürü riski nedeniyle balon şişirmede aşırı dikkat gerekir!*',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi Esmolol, Fenilefrin (ve ciddi PHT varsa Noradrenalin/Vazopressin) hazır olmalıdır.',
        'Cerrahi boyunca HR 55–70/dk, normokapni (EtCO₂ 32–36 mmHg), SpO₂ ≥ %95, normotermi ve dar övolemi korunur.',
      ],
      ventilationFluidPosition: [
        'Pozisyon: Dik Trendelenburg veya litotomi bacak kaldırması ani santral venöz dönüş artışıyla (ototransfüzyon) flash pulmoner ödem yapabilir — pozisyonu yavaş ver ve hemodinamiyi anlık izle.',
        'Ventilasyon: Hipoksi, hiperkapni ve aşırı PEEP’ten (PVR ↑) kaçın; düşük tidal volüm + orta PEEP (4–6 cmH₂O) ile yeterli oksijenasyonu koru.',
      ],
      emergenceAndExtubation: [
        'Ekstübasyon dönemi (ağrı, öksürük, ajitasyon, hiperkapni, titreme) MS hastasında taşikardi ve flash pulmoner ödemin en sık tetiklendiği andır! Etkin multimodal analjezi, normotermi ve gerekirse düşük doz Esmolol/Remifentanil ile yumuşak ekstübasyon şarttır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Ciddi MS veya pulmoner HT hastaları post-op ilk 24–48 saat (üçüncü boşluk sıvı mobilizasyonu ve ağrı taşikardisi dönemi!) telemetrili HDU/YBÜ’de izlenmelidir.',
        'PACU’da baş yükseltilmiş pozisyon (semi-Fowler), oksijen desteği, sıkı kalp hızı kontrolü ve negatif/dengeli sıvı dengesi sürdürülür.',
      ],
      analgesiaStrategy: [
        'Etkin analjezi taşikardiyi önlediği için hayatidir (parasetamol, rejyonal blok/epidural, titre opioid); KKY/pulmoner ödem eğiliminde NSAİİ’lerden kaçının.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Kronik β-bloker/hız kontrolü ve (cerrahi hemostaz sağlandığında) antikoagülasyon (Varfarin + gerekirse DMAH köprüsü) gecikmeden yeniden başlatılmalıdır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ms-obstetric-and-invictus',
      title: 'Gebelik/Doğumda Mitral Stenoz & INVICTUS Antikoagülasyon Kuralı',
      badge: 'Yüksek Verimli Klinik İnci',
      tone: 'indigo',
      items: [
        'Gebelikte En Kötü Tolere Edilen Edinsel Kapak Hastalığı: Gebelikteki +%40–50 plazma hacim artışı, +%15–25 kalp hızı artışı ve özellikle DOĞUMUN 3. EVRESİNDEKİ ani ~500 mL uterin ototransfüzyon (ve kaval dekompresyon), ciddi MS’li gebede doğum anında ve ilk 24–72 saatte fulminan flash pulmoner ödemin en sık nedenidir.',
        'Doğumda Yavaş Titre Epidural Analjezi Koruyucudur: Doğum ağrısının tetiklediği sempatik taşikardiyi baskıladığı için (INR/antikoagülasyon uygunsa) erken dönemde yavaş titre edilen düşük konsantrasyonlu epidural analjezi + yardımcı ikinci evre (ıkınmasız/Valsalva’sız doğum) altın standarttır. Hızlı IV Oksitosin bolusu, Ergometrin ve Karboprost’tan kesinlikle kaçınılır.',
        'INVICTUS RKÇ (Connolly et al., NEJM 2022; n=4.531): Romatizmal kalp hastalığına bağlı AF’de VKA (Varfarin), Rivaroksaban’a kıyasla inme/sistemik emboli ve vasküler mortalite birleşik sonlanımında anlamlı üstün bulunmuştur (majör kanama artışı olmadan) → Romatizmal MS+AF’de DOAC’lar kullanılmaz, Varfarin standarttır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Mitral Stenozda Akut Flash Pulmoner Ödem & Hızlı AF / Sağ Ventrikül Krizi',
    subtitle: 'Taşikardi / yeni hızlı AF / sıvı yüklenmesi sonrası ani hipoksemi, pembe köpüklü sekresyon ve şok',
    triggers: [
      'Ağrı, yüzeyel anestezi, ateş, anemi veya ilaç kaynaklı taşikardi (HR > 90–100/dk)',
      'Yeni başlayan hızlı ventrikül yanıtlı Atriyal Fibrilasyon (AF)',
      'Hızlı IV sıvı yüklemesi, Trendelenburg pozisyonu veya doğum sonrası ototransfüzyon',
      'Hipoksi, hiperkapni, asidoz veya N₂O kaynaklı akut PVR artışı ve RV yetmezliği',
    ],
    recognition: [
      'Ani SpO₂ düşüşü, havayolu basınçlarında sert artış (azalmış akciğer kompliyansı), oskültasyonda yaygın raller, endotrakeal tüpten pembe köpüklü sekresyon, EtCO₂ düşüşü ve hipotansiyon.',
      'EKG’de sinüs taşikardisi veya yeni hızlı AF (> 110–130/dk); TEE’de belirgin dilate LA, yüksek transmitral gradyent ve dilate/hipokinetik RV.',
    ],
    immediateSteps: [
      '1. HIZI SANİYELER İÇİNDE DÜŞÜR (EN ACİL ADIM!): Yeni başlayan hızlı AF + hemodinamik çöküş varsa DERHAL senkronize DC kardiyoversiyon (100–200 J bifazik) uygula! Sinüs taşikardisi veya kronik hızlı AF’de IV Esmolol (0,5 mg/kg yavaş bolus + 50–200 mcg/kg/dk infüzyon) veya Amiodaron (150 mg IV 10 dk’da) ile HR’yi < 80/dk’ya çek.',
      '2. OKSİJENASYON & PVR’Yİ DÜŞÜR: %100 O₂ ver, N₂O’yu derhal kapat, anestezi/analjeziyi derinleştir, hipoksemi/hiperkapni/asidozu hızla düzelt ve uyanık hastada başı yükselt + NIV/CPAP başlat.',
      '3. ÖN YÜKÜ AZALT (PULMONER ÖDEM): Tüm IV sıvıları durdur, bacakları indir (ters Trendelenburg/oturur), IV Furosemid (20–40 mg) ve KB izin veriyorsa dikkatli IV Nitrogliserin (venodilatasyon ile LAP ↓) başla.',
      '4. HİPOTANSİYON / RV YETMEZLİĞİ DESTEĞİ: OAB < 65 mmHg ise taşikardi yapmayan Fenilefrin veya (ciddi PHT/RV yetmezliği eşlik ediyorsa) Noradrenalin ± Vazopressin infüzyonu başla; refrakter RV krizinde inhale Nitrik Oksit (iNO) / inhale iloprost ve inodilatör (Milrinon — sistemik vazopressör eşliğinde) değerlendir.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Anestezi Acilleri: Malign Aritmiler & Acil Kardiyoversiyon Protokolünü Aç',
  },
  quickChecklist: [
    'Son 12 ay içi TTE görüldü: MVA (≤ 1,5 cm²?), ort. gradyent + eşzamanlı HR, SPAP (> 50 mmHg?), RV fonksiyonu ve MY/TY.',
    'Semptom + SPAP > 50 mmHg varsa elektif orta-yüksek riskli cerrahi öncesi PMC/Kalp Takımı değerlendirildi.',
    'Kronik hız kontrolü (β-bloker/KKB/digoksin) ameliyat sabahı verildi; Varfarin INR ve DMAH köprüleme planlandı.',
    'Serum K⁺ (> 4,0 mEq/L), Mg²⁺ ve Hb optimize edildi; N₂O, Efedrin, Ketamin ve tek-doz spinal plandan çıkarıldı.',
    'Pre-indüksiyon arteriyel hat, göğüste hazır defibrilatör pedleri, Esmolol ve Fenilefrin/Noradrenalin hazır.',
    'Dar sıvı dengesi, normokapni/normotermi ve post-op 24–48 saat HDU/YBÜ izlemi planlandı.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & Kardiyoversiyon', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Antitrombotik & Rejyonal Matris (ASRA 2025)', href: '#arac=preop&sub=antithrombotic-matrix', badge: 'Varfarin' },
    { label: 'Esmolol Protokolü', href: '#tedavi=esmolol', badge: 'İlaç' },
    { label: 'Noradrenalin Protokolü', href: '#tedavi=norepinephrine', badge: 'İlaç' },
    { label: 'Nitrogliserin Protokolü', href: '#tedavi=glyceryl-trinitrate', badge: 'İlaç' },
    { label: 'Aort Stenozu (Karşılaştırma)', href: '#arac=comorbidities&sub=aortic-stenosis', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery (endorsed by ESAIC). Eur Heart J. 2022;43(39):3826–3924.',
      note: 'Orta-ciddi romatizmal MS (MVA ≤ 1,5 cm²) + semptom veya SPAP > 50 mmHg’de elektif cerrahi öncesi PMC/kapak müdahalesi (Class I).',
    },
    {
      type: 'guideline',
      citation:
        'Thompson A, Fleischmann KE, Smilowitz NR, et al. 2024 AHA/ACC/ACS/ASNC/HRS/SCA/SCCT/SCMR/SVM Guideline for Perioperative Cardiovascular Management for Noncardiac Surgery. Circulation / JACC. 2024.',
      note: 'Asemptomatik MS’de SPAP < 50 mmHg ile elektif cerrahi ve diyastolik doluş süresini koruyan sıkı kalp hızı yönetimi.',
    },
    {
      type: 'guideline',
      citation:
        'Vahanian A, Beyersdorf F, Praz F, et al. ESC/EACTS Guidelines for the management of valvular heart disease (2021 / 2025 Update) & Otto CM et al. 2020 ACC/AHA Valvular Heart Disease Guideline.',
      note: 'MVA ≤ 1,5 cm² klinik ciddi MS eşiği, 3D planimetri, düşük gradyentli ciddi MS ve PMC uygunluk kriterleri.',
    },
    {
      type: 'trial',
      citation:
        'Connolly SJ, Karthikeyan G, Ntsekhe M, et al.; INVICTUS Investigators. Rivaroxaban in Rheumatic Heart Disease–Associated Atrial Fibrillation. N Engl J Med. 2022;387(11):978–988.',
      note: 'n=4.531 RKÇ: Romatizmal kapak hastalığına bağlı AF’de VKA (Varfarin), Rivaroksaban’dan anlamlı üstün → DOAC kullanılmaz.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Valvular Heart Disease (Mitral Stenosis).',
      note: 'Diyastolik doluş süresi fizyolojisi, PVR/RV yönetimi, Ortner sendromu ve obstetrik mitral stenoz yönetimi.',
    },
  ],
};
