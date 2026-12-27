import { ComorbidityDefinition } from '../../types/comorbidities';

export const acuteDecompensatedHeartFailure: ComorbidityDefinition = {
  id: 'acute-decompensated-heart-failure',
  name: 'Akut Dekompanse Kalp Yetmezliği (ADHF) ve Kardiyojenik Şok',
  englishName:
    'Acute Decompensated Heart Failure (ADHF) & Cardiogenic Shock (Stevenson Profiles & SCAI Stages A–E) — Mandatory Elective Deferral, Emergency Stabilization, Inotropes & Early MCS',
  shortCode: 'ADHF & Kardiyojenik Şok',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['solunum', 'renal_elektrolit'],
  isOrphan: false,
  aliases: [
    'Akut Dekompanse Kalp Yetmezliği',
    'Akut Kalp Yetmezliği',
    'ADHF',
    'AHF',
    'Kardiyojenik Şok',
    'Cardiogenic Shock',
    'SCAI Şok',
    'SCAI',
    'Stevenson Profili',
    'Forrester',
    'Warm-Wet',
    'Cold-Wet',
    'Cold-Dry',
    'Düşük Debi Sendromu',
    'LCOS',
    'IABP',
    'Impella',
    'VA-ECMO',
    'ECLS',
  ],
  tags: [
    { label: 'Elektif Cerrahi MUTLAK KONTRENDİKE (30 Gün Mortalite > %10–15!) · Acilde Önce Hızlı Stabilizasyon', tone: 'rose' },
    { label: 'Stevenson 4 Profili (Warm-Wet vs Cold-Wet!) · SCAI Şok A–E · Laktat & Perfüzyon Takibi', tone: 'amber' },
    { label: 'Warm-Wet: NIV + IV GTN + Diüretik · Cold-Wet: Noradrenalin + Dobutamin / Milrinon / Levosimendan', tone: 'indigo' },
    { label: 'Erken MCS (Impella / IABP / VA-ECMO) · ESC 2021/2023 HF · DanGer Shock 2024 · DOREMI', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESC 2021/2023 Akut KY Kılavuzu · SCAI 2022 Şok Sınıflaması · 2024 AHA/ACC Perioperatif · DOREMI (2021) · ECLS-SHOCK (2023) · DanGer Shock (2024)',
  summary:
    'Akut Dekompanse Kalp Yetmezliği (ADHF) ve Kardiyojenik Şok, anesteziyoloji pratiğindeki en yüksek perioperatif mortaliteye sahip kardiyovasküler acil spektrumudur (elektif dışı veya optimize edilmemiş cerrahide 30 günlük mortalite %10–15’ten kardiyojenik şokta %40–60’a yükselir!). Yönetim iki keskin kural etrafında şekillenir: (1) Elektif veya ertelenebilir her cerrahi MUTLAK OLARAK ERTELENİR; önce dekonjesyon, övolemi, etiyolojik tedavi (CHAMPIT: AKS, Hipertansif acil, Aritmi, Mekanik neden, Pulmoner emboli, İnfeksiyon, Tamponad) ve GDMT stabilizasyonu sağlanır. (2) Hayatı veya organı tehdit eden acil cerrahi (perfore batın, strangüle herni, iskemik ekstremite, kontrolsüz kanama) zorunluysa hasta ameliyathaneye alınmadan önce yatak başı Stevenson profili ("Islak/Kuru" × "Sıcak/Soğuk") ve SCAI şok evresi (A–E) belirlenir: "Sıcak-Islak" hastada erken NIV + IV Nitrogliserin + IV Furosemid ile hızlı ön stabilizasyon yapılır; "Soğuk-Islak" (kardiyojenik şok!) hastada ise Noradrenalin + inotrop (Dobutamin, beta-bloker altında Milrinon veya Levosimendan) ile perfüzyon kurulur, indüksiyon öncesi arter hattı + santral erişim + TEE/FOZUS hazırlanır ve SCAI C–E hastalarında gecikmeden kardiyak şok ekibiyle mekanik dolaşım desteği (IABP, Impella veya VA-ECMO) planlanır.',
  redFlagBanner: {
    title: 'MUTLAK GÜVENLİK KURALLARI — ELEKTİF CERRAHİ YASAĞI, ACİLDE PROFIL BAZLI STABİLİZASYON VE KATEKOLAMİN / İNDÜKSİYON KOLLAPSI',
    message:
      '1) ADHF VEYA KARDİYOJENİK ŞOKTA ELEKTİF / ERTELENEBİLİR CERRAHİ KESİNLİKLE YAPILMAZ! 2) ACİL CERRAHİ ZORUNLUYSA İNDÜKSİYON ÖNCESİ ARTER HATTI + HAZIR NORADRENALİN VE İNOTROP OLMADAN ASLA ANESTEZİ İNDÜKSİYONUNA GİRİLMEZ (MİNİMAL PROPOFOL BİLE ANİ KARDİYAK ARREST YAPABİLİR!). 3) “SOĞUK-ISLAK” (KARDİYOJENİK ŞOK) HASTADA YÜKSEK DOZ DİÜRETİK VEYA VAZODİLATÖR TEK BAŞINA VERİLMEZ — ÖNCE NORADRENALİN + İNOTROP İLE MAP ≥ 65 mmHg VE PERFÜZYON KURULUR! 4) YÜKSEK DOZ İNOTROP/VAZOPRESÖR TIRMANIRKEN LAKTAT DÜŞMÜYORSA (SCAI D!) GECİKMEDEN MEKANİK DOLAŞIM DESTEĞİ (IMPELLA / IABP / VA-ECMO) EKİBİNİ AKTİVE ET! 5) TETİKLEYİCİ “CHAMPIT” NEDENLERİNİ (ÖZELLİKLE AKUT Mİ, TAM TAMPONAD, AKUT MY/VSD, MASİF PE VE HIZLI AF) HIZLA DIŞLA!',
  },
  cockpitHighlights: [
    {
      label: 'Elektif Karar',
      value: 'MUTLAK ERTELE (Class I)',
      detail: '30 günlük mortalite %10–15+ (şokta %40–60)! Yalnızca hayat/organ kurtarıcı acil cerrahide ilerle.',
      tone: 'rose',
    },
    {
      label: 'Stevenson Profili',
      value: 'Sıcak-Islak vs Soğuk-Islak',
      detail: 'Sıcak-Islak: NIV + GTN + Furosemid · Soğuk-Islak: Noradrenalin + Dobutamin/Milrinon · Soğuk-Kuru: Küçük sıvı testi!',
      tone: 'amber',
    },
    {
      label: 'SCAI Şok & MCS',
      value: 'SCAI C–E · Erken Şok Ekibi',
      detail: 'MAP ≥ 65, laktat klirensi! İnotrop tırmanıyorsa geç kalmadan Impella / IABP / VA-ECMO değerlendir.',
      tone: 'indigo',
    },
    {
      label: 'Acil Anestezi',
      value: 'Arter + Etomidat + TEE',
      detail: 'İndüksiyon öncesi arter hattı + hazır vazoaktif · Propofol bolusu ✕ · Etomidat/opioid · 1. basamak Noradrenalin!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'İki Eksenli Hemodinamik Bozulma — Konjesyon ("Islak") vs Hipoperfüzyon ("Soğuk"): ADHF hastalarının ~%90’ı konjesyonludur (ortopne, raller, juguler venöz dolgunluk, akciğer USG’de yaygın B-çizgileri, ödem). Hipoperfüzyon ("soğuk") ise soğuk-terli ekstremite, uzamış kapiller dolum (> 3 sn), oligüri (< 0,5 mL/kg/saat), mental bulanıklık, dar nabız basıncı ve yükselen serum laktatı (> 2 mmol/L) ile kendini gösterir; hipotansiyon olmadan da "normotansif kardiyojenik şok" bulunabilir!',
    'Kardiyojenik Şok Kısır Döngüsü: Akut miyokard hasarı veya dekompansasyon atım hacmini ve MAP’ı düşürür → koroner perfüzyon azalır → ilerleyici miyokard iskemisi + sistemik inflamatuar yanıt (SIRS / vazopleji) + laktik asidoz → katekolaminlere dirençli çoklu organ yetmezliği (karaciğer, böbrek, bağırsak iskemisi). Bu spiral kırılmazsa yalnızca vazopresör artırmak afterload ve miyokard O₂ tüketimini yükselterek hastayı hızla SCAI D–E evresine sürükler.',
    'Akut Tetikleyiciler — ESC “CHAMPIT” Kısaltması: Akut dekompansasyonun arkasında çoğu kez spesifik bir tetikleyici vardır: C (Akut Koroner Sendrom / Mİ), H (Hipertansif acil — SCAPE), A (Aritmi — hızlı AF, VT, tam AV blok), M (Mekanik komplikasyon — papiller kas rüptürü/akut MY, VSD, protez kapak trombozu), P (Pulmoner emboli), I (İnfeksiyon / sepsis / pnömoni), T (Kardiyak tamponad).',
    'Pozitif Basınçlı Ventilasyonun Çift Yönlü Etkisi: Sol ventrikül ağırlıklı ADHF’te (Sıcak-Islak) CPAP/BiPAP veya ılımlı PEEP (5–10 cmH₂O) venöz dönüşü ve sol ventrikül transmural afterload’ını azaltarak dramatik iyileşme sağlar. Buna karşılık derin hipovolemide ("Soğuk-Kuru"), eşlik eden sağ ventrikül yetmezliğinde veya tamponadda entübasyon + pozitif basınçlı ventilasyon venöz dönüşü aniden keserek kardiyak arrest tetikler!',
    'Güncel Randomize Kanıt Özeti (DOREMI · ECLS-SHOCK · DanGer Shock): DOREMI (NEJM 2021) kardiyojenik şokta Milrinon ile Dobutamin arasında mortalite farkı olmadığını gösterdi — seçim hastanın beta-bloker kullanımına, böbrek fonksiyonuna ve RV/PVR yüküne göre yapılır. ECLS-SHOCK (NEJM 2023) akut Mİ şokunda rutin erken VA-ECMO’nun 30 günlük mortaliteyi azaltmadığını ve kanamayı artırdığını, DanGer Shock (NEJM 2024) ise seçilmiş STEMI kardiyojenik şokunda mikroaksiyel akım pompası (Impella CP) kullanımının 180 günlük sağkalımı iyileştirdiğini ortaya koydu.',
  ],
  severityClassification: {
    title: 'Stevenson Hemodinamik Profilleri ve SCAI Kardiyojenik Şok Evrelemesi (A–E)',
    rows: [
      {
        stage: 'Profil B — “Sıcak ve Islak” (En Sık ADHF · Konjesyon +, Perfüzyon İyi)',
        criteria: 'Ortopne, yaygın raller/B-çizgileri, ödem; ancak ekstremiteler sıcak, SKB ≥ 100–110 mmHg, laktat normal (< 2 mmol/L).',
        anestheticImplication:
          'Elektif cerrahi ERTELENİR. Acil cerrahide pre-op 1–2 saat bile olsa NIV (CPAP/BiPAP) + IV Furosemid + SKB ≥ 110 ise IV Nitrogliserin ile hızlı dekonjesyon yaşam kurtarır.',
      },
      {
        stage: 'Profil C — “Soğuk ve Islak” (Klasik Kardiyojenik Şok · SCAI C)',
        criteria: 'Konjesyon + hipoperfüzyon: soğuk ekstremite, oligüri, konfüzyon, laktat > 2 mmol/L, CI < 2,2 L/dk/m², SKB < 90 veya MAP < 65 mmHg.',
        anestheticImplication:
          'Acil cerrahi yalnızca kesin hayat kurtarıcıysa! İndüksiyon öncesi arter + santral hat, Noradrenalin + Dobutamin/Milrinon, TEE/FOZUS ve şok ekibiyle erken MCS değerlendirmesi şarttır.',
      },
      {
        stage: 'Profil L — “Soğuk ve Kuru” (Düşük Preload’lı Düşük Debi)',
        criteria: 'Hipoperfüzyon (soğuk, laktat yüksek) ancak akciğerler temiz, CVP düşük, aşırı diürez/kanama/sepsis eşlikli.',
        anestheticImplication:
          'DİÜRETİK VE VAZODİLATÖR VERME! Küçük kontrollü sıvı testleri (200–250 mL, USG/TEE ile!) + düşük doz Noradrenalin/inotrop ile perfüzyon toparlanır.',
      },
      {
        stage: 'SCAI Evre D (Kötüleşen Şok) ve Evre E (Ekstremis / Refrakter Arrest)',
        criteria: 'İlk 1–2 saatte Noradrenalin + inotrop tırmanmasına rağmen düşmeyen laktat (> 4–5 mmol/L), derin asidoz (pH < 7,20), çoklu vazoaktif veya CPR.',
        anestheticImplication:
          'Standart genel anestezi yüksek arrest riski taşır! Ameliyata girmeden önce veya eşzamanlı VA-ECMO / Impella / IABP mekanik dolaşım desteği ve hasar kontrol cerrahisi (damage control) planlanmalıdır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'ADHF ve Kardiyojenik Şokta Elektif Cerrahi Kesinlikle Ertelenir',
      content:
        'Akut dekompansasyon (istirahat dispnesi, ortopne, S3, yaygın B-çizgileri, akut yükselen NT-proBNP, hipoperfüzyon) varlığında ertelenebilir her cerrahi durdurulur (ESC 2022 / AHA 2024 Class I). Birkaç günlük diürez ve stabilizasyon bile perioperatif mortaliteyi dramatik biçimde düşürür.',
    },
    {
      number: 2,
      title: 'Acil Cerrahide Önce 5 Dakikada “CHAMPIT” ve Stevenson Profilini Netleştir',
      content:
        'Yatak başı FOZUS (kalp + akciğer USG + VCI), 12 derivasyonlu EKG ve arteriyel kan gazı (laktat, pH, K⁺, Hb) ile altta yatan akut Mİ, tamponad, masif PE, akut ağır MY veya hızlı AF’yi anında ayır; hastanın "Sıcak-Islak", "Soğuk-Islak" mı yoksa "Soğuk-Kuru" mu olduğuna göre tedaviye başla.',
    },
    {
      number: 3,
      title: 'Kardiyojenik Şokta 1. Seçenek Vazopresör Noradrenalin’dir (Dopamin ve Yüksek Doz Epinefrin Değil!)',
      content:
        'SOAP-II ve OptimaCC çalışmalarının kanıtıyla Noradrenalin, Dopamin’e göre daha az aritmi ve daha düşük mortalite, Epinefrin’e göre ise çok daha az refrakter şok ve laktik asidoz ile ilişkilidir. Hedef MAP ≥ 65 mmHg (organ/koroner perfüzyon!) kurulurken aşırı vazokonstriksiyondan kaçınılır.',
    },
    {
      number: 4,
      title: 'İnotrop Seçimini Hasta Profiline Göre Yap — Tek Tip İnotrop Yoktur (DOREMI)',
      content:
        'Noradrenalin’e rağmen hipoperfüzyon (laktat ↑, ScvO₂ < %60, oligüri) sürüyorsa inotrop eklenir: Beta-bloker kullanmayan ve hızlı titrasyon gereken hastada Dobutamin (2–10 mcg/kg/dk); kronik beta-bloker altında veya yüksek PVR/RV yükünde Milrinon (0,25–0,5 mcg/kg/dk, yükleme ATLA — eGFR’ye göre ayarla!) veya Levosimendan (0,05–0,2 mcg/kg/dk, yükleme ATLA!).',
    },
    {
      number: 5,
      title: 'İndüksiyon Öncesi Arter Hattı + Hazır Vazoaktif İnfüzyon + Minimalist İndüksiyon',
      content:
        'ADHF/kardiyojenik şokta standart Propofol indüksiyonu dakikalar içinde kardiyak arreste gider. İndüksiyon öncesi mutlaka arter hattı takılır, Noradrenalin (ve gerekiyorsa inotrop) pompa üzerinden aktif akıtılır, Etomidat (0,1–0,2 mg/kg) + Fentanil/Sufentanil (+ Roküronyum) ile çok yavaş indüksiyon yapılır; uygun vakada lokal/rejyonal blok (örn. strangüle herni/ekstremite) genel anesteziye tercih edilir.',
    },
    {
      number: 6,
      title: 'Yüksek Doz İnotrop/Vazopresörle Laktat Düşmüyorsa Erken MCS (Şok Ekibi) Çağır',
      content:
        'İki veya daha fazla vazoaktif ajanın hızla tırmanması (SCAI D) miyokardın tükendiğini gösterir; daha fazla katekolamin aritmi ve subendokardiyal nekroz yapar. Kardiyoloji / KVC şok ekibiyle zamanında Impella, IABP (özellikle mekanik komplikasyon: akut MY/VSD) veya VA-ECMO (biventriküler/solunumsal kollaps) kararı alınmalıdır.',
    },
    {
      number: 7,
      title: 'Acil Cerrahide “Hasar Kontrol” (Damage Control) Stratejisi ve Kısa Ameliyat Süresi',
      content:
        'Kardiyojenik şok veya ağır ADHF’teki hastada uzun süreli definitif/laparoskopik cerrahi yerine cerrahla konuşularak en kısa, en az fizyolojik yük getiren (açık hızlı kaynak kontrolü, drenaj, gerekirse yatak başı perkütan kolesistostomi/drenaj!) yöntem seçilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Perfüzyon Basıncı (MAP)',
      direction: 'stable',
      target: 'MAP ≥ 65 mmHg (koroner/renal perfüzyon eşiği; aşırı yüksek MAP > 85–90 afterload’ı bozar!)',
      rationale:
        'MAP < 65 mmHg koroner, renal ve splanknik iskemiyi derinleştirir; gereksiz yüksek vazopresör ise zayıf LV’ye ekstra afterload yükler.',
    },
    {
      parameter: 'Doku Perfüzyonu & Laktat Klirensi',
      direction: 'down',
      target: 'Laktat düşüş trendi (< 2 mmol/L hedef) · ScvO₂ ≥ %65 · İdrar çıkışı > 0,5 mL/kg/saat',
      rationale:
        'Normal kan basıncı tek başına yeterli debi anlamına gelmez; laktat klirensi ve ScvO₂ gerçek kardiyak debi yanıtının ana göstergesidir.',
    },
    {
      parameter: 'Konjesyon & Preload',
      direction: 'down',
      target: 'Sıcak-Islak: Hızlı dekonjesyon (NIV + GTN + Furosemid) · Soğuk-Kuru: 200–250 mL kontrollü test',
      rationale:
        'Yüksek LVEDP/CVP hem pulmoner ödemi hem kardiyorenal venöz konjesyonu (MAP − CVP ↓) ağırlaştırır.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: 'Sinüs ritmi · 70–100/dk (hızlı AF / VT derhal kardiyoversiyon; ağır bradikardi pacing!)',
      rationale:
        'Kardiyojenik şokta atım hacmi sabit-düşük olduğundan aşırı bradikardi debiyi çökertir, taşiaritmi ise diyastol ve koroner akımı keser.',
    },
    {
      parameter: 'Asit-Baz, Elektrolit & Hemoglobin',
      direction: 'stable',
      target: 'pH > 7,25–7,30 · K⁺ 4,0–4,8 mEq/L · iCa²⁺ > 1,15 mmol/L · Mg²⁺ > 2,0 mg/dL · Hb ≥ 8–9 g/dL',
      rationale:
        'Ağır asidoz (pH < 7,20) ve hipokalsemi katekolamin reseptör yanıtını ve miyokard kontraktilitesini doğrudan felç eder!',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Dopamin (1. Seçenek Vazopresör Olarak)',
        detail:
          'SOAP-II RKÇ’de kardiyojenik şokta Noradrenalin’e kıyasla belirgin daha fazla aritmi (AF/VT) ve daha yüksek 28 günlük mortalite göstermiştir (ESC Class III).',
        alternative: 'Noradrenalin (1. seçenek vazopresör) + gerekirse Dobutamin / Milrinon.',
      },
      {
        agent: 'Standart Doz Propofol İndüksiyonu veya Yüksek MAK Volatil Ajan',
        detail:
          'Sempatik tonusa tutunan ADHF/şok hastasında saniyeler içinde vazodilatasyon + miyokard depresyonu → kardiyak arrest!',
        alternative: 'Etomidat (0,1–0,2 mg/kg) + Fentanil/Sufentanil (+ Roküronyum) veya uygun vakada lokal/periferik sinir bloğu.',
      },
      {
        agent: 'Akut Dekompanse / Hipotansif Hastada Yeni Beta-Bloker veya Verapamil / Diltiazem',
        detail:
          'Ağır negatif inotrop etkiyle kardiyojenik şoku derinleştirir (kronik beta-bloker dahi SCAI C–E şokta geçici olarak KESİLİR!).',
        alternative: 'Hemodinamiyi bozan taşiaritmide senkronize kardiyoversiyon veya Amiodaron.',
      },
      {
        agent: 'Milrinon veya Levosimendan Yükleme (Bolus) Dozu — Hipotansif Hastada',
        detail:
          'Güçlü sistemik arteriyel/venöz vazodilatasyonla ağır ve uzun süreli (saatler!) hipotansiyon oluşturur.',
        alternative: 'Yükleme dozu ATLANARAK doğrudan düşük-orta doz sürekli infüzyon + eşzamanlı Noradrenalin infüzyonu.',
      },
      {
        agent: 'NSAİİ’ler ve Gereksiz Büyük Hacimli Kristaloid Bolusları',
        detail:
          'Akut böbrek hasarı, diüretik direnci ve hızla kötüleşen pulmoner/venöz konjesyon.',
        alternative: 'Parasetamol + opioid/rejyonal analjezi; sıvı yalnızca "Soğuk-Kuru" profilde FOZUS/TEE kılavuzluğunda küçük testlerle.',
      },
    ],
    caution: [
      {
        agent: 'Epinefrin İnfüzyonu',
        detail:
          'OptimaCC RKÇ’de kardiyojenik şokta Noradrenalin’e kıyasla refrakter şok, taşikardi, laktik asidoz ve aritmi oranını belirgin artırmıştır.',
        alternative: '1. seçenek Noradrenalin + Dobutamin/Milrinon; Epinefrin yalnızca refrakter şok/arrest kurtarmada.',
      },
      {
        agent: 'Ketamin (İleri Kardiyojenik Şokta)',
        detail:
          'Katekolamin rezervi tükenmiş (SCAI C–E) şok hastasında sempatik uyarı oluşamaz ve Ketamin’in doğrudan negatif inotrop etkisi belirginleşebilir.',
        alternative: 'Etomidat + opioid kombinasyonu kardiyojenik şokta en stabil seçenektir.',
      },
      {
        agent: 'Yüksek Doz IV Furosemid (Hipotansif / Soğuk-Kuru Hastada)',
        detail:
          'Hipotansiyon ve böbrek perfüzyon kaybını derinleştirir; konjesyon yoksa kesinlikle verilmez.',
        alternative: 'Önce Noradrenalin/inotrop ile MAP ≥ 65 mmHg sağla, diüretiği yalnızca gerçek konjesyonda titre et (dirençli ödemde sürekli infüzyon veya tiazid ekleme / ultrafiltrasyon).',
      },
      {
        agent: 'Sürekli Yüksek Doz İnotroplar (Dobutamin > 10–15 mcg/kg/dk)',
        detail:
          'Miyokard O₂ tüketimini, iskemiyi ve VT/VF riskini katlar; beta-reseptör duyarsızlaşması nedeniyle ek fayda azalır.',
        alternative: 'Erken mekanik dolaşım desteği (Impella / IABP / VA-ECMO) eşiği.',
      },
    ],
    preferred: [
      {
        agent: 'Noradrenalin (1. Seçenek Vazopresör)',
        detail:
          'Koroner ve organ perfüzyonunu (MAP ≥ 65 mmHg) en az taşikardi ve en düşük aritmi riskiyle sağlar (ESC Class IIb/I standartı).',
      },
      {
        agent: 'Dobutamin, Milrinon (Yüklemesiz) veya Levosimendan (Yüklemesiz)',
        detail:
          'Hipoperfüzyon ("soğuk") sürdüğünde Noradrenalin’e eklenir; beta-bloker altında veya yüksek PVR’de Milrinon/Levosimendan avantajlıdır (Milrinon böbrekten atılır → ABY’de doz azalt!).',
      },
      {
        agent: 'Non-İnvaziv Ventilasyon (CPAP / BiPAP) + IV Nitrogliserin (Sıcak-Islak / SCAPE)',
        detail:
          'Entübasyon ihtiyacını ve mortaliteyi azaltan en hızlı ön stabilizasyon ikilisidir (SKB > 110 mmHg ise IV GTN güvenle titre edilir).',
      },
      {
        agent: 'Etomidat + Fentanil / Sufentanil (Acil Cerrahi İndüksiyonu)',
        detail:
          'Hemodinamik çöküş riski en düşük genel anestezi indüksiyonudur; indüksiyon öncesi Noradrenalin infüzyonu açık tutulur.',
      },
      {
        agent: 'Kalsiyum Klorür / Glukonat (Hipokalsemide) ve IV Amiodaron (Aritmide)',
        detail:
          'İyonize kalsiyumu > 1,15 mmol/L tutmak miyokard kontraktilitesi ve vazopresör yanıtı için kritiktir; Amiodaron şokta en güvenli antiaritmiktir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kronik Beta-Blokerler',
        action: 'individualize',
        actionLabel: 'KARDİYOJENİK ŞOKTA (SOĞUK) GEÇİCİ KES · SICAK-ISLAKTA DOZU AZALT/DEĞERLENDİR',
        timing: 'SCAI C–E şok ve inotrop gereksiniminde geçici olarak durdurulur; stabil sıcak-ıslak ADHF’te hafif doz azaltımıyla sürdürülebilir',
        rationale:
          'Kardiyojenik şokta beta-bloker inotropik rezervi ve Dobutamin yanıtını baskılar; hasta stabilize edilince taburculuk öncesi yeniden başlanır.',
      },
      {
        drugClass: 'ARNI / ACEi / ARB ve MRA',
        action: 'hold',
        actionLabel: 'HİPOTANSİYON / ABY / HİPERKALEMİDE GEÇİCİ KES',
        timing: 'SKB < 95–100 mmHg, şok, yükselen kreatinin veya K⁺ > 5,0 mEq/L varlığında durdurulur; stabilize olunca yeniden başlanır',
        rationale:
          'Akut şokta derin vazopleji ve kardiyorenal böbrek hasarını ağırlaştırır.',
      },
      {
        drugClass: 'SGLT2 İnhibitörleri',
        action: 'hold',
        actionLabel: 'ACİL CERRAHİ / ŞOKTA DERHAL KES + KETON İZLE!',
        timing: 'Akut hastalık/cerrahi süresince kesilir; yakın zamanda alınmışsa kan ketonu ve yüksek anyon açıklı asidoz (eDKA) izlenir',
        rationale:
          'Şok ve açlık zemininde öglisemik ketoasidoz tablosu laktik asidozla karışıp tanıyı geciktirebilir.',
      },
      {
        drugClass: 'Loop Diüretikler (IV Furosemid)',
        action: 'individualize',
        actionLabel: 'SICAK-ISLAKTA IV ERKEN · SOĞUKTA ÖNCE PERFÜZYON',
        timing: 'Konjesyonda ev oral dozunun 1–2,5 katı IV (veya sürekli infüzyon); hipotansif şokta önce Noradrenalin/inotrop ile MAP ≥ 65 sağlandıktan sonra',
        rationale:
          'Doğru profilde hayat kurtarıcı dekonjesyon, yanlış profilde (Soğuk-Kuru) derin şok yaratır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Herhangi Bir Evrede Akut Dekompanse KY (ADHF) veya Kardiyojenik Şok — Elektif Cerrahi',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE (Class I)',
      detail:
        '30 günlük mortalite %10–60 arasındadır. Dekonjesyon, etiyolojik tedavi (revaskülarizasyon/kapak/ritim) ve stabil övolemi sağlanmadan elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Hayatı / Organı Tehdit Eden Acil Cerrahi (Perforasyon, İskemi, Kanama) + Sıcak-Islak ADHF',
      decision: 'individualize',
      decisionLabel: 'KISA PRE-OP STABİLİZASYON (NIV + GTN + Furosemid) → HASAR KONTROL CERRAHİSİ',
      detail:
        'Cerrahiyi ölümcül geciktirmeden 1–2 saatlik hızlı dekonjesyon/NIV ve arter hattı hazırlığı ameliyat içi sağkalımı belirgin artırır.',
    },
    {
      condition: 'Hayatı Tehdit Eden Acil Cerrahi + Kardiyojenik Şok (SCAI C–E)',
      decision: 'individualize',
      decisionLabel: 'MULTİDİSİPLİNER ŞOK EKİBİ — VAZOAKTİF / ERKEN MCS + EN KISA GİRİŞİM',
      detail:
        'Kardiyoloji, KVC, cerrahi ve anestezi ortak kararıyla (alternatif perkütan/yatak başı drenaj var mı? pre-op MCS gerekir mi?) ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        '5 dakikalık yatak başı sınıflama: Konjesyon var mı (ortopne, raller, JVD, ödem) ve Perfüzyon iyi mi (sıcak/soğuk ekstremite, kapiller dolum, idrar çıkışı, mental durum)? → Stevenson profili + SCAI evresi (A–E) belirle.',
        'CHAMPIT tetikleyicilerini tek tek kontrol et: Göğüs ağrısı/Mİ, hipertansif kriz, yeni aritmi, yeni üfürüm (akut MY/VSD), PE, sepsis/enfeksiyon veya tamponad.',
        'Cerrahi gerçekten saatler içinde zorunlu mu? Alternatif düşük stresli girişim (perkütan drenaj, endoskopik kontrol, lokal anestezi altında debridman/drenaj) cerrahla mutlaka tartışılır.',
      ],
      diagnosticsAndLabs: [
        'Acil 12 derivasyonlu EKG, seri hs-cTn, NT-proBNP, arteriyel kan gazı (pH, PaO₂/FiO₂, laktat!), elektrolitler (K⁺, iCa²⁺, Mg²⁺), kreatinin, KCFT (iskemik hepatit!), tam kan sayımı ve koagülasyon/INR.',
        'Acil yatak başı odaklanmış kardiyak + akciğer USG (FOZUS / EKO): LVEF, RV dilatasyonu/TAPSE, akut ağır kapak kaçağı (MY/AY), perikardiyal efüzyon/tamponad, VCI ve B-çizgileri.',
      ],
      optimizationAndConsults: [
        'Kardiyoloji / Kardiyojenik Şok Ekibi derhal dahil edilir; SCAI C–E hastada KVC/MCS (Impella/IABP/VA-ECMO) erişimi önceden koordine edilir.',
        'Sıcak-Islak hastada ameliyat öncesi beklerken yüksek akım O₂ / NIV (CPAP/BiPAP) + IV Furosemid + SKB uygunsa IV Nitrogliserin başlanır.',
        'Soğuk-Islak hastada ameliyathaneye gelmeden önce Noradrenalin + inotrop (Dobutamin/Milrinon) ve arter hattı/santral erişim kurulur; ağır asidoz/hipokalsemi/hipokalemi hızla düzeltilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Mümkün olan her acil periferik/yüzeyel girişimde (ekstremite iskemisi, apse drenajı, strangüle inguinal herni vb.) lokal anestezi veya periferik sinir bloğu genel anesteziye kesinlikle tercih edilir.',
        'Nöraksiyel anestezi (özellikle spinal!) akut kardiyojenik şokta ve yüksek doz vazoaktif altında KONTRENDİKEDİR.',
        'Genel anestezi şartsa en düşük doz opioid-ağırlıklı kardiyostabil rejim (Etomidat + Fentanil/Sufentanil + düşük MAK Sevofluran ≤ 0,5–0,7 MAK, BIS kılavuzluğunda) ve cerrahla en kısa hasar kontrol prosedürü uygulanır.',
      ],
      monitoringAndAccess: [
        'Zorunlu indüksiyon öncesi invaziv arter hattı, 5 derivasyonlu EKG (ST analizi), santral venöz kateter (çoklu vazoaktif infüzyon + ScvO₂ + CVP trendi), Foley sonda (saatlik idrar), ısı probu ve seri AKG/laktat.',
        'İntraoperatif TEE (veya seri FOZUS) şok etiyolojisini, doluş durumunu ve inotrop/MCS yanıtını anlık yönlendiren en güçlü araçtır.',
        'Yapışık defibrilatör/pacing pedleri indüksiyon öncesi yerleştirilir.',
      ],
      airwayManagement: [
        'Ağır hipoksemili ve ortopneli hastada preoksijenasyon dik/yarı-oturur pozisyonda (30–45°) ve mümkünse CPAP/NIV veya HFNO (apneik oksijenasyon) desteğiyle yapılır — supin yatırmak anında desatürasyona yol açar!',
        'Entübasyon sonrası pozitif basınçlı ventilasyona geçişte ani venöz dönüş düşüşüne karşı Noradrenalin infüzyonu önceden aktif ve başlangıç PEEP’i hemodinamiye göre dikkatle titre edilir.',
      ],
      inductionAndMaintenance: [
        'Etomidat (0,1–0,2 mg/kg) + Fentanil (2–5 mcg/kg) + Roküronyum (0,9–1,2 mg/kg; uzamış dolaşım süresi nedeniyle etki başlangıcı 90–120 sn’ye uzayabilir!).',
        'MAP ≥ 65 mmHg Noradrenalin ile korunur; laktat yükseliyor veya ScvO₂ < %60 ise Dobutamin veya Milrinon/Levosimendan (yüklemesiz) eklenir; vazoplejik bileşende (sepsis + ADHF!) Vazopresin (0,01–0,04 Ü/dk) eklenir.',
        'İyonize kalsiyum (> 1,15 mmol/L), potasyum (4,0–4,8 mEq/L) ve ağır metabolik asidoz (pH < 7,15–7,20’de seçilmiş vakada tampon/ventilasyon) düzeltilir.',
      ],
      ventilationFluidPosition: [
        'Akciğer koruyucu ventilasyon (VT 6 mL/kg PBW, Pplato < 28–30 cmH₂O); LV ağırlıklı pulmoner ödemde PEEP 8–12 cmH₂O faydalıdır, RV yetmezliği eşlik ediyorsa PEEP ≤ 5–8 cmH₂O sınırlı tutulur.',
        'Laparoskopik pnömoperitonyum ve ekstrem pozisyonlardan (ağır Trendelenburg) kaçınılır; açık hızlı cerrahi tercih edilir.',
        'Sıvı yalnızca "Soğuk-Kuru" veya aktif kanamada TEE/FOZUS kılavuzluğunda küçük 200 mL boluslarla verilir; anemi (Hb < 8–9 g/dL) yavaş kontrollü eritrosit süspansiyonuyla düzeltilir.',
      ],
      emergenceAndExtubation: [
        'Kardiyojenik şok veya ağır ADHF nedeniyle acil cerrahi geçiren hastalar ameliyathanede acele ekstübe edilmez; entübe, sedatize ve vazoaktif/MCS desteği altında doğrudan YBÜ’ye (veya koroner/KVC yoğun bakıma) transfer edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Zorunlu 3. basamak YBÜ / Koroner Yoğun Bakım izlemi: seri 2–4 saatlik laktat klirensi, ScvO₂, saatlik diürez, günlük ağırlık, seri EKO ve hs-cTn takibi.',
        'Erken ekstübasyon yalnızca şok çözüldüğünde (laktat < 2, minimal/azalan vazoaktif, negatif sıvı bilançosu ve PaO₂/FiO₂ > 200) ve sıklıkla ekstübasyon sonrası profilaktik NIV köprüsüyle yapılır.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz, hemodinamik etkisi minimal analjezi: Rejyonal kateter/blok (koagülasyon uygunsa) + Parasetamol + dikkatle titre IV Fentanil/Hidromorfon.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Kardiyorenal sendrom (Tip 1 ABY) ve diüretik direnci gelişirse erken sürekli Furosemid infüzyonu, ardışık nefron blokajı (tiyazid/asetazolamid) veya CRRT/ultrafiltrasyon değerlendirilir.',
        'Şok tamamen çözülüp hasta övolemik ve normotansif hale geldikten sonra kademeli olarak dörtlü GDMT’ye (Beta-bloker, ARNI/ACEi, MRA, SGLT2i) taburculuk öncesi geri dönülür (STRONG-HF ilkesi!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'adhf-stevenson-matrix',
      title: 'Ameliyathane Kapısında 60 Saniyede Stevenson Karar Matrisi',
      badge: 'Acil Triyaj',
      tone: 'rose',
      items: [
        'Sıcak & Islak (Konjesyon +, Perfüzyon İyi, SKB ≥ 110): 1) Dik oturt + NIV (CPAP/BiPAP); 2) IV Nitrogliserin (SKB > 110 ise hızla titre); 3) IV Furosemid (ev dozunun 1–2,5 katı). İnotrop GEREKMEZ!',
        'Soğuk & Islak (Kardiyojenik Şok — Konjesyon +, Hipoperfüzyon +, Laktat ↑): 1) İndüksiyon öncesi arter + santral hat; 2) Noradrenalin (MAP ≥ 65); 3) Dobutamin veya beta-bloker/PH varsa Milrinon/Levosimendan (yüklemesiz!); 4) Laktat düşmüyorsa erken Impella / IABP / VA-ECMO!',
        'Soğuk & Kuru (Konjesyon Yok, Hipoperfüzyon +): Diüretik ve vazodilatör YASAK! FOZUS/TEE eşliğinde 200–250 mL kontrollü kristaloid testi + gerekirse düşük doz Noradrenalin/inotrop.',
        'Unutma — “CHAMPIT”: Her akut dekompansasyonda EKG (Mİ/aritmi), FOZUS (tamponad/akut MY/RV yükü) ve D-dimer/BT (PE) ile geri döndürülebilir acil mekanik/iskemik nedeni ilk 10 dakikada yakala!',
      ],
    },
    {
      id: 'mcs-escalation-triggers',
      title: 'Ne Zaman Erken Mekanik Dolaşım Desteği (MCS) Ekibini Çağırmalı?',
      badge: 'SCAI C–E · DanGer Shock',
      tone: 'indigo',
      items: [
        'Kırmızı Bayraklar (Erken Aktivasyon Eşikleri): Noradrenalin > 0,3–0,5 mcg/kg/dk + inotrop eklenmesine rağmen MAP < 65 mmHg, laktat > 4 mmol/L veya 2 saatte düşmemesi, pH < 7,20, anüri (< 0,3 mL/kg/saat) veya tekrarlayan malign VT/VF.',
        'IABP (İntraaortik Balon Pompası): Özellikle mekanik komplikasyonlarda (akut papiller kas rüptürü/ağır MY, post-Mİ VSD) afterload azaltma ve koroner diyastolik augmentasyon için hızlı köprüdür (rutin Mİ şokunda IABP-SHOCK II mortalite farkı göstermemiştir).',
        'Impella (Mikroaksiyel LV Pompası): Seçilmiş STEMI kardiyojenik şokunda sol ventrikülü doğrudan boşaltarak (unloading) 180 günlük sağkalımı artırmıştır (DanGer Shock, NEJM 2024 — ağır AY ve LV trombüsü kontrendike!).',
        'VA-ECMO (Veno-Arteriyel ECLS): Biventriküler yetmezlik, eşlik eden ağır hipoksemi veya refrakter kardiyak arrestte tam kardiyopulmoner destek sağlar; ancak sol ventrikül afterload’ını artırdığından LV venting (IABP/Impella) ihtiyacı ve yüksek kanama riski (ECLS-SHOCK 2023) gözetilmelidir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Refrakter Kardiyojenik Şok (SCAI D–E) ve Peri-İndüksiyon Kollapsı',
    subtitle: 'ADHF / şok hastasında indüksiyon veya cerrahi sırasında gelişen refrakter hipotansiyon, hızla yükselen laktat, düşen ETCO₂ ve arrest eşiği',
    triggers: [
      'Anestezi indüksiyonu (sempatik tonusun ani kesilmesi) ve pozitif basınçlı ventilasyona geçiş',
      'Akut intraoperatif Mİ, masif PE, akut ağır MY veya kontrolsüz hızlı AF/VT',
      'Ağır metabolik asidoz (pH < 7,20), hipokalsemi veya yüksek doz yanlış vazodilatör/diüretik',
    ],
    recognition: [
      'MAP < 55–60 mmHg (Noradrenalin tırmanmasına rağmen), dar/düzleşen arteriyel dalga formu ve ani ETCO₂ düşüşü (< 20 mmHg)',
      'Hızla yükselen laktat (> 4 mmol/L), soğuk-benekli perifer, anüri ve yeni ST elevasyonu/malign aritmi',
      'TEE/FOZUS’ta ağır global hipokinezi/akinezi, dilate RV veya perikardiyal tamponad',
    ],
    immediateSteps: [
      'FiO₂ %100 yap, tüm volatil/Propofol anestezikleri derhal KES/minimalize et, cerrahiyi/pnömoperitonyumu durdur ve Kardiyoloji + KVC Şok Ekibini + TEE’yi ameliyathaneye çağır.',
      'Anında MAP ve koroner perfüzyonu kurtar: Noradrenalin infüzyonunu titre et + arrest eşiğinde düşük doz Epinefrin bolus/infüzyonu (10–20 mcg titre veya 0,05–0,2 mcg/kg/dk) başla; eşzamanlı IV Kalsiyum Klorür (1 g santralden) ile iCa²⁺ > 1,15 mmol/L yap.',
      'Ritim kontrolü: Hızlı AF/VT varsa derhal senkronize kardiyoversiyon; ağır bradikardide geçici transkutanöz/transvenöz pacing başlat.',
      'Geri döndürülebilir CHAMPIT nedenini TEE ile 2 dakikada tara: Perikardiyal tamponad (acil perikardiyosentez!), akut Mİ (acil koroner anjiyografi!), ağır RV/PE yükü (PEEP düşür + iNO + tromboliz/trombektomi!).',
      'İnotrop optimizasyonu: Noradrenalin yanına Dobutamin veya beta-bloker/PH varsa Milrinon (yüklemesiz) ekle; derin asidozda (pH < 7,15) ventilasyonu optimize et ve seçilmiş vakada IV sodyum bikarbonat değerlendir.',
      '10–15 dakika içinde stabilizasyon sağlanamıyorsa daha fazla katekolaminle vakit kaybetmeden acil VA-ECMO / Impella / IABP kanülasyonu (KVC ekibiyle) başlat ve cerrahiyi hasar kontrol olarak kapat.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=acls',
    portalEmergencyLabel: 'ACLS / Kardiyak Arrest Acil Protokolüne Git',
  },
  quickChecklist: [
    'Elektif cerrahi olup olmadığı teyit edildi — ADHF veya kardiyojenik şokta elektif cerrahi KESİNLİKLE ertelendi.',
    'Acil vakada 5 dakikada Stevenson profili (Sıcak-Islak vs Soğuk-Islak vs Soğuk-Kuru), SCAI evresi (A–E) ve CHAMPIT tetikleyicileri (EKG + FOZUS + AKG/laktat) netleştirildi.',
    'Cerrahla en kısa hasar kontrol prosedürü veya lokal/periferik blok / perkütan drenaj alternatifi konuşuldu.',
    'İndüksiyon öncesi invaziv arter hattı, güvenilir santral erişim, yapışık defibrilatör pedleri ve hazır Noradrenalin + inotrop (Dobutamin/Milrinon) pompaları kuruldu.',
    'Propofol bolusu, Dopamin, yeni beta-bloker, yüklemeli Milrinon ve NSAİİ’ler kesinlikle yasaklandı.',
    'Dik pozisyonda preoksijenasyon (gereğinde NIV/HFNO) sonrası düşük doz Etomidat + opioid ile kademeli indüksiyon planlandı.',
    'İyonize kalsiyum (> 1,15 mmol/L), K⁺ (4,0–4,8 mEq/L), Hb (≥ 8–9 g/dL) ve pH optimizasyonu hazırlandı.',
    'SCAI C–E hastada KVC/Kardiyoloji şok ekibi (Impella/IABP/VA-ECMO) ve 3. basamak YBÜ yatağı ameliyat öncesi aktive edildi.',
  ],
  contextualLinks: [
    {
      label: 'Düşük EF’li Kalp Yetmezliği — HFrEF (Kronik GDMT & İnotrop Merdiveni)',
      href: '#arac=comorbidities&sub=heart-failure-hfref',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Korunmuş EF’li Kalp Yetmezliği — HFpEF (Sıcak-Islak / SCAPE Flash Ödem)',
      href: '#arac=comorbidities&sub=heart-failure-hfpef',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Sağ Kalp Yetmezliği — RHF (RV Ölüm Sarmalı & PVR Yönetimi)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Akciğer Ödemi (Kardiyojenik CPE & SCAPE Protokolü)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Solunum',
    },
    {
      label: 'İntraoperatif Mİ & AKS Krizi — Acil Protokol',
      href: '#arac=emergencies&sub=intraop-mi',
      badge: 'Acil Kriz',
    },
    {
      label: 'Malign Aritmiler / VT-VF — Acil Protokol',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil Kriz',
    },
    {
      label: 'ACLS / Kardiyak Arrest — Acil Protokol',
      href: '#arac=emergencies&sub=acls',
      badge: 'Acil Kriz',
    },
    {
      label: 'Non-İnvaziv Ventilasyon — NIV (Sıcak-Islak ADHF 1. Basamak)',
      href: '#arac=mechanical-ventilation&sub=niv',
      badge: 'Ventilasyon',
    },
    {
      label: 'Norepinefrin (Kardiyojenik Şok 1. Seçenek Vazopresör)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Dobutamin (Hipoperfüzyon / Soğuk-Islak İnotrop)',
      href: '#tedavi=dobutamine',
      badge: 'İlaç',
    },
    {
      label: 'Milrinon (DOREMI · Beta-Bloker / PH İnodilatör)',
      href: '#tedavi=milrinone',
      badge: 'İlaç',
    },
    {
      label: 'Levosimendan (Katekolamin Dışı Ca²⁺ Duyarlaştırıcı)',
      href: '#tedavi=levosimendan',
      badge: 'İlaç',
    },
    {
      label: 'Vazopresin (Refrakter Vazopleji · 0,01–0,04 Ü/dk)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
    {
      label: 'Epinefrin (Refrakter Şok / Kurtarma)',
      href: '#tedavi=epinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Gliseril Trinitrat / Nitrogliserin (Sıcak-Islak / SCAPE)',
      href: '#tedavi=glyceryl-trinitrate',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid (IV Dekonjesyon)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'McDonagh TA, Metra M, Adamo M, et al. 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure & 2023 Focused Update. Eur Heart J. 2021;42(36):3599-3726.',
      type: 'guideline',
      note: 'Akut KY fenotipleri, CHAMPIT tetikleyicileri, Noradrenalin 1. seçenek vazopresör, NIV/vazodilatör ve STRONG-HF erken GDMT dönüşü.',
    },
    {
      citation:
        'Naidu SS, Baran DA, Jentzer JC, et al. SCAI SHOCK Stage Classification Expert Consensus Update. J Am Coll Cardiol. 2022;79(9):933-946.',
      type: 'guideline',
      note: 'SCAI Evre A–E kardiyojenik şok sınıflaması ve erken şok ekibi / MCS aktivasyon kriterleri.',
    },
    {
      citation:
        'Mathew R, Di Santo P, Jung RG, et al.; DOREMI Investigators. Milrinone as Compared with Dobutamine in the Treatment of Cardiogenic Shock. N Engl J Med. 2021;385(6):516-525.',
      type: 'trial',
      note: 'n=192 RKÇ: Kardiyojenik şokta Milrinon ve Dobutamin arasında birincil sonlanım ve mortalite farkı yok — seçim klinik fenotipe göre yapılır.',
    },
    {
      citation:
        'Thiele H, Zeymer U, Akin I, et al.; ECLS-SHOCK Investigators. Extracorporeal Life Support in Infarct-Related Cardiogenic Shock. N Engl J Med. 2023;389(14):1286-1297 & Møller JE, et al.; DanGer Shock Investigators. Microaxial Flow Pump or Standard Care in Infarct-Related Cardiogenic Shock. N Engl J Med. 2024;390(15):1382-1393.',
      type: 'trial',
      note: 'Rutin VA-ECMO (ECLS-SHOCK) vs seçilmiş STEMI şokunda mikroaksiyel LV desteği Impella CP (DanGer Shock, 180 gün sağkalım faydası).',
    },
    {
      citation:
        'De Backer D, Biston P, Devriendt J, et al.; SOAP II Investigators. Comparison of dopamine and norepinephrine in the treatment of shock. N Engl J Med. 2010;362(9):779-789 & Levy B, et al.; OptimaCC. J Am Coll Cardiol. 2018;72(2):173-182.',
      type: 'trial',
      note: 'Kardiyojenik şokta Noradrenalin’in Dopamin ve Epinefrin’e üstünlüğü (daha az aritmi, daha az refrakter şok ve laktik asidoz).',
    },
  ],
};
