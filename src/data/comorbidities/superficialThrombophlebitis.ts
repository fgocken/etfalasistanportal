import { ComorbidityDefinition } from '../../types/comorbidities';

export const superficialThrombophlebitis: ComorbidityDefinition = {
  id: 'superficial-thrombophlebitis',
  name: 'Yüzeyel Tromboflebit / Yüzeyel Venöz Tromboz (SVT — SFJ < 3 cm, Septik Tromboflebit & Trousseau)',
  englishName:
    'Superficial Thrombophlebitis / Superficial Vein Thrombosis (SVT) — Occult DVT Screening (20–25%), SFJ/SPJ < 3 cm DVT-Equivalent Rule, CALISTO Fondaparinux ASRA (36–42 h), Septic Thrombophlebitis Neuraxial Ban & Trousseau Syndrome',
  shortCode: 'Yüzeyel Tromboflebit (SVT)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['hematolojik_onkolojik'],
  isOrphan: false,
  aliases: [
    'Yüzeyel Tromboflebit',
    'Superficial Thrombophlebitis',
    'Yüzeyel Venöz Tromboz',
    'Superficial Vein Thrombosis',
    'SVT',
    'Safen Ven Trombozu',
    'SFJ Trombozu',
    'Septik Tromboflebit',
    'Süpüratif Tromboflebit',
    'Trousseau Sendromu',
    'Gezici Tromboflebit',
    'CALISTO',
    'SURPRISE',
    'Mondor Hastalığı',
  ],
  tags: [
    { label: '%20–25 Eş Zamanlı Gizli DVT! → Pre-Op Kompresyon Venöz Doppler USG Şart!', tone: 'rose' },
    { label: 'Safenofemoral Bileşke (SFJ) < 3 cm = DVT EŞDEĞERİ (3 Ay Tam Antikoagülasyon + Elektif Ertele!)', tone: 'amber' },
    { label: 'CALISTO Fondaparinuks (2,5 mg): t½ 17–21 sa → Nöroaksiyel Öncesi 36–42 SAAT KES (ASRA)!', tone: 'indigo' },
    { label: 'Septik Tromboflebit = Nöroaksiyel MUTLAK ✕ (Epidural Apse!) · Trousseau = Gizli Malignite!', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESVS 2021 Venöz Tromboz · ACCP / CHEST · CALISTO (NEJM 2010) · SURPRISE (Lancet Haematol 2017) · ASRA 2025 · Stoelting’s 8e',
  summary:
    'Yüzeyel Tromboflebit (Yüzeyel Venöz Tromboz — SVT), genellikle alt ekstremite büyük/küçük safen venlerinde (veya üst ekstremite periferik IV kateter venlerinde) gelişen inflamatuvar trombozdur. Ameliyat öncesi "masum yüzeyel iltihap" sanılıp geçiştirildiğinde dört büyük anestezi tuzağına yol açar: (1) Alt ekstremite SVT hastalarının %20–25’inde eş zamanlı GİZLİ DVT ve %4–10’unda sessiz PE bulunur — bu nedenle ameliyat öncesi mutlaka bilateral kompresyon Venöz Doppler USG ile derin sistem ve trombüsün safenofemoral/safenopopliteal bileşkeye (SFJ/SPJ) mesafesi doğrulanmalıdır; (2) Trombüs SFJ/SPJ bileşkesine < 3 cm yakınsa klinik olarak PROKSİMAL DVT EŞDEĞERİ kabul edilir → tam terapötik antikoagülasyon (3 ay) ve akut DVT gibi elektif cerrahi ertelemesi gerekir!; (3) ≥ 5 cm uzunluğunda ve bileşkeye > 3 cm uzak SVT’nin standart tedavisi 45 gün Fondaparinuks 2,5 mg/gün (CALISTO) veya Rivaroksaban 10 mg/gün (SURPRISE)’dür — özellikle Fondaparinuks’un 17–21 saatlik uzun yarı ömrü nedeniyle nöroaksiyel blok öncesinde ASRA uyarınca 36–42 saat kesilmesi şarttır!; (4) Enfekte IV kateter kaynaklı Süpüratif (Septik) Tromboflebit (S. aureus bakteriyemisi!) nöroaksiyel blok için MUTLAK KONTRENDİKASYONDUR (epidural apse riski!), gezici (migratuvar) tromboflebit ise gizli malignite (Trousseau sendromu — yüksek VTE riski!) işaretidir.',
  redFlagBanner: {
    title: 'YÜZEYEL TROMBOFLEBİT 5 ANESTEZİ TUZAĞI — GİZLİ DVT (%25), SFJ < 3 CM, FONDAPARİNUKS 36–42 SA ASRA, SEPTİK TROMBOFLEBİT VE İV/TURNİKE YASAĞI',
    message:
      '1) ALT EKSTREMİTE SVT’SİNDE %20–25 EŞ ZAMANLI GİZLİ DVT VARDIR — KOMPRESYON VENÖZ DOPPLER USG OLMADAN AMELİYATA VEYA TURNİKE/IPC’YE ALMA! 2) TROMBÜS SAFENOFEMORAL (SFJ) VEYA SAFENOPOPLİTEAL (SPJ) BİLEŞKEYE < 3 cm YAKINSA AKUT PROKSİMAL DVT EŞDEĞERİDİR — ELEKTİF CERRAHİYİ ERTELE VE TAM ANTİKOAGÜLASYON BAŞLA! 3) CALISTO PROTOKOLÜNDEKİ FONDAPARİNUKS (2,5 mg SC) “PROFİLAKTİK DOZ” GÖRÜNSE DE YARI ÖMRÜ 17–21 SAATTİR — SPİNAL/EPİDURAL ÖNCESİ 36–42 SAAT KESİLMEZSE SPİNAL HEMATOM YAPAR (ASRA)! 4) SÜPÜRATİF (SEPTİK) TROMBOFLEBİT (PÜRÜLAN/ATEŞLİ ENFEKTE IV KATETER VENİ) SİSTEMİK BAKTERİYEMİ KAYNAĞIDIR — NÖROAKSİYEL BLOK MUTLAK YASAK (EPİDURAL APSE!) VE ELEKTİF CERRAHİ ERTELENİR! 5) TROMBOFLEBİTLİ EKSTREMİTEDEN PERİFERİK IV TAKMA VE PROKSİMAL/AĞIR SVT’Lİ BACAKTA TURNİKE / ESMARCH BANDAJI KULLANMA!',
  },
  cockpitHighlights: [
    {
      label: 'Doppler & Bileşke Kuralı',
      value: 'Gizli DVT %25 · SFJ < 3 cm = DVT!',
      detail: 'Pre-op Venöz Doppler şart! < 5 cm lokal → devam · ≥ 5 cm → 45 g antikoag. · SFJ/SPJ < 3 cm → 3 ay tam DVT + ERTELE!',
      tone: 'rose',
    },
    {
      label: 'CALISTO / SURPRISE ASRA',
      value: 'Fondaparinuks 36–42 sa · Riva 24–48 sa',
      detail: 'Fondaparinuks 2,5 mg (t½ 17–21 sa!) nöroaksiyelde 36–42 sa (KBH’de daha uzun!) kesilir — Enoksaparin (12 sa) ile karıştırma!',
      tone: 'amber',
    },
    {
      label: 'Septik & Trousseau',
      value: 'Septik → Spinal ✕ · Gezici → Kanser!',
      detail: 'Enfekte kateter flebiti = S. aureus bakteriyemi → spinal/protez ✕! Gezici SVT (Trousseau) = yüksek VTE riskli malignite!',
      tone: 'indigo',
    },
    {
      label: 'Ameliyathane Pratiği',
      value: 'Etkilenen Bacaktan IV & Turnike ✕',
      detail: 'Tromboflebitli venden IV takma! Proksimal SVT’li bacakta turnike/Esmarch/IPC derin sisteme emboli itebilir.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Neden Yüzeyel Tromboflebit Derin Sisteme Yayılır?: Büyük safen ven (GSV) kasıkta safenofemoral bileşke (SFJ) üzerinden ana femoral vene, küçük safen ven (SSV) ise diz arkasında safenopopliteal bileşke (SPJ) üzerinden popliteal vene açılır; ayrıca perforan venler yüzeyel ve derin sistemi birbirine bağlar. Bu nedenle ≥ 5 cm uzunluğundaki bir yüzeyel trombüs tedavi edilmezse veya mekanik olarak sıkıştırılırsa %10–15 oranında derin venlere uzanıp DVT/PE oluşturur.',
    'Üç Klinik Anatomik Basamak (ESVS 2021 & ACCP): (1) Kısa izole (< 5 cm, SFJ/SPJ’den > 3 cm uzak, ek risk yok) → topikal/oral NSAİİ + kompresyon + 1–2 hafta sonra tekrar Doppler; (2) Orta-uzun (≥ 5 cm, SFJ/SPJ’den > 3 cm uzak) → 45 gün Fondaparinuks 2,5 mg SC (CALISTO — nüks/DVT/PE’yi %85 azalttı!) veya Rivaroksaban 10 mg PO (SURPRISE); (3) Bileşkeye yakın (< 3 cm SFJ/SPJ) → doğrudan akut proksimal DVT gibi 3 ay tam terapötik antikoagülasyon!',
    'Süpüratif (Septik) Tromboflebit vs Steril Kimyasal Kateter Flebiti: Steril periferik IV kateter flebiti (Propofol, Potasyum, Amiodaron, Vankomisin, hiperozmolar sıvılar) lokal ağrı ve kızarıklık yapar, kateter çekilip ılık kompresle düzelir. Buna karşın Süpüratif (Septik) Tromboflebitte ateş, lökositoz, damar boyunca pürülan drenaj ve S. aureus / Gram-negatif bakteriyemi vardır — perioperatif sepsis, protez enfeksiyonu ve nöroaksiyel blok sonrası epidural apse riski son derece yüksektir!',
    'Trousseau Sendromu (Gezici / Migratuvar Yüzeyel Tromboflebit): Varissiz normal venlerde farklı bölgelerde tekrarlayarak ortaya çıkan yüzeyel tromboflebit, müsin üreten adenokarsinomların (pankreas, akciğer, mide, kolon, over) klasik paraneoplastik hiperkoagülabilite işaretidir — bu hastalarda standart cerrahi VTE profilaksisi yetersiz kalabilir ve DMAH temelli yoğun koruma gerekir.',
  ],
  severityClassification: {
    title: 'SVT Anatomik Yayılımı ve Klinik Tipine Göre Preoperatif Karar Matrisi (ESVS 2021)',
    rows: [
      {
        stage: 'İzole Kısa / Steril Distal SVT (< 5 cm · SFJ/SPJ > 3 cm · Doppler’de DVT Yok)',
        criteria:
          'Lokal küçük varis dalında veya steril periferik IV yerinde sınırlı sertlik/eritem, ateş yok, DVT dışlanmış.',
        anestheticImplication:
          'Elektif cerrahiye ALINABİLİR. O ekstremiteden IV takma, lezyon üzerine turnike/bant koyma; post-op Caprini’ye göre VTE profilaksisi uygula.',
      },
      {
        stage: 'Uzun Alt Ekstremite SVT (≥ 5 cm · SFJ/SPJ > 3 cm · 45 Günlük Fondaparinuks / Rivaroksaban Altında)',
        criteria:
          'Büyük/küçük safen vende ≥ 5 cm trombüs; CALISTO (Fondaparinuks 2,5 mg) veya SURPRISE (Rivaroksaban 10 mg) tedavisi başlanmış.',
        anestheticImplication:
          'Elektif cerrahi mümkünse 45 günlük tedavi bitimine (en az ilk 2–4 hafta akut inflamasyon geçene dek) ertelenir! Yapılacaksa ASRA sürelerine kesin uy (Fondaparinuks 36–42 sa · Rivaroksaban 10 mg 24–48 sa!) ve etkilenen bacakta turnike/Esmarch ✕!',
      },
      {
        stage: 'SFJ / SPJ Bileşkesine < 3 cm Yakın SVT (Proksimal DVT Eşdeğeri!)',
        criteria:
          'Trombüs ucu kasık (SFJ) veya diz arkası (SPJ) derin ven ağzına < 3 cm mesafede — anlık DVT/PE ilerleme riski!',
        anestheticImplication:
          'AKUT PROKSİMAL DVT GİBİ YÖNET: Elektif cerrahiyi en az 1–3 ay MUTLAK ERTELE, tam terapötik antikoagülasyon başlat; acil cerrahide turnike/IPC MUTLAK ✕!',
      },
      {
        stage: 'Süpüratif (Septik) Tromboflebit (Ateş · Pürülan Ven · Bakteriyemi)',
        criteria:
          'Enfekte IV kateter / damar yolu boyunca püy, selülit, ateş > 38 °C, kan kültürü pozitifliği (S. aureus!).',
        anestheticImplication:
          'ELEKTİF CERRAHİ (ÖZELLİKLE PROTEZ!) VE NÖROAKSİYEL BLOK (SPİNAL/EPİDURAL) MUTLAK KONTRENDİKE! Kateteri çek, kan kültürü + IV Vankomisin/Piperasilin-Tazobaktam (gerekirse cerrahi ven eksizyonu) ile enfeksiyonu temizle!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Alt Ekstremite SVT’sinde Pre-Op Venöz Doppler USG Zorunludur (%20–25 Gizli DVT & SFJ < 3 cm Tarama!)',
      content:
        'Fizik muayene tek başına trombüsün gerçek uzunluğunu ve derin sisteme uzanımını %30–40 oranında eksik tahmin eder! Her alt ekstremite SVT hastasında ameliyat öncesi bilateral kompresyon Venöz Doppler USG ile (1) eş zamanlı gizli DVT yokluğu ve (2) trombüsün SFJ/SPJ bileşkesine uzaklığı (≥ 3 cm mi?) kesinleştirilir.',
    },
    {
      number: 2,
      title: 'SFJ / SPJ < 3 cm = Akut Proksimal DVT Eşdeğeri → Elektifi Ertele & Tam Antikoagüle Et!',
      content:
        'Safenofemoral veya safenopopliteal bileşkeye 3 cm’den daha yakın bir yüzeyel trombüs, derin femoral/popliteal vene sarkma ve ani PE oluşturma açısından akut DVT ile aynı riski taşır → elektif cerrahi en az 1–3 ay ertelenir ve 3 ay tam terapötik antikoagülasyon uygulanır.',
    },
    {
      number: 3,
      title: 'Fondaparinuks (2,5 mg — CALISTO) ASRA Tuzağı: Enoksaparin Gibi 12 Saat Değil, 36–42 Saat Bekle!',
      content:
        '≥ 5 cm SVT tedavisinin en sık kullanılan ilacı Fondaparinuks 2,5 mg/gün’dür. "Profilaktik düşük doz" gibi göründüğü için sıkça Enoksaparin (12 saat) ile karıştırılır — oysa Fondaparinuks’un yarı ömrü 17–21 saattir (KBH’de daha da uzar!) ve ASRA 2025 kılavuzuna göre nöroaksiyel blok öncesinde en az 36–42 saat kesilmelidir (kateter varken kullanımı da önerilmez!). Rivaroksaban 10 mg (SURPRISE) için ise eGFR’ye göre 24–48 saat beklenir.',
    },
    {
      number: 4,
      title: 'Süpüratif (Septik) Tromboflebitle Nöroaksiyel Blok ve Protez Cerrahisi Mutlak Yasaktır!',
      content:
        'Enfekte IV kateter veya ilaç enjeksiyonu kaynaklı pürülan/ateşli tromboflebit aktif bakteriyemi (çoğunlukla MRSA/MSSA) kaynağıdır. Spinal/epidural ponksiyon epidural apse ve menenjit; ortopedik/kardiyak protez cerrahisi ise yıkıcı protez enfeksiyonu yapar → önce kateter çekimi, kan kültürü, sistemik antibiyotik ve enfeksiyonun tam rezolüsyonu sağlanır.',
    },
    {
      number: 5,
      title: 'Etkilenen Ekstremiteden IV Kateter Takma · Proksimal SVT’li Bacakta Turnike / Esmarch Kullanma!',
      content:
        'İnflamasyonlu/tromboze yüzeyel venin bulunduğu ekstremiteye yeni IV kateter takılması şiddetli ağrı, trombüs yayılımı, infiltrasyon ve gecikmiş ilaç etkisine yol açar (karşı ekstremiteyi seç!). Uzun/proksimal SVT’li bacakta pnömatik turnike veya sıkı Esmarch boşaltma bandajı pıhtıyı perforanlar/SFJ üzerinden derin sisteme itebilir.',
    },
    {
      number: 6,
      title: 'Gezici SVT (Trousseau) = Yüksek Kanser/VTE Alarmı · Ameliyathanede İyatrojenik Flebiti Önle!',
      content:
        'Varissiz hastada gezici/tekrarlayan SVT görürsen altta yatan malignite (Trousseau sendromu) ve çok yüksek perioperatif PE riski açısından agresif VTE profilaksisi planla. Ayrıca ameliyathanede yüksek konsantrasyonlu Potasyum, Amiodaron, Fenitoin, Diazepam veya Propofol’ü küçük distal el/ayak venlerinden değil geniş proksimal venlerden (veya santralden) vererek iyatrojenik tromboflebiti önle!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Hidrasyon & Venöz Akım',
      direction: 'stable',
      target: 'Övolemi · Normotermi (> 36 °C) · Erken Post-Op Mobilizasyon',
      rationale: 'Dehidrasyon ve immobilite yüzeyel trombüsün derin venöz sisteme (DVT) ilerlemesini hızlandırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süpüratif (Septik) Tromboflebitte Spinal / Epidural Blok',
        detail: 'Aktif bakteriyemi (S. aureus) nedeniyle katastrofik spinal epidural apse ve menenjit riski taşır.',
        alternative: 'Enfeksiyon tamamen tedavi edilene kadar elektif cerrahiyi ertele; acil cerrahide genel anestezi + IV geniş spektrumlu antibiyotik',
      },
      {
        agent: 'Fondaparinuks (2,5 mg — CALISTO) Altında < 36–42 Saat İçinde Nöroaksiyel Blok veya İndwelling Epidural Kateter!',
        detail: '17–21 saatlik uzun yarı ömrü ve spesifik antidotunun olmaması nedeniyle spinal/epidural hematom riski yüksektir (ASRA).',
        alternative: 'ASRA uyarınca 36–42 saat ara ver (veya eGFR < 50’de daha uzun) ya da genel anestezi / yüzeyel periferik blok tercih et',
      },
      {
        agent: 'Proksimal / Uzun SVT’li Bacakta Pnömatik Turnike, Esmarch Bandajı & Etkilenen Venden IV Kateter',
        detail: 'Mekanik sıkıştırma trombüsü derin sisteme (SFJ/perforanlar) itip DVT/PE oluşturabilir; inflamasyonlu venden IV kanülasyon flebiti ağırlaştırır.',
        alternative: 'Kontralateral ekstremiteden IV erişim + turnikesiz cerrahi (veya pre-op Doppler + tedavi tamamlanması)',
      },
    ],
    caution: [
      {
        agent: 'Oral / IV NSAİİ’ler (SVT Ağrısı İçin Kullanılanlar + Eş Zamanlı Fondaparinuks/Rivaroksaban)',
        detail: 'SVT tedavisinde antikoagülanla birlikte gereksiz ek NSAİİ verilmesi cerrahi kanama, GİS kanaması ve ABH riskini artırır.',
        alternative: 'Perioperatif analjezide Parasetamol + dikkatli opioid / uygun periferik blok',
      },
      {
        agent: 'Vasküler İrritan İntraoperatif İlaçlar (Yüksek KCl, Amiodaron, Fenitoin, Hipertonik Sıvılar, Propofol)',
        detail: 'İyatrojenik kimyasal tromboflebitin (özellikle küçük el/ayak venlerinde) en sık nedenidir.',
        alternative: 'Geniş proksimal önkol/antekübital venden, seyreltilmiş ve yavaş uygulama (veya santral yol)',
      },
    ],
    preferred: [
      {
        agent: 'Fondaparinuks 2,5 mg SC (CALISTO) veya Rivaroksaban 10 mg PO (SURPRISE) — 45 Günlük SVT Tedavisi',
        detail: '≥ 5 cm SVT’de DVT/PE’ye ilerlemeyi %85 azaltan kanıtlı rejimlerdir (perioperatif ASRA kesme sürelerine uyarak).',
      },
      {
        agent: 'Parasetamol + Kontralateral Geniş IV Erişim + Erken Mobilizasyon',
        detail: 'Kanama riski eklemeden ağrıyı kontrol eder ve venöz stazı önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Fondaparinuks 2,5 mg SC (CALISTO — 45 Günlük SVT Tedavisi)',
        action: 'hold',
        actionLabel: 'NÖROAKSİYEL / MAJÖR CERRAHİ ÖNCESİ 36–42 SAAT KES (ASRA)',
        timing: 'Son doz ameliyat/nöroaksiyel bloktan 36–42 saat önce (eGFR < 50 mL/dk’da daha uzun!); post-op hemostazla 6–12+ sa sonra devam',
        rationale: 'Uzun yarı ömür (17–21 sa) ve antidot yokluğu nedeniyle Enoksaparin (12 sa) ile kesinlikle karıştırılmamalıdır.',
      },
      {
        drugClass: 'Rivaroksaban 10 mg PO (SURPRISE — 45 Günlük SVT Tedavisi)',
        action: 'hold',
        actionLabel: '24–48 SAAT ÖNCE KES (eGFR & KANAMA RİSKİNE GÖRE)',
        timing: 'Düşük kanama riskinde 24 sa, yüksek kanama riski / nöroaksiyelde 24–48+ saat ara',
        rationale: 'Cerrahi kanama ve spinal hematom koruması sağlar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'SFJ / SPJ Bileşkesine < 3 cm Yakın SVT veya Doppler’de Eş Zamanlı Gizli DVT Saptanması',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ MUTLAK ERTELE (1–3 Ay Tam Antikoagülasyon!)',
      detail: 'Akut proksimal DVT eşdeğeridir; elektif cerrahi en az 1–3 ay ertelenir.',
    },
    {
      condition: 'Süpüratif (Septik) Tromboflebit (Ateş, Pürülan Ven, Selülit, Bakteriyemi)',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE — Kateter Çekimi & Sistemik IV Antibiyotik!',
      detail: 'Aktif sepsis/bakteriyemi zemininde elektif cerrahi ve nöroaksiyel blok kesinlikle yapılmaz.',
    },
    {
      condition: 'Yeni Başlamış Uzun (≥ 5 cm) Semptomatik SVT (İlk 2–4 Hafta · 45 Günlük Tedavinin Başlangıcı)',
      decision: 'individualize',
      decisionLabel: 'ELEKTİFİ MÜMKÜNSE TEDAVİ SONRASINA ERTELE (Acilde ASRA ile Devam)',
      detail: 'Akut inflamasyon ve DVT’ye ilerleme riski ilk haftalarda en yüksektir; acil/zaman-duyarlı vakada Doppler + ASRA süreleriyle ilerlenir.',
    },
    {
      condition: 'İzole Kısa Steril SVT (< 5 cm, SFJ > 3 cm, Doppler’de DVT Yok, Ateş Yok)',
      decision: 'proceed',
      decisionLabel: 'GÜVENLE DEVAM (Karşı Koldan IV · Bölgeye Turnike ✕ · VTE Profilaksisi)',
      detail: 'Derin sistem temizse standart önlemlerle ameliyata alınabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Tromboflebitin yeri (büyük/küçük safen ven vs periferik IV yeri), başlangıç zamanı, ateş/pürülan akıntı (septik tromboflebit?) ve gezici karakterde olup olmadığı (Trousseau malignite?) sorgulanır.',
        'Etkilenen ven boyunca hassas kord, kızarıklık ve eşlik eden bacak çap artışı (gizli DVT!) muayene edilir.',
      ],
      diagnosticsAndLabs: [
        'Bilateral Kompresyon Venöz Doppler USG (Alt ekstremite SVT’sinde ZORUNLU!): Trombüs uzunluğu (< 5 vs ≥ 5 cm), SFJ/SPJ bileşkesine mesafe (< 3 vs ≥ 3 cm) ve eş zamanlı gizli DVT (%20–25) taraması!',
        'Septik şüphede tam kan sayımı, CRP/prokalsitonin ve kan kültürleri; antikoagülan alanlarda eGFR/kreatinin (Fondaparinuks/Rivaroksaban klirensi!).',
      ],
      optimizationAndConsults: [
        'SFJ < 3 cm veya DVT varsa Damar Cerrahisi / Hematoloji konsültasyonu; septik tromboflebitte Enfeksiyon Hastalıkları ile kateter çekimi ve IV antibiyotik planı.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Septik tromboflebitte nöroaksiyel blok MUTLAK YASAKTIR. Steril SVT’de ise Fondaparinuks (36–42 sa) ve Rivaroksaban (24–48 sa) ASRA süreleri tam karşılandıysa rejyonal/nöroaksiyel veya genel anestezi güvenle uygulanır.',
      ],
      monitoringAndAccess: [
        'Periferik IV erişimi tromboflebitli ekstremiteden DEĞİL, karşı sağlam ekstremiteden geniş proksimal venle kur!',
        'Tromboflebitli alanın üzerine NIBP manşonu, sıkı bant veya koter plağı yerleştirme.',
      ],
      ventilationFluidPosition: [
        'Övolemi, normotermi ve etkilenen bacakta turnike/Esmarch bandajından kaçınma; bacak bası noktalarını yumuşak destekle koru.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Tromboflebitin proksimale ilerlemesi (yeni uyluk/kasık hassasiyeti, bacak şişliği) veya PE belirtileri (ani dispne, plöritik ağrı, taşikardi) açısından izlem; şüphede derhal tekrar Venöz Doppler!',
      ],
      analgesiaStrategy: [
        'Parasetamol + lokal soğuk/ılık kompres (antikoagülanla çift kanama riski yapan ek sistemik NSAİİ’lerden kaçın!).',
      ],
      delayedComplicationsAndResumeMeds: [
        '45 günlük Fondaparinuks / Rivaroksaban tedavisine cerrahi hemostaz sağlanınca (genellikle 12–24 saatte) kesintisiz devam edilir; steril IV kateter flebitini önlemek için ameliyathane/servis periferik damar yolları günlük kızarıklık/hassasiyet açısından kontrol edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'svt-calisto-surprise-summary',
      title: 'Kanıt Özeti: CALISTO & SURPRISE Çalışmaları ve Özel SVT Formları (Mondor / Trousseau)',
      badge: 'RKÇ & Özel Formlar',
      tone: 'indigo',
      items: [
        'CALISTO (Decousus et al., NEJM 2010; n=3.002): ≥ 5 cm izole alt ekstremite SVT’sinde 45 gün Fondaparinuks 2,5 mg SC, plaseboya kıyasla DVT/PE/yayılım/ölüm bileşiğini %5,9’dan %0,9’a (%85 rölatif azalma!) majör kanamayı artırmadan düşürdü.',
        'SURPRISE (Beyer-Westendorf et al., Lancet Haematol 2017; n=472): Yüksek riskli SVT’de oral Rivaroksaban 10 mg/gün’ün 45 gün Fondaparinuks 2,5 mg’a non-inferior olduğu gösterildi.',
        'Mondor Hastalığı: Göğüs duvarı (torakoepigastrik ven) veya peniste nadir yüzeyel tromboflebit — genellikle benign ve kendini sınırlayıcıdır ancak meme cerrahisi/malignite sonrası görülebilir.',
      ],
    },
  ],
  quickChecklist: [
    'Alt ekstremite SVT’sinde bilateral Kompresyon Venöz Doppler USG görüldü (gizli DVT %20–25 ve SFJ/SPJ < 3 cm dışlandı!)',
    'Septik/süpüratif tromboflebit (ateş/püy/S. aureus) dışlandı — varsa elektif cerrahi ve nöroaksiyel blok MUTLAK yasaklandı',
    'CALISTO Fondaparinuks (2,5 mg → ASRA 36–42 sa!) veya SURPRISE Rivaroksaban (10 mg → 24–48 sa) kesme süreleri eGFR ile doğrulandı',
    'Etkilenen ekstremiteden IV kateter, NIBP manşonu, turnike ve Esmarch bandajı dışlandı',
    'Gezici (Trousseau) karakter varsa yüksek malignite/VTE profilaksisi ve post-op 45 günlük tedaviye devam planlandı',
  ],
  contextualLinks: [
    {
      label: 'Derin Ven Trombozu (DVT) & Venöz Tromboembolizm (SFJ < 3 cm & PE Yönetimi)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Venöz',
    },
    {
      label: 'Alt Ekstremite Kronik Venöz Hastalığı — CVI (Varis, CEAP & Cilt Koruması)',
      href: '#arac=comorbidities&sub=chronic-venous-disease',
      badge: 'Venöz',
    },
    {
      label: 'Buerger Hastalığı — TAO (%40 Gezici Yüzeyel Tromboflebit & Nikotin Yasağı)',
      href: '#arac=comorbidities&sub=buerger-disease',
      badge: 'Vasküler',
    },
    {
      label: 'Antitrombotik & Rejyonal Matris (ASRA 2025 · Fondaparinuks 36–42 sa!)',
      href: '#arac=preop&sub=antithrombotic-matrix',
      badge: 'ASRA',
    },
    {
      label: 'Fondaparinuks Protokolü (CALISTO 2,5 mg & Uzun Yarı Ömür Uyarısı)',
      href: '#tedavi=fondaparinux',
      badge: 'İlaç',
    },
    {
      label: 'Rivaroksaban Protokolü (SURPRISE 10 mg & ASRA Süreleri)',
      href: '#tedavi=rivaroxaban',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Kakkos SK, Gohel M, Baekgaard N, et al. European Society for Vascular Surgery (ESVS) 2021 Clinical Practice Guidelines on the Management of Venous Thrombosis. Eur J Vasc Endovasc Surg. 2021;61(1):9-82.',
      type: 'guideline',
      note: 'SVT’de zorunlu Doppler USG, < 5 cm / ≥ 5 cm / SFJ < 3 cm 3-basamaklı tedavi algoritması ve 45 günlük antikoagülasyon önerisi.',
    },
    {
      citation:
        'Decousus H, Prandoni P, Mismetti P, et al. (CALISTO Study Group). Fondaparinux for the treatment of superficial-vein thrombosis in the legs. N Engl J Med. 2010;363(13):1222-1232 & Beyer-Westendorf J, et al. (SURPRISE). Lancet Haematol. 2017.',
      type: 'trial',
      note: '≥ 5 cm SVT’de 45 gün Fondaparinuks 2,5 mg ve oral Rivaroksaban 10 mg etkinliğini kanıtlayan dönüm noktası RKÇ’ler.',
    },
    {
      citation:
        'Kopp SL, Vandermeulen E, McBane RD, et al. ASRA 2025 Regional Anesthesia Antithrombotic Guidelines & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Superficial Thrombophlebitis.',
      type: 'textbook',
      note: 'Fondaparinuks 36–42 saat nöroaksiyel kesme kuralı, septik tromboflebitte epidural apse riski ve Trousseau sendromu.',
    },
  ],
};
