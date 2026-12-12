import { ComorbidityDefinition } from '../../types/comorbidities';

export const coarctationOfTheAorta: ComorbidityDefinition = {
  id: 'coarctation-of-the-aorta',
  name: 'Aort Koarktasyonu (CoA)',
  englishName: 'Coarctation of the Aorta (CoA) — Perioperative Pre/Post-Coarctation Perfusion, Hypertension & Spinal Cord Protection',
  shortCode: 'CoA',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  aliases: [
    'CoA',
    'Aort Koarktasyonu',
    'Coarctation of the Aorta',
    'Aortic Coarctation',
    'Radyofemoral Gecikme',
    'Biküspit Aort',
    'Berry Anevrizması',
    'Turner Sendromu',
    'Subklavyen Flep',
    'Post-Koarktektomi',
    'Kot Çentiklenmesi',
    'ACHD',
    'Konjenital Kalp Hastalığı',
  ],
  tags: [
    { label: 'Arteriyel Hat: SAĞ KOL (Pre-CoA!)', tone: 'rose' },
    { label: 'Üst: Berry Anevrizma · Alt: Spinal/Renal', tone: 'amber' },
    { label: '%50–85 Biküspit Aort Kapağı', tone: 'indigo' },
    { label: 'Üst–Alt SKB Farkı ≥ 20 mmHg = Ciddi', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Textbook & ACHD Kılavuzları · ESC ACHD 2020 · AHA/ACC ACHD 2018 · ESC 2022/2023 · Stoelting’s 8. Baskı',
  summary:
    'Aort koarktasyonu (CoA), inen torasik aortanın tipik olarak sol subklavyen arterin hemen distalinde daralmasıdır ve erişkinde hem onarılmamış hem de çocuklukta onarılmış (persistan hipertansiyon, re-koarktasyon, anevrizma) formlarıyla karşımıza çıkar. Anestezi yönetimi iki zıt risk arasındaki dar dengede yürür: proksimalde kronik hipertansiyon + %5–10 Willis poligonu Berry anevrizması nedeniyle ani KB sıçraması (intrakraniyal kanama / aort diseksiyonu riski!), distalde ise agresif hipotansiyonun yol açabileceği böbrek ve medulla spinalis iskemisi! Ayrıca %50–85 oranında eşlik eden biküspit aort kapağı/aortopati ve sağ koldan basınç ölçüm kuralı hayatidir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) TANSİYON VE ARTERİYEL HAT İÇİN SOL KOLU KULLANMA — sol subklavyen arter darlık bölgesinde olabilir veya çocuklukta Subklavyen Flep (Waldhausen) onarımı yapılmışsa sol kolda basınç YALANCI DÜŞÜK ölçülür → DAİMA SAĞ KOLU (pre-koarktasyon) KULLAN! 2) LARİNGOSKOPİ/AĞRI KAYNAKLI ANİ HİPERTANSİYON PİKİNE İZİN VERME (Willis poligonu Berry anevrizması rüptürü & çıkan aort diseksiyonu riski!)! 3) ÖTE YANDAN CİDDİ KOARKTASYONDA AGRESİF HİPOTANSİYON / TEK-DOZ YÜKSEK SPİNALDEN KAÇIN — darlığın distalindeki böbrek ve MEDULLA SPİNALİS perfüzyonunu çökertir! 4) Genişlemiş interkostal kollateraller nedeniyle torasik nöraksiyel/paravertebral girişimde kanama riskini unutma!',
  },
  cockpitHighlights: [
    {
      label: 'Tansiyon & Arteriyel Hat Kuralı',
      value: 'SAĞ KOL (Pre-CoA) ± Alt Ekstremite',
      detail: 'Sol kol darlık/subklavyen flep nedeniyle yanıltıcı olabilir; ciddi CoA’da distal perfüzyon için bacak NIBP/femoral ekle',
      tone: 'rose',
    },
    {
      label: 'Çift Yönlü KB Hedefi',
      value: 'Bazal Sağ Kol KB’nin ±%10–15’i',
      detail: 'Hipertansiyon piki = Berry anevrizma/diseksiyon · Derin hipotansiyon = Spinal kord / böbrek iskemisi!',
      tone: 'amber',
    },
    {
      label: 'Ciddi CoA / Re-CoA Eşiği (ESC ACHD)',
      value: 'Üst–Alt SKB Farkı ≥ 20 mmHg',
      detail: 'Hipertansiyon + ≥ 20 mmHg kol–bacak gradyenti (veya BT/MR’da ≥ %50 darlık) müdahale (stent/cerrahi) endikasyonudur',
      tone: 'sky',
    },
    {
      label: 'Zorunlu Eşlikçi Taraması',
      value: '%50–85 Biküspit Aort · %5–10 Berry · Turner',
      detail: 'Aort stenozu/yetmezliği, çıkan aort anevrizması, erken KAH ve Turner’da zor havayolu mutlaka taranmalıdır!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'İki Ayrı Basınç Bölgesi (Pre- vs Post-Koarktasyon): Darlık tipik olarak sol subklavyen arterin hemen distalindedir. Üst vücutta (beyin, kollar, sol ventrikül) yüksek basınç ve konsantrik LV hipertrofisi (LVH) gelişirken; alt vücutta (böbrekler, mezenter, medulla spinalis, alt ekstremiteler) azalmış pulsatil akım ve radyofemoral gecikme görülür.',
    'Sadece Mekanik Bir Darlık Değil — Yaygın Bir Arteriyopatidir!: Çocuklukta “tamamen başarılı” onarım yapılmış erişkinlerde bile bozulmuş aortik elastisite, baroreseptör yeniden ayarlanması ve RAAS aktivasyonu nedeniyle %30–60 oranında persistan/egzersiz hipertansiyonu, erken koroner arter hastalığı (KAH), çıkan aort dilatasyonu ve Willis poligonu Berry anevrizması (%5–10) riski ömür boyu sürer.',
    'Biküspit Aort Kapağı (%50–85) & Zengin Kollateral Dolaşım: CoA hastalarının büyük çoğunluğunda biküspit aort kapağı (zamanla AS/AY gelişimi) bulunur. Uzun süreli ciddi darlıkta internal mammar ve interkostal arterler belirgin genişler (akciğer grafisinde “kot çentiklenmesi” — rib notching), bu da göğüs duvarı/toraks cerrahisinde ve torasik bloklarda beklenmedik yoğun kanamaya yol açabilir.',
    'Onarım Bölgesi Geç Komplikasyonları: Eski cerrahi yama (özellikle Dakron yama) onarımlarında yıllar sonra onarım yerinde anevrizma/psödoanevrizma gelişebilir; endovasküler stent/cerrahi sonrası %10–20 olguda re-koarktasyon (Re-CoA) görülebilir.',
  ],
  severityClassification: {
    title: 'Aort Koarktasyonu / Re-Koarktasyon Şiddet & Risk Sınıflaması (ESC ACHD 2020 · AHA/ACC ACHD 2018)',
    rows: [
      {
        stage: 'Başarılı Onarılmış CoA (Rezidüel Darlık Yok)',
        criteria: 'Üst–alt ekstremite SKB farkı < 10–20 mmHg · BT/MR’da belirgin darlık/anevrizma yok · Normotansif veya kontrollü HT',
        anestheticImplication:
          'Düşük–orta risk; ancak ömür boyu süren Berry anevrizması, biküspit aort kapağı, çıkan aortopati ve erken KAH açısından sağ kol KB kontrolü korunmalıdır.',
      },
      {
        stage: 'Anlamlı Native CoA veya Re-Koarktasyon (Müdahale Eşiği!)',
        criteria:
          'İstirahatte Sağ Kol – Bacak SKB farkı ≥ 20 mmHg · İnvaziv pik-pik gradyent ≥ 20 mmHg · VEYA BT/MR’da diyafram hizasına göre ≥ %50 aortik darlık (kollateraller varsa gradyent yalancı DÜŞÜK ölçülebilir!)',
        anestheticImplication:
          'Yüksek perioperatif risk! Üstte serebral kanama/LV yükü, altta renal/spinal kord iskemisi riski → elektif majör cerrahi öncesi ACHD/stent değerlendirmesi ve çift bölge basınç takibi şarttır.',
      },
      {
        stage: 'Komplike CoA (Eşlik Eden Ciddi AS/AY · Çıkan/İnen Aort Anevrizması · Kontrolsüz HT)',
        criteria: 'Biküspit kapağa bağlı ciddi AS/AY, aort çapı > 45–50 mm, onarım yerinde psödoanevrizma veya şiddetli HT (> 180/110 mmHg)',
        anestheticImplication:
          'En yüksek aort diseksiyonu ve rüptür riski! Elektif non-kardiyak cerrahi kesinlikle ertelenip önce Kalp/Aort Takımı değerlendirmesi yapılmalıdır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Tansiyon & Arteriyel Hat İçin DAİMA SAĞ KOLU Kullan (Sol Kol Yalancı Düşük Ölçebilir!)',
      content:
        'Sol subklavyen arter darlık segmentine dahil olabilir veya çocuklukta Subklavyen Flep (Waldhausen) onarımı yapılmışsa sol kolda arteriyel basınç gerçek santral/serebral basıncı yansıtmaz! Sağ kol (pre-koarktasyon) santral/serebral basıncı gösterir; ciddi CoA’da distal organ/spinal perfüzyonu izlemek için alt ekstremite (bacak NIBP veya femoral hat) eklenir.',
    },
    {
      number: 2,
      title: 'İki Uçtan da Kaçın: Hipertansiyon Piki = Berry Anevrizması / Diseksiyon · Derin Hipotansiyon = Spinal & Renal İskemi!',
      content:
        'Entübasyon, cerrahi insizyon ve ekstübasyonda ani hipertansiyon sıçramalarını (derin analjezi, IV Lidokain, Esmolol/Nikardipin) mutlaka engelle. Buna karşılık ciddi onarılmamış CoA’da proksimal tansiyonu agresif düşürmek (ör. OAB < 65–70 mmHg veya bazalin > %20 altı) darlığın distalinde böbrek ve medulla spinalis iskemisine yol açar!',
    },
    {
      number: 3,
      title: 'Biküspit Aort Kapağını (%50–85) & Çıkan Aort Çapını Mutlaka TTE’de Gör!',
      content:
        'CoA’lı hastaların büyük çoğunluğunda biküspit aort kapağı vardır; eşlik eden Aort Stenozu (AS) veya Aort Yetmezliği (AY) varsa anestezi hemodinamik hedeflerini (hız/SVR/ön yük) eşlik eden kapak lezyonuna göre uyarla.',
    },
    {
      number: 4,
      title: 'Ciddi Onarılmamış CoA’da Tek-Doz Yüksek Spinalden ve Torasik Kollateral Kanamasından Kaçın',
      content:
        'Ani sempatik blok darlığın distalindeki perfüzyon basıncını hızla düşürerek böbrek/spinal kord iskemisi yaratabilir (ve eşlik eden ciddi AS varsa kollaps yapar!). Ayrıca genişlemiş interkostal/epidural venöz kollateraller nedeniyle torasik epidural/paravertebral girişimde kanama riski yüksektir.',
    },
    {
      number: 5,
      title: 'Genç Kadın CoA Hastasında Turner Sendromunu (Zor Havayolu + Aort Diseksiyonu!) Sorgula',
      content:
        'Turner sendromlu hastalarda kısa/yele boyun, mikrognati ve yüksek damak nedeniyle zor havayolu hazırlığı şarttır; ayrıca görece küçük aort çaplarında bile (ASI > 2,0–2,5 cm/m²) yüksek aort diseksiyonu riski bulunur!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Proksimal Kan Basıncı (Sağ Kol — 1. Öncelik!)',
      direction: 'avoid_swing',
      target: 'Bazalin ±%10–15’i (Hipertansiyon pikini ve > %20 ani düşüşü önle!)',
      rationale:
        'Hipertansiyon piki Willis poligonu Berry anevrizmasını/çıkan aortu yırtabilir; aşırı düşüş ise darlığın distalindeki böbrek ve medulla spinalisi iskemik bırakır.',
    },
    {
      parameter: 'Distal Perfüzyon Basıncı (Ciddi CoA / Kros-Klemp)',
      direction: 'up',
      target: 'Distal OAB ≥ 50–60 mmHg (Saatlik idrar çıkışı ≥ 0,5 mL/kg/saat)',
      rationale:
        'Darlık distalindeki medulla spinalis, böbrekler ve mezenterik dolaşımın korunması için yeterli trans-koarktasyon gradiyenti şarttır.',
    },
    {
      parameter: 'Kalp Hızı & dP/dt (Aort Duvar Stresi)',
      direction: 'down',
      target: '60 – 75 atım/dk (Aortopati/anevrizmada β-blokerle dP/dt’yi düşük tut)',
      rationale:
        'Taşikardi ve yüksek ejeksiyon hızı (dP/dt) aort duvar gerilimini, diseksiyon riskini ve LVH miyokard O₂ tüketimini artırır (eşlik eden ciddi AY varsa bradikardiden kaçın!).',
    },
    {
      parameter: 'Ön Yük (Preload)',
      direction: 'stable',
      target: 'Övolemi (LVH varsa hipovolemiyi önle; aşırı sıvı yükünden kaçın)',
      rationale:
        'Konsantrik LV hipertrofisi diyastolik doluş için yeterli ön yük ister; aşırı sıvı ise hipertansiyonu ağırlaştırır.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'β-Blokerler (Aortopati / Hipertansiyon / LVH Kontrolü)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI MUTLAKA DEVAM',
        timing: 'Sabah az su ile ver (kesme!)',
        rationale:
          'Aort duvar stresini (dP/dt), perioperatif hipertansif pikleri ve rebound taşikardiyi baskılayan temel kalkandır.',
      },
      {
        drugClass: 'ACE İnhibitörleri / ARB’ler (Persistan Hipertansiyon)',
        action: 'individualize',
        actionLabel: 'HİPOTANSİYON RİSKİNE GÖRE (ESC 2022 / AHA 2024)',
        timing: 'Ciddi onarılmamış CoA’da indüksiyon hipotansiyonu distal/renal perfüzyonu bozabileceğinden majör cerrahi sabahı atlanması (veya bireyselleştirilmesi) değerlendirilir',
        rationale: 'Kontrolsüz refrakter indüksiyon hipotansiyonu darlık distalinde ABH ve spinal iskemi riskini artırır.',
      },
      {
        drugClass: 'İnfektif Endokardit Profilaksisi (ESC 2023)',
        action: 'individualize',
        actionLabel: 'SADECE STENT/GREFT İLK 6 AY, ÖNCEKİ İE VEYA PROTEZ KAPAKTA',
        timing: 'İzole doğal veya > 6 ay önce rezidüelsiz onarılmış CoA’da rutin İE profilaksisi ÖNERİLMEZ; ancak kaplı stent/greft sonrası ilk 6 ay, geçirilmiş İE/endarterit veya eşlik eden protez aort kapağı varsa yüksek riskli dental işlemlerde ZORUNLUDUR',
        rationale: 'ESC 2023 İE kılavuzuna göre yüksek riskli alt gruplar hedeflenir.',
      },
    ],
    avoid: [
      {
        agent: 'Tek-Doz Yüksek Spinal Anestezi (Ciddi Onarılmamış CoA / Eşlik Eden AS’de)',
        detail:
          'Ani sempatik blok ve SVR düşüşü darlığın distalindeki medulla spinalis ve böbrek perfüzyon basıncını kritik eşiğin altına düşürür.',
        alternative: 'Genel anestezi, periferik sinir bloğu veya (rezidüel darlık yoksa!) dikkatle titre edilen epidural.',
      },
      {
        agent: 'Laringoskopi / Cerrahi Stres Sırasında Kontrolsüz Sempatik Pik (Ketamin, Desfluran Hızlı Artış, Yetersiz Analjezi)',
        detail:
          'Ani sistolik KB sıçraması Willis poligonu Berry anevrizmasının rüptürünü (SAK) veya çıkan aort diseksiyonunu tetikleyebilir.',
        alternative: 'Opioid (Fentanil/Remifentanil) + IV Lidokain + Esmolol ile yumuşak entübasyon ve dengeli Sevofluran/TIVA.',
      },
      {
        agent: 'Ciddi CoA’da Sol Koldan / Alt Ekstremiteden Tek Başına Basınç Takibi',
        detail:
          'Sol kol darlık/subklavyen flep nedeniyle, bacak ise koarktasyon distali nedeniyle gerçek serebral/aortik basıncı olduğundan çok DÜŞÜK gösterir → gereksiz vazopressör verilip tehlikeli serebral hipertansiyon yaratılabilir!',
        alternative: 'Her zaman SAĞ KOL (pre-koarktasyon) primer basınç monitörü olmalıdır.',
      },
    ],
    caution: [
      {
        agent: 'Güçlü Vazodilatörler (Sodyum Nitroprussid, Yüksek Doz Nitrogliserin — Ciddi Native CoA’da!)',
        detail:
          'Proksimal basıncı hızla düşürürken darlığın distalindeki perfüzyon basıncını orantısız biçimde çökertip böbrek ve spinal kord iskemisi yapabilir; ayrıca refleks taşikardi dP/dt’yi artırır → kısa etkili β-bloker (Esmolol) veya kontrollü Nikardipin daha güvenlidir.',
      },
      {
        agent: 'Torasik Epidural / Paravertebral Blok (Geniş İnterkostal Kollaterallerde!)',
        detail: 'Ciddi onarılmamış CoA’da belirgin genişlemiş interkostal ve epidural venöz pleksuslar kanama ve hematom riskini artırır.',
      },
    ],
    preferred: [
      {
        agent: 'Hipertansif Pik & dP/dt Kontrolü: Esmolol (1. basamak — hem KB hem HR/dP/dt ↓!) · Labetalol · Nikardipin / Klevidipin',
        detail: 'Serebral anevrizma ve aort duvar stresini hızla kontrol ederken ince titre edilebilir (post-koarktektomi rebound HT’de de altın standarttır!).',
      },
      {
        agent: 'İndüksiyon & İdame: Dengeli Opioid + Titre Propofol/Etomidat + Sevofluran/TIVA + IV Lidokain',
        detail: 'Hem entübasyon hipertansiyonunu hem derin indüksiyon hipotansiyonunu aynı anda önler.',
      },
      {
        agent: 'Hipotansiyon Tedavisi: Kontrollü Sıvı + Fenilefrin / Noradrenalin (bazal sağ kol KB’sini aşmadan titre et!)',
        detail: 'Distal renal/spinal perfüzyonu korurken proksimal hipertansif pik yapmadan hızlı düzelme sağlar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Ciddi Onarılmamış CoA veya Re-Koarktasyon (Sağ Kol–Bacak SKB Farkı ≥ 20 mmHg + Kontrolsüz HT) veya Eşlik Eden Ciddi AS / Çıkan Aort Anevrizması (> 45–50 mm) — Elektif Majör Cerrahi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELE · ÖNCE ACHD / AORT TAKIMI & STENT DEĞERLENDİR',
      detail:
        'ESC ACHD 2020 & AHA/ACC ACHD 2018 (Class I): Anlamlı CoA/Re-CoA’da erişkinlerde endovasküler kaplı stent 1. basamak tedavidir; kontrolsüz hipertansiyon, onarım yeri psödoanevrizması veya ciddi biküspit AS varsa elektif majör cerrahi ertelenmelidir.',
    },
    {
      condition: 'Başarılı Onarılmış CoA (Rezidüel Gradyent < 20 mmHg, Kontrollü KB, Ciddi Kapak/Aort Anevrizması Yok)',
      decision: 'proceed',
      decisionLabel: 'SAĞ KOL KB & AORT KORUMASIYLA İLERLENEBİLİR',
      detail: 'Persistan HT, KAH ve Berry anevrizması bilinciyle elektif cerrahi güvenle yapılabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Mutlaka DÖRT EKSTREMİTE tansiyon ölçümü (en azından Sağ Kol vs Sol Kol vs Bacak SKB farkı!) ve radyofemoral nabız gecikmesi muayenesi yapılmalıdır.',
        'Geçirilmiş onarım tekniği (uçtan-uca anastomoz, Subklavyen Flep — Waldhausen!, Dakron yama, kaplı stent), baş ağrısı/nörolojik öykü (Berry anevrizması!), efor dispnesi/anjina (biküspit AS & erken KAH!) ve kadın hastalarda Turner sendromu bulguları (kısa/yele boyun, mikrognati → zor havayolu!) sorgulanmalıdır.',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE) + (Erişkinde) Güncel Kardiyak BT / MR Anjiyografi: Koarktasyon/re-koarktasyon derecesi, onarım yerinde anevrizma/psödoanevrizma, **biküspit aort kapağı (%50–85) + AS/AY**, **çıkan aort çapı**, LVH ve LVEF.',
        '12-Derivasyonlu EKG: Sol ventrikül hipertrofisi (LVH) / strain ve erken KAH iskemik değişiklikleri.',
        'Böbrek Fonksiyonları (Kreatinin/eGFR — kronik distal renal hipoperfüzyon!) ve Akciğer Grafisi (kot çentiklenmesi = zengin interkostal kollateraller!).',
      ],
      optimizationAndConsults: [
        'Pre-op kan basıncı kontrolü (β-bloker ağırlıklı!) optimize edilir; ciddi CoA, eşlik eden AS/aort anevrizması veya gebelikte CoA varsa multidisipliner ACHD / Aort Takımı konsültasyonu alınır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel Anestezi: Entübasyon hipertansiyonunu baskılayan opioid-zengin dengeli indüksiyon (IV Lidokain + Esmolol hazır) ve normotermi. Turner sendromu varsa video laringoskop / zor havayolu arabası hazır bulundurulur.',
        'Rejyonal Anestezi: Periferik sinir blokları güvenlidir. Ciddi onarılmamış CoA’da tek-doz yüksek spinalden ve (interkostal kollateraller nedeniyle) torasik epidural/paravertebral girişimden kaçınılır.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (V5 ST takibi — LVH & erken KAH!) + SAĞ KOLDAN NIBP / Pre-indüksiyon Sağ Radiyal İnvaziv Arteriyel Kateter (ciddi CoA veya majör cerrahide!).',
        'Ciddi onarılmamış CoA veya majör kanama/sıvı şiftli cerrahide distal perfüzyonu doğrulamak için alt ekstremite (bacak NIBP veya femoral hat) ve saatlik idrar çıkışı (Foley) takibi eklenir.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi Esmolol / Nikardipin ve Fenilefrin / Noradrenalin hazır olmalıdır.',
        'Sağ kol KB’si bazalin ±%10–15 bandında, HR 60–75/dk, normokapni ve övolemi korunur.',
      ],
      ventilationFluidPosition: [
        'Normokapni korunur (hiperkapni sempatik hipertansiyon ve serebral vazodilatasyon yapar — Berry anevrizması riski!).',
        'Distal böbrek ve spinal kord perfüzyonunu korumak için hipovolemiden ve uzun süreli hipotansiyondan kaçınılır.',
      ],
      emergenceAndExtubation: [
        'Ekstübasyon dönemi hipertansiyon pikinin (Berry anevrizması rüptürü / aort duvar stresi!) en sık görüldüğü andır — etkin analjezi, normotermi ve gerekirse IV Esmolol / Labetalol ile pürüzsüz, hipertansiyonsuz ekstübasyon şarttır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Ciddi CoA, aortopati veya koarktasyon cerrahisi geçiren hastalar post-op 24–48 saat HDU/YBÜ’de sağ kol KB, saatlik idrar çıkışı ve alt ekstremite motor muayenesi (spinal kord kontrolü!) açısından izlenmelidir.',
      ],
      analgesiaStrategy: [
        'Ağrıya bağlı sempatik hipertansiyonu önleyen etkin multimodal analjezi (rejiyonal blok + parasetamol + titre opioid); böbrek perfüzyonu hassas ciddi CoA hastalarında NSAİİ’lerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Kronik β-bloker ve antihipertansifler post-op erken dönemde yeniden başlatılır; koarktasyon onarımı yapılan vakalarda ilk 24–72 saatte rebound hipertansiyon ve karın ağrısı (Post-Koarktektomi Sendromu!) yakından izlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'coa-post-coarctectomy-turner-and-pregnancy',
      title: 'Post-Koarktektomi Sendromu, Turner Sendromu & Gebelikte CoA Uyarısı',
      badge: 'Yüksek Verimli Klinik İnciler',
      tone: 'indigo',
      items: [
        'Post-Koarktektomi Rebound Hipertansiyon & Mezenterik Arterit: CoA cerrahi onarımı (veya stentlemesi) sonrası ilk 24–72 saatte baroreseptör yeniden ayarlanması, katekolamin artışı (ilk 24 saat) ve RAAS aktivasyonu (2–5. gün) ile şiddetli paradoksal hipertansiyon gelişebilir; tedavi edilmezse mezenterik arterit (şiddetli karın ağrısı, ileus, bağırsak nekrozu!) doğurur → 1. basamak Esmolol / Labetalol (± ACEi) ile agresif KB kontrolü şarttır.',
        'Turner Sendromu (45,X): Kadın CoA hastalarında sıktır — kısa/yele boyun, mikrognati ve yüksek damak nedeniyle ZOR HAVAYOLU hazırlığı + küçük vücut yüzey alanına bağlı yüksek aort diseksiyonu riski (aort çapı vücut yüzey alanına indekslenerek değerlendirilir!).',
        'Gebelikte Aort Koarktasyonu: Onarılmamış ciddi CoA veya rezidüel darlık/aort anevrizması olan gebede gebelik hipertansiyonu, preeklampsi ve 3. trimester/doğumda ölümcül AORT DİSEKSİYONU riski çok yüksektir; doğumda Valsalva/hipertansif pikleri önlemek için yavaş titre epidural analjezi ve yardımcı 2. evre (veya aort anevrizmasında sezaryen) planlanır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Aort Koarktasyonunda Akut Hipertansif Kriz (Berry Anevrizması / Diseksiyon) & Distal Hipoperfüzyon Yönetimi',
    subtitle: 'Sağ kolda ani şiddetli hipertansiyon (> 180/110 mmHg) VEYA ciddi CoA’da distal oligüri / laktat artışı / şok',
    triggers: [
      'Laringoskopi, ağrı, yüzeyel anestezi, ekstübasyon veya aortik klemp/koarktasyon onarımı sonrası rebound hipertansiyon',
      'Derin indüksiyon hipotansiyonu, kanama, yüksek spinal veya agresif vazodilatör sonrası distal/spinal hipoperfüzyon',
    ],
    recognition: [
      'Hipertansif Kriz: Sağ kolda ani SKB > 180 mmHg + taşikardi, ST değişikliği; uyanık hastada ani gök gürültüsü baş ağrısı (Berry anevrizma/SAK!) veya sırta vuran yırtıcı göğüs ağrısı (aort diseksiyonu!).',
      'Distal Hipoperfüzyon: Sağ kol basıncının bazalin > %25–30 altına inmesi, bacak basıncının alınamaması, ani oligüri/anüri ve progresif metabolik laktik asidoz.',
    ],
    immediateSteps: [
      '1. HİPERTANSİF KRİZDE ÖNCE dP/dt VE HR’Yİ DÜŞÜR (β-BLOKER 1. BASAMAK!): Anestezi/analjeziyi derinleştir, derhal IV Esmolol (0,5 mg/kg bolus + 50–200 mcg/kg/dk infüzyon) veya Labetalol (10–20 mg IV) başlat; yetersizse kısa etkili IV Nikardipin (5–15 mg/saat) ekle — proksimal SKB’yi kontrollü olarak bazale indir (ama aşırı düşürme!).',
      '2. AORT DİSEKSİYONU / BERRY ANEVRİZMASI ŞÜPHESİ: HR < 60–65/dk ve SKB 100–120 mmHg hedefle, acil TEE (inen/çıkan aort!) veya acil BT anjiyografi + Kalp/Beyin Cerrahisi çağır.',
      '3. DİSTAL HİPOPERFÜZYONDA (SPİNAL / RENAL RİSK!): Vazodilatörleri kapat, anestezi derinliğini azalt, kontrollü IV sıvı + Fenilefrin/Noradrenalin ile SAĞ KOL OAB’sini hastanın bazal değerine geri yükselt (distal OAB ≥ 50–60 mmHg ve idrar çıkışı sağlanana dek!).',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Hipotansiyon & Hemodinamik Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Dört ekstremite tansiyonu (Sağ Kol vs Sol Kol vs Bacak SKB farkı ≥ 20 mmHg?) ve radyofemoral gecikme muayenesi kaydedildi.',
    'Pre-op TTE / BT-MR görüldü: CoA/Re-CoA şiddeti, biküspit aort kapağı (%50–85 — AS/AY?), çıkan aort çapı, onarım yeri anevrizması ve LVH.',
    'Geçirilmiş onarım tekniği (Subklavyen Flep / Dakron yama / stent), Turner sendromu (zor havayolu!) ve Berry anevrizması öyküsü sorgulandı.',
    'Primer tansiyon ve (gerekiyorsa) invaziv arteriyel hat SAĞ KOLA (pre-koarktasyon!) planlandı; ciddi CoA’da distal/bacak takibi eklendi.',
    'Entübasyon/ekstübasyon hipertansif piklerini önlemek için Esmolol / Labetalol / Nikardipin; distal perfüzyon için vazopressör hazır.',
    'Ciddi onarılmamış CoA’da tek-doz yüksek spinal ve torasik kollateral kanama riski dışlandı; post-op KB, idrar çıkışı ve motor muayene planlandı.',
  ],
  contextualLinks: [
    { label: 'Esmolol Protokolü (dP/dt & Rebound HT)', href: '#tedavi=esmolol', badge: 'İlaç' },
    { label: 'Nikardipin Protokolü (Hipertansif Kriz)', href: '#tedavi=nicardipine', badge: 'İlaç' },
    { label: 'Aort Stenozu (%50–85 Biküspit Kapak!)', href: '#arac=comorbidities&sub=aortic-stenosis', badge: 'Komorbidite' },
    { label: 'Aort Yetmezliği (Biküspit Aortopati)', href: '#arac=comorbidities&sub=aortic-regurgitation', badge: 'Komorbidite' },
    { label: 'Hipertansiyon (Perioperatif KB Yönetimi)', href: '#arac=comorbidities&sub=hypertension', badge: 'Komorbidite' },
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Baumgartner H, De Backer J, Babu-Narayan SV, et al. 2020 ESC Guidelines for the management of adult congenital heart disease (ACHD). Eur Heart J. 2021;42(6):563–645.',
      note: 'CoA/Re-CoA müdahale eşikleri (≥ 20 mmHg üst–alt SKB farkı veya ≥ %50 darlık), biküspit aort kapağı/aortopati taraması ve gebelikte CoA yönetimi.',
    },
    {
      type: 'guideline',
      citation:
        'Stout KK, Daniels CJ, Aboulhosn JA, et al. 2018 AHA/ACC Guideline for the Management of Adults With Congenital Heart Disease. Circulation. 2019;139(14):e698–e800.',
      note: 'Onarılmış CoA’da ömür boyu hipertansiyon, onarım yeri anevrizması, intrakraniyal Berry anevrizması ve Turner sendromu izlemi.',
    },
    {
      type: 'guideline',
      citation:
        'Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC Guidelines for the management of endocarditis & Halvorsen S, et al. 2022 ESC Non-Cardiac Surgery Guidelines. Eur Heart J.',
      note: 'Doğal/rezidüelsiz onarılmış CoA’da rutin İE profilaksisinin gerekmemesi; kaplı stent/greft ilk 6 ay ve protez aort kapağında Class I profilaksi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Congenital Heart Disease (Coarctation of the Aorta) & Kaplan JA. Kaplan’s Cardiac Anesthesia, 8th Edition. Elsevier; 2023.',
      note: 'Sağ kol (pre-koarktasyon) arteriyel hat kuralı, Subklavyen Flep yanılgısı, spinal kord koruması, interkostal kollateraller ve post-koarktektomi sendromu.',
    },
  ],
};
