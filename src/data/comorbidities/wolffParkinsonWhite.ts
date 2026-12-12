import { ComorbidityDefinition } from '../../types/comorbidities';

export const wolffParkinsonWhite: ComorbidityDefinition = {
  id: 'wolff-parkinson-white',
  name: 'Wolff-Parkinson-White (WPW) Sendromu & Pre-Eksitasyon',
  englishName:
    'Wolff-Parkinson-White Syndrome (Accessory Pathway / Pre-Excitation) — Orthodromic/Antidromic AVRT & Pre-Excited AF ("FBI")',
  shortCode: 'WPW Sendromu',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'Wolff-Parkinson-White',
    'WPW',
    'Pre-Eksitasyon',
    'Preexcitation',
    'Delta Dalgası',
    'Kent Demeti',
    'Aksesuar Yolak',
    'Pre-Eksite AF',
    'FBI Taşikardisi',
    'Antidromik AVRT',
    'Ortodromik AVRT',
    'Aritmi',
  ],
  tags: [
    { label: 'Pre-Eksite AF (“FBI”) = AV Bloker & IV Amiodaron YASAK!', tone: 'rose' },
    { label: 'Kısa PR (< 120 ms) + Delta (Δ) + Geniş QRS', tone: 'amber' },
    { label: 'İnstabil = ANINDA Senkronize Kardiyoversiyon', tone: 'indigo' },
    { label: 'Propofol · Sevofluran · Fenilefrin · Sugammadeks', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · ESC SVT 2019 · ACC/AHA/HRS SVT 2015 · Stoelting’s 8. Baskı',
  summary:
    'Wolff-Parkinson-White (WPW) sendromu, atriyum ile ventrikül arasında AV düğümü baypas eden konjenital bir **aksesuar kas demeti (Kent demeti)** varlığına bağlı ventriküler pre-eksitasyon (EKG’de **kısa PR < 120 ms**, **delta dalgası**, **geniş QRS > 120 ms**) ile paroksismal taşiaritmilerin birlikteliğidir. Anestezide en ölümcül senaryo **Pre-Eksite Atriyal Fibrilasyon**dur (“FBI”: *Fast · Broad · Irregular*): aksesuar yolun AV düğüm gibi koruyucu geciktirme (dekremental) özelliği olmadığından atriyal fibrilasyon uyarıları 1:1 ventriküle geçerek hızla **Ventriküler Fibrilasyona (VF)** dönüşebilir. Bu ritimde AV düğümü bloke eden ilaçlar (**Verapamil, Diltiazem, β-bloker, Digoksin, Adenozin ve ESC 2019’a göre IV Amiodaron!**) aksesuar yol iletimini hızlandırıp VF tetiklediği için **KESİNLİKLE KONTRENDİKEDİR** — tedavi anında **Senkronize Kardiyoversiyon** veya stabilse **IV Prokainamid / İbutilid**dir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA (ÖLÜMCÜL VF TUZAĞI)',
    message:
      '1) PRE-EKSİTE ATRİYAL FİBRİLASYONDA (“FBI”: HIZLI · GENİŞ · DÜZENSİZ QRS) ASLA VERAPAMİL, DİLTİAZEM, β-BLOKER, DİGOKSİN, ADENOZİN VEYA IV AMİODARON VERME — AV DÜĞÜMÜ BLOKE EDİP AKSESUAR YOLDAN 1:1 İLETİMLE ANİNDA VENTRİKÜLER FİBRİLASYON (VF) YAPAR (ESC SVT 2019 SINIF III)! 2) PRE-EKSİTE AF VEYA ANTİDROMİK AVRT’DE EN GÜVENLİ VE 1. SEÇENEK TEDAVİ SENKRONİZE KARDİYOVERSİYONDUR (STABİLSE IV PROKAİNAMİD / İBUTİLİD)! 3) SEMPATİK DEŞARJ (YÜZEYEL ANESTEZİ, KETAMİN, EFEDRİN, ADRENALİN) AKSESUAR YOL REFRAKTER PERİYODUNU KISALTARAK VF RİSKİNİ DOĞRUDAN ARTIRIR!',
  },
  ecgStrips: [
    {
      patternId: 'wpw-preexcitation',
      tabLabel: 'Bazal WPW Paterni (Sinüs)',
      title: 'Kalibreli EKG — Bazal WPW Pre-Eksitasyon Triadı (Sinüs Ritmi)',
      leadLabel: 'Derivasyon II / V5',
      heartRateLabel: 'KH: 75 atım/dk (Sinüs + Pre-Eksitasyon)',
      keyFinding: 'Kısa PR = 100 ms (< 120) · Belirgin Delta (Δ) Dalgası · Geniş QRS = 140 ms + Diskordan ST-T',
      metrics: [
        { label: 'PR Aralığı', value: '100 ms (< 120 ms · Düz PR Segmenti Yok)', highlight: true },
        { label: 'Delta (Δ) Dalgası', value: 'QRS Başlangıcında Eğik / Yavaş Çıkış', highlight: true },
        { label: 'QRS & ST-T', value: 'QRS 140 ms (> 120 ms) + Sekonder Diskordan T' },
        { label: 'EKG Tuzağı', value: 'Negatif Delta → Yalancı MI (Q Dalgası) / LBBB!' },
      ],
      caption:
        'Aksesuar yolak (Kent demeti) AV düğüm gecikmesini baypas ederek ventrikülün bir kısmını erken uyarır (kısa PR + eğik delta dalgası); ardından normal His-Purkinje iletimi yetişerek QRS’i tamamlar (füzyon kompleksi). Negatif delta dalgaları inferior/lateral derivasyonlarda yalancı geçirilmiş MI (patolojik Q) görünümü verebilir.',
    },
    {
      patternId: 'wpw-preexcited-af',
      tabLabel: 'Pre-Eksite AF (“FBI” · VF Riski!)',
      title: 'Kalibreli EKG — Pre-Eksite Atriyal Fibrilasyon (“FBI”: Fast · Broad · Irregular)',
      leadLabel: 'Derivasyon II (Acil Monitör)',
      heartRateLabel: 'KH: ~210–250/dk (Düzensiz Geniş QRS)',
      keyFinding: 'Düzensiz R–R · Değişken Geniş QRS · En Kısa R–R = 220 ms (< 250 ms = Yüksek VF Riski!)',
      metrics: [
        { label: 'Ritim & Düzen', value: 'Düzensiz Düzensiz · P Dalgası Yok (AF)', highlight: true },
        { label: 'En Kısa R–R (SPERRI)', value: '220 ms (< 250 ms → Ani VF Riski!)', highlight: true },
        { label: 'QRS Morfolojisi', value: 'Geniş (> 130–180 ms) & Atımdan Atıma Değişken' },
        { label: 'Tedavi Kuralı', value: 'AV Bloker & IV Amiodaron YASAK! → ŞOK / Prokainamid' },
      ],
      caption:
        '“FBI” (Fast, Broad, Irregular) paterni görüldüğünde aksi kanıtlanana kadar Pre-Eksite AF kabul edilir! Aksesuar yoldan en kısa pre-eksite R–R aralığı (SPERRI) < 250 ms ise ani Ventriküler Fibrilasyon riski son derece yüksektir. Tüm AV düğüm blokerleri ve IV Amiodaron kontrendikedir; derhal Senkronize Kardiyoversiyon uygulanır.',
    },
  ],
  cockpitHighlights: [
    {
      label: 'Pre-Eksite AF (“FBI”)',
      value: 'SENKRONİZE ŞOK (120–200 J) · PROKAİNAMİD',
      detail: 'Verapamil, Diltiazem, β-bloker, Digoksin, Adenozin ve IV Amiodaron VERME (ESC 2019 Sınıf III — VF!)',
      tone: 'rose',
    },
    {
      label: 'Ortodromik Dar AVRT',
      value: 'VAGAL → ADENOZİN (DEFİBRİLATÖR AÇIK!)',
      detail: 'Düzenli dar QRS AVRT’de Adenozin sonlandırır; ancak %1–15 AF tetikleyebileceğinden pedler mutlaka yapışık olmalı!',
      tone: 'amber',
    },
    {
      label: 'Anestezik & Vazopresör',
      value: 'PROPOFOL · SEVOFLURAN · FENİLEFRİN',
      detail: 'Ketamin, Efedrin, Pankuronyum, hızlı Desfluran, adrenalinli LA ve rutin Atropin’den kaçın; Sugammadeks seç!',
      tone: 'sky',
    },
    {
      label: 'Yüksek Risk Belirteçleri',
      value: 'SPERRI < 250 ms · ÇOKLU YOLAK · EBSTEİN',
      detail: 'Semptomatik WPW veya geçirilmiş pre-eksite AF/senkop varsa elektif cerrahi öncesi kateter ablasyonu değerlendir!',
      tone: 'indigo',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sempatik Tonus & Anestezi Derinliği',
      direction: 'down',
      target: 'Derin, dengeli anestezi · Katekolamin piklerini mutlak önle',
      rationale:
        'Katekolamin artışı (yüzeyel anestezi, ağrı, hipoksi, anksiyete) aksesuar yolun anterograd refrakter periyodunu kısaltarak hem AVRT’yi tetikler hem de pre-eksite AF’de VF’ye gidişi hızlandırır.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: 'Sinüs ritmi · 60–85 atım/dk (Taşikardi ve aşırı bradikardiden kaçın)',
      rationale:
        'Taşikardi ve sık PAC/PVC re-entry başlatır; aşırı bradikardi/hipotansiyon ise Atropin/Efedrin ihtiyacı doğurarak aksesuar yol iletimini tetikleyebilir.',
    },
    {
      parameter: 'Vazopresör & Sıvı Yönetimi',
      direction: 'avoid_swing',
      target: 'Övolemi + Hipotansiyonda saf α₁-agonist (Fenilefrin)',
      rationale:
        'Fenilefrin β₁ uyarısı vermeden kan basıncını düzeltir ve refleks vagal tonusu artırır (Efedrin/Adrenalin aksesuar yol iletimini tehlikeli biçimde hızlandırır!).',
    },
    {
      parameter: 'Elektrolitler & Oksijenasyon',
      direction: 'stable',
      target: 'K⁺ ≥ 4,0 mEq/L · Mg²⁺ ≥ 2,0 mg/dL · Normoksi & Normokapni',
      rationale:
        'Hipokalemi, hipomagnezemi, hipoksi ve hiperkapni atriyal ektopi ve AF eşiğini düşürür.',
    },
  ],
  pathophysiologyPoints: [
    'Aksesuar Yolak (Kent Demeti) Fizyolojisi: Normal AV düğüm yüksek atriyal hızlarda iletimi yavaşlatarak (dekremental iletim) ventrikülü korur; buna karşılık aksesuar kas demeti **ya hep ya hiç (non-dekremental)** kuralıyla çok hızlı iletim yapabilir. Bu nedenle bazal sinüs ritminde ventrikül erken uyarılır (**kısa PR < 120 ms + delta dalgası + geniş QRS > 120 ms**).',
    'WPW’de 3 Farklı Taşiaritmi Senaryosu (Tedavileri TAMAMEN Farklıdır!): (1) **Ortodromik AVRT (~%80–85):** AV düğümden aşağı, aksesuar yoldan yukarı → **düzenli DAR QRS** (delta dalgası kaybolur!). (2) **Antidromik AVRT (~%5–10):** Aksesuar yoldan aşağı, AV düğümden yukarı → **düzenli GENİŞ QRS** (maksimal pre-eksitasyon — VT’den zor ayrılır!). (3) **Pre-Eksite Atriyal Fibrilasyon (~%10–30, EN ÖLÜMCÜL!):** AF uyarıları doğrudan aksesuar yoldan ventriküle yağar → **düzensiz GENİŞ QRS (“FBI”)**; en kısa pre-eksite R–R (**SPERRI**) < 250 ms ise hızla **VF ve ani kardiyak ölüm** gelişir!',
    'Neden AV Düğüm Blokerleri Pre-Eksite AF’de Öldürür?: Normalde AV düğümden geçen uyarılar aksesuar yola retrograd girerek onun iletimini kısmen kısıtlar (gizli retrograd penetrasyon). Verapamil, Diltiazem, Digoksin, β-bloker, Adenozin veya **IV Amiodaron** verildiğinde AV düğüm kapanır, refleks sempatik tonus artar (özellikle Verapamil hipotansiyonuyla!) ve tüm AF dalgaları engelsiz biçimde aksesuar yoldan 300/dk’ya yakın hızla ventriküle geçerek **VF** başlatır!',
  ],
  severityClassification: {
    title: 'WPW Klinik Profilleri, Risk Sınıflaması & Anestezi Stratejisi (ESC SVT 2019)',
    rows: [
      {
        stage: 'Asemptomatik WPW Paterni (İnsidental EKG Bulgusu · İntermittan Pre-Eksitasyon)',
        criteria: 'Çarpıntı/senkop öyküsü yok · Egzersizde veya Holter’de delta dalgasının aniden kaybolması (düşük riskli yolak göstergesi)',
        anestheticImplication:
          'Elektif cerrahi ertelenmez; ancak perioperatif pre-eksite AF riski teorik olarak sıfır olmadığından AV bloker yasağı bilinmeli, defibrilatör erişilebilir tutulmalı ve sempatomimetiklerden kaçınılmalıdır.',
      },
      {
        stage: 'Semptomatik WPW Sendromu (AVRT / Pre-Eksite AF / Senkop Öyküsü — Ablasyon Yapılmamış)',
        criteria: 'Tekrarlayan PSVT, senkop, belgelenmiş pre-eksite AF, SPERRI ≤ 250 ms, çoklu aksesuar yolak veya eşlik eden Ebstein anomalisi',
        anestheticImplication:
          'Elektif cerrahi öncesinde **kardiyoloji/EP değerlendirmesi ve kateter ablasyonu** (kür oranı > %95!) mutlaka düşünülmelidir. Acil/ertelenemez cerrahide defibrilatör pedleri indüksiyon öncesi yapıştırılır!',
      },
      {
        stage: 'Başarılı Kateter Ablasyonu Geçirmiş WPW (Delta Dalgası Kaybolmuş)',
        criteria: 'Post-ablasyon 12-derivasyon EKG’de normal PR, delta dalgası yok, asemptomatik',
        anestheticImplication:
          'Kür kabul edilir; rutin anestezi uygulanır (nadir geç nüks açısından güncel EKG doğrulaması yeterlidir).',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '“FBI” Kuralı (Fast · Broad · Irregular) = Pre-Eksite AF → AV Bloker & IV Amiodaron YASAK!',
      content:
        'Monitörde hızlı (> 180–200/dk), geniş ve atımdan atıma morfolojisi değişen **düzensiz** taşikardi görüyorsan bu **Pre-Eksite AF**’dir. Verapamil, Diltiazem, β-bloker, Digoksin, Adenozin ve **IV Amiodaron (ESC 2019 Sınıf III!)** kesinlikle yasaktır → **ANINDA SENKRONİZE KARDİYOVERSİYON** (stabilse **IV Prokainamid** veya **IV İbutilid**)!',
    },
    {
      number: 2,
      title: 'Ortodromik Dar QRS AVRT’de Adenozin Verirken Defibrilatör Pedleri MUTLAKA Yapışık Olsun!',
      content:
        'Bilinen WPW hastasında düzenli dar QRS (ortodromik AVRT) geliştiğinde stabilse Vagal Manevra → IV Adenozin etkilidir; ancak Adenozin atriyal refrakter periyodu kısaltarak **%1–15 oranında hızlı Pre-Eksite AF tetikleyebilir**! Bu nedenle Adenozin mutlaka defibrilatör hazır ve şarj edilebilir konumdayken verilir.',
    },
    {
      number: 3,
      title: 'Anestezide Sempatik Fırtınadan Kaçın: Propofol · Sevofluran · Fenilefrin · Sugammadeks!',
      content:
        'Propofol ve Sevofluran/İzofluran aksesuar yol iletimini hızlandırmaz (hatta volatiller refrakter periyodu uzatır). Ketamin, Efedrin, Pankuronyum, hızlı Desfluran artışı, adrenalinli lokal anestezikler ve **Atropin/Neostigmin** kombinasyonundan kaçın; NMB reversalinde **Sugammadeks**, hipotansiyonda saf α₁-agonist **Fenilefrin** kullan!',
    },
    {
      number: 4,
      title: 'Yalancı MI & Ebstein İlişkisini Unutma!',
      content:
        'WPW’deki negatif delta dalgaları inferior derivasyonlarda (DII/III/aVF) patolojik Q dalgasını taklit ederek **yalancı MI** tanısına yol açabilir; ayrıca Ebstein anomalisinde %10–25 oranında sağ taraflı/çoklu aksesuar yolak bulunur — WPW’li genç hastada üfürüm/siyanoz varsa yapısal kalbi (TTE) gözden geçir.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Kronik Sınıf IC Antiaritmikler (Flekainid / Propafenon) veya Ablasyon Öncesi Reçeteli Antiaritmikler',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM',
        timing: 'Sabah az su ile ver (kesme!)',
        rationale:
          'Aksesuar yol iletimini baskılayan kronik antiaritmiklerin kesilmesi perioperatif AVRT ve pre-eksite AF riskini belirgin artırır.',
      },
    ],
    avoid: [
      {
        agent: 'Pre-Eksite AF / Antidromik (Geniş QRS) AVRT’de: Verapamil, Diltiazem, Digoksin, β-Blokerler, Adenozin ve IV Amiodaron (ESC 2019 Sınıf III!)',
        detail:
          'AV düğümü bloke edip aksesuar yoldan 1:1 ventriküler geçişi hızlandırarak ani Ventriküler Fibrilasyon (VF) tetikler! (IV Amiodaron ESC SVT 2019’da akut pre-eksite AF için Sınıf III kontrendike ilan edilmiştir!).',
        alternative: 'Senkronize Kardiyoversiyon (1. seçenek!) · Stabilse IV Prokainamid veya IV İbutilid',
      },
      {
        agent: 'Sempatomimetikler & Vagolitikler: Ketamin, Efedrin, Pankuronyum, Adrenalinli Lokal Anestezikler, Rutin Atropin / Glikopirolat',
        detail:
          'Katekolamin artışı aksesuar yolun refrakter periyodunu kısaltarak taşiaritmi ve VF eşiğini tehlikeli biçimde düşürür.',
        alternative: 'Propofol · Fenilefrin · Roküronyum / Sugammadeks · Adrenalinsiz lokal anestezik',
      },
    ],
    caution: [
      {
        agent: 'Desfluran (Hızlı Konsantrasyon Artışı) & Neostigmin + Atropin Reversali',
        detail:
          'Hızlı Desfluran artışı sempatik deşarj, Atropin/Neostigmin ise ani vagal/sempatik otonomik dalgalanma yaratarak AVRT/AF tetikleyebilir (Sevofluran ve Sugammadeks çok daha güvenlidir!).',
      },
      {
        agent: 'Ortodromik Dar QRS AVRT’de IV Adenozin',
        detail:
          'Düzenli dar QRS’te sonlandırıcıdır ancak %1–15 oranında hızlı Pre-Eksite AF indükleyebilir → MUTLAKA defibrilatör pedleri hazır/yapışıkken uygula!',
      },
      {
        agent: 'Yüksek Spinal Blok (Ani Hipotansiyon & Refleks Taşikardi / Efedrin Gereksinimi)',
        detail:
          'Rejyonal anestezi (özellikle titre epidural veya düşük doz spinal — adrenalinsiz!) mükemmel analjezi sağlar; ancak hipotansiyon gelişirse Efedrin yerine derhal Fenilefrin + sıvı ile yönetilmelidir.',
      },
    ],
    preferred: [
      {
        agent: 'Akut Pre-Eksite AF / Antidromik AVRT: Senkronize Kardiyoversiyon (120–200 J bifazik) · Stabilse IV Prokainamid veya IV İbutilid',
        detail: 'Aksesuar yolun refrakter periyodunu uzatarak VF riskini ortadan kaldırır (ESC SVT 2019 Sınıf I / IIa).',
      },
      {
        agent: 'Genel Anestezi: Propofol + Fentanil / Remifentanil + Sevofluran (veya TIVA) + Roküronyum / Sugammadeks',
        detail: 'Hemodinamik ve elektrofizyolojik olarak en stabil rejimdir (EP ablasyon prosedürlerinde volatil baskılamayı önlemek için Propofol/Remifentanil TIVA tercih edilir!).',
      },
      {
        agent: 'Hipotansiyon Tedavisi: Saf α₁-Agonist (IV Fenilefrin)',
        detail: 'β₁ uyarısı vermeden kan basıncını düzeltir ve refleks vagal tonusu artırır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Asemptomatik İnsidental WPW Paterni veya Başarılı Kateter Ablasyonu Geçirmiş Hasta',
      decision: 'proceed',
      decisionLabel: 'ELEKTİF CERRAHİ ERTELENMEZ',
      detail:
        'Asemptomatik hastada elektif cerrahi ertelenmez; ancak pre-eksite AF kuralları ve sempatik koruma uygulanır. Başarılı ablasyon sonrası normal EKG varsa rutin yaklaşım yeterlidir.',
    },
    {
      condition: 'Semptomatik WPW Sendromu (Sık AVRT, Senkop, Belgelenmiş Pre-Eksite AF veya Yüksek Riskli Yolak) — Henüz Ablasyon Yapılmamış (Elektif Cerrahi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · EP / ABLASYON',
      detail:
        'Elektif non-kardiyak cerrahi öncesi kardiyoloji/EP risk sınıflaması ve küratif kateter ablasyonu (> %95 başarı!) planlanmalıdır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Çarpıntı atakları, senkop/presenkop, ailede ani kardiyak ölüm öyküsü, geçirilmiş pre-eksite AF veya kateter ablasyonu ve eşlik eden konjenital kalp hastalığı (**Ebstein anomalisi**, ccTGA, HCM) sorgulanır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: Kısa PR (< 120 ms), delta dalgası varlığı (intermittan vs sürekli), bazal QRS genişliği ve yalancı MI (negatif delta) bulguları kaydedilir.',
        'Serum elektrolitleri (K⁺, Mg²⁺); üfürüm/yapısal kalp şüphesinde TTE (Ebstein/HCM dışlama).',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Stres/anksiyeteyi azaltan preoperatif anksiyoliz (Midazolam) ve derin, pürüzsüz anestezi (Propofol + Remifentanil/Fentanil + Sevofluran veya TIVA) esastır.',
        'Rejyonal anestezi (adrenalinsiz lokal anestezik + yavaş epidural titrasyon!) cerrahi stres yanıtını mükemmel bastırır; hipotansiyonda Efedrin yerine Fenilefrin kullanılır.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (bazal delta dalgasının en net göründüğü derivasyon + DII/V5) ve **semptomatik / ablate edilmemiş WPW’de indüksiyon öncesi multifonksiyon defibrilatör pedlerinin yapıştırılması**!',
      ],
      inductionAndMaintenance: [
        'Laringoskopi sempatik yanıtını yeterli opioid (Fentanil/Remifentanil) + Lidokain/Propofol ile mutlak bastır; Ketamin, Efedrin, Pankuronyum, hızlı Desfluran artışından kaçın.',
        'İntraoperatif dönemde **delta dalgasının kaybolması** (anesteziklerin aksesuar yolu baskılaması) veya **yeniden belirmesi** mümkündür — normal bir elektrofizyolojik bulgudur, MI ile karıştırma!',
      ],
      emergenceAndExtubation: [
        'Derin veya pürüzsüz ekstübasyon (yeterli multimodal analjezi + antiemetik + **Sugammadeks**; Atropin/Neostigmin kombinasyonundan kaçın!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Semptomatik veya intraoperatif taşiaritmi yaşamış WPW hastalarında PACU’da sürekli EKG telemetrisi, ağrı/titreme kontrolü, K⁺/Mg²⁺ normalliği ve kronik antiaritmiklerin devamı sağlanır.',
      ],
    },
  },
  crisisProtocol: {
    title: 'WPW İntraoperatif Akut Taşiaritmi Protokolü (ESC SVT 2019)',
    subtitle: 'Önce Ritim Tipini Ayır: Pre-Eksite AF (“FBI”) vs Antidromik Geniş AVRT vs Ortodromik Dar AVRT',
    triggers: [
      'Yüzeyel anestezi, laringoskopi, cerrahi ağrı, anksiyete (katekolamin artışı)',
      'Ketamin, Efedrin, adrenalinli lokal anestezik, hızlı Desfluran, Atropin/Neostigmin',
      'Hipoksi, hiperkapni, hipokalemi / hipomagnezemi veya SVK teli irritasyonu',
    ],
    recognition: [
      'SENARYO A — PRE-EKSİTE AF (“FBI”): Hızlı (> 180–250/dk), GENİŞ, atımdan atıma değişen, DÜZENSİZ QRS — ani VF riski en yüksek tablo!',
      'SENARYO B — ANTİDROMİK AVRT: Hızlı, DÜZENLİ, GENİŞ QRS (> 120 ms) — VT’den ayırt edilemez!',
      'SENARYO C — ORTODROMİK AVRT: Hızlı, DÜZENLİ, DAR QRS (< 120 ms) — klasik PSVT görünümü.',
    ],
    immediateSteps: [
      '1) %100 O₂ ver, anestezi derinliğini artır, cerrahiyi durdur, SVK teli varsa geri çek ve DEFİBRİLATÖRÜ derhal devreye al!',
      '2) HERHANGİ BİR HEMODİNAMİK İNSTABİLİTE (KB < 90, iskemi, akciğer ödemi) VEYA ŞÜPHE VARSA: İlaçla vakit kaybetmeden **SENKRONİZE KARDİYOVERSİYON (Dar QRS: 50–100 J · Pre-Eksite AF / Geniş QRS: 120–200 J bifazik; nabızsız/VF ise ANINDA DEFİBRİLASYON 200 J!)** uygula!',
      '3) STABİL PRE-EKSİTE AF (“FBI”) VEYA ANTİDROMİK (GENİŞ) AVRT: **ASLA Verapamil, Diltiazem, β-bloker, Digoksin, Adenozin veya IV Amiodaron VERME!** → En güvenli yol elektif **Senkronize Kardiyoversiyon** veya **IV Prokainamid** (10–15 mg/kg, 20–50 mg/dk yavaş infüzyon) / **IV İbutilid** (1 mg 10 dk’da; QTc izle!).',
      '4) STABİL ORTODROMİK (DÜZENLİ DAR QRS) AVRT: Defibrilatör pedleri YAPIŞIKKEN Vagal Manevra → **IV Adenozin** (6 mg → 12 mg hızlı puşe + 20 mL SF flush); Adenozin sonrası hızlı Pre-Eksite AF gelişirse derhal **Senkronize Kardiyoversiyon** uygula!',
      '5) Sinüs ritmine dönünce 12-derivasyon EKG çek, K⁺ (≥ 4,0) & Mg²⁺ (≥ 2,0) düzelt ve post-op kardiyoloji/EP (ablasyon) konsültasyonu planla.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler & Kardiyoversiyon Acil Protokolünü Aç',
  },
  specialFocusBlocks: [
    {
      id: 'wpw-esc-2019-amiodarone-and-ep',
      title: 'Kılavuz Güncellemesi & EP Laboratuvarı İncileri (ESC SVT 2019)',
      badge: 'Kritik Güncelleme',
      tone: 'rose',
      items: [
        'ESC SVT 2019 Kritik Değişikliği — Pre-Eksite AF’de IV Amiodaron YASAK (Sınıf III!): Eski kılavuzlarda tartışmalı biçimde yer alan IV Amiodaron, akut dönemde AV düğümü bloke edip aksesuar yoldan hızlı iletime ve VF’ye yol açabildiği bildirildiği için ESC 2019 kılavuzunda **pre-eksite AF’de Sınıf III (zararlı/kontrendike)** olarak kesinleştirilmiştir!',
        'EP Ablasyon Prosedüründe Anestezi Seçimi: WPW kateter ablasyonu sırasında yüksek konsantrasyon volatil ajanlar (Sevofluran/İzofluran) aksesuar yol iletimini baskılayıp elektrofizyologların haritalama/indüksiyon yapmasını zorlaştırabilir — EP vakalarında **Propofol + Remifentanil TIVA** (ve lokal/sedasyon) sıklıkla ilk tercihtir!',
        'Yalancı MI & Geçici Delta Kaybı: İntraoperatif dönemde derin anestezi/volatillerle delta dalgasının kaybolup ST-T’nin normalleşmesi sık görülür; pre-op EKG’deki negatif inferior/anteroseptal delta dalgalarını geçirilmiş MI sanarak gereksiz koroner inceleme isteme!',
      ],
    },
  ],
  quickChecklist: [
    '12-derivasyon EKG’de WPW triadı (kısa PR < 120 ms, delta dalgası, geniş QRS > 120 ms) doğrulandı; semptomatik/yüksek riskli olguda elektif cerrahi öncesi EP/ablasyon sorgulandı.',
    'Semptomatik / ablate edilmemiş WPW’de indüksiyon öncesi multifonksiyon defibrilatör pedleri yapıştırıldı ve senkronize kardiyoversiyon hazırlandı.',
    'Pre-Eksite AF (“FBI”) için **Verapamil, Diltiazem, β-bloker, Digoksin, Adenozin ve IV Amiodaron YASAĞI** ekip içinde netleştirildi.',
    'Ketamin, Efedrin, Pankuronyum, hızlı Desfluran artışı, adrenalinli LA ve Atropin/Neostigmin’den kaçınıldı; Propofol, Sevofluran, Fenilefrin ve Sugammadeks tercih edildi.',
    'K⁺ ≥ 4,0 mEq/L, Mg²⁺ ≥ 2,0 mg/dL ve derin anestezi/analjezi ile katekolamin pikleri önlendi.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & Kardiyoversiyon Protokolü', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Supraventriküler Taşikardi (SVT / AVNRT · AVRT)', href: '#arac=comorbidities&sub=supraventricular-tachycardia', badge: 'Komorbidite' },
    { label: 'Ebstein Anomalisi (%10–25 Aksesuar Yolak / WPW!)', href: '#arac=comorbidities&sub=ebstein-anomaly', badge: 'Komorbidite' },
    { label: 'Büyük Arterlerin Transpozisyonu (ccTGA & WPW İlişkisi)', href: '#arac=comorbidities&sub=transposition-of-great-arteries', badge: 'Komorbidite' },
    { label: 'Prematüre Atriyal Kontraksiyonlar (AVRT/AF Tetikleyicisi)', href: '#arac=comorbidities&sub=premature-atrial-contractions', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Brugada J, Katritsis DG, Arbelo E, et al. 2019 ESC Guidelines for the management of patients with supraventricular tachycardia. Eur Heart J. 2020;41(5):655–720.',
      note: 'WPW risk sınıflaması (SPERRI ≤ 250 ms), ortodromik/antidromik AVRT yönetimi ve pre-eksite AF’de AV blokerler ile IV Amiodaron’un Sınıf III (kontrendike) sınıflandırılması.',
    },
    {
      type: 'guideline',
      citation:
        'Page RL, Joglar JA, Caldwell MA, et al. 2015 ACC/AHA/HRS Guideline for the Management of Adult Patients With Supraventricular Tachycardia. Circulation. 2016;133(14):e506–e574.',
      note: 'Pre-eksite AF’de senkronize kardiyoversiyon ve IV İbutilid/Prokainamid protokolü ile kateter ablasyon endikasyonları.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease. 8th ed. Philadelphia: Elsevier; 2022. Chapter 4: Abnormalities of Cardiac Conduction and Cardiac Rhythm.',
      note: 'WPW sendromunda anestezik ajanların aksesuar yolak refrakter periyoduna etkileri, Fenilefrin/Sugammadeks seçimi ve perioperatif sempatik koruma.',
    },
  ],
};
