import { ComorbidityDefinition } from '../../types/comorbidities';

export const subclavianStealSyndrome: ComorbidityDefinition = {
  id: 'subclavian-steal-syndrome',
  name: 'Subklavyen Çalma ve Koroner-Subklavyen Çalma Sendromu (SSS / CSSS — Vertebrobaziler & LİMA-CABG)',
  englishName:
    'Subclavian Steal Syndrome (SSS) & Coronary-Subclavian Steal Syndrome (CSSS — Post-LIMA CABG) — Contralateral BP/Arterial Line, Ipsilateral Brachial Plexus Block & Tourniquet Hyperemia Trap, LIMA Anterior Ischemia & Posterior Circulation Protection',
  shortCode: 'Subklavyen & Koroner Çalma',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['norolojik_noromuskuler'],
  isOrphan: false,
  aliases: [
    'Subklavyen Çalma Sendromu',
    'Subclavian Steal Syndrome',
    'SSS',
    'Koroner Subklavyen Çalma',
    'Koroner-Subklavyen Çalma Sendromu',
    'Coronary-Subclavian Steal Syndrome',
    'CSSS',
    'Subklavyen Arter Stenozu',
    'Subclavian Artery Stenosis',
    'LİMA Çalma',
    'LIMA Steal',
    'Vertebrobaziler Çalma',
    'İki Kol Tansiyon Farkı',
    'Retrograd Vertebral Akım',
  ],
  tags: [
    { label: 'İki Kol Arası > 15–20 mmHg Fark! → NIBP & Arter Hattı DAİMA SAĞLAM (YÜKSEK) KOLDAN!', tone: 'rose' },
    { label: 'LİMA→LAD CABG Öyküsü = Koroner-Subklavyen Çalma! (Sol Kol Vazodilatasyonu → Anterior STEMI!)', tone: 'amber' },
    { label: 'Darlıklı Kolda Brakiyal Pleksus Bloğu & Turnike İndirme = Ani Reaktif Hiperemi → İnme / Mİ!', tone: 'indigo' },
    { label: 'MAP ≥ Bazal · Kesin Normokapni (PaCO₂ 35–42) · Boyun Nötr · Stoelting’s 8e · ESC 2024', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESC 2024 Periferik Arter & Aort · ESVS Subklavyen/Vertebral · Stoelting’s 8e · Miller’s 10e',
  summary:
    'Subklavyen Çalma Sendromu (SSS), vertebral arter çıkışının proksimalindeki subklavyen arterde (en sık SOL %70–85; nadiren brakiyosefalik arterde) ciddi stenoz veya oklüzyon gelişmesi sonucu, etkilenen koldaki düşük basıncın ipsilateral vertebral arterdeki kan akımını TERSİNE çevirerek vertebrobaziler (beyin sapı/serebellum) dolaşımdan kan çalmasıdır. Hasta daha önce LİMA→LAD (veya RİMA) koroner arter bypass cerrahisi (CABG) geçirmişse, proksimal sol subklavyen darlığı aynı mekanizmayla kanı LİMA koroner greftinden GERİYE (kalpten sol kola!) çekerek ölümcül Koroner-Subklavyen Çalma Sendromu (CSSS — anterior miyokart iskemisi / STEMI / VF!) oluşturur! Non-vasküler cerrahiye gelen bu hastalarda beş kritik anestezi kuralı hayat kurtarır: (1) İki kol arasında > 15–20 mmHg kan basıncı farkı vardır — NIBP ve invaziv arter hattı DAİMA YÜKSEK BASINCI VEREN SAĞLAM KOLDAN (bilateral tutulumda alt ekstremiteden!) alınır, aksi halde yalancı düşük tansiyona bakıp gereksiz vazopresörle inme/Mİ tetiklenir; (2) Darlıklı kolda brakiyal pleksus bloğu (sempatik vazodilatasyon!) veya turnike açılması (reaktif hiperemi!) o kolun vasküler direncini aniden düşürerek beyin sapından veya LİMA’dan masif kan çalınmasına (ani vertigo/senkop/inme veya anterior STEMI!) yol açar; (3) Sol kolda diyaliz AV fistülü açılması LİMA greftli hastada CSSS’yi patlatır; (4) Hipotansiyon, hipokapni/hiperkapni ve aşırı boyun ekstansiyon/rotasyonu (kontralateral vertebral arter basısı!) kesinlikle önlenir; (5) Etiyolojinin %90’ı ateroskleroz (%50+ gizli KAH & karotis stenozu), geri kalanı Takayasu arteriti, TEVAR (sol subklavyen kapatılmış!) ve radyoterapidir.',
  redFlagBanner: {
    title: 'SUBKLAVYEN & KORONER-SUBKLAVYEN ÇALMA 5 MUTLAK TUZAĞI — YANLIŞ KOL ÖLÇÜMÜ, LİMA-LAD ANTERİOR Mİ, BRAKİYAL BLOK / TURNİKE HİPEREMİSİ VE BOYUN POZİSYONU',
    message:
      '1) İKİ KOLDAN TANSİYON ÖLÇ! NIBP VE İNVAZİV ARTER HATTI DAİMA YÜKSEK BASINCI VEREN SAĞLAM KOLDAN (GENELLİKLE SAĞ KOL!) ALINIR — DARLIKLI KOLDAN ÖLÇMEK 20–50 mmHg YALANCI DÜŞÜK BASINÇ GÖSTERİP AGRESİF VAZOPRESÖRLE İNME / AORT YIRTIĞI / Mİ TETİKLER! 2) LİMA→LAD CABG ÖYKÜSÜ + SOL SUBKLAVYEN DARLIĞI = KORONER-SUBKLAVYEN ÇALMA (CSSS): HİPOTANSİYON, SOL KOL VAZODİLATASYONU VEYA SOL KOL AV FİSTÜLÜ KANI LİMA’DAN GERİYE ÇEKEREK ANİ ANTERİOR STEMI (V1–V4) VE VF ARRESTİ YAPAR! 3) DARLIKLI KOLDA BRAKİYAL PLEKSUS BLOĞU (SEMPATEKTOMİ VAZODİLATASYONU) VEYA TURNİKE İNDİRİLMESİ (REAKTİF HİPEREMİ) VERTEBROBAZİLER / LİMA ÇALMA AKIMINI ŞİDDETLE ARTIRIR! 4) SEMPTOMATİK CSSS (ANJİNA / İSKEMİ) VEYA SIK VERTEBROBAZİLER SENKOP/TİA VARSA ELEKTİF NON-VASKÜLER CERRAHİ ERTELENİP ÖNCE SUBKLAVYEN STENT / KAROTİS-SUBKLAVYEN BYPASS YAPILIR! 5) AŞIRI BOYUN EKSTANSİYONU/ROTASYONU KONTRALATERAL SAĞLAM VERTEBRAL ARTERİ SIKIŞTIRIP BEYİN SAPI İNMESİ YAPAR — NÖTR BOYUN + MAP ≥ BAZAL + NORMOKAPNİ!',
  },
  cockpitHighlights: [
    {
      label: 'Doğru Kol Kuralı',
      value: 'ΔSKB > 15–20 → SAĞLAM KOL!',
      detail: 'En sık SOL subklavyen darlığı! NIBP & arter hattı daima yüksek koldan (bilateralde bacaktan). İpsilateral SVK ✕!',
      tone: 'rose',
    },
    {
      label: 'Koroner Çalma (CSSS)',
      value: 'LİMA-CABG + Sol Darlık = Mİ!',
      detail: 'Sol kol hipotansiyonu/AV fistül/blok → LİMA’dan ters akım → anterior ST elevasyonu (V1–V4)! 5-derivasyon EKG (V5+DII)!',
      tone: 'amber',
    },
    {
      label: 'Blok & Turnike Tuzağı',
      value: 'İpsilateral Blok & Turnike ✕!',
      detail: 'Darlıklı kolda sempatik vazodilatasyon veya turnike açılışı reaktif hiperemisi beyin sapı/LİMA’dan masif kan çalar!',
      tone: 'indigo',
    },
    {
      label: 'Arka Sistem Koruması',
      value: 'MAP ≥ Bazal · PaCO₂ 35–42 · Nötr',
      detail: 'Hipotansiyon, hipokapni/steal ve aşırı boyun rotasyonu (sağlam vertebral basısı!) beyin sapı inmesi yapar.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Vertebrobaziler Subklavyen Çalma Mekaniği (SSS): Sol (nadiren sağ) subklavyen arterin vertebral arter çıkışından önceki bölümünde > %70–75 darlık veya tıkanıklık olduğunda, darlık distalindeki subklavyen basınç baziler arter basıncının altına düşer. Kan, kontralateral sağlam vertebral arterden yukarı çıkıp baziler arter üzerinden ipsilateral vertebral artere TERS YÖNDE (retrograd) akarak kolu besler. Özellikle o kol kullanıldığında veya vazodilate olduğunda vertebrobaziler iskemi (vertigo, diplopi, dizartri, ataksi, drop attack, senkop) ortaya çıkar.',
    'Koroner-Subklavyen Çalma Mekaniği (CSSS — LİMA→LAD CABG Hastaları): Sol internal mammariyan arter (LİMA) doğrudan sol subklavyen arterden doğar. LİMA→LAD bypass grefti olan bir hastada proksimal sol subklavyen stenozu geliştiğinde (CABG sonrası %0,5–6,8; yüksek riskli PAD’de daha sık!), sol koldaki basınç düşüşü sırasında koroner doluş tersine dönerek kanı LAD’den LİMA yoluyla sol kola çeker! Sonuç: sol kol hareketiyle, intraoperatif hipotansiyonla, sol koldaki diyaliz AV fistülüyle veya sol koldaki vazodilatasyonla tetiklenen ani anterior miyokart iskemisi (V1–V4 ST değişikliği), kardiyojenik şok veya VF!',
    'Brakiyal Pleksus Bloğu & Turnike İndirme Neden Tehlikelidir?: Darlıklı ekstremiteye brakiyal pleksus bloğu (sempatik vazodilatasyon → periferik direnç ani düşüşü) uygulandığında veya pnömatik turnike indirildiğinde (reaktif hiperemi → kolda 3–5 kat direnç düşüşü!), darlık distalindeki basınç dibe vurur. Bu basınç gradyanı vertebrobaziler sistemden (SSS) veya LİMA koroner greftinden (CSSS) saniyeler içinde masif kan çalarak uyanık hastada ani vertigo/senkop/anjina, genel anestezide sessiz beyin sapı inmesi veya anterior Mİ oluşturur!',
    'Tek Kalan Sağlam Vertebral Arter Bağımlılığı: İpsilateral vertebral arter artık kola ters aktığı için tüm beyin sapı, serebellum ve oksipital lobun kanlanması büyük ölçüde KONTRALATERAL vertebral artere ve Willis poligonuna bağlıdır. Entübasyon veya cerrahi pozisyonda boynun aşırı ekstansiyonu/rotasyonu kontralateral vertebral arteri servikal omurlar arasında sıkıştırarak katastrofik arka sistem inmesine yol açabilir!',
    'Altta Yatan 4 Ana Etiyoloji: (1) Ateroskleroz (%90+ — hastaların > %50’sinde eşlik eden KAH ve karotis stenozu!), (2) Büyük damar vasküliti (Takayasu arteriti — genç kadın, bilateral tutulum!), (3) Sol subklavyen arteri kapatılmış TEVAR / aort koarktasyonu / aort diseksiyonu, (4) Mediasten/boyun radyoterapisi veya torasik çıkış sendromu.',
  ],
  severityClassification: {
    title: 'Subklavyen & Koroner-Subklavyen Çalma Klinik Fenotipleri ve Non-Vasküler Cerrahi Triyajı',
    rows: [
      {
        stage: 'Asemptomatik Radyolojik Subklavyen Çalma (Yalnızca Doppler’de Retrograd Akım · CABG Yok)',
        criteria:
          'Kollar arası SKB farkı > 15–20 mmHg, Doppler’de ters vertebral akım var, ancak nörolojik semptom veya LİMA grefti yok.',
        anestheticImplication:
          'Elektif non-vasküler cerrahiye GÜVENLE ALINABİLİR (profilaktik subklavyen stent gerekmez!). Sağlam koldan NIBP/arter hattı, MAP ≥ bazal, normokapni, nötr boyun, darlıklı kolda turnike/brakiyal bloktan kaçınma ve gizli KAH taraması.',
      },
      {
        stage: 'Semptomatik Vertebrobaziler SSS (Vertigo, Diplopi, Ataksi, Senkop, Drop Attack)',
        criteria:
          'Kol hareketiyle veya spontan arka sistem TİA/iskemi atakları; ciddi proksimal subklavyen stenozu/oklüzyonu.',
        anestheticImplication:
          'Sık/ilerleyici semptom varsa elektif non-vasküler cerrahiyi ERTELE → önce endovasküler subklavyen stent / karotis-subklavyen bypass! Acil cerrahide: sağlam koldan arter hattı, MAP ≥ bazal (%100–110), normokapni, NIRS, nötr boyun ve YBÜ!',
      },
      {
        stage: 'Koroner-Subklavyen Çalma Sendromu — CSSS (LİMA→LAD CABG Öyküsü + Proksimal Sol Subklavyen Stenozu!)',
        criteria:
          'LİMA greftli hastada sol kolda > 15–20 mmHg düşük tansiyon, sol kol eforuyla/diyalizde anjina, anterior iskemi (V1–V4) veya troponin artışı.',
        anestheticImplication:
          'SEMPTOMATİK CSSS’DE ELEKTİF NON-VASKÜLER CERRAHİYİ MUTLAK ERTELE → Önce acil Kardiyoloji/KVC ile proksimal sol subklavyen stent/revaskülarizasyonu! Acil cerrahide: sağ koldan arter hattı, MAP ≥ 75–85, 5-derivasyon EKG (V5+DII), sol kolda blok/turnike/vazodilatör MUTLAK ✕!',
      },
      {
        stage: 'Bilateral Subklavyen Stenozu / Takayasu / Sol Subklavyeni Kapatılmış TEVAR',
        criteria:
          'Her iki kolda da nabız/tansiyon düşük veya alınamıyor (yanlış normotansiyon/hipotansiyon yanılgısı!).',
        anestheticImplication:
          'Her iki koldan ölçüm güvenilmez → alt ekstremiteden (uyluk/ayak bileği NIBP veya femoral arter hattı!) merkezi kan basıncını doğrula; Takayasu ise steroid stres dozu, TEVAR ise MAP ≥ 75–85 spinal koruma!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İki Koldan Ölçüm Kuralı: NIBP ve Arter Hattı DAİMA Yüksek Basıncı Veren SAĞLAM Koldan Alınır!',
      content:
        'Proksimal sol subklavyen darlığında sol koldan ölçülen SKB gerçek santral aort basıncından 20–50 mmHg daha düşüktür. Yanlış koldan takip yapan anestezist gerçekte 170 mmHg olan tansiyonu 115 sanıp (veya 110’u 70 sanıp) agresif vazopresör basarak hemorajik inme, aort diseksiyonu veya Mİ tetikler! Ameliyat öncesi her iki kol (ve bilateral tutulum şüphesinde bacak) ölçülüp en yüksek basıncı veren ekstremite büyük harfle işaretlenir.',
    },
    {
      number: 2,
      title: 'LİMA→LAD CABG Öykülü Her Hastada İki Kol Tansiyonunu Ölç — CSSS’yi Asla Atlama!',
      content:
        'Daha önce LİMA koroner bypass geçirmiş bir hastada sol kolda sağ kola göre ≥ 15–20 mmHg düşük tansiyon saptamak, aksi kanıtlanana kadar Koroner-Subklavyen Çalma Sendromu (CSSS) kırmızı bayrağıdır! Semptomatik CSSS varsa elektif non-vasküler cerrahi ertelenip önce sol subklavyen stent yapılır; sol kolda diyaliz AV fistülü açılması ise LİMA greftli hastada ağır anterior Mİ yapacağından kontralateral (sağ) kol seçilmelidir!',
    },
    {
      number: 3,
      title: 'Darlıklı Kolda Brakiyal Pleksus Bloğu (Sempatektomi) ve Turnike İndirme (Reaktif Hiperemi) Tuzağı!',
      content:
        'Etkilenen kolda brakiyal pleksus bloğu sempatik vazodilatasyonla kol direncini düşürüp çalma akımını katlar; aynı şekilde darlıklı kolda pnömatik turnike indirildiğinde gelişen masif reaktif hiperemi saniyeler içinde beyin sapından (SSS) veya LİMA’dan (CSSS) kan çekerek senkop, arka sistem inmesi veya anterior Mİ tetikler! Darlıklı kolda turnike ve proksimal sempatik bloktan kaçın (zorunluysa turnike kademeli indirilirken MAP bazalin %10–20 üstünde tutulur!).',
    },
    {
      number: 4,
      title: 'Kontralateral Sağlam Vertebral Arteri Koru: Nötr Boyun + MAP ≥ Bazal + Kesin Normokapni!',
      content:
        'İpsilateral vertebral arter ters aktığından beyin sapının neredeyse tüm kanı kontralateral vertebral arterden gelir. Entübasyonda ve cerrahi pozisyonda aşırı boyun ekstansiyonu veya rotasyonu sağlam vertebral arteri bükerek ani beyin sapı inmesi yapar! MAP’ı uyanık bazal düzeyde (sağlam koldan ≥ 75–85 mmHg), PaCO₂’yi kesin normokapnide (35–42 mmHg) ve boynu nötr eksende tut.',
    },
    {
      number: 5,
      title: 'Darlıklı Taraftan Santral Venöz Kateter (Subklavyen / İJV) & İpsilateral Vasküler Girişimden Kaçın',
      content:
        'Stenotik subklavyen veya karotis/vertebral bileşke tarafında kör santral ponksiyon sırasında arteriyel yaralanma/hematom kritik kollateral ağı kapatabilir → santral yol gerekiyorsa kontralateral taraftan, mutlaka gerçek zamanlı USG kılavuzluğunda takılır. Ayrıca darlıklı koldan verilen IV ilaçların santral dolaşıma ulaşması yavaş olabilir (geniş IV erişim sağlam koldan!).',
    },
    {
      number: 6,
      title: 'Sistemik Ateroskleroz & Eşlik Eden Hastalık Taraması (KAH · Karotis · Takayasu · TEVAR)',
      content:
        'Aterosklerotik subklavyen darlığı olan hastaların yarısından fazlasında eşlik eden KAH ve karotis stenozu bulunur → Statin, Aspirin ve kronik β-bloker devam eder, orta-majör cerrahide 5-derivasyon EKG (DII+V5) ve post-op 24/48 sa hs-cTn (MINS) izlenir. Genç kadın/bilateral tutulumda Takayasu arteriti (steroid stres dozu!) mutlaka sorgulanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistemik MAP (SAĞLAM / YÜKSEK KOLDAN!)',
      direction: 'up',
      target: 'Uyanık bazalin %95–110’u (genellikle MAP ≥ 75–85 mmHg; CSSS’de DKB ≥ 65–70 mmHg!)',
      rationale: 'MAP düşüşü hem retrograd vertebral çalmayı (beyin sapı iskemisi) hem de LİMA’dan koroner çalmayı (anterior Mİ) doğrudan şiddetlendirir!',
    },
    {
      parameter: 'Kalp Hızı (Özellikle CSSS / LİMA-CABG’de)',
      direction: 'down',
      target: '60–75/dk · Sinüs ritmi (Taşikardi > 85/dk önle!)',
      rationale: 'CSSS’de diyastolik doluş süresini uzatmak ve miyokart O₂ tüketimini düşük tutmak anterior iskemiyi önler.',
    },
    {
      parameter: 'Arteryel CO₂ (PaCO₂)',
      direction: 'stable',
      target: 'Kesin Normokapni: PaCO₂ 35–42 mmHg',
      rationale: 'Hipokapni vertebrobaziler vazokonstriksiyonu artırır; ağır hiperkapni ise sağlıklı bölgelere intraserebral çalma (steal) yapar.',
    },
    {
      parameter: 'Darlıklı Kol Vasküler Tonusu & Sıcaklık',
      direction: 'avoid_swing',
      target: 'Darlıklı kolda ani vazodilatasyon / reaktif hiperemi ✕ · Genel normotermi (> 36 °C)',
      rationale: 'Darlıklı kolda ani periferik direnç düşüşü (turnike açılışı, brakiyal blok, aşırı lokal ısıtma) çalma akımını patlatır!',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Darlıklı Koldan NIBP / Arter Hattı Takibi (Yalancı Hipotansiyon Tuzağı!)',
        detail: '20–50 mmHg yalancı düşük basınç ölçerek gereksiz agresif vazopresör/sıvı verilmesine ve gerçek merkezi hipertansiyon krizine (inme/Mİ) yol açar.',
        alternative: 'DAİMA en yüksek basıncı veren sağlam koldan (bilateral tutulumda bacak/femoral!) ölçüm',
      },
      {
        agent: 'Darlıklı Kolda Brakiyal Pleksus Bloğu (Sempatektomi) & Pnömatik Turnike (Özellikle CSSS / LİMA-CABG’de!)',
        detail: 'Sempatik blok vazodilatasyonu ve turnike indirme reaktif hiperemisi darlık distalindeki basıncı aniden düşürerek vertebrobaziler inme veya LİMA anterior STEMI tetikler!',
        alternative: 'Genel anestezi (MAP ≥ bazal + sağlam koldan arter hattı!) veya yalnızca distal lokal/turnikesiz cerrahi',
      },
      {
        agent: 'Kontrollü Hipotansiyon Teknikleri & Güçlü Arteriyolar Vazodilatör Bolusları (Nitroprusid, Hidralazin, Yüksek Propofol)',
        detail: 'Sistemik MAP’ı düşürüp aynı anda periferik kol direncini azaltarak çalma gradyanını maksimuma çıkarır (arka sistem inmesi & LİMA iskemisi!).',
        alternative: 'Kardiyostabil Etomidat veya yavaş titre Propofol + Fentanil/Remifentanil + hazır Fenilefrin/Noradrenalin',
      },
      {
        agent: 'LİMA→LAD CABG Hastasında Sol Kolda Hemodiyaliz AV Fistülü Oluşturulması',
        detail: 'Düşük dirençli AV fistül akımı, proksimal sol subklavyen stenozu varlığında (hatta sınırda darlıkta!) kalıcı yüksek debili Koroner-Subklavyen Çalma ve diyaliz sırasında refrakter anjina/Mİ oluşturur!',
        alternative: 'LİMA greftli hastada AV fistül mümkünse kontralateral (SAĞ) kolda açılır; öncesinde mutlaka bilateral tansiyon + subklavyen Doppler kontrolü!',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Spinal / Epidural Anestezi (Semptomatik SSS / CSSS’de)',
        detail: 'Ani sistemik hipotansiyon hem vertebrobaziler perfüzyonu hem LİMA koroner perfüzyonunu anında düşürür.',
        alternative: 'Gerekliyse profilaktik Fenilefrin/Noradrenalin infüzyonu ve sağlam koldan invaziv arter hattı altında yavaş titre rejyonal',
      },
      {
        agent: 'Darlıklı Koldan Hızlı İndüksiyon İlacı Enjeksiyonu',
        detail: 'Düşük arteriyel akım ve venöz dönüş yavaşlığı nedeniyle indüksiyon başlangıcı gecikip aşırı doz (double-dosing) ve ardından derin hipotansiyon oluşabilir.',
        alternative: 'Ana IV erişimi ve ilaç enjeksiyonunu SAĞLAM koldan yap!',
      },
    ],
    preferred: [
      {
        agent: 'Fenilefrin veya Noradrenalin (Sağlam Koldan MAP ≥ 75–85 mmHg Koruması)',
        detail: 'Hem sistemik MAP’ı yükseltir hem de darlıklı koldaki periferik direnci koruyarak retrograd vertebral ve LİMA çalma gradyanını azaltır!',
      },
      {
        agent: 'Kısa Etkili Kardiyostabil Genel Anestezi (Sevofluran / TIVA + Remifentanil/Fentanil + Rokuronyum/Sugammadeks)',
        detail: 'Hemodinamik stabilite, kesin normokapni ve ekstübasyon dakikasında berrak beyin sapı/nörolojik muayene imkanı sunar.',
      },
      {
        agent: 'Statin + Aspirin + Kronik β₁-Bloker (Ameliyat Sabahı Devam)',
        detail: 'Aterosklerotik plak stabilitesi, LİMA grefti koruması ve eşlik eden KAH’ta MINS önlemi sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Aspirin, Statin & Kronik Kardiyoselektif Beta-Bloker',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Kesilmeden devam',
        rationale: 'CSSS’de LİMA/koroner tromboz ve Mİ koruması için hayati önem taşır.',
      },
      {
        drugClass: 'DAPT (Yakın Dönem Subklavyen Stenti veya Koroner Stent İçin P2Y₁₂ + Aspirin)',
        action: 'individualize',
        actionLabel: 'STENT İLK 1–3 AY KESME! · SONRASI ASRA’YA GÖRE',
        timing: 'Yakın subklavyen veya koroner stentte ilk 1–3 ay elektif cerrahi ertelenir',
        rationale: 'Stent trombozu hem kol iskemisi hem ani CSSS/Mİ tetikler.',
      },
      {
        drugClass: 'Kortikosteroidler (Etiyoloji Takayasu Arteriti İse)',
        action: 'stress_dose',
        actionLabel: 'DEVAM + STRES DOZ HİDROKORTİZON',
        timing: 'Sabah dozu + orta-majör cerrahide IV Hidrokortizon 50–100 mg',
        rationale: 'HPA aks baskılanmasına bağlı adrenal krizi önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Semptomatik Koroner-Subklavyen Çalma Sendromu — CSSS (LİMA-CABG + Anjina / Anterior İskemi / Troponin ↑)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF NON-VASKÜLER CERRAHİYİ MUTLAK ERTELE — Önce Subklavyen Stent!',
      detail: 'Aktif LİMA koroner çalmasında perioperatif anterior STEMI ve ani arrest riski çok yüksektir; önce kardiyoloji/damar cerrahisiyle proksimal sol subklavyen revaskülarizasyonu yapılır.',
    },
    {
      condition: 'Sık / İlerleyici Vertebrobaziler İskemi Atakları (Tekrarlayan Senkop, Drop Attack, Diplopi, TİA)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Nöroloji / Damar Cerrahisi Revaskülarizasyonu',
      detail: 'Unstabil arka sistem iskemisi perioperatif beyin sapı inmesi riski taşır.',
    },
    {
      condition: 'Asemptomatik Subklavyen Çalma (CABG Yok) veya Başarıyla Stentlenmiş / Stabil Hasta',
      decision: 'proceed',
      decisionLabel: 'SAĞLAM KOLDAN ÖLÇÜM & ÇALMA ÖNLEMLERİYLE DEVAM',
      detail: 'Sağlam koldan NIBP/arter hattı, MAP ≥ bazal, normokapni, nötr boyun ve darlıklı kolda turnike/blok yasağıyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'HER İKİ KOLDAN KAN BASINCI ÖLÇÜMÜ & RADYAL NABIZ KARŞILAŞTIRMASI ZORUNLUDUR! ≥ 15–20 mmHg fark varsa yüksek basıncı veren kol anestezi formuna büyük harfle yazılır; her iki kolda düşükse bacak/femoral ölçülür.',
        'LİMA/RİMA CABG öyküsü mutlaka sorgulanır (CSSS kırmızı bayrağı!): sol kol kullanımıyla veya diyaliz sırasında göğüs ağrısı/dispne (koroner çalma!) ve baş dönmesi, çift görme, dengesizlik, bayılma (vertebrobaziler çalma!) taranır.',
        'Supraklaviküler üfürüm oskültasyonu, bazal arka sistem nörolojik muayenesi (nistagmus, kraniyal sinirler, koordinasyon) ve etiyoloji (ateroskleroz/KAH, Takayasu, TEVAR, radyoterapi) kaydedilir.',
      ],
      diagnosticsAndLabs: [
        'Bilateral Üst Ekstremite & Karotis/Vertebral Doppler USG (retrograd vertebral akım + eşlik eden karotis stenozu!) veya BT Anjiyografi (proksimal subklavyen darlık derecesi).',
        '12-Derivasyon EKG (özellikle CSSS şüphesinde V1–V4 anterior ST-T dinamikleri ve eski Mİ!), LİMA-CABG varsa güncel kardiyoloji/TTE/stres testi değerlendirmesi, bazal hs-cTn ve metabolik panel.',
      ],
      optimizationAndConsults: [
        'Semptomatik CSSS veya sık vertebrobaziler TİA’da Kardiyoloji + Damar Cerrahisi konsültasyonu (endovasküler subklavyen stent genellikle düşük riskli ve küratiftir!).',
        'Darlıklı kolda ortopedi/diyaliz girişimi planlanıyorsa turnike ve brakiyal pleksus bloğu riski cerrahi ekiple önceden konuşulur.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Semptomatik SSS veya LİMA-CABG CSSS hastasında en kontrollü seçenek, sağlam koldan arter hatlı kardiyostabil dengeli genel anestezidir (darlıklı kolda brakiyal pleksus bloğundan kaçın!).',
        'Alt ekstremite/karın dışı minör işlemlerde uyanık lokal anestezi (hipotansiyon yapmadan) hastanın baş dönmesi/diplopi/anjina takibine olanak tanır.',
      ],
      monitoringAndAccess: [
        'NIBP ve (orta-majör cerrahide / CSSS’de ZORUNLU!) İnvaziv Arter Hattı DAİMA YÜKSEK BASINCI VEREN SAĞLAM KOLDAN (bilateral tutulumda femoralden!) kurulur.',
        '5-Derivasyon EKG (DII + V5; CSSS’de anterior iskemi izlemi için ek V2–V4/ST trendi çok değerlidir!), ana IV hat sağlam koldan, yüksek riskte Serebral Oksimetri (NIRS) ve santral yol gerekirse kontralateral USG kılavuzlu erişim.',
      ],
      airwayManagement: [
        'Video laringoskop ile NÖTR BOYUN POZİSYONUNDA entübasyon — aşırı boyun ekstansiyonu ve rotasyonu kontralateral tek sağlam vertebral arteri sıkıştırıp beyin sapı inmesi yapar!',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi hazır Fenilefrin veya Noradrenalin; Etomidat veya yavaş titre Propofol + Fentanil/Remifentanil + Rokuronyum (MAP’ın bazalin altına düşmesine izin verme!).',
        'İdamede Sevofluran/TIVA + Remifentanil; sağlam koldan MAP ≥ bazalin %95–110’u (CSSS’de DKB ≥ 65–70, HR 60–75/dk) kesintisiz sürdürülür.',
      ],
      ventilationFluidPosition: [
        'Kesin Normokapni (PaCO₂ 35–42 mmHg), SpO₂ ≥ %95, normotermi (> 36 °C) ve boyun nötr pozisyonu.',
        'Darlıklı kol aşırı abduksiyona/sıkışmaya maruz bırakılmaz ve doğrudan yüksek ısı uygulanmaz; zorunlu turnike indirilecekse öncesinde MAP Fenilefrin/Noradrenalinle bazalin %10–20 üstüne taşınır!',
      ],
      emergenceAndExtubation: [
        'Hızlı, pürüzsüz ekstübasyon; uyanır uyanmaz hem arka sistem nörolojik bulguları (bilinç, bakış/diplopi, dizartri, ekstremite gücü) hem de CSSS hastasında göğüs ağrısı / 12-derivasyon EKG kontrol edilir!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'CSSS / LİMA-CABG hastasında ve semptomatik SSS’de en az 24 saat yakın telemetri/HDU izlemi + ESC Sınıf I uyarınca 24. & 48. saat hs-cTn (MINS / sessiz LİMA iskemisi!).',
        'Post-op yeni baş dönmesi, çift görme, yutma güçlüğü, ataksi (arka sistem inmesi!) veya anterior ST değişikliği/anjina (CSSS!) gelişirse acil müdahale edilir.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (Parasetamol + dikkatli titre opioid; darlıklı kolda proksimal brakiyal bloktan kaçın!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Aspirin, Statin ve β₁-bloker kesintisiz sürdürülür; post-op hipotansiyon (kanama/dehidrasyon/antihipertansif) hızla düzeltilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'csss-vs-sss-side-by-side',
      title: 'Tek Bakışta İki Fenotip: Vertebrobaziler SSS vs LİMA-CABG Koroner-Subklavyen Çalma (CSSS)',
      badge: 'SSS vs CSSS',
      tone: 'indigo',
      items: [
        'Vertebrobaziler SSS (CABG Yok): Retrograd akım sol/sağ vertebral arterdendir → tetikleyiciyle (hipotansiyon, darlıklı kol egzersizi/bloğu/turnikesi) vertigo, diplopi, ataksi, dizartri, senkop ve arka sistem inmesi gelişir. Önlem: sağlam kol MAP ≥ bazal, nötr boyun, kesin normokapni!',
        'Koroner-Subklavyen Çalma — CSSS (LİMA→LAD CABG Var!): Retrograd akım LİMA bypass greftindendir → hipotansiyon, sol kol AV fistülü, sol brakiyal blok veya sol turnike açılışıyla ANİ ANTERİOR ST ELEVASYONU (V1–V4), refrakter anjina, kardiyojenik şok veya VF gelişir! Önlem: sağ koldan arter hattı, MAP ≥ 75–85, DKB ≥ 65–70, HR 60–75, sol kolda AV fistül/blok/turnike MUTLAK ✕!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / PACU Çalma Krizi: (A) CSSS Anterior Miyokart İskemisi (V1–V4) vs (B) Vertebrobaziler İnme',
    subtitle: 'İlk 60 Saniyede Çalma Gradyanını Tersine Çevirme (MAP ↑ + Darlıklı Kol Vazokonstriksiyonu)',
    triggers: [
      'İndüksiyon hipotansiyonu, kanama veya yanlış koldan tansiyon ölçümü',
      'Darlıklı kolda brakiyal pleksus bloğu, turnike indirilmesi (reaktif hiperemi) veya LİMA hastasında sol kol AV fistülü',
      'Aşırı boyun rotasyonu/ekstansiyonu (kontralateral sağlam vertebral arter basısı!)',
    ],
    recognition: [
      'CSSS KRİZİ (LİMA-CABG): Monitörde ani anterior ST elevasyonu/depresyonu (V1–V4/V5), göğüs ağrısı, ani hipotansiyon, TEE’de yeni anterior duvar hipokinezisi veya VT/VF!',
      'VERTEBROBAZİLER KRİZ: Uyanık/PACU hastasında ani şiddetli vertigo, diplopi, dizartri, konfüzyon, düşme/bilinç kaybı veya NIRS’ta ani düşüş!',
    ],
    immediateSteps: [
      '1. ÇALMA GRADYANINI SANİYELER İÇİNDE KIR — SAĞLAM KOLDAN MAP’I YÜKSELT: FiO₂ 1,0 ver, boynu hemen NÖTR pozisyona getir, anesteziyi hafiflet ve Fenilefrin veya Noradrenalin ile sağlam koldaki MAP’ı DERHAL ≥ 85–95 mmHg’ye (DKB ≥ 75) çıkar! (Fenilefrin/Noradrenalin aynı zamanda darlıklı koldaki periferik direnci artırarak çalmayı fiziksel olarak azaltır!)',
      '2. CSSS ANTERİOR İSKEMİSİ İSE (V1–V4 ST DEĞİŞİKLİĞİ): Nitrogliserin vermekten ÇOK DİKKATLİ kaçın (sistemik MAP’ı ve kol direncini düşürüp LİMA çalmasını daha da KÖTÜLEŞTİREBİLİR!!); önce MAP’ı yükselt, taşikardi varsa (> 85/dk) MAP korunurken IV Esmolol ile HR 60–70/dk yap, Aspirin/Heparin değerlendirip ACİL GİRİŞİMSEL KARDİYOLOJİ (acil sol subklavyen + koroner anjiyografi!) aktive et!',
      '3. VERTEBROBAZİLER İNME ŞÜPHESİ İSE: MAP’ı ≥ 90 mmHg ve PaCO₂’yi 38–42 mmHg koru, darlıklı koldaki vazodilatör/sıcaklığı kaldır, derhal “Code Stroke” (acil Beyin BT + BT Anjiyo — baziler/vertebral oklüzyon → acil mekanik trombektomi!) başlat!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-mi',
    portalEmergencyLabel: 'İntraoperatif Mİ / AKS Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Her iki koldan kan basıncı ölçüldü (> 15–20 mmHg fark?); NIBP, invaziv arter hattı ve ana IV erişim SAĞLAM (yüksek basınçlı) kola planlandı',
    'LİMA→LAD CABG öyküsü sorgulandı (CSSS kırmızı bayrağı!); semptomatik CSSS veya sık vertebrobaziler TİA varsa elektif cerrahi ertelenip önce stent planlandı',
    'Darlıklı kolda brakiyal pleksus bloğu, pnömatik turnike, direkt ısıtma ve ipsilateral kör SVK/İJV kesinlikle dışlandı',
    'Nötr boyun pozisyonu (video laringoskop — kontralateral sağlam vertebral arter koruması!), kesin normokapni (PaCO₂ 35–42) ve MAP ≥ bazal (%95–110) planlandı',
    'Statin, Aspirin ve kronik β₁-bloker sabah verildi; Fenilefrin/Noradrenalin hazırlandı ve post-op nörolojik + 24/48 sa hs-cTn takibi kuruldu',
  ],
  contextualLinks: [
    {
      label: 'Periferik Arter Hastalığı — PAD (Polivasküler Ateroskleroz & Turnike Yasağı)',
      href: '#arac=comorbidities&sub=peripheral-artery-disease',
      badge: 'Vasküler',
    },
    {
      label: 'Koroner Arter Hastalığı — KAH (LİMA-CABG, CSSS & MINS Sürveyansı)',
      href: '#arac=comorbidities&sub=coronary-artery-disease',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Karotis Arter Hastalığı (Serebral Otoregülasyon & Eşlik Eden Stenoz)',
      href: '#arac=comorbidities&sub=carotid-artery-disease',
      badge: 'Vasküler',
    },
    {
      label: 'İnme / Stroke (Arka Sistem İnmesi & Code Stroke / Trombektomi)',
      href: '#arac=comorbidities&sub=stroke',
      badge: 'Nöroloji',
    },
    {
      label: 'Aort Anevrizması (Sol Subklavyeni Kapatılmış TEVAR & Sağ Kol Ölçümü)',
      href: '#arac=comorbidities&sub=aortic-aneurysm',
      badge: 'Aort',
    },
    {
      label: 'Aort Diseksiyonu (Subklavyen Malperfüzyonu & Yüksek Kol Kuralı)',
      href: '#arac=comorbidities&sub=aortic-dissection',
      badge: 'Aort',
    },
    {
      label: 'İntraoperatif Mİ & AKS Acil Protokolü',
      href: '#arac=emergencies&sub=intraop-mi',
      badge: 'Acil Kriz',
    },
    {
      label: 'Norepinefrin Protokolü (Çalma Gradyanını Kırma & MAP Koruması)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol Protokolü (CSSS’de MAP Korunurken Taşikardi Kontrolü)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Mazzolai L, Teixido-Tura G, Lanzi S, et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases. Eur Heart J. 2024;45(36):3538-3700.',
      type: 'guideline',
      note: 'Subklavyen arter stenozu (> 15 mmHg iki kol farkı), asemptomatik vs semptomatik SSS ve LİMA-CABG Koroner-Subklavyen Çalma Sendromu revaskülarizasyon endikasyonları.',
    },
    {
      citation:
        'Cua B, Mamdani N, Halpin D, et al. Review of coronary subclavian steal syndrome. J Cardiol. 2017;70(5):432-437 & Takach TJ, et al. Ann Thorac Surg. 2006.',
      type: 'guideline',
      note: 'LİMA→LAD CABG sonrası CSSS insidansı, sol kol AV fistülü ve vazodilatasyonla tetiklenen anterior iskemi mekanizması ve endovasküler stent yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Peripheral Vascular Disease & Subclavian Steal Syndrome.',
      type: 'textbook',
      note: 'Sağlam koldan kan basıncı/arter hattı kuralı, darlıklı kolda brakiyal pleksus bloğu/turnike reaktif hiperemisi tuzağı, nötr boyun ve vertebrobaziler perfüzyon.',
    },
  ],
};
