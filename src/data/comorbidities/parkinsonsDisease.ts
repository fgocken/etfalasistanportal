import { ComorbidityDefinition } from '../../types/comorbidities';

export const parkinsonsDisease: ComorbidityDefinition = {
  id: 'parkinsons-disease',
  name: 'Parkinson Hastalığı (Levodopa “Dakikasında” Kuralı, Antidopaminerjik & Meperidin Yasağı, PHS & DBS Güvenliği)',
  englishName:
    'Parkinson’s Disease (PD) — On-Time Levodopa & Non-Oral Bridging (Rotigotine Patch / NG / Duodopa / Foslevodopa), Parkinsonism-Hyperpyrexia Syndrome (PHS), Antidopaminergic (Metoclopramide/Haloperidol) & MAO-B/Meperidine Bans, Airway Stridor/Aspiration, Autonomic Hypotension & DBS Electrocautery Safety',
  shortCode: 'Parkinson Hastalığı',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: false,
  aliases: [
    'Parkinson Hastalığı',
    'Parkinson',
    'Parkinson’s Disease',
    'Parkinsons Disease',
    'Levodopa',
    'Parkinsonizm-Hiperpireksi Sendromu',
    'PHS',
    'Rotigotin Yaması',
    'Duodopa',
    'Foslevodopa',
    'Derin Beyin Stimülatörü',
    'DBS',
    'Selegilin',
    'Rasagilin',
  ],
  tags: [
    { label: '1. Kural: Levodopa DAKİKASINDA Verilir (Sabah İlk Vaka · Uzun NPO’da NG / Rotigotin Yaması · PHS ✕!)', tone: 'rose' },
    { label: 'Antidopaminerjik Yasağı: Metoklopramid, Droperidol, Haloperidol & Prometazin MUTLAK ✕ (Ondansetron Seç!)', tone: 'amber' },
    { label: 'MAO-B (Selegilin/Rasagilin) + Meperidin / Tramadol = Serotonin Sendromu ✕ · Efedrin ✕ (Fenilefrin/NA!)', tone: 'indigo' },
    { label: 'DBS’te Bipolar Koter & Diatermi ✕ · Sessiz Aspirasyon & Laringospazm · Parkinson’s Foundation & Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Parkinson’s Foundation Hospital Care Recommendations (2023) · NICE / CPOC Perioperative PD · Stoelting’s 8e',
  summary:
    'Parkinson Hastalığı (PD), substantia nigra pars compacta’daki dopaminerjik nöronların progresif kaybıyla istirahat tremoru, bradikinezi, rijidite, postural instabilite, otonomik disfonksiyon ve orofaringeal disfaji oluşturan nörodejeneratif bir hareket bozukluğudur. (Derin Beyin Stimülatörü [DBS] yerleştirme cerrahisinin kendi prosedür protokolü portalın Prosedürler modülündedir.) Non-nöroşirürjik cerrahiye (ortopedi/kalça kırığı, üroloji, batın, katarakt, KBB) gelen Parkinson hastasında altı anestezi kuralı ölümcül komplikasyonları önler: (1) Levodopa “dakikasında” kuralı: Yarı ömrü yalnızca 1–2 saattir — hasta sabah ilk vaka alınır, Levodopa ameliyat sabahı bir yudum suyla tam saatinde verilir; uzun NPO/GİS cerrahisinde NG/OG sonda ile ezilmiş Levodopa, transdermal Rotigotin yaması (LED eşdeğeri!) veya mevcut Duodopa®/SC Foslevodopa pompası sürdürülür (ani kesim = göğüs duvarı kilitlenmesi, laringospazm ve ölümcül Parkinsonizm-Hiperpireksi Sendromu [PHS]!); (2) Antidopaminerjik yasağı: Metoklopramid, Droperidol, Haloperidol, Proklorperazin ve Prometazin MUTLAK ✕ → PONV’da Ondansetron + Deksametazon, ajitasyonda Ketiapin/Pimavanserin seçilir; (3) MAO-B inhibitörleri (Selegilin, Rasagilin, Safinamid): Meperidin, Tramadol, Metadon, Linezolid ve Metilen Mavisi ölümcül Serotonin Sendromu yapar (MUTLAK ✕!); Efedrin yerine direkt Fenilefrin/Noradrenalin kullanılır; (4) Hava yolu & solunum: Sessiz aspirasyon (1 numaralı mortalite nedeni!), ekstübasyon sonrası laringeal kas rijiditesi/stridor ve restriktif göğüs duvarı sertliği → “ON” fazında, tam uyanık ve TOF ≥ 0,95 (Sugammadeks!) olmadan ekstübasyon ✕; (5) Otonomik nöropati: Şiddetli ortostatik/indüksiyon hipotansiyonu → övolemi + titre direkt vazopressör; (6) İmplante DBS cihazında diatermi MUTLAK ✕, bipolar koter zorunlu tercih ve monopolar kaçınılmazsa DBS geçici kapatılıp işlem sonrası programlayıcıyla kontrol edilir!',
  redFlagBanner: {
    title: 'PARKİNSON HASTALIĞI 5 MUTLAK ANESTEZİ TUZAĞI — LEVODOPA KESİMİ (PHS!), ANTİDOPAMİNERJİKLER (METOKLOPRAMİD/HALOPERİDOL), MAO-B + MEPERİDİN/TRAMADOL SEROTONİN SENDROMU, EKSTÜBASYON STRİDORU VE DBS DİATERMİ / KOTER',
    message:
      '1) LEVODOPA ASLA ATLANMAZ: YARI ÖMRÜ 1–2 SAATTİR! ANİ KESİM SAATLER İÇİNDE GÖĞÜS DUVARI RİJİDİTESİ, LARİNGOSPAZM, ASPİRASYON VE ÖLÜMCÜL PARKİNSONİZM-HİPERPİREKSİ SENDROMU (PHS — ATEŞ > 40 °C, CK ↑↑↑, NMS BENZERİ!) YAPAR → SABAH İLK VAKA + TAM SAATİNDE LEVODOPA (NPO’DA NG / ROTİGOTİN YAMASI!). 2) ANTİDOPAMİNERJİKLER MUTLAK ✕: METOKLOPRAMİD, DROPERİDOL, HALOPERİDOL, PROKLORPERAZİN VE PROMETAZİN ASLA VERİLMEZ → PONV’DA ONDANSETRON + DEKSAMETAZON, AJİTASYONDA KETİAPİN! 3) MAO-B İNHİBİTÖRLERİ (SELEGİLİN / RASAGİLİN / SAFİNAMİD): MEPERİDİN, TRAMADOL, METADON VE LİNEZOLİD ÖLÜMCÜL SEROTONİN SENDROMU YAPAR (MUTLAK ✕!); HİPOTANSİYONDA EFEDRİN YERİNE DİREKT FENİLEFRİN / NORADRENALİN! 4) HAVA YOLU: SESSİZ ASPİRASYON + EKSTÜBASYON SONRASI LARİNGEAL RİJİDİTE / STRİDOR → “ON” FAZINDA, TAM UYANIK & TOF ≥ 0,95 OLMADAN EKSTÜBE ETME! 5) İMPLANTE DBS CİHAZI: DİATERMİ MUTLAK ✕ (BEYİN YANIĞI!); YALNIZCA BİPOLAR KOTER (MONOPOLAR KAÇINILMAZSA DBS OFF + UZAK PED)!',
  },
  cockpitHighlights: [
    {
      label: 'Levodopa: Dakikasında!',
      value: 'Sabah İlk Vaka · NG / Rotigotin',
      detail: 'Yarı ömür 1–2 saat! Kesilirse PHS (NMS benzeri!), rijidite & stridor! Uzun NPO’da NG Levodopa veya Rotigotin yaması!',
      tone: 'rose',
    },
    {
      label: 'Yasaklı İlaçlar (D2 & MAO-B)',
      value: 'Metoklopramid / Haloperidol ✕',
      detail: 'PONV: Ondansetron + Deksametazon! MAO-B’de Meperidin/Tramadol/Efedrin ✕ (Serotonin sendromu → Fenilefrin/NA!).',
      tone: 'amber',
    },
    {
      label: 'DBS & İleri Pompa Güvenliği',
      value: 'Diatermi ✕ · Bipolar Koter!',
      detail: 'DBS: Kısa dalga diatermi öldürür! EKG artefaktı VF’yi taklit eder! Duodopa® / SC Foslevodopa pompalarını kesme!',
      tone: 'indigo',
    },
    {
      label: 'Hava Yolu, Otonomi & POD',
      value: 'Aspirasyon · Ortostatik · EEG',
      detail: 'Sessiz aspirasyon + ekstübasyon laringospazmı! Otonomik hipotansiyonu önle; Alzheimer/PDD gibi BZD/Atropin ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Dopaminerjik Tükenme & Levodopa’nın Kısa Yarı Ömrü (1–2 Saat): Striatal dopamin kaybı motor kontrolü ağızdan alınan Levodopa’nın saatlik plazma piklerine bağımlı kılar. Bir-iki dozun dahi gecikmesi hastayı hızla şiddetli “off” durumuna (göğüs duvarı rijiditesi, faringeal/laringeal kas kilitlenmesi, yutamama, akut solunum yetmezliği) ve nadiren yüksek mortaliteli Parkinsonizm-Hiperpireksi Sendromuna (PHS — NMS benzeri ateş, rabdomiyoliz, otonomik fırtına!) sürükler.',
    'Orofaringeal Disfaji, Gastroparezi & Üst Hava Yolu Rijiditesi: Parkinson hastalarının > %50–80’inde sessiz aspirasyon, gecikmiş mide boşalması (gastroparezi → hem aspirasyon riski hem düzensiz Levodopa emilimi!) ve intrensek laringeal kasların kasılmasına bağlı ekstübasyon sonrası ani inspiratuvar stridor/laringospazm gelişir. Aspirasyon pnömonisi en sık ölüm nedenidir.',
    'Otonomik Nöropati & Kardiyovasküler Kırılganlık: İleri Parkinson’da (ve özellikle atipik parkinsonizm / MSA’da!) baroreseptör refleks kaybı ve periferik noradrenalin depolarının tükenmesi nedeniyle indüksiyonda ve spinal blokta şiddetli ortostatik hipotansiyon gelişir; indirekt ajanlar (Efedrin) etkisiz veya MAO-B ile tehlikeli hipertansif yanıt verebilir.',
    'Nöropsikiyatrik Kırılganlık (PD Demansı / Halüsinasyonlar) & İleri Cihaz Tedavileri: Uzun süreli Parkinson hastalarının %30–50’sinde bilişsel bozukluk/görsel halüsinasyonlar ve yüksek Postoperatif Deliryum (POD) riski vardır (Benzodiazepin ve santral antikolinerjiklere aşırı duyarlı!). Modern dönemde DBS implantı, jejunal Duodopa® (LCIG) pompası ve 24 saatlik subkutan Foslevodopa-Foskarbidopa (Vyalev®/Produodopa®) infüzyonları yaygınlaşmıştır.',
  ],
  severityClassification: {
    title: 'Parkinson Hastalığı Evreleri (Hoehn & Yahr) ve Perioperatif Risk Triyajı',
    rows: [
      {
        stage: 'Evre 1–2 — Erken / Hafif PD (Tek veya İki Taraflı · Denge Korunmuş · Düşük Doz İlaç)',
        criteria:
          'Disfaji yok, ortostatik hipotansiyon minimal, ilaç saatlerine bağımlılık orta düzeyde.',
        anestheticImplication:
          'Sabah ilk vaka planlanır; Levodopa/MAO-B zamanında verilir, Metoklopramid/Droperidol/Haloperidol ve Meperidin/Tramadol yasaklanır; rejyonal veya genel anestezi güvenle uygulanır.',
      },
      {
        stage: 'Evre 3 — Orta PD (Motor Dalgalanmalar “On-Off” · Diskineziler · Postural İnstabilite)',
        criteria:
          'Sık dozlu Levodopa (3–5+ kez/gün), belirgin “off” rijiditesi, gastroparezi ve ortostatik hipotansiyon.',
        anestheticImplication:
          'DAKİKASINDA LEVODOPA ZORUNLU! 4–6 saatten uzun açlık/cerrahide ameliyat öncesi NG Levodopa veya transdermal Rotigotin yaması (LED hesabı!) hazırlanır; profilaktik direkt Fenilefrin/Noradrenalin!',
      },
      {
        stage: 'Evre 4–5 — İleri PD (Ağır Disfaji / Aspirasyon · Demans / POD · Otonomik Yetersizlik)',
        criteria:
          'Yardıma bağımlı/tekerlekli sandalye, sessiz aspirasyon pnömonisi öyküsü, restriktif göğüs duvarı sertliği, PDD/halüsinasyonlar.',
        anestheticImplication:
          'Yüksek aspirasyon ve post-op solunum/stridor riski → mümkünse rejyonal blok (sedasyonsuz/hafif); genel anestezide modifiyeli RSI (Rokuronyum), işlenmiş EEG (burst suppression ✕!), “ON” fazında tam uyanık ekstübasyon ve HDU/YBÜ!',
      },
      {
        stage: 'Cihaz / İnfüzyon Destekli PD (İmplante DBS · Duodopa® Jejunal Pompa · SC Foslevodopa / Apomorfin)',
        criteria:
          'Subtalamik/GPi DBS pili veya sürekli enteral/subkutan dopaminerjik infüzyon pompası.',
        anestheticImplication:
          'DBS’te diatermi MUTLAK ✕, yalnızca bipolar koter (monopolar gerekiyorsa DBS OFF + uzak ped + işlem sonrası kontrol!). Duodopa®/SC Foslevodopa cerrahi boyunca mümkünse KESİLMEDEN sürdürülür!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1 Numaralı Kural — Levodopa “Dakikasında” Verilir (Sabah İlk Vaka · Uzun NPO’da NG veya Rotigotin Yaması!)',
      content:
        'Levodopa’nın yarı ömrü yalnızca 1–2 saattir! Hasta mutlaka sabah ilk vaka alınır ve normal doz saatinde bir yudum suyla (tüm ameliyat sabahı boyunca!) verilir. Cerrahi/NPO süresi > 4–6 saat olacaksa veya GİS ameliyatında oral alım yasaksa ASLA boş bırakılmaz: enteral yol açıksa NG/OG sondadan ezilmiş/dağılan Levodopa, GİS kapalıysa Nöroloji ile Levodopa Eşdeğer Dozu (LED) hesaplanarak transdermal Rotigotin yaması (veya mevcut SC Foslevodopa/Apomorfin) başlanır!',
    },
    {
      number: 2,
      title: 'Antidopaminerjik İlaç Yasağı — Metoklopramid, Droperidol, Haloperidol & Prometazin MUTLAK ✕!',
      content:
        'Santral D2 reseptör antagonistleri (Metoklopramid, Droperidol, Haloperidol, Proklorperazin, Prometazin, Klorpromazin) beyinde kalan dopamin iletimini bloke ederek akut şiddetli rijidite, laringospazm, distoni ve PHS/NMS yapar! PONV’da Ondansetron + Deksametazon (gerekirse periferik Domperidon!), post-op ajitasyonda ise Ketiapin veya YBÜ’de Deksmedetomidin kullanılır!',
    },
    {
      number: 3,
      title: 'MAO-B İnhibitörleri (Selegilin · Rasagilin · Safinamid) — Meperidin, Tramadol & Efedrin MUTLAK ✕!',
      content:
        'MAO-B inhibitörleri (özellikle Selegilin > 10 mg/gün seçiciliğini kaybederek MAO-A’yı da inhibe eder!) serotonerjik opioidlerle (Meperidin/Petidin, Tramadol, Metadon, Dekstrometorfan) ve Linezolid/Metilen Mavisiyle ölümcül Serotonin Sendromu + hiperpireksi + hipertansif kriz oluşturur! Hipotansiyonda indirekt Efedrin yerine direkt etkili Fenilefrin veya Noradrenalin titre edilir!',
    },
    {
      number: 4,
      title: 'Sessiz Aspirasyon & Ekstübasyon Sonrası Laringeal Rijidite / Stridor Koruması!',
      content:
        'Orofaringeal disfaji + gastroparezi nedeniyle aspirasyon riski yüksektir; ekstübasyon sonrası (özellikle Levodopa düzeyi düştüyse!) intrensek laringeal kas spazmıyla ani stridor ve hava yolu tıkanıklığı gelişebilir! Hasta mutlaka dopaminerjik “ON” fazında, tam uyanık, güçlü öksürük/yutma refleksiyle ve Sugammadeks ile TOF ≥ 0,95 doğrulanarak ekstübe edilir (yüksek doz Fentanil/Remifentanil boluslarının göğüs duvarı rijiditesini artıracağı unutulmaz!).',
    },
    {
      number: 5,
      title: 'Otonomik Hipotansiyon, Rejyonal Anestezi Avantajı & POD (Deliryum) Koruması!',
      content:
        'Baroreseptör kaybı nedeniyle indüksiyon ve spinal blokta şiddetli hipotansiyon gelişebilir → övolemik hidrasyon + düşük doz direkt Fenilefrin/Noradrenalin hazır! Rejyonal anestezi (periferik blok / dikkatli titre epidural-spinal) oral Levodopa devamına izin vererek aspirasyon ve POD’u azaltır (şiddetli tremor cerrahi alanı bozuyorsa genel anestezi!). POD önlemek için Benzodiazepin, santral antikolinerjik (Atropin/Skopolamin — bradikardide Glikopirolat!) ve EEG burst suppression yasaklanır!',
    },
    {
      number: 6,
      title: 'İmplante DBS (Derin Beyin Stimülatörü) & Pompa (Duodopa® / SC Foslevodopa) Ameliyathane Güvenliği!',
      content:
        'DBS’li hasta non-nöroşirürjik cerrahiye geldiğinde: (1) Kısa dalga/mikrodalga/ultrason DİATERMİ MUTLAK ✕ (elektrot ısınması → ölümcül beyin yanığı!); (2) Yalnızca BİPOLAR koter kullanılır (monopolar kaçınılmazsa DBS OFF yapılır, koter pedi IPG’den en uzak noktaya yerleştirilir ve cerrahi sonrası programlayıcıyla kontrol edilir!); (3) Açık DBS EKG’de VF benzeri artefakt yapar; (4) Defibrilasyon pedleri IPG’den ≥ 10–15 cm uzağa (AP) konur!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı (Otonomik Nöropati & Ortostatik Hipotansiyon)',
      direction: 'avoid_swing',
      target: 'Bazal MAP’in ≥ %85–90’ı (MAP ≥ 65–75 mmHg · Direkt Fenilefrin / Noradrenalin · Efedrin ✕)',
      rationale: 'Otonom nöropati ve dopaminerjik ilaç vazodilatasyonu indüksiyon ve spinal blokta ani derin hipotansiyon yapar.',
    },
    {
      parameter: 'Kardiyak Ritim & DBS EKG Artefaktı',
      direction: 'stable',
      target: 'Sinüs Ritmi · EKG Artefaktı (DBS!) vs Gerçek Aritmi Ayrımı (Nabız / Arter Dalga Formu!)',
      rationale: 'Yüksek frekanslı DBS uyarısı EKG’de atriyal fibrilasyon veya ventriküler fibrilasyonu taklit edebilir; nabız/SpO₂/arter trasesiyle doğrulanır.',
    },
    {
      parameter: 'Anestezi Derinliği (POD Koruması) & Nöromusküler Derlenme',
      direction: 'stable',
      target: 'İşlenmiş EEG (BIS 40–60 · Burst Suppression %0) · Kantitatif TOF ≥ 0,95 (Sugammadeks!)',
      rationale: 'PD demansında burst suppression POD’u tetikler; minimal rezidüel blok bile disfajili hastada aspirasyon ve laringospazm yapar.',
    },
    {
      parameter: 'Sıcaklık, Hidrasyon & Dopaminerjik Süreklilik',
      direction: 'stable',
      target: '36,0–37,0 °C (Ateş → PHS Şüphesi!) · Övolemi · Dopaminerjik Kesinti Süresi = 0 Saat',
      rationale: 'Hipertermi + rijidite PHS kırmızı bayrağıdır; Rotigotin yaması varsa ısıtıcı battaniye doğrudan yama üzerine konmaz (doz boşalması!).',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Santral Antidopaminerjikler: Metoklopramid, Droperidol, Haloperidol, Proklorperazin, Prometazin & Klorpromazin',
        detail: 'Striatal D2 reseptörlerini bloke ederek akut şiddetli parkinsonizm, laringospazm, distoni ve ölümcül PHS/NMS krizini tetikler!',
        alternative: 'PONV: Ondansetron + Deksametazon (± Domperidon); Ajitasyon: Ketiapin / Pimavanserin / YBÜ’de Deksmedetomidin',
      },
      {
        agent: 'Meperidin (Petidin), Tramadol, Metadon, Linezolid & Metilen Mavisi (MAO-B İnhibitörü Alanlarda!)',
        detail: 'Selegilin, Rasagilin veya Safinamid ile birleşerek ölümcül Serotonin Sendromu, hiperpireksi, rijidite ve hipertansif kriz yapar!',
        alternative: 'Parasetamol + periferik sinir bloğu + dikkatli titre Fentanil / Hidromorfon / Morfin',
      },
      {
        agent: 'Benzodiazepinler, Santral Antikolinerjikler (Atropin, Skopolamin) & İndirekt Vazopressör Efedrin',
        detail: 'BZD ve Atropin/Skopolamin PD demansında ağır POD yapar; Efedrin otonom nöropatide etkisiz veya MAO-B ile ani hipertansif kriz oluşturur!',
        alternative: 'Bradikardide kan-beyin bariyerini geçmeyen Glikopirolat; hipotansiyonda direkt Fenilefrin / Noradrenalin',
      },
      {
        agent: 'DBS’li Hastada Kısa Dalga / Mikrodalga / Ultrason Diatermi & Kontrolsüz Monopolar Koter',
        detail: 'Diatermi beyin içindeki elektrot ucunu ısıtarak kalıcı nörolojik yıkım ve ölüme yol açar!',
        alternative: 'Yalnızca bipolar koter (monopolar kaçınılmazsa DBS OFF + uzak ped + işlem sonrası programlayıcı kontrolü!)',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz Fentanil / Remifentanil Bolusları',
        detail: 'Parkinson’da zaten var olan göğüs duvarı ve laringeal kas rijiditesini şiddetlendirerek ventilasyonu zorlaştırabilir!',
        alternative: 'Yavaş, düşük doz titrasyon ve erken nöromusküler blok / multimodal opioid-sparing analjezi',
      },
      {
        agent: 'Transdermal Rotigotin Yaması Altında Isıtıcı Battaniye veya Koter Pedi',
        detail: 'Isı artışı yamadan ani ilaç boşalmasına (ağır hipotansiyon, bulantı, halüsinasyon!) ve alüminyum içeren yamalarda cilt yanığına yol açar!',
        alternative: 'Yamanın yerini işaretle, ısıtıcı ve koter pedini yamadan kesinlikle uzak tut',
      },
      {
        agent: 'Propofol (İndüksiyon / Uyanmada Geçici Diskinezi vs Antiparkinson Faydası)',
        detail: 'Propofol genel olarak Parkinson’da çok güvenlidir ve bulantıyı önler; ancak nadiren geçici, kendi kendini sınırlayan diskineziler (nöbetle karıştırılmamalı!) görülebilir.',
        alternative: 'Genel anestezide EEG kılavuzluğunda güvenle kullanılabilir',
      },
    ],
    preferred: [
      {
        agent: 'Rejyonal Anestezi (USG Periferik Sinir Bloğu / Dikkatli Titre Epidural-Spinal — Profilaktik Fenilefrinli)',
        detail: 'Oral Levodopa’nın kesintisiz devamına izin verir, hava yolu manipülasyonunu, aspirasyonu ve POD riskini azaltır.',
      },
      {
        agent: 'Propofol TIVA veya Sevofluran (EEG Kılavuzlu) + Rokuronyum / Sugammadeks + Ondansetron + Glikopirolat',
        detail: 'Antidopaminerjik ve santral antikolinerjik içermeden berrak uyanma, tam NMB derlenmesi ve güçlü PONV koruması sağlar.',
      },
      {
        agent: 'Ketiapin (Post-Op Ajitasyon) & Transdermal Rotigotin / NG Levodopa (NPO Köprülemesi)',
        detail: 'Motor parkinsonizmi kötüleştirmeden psikozu yönetir ve NPO döneminde PHS’yi önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Levodopa / Karbidopa (veya Benserazid) · COMT İnhibitörleri (Entakapon/Opikapon) · Dopamin Agonistleri',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DAHİL TAM SAATİNDE KESİNLİKLE DEVAM! (NPO’DA NG / ROTİGOTİN KÖPRÜSÜ!)',
        timing: 'Sabah ilk vaka; ameliyat odasına girmeden hemen önce son doz bir yudum suyla verilir ve uyanır uyanmaz sonraki doz zamanında uygulanır',
        rationale: '1–2 saatlik kısa yarı ömür nedeniyle tek geciken doz bile göğüs duvarı kilitlenmesi, stridor ve PHS’ye yol açar.',
      },
      {
        drugClass: 'MAO-B İnhibitörleri (Selegilin, Rasagilin, Safinamid)',
        action: 'continue',
        actionLabel: 'DEVAM ET (KESİLİRSE PARKİNSONİZM KÖTÜLEŞİR) — ANCAK MEPERİDİN / TRAMADOL / EFEDRİN MUTLAK ✕!',
        timing: 'Sabah devam; anestezide yalnızca güvenli direkt ajanlar (Fentanil/Fenilefrin/NA) seçilir',
        rationale: 'İrreversibl etkileri 2 hafta sürdüğünden son gün kesmek etkileşimi ortadan kaldırmaz; güvenli anestezi ajanlarıyla devam en doğru yaklaşımdır.',
      },
      {
        drugClass: 'Duodopa® (Jejunal LCIG) · SC Foslevodopa-Foskarbidopa (Vyalev®/Produodopa®) · SC Apomorfin Pompaları',
        action: 'continue',
        actionLabel: 'CERRAHİ BOYUNCA MÜMKÜNSE KESİLMEDEN SÜRDÜR (GİS CERRAHİSİNDE NÖROLOJİYLE SC / ROTİGOTİN KÖPRÜSÜ!)',
        timing: 'Kateter/pompa ameliyat sahasından uzak ve koter/ısıtıcıdan korunmuş halde devam ettirilir',
        rationale: 'Sürekli dopaminerjik uyarı kesilirse saatler içinde şiddetli “off” krizi ve PHS gelişir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Parkinsonizm-Hiperpireksi Sendromu (PHS: Ateş, Şiddetli Rijidite, CK ↑↑↑, Konfüzyon) veya Akut Aspirasyon Pnömonisi',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF CERRAHİLERİ MUTLAK ERTELE — Acil Nöroloji / YBÜ & Dopaminerjik Restorasyon',
      detail: 'PHS ve aspirasyon pnömonisi yüksek mortalitelidir; dopaminerjik tedavi ve enfeksiyon kontrolü sağlanmadan elektif anestezi yapılamaz.',
    },
    {
      condition: 'İmplante DBS Cihazı Olup Monopolar Koter Gerektiren Cerrahide Programlayıcı / Nöroloji Planı Hazır Değilse',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce DBS Üretici Kartı, Bipolar Koter veya Programlayıcı / Nöroloji Koordinasyonu',
      detail: 'Kontrolsüz monopolar koter veya diatermi DBS elektrodunda termal beyin hasarı oluşturabilir.',
    },
    {
      condition: 'İlaç Saatleri ve NPO Köprüleme Planı (NG / Rotigotin) Net, Sabah İlk Vaka Planlanmış Stabil PD',
      decision: 'proceed',
      decisionLabel: 'DAKİKASINDA LEVODOPA, ANTİDOPAMİNERJİK & MEPERİDİN YASAĞI VE DBS KURALLARIYLA DEVAM',
      detail: 'Hava yolu/aspirasyon hazırlığı ve direkt vazopressörle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Tam ilaç listesi ve SAATLERİ (Levodopa doz aralıkları, MAO-B, Amantadin, pompalar!), “on-off” dalgalanmaları, disfaji/boğulma/pnömoni öyküsü, ortostatik baş dönmesi, uyku apnesi, kognitif durum/halüsinasyonlar ve DBS implant kartı (model, MR-uyumu, pil ömrü!) ayrıntılı belgelenir.',
      ],
      diagnosticsAndLabs: [
        '12-derivasyon EKG (ortostatik otonomi, QTc, DBS artefaktı!), oturur ve ayakta kan basıncı, elektrolitler, böbrek/albümin, solunum bulgusu varsa akciğer grafisi/SFT ve PHS şüphesinde CK.',
      ],
      optimizationAndConsults: [
        'Hasta MUTLAKA SABAH İLK VAKA olarak listelenir! Cerrahi süresi > 4 saat veya post-op oral alım kapalı olacaksa Nöroloji ile önceden NPO köprüleme planı (NG Levodopa veya LED hesaplı transdermal Rotigotin yaması!) yazılı oluşturulur.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun olgularda rejyonal anestezi (periferik blok / dikkatli titre epidural-spinal) oral Levodopa devamı ve düşük aspirasyon/POD riskiyle idealdir (şiddetli tremor ameliyat sahasını etkiliyorsa genel anestezi!). Genel anestezide EEG kılavuzlu Propofol TIVA veya Sevofluran + Fentanil/Remifentanil + Rokuronyum/Sugammadeks seçilir.',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG (DBS açıkken artefaktı nabız/SpO₂/arterle doğrula!), işlenmiş EEG (BIS 40–60, burst suppression %0!), kantitatif TOF, ısı probu ve ileri otonom nöropati / büyük cerrahide invaziv arter hattı!',
      ],
      airwayManagement: [
        'Disfaji ve gastroparezi nedeniyle aspirasyon önlemi (baş yukarı, modifiyeli RSI: Rokuronyum 1,2 mg/kg — Metoklopramid MUTLAK ✕!). Süksinilkolin yerine Rokuronyum tercih edilir.',
      ],
      inductionAndMaintenance: [
        'Profilaktik/düşük doz direkt Fenilefrin veya Noradrenalin hazır (Efedrin ✕!). PONV için yalnızca Ondansetron + Deksametazon verilir (Metoklopramid/Droperidol ✕!). DBS varsa yalnızca bipolar koter kullanılır ve uzun vakalarda intraop NG sondadan zamanı gelen Levodopa dozu verilir!',
      ],
      ventilationFluidPosition: [
        'Normokapni, övolemik dengeli sıvı, aktif normotermi (ısıtıcı battaniyeyi Rotigotin yaması veya DBS IPG üzerine koyma!) ve rijid/kifotik eklemlerde özenli bası yastıklaması!',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 doğrulanır (Atropin + Neostigmin yerine santral antikolinerjiksiz derlenme!); hasta dopaminerjik “ON” fazında, tam uyanık, güçlü öksürükle ekstübe edilir ve ekstübasyon sonrası laringeal stridor/laringospazm açısından yakın izlenir!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İleri evre PD, disfaji/aspirasyon öyküsü, uzun cerrahi veya DBS kapatılıp açılan hastalar HDU/YBÜ’de solunum (stridor/aspirasyon!), ortostatik KB, ateş/rijidite (PHS!) ve 4AT/CAM deliryum taraması altında izlenir.',
      ],
      analgesiaStrategy: [
        'Parasetamol + periferik sinir bloğu/infiltrasyon + dikkatli titre Fentanil/Hidromorfon (Meperidin/Tramadol MAO-B nedeniyle MUTLAK ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'İlk ağızdan alımla (veya NG/Rotigotin köprüsüyle) Levodopa dakikasında sürdürülür; DBS kapatıldıysa derlenmede hemen açılıp semptom kontrolü doğrulanır; post-op ateş + rijidite + konfüzyonda derhal PHS (NMS benzeri) tanınarak tedavi edilir!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pd-npo-bridging-and-dbs',
      title: 'İki Hayati Pratik Rehber: NPO Hastada Dopaminerjik Köprüleme & İmplante DBS Ameliyathane Protokolü',
      badge: 'NPO Köprüleme & DBS',
      tone: 'indigo',
      items: [
        'NPO / Bağırsak Cerrahisinde Dopaminerjik Köprüleme: (1) Enteral yol çalışıyorsa: Ameliyat sırasında takılan NG/OG sondadan ezilmiş/hızlı salınımlı Levodopa/Karbidopa tam saatinde verilir (uzatılmış salınımlı [CR/ER] tabletler ezilmez — eşdeğer hızlı salınımlı [IR] forma çevrilir!). (2) GİS tamamen kapalıysa (ileus/bağırsak rezeksiyonu): Nöroloji ile günlük Levodopa Eşdeğer Dozu (LED) hesaplanarak ameliyat öncesi transdermal Rotigotin yamasına geçilir (genellikle 24 saatte 2–16 mg; ısıtıcı battaniye/koter pedinden uzak!) veya mevcut SC Apomorfin / Foslevodopa pompası sürdürülür.',
        'İmplante DBS (Derin Beyin Stimülatörü) Güvenliği (Non-Nöroşirürjik Cerrahi): (1) Kısa dalga, mikrodalga ve terapötik ultrason DİATERMİ MUTLAK ✕ (ölümcül beyin yanığı!); (2) Yalnızca BİPOLAR koter kullan; monopolar koter kaçınılmazsa nöroloji/programlayıcı ile DBS’i geçici OFF yap (tremor/rijidite geri döner!), en düşük güç + kısa darbeler kullan, koter dönüş pedini IPG’den en uzağa koy ve cerrahi bitince DBS’i tekrar ON yapıp empedans/programı kontrol ettir; (3) Defibrilasyon gerekirse pedleri IPG’den ≥ 10–15 cm uzağa (anteroposterior) yerleştir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Parkinsonizm-Hiperpireksi Sendromu (PHS — NMS Benzeri) veya Post-Ekstübasyon Akut Laringeal Rijidite / Stridor Krizi',
    subtitle: 'Ateş > 39–40 °C + Kurşun Boru Rijiditesi + CK ↑↑↑ veya Ani Stridorda İlk 60 Saniye',
    triggers: [
      'Levodopa / dopamin agonisti / DBS’in ani kesilmesi veya post-op > 6–12 saat gecikmesi (PHS!)',
      'Yanlışlıkla verilen Metoklopramid, Droperidol, Haloperidol veya MAO-B + Meperidin/Tramadol (Serotonin Sendromu!)',
      '“Off” fazında yapılan ekstübasyonda intrensek laringeal kas spazmı / vokal kord rijiditesi',
    ],
    recognition: [
      'PHS (NMS BENZERİ): Yüksek ateş (> 39–40 °C), aşırı kurşun boru rijiditesi, konfüzyon/koma, taşikardi/labil KB, diyaforez, hızla yükselen CK / rabdomiyoliz ve akut böbrek hasarı! (MH’den farklı olarak yavaş saatler-günler içinde başlar ve ani EtCO₂ patlaması yoktur; Serotonin Sendromunda ise klonus/hiperrefleksi baskındır!)',
      'AKUT LARİNGEAL STRİDOR: Ekstübasyon sonrası yüksek sesli inspiratuvar stridor, göğüs duvarı kilitlenmesi ve hızla derinleşen desatürasyon!',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİLERİ ANINDA KES & HAVA YOLU / SOĞUTMA BAŞLAT: Tüm antidopaminerjik veya serotonerjik ajanları derhal durdur! Stridor/solunum yetmezliği varsa %100 O₂ + gerekirse Rokuronyum ile güvenli RE-ENTÜBASYON yap! PHS’de aktif soğutma, agresif izotonik IV hidrasyon (rabdomiyoliz/miyoglobinüri koruması!) ve YBÜ izlemi başlat!',
      '2. ACİL DOPAMİNERJİK RESTORASYON (PHS’NİN ASIL TEDAVİSİ!): Derhal NG sonda yerleştirip ezilmiş hızlı salınımlı LEVODOPA/KARBİDOPA (100–250 mg q4–6 saat) veya GİS kapalıysa acil transdermal ROTİGOTİN yaması / SC APOMORFİN başla (DBS kapatıldıysa derhal AÇ!)!',
      '3. AĞIR HİPERPİREKSİ / RİJİDİTE ADJUVANLARI & AYIRICI TANI: Şiddetli ateş/rijidite sürüyorsa IV Dantrolen (1–2,5 mg/kg; MH veya ağır PHS!) veya Bromokriptin (NG 2,5–5 mg q8 saat) ekle; MAO-B + opioid kaynaklı Serotonin Sendromu (klonus/hiperrefleksi!) ise IV Benzodiazepin + Siproheptadin (NG) uygula!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Acil Hava Yolu & Stridor Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Hasta SABAH İLK VAKA planlandı; tüm Levodopa saatleri kaydedildi ve ameliyat sabahı son doz bir yudum suyla tam saatinde verildi',
    'Cerrahinin > 4–6 saat veya NPO olacağı olgularda Nöroloji ile NG Levodopa veya LED hesaplı Rotigotin yaması / pompa devam planı hazırlandı',
    'Metoklopramid, Droperidol, Haloperidol, Proklorperazin, Prometazin ve (MAO-B alanlarda) Meperidin, Tramadol, Efedrin kesinlikle dışlandı (PONV: Ondansetron + Deksametazon; KB: Fenilefrin/NA!)',
    'İmplante DBS varsa diatermi yasaklandı, bipolar koter hazırlandı (monopolar gerekiyorsa OFF/ON + programlayıcı planı!) ve EKG artefaktı not edildi',
    'Aspirasyon koruması, işlenmiş EEG (burst suppression %0), Glikopirolat, Sugammadeks (TOF ≥ 0,95) ve “ON” fazında tam uyanık ekstübasyon + post-op stridor/PHS takibi sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Alzheimer Hastalığı ve Demans (ESAIC 2024 POD, BZD/Atropin Yasağı & EEG)',
      href: '#arac=comorbidities&sub=alzheimer-disease',
      badge: 'Nöroloji',
    },
    {
      label: 'Huntington Hastalığı — HD (ORPHA:399 · Aspirasyon, VMAT2/QTc & Hareket Bozukluğu)',
      href: '#arac=comorbidities&sub=huntington-disease',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Tortikolis / Servikal Distoni (Antidopaminerjik Yasağı, BoNT-A & GPi DBS)',
      href: '#arac=comorbidities&sub=torticollis',
      badge: 'Nöroloji',
    },
    {
      label: 'Normal Basınçlı Hidrosefali — NPH (Parkinsonizm / Yürüme Apraksisi Ayırımı & POD)',
      href: '#arac=comorbidities&sub=normal-pressure-hydrocephalus',
      badge: 'Nöroloji',
    },
    {
      label: 'Acil Hava Yolu Krizi Protokolü (Post-Ekstübasyon Laringeal Rijidite & Stridor)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Aspirasyon Acil Protokolü (Orofaringeal Disfaji & Gastroparezi)',
      href: '#arac=emergencies&sub=aspiration',
      badge: 'Acil Kriz',
    },
    {
      label: 'Malign Hipertermi Acil Protokolü (PHS / NMS & Serotonin Sendromu Ayırımı · Dantrolen)',
      href: '#arac=emergencies&sub=mh',
      badge: 'Acil Kriz',
    },
    {
      label: 'Noradrenalin Protokolü (Otonomik Nöropatide Efedrinsiz Direkt Vazopressör)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Atropinsiz TOF ≥ 0,95 Tam Derlenme & Aspirasyon Koruması)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (Antiemetik & EEG Kılavuzlu TIVA)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Deksmedetomidin Protokolü (Haloperidolsüz YBÜ Ajitasyon / POD Yönetimi)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Parkinson’s Foundation. Hospital Care Recommendations (2023) & UK NICE Guideline NG71 / CPOC Perioperative Management of People With Parkinson’s Disease.',
      type: 'guideline',
      note: 'Levodopa “dakikasında” kuralı, sabah ilk vaka, NPO’da NG Levodopa / transdermal Rotigotin LED köprülemesi ve yasaklı antidopaminerjik listesi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Nicholson G, Pereira AC, Hall GM. Parkinson’s Disease and Anaesthesia. Br J Anaesth. 2002;89(6):904–916.',
      type: 'textbook',
      note: 'Otonomik nöropati, MAO-B + Meperidin/Tramadol serotonin sendromu, ekstübasyon sonrası laringospazm/aspirasyon ve Parkinsonizm-Hiperpireksi Sendromu.',
    },
    {
      citation:
        'Poon CC, Irwin MG. Anaesthesia for Deep Brain Stimulation and in Patients With Implanted Neurostimulator Devices. Br J Anaesth. 2009;103(2):152–165 & Aldecoa C, et al. ESAIC 2024 POD Guideline.',
      type: 'guideline',
      note: 'İmplante DBS diatermi yasağı, bipolar koter, defibrilasyon ped mesafesi, EKG artefaktı ve PD demansında postoperatif deliryum koruması.',
    },
  ],
};
