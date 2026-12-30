import { ComorbidityDefinition } from '../../types/comorbidities';

export const galactosemia: ComorbidityDefinition = {
  id: 'galactosemia',
  name: 'Klasik Galaktozemi — GALT Eksikliği (ORPHA:79239 · Yenidoğan ALF / Koagülopati / E. coli Sepsisi · Laktoz Yardımcı Madde Kontrolü)',
  englishName: 'Classic Galactosemia (GALT Deficiency)',
  shortCode: 'Galaktozemi (ORPHA:79239)',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['hepatobilier_gis', 'norolojik_noromuskuler'],
  isOrphan: true,
  orphaCode: 'ORPHA:79239',
  aliases: [
    'Galactosemia',
    'Classic Galactosemia',
    'Galaktozemi',
    'Klasik Galaktozemi',
    'GALT Eksikliği',
    'ORPHA:79239',
    'E. coli Sepsisi',
    'Laktoz İntoleransı Yardımcı Madde',
  ],
  tags: [
    {
      label: 'Yenidoğan Akut Faz: Akut Karaciğer Yetmezliği · Ağır Koagülopati · Hipoglisemi · Fulminan E. coli Sepsisi!',
      tone: 'rose',
    },
    {
      label: 'Diyetli Stabil Çocuk/Erişkin: Standart Anestezi Güvenli · Açlık Hipoglisemisi Yok (GSD I / FBP1’den Farklı!)',
      tone: 'emerald',
    },
    {
      label: 'Laktoz / Galaktoz Yardımcı Madde Kontrolü (Oral Tablet/Şurup · Laktuloz ✕) · Katarakt Cerrahisi Sık (OKR!)',
      tone: 'amber',
    },
    {
      label: 'Uzun Dönem: Konuşma Apraksisi · Tremor / Ataksi / Distoni (Antidopaminerjik ✕!) · Osteopeni & POI',
      tone: 'indigo',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'GalNet International Clinical Guideline (Welling et al., J Inherit Metab Dis 2017) · Stoelting’s 8e',
  summary:
    'Klasik galaktozemi (ORPHA:79239 · galaktoz-1-fosfat üridiltransferaz [GALT] eksikliği), tedavi edilmemiş yenidoğanlarda süt/laktoz alımıyla günler içinde akut karaciğer yetmezliği, ağır koagülopati, hipoglisemi ve fulminan Escherichia coli sepsisine yol açarken; erken galaktozsuz diyetle stabilize edilmiş çocuk ve erişkinlerde karaciğer fonksiyonu normale döner ancak katarakt, konuşma apraksisi, tremor/ataksi/distoni ve osteopeni kalıcı olabilir. Anestezi yönetimi bu iki dönem arasındaki keskin farka göre şekillenir: yenidoğan krizinde elektif cerrahi ertelenip koagülopati/sepsis tedavi edilir; stabil hastada standart anestezikler güvenlidir, ancak oral ilaçlardaki laktoz/galaktoz yardımcı maddeleri ve hareket bozuklukları gözetilir.',
  redFlagBanner: {
    title: 'Klasik Galaktozemide 5 Önemli Anestezi Noktası',
    message:
      '1) Yeni tanı veya tedavisiz yenidoğanda yüksek anestezi mortalitesi: Anne sütü veya standart mamaya maruz kalan galaktozemili yenidoğanda günler içinde sarılık, akut karaciğer yetmezliği, ağır koagülopati (PT/INR ↑), hipoglisemi, hemoliz, renal Fanconi tübülopatisi ve fulminan gram-negatif (Escherichia coli!) sepsis gelişir → elektif cerrahi (katarakt dahil!) kesin ertelenir; acilde TDP/K₁ vitamini, IV dekstroz ve erken gram-negatif antibiyotik şarttır. 2) Diyetli stabil çocuk/erişkinde GSD I ve FBP1’den temel fark: Galaktozsuz diyete uyumlu stabil hastada glikojenoliz ve glukoneogenez tamamen sağlam olduğundan açlıkta ani hipoglisemi veya laktik asidoz krizi beklenmez ve standart genel/rejyonal anestezikler (Propofol, Sevofluran, opioidler, NMB) güvenle kullanılabilir. 3) Laktoz ve galaktoz içeren ilaç yardımcı maddeleri: IV anestezikler galaktoz içermez, ancak birçok oral tablet, kapsül, şurup, laktuloz ve enteral beslenme ürünü laktoz/galaktoz içerebilir → perioperatif oral ilaçlar ve enteral beslenme eczaneyle doğrulanmalıdır. 4) Nörolojik sekeller ve antidopaminerjik kaçınımı: Diyet uyumlu çocuk/erişkinlerin önemli bölümünde konuşma apraksisi (anlama konuşmadan iyidir — sabırlı iletişim!), tremor, ataksi ve nadiren distoni gelişebilir; ekstrapiramidal belirti varsa Metoklopramid ve Droperidol/Haloperidol yerine Ondansetron tercih edilir. 5) Katarakt cerrahisi ve osteopeni: Galaktozemi bebek ve çocukları sıkça bilateral katarakt cerrahisine gelir (okülokardiyak refleks + GİB/sakin uyanma kontrolü!); uzun dönem düşük süt/kalsiyum alımı ve kadınlarda prematür over yetmezliğine (POI) bağlı osteopeni nedeniyle pozisyonlamada özen gösterilir.',
  },
  cockpitHighlights: [
    {
      label: 'Yenidoğan Akut Kriz',
      value: 'ALF · Koagülopati · E. coli Sepsisi',
      detail: 'Tedavisiz yenidoğanda elektif cerrahi ✕! Acilde IV K₁/TDP, dekstroz, gram-negatif antibiyotik (E. coli!) ve YYBÜ!',
      tone: 'rose',
    },
    {
      label: 'Diyetli Stabil Hasta',
      value: 'Standart Anestezi Güvenli!',
      detail: 'GSD I / FBP1’in aksine açlık hipoglisemisi riski YOK! Propofol, Sevofluran, Remifentanil, Rokuronyum güvenlidir!',
      tone: 'emerald',
    },
    {
      label: 'Yardımcı Madde & Katarakt',
      value: 'Oral Laktoz / Laktuloz ✕ · OKR!',
      detail: 'Oral tablet/şuruplarda laktoz kontrolü (IV ajanlar güvenli) · Pediatrik katarakt cerrahisinde okülokardiyak refleks!',
      tone: 'amber',
    },
    {
      label: 'Nöroloji & Kemik',
      value: 'Apraksi · Tremor/Distoni · Osteopeni',
      detail: 'İletişimde sabırlı ol · Tremor/distonide Metoklopramid/Droperidol ✕ (Ondansetron!) · Osteopenide nazik pozisyonlama!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'GALT Eksikliği & Yenidoğan Toksisitesi: Galaktoz-1-fosfat üridiltransferaz (GALT) eksikliğinde diyetle alınan laktozdan (glukoz + galaktoz) oluşan galaktoz-1-fosfat ve galaktitol karaciğer, böbrek proksimal tübülleri, beyin ve göz lensinde birikir. Yenidoğanda süt alımının ilk günlerinde hepatosellüler nekroz/koagülopati, renal Fanconi sendromu (aminoasidüri, glukozüri, hipofosfatemi), galaktitol birikimiyle nükleer katarakt ve galaktozun nötrofil bakterisidal işlevini baskılamasıyla yüksek mortaliteli E. coli sepsisi gelişir.',
    'Uzun Dönem Galaktozsuz Diyet Altında Klinik Seyir: Laktoz/galaktozun kesilmesiyle akut karaciğer, böbrek ve sepsis tablosu haftalar içinde tamamen düzelir (ancak endojen galaktoz sentezi sürdüğünden tam önlenemeyen uzun dönem nörolojik ve endokrin sekeller görülür): çocukluk çağı konuşma apraksisi, ince motor koordinasyon bozukluğu, tremor/ataksi/distoni, kadınlarda > %80 prematür over yetmezliği (POI) ve azalmış kemik mineral yoğunluğu (osteopeni).',
  ],
  severityClassification: {
    title: 'Klasik Galaktozemi (ORPHA:79239) Klinik Faz & Anestezi Risk Evrelemesi',
    rows: [
      {
        stage: 'Akut Yeni Tanı / Tedavisiz Yenidoğan Fazı (Aktif Laktoz Maruziyeti)',
        criteria:
          'Sarılık, yükselmiş AST/ALT, uzamış PT/INR, hipoglisemi, hemoliz, renal Fanconi tübülopatisi veya şüpheli/doğrulanmış E. coli sepsisi.',
        anestheticImplication:
          'ÇOK YÜKSEK RİSK — ELEKTİF CERRAHİ MUTLAK ERTELENİR! Önce laktozsuz/soya bazlı beslenme, gram-negatif sepsis tedavisi (Ampisilin + Sefotaksim/Gentamisin), IV K₁/TDP ve hepatik/koagülasyon normalizasyonu sağlanır.',
      },
      {
        stage: 'Erken Çocukluk / Katarakt Cerrahisi Fazı (Diyete Yeni Stabilize)',
        criteria:
          'Galaktozsuz diyetle gerileyen ancak yakından izlenmesi gereken KCFT/INR ve bilateral galaktozemik katarakt.',
        anestheticImplication:
          'ORTA RİSK! KCFT, INR ve tam kanın tamamen normale döndüğü doğrulanır; pediatrik göz cerrahisinde okülokardiyak refleks (Atropin hazır!), derin sakin uyanma (GİB artışı ✕) ve laktozsuz oral ilaç kontrolü uygulanır.',
      },
      {
        stage: 'Uzun Dönem Diyetli Stabil Çocuk / Erişkin Fazı',
        criteria:
          'Normal KCFT, normal koagülasyon, stabil galaktozsuz diyet; olası konuşma apraksisi, tremor/ataksi/distoni, osteopeni veya POI.',
        anestheticImplication:
          'DÜŞÜK (STANDARTA YAKIN) RİSK! Standart genel ve rejyonal anestezikler güvenlidir; oral ilaç/enteral mamada laktoz kontrolü, distoni varsa antidopaminerjik kaçınımı ve osteopenide nazik pozisyonlama yeterlidir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Yenidoğan Akut Fazda Elektif Cerrahiyi Ertele — E. coli Sepsisi ve Koagülopatiyi Önce Düzelt!',
      content:
        'Yeni tanı galaktozemili yenidoğanda katarakt veya diğer elektif girişimler karaciğer fonksiyonları, PT/INR, hemoliz ve olası E. coli sepsisi tamamen düzelene kadar ertelenir (erken diyetle bazı lens opasiteleri kendiliğinden dahi gerileyebilir!). Acil yenidoğan cerrahisinde kan kültürleri alınıp E. coli kapsamlı IV antibiyotik, IV K₁ Vitamini/TDP (ROTEM/INR kılavuzlu!), IV dekstroz ve YYBÜ desteği sağlanır.',
    },
    {
      number: 2,
      title: 'Stabil Diyetli Hastada Standart Anestezikler Güvenlidir — Açlık Hipoglisemisi Beklenmez',
      content:
        'GSD Tip I veya FBP1 eksikliğinin aksine diyetle stabilize galaktozemi hastasında karaciğer glikojenolizi ve glukoneogenezi sağlamdır. Standart açlık süreleri (2-4-6-8 kuralı) ve Propofol, Sevofluran/Desfluran, opioidler, kas gevşeticiler ile rejyonal/nöraksiyel bloklar (koagülasyon normalse!) güvenle uygulanır.',
    },
    {
      number: 3,
      title: 'Oral İlaçlardaki Laktoz / Galaktoz Yardımcı Maddelerini & Laktuloz / Enteral Ürünleri Kontrol Et',
      content:
        'Parenteral (IV) anesteziklerin hiçbiri galaktoz içermez. Ancak birçok oral tablet/kapsül dolgu maddesi olarak laktoz içerir; ayrıca Laktuloz (galaktoz-fruktoz disakkaridi!) ve standart süt bazlı enteral/post-op beslenme ürünleri kontrendikedir. Postoperatif diyet ve oral premedikasyon/analjezikler laktozsuz/galaktozsuz olarak seçilir (güncel GalNet kılavuzuna göre çok küçük tablet dolgu miktarları genelde akut kriz yapmasa da gereksiz laktoz maruziyetinden kaçınmak en temiz yaklaşımdır).',
    },
    {
      number: 4,
      title: 'Konuşma Apraksisi, Tremor / Distoni & Osteopeni Yönetimi',
      content:
        'Konuşma apraksisi veya bilişsel yavaşlaması olan çocuk/erişkinlerde alıcı dil (anlama) genellikle ifade edici konuşmadan çok daha iyidir — sakin, açık iletişim ve pediatride ebeveyn desteği anksiyeteyi azaltır. Tremor, ataksi veya distoni bulgusu olan hastalarda ekstrapiramidal yan etki nedeniyle Metoklopramid ve Droperidol/Haloperidol yerine Ondansetron kullanılır; osteopenisi olanlarda transfer ve pozisyonlamada kemik çıkıntıları özenle korunur.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Yenidoğan Akut Faz — Hemostaz, Glisemi & Sepsis Perfüzyonu',
      direction: 'stable',
      target: 'Normoglisemi (KŞ 70–150 mg/dL) · INR/Fibrinojen Kontrollü · Yaşa Uygun OAB · E. coli Antibiyotik',
      rationale: 'Tedavisiz yenidoğanda fulminan E. coli sepsisi ve koagülopatik kanama başlıca ölüm nedenidir.',
    },
    {
      parameter: 'Stabil Hasta / Katarakt Cerrahisi',
      direction: 'stable',
      target: 'Standart Hemodinamik Hedefler · Okülokardiyak Refleks (OKR) İzlemi · Sakin GİB-Dostu Uyanma',
      rationale: 'Diyetli stabil hastada organ rezervleri genellikle normaldir; pediatrik göz cerrahisinde OKR bradikardisi sık görülür.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Laktuloz, Süt / Laktoz Bazlı Enteral Ürünler & Gereksiz Laktozlu Oral Şuruplar',
        detail: 'Galaktoz yükü oluşturarak metabolik kontrolü (özellikle bebek/çocukta Gal-1-P düzeyini!) bozar.',
        alternative: 'Laktozsuz/soya bazlı enteral ürünler, IV analjezikler ve laktozsuz/süt proteini içermeyen oral preparatlar',
      },
      {
        agent: 'Hareket Bozukluğu (Tremor / Distoni) Olan Galaktozemide Metoklopramid, Droperidol & Haloperidol',
        detail: 'Dopamin reseptör blokajıyla ekstrapiramidal distoni ve tremoru alevlendirebilir.',
        alternative: 'PONV için Ondansetron ± Deksametazon',
      },
    ],
    caution: [
      {
        agent: 'Akut Yenidoğan Fazında Hepatik Metabolizmalı İlaçlar & Nöraksiyel Blok',
        detail: 'Akut karaciğer yetmezliği ve ağır koagülopati (PT/INR ↑) varken ilaç klirensi düşer ve kanama riski çok yüksektir.',
        alternative: 'Önce koagülopati/karaciğer fonksiyonunu düzelt; acilde Remifentanil, Sisatrakuryum ve Sevofluran tercih et',
      },
    ],
    preferred: [
      {
        agent: 'Stabil Hastada Standart Genel / Rejyonal Anestezikler (Propofol, Sevofluran, Fentanil/Remifentanil, Rokuronyum/Sugammadeks, Ondansetron, Parasetamol)',
        detail: 'IV anestezikler galaktoz içermez ve diyetle stabilize klasik galaktozemide tam güvenlik profiline sahiptir.',
      },
      {
        agent: 'Yenidoğan Acilinde Ampisilin + Sefotaksim / Gentamisin (E. coli Sepsisi) + IV K₁ Vitamini / TDP',
        detail: 'Galaktozemik yenidoğanda hayatı tehdit eden gram-negatif sepsisi ve koagülopatiyi doğrudan hedefler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Galaktozsuz / Laktozsuz Diyet · Kalsiyum & Vitamin D · Hormon Replasmanı (POI)',
        action: 'continue',
        actionLabel: 'DİYET KISITLAMASINI SERVİS & BESLENME ORDER’INA KESİN İŞLE',
        timing: 'Postoperatif diyet ve enteral beslenme laktozsuz/galaktozsuz olarak önceden order edilir',
        rationale: 'Yanlışlıkla süt/laktozlu hastane diyeti verilmesini önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Yeni Tanı / Tedavisiz Yenidoğan Galaktozemisi (Aktif Sarılık, Uzamış INR, Hipoglisemi veya Şüpheli E. coli Sepsisi)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele — Laktozsuz Beslenme, Antibiyotik & Koagülasyon Normalizasyonu',
      detail: 'Akut hepatik yetmezlik ve E. coli sepsisi düzelmeden yapılan elektif anestezi yüksek mortalite taşır.',
    },
    {
      condition: 'Galaktozsuz Diyette Stabil Çocuk / Erişkin (Normal KCFT & INR)',
      decision: 'proceed',
      decisionLabel: 'Laktozsuz İlaç/Diyet Kontrolü ve Standart Güvenli Anesteziyle Devam',
      detail: 'GalNet kılavuzuna göre metabolik ve hepatik olarak stabilize hastada perioperatif risk düşüktür.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Tanı yaşı, galaktozsuz diyet uyumu, güncel karaciğer/koagülasyon durumu, katarakt öyküsü, konuşma apraksisi/nörolojik tremor-ataksi-distoni ve kemik/osteopeni öyküsü değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Stabil erişkin/çocukta cerrahi endikasyona uygun rutin tetkiklere ek olarak güncel KCFT, PT/INR, tam kan ve (şüphe varsa) böbrek fonksiyonu/elektrolitler görülür; yenidoğan akut fazında tam koagülasyon paneli, bilirubin, KŞ, kan gazı ve kan kültürleri zorunludur.',
      ],
      optimizationAndConsults: [
        'Hasta dosyası ve servis diyet istemine “GALAKTOZEMİ — LAKTOZSUZ / GALAKTOZSUZ DİYET & İLAÇ” uyarısı işlenir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Stabil hastada standart genel veya rejyonal anestezi (Propofol, Sevofluran/Desfluran, opioidler, Rokuronyum/Sisatrakuryum). Akut yenidoğan acilinde Sevofluran + Remifentanil + Sisatrakuryum ve koagülopati/sepsis resüsitasyonu.',
      ],
      monitoringAndAccess: [
        'Standart monitörizasyon (katarakt cerrahisinde EKG/okülokardiyak refleks için Atropin hazır!); yenidoğan acilinde sık KŞ, AKG, çekirdek ısı ve kanama/ROTEM izlemi.',
      ],
      inductionAndMaintenance: [
        'Tremor/distoni varsa Ondansetron (Metoklopramid/Droperidol ✕!); pediatrik katarakt cerrahisinde öksürük/ıkınmasız derin sakin uyanma sağlanır.',
      ],
      ventilationFluidPosition: [
        'Osteopeni/kırık riski olan hastalarda nazik transfer ve pozisyonlama; yenidoğanda sıkı normotermi.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95 ve sakin uyanmayla ekstübasyon.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Stabil hastalarda rutin PACU (konuşma apraksili çocuk/erişkinlerde ebeveyn/refakatçinin erken alınması iletişimi ve sakinliği kolaylaştırır!). Yenidoğan akut fazı YYBÜ’de izlenir.',
      ],
      analgesiaStrategy: [
        'IV Parasetamol, USG rejyonal blok ve (karaciğer/böbrek normalse) standart multimodal analjezi; oral tablet/şurup verilecekse laktozsuz form seçilir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif beslenme kesinlikle galaktozsuz/laktozsuz diyetle başlatılır; Laktuloz yerine kabızlıkta polietilen glikol (PEG) tercih edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'galactosemia-neonatal-vs-adult-summary',
      title: 'İki Dönemin Net Özeti: Yenidoğan E. coli / ALF Krizi vs Diyetli Çocuk / Erişkin',
      badge: 'Yaş Dönemi Farkı',
      tone: 'sky',
      items: [
        'Yenidoğan Akut Fazı (Hayati Tehlike!): İlk hafta içinde sarılık, ağır koagülopati, hipoglisemi, Fanconi tübülopatisi ve fulminan E. coli sepsisi! Süt/laktoz derhal kesilir, gram-negatif antibiyotik + IV K₁/TDP + IV dekstroz başlanır ve tüm elektif ameliyatlar ertelenir.',
        'Diyetli Çocuk & Erişkin (Düşük Riskli Rutin Pratik): Karaciğer/koagülasyon normaldir ve GSD I / FBP1 gibi açlık hipoglisemisi krizi YAPMAZ. Anestezistin 3 pratik görevi: (1) Laktozlu oral preparat / Laktuloz / sütlü enteral mamadan kaçın, (2) Katarakt cerrahisinde OKR ve sakin uyanmayı yönet, (3) Konuşma apraksisine sabırlı yaklaş ve tremor/distonide antidopaminerjiklerden kaçın!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Tedavisiz Yenidoğan Galaktozemi Acili: Fulminan E. coli Sepsisi + Akut Karaciğer Yetmezliği / Koagülopati',
    subtitle: 'İlk 60 Saniyede Gram-Negatif Antibiyotik, Koagülasyon Kurtarma ve Glukoz Desteği',
    triggers: [
      'Tanısı konmadan acil cerrahiye alınan (örn. sepsis/ileus/kanama) laktoz maruziyetli yenidoğan',
    ],
    recognition: [
      'Derin sarılık, uzamış PT/INR ve diffüz kanama, hipoglisemi (< 45–60 mg/dL), letarji, hipotermi/ateş, şok ve pozitif gram-negatif bakteriyemi.',
    ],
    immediateSteps: [
      '1. SEPSİS & ANTİBİYOTİK: Kan kültürü alıp derhal E. coli kapsamlı IV antibiyotik (Ampisilin + Sefotaksim/Gentamisin) + izotonik sıvı resüsitasyonu + Noradrenalin/Adrenalin başlat!',
      '2. HEMOSTAZ & GLUKOZ: Aktif kanamada TDP (10–15 mL/kg) / Kriyopresipitat (ROTEM/fibrinojen kılavuzlu) + IV K₁ Vitamini ver; hipoglisemi için %10 Dekstroz 2 mL/kg bolus + sürekli infüzyon aç ve tüm laktozlu beslenmeyi keserek YYBÜ’ye transfer et!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=acute-liver-failure',
    portalEmergencyLabel: 'Akut Karaciğer Yetmezliği (ALF) Yönetimine Geç',
  },
  quickChecklist: [
    'Hastanın akut yenidoğan fazı (ALF/koagülopati/E. coli sepsisi → elektif ertele!) vs diyetli stabil fazda olduğu doğrulandı',
    'Güncel KCFT, PT/INR ve tam kan görüldü; servis diyet ve eczane istemine “LAKTOZSUZ / GALAKTOZSUZ” uyarısı eklendi (Laktuloz ✕!)',
    'Stabil hastada standart IV anesteziklerin (Propofol, Sevofluran, opioid, NMB) güvenli olduğu doğrulandı',
    'Tremor/distoni varsa Metoklopramid/Droperidol yerine Ondansetron seçildi; osteopeni için nazik pozisyonlama planlandı',
    'Pediatrik katarakt vakasında okülokardiyak refleks (Atropin!) ve sakin uyanma; konuşma apraksisinde erken aile/refakatçi desteği ayarlandı',
  ],
  contextualLinks: [
    {
      label: 'Akut Karaciğer Yetmezliği — ALF (Yenidoğan Galaktozemi Hepatik Kriz Yönetimi)',
      href: '#arac=comorbidities&sub=acute-liver-failure',
      badge: 'Kritik',
    },
    {
      label: 'Fruktoz-1,6-Bisfosfataz (FBP1) Eksikliği (Fruktoz/Gliserol Yasağı vs Galaktozemi Farkı)',
      href: '#arac=comorbidities&sub=fbp1-deficiency',
      badge: 'Öksüz Anestezi',
    },
    {
      label: 'GSD Tip Ia/Ib — von Gierke (Açlık Hipoglisemisi & Laktik Asidoz Farkı)',
      href: '#arac=comorbidities&sub=gsd-type-1',
      badge: 'Öksüz Anestezi',
    },
    {
      label: 'PDH Eksikliği (Glukoz Yasağı & Ketojenik Diyet Farkı)',
      href: '#arac=comorbidities&sub=pyruvate-dehydrogenase-deficiency',
      badge: 'Öksüz Anestezi',
    },
    {
      label: 'Propofol Protokolü (Stabil Galaktozemide Güvenli — FBP1’den Farklı!)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Welling L, Bernstein LE, Berry GT, et al. International clinical guideline for the management of classical galactosemia: diagnosis, treatment, and follow-up (GalNet). J Inherit Metab Dis. 2017;40(2):171–176.',
      type: 'guideline',
      note: 'Yenidoğan akut ALF/koagülopati/E. coli sepsisi, uzun dönem konuşma apraksisi, hareket bozuklukları, POI, osteopeni ve diyet/ilaç önerileri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Baum VC, O’Flaherty JE. Anesthesia for Genetic, Metabolic, and Dysmorphic Syndromes of Childhood (3rd Ed.) — Classic Galactosemia (ORPHA:79239).',
      type: 'textbook',
      note: 'Yenidoğan vs diyetli stabil galaktozemi anestezi farkı, katarakt cerrahisi, laktoz yardımcı maddeleri ve antidopaminerjik kaçınımı.',
    },
  ],
};
