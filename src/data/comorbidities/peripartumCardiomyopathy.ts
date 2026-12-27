import { ComorbidityDefinition } from '../../types/comorbidities';

export const peripartumCardiomyopathy: ComorbidityDefinition = {
  id: 'peripartum-cardiomyopathy',
  name: 'Peripartum Kardiyomiyopati (PPCM · ORPHA:404521)',
  englishName:
    'Peripartum Cardiomyopathy (PPCM · ORPHA:404521) — Obstetric Anesthesia, Graded Epidural vs Cardiostable GA, Oxytocin Bolus Ban, Postpartum Autotransfusion & ESC BOARD Protocol',
  shortCode: 'Peripartum KMP (PPCM)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:404521',
  aliases: [
    'Peripartum Kardiyomiyopati',
    'Peripartum Cardiomyopathy',
    'PPCM',
    'Gebelik Kardiyomiyopatisi',
    'Postpartum Kalp Yetmezliği',
    'Doğum Sonrası Kalp Yetmezliği',
    'BOARD Protokolü',
    'Bromokriptin',
    'ORPHA:404521',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:404521) · Gebeliğin Son Ayı – Postpartum 5 Ay · LVEF < %45 Sistolik KY!', tone: 'indigo' },
    { label: 'OKSİTOSİN HIZLI BOLUS ✕! · Ergometrin & Karboprost KESİNLİKLE ✕! · Tek Doz Yüksek Spinal ✕!', tone: 'rose' },
    { label: 'Stabilde Yavaş Kademeli Epidural/CSE · Dekompanse/Antikoagülede Kardiyostabil GA (Arter + İnotrop)', tone: 'amber' },
    { label: 'Postpartum Ototransfüzyon (24–72 s Ödem!) · Yüksek Trombüs/Emboli · ESC BOARD · OrphanAnesthesia', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'ESC 2018 Gebelikte KVH & 2019 PPCM Konsensüsü · AHA/SOAP Obstetrik Kardiyak · Orphanet (ORPHA:404521) · Chestnut’s Obstetric Anesthesia',
  summary:
    'Peripartum Kardiyomiyopati (PPCM; ORPHA:404521), gebeliğin son ayı ile doğum sonrası ilk 5 ay arasında başka bir kalp hastalığı olmadan gelişen, LVEF < %45 ile karakterize hayatı tehdit eden gebeliğe özgü dilate sistolik kalp yetmezliğidir (preeklampsi/eklampsi, çoğul gebelik ve ileri anne yaşı güçlü risk faktörleridir). Normal gebelik dispnesi ve ödemiyle karışarak sıkça geç tanı alır! Obstetrik anestezi yönetiminin beş mutlak kuralı vardır: (1) DOĞUM VE ANESTEZİ TEKNİĞİ — stabil, övolemik ve antikoagülasyonu uygun hastada YAVAŞ KADEMELİ EPİDURAL (veya çok düşük doz CSE) ağrı/katekolamin/afterload sıçramasını ve 2. evre ıkınmasını önlediği için 1. tercihtir; TEK DOZ YÜKSEK SPİNAL KESİNLİKLE YASAKTIR! Akut dekompanse, hipoksemik, inotrop alan veya tam antikoagüle hastada ise indüksiyon öncesi arter hattı + Etomidat/opioid ile KARDİYOSTABİL GENEL ANESTEZİ (+ neonatoloji hazır!) seçilir; (2) UTEROTONİK KIRMIZI BAYRAĞI — HIZLI IV OKSİTOSİN BOLUSU ani sistemik vazodilatasyon + taşikardi + PVR artışıyla ani kardiyak arrest yapar → yalnızca çok yavaş seyreltilmiş infüzyon! Metilergonovin (Ergometrin) ve Karboprost (PGF2α) KESİNLİKLE YASAKTIR!; (3) POSTPARTUM OTOTRANSFÜZYON KRİZİ — doğum anında uterustan 500–800 mL kan dolaşıma geri döner + aortokaval bası kalkar → ilk 24–72 saat akut pulmoner ödemin zirve yaptığı dönemdir (katı sıvı kısıtlaması + erken Furosemid/GTN + YBÜ!); (4) YÜKSEK TROMBOEMBOLİ RİSKİ — gebelik hiperkoagülabilitesi + LVEF < %35 + Bromokriptin (ESC BOARD rejimi) nedeniyle LV mural trombüs, inme ve PE riski çok yüksektir (antikoagülasyon & ASRA 2025!); (5) GEBELİKTE İLAÇ GÜVENLİĞİ — doğum öncesi ACEi/ARB/ARNI/MRA/SGLT2i TERATOJENİKTİR (Hidralazin + Nitrat + Beta-1 selektif + Furosemid kullanılır).',
  redFlagBanner: {
    title: 'MUTLAK GÜVENLİK KURALLARI — OKSİTOSİN BOLUS / ERGOMETRİN / KARBOPROST YASAĞI, TEK DOZ SPİNAL YASAĞI VE POSTPARTUM OTOTRANSFÜZYON',
    message:
      '1) HIZLI IV OKSİTOSİN BOLUSU (5–10 Ü PUŞE!) ANİ SİSTEMİK VAZODİLATASYON, TAŞİKARDİ VE PVR ARTIŞIYLA PPCM’DE KARDİYAK ARREST YAPAR → YALNIZCA YAVAŞ SEYRELTİLMİŞ İNFÜZYON (KURAL-3 / 0,5–1 Ü YAVAŞ TİTRE)! 2) METİLERGONOVİN (ERGOMETRİN — AĞIR VAZOSPAZM / HİPERTANSİYON / Mİ!) VE KARBOPROST (PGF2α — AĞIR PVR ARTIŞI / BRONKOSPAZM!) KESİNLİKLE YASAKTIR! 3) TEK DOZ YÜKSEK SPİNAL ANESTEZİ ANİ SEMPATOLİZLE DERİN ŞOK YAPAR → STABİL HASTADA YAVAŞ KADEMELİ EPİDURAL / CSE, DEKOMPANSE VEYA ANTİKOAGÜLE HASTADA İNDÜKSİYON ÖNCESİ ARTER HATTIYLA KARDİYOSTABİL GENEL ANESTEZİ! 4) DOĞUMDAN HEMEN SONRA 500–800 mL OTOTRANSFÜZYONLA AKUT PULMONER ÖDEM GELİŞİR → DOĞUM SONRASI KATI SIVI KISITLAMASI, ERKEN IV FUROSEMİD VE EN AZ 24–48 SAAT YBÜ İZLEMİ! 5) BROMOKRİPTİN (ESC BOARD) VE LVEF < %35 VARLIĞINDA ANTİKOAGÜLASYON ZORUNLUDUR — NÖRAKSİYEL ÖNCESİ LMWH/HEPARİN SAATLERİNİ (ASRA 2025) KONTROL ET!',
  },
  cockpitHighlights: [
    {
      label: 'Uterotonik Güvenliği',
      value: 'Oksitosin Bolus ✕ · Ergometrin ✕',
      detail: 'Yalnızca yavaş seyreltilmiş Oksitosin infüzyonu (± Mizoprostol)! Karboprost ✕ · PPH’de cerrahi/B-Lynch/balon!',
      tone: 'rose',
    },
    {
      label: 'Obstetrik Anestezi',
      value: 'Kademeli Epidural vs Kardiyostabil GA',
      detail: 'Tek doz yüksek spinal ✕! Sol lateral tilt! Dekompanse/antikoagüle: Arter + Etomidat + Remifentanil (+ Neonatoloji).',
      tone: 'amber',
    },
    {
      label: 'Postpartum Ototransfüzyon',
      value: '500–800 mL Ani Yük → YBÜ!',
      detail: 'Doğum sonrası 24–72 s akut pulmoner ödem zirvesi! Katı sıvı kısıtlaması + erken Furosemid / GTN / NIV.',
      tone: 'indigo',
    },
    {
      label: 'ESC BOARD & Trombüs',
      value: 'Bromokriptin + Antikoagülan!',
      detail: 'Gebelikte ACEi/ARNI/MRA ✕ (Hidralazin+Nitrat)! LVEF < %35 + Bromokriptin → yüksek LV trombüs / PE riski!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Patogenez — 16-kDa Prolaktin Fragmanı ve Anti-Anjiyojenik Stres (sFlt-1): Oksidatif stres altında Katepsin-D enzimi 23-kDa prolaktini kardiyotoksik ve anti-anjiyojenik 16-kDa prolaktin fragmanına böler; plasental sFlt-1 artışıyla (preeklampsiyle güçlü ortak mekanizma!) mikrovasküler endotel hasarı ve akut dilate miyokard yetmezliği gelişir. ESC "BOARD" protokolündeki Bromokriptin (dopamin D2 agonisti) prolaktin salınımını baskılayarak bu kaskadı kesmeyi hedefler.',
    'Gebeliğin Kardiyovasküler Yükü ve Postpartum Ototransfüzyon Paradoksu: 3. trimesterde kan hacmi ve kalp debisi %40–50 artmıştır. Doğum sırasında uterusun kasılmasıyla 500–800 mL kan anında santral dolaşıma geri pompalanır ve büyümüş uterusun vena kava inferior üzerindeki basısı ortadan kalkar → santral venöz dönüş ve LVEDP dakikalar içinde fırlayarak en yüksek akut pulmoner ödem penceresini (doğumdan sonraki ilk 24–72 saat!) yaratır.',
    'Aşırı Tromboembolik Eğilim: Gebeliğin fizyolojik hiperkoagülabilitesi, dilate akinetik sol ventrikül (LVEF < %35), endotel hasarı ve Bromokriptin’in protrombotik etkisi birleşince PPCM hastalarında LV mural trombüs, inme, koroner emboli ve pulmoner emboli oranları diğer tüm kardiyomiyopatilerden yüksektir.',
    'Doğum Öncesi vs Doğum Sonrası İlaç Kısıtlaması: Gebelik devam ederken ACEi, ARB, ARNI, MRA ve SGLT2i fetotoksik/teratojeniktir — afterload kontrolü Hidralazin + organik nitratlarla, hız kontrolü Metoprolol (beta-1 selektif; Atenolol IUGR yaptığı için kaçınılır!), konjesyon ise dikkatli Furosemid ile yönetilir. Doğumdan hemen sonra (emzirme Bromokriptinle durdurulmuşsa tam dörtlü GDMT; emziriliyorsa Enalapril/Kaptopril + Metoprolol + Spironolakton uyumlu rejim) hızla kalp yetmezliği tedavisine geçilir.',
    'Geç Dönem Non-Obstetrik Cerrahiler ve Tekrar Gebelik: PPCM hastalarının ~%50–60’ında LVEF 6–12 ayda normale (≥ %50) döner ancak subklinik kontraktil rezerv azalmış kalabilir; LVEF < %50 kalan hastalarda sonraki gebelikte relaps ve maternal mortalite çok yüksektir (%20–50).',
  ],
  severityClassification: {
    title: 'PPCM Klinik Şiddeti ve Doğum / Anestezi Planlaması',
    rows: [
      {
        stage: 'Stabil Kompanse PPCM (LVEF %35–44, NYHA I–II, Antikoagülan Zamanlaması Uygun)',
        criteria: 'Övolemik, istirahat dispnesi yok, oksijen ihtiyacı yok, fetal durum stabil.',
        anestheticImplication:
          'Vajinal doğum + erken yavaş kademeli epidural analjezi (2. evrede pasif iniş + vakum/forseps destekli ıkınmasız doğum!) veya sezaryen gerekirse kademeli epidural / çok düşük doz CSE + arter hattı + yavaş Oksitosin infüzyonu.',
      },
      {
        stage: 'İleri Semptomatik PPCM (LVEF < %30–35, NYHA III, Konjesyon veya LV Trombüsü)',
        criteria: 'Yüksek trombüs/emboli ve aritmi riski; sıklıkla terapötik LMWH/heparin veya orta doz diüretik altında.',
        anestheticImplication:
          'Multidisipliner Kardiyo-Obstetrik Konsey (3. basamak merkez)! Arter hattı + TEE/FOZUS + hazır Noradrenalin/Dobutamin; nöraksiyel yalnızca ASRA 2025 uygun ve övolemikse çok yavaş epidural, değilse kardiyostabil GA + zorunlu post-op YBÜ!',
      },
      {
        stage: 'Akut Dekompanse PPCM / Kardiyojenik Şok (NYHA IV, Hipoksemi, İnotrop / MCS)',
        criteria: 'Akut akciğer ödemi, ortopne, hipotansiyon, laktat yüksekliği, SCAI C–E veya fetal distres.',
        anestheticImplication:
          'Maternal stabilizasyon öncelikli + acil sezaryen (kardiyostabil GA: indüksiyon öncesi arter + santral hat, Etomidat + Remifentanil/Fentanil [neonatoloji hazır!], Noradrenalin + Dobutamin/Levosimendan, gerekirse erken Impella/VA-ECMO!).',
      },
      {
        stage: 'Geçirilmiş PPCM Öykülü Hasta — Non-Obstetrik Cerrahi',
        criteria: 'Doğum sonrası > 6–12 ay; LVEF tamamen toparlanmış (≥ %50) veya kalıcı düşük (< %45).',
        anestheticImplication:
          'Güncel EKO zorunlu! Kalıcı düşük LVEF varsa tam HFrEF/DCM protokolü; LVEF ≥ %50 toparlandıysa bile yüksek stres/sıvı yükünde subklinik rezerv kaybı gözetilir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Hızlı IV Oksitosin Bolusu, Ergometrin ve Karboprost KESİNLİKLE YASAKTIR',
      content:
        'Sezaryen veya vajinal doğum sonrası rutin 5–10 Ü IV Oksitosin puşesi PPCM’de ani SVR çöküşü, taşikardi ve PVR artışıyla kardiyak arrest yapar! Yalnızca düşük doz yavaş seyreltilmiş Oksitosin infüzyonu (ör. 0,5–1 Ü 5–10 dakikada titre veya 3 Ü 15–30 dk infüzyon + idame) verilir. Metilergonovin (ağır hipertansiyon/koroner spazm!) ve Karboprost (PVR/bronkospazm!) yasaktır; atoni gelişirse Mizoprostol, Traneksamik asit, uterus masajı, Bakri balonu veya B-Lynch sütürü kullanılır.',
    },
    {
      number: 2,
      title: 'Tek Doz Yüksek Spinal Yasak — Stabilde Yavaş Kademeli Epidural / CSE, Dekompanse/Antikoagülede Kardiyostabil GA',
      content:
        'Tek doz spinal ani sempatolizle derin hipotansiyon ve ardından verilen sıvıyla doğum sonrası pulmoner ödem yaratır. Stabil PPCM’de (ASRA 2025 uygunsa) yavaş titre epidural kateterle (her 5 dk’da 3–5 mL) T4–T6 bloğa çıkmak hemodinamiyi mükemmel korur; dekompanse, hipoksemik, ortopneli veya terapötik antikoagüle hastada ise indüksiyon öncesi arter hattıyla kardiyostabil genel anestezi uygulanır.',
    },
    {
      number: 3,
      title: 'Sol Lateral Uterin Tilt’i (15°) İndüksiyondan Doğuma Kadar Asla Unutma',
      content:
        'Aortokaval bası zaten sınırda olan venöz dönüşü ve uteroplasental perfüzyonu saniyeler içinde çökertir; anne mutlaka sol yan 15° eğimli konumlandırılır.',
    },
    {
      number: 4,
      title: 'Genel Anestezide Kardiyostabil Modifiye RSI + Neonatoloji Ekibi Ameliyathanede Hazır',
      content:
        'Gebe dolu mide + zor hava yolu + düşük EF üçlüsü bir aradadır: baş elevasyonlu (ramped) preoksijenasyon, Etomidat (0,2–0,3 mg/kg) + kısa etkili Remifentanil (0,5–1 mcg/kg bolus / düşük infüzyon — anne laringoskopi hipertansiyonunu önler, plazma esterazıyla hızla yıkılır!) veya Fentanil + Roküronyum (1,0–1,2 mg/kg + Sugammadeks hazır) uygulanır; yenidoğan solunum depresyonuna karşı pediatri/neonatoloji ekibi doğum anında salonda bulunur.',
    },
    {
      number: 5,
      title: 'Doğum Anı ve İlk 24–72 Saat Postpartum Ototransfüzyon Koruması',
      content:
        'Doğum öncesi sıvı kısıtlaması (kuru-övolemik) uygulanır; bebek doğup plasenta ayrıldığında 500–800 mL ototransfüzyonla gelişebilecek ani akciğer ödemine karşı IV Furosemid (20–40 mg), IV Nitrogliserin ve NIV (CPAP/BiPAP) hazır tutulur ve hasta en az 24–48 saat YBÜ’de izlenir.',
    },
    {
      number: 6,
      title: 'ESC “BOARD” Tedavisi ve Antikoagülasyon — Nöraksiyel Saatlerini Milimetrik Kontrol Et',
      content:
        'LVEF < %35 veya Bromokriptin kullanan tüm PPCM hastaları yüksek tromboemboli riski nedeniyle profilaktik/terapötik LMWH veya heparin altındadır (nöraksiyel öncesi ASRA 2025: profilaktik LMWH 12 saat, terapötik LMWH 24 saat!). Bromokriptin nadir vazospazm/hipertansiyon yapabileceğinden kan basıncı yakından izlenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Afterload (SVR / MAP)',
      direction: 'down',
      target: 'Normal-hafif düşük SVR · MAP ≥ 65–70 mmHg (uteroplasental perfüzyonu koru, ani SKB > 150 ✕!)',
      rationale:
        'Doğum ağrısı/laringoskopi hipertansiyonu akut pulmoner ödem yapar; ağır hipotansiyon ise hem anne koronerlerini hem fetüsü riske atar.',
    },
    {
      parameter: 'Preload (Önyük) — Doğum Öncesi vs Sonrası',
      direction: 'down',
      target: 'Övolemik-hafif kuru · Postpartum 500–800 mL ototransfüzyon için sıvı yükleme ✕!',
      rationale:
        'Sezaryen öncesi rutin 1000 mL kristaloid "preloading" PPCM’de doğum sonrası ağır pulmoner ödeme dönüşür.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: 'Sinüs ritmi · 70–95/dk (gebelikte fizyolojik +15/dk; taşikardi > 110/dk ve Oksitosin taşikardisi ✕)',
      rationale:
        'Aşırı taşikardi miyokard O₂ tüketimini artırıp dekompansasyonu hızlandırır.',
    },
    {
      parameter: 'Uteroplasental & Maternal Oksijenasyon',
      direction: 'stable',
      target: 'SpO₂ ≥ %95 · Gebelik normokapnisi (PaCO₂ 30–34 mmHg) · Sol lateral tilt 15°',
      rationale:
        'Maternal hipoksemi ve derin hipokapni (uterin vazokonstriksiyon) fetal asidoza yol açar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Hızlı IV Oksitosin Bolusu (5–10 Ü Puşe!)',
        detail:
          'Ani sistemik vazodilatasyon, derin hipotansiyon, refleks taşikardi, PVR artışı ve koroner vazospazmla PPCM’de kardiyak arrest tetikler.',
        alternative: 'Yalnızca yavaş seyreltilmiş Oksitosin infüzyonu (0,5–1 Ü yavaş titre / 3 Ü 15–30 dk infüzyon).',
      },
      {
        agent: 'Metilergonovin (Ergometrin) ve Karboprost (PGF2α — Hemabate)',
        detail:
          'Ergometrin şiddetli sistemik hipertansiyon, koroner vazospazm ve pulmoner ödem; Karboprost ağır pulmoner vazokonstriksiyon (PVR ↑↑) ve bronkospazm yapar.',
        alternative: 'Yavaş Oksitosin infüzyonu, Mizoprostol (PGE1 — rektal/sublingual), Traneksamik asit (1 g IV) ve mekanik hemostaz (Bakri balonu / B-Lynch).',
      },
      {
        agent: 'Tek Doz Yüksek Spinal Anestezi ve Rutin Kristaloid Ön Yükleme',
        detail:
          'Ani sempatoliz + blok çözülünce ve postpartum ototransfüzyonla birleşen aşırı sıvı → akut akciğer ödemi!',
        alternative: 'Yavaş kademeli epidural / çok düşük doz CSE (+ düşük doz Noradrenalin/Fenilefrin infüzyonu) veya kardiyostabil GA.',
      },
      {
        agent: 'Gebelik Sırasında ACEi, ARB, ARNI, MRA, SGLT2i ve Atenolol',
        detail:
          'ACEi/ARB/ARNI/MRA/SGLT2i fetal renal disgenezi/teratojeniktir; Atenolol fetal büyüme geriliği (IUGR) yapar.',
        alternative: 'Doğum öncesi Hidralazin + Nitrat + Metoprolol + dikkatli Furosemid; doğum sonrası GDMT’ye geçiş.',
      },
      {
        agent: 'NSAİİ’ler (Postpartum Analjezide!)',
        detail:
          'PPCM’de sodyum/su retansiyonu, akut KY dekompansasyonu ve preeklampsi eşlik ediyorsa ağır hipertansiyon/ABY yapar (doğum öncesi ayrıca duktus arteriozus kapanması!).',
        alternative: 'Epidural analjezi, TAP/QL bloğu, Parasetamol ve dikkatli titre opioid.',
      },
    ],
    caution: [
      {
        agent: 'Bromokriptin (ESC BOARD Rejimi)',
        detail:
          'Nadir de olsa tromboemboli, miyokard iskemisi, serebral vazospazm ve hipertansiyon bildirilmiştir — antikoagülasyonsuz kullanılmaz ve hipertansif preeklampside çok dikkatli izlenir.',
        alternative: 'Kardiyoloji liderliğinde en az profilaktik LMWH/heparin eşliğinde ve yakın kan basıncı takibiyle.',
      },
      {
        agent: 'Yüksek Doz Beta-Agonist Tokolitikler (Terbutalin, Ritodrin)',
        detail:
          'Ağır taşikardi ve miyokard iskemisiyle dakikalar içinde akut pulmoner ödem yapar — PPCM’de kesinlikle kaçınılır.',
        alternative: 'Gerekirse Magnezyum sülfat (serum düzeyi takibiyle!) veya Atosiban.',
      },
      {
        agent: 'Remifentanil / Fentanil (Doğum Öncesi GA İndüksiyonunda)',
        detail:
          'Plasentayı geçerek yenidoğanda geçici solunum depresyonu yapabilir; ancak anne hayatını kurtarmak için laringoskopi hipertansiyonunu önlemek önceliklidir.',
        alternative: 'Remifentanil (ultra-kısa etki!) tercih edilir ve yenidoğan resüsitasyonu için neonatoloji ekibi salonda hazır bulundurulur.',
      },
    ],
    preferred: [
      {
        agent: 'Yavaş Kademeli Epidural Analjezi / Anestezi (Düşük Doz Lokal Anestezik + Fentanil)',
        detail:
          'Ağrı kaynaklı katekolamin ve afterload artışını önler, ıkınmayı kaldırır ve hemodinamiyi yavaş titre ederek korur (ASRA 2025 uygunsa!).',
      },
      {
        agent: 'Etomidat + Remifentanil + Roküronyum / Sugammadeks (Kardiyostabil GA Gerektiğinde)',
        detail:
          'Dekompanse veya antikoagüle PPCM’de hem anne miyokardını hem hava yolunu en güvenli şekilde korur.',
      },
      {
        agent: 'Noradrenalin (Düşük Doz) ve Dobutamin / Levosimendan (Düşük Debi / Şokta)',
        detail:
          'Anne MAP ve uteroplasental perfüzyonu korur; ağır şokta Levosimendan veya erken Impella/VA-ECMO kurtarıcıdır.',
      },
      {
        agent: 'Traneksamik Asit (1 g IV — Postpartum Kanamada) ve Yavaş Oksitosin İnfüzyonu',
        detail:
          'Hemodinamik dalgalanma yaratmadan postpartum kanamayı azaltır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Profilaktik / Terapötik Antikoagülanlar (LMWH / UFH — LVEF < %35 veya Bromokriptin!)',
        action: 'individualize',
        actionLabel: 'ASRA 2025 NÖRAKSİYEL ZAMANLAMASI + DOĞUM PLANI',
        timing: 'Planlı doğum/sezaryen öncesi profilaktik LMWH 12 saat, terapötik LMWH 24 saat önce kesilir veya UFH’ye geçilir; hemostaz sonrası hızla yeniden başlanır',
        rationale:
          'Yüksek maternal LV trombüs/inme riski ile epidural hematom güvenliği arasında hassas planlama gerekir.',
      },
      {
        drugClass: 'Beta-1 Selektif Bloker (Metoprolol Süksinat)',
        action: 'continue',
        actionLabel: 'STABİLDE DEVAM · AKUT ŞOKTA GEÇİCİ ARA',
        timing: 'Kompanse hastada ameliyat/doğum sabahı devam; akut kardiyojenik şokta geçici kesilir',
        rationale:
          'Rebound taşikardi ve aritmiyi önler; neonatal hipoglisemi/bradikardi açısından bebek izlenir.',
      },
      {
        drugClass: 'Hidralazin + İzosorbid Dinitrat (Gebelikte Afterload Düşürücü) & Furosemid',
        action: 'individualize',
        actionLabel: 'SKB VE VOLÜME GÖRE TİTRE',
        timing: 'Gebelikte güvenli afterload kontrolü sağlar; doğum sonrası hızla tam dörtlü GDMT’ye (emzirme durumuna göre) geçilir',
        rationale:
          'Fetotoksik ACEi/ARB yerine gebelikte en güvenli vazodilatör rejimdir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut / Aktif PPCM (LVEF < %45) — Herhangi Bir Elektif Non-Obstetrik Cerrahi',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE — LVEF Toparlanana Kadar',
      detail:
        'Doğum dışındaki tüm ertelenebilir cerrahiler GDMT altında sol ventrikül toparlanana kadar (en az 6 ay) ertelenir.',
    },
    {
      condition: 'Doğum / Sezaryen Zamanlaması — Stabil Kompanse PPCM vs Akut Dekompanse PPCM',
      decision: 'individualize',
      decisionLabel: 'KARDİYO-OBSTETRİK KONSEY (3. Basamak Merkez)',
      detail:
        'Stabil hasta termde kontrollü vajinal doğum (epidural!) yapabilir; anne tedaviye dirençli akut dekompanse/şoktaysa gebelik haftasından bağımsız acil doğum (sezaryen) hayat kurtarır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Preeklampsi/eklampsi eşlikçiliğini (ağır hipertansiyon, trombositopeni, HELLP, proteinüri!), ortopne, raller, ödem, LVEF ve tromboemboli öyküsünü değerlendir.',
        'Antikoagülan (LMWH/UFH) son doz saatini ve Bromokriptin kullanımını mutlaka kaydet.',
      ],
      diagnosticsAndLabs: [
        'Güncel Transtorasik EKO (LVEF, LV çapı, fonksiyonel MY, RV fonksiyonu, PAB ve mutlaka LV apikal mural trombüs!), 12 derivasyonlu EKG, NT-proBNP, hs-cTn, tam kan sayımı (trombosit!), KCFT, kreatinin, koagülasyon ve kan grubu/çapraz karşılaştırma.',
      ],
      optimizationAndConsults: [
        '3. basamak merkezde Kardiyoloji + Kadın Doğum + Obstetrik Anestezi + Neonatoloji + gerekirse KVC/MCS (ECMO/Impella) ekibi ortak doğum planı oluşturur.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Vajinal doğumda erken kademeli epidural analjezi + 2. evrede pasif iniş / yardımcı doğum (ıkınma yasak!).',
        'Sezaryende stabil hastada kademeli epidural veya düşük doz CSE (tek doz yüksek spinal ✕!); dekompanse, hipoksemik veya antikoagüle hastada indüksiyon öncesi arter hattıyla kardiyostabil GA.',
      ],
      monitoringAndAccess: [
        'İndüksiyon/blok öncesi invaziv arter hattı (LVEF < %35–40 veya dekompanse tüm olgularda!), 5 derivasyonlu EKG, SpO₂, Foley sonda, doğum öncesi fetal kalp hızı (CTG) ve hazır TEE/FOZUS.',
      ],
      airwayManagement: [
        'Gebe zor hava yolu + dolu mide + ortopne: baş 30° yükseltilmiş (ramped) pozisyonda tam preoksijenasyon, video laringoskopi ve küçük çaplı ETT (6,5–7,0 mm) hazır.',
      ],
      inductionAndMaintenance: [
        'Sol lateral 15° tilt; GA’da Etomidat + Remifentanil + Roküronyum (Sugammadeks hazır, neonatoloji salonda!).',
        'Bebek doğar doğmaz uterotonik olarak YALNIZCA yavaş seyreltilmiş Oksitosin infüzyonu (bolus ✕! Ergometrin ✕! Karboprost ✕!) ve gerekirse 1 g IV Traneksamik asit.',
      ],
      ventilationFluidPosition: [
        'Katı övolemik/kuru sıvı dengesi (rutin ön yükleme ✕!); doğum sonrası ototransfüzyonla yükselen doluş basıncına karşı erken IV Furosemid ve gerekirse IV Nitrogliserin.',
      ],
      emergenceAndExtubation: [
        'Stabil sezaryen olgusu ağrısız ve normotermik olarak ekstübe edilir; dekompanse/inotrop alan anne entübe olarak YBÜ’ye alınır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Tüm PPCM hastaları doğumdan sonraki ilk 24–72 saatte (ototransfüzyon ve gecikmiş pulmoner ödem dönemi!) YBÜ veya koroner yoğun bakımda yakından izlenir.',
      ],
      analgesiaStrategy: [
        'Epidural kateter veya TAP/QL bloğu + Parasetamol + dikkatli opioid; NSAİİ’ler KESİNLİKLE YASAKTIR.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Doğum sonrası kardiyoloji ile ESC "BOARD" (Bromokriptin + antikoagülasyon + emzirme kararına göre tam dörtlü GDMT) hızla tamamlanır; yüksek VTE/LV trombüs riski nedeniyle antikoagülasyon aksatılmaz.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ppcm-uterotonic-safety-card',
      title: 'Doğum Odasında Hayat Kurtaran Kart: PPCM’de Uterotonik Trafik Işığı',
      badge: 'Obstetrik Güvenlik',
      tone: 'rose',
      items: [
        'YEŞİL (Güvenli Kullanım): Yavaş seyreltilmiş Oksitosin infüzyonu (ör. 3 Ü 15–30 dk veya 0,5–1 Ü 5–10 dk’da titre + düşük doz idame), Mizoprostol (PGE1 — rektal/sublingual, minimal hemodinamik etki), Traneksamik asit (1 g IV) ve mekanik hemostaz (uterus masajı, Bakri balonu, B-Lynch sütürü).',
        'KIRMIZI (KESİNLİKLE YASAK): Hızlı IV Oksitosin bolusu (5–10 Ü puşe → ani SVR çöküşü + PVR artışı + arrest!), Metilergonovin / Ergometrin (şiddetli hipertansiyon + koroner spazm + pulmoner ödem!) ve Karboprost / PGF2α (ağır pulmoner hipertansiyon + bronkospazm!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Doğum Anı / Postpartum Akut Pulmoner Ödem ve Oksitosin Kollapsı Krizi',
    subtitle: 'Sezaryen veya doğum sonrası ototransfüzyon ya da yanlış uterotonik sonrası ani hipoksemi, pembe köpüklü ödem veya kardiyojenik şok',
    triggers: [
      'Doğum anında 500–800 mL postpartum ototransfüzyon + aşırı kristaloid ön yüklemesi',
      'Yanlışlıkla verilen hızlı IV Oksitosin bolusu, Ergometrin veya Karboprost',
      'Tek doz spinal anestezi sempatolizi veya akut postpartum pulmoner emboli / amniyotik sıvı embolisi',
    ],
    recognition: [
      'Ani SpO₂ düşüşü, şiddetli ortopne, pembe köpüklü sekresyon ve akciğer USG’de yaygın B-çizgileri',
      'Oksitosin sonrası ani derin hipotansiyon + taşikardi veya Ergometrin sonrası SKB > 180 mmHg ile akut akciğer ödemi',
    ],
    immediateSteps: [
      'Oksitosin / suçlu uterotoniği DERHAL durdur, tüm IV idame sıvılarını KES, FiO₂ %100 yap ve anneyi 45° yarı-oturur pozisyona al (doğum gerçekleştiyse).',
      'Normotansif/hipertansif akut ödemde: Erken CPAP/BiPAP (veya entübeyse PEEP 8–10 cmH₂O) + IV Nitrogliserin + IV Furosemid (20–40 mg) ile ototransfüzyon yükünü hızla çöz.',
      'Hipotansif kardiyojenik şokta: Noradrenalin (MAP ≥ 65 mmHg) + Dobutamin (veya Levosimendan yüklemesiz) başlat; acil TEE/FOZUS ile LV/RV fonksiyonunu, tamponadı ve akut PE’yi ayır.',
      'Anne arrest eşiğindeyse (doğum öncesi > 20–24 hafta): 4 dakika içinde perimortem sezaryen (resüsitatif histerotomi!) ve refrakter postpartum şokta erken VA-ECMO / Impella (PPCM’de MCS sonrası iyileşme oranı çok yüksektir!).',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=acute-decompensated-heart-failure',
    portalEmergencyLabel: 'ADHF & Kardiyojenik Şok Protokolüne Git',
  },
  quickChecklist: [
    'Güncel EKO (LVEF, fonksiyonel MY, RV, LV mural trombüs!) ve preeklampsi/HELLP/trombosit durumu doğrulandı.',
    'LMWH/UFH son doz saati (ASRA 2025) ve Bromokriptin kullanımı kontrol edildi.',
    'Hızlı IV Oksitosin bolusu, Metilergonovin (Ergometrin), Karboprost, NSAİİ ve tek doz yüksek spinal KESİNLİKLE yasaklandı.',
    'Doğum öncesi sol lateral 15° tilt, arter hattı, yavaş kademeli epidural/CSE (stabilde) veya Etomidat + Remifentanil kardiyostabil GA (+ neonatoloji hazır!) planlandı.',
    'Uterotonik olarak yalnızca yavaş seyreltilmiş Oksitosin infüzyonu + gerekirse Mizoprostol / Traneksamik asit / mekanik hemostaz hazırlandı.',
    'Postpartum 500–800 mL ototransfüzyon dönemine karşı katı sıvı kısıtlaması, hazır Furosemid/GTN/NIV ve en az 24–48 saat YBÜ yatağı organize edildi.',
  ],
  contextualLinks: [
    {
      label: 'Dilate Kardiyomiyopati — DCM (Sistolik Dilatasyon & Mural Trombüs)',
      href: '#arac=comorbidities&sub=dilated-cardiomyopathy',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Düşük EF’li Kalp Yetmezliği — HFrEF (Postpartum GDMT & İnotrop Merdiveni)',
      href: '#arac=comorbidities&sub=heart-failure-hfref',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Akut Dekompanse KY & Kardiyojenik Şok (ADHF · Erken VA-ECMO / Impella)',
      href: '#arac=comorbidities&sub=acute-decompensated-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Akciğer Ödemi (Postpartum Ototransfüzyon & CPE Yönetimi)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Solunum',
    },
    {
      label: 'Antitrombotik & Rejyonal Matris (ASRA 2025 · LMWH / Epidural Saatleri)',
      href: '#arac=preop&sub=antithrombotic-matrix',
      badge: 'Pre-op',
    },
    {
      label: 'Norepinefrin & Dobutamin (PPCM Hemodinamik Destek)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid & Nitrogliserin (Postpartum Akut Ödem)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
    {
      label: 'Traneksamik Asit (Hemodinamik-Nötr Postpartum Kanama Kontrolü)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Bauersachs J, König T, van der Meer P, et al. Pathophysiology, diagnosis and management of peripartum cardiomyopathy: a position statement from the Heart Failure Association of the ESC Study Group on PPCM. Eur J Heart Fail. 2019;21(7):827-843.',
      type: 'guideline',
      note: 'ESC PPCM tanı (LVEF < %45), 16-kDa prolaktin mekanizması, BOARD protokolü (Bromokriptin + antikoagülasyon), doğum zamanlaması ve MCS.',
    },
    {
      citation:
        'Regitz-Zagrosek V, Roos-Hesselink JW, Bauersachs J, et al. 2018 ESC Guidelines for the management of cardiovascular diseases during pregnancy. Eur Heart J. 2018;39(34):3165-3241.',
      type: 'guideline',
      note: 'Gebelikte güvenli vs teratojenik KY ilaçları, obstetrik anestezi, yavaş Oksitosin infüzyonu ve Ergometrin/Karboprost yasağı.',
    },
    {
      citation:
        'Orphanet (ORPHA:404521) & Chestnut DH, Wong CA, Tsen LC, et al. Chestnut’s Obstetric Anesthesia: Principles and Practice (6th/7th Ed.) — Peripartum Cardiomyopathy.',
      type: 'orphan',
      note: 'Kademeli epidural vs kardiyostabil GA (Remifentanil/Etomidat), postpartum ototransfüzyon krizi ve uterotonik hemodinamik güvenliği.',
    },
  ],
};
