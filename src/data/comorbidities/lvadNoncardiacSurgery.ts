import { ComorbidityDefinition } from '../../types/comorbidities';

export const lvadNoncardiacSurgery: ComorbidityDefinition = {
  id: 'lvad-noncardiac-surgery',
  name: 'LVAD (Sol Ventrikül Destek Cihazı) — Non-Kardiyak Cerrahi',
  englishName:
    'Left Ventricular Assist Device (CF-LVAD · HeartMate 3 / HeartMate II) Undergoing Non-Cardiac Surgery — Pulseless Doppler MAP (70–80 mmHg), Preload/Afterload Sensitivity, Suction Events, RV Protection & Acquired vWS',
  shortCode: 'LVAD (Non-Kardiyak Cerrahi)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['ozel_populasyon', 'hematolojik_onkolojik'],
  isOrphan: false,
  aliases: [
    'LVAD',
    'CF-LVAD',
    'HeartMate 3',
    'HeartMate II',
    'HeartWare',
    'HVAD',
    'Sol Ventrikül Destek Cihazı',
    'Ventriküler Destek Cihazı',
    'VAD',
    'MCS',
    'Mekanik Dolaşım Desteği',
    'Suction Event',
    'Driveline',
    'Nabızsız Hasta',
    'Edinilmiş von Willebrand',
  ],
  tags: [
    { label: 'Nabızsız Dolaşım (NIBP & SpO₂ Güvenilmez!) → Doppler MAP 70–80 mmHg + USG Arter Hattı + NIRS!', tone: 'rose' },
    { label: 'Preload Bağımlı & Afterload Hassas (MAP > 90 Akımı Keser!) · Suction Event → Sıvı + RV Desteği!', tone: 'amber' },
    { label: 'Driveline & Duvar Prizi (AC Güç!) · Bipolar Koter · RV Koruması · Edinilmiş vWH + Varfarin/GİS Kanama', tone: 'indigo' },
    { label: 'AHA MCS Statement · ISHLT MCS · ARIES-HM3 (2023) · VAD Koordinatörü Zorunlu', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'AHA Mechanical Circulatory Support (MCS) Scientific Statement · ISHLT MCS Kılavuzu · ARIES-HM3 (JAMA 2023) · Stoelting’s 8e · Miller’s 10e',
  summary:
    'Sürekli akımlı Sol Ventrikül Destek Cihazları (CF-LVAD; günümüzde en yaygın santrifüj pompalı HeartMate 3 ve daha eski aksiyal HeartMate II), ileri kalp yetmezliğinde nakle köprü veya kalıcı hedef tedavi olarak yaygınlaşmıştır ve bu hastalar sıklıkla GİS endoskopisi/kanama, kolesistektomi, fıtık, ortopedi veya üroloji gibi non-kardiyak cerrahilere girer. Anestezi yönetiminin altı temel kuralı vardır: (1) NABIZSIZ DOLAŞIM VE MONİTÖRİZASYON — sürekli akım nedeniyle nabız palpe edilemez, osilometrik NIBP ve parmak ucu SpO₂ çoğu kez ölçmez → Doppler probuyla açılış basıncı (= MAP!), orta-majör vakada USG kılavuzluğunda indüksiyon öncesi arter hattı, serebral NIRS ve ETCO₂ standarttır; (2) HEMODİNAMİK HEDEF (MAP 70–80 mmHg) — CF-LVAD pompaları AFTERLOAD’A SON DERECE DUYARLIDIR (MAP > 90 mmHg akımı düşürür ve hemorajik inme/aort yetmezliği riskini artırır!) ve PRELOAD’A BAĞIMLIDIR (hipovolemi, ters Trendelenburg, yüksek pnömoperitonyum veya yüksek PEEP anında "suction event" [emme olayı] ve VT/VF yapar!); (3) SAĞ VENTRİKÜL (RV) KORUMASI — LVAD yalnızca sol ventrikülü destekler; tüm sistem RV’nin akciğerden sol kalbe kan göndermesine bağlıdır (PVR tetikleyicileri yasak!); (4) GÜÇ VE DRİVELİNE GÜVENLİĞİ — hasta ameliyathaneye girer girmez duvar prizine (AC güç ünitesi) bağlanır, VAD koordinatörü erişilebilir tutulur ve karındaki driveline kablosu örtme/pozisyonlama/insizyonda asla bükülmez veya kesilmez; (5) HEMOSTAZ PARADOKSU — yüksek kesme gerilimiyle gelişen edinilmiş von Willebrand sendromu (avWS) + GİS anjiyodisplazi kanaması ile ölümcül pompa trombozu arasında hassas denge vardır (Varfarin kesim/köprülemesi mutlaka VAD ekibiyle; nöraksiyel neredeyse her zaman kontrendike!); (6) ARRESTTE ÖNCE GÜÇ/BAĞLANTI KONTROLÜ, gerçek perfüzyon kaybında (ETCO₂ < 20 + Doppler MAP < 50 + cihaz sesi yok) AHA protokolüyle göğüs kompresyonu ve defibrilasyon uygulanır.',
  redFlagBanner: {
    title: 'MUTLAK GÜVENLİK KURALLARI — NABIZSIZ MONİTÖRİZASYON (MAP 70–80), SUCTİON EVENT, DRİVELİNE / AC GÜÇ VE RV KORUMASI',
    message:
      '1) STANDART NIBP VE SpO₂ NABIZSIZ LVAD HASTASINDA ÇALIŞMAYABİLİR → DOPPLER MAP (HEDEF 70–80 mmHg, ASLA > 90 mmHg!) + ORTA/MAJÖR VAKADA USG KILAVUZLU İNDÜKSİYON ÖNCESİ ARTER HATTI + SEREBRAL NIRS! 2) AMELİYATHANEYE GİRER GİRMEZ HASTAYI BATARYADAN DUVAR PRİZİNE (AC GÜÇ MODÜLÜ) BAĞLA, YEDEK BATARYA + VAD KOORDİNATÖRÜNÜ HAZIR TUT VE KARINDAKİ DRİVELİNE KABLOSUNU STERİL ÖRTME/POZİSYONLAMADA KESİNLİKLE KORU! 3) HİPOVOLEMİ, TERS TRENDELENBURG, YÜKSEK PEEP VEYA YÜKSEK PNÖMOPERİTONYUM (> 10–12 mmHg) ANINDA “SUCTİON EVENT” (EMME OLAYI) VE VT/VF YAPAR → DÜŞÜK AKIM ALARMINDA HIZLI SIVI + TRENDELENBURG + RV DESTEĞİ (+ GEREKİRSE VAD EKİBİYLE RPM DÜŞÜRME)! 4) MAP > 90 mmHg POMPA AKIMINI DÜŞÜRÜR VE HEMORAJİK İNME YAPAR! 5) ANTİKOAGÜLASYON KESİMİ / KÖPRÜLEMESİ VEYA K VİTAMİNİ/PCC ASLA VAD EKİBİ ONAYI OLMADAN YAPILMAZ (ÖLÜMCÜL POMPA TROMBOZU RİSKİ!) — MONOPOLAR YERİNE BİPOLAR KOTER KULLAN!',
  },
  cockpitHighlights: [
    {
      label: 'Nabızsız Monitör & MAP',
      value: 'MAP 70–80 mmHg (Doppler / Arter)',
      detail: 'NIBP & SpO₂ güvenilmez → USG arter hattı + NIRS + ETCO₂! MAP > 90 akımı keser & inme yapar!',
      tone: 'rose',
    },
    {
      label: 'Preload & Suction Event',
      value: 'Dolu Tut · RV’yi Koru!',
      detail: 'Hipovolemi, ters Trendelenburg, yüksek PEEP/laparoskopi → suction event + VT! Çözüm: Sıvı + RV desteği.',
      tone: 'amber',
    },
    {
      label: 'Cihaz, Güç & Koter',
      value: 'AC Priz · Driveline · Bipolar',
      detail: 'VAD koordinatörü hazır! Driveline asla bükülmez/kesilmez! ICD varsa mıknatıs · Monopolar koter ✕.',
      tone: 'indigo',
    },
    {
      label: 'Kanama vs Tromboz',
      value: 'avWS + Varfarin · VAD Onayı',
      detail: 'GİS anjiyodisplazi kanaması sık! Nöraksiyel ✕! Varfarin/köprüleme ve PCC yalnızca VAD ekibiyle!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Sürekli Akımlı Pompa Mekaniği (H-Q Eğrisi — HeartMate 3 vs HeartMate II): Modern HeartMate 3 tam manyetik levitasyonlu santrifüj bir pompadır (ek olarak trombozu azaltmak için her 2 saniyede bir yapay pulsatilite döngüsü üretir). Santrifüj pompalar afterload’a (aort − LV basınç farkına) aksiyal pompalardan bile daha duyarlıdır: sistemik MAP yükseldiğinde (> 90 mmHg) akım hızla düşer; tersine preload azaldığında LV tamamen boşalıp giriş kanülü septuma yapışır ("suction event").',
    '4 Temel LVAD Ekran Parametresi (Anestezistin Okuması Şart!): (1) Hız (RPM — sabit ayarlıdır, HeartMate 3’te tipik 5000–6000 RPM); (2) Akım (Flow — tahmini L/dk, tipik 4–6 L/dk); (3) Güç (Power — Watt, tipik 3,5–6 W; ANİ GÜÇ YÜKSELMESİ + YALANCI YÜKSEK AKIM = POMPA TROMBOZU KIRMIZI BAYRAĞI!); (4) Pulsatilite İndeksi (PI — nativ LV’nin katkısını ve preload’ı yansıtır; DÜŞEN PI = HİPOVOLEMİ / RV YETMEZLİĞİ / SUCTİON RİSKİ!).',
    'Sağ Ventrikül (RV) Bağımlılığı: LVAD yalnızca sol kalbin işini yapar; sağ ventrikül hâlâ kanı akciğerlerden geçirip LV’ye ulaştırmak zorundadır. İntraoperatif hipoksi, hiperkapni, asidoz, N₂O, yüksek PEEP veya aşırı sıvı (RV dilatasyonu!) hızla RV yetmezliği oluşturarak LVAD girişini kurutur ve düşük akım krizi yaratır.',
    'Edinilmiş von Willebrand Sendromu (avWS) ve Antikoagülasyon Dengesi: Sürekli akım ve yüksek kesme gerilimi yüksek molekül ağırlıklı vWF multimerlerini parçalayarak mukozal/GİS anjiyodisplazi kanamalarını çok sık hale getirir. Öte yandan standart tedavi olan Varfarin (hedef INR 2,0–3,0; ARIES-HM3 [JAMA 2023] çalışmasıyla HeartMate 3’te Aspirin olmadan yalnız Varfarin giderek standartlaşmaktadır!) kesildiğinde pompa trombozu riski doğar — hemostaz yönetimi mutlaka VAD merkeziyle birlikte planlanır.',
    'Aritmilerin Paradoksal Seyri: LVAD hastaları kısa süreli VT veya hatta VF sırasında bile pasif pulmoner akımla şaşırtıcı biçimde bir süre uyanık/yarı-stabil kalabilir ("uyanık VF"!); ancak zamanla RV doluşu durup debi çöktüğünden hemodinamiyi bozan aritmiler hızla kardiyoversiyon/defibrilasyonla sonlandırılmalıdır.',
  ],
  severityClassification: {
    title: 'LVAD Ekran Bulguları ve İntraoperatif Hemodinamik Senaryolar',
    rows: [
      {
        stage: 'Normal Stabil CF-LVAD Profili',
        criteria: 'MAP 70–80 mmHg · Flow 4–6 L/dk · Power stabil (3,5–6 W) · PI normal (HeartMate 3’te tipik 2–5) · Sürekli mekanik "hum" sesi duyuluyor.',
        anestheticImplication:
          'İdeal aralık! Preload korunur, MAP 70–80 mmHg aralığında tutulur, RV/PVR korunur.',
      },
      {
        stage: 'Düşük Akım (Low Flow) + Düşük PI + Düşük CVP (Hipovolemi / Kanama / Vazopleji)',
        criteria: 'Flow < 3 L/dk, PI ↓, MAP ↓, dar/düz arter dalgası; sıklıkla kanama, pnömoperitonyum veya ters Trendelenburg sonrası.',
        anestheticImplication:
          'Hızlı 250–500 mL dengeli sıvı/kan ürünü + Trendelenburg + pnömoperitonyumu azalt + düşük doz Vazopresin/Noradrenalin!',
      },
      {
        stage: 'Düşük Akım + Düşük PI + YÜKSEK CVP (> 15 mmHg) (Sağ Ventrikül Yetmezliği veya Tamponad!)',
        criteria: 'Flow ↓, PI ↓, yüksek CVP, dilate akinetik RV (TEE’de!), sola itilmiş septum → sekonder suction event!',
        anestheticImplication:
          'FAZLA SIVI VERME! PVR’yi düşür (FiO₂ %100, normokapni, düşük PEEP, iNO/iloprost) + Noradrenalin/Vazopresin (MAP ≥ 70) + RV inotropu (Milrinon/Dobutamin/Epinefrin); tamponad varsa acil drenaj!',
      },
      {
        stage: 'Düşük Akım + Yüksek MAP (> 95–100 mmHg) (Aşırı Afterload!)',
        criteria: 'Flow ↓, Power stabil/hafif ↓, ağrı veya yüzeyel anesteziyle SKB/MAP > 95–100 mmHg.',
        anestheticImplication:
          'Ağrıyı/anestezi derinliğini artır + kısa etkili vazodilatör (IV Nitrogliserin / Nikardipin / Clevidipin) ile MAP’ı 70–80 mmHg’ye çek → akım anında yükselir!',
      },
      {
        stage: 'YÜKSEK Güç (Power Spike > 8–10 W) + Yalancı Yüksek Akım + Hemoliz (LDH ↑, Koyu İdrar)',
        criteria: 'Pompa içi rotor pıhtısı nedeniyle sürtünme ve elektrik tüketimi fırlar; gerçek ileri debi ise düşer!',
        anestheticImplication:
          'ACİL POMPA TROMBOZU! Derhal VAD merkezi / KVC’ye haber ver, antikoagülasyon (UFH) / pompa değişimi değerlendirilir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Her İşlem Öncesi VAD Koordinatörünü / Merkezini Ara — Cihaz Tipini ve Bazal Parametreleri Kaydet',
      content:
        'Ameliyathaneye girmeden cihaz tipini (HeartMate 3 vs HeartMate II), bazal RPM, Flow, Power ve PI değerlerini, son INR/antikoagülasyon planını, ICD durumunu ve hastane içi VAD koordinatörü/KVC yedek hattını doğrula. Mümkünse orta-majör cerrahiler VAD merkezinde yapılmalıdır.',
    },
    {
      number: 2,
      title: 'Ameliyathaneye Girer Girmez AC Duvar Prizine Geç ve Driveline Kablosunu Mutlak Koru',
      content:
        'Batarya tükenmesini önlemek için hasta ameliyat masasında duvar prizine (AC güç ünitesi) bağlanır; yedek tam dolu bataryalar ve yedek kontrolör masanın yanında tutulur. Karın duvarından çıkan driveline (güç/veri kablosu) cerrahi insizyon, koter ve pozisyonlama sırasında bükülmekten, çekilmekten ve kesilmekten mutlak korunur (gerekirse steril şeffaf örtüyle dışarıda işaretlenir!).',
    },
    {
      number: 3,
      title: 'Nabızsız Hastayı Doğru Monitörize Et: Doppler MAP + USG Arter Hattı + NIRS + ETCO₂',
      content:
        'Osilometrik NIBP ve standart nabız oksimetresi çoğu zaman çalışmaz veya hatalı okur. Küçük işlemlerde manuel manşon + brakiyal/radyal Doppler açılış basıncı (= MAP!), orta-majör cerrahilerde ise mutlaka USG kılavuzluğunda indüksiyon öncesi invaziv arter hattı (nabız palpe edilemediği için USG şart!) ve serebral NIRS kullanılır.',
    },
    {
      number: 4,
      title: 'MAP’ı 70–80 mmHg Bandında Kilitle — Ne < 65 Ne > 90 mmHg!',
      content:
        'MAP > 90 mmHg sürekli akımlı pompanın debisini dramatik düşürür ve hemorajik inme/aort yetmezliğini artırır (tedavisi: analjezi/derinlik + IV Nitrogliserin/Nikardipin). MAP < 65 mmHg ise organ perfüzyonunu ve RV koroner akımını bozar (tedavisi: önce preload/RV kontrolü + düşük doz Vazopresin/Noradrenalin).',
    },
    {
      number: 5,
      title: 'Preload’ı Koru, RV’yi Koru — “Suction Event” Tetikleyicilerini Önle',
      content:
        'Uzun açlıktan, ani ters Trendelenburg’dan, yüksek CO₂ pnömoperitonyumundan (> 10–12 mmHg), yüksek PEEP’ten, hipoksiden, hiperkapniden ve N₂O’dan kesinlikle kaçın! Laparoskopide düşük insuflasyon basıncı (8–10 mmHg), kademeli pozisyon değişikliği ve kanamanın ml’si ml’sine hızla yerine konması şarttır.',
    },
    {
      number: 6,
      title: 'Antikoagülasyon & Kanama Yönetimini VAD Ekibiyle Yap — Nöraksiyel Anesteziden Kaçın',
      content:
        'Varfarin (INR 2,0–3,0) çoğu minör/endoskopik işlemde kesilmeden sürdürülür; majör cerrahide kesim ve UFH/LMWH köprülemesi mutlaka VAD ekibiyle planlanır. Edinilmiş von Willebrand sendromu (avWS) + kronik antikoagülasyon nedeniyle nöraksiyel bloklar neredeyse her zaman kontrendikedir; ciddi mukozal kanamada Desmopressin (DDAVP) veya vWF konsantresi, hayatı tehdit eden kanamada VAD onayıyla dikkatli tersine çevirme değerlendirilir.',
    },
    {
      number: 7,
      title: 'Bipolar Koter Kullan, ICD’yi Yönet ve CPR/Defibrilasyon Kuralını Bil',
      content:
        'Monopolar koter hem ICD’yi hem nadiren eski kontrolörleri etkileyebilir → bipolar koter tercih edilir (monopolar şartsa topraklama pedi pompa ve driveline’dan en uzağa konur!). Harici defibrilasyon LVAD ile tamamen güvenlidir (pedler driveline ve kontrolörden uzağa yapıştırılır). Gerçek perfüzyon kaybında (cihaz bağlantıları kontrol edilip pompa çalışmıyor veya ETCO₂ < 20 + Doppler MAP < 50 ise) göğüs kompresyonu başlatılır (AHA MCS Statement!).',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistemik MAP (Afterload)',
      direction: 'avoid_swing',
      target: 'MAP 70–80 mmHg (dar aralık: 65–85 mmHg; > 90 mmHg KESİNLİKLE önlenir!)',
      rationale:
        'CF-LVAD debisi afterload’a ters orantılıdır: MAP > 90 akımı düşürür ve inme yapar; MAP < 65 organ ve RV koroner perfüzyonunu bozar.',
    },
    {
      parameter: 'Preload & Pozisyon',
      direction: 'up',
      target: 'Övolemik-dolu · PI stabil · Ani ters Trendelenburg ve pnömoperitonyum > 12 mmHg ✕',
      rationale:
        'Yetersiz LV doluşu giriş kanülünün septuma yapışmasına ("suction event") ve ani VT/VF’ye yol açar.',
    },
    {
      parameter: 'Sağ Ventrikül (RV) & PVR',
      direction: 'down',
      target: 'CVP 8–12 mmHg · SpO₂/NIRS normal · Normokapni · pH ≥ 7,35 · Düşük PEEP (5 cmH₂O) · N₂O ✕',
      rationale:
        'LVAD’ın yakıtını sağ ventrikül sağlar; PVR artışı RV yetmezliği üzerinden LVAD akımını anında keser.',
    },
    {
      parameter: 'Ritim & Cihaz Parametreleri',
      direction: 'stable',
      target: 'Sinüs ritmi (60–95/dk) · Flow 4–6 L/dk · Power stabil · Sürekli mekanik "hum" sesi',
      rationale:
        'Hızlı AF veya VT sağ ventrikül doluşunu bozarak LVAD debisini düşürür; ani Power artışı pompa trombozu uyarısıdır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Nitröz Oksit (N₂O) ve Yüksek PEEP / Yüksek Pnömoperitonyum (> 12 mmHg)',
        detail:
          'PVR’yi yükseltip RV yetmezliğini ve LVAD düşük akım / suction event krizini tetikler.',
        alternative: 'Hava / O₂ + Sevofluran veya kardiyostabil TIVA; düşük basınçlı laparoskopi (8–10 mmHg).',
      },
      {
        agent: 'Tek Doz Spinal / Nöraksiyel Anestezi',
        detail:
          'Hem kronik antikoagülasyon + edinilmiş von Willebrand sendromu nedeniyle yüksek epidural hematom riski hem ani sempatolizle preload çöküşü + suction event riski taşır.',
        alternative: 'Periferik sinir bloğu (kompresibl yüzeyel bölge, INR kontrolüyle) veya kardiyostabil genel anestezi.',
      },
      {
        agent: 'NSAİİ’ler',
        detail:
          'Zaten avWS + GİS anjiyodisplazi + Varfarin nedeniyle çok yüksek olan GİS kanama ve ABY riskini katlar.',
        alternative: 'Parasetamol + titre opioid + uygun periferik blok.',
      },
      {
        agent: 'VAD Ekibi Onayı Olmadan Agresif K Vitamini / PCC / rFVIIa Uygulanması',
        detail:
          'Kontrolsüz pıhtılaşma faktörü verilmesi ani ve ölümcül LVAD pompa trombozuna yol açabilir!',
        alternative: 'Yalnızca hayatı tehdit eden kanamada VAD merkeziyle ortak karar (gerekirse TDP/kademeli tersine çevirme; mukozal kanamada DDAVP / Traneksamik asit değerlendirmesi).',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz Saf Alfa-Agonistler (Tekrarlayan Fenilefrin Bolusları)',
        detail:
          'MAP’ı hızla > 90–100 mmHg’ye ve PVR’yi yukarı fırlatarak hem LVAD debisini düşürebilir hem RV’yi zorlayabilir.',
        alternative: 'Düşük doz Vazopresin (PVR nötr!) veya düşük doz Noradrenalin, MAP 70–80 mmHg hedeflenerek titre edilir.',
      },
      {
        agent: 'Hızlı Propofol Bolusu',
        detail:
          'Ani venodilatasyonla preload’ı düşürüp suction event başlatabilir.',
        alternative: 'Etomidat veya övolemik hazırlıkla çok yavaş titre Propofol + opioid.',
      },
    ],
    preferred: [
      {
        agent: 'Vazopresin (0,01–0,04 Ü/dk) ve Düşük Doz Noradrenalin',
        detail:
          'PVR’yi artırmadan (RV dostu!) MAP’ı 70–80 mmHg hedefine sabitler.',
      },
      {
        agent: 'Etomidat + Fentanil / Sufentanil + Sevofluran (≤ 0,8–1,0 MAK)',
        detail:
          'Preload ve RV kontraktilitesini koruyarak pürüzsüz indüksiyon ve idame sağlar.',
      },
      {
        agent: 'Nitrogliserin / Nikardipin (MAP > 90 mmHg Afterload Sıçramasında)',
        detail:
          'Hızlı titre edilerek aortik direnci düşürür ve LVAD akımını anında geri yükseltir.',
      },
      {
        agent: 'İnhale Nitrik Oksit (iNO) / İnhale İloprost + Milrinon / Dobutamin (RV Yetmezliği Eşlik Ederse)',
        detail:
          'Sağ ventrikül boşalmasını ve LVAD doluşunu kurtarır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Varfarin (INR 2,0–3,0) ± Aspirin (HeartMate 3’te ARIES-HM3 Sonrası Aspirinsiz Rejim Yaygın)',
        action: 'individualize',
        actionLabel: 'MUTLAKA VAD MERKEZİYLE PLANLA — POMPA TROMBOZU RİSKİ!',
        timing: 'Minör/endoskopide çoğu kez devam; majör cerrahide VAD merkezi rehberliğinde geçici kesim + UFH/LMWH köprülemesi',
        rationale:
          'Pompa trombozu ölümcüldür; antikoagülasyonsuz pencere minimumda tutulur.',
      },
      {
        drugClass: 'Kalp Yetmezliği İlaçları (Beta-Bloker, ACEi/ARB/ARNI, MRA, SGLT2i, Sildenafil [RV İçin!])',
        action: 'individualize',
        actionLabel: 'SİLDENAFİL & BB DEVAM · SGLT2i 3 GÜN KES · ARNI/ACEi BİREYSELLEŞTİR',
        timing: 'RV koruması için kullanılan Sildenafil asla atlanmaz; SGLT2i 3 gün önce kesilir; ARNI/ACEi kanama/hipotansiyon riskine göre yönetilir',
        rationale:
          'RV afterload koruması ve MAP 70–80 mmHg dengesi sürdürülür.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif LVAD Alarmı, Şüpheli Pompa Trombozu (Yüksek Power / LDH ↑), Dekompanse RV Yetmezliği veya Driveline Sepsisi',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE — Acil VAD Merkezi Değerlendirmesi',
      detail:
        'Cihaz disfonksiyonu, pompa trombozu veya RV yetmezliği çözülmeden elektif non-kardiyak cerrahi yapılamaz.',
    },
    {
      condition: 'VAD Merkezi Dışında Orta-Yüksek Riskli Elektif Cerrahi Planlanması',
      decision: 'individualize',
      decisionLabel: 'MÜMKÜNSE VAD MERKEZİNE SEVK',
      detail:
        'Elektif orta-majör cerrahiler VAD koordinatörü, kardiyak anestezi ve TEE erişimi bulunan VAD merkezinde yapılmalıdır.',
    },
    {
      condition: 'Stabil CF-LVAD (Normal Flow/Power/PI, Stabil RV, VAD Ekibiyle Antikoagülasyon Planlı)',
      decision: 'proceed',
      decisionLabel: 'DEVAM — LVAD Güvenlik Protokolüyle',
      detail:
        'AC güç, Doppler/USG arter hattı, driveline koruması ve bipolar koter ile güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Cihaz tipini (HeartMate 3 / II), bazal RPM / Flow / Power / PI değerlerini, driveline çıkış yerini (enfeksiyon?), ICD varlığını ve son GİS kanama / tromboz öyküsünü kaydet.',
        'Prekordiyumu stetoskopla dinleyerek sürekli mekanik pompa sesini ("hum") doğrula ve Doppler ile bazal MAP’ı ölç.',
      ],
      diagnosticsAndLabs: [
        'Güncel INR/PT/aPTT, tam kan sayımı (anemi/trombosit!), hemoliz paneli (LDH, plazma serbest Hb, haptoglobin, indirekt bilirubin — pompa trombozu taraması!), kreatinin, KCFT, K⁺/Mg²⁺, kan grubu/çapraz karşılaştırma, EKG ve güncel EKO (RV fonksiyonu, aort yetmezliği şiddeti, septum konumu!).',
      ],
      optimizationAndConsults: [
        'VAD koordinatörü ve kardiyoloji/KVC ekibiyle yazılı antikoagülasyon köprüleme planı, ICD/mıknatıs protokolü ve acil teknik destek hattı netleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Kardiyostabil genel anestezi (Etomidat/yavaş Propofol + opioid + Sevofluran, N₂O ✕) veya uygun yüzeyel vakada MAC/periferik blok; nöraksiyel anesteziden kaçınılır.',
      ],
      monitoringAndAccess: [
        'USG kılavuzluğunda indüksiyon öncesi invaziv arter hattı (orta-majör tüm vakalarda!), Doppler probu, serebral oksimetri (NIRS), 5 derivasyonlu EKG, ETCO₂, LVAD ekranının anestezistin görüş alanında konumlandırılması, Foley sonda, ısı probu ve majör vakada santral hat (CVP) + TEE.',
        'Hasta masada AC duvar prizine bağlanır; bipolar koter ve ICD’siz/kapalıysa yapışık defibrilatör pedleri hazır bulundurulur.',
      ],
      airwayManagement: [
        'Yumuşak opioid-destekli entübasyon (laringoskopi hipertansiyonu MAP > 90 → akım düşüşü yapmasın!).',
      ],
      inductionAndMaintenance: [
        'Övolemik hazırlık + kademeli indüksiyon; MAP 70–80 mmHg aralığında (Vazopresin/Noradrenalin vs GTN/Nikardipin) dar bantta tutulur; driveline’a cerrahi temas ve bükülme sürekli gözetilir.',
      ],
      ventilationFluidPosition: [
        'Düşük PEEP (≤ 5 cmH₂O), düşük plato basıncı, normokapni ve normoksi (RV koruması!).',
        'Laparoskopi gerekiyorsa düşük insuflasyon basıncı (8–10 mmHg), kademeli CO₂ ve aşırı ters Trendelenburg’dan kaçınma; kan kaybı hızla yerine konur.',
      ],
      emergenceAndExtubation: [
        'Ağrısız, normotermik, MAP < 85 mmHg olacak şekilde pürüzsüz ekstübasyon; uyanma hipertansiyonunda erken GTN/Esmolol.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta-majör cerrahi sonrası LVAD eğitimli YBÜ / koroner yoğun bakım veya step-down ünitesinde Doppler MAP, LVAD akım/güç/PI, idrar çıkışı ve kanama izlemi.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz multimodal analjezi (Parasetamol + dikkatli titre opioid / uygun periferik blok); kontrolsüz ağrı MAP’ı > 95 mmHg’ye fırlatıp akımı düşürür.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Cerrah ve VAD ekibiyle birlikte hemostaz sağlanır sağlanmaz antikoagülasyona (UFH/Varfarin) en erken güvenli zamanda geri dönülür; post-op LDH/idrar rengi (hemoliz) ve GİS kanama izlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'lvad-cpr-and-arrest-algorithm',
      title: 'AHA MCS Algoritması: Nabızsız LVAD Hastasında Arrest & CPR Nasıl Yönetilir?',
      badge: 'AHA MCS Kılavuzu',
      tone: 'rose',
      items: [
        '1. ADIM — NABIZ ARAMA! Perfüzyonu değerlendir: Cilt rengi/bilinç, Doppler MAP (< 50 mmHg?), arter hattı, ETCO₂ (< 20 mmHg?) ve göğüste pompa "hum" sesi var mı?',
        '2. ADIM — İLK 60 SANİYEDE CİHAZI KONTROL ET: Güç kablosu çıkmış mı? Bataryalar bitmiş mi? Driveline kontrolöre tam oturmuş mu? Yedek kontrolöre geçilmesi gerekiyor mu? (Cihaz durmuşsa ve 5 dk’dan uzun süre durduysa yeniden başlatma öncesi trombüs riski VAD ekibiyle değerlendirilir!)',
        '3. ADIM — GÖĞÜS KOMPRESYONU & DEFİBRİLASYON: Cihaz çalışmıyorsa VEYA cihaz çalışmasına rağmen gerçek perfüzyon yoksa (Doppler MAP < 50 mmHg + ETCO₂ < 20 mmHg + yanıtsız) standart GÖĞÜS KOMPRESYONLARI ve ACLS başlatılır! Harici defibrilasyon ve senkronize kardiyoversiyon LVAD’a zarar vermez — kesinlikle geciktirilmez!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif LVAD Düşük Akım (Low Flow) / “Suction Event” veya Ani Pompa Durması Krizi',
    subtitle: 'Ekranda Low Flow / PI düşüşü, ani ETCO₂ & MAP çöküşü, malign VT/VF veya cihaz alarmı',
    triggers: [
      'Ani kanama/hipovolemi, yüksek pnömoperitonyum (> 12 mmHg) veya ters Trendelenburg (suction event)',
      'Akut RV yetmezliği (hipoksi, hiperkapni, yüksek PEEP) veya ani hipertansiyon (MAP > 100 mmHg)',
      'Batarya/priz bağlantısının çıkması veya driveline hasarı',
    ],
    recognition: [
      'LVAD ekranında "Low Flow" (< 2,5–3 L/dk) + düşen PI + kesik kesik mekanik ses + ani ETCO₂ / NIRS / MAP düşüşü',
      'Yeni VT/VF (giriş kanülünün septumu irrite etmesi!) veya cihazda kırmızı güç/bağlantı alarmı',
    ],
    immediateSteps: [
      'Önce 10 saniyede cihazı kontrol et: Güç prizi/batarya/driveline takılı mı, pompa "hum" sesi duyuluyor mu? VAD koordinatörünü ve TEE’yi acil çağır, FiO₂ %100 yap, pnömoperitonyumu derhal boşalt ve PEEP’i düşür!',
      'YÜKSEK MAP (> 95 mmHg) + Düşük Akım varsa: Afterload’ı derhal düşür (anestezik derinlik + IV Nitrogliserin/Nikardipin) → akım anında açılır.',
      'DÜŞÜK CVP / HİPOVOLEMİ + Düşük PI (Suction Event!) varsa: Hızlı 500 mL sıvı/kan ürünü + Trendelenburg + düşük doz Vazopresin/Noradrenalin; suction sürüyorsa VAD koordinatörüyle RPM hızını geçici hafifçe düşür!',
      'YÜKSEK CVP (> 15 mmHg) + Düşük PI (Akut RV Yetmezliği / Tamponad!) varsa: Sıvı VERME! PVR’yi düşür (normokapni, iNO/iloprost) + Noradrenalin/Vazopresin + Milrinon/Dobutamin/Epinefrin; TEE ile tamponadı dışla.',
      'VT/VF varsa senkronize kardiyoversiyon/defibrilasyon uygula + Amiodaron/Lidokain; gerçek perfüzyon kaybı (ETCO₂ < 20 + MAP < 50) sürerse AHA MCS protokolüyle KPR başlat!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=acls',
    portalEmergencyLabel: 'ACLS Acil Protokolüne Git',
  },
  quickChecklist: [
    'VAD merkezi/koordinatörüyle görüşüldü; cihaz tipi (HeartMate 3/II), bazal RPM/Flow/Power/PI ve antikoagülasyon köprüleme planı kaydedildi.',
    'Ameliyat masasında AC duvar prizine geçildi, yedek batarya/kontrolör hazırlandı ve driveline kablosu insizyon/örtmeden mutlak korundu.',
    'Doppler probu, USG kılavuzlu indüksiyon öncesi arter hattı, NIRS, ETCO₂ ve anestezistin görebileceği LVAD ekranı kuruldu.',
    'Bipolar koter seçildi, ICD mıknatıs/programlama planlandı, nöraksiyel anestezi ve N₂O yasaklandı.',
    'Hedefler kuruldu: MAP 70–80 mmHg (ASLA > 90!), dolu preload, düşük PEEP (≤ 5), düşük laparoskopi basıncı (8–10 mmHg) ve RV koruması.',
    'Vazopresin/Noradrenalin (düşük MAP için) ve Nitrogliserin/Nikardipin (yüksek MAP için) hazır; post-op LVAD eğitimli YBÜ yatağı organize edildi.',
  ],
  contextualLinks: [
    {
      label: 'Sağ Kalp Yetmezliği — RHF (LVAD Sonrası RV Yetmezliği & Suction Event)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Akut Dekompanse KY & Kardiyojenik Şok (SCAI & MCS Köprülemesi)',
      href: '#arac=comorbidities&sub=acute-decompensated-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Kalp Nakli Sonrası Hasta — Non-Kardiyak Cerrahi (İleri KY Kardeş Monografi)',
      href: '#arac=comorbidities&sub=post-heart-transplant',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'CIED — Kalp Pili / ICD (LVAD Eşlikli ICD & Bipolar Koter)',
      href: '#arac=comorbidities&sub=cardiac-implantable-electronic-devices',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Malign Aritmiler / VT-VF — Acil Protokol (Suction VT / Defibrilasyon)',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil Kriz',
    },
    {
      label: 'Norepinefrin (MAP 70–80 & RV Perfüzyonu)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Vazopresin (PVR-Nötr MAP 70–80 & RV Dostu)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
    {
      label: 'Milrinon (LVAD Sonrası RV Yetmezliği & Suction Koruması)',
      href: '#tedavi=milrinone',
      badge: 'İlaç',
    },
    {
      label: 'Gliseril Trinitrat / Nitrogliserin (MAP > 90 Afterload Sıçraması)',
      href: '#tedavi=glyceryl-trinitrate',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Peberdy MA, Gluck JA, Ornato JP, et al. Cardiopulmonary Resuscitation in Adults and Children With Mechanical Circulatory Support: A Scientific Statement From the American Heart Association. Circulation. 2017;135(24):e1115-e1134.',
      type: 'guideline',
      note: 'Nabızsız LVAD hastasında perfüzyon değerlendirmesi (Doppler MAP < 50, ETCO₂ < 20), cihaz kontrolü ve göğüs kompresyonu/defibrilasyon algoritması.',
    },
    {
      citation:
        'Saeed D, Feldman D, Banayosy AE, et al. The 2023 ISHLT Guidelines for Mechanical Circulatory Support. J Heart Lung Transplant. 2023;42(4):e1-e222.',
      type: 'guideline',
      note: 'Güncel ISHLT MCS kılavuzu: MAP 70–80 mmHg hedefi, non-kardiyak cerrahi hazırlığı, antikoagülasyon ve RV yönetimi.',
    },
    {
      citation:
        'Mehra MR, Netuka I, Uriel N, et al.; ARIES-HM3 Investigators. Aspirin and Hemocompatibility Events With a Left Ventricular Assist Device in Advanced Heart Failure. JAMA. 2023;330(22):2171-2181.',
      type: 'trial',
      note: 'n=628 RKÇ: HeartMate 3’te aspirinsiz yalnız Varfarin rejimi kanama olaylarını anlamlı azaltırken tromboemboliyi artırmamıştır.',
    },
    {
      citation:
        'Stone ME, Hincker A, Mutchnick C, et al. Perioperative management of patients with left ventricular assist devices undergoing noncardiac surgery. J Cardiothorac Vasc Anesth / Anesthesiology & Miller’s Anesthesia (10th Ed.).',
      type: 'textbook',
      note: 'Driveline/AC güç güvenliği, suction event algoritması, laparoskopi sınırları ve edinilmiş vWS hemostaz yönetimi.',
    },
  ],
};
