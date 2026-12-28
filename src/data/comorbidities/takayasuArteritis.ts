import { ComorbidityDefinition } from '../../types/comorbidities';

export const takayasuArteritis: ComorbidityDefinition = {
  id: 'takayasu-arteritis',
  name: 'Takayasu Arteriti (Nabızsızlık Hastalığı — Büyük Damar Vasküliti)',
  englishName:
    'Takayasu Arteritis (Pulseless Disease — ORPHA:3287) — Four-Limb BP Mapping & False Hypotension Trap, Bilateral Carotid/Vertebral Protection, Aortic Regurgitation & Coronary Ostial Stenosis, Awake Titrated Epidural & Steroid Stress Dosing',
  shortCode: 'Takayasu Arteriti',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['romatolojik_immunolojik'],
  isOrphan: true,
  orphaCode: 'ORPHA:3287',
  aliases: [
    'Takayasu Arteriti',
    'Takayasu Arteritis',
    'Nabızsızlık Hastalığı',
    'Pulseless Disease',
    'Aortik Ark Sendromu',
    'ORPHA:3287',
    'Büyük Damar Vasküliti',
    'Orta Aort Sendromu',
  ],
  tags: [
    { label: 'ORPHA:3287 · 4 Ekstremite Tansiyon Haritası ŞART! (Bilateral Kol Darlığı = Yalancı Hipotansiyon → Bacak/Femoral Ölç!)', tone: 'rose' },
    { label: 'Karotis/Vertebral Stenoz → MAP ≥ Bazal · Nötr Boyun · NIRS · Normokapni (İnme Koruması!)', tone: 'amber' },
    { label: 'Gizli Üçlü: Aort Yetmezliği (%25) · Koroner Ostiyal Stenoz · Renovasküler HT / PAH (%20)!', tone: 'indigo' },
    { label: 'Aktif Fazda Ertele · Stres Doz Steroid · Uyanık Yavaş Titre Epidural (Özellikle Gebelik) · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'Orphanet ORPHA:3287 · EULAR/ACR Büyük Damar Vasküliti · Stoelting’s 8e · Miller’s 10e',
  summary:
    'Takayasu Arteriti (Nabızsızlık Hastalığı — ORPHA:3287), tipik olarak < 40–50 yaş genç kadınları etkileyen, aort ve ana dallarında (subklavyen, karotis, vertebral, renal, mezenterik, iliyak ve pulmoner arterler) granülomatöz panarterit ile segmental stenoz, oklüzyon veya anevrizma oluşturan büyük damar vaskülitidir. Non-vasküler cerrahiye (ve sıkça sezaryene/obstetrik cerrahiye!) gelen Takayasu hastasında altı kritik anestezi kuralı felaketleri önler: (1) Bilateral subklavyen stenozu nedeniyle her iki kolda nabız alınamayabilir veya gerçek merkezi aort basıncı 30–80 mmHg eksik ölçülebilir → DÖRT EKSTREMİTEDEN tansiyon ölçülüp pre-op BT/MR anjiyo haritasına göre en yüksek/sağlam damardan (sıklıkla alt ekstremite/femoral!) monitörizasyon yapılır; (2) Karotis/vertebral stenozda beyin perfüzyonu sabit yüksek MAP’a bağımlıdır → MAP ≥ bazal, kesin normokapni, NÖTR boyun pozisyonu ve Serebral Oksimetri (NIRS) hayati önem taşır; (3) Gizli Aort Yetmezliği (%20–25), koroner ostiyal stenoz (genç kadında sessiz Mİ!), renovasküler hipertansiyon (%50–60) ve Pulmoner Hipertansiyon (%15–20) mutlaka taranır; (4) Uyanık yavaş titre epidural/KSE (ani yüksek spinal ✕!) uyanık serebral izlem avantajı sağlar; (5) Aktif inflamatuvar fazda (yüksek CRP/ESR, karotodini) elektif cerrahi ertelenir; (6) Kronik steroidde stres doz IV Hidrokortizon verilir ve Tosilizumab’ın CRP’yi baskıladığı unutulmaz.',
  redFlagBanner: {
    title: 'TAKAYASU ARTERİTİ 5 MUTLAK ANESTEZİ TUZAĞI — BİLATERAL KOL YALANCI HİPOTANSİYONU, KAROTİS/VERTEBRAL İNME, GİZLİ KORONER OSTİYAL STENOZ / AY / PAH VE ADRENAL KRİZ',
    message:
      '1) HER İKİ KOLDA SUBKLAVYEN STENOZU = YALANCI HİPOTANSİYON TUZAĞI! KOL TANSİYONU GERÇEK SANTRAL BASINÇTAN 30–80 mmHg DÜŞÜK ÇIKABİLİR — AMELİYAT ÖNCESİ DÖRT EKSTREMİTEDEN ÖLÇÜM YAP VE EN YÜKSEK BASINCI VEREN SAĞLAM DAMARI (SIKLIKLA BACAK / FEMORAL ARTER!) KULLAN (ANCAK ORTA-AORT KOARKTASYONU VARSA BACAK DA DÜŞÜK OLABİLİR → ANJİYO HARİTASINA BAK!). 2) BİLATERAL KAROTİS/VERTEBRAL STENOZDA ANİ HİPOTANSİYON VEYA AŞIRI BOYUN EKSTANSİYONU ANİ İNME YAPAR — NÖTR BOYUN + MAP ≥ BAZAL + NIRS + NORMOKAPNİ! 3) GENÇ KADINDA GİZLİ AORT YETMEZLİĞİ (%25), KORONER OSTİYAL STENOZ (SESSİZ Mİ!) VE PULMONER ARTER TUTULUMUNA BAĞLI PAH (%15–20) MUTLAKA TTE İLE TARANIR! 4) AKTİF İNFLAMATUVAR FAZDA ELEKTİF CERRAHİYİ ERTELE — KRONİK STEROİDDE STRES DOZ IV HİDROKORTİZON ZORUNLUDUR! 5) ANİ YÜKSEK SPİNAL BLOK KATASTROFİK SEREBRAL/KORONER İSKEMİ YAPAR — REJYONAL SEÇİLECEKSE YAVAŞ TİTRE EPİDURAL + HAZIR FENİLEFRİN/NORADRENALİN!',
  },
  cockpitHighlights: [
    {
      label: '4 Ekstremite Haritası',
      value: 'Sağlam Damardan Ölçüm!',
      detail: 'Bilateral subklavyen darlığında kol NIBP güvenilmez → bacak NIBP veya femoral arter hattı (BT/MR anjiyo haritasıyla doğrula!).',
      tone: 'rose',
    },
    {
      label: 'Serebral & Boyun Koruması',
      value: 'MAP ≥ Bazal · NIRS · Nötr Boyun',
      detail: 'Karotis/vertebral stenozda beyin perfüzyonu basınca bağımlıdır; boyun hiperekstansiyonu ve hipokapniden kesinlikle kaçın!',
      tone: 'amber',
    },
    {
      label: 'Gizli Kardiyopulmoner Risk',
      value: 'AY (%25) · Koroner · HT · PAH',
      detail: 'Pre-op TTE şart! Renovasküler HT (LVH), koroner ostiyal stenoz (5-derivasyon EKG!) ve pulmoner arter stenozu/PAH!',
      tone: 'indigo',
    },
    {
      label: 'Steroid & Rejyonal',
      value: 'Stres Doz · Yavaş Titre Epidural',
      detail: 'Aktif fazda ertele! Kronik steroidde IV Hidrokortizon; gebelikte/uygun cerrahide yavaş titre uyanık epidural (tek doz yüksek spinal ✕!).',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Büyük Damar Panarteriti & Numano Anjiyografik Tutulum Haritası: Aort arkı (Tip I), çıkan/inen torasik aort (Tip II), abdominal aort/renal arterler (Tip IV — orta aort sendromu / renovasküler HT!) veya tüm aort (Tip V) tutulabilir. Damar duvarındaki fibrotik kalınlaşma ciddi stenoz/oklüzyonlara, media yıkımı ise aort kökü dilatasyonu, Aort Yetmezliği (%20–25) ve anevrizmalara yol açar.',
    '“Nabızsızlık” ve Yalancı Normotansiyon / Hipotansiyon Tuzağı: Bilateral subklavyen arter darlığı nedeniyle kollardan ölçülen tansiyon normal (110/70) veya düşük görünürken gerçek merkezi aort ve serebral/renal basınç 200/110 mmHg (gizli malign renovasküler hipertansiyon!) olabilir! Tersine darlıklı koldan hipotansiyon sanıp yüksek doz vazopresör vermek beyin kanaması veya aort rüptürüne yol açar.',
    'Serebral, Koroner ve Pulmoner Organ Tutulumu: Karotis/vertebral stenozda serebral otoregülasyon bozulmuştur (inme ve görsel senkop riski!). Koroner ostiyal tutulum (%10–20) genç hastalarda sessiz Mİ nedenidir. Pulmoner arter tutulumu (%15–20) şiddetli Pulmoner Hipertansiyon (PAH) ve sağ ventrikül yetmezliği oluşturur.',
    'İmmünosüpresifler & Biyolojik İlaç Etkileşimleri: Kronik yüksek doz kortikosteroid HPA aks baskılanması (perioperatif adrenal kriz!), osteoporoz ve kırılgan cilt yapar. Anti-IL-6 (Tosilizumab) CRP ve ateşi baskıladığından postoperatif sepsis veya vaskülit alevlenmesi laboratuvarda gizli kalabilir!',
  ],
  severityClassification: {
    title: 'Takayasu Arteriti Klinik Aktivite / Organ Tutulumuna Göre Non-Vasküler Cerrahi Riski',
    rows: [
      {
        stage: 'Remisyondaki Sınırlı Tutulum (Tek Kol Subklavyen Darlığı · Organ Yetmezliği Yok · CRP/ESR Normal)',
        criteria:
          'İmmünosüpresiflerle stabil, aktif inflamasyon yok, TTE normal (AY/PAH/LV disfonksiyonu yok), tek sağlam kol mevcut.',
        anestheticImplication:
          'Elektif cerrahiye alınır. Sağlam koldan NIBP/arter hattı, stres doz steroid (kullanıyorsa), MAP ≥ bazal, nötr boyun ve 5-derivasyon EKG.',
      },
      {
        stage: 'İleri Stenotik / Çoklu Damar Tutulumu (Bilateral Subklavyen + Karotis/Vertebral + Renovasküler HT veya AY/PAH)',
        criteria:
          'Her iki kolda nabız/tansiyon düşük, serebral klodikasyon/senkop, ciddi HT, orta-ciddi AY, koroner ostiyal darlık veya PAH.',
        anestheticImplication:
          'YÜKSEK RİSK! Güncel BT/MR anjiyo haritasına göre bacak/femoral invaziv arter hattı (veya bilateral NIRS + üst/alt ekstremite eşzamanlı izlem!), yavaş titre epidural veya kardiyostabil GA, 5-derivasyon EKG, 24 sa YBÜ!',
      },
      {
        stage: 'Aktif İnflamatuvar Alevlenme (Ateş, Karotodini, Yükselen CRP/ESR, Yeni Vasküler İskemi / Kontrolsüz Malign HT)',
        criteria:
          'Aktif damar duvarı inflamasyonu ve hızla ilerleyen stenoz/tromboz dönemi (NIH aktivite kriterleri ≥ 2).',
        anestheticImplication:
          'ELEKTİF NON-VASKÜLER CERRAHİYİ MUTLAK ERTELE! Önce romatoloji ile steroid/biyolojik remisyon indüksiyonu sağlanır; yalnızca acil cerrahide maksimum invaziv monitörizasyonla alınır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Dört Ekstremite Tansiyon Haritası + Güncel BT/MR Anjiyo Olmadan İndüksiyona Başlama!',
      content:
        'Her iki kol VE her iki bacak tansiyonu ölçülerek hastanın anjiyografik stenoz haritasıyla karşılaştırılır. Tek kol sağlamsa o koldan, her iki subklavyen darsa alt ekstremiteden (uyluk/ayak bileği NIBP veya femoral/dorsalis pedis arter hattı!) izlem yapılır. Hem üst hem alt ekstremitede (mid-aortik) darlık varsa birden fazla bölgeden NIBP/arter + Serebral NIRS + idrar çıkışı birlikte izlenir.',
    },
    {
      number: 2,
      title: 'Karotis & Vertebral Koruması: Nötr Boyun + MAP ≥ Bazal + Kesin Normokapni + Serebral NIRS!',
      content:
        'Karotis ve vertebral arterleri daralmış Takayasu hastasında entübasyon sırasında aşırı boyun ekstansiyonu/rotasyonu serebral akımı keser → video laringoskop ile NÖTR boyun pozisyonu şarttır! MAP uyanık bazalin %95–110’unda, PaCO₂ kesin normokapnide (35–42 mmHg) tutulur; genel anestezide bilateral Serebral Oksimetri (NIRS) düşüşü (> %20) erken iskemi alarmı verir.',
    },
    {
      number: 3,
      title: 'Uyanık Yavaş Titre Epidural / KSE (Özellikle Obstetrikte!) vs Ani Yüksek Spinal Yasağı!',
      content:
        'Genç kadın prevalansı nedeniyle Takayasu hastaları sıkça sezaryen/obstetrik cerrahiye gelir. Uyanık yavaş titre epidural anestezi (veya düşük doz KSE), hastanın bilinç ve görme durumunu doğrudan takip ederek serebral perfüzyonu doğrulama avantajı sunar! Buna karşın tek doz yüksek spinal blok ani derin hipotansiyon ve beyin/koroner iskemisi yaptığı için KAÇINILIR.',
    },
    {
      number: 4,
      title: 'Gizli Kardiyopulmoner Üçlüyü (AY · Koroner Ostiyal Stenoz · PAH) Pre-op TTE ile Dışla!',
      content:
        'Genç yaşa aldanma! Aort kökü tutulumu (%20–25 Aort Yetmezliği — bradikardi ve yüksek SVR’den kaçın!), koroner ostiyal stenoz (5-derivasyon EKG DII+V5, taşikardi ve hipotansiyondan kaçın!) ve pulmoner arter stenozu (PAH — hipoksi/hiperkapni/asidozdan kaçın!) anestezi stratejisini tamamen değiştirir.',
    },
    {
      number: 5,
      title: 'Aktif İnflamatuvar Fazda Elektif Cerrahiyi Ertele — Kronik Steroidde Stres Dozu Ver!',
      content:
        'Aktif vaskülit fazında (yüksek CRP/ESR, yeni vasküler ağrı) perioperatif tromboz, inme ve yara açılması yüksektir → önce remisyon! Uzun süreli kortikosteroid alan hastada HPA aks baskılanması nedeniyle ameliyat sabahı oral doz + orta-majör cerrahide IV Hidrokortizon 50–100 mg (ardından 24–48 saat 8 saatte bir 25–50 mg) uygulanır.',
    },
    {
      number: 6,
      title: 'Stenotik Arteriyel Ponksiyondan Kaçın & Antihipertansif / Antiplatelet Sürekliliğini Koru',
      content:
        'İnflame, fibrotik veya stenotik arterlere invaziv kanülasyon tromboz ve psödoanevrizma riski taşır → yalnızca USG kılavuzluğunda en sağlam arter seçilir (kısa süreli, en küçük çap!). Renovasküler HT ilaçları ve Aspirin (tromboz koruması!) sürdürülür; Tosilizumab kullanan hastada enfeksiyonda CRP’nin yükselmeyeceği hatırlanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistemik MAP (SAĞLAM / EN YÜKSEK BASINÇLI EKSTREMİTEDEN!)',
      direction: 'stable',
      target: 'Uyanık bazalin %95–110’u (Ani düşüş > %15–20 ✕ · Ani HT piki > %20 ✕!)',
      rationale: 'Hipotansiyon karotis/vertebral/koroner stenozda inme ve Mİ yapar; aşırı HT piki ise aort anevrizması/AY’yi ve serebral kanamayı tetikler.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: '65–85/dk (Koroner darlıkta < 75–80/dk; ciddi AY varsa bradikardi < 60/dk ✕!)',
      rationale: 'Koroner ostiyal stenoz taşikardiyi, ciddi Aort Yetmezliği ise bradikardiyi tolere edemez.',
    },
    {
      parameter: 'Arteryel CO₂ (PaCO₂) & Serebral Oksimetri',
      direction: 'stable',
      target: 'Kesin Normokapni (PaCO₂ 35–42 mmHg) · NIRS bazalin ≥ %80’i',
      rationale: 'Hipokapni serebral vazokonstriksiyonla, hiperkapni ise PAH’ta RV yüklenmesi ve serebral çalmayla zarar verir.',
    },
    {
      parameter: 'İdrar Çıkışı & Renal Perfüzyon',
      direction: 'up',
      target: '≥ 0,5–1 mL/kg/sa (Renal arter stenozu sık!)',
      rationale: 'Renal arter tutulumunda idrar çıkışı gerçek santral perfüzyonun en güvenilir ek göstergesidir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Tek Doz Yüksek Spinal Anestezi (Özellikle Bilateral Karotis/Koroner Tutulumunda)',
        detail: 'Ani ve kontrolsüz sempatik blokaj derin hipotansiyonla akut serebral inme, koroner ostiyal iskemi veya fetal distres yapar!',
        alternative: 'Yavaş titre epidural / düşük doz kombine spinal-epidural (KSE) + profilaktik Fenilefrin/Noradrenalin',
      },
      {
        agent: 'Darlıklı / Nabızsız Koldan Tek Başına Tansiyon Takibi',
        detail: 'Gerçek merkezi aort basıncını 30–80 mmHg düşük göstererek aşırı vazopresörle hemorajik inme/aort rüptürüne yol açar.',
        alternative: 'Dört ekstremite ölçümü + BT/MR anjiyo haritasına göre en yüksek/sağlam ekstremiteden ölçüm',
      },
      {
        agent: 'Entübasyon / Ekstübasyon Hipertansif Pikleri & Aşırı Boyun Ekstansiyonu',
        detail: 'Aort anevrizması/AY’de duvar stresini ve serebral kanamayı artırır; boyun bükülmesi stenotik karotis/vertebral akımı keser.',
        alternative: 'Derin opioid/Esmolol blunting + video laringoskop ile NÖTR boyun',
      },
    ],
    caution: [
      {
        agent: 'İnflame / Stenotik Artere İnvaziv Kanülasyon',
        detail: 'Aktif arterit veya daralmış arterde tromboz, diseksiyon ve psödoanevrizma riski yüksektir.',
        alternative: 'Sadece gerçekten endikeyse USG kılavuzluğunda anjiyoda sağlam görülen arter (genellikle femoral veya sağlam radyal)',
      },
      {
        agent: 'Renal Arter Stenozunda NSAİİ ve Yüksek Doz Kontrast',
        detail: 'Afferent/efferent otoregülasyonu bozarak akut böbrek hasarı tetikler.',
        alternative: 'Parasetamol + multimodal opioid/rejyonal analjezi',
      },
    ],
    preferred: [
      {
        agent: 'Yavaş Titre Epidural / Düşük Doz KSE (Uyanık Nörolojik İzlem Avantajıyla!)',
        detail: 'Özellikle obstetrik ve alt ekstremite cerrahisinde hastanın bilinci ve görmesi izlenerek serebral perfüzyon anlık doğrulanır.',
      },
      {
        agent: 'Kardiyostabil Dengeli Genel Anestezi (Etomidat / Yavaş Propofol + Fentanil/Remifentanil + Sevofluran) + NIRS',
        detail: 'Karotis/koroner/aort tutulumunda dar hemodinamik pencerede hassas titrasyon sağlar.',
      },
      {
        agent: 'Kısa Etkili Titre Edilebilir Ajanlar (Fenilefrin/Noradrenalin + Esmolol/Nikardipin)',
        detail: 'Hem hipotansiyondan hem hipertansif piklerden hızla çıkış imkanı sunar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kortikosteroidler (Prednizolon / Metilprednizolon)',
        action: 'stress_dose',
        actionLabel: 'SABAH DEVAM + STRES DOZ IV HİDROKORTİZON',
        timing: 'Orta-majör cerrahide indüksiyonda IV Hidrokortizon 50–100 mg + 24–48 sa devam',
        rationale: 'HPA aks baskılanmasına bağlı refrakter vazopresör dirençli adrenal krizi önler.',
      },
      {
        drugClass: 'Aspirin & Antihipertansifler (Renovasküler HT)',
        action: 'continue',
        actionLabel: 'ASPİRİN DEVAM · ANTİHİPERTANSİFLERİ BİREYSELLEŞTİR',
        timing: 'Aspirin ve β-bloker/CCB devam; ACEi/ARB majör cerrahide hipotansiyon riskine göre bireyselleştirilir',
        rationale: 'Stenotik damarlarda tromboz koruması ve hipertansif kriz önlemi sağlar.',
      },
      {
        drugClass: 'Biyolojikler (Tosilizumab / Anti-TNF) & DMARD’lar (Metotreksat / Azatioprin)',
        action: 'individualize',
        actionLabel: 'ROMATOLOJİ PLANINA GÖRE · TOSİLİZUMAB CRP’Yİ MASKELER!',
        timing: 'Büyük elektif cerrahide biyolojik doz aralığının sonuna planlanır; enfeksiyon sıkı izlenir',
        rationale: 'Anti-IL-6 (Tosilizumab) post-op enfeksiyon ve vaskülit alevlenmesinde CRP ve ateşi baskılar!',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif İnflamatuvar Faz (Ateş, Karotodini, Yükselen CRP/ESR, Yeni Stenoz / İlerleyici Organ İskemisi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF NON-VASKÜLER CERRAHİYİ ERTELE — Önce Remisyon İndüksiyonu',
      detail: 'Aktif arterit fazında tromboz, inme, anevrizma komplikasyonu ve yara iyileşme bozukluğu riski çok yüksektir.',
    },
    {
      condition: 'Kontrolsüz Malign Renovasküler Hipertansiyon, Semptomatik Serebral İskemi veya Şiddetli Aort Yetmezliği / PAH',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Kardiyoloji / Damar Cerrahisi / Romatoloji Optimizasyonu',
      detail: 'Hedef organ dekompansasyonunda elektif cerrahi yüksek mortalite taşır.',
    },
    {
      condition: 'Remisyonda, Anjiyografik Haritası ve TTE’si Güncel Stabil Takayasu Hastası',
      decision: 'proceed',
      decisionLabel: 'SAĞLAM DAMAR MONİTÖRİZASYONU & STRES DOZ STEROİDLE DEVAM',
      detail: '4 ekstremite haritası, NIRS, nötr boyun, dar MAP hedefi ve stres doz steroidle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'DÖRT EKSTREMİTEDEN kan basıncı ölçümü ve tüm periferik nabızların (karotis, brakiyal, radyal, femoral, dorsalis pedis) simetri/üfürüm muayenesi zorunludur.',
        'Serebral iskemi (senkop, baş dönmesi, amaurosis fugax), anjina, dispne (AY/PAH), kol/bacak klodikasyonu, boyun ağrısı (karotodini) ve kronik steroid/biyolojik öyküsü sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Güncel tüm aort BT/MR Anjiyografi haritası (hangi damar açık/tıkalı — kan basıncı izlem yeri belirlenir!).',
        'Transtorasik EKO (Aort kökü/AY, LVH/EF, PAH!) + 12-derivasyon EKG + böbrek fonksiyonları (renovasküler HT!), CRP/ESR ve tam kan sayımı.',
      ],
      optimizationAndConsults: [
        'Romatoloji ve Kardiyoloji ile hastalık remisyonu, stres doz steroid planı ve gebelik/obstetrik olgularda doğum/anestezi şekli (yavaş titre epidural!) koordine edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun cerrahide (özellikle sezaryen/alt ekstremite) uyanık yavaş titre epidural / düşük doz KSE; majör veya üst karın/toraks cerrahisinde kardiyostabil dengeli genel anestezi + NIRS.',
      ],
      monitoringAndAccess: [
        'En yüksek/güvenilir basıncı veren sağlam ekstremiteden NIBP + (orta-majör cerrahide) USG kılavuzlu invaziv arter hattı! Bilateral kol tutulumunda alt ekstremite (bacak/femoral) + Serebral Oksimetri (NIRS) + 5-derivasyon EKG (DII+V5) + saatlik idrar çıkışı.',
        'Puls oksimetri probu en iyi perfüze ekstremiteye veya alına/kulağa takılır (nabızsız elde SpO₂ dalgası alınmaz!).',
      ],
      airwayManagement: [
        'Video laringoskop ile NÖTR BOYUN POZİSYONUNDA entübasyon (karotis/vertebral bası önleme!); laringoskopi hipertansif piki Remifentanil/Fentanil/Esmolol ile baskılanır.',
      ],
      inductionAndMaintenance: [
        'İndüksiyonda stres doz IV Hidrokortizon (50–100 mg), hazır Fenilefrin/Noradrenalin ve yavaş titre Etomidat/Propofol; MAP uyanık bazalin ± %15’inde tutulur.',
      ],
      ventilationFluidPosition: [
        'Kesin normokapni (PaCO₂ 35–42), normotermi, nazik pozisyonlama (steroid osteoporozu/cilt kırılganlığı!) ve boyun rotasyonu/ekstansiyonundan kaçınma.',
      ],
      emergenceAndExtubation: [
        'Hipertansif piksiz, sakin ekstübasyon; uyanır uyanmaz bilinç, görme ve motor nörolojik muayene (erken inme taraması!) yapılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Çoklu damar tutulumu, karotis darlığı, AY/PAH veya majör cerrahide 24 saat HDU/YBÜ izlemi; nörolojik muayene, idrar çıkışı ve gerekirse 24/48 sa hs-cTn.',
      ],
      analgesiaStrategy: [
        'Epidural/rejyonal kateter + Parasetamol + dikkatli opioid (renovasküler HT/böbrek koruması için NSAİİ’lerden kaçın!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Stres doz steroid 24–48 saatte bazal doza çekilir; antihipertansif ve Aspirin devam ettirilir. Tosilizumab kullanan hastada CRP/ateş yükselmeden enfeksiyon gelişebileceği (lökositoz/klinik takip!) unutulmaz.',
      ],
    },
  },
  crisisProtocol: {
    title: 'İntraoperatif Serebral İskemi (NIRS Düşüşü / Uyanık Senkop) veya Akut Koroner / Hipertansif Kriz',
    subtitle: 'Takayasu’da Dar Hemodinamik Pencerenin Bozulmasına İlk 60 Saniye Müdahalesi',
    triggers: [
      'Yanlış (darlıklı) koldan ölçüm, ani spinal hipotansiyon veya kanama',
      'Aşırı boyun ekstansiyonu/rotasyonu (karotis/vertebral basısı) veya entübasyon hipertansif piki',
      'Stres doz steroid unutulmasına bağlı refrakter vazopresör dirençli adrenal kriz!',
    ],
    recognition: [
      'NIRS’ta bazale göre > %20 ani düşüş veya uyanık hastada baş dönmesi, görme bulanıklığı, konuşma bozukluğu, konfüzyon',
      '5-derivasyon EKG’de yeni ST değişikliği (koroner ostiyal iskemi) veya sağlam ekstremitede kontrolsüz SKB > 180–200 mmHg',
    ],
    immediateSteps: [
      '1. HİPOTANSİYON / NIRS DÜŞÜŞÜ İSE: Boynu hemen NÖTR pozisyona getir, FiO₂ 1,0 ver, sağlam ekstremiteden gerçek basıncı doğrula (darlıklı kol yanılgısı!), Fenilefrin/Noradrenalin ile MAP’ı bazalin %100–110’una yükselt, PaCO₂’yi 38–42 mmHg yap ve vazopresör direncinde IV Hidrokortizon 100 mg (adrenal kriz!) ver!',
      '2. KORONER İSKEMİ / AKUT HİPERTANSİF KRİZ İSE: Sağlam ekstremiteden gerçek basıncı teyit et; ciddi HT pikinde kısa etkili titre IV Esmolol + Nikardipin ile kademeli (%15–20’yi aşmadan — ani düşüş beyin iskemisi yapar!) kontrol sağla!',
      '3. POST-OP YENİ NÖROLOJİK DEFİSİT İSE: MAP’ı bazalin %110’unda tutarak acil “Code Stroke” (Beyin BT + BT Anjiyo) aktive et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-mi',
    portalEmergencyLabel: 'İntraoperatif Mİ / Hemodinamik Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Dört ekstremiteden kan basıncı ölçüldü ve güncel BT/MR anjiyo haritasına göre sağlam monitörizasyon ekstremitesi (sıklıkla bacak/femoral!) seçildi',
    'Aktif inflamatuvar faz (CRP/ESR, karotodini) dışlandı; pre-op TTE ile Aort Yetmezliği, koroner ostiyal risk ve PAH değerlendirildi',
    'Nötr boyun pozisyonu (video laringoskop), Serebral Oksimetri (NIRS), 5-derivasyon EKG ve dar MAP hedefi (bazalin ± %15) planlandı',
    'Tek doz yüksek spinalden kaçınıldı (obstetrik/uygun cerrahide yavaş titre uyanık epidural!); kronik steroid için IV Hidrokortizon stres dozu hazırlandı',
    'Tosilizumab/immünosüpresif enfeksiyon maskelemesi ve NSAİİ yasağı (renovasküler HT) ekibe not edildi',
  ],
  contextualLinks: [
    {
      label: 'Subklavyen Çalma Sendromu (Bilateral Kol Farkı & Sağlam Kol Kuralı)',
      href: '#arac=comorbidities&sub=subclavian-steal-syndrome',
      badge: 'Vasküler',
    },
    {
      label: 'Temporal / Dev Hücreli Arterit — GCA (Diğer Büyük Damar Vasküliti)',
      href: '#arac=comorbidities&sub=giant-cell-arteritis',
      badge: 'Vaskülit',
    },
    {
      label: 'Karotis Arter Hastalığı (Serebral Otoregülasyon & NIRS)',
      href: '#arac=comorbidities&sub=carotid-artery-disease',
      badge: 'Vasküler',
    },
    {
      label: 'Aort Yetmezliği (Takayasu’da %20–25 Aort Kökü Tutulumu)',
      href: '#arac=comorbidities&sub=aortic-regurgitation',
      badge: 'Kapak',
    },
    {
      label: 'Pulmoner Arteriyel Hipertansiyon — PAH (Pulmoner Arter Tutulumu)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Hidrokortizon Protokolü (Perioperatif Steroid Stres Dozu & Adrenal Kriz)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Nikardipin Protokolü (Renovasküler HT Pikinin Titre Kontrolü)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Norepinefrin Protokolü (Serebral & Koroner Perfüzyon Koruması)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Hellmich B, Agueda A, Monti S, et al. 2018 Update of the EULAR recommendations for the management of large vessel vasculitis & Maz M, et al. 2021 ACR/Vasculitis Foundation Guideline for Takayasu Arteritis.',
      type: 'guideline',
      note: 'Takayasu arteritinde hastalık aktivitesi değerlendirmesi, aktif fazda cerrahi erteleme, dört ekstremite ölçümü ve immünosüpresif/biyolojik yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Takayasu Arteritis (ORPHA:3287).',
      type: 'textbook',
      note: 'Yalancı hipotansiyon tuzağı, bacak/femoral monitörizasyon, yavaş titre uyanık epidural avantajı, NIRS ve nötr boyun prensipleri.',
    },
    {
      citation:
        'Orphanet Rare Disease Database — Takayasu arteritis (ORPHA:3287) & Kathirvel S, et al. Anesthetic management of patients with Takayasu’s arteritis: a case series and review. Anesth Analg. 2001.',
      type: 'orphan',
      note: 'ORPHA:3287 klinik profili, obstetrik/non-vasküler cerrahide hemodinamik pencere ve organ komplikasyonları.',
    },
  ],
};
