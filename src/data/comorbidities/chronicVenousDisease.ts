import { ComorbidityDefinition } from '../../types/comorbidities';

export const chronicVenousDisease: ComorbidityDefinition = {
  id: 'chronic-venous-disease',
  name: 'Alt Ekstremite Kronik Venöz Hastalığı (CVI — Variköz Venler, CEAP C1–C6, Venöz Ülser & Post-Trombotik Sendrom)',
  englishName:
    'Lower Extremity Chronic Venous Disease (CVI — Varicose Veins, CEAP C1–C6, Venous Leg Ulcer & Post-Thrombotic Syndrome) — Mixed Arterial-Venous Ulcer ABI Trap, Fragile Skin/Tourniquet/IV Care, Venous Pooling Hypotension, Infected C6 Prosthesis Deferral & Tumescent Lidocaine LAST',
  shortCode: 'Kronik Venöz Hastalık (CVI)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['hematolojik_onkolojik'],
  isOrphan: false,
  aliases: [
    'Kronik Venöz Hastalık',
    'Kronik Venöz Yetmezlik',
    'KVY',
    'CVI',
    'Lower Extremity Chronic Venous Disease',
    'Chronic Venous Insufficiency',
    'Variköz Venler',
    'Varis',
    'CEAP Sınıflaması',
    'Venöz Ülser',
    'Staz Dermatiti',
    'Lipodermatoskleroz',
    'Post-Trombotik Sendrom',
    'PTS',
    'Tümesan Anestezi',
    'Köpük Skleroterapi',
  ],
  tags: [
    { label: 'Aktif Enfekte C6 Venöz Ülser → Elektif Protez / İmplant Cerrahisini ERTELE (Bakteriyemi!)', tone: 'rose' },
    { label: 'Karışık Arteriyovenöz Ülser Tuzağı: ABI < 0,5–0,6’da Sıkı Kompresyon Çorabı = AYAK NEKROZU!', tone: 'amber' },
    { label: 'Varisli / Lipodermatosklerotik Bacaktan IV, Turnike & Koter Plağı ✕ (Yırtık & Masif Hematom!)', tone: 'indigo' },
    { label: 'Yüksek Spinalde Venöz Göllenme Hipotansiyonu · Tümesan Lidokain Geç LAST · ESVS 2022 CVD', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESVS 2022 Chronic Venous Disease · CEAP 2020 Revizyonu · Stoelting’s 8e · ASRA LAST Kılavuzu',
  summary:
    'Alt Ekstremite Kronik Venöz Hastalığı (CVD / Kronik Venöz Yetmezlik — CVI), venöz kapak yetmezliği veya geçirilmiş DVT sonrası venöz tıkanıklığa (Post-Trombotik Sendrom — PTS) bağlı gelişen kronik venöz hipertansiyon spektrumudur (CEAP C1 telenjiektaziden C6 aktif venöz ülsere kadar). Günlük pratikte sık görülen bu komorbidite non-vasküler cerrahide beş somut anestezi riski taşır: (1) Aktif enfekte/selülitli C6 venöz ülser sistemik bakteriyemi kaynağıdır → elektif eklem protezi, kalp kapağı veya sentetik greft cerrahisi enfeksiyon iyileşene dek ERTELENİR; (2) Venöz ülserli/ödemli hastaların %15–20’sinde eşlik eden Periferik Arter Hastalığı (karışık arteriyovenöz hastalık) vardır — distal nabız/ABI doğrulanmadan sıkı varis çorabı veya elastik bandaj uygulanması ABI < 0,5–0,6 hastada AYAK NEKROZU yapar!; (3) İnce duvarlı varisler ve kağıt inceliğindeki lipodermatosklerotik/staz dermatitli cilt, alt ekstremite IV kanülasyonu, pnömatik turnike, koter plağı veya yapışkan örtü altında kolayca yırtılıp masif hematom/cilt laserasyonu (skin tear) ve yüzeyel tromboflebit oluşturur; (4) İleri bilateral varisleri olan hastalarda tek-doz yüksek spinal veya ani ters Trendelenburg pozisyonu bacaklarda şiddetli venöz göllenme yaparak belirgin preload düşüşü ve hipotansiyon yaratır; (5) Artmış VTE (Caprini) riski ve venöz ablasyon/skleroterapi geçiren hastalarda yüksek hacimli tümesan Lidokain (geç 4–12 saat LAST pik!) ile PFO’lu hastalarda köpük skleroterapi gaz embolisi farkındalığıdır.',
  redFlagBanner: {
    title: 'KRONİK VENÖZ HASTALIK 5 MUTLAK KURALI — C6 ENFEKTE ÜLSER, ABI < 0,5 KOMPRESYON YASAĞI, CİLT/IV/TURNİKE KORUMASI, VENÖZ GÖLLENME VE TÜMESAN LAST',
    message:
      '1) AKTİF ENFEKTE / SELÜLİTLİ C6 VENÖZ ÜLSERİ OLAN HASTADA ELEKTİF EKLEM PROTEZİ, VASKÜLER GREFT VEYA İMPLANT CERRAHİSİ ERTELENİR (YÜKSEK PROTEZ ENFEKSİYONU RİSKİ!)! 2) VENÖZ ÜLSERLİ HASTALARIN %15–20’SİNDE EŞLİK EDEN PAD VARDIR — DİSTAL NABIZ / ABI KONTROLÜ YAPILMADAN SIKI KOMPRESYON ÇORABI TAKMA (ABI < 0,5–0,6’DA AYAK İSKEMİSİ VE NEKROZ)! 3) VARİKÖZ VENLİ VEYA LİPODERMATOSKLEROTİK (C4–C6) BACAKTAN PERİFERİK IV KATETER TAKMA, KOTER PLAĞI YAPIŞTIRMA VE ÜZERİNE PNÖMATİK TURNİKE KOYMA — MASİF HEMATOM, CİLT YIRTIĞI VE TROMBOFLEBİT YAPAR! 4) ŞİDDETLİ BİLATERAL VARİSTE YÜKSEK SPİNAL ANESTEZİ VEYA ANİ TERS TRENDELENBURG BACAKLARDA AĞIR VENÖZ GÖLLENMEYLE ANİ HİPOTANSİYON YAPAR! 5) VENÖZ ABLASYONDA YÜKSEK HACİMLİ TÜMESAN LİDOKAİNİN PİK PLAZMA DÜZEYİ 4–12 SAAT SONRA (GEÇ LAST!) OLUŞUR; KÖPÜK SKLEROTERAPİ İSE PFO’DA PARADOKSAL GAZ EMBOLİSİ YAPABİLİR!',
  },
  cockpitHighlights: [
    {
      label: 'CEAP C6 & Enfeksiyon',
      value: 'Enfekte C6 → Protez ERTELE!',
      detail: 'C4 lipodermatoskleroz · C6 aktif ülser! Pürülan/selülitli bacak ülseri protez enfeksiyonu & nöroaksiyel riski taşır.',
      tone: 'rose',
    },
    {
      label: 'Karışık PAD & Kompresyon',
      value: 'ABI < 0,5–0,6 → Varis Çorabı ✕!',
      detail: 'Venöz ülserlerin %15–20’sinde eşlik eden PAD var! Kompresyon çorabı/bandaj öncesi mutlaka distal nabız/ABI bak!',
      tone: 'amber',
    },
    {
      label: 'Cilt · IV · Turnike Koruması',
      value: 'Varisten IV ✕ · Silikon Bant',
      detail: 'İnce varis duvarı yırtılır (hematom!); koter plağını ve yapışkan bantları sağlıklı proksimal/uyluk cildine yerleştir.',
      tone: 'indigo',
    },
    {
      label: 'Preload · VTE · Tümesan',
      value: 'Venöz Göllenme · Caprini · Geç LAST',
      detail: 'Yüksek spinalde preload düşer (bacak elevasyonu!). PTS’de yüksek DVT riski · Tümesan Lidokain 4–12 sa geç LAST!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Kronik Venöz Hipertansiyon & CEAP Sınıflaması (C0–C6): Normalde bacak baldır kas pompası ve tek yönlü venöz kapaklar kanı kalbe taşır. Primer kapak yetmezliği (varisler, obezite, gebelik, uzun ayakta kalma) veya sekonder post-trombotik kapak yıkımı (geçirilmiş DVT → Post-Trombotik Sendrom [PTS]) ayakta dururken venöz basıncın düşmesini engeller. Kronik yüksek venöz basınç kapiller sızıntı, ödem (C3), hemosiderin pigmentasyonu/staz dermatiti/lipodermatoskleroz (C4) ve iyileşmeyen medial malleol ülserlerine (C5–C6) yol açar.',
    'Karışık Arteriyovenöz Hastalık Tuzağı (%15–20): Yaşlı, diyabetik veya sigara içen kronik venöz ülserli hastaların %15–20’sinde eş zamanlı aterosklerotik Periferik Arter Hastalığı (PAD) mevcuttur. "Venöz ödemi/varisi var" diyerek ABI kontrol etmeden yüksek basınçlı (30–40 mmHg) kompresyon çorabı veya elastik bandaj sarmak, ABI < 0,5–0,6 olan hastada cilt ve ayak parmağı nekrozuna neden olur!',
    'Venöz Göllenme & Preload Etkisi: İleri derecede genişlemiş bilateral alt ekstremite varislerinde bacak venöz kapasitansı ciddi biçimde artmıştır. Tek-doz spinal anestezi (sempatoliz) veya ani ters Trendelenburg pozisyonunda yüzlerce mililitre kan alt ekstremitede göllenerek beklenenden daha derin hipotansiyon yaratabilir — hafif bacak elevasyonu (10–15°), elastik destek (PAD dışlandıysa!) ve kontrollü kristaloid/Fenilefrin hızla düzeltir.',
    'Tümesan Lokal Anestezi (EVLA / RFA) Geç LAST Farmakokinetiği & Köpük Skleroterapi: Endovenöz termal ablasyonlarda kullanılan çok seyreltilmiş (%0,05–0,1) Adrenalinli tümesan Lidokain solüsyonunda maksimum doz literatürde 35–55 mg/kg’a dek çıkabilse de emilim çok yavaştır ve plazma pik konsantrasyonu işlemden 4–12 saat sonra (hasta evine veya servise döndükten sonra!) ortaya çıkabilir — geç LAST uyanıklığı şarttır! Köpük skleroterapide ise PFO’lu hastalarda nadir de olsa paradoksal hava/gaz embolisine bağlı geçici görme bozukluğu, migren veya TİA/inme bildirilmiştir.',
  ],
  severityClassification: {
    title: 'CEAP Klinik Evrelerine (C1–C6) Göre Perioperatif Anestezi Yaklaşımı (ESVS 2022)',
    rows: [
      {
        stage: 'CEAP C1–C2 (Telenjiektazi / Komplike Olmayan Variköz Venler)',
        criteria:
          'Görünür genişlemiş yüzeyel venler (> 3 mm), cilt değişikliği veya ülser yok; hafif artmış Caprini VTE puanı (+1).',
        anestheticImplication:
          'Elektif cerrahiye güvenle alınır. Üst ekstremiteden IV erişim, standart VTE profilaksisi (elastik çorap/IPC + Caprini’ye göre DMAH) ve şiddetli bilateral variste spinal hipotansiyona dikkat.',
      },
      {
        stage: 'CEAP C3–C4 (Kronik Venöz Ödem · Staz Dermatiti · Hemosiderin · Lipodermatoskleroz)',
        criteria:
          'Gode bırakan ödem, sert/pigmente/ince kırılgan alt bacak cildi, kaşıntı/ekzema; sıklıkla geçirilmiş DVT (Post-Trombotik Sendrom!).',
        anestheticImplication:
          'Cilt yırtığı (skin tear) ve gizli PTS/DVT riski! Alt bacaktan IV, yapışkan bant, koter plağı ve turnike KESİNLİKLE ✕! Distal nabız/ABI doğrulanmadan sıkı çorap/IPC takma; pre-op DVT öyküsünü sorgula.',
      },
      {
        stage: 'CEAP C5–C6 (İyileşmiş [C5] veya Aktif Venöz Ülser [C6] — Enfeksiyon Yok vs Selülit/Püy Var)',
        criteria:
          'Medial malleol çevresinde kronik açık venöz ülser; eksüda, kolonizasyon veya aktif selülit/enfeksiyon bulunabilir.',
        anestheticImplication:
          'Temiz, enfekte olmayan kronik C6 ülser acil/non-protez cerrahiye engel değildir (steril kapalı pansuman + IPC o bacakta ülser üzerine ✕!). AKTİF ENFEKTE / SELÜLİTLİ C6 ülserde ise elektif protez/eklem/kalp kapağı cerrahisi ERTELENİR!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Aktif Enfekte / Selülitli C6 Venöz Ülserde Elektif Protez / İmplant Cerrahisini Ertele!',
      content:
        'Pürülan akıntılı veya çevre selülitli bir alt bacak venöz ülseri S. aureus / Pseudomonas bakteriyemi kaynağıdır. Total diz/kalça protezi, vasküler greft veya kalp kapağı gibi implant cerrahileri enfeksiyon yara bakımı ve antibiyotikle kontrol altına alınana dek ertelenir (temiz, enfeksiyonsuz kronik ülser ise steril izole pansumanla non-protez cerrahiye engel değildir).',
    },
    {
      number: 2,
      title: 'Sıkı Varis Çorabı veya Elastik Bandaj Öncesi Distal Nabız / ABI Bak (Karışık PAD Tuzağı!)',
      content:
        'Kronik venöz hastalığı olan yaşlı/diyabetik hastaların %15–20’sinde eşlik eden PAD vardır. ABI < 0,5–0,6 olan karışık arteriyovenöz hastaya yüksek basınçlı (30–40 mmHg) kompresyon çorabı veya elastik bandaj uygulanması ayak iskemisi ve nekrozuna yol açar → her kompresyon öncesi nabız/Doppler kontrol et!',
    },
    {
      number: 3,
      title: 'Varisli ve Lipodermatosklerotik (C4–C6) Bacaktan IV Kateter, Koter Plağı ve Turnike Yasaktır!',
      content:
        'Variköz venler ince duvarlı ve yüksek basınçlıdır; kanülasyon sırasında kolayca patlayıp büyük hematom ve tromboflebit yapar, ayrıca yavaş akım nedeniyle indüksiyon ilaçlarının etkisi gecikir! Kırılgan staz dermatitli/lipodermatosklerotik alt bacağa koter dönüş plağı, agresif yapışkan örtü veya pnömatik turnike koymak derin cilt yırtıklarına (skin tear) ve iyileşmeyen yeni ülserlere neden olur.',
    },
    {
      number: 4,
      title: 'Şiddetli Bilateral Variste Venöz Göllenme Hipotansiyonu & Bacak Elevasyonu',
      content:
        'Tek-doz yüksek spinal anestezi veya ani ters Trendelenburg pozisyonu genişlemiş alt ekstremite venöz havuzunda ani kan göllenmesiyle preload’ı belirgin düşürebilir → indüksiyon/spinal öncesi övolemi sağla, cerrahi izin veriyorsa bacakları kalp seviyesinin hafif üstünde (10–15°) yumuşak yastıkla destekle (hem venöz dönüşü artırır hem stazı azaltır!).',
    },
    {
      number: 5,
      title: 'Post-Trombotik Sendrom (PTS) & VTE Riski: DVT Öyküsünü Sorgula, Sağlıklı Ciltte Profilaksi Kur!',
      content:
        'Ağır C3–C6 kronik venöz yetmezliği olan birçok hastanın altında geçirilmiş DVT (PTS) yatar → DVT/antikoagülan öyküsünü mutlaka sorgula, Caprini skoruna göre farmakolojik VTE profilaksisini (DMAH) planla; aktif ülserli veya ağır egzamalı bacakta IPC manşonu cildi zedeleyebileceğinden yalnızca sağlam cilt/bacakta kullan.',
    },
    {
      number: 6,
      title: 'Venöz Ablasyon / Skleroterapi Geçiren Hastada Geç Tümesan LAST (4–12 sa) & PFO Gaz Embolisi!',
      content:
        'Endovenöz termal ablasyonda (EVLA/RFA) kullanılan yüksek hacimli tümesan Lidokainin plazma piki 4–12 saat sonra gelişir (toplam dozu ≤ 35–55 mg/kg sınırında tut, %20 İntralipid hazır olsun ve taburculukta geç LAST belirtilerini anlat!). Köpük skleroterapide bilinen PFO varsa paradoksal gaz embolisine bağlı geçici görme bozukluğu/nörolojik semptomlar açısından uyanık ol.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Preload & Venöz Dönüş',
      direction: 'stable',
      target: 'Övolemi · Spinal/Ters Trendelenburg’da ani hipotansiyondan kaçın · Hafif bacak elevasyonu (10–15°)',
      rationale: 'Genişlemiş venöz kapasitans nedeniyle sempatoliz veya bacak sarkıtma sırasında belirgin venöz göllenme hipotansiyonu gelişebilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'ABI < 0,5–0,6 Olan Karışık Arteriyovenöz Hastada Sıkı Kompresyon Çorabı / Elastik Bandaj',
        detail: 'Zaten kritik düzeyde azalmış arteriyel perfüzyonu mekanik olarak kapatarak cilt/ayak nekrozuna yol açar.',
        alternative: 'Distal nabız/ABI doğrulanmadan kompresyon uygulama; PAD eşlik ediyorsa farmakolojik VTE profilaksisi',
      },
      {
        agent: 'Variköz / Lipodermatosklerotik (C4–C6) Bacaktan Periferik IV, Koter Plağı, Yapışkan Bant ve Turnike',
        detail: 'Masif venöz hematom, ilaç ekstravazasyonu/gecikmiş etki, tromboflebit ve iyileşmeyen cilt yırtığı (skin tear) oluşturur.',
        alternative: 'Üst ekstremiteden IV erişim, koter plağını sağlıklı uyluk/gövde cildine yerleştir, silikon/nazik sabitleyici kullan',
      },
      {
        agent: 'Aktif Enfekte C6 Ülser / Selülit Varlığında Elektif İmplant Cerrahisi veya Enfekte Bölgeye Komşu Blok',
        detail: 'Bakteriyemiyle protez enfeksiyonu ve blok bölgesinde enfeksiyon yayılımı riski taşır.',
        alternative: 'Önce yara bakımı + sistemik antibiyotikle enfeksiyonu temizle',
      },
    ],
    caution: [
      {
        agent: 'Tek-Doz Yüksek Spinal Anestezi (Şiddetli Bilateral Variste)',
        detail: 'Alt ekstremite venöz kapasitansında ani sempatolizle belirgin kan göllenmesi ve derin hipotansiyon yapabilir.',
        alternative: 'Ön hidrasyon + hazır Fenilefrin/Efedrin + hafif bacak elevasyonu (veya düşük doz titre spinal/periferik blok)',
      },
      {
        agent: 'Yüksek Hacimli Tümesan Lidokain (Venöz Termal Ablasyon — EVLA / RFA)',
        detail: 'Yavaş subkütan emilim nedeniyle toksik pik 4–12 saat sonra (geç LAST!) gelişebilir; özellikle yaşlı/karaciğer hastalığı/β-bloker altındaki hastada klirens azalır.',
        alternative: 'Adrenalinli seyreltilmiş formülde toplam dozu sıkı hesapla (≤ 35–55 mg/kg), İntralipid %20 hazır bulundur ve taburculuk uyarısı ver',
      },
      {
        agent: 'Aktif Venöz Ülserli veya Ağır Egzamalı Bacakta IPC Manşonu',
        detail: 'Mekanik sürtünme ve basınç kırılgan cildi soyup ülseri büyütebilir.',
        alternative: 'IPC’yi yalnızca sağlam kontralateral bacağa (veya steril bariyer altında uyluğa) uygula + farmakolojik VTE profilaksisi',
      },
    ],
    preferred: [
      {
        agent: 'Üst Ekstremite IV Erişim + Silikon Cilt Koruma + Hafif Bacak Elevasyonu (10–15°)',
        detail: 'Hem venöz stazı/ödemi hem de cilt yırtığı ve hematom komplikasyonlarını tamamen önler.',
      },
      {
        agent: 'Caprini Skoruna Uygun Farmakolojik VTE Profilaksisi (DMAH) + Erken Mobilizasyon',
        detail: 'Kronik venöz staz ve Post-Trombotik Sendrom hastalarında post-op DVT/PE nüksünü önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Venoaktif İlaçlar (Diosmin / Hesperidin — Daflon®, Kalsiyum Dobesilat)',
        action: 'continue',
        actionLabel: 'DEVAM (ÖNEMLİ ANESTEZİ ETKİLEŞİMİ YOK)',
        timing: 'Ameliyat sabahı devam edilebilir veya kısa ara verilmesinde sakınca yoktur',
        rationale: 'Önemli koagülasyon veya anestezik etkileşimi bulunmaz.',
      },
      {
        drugClass: 'Kronik Antikoagülanlar (Geçirilmiş DVT / Post-Trombotik Sendrom Nedeniyle DOAK / Warfarin)',
        action: 'individualize',
        actionLabel: 'VTE / PAUSE / ASRA KILAVUZUNA GÖRE YÖNET',
        timing: 'DVT/VTE monografındaki PAUSE ve ASRA 2025 sürelerine göre kes ve post-op hızla geri başla',
        rationale: 'PTS hastalarında nüks DVT riski yüksektir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Enfekte / Pürülan / Selülitli C6 Venöz Ülser — Elektif Protez / Eklem / Kapak Cerrahisi',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Yara Bakımı & Sistemik Antibiyotik!',
      detail: 'Bakteriyemi nedeniyle yüksek protez enfeksiyonu riski taşır.',
    },
    {
      condition: 'Eşlik Eden Yeni Tek Taraflı Bacak Şişliği / Akut DVT veya Proksimal Yüzeyel Tromboflebit Şüphesi',
      decision: 'defer',
      decisionLabel: 'ERTELE — Pre-Op Venöz Doppler USG ile Akut Trombozu Dışla!',
      detail: 'Kronik ödemin üzerine binmiş akut DVT gözden kaçırılırsa ameliyatta masif PE gelişebilir.',
    },
    {
      condition: 'Komplike Olmayan C1–C5 veya Temiz Enfeksiyonsuz Kronik C6 (Non-Protez Cerrahi)',
      decision: 'proceed',
      decisionLabel: 'CİLT, ABI & VTE ÖNLEMLERİYLE GÜVENLE DEVAM',
      detail: 'Üst ekstremite IV, koter/bant cilt koruması, ABI kontrolü, hafif bacak elevasyonu ve Caprini VTE profilaksisiyle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'CEAP evresi (C1–C6), geçirilmiş DVT/PE öyküsü (Post-Trombotik Sendrom!), aktif ülser/selülit varlığı ve antikoagülan kullanımı kaydedilir.',
        'Her iki ayakta distal nabız (dorsalis pedis / posterior tibial) muayenesi ile eşlik eden gizli PAD (karışık arteriyovenöz hastalık!) taranır.',
      ],
      diagnosticsAndLabs: [
        'Şüpheli tek taraflı yeni şişlikte Venöz Doppler USG (akut DVT dışlaması!); nabız alınamıyorsa kompresyon öncesi ABI ölçümü!',
        'Aktif enfekte C6 ülserde tam kan sayımı, CRP ve yara kültürü; antikoagülan alanlarda eGFR/INR.',
      ],
      optimizationAndConsults: [
        'Enfekte C6 ülserde protez cerrahisi öncesi dermatoloji/damar cerrahisi/enfeksiyon konsültasyonu ile yara optimizasyonu.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hem genel anestezi hem rejyonal anestezi (ASRA ve enfeksiyon dışlamasıyla) güvenle uygulanabilir; ileri bilateral variste yüksek spinalde venöz göllenme hipotansiyonuna karşı ön hidrasyon ve Fenilefrin hazır bulundurulur.',
      ],
      monitoringAndAccess: [
        'Periferik IV erişim daima üst ekstremiteden kurulur (varisli bacaktan ASLA!).',
        'Koter plağı ve yapışkan bantlar asla ince lipodermatosklerotik (C4) veya ödemli alt bacağa yapıştırılmaz — sağlıklı proksimal uyluk/gövde cildi seçilir!',
      ],
      ventilationFluidPosition: [
        'Bacaklar cerrahi izin veriyorsa 10–15° hafif elevasyonda yumuşak jel pedlerle desteklenir; uzun diz arkası (popliteal) basıdan, pnömatik turnikeden (C4–C6/büyük varis üzerinde!) ve uzun ters Trendelenburg’dan kaçınılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Erken mobilizasyon, bacak elevasyonu, Caprini’ye göre farmakolojik VTE profilaksisi ve cilt/ülser pansuman bütünlüğünün kontrolü.',
        'Tümesan Lidokainle venöz ablasyon geçiren hastalarda geç (4–12 saat) LAST uyarı belirtileri (ağız çevresi uyuşma, kulak çınlaması, metalik tat, ajitasyon) anlatılır.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (Parasetamol + uygun blok/titre opioid); antikoagülan veya böbrek/yaşlı eşlikli hastada NSAİİ’lerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Bacakta yeni ağrılı sert kord (post-op yüzeyel tromboflebit) veya yeni tek taraflı şişlik (DVT) gelişirse derhal Venöz Doppler USG yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'cvd-tumescent-and-foam-pearls',
      title: 'Venöz Girişim Özel İncileri: Tümesan Lidokain Geç LAST & Köpük Skleroterapi Gaz Embolisi',
      badge: 'Özel İnciler',
      tone: 'teal',
      items: [
        'Tümesan Lidokain (EVLA / RFA): Çok seyreltilmiş (%0,05–0,1) + Adrenalinli (1:1.000.000) solüsyonda maksimum güvenli doz genelde 35 mg/kg (bazı kılavuzlarda 55 mg/kg) kabul edilir; ancak yağ/subkütan dokudan yavaş emilim yüzünden plazma piki 4–12 saat SONRA oluşur → geç LAST riski için %20 İntralipid hazır tutulur ve hasta bilgilendirilir!',
        'Köpük Skleroterapi + PFO: Bilinen geniş PFO’lu hastalarda köpük skleroterapi sırasında sistemik dolaşıma geçen mikro-kabarcıklar geçici görme bozukluğu, skotom, migren atağı veya nadiren TİA/inme tetikleyebilir → bilinen semptomatik PFO’da köpük yerine sıvı sklerozan veya termal ablasyon tercih edilir.',
      ],
    },
  ],
  quickChecklist: [
    'CEAP evresi (C1–C6), geçirilmiş DVT/PTS öyküsü ve aktif ülser enfeksiyonu/selüliti değerlendirildi (enfekte C6 → protez ERTELE!)',
    'Kompresyon çorabı veya bandaj öncesi distal nabız / ABI kontrol edildi (ABI < 0,5–0,6’da sıkı kompresyon ✕!)',
    'Varisli / lipodermatosklerotik (C4–C6) bacaktan IV erişim, koter plağı, yapışkan bant ve pnömatik turnike dışlandı',
    'Şiddetli bilateral variste spinal/ters Trendelenburg venöz göllenme hipotansiyonuna karşı ön hidrasyon, Fenilefrin ve 10–15° bacak elevasyonu planlandı',
    'Caprini VTE profilaksisi (aktif C6 ülserde IPC o bacakta ✕!) ve venöz ablasyonda geç tümesan LAST (4–12 sa) farkındalığı sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Derin Ven Trombozu (DVT) & Venöz Tromboembolizm (PTS & Caprini VTE)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Venöz',
    },
    {
      label: 'Yüzeyel Tromboflebit — SVT (Varis Üzerinde Tromboz & SFJ < 3 cm)',
      href: '#arac=comorbidities&sub=superficial-thrombophlebitis',
      badge: 'Venöz',
    },
    {
      label: 'Periferik Arter Hastalığı — PAD (Karışık Arteriyovenöz Ülser & ABI < 0,5!)',
      href: '#arac=comorbidities&sub=peripheral-artery-disease',
      badge: 'Vasküler',
    },
    {
      label: 'Lokal Anestezik Sistemik Toksisitesi (LAST) — Acil Protokol',
      href: '#arac=emergencies&sub=last',
      badge: 'Acil Kriz',
    },
    {
      label: 'İntralipid %20 Protokolü (Geç Tümesan Lidokain LAST Kurtarma)',
      href: '#tedavi=intralipid',
      badge: 'İlaç',
    },
    {
      label: 'Enoksaparin Protokolü (Post-Op VTE Profilaksisi)',
      href: '#tedavi=enoxaparin',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'De Maeseneer MG, Kakkos SK, Aherne T, et al. European Society for Vascular Surgery (ESVS) 2022 Clinical Practice Guidelines on the Management of Chronic Venous Disease of the Lower Limbs. Eur J Vasc Endovasc Surg. 2022;63(2):184-267.',
      type: 'guideline',
      note: 'CEAP 2020 sınıflaması, karışık arteriyovenöz ülserde ABI < 0,5 kompresyon kontrendikasyonu, PTS yönetimi ve tümesan/skleroterapi güvenliği.',
    },
    {
      citation:
        'Lurie F, Passman M, Meisner M, et al. The 2020 update of the CEAP classification system and reporting standards. J Vasc Surg Venous Lymphat Disord. 2020;8(3):342-352.',
      type: 'guideline',
      note: 'Güncel CEAP C0–C6 klinik sınıflaması ve kronik venöz hastalık evrelemesi.',
    },
    {
      citation:
        'Neal JM, Neal EJ, Weinberg GL. ASRA Practice Advisory on Local Anesthetic Systemic Toxicity (LAST) & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Chronic Venous Disease.',
      type: 'textbook',
      note: 'Tümesan Lidokainin geç 4–12 saat plazma piki, kırılgan cilt/turnike koruması ve venöz göllenme hemodinamisi.',
    },
  ],
};
