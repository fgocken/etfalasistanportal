import { ComorbidityDefinition } from '../../types/comorbidities';

export const thirdDegreeAvBlock: ComorbidityDefinition = {
  id: 'third-degree-av-block',
  name: '3. Derece AV Blok (Tam Kalp Bloğu)',
  englishName: 'Third-Degree Atrioventricular Block (Complete Heart Block) — Perioperative Pacing, Escape Rhythm & Asystole Management',
  shortCode: '3.° Tam AV Blok',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    '3. Derece AV Blok',
    'Üçüncü Derece AV Blok',
    'Tam AV Blok',
    'Tam Kalp Bloğu',
    'Third-Degree AV Block',
    'Complete Heart Block',
    'CHB',
    'AV Disosiyasyon',
    'Stokes-Adams',
    'İdiyoventriküler Kaçış',
    'Konjenital Tam AV Blok',
    'Aritmi',
    'İletim Bozukluğu',
  ],
  tags: [
    { label: 'CLASS I KALICI PACEMAKER!', tone: 'rose' },
    { label: 'Elektif Cerrahi KESİN ERTELENİR', tone: 'amber' },
    { label: 'Lidokain / Amiodaron = ANİ ASİSTOLİ!', tone: 'indigo' },
    { label: 'Acilde Önce Pacing (Atropine Güvenme!)', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · AHA/ACC/HRS 2018 · ESC Pacing 2021 · ESC NCS 2022 · AHA/ACC 2024',
  summary:
    '3. derece (tam) AV blokta atriyumlardan ventriküllere HİÇBİR elektriksel uyarı geçmez (tam AV disosiyasyon): P dalgaları kendi düzeninde yürürken, ventriküller blok altındaki bağımsız ve yavaş bir kaçış odağıyla (kavşak 40–60/dk dar QRS veya ventriküler 20–40/dk geniş QRS!) atar. Geri döndürülebilir akut bir neden yoksa tüm edinsel 3. derece AV blok olguları asemptomatik bile olsa Class I kalıcı pacemaker endikasyonudur; elektif cerrahi KESİNLİKLE ertelenir. Acil cerrahi zorunluysa indüksiyon öncesi fonksiyonel geçici transvenöz pacemaker (veya test edilmiş transkütan eksternal pacing!) olmadan ASLA anestezi verilmez.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) AKTİF PACİNG HAZIRLIĞI (TERCİHEN GEÇİCİ TRANSVENÖZ PACE VEYA TEST EDİLMİŞ TRANSKÜTAN PEDLER) OLMADAN ANESTEZİ İNDÜKSİYONUNA ASLA BAŞLAMA — anestezikler tek çalışan ventriküler kaçış odağını susturarak ANİ ASİSTOLİ yapar! 2) LİDOKAİN, AMİODARON, PROKAİNAMİD VE FLEKAİNİD KESİNLİKLE VERME — eşlik eden PVC’leri tedavi etmeye çalışırken ventriküler kaçış odağını durdurup ÖLÜMCÜL ASİSTOLİ oluşturursun! 3) GENİŞ-QRS KAÇIŞ RİTMİNDE ATROPİN ETKİSİZDİR (zaman kaybetme → DERHAL PACİNG + ADRENALİN / İZOPROTERENOL)! 4) QT UZATAN İLAÇLARDAN KAÇIN (derin bradikardi + uzun QT = TORSADES DE POINTES)!',
  },
  ecgStrip: {
    patternId: 'third-degree-av-block',
    title: 'Kalibreli EKG Ritim Şeridi — 3. Derece (Tam) AV Blok',
    leadLabel: 'Derivasyon II (DII)',
    heartRateLabel: 'Atriyal: 81/dk · Ventriküler Kaçış: 38/dk',
    keyFinding: 'TAM AV DİSOSİYASYON · P ≠ QRS · Yavaş Geniş Kaçış Ritmi (38/dk)',
    metrics: [
      { label: 'AV İlişkisi', value: 'TAM DİSOSİYASYON (İletilen P YOK!)', highlight: true },
      { label: 'Atriyal Hız (P–P)', value: '81/dk (740 ms · Kendi İçinde Düzenli)' },
      { label: 'Ventriküler Kaçış (R–R)', value: '38/dk (1600 ms · Geniş QRS 140 ms)', highlight: true },
      { label: 'Tedavi Önceliği', value: 'DERHAL PACİNG (Class I Kalıcı Pace!)' },
    ],
    caption:
      'P₁–P₅ dalgaları 81/dk hızla kendi düzenli aralığında yürürken, geniş ventriküler kaçış QRS’leri (140 ms) 38/dk hızla tamamen bağımsız atar (P–QRS mesafesi her vuruda değişir). Bu ritimde anestezi indüksiyonu doğrudan asistoliye yol açabilir!',
  },
  cockpitHighlights: [
    {
      label: 'Elektif Cerrahi Kararı',
      value: 'KESİN ERTELE → CLASS I PACEMAKER',
      detail: 'Geri döndürülebilir neden (K⁺/ilaç/Lyme/akut inf. MI) yoksa asemptomatik olsa bile önce kalıcı pace!',
      tone: 'rose',
    },
    {
      label: 'Acil Cerrahi Ön Koşulu',
      value: 'Pre-İndüksiyon Transvenöz / Transkütan Pace',
      detail: 'Test edilmiş mekanik capture (arteriyel nabızla doğrulanmış!) + IV Adrenalin/İzoproterenol hazır!',
      tone: 'amber',
    },
    {
      label: 'Kaçış Odağına Göre Risk',
      value: 'Dar QRS (40–60) vs Geniş QRS (20–40!)',
      detail: 'Geniş-QRS ventriküler kaçış son derece unstabildir, Atropin’e YANITSIZDIR ve ani asistoli yapar!',
      tone: 'indigo',
    },
    {
      label: 'Ölümcül İlaç Yasağı',
      value: 'Lidokain · Amiodaron · β-Bloker YASAK!',
      detail: 'Kaçış odağını susturarak asistoli yapar; derin bradikardide QT uzatan ilaçlar Torsades tetikler!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Tam AV Disosiyasyon & Kaçış Odağı Hiyerarşisi: Atriyal uyarılar ventriküllere hiç ulaşmaz. Yaşamı sürdüren tek şey blok seviyesinin altındaki kaçış (escape) odağıdır: (1) AV kavşak kaçışı (dar QRS < 120 ms, 40–60/dk — tipik olarak konjenital tam AV blok veya geçici inferior MI; görece stabildir), (2) İdiyoventriküler kaçış (geniş QRS ≥ 120 ms, 20–40/dk — dejeneratif fibrozis, anterior MI, TAVI/AVR, hiperkalemi; son derece güvenilmez ve ani asistoliye yatkındır!).',
    'İki Katlı Hemodinamik Çöküş: (1) Sabit aşırı düşük kalp hızı (`CO = HR × SV`) — hasta hipotansiyona taşikardiyle yanıt VEREMEZ! (2) AV senkroninin (atrial kick) kaybı — atriyumlar kapalı AV kapaklara karşı kasıldığında juguler venlerde “kanon a dalgaları” oluşur ve kalp debisi ek olarak %20–30 düşer.',
    'Bradikardiye Bağımlı Torsades de Pointes (Uzun QT!): 30–40/dk’lık ağır bradikardi aksiyon potansiyeli süresini ve QT aralığını belirgin uzatır; hipokalemi, hipomagnezemi veya QT uzatan ilaçlarla (Ondansetron, Haloperidol, Amiodaron, Sevofluran) ani polimorfik VT / Torsades de Pointes tetiklenebilir → tedavi hızı PACİNG ile artırmaktır!',
    'Neden Lidokain / Antiaritmik Ölümcüldür?: Tam AV blokta ventriküler kaçış odağının (veya kaçış kaynaklı PVC’lerin) antiaritmiklerle (Lidokain, Amiodaron, Prokainamid) baskılanması kalpteki tek aktif elektriksel odağı kapatarak doğrudan ventriküler asistoliye yol açar!',
  ],
  severityClassification: {
    title: '3. Derece (Tam) AV Blok Klinik Alt Tipleri & Acil Risk Sınıflaması (AHA/ACC 2018 · ESC 2021)',
    rows: [
      {
        stage: 'Edinsel Geniş-QRS Tam AV Blok (İnfra-Hisiyen · 20–40/dk)',
        criteria: 'QRS ≥ 120 ms · Ventriküler kaçış < 40/dk · Senkop (Stokes–Adams), şok, KKY veya asemptomatik',
        anestheticImplication:
          'EN YÜKSEK ANİ ASİSTOLİ RİSKİ! Atropin etkisizdir. Elektif cerrahi kesin ertelenir; acil cerrahide pre-indüksiyon geçici transvenöz pacemaker (veya acil transkütan pacing + Adrenalin/İzoproterenol) ZORUNLUDUR!',
      },
      {
        stage: 'Akut Geri Döndürülebilir Tam AV Blok (İnferior MI · Hiperkalemi · İlaç Toksisitesi · Lyme)',
        criteria: 'Akut RCA enfarktüsü (çoğunlukla dar QRS), K⁺ > 6,5 mEq/L, β-bloker/KKB/Digoksin aşırı dozu veya Lyme karditi',
        anestheticImplication:
          'Acil nedene yönelik tedavi (hiperkalemide IV Kalsiyum!, dijitalde Digibind, β-bloker/KKB’de Glukagon/Kalsiyum/İnsülin, MI’de PKG!) + iyileşene dek geçici pacing desteği sağlanır; elektif cerrahi ertelenir.',
      },
      {
        stage: 'Konjenital İzole Tam AV Blok (Anne Anti-Ro/SSA · Dar QRS 45–60/dk)',
        criteria: 'Çoğunlukla AV düğüm düzeyinde, dar QRS kavşak kaçışı · Genç yaşta asemptomatik olabilir',
        anestheticImplication:
          'Gündüz ortalama KH < 50/dk, > 3 sn duraklama, geniş QRS, uzun QT, LV disfonksiyonu veya semptom varsa Class I kalıcı pace; asemptomatik olsa dahi her ameliyatta göğüste hazır transkütan pacing pedleri ZORUNLUDUR!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Elektif Cerrahiyi KESİN ERTELE; Acil Cerrahide Pre-İndüksiyon Aktif Pacing Olmadan ASLA İndüksiyon Yapma!',
      content:
        'Edinsel tam AV blokta kalıcı pacemaker Class I zorunluluktur (ESC 2021 / AHA 2018). Hayatı tehdit eden acil cerrahide indüksiyon öncesi ideal olarak geçici transvenöz pacemaker (veya anında mümkün değilse AP yerleşimli, capture eşiği doğrulanmış transkütan pacing!) + invaziv arteriyel hat hazır olmalıdır.',
    },
    {
      number: 2,
      title: 'Mekanik Capture’ı MUTLAKA Arteriyel Hat veya Nabızla Doğrula — EKG’deki Pacing Spike’ına Aldanma!',
      content:
        'Transkütan veya transvenöz pacing sırasında monitörde düzenli “pacing spike” ve geniş QRS görünmesine rağmen yetersiz akım/elektrot teması nedeniyle gerçek mekanik sistol (nabız) oluşmayabilir (“pseudocapture”)! Mekanik yakalamayı daima invaziv arteriyel trase, pletismograf veya femoral/karotis nabızla doğrula.',
    },
    {
      number: 3,
      title: 'Lidokain, Amiodaron ve Tüm Sınıf I/III Antiaritmikler YASAK (Kaçış Odağını Susturup Asistoli Yapar!)',
      content:
        'Tam AV blokta görülen ventriküler ektopi/kaçış vurularını baskılamak amacıyla IV Lidokain, Amiodaron veya Prokainamid verilmesi, ventrikülleri çalıştıran tek kaçış odağını susturarak ani asistoli yaratır!',
    },
    {
      number: 4,
      title: 'Geniş-QRS Kaçışta Atropinle Vakit Kaybetme — Acil Tedavi PACİNG + ADRENALİN / İZOPROTERENOL’DÜR!',
      content:
        'Atropin yalnızca parasempatik inervasyonlu AV düğümde etkilidir; infra-Hisiyen geniş-QRS tam AV blokta etkisizdir! Acil bradikardi/şokta derhal transkütan pacing başlat ve mekanik capture sağlanana kadar IV Adrenalin (2–10 mcg/dk) veya İzoproterenol (2–10 mcg/dk) ile köprüle.',
    },
    {
      number: 5,
      title: 'Sabit Hızda (VVI/Transkütan Pacing) Ön Yükü & SVR’yi Koru; QT Uzatan İlaçlardan ve Hiperkalemiden Kaçın!',
      content:
        'Acil ventriküler pacing (VVI) sırasında AV senkroni (atrial kick) yoktur — kalp debisini sürdürmek için övolemi/yüksek-normal ön yük ve korunmuş SVR (ani vazodilatasyon/tek-doz yüksek spinal yok!) şarttır. Serum K⁺ ve Mg²⁺ normal tutulmalı, QT uzatan ilaçlardan kaçınılmalıdır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı / Pacing Hedefi (Mutlak 1. Öncelik!)',
      direction: 'up',
      target: 'Pacing ile 65 – 80 atım/dk (Mekanik capture arteriyel traseyle doğrulanmış!)',
      rationale:
        'Kendi kaçış hızı (20–40/dk) doku perfüzyonunu karşılayamaz ve uzun QT/Torsades ile ani asistoli riski taşır.',
    },
    {
      parameter: 'Ön Yük (Preload — AV Senkroni Yokluğunda!)',
      direction: 'up',
      target: 'Yeterli – Yüksek Normal (Hipovolemiden kesin kaçın!)',
      rationale:
        'VVI / transkütan pacingde atriyal katkı (atrial kick) olmadığından yeterli atım hacmi için güçlü ön yük şarttır.',
    },
    {
      parameter: 'Ard Yük (SVR / OAB)',
      direction: 'up',
      target: 'Korunmuş (OAB ≥ 65–70 mmHg · Ani vazodilatasyon ve yüksek spinalden kaçın)',
      rationale:
        'Sabit hızda çalışan kalp, SVR düşüşüne refleks taşikardiyle yanıt veremez → ani derin hipotansiyon gelişir.',
    },
    {
      parameter: 'Elektrolit & QT Koruması',
      direction: 'stable',
      target: 'K⁺ 4,0–4,5 mEq/L · Mg²⁺ > 2,0 mg/dL · Normotermi · Normokapni',
      rationale:
        'Hiperkalemi pacing capture eşiğini yükseltip bloğu derinleştirir; hipokalemi/hipomagnezemi ise bradikardi zemininde Torsades de Pointes tetikler.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Sorumlu AV / İletim Baskılayıcılar (β-Bloker, Verapamil/Diltiazem, Digoksin, Amiodaron, Donepezil)',
        action: 'hold',
        actionLabel: 'DERHAL KES & TOKSİSİTEYİ TEDAVİ ET!',
        timing: 'Yeni/edinsel tam AV blokta tüm iletim baskılayıcı ilaçlar hemen kesilir; toksisite şüphesinde spesifik antidot (Glukagon, IV Kalsiyum, yüksek doz İnsülin, Digibind) uygulanır',
        rationale: 'İlaç toksisitesine bağlı geri döndürülebilir tam AV blokta acil antidot ve geçici pacing hayat kurtarır.',
      },
    ],
    avoid: [
      {
        agent: 'Lidokain, Amiodaron, Prokainamid, Flekainid (Sınıf I & III Antiaritmikler)',
        detail:
          'Ventriküler kaçış odağının otomatizmasını doğrudan baskılayarak anında VENTRİKÜLER ASİSTOLİ ve kardiyak arrest yapar!',
        alternative: 'Eşlik eden PVC’leri veya kaçış vurularını antiaritmikle baskılama — temel tedavi PACİNG ile kalp hızını 70–80/dk’ya çıkarmaktır!',
      },
      {
        agent: 'Tüm AV / Kaçış Baskılayıcılar (β-Bloker, Verapamil/Diltiazem, Deksmedetomidin, Yüksek Doz Remifentanil, Digoksin)',
        detail: 'Hem kaçış hızını hem kontraktiliteyi çökertip kalıcı/geçici pacing bağımlılığını derinleştirir.',
        alternative: 'Aktif pacing güvencesinde Etomidat/Ketamin + dengeli Fentanil + Roküronyum + Sugammadeks.',
      },
      {
        agent: 'Süksinilkolin, Neostigmin & Yüksek Torasik Spinal/Epidural (≥ T4)',
        detail:
          'Süksinilkolin vagal bradikardi + K⁺ artışı (capture eşiği ↑!), Neostigmin vagal depresyon, yüksek spinal ise T1–T4 sempatik kayıp + ani SVR/ön yük çöküşü yapar.',
        alternative: 'Roküronyum + Sugammadeks; genel anestezi (aktif pacing altında!) veya yüzeyel periferik sinir bloğu.',
      },
      {
        agent: 'QT Uzatan İlaçlar (Ondansetron Yüksek Doz, Droperidol, Haloperidol — Pacing Yokken!)',
        detail: 'Ağır bradikardi (30–40/dk) zemininde QT’yi daha da uzatarak Torsades de Pointes tetikleyebilir.',
        alternative: 'PONV’de Deksametazon / Propofol; temel koruma hızı pacing ile ≥ 70/dk tutmaktır.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek MAC Volatil Ajanlar & Hızlı Propofol Bolusu',
        detail: 'Hem kaçış odağını baskılar hem SVR/venöz dönüşü düşürerek sabit hızdaki kalpte derin hipotansiyon yapar → Etomidat (veya Ketamin) ile stabil indüksiyon tercih edilir.',
      },
      {
        agent: 'Monopolar Elektrokoter (Geçici Transvenöz Pacemaker Takılıysa!)',
        detail: 'Elektromanyetik interferans geçici VVI pacemaker’ı inhibe edip (oversensing!) ani asistoli yapabilir → bipolar koter kullan veya geçici pace’i asenkron VOO moduna al!',
      },
    ],
    preferred: [
      {
        agent: '1. Basamak Güvence: Pre-İndüksiyon Geçici Transvenöz Pacemaker (veya AP Test Edilmiş Transkütan Pacing)',
        detail: 'İndüksiyon ve cerrahi boyunca kesin ventriküler hız ve debi güvencesi sağlar.',
      },
      {
        agent: 'İndüksiyon & İdame (Pacing Güvencesinde): Etomidat veya Ketamin + Dengeli Fentanil + Roküronyum + Sugammadeks · Düşük-Orta MAC Sevofluran/İzofluran',
        detail: 'Kaçış otomatizmasını ve SVR’yi en iyi koruyan yaklaşımdır.',
      },
      {
        agent: 'Farmakolojik Köprü (Pacing Hazırlanırken): IV Adrenalin (2–10 mcg/dk) · IV İzoproterenol (2–10 mcg/dk — koroner iskemi yoksa!) · Dopamin (5–20 mcg/kg/dk)',
        detail: 'Kaçış hızını ve kontraktiliteyi artırarak geçici/transkütan pacing kurulana kadar zaman kazandırır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Tüm Edinsel 3. Derece (Tam) AV Blok Olguları (Asemptomatik Olsa Bile!) — Elektif Cerrahi',
      decision: 'defer',
      decisionLabel: 'KESİN ERTELE · ÖNCE KALICI PACEMAKER (CLASS I!)',
      detail:
        'AHA/ACC/HRS 2018, ESC 2021 & ESC 2022: Elektif non-kardiyak cerrahi kesinlikle ertelenir; geri döndürülebilir akut neden yoksa önce kalıcı (tercihen çift odacıklı DDD) pacemaker implante edilir.',
    },
    {
      condition: 'Hayatı / Uzvu Tehdit Eden Acil Cerrahi (Tam AV Blok Altında)',
      decision: 'individualize',
      decisionLabel: 'PRE-İNDÜKSİYON GEÇİCİ TRANSVENÖZ / TRANSKÜTAN PACİNG İLE ACİL',
      detail:
        'Asla pacing güvencesi olmadan indüksiyon yapılmaz; ameliyathane içinde test edilmiş mekanik capture + arteriyel hat + kronotrop infüzyonuyla ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Senkop (Stokes–Adams nöbeti!), presenkop, göğüs ağrısı (akut MI!), nefes darlığı, ateş/üfürüm (aortik kök apsesi!), kene ısırığı (Lyme!) ve TAVI/kalp cerrahisi öyküsü sorgulanmalıdır.',
        'Genç/çocuk hastada maternal SLE / Anti-Ro(SSA)-Anti-La(SSB) kaynaklı konjenital tam AV blok öyküsü araştırılır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: Tam AV disosiyasyon, kaçış hızı ve **kaçış QRS genişliği (< 120 ms vs ≥ 120 ms!)**, QTc süresi ve akut MI (anterior vs inferior) bulguları.',
        'Acil Laboratuvar: Serum K⁺ (hiperkalemi!), Mg²⁺, Ca²⁺, Kardiyak Troponin, böbrek fonksiyonları ve (kullanıyorsa) Digoksin düzeyi.',
      ],
      optimizationAndConsults: [
        'Acil Kardiyoloji konsültasyonu: Elektif vakada kalıcı pacemaker; acil cerrahide pre-indüksiyon geçici transvenöz pacemaker (tercihen sağ internal juguler veya femoral ven — aktif fiksasyonlu tel en güvenlisidir!) yerleştirilmesi koordine edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel Anestezi: Aktif pacing güvencesinde Etomidat (veya Ketamin) + dengeli Fentanil + Roküronyum + Sugammadeks. Yüksek nöraksiyel bloktan (≥ T4) ve Deksmedetomidin’den kesinlikle kaçınılır.',
        'Geçici transvenöz pace takılıyken monopolar koter kullanılacaksa cihaz **asenkron VOO moduna** alınır veya bipolar koter tercih edilir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG + **İNDÜKSİYON ÖNCESİ AP POZİSYONDA YAPIŞTIRILMIŞ TRANSKÜTAN PACİNG / DEFİBRİLATÖR PEDLERİ** (geçici transvenöz tel olsa bile yedek olarak!).',
        '**PRE-İNDÜKSİYON İNVAZİV ARTERİYEL KATETER (KRİTİK!):** Pacing sırasında mekanik yakalamayı (her QRS spike’ının gerçek arteriyel nabız ürettiğini!) anlık doğrulamak için altın standarttır.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi geçici pacing capture eşiği (ör. 2x eşik akım) ve yedek IV Adrenalin / İzoproterenol infüzyonu hazır olmalıdır.',
        'Övolemi, OAB ≥ 65–70 mmHg, normotermi, normal K⁺/Mg²⁺ ve normokapni/normoksi sürdürülür.',
      ],
      emergenceAndExtubation: [
        'Roküronyum + Sugammadeks ile pürüzsüz geri dönüş sağlanır; geçici pacemaker telinin yerinden oynamaması (öksürük/ajitasyon!) için sakin ekstübasyon ve YBÜ transferinde aktif pacing monitörizasyonu şarttır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Acil cerrahi geçiren tüm tam AV blok hastaları kalıcı pacemaker takılana dek **YBÜ / Koroner Yoğun Bakımda** sürekli EKG telemetrisi, arteriyel nabız ve aktif geçici pacing ile izlenmelidir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geçici transvenöz telin yerinden çıkması (capture kaybı) veya pil tükenmesi açısından günlük eşik kontrolü yapılır; sorumlu AV baskılayıcı ilaçlar kalıcı pacemaker takılmadan kesinlikle yeniden başlanmaz.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'avb3-congenital-and-pseudocapture',
      title: 'Konjenital Tam AV Blok (Anti-Ro/SSA), Geçici Pace Koter Kuralı & Pseudocapture Tuzağı',
      badge: 'Yatak Başı Kritik İnciler',
      tone: 'rose',
      items: [
        'Pseudocapture (Yalancı Yakalama) Tuzağı: Transkütan pacing sırasında güçlü göğüs kası seğirmesi ve monitörde dev pacing artefaktları, gerçek ventriküler mekanik sistol varmış gibi yanıltıcı görüntü oluşturabilir! Asla yalnız EKG’ye güvenme — mutlaka arteriyel dalga formu, SpO₂ pletismografı veya femoral nabızla mekanik capture’ı doğrula!',
        'Geçici Transvenöz Pace & Monopolar Koter: Geçici VVI jeneratör monopolar koter sinyalini kendi QRS’i sanıp (oversensing) pacing’i durdurabilir → koterden önce bipolar koter seç veya geçici jeneratörü asenkron VOO (sensitivite kapalı) moduna al ve koter plağını kalpten uzak yerleştir.',
        'Konjenital Tam AV Blok (Anne Anti-Ro/SSA & Anti-La/SSB): Maternal otoantikorların fetal AV düğümü hasarlamasıyla oluşur; genellikle dar-QRS (45–60/dk) kavşak kaçışlıdır. Asemptomatik genç hastalar dahi anestezi altında ani bradikardi/senkop yaşayabileceğinden her operasyonda göğüste AP transkütan pacing pedleri hazır olmalıdır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Tam AV Blokta Akut Ventriküler Asistoli, Pacing Capture Kaybı & Bradikardiye Bağlı Torsades de Pointes',
    subtitle: 'Ani düz çizgi/asistoli, nabızsız pacing spike’ları veya ağır bradikardide polimorfik VT (Torsades)',
    triggers: [
      'Anestezi indüksiyonu, Lidokain/Amiodaron verilmesi veya geçici pace telinin yerinden çıkması / koter oversensing’i',
      'Hiperkalemi, hipoksi, asidoz veya akut miyokard iskemisine bağlı pacing eşiğinin yükselmesi (capture kaybı)',
      'Ağır bradikardi (30–40/dk) + hipokalemi/hipomagnezemi/QT uzatan ilaç → Torsades de Pointes',
    ],
    recognition: [
      'EKG’de P dalgaları sürerken QRS’lerin tamamen kaybolması (ventriküler asistoli), arteriyel trasede düz çizgi ve EtCO₂’de ani sıfırlanma; VEYA pacing spike’larının ardından mekanik nabız oluşmaması (capture kaybı); VEYA dönen eksenli polimorfik VT (Torsades).',
    ],
    immediateSteps: [
      '1. NABIZ YOKSA DERHAL KPR BAŞLAT & %100 O₂ VER: Cerrahiyi durdur, koter varsa derhal kapat (oversensing’i çöz!), anestezik ajanları kapat.',
      '2. TRANSKÜTAN PACİNGİ DERHAL BAŞLAT / CAPTURE’I KURTAR: AP pedlerle transkütan pacing’i 70–80/dk’ya ayarla ve akımı (mA) arteriyel trase/femoral nabızda mekanik capture görünene kadar hızla yükselt (+10 mA emniyet payı)! Geçici transvenöz pace varsa kabloları/pili kontrol et, çıkışı (mA) maksimuma çıkar ve asenkron VOO moduna al!',
      '3. FARMAKOLOJİK KÖPRÜ & NEDEN TEDAVİSİ: IV Adrenalin (arrestte 1 mg; nabızlı şokta 2–10 mcg/dk infüzyon) veya IV İzoproterenol (2–10 mcg/dk) başlat; hiperkalemi şüphesinde derhal IV Kalsiyum Klorür 1 g (veya Kalsiyum Glukonat 3 g — capture eşiğini hemen düşürür!) ver!',
      '4. BRADİKARDİYE BAĞLI TORSADES DE POINTES İSE: Nabızsızsa DERHAL DEFİBRİLASYON (200 J bifazik) + IV Magnezyum Sülfat 2 g (1–2 dk’da) + tekrarını önlemek için PACİNG HIZINI 90–100/dk’YA ÇIKAR (overdrive pacing — QT’yi kısaltır! Amiodaron VERME!).',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Anestezi Acilleri: Malign Aritmiler, Asistoli & Acil Pacing Protokolünü Aç',
  },
  quickChecklist: [
    '12-derivasyon EKG doğrulandı: Tam AV disosiyasyon (P ≠ QRS), kaçış hızı ve QRS genişliği (dar vs geniş), QTc ve akut MI/hiperkalemi taraması.',
    'Edinsel tam AV blokta elektif cerrahi KESİN ERTELENDİ (Class I kalıcı pacemaker!).',
    'Acil cerrahi zorunluysa indüksiyon öncesi geçici transvenöz pace (veya AP test edilmiş transkütan pedler!) + pre-indüksiyon invaziv arteriyel hat hazırlandı.',
    'Mekanik capture (arteriyel dalga/nabız!) teyit edildi; monopolar koter kullanılacaksa VOO modu / bipolar koter planlandı.',
    'Lidokain, Amiodaron, β-bloker, KKB, Deksmedetomidin, Süksinilkolin, Neostigmin, yüksek spinal ve QT uzatan ilaçlar plandan çıkarıldı.',
    'IV Adrenalin / İzoproterenol, IV Kalsiyum + MgSO₄ ve post-op kalıcı pacemaker takılana dek YBÜ yatağı hazırlandı.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler, Asistoli & Acil Pacing', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Kritik' },
    { label: '2. Derece AV Blok (Mobitz I & II)', href: '#arac=comorbidities&sub=second-degree-av-block', badge: 'Komorbidite' },
    { label: '1. Derece AV Blok', href: '#arac=comorbidities&sub=first-degree-av-block', badge: 'Komorbidite' },
    { label: 'Büyük Arter Transpozisyonu (ccTGA Tam AV Blok)', href: '#arac=comorbidities&sub=transposition-of-great-arteries', badge: 'Komorbidite' },
    { label: 'EKG Monitörizasyonu (DII vs V5)', href: '#arac=monitoring&sub=ecg', badge: 'Monitör' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay. Circulation. 2019;140(8):e382–e482.',
      note: 'Edinsel 3.° AV blokta semptomdan bağımsız Class I kalıcı pacemaker endikasyonu, konjenital tam AV blok eşikleri ve geniş-QRS kaçışta Atropin’in etkisizliği.',
    },
    {
      type: 'guideline',
      citation:
        'Glikson M, Nielsen JC, Kronborg MB, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427–3520.',
      note: 'Tam AV blokta acil geçici pacing (transvenöz/transkütan), geri döndürülebilir nedenler (hiperkalemi, ilaç, Lyme, MI) ve kalıcı DDD pacing önerileri.',
    },
    {
      type: 'guideline',
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Non-Cardiac Surgery Guidelines & Thompson A, Fleischmann KE, et al. 2024 AHA/ACC Perioperative Cardiovascular Management Guideline.',
      note: 'Elektif cerrahi erteleme zorunluluğu, acil cerrahide pre-indüksiyon pacing ve koter interferans (VOO/bipolar) yönetimi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Abnormalities of Cardiac Conduction and Cardiac Rhythm (Third-Degree AV Block).',
      note: 'Lidokain/antiaritmik kaçış baskılama yasağı, pseudocapture tuzağı, bradikardiye bağlı Torsades’ta overdrive pacing ve anestezik seçimi.',
    },
  ],
};
