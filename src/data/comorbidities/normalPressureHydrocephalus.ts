import { ComorbidityDefinition } from '../../types/comorbidities';

export const normalPressureHydrocephalus: ComorbidityDefinition = {
  id: 'normal-pressure-hydrocephalus',
  name: 'Normal Basınçlı Hidrosefali — NPH (Hakim-Adams Sendromu)',
  englishName:
    'Normal Pressure Hydrocephalus (NPH / Hakim-Adams Syndrome) — Geriatric Postoperative Delirium Prevention, Neuraxial Safety vs LP Shunt & Overdrainage Subdural Hematoma Trap, Programmable Magnetic Shunt (MRI/ICD Magnet) & Laparoscopic VP/VA/VPl Shunt Precautions',
  shortCode: 'Normal Basınçlı Hidrosefali',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: false,
  aliases: [
    'Normal Basınçlı Hidrosefali',
    'Normal Pressure Hydrocephalus',
    'NPH',
    'iNPH',
    'Hakim-Adams Sendromu',
    'Hakim Triadı',
    'Ventriküloperitoneal Şant',
    'VP Şant',
    'Programlanabilir Manyetik Şant',
    'Geriatrik Hidrosefali',
  ],
  tags: [
    { label: 'Yüksek Deliryum Riski (%30–50+): Benzodiazepin · Antikolinerjik · Meperidin · Burst Suppression ✕!', tone: 'rose' },
    { label: 'Şantsız NPH’de Spinal Güvenli! — Ama LP Şant & Gizli Subdural Hematomu (%5–15!) Mutlaka Dışla!', tone: 'amber' },
    { label: 'Programlanabilir Manyetik Şant (MRG / ICD Mıknatısı Ayarı Bozar!) · Laparoskopide ≤ 10–12 mmHg!', tone: 'indigo' },
    { label: 'MAP ≥ Bazalin %85–90’ı · Kesin Normokapni (PaCO₂ 35–40) · İzotonik Sıvı · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'Stoelting’s 8e · Miller’s 10e · ESAIC 2024 Postoperatif Deliryum · ASA Geriatrik Beyin Sağlığı',
  summary:
    'Normal Basınçlı Hidrosefali (NPH — Hakim-Adams Sendromu), tipik olarak > 65 yaş geriatrik hastalarda görülen, BOS açılış basıncı normal olmasına karşın ventrikülomegali ve klasik üçlüyle (yürüme apraksisi / sık düşme + subkortikal demans + üriner inkontinans) seyreden, tedavi edilebilir demans/yürüme bozukluğu nedenidir. Non-nöroşirürjik cerrahiye (kalça kırığı/ortopedi, üroloji/TURP, laparoskopik batın, katarakt, MRG sedasyonu) gelen şantsız veya BOS şantlı NPH hastasında altı kritik anestezi kuralı beyin sağlığını korur: (1) Düşük kognitif rezerv nedeniyle %30–50+ postoperatif deliryum (POD) riski vardır → benzodiazepin, santral antikolinerjik, Meperidin ve EEG burst suppression’dan kesinlikle kaçınılır; (2) Şantsız NPH’de kitle/herniasyon riski olmadığından spinal/epidural anestezi güvenlidir (yaşlı ortopedide deliryumu azaltır!) — ancak Lumboperitoneal (LP) şantta lomber ponksiyon yapılmaz ve şant aşırı drenajına bağlı %5–15 gizli kronik subdural hematom (SDH!) yeni semptomda mutlaka BT ile dışlanır; (3) Programlanabilir manyetik valfli şantların basınç ayarı MRG veya ICD mıknatısıyla bozulabilir → işlem sonrası Beyin Cerrahisi kontrolü şarttır; (4) Laparoskopik cerrahide VP/LP şant drenajı için insuflasyon basıncı ≤ 10–12 mmHg tutulur, VA şantta SVK J-teline ve VPl şantta PEEP/hidrotoraksa dikkat edilir; (5) Yaşlı beyinde MAP ≥ bazalin %85–90’ı, kesin normokapni (PaCO₂ 35–40) ve izotonik sıvılar (%5 Dekstroz ✕!) esastır; (6) Sık düşme (SDH/servikal travma) ve üriner inkontinans kaynaklı gizli İYE taranır.',
  redFlagBanner: {
    title: 'NORMAL BASINÇLI HİDROSEFALİ (NPH) 5 MUTLAK ANESTEZİ TUZAĞI — POST-OP DELİRYUM, ŞANT AŞIRI DRENAJI SUBDURAL HEMATOMU, PROGRAMLANABİLİR MANYETİK VALF, LP ŞANT VE LAPAROSKOPİ',
    message:
      '1) POSTOPERATİF DELİRYUM RİSKİ %30–50+! BENZODİAZEPİN (MİDAZOLAM), SANTRAL ANTİKOLİNERJİK (ATROPİN / SKOPOLAMİN / DİFENHİDRAMİN), MEPERİDİN VE AŞIRI DERİN ANESTEZİDEN (BIS < 40 / BURST SUPPRESSION!) KESİNLİKLE KAÇIN! 2) ŞANTSIZ NPH’DE SPİNAL ANESTEZİ GÜVENLİDİR — ANCAK İKİ KIRMIZI BAYRAKTA ASLA YAPMA: (A) LUMBOPERİTONEAL (LP) ŞANT (KATETER HASARI + BLOĞUN PERİTONA KAÇMASI!) VE (B) ŞANT AŞIRI DRENAJINA / DÜŞMEYE BAĞLI GİZLİ KRONİK SUBDURAL HEMATOM (YENİ BAŞ AĞRISI / UYKUYA MEYİL / FOKAL DEFİSİTTE ÖNCE BEYİN BT!). 3) PROGRAMLANABİLİR MANYETİK VALFLİ ŞANT (CODMAN-HAKİM / STRATA): MRG SEDASYONU VEYA YAKLAŞTIRILAN ICD MIKNATISI VALF BASINCINI BOZAR — İŞLEM SONRASI BEYİN CERRAHİSİ YENİDEN PROGRAMLAMASI ZORUNLUDUR! 4) LAPAROSKOPİDE VP/LP ŞANT DRENAJI DURABİLİR → EN DÜŞÜK PNÖMOPERİTONYUM (≤ 10–12 mmHg), ŞANT TRASESİNDEN UZAK TROKAR VE VA ŞANTTA SVK J-TEL DOLAŞMA UYARISI! 5) KESİN NORMOKAPNİ (PaCO₂ 35–40), İZOTONİK SIVI (%5 DEKSTROZ ✕), MAP ≥ BAZALİN %85–90’I VE OTURUR (BEACH-CHAIR) POZİSYONDA ŞANT SİFON ETKİSİNE DİKKAT!',
  },
  cockpitHighlights: [
    {
      label: 'Deliryum Koruması (POD)',
      value: 'Midazolam / Antikolinerjik ✕!',
      detail: 'Pre-op 4AT/Mini-Cog bazali! BIS 40–60 (burst suppression ✕), Deksmedetomidin/multimodal analjezi, gözlük/işitme cihazı iadesi!',
      tone: 'rose',
    },
    {
      label: 'Nöroaksiyel & SDH Tuzağı',
      value: 'Spinal Güvenli · LP Şant & SDH ✕',
      detail: 'Şantsız iNPH ve VP şantta spinal güvenlidir! Ama LP şantta kaçın; yeni nörolojik bulguda önce BT ile subdural hematomu dışla!',
      tone: 'amber',
    },
    {
      label: 'Mevcut Şantlar (VP/VA/VPl)',
      value: 'MRG/Mıknatıs Ayarı · Lap ≤ 12',
      detail: 'Programlanabilir manyetik valf MRG/ICD mıknatısıyla sıfırlanabilir! Laparoskopide ≤ 10–12 mmHg; VA şantta SVK J-teli dikkat!',
      tone: 'indigo',
    },
    {
      label: 'Yaşlı Beyin Hedefi',
      value: 'MAP ≥ %85–90 · PaCO₂ 35–40',
      detail: 'Hipotonik %5 Dekstroz ✕! Agresif hiperventilasyon yaşlı beyinde iskemi, hiperkapni KİB artışı yapar; aşırı dik pozisyon sifon yapar!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Hakim-Adams Triadı (“Wet, Wacky, Wobbly”) & Azalmış Serebral Kompliyans: İdiyopatik NPH’de BOS emilim direnci artmış, ventriküller genişlemiş (Evans indeksi > 0,30) ve periventriküler beyaz cevherde kronik gerilme/mikroiskemi gelişmiştir. Ortalama BOS basıncı normal aralığın üst sınırında (10–20 cmH₂O) görünse de kafa içi kompliyans tükenmiştir — bu yüzden hiperkapni, hipertansiyon veya venöz bası küçük hacim artışlarıyla bile hızla KİB sıçraması oluşturur.',
    'Nöroaksiyel Güvenlik vs Şant Aşırı Drenajı (Overdrainage) Subdural Hematomu: Şantsız NPH komünikan hidrosefali olduğundan kitle etkisi veya herniasyon riski yoktur; hatta tanısal 30–50 mL yüksek hacimli LP yürüme ve bilişsel durumu geçici düzeltir. Ancak şant takılmış yaşlı NPH hastalarının %5–15’inde (özellikle antikoagülan/antiplatelet kullananlarda veya sık düşenlerde!) kronik subdural hematom (SDH) veya higroma gelişebilir — tanınmamış SDH’de spinal ponksiyon herniasyon tetikleyebilir!',
    'Programlanabilir Manyetik Şantlar ve Dört Farklı Distal Uç: NPH tedavisinde en sık programlanabilir manyetik valfli VP şantlar kullanılır; MRG alanları veya kalp pili/ICD mıknatısları valf açılış basıncını değiştirebilir (yetersiz drenaj = KİB artışı veya aşırı drenaj = subdural kanama!). Ayrıca distal uç periton (VP), sağ atriyum (VA), plevra (VPl) veya lomber-periton (LP) olabilir — her biri anestezi ve cerrahide farklı risk taşır!',
    'Geriatrik Kırılganlık, Komorbiditeler ve Postoperatif Deliryum (POD): Hastalar çoğunlukla 70–85 yaşındadır; eşlik eden AF (antikoagülanlar!), HT, KAH, diyabet, sık düşme travmaları ve üriner inkontinansa bağlı gizli İYE son derece sıktır. Deliryum tetikleyici ilaçlar (benzodiazepin, antikolinerjik, Meperidin) ve derin anestezi kalıcı bilişsel gerilemeye neden olabilir.',
  ],
  severityClassification: {
    title: 'NPH Klinik Durumu / Şant Statüsüne Göre Non-Nöroşirürjik Cerrahi Triyajı',
    rows: [
      {
        stage: 'Şantsız Stabil İdiyopatik NPH (Kognitif/Yürüme Bozukluğu Stabil · Akut KİBAS / Yeni Travma Yok)',
        criteria:
          'Bilinen NPH (veya yüksek hacimli LP yanıtı değerlendirilmiş), yeni baş ağrısı/kusma veya akut nörolojik kötüleşme yok.',
        anestheticImplication:
          'Elektif cerrahiye alınır. Uygun vakalarda spinal/epidural (deliryumdan korur!) mükemmeldir; genel anestezide BIS 40–60, benzodiazepin/antikolinerjik yasağı, MAP ≥ %85–90 ve PaCO₂ 35–40!',
      },
      {
        stage: 'Fonksiyone Şantlı NPH (VP · LP · VA · VPl veya Programlanabilir Manyetik Valfli Şant)',
        criteria:
          'Şant fonksiyonu stabil, subdural hematom veya şant enfeksiyonu bulgusu yok.',
        anestheticImplication:
          'Şant tipini (VP/LP/VA/VPl) ve manyetik valf modelini kaydet! LP şantta lomber nöroaksiyel ✕; MRG/ICD mıknatısı sonrası Beyin Cerrahisi valf kontrolü; laparoskopide ≤ 10–12 mmHg ve şant trasesinden uzak giriş!',
      },
      {
        stage: 'Şüpheli Şant Disfonksiyonu, Yeni Kafa Travması / Subdural Hematom veya Aktif Şant Enfeksiyonu / İYE',
        criteria:
          'Yeni başlayan şiddetli baş ağrısı, ani uykuya meyil/konfüzyon, yeni fokal defisit, ateş veya şant trasesinde kızarıklık/şişlik.',
        anestheticImplication:
          'TÜM ELEKTİF NON-ACİL CERRAHİLERİ MUTLAK ERTELE! Acil Beyin BT (SDH veya akut hidrosefali dışlaması!) + Beyin Cerrahisi konsültasyonu; protez cerrahisi öncesi gizli İYE mutlaka tedavi edilir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Postoperatif Deliryumu (POD) Önle: Benzodiazepin, Antikolinerjik, Meperidin ve Burst Suppression ✕!',
      content:
        'NPH hastasında bazal subkortikal bilişsel bozukluk nedeniyle POD insidansı %30–50’nin üzerindedir! Preoperatif bazal kognitif durum (Mini-Cog/4AT) kaydedilir; Midazolam, santral antikolinerjikler (Atropin, Skopolamin, Difenhidramin), Meperidin ve H₂-blokerlerden kaçınılır. Genel anestezide işlenmiş EEG (BIS/SedLine 40–60) ile aşırı derinlik (burst suppression) önlenir; PACU’da hastanın gözlüğü ve işitme cihazı hemen takılır.',
    },
    {
      number: 2,
      title: 'Şantsız NPH & VP Şantta Spinal Güvenli — Ama LP Şantı ve Gizli Subdural Hematomu (%5–15) Dışla!',
      content:
        'Özellikle yaşlı kalça kırığı veya üroloji cerrahisinde spinal/rejyonal anestezi (sedasyonsuz veya çok hafif Deksmedetomidinle!) genel anestezinin deliryum riskinden korur ve şantsız NPH / VP şantta güvenlidir! Ancak: (1) Lumboperitoneal (LP) şantta lomber ponksiyon kateter hasarı ve blok başarısızlığı yaptığı için kaçınılır; (2) Şantlı veya sık düşen hastada yeni baş ağrısı, letarji veya fokal bulgu varsa spinal öncesi mutlaka Beyin BT ile kronik subdural hematom dışlanır!',
    },
    {
      number: 3,
      title: 'Programlanabilir Manyetik Valfli Şant: MRG ve Mıknatıs (ICD!) Sonrası Basınç Ayarı Doğrulaması Şart!',
      content:
        'NPH’de en sık kullanılan programlanabilir valfler (Codman-Hakim, Strata, proGAV vb.) manyetik alanla ayarlanır. MRG sedasyonu/anestezisi sonrası veya hastanın kalp pili/ICD’si için şanta yakın mıknatıs konduğunda valf basınç kademesi değişebilir → işlem sonrası Beyin Cerrahisi tarafından valf ayarı mutlaka okunup eski düzeyine getirilir! Ayrıca şant trasesi (boyun/göğüs) üzerinden SVK ponksiyonu veya koter geçişi yapılmaz.',
    },
    {
      number: 4,
      title: 'Laparoskopik / Abdominal Cerrahi (VP Şant) + VA / VPl Şant Özel Önlemleri',
      content:
        'VP şantlı hastada laparoskopik pnömoperitonyum (> 12–15 mmHg) şanttan BOS akışını geçici durdurup KİB’i yükseltebilir (nadiren pnömosefali!) → insuflasyon basıncı ≤ 10–12 mmHg ve süre kısa tutulur, trokar şant trasesinden uzak konur ve kirli/perfore batın cerrahisinde şant enfeksiyonunu önlemek için Beyin Cerrahisiyle geçici eksternalizasyon konuşulur. VA şantta SVK J-tel dolaşmasına, VPl şantta ise yüksek PEEP ve hidrotoraksa dikkat edilir.',
    },
    {
      number: 5,
      title: 'Yaşlı Beyin Perfüzyonu: MAP ≥ Bazalin %85–90’ı · Kesin Normokapni (PaCO₂ 35–40) · İzotonik Sıvı!',
      content:
        'Hiperkapni serebral vazodilatasyonla KİB’i hızla artırır; agresif hipokapni (< 30–32 mmHg) ise aterosklerotik yaşlı beyinde serebral iskemi ve deliryum yapar → hedef kesin normokapni (PaCO₂ 35–40 mmHg)! Hipotonik sıvılar (%5 Dekstroz) beyin ödemini artırdığından yalnızca dengeli izotonik kristalloidler kullanılır. Aşırı Trendelenburg drenajı durdurur; aşırı dik/oturur (beach-chair) pozisyon ise antisifon valfsiz şantlarda aşırı drenaj/subdural kanama tetikleyebilir!',
    },
    {
      number: 6,
      title: 'Üriner İnkontinans (Gizli İYE!) & Düşme Travması + Antikoagülan (ASRA 2025) Taraması',
      content:
        'Üriner inkontinans nedeniyle yaşlı NPH hastalarında gizli İYE son derece sıktır (deliryum tetikleyicisi ve protez enfeksiyonu kaynağı → pre-op tam idrar/kültür!). Sık düşme öyküsü nedeniyle gizli kafa/servikal travma sorgulanır ve eşlik eden AF antikoagülanları (DOAC/Warfarin — hem SDH riskini artırır hem ASRA 2025 gerektirir!) titizlikle yönetilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistemik MAP & Serebral Perfüzyon',
      direction: 'stable',
      target: 'Uyanık bazalin ≥ %85–90’ı (MAP ≥ 70–75 mmHg · Hipotansiyon ✕!)',
      rationale: 'Yaşlı NPH beyninde periventriküler beyaz cevher kronik mikroiskemi altındadır; hipotansiyon POD ve inme riskini katlar.',
    },
    {
      parameter: 'Arteryel CO₂ (PaCO₂)',
      direction: 'stable',
      target: 'Kesin Normokapni: PaCO₂ 35–40 mmHg',
      rationale: 'Hiperkapni düşük kompliyanslı ventriküllerde KİB’i yükseltir; agresif hipokapni (< 30) ise yaşlı beyinde serebral iskemi yapar.',
    },
    {
      parameter: 'Anestezi Derinliği (EEG / BIS) & Sıcaklık',
      direction: 'stable',
      target: 'BIS 40–60 (Burst suppression MUTLAK ✕!) · Normotermi (36,5 °C)',
      rationale: 'Yaşlı demansif beyinde burst suppression ve hipotermi postoperatif deliryumun en güçlü değiştirilebilir tetikleyicileridir.',
    },
    {
      parameter: 'Laparoskopi & Pozisyon Basınçları (Şantlı Hastada)',
      direction: 'down',
      target: 'Pnömoperitonyum ≤ 10–12 mmHg · Aşırı Trendelenburg ve aşırı dik (beach-chair) ✕',
      rationale: 'Yüksek batın basıncı VP şant drenajını keser; aşırı dik pozisyon ise antisifonsuz şantlarda sifon/subdural kanama yapar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Benzodiazepinler (Midazolam, Diazepam, Lorazepam) & Santral Antikolinerjikler (Atropin, Skopolamin, Difenhidramin)',
        detail: 'Subkortikal demanslı yaşlı NPH hastasında ağır ve uzamış postoperatif deliryum (POD) ile bilişsel yıkım tetikler!',
        alternative: 'Premedikasyonsuz sakin sözel iletişim, gerekirse çok düşük doz Deksmedetomidin; bradikardide santral geçmeyen Glikopirolat!',
      },
      {
        agent: 'Meperidin (Petidin) & Hipotonik IV Sıvılar (%5 Dekstroz / %0,45 NaCl)',
        detail: 'Meperidin (normeperidin + antikolinerjik etki!) şiddetli deliryum ve nöbet yapar; hipotonik sıvılar ise beyin ödemi ve KİB artışı oluşturur.',
        alternative: 'Multimodal opioid-sparing (rejyonal blok + Parasetamol + düşük doz Fentanil) ve dengeli izotonik kristalloidler',
      },
      {
        agent: 'Lumboperitoneal (LP) Şantta veya Şüpheli Subdural Hematomda Lomber Nöroaksiyel Ponksiyon',
        detail: 'LP şantta kateter hasarı/blok başarısızlığı; tanınmamış subdural hematomda ise akut transtentoryal herniasyon yapar!',
        alternative: 'LP şantta genel anestezi; yeni baş ağrısı/uykuya meyilde spinal öncesi mutlaka Beyin BT!',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz Volatil Ajanlar (> 1 MAC) & Uzun Etkili Opioidler / Gabapentinoidler',
        detail: 'Aşırı anestezi derinliği (burst suppression!), serebral vazodilatasyon ve uzamış sedasyonla deliryum ve düşme riskini artırır.',
        alternative: 'Yaşa uyarlanmış (age-adjusted) ≤ 0,8–1,0 MAC Sevofluran veya düşük titre Propofol TIVA (BIS 40–60 kılavuzluğunda!)',
      },
      {
        agent: 'Yüksek Doz Ketamin & N₂O (Şantlı / Laparoskopi veya KİB Riskli Hastada)',
        detail: 'Ketamin yaşlı demansif hastada halüsinasyon/deliryumu tetikleyebilir; N₂O olası pnömosefaliyi (şant/laparoskopi) genişletir.',
        alternative: 'Havasız (O₂/Hava) dengeli anestezi + Parasetamol + periferik sinir bloğu',
      },
    ],
    preferred: [
      {
        agent: 'Spinal Anestezi / Periferik Sinir Bloğu (Şantsız iNPH veya VP Şantlı · SDH & ASRA Dışlanmışsa!)',
        detail: 'Özellikle yaşlı ortopedi ve üroloji cerrahisinde genel anestezi yükünü ve deliryum riskini belirgin azaltır (sedasyonu minimumda tut!).',
      },
      {
        agent: 'Kısa Etkili Dengeli Genel Anestezi (Propofol / Sevofluran + Remifentanil + Rokuronyum/Sugammadeks · BIS 40–60)',
        detail: 'Hızlı, berrak uyanma ve erken nörolojik/kognitif değerlendirme imkanı sunar.',
      },
      {
        agent: 'Düşük Doz Deksmedetomidin (Gerekirse) + Parasetamol + Rejyonal Analjezi',
        detail: 'Opioid ihtiyacını düşürerek postoperatif deliryum (POD) ve solunum depresyonu insidansını azaltır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Antikoagülanlar (DOAC / Warfarin) & Antiplateletler (Yaşlı AF / KAH Komorbiditesi)',
        action: 'individualize',
        actionLabel: 'ASRA 2025 + ŞANTLI HASTADA SUBDURAL HEMATOM UYANIKLIĞI!',
        timing: 'Cerrahi kanama riskine ve nöroaksiyel planına göre ASRA 2025 süreleriyle kesilir/devam edilir',
        rationale: 'Şantlı yaşlı NPH hastasında antikoagülasyon aşırı drenaj subdural hematomu riskini katlar!',
      },
      {
        drugClass: 'Antihipertansifler, Statin & Demans / Parkinson İlaçları (Eşlik Ediyorsa)',
        action: 'continue',
        actionLabel: 'β-BLOKER / STATİN / ANTİPARKINSON DEVAM · ACEi/ARB BİREYSELLEŞTİR',
        timing: 'Sabah dozları cerrahi hipotansiyon riskine göre düzenlenir',
        rationale: 'Serebral otoregülasyonu ve motor/kognitif bazali korur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Yeni Başlayan Şiddetli Baş Ağrısı, Ani Uykuya Meyil / Konfüzyon, Fokal Defisit veya Yakın Kafa Travması (Şantlı veya Antikoagülanlı NPH)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ MUTLAK ERTELE — Acil Beyin BT (Subdural Hematom / Şant Disfonksiyonu!)',
      detail: 'Şant aşırı drenajına bağlı gizli subdural hematom veya akut şant tıkanması dışlanmadan anestezi/spinal verilmez.',
    },
    {
      condition: 'Aktif Şant Enfeksiyonu (Trasede Kızarıklık/Ateş) veya Semptomatik İYE (Özellikle Protez / Temiz Elektif Cerrahi)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Enfeksiyon Tedavisi (Beyin Cerrahisi / Üroloji)',
      detail: 'Aktif enfeksiyon hem protez kaybına hem ağır postoperatif deliryum/sepsise yol açar.',
    },
    {
      condition: 'Stabil Şantsız veya Fonksiyone Şantlı NPH (Bazal Kognisyon & Şant Tipi Kaydedilmiş)',
      decision: 'proceed',
      decisionLabel: 'DELİRYUM ÖNLEMLERİ & ŞANT GÜVENLİK PROTOKOLÜYLE DEVAM',
      detail: 'POD koruması, şant tipine uygun cerrahi/monitör önlemleri, MAP ≥ %85–90 ve PaCO₂ 35–40 ile güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Bazal kognitif durum (Mini-Cog / 4AT), yürüme kapasitesi, son düşme öyküsü ve üriner inkontinans durumu mutlaka belgelenir (post-op deliryum ve yeni nörolojik defisit karşılaştırması için!).',
        'Mevcut BOS şantının tipi (VP, LP, VA, VPl), valf modeli (programlanabilir manyetik valf mi — mevcut basınç ayarı kaç?), cilt altı trasesi (sağ/sol boyun-göğüs!) ve şant disfonksiyonu/aşırı drenaj bulguları sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Yaşlı komorbiditelerine uygun tam kan, elektrolitler, böbrek/karaciğer fonksiyonları, koagülasyon (AF/antikoagülan!), EKG ve üriner inkontinans varsa tam idrar tahlili (gizli İYE!).',
        'Yeni baş ağrısı, yakın düşme veya ani bilinç değişikliği varsa Beyin BT (subdural hematom/hidrosefali kontrolü!) ve programlanabilir şantta mevcut ayar kartı/radyografi kaydı istenir.',
      ],
      optimizationAndConsults: [
        'MRG sedasyonu veya ICD mıknatısı gereken programlanabilir şantlı hastada işlem sonrası Beyin Cerrahisi valf kontrolü önceden randevulanır.',
        'Laparoskopik veya kirli batın cerrahisi öncesi cerrahla şant trasesi, düşük insuflasyon basıncı (≤ 10–12 mmHg) ve profilaktik antibiyotik (şant enfeksiyonu koruması!) koordine edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun cerrahilerde (kalça kırığı, diz, TURP) LP şant, SDH ve ASRA engeli yoksa spinal/rejyonal anestezi (benzodiazepinsiz!) deliryumu azaltmak için mükemmeldir.',
        'Genel anestezi gerekiyorsa işlenmiş EEG (BIS 40–60) kılavuzluğunda kısa etkili dengeli anestezi (Sevofluran/Propofol TIVA + Remifentanil + Rokuronyum/Sugammadeks) seçilir; N₂O kullanılmaz.',
      ],
      monitoringAndAccess: [
        'İşlenmiş EEG (BIS/SedLine — burst suppression önleme!), 5-derivasyon EKG, sıcaklık probu ve orta-majör cerrahide/labil yaşlı HT’de invaziv arter hattı (MAP ≥ bazalin %85–90’ı!).',
        'Şant trasesi geçen boyun/göğüs tarafında santral venöz kateterden kaçınılır (kontralateral taraf + USG!). Ventriküloatriyal (VA) şant varsa SVK J-telinin şanta dolaşmamasına dikkat edilir.',
      ],
      airwayManagement: [
        'Düşmeye bağlı servikal patoloji ve yaşlı diş/eklem kısıtlılığı gözetilerek nazik video laringoskopi; ETT bağı boyundaki şant trasesine ve juguler venlere bası yapmayacak şekilde gevşek/flasterle sabitlenir.',
      ],
      inductionAndMaintenance: [
        'Benzodiazepin ve antikolinerjik olmadan yavaş titre Propofol/Etomidat + Fentanil/Remifentanil + Rokuronyum; BIS 40–60 aralığında, derin hipotansiyon ve burst suppression’dan kaçınarak idame edilir.',
      ],
      ventilationFluidPosition: [
        'Kesin normokapni (PaCO₂ 35–40 mmHg), VPl şant varsa yüksek PEEP’ten kaçınma, dengeli izotonik sıvılar (%5 Dekstroz/hipotonik ✕!), normotermi ve baş nötr/hafif 15° yukarıda pozisyon.',
        'Laparoskopide pnömoperitonyum ≤ 10–12 mmHg; aşırı Trendelenburg ve antisifon valfsiz şantta aşırı dik (beach-chair) pozisyondan kaçınılır.',
      ],
      emergenceAndExtubation: [
        'Tam nöromusküler geri dönüş (TOF > 0,9), pürüzsüz uyanma; PACU’ya geçer geçmez gözlük, işitme cihazı ve yakın aile/bakıcı oryantasyonu sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU ve serviste 4AT/CAM ile düzenli deliryum taraması, düşme önlemleri (yürüme apraksisi!), bazal nörolojik muayene ve (MRG/mıknatıs kullanıldıysa) Beyin Cerrahisi valf ayarı kontrolü!',
        'Üriner inkontinans nedeniyle kalıcı Foley sonda mümkün olan en erken saatte çekilir (İYE ve deliryum tetikleyicisi!).',
      ],
      analgesiaStrategy: [
        'Parasetamol + periferik sinir bloğu/lokal infiltrasyon + düşük doz kısa etkili opioid (Meperidin, Tramadol ve yüksek doz sedatif opioidlerden POD riski nedeniyle kaçın!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Post-op yeni baş ağrısı, inatçı kusma, uykuya meyil veya beklenmedik bilişsel çöküş gelişirse “basit yaşlı deliryumu” deyip geçme — şant tıkanması veya aşırı drenaj subdural hematomu için acil Beyin BT çek!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'nph-shunt-types-matrix',
      title: 'Mevcut BOS Şant Tiplerine Göre Non-Nöroşirürjik Anestezi & Cerrahi Matrisi',
      badge: 'Şant Yönetimi',
      tone: 'indigo',
      items: [
        'Ventriküloperitoneal (VP) Şant (En Sık): Spinal/epidural mekanik olarak GÜVENLİDİR! Laparoskopide pnömoperitonyum ≤ 10–12 mmHg, trokar şant trasesinden uzak, kirli/perfore batın cerrahisinde şant enfeksiyonu için Beyin Cerrahisi konsültasyonu!',
        'Lumboperitoneal (LP) Şant: Lomber bölgedeki şant kateteri ponksiyonla hasar görebilir ve intratekal ilaç peritona kaçarak bloğun tutmamasına yol açar → LOMBER NÖROAKSİYELDEN KAÇIN (genel anestezi tercih et!).',
        'Ventriküloatriyal (VA) Şant: Distal uç sağ atriyumdadır → SVK takarken J-tel dolaşma/kopma riski, endokardit/bakteriyemi riski (katı asepsi + antibiyotik profilaksisi) ve venöz hava embolisi uyanıklığı!',
        'Ventriküloplevral (VPl) Şant: Distal uç plevra boşluğundadır → yüksek PEEP/hava yolu basıncı drenajı bozar; açıklanamayan dispne/desatürasyonda akut BOS birikimi (tansiyon hidrotoraks!) için akciğer grafisi/USG çek!',
        'Programlanabilir Manyetik Valf (Codman-Hakim / Strata / proGAV): MRG sedasyonu veya kalp pili/ICD mıknatısı valf ayarını sıfırlayabilir/değiştirebilir → işlem sonrası MUTLAKA Beyin Cerrahisi tarafından valf ayarı yeniden doğrulanır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Postoperatif Gecikmiş Uyanma / Akut Şant Disfonksiyonu & Subdural Hematom vs Şiddetli Hiperaktif Deliryum',
    subtitle: '“Yaşlı Deliryumu” Sandırmadan Önce Kafa İçi Acili Dışlama Protokolü',
    triggers: [
      'Laparoskopi/Trendelenburg sonrası şant tıkanması veya boyun/göğüs kateter bükülmesi',
      'Programlanabilir manyetik valfin MRG veya ICD mıknatısıyla ayar kaybetmesi (yetersiz veya aşırı drenaj!)',
      'Aşırı drenaj (beach-chair pozisyon / antikoagülasyon / düşme) kaynaklı akut-subakut subdural hematom!',
    ],
    recognition: [
      'KAFA İÇİ ACİL (ŞANT TIKANMASI / SDH): Beklenmedik uyanma gecikmesi, hızla azalan GKS, yeni anizokori/hemiparezi, şiddetli baş ağrısı-kusma veya Cushing yanıtı (HT + bradikardi)!',
      'HİPERAKTİF DELİRYUM (POD): Dalgalanan dikkat/oryantasyon bozukluğu, ajitasyon, fokal defisit ve pupiller asimetri OLMADAN (hipoksi, ağrı, idrar retansiyonu veya ilaç tetikleyicili!).',
    ],
    immediateSteps: [
      '1. ÖNCE HAYATİ DÜZEYİ & ŞANT AKIMINI KURTAR: Laparoskopi sürüyorsa pnömoperitonyumu hemen indir, başı 30° YUKARI ve boynu tam NÖTR pozisyona getir, hipoksi/hiperkapniyi (hedef PaCO₂ 32–35) ve hipoglisemiyi/elektrolitleri derhal düzelt; şant rezervuarının dolumu/basıncı ve boyun trasesinde bükülme olup olmadığını kontrol et!',
      '2. FOKAL BULGU / ANİZOKORİ / AÇIKLANAMAYAN UYANMAMA VARSA: “Yaşlı deliryumu” varsayma — hava yolunu koru, MAP ≥ 75–85 mmHg tut, gerekirse osmotik tedavi (Mannitol / %3 NaCl) eşliğinde ACİL BEYİN BT (akut hidrosefali / subdural hematom!) ve ACİL BEYİN CERRAHİSİ (şant ponksiyonu / valf ayarı / hematom boşaltma!) aktive et!',
      '3. ORGANİK NEDEN DIŞLANMIŞ ŞİDDETLİ HİPERAKTİF DELİRYUMDA: Önce ağrı, glob vezikale, hipoksi ve İYE’yi düzelt; ilaç gerekiyorsa benzodiazepin (Midazolam ✕!) yerine çok düşük doz IV Haloperidol (0,5–1 mg — QTc kontrolüyle!) veya düşük doz Deksmedetomidin infüzyonu kullan!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Perioperatif Hipotansiyon & Perfüzyon Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Bazal kognitif durum (Mini-Cog/4AT), düşme öyküsü ve üriner inkontinans (gizli İYE!) pre-op belgelendi',
    'BOS şant tipi (VP/LP/VA/VPl), cilt altı trasesi ve programlanabilir manyetik valf modeli kaydedildi (MRG/ICD mıknatısı sonrası Beyin Cerrahisi ayarı planlandı!)',
    'LP şant veya yeni baş ağrısı/uykuya meyil (gizli subdural hematom!) varsa spinal dışlandı; uygunsa şantsız/VP şantlı hastada rejyonal anestezi planlandı',
    'Deliryum tetikleyicileri (Midazolam, antikolinerjikler, Meperidin) yasaklandı; genel anestezide BIS 40–60, PaCO₂ 35–40, MAP ≥ bazalin %85–90’ı ve izotonik sıvı (%5 Dekstroz ✕!) kuruldu',
    'Laparoskopide pnömoperitonyum ≤ 10–12 mmHg, aşırı Trendelenburg/beach-chair yasağı, erken gözlük/işitme cihazı iadesi ve 4AT deliryum takibi planlandı',
  ],
  contextualLinks: [
    {
      label: 'İdiyopatik İntrakraniyal Hipertansiyon — IIH (BOS Dinamiği & LP/VP Şant Karşılaştırması)',
      href: '#arac=comorbidities&sub=idiopathic-intracranial-hypertension',
      badge: 'Nöroloji',
    },
    {
      label: 'Spontan İntrakraniyal Hipotansiyon — SIH (BOS Kaçağı & Subdural Hematom)',
      href: '#arac=comorbidities&sub=spontaneous-intracranial-hypotension',
      badge: 'Nöroloji',
    },
    {
      label: 'İnme / Stroke (Yaşlı Serebral Perfüzyon & Otoregülasyon)',
      href: '#arac=comorbidities&sub=stroke',
      badge: 'Nöroloji',
    },
    {
      label: 'Alzheimer Hastalığı ve Demans (ESAIC 2024 POD, Donepezil & Lecanemab/ARIA)',
      href: '#arac=comorbidities&sub=alzheimer-disease',
      badge: 'Nöroloji',
    },
    {
      label: 'Atriyal Fibrilasyon (Yaşlı Antikoagülasyon · Subdural Hematom & ASRA 2025)',
      href: '#arac=comorbidities&sub=atrial-fibrillation',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Plevral Efüzyon (Ventriküloplevral Şant & Tansiyon Hidrotoraks)',
      href: '#arac=comorbidities&sub=pleural-effusion',
      badge: 'Solunum',
    },
    {
      label: 'Deksmedetomidin Protokolü (Postoperatif Deliryum Koruması & Opioid-Sparing)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (BIS Kılavuzlu Kısa Etkili Berrak Uyanma)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Norepinefrin Protokolü (Yaşlı Serebral MAP ≥ %85–90 Koruması)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (Deliryum Güvenli Multimodal Temel Analjezi)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Aldecoa C, Bettelli G, Bilotta F, et al. Update of the European Society of Anaesthesiology and Intensive Care Medicine (ESAIC) evidence-based and consensus-based guideline on postoperative delirium in adult patients. Eur J Anaesthesiol. 2024;41(2):81-108.',
      type: 'guideline',
      note: 'Yaşlı kognitif bozukluğu olan hastalarda benzodiazepin/antikolinerjik yasağı, işlenmiş EEG (burst suppression önleme) ve multimodal deliryum koruması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Hydrocephalus, Normal Pressure Hydrocephalus & CSF Shunts.',
      type: 'textbook',
      note: 'NPH patofizyolojisi, nöroaksiyel güvenlik vs LP şant/subdural hematom ayrımı, laparoskopik VP şant basınç sınırları ve normokapni/izotonik sıvı ilkeleri.',
    },
    {
      citation:
        'Nakajima M, Yamada S, Miyajima M, et al. Guidelines for Management of Idiopathic Normal Pressure Hydrocephalus (3rd Ed.). Neurol Med Chir. 2021;61(2):63-97 & Williams MA, Malm J. Continuum (Minneap Minn). 2016.',
      type: 'guideline',
      note: 'Programlanabilir manyetik valflerin MRG/mıknatıs etkileşimi, aşırı drenaj subdural hematomu (%5–15) ve şant tiplerinin (VP/LP/VA/VPl) perioperatif yönetimi.',
    },
  ],
};
