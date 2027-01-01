import { ComorbidityDefinition } from '../../types/comorbidities';

export const chronicPancreatitis: ComorbidityDefinition = {
  id: 'chronic-pancreatitis',
  name: 'Kronik Pankreatit (Tip 3c “Brittle” Diyabet · Ağır Opioid Toleransı / Ketamin & TEA · K Vitamini / Malnütrisyon & Sinistral Portal HT)',
  englishName: 'Chronic Pancreatitis (Type 3c Diabetes, Opioid Tolerance & Exocrine Failure)',
  shortCode: 'Kronik Pankreatit',
  category: 'hepatobilier_gis',
  categoryName: 'Hepatobilier & GİS',
  secondaryCategories: ['endokrin_metabolik', 'ozel_populasyon'],
  aliases: [
    'Chronic Pancreatitis',
    'Kronik Pankreatit',
    'Tip 3c Diyabet',
    'Type 3c Diabetes',
    'Pankreatojenik Diyabet',
    'Brittle Diabetes',
    'Ekzokrin Pankreatik Yetmezlik',
    'EPI',
    'Opioid Toleransı',
    'Çölyak Pleksus Bloğu',
    'Frey Prosedürü',
    'Puestow',
    'TPIAT',
    'Sinistral Portal Hipertansiyon',
    'Pankreatik Psödokist',
  ],
  tags: [
    {
      label: 'Tip 3c (“Brittle”) Diyabet: İnsülin + GLUKAGON Eksikliği! Küçük İnsülin Dozu = Derin Maskeli Hipoglisemi!',
      tone: 'rose',
    },
    {
      label: 'Ağır Opioid Toleransı & Hiperaljezi (OIH): Bazal Opioidi Kesme! T6–T9 TEA + Düşük Doz Ketamin + IV Lidokain!',
      tone: 'amber',
    },
    {
      label: 'Ekzokrin Yetmezlik & Malnütrisyon: K Vitamini Koagülopatisi (TEA Öncesi INR!), Hipoalbüminemi (LAST!) & D Vitamini!',
      tone: 'indigo',
    },
    {
      label: 'Splenik Ven Trombozu (Gastrik Varis · Kör NG ✕!) · Alkol Çekilmesi (Tiamin!) · Psödokist / Gastroparezi (RSI!)',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'UEG / HaPanEU Chronic Pancreatitis · ACG 2020 · ERAS Pancreaticoduodenectomy · Stoelting’s 8e',
  summary:
    'Pankreasın ilerleyici geri dönüşsüz fibrozisi ve kalsifikasyonuyla seyreden kronik pankreatit; hem insülin hem de glukagon salınımının kaybolduğu kırılgan Tip 3c (“brittle”) diyabet, ağır kronik opioid toleransı/hiperaljezi, yağda eriyen vitamin (A, D, E, K) eksikliğiyle malnütrisyon/koagülopati, splenik ven trombozuna bağlı sol taraflı (sinistral) portal hipertansiyon ve eşlik eden alkol/sigara (KOAH/KAH/siroz) komorbiditeleriyle kompleks bir perioperatif tablo oluşturur. Anestezi güvenliği; saatlik KŞ takibi ve konservatif insülinle maskeli hipoglisemiyi önlemeye, bazal opioidleri sürdürerek torakal epidural/Ketamin/Lidokain multimodal analjezisi kurmaya, K vitamini koagülopatisi ve hipoalbüminemiye (düşük LAST eşiği!) göre doz ayarına ve alkol çekilmesi/gastrik varis korumasına dayanır.',
  redFlagBanner: {
    title: 'Kronik Pankreatitte 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Tip 3c (“Brittle” / Pankreatojenik) diyabet ve ölümcül maskeli hipoglisemi: Tip 1/2 diyabetten farklı olarak kronik pankreatitte hem beta hücreleri (insülin) hem de alfa hücreleri (glukagon!) tahrip olmuştur — karşı-düzenleyici glukagon yanıtı olmadığı için ameliyat öncesi açlık veya ufak bir insülin bolusu bile genel anestezi altında tamamen maskelenen derin, refrakter hipoglisemi ve beyin hasarı oluşturur; konservatif insülin, 1–2 saatte bir KŞ ölçümü (hedef 110–180 mg/dL) ve hazır IV Dekstroz/Glukagon şarttır! 2) Ağır kronik opioid toleransı ve opioid indüklü hiperaljezi (OIH): Bu hastalar çoğunlukla yüksek doz kronik opioid (Fentanil flasteri, Morfin, Oksikodon, Metadon) kullanır — bazal opioid kesinlikle aniden kesilmez (akut yoksunluk ve kontrolsüz ağrı!); intra- ve postoperatif analjezide yalnızca opioid artırmak yerine T6–T9 torakal epidural (TEA), düşük doz IV Ketamin infüzyonu (NMDA blokajıyla toleransı kırar!), IV Lidokain ve Deksmedetomidin kombinasyonu esastır. 3) Ekzokrin yetmezlik, K vitamini koagülopatisi ve hipoalbüminemi (LAST riski!): Yağ malabsorpsiyonu gizli K vitamini eksikliğine (uzamış PT/INR → nöroaksiyel/TEA öncesi mutlaka INR bak ve gerekirse IV K vitaminiyle düzelt!), D vitamini/kalsiyum eksikliğine (osteoporoz/kırık!) ve ağır hipoalbüminemiye (< 2,5–3,0 g/dL) yol açar; hipoalbüminemi Propofol, Midazolam ve özellikle Bupivakain/Ropivakain’in serbest fraksiyonunu artırarak indüksiyon hipotansiyonu ve Lokal Anestezik Sistemik Toksisitesi (LAST!) eşiğini düşürür! 4) Splenik ven trombozu (sinistral portal hipertansiyon) ve dolu mide (RSI!): Kronik inflamasyon splenik veni tıkayarak karaciğer tamamen normalken bile izole gastrik fundal varisler oluşturabilir — kör nazogastrik/TEE yerleşimi masif üst GİS kanaması tetikleyebilir; ayrıca psödokist/duodenal darlık ve kronik opioid gastroparezisi nedeniyle modifiye RSI gerekir! 5) Alkol çekilmesi (Tiamin + BZD), sigara (KOAH/KAH) ve çölyak blok hipotansiyonu: Alkolik kronik pankreatitte glikoz öncesi IV Tiamin ve CIWA-Ar çekilme profilaksisi unutulmamalı; ağrı için yakın dönemde çölyak pleksus bloğu yapılmışsa yoğun splanknik vazodilatasyon nedeniyle derin indüksiyon/ortostatik hipotansiyon öngörülmelidir.',
  },
  cockpitHighlights: [
    {
      label: 'Tip 3c “Brittle” Diyabet',
      value: 'Glukagon Yok! · 1–2 sa KŞ',
      detail: 'Hem insülin hem glukagon eksik! Küçük insülin bolusu = ani derin maskeli hipoglisemi · Hedef 110–180 mg/dL!',
      tone: 'rose',
    },
    {
      label: 'Opioid Toleransı & OIH',
      value: 'Bazal Devam · TEA + Ketamin',
      detail: 'Kronik opioidi kesme! T6–T9 torakal epidural + düşük doz Ketamin (NMDA) + IV Lidokain/Deksmedetomidin!',
      tone: 'amber',
    },
    {
      label: 'EPI · Vit K · Hipoalbüminemi',
      value: 'INR Bak · LAST Eşiği Düşük!',
      detail: 'Yağ malabsorpsiyonu → K vit. eksikliği (TEA öncesi INR!), osteoporoz, refeeding & düşük albüminle serbest ilaç ↑!',
      tone: 'indigo',
    },
    {
      label: 'Gastrik Varis · Alkol · RSI',
      value: 'Kör NG ✕ · Tiamin · Mod. RSI',
      detail: 'Splenik ven trombozu = izole gastrik varis! Glikoz öncesi IV Tiamin; psödokist/opioid gastroparezisinde RSI!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Etiyoloji (TIGAR-O) & Eşlik Eden Organ Yükü: Erişkin kronik pankreatit olgularının %60–70’i ağır kronik alkol ve sigara kullanımıyla ilişkilidir (bunun yanında genetik PRSS1/SPINK1/CFTR, otoimmün IgG4, obstrüktif ve idiyopatik formlar vardır). Bu nedenle hastaların büyük çoğunluğunda gizli KOAH, erken KAH/PAD, alkolik kardiyomiyopati, karaciğer fibrozisi/siroz ve ağır beslenme bozukluğu (sarkopeni/kaşeksi) birlikte bulunur.',
    'Tip 3c (Pankreatojenik / “Brittle”) Diyabet Fizyolojisi: Pankreas adacıklarının fibrotik yıkımı yalnızca insülin üreten β-hücrelerini değil, aynı zamanda hipoglisemiye karşı ana savunma hormonu olan glukagonu üreten α-hücrelerini ve pankreatik polipeptid hücrelerini de yok eder. Sonuç olarak periferik insülin duyarlılığı aşırı yüksektir, hepatik insülin direnci vardır ve kan şekeri aşırı dalgalanır (“brittle”): küçük bir insülin hatası saatlerce süren ağır hipoglisemiye yol açar!',
    'Ekzokrin Pankreatik Yetmezlik (EPI), Yağda Eriyen Vitaminler & Farmakokinetik: Pankreasın > %90 ekzokrin kapasitesi kaybolduğunda steatore, ağır kilo kaybı, hipoalbüminemi, K vitamini eksikliği (Faktör II, VII, IX, X ↓ → koagülopati!), D vitamini/kalsiyum/magnezyum eksikliği (osteomalazi/osteoporoz, hipokalsemi), B12/çinko eksikliği ve refeeding sendromu yatkınlığı gelişir. Hipoalbüminemi yüksek protein bağlanmalı anesteziklerin (Propofol, Midazolam, Fentanil) ve amid lokal anesteziklerin (Bupivakain/Ropivakain) serbest aktif fraksiyonunu artırarak toksisite riskini yükseltir.',
    'Lokal Komplikasyonlar & Majör Pankreas Cerrahisi: Kronik inflamasyon splenik ven trombozuna (izole gastrik varis = sinistral portal hipertansiyon), safra yolu darlığına (tıkanma sarılığı), duodenal obstrüksiyona, pankreatik psödokistlere ve splenik/GDA psödoanevrizmalarına yol açar. Ağrı veya kitle için yapılan drenaj/rezeksiyon ameliyatları (Puestow, Frey, Beger, Whipple veya Total Pankreatektomi + Adacık Hücre Ototransplantasyonu [TPIAT]) uzun, kanamalı ve yüksek analjezi/glisemi hassasiyetli büyük batın cerrahileridir.',
  ],
  severityClassification: {
    title: 'Kronik Pankreatit Klinik Profilleri ve Perioperatif Anestezi Yaklaşımı',
    rows: [
      {
        stage: 'Profil 1 — Erken / Kompanse Kronik Pankreatit (Ağrı Ön Planda · Beslenme Korunmuş)',
        criteria:
          'Tekrarlayan epigastrik ağrı, orta düzey kronik opioid kullanımı, normal/hafif azalmış albümin, henüz diyabet veya ağır steatore yok.',
        anestheticImplication:
          'İLERLENEBİLİR (OPİOİD TOLERANSI & ALKOL/SİGARA KONTROLÜ!). Bazal opioidi sürdür, multimodal (Ketamin/Lidokain/rejyonal) ekle, Tiamin/KOAH optimize et.',
      },
      {
        stage: 'Profil 2 — İleri Evre Kronik Pankreatit (Tip 3c Diyabet + EPI / Malnütrisyon + Yüksek Doz Opioid)',
        criteria:
          'Brittle Tip 3c DM (sık hipoglisemi atakları), albümin < 3,0, INR > 1,3 (Vit K ↓), yüksek doz Fentanil flasteri/Morfin/Metadon.',
        anestheticImplication:
          'YÜKSEK RİSK — SAATLİK KŞ + VİT K DÜZELTMESİ + MULTİMODAL TEA/KETAMİN! Düşük indüksiyon & lokal anestezik (LAST!) dozu, 1–2 sa KŞ (110–180), konservatif insülin, osteoporoz/refeeding koruması!',
      },
      {
        stage: 'Profil 3 — Komplike / Majör Pankreas Cerrahisi (Frey · Whipple · Sinistral Portal HT · TPIAT)',
        criteria:
          'Splenik ven trombozu/gastrik varis, tıkanma sarılığı, psödokist/duodenal darlık veya majör rezeksiyon/TPIAT planı.',
        anestheticImplication:
          'MAJÖR HEPATOPANKREATOBİLİYER PROTOKOL! İnvaziv arter + santral hat + cross-match/ROTEM, kör NG/TEE ✕ (varis!), modifiye RSI, T6–T9 TEA (INR düzeltildiyse!); TPIAT’ta sıkı glisemi & portal basınç!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Tip 3c “Brittle” Diyabette Glukagon Yokluğunu Unutma: Konservatif İnsülin + 1–2 Saatlik KŞ Ölçümü',
      content:
        'Tip 3c diyabetli hasta insüline aşırı duyarlıdır ve hipoglisemiyi düzeltecek glukagon rezervi yoktur. Ameliyat sabahı uzun etkili bazal insülini normalden daha temkinli azalt (%50–75; hipoglisemiye meyilli hastada endokrinolojiyle bireyselleştir!), kısa etkili/sülfonilüre ajanları kes, genel anestezi altında her 1–2 saatte bir (TPIAT’ta 30–60 dk’da bir!) arteriyel/kapiller KŞ ölçerek hedefi 110–180 mg/dL’de tut. Kan şekeri düşerse derhal %20/%50 Dekstroz hazır olsun — ayrıca glikoz vermeden önce alkolik hastada mutlaka IV Tiamin uygula!',
    },
    {
      number: 2,
      title: 'Bazal Kronik Opioidi Asla Kesme; T6–T9 Torakal Epidural + Düşük Doz Ketamin + IV Lidokainle Toleransı Kır',
      content:
        'Hastanın ameliyat sabahı oral kronik opioidi ve transdermal Fentanil flasteri (flasterin üzerine ısıtıcı battaniye KOYMA — aşırı emilimle apne yapar!) kesinlikle sürdürülür. Yüksek opioid toleransı ve hiperaljeziyi (OIH) kırmak için koagülasyon normalse T6–T9 torakal epidural analjezi (TEA) altın standarttır; ek olarak indüksiyonda düşük doz IV Ketamin (0,25–0,5 mg/kg bolus → 0,15–0,25 mg/kg/saat infüzyon), IV Lidokain (epidural yoksa!), Deksmedetomidin ve Parasetamol (KCFT uygunsa) kombine edilir.',
    },
    {
      number: 3,
      title: 'Nöroaksiyel Öncesi K Vitamini Koagülopatisini (INR) Düzelt ve Hipoalbüminemide LAST Eşiğini Gözet',
      content:
        'Karaciğer hastalığı olmasa bile ekzokrin yetmezlik ve yağ malabsorpsiyonu gizli K vitamini eksikliğine yol açar — torakal epidural (TEA) veya santral girişim öncesi INR mutlaka kontrol edilir, uzamışsa ameliyattan 24–48 saat önce IV/PO K vitamini (10 mg) ile düzeltilir. Albümin < 2,5–3,0 g/dL olan malnütrisyonlu hastada serbest lokal anestezik fraksiyonu arttığından Bupivakain/Ropivakain dozları %20–30 azaltılır ve Propofol/Midazolam küçük titre dozlarda uygulanır.',
    },
    {
      number: 4,
      title: 'Splenik Ven Trombozu (Gastrik Varis), Dolu Mide (RSI), Alkol Çekilmesi & Çölyak Blok Hipotansiyonunu Yönet',
      content:
        'Görüntülemede splenik ven trombozu veya gastrik varis varsa kör nazogastrik/orogastrik tüp ve TEE yerleşiminden kaçınılır (gerekirse endoskopik/nazik). Kronik opioid gastroparezisi, duodenal darlık veya büyük psödokist varlığında modifiye RSI uygulanır. Yakın dönemde çölyak pleksus / splanknik sinir bloğu yapılmış hastalarda sempatik splanknik denervasyon nedeniyle anestezi indüksiyonunda ani derin hipotansiyon gelişir (erken Fenilefrin/Noradrenalin hazır!).',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Perioperatif Kan Şekeri (Tip 3c “Brittle” Diyabet)',
      direction: 'stable',
      target: 'KŞ 110–180 mg/dL (1–2 sa Ölçüm · < 90–100 Tehlike! · TPIAT’ta 100–140)',
      rationale:
        'Glukagon eksikliği nedeniyle < 80–90 mg/dL hızla beyin hasarı yapan derin maskeli hipoglisemiye ilerler.',
    },
    {
      parameter: 'Arteriyel Kan Basıncı & Splanknik Perfüzyon (TEA / Çölyak Blok / Majör Cerrahi)',
      direction: 'stable',
      target: 'OAB ≥ 65–70 mmHg (Erken Noradrenalin · Aşırı Kristaloid ✕)',
      rationale:
        'TEA veya çölyak blok sempatik tonusu düşürür; aşırı kristaloid ise pankreatik anastomoz ödemi ve fistül riskini artırır (ERAS hedefe yönelik sıvı!).',
    },
    {
      parameter: 'Beslenme, Elektrolitler & Koagülasyon (EPI / Malnütrisyon)',
      direction: 'stable',
      target: 'INR ≤ 1,3 (TEA Öncesi) · K⁺ ≥ 3,8 · Mg²⁺ ≥ 1,8 · PO₄³⁻ ≥ 2,5 (Refeeding!)',
      rationale:
        'K vitamini koagülopatisi epidural hematom, hipofosfatemi/hipomagnezemi ise refeeding aritmisi ve solunum güçsüzlüğü yapar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Kronik Bazal Opioidlerin Aniden Kesilmesi & Sülfonilüre / Agresif İnsülin Bolusları (Tip 3c DM)',
        detail:
          'Bazal opioid kesimi akut yoksunluk ve kontrol edilemez postoperatif ağrı; agresif insülin/sülfonilüre ise glukagon yokluğunda ölümcül maskeli hipoglisemi yapar.',
        alternative: 'Bazal opioidi sürdür (multimodal ekle); konservatif insülin + sık KŞ ölçümü (110–180 mg/dL).',
      },
      {
        agent: 'Fentanil Flasteri Üzerine Aktif Isıtıcı Yerleştirilmesi & Düzeltilmemiş INR’de Torakal Epidural',
        detail:
          'Isı transdermal Fentanil salınımını 2–3 kat artırıp ani solunum arresti oluşturur; K vitamini koagülopatisi epidural hematom riskini yükseltir.',
        alternative: 'Flaster bölgesini ısıtıcıdan uzak tut/koru; TEA öncesi INR’yi IV K vitaminiyle düzelt.',
      },
      {
        agent: 'Splenik Ven Trombozunda Kör NG/TEE & Ağır Malnütrisyonda Yüksek Doz Bupivakain / Standart Propofol Bolusu',
        detail:
          'İzole gastrik varis rüptürü masif GİS kanaması; hipoalbüminemi ise yüksek serbest lokal anestezik/Propofol ile LAST ve şok tetikler.',
        alternative: 'Düşük titre indüksiyon dozu, %20–30 azaltılmış lokal anestezik dozu (LAST koruması!) ve varis dışlaması.',
      },
    ],
    caution: [
      {
        agent: 'Metadon / Buprenorfin (Kronik Ağrı Tedavisi) & Yüksek Doz Parasetamol (Alkolik/Malnütre Hasta)',
        detail:
          'Metadon QTc’yi uzatır; Buprenorfin yüksek mü-reseptör afinitesiyle ek opioid yanıtını bloke eder; malnütrisyonlu alkolik hastada glutatyon düşük olduğundan Parasetamol hepatotoksisite eşiği düşer.',
        alternative: 'Metadonda QTc izle; Buprenorfini kesmeden multimodal/TEA/Ketamin kullan; malnütre/alkolik hastada Parasetamolü ≤ 2 g/gün ile sınırla.',
      },
      {
        agent: 'NSAİİ’ler (Kronik Alkolizm, Peptik Ülser, Malnütrisyon veya Majör Pankreas Cerrahisinde)',
        detail:
          'GİS kanama, anastomoz/cerrahi kanama ve ABH riskini artırır.',
        alternative: 'TEA, düşük doz Ketamin, IV Lidokain, Deksmedetomidin ve gabapentinoid/düşük doz Parasetamol.',
      },
    ],
    preferred: [
      {
        agent: 'T6–T9 Torakal Epidural Analjezi (INR Normalse) + Düşük Doz IV Ketamin + Deksmedetomidin',
        detail:
          'Opioid toleransını ve hiperaljeziyi kıran, bağırsak motilitesini ve solunum mekaniğini en iyi koruyan ERAS altın standardıdır.',
      },
      {
        agent: 'IV Lidokain İnfüzyonu (TEA Kontrendikeyse) + Dengeli Kristaloidler + Remifentanil / Fentanil',
        detail:
          'Lidokain opioid ihtiyacını ve ileusu azaltır (albümin düşükse dozda dikkatli olunarak, TEA ile eş zamanlı kullanılmadan!).',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kronik Bazal Opioidler (Fentanil Flasteri, Uzun Etkili Morfin/Oksikodon, Metadon, Buprenorfin)',
        action: 'continue',
        actionLabel: 'Ameliyat Sabahı KESİNLİKLE Devam (Flaster Üstünü Isıtma!)',
        timing: 'Günlük bazal eşdeğer perioperatif sürdürülür; cerrahi ağrı bunun ÜZERİNE multimodal olarak eklenir',
        rationale:
          'Akut opioid yoksunluğunu, hiperaljeziyi ve kontrolsüz postoperatif ağrı krizini önler.',
      },
      {
        drugClass: 'Tip 3c Diyabet İnsülinleri (Bazal / Bolus)',
        action: 'individualize',
        actionLabel: 'Bazal İnsülini Konservatif Azalt (%50–75) · Bolus / Sülfonilüreyi Kes · Sık KŞ İzle',
        timing: 'Glukagon eksikliği nedeniyle hipoglisemiye meyilli hastada endokrinoloji planıyla düşük bazal + IV Dekstroz hazır',
        rationale:
          'Genel anestezide maskeli ölümcül hipoglisemiyi önler.',
      },
      {
        drugClass: 'Pankreatik Enzim Replasmanı (PERT — Pankreatin / Kreon)',
        action: 'hold',
        actionLabel: 'NPO Süresince Tut · İlk Oral Yemekle Birlikte Hemen Başla',
        timing: 'Yalnızca yemekle alındığında etkilidir; postoperatif oral beslenmeyle hemen başlanır',
        rationale:
          'Malabsorpsiyonu ve postoperatif yağda eriyen vitamin/glisemi dalgalanmasını azaltır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Düzeltilmemiş Ağır K Vitamini Koagülopatisi (INR > 1,5), Aktif Alkol Çekilmesi / Delirium Tremens, Tekrarlayan Şiddetli Tip 3c Hipoglisemi (< 60 mg/dL) veya Ağır Düzeltilmemiş Malnütrisyon / Elektrolit (↓K⁺ / ↓PO₄³⁻ / ↓Mg²⁺) — Elektif Majör Cerrahide',
      decision: 'defer',
      decisionLabel: 'Elektif Majör Cerrahiyi Ertele · Önce Nutrisyon, Vit K & Glisemi Optimizasyonu',
      detail:
        'Preoperatif IV K vitamini, nutrisyonel rehabilitasyon (ERAS), alkol/sigara kesimi ve endokrin optimizasyonu majör pankreas cerrahisi mortalitesini ve fistül oranını belirgin azaltır.',
    },
    {
      condition: 'Optimize Kronik Pankreatit (INR Normal, Elektrolitler & KŞ Stabil, Bazal Opioid Planlanmış, Alkol Çekilmesi Kontrollü)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (1–2 sa KŞ · TEA/Ketamin Multimodal · LAST & Varis Koruması)',
      detail:
        'Konservatif glisemi takibi ve multimodal ağrı planıyla güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        '5 Noktalı Kronik Pankreatit Taraması: (1) Tip 3c DM ve son hipoglisemi atakları, (2) Günlük toplam kronik opioid dozu (oral morfin eşdeğeri — OME, flaster yeri, Metadon/Buprenorfin, önceki çölyak bloğu!), (3) Steatore/kilo kaybı/sarkopeni ve kolay morarma, (4) Alkol/sigara (KOAH, KAH, siroz, çekilme öyküsü!), (5) Psödokist, duodenal darlık veya splenik ven trombozu/gastrik varis varlığı.',
      ],
      diagnosticsAndLabs: [
        'Tam Kan, Kreatinin/eGFR, KCFT/Bilirubin, Serum Albümin & Prealbümin (malnütrisyon & LAST riski!), PT/INR & aPTT (K vitamini koagülopatisi!), Açlık KŞ + HbA1c, K⁺, Mg²⁺, Ca²⁺, Fosfat (PO₄³⁻ — refeeding!), 12-derivasyon EKG (Metadon QTc + KAH!) ve KOAH/majör cerrahide akciğer grafisi/SFT/TTE + güncel Batın BT (splenik ven trombozu/psödoanevrizma!).',
      ],
      optimizationAndConsults: [
        'INR uzamışsa IV K vitamini (10 mg) ile düzeltilir; alkolik hastada IV Tiamin başlanır; ağrı/anestezi ekibiyle bazal opioid + TEA/Ketamin planı kurulur; Tip 3c DM için konservatif sabah insülin planı netleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Kombine Genel Anestezi + T6–T9 Torakal Epidural (TEA) (Majör Batın/Frey/Whipple’da Altın Standart): INR düzeltilmiş ve kontrendikasyon yoksa TEA + Sevofluran/Desfluran + düşük doz IV Ketamin (0,15–0,25 mg/kg/saat) en etkin opioid-tasarruflu stratejidir (TEA yoksa IV Lidokain + Deksmedetomidin + bilateral TAP/QLB!).',
      ],
      monitoringAndAccess: [
        'Majör Pankreas Cerrahisinde 2 Geniş IV, İnvaziv Arteriyel Kateter, Santral Venöz Hat (albümin/beslenme/vazoaktifler), Hedefe Yönelik Dinamik Volüm İzlemi (SVV/PPV), Kor Sıcaklığı, Kantitatif TOF ve 1–2 Saatlik Seri ABG + KŞ!',
      ],
      airwayManagement: [
        'Modifiye RSI & Gastrik Varis Koruması: Kronik opioid gastroparezisi, psödokist veya duodenal stenoz nedeniyle modifiye RSI uygulanır; splenik ven trombozu/gastrik varis varsa kör NG/TEE yerleşiminden kaçınılır.',
      ],
      inductionAndMaintenance: [
        'Hipoalbüminemi Doz Azaltımı & TPIAT Özel Kuralı: Düşük albüminli kaşektik hastada Propofol/Midazolam ve lokal anestezik (Bupivakain/Ropivakain) dozları azaltılır. Total Pankreatektomi + Adacık Ototransplantasyonu (TPIAT) yapılıyorsa adacık infüzyonu öncesi heparinizasyon, portal ven basıncı izlemi ve katı sıkı glisemik kontrol (100–140 mg/dL — hiperglisemi nakledilen adacıklara toksiktir!) uygulanır.',
      ],
      ventilationFluidPosition: [
        'ERAS Hedefe Yönelik Dengeli Sıvı & Osteoporoz Pozisyonlaması: Aşırı kristaloid bağırsak/pankreatik anastomoz ödemi ve fistül riskini artırır — dengeli kristaloid (gerekirse hipoalbüminemide %5/%20 Albümin) + erken Noradrenalinle övolemi korunur; D vitamini eksikliği/osteoporoz ve kaşeksi nedeniyle tüm bası noktaları özenle pedlenir (Fentanil flasteri ısıtıcıdan korunur!).',
      ],
      emergenceAndExtubation: [
        'Ağrısız, Normotermik, Glisemisi Doğrulanmış Ekstübasyon: Ekstübasyon öncesi KŞ (hipoglisemi = geç uyanma!), kantitatif TOF ≥ 0,95 ve normotermi doğrulanır; akut ağrı patlamasını önlemek için TEA/Ketamin/bazal opioid analjezisi aktif olmalıdır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'HDU/YBÜ’de Yakın Glisemi, Ağrı & Refeeding İzlemi: Tip 3c diyabette ilk 24–48 saatte 1–2 saatlik KŞ takibi (gece hipoglisemisi riski çok yüksek!), erken beslenme başlandığında PO₄³⁻/K⁺/Mg²⁺ (refeeding sendromu!), dren amilaz/kanama ve alkol çekilmesi (CIWA-Ar) yakından izlenir.',
      ],
      analgesiaStrategy: [
        'Akut Ağrı Servisi + Multimodal Devam: T6–T9 TEA (3–5 gün) + bazal opioid sürdürülmesi + gerekirse 24–48 saat düşük doz Ketamin/Deksmedetomidin + bireyselleştirilmiş yüksek toleranslı IV PCA (solunum/sedasyon monitörizasyonuyla!) uygulanır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'PERT & Endokrin Geçişi: Oral alım başladığında pankreatik enzim replasmanı (PERT) yemeklerle hemen başlatılır; özellikle Whipple/Frey/Total Pankreatektomi sonrası yeni veya derinleşen Tip 3c diyabet için endokrinoloji ile taburculuk insülin/CGM planı yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'chronic-pancreatitis-clinical-pearls',
      title: 'Kronik Pankreatitte 4 Kritik Ameliyathane İncisi (Tip 3c · Ketamin · LAST · TPIAT)',
      badge: 'HPB & Ağrı',
      tone: 'indigo',
      items: [
        '1. “Açlıkta Neden KŞ 42 Oldu?” = Glukagon Yokluğu (Tip 3c DM): Kronik pankreatit hastasında α-hücreleri de yok olduğundan hipoglisemide karaciğerden glikoz salınamaz — genel anestezi altında geç uyanma veya açıklanamayan taşikardi/terlemede İLK İŞ kan şekerine bak!',
        '2. Yüksek Doz Fentanil Flasteri + Isıtıcı Battaniye = İntraop/PACU Apne: Hastanın bazal Fentanil flasterini ameliyat sabahı çıkarma ama üzerine kesinlikle sıcak hava battaniyesi koyma — cilt ısısı artınca flasterden masif Fentanil boşalır!',
        '3. Hipoalbüminemi + TEA = Düşük LAST Eşiği: Albümin 2,2 g/dL olan kaşektik kronik pankreatit hastasında standart epidural Bupivakain/Ropivakain dozları serbest fraksiyon artışı nedeniyle nöbet/kardiyotoksisite (LAST) eşiğini düşürür — konsantrasyonu/dozu %20–30 azalt!',
        '4. Karaciğer Normal Ama Gastrik Varis Var = Sinistral Portal Hipertansiyon: Splenik ven trombozu siroz olmadan izole gastrik fundal varis oluşturur — preoperatif BT’de splenik veni kontrol etmeden kör NG/TEE yerleştirme!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Maskeli Derin Tip 3c Hipoglisemi veya Hipoalbüminemik LAST / Kontrolsüz Opioid Yoksunluğu',
    subtitle: 'Glukagon eksikliğinde refrakter hipoglisemi kurtarma ve düşük albüminde lokal anestezik toksisitesi yönetimi',
    triggers: [
      'Tip 3c diyabette NPO açlığı veya küçük bir insülin bolusu sonrası KŞ < 50–60 mg/dL (anestezi altında tamamen sessiz!)',
      'Hipoalbüminemik hastada yüksek doz epidural/blok lokal anesteziği (LAST) veya Fentanil flasteri çıkarılmasıyla akut yoksunluk/ağrı fırtınası',
    ],
    recognition: [
      'MASKELİ HİPOGLİSEMİ: Açıklanamayan taşikardi/terleme, ani EKG değişikliği, uyanmada gecikme/nöbet veya rutin saatlik kan gazında KŞ < 70 mg/dL.',
      'LAST: Epidural/blok sonrası metalik tat, kulak çınlaması, ajitasyon/nöbet veya ani geniş QRS/bradikardi/kardiyak arrest.',
    ],
    immediateSteps: [
      '1. DERİN TİP 3c HİPOGLİSEMİDE (KŞ < 70 mg/dL): Tüm insülin infüzyonlarını DERHAL kes; alkolik hastada önce/eş zamanlı IV Tiamin 100 mg, ardından %20 Dekstroz 100–125 mL (veya %50 Dekstroz 50 mL = 25 g) IV bolus uygula; 15 dk sonra KŞ tekrarla ve sürekli %5–10 Dekstroz infüzyonuyla KŞ 110–180 mg/dL aralığında tut!',
      '2. LAST ŞÜPHESİNDE: Lokal anestezik enjeksiyonunu/epidural infüzyonu DERHAL durdur, %100 O₂ + hava yolu sağla, nöbeti Midazolamla durdur (Propofol büyük bolus ✕!) ve derhal %20 İntralipid 1,5 mL/kg IV bolus → 0,25 mL/kg/dk infüzyon başlat!',
      '3. AKUT OPİOİD YOKSUNLUĞU / DİRENÇLİ AĞRIDA: Bazal opioid açığını titre IV Fentanil/Hidromorfonla yerine koy, düşük doz IV Ketamin (0,25–0,5 mg/kg bolus → 0,15–0,25 mg/kg/saat) ve Deksmedetomidin ekleyip TEA kateterini kontrol et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-hypoglycemia',
    portalEmergencyLabel: 'İntraoperatif Hipoglisemi Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Tip 3c (“brittle”) diyabet tarandı: konservatif sabah insülini, 1–2 saatlik KŞ ölçümü (hedef 110–180 mg/dL) ve hazır IV Dekstroz + IV Tiamin doğrulandı',
    'Kronik bazal opioidler (ve ısıtıcıdan korunan Fentanil flasteri!) sürdürüldü; T6–T9 TEA + düşük doz IV Ketamin + IV Lidokain/Deksmedetomidin planlandı',
    'PT/INR (K vitamini koagülopatisi — TEA öncesi!), serum albümin (düşük LAST ve indüksiyon dozu!), K⁺, Mg²⁺ ve PO₄³⁻ (refeeding!) kontrol edildi',
    'Batın BT’de splenik ven trombozu/gastrik varis (kör NG/TEE ✕!), psödokist/duodenal darlık (modifiye RSI!) ve psödoanevrizma dışlandı',
    'Alkol çekilmesi profilaksisi (Tiamin + CIWA-Ar), KOAH/KAH değerlendirmesi, ERAS hedefe yönelik sıvı ve osteoporoz pozisyon koruması sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Akut Pankreatit (WATERFALL Sıvı · Hipertrigliseridemi/Propofol ✕ · ARDS & ACS)',
      href: '#arac=comorbidities&sub=acute-pancreatitis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Diyabetes Mellitus (Perioperatif Glisemik Hedefler & Tip 1/2 vs Tip 3c Farkı)',
      href: '#arac=comorbidities&sub=diabetes-mellitus',
      badge: 'Endokrin',
    },
    {
      label: 'Ağır Malnütrisyon & Yeme Bozuklukları (Hipoalbüminemi · Refeeding & LAST Koruması)',
      href: '#arac=comorbidities&sub=malnutrition-and-eating-disorders',
      badge: 'Özel Pop.',
    },
    {
      label: 'Alkol İlişkili Karaciğer Hastalığı (Tiamin · Alkol Çekilmesi & Delirium Tremens)',
      href: '#arac=comorbidities&sub=alcohol-associated-liver-disease',
      badge: 'Hepatobilier',
    },
    {
      label: 'Siroz & Portal Hipertansiyon (Varis Koruması & Rebalanced Hemostaz)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Kolelitiazis & Tıkanma Sarılığı (Kronik Pankreatitte Biliyer Darlık & K Vitamini)',
      href: '#arac=comorbidities&sub=cholelithiasis',
      badge: 'Hepatobilier',
    },
    {
      label: 'İntraoperatif Hipoglisemi Acil Protokolü (Tip 3c Glukagon Eksikliği Kurtarma)',
      href: '#arac=emergencies&sub=intraop-hypoglycemia',
      badge: 'Acil',
    },
    {
      label: 'Lokal Anestezik Sistemik Toksisitesi — LAST Acil Protokolü (Hipoalbüminemi Riski!)',
      href: '#arac=emergencies&sub=last',
      badge: 'Acil',
    },
    {
      label: 'Ketamin Protokolü (Kronik Opioid Toleransı & Hiperaljezide NMDA Blokajı)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
    {
      label: 'Lidokain Protokolü (TEA Yoksa Opioid-Tasarruflu IV İnfüzyon & LAST Limitleri)',
      href: '#tedavi=lidocaine',
      badge: 'İlaç',
    },
    {
      label: 'Deksmedetomidin Protokolü (Opioid Toleransı & Alkol Çekilmesi Multimodal Desteği)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Löhr JM, Dominguez-Munoz E, Rosendahl J, et al; HaPanEU/UEG Working Group. United European Gastroenterology evidence-based guidelines for the diagnosis and therapy of chronic pancreatitis. United European Gastroenterol J. 2017;5(2):153–199 & Gardner TB et al. ACG Clinical Guideline: Chronic Pancreatitis. Am J Gastroenterol. 2020;115(3):322–339.',
      type: 'guideline',
      note: 'Tip 3c pankreatojenik diyabet, ekzokrin yetmezlik (yağda eriyen vitaminler/PERT), ağrı yönetimi (opioid toleransı/çölyak blok) ve cerrahi drenaj/rezeksiyon ilkeleri.',
    },
    {
      citation:
        'Melloul E, Lassen K, Roulin D, et al. Guidelines for Perioperative Care for Pancreatoduodenectomy: Enhanced Recovery After Surgery (ERAS) Recommendations 2019. World J Surg. 2020;44(7):2056–2084 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Chronic Pancreatitis.',
      type: 'textbook',
      note: 'T6–T9 torakal epidural, düşük doz Ketamin/IV Lidokain multimodal analjezi, hedefe yönelik sıvı dengesi, hipoalbüminemi/LAST ve sinistral portal hipertansiyon yönetimi.',
    },
  ],
};
