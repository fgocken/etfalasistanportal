import { ComorbidityDefinition } from '../../types/comorbidities';

export const cardiacImplantableElectronicDevices: ComorbidityDefinition = {
  id: 'cardiac-implantable-electronic-devices',
  name: 'Kardiyak İmplante Edilebilir Elektronik Cihazlar (CIED — Pacemaker, ICD & CRT)',
  englishName:
    'Cardiac Implantable Electronic Devices (Permanent Pacemaker, ICD, CRT-P/CRT-D, Leadless & Subcutaneous S-ICD) — Perioperative EMI, Magnet & Reprogramming Management',
  shortCode: 'CIED (PM / ICD / CRT)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'CIED',
    'Cardiac Implantable Electronic Devices',
    'Pacemaker',
    'Kalıcı Kalp Pili',
    'Kalp Pili',
    'ICD',
    'İmplante Edilebilir Kardiyoverter Defibrilatör',
    'CRT',
    'CRT-D',
    'CRT-P',
    'Biventriküler Pacemaker',
    'Leadless Pacemaker',
    'Micra',
    'Aveir',
    'S-ICD',
    'Subkutan ICD',
    'Mıknatıs',
    'Elektromanyetik İnterferans',
    'EMI',
    'Koter',
    'VOO',
    'DOO',
    'NBG Kodu',
  ],
  tags: [
    { label: 'ICD’de Mıknatıs SADECE Şoku Kapatır — Pacing Asenkron OLMAZ!', tone: 'rose' },
    { label: 'Leadless (Micra®): Mıknatıs Yanıtı YOKTUR!', tone: 'amber' },
    { label: 'Sorgulama: PM < 12 Ay · ICD / CRT < 6 Ay', tone: 'indigo' },
    { label: 'Göbek Üstü Koter: Bipolar / Programlayıcı + Arter/Plet!', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ASA CIED Practice Advisory 2020 · ESC Non-Cardiac Surgery 2022 · ESC Pacing 2021 · HRS/ASA Consensus · Stoelting’s 8. Baskı',
  summary:
    'Kardiyak İmplante Edilebilir Elektronik Cihazlar (**CIED**); **Kalıcı Pacemaker (PM)**, **İmplante Edilebilir Kardiyoverter Defibrilatör (ICD)**, **Kardiyak Resenkronizasyon Tedavisi (CRT-P / CRT-D)**, **kablosuz (leadless) pacemaker (Micra® / Aveir®)** ve **subkutan ICD (S-ICD)** sistemlerini kapsar. Perioperatif anestezi güvenliğinin temel ekseni; cerrahi **elektromanyetik interferansın (EMI — özellikle göbek üstü monopoler elektrokoter!)** yol açabileceği iki ölümcül felaketi önlemektir: (1) **Pacemaker-bağımlı hastada** EMI’nin intrinsik QRS sanılıp (oversensing) pacing’in inhibe olması sonucu **ani asistol**, (2) **ICD hastasında** EMI’nin ventriküler fibrilasyon/taşikardi sanılması sonucu **uygunsuz şok / ATP deşarjı** ve hastanın cerrahi sahada ani sıçraması/VT tetiklenmesi. Ayrıca **mıknatısın PM ile ICD’de tamamen farklı çalıştığı**, **Leadless pacemakerda mıknatıs yanıtı olmadığı**, koter sırasında gerçek nabzın mutlaka **SpO₂ pletismografi veya arter trasesiyle** doğrulanması gerektiği ve **taze implantlarda (< 3–6 ay) SVK kılavuz telinin lead’leri yerinden oynatabileceği** bilinmelidir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) ICD HASTASINDA MIKNATIS SADECE TAŞİARİTMİ TEDAVİSİNİ (ŞOK/ATP) ASKIYA ALIR — ANTİBRADİKARDİ PACİNG’İ ASENKRON MODA (VOO/DOO) ÇEVİRMEZ! Pacemaker-bağımlı bir ICD hastasında göbek üstü monopoler koter varsa mıknatıs YETMEZ; mutlaka kardiyoloji/teknisyen programlayıcısı ile asenkron moda alınmalıdır! 2) KABLOSUZ (LEADLESS — MICRA® / AVEIR®) PACEMAKERLARDA MIKNATIS YANITI YOKTUR! 3) DEFİBRİLATÖR PEDLERİNİ ASLA JENERATÖRÜN TAM ÜZERİNE YAPIŞTIRMA (A-P YERLEŞİM, ≥ 8–10 CM UZAKTA)! 4) ŞOKU KAPATILAN VEYA MODU DEĞİŞTİRİLEN HİÇBİR HASTAYI CİHAZ ORİJİNAL AYARLARINA DÖNDÜRÜLMEDEN MONİTÖRSÜZ SERVİSE GÖNDERME!',
  },
  ecgStrips: [
    {
      patternId: 'cied-dual-chamber-paced',
      tabLabel: '1. Normal DDD Pacing (A+V Capture)',
      title: 'Kalibreli EKG Ritim Şeridi — Normal Çift Odacıklı (DDD) Pacing (%100 Capture)',
      leadLabel: 'Derivasyon II (DII)',
      heartRateLabel: '75 / dk (Düzenli R-R = 800 ms)',
      keyFinding: 'Atriyal Spike → P Dalgası → 160 ms AV Gecikme → Ventriküler Spike → Geniş RV-Paced QRS (160 ms)',
      metrics: [
        { label: 'Pacing Spikeları', value: 'Keskin Dikey A-Spike & V-Spike (Her İkisi de Yakalıyor)', highlight: true },
        { label: 'AV Gecikme', value: '160 ms (4 Küçük Kare · Sabit Senkronize)' },
        { label: 'Paced QRS', value: '160 ms Geniş (RV Apikal Pacing → LBBB-Benzeri + Diskordan T)', highlight: true },
        { label: 'Monitör Kuralı', value: 'EKG Pacing Modunu Aç + SpO₂ Plet / Arterle Nabız Doğrula' },
      ],
      caption:
        'Her atımda keskin atriyal spike sonrası küçük P dalgası, 160 ms AV gecikme ardından ventriküler spike ve hemen sonrasında geniş RV-apikal paced QRS kompleksi (uygun diskordan pozitif T dalgası ile) görülmektedir. Not: Modern bipolar lead’lerde pacing spikeları çok küçük olabilir ve EKG monitöründe "Pacer Detect" açılmazsa gözden kaçabilir.',
    },
    {
      patternId: 'cied-failure-to-capture',
      tabLabel: '2. Capture Kaybı (Spike Var · QRS Yok!)',
      title: 'Kalibreli EKG Ritim Şeridi — CIED Malfunction: Ventriküler Capture Kaybı (Asistol!)',
      leadLabel: 'Derivasyon II (DII)',
      heartRateLabel: 'İlk 2 Vuru 75/dk → Ani Ventriküler Asistol!',
      keyFinding: '3. ve 4. V-Spike Zamanında Ateşleniyor ANCAK Ardında QRS & Mekanik Kasılma YOK!',
      metrics: [
        { label: 'Kritik Hata', value: 'Spike Var, QRS Yok = Failure to Capture (Nabızsız!)', highlight: true },
        { label: 'Monitör Tuzağı', value: 'EKG Spikeları Yanlışlıkla "75/dk" Sayabilir → Arter/Plet Düz!', highlight: true },
        { label: 'Başlıca Nedenler', value: 'Hiperkalemi · İskemi · Asidoz · LA Toksisitesi · Lead Kayması' },
        { label: 'Acil Kurtarma', value: 'Transkütan Pacing (TCP) + K⁺/İskemi Düzelt + Programlayıcı' },
      ],
      caption:
        'İlk iki DDD paced vurunun ardından 3. ve 4. ventriküler pacing spikeları zamanında ateşlenmesine karşın miyokard depolarize olmamış (düz izoelektrik hat = Capture Kaybı / Ventriküler Asistol!). Bu tablo hiperkalemi, ağır asidoz, akut iskemi, lokal anestezik toksisitesi veya SVK teliyle lead kayması sırasında gelişir; arteriyel dalga veya SpO₂ pletismografi izlenmezse ölümcül gecikme yaşanır.',
    },
  ],
  cockpitHighlights: [
    {
      label: 'Cihaz Tipi & Mıknatıs Kuralı',
      value: 'PM → ASENKRON · ICD → SADECE ŞOK KAPALI!',
      detail: 'ICD’de mıknatıs pacing’i asenkron YAPMAZ! Leadless (Micra®) pacemakerda mıknatıs HİÇ çalışmaz!',
      tone: 'rose',
    },
    {
      label: 'Pre-Op Sorgulama Süresi',
      value: 'PM < 12 AY · ICD / CRT < 6 AY',
      detail: 'Cihaz kartı, üretici, pacing bağımlılığı, pil ömrü (ERI/EOL) ve son sorgulama raporu şarttır (ASA 2020 / ESC 2022).',
      tone: 'indigo',
    },
    {
      label: 'Cerrahi Bölge & Koter (EMI)',
      value: 'GÖBEK ALTI: DÜŞÜK · GÖBEK ÜSTÜ: YÜKSEK EMI',
      detail: 'Bipolar / Ultrasonik (Harmonic) 1. tercih; monopoler zorunluysa < 5 sn kesik atım + dönüş pedi jeneratörden > 15 cm!',
      tone: 'amber',
    },
    {
      label: 'İntraop Nabız & Hız Sensörü',
      value: 'SpO₂ PLET / ARTER + “R” MODUNU KAPAT!',
      detail: 'EMI sırasında EKG güvenilmezdir! Dakika ventilasyon sensörlü (DDDR/VVIR) cihazlarda hız yanıtı kapatılmalıdır.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    '5 Harfli NBG Pacemaker Kodlaması: **I. Harf** = Uyarılan odacık (`A` atriyum, `V` ventrikül, `D` her ikisi, `O` yok) · **II. Harf** = Algılanan odacık (`A`, `V`, `D`, `O`) · **III. Harf** = Algılamaya yanıt (`I` inhibe, `T` tetikle, `D` her ikisi, `O` asenkron/yok!) · **IV. Harf** = Hız modülasyonu (`R` = Rate-Responsive: hareket/dakika ventilasyonu sensörü!) · **V. Harf** = Çoklu bölge pacing (`V` = CRT biventriküler). Örn: `DDDR` = çift odacıklı, hız duyarlı; `VOO / DOO` = algılaması kapalı, EMI’den etkilenmeyen **asenkron** mod!',
    'Elektromanyetik İnterferans (EMI) Mekanizmaları: Monopoler elektrokoter (özellikle göbek üstü / baş-boyun / toraks) 300–500 kHz akım yayar ve CIED’de şu 5 arızaya yol açabilir: (1) **Oversensing → Pacing İnhibisyonu** (bağımlı hastada **ani asistol!**), (2) **ICD’de Yanlış VF/VT Algılaması → Uygunsuz Şok / ATP**, (3) **Rate-Responsive (R) Sensör Tetiklenmesi → 130–160/dk İyatrojenik Taşikardi**, (4) **Power-On Reset (Backup VVI Moduna Dönüş)** ve (5) **Lead Ucunda Termal Hasar → Capture Eşiği Yükselmesi / Capture Kaybı**.',
    'Mıknatıs Biyofiziği (Neden PM ≠ ICD?): Konvansiyonel transvenöz pacemakerda mıknatıs reed switch/Hall sensörünü kapatarak cihazı sabit hızlı **asenkron moda (DOO/VOO)** alır (EMI oversensing’ini tamamen engeller!). Buna karşılık **ICD / CRT-D’de** mıknatıs **YALNIZCA taşiaritmi algılamasını ve şok/ATP tedavisini askıya alır**, antibradikardi pacing modunu **ASLA asenkrona çevirmez!** (Not: Mıknatıs kalktığında eski moda döner; ancak bazı eski Sorin/LivaNova veya programlanmış cihazlarda mıknatıs yanıtı kapatılmış olabileceğinden pre-op doğrulama önemlidir.)',
    'Altta Yatan Kardiyak Hastalık Unutulmamalıdır!: CIED yalnızca bir “pil” değil, arkasındaki ciddi kalp hastalığının (ileri HFrEF [CRT-D], geçirilmiş VF/VT/iskemik KMP [ICD], tam AV blok / SSS [PM], Brugada / Uzun QT) göstergesidir — hemodinamik hedefler primer olarak bu altta yatan kardiyak patolojiye göre belirlenir!',
  ],
  severityClassification: {
    title: 'CIED Cihaz Tiplerine Göre Mıknatıs Yanıtı, EMI Riski & Perioperatif Plan (ASA 2020 · ESC 2022)',
    rows: [
      {
        stage: 'Konvansiyonel Pacemaker (PM / CRT-P) — Bağımlı DEĞİL',
        criteria: 'İntrinsik kaçış ritmi yeterli (> 40–50/dk, hemodinamik stabil) · Son 12 ay sorgulama normal',
        anestheticImplication:
          'Göbek altı ve çoğu göbek üstü bipolar/kısa monopoler cerrahide rutin yeniden programlama gerekmez. Hız duyarlı (R) sensör varsa kapatılması düşünülür; mıknatıs ve TCP odada hazır tutulur.',
      },
      {
        stage: 'Konvansiyonel Pacemaker (PM / CRT-P) — PACEMAKER BAĞIMLI!',
        criteria: 'İntrinsik kaçış ritmi yok (< 30–40/dk) veya hızla hemodinamik kollaps · Göbek üstü EMI riski',
        anestheticImplication:
          'Göbek üstü monopoler koter varsa **ASENKRON MOD (DOO / VOO)** şarttır! Programlayıcı ile (veya erişilebilir göğüs duvarında üretici mıknatıs yanıtı doğrulanmışsa mıknatısla) asenkron pacing sağlanır; CRT-P’de biventriküler senkronizasyon korunur.',
      },
      {
        stage: 'ICD / CRT-D — Pacemaker Bağımlı DEĞİL',
        criteria: 'Son 6 ay sorgulama normal · Göbek üstü monopoler koter veya yüksek EMI prosedürü',
        anestheticImplication:
          'Taşiaritmi (Şok/ATP) tedavisi kapatılmalıdır: Ya **programlayıcı ile** ya da göğüs duvarı erişilebilirse **mıknatısla** (mıknatıs yerinde kaldığı sürece şok kapalıdır!). Eşzamanlı **eksternal defibrilatör pedleri (A-P)** mutlaka yapışık olmalıdır!',
      },
      {
        stage: 'ICD / CRT-D — PACEMAKER BAĞIMLI! (EN YÜKSEK RİSK!)',
        criteria: 'Hem pacing bağımlı hem ICD şok fonksiyonu var · Göbek üstü monopoler koter',
        anestheticImplication:
          '**MIKNATIS YETMEZ!** Çünkü ICD’de mıknatıs sadece şoku kapatır, pacing’i asenkron YAPMAZ! Mutlaka **cihaz programlayıcısı (kardiyoloji/teknisyen)** ile (1) Şok/ATP kapatılır, (2) Pacing **DOO/VOO asenkron moda** alınır ve (3) eksternal defibrilatör/TCP pedleri (A-P) yapıştırılır!',
      },
      {
        stage: 'Kablosuz (Leadless — Medtronic Micra® / Abbott Aveir®) & Subkutan S-ICD (Emblem®)',
        criteria: 'Transvenöz lead yok · Micra® RV içi kapsül · S-ICD cilt altı sol parasternal elektrot',
        anestheticImplication:
          '**Micra® / Aveir® Leadless PM:** Mıknatıs yanıtı **YOKTUR!** Bağımlı hastada yüksek EMI varsa mutlaka **programlayıcı ile VOO** yapılır. **S-ICD:** Antibradikardi pacing’i yoktur; mıknatıs şoku askıya alır (1 sn aralıkla bip sesi!).',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Pre-Op 5 Soruyu Yanıtlamadan Masaya Alma: Tip · Üretici · Bağımlılık · Pil Ömrü · Son Sorgulama!',
      content:
        'ASA 2020 & ESC 2022: (1) Cihaz PM mi, ICD mi, CRT mi, Leadless mi? (2) Üretici/model ve mıknatıs yanıtı nedir? (3) Hasta **pacemaker-bağımlı** mı? (4) Pil ömrü **ERI/EOL** eşiğinde mi? (5) **PM için son 12 ay**, **ICD/CRT için son 6 ay** içinde sorgulanmış mı? (Kart yoksa PA Akciğer Grafisi + 12-derivasyon EKG: kalın parlak RV şok bobini [coil] = **ICD**, koroner sinüs 3. lead = **CRT**!)',
    },
    {
      number: 2,
      title: 'ICD’de Mıknatıs Pacing’i ASENKRON Yapmaz — Bağımlı ICD Hastasında Programlayıcı Şarttır!',
      content:
        'Ameliyathanedeki en tehlikeli ezber hatası “her cihaza mıknatıs koyarım” düşüncesidir. Konvansiyonel PM’de mıknatıs VOO/DOO asenkron moda geçirirken, **ICD/CRT-D’de mıknatıs YALNIZCA şok/ATP’yi kapatır**; EMI sırasında pacing inhibisyonu (asistol!) riski devam eder. **Leadless (Micra®)** pacemakerda ise mıknatıs HİÇBİR ETKİ YAPMAZ!',
    },
    {
      number: 3,
      title: 'Cerrahi EMI Stratejisi: Önce Bipolar / Ultrasonik — Monopoler Zorunluysa 5-Saniye Kuralı & Ped Yerleşimi!',
      content:
        'Göbek üstü cerrahide **bipolar koter** veya **ultrasonik kesici (Harmonic/LigaSure)** seçin. Monopoler koter şartsa: (1) Dönüş plağını cerrahi alana en yakın ve akım hattı CIED jeneratör/leadlerinden **geçmeyecek** (≥ 15 cm uzak) şekilde yerleştirin (ör. baş-boyun cerrahisinde omuz/sırt değil kontralateral omuz/üst kol; karın cerrahisinde uyluk!), (2) **< 5 saniyelik kısa kesik atımlar** (> 5 sn ara ile) ve en düşük güç (cut > coag) kullanın.',
    },
    {
      number: 4,
      title: 'Koter Sırasında EKG’ye Güvenme — Gerçek Mekanik Nabzı SpO₂ Pletismografi veya Arterle İzle!',
      content:
        'Monopoler koter sırasında EKG ekranı parazitle dolar ve bazı monitörler capture olmayan boş pacing spikelarını yanlışlıkla "70/dk kalp atımı" gibi sayar! **SpO₂ pletismografi ses tonu** ve/veya **invaziv arteriyel basınç dalgası** her kalp atımının mekanik karşılığını kanıtlayan zorunlu monitördür (ASA 2020!).',
    },
    {
      number: 5,
      title: 'Hız-Duyarlı (Rate-Responsive — R) Sensörleri Kapat & Süksinilkolin / Titremeden Kaçın!',
      content:
        'Dakika ventilasyonu (torasik empedans) veya hareket sensörlü (`DDDR / VVIR`) cihazlar; intraoperatif hiperventilasyon, EKG monitörünün solunum empedans sinyali, **Süksinilkolin fasikülasyonu** veya postop titreme nedeniyle kalp hızını aniden **130–160/dk** düzeyine fırlatabilir! Pre-op **R fonksiyonu kapatılmalı**, entübasyonda **Roküronyum** tercih edilmeli ve normotermi sağlanmalıdır.',
    },
    {
      number: 6,
      title: 'Taze CIED (< 3–6 Ay) Hastasında SVK Kılavuz Teli Lead Dislodgement Riski Taşır!',
      content:
        'İmplantasyondan sonraki ilk 6 hafta–6 ayda endokardiyal lead’ler henüz fibrozisle sabitlenmemiştir. Santral venöz kateter (SVK) veya pulmoner arter kateteri yerleştirilirken kılavuz tel (guidewire) **lead’i yerinden oynatabilir veya dolanabilir** → mümkünse karşı taraf (veya femoral) ven seçin, teli gereğinden fazla ilerletmeyin ve sürekli EKG + arter takibi yapın!',
    },
    {
      number: 7,
      title: 'Defibrilatör Pedlerini A-P Yapıştır (Jeneratörden ≥ 8–10 cm Uzak) & Post-Op Sorgulamadan Monitörden Ayırma!',
      content:
        'Şoku kapatılan tüm ICD hastalarında ve bağımlı PM hastalarında **eksternal defibrilatör / TCP pedleri** jeneratörden **en az 8–10 cm uzakta**, tercihen **Anterior-Posterior (A-P)** konumda yapıştırılır. Ameliyat bitiminde cihaz **orijinal ayarlarına döndürülüp sorgulanana kadar** hasta sürekli EKG monitörizasyonu altında tutulur!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Mekanik Perfüzyon & Gerçek Nabız',
      direction: 'stable',
      target: 'SpO₂ pletismografi ve/veya arteriyel dalga formu her vuruda doğrulanır (OAB ≥ 65 mmHg)',
      rationale:
        'EKG’de pacing spikeları görünse bile Capture Kaybı (Failure to Capture) varsa mekanik atım yoktur — nabız mutlaka plet/arter trasesinden doğrulanır.',
    },
    {
      parameter: 'Serum Elektrolitler & Asit-Baz (Capture Eşiği!)',
      direction: 'stable',
      target: 'K⁺ 4,0–4,8 mEq/L · Mg²⁺ ≥ 2,0 mg/dL · pH 7,35–7,45 · Normoksemi',
      rationale:
        'Hiperkalemi (> 5,5–6,0 mEq/L), ağır asidoz ve hipoksemi miyokard uyarılma eşiğini hızla yükselterek **ventriküler capture kaybına (asistol)** ve ICD defibrilasyon eşiğinin yükselmesine yol açar!',
    },
    {
      parameter: 'Sıcaklık & Solunum (Rate-Responsive Sensör)',
      direction: 'stable',
      target: 'Normotermi (36,0–37,0 °C · Titremeyi önle!) · Aşırı hiperventilasyondan kaçın',
      rationale:
        'Postop titreme ve dakika ventilasyonu artışı hem R-sensörlü cihazlarda 140–160/dk hız fırlaması yapar hem de miyopotansiyel oversensing riskini artırır.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Altta Yatan Aritmi / HFrEF İlaçları (β-Bloker, Amiodaron, Sotalol, Antiaritmikler)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM ET',
        timing: 'Sabah dozları bir yudum suyla alınır',
        rationale:
          'ICD hastasında β-bloker veya Amiodaronun kesilmesi intraoperatif VT/VF fırtınasını (özellikle şok kapalıyken!) tetikleyebilir.',
      },
      {
        drugClass: 'Eşlik Eden AF / Mekanik Kapak Antikoagülanları (DOAC / Varfarin) & Antiplateletler',
        action: 'individualize',
        actionLabel: 'PAUSE / ASRA KILAVUZUNA GÖRE YÖNET',
        timing: 'Cerrahi kanama riski ve nöroaksiyel blok planına göre kesinti zamanlaması',
        rationale:
          'CIED’in kendisi antikoagülasyon gerektirmez; ancak hastaların büyük çoğunluğunda eşlik eden AF, KAH stenti veya HFrEF nedeniyle antitrombotik tedavi bulunur.',
      },
    ],
    avoid: [
      {
        agent: 'Süksinilkolin (Özellikle Unipolar Lead’li veya Rate-Responsive CIED’lerde!)',
        detail:
          'İskelet kası fasikülasyonları (miyopotansiyel oversensing!) cihaz tarafından QRS sanılarak pacemaker’ı inhibe edebilir (asistol!) veya hareket/empedans sensörünü tetikleyebilir; ayrıca akut K⁺ artışı capture eşiğini yükseltir!',
        alternative: 'Roküronyum (+ Sugammadeks) veya Sisatrakuryum (sıfır fasikülasyon!)',
      },
      {
        agent: 'Yüksek Doz Sistemik Lokal Anestezik Toksisitesi (Bupivakain / Lidokain LAST) & Sınıf IC Antiaritmik Fazlası',
        detail:
          'Yüksek plazma lokal anestezik (özellikle Bupivakain) ve Flekainid/Propafenon miyokard Na⁺ kanallarını bloke ederek **pacing capture eşiğini dramatik yükseltir** ve capture kaybı + refrakter asistol yapar!',
        alternative: 'USG eşliğinde düşük hacimli rejyonal blok, aspirasyon testi, Ropivakain ve %20 İntralipid hazır!',
      },
    ],
    caution: [
      {
        agent: 'Asenkron Modda (VOO / DOO) R-on-T Fenomeni Riski',
        detail:
          'İntrinsik ritmi olan (pacemaker-bağımlı olmayan!) bir hastayı gereksiz yere asenkron moda (VOO/DOO) almak, pacing spike’ının kendi T dalgasının tepesine düşmesine (**R-on-T → Polimorfik VT / VF!**) neden olabilir. Bu yüzden asenkron mod yalnızca gerçekten pacing bağımlı veya EMI riski yüksek olgularda, mümkün olan en kısa sürede uygulanır!',
      },
      {
        agent: 'Etomidat / Ketamin Miyoklonusu & Postop Titreme',
        detail:
          'Etomidat sonrası şiddetli miyoklonus veya derlenmede titreme unipolar lead’lerde miyopotansiyel oversensing yaratabilir → indüksiyon öncesi düşük doz opioid/midazolam ve aktif ısıtma ile önlenir.',
      },
    ],
    preferred: [
      {
        agent: 'Anestezi Ajanları (Sevofluran / Propofol / Fentanil-Remifentanil / Roküronyum + Sugammadeks)',
        detail:
          'Modern volatil ve IV anestezikler tek başlarına CIED capture veya algılama eşiğini klinik olarak anlamlı değiştirmez — anestezi seçimi CIED’in kendisine değil, **altta yatan kardiyak hastalığa** (HFrEF, KAH, kapak hastalığı, Kanalopati) göre yapılır!',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Güncel Sorgulaması Normal (PM < 12 Ay · ICD/CRT < 6 Ay), Pil Ömrü İyi, Stabil CIED Hastası',
      decision: 'proceed',
      decisionLabel: 'ELEKTİF CERRAHİ YAPILABİLİR',
      detail:
        'Uygun EMI / koter planı, gerekirse programlama/mıknatıs hazırlığı ve nabız monitörizasyonu (plet/arter) ile güvenle ilerlenir.',
    },
    {
      condition: 'Son Sorgulaması Eksik (PM > 12 Ay · ICD > 6 Ay), Cihaz Kartı / Tipi Bilinmiyor veya Pil ERI / EOL (Bitme) Sınırında!',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · KARDİYOLOJİ CİHAZ SORGULAMASI',
      detail:
        'Pil ömrü ERI/EOL sınırındaki cihazda mıknatıs hızı düşer veya cihaz beklenmedik şekilde kapanabilir; elektif vaka öncesi sorgulama (ve gerekirse jeneratör değişimi) tamamlanmalıdır.',
    },
    {
      condition: 'Capture Kaybı, Algılama Arızası, Lead Kırığı veya Yakın Zamanda Açıklanamayan ICD Şokları (VT Fırtınası!)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · ACİL KARDİYOLOJİ / ELEKTROFİZYOLOJİ',
      detail:
        'Son günlerde uygun/uygunsuz ICD şokları alan hasta aktif aritmi veya lead arızası açısından dengesizdir — elektif cerrahi kesinlikle ertelenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Cihaz kimlik kartı ve son sorgulama raporu temin edilir: **Cihaz tipi** (PM / ICD / CRT / Leadless / S-ICD), **üretici/model**, **implantasyon endikasyonu** ve **implant tarihi** (< 3–6 ay ise SVK lead dislodgement riski!).',
        'Son zamanlarda baş dönmesi, senkop, çarpıntı veya **ICD şoku** olup olmadığı sorgulanır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: İntrinsik ritim mi yoksa %100 paced ritim mi (pacemaker bağımlılığı ipucu!)?',
        'Cihaz kartı/raporu bulunamayan acil hastada **PA Akciğer Grafisi (CXR)**: RV içinde kalın parlak **şok bobini (coil)** = **ICD**; koroner sinüste 3. lead = **CRT**; RV apeksinde tek kapsül, jeneratör/kablo yok = **Leadless Micra®/Aveir®**; sol aksiller jeneratör + sternum boyunca cilt altı tel = **S-ICD**!',
        'Serum **K⁺, Mg²⁺, Ca²⁺** ve böbrek fonksiyonları (hiperkalemi capture kaybı yapar!).',
      ],
      optimizationAndConsults: [
        'Kardiyoloji / Elektrofizyoloji (CIED ekibi) ile yazılı perioperatif reçete oluşturulur: (1) Pacing bağımlılığı teyidi, (2) Göbek üstü EMI varsa şok kapatma / asenkron mod / R-sensör kapatma planı, (3) Post-op yeniden sorgulama randevusu.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hem genel hem nöroaksiyel/rejyonal anestezi güvenle uygulanabilir (seçim altta yatan kardiyak patolojiye göre yapılır; yüksek doz Bupivakain toksisitesinden kaçınılır!).',
        'Cerrahi ekiple **timeout** sırasında: (1) **Bipolar / ultrasonik koter** önceliği, (2) Monopoler şartsa dönüş pedinin jeneratörden **≥ 15 cm uzak** yerleştirilmesi ve **< 5 sn kesik atım** kuralı teyit edilir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (**"Pacer Detect" filtresi** doğru ayarlanmış!) + **SpO₂ pletismografi ses tonu** ve orta/yüksek riskte veya pacing-bağımlı hastada **invaziv arteriyel kateter** (koter sırasında gerçek mekanik nabzın tek kesin kanıtı!).',
        'Şoku kapalı ICD veya bağımlı PM hastasında **eksternal defibrilatör / TCP pedleri (Anterior-Posterior, jeneratörden ≥ 8–10 cm uzak)** indüksiyon öncesi yapışık ve cihaz açık!',
      ],
      inductionAndMaintenance: [
        'Süksinilkolinden kaçınılır (Roküronyum tercih!); normokaliemi (`K⁺ 4,0–4,8`), normotermi ve övolemi korunur.',
        'Mıknatıs kullanılıyorsa (konvansiyonel PM veya bağımlı olmayan ICD’de): göğüs duvarına **flasterle sabitlenir**, steril örtü altında kayıp düşmediği kontrol edilir ve hastada acil VF/VT gelişirse **mıknatıs anında kaldırılarak** (bazı ICD’ler ~5–15 sn içinde tekrar aktifleşir!) eşzamanlı eksternal defibrilasyon hazırlanır.',
      ],
      emergenceAndExtubation: [
        'Aktif ısıtma ile **postop titreme** (miyopotansiyel oversensing + R-sensör taşikardisi!) önlenir; Sugammadeks ile tam NMB geri dönüşü sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'ASA 2020 Zorunlu Kuralı: Perioperatif programlaması değiştirilen veya şoku kapatılan her hasta, **cihaz orijinal ayarlarına döndürülüp sorgulanana kadar** PACU/YBÜ’de sürekli EKG monitörizasyonu ve defibrilatör erişiminde tutulur!',
      ],
      delayedComplicationsAndResumeMeds: [
        'Acil vaka, göbek üstü yoğun monopoler koter, intraoperatif kardiyoversiyon/defibrilasyon, göğüs kompresyonu, ciddi hemodinamik/EMI olayı veya mıknatısla yönetim sonrası **post-op CIED sorgulaması** (capture eşiği, pil ömrü, şok logu ve Power-On Reset kontrolü!) mutlaka yapılmalıdır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'cied-magnet-quick-matrix',
      title: 'Üretici Bazlı Mıknatıs Yanıtı & Özel Prosedürler (MRI · EKT · ESWL · RFA · Radyoterapi)',
      badge: 'ASA 2020 · HRS',
      tone: 'indigo',
      items: [
        'Konvansiyonel Pacemaker Mıknatıs Hızları (Pil İyi [BOL] → Bitiyor [ERI]): **Medtronic** 85 → 65/dk (DOO/VOO) · **Boston Scientific** 100 → 85/dk · **Abbott / St. Jude** 98,5–100 → 85/dk · **Biotronik** 90 → 80/dk (ilk 10 atım asenkron, sonra senkrona dönebilir — dikkat!). *Not: Mıknatıs konduğunda hız 65/dk gibi düşükse pil ERI/EOL sınırındadır!*',
        'ICD Mıknatıs Sesleri (Yalnızca Şok/ATP Kapanır — Pacing Değişmez!): **Medtronic** 10 sn sürekli ton (veya sessiz) · **Boston Scientific** 1 sn aralıkla bip (sürekli ton = şok zaten kapalı!) · **Abbott / Biotronik** ses çıkarmaz (bu yüzden ses duymamak şokun kapanmadığı anlamına gelmez!).',
        'MRI (Manyetik Rezonans): **MR-Conditional** modern cihazlarda radyoloji + kardiyoloji protokolüyle (cihaz MRI moduna alınarak) güvenle çekilir; eski (legacy) veya kırık/terk edilmiş lead’li cihazlarda yüksek termal ısınma/aritmogenez riski nedeniyle özel kardiyoloji/radyoloji onayı gerekir.',
        'EKT (Elektrokonvülsif Terapi) · ESWL (Taş Kırma) · RFA / Radyoterapi: **EKT** öncesi ICD şokları kapatılır (nöbet miyopotansiyeli + EKT akımı!), bağımlı PM asenkron yapılır. **ESWL** şok dalgası jeneratöre odaklanmaz (R-dalgası senkronize + R-sensör kapalı). **Radyoterapi** doğrudan jeneratör üzerine > 2–5 Gy kümülatif doz verirse kalıcı devre hasarı yapar!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif CIED Krizi: Ani Asistol (EMI İnhibisyonu / Capture Kaybı) veya Şok Kapalı ICD’de VT/VF',
    subtitle: 'İlk 30 Saniyede Mekanik Nabız Doğrulama, Koter Durdurma & Eksternal Pacing / Defibrilasyon',
    triggers: [
      'Göbek üstü monopoler koter (EMI oversensing → pacing inhibisyonu)',
      'Hiperkalemi (> 5,5 mEq/L), ağır asidoz, akut iskemi veya LA toksisitesi (Capture Kaybı!)',
      'Şoku kapalı ICD hastasında intraoperatif VT / VF',
      'Taze implant (< 6 ay) hastada SVK teliyle lead dislodgement',
    ],
    recognition: [
      'Koter anında SpO₂ pletismografi ve arteriyel basınç dalgasının DÜZLEŞMESİ (EKG spikeları görünse bile!)',
      'EKG’de pacing spikelarının kaybolması (EMI inhibisyonu) veya spikelar varken ardında QRS oluşmaması (Capture Kaybı)',
      'Şoku kapalı ICD hastasında nabızsız VT / VF veya anstabil polimorfik VT (asenkron R-on-T!)',
    ],
    immediateSteps: [
      '1. CERRAHA “KOTERİ HEMEN DURDUR!” KOMUTU VER — çoğu EMI inhibisyonu koter durduğu saniyede kendiliğinden düzelir!',
      '2. GERÇEK NABZI DOĞRULA (Arter dalgası / SpO₂ plet / karotis): Nabızsızsa KPR’ye başla ve eşzamanlı eksternal pedleri (A-P, jeneratörden ≥ 8–10 cm uzak!) devreye sok.',
      '3. ASİSTOL / CAPTURE KAYBINDA: Konvansiyonel PM’de mıknatıs koy (VOO/DOO); yanıt yoksa veya ICD/Leadless ise ANINDA **Transkütan Pacing (TCP)** başlat + **IV Adrenalin / İzoproterenol** + kan gazında **Hiperkalemi (IV Ca-Glukonat + İnsülin/Dekstroz!) / İskemi / Asidozu** hızla düzelt!',
      '4. ŞOKU KAPALI ICD’DE VT / VF GELİŞİRSE: Göğüs üzerinde mıknatıs varsa DERHAL KALDIR (ve cihazın şokunu beklemeden eksternal defibrilatörle **200 J bifazik defibrilasyon** uygula — A-P pedlerle jeneratörü koru!).',
      '5. OLAY SONRASI: Hasta stabilize edilip acil CIED ekibi çağrılarak cihaz tam sorgulamadan geçirilir (capture eşiği, lead empedansı, Power-On Reset kontrolü!).',
    ],
    portalEmergencyHref: '#emergencies/cardiac-arrest',
    portalEmergencyLabel: 'Kardiyak Arrest & ACLS Protokolünü Aç',
  },
  quickChecklist: [
    'Cihaz kartı & son sorgulama kontrol edildi (PM < 12 ay · ICD/CRT < 6 ay · Pil ERI/EOL değil)',
    'Cihaz tipi (PM / ICD / CRT / Leadless / S-ICD) ve pacing bağımlılığı netleştirildi',
    'Göbek üstü EMI varsa: Bipolar/ultrasonik koter planlandı; bağımlı ICD’de PROGRAMLAYICI ile asenkron + şok kapatma organize edildi',
    'Rate-Responsive (R) sensör kapatılması değerlendirildi; Süksinilkolin yerine Roküronyum hazırlandı',
    'SpO₂ pletismografi sesi açık (+ gerekirse arteriyel kateter) ve A-P defibrilatör/TCP pedleri jeneratörden ≥ 8–10 cm uzakta hazır',
    'Post-op orijinal ayarlara dönüş ve sorgulama tamamlanana kadar sürekli EKG monitörizasyonu planlandı',
  ],
  contextualLinks: [
    {
      label: '3. Derece (Tam) AV Blok Yönetimi',
      href: '#comorbidities/third-degree-av-block',
      badge: 'Pacing Bağımlılık',
    },
    {
      label: 'Hasta Sinüs Sendromu (SSS)',
      href: '#comorbidities/sick-sinus-syndrome',
      badge: 'Taşi-Bradi & PM',
    },
    {
      label: 'Ventriküler Taşikardi (VT)',
      href: '#comorbidities/ventricular-tachycardia',
      badge: 'ICD / Elektriksel Fırtına',
    },
    {
      label: 'Amiodaron (Cordarone®) Monografisi',
      href: '#treatments/amiodarone',
      badge: 'Antiaritmik',
    },
  ],
  references: [
    {
      citation:
        'Practice Advisory for the Perioperative Management of Patients with Cardiac Implantable Electronic Devices: Pacemakers and Implantable Cardioverter-Defibrillators 2020: An Updated Report by the American Society of Anesthesiologists Task Force on Perioperative Management of Patients with Cardiac Implantable Electronic Devices. Anesthesiology. 2020;132(2):225-252.',
      type: 'guideline',
      note: 'PM < 12 ay / ICD < 6 ay sorgulama, EMI yönetimi, mıknatıs vs programlayıcı ayrımı, A-P ped yerleşimi ve post-op zorunlu monitörizasyon standardı.',
    },
    {
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery. European Heart Journal. 2022;43(39):3826-3924.',
      type: 'guideline',
      note: 'Avrupa perioperatif CIED yönetimi, koter EMI mesafesi (> 15 cm), bağımlı ICD programlama ve post-op sorgulama endikasyonları.',
    },
    {
      citation:
        'Crossley GH, Poole JE, Rozner MA, et al. The Heart Rhythm Society (HRS)/American Society of Anesthesiologists (ASA) Expert Consensus Statement on the perioperative management of patients with implantable defibrillators, pacemakers and arrhythmia monitors. Heart Rhythm. 2011;8(7):1114-1154.',
      type: 'guideline',
      note: 'Üretici bazlı mıknatıs yanıtları, Leadless/S-ICD farkları, göbek üstü vs göbek altı EMI algoritması ve EKT/ESWL/MRI kuralları.',
    },
    {
      citation:
        'Glikson M, Nielsen JC, Kronborg MB, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. European Heart Journal. 2021;42(35):3427-3520.',
      type: 'guideline',
      note: 'NBG kodlaması, CRT-P/CRT-D, leadless pacemaker ve MR-conditional cihaz standartları.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (9th Ed.) — Perioperative Management of Pacemakers and ICDs.',
      type: 'textbook',
      note: 'Capture eşiğini yükselten metabolik/farmakolojik faktörler, Süksinilkolin miyopotansiyel oversensing ve SVK lead dislodgement güvenliği.',
    },
  ],
};
