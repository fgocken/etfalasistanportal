import { ComorbidityDefinition } from '../../types/comorbidities';

export const prostheticHeartValves: ComorbidityDefinition = {
  id: 'prosthetic-heart-valves',
  name: 'Protez Kalp Kapakları (Mekanik · Biyoprotez · TAVI)',
  englishName: 'Prosthetic Heart Valves (Mechanical, Bioprosthetic & Transcatheter) — Perioperative Anticoagulation, Bridging & Endocarditis Management',
  shortCode: 'Protez Kapak',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'Protez Kapak',
    'Mekanik Kapak',
    'Biyoprotez Kapak',
    'Prosthetic Heart Valves',
    'Mechanical Valve',
    'TAVI',
    'TAVR',
    'TPVR',
    'AVR',
    'MVR',
    'Varfarin Köprüleme',
    'Bridging',
    'PERIOP2',
    'RE-ALIGN',
    'PROACT Xa',
    'Kapak Trombozu',
    'Endokardit Profilaksisi',
  ],
  tags: [
    { label: 'Mekanik Kapak: DOAC YASAK (VKA!)', tone: 'rose' },
    { label: 'Bileaflet AVR ≠ Otomatik Köprüleme', tone: 'sky' },
    { label: 'Tüm Protezlerde İE Profilaksisi (ESC 2023)', tone: 'amber' },
    { label: 'Acil Reversal: 4F-PCC + 1–2,5 mg Vit K', tone: 'indigo' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · ESC 2022 · AHA/ACC 2024 · ESC İE 2023 · ASRA 2025 · PERIOP2 · RE-ALIGN / PROACT Xa',
  summary:
    'İyi fonksiyon gösteren bir protez kalp kapağı tek başına non-kardiyak cerrahiyi yasaklamaz; perioperatif morbidite ve mortalitenin asıl belirleyicisi dört eksende yoğunlaşır: (1) kanama ile ölümcül kapak trombozu arasındaki dar çizgide antikoagülasyon ve köprüleme (bridging) yönetimi, (2) tüm protez tiplerinde (mekanik, biyoprotez ve TAVI/TPVR) zorunlu infektif endokardit profilaksisi, (3) sağ kalp protezlerinde kateter/tel yasağı ve (4) gizli protez disfonksiyonu, hasta-protez uyumsuzluğu (PPM) veya paravalvüler kaçak hemolizinin taranması.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) MEKANİK KAPAKTA DOAC (Apiksaban, Rivaroksaban, Dabigatran, Edoksaban) KESİNLİKLE KULLANILMAZ (RE-ALIGN & PROACT Xa: ölümcül kapak trombozu!) — yalnızca VKA (Varfarin) ve gerektiğinde UFH/DMAH! 2) ACİL REVERSALDE YÜKSEK DOZ (10 mg) VİTAMİN K VERME — haftalarca Varfarin direnci ve kapak trombozu yapar (4F-PCC + 1–2,5 mg IV Vit K kullan)! 3) MEKANİK TRİKÜSPİT / PULMONER PROTEZDEN PAC VEYA TRANSVENÖZ PACE TELİ KESİNLİKLE GEÇİRME (disk kilitlenmesi!)! 4) NÖRASYEL BLOK ÖNCESİ INR VE DMAH/UFH ASRA 2025 SÜRELERİ KESİN DOĞRULANMALIDIR!',
  },
  cockpitHighlights: [
    {
      label: 'Köprüleme (Bridging) Kuralı',
      value: 'MVR/TVR: EVET · İzole Bileaflet AVR: HAYIR',
      detail: 'Ek risk faktörü olmayan bileaflet mekanik AVR’de köprüleme yapmamak kanamayı azaltır (PERIOP2 / AHA 2024)',
      tone: 'sky',
    },
    {
      label: 'Mekanik Kapak Antikoagülanı',
      value: 'Yalnızca Varfarin (DOAC YASAK!)',
      detail: 'Hedef INR: AVR (ek risk yok) 2,0–3,0 · MVR/TVR veya ek riskli AVR 2,5–3,5 (On-X AVR: 1,5–2,0 + ASA)',
      tone: 'rose',
    },
    {
      label: 'Acil Cerrahi / Kanama Reversali',
      value: '4F-PCC + Düşük Doz Vit K (1–2,5 mg)',
      detail: 'Yüksek doz (10 mg) Vit K verme → post-op uzun süreli Varfarin direnci ve protez trombozu riski!',
      tone: 'indigo',
    },
    {
      label: 'Endokardit Profilaksisi (ESC 2023)',
      value: 'TÜM Protezler (TAVI / TPVR Dahil!)',
      detail: 'Yüksek riskli dental işlemlerde Class I zorunlu (Amoksisilin 2 g; alerjide Klindamisin YOK → Azitromisin/Sefazolin)',
      tone: 'amber',
    },
  ],
  pathophysiologyPoints: [
    'Her Protez Kapak Hafif Derecede “Stenotiktir” (Hasta–Protez Uyumsuzluğu / PPM): Mekanik ve biyoprotez kapakların dikiş halkası ve kafesi nedeniyle efektif orifis alanı (EOA) doğal kapaktan küçüktür. Normal çalışan bir protezde dahi aşırı taşikardi transvalvüler gradyenti artırır; pre-op TTE’de bazal gradyent ve pik hız mutlaka kontrol edilmelidir.',
    'Trombojenite Hiyerarşisi (Konum & Tasarım Belirleyicidir!): Düşük akım hızlı sağ kalp (triküspit) ve mitral pozisyondaki mekanik kapaklar, yüksek akım hızlı aort pozisyonundaki bileaflet kapaklara göre kat kat yüksek tromboz riski taşır. Eski nesil tek-diskli (tilting-disc) ve kafesli-top (caged-ball) kapaklar en yüksek trombojeniteye sahiptir.',
    'Biyoprotez & TAVI’de İlk 3–6 Ay Endotelizasyon Penceresi: Cerrahi biyoprotezler ve transkateter kapaklar (TAVI/TPVR) ilk 3–6 ayda tromboz açısından savunmasızdır (kısa süreli VKA veya antiagregan kullanılır); 3–6 ay sonrası sinüs ritminde genelde tekli düşük doz Aspirin yeterlidir. AF eşlik eden biyoprotezde (ilk 3 aydan sonra) DOAC’lar kullanılabilir.',
    'Paravalvüler Kaçak (PVL) & Mekanik Hemoliz: Dikiş halkası çevresindeki yüksek hızlı kaçak jeti eritrositleri mekanik olarak parçalayarak kronik intravasküler hemolitik anemi (yüksek LDH, düşük haptoglobin, retikülositoz, şistosit) ve kronik demir/folat eksikliği oluşturabilir.',
  ],
  severityClassification: {
    title: 'Protez Tipine Göre Tromboemboli Riski & Perioperatif Köprüleme Matrisi (ESC 2022 · AHA/ACC 2024 · PERIOP2)',
    rows: [
      {
        stage: 'Yüksek Tromboemboli Riski (KÖPRÜLEME GEREKLİ!)',
        criteria:
          'Herhangi bir mekanik MİTRAL veya TRİKÜSPİT kapak · Eski nesil (caged-ball / tilting-disc) mekanik aort kapağı · Bileaflet mekanik AVR + ≥ 1 ek risk (AF, geçirilmiş inme/TIA, LVEF < %35, hiperkoagülabilite) · Son 3 ay içinde geçirilmiş protez cerrahisi/tromboemboli',
        anestheticImplication:
          'Minör işlemde Varfarin kesilmez! Majör cerrahide/nöraksiyel blokta Varfarin 4–5 gün önce kesilir + INR < 2,0 olduğunda terapötik DMAH veya IV UFH köprülemesi başlanır (son DMAH ≥ 24 saat, IV UFH 4–6 saat önce kesilir).',
      },
      {
        stage: 'Düşük Tromboemboli Riski (KÖPRÜLEME GEREKMEZ!)',
        criteria:
          'İzole yeni nesil bileaflet mekanik AORT kapağı (St. Jude, On-X, Carbomedics vb.) + Sinüs ritmi + Normal LVEF (> %35) + İnme/TIA öyküsü YOK',
        anestheticImplication:
          'PERIOP2 (BMJ 2021) & AHA/ACC 2024: Majör cerrahi öncesi Varfarin 4–5 gün önce kesilir, rutin DMAH/UFH köprülemesi YAPILMAZ (köprüleme trombozu azaltmaz ama majör kanamayı anlamlı artırır!).',
      },
      {
        stage: 'Biyoprotez & Transkateter Kapak (TAVI / TPVR)',
        criteria:
          '> 3–6 ay önce implante edilmiş cerrahi biyoprotez veya TAVI/TPVR (Sinüs ritminde tekli Aspirin; AF varsa DOAC/VKA)',
        anestheticImplication:
          'Sinüs ritminde yalnızca düşük doz Aspirin çoğu cerrahide kesilmeden devam edilir; AF nedeniyle DOAC/VKA varsa standart AF antikoagülan kesme protokolü (ASRA 2025) uygulanır. İE profilaksisi ZORUNLUDUR!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Minör İşlemlerde Varfarini KESME; Majör Cerrahide Köprülemeyi Protez Konumuna Göre Seç',
      content:
        'Katarakt, minör dental işlemler ve yüzeyel dermatolojik cerrahilerde Varfarin terapötik INR ile kesintisiz sürdürülür. Majör cerrahide köprüleme (terapötik DMAH/UFH) yalnızca yüksek riskli protezlerde (mekanik MVR/TVR, eski nesil AVR, ek risk faktörlü AVR) yapılır; izole bileaflet mekanik AVR’de rutin köprüleme yapılmaz (PERIOP2).',
    },
    {
      number: 2,
      title: 'Mekanik Kapakta ASLA DOAC Kullanma (RE-ALIGN & PROACT Xa)',
      content:
        'Dabigatran ve Apiksaban dahil hiçbir DOAC mekanik kapaklarda güvenli değildir ve yüksek tromboemboli/kapak trombozu nedeniyle kontrendikedir. Mekanik kapaklı hastada oral antikoagülasyon yalnızca VKA (Varfarin), parenteral köprüleme ise UFH veya terapötik DMAH ile yapılır.',
    },
    {
      number: 3,
      title: 'Acil Cerrahide / Majör Kanamada 4F-PCC + Düşük Doz IV Vitamin K (1–2,5 mg) Kullan',
      content:
        'Acil non-kardiyak cerrahi gerekiyorsa 4-faktörlü PCC (25–50 Ü/kg) INR’yi dakikalar içinde güvenli düzeye indirir; yanına yalnızca 1–2,5 mg IV Vitamin K eklenir. 10 mg yüksek doz Vitamin K verilmesi post-op 1–2 hafta süren Varfarin direncine ve ölümcül mekanik kapak trombozuna yol açar!',
    },
    {
      number: 4,
      title: 'Tüm Protez Kapaklarda (TAVI / TPVR Dahil!) İnfektif Endokardit Profilaksisini Unutma (ESC 2023)',
      content:
        'Mekanik, cerrahi biyoprotez, TAVI ve transkateter pulmoner kapakların (TPVR) tamamı en yüksek endokardit risk grubundadır. Yüksek riskli dental işlemlerde antibiyotik profilaksisi Class I zorunludur; ayrıca her cerrahide katı aseptik SVK/arteriyel hat tekniği ve standart cerrahi antibiyotik profilaksisi titizlikle uygulanır.',
    },
    {
      number: 5,
      title: 'Mekanik Sağ Kalp Protezinden (TVR / PVR) PAC veya Pace Teli Geçirme; Sol Protezde SVK Telini Kısa Tut',
      content:
        'Mekanik triküspit veya pulmoner kapak (veya TPVR/T-TEER) üzerinden herhangi bir kateter, PAC veya transvenöz pace teli geçirmek kapak diskini kilitleyerek ani kardiyak arreste yol açar — kesin kontrendikedir! Hemodinamik izlem için TEE güvenlidir.',
    },
    {
      number: 6,
      title: 'Mekanik Klik Sesinin Kaybolması + Yeni Dispne/Şok = ACİL PROTEZ KAPAK TROMBOZU!',
      content:
        'Özellikle subterapötik INR öyküsü olan mekanik kapaklı hastada (en sık mitral/triküspit) metalik klik sesinin kaybolması/boğuklaşması, ani pulmoner ödem veya açıklanamayan şok gelişirse derhal protez trombozu düşünülür ve acil TEE/floroskopi + Kalp Cerrahisi çağrılır.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Varfarin (Mekanik Kapak — Tek Oral Seçenek!)',
        action: 'individualize',
        actionLabel: 'İŞLEM RİSKİ & KÖPRÜLEME PLANLA (ESC 2022 / AHA 2024)',
        timing: 'Minör işlem: KESME · Majör cerrahi: 4–5 gün önce kes (hedef INR < 1,5; nöraksiyelde normal INR!) · Yüksek tromboemboli riskinde DMAH/UFH köprüle; izole bileaflet AVR’de köprüleme YAPMA',
        rationale:
          'Post-op Varfarin genellikle 12–24 saat içinde yeniden başlanır; yüksek tromboemboli riskinde hemostaz sağlandığında (24–72 saat) köprüleme ile INR terapötik olana dek korunur.',
      },
      {
        drugClass: 'Köprüleme DMAH (Enoksaparin — Terapötik Doz) / IV UFH',
        action: 'hold',
        actionLabel: 'ASRA 2025 KESME SÜRESİNE UY!',
        timing: 'Terapötik DMAH son dozu cerrahiden / nöraksiyel bloktan ≥ 24 saat önce (yüksek riskte son gün sabah yarım doz verilebilir — nöraksiyelde mutlaka tam 24 saat bekle!) · IV UFH 4–6 saat önce kesilir ve aPTT normalleştiği doğrulanır',
        rationale:
          'Hem cerrahi kanamayı hem nöraksiyel spinal/epidural hematom felaketini önler.',
      },
      {
        drugClass: 'Düşük Doz Aspirin (75–100 mg — Biyoprotez / TAVI / Mekanik + KAH)',
        action: 'continue',
        actionLabel: 'ÇOĞU CERRAHİDE DEVAM (NÖROŞİRÜRJİ HARİÇ)',
        timing: 'Kapalı boşluk cerrahisi (intrakraniyal, spinal kanal, posterior göz) dışında genellikle kesilmeden sürdürülür',
        rationale: 'TAVI ve yeni implante biyoprotezlerde tromboemboli riskini azaltır.',
      },
      {
        drugClass: 'DOAC’lar (Yalnızca Biyoprotez / TAVI + AF Hastalarında!)',
        action: 'hold',
        actionLabel: 'ASRA 2025 / CrCl’YE GÖRE KES (24–96 SAAT)',
        timing: 'Yüksek kanama riskli cerrahi / nöraksiyel blokta Faktör Xa inhibitörleri (Apiksaban/Rivaroksaban/Edoksaban) 72 saat, Dabigatran eGFR’ye göre 72–120 saat önce kesilir (rutin köprüleme yapılmaz!)',
        rationale: 'Mekanik kapakta DOAC kesinlikle kontrendikedir; yalnızca biyoprotez/TAVI + AF olgularında geçerlidir.',
      },
    ],
    avoid: [
      {
        agent: 'Mekanik Kapakta DOAC’lar (Dabigatran, Apiksaban, Rivaroksaban, Edoksaban)',
        detail: 'RE-ALIGN ve PROACT Xa çalışmalarında yüksek mekanik kapak trombozu ve inme riski nedeniyle erken durdurulmuştur — kesin kontrendike!',
        alternative: 'Yalnızca VKA (Varfarin) ve perioperatif gerektiğinde UFH veya terapötik DMAH.',
      },
      {
        agent: 'Acil Varfarin Reversalinde Yüksek Doz Vitamin K (10 mg IV)',
        detail:
          'Post-op 1–2 hafta süren refrakter Varfarin direnci yaratarak hastayı uzun süre yüksek kapak trombozu ve uzamış parenteral köprüleme riskine sokar.',
        alternative: 'Acil cerrahi / majör kanamada 4F-PCC (25–50 Ü/kg) + düşük doz IV Vitamin K (1–2,5 mg).',
      },
      {
        agent: 'ESC 2023 İE Profilaksisinde Klindamisin (Penisilin Alerjisinde!)',
        detail:
          '2023 ESC Endokardit Kılavuzu, yüksek Clostridioides difficile enfeksiyonu riski nedeniyle Klindamisini İE profilaksisinden KESİN OLARAK ÇIKARMIŞTIR.',
        alternative: 'Non-anafilaktik alerjide Sefaleksin 2 g PO / Sefazolin 1 g IV; anafilakside Azitromisin 500 mg, Klaritromisin 500 mg veya Doksisiklin 100 mg PO.',
      },
      {
        agent: 'Terapötik Antikoagülasyon / Yüksek INR Altında Nöraksiyel Blok & Kalıcı Epidural Kateter',
        detail:
          'Özellikle post-op erken dönemde terapötik DMAH/UFH köprülemesi başlatılacak yüksek riskli mekanik kapak hastalarında kalıcı epidural kateterin güvenli çekilmesi çok risklidir (spinal hematom!).',
        alternative: 'Genel anestezi + yüzeyel/komprese edilebilir periferik sinir bloğu veya yara yeri infiltrasyonu; nöraksiyel blok şartsa ASRA 2025 sürelerine %100 uy.',
      },
    ],
    caution: [
      {
        agent: 'NSAİİ’ler (İbuprofen, Diklofenak, Ketorolak) & SSRI’lar',
        detail: 'Varfarin/antiagregan ile birlikte GİS ve cerrahi kanama riskini katlar; post-op multimodal analjezide NSAİİ’lerden kaçınılmalıdır.',
      },
      {
        agent: 'Subterapötik INR + Uzun Antikoagülasyon Kesintisi',
        detail: 'Mekanik mitral/triküspit kapakta antikoagülanın gereksiz yere uzun süre (> 48–72 saat köprülemesiz) kesilmesi hızla protez trombozu doğurur — cerrahi ekip ile post-op yeniden başlama saati ameliyat bitiminde yazılı kararlaştırılmalıdır.',
      },
    ],
    preferred: [
      {
        agent: 'Acil Reversal: 4-Faktörlü PCC (25–50 Ü/kg) + Düşük Doz IV Vitamin K (1–2,5 mg)',
        detail: 'TDP’ye göre hacim yükü yapmadan INR’yi dakikalar içinde güvenli aralığa çeker ve post-op Varfarin direnci yaratmaz.',
      },
      {
        agent: 'İE Profilaksisi (Yüksek Riskli Dental İşlem — ESC 2023): Amoksisilin 2 g PO/IV (veya Ampisilin 2 g IV) işlemden 30–60 dk önce',
        detail: 'Tüm mekanik, biyoprotez ve TAVI/TPVR kapaklarında Class I standarttır.',
      },
      {
        agent: 'Hemodinamik Monitörizasyon & Analjezi: TEE (sağ/sol kapak fonksiyonu) · Rejyonal/Yüzeyel Sinir Blokları + Parasetamol + Titre Opioid',
        detail: 'Kapaklara mekanik temas etmeden tam görüntüleme sağlar ve spinal hematom/GİS kanama riskini en aza indirir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Şüpheli veya Doğrulanmış Protez Kapak Disfonksiyonu (Tromboz, Pannus, Ciddi Paravalvüler Kaçak, Yapısal Biyoprotez Dejenerasyonu) veya Aktif Endokardit',
      decision: 'defer',
      decisionLabel: 'KESİN ERTELE · ACİL KARDİYOLOJİ / KALP CERRAHİSİ',
      detail:
        'Yeni üfürüm, kaybolan mekanik klik, açıklanamayan hemolitik anemi, ateş veya TTE’de artmış transvalvüler gradyent varsa elektif non-kardiyak cerrahi kesinlikle ertelenir.',
    },
    {
      condition: 'İlk 3 Ay İçinde Yeni İmplante Edilmiş Protez Kapak (Cerrahi veya TAVI) — Elektif Majör Cerrahi',
      decision: 'defer',
      decisionLabel: 'MÜMKÜNSE > 3 AY SONRASINA ERTELE',
      detail:
        'Endotelizasyon tamamlanmadığı için ilk 3 ayda tromboemboli riski en yüksektir; acil olmayan elektif cerrahiler (özellikle antikoagülan kesilmesi gerekiyorsa) 3. aydan sonraya ertelenmelidir.',
    },
    {
      condition: 'İyi Fonksiyon Gösteren Protez Kapak (Normal TTE, Normal LVEF, Semptomsuz) + Planlı Antikoagülasyon Protokolü',
      decision: 'proceed',
      decisionLabel: 'ANTİKOAGÜLAN & İE PLANIYLA İLERLENEBİLİR',
      detail:
        'ESC 2022 & AHA/ACC 2024: Normal çalışan protez kapak tek başına non-kardiyak cerrahi riskini dramatik artırmaz; doğru antikoagülasyon/köprüleme ve İE profilaksisi ile güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Protez kapak kartı mutlaka görülmelidir: Konum (Aort / Mitral / Triküspit / Pulmoner), tip (bileaflet mekanik, On-X, eski nesil tek-diskli, biyoprotez, TAVI/TPVR), implantasyon tarihi ve hedef INR aralığı.',
        'Oskültasyonda net metalik kapak klik sesi (mekanik protezde) ve yeni patolojik üfürüm/KKY bulguları; ateş/titreme (endokardit taraması!) ve kanama/tromboemboli öyküsü kaydedilmelidir.',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE — son 12 ay içinde veya yeni semptomda): Transvalvüler pik/ortalama gradyent, efektif orifis alanı, paravalvüler kaçak (PVL), LV/RV sistolik fonksiyonu ve SPAP.',
        'Ameliyat Sabahı Koagülasyon Paneli: Mutlaka güncel **INR** (majör cerrahide < 1,5; nöraksiyelde normal!), aPTT (UFH köprüsünde normal!), trombosit ve böbrek fonksiyonu (DMAH/DOAC klirensi için eGFR!).',
        'Hemogram & Hemoliz Tarama (anemi veya PVL şüphesinde): Hb, LDH, haptoglobin, retikülosit ve indirekt bilirubin.',
      ],
      optimizationAndConsults: [
        'Kardiyoloji ve Cerrahi ile yazılı **Perioperatif Antikoagülasyon & Post-op Yeniden Başlama Takvimi** oluşturulur (Varfarin kesme günü, köprüleme gerekip gerekmediği, son DMAH/UFH saati, post-op yeniden başlama saati).',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Normal çalışan protezde anestezi seçimi cerrahiye ve altta yatan LV/RV fonksiyonuna göre yapılır; ancak antikoagülasyon/köprüleme planlanan yüksek riskli mekanik kapaklarda kalıcı epidural kateter yerleştirilmesinden (post-op kateter çekme zamanlaması ve spinal hematom riski nedeniyle!) genellikle kaçınılır.',
        'Her protez kapakta hafif rezidüel gradyent (PPM) bulunduğundan aşırı taşikardiden (> 100/dk) ve şiddetli hipotansiyondan kaçınmak temel prensiptir.',
      ],
      monitoringAndAccess: [
        'Standart monitörizasyon + majör cerrahide veya rezidüel kapak/ventrikül disfonksiyonunda invaziv arteriyel hat.',
        'Katı Asepsi & Kateter Güvenliği: Tüm SVK ve arteriyel girişimlerde maksimum steril bariyer (bakteriyemi = protez kapak endokarditi!). **Mekanik triküspit/pulmoner kapaktan PAC/pace teli KESİNLİKLE geçirilmez**; sol mekanik kapakta SVK J-kılavuz teli gereğinden fazla ilerletilmez. Majör hemodinamik değerlendirmede **TEE** tercih edilir.',
      ],
      inductionAndMaintenance: [
        'Cerrahi antibiyotik profilaksisi insizyondan 30–60 dk önce eksiksiz verilir; yüksek riskli dental işlemlerde ESC 2023 İE profilaksisi uygulanır.',
        'Normotermi, stabil sinüs ritmi, korunmuş OAB ve titiz cerrahi hemostaz (post-op antikoagülanın güvenle erken başlanabilmesi için!) sağlanır.',
      ],
      ventilationFluidPosition: [
        'Övolemi ve normotermi korunur; eğer paravalvüler kaçak veya mekanik protez rezidüel disfonksiyonu varsa ilgili kapak hemodinamik kurallarına (ör. rezidüel darlıkta yavaş HR, kaçakta düşük SVR) göre yönetilir.',
      ],
      emergenceAndExtubation: [
        'Hipertansiyon/taşikardi sıçramasını önleyerek sakin ekstübasyon yapılır; post-op cerrahi kanama kontrolü cerrahla birlikte değerlendirilerek antikoagülanın yeniden başlama saati teyit edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Antikoagülasyon köprülemesi yapılan veya acil 4F-PCC reversali uygulanan hastalar ilk 24–48 saat kanama (dren çıkışı, Hb) ve tromboemboli (nörolojik muayene, kapak klik sesi, dispne) açısından yakından izlenmelidir.',
      ],
      analgesiaStrategy: [
        'Parasetamol, yüzeyel/rejyonal blok ve titre opioid tercih edilir; Varfarin/DMAH/Aspirin kullanan hastalarda GİS ve cerrahi kanama riski nedeniyle NSAİİ’lerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Antikoagülasyona Erken ve Güvenli Dönüş: Hemostaz uygunsa Varfarin genellikle post-op 12–24. saatte başlanır; yüksek tromboemboli riskli mekanik kapaklarda (MVR/TVR, riskli AVR) cerrahi hemostaz sağlandıktan 24–72 saat sonra terapötik DMAH veya IV UFH köprülemesi (bolussuz başlangıç!) INR terapötik düzeye ulaşana kadar sürdürülür.',
        'Post-op açıklanamayan ateş (> 48–72 saat) geliştiğinde protez kapak endokarditi mutlaka ayırıcı tanıya alınmalı ve antibiyotik öncesi 3 set kan kültürü gönderilmelidir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'phv-landmark-trials-and-ie2023',
      title: 'Dönüm Noktası Çalışmalar (PERIOP2 · RE-ALIGN · PROACT Xa) & ESC 2023 İE Profilaksisi',
      badge: 'Kanıta Dayalı Özet',
      tone: 'indigo',
      items: [
        'PERIOP2 RKÇ (Kovacs et al., BMJ 2021; n=1.471; 305 mekanik kapak): Varfarin kesilen mekanik kapak/AF hastalarında post-op Dalteparin köprülemesi tromboemboliyi anlamlı azaltmamış (p=0,64) ancak kanama yükünü korumuştur — güncel AHA/ACC 2024 ve ESC 2022 kılavuzları ek risk faktörü olmayan izole bileaflet mekanik AVR’de rutin köprüleme YAPILMAMASINI önerir.',
        'RE-ALIGN (NEJM 2013 — Dabigatran) & PROACT Xa (NEJM Evid 2023 — On-X Mekanik AVR’de Apiksaban): Her iki randomize çalışma da DOAC kolunda kabul edilemez düzeyde yüksek kapak trombozu ve tromboembolik inme nedeniyle erken durdurulmuştur → Mekanik kapaklarda DOAC kesinlikle yasaktır!',
        'ESC 2023 İnfektif Endokardit Profilaksisi Güncellemesi: Mekanik, cerrahi biyoprotez ve TAVI/TPVR kapaklarının tamamı yüksek risklidir. Dental işlemlerde Amoksisilin 2 g PO/IV (penisilin alerjisinde Sefazolin 1 g IV / Sefaleksin 2 g PO; anafilakside Azitromisin 500 mg / Klaritromisin 500 mg / Doksisiklin 100 mg) verilir — Klindamisin artık ÖNERİLMEZ!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Protez Kapak Trombozu (Disk Kilitlenmesi) & Yaşamı Tehdit Eden Antikoagülan Kanaması',
    subtitle: 'İki zıt ölümcül acil: kaybolan mekanik klik + ani şok/pulmoner ödem VEYA yüksek INR altında majör kanama',
    triggers: [
      'Subterapötik INR, uzamış köprülemesiz Varfarin kesintisi, yüksek doz (10 mg) Vitamin K veya gebelik (hiperkoagülabilite)',
      'Mekanik triküspit/pulmoner kapaktan yanlışlıkla kateter/tel geçirilmesi (akut mekanik disk sıkışması)',
      'Supraterapötik INR / köprüleme DMAH-UFH altında ani intraoperatif veya post-op majör kanama',
    ],
    recognition: [
      'Akut Protez Trombozu: Mekanik kapak klik sesinin kaybolması/boğuklaşması, ani pulmoner ödem/hipoksemi, hızlı şok, akut sağ/sol kalp yetmezliği; TEE/floroskopide hareketsiz veya kısıtlı kapak diski ve yüksek transvalvüler gradyent!',
      'Majör Antikoagülan Kanaması: Kontrolsüz cerrahi/intrakraniyal/GİS kanama + yüksek INR veya uzamış aPTT/anti-Xa.',
    ],
    immediateSteps: [
      '1. AKUT PROTEZ TROMBOZU ŞÜPHESİ: Derhal acil Kardiyoloji + Kalp Damar Cerrahisi çağır, yatak başı ACİL TEE (veya floroskopi) yap ve hemen IV UFH antikoagülasyonu başlat! Hemodinamiyi vazopressör/oksijenasyonla destekle; NYHA III–IV / şok / büyük mobil trombüs varsa ACİL CERRAHİ (veya cerrahi risk yasaklayıcıysa düşük doz yavaş tPA tromboliz) kararı verilir.',
      '2. MEKANİK KATETER/TEL SIKIŞMASI (TVR/PVR): Kateteri zorla çekme (disk kırılması/kapak yırtılması riski!) — floroskopi/TEE eşliğinde acil Kalp Cerrahisi ve girişimsel kardiyoloji ile çıkarım planla.',
      '3. YAŞAMI TEHDİT EDEN VARFARİN KANAMASI: Derhal 4-Faktörlü PCC (25–50 Ü/kg IV — INR’yi dakikalar içinde düzeltir!) + Düşük Doz IV Vitamin K (1–2,5 mg — 10 mg VERME!) uygula; 15–30 dk sonra INR’yi tekrarla.',
      '4. UFH / DMAH KANAMASI: IV UFH için Protamin Sülfat (son 2–3 saatteki her 100 Ü UFH için 1 mg yavaş IV; maks. 50 mg); son 8 saatteki DMAH için Protamin (~%60 nötralizasyon: 1 mg / 1 mg Enoksaparin) ve cerrahi/lokal hemostaz sağla.',
    ],
    portalEmergencyHref: '#arac=preop&sub=antithrombotic-matrix',
    portalEmergencyLabel: 'Antitrombotik & Rejyonal Matris (ASRA 2025) Aracını Aç',
  },
  quickChecklist: [
    'Protez kapak kartı görüldü: Konum (AVR/MVR/TVR/PVR), tip (mekanik bileaflet/eski nesil/biyoprotez/TAVI), implantasyon tarihi (> 3 ay?) ve hedef INR.',
    'Son 12 ay içi TTE doğrulandı: Bazal gradyent, paravalvüler kaçak (PVL), LV/RV fonksiyonu; mekanik klik sesi oskülte edildi.',
    'Köprüleme kararı doğru verildi: Mekanik MVR/TVR veya riskli AVR = köprüle · İzole bileaflet AVR = köprüleme YAPMA (PERIOP2).',
    'Ameliyat sabahı INR (< 1,5; nöraksiyelde normal!), aPTT, trombosit ve Hb/hemoliz kontrol edildi; ASRA 2025 DMAH/UFH süreleri doğrulandı.',
    'Yüksek riskli dental işlemde ESC 2023 İE profilaksisi (Klindamisin YOK!) ve her cerrahide katı aseptik hat bakımı uygulandı.',
    'Sağ mekanik kapakta PAC/pace teli yasağı not edildi; post-op Varfarin ve köprüleme yeniden başlama saati cerrahla yazılı planlandı.',
  ],
  contextualLinks: [
    { label: 'Antitrombotik & Rejyonal Matris (ASRA 2025)', href: '#arac=preop&sub=antithrombotic-matrix', badge: 'Kritik' },
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
    { label: 'Aort Stenozu (TAVI / AVR Bağlamı)', href: '#arac=comorbidities&sub=aortic-stenosis', badge: 'Komorbidite' },
    { label: 'Mitral Stenoz (Romatizmal MVR & Varfarin)', href: '#arac=comorbidities&sub=mitral-stenosis', badge: 'Komorbidite' },
    { label: 'Triküspit Stenozu (Mekanik TVR & PAC Yasağı)', href: '#arac=comorbidities&sub=tricuspid-stenosis', badge: 'Komorbidite' },
    { label: 'Pulmoner Yetmezlik (TPVR / Melody İE Profilaksisi)', href: '#arac=comorbidities&sub=pulmonic-regurgitation', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery (endorsed by ESAIC). Eur Heart J. 2022;43(39):3826–3924.',
      note: 'Protez kapaklarda perioperatif antikoagülasyon kesilmesi, köprüleme risk stratifikasyonu ve acil 4F-PCC reversali.',
    },
    {
      type: 'guideline',
      citation:
        'Thompson A, Fleischmann KE, Smilowitz NR, et al. 2024 AHA/ACC/ACS/ASNC/HRS/SCA/SCCT/SCMR/SVM Guideline for Perioperative Cardiovascular Management for Noncardiac Surgery. Circulation / JACC. 2024.',
      note: 'İzole bileaflet mekanik AVR’de köprülemesiz ara verme ve yüksek riskli mekanik kapaklarda UFH/DMAH köprüleme önerileri.',
    },
    {
      type: 'guideline',
      citation:
        'Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC Guidelines for the management of endocarditis. Eur Heart J. 2023;44(39):3948–4042.',
      note: 'Tüm protez kapaklar ve TAVI/TPVR’de Class I İE profilaksisi ve Klindamisinin profilaksiden çıkarılması.',
    },
    {
      type: 'trial',
      citation:
        'Kovacs MJ, Wells PS, Anderson DR, et al.; PERIOP2 Investigators. Postoperative low molecular weight heparin bridging treatment for patients at high risk of arterial thromboembolism. BMJ. 2021;373:n1205 & Wang TY et al. (PROACT Xa). NEJM Evid. 2023;2(7) & Eikelboom JW et al. (RE-ALIGN). N Engl J Med. 2013;369:1206–1214.',
      note: 'Mekanik kapaklarda DOAC kontrendikasyonu (RE-ALIGN, PROACT Xa) ve rutin köprülemenin yararsızlığı/kanama dengesi (PERIOP2).',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Valvular Heart Disease (Prosthetic Heart Valves) & Kopp SL, Vandermeulen E, et al. ASRA 2025 Regional Anesthesia Antithrombotic Guidelines (5th Ed.).',
      note: 'Protez kapak hemolizi, mekanik sağ kapakta PAC yasağı, acil düşük doz Vitamin K kuralı ve nöraksiyel blok güvenlik süreleri.',
    },
  ],
};
