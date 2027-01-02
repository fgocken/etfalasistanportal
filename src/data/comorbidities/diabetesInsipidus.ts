import { ComorbidityDefinition } from '../../types/comorbidities';

export const diabetesInsipidus: ComorbidityDefinition = {
  id: 'diabetes-insipidus',
  name: 'Diabetes İnsipidus — AVP Eksikliği (Santral DI) & AVP Direnci (Nefrojenik DI) (Poliüri · Hipernatremi · DDAVP Doz Tuzağı & Serbest Su Yönetimi)',
  englishName: 'Diabetes Insipidus — Arginine Vasopressin Deficiency (AVP-D) & Resistance (AVP-R)',
  shortCode: 'Diabetes İnsipidus',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['renal_elektrolit', 'norolojik_noromuskuler'],
  aliases: [
    'Diabetes Insipidus',
    'Diabetes İnsipidus',
    'Santral Diabetes İnsipidus',
    'Nefrojenik Diabetes İnsipidus',
    'AVP Eksikliği',
    'AVP-D',
    'AVP Direnci',
    'AVP-R',
    'Desmopressin',
    'DDAVP',
    'Vazopressin',
    'Poliüri',
    'Lityum Nefrojenik DI',
    'Gebelik DI',
    'Adipsik DI',
  ],
  tags: [
    {
      label: 'NPO / Sedasyon = Susama Kaybı → Saatler İçinde Ağır Hipernatremi (> 160)! DDAVP & Serbest Suyu ASLA Atlatma!',
      tone: 'rose',
    },
    {
      label: 'IV DDAVP Doz Tuzağı: 0,5–2 µg IV/SC (Kanama Dozu 0,3 µg/kg ✕!) · Sabit Saat Yerine “Kaçak Poliüri”ye Göre Tekrarla!',
      tone: 'amber',
    },
    {
      label: 'Nefrojenik DI (Lityum · ↑Ca²⁺ · ↓K⁺) DDAVP’ye Yanıtsızdır · Tek Başına %0,9 NaCl Hipernatremiyi KÖTÜLEŞTİRİR!',
      tone: 'indigo',
    },
    {
      label: 'Önce Mannitol/Glukozüriyi Dışla · Hidrokortizon Başlamak Gizli DI’yi AÇIĞA ÇIKARIR! · Kronikte ↓Na⁺ ≤ 8–10 mEq/L/24 sa!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'AVP-D/AVP-R Joint Consensus (Arima JCEM 2022) · ESE/SfE DI Safety · SNACC · Stoelting’s 8e',
  summary:
    'Arjinin vazopressin (ADH) eksikliğine (Santral DI / AVP-D: hipofiz/nöroşirürji cerrahisi, TBI, beyin ölümü, apopleksi) veya renal V2/akuaporin-2 direncine (Nefrojenik DI / AVP-R: kronik Lityum, hiperkalsemi, hipokalemi, obstrüktif üropati) bağlı Diabetes İnsipidus; masif dilüe poliüriyle (> 250–300 mL/sa, dansite < 1,005) hızla ağır hipernatremi ve hipovolemik şoka yol açar. Perioperatif güvenlik; Diabetes Mellitus ile karıştırmamaya, NPO sırasında DDAVP ve serbest su açığını planlamaya, akut santral DI’de küçük titre IV/SC DDAVP (0,5–2 µg — veya şokta/beyin ölümünde sürekli IV Vazopressin) kullanmaya, nefrojenik DI’de hipotonik sıvı replasmanına (%0,9 NaCl tuzağından kaçın!) ve kronik hipernatremide beyin ödemini önlemek için ≤ 8–10 mEq/L/24 sa düşüş hızına uymaya dayanır.',
  redFlagBanner: {
    title: 'Diabetes İnsipidus (AVP-D / AVP-R) Hastasında 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) NPO / anestezi altında susama refleksi kaybolur — DDAVP ve serbest suyun unutulması saatler içinde ölümcül hipernatremi yapar: Uyanık hasta günde 5–10 L su içerek Na⁺’unu normal tutar; ancak ameliyat için aç bırakıldığında veya entübe/adipsik olduğunda serum Na⁺ saatler içinde > 160–170 mEq/L’ye fırlayıp beyin büzüşmesi, subdural/intrakraniyal kanama ve şoka yol açar (Diabetes Mellitus ile karışmaması için uluslararası kılavuzlar AVP-D / AVP-R adını kullanır)! 2) IV DDAVP doz ve zamanlama tuzağı (0,3 µg/kg kanama dozu KESİN YASAK!): Parenteral IV/SC Desmopressin intranazal dozun ~10 katı, oral dozun ~100 katı etkilidir — akut santral DI dozu yalnızca 0,5–2 µg IV/SC’dir! Kanama/vWH dozu (0,3 µg/kg = ~20 µg!) verilirse veya akut post-op DI’de sabit saatte tekrarlanırsa trifazik SIADH fazına girildiğinde ağır su zehirlenmesi/hiponatremik nöbet gelişir (tekrar dozu ancak “kaçak poliüri” > 200–250 mL/sa ve dansite < 1,005 geri dönünce ver!). 3) Nefrojenik DI (Lityum / ↑Ca²⁺ / ↓K⁺) DDAVP’ye yanıtsızdır ve saf %0,9 NaCl hipernatremiyi KÖTÜLEŞTİRİR: Nefrojenik DI’de böbrek 20–40 mEq/L Na⁺ içeren çok dilüe idrar çıkarırken 154 mEq/L Na⁺ içeren %0,9 NaCl vermek net sodyum birikimiyle serum Na⁺’u daha da yükseltir! Şok/kanama için ayrı hattan izotonik kristaloid, serbest su kaybı için ise ayrı hattan hipotonik sıvı (%5 Dekstroz veya %0,45 NaCl — saatlik KŞ takibiyle!) kullan! 4) Önce ozmotik diürezi dışla ve “Hidrokortizon Maskesini” bil: Poliüri her zaman DI değildir — tanı koymadan önce Mannitol, hiperglisemi/glukozüri (> 250 mg/dL) ve aşırı sıvı yükünü dışla (gerçek DI’de idrar dansitesi < 1,005 ve idrar Osm < 200–300!). Tersine, panhipopitüitarizmde kortizol eksikliği serbest su atımını bozarak DI’yi maskeler; ameliyatta IV Hidrokortizon başlandıktan birkaç saat sonra ani masif santral DI ortaya çıkabilir! 5) Akut vs Kronik hipernatremi düzeltme hızı (beyin ödemi riski!): Ameliyat sırasında yeni başlayan akut DI hipernatremisi (< 24–48 sa) hızla (1–2 mEq/L/sa) düzeltilebilir; ancak > 48 saatlik kronik hipernatremide (adipsik/tedavisiz DI) serum Na⁺ düşüşü 24 saatte EN FAZLA 8–10 mEq/L ile sınırlandırılır (daha hızlı düşüş ölümcül beyin ödemi ve herniasyon yapar!).',
  },
  cockpitHighlights: [
    {
      label: 'Tanı & Ayırıcı Tuzak',
      value: '> 250 mL/sa · SG < 1,005',
      detail: 'Ardışık ≥ 2 sa dilüe poliüri + ↑Na⁺ (> 145)! Önce Mannitol/glukozüriyi dışla · Hidrokortizon gizli DI’yi açığa çıkarır!',
      tone: 'rose',
    },
    {
      label: 'Santral DI: DDAVP vs AVP',
      value: '0,5–2 µg IV/SC · Kaçak Bekle',
      detail: 'IV DDAVP = 0,5–2 µg (kanama dozu 0,3 µg/kg ✕!) · Sabit saat ✕! Şok/beyin ölümünde sürekli IV Vazopressin (0,5–2 Ü/sa)!',
      tone: 'amber',
    },
    {
      label: 'Nefrojenik DI & Sıvı Kuralı',
      value: '%5 Dekstroz / %0,45 NaCl',
      detail: 'Lityum/↑Ca²⁺/↓K⁺ NDI’si DDAVP’ye dirençlidir! Saf %0,9 NaCl ↑Na⁺’u artırır — volüm ve serbest su hatlarını ayır!',
      tone: 'indigo',
    },
    {
      label: 'Güvenli ↓Na⁺ Hızı & KŞ',
      value: 'Kronik ≤ 8–10 mEq/L/24 sa',
      detail: '2–4 sa Na⁺ + saatlik KŞ (%5 Dekstroz hiperglisemi/ozmotik diürez!) + post-TSS 5–10. gün gecikmiş SIADH takibi!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Santral DI (AVP-D) vs Nefrojenik DI (AVP-R) vs Gebelik DI: Santral DI (AVP-D), hipotalamus supraoptik/paraventriküler çekirdeklerinde AVP sentezinin veya arka hipofizden salımının kaybıdır (transsfenoidal/kraniyofarenjiyoma cerrahisi, ağır TBI, SAK, beyin ölümü [%50–80!], apopleksi, ICI hipofiziti). Nefrojenik DI (AVP-R), böbrek toplayıcı kanalındaki V2 reseptörlerinin ve akuaporin-2 su kanallarının AVP’ye direncidir (en sık kronik Lityum [%20–40!], hiperkalsemi, hipokalemi, post-obstrüktif diürez, orak hücreli anemi, Amfoterisin B/Foskarnet ve nadiren uzun süreli yüksek MAC Sevofluran maruziyeti!). Gebelik DI’si 3. trimesterde plasental vazopresinazın endojen AVP’yi yıkmasıyla oluşur ve vazopresinaza dirençli DDAVP’ye mükemmel yanıt verir.',
    'Adipsik DI & Hidrokortizon Maskeleme Mekaniği: Hipotalamus osmoreseptörlerinin de hasarlandığı hastalarda (kraniyofarenjiyoma, anterior komünikan arter anevrizması) susama hissi tamamen kaybolur (adipsik DI) — bu hastalar en ağır kronik/tekrarlayan hipernatremi (Na⁺ > 165) ve tromboemboli riskini taşır. Eşlik eden ACTH/kortizol eksikliğinde ise kortizol yokluğu serbest su klirensini kısıtladığından santral DI maskelenir; stres doz IV Hidrokortizon verilir verilmez saatler içinde ani poliürik DI patlak verir.',
    'Neden %0,9 NaCl Hipernatremiyi Kötüleştirir? DI hastasının böbrekleri serbest suyu tutamayıp 50–150 mOsm/kg (Na⁺ + K⁺ ≈ 20–50 mEq/L) dilüe idrar üretir. Bu kaybı 154 mEq/L Na⁺ (308 mOsm/kg) içeren %0,9 NaCl ile yerine koyduğunuzda her litrede böbrek suyu atıp sodyumu geride bırakır ve hipernatremi derinleşir (“tuzsuz su kaybına tuzlu su verme hatası”!). Dolayısıyla hemodinamik şok/kanama için izotonik sıvı ayrı tutulurken, idrar kaynaklı serbest su kaybı hipotonik sıvıyla (%5 Dekstroz veya %0,45 NaCl) karşılanmalıdır.',
    'DDAVP (V2 Selektif) vs Arjinin Vazopressin (V1a + V2): DDAVP saf V2 agonistidir, vazokonstriksiyon yapmaz ve etkisi 8–24 saat sürer — elektif/stabil santral DI’de idealdir ancak hızlı değişen nöroşirürji/SIADH fazında uzun etki süresi hiponatremi riski taşır. Sürekli IV Arjinin Vazopressin infüzyonu (0,5–2 Ü/sa) ise 10–20 dakikalık kısa yarı ömrüyle hem anlık titre edilebilir hem V1a üzerinden vazoplejik şoku (beyin ölümlü organ donörü, ağır TBI şoku) eş zamanlı düzeltir.',
  ],
  severityClassification: {
    title: 'Diabetes İnsipidus Klinik Alt Tipleri ve Perioperatif Yönetim Matrisi',
    rows: [
      {
        stage: 'Tip 1 — Kronik Stabil Santral DI (AVP-D · Oral/Nazal DDAVP Kullanan · Elektif Cerrahi)',
        criteria:
          'Bilinen santral DI, bazal Na⁺ 135–145 mEq/L, susama duyusu sağlam, kısa/orta NPO süresi.',
        anestheticImplication:
          'SABAH DDAVP DOZUNU ATLATMA (veya kısa vakada oral/nazal devam; uzun/majör NPO’da 0,5–1 µg IV/SC’ye geç)! 2–4 sa Na⁺ + saatlik idrar/dansite + serbest su dengesi!',
      },
      {
        stage: 'Tip 2 — Akut Nöroşirürji / TBI / Beyin Ölümü Santral DI (Yeni Başlangıçlı Poliüri)',
        criteria:
          'İdrar > 250–300 mL/sa × 2 sa, idrar SG < 1,005 (Osm < 200), yükselen Na⁺ > 145 mEq/L; Mannitol/glukozüri dışlanmış.',
        anestheticImplication:
          'KAÇAK POLİÜRİ PROTOKOLÜ: 0,5–2 µg IV/SC DDAVP (sabit saat ✕ — tekrar için poliüri dönüşünü bekle!) veya şok/donörde sürekli IV Vazopressin (0,5–2 Ü/sa) + %5 Dekstroz/%0,45 NaCl!',
      },
      {
        stage: 'Tip 3 — Nefrojenik DI (AVP-R: Lityum · Hiperkalsemi · Hipokalemi · Post-Obstrüktif)',
        criteria:
          'DDAVP’ye yanıtsız dilüe poliüri; sıklıkla Lityum toksisitesi, ↑Ca²⁺ veya ↓K⁺ eşlik eder.',
        anestheticImplication:
          'SERBEST SU REPLASMANI (%5 Dekstroz / %0,45 NaCl — saatlik KŞ izle!) + ALTTA YATAN NEDENİ DÜZELT (↑Ca²⁺/↓K⁺; Lityumda NMB uzaması & EKG)! Saf %0,9 NaCl ile serbest su karşılama ✕!',
      },
      {
        stage: 'Tip 4 — Ağır Hipernatremik / Adipsik DI (Na⁺ > 155–160 mEq/L · Konfüzyon / Şok / Nöbet)',
        criteria:
          'Belirgin hiperozmolarite, intravasküler dehidratasyon, bilinç değişikliği veya > 48 saatlik kronik hipernatremi.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! Önce şok varsa %0,9 NaCl, ardından kronikte ↓Na⁺ ≤ 8–10 mEq/L/24 sa hızla serbest su açığı + (santralde) düşük doz IV DDAVP ile stabilize et!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Ameliyat Öncesi DI Tipini ve Susama Durumunu Belirle; Bilinen Santral DI’de DDAVP’yi Kesinlikle Atlatma',
      content:
        'Diabetes İnsipidus’u Diabetes Mellitus ile karıştırmamak için dosyada ve zaman aşımında (time-out) “AVP Eksikliği / DDAVP Bağımlı” olarak açıkça işaretle! Günün ilk vakası olarak al (uzamış NPO önlenir!). Stabil santral DI hastasında oral/nazal DDAVP’nin atlanması ve serbest su kısıtlaması hızla Na⁺ > 155–160 yapar; uzun NPO veya majör cerrahide oral/nazal yerine parenteral 0,5–1 µg IV/SC DDAVP planlanır ve her 2–4 saatte bir serum Na⁺ ölçülür.',
    },
    {
      number: 2,
      title: 'İntraoperatif Poliüride Önce Ozmotik Nedenleri Dışla, Ardından Akut Santral DI’de Küçük Titre IV DDAVP Kullan',
      content:
        'Ameliyathanede idrar çıkışı > 250–300 mL/sa olduğunda refleksle DDAVP VERME — önce Mannitol, hiperglisemi (KŞ > 250!), kontrast veya aşırı kristaloid yükünü dışla ve idrar dansitesini (< 1,005!) + serum Na⁺’u (> 145!) doğrula! Gerçek akut santral DI’de 0,5–2 µg IV/SC DDAVP (asla 0,3 µg/kg kanama dozu değil!) verilir ve yeni doz yalnızca idrar çıkışı yeniden yükselip dilüe olunca uygulanır; vazoplejik şok/beyin ölümünde sürekli IV Vazopressin infüzyonu (0,5–2 Ü/sa) tercih edilir.',
    },
    {
      number: 3,
      title: 'Volüm Resüsitasyonu ile Serbest Su Replasmanını İki Ayrı Strateji Olarak Yönet (Saf %0,9 NaCl Tuzağı!)',
      content:
        'Hemodinamik hipotansiyon veya kanama her zaman izotonik sıvılarla (%0,9 NaCl / dengeli kristaloid / kan) düzeltilir. Ancak dilüe poliüri kaynaklı serbest su kaybı (özellikle DDAVP’ye yanıtsız nefrojenik DI’de!) yalnızca %0,9 NaCl ile karşılanırsa serum Na⁺ daha da yükselir — idrarın serbest su bileşenini ayrı hattan %5 Dekstroz veya %0,45 NaCl ile yerine koy, hızlı %5 Dekstroz infüzyonunda hiperglisemi/glukozüri (ozmotik diürez!) gelişmemesi için saatlik KŞ izle!',
    },
    {
      number: 4,
      title: 'Kronik Hipernatremide ≤ 8–10 mEq/L/24 sa Sınırına Uy ve Hidrokortizon / Lityum / Sevofluran Tuzaklarını Gözet',
      content:
        'Akut DI (< 24–48 sa) hızlı düzeltilebilir; fakat > 48 saatlik kronik hipernatremide Na⁺’un 24 saatte > 8–10 mEq/L düşürülmesi ölümcül beyin ödemi yapar! Panhypopitüitarizm hastasında IV Hidrokortizon başladıktan sonra gizli santral DI’nin aniden açığa çıkabileceğini unutma. Lityum ilişkili nefrojenik DI’de lityum toksisitesi (EKG T/QT, bradikardi, NDNMB uzaması → TOF ≥ 0,95, NSAİİ ✕!) taranır; çok uzun cerrahilerde Sevofluran’ın nadir geçici nefrojenik DI yapabileceği akılda tutulur.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Serum Sodyum (Na⁺) & Düzeltme Hızı',
      direction: 'stable',
      target: 'Hedef Na⁺ 135–145 mEq/L · Kronik > 48 sa: ↓Na⁺ ≤ 8–10 mEq/L / 24 sa (2–4 Sa Kontrol!)',
      rationale:
        'Aşırı yükselme intrakraniyal kanama/şok, kronik hipernatreminin hızlı düşürülmesi ise beyin ödemi ve herniasyon yapar.',
    },
    {
      parameter: 'Saatlik İdrar Çıkışı, İdrar Dansitesi & Kan Şekeri',
      direction: 'stable',
      target: 'İdrar 0,5–2 mL/kg/sa · Dansite 1,005–1,020 · KŞ 100–180 mg/dL (%5 Dekstroz Takibi!)',
      rationale:
        'İdrar dansitesi < 1,005 gerçek serbest su kaybını ozmotik diürezden (glukozüri/Mannitol) ayırır; %5 Dekstroz KŞ’yi yükseltebilir.',
    },
    {
      parameter: 'İntravasküler Volüm & Kan Basıncı',
      direction: 'stable',
      target: 'OAB ≥ 65–75 mmHg (Nöroşirürji/TBI’da CPP ≥ 60–70) · Övolemi (Aşırı Su + DDAVP = Hiponatremi ✕!)',
      rationale:
        'Hem hipovolemik şok hem de DDAVP sonrası aşırı hipotonik sıvı verilmesine bağlı iyatrojenik hiponatremi eşit derecede tehlikelidir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Santral DI’de Kanama Dozu DDAVP (0,3 µg/kg) veya Sabit Saatlik Kontrolsüz DDAVP + Aşırı Hipotonik Sıvı',
        detail:
          'Yüksek veya sabit aralıklı DDAVP, serbest su atımını 24–48 saat kilitleyerek (özellikle post-TSS SIADH fazında!) şiddetli iyatrojenik hiponatremi ve beyin ödemi/nöbet oluşturur.',
        alternative: '0,5–2 µg IV/SC DDAVP; yeni dozu yalnızca kaçak poliüri (> 200–250 mL/sa, SG < 1,005) dönünce ver veya sürekli IV Vazopressin titre et.',
      },
      {
        agent: 'Nefrojenik DI’de Serbest Su Kaybını Yalnızca %0,9 NaCl ile Karşılamak & Lityum Hastasında NSAİİ’ler',
        detail:
          '%0,9 NaCl (154 mEq/L Na⁺) dilüe idrara karşın net tuz yükleyerek hipernatremiyi kötüleştirir; NSAİİ’ler Lityum klirensini düşürüp akut lityum toksisitesi ve ABH yapar.',
        alternative: 'Ayrı hattan %5 Dekstroz / %0,45 NaCl ile serbest su değişimi; analjezide Parasetamol/rejyonal bloklar.',
      },
      {
        agent: 'Kronik Hipernatremide (> 48 sa) Agresif Hızlı Na⁺ Düşürme (> 10 mEq/L / 24 sa)',
        detail:
          'Beyin hücrelerinin biriktirdiği idiyojenik ozmoller nedeniyle hızlı ozmolarite düşüşü ölümcül serebral ödem tetikler.',
        alternative: '2–4 saatlik seri Na⁺ takibiyle ≤ 0,5 mEq/L/sa (≤ 8–10 mEq/L/24 sa) kontrollü düşüş.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Hızlı %5 Dekstroz İnfüzyonu (Hiperglisemi → Ozmotik Diürez!) & Uzun Süreli Sevofluran',
        detail:
          'Saatte > 250–300 mL %5 Dekstroz (> 12,5–15 g glukoz/sa) hiperglisemi ve glukozüriyle poliüriyi yapay olarak körükler! Uzun süreli yüksek MAC Sevofluran nadiren geçici nefrojenik DI bildirilmiştir.',
        alternative: 'Saatlik KŞ izle (gerekirse %0,45 NaCl / %2,5 Dekstroz veya düşük doz insülin kullan); uzun nöroşirürjide Propofol TIVA avantajlıdır.',
      },
      {
        agent: 'Lityum İlişkili Nefrojenik DI’de Kas Gevşeticiler (NDNMB & Süksinilkolin) & Hipernatremide MAC Artışı',
        detail:
          'Lityum nöromusküler bloğu uzatır (TOF ≥ 0,95 şart!) ve EKG/aritmi riski taşır; ağır hipernatremi teorik olarak volatil MAC gereksinimini hafif artırırken derin dehidratasyon indüksiyon hipotansiyonu yapar.',
        alternative: 'Küçük titre Roküronyum/Sugammadeks + kantitatif TOF ≥ 0,95 ve pre-op Lityum düzeyi/EKG kontrolü.',
      },
    ],
    preferred: [
      {
        agent: 'Santral DI’de 0,5–2 µg IV/SC DDAVP (Stabil) veya Sürekli IV Vazopressin 0,5–2 Ü/sa (Şok / Donör / Labil)',
        detail:
          'Kısa yarı ömürlü IV Vazopressin infüzyonu hem V1a vazopresör hem V2 antidiüretik etkiyi dakikalar içinde titre etmeyi sağlar.',
      },
      {
        agent: 'Propofol + Remifentanil TIVA + İki Ayrı Sıvı Hattı (Volüm İçin İzotonik · Serbest Su İçin %5 Dekstroz/%0,45 NaCl)',
        detail:
          'Sevofluran kaynaklı AQP2 etkisinden kaçınır, hızlı nörolojik değerlendirme ve hassas su-sodyum titrasyonu sunar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Desmopressin (DDAVP — Oral Tablet, Sublingual Melt veya İntranazal Sprey)',
        action: 'individualize',
        actionLabel: 'ASLA Nedensiz Kesme! Kısa Vakada Sabah Dozunu Al · Majör/NPO Vakada IV/SC (0,5–1 µg) veya Seri Na⁺ Köprüsü!',
        timing: 'Parenteral IV/SC doz intranazalin ~1/10’u, oralın ~1/100’üdür (tipik 0,5–2 µg IV/SC)!',
        rationale:
          'NPO sırasında DDAVP’nin unutulması saatler içinde ağır hipernatremi yapar; aşırı doz ise hiponatremiye yol açar.',
      },
      {
        drugClass: 'Lityum, Amilorid & Tiyazid Diüretikler (Nefrojenik DI)',
        action: 'individualize',
        actionLabel: 'Lityum (Psikiyatriyle Bireyselleştir · Toksisite/EKG/K⁺ Kontrol!) · Tiyazid/Amilorid Elektrolitlere Göre Yönet',
        timing: 'Ameliyat öncesi serum Lityum düzeyi, Na⁺, K⁺, kreatinin ve EKG kontrol edilir; NSAİİ kesinlikle verilmez',
        rationale:
          'Lityum NMB’yi uzatır ve dehidratasyonda hızla toksik düzeye çıkar.',
      },
      {
        drugClass: 'Eşlik Eden HPA Steroidleri (Panhipopitüitarizm / Transsfenoidal Cerrahi)',
        action: 'stress_dose',
        actionLabel: '100 mg IV Hidrokortizon Uygula ve Sonrasında Gizli Santral DI Açığa Çıkışı İçin Saatlik İdrar İzle!',
        timing: 'Hidrokortizon başlandıktan sonraki 2–12 saatte ani poliüri gelişimine hazır ol',
        rationale:
          'Kortizol replasmanı serbest su klirensini normale döndürerek altta yatan santral DI’yi görünür kılar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Ağır Kontrolsüz Hipernatremi (Na⁺ > 150–155 mEq/L), Bilinç Değişikliği, Nöbet, Belirgin Hipovolemi/Şok veya Akut Lityum Toksisitesi (> 1,5 mEq/L)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce Güvenli Hızda (≤ 8–10 mEq/L/24 sa) Su/Na⁺ & DDAVP Stabilizasyonu',
      detail:
        'Ağır hipernatremi yüksek perioperatif mortalite, intrakraniyal kanama ve kardiyak instabilite riski taşır.',
    },
    {
      condition: 'Optimize Santral veya Nefrojenik DI (Na⁺ 135–145 mEq/L, Övolemik, İdrar/Na⁺ İzlem & DDAVP/Hipotonik Sıvı Planı Hazır)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Günün İlk Vakası · 2–4 Sa Na⁺ · Ayrı Serbest Su Hattı)',
      detail:
        'Doğru sıvı ayrımı, dikkatli DDAVP titrasyonu ve seri sodyum/glukoz takibiyle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'DI Tipi, Susama Duyusu & İlaç Taraması: Santral (AVP-D: hipofiz/TBI/apopleksi) vs Nefrojenik (AVP-R: Lityum, ↑Ca²⁺, ↓K⁺, üropati) vs Gebelik DI ayırt edilir. Günlük su alımı/idrar miktarı, adipsi (susama yokluğu!), DDAVP formu/dozu, eşlik eden panhipopitüitarizm (kortizol/T4!) ve dehidratasyon/ortostaz bulguları değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Serum Na⁺, K⁺, Ca²⁺ (iCa²⁺!), Mg²⁺, glukoz, üre/kreatinin, serum ozmolaritesi, idrar dansitesi (< 1,005!), idrar ozmolaritesi ve idrar Na⁺/glukoz. Lityum alanlarda serum Lityum düzeyi + 12-derivasyon EKG; hipofiz hastasında sabah kortizol ve serbest T4 incelenir.',
      ],
      optimizationAndConsults: [
        'Vaka günün ilk sırasına alınır (açlık süresini kısalt!). Ameliyat öncesi Na⁺ 135–145 mEq/L aralığına getirilir; endokrinoloji/nöroşirürji ile perioperatif DDAVP geçiş şeması (oral/nazal → IV/SC 0,5–1 µg veya kaçak poliüri protokolü) netleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Propofol + Remifentanil TIVA (veya Kısa Vakada Dengeli Anestezi): Uzun nöroşirürji ve nefrojenik DI hastalarında TIVA, hem hızlı nörolojik/susama değerlendirmesi sağlar hem Sevofluran’ın nadir AQP2/nefrojenik DI etkisinden kaçınır.',
      ],
      monitoringAndAccess: [
        'İki Ayrı IV Hat (1. Hat: İzotonik Volüm/İlaçlar · 2. Hat: Serbest Su Hipotonik İnfüzyonu), Majör veya Labil DI Vakasında İnvaziv Arteriyel Kateter (1–2 saatlik kan gazı Na⁺, K⁺, KŞ!), Foley Sonda (Saatlik İdrar Çıkışı + İdrar Dansitesi!) ve Kantitatif TOF.',
      ],
      airwayManagement: [
        'Standart Hava Yolu (Hipofiz/TSS Vakasında Akromegali/Boğaz Tamponu Kuralları!): DI’ye özgü anatomik zor hava yolu beklenmez; ancak hipofiz/kraniyofarenjiyoma eşlikçiliğinde ilgili nöroşirürji hava yolu kuralları uygulanır.',
      ],
      inductionAndMaintenance: [
        'Saatlik İdrar + 2 Saatlik Na⁺/KŞ Döngüsü: İdrar çıkışı > 250–300 mL/sa (ardışık 2 sa) + dansite < 1,005 + yükselen Na⁺ varsa (Mannitol/KŞ > 250 dışlandıktan sonra!) santral DI’de 0,5–1 µg IV DDAVP (veya şok/donörde 0,5–2 Ü/sa IV Vazopressin) başlanır; nefrojenik DI’de ise idrar kaybı saatlik %5 Dekstroz / %0,45 NaCl ile karşılanır.',
      ],
      ventilationFluidPosition: [
        'Volüm ≠ Serbest Su Ayrımı & KŞ Kontrolü: Cerrahi kanama ve üçüncü boşluk kaybı izotonik kristaloidle; dilüe idrar kaybı ise %5 Dekstroz veya %0,45 NaCl ile yerine konur. %5 Dekstroz hızı > 250 mL/sa olduğunda glukozüri/hiperglisemiyi önlemek için %0,45 NaCl veya %2,5 Dekstroz + düşük doz insülin tercih edilir.',
      ],
      emergenceAndExtubation: [
        'Hızlı Nörolojik Değerlendirme & Erken Susama/Oral Su Dönüşü: Hasta tam uyanık ve bilinçli (susama duyusu değerlendirilebilir!) şekilde ekstübe edilir; Lityum kullanan nefrojenik DI hastasında uzamış NMB’ye karşı kantitatif TOF ≥ 0,95 (Sugammadeks!) doğrulanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        '24–48 Saatlik Sıkı Sıvı Dengesi (Aldığı–Çıkardığı), Saatlik İdrar/Dansite & 2–4 Saatlik Serum Na⁺: PACU/HDU/YBÜ’de serbest suya (uyanık ve susaması sağlamsa ağızdan su!) erişim sağlanır. Akut post-TSS santral DI’de yeni DDAVP dozu mutlaka poliüri dönüşüyle verilir; 5–10. günlerde gecikmiş SIADH hiponatremisi yönünden Na⁺ takibi planlanır.',
      ],
      analgesiaStrategy: [
        'Bilinç ve Susama Refleksini Koruyan Analjezi: Ağır sedasyon susama yanıtını köreltip gizli hipernatremi yaptığından Parasetamol, rejyonal bloklar ve düşük titre kısa etkili opioidler kullanılır (Lityum ilişkili NDI’de NSAİİ kesin yasak!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Bazal DDAVP Rejimine Güvenli Geçiş & İyatrojenik Hiponatremi Taraması: Hasta ağızdan tam alıma geçip Na⁺ 135–145 mEq/L bandında stabilize olunca endokrinolojiyle bazal oral/nazal DDAVP rejimine dönülür. DDAVP verildikten sonra idrar çıkışı < 30–50 mL/sa olup Na⁺ düşmeye başlarsa tüm hipotonik sıvılar derhal kesilip sıvı kısıtlamasına geçilir!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'diabetes-insipidus-pearls',
      title: 'Diabetes İnsipidusta 4 Kritik Ameliyathane & YBÜ İncisi',
      badge: 'Endokrin & Nöro-YBÜ',
      tone: 'indigo',
      items: [
        '1. “DM değil, AVP-D (DI)!” — Hayat Kurtaran İsim Değişikliği: Hastanelerde Diabetes İnsipidus’un Diabetes Mellitus sanılıp DDAVP’nin unutulması önlenebilir ölümlere yol açtığı için 2022–2024 uluslararası konsensüsü AVP Eksikliği (AVP-D) ve AVP Direnci (AVP-R) terimlerini standartlaştırmıştır.',
        '2. 0,5–2 µg vs 0,3 µg/kg DDAVP Farkı (10–20 Kat Doz Hatası!): Desmopressin’in kanama/vWH dozu 0,3 µg/kg (~20 µg IV) iken, akut santral DI dozu yalnızca 0,5–2 µg IV/SC’dir! Yanlışlıkla kanama dozunu vermek hastayı 24–48 saat anürik-antidiüretik kilitleyip ağır hiponatremik nöbete sokar.',
        '3. Gizli DI’yi Açığa Çıkaran Hidrokortizon Etkisi: Hipofiz yetmezlikli bir hastada ameliyat öncesi idrar normal görünürken, indüksiyonda 100 mg IV Hidrokortizon verildikten 4–6 saat sonra aniden saatte 500 mL dilüe idrar başlayabilir — bu, kortizolün serbest su atımını serbest bırakmasıyla gizli santral DI’nin maskesinin düşmesidir!',
        '4. Beyin Ölümlü Organ Donöründe Vazopressin Üstünlüğü: Beyin ölümünde santral DI (%50–80) ve vazoplejik şok birlikte bulunur — sürekli düşük doz IV Arjinin Vazopressin infüzyonu (0,5–2 Ü/sa) hem diürezi/Na⁺’u (< 150–155: karaciğer greft sağkalımı için kritik!) hem OAB’yi tek ajanla dengeler!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Masif Poliürik Hipernatremik Kriz (Na⁺ > 155–160) veya DDAVP Sonrası İyatrojenik Akut Hiponatremi / Nöbet',
    subtitle: 'Akut Santral DI’de 0,5–2 µg IV DDAVP (veya IV Vazopressin) + Hipotonik Su · Kronikte ↓Na⁺ ≤ 8–10 mEq/L/24 sa!',
    triggers: [
      'NPO / transsfenoidal cerrahi / ağır TBI / beyin ölümünde kontrolsüz dilüe poliüri (> 300–600 mL/sa, SG < 1,005) ve %0,9 NaCl ile yanlış sıvı replasmanı',
      'Sabit saatlik veya aşırı doz DDAVP (ya da post-TSS SIADH fazı) + devam eden hipotonik sıvı sonucu ani hiponatremi (< 125 mEq/L) ve nöbet',
    ],
    recognition: [
      'HİPERNATREMİK DI KRİZİ: Saatlik 300–800+ mL berrak su gibi idrar (dansite < 1,005), hızla yükselen Na⁺ (> 150–160), taşikardi, hipotansiyon, ajitasyon/koma (Mannitol/KŞ > 250 dışlanmış!).',
      'DDAVP SU ZEHİRLENMESİ / HİPONATREMİ: DDAVP sonrası aniden azalan konsantre idrar, düşen Na⁺ (< 125–128), baş ağrısı, bulantı, konfüzyon veya jeneralize nöbet!',
    ],
    immediateSteps: [
      '1. POLİÜRİYİ DOĞRULA & ŞOKU DÜZELT: Kan gazı Na⁺, KŞ (glukozüri dışla!) ve idrar dansitesi (< 1,005!) al; hipotansiyon/şok varsa önce %0,9 NaCl/dengeli kristaloidle OAB ≥ 65–70 mmHg sağla (şok düzelince serbest su için %0,9 NaCl’ye devam etme!).',
      '2. SANTRAL DI (AVP-D) HORMONE KURTARMA: Akut santral DI’de derhal 0,5–2 µg IV/SC DDAVP ver (şok/beyin ölümünde sürekli IV Vazopressin 0,5–2 Ü/sa başlat!). Gebelik DI’si de DDAVP’ye yanıt verir; nefrojenik DI’de ise DDAVP yerine serbest su + etiyoloji (↑Ca²⁺/↓K⁺) tedavisine odaklan.',
      '3. KONTROLLÜ SERBEST SU REPLASMANI: Ayrı hattan %5 Dekstroz veya %0,45 NaCl ile serbest su açığını kapat — akut başlangıçta (< 24–48 sa) 1–2 mEq/L/sa düşüş güvenlidir; kronik (> 48 sa) hipernatremide ise beyin ödemini önlemek için kesinlikle ≤ 8–10 mEq/L/24 sa hızda düşür ve 2 saatte bir Na⁺ + saatlik KŞ ölç!',
      '4. DDAVP SONRASI AKUT HİPONATREMİK NÖBETTE: Tüm hipotonik sıvıları ve DDAVP’yi derhal durdur! Semptomatik nöbet/komada 100–150 mL %3 Hipertonik NaCl (10–20 dk IV) ile Na⁺’u hızla 4–6 mEq/L yükseltip herniasyonu durdur!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=icp-crisis',
    portalEmergencyLabel: 'KİBAS / Akut Nörolojik Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'DI alt tipi (Santral AVP-D vs Nefrojenik AVP-R [Lityum/↑Ca²⁺/↓K⁺] vs Gebelik) ve susama duyusu (adipsi!) dosyada DM’den ayrı olarak netleştirildi',
    'Vaka günün ilk sırasına alındı; pre-op Na⁺ (135–145), K⁺, Ca²⁺, KŞ, idrar dansitesi ve (Lityumda) serum Lityum/EKG doğrulandı',
    'Bilinen santral DI’de DDAVP kesilmedi; akut santral DI için doğru parenteral doz (0,5–2 µg IV/SC — kanama dozu ✕!) ve “kaçak poliüri” kuralı planlandı',
    'Volüm (izotonik) ve serbest su (%5 Dekstroz / %0,45 NaCl — saatlik KŞ!) için iki ayrı sıvı stratejisi kuruldu; saf %0,9 NaCl ile serbest su replasmanından kaçınıldı',
    'Kronik hipernatremide ≤ 8–10 mEq/L/24 sa düşüş sınırı, 2–4 saatlik Na⁺ + saatlik idrar/dansite ve post-Hidrokortizon/post-TSS SIADH izlemi sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Hipernatremi (Serbest Su Açığı Hesabı · Akut vs Kronik ≤ 8–10 mEq/L/24 sa Kuralı)',
      href: '#arac=comorbidities&sub=hypernatremia',
      badge: 'Elektrolit',
    },
    {
      label: 'Hiponatremi (DDAVP Su Zehirlenmesi & Post-TSS 5–10. Gün SIADH %3 NaCl Kurtarma)',
      href: '#arac=comorbidities&sub=hyponatremia',
      badge: 'Elektrolit',
    },
    {
      label: 'Sodyum Bozuklukları İnteraktif İnfografik (Hiper/Hiponatremi Yatak Başı Hesaplayıcı)',
      href: '#infografik=sodium-disorders-icu',
      badge: 'İnfografik',
    },
    {
      label: 'Akromegali & Hipofiz Tümörleri (Post-TSS Trifazik Santral DI → SIADH Yönetimi)',
      href: '#arac=comorbidities&sub=acromegaly-and-pituitary-tumors',
      badge: 'Endokrin',
    },
    {
      label: 'Adrenal Yetmezlik & HPA Stres Steroidi (Hidrokortizonun Gizli DI’yi Açığa Çıkarması!)',
      href: '#arac=comorbidities&sub=adrenal-insufficiency',
      badge: 'Endokrin',
    },
    {
      label: 'Hiperkalsemi (Hiperkalsemik Nefrojenik Diabetes İnsipidus & Gizli Hipovolemi)',
      href: '#arac=comorbidities&sub=hypercalcemia',
      badge: 'Elektrolit',
    },
    {
      label: 'İnterstisyel Nefrit (Lityum / KİN Kaynaklı Nefrojenik DI & Tübüler Tuz Kaybı)',
      href: '#arac=comorbidities&sub=interstitial-nephritis',
      badge: 'Renal',
    },
    {
      label: 'Beyin Ölümü & Organ Donörü Yönetimi (Santral DI %50–80 · IV Vazopressin & Na⁺ < 150)',
      href: '#arac=comorbidities&sub=brain-death-organ-donation',
      badge: 'Nöro-YBÜ',
    },
    {
      label: 'Travmatik Beyin Hasarı — TBI (Akut Post-Travmatik Santral DI & KİBAS Yönetimi)',
      href: '#arac=comorbidities&sub=traumatic-brain-injury',
      badge: 'Nöro',
    },
    {
      label: 'Vazopressin Protokolü (Şok / Donör Santral DI’de 0,5–2 Ü/sa Sürekli IV Titrasyon)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
    {
      label: 'Sodyum / %3 Hipertonik NaCl Protokolü (DDAVP Akut Hiponatremik Nöbet Kurtarma)',
      href: '#tedavi=sodium',
      badge: 'İlaç',
    },
    {
      label: 'Hidrokortizon Protokolü (Panhipopitüitarizm HPA & Post-Steroid DI Takibi)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Arima H, Cheetham T, Christ-Crain M, et al; Working Group for Renaming Diabetes Insipidus. Changing the Name of Diabetes Insipidus: A Position Statement of the Working Group for Renaming Diabetes Insipidus. J Clin Endocrinol Metab. 2022;107(11):2975–2977.',
      type: 'guideline',
      note: 'Diabetes Mellitus ile ölümcül hasta güvenliği karışıklıklarının önlenmesi amacıyla Santral DI → AVP Eksikliği (AVP-D) ve Nefrojenik DI → AVP Direnci (AVP-R) uluslararası isimlendirme uzlaşısı.',
    },
    {
      citation:
        'Christ-Crain M, Bichet DG, Fenske WK, et al. Diabetes insipidus. Nat Rev Dis Primers. 2019;5(1):54 & Baldeweg SE et al. Society for Endocrinology Clinical Guidance: Inpatient management of cranial diabetes insipidus. Endocr Connect. 2018;7(7):G8–G11.',
      type: 'guideline',
      note: 'Yatan ve NPO hastada DDAVP’nin atlanmaması güvenlik uyarısı, parenteral IV/SC DDAVP 0,5–2 µg dönüşümü, adipsik DI, Lityum nefrojenik DI ve post-TSS kaçak poliüri protokolü.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Cottrell JE, Patel P. Cottrell and Patel’s Neuroanesthesia (7th Ed.) — Posterior Pituitary Disorders, Diabetes Insipidus & Hypernatremia.',
      type: 'textbook',
      note: 'Perioperatif ozmotik diürez ayrımı, Hidrokortizonun gizli DI’yi açığa çıkarması, saf %0,9 NaCl hipernatremi tuzağı, Sevofluran ilişkili nadir NDI ve kronik hipernatremide ≤ 8–10 mEq/L/24 sa sınırı.',
    },
  ],
};
