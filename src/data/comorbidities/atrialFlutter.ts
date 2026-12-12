import { ComorbidityDefinition } from '../../types/comorbidities';

export const atrialFlutter: ComorbidityDefinition = {
  id: 'atrial-flutter',
  name: 'Atriyal Flutter (AFl — Tipik Testere Dişi & 2:1 “150/dk Tuzağı”)',
  englishName:
    'Atrial Flutter (Typical CTI-Dependent & Atypical Macro-Reentry) — 150 bpm Trap, 1:1 Conduction Risk & Low-Energy Cardioversion',
  shortCode: 'Atriyal Flutter',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'Atriyal Flutter',
    'Atrial Flutter',
    'AFl',
    'Flutter',
    'Testere Dişi',
    '2:1 Flutter',
    '4:1 Flutter',
    '150/dk Taşikardi',
    'Kavotriküspit İstmus',
    'CTI',
    'Aritmi',
  ],
  tags: [
    { label: 'KH ≈ 150/dk Düzenli Dar QRS = 2:1 Flutter Dışla!', tone: 'rose' },
    { label: 'İnme / OAC / Nöroaksiyel Kuralları = AF İle AYNI', tone: 'amber' },
    { label: 'Düşük Enerjili Şok (50–100 J) > %95 Başarılı', tone: 'sky' },
    { label: 'Tek Başına Sınıf IC (Flekainid) = 1:1 İletim Riski!', tone: 'indigo' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · ESC SVT 2019 · ESC AF 2024 · ACC/AHA/HRS · Stoelting’s 8. Baskı',
  summary:
    'Atriyal flutter (AFl), tipik olarak sağ atriyumdaki **kavotriküspit istmus (CTI)** etrafında dönen bir makro-reentry devresine bağlı, **~300 atım/dk** hızlı düzenli atriyal aktivite (DII/III/aVF’de kesintisiz **negatif testere dişi `F` dalgaları**) ile karakterizedir. Anestezide dört kritik özelliğiyle öne çıkar: (1) En sık **2:1 AV iletimle tam ~150/dk** düzenli dar QRS hızında ortaya çıkar ve kolayca sinüs taşikardisi veya SVT sanılır; (2) **Tromboembolizm, CHA₂DS₂-VA, PAUSE/BRIDGE DOAC-Varfarin kesintisi ve nöroaksiyel blok güvenlik pencereleri Atriyal Fibrilasyon ile BİREBİR AYNIDIR**; (3) Farmakolojik hız kontrolü AF’den daha zordur, ancak **düşük enerjili senkronize kardiyoversiyona (50–100 J bifazik)** > %95 yanıt verir; (4) **Atropin, sempatomimetikler veya AV bloker olmadan verilen Sınıf IC antiaritmikler (Flekainid/Propafenon)** ani **1:1 iletime (250–300/dk!)** ve dolaşım kollapsına yol açabilir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) AV DÜĞÜM BLOKERİ OLMADAN TEK BAŞINA SINIF IC ANTİARİTMİK (FLEKAİNİD / PROPAFENON) VERME — ATRİYAL HIZI YAVAŞLATIP ANİ 1:1 VENTRİKÜLER İLETİME (200–250/dk GENİŞ QRS & ŞOK/VF) YOL AÇAR (ESC 2019 SINIF III)! 2) ATRİYAL FLUTTER’DA İNME RİSKİ AF İLE AYNIDIR: SÜRESİ > 24 SAAT (ESC 2024) VEYA BELİRSİZ STABİL FLUTTER’DA TEE İLE TROMBÜS DIŞLANMADAN / 3 HAFTA OAC OLMADAN ELEKTİF KARDİYOVERSİYON YAPMA! 3) ATROPİN VE SEMPATOMİMETİKLER 4:1 FLUTTER’I ANİDEN 2:1 VEYA 1:1 İLETİME FIRLATABİLİR — SUGAMMADEKS & FENİLEFRİN KULLAN!',
  },
  ecgStrips: [
    {
      patternId: 'atrial-flutter',
      tabLabel: '4:1 Klasik Testere Dişi (75/dk)',
      title: 'Kalibreli EKG — Tipik Atriyal Flutter (4:1 AV İletim · Testere Dişi)',
      leadLabel: 'Derivasyon II (DII)',
      heartRateLabel: 'Atriyal: 300/dk · Ventrikül: 75/dk (4:1)',
      keyFinding: 'Kesintisiz Negatif Testere Dişi F-Dalgaları (F–F = 200 ms) · İzoelektrik Çizgi Yok · Dar QRS',
      metrics: [
        { label: 'Atriyal (F) Hızı', value: '300 atım/dk (F–F = 200 ms = Tam 1 Büyük Kare!)', highlight: true },
        { label: 'Ventrikül Hızı', value: '75 atım/dk (4:1 İletim · R–R = 800 ms = 4 Büyük Kare)', highlight: true },
        { label: 'Tipik Morfoloji', value: 'DII/III/aVF Negatif Testere Dişi · V1 Pozitif F' },
        { label: 'Kardiyoversiyon', value: 'Düşük Enerjide (50–100 J Bifazik) > %95 Başarılı!' },
      ],
      caption:
        'Tipik saat yönünün tersine (CTI-bağımlı) atriyal flutter’da DII/III/aVF derivasyonlarında izoelektrik hat olmaksızın ardışık negatif testere dişi F dalgaları (tam 1 büyük kare = 200 ms = 300/dk) izlenir. 4:1 blokta her QRS arasında 3 net F dalgası seçilir.',
    },
    {
      patternId: 'atrial-flutter-2to1',
      tabLabel: '2:1 “150/dk Tuzağı”',
      title: 'Kalibreli EKG — 2:1 Atriyal Flutter (“150/dk Düzenli Dar QRS Tuzağı!”)',
      leadLabel: 'Derivasyon II (Acil Monitör)',
      heartRateLabel: 'Atriyal: 300/dk · Ventrikül: TAM 150/dk (2:1)',
      keyFinding: 'Cetvelle Çizilmiş Gibi Sabit R–R = 400 ms (150/dk) · 2. F-Dalgası QRS/T İçinde Gizli!',
      metrics: [
        { label: 'Ventrikül Hızı', value: 'TAM 150 atım/dk (R–R = 400 ms = 2,0 Büyük Kare!)', highlight: true },
        { label: 'Klinik Tuzak', value: 'Sinüs Taşikardisi veya AVNRT Sanılır — Sabit 150’de Şüphelen!', highlight: true },
        { label: 'Tanısal Manevra', value: 'Vagal Manevra / IV Adenozin → Geçici Blokla F-Dalgalarını Açar!' },
        { label: 'İnstabil Tedavi', value: 'Anında Senkronize Kardiyoversiyon (50–100 J Bifazik)!' },
      ],
      caption:
        'Yeni başlangıçlı veya yetersiz bloklu atriyal flutter’ın en sık prezantasyonu 2:1 iletimdir (300 ÷ 2 = 150/dk). İkinci F dalgası QRS veya T dalgasının içine gömüldüğünden monitörde kolayca Sinüs Taşikardisi ya da AVNRT sanılır; vagal manevra veya IV Adenozin flutter’ı durdurmasa da geçici 4:1 blok yaratarak alttaki testere dişini açığa çıkarır.',
    },
  ],
  cockpitHighlights: [
    {
      label: 'Yatak Başı 150/dk Kuralı',
      value: 'SABİT ~150/dk DAR QRS = 2:1 FLUTTER?',
      detail: 'Vagal manevra veya IV Adenozin (monitör kaydı açık!) geçici AV blokla gizli testere dişini ortaya çıkarır',
      tone: 'rose',
    },
    {
      label: 'İnstabil / Akut Şok',
      value: '50–100 J SENKRONİZE KARDİYOVERSİYON',
      detail: 'Atriyal flutter AF’den çok daha düşük enerjide (50–100 J bifazik) > %95 sinüs ritmine döner!',
      tone: 'sky',
    },
    {
      label: 'Antikoagülasyon & Nöroaksiyel',
      value: 'AF İLE BİREBİR AYNI (CHA₂DS₂-VA · PAUSE)',
      detail: 'Spinal/epidural öncesi Apiksaban/Rivaroksaban ≥ 72 sa, Dabigatran ≥ 72–96 sa, Varfarin INR ≤ 1,4!',
      tone: 'amber',
    },
    {
      label: '1:1 İletim Felaketi',
      value: 'ATROPİN & TEK BAŞINA SINIF IC YASAK!',
      detail: 'Atropin, Efedrin veya AV bloker olmadan Flekainid/Propafenon 300/dk’ya varan 1:1 iletim yapabilir!',
      tone: 'indigo',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ventrikül Hızı & AV İletim Oranı',
      direction: 'down',
      target: 'İstirahat < 100–110/dk (3:1 / 4:1 blok) · 2:1 (150/dk) ve 1:1 iletimden mutlak kaçın',
      rationale:
        'Atriyal flutter’da AV blok oranı sempatik tonusa çok duyarlıdır; ani 4:1 → 2:1 sıçraması kalp hızını bir saniyede 75’ten 150/dk’ya ikiye katlayarak ciddi hipotansiyon ve iskemi yaratır!',
    },
    {
      parameter: 'Preload & Övolemi',
      direction: 'stable',
      target: 'Övolemi (Atriyal kasılma katkısı azalmış/bozulmuştur)',
      rationale:
        '300/dk atriyal aktivite mekanik olarak verimsizdir; hipovolemi hem doluşu düşürür hem de sempatik deşarjla 4:1 bloğu 2:1’e kırar.',
    },
    {
      parameter: 'Vazopresör & Reversal Seçimi',
      direction: 'avoid_swing',
      target: 'Fenilefrin / Noradrenalin (Efedrin Yerine!) · Sugammadeks (Atropin Yerine!)',
      rationale:
        'Atropin ve β₁-agonistler AV düğüm refrakter periyodunu kısaltarak 2:1 hatta 1:1 ventriküler yanıt tetikler; Fenilefrin ise refleks vagal etkiyle AV bloğu korur.',
    },
    {
      parameter: 'Elektrolit Dengesi',
      direction: 'up',
      target: 'K⁺ ≥ 4,0 mEq/L · Mg²⁺ ≥ 2,0 mg/dL',
      rationale:
        'Atriyal ektopiyi ve flutter’ın AF/hızlı 2:1 iletime kaymasını önler.',
    },
  ],
  pathophysiologyPoints: [
    'Makro-Reentry Devresi (Tipik vs Atipik): **Tipik (%90) Atriyal Flutter**, sağ atriyumda triküspit anülüs ile inferior vena kava arasındaki **kavotriküspit istmus (CTI)** üzerinden dönen sabit bir makro-reentry halkasıdır (saat yönünün tersine dönüşte DII/III/aVF’de kesintisiz negatif testere dişi `F` dalgaları, V1’de pozitif `F`). **Atipik Flutter** ise geçirilmiş kardiyak cerrahi/atriyotomi skarı (Fontan, ASD/TOF onarımı, AF ablasyonu!) çevresinde döner ve kateter ablasyonu daha komplekstir.',
    'Neden Hız Kontrolü AF’den Daha Zordur?: Atriyal fibrilasyonda çok sayıda düzensiz uyarı AV düğüme birbirini bloke edecek şekilde (gizli iletim — concealed conduction) çarparak hızı kısmen frenler. Flutter’da ise düzenli 300/dk dalgalar AV düğümü senkronize uyardığı için β-bloker veya KKB ile hızı düşürmek AF’ye göre daha yüksek doz gerektirir; buna karşılık düzenli tek makro-reentry halkası olduğu için **50–100 J düşük enerjili senkronize şokla** veya **CTI kateter ablasyonuyla (> %95 kür!)** kolayca sonlanır.',
    'Eşdeğer İnme Riski & AF Birlikteliği: Atriyal flutter hastalarının > %50’sinde zamanla paroksismal AF de eşlik eder ve flutter sırasındaki LAA stazı AF’ye benzer tromboembolizm riski taşır — bu nedenle antikoagülasyon (**CHA₂DS₂-VA**) ve kardiyoversiyon (< 24 sa / TEE / 3 hafta OAC) kuralları **AF ile tamamen özdeştir** (ESC SVT 2019 & ESC AF 2024).',
  ],
  severityClassification: {
    title: 'Atriyal Flutter İletim Profilleri & Perioperatif Anlamı (ESC SVT 2019)',
    rows: [
      {
        stage: 'Kontrollü 4:1 (75/dk) veya Değişken Bloklu Stabil Atriyal Flutter',
        criteria: 'Ventrikül hızı 60–100/dk · Hemodinami stabil · Planlı antikoagülasyon kesintisi yapılmış',
        anestheticImplication:
          'Elektif cerrahi ertelenmez. Kronik AV blokerler (β-bloker/Diltiazem) sabah devam edilir; intraoperatif sempatik pik ve Atropin’den (4:1 → 2:1 sıçrama!) mutlak kaçınılır.',
      },
      {
        stage: '2:1 İletimli Hızlı Atriyal Flutter (KH ~140–160/dk) veya Yeni Tanı Kontrolsüz Flutter',
        criteria: 'İstirahat KH ≈ 150/dk · Efor dispnesi, çarpıntı veya yetersiz hız kontrolü',
        anestheticImplication:
          'Elektif cerrahi ertelenir! Hız kontrolü, antikoagülasyon (CHA₂DS₂-VA), TTE ve tipik CTI flutter’da küratif **kateter ablasyonu (> %95 başarı!)** değerlendirilir.',
      },
      {
        stage: '1:1 İletimli Atriyal Flutter (240–300/dk!) veya Hemodinamik İnstabil 2:1 Flutter',
        criteria: 'Sınıf IC ilaç (AV bloker olmadan), yüksek katekolamin/tirotoksikoz, WPW veya Atropin sonrası ani 200–300/dk (sıklıkla geniş aberan QRS!) + şok',
        anestheticImplication:
          'Hayatı tehdit eden acildir! İlaçla vakit kaybetmeden **ANINDA SENKRONİZE KARDİYOVERSİYON (50–100 J bifazik; nabızsız/VF ise 200 J defibrilasyon!)** uygulanır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Düzenli Dar QRS Taşikardi Tam ~150/dk Civarındaysa Aksi Kanıtlanana Kadar 2:1 Atriyal Flutter’dır!',
      content:
        'Sinüs taşikardisi ağrı/sıvı değişimine göre kademeli oynar; 2:1 Atriyal Flutter ise 145–155/dk bandında çivili gibi sabit kalır. Şüphede 12-derivasyon EKG çek veya monitör kaydı açıkken vagal manevra / **IV Adenozin** uygula (geçici AV blokla alttaki testere dişi F dalgaları netleşir!).',
    },
    {
      number: 2,
      title: 'İnme & Antikoagülasyon Kurallarını Asla Hafife Alma: CHA₂DS₂-VA, PAUSE/BRIDGE ve ASRA Nöroaksiyel Penceresi AF İle Aynıdır!',
      content:
        'Rutin heparin köprüleme yapılmaz (mekanik kapak/yüksek trombotik risk hariç); **nöroaksiyel blok öncesi DOAC ≥ 72–96 sa, Varfarin INR ≤ 1,4** şarttır. Süresi **> 24 saat (ESC 2024)** veya bilinmeyen stabil flutter’da TEE/3 hafta OAC olmadan elektif kardiyoversiyon YAPILMAZ!',
    },
    {
      number: 3,
      title: 'İntraoperatif 4:1 → 2:1 (veya 1:1) Sıçramayı Önle: Kronik β-Bloker Devam + Sugammadeks + Fenilefrin!',
      content:
        'Ameliyathanede Atropin/Neostigmin, Efedrin, Ketamin veya yüzeyel anestezi AV düğüm iletimini aniden hızlandırıp sakin 75/dk flutter’ı 150/dk (hatta 300/dk!) krizine sokar. Hipotansiyonda **Fenilefrin/Noradrenalin**, kas gevşetici reversalinde **Sugammadeks** standart olmalıdır.',
    },
    {
      number: 4,
      title: 'İnstabil Flutter’da Düşük Enerjili (50–100 J) Senkronize Şok Hayat Kurtarır — Tek Başına Flekainid/Propafenon Öldürür!',
      content:
        'Hemodinamik bozulmada 50–100 J bifazik senkronize kardiyoversiyon > %95 anında sinüse döndürür. Stabil hız kontrolünde **IV Esmolol** veya (LVEF ≥ %40 ise) **IV Diltiazem** kullanılır; **AV düğüm blokeri olmadan Flekainid/Propafenon** kesinlikle kontrendikedir (1:1 iletim felaketi!).',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'AV Düğüm Hız Kontrol İlaçları (β-Blokerler, Diltiazem, Verapamil, Digoksin)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI MUTLAKA DEVAM',
        timing: 'Sabah az su ile ver (kesme!)',
        rationale:
          'Kesilmesi 4:1 bloğu kırarak indüksiyonda ani 2:1 (150/dk) veya 1:1 ventriküler yanıta yol açar.',
      },
      {
        drugClass: 'DOAC’lar (Apiksaban, Rivaroksaban, Edoksaban, Dabigatran) & Varfarin',
        action: 'hold',
        actionLabel: 'PAUSE / ASRA PROTOKOLÜNE GÖRE KES (AF İLE AYNI)',
        timing:
          'Düşük/orta cerrahi DOAC: 1 gün · Yüksek kanama: 2 gün · NÖROAKSİYEL BLOK: DOAC ≥ 72–96+ sa · Varfarin: 5 gün (INR ≤ 1,4)',
        rationale:
          'Atriyal flutter’ın tromboembolizm ve perioperatif kanama dengesi Atriyal Fibrilasyon ile aynıdır; rutin heparin köprüleme yapılmaz.',
      },
    ],
    avoid: [
      {
        agent: 'AV Düğüm Blokeri Olmadan Tek Başına Sınıf IC Antiaritmikler (Flekainid, Propafenon) — ESC 2019 Sınıf III!',
        detail:
          'Atriyal flutter hızını 300’den ~200–220/dk’ya düşürerek AV düğümden 1:1 iletime (220/dk geniş aberan QRS ve şok/VF!) neden olur!',
        alternative: 'Eşzamanlı β-bloker / Diltiazem veya Senkronize Kardiyoversiyon / IV İbutilid',
      },
      {
        agent: 'HFrEF (LVEF < %40) veya Dekompanse KKY’de IV Verapamil / Diltiazem',
        detail:
          'Ciddi negatif inotropi ile akut kardiyojenik şok tetikler.',
        alternative: 'IV Amiodaron (veya hemodinami bozulduysa 50–100 J Senkronize Kardiyoversiyon)',
      },
      {
        agent: 'Rutin Atropin / Glikopirolat (Neostigmin Reversali Dahil!) & Pre-Eksite Flutter’da AV Blokerler',
        detail:
          'Atropin AV düğüm vagal frenini kaldırarak 4:1 flutter’ı aniden 2:1 (150/dk) veya 1:1 (300/dk!) taşikardiye çevirebilir!',
        alternative: 'Roküronyum / Sugammadeks · Hipotansiyonda Fenilefrin / Noradrenalin',
      },
    ],
    caution: [
      {
        agent: 'Sempatomimetikler (Efedrin, Ketamin, Hızlı Desfluran Artışı, Adrenalinli Lokal Anestezik)',
        detail:
          'AV iletim oranını 4:1’den 2:1’e hızlandırarak ani taşikardi ve miyokard iskemisi tetikler.',
      },
      {
        agent: 'IV İbutilid / Dofetilid (Farmakolojik Kardiyoversiyon)',
        detail:
          'Flutter’ı sinüse döndürmede çok etkilidir (%60–75) ancak QTc uzaması ve **Torsades de Pointes (%2–4)** riski taşır → K⁺/Mg²⁺ yüksek tutulur, sürekli EKG ve defibrilatör hazır bulundurulur (HFrEF/uzun QTc’de kaçın!).',
      },
    ],
    preferred: [
      {
        agent: 'İnstabil veya Uygun (< 24 sa / TEE Negatif) Akut Flutter: Senkronize Kardiyoversiyon (50–100 J Bifazik!)',
        detail: 'AF’ye kıyasla çok daha düşük enerjide > %95 anında sinüs ritmine dönüş sağlar.',
      },
      {
        agent: 'İntraoperatif Stabil 2:1 Hız Kontrolü (LVEF ≥ %40): IV Esmolol (0,5 mg/kg bolus + 50–200 mcg/kg/dk) veya IV Diltiazem',
        detail: 'Hız kontrolü AF’den daha yüksek titrasyon gerektirebilir; Esmolol kısa yarı ömrüyle genel anestezi altında en güvenli titre edilir.',
      },
      {
        agent: 'Anestezi & Hemodinami: Propofol / Sevofluran + Opioid · Fenilefrin / Noradrenalin · Roküronyum / Sugammadeks',
        detail: 'AV düğüm hızlanmasını ve 4:1 → 2:1 blok kırılmasını önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'İyi Kontrollü Kronik Atriyal Flutter (KH < 100–110/dk, Semptomsuz, Uygun OAC Kesintisi Yapılmış)',
      decision: 'proceed',
      decisionLabel: 'ELEKTİF CERRAHİ ERTELENMEZ',
      detail:
        'Kronik AV blokerler ameliyat sabahı verilerek ve PAUSE/ASRA antikoagülasyon kesintisi doğrulanarak güvenle ilerlenir.',
    },
    {
      condition: 'Kontrolsüz 2:1 Atriyal Flutter (İstirahat KH ≈ 150/dk), Yeni Saptanan Flutter veya Dekompanse KKY / İskemi (Elektif Cerrahi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · KARDİYOLOJİ / ABLASYON',
      detail:
        'Hız kontrolü, CHA₂DS₂-VA bazlı antikoagülasyon, TTE ve tipik CTI flutter’da yüksek kürlü (> %95) kateter ablasyonu değerlendirilmelidir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Flutter süresi, daha önce 2:1 / 1:1 hızlı atak veya senkop öyküsü, eşlik eden AF/KKY/konjenital cerrahi skarı (ASD/TOF/Fontan!), **CHA₂DS₂-VA** skoru ve **son DOAC / Varfarin doz saati** sorgulanır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: DII/III/aVF negatif testere dişi F dalgaları, AV iletim oranı (4:1 vs 2:1), QRS genişliği (WPW/BBB) ve QTc.',
        'Serum **K⁺**, **Mg²⁺**, **CrCl** (DOAC klirensi), Varfarin varsa **INR** (≤ 1,4), yeni/hızlı flutter’da **TSH** ve **TTE**.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Nöroaksiyel blok (spinal/epidural) yalnızca **DOAC (≥ 72–96 sa) ve Varfarin (INR ≤ 1,4)** pencereleri yazılı doğrulandıktan sonra uygulanır.',
        'Genel anestezide katekolamin piklerini bastıran dengeli teknik (Propofol/Sevofluran + Remifentanil/Fentanil + **Roküronyum/Sugammadeks**) tercih edilir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (**DII** testere dişi F dalgası takibi + **V5** iskemi takibi); hızlı 2:1 flutter öyküsünde defibrilatör hazır bulundurulur.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon ve cerrahi uyarıda yeterli anestezi derinliği + opioid ile sempatik 4:1 → 2:1 sıçramasını önle; hipotansiyonda Efedrin yerine **Fenilefrin/Noradrenalin** kullan.',
        'İntraoperatif aniden tam ~150/dk düzenli dar QRS gelişirse hemen **2:1 Atriyal Flutter** düşün!',
      ],
      emergenceAndExtubation: [
        'Uyanmada ağrı, hipoksi ve özellikle **Atropin/Neostigmin** 4:1 flutter’ı hızla 2:1 (150/dk) atağa sokar → **Sugammadeks** + etkin multimodal analjezi ile ekstübe et.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Kronik AV blokerler kesintisiz devam edilir; DOAC/Varfarin yeniden başlama zamanı cerrahi kanama riskine göre (24–72 sa) planlanır. Yeni gelişen intra/post-op flutter’da kardiyoloji (CHA₂DS₂-VA OAC & CTI ablasyon) konsültasyonu istenir.',
      ],
    },
  },
  crisisProtocol: {
    title: 'İntraoperatif Akut 2:1 (150/dk) veya 1:1 (250–300/dk) Atriyal Flutter Protokolü',
    subtitle: 'İnstabilse Anında 50–100 J Senkronize Şok · Stabilse Tetikleyici + Esmolol / Diltiazem (Sınıf IC Tek Başına YASAK!)',
    triggers: [
      'Atropin / Neostigmin reversali, Efedrin, Ketamin, adrenalinli lokal anestezik veya yüzeyel anestezi',
      'Kronik β-bloker/Diltiazem’in ameliyat sabahı atlanması',
      'Hipovolemi/kanama, hipoksi/hiperkapni, hipokalemi veya AV blokersiz Sınıf IC ilaç (1:1 iletim!)',
    ],
    recognition: [
      'Ani başlayan, cetvelle çizilmiş gibi sabit **~150/dk** düzenli dar QRS (2:1 Flutter) veya **200–300/dk** (sıklıkla geniş aberan QRS = 1:1 Flutter!) + hipotansiyon/iskemi.',
      'DII/III/aVF’de testere dişi F dalgaları (şüphede ve hasta stabilse IV Adenozin geçici blokla F dalgalarını açığa çıkarır!).',
    ],
    immediateSteps: [
      '1) %100 O₂ ver, anestezi derinliğini artır, cerrahi kanama/hipovolemiyi kontrol et ve DEFİBRİLATÖRÜ derhal hazırla (SYNC tuşu açık!).',
      '2) HEMODİNAMİK İNSTABİLİTE (KB < 90, şok, akut iskemi, akciğer ödemi) VEYA 1:1 İLETİM (> 200/dk): Süreyi beklemeden **ANINDA SENKRONİZE KARDİYOVERSİYON (50–100 J bifazik!)** uygula (gerekirse 120–150 J’ye çık; nabızsız/VF ise 200 J defibrilasyon!).',
      '3) STABİL 2:1 FLUTTER (150/dk) + **LVEF ≥ %40**: Hipovolemi/ağrı/K⁺/Mg²⁺ düzelt + **IV Esmolol** (0,5 mg/kg yavaş bolus + 50–200 mcg/kg/dk; Flutter’da AF’den yüksek doz gerekebilir!) veya bronkospazmda **IV Diltiazem** (0,25 mg/kg 2 dk’da) + adjuvan **IV MgSO₄ 2 g**.',
      '4) STABİL 2:1 FLUTTER + **HFrEF (LVEF < %40)**: Diltiazem/Verapamil YASAK → **IV Amiodaron** (150 mg / 10 dk → 1 mg/dk) + vazopresör desteği.',
      '5) Süresi **> 24 saat (ESC 2024)** veya bilinmeyen stabil flutter’da TEE/3 hafta OAC olmadan elektif kardiyoversiyon YAPMA; süresi kesin < 24 saat veya antikoagüle ise elektif 50–100 J senkronize şok (veya IV İbutilid) uygulanabilir.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler & Kardiyoversiyon Acil Protokolünü Aç',
  },
  specialFocusBlocks: [
    {
      id: 'afl-150-rule-and-ablation-pearl',
      title: 'Klinik İnciler: “150/dk Kuralı” · Konjenital Cerrahi Skar Flutter’ı · Küratif CTI Ablasyonu',
      badge: 'ESC SVT 2019 & Stoelting’s',
      tone: 'amber',
      items: [
        'Ameliyathanede “150/dk Kuralı”: Monitörde kalp hızı 145–155/dk bandında cetvelle çizilmiş gibi sabit seyrediyorsa (ağrıya/sıvıya tepkiyle dalgalanmıyorsa!) aksini kanıtlayana kadar **2:1 Atriyal Flutter** kabul et — körlemesine sadece sıvı vermek yerine 12-derivasyon EKG çek!',
        'Konjenital Kalp Cerrahisi Geçirmiş Erişkinler (ASD · TOF · Fontan · Mustard/Senning): Atriyotomi skarına bağlı **İntra-Atriyal Reentrant Taşikardi (Atipik Flutter)** çok sıktır; atriyal hız skar nedeniyle 300 yerine **200–250/dk** olabileceğinden **1:1 iletim ve ani kollaps riski** tipik flutter’dan bile yüksektir!',
        'Neden Elektif Hastada CTI Ablasyonu Değerlendirilir?: Tipik kavotriküspit istmus bağımlı flutter’da radyofrekans kateter ablasyonunun tek işlemde kür oranı **> %95**’tir (ESC 2019 Sınıf I) — tekrarlayan semptomatik flutter’da ilaç yerine kesin çözümdür.',
      ],
    },
  ],
  quickChecklist: [
    'Sabit ~150/dk düzenli dar QRS taşikardide 2:1 Atriyal Flutter dışlandı (12-derivasyon EKG / gerekirse vagal veya Adenozin tanısal manevrası).',
    'CHA₂DS₂-VA, PAUSE/BRIDGE DOAC-Varfarin kesintisi ve ASRA nöroaksiyel blok güvenlik süreleri (DOAC ≥ 72–96 sa, INR ≤ 1,4) Atriyal Fibrilasyon ile aynı titizlikle uygulandı.',
    'Kronik AV düğüm blokerleri ameliyat sabahı verildi; AV bloker olmadan tek başına Sınıf IC antiaritmikten (1:1 iletim felaketi!) kaçınıldı.',
    '4:1 → 2:1/1:1 sıçramasını önlemek için Atropin/Neostigmin yerine Sugammadeks, Efedrin yerine Fenilefrin/Noradrenalin tercih edildi.',
    'İnstabil veya 1:1 iletimli flutter’da düşük enerjili (50–100 J bifazik) senkronize kardiyoversiyon hazır bulunduruldu (> 24 sa stabil olguda TEE/OAC olmadan elektif şok yapılmadı).',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & Kardiyoversiyon Protokolü', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Esmolol Protokolü (2:1 Flutter Hız Kontrolü)', href: '#tedavi=esmolol', badge: 'İlaç' },
    { label: 'Atriyal Fibrilasyon (AF — Ortak OAC / PAUSE / BRIDGE)', href: '#arac=comorbidities&sub=atrial-fibrillation', badge: 'Komorbidite' },
    { label: 'Sinüs Taşikardisi (KH ≈ 150/dk Ayırıcı Tanısı!)', href: '#arac=comorbidities&sub=sinus-tachycardia', badge: 'Komorbidite' },
    { label: 'Supraventriküler Taşikardi (SVT / Adenozin Tanısal Farkı)', href: '#arac=comorbidities&sub=supraventricular-tachycardia', badge: 'Komorbidite' },
    { label: 'Triküspit Atrezisi / Fontan (Skar Atipik Flutter Riski)', href: '#arac=comorbidities&sub=tricuspid-atresia', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Brugada J, Katritsis DG, Arbelo E, et al. 2019 ESC Guidelines for the management of patients with supraventricular tachycardia. Eur Heart J. 2020;41(5):655–720.',
      note: 'Tipik/atipik atriyal flutter akut yönetimi, düşük enerjili kardiyoversiyon, AV blokersiz Sınıf IC yasağı (Sınıf III) ve CTI kateter ablasyonu (Sınıf I).',
    },
    {
      type: 'guideline',
      citation:
        'Van Gelder IC, Rienstra M, Bunting KV, et al. 2024 ESC Guidelines for the management of atrial fibrillation developed in collaboration with EACTS. Eur Heart J. 2024;45(36):3314–3414.',
      note: 'Atriyal flutter’da AF ile özdeş CHA₂DS₂-VA tromboembolizm profilaksisi ve < 24 saat elektif kardiyoversiyon penceresi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease. 8th ed. Philadelphia: Elsevier; 2022. Chapter 4: Abnormalities of Cardiac Conduction and Cardiac Rhythm.',
      note: 'Perioperatif 2:1 flutter tanısı, Atropin/sempatomimetik kaynaklı 1:1 iletim riski ve anestezik yönetim.',
    },
  ],
};
