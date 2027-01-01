import { ComorbidityDefinition } from '../../types/comorbidities';

export const thyroidTumorsAndGoiter: ComorbidityDefinition = {
  id: 'thyroid-tumors-and-goiter',
  name: 'Tiroid Tümörleri & Ötiroid / Retrosternal Guatr (MTC-MEN2 Feo Dışlama · Anaplastik Zor Hava Yolu · Pemberton · Boyun Diseksiyonu & TKI)',
  englishName: 'Thyroid Tumors & Euthyroid / Retrosternal Goiter',
  shortCode: 'Tiroid Tümörleri & Guatr',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['solunum', 'hematolojik_onkolojik'],
  aliases: [
    'Thyroid Tumors',
    'Tiroid Tümörleri',
    'Tiroid Kanseri',
    'Thyroid Cancer',
    'Guatr',
    'Goiter',
    'Ötiroid Guatr',
    'Multinodüler Guatr',
    'Retrosternal Guatr',
    'İntratorasik Guatr',
    'Medüller Tiroid Karsinomu',
    'MTC',
    'MEN 2',
    'MEN 2A',
    'MEN 2B',
    'Anaplastik Tiroid Karsinomu',
    'Papiller Tiroid Kanseri',
    'Pemberton Bulgusu',
    'Trakeomalazi',
    'Vandetanib',
    'Lenvatinib',
  ],
  tags: [
    {
      label: 'Medüller Tiroid Ca (MTC · ~%25 MEN 2!): Plazma / İdrar Metanefrinle Sessiz Feokromositoma Dışlamadan Ameliyat KESİN ✕!',
      tone: 'rose',
    },
    {
      label: 'Anaplastik Tiroid Ca (ATC): Taş Gibi Fikse Boyun & FONA Anatomisi Kaybı → Kör İndüksiyon / NMB = CICO Felaketi!',
      tone: 'amber',
    },
    {
      label: 'Ötiroid Dev / Retrosternal Guatr: Pemberton Bulgusu · BT Trakea Çapı · Uyanık FOB + Zırhlı ETT · SVC → Alt Ekstremite IV!',
      tone: 'indigo',
    },
    {
      label: 'Boyun Diseksiyonu (Karotis Sinüs Asistolü · VAE · Şilotoraks · NİMM) · TKI (Vandetanib QTc · Lenvatinib HT/Kanama!)',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'ATA Thyroid Carcinoma & MTC Guidelines · DAS Difficult Airway & Haematoma · Stoelting’s 8e',
  summary:
    'Tiroid tümörleri (papiller/foliküler diferansiye karsinom, medüller tiroid karsinomu [MTC], anaplastik karsinom [ATC]) ve ötiroid dev/retrosternal guatr hastalarının büyük çoğunluğu biyokimyasal olarak ötiroiddir; ancak anestezi açısından ölümcül mekanik hava yolu darlığı/trakeomalazi, MTC’de kalıtsal MEN 2 kaynaklı sessiz feokromositoma krizi, anaplastik kanserde fikse boyun (CICO/FONA kaybı), lateral boyun diseksiyonunda karotis sinüs asistolü/venöz hava embolisi ve hedefe yönelik TKI (Lenvatinib, Vandetanib) toksisiteleriyle yüksek risk taşır. Anestezi güvenliği; MTC’de metanefrin dışlamasına, BT kılavuzlu uyanık hava yolu stratejisine (zırhlı ETT, alt ekstremite IV, kaflı kaçak testi), NİMM sinir korumasına ve boyun hematomu/trakeomalazi hazırlığına dayanır.',
  redFlagBanner: {
    title: 'Tiroid Tümörleri ve Ötiroid / Retrosternal Guatrda 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Medüller Tiroid Karsinomu (MTC) = ÖNCE FEOKROMOSİTOMA DIŞLA!: MTC hastalarının ~%25’i kalıtsal MEN 2A/2B’dir ve eşlik eden sessiz feokromositoma (%50 penetrasyon!) dışlanmadan tiroid ameliyatına alınırsa indüksiyonda veya boyun manipülasyonunda ölümcül hipertansif kriz ve kardiyak arrest gelişir — tüm MTC vakalarında ameliyat öncesi plazma/24 saatlik idrar metanefrinleri mutlaka doğrulanır (feokromositoma varsa ÖNCE adrenalektomi, SONRA tiroidektomi!). Ayrıca MEN 2B’de dil/laringeal mukozal nöromalar (zor hava yolu!), MEN 2A’da hiperparatiroidi/hiperkalsemi taranır. 2) Anaplastik Tiroid Karsinomu (ATC) — Fikse boyun ve CICO felaketi: Haftalar içinde taş gibi büyüyen ATC; trakeayı, rekürren laringeal siniri (RLN), özofagusu ve büyük damarları sararak hem vokal kord paralizisi hem de krikotirotomi/trakeostomi (FONA) anatomisinin tamamen kaybına yol açar — kör indüksiyon ve kas gevşetici CICO felaketi yaratır; uyanık fiberoptik entübasyon, rijit bronkoskopi veya KBB cerrahıyla lokal uyanık trakeostomi şarttır! 3) Ötiroid dev / retrosternal guatrda mekanik hava yolu ve SVC basısı: Hormonlar normal olsa bile Pemberton bulgusu (kolları kaldırınca yüz kızarması, boyun ven dolgunluğu ve stridor!), supin dispne veya BT’de > %50 trakeal darlık/deviasyon varsa uyanık FOB/VL ile darlığı aşacak zırhlı (spiral) küçük ETT yerleştirilir; SVC/brakiyosefalik ven basısında geniş IV erişim mutlaka ALT EKSTREMİTEDEN açılır, sternotomi olasılığı için kan hazırlığı yapılır ve ekstübasyon öncesi kaflı kaçak testi (trakeomalazi!) uygulanır. 4) Lateral boyun diseksiyonu komplikasyonları ve NİMM sinir koruması: Lateral diseksiyonda karotis sinüs manipülasyonu ani ağır bradikardi/asistol (cerrahı durdur + lokal lidokain/Atropin!), baş-yukarı pozisyonda açık internal jugüler ven (İJV) ise Venöz Hava Embolisi (VAE!) tetikler; sol boyunda torasik duktus hasarı (şilotoraks) ve frenik/vagus/hipoglossal sinir yaralanması gelişebilir. RLN monitörizasyonu (NİMM) yapılacaksa idamede kas gevşetici VERİLMEZ (TIVA!). 5) Onkolojik TKI ilaçları ve TSH-supresif tedavi: İleri tiroid kanserinde kullanılan tirozin kinaz inhibitörleri — özellikle Vandetanib ciddi QTc uzaması (TdP!), Lenvatinib ve Sorafenib ise dirençli hipertansiyon, proteinüri, arteriyel tromboz ve cerrahi kanama/yara iyileşme bozukluğu yapar (majör cerrahiden önce onkolojiyle kesim süresi planlanır!); ayrıca diferansiye tiroid kanserinde TSH-supresif yüksek doz Levotiroksin iyatrojenik subklinik hipertiroidi (AF riski!) oluşturur.',
  },
  cockpitHighlights: [
    {
      label: 'MTC & MEN 2A / 2B',
      value: 'ÖNCE Metanefrin (Feo Dışla!)',
      detail: 'MTC’nin ~%25’i MEN 2! Sessiz feokromositoma dışlanmadan tiroidektomi ✕ · MEN 2B dil/larenks nöroması!',
      tone: 'rose',
    },
    {
      label: 'Anaplastik (ATC) & Guatr',
      value: 'Fikse Boyun · Uyanık FOB',
      detail: 'ATC’de FONA/krikotirotomi kayıp (NMB ✕!) · Retrosternal guatrda Pemberton, zırhlı ETT & alt ekstremite IV!',
      tone: 'amber',
    },
    {
      label: 'Boyun Diseksiyonu & NİMM',
      value: 'Karotis Asistol · VAE · NMB ✕',
      detail: 'Karotis sinüs refleksi (cerrahı durdur!), açık İJV’de VAE, sol şilotoraks & NİMM için kas gevşeticisiz TIVA!',
      tone: 'indigo',
    },
    {
      label: 'TKI & Ekstübasyon',
      value: 'Vandetanib QTc · Trakeomalazi',
      detail: 'Lenvatinib (HT/kanama → pre-op kes!) · Uzun guatr basısında kaflı kaçak testi · PACU’da SCOOP hematom!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Histolojik Tipler & Özgün Anestezi İmzaları: (1) Papiller (%80–85) & Foliküler (%10) diferansiye kanserler genellikle ötiroiddir; yüksek riskli vakalar total tiroidektomi + santral/lateral boyun diseksiyonu + radyoaktif iyot (RAI) ve ardından TSH-supresif (< 0,1 mIU/L) Levotiroksin (iyatrojenik subklinik hipertiroidi/AF!) alır. (2) Medüller Tiroid Karsinomu (MTC, %3–5) parafolliküler C-hücrelerinden (kalsitonin!) köken alır ve ~%25’i RET mutasyonlu MEN 2A (MTC + Feokromositoma + Hiperparatiroidi) veya MEN 2B (MTC + Feokromositoma + mukozal dil/laringeal nöromalar + Marfanoid yapı) parçasıdır. (3) Anaplastik Tiroid Karsinomu (ATC, %1–2) hızla trakea/özofagus/karotisi invaze eden taş sertliğinde kitleyle acil hava yolu felaketi oluşturur.',
    'Ötiroid Dev / Retrosternal Guatr & Pemberton Fizyolojisi: Uzun yıllar büyüyen multinodüler guatr torasik girimden (thoracic inlet) ön mediastene sarkarak trakeayı yana iter veya “kın trakea” (scabbard trachea) biçiminde sıkıştırır, brakiyosefalik venleri/SVC’yi daraltır ve kıkırdak halkalarda bası nekrozu (trakeomalazi!) oluşturur. Hastanın kolları başının üzerine kaldırıldığında klavikulalar torasik girimi daha da daraltarak ani yüz kızarması, boyun ven dolgunluğu ve stridor oluşturur (Pemberton bulgusu = kritik darlık uyarısı!).',
    'Lateral Boyun Diseksiyonu Refleks & Vasküler Riskleri: Boyun diseksiyonu sırasında karotis bifurkasyonu üzerindeki baroreseptörlerin çekilmesi ani vagal refleksle derin bradikardi, hipotansiyon veya asistol oluşturur. Venöz kanamayı azaltmak için verilen 15–20° ters Trendelenburg (baş-yukarı) pozisyonunda internal jugüler venin (İJV) yaralanması negatif venöz basınçla hava emilmesine (VAE!) yol açar; sol jugulosubklavyen bileşkede torasik duktus hasarı postoperatif şilotoraks yapar.',
    'Hedefe Yönelik Tirozin Kinaz İnhibitörleri (TKI — VEGFR Blokajı): RAI-refrakter diferansiye kanser ve ileri MTC’de kullanılan Lenvatinib, Sorafenib, Kabozantinib ve Vandetanib güçlü anti-anjiyojenik (VEGFR) ajanlardır: şiddetli hipertansiyon (%50–70!), proteinüri, arteriyel/venöz tromboz, bozulmuş yara iyileşmesi/cerrahi kanama ve (özellikle Vandetanib’de!) belirgin QTc uzaması/Torsades de Pointes riski taşırlar.',
  ],
  severityClassification: {
    title: 'Tiroid Tümörleri & Ötiroid Guatr Klinik Risk Sınıflaması ve Hava Yolu Kararı',
    rows: [
      {
        stage: 'Grup 1 — Komplike Olmayan Ötiroid Nodül / Küçük Diferansiye Tiroid Kanseri',
        criteria:
          'Normal TSH/sT4, trakeal deviasyon/darlık yok, ses normal, boyun hareketli, TKI/MEN 2 yok.',
        anestheticImplication:
          'STANDART TİROİDEKTOMİ PROTOKOLÜ! NİMM varsa Propofol-Remifentanil TIVA (idamede NMB ✕!), öksürüksüz ekstübasyon + kapanışta Valsalva, PACU hematom & iCa²⁺ izlemi.',
      },
      {
        stage: 'Grup 2 — Medüller Tiroid Karsinomu (MTC) veya Bilinen / Şüpheli MEN 2A / 2B',
        criteria:
          'İİAB/biyopside MTC, yüksek kalsitonin, ailede MEN 2 veya RET mutasyonu; mukozal nöromalar (2B) veya hiperkalsemi (2A).',
        anestheticImplication:
          'PLAZMA / İDRAR METANEFRİN OLMADAN AMELİYAT KESİN ERTELENİR! Feo pozitifse önce α-blokaj + adrenalektomi; MEN 2B’de zor hava yolu (VL/FOB), MEN 2A’da Ca²⁺ kontrolü!',
      },
      {
        stage: 'Grup 3 — Ötiroid Dev / Retrosternal Guatr (Pemberton + · BT Trakea Darlığı > %50 · SVC Basısı)',
        criteria:
          'Supin dispne/stridor, Pemberton pozitif, trakea < 8–10 mm veya karinaya uzanan retrosternal kitle, olası sternotomi.',
        anestheticImplication:
          'UYANIK FOB / VL + ZIRHLI KÜÇÜK ETT + ALT EKSTREMİTE IV! Sternotomi/kan hazırlığı, spontanın korunması (distal basıda NMB ✕!), ekstübasyonda kaflı kaçak testi (trakeomalazi!).',
      },
      {
        stage: 'Grup 4 — Anaplastik Tiroid Karsinomu (ATC) veya Trakea / Damar İnvazyonlu Fikse Kitle',
        criteria:
          'Hızla büyüyen taş sertliğinde boyun, bifazik stridor, preop vokal kord paralizisi, trakeal lümene tümör invazyonu, FONA anatomisi yok!',
        anestheticImplication:
          'EN YÜKSEK CICO RİSKİ — KÖR İNDÜKSİYON / NMB KESİN ✕! Multidisipliner (Anestezi + KBB + Göğüs Cerrahisi): uyanık FOB, rijit bronkoskopi, lokal uyanık trakeostomi veya uyanık ECMO yedekli plan!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Her Medüller Tiroid Karsinomunda (MTC) Ameliyat Öncesi Sessiz Feokromositomayı Mutlaka Dışla',
      content:
        'Sporadik görünen MTC olgularında bile %10–25 oranında gizli kalıtsal RET mutasyonu (MEN 2) bulunabilir; tanısız bir feokromositomayla tiroid ameliyatına girmek %50’ye varan perioperatif mortaliteyle hipertansif kriz ve kardiyak arrest oluşturur! Ameliyat öncesi plazma serbest metanefrinleri (veya 24 saatlik idrar metanefrinleri) normal görülmeden elektif MTC cerrahisine başlanmaz; pozitifse α-blokaj sonrası ÖNCE feokromositoma, SONRA tiroid ameliyatı yapılır.',
    },
    {
      number: 2,
      title: 'BT Trakea Ölçümü ve Pemberton Testiyle Hava Yolunu Katmanla; Fikse Boyun / Dev Guatrda Uyanık Entübasyon Seç',
      content:
        'Klasik Mallampati ve tiromental mesafe dev guatrda veya anaplastik tümörde trakeal darlığı ÖNGÖRMEZ — mutlaka aksiyal/koronal boyun-toraks BT’de en dar trakea çapı, darlığın seviyesi (subglottik vs karinal) ve uzunluğu ölçülmelidir! Supin dispne, stridor, Pemberton pozitifliği, trakea < 8–10 mm veya anaplastik fikse boyun (FONA yapılamaz!) varsa genel anestezi/NMB indüksiyonundan kaçınıp uyanık fiberoptik entübasyon (darlığı geçecek zırhlı/spiral küçük ETT!) veya KBB ile rijit bronkoskopi/uyanık lokal trakeostomi uygulanır.',
    },
    {
      number: 3,
      title: 'Retrosternal Guatrda SVC İçin Alt Ekstremite IV Aç; Boyun Diseksiyonunda Karotis Refleksi, VAE & NİMM’i Yönet',
      content:
        'Üst mediasten/SVC basısı olan retrosternal guatrda üst ekstremite IV sıvıları ve ilaçları kalbe gecikmeli ulaşır ve venöz kanamayı artırır — mutlaka alt ekstremiteden (safen/femoral) geniş IV erişim aç! Lateral boyun diseksiyonunda ani bradikardi/asistol gelişirse cerraha derhal karotis sinüs traksiyonunu bırakmasını söyle (tekrarlarsa cerrahın karotis kılıfına %1 Lidokain infiltrasyonu + gerekirse IV Atropin!). Baş-yukarı pozisyonda açık İJV’de EtCO₂ aniden düşerse Venöz Hava Embolisi (VAE) düşün; NİMM sinir monitörizasyonu varsa idamede kas gevşetici VERME!',
    },
    {
      number: 4,
      title: 'TKI Kullanan Hastada QTc / HT / Kanamayı Yönet; Ekstübasyonda Trakeomalazi ve Boyun Hematomunu Koru',
      content:
        'Vandetanib kullanan hastada preoperatif 12-derivasyon EKG’de QTc mutlaka ölçülür (QTc > 480–500 ms → Ondansetron/Haloperidol/yüksek MAC Sevofluran ✕, Propofol TIVA + K⁺/Mg²⁺ düzelt!); Lenvatinib/Sorafenib/Kabozantinib kullananlarda majör cerrahiden en az 1–2 hafta önce (yarı ömre göre onkolojiyle!) kesilmesi yara ayrışması ve masif kanamayı önler. Uzun süreli büyük guatr çıkarıldığında ekstübasyon öncesi kaflı kaçak testi (şüphede FOB ile dinamik trakea kontrolü!) yapılır, kapanışta Valsalva ve öksürüksüz ekstübasyonla boyun hematomu önlenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & Hemostaz (Kapanış / Lenvatinib HT / Gizli MTC Feo)',
      direction: 'avoid_swing',
      target: 'OAB 65–85 mmHg · Kapanışta Normotansif + Valsalva · Ani SKB > 200 = Feo?',
      rationale:
        'Kapanışta aşırı hipotansiyon kanayan veni gizler (uyanmada SKB artınca hematom!), MTC’de ani hipertansif kriz ise gizli feokromositoma alarmıdır.',
    },
    {
      parameter: 'Kalp Hızı & QTc Aralığı (Karotis Sinüs / Vandetanib / TSH-Supresyonu)',
      direction: 'stable',
      target: 'KH 60–85 · QTc < 470 ms (Vandetanib!) · Karotis Refleksinde Anında Dur!',
      rationale:
        'Karotis sinüs uyarısı ani asistol, Vandetanib ise TdP tetikler; TSH-supresif T4 alanlarda atriyal fibrilasyon eğilimi artar.',
    },
    {
      parameter: 'Venöz Basınç & Hava Yolu Açıklığı (VAE · Ekstübasyon · Trakeomalazi)',
      direction: 'stable',
      target: 'Övolemi (VAE Koruması!) · Öksürüksüz Ekstübasyon · Kaflı Kaçak Pozitif!',
      rationale:
        'Baş-yukarı pozisyonda hipovolemi VAE riskini artırır; öksürük boyun hematomunu, trakeomalazi ise ekstübasyonda ani kollapsı tetikler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Fikse Anaplastik Boyun / Kritik Retrosternal Trakeal Darlıkta Kör İndüksiyon & Erken Kas Gevşetici (NMB)',
        detail:
          'Spontan solunum ve kas tonusunun kaybı distal trakeal kollapsa ve FONA’nın mümkün olmadığı ölümcül CICO durumuna yol açar.',
        alternative: 'Uyanık fiberoptik entübasyon (topikal Lidokain + Deksmedetomidin/düşük Remifentanil), rijit bronkoskopi veya lokal uyanık trakeostomi.',
      },
      {
        agent: 'Vandetanib Alan Hastada QTc Uzatan Ajanlar (Ondansetron, Droperidol, Haloperidol, Amiodaron) & NİMM’de İdame NMB',
        detail:
          'Vandetanib güçlü QTc uzatıcısıdır (Torsades de Pointes!); NİMM sırasında kas gevşetici RLN sinir sinyalini bloke eder.',
        alternative: 'Propofol-Remifentanil TIVA (QTc-nötr + NİMM uyumlu + düşük PONV!) ve PONV için Deksametazon.',
      },
      {
        agent: 'SVC Basısı Olan Retrosternal Guatrda Yalnızca Üst Ekstremite IV Erişimi & MTC’de Metanefrinsiz Ameliyat',
        detail:
          'Üst ekstremiteden verilen ilaçlar engelli venöz dönüşle öngörülemez gecikme yapar; tanısız MEN 2 feokromositoması indüksiyonda ölümcül kriz oluşturur.',
        alternative: 'Alt ekstremite geniş IV erişimi ve MTC’de zorunlu preoperatif metanefrin dışlaması.',
      },
    ],
    caution: [
      {
        agent: 'Lenvatinib / Sorafenib / Kabozantinib (Anti-VEGFR TKI’lar)',
        detail:
          'Dirençli perioperatif hipertansiyon, proteinüri, bozulmuş yara iyileşmesi, trakeoözofageal fistül ve ciddi cerrahi kanama riski taşır.',
        alternative: 'Majör elektif cerrahi öncesi onkolojiyle koordineli olarak 1–2 hafta (en az 4–5 yarı ömür) ara ver; yara tamamen iyileşince yeniden başla.',
      },
      {
        agent: 'N₂O (Baş-Yukarı Boyun Diseksiyonunda!) & Erken Post-Op NSAİİ’ler',
        detail:
          'N₂O açık İJV’den gelişebilecek bir Venöz Hava Embolisinin (VAE) hacmini hızla büyütür; NSAİİ’ler boyun hematomu riskini artırabilir.',
        alternative: 'Hava/O₂ + TIVA/Sevofluran ve Parasetamol + yüzeyel servikal pleksus bloğu.',
      },
    ],
    preferred: [
      {
        agent: 'Propofol + Remifentanil TIVA (NİMM Uyumlu, QTc-Nötr & Öksürüksüz Ekstübasyon!)',
        detail:
          'İdamede kas gevşetici olmadan derin immobilite sağlar, PONV/kusmayı (boyun hematomu tetikleyicisi!) azaltır ve Vandetanib hastasında QTc’yi uzatmaz.',
      },
      {
        agent: 'Deksmedetomidin + Topikal Lidokain (Uyanık FOB Entübasyonu) & Zırhlı (Spiral) Küçük ETT',
        detail:
          'Spontan solunumu koruyarak konforlu uyanık entübasyon ve daralmış/kıvrımlı trakeada bükülmeyen güvenli hava yolu sunar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'TSH-Supresif Levotiroksin (Diferansiye Tiroid Kanseri Takipli Hasta)',
        action: 'continue',
        actionLabel: 'Ameliyat Sabahı Devam · İyatrojenik Subklinik Hipertiroidi (AF / Taşikardi) İzle!',
        timing: 'Sabah dozu alınır; TSH < 0,1 ise özellikle yaşlı hastada AF/taşikardi ve osteoporoz farkındalığı',
        rationale:
          'Tümör nüksünü baskılamak için kullanılan yüksek doz T4 hafif sempatik duyarlılık yaratabilir.',
      },
      {
        drugClass: 'Anti-VEGFR TKI’lar (Lenvatinib, Sorafenib, Kabozantinib, Vandetanib)',
        action: 'hold',
        actionLabel: 'Majör Elektif Cerrahi Öncesi Onkolojiyle Planlayarak Kes (Yara & Kanama Koruması!)',
        timing: 'Lenvatinib ≥ 1 hafta, Vandetanib/Kabozantinib uzun yarı ömrü nedeniyle onkolojiyle 2–3 hafta önceden planlanır; EKG QTc kontrol edilir',
        rationale:
          'Cerrahi kanama, anastomoz/yara ayrışması ve (Vandetanib’de) perioperatif TdP riskini azaltır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Metanefrin Sonucu Olmayan Medüller Tiroid Karsinomu (MTC / MEN 2), Dışlanmamış Feokromositoma, BT ve KBB/Göğüs Cerrahisi Planı Yapılmamış Kritik Retrosternal / Anaplastik Trakeal Bası veya Vandetanib Kaynaklı QTc > 500 ms',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce Metanefrin / BT Hava Yolu Planı / QTc Optimizasyonu',
      detail:
        'MTC’de feokromositoma dışlamadan veya kritik trakeal basıda multidisipliner hava yolu planı yapmadan elektif cerrahiye girilmez.',
    },
    {
      condition: 'Ötiroid, Metanefrin Negatif (MTC ise), BT ile Hava Yolu Haritalanmış, Pre-Op Vokal Kord Değerlendirilmiş ve TKI/Antikoagülan Planı Tamamlanmış Hasta',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (BT Kılavuzlu Hava Yolu · NİMM TIVA · SCOOP Hazır)',
      detail:
        'Doğru hava yolu stratejisi, NİMM uyumu ve postoperatif hematom/kalsiyum izlemiyle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Hava Yolu, Onkolojik Tip & Sendrom Taraması: Histoloji (papiller/foliküler vs MTC/MEN 2 vs anaplastik!), supin dispne/ortopne (kurtarıcı pozisyon!), stridor, disfaji, ses kısıklığı (mevcut RLN tutulumu!), Pemberton bulgusu, boyun hareketi/fikse kitle (FONA değerlendirmesi!), SVC venöz dolgunluğu, MEN 2B mukozal nöromaları ve TKI kullanımı taranır.',
      ],
      diagnosticsAndLabs: [
        'TSH, sT4, bazal Ca²⁺/PTH (MEN 2A + post-op karşılaştırma!), MTC’de ZORUNLU plazma/24 sa idrar metanefrinleri ve kalsitonin, tam kan, koagülasyon, 12-derivasyon EKG (Vandetanib QTc, TSH-supresyon AF!), KBB preoperatif fleksibl laringoskopik vokal kord muayenesi (tüm kanser/büyük guatr/reoperasyonlarda!) ve büyük/retrosternal/anaplastik kitlede boyun-toraks BT (en dar trakea çapı, karina mesafesi, vasküler invazyon!).',
      ],
      optimizationAndConsults: [
        'Kritik trakeal darlık veya anaplastik kitlede anestezi + KBB + göğüs cerrahisi ortak hava yolu planı (uyanık FOB, rijit bronkoskopi, sternotomi veya uyanık ECMO yedekli!) yapılır; büyük retrosternal/invaziv vakada kan grubu/cross-match hazırlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'NİMM Uyumlu Propofol + Remifentanil TIVA (1. Tercih): İndüksiyon sonrası kas gevşetici gerektirmeden tam immobilite, düşük PONV, QTc güvenliği ve öksürüksüz uyanma sağlar; kritik darlıkta/ATC’de uyanık FOB sonrası genel anesteziye geçilir.',
      ],
      monitoringAndAccess: [
        'Retrosternal Guatr / SVC Basısında Alt Ekstremite Geniş IV + İnvaziv Arteriyel Hat (Sternotomi / MTC / Boyun Diseksiyonu / İleri TKI HT): 5-derivasyon EKG (karotis refleksi + QTc!), EtCO₂ (VAE alarmı!), kor sıcaklığı ve NİMM EMG monitörü izlenir.',
      ],
      airwayManagement: [
        'BT Kılavuzlu ETT Seçimi: Daralmış/devie trakeada standart ETT yerine zırhlı (spiral) ve bir-iki numara küçük ETT (uzun darlıkta darlığı tamamen geçecek uzunlukta!) seçilir. NİMM kullanılıyorsa EMG-ETT elektrotları VL ile vokal kord hizasına oturtulur ve indüksiyon Roküronyumunu cerrah başlamadan önce Sugammadeksle döndürerek sinyal doğrulanır.',
      ],
      inductionAndMaintenance: [
        'Boyun Diseksiyonu & Hemostaz İdamesi: Lateral diseksiyonda ani bradikardi = karotis sinüs uyarısı (cerrahı durdur!); N₂O kullanma (VAE!); kapanışta normotansif KB sağlanıp cerrahla birlikte 30–40 cmH₂O Valsalva (10–15 sn) ile gizli venöz kanama odakları test edilir.',
      ],
      ventilationFluidPosition: [
        'Baş-Yukarı (15–20° Ters Trendelenburg) & Nazik Boyun Ekstansiyonu: Venöz drenajı iyileştirir ancak övolemi korunarak VAE önlenir; yaşlı/servikal spondilozlu hastada aşırı boyun ekstansiyonundan kaçınılır; kollar gövde yanında pedlenirken IV hatların çalışırlığı (uzatma hattı!) doğrulanır.',
      ],
      emergenceAndExtubation: [
        'Kaflı Kaçak Testi (Trakeomalazi!), Güçlü PONV Koruması & Öksürüksüz Ekstübasyon: Uzun süreli büyük/retrosternal guatr çıkarıldıysa ekstübasyon öncesi kaflı kaçak testi (şüphede FOB ile trakeal duvar kollaps kontrolü!) yapılır; Deksametazon (ödem + PONV!) + Remifentanil/Lidokain eşliğinde öksürmeden ekstübe edilir. Şiddetli trakeomalazi veya bilateral RLN şüphesinde entübe olarak YBÜ’ye alınır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İlk 6–24 Saat Hava Yolu, Hematom (SCOOP Seti!) & Kalsiyum İzlemi: PACU’da yatak başında steril dikiş açma seti bulundurulur; boyun şişliği, stridor, ses/yutma, dren, 6–24. saat iyonize Ca²⁺/PTH ve sol lateral boyun diseksiyonu yapıldıysa sütlü drenaj (şilotoraks!) ile akciğer grafisi (pnömotoraks/frenik sinir elevasyonu!) takip edilir.',
      ],
      analgesiaStrategy: [
        'Kanamasız Multimodal Analjezi: Bilateral yüzeyel servikal pleksus bloğu, Parasetamol ve düşük doz titre Fentanil/Oksikodon kullanılır; erken dönemde boyun hematomu riski nedeniyle NSAİİ’lerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Hormon, Kalsiyum & TKI Geçişi: Total tiroidektomi sonrası hipokalsemi (oral/IV Ca²⁺ + Kalsitriol) ve Levotiroksin (veya RAI planı) düzenlenir; TKI ilaçlarına ancak cerrahi yara tamamen iyileştikten sonra (genellikle 2–4 hafta) onkoloji onayıyla dönülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'thyroid-tumors-goiter-or-pearls',
      title: 'Tiroid Tümörleri & Ötiroid Guatrda 4 Kritik Ameliyathane İncisi',
      badge: 'Endokrin & Onko-Hava Yolu',
      tone: 'indigo',
      items: [
        '1. “MTC Hastasında Metanefrin Nerede?” Kuralı: Sporadik sanılan bir Medüller Tiroid Kanseri vakasının altında %10–25 gizli MEN 2 feokromositoması yatabilir — plazma/idrar metanefrini görülmeden masaya alınan hasta indüksiyonda SKB 260 mmHg ile kaybedilebilir!',
        '2. Anaplastik Tiroid Kanseri = FONA Yoktur: Taş gibi tümör krikotiroid membranı ve trakeayı tamamen sardığı için “entübe edemezsek krikotirotomi açarız” planı geçersizdir — spontan solunumu koruyarak uyanık FOB veya KBB ile rijit bronkoskopi/lokal trakeostomi planla!',
        '3. Boyun Diseksiyonunda Ani Asistol + Ani EtCO₂ Düşüşü: Cerrah karotis bifurkasyonuna dokununca ani asistol olur (dur de + lokal lidokain/Atropin!); baş-yukarı pozisyonda açık İJV’de ani EtCO₂ düşüşü + hipotansiyon olursa Venöz Hava Embolisi (VAE) düşün (salinle sahayı ört, başı indir, N₂O ✕)!',
        '4. Pemberton Pozitif = Torasik Girim Kilitli: Kollar kalkınca yüzü moraran/kızaran ötiroid retrosternal guatr hastasında SVC basısı ve kritik trakeal darlık vardır → alt ekstremite IV + uyanık FOB + zırhlı ETT + ekstübasyonda trakeomalazi kaflı kaçak testi!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Üç Akut İntraoperatif Kriz: Trakeal Kollaps (CICO) · Gizli MTC Feokromositoma Krizi · Karotis Asistolü / VAE',
    subtitle: 'İlk 60 Saniyede Hava Yolu Kurtarma, Fentolamin/Nikardipin veya VAE/Asistol Müdahalesi',
    triggers: [
      'Retrosternal guatr / anaplastik kanserde indüksiyon/NMB ile distal trakeal kollaps veya ekstübasyonda trakeomalazi',
      'Metanefrin dışlanmamış MTC (MEN 2) hastasında indüksiyon veya tümör manipülasyonuyla ani katekolamin fırtınası',
      'Lateral boyun diseksiyonunda karotis sinüs traksiyonu (asistol) veya açık İJV’den venöz hava embolisi (VAE)',
    ],
    recognition: [
      'TRAKEAL KOLLAPS / TRAKEOMALAZİ: İndüksiyonda veya ekstübasyonda yüksek basınçla ventile edememe, ağır stridor ve hızla düşen SpO₂.',
      'GİZLİ MTC FEOKROMOSİTOMA KRİZİ: Ani refrakter SKB > 220–260 mmHg, şiddetli taşiaritmi, ST değişikliği ve akciğer ödemi.',
      'KAROTİS ASİSTOLÜ / VAE: Cerrahi çekme anında ani sinüs arresti VEYA açık ven yanında ani EtCO₂ düşüşü + hipotansiyon + hipoksemi.',
    ],
    immediateSteps: [
      '1. TRAKEAL KOLLAPS / TRAKEOMALAZİDE: İndüksiyondaysa hastayı derhal kurtarıcı (lateral/oturur) pozisyona çevir, küçük zırhlı ETT’yi darlığın distaline (karina üstüne!) ilerlet; geçilemiyorsa derhal cerrahın rijit bronkoskopi (jet ventilasyon) veya sternotomi/kitlenin öne kaldırılması (kaldır-rahatlat!) manevrasını aktive et! Ekstübasyon sonrası trakeomalazide CPAP + acil re-entübasyon!',
      '2. GİZLİ MTC FEOKROMOSİTOMA KRİZİNDE: Cerrahiyi durdur, DERHAL kısa etkili α-bloker/vazodilatatör (IV Nikardipin, Fentolamin veya Sodyum Nitroprussid + IV Magnezyum Sülfat 2–4 g!) başla — vazodilatasyon sağlamadan TEK BAŞINA β-bloker VERME (karşılıksız α-vazokonstriksiyonla kalp yetmezliği/arrest!)!',
      '3. KAROTİS SİNÜS ASİSTOLÜ VEYA VAE’DE: Asistolde cerraha derhal traksiyonu bıraktır (çoğu 5 sn’de döner; dönmezse IV Atropin 0,5–1 mg + gerekirse KPR + cerrahi lokal lidokain!). VAE’de cerraha sahayı ıslak gaz/SF ile kapatmasını söyle, masayı düzleştir/Trendelenburg + sol yan pozisyon (Durant), %100 O₂ ver (N₂O kapat!), sıvı/Noradrenalinle OAB’yi destekle ve santral hat varsa sağ atriyumdan hava aspire et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-obstruction',
    portalEmergencyLabel: 'Akut Hava Yolu Obstrüksiyonu Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Histoloji netleştirildi: MTC ise ameliyat öncesi plazma/idrar metanefrinleri (MEN 2 feokromositoma dışlama!) kesin doğrulandı',
    'Büyük/retrosternal/anaplastik kitlede boyun-toraks BT (en dar trakea çapı!), Pemberton bulgusu, KBB pre-op vokal kord muayenesi ve FONA fizibilitesi değerlendirildi',
    'Kritik darlıkta uyanık FOB + zırhlı küçük ETT, SVC basısında alt ekstremite IV erişimi ve sternotomi/kan hazırlığı planlandı',
    'TKI kullanımı sorgulandı (Vandetanib QTc EKG kontrolü + QTc-nötr TIVA; Lenvatinib/Sorafenib pre-op kesim süresi onkolojiyle teyit edildi!)',
    'NİMM varsa idamede NMB dışlandı; kapanışta Valsalva, uzun guatrda kaflı kaçak testi (trakeomalazi!), öksürüksüz ekstübasyon ve PACU’da SCOOP seti + iCa²⁺ izlemi sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Hipertiroidizm, Tiroid Fırtınası & Tiroidektomi (5-B · SCOOP Hematom · Bilateral RLN)',
      href: '#arac=comorbidities&sub=hyperthyroidism',
      badge: 'Endokrin',
    },
    {
      label: 'Hipotiroidizm & Miksödem Koması (Total Tiroidektomi Sonrası Hormon Geçişi)',
      href: '#arac=comorbidities&sub=hypothyroidism',
      badge: 'Endokrin',
    },
    {
      label: 'Feokromositoma & Paraganglioma (MTC / MEN 2A–2B Sessiz Feokromositoma Yönetimi!)',
      href: '#arac=comorbidities&sub=pheochromocytoma',
      badge: 'Endokrin',
    },
    {
      label: 'Mediastinal Kitleler (Retrosternal Guatr · AMMS · Trakeomalazi & Uyanık ECMO)',
      href: '#arac=comorbidities&sub=mediastinal-masses',
      badge: 'Solunum',
    },
    {
      label: 'Santral Hava Yolu Obstrüksiyonu (Sabit Trakeal Darlık & Rijit Bronkoskopi Kurtarma)',
      href: '#arac=comorbidities&sub=central-airway-obstruction',
      badge: 'Solunum',
    },
    {
      label: 'Hipokalsemi (Total Tiroidektomi / Paratiroid Hasarı & MEN 2A Kalsiyum Yönetimi)',
      href: '#arac=comorbidities&sub=hypocalcemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Akut Hava Yolu Obstrüksiyonu Acil Protokolü (CICO · Hematom · Trakeomalazi)',
      href: '#arac=emergencies&sub=airway-obstruction',
      badge: 'Acil',
    },
    {
      label: 'Feokromositoma Krizi Acil Protokolü (MTC’de Beklenmedik İntraoperatif Kriz!)',
      href: '#arac=emergencies&sub=pheochromocytoma-crisis',
      badge: 'Acil',
    },
    {
      label: 'Venöz Hava Embolisi (VAE) Acil Protokolü (Baş-Yukarı Boyun Diseksiyonu & Açık İJV)',
      href: '#arac=emergencies&sub=vae',
      badge: 'Acil',
    },
    {
      label: 'Propofol Protokolü (NİMM Uyumlu & Vandetanib QTc-Nötr TIVA Seçeneği)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Remifentanil Protokolü (NİMM’de Kas Gevşeticisiz İmmobilite & Öksürüksüz Ekstübasyon)',
      href: '#tedavi=remifentanil',
      badge: 'İlaç',
    },
    {
      label: 'Atropin Protokolü (Lateral Boyun Diseksiyonunda Karotis Sinüs Bradikardi / Asistolü)',
      href: '#tedavi=atropine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Wells SA Jr, Asa SL, Dralle H, et al; American Thyroid Association Guidelines Task Force on Medullary Thyroid Carcinoma. Revised American Thyroid Association Guidelines for the Management of Medullary Thyroid Carcinoma. Thyroid. 2015;25(6):567–610 & Bible KC et al. ATA Anaplastic Thyroid Carcinoma Guidelines. Thyroid. 2021;31(3):337–386.',
      type: 'guideline',
      note: 'MTC’de zorunlu preoperatif feokromositoma (MEN 2) dışlaması, anaplastik kanserde multidisipliner hava yolu yönetimi ve TKI (Vandetanib/Lenvatinib) toksisiteleri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Iliff HA et al. DAS/BAETS/ENT UK Consensus Guidelines on Management of Haematoma After Thyroid Surgery. Anaesthesia. 2022;77(1):82–95.',
      type: 'textbook',
      note: 'Ötiroid/retrosternal guatrda Pemberton bulgusu, BT trakea çapı, SVC alt ekstremite IV, trakeomalazi kaflı kaçak testi, boyun diseksiyonu (karotis refleksi/VAE/şilotoraks) ve SCOOP hematom protokolü.',
    },
  ],
};
