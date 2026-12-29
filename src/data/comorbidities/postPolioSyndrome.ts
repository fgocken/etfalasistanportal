import { ComorbidityDefinition } from '../../types/comorbidities';

export const postPolioSyndrome: ComorbidityDefinition = {
  id: 'post-polio-syndrome',
  name: 'Postpolio Sekelleri ve Post-Polio Sendromu — PPS (NMB Aşırı Duyarlılığı, Soğuk İntoleransı, RAS / Uzamış Uyanma, Solunum & Rejyonal)',
  englishName:
    'Postpolio Sequelae and Post-Polio Syndrome — PPS (ORPHA:2942) — 2–4× Non-Depolarizing NMB Hypersensitivity & Succinylcholine Ban, Severe Cold Intolerance (Active Warming 36.5–37.0 °C), RAS Anesthetic / Opioid Sensitivity & Delayed Emergence, Bulbar / Sleep Apnea / Home BiPAP & Regional Double-Crush Nuance',
  shortCode: 'Post-Polio Sendromu (PPS)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:2942',
  aliases: [
    'Post-Polio Sendromu',
    'Postpolio Sendromu',
    'Postpolio Sekelleri',
    'Postpolio Sequelae',
    'Post-Polio Syndrome',
    'PPS',
    'Poliomiyelit Sekeli',
    'Çocuk Felci Sekeli',
    'Soğuk İntoleransı',
    'ORPHA:2942',
  ],
  tags: [
    { label: 'Non-Depolarizan NMB’lere 2–4 Kat Aşırı Duyarlılık (Düşük Doz + Kantitatif TOF + Sugammadeks!) · Aktif Denervasyonda Sch ✕!', tone: 'rose' },
    { label: 'Şiddetli Soğuk İntoleransı (“Cold Intolerance”): Hafif Hipotermi Bile Ağır Güçsüzlük Yapar → Aktif Isıtma 36,5–37,0 °C!', tone: 'amber' },
    { label: 'RAS Hasarı = Anestezik & Opioid Aşırı Duyarlılığı / Uzamış Uyanma (BIS!) · Gizli Diyafram / Bulber Disfaji / Ev BiPAP!', tone: 'indigo' },
    { label: 'Rejyonal / Nöroaksiyel Mutlak Yasak Değil (Düşük LA Dozu · Bazal Defisit Kaydı · USG!) · ORPHA:2942 · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Orphanet (ORPHA:2942) · Post-Polio Health International (PHI) · EFNS/EAN · Stoelting’s 8e',
  summary:
    'Post-Polio Sendromu (PPS — ORPHA:2942), akut paralitik poliomiyelitten en az 15–40 yıl süren nörolojik stabilite döneminin ardından, hayatta kalmış dev motor ünitelerin aşırı yüklenme ve geç aksonal dejenerasyonuna bağlı gelişen yeni kas güçsüzlüğü, anormal yorulabilirlik, ilerleyici atrofi, eklem/kas ağrısı, soğuk intoleransı ve solunum/yutma bozukluğu tablosudur (önceki polio öyküsü olanların %25–50’sinde görülür). Cerrahiye gelen hastada altı perioperatif kural akut solunum yetmezliğini, uzamış paraliziyi ve şiddetli hipotermi/uyanma krizlerini önler: (1) NMB aşırı duyarlılığı & Süksinilkolin yasağı: Dev motor ünitelerde azalmış sinaptik güvenlik marjı nedeniyle non-depolarizan kas gevşeticilere 2–4 kat artmış duyarlılık vardır → mümkünse kas gevşeticisiz/rejyonal teknik, zorunluysa düşük doz Rokuronyum + en az etkilenen ekstremiteden kantitatif TOF + Sugammadeks (TOF ≥ 0,95!); aktif denervasyon ve ilerleyici atrofide ekstrajunksiyonel AChR up-regülasyonu nedeniyle SÜKSİNİLKOLİN hiperkalemi riskiyle MUTLAK ✕’tir; (2) Solunum rezervi, bulber disfaji & opioid aşırı duyarlılığı: Eski bulber polio, gizli diyafram güçsüzlüğü ve kifoskolyoz nedeniyle preop SFT (FVC/NIF), bazal AKG ve uyku apnesi (OSA/CSA) taranır; opioid-sparing multimodal analjezi, ev BiPAP/CPAP cihazının PACU’da hazır olması ve tam uyanık ekstübasyon zorunludur; (3) Şiddetli soğuk intoleransı: Spinal sempatik intermediolateral kolon hasarı ve azalmış kas kütlesi nedeniyle hafif hipotermi bile ağır kas güçsüzlüğü, şiddetli ağrı ve uyanma gecikmesi yapar → sıcak ameliyathane, aktif zorlamalı hava ısıtması ve ısıtılmış IV sıvılarla kor sıcaklık 36,5–37,0 °C korunur; (4) RAS hasarı & anestezik aşırı duyarlılığı: Eski poliovirüsün beyin sapı retiküler aktive edici sistem (RAS) hasarına bağlı Propofol, volatil ajanlar ve sedatiflere belirgin duyarlılık ve uzamış uyanma görülür → BIS kılavuzluğunda düşük dozdan titrasyon ve kısa etkili ajanlar seçilir; (5) Rejyonal & nöroaksiyel karar: Mutlak kontrendike değildir — aksine opioid/solunum yükünü azalttığı için seçilmiş olgularda çok değerlidir; ancak bazal defisitlerin yazılı belgelenmesi, uzamış motor blok/“double-crush” riskine karşı en düşük etkin LA konsantrasyonu, kifoskolyozda USG ve yüksek motor bloktan kaçınma şarttır; (6) Atrofik/osteoporotik ekstremite bası koruması, koltuk değneği kaynaklı tuzak nöropati koruması ve post-op aşırı erken yüklenmeyle kas tükenmesinden kaçınma.',
  redFlagBanner: {
    title: 'POST-POLİO SENDROMUNDA (PPS · ORPHA:2942) 5 MUTLAK ANESTEZİ TUZAĞI — 2–4 KAT NMB AŞIRI DUYARLILIĞI & SÜKSİNİLKOLİN YASAĞI, ŞİDDETLİ SOĞUK İNTOLERANSI, RAS UZAMIŞ UYANMA, GİZLİ BULBER / DİYAFRAM SOLUNUM YETMEZLİĞİ VE OPİOİD APNESİ',
    message:
      '1) NMB’LERE 2–4 KAT AŞIRI DUYARLILIK & SÜKSİNİLKOLİN ✕: MÜMKÜNSE NMB’SİZ / REJYONAL TEKNİK — ZORUNLUYSA YARI DOZ ROKURONYUM + EN AZ ETKİLENEN KOLDAN KANTİTATİF TOF + SUGAMMADEKS (TOF ≥ 0,95)! AKTİF DENERVASYON / ATROFİDE SÜKSİNİLKOLİN HİPERKALEMİ RİSKİYLE MUTLAK ✕! 2) ŞİDDETLİ SOĞUK İNTOLERANSI (“COLD INTOLERANCE”): HAFİF HİPOTERMİ BİLE ŞİDDETLİ KAS GÜÇSÜZLÜĞÜ VE UYANMA GECİKMESİ YAPAR → SICAK AMELİYATHANE + AKTİF ISITMA + ISITILMIŞ IV SIVILARLA HEDEF 36,5–37,0 °C! 3) BEYİN SAPI RAS HASARI: PROPOFOL, VOLATİL & OPİOİDLERE AŞIRI DUYARLILIK VE UZAMIŞ DERLENME → BIS KILAVUZLU DÜŞÜK DOZ TİTRASYON & UZUN BZD ✕! 4) GİZLİ BULBER DİSFAJİ / VOKAL KORD PAREZİSİ & UYKU APNESİ (OSA/CSA): PREOP SFT / AKG + EV BiPAP / CPAP PACU’DA HAZIR + OPİOİD-SPARİNG ANALJEZİ! 5) REJYONAL MUTLAK YASAK DEĞİLDİR ANCAK MEVCUT DEFİSİTLERİ YAZILI BELGELE & EN DÜŞÜK ETKİN LA KONSANTRASYONU KULLAN!',
  },
  cockpitHighlights: [
    {
      label: 'NMB & Süksinilkolin',
      value: '2–4× Duyarlı · Sch ✕!',
      detail: 'Dev motor üniteler → düşük doz Rokuronyum + sağlam koldan kantitatif TOF + Sugammadeks! Aktif denervasyonda Sch MUTLAK ✕!',
      tone: 'rose',
    },
    {
      label: 'Soğuk İntoleransı',
      value: '36,5–37,0 °C Aktif Isıtma!',
      detail: 'Sempatik kolon hasarı + az kas kütlesi → hafif soğuma bile ağır kas güçsüzlüğü ve uyanma gecikmesi yapar! Sıcak oda & sıvı!',
      tone: 'amber',
    },
    {
      label: 'RAS, Opioid & Solunum',
      value: 'BIS · Ev BiPAP · Disfaji!',
      detail: 'Anestezik/opioidlere aşırı duyarlılık & uzamış uyanma! Preop FVC/NIF & AKG, uyku apnesi taraması ve PACU’da ev BiPAP!',
      tone: 'indigo',
    },
    {
      label: 'Rejyonal & Pozisyon',
      value: 'Rejyonal ✓ (Düşük LA · USG)',
      detail: 'Nöroaksiyel/periferik blok solunumu korur (bazal defisit kaydı, düşük konsantrasyon, yüksek blok ✕!). Tuzak nöropati/kırık koruması!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Dev Motor Ünitelerin Geç Dejenerasyonu & NMB Aşırı Duyarlılığı: Akut poliovirüs ön boynuz motor nöronlarının büyük kısmını yok ettiğinde hayatta kalan motor nöronlar aksonal filizlenmeyle normalin 5–10 katı kas lifini innerve eden “dev motor üniteler” oluşturur. 15–40 yıl sonra bu aşırı yüklenmiş terminal aksonlar distalden dejenere olmaya başlar (yeni denervasyon + azalmış nöromusküler kavşak güvenlik faktörü!) → non-depolarizan NMB’lere 2–4 kat artmış duyarlılık (klinik olarak etkilenmemiş görünen kaslarda bile!) ve aktif denervasyonda Süksinilkolinle hiperkalemi riski doğar.',
    'Beyin Sapı Retiküler Aktive Edici Sistem (RAS) Hasarı & Anestezik/Opioid Aşırı Duyarlılığı: Poliovirüs spinal kordla birlikte beyin sapı retiküler formasyonunu ve bulber çekirdekleri de (non-paralitik sanılan olgularda bile!) etkiler. Bu nedenle PPS hastaları intravenöz/inhalasyon anesteziklerine, benzodiazepinlere ve opioidlere belirgin aşırı duyarlılık ve uzamış postoperatif sedasyon/apne gösterir.',
    'Şiddetli Soğuk İntoleransı (“Cold Intolerance”): Torakolomber sempatik intermediolateral kolon nöronlarının kaybı vazomotor/termoregülatuvar yanıtı bozar; azalmış kas kütlesi ısı üretimini düşürür. Hafif perioperatif hipotermi bile sinir iletimini yavaşlatarak şiddetli kas güçsüzlüğü, yaygın ağrı ve derlenme gecikmesine yol açar.',
    'Solunum, Bulber & Kas-İskelet Sekelleri: Gizli diyafram/interkostal güçsüzlük + kifoskolyoz (restriktif SFT, kronik hiperkapni!), santral ve obstrüktif uyku apnesi (OSA/CSA), geç başlangıçlı faringeal disfaji/vokal kord parezisi (sessiz aspirasyon!), uzun yıllar koltuk değneği kullanımına bağlı karpal tünel/ulnar tuzak nöropatiler ve osteoporotik eklem deformiteleri sık görülür.',
  ],
  severityClassification: {
    title: 'Postpolio Sekelleri / Post-Polio Sendromu Klinik Fenotipleri ve Risk Triyajı',
    rows: [
      {
        stage: 'Fenotip 1 — Stabil Eski Paralitik Polio Sekeli (Aktif Progresyon Yok)',
        criteria:
          'Çocukluk/gençlikten kalma statik ekstremite atrofisi, kısalık veya hafif skolyoz; son ≥ 15 yılda yeni güçsüzlük veya bulber/solunum yakınması yok.',
        anestheticImplication:
          'Klinik olarak sağlam görünen kaslarda bile gizli NMB ve soğuk duyarlılığı bulunur → düşük doz Rokuronyum + TOF + Sugammadeks, aktif ısıtma (36,5–37,0 °C) ve BIS!',
      },
      {
        stage: 'Fenotip 2 — Aktif Post-Polio Sendromu (PPS — Yeni İlerleyici Kas Güçsüzlüğü & Aşırı Yorgunluk)',
        criteria:
          '≥ 15 yıl stabil dönem sonrası yeni kas güçsüzlüğü, anormal yorulabilirlik, ilerleyici atrofi ve kas/eklem ağrısı (ORPHA:2942 tanı kriterleri).',
        anestheticImplication:
          'AKTİF DENERVASYON → SÜKSİNİLKOLİN MUTLAK ✕! NMB’siz/rejyonal öncelik veya yarı doz Rokuronyum + TOF + Sugammadeks, sıkı normotermi ve enerji koruyucu post-op bakım!',
      },
      {
        stage: 'Fenotip 3 — Solunum / Bulber & Kifoskolyoz Baskın PPS (Yüksek Risk!)',
        criteria:
          'Eski bulber polio veya diyafram güçsüzlüğü + kifoskolyoz, FVC < %50, kronik hiperkapni, ev BiPAP/CPAP, uyku apnesi (OSA/CSA), disfaji veya ses kısıklığı.',
        anestheticImplication:
          'EN YÜKSEK POST-OP SOLUNUM YETMEZLİĞİ RİSKİ! Preop SFT/NIF + AKG + KBB/uyku değerlendirmesi, opioid-sparing analjezi, ev BiPAP PACU’da hazır ve post-op HDU/YBÜ!',
      },
      {
        stage: 'Fenotip 4 — Ortopedik / Kronik Ağrı & Soğuk İntoleransı Baskın PPS',
        criteria:
          'Ağır eklem kontraktürü/osteoporoz, koltuk değneği kaynaklı median/ulnar tuzak nöropati, kronik ağrı ve soğukta şiddetlenen güçsüzlük.',
        anestheticImplication:
          'Sıcak ameliyathane/battaniye (36,5–37,0 °C!), kalın bası/sinir yastıklaması, osteoporotik kırık koruması ve düşük konsantrasyonlu USG rejyonal analjezi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1 Numaralı Kural — 2–4 Kat Non-Depolarizan NMB Duyarlılığı & Aktif Denervasyonda Süksinilkolin MUTLAK ✕!',
      content:
        'Dev motor ünitelerdeki daralmış nöromusküler güvenlik marjı nedeniyle PPS hastaları Rokuronyum, Vekuronyum ve Sisatrakuryum’a 2–4 kat daha duyarlıdır (sağlam sanılan kaslarda bile!) → mümkünse rejyonal veya NMB’siz teknik (LMA / Propofol + Remifentanil) seçilir; NMB zorunluysa normal dozun %25–50’siyle başlanıp en az etkilenen ekstremiteden KANTİTATİF TOF altında titre edilir ve Sugammadeks ile TOF ≥ 0,95 doğrulanır! Aktif denervasyon/ilerleyici atrofide SÜKSİNİLKOLİN hiperkalemi riskiyle MUTLAK ✕’tir!',
    },
    {
      number: 2,
      title: 'Solunum Rezervi, Bulber Disfaji & Opioid Aşırı Duyarlılığı (Ev BiPAP PACU’da Hazır!)',
      content:
        'Eski bulber polio, gizli diyafram güçsüzlüğü ve kifoskolyoz nedeniyle preop SFT (FVC/NIF), bazal AKG (PaCO₂) ve uyku apnesi (OSA/CSA) taranır; ses kısıklığı/disfaji varsa vokal kord parezisi ve sessiz aspirasyon akılda tutulur! Rutin opioid ve benzodiazepin dozları ani post-op solunum arresti yaptığından opioid-sparing multimodal analjezi uygulanır, hastanın ev BiPAP/CPAP cihazı PACU’da hazır bulundurulur ve tam uyanık ekstübasyon yapılır!',
    },
    {
      number: 3,
      title: 'Şiddetli Soğuk İntoleransı (“Cold Intolerance”) — Aktif Isıtma ile 36,5–37,0 °C Koruması!',
      content:
        'Spinal sempatik kolon hasarı ve azalmış iskelet kası kütlesi nedeniyle hafif hipotermi (< 36 °C) bile PPS hastasında günler sürebilen ağır kas güçsüzlüğü, şiddetli ağrı ve belirgin uyanma gecikmesi tetikler! Ameliyathane sıcaklığı yükseltilir, preoperatif aktif ısıtma (pre-warming) yapılır, zorlamalı sıcak hava battaniyesi + ısıtılmış IV sıvılarla kor sıcaklık 36,5–37,0 °C aralığında tutulur!',
    },
    {
      number: 4,
      title: 'Beyin Sapı RAS Hasarı — Anestezik Duyarlılık & Uzamış Uyanma (BIS Kılavuzlu Kısa Etkili Ajanlar!)',
      content:
        'Poliovirüsün beyin sapı retiküler aktive edici sistem (RAS) hasarı nedeniyle PPS hastaları Propofol, volatil ajanlar ve sedatiflere belirgin duyarlılık ve uzamış uyanma gösterir! İşlenmiş EEG (BIS) kılavuzluğunda düşük dozdan yavaş titrasyon yapılır; kısa etkili, birikmeyen ajanlar (Propofol + Remifentanil veya Desfluran/Sevofluran) seçilir ve uzun etkili benzodiazepin premedikasyonundan kesinlikle kaçınılır!',
    },
    {
      number: 5,
      title: 'Rejyonal & Nöroaksiyel Anestezi Kararı — Mutlak Yasak Değil (“Double-Crush” & Kifoskolyoz Dikkati!)',
      content:
        'Eski literatürdeki korkuların aksine nöroaksiyel ve USG periferik bloklar PPS’de mutlak kontrendike değildir — aksine genel anestezi, NMB, opioid ve post-op ventilasyon riskini azalttığı için seçilmiş olgularda çok değerlidir! Koşullar: (1) mevcut tüm motor/duyusal defisitlerin preop yazılı belgelenmesi, (2) uzamış motor blok / “double-crush” nörotoksisite riskine karşı en düşük etkin lokal anestezik konsantrasyonu, (3) kifoskolyozda USG kılavuzluğu ve (4) interkostal/diyafram fonksiyonunu bozacak yüksek torasik motor bloktan ve FVC < %60’ta interskalen bloktan kaçınma!',
    },
    {
      number: 6,
      title: 'Pozisyonlama, Tuzak Nöropatiler & Post-Op Aşırı Kas Tükenmesinden Kaçınma',
      content:
        'Atrofik, osteoporotik ve kontraktürlü ekstremitelerde kalın jel yastıklama ve nazik transfer şarttır; yıllarca koltuk değneği/tekerlekli sandalye kullanımına bağlı kronik median (karpal tünel) ve ulnar sinir kompresyonu olan kollarda sinir traksiyonu/basısından kaçınılır! Post-op rehabilitasyonda agresif yorucu egzersiz dev motor üniteleri tüketerek kalıcı güç kaybı yapabileceğinden enerji koruyucu, kademeli mobilizasyon planlanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Çekirdek Vücut Sıcaklığı (Soğuk İntoleransı — En Kritik Hedef!)',
      direction: 'stable',
      target: '36,5–37,0 °C (Hafif Hipotermi < 36,0 °C Bile ✕ — Aktif Isıtma & Sıcak Sıvı!)',
      rationale: 'Sempatik vazomotor kayıp + düşük kas kütlesi nedeniyle soğuma şiddetli kas güçsüzlüğü ve uyanma gecikmesi yapar.',
    },
    {
      parameter: 'Nöromusküler Derlenme (2–4 Kat NMB Aşırı Duyarlılığı!)',
      direction: 'stable',
      target: 'En Az Etkilenen Koldan Kantitatif TOF ≥ 0,95 (Sugammadeks!) + Güçlü Klinik Solunum',
      rationale: 'Azalmış sinaptik güvenlik faktörü nedeniyle küçük rezidüel NMB bile akut solunum yetmezliği ve aspirasyon oluşturur.',
    },
    {
      parameter: 'Anestezi Derinliği & Solunum / Gaz Değişimi (RAS + Kifoskolyoz / Uyku Apnesi)',
      direction: 'stable',
      target: 'BIS 40–60 (Aşırı Derinlik ✕!) · PaCO₂ Bazalde · PACU’da Ev BiPAP / CPAP Hazır!',
      rationale: 'RAS hasarı aşırı derin anestezide ciddi uyanma gecikmesine, opioid/sedatif fazlalığı ise santral/obstrüktif apneye yol açar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (Aktif Post-Polio Sendromu, İlerleyici Atrofi veya Yeni Denervasyonda!)',
        detail: 'Dev motor ünitelerin geç denervasyonuna bağlı ekstrasinaptik AChR up-regülasyonuyla ani hiperkalemik kardiyak arrest riski taşır!',
        alternative: 'NMB’siz teknik/rejyonal veya yarı doz Rokuronyum (kantitatif TOF!) + Sugammadeks',
      },
      {
        agent: 'Uzun Etkili Benzodiazepin Premedikasyonu & Yüksek Doz Uzun Etkili Opioidler',
        detail: 'Beyin sapı RAS hasarı ve gizli diyafram/uyku apnesi nedeniyle uzamış sedasyon ve post-op solunum arresti tetikler!',
        alternative: 'Premedikasyonsuz sakin yaklaşım, kısa etkili Remifentanil, Parasetamol ve düşük konsantrasyonlu rejyonal analjezi',
      },
      {
        agent: 'İnterskalen Brakiyal Pleksus Bloğu (FVC < %60 veya Diyafram Güçsüzlüğü Olan PPS’de!)',
        detail: 'İpsilateral frenik sinir bloğu sınırda solunum rezervini akut solunum yetmezliğine sürükler!',
        alternative: 'Frenik koruyucu distal/aksiller USG blok veya kısa etkili genel anestezi',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Rokuronyum / Vekuronyum / Sisatrakuryum)',
        detail: 'Normalin 2–4 katı artmış duyarlılık ve çok uzamış blok süresi görülür (etkilenmemiş sanılan kaslarda bile)!',
        alternative: 'Mümkünse NMB’siz teknik; şartsa standart dozun %25–50’si + en az etkilenen koldan kantitatif TOF + Sugammadeks!',
      },
      {
        agent: 'Propofol, Volatil Anestezikler & İntravenöz Sedatifler',
        detail: 'Beyin sapı RAS hasarı nedeniyle standart indüksiyon/idame dozları aşırı derin anestezi ve uzamış uyanma yapabilir!',
        alternative: 'BIS 40–60 kılavuzluğunda düşük dozdan yavaş titrasyon + kısa etkili ajanlar',
      },
      {
        agent: 'Yüksek Konsantrasyonlu Lokal Anestezikler & Yüksek Torasik Nöroaksiyel Motor Blok',
        detail: 'Hasarlı motor nöronlarda “double-crush” / uzamış motor blok ve yüksek seviyede solunum kas felci riski doğurabilir!',
        alternative: 'En düşük etkin Ropivakain/Bupivakain konsantrasyonu, kifoskolyozda USG kılavuzluğu ve preop yazılı defisit kaydı',
      },
    ],
    preferred: [
      {
        agent: 'Düşük Konsantrasyonlu USG Periferik Blok / Titre Nöroaksiyel Anestezi (Bazal Defisit Belgelenerek!)',
        detail: 'Opioid, NMB ve genel anesteziye bağlı uzamış uyanma/solunum yetmezliği riskini belirgin azaltır.',
      },
      {
        agent: 'NMB’siz Kısa Etkili Genel Anestezi (BIS-Titre Propofol/Sevofluran/Desfluran + Remifentanil) + Aktif Isıtma',
        detail: 'Hızlı derlenme, minimal rezidüel sedasyon ve soğuk intoleransından korunma sağlar.',
      },
      {
        agent: 'Yarı Doz Rokuronyum + Kantitatif TOF + Sugammadeks (NMB Kaçınılmazsa)',
        detail: 'Antikolinesteraz/Atropin yan etkisi olmadan güvenilir ve hızlı TOF ≥ 0,95 derlenmesi sunar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kronik Nöropatik / Kas-İskelet Ağrı İlaçları (Gabapentinoid, Trisiklik, NSAİİ) & Antidepresanlar',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM (GABAPENTİNOİD + OPİOİD SEDASYONUNA DİKKAT!)',
        timing: 'Sabah devam; gabapentinoidlerin post-op sedasyon/solunum depresyonu aditif etkisi izlenir',
        rationale: 'Rebound kronik ağrı ve yoksunluğu önler.',
      },
      {
        drugClass: 'Piridostigmin (Nadir Olguda Yorgunluk İçin Off-Label Kullanım)',
        action: 'individualize',
        actionLabel: 'KULLANILIYORSA NMB ETKİLEŞİMİNİ BİL — SUGAMMADEKS HAZIRLA!',
        timing: 'Antikolinesteraz kullanımı non-depolarizanlara yanıtı değiştirebilir; Sugammadeks etkilenmez',
        rationale: 'NMB geri dönüşünün öngörülebilir kalmasını sağlar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'FVC < %50, NIF < −30 cmH₂O, Değerlendirilmemiş Bazal Hiperkapni (PaCO₂ > 45 mmHg), Yeni Disfaji/Stridor veya Tedavisiz Ağır OSA / CSA',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — Göğüs Hastalıkları / Uyku / KBB (Vokal Kord) & Post-Op YBÜ/NIV Planlaması',
      detail: 'Gizli diyafram güçsüzlüğü ve uyku apnesi postoperatif solunum arrestinin başlıca nedenidir.',
    },
    {
      condition: 'Stabil Polio Sekeli veya PPS (SFT/AKG Güncel · Ev BiPAP Hazır · Isıtma, BIS & Düşük Doz NMB/Rejyonal Planı Net)',
      decision: 'proceed',
      decisionLabel: 'AKTİF ISITMA (36,5–37,0 °C), DÜŞÜK DOZ NMB/TOF & OPİOİD-SPARİNG PROTOKOLÜYLE DEVAM',
      detail: 'Post-Polio Health International ve Stoelting ilkeleriyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Akut polio öyküsü (eski bulber tutulum? demir akciğer/ventilatör öyküsü?), son 15+ yılda yeni kas güçsüzlüğü/yorgunluk (PPS!), bazal motor/duyu muayenesi (yazılı belgeleme!), soğuk intoleransı, ortopne/uyku apnesi (OSA/CSA), ev BiPAP/CPAP kullanımı, yutma güçlüğü/ses kısıklığı, kifoskolyoz ve koltuk değneğine bağlı tuzak nöropatiler sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Eski bulber polio, kifoskolyoz, ortopne veya majör cerrahide SFT (FVC, mümkünse supin FVC & NIF), bazal AKG (PaCO₂!) ve akciğer grafisi; ses kısıklığı/disfajide KBB laringoskopi; standart 12-derivasyon EKG ve elektrolitler.',
      ],
      optimizationAndConsults: [
        'Hastanın ev BiPAP/CPAP cihazı ameliyat günü getirtilip PACU’da hazır edilir; ameliyathane sıcaklığı önceden yükseltilir ve pre-warming planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Mümkünse düşük konsantrasyonlu USG periferik blok veya titre nöroaksiyel blok (kifoskolyozda USG; yüksek torasik blok ve FVC < %60’ta interskalen blok ✕!). Genel anestezide NMB’siz kısa etkili teknik veya yarı doz Rokuronyum + kantitatif TOF + Sugammadeks!',
      ],
      monitoringAndAccess: [
        'Zorunlu sürekli çekirdek ısı probu (36,5–37,0 °C!), BIS (RAS duyarlılığı & uzamış uyanma önleme!), en az etkilenen ekstremiteden kantitatif TOF, 5-derivasyon EKG ve ileri solunum tutulumunda seri AKG için invaziv arter hattı!',
      ],
      airwayManagement: [
        'Aktif denervasyon/PPS’de Süksinilkolin MUTLAK ✕! Eski bulber tutulum/disfajide aspirasyon koruması ve vokal kord parezisi farkındalığı (ekstübasyon sonrası stridor!).',
      ],
      inductionAndMaintenance: [
        'BIS kılavuzluğunda düşük dozdan yavaş titrasyonla Propofol/Remifentanil veya Desfluran/Sevofluran; uzun etkili benzodiazepin premedikasyonundan kaçınılır.',
      ],
      ventilationFluidPosition: [
        'Pre-warming + sıcak ameliyathane + zorlamalı sıcak hava battaniyesi + ısıtılmış IV sıvılarla 36,5–37,0 °C! Kifoskolyozda akciğer koruyucu ventilasyon; atrofik/osteoporotik ekstremitelerde ve karpal tünel/ulnar sinir bası noktalarında kalın jel yastıklama!',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 + normotermi (≥ 36,5 °C!) + tam uyanıklık ve güçlü öksürük doğrulanarak baş 30–45° yukarıda (gerekirse doğrudan ev BiPAP üzerine!) ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Solunum/bulber tutulumu, FVC < %50, uyku apnesi veya genel anestezi/NMB almış PPS hastaları HDU/YBÜ veya uzatılmış PACU’da sürekli SpO₂/kapnografi, ısı (soğuk oda/titreme ✕!) ve ev BiPAP desteği altında izlenir.',
      ],
      analgesiaStrategy: [
        'Opioid-sparing multimodal analjezi (Parasetamol + NSAİİ + düşük konsantrasyonlu rejyonal/infiltrasyon + minimal titre kısa etkili opioid).',
      ],
      delayedComplicationsAndResumeMeds: [
        'PPS hastalarında cerrahi sonrası iyileşme ve yorgunluğun geçmesi sağlıklı bireylere göre 2–3 kat daha uzun sürebilir → aşırı erken/yorucu fizyoterapi yerine enerji koruyucu kademeli mobilizasyon uygulanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pps-cold-intolerance-and-regional-nuance',
      title: 'Post-Polio’ya Özgü İki Klinik İnci: Soğuk İntoleransı & Nöroaksiyel / Rejyonal Mitin Çürütülmesi',
      badge: 'Soğuk İntoleransı & Rejyonal',
      tone: 'indigo',
      items: [
        'Soğuk İntoleransı (“Cold Intolerance”): PPS hastalarının %50–70’i soğuğa karşı aşırı hassastır; kor sıcaklığın 35,5–36,0 °C’ye inmesi bile paralizi benzeri şiddetli kas güçsüzlüğü, kramp ve saatler süren uyanma gecikmesi yapar! Pre-warming, sıcak ameliyathane ve PACU’da da sıcak battaniye devamı basit ama hayat kurtarıcı bir kuraldır.',
        'Rejyonal / Nöroaksiyel Mit vs Güncel Kanıt (PHI & ASRA): Geçmişte hasarlı ön boynuz motor nöronlarının lokal anestezik toksisitesine uğrayacağı endişesiyle nöroaksiyelden çekinilirdi; ancak güncel klinik seriler nöroaksiyel/periferik blokların PPS’de kalıcı nörolojik kötüleşme yapmadığını, aksine genel anestezi ve opioid kaynaklı solunum yetmezliğini önlediğini göstermiştir. Tek şart: bazal defisitlerin yazılı belgelenmesi, en düşük etkin lokal anestezik konsantrasyonu, kifoskolyozda USG ve yüksek motor bloktan kaçınmadır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Post-Polio Sendromunda Akut Postoperatif Solunum Yetmezliği, Uzamış NMB / RAS Sedasyonu & Vokal Kord Stridoru Kurtarma',
    subtitle: 'PACU’da Uyanma Gecikmesi, Hiperkapnik Solunum Yorgunluğu veya Stridorda İlk 60 Saniye',
    triggers: [
      '2–4 kat NMB aşırı duyarlılığına bağlı gizli rezidüel nöromusküler blok',
      'Hipotermi (< 36 °C — soğuk intoleransı!), RAS kaynaklı uzamış anestezik/opioid sedasyonu veya uyku apnesi',
      'Eski bulber polio zemininde vokal kord parezisi / sessiz aspirasyon',
    ],
    recognition: [
      'Ekstübasyon sonrası zayıf tidal hacim, yutamama/sekresyon göllenmesi, inspiratuvar stridor, derin somnolans, yükselen PaCO₂ ve SpO₂ düşüşü!',
    ],
    immediateSteps: [
      '1. İLK 60 SANİYE — HAVA YOLU, ISI & REVERSAL: Başı 45° yükselt, ağız/farenksi aspire et ve DERHAL çekirdek ısıyı ölç (hipotermi varsa aktif sıcak hava ısıtmasına başla!). NMB kullanıldıysa ek tam doz IV SUGAMMADEKS (2–4 mg/kg) uygula; opioid etkisi varsa titre düşük doz IV Nalokson (40 µg aralıklarla!) ver.',
      '2. ERKEN BiPAP / NIV & REENTÜBASYON EŞİĞİ: Hastanın kendi EV BiPAP/NIV cihazını derhal bağla ve AKG (PaCO₂/pH!) gör. İlerleyici hiperkapnik asidoz (pH < 7,25), bilinç kapanması veya bilateral vokal kord stridoru varsa gecikmeden SÜKSİNİLKOLİNSİZ reentübasyon ve YBÜ mekanik ventilasyon uygula!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Hava Yolu Kriz & Solunum Kurtarma Protokolünü Aç',
  },
  quickChecklist: [
    'Eski polio / PPS öyküsü, bazal nörolojik defisitler (yazılı!), SFT (FVC/NIF), bazal AKG ve uyku apnesi / disfaji taraması tamamlandı',
    'Aktif denervasyon/PPS’de Süksinilkolin dışlandı; NMB’siz/rejyonal veya yarı doz Rokuronyum + sağlam koldan kantitatif TOF + Sugammadeks planlandı',
    'Soğuk intoleransı için pre-warming, sıcak ameliyathane, aktif ısıtıcı battaniye ve ısıtılmış IV sıvılarla 36,5–37,0 °C hedefi kuruldu',
    'RAS aşırı duyarlılığı için BIS kılavuzlu düşük doz kısa etkili ajanlar ve opioid-sparing analjezi (uzun BZD ✕!) seçildi',
    'Ev BiPAP/CPAP cihazı PACU’da hazırlandı; tuzak nöropati/osteoporoz bası koruması ve enerji koruyucu post-op bakım planlandı',
  ],
  contextualLinks: [
    {
      label: 'Amiyotrofik Lateral Skleroz — ALS (ORPHA:803 · Motor Nöron NMB / Solunum Karşılaştırması)',
      href: '#arac=comorbidities&sub=amyotrophic-lateral-sclerosis',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Kifoskolyoz (Restriktif SFT, Kor Pulmonale & Zor Nöroaksiyel Anatomisi)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Solunum',
    },
    {
      label: 'Santral Uyku Apnesi — CSA (Eski Bulber Polio & Opioid Aşırı Duyarlılığı)',
      href: '#arac=comorbidities&sub=central-sleep-apnea',
      badge: 'Solunum',
    },
    {
      label: 'Obstrüktif Uyku Apnesi — OSA (PACU’da Ev BiPAP / CPAP & Opioid-Sparing)',
      href: '#arac=comorbidities&sub=obstructive-sleep-apnea',
      badge: 'Solunum',
    },
    {
      label: 'Miyastenia Gravis — MG (NMB Aşırı Duyarlılığı & Kantitatif TOF / Sugammadeks)',
      href: '#arac=comorbidities&sub=myasthenia-gravis',
      badge: 'Nöroloji',
    },
    {
      label: 'Aspirasyon Pnömonisi Acil Protokolü (Bulber Disfaji & Sessiz Aspirasyon)',
      href: '#arac=emergencies&sub=aspiration',
      badge: 'Acil Kriz',
    },
    {
      label: 'Sugammadeks Protokolü (2–4 Kat NMB Duyarlılığında TOF ≥ 0,95 Tam Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (Opioid-Sparing Multimodal Analjezi Temeli)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Lambert DA, Giannouli E, Schmidt BJ. Postpolio Syndrome and Anesthesia. Anesthesiology. 2005;103(3):638–644.',
      type: 'textbook',
      note: '2–4 kat non-depolarizan NMB aşırı duyarlılığı, Süksinilkolin hiperkalemisi, şiddetli soğuk intoleransı, RAS anestezik duyarlılığı, bulber/uyku apnesi ve rejyonal anestezi güvenliği.',
    },
    {
      citation:
        'Orphanet Rare Disease Database — Postpoliomyelitis syndrome (ORPHA:2942; Nollet F, Orphanet Encyclopedia) & Farbu E, Gilhus NE, Barnes MP, et al. EFNS Guideline on Diagnosis and Management of Post-Polio Syndrome. Eur J Neurol. 2006;13:795–801.',
      type: 'orphan',
      note: 'ORPHA:2942 tanı kriterleri (≥ 15 yıl stabil dönem sonrası geç denervasyon), multidisipliner yönetim ve aşırı egzersizle kas tükenmesinden kaçınma.',
    },
    {
      citation:
        'Post-Polio Health International (PHI) / Bruno RL. Preparing for Surgery & Anesthesia Precautions for Polio Survivors (Consensus Advisory).',
      type: 'guideline',
      note: 'RAS uyanma gecikmesi, aktif ısıtma (36,5–37,0 °C), ev BiPAP/NIV hazırlığı ve enerji koruyucu postoperatif derlenme ilkeleri.',
    },
  ],
};
