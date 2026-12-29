import { ComorbidityDefinition } from '../../types/comorbidities';

export const hypertrophicCardiomyopathy: ComorbidityDefinition = {
  id: 'hypertrophic-cardiomyopathy',
  name: 'Hipertrofik Kardiyomiyopati (HCM / HOCM · ORPHA:217569)',
  englishName:
    'Hypertrophic Cardiomyopathy (HCM / HOCM · ORPHA:217569) — Dynamic LVOT Obstruction, SAM Crisis, “Full-Slow-Tight” Hemodynamics, Strict Inotrope/Vasodilator Ban & Mavacamten',
  shortCode: 'Hipertrofik KMP (HCM / HOCM)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:217569',
  aliases: [
    'Hipertrofik Kardiyomiyopati',
    'Hipertrofik Obstrüktif Kardiyomiyopati',
    'Hypertrophic Cardiomyopathy',
    'HCM',
    'HOCM',
    'IHSS',
    'LVOT Obstrüksiyonu',
    'SAM',
    'Systolic Anterior Motion',
    'Asimetrik Septal Hipertrofi',
    'Mavakamten',
    'Camzyos',
    'Disopiramid',
    'ORPHA:217569',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:217569) · HFrEF’in TAM TERSİ: “Dolu, Yavaş, Sıkı” (Full, Slow, Tight)!', tone: 'indigo' },
    { label: 'İnotrop (Epinefrin/Dobutamin/Efedrin) & Vazodilatör & Yüksek Spinal KESİNLİKLE ✕ → SAM ARRESTİ!', tone: 'rose' },
    { label: 'Hipotansiyonda 1. Hamle: Sıvı + Fenilefrin / Vazopresin + Esmolol! · Sinüs Ritmi (55–70/dk)', tone: 'amber' },
    { label: 'Mavakamten & Beta-Bloker DEVAM · 2024 AHA/ACC HCM · 2023 ESC Kardiyomiyopati', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    '2024 AHA/ACC HCM Kılavuzu · 2023 ESC Kardiyomiyopati Kılavuzu · Orphanet (ORPHA:217569) · Stoelting’s 8e · Miller’s 10e',
  summary:
    'Hipertrofik Kardiyomiyopati (HCM / HOCM; ORPHA:217569), sarkomer protein mutasyonlarıyla gelişen (otozomal dominant, ~1:500) ve sekonder yüklenme olmadan aşırı sol ventrikül hipertrofisi (≥ 15 mm, sıklıkla asimetrik septal hipertrofi) ile karakterize en sık genetik kardiyomiyopatidir. Anestezi pratiğinde HFrEF’in TAM TERSİ hemodinamik kurallar geçerlidir! Hastaların ~%70’inde istirahatte veya provokasyonla (hipovolemi, taşikardi, vazodilatasyon, artmış kontraktilite) dinamik Sol Ventrikül Çıkış Yolu (LVOT) obstrüksiyonu ve mitral ön yaprakçığın sistolde öne hareketi (SAM + ağır eksantrik MY) gelişir. Perioperatif yönetimin kırılmaz mantrası “DOLU, YAVAŞ, SIKI”dır (Full, Slow, Tight): (1) YÜKSEK PRELOAD (övolemik-dolu! Açlık, kanama, diüretik veya spinal vazodilatasyon LV boşluğunu küçültüp LVOT’u tamamen kapatır); (2) DÜŞÜK KALP HIZI (55–70/dk) ve SİNÜS RİTMİ (atriyal kick %30–40 + diyastolik doluş; yeni AF derhal kardiyoversiyon!); (3) YÜKSEK AFTERLOAD (SVR) — hipotansiyonda 1. seçenek saf alfa-agonist FENİLEFRİN (veya Vazopresin) + sıvı bolusudur; (4) DÜŞÜK-NORMAL KONTRAKTİLİTE — pozitif inotroplar (Epinefrin, Dobutamin, Dopamin, Efedrin, Milrinon, İzoproterenol), vazodilatörler (Nitrogliserin, Nitroprusid) ve yüksek spinal KESİNLİKLE YASAKTIR (inotrop vermek LVOT’u tamamen tıkayıp paradoksal kardiyak arrest yaratır!). Kronik Beta-bloker, Verapamil, Disopiramid ve yeni miyozin inhibitörü Mavakamten ameliyat sabahı kesilmez.',
  redFlagBanner: {
    title: 'MUTLAK GÜVENLİK KURALLARI — “DOLU, YAVAŞ, SIKI”, İNOTROP / VAZODİLATÖR / YÜKSEK SPİNAL YASAĞI VE SAM KRİZİ',
    message:
      '1) HİPOTANSİYON GELİŞTİĞİNDE REFLEKS OLARAK EPİNEFRİN, DOBUTAMİN, EFEDRİN, DOPAMİN VEYA MİLRİNON VERMEK HCM’DE HASTAYI ÖLDÜRÜR! POZİTİF İNOTROPLAR VE TAŞİKARDİ LVOT OBSTRÜKSİYONUNU VE SAM’İ PARADOKSAL OLARAK TAM TIKANMAYA GÖTÜRÜR! 2) HCM HİPOTANSİYONUNUN TEK DOĞRU TEDAVİSİ: HIZLI SIVI BOLUSU (250–500 mL) + SAF ALFA-AGONİST FENİLEFRİN (50–100 mcg BOLUS / İNFÜZYON) VEYA VAZOPRESİN + TAŞİKARDİ VARSA IV ESMOLOL (10–30 mg)! 3) NİTROGLİSERİN, SODYUM NİTROPRUSİD, HİDRALAZİN, DİÜRETİKLER VE TEK DOZ YÜKSEK SPİNAL ANESTEZİ KESİNLİKLE YASAKTIR (PRELOAD VE AFTERLOAD’I SİLİP ANİ SAM KOLLAPSI YAPAR!). 4) AKUT HIZLI ATRİYAL FİBRİLASYON HEMODİNAMİYİ ÇÖKERTİR → GECİKMEDEN SENKRONİZE KARDİYOVERSİYON! 5) BETA-BLOKER, VERAPAMİL, DİSOPİRAMİD VE MAVAKAMTEN AMELİYAT SABAHI ASLA KESİLMEZ!',
  },
  cockpitHighlights: [
    {
      label: 'Altın Mantra',
      value: 'Dolu · Yavaş · Sıkı (Full-Slow-Tight)',
      detail: 'Preload ↑ · Kalp Hızı 55–70/dk (Sinüs!) · Afterload ↑ · Kontraktilite ↓-normal (hafif depresyon FAYDALI!).',
      tone: 'indigo',
    },
    {
      label: 'Hipotansiyon Tedavisi',
      value: 'Sıvı + Fenilefrin + Esmolol!',
      detail: 'Epinefrin / Dobutamin / Efedrin / Milrinon / GTN KESİNLİKLE ✕! (SAM obstrüksiyonunu tam tıkar!).',
      tone: 'rose',
    },
    {
      label: 'İlaçlar & Yeni Ajan',
      value: 'BB · Verapamil · Mavakamten ✓',
      detail: 'Tümü ameliyat sabahı DEVAM! Mavakamten CYP2C19/3A4 etkileşimi & LVEF kontrolü; Disopiramid QTc!',
      tone: 'amber',
    },
    {
      label: 'Teknik & Monitör',
      value: 'Yüksek Spinal ✕ · Arter + TEE',
      detail: 'Sevofluran (hafif negatif inotrop ✓) · Arter hattı (LVOT ≥ 30–50 mmHg) · ICD/bipolar koter · Laparoskopi dikkat!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Dinamik LVOT Obstrüksiyonu ve SAM (Systolic Anterior Motion) Mekaniği: Kalınlaşmış bazal interventriküler septum çıkış yolunu daraltır. Kan daralan çıkış yolundan hızla geçerken (Venturi ve sürüklenme kuvvetleri) mitral ön yaprakçığı septuma doğru çeker (SAM). Sonuç aynı anda iki felakettir: (1) Sol ventrikül çıkış yolu tıkanır (ileri debi sıfırlanır) ve (2) Mitral kapak geri kaçağı (ağır posterior yönlü eksantrik MY) gelişir. Obstrüksiyon "dinamiktir": LV kavitesi küçüldüğünde (hipovolemi, venodilatasyon), kasılma gücü arttığında (inotrop, ağrı, taşikardi) veya çıkış direnci düştüğünde (vazodilatasyon, spinal) aniden patlar!',
    'Ciddi Diyastolik Disfonksiyon ve Atriyal Kick (%30–40): Aşırı kalın ve fibrotik miyokard diyastolde çok serttir. Sol ventrikül doluşu uzun diyastol süresine (düşük kalp hızı 55–70/dk) ve sol atriyum kasılmasına bağımlıdır; akut atriyal fibrilasyon geliştiğinde hem preload hem debi anında çöker.',
    'Epikardiyal KAH Olmadan Subendokardiyal İskemi: Aşırı kalın duvar, yüksek LV içi sistolik/diyastolik basınç ve intramural koroner arter sıkışması nedeniyle normal koroner arterlere rağmen ağır subendokardiyal iskemi gelişir (özellikle taşikardi ve düşük DBP/MAP’ta!).',
    'Elektrik İnstabilitesi ve Ani Kardiyak Ölüm (SCD): Miyosit düzensizliği (disarray) ve yamalı fibrozis genç yaşta dahi ölümcül VT/VF’ye zemin hazırlar; birçok yüksek riskli HCM hastasında primer/sekonder koruma ICD bulunur.',
    '2024 AHA/ACC Güncellemesi — Kardiyak Miyozin İnhibitörleri (Mavakamten / Afikamten): Mavakamten aktin-miyozin çapraz köprü sayısını azaltarak hiperkontraktiliteyi ve LVOT gradientini düşürür; ancak LVEF’i < %50’ye düşürebileceğinden (özellikle güçlü CYP2C19 / CYP3A4 inhibitörleriyle — Omeprazol, Flukonazol, Klaritromisin!) ameliyat öncesi güncel EKO/LVEF kontrolü ve ilaç etkileşimi taraması şarttır.',
  ],
  severityClassification: {
    title: 'LVOT İstirahat / Provoke Gradientine Göre HCM Perioperatif Risk Katmanlaması',
    rows: [
      {
        stage: 'Non-Obstrüktif HCM (İstirahat ve Provokasyon LVOT Gradienti < 30 mmHg)',
        criteria: 'Belirgin septal/apikal hipertrofi (≥ 15 mm), dinamik LVOT obstrüksiyonu yok; baskın sorun diyastolik sertlik ve aritmi.',
        anestheticImplication:
          'HFpEF benzeri diyastolik koruma (sinüs ritmi 60–70/dk, övolemi, ani hipertansiyon/taşikardi önleme) + gizli provokasyon riskine karşı yine de gereksiz inotrop ve ağır vazodilatasyondan kaçınma.',
      },
      {
        stage: 'Latent (Provoke) Obstrüktif HCM (İstirahat < 30, Valsalva/Efor ≥ 30 mmHg)',
        criteria: 'İstirahatte obstrüksiyon yok gibi görünür; ancak anestezi indüksiyonundaki vazodilatasyon/hipovolemi veya ağrıda hızla SAM gelişir!',
        anestheticImplication:
          'İstirahatte "obstrüksiyon yok" raporuna aldanma! Ameliyathane en güçlü provokasyon ortamıdır → tam "Dolu, Yavaş, Sıkı" protokolü + hazır Fenilefrin ve Esmolol uygulanır.',
      },
      {
        stage: 'Ağır İstirahat Obstrüktif HOCM (LVOT Gradienti ≥ 50 mmHg ± SAM + MY)',
        criteria: 'İstirahatte belirgin SAM, orta-ağır eksantrik MY, efor dispnesi/senkop/anjina; sıklıkla Beta-bloker + Disopiramid veya Mavakamten / ICD.',
        anestheticImplication:
          'ÇOK YÜKSEK PERİOPERATİF RİSK! Elektif orta-majör cerrahide mutlaka kardiyoloji konseyi, indüksiyon öncesi arter hattı, hazır Fenilefrin/Vazopresin + Esmolol, intraoperatif TEE ve post-op YBÜ!',
      },
      {
        stage: '“Yanmış / Son Dönem” (Burned-Out) Dilate HCM (LVEF < %50)',
        criteria: 'Hastaların ~%5–10’unda geç dönemde duvar incelmesi ve sistolik disfonksiyon gelişir; LVOT obstrüksiyonu genellikle kaybolmuştur.',
        anestheticImplication:
          'Hemodinamik yönetim artık klasik HOCM’den çıkıp HFrEF/DCM ilkelerine yaklaşır — güncel EKO’da LVEF ve LVOT gradientini mutlaka birlikte oku!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '“Dolu, Yavaş, Sıkı” (Full, Slow, Tight) Kuralını Her Dakika Koru',
      content:
        'LV kavitesini büyük tut (övolemik-dolu preload + kısa pre-op berrak sıvı açlığı), kalp hızını 55–70/dk ve sinüs ritminde tut (yavaş), sistemik vasküler direnci (afterload) yüksek-normal tut (sıkı) ve sempatik/inotropik artışı baskıla.',
    },
    {
      number: 2,
      title: 'Hipotansiyonda ASLA İnotrop veya Efedrin Verme — Sıvı + Fenilefrin (veya Vazopresin) + Esmolol',
      content:
        'HCM hastasında düşen tansiyona refleks olarak Epinefrin, Efedrin, Dobutamin, Dopamin veya Milrinon vermek LVOT’u tamamen kapatıp paradoksal kardiyak arreste yol açar! 1. hamle: 250–500 mL dengeli kristaloid + Fenilefrin (50–100 mcg IV bolus / infüzyon; hem SVR’yi artırır hem refleks olarak kalp hızını yavaşlatır!) veya Vazopresin + taşikardi varsa IV Esmolol (10–30 mg).',
    },
    {
      number: 3,
      title: 'Tek Doz Yüksek Spinal Anestezi ve Vazodilatörlerden Kesinlikle Kaçın',
      content:
        'Ani sempatolizle preload ve afterload’ın aynı anda çökmesi HOCM’de en sık iyatrojenik SAM arresti nedenidir. Periferik sinir bloğu mükemmeldir; nöraksiyel şartsa (ör. obstetrik) yalnızca çok yavaş kademeli epidural + profilaktik Fenilefrin infüzyonuyla uygulanır. Nitrogliserin, Nitroprusid ve Hidralazin yasaktır.',
    },
    {
      number: 4,
      title: 'Kronik Beta-Bloker, Verapamil, Disopiramid ve Mavakamten’i Asla Kesme',
      content:
        'Bu ajanlar hiperkontraktiliteyi ve LVOT gradientini baskılayan yaşam çizgileridir; ameliyat sabahı az suyla kesinlikle alınır. Mavakamten kullananlarda güçlü CYP2C19/CYP3A4 inhibitörlerinden (Omeprazol yerine Pantoprazol!) kaçınılır ve güncel LVEF (≥ %50?) teyit edilir; Disopiramid’de bazal QTc kontrol edilir.',
    },
    {
      number: 5,
      title: 'Yeni Hızlı Atriyal Fibrilasyon = Acil Senkronize Kardiyoversiyon',
      content:
        'Kalın sert sol ventrikülde atriyal kick kaybı ve taşikardi saniyeler içinde şok ve pulmoner ödem yapar. Hemodinami bozulur bozulmaz senkronize kardiyoversiyon uygulanır ve sinüs ritmini korumak için Amiodaron + Esmolol kullanılır (Digoksin inotropik etkisi nedeniyle obstrüktif HCM’de KESİNLİKLE YASAK!).',
    },
    {
      number: 6,
      title: 'Kardiyak Depresan Etkisi Hafif Olan Sevofluran Avantajlıdır — Ağrısız ve Pürüzsüz Entübasyon/Ekstübasyon',
      content:
        'HFrEF’in aksine, Sevofluran’ın (0,8–1,2 MAK) hafif negatif inotrop etkisi HOCM’de LVOT obstrüksiyonunu AZALTIR (yeter ki eşlik eden vazodilatasyon Fenilefrinle dengelensin!). Laringoskopi, cerrahi insizyon ve ekstübasyondaki katekolamin sıçraması SAM’i tetikleyeceğinden yüksek opioid analjezisi + Esmolol ile sempatik yanıt tam baskılanmalıdır.',
    },
    {
      number: 7,
      title: 'İntraoperatif Pnömoperitonyum, Ters Trendelenburg ve Yüksek PEEP Tuzağına Dikkat',
      content:
        'Ters Trendelenburg (venöz göllenme!), yüksek CO₂ insuflasyon basıncı (> 12 mmHg — venöz dönüş ↓!) ve yüksek PEEP preload’ı azaltarak SAM’i tetikler. Laparoskopide düşük basınç (8–10 mmHg), övolemik/dolu hazırlık, orta-ağır HOCM’de indüksiyon öncesi arter hattı ve kurtarma TEE hazır olmalıdır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Preload (Önyük / LV Hacmi)',
      direction: 'up',
      target: 'Dolu / Yüksek-normal övolemik (açlığı kısa tut, kanamayı anında yerine koy!)',
      rationale:
        'Büyük LV kavitesi interventriküler septum ile mitral ön yaprakçığı birbirinden uzaklaştırarak LVOT’u açık tutar.',
    },
    {
      parameter: 'Afterload (SVR / MAP)',
      direction: 'up',
      target: 'Yüksek-normal SVR · MAP ≥ 70–80 mmHg (Fenilefrin / Vazopresin ile koru!)',
      rationale:
        'Yüksek aortik çıkış direnci LVOT’u mekanik olarak açık tutar ve subendokardiyal koroner perfüzyonu korur.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'down',
      target: 'Sinüs ritmi · 55–70/dk (taşikardi > 85/dk ve AF KESİNLİKLE önlenir!)',
      rationale:
        'Yavaş kalp hızı diyastolik doluş süresini ve LV hacmini artırır; atriyal kick doluşun %30–40’ını sağlar.',
    },
    {
      parameter: 'Kontraktilite',
      direction: 'down',
      target: 'Düşük-normal (hafif negatif inotropi FAYDALI: Beta-bloker + Sevofluran · İnotrop ✕!)',
      rationale:
        'Azalmış sistolik kasılma gücü Venturi çekişini ve mitral ön yaprakçığın septuma yaklaşmasını (SAM) önler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Tüm Pozitif İnotroplar ve Beta-Agonistler (Epinefrin, Dobutamin, Dopamin, İzoproterenol, Milrinon, Efedrin)',
        detail:
          'Kontraktiliteyi ve kalp hızını artırarak LVOT obstrüksiyonunu ve SAM’i şiddetlendirir → paradoksal derin şok ve kardiyak arrest! (Not: KPR/nabızsız arrest dışında Epinefrin verilmez; refrakter SAM’de bile önce sıvı + Fenilefrin/Vazopresin + Esmolol!).',
        alternative: 'Fenilefrin (1. seçenek!), Vazopresin ve taşikardide Esmolol.',
      },
      {
        agent: 'Arteriyel ve Venöz Vazodilatörler (Nitrogliserin, Nitroprusid, Hidralazin, Dihidropiridin CCB [Nifedipin/Amlodipin], ACEi/ARB)',
        detail:
          'Preload ve afterload’ı düşürerek LV kavitesini daraltır ve LVOT gradientini fırlatır (obstrüktif HOCM’de!).',
        alternative: 'Hipertansiyonda Esmolol veya derinleştirilmiş anestezi/opioid.',
      },
      {
        agent: 'Digoksin ve Diüretikler (Obstrüktif HOCM’de)',
        detail:
          'Digoksin pozitif inotropiyle SAM’i ağırlaştırır; diüretikler preload’ı azaltarak LVOT obstrüksiyonunu tetikler.',
        alternative: 'Hız kontrolünde Beta-bloker, Verapamil veya Amiodaron.',
      },
      {
        agent: 'Ketamin, Desfluran (Hızlı Artış), Panküronyum ve Gereksiz Atropin',
        detail:
          'Sempatik deşarj, taşikardi ve artmış kontraktiliteyle akut SAM krizi başlatır.',
        alternative: 'Etomidat veya yavaş Propofol + Fentanil/Remifentanil + Sevofluran + Roküronyum/Sugammadeks.',
      },
      {
        agent: 'Tek Doz Yüksek Spinal Anestezi',
        detail:
          'Ani venodilatasyon ve SVR çöküşüyle kontrolsüz SAM kollapsı yaratır.',
        alternative: 'Periferik sinir bloğu, yavaş kademeli epidural (+ Fenilefrin) veya kardiyostabil GA.',
      },
    ],
    caution: [
      {
        agent: 'Propofol İndüksiyonu',
        detail:
          'Hızlı bolusu ani venodilatasyon ve SVR düşüşü yaparak SAM’i tetikleyebilir; ancak övolemik hazırlık + eşzamanlı düşük doz Fenilefrin infüzyonuyla yavaş titre edilirse güvenle kullanılabilir.',
        alternative: 'Yavaş titre Propofol veya Etomidat + Fentanil + profilaktik Fenilefrin.',
      },
      {
        agent: 'Noradrenalin',
        detail:
          'Güçlü alfa-1 etkisi faydalıdır ancak hafif beta-1 inotropik etkisi nedeniyle saf alfa-agonist olan Fenilefrin ve Vazopresin HOCM’de daha önceliklidir; Fenilefrin/Vazopresin yetmezse veya sepsiste dikkatle kullanılabilir.',
        alternative: '1. seçenek Fenilefrin, 2. seçenek Vazopresin.',
      },
      {
        agent: 'Omeprazol / Esomeprazol ve Güçlü CYP2C19 / CYP3A4 İnhibitörleri (Mavakamten Alan Hastada!)',
        detail:
          'Mavakamten düzeyini yükseltip akut sistolik kalp yetmezliğine (LVEF < %50) yol açabilir.',
        alternative: 'PPI gerekiyorsa Pantoprazol (CYP2C19 etkileşimi minimal!).',
      },
      {
        agent: 'QT Uzatan İlaçlar (Özellikle Disopiramid veya Amiodaron Kullanan HCM Hastasında)',
        detail:
          'Torsades de Pointes ve malign VT/VF riskini artırır.',
        alternative: 'Pre-op QTc kontrolü ve QT-nötr antiemetikler (Deksametazon).',
      },
    ],
    preferred: [
      {
        agent: 'Fenilefrin (1. Seçenek Vazopresör) ve Vazopresin',
        detail:
          'Saf vazokonstriksiyonla afterload’ı yükseltip LVOT’u açar, refleks bradikardiyle diyastolik doluşu uzatır ve hiç pozitif inotropik etki yapmaz.',
      },
      {
        agent: 'Esmolol (Kısa Etkili Beta-1 Bloker)',
        detail:
          'Taşikardiyi kırar, kontraktiliteyi hafifçe azaltarak SAM’i çözer ve laringoskopi/ekstübasyon sempatik fırtınasını önler.',
      },
      {
        agent: 'Sevofluran (0,8–1,2 MAK) + Remifentanil / Fentanil',
        detail:
          'Hafif negatif inotrop etkisi LVOT gradientini azaltırken opioidler sempatik sıçramayı engeller (eşzamanlı hafif Fenilefrinle SVR korunur!).',
      },
      {
        agent: 'Periferik Sinir Blokları',
        detail:
          'Hemodinamik dalgalanma ve katekolamin yanıtı olmadan kusursuz analjezi sağlar.',
      },
      {
        agent: 'Amiodaron ve Senkronize Kardiyoversiyon (Akut AF / VT’de)',
        detail:
          'Sinüs ritmini ve atriyal katkıyı en güvenli yoldan geri kazandırır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Beta-Blokerler (Metoprolol, Bisoprolol, Propranolol, Nadolol) ve Verapamil / Diltiazem',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Sabah az suyla devam — post-op oral alınamazsa IV Esmolol/Metoprolol köprüsü',
        rationale:
          'Kesilmesi rebound taşikardi ve hiperkontraktiliteyle ölümcül LVOT/SAM krizi tetikler.',
      },
      {
        drugClass: 'Disopiramid',
        action: 'continue',
        actionLabel: 'DEVAM — PRE-OP QTc VE ANTİKOLİNERJİK ETKİYİ KONTROL ET',
        timing: 'Ameliyat sabahı devam; QTc > 500 msn veya başka QT uzatan ilaç varsa kardiyolojiyle değerlendir',
        rationale:
          'Güçlü negatif inotrop etkiyle LVOT gradientini baskılar; kesilmemelidir.',
      },
      {
        drugClass: 'Kardiyak Miyozin İnhibitörleri (Mavakamten — Camzyos)',
        action: 'continue',
        actionLabel: 'DEVAM — GÜNCEL LVEF (≥ %50?) & CYP2C19/3A4 KONTROLÜ',
        timing: 'Ameliyat sabahı devam; son 3 ay içindeki EKO’da LVEF ≥ %50 teyit edilir, Omeprazol/makrolid/azollerden kaçınılır',
        rationale:
          '2024 AHA/ACC HCM kılavuzu: Etkili LVOT kontrolü sağlar ancak CYP etkileşimleriyle aşırı sistolik düşüş riski izlenmelidir.',
      },
      {
        drugClass: 'Antikoagülanlar (AF Eşlik Eden Tüm HCM Hastalarında CHA₂DS₂-VASc’tan Bağımsız Zorunlu!)',
        action: 'individualize',
        actionLabel: 'YÜKSEK İNME RİSKİ — ASRA 2025 & KISA KESİM',
        timing: 'AF’li HCM hastaları skor düşük olsa bile yüksek inme risklidir; kesim süresi minimumda tutulur',
        rationale:
          'HCM + AF birlikteliğinde yıllık tromboembolik inme riski çok yüksektir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Yakın Dönem Açıklanamayan Senkop, Kontrolsüz Ağır İstirahat LVOT Gradienti (> 50–70 mmHg + İstirahat Semptomu) veya Sık NSVT/VT',
      decision: 'defer',
      decisionLabel: 'ERTELE — Kardiyoloji / HCM Merkezi Değerlendirmesi',
      detail:
        'Ağır semptomatik obstrüktif HOCM’de yüksek riskli elektif cerrahi öncesi medikal optimizasyon (BB/Disopiramid/Mavakamten), ICD değerlendirmesi ve gerekirse septal redüksiyon (miyektomi/alkol ablasyonu) konuşulmalıdır.',
    },
    {
      condition: 'Kontrolsüz Hızlı Atriyal Fibrilasyon veya Mavakamten Altında Yeni LVEF < %50',
      decision: 'defer',
      decisionLabel: 'ERTELE — Ritim & Doz Stabilizasyonu',
      detail:
        'Sinüs ritmi/hız kontrolü veya Mavakamten doz ayarı yapılmadan elektif cerrahi uygulanmaz.',
    },
    {
      condition: 'Stabil HCM / Kontrollü HOCM (BB/Verapamil/Mavakamten Altında, Sinüs Ritmi, Son 12 Ay EKO Güncel)',
      decision: 'proceed',
      decisionLabel: 'DEVAM — “Dolu, Yavaş, Sıkı” Protokolüyle',
      detail:
        'Pre-op hidrasyon, hazır Fenilefrin/Esmolol, orta-ağır obstrüksiyonda arter hattı ve ICD protokolüyle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'İstirahat ve provoke LVOT gradientini, SAM + MY varlığını, senkop/presenkop, anjina, ailede ani ölüm öyküsünü ve ICD varlığını öğren.',
        'Kullanılan tüm negatif inotropları (Beta-bloker, Verapamil, Disopiramid, Mavakamten) ve AF antikoagülanlarını kaydet.',
      ],
      diagnosticsAndLabs: [
        'Güncel Transtorasik EKO (septal kalınlık, LVEF — yanmış faz < %50 veya Mavakamten düşüşü?! — istirahat & Valsalva LVOT gradienti, SAM, MY şiddeti ve diyastolik evre).',
        '12 derivasyonlu EKG (LVH/strain, derin dev negatif T dalgaları [apikal HCM], yalancı Q dalgaları, AF, Disopiramid QTc!), elektrolitler (K⁺/Mg²⁺) ve ICD kontrol raporu.',
      ],
      optimizationAndConsults: [
        'Uzun açlık kesinlikle önlenir: 2 saat öncesine kadar berrak sıvı veya pre-op bekleme alanında 500 mL dengeli kristaloid idamesiyle hasta "dolu" (övolemik) olarak ameliyathaneye alınır!',
        'Yüksek riskli obstrüktif HOCM’de (gradient ≥ 50 mmHg) kardiyoloji + ICD/bipolar koter planı + post-op monitörize yatak organize edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Periferik sinir bloğu mükemmeldir; tek doz yüksek spinal KESİNLİKLE YASAKTIR! Nöraksiyel şartsa yavaş kademeli epidural + profilaktik Fenilefrin infüzyonu.',
        'Genel anestezide Sevofluran + Remifentanil/Fentanil (hafif negatif inotropi + sempatik blokaj!).',
      ],
      monitoringAndAccess: [
        '5 derivasyonlu EKG, yapışık defibrilatör pedleri (ICD’siz yüksek riskli hastada!), obstrüktif HOCM’de (gradient ≥ 30–50 mmHg) veya orta-majör cerrahide indüksiyon öncesi invaziv arter hattı ve refrakter instabilite için hazır TEE.',
      ],
      airwayManagement: [
        'Laringoskopi katekolamin sıçramasını tam köreltmek için yeterli Fentanil/Remifentanil + IV Lidokain + hazır Esmolol (10–30 mg) kullanılır.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi 250–500 mL dengeli kristaloid ve hazır Fenilefrin (50–100 mcg/mL) + Esmolol şırıngaları elde tutulur.',
        'Etomidat veya övolemik+Fenilefrin eşliğinde yavaş Propofol + opioid + Roküronyum ile indüksiyon; Sevofluran (0,8–1,2 MAK) ile idame.',
        'Hipotansiyon gelişirse ASLA inotrop/Efedrin verme → 250–500 mL sıvı + Fenilefrin (veya Vazopresin) + taşikardi varsa Esmolol!',
      ],
      ventilationFluidPosition: [
        'Yüksek PEEP (> 5–8 cmH₂O) ve yüksek tepe basınçları venöz dönüşü azaltıp SAM’i tetikler → düşük PEEP (0–5 cmH₂O), düşük-normal VT ve normokapni.',
        'Ters Trendelenburg ve yüksek basınçlı pnömoperitonyumdan (> 10–12 mmHg) kaçınılır; kan kaybı ml’si ml’sine hızla yerine konur.',
      ],
      emergenceAndExtubation: [
        'Uyanma sırasındaki taşikardi ve ağrı SAM’i tetikler → derin/etkin analjezi, normotermi, tam NMB döndürme (Sugammadeks — Atropin/Glikopirolat taşikardi yapacağından Neostigmin kombinasyonundan kaçın!) ve gerekirse düşük doz Esmolol eşliğinde pürüzsüz ekstübasyon.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Obstrüktif HOCM veya majör cerrahi sonrası en az 24 saat telemetri / ara YBÜ veya YBÜ izlemi (post-op kanama/hipovolemi, ağrı taşikardisi ve yeni AF en sık SAM tetikleyicileridir!).',
      ],
      analgesiaStrategy: [
        'Etkin multimodal/rejyonal analjezi + Parasetamol + titre opioid (ağrı taşikardisini önle!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Beta-bloker, Verapamil, Disopiramid ve Mavakamten kesintisiz sürdürülür (oral alınamazsa IV Esmolol/Metoprolol); hastanın hipovolemik kalmaması için yakın sıvı ve Hb takibi yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hcm-vs-hfref-opposite-table',
      title: 'Ameliyathanede Hayati Terslik: HOCM vs HFrEF Hemodinamik Zıtlığı',
      badge: 'Tam Zıt Kural',
      tone: 'rose',
      items: [
        'Afterload (SVR): HFrEF’te DÜŞÜK-normal tut (yüksek Fenilefrin zararlı) ↔ HOCM’de YÜKSEK tut (Fenilefrin 1. seçenek hayat kurtarıcı!).',
        'Kontraktilite: HFrEF’te KORU / inotrop hazır tut ↔ HOCM’de BASKILA (tüm inotroplar — Epinefrin, Dobutamin, Efedrin, Milrinon — SAM arresti yapar!).',
        'Preload (Sıvı): HFrEF’te kısıtlı övolemik ↔ HOCM’de DOLU (hipovolemi, açlık, diüretik ve yüksek spinal LVOT’u tamamen kapatır!).',
        'Sevofluran & Beta-Bloker: HFrEF’te negatif inotropiden çekinilir ↔ HOCM’de hafif negatif inotropi LVOT gradientini azaltan en büyük dostundur!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut LVOT Obstrüksiyonu ve SAM (Systolic Anterior Motion) Krizi',
    subtitle: 'HCM hastasında ani derin hipotansiyon, taşikardi, yeni pansistolik MY üfürümü ve standart inotroplarla DAHA DA KÖTÜLEŞEN şok!',
    triggers: [
      'Hipovolemi / ani kanama, yüksek spinal anestezi, vazodilatör (GTN) veya ters Trendelenburg / laparoskopi',
      'Taşikardi, ağrı, yeni hızlı AF veya yanlışlıkla verilen Epinefrin / Dobutamin / Efedrin / Milrinon!',
    ],
    recognition: [
      'Ani refrakter hipotansiyon + taşikardi (> 95–100/dk) ve inotrop/Efedrin verildikçe kan basıncının DAHA DA DÜŞMESİ (patognomonik ipucu!)',
      'TEE’de daralmış hiperdinamik LV boşluğu, mitral ön yaprakçığın septuma çarpması (SAM), yüksek hızlı LVOT akımı ("dagger-shaped" Doppler) ve yeni ağır posterior eksantrik MY',
    ],
    immediateSteps: [
      'VERİLİYORSA TÜM İNOTROPLARI (Epinefrin, Dobutamin, Dopamin, Efedrin, Milrinon) VE VAZODİLATÖRLERİ (GTN) ANINDA DURDUR!',
      '1. HAMLE — LV’Yİ DOLDUR: Hızlı 500 mL dengeli kristaloid bolusu ver, Trendelenburg (bacakları yükselt!), pnömoperitonyumu boşalt ve PEEP’i sıfıra/en düşüğe indir.',
      '2. HAMLE — AFTERLOAD’I YÜKSELT (LVOT’u AÇ!): IV Fenilefrin 50–100 mcg bolus + 0,5–2 mcg/kg/dk infüzyon (yanıt yetersizse Vazopresin 1–2 Ü bolus + 0,02–0,04 Ü/dk infüzyon) başlat.',
      '3. HAMLE — KALP HIZINI VE KONTRAKTİLİTEYİ YAVAŞLAT: Taşikardi (> 80–90/dk) devam ediyorsa paradoksal gibi görünse de IV Esmolol (10–30 mg titre bolus / infüzyon) ve hafifçe artırılmış Sevofluran/opioid SAM’i saniyeler içinde çözer!',
      'Yeni hızlı AF geliştiyse anında senkronize kardiyoversiyon uygula (atriyal kick’i geri getir!).',
      'Acil TEE ile SAM’in çözüldüğünü ve LVOT’un açıldığını doğrula; yalnızca gerçek nabızsız kardiyak arrestte ACLS uygula (kardiyopulmoner bypass / VA-ECMO refrakter vakada tek kurtarıcıdır).',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler Acil Protokolüne Git',
  },
  quickChecklist: [
    'Güncel EKO’da istirahat & Valsalva LVOT gradienti, SAM/MY varlığı, septal kalınlık ve LVEF (yanmış faz veya Mavakamten < %50?) doğrulandı.',
    'Kronik Beta-bloker, Verapamil, Disopiramid (QTc kontrol!) ve Mavakamten (CYP2C19/3A4 — Omeprazol ✕!) ameliyat sabahı verildi.',
    'Uzun açlık önlendi; indüksiyon öncesi 250–500 mL dengeli kristaloidle hasta "dolu" hazırlandı.',
    'Tüm pozitif inotroplar (Epinefrin, Dobutamin, Efedrin, Milrinon), Nitrogliserin, diüretikler, Ketamin ve tek doz yüksek spinal KESİNLİKLE yasaklandı.',
    'Hazır Fenilefrin (1. seçenek), Vazopresin ve Esmolol şırıngaları/pompaları indüksiyon öncesi kuruldu.',
    'Obstrüktif HOCM’de indüksiyon öncesi arter hattı, ICD/bipolar koter önlemi (veya yapışık defibrilatör pedleri) ve hazır TEE planlandı.',
    'Düşük PEEP, düşük laparoskopi basıncı (8–10 mmHg), Sugammadeks (Atropin taşikardisinden kaçın!) ve post-op 24 saat telemetri/YBÜ organize edildi.',
  ],
  contextualLinks: [
    {
      label: 'Düşük EF’li Kalp Yetmezliği — HFrEF (Tam Zıt Hemodinami Karşılaştırması)',
      href: '#arac=comorbidities&sub=heart-failure-hfref',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Korunmuş EF’li KY (HFpEF) & Diyastolik Disfonksiyon (Evre I–III)',
      href: '#arac=comorbidities&sub=heart-failure-hfpef',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Dilate Kardiyomiyopati — DCM (Yanmış Faz & Aritmi Ayrımı)',
      href: '#arac=comorbidities&sub=dilated-cardiomyopathy',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Friedreich Ataksisi — FRDA (ORPHA:95 · %65–90 HKMP, Kifoskolyoz & Süksinilkolin Yasağı)',
      href: '#arac=comorbidities&sub=friedreich-ataxia',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Restriktif Kardiyomiyopati & Kardiyak Amiloidoz (HCM Fenokopisi!)',
      href: '#arac=comorbidities&sub=restrictive-cardiomyopathy',
      badge: 'Öksüz · KMP',
    },
    {
      label: 'Aort Stenozu (Sabit vs Dinamik Çıkış Yolu Obstrüksiyonu)',
      href: '#arac=comorbidities&sub=aortic-stenosis',
      badge: 'Kapak',
    },
    {
      label: 'Atriyal Fibrilasyon (HCM’de Zorunlu Antikoagülasyon & Kardiyoversiyon)',
      href: '#arac=comorbidities&sub=atrial-fibrillation',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'CIED — Kalp Pili / ICD (HCM Primer Koruma ICD Yönetimi)',
      href: '#arac=comorbidities&sub=cardiac-implantable-electronic-devices',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Esmolol (SAM Krizi & Taşikardi Kontrolü)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Vazopresin (Saf Afterload · İnotropsuz SAM Kurtarma)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
    {
      label: 'Amiodaron (HCM AF / VT Yönetimi)',
      href: '#tedavi=amiodarone',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks (Atropin Taşikardisiz Tam Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Ommen SR, Ho CY, Asif IM, et al. 2024 AHA/ACC/AMSSM/HRS/PACES/SCMR Guideline for the Management of Hypertrophic Cardiomyopathy. Circulation / JACC. 2024.',
      type: 'guideline',
      note: 'Güncel HCM kılavuzu: LVOT obstrüksiyon yönetimi, Mavakamten (kardiyak miyozin inhibitörü) LVEF/CYP güvenliği, AF’de skordan bağımsız antikoagülasyon ve perioperatif yönetim.',
    },
    {
      citation:
        'Arbelo E, Protonotarios A, Gimeno JR, et al. 2023 ESC Guidelines for the management of cardiomyopathies. Eur Heart J. 2023;44(37):3503-3626.',
      type: 'guideline',
      note: 'HCM fenokopileri (Amiloidoz, Fabry), SCD risk skoru, ICD endikasyonları ve non-kardiyak cerrahi önerileri.',
    },
    {
      citation:
        'Orphanet (ORPHA:217569) & Poliac LC, Barron ME, Maron BJ. Hypertrophic cardiomyopathy. Anesthesiology. 2006;104(1):183-192.',
      type: 'orphan',
      note: 'Klasik anesteziyoloji başvuru kaynağı: "Full, Slow, Tight" hemodinamisi, inotrop/vazodilatör yasağı ve SAM kriz yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Hypertrophic Cardiomyopathy.',
      type: 'textbook',
      note: 'Sevofluran negatif inotropi avantajı, Fenilefrin/Esmolol kurtarma protokolü ve obstetrik/laparoskopik HCM yönetimi.',
    },
  ],
};
