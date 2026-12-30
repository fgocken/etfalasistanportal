import { ComorbidityDefinition } from '../../types/comorbidities';

export const carotidSinusHypersensitivity: ComorbidityDefinition = {
  id: 'carotid-sinus-hypersensitivity',
  name: 'Karotis Sinüs Hipersensitivitesi ve Karotis Sinüs Sendromu — CSH / CSS (İntraoperatif Ani Asistoli, Transkutanöz Pacing & Boyun Cerrahisi)',
  englishName: 'Carotid Sinus Hypersensitivity',
  shortCode: 'Karotis Sinüs Sendromu (CSH)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['norolojik_noromuskuler'],
  aliases: [
    'Carotid Sinus Hypersensitivity',
    'Carotid Sinus Syndrome',
    'Karotis Sinüs Hipersensitivitesi',
    'Karotis Sinüs Sendromu',
    'CSH',
    'CSS',
    'Kardiyoinhibitör Senkop',
    'Vazodepresör Senkop',
    'Baroreseptör Refleks Asistoli',
    'Karotis Sinüs Refleksi',
  ],
  tags: [
    {
      label: 'Kardiyoinhibitör (≥ 3 sn Asistoli) · Vazodepresör (≥ 50 mmHg ↓) · Mikst Tip (ESC Senkop Kılavuzu)',
      tone: 'rose',
    },
    {
      label: 'İndüksiyon Öncesi Transkutanöz Pacing Pedleri + Çekili IV Atropin & Fenilefrin / Noradrenalin Hazır!',
      tone: 'amber',
    },
    {
      label: 'Boyun Hiperekstansiyonu, Sıkı ETT Bağı & Karotis Palpasyonlu IJV ✕ → Palpasyonsuz USG IJV / Subklavyen!',
      tone: 'indigo',
    },
    {
      label: 'Cerrahi Traksiyonda %1 Lidokain Sinüs İnfiltrasyonu · Rokuronyum / Sugammadeks · Kalıcı DDD Pil!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'ESC 2018 Senkop · ACC/AHA/HRS 2018 Bradikardi · Stoelting’s 8e',
  summary:
    'Karotis Sinüs Hipersensitivitesi (CSH) ve semptomatik formu olan Karotis Sinüs Sendromu (CSS), karotis bifürkasyonundaki baroreseptörlerin aşırı mekanik duyarlılığı sonucu ani vagal kardiyoinhibisyon (≥ 3 saniye asistoli/AV blok), sempatik çekilmeye bağlı vazodepresyon (SKB ≥ 50 mmHg düşüş) veya her ikisinin birlikte (mikst tip) geliştiği bir refleks senkop bozukluğudur. Özellikle yaşlı hastalarda ve baş-boyun, tiroid, karotis veya servikal omurga cerrahisinde boyun pozisyonlaması, IJV kateterizasyonu veya cerrahi traksiyon saniyeler içinde ani asistoli ve refrakter hipotansiyon tetikleyebilir.',
  redFlagBanner: {
    title: 'Karotis Sinüs Hipersensitivitesinde (CSH / CSS) 5 Kritik Anestezi Tuzağı',
    message:
      '1) İndüksiyon öncesi transkutanöz pacing ve çekili ilaç hazırlığı: Kalıcı pili olmayan kardiyoinhibitör veya mikst CSH/CSS hastasında indüksiyon öncesi göğse transkutanöz pacing pedleri yapıştırılır; çekili IV Atropin (0,5–1 mg) ve direkt vazopresör (Fenilefrin/Noradrenalin) el altında hazır tutulur. 2) Boyun pozisyonlaması ve santral kateter tuzağı: Aşırı boyun hiperekstansiyonu/rotasyonu, sıkı endotrakeal tüp bağı ve internal jugüler ven (IJV) kateterizasyonu sırasında karotis arter palpasyonu veya hematom basısı ani asistoli tetikler; palpasyonsuz USG-kılavuzlu IJV ya da subklavyen/femoral yol tercih edilir. 3) Cerrahi manipülasyon ve sinüs bloğu: Baş-boyun diseksiyonu, tiroid veya karotis cerrahisinde ani bradikardi/asistoli gelişirse cerrahi traksiyon derhal durdurulur, IV Atropin verilir ve tekrarlıyorsa cerrahtan karotis sinüs adventisyasına %1 Lidokain (2–5 mL) infiltrasyonu istenir. 4) Kalıcı pacemaker olsa bile vazodepresör hipotansiyon sürer: Mikst tipte kalıcı DDD kalp pili bradikardiyi/asistoliyi önler ancak sempatik çekilmeye bağlı ≥ 50 mmHg hipotansiyonu önlemez; vazopresör ve invaziv arter hattı yine de gerekebilir. 5) Vagotonik ilaç birikimi ve Neostigmin yasağı: Yüksek doz Remifentanil + Deksmedetomidin + β-bloker/Digoksin kombinasyonu ve Neostigmin ile NMB geri döndürmesi ağır bradikardik arresti kolaylaştırır; Rokuronyum + Sugammadeks seçilir.',
  },
  cockpitHighlights: [
    {
      label: 'ESC 3 Alt Tip',
      value: 'Kardiyoinhibitör · Vazodep. · Mikst',
      detail: '≥ 3 sn asistoli (%70–75) · ≥ 50 mmHg SKB ↓ (%5–10) · Mikst (%20–25)! Pil olsa bile vazodepresör düşüş sürer!',
      tone: 'rose',
    },
    {
      label: 'Pacing & Acil Hazırlık',
      value: 'Pre-Op Pad + Atropin + VP!',
      detail: 'Pilsiz kardiyoinhibitör/mikst hastada indüksiyon öncesi transkutanöz pacing pedleri + çekili Atropin ve Fenilefrin/Noradrenalin!',
      tone: 'amber',
    },
    {
      label: 'Boyun & IJV Koruması',
      value: 'Palpasyonsuz USG · Gevşek ETT Bağı',
      detail: 'Boyun hiperekstansiyonu, sıkı yaka/tüp bağı ve karotis palpasyonlu IJV asistoli tetikler! Subklavyen veya palpasyonsuz USG IJV!',
      tone: 'indigo',
    },
    {
      label: 'Cerrahi Blok & NMB',
      value: 'Sinüse %1 Lidokain · Sugammadeks',
      detail: 'Cerrahi traksiyonda tekrarlayan bradikardide adventisyaya %1 Lidokain infiltrasyonu! Neostigmin yerine Rokuronyum + Sugammadeks!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Karotis Sinüs Baroreseptör Refleks Arkı: Karotis bifürkasyonunda yer alan gerilme reseptörlerinden çıkan afferent lifler glossofaringeal sinirin Hering dalı aracılığıyla medüller nukleus traktus solitarius’a (NTS) ulaşır. Buradan çıkan efferent yanıt iki kolludur: (1) vagal (X) parasempatik çıkış → sinüs düğümü inhibisyonu ve AV iletim bloğu (kardiyoinhibitör yanıt); (2) rostral ventrolateral medulla (RVLM) inhibisyonu → periferik sempatik tonusun ani çekilmesi ve vazodilatasyon (vazodepresör yanıt).',
    'Yaşlanma, Ateroskleroz & Baş-Boyun Patolojileri: CSH özellikle > 60 yaş erkeklerde, karotis aterosklerozu, hipertansiyon, koroner arter hastalığı, baş-boyun kanserleri (tümör invazyonu veya boyun lenfadenopatisi basısı!) ve geçirilmiş boyun radyoterapisi/diseksiyonu sonrası sıktır. Başın ani çevrilmesi, tıraş olma, dar yaka, entübasyon için boyun ekstansiyonu veya cerrahi ekartör basısı refleksi ateşler.',
    'Üç Klinik Alt Tipin Anestezik Farkı (ESC 2018): Kardiyoinhibitör tipte (en sık, %70–75) Atropin ve geçici/kalıcı DDD pacing hayat kurtarır; vazodepresör tipte (%5–10) Atropin ve pacing tek başına etkisizdir — sıvı ve direkt vazopresör (Fenilefrin/Noradrenalin) gerekir; mikst tipte (%20–25) her iki mekanizma eşzamanlı çalıştığından hem pacing/Atropin hem vazopresör desteği birlikte şarttır.',
    'Preoperatif Karotis Sinüs Masajı Yasağı: Anestezi polikliniğinde veya ameliyat masasında tanı doğrulama amacıyla rutin karotis sinüs masajı (CSM) YAPILMAZ! Özellikle karotis üfürümü, geçirilmiş TİA/inme veya bilinen darlıkta CSM plak embolisi, inme ve uzamış asistoliye yol açabilir.',
  ],
  severityClassification: {
    title: 'Karotis Sinüs Hipersensitivitesi / Sendromu (ESC 2018) Alt Tipleri ve Perioperatif Risk',
    rows: [
      {
        stage: 'Tip 1 — Kardiyoinhibitör CSH / CSS (%70–75)',
        criteria:
          'Karotis sinüs uyarısıyla ≥ 3 saniye ventriküler asistoli (sinüs arresti veya tam AV blok) gelişimi; belirgin bağımsız vazodepresyon yok.',
        anestheticImplication:
          'Kalıcı pili yoksa indüksiyon öncesi transkutanöz pacing pedleri + çekili IV Atropin şart; cerrahi traksiyon durdurulması ve gerekirse %1 Lidokain infiltrasyonu çok etkilidir.',
      },
      {
        stage: 'Tip 2 — Vazodepresör CSH / CSS (%5–10)',
        criteria:
          '≥ 3 saniye asistoli olmaksızın SKB’de ≥ 50 mmHg ani düşüş (saf sempatik çekilme yanıtı).',
        anestheticImplication:
          'Atropin ve kalp pili bu düşüşü düzeltmez! İnvaziv arter hattı, övolemi ve direkt etkili vazopresör (Fenilefrin/Noradrenalin) + cerrahi Lidokain infiltrasyonu esastır.',
      },
      {
        stage: 'Tip 3 — Mikst CSH / CSS (%20–25)',
        criteria:
          'Hem ≥ 3 saniye ventriküler asistoli hem de SKB’de ≥ 50 mmHg düşüşün birlikte görülmesi.',
        anestheticImplication:
          'EN YÜKSEK İNTRAOPERATİF RİSK! Kalıcı DDD pili olsa bile vazodepresör çöküş sürebilir → pacing pedleri/CIED kontrolü + invaziv arter hattı + Atropin + vazopresör!',
      },
      {
        stage: 'Sekonder / Tümör-Radyoterapi İlişkili Baş-Boyun CSS',
        criteria:
          'Baş-boyun malignitesi, boyun lenfadenopatisi, karotis cisimciği tümörü veya radyoterapi fibrozisine bağlı spontan/tekrarlayan bradikardi ve senkop.',
        anestheticImplication:
          'Ağır refrakter ataklar (hatta uyanıkken!); majör boyun cerrahisi öncesi kardiyolojiyle geçici transvenöz/kalıcı DDD pil gereksinimi ve indüksiyon öncesi arter hattı mutlaka planlanır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İndüksiyon Öncesi Transkutanöz Pacing Pedleri & Çekili Atropin + Direkt Vazopresör',
      content:
        'Kalıcı kalp pili olmayan kardiyoinhibitör veya mikst CSS hastasında ameliyathaneye alınır alınmaz defibrilatör/transkutanöz pacing pedleri göğse yapıştırılır ve pacing modu test edilir. Çekili IV Atropin (0,5–1 mg), Fenilefrin/Noradrenalin ve acil IV Adrenalin indüksiyon öncesi hazır bulundurulur.',
    },
    {
      number: 2,
      title: 'Boyun Pozisyonlaması, Gevşek ETT Sabitleme & Palpasyonsuz Santral Venöz Erişim',
      content:
        'Entübasyon ve cerrahi sırasında aşırı boyun hiperekstansiyonu veya sert lateral rotasyondan kaçınılır; endotrakeal tüp boyun etrafını sıkan bağlar yerine yanak bantlarıyla sabitlenir. Santral kateter gerekiyorsa karotis artere bası/palpasyon yapan IJV yaklaşımı yerine subklavyen veya femoral ven tercih edilir; IJV zorunluysa yalnızca karotis palpasyonu yapmadan nazik USG kılavuzluğunda yerleştirilir.',
    },
    {
      number: 3,
      title: 'Cerrahi Traksiyonda 3 Basamaklı Anlık Protokol: Durdur → Atropin/VP → %1 Lidokain İnfiltrasyonu',
      content:
        'Tiroid, boyun diseksiyonu, karotis veya servikal cerrahide monitörde ani bradikardi/asistoli veya ≥ 50 mmHg tansiyon düşüşü görüldüğü anda: (1) cerraha derhal traksiyon/ekartör basısını bırakması söylenir, (2) IV Atropin (0,5–1 mg) ve vazodepresör çöküş için Fenilefrin/Noradrenalin uygulanır, (3) manipülasyonla tekrarlıyorsa cerrahtan karotis sinüs adventisyasına %1 Lidokain (2–5 mL) infiltrasyonu istenir.',
    },
    {
      number: 4,
      title: 'Kalıcı Pacemaker (CIED) Yönetimi — DDD Tercihi & Vazodepresör Bileşen Farkındalığı',
      content:
        'Semptomatik tekrarlayan kardiyoinhibitör/mikst CSS’de ESC/ACC kılavuzları çift odacıklı (DDD) kalıcı kalp pilini önerir (VVI pil pacemaker sendromu ve hipotansiyonu kötüleştirebilir). Mevcut DDD pili olan hastada preoperatif CIED sorgulaması ve koter etkileşimi (bipolar koter / mıknatıs-asenkron DOO planı) tamamlanır; ancak mikst tipte kalp pili çalışsa bile vazodepresör hipotansiyonun sürebileceği asla unutulmaz.',
    },
    {
      number: 5,
      title: 'Vagotonik İlaç Birikiminden Kaçın — Rokuronyum + Sugammadeks Seç!',
      content:
        'Yüksek doz Remifentanil, Deksmedetomidin, Süksinilkolin (tekrarlanan dozda muskarinik bradikardi!), β-bloker/Digoksin ve özellikle NMB geri dönüşünde kullanılan Neostigmin vagal tonusu artırarak CSH’de ani asistoli eşiğini düşürür. Mümkünse vagotonik kombinasyonlar azaltılır ve NMB geri dönüşünde Sugammadeks tercih edilir.',
    },
    {
      number: 6,
      title: 'Baş-Boyun Cerrahisi Sonrası Gizli Tetikleyici: Boyun Hematomu & Sıkı Pansuman!',
      content:
        'Postoperatif dönemde boyunda gelişen küçük bir hematom veya sıkı sargı/boyunluk karotis sinüse sürekli bası uygulayarak PACU veya serviste saatler sonra ani bradikardi, asistoli ve senkop tetikleyebilir. Baş-boyun cerrahisi sonrası gevşek pansuman, boyun çevresi/dren takibi ve ilk 24 saat telemetri/HDU izlemi şarttır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı & İletim (Kardiyoinhibitör Koruması)',
      direction: 'up',
      target: 'KH ≥ 60 atım/dk · Ani R-R Uzaması / Asistoli Sıfır Tolerans (Pacing Pedleri Hazır!)',
      rationale: 'Vagal refleks saniyeler içinde 3–10 saniyelik sinüs arresti veya tam AV bloğa ilerleyebilir.',
    },
    {
      parameter: 'Kan Basıncı & Ön Yük (Vazodepresör / Mikst Koruması)',
      direction: 'stable',
      target: 'OAB ≥ 65–70 mmHg · Övolemi · Direkt Vazopresör (Fenilefrin / Noradrenalin) Hazır',
      rationale: 'Vazodepresör sempatik çekilme Atropin veya kalp piline yanıt vermez; hızlı sıvı ve α₁-vazokonstriksiyon gerektirir.',
    },
    {
      parameter: 'Serebral Perfüzyon (Yaşlı / Aterosklerotik Hasta)',
      direction: 'stable',
      target: 'Normokapni (PaCO₂ 35–40 mmHg) · Karotis Cerrahisinde NIRS / Bazal MAP ≥ %100',
      rationale: 'CSH hastalarının büyük kısmında eşlikçi karotis/serebrovasküler ateroskleroz bulunduğundan kısa süreli hipotansiyon bile iskemik inme yapabilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Neostigmin (Tek Başına veya Yetersiz Antikolinerjikle NMB Geri Döndürme)',
        detail: 'Güçlü muskarinik vagal uyarıyla CSH hastasında ani sinüs arresti veya tam AV blok tetikleyebilir.',
        alternative: 'Rokuronyum + kantitatif TOF + Sugammadeks',
      },
      {
        agent: 'Tekrarlanan Süksinilkolin Dozları & Kontrolsüz Vagotonik Kombinasyon (Yüksek Doz Remifentanil + Deksmedetomidin)',
        detail: 'Sinüs düğümü ve AV iletimi üzerinde aditif vagal depresyon yaratarak karotis sinüs refleksini aşırı şiddetlendirir.',
        alternative: 'Rokuronyum, dengeli Sevofluran/Propofol + titre Fentanil/orta doz Remifentanil',
      },
      {
        agent: 'Preoperatif Tanısal Karotis Sinüs Masajı (CSM) — Özellikle Karotis Üfürümü / TİA / İnme Öyküsünde!',
        detail: 'Plak rüptürü, embolik inme ve uzamış kardiyak arrest riski taşır.',
        alternative: 'Mevcut kardiyoloji belgelerine ve öyküye dayanarak proaktif pacing/arter hazırlığı',
      },
    ],
    caution: [
      {
        agent: 'Kronik β-Bloker, Nondihidropiridin KKB (Diltiazem/Verapamil) & Digoksin',
        detail: 'Kardiyoinhibitör CSH’de bradikardi/asistoli yanıtını derinleştirir; ancak KAH/AF hastasında ani kesilmesi iskemi/taşiaritmi yapar.',
        alternative: 'KAH/KY varsa devam edilir ancak pilsiz hastada transkutanöz pacing pedleri ve Atropin hazır tutulur; kardiyolojiyle doz optimizasyonu yapılır',
      },
      {
        agent: 'Yüksek Seviyeli Spinal / Epidural Sempatik Blok',
        detail: 'T1–T4 kardiyoakseleratör sempatik liflerin bloğu vagal hakimiyet ve vazodepresyon yaratarak CSH atağını ağırlaştırabilir.',
        alternative: 'Düşük seviyeli titre blok veya övolemik genel anestezi + Atropin/Fenilefrin hazırlığı',
      },
      {
        agent: 'Cerrahi Karotis Sinüs Lidokain İnfiltrasyonu (Bilateral Uygulama!)',
        detail: 'Tek taraflı %1 Lidokain refleksi güvenle keser; ancak bilateral sinüs bloğu geçici barorefleks kaybı ve postoperatif şiddetli hipertansiyon/taşikardi yapabilir.',
        alternative: 'Yalnızca ameliyat edilen tek tarafta %1 Lidokain (2–5 mL) adventisya infiltrasyonu ve post-op kan basıncı izlemi',
      },
    ],
    preferred: [
      {
        agent: 'Etomidat veya Yavaş Titre Propofol + Sevofluran + Rokuronyum / Sugammadeks',
        detail: 'Minimal vagal depresyon, stabil hemodinami ve Neostigmin’siz güvenli nöromusküler derlenme sağlar.',
      },
      {
        agent: 'Çekili IV Atropin (0,5–1 mg) + Direkt Vazopresör (Fenilefrin / Noradrenalin) + Transkutanöz Pacing',
        detail: 'Hem kardiyoinhibitör hem vazodepresör bileşeni saniyeler içinde karşılar.',
      },
      {
        agent: 'Cerrahi Tek Taraflı %1 Lidokain Karotis Sinüs Adventisya İnfiltrasyonu',
        detail: 'Baş-boyun ve karotis cerrahisinde tekrarlayan refleks asistoli ve vazodepresör düşüşleri kaynağında keser.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'β-Blokerler, Verapamil / Diltiazem, Digoksin & Klonidin (Hız Düşürücü Ajanlar)',
        action: 'individualize',
        actionLabel: 'KAH/AF’DE DEVAM (PACİNG PEDİ HAZIR!) · PİLSİZ AĞIR CSS’DE KARDİYOLOJİYLE GÖZDEN GEÇİR',
        timing: 'Elektif baş-boyun cerrahisi öncesi hız düşürücü yük kardiyolojiyle değerlendirilir; KAH hastasında β-bloker ani kesilmez',
        rationale: 'Hem iskemik rebound’u hem de refrakter bradikardik arrest riskini dengeler.',
      },
      {
        drugClass: 'Antihipertansifler (ACEi / ARB / Vazodilatörler)',
        action: 'hold',
        actionLabel: 'VAZODEPRESÖR / MİKST CSS’DE AMELİYAT SABAHI ACEi / ARB ATLA',
        timing: 'Ameliyat sabahı ACEi/ARB’nin tutulması vazodepresör refleks hipotansiyonun derinleşmesini azaltır',
        rationale: 'İntraoperatif refrakter vazodilatasyonu ve serebral hipoperfüzyonu önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Tekrarlayan Senkoplu, Pilsiz Ağır Kardiyoinhibitör veya Mikst Karotis Sinüs Sendromu (≥ 3–6 sn Asistoli Öyküsü) — Özellikle Elektif Baş-Boyun / Majör Cerrahi Öncesi',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Kardiyoloji / Elektrofizyoloji (Kalıcı DDD Pacemaker Değerlendirmesi)',
      detail: 'ESC 2018 Sınıf I/IIa endikasyonu olan semptomatik ağır kardiyoinhibitör CSS hastasında majör cerrahi öncesi kalıcı DDD pil implantasyonu perioperatif arrest riskini ortadan kaldırır.',
    },
    {
      condition: 'Kalıcı DDD Pili Çalışır Durumda Olan CSS veya Hafif/Stabil CSH (Transkutanöz Pacing Pedleri, Atropin/VP ve Arter Planı Hazır)',
      decision: 'proceed',
      decisionLabel: 'Pacing Pedleri / CIED Protokolü, Boyun-IJV Koruması ve Sugammadeks ile Devam',
      detail: 'Doğru monitörizasyon ve cerrahi iletişimle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'CSH/CSS alt tipi (kardiyoinhibitör / vazodepresör / mikst), senkop sıklığı ve tetikleyicileri (baş çevirme, tıraş, sıkı yaka), kalıcı pacemaker varlığı/modu (DDD vs VVI), baş-boyun tümör/radyoterapi öyküsü, karotis üfürümü ve hız düşürücü ilaçlar sorgulanır.',
      ],
      diagnosticsAndLabs: [
        '12-derivasyon EKG (bazal sinüs hızı, PR/AV blok, dal bloğu), elektrolitler (K⁺/Mg²⁺), kalıcı pil varsa güncel CIED sorgulaması (< 6–12 ay) ve karotis üfürümü/TİA öyküsünde karotis Doppler USG. (Poliklinikte karotis masajı YAPILMAZ!)',
      ],
      optimizationAndConsults: [
        'Pilsiz ağır semptomatik kardiyoinhibitör/mikst CSS’de kardiyoloji konsültasyonu (kalıcı DDD pil veya geçici transvenöz pil kararı); baş-boyun cerrahisi ekibiyle karotis sinüs yakınlığı ve %1 Lidokain infiltrasyonu planı önceden konuşulur.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezide vagotonik birikimden kaçınan dengeli teknik (Etomidat/Propofol + Sevofluran + Rokuronyum/Sugammadeks). Uygun ekstremite cerrahilerinde periferik sinir bloğu mükemmeldir; yüksek torasik spinal/epidural bloktan kaçınılır.',
      ],
      monitoringAndAccess: [
        'İndüksiyon öncesi 5-derivasyon EKG + (kalıcı pili olmayan kardiyoinhibitör/mikst tipte) yapıştırılmış transkutanöz pacing pedleri; baş-boyun/karotis cerrahisinde veya ağır vazodepresör/mikst tipte invaziv arter hattı! SVK gerekiyorsa subklavyen/femoral veya palpasyonsuz USG IJV.',
      ],
      airwayManagement: [
        'Aşırı boyun hiperekstansiyonu yapmadan nazik laringoskopi (videolaringoskopi yararlı!); endotrakeal tüp boyun etrafından sıkı bağlanmaz (yanak bantlarıyla sabitlenir).',
      ],
      inductionAndMaintenance: [
        'Övolemik indüksiyon; çekili IV Atropin (0,5–1 mg) ve Fenilefrin/Noradrenalin her an hazır. Cerrahi karotis sinüs yakınında çalışırken nabız sesi (pulse oximeter tonu) açık tutulur; ani bradikardide cerrahi durdurma + Atropin + cerrahi %1 Lidokain infiltrasyonu uygulanır.',
      ],
      ventilationFluidPosition: [
        'Baş ve boyun nötr pozisyonda desteklenir (aşırı rotasyon/ekstansiyon ✕!); övolemi ve normokapni korunur.',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 (Neostigmin ✕!), yumuşak uyanma (şiddetli öksürük/boyun hematomu önleme!), gevşek boyun pansumanı ve uyanma boyunca EKG/arter izlemi.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Baş-boyun/tiroid/karotis cerrahisi geçiren veya intraoperatif refleks bradikardi/hipotansiyon atağı yaşayan hastalar en az 24 saat telemetri veya HDU/YBÜ’de izlenir.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (Parasetamol + lokal infiltrasyon + titre düşük doz opioid); boyun ödemi/hematomu ve vagal uyarı tetikleyen bulantı-kusma (Ondansetron + Deksametazon) önlenir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Boyun hematomu, dren tıkanıklığı ve sıkı pansuman saatler sonra gecikmiş karotis sinüs basısı ve ani asistoli yapabilir → boyun şişliği/bradikardi gelişirse derhal pansuman gevşetilir ve cerrahi değerlendirilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'csh-pacemaker-and-vasodepressor-trap',
      title: 'Klinik İnci: “Kalıcı Pili Var, Sorun Olmaz” Yanılgısı & Cerrahi Lidokain Bloğu',
      badge: 'DDD Pil & Vazodepresör Tuzak',
      tone: 'amber',
      items: [
        'Mikst Tipte Pacemaker Yanılgısı: Kalıcı DDD kalp pili karotis sinüs uyarısında kalp hızını 60–70/dk’da tutarak asistoliyi tamamen engeller; ANCAK mikst CSS hastalarının %20–25’inde eşlik eden vazodepresör bileşen (ani sempatik çekilme) devam eder ve kalp hızı 70/dk iken kan basıncı 130’dan 65 mmHg’ye çökebilir! Bu nedenle kalıcı pili olan CSS hastasında bile boyun manipülasyonu sırasında vazopresör ve yakın KB izlemi şarttır.',
        'Cerrahi %1 Lidokain İnfiltrasyonu: Karotis endarterektomi, boyun diseksiyonu veya karotis cisimciği cerrahisinde tekrarlayan bradikardi/hipotansiyonun en kesin çözümü, cerrahın karotis bifürkasyon adventisyasına 2–5 mL %1 Lidokain (adrenalinsiz!) infiltre ederek Hering siniri afferentlerini geçici bloke etmesidir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut Karotis Sinüs Refleks Krizi (Ani Asistoli / Tam AV Blok veya Derin Vazodepresör Şok)',
    subtitle: 'İlk 30 Saniyede Bası Kaldırma, Atropin / Pacing ve Vazopresör Kurtarma',
    triggers: [
      'Boyun/tiroid/karotis cerrahisinde ekartör traksiyonu veya sinüs manipülasyonu',
      'IJV kateterizasyonu sırasında karotis palpasyonu/hematom, aşırı boyun ekstansiyonu veya sıkı ETT bağı',
      'Neostigmin, yüksek doz Remifentanil/Deksmedetomidin veya post-op boyun hematomu',
    ],
    recognition: [
      'Monitörde ani derin sinüs bradikardisi (< 40/dk), tam AV blok veya düz çizgi asistoli (≥ 3 sn) ve/veya arter trasesinde ani ≥ 50 mmHg SKB çöküşü.',
    ],
    immediateSteps: [
      '1. İLK 5 SANİYE — MEKANİK UYARANI DERHAL KES: Cerraha tüm boyun/karotis traksiyonunu anında bırakmasını söyle; boynu nötr pozisyona getir, sıkı ETT bağını/pansumanı gevşet ve %100 O₂ ver.',
      '2. KARDİYOİNHİBİTÖR YANIT (BRADİKARDİ / ASİSTOLİ): Derhal IV Atropin 0,5–1 mg uygula (maks 3 mg). Asistoli 10–15 saniyeden uzun sürüyorsa veya Atropin’e yanıt yoksa DERHAL transkutanöz pacing’i (70–80/dk, akımı capture alana dek artır) başlat; dolaşım yoksa KPR + IV Adrenalin uygula.',
      '3. VAZODEPRESÖR YANIT & TEKRAR ÖNLEME: Hız dönse bile hipotansiyon sürüyorsa hızlı kristalloid + IV Fenilefrin (50–100 µg) veya Noradrenalin infüzyonu başlat. Cerrahi devam edecekse cerrahtan karotis sinüs adventisyasına tek taraflı %1 Lidokain (2–5 mL) infiltrasyonu iste.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-bradycardia',
    portalEmergencyLabel: 'İntraoperatif Bradikardi & Asistoli Protokolünü Aç',
  },
  quickChecklist: [
    'CSH/CSS alt tipi (kardiyoinhibitör / vazodepresör / mikst), senkop öyküsü ve kalıcı DDD pil / CIED sorgulaması doğrulandı',
    'Pilsiz kardiyoinhibitör veya mikst hastada indüksiyon öncesi transkutanöz pacing pedleri yapıştırıldı ve test edildi',
    'Çekili IV Atropin (0,5–1 mg), Fenilefrin/Noradrenalin ve (gerekliyse) invaziv arter hattı hazırlandı',
    'Boyun hiperekstansiyonundan, sıkı ETT bağından ve karotis palpasyonlu IJV’den kaçınıldı; Neostigmin yerine Rokuronyum + Sugammadeks seçildi',
    'Cerrahi ekiple ani traksiyon durdurma + %1 Lidokain sinüs infiltrasyonu ve post-op boyun hematomu / telemetri izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Karotis Arter Hastalığı (CEA / CAS · Baroreseptör & Kemoreseptör Denervasyonu)',
      href: '#arac=comorbidities&sub=carotid-artery-disease',
      badge: 'Vasküler',
    },
    {
      label: 'Sinüs Bradikardisi (İntraoperatif Bradikardi Algoritması & Pacing)',
      href: '#arac=comorbidities&sub=sinus-bradycardia',
      badge: 'Aritmi',
    },
    {
      label: 'Hasta Sinüs Sendromu — SSS (Taşi-Bradi & Kalıcı DDD Pacemaker)',
      href: '#arac=comorbidities&sub=sick-sinus-syndrome',
      badge: 'Aritmi',
    },
    {
      label: 'Feokromositoma ve Paraganglioma — PPGL (Baş-Boyun Karotis Cisimciği / Glomus Tümörleri)',
      href: '#arac=comorbidities&sub=pheochromocytoma',
      badge: 'Endokrin · Baş-Boyun',
    },
    {
      label: 'İntraoperatif Bradikardi & Asistoli Acil Protokolü',
      href: '#arac=emergencies&sub=intraop-bradycardia',
      badge: 'Acil Kriz',
    },
    {
      label: 'Noradrenalin Protokolü (Vazodepresör / Mikst Hipotansiyon Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Neostigmin Kaynaklı Vagal Asistoli Koruması)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Brignole M, Moya A, de Lange FJ, et al. 2018 ESC Guidelines for the Diagnosis and Management of Syncope. Eur Heart J. 2018;39(21):1883–1948.',
      type: 'guideline',
      note: 'Karotis sinüs hipersensitivitesi / sendromu tanı kriterleri (≥ 3 sn asistoli / ≥ 50 mmHg SKB düşüşü), kardiyoinhibitör-vazodepresör-mikst ayrımı ve DDD kalıcı pacemaker endikasyonları.',
    },
    {
      citation:
        'Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay. Circulation. 2019;140(8):e382–e482.',
      type: 'guideline',
      note: 'Semptomatik karotis sinüs sendromunda çift odacıklı (DDD) pacing önerileri ve perioperatif bradikardi yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Autonomic Reflexes & Carotid Sinus Syndrome.',
      type: 'textbook',
      note: 'Baş-boyun/tiroid/karotis cerrahisinde ani asistoli yönetimi, palpasyonsuz santral kateterizasyon, %1 Lidokain adventisya bloğu ve postoperatif boyun hematomu riski.',
    },
  ],
};
