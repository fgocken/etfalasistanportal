import { ComorbidityDefinition } from '../../types/comorbidities';

export const myotonicDystrophy: ComorbidityDefinition = {
  id: 'myotonic-dystrophy',
  name: 'Miyotonik Distrofi (DM1 Steinert · DM2 PROMM · ORPHA:273)',
  englishName:
    'Myotonic Dystrophy Type 1 (Steinert · ORPHA:273) & Type 2 (PROMM · ORPHA:606) — Succinylcholine & Neostigmine Ban, Myotonic Crisis, Extreme Opioid Sensitivity & Conduction Block',
  shortCode: 'Miyotonik Distrofi (DM)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler',
  secondaryCategories: ['kardiyovaskuler', 'solunum', 'endokrin_metabolik'],
  isOrphan: true,
  orphaCode: 'ORPHA:273',
  aliases: [
    'Miyotonik Distrofi',
    'Myotonic Dystrophy',
    'DM1',
    'DM2',
    'Steinert Hastalığı',
    'Steinert Disease',
    'PROMM',
    'ORPHA:273',
    'ORPHA:606',
    'Miyotoni',
    'Miyotonik Kriz',
    'DMPK',
    'CNBP',
    'Konjenital Miyotonik Distrofi',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:273 / 606) · En Yüksek Perioperatif Komplikasyonlu Miyopatilerden!', tone: 'indigo' },
    { label: 'SÜKSİNİLKOLİN ✕ · NEOSTİGMİN ✕ (Miyotonik Spazm!) — NMB Miyotoniyi ÇÖZMEZ!', tone: 'rose' },
    { label: 'Ekstrem Opioid / Benzodiazepin Apnesi (24–48 sa!) · Sessiz AV Blok (PR > 200 / QRS > 120)', tone: 'amber' },
    { label: 'Aktif Isıtma (> 36,5 °C · Titreme ✕!) · MDF Kılavuzu · Ashizawa 2018 · OrphanAnesthesia', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Kılavuz & Öksüz Hastalık · Ashizawa et al. DM1 Consensus (Neurology 2018) · Myotonic Dystrophy Foundation (MDF) · OrphanAnesthesia (ORPHA:273) · Stoelting’s 8e',
  summary:
    'Miyotonik Distrofi (Tip 1 Steinert [DMPK · ORPHA:273] ve Tip 2 PROMM [CNBP · ORPHA:606]), toksik RNA birikimine bağlı klorür kanalı (CLCN1) ve çoklu organ splicing bozukluğuyla seyreden, kasların kasıldıktan sonra gevşeyememesi (miyotoni), ilerleyici kas güçsüzlüğü, kardiyak iletim fibrozisi, solunum depresyonu ve endokrin/GİS tutulumuyla giden otozomal dominant bir multisistem hastalığıdır. Perioperatif komplikasyon oranı tüm miyopatiler içinde en yükseklerden biridir. Altı mutlak kural vardır: (1) Süksinilkolin KESİNLİKLE YASAKTIR — jeneralize miyotonik spazm, taş gibi kilitli çene (entübe edilemez!), göğüs duvarı rijiditesi (ventile edilemez!) ve hiperkalemi yapar; (2) Neostigmin KESİNLİKLE KAÇIN — doğrudan miyotonik spazm ve AV blok tetikler (NMB gerekirse düşük doz Roküronyum + Sugammadeks!); unutma: kas gevşetici ve sinir bloğu miyotoniyi ÇÖZMEZ; (3) Hipotermi ve titreme (shivering) en sık önlenebilir miyotoni tetikleyicisidir (oda ≥ 24 °C, aktif ısıtma > 36,5 °C); (4) Ekstrem opioid, benzodiazepin ve Propofol duyarlılığı — erken ve post-op ilk 24–48 saatte geç apne (benzodiazepin ✕, opioidsiz/Remifentanil + rejyonal, en az 24 saat yakın izlem!); (5) Sessiz ilerleyici AV blok ve ani ölüm (PR > 200 ms veya QRS > 120 ms → yapışık transkutanöz pacing/defibrilatör pedleri!); (6) Gastroparezi/disfaji kaynaklı yüksek aspirasyon riski ve gebelikte uterus atonisi/konjenital DM1 yenidoğan hazırlığıdır.',
  redFlagBanner: {
    title: 'MUTLAK GÜVENLİK KURALLARI — SÜKSİNİLKOLİN & NEOSTİGMİN YASAĞI, TİTREME ÖNLEME, EKSTREM APNE VE SESSİZ AV BLOK',
    message:
      '1) SÜKSİNİLKOLİN KESİNLİKLE YASAKTIR! ANİ JENERALİZE MİYOTONİK SPAZM, KİLİTLİ ÇENE (MASSETER SPAZMI), GÖĞÜS DUVARI RİJİDİTESİ VE HİPERKALEMİ YAPAR — VE MİYOTONİ EK KAS GEVŞETİCİ (NMB) İLE ÇÖZÜLMEZ! 2) NEOSTİGMİN KULLANMA (DOĞRUDAN MİYOTONİK SPAZM VE AV BLOK TETİKLER!) → NMB ZORUNLUYSA DÜŞÜK DOZ ROKÜRONYUM + SUGAMMADEKS! 3) HİPOTERMİ VE TİTREME EN SIK MİYOTONİ TETİKLEYİCİSİDİR → AMELİYATHANEYİ ÖNCEDEN ISIT (≥ 24 °C), AKTİF ISITICI BATTANİYE + SIVI ISITICI İLE KOR ISIYI > 36,5 °C TUT! 4) EKSTREM OPİOİD, BENZODİAZEPİN VE ANESTEZİK DUYARLILIĞI VARDIR → BENZODİAZEPİN PREMEDİKASYONU ✕, OPİOİDSİZ / ULTRA-KISA REMİFENTANİL + REJYONAL SEÇ, POST-OP EN AZ 24 SAAT SÜREKLİ SpO₂ / SOLUNUM İZLEMİ YAP! 5) EKG’DE PR > 200 ms VEYA QRS > 120 ms VARSA İNDÜKSİYON ÖNCESİ YAPIŞIK TRANSKUTANÖZ PACİNG / DEFİBRİLATÖR PEDLERİ HAZIR OLMALIDIR!',
  },
  cockpitHighlights: [
    {
      label: 'Miyotoni Tetikleyicileri',
      value: 'Süks ✕ · Neostigmin ✕ · Soğuk ✕',
      detail: 'NMB miyotoniyi ÇÖZMEZ! Oda ≥ 24 °C, aktif ısıtma > 36,5 °C · NMB gerekirse düşük Roküronyum + Sugammadeks.',
      tone: 'rose',
    },
    {
      label: 'Ekstrem Solunum Duyarlılığı',
      value: 'Opioid / BZD Apnesi (24–48 sa!)',
      detail: 'Benzodiazepin ✕ · Opioidsiz / Remifentanil + rejyonal · Gastroparezi/disfaji aspirasyon riski (#1 ölüm)!',
      tone: 'amber',
    },
    {
      label: 'Sessiz İletim Bloğu (#2 Ölüm)',
      value: 'PR > 200 · QRS > 120 → Pacing!',
      detail: 'Ani tam AV blok, asistoli veya VT/VF! Güncel EKG + EKO şart · İletim gecikmesinde yapışık pacing pedleri!',
      tone: 'indigo',
    },
    {
      label: 'MH Efsanesi & Obstetrik',
      value: 'Gerçek MH Değil · PPK & Bebek!',
      detail: 'MDF/MHAUS: RYR1 MH değildir (volatil MH/AIR yapmaz ama titreme yapabilir). Gebelikte atoni/PPK + konjenital DM1!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'RNA Toksisitesi ve Klorür Kanalı (CLCN1) Bozukluğu: DM1 (DMPK geninde CTG tekrar artışı) ve DM2 (CNBP geninde CCTG tekrarı) çekirdekte toksik RNA odakları oluşturarak çoklu genin (iskelet kası CLCN1 klorür kanalı, kardiyak SCN5A/troponin, insülin reseptörü) kırpılmasını (splicing) bozar. Klorür iletkenliği düştüğü için kas membranı kendi kendine tekrarlayıcı ateşleme yapar ve kasıldıktan sonra gevşeyemez (miyotoni). Sorun nöromusküler kavşakta değil doğrudan kas zarında olduğu için non-depolarizan NMB’ler ve periferik sinir blokları gelişmiş bir miyotonik spazmı ÇÖZEMEZ!',
    'Kardiyak İletim Sistemi Fibrozisi ve Ani Ölüm: DM1 hastalarının > %60–80’inde His–Purkinje sisteminde ve miyokartta yağlı–fibrotik infiltrasyon gelişir. Asemptomatik 1. derece AV blok (PR > 200 ms) veya QRS genişlemesi (> 120 ms), cerrahi stres, vago-tonik refleks veya Neostigmin/volatil etkisiyle saniyeler içinde tam AV bloğa, asistolüye veya malign VT/VF’ye ilerleyebilir.',
    'Ekstrem Santral + Periferik Solunum Depresyonu ve Aspirasyon: Hem beyin sapı solunum merkezinin CO₂ duyarlılığı bozulmuş (santral uyku apnesi + hipoventilasyon) hem de diyafram, interkostal ve faringeal kaslar zayıflamıştır. Ayrıca GİS düz kas tutulumu gastroparezi ve özofageal dismotilite oluşturur → küçük doz opioid/benzodiazepin bile uzamış apne ve ölümcül aspirasyon pnömonisi tetikler.',
    'DM1 vs DM2 ve Antisipasyon: DM1 daha sık ve ağırdır (distal güçsüzlük, yüz/boyun zayıflığı, ağır iletim/solunum riski, insülin direnci, katarakt, gebelikte anneden çocuğa geçişle ağır konjenital DM1). DM2 (PROMM) daha hafif proksimal tutulumludur ve konjenital formu yoktur; ancak kardiyak iletim bloğu ve miyotoni önlemleri DM2’de de eksiksiz uygulanır.',
  ],
  severityClassification: {
    title: 'Miyotonik Distrofi Klinik Fenotipleri (DM1 / DM2) ve Perioperatif Risk Katmanlaması',
    rows: [
      {
        stage: '1. DM2 (PROMM · ORPHA:606) veya Hafif / Geç Başlangıçlı DM1 (İzole Katarakt / Hafif Miyotoni)',
        criteria:
          'Normal solunum, minimal kas güçsüzlüğü, normal EKG (PR < 200 ms, QRS < 120 ms) ve normal EKO',
        anestheticImplication:
          'En düşük riskli grup; ancak yine de Süksinilkolin ✕, Neostigmin ✕, aktif ısıtma (> 36,5 °C), benzodiazepinden kaçınma ve lokal/rejyonal önceliği (kataraktta topikal anestezi!) %100 geçerlidir!',
      },
      {
        stage: '2. Klasik Erişkin DM1 (Steinert · Distal / Yüz / Faringeal Güçsüzlük · Uyku Apnesi)',
        criteria:
          'Belirgin miyotoni, pitozis/dizartri/disfaji, gastroparezi, uyku apnesi (OSA/CSA), orta restriktif SFT (FVC %50–75)',
        anestheticImplication:
          'YÜKSEK SOLUNUM VE ASPİRASYON RİSKİ! Günübirlik cerrahiden kaçın! Rejyonal 1. tercih; GA’da opioidsiz/Remifentanil + düşük doz titre TIVA, RSI’da Roküronyum + Sugammadeks, aktif ısıtma ve en az 24 saat sürekli solunum/SpO₂ izlemi!',
      },
      {
        stage: '3. Kardiyak İletim Riskli DM1 (PR > 200 ms · QRS > 120 ms · Fasiküler Blok · KMP · CIED)',
        criteria:
          'EKG’de PR > 200 ms, QRS > 120 ms, 2.–3. derece AV blok, AF/flutter, LVEF < %50 veya kalıcı pacemaker / ICD',
        anestheticImplication:
          'ANİ TAM AV BLOK VE ARİTMİ RİSKİ! İndüksiyon öncesi yapışık transkutanöz pacing / defibrilatör pedleri (CIED varsa bipolar koter + cihaz kontrolü!), invaziv arter, AV düğümü baskılayan ajanlardan kaçınma ve post-op telemetri / YBÜ!',
      },
      {
        stage: '4. Ağır Solunumsal / Konjenital DM1 (FVC < %50 · Ev NIV) veya Gebe DM1',
        criteria:
          'Kronik hiperkapni, ev NIV bağımlılığı, ciddi disfaji/tekrarlayan aspirasyon VEYA doğum/sezaryene giren gebe DM1',
        anestheticImplication:
          'EKSTREM RİSK! Doğrudan NIV’e ekstübasyon + YBÜ! Gebe DM1’de rejyonal anestezi (düşük doz opioidli veya opioidsiz!), masif postpartum kanama / uterus atonisi hazırlığı ve doğumda konjenital DM1 bebek için hazır neonatoloji ekibi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Süksinilkolin ve Neostigmin Kesinlikle Yasak — Unutma: NMB ve Sinir Bloğu Miyotoniyi Çözmez!',
      content:
        'Süksinilkolin saniyeler içinde jeneralize miyotonik spazm, kilitli çene (masseter spazmı), göğüs duvarı rijiditesi ve hiperkalemi yaratır; Neostigmin ise kolinerjik uyarıyla doğrudan miyotoni ve AV blok tetikler. Gelişmiş bir miyotonik spazm kas membranı kaynaklı olduğundan ek kas gevşeticiyle (Roküronyum) veya sinir bloğuyla AÇILMAZ! Mümkünse NMB’siz teknik seç; zorunluysa düşük doz Roküronyum + Sugammadeks kullan!',
    },
    {
      number: 2,
      title: 'Aktif Isıtma ve Titreme (Shivering) Önleme = Miyotoni Kalkanının Temeli',
      content:
        'Hipotermi ve postoperatif titreme ameliyathanedeki en sık miyotonik kriz tetikleyicisidir. Hasta odaya girmeden salon ısısını ≥ 24 °C’ye çıkar, zorlamalı sıcak hava battaniyesi ve tüm IV sıvılar için sıvı ısıtıcı kullan, kor vücut ısısını daima > 36,5 °C tut! Ayrıca elektrokoter (mümkünse bipolar!), mekanik kas çekmesi, yüksek akımlı TOF sinir uyarısı (lokal başparmak miyotonisi yapabilir!) ve hızlı potasyum infüzyonundan kaçın.',
    },
    {
      number: 3,
      title: 'Ekstrem Opioid / Benzodiazepin / Propofol Duyarlılığı — 24–48 Saat Gecikmiş Apne İzlemi!',
      content:
        'DM1 hastaları küçük dozlarda dahi uzun süreli santral ve obstrüktif apne geliştirir; ölümlerin çoğu ameliyathanede değil postoperatif serviste ilk 24–48 saatte yaşanır! Benzodiazepin premedikasyonu KESİNLİKLE VERME! Rejyonal anestezi (nöroaksiyel hidrofilik Morfin ✕!) veya opioidsiz/ultra-kısa Remifentanil + düşük doz titre Propofol kullan ve klasik DM1 hastasını en az 24 saat sürekli SpO₂ + solunum/kapnografi monitörizasyonu altında izle (günübirlik cerrahiden kaçın!).',
    },
    {
      number: 4,
      title: 'Sessiz Kardiyak İletim Bloğunu (PR > 200 ms / QRS > 120 ms) Yakala — Pacing Pedlerini Önceden Yapıştır!',
      content:
        'Her DM1/DM2 hastasında ameliyat öncesi güncel 12 derivasyonlu EKG ve EKO görülmelidir. PR > 200 ms, QRS > 120 ms, fasiküler blok, AF/flutter veya senkop öyküsü varsa indüksiyon öncesinde yapışık transkutanöz pacing / defibrilatör pedleri yerleştirilir ve AV iletimi baskılayan ajanlardan kaçınılır.',
    },
    {
      number: 5,
      title: 'Gastroparezi ve Disfaji Nedeniyle Yüksek Aspirasyon Riski — Süksinilkolinsiz RSI!',
      content:
        'Aspirasyon pnömonisi DM1’de 1 numaralı postoperatif ölüm nedenidir. Dolu mide önlemleri (pre-op açlık kontrolü, gerekirse mide USG ve prokinetik/PPI) uygula; RSI gerekirse KESİNLİKLE Süksinilkolin KULLANMA → orta doz Roküronyum (0,6 mg/kg — aşırı duyarlılık için titre!) + el altında Sugammadeks kullan ve yalnızca tam uyanık koruyucu refleksler varken ekstübe et!',
    },
    {
      number: 6,
      title: 'Malign Hipertermi (MH) Efsanesini Bil — Ama Yine de Titreme ve Kardiyak Depresyondan Korun',
      content:
        'Güncel Myotonic Dystrophy Foundation (MDF), MHAUS ve OrphanAnesthesia uzlaşısına göre DM1 ve DM2 gerçek RYR1 Malign Hipertermi hastalığı DEĞİLDİR (ve DMD’deki gibi volatil AIR sendromu da yapmaz). Ancak volatil ajanlar postoperatif titremeyi (miyotoni tetikleyicisi!), miyokart depresyonunu ve uzamış derlenmeyi artırabildiğinden mümkünse rejyonal anestezi veya düşük doz titre TIVA (Propofol + Remifentanil) yine de üstündür.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Vücut Isısı ve Miyotoni Koruması',
      direction: 'up',
      target: 'Oda ≥ 24 °C · Kor vücut ısısı > 36,5 °C · Titreme (shivering) = 0',
      rationale:
        'Soğuk ve titreme doğrudan jeneralize miyotonik spazm tetikler; aktif ısıtma en etkili önlemdir.',
    },
    {
      parameter: 'Kardiyak İletim ve Ritim Güvenliği',
      direction: 'up',
      target: 'KH ≥ 55–60/dk · PR > 200 / QRS > 120’de yapışık pacing pedleri · K⁺ 4,0–4,5 · Mg²⁺ > 2,0',
      rationale:
        'His–Purkinje fibrozisi zemininde ani tam AV blok, asistoli ve polimorfik VT gelişebilir.',
    },
    {
      parameter: 'Postoperatif Solunum ve Apne İzlemi',
      direction: 'up',
      target: 'Benzodiazepin ✕ · Opioid minimal/sıfır · En az 24 sa sürekli SpO₂ + kapnografi / NIV',
      rationale:
        'DM1’de santral ve obstrüktif gecikmiş apne ölümleri en sık ilk 24–48 saatte serviste görülür.',
    },
    {
      parameter: 'Kan Glukozu (İnsülin Direnci / DM Birlikteliği)',
      direction: 'stable',
      target: 'Glukoz 110–180 mg/dL (hipoglisemi ve hiperglisemiden kaçın)',
      rationale:
        'İnsülin reseptörü splicing bozukluğu nedeniyle diyabet ve hiperglisemi DM1’de çok sıktır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin — Mutlak Kontrendikasyon',
        detail:
          'Saniyeler içinde jeneralize miyotonik spazm, kilitli çene (masseter spazmı → entübasyon imkânsız!), göğüs duvarı rijiditesi (ventilasyon imkânsız!) ve hiperkalemi oluşturur.',
        alternative: 'NMB’siz teknik veya RSI gerekirse düşük–orta doz Roküronyum + Sugammadeks.',
      },
      {
        agent: 'Neostigmin ve Diğer Antikolinesterazlar (NMB Döndürme Ajanı Olarak)',
        detail:
          'Doğrudan miyotonik spazmı alevlendirir ve His–Purkinje fibrozisli DM1 kalbinde ağır bradikardi / tam AV blok tetikler!',
        alternative: 'Roküronyum kullanıldıysa mutlaka Sugammadeks ile döndür (TOFR ≥ 0,95)!',
      },
      {
        agent: 'Benzodiazepinler (Midazolam, Diazepam) ve Uzun Etkili / Nöroaksiyel Hidrofilik Opioidler (Morfin)',
        detail:
          'DM1’de beyin sapı solunum dürtüsüne ekstrem duyarlılık nedeniyle saatler sonra bile ani ölümcül apne ve aspirasyon yapar!',
        alternative: 'Premedikasyonsuz yaklaşım, lokal/rejyonal blok, Parasetamol, NSAİİ (uygunsa), Ketamin/Deksmedetomidin ve intra-op ultra-kısa Remifentanil.',
      },
      {
        agent: 'Hızlı Potasyum Bolusları (ve Soğuk IV Sıvılar)',
        detail:
          'Hücre dışı potasyum artışı miyotonik membran uyarılabilirliğini artırıp spazm tetikler; soğuk sıvılar titreme ve miyotoniye yol açar.',
        alternative: 'Isıtılmış dengeli izotonik sıvılar; hipokalemi düzeltmesi gerekirse yavaş kontrollü infüzyon.',
      },
    ],
    caution: [
      {
        agent: 'Propofol ve İndüksiyon Ajanları (Aşırı Duyarlılık!)',
        detail:
          'DM1 hastalarında indüksiyon dozu normalin %50–70’ine düşer; standart bolus hem uzun süreli apne hem de kardiyak depresyon yapar → yavaş titre et (BIS eşliğinde!).',
      },
      {
        agent: 'Volatil İnhalasyon Ajanları (Sevofluran / Desfluran)',
        detail:
          'Gerçek MH veya DMD-AIR tetiklemezler; ancak postoperatif titremeyi (miyotoni!) ve iletim gecikmesi/miyokart depresyonunu artırabilirler → düşük konsantrasyonda dikkatli veya tercihen rejyonal / titre TIVA!',
      },
      {
        agent: 'Non-Depolarizan NMB’ler ve TOF Sinir Stimülatörü',
        detail:
          'DM1’de ileri güçsüzlükte uzamış blok görülebilir (düşük doz Roküronyum + Sugammadeks!); ayrıca yüksek akımlı (tetanik/DBS) periferik sinir uyarısı test edilen kasta lokal miyotoni yaratıp TOF yorumunu bozabilir!',
      },
      {
        agent: 'AV Düğümü Baskılayan Ajanlar (Beta-Bloker, Diltiazem/Verapamil, Amiodaron, Deksmedetomidin Yüksek Doz)',
        detail:
          'Bazal PR > 200 ms veya fasiküler blok varsa tam AV bloğa ilerletebilir → yapışık pacing pedleri ve düşük titre doz!',
      },
    ],
    preferred: [
      {
        agent: 'Lokal veya Rejyonal / Nöraksiyel Anestezi (Opioidsiz veya Çok Düşük Lipofilik Opioidli — 1. Tercih!)',
        detail:
          'Katarakt, el/ekstremite, fıtık, üroloji ve obstetrik vakalarda genel anestezi, NMB ve postoperatif apne riskini en aza indirir (sıcak ortam korunur!).',
      },
      {
        agent: 'Yavaş Titre Düşük Doz Propofol + Ultra-Kısa Remifentanil TIVA (Genel Anestezi Gerektiğinde)',
        detail:
          'En düşük postoperatif titreme (miyotoni) ve rezidüel solunum depresyonu riskiyle hızlı uyanma sağlar.',
      },
      {
        agent: 'Düşük–Orta Doz Roküronyum + Sugammadeks (NMB veya RSI Zorunluysa)',
        detail:
          'Süksinilkolin ve Neostigmin’i tamamen dışlayarak miyotoni ve AV blok tetiklemeden tam derlenme sunar.',
      },
      {
        agent: 'IV Lidokain / Prokainamid (Akut Miyotonik Spazm Gelişirse Membran Stabilizatörü)',
        detail:
          'Sodyum kanallarını bloke ederek NMB’nin çözemediği kas membranı miyotonisini gevşetebilir (AV blok varsa Prokainamid’de pacing hazır!).',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Antimiyotonik Tedavi (Meksiletin — Sınıf IB Sodyum Kanal Blokeri)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM ET (EKG PR / QTc KONTROLÜYLE)',
        timing: 'Meksiletin miyotoniyi baskıladığı için kesilmez; ancak kardiyak iletim bloğu varsa EKG kontrolü yapılır.',
        rationale: 'Kesilmesi perioperatif miyotoni şiddetini artırır.',
      },
      {
        drugClass: 'Gündüz Uykululuğu İlaçları (Modafinil) ve Diyabet / Tiroid İlaçları',
        action: 'individualize',
        actionLabel: 'TİROİD DEVAM · DİYABETİ STANDART PROTOKOLLE YÖNET',
        timing: 'Levotiroksin kesilmez; insülin/OAD açlığa göre ayarlanır.',
        rationale: 'DM1’de insülin direnci, diyabet ve hipotiroidi çok yaygındır.',
      },
      {
        drugClass: 'Ev Tipi NIV (BiPAP / CPAP)',
        action: 'continue',
        actionLabel: 'HASTANEYE GETİR — POST-OP HEMEN KULLAN',
        timing: 'Derlenme odasından itibaren hastanın kendi maskesi ve ayarlarıyla solunum desteği sağlanır.',
        rationale: 'Postoperatif 24–48 saatlik santral/obstrüktif apne ve atelektazi riskini belirgin düşürür.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Güncel 12 Derivasyonlu EKG (ve İleri/Semptomatik DM1’de EKO / Holter) Eksikliği',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — KARDİYAK İLETİMİ TARA',
      detail:
        'Asemptomatik PR > 200 ms, QRS > 120 ms veya 2.–3. derece AV blok ani intraoperatif asistoli yapar; EKG/kardiyoloji değerlendirmesi olmadan elektif indüksiyon yapılmaz.',
    },
    {
      condition: 'Yeni Saptanan Yüksek Dereceli AV Blok (Mobitz II / Tam Blok), Semptomatik Bradikardi veya Kontrolsüz Ventriküler Aritmi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — KALICI PACEMAKER / ICD DEĞERLENDİR',
      detail:
        'Profilaktik kalıcı pacemaker / ICD gereksinimi kardiyoloji/elektrofizyoloji tarafından netleştirilmelidir.',
    },
    {
      condition: 'Klasik DM1 Hastasında Postoperatif 24 Saat Sürekli Solunum / SpO₂ İzlemi Olmaması (Günübirlik Plan)',
      decision: 'defer',
      decisionLabel: 'GÜNÜBİRLİK TABURCULUĞU İPTAL ET — YATIŞLI İZLEM PLANLA',
      detail:
        'Lokal topikal katarakt dışındaki sedasyon/genel anestezi alan klasik DM1 hastalarında 24–48 saat gecikmiş apne riski yüksektir.',
    },
    {
      condition: 'EKG / EKO / SFT Tam, Pacing Planlı, Aktif Isıtma ve 24 Saat İzlem Hazır Stabil DM1/DM2',
      decision: 'proceed',
      decisionLabel: 'MİYOTONİ VE APNE KORUMA PROTOKOLÜYLE DEVAM',
      detail:
        'Süksinilkolin ✕, Neostigmin ✕, ısıtılmış ortam (> 36,5 °C), opioidsiz/minimal opioid + rejyonal/titre TIVA ile güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Tipini (DM1 Steinert vs DM2 PROMM), miyotoni şiddetini, el/çene gevşeme gecikmesini, geçmiş anestezi sorunlarını ve Meksiletin kullanımını sorgula.',
        'Kardiyak belirtileri ara: Çarpıntı, baş dönmesi, senkop, ailede ani ölüm, mevcut pacemaker/ICD.',
        'Solunum ve yutma taraması: Horlama/tanıklı apne, sabah baş ağrısı (hiperkapni!), ev NIV kullanımı, öksürük gücü, yutma güçlüğü, reflü ve gastroparezi/kabızlık.',
        'Endokrin tarama: Diyabet/insülin direnci, tiroid hastalığı ve katarakt (en sık erken cerrahi başvurusu!).',
      ],
      diagnosticsAndLabs: [
        'Zorunlu 12 Derivasyonlu EKG (HER DM1/DM2 HASTASINDA!): PR aralığı (> 200 ms!), QRS süresi (> 120 ms!), fasiküler blok, AF/flutter ve QTc.',
        'Transtorasik EKO (tüm klasik DM1’de ve semptomatik DM2’de) + iletim bloğu/çarpıntı varsa 24 saat Holter.',
        'SFT (FVC — oturur ve supin!), öksürük gücü, oda havası SpO₂ ve klasik/ileri DM1’de bazal AKG veya venöz bikarbonat (kronik hiperkapni!).',
        'Laboratuvar: Kan şekeri/HbA1c, K⁺, Mg²⁺, Ca²⁺, TSH/serbest T4 ve bazal KCFT (DM1’de hafif GGT yüksekliği sıktır!).',
      ],
      optimizationAndConsults: [
        'Kardiyoloji / Elektrofizyoloji Konsültasyonu: PR > 200 ms, QRS > 120 ms, fasiküler blok, AF veya LVEF < %50 varsa zorunludur (pacemaker/ICD endikasyonu veya perioperatif transkutanöz pacing planı!).',
        'Salon Hazırlığı: Ameliyat odası vaka öncesi ≥ 24 °C’ye ısıtılır; sıcak hava battaniyesi, sıvı ısıtıcı ve yapışık pacing/defibrilatör pedleri hazır bulundurulur.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih (Uygun Cerrahilerde): Topikal (katarakt!), lokal infiltrasyon, periferik sinir bloğu veya opioidsiz/düşük lipofilik opioidli nöraksiyel anestezi (sıcak ortam ve hafif/sıfır sedasyonla!).',
        'Genel Anestezi Gerektiğinde: Yavaş titre düşük doz Propofol + ultra-kısa Remifentanil TIVA (mümkünse NMB’siz; zorunluysa düşük doz Roküronyum + Sugammadeks; Süksinilkolin ve Neostigmin KESİNLİKLE ✕!).',
      ],
      monitoringAndAccess: [
        'Sürekli 5 derivasyonlu EKG + PR > 200 ms / QRS > 120 ms veya aritmi öyküsünde indüksiyon öncesi yapışık transkutanöz pacing / defibrilatör pedleri!',
        'Sürekli kor vücut ısısı monitörizasyonu + aktif ısıtma (> 36,5 °C); BIS/anestezi derinliği (aşırı anestezik duyarlılığı nedeniyle doz azaltımına rehber!).',
        'Orta–büyük cerrahide veya kardiyak/solunumsal tutulumda invaziv arter; NMB kullanıldıysa kantitatif TOF (yüksek akımlı tetanik uyarının lokal miyotoni yapabileceğini bil!).',
      ],
      airwayManagement: [
        'Gastroparezi ve faringeal güçsüzlük nedeniyle aspirasyon riski yüksektir → RSI gerekirse Süksinilkolin KESİNLİKLE ✕; düşük–orta doz Roküronyum (0,6 mg/kg) + el altında Sugammadeks kullan!',
        'Yüz/çene kas atrofi/miyotonisi veya yüksek damak nedeniyle video laringoskopi hazır bulundurulur; laringoskopide mekanik uyarıyı nazik tut.',
      ],
      inductionAndMaintenance: [
        'Benzodiazepin premedikasyonu VERME! Propofol’ü normal dozun ~%50’sinden başlayarak BIS ve hemodinami eşliğinde yavaş titre et.',
        'Cerrahi ekip mümkünse bipolar koter kullanır (monopolar koter doğrudan kas uyarımıyla lokal/yaygın miyotoni tetikleyebilir!).',
        'Volatil ajan yerine TIVA seçmek postoperatif titreme (shivering) ve uzamış uyanma riskini azaltır.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Akciğer koruyucu ventilasyon (VT 6–8 mL/kg PBW, PEEP 4–5 cmH₂O, normokapni); ekstübasyondan önce tam spontan solunum dürtüsünün geri döndüğünü doğrula.',
        'Sıvı: Isıtılmış dengeli izotonik kristalloidler (soğuk sıvı ve hızlı K⁺ bolusu ✕!); glukoz düzenli izlenir.',
      ],
      emergenceAndExtubation: [
        'Sıcak (> 36,5 °C), titremesiz, tam uyanık, güçlü öksürük/yutma refleksli ve (Roküronyum verildiyse) Sugammadeks ile doğrulanmış TOFR ≥ 0,95 iken baş 30–45° yukarıda ekstübe et! (Neostigmin KESİNLİKLE ✕!)',
        'FVC < %50 veya kronik hiperkapni varsa doğrudan NIV’e ekstübasyon uygula.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Klasik DM1 hastalarının tamamı (topikal katarakt hariç!) en az 24 saat (opioid alındıysa veya ağır DM1’de 24–48 saat!) sürekli SpO₂, EKG telemetri ve solunum hızı/kapnografi izlemi altında (ara YBÜ / YBÜ) tutulur.',
        'Ev tipi NIV/BiPAP cihazı derlenme odasından itibaren erken dönemde takılır; solunum fizyoterapisi ve sekresyon temizliği (aspirasyon önleme!) sağlanır.',
      ],
      analgesiaStrategy: [
        'OPİOİDSİZ MULTİMODAL ANALJEZİ 1. TERCİHTİR: Parasetamol + (uygunsa) NSAİİ + rejyonal blok / yara infiltrasyonu! Opioid mutlaka gerekirse yalnızca YBÜ/monitörize ortamda, çok düşük dozda ve sürekli kapnografi/SpO₂ altında verilir (PCA bazal infüzyonu KESİNLİKLE ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geç Komplikasyon Alarmı: İlk 24–48 saatte sessiz santral/obstrüktif apne, aspirasyon pnömonisi (#1 ölüm), gecikmiş tam AV blok/aritmi ve paralitik ileus/psödo-obstrüksiyon.',
        'Meksiletin, diyabet ve tiroid ilaçları en erken güvenli zamanda sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'dm-myotonic-crisis-mechanism',
      title: 'Miyotonik Kriz Tetikleyicileri & “NMB Miyotoniyi Çözmez!” Kuralı',
      badge: 'Fizyoloji & Tedavi',
      tone: 'rose',
      items: [
        'Neden NMB ve Sinir Bloğu İşe Yaramaz?: Miyotoni nöromusküler kavşakta değil doğrudan iskelet kası membranındaki (CLCN1) iyon kanalı bozukluğundan doğar → Süksinilkolin, Neostigmin, soğuk veya koterle tetiklenen bir spazmda ek Roküronyum vermek çeneyi veya göğüs duvarını AÇMAZ!',
        'Önleme: Süksinilkolin ✕, Neostigmin ✕, oda ≥ 24 °C, aktif ısıtma (> 36,5 °C), bipolar koter, soğuk sıvı/hızlı K⁺ bolusu ✕.',
        'Akut Miyotoniyi Ne Çözer?: Tetikleyiciyi durdurma + agresif aktif ısıtma + derin anestezi + sodyum kanalı membran stabilizatörleri — IV Lidokain (1–1,5 mg/kg), IV Prokainamid (AV blok yoksa / pacing hazırsa!) veya IV Fenitoin; lokal cerrahi miyotonide kas içine lokal anestezik infiltrasyonu!',
      ],
    },
    {
      id: 'dm1-vs-dm2-mh-myth',
      title: 'DM1 (Steinert) vs DM2 (PROMM) ve “Malign Hipertermi (MH) Efsanesi”',
      badge: 'Ayırıcı Bilgi',
      tone: 'indigo',
      items: [
        'DM1 vs DM2: DM1 (ORPHA:273) distal/yüz/faringeal güçsüzlük, ağır kardiyak iletim bloğu, ekstrem opioid apnesi ve konjenital form ile çok daha yüksek risklidir. DM2 (ORPHA:606) proksimal güçsüzlük ve daha hafif seyirlidir ama kardiyak iletim bloğu ve Süksinilkolin/Neostigmin yasakları DM2’de de aynen uygulanır!',
        'Malign Hipertermi Gerçeği (MDF / MHAUS / OrphanAnesthesia): DM1 ve DM2 gerçek bir RYR1 Malign Hipertermi sendromu DEĞİLDİR ve DMD’deki gibi volatil AIR da yapmaz! Volatil ajanlar MH nedeniyle yasak değildir; ancak post-op titremeyi (miyotoni!) ve iletim/miyokart depresyonunu artırabildiği için rejyonal veya düşük doz titre TIVA tercih edilir.',
      ],
    },
    {
      id: 'dm-conduction-pacing',
      title: 'Sessiz Kardiyak İletim Bloğu (PR > 200 / QRS > 120) ve Pacing Hazırlığı',
      badge: 'Kardiyak Güvenlik',
      tone: 'amber',
      items: [
        'Yüksek Risk EKG Kriterleri: PR > 200 ms, QRS > 120 ms, sol/sağ dal veya fasiküler blok, 2.–3. derece AV blok, atriyal fibrilasyon/flutter veya senkop öyküsü.',
        'Zorunlu Önlem: Bu bulgulardan herhangi biri varsa indüksiyon öncesinde göğse yapışık transkutanöz pacing / defibrilatör pedleri yerleştirilir; Neostigmin ve yüksek doz AV düğüm blokerlerinden kaçınılır.',
      ],
    },
    {
      id: 'dm-obstetric-delayed-apnea',
      title: 'Obstetrik DM1 (Uterus Atonisi + Konjenital DM1 Bebek) ve 24–48 Saat Gecikmiş Apne',
      badge: 'Obstetrik & Post-Op',
      tone: 'sky',
      items: [
        'Gebelik & Doğum: DM1’de gebelik kas güçsüzlüğünü ve miyotoniyi ağırlaştırır; polihidramnios, uzamış doğum, düz kas tutulumuna bağlı AĞIR UTERUS ATONİSİ / MASİF POSTPARTUM KANAMA ve plasenta retansiyonu çok sıktır → 2 geniş IV, uterotonikler (Oksitosin / Misoprostol; Ergometrin kardiyak/vazospazm uyarısı!) ve kan ürünü hazır olmalıdır!',
        'Obstetrik Anestezi: Rejyonal anestezi (opioidsiz veya minimal Fentanil’li epidural/spinal — nöroaksiyel Morfin ✕!) genel anesteziye güçlü biçimde tercih edilir; sıcak doğumhane (> 24 °C) şarttır!',
        'Konjenital DM1 Yenidoğan: Anne DM1 ise genetik antisipasyon nedeniyle yenidoğan ağır hipotoni, emme/solunum yetmezliği ve artrogripozis ile doğabilir → doğum anında mutlaka deneyimli neonatoloji / YDYBÜ resüsitasyon ekibi hazır bulunmalıdır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut Jeneralize Miyotonik Kriz (Kilitli Çene / Göğüs Rijiditesi) veya Ani Tam AV Blok',
    subtitle: 'Süksinilkolin / Neostigmin / Soğuk Sonrası Ventile Edememe — veya His-Purkinje Kaynaklı Ani Asistoli / VT',
    triggers: [
      'Yanlışlıkla Süksinilkolin veya Neostigmin uygulanması, hipotermi/titreme veya monopolar koter uyarısı',
      'Bazal PR > 200 / QRS > 120 zemininde vagal refleks veya anestezik etkiyle ani tam AV blok / malign VT-VF',
    ],
    recognition: [
      'Miyotonik Kriz: Çenenin taş gibi kilitlenmesi (masseter spazmı), göğüs duvarı sertliği, yüksek pik basınçları, ventile edememe ve hızla düşen SpO₂ (ek NMB ile AÇILMAZ!).',
      'Kardiyak İletim Krizi: Ani tam AV blok (P dalgaları var, ventriküler kaçış < 30/dk veya asistoli) ya da polimorfik VT/VF!',
    ],
    immediateSteps: [
      '1. MİYOTONİK KRİZDE — EK NMB TEKRARLAMA ✕!: Tetikleyiciyi (koter / soğuk / Neostigmin) DERHAL durdur, FiO₂ %100 ver, agresif aktif ısıtma başlat ve anesteziyi derinleştir (Propofol / Sevofluran — çene açılana dek oksijenasyonu nazal/maske ile sürdür!).',
      '2. MEMBRAN STABİLİZATÖRÜ UYGULA: Spazm sürmekteyse IV Lidokain 1–1,5 mg/kg (veya AV blok yoksa ve pacing hazırsa IV Prokainamid yavaş infüzyon) uygula; kilitli çene nedeniyle oksijenasyon sağlanamıyorsa CICO / acil cerrahi hava yolu (FONA) protokolünü geciktirme!',
      '3. ANİ TAM AV BLOK / ASİSTOLİDE: Önceden yapışık pedlerle DERHAL TRANSKUTANÖZ PACİNG başlat (Atropin infranodal His–Purkinje bloğunda genellikle etkisizdir!), gereğinde KPR + Adrenalin / İzoproterenol ve acil geçici transvenöz pacemaker için kardiyolojiyi çağır!',
      '4. VT / VF ARİTMİSİNDE: Derhal defibrilasyon + ACLS + acil K⁺/Mg²⁺ kontrolü; kriz sonrası hasta mutlaka entübe/monitörize hâlde YBÜ’ye transfer edilir.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-bradycardia',
    portalEmergencyLabel: 'İntraoperatif Bradikardi / AV Blok Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Süksinilkolin ve Neostigmin ilaç tepsisinden çıkarıldı (MUTLAK YASAK — miyotonik kriz & AV blok!); Roküronyum + Sugammadeks hazır.',
    'Ameliyathane sıcaklığı ≥ 24 °C’ye ayarlandı; aktif ısıtıcı battaniye, sıvı ısıtıcı ve kor ısı probu (> 36,5 °C) hazırlandı.',
    'Güncel 12 derivasyonlu EKG (PR > 200 ms · QRS > 120 ms?) ve EKO görüldü; iletim gecikmesi varsa yapışık transkutanöz pacing / defibrilatör pedleri takıldı.',
    'Benzodiazepin premedikasyonu iptal edildi; rejyonal anestezi (opioidsiz / nöroaksiyel Morfin ✕!) veya düşük doz titre Propofol + Remifentanil planlandı.',
    'Gastroparezi / aspirasyon önlemleri alındı; bipolar koter istendi; soğuk sıvı ve hızlı K⁺ bolusundan kaçınıldı.',
    'Gebe DM1 ise uterus atonisi / masif PPK hazırlığı ve konjenital DM1 bebek için neonatoloji ekibi organize edildi.',
    'Post-op en az 24 saat (ağır vakada 24–48 saat) sürekli SpO₂, EKG telemetri ve solunum izlemi (ve hastanın ev NIV cihazı) kesinleştirildi.',
  ],
  contextualLinks: [
    {
      label: 'CIED — Kalp Pili / ICD (DM1 İletim Bloğu & Cihaz Yönetimi)',
      href: '#arac=comorbidities&sub=cardiac-implantable-electronic-devices',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'İntraoperatif Bradikardi / Tam AV Blok — Acil Protokol',
      href: '#arac=emergencies&sub=intraop-bradycardia',
      badge: 'Acil Kriz',
    },
    {
      label: 'Malign Aritmiler / VF Arrest — Acil Protokol',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil Kriz',
    },
    {
      label: 'Duchenne Musküler Distrofi — DMD (Miyopati & MH/AIR Farkı)',
      href: '#arac=comorbidities&sub=duchenne-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Miyastenia Gravis (Neostigmin & Sugammadeks Karşılaştırması)',
      href: '#arac=comorbidities&sub=myasthenia-gravis',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Obstrüktif Uyku Apnesi — OSA (Opioid Apnesi & Post-Op NIV)',
      href: '#arac=comorbidities&sub=obstructive-sleep-apnea',
      badge: 'Solunum',
    },
    {
      label: 'Preoperatif Kardiyak Risk Değerlendirmesi',
      href: '#arac=preop&sub=mace',
      badge: 'Pre-op Modül',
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
      label: 'Sugammadeks (Neostigminsiz Güvenli NMB Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Ashizawa T, Gagnon C, Groh WJ, et al. Consensus-based care recommendations for adults with myotonic dystrophy type 1. Neurol Clin Pract. 2018;8(6):507-520 & Myotonic Dystrophy Foundation (MDF) Practical Suggestions for the Anesthetic Management of a Myotonic Dystrophy Patient.',
      type: 'guideline',
      note: 'DM1’de kardiyak iletim taraması (PR > 200 / QRS > 120), ekstrem opioid/anestezik duyarlılığı, 24–48 saat post-op apne izlemi ve MH efsanesinin netleştirilmesi.',
    },
    {
      citation:
        'Orphanet (ORPHA:273 / ORPHA:606) & OrphanAnesthesia — Anaesthesia recommendations for Myotonic dystrophy type 1 and type 2.',
      type: 'orphan',
      note: 'Süksinilkolin ve Neostigmin yasağı, aktif ısıtma (> 36,5 °C), NMB’nin miyotoniyi çözmemesi, Sugammadeks önceliği ve obstetrik DM1 yönetimi.',
    },
    {
      citation:
        'Veyckemans F, Scholtes JL. Myotonic dystrophies type 1 and 2: anesthetic care. Paediatr Anaesth. 2013;23(9):794-803 & Sinclair JL, Reed PW. Risk factors for perioperative adverse events in children with myotonic dystrophy. Paediatr Anaesth. 2009.',
      type: 'trial',
      note: 'DM1’de yüksek perioperatif solunum/aspirasyon komplikasyonları, DM1 vs DM2 risk farkı ve konjenital DM1 yenidoğan anestezisi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Myotonic Dystrophy & Myotonic Disorders.',
      type: 'textbook',
      note: 'Klorür kanalı patofizyolojisi, membran stabilizatörleri (Lidokain/Prokainamid), gastroparezi ve perioperatif pacing yönetimi.',
    },
  ],
};
