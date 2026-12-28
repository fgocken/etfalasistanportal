import { ComorbidityDefinition } from '../../types/comorbidities';

export const kawasakiDisease: ComorbidityDefinition = {
  id: 'kawasaki-disease',
  name: 'Kawasaki Hastalığı (Mukokutanöz Lenf Nodu Sendromu — Koroner Anevrizma Yönetimi)',
  englishName:
    'Kawasaki Disease (Mucocutaneous Lymph Node Syndrome — ORPHA:2331) — Coronary Artery Aneurysm (CAA) Thrombosis Prevention, Giant Aneurysm Anticoagulation Bridging, Acute Myocarditis Deferral & Ibuprofen-Aspirin Antagonism',
  shortCode: 'Kawasaki (KAA)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['romatolojik_immunolojik', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:2331',
  aliases: [
    'Kawasaki Hastalığı',
    'Kawasaki Disease',
    'ORPHA:2331',
    'Mukokutanöz Lenf Nodu Sendromu',
    'Koroner Arter Anevrizması',
    'Dev Koroner Anevrizma',
    'Pediatrik Koroner Vaskülit',
    'Kawasaki Sekeli',
  ],
  tags: [
    { label: 'ORPHA:2331 · Dev Koroner Anevrizma (Z ≥ 10 / ≥ 8 mm) = Ani Tromboz & Mİ! Antikoagülanı Kendi Başına KESME!', tone: 'rose' },
    { label: 'Akut / Subakut Faz (İlk 6–8 Hafta): Miyokardit + Trombositoz + Mukozit → Elektif Cerrahi MUTLAK ERTELE!', tone: 'amber' },
    { label: 'İbuprofen / NSAİİ ✕ (Aspirin’in Antitrombosit Etkisini Bloke Eder!) · DKB Koru · Taşikardi ✕!', tone: 'indigo' },
    { label: 'Güncel EKO (Z-Skoru) · 5-Derivasyon EKG (DII+V5) · Normovolemi · AHA & Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'AHA 2017/2024 Kawasaki Kılavuzu · Orphanet ORPHA:2331 · Stoelting’s 8e · Miller’s 10e',
  summary:
    'Kawasaki Hastalığı (ORPHA:2331), başlıca < 5 yaş çocuklarda görülen, orta çaplı arterleri — özellikle koroner arterleri — tutan akut sistemik febril vaskülittir ve gelişmiş ülkelerde çocukluk çağı edinsel kalp hastalığının en sık nedenidir. Erken IVIG tedavisine rağmen olguların %3–5’inde (tedavisiz %20–25) Koroner Arter Anevrizması (KAA), dev anevrizma (Z-skoru ≥ 10 veya ≥ 8 mm), koroner stenoz ve erken yaşta sessiz miyokart enfarktüsü gelişir; bu çocuklar erişkin yaşta dahi non-kardiyak cerrahiye yüksek koroner riskle gelirler! Non-kardiyak cerrahide beş temel anestezi kuralı hayat kurtarır: (1) Akut ve subakut fazda (ilk 6–8 hafta: pankardit/miyokardit, > 1 milyon trombositoz, mukozit/kanamalı çilek dili, IVIG hiperviskozitesi) TÜM elektif cerrahiler ertelenir; (2) Preoperatif güncel EKO (koroner Z-skoru ve LV EF) şarttır; (3) Dev KAA (Z ≥ 10 / ≥ 8 mm) olan çocuk/erişkinde Aspirin + Warfarin/LMWH/DOAC tedavisi kardiyoloji onayı olmadan ASLA kesilmez (kesilirse anevrizma hızla tromboze olup ani Mİ/VF yapar → Heparin/LMWH köprüleme!); (4) Taşikardi, hipotansiyon (düşük DKB), hipovolemi/hemokonsantrasyon ve hipotermiden kesinlikle kaçınılır; (5) İbuprofen gibi NSAİİ’ler Aspirin’in COX-1 korumasını bloke ettiği için verilmez.',
  redFlagBanner: {
    title: 'KAWASAKİ HASTALIĞI 5 MUTLAK ANESTEZİ TUZAĞI — DEV KORONER ANEVRİZMA TROMBOZU, İLK 6–8 HAFTA MİYOKARDİTİ, ANTİKOAGÜLAN KESİLMESİ, İBUPROFEN ANTAGONİZMİ VE SESSİZ Mİ',
    message:
      '1) DEV KORONER ARTER ANEVRİZMASI (Z ≥ 10 VEYA ≥ 8 mm) = SAATLER İÇİNDE ÖLÜMCÜL KORONER TROMBOZ VE ANİ ARREST RİSKİ! ASPİRİN + ANTİKOAGÜLAN (WARFARİN / LMWH / DOAC) KARDİYOLOJİ KONSÜLTASYONU OLMADAN ASLA KESİLMEZ — GEREKİRSE KÖPRÜLEME YAPILIR! 2) AKUT / SUBAKUT FAZDA (İLK 6–8 HAFTA: AKTİF MİYOKARDİT, TROMBOSİTOZ > 1.000.000, MUKOZİT/HASSAS HAVA YOLU, IVIG) ELEKTİF CERRAHİ MUTLAK ERTELENİR! 3) İBUPROFEN (VE BENZERİ NSAİİ’LER) ASPİRİN’İN TROMBOSİT KORUMASINI KOMPETİTİF BLOKE EDER — ANALJEZİDE ASLA KULLANMA (PARASETAMOL / REJYONAL / OPİOİD SEÇ)! 4) ÇOCUKTA VE ERİŞKİN SAĞKALANDA TAŞİKARDİ + HİPOTANSİYON (DÜŞÜK DKB) + DEHİDRASYON (HEMOVİSKOZİTE!) KORONER ANEVRİZMA TROMBOZU VE Mİ TETİKLER! 5) ANESTEZİ ALTINDA 5-DERİVASYON EKG (DII + V5) ZORUNLU — ÇOCUKTA Mİ SESSİZ VEYA ANİ BRADİKARDİ/VF İLE BAŞLAR!',
  },
  cockpitHighlights: [
    {
      label: 'Koroner Risk (Z-Skoru)',
      value: 'Dev KAA (Z ≥ 10 / ≥ 8 mm)!',
      detail: 'Güncel EKO + Kardiyoloji raporu şart! Dev anevrizmada koroner tromboz & stenoz yaşam boyu sürer (erişkin sağkalan dahil!).',
      tone: 'rose',
    },
    {
      label: 'Zamanlama & Akut Faz',
      value: 'İlk 6–8 Hafta Elektif ✕!',
      detail: 'Akut miyokardit (düşük EF/şok), şiddetli trombositoz, mukozit/kanamalı hava yolu ve IVIG fazında elektif cerrahi ertelenir.',
      tone: 'amber',
    },
    {
      label: 'Antitrombotik & NSAİİ',
      value: 'Aspirin Devam · İbuprofen ✕!',
      detail: 'Dev KAA’da ikili/üçlü antitrombotik kardiyolojisiz kesilmez! İbuprofen Aspirin’in COX-1 korumasını bloke eder → NSAİİ ✕!',
      tone: 'indigo',
    },
    {
      label: 'Koroner O₂ Dengesi',
      value: 'DKB ≥ Bazal · Taşikardi ✕',
      detail: 'Normovolemi (hemokonsantrasyon ✕!), normotermi, 5-derivasyon EKG (DII+V5) ve ağrı/ajitasyonsuz indüksiyon-ekstübasyon.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Orta Çaplı Arter Panarteriti & Koroner Anevrizma Dinamiği: Akut fazda koroner arter duvarının elastik laminası yıkılır ve fuziform/sakküler anevrizmalar gelişir. Anevrizma içinde türbülan yavaş akım (staz) ve endotelyal disfonksiyon oluşur; bu durum özellikle dev anevrizmalarda (≥ 8 mm veya Z ≥ 10) tromboza ve kronik miyointimal proliferasyonla koroner stenoza yol açar.',
    'Akut / Subakut Fazda Çoklu Organ Riski (İlk 6–8 Hafta): Koroner anevrizmaya ek olarak (1) akut miyokardit / perikardiyal efüzyon / kapak yetmezliği (özellikle mitral yetmezlik), (2) aşırı reaktif trombositoz (2.–4. haftalarda > 1.000.000/mm³ → şiddetli tromboz riski!), (3) orofaringeal mukozit, çatlak kanamalı dudaklar, çilek dili ve büyük servikal lenfadenopati (hava yolu travması/kanaması!), (4) IVIG (2 g/kg) sonrası geçici hiperviskozite, aseptik menenjit veya volüm yüklenmesi görülür.',
    'Erişkin Kawasaki Sağkalanları (Gözden Kaçan Yüksek Risk!): Çocuklukta Kawasaki geçirmiş genç erişkinlerde dev veya kalsifiye koroner anevrizmalar yaşam boyu devam edebilir; 20–40 yaşında klasik ateroskleroz riski olmadan perioperatif anterior/inferior STEMI ve ani VF arresti görülebilir.',
    'İbuprofen–Aspirin Antagonizması & Reye Sendromu: Uzun dönem düşük doz Aspirin (3–5 mg/kg/gün) kullanan Kawasaki hastasında İbuprofen/Naproksen verilmesi trombosit COX-1 cebini işgal ederek Aspirin’in geri dönüşsüz antitrombosit etkisini ortadan kaldırır! Ayrıca yüksek/uzun doz Aspirin alan çocuklarda influenza/varisella enfeksiyonunda Reye sendromu riski unutulmaz.',
  ],
  severityClassification: {
    title: 'AHA Koroner Arter Anevrizma (KAA) Sınıflaması ve Non-Kardiyak Cerrahi Triyajı',
    rows: [
      {
        stage: 'AHA Risk I–II (KAA Yok · Z < 2,0 veya Sadece Geçici Dilatasyon · > 8 Hafta Remisyon)',
        criteria:
          'Akut fazı > 6–8 hafta geçmiş, güncel EKO’da koroner arterler ve LV EF tamamen normal, antitrombotik kesilmiş.',
        anestheticImplication:
          'Standart pediatrik/erişkin anestezi riskiyle elektif cerrahiye alınır; ek kardiyak monitörizasyon gerekmez.',
      },
      {
        stage: 'AHA Risk III (Küçük KAA: Z 2,5–5 veya Orta KAA: Z 5–10 ve < 8 mm)',
        criteria:
          'Persistan küçük-orta koroner anevrizma; genellikle kronik düşük doz Aspirin (± Klopidogrel) tedavisi altında, iskemi bulgusu yok.',
        anestheticImplication:
          'Güncel EKO (son 6–12 ay) + Kardiyoloji onayı; Aspirin ameliyat sabahı DEVAM! 5-derivasyon EKG (DII+V5), DKB koruması, taşikardi ve İbuprofen’den kaçınma!',
      },
      {
        stage: 'AHA Risk IV–V (DEV KAA: Z ≥ 10 veya ≥ 8 mm · Koroner Stenoz · Geçirilmiş Mİ veya Akut Faz < 6–8 Hafta)',
        criteria:
          'Dev anevrizma/trombüs, koroner obstrüksiyon, Aspirin + Warfarin/LMWH/DOAC kullanımı veya akut miyokardit/ateşli faz.',
        anestheticImplication:
          'AKUT FAZDA ELEKTİF CERRAHİYİ MUTLAK ERTELE! Stabil dev KAA’da mutlaka Pediatrik/Erişkin Kardiyoloji ile antitrombotik köprüleme, invaziv arter hattı (orta-majör cerrahide), 5-derivasyon EKG, hazır defibrilatör/inotrop ve post-op YBÜ/telemetri!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Akut ve Subakut Fazda (İlk 6–8 Hafta) Tüm Elektif Non-Kardiyak Cerrahileri Ertele!',
      content:
        'İlk 6–8 hafta aktif miyokardit, yeni anevrizma oluşumu, aşırı trombositoz (> 1.000.000/mm³), hassas kanamalı orofaringeal mukozit ve IVIG ilişkili hiperviskozite dönemidir. Yaşamı/organı tehdit eden acil cerrahi (ör. apandisit, hidrops safra kesesi perforasyonu, intususepsiyon) dışında tüm işlemler ≥ 6–8 hafta sonrasına ve kontrol EKO’ya ertelenir.',
    },
    {
      number: 2,
      title: 'Dev Koroner Anevrizmada (Z ≥ 10 / ≥ 8 mm) Antitrombotikleri Kardiyolojisiz ASLA Kesme!',
      content:
        'Dev KAA içindeki yavaş türbülan akım, Aspirin + Warfarin/LMWH/DOAC kesildiğinde saatler-günler içinde tam trombozla tıkanır ve ölümcül Mİ yapar! Düşük-orta kanama riskli işlemlerde Aspirin mutlaka devam eder; antikoagülan ara verilmesi zorunluysa Pediatrik/Erişkin Kardiyoloji eşliğinde terapötik Heparin/LMWH köprülemesi ve en erken post-op saatte yeniden başlama planlanır.',
    },
    {
      number: 3,
      title: 'İbuprofen ve Benzeri NSAİİ’lerden MUTLAK Kaçın — Aspirin Antagonizması Tuzağı!',
      content:
        'İbuprofen ve Naproksen, trombosit COX-1 reseptörüne geri dönüşlü bağlanarak düşük doz Aspirin’in geri dönüşsüz antitrombosit etkisini engeller ve KAA trombozu riskini artırır! Ağrı kontrolünde Parasetamol, rejyonal blok (ASRA 2025 uygunluğunda!) ve titre opioidler tercih edilir.',
    },
    {
      number: 4,
      title: 'Koroner Perfüzyonu Koru: Taşikardi ✕ · Düşük DKB ✕ · Dehidrasyon / Hemokonsantrasyon ✕!',
      content:
        'Hem çocuklarda hem erişkin sağkalanlarda taşikardi diyastolik koroner doluşu kısaltır, hipotansiyon anevrizma distalindeki stenotik koroner akımı durdurur ve uzamış açlık/dehidrasyon kan viskozitesini artırarak anevrizma içi trombozu tetikler! Kısa berrak sıvı açlığı (1–2 saat!), etkili preoperatif anksiyoliz (ağlama/taşikardi önleme!), dengeli normovolemi, normotermi ve bazal DKB koruması esastır.',
    },
    {
      number: 5,
      title: 'KAA Varlığında 5-Derivasyon EKG (DII + V5) + Hazır Defibrilatör + Akut Fazda Nazik Hava Yolu',
      content:
        'Çocuklarda miyokart iskemisi klasik göğüs ağrısı olmadan ani ST-T değişikliği, bradikardi veya VT/VF ile ortaya çıkar → 5-derivasyon EKG (DII+V5) ve hazır defibrilatör pedleri zorunludur. Akut/subakut fazda acil cerrahi gerekiyorsa şişmiş çatlak dudaklar, çilek dili ve servikal lenfadenopati nedeniyle son derece nazik, atravmatik laringoskopi ve küçük çaplı kaflı ETT kullanılır.',
    },
    {
      number: 6,
      title: 'Erişkin Sağkalanları Unutma ve Yüksek Doz Aspirin / ASRA 2025 Kontrolünü Yap',
      content:
        '“Çocukken Kawasaki geçirdim” diyen her erişkinde koroner anevrizma/stenoz öyküsü mutlaka sorgulanır (EKO/BT koroner anjiyo kaydı!). Nöroaksiyel blok planlanıyorsa Aspirin tek başına engel değildir, ancak eşlik eden Klopidogrel, Warfarin, LMWH veya DOAC için ASRA 2025 süreleri kesin olarak uygulanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı & Sempatik Tonus',
      direction: 'down',
      target: 'Yaşa uygun normal-alt sınırda düzenli sinüs ritmi (ağlama/taşikardi ✕!)',
      rationale: 'Taşikardi miyokart O₂ tüketimini artırıp diyastolik koroner doluş süresini kritik biçimde kısaltır.',
    },
    {
      parameter: 'Diyastolik Kan Basıncı (DKB) & MAP',
      direction: 'stable',
      target: 'Bazalin %90–110’u (Hipotansiyon ve refleks taşikardi önle!)',
      rationale: 'Stenotik veya anevrizmal koroner yatakta perfüzyon doğrudan diyastolik aort basıncına bağımlıdır.',
    },
    {
      parameter: 'İntravasküler Volüm & Kan Viskozitesi',
      direction: 'stable',
      target: 'Kesin Normovolemi (Uzamış açlık/dehidrasyon ✕ · Akut miyokarditte aşırı yüklenme ✕!)',
      rationale: 'Hemokonsantrasyon dev KAA içinde staz ve trombozu tetikler; akut miyokarditte ise aşırı sıvı akciğer ödemi yapar.',
    },
    {
      parameter: 'Vücut Sıcaklığı & Oksijenasyon',
      direction: 'stable',
      target: 'Normotermi (36,5–37 °C) · SpO₂ ≥ %96 · Yeterli Hb',
      rationale: 'Hipotermi + titreme miyokart O₂ talebini ve kan viskozitesini artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'İbuprofen, Naproksen ve Benzeri NSAİİ’ler (Aspirin Kullanan KAA Hastasında!)',
        detail: 'Trombosit COX-1 bölgesinde Aspirin ile yarışarak antitrombosit korumayı bozar ve koroner anevrizma trombozunu tetikler!',
        alternative: 'Parasetamol + uygun cerrahide rejyonal/lokal blok + dikkatli titre opioid',
      },
      {
        agent: 'Taşikardi ve Hipotansiyon Yapan Hızlı Ajan Bolusları (Yüksek Doz Ketamin / Atropin Rutin Kullanımı / Hızlı Yüksek Propofol)',
        detail: 'KAA ve koroner stenozda ani taşikardi (Ketamin/Atropin) veya derin DKB düşüşü (hızlı Propofol) akut miyokart iskemisi yapar.',
        alternative: 'Anksiyoliz (Midazolam) + kardiyostabil Etomidat / yavaş titre Sevofluran veya Propofol + Fentanil/Remifentanil',
      },
      {
        agent: 'Dev KAA’da Kardiyoloji Onayı Olmadan Antitrombotiklerin Kesilmesi',
        detail: 'Rebound trombozla saatler içinde ölümcül koroner oklüzyona yol açar.',
        alternative: 'Kardiyoloji ile Aspirin devam + gerekirse Heparin/LMWH köprüleme protokolü',
      },
    ],
    caution: [
      {
        agent: 'Nöroaksiyel Anestezi (İkili Antiplatelet veya Warfarin/LMWH/DOAC Alan Dev KAA’da)',
        detail: 'Spinal/epidural hematom riski ve ani sempatik hipotansiyonla koroner DKB düşüşü riski taşır.',
        alternative: 'ASRA 2025 süreleri sağlanmıyorsa genel anestezi + yüzeyel/kompresibl periferik sinir bloğu',
      },
      {
        agent: 'Akut Fazda Yüksek Doz İnhalasyon Ajanları (Aktif Miyokardit Varlığında)',
        detail: 'Negatif inotropi ile zaten deprese olan sol ventrikülü kardiyojenik şoka sokabilir.',
        alternative: 'Opioid ağırlıklı kardiyostabil indüksiyon (Fentanil + Etomidat/düşük doz Midazolam) + inotrop hazırlığı',
      },
    ],
    preferred: [
      {
        agent: 'Preoperatif Anksiyoliz (Oral/IV Midazolam veya İntranazal Deksmedetomidin) + Dengeli Sevofluran / Opioid Anestezisi',
        detail: 'Çocukta ağlama/katekolamin taşikardisini önler, pürüzsüz indüksiyon ve stabil koroner hemodinami sağlar.',
      },
      {
        agent: 'Fenilefrin veya Noradrenalin (Düşük Doz Titre — DKB Koruması) & Esmolol (Taşikardi Kontrolü)',
        detail: 'Koroner perfüzyon basıncını korurken kalp hızını güvenli aralıkta tutar.',
      },
      {
        agent: 'Parasetamol + USG Kılavuzlu Periferik Sinir Bloğu / Lokal İnfiltrasyon',
        detail: 'Aspirin ile etkileşmeden mükemmel opioid-sparing analjezi ve sempatik sükunet sunar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Düşük Doz Aspirin (3–5 mg/kg/gün çocuk · 81–100 mg erişkin)',
        action: 'continue',
        actionLabel: 'KAA VARLIĞINDA AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Kesilmeden devam',
        rationale: 'Koroner anevrizma trombozuna karşı birincil koruyucudur.',
      },
      {
        drugClass: 'Warfarin / LMWH / DOAC + Klopidogrel (Dev KAA · Z ≥ 10 / ≥ 8 mm)',
        action: 'individualize',
        actionLabel: 'KARDİYOLOJİSİZ KESME! · KÖPRÜLEME GEREKİR',
        timing: 'Yüksek kanama riskli cerrahide Kardiyoloji protokolüyle Heparin/LMWH köprüleme',
        rationale: 'Dev anevrizmada antikoagülan kesintisi ani ölümcül koroner tromboza neden olur.',
      },
      {
        drugClass: 'Kortikosteroidler (IVIG Dirençli Akut/Subakut Fazda Kullanılıyorsa)',
        action: 'stress_dose',
        actionLabel: 'DEVAM + STRES DOZ HİDROKORTİZON',
        timing: 'Acil cerrahide IV Hidrokortizon (çocukta 1–2 mg/kg, erişkinde 50–100 mg)',
        rationale: 'HPA aks baskılanmasına bağlı refrakter hipotansiyonu önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut veya Subakut Kawasaki Fazı (İlk 6–8 Hafta · Ateş, Miyokardit, Trombositoz, Aktif Mukozit)',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF CERRAHİLERİ MUTLAK ERTELE (≥ 6–8 Hafta + Kontrol EKO)',
      detail: 'Pankardit/miyokardit, aşırı trombositoz ve koroner duvar inflamasyonu perioperatif kardiyak arrest ve tromboz riskini katlar.',
    },
    {
      condition: 'Dev KAA (Z ≥ 10 / ≥ 8 mm) veya Yeni Saptanan Koroner Stenoz / İskemi (Kardiyoloji Değerlendirmesi Yok)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Güncel EKO/Stres Görüntüleme & Antitrombotik Köprüleme Planı',
      detail: 'Multidisipliner kardiyoloji planı olmadan dev KAA’da elektif cerrahiye girilmez.',
    },
    {
      condition: 'Anevrizmasız Remisyon (> 8 Hafta) veya Kardiyoloji Tarafından Optimize Edilmiş Stabil KAA',
      decision: 'proceed',
      decisionLabel: 'KAA RİSK SINIFINA UYGUN KORONER KORUMAYLA DEVAM',
      detail: 'Aspirin devamı, İbuprofen yasağı, 5-derivasyon EKG, normovolemi ve DKB korumasıyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Hastalık evresi (akut < 6–8 hafta vs geç dönem sağkalan), IVIG tedavisi öyküsü, bilinen koroner arter Z-skoru, efor kapasitesi, göğüs ağrısı/çarpıntı ve tüm antitrombotik ilaçlar ayrıntılı sorgulanır.',
        'Akut/subakut acil cerrahide orofaringeal mukozit, çatlak dudaklar, çilek dili, servikal lenfadenopati, perikardiyal frotman ve kalp yetmezliği bulguları (gallop, hepatomegali, taşipne) muayene edilir.',
      ],
      diagnosticsAndLabs: [
        'Güncel Transtorasik EKO (koroner arter çapları / Z-skoru, trombüs, LV EF, kapak yetmezliği, perikardiyal efüzyon) ve 12-derivasyon EKG (patolojik Q dalgası, ST-T değişikliği, QT uzaması!).',
        'Tam kan sayımı (trombositoz! anemi!), INR/aPTT (Warfarin/LMWH), hs-cTn/BNP (miyokardit/iskemi şüphesinde) ve temel biyokimya.',
      ],
      optimizationAndConsults: [
        'Orta/dev KAA veya koroner stenozda Pediatrik/Erişkin Kardiyoloji konsültasyonuyla antitrombotik devam/köprüleme planı yazılı alınır.',
        'Uzamış susuzluk önlenir (berrak sıvı açlığı 1–2 saat!) ve çocuklarda ağlama taşikardisini önlemek için preoperatif anksiyoliz (Midazolam/Deksmedetomidin) planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Kardiyostabil dengeli genel anestezi (Sevofluran + Fentanil/Remifentanil) + uygun cerrahide rejyonal/lokal infiltrasyon (ASRA 2025 uygunsa!).',
      ],
      monitoringAndAccess: [
        'KAA varlığında 5-derivasyon EKG (DII + V5, ST trendi!) ve hazır defibrilatör/eksternal pedler zorunludur. Dev KAA, koroner stenoz veya aktif miyokarditte orta-majör cerrahide invaziv arter hattı (ve gerekirse TEE) kurulur.',
      ],
      airwayManagement: [
        'Akut/subakut fazda acil cerrahide frajil, kanamalı dudak/dil/farenks mukozası ve servikal LAP nedeniyle atravmatik, nazik video laringoskopi ve yarım numara küçük kaflı ETT seçilir; sempatik taşikardiyi önlemek için derin anestezi altında entübe edilir.',
      ],
      inductionAndMaintenance: [
        'Normovolemik, yavaş ve pürüzsüz indüksiyon (hipotansiyon ve taşikardi önlenir!). İdamede DKB ≥ bazal, yaşa uygun normal-alt kalp hızı ve yeterli analjezi derinliği sürdürülür.',
      ],
      ventilationFluidPosition: [
        'Aktif ısıtma (normotermi 36,5–37 °C — hemokonsantrasyon ve titreme önlenir!), dengeli izotonik sıvılar (dehidrasyon ✕, akut miyokarditte aşırı yüklenme ✕) ve normokapni.',
      ],
      emergenceAndExtubation: [
        'Ajitasyon ve taşikardiyi önleyen sakin, ağrısız ekstübasyon (gerekirse düşük doz Deksmedetomidin / Fentanil; İbuprofen/NSAİİ ✕!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta-dev KAA, koroner stenoz veya akut faz acillerinde en az 24 saat telemetri / Pediatrik veya Erişkin YBÜ izlemi; şüphede seri 12-derivasyon EKG ve hs-cTn.',
      ],
      analgesiaStrategy: [
        'Parasetamol + lokal/rejyonal analjezi + dikkatli opioid (İbuprofen ve Aspirin’i bloke eden NSAİİ’ler MUTLAK ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Aspirin ve dev KAA antikoagülanı cerrahi hemostaz sağlanır sağlanmaz (genellikle 6–24 saat içinde) kardiyoloji planına göre yeniden başlanır.',
      ],
    },
  },
  crisisProtocol: {
    title: 'İntraoperatif Akut Koroner Anevrizma Trombozu / Miyokart İskemisi ve Malign Aritmi Krizi',
    subtitle: 'Dev KAA’lı Çocuk veya Erişkin Sağkalanda Ani ST Elevasyonu / Bradikardi / VF Yönetimi',
    triggers: [
      'Antitrombotik/antikoagülan kesintisi, dehidrasyon/hemokonsantrasyon veya İbuprofen kullanımı',
      'İntraoperatif hipotansiyon (düşük DKB), şiddetli taşikardi veya aşırı trombositoz',
    ],
    recognition: [
      '5-derivasyon EKG’de (DII/V5) ani ST elevasyonu/depresyonu veya yeni T negatifliği',
      'Açıklanamayan ani hipotansiyon, bradikardi, geniş QRS, VT/VF veya TEE’de yeni bölgesel duvar hareket kusuru',
    ],
    immediateSteps: [
      '1. KORONER O₂ DENGESİNİ DERHAL KURTAR: Cerrahiyi durdur, FiO₂ 1,0 ver, anesteziyi hafiflet ve Fenilefrin veya Noradrenalin ile diyastolik kan basıncını (DKB) hızla bazale yükselt; taşikardi varsa (ve şok yoksa) kısa etkili IV Esmolol ile hızı düşür!',
      '2. ANTİTROMBOTİK & VAZODİLATATÖR KURTARMA: Cerrahi kanama kontrendikasyonu yoksa IV Heparin bolusu (75–100 Ü/kg) ver; kan basıncı izin veriyorsa koroner vazodilatasyon için düşük doz IV Nitrogliserin başlat ve hemokonsantrasyonu dengeli sıvıyla düzelt!',
      '3. ACİL GİRİŞİMSEL KARDİYOLOJİ / ECMO EKİBİNİ AKTİVE ET: Dev KAA trombozunda acil koroner anjiyografi (trombektomi / intrakoroner tromboliz / PCI) ve refrakter kardiyojenik şok/arrestte VA-ECMO hayat kurtarıcıdır!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-mi',
    portalEmergencyLabel: 'İntraoperatif Mİ & AKS Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Hastalık fazı doğrulandı (ilk 6–8 hafta akut/subakut fazda elektif cerrahi MUTLAK ertelendi!)',
    'Güncel EKO (koroner Z-skoru, anevrizma çapı, LV EF) ve 12-derivasyon EKG görüldü',
    'Dev KAA (Z ≥ 10 / ≥ 8 mm) antitrombotikleri (Aspirin + Warfarin/LMWH/DOAC) Kardiyoloji onayıyla devam/köprüleme planına bağlandı',
    'İbuprofen ve Aspirin’i bloke eden NSAİİ’ler analjezi planından kesinlikle çıkarıldı (Parasetamol + rejyonal/opioid!)',
    '5-derivasyon EKG (DII+V5), hazır defibrilatör, kısa açlık/normovolemi, normotermi ve anksiyolizle DKB koruması sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Koroner Arter Hastalığı — KAH (Miyokart O₂ Dengesi & MINS)',
      href: '#arac=comorbidities&sub=coronary-artery-disease',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Takayasu Arteriti (Büyük Damar & Koroner Ostiyal Vaskülit)',
      href: '#arac=comorbidities&sub=takayasu-arteritis',
      badge: 'Vaskülit',
    },
    {
      label: 'Poliarteritis Nodoza — PAN (Orta Çaplı Arter Anevrizmaları)',
      href: '#arac=comorbidities&sub=polyarteritis-nodosa',
      badge: 'Vaskülit',
    },
    {
      label: 'Akut Perikardit (Miyoperikardit & İntraoperatif Kardiyak Koruma)',
      href: '#arac=comorbidities&sub=acute-pericarditis',
      badge: 'Perikard',
    },
    {
      label: 'İntraoperatif Mİ & AKS Acil Protokolü',
      href: '#arac=emergencies&sub=intraop-mi',
      badge: 'Acil Kriz',
    },
    {
      label: 'Aspirin Protokolü (Koroner Anevrizma Koruması & İbuprofen Etkileşimi)',
      href: '#tedavi=aspirin',
      badge: 'İlaç',
    },
    {
      label: 'Heparin Protokolü (Dev KAA Köprüleme & Akut Tromboz)',
      href: '#tedavi=heparin',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol Protokolü (Koroner Perfüzyon İçin Hız Kontrolü)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'McCrindle BW, Rowley AH, Newburger JW, et al. Diagnosis, Treatment, and Long-Term Management of Kawasaki Disease: A Scientific Statement From the American Heart Association (AHA). Circulation. 2017;135(17):e927-e999 & Jone PN, et al. AHA 2024 Update.',
      type: 'guideline',
      note: 'Koroner arter Z-skoru sınıflaması, dev KAA (≥ 8 mm / Z ≥ 10) antikoagülasyon zorunluluğu ve İbuprofen-Aspirin antagonizması uyarısı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Kawasaki Disease (ORPHA:2331).',
      type: 'textbook',
      note: 'Akut fazda (6–8 hafta) elektif cerrahi erteleme, pediatrik/erişkin sağkalanlarda koroner perfüzyon hedefleri ve mukozit hava yolu yönetimi.',
    },
    {
      citation:
        'Orphanet Rare Disease Database — Kawasaki disease (ORPHA:2331) & Kopp SL, et al. ASRA 2025 Regional Anesthesia Antithrombotic Guidelines.',
      type: 'orphan',
      note: 'ORPHA:2331 klinik profili, IVIG/Aspirin protokolü ve dev KAA ikili antitrombotiklerinde nöroaksiyel güvenlik süreleri.',
    },
  ],
};
