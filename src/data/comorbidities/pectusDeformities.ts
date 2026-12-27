import { ComorbidityDefinition } from '../../types/comorbidities';

export const pectusDeformities: ComorbidityDefinition = {
  id: 'pectus-deformities',
  name: 'Pektus Deformiteleri (Pektus Ekskavatum ve Pektus Karinatum)',
  englishName:
    'Pectus Deformities — Pectus Excavatum (Funnel Chest) & Pectus Carinatum (Pigeon Chest) — Haller Index, RV Compression, Marfan Screening & Nuss Bar Considerations',
  shortCode: 'Pektus (PE / PK)',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['kardiyovaskuler'],
  aliases: [
    'Pektus Deformiteleri',
    'Pectus Deformities',
    'Pektus Ekskavatum',
    'Pectus Excavatum',
    'Kunduracı Göğsü',
    'Funnel Chest',
    'Pektus Karinatum',
    'Pectus Carinatum',
    'Güvercin Göğsü',
    'Pigeon Chest',
    'Haller İndeksi',
    'Haller Index',
    'Nuss Prosedürü',
    'Nuss Barı',
    'MIRPE',
    'Ravitch Prosedürü',
    'Kriyoablasyon',
    'Sağ Ventrikül Basısı',
  ],
  tags: [
    { label: 'Asıl Sorun Akciğerden Çok SAĞ KALP BASISI (Haller > 3,25 · Preload Bağımlı)', tone: 'indigo' },
    { label: 'Prone Pozisyonda Sternum Basısı = Akut Obstrüktif Şok · Marfan / Noonan Tara', tone: 'rose' },
    { label: 'Nuss Barlı Hastada Defibrilasyon Pedleri ÖN–ARKA (AP) · KPR Zor · MRI Kartı Bak', tone: 'amber' },
    { label: 'Nuss Ağrı Yönetimi: Kriyoablasyon + ESP / Epidural · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'Textbook & Kılavuz · APSA / ERAS Pectus Excavatum · AHA/ERC Nuss Bar Defibrilasyon & KPR · Stoelting’s 8. Baskı · Miller’s 10. Baskı',
  summary:
    'Pektus deformiteleri en sık görülen konjenital ön göğüs duvarı anomalileridir: Pektus Ekskavatum (“kunduracı göğsü”, ~%90 — sternumun arkaya çökmesi) ve Pektus Karinatum (“güvercin göğsü”, ~%10 — sternumun öne çıkması). Pektus Karinatum çoğunlukla kozmetik olup belirgin kardiyopulmoner bozukluk nadirdir; buna karşılık ağır Pektus Ekskavatumda (Toraks BT/MR’da Haller indeksi > 3,25) klinik tablonun ana belirleyicisi hafif restriktif akciğer kısıtlanmasından çok, çökmüş sternumun doğrudan sağ atriyum ve sağ ventrikül serbest duvarına yaptığı mekanik basıdır (diyastolik dolum kısıtlanması, atım hacmi ↓, mitral kapak prolapsusu %15–20, EKG’de sağ aks/yalancı Brugada/RBBB). Her hastada Marfan sendromu (aort kökü!), Noonan sendromu (pulmoner stenoz / HCM), Ehler–Danlos ve eşlik eden skolyoz (%15–25) taranmalıdır. Göğüs dışı cerrahilerde temel kurallar: sıkışmış sağ kalpte övolemi ve düşük–orta PEEP koruması, prone pozisyonda sternuma bası yaptırmama, Nuss metal barı taşıyan hastalarda defibrilasyon pedlerini mutlaka ön–arka (AP) yerleştirme ve implant MRI güvenliğini doğrulamadır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — SAĞ KALP BASISI, PRONE ŞOK, MARFAN VE NUSS BARI',
    message:
      '1) AĞIR PEKTUS EKSKAVATUMDA (HALLER > 3,25) PRONE (YÜZÜSTÜ) POZİSYONDA GÖĞÜS YASTIKLARI ÇÖKMÜŞ STERNUMA BASARSA SAĞ VENTRİKÜL ÇIKIŞ YOLU KAPANIR VE ANİ OBSTRÜKTİF ŞOK / ARREST GELİŞİR — YASTIKLARI OMUZ/PEKTORAL VE İLİAK KRESTLERE YERLEŞTİR, STERNUM BOŞTA KALSIN! 2) HER PEKTUS HASTASINDA MARFAN (AORT KÖKÜ DİLATASYONU / DİSEKSİYON) VE NOONAN (PULMONER STENOZ / HCM) SENDROMUNU DIŞLA! 3) GÖĞSÜNDE METAL NUSS BARI BULUNAN HASTADA ACİL DEFİBRİLASYON PEDLERİNİ ÖN–YAN (AL) DEĞİL MUTLAKA ÖN–ARKA (AP) YERLEŞTİR (METAL BAR AKIMI KISA DEVRE YAPAR!) VE KPR GÖĞÜS KOMPRESYONUNUN ÇOK DAHA YÜKSEK GÜÇ GEREKTİRECEĞİNİ BİL! 4) NUSS DÜZELTME CERRAHİSİNDE RETROSTERNAL BAR GEÇİŞİ SIRASINDA KALP / PERİKARD / İNTERNAL MAMMARY ARTER YARALANMASI RİSKİ NEDENİYLE GENİŞ DAMAR YOLU VE CROSS-MATCH KAN ODADA HAZIR OLMALIDIR!',
  },
  cockpitHighlights: [
    {
      label: 'Şiddet ve Fizyoloji',
      value: 'Haller > 3,25 · Sağ Kalp Basısı',
      detail: 'SFT çoğu zaman normal/hafif restriktif; asıl sorun sağ atriyum/RV mekanik basısı, preload bağımlılığı ve MVP (%15–20).',
      tone: 'indigo',
    },
    {
      label: 'Sendromik Tarama',
      value: 'Marfan · Noonan · Skolyoz %20',
      detail: 'Aort kökü (Marfan), pulmoner stenoz/HCM/kanama (Noonan) ve eşlik eden skolyozu pre-op mutlaka kontrol et!',
      tone: 'rose',
    },
    {
      label: 'Nuss Metal Barı Güvenliği',
      value: 'AP Defibrilasyon · MRI Kartı',
      detail: 'Nuss barı varken AP ped konumu şart! KPR kompresyonu dirençlidir; paslanmaz çelik vs titanyum MRI uyumu doğrulanır.',
      tone: 'amber',
    },
    {
      label: 'Nuss / Ravitch Analjezisi',
      value: 'Kriyoablasyon + ESP / Epidural',
      detail: 'En ağrılı göğüs duvarı cerrahilerinden! T3–T7 kriyoablasyon (etkisi 24–48 sa) + ilk 48 saat köprü blok/epidural.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Haller İndeksi ve Sağ Kalp Basısı Fizyolojisi: Toraks BT veya MR’da en geniş iç transvers göğüs çapının en dar sternovertebral mesafeye bölünmesiyle hesaplanan Haller indeksi normalde < 2,5’tir; > 3,25 ağır Pektus Ekskavatum ve cerrahi endikasyon eşiğidir. Arkaya çökmüş sternum kalbi sola ve arkaya iter, doğrudan sağ atriyum ve sağ ventrikül serbest duvarına bası yaparak diyastolik dolumu ve atım hacmini (özellikle dik pozisyonda ve egzersizde!) kısıtlar. İndüksiyonda hipovolemi, hızlı vazodilatasyon veya yüksek PEEP sıkışmış sağ kalbin dolumunu kolayca bozabilir.',
    'Akciğer Mekaniği ve Egzersiz İntoleransı: Çoğu hastada istirahat SFT’si normal veya yalnızca hafif restriktiftir (FVC ve TLC %70–85); egzersiz dispnesi ve düşük VO₂max esas olarak akciğer hacim kaybından değil sağ ventrikül basısına bağlı kardiyak debi artış yetersizliğinden kaynaklanır.',
    'EKG Değişiklikleri ve Aritmiler: Kalbin sola yer değiştirmesi ve rotasyonu nedeniyle V1’de negatif P dalgası, inkomplet RBBB, sağ aks deviasyonu, inferior/prekordiyal ST-T değişiklikleri ve hatta tip 1/2 Brugada’yı taklit eden “yalancı Brugada (Brugada fenokopisi)” paternleri görülebilir; ayrıca mitral kapak prolapsusu (%15–20) ve supraventriküler/ventriküler ektopi sıktır.',
    'Sendromik Birliktelikler: Pektus Ekskavatum ve Karinatum hastalarının bir kısmında Marfan sendromu (aort anevrizması/diseksiyonu, spontan pnömotoraks, dural ektazi), Ehler–Danlos sendromu (vasküler/doku kırılganlığı), Noonan sendromu (pulmoner stenoz, hipertrofik kardiyomiyopati, koagülasyon/trombosit defekti, zor hava yolu) ve %15–25 oranında eşlik eden torasik skolyoz bulunur.',
  ],
  severityClassification: {
    title: 'Pektus Deformiteleri Klinik Sınıflaması ve Perioperatif Risk Matrisi',
    rows: [
      {
        stage: 'Hafif–Orta Pektus Ekskavatum (Haller < 3,25) veya İzole Pektus Karinatum',
        criteria:
          'Asemptomatik veya minimal efor kısıtlılığı, EKO’da belirgin sağ kalp basısı yok, sendromik (Marfan/Noonan) bulgu yok',
        anestheticImplication:
          'Göğüs dışı cerrahilerde düşük risk — standart anestezi güvenli! Yine de EKG’deki pozisyonel RBBB/ST-T değişiklikleri ve varsa MVP not edilir.',
      },
      {
        stage: 'Ağır Pektus Ekskavatum (Haller > 3,25 · EKO’da Sağ Kalp Basısı)',
        criteria:
          'EKO/Kardiyak MR’da sağ atriyum/RV serbest duvar girintisi/basısı, egzersiz dispnesi, çarpıntı, MVP, hafif–orta restriktif SFT',
        anestheticImplication:
          'Preload bağımlı sağ kalp! Hipovolemiden, hızlı Propofol bolusundan, yüksek spinalden ve yüksek PEEP’ten (> 6–8 cmH₂O) kaçın! Prone pozisyonda sternuma bası YASAK (akut obstrüktif şok!).',
      },
      {
        stage: 'Göğsünde Yerinde Metal Nuss Barı Bulunan Hasta (Göğüs Dışı Cerrahi / Acil)',
        criteria:
          'Son 2–4 yıl içinde Nuss prosedürü geçirmiş, sternum arkasında 1–3 adet metal (paslanmaz çelik veya titanyum) bar ve yan stabilizatör taşıyan hasta',
        anestheticImplication:
          'Acil defibrilasyonda pedler MUTLAKA ÖN–ARKA (AP)! KPR kompresyonu çok dirençli/bar yer değiştirebilir; koter/topraklama plağı bardan uzağa konur; MRI öncesi barın titanyum/paslanmaz çelik MR-koşulluluk kartı doğrulanır!',
      },
      {
        stage: 'Sendromik Pektus (Marfan · Ehler–Danlos · Noonan · Eşlik Eden Ağır Skolyoz)',
        criteria:
          'Uzun ince habitus/araknodaktili/aort kökü dilatasyonu (Marfan), kısa boy/yele boyun/pulmoner stenoz/HCM/kanama eğilimi (Noonan), eklem hipermobilitesi (EDS)',
        anestheticImplication:
          'ALTTA YATAN SENDROM YÖNETİMİ ÖNCELİKLİDİR! Marfan: aort kökü EKO/BT + sıkı KB/β-bloker kontrolü + spontan pnömotoraks uyanıklığı! Noonan: EKO + koagülasyon/trombosit profili + zor hava yolu hazırlığı!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Pektus Ekskavatumda Önce Sağ Kalp Basısını (EKO) ve Sendromları (Marfan / Noonan) Dışla',
      content:
        'Ağır Pektus Ekskavatumda (Haller > 3,25) asıl fizyolojik sorun akciğer değil mekanik olarak sıkışmış sağ atriyum ve sağ ventriküldür. Preoperatif EKO ile sağ kalp basısı, mitral kapak prolapsusu ve özellikle Marfan sendromu (aort kökü!) ile Noonan sendromu (pulmoner stenoz / HCM) mutlaka taranmalıdır.',
    },
    {
      number: 2,
      title: 'Ağır Pektus Ekskavatumda Prone Pozisyonda Sternumu Boşta Bırak — Akut Obstrüktif Şoku Önle',
      content:
        'Yüzüstü (prone) ameliyatlarda göğüs destek yastıklarının doğrudan çökmüş sternuma yaslanması, zaten daralmış olan sternovertebral mesafeyi tamamen kapatarak sağ ventrikül dolumunu ve çıkış yolunu tıkayıp ani refrakter şoka yol açar! Destekleri omuz/pektoral bölge ve iliak krestlere yerleştir, indüksiyon sonrası prone çevirirken arteriyel/NIBP ve EtCO₂’yi saniye saniye izle.',
    },
    {
      number: 3,
      title: 'Preload Bağımlı Sağ Kalbi Koru: Övolemi, Yavaş İndüksiyon ve Düşük–Orta PEEP (4–6 cmH₂O)',
      content:
        'Sıkışmış sağ ventrikül, kardiyak tamponada benzer biçimde ön yüke (preload) duyarlıdır. Uzun açlık hipovolemisini düzelt, indüksiyon ajanlarını yavaş titre et, yüksek PEEP’ten (> 6–8 cmH₂O) ve ani sempatik blok yapan yüksek tek-doz spinalden kaçın.',
    },
    {
      number: 4,
      title: 'Nuss Metal Barı Taşıyan Hastada Özel Güvenlik: Ön–Arka (AP) Defibrilasyon, KPR ve MRI Kartı',
      content:
        'Nuss barları genellikle 2–4 yıl göğüste kalır. Bu hastalar apandisit, travma veya ortopedik cerrahi için geldiğinde: (1) Defibrilatör/kardiyoversiyon pedleri mutlaka ÖN–ARKA (AP) konmalıdır (ön–yan yerleştirmede metal bar akımı kalpten uzağa şantlar!), (2) KPR göğüs kompresyonu ciddi mekanik direnç gösterir (barın çıkarılması gerekebilir), (3) Monopolar koter plağı barlardan uzak uyluğa yerleştirilir, (4) MRI öncesi bar alaşımı (titanyum vs çelik) implant kartından doğrulanır!',
    },
    {
      number: 5,
      title: 'Santral Venöz Kateter ve EKG Yorumunda Yer Değiştirmiş Kalp Anatomisini Hesaba Kat',
      content:
        'Ağır Pektus Ekskavatumda kalp ve mediastinal yapılar sola kaydığı için santral venöz kateterizasyonda mutlaka USG rehberliği ve intrakaviter EKG / floroskopi ile uç doğrulaması yapılır. EKG’deki V1 negatif P, inkomplet RBBB veya yalancı Brugada görünümünü akut iskemi / gerçek Brugada’dan ayırmak için eski EKG ve EKO ile karşılaştır.',
    },
    {
      number: 6,
      title: 'Düzeltici Nuss / Ravitch Cerrahisinde İki Büyük Hedef: Retrosternal Kanama Hazırlığı ve Multimodal Kriyo-Analjezi',
      content:
        'Nuss barı sternum arkasından geçirilirken nadir ama ölümcül sağ atriyum/sağ ventrikül/perikard veya internal mammary arter yaralanması gelişebilir → 2 geniş IV erişim ve cross-match eritrosit odada hazır! Postoperatif ağrı çok şiddetlidir → güncel standart intraoperatif interkostal sinir kriyoablasyonu (T3–T7) + ilk 48 saat köprü ESP / pektoral blok veya torasik epiduraldir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sağ Ventrikül Ön Yükü (Preload) ve OAB',
      direction: 'stable',
      target: 'Övolemi (açlık açığını kapat) · OAB ≥ 65 mmHg (hipotansiyonda Fenilefrin / Noradrenalin)',
      rationale:
        'Mekanik olarak sıkışmış sağ atriyum ve sağ ventrikül tamponad benzeri biçimde hipovolemiye ve ani vazodilatasyona çok hassastır.',
    },
    {
      parameter: 'Ventilasyon ve PEEP',
      direction: 'down',
      target: 'VT 6–8 mL/kg PBW · Düşük–orta PEEP (4–6 cmH₂O) · N₂O ✕ (Nuss/Marfan’da pnömotoraks!)',
      rationale:
        'Yüksek intratorasik basınç sıkışmış sağ kalbe venöz dönüşü azaltır; Marfan ve torakoskopik Nuss cerrahisinde N₂O pnömotoraksı büyütür.',
    },
    {
      parameter: 'Kalp Hızı ve Ritim',
      direction: 'stable',
      target: 'Sinüs ritmi · Aşırı taşikardi ve derin bradikardiden kaçın',
      rationale:
        'Kısıtlı diyastolik dolum nedeniyle aşırı taşikardi dolumu bozar; bar yerleştirme/çevirme sırasında vagal bradikardi gelişebilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Nuss Metal Barlı Hastada Ön–Yan (Anterolateral) Defibrilasyon Pedi Yerleşimi',
        detail:
          'Göğüs duvarını boydan boya geçen metal bar ve yan stabilizatörler ön–yan yerleştirilen pedler arasında elektriksel kısa devre / şant oluşturarak miyokarda ulaşan defibrilasyon enerjisini düşürür ve yanık yapabilir.',
        alternative: 'Pedleri mutlaka ÖN–ARKA (anteroposterior — AP) konumda ve barlardan olabildiğince uzakta yerleştir.',
      },
      {
        agent: 'Nuss Cerrahisinde, Pnömotoraks Riskinde veya Marfan Eşlik Eden Pektusta Azot Protoksit (N₂O)',
        detail:
          'Nuss prosedüründe rezidüel pnömotoraksı (veya Marfan’da apikal bülleri) hızla genişleterek tansiyon pnömotoraksa yol açar.',
        alternative: 'O₂ / hava karışımı + Sevofluran veya Propofol TIVA.',
      },
      {
        agent: 'Ağır Pektus Ekskavatumda (Sağ Kalp Basılı) Kontrolsüz Hızlı Yüksek Doz Propofol Bolusu veya Yüksek PEEP',
        detail:
          'Ani venodilatasyon + yüksek intratorasik basınç sıkışmış sağ ventrikül dolumunu hızla çökertir.',
        alternative: 'Yavaş titre indüksiyon (veya Etomidat/Ketamin) + övolemi + düşük–orta PEEP (4–6 cmH₂O).',
      },
    ],
    caution: [
      {
        agent: 'Noonan Sendromu Eşlik Eden Pektus Hastasında NSAİİ ve Nöraksiyel Blok',
        detail:
          'Noonan sendromunda faktör XI eksikliği, von Willebrand benzeri defekt veya trombosit disfonksiyonu (%20–50) bulunabilir — nöraksiyel blok ve NSAİİ öncesi mutlaka ayrıntılı kanama öyküsü ve koagülasyon/trombosit profili kontrol et!',
      },
      {
        agent: 'Nuss Prosedüründe Tek Başına İnterkostal Kriyoablasyon (İlk 48 Saat Köprü Analjezisiz!)',
        detail:
          'Kriyoablasyon (−60 ila −70 °C) mükemmel uzun dönem analjezi (1–3 ay) sağlar ancak tam analjezik etkisi 24–48 saatte oturur; ilk 48 saatte köprü ESP/pektoral blok, kateter veya multimodal IV analjezi verilmezse şiddetli akut ağrı gelişir!',
      },
      {
        agent: 'Yüksek Doz Kas Gevşetici / Opioid + Benzodiazepin (Nuss Post-Op Spastik Göğüs Ağrısında)',
        detail:
          'Pektoral kas spazmında kısa süreli düşük doz Diazepam/Metokarbamol kullanılıyorsa opioid ile sinerjik solunum depresyonu açısından sürekli SpO₂/sedasyon izlemi şarttır.',
      },
    ],
    preferred: [
      {
        agent: 'Multimodal Analjezi + Rejyonal Göğüs Duvarı Blokları (ESP / Pektoral / Serratus) veya Torasik Epidural',
        detail:
          'Özellikle Nuss/Ravitch cerrahisinde (ve göğüs/üst batın cerrahilerinde) opioid yükünü azaltır, derin nefes ve erken mobilizasyonu sağlar.',
      },
      {
        agent: 'Sevofluran veya Propofol + Remifentanil / Fentanil + Deksmedetomidin',
        detail:
          'Hemodinamik kontrolü koruyarak sakin ve öksürüksüz uyanma sağlar (Nuss sonrası şiddetli öksürük bar kaymasına ve ağrı krizine yol açabilir!).',
      },
      {
        agent: 'Parasetamol + Kısa Süreli NSAİİ (Ketorolak / İbuprofen — Noonan Kanama Diyatezi Yoksa!)',
        detail:
          'Göğüs duvarı periostal/müsküloskeletal ağrısında opioid ihtiyacını belirgin biçimde düşürür.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Marfan veya Noonan Şüpheli Pektus Hastasında Aort Kökü / Kalp EKO’sunun veya Kanama Profilinin Yapılmamış Olması',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · EKO (AORT / RV / KAPAK) TAMAMLA',
      detail:
        'Özellikle Marfan sendromunda gizli aort kökü anevrizması/diseksiyon riski ve Noonan’da pulmoner stenoz/HCM/kanama bozukluğu dışlanmadan elektif cerrahiye alınmaz.',
    },
    {
      condition: 'İzole, Asemptomatik veya EKO ile Değerlendirilmiş Stabil Pektus Ekskavatum / Karinatum',
      decision: 'proceed',
      decisionLabel: 'POZİSYONLAMA VE PRELOAD ÖNLEMLERİYLE İLERLENEBİLİR',
      detail:
        'Göğüs dışı elektif cerrahiler güvenle yapılabilir; ağır PE’de (Haller > 3,25) prone pozisyondan kaçınma/özel destek ve Nuss barı varsa AP defibrilasyon/MRI kuralları uygulanır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Deformite Tipi ve Nuss Barı Sorgulaması: Pektus Ekskavatum mu Karinatum mu? Daha önce Nuss/Ravitch ameliyatı geçirmiş mi, göğsünde hâlâ metal bar var mı (varsa implant kartı: titanyum vs paslanmaz çelik, yerleştirme tarihi)?',
        'Kardiyopulmoner ve Sendromik Muayene: Efor dispnesi, dik pozisyonda çarpıntı/presenkop, Marfan fenotipi (uzun boy, araknodaktili, yüksek damak, lens öyküsü), Noonan fenotipi (yele boyun, kısa boy, kolay morarma), eşlik eden skolyoz ve hava yolu muayenesi.',
      ],
      diagnosticsAndLabs: [
        '12 Derivasyonlu EKG: Pozisyonel RBBB, sağ aks, V1 negatif P veya yalancı Brugada paternini bazal olarak kaydet!',
        'Transtorasik EKO (Ağır PE, Semptom veya Sendrom Şüphesinde): Sağ atriyum/RV mekanik basısı, RV sistolik fonksiyonu, mitral kapak prolapsusu (MVP), aort kökü çapı (Marfan!) ve pulmoner kapak/LVH (Noonan!).',
        'Seçilmiş Vakada: Toraks BT/MR (Haller indeksi — yalnızca düzeltici cerrahi veya ağır semptomda), SFT (belirgin dispne veya eşlik eden skolyoz varsa) ve Noonan şüphesinde aPTT/PT/trombosit fonksiyonu.',
      ],
      optimizationAndConsults: [
        'Marfan/Noonan veya ciddi sağ kalp basısı/aritmi varsa Kardiyoloji konsültasyonu; Nuss prosedürü planlanıyorsa Göğüs/Çocuk Cerrahisi ile kriyoablasyon + köprü analjezi ve kan hazırlığı (2 Ü cross-match eritrosit) koordine edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Göğüs Dışı Cerrahiler: Uygun vakada periferik sinir bloğu veya dikkatli titre nöraksiyel teknik; genel anestezide yavaş titre indüksiyon, övolemi ve düşük–orta PEEP.',
        'Düzeltici Nuss Cerrahisi: Genel anestezi (genellikle tek lümen ETT + düşük basınçlı CO₂ torakoskopisi veya erişkinde seçilmiş OLV/çift lümen ETT) + kriyoablasyon / iki taraflı ESP bloğu veya torasik epidural.',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörüne ek: Ağır PE veya prone/majör cerrahide invaziv arteriyel kateter (sağ kalp basısına bağlı anlık KB düşüşünü saptamak için); Nuss cerrahisinde 2 geniş IV erişim (alt ekstremite + üst ekstremite), gerekirse arteriyel hat ve TEE hazır!',
        'Nuss Barlı Hastada: Monopolar koter plağını metal bardan uzağa (uyluk/kalça) yerleştir; defibrilatör gerekirse AP ped pozisyonu!',
      ],
      airwayManagement: [
        'İzole pektusta hava yolu çoğunlukla normaldir; ancak Marfan (yüksek damak/retrognati) veya Noonan (kısa yele boyun, mikrognati) eşlik ediyorsa zor hava yolu / video laringoskopi hazır bulundurulur.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: VT 6–8 mL/kg PBW, düşük–orta PEEP (4–6 cmH₂O — sıkışmış sağ kalbe venöz dönüşü koru!), N₂O kullanma (Nuss/Marfan pnömotoraks riski!).',
        'Prone Pozisyon Kuralı (Göğüs Dışı Omurga / Üroloji / Beyin Cerrahisi): Göğüs yastıklarını asla çökmüş sternumun üzerine koyma — omuz/pektoral ve iliak krest desteğiyle sternum tamamen boşta kalmalıdır; pozisyon değişiminde KB veya EtCO₂ aniden düşerse hastayı hemen sırtüstü çevir!',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz, sakin ekstübasyon (kantitatif TOFR ≥ 0,95 + Sugammadeks). Nuss cerrahisi sonrası rezidüel pnömotoraks kontrolü (su altı drenaj / akciğer grafisi) ve erken etkin analjezi sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Göğüs dışı rutin cerrahilerde standart PACU izlemi yeterlidir (ağır sağ kalp basılı veya sendromik olgularda yakın hemodinamik izlem). Nuss/Ravitch sonrası ilk 24 saat yakın SpO₂, ağrı skoru, akciğer grafisi (pnömotoraks/hemotoraks/bar pozisyonu) ve sedasyon izlemi yapılır.',
      ],
      analgesiaStrategy: [
        'Nuss/Ravitch ERAS Protokolü: İntraoperatif T3–T7 interkostal kriyoablasyon + ilk 48 saat köprü iki taraflı ESP/pektoral blok (veya torasik epidural) + saatli Parasetamol + NSAİİ (Ketorolak/İbuprofen) + gerekirse kısa süreli düşük doz kurtarma opioid ve kas spazmı yönetimi.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Nuss sonrası geç komplikasyonlar: Bar yer değiştirmesi (flipping — ani şiddetli ağrı/dispne!), geç hemotoraks/pnömotoraks, plevral efüzyon, perikardit / Dressler benzeri sendrom ve metal alerjisi (nikel!). Bar çıkarımı (2–4 yıl sonra) sırasında da nadir fakat ciddi kardiyak/damar adezyon kanaması riski nedeniyle geniş IV erişim ve kan grubu hazırlığı unutulmamalıdır!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pectus-nuss-bar-emergencies-mri',
      title: 'Göğsünde Metal Nuss Barı Olan Hastada 4 Hayati Güvenlik Kuralı (KPR · Defibrilasyon · MRI · Bar Çıkarımı)',
      badge: 'Acil Güvenlik · Nuss Barı',
      tone: 'rose',
      items: [
        '1. Defibrilasyon / Kardiyoversiyon (AP Ped Zorunluluğu!): Metal bar ve yan stabilizatörler ön–yan (anterolateral) pedler arasında düşük dirençli şant oluşturur → pedleri mutlaka ÖN–ARKA (anteroposterior — AP) yerleştir!',
        '2. Kardiyopulmoner Resüsitasyon (KPR): Sternum altındaki rijid metal bar standart 5–6 cm göğüs kompresyon derinliğine ciddi mekanik direnç gösterir; daha yüksek kompresyon gücü gerekir (etkin perfüzyon sağlanamazsa deneyimli ekipçe acil bar çıkarma gerekebilir — hastanın bar taşıdığı medikal bileklik/kayıtla bilinmelidir).',
        '3. MRI Güvenliği: Çoğu modern titanyum bar 1,5 T / 3 T MR-koşulludur ancak bazı paslanmaz çelik barlar ısınma ve artefakt riski taşır → elektif MRI öncesi implant kartı/üretici onayı mutlaka kontrol edilir.',
        '4. Bar Çıkarımı (Bar Removal) Hafife Alınmamalıdır!: 2–4 yıl sonra yapılan “kısa günübirlik” bar çıkarımı sırasında bile retrosternal adezyonlara bağlı masif kalp/internal mammary arter kanaması bildirilmiştir → en az 2 geniş IV erişim, kan grubu/type-and-screen ve acil sternotomi/torakotomi hazırlığı ile yapılmalıdır!',
      ],
    },
    {
      id: 'pectus-nuss-surgery-cryo-analgesia',
      title: 'Düzeltici Cerrahi (Nuss / Ravitch) Anestezisi ve Modern Multimodal Kriyo-Analjezi',
      badge: 'ERAS · Kriyoablasyon · ESP',
      tone: 'indigo',
      items: [
        'Nuss (MIRPE) vs Ravitch: Nuss prosedürü iki yan toraks insizyonundan torakoskopi eşliğinde kavisli metal barın sternum arkasından geçirilip 180° döndürülmesiyle yapılan minimal invaziv düzeltmedir (kıkırdak rezeksiyonu yok, daha kısa ama çok şiddetli post-op ağrı!). Ravitch ise açık kostal kıkırdak rezeksiyonu + sternal osteotomidir (ağır asimetrik veya Pektus Karinatum olgularında).',
        'İntraoperatif Bar Geçişi Anı (En Kritik Dakika): Bar sternum altından geçerken sağ atriyum/RV/perikard veya internal mammary arter yaralanması gelişebilir; bar 180° çevrildiğinde ise hem geçici vagal bradikardi/aritmi hem de serbestleşen sağ kalp sayesinde ani kardiyak debi artışı görülebilir.',
        'Modern ERAS Analjezi Standardı (APSA / Çok Merkezli Veriler): Torakoskopik T3–T7 interkostal sinir kriyoablasyonu hastanede kalış süresini 4–5 günden 1–2 güne, opioid tüketimini ise > %50–70 düşürür! Kriyoablasyonun etkisi 24–48 saatte tam oturduğu için ilk 48 saat mutlaka iki taraflı ESP bloğu, pektoral/interkostal blok (veya kriyoablasyon yapılmadıysa T5–T7 torasik epidural) + Parasetamol + NSAİİ ile köprü analjezi kurulur.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Pektus Ekskavatum Kriz Protokolü: Prone Pozisyonda Obstrüktif Şok veya Nuss Bar Geçişinde Masif Kanama',
    subtitle: 'Ani Hemodinamik Çöküş veya Kardiyak Yaralanmada İlk 60 Saniye',
    triggers: [
      'Ağır Pektus Ekskavatumda (Haller > 3,25) prone pozisyonda sternuma bası sonrası sağ ventrikül tıkanması',
      'Nuss barı geçişi veya bar çıkarımı sırasında kalp / perikard / internal mammary arter yaralanması',
      'Torakoskopi / CO₂ insüflasyonu veya Marfan bül rüptürüne bağlı tansiyon pnömotoraks',
    ],
    recognition: [
      'Prone çevirme anında ani derin hipotansiyon, hızla düşen EtCO₂ (< 15–20 mmHg) ve taşikardi/bradikardi (obstrüktif şok!)',
      'Nuss bar geçişi/çıkarımı sırasında ani şok, torakoskopide aktif kanama veya hızla dolan göğüs dreni / tamponad',
      'Yüksek hava yolu basıncı + tek taraflı solunum sesi kaybı + hipotansiyon (tansiyon pnömotoraks)',
    ],
    immediateSteps: [
      '1. PRONE POZİSYONDA ANİ ŞOK (GÖĞÜS DIŞI CERRAHİ): Ameliyatı hemen durdur, sternuma basan yastıkları derhal boşalt ve hastayı hızla SUPİNE (sırtüstü) çevir! %100 O₂ ver, PEEP’i sıfırla/düşür (4 cmH₂O), IV sıvı bolusu + Fenilefrin/Noradrenalin uygula — sternum basısı kalktığında hemodinami saniyeler içinde toparlanır!',
      '2. NUSS BARI GEÇİŞİNDE / ÇIKARIMINDA MASİF KANAMA VEYA TAMPONAD: YARDIM ÇAĞIR + MASİF TRANSFÜZYON (1:1:1)! Acil sternotomi / anterior torakotomi ve gerekirse Kardiyovasküler Cerrahi / KPB ekibini aktive et; iki geniş IV hattan hızlı kan/sıvı resüsitasyonu + TXA + kalsiyum ver; perikard tamponadında cerrahi dekompresyon!',
      '3. TANSİYON PNÖMOTORAKS: CO₂ torakoskopi insüflasyonunu durdur, N₂O kapalı tut, %100 O₂ ver ve cerrahla anında plevral dekompresyon / göğüs tüpü sağla!',
      '4. NUSS BARLI HASTADA KARDİYAK ARREST: Defibrilasyon pedlerini MUTLAKA ÖN–ARKA (AP) yapıştır, yüksek güçlü göğüs kompresyonu uygula ve etkin KPR sağlanamıyorsa cerrahi bar çıkarma setini aktive et!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=kyphoscoliosis',
    portalEmergencyLabel: 'Kifoskolyoz (Eşlik Eden Omurga Deformitesi) Protokolünü Aç',
  },
  quickChecklist: [
    'Pektus tipi (Ekskavatum vs Karinatum), Haller indeksi (> 3,25?) ve göğüste mevcut metal Nuss barı (implant kartı / MRI uyumu) sorgulandı',
    'Marfan (aort kökü), Noonan (pulmoner stenoz / HCM / kanama profili) ve eşlik eden skolyoz (%15–25) tarandı',
    'Ağır Pektus Ekskavatumda EKO (sağ kalp basısı / MVP) ve bazal EKG (pozisyonel RBBB / yalancı Brugada) görüldü',
    'Preload bağımlı sağ kalp için övolemi, yavaş titre indüksiyon ve düşük–orta PEEP (4–6 cmH₂O) planlandı; prone pozisyonda sternum boşta bırakıldı',
    'Nuss barlı hastada AP defibrilasyon pedi kuralı ve koter plağının bardan uzak yerleşimi teyit edildi',
    'Nuss / Ravitch cerrahisinde 2 geniş IV + cross-match kan hazırlandı; kriyoablasyon + ilk 48 saat köprü ESP / epidural analjezi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Kifoskolyoz — Kifoz ve Skolyoz (%15–25 Birliktelik)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Komorbidite',
    },
    {
      label: 'Asfiksiyan Torasik Distrofi — Jeune Sendromu (ORPHA:474)',
      href: '#arac=comorbidities&sub=jeune-syndrome',
      badge: 'Öksüz · Toraks',
    },
    {
      label: 'Poland Sendromu (ORPHA:2911 · Pektoralis & Kosta Defekti)',
      href: '#arac=comorbidities&sub=poland-syndrome',
      badge: 'Öksüz · Toraks',
    },
    {
      label: 'Preoperatif Pulmoner Risk & SFT Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-Op',
    },
    {
      label: 'Sağ Dal Bloğu / Brugada (Pektus EKG Ayırıcı Tanısı)',
      href: '#arac=comorbidities&sub=brugada-syndrome',
      badge: 'EKG',
    },
    {
      label: 'Pulmoner Stenoz (Noonan Sendromu Bağlamı)',
      href: '#arac=comorbidities&sub=pulmonic-stenosis',
      badge: 'Komorbidite',
    },
    {
      label: 'Traneksamik Asit (TXA — Kanama Koruması)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Jaroszewski DE, Velazco CS, Pulivarthi VSKK, et al. Cardiopulmonary Function in Thoracic Wall Deformities: What Do We Really Know? Eur J Pediatr Surg. 2018;28(4):327-346.',
      type: 'trial',
      note: 'Pektus Ekskavatumda Haller indeksi > 3,25 ile sağ atriyum/RV mekanik basısı, atım hacmi kısıtlanması ve düzeltme sonrası kardiyopulmoner iyileşme.',
    },
    {
      citation:
        'Daemen JHT, de Loos ER, Vissers YLJ, et al. Intercostal nerve cryoablation versus thoracic epidural for postoperative analgesia following pectus excavatum repair: a systematic review and meta-analysis. Interact Cardiovasc Thorac Surg. 2020;31(4):486-498.',
      type: 'trial',
      note: 'Nuss prosedüründe interkostal sinir kriyoablasyonunun hastanede yatış süresini ve opioid tüketimini torasik epidurale kıyasla anlamlı azalttığını gösteren meta-analiz.',
    },
    {
      citation:
        'Zallen GS, Glick PL. Miniature access pectus excavatum repair: lessons we have learned & Zoeller GK, et al. Cardiopulmonary resuscitation and defibrillation in patients with Nuss bars. J Pediatr Surg / Resuscitation.',
      type: 'trial',
      note: 'Nuss metal barı taşıyan hastalarda ön–arka (AP) defibrilasyon pedi zorunluluğu, KPR kompresyon direnci ve bar geçişi/çıkarımı kanama güvenliği.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Pectus Excavatum, Pectus Carinatum, Marfan & Noonan Syndromes.',
      type: 'textbook',
      note: 'Göğüs ön duvarı deformitelerinde sağ kalp basısı, prone pozisyon riskleri, sendromik tarama ve perioperatif anestezi ilkeleri.',
    },
  ],
};
