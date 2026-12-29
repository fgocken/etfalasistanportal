import { ComorbidityDefinition } from '../../types/comorbidities';

export const torticollis: ComorbidityDefinition = {
  id: 'torticollis',
  name: 'Tortikolis — Spazmodik Servikal Distoni, Konjenital Müsküler & Grisel Sendromu (Zor Hava Yolu, BoNT-A & Status Distonikus)',
  englishName:
    'Torticollis (Spasmodic Cervical Dystonia, Congenital Muscular Torticollis & Grisel Syndrome) — Dynamic Spasm vs Fixed Contracture / Myelopathy Airway, Awake Fiberoptic Intubation, Botulinum Toxin (BoNT-A) Dysphagia & NMB Sensitivity, Antidopaminergic Ban, Status Dystonicus & GPi DBS Safety',
  shortCode: 'Tortikolis / Servikal Distoni',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: false,
  aliases: [
    'Tortikolis',
    'Tortikollis',
    'Torticollis',
    'Spazmodik Tortikolis',
    'Servikal Distoni',
    'Cervical Dystonia',
    'Konjenital Müsküler Tortikolis',
    'Grisel Sendromu',
    'Status Distonikus',
    'Botulinum Toksini',
    'Anterokolis',
    'Retrokolis',
  ],
  tags: [
    { label: 'Dinamik Spazm vs Sabit Kontraktür / Miyelopati Ayırımı · Boynu Zorlama ✕ · Sabitte Uyanık Fiberoptik!', tone: 'rose' },
    { label: 'Son 2–4 Haftada Botulinum Toksini (BoNT-A): Disfaji / Aspirasyon & NMB Artmış Duyarlılığı (TOF!)', tone: 'amber' },
    { label: 'Antidopaminerjik (Metoklopramid/Droperidol/Haloperidol) ✕ · Baklofen / Distoni İlacı Kesilmez (Status Distonikus!)', tone: 'indigo' },
    { label: 'Grisel Sendromu (C1–C2 İnstabilite!) · İJV USG Zorunlu · GPi DBS Bipolar Koter · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'Stoelting’s 8e · Difficult Airway Society / ASA Airway Guidelines · Movement Disorder Consensus',
  summary:
    'Tortikolis (eğri boyun), erişkinlerde en sık idiyopatik fokal servikal distoni (spazmodik tortikolis — genetik alt tipler ör. DYT23 ORPHA:420492), çocuklarda konjenital müsküler tortikolis (SCM fibrozisi) ve akut olgularda ilaca bağlı distoni veya enfeksiyon sonrası atlantoaksiyel subluksasyon (Grisel sendromu!) olarak karşımıza çıkan heterojen bir tablodur. (Dirençli servikal distoni için bilateral GPi DBS yerleştirme cerrahisi portalın Prosedürler modülündedir.) Non-nöroşirürjik, genel, ortopedik veya pediatrik cerrahiye gelen tortikolis hastasında altı anestezi kuralı hayati önem taşır: (1) Hava yolu ayrımı — dinamik spazmodik tortikolis genel anestezi/kas gevşetici altında çözülse de uzun süreli sabit fibrotik kontraktür, anterokolis (çene göğse yapışık!), servikal spondiloz/miyelopati veya Klippel-Feil’de boyun açılmaz → zorla düzeltme MUTLAK ✕, şüphede uyanık fiberoptik entübasyon / video laringoskopi!; (2) Botulinum Toksini (BoNT-A) 2–4 haftalık tuzağı: Yakın servikal Botox® enjeksiyonu lokal difüzyonla %10–30 geçici disfaji/sessiz aspirasyon ve sistemik presinaptik etkiyle non-depolarizan NMB’lere artmış duyarlılık oluşturur (kantitatif TOF + Sugammadeks zorunlu!); (3) Antidopaminerjik yasağı: Metoklopramid, Droperidol, Haloperidol ve Prometazin akut distonik kriz/laringospazm tetikler → PONV’da Ondansetron + Deksametazon; kronik Triheksifenidil, oral/intratekal Baklofen ve Klonazepam ani kesilmez (Status Distonikus & Baklofen yoksunluğu!); (4) Acil sekonder kırmızı bayrak: Yeni/ağrılı/ateşli veya KBB (adenotonsillektomi) sonrası tortikolis = Grisel sendromu (instabil C1–C2 subluksasyonu!) veya posterior fossa tümörü dışlanmadan boyun asla manipüle edilmez; (5) Pozisyon & damar yolu: Brakiyal pleksus gerilmesi önlenir ve dönük/hipertrofik SCM nedeniyle İJV santral kateteri mutlaka USG kılavuzluğunda takılır; (6) GPi DBS’li hastada diatermi MUTLAK ✕ ve yalnızca bipolar koter kullanılır.',
  redFlagBanner: {
    title: 'TORTİKOLİS 5 MUTLAK ANESTEZİ TUZAĞI — SABİT KONTRAKTÜR / ANTEROKOLİS ZOR HAVA YOLU, GRİSEL SENDROMU (C1–C2 İNSTABİLİTE), BOTULİNUM TOKSİNİ DİSFAJİSİ, ANTİDOPAMİNERJİKLER VE STATUS DİSTONİKUS',
    message:
      '1) HAVA YOLU & BOYNU ZORLAMA YASAĞI: DİNAMİK SPAZM ANESTEZİYLE ÇÖZÜLSE DE SABİT KONTRAKTÜR, ANTEROKOLİS VEYA SERVİKAL MİYELOPATİDE BOYUN AÇILMAZ → ANESTEZİ ALTINDA BOYNU ASLA ZORLA DÜZELTME (SERVİKAL KORD HASARI!); ŞÜPHEDE UYANIK FİBEROPTİK ENTÜBASYON! 2) GRİSEL SENDROMU (C1–C2 SUBLUKSASYON!): ÜSYE / KBB CERRAHİSİ SONRASI AĞRILI TORTİKOLİS = İNSTABİL ATLANTOAKSİYEL EKLEM → BOYUN BT + MILNS + FİBEROPTİK (ZORLA LARİNGOSKOPİ = KUADRİPLEJİ!). 3) SON 2–4 HAFTADA BOTULİNUM TOKSİNİ (BoNT-A): %10–30 GİZLİ DİSFAJİ / ASPİRASYON & ARTMIŞ NMB DUYARLILIĞI → DÜŞÜK DOZ ROKURONYUM + KANTİTATİF TOF + SUGAMMADEKS! 4) ANTİDOPAMİNERJİK YASAĞI: METOKLOPRAMİD, DROPERİDOL, HALOPERİDOL & PROMETAZİN AKUT DİSTONİ / LARİNGOSPAZM YAPAR (PONV: ONDANSETRON + DEKSAMETAZON!). 5) BAKLOFEN / ANTİKOLİNERJİK ANİ KESİMİ = STATUS DİSTONİKUS (RABDOMİYOLİZ, HİPERTERMİ, SOLUNUM YETMEZLİĞİ — RABDOMİYOLİZDE SÜKSİNİLKOLİN ✕!) & GPi DBS’TE DİATERMİ MUTLAK ✕!',
  },
  cockpitHighlights: [
    {
      label: 'Dinamik vs Sabit Hava Yolu',
      value: 'Zorlama ✕ · Uyanık FOB!',
      detail: 'Anterokolis/sabit kontraktür/Klippel-Feil’de boyun açılmaz! Zor hava yolu arabası + fiberoptik/VL hazır; deformiteyi yastıkla destekle.',
      tone: 'rose',
    },
    {
      label: 'Botulinum (BoNT-A) & NMB',
      value: '2–4 Hafta: Disfaji & TOF!',
      detail: 'Yakın servikal Botox® sessiz aspirasyon ve non-depolarizan NMB duyarlılığı yapar → düşük doz Rokuronyum + TOF + Sugammadeks!',
      tone: 'amber',
    },
    {
      label: 'Grisel & Antidopaminerjik ✕',
      value: 'C1–C2 MILNS · Metoklopramid ✕',
      detail: 'Ağrılı/KBB sonrası tortikolis = Grisel C1–C2 instabilitesi! Metoklopramid/Droperidol ✕; akut distonide IV Difenhidramin/Biperiden!',
      tone: 'indigo',
    },
    {
      label: 'Baklofen, İJV USG & DBS',
      value: 'Status Distonikus ✕ · Bipolar!',
      detail: 'Baklofen/Triheksifenidil kesilmez! Hipertrofik SCM’de İJV mutlaka USG ile! GPi DBS’te diatermi ✕, bipolar koter!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'İdiyopatik Servikal Distoni (Spazmodik Tortikolis): Bazal gangliyon–serebellar–talamokortikal ağ bozukluğuyla SCM, trapezius, splenius capitis ve levator scapulae kaslarının istemsiz tonik/klonik kasılmasıdır (rotasyon = tortikolis, yana eğilme = laterokolis, öne = anterokolis, arkaya = retrokolis). Dinamik spazm uykuda ve genel anestezide gevşer; ancak uzun yıllar içinde gelişen ikincil servikal spondiloz, faset artriti, radikülopati/miyelopati ve fibrotik kontraktür genel anestezi altında da SABİT kalır!',
    'Botulinum Toksini Tip A (BoNT-A) & Sistemik / Lokal Etkiler: Servikal distoninin 1. basamak tedavisidir (her 3 ayda bir SCM/splenius enjeksiyonu). Enjeksiyon sonrası ilk 2–4 haftada lokal difüzyonla faringeal kaslarda geçici disfaji/sessiz aspirasyon (%10–30) ve boyun ekstansör güçsüzlüğü gelişebilir; minimal sistemik yayılım ise presinaptik ACh salınımını azaltarak non-depolarizan NMB’lere artmış duyarlılık oluşturur.',
    'Konjenital Müsküler Tortikolis (CMT) & Akut Grisel Sendromu: Pediatrik CMT’de tek taraflı SCM fibrozisi + plagiosefali/mandibula asimetrisi ve eşlik eden gelişimsel kalça displazisi bulunur. Grisel sendromunda ise ÜSYE, retrofaringeal enfeksiyon veya adenotonsillektomi sonrası enflamatuvar hiperemi transvers atlantal ligamanı gevşeterek nontravmatik C1–C2 rotatuvar subluksasyonu oluşturur (instabil servikal omurga!).',
    'Status Distonikus & İlaca Bağlı Akut Distoni: Kronik Baklofen (özellikle intratekal pompa!), Triheksifenidil veya Benzodiazepinlerin ani kesimi ya da enfeksiyon/cerrahi stresiyle generalize ağrılı kas kasılmaları, rabdomiyoliz (CK ↑↑↑), hipertermi ve solunum yetmezliği (Status Distonikus!) gelişebilir. Antidopaminerjik ilaçlar (Metoklopramid, Droperidol, Haloperidol) ise dakikalar içinde akut servikal/laringeal distoni tetikler.',
  ],
  severityClassification: {
    title: 'Tortikolis Fenotipleri ve Perioperatif Hava Yolu / Anestezi Triyajı',
    rows: [
      {
        stage: 'Fenotip 1 — Dinamik Spazmodik Tortikolis (Pasif Hareket Açık · Sabit Kontraktür & Miyelopati Yok)',
        criteria:
          'Duyusal hile (“geste antagoniste”) veya uykuda boyun gevşiyor; servikal spondiloz/miyelopati ve yakın BoNT-A disfajisi yok.',
        anestheticImplication:
          'Rejyonal anestezi (istemsiz hareket cerrahiyi bozmuyorsa) veya standart video laringoskopi ile genel anestezi güvenlidir; antidopaminerjiklerden kaçınılır, kronik ilaçlar devam edilir.',
      },
      {
        stage: 'Fenotip 2 — Sabit Kontraktürlü, Anterokolisli, Klippel-Feil’li veya Servikal Miyelopatili Tortikolis',
        criteria:
          'Pasif boyun hareketi kısıtlı/yok, çene göğse yakın (anterokolis), belirgin faset artrozu, radikülopati veya üst motor nöron miyelopatisi.',
        anestheticImplication:
          'YÜKSEK RİSKLİ ZOR HAVA YOLU! Anestezi altında boyun ASLA zorla düzeltilmez → spontan solunum korunarak UYANIK FİBEROPTİK ENTÜBASYON (miyelopatide Süksinilkolin ✕!) ve deformiteye uygun baş yastıklaması!',
      },
      {
        stage: 'Fenotip 3 — Akut Sekonder Tortikolis: Grisel Sendromu (C1–C2 Subluksasyon!) & İlaca Bağlı Akut Distoni',
        criteria:
          'ÜSYE/KBB sonrası yeni ağrılı tortikolis (Grisel!) veya Metoklopramid/antipsikotik sonrası ani tortikolis/okülojirik kriz.',
        anestheticImplication:
          'Grisel şüphesinde ELEKTİF CERRAHİYİ ERTELE → acilde boyun BT + MILNS + fiberoptik! İlaca bağlı akut distonide IV Difenhidramin (25–50 mg) veya Biperiden (2–5 mg) dakikalar içinde tabloyu çözer!',
      },
      {
        stage: 'Fenotip 4 — İleri Tedavili Servikal Distoni (Son 2–4 Haftada BoNT-A · İntratekal Baklofen · Bilateral GPi DBS)',
        criteria:
          'Yakın Botulinum toksin enjeksiyonu (olası disfaji), intratekal Baklofen pompası veya implante GPi DBS cihazı.',
        anestheticImplication:
          'BoNT-A’da disfaji/aspirasyon kontrolü + düşük doz Rokuronyum + kantitatif TOF + Sugammadeks! İntratekal Baklofen pompası kesintisiz sürdürülür! GPi DBS’te diatermi MUTLAK ✕ ve yalnızca bipolar koter!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1 Numaralı Kural — Dinamik Spazm vs Sabit Kontraktür / Miyelopatiyi Preop Ayır & Boynu Asla Zorlama!',
      content:
        'Spazmodik tortikolis genel anestezi altında çoğunlukla gevşese de kronik fibrotik kontraktür, anterokolis, konjenital müsküler fibrozis veya kemik füzyonunda (Klippel-Feil!) boyun açılmaz! Anestezi altında boynu zorla nötre getirmeye çalışmak servikal kord basısı ve faset çıkığı yapar → zor hava yolu arabası + video laringoskopi ve sabit/ağır olguda UYANIK FİBEROPTİK ENTÜBASYON seçilir!',
    },
    {
      number: 2,
      title: 'Botulinum Toksini (BoNT-A) 2–4 Haftalık Tuzağı — Sessiz Disfaji / Aspirasyon & Artmış NMB Duyarlılığı!',
      content:
        'Son 2–4 hafta içinde servikal kaslara Botulinum toksini (Botox®/Dysport®/Xeomin®) uygulanmış hastalarda %10–30 geçici faringeal disfaji/aspirasyon ve presinaptik ACh azalmasına bağlı non-depolarizan NMB’lere uzamış duyarlılık görülebilir! Son enjeksiyon tarihi sorulur, disfaji varsa aspirasyon önlemi alınır ve Rokuronyum düşük başlangıç dozu + KANTİTATİF TOF + Sugammadeks ile yönetilir!',
    },
    {
      number: 3,
      title: 'Antidopaminerjik Yasağı & Distoni İlaçlarının Devamı (Status Distonikus & Baklofen Yoksunluğu ✕!)',
      content:
        'Metoklopramid, Droperidol, Haloperidol, Proklorperazin ve Prometazin santral D2 blokajıyla akut distonik kriz ve laringospazm tetikler → PONV’da Ondansetron + Deksametazon seçilir! Kronik Triheksifenidil, oral/intratekal Baklofen ve Klonazepam ameliyat sabahı kesilmez (ani kesim ölümcül Status Distonikus ve Baklofen yoksunluğu yapar!).',
    },
    {
      number: 4,
      title: 'Acil Kırmızı Bayrak — Grisel Sendromu (C1–C2 İnstabilite!), Posterior Fossa Tümörü & Klippel-Feil Dışlaması!',
      content:
        'ÜSYE, retrofaringeal enfeksiyon veya adenotonsillektomi sonrası gelişen yeni, ağrılı tortikolis Grisel sendromudur (atlantoaksiyel rotatuvar subluksasyon)! Ayrıca çocukta yeni ağrısız tortikolis posterior fossa tümörünün ilk bulgusu olabilir → nedeni aydınlatılmamış yeni tortikoliste elektif cerrahi ertelenir, acilde MILNS + fiberoptik uygulanır!',
    },
    {
      number: 5,
      title: 'Rejyonal Anestezi, Pozisyon / Brakiyal Pleksus Koruması & İJV Kateterinde Zorunlu USG!',
      content:
        'Uygun ekstremite/alt batın cerrahisinde rejyonal anestezi zor hava yolundan korur — ancak uyanıkken ağrılı/istemsiz baş hareketleri cerrahiyi bozuyorsa genel anestezi daha güvenlidir (uyanık hastada kendi "duyusal hilesi" [geste antagoniste] ve baş yastıklaması konfor sağlar). Genel anestezide brakiyal pleksus gerilmesi önlenir; dönük boyun ve hipertrofik SCM nedeniyle İJV santral kateteri mutlaka USG kılavuzluğunda (mümkünse kontralateral/femoral!) takılır.',
    },
    {
      number: 6,
      title: 'İmplante GPi DBS Güvenliği & Rabdomiyoliz / Miyelopatide Süksinilkolin Yasağı!',
      content:
        'Dirençli servikal distoni nedeniyle bilateral GPi DBS takılı hastalarda diatermi MUTLAK ✕ (beyin yanığı!) ve yalnızca bipolar koter kullanılır (monopolar gerekiyorsa DBS OFF yapılır — şiddetli distoni geri döner — işlem sonrası programlayıcıyla kontrol edilir!). Servikal miyelopati veya aktif Status Distonikus/rabdomiyolizde Süksinilkolin hiperkalemik arrest riskiyle MUTLAK ✕!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Hava Yolu & Servikal Omurga Güvenliği',
      direction: 'stable',
      target: 'Deformiteye Uygun Nötr Destek · Boyun Zorla Düzeltme ✕ · Sabit / Grisel’de MILNS + Fiberoptik',
      rationale: 'Sabit spondiloz/kontraktür veya Grisel C1–C2 subluksasyonunda aşırı boyun manipülasyonu servikal kord iskemisi/kesisi yapar.',
    },
    {
      parameter: 'Nöromusküler Monitörizasyon (BoNT-A & Aspirasyon Koruması)',
      direction: 'stable',
      target: 'Düşük Başlangıç Dozu + Kantitatif TOF → Ekstübasyon Öncesi TOF ≥ 0,95 (Sugammadeks!)',
      rationale: 'Yakın BoNT-A enjeksiyonu NMB duyarlılığı ve gizli faringeal disfaji oluşturur; tam derlenme aspirasyonu önler.',
    },
    {
      parameter: 'Sıcaklık, CK & Hidrasyon (Status Distonikus Koruması)',
      direction: 'stable',
      target: '36,0–37,0 °C · Övolemi · Şiddetli Kasılmada Bazal CK & K⁺ Takibi',
      rationale: 'Hipotermi/ağrı/ilaç kesimi uyanmada şiddetli distonik spazm ve Status Distonikus (rabdomiyoliz!) tetikler.',
    },
    {
      parameter: 'Hemodinami & Pozisyon Perfüzyonu',
      direction: 'avoid_swing',
      target: 'Bazalin ±%15’i (MAP ≥ 65–75 mmHg · Brakiyal Pleksus & Karotis Basısı ✕)',
      rationale: 'Aşırı dönük boyun pozisyonunda karotis/vertebral arter gerilmesi ve brakiyal pleksus traksiyonu önlenir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Santral Antidopaminerjikler: Metoklopramid, Droperidol, Haloperidol, Proklorperazin & Prometazin',
        detail: 'Striatal D2 blokajıyla akut tortikolis krizi, okülojirik kriz ve hayatı tehdit eden laringospazm/laringeal distoni tetikler!',
        alternative: 'PONV’da Ondansetron + Deksametazon + Propofol TIVA',
      },
      {
        agent: 'Süksinilkolin (Servikal Miyelopati, Status Distonikus / Rabdomiyoliz veya İleri Kas Atrofisinde!)',
        detail: 'Üst motor nöron miyelopatisinde veya CK yükselten Status Distonikusta ölümcül hiperkalemik kardiyak arrest yapar!',
        alternative: 'Uyanık fiberoptik veya Rokuronyum (kantitatif TOF!) + Sugammadeks',
      },
      {
        agent: 'GPi DBS’li Hastada Kısa Dalga / Mikrodalga / Ultrason Diatermi & Kontrolsüz Monopolar Koter',
        detail: 'Elektrot ucunda termal beyin hasarı ve kalıcı nörolojik yıkım oluşturur!',
        alternative: 'Yalnızca bipolar koter (monopolar kaçınılmazsa DBS OFF + uzak ped + işlem sonrası programlayıcı kontrolü!)',
      },
      {
        agent: 'İntratekal / Oral Baklofen, Triheksifenidil veya Benzodiazepinlerin Ani Kesilmesi',
        detail: 'Saatler içinde şiddetli rebound distoni, Status Distonikus, hipertermi ve rabdomiyoliz tetikler!',
        alternative: 'Tüm kronik distoni ilaçlarını ameliyat sabahı devam et; NPO’da parenteral BZD/Deksmedetomidin veya NG köprüleme',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Son 2–4 Haftada Botulinum Toksini — BoNT-A Alanlarda!)',
        detail: 'Presinaptik ACh salınım azalması nedeniyle artmış duyarlılık ve uzamış nöromusküler blok görülebilir!',
        alternative: 'Standart dozun %50–75’iyle başla, kantitatif TOF ile titre et ve Sugammadeks ile tam derlenmeyi (TOF ≥ 0,95) doğrula',
      },
      {
        agent: 'Uyanık Rejyonal Anestezi (Şiddetli Dinamik Baş Hareketli / Ağrılı Servikal Distonide)',
        detail: 'İstemsiz boyun/omuz hareketleri cerrahi alanı (özellikle göz/baş-boyun/üst ekstremite) bozabilir ve yatay pozisyonda şiddetli ağrı yapabilir.',
        alternative: 'Baş yastıklaması + hafif Deksmedetomidin/Midazolam titrasyonu veya hareket cerrahiyi etkiliyorsa genel anestezi',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA + Remifentanil + Rokuronyum / Sugammadeks + Ondansetron',
        detail: 'Antidopaminerjik içermez, dinamik spazmı tam gevşetir, PONV’u önler ve TOF ≥ 0,95 ile aspirasyonsuz berrak uyanma sağlar.',
      },
      {
        agent: 'Uyanık Fiberoptik Entübasyon (Topikal Lidokain + Deksmedetomidin — Sabit Tortikolis / Anterokolis / Grisel’de)',
        detail: 'Spontan solunumu ve servikal kord güvenliğini koruyarak "entübe edilemez/ventile edilemez" felaketini önler.',
      },
      {
        agent: 'IV Difenhidramin (25–50 mg) veya IV Biperiden (2–5 mg — Akut Distonik Kriz Antidotu)',
        detail: 'İlaca bağlı veya post-op akut servikal/laringeal distoniyi dakikalar içinde hızla çözer.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Antikolinerjikler (Triheksifenidil), Baklofen (Oral / İntratekal Pompa) & Benzodiazepinler (Klonazepam)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM (ANİ KESİM = STATUS DİSTONİKUS / BAKLOFEN YOKSUNLUĞU!)',
        timing: 'İntratekal Baklofen pompası varsa rezervuar/pil durumu teyit edilir ve kesintisiz sürdürülür',
        rationale: 'Rebound distonik fırtına, hipertermi ve rabdomiyolizi önler.',
      },
      {
        drugClass: 'Botulinum Toksini Tip A (Servikal Enjeksiyonlar — Botox® / Dysport® / Xeomin®)',
        action: 'individualize',
        actionLabel: 'SON ENJEKSİYON TARİHİNİ SOR (SON 2–4 HAFTADA DİSFAJİ & NMB DUYARLILIĞI!)',
        timing: 'Elektif büyük cerrahilerde mümkünse enjeksiyondan > 4 hafta sonra (disfaji geçtiyse) planlama konforludur',
        rationale: 'Geçici faringeal disfaji/aspirasyon ve uzamış NMB bloğunu önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Değerlendirilmemiş Yeni / Ağrılı / Ateşli veya KBB Sonrası Tortikolis (Olası Grisel Sendromu C1–C2 Subluksasyon veya Posterior Fossa Kitlesi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ MUTLAK ERTELE — Önce Servikal BT / MRG & Nöroşirürji / Ortopedi Görüşü',
      detail: 'Tanınmamış C1–C2 subluksasyonu veya posterior fossa kitlesi laringoskopi sırasında kuadripleji/herniasyon yapar.',
    },
    {
      condition: 'Aktif Status Distonikus (Ateş, Şiddetli Kasılma, CK ↑↑↑) veya Yakın BoNT-A Sonrası Şiddetli Yeni Disfaji / Aspirasyon',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Distoni Stabilizasyonu veya BoNT-A Disfajisinin Gerilemesi',
      detail: 'Rabdomiyoliz ve aktif aspirasyonla elektif cerrahi yüksek solunum yetmezliği ve böbrek hasarı riski taşır.',
    },
    {
      condition: 'Stabil Kronik Servikal Distoni veya Pediatrik CMT (Hava Yolu Planı Net · İlaçlar Devam · Gerekirse Fiberoptik Hazır)',
      decision: 'proceed',
      decisionLabel: 'ZOR HAVA YOLU HAZIRLIĞI, ANTİDOPAMİNERJİK YASAĞI & KANTİTATİF TOF İLE DEVAM',
      detail: 'Deformiteye uygun baş/boyun yastıklaması ve brakiyal pleksus korumasıyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyoloji ve süre (spazmodik distoni vs konjenital CMT vs yeni/ağrılı Grisel!), pasif boyun açıklığı (dinamik mi, sabit kontraktür/anterokolis mi?), servikal radikülopati/miyelopati bulguları, son Botulinum toksini tarihi ve disfaji/ses değişikliği, tüm distoni ilaçları (intratekal Baklofen pompası!) ve GPi DBS implant kartı incelenir.',
      ],
      diagnosticsAndLabs: [
        'Sabit deformite, miyelopati, Klippel-Feil veya Grisel şüphesinde servikal grafi / BT / MRG! Ağır sürekli kasılmalarda bazal CK ve elektrolitler; DBS varsa cihaz kartı ve EKG.',
      ],
      optimizationAndConsults: [
        'Sabit zor hava yolunda uyanık fiberoptik planı hastayla paylaşılır; intratekal Baklofen pompası veya GPi DBS varsa nöroloji/programlayıcı koordinasyonu ve bipolar koter hazırlığı ameliyat öncesi tamamlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezide Propofol TIVA + Remifentanil + kantitatif TOF ile titre Rokuronyum/Sugammadeks (antidopaminerjikler ✕!) idealdir. Uygun olgularda rejyonal anestezi zor hava yolundan korur (istemsiz hareket cerrahiyi bozmuyorsa!).',
      ],
      monitoringAndAccess: [
        'Kantitatif TOF (BoNT-A NMB duyarlılığı!), standart monitörizasyon + ısı probu; İJV santral kateteri gerekiyorsa dönük boyun ve hipertrofik SCM anatomisi nedeniyle ZORUNLU USG kılavuzluğunda (tercihen kontralateral veya femoral!) yerleştirilir.',
      ],
      airwayManagement: [
        'Dinamik spazmda indüksiyon sonrası boyun gevşese bile video laringoskopi ve zor hava yolu arabası hazır tutulur; sabit kontraktür, anterokolis, miyelopati veya Grisel sendromunda spontan solunum korunarak UYANIK FİBEROPTİK ENTÜBASYON yapılır ve boyun ASLA zorla düzeltilmez!',
      ],
      inductionAndMaintenance: [
        'PONV’da yalnızca Ondansetron + Deksametazon verilir (Metoklopramid/Droperidol/Prometazin MUTLAK ✕!). GPi DBS varsa yalnızca bipolar koter kullanılır ve diatermi yasaklanır.',
      ],
      ventilationFluidPosition: [
        'Baş ve boyun zorla nötre çekilmeden deformitenin tolere ettiği açıda bol yastık/jel pedlerle desteklenir; omuz/kol pozisyonunda brakiyal pleksus gerilmesi ve göz/kulak basısı kesinlikle önlenir; normotermi (36,0–37,0 °C) korunur.',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 doğrulanır; BoNT-A disfajisi veya sabit zor hava yolu varsa hasta tam uyanık, güçlü yutma/öksürükle ve pürüzsüz (ağrı/titreme olmadan — rebound spazm ✕!) ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Sabit zor hava yolu, yakın BoNT-A disfajisi, Grisel instabilitesi veya yüksek doz distoni ilacı/DBS kullanan hastalar PACU/HDU’da solunum (laringospazm/aspirasyon!) ve distoni şiddeti açısından yakından izlenir.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (Parasetamol + NSAİİ kontrendike değilse + lokal/periferik blok + titre kısa etkili opioid — ağrı şiddetli rebound servikal spazm tetikler!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Triheksifenidil, oral/intratekal Baklofen ve Klonazepam aksatılmadan sürdürülür; DBS kapatıldıysa derlenmede hemen açılır; post-op ani akut boyun/laringeal spazmda IV Difenhidramin/Biperiden el altında tutulur!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'torticollis-pediatric-grisel-and-dbs',
      title: 'İki Özel Klinik Senaryo: Pediatrik Konjenital Tortikolis (CMT) / Grisel Sendromu & GPi DBS Güvenliği',
      badge: 'Pediatri · Grisel · DBS',
      tone: 'indigo',
      items: [
        'Pediatrik Konjenital Müsküler Tortikolis (CMT) & Grisel Sendromu: CMT’de tek taraflı fibrotik SCM kordonu, plagiosefali/yüz asimetrisi ve eşlik eden gelişimsel kalça displazisi bulunur; SCM gevşetme cerrahisinde boyun zorla ekstansiyona getirilmeden video laringoskopi / güvenli ETT (veya uygun olguda LMA) + göz/boyun yastıklaması uygulanır. Buna karşın KBB (adenotonsillektomi) veya ÜSYE sonrası çocukta gelişen ağrılı tortikolis GRİSEL SENDROMU (C1–C2 rotatuvar subluksasyonu) olup instabil servikal omurga olarak yönetilir (boyun BT + MILNS + fiberoptik!).',
        'Bilateral GPi DBS Güvenliği (Dirençli Servikal Distoni): Kısa dalga/mikrodalga/ultrason diatermi MUTLAK ✕; yalnızca bipolar koter kullanılır. Monopolar koter kaçınılmazsa DBS programlayıcıyla geçici OFF yapılır (kapatılınca dakikalar-saatler içinde ağır distonik spazm geri döner → işlem bitiminde derhal ON yapılıp kontrol ettirilir!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Perioperatif Akut Distonik Kriz / Laringospazm (İlaca Bağlı) vs Status Distonikus (Rabdomiyoliz + Hipertermi)',
    subtitle: 'Ani Boyun/Larenks Spazmında İlk 60 Saniye Antidot Kurtarması vs YBÜ Status Distonikus Yönetimi',
    triggers: [
      'Yanlışlıkla verilen Metoklopramid, Droperidol, Haloperidol veya Prometazin (akut servikal/laringeal distoni!)',
      'Oral/intratekal Baklofen, Triheksifenidil, BZD veya GPi DBS’in ani kesilmesi + enfeksiyon/ağrı/ateş (Status Distonikus!)',
    ],
    recognition: [
      'AKUT İLACA BAĞLI DİSTONİ / LARİNGOSPAZM: Ani ağrılı boyun bükülmesi, okülojirik kriz, dil protrüzyonu veya inspiratuvar stridor/hava yolu tıkanıklığı!',
      'STATUS DİSTONİKUS (“DİSTONİK FIRTINA”): Durmayan şiddetli generalize/servikal kas kasılmaları, yüksek ateş (> 39 °C), taşikardi, solunum yorgunluğu, hızla yükselen CK (> 1000–10.000) ve miyoglobinüri!',
    ],
    immediateSteps: [
      '1. AKUT İLACA BAĞLI DİSTONİ / LARİNGEAL SPAZM İSE (HIZLI ANTİDOT!): Tetikleyici antidopaminerjiği derhal kes, %100 O₂ ver ve hemen IV DİFENHİDRAMİN (25–50 mg; çocuk 1 mg/kg) veya IV BİPERİDEN (2–5 mg) uygula — çoğu olgu 2–5 dakika içinde dramatik biçimde çözülür! Stridor düzelmezse Rokuronyum ile güvenli entübasyon yap!',
      '2. STATUS DİSTONİKUS (“DİSTONİK FIRTINA”) İSE: Hava yolu tehlikede veya hipertermi/asidoz varsa erken dönemde ROKURONYUM ile entübe et (rabdomiyolizde SÜKSİNİLKOLİN MUTLAK ✕!); derin IV Midazolam / Propofol / Deksmedetomidin sedasyonu başlat!',
      '3. RABDOMİYOLİZ & NEDEN TEDAVİSİ (YBÜ): Agresif izotonik %0,9 NaCl hidrasyonu (idrar çıkışı > 1–2 mL/kg/saat), aktif soğutma, seri CK/K⁺/böbrek takibi yap; kesilen Baklofen/Triheksifenidil/GPi DBS’i derhal geri başlat (intratekal Baklofen pompası arızası varsa acil Nöroşirürji)!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Acil Hava Yolu & Laringospazm Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Etiyoloji (dinamik spazm vs sabit kontraktür/CMT vs ağrılı Grisel C1–C2 instabilitesi!) ve servikal nörolojik/miyelopati durumu doğrulandı',
    'Sabit tortikolis, anterokolis, miyelopati veya Grisel’de zor hava yolu arabası + uyanık fiberoptik planlandı (boyun ASLA zorla düzeltilmedi!)',
    'Son 2–4 haftada Botulinum toksini (BoNT-A) enjeksiyonu ve disfaji sorgulandı; düşük doz Rokuronyum + kantitatif TOF + Sugammadeks hazırlandı',
    'Metoklopramid, Droperidol, Haloperidol ve Prometazin yasaklandı (PONV: Ondansetron + Deksametazon); kronik Baklofen/Triheksifenidil/Klonazepam kesilmedi',
    'Baş-boyun deformiteye uygun yastıklandı (brakiyal pleksus koruması!), İJV kateteri USG ile planlandı ve GPi DBS varsa diatermi yasaklanıp bipolar koter hazırlandı',
  ],
  contextualLinks: [
    {
      label: 'Parkinson Hastalığı (Antidopaminerjik Yasağı, Hareket Bozukluğu & DBS Güvenliği)',
      href: '#arac=comorbidities&sub=parkinsons-disease',
      badge: 'Nöroloji',
    },
    {
      label: 'Huntington Hastalığı — HD (Hareket Bozukluğu, Disfaji & Aspirasyon Koruması)',
      href: '#arac=comorbidities&sub=huntington-disease',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Chiari Malformasyonu (Kraniyoservikal Bileşke, Nötr Boyun & Klippel-Feil)',
      href: '#arac=comorbidities&sub=chiari-malformation',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Multipl Skleroz — MS (İntratekal Baklofen Yoksunluğu, Spastisite & Uhthoff)',
      href: '#arac=comorbidities&sub=multiple-sclerosis',
      badge: 'Nöroloji',
    },
    {
      label: 'Acil Hava Yolu Krizi Protokolü (Sabit Tortikolis & Akut Laringeal Distoni)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Aspirasyon Acil Protokolü (BoNT-A Enjeksiyonu Sonrası Gizli Disfaji)',
      href: '#arac=emergencies&sub=aspiration',
      badge: 'Acil Kriz',
    },
    {
      label: 'Malign Hipertermi Acil Protokolü (Status Distonikus & Rabdomiyoliz Ayırımı)',
      href: '#arac=emergencies&sub=mh',
      badge: 'Acil Kriz',
    },
    {
      label: 'Deksmedetomidin Protokolü (Uyanık Fiberoptik Entübasyon Sedasyonu)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (Spazm Gevşeten & Antiemetik TIVA)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (BoNT-A NMB Duyarlılığında TOF ≥ 0,95 Tam Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Rokuronyum Protokolü (Miyelopati & Status Distonikusta Süksinilkolinsiz Entübasyon)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Spasmodic Torticollis (Cervical Dystonia) & Movement Disorders.',
      type: 'textbook',
      note: 'Dinamik spazm vs sabit kontraktür/spondiloz hava yolu ayrımı, antidopaminerjik yasağı, BoNT-A disfajisi ve pozisyonlama ilkeleri.',
    },
    {
      citation:
        'Allen NM, Lin JP, Lynch T, King MD. Status Dystonicus: A Practice Guide. Dev Med Child Neurol. 2014;56(2):105–112 & Albanese A, et al. EFNS Guidelines on Diagnosis and Treatment of Primary Dystonias. Eur J Neurol. 2011.',
      type: 'guideline',
      note: 'Status Distonikus (rabdomiyoliz, hipertermi, Baklofen/DBS kesimi) acil yönetimi, BoNT-A yan etkileri ve GPi DBS kuralları.',
    },
    {
      citation:
        'Karkos PD, Benton J, Leong SC, et al. Grisel’s Syndrome in Otolaryngology: A Systematic Review. Int J Pediatr Otorhinolaryngol. 2007;71:1823–1827 & ASA Practice Guidelines for Management of the Difficult Airway (2022).',
      type: 'guideline',
      note: 'KBB/ÜSYE sonrası Grisel sendromu (atlantoaksiyel rotatuvar subluksasyon) instabilitesi ve uyanık fiberoptik entübasyon stratejileri.',
    },
  ],
};
