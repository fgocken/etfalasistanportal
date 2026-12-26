import { ComorbidityDefinition } from '../../types/comorbidities';

export const pneumomediastinum: ComorbidityDefinition = {
  id: 'pneumomediastinum',
  name: 'Pnömomediastinum (Pneumomediastinum · Mediastinal Amfizem)',
  englishName:
    'Pneumomediastinum (Spontaneous / Macklin, Boerhaave Esophageal Rupture, Tracheobronchial Injury, Laparoscopic Capnomediastinum & Tension Pneumomediastinum)',
  shortCode: 'Pnömomediastinum',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['kardiyovaskuler'],
  aliases: [
    'Pnömomediastinum',
    'Pneumomediastinum',
    'Mediastinal Amfizem',
    'Subkutan Amfizem',
    'Macklin Etkisi',
    'Hamman Sendromu',
    'Hamman İşareti',
    'Boerhaave Sendromu',
    'Özofagus Rüptürü',
    'Özofagus Perforasyonu',
    'Trakeobronşiyal Yaralanma',
    'Trakea Yırtığı',
    'Kapnomediastinum',
    'Tansiyon Pnömomediastinum',
    'Pnömoperikardiyum',
    'Cuff Leak Testi',
  ],
  tags: [
    { label: 'Önce Etiyolojiyi Ayır: Selim Macklin mi, Ölümcül Boerhaave / Trakea Yırtığı mı?', tone: 'indigo' },
    { label: 'N₂O KESİNLİKLE ✕ · Yüksek PEEP / Recruitment ✕ · Eşlik Eden PTX (%20–30)!', tone: 'rose' },
    { label: 'Tansiyon Pnömomediastinum (Tamponad Benzeri) & Masif Servikal Amfizem Hava Yolu Basısı', tone: 'amber' },
    { label: 'Laparoskopik Kapnomediastinum (Cuff-Leak!) · Stoelting’s 8e · Miller’s 10e', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'Kılavuz & Referans · WSES Özofagus Perforasyonu 2019 · EAST / ATLS 10e · Stoelting’s 8e · Miller’s 10e',
  summary:
    'Pnömomediastinum (mediastinal amfizem), mediasten kompartımanında serbest hava veya CO₂ birikmesidir. Anestezist için en hayati ilk adım, olgunun kendi kendini sınırlayan spontan (primer) pnömomediastinum (Macklin etkisi: astım, şiddetli öksürük/kusma, doğumda Hamman sendromu, vaping) mı, intraoperatif laparoskopik/robotik CO₂ kapnomediastinum mu, yoksa yüksek mortaliteli sekonder perforasyon (Boerhaave/özofagus rüptürü veya travmatik/iatrojenik trakeobronşiyal yırtık) mı olduğunu netleştirmektir. Perioperatif üç büyük tehlike vardır: (1) Azot protoksit (N₂O) ve yüksek pozitif basınçlı ventilasyonun mediastinal havayı genişleterek vena kavalara/kalbe dıştan bası yapan ekstraperikardiyal tamponad benzeri tansiyon pnömomediastinum (ve pnömoperikardiyum) oluşturması; (2) Havanın derin servikal fasyal planlardan boyna ve retrofarenkse ilerleyerek zor hava yolu ve ekstübasyon sonrası üst hava yolu basısı yapması (mutlaka kaf kaçak [cuff-leak] testi!); (3) %20–30 olguda eşlik eden gizli pnömotoraksın pozitif basınçla ani tansiyon pnömotoraksa dönüşmesidir. Özofagus rüptürü şüphesinde kör NG/OG tüp ve TEE kesinlikle yasaktır; trakeobronşiyal yırtıkta ise pozitif basınçlı maske ventilasyonundan kaçınılıp spontan solunumlu fiberoptik bronkoskopi (FOB) ile tüp kafı yırtığın distaline yerleştirilir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — N₂O YASAĞI, SEKONDER PERFORASYON, HAVA YOLU BASISI VE TAMPONAD FİZYOLOJİSİ',
    message:
      '1) AZOT PROTOKSİT (N₂O) KESİNLİKLE YASAKTIR! MEDİASTİNAL HAVAYI VE SERVİKAL AMFİZEMİ DAKİKALAR İÇİNDE GENİŞLETEREK TANSİYON PNÖMOMEDİASTİNUM, HAVA YOLU BASISI VE EŞLİK EDEN PNÖMOTORAKS PATLAMASI YARATIR! 2) ÖZOFAGUS RÜPTÜRÜ (BOERHAAVE / İATROJENİK) ŞÜPHESİ VARSA KÖR NG / OG TÜP, TEE PROBU VE YÜKSEK BASINÇLI MASKE VENTİLASYONU KESİNLİKLE YASAKTIR! 3) TRAKEOBRONŞİYAL YIRTIK ŞÜPHESİNDE KÖR ENTÜBASYON VE POZİTİF BASINÇLI MASKE VENTİLASYONU YAPMA → SPONTAN SOLUNUMLU FİBEROPTİK BRONKOSKOPİ (FOB) İLE ETT KAFINI YIRTIĞIN DİSTALİNE YERLEŞTİR! 4) YÜKSEK PEEP, RECRUİTMENT MANEVRASI VE ÖKSÜRÜKTEN KAÇIN (VT 5–6 mL/kg PBW · PEEP 0–5 cmH₂O · Pplato < 25–28 cmH₂O) — SERVİKAL SUBKUTAN AMFİZEM VARSA EKSTÜBASYON ÖNCESİ MUTLAKA KAF KAÇAK (CUFF-LEAK) TESTİ YAP VE ODADA POCUS + ACİL TORAKOSTOMİ SETİ HAZIR TUT!',
  },
  cockpitHighlights: [
    {
      label: 'Önce Etiyolojiyi Ayır',
      value: 'Macklin vs Boerhaave / TBY',
      detail: 'Spontan (selim) tanısı ancak özofagus rüptürü ve trakeobronşiyal yırtık dışlandıktan sonra konur!',
      tone: 'indigo',
    },
    {
      label: 'N₂O & Barotravma Yasağı',
      value: 'N₂O ✕ · PEEP 0–5 · PTX %20–30',
      detail: 'Mediastinal hava hızla büyür ve plevraya yırtılıp tansiyon pnömotoraks yapar; recruitment ✕!',
      tone: 'rose',
    },
    {
      label: 'Hava Yolu & Cuff-Leak',
      value: 'Servikal Amfizem Basısı!',
      detail: 'Retrofaringeal/laringeal amfizem zor hava yolu yapar; ekstübasyon öncesi kaf kaçak testi şarttır.',
      tone: 'amber',
    },
    {
      label: 'Hemodinamik Kriz',
      value: 'Tamponad Benzeri Şok',
      detail: 'Tansiyon pnömomediastinum/pnömoperikardiyum venöz dönüşü keser → PEEP 0 + acil dekompresyon!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Macklin Etkisi (Spontan Pnömomediastinum): Alveol içi basınç ile interstisyum arasındaki ani gradiyent artışı (astım alevlenmesi, şiddetli öksürük/kusma, doğumda ıkınma [Hamman sendromu], vaping/kokain inhalasyonu, ağır egzersiz) terminal alveolleri yırtar; hava pulmoner bronkovasküler kılıflar boyunca hilusa ve mediastene ilerler. Sekonder perforasyon yoksa genellikle 7–14 günde kendiliğinden emilir.',
    'Sekonder Perforasyonlar (Yüksek Mortalite!): Özofagus rüptüründe (Boerhaave sendromu, endoskopi/TEE/NG/entübasyon travması) mediastene hava ile birlikte mide asidi ve bakteriler sızarak hızla nekrotizan mediastinit ve septik şok gelişir. Trakeobronşiyal yaralanmada (künt/penetran travma veya iatrojenik entübasyon/DLT arka membranöz duvar yırtığı) ise her pozitif basınçlı soluk mediastene sürekli yeni hava pompalar.',
    'Tansiyon Pnömomediastinum ve Pnömoperikardiyum (Ekstraperikardiyal Tamponad): Mediasten kapalı bir kompartımandır; hava birikimi devam ederse veya N₂O / yüksek PEEP uygulanırsa mediastinal basınç vena kava, sağ atriyum ve kalp boşluklarına dıştan bası yaparak venöz dönüşü ve kardiyak debiyi çökertir (Beck triadı benzeri tablo + kalp atımıyla senkron çıtırtı sesi: Hamman işareti). Eşlik eden gizli pnömotoraks (%20–30) hemodinamik çöküşü daha da hızlandırır.',
    'Servikofasiyal Yayılım ve Hava Yolu Basısı: Mediastendeki gaz anatomik fasyal düzlemler boyunca yukarı doğru derin boyun, retrofarenks, submandibüler alan ve yüze yayılır. Ses değişikliği (rinolali), boyun şişliği, trakeal bası, laringeal mukoza kabarması ve anatomik işaret kaybı gelişir; ekstübasyon sonrası ani üst hava yolu obstrüksiyonu yaşanabilir.',
  ],
  severityClassification: {
    title: 'Pnömomediastinum Klinik Senaryoları ve Perioperatif Risk Katmanlaması',
    rows: [
      {
        stage: '1. Komplike Olmayan Spontan Pnömomediastinum (Macklin · Stabil · Perforasyon Dışlanmış)',
        criteria:
          'Hemodinami stabil, ateş/lökositoz/sepsis yok, özofagus ve trakeobronşiyal yaralanma dışlanmış, hafif–orta mediastinal hava, pnömotoraks yok',
        anestheticImplication:
          'Elektif cerrahi tam rezolüsyona dek (genellikle 7–14 gün) ertelenir! Acil cerrahi gerekirse N₂O ✕, mümkünse rejyonal/spontan solunum; genel anestezide düşük VT/PEEP, öksürüksüz ekstübasyon ve yüksek FiO₂ (nitrojen washout; kontrendikasyon yoksa).',
      },
      {
        stage: '2. İntraoperatif Laparoskopik / Robotik CO₂ Pnömomediastinum (Kapnomediastinum)',
        criteria:
          'Özellikle hiatal herni, Nissen funduplikasyon, özofagus veya retroperitoneal laparoskopik/robotik cerrahide yükselen EtCO₂ + boyun/göğüs krepitasyonu',
        anestheticImplication:
          'CO₂ hızla emildiği için çoğu olgu selimdir; ancak pnömoperitoneum basıncı derhal 8–10 mmHg’ye düşürülür, N₂O ✕, POCUS ile eşlik eden kapnotoraks/pnömotoraks dışlanır, boyun amfizemi varsa ekstübasyon öncesi KAF KAÇAK (cuff-leak) testi yapılır!',
      },
      {
        stage: '3. Sekonder Perforatif Pnömomediastinum (Boerhaave / Özofagus Rüptürü veya Trakeobronşiyal Yırtık)',
        criteria:
          'Şiddetli kusma/endoskopi/TEE sonrası ateş, göğüs ağrısı, sol plevral efüzyon, sepsis (Boerhaave) VEYA entübasyon/DLT/travma sonrası hızla artan amfizem, hemoptizi, büyük hava kaçağı (TBY)',
        anestheticImplication:
          'ACİL CERRAHİ VE YÜKSEK RİSKLİ HAVA YOLU! Boerhaave’de kör NG/OG/TEE ✕, RSI + sepsis yönetimi! Trakeobronşiyal yırtıkta pozitif basınçlı maske ✕ → spontan solunumlu FOB ile ETT kafını yırtığın distaline yerleştir (karinal yırtıkta tek akciğer ventilasyonu / V-V ECMO)!',
      },
      {
        stage: '4. Tansiyon Pnömomediastinum / Pnömoperikardiyum veya Hava Yolu Basısı Yapan Masif Amfizem',
        criteria:
          'Hipotansiyon, taşikardi, boyun ven dolgunluğu, pulsus paradoksus, kalp seslerinde boğukluk/Hamman işareti, eşlik eden PTX veya stridor/desatürasyon yapan dev servikal amfizem',
        anestheticImplication:
          'HAYATİ ACİL! PEEP 0, spontan solunumu koru, invaziv arter + vazopresör köprüsü; POCUS’ta PTX varsa derhal tüp torakostomi, dirençli mediastinal/perikardiyal tamponadda acil suprasternal (servikal) mediastinotomi veya subksifoid dekompresyon!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Önce "Masum Macklin" mi, "Ölümcül Sekonder Perforasyon" mu Olduğunu Kesinleştir',
      content:
        'Ateş, taşikardi, şiddetli retrosternal ağrı, yeni plevral efüzyon, lökositoz, kusma/enstrümantasyon (endoskopi, TEE, entübasyon) veya toraks travması öyküsü varsa aksi kanıtlanana dek özofagus rüptürü veya trakeobronşiyal yaralanma kabul et! Toraks BT (+ gerekirse suda çözünen kontrastlı özofagografi ve FOB) ile perforasyon dışlanmadan "basit spontan pnömomediastinum" varsayımı yapılmaz.',
    },
    {
      number: 2,
      title: 'Azot Protoksit (N₂O) Kesinlikle Yasak — Düşük Basınçlı Ventilasyon ve Spontan Solunum Önceliği',
      content:
        'N₂O kapalı mediastinal hava boşluğuna azottan 34 kat hızlı difüze olur ve dakikalar içinde tansiyon pnömomediastinum, masif boyun amfizemi veya eşlik eden pnömotoraks patlaması yaratır. Acil cerrahilerde mümkünse rejyonal anestezi (plevral riskli bloklar ✕!) seç; genel anestezi zorunluysa O₂/hava karışımı, VT 5–6 mL/kg PBW, düşük PEEP (0–5 cmH₂O; tansiyonda 0!), Pplato < 25–28 cmH₂O uygula ve recruitment manevrası yapma!',
    },
    {
      number: 3,
      title: 'Özofagus Rüptüründe Kör NG/OG/TEE Yasak — Trakeobronşiyal Yırtıkta Spontan FOB ile Distale Geç',
      content:
        'Boerhaave veya iatrojenik özofagus perforasyonunda kör nazogastrik/orogastrik tüp ya da TEE probu itmek yırtığı büyütüp mediastene doğrudan geçişe yol açar (kesinlikle yasak!). Trakeobronşiyal yırtıkta ise pozitif basınçlı maske ventilasyonu hava kaçağını katlar → uyanık veya spontan solunumlu fiberoptik bronkoskopi (FOB) ile yırtığı görerek ETT kafını yırtığın distaline nazikçe yerleştir (kaf basıncı minimal sızdırmazlıkta tutulur).',
    },
    {
      number: 4,
      title: 'Eşlik Eden Gizli Pnömotoraksı (%20–30) ve Tansiyon Pnömomediastinumu POCUS ile İzle',
      content:
        'Mediastinal hava plevra yaprağını yırtarak hızla tek veya iki taraflı tansiyon pnömotoraksa dönüşebilir. Her pnömomediastinum vakasında indüksiyon öncesi ve intraoperatif hemodinamik/basınç değişikliğinde yatak başı POCUS yap; ancak yaygın göğüs duvarı subkutan amfizeminin ultrason penceresini bozabileceğini ("E-çizgileri / akustik gölge") unutma — klinik tansiyon varsa grafi beklemeden dekompresyon yap!',
    },
    {
      number: 5,
      title: 'Servikal Subkutan Amfizemde Ekstübasyon Öncesi Mutlaka Kaf Kaçak (Cuff-Leak) Testi Yap',
      content:
        'Mediastenden boyna ve retrofarenkse yayılan hava, laringeal/faringeal yumuşak dokularda bası ve ödem oluşturarak ekstübasyon sonrası ani üst hava yolu tıkanıklığına yol açabilir. Belirgin servikofasiyal amfizem (özellikle uzun laparoskopik/robotik kapnomediastinum sonrası!) varsa ekstübasyon öncesi mutlaka kaf kaçak testi (ve gerekirse fiberoptik değerlendirme) yap; kaçak yoksa veya amfizem ilerliyorsa entübe olarak YBÜ’de izle (CO₂ birkaç saatte emilir)!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ventilasyon Mekanikleri (Mediastinal Hava Genişlemesini Önleme)',
      direction: 'down',
      target: 'VT 5–6 mL/kg PBW · PEEP 0–5 cmH₂O (tansiyonda 0!) · Pplato < 25–28 cmH₂O · N₂O ✕',
      rationale:
        'Yüksek hava yolu basıncı ve PEEP alveoler/trakeal kaçaktan mediastene hava pompalanmasını artırır ve venöz dönüşü daha da düşürür.',
    },
    {
      parameter: 'Venöz Dönüş ve Kalp Dolumu (Tansiyon Pnömomediastinum / Pnömoperikardiyumda)',
      direction: 'up',
      target: 'OAB ≥ 65 mmHg · Yeterli ön yük (kristalloid bolusu + erken Noradrenalin) · Taşikardiyi baskılama!',
      rationale:
        'Ekstraperikardiyal tamponad fizyolojisinde kalp debisi yüksek ön yüke ve refleks taşikardiye bağımlıdır; vazodilatör indüksiyon ve yüksek PEEP ani kardiyak arreste yol açar.',
    },
    {
      parameter: 'Gaz Rezorpsiyonu (Komplike Olmayan Spontan Pnömomediastinumda)',
      direction: 'up',
      target: 'FiO₂ %80–100 (nitrojen washout; KOAH hiperkapni / bleomisin riski yoksa) · N₂O KESİNLİKLE ✕',
      rationale:
        'Yüksek konsantrasyonda oksijen mediastinal azotun kana difüzyon gradiyentini artırarak hava rezorpsiyonunu 4–6 kat hızlandırır.',
    },
    {
      parameter: 'Laparoskopik / Robotik İnsüflasyon (Kapnomediastinum Geliştiğinde)',
      direction: 'down',
      target: 'Pnömoperitoneum basıncı ≤ 8–10 mmHg (hemodinami bozulursa derhal 0 mmHg / söndür!)',
      rationale:
        'Diyafragmatik hiatustan mediastene CO₂ geçişi doğrudan intraabdominal insüflasyon basıncıyla orantılıdır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O) — Mutlak Kontrendikasyon',
        detail:
          'Kapalı mediastinal ve servikal hava boşluklarına hızla difüze olarak hacmi katlar; tansiyon pnömomediastinum, hava yolu basısı ve eşlik eden pnömotoraks rüptürüne yol açar.',
        alternative: 'O₂ / hava karışımı (veya komplikasyonsuz spontan olguda yüksek FiO₂ nitrojen washout) + Sevofluran / Propofol TIVA.',
      },
      {
        agent: 'Kör NG / OG Tüp, Buji ve TEE Probu (Özofagus Perforasyonu / Boerhaave Şüphesinde)',
        detail:
          'Mevcut özofagus yırtığını genişletir, yanlış pasajla doğrudan mediastene girer ve kontaminasyonu/mediastiniti ağırlaştırır.',
        alternative: 'Gerekliyse yalnızca endoskopik/cerrahi doğrudan görüş altında yerleştirme.',
      },
      {
        agent: 'Yüksek Basınçlı Maske Ventilasyonu, Yüksek PEEP ve Recruitment Manevraları',
        detail:
          'Trakeobronşiyal yırtıkta veya alveoler barotravmada mediastene sürekli hava pompalar; tansiyon pnömomediastinumda venöz dönüşü anında keser.',
        alternative: 'Trakeal yırtıkta spontan solunumlu FOB; genel anestezide düşük VT (5–6 mL/kg PBW), PEEP 0–5 cmH₂O, Pplato < 25–28 cmH₂O.',
      },
      {
        agent: 'Supraklaviküler, Paravertebral, İnterkostal ve İnterskalen Bloklar (ve Kör Subklavyen Kateter)',
        detail:
          'Boyun/supraklaviküler subkutan amfizem USG görüntüsünü ve anatomik işaretleri tamamen bozar; yüksek iatrojenik pnömotoraks ve frenik felç riski taşır.',
        alternative: 'Plevra ve boyundan uzak distal periferik bloklar veya uygun vakada nöraksiyel anestezi; santral hat gerekirse USG ile femoral ven (boyun amfizemi yoğunsa!).',
      },
    ],
    caution: [
      {
        agent: 'Kardiyodepresan / Güçlü Vazodilatör İndüksiyon Bolusları (Yüksek Doz Propofol) — Tansiyon Pnömomediastinumda',
        detail:
          'Tamponad benzeri ekstraperikardiyal basıda ön yükü ve sempatik tonusu aniden yıkarak kardiyak arrest yapabilir → Ketamin veya Etomidat + önceden sıvı yüklemesi ve hazır vazopresör tercih et!',
      },
      {
        agent: 'Desfluran ve Öksürük/Kusma Tetikleyen Ajanlar',
        detail:
          'Şiddetli öksürük veya postoperatif kusma (PONV) intratorasik/özofageal basıncı sıçratarak pnömomediastinumu yeniden alevlendirir → güçlü çoklu antiemetik profilaksi (Deksametazon + Ondansetron + Propofol TIVA) ve sakin ekstübasyon şarttır.',
      },
      {
        agent: 'Yüksek FiO₂ (Nitrojen Washout) — Kronik Hiperkapnik KOAH veya Bleomisin Öyküsü Olanlarda',
        detail:
          'Spontan pnömomediastinumda yüksek O₂ emilimi hızlandırır; ancak kronik CO₂ retansiyonlu KOAH’ta hiperkapniyi, bleomisin öyküsünde ise akciğer toksisitesini tetikleyebilir → bireyselleştir.',
      },
    ],
    preferred: [
      {
        agent: 'Uygun Cerrahilerde Spontan Solunumu Koruyan Rejyonal / Nöraksiyel Anestezi (Boyun/Plevradan Uzak)',
        detail:
          'Pozitif basınçlı ventilasyon gereksinimini tamamen ortadan kaldırarak mediastinal havanın genişlemesini önler.',
      },
      {
        agent: 'Propofol + Remifentanil TIVA (Stabil Hastada) veya Ketamin / Etomidat + Spontan FOB (Tansiyon / Trakeal Yırtıkta)',
        detail:
          'N₂O’suz, düşük PONV’lu ve öksürüksüz derlenme; hemodinamik bası veya trakeal yırtıkta ise spontan solunum ve ön yük koruması sağlar.',
      },
      {
        agent: 'Güçlü Multimodal Antiemetik Profilaksi (Deksametazon + 5-HT₃ Antagonisti + Propofol TIVA)',
        detail:
          'Postoperatif öğürme ve kusma (Boerhaave/Macklin nüks tetikleyicisi!) kesinlikle önlenmelidir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Etiyolojisi Henüz Aydınlatılmamış Yeni Pnömomediastinum (Boerhaave veya Trakeobronşiyal Yırtık Dışlanmamış)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — ACİL TANIYI TAMAMLA',
      detail:
        'Toraks BT (+ klinik şüphede suda çözünen özofagografi ve FOB) ile özofagus ve hava yolu perforasyonu dışlanmadan hiçbir elektif girişime alınmaz.',
    },
    {
      condition: 'Komplike Olmayan Spontan Pnömomediastinum (Macklin Etkisi — Aktif Mediastinal Hava Var)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ 7–14 GÜN ERTELE (REZOLÜSYONA DEK)',
      detail:
        'Genellikle 1–2 haftada tamamen emilir; elektif ameliyat öncesinde radyolojik rezolüsyonun (akciğer grafisi / BT) görülmesi pozitif basınçlı ventilasyon riskini sıfırlar.',
    },
    {
      condition: 'Eşlik Eden Tedavi Edilmemiş Pnömotoraks, İlerleyici Servikal Amfizem veya Hemodinamik Bası',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELE · ACİL DEKOMPRESYON / İZLEM',
      detail:
        'Önce eşlik eden pnömotoraksın drenajı ve hava yolu/hemodinami güvenliği sağlanmalıdır.',
    },
    {
      condition: 'Radyolojik Olarak Tam Rezolüsyona Ulaşmış Geçmiş Spontan Pnömomediastinum',
      decision: 'proceed',
      decisionLabel: 'STANDART KORUYUCU PROTOKOLLE DEVAM',
      detail:
        'Altta yatan astım/öksürük optimize edildikten ve rezolüsyon doğrulandıktan sonra düşük basınçlı ventilasyon ve N₂O’dan kaçınarak güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Başlangıç mekanizmasını mutlaka netleştir: Şiddetli kusma/öğürme veya endoskopi/TEE (Boerhaave!), yakın tarihli entübasyon/bronkoskopi/toraks travması (trakeobronşiyal yırtık!), astım atağı/öksürük/doğum/vaping (spontan Macklin) veya diş/boyun enfeksiyonu (inen nekrotizan mediastinit).',
        'Kırmızı bayrak semptomlarını sorgula: Ateş, üşüme, şiddetli retrosternal/sırt ağrısı, disfaji, hemoptizi, ses kısıklığı/rinolali, boyun dolgunluğu, dispne veya ortopne.',
        'Fizik muayenede boyun ve supraklaviküler çukurda krepitasyon (subkutan amfizem), trakeal deviasyon, prekordiyumda kalp atımıyla senkron çıtırtı sesi (Hamman işareti), boyun ven dolgunluğu, pulsus paradoksus ve tek/iki taraflı solunum sesi azalmasını (eşlik eden PTX!) değerlendir.',
        'Hava yolu muayenesinde servikal şişlik, ağız açma kısıtlılığı, retrofaringeal/uvula ödemi veya stridor varlığını kontrol et.',
      ],
      diagnosticsAndLabs: [
        'Toraks BT (Altın Standart): Mediastinal hava hacmi, pnömoperikardiyum, gizli pnömotoraks (%20–30), plevral efüzyon (Boerhaave’de sıklıkla sol taraflı!), mediastinal sıvı/koleksiyon ve trakeobronşiyal duvar devamsızlığını gösterir.',
        'Şüpheli Özofagus Perforasyonunda: Suda çözünen kontrastlı özofagografi / oral kontrastlı BT (baryum KULLANILMAZ — şiddetli mediastinit yapar!).',
        'Şüpheli Trakeobronşiyal Yaralanmada: Tanısal ve planlayıcı fleksibl fiberoptik bronkoskopi (FOB).',
        'EKG + EKO (Hemodinamik instabilite veya pnömoperikardiyum varsa — not: mediastinal hava EKO akustik penceresini bozabilir; düşük voltaj / ST-T değişiklikleri görülebilir).',
        'Laboratuvar: Hemogram, CRP/prokalsitonin, laktat, AKG (hipoksemi/hiperkapni), kan grubu ve cross-match (sekonder perforasyon cerrahisinde).',
      ],
      optimizationAndConsults: [
        'Göğüs Cerrahisi Konsültasyonu: Tüm sekonder şüphelerde, eşlik eden pnömotoraksta, masif ilerleyici servikal amfizemde veya hemodinamik basıda acil cerrahi ekip hazır olmalıdır.',
        'Boerhaave / Özofagus Rüptüründe: Ağızdan alım kesin kesilir, erken geniş spektrumlu IV antibiyotik + antifungal (Candida kapsamı!) başlanır, sepsis sıvı resüsitasyonu yapılır ve kör NG/OG tüp kesinlikle takılmaz.',
        'Astım/KOAH kaynaklı Macklin olgusunda bronkodilatör ve öksürük baskılayıcı optimizasyon sağlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Sekonder Perforasyon Dışı Acil Vakalar: Mümkünse pozitif basınçlı ventilasyondan tamamen kaçınan plevra/boyundan uzak rejyonal veya nöraksiyel anestezi tercih edilir.',
        'Boerhaave / Özofagus Rüptürü Cerrahisi: Genel anestezi + hızlı seri indüksiyon (RSI — krikoid bası veya yüksek basınçlı maske ventilasyonu yapmadan, aspirasyon riskini yöneterek) ve gerekirse tek akciğer ventilasyonu (göğüs cerrahisi yaklaşımına göre).',
        'Trakeobronşiyal Yırtık Onarımı: Spontan solunumu koruyarak uyanık/sedasyonlu FOB eşliğinde ETT kafının yırtığın distaline ilerletilmesi; karinal veya ana bronş yırtığında selektif ana bronş entübasyonu / FOB eşliğinde bronş blokeri veya V-V ECMO köprüsü!',
      ],
      monitoringAndAccess: [
        'Hemodinamik bası (tansiyon pnömomediastinum / pnömoperikardiyum), Boerhaave sepsisi veya torasik perforasyon cerrahisinde indüksiyon öncesi invaziv arteriyel kateterizasyon + iki geniş çaplı IV yol (boyun amfizemi yoğunsa santral kateter için USG ile femoral ven seç!).',
        'Sürekli kapnografi, hava yolu tepe/plato basıncı ve dinamik kompliyans eğrileri (laparoskopik kapnomediastinumda ani EtCO₂ yükselmesi ilk alarmdır!).',
        'Odada yatak başı POCUS + acil tüp torakostomi seti + zor hava yolu arabası + hazır fiberoptik bronkoskop bulundurulur.',
      ],
      airwayManagement: [
        'Servikofasiyal amfizem varsa hava yolu anatomisi bozulmuş ve retrofarenks daralmış olabilir → ilk hamlede video laringoskop veya uyanık FOB hazırlığı yap.',
        'Trakeal yırtık şüphesinde kör entübasyon, sert stile/buji ile kör ilerletme ve yüksek kaf basıncı KESİNLİKLE YASAKTIR! FOB ile yırtık seviyesini gör, tüpü yırtığın distaline geçir ve kafı en düşük sızdırmazlık basıncında (< 20–25 cmH₂O) şişir.',
        'Maske ventilasyonu gerekirse basıncı düşük (< 15 cmH₂O) tut; Boerhaave’de mide şişmesini ve özofagus kontaminasyonunu önle.',
      ],
      inductionAndMaintenance: [
        'N₂O KESİNLİKLE KULLANILMAZ! O₂/hava (veya komplikasyonsuz spontan olguda yüksek FiO₂) + Propofol/Remifentanil TIVA veya Sevofluran.',
        'Tansiyon pnömomediastinum / pnömoperikardiyum varsa indüksiyonda tamponad fizyolojisi prensipleri geçerlidir: Ön yükü koru, refleks taşikardiyi kırma, Ketamin veya Etomidat seç, göğüs cerrahisi hazır ve örtülü iken (acil dekompresyon hazırlığıyla) indükle!',
        'İntraoperatif laparoskopik kapnomediastinum gelişirse: Cerrahı uyar, pnömoperitoneum basıncını 8–10 mmHg’ye düşür, dakika ventilasyonunu düşük plato basıncını koruyarak (solunum hızını hafif artırarak, VT/PEEP yükseltmeden!) ayarla ve POCUS ile pnömotoraksı dışla.',
      ],
      ventilationFluidPosition: [
        'Düşük Basınçlı Ventilasyon: VT 5–6 mL/kg PBW, PEEP 0–5 cmH₂O (tansiyon pnömomediastinumda 0 cmH₂O!), Pplato < 25–28 cmH₂O; recruitment manevrası YAPMA!',
        'Trakeal yırtık onarımında minimal hava yolu basıncı ve gereğinde aralıklı apne/yüksek frekanslı jet ventilasyon veya ECMO cerrahla koordine edilir.',
        'Sıvı Yönetimi: Tansiyon/tamponad fizyolojisinde ve Boerhaave sepsisinde yeterli intravasküler hacim korunur; stabil Macklin vakasında övolemi sürdürülür.',
      ],
      emergenceAndExtubation: [
        'Kaf Kaçak (Cuff-Leak) Testi Zorunluluğu: Boyun/yüz subkutan amfizemi veya uzun laparoskopik kapnomediastinum gelişen her hastada ekstübasyon öncesi kaf indirilerek hava kaçağı (> %10–15 veya > 110–130 mL) doğrulanmalıdır! Kaçak yoksa veya boyun amfizemi hızla artmışsa hasta entübe şekilde YBÜ’ye alınır (CO₂ birkaç saatte rezorbe olur).',
        'Öksürüksüz, ıkınmasız ve bulantısız ekstübasyon (Remifentanil / IV Lidokain + güçlü PONV profilaksisi + Sugammadeks ile tam NMB derlenmesi).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Sekonder perforasyon onarımı, tansiyon pnömomediastinum veya belirgin servikal amfizemi olan tüm hastalar YBÜ’de izlenir.',
        'Laparoskopik kapnomediastinum sonrası ekstübe edilen hastalarda ilk 4–6 saat boyunca stridor, ses değişikliği, boyun şişliği artışı, göğüs ağrısı ve SpO₂ düşüşü (geç pnömotoraks!) yakından takip edilir; çekilen akciğer grafisiyle rezolüsyon/PTX dışlanır.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (Parasetamol, uygun plevradan uzak bloklar veya torasik onarımda torakal epidural/ESP — plevral ponksiyon riski olmayan teknikle) + agresif öksürük ve bulantı/kusma (PONV) kontrolü.',
        'Postoperatif yoğun öksürük veya öğürme pnömomediastinumun nüksüne ve trakeal/özofageal dikiş hattı ayrışmasına neden olabilir!',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geç Mediastinit Alarmı: Post-op yeni ateş, taşikardi, lökositoz, plevral efüzyon artışı veya göğüs ağrısı gelişirse atlanmış özofagus perforasyonu / mediastinit açısından acil kontrastlı Toraks BT çekilir.',
        'Taburculuk Eğitimi (Spontan Pnömomediastinum): Tam radyolojik rezolüsyona dek (genellikle 2–4 hafta) ağır efor, üflemeli çalgı, Valsalva, uçuş ve kalıcı/uzun süreli tüplü dalış (SCUBA) kısıtlanır; vaping/sigara/inhalan bırakma desteği verilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pm-macklin-vs-perforation',
      title: 'Masum Macklin mi, Ölümcül Perforasyon (Boerhaave / TBY) mu? — Karar Algoritması',
      badge: 'Hayati Ayırım',
      tone: 'indigo',
      items: [
        'Spontan (Macklin) Lehine: Genç hasta, astım/öksürük/vaping/doğum/egzersiz tetikleyicisi, ateşsiz, hemodinami tamamen stabil, lökositoz/CRP normal, plevral efüzyon yok, Toraks BT’de yalnızca mediastinal/servikal hava (sıvı veya özofagus duvar kalınlaşması yok).',
        'Boerhaave / Özofagus Rüptürü Lehine (ACİL!): Şiddetli kusma (Mackler triadı: kusma + alt göğüs ağrısı + subkutan amfizem — her zaman tam olmaz!) veya endoskopi/TEE/NG öyküsü, ateş, taşikardi, sol plevral efüzyon, mediastinal sıvı/hava-sıvı seviyesi, sepsis. Doğrulama: Suda çözünen kontrastlı özofagografi / oral kontrastlı BT (Baryum ✕!).',
        'Trakeobronşiyal Yaralanma Lehine (ACİL!): Künt/penetran travma veya zor entübasyon/DLT/trakeostomi öyküsü, hızla ilerleyen masif subkutan amfizem, hemoptizi, tüp torakostomiye rağmen durmayan masif hava kaçağı ve akciğerin ekspanse olmaması ("düşmüş akciğer" işareti). Doğrulama: Fleksibl FOB!',
      ],
    },
    {
      id: 'pm-laparoscopic-capnomediastinum',
      title: 'İntraoperatif Laparoskopik / Robotik CO₂ Pnömomediastinum (Kapnomediastinum)',
      badge: 'Ameliyathane Pratiği',
      tone: 'sky',
      items: [
        'En Sık Cerrahiler: Laparoskopik/robotik hiatal herni, Nissen funduplikasyon, özofajektomi/Heller miyotomi, adrenal/nefrektomi (retroperitoneal insüflasyon) ve uzun süreli yüksek basınçlı pelvik/abdominal robotik vakalar.',
        'İlk Belirtiler: Dakika ventilasyonuna yanıt vermeyen ani EtCO₂ artışı, boyun/yüz/göğüs ön duvarında krepitasyon, hafif–orta pik basınç artışı (eşlik eden kapnotoraks varsa ani SpO₂ düşüşü + tek taraflı ses azalması!).',
        'Yönetim: (1) N₂O kesinlikle kapalı; (2) Cerrahla konuşup pnömoperitoneum basıncını 8–10 mmHg’ye düşür (hemodinami bozulursa geçici desüflasyon / açık cerrahiye dönüş); (3) POCUS ile kapnotoraksı dışla (varsa düşük PEEP + cerrahi tamir — hemodinami stabilse CO₂ kapnotoraksı çoğunlukla göğüs tüpü olmadan saatler içinde emilir, tansiyonsa dekompresyon!); (4) Ekstübasyon öncesi MUTLAKA kaf kaçak (cuff-leak) testi yap!',
      ],
    },
    {
      id: 'pm-iatrogenic-tracheal-rupture',
      title: 'Anestezistin Kâbusu: İatrojenik Entübasyon / DLT Kaynaklı Arka Membranöz Trakea Yırtığı',
      badge: 'Hava Yolu Komplikasyonu',
      tone: 'rose',
      items: [
        'Risk Faktörleri: Kadın cinsiyet, kısa boy (< 160 cm), > 50 yaş, kronik steroid kullanımı, acil/zor entübasyon, sert stile/buji çıkıntısı, aşırı kaf şişirme (özellikle N₂O ile!) ve çift lümenli endotrakeal tüp (DLT) yerleştirilmesi.',
        'Klinik Tablo: Çoğunlukla distal trakeanın arka membranöz (pars membranacea) duvarında uzunlamasına yırtık oluşur; entübasyon sonrası dakikalar–saatler içinde hızla büyüyen boyun/göğüs subkutan amfizemi, pnömomediastinum, pnömotoraks ve hemoptizi gelişir.',
        'Hemen Ne Yapmalı?: Pozitif basınçlı ventilasyonu en düşük basınca çek, acil FOB ile yırtığın yerini ve boyunu değerlendir; ETT kafını FOB eşliğinde yırtığın DİSTALİNE yerleştir (düşük kaf basıncı!) ve göğüs cerrahisini çağır. Küçük (< 2 cm), stabil, özofagus prolapsusu ve mediastinit olmayan seçilmiş yırtıklar konservatif (spontan solunum / distal köprüleme + antibiyotik) izlenebilirken, büyük/hava kaçaklı yırtıklar acil cerrahi onarım gerektirir.',
      ],
    },
    {
      id: 'pm-hamman-obstetric',
      title: 'Obstetrik Hamman Sendromu (Doğum İlişkili Spontan Pnömomediastinum)',
      badge: 'Obstetrik',
      tone: 'amber',
      items: [
        'Mekanizma: Doğumun 2. evresindeki yoğun ve tekrarlayıcı Valsalva/ıkınma manevraları sonrası Macklin etkisiyle spontan pnömomediastinum + boyun/yüz subkutan amfizemi gelişir (~1/100.000 doğum; çoğunlukla nullipar, uzun 2. evre).',
        'Ayırıcı Tanı: Akut göğüs ağrısı ve dispne nedeniyle mutlaka pulmoner emboli, amniyon sıvı embolisi, aort diseksiyonu, miyokart iskemisi ve Boerhaave sendromu hızla dışlanmalıdır.',
        'Anestezi Yönetimi: Komplike değilse selimdir ve konservatif (O₂ + analjezi) iyileşir. Aktif doğum sürüyorsa ıkınma basıncını kırmak için erken epidural analjezi + yardımlı 2. evre; acil sezaryen gerekirse pozitif basınçtan kaçınmak için nöraksiyel anestezi (spinal/epidural) genel anesteziye tercih edilir; genel anestezi şartsa N₂O ✕ ve düşük basınçlı ventilasyon uygulanır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Tansiyon Pnömomediastinum / Masif Servikal Amfizem ve Eşlik Eden Pnömotoraks Krizi',
    subtitle: 'Ani Hipotansiyon (Tamponad Benzeri) + Pik Basınç / EtCO₂ Artışı + Hızla Büyüyen Boyun Amfizemi',
    triggers: [
      'N₂O uygulanması, yüksek PEEP / recruitment manevrası veya laparoskopik yüksek insüflasyon basıncı',
      'İatrojenik trakeobronşiyal yırtık (entübasyon/DLT) veya bozulmuş alveoler barotravma',
      'Mediastinal havanın plevraya yırtılarak eş zamanlı tansiyon pnömotoraksa dönüşmesi',
    ],
    recognition: [
      'Hızla yükselen tepe/plato hava yolu basıncı (ve laparoskopide fırlayan EtCO₂), boyun/göğüs/yüzde dakikalar içinde şişen krepitasyon',
      'Refrakter hipotansiyon, taşikardi, boyun ven dolgunluğu, pulsus paradoksus, kalp seslerinde boğukluk/Hamman işareti (ekstraperikardiyal tamponad!)',
      'Eşlik eden pnömotoraksta tek/iki taraflı solunum sesi kaybı ve ani SpO₂ çöküşü (not: yaygın subkutan amfizem POCUS görüntüsünü perdeleyebilir!)',
    ],
    immediateSteps: [
      '1. N₂O’yu DERHAL KAPAT, FiO₂ %100 yap, PEEP’i 0 cmH₂O’ya indir, laparoskopik cerrahiyse pnömoperitoneumu DERHAL SÖNDÜR (0 mmHg) ve düşük basınçlı manuel ventilasyona geç (mümkünse spontan solunuma izin ver).',
      '2. Ön yükü desteklemek için hızlı kristalloid bolusu + Noradrenalin infüzyonu başlat; göğüs cerrahisini ACİL ameliyathaneye çağır.',
      '3. Eşlik Eden Pnömotoraksı Hızla Dışla / Tedavi Et: Oskültasyon + POCUS (pencere açıksa) ile pnömotoraks şüphesi varsa grafi beklemeden 4.–5. İKA ön–orta aksiller hattan acil iğne/parmak torakostomi ve göğüs tüpü uygula.',
      '4. Trakeal Yırtık Şüphesi Varsa: Acil FOB ile trakeobronşiyal ağacı incele; yırtık görülürse ETT kafını yırtığın distaline al.',
      '5. Pnömotoraks Yok/Drene Edilmiş Olmasına Rağmen Tamponad Şoku Sürüyorsa (Gerçek Tansiyon Pnömomediastinum / Pnömoperikardiyum): Göğüs cerrahisi tarafından acil suprasternal (servikal) mediastinotomi (veya subksifoid perikardiyal/mediastinal dekompresyon) ile kapalı basınç derhal boşaltılır!',
      '6. Hava Yolu Güvenliği: Masif servikal/retrofaringeal amfizem gerileyene ve kaf kaçak testi pozitif olana dek hastayı ASLA ekstübe etme — entübe şekilde YBÜ’ye transfer et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=tension-pneumothorax',
    portalEmergencyLabel: 'Tansiyon Pnömotoraks Acil Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Etiyoloji netleştirildi: Özofagus perforasyonu (Boerhaave) ve trakeobronşiyal yırtık BT / özofagografi / FOB ile dışlandı veya acil onarım planlandı.',
    'N₂O kesinlikle kapalı; O₂/hava (veya komplikasyonsuz spontan olguda yüksek FiO₂), VT 5–6 mL/kg PBW, PEEP 0–5 cmH₂O, Pplato < 25–28 cmH₂O hazır.',
    'Boerhaave şüphesinde kör NG/OG tüp ve TEE kesinlikle yasaklandı; trakeal yırtık şüphesinde FOB hazırlandı.',
    'Eşlik eden pnömotoraks (%20–30) tarandı; odada POCUS ve acil torakostomi + göğüs tüpü seti el altında hazır.',
    'Servikal subkutan amfizem veya laparoskopik kapnomediastinum varsa ekstübasyon öncesi kaf kaçak (cuff-leak) testi ve YBÜ planı yapıldı.',
    'Postoperatif öksürük ve kusmayı (PONV) önlemek için güçlü çoklu antiemetik profilaksi ve sakin ekstübasyon planlandı.',
  ],
  contextualLinks: [
    {
      label: 'Pnömotoraks (N₂O Fiziği · POCUS · Laparoskopik Kapnotoraks)',
      href: '#arac=comorbidities&sub=pneumothorax',
      badge: 'Komorbidite',
    },
    {
      label: 'Tansiyon Pnömotoraks — İlk 60 Saniye Acil Protokolü',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil Kriz',
    },
    {
      label: 'Santral Hava Yolu Obstrüksiyonu (Trakeal Bası & FOB Yönetimi)',
      href: '#arac=comorbidities&sub=central-airway-obstruction',
      badge: 'Hava Yolu',
    },
    {
      label: 'Plevral Efüzyonlar (Boerhaave İlişkili Sol Efüzyon & Drenaj)',
      href: '#arac=comorbidities&sub=pleural-effusion',
      badge: 'Komorbidite',
    },
    {
      label: 'Astım (Spontan Macklin Pnömomediastinum Tetikleyicisi)',
      href: '#arac=comorbidities&sub=asthma',
      badge: 'Komorbidite',
    },
    {
      label: 'Preoperatif Pulmoner Risk & Solunum Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-op Modül',
    },
  ],
  references: [
    {
      citation:
        'Chirica M, Kelly MD, Siboni S, et al. Esophageal emergencies: WSES guidelines. World J Emerg Surg. 2019;14:26.',
      type: 'guideline',
      note: 'Boerhaave sendromu ve iatrojenik özofagus perforasyonunda tanı (suda çözünen kontrastlı BT/özofagografi), kör NG yasağı, sepsis ve cerrahi yönetim.',
    },
    {
      citation:
        'Kouritas VK, Papagiannopoulos K, Lazaridis G, et al. Pneumomediastinum. J Thorac Dis. 2015;7(Suppl 1):S44-S49 & Sahni S, et al. Spontaneous pneumomediastinum: time for consensus. N Am J Med Sci. 2013.',
      type: 'guideline',
      note: 'Macklin etkisi, spontan vs sekonder ayırımı, Hamman sendromu, nitrojen washout ve tansiyon pnömomediastinum dekompresyonu.',
    },
    {
      citation:
        'Cardillo G, Carbone L, Carleo F, et al. Tracheal lacerations after endotracheal intubation: a proposed morphological classification to guide non-surgical treatment. Eur J Cardiothorac Surg. 2010 & Grewal HS, et al. Treatment of tracheobronchial injuries. Chest. 2019.',
      type: 'guideline',
      note: 'İatrojenik entübasyon/DLT arka membranöz trakea yırtığı risk faktörleri, FOB ile distal kaf yerleştirme ve konservatif vs cerrahi karar.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Pneumomediastinum, Laparoscopic Capnomediastinum & Thoracic Trauma Anesthesia.',
      type: 'textbook',
      note: 'N₂O mutlak yasağı, laparoskopik CO₂ kapnomediastinum, ekstübasyon öncesi kaf kaçak testi ve ekstraperikardiyal tamponad hemodinamisi.',
    },
  ],
};
