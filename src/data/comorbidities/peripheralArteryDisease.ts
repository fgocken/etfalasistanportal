import { ComorbidityDefinition } from '../../types/comorbidities';

export const peripheralArteryDisease: ComorbidityDefinition = {
  id: 'peripheral-artery-disease',
  name: 'Periferik Arter Hastalığı (PAD / CLTI & Bypass Greftli / Stentli Hasta — Non-Vasküler Cerrahi)',
  englishName:
    'Peripheral Artery Disease (PAD / CLTI & Post-Bypass Graft / Stent — Non-Vascular Surgery) — Masked CAD (60–80%), COMPASS/VOYAGER Dual-Pathway Therapy, Cilostazol (HFrEF Contraindication), Strict Tourniquet Ban on Grafted/Ischemic Limbs & Acute Limb Ischemia Reperfusion',
  shortCode: 'Periferik Arter Hastalığı (PAD)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['endokrin_metabolik'],
  isOrphan: false,
  aliases: [
    'Periferik Arter Hastalığı',
    'PAH',
    'PAD',
    'PVD',
    'Periferik Vasküler Hastalık',
    'Peripheral Artery Disease',
    'Peripheral Vascular Disease',
    'CLTI',
    'Kritik Ekstremite İskemisi',
    'Kladikasyo',
    'İntermittan Kladikasyo',
    'ABI',
    'Fem-Pop Bypass Grefti',
    'Aortobifemoral Greft',
    'Silostazol',
    'COMPASS Rejimi',
    'VOYAGER-PAD',
    'Akut Ekstremite İskemisi',
    'ALI',
    'Reperfüzyon Sendromu',
    'Kompartman Sendromu',
  ],
  tags: [
    { label: 'Gizli KAH %60–80! (Kladikasyo 4 MET’i Maskeler) · Post-Op 24/48 sa hs-cTn (MINS) Şart!', tone: 'rose' },
    { label: 'Greftli / Ağır İskemik Bacakta TURNİKE MUTLAK YASAK! (Akut Greft Trombozu & Amputasyon!)', tone: 'amber' },
    { label: 'COMPASS (Rivaroksaban 2,5 mg + Aspirin) · Silostazol (HFrEF ✕ · ASRA 48 sa!) · DAPT!', tone: 'indigo' },
    { label: 'Normotermi · Topuk/Pozisyon Koruması · ALI 6P & Reperfüzyon Hiperkalemisi · ESC 2024 PAD', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESC 2024 PAD & Aort · ACC/AHA 2024 Lower Extremity PAD · COMPASS & VOYAGER-PAD · ESC 2022 & AHA/ACC 2024 NCS · Stoelting’s 8e',
  summary:
    'Bu monograf, aterosklerotik Periferik Arter Hastalığı (PAD; intermittan kladikasyo veya kronik ekstremite tehdit eden iskemi — CLTI) bulunan ya da daha önce alt ekstremite bypass grefti (fem-pop, aortobifemoral) veya periferik stenti yapılmış bir hastanın BAŞKA BİR NON-VASKÜLER CERRAHİYE (ortopedi, genel cerrahi, üroloji, göz vb.) gelmesi durumunda komorbidite odaklı perioperatif yönetimini kapsar. Anestezist için beş temel gerçek vardır: (1) PAD sistemik aterosklerozun en güçlü belirtecidir — hastaların %60–80’inde eşlik eden koroner arter hastalığı (KAH), %25–40’ında karotis stenozu ve sık DM/KOAH/KBH bulunur; üstelik bacak ağrısı (kladikasyo) hastanın 4 MET yürümesini engellediğinden ciddi KAH pre-op muayenede kolayca MASKELENİR (post-op 24/48 sa hs-cTn / MINS sürveyansı zorunludur!); (2) Güncel ESC/ACC 2024 PAD kılavuzlarıyla hastaların çoğu COMPASS/VOYAGER-PAD rejimi (düşük doz Rivaroksaban 2,5 mg 2×1 + Aspirin), DAPT veya PDE-3 inhibitörü Silostazol (HFrEF’de kontrendike, ASRA nöroaksiyel 48 saat bekleme!) kullanır; (3) Bypass greftli veya ağır iskemik (ABI < 0,5 / CLTI) ekstremitede pnömatik turnike, sıkı bandaj, aşırı kalça/diz fleksiyonu (litotomi) veya soğuk/hipotansiyon/aşırı vazokonstriktör akut greft trombozu ve uzuv kaybına yol açar; (4) İskemik ayakta topuk bası yarası saatler içinde gangrene ilerler → jel ped koruması + normotermi zorunludur; (5) Perioperatif dönemde ani gelişen Akut Ekstremite İskemisi (ALI — 6P) ve ardından gelişebilecek reperfüzyon hiperkalemisi / miyoglobinüri / kompartman sendromu erken tanınmalıdır.',
  redFlagBanner: {
    title: 'PERİFERİK ARTER HASTALIĞI 5 MUTLAK KURALI — GİZLİ KAH (%60–80), GREFTLİ BACAKTA TURNİKE YASAĞI, COMPASS/SİLOSTAZOL ASRA, SOĞUK/HİPOTANSİYON VE KOMPARTMAN',
    message:
      '1) BYPASS GREFTLİ (FEM-POP / AORTOBİFEMORAL), PERİFERİK STENTLİ VEYA AĞIR İSKEMİK (ABI < 0,5 / CLTI) EKSTREMİTEDE PNÖMATİK TURNİKE KULLANIMI AKUT GREFT TROMBOZU VE AMPÜTASYON YAPAR — MUTLAK YASAKTIR! 2) PAD HASTALARININ %60–80’İNDE CİDDİ KAH VARDIR VE KLADİKASYO NEDENİYLE 4 MET DEĞERLENDİRİLEMEZ — HER ORTA-MAJÖR NON-VASKÜLER CERRAHİDE YÜKSEK KAH HASTASI GİBİ YÖNET VE POST-OP 24/48 SA hs-cTn (MINS) TAKİP ET! 3) GÜNCEL İLAÇ TUZAĞI: COMPASS/VOYAGER REJİMİNDEKİ “DÜŞÜK DOZ” RİVAROKSABAN (2,5 mg 2×1) BİLE NÖROAKSİYEL BLOKTA ASRA KURALLARINA TABİDİR (24–48 SA ARA!); SİLOSTAZOL İSE HFrEF’DE KONTRENDİKEDİR VE NÖROAKSİYEL ÖNCESİ 48 SAAT KESİLİR! 4) HİPOTERMİ (< 36 °C), HİPOVOLEMİ, HİPOTANSİYON VE AŞIRI SAF α-AGONİST VAZOKONSTRİKSİYONU İSKEMİK EKSTREMİTEDE VE GREFTTE TROMBOZ TETİKLER! 5) AĞIR İSKEMİK / YENİ REVASKÜLARİZE BACAKTA YOĞUN MOTOR BLOKLU REJYONAL ANALJEZİ AKUT KOMPARTMAN SENDROMU AĞRISINI MASKELEYEBİLİR — DÜŞÜK KONSANTRASYONLU DUYUSAL BLOK VE SIK NÖROVASKÜLER KONTROL!',
  },
  cockpitHighlights: [
    {
      label: 'Maskelenmiş KAH Yükü',
      value: '%60–80 KAH · 4 MET Ölçülemez!',
      detail: 'Kladikasyo efor testini gizler! 5-derivasyon EKG (DII+V5), normotermi, Statin/BB devam + 24/48 sa hs-cTn (MINS)!',
      tone: 'rose',
    },
    {
      label: 'Ekstremite & Greft Koruması',
      value: 'Turnike ✕ · Litotomi Dikkat!',
      detail: 'Greftli/CLTI bacakta turnike = tromboz! Aşırı kalça/diz fleksiyonu, topuk basısı ve soğuk vazokonstriksiyonu önle!',
      tone: 'amber',
    },
    {
      label: 'COMPASS · Silostazol · DAPT',
      value: 'Riva 2,5 mg & Silostazol = ASRA!',
      detail: 'COMPASS Rivaroksaban 2,5 mg + Aspirin (ASRA kesme!). Silostazol: HFrEF ✕, taşikardi + ASRA 48 sa bekleme!',
      tone: 'indigo',
    },
    {
      label: 'ALI & Reperfüzyon',
      value: '6P Tarama · K⁺ / Miyoglobin',
      detail: 'Uyanmada distal nabız/Doppler kontrol et! Akut iskemide 6P + reperfüzyonda hiperkalemi, asidoz ve kompartman sendromu!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Sistemik Polivasküler Ateroskleroz (Neden PAD = KAH Eşdeğeri?): Alt ekstremite arterlerinde ciddi ateroskleroz bulunan hastaların %60–80’inde anjiyografik KAH, %25–40’ında karotis stenozu, %20–30’unda renal arter stenozu ve yüksek oranda diyabet, KOAH ve hipertansiyon vardır. Hasta bacak ağrısı (kladikasyo) nedeniyle 100 metreden fazla yürüyemediğinden anjina ortaya çıkmaz — bu nedenle fonksiyonel kapasitesi "iyi" veya "bilinmiyor" sanılan PAD hastası masada sessiz Mİ (MINS) geçirebilir!',
    'İskemik Perfüzyon & Poiseuille Yasası (Akım ∝ r⁴ × ΔP / Viskozite): Kritik darlık (> %70–80) veya sentetik bypass grefti distalinde damar yatağı zaten maksimal vazodilatedir ve perfüzyon tamamen sistemik MAP’a, kan viskozitesine ve lokal sıcaklığa bağımlıdır. İntraoperatif hipotansiyon, hipotermi (vazokonstriksiyon + artmış viskozite), hipovolemi veya aşırı α-agonist kullanımı düşük akımlı bypass greftini saatler içinde tromboze eder!',
    'COMPASS & VOYAGER-PAD Dual-Pathway İnhibisyonu (Yeni Nesil İlaç Gerçeği): ESC 2024 ve ACC/AHA 2024 kılavuzlarına göre yüksek riskli semptomatik PAD ve alt ekstremite revaskülarizasyonu sonrası hastalara artık rutin olarak "vasküler doz" Rivaroksaban (2,5 mg 2×1) + Aspirin (100 mg) reçete edilmektedir (MACE ve majör amputasyonu anlamlı azaltır). Anestezist için tuzak: Bu doz AF dozundan (20 mg) düşük görünse de direkt Faktör Xa inhibitörüdür — nöroaksiyel blok (spinal/epidural) öncesinde ASRA kurallarına göre mutlaka kesilme süresi (genellikle 24–48 saat, KBH’de daha uzun!) uygulanmalıdır!',
    'Silostazol Farmakolojisi (İki Gizli Tuzak): İntermittan kladikasyoda kullanılan Silostazol selektif bir PDE-3 inhibitörüdür (tıpkı Milrinon gibi!): (1) Kalp yetmezliğinde (herhangi bir şiddette HFrEF) mortaliteyi artırdığı için KESİNLİKLE KONTRENDİKEDİR ve perioperatif taşikardi/palpitasyon yapabilir; (2) Güçlü geri dönüşümlü trombosit agregasyon inhibisyonu yaptığından nöroaksiyel blok öncesi 48 saat (ASRA) kesilmesi gerekir!',
    'Akut Ekstremite İskemisi (ALI) & Reperfüzyon Sendromu: Uzun süreli turnike, greft katlanması (kinking), perioperatif hipotansiyon veya AF embolisiyle akut iskemik kalan ekstremite yeniden kanlandığında (reperfüzyon), anaerobik kas dokusundan sistemik dolaşıma saniyeler içinde masif potasyum (hiperkalemik arrest!), laktat (metabolik asidoz), miyoglobin (rabdomiyoliz → akut tübüler nekroz/ABH) ve vazodilatör sitokinler (ani derin hipotansiyon) boşalır; ayrıca fasyal kompartman içi ödemle akut kompartman sendromu gelişir!',
  ],
  severityClassification: {
    title: 'PAD Klinik Şiddeti (Fontaine / Rutherford / ABI) ve Non-Vasküler Cerrahi Yönetimi',
    rows: [
      {
        stage: 'Asemptomatik PAD veya Hafif-Orta İntermittan Kladikasyo (ABI 0,50–0,89)',
        criteria:
          'Yürümekle baldır/uyluk ağrısı, istirahat ağrısı veya doku kaybı yok; Statin + Aspirin ± Silostazol / COMPASS rejimi.',
        anestheticImplication:
          'Elektif non-vasküler cerrahiye alınabilir. Gizli KAH (RCRI + 5-derivasyon EKG + post-op MINS), Statin/Aspirin devamı, Silostazol/COMPASS ASRA kontrolü, normotermi ve bazal MAP koruması.',
      },
      {
        stage: 'Kronik Ekstremite Tehdit Eden İskemi — CLTI (ABI < 0,40–0,50 · İstirahat Ağrısı · Ülser / Gangren)',
        criteria:
          'Ayak bileği basıncı < 50 mmHg, istirahat ağrısı (ayağı sarkıtınca rahatlar), iyileşmeyen ülser/gangren; çok yüksek 1 yıllık MACE/mortalite!',
        anestheticImplication:
          'Elektif non-vasküler cerrahi öncesi kapsamlı kardiyak risk değerlendirmesi + infekte/nekrotik ülser kaynaklı sepsis kontrolü! Turnike MUTLAK ✕, topuk/cilt bası koruması, normotermi, MAP ≥ bazal, düşük konsantrasyonlu rejyonal (sempatektomi faydalı!) ve YBÜ/HDU izlemi.',
      },
      {
        stage: 'Önceki Bypass Grefti (Fem-Pop / Aortobifemoral) veya Periferik Stent Sonrası Hasta',
        criteria:
          'Sentetik/venöz greft veya yakın dönem iliyak/femoral stent; DAPT (ilk 1–3 ay!) veya VOYAGER (Rivaroksaban 2,5 mg + Aspirin).',
        anestheticImplication:
          'Yakın periferik stent (< 1–3 ay DAPT) varsa elektif cerrahiyi mümkünse ertele! Greftli bacakta TURNİKE MUTLAK YASAK, aşırı litotomi fleksiyonundan kaçın, sentetik greft enfeksiyonu antibiyotik profilaksisi ve post-op distal nabız/Doppler kontrolü!',
      },
      {
        stage: 'Akut Ekstremite İskemisi — ALI (6P: Pain, Pallor, Pulselessness, Poikilothermia, Paresthesia, Paralysis)',
        criteria:
          'Ani gelişen soğuk, soluk, nabızsız, duyu/motor kayıplı ekstremite (< 6 saat altın kurtarma penceresi!).',
        anestheticImplication:
          'Her türlü elektif non-vasküler cerrahi MUTLAK ERTELENİR → derhal IV Heparin + acil Damar Cerrahisi (embolektomi/tromboliz)! Reperfüzyonda hiperkalemi, asidoz ve miyoglobinüri hazırlığı!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'PAD = Gizli KAH (%60–80) ve Yüksek MACE Demektir (Kladikasyo 4 MET’i Maskeler!)',
      content:
        'Bacak ağrısı yüzünden yürüyemeyen PAD hastasında "göğüs ağrım yok" ifadesi koroner güvenliği göstermez! Pre-op RCRI/Gupta MACE skoru, EKG, DM/KBH/KOAH taraması yapılır; kronik Statin, β-bloker ve (stent/yüksek riskte) Aspirin kesilmez; orta-majör non-vasküler cerrahide 5-derivasyon EKG (DII+V5) ve ESC Sınıf I uyarınca post-op 24. & 48. saat hs-cTn (MINS) ölçülür.',
    },
    {
      number: 2,
      title: 'Bypass Greftli veya Ağır İskemik (CLTI / ABI < 0,5) Ekstremitede Pnömatik Turnike MUTLAK YASAKTIR!',
      content:
        'Ortopedik diz/ayak bileği cerrahisinde bypass grefti (fem-pop, fem-distal, aortobifemoral), stentli arter veya kritik iskemik (ABI < 0,5) bacağa pnömatik turnike uygulanması grefti ezerek geri dönüşsüz akut tromboz ve uzuv kaybına yol açar! Ameliyat öncesi "time-out" aşamasında cerrahi ekiple turnike yasağı, aşırı litotomi fleksiyonundan kaçınma ve post-op distal Doppler kontrolü netleştirilir.',
    },
    {
      number: 3,
      title: 'Güncel PAD İlaçlarını Tanı: COMPASS Rivaroksaban (2,5 mg) & Silostazol ASRA Kuralları!',
      content:
        '“Düşük doz” Rivaroksaban 2,5 mg 2×1 (COMPASS/VOYAGER-PAD) nöroaksiyel blok öncesinde mutlaka ASRA süresince (en az 24–48 saat, KBH’de daha uzun!) kesilmelidir. Silostazol ise PDE-3 inhibitörüdür: HFrEF’de kesinlikle kontrendikedir, taşikardi yapabilir ve nöroaksiyel blok öncesi 48 saat kesilir. Yakın dönem periferik stentli hastada (< 1–3 ay) DAPT’i plansız kesme!',
    },
    {
      number: 4,
      title: 'Normotermi (> 36 °C), Bazal MAP Koruması & Topuk/Bası Koruması — Greft Trombozunu Önle!',
      content:
        'Hipotermi (periferik vazokonstriksiyon + post-op titreme MVO₂ ↑), hipovolemi, hipotansiyon ve aşırı saf α-agonist vazokonstriksiyonu hem iskemik bacağın kollateral akımını hem de bypass greftinin açıklığını bozar! Aktif ısıtıcı (not: doğrudan ağır iskemik/soğuk ayağa yüksek ısılı temaslı ısıtıcı KOYMA — azalmış kan akımı ısıyı dağıtamadığından ciddi termal yanık yapar; gövdeyi ısıt!), topukları askıda/jel pedle koru ve MAP’ı bazalin ± %15’inde tut.',
    },
    {
      number: 5,
      title: 'Rejyonal Anestezi Avantajı vs Kompartman Sendromu Maskeleme Dengesi',
      content:
        'ASRA koagülasyon kurallarına uyulduğunda epidural veya periferik sinir bloğunun sağladığı sempatik blokaj vazodilatasyonla periferik akımı artırır, ağrıyı ve trombojenik stres yanıtını azaltır. Ancak ağır iskemik, travmatik veya yeni revaskülarize edilmiş bacakta yoğun motor bloklu/yüksek konsantrasyonlu lokal anestezik (ör. %0,5 Bupivakain) akut kompartman sendromunun şiddetli iskemik ağrısını maskeleyebilir → düşük konsantrasyonlu duyusal analjezi (%0,1–0,125 Bupivakain / %0,2 Ropivakain) ve sık nörovasküler muayene seçilir!',
    },
    {
      number: 6,
      title: 'Sentetik Vasküler Greft Enfeksiyonu Koruması & İnvaziv Arter Hattında Nabız/USG Kontrolü',
      content:
        'Sentetik periferik bypass grefti (PTFE/Dacron) enfeksiyonu son derece yıkıcıdır → ürolojik, GİS, ortopedik veya cilt kesili cerrahide zamanında antibiyotik profilaksisi ve katı asepsi uygulanır. İnvaziv arter hattı takarken (özellikle eşlik eden üst ekstremite aterosklerozu/subklavyen stenozunda!) mutlaka iki koldan tansiyon ölçümü, nabız/USG kontrolü yapılır ve dorsalis pedis / posterior tibial arter kanülasyonundan PAD hastasında KESİNLİKLE kaçınılır!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistemik MAP (Greft & İskemik Ekstremite Perfüzyonu)',
      direction: 'stable',
      target: 'Uyanık bazalin ± %10–15’i (MAP ≥ 65–75 mmHg; ağır CLTI/greftte ≥ 75 mmHg)',
      rationale: 'Kritik darlık ve bypass grefti distalinde damarlar maksimal dilate olduğundan akım doğrudan perfüzyon basıncına bağımlıdır.',
    },
    {
      parameter: 'Kalp Hızı (Gizli KAH %60–80 Koruması)',
      direction: 'down',
      target: '60–75/dk (Sinüs ritmi · Taşikardi > 85/dk önle!)',
      rationale: 'Yüksek gizli KAH yükü nedeniyle taşikardi perioperatif Tip 2 Mİ (MINS) riskini keskin biçimde artırır.',
    },
    {
      parameter: 'Çekirdek Sıcaklık & Periferik Isı',
      direction: 'up',
      target: 'Çekirdek ısı > 36,0–36,5 °C (Gövdeden aktif ısıt; iskemik ayağa direkt yüksek ısı ✕!)',
      rationale: 'Hipotermi güçlü periferik vazokonstriksiyon, artmış kan viskozitesi, greft trombozu ve titreme kaynaklı Mİ tetikler.',
    },
    {
      parameter: 'Hemoglobin & Viskozite Dengesi',
      direction: 'stable',
      target: 'Hb 8–10 g/dL (Htc ~%27–30; ne ağır anemi ne hiperviskozite!)',
      rationale: 'Ağır anemi hem iskemik bacağı hem gizli KAH’ı hipoksik bırakır; aşırı polisitemi ise kan viskozitesini artırıp düşük akımlı grefti tıkar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Greftli / Stentli / Ağır İskemik (ABI < 0,5 / CLTI) Bacakta Pnömatik Turnike & Sıkı Esmarch Bandajı',
        detail: 'Mekanik basıyla bypass greftini veya kritik stenotik arteri ezerek akut tromboza, doku nekrozuna ve amputasyona yol açar.',
        alternative: 'Turnikesiz cerrahi + damar cerrahisi görüşü ve ameliyat sonrası distal Doppler kontrolü',
      },
      {
        agent: 'Dorsalis Pedis / Posterior Tibial Arter Kanülasyonu & İskemik Ayağa Doğrudan Sıcak Uygulama',
        detail: 'Alt ekstremite arter kanülasyonu kollateral akımı kesip parmak/ayak nekrozu yapar; direkt sıcak pet ise kan akımı zayıf ciltte derin 3. derece termal yanık oluşturur!',
        alternative: 'Üst ekstremite (iki kol tansiyon kontrolü sonrası!) radyal arter hattı + gövdeden sıcak hava üflemeli ısıtma',
      },
      {
        agent: 'Silostazol — Eşlik Eden Kalp Yetmezliği (HFrEF) Varlığında veya Nöroaksiyel Blok Öncesi < 48 Saat!',
        detail: 'PDE-3 inhibitörü Silostazol HFrEF’de mortaliteyi artırır (kesin kontrendike!); ayrıca trombosit inhibisyonu nedeniyle spinal/epidural hematom riski taşır.',
        alternative: 'HFrEF’de kesinlikle kullanılmaz; nöroaksiyel blok planlanıyorsa ASRA uyarınca 48 saat önce kesilir',
      },
      {
        agent: 'Aşırı Yüksek Doz Saf α-Agonist (Fenilefrin) + Hipovolemi Kombinasyonu & NSAİİ’ler',
        detail: 'Hipovolemiyi düzeltmeden yüksek doz vazokonstriktör basmak iskemik ekstremite ve greft kan akımını keser; NSAİİ’ler eşlik eden KBH/KAH’ta ABH ve MACE riskini artırır.',
        alternative: 'Önce övolemi + normotermi sağla, gerekirse düşük titre vazopresör; analjezide Parasetamol + düşük konsantrasyonlu rejyonal blok',
      },
    ],
    caution: [
      {
        agent: 'COMPASS / VOYAGER-PAD Rejimi (Rivaroksaban 2,5 mg 2×1 + Aspirin) — Nöroaksiyel Blok & Kanama!',
        detail: 'Düşük doz görünse de direkt Faktör Xa inhibitörüdür ve Aspirin ile birlikte cerrahi kanama + spinal/epidural hematom riskini artırır.',
        alternative: 'ASRA kurallarına göre nöroaksiyel blok öncesi Rivaroksaban’ı en az 24–48 saat (eGFR’ye göre!) kes; Aspirin’i koruyucu olarak sürdür',
      },
      {
        agent: 'Yüksek Konsantrasyonlu / Yoğun Motor Bloklu Rejyonal Analjezi (Ağır İskemik / Travmatik Bacakta)',
        detail: 'Akut kompartman sendromunun en erken belirtisi olan şiddetli, opioidlere dirençli ağrıyı maskeleyebilir.',
        alternative: 'Düşük konsantrasyonlu duyusal blok (%0,1–0,125 Bupivakain / %0,2 Ropivakain) + sık kompartman/nabız/Doppler kontrolü',
      },
      {
        agent: 'Yüksek Doz Non-Selektif Beta-Blokerler (Ağır CLTI İstirahat Ağrısında)',
        detail: 'Kardiyoselektif β₁-blokerler (Metoprolol, Bisoprolol) PAD’de KAH koruması için TAMAMEN GÜVENLİDİR ve kesilmez; yalnızca non-selektif β₂ blokajı teorik periferik vazokonstriksiyon yapabilir.',
        alternative: 'Kronik kardiyoselektif β₁-blokerlere ameliyat sabahı KESİNLİKLE devam et!',
      },
    ],
    preferred: [
      {
        agent: 'Kardiyoselektif β₁-Bloker + Yüksek Yoğunluklu Statin + Aspirin (Ameliyat Sabahı Devam)',
        detail: 'PAD hastalarında perioperatif Mİ (MINS), inme ve greft trombozuna karşı en güçlü kanıtlı korumayı sağlar (ESC 2024).',
      },
      {
        agent: 'Düşük Konsantrasyonlu Rejyonal / Epidural Analjezi (ASRA Uygunsa) veya Dengeli Genel Anestezi',
        detail: 'Sempatik blokajla ağrı/katekolamin piklerini ve hiperkoagülabiliteyi azaltır; genel anestezide Sevofluran + Remifentanil/Fentanil pürüzsüz KAH koruması sunar.',
      },
      {
        agent: 'Gövde Üzerinden Aktif Isıtma + Sıcak İzotonik Dengeli Sıvılar',
        detail: 'Hem periferik vazokonstriksiyonu/greft trombozunu hem de post-op titreme kaynaklı Mİ’yi önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Statinler & Kronik Kardiyoselektif Beta-Blokerler',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Kesilmeden devam',
        rationale: 'Statin kesilmesi PAD’de perioperatif MACE ve greft oklüzyonunu artırır; β₁-bloker kesilmesi rebound taşikardi/Mİ yapar.',
      },
      {
        drugClass: 'Aspirin (Monoterapi veya COMPASS/DAPT Bileşeni)',
        action: 'continue',
        actionLabel: 'GENELLİKLE DEVAM',
        timing: 'Yalnızca kapalı alan (intrakraniyal/omurga) yüksek kanama riskli cerrahide cerrah+kardiyolojiyle değerlendirilir',
        rationale: 'Hem gizli KAH’tan hem periferik greft/stent trombozundan korur.',
      },
      {
        drugClass: 'Vasküler Doz Rivaroksaban (2,5 mg 2×1 — COMPASS / VOYAGER) & P2Y₁₂ (Klopidogrel) & Silostazol',
        action: 'individualize',
        actionLabel: 'ASRA & CERRAHİ KANAMA RİSKİNE GÖRE KES',
        timing: 'Rivaroksaban 2,5 mg: düşük kanamada 24 sa, yüksek kanama/nöroaksiyelde 24–48+ sa (eGFR’ye göre); Silostazol: nöroaksiyel öncesi 48 sa; Klopidogrel: 5 gün (yakın stent < 1–3 ay hariç!)',
        rationale: 'Spinal hematom/cerrahi kanama ile tromboz koruması arasındaki dengeyi sağlar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Ekstremite İskemisi — ALI (6P: Soğuk, Soluk, Nabızsız, Duyu/Motor Kayıplı Bacak)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF NON-VASKÜLER CERRAHİYİ MUTLAK ERTELE — Acil Damar Cerrahisi!',
      detail: 'Uzuv kurtarma penceresi 6 saattir; acil IV Heparin ve embolektomi/revaskülarizasyon önceliklidir.',
    },
    {
      condition: 'Yakın Dönem Periferik Arter Stenti (< 1–3 Ay Zorunlu DAPT Penceresi) veya İnfekte / Islak Gangrenli CLTI Sepsisi',
      decision: 'defer',
      decisionLabel: 'ERTELE — DAPT Tamamlanması veya Enfeksiyon/Kardiyak Optimizasyon',
      detail: 'Stent sonrası erken DAPT kesilmesi akut oklüzyona, kontrolsüz ayak sepsisi ise perioperatif septik şoka yol açar.',
    },
    {
      condition: 'Stabil Kladikasyo, Stabil Bypass Grefti veya Optimize CLTI (Aktif Enfeksiyon/ALI Yok)',
      decision: 'proceed',
      decisionLabel: 'YÜKSEK KAH ÖNLEMLERİ & TURNİKE YASAĞIYLA DEVAM',
      detail: 'Statin/β-bloker/Aspirin devamı, 5-derivasyon EKG, normotermi, bası/greft koruması ve 24/48 sa MINS takibiyle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'PAD evresi (kladikasyo mesafesi, istirahat ağrısı, ayak ülseri/enfeksiyonu), geçirilmiş tüm damar ameliyatları/greftlerin (fem-pop, aortobifemoral, stent) yeri ve tarihi kaydedilir.',
        'Bazal nörovasküler muayene (her iki ayakta dorsalis pedis / posterior tibial nabızlar veya el Doppleri sinyali, kapiller dolum, cilt ısısı, duyu/motor) yazılı belgelenir — post-op ani greft tıkanması ayrımı için zorunludur!',
        'Kladikasyo yüzünden maskelenmiş KAH semptomları, karotis üfürümü/TİA öyküsü, DM/nöropati, KOAH/sigara ve güncel COMPASS/Silostazol/DAPT ilaçları taranır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyon EKG (sessiz eski Q dalgası/iskemi/AF!), RCRI/Gupta MACE skoru, bazal hs-cTn (yüksek riskli cerrahide ESC Sınıf I), böbrek fonksiyonu (eGFR/kreatinin — renovasküler KBH!), HbA1c/glikoz, Hb ve koagülasyon.',
        'Bilinen greft/CLTI varsa son Doppler USG / ABI (< 0,5?) veya BT anjiyografi raporu görülür.',
      ],
      optimizationAndConsults: [
        'Sigaranın bırakılması, glisemi ve enfeksiyon optimizasyonu, cerrahi ekiple turnike yasağı + pozisyonlama (litotomi/topuk) + sentetik greft antibiyotik profilaksisi mutabakatı.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'ASRA antitrombotik kuralları izin veriyorsa düşük konsantrasyonlu rejyonal/epidural analjezi (sempatektomi vazodilatasyonu + ağrı/stres azaltma avantajı!) veya kardiyostabil dengeli genel anestezi güvenle uygulanabilir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyon EKG (DII + V5; yüksek gizli KAH yükü!), çekirdek ısı monitörizasyonu + gövdeden aktif ısıtma, orta-majör cerrahide invaziv arter hattı (iki koldan tansiyon ölçülüp üst ekstremiteden — alt ekstremiteden ASLA!).',
        'Ağır periferik vazokonstriksiyonda parmak SpO₂ sinyali zayıfsa kulak/alın sensörü kullanılır.',
      ],
      airwayManagement: [
        'Laringoskopi taşikardi/hipertansiyon piklerini Fentanil/Remifentanil + Lidokainle baskıla (gizli KAH koruması!).',
      ],
      inductionAndMaintenance: [
        'Kardiyostabil indüksiyon ve idame (HR 60–75/dk, MAP bazalin ± %15’i, normokapni, normotermi); hipovolemiyi erken dengeli kristalloidle düzeltip aşırı saf α-agonist yükünden kaçın.',
      ],
      ventilationFluidPosition: [
        'Pozisyonlama & Cilt Koruması: Topuklar yatak yüzeyinden askıda/jel pedle korunur (iskemik bası ülseri saatler içinde gangrene döner!); bypass greftli bacakta aşırı kalça/diz fleksiyonundan (litotomi) ve turnikeden kesinlikle kaçınılır.',
      ],
      emergenceAndExtubation: [
        'Titremesiz, ağrısız, taşikardisiz yumuşak ekstübasyon; ameliyathaneden çıkmadan önce mutlaka distal ayak ısısı, renk ve nabız/el Doppleri kontrolü yapılır!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'ESC 2022 Sınıf I MINS Sürveyansı: Orta-yüksek riskli non-vasküler cerrahi sonrası 24. ve 48. saat hs-cTn + 12-derivasyon EKG takibi!',
        'Düzenli distal nörovasküler kontrol (nabız/Doppler, kapiller dolum, ağrı, motor fonksiyon) — yeni soğuk/soluk/ağrılı bacak ACİL GREFT TROMBOZU / ALI kabul edilir!',
      ],
      analgesiaStrategy: [
        'Etkin ağrı kontrolü sempatik vazokonstriksiyonu ve taşikardiyi önler (Parasetamol + düşük konsantrasyonlu rejyonal/periferik blok + titre opioid); KBH/KAH nedeniyle NSAİİ’lerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Statin, β-bloker ve Aspirin kesintisiz sürdürülür; geçici kesilen COMPASS Rivaroksaban / P2Y₁₂ cerrahi hemostaz sağlanır sağlanmaz (genellikle 24–72 saatte) yeniden başlatılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pad-reperfusion-and-compartment',
      title: 'Perioperatif Akut Ekstremite İskemisi (ALI — 6P), Reperfüzyon Sendromu & Kompartman Koruması',
      badge: 'Vasküler Acil',
      tone: 'amber',
      items: [
        '6P Tarama: Pain (şiddetli ağrı), Pallor (solukluk), Pulselessness (nabız/Doppler kaybı), Poikilothermia (soğukluk), Paresthesia (uyuşma — erken sinir iskemisi!), Paralysis (motor kayıp — geç/kritik iskemi!).',
        'Reperfüzyon Sendromu (Uzamış İskemi / Turnike / Embolektomi Açılışında): Dakikalar içinde ani HİPERKALEMİ (EKG’de sivri T / geniş QRS / VF → IV Kalsiyum klorür 1 g + İnsülin/Dekstroz + Sodyum Bikarbonat hazır!), ağır laktik asidoz, ani vazoplejik hipotansiyon ve miyoglobinürik ABH (izotonik hidrasyon + idrar ≥ 1–2 mL/kg/sa)!',
        'Kompartman Sendromu Uyarısı: Pasif germeyle şiddetlenen ağrı + gergin kompartman (intrakompartmantal basınç > 30 mmHg veya ΔP [DKB − kompartman] < 30 mmHg) → acil fasiyotomi!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Post-Op / İntra-Op Akut Greft Trombozu (ALI) veya Reperfüzyon Hiperkalemik Arresti',
    subtitle: 'İlk 60 Saniyede Uzuv Kurtarma ve Reperfüzyon Elektrolit/Hemodinami Müdahalesi',
    triggers: [
      'Greftli/iskemik bacakta yanlışlıkla turnike, aşırı litotomi fleksiyonu, hipotansiyon veya hipotermi sonrası akut oklüzyon',
      'Uzamış ekstremite iskemisinin veya turnikenin açılmasıyla gelişen masif reperfüzyon hiperkalemisi ve asidoz',
    ],
    recognition: [
      'Uyanmada ani soğuk, soluk, Doppler sinyali kaybolmuş, şiddetli ağrılı/uyuşuk bacak (ALI)',
      'Turnike/klemp açılışında monitörde ani sivri T, geniş QRS, bradikardi/VF ve derin hipotansiyon (Reperfüzyon K⁺ krizi!)',
    ],
    immediateSteps: [
      '1. AKUT GREFT TROMBOZU / ALI SAPTANDIYSA: Bacağı düz/hafif aşağı pozisyona al, hastayı ısıt, MAP’ı ≥ 75–85 mmHg’ye çıkar, cerrahi kanama izniyle IV Unfraksiyone Heparin (50–80 Ü/kg bolus) için derhal ACİL DAMAR CERRAHİSİNİ çağır (< 6 saat kurtarma penceresi!).',
      '2. REPERFÜZYON HİPERKALEMİSİ / ARİTMİSİ İSE: Derhal IV Kalsiyum Klorür 1 g (veya Kalsiyum Glukonat 3 g — miyokart membran stabilizasyonu!), FiO₂ 1,0, dakika ventilasyonunu artır (asidozu düzelt), IV Sodyum Bikarbonat (50–100 mEq), 10 Ü Kristalize İnsülin + %20 Dekstroz ve Noradrenalin başlat!',
      '3. MİYOGLOBİNÜRİ & KOMPARTMAN TAKİBİ: Yüksek debili izotonik sıvıyla idrar çıkışını 1–2 mL/kg/sa’da tut (koyu çay rengi idrar/CK takibi) ve gergin bacakta erken fasiyotomi değerlendir!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-mi',
    portalEmergencyLabel: 'İntraoperatif Mİ / Hemodinamik Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Gizli KAH (%60–80) taraması yapıldı (RCRI, EKG, bazal hs-cTn); Statin, kardiyoselektif β₁-bloker ve Aspirin ameliyat sabahı verildi',
    'COMPASS Rivaroksaban (2,5 mg), Silostazol (HFrEF’de ✕ · ASRA 48 sa!) ve periferik stent DAPT süreleri ASRA’ya göre planlandı',
    'Bypass greftli / stentli / ağır iskemik (ABI < 0,5) bacakta TURNİKE YASAĞI ve aşırı litotomi fleksiyonundan kaçınma cerrahi ekiple netleştirildi',
    'Pre-op bazal distal nabız / el Doppleri kaydedildi; topuk bası koruması, gövdeden aktif ısıtma (> 36 °C) ve üst ekstremite arter hattı hazırlandı',
    'MAP ≥ bazalin ± %15’i, HR 60–75/dk, sentetik greft antibiyotik profilaksisi, uyanmada distal Doppler kontrolü ve post-op 24/48 sa hs-cTn (MINS) planlandı',
  ],
  contextualLinks: [
    {
      label: 'Subklavyen Çalma & Koroner-Subklavyen Çalma Sendromu (SSS / CSSS)',
      href: '#arac=comorbidities&sub=subclavian-steal-syndrome',
      badge: 'Vasküler',
    },
    {
      label: 'Alt Ekstremite Kronik Venöz Hastalığı — CVI (Karışık Ülser & ABI < 0,5 Kompresyon Yasağı)',
      href: '#arac=comorbidities&sub=chronic-venous-disease',
      badge: 'Venöz',
    },
    {
      label: 'Koroner Arter Hastalığı — KAH (Gizli KAH %60–80, DAPT & MINS)',
      href: '#arac=comorbidities&sub=coronary-artery-disease',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Aort Anevrizması (EVAR / Aortobifemoral Greft & AEF Koruması)',
      href: '#arac=comorbidities&sub=aortic-aneurysm',
      badge: 'Aort',
    },
    {
      label: 'Karotis Arter Hastalığı (Eşlik Eden %25–40 Polivasküler Stenoz)',
      href: '#arac=comorbidities&sub=carotid-artery-disease',
      badge: 'Vasküler',
    },
    {
      label: 'Diabetes Mellitus (Diyabetik Ayak, Nöropati & Sessiz İskemi)',
      href: '#arac=comorbidities&sub=diabetes-mellitus',
      badge: 'Endokrin',
    },
    {
      label: 'Antitrombotik & Rejyonal Matris (ASRA · COMPASS / Silostazol / DAPT)',
      href: '#arac=preop&sub=antithrombotic-matrix',
      badge: 'Pre-Op',
    },
    {
      label: 'Rivaroksaban Protokolü (COMPASS 2,5 mg & ASRA Kesme Süresi)',
      href: '#tedavi=rivaroxaban',
      badge: 'İlaç',
    },
    {
      label: 'Aspirin Protokolü (PAD & Greft Trombozu Koruması)',
      href: '#tedavi=aspirin',
      badge: 'İlaç',
    },
    {
      label: 'Potasyum Yönetimi (Reperfüzyon Hiperkalemisi Kurtarma)',
      href: '#tedavi=potassium',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Mazzolai L, Teixido-Tura G, Lanzi S, et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases. Eur Heart J. 2024;45(36):3538-3700.',
      type: 'guideline',
      note: 'PAD/CLTI sınıflaması, polivasküler KAH/karotis birlikteliği, COMPASS/VOYAGER dual-pathway antitrombotik stratejisi ve kardiyoselektif β-bloker güvenliği.',
    },
    {
      citation:
        'Gornik HL, Aronow HD, Goodney PP, et al. 2024 ACC/AHA/AACVPR/APMA/ABC/SCAI/SVM/SVN/SVS/SIR/VESS Guideline for the Management of Lower Extremity Peripheral Artery Disease. Circulation / JACC. 2024.',
      type: 'guideline',
      note: 'CLTI/ALI yönetimi, Silostazol’ün HFrEF’de Sınıf III kontrendikasyonu, Statin/antiplatelet tedavisi ve revaskülarizasyon sonrası takip.',
    },
    {
      citation:
        'Eikelboom JW, Connolly SJ, Bosch J, et al. (COMPASS) N Engl J Med. 2017 & Bonaca MP, et al. (VOYAGER PAD) N Engl J Med. 2020.',
      type: 'trial',
      note: 'PAD’de düşük doz Rivaroksaban (2,5 mg 2×1) + Aspirin kombinasyonunun MACE ve akut ekstremite iskemisi/ampütasyonu anlamlı azalttığını kanıtlayan RKÇ’ler.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Kopp SL, et al. ASRA 2025 Regional Anesthesia Antithrombotic Guidelines.',
      type: 'textbook',
      note: 'PAD’de turnike/greft trombozu koruması, reperfüzyon hiperkalemisi, kompartman sendromu ve COMPASS/Silostazol nöroaksiyel bekleme süreleri.',
    },
  ],
};
