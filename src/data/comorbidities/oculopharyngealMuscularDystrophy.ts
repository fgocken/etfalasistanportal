import { ComorbidityDefinition } from '../../types/comorbidities';

export const oculopharyngealMuscularDystrophy: ComorbidityDefinition = {
  id: 'oculopharyngeal-muscular-dystrophy',
  name: 'Okülofaringeal Musküler Distrofi (OPMD · ORPHA:270)',
  englishName:
    'Oculopharyngeal Muscular Dystrophy (OPMD · PABPN1 · ORPHA:270) — Severe Cricopharyngeal Dysphagia, Aspiration Protection, Malnutrition Dosing & Safe Volatile Nuance',
  shortCode: 'Okülofaringeal MD (OPMD)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler',
  secondaryCategories: ['solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:270',
  aliases: [
    'Okülofaringeal Musküler Distrofi',
    'Okulofaringeal Muskuler Distrofi',
    'Oculopharyngeal Muscular Dystrophy',
    'OPMD',
    'ORPHA:270',
    'PABPN1',
    'Krikofaringeal Disfaji',
    'Krikofaringeal Miyotomi',
    'Pitozis',
    'Astrolog Pozisyonu',
    'Piriform Sinüs Göllenmesi',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:270) · 50+ Yaş · İki Taraflı Pitozis + Ağır Krikofaringeal Disfaji', tone: 'indigo' },
    { label: 'Mide Boş Olsa Bile “Dolu Farenks” → LMA / SGA ✕ · Kaflı ETT + Süksinilkolinsiz RSI!', tone: 'rose' },
    { label: 'En Hafif Rezidüel NMB (TOFR < 0,95) = Sessiz Aspirasyon! → Sugammadeks · Malnütrisyon Doz ↓', tone: 'amber' },
    { label: 'Kalp Genelde Sağlam · Volatiller MH / AIR Yapmaz ✓ · OrphanAnesthesia · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Uzlaşı & Öksüz Hastalık · OrphanAnesthesia (ORPHA:270) · Trollet et al. GeneReviews · Stoelting’s 8e · Miller’s 10e',
  summary:
    'Okülofaringeal Musküler Distrofi (OPMD; ORPHA:270), PABPN1 genindeki polialanin tekrar artışıyla gelişen, tipik olarak 50 yaş sonrasında başlayan otozomal dominant bir kas distrofisidir. Klinik tabloyu ilerleyici iki taraflı pitozis (hastanın başını geriye atarak baktığı "astrolog pozisyonu"), ağır orofaringeal/krikofaringeal disfaji ve geç dönemde hafif–orta proksimal ekstremite güçsüzlüğü oluşturur; DMD, BMD ve Miyotonik Distrofi’nin aksine primer kardiyomiyopati veya iletim bloğu tipik değildir. Perioperatif yönetimin beş kritik ekseni vardır: (1) Açlık süresi tam olsa bile vallekula ve piriform sinüslerde birikmiş tükürük/gıda artıkları nedeniyle ekstrem aspirasyon pnömonisi riski (#1 ölüm nedeni!) — SGA/LMA’dan kaçınma, kaflı ETT, indüksiyon öncesi faringeal temizlik ve Süksinilkolinsiz RSI; (2) Faringeal yutma kaslarının en hafif rezidüel NMB’ye (TOFR 0,85–0,90!) bile aşırı hassas olması — mümkünse NMB’siz teknik veya düşük doz Roküronyum + sağlam adductor pollicis’ten kantitatif TOF (göz çevresi DEĞİL!) + Sugammadeks (TOFR ≥ 0,95–1,0); (3) Yıllarca süren disfajiye bağlı kaşeksi, dehidratasyon ve hipoalbüminemi — yüksek protein bağlanan anestezik/opioid dozlarında %30–50 azaltım; (4) İki imza cerrahisi (pitozis onarımında lokal anestezi + sıfır/minimal sedasyon; KBB krikofaringeal miyotomi/Botulinum toksini); (5) Daralmış/fibrotik krikofaringeal sfinkter nedeniyle kör NG/OG tüp ve TEE probunda perforasyon uyarısıdır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — DOLU FARENKS / ASPİRASYON, LMA YASAĞI, TOFR ≥ 0,95 (SUGAMMADEKS) VE KÖR NG / TEE UYARISI',
    message:
      '1) MİDE BOŞ OLSA BİLE VALLEKULA VE PİRİFORM SİNÜSLERDE SALYA / GIDA ARTIĞI BİRİKİR → ASPİRASYON PNÖMONİSİ OPMD’DE #1 ÖLÜM NEDENİDİR! LMA / SGA’DAN KAÇIN, KAFLI ETT + SÜKSİNİLKOLİNSİZ RSI (ROKÜRONYUM + SUGAMMADEKS) VE BAŞ 30–45° YUKARIDA TAM UYANIK EKSTÜBASYON UYGULA! 2) FARİNGEAL KASLAR EN HAFİF REZİDÜEL BLOKTA BİLE (TOFR 0,85–0,90) SESSİZ ASPİRASYON YAPAR → MÜMKÜNSE NMB’SİZ TEKNİK; ZORUNLUYSA DÜŞÜK DOZ ROKÜRONYUM + SAĞLAM ADDUCTOR POLLICIS’TEN TOF (GÖZ ÇEVRESİ DEĞİL!) + SUGAMMADEKS İLE TOFR ≥ 0,95–1,0 DOĞRULA! 3) KAŞEKSİ VE HİPOALBÜMİNEMİDE SERBEST İLAÇ FRAKSİYONU ARTAR → PROPOFOL / SEDASYON / OPİOİD DOZUNU %30–50 AZALT (PİTOZİS CERRAHİSİNDE AĞIR SEDASYON SESSİZ ASPİRASYON YAPAR)! 4) FİBROTİK KRİKOFARİNGEAL DARLIK / DİVERTİKÜL NEDENİYLE KÖR NG / OG TÜP VE TEE PROBU İTERKEN PERFORASYON RİSKİ VARDIR! 5) VOLATİLLER GÜVENLİDİR (MH / AIR DEĞİL), ANCAK SÜKSİNİLKOLİN’DEN KAÇIN!',
  },
  cockpitHighlights: [
    {
      label: 'Dolu Farenks & Aspirasyon',
      value: 'LMA ✕ · Kaflı ETT · RSI!',
      detail: 'Piriform sinüslerde birikim (#1 ölüm: aspirasyon pnömonisi)! İndüksiyon öncesi nazik temizlik + baş yukarı ekstübasyon.',
      tone: 'rose',
    },
    {
      label: 'NMB & Faringeal Hassasiyet',
      value: 'TOFR ≥ 0,95–1,0 · Sugammadeks',
      detail: 'Süksinilkolin ✕ · Volatil güvenlidir ✓ · TOF’u yüz/göz çevresine DEĞİL sağlam adductor pollicis’e tak!',
      tone: 'amber',
    },
    {
      label: 'Malnütrisyon & Hipoalbüminemi',
      value: 'Anestezik Dozunu %30–50 ↓',
      detail: 'Kronik disfaji → kaşeksi, dehidratasyon, hipokalemi, düşük albümin! Pitozis ameliyatında lokal + minimal sedasyon!',
      tone: 'indigo',
    },
    {
      label: 'Kalp Sağlam · KBB & Göz',
      value: 'KMP Tipik Değil · Kör NG ✕',
      detail: 'DMD/DM’den farkı: primer KMP beklenmez! Fibrotik krikofaringeal sfinkterde kör NG/TEE perforasyon riski!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'PABPN1 Gen Mutasyonu ve Seçici Okülofaringeal Tutulum: Otozomal dominant PABPN1 polialanin tekrar artışı, nükleer inklüzyon cisimcikleri oluşturarak 50–60 yaşından sonra belirginleşen iki taraflı levator palpebra superioris (ağır pitozis) ve faringeal konstriktör / krikofaringeal kas (üst özofageal sfinkter gevşeme kusuru + fibrozis) dejenerasyonuna yol açar. İleri evrelerde dil, proksimal omuz/kalça kuşağı kasları da zayıflar.',
    'Piriform Sinüs Göllenmesi ve Sessiz Aspirasyon Fizyolojisi: Faringeal itici güç zayıflarken krikofaringeal sfinkter yeterince açılmaz; yutulan sıvı/gıda ve tükürük vallekula ile piriform sinüslerde göllenir. Bu nedenle standart 6–8 saatlik açlık süresi OPMD hastasını aspirasyondan korumaz; yutma kasları non-depolarizan NMB’lere ve sedatiflere ekstrem hassas olduğundan en hafif rezidüel blok (TOFR 0,85–0,90) dahi sessiz aspirasyon pnömonisi başlatır.',
    'Malnütrisyon, Dehidratasyon ve Hipoalbüminemi Farmakolojisi: İleri disfaji nedeniyle kronik yetersiz beslenme, ciddi kilo kaybı, intravasküler hacim açığı, hipokalemi ve hipoalbüminemi çok sıktır. Düşük albümin yüksek protein bağlanan ajanların (Propofol, Midazolam, Fentanil, Bupivakain) serbest aktif fraksiyonunu artırarak standart dozlarda ani hipotansiyon, aşırı sedasyon ve apne oluşturur.',
    'Kardiyak ve MH / AIR Profili (Diğer Distrofilerden Farkı): OPMD primer bir kardiyomiyopati veya kardiyak iletim bloğu hastalığı DEĞİLDİR (kalp değerlendirmesi hastanın ileri yaşına bağlı rutin KAH/HT komorbiditelerine göre yapılır). Ayrıca gerçek RYR1 Malign Hipertermisi veya DMD benzeri volatil AIR riski taşımaz — Sevofluran/Desfluran ve Propofol TIVA güvenle kullanılabilir; ancak ileri proksimal güçsüzlükte Süksinilkolin’den yine kaçınılır.',
  ],
  severityClassification: {
    title: 'OPMD Klinik Evreleri ve Perioperatif Risk Katmanlaması',
    rows: [
      {
        stage: '1. Erken Evre (İzole İki Taraflı Pitozis · Hafif Katı Gıda Disfajisi)',
        criteria:
          'Belirgin pitozis (baş geriye eğik "astrolog pozisyonu"), yalnızca kuru katı gıdalarda takılma, kilo kaybı ve aspirasyon öyküsü yok',
        anestheticImplication:
          'En sık başvuru pitozis (frontalis askı) cerrahisidir → lokal anestezi + sıfır/minimal sedasyon 1. tercih! Genel anestezi gerekirse kaflı ETT, Süksinilkolin ✕, kornea koruması ve tam derlenme.',
      },
      {
        stage: '2. Orta Evre (Belirgin Disfaji · Piriform Sinüs Göllenmesi · Kilo Kaybı · Hafif Proksimal Güçsüzlük)',
        criteria:
          'Hem katı hem sıvılarda yutma güçlüğü, yemek sonrası öksürük/ıslak ses, kilo kaybı/hipoalbüminemi, krikofaringeal miyotomi veya dilatasyon / Botulinum toksini adayı',
        anestheticImplication:
          'YÜKSEK ASPİRASYON VE İLAÇ AŞIRI DUYARLILIĞI RİSKİ! LMA/SGA KESİNLİKLE ✕! Pre-op hidrasyon/elektrolit düzeltmesi, Propofol/opioid dozunda %30–50 azaltım, kaflı ETT + Süksinilkolinsiz RSI, NMB’siz veya düşük Roküronyum + adductor pollicis TOF + Sugammadeks (TOFR ≥ 0,95)!',
      },
      {
        stage: '3. İleri Evre (Ağır Disfaji · Tekrarlayan Aspirasyon Pnömonisi · Kaşeksi · PEG / Proksimal Güçsüzlük)',
        criteria:
          'İleri malnütrisyon/kaşeksi, tekrarlayan aspirasyon pnömonisi, belirgin dizartri/dil zayıflığı, proksimal ekstremite güçsüzlüğü ve PEG gereksinimi',
        anestheticImplication:
          'EKSTREM ASPİRASYON VE POST-OP SOLUNUM RİSKİ! Günübirlik cerrahi ✕! Pre-op göğüs fizyoterapisi + beslenme/elektrolit optimizasyonu, NMB’siz TIVA veya Sugammadeks (TOFR 1,0), baş 30–45° yukarıda tam uyanık ekstübasyon ve yakın ara YBÜ / YBÜ izlemi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Açlık Tam Olsa Bile “Dolu Farenks” Varsay — LMA/SGA Kullanma, Kaflı ETT ile Aspirasyondan Koru!',
      content:
        'Vallekula ve piriform sinüslerde birikmiş tükürük ve gıda artıkları nedeniyle OPMD hastasında standart açlık süresi aspirasyonu önlemez. Genel anestezide supraglottik hava yollarından (LMA/SGA) kaçın; indüksiyon öncesi hastayı yarı oturur tut, orofarenksi nazikçe temizle ve kaflı endotrakeal tüp ile (Süksinilkolinsiz RSI: Roküronyum + Sugammadeks) hava yolunu güvenceye al!',
    },
    {
      number: 2,
      title: 'Faringeal Kaslar Rezidüel NMB’ye Ekstrem Hassastır — TOFR ≥ 0,95–1,0 (Sugammadeks) Şarttır!',
      content:
        'Normal insanlarda bile TOFR 0,85 yutma refleksini bozarken, OPMD’de en hafif rezidüel blok ölümcül sessiz aspirasyon yapar. Mümkünse NMB’siz teknik (Propofol + Remifentanil veya rejyonal) seç; zorunluysa düşük doz Roküronyum + sağlam adductor pollicis’ten kantitatif TOF (tutulu göz çevresi kasından DEĞİL!) + Sugammadeks ile TOFR ≥ 0,95–1,0 doğrulanmadan ekstübe etme!',
    },
    {
      number: 3,
      title: 'Malnütrisyon, Dehidratasyon ve Hipoalbüminemide İlaç Dozlarını %30–50 Azalt',
      content:
        'Yıllarca süren disfaji hastayı dehidrate, hipokalemik ve hipoalbüminemik bırakır. İndüksiyon öncesi intravasküler hacmi ve elektrolitleri düzelt; yüksek protein bağlanan ilaçların (Propofol, Fentanil, Midazolam, Bupivakain) artmış serbest fraksiyonu nedeniyle standart dozun %50–70’inden başlayarak yavaş titre et!',
    },
    {
      number: 4,
      title: 'İki İmza Cerrahisi: Pitoziste Lokal Anestezi (Ağır Sedasyon ✕!), KBB’de Kör NG / TEE Yasağı!',
      content:
        'Pitozis (frontalis askı) cerrahisinde lokal anestezi + sıfır/minimal sedasyon en güvenli yoldur (derin sedasyon faringeal tonusu yıkıp sessiz aspirasyon yapar; pitozis onarımı sonrası geçici lagoftalmide kornea koruması şarttır!). Krikofaringeal miyotomi, dilatasyon veya genel cerrahide fibrotik üst özofageal sfinkter ve faringeal divertikül olasılığı nedeniyle kör NG/OG tüp ve TEE probu kesinlikle zorlanmamalıdır (perforasyon riski!).',
    },
    {
      number: 5,
      title: 'Volatil Ajanlar Güvenlidir (MH / AIR Değil) — Ama Süksinilkolin’den Kaçın ve MG’den Ayır!',
      content:
        'OPMD gerçek RYR1 Malign Hipertermisi veya DMD-AIR hastalığı olmadığından Sevofluran/Desfluran ve Propofol TIVA güvenle kullanılabilir; ancak ileri proksimal güçsüzlükte Süksinilkolin’den kaçınılır. Klinik olarak pitozis + disfaji ile gelen 50+ yaş hastada Miyastenia Gravis’ten kesin ayırım (genetik PABPN1 vs anti-AChR/MuSK — OPMD’de Piridostigmin etkisizdir ve MgSO₄ mutlak yasağı MG’ye özgüdür!) yapılmalıdır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Hava Yolu ve Aspirasyon Koruması',
      direction: 'up',
      target: 'Kaflı ETT (LMA ✕) · Baş 30–45° yukarıda indüksiyon & ekstübasyon · Tam uyanık refleksler',
      rationale:
        'Piriform sinüs göllenmesi ve krikofaringeal obstrüksiyon nedeniyle aspirasyon pnömonisi 1 numaralı mortalite nedenidir.',
    },
    {
      parameter: 'Nöromusküler Derlenme (Faringeal Güvenlik)',
      direction: 'up',
      target: 'Süksinilkolin ✕ · Adductor pollicis TOF (göz çevresi ✕!) · TOFR ≥ 0,95–1,0 (Sugammadeks)',
      rationale:
        'TOFR < 0,95 düzeyindeki en hafif rezidüel blok faringeal koordinasyonu çökertip sessiz aspirasyona yol açar.',
    },
    {
      parameter: 'Hacim, Elektrolit ve İlaç Doz Titrasyonu (Kaşeksi / Hipoalbüminemi)',
      direction: 'stable',
      target: 'Pre-op övolemi · K⁺ 4,0–4,5 · Albümin < 3,0 g/dL ise Propofol/opioid/LA dozunu %30–50 ↓',
      rationale:
        'Dehidratasyon ve artmış serbest ilaç fraksiyonu standart indüksiyon boluslarında derin hipotansiyon ve uzamış sedasyon yapar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Supraglottik Hava Yolları (LMA / SGA) — Orta–İleri Disfajili OPMD’de',
        detail:
          'Piriform sinüslerde birikmiş tükürük/gıda artıklarına karşı aspirasyon koruması sağlamaz.',
        alternative: 'Kaflı endotrakeal tüp (ETT) veya uygun cerrahide sedasyonsuz lokal/rejyonal anestezi.',
      },
      {
        agent: 'Derin Sedasyon (Özellikle Pitozis / Göz Cerrahisinde Benzodiazepin + Opioid Kombinasyonu)',
        detail:
          'Korumasız hava yolunda faringeal tonusu ve öksürük refleksini söndürerek sessiz intraoperatif aspirasyona yol açar.',
        alternative: 'Topikal/lokal anestezi + sıfır/minimal titre sedasyon (veya genel anestezi gerekiyorsa kaflı ETT!).',
      },
      {
        agent: 'Süksinilkolin — Kaçınılması Gereken Ajan',
        detail:
          'İleri proksimal kas güçsüzlüğü ve olası denervasyon benzeri ekstrajonksiyonel AChR artışı nedeniyle hiperkalemi riski taşır.',
        alternative: 'NMB’siz teknik veya RSI gerekirse Roküronyum (+ Sugammadeks).',
      },
      {
        agent: 'Kör NG / OG Tüp ve TEE Probu Zorlaması',
        detail:
          'Fibrotik daralmış krikofaringeal sfinkter ve eşlik edebilen faringeal divertikül nedeniyle iyatrojenik faringeal/özofageal perforasyon riski yüksektir.',
        alternative: 'Yalnızca kesin zorunluysa endoskopik veya laringoskopik doğrudan görüş altında nazik yerleştirme.',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Nöromusküler Blokerler (Roküronyum, Veküronyum, Sisatrakuryum)',
        detail:
          'Faringeal kaslar NMB’ye son derece duyarlıdır → mümkünse hiç verme; zorunluysa düşük doz Roküronyum + sağlam adductor pollicis TOF + Sugammadeks (TOFR ≥ 0,95–1,0)!',
      },
      {
        agent: 'Yüksek Protein Bağlanan İlaçlar (Propofol, Midazolam, Fentanil, Bupivakain) — Hipoalbüminemide',
        detail:
          'Kronik malnütrisyonda düşük albümin serbest ilaç fraksiyonunu artırır → %30–50 azaltılmış dozla yavaş titre et; lokal anestezik toplam doz sınırına (LAST!) ekstra dikkat et.',
      },
      {
        agent: 'Uzun Etkili Opioidler ve Postoperatif Sedatifler',
        detail:
          'Postoperatif yutma ve öksürük koruyucu reflekslerini zayıflatıp geç aspirasyon pnömonisi tetikler → multimodal non-opioid/rejyonal analjezi öncelikli!',
      },
    ],
    preferred: [
      {
        agent: 'Lokal veya Rejyonal Anestezi (Pitozis Onarımı · Katarakt · Ekstremite Cerrahilerinde 1. Tercih)',
        detail:
          'Hava yolu reflekslerini tamamen koruyarak aspirasyon riskini en aza indirir (ağır sedasyon eklemeden!).',
      },
      {
        agent: 'NMB’siz Propofol + Remifentanil TIVA veya O₂ / Hava + Sevofluran (Kaflı ETT ile)',
        detail:
          'OPMD gerçek MH/AIR hastalığı olmadığı için her ikisi de güvenlidir; hızlı derlenme ve rezidüel bloksuz uyanma sağlar.',
      },
      {
        agent: 'Düşük Doz Roküronyum + Adductor Pollicis TOF + Sugammadeks (NMB veya RSI Zorunluysa)',
        detail:
          'Faringeal yutma kaslarında tam derlenmeyi (TOFR ≥ 0,95–1,0) en güvenilir biçimde garanti eder.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'İleri Yaş Kardiyovasküler / Kronik İlaçlar (Ağızdan Yutamama Riski!)',
        action: 'individualize',
        actionLabel: 'BÜYÜK TABLETLERİ YUTMAYA ZORLAMA — SIVI / EZİLEBİLİR VEYA IV EŞDEĞER KULLAN',
        timing: 'Ameliyat sabahı zorunlu ilaçlar (Beta-bloker vb.) aspirasyon riski yaratmayan formda veya IV verilir.',
        rationale: 'Sabah büyük tablet + su yutma çabası doğrudan aspirasyon veya piriform sinüs takılması yapabilir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Aspirasyon Pnömonisi, Yeni Ateş / Pürülan Balgam veya Düzeltilmemiş Ağır Dehidratasyon / Elektrolit Bozukluğu',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ EN AZ 4–6 HAFTA ERTELE VE OPTİMİZE ET',
      detail:
        'Aspirasyon pnömonisi zemininde genel anestezi mortaliteyi dramatik artırır; önce enfeksiyon tedavisi, hidrasyon ve elektrolit düzeltmesi tamamlanır.',
    },
    {
      condition: 'İleri Disfajiye Bağlı Ağır Kaşeksi / Beslenme Bozukluğu (Elektif Büyük Cerrahi Öncesi)',
      decision: 'individualize',
      decisionLabel: 'PRE-OP BESLENME / KBB (KRİKOFARİNGEAL) OPTİMİZASYONU DEĞERLENDİR',
      detail:
        'Gerekirse büyük elektif cerrahi öncesi beslenme desteği veya KBB müdahalesiyle aspirasyon ve hipoalbüminemi riski azaltılır.',
    },
    {
      condition: 'Stabil OPMD (Aktif Pnömoni Yok, Elektrolitler/Hacim Optimize, Aspirasyon & Sugammadeks Planı Hazır)',
      decision: 'proceed',
      decisionLabel: 'ASPİRASYON KALKANI VE REZİDÜEL BLOKSUZ PROTOKOLLE DEVAM',
      detail:
        'Lokal/rejyonal veya kaflı ETT + NMB’siz/Sugammadeks (TOFR ≥ 0,95) + baş yukarı uyanık ekstübasyonla güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Disfaji şiddetini ayrıntılı derecelendir: Katı mı sıvı mı takılıyor, yemek sırasında öksürük/boğulma/ıslak ses, son 6 ayda kilo kaybı, tekrarlayan pnömoni öyküsü ve geçirilmiş krikofaringeal miyotomi / Botulinum toksini enjeksiyonu (son 2–4 haftada Botulinum yapıldıysa geçici disfaji artışı olabilir!).',
        'Pitozis derecesini, geçirilmiş pitozis ameliyatına bağlı mevcut lagoftalmiyi (göz kapanma kusuru!) ve kompansatuvar servikal ekstansiyon ("astrolog pozisyonu" — kronik boyun ağrısı/sertliği!) durumunu muayene et.',
        'Proksimal omuz/kalça kası gücünü, öksürük etkinliğini ve 50+ yaş grubuna ait rutin kardiyak/pulmoner komorbiditeleri değerlendir.',
      ],
      diagnosticsAndLabs: [
        'Laboratuvar (Kaşeksi / Disfaji Paneli): Albümin, prealbümin/total protein, Na⁺/K⁺/Mg²⁺/Ca²⁺, üre/kreatinin (dehidratasyon!), hemogram ve koagülasyon.',
        'Akciğer Grafisi (orta–ileri disfaji veya pnömoni öyküsünde gizli aspirasyon infiltratı taraması!) ve 50+ yaş rutin 12 derivasyonlu EKG (primer KMP beklenmediğinden rutin EKO yalnız yaş/kardiyak semptom endikasyonuyla!).',
        'Ağır proksimal güçsüzlük veya tekrarlayan pnömonide SFT (FVC) ve oda havası SpO₂.',
      ],
      optimizationAndConsults: [
        'Preoperatif Hidrasyon & Elektrolit Düzeltmesi: Açlık süresinde dehidratasyonu önlemek için erken dengeli IV sıvı başla; sabah ilaçlarını büyük tabletlerle yutturma!',
        'Aspirasyon profilaksisi (IV PPI / H₂ bloker, gerektiğinde sodyum sitrat; ağız içi sekresyon için indüksiyon öncesi nazik temizlik).',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Pitozis Onarımı (Frontalis Askı) / Katarakt / Uygun Ekstremite Cerrahisi: 1. tercih lokal/rejyonal anestezi + sıfır/minimal sedasyon (derin sedasyon ✕ — sessiz aspirasyon!).',
        'Krikofaringeal Miyotomi / Endoskopik Dilatasyon / Majör Cerrahiler: Kaflı ETT ile genel anestezi (LMA ✕!) — NMB’siz Propofol + Remifentanil TIVA (veya Sevofluran) ya da düşük doz Roküronyum + Sugammadeks.',
      ],
      monitoringAndAccess: [
        'Kantitatif TOF Monitörü: Mutlaka sağlam adductor pollicis (ulnar sinir) üzerine yerleştir — tutulu göz/yüz kasına (orbicularis oculi) TAKMA!',
        'Standart ASA monitörizasyonu + kor vücut ısısı + aktif ısıtma (kaşektik hastada hızlı hipotermi!); büyük cerrahide invaziv arter.',
      ],
      airwayManagement: [
        'Baş 30–45° yukarıda preoksijenasyon + indüksiyon öncesi orofarenkste birikmiş tükürük/mukusu nazikçe aspire et.',
        'Kaflı ETT ile Süksinilkolinsiz RSI (düşük–orta doz Roküronyum + el altında Sugammadeks); krikoid bası fibrotik/daralmış krikofaringeal sfinkterde anatomiyi bozabileceğinden görüşü engelliyorsa gevşet!',
        'Kör NG/OG tüp ve TEE probunu ASLA zorlama!',
      ],
      inductionAndMaintenance: [
        'Hipoalbüminemi ve kaşeksi varsa Propofol/opioid/sedatif indüksiyon dozlarını %30–50 azaltarak yavaş titre et.',
        'Göz Koruması: Özellikle önceki pitozis ameliyatına bağlı lagoftalmi varsa indüksiyonda bol yapay gözyaşı jeli + nazik tam göz bantlaması yap.',
        'Volatil (Sevofluran) veya TIVA güvenle sürdürülebilir; NMB gereksizse hiç verme.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Akciğer koruyucu ventilasyon (VT 6–8 mL/kg PBW, PEEP 5 cmH₂O, normokapni).',
        'Pozisyonlama: Kaşektik hastada tüm kemik çıkıntıları özenle yastıklanır; kronik "astrolog pozisyonu" boyun sertliğinde aşırı servikal manipülasyondan kaçınılır.',
      ],
      emergenceAndExtubation: [
        'Yalnızca TAM UYANIK, normotermik, güçlü öksürük/yutma refleksleri geri dönmüş, orofarenks nazikçe temizlenmiş ve sağlam adductor pollicis’ten TOFR ≥ 0,95–1,0 (Sugammadeks ile!) doğrulanmışken baş 30–45° yukarıda ekstübe et!',
        'Güçlü antiemetik profilaksi (PONV + kusma = yüksek aspirasyon riski!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta–ileri disfajili OPMD hastaları derlenme odasında ve serviste baş 30–45° yukarıda, yakın SpO₂, ıslak ses/öksürük ve sekresyon izlemi altında tutulur (ileri kaşeksi/tekrarlayan pnömoni öyküsünde ilk 24 saat ara YBÜ / YBÜ!).',
        'Oral sıvı/gıda başlangıcı yutma refleksi tam oturmadan acele edilmez (krikofaringeal miyotomi sonrası cerrahın yutma/kontrast protokolüne uyulur!).',
      ],
      analgesiaStrategy: [
        'Opioid koruyucu multimodal analjezi: IV Parasetamol + lokal infiltrasyon / rejyonal blok + (yaş/böbrek uygunsa) NSAİİ; sedatize eden yüksek doz opioidlerden kesinlikle kaçın!',
      ],
      delayedComplicationsAndResumeMeds: [
        'İlk 24–72 saatte sessiz aspirasyon pnömonisi (yeni ateş, taşipne, SpO₂ düşüşü, bazal raller) ve (krikofaringeal miyotomi sonrası) boyun hematomu/mediastinit/perforasyon açısından yakın izlem yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'opmd-aspiration-shield',
      title: 'Piriform Sinüs Göllenmesi, LMA Yasağı ve TOFR ≥ 0,95 (Sugammadeks) Aspirasyon Kalkanı',
      badge: '1 Numaralı Risk',
      tone: 'rose',
      items: [
        'Açlık Neden Yetmez?: Zayıf faringeal kasılma ve açılmayan krikofaringeal sfinkter yüzünden tükürük ve gıda artıkları vallekula/piriform sinüslerde birikir → mide boş olsa bile indüksiyon ve ekstübasyonda kolayca trakeaya kaçar.',
        'Hava Yolu Kuralı: Orta–ileri disfajide LMA/SGA kullanma; kaflı ETT + baş yukarı indüksiyon + Süksinilkolinsiz RSI + güçlü PONV profilaksisi + tam uyanık ekstübasyon!',
        'Sugammadeks Zorunluluğu: Faringeal kaslarda TOFR 0,85–0,90 dahi sessiz aspirasyon yapar → NMB kullanıldıysa mutlaka sağlam adductor pollicis TOF’u ile TOFR ≥ 0,95–1,0 doğrulanmalıdır.',
      ],
    },
    {
      id: 'opmd-signature-surgeries',
      title: 'İki İmza Cerrahisi: Pitozis Onarımı ve Krikofaringeal Miyotomi / Botulinum Toksini',
      badge: 'Göz & KBB',
      tone: 'indigo',
      items: [
        'Pitozis (Frontalis Askı) Cerrahisi: En güvenli yaklaşım lokal anestezi + sıfır/minimal sedasyondur! Ağır benzodiazepin/opioid sedasyonu faringeal tonusu yıkıp sessiz aspirasyon yapar; ameliyat sonrası geçici/kalıcı lagoftalmi gelişebileceğinden kornea jeli şarttır.',
        'Krikofaringeal Miyotomi / Endoskopik Dilatasyon / Botulinum Toksini: İleri disfajiyi rahatlatmak için yapılır; bu hastalar en kaşektik ve en yüksek aspirasyon riskli gruptur (Botulinum toksini sonrası ilk günlerde geçici yutma kötüleşmesi ve miyotomide boyun hematomu/özofagus perforasyonu izlenir!).',
      ],
    },
    {
      id: 'opmd-malnutrition-volatiles-tof',
      title: 'Malnütrisyon / Hipoalbüminemi Doz Ayarı, Volatil Güvenliği ve Yüz TOF Tuzağı',
      badge: 'Farmakoloji',
      tone: 'amber',
      items: [
        'Hipoalbüminemi Etkisi: Kronik yetersiz beslenmede düşük albümin Propofol, Fentanil, Midazolam ve Bupivakain’in serbest fraksiyonunu artırır → dozları %30–50 azaltıp yavaş titre et.',
        'Volatil Güvenliği: OPMD gerçek MH veya DMD-AIR hastalığı değildir; Sevofluran ve TIVA güvenle kullanılabilir (yalnız Süksinilkolin’den kaçınılır).',
        'Göz Çevresi TOF Tuzağı: Levator palpebra ve periorbital kaslar tutulu olduğu için TOF monitörizasyonu asla göz çevresinden değil, sağlam adductor pollicis’ten yapılmalıdır!',
      ],
    },
    {
      id: 'opmd-vs-mg-ng-warning',
      title: 'OPMD vs Miyastenia Gravis Ayırıcı Tanısı ve Kör NG / TEE Perforasyon Uyarısı',
      badge: 'Ayırıcı Tanı',
      tone: 'sky',
      items: [
        'OPMD vs Miyastenia Gravis: İkisi de pitozis + disfaji ile gelir! Ancak OPMD 50+ yaşta sinsi, simetrik, gün içi dalgalanmasız, aile öykülü (PABPN1) ilerler ve Piridostigmin’e yanıt vermez; MG’deki mutlak MgSO₄ ve florokinolon yasağı nöromusküler kavşak hastalığı olan MG’ye özgüdür (OPMD’de primer sorun kas lifi dejenerasyonudur, ancak yine de NMB hassasiyeti ortaktır!).',
        'Kör NG / TEE Perforasyon Riski: Daralmış fibrotik üst özofageal sfinkter ve faringeal divertikül nedeniyle kör NG/OG tüp veya TEE probu iterken dirençle karşılaşılırsa ASLA zorlama!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İndüksiyon veya Ekstübasyon Sırasında Akut Orofaringeal Aspirasyon / Laringospazm Krizi',
    subtitle: 'Ani Öksürük / Laringospazm · Desatürasyon · Pik Basınç Artışı · Aspirasyon Materyali',
    triggers: [
      'Piriform sinüslerde birikmiş sekresyon/gıda artıklarının indüksiyon, derin sedasyon (pitozis cerrahisi!) veya ekstübasyonda aspire edilmesi',
      'TOFR < 0,95 rezidüel faringeal blok veya postoperatif kusma (PONV)',
      'Krikofaringeal miyotomi sonrası gelişen boyun hematomu veya faringeal ödem',
    ],
    recognition: [
      'İndüksiyon/sedasyon/ekstübasyonda ani SpO₂ düşüşü, hışıltı, laringospazm, öksürük nöbeti, orofarenkste sıvı/gıda görünmesi veya artan hava yolu basıncı',
      'Krikofaringeal miyotomi sonrası boyunda hızla büyüyen şişlik, stridor ve disfoni (boyun hematomu!)',
    ],
    immediateSteps: [
      '1. BAŞI YAN ÇEVİR / TRENDELENBURG + HIZLI OROFARİNGEAL ASPİRASYON: FiO₂ %100 ver, geniş uçlu aspiratörle ağız ve farenksi derhal temizle; henüz entübe değilse kaflı ETT ile hava yolunu hemen güvenceye al (Süksinilkolin ✕ — Roküronyum + Sugammadeks hazır!).',
      '2. ENTÜBASYON SONRASI TRAKEAL TEMİZLİK: Pozitif basınçlı ventilasyondan önce ETT içinden hızlıca aspire et (partikülleri distale itmeden!), akciğer koruyucu ventilasyon (VT 6 mL/kg PBW · PEEP 5–8 cmH₂O) ve bronkospazm varsa inhale Salbutamol uygula; rutin ampirik antibiyotik hemen başlama (kimyasal pnömonit izlemi!).',
      '3. REZİDÜEL BLOK ŞÜPHESİNDE (EKSTÜBASYON SONRASI): Sağlam adductor pollicis’ten TOF kontrol et ve Roküronyum kullanıldıysa DERHAL Sugammadeks uygula!',
      '4. KRİKOFARİNGEAL MİYOTOMİ SONRASI BOYUN HEMATOMUNDA: Stridor/bası varsa derhal cerrahi dikişleri açıp hematomu boşalt, acil entübasyon ve cerrahi hemostaz sağla!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=chemical-pneumonitis',
    portalEmergencyLabel: 'Kimyasal Pnömonit / Aspirasyon Yönetimi Protokolünü Aç',
  },
  quickChecklist: [
    'Disfaji şiddeti, kilo kaybı, tekrarlayan pnömoni ve son KBB müdahaleleri (miyotomi / Botulinum toksini) sorgulandı.',
    'Pre-op albümin, elektrolitler (K⁺!) ve hidrasyon kontrol edildi; hipoalbüminemide Propofol/opioid/LA dozları %30–50 azaltıldı.',
    'Pitozis/göz cerrahisinde lokal anestezi + sıfır/minimal sedasyon seçildi; genel anestezide LMA/SGA yasaklanıp kaflı ETT + Süksinilkolinsiz RSI planlandı.',
    'TOF monitörü göz çevresine DEĞİL sağlam adductor pollicis’e takıldı; NMB gerekirse düşük doz Roküronyum + Sugammadeks (TOFR ≥ 0,95–1,0) hazırlandı.',
    'Kör NG/OG tüp ve TEE probu zorlama yasağı teyit edildi; lagoftalmi varsa göz jeli + tam kapalı bantlama yapıldı.',
    'Güçlü PONV profilaksisi, baş 30–45° yukarıda tam uyanık ekstübasyon ve (orta–ileri disfajide) post-op yakın solunum/aspirasyon izlemi organize edildi.',
  ],
  contextualLinks: [
    {
      label: 'Miyastenia Gravis (Pitozis + Disfaji #1 Ayırıcı Tanı & NMB Farkı)',
      href: '#arac=comorbidities&sub=myasthenia-gravis',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Kimyasal Pnömonit / Aspirasyon (Perioperatif Aspirasyon Yönetimi)',
      href: '#arac=comorbidities&sub=chemical-pneumonitis',
      badge: 'Solunum · Acil',
    },
    {
      label: 'Fasiyoskapulohumeral MD — FSHD (Yüz TOF & Lagoftalmi Karşılaştırması)',
      href: '#arac=comorbidities&sub=facioscapulohumeral-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Distal Kas Distrofisi — DD (MATR3 Vokal Kord & Disfaji Ayrımı)',
      href: '#arac=comorbidities&sub=distal-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Preoperatif Pulmoner Risk & Solunum Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-op Modül',
    },
    {
      label: 'Roküronyum (Süksinilkolinsiz RSI & Düşük Doz Titrasyon)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks (Faringeal Kaslarda TOFR ≥ 0,95–1,0 Garantisi)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Orphanet (ORPHA:270) & OrphanAnesthesia — Anaesthesia recommendations for Oculopharyngeal muscular dystrophy.',
      type: 'orphan',
      note: 'Piriform sinüs aspirasyon riski, LMA yasağı, Sugammadeks ile TOFR ≥ 0,95, malnütrisyon/hipoalbüminemi doz ayarı ve volatil güvenliği.',
    },
    {
      citation:
        'Trollet C, Bouazza E, Brais B, et al. Oculopharyngeal Muscular Dystrophy (GeneReviews). University of Washington, Seattle; Updated 2023.',
      type: 'guideline',
      note: 'PABPN1 genetiği, pitozis (frontalis askı), krikofaringeal miyotomi/Botulinum toksini, aspirasyon pnömonisi ve normal kardiyak profil.',
    },
    {
      citation:
        'Christopher K, Horkan C, Patterson RB, Yodice PC / Caron MJ, et al. Anesthetic management of patients with oculopharyngeal muscular dystrophy: pharyngeal sensitivity to NMB and aspiration prevention. Can J Anaesth / J Clin Anesth.',
      type: 'trial',
      note: 'OPMD’de faringeal kasların non-depolarizan NMB’lere yüksek hassasiyeti, Sugammadeks başarısı ve pitozis cerrahisinde lokal anestezi üstünlüğü.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Oculopharyngeal Muscular Dystrophy & Residual Neuromuscular Blockade.',
      type: 'textbook',
      note: 'Rezidüel blokta faringeal disfonksiyon (TOFR < 0,90–0,95), adductor pollicis monitörizasyonu ve aspirasyon pnömonisi önleme.',
    },
  ],
};
