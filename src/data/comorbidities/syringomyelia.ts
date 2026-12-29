import { ComorbidityDefinition } from '../../types/comorbidities';

export const syringomyelia: ComorbidityDefinition = {
  id: 'syringomyelia',
  name: 'Siringomiyeli ve Siringobulbi (Sirinks BOS Basıncı, Siringobulbi Stridor / Otonomi, Pelerin Duyu Kaybı & Sch Yasağı)',
  englishName:
    'Syringomyelia and Syringobulbia (ORPHA:3280) — CSF Pressure / Valsalva Syrinx Expansion Ban, Syringobulbia (Vocal Cord Paresis, Silent Aspiration, Central Apnea & Autonomic Instability), Neuraxial / Spinal Herniation Risk, Succinylcholine Hyperkalemia Ban & Cape-Like Thermal Burn / Charcot Joint Protection',
  shortCode: 'Siringomiyeli & Siringobulbi',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['solunum', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:3280',
  aliases: [
    'Siringomiyeli',
    'Syringomyelia',
    'Siringobulbi',
    'Syringobulbia',
    'Sirinks',
    'Syrinx',
    'Hidromiyeli',
    'Hydromyelia',
    'Pelerin Duyu Kaybı',
    'ORPHA:3280',
  ],
  tags: [
    { label: 'Öksürme / Ikınma / Valsalva / Yüksek PEEP ✕ → BOS Basınç Sıçraması Sirinksi Genişletir & Nörolojik Kötüleşme Yapar!', tone: 'rose' },
    { label: 'Siringobulbi = Vokal Kord Parezisi (Stridor!), Sessiz Aspirasyon, Santral Apne & Otonomik Bradikardi / Hipotansiyon!', tone: 'amber' },
    { label: 'Spinal BOS Kaçağı = Tonsiller Herniasyon / Sirinks Genişlemesi Riski → Preop MRG Şart (Gebelikte Ikınma ✕!)', tone: 'indigo' },
    { label: 'Denervasyonda Süksinilkolin MUTLAK ✕ · Pelerin Ağrı-Isı Kaybı (Termal Yanık!) · Charcot Eklemi · ORPHA:3280 · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Orphanet (ORPHA:3280) · Stoelting’s 8e · Chestnut’s Obstetric Anesthesia · ASRA',
  summary:
    'Siringomiyeli (ORPHA:3280), omurilik parankimi veya santral kanal içinde BOS benzeri sıvı dolu kavitelerin (sirinks) oluşmasıyla seyreden nadir bir medüller hastalıktır; konjenital/Chiari Tip I ilişkili (%50–70), posttravmatik, intramedüller tümör veya araknoidit kaynaklı (sekonder) ya da idiyopatik olabilir. Kavitenin beyin sapına (medulla oblongata) uzanması SİRİNGOBULBİ adını alır ve perioperatif riski dramatik biçimde artırır. Non-nöroşirürjikal cerrahi veya doğuma gelen hastada altı kritik anestezi ilkesi akut nörolojik yıkımı ve hava yolu/otonomik krizleri önler: (1) BOS basınç sıçraması & sirinks genişlemesi yasağı: Öksürme, ıkınma, Valsalva manevrası, yüzeyel entübasyon/ekstübasyon, yüksek PEEP, Trendelenburg ve doğumda 2. evre ıkınma epidural venöz pleksusu şişirerek BOS’u sirinkse pompalar → derin/yumuşak entübasyon ve ekstübasyon (IV Lidokain/Remifentanil!), nötr boyun ve minimal PEEP şarttır; (2) Siringobulbi (beyin sapı tutulumu): Alt kraniyal sinir (CN IX, X, XII) ve beyin sapı otonomik çekirdek hasarı → tek/çift taraflı vokal kord parezisi (ekstübasyon sonrası stridor!), zayıf öğürme/sessiz aspirasyon, santral uyku apnesi/opioid aşırı duyarlılığı ve otonomik labilite (ani bradikardi, taşiaritmi, indüksiyon hipotansiyonu!); (3) Nöroaksiyel & obstetrik karar: Özellikle Chiari I eşlik eden veya geniş servikotorasik sirinkste SPİNAL anestezi veya kazara dural ponksiyon subaraknoid basıncı ani düşürerek tonsiller herniasyon ve sirinks genişlemesi yapabilir → güncel beyin+spinal MRG olmadan nöroaksiyel ✕; aktif KİB/siringobulbi varsa genel anestezi, seçilmiş stabil olgularda dural ponksiyondan kaçınarak yavaş titre epidural + ıkınmasız destekli doğum; (4) Kas atrofisi / ön boynuz denervasyonunda SÜKSİNİLKOLİN hiperkalemi riskiyle MUTLAK ✕ (non-depolarizanlara artmış duyarlılık için düşük doz Rokuronyum + sağlam kastan kantitatif TOF + Sugammadeks!); (5) Pelerin tarzı dissosiye duyu kaybı (ağrı ve ısı kaybı, dokunma korunmuş!): Isıtıcı battaniye veya koter plağı fark edilmeyen ciddi termal yanık oluşturur, nöropatik Charcot eklemleri (omuz/dirsek) ve kifoskolyozda nazik pozisyonlama gerekir; (6) Hemodinamik stabilite (MAP ±%15, hipertansif pik ve derin hipotansiyon ✕!).',
  redFlagBanner: {
    title: 'SİRİNGOMİYELİ & SİRİNGOBULBİDE (ORPHA:3280) 5 MUTLAK ANESTEZİ TUZAĞI — BOS BASINÇ SIÇRAMASI (ÖKSÜRÜK/VALSALVA!), SİRİNGOBULBİ STRİDOR & OTONOMİK ARREST, SPİNAL DURAL PONKSİYON HERNİASYONU, SÜKSİNİLKOLİN VE PELERİN TERMAL YANIK',
    message:
      '1) ÖKSÜRME, IKINMA, VALSALVA & YÜKSEK PEEP ✕: BOS BASINÇ SIÇRAMALARI SİRİNKSİ GENİŞLETİP AKUT PARAPLEJİ / BEYİN SAPI BASISI YAPAR → DERİN VE YUMUŞAK ENTÜBASYON / EKSTÜBASYON (IV LİDOKAİN / REMİFENTANİL!), NÖTR BOYUN VE MİNİMAL PEEP! 2) SİRİNGOBULBİ (BEYİN SAPI UZANIMI): VOKAL KORD PAREZİSİ (EKSTÜBASYON SONRASI STRİDOR!), SESSİZ ASPİRASYON, SANTRAL APNE (OPİOİD DUYARLILIĞI!) VE ANİ OTONOMİK BRADİKARDİ / HİPOTANSİYON! 3) SPİNAL ANESTEZİ & KAZARA DURAL PONKSİYON RİSKİ: ÖZELLİKLE CHİARİ I EŞLİK EDEN VEYA GENİŞ SİRİNKSTE BOS KAÇAĞI TONSİLLER HERNİASYON VE SİRİNKS GENİŞLEMESİ YAPAR → GÜNCEL MRG ŞART! 4) ÖN BOYNUZ DENERVASYONU / KAS ATROFİSİNDE SÜKSİNİLKOLİN MUTLAK ✕ (ROKURONYUM + KANTİTATİF TOF + SUGAMMADEKS!) 5) PELERİN TARZI AĞRI-ISI KAYBI: ISITICI BATTANİYE & KOTERDE AĞRISIZ TERMAL YANIK VE CHARCOT EKLEMİ KORUMASI!',
  },
  cockpitHighlights: [
    {
      label: 'Sirinks & BOS Basıncı',
      value: 'Öksürük / Valsalva / PEEP ✕!',
      detail: 'İntratorasik/KİB sıçraması sirinksi genişletir! Yumuşak entübasyon/ekstübasyon (Lidokain/Remifentanil), nötr boyun, ıkınma ✕.',
      tone: 'rose',
    },
    {
      label: 'Siringobulbi (Beyin Sapı!)',
      value: 'Stridor · Aspirasyon · Otonomi',
      detail: 'CN IX–XII tutulumu: vokal kord parezisi, sessiz aspirasyon, santral apne/opioid duyarlılığı ve ani bradikardi/hipotansiyon!',
      tone: 'amber',
    },
    {
      label: 'Nöroaksiyel & Gebelik',
      value: 'Spinal / Dural Ponksiyon !',
      detail: 'Chiari I / KİB / geniş sirinkste spinal BOS kaçağı herniasyon yapar → MRG şart! Doğumda 2. evre ıkınma ✕ (epidural veya GA).',
      tone: 'indigo',
    },
    {
      label: 'NMB & Pelerin Duyu Kaybı',
      value: 'Sch ✕ · TOF · Yanık Koruması',
      detail: 'Atrofi/denervasyonda Süksinilkolin ✕ (non-depolarizan duyarlılığı!). Ağrı-ısı kaybı → sıcak battaniye yanığı & Charcot eklemi!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Sirinks Dinamiği & BOS Basınç Gradyanı: Kraniyoservikal bileşkedeki (Chiari Tip I) veya spinal subaraknoid aralıktaki (travma, araknoidit, tümör) BOS akım tıkanıklığı, öksürme/ıkınma/Valsalva gibi venöz basınç artışlarında BOS’u perivasküler/santral kanala doğru pompalayarak intramedüller kistin (sirinks) genişlemesine ve çevre nöronal traktusların ezilmesine yol açar.',
    'Klasik Dissosiye “Pelerin Tarzı” Duyu Kaybı & Ön Boynuz Hasarı: Santral kavitasyon önce ön beyaz komissürde çaprazlaşan spinotalamik lifleri hasarlar → omuzlar, üst göğüs ve kollarda ağrı ve ısı duyusu kaybolurken arka kordon (dokunma, propriyosepsiyon) korunur! Kavite genişledikçe ön boynuz motor nöronları (ellerde/kollarda atrofi ve fasikülasyon → Süksinilkolin hiperkalemisi & NMB duyarlılığı!), kortikospinal yol (bacaklarda spastisite!), intermediolateral sempatik kolon (Horner sendromu, otonomik labilite, hiperhidroz!) ve eklem duyusu (ağrısız Charcot omuz/dirsek eklemi!) etkilenir.',
    'Siringobulbi (Medulla Oblongata & Alt Kraniyal Sinir Tutulumu): Kavitenin beyin sapına uzanmasıyla CN IX, X, XI, XII çekirdekleri ve solunum/kardiyovasküler merkezler etkilenir → vokal kord parezisi, ses kısıklığı, yutma güçlüğü/sessiz aspirasyon, nistagmus, santral uyku apnesi, hipertansif/hipotansif dalgalanmalar ve ani bradikardi/aritmi!',
    'Kifoskolyoz & Restriktif Akciğer Mekaniği: Özellikle çocukluk/gençlik başlangıçlı servikotorasik sirinkste ilerleyici kifoskolyoz ve interkostal/diyafram güçsüzlüğü restriktif ventilasyon bozukluğu (FVC ↓) ve zayıf öksürük oluşturur.',
  ],
  severityClassification: {
    title: 'Siringomiyeli Klinik Fenotipleri ve Perioperatif Risk Triyajı',
    rows: [
      {
        stage: 'Fenotip 1 — İzole / Küçük Stabil Siringomiyeli (Chiari I Yok · Bulber Bulgu Yok · Minimal Atrofi)',
        criteria:
          'Rastlantısal veya stabil küçük torasik/servikal sirinks, KİB artışı yok, yutma/ses/solunum normal.',
        anestheticImplication:
          'BOS basınç sıçramasından (öksürük/Valsalva/yüksek PEEP) kaçınma, nötr boyun, pelerin termal yanık koruması ve bazal nörolojik kayıtla güvenle yönetilir.',
      },
      {
        stage: 'Fenotip 2 — Chiari Tip I İlişkili veya Geniş Servikotorasik Siringomiyeli (± Kifoskolyoz)',
        criteria:
          'Foramen magnumda tonsiller herniasyon + geniş sirinks, üst ekstremite atrofisi/pelerin duyu kaybı, spastisite, ilerleyici kifoskolyoz.',
        anestheticImplication:
          'SPİNAL BOS KAÇAĞI RİSKİ (herniasyon!) → nöroaksiyel öncesi güncel MRG şart! Süksinilkolin ✕, kantitatif TOF, SFT/FVC kontrolü, nötr boyun + video laringoskopi!',
      },
      {
        stage: 'Fenotip 3 — Siringobulbi (Beyin Sapı Uzanımı — EN YÜKSEK RİSK!)',
        criteria:
          'Ses kısıklığı, vokal kord parezisi, disfaji/aspirasyon, santral uyku apnesi, nistagmus, ortostatik hipotansiyon veya ani bradikardi.',
        anestheticImplication:
          'ASPİRASYON & EKSTÜBASYON STRİDORU RİSKİ! Rokuronyum RSI (Sch ✕!), otonomi için invaziv arter + Atropin/Noradrenalin hazır, opioid-sparing analjezi, tam uyanık ekstübasyon ve zorunlu HDU/YBÜ!',
      },
      {
        stage: 'Fenotip 4 — Gebelik & Doğumda Siringomiyeli (Ikınma / Valsalva Yasağı!)',
        criteria:
          'Gebede bilinen siringomiyeli (± Chiari I); 2. evre doğum ıkınmasının sirinks basıncını tehlikeli biçimde yükseltme riski.',
        anestheticImplication:
          'Güncel MRG + Nöroşirürji görüşü! KİB/Chiari yoksa dural ponksiyondan kaçınarak yavaş titre epidural + ıkınmasız destekli doğum; aktif KİB/siringobulbide genel anesteziyle sezaryen!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1 Numaralı Kural — BOS Basınç Sıçramasını Önle (Öksürme, Ikınma, Valsalva & Yüksek PEEP ✕!)',
      content:
        'Öksürme, ıkınma, kusma, Trendelenburg pozisyonu ve yüksek intratorasik basınç (PEEP) epidural venöz basıncı yükseltip BOS’u sirinks içine zorlayarak akut nörolojik kötüleşme ve beyin sapı basısı yapar! Entübasyon ve ekstübasyonda IV Lidokain (1,5 mg/kg) / Remifentanil ile tam refleks baskılama, güçlü POBK profilaksisi (kusma ✕!), nötr boyun pozisyonu (aşırı ekstansiyon/fleksiyon ✕!), minimal gerekli PEEP ve normokapni (PaCO₂ 35–40 mmHg) sağlanır!',
    },
    {
      number: 2,
      title: 'Siringobulbi (Beyin Sapı) Koruması — Vokal Kord Parezisi, Sessiz Aspirasyon, Santral Apne & Otonomi!',
      content:
        'Siringobulbi varlığında alt kraniyal sinir tutulumu sessiz aspirasyona ve ekstübasyon sonrası ani vokal kord stridoruna yol açar → preop ses/yutma (gerekirse KBB laringoskopi!) ve uyku apnesi sorgulanır; indüksiyonda aspirasyon koruması (Rokuronyum RSI — Sch ✕!), opioid-sparing analjezi (santral apne!) ve otonomik bradikardi/hipotansiyona karşı invaziv arter + çekili Atropin/Noradrenalin hazır bulundurulur!',
    },
    {
      number: 3,
      title: 'Nöroaksiyel & Obstetrik Karar (Spinal BOS Kaçağı = Tonsiller Herniasyon / Sirinks Genişlemesi!)',
      content:
        'Chiari Tip I eşlik eden, KİB artışı bulunan veya geniş servikotorasik sirinksli hastada SPİNAL anestezi veya kazara dural ponksiyon aşağı doğru kraniyospinal basınç gradyanı oluşturarak ani tonsiller herniasyon ve sirinks dekompansasyonu yapabilir! Güncel beyin+spinal MRG olmadan nöroaksiyel uygulanmaz. Doğumda 2. evre ıkınma (Valsalva!) yasaklanır → KİB/Chiari dışlanmış seçilmiş olguda dural ponksiyonsuz yavaş titre düşük hacimli epidural + destekli doğum, yüksek riskli/siringobulbili olguda genel anesteziyle sezaryen seçilir!',
    },
    {
      number: 4,
      title: 'Kas Atrofisi / Denervasyonda Süksinilkolin MUTLAK ✕ — Non-Depolarizan Aşırı Duyarlılığı (TOF!)',
      content:
        'Ön boynuz motor nöron hasarı, el/kol atrofisi veya bacak spastisitesi olan siringomiyeli hastasında SÜKSİNİLKOLİN ekstrasinaptik AChR up-regülasyonuyla ölümcül hiperkalemik arrest riski taşır (MUTLAK ✕)! Ayrıca non-depolarizan kas gevşeticilere artmış duyarlılık ve uzamış blok sıktır → düşük doz Rokuronyum en az etkilenen kastan KANTİTATİF TOF ile titre edilip Sugammadeks ile TOF ≥ 0,95’e döndürülür!',
    },
    {
      number: 5,
      title: 'Pelerin Tarzı Ağrı-Isı Kaybı (Termal Yanık!) & Charcot Eklemi / Kifoskolyoz Pozisyon Koruması',
      content:
        'Üst gövde, omuzlar ve kollardaki ağrı-ısı duyusu kaybı nedeniyle zorlamalı sıcak hava battaniyesi, ısıtma yastığı veya koter dönüş plağı hastanın fark edemediği derin TERMAL YANIKLARA yol açabilir → sürekli çekirdek ısı probu ve düşük-orta ısıtıcı ayarı kullanılır, cilt sık kontrol edilir! Nöropatik Charcot omuz/dirsek eklemlerinde zorlayıcı abduksiyon/traksiyondan kaçınılır; ağır kifoskolyozda restriktif solunum desteklenir.',
    },
    {
      number: 6,
      title: 'Hemodinamik Stabilite (Hipertansif Pik & Otonomik Hipotansiyon ✕) & Bazal Nörolojik Kayıt',
      content:
        'Şiddetli hipertansif pikler sirinks içi basıncı ve intrakraniyal kan akımını artırırken, otonomik disfonksiyon kaynaklı derin hipotansiyon ezilmiş omurilik parankiminde iskemi oluşturur → MAP bazalin ±%15’inde tutulur. Ameliyat öncesi tüm motor, duyusal, kraniyal sinir ve Horner bulguları eksiksiz yazılı belgelenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & Kord / Beyin Sapı Perfüzyonu (Otonomik Labilite!)',
      direction: 'avoid_swing',
      target: 'MAP Bazalin ±%15’i (Hipertansif Pik & Derin Hipotansiyon ✕!)',
      rationale: 'Hipertansif sıçramalar sirinks basıncını artırır; otonomik hipotansiyon ise omurilik iskemisi yapar.',
    },
    {
      parameter: 'BOS Basıncı, Ventilasyon & PEEP (Sirinks Genişleme Koruması!)',
      direction: 'stable',
      target: 'PaCO₂ 35–40 mmHg · Minimal PEEP (≤ 5 cmH₂O) · Öksürük / Ikınma / Trendelenburg ✕',
      rationale: 'Hiperkapni ve intratorasik/venöz basınç artışı BOS’u sirinks boşluğuna pompalar.',
    },
    {
      parameter: 'Nöromusküler Derlenme & Solunum (Siringobulbi / Kifoskolyoz)',
      direction: 'stable',
      target: 'Sağlam Kastan Kantitatif TOF ≥ 0,95 (Sugammadeks!) · SpO₂ ≥ %95',
      rationale: 'Non-depolarizan duyarlılığı + vokal kord/santral apne riski tam derlenmeyi zorunlu kılar.',
    },
    {
      parameter: 'Çekirdek Sıcaklık & Cilt Güvenliği (Pelerin Ağrı-Isı Kaybı!)',
      direction: 'stable',
      target: '36,2–37,0 °C (Aşırı Sıcak Battaniye / Koter Yanığı ✕!)',
      rationale: 'Ağrı-ısı duyusu olmayan omuz/kol cildi ısıtıcı temasından kolayca yanar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (Ön Boynuz Atrofisi, Kas Güçsüzlüğü veya Spastisitede!)',
        detail: 'Denervasyona bağlı ekstrasinaptik AChR artışı ani ölümcül hiperkalemik kardiyak arrest riski taşır!',
        alternative: 'Düşük doz Rokuronyum (kantitatif TOF!) + Sugammadeks',
      },
      {
        agent: 'Spinal Anestezi / Kazara Dural Ponksiyon (Chiari Tip I Eşlik Eden, KİB Artışı Olan veya Geniş Servikotorasik Sirinkste!)',
        detail: 'Ani subaraknoid BOS kaçağı kraniyospinal basınç gradyanıyla tonsiller herniasyon ve sirinks genişlemesi oluşturabilir!',
        alternative: 'Genel anestezi (Propofol TIVA + Remifentanil) veya MRG ile güvenli görülen olguda dural ponksiyonsuz yavaş titre epidural',
      },
      {
        agent: 'Yüksek Doz Uzun Etkili Opioidler & Benzodiazepinler (Siringobulbi / Santral Uyku Apnesi Varlığında!)',
        detail: 'Beyin sapı solunum merkezi baskılanmasıyla ani post-op apne ve sessiz aspirasyon tetikler!',
        alternative: 'Kısa etkili Remifentanil + Parasetamol + uygun olguda USG periferik sinir bloğu',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Rokuronyum / Vekuronyum / Sisatrakuryum)',
        detail: 'Ön boynuz denervasyonu ve kas atrofisi nedeniyle artmış duyarlılık ve uzamış blok görülebilir!',
        alternative: 'Düşük doz başlangıç + en az etkilenen ekstremiteden kantitatif TOF + Sugammadeks',
      },
      {
        agent: 'Epidural Enjeksiyon Hızı & Hacmi (Seçilmiş Siringomiyeli Olgularında)',
        detail: 'Hızlı yüksek hacimli epidural bolus subaraknoid/sirinks basıncını geçici olarak sıçratabilir!',
        alternative: 'Yavaş, küçük bölünmüş dozlarla titrasyon ve dural ponksiyondan kesin kaçınma (USG kılavuzluğu!)',
      },
      {
        agent: 'Yüksek PEEP, Trendelenburg & Aşırı Boyun Ekstansiyonu',
        detail: 'Epidural venöz basıncı ve kraniyoservikal basıyı artırarak sirinks/beyin sapı semptomlarını alevlendirir!',
        alternative: 'Baş hafif yukarıda (+15°), nötr boyun (video laringoskopi!), minimal PEEP',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA + Remifentanil + IV Lidokain + Rokuronyum / Sugammadeks',
        detail: 'KİB/sirinks basıncını düşürür, öksürüksüz yumuşak entübasyon/ekstübasyon ve güçlü POBK koruması sağlar.',
      },
      {
        agent: 'İkili POBK Profilaksisi (Ondansetron + Deksametazon)',
        detail: 'Post-op öğürme ve kusmanın yaratacağı tehlikeli BOS basınç sıçramasını önler.',
      },
      {
        agent: 'USG Kılavuzlu Periferik Sinir Blokları (Uygun Ekstremite Cerrahilerinde — Bazal Defisit Belgelenerek!)',
        detail: 'Nöroaksiyel BOS kaçağı ve genel anestezi/opioid solunum riskinden kaçınarak güvenli analjezi sunar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Nöropatik Ağrı İlaçları (Gabapentin / Pregabalin / Duloksetin) & Spastisite İlaçları (Baklofen)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM (BAKLOFEN ASLA KESİLMEZ · GABAPENTİNOİD SEDASYONUNA DİKKAT!)',
        timing: 'Sabah dozları alınır; siringobulbide gabapentinoid + opioid aditif solunum depresyonu izlenir',
        rationale: 'Rebound nöropatik ağrı ve Baklofen yoksunluğunu önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Hızla İlerleyen Siringobulbi (Yeni Stridor, Ağır Disfaji/Aspirasyon, Tekrarlayan Santral Apne) veya Tedavi Edilmemiş KİB Artışı / Hidrosefali',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — Acil Nöroşirürji (Kraniyoservikal Dekompresyon / Sirinks Şantı)',
      detail: 'Aktif beyin sapı basısı perioperatif solunum arresti ve ani ölüm riski taşır.',
    },
    {
      condition: 'Stabil Siringomiyeli (Güncel MRG Mevcut · Bazal Defisit Belgeli · Siringobulbi/Kifoskolyoz Planı Net)',
      decision: 'proceed',
      decisionLabel: 'BOS BASINÇ KORUMASI, SÜKSİNİLKOLİN YASAĞI, NÖTR BOYUN & TERMAL YANIK ÖNLEMLERİYLE DEVAM',
      detail: 'Yumuşak entübasyon/ekstübasyon ve hemodinamik stabiliteyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyoloji (Chiari I? travma? tümör? idiyopatik?), güncel beyin+spinal MRG (sirinks seviyesi, boyutu ve beyin sapı uzanımı = siringobulbi!), pelerin duyu kaybı, el/kol atrofisi, bacak spastisitesi, Horner sendromu, otonomik semptomlar, ses kısıklığı/stridor, yutma güçlüğü, uyku apnesi ve Charcot eklemleri/kifoskolyoz eksiksiz belgelenir.',
      ],
      diagnosticsAndLabs: [
        '12-derivasyon EKG (otonomik aritmi/bradikardi!), elektrolitler; kifoskolyoz veya siringobulbide akciğer grafisi, SFT (FVC/NIF) ve bazal AKG; ses kısıklığı/stridor varsa preop KBB fleksibl laringoskopi!',
      ],
      optimizationAndConsults: [
        'Gebe veya nöroaksiyel düşünülen hastada Nöroşirürji + Kadın Doğum ile güncel MRG üzerinden spinal/epidural vs genel anestezi ve 2. evre ıkınma yasağı önceden kararlaştırılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezide Propofol TIVA + Remifentanil (düşük KİB, güçlü POBK koruması, öksürüksüz derlenme!) ilk tercihtir; Süksinilkolin ✕. Nöroaksiyel ancak Chiari/KİB dışlanmış seçilmiş olgularda dural ponksiyonsuz yavaş titre epidural olarak değerlendirilir.',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG, sürekli çekirdek ısı probu (yanık koruması!), sağlam kastan kantitatif TOF; siringobulbi, otonomik labilite veya majör cerrahide invaziv arter hattı (hipertansif pik ve indüksiyon hipotansiyonuna anlık müdahale!).',
      ],
      airwayManagement: [
        'Nötr boyun pozisyonunda video laringoskopi (aşırı boyun ekstansiyonu ✕!), derin anestezi + IV Lidokain ile öksürüksüz entübasyon; siringobulbi aspirasyon riskinde Rokuronyum (1,2 mg/kg) RSI!',
      ],
      inductionAndMaintenance: [
        'Hipertansif laringoskopi yanıtı (Remifentanil/Esmolol/Lidokain) ve otonomik indüksiyon hipotansiyonu (övolemi + Noradrenalin/Fenilefrin) önlenir; ikili POBK profilaksisi (Ondansetron + Deksametazon) mutlaka verilir.',
      ],
      ventilationFluidPosition: [
        'Normokapni (PaCO₂ 35–40 mmHg), minimal PEEP (≤ 5 cmH₂O), baş +15° nötr; pelerin duyu kaybı bölgesinde aşırı sıcak hava battaniyesi/koter yanığından ve Charcot omuz/dirsek eklemlerinde zorlayıcı gerilimden kesinlikle kaçınılır!',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 doğrulanır; düşük doz Remifentanil/Lidokain ile öksürmesiz-ıkınmasız yumuşak ekstübasyon yapılır ve siringobulbide ekstübasyon sonrası stridor/vokal kord hareketi yakından izlenir!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Siringobulbi, ağır kifoskolyoz veya geniş servikal sirinksli hastalar HDU/YBÜ’de sürekli SpO₂/kapnografi (santral apne!), stridor, ritim ve seri nörolojik muayene altında izlenir.',
      ],
      analgesiaStrategy: [
        'Opioid-sparing multimodal analjezi (Parasetamol + USG periferik blok + minimal titre kısa etkili opioid) ve agresif POBK önleme (kusma = BOS basınç sıçraması!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Post-op yeni baş ağrısı, ense sertliği, artan güçsüzlük/uyuşma, yeni ses kısıklığı veya solunum güçlüğü = acil sirinks genişlemesi / tonsiller herniasyon alarmı kabul edilip ACİL BEYİN + SPİNAL MRG çekilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'syringomyelia-syringobulbia-and-obstetric-pearls',
      title: 'Siringobulbi Alarm Bulguları & Gebelik / Doğumda BOS Basınç Koruması',
      badge: 'Siringobulbi & Obstetrik',
      tone: 'indigo',
      items: [
        'Siringobulbi Kırmızı Bayrakları: Ses kısıklığı, burundan sıvı gelmesi/disfaji, zayıf öğürme refleksi, dilde atrofi/fasikülasyon (CN XII), nistagmus, gece apne/horlama ve açıklanamayan bradikardi/ortostatik hipotansiyon → bu hastada vokal kord parezisi, sessiz aspirasyon ve post-op santral apne yüksek olasılıklıdır!',
        'Gebelik & Doğum (Chestnut’s): Doğumun 2. evresindeki kuvvetli ıkınma (Valsalva!) BOS basıncını dramatik yükselterek sirinks genişlemesi ve akut nörolojik defisit yapabilir → ıkınma önlenir (erken epidural + enstrümantal destekli doğum veya elektif sezaryen). Chiari I eşlik ediyorsa SPİNAL anestezi ve kazara dural ponksiyondan kesinlikle kaçınılır; KİB bulgusu veya siringobulbi varsa genel anesteziyle sezaryen en güvenli yoldur!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Siringomiyelide Üç Akut Kriz: Siringobulbi Ekstübasyon Stridoru / Apne vs Akut Herniasyon / Sirinks Dekompansasyonu vs Otonomik Bradikardi',
    subtitle: 'Ekstübasyon Sonrası Stridor, Dural Ponksiyon/Öksürük Sonrası Akut Nörolojik Kötüleşme veya Ani Bradikardide İlk 60 Saniye',
    triggers: [
      'Siringobulbide ekstübasyon sonrası bilateral vokal kord parezisi veya opioid kaynaklı santral apne',
      'Chiari I / geniş sirinkste kazara dural ponksiyon, şiddetli öksürük/kusma veya boyun hiperekstansiyonu (Herniasyon / sirinks genişlemesi!)',
      'Siringobulbi beyin sapı otonomik çekirdek uyarısıyla ani ağır bradikardi / hipotansiyon',
    ],
    recognition: [
      'SİRİNGOBULBİ STRİDOR / APNE: Ekstübasyonda yüksek perdeli inspiratuvar stridor, hızla düşen SpO₂ veya sessiz santral apne!',
      'AKUT HERNİASYON / SİRİNKS DEKOMPANSASYONU: Ani oksipital baş ağrısı, bradikardi + HT (Cushing!), anizokori, uyanmama veya yeni kuadriparezi!',
      'OTONOMİK KRİZ: Ani ağır bradikardi (< 40/dk) ve derin hipotansiyon!',
    ],
    immediateSteps: [
      '1. SİRİNGOBULBİ STRİDOR / APNE İSE: Boynu nötr orta hatta al, %100 O₂ + nazik CPAP/maske ventilasyon uygula; opioid etkisi varsa titre düşük doz Nalokson ver; stridor/obstrüksiyon hızla açılmıyorsa (bilateral vokal kord parezisi!) vakit kaybetmeden nötr boyunla küçük çaplı tüple reentübe et ve KBB/YBÜ değerlendirmesi iste!',
      '2. AKUT HERNİASYON / SİRİNKS DEKOMPANSASYONU İSE: Başı +30° nötr orta hatta yükselt, öksürme/ıkınmayı derin Propofol TIVA ile bastır, PaCO₂ 32–35 mmHg ve MAP ≥ 75–85 mmHg sağla, acil ozmoterapi (%3 Hipertonik Salin / Mannitol) ve ACİL NÖROŞİRÜRJİ + BEYİN/SPİNAL MRG aktive et!',
      '3. OTONOMİK BRADİKARDİ / HİPOTANSİYON İSE: Cerrahi/vagal uyaranı durdur, IV Atropin (0,5–1 mg) + övolemi + Noradrenalin ile MAP’yi bazale döndür!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Hava Yolu Kriz & Stridor / Acil Reentübasyon Protokolünü Aç',
  },
  quickChecklist: [
    'Etiyoloji (Chiari I?), güncel beyin+spinal MRG (sirinks seviyesi & siringobulbi!), bazal motor/duyu/kraniyal sinir muayenesi yazılı belgelendi',
    'Öksürme, ıkınma, Valsalva, kusma (ikili POBK!) ve yüksek PEEP dışlandı; nötr boyun + yumuşak entübasyon/ekstübasyon (Lidokain/Remifentanil) planlandı',
    'Chiari I / KİB / geniş sirinkste spinal BOS kaçağından kaçınıldı; doğumda 2. evre ıkınma yasağı ekiple paylaşıldı',
    'Kas atrofisi/denervasyonda Süksinilkolin dışlandı; düşük doz Rokuronyum + sağlam kastan kantitatif TOF + Sugammadeks hazırlandı',
    'Pelerin duyu kaybında ısıtıcı/koter termal yanık koruması, Charcot eklem koruması ve siringobulbide post-op HDU/YBÜ apne/stridor izlemi sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Chiari Malformasyonu Tip I–II (ORPHA:268882 · Tonsiller Herniasyon & Kraniyoservikal Yönetim)',
      href: '#arac=comorbidities&sub=chiari-malformation',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Spinal Disrafizm Spektrumu (Spina Bifida · Tethered Cord · Lateks & Nöroaksiyel Matris)',
      href: '#arac=comorbidities&sub=spinal-dysraphism',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Spinal Kord Yaralanması — SCI (Posttravmatik Siringomiyeli Zemini & Sch Yasağı)',
      href: '#arac=comorbidities&sub=spinal-cord-injury',
      badge: 'Nöroloji',
    },
    {
      label: 'Kifoskolyoz (Restriktif Akciğer Mekaniği & Post-Op Solunum Koruması)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Solunum',
    },
    {
      label: 'Hava Yolu Kriz Protokolü (Siringobulbi Vokal Kord Parezisi & Stridor)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'KİBAS / Akut İKB Krizi Protokolü (Tonsiller Herniasyon & Ozmoterapi)',
      href: '#arac=emergencies&sub=icp-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Propofol Protokolü (Öksürüksüz TIVA & BOS Basınç Koruması)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Non-Depolarizan Duyarlılığında TOF ≥ 0,95 Tam Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Nel MR, Robson V, Robinson PN. Extradural Anaesthesia for Caesarean Section in a Patient with Syringomyelia and Chiari Type I Anomaly. Br J Anaesth. 1998;80:512–515.',
      type: 'textbook',
      note: 'Sirinks BOS basınç sıçramaları, siringobulbi vokal kord/otonomi/apne, pelerin termal yanık, Charcot eklemleri ve Süksinilkolin yasağı.',
    },
    {
      citation:
        'Orphanet Rare Disease Database — Syringomyelia (ORPHA:3280; Primary ORPHA:99856, Secondary ORPHA:99857).',
      type: 'orphan',
      note: 'ORPHA:3280 etiyoloji (Chiari, travma, araknoidit, tümör, disrafizm), dissosiye duyu kaybı ve otonomik bulgular.',
    },
    {
      citation:
        'Chestnut DH, Wong CA, Tsen LC, et al. Chestnut’s Obstetric Anesthesia: Principles and Practice (6th Ed.) & Garvey GP, et al. Anesthetic Management of Parturients with Syringomyelia.',
      type: 'guideline',
      note: 'Gebelikte 2. evre Valsalva/ıkınma yasağı, spinal dural ponksiyon herniasyon riski ve epidural vs genel anestezi seçimi.',
    },
  ],
};
