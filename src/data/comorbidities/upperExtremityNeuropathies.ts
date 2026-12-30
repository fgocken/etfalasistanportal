import { ComorbidityDefinition } from '../../types/comorbidities';

export const upperExtremityNeuropathies: ComorbidityDefinition = {
  id: 'upper-extremity-neuropathies',
  name: 'Üst Ekstremite Periferik Sinir Nöropatileri — Brakiyal Pleksus, Ulnar Nöropati & Karpal Tünel (ASA Pozisyonlama, Double-Crush & ATTR Kırmızı Bayrak)',
  englishName: 'Brachial Plexus Neuropathy, Ulnar Neuropathy & Carpal Tunnel Syndrome',
  shortCode: 'Üst Ekstremite Nöropatileri',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler'],
  aliases: [
    'Brachial Plexus Neuropathy',
    'Brakiyal Pleksus Nöropatisi',
    'Brakiyal Pleksopati',
    'Parsonage-Turner Sendromu',
    'Nöraljik Amiyotrofi',
    'Torasik Çıkış Sendromu',
    'TOS',
    'Ulnar Neuropathy',
    'Ulnar Nöropati',
    'Kubital Tünel Sendromu',
    'Carpal Tunnel Syndrome',
    'Karpal Tünel Sendromu',
    'CTS',
    'Median Sinir Sıkışması',
    'Double-Crush',
    'ASA Pozisyonlama',
  ],
  tags: [
    {
      label: 'ASA Closed Claims #1 (Ulnar) & #2 (Brakiyal Pleksus): Abdüksiyon ≤ 90°, Supinasyon/Nötr Ön Kol & Omuz Desteği ✕!',
      tone: 'rose',
    },
    {
      label: 'ASRA Double-Crush: Rejyonal Mutlak ✕ Değil (Yazılı Defisit Kaydı · USG · Adrenalinsiz Düşük LA) · Parsonage-Turner’da İnterskalen ✕!',
      tone: 'amber',
    },
    {
      label: 'Ulnar Nöropatide Sağlam Koldan TOF · Etkilenen Kolda NIBP / Radial Bilek Hiperekstansiyonu / Turnike Koruması!',
      tone: 'indigo',
    },
    {
      label: 'Gizli Kırmızı Bayraklar: Bilateral Karpal Tünel = Kardiyak ATTR Amiloidoz! · Parsonage-Turner = Frenik / Diyafram Felci!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'ASA 2018 Perioperatif Periferik Nöropati Kılavuzu · ASRA 2015 · Stoelting’s 8e',
  summary:
    'Brakiyal pleksus nöropatisi (travmatik, Parsonage-Turner / nöraljik amiyotrofi, radyoterapi/Pancoast tümörü, torasik çıkış sendromu), ulnar nöropati (kubital tünel) ve karpal tünel sendromu (median sinir), hem önceden var olan “double-crush” zemininde kalıcı perioperatif sinir hasarına (ASA Closed Claims #1 ve #2) açık olmaları hem de gizli sistemik hastalıkları haber vermeleri nedeniyle anestezi pratiğinde kritik önem taşır. Güvenli yönetim; ASA pozisyonlama kurallarının eksiksiz uygulanması, bazal defisitlerin yazılı belgelenmesi, sağlam koldan TOF/arter/NIBP seçimi, USG kılavuzlu düşük doz rejyonal kararları ve bilateral karpal tünelde ATTR kardiyak amiloidoz ile Parsonage-Turner’da frenik sinir felcinin dışlanmasını gerektirir.',
  redFlagBanner: {
    title: 'Üst Ekstremite Periferik Sinir Nöropatilerinde 5 Kritik Anestezi Tuzağı',
    message:
      '1) ASA pozisyonlama kurallarına uyulmaması (en sık medikolegal sinir hasarı!): Supin veya pron pozisyonda kolun > 90° abdüksiyonu, başın karşı tarafa aşırı çevrilmesi, Trendelenburg’da omuz destekleri (shoulder braces) brakiyal pleksusu gererken; ön kol pronasyonu ve pedlenmemiş kubital tünel basısı ulnar siniri hızla hasarlar. 2) Bazal defisitlerin yazılı belgelenmemesi ve ASRA “double-crush” riski: Mevcut nöropatisi olan ekstremitede blok öncesi motor/duyu muayenesi mutlaka yazılı kaydedilir; blok yapılacaksa yalnızca USG kılavuzluğu, düşük enjeksiyon basıncı ve düşük konsantrasyonlu adrenalinsiz lokal anestezik seçilir, brakiyal pleksopatide interskalen bloktan kaçınılır. 3) TOF, NIBP, radial arter ve turnike hataları: Ulnar nöropatili koldan yapılan adductor pollicis TOF’u yanıltıcı sonuç verir (sağlam koldan TOF!); etkilenen brakiyal pleksus koluna NIBP/turnike konmaz; karpal tünelde aşırı bilek hiperekstansiyonlu radial arter kanülasyonu median siniri akut sıkıştırır. 4) Bilateral karpal tünel sendromu kırmızı bayrağı = gizli ATTR kardiyak amiloidoz: Özellikle > 60 yaş erkekte bilateral CTS (+ lomber stenoz / biseps rüptürü) kardiyak amiloidozun 5–10 yıl önceki ilk bulgusu olabilir; EKG voltaj-kütle uyumsuzluğu ve KY bulguları mutlaka taranır. 5) Parsonage-Turner sendromunda gizli frenik sinir paralizisi: İdiyopatik brakiyal pleksopatide %7–10 oranında tek veya çift taraflı diyafram felci eşlik eder; preop supin ortopne sorgulanır ve interskalen/supraklaviküler blok kesinlikle yapılmaz.',
  },
  cockpitHighlights: [
    {
      label: 'Brakiyal Pleksus (ASA #2)',
      value: 'Abdüksiyon ≤ 90° · Omuz Desteği ✕',
      detail: 'Baş nötr, Trendelenburg’da omuz desteği MUTLAK ✕, lateralde göğüs kafesi altına aksiller rulo! Parsonage-Turner’da diyafram/frenik taraması!',
      tone: 'rose',
    },
    {
      label: 'Ulnar Sinir (ASA #1)',
      value: 'Ön Kol Supin / Nötr · Sağlam TOF',
      detail: 'Supinde ön kol pronasyonu kubital tüneli ezer! Dirsek < 90° + kalın jel ped; TOF’u daima sağlam koldan ölç!',
      tone: 'amber',
    },
    {
      label: 'Karpal Tünel (Median)',
      value: 'Bilek Nötr · Bilateral = ATTR!',
      detail: 'Radial arter için aşırı bilek hiperekstansiyonu ✕! > 60 yaş bilateral CTS’de gizli ATTR kardiyak amiloidoz, hipotiroidi ve akromegali tara!',
      tone: 'indigo',
    },
    {
      label: 'ASRA Double-Crush',
      value: 'Yazılı Kayıt · USG · Adrenalinsiz LA',
      detail: 'Mevcut nöropatide blok mutlak ✕ değil (brakiyal pleksopatide interskalen ✕!), ancak yazılı onam, USG, düşük basınç ve düşük LA şart!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Brakiyal Pleksus Nöropatisi (C5–T1) & Gerilme Biyomekaniği: Brakiyal pleksus proksimalde transvers çıkıntılara, distalde aksiller fasyaya sabitlendiğinden sinir traksiyonuna karşı en kırılgan pleksustur. Kolun > 90° abdüksiyonu + dış rotasyonu, başın karşı tarafa lateral fleksiyonu, dik Trendelenburg’da omuz destekleri, sternotomi retraksiyonu (C8–T1 alt trunkus!) ve lateralde aksiller rulosuz bası saatler içinde ağır pleksopati yapar. Ayrıca Parsonage-Turner sendromunda (idiyopatik nöraljik amiyotrofi) %7–10 oranında frenik sinir/diyafram felci eşlik eder; radyoterapi veya Pancoast tümörü de pleksusu fibrozis/invazyonla hasarlar.',
    'Ulnar Nöropati (Kubital Tünel — En Sık Perioperatif Sinir Hasarı #1): Ulnar sinir dirsekte medial epikondil arkasında (kubital tünel) yüzeyel ve kemik üzerinde seyreder. Ön kol pronasyonda bırakıldığında sinir doğrudan ameliyat masasına veya kol tahtasına sıkışır; > 90° dirsek fleksiyonu ve sıkı gövde yanına sıkıştırma (tucking) sinir içi iskemiyi artırır. İleri yaş, erkek cinsiyet, aşırı zayıflık veya obezite, diyabet ve önceden asemptomatik kubital tünel darlığı en güçlü risk faktörleridir.',
    'Karpal Tünel Sendromu (Median Sinir) & Sistemik Kırmızı Bayraklar: Fleksör retinakulum altında median sinir kompresyonu toplumun %3–5’inde görülür. Anestezist için iki kritik yönü vardır: (1) cerrahi sırasında aşırı el bileği hiperekstansiyonu (radial arter kanülasyonu!) veya yüksek basınçlı/uzun turnike “double-crush” hasarını tetikler; (2) özellikle ileri yaşta bilateral CTS, lomber spinal stenoz ve biseps tendon rüptürüyle birlikteyse gizli ATTR kardiyak amiloidozun (EKG düşük voltaj + kalın LV!) klasik öncül işaretidir; ayrıca hipotiroidi, akromegali (zor hava yolu!) ve gebelik eşlikçisidir.',
    '“Double-Crush” Fenomeni (Upton & McComas): Proksimalde (ör. servikal radikülopati / brakiyal pleksus) veya distalde (karpal/kubital tünel) aksonal taşınması bozulmuş bir sinir, ikinci bir mekanik bası, turnike iskemisi veya yüksek konsantrasyonlu/adrenalinli lokal anestezik maruziyetinde sağlıklı bir sinirden çok daha kolay kalıcı hasar görür.',
  ],
  severityClassification: {
    title: 'Üst Ekstremite Periferik Nöropatileri — Klinik Alt Tipler ve Perioperatif Koruma Planı',
    rows: [
      {
        stage: 'Brakiyal Pleksus Nöropatisi (Travma · Radyoterapi · Pancoast · TOS · Parsonage-Turner)',
        criteria:
          'Omuz/kol güçsüzlüğü, skapular kanatlanma, kol/elde dermatomal uyuşma veya nöropatik ağrı; Parsonage-Turner’da olası ortopne (frenik felç!).',
        anestheticImplication:
          'Etkilenen koldan interskalen/supraklaviküler blok, NIBP, turnike ve > 90° abdüksiyon ✕! Parsonage-Turner’da supin ortopne/akciğer grafisi (diyafram elevasyonu!) ve Pancoast’ta Horner/hava yolu taranır!',
      },
      {
        stage: 'Ulnar Nöropati (Kubital Tünel Sendromu / Guyon Kanalı)',
        criteria:
          '4. ve 5. parmakta parestezi/uyuşma, el intrinsik kas zayıflığı/pençe el, Tinel bulgusu veya geçirilmiş ulnar transpozisyon.',
        anestheticImplication:
          'TOF monitörizasyonu mutlaka SAĞLAM koldan! Supinde ön kol supinasyon/nötr, dirsek fleksiyonu < 90°, kalın jel kubital ped; ulnar oluk üzerinden yüksek enjeksiyon basınçlı blok ✕!',
      },
      {
        stage: 'Karpal Tünel Sendromu — İzole Tek Taraflı / İdiyopatik',
        criteria:
          'İlk 3,5 parmakta noktürnal parestezi, tenar atrofi (ileri evrede); sistemik hastalık bulgusu yok.',
        anestheticImplication:
          'El bileği nötr pozisyonda desteklenir (aşırı hiperekstansiyonlu radial arter kanülasyonu ✕ — mümkünse karşı el bileği!); USG kılavuzlu düşük konsantrasyonlu adrenalinsiz rejyonal blok güvenlidir.',
      },
      {
        stage: 'Bilateral Karpal Tünel Sendromu (+ Sistemik Kırmızı Bayraklar)',
        criteria:
          '> 60 yaş bilateral CTS (+ kalın LV / düşük QRS voltajı / AF / AV blok = ATTR amiloidoz?) veya akromegali / hipotiroidi / diyabet / RA.',
        anestheticImplication:
          'ALTTA YATAN SİSTEMİK HASTALIĞI TARA! Kardiyak amiloidoz (EKG + EKO!), akromegali (zor hava yolu!) veya hipotiroidi dışlanmadan majör cerrahiye girilmez!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'ASA Pozisyonlama Altın Kuralları — Brakiyal Pleksus (≤ 90°) & Ulnar Sinir (Supinasyon / Nötr)',
      content:
        'Supin pozisyonda kol tahtasındaki kol kesinlikle ≤ 90° abdüksiyonda ve ön kol supinasyonda veya nötrde (asla pronasyonda değil!) konumlandırılır. Kol gövde yanında toplanacaksa (tucking) ön kol başparmak yukarı gelecek şekilde nötr tutulur ve dirsek altına kalın jel ped konur. Dik Trendelenburg’da omuz destekleri (shoulder braces) kesinlikle kullanılmaz (kaymayan yatak pedi tercih edilir); lateral dekübit pozisyonda aksiller rulo aksillanın içine değil, hemen kaudalindeki göğüs duvarı altına yerleştirilir.',
    },
    {
      number: 2,
      title: 'Preoperatif Medikolegal Yazılı Nörolojik Belgeleme (Olmazsa Olmaz!)',
      content:
        'Perioperatif periferik sinir hasarı anestezi davalarının en üst sıralarındadır. Önceden ulnar, median veya brakiyal pleksus defisiti bulunan her hastada etkilenen kas gücü, duyu kaybı dağılımı ve varsa geçirilmiş sinir ameliyatı/EMG sonucu ameliyat öncesi anestezi formuna ayrıntılı olarak yazılı kaydedilir ve hastayla paylaşılır.',
    },
    {
      number: 3,
      title: 'ASRA “Double-Crush” Rejyonal Anestezi Kararı — USG + Düşük LA + İnterskalen Sınırı!',
      content:
        'Karpal tünel veya hafif-orta ulnar nöropatide distal/aksiller periferik sinir bloğu mutlak kontrendike değildir; ancak (1) yalnızca ultrasonografi kılavuzluğu (intranöral enjeksiyon ve yüksek açılış basıncı > 15–20 psi ✕!), (2) en düşük etkin lokal anestezik konsantrasyonu ve (3) nöral kan akımını azaltan adrenalinden kaçınma şarttır. Aktif brakiyal pleksopati, radyoterapi pleksopatisi veya Parsonage-Turner sendromunda ise interskalen/supraklaviküler bloktan (double-crush + frenik felç!) kaçınılır.',
    },
    {
      number: 4,
      title: 'TOF, NIBP, Radial Arter & Turnike Koruması (Daima Sağlam Ekstremiteyi Seç!)',
      content:
        'Ulnar nöropatili koldan ölçülen adductor pollicis TOF’u hatalı rezidüel blok veya yalancı derlenme gösterebileceğinden TOF daima sağlam koldan ölçülür (bilateral ulnar nöropatide yüz/corrugator supercilii!). Brakiyal pleksus nöropatili kola NIBP manşonu ve uzun turnike uygulanmaz. Karpal tüneli olan el bileğinde aşırı hiperekstansiyonla radial arter kanülasyonu median siniri akut sıkıştırabileceğinden mümkünse karşı taraf kullanılır.',
    },
    {
      number: 5,
      title: 'Bilateral Karpal Tünel = Gizli ATTR Kardiyak Amiloidoz & Akromegali / Hipotiroidi Taraması!',
      content:
        'Özellikle > 60 yaş erkek hastada bilateral karpal tünel sendromu (veya geçirilmiş karpal tünel ameliyatı), lomber spinal stenoz veya spontan biseps tendon rüptürü varsa preoperatif EKG’de düşük QRS voltajı/ileti bloğu ve EKO’da kalın duvarlı LV (ATTR kardiyak amiloidoz!) mutlaka aranır. Genç/orta yaşta ise akromegali (zor hava yolu!), hipotiroidi, romatoid artrit ve diyabetik otonom nöropati sorgulanır.',
    },
    {
      number: 6,
      title: 'Parsonage-Turner (Nöraljik Amiyotrofi) & Pancoast Tümöründe Solunum / Diyafram Taraması',
      content:
        'İdiyopatik brakiyal pleksopati (Parsonage-Turner) olgularının %7–10’unda eşlikçi frenik sinir hasarı ve diyafram elevasyonu bulunur; hasta supin yattığında artan nefes darlığı (ortopne) sorgulanır, akciğer grafisi görülür ve frenik bloğu yapan proksimal brakiyal pleksus bloklarından kesinlikle kaçınılır. Radyoterapi/Pancoast tümörü ilişkili pleksopatide ayrıca subklavyen damar invazyonu, Horner sendromu ve zor hava yolu değerlendirilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sinir Perfüzyonu & Pozisyon Basısı (İskemik Nöropraksi Koruması)',
      direction: 'stable',
      target: 'OAB ≥ 65–70 mmHg · Abdüksiyon ≤ 90° · Ön Kol Supin/Nötr · Turnike Süresi Minimal',
      rationale: 'Uzamış intraoperatif hipotansiyon (OAB < 60 mmHg), sıkışmış/gerilmiş bir periferik sinirde vasa nervorum iskemisini hızlandırarak kalıcı aksonotmezise dönüştürür.',
    },
    {
      parameter: 'Nöromusküler İzlem (Ulnar Nöropati TOF Kuralı)',
      direction: 'stable',
      target: 'Sağlam Koldan Kantitatif TOF ≥ 0,95 (Bilateral İse Yüz / Corrugator Supercilii)',
      rationale: 'Ulnar nöropatili kolda elektrot yanıtı güvenilmezdir; sağlam koldan izlem rezidüel NMB’yi önler.',
    },
    {
      parameter: 'Solunum & Kardiyak Güvenlik (Parsonage-Turner / Bilateral CTS ATTR)',
      direction: 'stable',
      target: 'Diyafram Felcinde Frenik Koruma (İnterskalen ✕) · ATTR Şüphesinde Övolemik İndüksiyon',
      rationale: 'Gizli diyafram felci veya kardiyak amiloidoz tanınmadan girilen cerrahi ani solunum yetmezliği veya refrakter şok oluşturabilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'İnterskalen / Supraklaviküler Blok (Aktif Brakiyal Pleksopati veya Parsonage-Turner Sendromunda!)',
        detail: 'Hasarlı brakiyal pleksusta “double-crush” kötüleşmesi ve eşlikçi frenik sinir felci riski taşır.',
        alternative: 'Genel anestezi + multimodal analjezi (veya uygunsa distal periferik blok)',
      },
      {
        agent: 'Yüksek Konsantrasyonlu & Adrenalinli Lokal Anestezikler (Hasarlı Sinire Doğrudan Blokta!)',
        detail: 'Adrenalin epinöral/endoneural kan akımını belirgin azaltarak kronik sıkışmış sinirde iskemik hasarı ağırlaştırır.',
        alternative: 'USG kılavuzluğunda düşük konsantrasyonlu adrenalinsiz Ropivakain/Bupivakain + açılış basıncı kontrolü',
      },
      {
        agent: 'Trendelenburg’da Omuz Destekleri (Shoulder Braces) & Supinde Ön Kol Pronasyonu',
        detail: 'Brakiyal pleksus gerilme felci ve ulnar kubital tünel kompresyonunun birincil mekanik nedenleridir.',
        alternative: 'Kaymayan vakumlu/jel yatak pedi, kol abdüksiyonu ≤ 90°, ön kol supinasyon/nötr ve kalın dirsek pedi',
      },
    ],
    caution: [
      {
        agent: 'Uzun Süreli Yüksek Basınçlı Pnömatik Turnike (Etkilenen Üst Ekstremitede)',
        detail: 'Mevcut ulnar, median veya brakiyal pleksus nöropatisinde turnike iskemisi postoperatif yeni motor defisit riskini artırır.',
        alternative: 'Mümkün olan en düşük etkin turnike basıncı (LOP + 40–50 mmHg), < 90–120 dk süre ve kalın alt pedleme',
      },
      {
        agent: 'Etkilenen El Bileğinde Radial Arter Kanülasyonu (Ağır Karpal Tünel Sendromunda)',
        detail: 'Aşırı el bileği hiperekstansiyonu ve lokal hematom karpal tünel içi basıncı artırarak akut median sinir felci yapabilir.',
        alternative: 'Sağlam el bileğinden USG-kılavuzlu nazik kanülasyon (nötr/minimal ekstansiyonla)',
      },
      {
        agent: 'Süksinilkolin (İleri Brakiyal Pleksus Avülsiyonu / Ağır Denervasyon Atrofisinde!)',
        detail: 'Geniş üst ekstremite motor denervasyonunda (travmatik pleksus kopması, > 48–72 sa) hiperkalemi riski teorik olarak artabilir.',
        alternative: 'Rokuronyum + sağlam koldan TOF + Sugammadeks',
      },
    ],
    preferred: [
      {
        agent: 'ASA Pozisyonlama Kontrolü + Övolemik Normotansif Genel Anestezi (OAB ≥ 65 mmHg)',
        detail: 'Sinir vasa nervorum perfüzyonunu ve mekanik bütünlüğü koruyarak yeni nöropati riskini en aza indirir.',
      },
      {
        agent: 'USG Kılavuzlu Düşük Konsantrasyonlu Adrenalinsiz Blok (Seçilmiş CTS / Ulnar Olgularda)',
        detail: 'Yazılı preop defisit belgelemesi, intranöral enjeksiyondan kaçınma ve düşük basınçla güvenli analjezi sunar.',
      },
      {
        agent: 'Sağlam Koldan Kantitatif TOF + Multimodal Nöropatik Analjezi (Gabapentinoid Devamı + Parasetamol)',
        detail: 'Doğru NMB derlenmesi ve mevcut nöropatik ağrının alevlenmeden kontrolünü sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Nöropatik Ağrı İlaçları (Gabapentin, Pregabalin, Duloksetin, Amitriptilin)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM',
        timing: 'Ameliyat sabahı normal dozda alınır; post-op opioid dozları sedasyon göz önüne alınarak titre edilir',
        rationale: 'Rebound nöropatik ağrıyı ve yoksunluğu önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Bilateral Karpal Tünel Sendromunda Yeni Tespit Edilen Kardiyak Amiloidoz (ATTR) Bulguları (Düşük Voltaj + Kalın LV / Dekompanse KY) veya Araştırılmamış Parsonage-Turner Ortopnesi',
      decision: 'defer',
      decisionLabel: 'Elektif Majör Cerrahiyi Ertele — Kardiyoloji (TTE/Amiloidoz) veya Göğüs (Diyafram/SFT) Değerlendirmesi',
      detail: 'Altta yatan gizli kardiyak amiloidoz veya diyafram paralizisi tanınmadan girilen cerrahi ciddi hemodinamik/solunumsal komplikasyon taşır.',
    },
    {
      condition: 'Stabil Brakiyal Pleksus, Ulnar veya Karpal Tünel Nöropatisi (Bazal Defisitler Yazılı Kayıtlı, Sistemik Kırmızı Bayraklar Dışlanmış, ASA Pozisyonlama Planı Hazır)',
      decision: 'proceed',
      decisionLabel: 'ASA Pozisyonlama, Sağlam Kol TOF/Erişim ve ASRA Double-Crush Korumasıyla Devam',
      detail: 'Elektif cerrahi ertelenmez; titiz pozisyonlama ve belgelemeyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Nöropatinin etiyolojisi (travma, Parsonage-Turner, radyoterapi, Pancoast, TOS, kubital/karpal tünel), etkilenen taraf, bazal motor güç ve duyu kaybı haritası (medikolegal yazılı belgeleme!), nöropatik ağrı şiddeti ve sistemik kırmızı bayraklar (bilateral CTS → ATTR amiloidoz/hipotiroidi/akromegali; Parsonage-Turner → ortopne/diyafram!) kaydedilir.',
      ],
      diagnosticsAndLabs: [
        'Bilateral CTS + > 60 yaşta 12-derivasyon EKG (düşük QRS voltajı, ileti bloğu!) ve şüphede TTE; Parsonage-Turner’da ortopne varsa akciğer grafisi (diyafram elevasyonu) / SFT; Pancoast şüphesinde toraks BT.',
      ],
      optimizationAndConsults: [
        'Rejyonal anestezi planlanıyorsa “double-crush” riski ve mevcut defisitler hastayla konuşularak aydınlatılmış onama yazılı eklenir; pozisyonlama ekipmanı (jel kubital pedler, kaymayan ped, aksiller rulo) önceden hazırlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezi her üç nöropatide de güvenlidir. Rejyonal blok seçilecekse: CTS ve ulnar nöropatide USG kılavuzlu düşük konsantrasyonlu adrenalinsiz blok yapılabilir; aktif brakiyal pleksopatide/Parsonage-Turner’da interskalen/supraklaviküler bloktan kaçınılır.',
      ],
      monitoringAndAccess: [
        'Ulnar nöropatide TOF mutlaka sağlam koldan (bilateral ise yüz/corrugator supercilii); brakiyal pleksopatide IV/NIBP/arter hattı sağlam kola; karpal tünelde radial arter mümkünse karşı bileğe (nötr pozisyonda!) yerleştirilir.',
      ],
      airwayManagement: [
        'Entübasyon ve pozisyonlama sırasında başın aşırı lateral rotasyonundan kaçınılır (brakiyal pleksus traksiyonu ✕!); akromegali eşlikli CTS’de zor hava yolu hazırlığı yapılır.',
      ],
      inductionAndMaintenance: [
        'OAB ≥ 65–70 mmHg korunarak sinir vasa nervorum perfüzyonu desteklenir; kronik gabapentinoid alanlarda multimodal opioid-sparing analjezi uygulanır.',
      ],
      ventilationFluidPosition: [
        'Zorunlu periyodik pozisyon kontrolü (her 30–60 dk’da bir!): kol abdüksiyonu ≤ 90°, ön kol supinasyon/nötr, dirsek fleksiyonu < 90° + kalın jel kubital ped, el bileği nötr, omuz desteği ✕, lateralde göğüs kafesi altına aksiller rulo ve kısa süreli düşük basınçlı turnike!',
      ],
      emergenceAndExtubation: [
        'Sağlam koldan TOF ≥ 0,95 doğrulanır; uyanma ve transfer sırasında kolun yataktan sarkması veya omuzdan çekilerek hasta taşınması kesinlikle önlenir!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU’da hasta uyandığında üst ekstremite motor (başparmak abdüksiyonu = median, parmak abdüksiyonu = ulnar, el bileği ekstansiyonu = radial, deltoid/biseps = C5–C6) ve duyu muayenesi yapılarak preoperatif bazal kayıtla karşılaştırılır.',
      ],
      analgesiaStrategy: [
        'Parasetamol + NSAİİ + kronik nöropatik ağrı ilaçlarının kesintisiz devamı + gerekirse kısa süreli titre opioid.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Yeni gelişen veya kötüleşen motor/duyu defisiti fark edilirse (1) sıkı alçı/bandaj/hematom basısı derhal gevşetilir, (2) erken nöroloji/cerrahi değerlendirmesi yapılır, (3) 2–3. haftada EMG/NCS ve erken fizik tedavi planlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ue-neuropathy-attr-and-parsonage-turner',
      title: 'İki Gizli Kırmızı Bayrak: Bilateral Karpal Tünelde ATTR Amiloidoz & Parsonage-Turner’da Frenik Felç',
      badge: 'ATTR Amiloidoz & Frenik Felç',
      tone: 'indigo',
      items: [
        'Bilateral Karpal Tünel Sendromu → Kardiyak ATTR Amiloidoz: Kalp yetmezliği gelişmeden 5–10 yıl önce transtiretin (ATTR) amiloid fibrilleri transvers karpal ligamanda birikir. İleri yaşta (> 60) bilateral karpal tünel öyküsü olan bir hastanın preop EKG’sinde düşük QRS voltajı, psödo-infarkt paterni, AF veya AV blok görürseniz mutlaka Restriktif Kardiyomiyopati / Amiloidoz açısından EKO düşünün!',
        'Parsonage-Turner (Nöraljik Amiyotrofi) → Diyafram Paralizisi: Şiddetli omuz ağrısını izleyen omuz/kol güçsüzlüğü ve kanat skapula ile seyreden bu brakiyal pleksopatide olguların %7–10’unda eşlikçi frenik sinir felci vardır. Hasta sırtüstü yatınca nefes darlığı tarifliyorsa akciğer grafisi/SFT görülmeden ve frenik siniri bloke eden interskalen blokla cerrahiye alınmaz.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'PACU’da Yeni veya Kötüleşmiş Üst Ekstremite Sinir Defisiti / Akut Kompartman-Hematom Basısı Yönetimi',
    subtitle: 'Uyanmada Beklenmeyen El/Kol Güçsüzlüğü veya Şiddetli Ağrıda İlk Adımlar',
    triggers: [
      'İntraoperatif pozisyonlama basısı (kubital tünel / brakiyal pleksus traksiyonu) veya uzun turnike',
      'Rejyonal blok sonrası beklenenden uzun süren (> 24 sa) motor blok veya şiddetli progresif ağrı',
      'Radial arter / brakiyal girişim veya cerrahi sonrası genişleyen hematom / sıkı alçı-sargı',
    ],
    recognition: [
      'Uyanmada preoperatif kayıtta olmayan yeni bilek/parmak düşüklüğü, el intrinsik kas felci, 4–5. veya 1–3. parmaklarda yeni tam his kaybı ya da alçı/sargı altında artan gerginlik ve orantısız ağrı.',
    ],
    immediateSteps: [
      '1. İLK 5 DAKİKA — GERİ DÖNDÜRÜLEBİLİR MEKANİK BASIYI KALDIR: Etkilenen ekstremitedeki tüm sıkı pansuman, elastik bandaj, atel/alçı ve turnike/bileklik izlerini derhal gevşet; radial/ulnar nabızları ve kapiller dolumu kontrol et.',
      '2. HEMATOM / KOMPARTMAN DIŞLAMASI: Girişim bölgesinde (aksilla, dirsek, el bileği, boyun) büyüyen hematom, sert şişlik veya pasif germeyle şiddetli ağrı varsa acil cerrahi/damar cerrahisi (hematom boşaltma / fasyotomi) ve yatak başı USG iste.',
      '3. AYRINTILI HARİTALAMA & ERKEN NÖROLOJİ TAKİBİ: Motor (median/ulnar/radial/aksiller/muskülokutanöz) ve duyu defisitini yazılı haritala, preoperatif kayıtla kıyasla; hafif izole duyusal nöropraksiler çoğunlukla haftalar içinde düzelir, motor defisit sebat ediyorsa erken nöroloji konsültasyonu ve 3. haftada EMG/NCS planla.',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=complex-regional-pain-syndrome',
    portalEmergencyLabel: 'CRPS & Nöropatik Ağrı Koruma Protokolünü Aç',
  },
  quickChecklist: [
    'Nöropati tipi (brakiyal pleksus / ulnar / karpal tünel) ve bazal motor-duyu defisitleri ameliyat öncesi yazılı belgelendi',
    'Sistemik kırmızı bayraklar (bilateral CTS’de ATTR kardiyak amiloidoz/hipotiroidi/akromegali; Parsonage-Turner’da ortopne/diyafram felci) tarandı',
    'ASA pozisyonlama sağlandı: kol abdüksiyonu ≤ 90°, ön kol supinasyon/nötr, dirsek < 90° + jel kubital ped, omuz desteği ✕, baş nötr',
    'Ulnar nöropatide TOF sağlam kola, brakiyal pleksopatide NIBP/turnike sağlam tarafa, karpal tünelde radial arter karşı bileğe alındı',
    'Rejyonal blok varsa yalnızca USG + düşük konsantrasyonlu adrenalinsiz LA uygulandı (brakiyal pleksopatide interskalen ✕!) ve PACU’da motor/duyu muayenesi tekrarlandı',
  ],
  contextualLinks: [
    {
      label: 'Restriktif Kardiyomiyopati & Kardiyak Amiloidoz (Bilateral Karpal Tünel Kırmızı Bayrağı!)',
      href: '#arac=comorbidities&sub=restrictive-cardiomyopathy',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Charcot-Marie-Tooth Hastalığı — CMT (ORPHA:166 · ASRA Double-Crush & Distal TOF)',
      href: '#arac=comorbidities&sub=charcot-marie-tooth',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Kompleks Bölgesel Ağrı Sendromu — CRPS (ORPHA:99995 · Nöropatik Ağrı & Turnike Koruması)',
      href: '#arac=comorbidities&sub=complex-regional-pain-syndrome',
      badge: 'Öksüz · Otonomi',
    },
    {
      label: 'Fasiyoskapulohumeral Distrofi — FSHD (ORPHA:269 · Kanat Skapula & Brakiyal Pleksus Koruması)',
      href: '#arac=comorbidities&sub=facioscapulohumeral-dystrophy',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Sugammadeks Protokolü (Sağlam Kol TOF ≥ 0,95 Tam Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (Multimodal Analjezi Temeli)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'American Society of Anesthesiologists Task Force on Prevention of Perioperative Peripheral Neuropathies. Practice Advisory for the Prevention of Perioperative Peripheral Neuropathies: An Updated Report. Anesthesiology. 2018;128(1):11–26.',
      type: 'guideline',
      note: 'Brakiyal pleksus (abdüksiyon ≤ 90°, baş nötr, omuz desteği ✕) ve ulnar sinir (ön kol supin/nötr, dirsek pedi, < 90° fleksiyon) koruma standartları.',
    },
    {
      citation:
        'Neal JM, Barrington MJ, Brull R, et al. The Second ASRA Practice Advisory on Neurologic Complications Associated With Regional Anesthesia and Pain Medicine. Reg Anesth Pain Med. 2015;40(5):401–430.',
      type: 'guideline',
      note: 'Önceden mevcut periferik nöropatilerde “double-crush” yaklaşımı: yazılı defisit belgelemesi, USG kılavuzluğu, düşük LA konsantrasyonu/adrenalinsiz solüsyon ve enjeksiyon basıncı koruması.',
    },
    {
      citation:
        'Sperry BW, Reyes BA, Ikram A, et al. Tenosynovial and Cardiac Amyloidosis in Patients Undergoing Carpal Tunnel Release. J Am Coll Cardiol. 2018;72(17):2040–2050 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'Bilateral karpal tünelde gizli ATTR kardiyak amiloidoz ilişkisi, Parsonage-Turner frenik sinir tutulumu ve perioperatif sinir hasarı yönetimi.',
    },
  ],
};
