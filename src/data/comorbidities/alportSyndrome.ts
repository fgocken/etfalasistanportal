import { ComorbidityDefinition } from '../../types/comorbidities';

export const alportSyndrome: ComorbidityDefinition = {
  id: 'alport-syndrome',
  name: 'Alport Sendromu — Herediter Nefrit (ORPHA:63 · Ototoksisite Yasağı, Lentikonus, Leiomyomatozis & Post-Nakil Anti-GBM)',
  englishName: 'Alport Syndrome (Hereditary Nephritis)',
  shortCode: 'Alport · Herediter Nefrit',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:63',
  aliases: [
    'Alport Syndrome',
    'Alport Sendromu',
    'Hereditary Nephritis',
    'Herediter Nefrit',
    'Kalıtsal Nefrit',
    'COL4A5',
    'COL4A3',
    'COL4A4',
    'Tip IV Kollajen',
    'Anterior Lentikonus',
    'Sensorinöral İşitme Kaybı',
    'Özofageal Leiomyomatozis',
    'İnce Bazal Membran Hastalığı',
    'ORPHA:63',
    'Post-Transplant Anti-GBM',
  ],
  tags: [
    {
      label: 'ORPHA:63 · Ototoksik İlaçlar MUTLAK YASAK! (Yüksek Doz/Hızlı IV Furosemid · Aminoglikozid · Vankomisin · Sisplatin)',
      tone: 'rose',
    },
    {
      label: 'İşitme Cihazını İndüksiyona Dek Kulakta Tut! · Anterior Lentikonus (Göz Cerrahisinde GİB & Göz Koruması!)',
      tone: 'amber',
    },
    {
      label: 'Nadir COL4A5/COL4A6: Özofageal & Trakeobronşiyal Leiomyomatozis (Disfaji / RSI · Hava Yolu Basısı!)',
      tone: 'indigo',
    },
    {
      label: 'İlerleyici KBH/SDBY İlaç Kuralları · Böbrek Nakli Sonrası %2–5 De Novo Anti-GBM Nefriti (Goodpasture Benzeri!)',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia / Orphanet ORPHA:63 · KDIGO · Savige 2022 · Stoelting’s 8e',
  summary:
    'Tip IV kollajen genlerindeki (COL4A5 [%80 X’e bağlı], COL4A3, COL4A4) mutasyonlarla glomerüler, koklear ve oküler bazal membranların bozulduğu Alport sendromu (ORPHA:63); ilerleyici KBH/SDBY, bilateral sensorinöral işitme kaybı, anterior lentikonus ve nadir X’e bağlı olgularda özofageal/trakeobronşiyal leiomyomatozis ile seyreder. Anestezi güvenliği; kalıcı sağırlığı önlemek için ototoksik ilaçların (yüksek doz/hızlı IV Furosemid, aminoglikozid, vankomisin) mutlak yasağına, işitme cihazının indüksiyona dek korunmasına, KBH/SDBY organ-bağımsız ajan seçimine, disfaji/leiomyomatozis taramasına ve böbrek nakli sonrası nadir post-transplant Anti-GBM nefriti farkındalığına dayanır.',
  redFlagBanner: {
    title: 'Alport Sendromunda (ORPHA:63) 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Ototoksik ilaçların mutlak yasağı (kalıcı sağırlık riski!): Koklear bazal membran (stria vascularis) zaten Tip IV kollajen defektiyle kırılgan olduğundan hızlı/yüksek doz IV Furosemid (kıvrım diüretiği), aminoglikozidler (gentamisin/amikasin), vankomisin, sisplatin ve salisilatlar mevcut sensorinöral işitme kaybını geri dönüşsüz tam sağırlığa ilerletebilir — bu ajanlardan KESİNLİKLE kaçın! 2) İşitme cihazı ve perioperatif iletişim koruması: Bilateral sensorinöral işitme kaybı (%60–80) nedeniyle hastanın işitme cihazını indüksiyona kadar kulakta tut, uyanma/PACU’da ilk iş olarak geri tak ve ameliyat sırasında maskeli ekip üyelerinin sesli komutlarının duyulmayabileceğini unutma (anksiyete/deliryum koruması!). 3) Göz anomalileri (anterior lentikonus) ve GİB kontrolü: Erken katarakt/anterior lentikonus nedeniyle göz cerrahisine sık gelirler — açık/kapalı göz cerrahisinde öksürme, ıkınma ve göz içi basınç (GİB) sıçramasından kaçın; genel anestezide göz kapaklarını nazikçe kapatıp korneayı koru. 4) Nadir COL4A5/COL4A6 özofageal ve trakeobronşiyal leiomyomatozis taraması: Özellikle çocuk/genç erişkinde disfaji, regürjitasyon, stridor veya tekrarlayan pnömoni öyküsü varsa alt özofagus ve trakeobronşiyal duvarda diffüz leiomyomatozis bulunabilir → dolu mide/aspirasyon koruması (modifiye RSI!) ve trakeal bası/zor hava yolu açısından görüntüleme/FOB hazırlığı şarttır! 5) İlerleyici KBH/SDBY kuralları ve post-transplant Anti-GBM nefriti: eGFR’ye göre NSAİİ/HES/Morfin/Meperidin/LMWH (< 30) yasağı, Remifentanil/Fentanil + Sisatrakuryum seçimi ve AV fistül koruması uygulanır; ayrıca Alport hastaları böbrek nakli sonrası %2–5 oranında (normal greftteki sağlam α5 zincirine karşı!) ağır de novo Anti-GBM nefriti geliştirebilir — nakil sonrası ani kreatinin artışında derhal akla gelmelidir.',
  },
  cockpitHighlights: [
    {
      label: 'ORPHA:63 · Ototoksisite',
      value: 'Furosemid / Aminoglikozid ✕!',
      detail: 'Kırılgan koklea! Yüksek doz/hızlı IV Furosemid, aminoglikozid, vankomisin & sisplatin → kalıcı tam sağırlık!',
      tone: 'rose',
    },
    {
      label: 'İşitme & Göz Koruması',
      value: 'Cihazı Takılı Tut · Lentikonus',
      detail: 'İşitme cihazını indüksiyona dek koru, PACU’da hemen tak! Göz cerrahisinde GİB piki & öksürük ✕!',
      tone: 'amber',
    },
    {
      label: 'Leiomyomatozis & MYH9',
      value: 'Disfaji (RSI) · Trombosit Bak!',
      detail: 'Nadir özofageal/trakeal leiomyomatozis (aspirasyon/stridor!) · Makrotrombositopeni (MYH9/Epstein-Fechtner) ayır!',
      tone: 'indigo',
    },
    {
      label: 'KBH / SDBY & Nakil',
      value: 'Organ-Bağımsız · Anti-GBM %2–5',
      detail: 'Remifentanil · Sisatrakuryum · NSAİİ ✕ · AVF koru · Nakil sonrası %2–5 de novo Anti-GBM nefriti riski!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Tip IV Kollajen α3/α4/α5 Defekti (Böbrek · Koklea · Göz): Alport sendromu (ORPHA:63) glomerüler bazal membran (GBM), iç kulak kokleası (stria vascularis) ve göz merceği ön kapsülü/retinada bulunan Tip IV kollajen ağının (α3-α4-α5 heterotrimeri) genetik kusurudur (~%80 X’e bağlı COL4A5; ~%15 otozomal resesif, ~%5 otozomal dominant COL4A3/COL4A4). İlerleyici GBM bölünmesi ve sklerozu mikroskopik hematüriyle başlayıp genç erişkinlikte proteinüri, hipertansiyon ve SDBY’ye ilerler.',
    'Koklear Kırılganlık & Ototoksik İlaç Hassasiyeti: İç kulakta Tip IV kollajen eksikliği yüksek frekanslardan başlayan ilerleyici bilateral sensorinöral işitme kaybı yapar. Bu zemin üzerine eklenen ototoksik ajanlar (özellikle hızlı/yüksek doz IV Furosemid, aminoglikozidler, vankomisin, sisplatin ve yüksek doz salisilat) kalan işitme rezervini geri dönüşsüz biçimde yok eder.',
    'Oküler Anomaliler, Leiomyomatozis & Makrotrombositopeni Ayırıcı Tanısı: Anterior lentikonus (lens kapsülünün konik öne çıkıntısı), perimaküler beneklenme ve tekrarlayan korneal erozyonlar nedeniyle oftalmik cerrahi sıktır. COL4A5 ve komşu COL4A6 delesyonu taşıyan nadir alt grupta diffüz özofageal ve trakeobronşiyal leiomyomatozis gelişerek disfaji, regürjitasyon/aspirasyon, dispne ve stridora yol açar. Ayrıca klinik olarak Alport’a çok benzeyen ancak dev trombosit ve kanama eğilimiyle giden MYH9 ilişkili makrotrombositopeni sendromları (Epstein/Fechtner) nöroaksiyel blok öncesi mutlaka tam kan sayımı ve periferik yaymayla ayrılmalıdır.',
    'Böbrek Nakli & Post-Transplant De Novo Anti-GBM Hastalığı: Alport hastaları böbrek nakli için çok iyi adaylardır; ancak nakledilen normal böbrekteki sağlam Tip IV kollajen α3/α5 zinciri, Alport alıcısının bağışıklık sistemi tarafından yabancı antijen olarak tanınabilir ve nakil sonrası %2–5 oranında hızla greft kaybına yol açan de novo Anti-GBM glomerülonefriti (Goodpasture benzeri tablo!) gelişebilir.',
  ],
  severityClassification: {
    title: 'Alport Sendromu (ORPHA:63) Klinik Evreleri ve Perioperatif Karar Matrisi',
    rows: [
      {
        stage: 'Evre 1 — Erken / Korunmuş Böbrek Fonksiyonu (Hematüri · eGFR ≥ 60)',
        criteria:
          'Mikroskopik hematüri, hafif proteinüri, normal/hafif azalmış GFR; erken işitme veya göz bulgusu başlayabilir.',
        anestheticImplication:
          'İLERLENEBİLİR (OTOTOKSİK & NEFROTOKSİK YASAK!). NSAİİ, HES, aminoglikozid ve yüksek doz Furosemidden kaçın; işitme cihazı ve göz korumasını sağla.',
      },
      {
        stage: 'Evre 2 — İleri KBH / Hipertansiyon / SDBY & Diyaliz (eGFR < 30–45 veya G5D)',
        criteria:
          'Belirgin GFR kaybı, anemi, hipertansiyon, AV fistül/diyaliz, orta-ileri sensorinöral işitme kaybı ve lentikonus.',
        anestheticImplication:
          'KBH/SDBY + OTOTOKSİSİTE KORUMASI! AVF koruması, HD’den 12–24 sa penceresi, Remifentanil/Fentanil + Sisatrakuryum, ototoksik/NSAİİ/Morfin ✕.',
      },
      {
        stage: 'Evre 3 — Leiomyomatozis Fenotipi (COL4A5/COL4A6) veya Eşlik Eden Trombositopeni Şüphesi',
        criteria:
          'Disfaji, regürjitasyon, stridor, wheezing, trakeal bası VEYA dev trombosit/kanama öyküsü (MYH9 ayırıcı tanısı).',
        anestheticImplication:
          'ZOR HAVA YOLU & ASPİRASYON / HEMOSTAZ PROTOKOLÜ! Preop toraks BT/endoskopi değerlendirmesi, modifiye RSI, FOB hazırlığı; trombosit/kanama doğrulanmadan nöroaksiyel ✕!',
      },
      {
        stage: 'Evre 4 — Böbrek Nakli Sonrası Alport Hastası (Post-Transplant Anti-GBM Uyanıklığı)',
        criteria:
          'Fonksiyonel iliyak greft + CNI/steroid immünosupresyonu (nakil sonrası ilk 1 yılda %2–5 de novo Anti-GBM riski).',
        anestheticImplication:
          'RENAL TRANSPLANT PROTOKOLÜ! CNI devam, HPA stres steroidi, OAB ≥ 70–75, NSAİİ/ototoksik ✕; ani SCr artışı/hematüride Anti-GBM nefritini dışla!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Ototoksik İlaçları Mutlaka Yasakla (Yüksek Doz/Hızlı IV Furosemid, Aminoglikozid, Vankomisin, Sisplatin)',
      content:
        'Alport sendromunda koklear bazal membran genetik olarak hasarlıdır; tek bir yüksek doz hızlı IV Furosemid bolusu veya aminoglikozid/vankomisin kürü kalan işitmeyi geri dönüşsüz tam sağırlığa çevirebilir. Diüretik mutlak gerekirse en düşük yavaş infüzyon dozunda veya alternatif yöntemle, antibiyotik profilaksisinde ise Sefazolin gibi non-ototoksik ajanlar seçilir.',
    },
    {
      number: 2,
      title: 'İşitme Cihazını İndüksiyona Dek Kulakta Tut & Göz/Lentikonus Koruması Sağla',
      content:
        'İleri sensorinöral işitme kaybı olan hasta ameliyathaneye işitme cihazsız alınırsa yoğun anksiyete, hipertansif yanıt ve PACU’da ajitasyon/deliryum gelişir — cihazı indüksiyon anına dek kulakta tut (yalnız elektrocerrahi/koter ve sıvı temasından koruyarak güvenli kutuya al) ve ekstübasyon sonrası derhal geri tak! Anterior lentikonus ve tekrarlayan korneal erozyon riskine karşı göz kapaklarını nazikçe kapat/yağla; oftalmik cerrahide GİB artışını (öksürük, Süksinilkolin, hiperkapni) önle.',
    },
    {
      number: 3,
      title: 'Disfaji / Stridor Varsa Özofageal-Trakeal Leiomyomatozis ve MYH9 Trombositopenisini Tara',
      content:
        'COL4A5/COL4A6 delesyonuna bağlı özofageal leiomyomatoziste disfaji ve gıda retansiyonu ciddi aspirasyon riski doğurur (modifiye RSI!); trakeobronşiyal leiomyomatozis ise ekstrensek/intrensek hava yolu darlığı yapabilir (preop görüntüleme + FOB/küçük ETT hazır!). Nöroaksiyel blok planlanıyorsa MYH9 ilişkili makrotrombositopeniyi (dev trombositler otoanalizörde yanlış düşük/normal sayılabilir!) dışlamak için periferik yayma ve kanama öyküsü kontrol edilir.',
    },
    {
      number: 4,
      title: 'eGFR’ye Göre Organ-Bağımsız KBH / SDBY & Nakil Farmakolojisini Uygula',
      content:
        'NSAİİ’ler ve HES kolloidleri tüm Alport evrelerinde kesinlikle yasaktır. İleri KBH/SDBY’de AV fistül kolunu koru, HD’den 12–24 sa sonra ameliyat planla, Remifentanil/Fentanil (Morfin/Meperidin ✕) + Sisatrakuryum/Atrakuryum (Hofmann) + Parasetamol seç ve kantitatif TOF ≥ 0,95 doğrula. Nakil sonrası Alport hastasında ani kreatinin yükselişi veya hematüri gelişirse nadir fakat yıkıcı de novo Anti-GBM nefriti (Goodpasture benzeri) açısından nakil merkezi bilgilendirilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Renal & Greft Perfüzyonu (OAB)',
      direction: 'stable',
      target: 'OAB ≥ 65–75 mmHg (Nakilli Alport’ta ≥ 70–75 · Hipotansiyon ✕)',
      rationale:
        'Hipotansiyon hızla ilerleyici GBM hasarını, AV fistül trombozunu veya nakil greft ABH’sini tetikler.',
    },
    {
      parameter: 'Göz İçi Basınç (GİB — Anterior Lentikonus / Göz Cerrahisi)',
      direction: 'stable',
      target: 'Öksürük / Ikınma / Hiperkapni ✕ · Derin İmmobilite & Yumuşak Ekstübasyon',
      rationale:
        'Ön lens kapsülü ince ve kırılgan olduğundan GİB sıçraması göz içi cerrahi komplikasyon riskini artırır.',
    },
    {
      parameter: 'Sıvı & Elektrolit Dengesi (eGFR’ye Göre)',
      direction: 'avoid_swing',
      target: 'Dengeli Kristaloid (SDBY’de Sıkı Kısıtlı) · K⁺ ≤ 5,0–5,5',
      rationale:
        'Anürik hastada fazla sıvı akciğer ödemi, yüksek doz IV Furosemid zorunluluğu ise ototoksisite yaratır!',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Ototoksik İlaçlar (Yüksek Doz/Hızlı IV Furosemid, Aminoglikozidler, Vankomisin, Sisplatin, Salisilatlar)',
        detail:
          'Tip IV kollajen defektli kırılgan kokleada geri dönüşsüz tam sensorinöral sağırlık tetikler.',
        alternative: 'Non-ototoksik antibiyotikler (Sefazolin/β-laktamlar); volüm yükünde sıvı kısıtlaması veya diyaliz/ultrafiltrasyon.',
      },
      {
        agent: 'NSAİİ’ler, HES Kolloidleri, Morfin, Meperidin ve eGFR < 30’da LMWH',
        detail:
          'Rezidüel böbrek fonksiyonunu hızla bozar veya aktif metabolit birikimiyle apne/nöbet/kanama yapar.',
        alternative: 'Parasetamol, Remifentanil/Fentanil, Sisatrakuryum/Atrakuryum ve eGFR < 30’da UFH.',
      },
      {
        agent: 'AV Fistül Koluna Girişim / NIBP & Açık Göz / Hiperkalemide Süksinilkolin',
        detail:
          'AV fistül trombozuna, oftalmik cerrahide GİB artışına ve SDBY hiperkalemisinde arreste yol açar.',
        alternative: 'Kontralateral damar erişimi ve Roküronyum/Sisatrakuryum.',
      },
    ],
    caution: [
      {
        agent: 'Nöroaksiyel Blokaj (İleri Üremi veya MYH9 Makrotrombositopeni Şüphesinde)',
        detail:
          'Üremik trombosit disfonksiyonu, son HD heparini veya nadir MYH9 dev trombosit sendromu kanama riski yaratır.',
        alternative: 'Tam kan sayımı + periferik yayma, aPTT/INR ve kanama öyküsü doğrulanmadan nöroaksiyel yapma.',
      },
      {
        agent: 'Sugammadeks (eGFR < 30) & ACEi / ARB (Antiproteinürik Tedavi)',
        detail:
          'Alport’ta ACEi/ARB proteinüriyi azaltmak için standart kullanılır ancak majör cerrahide hipotansiyonu derinleştirebilir; Sugammadeks kompleksi CrCl < 30’da yüksek-akımlı HD ile atılır.',
        alternative: 'ACEi/ARB’yi majör cerrahi sabahı değerlendirerek kes; idamede Sisatrakuryum + kantitatif TOF ≥ 0,95.',
      },
    ],
    preferred: [
      {
        agent: 'Remifentanil / Fentanil + Sisatrakuryum / Atrakuryum + Parasetamol',
        detail:
          'Hem ototoksik değildir hem de böbrek fonksiyonundan tamamen bağımsız güvenli derlenme sağlar.',
      },
      {
        agent: 'Sefazolin (Perioperatif Profilaksi) & Dengeli Tamponlu Kristaloidler',
        detail:
          'Non-ototoksik, non-nefrotoksik güvenli cerrahi profilaksi ve sıvı dengesi sunar (böbrek fonksiyonuna göre aralık ayarlanır).',
      },
      {
        agent: 'Periferik Sinir Blokları / Topikal-Peribulber Göz Anestezisi (Uygun Koagülasyonda)',
        detail:
          'İşitme cihazının takılı kalmasına izin verir, genel anestezi/GİB ve KBH risklerini en aza indirir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'ACEi / ARB (Ramipril, Losartan — Alport Standart Böbrek Koruması)',
        action: 'individualize',
        actionLabel: 'Majör Cerrahide Sabah Kes · Post-Op Stabil Olunca Hemen Başla',
        timing: 'Majör cerrahiden 24 sa önce (indüksiyon hipotansiyonu koruması), böbrek stabilse erken yeniden başla',
        rationale:
          'Alport’ta SDBY’yi yıllarca geciktiren temel tedavidir ancak indüksiyonda vazopleji yapabilir.',
      },
      {
        drugClass: 'Nakil İmmünosupresifleri (Takrolimus, MMF, Prednizolon — Nakilli Alport’ta)',
        action: 'continue',
        actionLabel: 'Kesintisiz Devam + Kronik Steroidde HPA Stres Dozu',
        timing: 'Ameliyat sabahı alınır; kronik steroidde indüksiyonda IV Hidrokortizon 50–100 mg',
        rationale:
          'Greft rejeksiyonunu ve adrenal krizi önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Dekompanse SDBY (K⁺ > 5,5, Akciğer Ödemi, Kaçırılmış HD), Araştırılmamış Disfaji/Stridor (Leiomyomatozis) veya Nakil Sonrası Ani SCr Artışı (De Novo Anti-GBM Şüphesi)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce Optimize Et / Değerlendir',
      detail:
        'Diyaliz/K⁺ optimizasyonu, leiomyomatozis hava yolu görüntülemesi veya post-transplant Anti-GBM dışlaması yapılmadan elektif cerrahiye alınmaz.',
    },
    {
      condition: 'Stabil Alport Sendromu (eGFR / HD Penceresi Stabil · Ototoksik Plan Dışlanmış · İşitme/Göz Korunmuş)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Ototoksik & NSAİİ ✕ · Organ-Bağımsız Ajanlar)',
      detail:
        'Ototoksik ve nefrotoksik ilaçlardan kaçınılarak güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        '4 Sistemli Alport Taraması: (1) Böbrek durumu (eGFR, proteinüri, HD/AVF veya böbrek nakli/Anti-GBM öyküsü), (2) İşitme düzeyi ve işitme cihazı kullanımı, (3) Göz bulguları (lentikonus, korneal erozyon, görme kaybı), (4) Disfaji, regürjitasyon veya stridor (nadir özofageal/trakeal leiomyomatozis!) ve kanama eğilimi (MYH9 ayırıcı tanısı!).',
      ],
      diagnosticsAndLabs: [
        'Güncel Panel: Kreatinin/eGFR, BUN, K⁺, Na⁺, HCO₃⁻, Ca²⁺, Mg²⁺, tam kan sayımı (anemi ve makrotrombositopeni dışlama!), koagülasyon, 12-derivasyon EKG; disfaji/stridor varsa toraks grafisi/BT; ileri KBH/SDBY’de HD sonrası K⁺ ve TTE.',
      ],
      optimizationAndConsults: [
        'İlaç & İletişim Planı: Dosyaya "OTOTOKSİK İLAÇ YASAK (Furosemid/Aminoglikozid/Vankomisin)" uyarısı işlenir; işitme cihazının indüksiyona dek kulakta kalması ve uyanmada hemen takılması ekipçe planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Rejyonal veya Organ-Bağımsız Genel Anestezi: Göz ve ekstremite cerrahisinde uygun koagülasyonla rejyonal/topikal bloklar (işitme cihazı takılı iletişim!) avantajlıdır. Genel anestezide Remifentanil/Fentanil + Sisatrakuryum/Atrakuryum + Sevofluran/Propofol seçilir.',
      ],
      monitoringAndAccess: [
        'AVF Koruması, Standart/Arteriyel İzlem & Kantitatif TOF: AV fistül kolundan kesinlikle IV/NIBP yapılmaz (Evre 4–5’te önkol veni & subklavyen ✕). İleri KBH/majör cerrahide arteriyel kateter ve kantitatif TOF monitörizasyonu şarttır.',
      ],
      airwayManagement: [
        'Leiomyomatozis & Göz Koruması: Disfaji/özofageal leiomyomatozis varsa modifiye RSI; trakeal bası şüphesinde videolaringoskopi/FOB ve küçük ETT hazır bulundurulur. Göz cerrahisinde GİB artışsız derin indüksiyon uygulanır; tüm genel anestezilerde kornea özenle korunur.',
      ],
      inductionAndMaintenance: [
        'Ototoksiksiz & Nefrotoksiksiz İdame: Profilakside Sefazolin (aminoglikozid/vankomisin ✕!), yüksek doz/hızlı Furosemid ✕, NSAİİ/HES ✕; OAB ≥ 65–75 mmHg korunur.',
      ],
      ventilationFluidPosition: [
        'Akıllı Sıvı & Pozisyon: eGFR’ye göre dengeli kristaloid (SDBY’de sıkı kısıtlı, böylece Furosemid ihtiyacı doğmaz!) ve normokapni sağlanır; AVF kolu ve gözler basıdan korunur.',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz Ekstübasyon & Hemen İşitme Cihazı: Kantitatif TOF ≥ 0,95 ve yumuşak öksürüksüz (GİB koruması!) ekstübasyon sonrası hasta uyanırken işitme cihazı derhal kulaklara yerleştirilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İletişim, Renal & Solunum İzlemi: PACU’da işitme cihazıyla sakin iletişim ajitasyonu önler; ileri KBH/SDBY veya nakil hastasında saatlik idrar, K⁺, kreatinin ve AVF thrill’i izlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ & Morfin/Meperidin Yasağı: Parasetamol, rejyonal bloklar ve titre Fentanil kullanılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Post-Transplant Anti-GBM Uyanıklığı: Böbrek nakli sonrası Alport hastasında açıklanamayan hematüri veya kreatinin artışı gelişirse derhal Anti-GBM antikoru ve nakil nefrologu değerlendirmesi istenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'alport-ototoxicity-and-rare-phenotypes',
      title: 'Alport Sendromuna Özgü 4 Ameliyathane İncisi (ORPHA:63)',
      badge: 'Öksüz Anestezi',
      tone: 'indigo',
      items: [
        '1. Mutlak Ototoksisite Koruması: Yüksek doz/hızlı IV Furosemid, aminoglikozid, vankomisin, sisplatin ve salisilatlar kırılgan kokleada kalıcı sağırlık yapar — volüm yükünü sıvı kısıtlaması/diyalizle önle!',
        '2. İşitme Cihazı & Göz (Anterior Lentikonus): İşitme cihazını indüksiyona dek kulakta tut, PACU’da ilk iş geri tak; göz cerrahisinde öksürme/GİB pikini engelle ve korneayı koru.',
        '3. COL4A5/COL4A6 Leiomyomatozis & MYH9 Ayırımı: Disfaji/stridor varsa özofageal/trakeal leiomyomatozis (modifiye RSI + FOB!) araştır; nöroaksiyel öncesi MYH9 makrotrombositopenisini periferik yaymayla dışla.',
        '4. Post-Transplant De Novo Anti-GBM (%2–5): Nakil böbreğindeki sağlam Tip IV kollajen α5 zincirine karşı gelişen Goodpasture benzeri nefrit riskini hatırla!',
      ],
    },
  ],
  quickChecklist: [
    'Dosyaya "OTOTOKSİK İLAÇ YASAK (Furosemid / Aminoglikozid / Vankomisin)" ve "NSAİİ / HES YASAK" uyarısı işlendi',
    'İşitme cihazının indüksiyona dek kulakta tutulması ve PACU’da hemen geri takılması planlandı',
    'Göz anomalileri (anterior lentikonus / GİB koruması), disfaji/stridor (leiomyomatozis → RSI/FOB!) ve trombosit/periferik yayma (MYH9!) değerlendirildi',
    'eGFR, K⁺, AV fistül kolu (varsa IV/NIBP ✕!) veya nakil greft/CNI/HPA stres steroidi durumu doğrulandı',
    'Organ-bağımsız ve non-ototoksik ajanlar (Remifentanil/Fentanil, Sisatrakuryum, Sefazolin, Parasetamol) ile kantitatif TOF ≥ 0,95 sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Goodpasture Sendromu — Anti-GBM (ORPHA:375 · Alport Nakil Sonrası %2–5 De Novo Risk!)',
      href: '#arac=comorbidities&sub=goodpasture-syndrome',
      badge: 'Öksüz',
    },
    {
      label: 'Kronik Böbrek Hastalığı (KBH) & SDBY / Diyaliz (AVF Koruma & HD Penceresi)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'Renal Transplantasyon (Alport Nakil Sonrası CNI · Greft & Anti-GBM İzlemi)',
      href: '#arac=comorbidities&sub=renal-transplant',
      badge: 'Renal',
    },
    {
      label: 'Glomerülonefrit & RPGN (İlerleyici Glomerüler Hastalık Yönetimi)',
      href: '#arac=comorbidities&sub=glomerulonephritis',
      badge: 'Renal',
    },
    {
      label: 'Furosemid Protokolü (Alport’ta Yüksek Doz / Hızlı IV Ototoksisite Yasağı!)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
    {
      label: 'Sefazolin Protokolü (Non-Ototoksik Güvenli Perioperatif Antibiyotik Profilaksisi)',
      href: '#tedavi=cefazolin',
      badge: 'İlaç',
    },
    {
      label: 'Remifentanil Protokolü (KBH/Alport’ta Organ-Bağımsız Güvenli Analjezi)',
      href: '#tedavi=remifentanil',
      badge: 'İlaç',
    },
    {
      label: 'İbuprofen / NSAİİ Protokolü (Alport’ta Kesin Nefrotoksik Kontrendikasyon)',
      href: '#tedavi=ibuprofen',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Savige J, Lipska-Zietkiewicz BS, Watson E, et al. Guidelines for Genetic Testing and Management of Alport Syndrome. Clin J Am Soc Nephrol. 2022;17(1):143–154 & Orphanet ORPHA:63.',
      type: 'orphan',
      note: 'COL4A3/4/5 genetiği, sensorinöral işitme kaybı, anterior lentikonus, özofageal/trakeobronşiyal leiomyomatozis ve post-transplant de novo Anti-GBM nefriti.',
    },
    {
      citation:
        'OrphanAnesthesia — Anaesthesia Recommendations for Patients Suffering from Alport Syndrome & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Hereditary Nephritis.',
      type: 'orphan',
      note: 'Ototoksik ilaçların (yüksek doz Furosemid, aminoglikozid, vankomisin) mutlak yasağı, işitme cihazı/göz koruması, KBH/SDBY farmakolojisi ve MYH9 makrotrombositopeni ayırıcı tanısı.',
    },
  ],
};
