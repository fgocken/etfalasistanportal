import { ComorbidityDefinition } from '../../types/comorbidities';

export const postLungTransplant: ComorbidityDefinition = {
  id: 'post-lung-transplant',
  name: 'Akciğer Nakli Sonrası Hasta (Nakil Dışı Cerrahi)',
  englishName:
    'Post–Lung Transplant Patient Undergoing Non–Lung Transplant Surgery (SLT / BLT / HLT — Denervated Allograft, Bronchial Anastomosis, Lymphatic Disruption, Single-Lung Compliance Mismatch & Immunosuppression)',
  shortCode: 'Akciğer Nakli Sonrası',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['ozel_populasyon', 'kardiyovaskuler'],
  isOrphan: false,
  aliases: [
    'Akciğer Nakli',
    'Akciğer Nakli Sonrası',
    'Akciğer Transplantasyonu',
    'Lung Transplant',
    'Post-Lung Transplant',
    'Post Lung Transplant',
    'Non-Lung Transplant Surgery',
    'Nakil Dışı Cerrahi',
    'Single Lung Transplant',
    'SLT',
    'Bilateral Lung Transplant',
    'BLT',
    'Heart-Lung Transplant',
    'HLT',
    'Kalp-Akciğer Nakli',
    'Denerve Akciğer',
    'Bronşiyal Anastomoz',
    'Buffalo Chest',
    'Allogreft',
    'Takrolimus',
    'Siklosporin',
    'CLAD',
    'BOS',
  ],
  tags: [
    { label: 'Denerve Allogreft (Öksürük Yok + Gastroparezi) · Lenfatik Kayıp → Katı Sıvı Kısıtlaması!', tone: 'rose' },
    { label: 'Bronşiyal Anastomoz Kırılganlığı (Kör Derin ETT ✕ · FOB!) · Buffalo Chest (Bilateral Pnömotoraks)', tone: 'amber' },
    { label: 'SLT Kompliyans Çatışması (KOAH vs İPF) · HLT’de Denerve Kalp (Atropin ✕)', tone: 'indigo' },
    { label: 'CNI Asla Atlanmaz · NSAİİ ✕! · mTOR Yara İyileşmesi · HPA Stres Steroidi · ISHLT', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'ISHLT Konsensüsleri · Stoelting’s Anesthesia and Co-Existing Disease (8e) · Miller’s Anesthesia (9e/10e) · Slinger’s Thoracic Anesthesia',
  summary:
    'Akciğer nakli alıcıları sağkalımın artmasıyla birlikte giderek daha sık nakil dışı cerrahiler (acil batın cerrahisi, antireflü/Nissen fundoplikasyonu, ortopedi, üroloji, KBB, obstetrik) için anestezi karşısına çıkar. Perioperatif yönetimi diğer tüm solunum hastalarından ayıran altı temel fizyolojik ve farmakolojik gerçek vardır: (1) Nakil tipi (Tek Akciğer [SLT] vs Çift Akciğer [BLT] vs Kalp-Akciğer [HLT]) ve primer hastalık mutlaka bilinmelidir — SLT’de nativ akciğerin kompliyansı (KOAH’ta aşırı şişme/hava hapsi vs İPF’de aşırı sertlik) ventilasyon stratejisini tamamen tersine çevirir; (2) Anastomoz distalinde öksürük refleksi yoktur ve vagal hasara bağlı gastroparezi/GERD çok sıktır → sessiz mikroaspirasyon ve post-op pnömoni riski yüksektir; (3) Kesilen lenfatik drenaj nedeniyle küçük miktarlarda fazla kristaloid bile hızla allogreft pulmoner ödemi yapar → katı hedefe yönelik sıvı + erken vazopresör esastır; (4) Bronşiyal arter beslenmesi olmayan bronş anastomozu iskemiye, stenoza ve rüptüre kırılgandır → ETT kafı mutlaka anastomoz proksimalinde kalmalı, DLT/bloker gerekiyorsa yalnızca FOB kılavuzluğunda yerleştirilmelidir; (5) BLT’de clamshell insizyon sonrası plevral boşluklar birleşik ("buffalo chest") olabileceğinden tek taraflı girişim bilateral tansiyon pnömotoraks yapabilir; (6) Kalsinörin inhibitörleri (Takrolimus/Siklosporin) ameliyat sabahı asla atlanmamalı, NSAİİ’lerden kesinlikle kaçınılmalı, kronik steroidde HPA stres dozu verilmeli ve her elektif vaka öncesi nakil merkeziyle görüşülmelidir.',
  redFlagBanner: {
    title: 'MUTLAK GÜVENLİK KURALLARI — GREFTİ KURU TUT, BRONŞ ANASTOMOZUNU KORU, CNI’Yİ ATLAMA VE NSAİİ VERME',
    message:
      '1) KESİLEN LENFATİK DRENAJ NEDENİYLE KÜÇÜK FAZLA SIVI BİLE ANINDA ALLOGREFT PULMONER ÖDEMİ YAPAR → KATI KISITLI / HEDEFE YÖNELİK DENGELİ SIVI + HİPOTANSİYONDA ERKEN VAZOPRESÖR! 2) BRONŞ ANASTOMOZU İSKEMİYE VE RÜPTÜRE KIRILGANDIR (ÖZELLİKLE İLK 3–6 AY) → ETT KAFI VOKAL KORDLARIN HEMEN ALTINDA (ANASTOMOZ PROKSİMALİNDE!) TUTULMALI, KÖR DERİN ENTÜBASYON / KÖR DLT KESİNLİKLE YASAKTIR (FOB KULLAN)! 3) BLT’DE "BUFFALO CHEST" NEDENİYLE TEK TARAFLI SANTRAL KATETER KOMPLİKASYONU BİLATERAL TANSİYON PNÖMOTORAKS YAPABİLİR → KÖR SUBKLAVYEN YASAK, MUTLAKA USG KILAVUZLU İNTERNAL JUGÜLER! 4) TAKROLİMUS / SİKLOSPORİN ASLA ATLANMAZ, NSAİİ’LER (AKUT KBY!) KESİNLİKLE YASAKTIR, KRONİK STEROİDDE HPA STRES DOZU UNUTULMAZ! 5) BAZALE GÖRE FEV₁ ≥ %10 DÜŞÜŞ VARSA ELEKTİF CERRAHİ ERTELENİP AKUT REJEKSİYON / ENFEKSİYON / CLAD ARAŞTIRILMALIDIR!',
  },
  cockpitHighlights: [
    {
      label: 'Lenfatik Kayıp & Sıvı',
      value: 'Kuru Tut · Erken Vazopresör',
      detail: 'Kesilen lenfatikler → küçük fazla kristaloid hızla allogreft ödemi yapar! Net sıfır balans + USG santral erişim.',
      tone: 'rose',
    },
    {
      label: 'Bronş Anastomozu & Hava Yolu',
      value: 'Rejyonal 1. Tercih · FOB',
      detail: 'ETT kafı anastomoz PROKSİMALİNDE (≤ 20–25 cmH₂O)! Kör DLT ✕ · Gastroparezi/GERD (%50–70) → aspirasyon riski!',
      tone: 'amber',
    },
    {
      label: 'SLT vs BLT vs HLT',
      value: 'Kompliyans & Buffalo Chest',
      detail: 'KOAH-SLT: Oto-PEEP/şift! İPF-SLT: Greft aşırı yüklenir! BLT: Tek plevra! HLT: Denerve kalp (Atropin ✕).',
      tone: 'indigo',
    },
    {
      label: 'İmmünosupresyon & Böbrek',
      value: 'CNI Devam · NSAİİ ✕ · HPA',
      detail: 'Takrolimus/Siklosporin atlanmaz (NMB uzar → TOF/Sugammadeks) · mTOR yara iyileşmesi! · Stres steroidi.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Denerve Allogreft & Öksürük Kaybı: Akciğer naklinde pulmoner vagal ve sempatik lifler kesildiğinden bronşiyal anastomoz distalinde öksürük refleksi yoktur ve mukosiliyer klirens belirgin bozulmuştur. Hasta sekresyonları veya sessiz mikroaspirasyonu hissedip temizleyemez; bu durum hem akut postoperatif pnömoni/atelektaziye hem de kronik allogreft disfonksiyonuna (CLAD/BOS) zemin hazırlar. Buna karşılık santral kemoreseptör yanıtı ve lokal bir vasküler mekanizma olan hipoksik pulmoner vazokonstriksiyon (HPV) korunmuştur; Hering-Breuer refleksi ise kaybolmuştur.',
    'Vagal Hasar, Gastroparezi ve Ağır GERD (%50–70): Nakil cerrahisi sırasında vagus siniri zedelenmesine bağlı mide boşalma gecikmesi ve reflü son derece sıktır. Bu hastalar elektif açlık süresini tamamlamış olsalar dahi dolu mide / aspirasyon açısından yüksek riskli kabul edilmeli; antireflü profilaksi, baş 30–45° elevasyon ve endikasyonunda hızlı seri indüksiyon (RSI) değerlendirilmelidir.',
    'Lenfatik Drenaj Kesintisi ve Ekstrem Sıvı Duyarlılığı: Nakilde pulmoner lenfatik kanallar kesilir ve cerrahi olarak re-anastomoze edilmez; kısmi lenfatik rejenerasyon haftalar-aylar sürer ve nadiren normale döner. İnterstisyel sıvı klirensi bozulduğundan, sağlıklı bir hastanın kolayca tolere edeceği 1–2 L fazla kristaloid bile akciğer allogreftinde hızla hidrostatik/permeabilite pulmoner ödemi oluşturur.',
    'Bronşiyal Anastomoz Kırılganlığı: Nakilde sistemik bronşiyal arterler yeniden bağlanmadığından bronşiyal anastomoz hattı yalnızca düşük basınçlı retrograd pulmoner dolaşımla beslenir. İlk 3–6 ayda iskemi, dehissans, bronkomalazi ve stenoz riski zirvededir; kronik dönemde bronşiyal stent bulunabilir. Yüksek hava yolu basınçları ve kör tüp/aspirasyon sondası travması anastomoz yaralanmasına yol açabilir.',
    'Tek Akciğer Nakli (SLT) Kompliyans Çatışması: Nativ akciğer göğüste kaldığı için iki akciğerin mekanik özellikleri taban tabana zıttır. KOAH/amfizem zeminli SLT’de aşırı kompliyan nativ akciğer pozitif basınçla hızla şişip hava hapsi (oto-PEEP) ve mediastinal şift yaparak nakilli akciğeri ezer. İPF/İLD zeminli SLT’de ise tersine, sert fibrotik nativ akciğer ventile olmaz; hem ventilasyonun hem pulmoner kan akımının >%70–80’i nakilli akciğere yönlenir ve greft volütravmaya aşırı duyarlı hale gelir.',
    '“Buffalo Chest” ve Kalp-Akciğer Nakli (HLT): Bilateral sıralı akciğer naklinde (BLT) sıklıkla uygulanan clamshell (bilateral anterior torakosternotomi) insizyonu sonrası iki plevral boşluk birbirine açılabilir. Bu anatomik değişiklik nedeniyle tek taraflı bir pnömotoraks hızla bilateral tansiyon pnömotoraksa ilerleyebilir. HLT hastalarında bunlara ek olarak denerve kalp fizyolojisi (yüksek bazal sinüs hızı 90–110/dk, vagal tonus yokluğu, Atropin ve indirekt ajanlara yanıtsızlık, preload bağımlılığı) bulunur.',
    'İmmünosupresyonun Sistemik Yükü: Kronik kalsinörin inhibitörleri (Takrolimus, Siklosporin) afferent renal arteriyol vazokonstriksiyonu ile 5 yılda hastaların %30–50’sinde KBH, dirençli hipertansiyon, post-transplant diyabet (PTDM), hiperkalemi, hipomagnezemi ve nörotoksisite/PRES geliştirir. mTOR inhibitörleri (Sirolimus, Everolimus) fibroblast proliferasyonunu baskılayarak ciddi yara açılması ve bağırsak/bronş anastomoz kaçağı riski yaratır.',
  ],
  severityClassification: {
    title: 'Nakil Tipi, Post-Transplant Dönem ve Greft Durumuna Göre Perioperatif Risk Profili',
    rows: [
      {
        stage: 'Stabil BLT (> 6 ay, CLAD Yok)',
        criteria: 'Çift akciğer nakli, FEV₁ bazalinin ≥ %90’ı, enfeksiyon/rejeksiyon yok, bronşiyal stent/stenoz yok, eGFR stabil.',
        anestheticImplication:
          'En öngörülebilir profil. Yine de rejyonal öncelikli, katı sıvı kısıtlaması, anastomoz proksimalinde ETT, "buffalo chest" önlemi (USG IJV), CNI devamı, NSAİİ yasağı ve HPA stres dozu standarttır.',
      },
      {
        stage: 'KOAH / Amfizem Zeminli SLT',
        criteria: 'Tek akciğer nakli + göğüste aşırı kompliyan/hava hapsine yatkın amfizematöz nativ akciğer.',
        anestheticImplication:
          'Pozitif basınçla nativ akciğerde dinamik hiperinflasyon ve mediastinal şift riski! Düşük VT (6 mL/kg PBW), düşük SS (8–12), uzun ekspiryum (I:E 1:3–1:4), düşük PEEP, N₂O yasağı; dirençli şiftte lateral pozisyon (greft üste) veya FOB eşliğinde bağımsız akciğer ventilasyonu.',
      },
      {
        stage: 'İPF / İLD Zeminli SLT',
        criteria: 'Tek akciğer nakli + göğüste ileri fibrotik, çok düşük kompliyanslı nativ akciğer.',
        anestheticImplication:
          'Ventilasyon ve perfüzyonun >%70–80’i tek nakilli akciğerdedir. Greft yüksek tidal volüm (volutravma) ve küçük sıvı fazlalığına karşı ekstrem duyarlıdır → sıkı VT 5–6 mL/kg PBW, Pplato < 28 cmH₂O, sıfıra yakın sıvı dengesi.',
      },
      {
        stage: 'Kalp-Akciğer Nakli (HLT)',
        criteria: 'En-blok kalp + çift akciğer nakli; denerve kalp + denerve akciğerler + trakeal/bikaval anastomoz.',
        anestheticImplication:
          'Atropin, Glikopirolat, Neostigmin ve Efedrin’in indirekt kalp hızı yanıtı YOKTUR! Bradikardide İzoproterenol / Epinefrin / pacing; hipotansiyonda direkt vazopresör (Fenilefrin / Noradrenalin) + dikkatli normovolemi (kalp preload’a, akciğer kuru kalmaya bağımlı — dar hedef penceresi!).',
      },
      {
        stage: 'CLAD (BOS / RAS) veya Bronşiyal Stenoz / Stent',
        criteria: 'FEV₁ bazale göre kalıcı ≥ %20 düşüş (BOS obstrüktif veya RAS restriktif) ya da anastomoz darlığı/metalik-silikon stent varlığı.',
        anestheticImplication:
          'Çok yüksek perioperatif solunum yetmezliği riski! Rejyonal anestezi en güçlü önceliktir; entübasyon zorunluysa mutlaka önceden FOB haritalaması, stenti yerinden oynatmayacak tüp derinliği, post-op YBÜ/NIV planı şarttır.',
      },
      {
        stage: 'Erken Dönem (< 3–6 ay) veya Akut Rejeksiyon / Enfeksiyon',
        criteria: 'Anastomoz henüz olgunlaşmamış, en yoğun indüksiyon/idame immünosupresyonu, aktif enfeksiyon veya FEV₁’de akut ≥ %10 düşüş.',
        anestheticImplication:
          'Elektif cerrahi KESİNLİKLE ERTELENİR. Hayatı tehdit eden acil cerrahi mümkünse nakil merkezinde, göğüs hastalıkları/nakil ekibiyle eşzamanlı yürütülmelidir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Her Elektif Vaka Öncesi Nakil Merkezini Ara — Nakil Tipi, Bazal FEV₁ ve Stent Durumunu Öğren',
      content:
        'Ameliyat planlamadan önce hastanın nakil tipi (SLT hangi taraf / BLT / HLT), primer hastalığı (KOAH, İPF, KF, PAH), son spirometrisi (bazal FEV₁’e göre ≥ %10 düşüş var mı?), son bronkoskopi/anastomoz stent raporu, güncel CNI vadi düzeyi ve kolonize patojenleri nakil ekibinden doğrulanmalıdır.',
    },
    {
      number: 2,
      title: 'Mümkünse Rejyonal / Nöraksiyel Anesteziyi İlk Seçenek Yap',
      content:
        'Entübasyon ve pozitif basınçlı ventilasyondan kaçınmak; bronşiyal anastomoz travmasını, tek akciğer kompliyans çatışmasını, barotravmayı ve post-op pnömoniyi önleyen en etkili stratejidir. Ancak yüksek torakal spinal/ekstra sedasyon interkostal/diyafram gücünü ve zaten zayıf olan öksürük temizliğini azaltabileceğinden blok seviyesi ve sedasyon titizlikle titre edilmelidir.',
    },
    {
      number: 3,
      title: 'Bronşiyal Anastomozu Koru — ETT Kafı Proksimalde, Kör Derin Entübasyon / Kör DLT Yasak',
      content:
        'Genel anestezi gerekiyorsa endotrakeal tüp kafı vokal kordların hemen altında, karina ve bronşiyal anastomozların PROKSİMALİNDE konumlandırılmalı, kaf basıncı ≤ 20–25 cmH₂O tutulmalıdır. Aspirasyon sondası anastomoz hattına körlemesine itilmemelidir. Çift lümenli tüp (DLT) veya bronşiyal bloker zorunluysa mutlaka FOB kılavuzluğunda yerleştirilmelidir.',
    },
    {
      number: 4,
      title: 'Allogrefti Kuru Tut — Katı Hedefe Yönelik Sıvı ve Erken Vazopresör',
      content:
        'Lenfatik drenaj kaybı nedeniyle akciğer nakilli hasta kristaloid fazlalığını tolere edemez. İdame sıvı minimal dengeli kristaloidle kısıtlanmalı, anestezi kaynaklı vazodilatasyon/hipotansiyon sıvı yükleyerek değil erken Noradrenalin veya Fenilefrin ile düzeltilmelidir. Kanama varsa erken kan ürünü/kolloid ve dinamik volüm göstergeleri (arter hattı + PPV/SVV, gerekirse TEE) kullanılmalıdır.',
    },
    {
      number: 5,
      title: '“Buffalo Chest” Unutulmaz — Santral Kateterde Mutlaka USG Kılavuzluğu',
      content:
        'BLT sonrası clamshell insizyonu nedeniyle iki hemitoraks birleşik olabilir; tek taraflı plevra ponksiyonu ani bilateral tansiyon pnömotoraks yaratır. Kör subklavyen girişimden kaçınılmalı, santral venöz erişim gerekiyorsa mutlaka ultrason eşliğinde internal juguler veya femoral ven seçilmelidir. Pulmoner arter kateteri vasküler anastomoz/sütür hattı riski nedeniyle rutin kullanılmaz.',
    },
    {
      number: 6,
      title: 'İmmünosupresifleri Asla Atlama — NSAİİ Kesinlikle Yasak, mTOR İçin Cerrahi Planlama Şart',
      content:
        'Takrolimus, Siklosporin, MMF/Azatiyoprin ve Prednizolon ameliyat sabahı bir yudum suyla alınır; oral alım mümkün değilse nakil ekibiyle IV/sublingual dönüşüm ve vadi kan düzeyi takibi yapılır. CNI + sık eşlik eden KBH nedeniyle NSAİİ’ler ve aminoglikozidler kesinlikle yasaktır. Sirolimus/Everolimus (mTOR) kullananlarda ciddi yara açılması riski nedeniyle majör elektif cerrahi öncesi nakil ekibiyle geçici rejim değişimi planlanmalıdır.',
    },
    {
      number: 7,
      title: 'Gastroparezi & Sessiz Aspirasyon + Kronik Steroid HPA Stres Dozu',
      content:
        'Vagal hasara bağlı gastroparezi ve ağır GERD (%50–70) nedeniyle PPI/prokinetik, baş 30–45° elevasyon ve endikasyonunda RSI uygulanır. Kronik sistemik steroid (Prednizolon ≥ 5 mg/gün > 3 hafta) kullanan tüm hastalarda cerrahi büyüklüğüne uygun perioperatif Hidrokortizon stres dozu unutulmamalıdır.',
    },
    {
      number: 8,
      title: 'CNI’ler NMB Etkisini Uzatır — Kantitatif TOF, Sugammadeks ve Erken Ekstübasyon',
      content:
        'Siklosporin ve Takrolimus non-depolarizan kas gevşeticilerin süresini uzatabilir. Kantitatif TOF monitörizasyonu (TOFR ≥ 0,90–0,95) ve düşük-orta doz Roküronyum + Sugammadeks tam nöromusküler derlenme ve erken ekstübasyon için en güvenilir yoldur. Uzun mekanik ventilasyon allogreft enfeksiyon ve barotravma riskini katlar; mümkün olan her vakada masada uyanık ekstübasyon hedeflenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sıvı Dengesi & Önyük',
      direction: 'down',
      target: 'Net sıfıra yakın / kısıtlı dengeli kristaloid (PPV < %12–13; fazla kristaloid ✕)',
      rationale:
        'Lenfatik drenaj kesik olduğu için aşırı sıvı hızla interstisyel/alveoler allogreft ödemine yol açar; öte yandan ağır hipovolemi CNI altındaki böbrekte akut tübüler nekroz ve HLT’de düşük debi yapar — dar "kuru-övolemik" pencere hedeflenir.',
    },
    {
      parameter: 'Sistemik Kan Basıncı (MAP)',
      direction: 'stable',
      target: 'Bazalin ±%15–20’si (tipik MAP ≥ 65–75 mmHg; CNI hipertansiyonunda daha yüksek bazal!)',
      rationale:
        'CNI kaynaklı kronik hipertansiyon ve renal otoregülasyon kayması nedeniyle hipotansiyon böbrek perfüzyonunu hızla bozar; aşırı sıvı yerine erken Noradrenalin veya Fenilefrin tercih edilir.',
    },
    {
      parameter: 'Ventilasyon & Hava Yolu Basıncı',
      direction: 'down',
      target: 'VT 6 mL/kg PBW · Pplato < 28–30 cmH₂O · PEEP 5 cmH₂O (KOAH-SLT’de düşük PEEP, I:E 1:3–1:4)',
      rationale:
        'Bronşiyal anastomoz gerilimini, barotravmayı ve KOAH-SLT’de nativ akciğer hiperinflasyonunu önler; N₂O kullanılmaz.',
    },
    {
      parameter: 'Oksijenasyon & PaCO₂',
      direction: 'stable',
      target: 'SpO₂ %92–96 (en düşük FiO₂) · Normokapni (KOAH-SLT / CLAD’da ılımlı permisif hiperkapni)',
      rationale:
        'Gereksiz yüksek FiO₂ absorpsiyon atelektazisini ve oksidatif greft hasarını artırır; ağır hiperkapni ve asidoz ise pulmoner vasküler direnci (PVR) yükselterek sağ ventrikülü zorlar.',
    },
    {
      parameter: 'Kalp Hızı & Ritim (Özellikle HLT)',
      direction: 'avoid_swing',
      target: 'SLT/BLT: Sinüs ritmi 60–95/dk · HLT: Bazal denerve hız 90–110/dk (Atropin etkisiz!)',
      rationale:
        'HLT’de kalp denerve olduğundan vagal blokörlere yanıt vermez; bradikardide direkt beta-agonist (İzoproterenol / Epinefrin) veya geçici pacing gerekir. CNI hipomagnezemisi aritmi eşiğini düşürür.',
    },
    {
      parameter: 'Elektrolit, Glisemi & Isı',
      direction: 'stable',
      target: 'K⁺ 3,8–4,8 mEq/L · Mg²⁺ > 2,0 mg/dL · Glukoz 110–180 mg/dL · T > 36,5 °C',
      rationale:
        'CNI hiperkalemi ve hipomagnezemi, steroid ise hiperglisemi yapar; hipotermi ve hiperglisemi immünosuprese hastada cerrahi alan enfeksiyonunu belirgin artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NSAİİ’ler (İbuprofen, Deksketoprofen, Ketorolak, Diklofenak, Naproksen)',
        detail:
          'Kalsinörin inhibitörlerinin (Takrolimus/Siklosporin) afferent renal arteriyol vazokonstriksiyonu ile sinerjik etki göstererek ağır akut böbrek hasarı, hiperkalemi ve geri dönüşsüz KBH progresyonuna yol açar; steroidle birlikte GİS kanama/perforasyon riskini katlar.',
        alternative: 'Parasetamol (karaciğer normalse), rejyonal bloklar/epidural, titre düşük doz opioid.',
      },
      {
        agent: 'Aminoglikozidler ve Nefrotoksik Ajanlar (Gereksiz IV Kontrast, Amfoterisin B)',
        detail:
          'CNI zeminde akut nefrotoksisite riskini dramatik artırır; ek olarak aminoglikozidler NMB etkisini uzatır.',
        alternative: 'Kültür/kolonizasyona uygun böbrek-dostu antibiyotik profilaksisi (beta-laktam vb., eGFR’ye göre doz ayarı).',
      },
      {
        agent: 'Nitröz Oksit (N₂O)',
        detail:
          'KOAH zeminli SLT’de amfizematöz bülleri genişletir, pnömotoraks/buffalo chest gelişirse hacmi hızla büyütür ve pulmoner vasküler direnci artırabilir.',
        alternative: 'Hava / O₂ karışımı + Sevofluran veya Propofol TIVA.',
      },
      {
        agent: 'Atropin / Glikopirolat / Efedrin (Yalnızca HLT — Kalp-Akciğer Naklinde Bradikardi Tedavisi İçin!)',
        detail:
          'HLT’de denerve kalpte vagal innervasyon olmadığından antikolinerjikler kalp hızını ARTIRMAZ; Efedrin’in indirekt etkisi de belirgin zayıftır. (Not: İzole SLT/BLT hastasında kalp innervasyonu normaldir.)',
        alternative: 'HLT bradikardisinde İzoproterenol, Epinefrin veya geçici pacing; hipotansiyonda Fenilefrin / Noradrenalin.',
      },
      {
        agent: 'Kör Derin Endotrakeal Entübasyon / Kör DLT / Kör Subklavyen Kateter',
        detail:
          'Bronşiyal anastomoz dehissansı/rüptürü, stent migrasyonu ve BLT "buffalo chest" zemininde ani bilateral tansiyon pnömotoraks riski.',
        alternative: 'Anastomoz proksimalinde ETT (FOB doğrulamalı), zorunlu DLT’de mutlaka FOB, santral kateterde USG eşliğinde IJV.',
      },
      {
        agent: 'Güçlü CYP3A4 İnhibitör / İndüktörleri (Eritromisin, Klaritromisin, Kontrolsüz Azoller, Diltiazem/Verapamil)',
        detail:
          'Takrolimus ve Siklosporin düzeyini saatler içinde toksik aralığa çıkarabilir (ABY, PRES, nöbet, aritmi) veya indüktörler (Rifampin, Fenitoin, Karbamazepin) akut rejeksiyon tetikleyebilir.',
        alternative: 'Etkileşimsiz antibiyotik/antihipertansif seçimi ve zorunlu etkileşimde nakil ekibiyle CNI vadi düzeyi kontrolü.',
      },
    ],
    caution: [
      {
        agent: 'Süksinilkolin',
        detail:
          'CNI kaynaklı kronik hiperkalemi (K⁺ > 5,0 mEq/L), eşlik eden KBH veya uzun YBÜ/steroid miyopatisi varsa hayatı tehdit eden hiperkalemik arrest riski taşır; ayrıca artmış intraabdominal/intragastrik basınç reflüyü tetikleyebilir. Güncel normal K⁺ görülmeden kullanılmamalıdır.',
        alternative: 'Modifiye RSI için Roküronyum (0,9–1,2 mg/kg) + Sugammadeks hazır.',
      },
      {
        agent: 'Non-Depolarizan NMB’ler (Roküronyum, Veküronyum, Sisatraküryum)',
        detail:
          'Siklosporin ve Takrolimus nöromusküler blok süresini belirgin uzatabilir; steroid miyopatisi ve hipomagnezemi/KBH duyarlılığı daha da artırır. Rezidüel kürarizasyon denerve akciğerde felaketle sonuçlanır.',
        alternative: 'Düşük-orta doz Roküronyum + zorunlu kantitatif TOF + Sugammadeks (KBH’de eGFR < 30 ise Sisatraküryum veya Sugammadeks klirens değerlendirmesi).',
      },
      {
        agent: 'Neostigmin (Özellikle HLT ve Bronkospazm / Sekresyon Yükü Olanlarda)',
        detail:
          'Denerve allogreftte bronş sekresyonlarını artırır; HLT’de paradoksal bradikardi/asistoli riski raporlanmıştır (denerve kalpte antikolinerjik koruma zayıftır, muskarinik reseptörler doğrudan uyarılabilir!).',
        alternative: 'Sugammadeks (TOFR ≥ 0,95 doğrulanarak).',
      },
      {
        agent: 'Uzun Etkili Opioidler ve Ağır Sedatifler',
        detail:
          'Zaten öksürük refleksi olmayan denerve akciğerde solunum depresyonu, sekresyon retansiyonu ve sessiz aspirasyon riskini katlar.',
        alternative: 'Kısa etkili ajanlar (Remifentanil / titre Fentanil), rejyonal analjezi ve Parasetamol.',
      },
      {
        agent: 'mTOR İnhibitörleri (Sirolimus / Everolimus)',
        detail:
          'Anjiyogenez ve fibroblast proliferasyonunu baskılayarak ciddi yara yeri ayrılması, fasyal dehissans ve bağırsak anastomoz kaçağı riski oluşturur.',
        alternative: 'Majör elektif cerrahiden 2–4 hafta önce nakil ekibiyle geçici olarak alternatif immünosupresife geçiş planlanabilir (anestezist/cerrah tek başına KESMEMELİDİR!).',
      },
    ],
    preferred: [
      {
        agent: 'Rejyonal / Nöraksiyel Anestezi (Periferik Sinir Blokları, TAP/ESP, Spinal, Torakal Epidural)',
        detail:
          'Hava yolu enstrümantasyonunu ve pozitif basınçlı ventilasyonu tamamen önler; postoperatif ağrısız derin solunum ve göğüs fizyoterapisini destekler. (Antikoagülan ve trombositopeni/MMF-Azatiyoprin kemik iliği baskısı öncesi mutlaka kontrol edilir!)',
      },
      {
        agent: 'Propofol + Remifentanil (TIVA) veya Sevofluran (Kısa Etkili Dengeli Anestezi)',
        detail:
          'Hızlı, öngörülebilir uyanma ve erken ekstübasyon sağlar; Sevofluran bronkodilatördür ve HPV’yi klinik dozlarda (≤ 1 MAK) minimal etkiler.',
      },
      {
        agent: 'Roküronyum + Sugammadeks (Kantitatif TOF Kılavuzluğunda)',
        detail:
          'CNI ilişkili NMB uzamasına rağmen hızlı ve tam nöromusküler derlenme (TOFR ≥ 0,95) sağlar; HLT’de Neostigmin kaynaklı paradoksal bradikardi/asistoli riskini ortadan kaldırır.',
      },
      {
        agent: 'Noradrenalin ve Fenilefrin (Direkt Etkili Vazopresörler)',
        detail:
          'Sıvı yüklemeden MAP ve böbrek perfüzyonunu korur; HLT denerve kalpte de tam ve öngörülebilir yanıt verir.',
      },
      {
        agent: 'Hidrokortizon (HPA Stres Dozu) ve PPI (Pantoprazol)',
        detail:
          'Kronik steroid kullananlarda perioperatif adrenal krizi önler; IV PPI vagal gastroparezi/GERD zemininde aspirasyon pnömonisi hasarını azaltır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kalsinörin İnhibitörleri — CNI (Takrolimus, Siklosporin)',
        action: 'continue',
        actionLabel: 'ASLA ATLANMAZ — AMELİYAT SABAHI DEVAM',
        timing: 'Ameliyat sabahı az suyla zamanında alınır; oral alım > 12–24 saat kesilecekse nakil ekibiyle IV/SL dönüşüm + günlük vadi düzeyi',
        rationale:
          'Tek bir dozun atlanması bile akut allogreft rejeksiyonunu tetikleyebilir. IV Takrolimus oral dozun yaklaşık 1/3–1/5’i sürekli infüzyon (veya sublingual ~1/2’si); IV Siklosporin oral dozun ~1/3’üdür — doz dönüşümü nakil ekibiyle teyit edilmelidir.',
      },
      {
        drugClass: 'Antimetabolitler (Mikofenolat Mofetil [MMF], Mikofenolik Asit, Azatiyoprin)',
        action: 'continue',
        actionLabel: 'DEVAM (Oral Alınamıyorsa IV / Kısa Ara Nakil Ekibiyle)',
        timing: 'Ameliyat sabahı devam; ağır nötropeni/trombositopeni veya GİS cerrahisinde nakil ekibiyle IV MMF veya kısa süreli ayarlama',
        rationale:
          'Rejeksiyon korumasının temel bileşenidir; pre-op tam kan sayımında lökopeni/trombositopeni açısından mutlaka kontrol edilir.',
      },
      {
        drugClass: 'Sistemik Kortikosteroidler (Prednizolon / Metilprednizolon)',
        action: 'stress_dose',
        actionLabel: 'DEVAM + CERRAHİYE GÖRE HPA STRES DOZU',
        timing: 'Sabah dozu + indüksiyonda IV Hidrokortizon (orta cerrahi: 50 mg IV + 25 mg q8h 24 s; majör cerrahi: 100 mg IV + 50 mg q8h 24–48 s)',
        rationale:
          'Neredeyse tüm akciğer nakli hastaları kronik steroid nedeniyle HPA aksı baskılıdır; stres dozu verilmezse refrakter perioperatif hipotansiyon (adrenal kriz) gelişir.',
      },
      {
        drugClass: 'mTOR İnhibitörleri (Sirolimus, Everolimus)',
        action: 'individualize',
        actionLabel: 'NAKİL EKİBİYLE PLANLA (Majör Cerrahide Geçici Değişim)',
        timing: 'Elektif majör/batın/ortopedi cerrahisinden haftalar önce nakil ekibiyle değerlendirilir; acil cerrahide cerraha yara riski bildirilir',
        rationale:
          'Ciddi yara iyileşme bozukluğu, lenfosel ve anastomoz kaçağı yapar; anestezist/cerrah tek başına kesmeden nakil ekibiyle alternatif rejim kurmalıdır.',
      },
      {
        drugClass: 'Fırsatçı Enfeksiyon Profilaksisi (TMP-SMX, Valgansiklovir, Vorikonazol / Posakonazol, İnhale Amfoterisin)',
        action: 'continue',
        actionLabel: 'DEVAM — CYP3A4 & KEMİK İLİĞİ ETKİLEŞİMİNE DİKKAT',
        timing: 'Ameliyat sabahı devam (oral kesilirse nakil/enfeksiyon ekibiyle IV eşdeğer değerlendirilir)',
        rationale:
          'Azol antifungaller güçlü CYP3A4 inhibitörüdür ve CNI düzeyini belirgin artırır; TMP-SMX hiperkalemi ve kreatinin yükselmesi yapabilir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Nakil Sonrası İlk 3–6 Ay İçinde Elektif Cerrahi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELE (> 6. Aya)',
      detail:
        'İlk 3–6 ay akut rejeksiyon, fırsatçı enfeksiyon, bronşiyal anastomoz dehissansı ve yoğun immünosupresyon açısından en kırılgan dönemdir. Hayatı tehdit eden acil cerrahiler mümkünse nakil merkezinde yapılmalıdır.',
    },
    {
      condition: 'Bazale Göre FEV₁’de ≥ %10 Düşüş veya Yeni Dispne / Hipoksemi',
      decision: 'defer',
      decisionLabel: 'ERTELE — Nakil Ekibi Değerlendirmesi',
      detail:
        'FEV₁’de ≥ %10 düşüş akut hücresel/antikor aracılı rejeksiyon, enfeksiyon, bronşiyal anastomoz stenozu veya yeni başlangıçlı CLAD belirtisidir. Bronkoskopi/BT ile neden netleşip tedavi edilmeden elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Aktif Enfeksiyon (Ateş, Yeni İnfiltrat, Pürülan Balgam, Aktif CMV / İnvaziv Mantar)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Tam Tedavi Sonrası',
      detail:
        'İmmünosuprese hastada enfeksiyon hızla septik şok ve greft kaybına ilerler; steroid ateşi maskeleyebileceğinden hafif CRP/lökositoz ve yeni radyolojik değişiklik ciddiye alınmalıdır.',
    },
    {
      condition: 'Aktif Akut Rejeksiyon (Yüksek Doz Pulse Steroid / ATG Tedavisi Altında)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Greft Stabilize Olana Kadar',
      detail:
        'Hem solunumsal rezerv hem ağır immünosupresyon/enfeksiyon ve yara iyileşme riski nedeniyle elektif girişim kontrendikedir.',
    },
    {
      condition: 'CNI Toksisitesi (Akut Böbrek Hasarı, Ağır Hiperkalemi > 5,5 mEq/L, Nörotoksisite / PRES, Kontrolsüz HT)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Düzey ve Organ Fonksiyonu Optimizasyonu',
      detail:
        'Supraterapötik Takrolimus/Siklosporin düzeyleri ve akut metabolik bozukluklar düzeltilmeden elektif anestezi verilmemelidir.',
    },
    {
      condition: 'Stabil Greft (> 6 ay), Nakil Merkezi Onaylı, Bazal FEV₁ Korunmuş, Enfeksiyon/Rejeksiyon Yok',
      decision: 'proceed',
      decisionLabel: 'DEVAM — Allogreft Koruma Protokolüyle',
      detail:
        'Nakil merkezinden yazılı/sözlü öneriler (immünosupresyon, profilaksi, stent/anastomoz durumu) alınarak ve tüm perioperatif kurallar uygulanarak güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Nakil kimlik kartı / epikrizini incele: Nakil tarihi (ilk 6 ay?), nakil tipi (SLT sağ/sol, BLT, HLT), primer hastalık (KOAH, İPF, KF, PAH, LAM), insizyon tipi (clamshell → buffalo chest riski!).',
        'Son 3 aydaki en iyi bazal FEV₁ ile güncel spirometriyi karşılaştır (≥ %10 düşüş = kırmızı bayrak!); yeni dispne, öksürük değişikliği, egzersiz toleransı düşüşü, hışıltı veya ateş sorgula.',
        'Bronşiyal anastomoz öyküsünü sor: Geçirilmiş anastomoz darlığı, balon dilatasyonu veya yerleşik bronşiyal stent (lokalizasyonu ve tipi!) var mı?',
        'İmmünosupresif şemayı tam doz ve saatleriyle kaydet (Takrolimus/Siklosporin, MMF/Azatiyoprin, Prednizolon dozu, Sirolimus/Everolimus varlığı) ve son vadi kan düzeylerini gör.',
        'Ekstrapulmoner nakil komplikasyonlarını tara: Gastroparezi/GERD (aspirasyon riski!), KBH, dirençli HT, diyabet (PTDM), steroid osteoporozu/cilt kırılganlığı, periferal nöropati, kronik kolonize patojenler (KF’de Pseudomonas / Burkholderia / MRSA).',
      ],
      diagnosticsAndLabs: [
        'Tam kan sayımı (MMF/Azatiyoprin/Valgansiklovir kaynaklı lökopeni, anemi, trombositopeni!), kapsamlı biyokimya (kreatinin/eGFR, K⁺, Mg²⁺, glukoz, KCFT) ve koagülasyon profili.',
        'Güncel CNI vadi (trough) düzeyi (Takrolimus / Siklosporin); mümkünse son 2–4 hafta içindeki ölçüm ve majör cerrahide post-op günlük takip planı.',
        'Güncel 12 derivasyonlu EKG (HLT’de iki P dalgası görülebilir: donör + nativ remnant!; CNI hipomagnezemi/QT uzaması, atriyal aritmiler) ve güncel akciğer grafisi (bazal ile karşılaştır!).',
        'Güncel spirometri (FEV₁, FVC) ve oda havası SpO₂; dispne, PAH öyküsü, HLT veya majör cerrahide güncel Transtorasik EKO (RV fonksiyonu, PAB, LV EF).',
        'Son balgam/BAL kültürleri ve antibiyogramı (özellikle KF/bronşektazi veya yakın yatış öyküsünde hedefe yönelik cerrahi profilaksi için).',
      ],
      optimizationAndConsults: [
        'Her elektif cerrahi öncesi (ve acil cerrahide eşzamanlı) mutlaka hastanın takip edildiği nakil merkezi / göğüs hastalıkları nakil ekibiyle iletişim kurulur.',
        'Oral immünosupresifler ameliyat sabahı bir yudum suyla alınır; uzun süre NPO kalacak vakalarda IV/SL immünosupresif dönüşüm şeması ameliyat öncesinde yazılı olarak hazırlanır.',
        'Aspirasyon profilaksisi (IV PPI + gereğinde prokinetik) ve kronik steroid için HPA stres dozu Hidrokortizon order’a işlenir.',
        'Kan ürünü hazırlığı gerekiyorsa kan bankasına önceden bildirilir: Lökositten arındırılmış (lökofiltreli) ve CMV-negatif (veya lökoredukte CMV-güvenli) eritrosit/trombosit ürünleri talep edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Rejyonal anestezi (periferik sinir bloğu, TAP/ESP bloğu, spinal veya torakal epidural) kontrendikasyon yoksa (koagülopati/trombositopeni/sepsis) 1. tercihtir — hava yolu enstrümantasyonunu ve pozitif basınçlı ventilasyonu önler.',
        'Yüksek torakal nöraksiyel bloklarda interkostal kas güçsüzlüğü ve öksürük temizliğinin azalması gözetilerek lokal anestezik konsantrasyonu dikkatle titre edilir; derin sedasyondan kaçınılır.',
        'Genel anestezi gerekiyorsa kısa etkili, hızlı uyanma sağlayan rejim (Propofol + Remifentanil TIVA veya Sevofluran + hava/O₂, N₂O YASAK) seçilir.',
        'Tüm kateterizasyonlarda (periferik damar yolu, arter, santral kateter, nöraksiyel) immünosupresyon nedeniyle maksimum bariyer asepsi ve klorheksidin cilt hazırlığı eksiksiz uygulanır.',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörizasyonu + zorunlu kantitatif NMB monitörizasyonu (TOF) + ısı probu + idrar çıkışı (orta/majör cerrahide — CNI zemininde renal perfüzyon göstergesi!).',
        'Orta-majör cerrahide, SLT’de, CLAD/BOS’ta veya HLT’de düşük eşikle invaziv arter hattı (anlık MAP yönetimi, seri AKG/K⁺/laktat ve PPV/SVV ile sıvı kısıtlaması kılavuzluğu).',
        'Santral venöz kateter yalnızca gerçek endikasyonda ve MUTLAKA USG kılavuzluğunda internal juguler (veya femoral) venden takılır; kör subklavyen girişim "buffalo chest" bilateral pnömotoraks riski nedeniyle yasaktır.',
        'Pulmoner arter kateteri vasküler anastomoz/sütür hattı hasarı riski nedeniyle rutin önerilmez; kardiyak instabilitede TEE veya nabız kontur analizi tercih edilir.',
      ],
      airwayManagement: [
        'Vagal gastroparezi/GERD (%50–70) nedeniyle dolu mide varsayımıyla preoksijenasyon, baş 30° elevasyon ve endikasyonunda modifiye RSI (Roküronyum + Sugammadeks hazır) uygulanır.',
        'Aspirasyon riski çok düşük kısa periferik vakalarda seçilmiş hastalarda supraglottik hava yolu (2. jenerasyon LMA) anastomoz travmasından kaçınmak için değerlendirilebilir; ancak belirgin GERD/gastroparezi veya batın cerrahisinde güvenli endotrakeal entübasyon şarttır.',
        'Endotrakeal tüp kafı vokal kordların hemen altında, karina ve bronşiyal anastomozların PROKSİMALİNDE konumlandırılır; kaf basıncı manometreyle ≤ 20–25 cmH₂O tutulur. Endobronşiyal derin entübasyon veya kör aspirasyon sondası ilerletilmesi yasaktır.',
        'Tek akciğer ventilasyonu (DLT / bronşiyal bloker) zorunluysa mutlaka FOB kılavuzluğunda yerleştirilir; mümkünse bronşiyal bloker/kaf anastomoz olmayan tarafa (ör. SLT’de nativ tarafa) veya en düşük kaf basıncıyla nazikçe konumlandırılır.',
      ],
      inductionAndMaintenance: [
        'İndüksiyonda CNI kaynaklı hipertansiyon veya HLT preload bağımlılığına göre titre ajanlar (Propofol yavaş titre veya Etomidat + Fentanil/Remifentanil) kullanılır; hipotansiyona sıvı yüklemek yerine erken Noradrenalin/Fenilefrin ile müdahale edilir.',
        'HPA stres dozu Hidrokortizon (orta cerrahide 50 mg IV, majörde 100 mg IV) ve hastanın kolonizasyon geçmişine uygun cerrahi antibiyotik profilaksisi insizyon öncesi uygulanır.',
        'CNI’lerin NMB etkisini uzattığı unutulmadan ek kas gevşetici dozları yalnızca TOF yanıtına göre titre edilir.',
        'Cilt kırılganlığı ve steroid osteoporozu nedeniyle tüm bası noktaları özenle yastıklanır, yapışkan bantlar cilt yırtığını önleyecek şekilde (silikon/nazik) seçilir.',
      ],
      ventilationFluidPosition: [
        'Akciğer koruyucu ventilasyon: VT 6 mL/kg PBW, Pplato < 28–30 cmH₂O, PEEP 5 cmH₂O, SpO₂ %92–96 için en düşük FiO₂, N₂O yasak, ısıtılmış-nemlendirilmiş gazlar (bozulmuş mukosiliyer klirens!).',
        'KOAH zeminli SLT’de özel ayar: Düşük solunum sayısı (8–12/dk), uzun ekspiryum (I:E 1:3–1:4), düşük PEEP (0–5 cmH₂O) ve akım-zaman eğrisinde oto-PEEP takibi; mediastinal şift gelişirse insuflasyonu/ventilasyonu gevşet, gerekirse nakilli akciğeri üste al.',
        'İPF zeminli SLT’de özel ayar: Tüm ventilasyon grefte yüklendiğinden VT 5–6 mL/kg PBW aşılmaz, Pplato < 28 cmH₂O sıkı tutulur.',
        'Laparoskopide pnömoperitonyum basıncı mümkün olan en düşük düzeyde (8–12 mmHg) tutulur; yüksek tepe/plato basıncı anastomoz gerilimini ve barotravmayı artırır.',
        'Katı sıvı kısıtlaması: Yalnızca dengeli kristaloid, net sıfıra yakın balans; kayıplar kanama eşiğine göre lökofiltreli/CMV-güvenli kan ürünü veya hedefe yönelik kolloidle karşılanır.',
      ],
      emergenceAndExtubation: [
        'Uzamış mekanik ventilasyon allogreft pnömonisi ve barotravma riskini artırdığından hedef mümkün olan en erken (tercihen ameliyathanede) güvenli ekstübasyondur.',
        'Kantitatif TOF ≥ 0,95 (Roküronyum sonrası Sugammadeks ile tam döndürme — HLT’de Neostigmin paradoksal bradikardi riski nedeniyle özellikle kaçınılır!).',
        'Ekstübasyon öncesi aspirasyon yalnızca ETT ucu hizasında nazikçe yapılır (anastomoza kör travma yok); hasta başı 30–45° yukarıda, tam uyanık, normotermik ve ağrısız ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'SLT, CLAD/BOS, HLT, majör/acil batın veya toraks dışı büyük cerrahi geçiren hastalar en az 24 saat yoğun bakım veya ara YBÜ’de izlenir (yakın SpO₂, solunum işi, sıvı dengesi ve hemodinami takibi).',
        'Anastomoz altında öksürük refleksi olmadığından baş 30–45° elevasyon, erken mobilizasyon, teşvik edici spirometri ve agresif göğüs fizyoterapisi (sekresyon temizliği) ilk saatten itibaren başlatılır.',
        'Gerekirse erken non-invaziv ventilasyon (NIV) desteği sağlanır (ancak ağır gastroparezi/kusma varsa aspirasyon açısından yakın izlem şarttır).',
      ],
      analgesiaStrategy: [
        'Multimodal ancak KESİNLİKLE NSAİİ’SİZ analjezi: Rejyonal kateter/bloklar (epidural, TAP, ESP, periferik blok) + düzenli Parasetamol (KCFT normalse) + gerektiğinde PCA ile dikkatle titre düşük doz opioid.',
        'Ağrı kontrolü yetersiz kalırsa hasta derin nefes alamaz ve denerve akciğerde hızla atelektazi/pnömoni gelişir; aşırı opioid ise solunum depresyonu ve sessiz aspirasyon yapar — rejyonal analjezi bu dengeyi sağlayan anahtardır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'İmmünosupresiflerin kesintisiz devamı: Oral alım açılır açılmaz Takrolimus/Siklosporin ve MMF/Azatiyoprin olağan saatinde verilir; GİS cerrahisi/ileus varsa nakil ekibiyle IV/SL şema ve günlük CNI vadi düzeyi + kreatinin/K⁺/Mg²⁺ takibi yapılır.',
        'HPA stres dozu steroidi 24–48 saat içinde hastanın kronik oral Prednizolon dozuna kademeli indirilir.',
        'Postoperatif yeni hipoksemi, infiltrat veya FEV₁ düşüşünde şu 4 neden birlikte düşünülür: (1) Allogreft pulmoner ödemi (sıvı fazlalığı → Furosemid), (2) Sessiz aspirasyon / fırsatçı pnömoni, (3) Akut rejeksiyon, (4) Pnömotoraks / anastomoz sorunu — gecikmeden nakil ekibi haberdar edilir.',
        'Yara iyileşmesi (özellikle steroid ve mTOR inhibitörleri altında) ve sessiz enfeksiyon belirtileri (ateş olmadan lökositoz/CRP artışı, konfüzyon, taşikardi) yakından izlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'slt-compliance-mismatch',
      title: 'Tek Akciğer Nakli (SLT) Kompliyans Çatışması: KOAH Zeminli vs İPF/İLD Zeminli Ventilasyon',
      badge: 'SLT Mekaniği',
      tone: 'indigo',
      items: [
        'KOAH / Amfizem Zeminli SLT: Göğüsteki nativ akciğer yüksek kompliyanslı ve ekspiratuar akım kısıtlıdır; pozitif basınçla aşırı şişerek oto-PEEP oluşturur, mediasteni nakilli akciğere doğru iter ve hem oksijenasyonu hem venöz dönüşü çökertir. Çözüm: Düşük VT (6 mL/kg PBW), düşük SS (8–12/dk), uzun ekspiryum (I:E 1:3–1:4), düşük PEEP, N₂O yasağı; dirençli şiftte nakilli akciğeri üste alacak lateral pozisyon veya FOB kılavuzluğunda bağımsız çift akciğer ventilasyonu.',
        'İPF / İLD Zeminli SLT: Göğüsteki nativ akciğer çok sert (düşük kompliyans) ve yüksek pulmoner vasküler dirençlidir. Hem tidal volümün hem pulmoner kan akımının >%70–80’i tek nakilli akciğere yönlenir. Standart 8 mL/kg VT aslında tek akciğere 12–14 mL/kg vermek anlamına gelir ve hızla volütravma/ödem yapar! Çözüm: Sıkı düşük VT (5–6 mL/kg PBW), Pplato < 28 cmH₂O ve sıfıra yakın sıvı dengesi.',
        'Klinik İpucu: Pre-op mutlaka hangi tarafın nakilli, hangi tarafın nativ olduğunu anestezi formunun üstüne büyük harflerle yaz; lateral pozisyon gerektiren cerrahilerde nakilli akciğerin altta kalması (perfüzyon/ödem artışı) veya nativ amfizematöz akciğerin baskısı oksijenasyonu hızla bozabilir.',
      ],
    },
    {
      id: 'buffalo-chest-anastomosis',
      title: '“Buffalo Chest”, Santral Kateter ve Bronşiyal Anastomoz Koruması',
      badge: 'Anatomik Tuzak',
      tone: 'amber',
      items: [
        '“Buffalo Chest” Fenomeni: Bilateral sıralı akciğer naklinde (BLT) sıklıkla uygulanan clamshell insizyonu sonrası iki plevral kavite anterior mediastende birleşik kalabilir. Tek taraflı bir subklavyen ponksiyonu, üst batın/diyafram girişimi veya barotravma dakikalar içinde BİLATERAL tansiyon pnömotoraksa dönüşebilir.',
        'Santral Venöz Erişim Kuralı: Kör subklavyen girişimden kaçınılır; santral kateter kesinlikle gerekiyorsa ultrason eşliğinde internal juguler (veya femoral) ven seçilir. Şüpheli ani hipotansiyon + yüksek Ppeak durumunda tek değil her iki hemitoraks akciğer USG ile değerlendirilmelidir.',
        'Bronşiyal Anastomoz & Stent Güvenliği: Çift akciğer naklinde her iki ana bronşta, kalp-akciğer naklinde distal trakeada anastomoz bulunur. Bronşiyal arter beslenmesi olmadığından iskemi/stenoz riski yüksektir; pre-op bronşiyal stent varlığı sorulmalı, entübasyonda ETT kafı vokal kordların hemen altında tutulmalı ve kör derin aspirasyondan kaçınılmalıdır.',
      ],
    },
    {
      id: 'abdominal-emergency-immunosuppression',
      title: 'Acil Batın Cerrahisi, İmmünosupresif IV Dönüşüm ve Kan Ürünü Kuralları',
      badge: 'Sık Klinik Senaryo',
      tone: 'teal',
      items: [
        'Acil Batın Cerrahisi (#1 Non-Transplant Cerrahi!): Akciğer nakli sonrası en sık nakil dışı aciller divertikülit/perforasyon, kolesistit, bağırsak iskemisi, psödo-obstrüksiyon (Ogilvie) ve Nissen fundoplikasyonudur. Kronik steroid ve immünosupresyon peritonit bulgularını (defans, ateş, lökositoz) maskelediğinden hastalar sıklıkla geç ve septik başvurur — acil batın mortalitesi normal popülasyonun çok üzerindedir!',
        'Oral Alım Kesildiğinde İmmünosupresyon: Takrolimus veya Siklosporin kesinlikle atlanmaz. İleus/bağırsak cerrahisinde nakil ekibiyle koordineli olarak sublingual Takrolimus (~oral dozun 1/2’si) veya sürekli IV infüzyon (~oral dozun 1/3–1/5’i; Siklosporin IV ~1/3’ü) başlanır ve günlük vadi düzeyleri izlenir.',
        'Transfüzyon Güvenliği: Tüm hücresel kan ürünleri (eritrosit, trombosit) mutlaka lökositten arındırılmış (lökofiltreli) ve CMV-negatif/CMV-güvenli olmalıdır; gereksiz transfüzyon hem HLA allosensitizasyon (rejeksiyon!) riskini hem de TACO/allogreft pulmoner ödemi riskini artırır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut Allogreft Pulmoner Ödemi / Ani Hipoksemi & “Buffalo Chest” Pnömotoraks Krizi',
    subtitle: 'Akciğer nakilli hastada ani SpO₂ düşüşü, Ppeak/Pplato yükselmesi, pembe köpüklü sekresyon veya hemodinamik kollaps',
    triggers: [
      'Aşırı kristaloid/kan ürünü yüklenmesi (bozulmuş lenfatik drenaj → akut allogreft ödemi)',
      'BLT’de santral kateter, laparoskopi veya barotravma sonrası tek veya bilateral ("buffalo chest") tansiyon pnömotoraks',
      'KOAH zeminli SLT’de oto-PEEP / nativ akciğer hiperinflasyonu ve mediastinal şift',
      'Bronşiyal anastomoz stenozu/stent migrasyonu, mukus tıkacı (öksürük refleksi yok!) veya sessiz aspirasyon',
    ],
    recognition: [
      'Ani SpO₂ düşüşü, artmış O₂ ihtiyacı ve yükselen tepe/plato hava yolu basınçları',
      'ETT içinden seröz/pembe köpüklü sıvı gelmesi ve bazallerde yeni raller / akciğer USG’de yaygın B-çizgileri (allogreft ödemi)',
      'Unilateral veya bilateral solunum sesi kaybı, ani hipotansiyon, boyun ven dolgunluğu ve akciğer USG’de lung sliding kaybı (buffalo chest bilateral pnömotoraks!)',
      'Ekspiratuar akımın sıfıra dönmemesi ve insuflasyon/ventilasyon kesilince tansiyonun hızla toparlanması (KOAH-SLT oto-PEEP!)',
    ],
    immediateSteps: [
      'FiO₂ %100 yap, cerrahiyi (özellikle laparoskopik pnömoperitonyumu!) derhal durdur ve yardım çağır.',
      'Hava yolu ve tüpü saniyeler içinde kontrol et: ETT derinliği (anastomoza/ana bronşa kaçmış mı?), devre tıkanıklığı ve mukus tıkacı açısından nazik aspirasyon; şüphede erken FOB ile bronş anastomozu ve stent açıklığını doğrudan gör!',
      'KOAH-SLT’de ani hemodinamik kollaps varsa 10–15 sn devreyi ayırarak (apne testi) oto-PEEP’i boşalt; sonra düşük SS (8–10/dk) ve uzun ekspiryumla (I:E 1:4) devam et.',
      'Bilateral akciğer USG ile pnömotoraksı hemen tara: "Buffalo chest" nedeniyle bir tarafta pnömotoraks varsa karşı hemitoraksı da kontrol et; tansiyon pnömotoraksta acil iğne dekompresyonu ve göğüs tüpü (gerekirse bilateral!) uygula.',
      'Allogreft pulmoner ödemi (B-çizgileri, köpüklü sekresyon, pozitif sıvı dengesi) saptanırsa tüm idame sıvıları kes, IV Furosemid (20–40 mg, gerekirse tekrarla) ver, başı 30–45° yükselt, PEEP’i (5–10 cmH₂O) hemodinami izin verdikçe titre et ve MAP’ı Noradrenalin ile destekle.',
      'AKG al (K⁺, pH, PaO₂/FiO₂), ekokardiyografi ile RV yüklenmesi/tamponadı dışla ve hastayı YBÜ’ye nakil ekibiyle koordineli transfer et.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=tension-pneumothorax',
    portalEmergencyLabel: 'Tansiyon Pnömotoraks Acil Protokolüne Git',
  },
  quickChecklist: [
    'Nakil merkeziyle görüşüldü; nakil tipi (SLT sağ/sol, BLT, HLT), primer hastalık, bazal FEV₁ (≥ %10 düşüş yok!) ve bronşiyal stent durumu doğrulandı.',
    'Ameliyat sabahı CNI (Takrolimus/Siklosporin) ve diğer immünosupresifler verildi; NPO uzayacaksa IV/SL dönüşüm şeması ve CNI vadi düzeyi takibi planlandı.',
    'Kronik steroid kullanan hasta için cerrahi büyüklüğüne uygun HPA stres dozu Hidrokortizon ve IV PPI (gastroparezi/GERD) hazırlandı.',
    'NSAİİ’ler, aminoglikozidler ve N₂O kesinlikle yasaklandı; mTOR inhibitörü (Sirolimus/Everolimus) varsa yara iyileşme riski cerrah ve nakil ekibiyle konuşuldu.',
    'Uygun vakada rejyonal/nöraksiyel anestezi 1. seçenek olarak değerlendirildi; genel anestezide ETT kafı anastomoz PROKSİMALİNDE (FOB hazır!) ve maksimum bariyer asepsi planlandı.',
    'Sıvı kısıtlaması (net sıfıra yakın dengeli kristaloid) + erken Noradrenalin/Fenilefrin + santral erişim gerekirse yalnızca USG eşliğinde IJV ("buffalo chest" koruması!) planlandı.',
    'CNI kaynaklı NMB uzamasına karşı kantitatif TOF + Roküronyum + Sugammadeks hazırlandı (HLT’de Atropin/Neostigmin etkisiz/riskli → direkt ajanlar hazır!).',
    'Kan bankasından lökositten arındırılmış / CMV-güvenli ürün teyit edildi; erken ekstübasyon, NSAİİ’siz multimodal analjezi ve göğüs fizyoterapisi planlandı.',
  ],
  contextualLinks: [
    {
      label: 'Kalp Nakli Sonrası Hasta — Non-Kardiyak Cerrahi (HLT Denerve Kalp & İmmünosupresyon Kardeşi)',
      href: '#arac=comorbidities&sub=post-heart-transplant',
      badge: 'Kardiyovasküler · Nakil',
    },
    {
      label: 'Bronşiyolitis Obliterans — CLAD / BOS (ORPHA:1303 · Kronik Allogreft Disfonksiyonu)',
      href: '#arac=comorbidities&sub=bronchiolitis-obliterans',
      badge: 'Öksüz · Solunum',
    },
    {
      label: 'Akciğer Ödemi (Lenfatik Drenaj Kaybı & Allogreft Ödemi Yönetimi)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Solunum',
    },
    {
      label: 'Pnömotoraks (“Buffalo Chest” Bilateral Risk & Dekompresyon)',
      href: '#arac=comorbidities&sub=pneumothorax',
      badge: 'Solunum',
    },
    {
      label: 'KOAH (KOAH Zeminli SLT’de Oto-PEEP & Hiperinflasyon Mekaniği)',
      href: '#arac=comorbidities&sub=copd',
      badge: 'Solunum',
    },
    {
      label: 'İnterstisyel Akciğer Hastalığı — İLD / İPF (İPF Zeminli SLT Mekaniği)',
      href: '#arac=comorbidities&sub=interstitial-lung-disease',
      badge: 'Solunum',
    },
    {
      label: 'Kistik Fibrozis (Kolonize Patojenler & Profilaksi)',
      href: '#arac=comorbidities&sub=cystic-fibrosis',
      badge: 'Öksüz · Solunum',
    },
    {
      label: 'Pulmoner Hipertansiyon (RV Fonksiyonu & PVR Koruma)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Tansiyon Pnömotoraks — Acil Protokol',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil Kriz',
    },
    {
      label: 'Adrenal Kriz — Acil Protokol (Kronik Steroid / HPA Stres Dozu)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Pulmoner Aspirasyon — Acil Protokol (Gastroparezi & Denerve Akciğer)',
      href: '#arac=emergencies&sub=aspiration',
      badge: 'Acil Kriz',
    },
    {
      label: 'Preoperatif Pulmoner Risk & SFT Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-op Modül',
    },
    {
      label: 'Hidrokortizon (HPA Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Norepinefrin (Sıvı Kısıtlamasında MAP & HLT Direkt Destek)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid (Akut Allogreft Pulmoner Ödemi)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
    {
      label: 'Roküronyum & Sugammadeks (CNI NMB Uzaması / Tam Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.). Philadelphia: Elsevier; 2022. Chapter: Anesthesia for Patients After Solid Organ Transplantation (Lung & Heart-Lung Recipients).',
      type: 'textbook',
      note: 'Denerve akciğer fizyolojisi, SLT/BLT/HLT mekaniği, lenfatik drenaj kaybı, bronşiyal anastomoz korunması ve immünosupresif ilaç etkileşimleri.',
    },
    {
      citation:
        'Gropper MA, Cohen NH, Eriksson LI, Fleisher LA, Leslie K, Wiener-Kronish JP. Miller’s Anesthesia (9th/10th Ed.). Philadelphia: Elsevier. Anesthesia for Thoracic Surgery & Perioperative Care of the Solid Organ Transplant Recipient.',
      type: 'textbook',
      note: 'Tek akciğer naklinde KOAH vs İPF kompliyans çatışması, "buffalo chest" bilateral pnömotoraks riski ve HPA stres dozu yönetimi.',
    },
    {
      citation:
        'Slinger P (Ed.). Principles and Practice of Anesthesia for Thoracic Surgery (2nd Ed.). Springer; 2019. Chapter: Anesthesia for the Post–Lung Transplant Patient.',
      type: 'textbook',
      note: 'FOB kılavuzluğunda hava yolu yönetimi, bronşiyal stent güvenliği, sıvı kısıtlaması ve acil batın cerrahisinde yüksek mortalite analizi.',
    },
    {
      citation:
        'Verleden GM, Glanville AR, Lease ED, et al. Chronic lung allograft dysfunction: Definition, diagnostic criteria, and approaches to treatment — ISHLT Consensus Report. J Heart Lung Transplant. 2019;38(5):493-503.',
      type: 'guideline',
      note: 'Bazal FEV₁ takibi, akut rejeksiyon/CLAD (BOS & RAS) ayrımı ve preoperatif fonksiyon düşüşü (≥ %10) değerlendirme eşiği.',
    },
    {
      citation:
        'Feltracco P, Falasco G, Barbieri S, et al. Anesthetic considerations for nontransplant procedures in lung transplant patients. J Clin Anesth. 2011;23(6):508-516 & Seo M, et al. Perioperative management of lung transplant recipients undergoing non-transplant surgery. BJA Education. 2021.',
      type: 'guideline',
      note: 'Non-transplant cerrahilerde rejyonal anestezi önceliği, gastroparezi/GERD aspirasyon profilaksisi, CNI nefrotoksisitesi ve mTOR yara iyileşme riski.',
    },
  ],
};
