import { ComorbidityDefinition } from '../../types/comorbidities';

export const buergerDisease: ComorbidityDefinition = {
  id: 'buerger-disease',
  name: 'Buerger Hastalığı — Tromboanjiitis Obliterans (TAO)',
  englishName:
    'Buerger Disease (Thromboangiitis Obliterans — TAO) — Absolute Tobacco & Nicotine Ban (No NRT!), Upper & Lower Distal Occlusion, Radial Arterial Line & Tourniquet Ban, Sympathetic Block Gold Standard & Iloprost / Chronic Pain Management',
  shortCode: 'Buerger (TAO)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['romatolojik_immunolojik'],
  isOrphan: true,
  orphaCode: 'ORPHA:36258',
  aliases: [
    'Buerger Hastalığı',
    'Buerger Disease',
    'Tromboanjiitis Obliterans',
    'Thromboangiitis Obliterans',
    'TAO',
    'ORPHA:36258',
    'Presenil Gangren',
    'Tirbuşon Kollateral',
    'Corkscrew Collaterals',
    'Gezici Yüzeyel Tromboflebit',
    'Sigara Damar Tıkanıklığı',
  ],
  tags: [
    { label: 'ORPHA:36258 · Mutlak Tütün & Nikotin Yasağı (Nikotin Bandı/Sakızı DAHİL ✕!) · COHb Tuzağı!', tone: 'rose' },
    { label: 'El (%40–50) + Ayak Distal Tıkanıklığı! → Radyal Arter Hattı (Allen/Barbeau ✕) & Turnike YASAK!', tone: 'amber' },
    { label: 'Adrenalinsiz Sempatik / Epidural / Periferik Kateter = ALTIN STANDART (Kollateral Akımı Artırır!)', tone: 'teal' },
    { label: 'Kesin Normotermi · α-Vazopresör Kısıtla · Topuk Basısı ✕ · Kronik Opioid Toleransı · Stoelting’s 8e', tone: 'indigo' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'Orphanet ORPHA:36258 · VAS-European TAO Pozisyon Raporu · Stoelting’s 8e · Miller’s 10e',
  summary:
    'Buerger Hastalığı (Tromboanjiitis Obliterans — TAO; ORPHA:36258), tipik olarak < 45–50 yaş ağır tütün/nikotin kullanıcılarında (sigara, sarma tütün, nargile, e-sigara, nikotin replasman ürünleri ve esrar!) görülen, küçük ve orta çaplı distal arter ve venleri segmental, non-aterosklerotik inflamatuvar trombozla tıkayan pananjiittir. Aterosklerotik PAD’den temel farkı, proksimal büyük damarların (aort, iliyak, femoral, brakiyal) ve kalbin genellikle sağlam olmasına karşın hem alt (diz altı tibial/plantar) hem ÜST ekstremite (dirsek altı radyal/ulnar/palmar — %40–50!) distal damarlarının tıkanması, ince “tirbuşon (corkscrew)” kollaterallere bağımlı dolaşım, %40 gezici yüzeyel tromboflebit ve %40–50 sekonder Raynaud fenomenidir! Non-vasküler cerrahiye gelen TAO hastasında altı anestezi kuralı ekstremiteyi kurtarır: (1) Her türlü tütün ve NİKOTİN replasman ürünü (bant/sakız dahil!) hastalığı alevlendirir — bırakma için Bupropion/Vareniklin tercih edilir; aktif içicilerde yüksek COHb (yalancı normal SpO₂!) ve reaktif hava yolu beklenir; (2) Üst ekstremite tutulumu sıktır → Allen/Barbeau testi bozuksa RADYAL ARTER KANÜLASYONU MUTLAK ✕ (parmak/el gangreni!), etkilenen ekstremitede pnömatik turnike/Esmarch MUTLAK ✕; (3) Adrenalinsiz rejyonal/sempatik blok (sürekli epidural, spinal, periferik kateter) vazodilatasyonla tirbuşon kollateralleri açan altın standarttır; (4) Kesin normotermi (oda ≥ 22–24 °C, 37 °C sıvı) ve α-vazopresör/adrenalinli LA yasağı esastır; (5) İskemik topuk/parmak bası yarası (topuklar boşta!) ve kötü periodontal hijyen (gevşek dişler!) korunur; (6) Kronik iskemik ağrı/opioid toleransı ve IV İloprost etkileşimi yönetilir.',
  redFlagBanner: {
    title: 'BUERGER HASTALIĞI (TAO) 5 MUTLAK ANESTEZİ TUZAĞI — ÜST EKSTREMİTE RADYAL ARTER GANGRENİ, TURNİKE YASAĞI, NİKOTİN REPLASMANI, VAZOKONSTRİKTÖRLER VE TOPUK BASI NEKROZU',
    message:
      '1) BUERGER SADECE BACAĞI DEĞİL, %40–50 ORANINDA ELLERİ DE (RADYAL/ULNAR/PALMAR) TIKAR! MODİFİYE ALLEN / BARBEAU TESTİ OLMADAN ASLA RADYAL ARTER HATTI TAKMA — BOZUK TESTTE RADYAL KANÜLASYON EL/PARMAK GANGRENİ YAPAR (ZORUNLUYSA FEMORAL/BRAKİYAL HAT!). 2) ETKİLENEN EKSTREMİTEDE PNÖMATİK TURNİKE, ESMARCH BANDAJI, SIK NIBP VE ADRENALİNLİ LOKAL ANESTEZİK MUTLAK ✕! 3) NİKOTİNİN KENDİSİ TAO’YU PATLATIR — SİGARA BIRAKMADA NİKOTİN BANDI/SAKIZI (NRT) DAHİL YASAKTIR (BUPROPİON/VARENİKLİN KULLAN!); AKTİF İÇİCİDE YÜKSEK COHb SpO₂’Yİ YALANCI YÜKSEK GÖSTERİR! 4) SOĞUK, HİPOVOLEMİ, AĞRI VE α-VAZOPRESÖRLER İNCE TİRBUŞON KOLLATERALLERİ KAPATIR — ODA ≥ 22–24 °C + ADRENALİNSİZ SEMPATİK/EPİDURAL BLOK ALTIN STANDARTTIR! 5) İSKEMİK TOPUK AMELİYAT MASASINDA BİRKAÇ SAATLİK BASIYLA DİZ ÜSTÜ AMPUTASYONA GİDER — TOPUKLARI MUTLAKA BOŞTA BIRAK VE KÖTÜ AĞIZ HİJYENİNDE (GEVŞEK DİŞ!) LARİNGOSKOPİDE DİŞLERİ KORU!',
  },
  cockpitHighlights: [
    {
      label: 'Tütün & Nikotin Yasağı',
      value: 'Sigara + NRT (Bant/Sakız) ✕!',
      detail: 'Nikotin bizzat hastalığı alevlendirir! Bırakmada Bupropion/Vareniklin; aktif içicide COHb (ko-oksimetri!) ve bronkospazm!',
      tone: 'rose',
    },
    {
      label: 'Üst & Alt Distal Tıkanma',
      value: 'Radyal Arter & Turnike ✕!',
      detail: '%40–50 el tutulumu (radyal/ulnar)! Bozuk Allen testinde radyal arter hattı el gangreni yapar → gerekirse femoral/brakiyal!',
      tone: 'amber',
    },
    {
      label: 'Altın Standart Teknik',
      value: 'Adrenalinsiz Sempatik / Epidural',
      detail: 'Sürekli epidural/periferik blok tirbuşon kollateralleri vazodilate eder, şiddetli iskemik ağrıyı ve opioid gereksinimini keser!',
      tone: 'teal',
    },
    {
      label: 'İskemik Doku & Ağrı',
      value: 'Oda ≥ 22–24 °C · Topuk Boşta',
      detail: 'α-vazopresörden kaçın, kronik bazal opioidi KESME (yoksunluk = vazospazm!), IV İloprost hipotansiyonuna dikkat!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Segmental Non-Aterosklerotik Pananjiit & Tirbuşon Kollateraller: Aterosklerotik PAD’in aksine damar duvarının iç elastik laminası korunur, lipid plağı/kalsifikasyon yoktur; ancak tüm damar katmanlarını tutan yüksek hücresel inflamatuvar trombüs diz altı (tibial/peroneal/plantar) ve dirsek altı (radyal/ulnar/palmar) küçük-orta arter VE komşu venleri tıkar. Distal dokular yalnızca kırılgan, spazma aşırı duyarlı “tirbuşon (corkscrew)” vaza vazorum kollateralleriyle beslenir.',
    'Tütün, Nikotin ve Periodontal İlişki: Hastaların > %95’i ağır tütün (veya esrar — cannabis arteritis!) kullanıcısıdır. Tütün/nikotin maruziyeti (nikotin bandı/sakızı/e-sigara dahil!) tek bir dumanla bile endotelyal disfonksiyonu ve trombozu yeniden ateşler; sigaranın tam bırakılması amputasyonu önleyen tek kesin tedavidir! Kronik ağır periodontal enfeksiyon (kötü ağız hijyeni ve gevşek dişler) neredeyse evrenseldir ve entübasyon sırasında diş travması riski yaratır.',
    'Eşlik Eden 3 Damarsal Fenotip: (1) %40–50 üst ekstremite (radyal/ulnar/dijital) tutulumu → el/parmak iskemisi ve bozuk Allen testi, (2) %40 gezici yüzeyel tromboflebit → zor periferik IV erişim, (3) %40–50 sekonder Raynaud fenomeni → soğuk ve stresle şiddetli distal vazospazm! Nadir olgularda (< %2–5) mezenterik, koroner veya serebral viseral TAO tutulumu da bildirilmiştir.',
    'Kronik İskemik Ağrı, Periferik Nöropati ve Opioid Toleransı: Sinir kılıfı (vaza nervorum) inflamasyonu ve doku iskemisi şiddetli nöropatik/istirahat ağrısına, duyusal periferik nöropatiye ve kronik opioid bağımlılığına yol açar. Perioperatif dönemde kronik bazal opioidin kesilmesi ani sempatik deşarj (yoksunluk!) ile kalan kollateralleri kapatabilir.',
  ],
  severityClassification: {
    title: 'Buerger Hastalığı (TAO) Klinik Evreleri ve Non-Vasküler Cerrahi Yaklaşımı',
    rows: [
      {
        stage: 'Remisyondaki TAO (Tam Tütün/Nikotin Bırakmış · Aktif Ülser/İstirahat Ağrısı Yok)',
        criteria:
          'Geçirilmiş TAO tanısı veya eski parmak/ekstremite amputasyonu, ancak aktif sigara/nikotin kullanımı yok ve distal doku perfüzyonu stabil.',
        anestheticImplication:
          'Elektif cerrahiye güvenle alınır. Yine de bozuk Allen testi taraması, radyal arter/turnike yasağı, kesin normotermi, adrenalinsiz rejyonal anestezi ve fantom/kronik ağrı yönetimi uygulanır.',
      },
      {
        stage: 'Aktif Sigara İçicisi / Klodikasyon / Gezici Yüzeyel Tromboflebit / Sekonder Raynaud',
        criteria:
          'Devam eden tütün kullanımı, ayak tabanı/el klodikasyonu, soğukla morarma veya tekrarlayan yüzeyel tromboflebit nodülleri.',
        anestheticImplication:
          'Elektif cerrahi öncesi tütün/nikotin bırakma + COHb/solunum değerlendirmesi! USG kılavuzlu sağlam ven erişimi, derin bronkodilatör indüksiyon, adrenalinsiz sempatik/rejyonal blok ve α-vazopresörden kaçınma.',
      },
      {
        stage: 'Kritik Ekstremite İskemisi (İstirahat Ağrısı, İskemik Dijital Ülser/Gangren veya IV İloprost Altında)',
        criteria:
          'Dayanılmaz gece istirahat ağrısı (hastalar bacağı yataktan aşağı sarkıtır!), parmak/topuk ülseri-gangreni, enfeksiyon veya aktif IV İloprost infüzyonu.',
        anestheticImplication:
          'TEMİZ ELEKTİF NON-VASKÜLER CERRAHİYİ ERTELE (enfekte gangrende protez/elektif cerrahi ✕!). Zorunlu/acil cerrahide: sürekli epidural/periferik kateter (ASRA 2025 kontrolü!), kesin normotermi, topuk tam boşta, İloprost kaynaklı hipotansiyon + bazal opioid/ketamin analjezisi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Mutlak Tütün & Nikotin Yasağı (Nikotin Bandı/Sakızı DAHİL!) + COHb & Hava Yolu Hazırlığı',
      content:
        'Buerger hastasında sigarayı bıraktırmak için NİKOTİN BANDI veya SAKIZI (NRT) önerilmez — nikotinin kendisi endotel hasarını ve trombozu tetikler (bırakma desteği olarak Bupropion veya Vareniklin tercih edilir!). Aktif içicilerde preoperatif yüksek karboksihemoglobin (COHb) standart puls oksimetrede SpO₂’yi yalancı yüksek gösterir (arter kan gazı ko-oksimetri ile doğrula!), ayrıca bronkospazm, sekresyon ve laringospazm riski yüksektir.',
    },
    {
      number: 2,
      title: 'Radyal Arter Kanülasyonu (Allen/Barbeau Testi Zorunlu!) ve Turnike/Esmarch MUTLAK YASAK!',
      content:
        'TAO hastalarının %40–50’sinde üst ekstremite (radyal/ulnar/palmar) arterleri tıkalıdır! Modifiye Allen veya Doppler Barbeau testi bozuksa RADYAL ARTER KANÜLASYONU ASLA YAPILMAZ — el/parmak gangrenine yol açar (invaziv arter hattı mutlaka gerekliyse sağlam FEMORAL veya BRAKİYAL arter seçilir!). Etkilenen alt veya üst ekstremitede pnömatik turnike, Esmarch bandajı ve sıkı sargı geri dönüşsüz amputasyon tetiklediği için MUTLAK YASAKTIR.',
    },
    {
      number: 3,
      title: 'Adrenalinsiz Rejyonal Anestezi & Sürekli Sempatik / Epidural Blok = Altın Standart!',
      content:
        'Sürekli epidural, kombine spinal-epidural (KSE) veya USG kılavuzlu sürekli periferik sinir bloğu (ADRENALİN KATKISIZ!), sempatik vazokonstriksiyonu kırarak dar tirbuşon kollaterallerden geçen kan akımını belirgin biçimde artırır ve dayanılmaz iskemik ağrıyı keser! Öncesinde mutlaka bazal nöropati kaydı ve antiplatelet/antikoagülan/İloprost için ASRA 2025 kontrolü yapılır.',
    },
    {
      number: 4,
      title: 'Kesin Normotermi (Oda ≥ 22–24 °C) + Normovolemi + α-Vazopresörlerden Kaçınma',
      content:
        'Soğuk ortam, soğuk IV sıvı, hipovolemi ve yüksek doz α₁-vazopresörler (Fenilefrin, yüksek doz Noradrenalin, adrenalinli LA, ergot türevleri, non-selektif β-blokerler) kırılgan distal kollateralleri kapatır! Ameliyathane ≥ 22–24 °C tutulur, 37 °C IV/yıkama sıvıları kullanılır, aktif pre-warming uygulanır ve hipotansiyon öncelikle dengeli sıvı/anestezi ayarıyla (gerekirse düşük doz Efedrin veya Dobutamin ile) yönetilir.',
    },
    {
      number: 5,
      title: 'İskemik Topuk/Parmak Bası Koruması, Gezici Tromboflebit Damar Yolu & Kötü Ağız Hijyeni (Diş!)',
      content:
        'İskemik topuğun ameliyat masasına sadece 1–2 saat temas etmesi derin nekroz ve diz üstü amputasyona gider → topuklar mutlaka jel yastıkla BOŞTA bırakılır, koter plağı ve direkt sıcak kompres iskemik ekstremiteye konmaz! Gezici yüzeyel tromboflebit yüzünden bozuk yüzeyel venlere IV açılmaz (USG kılavuzlu sağlam proksimal ven!). Kötü periodontal hijyende (gevşek dişler!) laringoskopide diş koruyucu ve nazik video laringoskopi kullanılır.',
    },
    {
      number: 6,
      title: 'Kronik İskemik Ağrı, Opioid Toleransı, Fantom Ağrısı ve IV İloprost Etkileşimi',
      content:
        'Hastanın kronik kullandığı bazal opioid ve gabapentinoid/antidepresan ilaçları ameliyat sabahı KESİNLİKLE KESİLMEZ (akut yoksunluk şiddetli sempatik vazospazm yapar!). Multimodal opioid-sparing rejim (rejyonal kateter + düşük doz IV Ketamin + Parasetamol) eklenir. Aktif IV İloprost (prostasiklin) infüzyonu alan hastada genel anestezi ile aditif vazodilatasyon/hipotansiyon ve hafif antiplatelet etki göz önünde bulundurulur.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Vücut Çekirdek & Ameliyathane Sıcaklığı',
      direction: 'stable',
      target: 'Çekirdek ≥ 36,5 °C · Oda ≥ 22–24 °C · Tüm Sıvılar 37 °C',
      rationale: 'TAO’da %40–50 sekonder Raynaud eşlik eder; hipotermi tirbuşon kollaterallerde ani tromboz/vazospazm yapar.',
    },
    {
      parameter: 'Sistemik Perfüzyon (MAP) & İntravasküler Volüm',
      direction: 'stable',
      target: 'MAP ≥ 65–75 mmHg (Bazalin ± %15’i) · Normovolemi (Htc %30–36, hiperviskozite ✕!)',
      rationale: 'Düşük debi ve hipovolemi kollateral akımı durdururken, ağır sigara kaynaklı polisitemi/hemokonsantrasyon mikrotrombüsü artırır.',
    },
    {
      parameter: 'Sempatik Tonus & Distal Kollateral Akım',
      direction: 'down',
      target: 'Minimal sempatik deşarj · Adrenalinsiz rejyonal/sempatik vazodilatasyon',
      rationale: 'Ağrı, anksiyete, titreme ve opioid yoksunluğu katekolamin salarak distal perfüzyonu kritik eşik altına düşürür.',
    },
    {
      parameter: 'Oksijenasyon & Karboksihemoglobin (Aktif İçicilerde)',
      direction: 'up',
      target: 'Gerçek SaO₂ ≥ %95 (Ko-oksimetri ile COHb doğrula!) · Yüksek FiO₂ (0,6–0,8) gerekebilir',
      rationale: 'Aktif ağır sigara içicilerinde yüksek COHb (5–15%) oksihemoglobin eğrisini sola kaydırıp iskemik dokulara O₂ sunumunu bozar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Adrenalin (Epinefrin) Katkılı Lokal Anestezikler',
        detail: 'Distal dijital ve kollateral arterlerde şiddetli vazospazm yaparak parmak/ekstremite gangrenine yol açar!',
        alternative: 'Saf (adrenalinsiz) Ropivakain, Bupivakain veya Lidokain',
      },
      {
        agent: 'Nikotin Replasman Ürünleri (Nikotin Bandı, Sakızı, Pastili, E-Sigara)',
        detail: 'TAO’da hastalığı tetikleyen etken nikotin/tütündür; post-op yoksunluk için nikotin bandı yapıştırmak akut arteriyel trombozu yeniden başlatabilir!',
        alternative: 'Tütün bırakma ve yoksunluk yönetimi için Bupropion, Vareniklin veya davranışsal/anksiyolitik destek',
      },
      {
        agent: 'Pnömatik Turnike, Esmarch Bandajı & Bozuk Allen Testinde Radyal Arter Kanülasyonu',
        detail: 'Kırılgan tirbuşon kollateralleri ezerek/tıkayarak dakikalar içinde geri dönüşsüz el veya bacak amputasyonuna sürükler.',
        alternative: 'Turnikesiz cerrahi; arter hattı zorunluysa Doppler/Barbeau sonrası sağlam femoral veya brakiyal arter',
      },
      {
        agent: 'Yüksek Doz Saf α-Vazopresörler (Fenilefrin / Yüksek Doz Noradrenalin), Ergot Türevleri & Non-Selektif β-Blokerler',
        detail: 'Kalan tek distal kollateral yatağı kapatıp dijital nekroz ve istirahat ağrısı alevlenmesi yapar.',
        alternative: 'Normovolemi + anestezik derinlik ayarı + gerekirse düşük doz Efedrin / Dobutamin (vazokonstriksiyonsuz debi artışı!)',
      },
    ],
    caution: [
      {
        agent: 'IV İloprost (Prostasiklin Analoğu) İnfüzyonu Altındaki Hasta',
        detail: 'Genel veya nöroaksiyel anesteziyle aditif vazodilatasyon yaparak belirgin hipotansiyon oluşturur; ayrıca geri dönüşümlü trombosit agregasyon inhibisyonu yapar.',
        alternative: 'İnfüzyon hızını/zamanlamasını damar cerrahisiyle koordine et (nöroaksiyel ponksiyon öncesi kısa ara/ASRA değerlendirmesi ve yakın MAP izlemi)',
      },
      {
        agent: 'Kronik Yüksek Doz Opioidler & NSAİİ’ler',
        detail: 'Opioid toleransı nedeniyle standart analjezi yetersiz kalır; bazal opioid kesilirse yoksunluk vazospazmı gelişir. Uzun süreli NSAİİ’ler böbrek ve GİS riskini artırır.',
        alternative: 'Kronik bazal opioidi kesmeden sürdür + rejyonal kateter + düşük doz Ketamin (0,2–0,3 mg/kg bolus + 0,1–0,2 mg/kg/sa) + Parasetamol',
      },
      {
        agent: 'Desfluran & Hava Yolu İrritanları (Aktif Ağır Sigara İçicilerinde)',
        detail: 'Hiperreaktif bronşlarda şiddetli öksürük, laringospazm ve bronkospazm tetikler.',
        alternative: 'Sevofluran (bronkodilatör!) veya Propofol TIVA',
      },
    ],
    preferred: [
      {
        agent: 'Adrenalinsiz Sürekli Epidural / Kombine Spinal-Epidural veya Periferik Sinir Kateteri',
        detail: 'Sempatik vazodilatasyonla distal tirbuşon kollateral perfüzyonunu maksimize eder, postoperatif iskemik ve fantom ağrısını keser!',
      },
      {
        agent: 'Sevofluran / Propofol TIVA + Düşük Doz Ketamin + Parasetamol + Gabapentinoid Devamı',
        detail: 'Bronkodilatör, vazodilatör ve multimodal anti-hiperaljezik (NMDA antagonizması ile kronik/fantom ağrı koruması!) kombinasyon sağlar.',
      },
      {
        agent: 'Dengeli İzotonik Kristalloidler (37 °C Isıtılmış) & Düşük Doz Viskozite Koruması',
        detail: 'Normovolemi sağlayarak hemokonsantrasyonu ve kollateral akım stazını önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kalsiyum Kanal Blokerleri (Nifedipin, Amlodipin) & Silostazol / Pentoksifilin',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM (SİLOSTAZOL ASRA’YA DİKKAT!)',
        timing: 'CCB kesilmez; Silostazol nöroaksiyel blok yapılacaksa ASRA’ya göre 48 saat önce kesilir',
        rationale: 'CCB vazospazmı önler; Silostazol (PDE-3 inhibitörü) güçlü antiplatelet etkilidir ve epidural/spinal öncesi 48 sa ara gerektirir!',
      },
      {
        drugClass: 'Aspirin / Klopidogrel (Sekonder Tromboz Koruması veya Geçirilmiş Girişim İçin)',
        action: 'individualize',
        actionLabel: 'ASPİRİN DEVAM · KLOPİDOGREL ASRA’YA GÖRE (5–7 GÜN)',
        timing: 'Nöroaksiyel blok planlanıyorsa Klopidogrel 5–7 gün önce kesilir; Aspirin tek başına nöroaksiyel bloğa engel değildir',
        rationale: 'Spinal/epidural hematom riski ile distal tromboz riskini dengeler.',
      },
      {
        drugClass: 'Kronik Bazal Opioidler & Nöropatik Ağrı Ajanları (Gabapentin, Pregabalin, Duloksetin)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Kesilmeden sabah dozu verilir',
        rationale: 'Ani kesilme akut opioid yoksunluğuna, sempatik fırtınaya ve şiddetli distal vazospazma yol açar!',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Enfekte Dijital Ülser / Islak Gangren (Temiz Elektif veya Protez Non-Vasküler Cerrahi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — Önce Enfeksiyon & Ekstremite Kurtarma Tedavisi',
      detail: 'Sistemik sepsis/protez enfeksiyonu riski nedeniyle önce yara kontrolü, antibiyoterapi ve damar cerrahisi yönetimi tamamlanır.',
    },
    {
      condition: 'Akut Alevlenme (Hızlı İlerleyen İstirahat Ağrısı, Yeni Dijital Nekroz veya Devam Eden Ağır Sigara + Solunum Enfeksiyonu)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — Önce Mutlak Tütün Bırakma & IV İloprost/Ağrı Kontrolü',
      detail: 'Aktif inflamatuvar tromboz fazında elektif cerrahi stresi amputasyon riskini ciddi ölçüde yükseltir.',
    },
    {
      condition: 'Stabil / Remisyonda TAO veya Acil Non-Vasküler Cerrahi Gereksinimi',
      decision: 'proceed',
      decisionLabel: 'SEMPATİK BLOK, NORMOTERMİ & RADYAL ARTER/TURNİKE YASAĞIYLA DEVAM',
      detail: 'Adrenalinsiz rejyonal kateter (veya Sevofluran/TIVA), oda ≥ 22–24 °C, topuk bası koruması ve bazal opioid devamıyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Tütün ve her türlü nikotin/esrar kullanımı (bırakma süresi, günlük miktar) sorgulanır; aktif içicilerde COHb ve KOAH/kronik bronşit taranır.',
        'Dört ekstremite distal nabızları (radyal, ulnar, dorsalis pedis, tibialis posterior), MODİFİYE ALLEN / BARBEAU TESTİ, aktif ülser/gangren, gezici yüzeyel tromboflebit izleri ve önceki amputasyon/fantom ağrısı kaydedilir.',
        'Ağız ve diş muayenesi (TAO’da çok sık görülen ağır periodontal hastalık ve gevşek dişler!) ile bazal periferik nöropati (rejyonal blok öncesi medikolegal kayıt!) mutlaka belgelenir.',
      ],
      diagnosticsAndLabs: [
        'Tam kan sayımı (sigaraya bağlı polisitemi/yüksek Htc = hiperviskozite!), koagülasyon (ASRA kontrolü), böbrek/karaciğer fonksiyonları ve aktif içicide arteriyel kan gazı ko-oksimetrisi (COHb!).',
        'EKG (genç hasta olsa bile ağır sigara + nadir koroner TAO açısından!) ve akciğer grafisi (KOAH/enfeksiyon taraması).',
      ],
      optimizationAndConsults: [
        'Cerrahi ekiple turnikesiz teknik, topukların tamamen boşta bırakılması ve koter plağının sağlam proksimal bölgeye (uyluk/sırt) yerleştirilmesi önceden kararlaştırılır.',
        'Aktif IV İloprost, Silostazol veya Klopidogrel alıyorsa nöroaksiyel blok zamanlaması (ASRA 2025) planlanır; kronik ağrı ekibiyle bazal opioid + multimodal analjezi protokolü kurulur.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Alt ekstremite, pelvis veya alt karın cerrahisinde ADRENALİNSİZ sürekli epidural / kombine spinal-epidural anestezi (veya üst ekstremitede USG kılavuzlu adrenalinsiz brakiyal pleksus kateteri) hem mükemmel analjezi hem de tirbuşon kollaterallerde terapötik vazodilatasyon sağlar!',
        'Genel anestezi gerekiyorsa Sevofluran (bronkodilatör + vazodilatör!) veya Propofol TIVA + düşük doz Ketamin + etkili opioid ile derin, bronkospazmsız anestezi uygulanır (Desfluran’dan kaçın!).',
      ],
      monitoringAndAccess: [
        'Radyal arter hattı yalnızca normal Barbeau/Allen testi varsa düşünülür; üst ekstremite tutulumu varsa KESİNLİKLE TAKILMAZ (gerekirse sağlam femoral/brakiyal arter!).',
        'SpO₂ probu sağlam/en iyi perfüze parmağa veya alın/kulak memesine yerleştirilir (COHb yüksekliğinde gerçek SaO₂ kan gazıyla doğrulanır!). Gezici tromboflebit nedeniyle periferik IV erişim USG kılavuzluğunda sağlam proksimal venden açılır.',
      ],
      airwayManagement: [
        'Ağır periodontal hastalık ve gevşek dişler nedeniyle video laringoskop ve diş koruyucu kullanılır; aktif sigara içicisinde entübasyon derin anestezi + IV Lidokain (1–1,5 mg/kg) ile bronkospazm/laringospazm olmadan yapılır.',
      ],
      inductionAndMaintenance: [
        'Pre-warming (15–30 dk) + 37 °C IV sıvılar + oda ≥ 22–24 °C! Yavaş titre Propofol + Fentanil/Remifentanil + Rokuronyum; derin analjezi ile sempatik vazospazm engellenir.',
        'Hipotansiyon gelişirse önce dengeli ısıtılmış sıvı ve anestezik titrasyonu uygulanır; saf α-agonist (Fenilefrin) yerine gerekirse düşük doz Efedrin veya Dobutamin tercih edilir.',
      ],
      ventilationFluidPosition: [
        'Aktif içicide artmış bronş sekresyonu için nazik aspirasyon, nemlendirilmiş/ısıtılmış gazlar ve yüksek FiO₂ (COHb klirensi için!).',
        'POZİSYON HAYATİDİR: Her iki topuk ve iskemik parmaklar jel yastık/askı ile yataktan TAMAMEN BOŞTA bırakılır; koter dönüş plağı iskemik alt ekstremiteye değil, iyi perfüze gövde/sağlam uyluğa yapıştırılır. Direkt aşırı sıcak pet (termal yanık!) konmaz.',
      ],
      emergenceAndExtubation: [
        'Pürüzsüz, öksürüksüz ve titremesiz ekstübasyon (IV Lidokain / Remifentanil düşük doz / aktif ısıtma!). Post-op titreme gelişirse IV Meperidin 12,5–25 mg ile derhal durdurulur.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU’da aktif ısıtma sürdürülür; el ve ayak parmak renkleri, sıcaklığı, kapiller dolum ve ağrı skoru saatlik izlenir.',
        'Sürekli epidural/periferik kateter 48–72 saat sürdürülerek hem ağrı hem de distal kollateral vazodilatasyon korunur (motor blok olmadan düşük konsantrasyonlu adrenalinsiz Ropivakain/Bupivakain + Fentanil!).',
      ],
      analgesiaStrategy: [
        'Kronik bazal opioid + gabapentinoid KESİLMEZ; üzerine rejyonal kateter + Parasetamol + kısa süreli düşük doz Ketamin eklenir. Daha önce amputasyonu olan hastada fantom ekstremite ağrısı alevlenmesine karşı epidural/ketamin çok etkilidir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif dönemde hastanın gizlice sigara içmesi (veya nikotin bandı yapıştırılması!) akut greft/kollateral trombozu yapar → kesin tütün/nikotin yasağı ekibe ve hastaya hatırlatılır; CCB ve antiplateletler zamanında yeniden başlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'buerger-vs-pad-vs-raynaud',
      title: 'Klinik Karşılaştırma: Buerger (TAO) vs Aterosklerotik PAD vs Raynaud Fenomeni',
      badge: 'Ayırıcı Yönetim',
      tone: 'indigo',
      items: [
        'Buerger Hastalığı (TAO · ORPHA:36258): < 45–50 yaş ağır tütün/nikotin kullanıcısı; proksimal nabızlar normal ama diz altı VE dirsek altı (%40–50 EL!) tıkalı (tirbuşon kollateral) + %40 gezici tromboflebit + %40–50 Raynaud + kötü ağız hijyeni. Ana odak: Nikotin/NRT ✕, bozuk Allen testinde radyal arter ✕, adrenalinsiz sempatik/epidural blok altın standart, topuk boşta!',
        'Aterosklerotik PAD: > 55–60 yaş, diyabet/HT/hiperlipidemi, diffüz büyük-orta damar plağı ve > %50 gizli KAH/karotis/böbrek hastalığı! Ana odak: MINS (24/48 sa hs-cTn), Statin + Aspirin devam, polivasküler kardiyak koruma, turnike yasağı.',
        'Raynaud Fenomeni: Primerde yapısal tıkanma yok (soğukla geri dönüşlü vazospazm); sekonderde en sık Sistemik Skleroz (mikrostomi zor hava yolu, GERD/RSI, ILD/PAH, steroidle tetiklenen Skleroderma Renal Krizi!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / PACU Akut Distal Ekstremite İskemisi & Şiddetli Vazospazm / Tromboz Krizi',
    subtitle: 'Tirbuşon Kollateral Kapanmasında İlk Dakikalar — Akımı Yeniden Açma Protokolü',
    triggers: [
      'Hipotermi, postoperatif titreme veya soğuk IV sıvılar',
      'Fark edilmemiş sıkı bandaj/alçı, yanlışlıkla uygulanan radyal arter hattı veya turnike',
      'α-vazopresör infüzyonu, ağrı/opioid yoksunluğu veya gizli post-op sigara/nikotin kullanımı',
    ],
    recognition: [
      'El veya ayak parmaklarında ani solukluk, mermerleşme (mottling), morarma, buz gibi soğuma ve kapiller dolum kaybı',
      'Uyanık hastada dayanılmaz zonklayıcı distal istirahat ağrısı, yeni parestezi veya motor kayıp (akut ekstremite tehdidi!)',
      'Doppler’de önceden alınan distal/dijital sinyalin kaybolması',
    ],
    immediateSteps: [
      '1. MEKANİK & FARMAKOLOJİK TETİKLEYİCİYİ DERHAL KALDIR: İlgili ekstremitedeki radyal arter kateterini HEMEN ÇEK, tüm sıkı sargı/pansuman/alçıyı gevşet, etkilenen ekstremiteyi kalp seviyesinin hafif altında (hafif bağımlı pozisyon!) ve topuk boşta tut, α-vazopresörleri kes/değiştir!',
      '2. AGRESİF ISITMA + SEMPATOLİZ + AĞRI KONTROLÜ: Oda sıcaklığını ≥ 24 °C yap, aktif sıcak hava battaniyesi + 37 °C dengeli IV kristalloid ile normovolemi sağla, titreme varsa IV Meperidin 12,5–25 mg ver ve mevcut epidural/periferik kateterden ADRENALİNSİZ lokal anestezik bolusuyla (veya yeni USG kılavuzlu sempatik blokla) vazodilatasyon sağla!',
      '3. ACİL DAMAR CERRAHİSİ & ANTİTROMBOTİK / PROSTASİKLİN KURTARMA: Cerrahi kanama kontrendikasyonu yoksa IV Heparin (50–80 Ü/kg bolus, aPTT 1,5–2x) + topikal/IV Nitrogliserin veya Damar Cerrahisi ile IV İloprost infüzyonunu başlat; akut tromboz/emboli dışlaması için acil Doppler USG/anjiyografi planla!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=bronchospasm',
    portalEmergencyLabel: 'İntraoperatif Bronkospazm Acil Protokolünü Aç (Ağır İçici)',
  },
  quickChecklist: [
    'Tütün ve her türlü NİKOTİN (bant/sakız/e-sigara dahil!) yasağı teyit edildi; aktif içicide COHb (ko-oksimetri!) ve bronkospazm hazırlığı yapıldı',
    'Modifiye Allen / Barbeau testi ve dört ekstremite nabızları muayene edildi; bozuk testte radyal arter kanülasyonu ile tüm etkilenen ekstremitelerde turnike/Esmarch dışlandı',
    'Uygun cerrahide ADRENALİNSİZ sürekli epidural / periferik kateter (ASRA 2025: Silostazol 48 sa, Klopidogrel 5–7 gün kontrolü!) planlandı',
    'Oda ≥ 22–24 °C, 37 °C IV/yıkama sıvıları, topukları tamamen boşta bırakan jel pedler, sağlam bölgeye koter plağı ve gevşek dişler için VL/diş koruyucu hazırlandı',
    'Kronik bazal opioid + gabapentinoid + CCB ameliyat sabahı verildi; α-vazopresörler kısıtlanıp normovolemi + multimodal analjezi (Ketamin + Parasetamol) kuruldu',
  ],
  contextualLinks: [
    {
      label: 'Raynaud Fenomeni (Sekonder Dijital Vazospazm & Kesin Normotermi)',
      href: '#arac=comorbidities&sub=raynaud-phenomenon',
      badge: 'Vasküler',
    },
    {
      label: 'Periferik Arter Hastalığı — PAD (Aterosklerotik vs TAO Farkı & Turnike Yasağı)',
      href: '#arac=comorbidities&sub=peripheral-artery-disease',
      badge: 'Vasküler',
    },
    {
      label: 'Yüzeyel Tromboflebit (TAO’da %40 Gezici Tromboflebit & IV Erişim)',
      href: '#arac=comorbidities&sub=superficial-thrombophlebitis',
      badge: 'Vasküler',
    },
    {
      label: 'KOAH (Ağır Sigara İçicisinde Bronkospazm & Hava Yolu Yönetimi)',
      href: '#arac=comorbidities&sub=copd',
      badge: 'Solunum',
    },
    {
      label: 'İntraoperatif Bronkospazm Acil Protokolü',
      href: '#arac=emergencies&sub=bronchospasm',
      badge: 'Acil Kriz',
    },
    {
      label: 'Ketamin Protokolü (Kronik İskemik Ağrı, Opioid Toleransı & Fantom Koruması)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
    {
      label: 'Nitrogliserin Protokolü (Distal Vazospazm Kurtarma)',
      href: '#tedavi=glyceryl-trinitrate',
      badge: 'İlaç',
    },
    {
      label: 'Heparin Protokolü (Akut Ekstremite Trombozu Kurtarma)',
      href: '#tedavi=heparin',
      badge: 'İlaç',
    },
    {
      label: 'Lidokain Protokolü (Adrenalinsiz Blok & Derin İndüksiyonda Hava Yolu Refleks Baskılama)',
      href: '#tedavi=lidocaine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Fazeli B, Poredos P, Patel M, Klein-Weigel P, et al. Milestones in thromboangiitis obliterans: a position paper of the VAS-European Independent Foundation in Angiology/Vascular Medicine. Int Angiol. 2021;40(5):395-408.',
      type: 'guideline',
      note: 'TAO (Buerger) güncel tanı/klinik profili, nikotin/tütün ve periodontal hastalık ilişkisi, topuk bası yarası amputasyon riski ve IV İloprost kanıtları.',
    },
    {
      citation:
        'Olin JW. Thromboangiitis obliterans (Buerger’s disease). N Engl J Med. 2000;343(12):864-869 & Cacione DG, et al. Cochrane Database Syst Rev. 2020 (Pharmacological treatment for Buerger’s disease).',
      type: 'guideline',
      note: 'Olin tanı kriterleri, üst ekstremite tutulumu, nikotin replasman ürünlerinin dahi hastalığı tetiklemesi ve IV İloprost üstünlüğü.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Thromboangiitis Obliterans (Buerger Disease) & Orphanet ORPHA:36258.',
      type: 'textbook',
      note: 'Adrenalinsiz rejyonal/sempatik blok avantajı, radyal arter/turnike yasağı, COHb ko-oksimetri tuzağı, normotermi ve kronik iskemik ağrı/opioid toleransı yönetimi.',
    },
  ],
};
