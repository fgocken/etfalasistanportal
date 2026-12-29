import { ComorbidityDefinition } from '../../types/comorbidities';

export const alzheimerDisease: ComorbidityDefinition = {
  id: 'alzheimer-disease',
  name: 'Alzheimer Hastalığı ve Demans (ESAIC 2024 POD, Donepezil–NMB Etkileşimi, Beers & Lecanemab / ARIA)',
  englishName:
    'Alzheimer’s Disease & Dementia — ESAIC 2024 Postoperative Delirium (POD) Bundle & EEG Burst Suppression Avoidance, Cholinesterase Inhibitor (Donepezil/Rivastigmine) NMB & Bradycardia Interactions, Beers Anticholinergic/Benzodiazepine Ban, Memantine, Lecanemab/Donanemab (ARIA-E/H) & CAA Hemorrhage',
  shortCode: 'Alzheimer Hastalığı',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: false,
  aliases: [
    'Alzheimer Hastalığı',
    'Alzheimer',
    'Alzheimer Disease',
    'Demans',
    'Dementia',
    'Postoperatif Deliryum',
    'POD',
    'PND',
    'Donepezil',
    'Rivastigmin',
    'Galantamin',
    'Memantin',
    'Lecanemab',
    'Donanemab',
    'ARIA',
    'Serebral Amiloid Anjiyopati',
  ],
  tags: [
    { label: 'POD Riski %30–60+ · Benzodiazepin, Santral Antikolinerjik (Atropin/Skopolamin) & Meperidin MUTLAK ✕!', tone: 'rose' },
    { label: 'Donepezil / Rivastigmin: Uzamış Süksinilkolin Bloğu · Non-Depolarizan Direnci (TOF!) · Bradikardi / QTc!', tone: 'amber' },
    { label: 'Lecanemab / Donanemab (Anti-Amiloid): ARIA-E/H & CAA → IV Tromboliz / Antikoagülan İKH Riski!', tone: 'indigo' },
    { label: 'ESAIC 2024: EEG (Burst Suppression ✕!) · Glikopirolat · Gözlük/İşitme Cihazı İadesi · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESAIC 2024 POD Guideline · ASA Brain Health Initiative · Lecanemab/Donanemab AUR · Stoelting’s 8e',
  summary:
    'Alzheimer Hastalığı (AD), yaşlı popülasyonda demansın en sık (%60–70) nedeni olup amiloid-β plakları, tau nörofibriler yumakları ve ileri santral kolinerjik nöron kaybıyla karakterizedir. Cerrahiye gelen Alzheimer hastasında altı perioperatif kural Postoperatif Deliryumu (POD — %30–60+!), kalıcı nörokognitif yıkımı (PND) ve ölümcül ilaç/kanama kazalarını önler: (1) ESAIC 2024 & Beers kuralları — santral antikolinerjikler (Atropin, Skopolamin), Benzodiazepinler (Midazolam/Diazepam), Meperidin, 1. kuşak antihistaminikler ve derin anestezi (EEG burst suppression!) MUTLAK ✕; bradikardide kan-beyin bariyerini geçmeyen Glikopirolat seçilir ve işlenmiş EEG (BIS/SEDLine) + çok bileşenli non-farmakolojik POD demeti (erken gözlük/işitme cihazı/protez iadesi, aile eşliği, erken sonda çekimi!) uygulanır; (2) Kolinesteraz inhibitörleri (Donepezil, Rivastigmin, Galantamin) — Süksinilkolin bloğunu UZATIR (bütirilkolinesteraz inhibisyonu!), non-depolarizan NMB’lere DİRENÇ yapar (kantitatif TOF şart; Sugammadeks ideal!) ve sinüs bradikardisi/AV blok/QTc uzaması oluşturur (yarı ömürleri uzun olduğundan ani kesim yapılmaz!); (3) Memantin (NMDA antagonisti) Ketamin/N₂O ile deliryum/sedasyon sinerjisi oluşturabilir; (4) Modern anti-amiloid monoklonal antikorlar (Lecanemab / Donanemab) ve eşlikçi Serebral Amiloid Anjiyopati (CAA) → ARIA-E (beyin ödemi) ve ARIA-H (mikro/makrokanama!) nedeniyle IV tromboliz ve agresif antikoagülasyon yüksek İKH riski taşır; post-op yeni konfüzyon/fokal defisitte basit POD demeden önce Beyin MRG/BT çekilir; (5) Rejyonal anestezi ancak sedasyonsuz/minimal sedasyonla POD’u azaltır ve tedavisiz ağrı deliryumun 1 numaralı tetikleyicisidir (ileri demansta PAINAD skalası!); (6) Yasal vasi/onam teyidi, ileri evre sessiz aspirasyon koruması ve hipoaktif POD taraması (CAM/4AT) şarttır.',
  redFlagBanner: {
    title: 'ALZHEİMER HASTALIĞI 5 MUTLAK ANESTEZİ TUZAĞI — SANTRAL ANTİKOLİNERJİK / BENZODİAZEPİN YASAĞI, DONEPEZİL–NMB ÇİFT ETKİLEŞİMİ, EEG BURST SUPPRESSİON, LECANEMAB / ARIA KANAMA TUZAĞI VE HİPOAKTİF POD',
    message:
      '1) BEERS & ESAIC 2024 İLAÇ YASAĞI: BENZODİAZEPİNLER (MİDAZOLAM!), SANTRAL ANTİKOLİNERJİKLER (ATROPİN, SKOPOLAMİN!), MEPERİDİN VE 1. KUŞAK ANTİHİSTAMİNİKLER (DİFENHİDRAMİN/HİDROKSİZİN) SANTRAL KOLİNERJİK SİSTEMİ ÇÖKERTİP AĞIR POD YAPAR → BRADİKARDİDE GLİKOPİROLAT SEÇ! 2) KOLİNESTERAZ İNHİBİTÖRLERİ (DONEPEZİL / RİVASTİGMİN / GALANTAMİN): SÜKSİNİLKOLİN BLOĞUNU UZATIR (UZAMIŞ APNE!), NON-DEPOLARİZANLARA DİRENÇ YAPAR (KANTİTATİF TOF ZORUNLU!) VE BRADİKARDİ/AV BLOK/QTc UZAMASI OLUŞTURUR! 3) DERİN ANESTEZİ & HİPOTANSİYON ✕: İŞLENMİŞ EEG (BIS/SEDLine) İLE BURST SUPPRESSİON’DAN KESİNLİKLE KAÇIN; BAZAL MAP ≥ %85–90 KORU! 4) LECANEMAB / DONANEMAB (ANTİ-AMİLOİD) & CAA: ARIA-E (ÖDEM) / ARIA-H (KANAMA) NEDENİYLE IV TROMBOLİZ & AGRESİF ANTİKOAGÜLASYON ÖLÜMCÜL İKH YAPAR → POST-OP YENİ KONFÜZYONDA ARIA/İNME DIŞLA! 5) HİPOAKTİF POD & TEDAVİSİZ AĞRI: SESSİZ/UYKULU HASTA “SAKİN” SANILIP ATLANIR → 3 GÜN CAM/4AT TARAMASI & İLERİ DEMANSTA PAINAD AĞRI TAKİBİ!',
  },
  cockpitHighlights: [
    {
      label: 'ESAIC 2024 POD Koruması',
      value: 'BZD ✕ · Atropin ✕ · EEG!',
      detail: 'Benzodiazepin, Skopolamin/Atropin, Meperidin ✕! BIS/SEDLine’da burst suppression ✕! Gözlük/işitme cihazını PACU’da hemen tak!',
      tone: 'rose',
    },
    {
      label: 'Donepezil / Rivastigmin & NMB',
      value: 'Sch Uzar · NMB Direnci (TOF!)',
      detail: 'Süksinilkolin etkisi uzar; Rokuronyuma direnç gelişir (kantitatif TOF + Sugammadeks!). Sinüs bradikardisi/AV blok/QTc izle!',
      tone: 'amber',
    },
    {
      label: 'Lecanemab / Donanemab & CAA',
      value: 'ARIA-E/H: Tromboliz / İKH!',
      detail: 'Anti-amiloid mAb’lerde beyin ödemi (ARIA-E) & mikro/makrokanama (ARIA-H)! HT pikinden kaçın; yeni defisitte acil MRG/BT!',
      tone: 'indigo',
    },
    {
      label: 'Rejyonal, Ağrı & İleri Demans',
      value: 'Hafif Sedasyon · PAINAD · Onam',
      detail: 'Rejyonalde derin sedasyon ✕! Tedavisiz ağrı POD tetikler (Parasetamol + blok!). İleri evrede disfaji/aspirasyon & yasal vasi onamı!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Santral Kolinerjik Defisit & Düşük Kognitif Rezerv: Nucleus basalis of Meynert’teki kolinerjik nöronların yıkımı asetilkolin düzeyini dramatik azaltır. Bu nedenle çok küçük dozdaki santral antikolinerjik (Atropin/Skopolamin/antihistaminik) veya GABAerjik (Benzodiazepin) ilaçlar, cerrahi nöroinflamasyonla birleşerek %30–60+ oranında Postoperatif Deliryum (POD) ve hızlanmış bilişsel yıkım (PND) tetikler.',
    'Kolinesteraz İnhibitörlerinin (Donepezil · Rivastigmin · Galantamin) Çift Yönlü NMB & Kardiyak Etkisi: Plazma bütirilkolinesterazını inhibe ederek Süksinilkolin yıkımını yavaşlatırlar (uzamış paralizi/apne!); aynı zamanda nöromusküler kavşakta asetilkolini artırarak non-depolarizan kas gevşeticilere (Rokuronyum, Vekuronyum, Sisatrakuryum) direnç/kısalmış etki oluştururlar. Vagal artışla sinüs bradikardisi, AV blok ve (özellikle Donepezil’de) QTc uzaması görülür.',
    'Serebral Amiloid Anjiyopati (CAA) & Anti-Amiloid Monoklonal Antikorlar (Lecanemab / Donanemab — ARIA): Alzheimer hastalarının > %80’inde serebral damar duvarlarında amiloid birikimi (CAA — kırılgan kortikal damarlar!) mevcuttur. Erken Alzheimer’da kullanılan Lecanemab ve Donanemab amiloid temizlerken damar geçirgenliğini bozarak ARIA-E (vazojenik beyin ödemi/konfüzyon/nöbet) ve ARIA-H (mikrokanama, yüzeyel siderozis, ölümcül lober İKH — özellikle antikoagülan/trombolitiklerle!) oluşturabilir.',
    'Yaşlı Kırılgan Beyinde Hemodinamik & Solunum Kırılganlığı: İleri evre Alzheimer’da kronik malnütrisyon, dehidratasyon, sessiz orofaringeal disfaji/aspirasyon, ortostatik hipotansiyon ve ağrıyı sözlü bildirememe (ajitasyonla kendini gösterir!) perioperatif morbidite ve mortalitenin ana sürücüleridir.',
  ],
  severityClassification: {
    title: 'Alzheimer Hastalığı Klinik Evreleri ve Perioperatif Risk Triyajı',
    rows: [
      {
        stage: 'Evre 1 — Hafif Bilişsel Bozukluk (MCI) / Erken Alzheimer (Lecanemab / Donanemab Kullanıcısı!)',
        criteria:
          'Günlük yaşam büyük ölçüde bağımsız, hafif bellek kaybı; olası IV Lecanemab (2 haftada bir) veya Donanemab (4 haftada bir) infüzyonu.',
        anestheticImplication:
          'Son Beyin MRG’de ARIA-E/H sorgula! Antikoagülan/IV trombolitik yüksek İKH riski taşır; SKB pikinden kaçın; ESAIC 2024 EEG + POD koruma demetini uygula.',
      },
      {
        stage: 'Evre 2 — Orta Evre Alzheimer (Donepezil / Rivastigmin / Galantamin ± Memantin)',
        criteria:
          'Belirgin bellek/yönelim kaybı, günlük yardıma ihtiyaç, %30–60+ POD riski ve kolinesteraz inhibitörü etkileşimleri.',
        anestheticImplication:
          'BZD/santral antikolinerjik/Meperidin ✕; Süksinilkolin uzaması & NMB direnci için kantitatif TOF + Sugammadeks; bradikardide Glikopirolat; EEG’de burst suppression ✕; aile/gözlük/işitme cihazı iadesi!',
      },
      {
        stage: 'Evre 3 — İleri Evre Alzheimer (Ağır Demans · Kırılganlık · Disfaji / İmmobilite)',
        criteria:
          'Sözlü iletişim/karar verme kaybı, sessiz aspirasyon, malnütrisyon, bası yarası, düşme/kalça kırığı ve yüksek mortalite.',
        anestheticImplication:
          'Yasal vasi onamı & tedavi hedefleri (geriatri/cerrahi fayda-zarar!) teyit edilir; aspirasyon koruması, kısa açlık/övolemi, sedasyonsuz/hafif sedasyonlu rejyonal blok, PAINAD ağrı takibi ve 3 gün 4AT/CAM taraması!',
      },
      {
        stage: 'Evre 4 — Eşlikçi Serebral Amiloid Anjiyopati (CAA) veya Aktif Semptomatik ARIA-E / ARIA-H',
        criteria:
          'MRG’de kortikal mikrokanamalar, yüzeyel siderozis, geçirilmiş lober İKH veya aktif anti-amiloid vazojenik ödemi.',
        anestheticImplication:
          'AKTİF SEMPTOMATİK ARIA-E/H VARSA ELEKTİF CERRAHİYİ ERTELE! Acil cerrahide SKB < 140–150 (HT piki ✕!), tromboliz/gereksiz antikoagülasyon ✕, post-op yeni konfüzyonda acil Beyin BT/MRG!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'ESAIC 2024 & Beers Mutlak İlaç Yasağı — Benzodiazepin, Santral Antikolinerjik & Meperidin ✕ (Glikopirolat Seç!)',
      content:
        'Santral kolinerjik defisitli Alzheimer beyninde Midazolam/Diazepam, Atropin, Skopolamin, Meperidin, Prometazin/Difenhidramin/Hidroksizin ve Metoklopramid ağır ve uzamış Postoperatif Deliryum (POD) tetikler → kesinlikle kaçınılır! Bradikardi/sekresyon kontrolünde kan-beyin bariyerini geçmeyen Glikopirolat, PONV’da ise Ondansetron + düşük doz Deksametazon seçilir!',
    },
    {
      number: 2,
      title: 'Kolinesteraz İnhibitörleri (Donepezil / Rivastigmin / Galantamin): Sch Uzar · Non-Depolarizan Direnci (TOF!) · Bradikardi!',
      content:
        'Bu ajanlar plazma kolinesterazını inhibe ederek Süksinilkolin etkisini uzatır (uzamış apne!), kavşakta ACh artışıyla non-depolarizan NMB’lere direnç oluşturur ve vagal artışla sinüs bradikardisi/AV blok/QTc uzaması yapar! Uzun yarı ömürlü (Donepezil ~70 saat) olduklarından ani kesim bilişsel/davranışsal bozulma yaratır → genellikle devam edilir, Rokuronyum kantitatif TOF ile titre edilip Sugammadeks ile döndürülür!',
    },
    {
      number: 3,
      title: 'İşlenmiş EEG (BIS / SEDLine) ile Burst Suppression Yasağı & ESAIC 2024 Çok Bileşenli Non-Farmakolojik POD Demeti!',
      content:
        'ESAIC 2024 kılavuzu yaşlı/demansif hastalarda aşırı derin anesteziden ve EEG burst suppression’dan kaçınmak için işlenmiş EEG (BIS 40–60, DSA/ham EEG takibi!) ve çok bileşenli non-farmakolojik POD demetini (PACU’da derhal gözlük, işitme cihazı ve diş protezi iadesi; aile/bakıcı eşliği; gündüz ışığı/gece sessizliği; erken mobilizasyon; idrar sondası/hatların erken çekilmesi!) güçlü biçimde önerir!',
    },
    {
      number: 4,
      title: 'Modern 2024–2026 Tuzağı: Anti-Amiloid Antikorlar (Lecanemab / Donanemab) & Serebral Amiloid Anjiyopati (CAA)!',
      content:
        'Erken Alzheimer’da kullanılan Lecanemab ve Donanemab hastalarında ARIA-E (beyin ödemi, baş ağrısı, konfüzyon, nöbet) ve ARIA-H (mikro/makrokanama!) gelişebilir. Hem CAA’da hem anti-amiloid tedavide IV trombolitikler (tPA/TNK) ve agresif antikoagülasyon ölümcül İKH riski taşır → hipertansif pikten kaçınılır ve post-op yeni konfüzyon/fokal bulguda basit POD varsayılmadan önce acil Beyin BT/MRG çekilir!',
    },
    {
      number: 5,
      title: 'Rejyonal vs Genel Anestezi (RAGA/REGAIN) & Tedavisiz Ağrı = Deliryum (Multimodal Analjezi + PAINAD!)',
      content:
        'ESAIC 2024 ve RAGA/REGAIN çalışmaları rejyonal anestezinin ancak derin sedasyon eklenmeden (sedasyonsuz veya minimal titre sedasyonla!) ve opioid ihtiyacını azaltarak POD’u düşürdüğünü göstermiştir. Tedavisiz ağrı deliryumun 1 numaralı tetikleyicisidir → Parasetamol + USG periferik sinir bloğu/infiltrasyon + gerekirse dikkatli düşük doz Fentanil/Hidromorfon (ileri demansta ağrı PAINAD skalasıyla ölçülür!).',
    },
    {
      number: 6,
      title: 'Hemodinamik Stabilite (MAP ≥ %85–90), Normotermi, Aspirasyon Koruması & Yasal Vasi / Onam Teyidi',
      content:
        'Yaşlı demansif beyinde intraoperatif hipotansiyon, hipoksi, hiponatremi, hipoglisemi, hipotermi ve idrar retansiyonu/İYE doğrudan POD yapar. İleri evre Alzheimer’da sessiz orofaringeal disfaji/aspirasyon öngörülür ve ameliyat öncesi hastanın karar verme ehliyeti yoksa yasal vasi/yakınından aydınlatılmış onam + ameliyat fayda-zarar (hedef-uyumlu bakım) teyidi alınır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ortalama Arter Basıncı (MAP) & Serebral Perfüzyon',
      direction: 'avoid_swing',
      target: 'Bazal MAP’in ≥ %85–90’ı (MAP ≥ 65–75 mmHg · CAA/ARIA’da SKB Piki > 150–160 ✕!)',
      rationale: 'Kısa hipotansiyon atakları demansif beyinde POD ve sessiz watershed iskemisi; CAA/ARIA’da HT piki ise lober İKH tetikler.',
    },
    {
      parameter: 'Anestezi Derinliği (İşlenmiş EEG — ESAIC 2024)',
      direction: 'stable',
      target: 'BIS 40–60 (SEF/DSA Takibi · Burst Suppression Oranı = %0!)',
      rationale: 'Yaşlı demansif beyinde EEG burst suppression ve aşırı derin anestezi POD’un en güçlü değiştirilebilir intraoperatif tetikleyicisidir.',
    },
    {
      parameter: 'Ventilasyon, Sıcaklık & Elektrolit / Glisemi',
      direction: 'stable',
      target: 'PaCO₂ 35–40 mmHg · SpO₂ ≥ %95 · 36,0–37,0 °C · Na⁺ 135–145 · Glukoz 110–180 mg/dL',
      rationale: 'Hipoksi, hipotermi, hiponatremi ve hipoglisemi geriatrik postoperatif deliryumu doğrudan alevlendirir.',
    },
    {
      parameter: 'Kardiyak Ritim & Nöromusküler Derlenme (Donepezil)',
      direction: 'stable',
      target: 'Sinüs Ritmi / QTc Takibi (Bradikardide Glikopirolat!) · Kantitatif TOF ≥ 0,95 (Sugammadeks!)',
      rationale: 'Kolinesteraz inhibitörleri AV blok/QTc uzaması ve NMB direnci (veya Sch uzaması) oluşturur.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Benzodiazepinler (Midazolam, Diazepam, Lorazepam) & Santral Antikolinerjikler (Atropin, Skopolamin)',
        detail: 'ESAIC 2024 & Beers Kriterleri: Santral kolinerjik defisitli Alzheimer beyninde şiddetli ve uzamış POD tetikler (rutin premedikasyonda MUTLAK ✕)!',
        alternative: 'Sözlü güven verme/aile eşliği; bradikardide kan-beyin bariyerini geçmeyen Glikopirolat',
      },
      {
        agent: 'Meperidin (Petidin), 1. Kuşak Antihistaminikler (Difenhidramin, Hidroksizin, Prometazin) & Metoklopramid',
        detail: 'Normeperidin ve güçlü santral antikolinerjik/antidopaminerjik etkileriyle akut deliryum, nöbet ve ekstrapiramidal kriz yapar!',
        alternative: 'Parasetamol + periferik sinir bloğu + titre Fentanil; PONV’da Ondansetron + düşük doz Deksametazon',
      },
      {
        agent: 'Süksinilkolin (Donepezil / Rivastigmin / Galantamin Alanlarda) & Yüksek Doz Ketamin (Memantinle!)',
        detail: 'Kolinesteraz inhibitörleri Süksinilkolin yıkımını engelleyerek uzamış apne yapar; Ketamin Memantinle aditif NMDA blokajı ve halüsinasyon/POD oluşturur!',
        alternative: 'Rokuronyum (kantitatif TOF!) + Sugammadeks ve Propofol/Sevofluran (EEG eşliğinde)',
      },
      {
        agent: 'IV Trombolitikler (tPA / TNK) & Gereksiz Agresif Antikoagülasyon (Lecanemab / Donanemab veya CAA’da!)',
        detail: 'ARIA-H ve serebral amiloid anjiyopatide yüksek ölümcül lober intrakraniyal kanama riski taşır!',
        alternative: 'Akut inmede tromboliz yerine mekanik trombektomi önceliği ve nörolojiyle bireyselleştirilmiş VTE profilaksisi',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Donepezil / Rivastigmin / Galantamin Alanlarda)',
        detail: 'Nöromusküler kavşakta artan asetilkolin nedeniyle başlangıç direnci ve kısalmış etki süresi görülür (Neostigmin + Atropin yerine Sugammadeks idealdir!).',
        alternative: 'Kantitatif TOF ile titre Rokuronyum + Sugammadeks (santral antikolinerjik gerektirmeden tam derlenme!)',
      },
      {
        agent: 'Deksmedetomidin (ESAIC 2024: Rutin Değil Seçilmiş Olgularda!)',
        detail: 'Seçilmiş yüksek riskli veya YBÜ hastalarında POD’u azaltabilir; ancak Donepezil kullanan yaşlı hastada derin bradikardi, AV blok ve hipotansiyon yapabilir!',
        alternative: 'Yükleme bolusu yapmadan düşük doz (0,2–0,4 µg/kg/saat) ve EKG/KB yakın takibiyle yalnızca seçilmiş olgularda',
      },
      {
        agent: 'Haloperidol (Yalnızca Şiddetli Hiperaktif POD Kurtarmasında — Lewy Cisimcikli Demans Dışlaması!)',
        detail: 'Donepezil ile birlikte QTc’yi uzatabilir; ayrıca eşlikçi Lewy cisimcikli demans veya Parkinsonizm varsa ağır nöroleptik duyarlılık/rijidite yapar!',
        alternative: 'Önce non-farmakolojik + neden düzeltme; gerekirse EKG/QTc kontrolüyle 0,5–1 mg düşük doz Haloperidol (Lewy şüphesinde Ketiapin/YBÜ’de Deksmedetomidin!)',
      },
    ],
    preferred: [
      {
        agent: 'Sedasyonsuz / Minimal Sedasyonlu Rejyonal Anestezi + USG Periferik Sinir Blokları',
        detail: 'Opioid yükünü ve cerrahi stres yanıtını azaltarak (derin sedasyon eklenmediği sürece!) POD riskini düşürür.',
      },
      {
        agent: 'EEG (BIS/SEDLine) Kılavuzlu Düşük-Orta Doz Propofol TIVA veya Sevofluran + Remifentanil + Sugammadeks',
        detail: 'Burst suppression’ı önler, hızlı ve berrak uyanma sağlar; Sugammadeks santral antikolinerjik (Atropin) ihtiyacını ortadan kaldırır!',
      },
      {
        agent: 'Glikopirolat (Bradikardi) + Parasetamol + Ondansetron',
        detail: 'Kan-beyin bariyerini geçmeden güvenli vagoliz, etkin ağrı kontrolü ve santral sedasyonsuz PONV koruması sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kolinesteraz İnhibitörleri (Donepezil, Rivastigmin [Oral/Yama], Galantamin)',
        action: 'continue',
        actionLabel: 'GENELLİKLE DEVAM (ANİ KESİMDE BİLİŞSEL KÖTÜLEŞME — NMB & BRADİKARDİ ÖNGÖRÜLÜR!)',
        timing: 'Donepezil yarı ömrü ~70 saat olduğundan tek sabah atlamak etkileşimi silmez; Rivastigmin yaması koter bölgesinden uzak ve ısıtıcı altında değilse kalır',
        rationale: 'Uzun kesimlerde konfüzyon/ajitasyon artar; etkileşimler TOF + Sugammadeks + Glikopirolat ile güvenle yönetilir.',
      },
      {
        drugClass: 'Memantin (NMDA Reseptör Antagonisti)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM (KETAMİN / N₂O SİNERJİSİNE DİKKAT!)',
        timing: 'Zamanında verilir',
        rationale: 'Bilişsel stabiliteyi korur; perioperatif NMDA ajanları (Ketamin) kısıtlanır.',
      },
      {
        drugClass: 'Anti-Amiloid Monoklonal Antikorlar (Lecanemab · Donanemab)',
        action: 'individualize',
        actionLabel: 'SON MRG (ARIA-E/H!) KONTROLÜ & İNFÜZYON TAKVİMİNİ NÖROLOJİYLE KOORDİNE ET!',
        timing: 'Aktif semptomatik ARIA yoksa cerrahi yapılabilir; ancak perioperatif antikoagülan/trombolitik kanama riski kırmızı bayrakla işaretlenir',
        rationale: 'ARIA-E/H kaynaklı beyin ödemi ve intrakraniyal hemoraji kazalarını önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Semptomatik ARIA-E / ARIA-H (Lecanemab / Donanemab Kullanıcısında Yeni Baş Ağrısı, Konfüzyon, Nöbet veya MRG’de Ödem/Kanama)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ MUTLAK ERTELE — Önce Nöroloji & Beyin MRG Rezolüsyonu',
      detail: 'Aktif ARIA-E/H sırasında genel anestezi, HT piki veya antikoagülasyon ağır beyin ödemi ve lober İKH oluşturur.',
    },
    {
      condition: 'Akut Preoperatif Deliryum, Tedavisiz İYE / Elektrolit Bozukluğu (Hiponatremi), Ağır Dehidratasyon veya Onam / Vasi Belirsizliği',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — Önce Tetikleyici Medikal Nedenleri Düzelt & Yasal Onamı Tamamla',
      detail: 'Aktif deliryum ve dehidratasyonla ameliyata almak post-op mortaliteyi ve kalıcı demans ilerlemesini katlar.',
    },
    {
      condition: 'Stabil Alzheimer Hastalığı (Bazal Kognisyon/Mini-Cog Belgeli · Onam Net · Elektrolit & Hidrasyon Optimize)',
      decision: 'proceed',
      decisionLabel: 'ESAIC 2024 POD DEMETİ, EEG, BEERS YASAĞI & DONEPEZİL–TOF ÖNLEMİYLE DEVAM',
      detail: 'Gözlük/işitme cihazı/bakıcı eşliği ve opioid-sparing analjezi planıyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Bazal kognitif durum (Mini-Cog / 4AT / bakıcı öyküsü), karar verme ehliyeti ve yasal vasi/onam teyidi, son 6 ayda düşme/deliryum öyküsü, yutma/disfaji (sessiz aspirasyon!), gözlük/işitme cihazı/diş protezi varlığı ve tüm ilaçlar (Donepezil/Rivastigmin yaması/Galantamin, Memantin, Lecanemab/Donanemab, antipsikotikler!) kaydedilir.',
      ],
      diagnosticsAndLabs: [
        '12-derivasyon EKG (Donepezil sinüs bradikardisi, AV blok, QTc!), tam kan, böbrek/elektrolitler (hiponatremi!), glukoz, albümin/beslenme ve şüphede idrar tetkiki (gizli İYE!). Lecanemab/Donanemab kullanıyorsa son Beyin MRG raporu (ARIA-E/H!) mutlaka görülür.',
      ],
      optimizationAndConsults: [
        'Berrak sıvı açlık süresi en aza indirilir (dehidratasyon = POD!), kırılgan/ileri evre hastada Geriatri ile cerrahi fayda-zarar değerlendirilir ve hasta preop bekleme alanından indüksiyona kadar sakin, tanıdık ortamda (mümkünse yakını eşliğinde!) tutulur.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun ortopedi/üroloji/ekstremite cerrahilerinde sedasyonsuz veya minimal sedasyonlu rejyonal anestezi (periferik sinir bloğu / spinal) idealdir. Genel anestezide işlenmiş EEG (BIS 40–60, burst suppression %0!) eşliğinde düşük-orta doz Propofol TIVA veya Sevofluran + Remifentanil + Sugammadeks seçilir.',
      ],
      monitoringAndAccess: [
        'İşlenmiş EEG (BIS / SEDLine — ham EEG ve DSA takibi!), 5-derivasyon EKG (bradikardi/AV blok/QTc!), kantitatif TOF (Donepezil–NMB etkileşimi!), özofageal ısı probu ve büyük cerrahide invaziv arter hattı (MAP ≥ bazalin %85–90’ı!).',
      ],
      airwayManagement: [
        'İleri evre Alzheimer’da sessiz orofaringeal disfaji/aspirasyon riski göz önünde bulundurulur; Süksinilkolin yerine (Donepezil uzaması!) Rokuronyum tercih edilir.',
      ],
      inductionAndMaintenance: [
        'Benzodiazepin, santral antikolinerjik (Atropin/Skopolamin), Meperidin ve Ketamin (özellikle Memantinle!) kesinlikle kullanılmaz. Bradikardide Glikopirolat verilir; Rivastigmin transdermal yaması ısıtıcı battaniye veya koter pedi altına denk gelmeyecek biçimde kontrol edilir!',
      ],
      ventilationFluidPosition: [
        'Normokapni (PaCO₂ 35–40), normoksi (SpO₂ ≥ %95), dengeli izotonik sıvılar (hiponatremi ✕!), aktif ısıtma (36,0–37,0 °C) ve yaşlı kırılgan cilt/eklemler için özenli bası yastıklaması!',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 doğrulanır (Atropin + Neostigmin yerine santral antikolinerjiksiz derlenme!); hasta uyanır uyanmaz gözlük, işitme cihazı ve diş protezi hızla iade edilip sakin, gürültüsüz ortamda (mümkünse yakınıyla!) karşılanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'ESAIC 2024 kılavuzu gereği PACU’dan başlayarak en az 3 gün, günde ≥ 1 kez doğrulanmış bir ölçekle (4AT veya CAM — özellikle HİPOAKTİF POD için!) deliryum taraması yapılır; gereksiz idrar sondası ve IV hatlar en erken saatte çekilir.',
      ],
      analgesiaStrategy: [
        'Düzenli Parasetamol + periferik sinir bloğu/lokal infiltrasyon + gerekirse dikkatli düşük doz Fentanil/Hidromorfon (Meperidin/Tramadol ✕; ileri demansta PAINAD davranışsal ağrı skalasıyla tedavisiz ağrı kesinlikle önlenir!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Donepezil/Rivastigmin/Memantin oral alınır alınmaz kesintisiz sürdürülür. Post-op yeni konfüzyon, baş ağrısı, nöbet veya fokal defisitte (özellikle Lecanemab/Donanemab veya CAA’da!) yalnızca POD deyip geçmeden acil Beyin BT/MRG ile ARIA-E/H veya İKH dışlanır!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'alzheimer-aria-and-hypoactive-pod',
      title: 'İki Güncel Klinik Tuzak: Anti-Amiloid Tedaviler (Lecanemab / Donanemab — ARIA) & Hipoaktif POD / PAINAD',
      badge: 'ARIA · ESAIC 2024',
      tone: 'indigo',
      items: [
        'Anti-Amiloid Monoklonal Antikorlar (Lecanemab · Donanemab) & ARIA-E / ARIA-H: Erken Alzheimer’da (özellikle APOE ε4 taşıyıcılarında!) beyin ödemi (ARIA-E: konfüzyon, baş ağrısı, görsel değişiklik, nöbet — iskemik inme veya deliryumu taklit eder!) ve mikro/makrokanamalar (ARIA-H!) gelişebilir. Bu hastalarda akut inme şüphesinde IV tromboliz (tPA/TNK) ölümcül serebral hemorajiye yol açabileceğinden kontrendikedir (mekanik trombektomi düşünülür!); perioperatif antikoagülasyon ve HT pikleri son derece dikkatli yönetilir.',
        'Hipoaktif Deliryum & İleri Demansta PAINAD Ağrı Skoru: Alzheimer hastalarında en sık görülen ve mortalitesi en yüksek POD tipi “gürültülü” hiperaktif değil, sessiz/uykulu/içe kapanık HİPOAKTİF POD’dur (sıklıkla “sakin hasta” sanılıp atlanır → günde ≥ 1 kez 4AT/CAM zorunlu!). Sözlü iletişim kuramayan ileri evre demans hastasında ise ağrı kendini ajitasyon, yüz buruşturma, inleme ve taşikardiyle gösterir → PAINAD (solunum, negatif seslendirme, yüz ifadesi, beden dili, yatıştırılabilirlik) ile ağrı puanlanıp tedavi edilir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'PACU / Serviste Akut Postoperatif Deliryum (Hiperaktif Ajitasyon vs Hipoaktif POD) veya Lecanemab / ARIA Nörolojik Kötüleşme',
    subtitle: 'Önce Ölümcül Nedenleri Dışla — Benzodiazepin Yasağı & ESAIC 2024 Kurtarma Adımları',
    triggers: [
      'Tedavisiz ağrı, idrar retansiyonu, hipoksi, hipotansiyon, hipoglisemi, hiponatremi veya İYE',
      'Yanlışlıkla verilen Benzodiazepin, Atropin/Skopolamin, Meperidin veya derin EEG burst suppression',
      'Lecanemab/Donanemab veya CAA hastasında akut ARIA-E beyin ödemi ya da lober intrakraniyal kanama',
    ],
    recognition: [
      'HİPERAKTİF POD: Ani konfüzyon, dezoryantasyon, ajitasyon, IV hat/sonda çekme, halüsinasyon.',
      'HİPOAKTİF POD: Beklenmedik uyku hali, dikkat dağınıklığı, yanıt azalması, içe kapanma (4AT ≥ 4 / CAM pozitif!).',
      'ARIA / İKH KIRMIZI BAYRAĞI: Fokal güçsüzlük, yeni baş ağrısı, nöbet, anizokori veya hızla derinleşen bilinç kaybı!',
    ],
    immediateSteps: [
      '1. GERİ DÖNDÜRÜLEBİLİR ÖLÜMCÜL NEDENLERİ İLK 60 SANİYEDE DIŞLA: SpO₂ / oksijenasyon, kan basıncı, parmak ucu kan şekeri, mesane USG (idrar retansiyonu!), ağrı (PAINAD!) ve Na⁺/AKG’yi hemen kontrol et; fokal bulgu/nöbet veya Lecanemab öyküsü varsa ACİL BEYİN BT/MRG iste (ARIA/İKH dışla!)!',
      '2. NON-FARMAKOLOJİK SAKİNLEŞTİRME & TETİKLEYİCİ KESİMİ: Gözlük/işitme cihazını hemen tak, sakin-net sesle yeniden yönlendir, aile/bakıcıyı yanına al, gereksiz sonda/kabloları azalt, tüm antikolinerjik/BZD orderlarını iptal et ve ağrıyı Parasetamol/blokla kes!',
      '3. YALNIZCA KENDİNE/EKİBE ZARAR RİSKİ VARSA FARMAKOLOJİK KURTARMA (ESAIC 2024): BENZODİAZEPİN VERME! EKG’de QTc < 500 ms ve Lewy cisimcikli demans/Parkinson yoksa düşük doz IV/IM Haloperidol (0,5–1 mg) uygula; YBÜ ortamında veya Lewy şüphesinde düşük doz Deksmedetomidin infüzyonu (bradikardi takibiyle!) tercih et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Perioperatif Hipotansiyon & Acil Değerlendirme Protokolünü Aç',
  },
  quickChecklist: [
    'Bazal kognisyon (Mini-Cog/4AT), yasal vasi/onam, disfaji/aspirasyon ve tüm AD ilaçları (Donepezil/Rivastigmin/Memantin/Lecanemab-Donanemab!) doğrulandı',
    'Benzodiazepinler, santral antikolinerjikler (Atropin/Skopolamin), Meperidin, 1. kuşak antihistaminikler ve Metoklopramid kesinlikle dışlandı (bradikardide Glikopirolat!)',
    'Donepezil/Rivastigmin alanlarda Süksinilkolin dışlandı; Rokuronyum kantitatif TOF ile titre edilip Sugammadeks ile döndürüldü; EKG/QTc izlendi',
    'İşlenmiş EEG (BIS/SEDLine — burst suppression %0!), bazal MAP ≥ %85–90, normotermi, normokapni ve multimodal opioid-sparing analjezi (PAINAD!) sağlandı',
    'ESAIC 2024 POD demeti uygulandı: PACU’da gözlük/işitme cihazı/protez erken iade edildi, 3 gün 4AT/CAM taraması (hipoaktif POD!) planlandı ve Lecanemab/CAA’da ARIA/İKH farkındalığı işaretlendi',
  ],
  contextualLinks: [
    {
      label: 'Normal Basınçlı Hidrosefali — NPH (Tedavi Edilebilir Demans & Geriatrik POD Ayırımı)',
      href: '#arac=comorbidities&sub=normal-pressure-hydrocephalus',
      badge: 'Nöroloji',
    },
    {
      label: 'Parkinson Hastalığı (Lewy/PDD Nöroleptik Duyarlılığı, Levodopa & DBS)',
      href: '#arac=comorbidities&sub=parkinsons-disease',
      badge: 'Nöroloji',
    },
    {
      label: 'İntraparankimal Hemoraji — İPH / İKH (Serebral Amiloid Anjiyopati & ARIA-H Kanaması)',
      href: '#arac=comorbidities&sub=intraparenchymal-hemorrhage',
      badge: 'Nöroloji',
    },
    {
      label: 'Subdural Hematom — Kronik SDH (Düşen Demanslı Yaşlıda Gizli Hematom & Deliryum)',
      href: '#arac=comorbidities&sub=subdural-hematoma',
      badge: 'Nöroloji',
    },
    {
      label: 'İnme / Serebrovasküler Olay — Stroke (Vasküler Demans & Serebral Perfüzyon)',
      href: '#arac=comorbidities&sub=stroke',
      badge: 'Nöroloji',
    },
    {
      label: 'Deksmedetomidin Protokolü (Seçilmiş YBÜ POD Yönetimi & Bradikardi Dikkati)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Donepezil Alanlarda Atropinsiz Tam NMB Derlenmesi)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (Opioid-Sparing Multimodal Geriatrik Analjezi Temeli)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (EEG Kılavuzlu Burst Suppression’sız Anestezi)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Rokuronyum Protokolü (Donepezil Direncinde Kantitatif TOF Altında Kullanım)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Aldecoa C, Bettelli G, Bilotta F, et al. Update of the European Society of Anaesthesiology and Intensive Care Medicine (ESAIC) Evidence-Based and Consensus-Based Guideline on Postoperative Delirium in Adult Patients. Eur J Anaesthesiol. 2024;41(2):81–108.',
      type: 'guideline',
      note: 'Preop kognitif tarama, çok bileşenli non-farmakolojik POD demeti, işlenmiş EEG (burst suppression önleme), BZD yasağı ve 3 günlük 4AT/CAM taraması.',
    },
    {
      citation:
        'Cummings J, Apostolova L, Rabinovici GD, et al. Lecanemab: Appropriate Use Recommendations. J Prev Alzheimers Dis. 2023;10:362–377 & Rabinovici GD, et al. Donanemab AUR (2025); van Dyck CH, et al. (Clarity AD). N Engl J Med. 2023.',
      type: 'guideline',
      note: 'Anti-amiloid monoklonal antikorlarda ARIA-E/ARIA-H, APOE ε4 riski ve IV tromboliz/antikoagülan intrakraniyal kanama kuralları.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Berger M, Schenning KJ, Brown CH, et al. Best Practices for Postoperative Brain Health (ASA Brain Health Initiative). Anesth Analg. 2018;127:1406–1413.',
      type: 'textbook',
      note: 'Alzheimer’da santral kolinerjik defisit, Donepezil/Rivastigmin–NMB etkileşimleri, Glikopirolat seçimi, Beers kriterleri ve PAINAD ağrı yönetimi.',
    },
  ],
};
