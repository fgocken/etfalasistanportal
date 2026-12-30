import { ComorbidityDefinition } from '../../types/comorbidities';

export const familialDysautonomia: ComorbidityDefinition = {
  id: 'familial-dysautonomia',
  name: 'Familyal Disotonomi — Riley-Day Sendromu / HSAN Tip III (Disotonomik Kriz, Kemoreseptör Kaybı, Alakrima & Aspirasyon)',
  englishName: 'Familial Dysautonomia',
  shortCode: 'Riley-Day (HSAN III)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler', 'solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:1764',
  aliases: [
    'Familial Dysautonomia',
    'Familyal Disotonomi',
    'Riley-Day Sendromu',
    'Riley-Day Syndrome',
    'HSAN III',
    'HSAN Tip 3',
    'Herediter Duyusal ve Otonomik Nöropati Tip III',
    'ELP1',
    'IKBKAP',
    'Disotonomik Kriz',
    'Alakrima',
    'ORPHA:1764',
  ],
  tags: [
    {
      label: 'Disotonomik Kriz (Kusma · Hipertansiyon · Taşikardi): Premedikasyon (Diazepam / Klonidin / Deksmedetomidin) Şart!',
      tone: 'rose',
    },
    {
      label: 'Afferent Barorefleks & Kemoreseptör Kaybı: Hipokside Taşikardi Olmadan Ani Bradikardi / Asistoli!',
      tone: 'amber',
    },
    {
      label: 'Alakrima & Korneal Hipoestezi (Agresif Göz Koruması!) · Kronik Aspirasyon / PEG / Kifoskolyoz!',
      tone: 'indigo',
    },
    {
      label: 'İnvaziv Arter · Direkt Düşük Doz Vazopresör · Rokuronyum / Sugammadeks · ORPHA:1764 · OrphanAnesthesia',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia · Orphanet (ORPHA:1764) · NYU Dysautonomia Center · Stoelting’s 8e',
  summary:
    'Familyal Disotonomi (Riley-Day sendromu — HSAN Tip III · ORPHA:1764), ELP1 (IKBKAP) gen mutasyonuna bağlı gelişen ve duyusal-otonomik afferent nöronların doğumsal kaybıyla seyreden otozomal resesif bir nöropatidir. Afferent barorefleks ve karotis cisimciği kemoreseptör yetersizliği nedeniyle hastalar hem stresle tetiklenen şiddetli hipertansif-kusmalı “disotonomik krizler” hem de derin indüksiyon hipotansiyonu ve hipoksiye karşı uyarı vermeden gelişen ani bradikardi/asistoli riski taşır.',
  redFlagBanner: {
    title: 'Familyal Disotonomide (Riley-Day · ORPHA:1764) 5 Kritik Anestezi Tuzağı',
    message:
      '1) Stresle tetiklenen disotonomik kriz: Diğer birçok otonomik hastalıktan farklı olarak anksiyete ve açlık doğrudan kusma, şiddetli hipertansiyon ve taşikardi krizini tetikler; preoperatif anksiyoliz (Diazepam/Midazolam + Klonidin veya Deksmedetomidin) ve erken IV hidrasyon zorunludur. 2) Afferent barorefleks kaybı ve hemodinamik uçurum: İndüksiyon, hipovolemi ve pozisyon değişikliğinde kompansatuvar taşikardi olmadan şok gelişir; indüksiyon öncesi/erken invaziv arter hattı açılır, Efedrin yerine çok düşük doz direkt etkili Fenilefrin/Noradrenalin titre edilir. 3) Periferik kemoreseptör (hipoksik dürtü) yokluğu: Hafif hipoksemi veya hiperkapnide bile taşikardi ve hiperventilasyon gelişmeden ani bradikardi ve asistoli oluşabilir; yüksek O₂ marjı, kontrollü ventilasyon ve postoperatif ≥ 24 saat YBÜ/HDU sürekli SpO₂/apne izlemi şarttır. 4) Alakrima ve ağrı/ısı duyusuzluğu: Gözyaşı yokluğu nedeniyle kornea hızla ülsere olur (indüksiyonda yoğun göz merhemi + sıkı bantlama!); hasta ağrı hissetmese bile cerrahi uyaran şiddetli hipertansif kriz tetikler ve sıcak battaniye kolayca yanık yapar. 5) Ağır disfaji, kronik aspirasyon ve kifoskolyoz: Çoğu hasta PEG’li veya Nissen fundoplikasyonludur; aspirasyon korumalı indüksiyon (Süksinilkolin yerine Rokuronyum + Sugammadeks) ve akciğer koruyucu düşük PEEP ventilasyonu uygulanır.',
  },
  cockpitHighlights: [
    {
      label: 'Disotonomik Kriz',
      value: 'Anksiyoliz + Klonidin / Deks!',
      detail: 'Stres/ağrı/bulantı → kusma + ani hipertansiyon + döküntü! Preop IV sıvı + Diazepam/Klonidin/Deksmedetomidin krizi önler ve keser!',
      tone: 'rose',
    },
    {
      label: 'Kemoreseptör Kaybı',
      value: 'Hipokside Sessiz Asistoli!',
      detail: 'Karotis cisimciği yetersizliği → hipoksemiye taşikardi/hiperventilasyon yanıtı YOK! Kontrollü ventilasyon + ≥ 24 sa YBÜ/HDU!',
      tone: 'amber',
    },
    {
      label: 'Alakrima & Duyu Kaybı',
      value: 'Kornea Jeli + Yanık Koruması!',
      detail: 'Gözyaşı yok + korneal hipoestezi → agresif göz yağlama/bantlama! Ağrı duyulmasa da nosisepsiyon hipertansif kriz yapar!',
      tone: 'indigo',
    },
    {
      label: 'Hava Yolu & Hemodinami',
      value: 'Arter Hattı · Düşük PEEP · Sch ✕',
      detail: 'Kronik aspirasyon, GÖR/PEG, kifoskolyoz ve denervasyon süpersensitivitesi! Düşük doz direkt VP + Rokuronyum/Sugammadeks!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Afferent Barorefleks Yetmezliği (“Frenleyici Sinyal Kaybı”): ELP1 (IKBKAP) mutasyonu dorsal kök gangliyonu ve kraniyal duyusal/otonomik afferent nöronların gelişimini bozar; oysa efferent sempatik sinirler büyük ölçüde sağlamdır. Beyin sapına giden baroreseptör geri bildirimi koptuğu için iki zıt uç görülür: (1) emosyonel stres, ağrı, bulantı veya konstipasyonda frenlenemeyen santral noradrenalin/dopamin boşalması → şiddetli hipertansiyon, taşikardi, durdurulamayan kusma, ciltte lekeli eritem ve hipertermi (“disotonomik kriz”); (2) ayakta durma, hipovolemi, PEEP veya indüksiyonda refleks vazokonstriksiyon ve taşikardi oluşmadan ani derin hipotansiyon.',
    'Periferik Kemoreseptör (Karotis Cisimciği) Yetersizliği & Sessiz Hipoksik Arrest: Hipoksemiye ve hiperkapniye karşı solunum merkezini uyaran karotis cisimciği afferentleri eksiktir. Oksijen satürasyonu düştüğünde normal bireydeki takipne ve taşikardi yerine paradoks vazodilatasyon, bradikardi, senkop ve ani kardiyak arrest gelişebilir; nefes tutma atakları ve uyku apnesi sık görülür.',
    'Duyusal Kayıp, Alakrima & Ortopedik/Pulmoner Sekeller: Küçük miyelinsiz ağrı/ısı liflerinin kaybı nedeniyle hasta sıcak/keskin ağrıyı hissetmez (fark edilmeyen yanıklar, Charcot eklemleri, sessiz kırıklar); ancak visseral/cerrahi nosisepsiyon yine de hipertansif otonomik kriz yaratır. Gözyaşı üretimi (alakrima) ve kornea refleksi yoktur → dakikalarda kuruma ve kornea ülseri gelişir. Özofageal dismotilite, ağır GÖR ve bozuk faringeal koordinasyon kronik aspirasyon pnömonisi, bronşektazi ve ilerleyici kifoskolyozla birlikte restriktif akciğer hastalığına yol açar.',
    'Renal & Hematolojik/Endokrin Etkiler: Tekrarlayan kan basıncı dalgalanmaları ve kronik dehidratasyon erken yaşta glomerüloskleroz ve kronik böbrek hastalığına (%20–30 erişkinde) yol açabilir; ayrıca kronik anemi, düşük vücut ağırlığı ve glikojen deposu azlığına bağlı hipoglisemi eğilimi sıktır.',
  ],
  severityClassification: {
    title: 'Familyal Disotonomi (HSAN III) Klinik Durum ve Perioperatif Risk Triyajı',
    rows: [
      {
        stage: 'Stabil Bazal Durum (Son 7 Günde Disotonomik Kriz Yok · Pulmoner Stabil)',
        criteria:
          'Kronik GÖR/PEG veya Nissen stabil, akut aspirasyon enfeksiyonu yok, hidrasyon ve elektrolitler normal, SpO₂ oda havasında ≥ %95.',
        anestheticImplication:
          'Elektif cerrahiye alınabilir: pre-op IV sıvı + anksiyoliz (Diazepam/Klonidin/Deksmedetomidin), invaziv arter hattı, yoğun kornea koruması ve post-op HDU/YBÜ!',
      },
      {
        stage: 'Kronik Pulmoner / Kifoskolyoz & Böbrek Tutulumu Baskın Evre',
        criteria:
          'Tekrarlayan aspirasyon pnömonisi, bronşektazi, ağır kifoskolyoz (FVC < %50), nokturnal hipoksemi/BiPAP, kronik böbrek hastalığı (eGFR < 60).',
        anestheticImplication:
          'Yüksek post-op solunum arresti ve hemodinamik kollaps riski! Preop SFT/AKG/ekokardiyografi (kor pulmonale?), akciğer koruyucu düşük PEEP ventilasyon, opioid-sparing ve zorunlu YBÜ!',
      },
      {
        stage: 'Aktif Disotonomik Kriz (Kusma · Hipertansiyon · Taşikardi · Ateş · Hipersekresyon)',
        criteria:
          'Durdurulamayan öğürme/kusma, SKB > bazal + 30–50 mmHg, KH > 120–140/dk, ciltte eritematöz lekelenme, terleme, hipersalivasyon ve ajitasyon.',
        anestheticImplication:
          'ELEKTİF CERRAHİ MUTLAK ERTELENİR! Önce kriz tedavisi (IV hidrasyon + Diazepam + Klonidin/Deksmedetomidin + Ondansetron) ve aspirasyon/elektrolit stabilizasyonu sağlanır!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Preoperatif Anksiyoliz & IV Hidrasyon — Disotonomik Krizi Başlamadan Önle!',
      content:
        'Afferent barorefleks kaybı nedeniyle emosyonel stres, uzun açlık, hipovolemi ve ağrı doğrudan şiddetli hipertansif-kusmalı disotonomik krizi tetikler. Açlık süresi kesinlikle uzatılmaz (geceden veya erken sabah izotonik IV hidrasyon + hipoglisemi takibi!), gastrostomi/Nissen varsa mide dekomprese edilir ve ameliyathaneye alınmadan önce anksiyoliz için Diazepam (veya Midazolam) ile Klonidin/Deksmedetomidin uygulanır.',
    },
    {
      number: 2,
      title: 'İnvaziv Arter Hattı & Çift Yönlü Hemodinamik Yönetim (Düşük Doz Direkt Vazopresör!)',
      content:
        'İndüksiyon, PEEP ve küçük kan kayıplarında refleks taşikardi olmaksızın ani derin hipotansiyon gelişirken, cerrahi uyaran veya standart vazopresör boluslarıyla aşırı hipertansif sıçrama oluşur. Orta-majör tüm girişimlerde invaziv arter hattı açılır; hipotansiyonda Efedrin yerine çok düşük dozdan titre edilen direkt etkili Fenilefrin veya Noradrenalin infüzyonu, hipertansif piklerde ise Deksmedetomidin/Klonidin, derinleştirilmiş anestezi veya ultra-kısa etkili Esmolol/Nikardipin kullanılır.',
    },
    {
      number: 3,
      title: 'Periferik Kemoreseptör Kaybı — Kontrollü Ventilasyon & Post-Op ≥ 24 Saat YBÜ/HDU!',
      content:
        'Hipoksi ve hiperkapniye verilen fizyolojik ventilatuvar ve taşikardik yanıt yoktur; spontan solunumda sessiz hiperkapni/hipoksemi doğrudan bradikardi ve asistoliye ilerler. İntraoperatif kontrollü mekanik ventilasyon (yüksek O₂ marjı, düşük PEEP ≤ 5 cmH₂O, normokapni) tercih edilir; postoperatif ilk 24–48 saatte (özellikle uykuda) sürekli SpO₂, kapnografi/apne ve EKG izlemi zorunludur.',
    },
    {
      number: 4,
      title: 'Alakrima (Gözyaşı Yokluğu) & Ağrı/Isı Duyusuzluğu — Kornea & Termal Yanık Koruması!',
      content:
        'Gözyaşı salgısı ve kornea duyusu olmadığından kısa süreli kuruma bile kalıcı kornea ülseri ve körlüğe yol açabilir → indüksiyonla birlikte yoğun koruyucu göz merhemi/jeli uygulanır ve göz kapakları tam kapanacak şekilde nazikçe bantlanır. Hasta ağrı ve sıcağı hissetmese de aktif ısıtıcı battaniyeler düşük-orta ayarda ve cilt temas kontrolüyle kullanılır (yanık riski!); ayrıca ağrı duyusu yok diye yetersiz anestezi verilmez (nosisepsiyon otonomik kriz tetikler!).',
    },
    {
      number: 5,
      title: 'Aspirasyon Koruması, Nissen / PEG Dikkatleri & Süksinilkolinsiz NMB Yönetimi',
      content:
        'Kronik disfaji ve ağır özofageal dismotilite nedeniyle tüm hastalar yüksek aspirasyon riskli kabul edilir (H₂ bloker/PPI + varsa PEG’den mide dekompresyonu + modifiye RSI). Geçirilmiş Nissen fundoplikasyonu varsa kör nazogastrik sonda itilmemelidir (perforasyon riski!). Kas gevşetici olarak Süksinilkolin yerine Rokuronyum + kantitatif TOF + Sugammadeks seçilir (Atropin/Neostigmin’in öngörülemez otonomik ve sekresyon etkilerinden kaçınılır).',
    },
    {
      number: 6,
      title: 'Postoperatif Kriz Profilaksisi & POBK Yönetimi (Bulantı = Kriz Tetikleyicisi!)',
      content:
        'Postoperatif bulantı-kusma Familyal Disotonomide sıradan bir konfor sorunu değil, doğrudan tam teşekküllü bir disotonomik kriz tetikleyicisidir. İkili profilaksi (Ondansetron + Deksametazon) ve multimodal opioid-sparing analjezi (Parasetamol + Deksmedetomidin + uygun olguda rejyonal/lokal infiltrasyon) standarttır; postoperatif kusma/hipertansiyon başlarsa gecikmeden IV Diazepam + Klonidin/Deksmedetomidin verilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ortalama Arter Basıncı (MAP — Afferent Barorefleks Yokluğu)',
      direction: 'stable',
      target: 'Bazalin ±%15–20’si (Övolemi + Düşük PEEP + Direkt VP Mikrotitrasyonu)',
      rationale: 'Refleks taşikardi olmadan derin hipotansiyon ve frenlenemeyen hipertansif kriz pikleri arasında dar güvenlik aralığı vardır.',
    },
    {
      parameter: 'Oksijenasyon & Ventilasyon (Karotis Cisimciği Kemoreseptör Kaybı!)',
      direction: 'up',
      target: 'SpO₂ ≥ %96 · Kontrollü Ventilasyon · Normokapni (PaCO₂ 35–40 mmHg) · PEEP ≤ 5 cmH₂O',
      rationale: 'Hafif hipoksemi bile taşikardi uyarısı vermeden ani bradikardi ve asistoliye neden olur; yüksek PEEP venöz dönüşü çökertir.',
    },
    {
      parameter: 'Çekirdek Isı, Glukoz & Kornea Koruması',
      direction: 'stable',
      target: '36,5–37,0 °C (Yanık Korumalı Isıtma) · Glukoz 90–180 mg/dL · Sürekli Göz Merhemi',
      rationale: 'Termoregülasyon ve ağrı/ısı duyusu bozuktur; alakrima nedeniyle kornea dakikalar içinde kuruyup hasarlanır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'İndirekt Sempatomimetikler (Efedrin) & Ketamin',
        detail: 'Efedrin denervasyon/barorefleks yokluğunda öngörülemez yanıt verir; Ketamin sempatik deşarj ve hipersalivasyonla disotonomik krizi alevlendirebilir.',
        alternative: 'Çok düşük dozdan titre edilen direkt etkili Fenilefrin / Noradrenalin infüzyonu; Etomidat veya yavaş titre Propofol + Deksmedetomidin',
      },
      {
        agent: 'Süksinilkolin & Atropin / Neostigmin Kombinasyonu (Rutin Kullanım)',
        detail: 'Süksinilkolin otonomik aritmi/hiperkalemi riski taşır; antikolinesteraz + antikolinerjik kombinasyonu aşırı sekresyon, bradikardi/taşikardi ve kriz tetikleyebilir.',
        alternative: 'Rokuronyum + kantitatif TOF + Sugammadeks',
      },
      {
        agent: 'Yüksek Doz Uzun Etkili Opioidler & Kontrolsüz Spontan Solunum Sedasyonu',
        detail: 'Hipoksik ve hiperkapnik solunum dürtüsü zaten yok olduğundan sessiz apne, derin hipoksemi ve bradikardik arrest oluşturur.',
        alternative: 'Remifentanil, Deksmedetomidin, Parasetamol ve düşük konsantrasyonlu USG periferik blok / yara infiltrasyonu',
      },
      {
        agent: 'Geniş Sempatik Blok Yapan Spinal Anestezi',
        detail: 'Barorefleks kompansasyonu olmadığı için refrakter ve derin hipotansiyon geliştirir.',
        alternative: 'Periferik sinir bloğu, lokal infiltrasyon veya arter hatlı kademeli genel anestezi (obstetrikte çok yavaş titre düşük doz epidural)',
      },
    ],
    caution: [
      {
        agent: 'Direkt Etkili Vazopresörler (Fenilefrin, Noradrenalin)',
        detail: 'Barorefleks freni olmadığı için standart bolus dozları şiddetli hipertansiyona yol açabilir.',
        alternative: 'Standart dozun 1/4–1/3’ü ile başlayarak arter hattı altında infüzyonla mikrotitrasyon',
      },
      {
        agent: 'Volatil Anestezikler (Sevofluran / Desfluran) & Propofol',
        detail: 'Yüksek konsantrasyonda sistemik vasküler direnci düşürerek derin hipotansiyon yapar; ancak yetersiz anestezi de hipertansif krizi tetikler.',
        alternative: 'Övolemik zeminde BIS 40–60 kılavuzluğunda dengeli titrasyon + Deksmedetomidin desteği',
      },
      {
        agent: 'Antikolinerjik / Antiemetikler & Kör Nazogastrik Sonda',
        detail: 'Metoklopramid/Droperidol ekstrapiramidal/otonomik yan etki yapabilir; Nissen fundoplikasyonlu hastada kör NG sonda özofagus/mide perforasyonu riski taşır.',
        alternative: 'POBK için Ondansetron + Deksametazon; krizde IV Diazepam + Klonidin/Deksmedetomidin; mide dekompresyonu için mevcut PEG hattı',
      },
    ],
    preferred: [
      {
        agent: 'Premedikasyon & Kriz Kalkanı: Diazepam (veya Midazolam) + Klonidin / Deksmedetomidin',
        detail: 'Stres ve cerrahi kaynaklı santral sempatik boşalmayı ve disotonomik kusma-hipertansiyon krizini en etkin biçimde engeller.',
      },
      {
        agent: 'İnvaziv Arter Hattı + Övolemik İndüksiyon + Kısa Etkili Dengeli Anestezi (Sevofluran / Propofol + Remifentanil)',
        detail: 'Hemodinamik uçları (şok ↔ hipertansif pik) anlık kontrol altında tutar ve hızlı derlenme sağlar.',
      },
      {
        agent: 'Rokuronyum + Kantitatif TOF + Sugammadeks',
        detail: 'Otonomik dalgalanma veya sekresyon artışı olmadan güvenli tam nöromusküler derlenme sağlar.',
      },
      {
        agent: 'Agresif Göz Koruması (Kornea Merhemi + Bantlama) + İkili POBK Profilaksisi (Ondansetron + Deksametazon)',
        detail: 'Alakrima kaynaklı kornea ülserini ve postoperatif kusma kaynaklı disotonomik krizi önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Klonidin / Diazepam (Kronik Disotonomik Kriz & Hipertansiyon Profilaksisi)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM (ANİ KESME = ŞİDDETLİ REBOUND KRİZ!)',
        timing: 'Sabah PEG/oral yoldan devam; oral alamıyorsa IV Deksmedetomidin / Klonidin / Diazepam ile köprülenir',
        rationale: 'Klonidin veya Diazepam’ın atlanması dakikalar/saatler içinde şiddetli hipertansif disotonomik krizi tetikler.',
      },
      {
        drugClass: 'Midodrin / Fludrokortizon (Ortostatik Hipotansiyon Ajanları)',
        action: 'individualize',
        actionLabel: 'FLUDROKORTİZON DEVAM (K⁺ BAK!) · MİDODRİN SUPİN HT’YE GÖRE BİREYSELLEŞTİR',
        timing: 'Fludrokortizon devam + elektrolit kontrolü; Midodrin supin cerrahi sabahı genellikle atlanıp intraop kısa etkili IV direkt vazopresörle yönetilir',
        rationale: 'Hem intravasküler hacmi korur hem supin hipertansiyon piklerini azaltır.',
      },
      {
        drugClass: 'PPI / H₂ Bloker & Kronik Gözyaşı Damlası / Merhemi',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM',
        timing: 'Gastrik asit baskılaması ve oküler lubrikasyon perioperatif kesintisiz sürdürülür',
        rationale: 'Aspirasyon pnömonisi ve kornea ülseri riskini azaltır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Disotonomik Kriz (Kusma, Hipertansiyon, Taşikardi, Ateş) veya Akut Aspirasyon Pnömonisi / Yeni Hipoksemi',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Önce Kriz Kontrolü, Hidrasyon ve Pulmoner Stabilizasyon',
      detail: 'Aktif kriz veya akciğer enfeksiyonu sırasında anestezi indüksiyonu şiddetli hemodinamik çöküş ve postoperatif solunum arrestiyle ilişkilidir.',
    },
    {
      condition: 'Stabil Bazal Durum (Krizsiz, Hidrate, Elektrolit/Renal Güncel, Post-Op YBÜ/HDU Yatağı ve Göz/Arter Hazırlığı Tam)',
      decision: 'proceed',
      decisionLabel: 'Anksiyoliz + IV Hidrasyon + Arter Hattı + Kemoreseptör & Kornea Korumasıyla Devam',
      detail: 'OrphanAnesthesia ve NYU Dysautonomia Center ilkeleriyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Son disotonomik kriz sıklığı ve kriz kesici rejimi (Diazepam/Klonidin dozları!), ortostatik hipotansiyon ve supin hipertansiyon değerleri, nefes tutma atakları/uyku apnesi, kronik aspirasyon/bronşektazi, PEG ve Nissen fundoplikasyonu öyküsü, kifoskolyoz, Charcot eklemleri/kırıklar ve kronik göz kuruluğu belgelenir.',
      ],
      diagnosticsAndLabs: [
        'Hemogram (anemi!), elektrolitler, üre/kreatinin (kronik böbrek hastalığı!), kan şekeri ve 12-derivasyon EKG (QTc uzaması sıktır — Ondansetron/ilaç etkileşimine dikkat!). Pulmoner tutulum veya kifoskolyozda akciğer grafisi, SFT, bazal AKG ve gerekirse ekokardiyografi.',
      ],
      optimizationAndConsults: [
        'Açlık süresi en aza indirilir ve erken izotonik IV hidrasyon başlanır; anksiyoliz/kriz profilaksisi (Diazepam veya Midazolam + Klonidin/Deksmedetomidin) ve PPI/H₂ bloker uygulanır; postoperatif ≥ 24 saat YBÜ/HDU yatağı kesinleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezide kontrollü mekanik ventilasyon, kısa etkili ajanlar (Sevofluran/Propofol + Remifentanil + Deksmedetomidin) ve Rokuronyum/Sugammadeks tercih edilir. Periferik sinir bloğu/lokal infiltrasyon opioid ihtiyacını azaltır; geniş sempatik blok yapan spinal anesteziden kaçınılır.',
      ],
      monitoringAndAccess: [
        'İnvaziv arter hattı (orta-majör cerrahide indüksiyon öncesi/hemen sonrası), 5-derivasyon EKG (QTc ve ani bradikardi!), SpO₂, EtCO₂, BIS, kantitatif TOF, sürekli çekirdek ısı probu ve seri kan şekeri/AKG takibi.',
      ],
      airwayManagement: [
        'Aspirasyon riski nedeniyle Süksinilkolinsiz modifiye RSI (Rokuronyum); varsa PEG tüpünden mide dekomprese edilir (Nissen varsa kör NG ✕!). Kifoskolyoz/mikrognati eşlik ediyorsa videolaringoskop hazır bulundurulur.',
      ],
      inductionAndMaintenance: [
        'Övolemi sonrası yavaş titre indüksiyon + düşük doz direkt etkili Fenilefrin/Noradrenalin infüzyonu hazır; indüksiyonun hemen ardından kornea jeli/merhemi ve sıkı göz bantlaması yapılır. Cerrahi nosisepsiyona bağlı hipertansif krizleri önlemek için yeterli analjezi/Deksmedetomidin sürdürülür; ikili POBK profilaksisi (Ondansetron + Deksametazon) verilir.',
      ],
      ventilationFluidPosition: [
        'Yüksek O₂ rezervi, düşük PEEP (≤ 5 cmH₂O) ve normokapni ile akciğer koruyucu ventilasyon; yavaş pozisyonlama; ısıtıcı battaniyede yanık koruması (36,5–37,0 °C) ve kifoskolyoz/Charcot eklemlerinde kalın jel yastıklama.',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95, normotermi, tam uyanıklık, güçlü spontan solunum ve sakin hemodinami (Deksmedetomidin köprülemesi!) doğrulanarak ekstübe edilir; hipoksiye karşı derhal ek O₂ ve yakın izlem sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Tüm genel anestezi/sedasyon sonrası hastalar en az 24 saat YBÜ veya HDU’da sürekli SpO₂, solunum hızı/apne, EKG (sessiz bradikardi!) ve kan basıncı izleminde tutulur.',
      ],
      analgesiaStrategy: [
        'Opioid-sparing multimodal analjezi (Parasetamol + Deksmedetomidin + lokal infiltrasyon/periferik blok); uzun etkili opioid ve sedatif birikiminden kesinlikle kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Kronik Klonidin/Diazepam/Fludrokortizon ve gözyaşı merhemi erken dönemde (gerekirse PEG/IV yoldan) sürdürülür; postoperatif kusma, ani hipertansiyon, döküntü veya ateş geliştiğinde disotonomik kriz açısından derhal müdahale edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'fd-dysautonomic-crisis-vs-other-autonomic',
      title: 'Familyal Disotonomi’yi Diğer Otonom Hastalıklardan Ayıran İki Altın Kural: Premedikasyon & Kornea',
      badge: 'Kriz & Kornea Koruması',
      tone: 'rose',
      items: [
        'Neden Premedikasyon Burada Şart? MSA veya ağır uyku apnesinde premedikasyondan kaçınırken, Familyal Disotonomide emosyonel stres ve korku doğrudan yaşamı tehdit eden hipertansif-kusmalı disotonomik krizi tetikler. Monitorize ortamda titre edilen Diazepam/Midazolam + Klonidin veya Deksmedetomidin hastayı hem krizden hem aspirasyondan korur.',
        'NYU Disotonomik Kriz Protokolü (İlk Müdahale): Kusma + hipertansiyon + taşikardi + ciltte eritem başladığında temel kural üçlüdür: (1) IV hidrasyon + elektrolit/glukoz düzeltme, (2) IV/rektal Diazepam (0,1–0,2 mg/kg; kusma ve ajitasyonu keser), (3) Klonidin (2–4 µg/kg) veya IV Deksmedetomidin infüzyonu (santral sempatik boşalmayı durdurur) + Ondansetron!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Familyal Disotonomide İki Akut Kriz: Disotonomik Fırtına (Kusma / Hipertansiyon) vs Sessiz Hipoksik Bradikardi / Asistoli',
    subtitle: 'İlk 60 Saniyede Kriz Kesme ve Kemoreseptör-Siz Solunum Kurtarma',
    triggers: [
      'Preoperatif anksiyete, açlık, ağrı, bulantı-kusma veya Klonidin/Diazepam atlanması → Disotonomik Kriz',
      'Hafif hipoksemi, rezidüel opioid/sedatif veya hava yolu obstrüksiyonu → uyarı taşikardisi olmadan ani bradikardi/asistoli',
      'Hipovolemi, PEEP veya baş yukarı pozisyon → barorefleks-siz derin hipotansiyon',
    ],
    recognition: [
      'DİSOTONOMİK KRİZ: Durdurulamayan öğürme/kusma, ani SKB > 180–200 mmHg, taşikardi, ciltte lekeli kızarıklık, aşırı terleme ve hipertermi.',
      'HİPOKSİK BRADİKARDİ / ASİSTOLİ: Takipne veya taşikardi olmadan düşen SpO₂ ile eşzamanlı hızla düşen kalp hızı (< 50/dk → asistoli).',
    ],
    immediateSteps: [
      '1. HİPOKSİK BRADİKARDİ / ASİSTOLİ İSE: Derhal %100 O₂ ile pozitif basınçlı ventilasyona başla (solunum dürtüsü yoktur — hastanın nefes almasını bekleme!), IV Atropin (0,02 mg/kg; erişkinde 0,5–1 mg) uygula, opioid varsa düşük titre IV Nalokson ver ve gerekirse yeniden entübe et.',
      '2. DİSOTONOMİK KRİZ İSE: Tetikleyici ağrı/bulantı/dolu mesane uyaranını gider, izotonik IV hidrasyon başlat; 1. basamak olarak IV Diazepam (0,1–0,2 mg/kg; erişkin 5–10 mg) + IV Deksmedetomidin infüzyonu (veya Klonidin) ve Ondansetron uygula; şiddetli hipertansif pikte ultra-kısa etkili Esmolol veya Nikardipin titre et.',
      '3. DERİN HİPOTANSİYON İSE: PEEP’i düşür, başı düzle, kristalloid bolusu + çok düşük doz direkt etkili Fenilefrin/Noradrenalin infüzyonu titre et (Efedrin ✕!).',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-bradycardia',
    portalEmergencyLabel: 'İntraoperatif Bradikardi & Asistoli Protokolünü Aç',
  },
  quickChecklist: [
    'Kriz öyküsü, kronik Klonidin/Diazepam/Fludrokortizon dozları, PEG/Nissen durumu, SFT/akciğer ve QTc (EKG) değerlendirildi',
    'Kısa açlık + erken IV hidrasyon + monitorize preop anksiyoliz (Diazepam/Klonidin/Deksmedetomidin) ve PPI/H₂ bloker uygulandı',
    'İnvaziv arter hattı ve düşük doz direkt etkili Fenilefrin/Noradrenalin infüzyonu (Efedrin ✕!) hazırlandı',
    'İndüksiyondan hemen sonra yoğun kornea merhemi + sıkı göz bantlaması ve ısıtıcı yanık koruması sağlandı',
    'Süksinilkolinsiz modifiye RSI (Rokuronyum + TOF + Sugammadeks), kontrollü ventilasyon, Ondansetron + Deksametazon ve ≥ 24 saat YBÜ/HDU planlandı',
  ],
  contextualLinks: [
    {
      label: 'Çoklu Sistem Atrofisi — MSA (ORPHA:102 · Preganglionik vs Afferent Barorefleks Karşılaştırması)',
      href: '#arac=comorbidities&sub=multiple-system-atrophy',
      badge: 'Öksüz · Otonomi',
    },
    {
      label: 'Kifoskolyoz (Restriktif SFT & Akciğer Koruyucu Ventilasyon)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Solunum',
    },
    {
      label: 'Santral Uyku Apnesi — CSA (Kemoreseptör Kaybı & Opioid Duyarlılığı)',
      href: '#arac=comorbidities&sub=central-sleep-apnea',
      badge: 'Solunum',
    },
    {
      label: 'Aspirasyon Pnömonisi Acil Protokolü (Disfaji & GÖR Koruması)',
      href: '#arac=emergencies&sub=aspiration',
      badge: 'Acil Kriz',
    },
    {
      label: 'Deksmedetomidin Protokolü (Disotonomik Kriz Profilaksisi & Solunum Koruyucu Sempatoliz)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Midazolam Protokolü (Anksiyoliz & Kriz Tetikleyici Stresin Önlenmesi)',
      href: '#tedavi=midazolam',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Düşük Doz Direkt Vazopresör Titrasyonu)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Atropin/Neostigmin Olmadan TOF ≥ 0,95 Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia — Anaesthesia Recommendations for Patients Suffering from Familial Dysautonomia / Riley-Day Syndrome (ORPHA:1764; DGAI).',
      type: 'orphan',
      note: 'Afferent barorefleks ve kemoreseptör kaybı, preoperatif anksiyoliz/hidrasyon, disotonomik kriz tedavisi (Diazepam/Klonidin/Deksmedetomidin), alakrima kornea koruması ve postoperatif YBÜ izlemi.',
    },
    {
      citation:
        'Norcliffe-Kaufmann L, Slaugenhaupt SA, Kaufmann H. Familial Dysautonomia: History, Genotype, Phenotype and Translational Research. Prog Neurobiol. 2017;152:131–148 & Palma JA et al. Management of Familial Dysautonomia (NYU Dysautonomia Center).',
      type: 'guideline',
      note: 'ELP1 (IKBKAP) patofizyolojisi, afferent barorefleks yetmezliği, hipoksik bradikardi mekanizması ve kriz yönetim protokolü.',
    },
    {
      citation:
        'Weingarten TN, Sprung J, Burgher AH, et al. Anesthetic Management of Patients with Familial Dysautonomia & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'İnvaziv arter monitorizasyonu, direkt etkili düşük doz vazopresörler, Nissen/PEG aspirasyon koruması ve Süksinilkolinsiz NMB stratejisi.',
    },
  ],
};
