import { ComorbidityDefinition } from '../../types/comorbidities';

export const sickSinusSyndrome: ComorbidityDefinition = {
  id: 'sick-sinus-syndrome',
  name: 'Hasta Sinüs Sendromu (SSS — Sinüs Düğümü Disfonksiyonu & Taşi-Bradi)',
  englishName:
    'Sick Sinus Syndrome (Sinus Node Dysfunction, Sinus Arrest & Tachy-Brady Syndrome) — Pacemaker Planning & Tachy-Brady Drug Trap',
  shortCode: 'Hasta Sinüs (SSS)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'Hasta Sinüs Sendromu',
    'Sick Sinus Syndrome',
    'SSS',
    'SND',
    'Sinüs Düğümü Disfonksiyonu',
    'Taşi-Bradi Sendromu',
    'Tachy-Brady',
    'Sinüs Arresti',
    'Sinüs Duraklaması',
    'Kronotropik Yetersizlik',
    'Pacemaker',
    'Aritmi',
  ],
  tags: [
    { label: 'Taşi-Bradi: Pacemakersız Hız Kırma = Uzun Asistol!', tone: 'rose' },
    { label: 'Semptomatik SSS → Elektif Öncesi Kalıcı Pacemaker', tone: 'amber' },
    { label: 'Ertelenemezse: İndüksiyon Öncesi TCP Pedleri Yapıştır!', tone: 'indigo' },
    { label: 'Atropin Yanıtı Öngörülemez · İzoproterenol / Pacing', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ESC Pacing 2021 · ACC/AHA/HRS Bradycardia 2018 · Stoelting’s 8. Baskı',
  summary:
    'Hasta sinüs sendromu (SSS / Sinüs Düğümü Disfonksiyonu — SND), çoğunlukla yaşlı hastalarda SA düğümün dejeneratif fibrozisine bağlı gelişen **ağır sinüs bradikardisi**, **sinüs duraklaması / arresti (> 3 sn)**, **kronotropik yetersizlik** (stresle hızlanamama) ve **Taşi-Bradi Sendromu** (paroksismal AF/Flutter/AT sonlandığında gelişen uzun post-konversiyon sinüs duraklaması ve senkop!) spektrumudur. Anestezideki en büyük tuzak ikilidir: (1) genel/nöroaksiyel anesteziklerin (Propofol, Remifentanil, Deksmedetomidin, volatiller) hasta SA düğümü tamamen susturup **Atropine yanıtsız uzun sinüs arresti** yapabilmesi; (2) kalıcı pacemakerı olmayan **Taşi-Bradi** hastasında hızlı AF/SVT’yi kırmak için verilen **β-bloker, Diltiazem/Verapamil, Amiodaron veya Digoksinin** aritmeyi durdurduğu anda ciddi **asistol/senkopa** yol açmasıdır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) KALICI PACEMAKERI OLMAYAN TAŞİ-BRADİ HASTASINDA HIZLI AF/SVT’Yİ KIRMAK İÇİN KÖRLEMESİNE β-BLOKER, DİLTİAZEM/VERAPAMİL VEYA AMİODARON VERİRKEN TRANSKÜTAN PACİNG (TCP) PEDLERİ MUTLAKA YAPIŞIK OLSUN — TAŞİARİTMİ DURDUĞU AN HASTA SA DÜĞÜM UYANAMAYIP UZUN ASİSTOLE GİREBİLİR! 2) SEMPTOMATİK (SENKOP / > 3 SN DURAKLAMA) PACEMAKERSIZ SSS HASTASINI ELEKTİF CERRAHİYE ALMA — ÖNCE KALICI PACEMAKER (DDDR/AAIR)! 3) SSS’DE ATROPİNE YANIT ZAYIF / ÖNGÖRÜLEMEZ OLABİLİR — DEKSMEDETOMİDİN, YÜKSEK DOZ REMİFENTANİL VE NEOSTİGMİNDEN KAÇIN!',
  },
  ecgStrip: {
    patternId: 'sick-sinus-syndrome',
    title: 'Kalibreli EKG Ritim Şeridi — Hasta Sinüs Sendromu (Sinüs Duraklaması / Arresti + Kavşak Kaçışı)',
    leadLabel: 'Derivasyon II (DII)',
    heartRateLabel: 'Sinüs Duraklaması > 2,0 sn + Kavşak Kaçışı',
    keyFinding: 'Ani P Dalgası Kaybı · Uzun Düz İzoelektrik Sinüs Arresti (2020 ms) · Önde P Olmayan Dar Kavşak Kaçışı',
    metrics: [
      { label: 'Sinüs Duraklaması', value: '> 2,0 sn (Klinik Eşik > 3,0 sn veya Semptomatik Duraklama)', highlight: true },
      { label: 'P Dalgası', value: 'Duraklama Boyunca P Yok (SA Düğüm Ateşlenmiyor!)', highlight: true },
      { label: 'Kaçış Ritmi', value: 'Önde P Olmayan Dar QRS’li Kavşak Kaçış Vurusu' },
      { label: 'Anestezi Hazırlığı', value: 'Pacemakersızsa İndüksiyon Öncesi TCP Pedi + İzoproterenol' },
    ],
    caption:
      'İki normal sinüs vurusunun ardından SA düğüm aniden ateşlenmeyi durdurmuş (P dalgası yok, düz izoelektrik hat > 2,0 sn) ve ventriküler aktiviteyi AV kavşaktan çıkan önde P’siz dar bir kaçış vurusu kurtarmıştır. Taşi-Bradi formunda bu uzun duraklama sıklıkla bir AF/SVT atağının hemen sonlandığı saniyede gelişir.',
  },
  cockpitHighlights: [
    {
      label: 'Pacemakersız Semptomatik SSS',
      value: 'ELEKTİF ERTELE → KALICI PACEMAKER',
      detail: 'Senkop, > 3 sn duraklama veya semptomatik Taşi-Bradi varsa elektif cerrahi öncesi DDDR pacemaker!',
      tone: 'rose',
    },
    {
      label: 'Acil / Pacemakersız Vaka',
      value: 'İNDÜKSİYON ÖNCESİ TCP PEDLERİ YAPIŞIK!',
      detail: 'Defibrilatör/TCP açık + IV İzoproterenol / Adrenalin hazır; Deksmedetomidin ve Neostigmin’den kaçın!',
      tone: 'amber',
    },
    {
      label: 'Taşi-Bradi İlaç Tuzağı',
      value: 'AF İNME RİSKİ (OAC!) + ASİSTOL DENGESİ',
      detail: 'Taşi-Bradi hastasında CHA₂DS₂-VA antikoagülasyonunu unutma; hız kırmadan önce pacing güvenliğini sağla!',
      tone: 'indigo',
    },
    {
      label: 'Kalıcı Pacemakerlı Hasta',
      value: 'SON 12 AY SORGULAMA + KOTER / MIKNATIS',
      detail: 'Pacemaker bağımlıysa göbek üstü monopoler koterde asenkron mod (DOO/VOO) + bipolar koter + arter trasesi!',
      tone: 'sky',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı & Kronotropik Yanıt',
      direction: 'up',
      target: 'KH ≥ 55–65/dk (Kronotropik yetersizlik nedeniyle derin bradikardiden kaçın)',
      rationale:
        'Hasta SA düğüm hipotansiyon/kanamaya karşı hız artırarak yanıt veremez; anestezi altında ani sinüs arresti gelişebilir.',
    },
    {
      parameter: 'Preload & Övolemi',
      direction: 'stable',
      target: 'Övolemi (Atım hacmini koru; ani hipotansiyonu önle)',
      rationale:
        'Kalp hızı sabit veya düşük kaldığından kardiyak debi neredeyse tamamen atım hacmine (preload) bağımlıdır.',
    },
    {
      parameter: 'Taşi-Bradi Antikoagülasyon Dengesi',
      direction: 'stable',
      target: 'PAUSE / ASRA DOAC & Varfarin kesinti kurallarına uy',
      rationale:
        'Taşi-Bradi sendromlu hastaların çoğunda paroksismal AF eşlik eder ve sistemik tromboembolizm riski yüksektir.',
    },
  ],
  pathophysiologyPoints: [
    'SA Düğüm Fibrozisi & Spektrumu: İleri yaşla birlikte SA düğüm pacemaker hücrelerinin yerini fibröz doku alır; sonuçta **kalıcı sinüs bradikardisi**, **sinüs duraklaması / arresti (> 3 sn)**, **sinoatriyal çıkış bloğu**, **kronotropik yetersizlik** ve hastaların ~%50’sinde **Taşi-Bradi Sendromu** (AF/Flutter/AT atakları ile post-konversiyon uzun asistol duraklamalarının ardışık seyri) gelişir.',
    'Neden Anestezide Sessiz SSS Aniden Açığa Çıkar?: Pre-op yalnızca “hafif yaşlı bradikardisi” (52–58/dk) gibi görünen subklinik SSS hastalarında; genel anestezikler (özellikle **Propofol, Deksmedetomidin, Remifentanil, volatiller**) veya **yüksek spinal sempatoliz** zaten zayıflamış SA düğüm otomatizmini ve AV kavşak kaçış odaklarını eşzamanlı baskılayarak aniden **Atropine dirençli sinüs arrestine** yol açar!',
    'Atropin Neden Her Zaman Çalışmaz?: Dejenere fibrotik SA düğümde sorun yalnızca yüksek vagal tonus değil, **intrinsik pacemaker hücre kaybıdır** — bu nedenle Atropin’e yanıt kısmi veya sıfır olabilir; doğrudan β-agonist (**İzoproterenol / Adrenalin**) veya **Transkütan / Transvenöz Pacing** kesin yedektir.',
  ],
  severityClassification: {
    title: 'Hasta Sinüs Sendromu Klinik Profilleri & Perioperatif Plan (ESC Pacing 2021)',
    rows: [
      {
        stage: 'Kalıcı Pacemaker (DDDR / AAIR) Takılı, Stabil SSS Hastası',
        criteria: 'Çalışan kalıcı pacemaker · Güncel cihaz sorgulaması (< 12 ay) · Senkop yok',
        anestheticImplication:
          'Elektif cerrahi güvenle yapılır! Cihaz bağımlılığı, pil ömrü, koter/mıknatıs planı (bipolar koter; bağımlıda göbek üstü monopoler koterde DOO/VOO!) ve eşlik eden AF antikoagülasyonu yönetilir.',
      },
      {
        stage: 'Asemptomatik Hafif SSS / İnsidental Kısa Duraklama (< 3 sn)',
        criteria: 'Senkop, baş dönmesi veya Taşi-Bradi atağı yok · Efor kapasitesi korunmuş',
        anestheticImplication:
          'Elektif cerrahi ertelenmez; ancak **TCP pedleri odada hazır**, Deksmedetomidin/yüksek doz Remifentanil/Neostigmin’den kaçınılarak ve Sugammadeks + Etomidat/Sevofluran ile dikkatle ilerlenir.',
      },
      {
        stage: 'Semptomatik Pacemakersız SSS (Senkop · > 3 sn Duraklama · Semptomatik Taşi-Bradi)',
        criteria: 'Belgelenmiş senkop, uzun sinüs arresti, kronotropik yetersizlik veya ilaç gerektiren Taşi-Bradi',
        anestheticImplication:
          'Elektif cerrahi MUTLAKA ertelenir (kalıcı pacemaker — ESC 2021 Sınıf I)! Acil/ertelenemez cerrahide **indüksiyon öncesi TCP pedleri yapıştırılır** (veya geçici transvenöz pacing) + IV İzoproterenol/Adrenalin hazır tutulur!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Semptomatik Pacemakersız SSS’de Elektif Cerrahiyi Ertele — Acilde İndüksiyon Öncesi TCP Pedlerini Yapıştır!',
      content:
        'Geri döndürülebilir neden (β-bloker/KKB/Digoksin toksisitesi, hipotiroidi, hiperkalemi) yoksa semptomatik SSS’nin tek kalıcı tedavisi **kalıcı pacemakerdır (ESC 2021 Sınıf I)**. Acil vakada indüksiyon öncesinde **Transkütan Pacing (TCP)** pedleri yapıştırılır ve capture eşiği test edilir.',
    },
    {
      number: 2,
      title: 'Taşi-Bradi Sendromunda Pacemaker Yoksa Hız Kırıcı İlaç Verirken Asistole Hazır Ol!',
      content:
        'Taşi-Bradi hastasında intraoperatif hızlı AF/Flutter geliştiğinde β-bloker/Diltiazem/Amiodaron verirken yalnızca **ultra-kısa etkili IV Esmolol** (düşük titre doz!) ve **TCP pedleri yapışıkken** ilerle — çünkü taşiaritmi sonlandığı saniyede 5–10 saniyelik sinüs arresti gelişebilir!',
    },
    {
      number: 3,
      title: 'SA Düğümü Susturan Ajanlardan Kaçın: Deksmedetomidin · Yüksek Doz Remifentanil · Neostigmin!',
      content:
        'Pacemakersız SSS’de **Deksmedetomidin**, yüksek doz **Remifentanil/Sufentanil**, 2. doz **Süksinilkolin** ve **Neostigmin** (muskarinik sinüs arresti!) tehlikelidir — indüksiyonda **Etomidat / dikkatli Propofol**, reversalde mutlaka **Sugammadeks** seçilir.',
    },
    {
      number: 4,
      title: 'Kalıcı Pacemakerlı Hastada Koter & Mıknatıs Güvenliğini Unutma!',
      content:
        'Pacemaker bağımlı hastada monopoler koter elektromanyetik interferansla (EMI) cihazı inhibe edip **ani asistol** yapabilir → **bipolar koter** seç; göbek üstü monopoler koter zorunluysa cihazı **asenkron moda (DOO/VOO)** al (veya uygun pacemakerda mıknatıs!) ve koter sırasında gerçek nabzı **invaziv arter / SpO₂ pletismografi** ile izle!',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Taşi-Bradi İçin Kullanılan Antikoagülanlar (DOAC / Varfarin) & Negatif Kronotroplar',
        action: 'individualize',
        actionLabel: 'OAC’Yİ PAUSE/ASRA’YA GÖRE KES · NEGATİF KRONOTROPU DİKKATLİ DEĞERLENDİR',
        timing:
          'DOAC/Varfarin kanama ve nöroaksiyel riske göre kesilir; kalıcı pacemaker YOKSA sabah β-bloker/KKB/Digoksin dozu kardiyoloji ile bireyselleştirilir (pacemaker varsa normal devam!)',
        rationale:
          'Pacemakersız SSS’de fazla negatif kronotrop ağır sinüs arresti yapar; Taşi-Bradi hastasında paroksismal AF nedeniyle tromboembolizm riski yüksektir.',
      },
    ],
    avoid: [
      {
        agent: 'Pacemakersız SSS’de Deksmedetomidin, Neostigmin ve Agresif Çoklu AV/SA Bloker Kombinasyonları (β-Bloker + Diltiazem + Digoksin)',
        detail:
          'Zaten fibrotik olan SA düğümü tamamen susturarak Atropine dirençli uzun sinüs arresti ve asistol yapar!',
        alternative: 'Roküronyum / Sugammadeks · Ultra-kısa etkili titre IV Esmolol (yalnızca TCP hazır!) · Etomidat / Sevofluran',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz Propofol, Remifentanil, 2. Doz Süksinilkolin ve Yüksek Spinal / Epidural Blok',
        detail:
          'T1–T4 sempatoliz ve vagotonik etkiyle kronotropik yetersizliği derinleştirir ve kaçış ritmini baskılar.',
      },
      {
        agent: 'Taşi-Bradi’de Amiodaron / Sotalol / Diltiazem (Kalıcı Pacemaker Yoksa!)',
        detail:
          'AF sonlandığında uzun post-konversiyon sinüs duraklaması ve senkop/asistol tetikleyebilir — yalnızca TCP/pacing yedeğiyle verilir.',
      },
    ],
    preferred: [
      {
        agent: 'Acil Pacing & Kronotropi: Transkütan Pacing (TCP) + IV İzoproterenol (2–10 mcg/dk) veya IV Adrenalin (2–10 mcg/dk) · (Atropin 1 mg denenir ancak yanıtsızlık beklenmelidir!)',
        detail: 'İntrinsik SA düğüm hastalığında mekanik pacing ve doğrudan β₁-agonistler en güvenilir kurtarıcılardır.',
      },
      {
        agent: 'Anestezi Rejimi: Etomidat / Düşük-Titre Propofol + Dengeli Sevofluran/Opioid + Roküronyum / Sugammadeks',
        detail: 'SA düğüm depresyonunu ve muskarinik bradikardiyi en aza indirir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Kalıcı Pacemaker (DDDR/AAIR) Takılı, Güncel Sorgulaması (< 12 Ay) Normal SSS Hastası veya Asemptomatik Hafif SND',
      decision: 'proceed',
      decisionLabel: 'ELEKTİF CERRAHİ YAPILABİLİR',
      detail:
        'Pacemakerlı hastada koter/mıknatıs planı, pacemakersız hafif hastada TCP hazır bulundurularak güvenle ilerlenir.',
    },
    {
      condition: 'Semptomatik Pacemakersız SSS (Senkop, > 3 sn Sinüs Duraklaması, Kronotropik Yetersizlik veya İlaç Gerektiren Taşi-Bradi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · KALICI PACEMAKER (ESC SINIF I)',
      detail:
        'Geri döndürülebilir ilaç/elektrolit nedenleri dışlandıktan sonra elektif cerrahi öncesi kalıcı pacemaker implantasyonu gerekir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Senkop, baş dönmesi, efor intoleransı, çarpıntı sonrası bayılma (**Taşi-Bradi!**), negatif kronotrop ilaçlar (Timolol göz damlası dahil!) ve varsa **pacemaker kartı / son 12 ay cihaz sorgulama raporu** (pacing bağımlılığı!) incelenir.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: Sinüs bradikardisi, duraklama, kavşak kaçışı, eşlik eden AV/dal bloğu (binodal hastalık!) veya paroksismal AF.',
        'Serum K⁺, Mg²⁺, TSH, renal fonksiyonlar ve OAC kullanıyorsa INR/CrCl.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Pacemakersız SSS’de vagotonik ajanlardan (Deksmedetomidin, yüksek doz Remifentanil, Neostigmin) ve ani yüksek spinal bloktan kaçınılır.',
        'Pacemakerlı hastada bipolar koter tercih edilir; göbek üstü monopoler koterde bağımlı cihaz DOO/VOO asenkron moda alınır.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG, **SpO₂ pletismografi / invaziv arter trasesi** (pacemaker EMI sırasında gerçek nabız doğrulaması!) ve pacemakersız semptomatik/acil SSS’de **indüksiyon öncesi yapıştırılmış TCP pedleri**.',
      ],
      inductionAndMaintenance: [
        'Etomidat (veya yavaş Propofol) + kontrollü opioid + Sevofluran; normotermi ve övolemi korunur; intraoperatif ani sinüs duraklamasında Atropin 1 mg denerken vakit kaybetmeden TCP / IV Adrenalin-İzoproterenol devreye alınır.',
      ],
      emergenceAndExtubation: [
        'NMB reversalinde mutlaka **Sugammadeks** kullanılır; pacemaker ayarı değiştirildiyse PACU’da orijinal ayarlara döndürülür.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Pacemakersız SSS veya intraoperatif sinüs duraklaması yaşayan hastalar post-op telemetride izlenir ve kardiyoloji (kalıcı pacemaker / Taşi-Bradi OAC) konsültasyonu sağlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'sss-tachy-brady-and-binodal-pearl',
      title: 'Yatak Başı 2 Kritik Kavram: Taşi-Bradi “İki Ucu Keskin Bıçak” & Binodal Hastalık',
      badge: 'ESC Pacing 2021',
      tone: 'indigo',
      items: [
        'Taşi-Bradi Sendromu Paradoksu: Hasta hızla AF’ye (150/dk) girdiğinde hız kırıcı ilaç vermek istersin, ancak AF durduğu an 6–8 saniyelik sinüs arrestiyle senkop/asistol gelişir! Çözüm: Kalıcı pacemaker takıldıktan sonra güvenle β-bloker/antiaritmik + CHA₂DS₂-VA’ya göre OAC başlanır (pacemakersız acil vakada ise yalnızca **TCP pedleri yapışıkken** ultra-kısa IV Esmolol titre edilir!).',
        'Binodal Hastalık (%20–30!): Dejeneratif fibrozis yalnızca SA düğümü değil eşzamanlı AV düğümü de tutabilir — bu yüzden SSS hastasında tek odacıklı AAI yerine neredeyse her zaman **çift odacıklı DDDR pacemaker** tercih edilir!',
      ],
    },
  ],
  quickChecklist: [
    'Semptomatik pacemakersız SSS (senkop, > 3 sn duraklama, Taşi-Bradi) için elektif cerrahi öncesi kalıcı pacemaker değerlendirildi.',
    'Acil/pacemakersız vakada indüksiyon öncesi TCP pedleri yapıştırıldı ve IV İzoproterenol/Adrenalin hazırlandı (Atropin yanıtının zayıf olabileceği gözetildi!).',
    'Taşi-Bradi hastasında eşlik eden paroksismal AF için DOAC/Varfarin kesinti penceresi (PAUSE/ASRA) doğrulandı.',
    'Deksmedetomidin, yüksek doz Remifentanil ve Neostigmin’den kaçınıldı; Sugammadeks tercih edildi.',
    'Kalıcı pacemakerlı hastada güncel (< 12 ay) cihaz kontrolü, bipolar koter/asenkron mod planı ve post-op cihaz geri yüklemesi sağlandı.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & Pacing Acil Protokolü', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Sinüs Bradikardisi (Akut Bradikardi / TCP Algoritması)', href: '#arac=comorbidities&sub=sinus-bradycardia', badge: 'Komorbidite' },
    { label: 'Atriyal Fibrilasyon (Taşi-Bradi OAC & Hız Kontrolü)', href: '#arac=comorbidities&sub=atrial-fibrillation', badge: 'Komorbidite' },
    { label: '3. Derece Tam AV Blok (Binodal Hastalık & Pacemaker)', href: '#arac=comorbidities&sub=third-degree-av-block', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Glikson M, Nielsen JC, Kronborg MB, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427–3520.',
      note: 'Sinüs düğümü disfonksiyonu, Taşi-Bradi sendromu, DDDR pacemaker (Sınıf I) ve geri döndürülebilir nedenlerin dışlanması.',
    },
    {
      type: 'guideline',
      citation:
        'Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay. Circulation. 2019;140(8):e382–e482.',
      note: 'SSS akut yönetimi, Atropin/İzoproterenol/TCP ve pacemaker perioperatif planlaması.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease. 8th ed. Philadelphia: Elsevier; 2022. Chapter 4: Abnormalities of Cardiac Conduction and Cardiac Rhythm.',
      note: 'Anestezik ajanların SA düğüm otomatizmine etkileri, Taşi-Bradi tuzağı ve CIED perioperatif yönetimi.',
    },
  ],
};
