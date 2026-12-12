import { ComorbidityDefinition } from '../../types/comorbidities';

export const sinusTachycardia: ComorbidityDefinition = {
  id: 'sinus-tachycardia',
  name: 'Sinüs Taşikardisi (Fizyolojik · IST · POTS)',
  englishName: 'Sinus Tachycardia — Perioperative Differential Diagnosis, Compensatory Shock Trap & Targeted Rate Control',
  shortCode: 'Sinüs Taşikardisi',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'Sinüs Taşikardisi',
    'Sinus Tachycardia',
    'Taşikardi',
    'IST',
    'Uygunsuz Sinüs Taşikardisi',
    'POTS',
    'Postural Ortostatik Taşikardi',
    'İvabradin',
    'Aritmi',
  ],
  tags: [
    { label: 'ÖNCE NEDENİ TEDAVİ ET (Kör β-Bloker YASAK!)', tone: 'rose' },
    { label: 'KH ≈ 150/dk → 2:1 Atriyal Flutter Dışla!', tone: 'amber' },
    { label: 'Artan EtCO₂ + Taşikardi = Malign Hipertermi?', tone: 'indigo' },
    { label: 'IST & POTS Özel Yönetimi', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · ESC SVT 2019 · ACC/AHA/HRS SVT 2015 · ESC 2022 · Stoelting’s 8. Baskı',
  summary:
    'Sinüs taşikardisi (KH > 100 atım/dk; her dar QRS öncesinde DII/III/aVF’de pozitif sinüs P dalgası ve sabit 1:1 PR) birincil bir aritmi değil, neredeyse her zaman altta yatan fizyolojik stresin veya gizli bir acilin (hipovolemi/kanama, hipoksi/hiperkapni, yüzeyel anestezi/ağrı, sepsis, anafilaksi, malign hipertermi, tiroid fırtınası, feokromositoma) erken alarm sinyalidir. Anestezide en ölümcül hata, kompansatuar sinüs taşikardisini nedeni dışlamadan β-blokerle (Esmolol/Metoprolol) baskılamaktır; doğrudan hız kontrolü yalnızca sekonder şok nedenleri dışlandıktan sonra miyokard iskemisi, ciddi MS/AS/HCM veya tiroid fırtınası gibi seçilmiş durumlarda uygulanır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) KOMPANSATUAR SİNÜS TAŞİKARDİSİNDE KÖRLEMESİNE β-BLOKER (ESMOLOL / METOPROLOL) VERME — gizli kanama, hipovolemi, sepsis, anafilaksi, tamponad veya kardiyojenik şokta kalp debisini ayakta tutan tek kompansasyon taşikardidir; β-bloker anında KARDİYAK ARREST yapabilir! 2) AÇIKLANAMAYAN TAŞİKARDİ + ARTAN EtCO₂ = ERKEN MALİGN HİPERTERMİ ALARMI! 3) KALP HIZI TAM ~150/dk CİVARINDA DÜZENLİ İSE ÖNCE 2:1 ATRİYAL FLUTTER’I DIŞLA!',
  },
  ecgStrip: {
    patternId: 'sinus-tachycardia',
    title: 'Kalibreli EKG Ritim Şeridi — Sinüs Taşikardisi',
    leadLabel: 'Derivasyon II (DII)',
    heartRateLabel: 'KH: 136 atım/dk (> 100/dk)',
    keyFinding: 'Düzenli Dar QRS · Her QRS Önünde Pozitif Sinüs P (1:1) · R–R = 440 ms',
    metrics: [
      { label: 'Kalp Hızı', value: '136 atım/dk (R–R = 440 ms · > 100/dk)', highlight: true },
      { label: 'P Dalgası', value: 'DII/III/aVF Pozitif, aVR Negatif · 1:1 İletim', highlight: true },
      { label: 'PR / QRS', value: 'PR 140 ms (Normal) · QRS 80 ms (Dar)' },
      { label: 'Kritik Ayırıcı', value: 'KH ≈ 150/dk → 2:1 Atriyal Flutter / SVT Dışla!' },
    ],
    caption:
      'Sinüs taşikardisi kademeli hızlanır/yavaşlar (ani açılıp kapanmaz!) ve her dar QRS öncesinde normal sinüs P dalgası izlenir. Hız > 140–150/dk’ya çıktığında P dalgası önceki T dalgasının içine gömülebilir — vagal manevra veya 12-derivasyon EKG ile 2:1 Atriyal Flutter ve AVNRT’den ayrılır.',
  },
  cockpitHighlights: [
    {
      label: 'Mutlak 1. Kural',
      value: 'ÖNCE NEDENİ BUL & TEDAVİ ET',
      detail: 'ABC (hipoksi/hiperkapni) → Kanama/Hipovolemi → Ağrı/Yüzeyel Anestezi → İlaç/MH/Sepsis/Anafilaksi!',
      tone: 'rose',
    },
    {
      label: 'Ne Zaman Esmolol Verilir?',
      value: 'Şok/Hipovolemi Dışlandıysa + İskemi / MS',
      detail: 'Aktif ST depresyonu (KAH), ciddi MS (flash ödem!), AS/HCM veya Tiroid Fırtınasında titre IV Esmolol',
      tone: 'amber',
    },
    {
      label: 'EKG Ayırıcı Tanı Eşiği',
      value: 'KH ≈ 150/dk = 2:1 Flutter? · Ani = SVT?',
      detail: 'Sinüs taşikardisi kademeli artar/azalır; 150/dk sabit hızda testere dişi 2:1 flutter mutlaka aranmalıdır',
      tone: 'indigo',
    },
    {
      label: 'Özel Sendromlar (ESC 2019)',
      value: 'IST (İvabradin) · POTS (IV Hidrasyon!)',
      detail: 'POTS’ta pre-op IV sıvı yüklemesi, kronik ilaçların devamı ve ani pozisyon/hipovolemiden kaçınma esastır',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Fizyolojik Kompansasyon vs Miyokard O₂ Dengesi: Kalp hızı arttıkça (1) miyokard O₂ tüketimi yükselir ve (2) diyastol süresi orantısız biçimde kısaldığından koroner perfüzyon ve diyastolik ventrikül doluşu azalır. Sağlıklı genç kalp 130–140/dk’yı rahat tolere ederken; KAH, ciddi Mitral Stenoz, ciddi Aort Stenozu veya HCM’li hastada uzamış sinüs taşikardisi hızla Tip 2 MI veya flash pulmoner ödeme yol açar!',
    'Sistematik 5-Basamak İntraoperatif Ayırıcı Tanı: (1) Hipoksi / Hiperkapni / Pnömotoraks; (2) Hipovolemi / Gizli Kanama / Anemi / Anafilaksi / Sepsis / PE / Tamponad; (3) Ağrı / Yüzeyel Anestezi / Tıkalı Foley (Dolu Mesane) / Turnike; (4) İlaçlar (Atropin, Ketamin, Efedrin, Lokal Anestezik Adrenalin Emilimi, Desfluran, β-Agonist, β-Bloker/Alkol Çekilmesi); (5) Hipermetabolik Aciller (**Malign Hipertermi**, Tiroid Fırtınası, Feokromositoma, Serotonin Sendromu)!',
    'Özel Primer Alt Tipler (ESC 2019 SVT): **Uygunsuz Sinüs Taşikardisi (IST)** altta yatan sekonder neden olmadan istirahatte > 100/dk (24 saat ortalama > 90/dk) ile seyreder ve İvabradin’e iyi yanıt verir. **POTS (Postural Ortostatik Taşikardi Sendromu)** ise ayağa kalkınca ortostatik hipotansiyon olmadan KH ≥ 30/dk artış + otonomik disfonksiyonla karakterizedir ve hipovolemiye aşırı duyarlıdır!',
  ],
  severityClassification: {
    title: 'Sinüs Taşikardisi Klinik Alt Tipleri & Anestezi Yaklaşımı (ESC 2019 · Stoelting’s)',
    rows: [
      {
        stage: 'Fizyolojik / Sekonder Sinüs Taşikardisi (> %95 Olgu)',
        criteria: 'KH > 100/dk · Altta yatan neden (hipovolemi, ağrı, hipoksi, ateş, anemi, anksiyete, hipertiroidi, sepsis vb.)',
        anestheticImplication:
          'Doğrudan altta yatan neden tedavi edilir (sıvı, kan, analjezi, O₂, anestezi derinleştirme). Elektif cerrahide açıklanamayan istirahat KH > 110–120/dk varsa altta yatan neden (tirotoksikoz, anemi, enfeksiyon, KKY) dışlanmadan vakaya girilmez!',
      },
      {
        stage: 'Komorbiditeyle Komplike Sinüs Taşikardisi (KAH · Ciddi MS · AS · HCM · Tiroid Fırtınası)',
        criteria: 'KH > 100–110/dk + ST depresyonu, yeni duvar hareket kusuru veya kapak/diyastolik doluş çöküşü',
        anestheticImplication:
          'Hipovolemi, hipoksi ve yüzeyel anestezi hızla düzeltilirken eşzamanlı kısa etkili IV Esmolol ile miyokard O₂ dengesi ve diyastolik doluş süresi korunur.',
      },
      {
        stage: 'Uygunsuz Sinüs Taşikardisi (IST) & POTS',
        criteria: 'IST: Sekonder neden yok, istirahatte > 100/dk · POTS: Ortostatik KH ↑ ≥ 30/dk (KB düşmeden)',
        anestheticImplication:
          'Elektif cerrahi ertelenmez; kronik İvabradin / β-bloker / Fludrokortizon / Midodrin ameliyat sabahı devam edilir; POTS’ta pre-op 500–1000 mL IV izotonik hidrasyon ve taşikardi tetikleyicilerinden (Ketamin, Atropin, Efedrin) kaçınma şarttır!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Körlemesine Esmolol / Metoprolol Verme — Önce 60 Saniyede “Öldürücü 5 Nedeni” Dışla!',
      content:
        'İntraoperatif ani sinüs taşikardisinde β-bloker şırıngasına uzanmadan önce: (1) SpO₂ & EtCO₂ (hipoksi / hiperkapni / **Malign Hipertermi!**), (2) Cerrahi saha & tansiyon (gizli kanama / hipovolemi / anafilaksi / pnömotoraks), (3) Anestezi derinliği / ağrı / dolu mesane, (4) Az önce verilen ilaçlar (adrenalinli lokal anestezik, Desfluran, Atropin, Ketamin) ve (5) Ateş/sepsis kontrol edilir!',
    },
    {
      number: 2,
      title: 'KH ~145–155/dk Civarında Sabit ve Düzenliyse Önce 2:1 Atriyal Flutter & SVT’yi Dışla!',
      content:
        'Sinüs taşikardisi ağrı/sıvı değişimine göre kademeli dalgalanır; buna karşılık 2:1 Atriyal Flutter tipik olarak ~150/dk’da cetvelle çizilmiş gibi sabit kalır (ikinci flutter dalgası T’nin içine gizlenebilir!). Şüphede 12-derivasyon EKG çek veya (hemodinami izin veriyorsa) kısa vagal manevra/Adenozin ile alttaki testere dişi dalgaları ortaya çıkar.',
    },
    {
      number: 3,
      title: 'Sekonder Şok Dışlandıktan Sonra Esmolol’ün Hayat Kurtardığı 4 Durum: KAH/ST↓ · Ciddi MS · AS/HCM · Tiroid Fırtınası',
      content:
        'Hipovolemi ve yüzeyel anestezi düzeltildiği halde taşikardi sürüyorsa ve hastada miyokard iskemisi (V5 ST depresyonu!), ciddi Mitral Stenoz (flash pulmoner ödem!), ciddi AS/HCM veya Tiroid Fırtınası varsa kısa etkili β₁-selektif IV Esmolol (0,5 mg/kg yavaş bolus + 50–200 mcg/kg/dk infüzyon) en güvenli ve geri döndürülebilir hız kontrol aracıdır.',
    },
    {
      number: 4,
      title: 'POTS ve IST Hastasında Pre-Op Hidrasyon & Kronik İlaçların (İvabradin / β-Bloker / Midodrin) Devamı Esastır',
      content:
        'POTS hastalarında uzun açlık, ters Trendelenburg ve ani spinal sempatoliz şiddetli taşikardi ve senkop tetikler → pre-op IV kristalloid yüklemesi, kronik ilaçların kesilmemesi, Fenilefrin (Efedrin yerine!) ve Sugammadeks (Atropin/Neostigmin yerine!) çok daha iyi tolere edilir.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'β-Blokerler, İvabradin (IST), Fludrokortizon / Midodrin (POTS)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI MUTLAKA DEVAM',
        timing: 'Sabah az su ile ver (kesme!)',
        rationale:
          'Kronik β-bloker veya İvabradin’in kesilmesi şiddetli rebound sinüs taşikardisi ve KAH hastasında perioperatif iskemi tetikler; POTS ilaçlarının devamı ortostatik/indüksiyon taşikardisini azaltır.',
      },
    ],
    caution: [
      {
        agent: 'Körlemesine Verilen IV β-Bloker (Esmolol / Metoprolol) — Kompansatuar Şokta!',
        detail: 'Hipovolemi, gizli kanama, sepsis, anafilaksi, tamponad veya kardiyojenik şok zemininde kompansatuar taşikardiyi kırmak ani dolaşım kollapsı ve arrest yapar!',
      },
      {
        agent: 'Sempatomimetik / Vagolitik Ajanlar (Desfluran Hızlı Artış, Ketamin, Efedrin, Pankuronyum, Rutin Atropin/Glikopirolat, Lokal Anestezik İçindeki Adrenalin)',
        detail: 'Taşikardiyi alevlendirir; özellikle KAH, MS, AS, IST ve POTS hastalarında kaçınılır (NMB reversalinde Sugammadeks, hipotansiyonda Fenilefrin tercih edilir!).',
      },
      {
        agent: 'İvabradin + QT Uzatan İlaçlar / Güçlü CYP3A4 İnhibitörleri',
        detail: 'İvabradin (IST/KKY ilacı) If kanalı üzerinden izole sinüs hızını düşürür; bradikardi yaparsa QT’yi uzatabilir ve diltiazem/verapamil ile birlikte kullanılmaz.',
      },
    ],
    preferred: [
      {
        agent: 'Nedene Yönelik Tedavi (1. Basamak!): IV Sıvı / Kan · O₂ / Ventilasyon · Analjezi (Fentanil/Remifentanil) · Anestezi Derinleştirme · Antipiretik / Dantrolen (MH!)',
        detail: 'Olguların > %95’inde altta yatan tetikleyicinin çözülmesi taşikardiyi ilaçsız ve güvenli biçimde normale döndürür.',
      },
      {
        agent: 'Seçilmiş Primer Hız Kontrolü (Hipovolemi/Şok Dışlandıktan Sonra): IV Esmolol (kısa etkili β₁-bloker)',
        detail: 'Yarı ömrü ~9 dk olduğundan aşırı bradikardi veya hipotansiyon gelişirse hızla geri döner (KAH, MS, AS, Tiroid Fırtınası).',
      },
      {
        agent: 'POTS / IST Anestezisi: Pre-Op IV Hidrasyon + Fenilefrin (Efedrin Yerine) + Roküronyum / Sugammadeks',
        detail: 'Antikolinerjik/sempatomimetik taşikardi piklerini önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Pre-Op Açıklanamayan İstirahat Sinüs Taşikardisi (> 110–120/dk) — Nedeni Henüz Araştırılmamış (Elektif Cerrahi)',
      decision: 'defer',
      decisionLabel: 'ÖNCE ALTTA YATAN NEDENİ DIŞLA!',
      detail:
        'Tirotoksikoz, gizli sepsis/enfeksiyon, ciddi anemi/kanama, pulmoner emboli, dekompanse KKY, feokromositoma veya madde/alkol çekilmesi dışlanmadan elektif cerrahiye girilmemelidir.',
    },
    {
      condition: 'Bilinen Stabil IST / POTS veya Hafif Pre-Op Anksiyete Taşikardisi (Normal Fizik Muayene, Ateş/Anemi/Hipertiroidi Yok)',
      decision: 'proceed',
      decisionLabel: 'ANKSİYOLİZ / HİDRASYONLA İLERLENEBİLİR',
      detail: 'Organik nedenler dışlandıysa anksiyoliz (Midazolam), pre-op hidrasyon ve kronik ilaçların devamıyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'İstirahat kalp hızı > 100/dk olan her elektif hastada ateş/enfeksiyon, anemi/kanama, dispne/bacak şişliği (PE!), çarpıntı/kilo kaybı/tremor (hipertiroidi!), terleme/hipertansiyon atakları (feokromositoma!), kronik β-bloker atlanması veya alkol/opioid çekilmesi sorgulanmalıdır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: Gerçek sinüs taşikardisi doğrulaması (her QRS öncesi DII pozitif P dalgası — 2:1 Atriyal Flutter ve SVT dışla!), ST-T iskemi bulguları ve QTc.',
        'Açıklanamayan pre-op sinüs taşikardisinde: Hemogram (anemi!), TSH/serbest T4 (hipertiroidi!), CRP/lökosit, serum elektrolitleri (K⁺, Mg²⁺) ve klinik şüphede D-dimer/TTE.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Taşikardi tetikleyen ajanlardan (hızlı Desfluran artışı, Ketamin, Pankuronyum, rutin Atropin) kaçınan dengeli genel anestezi veya rejyonal anestezi.',
        'POTS hastalarında pre-op 500–1000 mL IV sıvı yüklemesi ve ani pozisyon değişikliklerinden (dik ters Trendelenburg) kaçınma esastır.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (**DII** P dalgası ve ritim ayrımı + **V5** taşikardiye bağlı subendokardiyal ST depresyonu takibi!) + kapnografi (EtCO₂ artışı = hiperkapni veya **Malign Hipertermi!**) + vücut ısısı.',
      ],
      inductionAndMaintenance: [
        'İntraoperatif yeni sinüs taşikardisinde sistematik sırayla: (1) SpO₂/EtCO₂/ısı kontrol et, (2) KB/kanama/sıvı yanıtını (pasif bacak kaldırma / 250 mL bolus / PPV) test et, (3) anestezi/analjezi derinliğini ve Foley/turnikeyi kontrol et, (4) son verilen ilaçları gözden geçir; tüm bunlar normalse ve KAH/MS/AS riski varsa titre IV Esmolol uygula.',
      ],
      emergenceAndExtubation: [
        'Ağrı, hipoksemi, hiperkapni, titreme ve dolu mesane post-op taşikardinin en sık nedenleridir — multimodal analjezi, normotermi ve Sugammadeks ile sakin uyanma sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU’da inatçı sinüs taşikardisi (> 110/dk) mutlaka ağrı, gizli post-op kanama (Hb/dren/karın!), hipoksi/atelektazi, idrar retansiyonu, ateş/sepsis, akut PE veya β-bloker çekilmesi açısından sistematik değerlendirilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'st-mh-anaphylaxis-and-pots',
      title: 'İntraoperatif Açıklanamayan Taşikardide “Asla Atlama” Listesi & POTS İncileri',
      badge: 'Yatak Başı Kritik Kontrol',
      tone: 'amber',
      items: [
        'Malign Hipertermi (MH) En Erken Bulgusu: Açıklanamayan sinüs taşikardisi + hızla yükselen EtCO₂ (dakika ventilasyonu artırılmasına rağmen!) + masseter/jeneralize rijidite = ateş yükselmesini beklemeden MH protokolünü (volatil/süksinilkolin kes + Dantrolen!) başlat!',
        'Anafilaksi & Gizli Kanama: İlaç/antibiyotik/NMB/lateks sonrası ani sinüs taşikardisi + hipotansiyon + yüksek havayolu basıncı/döküntü = Anafilaksi (Adrenalin + sıvı — β-bloker ölümcüldür!).',
        'POTS (Postural Ortostatik Taşikardi Sendromu): Kronik β-bloker, İvabradin, Midodrin veya Fludrokortizon ameliyat sabahı devam edilir; pre-op IV sıvı yüklemesi, yavaş pozisyon değişimi, Fenilefrin (Efedrin yerine!) ve Sugammadeks ile mükemmel seyreder.',
      ],
    },
  ],
  quickChecklist: [
    '12-derivasyon EKG ile gerçek sinüs taşikardisi doğrulandı (her QRS öncesi DII pozitif P · KH ≈ 150/dk’da 2:1 Atriyal Flutter dışlandı!).',
    'Pre-op açıklanamayan > 110/dk istirahat taşikardisinde anemi, hipertiroidi (TSH), enfeksiyon/ateş, dehidratasyon ve PE dışlandı.',
    'Kronik β-bloker, İvabradin (IST) veya Midodrin/Fludrokortizon (POTS) ameliyat sabahı verildi; POTS’ta pre-op IV hidrasyon sağlandı.',
    'İntraoperatif taşikardide körlemesine β-bloker verilmedi — önce hipoksi/EtCO₂ (MH!), kanama/hipovolemi, ağrı/yüzeyel anestezi, dolu mesane ve ilaçlar kontrol edildi.',
    'Yalnızca hipovolemi/şok dışlandıktan sonra aktif KAH/ST depresyonu, ciddi MS/AS/HCM veya Tiroid Fırtınasında titre IV Esmolol kullanıldı.',
  ],
  contextualLinks: [
    { label: 'Malign Hipertermi Acil Protokolü', href: '#arac=emergencies&sub=malignant-hyperthermia', badge: 'Acil' },
    { label: 'Perioperatif Anafilaksi Protokolü', href: '#arac=emergencies&sub=anaphylaxis', badge: 'Acil' },
    { label: 'Malign Aritmiler & SVT Yönetimi', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Esmolol Protokolü (Seçilmiş Hız Kontrolü)', href: '#tedavi=esmolol', badge: 'İlaç' },
    { label: 'Mitral Stenoz (Taşikardi İntoleransı!)', href: '#arac=comorbidities&sub=mitral-stenosis', badge: 'Komorbidite' },
    { label: 'Feokromositoma (Katekolamin Taşikardisi)', href: '#arac=comorbidities&sub=pheochromocytoma', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Brugada J, Katritsis DG, Arbelo E, et al. 2019 ESC Guidelines for the management of patients with supraventricular tachycardia. Eur Heart J. 2020;41(5):655–720.',
      note: 'Fizyolojik sinüs taşikardisinde altta yatan nedenin tedavisi, Uygunsuz Sinüs Taşikardisinde (IST) İvabradin/β-bloker ve POTS yönetimi.',
    },
    {
      type: 'guideline',
      citation:
        'Page RL, Joglar JA, Caldwell MA, et al. 2015 ACC/AHA/HRS Guideline for the Management of Adult Patients With Supraventricular Tachycardia. Circulation. 2016;133(14):e506–e574.',
      note: 'Sinüs taşikardisinin 2:1 atriyal flutter ve SVT’den ayrımı ile sekonder taşikardide hız baskılama uyarısı.',
    },
    {
      type: 'guideline',
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery. Eur Heart J. 2022;43(39):3826–3924.',
      note: 'Kronik β-blokerlerin devamı ve perioperatif taşikardide miyokard O₂ dengesi / Tip 2 MI ilişkisi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Abnormalities of Cardiac Conduction and Cardiac Rhythm (Sinus Tachycardia).',
      note: 'İntraoperatif sistematik sinüs taşikardisi ayırıcı tanısı, kompansatuar şokta β-bloker tehlikesi ve POTS anestezisi.',
    },
  ],
};
