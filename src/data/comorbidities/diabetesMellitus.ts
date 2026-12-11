import { ComorbidityDefinition } from '../../types/comorbidities';

export const diabetesMellitus: ComorbidityDefinition = {
  id: 'diabetes-mellitus',
  name: 'Diyabetes Mellitus (Tip 1 & Tip 2 · Perioperatif Glisemik Yönetim)',
  englishName: 'Diabetes Mellitus — Perioperative Glycemic & Autonomic Management',
  shortCode: 'DM',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  aliases: [
    'DM',
    'Diyabet',
    'Diyabetes Mellitus',
    'Diabetes Mellitus',
    'Tip 1 DM',
    'Tip 2 DM',
    'Şeker Hastalığı',
    'SGLT2',
    'GLP-1',
    'Semaglutid',
    'Ozempic',
    'İnsülin',
    'DKA',
    'eDKA',
    'Öglisemik DKA',
    'Gastroparezi',
    'Stiff Joint',
    'Prayer Sign',
    'HbA1c',
  ],
  tags: [
    { label: 'KŞ 100–180 mg/dL', tone: 'sky' },
    { label: 'SGLT2i: 3–4 Gün Kes', tone: 'rose' },
    { label: 'GLP-1: 2024 Risk Bazlı', tone: 'amber' },
    { label: 'Stiff Joint & Gastroparezi', tone: 'indigo' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'Yüksek Kanıt · ADA 2025 · AHA/ACC 2024 · Multi-Society GLP-1 2024 · NICE-SUGAR',
  summary:
    'Perioperatif diyabet yönetiminde amaç sıkı normoglisemi değil, hipoglisemi ve ketoasidozdan korunarak güvenli glisemik aralıkta (100–180 mg/dL) kalmaktır. Anestezist için glukoz kadar kritik diğer üç başlık; diyabetik otonomik nöropati (sessiz iskemi, gastroparezi, indüksiyon hipotansiyonu), Stiff Joint sendromuna bağlı zor havayolu ve SGLT2i (öglisemik DKA) / GLP-1 RA (dolu mide) ilaç güvenliğidir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI',
    message:
      'Tip 1 DM hastasında BAZAL İNSÜLİNİ ASLA TAMAMEN KESME (aç olsa bile hızla DKA gelişir!). SGLT2 inhibitörlerini elektif cerrahiden 3–4 gün önce kes (kan şekeri < 250 mg/dL olsa bile ölümcül öglisemik DKA yapabilir!). Genel anestezide hipogliseminin adrenerjik/nöroglikopenik bulguları TAMAMEN MASKELENİR — sıkı KŞ (< 80–110 mg/dL) hedefleme (NICE-SUGAR: mortalite artışı) ve düzenli KŞ ölç!',
  },
  cockpitHighlights: [
    {
      label: 'Perioperatif KŞ Hedefi',
      value: '100 – 180 mg/dL',
      detail: '5,6–10,0 mmol/L · < 80–110 mg/dL sıkı hedef hipoglisemi ve mortaliteyi artırır (ADA 2025 · NICE-SUGAR)',
      tone: 'sky',
    },
    {
      label: 'Elektif HbA1c Eşiği',
      value: 'Hedef < %8 (< 64 mmol/mol)',
      detail: 'ADA 2025: > %8–8,5 kontrolsüz DM’de elektif erteleme/optimizasyon değerlendirilir; DKA/HHS kesin iptal',
      tone: 'amber',
    },
    {
      label: 'SGLT2i & Bazal İnsülin',
      value: 'SGLT2i 3–4 Gün KES · Bazal %75–80',
      detail: 'Tip 1 DM’de bazal insülin asla sıfırlanmaz; NPH %50; sülfonilüre & metformin cerrahi günü kesilir',
      tone: 'rose',
    },
    {
      label: 'Havayolu & Dolu Mide',
      value: 'Stiff Joint · Gastroparezi · GLP-1',
      detail: 'Prayer Sign (atlanto-oksipital kısıtlılık) ve gastroparezi/GLP-1 aspirasyon riskini Gastrik USG ile yönet',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Cerrahi Stres Yanıtı & İnsülin Direnci: Cerrahi travma ve anestezi kortizol, katekolamin, glukagon ve büyüme hormonu salınımını artırarak hepatik glukoneogenezi hızlandırır, periferik insülin direnci oluşturur ve insülin eksikliği olan hastada lipoliz/ketogenezi (DKA) tetikler.',
    'Diyabetik Otonomik Nöropati (DAN): Uzun süreli diyabette sık görülür; dört kritik perioperatif sonuç doğurur: (1) Sessiz miyokard iskemisi/ağrısız MI, (2) Gastroparezi (uzamış açlığa rağmen dolu mide ve aspirasyon riski), (3) Bozulmuş barorefleks yanıtı nedeniyle şiddetli indüksiyon hipotansiyonu ve atropine/vazopressöre künt yanıt, (4) Hipoglisemi farkındalığının kaybı.',
    'Stiff Joint Sendromu (Diyabetik Şeyroartropati): Kronik hiperglisemiye bağlı kollajen glikozilasyonu eklem sertliğine yol açar; ellerde “Dua İşareti” (Prayer Sign — avuç içleri tam birleşmez) pozitifliği atlanto-oksipital eklem kısıtlılığı ve zor direkt laringoskopi ile ilişkilidir.',
    'Mikrovasküler & Makrovasküler Organ Hasarı: Diyabetik nefropati (perioperatif AKI ve kontrast/NSAİİ hassasiyeti), sessiz koroner arter hastalığı, periferik nöropati (rejyonal blok öncesi belgelenmeli) ve bozulmuş lökosit fonksiyonu (hiperglisemide cerrahi alan enfeksiyonu artışı).',
  ],
  severityClassification: {
    title: 'Perioperatif Glisemik Durum & Acil Ayrım Özeti',
    rows: [
      {
        stage: 'İyi / Kabul Edilebilir Kontrol',
        criteria: 'HbA1c < %8 (< 64 mmol/mol), açlık KŞ 100–180 mg/dL, keton negatif',
        anestheticImplication: 'Elektif cerrahiye standart sabah ilaç planı ve düzenli KŞ takibiyle ilerlenir.',
      },
      {
        stage: 'Kötü Kronik Kontrol',
        criteria: 'HbA1c ≥ %8–8,5 (veya ameliyat sabahı tekrarlayan KŞ > 250–300 mg/dL, keton negatif)',
        anestheticImplication: 'Elektif cerrahinin ertelenip glisemik optimizasyon sağlanması (enfeksiyon/yara komplikasyon riski) değerlendirilir; acil/onkolojik vakada IV insülinle yönetilir.',
      },
      {
        stage: 'Öglisemik DKA (eDKA)',
        criteria: 'KŞ < 250 mg/dL (normal bile olabilir!) + Yüksek AG metabolik asidoz (pH < 7,30, HCO₃⁻ < 18) + ketonemi',
        anestheticImplication: 'Özellikle SGLT2i kullanan, aç bırakılan veya stres altındaki hastada gelişir. Elektif cerrahi KESİN ERTELENİR; IV insülin + dekstrozlu sıvı + K⁺ replasmanı gerekir.',
      },
      {
        stage: 'Klasik DKA / HHS',
        criteria: 'DKA: KŞ > 250 + asidoz + keton | HHS: KŞ > 600 + hiperozmolalite (> 320) + ağır dehidratasyon',
        anestheticImplication: 'Hayati acil cerrahi hariç cerrahi KESİN ERTELENİR; sıvı resüsitasyonu, IV insülin ve elektrolit (özellikle K⁺) düzeltmesi önceliklidir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Perioperatif Kan Şekerini 100–180 mg/dL Bandında Tut; Sıkı Hedeften (< 110) Kaçın',
      content:
        'ADA 2025 standartlarına göre cerrahi çevresinde hedef kan şekeri 100–180 mg/dL (5,6–10,0 mmol/L) aralığıdır. 80–110 mg/dL gibi daha sıkı hedefler klinik yararı artırmaz; aksine NICE-SUGAR çalışmasında gösterildiği gibi ağır hipoglisemiyi ve 90 günlük mortaliteyi anlamlı şekilde artırır.',
    },
    {
      number: 2,
      title: 'Tip 1 DM’de Bazal İnsülini Asla Sıfırlama; Sabah Dozunu %75–80’e İndir',
      content:
        'Tip 1 diyabet hastalarında endojen insülin yoktur; hasta aç (NPO) kalsa bile bazal insülin kesilirse saatler içinde DKA gelişir. Uzun etkili bazal analoglar (glargin, detemir, degludek) %75–80 dozda, NPH insülin %50 dozda verilir; kısa/hızlı etkili yemek bolusları hasta açken kesilir.',
    },
    {
      number: 3,
      title: 'SGLT2 İnhibitörlerini 3–4 Gün Önce Kes ve eDKA’yı Unutma',
      content:
        'Empagliflozin/dapagliflozin/kanagliflozin cerrahiden 3 gün, ertugliflozin 4 gün önce kesilmelidir (ADA 2025 · AHA/ACC 2024). Acil vakada SGLT2i kesilememişse kan şekeri normal görünse bile kan gazı (anyon açığı) ve kan/idrar ketonu mutlaka kontrol edilmelidir.',
    },
    {
      number: 4,
      title: 'GLP-1 RA Hastasında 2024 Multi-Society Risk Bazlı Yaklaşımı ve Gastrik USG Kullan',
      content:
        'Ekim 2024 Multi-Society rehberi (ASA/AGA/ASMBS/ISPCOP/SAGES) eskalasyon fazında olmayan ve GİS semptomu bulunmayan çoğu hastada GLP-1 RA tedavisinin sürdürülebileceğini bildirir. Doz artış fazında, bulantı/kusma/şişkinlik varsa veya yüksek aspirasyon riskinde 24 saat sıvı diyet, yatak başı Gastrik USG (Perlas 0–2) ve dolu mide önlemi (RSI) uygulanmalıdır.',
    },
    {
      number: 5,
      title: 'Diyabetli Hastayı Sabah İlk Vaka (First on List) Planla ve KŞ’yi Düzenli Ölç',
      content:
        'Açlık süresini kısaltmak hem hipoglisemi hem de açlık ketozisi/eDKA riskini azaltır. NPO süresince KŞ en az 2–4 saatte bir (intraoperatif uzun vakalarda ve IV insülin infüzyonunda saatlik) ölçülmelidir; genel anestezi hipoglisemi semptomlarını tamamen maskeler.',
    },
    {
      number: 6,
      title: 'Stiff Joint (Prayer Sign) + Gastroparezi + Sessiz İskemiyi Her Pre-op Muayenede Tara',
      content:
        'Avuç içi birleştirme testi (Prayer Sign) pozitif hastada videolaringoskopi hazırlığı yap. Uzun süreli/nöropatili hastada standart açlığa rağmen gastroparezi olasılığını düşün. Göğüs ağrısı olmasa bile sessiz KAH açısından EKG, fonksiyonel kapasite ve intraoperatif 5-derivasyonlu ST takibini ihmal etme.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Uzun Etkili Bazal İnsülin Analogları (Glargin, Detemir, Degludek)',
        action: 'individualize',
        actionLabel: '%75–80 DOZDA DEVAM',
        timing: 'Ameliyat akşamı/sabahı olağan dozun %75–80’ini ver (Tip 1’de ASLA sıfırlama!)',
        rationale:
          'ADA 2025: Bazal insülin ihtiyacı açlıkta da sürer. Dozun %20–25 azaltılması perioperatif hipoglisemiyi önlerken DKA ve ciddi hiperglisemiden korur.',
      },
      {
        drugClass: 'Orta Etkili (NPH) veya Premiks İnsülinler',
        action: 'individualize',
        actionLabel: '%50 DOZ (SABAH)',
        timing: 'Ameliyat sabahı olağan sabah dozunun yarısı (%50)',
        rationale:
          'ADA 2025: NPH’nin pik etkisi açlık döneminde hipoglisemiye yol açabilir; yarı doz güvenli denge sağlar (premikslerde kısa etkili bileşen nedeniyle hipoglisemiye ekstra dikkat).',
      },
      {
        drugClass: 'Hızlı / Kısa Etkili Prandiyal İnsülinler (Lispro, Aspart, Glulisin, Regüler)',
        action: 'hold',
        actionLabel: 'YEMEK BOLUSU KES',
        timing: 'Hasta NPO iken öğün bolusu verilmez (yalnızca düzeltme/infüzyon)',
        rationale: 'Karbonhidrat alımı yokken prandiyal bolus ağır hipoglisemiye yol açar.',
      },
      {
        drugClass: 'SGLT2 İnhibitörleri (Empagliflozin, Dapagliflozin, Ertugliflozin)',
        action: 'hold',
        actionLabel: '3–4 GÜN ÖNCE KES',
        timing: 'Empagliflozin/Dapagliflozin: 3 gün · Ertugliflozin: 4 gün önce kes',
        rationale:
          'ADA 2025 & AHA/ACC 2024: Perioperatif öglisemik DKA (eDKA) riski nedeniyle elektif cerrahiden önce mutlaka kesilmeli; hasta normal oral alıma geçip keton/asidoz dışlanınca yeniden başlanmalıdır.',
      },
      {
        drugClass: 'GLP-1 / GIP-GLP-1 Agonistleri (Semaglutid, Liraglutid, Dulaglutid, Tirzepatid)',
        action: 'individualize',
        actionLabel: 'RİSK BAZLI YÖNET (2024)',
        timing: 'İdame & semptomsuzsa devam edilebilir · Eskalasyon/GİS semptomunda 24 sa sıvı diyet + GUS',
        rationale:
          'Multi-Society 2024 (ASA/AGA/ASMBS/ISPCOP/SAGES): Gecikmiş gastrik boşalma riski en çok doz artırım (eskalasyon) fazında ve aktif GİS semptomlarında yüksektir; yüksek riskte 24 saat sıvı diyet, Gastrik USG ve RSI planlanır (bazı merkezler eski 2023 ASA 1 gün/1 hafta ara protokolünü hâlâ uygulayabilir — kurumsal uyum önemli).',
      },
      {
        drugClass: 'Metformin',
        action: 'hold',
        actionLabel: 'CERRAHİ GÜNÜ KES',
        timing: 'Ameliyat günü kes · Post-op eGFR stabil ve oral alım başlayınca (24–48 sa) devam',
        rationale:
          'ADA 2025: Perioperatif hipoperfüzyon, dehidratasyon, AKI veya iyotlu kontrast maruziyetinde metformin ilişkili laktik asidoz (MALA) riskini önlemek için cerrahi günü kesilir.',
      },
      {
        drugClass: 'Sülfonilüreler & Meglitinidler (Glimepirid, Gliklazid, Repaglinid)',
        action: 'hold',
        actionLabel: 'SABAH KES',
        timing: 'Ameliyat sabahı kes',
        rationale:
          'Glukozdan bağımsız insülin salınımı yaptıkları için açlıkta uzun süreli ve şiddetli hipoglisemi riski taşırlar.',
      },
      {
        drugClass: 'Diğer Oral Ajanlar (DPP-4i, Tiazolidindionlar, Alfa-glukozidaz inh.)',
        action: 'hold',
        actionLabel: 'SABAH KES',
        timing: 'Ameliyat sabahı kes; normal oral beslenme başlayınca dön',
        rationale: 'ADA 2025: Cerrahi sabahı oral antidiyabetiklere ara verilmesi standart yaklaşımdır.',
      },
    ],
    avoid: [
      {
        agent: 'Yalnızca “Sliding-Scale” (KŞ yükseldikçe tekil kısa etkili SC) ile Tip 1 DM veya majör cerrahi yönetimi',
        detail:
          'Reaktif yaklaşım glisemik dalgalanmayı, yara enfeksiyonunu ve Tip 1 DM’de DKA riskini artırır (RABBIT 2 Surgery: komplikasyon %24,3 vs %8,6).',
        alternative: 'Bazal + düzeltme (basal-bolus/basal-plus) veya uzun/kritik vakalarda titre edilebilir IV insülin infüzyonu.',
      },
      {
        agent: 'Sıkı yoğun glisemik hedef (80–110 mg/dL)',
        detail:
          'NICE-SUGAR’da ağır hipoglisemi (%6,8 vs %0,5) ve 90 günlük mortalitede artış (%27,5 vs %24,9) ile sonuçlanmıştır.',
        alternative: '100–180 mg/dL (5,6–10,0 mmol/L) güvenli hedef aralığı.',
      },
      {
        agent: 'Sürekli Glukoz Monitörü (CGM) değerine tek başına güvenerek insülin titrasyonu',
        detail:
          'İnterstisyel glukoz gecikmesi, hipoperfüzyon, hipotermi, vazopressör kullanımı ve elektrokoter paraziti nedeniyle CGM intraoperatif dönemde yanıltıcı olabilir.',
        alternative: 'İntraoperatif tüm tedavi kararlarını kapiller, venöz veya arteriyel kan şekeri ölçümüyle doğrula.',
      },
    ],
    caution: [
      {
        agent: 'Deksametazon (PONV profilaksisi 4–8 mg IV)',
        detail:
          'Tek doz 4–8 mg deksametazon 6–24 saat içinde kan şekerinde hafif-orta artışa (genellikle ~20–40 mg/dL) yol açar; kötü kontrollü diyabette (HbA1c > %8–9) bu artış daha belirgin olabilir.',
        alternative: 'Kontrollü DM’de 4 mg genellikle güvenlidir; kötü kontrollü DM’de KŞ takibini sıklaştır veya steroid dışı antiemetikleri (ondansetron, droperidol vb.) önceliklendir.',
      },
      {
        agent: 'Lokal Anesteziklere Epinefrin Eklenmesi (Periferik Sinir Blokları)',
        detail:
          'Diyabetik mikrovasküler nöropati zemini olan sinirlerde yüksek konsantrasyonlu lokal anestezik + epinefrin teorik olarak intranöral iskemi ve uzamış blok/nörotoksisite riskini artırabilir.',
        alternative: 'USG kılavuzluğunda düşük konsantrasyonlu lokal anestezik ve mümkünse epinefrinsiz/düşük doz seçim; blok öncesi bazal nörolojik defisiti mutlaka belgele.',
      },
      {
        agent: 'Laktatlı Ringer (LR) & İnsülin İnfüzyonu Birlikteliği',
        detail:
          'Klasik textbooklarda laktatın glukoneogenez substratı olduğu belirtilse de dengeli kristalloidler (LR/Plasmalyte) büyük hacimde %0,9 NaCl’nin yol açtığı hiperkloremik asidozdan kaçınmada avantajlıdır; ancak ciddi hiperkalemide K⁺ içeriği gözetilmelidir.',
      },
      {
        agent: 'Hipoperfüzyon / Ödemli Hastada Subkütan (SC) İnsülin Emilimi',
        detail:
          'Vazokonstriksiyon, hipotermi veya şokta SC insülin emilimi öngörülemez hale gelir (önce etkisiz kalıp perfüzyon düzelince ani hipoglisemi yapabilir).',
        alternative: 'Majör/uzun cerrahide, hemodinamik instabilitede ve YBÜ’de IV regüler insülin infüzyonu kullan.',
      },
    ],
    preferred: [
      {
        agent: 'İntraoperatif IV Regüler İnsülin İnfüzyonu (uzun vakalar, Tip 1 DM, kontrolsüz KŞ > 180 mg/dL)',
        detail:
          'Yarı ömrü kısa (~5–10 dk), hızlı titre edilebilir; saatlik KŞ ve 2–4 saatlik K⁺ takibiyle en güvenli perioperatif kontrolü sağlar.',
      },
      {
        agent: 'Dengeli Kristalloidler (veya KŞ < 120–150 mg/dL iken insülin infüzyonuna eşlik eden Dekstrozlu sıvı)',
        detail: 'Hem övolemiyi korur hem de açlık ketozisini/hipoglisemiyi önler.',
      },
      {
        agent: 'Rejyonal Anestezi (uygun vakalarda — nöropati belgelenerek)',
        detail:
          'Cerrahi stres yanıtını (katekolamin/kortizol artışını) azaltır, erken oral alıma geçişi hızlandırır ve hastanın uyanık kalması sayesinde hipoglisemi semptomlarının fark edilmesini sağlar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'DKA, Öglisemik DKA (eDKA) veya Hiperozmolar Hiperglisemik Durum (HHS)',
      decision: 'defer',
      decisionLabel: 'KESİN ERTELE (ACİL HARİÇ)',
      detail:
        'Asidoz, ketonemi, ciddi volüm açığı ve potasyum dengesizliği düzeltilmeden elektif cerrahi kesinlikle yapılmaz.',
    },
    {
      condition: 'HbA1c ≥ %8,0 (ADA 2025) / ≥ %8,5 (CPOC UK) — Elektif Cerrahi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELEMEYİ DEĞERLENDİR',
      detail:
        'Yüksek HbA1c cerrahi alan enfeksiyonu, yara ayrışması, AKI ve kardiyak olay riskini artırır. Özellikle protez/elektif ortopedik ve majör cerrahilerde ayaktan optimizasyon önerilir.',
    },
    {
      condition: 'SGLT2 İnhibitörü Son 3–4 Gün İçinde Alınmış (Elektif Orta-Majör Cerrahi)',
      decision: 'individualize',
      decisionLabel: 'ERTELEME / YAKIN KETON İZLEMİ',
      detail:
        'Özellikle uzamış açlık, barsak hazırlığı veya majör cerrahide eDKA riski yüksektir; ertelenemiyorsa (veya minör günübirlik kısa işlemse) kan gazı/keton izlemi ve erken oral alım/dekstroz desteği planlanır.',
    },
    {
      condition: 'HbA1c < %8 ve Ameliyat Sabahı KŞ 100–180 mg/dL (Keton Negatif)',
      decision: 'proceed',
      decisionLabel: 'ERTELEME · DEVAM ET',
      detail: 'Hedef aralıkta, keton ve akut komplikasyon yoksa elektif cerrahiye güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Diyabet tipi (Tip 1 vs Tip 2 ayrımı hayatidir!), tanı süresi, son 3 aylık HbA1c, ev KŞ kayıtları ve sık hipoglisemi/hipoglisemi farkındasızlığı öyküsü sorgulanmalıdır.',
        'Kullanılan tüm ajanlar (özellikle SGLT2i son alım tarihi, GLP-1 RA doz/eskalasyon fazı ve GİS semptomları, insülin pompa/CGM varlığı) detaylı kaydedilmelidir.',
        'Havayolu Muayenesi — Prayer Sign (Dua İşareti): Hastadan iki avuç içini ve parmaklarını birleştirmesi istenir; interfalangeal eklemler tam kapanmıyorsa (Stiff Joint) servikal/atlanto-oksipital kısıtlılık ve zor entübasyon riski öngörülür.',
        'Otonomik Nöropati & Hedef Organ Taraması: İstirahat taşikardisi, ortostatik hipotansiyon, erken doyma/bulantı (gastroparezi), sessiz KAH riski ve rejyonal blok planlanıyorsa mevcut periferik nöropati defisitleri belgelenmelidir.',
      ],
      diagnosticsAndLabs: [
        'Ameliyat Sabahı Kan Şekeri (zorunlu) ve son 3 ay içinde bakılmamışsa HbA1c.',
        'Biyokimya: Kreatinin/eGFR (diyabetik nefropati, metformin ve kontrast güvenliği) ve Serum Elektrolitleri (özellikle K⁺ — insülin tedavisi öncesi bazal K⁺ şarttır).',
        '12-Derivasyonlu EKG: Sessiz miyokard iskemisi, geçirilmiş Q dalgalı MI ve QTc uzaması (otonomik nöropati belirteci) açısından.',
        'Kan Gazı & Kan/İdrar Ketonu: KŞ > 250 mg/dL ise VEYA SGLT2i kesilmemişse (KŞ normal olsa dahi eDKA taraması için!).',
      ],
      optimizationAndConsults: [
        'Diyabetli hastaları mümkünse ameliyat listesinde İLK VAKA (sabah erken) olarak planla.',
        'İnsülin pompası (CSII) kullanan hastalarda cerrahi süreye ve görüntüleme/koter yerleşimine göre pompa bazal devamı veya IV insüline geçiş planını pre-op netleştir (pompa koter dönüş plakası ve radyasyon/MRG alanından uzak tutulmalıdır).',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezi hipoglisemi belirtilerini tamamen maskeler; uygun cerrahilerde rejyonal anestezi/bloklar stres hiperglisemisini azaltır ve bilinç açık olduğu için nöroglikopeni erken fark edilebilir.',
        'Otonomik nöropatili hastalarda nöraksiyel blokaj belirgin hipotansiyona neden olabilir; titre edilebilir blok ve proaktif vazopressör hazırlığı gerekir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (DII + V5 ile sessiz miyokard iskemisi / ST takibi) önerilir.',
        'Kan Şekeri İzlemi: Kısa vakalarda pre-op ve post-op; > 2 saatlik vakalarda 1–2 saatte bir; IV insülin infüzyonu veya Tip 1 DM’de saatlik KŞ ve 2–4 saatte bir serum K⁺ ölçümü.',
        'CGM Sensörleri: İntraoperatif dönemde tek başına karar aracı olarak kullanılmamalı, arteriyel/venöz/kapiller ölçümle doğrulanmalıdır.',
      ],
      airwayManagement: [
        'Stiff Joint Sendromu (Prayer Sign +): Atlanto-oksipital ekstansiyon kısıtlılığı nedeniyle ilk girişimde videolaringoskopi hazır bulundurulmalıdır.',
        'Gastroparezi & GLP-1 RA Aspirasyon Riski: Bulantı/kusma/reflü, ileri otonomik nöropati veya yüksek riskli GLP-1 RA kullanımı varsa yatak başı Gastrik USG (Perlas 0–2) ile antral içerik değerlendirilir; dolu mide şüphesinde Hızlı Seri Entübasyon (RSI) ve entübasyon sonrası mide dekompresyonu planlanır.',
      ],
      inductionAndMaintenance: [
        'Diyabetik otonomik nöropatili hastalarda barorefleks yanıtı köreldiğinden indüksiyon sırasında derin hipotansiyon ve bradikardi gelişebilir; ilaçları yavaş titre et ve direkt etkili vazopressör (fenilefrin/noradrenalin) hazır tut.',
        'İntraoperatif KŞ > 180 mg/dL olduğunda: Kısa/stabil vakada SC hızlı etkili analog düzeltme dozu; uzun/majör vakada, Tip 1 DM’de veya KŞ > 200–250 mg/dL sebat ediyorsa IV regüler insülin infüzyonu başlat.',
        'SGLT2i maruziyeti varsa veya açıklanamayan yüksek anyon açıklı metabolik asidoz gelişirse KŞ normal olsa dahi derhal keton bakarak eDKA’yı dışla.',
      ],
      ventilationFluidPosition: [
        'Basınç Noktası & Periferik Sinir Koruması: Diyabetik nöropati ve mikrovasküler yetmezlik nedeniyle periferik sinirler (ulnar, peroneal) bası hasarına ekstra hassastır; tüm temas noktaları özenle desteklenmelidir.',
        'Sıvı Yönetimi: Dengeli elektrolit solüsyonları tercih edilir; IV insülin infüzyonu alan ve KŞ’si < 150 mg/dL’ye inen hastalarda hipoglisemi ve açlık ketozunu önlemek için eşzamanlı dekstrozlu idame sıvısı verilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU’ya girişte mutlaka KŞ ölçülmeli; gecikmiş uyanma, ajitasyon, konfüzyon veya açıklanamayan taşikardide ilk dışlanacak nedenlerden biri HİPOGLİSEMİ olmalıdır.',
        'IV insülin infüzyonu kesilmeden önce (özellikle Tip 1 DM’de) subkütan bazal insülin mutlaka 1–2 saat önceden (overlap / çakıştırma) yapılmalıdır — aksi halde infüzyon kapanınca hızla rebound hiperglisemi ve DKA gelişir!',
      ],
      analgesiaStrategy: [
        'Diyabetik nefropati (azalmış eGFR) veya eşlik eden ACEi/ARB kullanımı varsa NSAİİ’lerden kaçın.',
        'PONV profilaksisi erken oral alıma geçiş ve glisemik istikrar için önemlidir; kontrollü DM’de tek doz 4 mg deksametazon sonrası KŞ yakından izlenir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Yatan cerrahi hastalarda yalnızca sliding-scale yerine bazal-bolus (veya oral alım zayıfsa bazal-plus) insülin rejimi post-op enfeksiyon ve komplikasyonları anlamlı azaltır (RABBIT 2 Surgery).',
        'Oral ajanlara dönüş: Metformin böbrek fonksiyonu (eGFR) stabil ve oral alım düzenli olunca (genellikle 24–48 sa); SGLT2 inhibitörleri hasta normal yemek yiyip hidrate olunca ve ketonemi/akut hastalık dışlanınca yeniden başlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'dm-edka-pearl',
      title: 'Öglisemik DKA (eDKA — SGLT2i Tuzağı) & İnsülin Overlap Kuralı',
      badge: 'Yüksek Riskli Tuzak',
      tone: 'rose',
      items: [
        'eDKA Neden Gözden Kaçar?: SGLT2 inhibitörleri böbrekten glukoz atılımını sürdürdüğü için kan şekeri < 250 mg/dL (hatta 130–180 mg/dL!) kalabilir; bu sırada insülin eksikliği + glukagon artışı ağır ketogenez ve yüksek anyon açıklı metabolik asidoz (HAGMA) oluşturur.',
        'Ne Zaman Şüphelen?: SGLT2i kullanan (son 3–5 gün içinde almış dahil) hastada perioperatif açıklanamayan taşipne, bulantı/kusma, karın ağrısı, taşikardi veya kan gazında HCO₃⁻ < 18 mEq/L + yüksek AG saptanırsa derhal kan β-hidroksibütirat / idrar ketonu bak!',
        'eDKA Tedavisi: Klasik DKA’dan farklı olarak kan şekeri zaten düşük/normal olduğu için IV insülin infüzyonuyla birlikte BAŞLANGIÇTAN İTİBAREN dekstrozlu (%5–%10) sıvı verilmelidir (insülin ketogenezi durdurmak için şarttır, KŞ normal diye insülin kesilmez!).',
        'IV → SC İnsülin Geçişi (Overlap Kuralı): IV insülinin yarı ömrü ~5–10 dk’dır. İnsülin infüzyonunu kapatmadan 1–2 saat önce SC bazal insülini yapmadan infüzyonu durdurmak (özellikle Tip 1 DM’de) saatler içinde DKA’yı tetikler.',
      ],
    },
    {
      id: 'dm-landmark-trials',
      title: 'Dönüm Noktası Klinik Çalışmalar & 2024 GLP-1 Güncellemesi',
      badge: 'Kanıt Özeti',
      tone: 'indigo',
      items: [
        'NICE-SUGAR (Finfer et al., NEJM 2009; n=6.104): Kritik hastalarda yoğun glukoz kontrolü (81–108 mg/dL), konvansiyonel kontrole (< 180 mg/dL) kıyasla 90 günlük mortaliteyi artırdı (%27,5 vs %24,9; p=0,02) ve ağır hipoglisemiyi (≤ 40 mg/dL) 13 kat yükseltti (%6,8 vs %0,5).',
        'RABBIT 2 Surgery (Umpierrez et al., Diabetes Care 2011; n=211): Genel cerrahi geçiren Tip 2 DM hastalarında bazal-bolus (glargin + glulisin) rejimi, tek başına sliding-scale regüler insüline kıyasla yara enfeksiyonu, pnömoni, bakteriyemi ve AKI birleşik sonlanımını anlamlı azalttı (%8,6 vs %24,3).',
        'Multi-Society GLP-1 RA Rehberi (Kindel et al., Ekim 2024 — ASA/AGA/ASMBS/ISPCOP/SAGES): 2023 ASA’nın tüm hastalarda rutin kesme önerisini güncelleyerek risk bazlı yaklaşıma geçti: idame fazında ve GİS semptomu olmayan çoğu hastada GLP-1 RA devam edilebilir; eskalasyon fazı/GİS semptomunda 24 saat sıvı diyet ve Gastrik USG ile aspirasyon riski yönetilir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Perioperatif Akut Glisemik Krizler: Maskeli İntra-op Hipoglisemi & eDKA/DKA',
    subtitle: 'Hipoglisemi < 70 mg/dL (Ciddi < 54 mg/dL) · eDKA/DKA (pH < 7,30 + Yüksek AG + Keton)',
    triggers: [
      'Uzamış açlık + azaltılmamış bazal/NPH insülin veya ameliyat sabahı alınmış sülfonilüre',
      'Genel anestezi altında nöroglikopeni ve adrenerjik uyarıların maskelenmesi (β-bloker kullananlarda taşikardi de gizlenir!)',
      'SGLT2 inhibitörünün kesilmemesi veya Tip 1 DM’de bazal insülinin tamamen atlanması (eDKA/DKA)',
    ],
    recognition: [
      'Hipoglisemi (< 70 mg/dL; < 54 mg/dL klinik olarak ciddi): İntraoperatif açıklanamayan taşikardi, terleme, hemodinamik dalgalanma veya post-op gecikmiş uyanma/konfüzyon/nöbet — kan şekeri ölçülmeden dışlanamaz!',
      'eDKA / DKA: Kan gazında yüksek anyon açıklı metabolik asidoz (pH < 7,30, HCO₃⁻ < 18, laktat normal/hafif yüksek) + pozitif kan/idrar ketonu (eDKA’da KŞ < 250 mg/dL olabilir).',
    ],
    immediateSteps: [
      '1. HİPOGLİSEMİ (< 70 mg/dL): Tüm insülin infüzyonlarını DERHAL durdur. Erişkinde 15–25 g IV Dekstroz ver (örn. %10 Dekstroz 150–250 mL veya %20 Dekstroz 75–125 mL yavaş IV; %50 Dekstroz gerekiyorsa büyük venden 25–50 mL). 15 dk sonra KŞ’yi tekrarla (hedef > 100 mg/dL) ve gerekirse dekstroz idame infüzyonu aç.',
      '2. Sülfonilüre / Uzun Etkili İnsülin Kaynaklı Dirençli Hipoglisemi: Tekrarlayan düşüşler açısından 24 saat izlem ve sürekli dekstroz infüzyonu (sülfonilürede gerektiğinde oktreotid) planla.',
      '3. eDKA / DKA: Dengeli kristalloid / %0,9 NaCl ile agresif IV sıvı resüsitasyonu başlat; serum K⁺ kontrol et (K⁺ < 3,3 mEq/L ise insülin başlamadan önce K⁺ replase et!).',
      '4. eDKA / DKA’da IV Regüler İnsülin (genellikle 0,1 Ü/kg/sa; eDKA’da 0,05–0,1 Ü/kg/sa) + eDKA’da başlangıçtan itibaren (klasik DKA’da KŞ < 200–250 mg/dL olunca) dekstrozlu sıvı ekle; saatlik KŞ ve 2 saatlik kan gazı/K⁺ takibiyle anyon açığı kapanana kadar sürdür.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-hypoglycemia',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Hipoglisemi Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Tip 1 vs Tip 2 DM ayrımı yapıldı; Tip 1 DM’de bazal insülinin ASLA sıfırlanmadığı doğrulandı.',
    'SGLT2i son alım tarihi kontrol edildi (3–4 gün önce kesildi mi? Kesilmediyse eDKA keton/AKG planı hazır).',
    'GLP-1 RA kullanımı, eskalasyon fazı ve GİS semptomları sorgulandı (gerekirse 24 sa sıvı diyet + Gastrik USG).',
    'Prayer Sign (Stiff Joint) ve gastroparezi değerlendirildi; gerekirse videolaringoskopi / RSI hazır.',
    'Ameliyat sabahı KŞ ve serum K⁺ görüldü; vaka mümkünse sabah ilk sıraya alındı.',
    'İntra-op hedef (100–180 mg/dL) ve IV → SC 1–2 saat insülin overlap kuralı ekibe not edildi.',
  ],
  contextualLinks: [
    { label: 'İntraoperatif Hipoglisemi Krizi', href: '#arac=emergencies&sub=intraop-hypoglycemia', badge: 'Acil' },
    { label: 'Gastrik USG (Perlas 0–2)', href: '#infografik=gastric-usg-perlas', badge: 'POCUS' },
    { label: 'Açlık & 2024 GLP-1 Kılavuzu', href: '#infografik=adult-fasting', badge: 'Rehber' },
    { label: 'Pre-op Erteleme Karar Matrisi', href: '#arac=preop&sub=cancellation-matrix', badge: 'Pre-op' },
    { label: 'Yatak Başı AKG Analizi (eDKA/HAGMA)', href: '#arac=abg', badge: 'AKG' },
    { label: 'Deksametazon Protokolü', href: '#tedavi=dexamethasone', badge: 'İlaç' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'American Diabetes Association (ADA). 16. Diabetes Care in the Hospital: Standards of Care in Diabetes—2025. Diabetes Care. 2025;48(Suppl. 1):S321–S334.',
      note: 'Perioperatif KŞ 100–180 mg/dL, elektif HbA1c < %8, SGLT2i 3–4 gün kesme, metformin cerrahi günü kesme, bazal %75–80 ve NPH %50 kuralları.',
    },
    {
      type: 'guideline',
      citation:
        'Kindel TL, Wang AY, Wadhwa A, et al.; AGA, ASMBS, ASA, ISPCOP, SAGES. Multi-society clinical practice guidance for the safe use of glucagon-like peptide-1 receptor agonists in the perioperative period. Clin Gastroenterol Hepatol / Surg Obes Relat Dis. Oct 2024.',
      note: 'GLP-1 RA’larda risk bazlı devam, 24 saat sıvı diyet ve Gastrik USG yaklaşımı.',
    },
    {
      type: 'guideline',
      citation:
        'Thompson A, Fleischmann KE, Smilowitz NR, et al. 2024 AHA/ACC/ACS/ASNC/HRS/SCA/SCCT/SCMR/SVM Guideline for Perioperative Cardiovascular Management for Noncardiac Surgery. Circulation / JACC. 2024.',
      note: 'SGLT2i 3–4 gün kesme ve perioperatif kardiyovasküler risk değerlendirmesi.',
    },
    {
      type: 'trial',
      citation:
        'NICE-SUGAR Study Investigators; Finfer S, Chittock DR, Su SY, et al. Intensive versus conventional glucose control in critically ill patients. N Engl J Med. 2009;360(13):1283–1297.',
      note: 'n=6.104 RKÇ: 81–108 vs <180 mg/dL hedefinde 90 günlük mortalite %27,5 vs %24,9; ağır hipoglisemi %6,8 vs %0,5.',
    },
    {
      type: 'trial',
      citation:
        'Umpierrez GE, Smiley D, Jacobs S, et al. Randomized study of basal-bolus insulin therapy in the inpatient management of patients with type 2 diabetes undergoing general surgery (RABBIT 2 Surgery). Diabetes Care. 2011;34(2):256–261.',
      note: 'Bazal-bolus rejimiyle post-op komplikasyonlarda anlamlı azalma (%8,6 vs %24,3).',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Endocrine Disease (Diabetes Mellitus).',
      note: 'Stiff Joint (Prayer Sign), diyabetik otonomik nöropati, sessiz iskemi ve gastroparezi fizyopatolojisi.',
    },
  ],
};
