import { ComorbidityDefinition } from '../../types/comorbidities';

export const centralAirwayObstruction: ComorbidityDefinition = {
  id: 'central-airway-obstruction',
  name: 'Santral Hava Yolu Obstrüksiyonu (CAO · Trakeobronşiyal Darlık & Mediastinal Kitle)',
  englishName:
    'Central Airway Obstruction (CAO — CHEST 2025 · Tracheal Stenosis, Malignant/Benign Obstruction & Anterior Mediastinal Mass) — Shared Airway, Rigid Bronchoscopy, Heliox & Pre-Induction ECMO',
  shortCode: 'CAO / Trakeal Darlık',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['hematolojik_onkolojik'],
  aliases: [
    'Santral Hava Yolu Obstrüksiyonu',
    'Central Airway Obstruction',
    'CAO',
    'Trakeal Stenoz',
    'Tracheal Stenosis',
    'Subglottik Stenoz',
    'Subglottic Stenosis',
    'Post-Entübasyon Trakeal Stenoz',
    'Anterior Mediastinal Kitle',
    'Anterior Mediastinal Mass',
    'Mediastinal Kitle',
    'Trakeobronkomalazi',
    'Tracheobronchomalacia',
    'TBM',
    'EDAC',
    'Rijit Bronkoskopi',
    'Rigid Bronchoscopy',
    'Heliox',
    'Helyoks',
    'Stridor',
    'Hava Yolu Yangını',
    'Airway Fire',
    'Myer-Cotton',
    'SVC Sendromu',
  ],
  tags: [
    { label: 'CHEST 2025 · Lümen < 4–5 mm = İstirahat Stridoru & Total Kollaps!', tone: 'rose' },
    { label: 'Distal Darlıkta FONA Kurtarmaz → Rijit Bronkoskopi / Pre-İndüksiyon ECMO!', tone: 'amber' },
    { label: 'Ortak Hava Yolu: TIVA · Lazer/APC FiO₂ < %40 · Jet Çıkış Yolu Şart!', tone: 'indigo' },
    { label: 'Anterior Mediastinal Kitle: Kurtarma Pozisyonu · Alt Ekstremite IV!', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'CHEST Central Airway Obstruction Guideline 2025 · Blank & de Souza Mediastinal Mass CPD · Myer-Cotton Sınıflaması · Stoelting’s 8. Baskı · Miller’s 9. Baskı',
  summary:
    'Santral Hava Yolu Obstrüksiyonu (**CAO**), **trakea, karina, ana bronşlar veya bronkus intermedius** lümeninin malign tümörler, post-entübasyon/post-trakeostomi stenozları, **anterior mediastinal kitle / retrosternal guatr** dış basısı, yabancı cisim veya **trakeobronkomalazi (TBM)** nedeniyle daralmasıdır (**lümen kesit alanı > %50 daraldığında semptom**, **trakea çapı < 4–5 mm’ye indiğinde istirahat stridoru** gelişir!). Poiseuille/Reynolds fiziği gereği dar bir segmentteki **1 mm’lik mukozal ödem veya kanama** direnci katlayarak saniyeler içinde tam tıkanmaya yol açar. Anestezide kader belirleyen 4 kural vardır: **(1) Darlığın seviyesi kurtarma stratejisini belirler** — ekstratorasik/subglottik darlıkta **FONA / uyanık trakeostomi** hayat kurtarırken, **distal trakeal/karinal/mediastinal basıda krikotiroidotomi veya standart ETT darlığı AŞAMAZ** → **rijit bronkoskopi**, pre-op belirlenen **kurtarma pozisyonu (lateral/prone)** veya **indüksiyon ÖNCESİ uyanık femoral VV/VA-ECMO** hazırlığı şarttır! **(2) “Güvensiz” mediastinal kitlede (sırtüstü yatamama/ortopne, SVC sendromu, trakea kesit alanı < %50) sırtüstü kör genel anestezi + kas gevşetici ölümcül hava yolu/kardiyovasküler kollaps yapabilir!** **(3) CHEST 2025 kılavuzu semptomatik CAO girişimlerinde genel anestezi altında rijit bronkoskopiyi** altın standart olarak önerir (**TIVA** zorunlu, termal ablasyonda **`FiO₂ < %40` + `N₂O` ✕**, jet ventilasyonda **mutlak ekspiratuar çıkış yolu**!). **(4) Fibrotik darlıktan büyük ETT’yi ASLA zorlama** (ince çaplı MLT 4,5–6,0 mm hazırla!).',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — DİSTAL DARLIKTA FONA KURTARMAZ · KÖR KAS GEVŞETİCİ & LAZER YANGINI!',
    message:
      '1) **DİSTAL TRAKEAL / KARİNAL / ANTERİOR MEDİASTİNAL KİTLE BASISINDA KRİKOTİROİDOTOMİ (FONA) VE STANDART ETT DARLIĞI AŞMAZ!** İndüksiyon öncesi mutlaka **rijit bronkoskopist odada hazır** olmalı; **sırtüstü yatamayan (ortopne/stridor), trakea alanı < %50 veya PA/SVC basısı olan “GÜVENSİZ” hastada uyanık femoral kanülasyon (ECMO standby / pre-indüksiyon ECMO)** planlanmadan anestezi verme! 2) **FİBROTİK DARLIKTAN BÜYÜK ETT’Yİ ASLA ZORLAMA** (mukoza yırtığı/ödem → ekstübasyonda tam obstrüksiyon! `4,5–6,0 mm MLT` hazır bulundur!). 3) **LAZER / APC / ELEKTROKOTER SIRASINDA `FiO₂ < %40` (TERCİHEN ≤ %30) VE `N₂O` SIFIR!** Her termal atış öncesi en az 60 sn oksijen yıkaması yap! 4) **DARLIĞIN DİSTALİNE EKSPİRATUAR ÇIKIŞ YOLU OLMADAN JET VENTİLASYON (HFJV) YAPMA** → ANINDA BİLATERAL TANSİYON PNÖMOTORAKS!',
  },
  cockpitHighlights: [
    {
      label: 'Kritik Eşik & Fizik',
      value: 'Çap < 4–5 mm · Heliox Köprü',
      detail: 'Türbülan akım (ΔP ∝ ρ / r⁵): 1 mm ödem felaket! Heliox 70:30 direnci düşürür ama sadece köprüdür!',
      tone: 'rose',
    },
    {
      label: 'Seviyeye Göre Kurtarma',
      value: 'Proksimal: FONA · Distal: Rijit/ECMO',
      detail: 'Subglottik darlıkta uyanık trakeostomi/FONA; distal trakea/mediastinal kitlede rijit bronkoskop + kurtarma pozisyonu + ECMO!',
      tone: 'amber',
    },
    {
      label: 'Ortak Hava Yolu (CHEST 2025)',
      value: 'TIVA · Lazer FiO₂ < %40',
      detail: 'Rijit bronkoskopide TIVA (Propofol+Remi) şart! Termal ablasyonda FiO₂ < %40 & N₂O ✕ · Jet’te açık çıkış!',
      tone: 'indigo',
    },
    {
      label: 'Mediastinal Kitle & SVC',
      value: 'Alt Ekstremite IV · Uyanık AFOI',
      detail: 'SVC basısında üst ekstremite IV çalışmaz! Pre-op “rahat/kurtarma pozisyonu” belirle, kör paralizi ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Poiseuille ve Reynolds Akım Fiziği — Neden 1 mm Ödem Ölümcüldür? Laminer akımda direnç yarıçapın 4. kuvvetiyle (`R ∝ 1 / r⁴`), daralmış santral hava yolunda baskın olan **türbülan akımda ise basınç düşüşü gaz yoğunluğuyla doğru, yarıçapın 5. kuvvetiyle ters orantılıdır** (`ΔP ∝ ρ · Q² / r⁵`). Erişkin trakeası ~15–20 mm’den **8 mm’ye indiğinde efor dispnesi**, **< 4–5 mm’ye indiğinde istirahat stridoru** başlar; bu noktada en ufak laringoskopi travması, mukozal ödem veya kan pıhtısı lümeni tamamen kapatır! **Heliox (%70–80 Helyum / %20–30 O₂)** gaz yoğunluğunu (`ρ`) ~3 kat azaltıp akımı laminere yaklaştırır ancak kesin tedavi değildir ve `FiO₂`’yi sınırlar!',
    'Akım-Hacim (Flow-Volume) Halkası ile Dinamik Lokalizasyon: **(1) Değişken Ekstratorasik Obstrüksiyon** (vokal kord paralizisi, üst trakeomalazi): İnspiryumda negatif intraluminal basınç darlığı içeri emer → **inspiratuar plato** (`FIF50 < FEF50`) ve **inspiratuar stridor**. **(2) Değişken İntratorasik Obstrüksiyon** (distal trakeal tümör/TBM): Ekspiryumda pozitif plevral basınç lümeni ezer → **ekspiratuar plato** (`FEF50 < FIF50`) ve **ekspiratuar wheezing** (sıklıkla astım/KOAH sanılır!). **(3) Sabit (Fixed) Obstrüksiyon** (post-entübasyon trakeal stenoz, çepeçevre tümör): Hem inspiratuar hem ekspiratuar **kutu şeklinde plato** + **bifazik stridor**!',
    'Genel Anestezinin Anterior Mediastinal Kitledeki Çift Kollaps Mekanizması: Sırtüstü pozisyon + genel anestezi/kas gevşetici **(a) göğüs duvarı tonusu ve FRC’yi düşürerek** tümörün altındaki membranöz trakea ve ana bronşları yerçekimiyle tamamen ezebilir (**Ventile Edememe — CICO/Distal Kollaps**), **(b) eşzamanlı olarak pulmoner arter, sağ atriyum veya SVC’ye basıyı artırarak** ön yükü ve kardiyak debiyi sıfırlayabilir (**Kardiyovasküler Kollaps**)!',
    'Ortak Hava Yolu & Termal/Jet Riskleri: Rijit bronkoskopi açık/kaçaklı bir sistemdir (inhalasyon anestezikleri ortama kaçar ve derinlik dalgalanır → **TIVA** gerekir). Lazer/APC/elektrokoter sırasında **yakıt (ETT/doku) + oksitleyici (`FiO₂ ≥ %40` veya `N₂O`) + ısı kaynağı** birleştiğinde saniyeler içinde ölümcül **hava yolu yangını** çıkar; yüksek frekanslı jet ventilasyonda (HFJV) darlığın proksimalinden gaz çıkışı engellenirse ani **barotravma ve tansiyon pnömotoraks** gelişir!',
  ],
  severityClassification: {
    title: 'Myer-Cotton Stenoz Derecelendirmesi & Anterior Mediastinal Kitle Risk Katmanlaması (Blank & de Souza)',
    rows: [
      {
        stage: 'Myer-Cotton Evre I (≤ %50 Darlık) · Mediastinal Kitle “GÜVENLİ (Safe)”',
        criteria:
          'Lümen obstrüksiyonu ≤ %50; istirahat semptomu/stridor/ortopne yok; BT’de trakea kesit alanı > %50 ve majör damar/kalp basısı yok',
        anestheticImplication:
          'Standart anestezi genelde tolere edilir; ancak her CAO hastasında bir beden küçük ETT seti, FOB ve kurtarma planı odada hazır bulundurulur.',
      },
      {
        stage: 'Myer-Cotton Evre II (%51–70 Darlık) · Mediastinal Kitle “BELİRSİZ (Uncertain)”',
        criteria:
          'Efor dispnesi, hışıltı, hafif/aralıklı pozisyonel semptom veya BT’de trakea kesit alanında %30–50 daralma; belirgin kardiyovasküler bası yok',
        anestheticImplication:
          '**Yüksek dikkat!** Kitle/darlık için lokal/rejyonal biyopsi mümkünse genel anesteziden kaçın; genel anestezi şartsa **uyanık AFOI / spontan ventilasyon korunması**, pre-op kurtarma pozisyonu ve odada **rijit bronkoskopist** bulundur!',
      },
      {
        stage: 'Myer-Cotton Evre III (%71–99 Darlık) · Mediastinal Kitle “GÜVENSİZ (Unsafe)”',
        criteria:
          '**İstirahat stridoru**, sırtüstü yatamama (**ortopne**), **SVC sendromu**, BT’de **trakea kesit alanı < %50** (veya çap < 5 mm), **pulmoner arter/kalp basısı** veya perikardiyal efüzyon',
        anestheticImplication:
          '**EKSTREM RİSK — KÖR GENEL ANESTEZİ / KAS GEVŞETİCİ YASAK!** Cerrahi/biyopsi mümkünse **lokal anestezi altında oturur pozisyonda** yapılır; genel anestezi/rijit bronkoskopi zorunluysa **uyanık femoral kanülasyon + VV/VA-ECMO hazır (veya başlatılmış!)** + KVC/göğüs cerrahisi odada steril hazır!',
      },
      {
        stage: 'Myer-Cotton Evre IV (%100 — Saptanabilir Lümen Yok) · Akut Asfiksi',
        criteria:
          'Tam tıkanma veya acil solunum yetmezliği (genelde mevcut trakeostomi bağımlı veya akut yabancı cisim/tümör/pıhtı tıkanması)',
        anestheticImplication:
          'Seviye proksimalse acil cerrahi hava yolu (trakeostomi/FONA); seviye distalse acil **rijit bronkoskopi ile mekanik korlama/stent** veya **kurtarıcı VV/VA-ECMO**!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Darlığın Tam Anatomik Haritasını BT + Nazofaringoskopi ile Çıkar: “Nereden, Ne Kadar, Hangi Uzunlukta?”',
      content:
        'Ameliyat öncesi **ince kesit toraks/boyun BT (aksiyel + koronal + 3B rekonstrüksiyon)** ve mümkünse uyanık endoskopi ile 4 kritik ölçümü doğrula: **(1) Vokal kordlardan darlığa uzaklık (cm)**, **(2) En dar noktadaki lümen çapı (mm — geçecek en büyük ETT dış çapını belirler!)**, **(3) Dar segmentin uzunluğu ve karinaya uzaklığı**, **(4) Eşlik eden dış bası (PA, SVC, sağ atriyum, aort) veya trakeoözofageal fistül varlığı!**',
    },
    {
      number: 2,
      title: 'Seviyeye Göre Kurtarma Planı: Proksimalde FONA/Trakeostomi, Distalde Rijit Bronkoskopi & Pre-İndüksiyon ECMO!',
      content:
        'Cerrahi ekip + girişimsel pulmonoloji + anestezi ameliyat öncesi **“Hava Yolu Zaman Aşımı (Airway Time-Out)”** yapar:\n• **Glottik / Subglottik / Üst Trakea:** Plan A uyanık AFOI veya ince MLT/LMA; kurtarma **cerrahi trakeostomi / FONA** (darlığın altına inebilir!).\n• **Mid/Distal Trakea · Karina · Anterior Mediastinal Kitle:** Krikotiroidotomi **İŞE YARAMAZ** → kurtarma **rijit bronkoskopi (darlığı mekanik geçme/stentleme)**, **lateral/prone kurtarma pozisyonu** ve “Güvensiz” grupta **indüksiyon ÖNCESİ uyanık femoral VV/VA-ECMO kanülasyonu**dur!',
    },
    {
      number: 3,
      title: 'Anterior Mediastinal Kitlede “Altın Üçlü”: Kurtarma Pozisyonu · Alt Ekstremite IV · Spontan Solunumu Koruma!',
      content:
        '• **Kurtarma Pozisyonu:** Hasta uyanıkken en rahat nefes aldığı pozisyonu (oturur, sağ/sol yan, yarı prone) belirle ve indüksiyon sırasında masada anında o pozisyona çevirmeye hazır ol!\n• **SVC Sendromu Varsa:** Geniş çaplı IV damar yollarını mutlaka **ALT EKSTREMİTELERE (femoral/safen)** aç (üst ekstremiteden verilen indüksiyon ilacı dolaşıma ulaşmaz/gecikir ve aşırı venöz basınç kanamayı artırır!).\n• **İndüksiyon:** “Güvensiz” hastada doku tanısı (lenfoma!) mümkünse **lokal anestezi altında** alınır; genel anestezi gerekiyorsa **uyanık AFOI** veya **spontan solunumu koruyan basamaklı indüksiyon** (Ketamin/Deksmedetomidin/Sevofluran) — ventilasyon ve kardiyovasküler stabilite doğrulanmadan **ASLA uzun etkili kas gevşetici verme**!',
    },
    {
      number: 4,
      title: 'CHEST 2025 Ortak Hava Yolu (Rijit Bronkoskopi) Standardı: TIVA · Lazer Yangın Kuralı · Jet Çıkış Yolu!',
      content:
        '• **Anestezi İdamesi:** Rijit bronkoskopide devre açık/kaçaklı olduğundan **TIVA (Propofol + Remifentanil ± kısa/geri döndürülebilir Roküronyum)** altın standarttır (volatil ajan kaçak yapar ve anestezi derinliği güvensizdir!).\n• **Hava Yolu Yangını (Lazer / APC / Elektrokoter):** Termal enerji öncesi **`FiO₂ < %40` (tercihen %21–30)** ve **`N₂O` KESİNLİKLE SIFIR** olmalı; oksijen düşürüldükten sonra **en az 60 sn yıkama** beklenmeden atış yapılmaz!\n• **Jet Ventilasyon (HFJV / Manuel Jet):** Yalnızca **ekspiratuar gaz çıkışı garanti altına alındığında** kullanılır; darlık > %70–80 ise önce mekanik dilatasyon/korlama yapılmadan jet uygulanmaz (barotravma/tansiyon pnömotoraks!).',
    },
    {
      number: 5,
      title: 'Küçük Çaplı ETT (MLT) Seçimi & Nazik Enstrümantasyon — Asla Zorlama!',
      content:
        'Subglottik/trakeal stenozda standart `7,5–8,0 mm` ETT’yi darlıktan geçirmeye çalışmak **mukoza yırtığı, kanama ve saatler içinde total obstrüksiyon** yaratır! BT’deki darlık çapına göre **5,0–6,0 mm Mikrolaringeal Tüp (MLT)** (uzun ama ince dış çaplı!) veya pediatrik kaflı ETT seti hazır bulundurulur; gerekirse kafı darlığın **proksimalinde** şişirip düşük basınçlı ventilasyon veya LMA + FOB değerlendirmesi yapılır.',
    },
    {
      number: 6,
      title: 'Güvenli Ekstübasyon Stratejisi: Ödem Proflaksisi · Kaf Kaçak Testi · Airway Exchange Kateteri!',
      content:
        'Darlık tam olarak giderilmediyse veya trakea içi debulking/dilatasyon/stent yapıldıysa **ekstübasyon indüksiyon kadar risklidir!** İntra-op **IV Deksametazon (8–10 mg)** ver; tam uyanık + `TOFR ≥ 0,95` (**Sugammadeks**) + **kaf kaçak testi (cuff-leak test)** doğrula; yüksek riskte **Airway Exchange Kateteri (AEC)** üzerinden ekstübe et veya **re-entübasyon / rijit bronkoskopi ekibi hazır** tut; post-op hafif stridorda **nebülize Adrenalin + Heliox** köprü olarak hazır olsun!',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Kör Sedasyon / Derin Opioid / Uzun Etkili Kas Gevşetici (Hava Yolu Güvenceye Alınmadan — “Güvensiz” CAO!)',
        detail:
          'Spontan solunum ve faringeal/göğüs duvarı tonusunun ani kaybı, özellikle **anterior mediastinal kitle veya ağır trakeomalazide** trakeanın tamamen kapanmasına (CICO + kardiyovasküler kollaps) yol açar!',
        alternative: 'Uyanık topikalize AFOI (Deksmedetomidin ± düşük doz Ketamin) veya ECMO/rijit bronkoskopi hazır kontrollü plan!',
      },
      {
        agent: 'Azot Protoksit (N₂O) & Yüksek `FiO₂` (≥ %40) — Lazer / APC / Elektrokoter Sırasında!',
        detail:
          '`N₂O` tıpkı oksijen gibi **güçlü bir oksitleyicidir** (yanmayı hızlandırır!) ve aynı zamanda jet ventilasyon/hava hapsinde barotravma/pnömotoraks hacmini büyütür! Termal ablasyon sırasında `FiO₂ ≥ %40` ölümcül **hava yolu yangını** başlatır!',
        alternative: 'Termal atış öncesi `FiO₂ ≤ %30–35` (Hava/O₂ karışımı) + 60 sn yıkama bekle!',
      },
      {
        agent: 'Üst Ekstremite IV Yolu ile İndüksiyon (SVC Sendromu Eşlik Ediyorsa!)',
        detail:
          'Superior vena kava obstrüksiyonunda koldan/jugulerden verilen ilaçlar kalbe çok geç ve öngörülemez ulaşır (aşırı doz + ani hipotansiyon tuzağı!); üst ekstremite venöz basıncı yüksek olduğundan ekstravazasyon ve kanama gelişir.',
        alternative: 'Geniş çaplı **ALT EKSTREMİTE IV kanülleri** (gerekirse femoral santral/arter yolu)!',
      },
      {
        agent: 'Rijit Bronkoskopide Tek Başına Volatil Anestezik İdamesi',
        detail:
          'Açık rijit bronkoskop devresinde yüksek gaz kaçağı nedeniyle inhalasyon ajanı hedeflenen MAC’a ulaşamaz (intraoperatif uyanıklık/öksürük/laringospazm!) ve ameliyathane ortamını kirletir.',
        alternative: 'TIVA (**Propofol + Remifentanil**)!',
      },
    ],
    caution: [
      {
        agent: 'Heliox (%70–80 Helyum / %20–30 O₂)',
        detail:
          'Türbülan direnci azaltarak solunum iş yükünü hızla düşürür ancak **`FiO₂`’yi %20–30 ile sınırlar** (ciddi parankimal hipoksemide tek başına yetmez!) ve kesin tedaviyi geciktirmemelidir — yalnızca **rijit bronkoskopi / trakeostomi / steroid-adrenalin etkisine kadar köprü** olarak kullanılır.',
        alternative: 'Kesin lümen açılması (rijit bronkoskopi / stent / cerrahi) + gerekirse HFNC / ECMO',
      },
      {
        agent: 'Jet Ventilasyon (HFJV / Sanders Manuel Jet)',
        detail:
          'Sıkı darlığın distalinden gaz çıkışı (egress) sağlanamazsa saniyeler içinde **hava hapsi, pnömomediastinum, bilateral tansiyon pnömotoraks** ve hiperkapni gelişir! Göğüs kafesinin her atım sonrası tam indiği gözlemlenmelidir.',
        alternative: 'Rijit bronkoskop yan portundan kontrollü IPPV, apneik oksijenasyon (THRIVE — termal enerji YOKSA!) veya ECMO',
      },
      {
        agent: 'Süksinilkolin & Yetersiz Geri Döndürülen NMB’ler',
        detail:
          'Hava yolu darlığında en hafif rezidüel nöromusküler blok bile üst hava yolu kollapsı ve ekstübasyon başarısızlığı yaratır; malign/immobil CAO hastalarında hiperkalemi riski de taranmalıdır.',
        alternative: 'Hava yolu kesinleşince **Roküronyum** + kantitatif TOF’ta **`TOFR ≥ 0,95` (Sugammadeks)**!',
      },
    ],
    preferred: [
      {
        agent: 'TIVA (Propofol + Remifentanil)',
        detail:
          'CHEST 2025 rijit bronkoskopi ve ortak hava yolu cerrahisinin temel direğidir: devre kaçağından bağımsız sabit anestezi derinliği sağlar, öksürük refleksini baskılar ve Remifentanil kesildiğinde dakikalar içinde temiz uyanma verir!',
      },
      {
        agent: 'Deksmedetomidin + Topikal Lidokain (± Küçük Doz Ketamin) — Uyanık AFOI İçin',
        detail:
          'Solunum dürtüsünü koruyarak kooperatif sedasyon ve antisiyalogog/öksürük baskılama sağlar; “Güvensiz” mediastinal kitle ve kritik üst/alt CAO’da uyanık entübasyonun en güvenli kombinasyonudur.',
      },
      {
        agent: 'IV Deksametazon (8–10 mg) & Nebülize Adrenalin (Post-Op Ödem Köprüsü)',
        detail:
          'Hava yolu enstrümantasyonu, balon dilatasyonu veya tümör rezeksiyonu sonrası gelişecek subglottik/trakeal mukozal ödemi belirgin azaltır.',
      },
      {
        agent: 'Roküronyum + Sugammadeks',
        detail:
          'Hava yolu güvenceye alındıktan sonra cerrahi hareketsizlik sağlar ve işlem sonunda saniyeler içinde tam kas gücü (`TOFR ≥ 0,95`) döndürür.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Antikoagülanlar & Antiplateletler (Rijit Bronkoskopi / Tümör Debulking / Biyopsi Öncesi!)',
        action: 'hold',
        actionLabel: 'Zamanında Kes / Geri Döndür (Hava Yolu Kanaması!)',
        timing: 'Girişimsel bronkoskopi / tümör rezeksiyonu öncesi kılavuz sürelerine göre kesilir (DOAC 48–72 sa, Klopidogrel 5–7 gün, Varfarin INR < 1,5)',
        rationale:
          'Santral hava yolunda `50–100 mL` kanama bile tüm trakeobronşiyal ağacı boğup dakikalar içinde asfiksiye yol açar! (Not: Yaşamı tehdit eden acil asfikside rijit bronkoskopi kanama kontrol araçlarıyla ertelenmeden yapılır.)',
      },
      {
        drugClass: 'Sistemik Steroidler (Lenfoma / Tümör Ödemi / GPA / Relapsing Polikondrit)',
        action: 'individualize',
        actionLabel: 'Biyopsi Öncesi Hematolojiye Sor · Kronikse Stres Dozu!',
        timing: 'Tanısı konmamış anterior mediastinal kitlede (lenfoma şüphesi!) biyopsi ÖNCESİ rastgele yüksek doz steroid hematoloji onayı olmadan verilmez (patolojiyi bozabilir — ancak hayatı tehdit eden asfikside hayat önceliklidir!)',
        rationale:
          'Bilinen malignite/inflamatuar stenozda (GPA, polikondrit) kronik steroid devam eder ve HPA stres dozu eklenir.',
      },
      {
        drugClass: 'İnhale Bronkodilatörler & Nemlendirme / Mukolitik (Mevcut Hava Yolu Stenti Olanlar!)',
        action: 'continue',
        actionLabel: 'Devam Et — Stent Mukus Tıkacını Önle!',
        timing: 'Ameliyat sabahına kadar nebülize salin / bronkodilatör sürdürülür',
        rationale:
          'Silikon veya metalik trakeobronşiyal stentlerde siliyer klirens bozulduğundan kuruyan sekresyon **stent içi tam tıkanma** yapabilir!',
      },
    ],
  },
  deferralCriteria: [
    {
      condition:
        'Tanısı konmamış, istirahat stridoru/ortopnesi olan veya BT’de trakea kesit alanı < %50 olan **“Güvensiz” Anterior Mediastinal Kitle** — Elektif / Non-Acil Başka Cerrahi!',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — ÖNCE HAVA YOLU / KİTLE TEDAVİSİ',
      detail:
        'Kitleye yönelik onkolojik küçültme (kemoterapi/radyoterapi — özellikle lenfoma!) veya girişimsel stentleme ile hava yolu güvenli hale getirilmeden başka bir elektif cerrahi için genel anestezi verilmez!',
    },
    {
      condition:
        'Semptomatik ciddi CAO (`> %50–70` darlık, stridor) — Rijit bronkoskopi / KVC / ECMO altyapısı olmayan merkezde elektif vaka',
      decision: 'defer',
      decisionLabel: 'TERSİYER MERKEZE SEVK ET / ERTELE',
      detail:
        'Distal hava yolu kurtarma (rijit bronkoskopi + ECMO) altyapısı olmadan kritik CAO vakası elektif alınmamalıdır.',
    },
    {
      condition:
        'Akut asfiksi / progresif solunum yetmezliği yapan kritik CAO (tümör, stenoz, yabancı cisim)',
      decision: 'proceed',
      decisionLabel: 'ACİL MULTİDİSİPLİNER GİRİŞİM (CHEST 2025)',
      detail:
        'Beklemek ölümcüldür! Anestezi + girişimsel pulmonoloji/göğüs cerrahisi/KBB eşzamanlı ameliyathaneye girer; gerekirse pre-indüksiyon uyanık ECMO ile acil rijit bronkoskopi/stentleme veya cerrahi hava yolu yapılır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Semptomları pozisyonla ilişkilendir: **Sırtüstü yatınca artan nefes darlığı (ortopne)**, **en rahat nefes alınan “kurtarma pozisyonu”**, **istirahat stridoru** (inspiratuar = ekstratorasik; ekspiratuar/bifazik = intratorasik/sabit!), ses kısıklığı (rekürren laringeal sinir tutulumu!), hemoptizi ve **SVC sendromu** (yüz/boyun ödemi, pletore, juguler dolgunluk)!',
        'Etiyoloji öyküsü: **Yakın/geçmiş uzun entübasyon veya trakeostomi öyküsü** (post-entübasyon trakeal stenoz — genellikle ekstübasyondan 2–8 hafta sonra “yeni başlayan astım” diye yanlış tanı alır!), **mevcut hava yolu stenti** (tipi, çapı, yeri — ETT ile stent yerinden oynatılmamalı!), malignite/radyoterapi veya bağ dokusu hastalığı (GPA, relapsing polikondrit).',
      ],
      diagnosticsAndLabs: [
        '**İnce Kesit Boyun + Toraks BT (3B/Rekonstrüksiyonlu — Altın Standart!):** Darlığın seviyesi, vokal kord ve karinaya uzaklığı, en dar lümen çapı (mm), uzunluğu, **trakea kesit alanı daralma yüzdesi**, **SVC / PA / kalp basısı** ve trakeoözofageal fistül mutlaka anestezi hekimince bizzat incelenir!',
        '**Akım-Hacim Halkası (SFT):** Stabil hastada ekstratorasik / intratorasik / sabit obstrüksiyon ayrımı sağlar (ancak akut stridorlu hastada zorlu manevra yaptırma — spazm/kollaps tetikler!).',
        '**Transtorasik EKO (Mediastinal Kitlede):** Sağ ventrikül çıkış yolu/PA basısı, kalp boşluk basısı ve perikardiyal efüzyonu dışla!',
        '**Hemogram, Koagülasyon (INR/aPTT/PLT) & Kan Grubu/Cross-Match:** Tümör debulking ve büyük damar komşuluğunda masif hemoptizi riski için hazır tut!',
      ],
      optimizationAndConsults: [
        '**Multidisipliner “Hava Yolu Zaman Aşımı (Airway Time-Out)”:** Anestezi + Girişimsel Pulmonoloji / Göğüs Cerrahisi / KBB + (Güvensiz grupta) **KVC / Perfüzyonist (ECMO)** pre-op Plan A–B–C–D’yi yazılı netleştirir!',
        '**Mevcut Trakeobronşiyal Stent Kontrolü:** Stentli hasta başka bir cerrahiye giriyorsa ETT’nin stenti ezmemesi/kaydırmaması için **LMA** (mümkünse) veya **FOB kılavuzluğunda stent proksimaline/içine nazik yerleşim** planlanır!',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '**Tanısal Biyopsi / Ekstremite Cerrahisi:** “Güvensiz” mediastinal kitle veya ağır CAO’da **lokal / rejyonal anestezi (oturur pozisyonda)** her zaman 1. tercihtir!',
        '**Rijit Bronkoskopi & Girişimsel CAO (CHEST 2025):** **Genel Anestezi + TIVA (Propofol + Remifentanil)** altın standarttır; açık/kaçaklı devrede sabit derinlik ve hızlı uyanma sağlar.',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörizasyonu + **invaziv arter kanülasyonu (uyanık, indüksiyon ÖNCESİ — “Güvensiz” CAO/mediastinal kitle ve tüm majör girişimlerde!)** + işlenmiş EEG (**BIS/SedLine — TIVA’da uyanıklık önleme!**) + **kantitatif TOF**.',
        '**SVC Sendromu Varsa:** Geniş çaplı IV’ler mutlaka **ALT EKSTREMİTELERE**; “Güvensiz” hastada indüksiyon öncesi **femoral arter + ven kanülasyonu (veya kılavuz tel hazırlığı)** uyanık ve lokal anesteziyle yapılır!',
        '**Transkütan CO₂ (TcCO₂) veya Seri AKG:** Rijit bronkoskopi / jet ventilasyonda `EtCO₂` güvenilmezdir — ağır hiperkapniyi (`PaCO₂ > 70–80`) yakalamak için seri AKG şarttır!',
      ],
      airwayManagement: [
        '**Tam Ekipman Masası:** İnce çaplı **MLT (4,5–5,0–5,5–6,0 mm)**, videolaringoskop, **ince pediatrik + erişkin FOB**, farklı boyutlarda **rijit bronkoskoplar** (göğüs cerrahisi/pulmonoloji hazır!), **LMA**, **Airway Exchange Kateteri (AEC)** ve proksimal darlıkta **cerrahi trakeostomi seti**.',
        '**Uyanık Fiberoptik Entübasyon (AFOI):** Kritik üst/mid trakeal darlıkta topikal Lidokain + Deksmedetomidin ile hastanın spontan solunumu korunarak darlık görülür; **FOB ile darlık zorlanmaz**, uygun ince ETT görerek yerleştirilir (tümörlü/kanamalı darlıkta kör geçiş ✕!).',
        '**Lazer / APC / Elektrokoter Yangın Güvenliği:** Cerrahla sesli teyit → **`FiO₂ < %40` (≤ %30 ideal) + `N₂O` SIFIR + 60 sn yıkama** → atış izni! Lazer-uyumlu ETT (veya metal rijit bronkoskop), kafın **metilen mavili salinle** şişirilmesi ve masada **50 mL steril salin şırıngası** hazır!',
      ],
      inductionAndMaintenance: [
        'Baş yükseltilmiş / hastanın **rahat ettiği pozisyonda** tam preoksijenasyon (HFNC/THRIVE yüksek riskli apnede faydalıdır — ancak **termal ablasyon varsa yangın nedeniyle THRIVE/yüksek `FiO₂` kapatılır!**).',
        'TIVA (**Propofol + Remifentanil**) ile pürüzsüz derinlik; **IV Deksametazon 8–10 mg** (mukoza ödemi profilaksisi) ve **Glikopirolat** (gerekirse sekresyon kontrolü).',
      ],
      ventilationFluidPosition: [
        '**Rijit Bronkoskopide Ventilasyon Seçenekleri:** (1) Yan porttan **intermitan pozitif basınçlı ventilasyon (IPPV)** (yüksek taze gaz akımı gerekir), (2) **Kontrollü HFJV / Manuel Jet** (yalnızca açık ekspiratuar çıkış yolu doğrulandığında!), (3) Spontan-asiste ventilasyon (uygun vakada), (4) **VV/VA-ECMO** (kritik total/karinal obstrüksiyonda tam apneik ve kansız cerrahi alan!).',
        '**Hava Hapsi & Oto-PEEP Takibi:** Dar lümen ekspiryumu uzatır → **düşük solunum hızı (`8–12 /dk`)**, **uzun ekspiryum (`I:E 1:3`)** ve jet ventilasyonda her atımda göğüs kafesinin tamamen indiğinden emin ol!',
        '**Sıvı Yönetimi:** Övolemik/hafif kısıtlı denge (aşırı sıvı hava yolu/laringeal ödemi ağırlaştırır!); mediastinal kitlede venöz dönüşü korumak için **hipovolemiden kaçın**!',
      ],
      emergenceAndExtubation: [
        'Tam uyanıklık, **kantitatif `TOFR ≥ 0,95` (Sugammadeks)**, normotermi, kabul edilebilir `PaCO₂` ve **kanama/pıhtı temizliği** (ekstübasyon öncesi bronkoskopik son kontrol!).',
        'Darlık rezidüel veya enstrümante edildiyse: **Kaf kaçak testi (cuff-leak)** yap; sınırda olguda **Airway Exchange Kateteri (AEC)** ile ekstübe et veya **entübe halde YBÜ’ye** çıkar (24–48 sa steroid + ödem gerilemesi sonrası kontrollü ekstübasyon)!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Tüm semptomatik CAO ve rijit bronkoskopi/stent hastaları **yarı oturur (`45°`) pozisyonda**, **yüksek akımlı nemlendirilmiş O₂**, sürekli `SpO₂` ve yakın **stridor / solunum iş yükü / hemoptizi** takibiyle derlenme veya **HDU/YBÜ**’de izlenir.',
        'Ekstübasyon sonrası gelişen stridorda: **Nebülize Adrenalin (1–5 mg L-adrenalin) + IV Deksametazon + Heliox (%70:30)** köprü olarak başlanır ve **re-entübasyon / rijit bronkoskopi ekibi** derhal haberdar edilir!',
      ],
      analgesiaStrategy: [
        'Solunum dürtüsünü baskılamayan **opioid-koruyucu analjezi** (Parasetamol ± NSAİİ [kanama riski yoksa!]); sedatif ve uzun etkili opioidlerden kaçın (hafif hipoventilasyon bile dar hava yolunda CO₂ narkozu yapar!).',
      ],
      delayedComplicationsAndResumeMeds: [
        '**Gecikmiş Komplikasyonlar:** **2–6 saat içinde pik yapan post-enstrümantasyon ödemi**, **stent migrasyonu veya mukus tıkacı** (mutlaka düzenli **nemlendirme / nebülize salin**!), **gecikmiş hemoptizi**, **pnömotoraks / pnömomediastinum** (özellikle jet ventilasyon veya balon dilatasyon sonrası — mutlaka post-op akciğer grafisi!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'flow-volume-and-level',
      title: 'Hızlı Yatak Başı Matris: Obstrüksiyon Seviyesi · Akım-Hacim Halkası · Kurtarma Stratejisi',
      badge: 'Fizyoloji & Strateji',
      tone: 'indigo',
      items: [
        '**Değişken Ekstratorasik (Vokal Kord / Supraglottik / Üst Trakeomalazi):** **İnspiratuar stridor** + SFT’de **inspiratuar plato** (`FIF50 < FEF50`). **Kurtarma:** Videolaringoskopi / uyanık AFOI / ince MLT / **FONA (krikotiroidotomi veya uyanık trakeostomi darlığı AŞAR!)**.',
        '**Sabit (Fixed) Darlık (Post-Entübasyon Trakeal Stenoz / Çepeçevre Tümör / Guatr):** **Bifazik stridor** + SFT’de **çift taraflı kutu (box) platosu**. **Kurtarma:** Proksimalse ince MLT/trakeostomi; distalse **rijit bronkoskopi + dilatasyon/stent** (asla büyük ETT zorlama!).',
        '**Değişken İntratorasik & Ekstrinsik Mediastinal Bası (Distal Trakea / Karina / Anterior Mediastinal Kitle / TBM):** **Ekspiratuar wheezing/dispne** (astımla karışır!) + **ortopne** + SFT’de **ekspiratuar plato** (`FEF50 < FIF50`). **Kurtarma:** FONA İŞE YARAMAZ! **Kurtarma pozisyonu (lateral/prone)** + **rijit bronkoskopi** + “Güvensiz” grupta **pre-indüksiyon VV/VA-ECMO**!',
      ],
      note: '“Erişkin yeni başlangıçlı, bronkodilatöre yanıtsız astım” + yakın dönem YBÜ/entübasyon öyküsü = aksi ispat edilene kadar **Post-Entübasyon Trakeal Stenoz**dur!',
    },
    {
      id: 'airway-fire-and-ecmo',
      title: 'İki Hayati Özel Protokol: Lazer/APC Hava Yolu Yangını & Pre-İndüksiyon ECMO Endikasyonları',
      badge: 'CHEST 2025 & Kriz',
      tone: 'rose',
      items: [
        '**Hava Yolu Yangını (Airway Fire) Anında 4 Adım:** (1) **Termal enerjiyi ve TÜM taze gaz akımını (`O₂`/`N₂O`) derhal kes** (devreyi ayır!), (2) **Yanan ETT’yi hemen çıkar** (rijit bronkoskop metal olduğundan yanmaz ama doku/stent yanabilir!), (3) Hava yoluna **steril salin** dökerek alevi söndür, (4) Maske/hava ile yeniden ventile et, **rijit/FOB bronkoskopi ile hasarı ve kalan parçaları değerlendir**, yeniden entübe et + steroid + YBÜ!',
        '**Pre-İndüksiyon Uyanık VV-ECMO vs VA-ECMO Kararı:** **(a) İzole Kritik Hava Yolu Tıkanıklığı** (distal trakeal/karinal %80–99 darlık, kardiyovasküler bası yok) → **VV-ECMO** (tam gaz değişimi, apneik/kansız rijit bronkoskopi!). **(b) Anterior Mediastinal Kitle + PA / Kalp / SVC Basısı (hemodinamik kollaps riski!)** → **VA-ECMO** (hem oksijenasyon hem dolaşım desteği!). Kanülasyon **indüksiyon ÖNCESİ, uyanık, lokal anestezi altında** yapılmalıdır — arrest sonrası acil ECMO kurulumu çok geç kalır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İndüksiyon Sonrası Ani Total Hava Yolu Kollapsı (Distal CICO) veya Mediastinal Kardiyovasküler Kollaps',
    subtitle:
      'Santral hava yolu obstrüksiyonunda ventilasyonun tamamen kaybolması, bronşiyal tıkanma veya büyük damar basısına bağlı ani şok/arrest',
    triggers: [
      '“Güvensiz” anterior mediastinal kitlede sırtüstü indüksiyon ve/veya kas gevşetici uygulanması',
      'Kırılgan endobronşiyal tümörden kanama/pıhtı veya darlık içi mukus tıkacı',
      'Jet ventilasyon sırasında çıkış yolu tıkanmasına bağlı ani tansiyon pnömotoraks',
      'Lazer/APC sırasında `FiO₂ ≥ %40` ile gelişen hava yolu yangını',
    ],
    recognition: [
      'Maske/ETT ile **ventile edememe (`Ppeak` tavan, `EtCO₂` sıfır, göğüs kalkmıyor)** ve saniyeler içinde derinleşen desatürasyon!',
      'Eşzamanlı **refrakter hipotansiyon / nabızsız elektriksel aktivite (PEA)** → PA/kalp/SVC basısı veya tansiyon pnömotoraks!',
    ],
    immediateSteps: [
      '1. **YARDIM ÇAĞIR + %100 O₂ + RİJİT BRONKOSKOPİST / KVC ACİL BAŞA!**',
      '2. **POZİSYON DEĞİŞTİR (KURTARMA POZİSYONU — SANİYELER İÇİNDE!):** Anterior mediastinal kitle şüphesinde hastayı **derhal pre-op belirlenen kurtarma pozisyonuna (lateral dekübit veya yarı-prone / oturur)** çevir — tümörün trakea ve PA üzerindeki yerçekimi basısını anında kaldırır!',
      '3. **DARLIĞI MEKANİK OLARAK AŞ:** (a) Proksimal darlıksa **ince ETT (`4,5–5,5 mm`) veya acil FONA/trakeostomi**; (b) **Distal trakeal / mediastinal basıysa RİJİT BRONKOSKOP** ile darlığı geçip distalden ventile et (veya ETT’yi FOB ile darlığın ötesine / tek ana bronşa ilerlet)!',
      '4. **KAS GEVŞETİCİYİ DERHAL GERİ DÖNDÜR & PNÖMOTORAKSI DIŞLA:** Roküronyum verildiyse **Sugammadeks 16 mg/kg IV** ile anında döndür; jet ventilasyon/yüksek basınç sonrasıysa **bilateral tansiyon pnömotoraks** için acil dekompresyon yap!',
      '5. **HEMODİNAMİK KOLLAPS / REFRAKTER HİPOKSEMİ → ACİL VA/VV-ECMO & STERNAL ELEVASYON:** Büyük damar basısında alt ekstremiteden hızlı sıvı + vazopresör (**Epinefrin/Norepinefrin**), cerrahın **sternumu kaldırması** (sternotomi/ekartör) ve hazır hatlardan **VA-ECMO / CPB** başlatılması!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-obstruction',
    portalEmergencyLabel: 'Acil Protokol: Hava Yolu Obstrüksiyonu & Hava Yolu Krizi',
  },
  quickChecklist: [
    'İnce kesit boyun/toraks BT bizzat incelendi mi? (**Darlık seviyesi, en dar çap [mm], uzunluk, trakea alanı < %50, PA/SVC basısı**)',
    'Kurtarma stratejisi seviyeye göre net mi? (**Proksimal: FONA/trakeostomi · Distal/Mediastinal: Rijit bronkoskop + kurtarma pozisyonu + ECMO**)',
    '“Güvensiz” anterior mediastinal kitlede **kurtarma pozisyonu**, **alt ekstremite IV’leri** ve **uyanık femoral ECMO hazırlığı** tamam mı?',
    'Masada **ince MLT (`4,5–6,0 mm`)**, videolaringoskop, **FOB**, **rijit bronkoskop**, **AEC** ve (gerekirse) **Heliox** hazır mı?',
    'Rijit bronkoskopide **TIVA (Propofol + Remifentanil)** + **BIS** + seri AKG planlandı mı?',
    'Termal ablasyon (Lazer/APC/Koter) varsa **`FiO₂ < %40` + `N₂O` ✕ + 60 sn yıkama + steril salin** yangın protokolü teyit edildi mi?',
    'Ekstübasyon için **IV Deksametazon 8–10 mg**, **Sugammadeks (`TOFR ≥ 0,95`)**, **kaf kaçak testi** ve **nebülize Adrenalin + YBÜ** hazır mı?',
  ],
  contextualLinks: [
    {
      label: 'Acil: Hava Yolu Obstrüksiyonu',
      href: '#arac=emergencies&sub=airway-obstruction',
      badge: 'Acil',
    },
    {
      label: 'Mediastinal Kitleler (Ön Mediasten Sendromu · AMMS)',
      href: '#arac=comorbidities&sub=mediastinal-masses',
      badge: 'Komorbidite',
    },
    {
      label: 'Acil: Hava Yolu Krizi (CICO)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil',
    },
    {
      label: 'Acil: Hava Yolu Yangını (Airway Fire)',
      href: '#arac=emergencies&sub=airway-fire',
      badge: 'Acil',
    },
    {
      label: 'Acil: Tansiyon Pnömotoraks (Jet Barotravma)',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil',
    },
    {
      label: 'Zor Hava Yolu Algoritması (DAS)',
      href: '#arac=infographics&sub=difficult-airway-das',
      badge: 'İnfografik',
    },
    {
      label: 'Propofol (Rijit Bronkoskopi TIVA)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Deksmedetomidin (Uyanık AFOI)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Ketamin (Spontan Solunum Koruma)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks (16 mg/kg Acil Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Deksametazon (Hava Yolu Ödemi)',
      href: '#tedavi=dexamethasone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Mahmood K, Frazer-Green L, Gonzalez AV, et al. Management of Central Airway Obstruction: An American College of Chest Physicians Clinical Practice Guideline. Chest. 2025;167(1):283-295.',
      type: 'guideline',
      note: 'CHEST 2025 CAO kılavuzu — semptomatik malign/benign CAO’da genel anestezi altında rijit bronkoskopi, multimodal debulking/ablasyon/dilatasyon ve stentleme önerileri.',
    },
    {
      citation:
        'Murgu SD, Egressy K, Laxmanan B, et al. Central Airway Obstruction: Benign Strictures, Tracheobronchomalacia, and Malignancy-related Obstruction. Chest. 2016;150(2):426-441.',
      type: 'guideline',
      note: 'Benign stenoz, trakeobronkomalazi (TBM/EDAC) ve malign CAO patofizyolojisi, akım-hacim halkası ve girişimsel yönetimi.',
    },
    {
      citation:
        'Blank RS, de Souza DG. Anesthetic management of patients with an anterior mediastinal mass: continuing professional development. Can J Anaesth. 2011;58(9):853-867.',
      type: 'guideline',
      note: 'Anterior mediastinal kitlelerde Safe / Uncertain / Unsafe risk sınıflaması, kurtarma pozisyonu, alt ekstremite IV ve pre-indüksiyon ECMO yaklaşımı.',
    },
    {
      citation:
        'Myer CM 3rd, O’Connor DM, Cotton RT. Proposed grading system for subglottic stenosis based on endotracheal tube sizes. Ann Otol Rhinol Laryngol. 1994;103(4 Pt 1):319-323.',
      type: 'guideline',
      note: 'Subglottik ve laringotrakeal darlıklarda standart Myer-Cotton Evre I–IV (%50 / %70 / %99 / %100) sınıflaması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th ed. Philadelphia: Elsevier; 2022. Chapter: Respiratory Disease — Central Airway Obstruction & Mediastinal Masses.',
      type: 'textbook',
      note: 'Santral hava yolu obstrüksiyonu akım fiziği (Poiseuille/Heliox), akım-hacim halkaları ve perioperatif hava yolu yönetimi.',
    },
    {
      citation:
        'Gropper MA, Cohen NH, Eriksson LI, Fleisher LA, Leslie K, Wiener-Kronish JP. Miller’s Anesthesia, 9th ed. Philadelphia: Elsevier; 2020. Anesthesia for Thoracic Surgery & Airway Management.',
      type: 'textbook',
      note: 'Rijit bronkoskopi TIVA, jet ventilasyon barotravma güvenliği, lazer hava yolu yangını ve ECMO köprülemesi.',
    },
  ],
};
