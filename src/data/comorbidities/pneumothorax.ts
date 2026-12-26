import { ComorbidityDefinition } from '../../types/comorbidities';

export const pneumothorax: ComorbidityDefinition = {
  id: 'pneumothorax',
  name: 'Pnömotoraks (Primer · Sekonder / Büllöz · Travmatik / Okült · İyatrojenik · Kapnotoraks)',
  englishName:
    'Pneumothorax — Primary & Secondary Spontaneous, Bullous Lung, Traumatic / Occult Pneumothorax, Iatrogenic, Laparoscopic Capnothorax & Bronchopleural Fistula (BPF)',
  shortCode: 'Pnömotoraks',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['kardiyovaskuler'],
  aliases: [
    'Pnömotoraks',
    'Pneumothorax',
    'Tansiyon Pnömotoraks',
    'Tension Pneumothorax',
    'Spontan Pnömotoraks',
    'Primer Spontan Pnömotoraks',
    'Sekonder Spontan Pnömotoraks',
    'Okült Pnömotoraks',
    'Occult Pneumothorax',
    'Travmatik Pnömotoraks',
    'İyatrojenik Pnömotoraks',
    'Kapnotoraks',
    'Capnothorax',
    'Büllöz Akciğer',
    'Bül',
    'Bronkoplevral Fistül',
    'BPF',
    'Lung Point',
    'Barkod İşareti',
    'Stratosfer İşareti',
    'Tüp Torakostomi',
    'Göğüs Tüpü',
    'N2O Yasağı',
  ],
  tags: [
    { label: 'N₂O KESİNLİKLE YASAK (%70 N₂O → 10 dk’da 2 Kat, 30 dk’da 3–4 Kat Hacim!)', tone: 'rose' },
    { label: 'PPV Öncesi Tüp Eşiği · Okült Pnömotoraks · Laparoskopik Kapnotoraks Farkı', tone: 'indigo' },
    { label: 'POCUS (Lung Sliding ✕ · Barkod · Lung Point) · ATLS 10e: 4.–5. İKA Ön–Orta Aksiller', tone: 'amber' },
    { label: 'BTS 2023 · EAST Okült Pnömotoraks · ATLS 10e · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · BTS Pleural Disease Guideline 2023 · ATLS 10. Baskı · EAST Occult Pneumothorax · Stoelting’s 8. Baskı · Miller’s 10. Baskı',
  summary:
    'Pnömotoraks, plevral boşluğa hava girmesiyle negatif intraplevral basıncın kaybolması, etkilenen akciğerin kollapsı ve pozitif basınçlı ventilasyon (PPV) altında hızla yaşamı tehdit eden tansiyon pnömotoraksa dönüşebilmesi nedeniyle anestezi pratiğinin en kritik göğüs komorbiditelerindendir. Perioperatif yönetim beş temel eksende şekillenir: (1) Azot protoksit (N₂O) kesin yasağı (%70 N₂O 10 dakikada boşluk hacmini 2 katına, 30–45 dakikada 3–4 katına çıkarır!); (2) Genel anestezi ve pozitif basınçlı ventilasyon öncesi hangi olguda (semptomatik, > %15–20, sekonder/büllöz, travmatik, laparoskopik) profilaktik göğüs tüpü şart, hangi çok küçük okült olguda yakın POCUS ve hazır tüple izlem yapılabileceğini ayırmak; (3) Mümkünse spontan solunumu koruyan rejyonal anestezi (plevral riskli supraklaviküler/paravertebral bloklar hariç!) seçmek; (4) Laparoskopik CO₂ kapnotoraksını gerçek akciğer yırtığından ayırt etmek; (5) Yatak başı akciğer USG (lung sliding kaybı, M-mod barkod işareti, lung point) ve güncel ATLS 10e (4.–5. interkostal aralık ön–orta aksiller hat) acil dekompresyon kurallarına hakim olmaktır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — N₂O YASAĞI, POZİTİF BASINÇ RİSKİ VE ATLS 10e DEKOMPRESYON',
    message:
      '1) AKTİF, OKÜLT, YAKIN DÖNEM GEÇİRİLMİŞ PNÖMOTORAKS VEYA DEV BÜLLÜ AKCİĞERDE AZOT PROTOKSİT (N₂O) KESİNLİKLE YASAKTIR — N₂O KANDA AZOTTAN 34 KAT DAHA ÇÖZÜNÜR OLDUĞUNDAN DAKİKALAR İÇİNDE BASİT PNÖMOTORAKSI ÖLÜMCÜL TANSİYON PNÖMOTORAKSA ÇEVİRİR! 2) POZİTİF BASINÇLI VENTİLASYON (PPV) EN KÜÇÜK PLEVRA DEFEKTİNİ TEK YÖNLÜ VALF MEKANİZMASIYLA HIZLA TANSİYONA SOKAR — SEMPTOMATİK, > %15–20, SEKONDER (KOAH / BÜLLÖZ), TRAVMATİK VEYA LAPAROSKOPİK VAKALARDA İNDÜKSİYON ÖNCESİ GÖĞÜS TÜPÜ YERLEŞTİR! 3) GÖĞÜS TÜPÜ OLAN HASTADA TRANSFER VE AMELİYAT SIRASINDA TÜPÜ ASLA UZUN SÜRELİ KLEMPLEME — SANİYELER İÇİNDE TANSİYON PNÖMOTORAKS VE ARREST GELİŞİR! 4) ERİŞKİNDE ACİL İĞNE / PARMAK DEKOMPRESYONU İÇİN GÜNCEL ATLS 10e İLK TERCİHİ 4.–5. İNTERKOSTAL ARALIK ÖN–ORTA AKSİLLER HATTIR! 5) LAPAROSKOPİK CO₂ KAPNOTORAKSINI GERÇEK PNÖMOTORAKSTAN AYIR — KAPNOTORAKSTA PNÖMOPERİTONYUMU AZALTIP PEEP (5–8 cmH₂O) EKLEMEK ÇOĞUNLUKLA GÖĞÜS TÜPÜ GEREKTİRMEDEN TABLOYU ÇÖZER!',
  },
  cockpitHighlights: [
    {
      label: 'N₂O Fiziği (Mutlak Yasak)',
      value: '34× Çözünürlük · 10 dk’da 2×',
      detail: '%70 N₂O 10 dakikada hacmi 2 katına, 30–45 dakikada 3–4 katına çıkarır → basit/okült pnömotoraksta ani tansiyon!',
      tone: 'rose',
    },
    {
      label: 'PPV Öncesi Tüp Kararı',
      value: 'Rejyonal > Tüp > Okült İzlem',
      detail: 'Semptomatik / > %15–20 / KOAH-bül / travma → indüksiyon öncesi tüp! Küçük okültte: hazır tüp + POCUS + düşük basınç.',
      tone: 'indigo',
    },
    {
      label: 'Yatak Başı POCUS (Radyografiden Üstün)',
      value: 'Sliding ✕ · Barkod · Lung Point',
      detail: 'Sırtüstü grafi okült pnömotoraksın %30–50’sini kaçırır! M-modda barkod/stratosfer işareti + lung point (%100 özgül!).',
      tone: 'amber',
    },
    {
      label: 'ATLS 10e ve Kapnotoraks',
      value: '4.–5. İKA Aksiller · CO₂ Emilir',
      detail: 'Erişkin dekompresyon: 4.–5. İKA ön–orta aksiller hat. Laparoskopik kapnotoraksta İAB düşür + PEEP uygula!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'N₂O Çözünürlük Fiziği (Neden Mutlak Kontrendike?): Azot protoksitin (N₂O) kan/gaz dağılım katsayısı (0,47), azotunkinden (0,014) yaklaşık 34 kat daha yüksektir. Bu nedenle kandan plevral hava boşluğuna giren N₂O hızı, boşluktan kana çıkan azot hızını 30 kat aşar: %50 N₂O ile plevral hava hacmi 2 katına, %75 N₂O ile 10 dakikada 2 katına ve 30–45 dakikada 3–4 katına çıkarak kapalı plevral boşlukta ölümcül basınç artışı yaratır.',
    'Pozitif Basınçlı Ventilasyon (PPV) ve Tansiyon Mekaniği: Spontan solunumda plevral basınç negatif kalırken, genel anestezide PPV her inspiryumda hava yolu basıncını pozitif yaparak visseral plevra yırtığından plevral boşluğa tek yönlü hava pompalar (valf mekanizması). İntraplevral basınç atmosferik basıncı aştığında mediasten karşı tarafa itilir, vena kava süperior ve inferior kıvrılıp tıkanır → venöz dönüş sıfırlanır ve akut obstrüktif şok / nabızsız elektriksel aktivite (NEA) gelişir!',
    'Laparoskopik Kapnotoraks vs Gerçek Pnömotoraks: Laparoskopik cerrahide (özellikle Nissen fundoplikasyonu, hiatal herni, nefrektomi, adrenalektomi, hepatik/diyafram cerrahisi) CO₂ gazı diyaframın doğumsal mikrodefektlerinden, özofageal hiatustan veya iyatrojenik küçük bir diyafram yırtığından plevraya geçerek kapnotoraks yapar. CO₂’nin kanda çözünürlüğü havaya göre > 20 kat yüksek olduğundan, akciğer parankimi sağlam kaldığı sürece pnömoperitonyum düşürülüp PEEP (5–8 cmH₂O) eklendiğinde hızla emilir!',
    'Bronkoplevral Fistül (BPF): Lobektomi/pnömonektomi, nekrotizan pnömoni, ampiyem veya travma sonrası ana bronş/distal hava yolu ile plevral boşluk arasında doğrudan bağlantı oluşur. Yüksek hava yolu basıncı tidal hacmin büyük kısmını fistülden kaçırarak hem hipoventilasyona hem de fistülün iyileşmemesine yol açar → düşük hava yolu basıncı, minimal PEEP, yüksek frekans veya ağır olguda çift lümen ETT ile bağımsız akciğer izolasyonu gerekir.',
  ],
  severityClassification: {
    title: '5 Pnömotoraks Alt Tipi — Yatak Başı Perioperatif Yönetim Matrisi',
    rows: [
      {
        stage: '1. Primer Spontan Pnömotoraks (PSP)',
        criteria:
          'Altta yatan akciğer hastalığı olmayan genç, uzun-ince, sigara/vaping içicisi; apikal subplevral bleb rüptürü (Marfan ve Birt–Hogg–Dubé sendromunu tara!) · BTS 2023: Stabil minimal semptomlu hastada konservatif veya iğne aspirasyonu mümkün',
        anestheticImplication:
          'Elektif cerrahi tam radyolojik düzelme + en az 1–2 hafta sonraya ertelenir! Acil cerrahide mümkünse spontan solunumlu rejyonal anestezi; genel anestezi/PPV şartsa ve > %15–20 / semptomatikse indüksiyon öncesi göğüs tüpü, N₂O kesinlikle ✕!',
      },
      {
        stage: '2. Sekonder Spontan Pnömotoraks (SSP) ve Büllöz Akciğer',
        criteria:
          'KOAH / ağır amfizem (en sık!), kistik fibrozis, İAH / bal peteği, PCP, lenfanjiyoleiyomiyomatozis (LAM) veya dev akciğer bülleri · Düşük solunum rezervi nedeniyle küçük hava bile ağır hipoksemi ve inatçı hava kaçağı yapar',
        anestheticImplication:
          'YÜKSEK TANSİYON VE HAVA KAÇAĞI RİSKİ! Aktif SSP’de genel anestezi öncesi (küçük olsa bile!) göğüs tüpü eşiği çok düşük tutulur! Dev büllü hastada N₂O ✕, düşük tepe/plato basıncı (< 25–28 cmH₂O), düşük PEEP ve agresif öksürükten kaçınma şart!',
      },
      {
        stage: '3. Travmatik ve Okült Pnömotoraks (Yalnızca Toraks BT’de Saptanan)',
        criteria:
          'Künt/penetran göğüs travması, kot kırıkları; sırtüstü akciğer grafisinde görünmeyen ancak BT’de saptanan “okült pnömotoraks” (travma hastalarının %5–8’i)',
        anestheticImplication:
          'EAST Kılavuzu: Küçük, asemptomatik, hemodinamik stabil okült pnömotoraksta (özellikle kısa non-laparoskopik cerrahide) profilaktik tüp zorunlu DEĞİLDİR — ancak N₂O ✕, düşük hava yolu basıncı, odada açık göğüs tüpü seti ve seri POCUS şart! Büyüyen, kot kırıklı, ağır/uzun cerrahi veya laparoskopide indüksiyon öncesi göğüs tüpü!',
      },
      {
        stage: '4. İyatrojenik Pnömotoraks ve Laparoskopik Kapnotoraks',
        criteria:
          'Santral venöz kateter (subklavyen / İJV), supraklaviküler / interskalen / paravertebral / interkostal blok, torasentez, mekanik ventilasyon barotravması veya laparoskopik CO₂ kaçağı (kapnotoraks)',
        anestheticImplication:
          'İyatrojenik hava pnömotoraksında PPV sürüyorsa erken dekompresyon/tüp torakostomi! Laparoskopik CO₂ KAPNOTORAKS’ta (EtCO₂ ani ↑ + tek taraflı ses ↓): N₂O ✕, pnömoperitonyumu düşür/dur, PEEP 5–8 cmH₂O uygula — hemodinami stabilse çoğu kez göğüs tüpü gerekmeden hızla açılır!',
      },
      {
        stage: '5. Tansiyon Pnömotoraks ve Bronkoplevral Fistül (BPF)',
        criteria:
          'Tansiyon: Tek yönlü valv → ani obstrüktif şok, JVD, yüksek tepe basıncı, tek taraflı ses/lung sliding kaybı · BPF: Sürekli yoğun hava kaçağı, tidal hacim kaybı, plevral boşluk enfeksiyonu',
        anestheticImplication:
          'TANSİYON = RADYOLOJİ BEKLEMEDEN ANINDA DEKOMPRESYON (4.–5. İKA ön–orta aksiller hat)! BPF’de: Mümkünse spontan solunum/rejyonal veya çift lümen ETT (DLT) ile fistüllü akciğeri izole et, en düşük PEEP/tepe basıncı ve düşük VT kullan!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Azot Protoksiti (N₂O) Kesinlikle Yasakla — Aktif, Okült, Yakın Dönem Pnömotoraks ve Dev Bül Varlığında!',
      content:
        'N₂O kanda azottan 34 kat daha çözünürdür ve dakikalar içinde plevral hava boşluğunu 2–4 katına şişirir. Aktif/okült pnömotoraksta, tam rezolüsyondan sonraki ilk 2–4 haftada, dev büllöz amfizemde ve yüksek pnömotoraks riskli torasik/santral kateter işlemlerinde N₂O kesinlikle kapalı tutulmalıdır.',
    },
    {
      number: 2,
      title: 'Mümkünse Spontan Solunumu Koruyan Rejyonal Anestezi Seç — Ancak Plevral Riskli Bloklardan Kaçın',
      content:
        'Pozitif basınçlı ventilasyon (PPV) pnömotoraksı büyütmenin en hızlı yoludur; bu nedenle ekstremite veya alt batın acillerinde periferik sinir bloğu veya nöraksiyel anestezi genel anesteziye belirgin üstündür. Kritik uyarı: Sağlam tarafta plevral ponksiyon riski taşıyan supraklaviküler, paravertebral veya interkostal blokları (iki taraflı pnömotoraks felaketi!) ve frenik paralizi yapan interskalen bloğu KESİNLİKLE UYGULAMA!',
    },
    {
      number: 3,
      title: 'Genel Anestezi (PPV) Öncesi Göğüs Tüpü Eşiğini Doğru Koy (BTS 2023 ve EAST)',
      content:
        'Acil genel anestezi/PPV gerekiyorsa: (1) tüm semptomatik veya > %15–20 (> 2 cm) pnömotorakslarda, (2) sekonder spontan pnömotoraksta (KOAH/bül/KF), (3) travmatik görünür pnömotoraksta ve (4) laparoskopi/uzun yüksek basınçlı cerrahide indüksiyon ÖNCESİ göğüs tüpü yerleştir! Yalnızca BT’de görülen çok küçük (< 1–2 cm), asemptomatik, hemodinamik stabil okült pnömotoraksta (kısa/düşük basınçlı cerrahi) deneyimli ekipte N₂O ✕ + düşük hava yolu basıncı + odada açık tüp seti + seri POCUS ile yakın izlem bir seçenektir.',
    },
    {
      number: 4,
      title: 'Elektif Cerrahiyi Aktif Pnömotoraksta Ertele — Tam Düzelme Sonrası En Az 1–2 Hafta Bekle (BTS 2023)',
      content:
        'Aktif pnömotoraks varlığında hiçbir elektif cerrahi yapılmaz. Spontan veya drenajla tam radyolojik rezolüsyon sağlandıktan sonra (uçuş güvenliği kuralına paralel olarak) elektif genel anestezi için en az 1–2 hafta (VATS büllektomi/plöredez veya sekonder komplike pnömotoraks sonrası 2–4 hafta) beklenmeli ve ameliyat öncesi güncel kontrol grafisi görülmelidir.',
    },
    {
      number: 5,
      title: 'Sırtüstü Grafiye Güvenme — Ameliyathanede Yatak Başı Akciğer USG (POCUS) Kullan!',
      content:
        'Sırtüstü çekilen akciğer grafisi hava öne toplandığı için pnömotoraksların %30–50’sini kaçırır! Akciğer USG’nin duyarlılığı > %90’dır: (1) Plevra çizgisinde akciğer kaymasının (lung sliding) kaybolması + B-çizgilerinin olmaması + M-modda barkod/stratosfer işareti pnömotoraksı güçlü gösterir; (2) Kaymanın durup başladığı sınır olan “lung point” %100 özgül tanı koydurur! (Tersine lung sliding veya B-çizgisi görülmesi o bölgede pnömotoraksı %100’e yakın dışlar!)',
    },
    {
      number: 6,
      title: 'Göğüs Tüpünü Asla Klempleme — Laparoskopik Kapnotoraksı Gerçek Pnömotorakstan Ayırt Et!',
      content:
        'Aktif hava kaçağı olan göğüs tüpünün transfer veya ameliyat sırasında klemplenmesi dakikalar içinde tansiyon pnömotoraksa yol açar (su altı drenaj şişesini daima göğüs seviyesinin altında ve açık tut!). Laparoskopide ani EtCO₂ yükselmesi + tek taraflı solunum sesi azalması ve kompliyans düşüşünde ise akla kapnotoraks gelmelidir: İAB’yi düşür, PEEP 5–8 cmH₂O uygula, hemodinami stabilse tüp takmadan önce CO₂’nin hızla rezorpsiyonunu gözle!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Hava Yolu Basınçları (PPV Zorunluysa)',
      direction: 'down',
      target: 'Pplato < 25–28 cmH₂O · VT 6 mL/kg PBW · En düşük etkili PEEP (0–5 cmH₂O; kapnotoraksta 5–8)',
      rationale:
        'Yüksek tepe ve plato basınçları plevral yırtıktan hava kaçağını ve bül rüptürü / tansiyon riskini doğrudan artırır.',
    },
    {
      parameter: 'Oksijenasyon (FiO₂ ve Rezorpsiyon Etkisi)',
      direction: 'up',
      target: 'SpO₂ ≥ %92–96 · Küçük spontan/iyatrojenik pnömotoraksta yüksek FiO₂ azot yıkımını hızlandırır (KOAH hariç!)',
      rationale:
        'Yüksek FiO₂ plevral boşluktaki azotun kana emilim hızını ~4 kat artırır (KOAH/hiperkapnik hastada SpO₂ %88–92 sınırına dikkat!).',
    },
    {
      parameter: 'Hemodinamik Stabilite (Tansiyon Uyanıklığı)',
      direction: 'stable',
      target: 'OAB ≥ 65 mmHg · Ani hipotansiyon + yüksek tepe basıncı = aksi kanıtlanana kadar TANSİYON!',
      rationale:
        'Tansiyon pnömotoraks bir obstrüktif şoktur; vazopressör veya sıvı dekompresyonun yerini tutmaz!',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O) — Mutlak Kontrendikasyon',
        detail:
          '34 kat yüksek kan çözünürlüğüyle dakikalar içinde plevral boşluk hacmini 2–4 katına çıkarıp basit/okült pnömotoraksı veya dev akciğer bülünü ölümcül tansiyon pnömotoraksa dönüştürür.',
        alternative: 'O₂ / hava karışımı + Sevofluran veya Propofol TIVA.',
      },
      {
        agent: 'Karşı (Sağlam) Tarafta Supraklaviküler, Paravertebral veya İnterkostal Bloklar (ve İnterskalen Blok)',
        detail:
          'Sağlam hemitoraksta iyatrojenik pnömotoraks oluşturmak iki taraflı akciğer kollapsı ve ani ölümle sonuçlanır; interskalen blok ise frenik sinir felciyle solunumu çökertir.',
        alternative: 'USG eşliğinde plevradan uzak distal bloklar (aksiller, infraklaviküler, femoral/popliteal) veya nöraksiyel teknik.',
      },
      {
        agent: 'Yüksek İnspiratuar Basınçlı Recruitment Manevraları, Yüksek PEEP ve Kontrolsüz Öksürük / Ikınma',
        detail:
          'Yüksek transpulmoner basınç bül rüptürü, hava kaçağı artışı ve bronkoplevral fistül açılmasına neden olur.',
        alternative: 'Düşük VT (6 mL/kg PBW), Pplato < 25–28 cmH₂O, en düşük PEEP ve sakin/öksürüksüz ekstübasyon.',
      },
      {
        agent: 'Hava Kaçağı Olan Göğüs Tüpünün Klemplenmesi',
        detail:
          'Plevradaki havanın çıkışını keserek hızla tansiyon pnömotoraks ve kardiyak arrest oluşturur.',
        alternative: 'Tüpü daima açık ve su altı drenaj şişesini göğüs seviyesinin altında tut.',
      },
    ],
    caution: [
      {
        agent: 'İnhalasyon Anestezikleri (Bronkoplevral Fistülde — BPF)',
        detail:
          'Büyük hava kaçağı olan BPF’de hem gaz alımı öngörülemezleşir hem de göğüs tüpünden ameliyathaneye anestezik gaz kaçağı (kirlilik!) olur → büyük BPF’de TIVA (Propofol + Remifentanil) çok daha güvenli ve temizdir!',
      },
      {
        agent: 'Yüksek Doz Oksijen — Sekonder Pnömotorakslı KOAH Hastasında',
        detail:
          'Yüksek FiO₂ plevral hava emilimini hızlandırsa da hiperkapnik KOAH hastasında CO₂ retansiyonunu ağırlaştırır → KOAH’ta hedef SpO₂ %88–92’yi aşma!',
      },
      {
        agent: 'İntraoperatif Santral Venöz Kateter Yerleşimi (Subklavyen / İJV)',
        detail:
          'Mevcut pnömotoraks varsa santral venöz kateteri DAİMA sağlam tarafa değil, etkilenen (veya göğüs tüplü) tarafa ve mutlaka USG rehberliğinde tak — böylece iki taraflı pnömotoraks riskini sıfırla!',
      },
    ],
    preferred: [
      {
        agent: 'Spontan Solunumu Koruyan Rejyonal / Lokal Anestezi (Plevradan Uzak Bloklar)',
        detail:
          'Pozitif basınçlı ventilasyondan tamamen kaçınarak pnömotoraks büyüme ve tansiyon riskini ortadan kaldırır.',
      },
      {
        agent: 'Propofol + Remifentanil TIVA (veya O₂ / Hava + Sevofluran)',
        detail:
          'N₂O’suz güvenli idame, bronkoplevral fistülde sabit anestezi derinliği ve öksürüksüz sakin ekstübasyon sağlar.',
      },
      {
        agent: 'USG Rehberliğinde Küçük Çaplı (≤ 14 F) Pigtail Kateter (Spontan / İyatrojenik — BTS 2023)',
        detail:
          'Hemotoraks eşlik etmiyorsa küçük çaplı kateterler büyük tüpler kadar etkilidir ve çok daha az ağrı/travma yaratır (travmatik hemopnömotoraksta geniş 28–32 F!).',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Spontan, Travmatik veya İyatrojenik Pnömotoraks (Elektif Cerrahi Adayı)',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF CERRAHİLERİ KESİNLİKLE ERTELE',
      detail:
        'Tam radyolojik rezolüsyon sağlandıktan sonra en az 1–2 hafta (VATS büllektomi/plöredez veya sekonder komplike pnömotoraks sonrası 2–4 hafta) beklenir.',
    },
    {
      condition: 'Yakın Dönem Geçirilmiş Pnömotoraks (< 2 Hafta) veya Dev Büllöz Akciğer (Kontrol Grafisi Yok)',
      decision: 'individualize',
      decisionLabel: 'KONTROL GRAFİSİ / BT İLE TAM REZOLÜSYONU DOĞRULA — N₂O YASAK',
      detail:
        'Tam rezolüsyon doğrulanmışsa elektif cerrahi N₂O kullanmadan ve düşük hava yolu basınçlarıyla yapılabilir.',
    },
    {
      condition: 'Acil Cerrahi + Aktif veya Okült Pnömotoraks',
      decision: 'proceed',
      decisionLabel: 'ACİL İLERLE — PPV ÖNCESİ TÜP KARARI + N₂O ✕ + POCUS HAZIR',
      detail:
        'Semptomatik / > %15–20 / sekonder / travmatik / laparoskopik vakada indüksiyon öncesi göğüs tüpü; çok küçük stabil okültte hazır tüp + düşük basınçlı ventilasyon + seri POCUS.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Alt Tip ve Öykü: Primer spontan (sigara/vaping, Marfan/BHD), sekonder (KOAH/dev bül/KF/İAH), travmatik/okült (kot kırığı!), iyatrojenik (yakın santral kateter, biyopsi, sinir bloğu) veya VATS/plöredez öyküsü sorgulanır.',
        'Klinik Muayene: Dispne, plöritik göğüs ağrısı, istirahat SpO₂, tek taraflı solunum sesi kaybı ve hipersonorite, cilt altı amfizem (hava kaçağı işareti!), boyun ven dolgunluğu ve trakeal deviasyon kontrol edilir.',
      ],
      diagnosticsAndLabs: [
        'Yatak Başı Akciğer USG (POCUS — En Hızlı ve En Duyarlı!): Her iki hemitoraksta ön üst (2.–4. İKA) alanda lung sliding, B-çizgileri, M-modda sahil (seashore — normal) vs barkod/stratosfer işareti ve lung point taranır.',
        'Radyoloji: Dik PA akciğer grafisi (sırtüstü grafide derin sulkus işareti [deep sulcus sign]!); travma veya dev bül/okült şüphede Toraks BT (altın standart!).',
        'Göğüs Tüpü Kontrolü (Varsa): Tüpün yeri, su altı drenajda solunumla salınım (oscillation) ve hava kaçağı (kabarcıklanma) durumu kaydedilir.',
      ],
      optimizationAndConsults: [
        'PPV öncesi göğüs tüpü endikasyonu varsa Göğüs Cerrahisi / Acil ekibiyle indüksiyon öncesi drenaj tamamlanır; santral kateter gerekiyorsa DAİMA etkilenen (tüplü) tarafa ve USG ile planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih (Uygun Acillerde): Spontan solunumu koruyan lokal, nöraksiyel veya plevradan uzak periferik sinir bloğu.',
        'Genel Anestezi Gerekiyorsa: N₂O kesinlikle kapalı! O₂/hava + Sevofluran veya Propofol + Remifentanil TIVA (büyük BPF’de TIVA 1. tercih!).',
      ],
      monitoringAndAccess: [
        'Sürekli spirometri (tepe ve plato basınçları, dinamik kompliyans ve inspiratuar–ekspiratuar tidal hacim farkı — BPF/hava kaçağı ölçümü!), kapnografi (kapnotoraksta ani EtCO₂ ↑, tansiyonda ani EtCO₂ ↓!), kantitatif TOF, ağır travma/sekonder/BPF olgusunda invaziv arteriyel kateter ve odada açık göğüs tüpü + POCUS cihazı!',
      ],
      airwayManagement: [
        'İndüksiyonda agresif yüksek basınçlı maske ventilasyonundan kaçın! Bronkoplevral fistül veya VATS büllektomi/plöredez vakalarında çift lümen ETT (DLT) veya bronşiyal bloker ile etkilenen akciğer izole edilir.',
      ],
      ventilationFluidPosition: [
        'Düşük Basınçlı Ventilasyon: VT 6 mL/kg PBW, Pplato < 25–28 cmH₂O, en düşük etkili PEEP (0–5 cmH₂O — ancak laparoskopik kapnotoraksta 5–8 cmH₂O PEEP yararlıdır!), yüksek basınçlı recruitment manevraları ✕!',
        'Göğüs Tüpü Güvenliği: Tüp asla klemplenmez, su altı drenaj şişesi göğüs seviyesinin altında tutulur; laparoskopide en düşük intraabdominal basınç (8–10 mmHg) tercih edilir.',
      ],
      emergenceAndExtubation: [
        'Öksürük ve ıkınma intratorasik basıncı > 100 cmH₂O’ya çıkarıp plevral yırtığı yeniden açabilir! Kantitatif TOFR ≥ 0,95 (Sugammadeks) + düşük doz Remifentanil / IV Lidokain / Deksmedetomidin ile sakin ve öksürüksüz ekstübasyon yap; ekstübasyon öncesi ve PACU’da yatak başı USG ile lung sliding kontrol et!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Okült pnömotoraksla ameliyat edilen, santral kateter/torasik blok sonrası riskli veya göğüs tüplü tüm hastalar PACU’da yakın SpO₂, solunum hızı, göğüs tüpü hava kaçağı ve kontrol akciğer grafisi / POCUS ile izlenir.',
      ],
      analgesiaStrategy: [
        'Göğüs tüpü ve VATS ağrısında etkili multimodal analjezi (Parasetamol, NSAİİ, aynı taraf USG’li ESP / serratus bloğu — plörodez yapılan olgularda NSAİİ’nin plevral inflamasyonu azaltabileceği konusunda cerrahla görüş birliği!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geç büyüme (okült pnömotoraks), persistan hava kaçağı (> 5–7 gün → Göğüs Cerrahisi), cilt altı amfizem, tüp tıkanmasına bağlı nüks tansiyon ve uzun kollaps sonrası Reekspansiyon Akciğer Ödemi (REPE) izlenir. Taburculukta sigara/vaping kesin bırakma ve uçuş/dalış yasakları (BTS 2023) hatırlatılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ptx-pocus-ultrasound-protocol',
      title: 'Yatak Başı Akciğer USG (POCUS) ile Pnömotoraks Tanısı: 4 Basit İşaret',
      badge: 'POCUS · Duyarlılık > %90',
      tone: 'indigo',
      items: [
        '1. Lung Sliding (Akciğer Kayması) ve B-Çizgileri: Visseral ve pariyetal plevranın solunumla birbirinin üzerinde kayması (“yürüyen karıncalar”) VEYA herhangi bir B-çizgisinin görülmesi, probun altındaki bölgede pnömotoraksı %100’e yakın dışlar!',
        '2. M-Mod: Sahil İşareti (Seashore — Normal) vs Barkod / Stratosfer İşareti (Pnömotoraks): Normal akciğerde plevra altındaki alan kumlu deniz kıyısı gibi granülerdir; pnömotoraksta plevra altında da hareketsiz paralel yatay çizgiler (barkod / stratosfer) oluşur.',
        '3. Lung Point (Akciğer Noktası — %100 Özgül!): Prob lateral/posteriora kaydırıldığında aynı karede bir yanda normal kayan akciğer, diğer yanda hareketsiz pnömotoraksın göründüğü sınır noktasıdır — pnömotoraks tanısını %100 kesinleştirir ve boyutunu tahmin ettirir! (Dikkat: Tek başına lung sliding kaybı tek akciğer entübasyonu, ağır ARDS, plevral yapışıklık veya apnede de olabilir — her zaman klinik + lung point ile doğrula!)',
      ],
    },
    {
      id: 'ptx-capnothorax-vs-pneumothorax',
      title: 'Ameliyathane İncisi: Laparoskopik CO₂ Kapnotoraks vs Gerçek Pnömotoraks Ayrımı',
      badge: 'Laparoskopi · CO₂ Fiziği',
      tone: 'sky',
      items: [
        'Ne Zaman Gelişir?: Özellikle hiatal herni / Nissen fundoplikasyonu, laparoskopik nefrektomi/adrenalektomi, karaciğer/diyafram cerrahisi ve uzun yüksek basınçlı (> 14 mmHg) laparoskopilerde diyafram defekti veya hiatus yoluyla plevraya CO₂ geçer.',
        'Nasıl Tanınır?: Gerçek tansiyon pnömotoraksta venöz dönüş düştüğü için EtCO₂ ANİDEN DÜŞERKEN, laparoskopik kapnotoraksta plevradan yoğun CO₂ emilimi nedeniyle EtCO₂ ANİDEN YÜKSELİR (+ yükselen hava yolu tepe basıncı, azalan kompliyans, tek taraflı solunum sesi/lung sliding kaybı ve hafif–orta desatürasyon).',
        'Tedavi (Çoğu Zaman Göğüs Tüpü GEREKMEZ!): (1) Cerrahı uyar — pnömoperitonyum basıncını 8–10 mmHg’ye düşür veya kısa süreli boşalt (diyafram yırtığı varsa onar); (2) N₂O’yu kapalı tut, FiO₂ artır, dakika ventilasyonunu artır; (3) PEEP 5–8 cmH₂O uygula (pozitif alveoler basınç plevradaki CO₂’yi geri iter ve akciğeri açar!); (4) Hemodinamik çöküş yoksa aceleyle göğüs tüpü takma — plevradaki CO₂ işlemden sonraki 30–60 dakikada hızla emilir (tansiyon şoku varsa elbette derhal dekompresyon!).',
      ],
    },
    {
      id: 'ptx-atls-decompression-and-bpf',
      title: 'Güncel ATLS 10e Acil Dekompresyon Anatomisi ve Bronkoplevral Fistül (BPF) Ventilasyonu',
      badge: 'ATLS 10e · BPF Yönetimi',
      tone: 'amber',
      items: [
        'ATLS 10. Baskı Dekompresyon Noktası: Erişkinlerde acil iğne dekompresyonu (14G uzun kateter, ≥ 5–8 cm) veya parmak torakostomi için birincil yer artık 2. İKA midklaviküler hat yerine 4.–5. İNTERKOSTAL ARALIK ÖN–ORTA AKSİLLER HATTIR (göğüs duvarı daha incedir, başarısızlık oranı çok daha düşüktür; pediatride 2. İKA midklaviküler hat hâlâ geçerlidir). Daima alt kostanın ÜST kenarından gir!',
        'Bronkoplevral Fistül (BPF) Ventilasyon Kuralları: (1) Fistülden gaz kaçağını azaltmak için en düşük tepe/plato basıncı, düşük VT (4–6 mL/kg PBW), minimal PEEP (0–5 cmH₂O), kısa inspirasyon süresi ve düşük solunum hızı (permisif hiperkapni); (2) Göğüs tüpünde yüksek vakumlu negatif aspirasyonu azalt (su altı drenaj!); (3) Büyük kaçakta/hipoksemide çift lümen ETT (DLT) ile fistüllü akciğeri izole et veya bağımsız akciğer ventilasyonu / TIVA uygula!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Tansiyon Pnömotoraks Acil Kurtarma Protokolü',
    subtitle: 'Ani Obstrüktif Şok + Yüksek Hava Yolu Basıncı + Tek Taraflı Ses Kaybında İlk 60 Saniye',
    triggers: [
      'Okült/basit pnömotoraksta N₂O kullanımı veya pozitif basınçlı ventilasyonla valf büyümesi',
      'Klempli/tıkanmış göğüs tüpü, santral kateter / torasik blok komplikasyonu veya yüksek basınç barotravması',
    ],
    recognition: [
      'Ani derin hipotansiyon / taşikardi / NEA (obstrüktif şok) + hızla DÜŞEN EtCO₂ (düşük kardiyak debi!)',
      'Sert yükselen tepe/plato hava yolu basınçları, düşen SpO₂, tek taraflı solunum sesi ve göğüs hareketi kaybı',
      'POCUS’ta tek taraflı lung sliding kaybı + barkod işareti (radyoloji BEKLEME — tanı kliniktir!)',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR · N₂O’YU KAPAT · %100 O₂ VER: Mevcut göğüs tüpü varsa klempli/bükülmüş/tıkalı olup olmadığını 5 saniyede kontrol et! Laparoskopi yapılıyorsa pnömoperitonyumu derhal boşalt.',
      '2. RADYOLOJİ BEKLEMEDEN ANINDA DEKOMPRESYON (ATLS 10e): Etkilenen tarafta 4.–5. İNTERKOSTAL ARALIK ÖN–ORTA AKSİLLER HATTAN (alt kostanın üst kenarından!) 14G uzun kateterle iğne dekompresyonu (veya deneyimli elde parmak torakostomi) uygula — tıslama sesiyle birlikte KB saniyeler içinde toparlanır!',
      '3. KESİN TÜP TORAKOSTOMİ VE SU ALTI DRENAJ: Acil dekompresyonun hemen ardından aynı güvenli üçgenden (4.–5. İKA) göğüs tüpü yerleştirip su altı drenaja bağla; N₂O kapalı ve düşük hava yolu basıncıyla (VT 6 mL/kg, düşük PEEP) ventile et.',
      '4. HEMODİNAMİ VE POST-KRİZ DOĞRULAMA: Geçici vazopressör/sıvı desteğiyle OAB ≥ 65 mmHg sağla, kontrol akciğer grafisi/POCUS ve AKG ile akciğer ekspansiyonunu doğrula (uzun kollaps sonrası ani açılmada REPE’ye dikkat!).',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=tension-pneumothorax',
    portalEmergencyLabel: 'Tansiyon Pnömotoraks Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Pnömotoraks alt tipi (Primer · Sekonder/Bül · Travmatik/Okült · İyatrojenik · Kapnotoraks · BPF) ve rezolüsyon süresi (elektif için ≥ 1–2 hafta) belirlendi',
    'Azot protoksit (N₂O) kesin olarak yasaklandı ve cihazda kapalı olduğu teyit edildi',
    'PPV öncesi göğüs tüpü endikasyonu değerlendirildi (semptomatik / > %15–20 / sekonder / travmatik / laparoskopik: indüksiyon öncesi tüp; küçük okült: odada açık tüp seti + POCUS)',
    'Uygun vakada spontan solunumlu rejyonal anestezi planlandı (sağlam tarafta supraklaviküler/paravertebral/interkostal ve interskalen blok YASAK!)',
    'Mevcut göğüs tüpünün klempsiz ve göğüs seviyesinin altında olduğu, santral kateterin yalnız etkilenen tarafa USG ile takılacağı doğrulandı',
    'Düşük basınçlı ventilasyon (Pplato < 25–28 cmH₂O), öksürüksüz ekstübasyon ve ATLS 10e (4.–5. İKA ön–orta aksiller) acil dekompresyon seti hazır',
  ],
  contextualLinks: [
    {
      label: 'Tansiyon Pnömotoraks Acil Protokolü (İlk 60 Saniye)',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil',
    },
    {
      label: 'Plevral Efüzyon (Hemotoraks · Ampiyem · REPE Sınırı)',
      href: '#arac=comorbidities&sub=pleural-effusion',
      badge: 'Komorbidite',
    },
    {
      label: 'Pnömomediastinum (Macklin · Boerhaave · Trakea Yırtığı · Kapnomediastinum)',
      href: '#arac=comorbidities&sub=pneumomediastinum',
      badge: 'Komorbidite',
    },
    {
      label: 'Akciğer Ödemi — Reekspansiyon Akciğer Ödemi (REPE)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Komorbidite',
    },
    {
      label: 'KOAH (Sekonder Spontan Pnömotoraks & Büllöz Akciğer)',
      href: '#arac=comorbidities&sub=copd',
      badge: 'Komorbidite',
    },
    {
      label: 'Akut Solunum Yetmezliği (POCUS BLUE Protokolü)',
      href: '#arac=comorbidities&sub=acute-respiratory-failure',
      badge: 'Komorbidite',
    },
    {
      label: 'Yatak Başı AKG Analizi (Hipoksemi ve Kapnotoraks PaCO₂)',
      href: '#arac=abg',
      badge: 'Araç',
    },
  ],
  references: [
    {
      citation:
        'Roberts ME, Rahman NM, Maskell NA, et al. British Thoracic Society Guideline for pleural disease (Spontaneous Pneumothorax). Thorax. 2023;78(Suppl 3):s1-s42.',
      type: 'guideline',
      note: 'BTS 2023: Primer/sekonder spontan pnömotoraksta semptom odaklı konservatif/aspirasyon yaklaşımı, küçük çaplı (≤ 14 F) kateterler, uçuş/basınç ve elektif iyileşme süreleri.',
    },
    {
      citation:
        'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual (10th Ed.). 2018.',
      type: 'guideline',
      note: 'Erişkinde acil tansiyon pnömotoraks iğne/parmak dekompresyonu için 4.–5. interkostal aralık ön–orta aksiller hat güncellemesi ve göğüs tüpü yönetimi.',
    },
    {
      citation:
        'Mowery NT, Gunter OL, Collier BR, et al. Practice management guidelines for management of hemothorax and occult pneumothorax (EAST). J Trauma. 2011;70(2):510-518 & Kirkpatrick AW, et al. Occult Pneumothorax and PPV. J Trauma.',
      type: 'guideline',
      note: 'Yalnızca BT’de görülen küçük stabil okült pnömotorakslarda pozitif basınçlı ventilasyon altında gözlem vs profilaktik göğüs tüpü kanıtları.',
    },
    {
      citation:
        'Lichtenstein DA. BLUE-Protocol and FALLS-Protocol: Two Applications of Lung Ultrasound in the Critically Ill. Chest. 2015;147(6):1659-1670.',
      type: 'trial',
      note: 'Yatak başı akciğer USG’de lung sliding kaybı, B-çizgilerinin yokluğu, M-mod barkod/stratosfer işareti ve %100 özgül lung point tanısal performansı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Pneumothorax, Nitrous Oxide Physics, Laparoscopic Capnothorax & Bronchopleural Fistula.',
      type: 'textbook',
      note: 'N₂O’nun 34 kat çözünürlük fiziği, büllöz akciğer, laparoskopik CO₂ kapnotoraksının PEEP ile yönetimi ve BPF’de bağımsız akciğer ventilasyonu.',
    },
  ],
};
