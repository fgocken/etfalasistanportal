import { ComorbidityDefinition } from '../../types/comorbidities';

export const guillainBarreSyndrome: ComorbidityDefinition = {
  id: 'guillain-barre-syndrome',
  name: 'Guillain-Barré Sendromu (GBS · AIDP · ORPHA:2103)',
  englishName:
    'Guillain-Barré Syndrome (AIDP / AMAN / AMSAN / Miller Fisher · ORPHA:2103) — Succinylcholine Hyperkalemia Ban, Autonomic Storm, Vagal Asystole & 20/30/40 Intubation Rule',
  shortCode: 'Guillain-Barré (GBS)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler',
  secondaryCategories: ['solunum', 'kardiyovaskuler'],
  isOrphan: true,
  orphaCode: 'ORPHA:2103',
  aliases: [
    'Guillain-Barré Sendromu',
    'Guillain-Barre Sendromu',
    'Guillain-Barré Syndrome',
    'GBS',
    'AIDP',
    'AMAN',
    'AMSAN',
    'Miller Fisher Sendromu',
    'ORPHA:2103',
    'Akut İnflamatuvar Demiyelinizan Polinöropati',
    'Otonomik Disfonksiyon',
    'Disotonomi',
    '20 30 40 Kuralı',
    'Plazmaferez',
    'IVIG',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:2103) · Akut İmmün Poliradikülonöropati (AIDP / AMAN / Miller Fisher)', tone: 'indigo' },
    { label: 'SÜKSİNİLKOLİN KESİNLİKLE ✕ (Ölümcül Hiperkalemi!) · Non-Depolarizan NMB Aşırı Duyarlılığı!', tone: 'rose' },
    { label: 'Otonomik Fırtına (%65 · Vagal Asistoli & Labil KB) · 20/30/40 Kuralı (NIV Güvensiz!)', tone: 'amber' },
    { label: 'EAN/PNS GBS Kılavuzu 2023 · OrphanAnesthesia · IVIG / PLEX · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Kılavuz & Öksüz Hastalık · EAN/PNS GBS Kılavuzu 2023 · OrphanAnesthesia (ORPHA:2103) · Stoelting’s 8e · Miller’s 10e',
  summary:
    'Guillain-Barré Sendromu (GBS; ORPHA:2103), sıklıkla enfeksiyon sonrası (Campylobacter jejuni, CMV, EBV, viral enfeksiyonlar) gelişen, periferik sinir kökleri ve miyelin/aksona karşı immün yanıtla seyreden akut progresif bir poliradikülonöropatidir (AIDP, AMAN/AMSAN, Miller Fisher varyantı). Perioperatif ve yoğun bakım yönetiminde dört ölümcül tehlike öne çıkar: (1) Denervasyona bağlı ekstrajonksiyonel asetilkolin reseptör (AChR) up-regülasyonu nedeniyle Süksinilkolin KESİNLİKLE YASAKTIR — dakikalar içinde refrakter hiperkalemik kardiyak arrest oluşturur ve bu risk akut faz sonrası haftalar–aylarca devam eder; (2) Olguların ~%65’inde görülen şiddetli otonomik disfonksiyon (disotonomi) — paroksismal hipertansiyon fırtınaları ile ani derin hipotansiyon arasında sert dalgalanmalar, denervasyon süpersensitivitesi ve laringoskopi/trakeal aspirasyon sırasında ani vagal asistoli (invaziv arter + kısa etkili titre ajanlar + hazır Atropin/pacing!); (3) Olguların %20–30’unda sessiz ilerleyen solunum kas felci — SpO₂ geç düşer, "20/30/40 kuralı" (FVC < 20 mL/kg, MIP < 30 cmH₂O, MEP < 40 cmH₂O) veya bulber güçsüzlükte NIV yerine erken kontrollü entübasyon gerekir; (4) Non-depolarizan NMB’lere aşırı duyarlılık (mümkünse NMB’siz teknik veya düşük doz Roküronyum + TOF + Sugammadeks) ile IVIG (tromboembolizm) ve Plazmaferez (geçici koagülopati/kolinesteraz düşüşü) etkileşimleridir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — SÜKSİNİLKOLİN YASAĞI, VAGAL ASİSTOLİ, 20/30/40 KURALI VE NMB AŞIRI DUYARLILIĞI',
    message:
      '1) SÜKSİNİLKOLİN KESİNLİKLE YASAKTIR! EKSTRAJONKSİYONEL AChR UP-REGÜLASYONU NEDENİYLE ANİ MASİF HİPERKALEMİ VE REFRAKTER VF / ARREST YAPAR — BU YASAK YALNIZCA AKUT FAZDA DEĞİL, DENERVASYON / GÜÇSÜZLÜK SÜRDÜĞÜ HAFTALAR–AYLAR BOYUNCA GEÇERLİDİR! 2) ŞİDDETLİ OTONOMİK DİSFONKSİYON (%65): LARİNGOSKOPİ VE TRAKEAL ASPİRASYON ANİ AĞIR BRADİKARDİ / ASİSTOLİ TETİKLEYEBİLİR; HİPERTANSİYON VE HİPOTANSİYON SANİYELER İÇİNDE YER DEĞİŞTİRİR → İNDÜKSİYON ÖNCESİ İNVAZİV ARTER + HAZIR ATROPİN / TRANSKUTANÖZ PACİNG + YALNIZCA KISA ETKİLİ TİTRE AJANLAR (ESMOLOL, NİKARDİPİN, DÜŞÜK DOZ NORADRENALİN / FENİLEFRİN)! 3) NON-DEPOLARİZAN NMB’LERE AŞIRI DUYARLILIK VARDIR → MÜMKÜNSE NMB VERME; ZORUNLUYSA %25–50 DOZ ROKÜRONYUM + KANTİTATİF TOF + SUGAMMADEKS! 4) SOLUNUM YETMEZLİĞİNDE SpO₂’NİN DÜŞMESİNİ BEKLEME ("20/30/40 KURALI" VEYA BULBER GÜÇSÜZLÜK → NIV GÜVENSİZDİR, ERKEN ENTÜBASYON YAP)!',
  },
  cockpitHighlights: [
    {
      label: 'Süksinilkolin Mutlak Yasak',
      value: 'Süksinilkolin ✕ (Hiperkalemi!)',
      detail: 'Ekstrajonksiyonel AChR artışı → ani VF/arrest! Haftalar–aylarca yasak! RSI gerekirse Roküronyum + Sugammadeks.',
      tone: 'rose',
    },
    {
      label: 'Otonomik Fırtına (%65)',
      value: 'Vagal Asistoli · Labil KB',
      detail: 'İnvaziv arter + hazır Atropin/pacing! Yalnızca kısa etkili titre ajanlar (Esmolol/Nikardipin/düşük doz NA).',
      tone: 'amber',
    },
    {
      label: 'Solunum & 20/30/40 Kuralı',
      value: 'FVC<20 · MIP<30 · MEP<40',
      detail: 'Bulber güçsüzlük veya tek nefeste < 20 sayım → NIV ✕, erken kontrollü entübasyon! SpO₂ geç düşer!',
      tone: 'indigo',
    },
    {
      label: 'NMB & IVIG / PLEX Etkisi',
      value: 'NMB %25–50 · PLEX INR!',
      detail: 'Non-depolarizan NMB aşırı duyarlılığı (TOF şart!). PLEX sonrası INR/fibrinojen düşer · IVIG’de DVT/PE riski!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'İmmün Aracılı Poliradikülonöropati ve Varyantlar: Enfeksiyon veya immün tetikleyici sonrası gelişen otoantikorlar (gangliozid antikorları: GM1, GD1a, GQ1b) periferik sinir miyelinini (AIDP — Avrupa/Türkiye’de en sık) veya doğrudan motor aksonu (AMAN/AMSAN — daha uzun düzelme!) hedef alır. Miller Fisher varyantında oftalmopleji, ataksi ve arefleksi; faringeal–servikal–brakiyal varyantta ise erken ağır bulber ve solunum felci öne çıkar. BOS’ta albüminositolojik disosiyasyon klasik olmakla birlikte ilk 1 haftada normal olabilir.',
    'Ekstrajonksiyonel AChR Up-Regülasyonu (Süksinilkolin Felaketi): Aksonal hasar ve fonksiyonel denervasyon günler içinde tüm iskelet kası membranında olgunlaşmamış (ekstrajonksiyonel) asetilkolin reseptörlerinin sayısını katlar. Depolarizan Süksinilkolin bu geniş kanalları aynı anda açarak serum K⁺ düzeyini saniyeler içinde 2–4 mEq/L fırlatır ve refrakter hiperkalemik arreste yol açar.',
    'Şiddetli Disotonomi ve Denervasyon Süpersensitivitesi (~%65): Afferent baroreseptör ve sempatik/parasempatik otonom liflerin tutulumu kan basıncı tamponlamasını yok eder. Hasta hem ani paroksismal hipertansiyon/taşikardi atakları hem de pozisyon değişimi veya küçük doz vazodilatörle derin hipotansiyon yaşar; vagal hiperreaktivite nedeniyle trakeal aspirasyon, öksürük veya laringoskopi anında ağır bradikardi, yüksek derece AV blok ve asistoli gelişebilir.',
    'Sessiz Solunum Kas Yorgunluğu ve Bulber Aspirasyon: Diyafram ve interkostal kas gücü azalırken hasta nefes darlığını geç fark eder ve SpO₂ ancak geç dönemde (atelektazi/şant ve hiperkapni derinleşince) düşer. Eşlik eden kraniyal sinir (IX, X, XII) tutulumu yutma ve öksürük refleksini bozarak sessiz aspirasyona yol açar; bu nedenle GBS’de NIV yerine erken elektif entübasyon hayat kurtarır.',
  ],
  severityClassification: {
    title: 'Guillain-Barré Sendromu Klinik Fazları ve Perioperatif Risk Katmanlaması',
    rows: [
      {
        stage: '1. Erken Progresif Faz (İlk 1–4 Hafta · Aktif Kötüleşme)',
        criteria:
          'Günler–saatler içinde yukarı doğru ilerleyen güçsüzlük, arefleksi, yeni başlayan IVIG/PLEX tedavisi, hızla değişen nörolojik ve solunumsal tablo',
        anestheticImplication:
          'EN YÜKSEK RİSK! Tüm elektif cerrahiler kesinlikle ertelenir! Yalnızca hayat kurtarıcı acillerde: Süksinilkolin ✕, invaziv arter, kısa etkili titre vazoaktifler, NMB’den kaçınma ve post-op entübe YBÜ!',
      },
      {
        stage: '2. Bulber Tutulum / Solunum Yetmezliği Fazı ("20 / 30 / 40 Kuralı")',
        criteria:
          'FVC < 20 mL/kg (veya > %30 düşüş), MIP < 30 cmH₂O, MEP < 40 cmH₂O, tek nefeste 20’ye sayamama, disfaji, zayıf öksürük veya ses kısıklığı',
        anestheticImplication:
          'ERKEN ENTÜBASYON ENDİKASYONU! NIV/BiPAP güvensizdir (aspirasyon + ani arrest!). Süksinilkolin ✕ — RSI gerekirse Roküronyum (düşük–orta doz + Sugammadeks hazır) veya derin Propofol/Remifentanil; aspirasyon/laringoskopi öncesi Atropin hazır!',
      },
      {
        stage: '3. Ağır Otonomik Disfonksiyon (Disotonomi) Fazı',
        criteria:
          'Labil tansiyon (ani > 200 mmHg ↔ < 70 mmHg), ciddi ortostatik çöküş, sinüs duraklaması / bradikardi / AV blok, ileus veya idrar retansiyonu',
        anestheticImplication:
          'EKSTREM KARDİYOVASKÜLER RİSK! Uzun etkili antihipertansif/beta-bloker KESİNLİKLE ✕ (saniyeler sonra derin şoka sokar!). İnvaziv arter, transkutanöz pacing pedleri yapışık, hazır Atropin ve yalnız kısa etkili titre Esmolol / Nikardipin / düşük doz Noradrenalin!',
      },
      {
        stage: '4. Plato / İyileşme ve Kronik Sekel Fazı (Haftalar–Aylar Sonra)',
        criteria:
          'Nörolojik ilerleme durmuş, otonomik stabilite sağlanmış, solunum bağımsız (FVC normal/stabil); rezidüel motor güçsüzlük veya tam iyileşme',
        anestheticImplication:
          'Elektif cerrahi değerlendirilebilir; ANCAK rezidüel zayıflık/denervasyon sürdüğü sürece Süksinilkolin hâlâ YASAKTIR! Non-depolarizan NMB’de düşük doz + kantitatif TOF kullan; nöraksiyel blok kararını hasta bazında verip belgele!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Süksinilkolin Kesinlikle Yasaktır — Hiperkalemik Arrest Riski Aylarca Sürer!',
      content:
        'GBS’de denervasyon sonrası kas zarında artan ekstrajonksiyonel AChR’ler nedeniyle Süksinilkolin saniyeler içinde ölümcül hiperkalemi ve refrakter VF/arrest yapar. Bu yasak yalnızca akut yatışta değil, motor güçsüzlük/denervasyon sürdüğü haftalar–aylar boyunca (ve tam iyileşmeden emin olunmayan tüm yakın geçmişli GBS öykülerinde!) mutlak geçerlidir. Acil RSI gerekirse Roküronyum (+ Sugammadeks) kullan!',
    },
    {
      number: 2,
      title: 'Non-Depolarizan NMB’lere Aşırı Duyarlılık: Mümkünse Verme, Zorunluysa Düşük Doz + TOF + Sugammadeks',
      content:
        'Denerve kaslar ve azalmış nöromusküler güvenlik marjı nedeniyle standart doz Roküronyum, Veküronyum veya Sisatrakuryum saatlerce süren derin blok ve ekstübasyon başarısızlığı yaratır. Mümkünse NMB’siz (Propofol + Remifentanil) entübasyon/idame yap; cerrahi için şartsa standart dozun %25–50’siyle başla, kantitatif TOF monitörizasyonuyla titre et ve TOFR ≥ 0,95 tam derlenmeyi Sugammadeks ile doğrula!',
    },
    {
      number: 3,
      title: 'Otonomik Fırtınada İnvaziv Arter + Yalnız Kısa Etkili Titre Ajanlar + Hazır Atropin / Pacing',
      content:
        'Disotonomili GBS hastasında uzun etkili beta-bloker veya antihipertansif vermek, hipertansiyon fırtınası birkaç dakika sonra spontan hipotansiyona döndüğünde derin şoka yol açar! İndüksiyon öncesi invaziv arter aç, hipertansiyonda yalnız kısa etkili Esmolol veya Nikardipin/Clevidipin, hipotansiyonda ise denervasyon süpersensitivitesini bilerek çok düşük doz Fenilefrin/Noradrenalin titre et. Laringoskopi ve trakeal aspirasyon öncesi Atropin çekili, ağır bradikardide transkutanöz pacing pedleri yapışık olsun!',
    },
    {
      number: 4,
      title: 'Solunum Takibinde “20 / 30 / 40 Kuralı” — Desatürasyonu Bekleme ve NIV’e Güvenme!',
      content:
        'SpO₂ ve kan gazı GBS’de çok geç bozulur. Seri yatak başı spirometride FVC < 20 mL/kg (veya > %30 düşüş), MIP < 30 cmH₂O, MEP < 40 cmH₂O, tek nefeste 20’ye sayamama veya bulber güçsüzlük (yutma/öksürük kaybı) saptandığında NIV/BiPAP ile vakit kaybetmeden erken kontrollü endotrakeal entübasyon yap!',
    },
    {
      number: 5,
      title: 'Nöraksiyel Anesteziyi Otomatik Uygulama — Bireyselleştir, Düşük Doz Seç ve Kayıt Altına Al',
      content:
        'Spinal/epidural anestezi GBS’de mutlak kontrendike olmasa da (özellikle gebe GBS hastasında başarıyla bildirilmiştir), üç önemli risk taşır: (1) Demiyelinize sinir köklerinde lokal anestezik nörotoksisitesine artmış duyarlılık (en düşük etkin konsantrasyon/doz kullan!); (2) Otonomik disfonksiyon zemininde sempatik blokajla katastrofik hipotansiyon; (3) PLEX sonrası geçici koagülopati veya rutin DVT profilaksisi (LMWH/UFH). Uygulamadan önce mevcut nörolojik muayeneyi ve koagülasyonu eksiksiz belgele!',
    },
    {
      number: 6,
      title: 'IVIG ve Plazmaferez (PLEX) Etkileşimleri ile DVT / Nöropatik Ağrı Yönetimini Planla',
      content:
        'Yakın zamanda Plazmaferez (PLEX) yapılmışsa geçici fibrinojen/pıhtılaşma faktörü kaybı (pre-op INR/aPTT/fibrinojen gör!) ve plazma kolinesteraz düşüşü (Mivakuryum ve ester lokal anesteziklerde uzama!) gelişir. IVIG alanlarda hiperviskozite, DVT/PE tromboemboli riski ve böbrek fonksiyonu izlenir. İmmobilize GBS hastasında mekanik + farmakolojik DVT profilaksisi ve erken multimodal nöropatik ağrı kontrolü şarttır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı ve Otonomik Dalgalanma Kontrolü',
      direction: 'avoid_swing',
      target: 'OAB 65–95 mmHg · Yalnız kısa etkili titre ajanlar (Esmolol / Nikardipin / düşük doz NA)',
      rationale:
        'Paroksismal hipertansiyon dakikalar içinde spontan hipotansiyona dönebilir; uzun etkili ajanlar refrakter şoka yol açar.',
    },
    {
      parameter: 'Kalp Hızı ve Vagal Asistoli Koruması',
      direction: 'up',
      target: 'KH ≥ 55–60/dk · Hazır IV Atropin (0,5–1 mg) · Ağır blokta transkutanöz/transvenöz pacing',
      rationale:
        'Aşırı vagal refleks laringoskopi ve trakeal aspirasyon sırasında ani sinüs duraklaması ve asistoli yapabilir.',
    },
    {
      parameter: 'Serum Potasyum ve NMB Güvenliği',
      direction: 'stable',
      target: 'Süksinilkolin ✕ · K⁺ 3,5–4,8 mEq/L · NMB gerekirse %25–50 doz + TOFR ≥ 0,95',
      rationale:
        'Ekstrajonksiyonel AChR artışı Süksinilkolinle ölümcül hiperkalemi, azalmış rezerv ise non-depolarizan NMB’de uzamış felç yapar.',
    },
    {
      parameter: 'Solunum Rezervi (Erken Entübasyon Eşikleri)',
      direction: 'up',
      target: 'FVC ≥ 20 mL/kg · MIP ≥ 30 cmH₂O · MEP ≥ 40 cmH₂O · Etkili öksürük/yutma',
      rationale:
        'Bu eşiklerin altı veya bulber güçsüzlük ani solunum arresti habercisidir; SpO₂ düşüşü beklenmez.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin — Mutlak Kontrendikasyon (Akut ve Subakut/İyileşme Fazı!)',
        detail:
          'Denerve iskelet kasındaki ekstrajonksiyonel AChR up-regülasyonu nedeniyle ani masif potasyum salınımı (> 7–9 mEq/L) ve refrakter VF/asistoli yapar.',
        alternative: 'RSI gerekirse Roküronyum (düşük–orta doz + el altında Sugammadeks) veya NMB’siz derin Propofol + Remifentanil.',
      },
      {
        agent: 'Uzun Etkili Antihipertansifler ve Uzun Etkili Beta-Blokerler (Otonomik Fırtınada)',
        detail:
          'Hipertansif atak dakikalar içinde derin hipotansiyona döndüğünde uzun etkili ajanlar geri döndürülemez kardiyovasküler kollaps oluşturur.',
        alternative: 'Dakikalar içinde kesilebilen IV Esmolol, Nikardipin veya Clevidipin infüzyonu.',
      },
      {
        agent: 'İndirekt Etkili Sempatomimetikler (Efedrin) ve Standart Yüksek Bolus Vazopresörler',
        detail:
          'Otonomik denervasyon süpersensitivitesi nedeniyle öngörülemez patlayıcı hipertansiyon fırtınası ve aritmi tetikleyebilir.',
        alternative: 'Çok düşük dozdan başlayarak invaziv arter eşliğinde titre edilen direkt etkili Fenilefrin veya Noradrenalin infüzyonu.',
      },
      {
        agent: 'Mivakuryum ve Ester Lokal Anestezikler (Yakın Zamanda Plazmaferez [PLEX] Yapıldıysa)',
        detail:
          'Plazmaferez plazma kolinesteraz (BChE) düzeyini belirgin düşürerek Mivakuryum bloğunu saatlerce uzatır.',
        alternative: 'NMB’siz teknik veya düşük doz Roküronyum (+ TOF + Sugammadeks) ya da Sisatrakuryum.',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Nöromusküler Blokerler (Roküronyum, Veküronyum, Sisatrakuryum)',
        detail:
          'Azalmış nöromusküler rezerv nedeniyle belirgin aşırı duyarlılık! Yalnızca cerrahi olarak zorunluysa normal dozun %25–50’siyle başla, kantitatif TOF ile izle ve Roküronyum kullanıldıysa Sugammadeks ile tam derlenme (TOFR ≥ 0,95) sağla!',
      },
      {
        agent: 'Nöraksiyel Anestezi (Spinal / Epidural — Özellikle Disotonomi veya PLEX Sonrası)',
        detail:
          'Demiyelinize köklerde lokal anestezik nörotoksisitesi duyarlılığı, sempatik blokajla derin hipotansiyon ve PLEX/LMWH kanama riski! Uygulanacaksa koagülasyon/fibrinojen doğrulanmalı, yavaş titre düşük konsantrasyonlu epidural tercih edilmeli ve pre-op nörolojik durum kayıt altına alınmalıdır.',
      },
      {
        agent: 'Yüksek Doz Propofol Bolusu ve Hızlı Pozisyon Değişimi (Ters Trendelenburg / Oturur)',
        detail:
          'Baroreseptör refleks kaybı nedeniyle standart indüksiyon bolusu veya baş yukarı eğim ani derin hipotansiyon yaratır → yavaş titre indüksiyon (Etomidat veya düşük doz Propofol + Remifentanil) ve önceden sıvı/düşük doz vazopresör hazır!',
      },
      {
        agent: 'Neostigmin (Ağır Vagal Hiperreaktivite / Bradikardi Varsa)',
        detail:
          'Antikolinesteraz muskarinik etkiyle ağır bradikardi/asistoli riskini artırabilir → Roküronyum döndürmede Sugammadeks çok daha güvenlidir!',
      },
    ],
    preferred: [
      {
        agent: 'NMB’siz Genel Anestezi (Propofol / Etomidat + Remifentanil + Sevofluran)',
        detail:
          'Kas gevşetici aşırı duyarlılığını ve rezidüel blok riskini tamamen ortadan kaldırır; hızlı uyanma sağlar.',
      },
      {
        agent: 'Düşük Doz Roküronyum + Kantitatif TOF + Sugammadeks (NMB veya RSI Zorunluysa)',
        detail:
          'Süksinilkolin olmadan güvenli hızlı entübasyon ve Neostigmin’in vagal bradikardi riski olmadan güvenilir tam derlenme sunar.',
      },
      {
        agent: 'Kısa Etkili Titre Vazoaktifler (Esmolol · Nikardipin · Düşük Doz Noradrenalin / Fenilefrin) + Hazır Atropin',
        detail:
          'Saniyeler içinde yön değiştiren GBS otonomik fırtınasında en güvenli hemodinamik kontrolü sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'İntravenöz İmmünoglobulin (IVIG — 0,4 g/kg/gün × 5 gün)',
        action: 'continue',
        actionLabel: 'TEDAVİYİ KESME — TROMBOEMBOLİ, HACİM VE BÖBREK İZLE',
        timing: 'İnfüzyon takvimi nörolojiyle koordine edilerek sürdürülür; acil cerrahi sonrası PLEX yapılmaz (IVIG’yi yıkar!).',
        rationale: 'GBS’de birinci basamak hastalık modifiye edici tedavidir; hiperviskozite/DVT/PE ve ABH açısından yakın izlem gerekir.',
      },
      {
        drugClass: 'Plazmaferez (PLEX — 5 Seans)',
        action: 'individualize',
        actionLabel: 'SEANS SONRASI INR / FİBRİNOJEN / KALSİYUM KONTROL ET',
        timing: 'Cerrahi öncesinde son PLEX seansı zamanı öğrenilir; hipofibrinojenemi (< 150 mg/dL) ve iyonize hipokalsemi (sitrat!) düzeltilir.',
        rationale: 'PLEX geçici pıhtılaşma faktörü kaybı, hipokalsemi ve plazma kolinesteraz düşüşü yapar.',
      },
      {
        drugClass: 'Nöropatik Ağrı İlaçları (Gabapentin, Pregabalin, Karbamazepin) & DVT Profilaksisi (LMWH / UFH)',
        action: 'continue',
        actionLabel: 'NÖROPATİK AĞRIYI SÜRDÜR · ANTİKOAGÜLANI CERRAHİ / NÖRAKSİYEL ZAMANA GÖRE AYARLA',
        timing: 'Gabapentin/Pregabalin kesilmez (post-op sedasyon etkisini hesaba kat!); LMWH/UFH nöraksiyel blok zamanlamasına (12–24 sa) göre yönetilir.',
        rationale: 'GBS hastalarının %50–80’inde şiddetli radiküler/nöropatik ağrı ve yüksek DVT/PE riski vardır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Progresif Faz (İlk 1–4 Hafta), Aktif Solunum Kötüleşmesi veya Ağır Disotonomi',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF CERRAHİLERİ KESİNLİKLE ERTELE',
      detail:
        'Nörolojik plato, otonomik stabilizasyon ve solunum güvenliği sağlanmadan hiçbir elektif ameliyat yapılmaz.',
    },
    {
      condition: 'Yakın Plazmaferez (PLEX) Sonrası Düzeltilmemiş Koagülopati (Fibrinojen < 150 mg/dL / INR ↑) veya Hipokalsemi',
      decision: 'defer',
      decisionLabel: 'KOAGÜLASYON VE Ca²⁺ DÜZELENE DEK ERTELE (ACİLDE REPLASE ET)',
      detail:
        'PLEX sonrası geçici faktör/fibrinojen eksikliği perioperatif kanama ve nöraksiyel hematom riskini artırır.',
    },
    {
      condition: 'Stabil İyileşme / Kronik Sekel Fazında (FVC Stabil, Otonomik Labilite Yok) Elektif Cerrahi',
      decision: 'proceed',
      decisionLabel: 'SÜKSİNİLKOLİN YASAĞI VE DÜŞÜK DOZ NMB PROTOKOLÜYLE DEVAM',
      detail:
        'Rezidüel güçsüzlük sürdüğü sürece Süksinilkolin kesinlikle kullanılmaz; kantitatif TOF ve yakın post-op solunum takibiyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'GBS alt tipini (AIDP, AMAN/AMSAN, Miller Fisher), semptom başlangıç gününü, ilerleme hızını (aktif kötüleşme mi, plato/iyileşme mi?) ve IVIG / PLEX tedavi durumunu ayrıntılı belgele.',
        'Solunum ve bulber fonksiyonu yatak başı test et: FVC (mL/kg), MIP, MEP, tek nefeste sayma (≥ 20?), öksürük gücü, ses kısıklığı, yutma güçlüğü, sekresyon birikimi ve boyun fleksiyon gücü (diyafram gücüyle koreledir!).',
        'Otonomik disfonksiyon taraması: Son 24–48 saatteki tansiyon dalgalanmaları, ortostatik hipotansiyon, dinlenme taşikardisi veya aspirasyonla tetiklenen bradikardi/duraklama atakları, ileus/gastroparezi (dolu mide / aspirasyon riski!).',
        'Bazal motor ve duyu muayenesini ayrıntılı kaydet (özellikle bölgesel/nöraksiyel anestezi düşünülüyorsa medikolegal ve klinik takip açısından zorunludur!).',
      ],
      diagnosticsAndLabs: [
        'Seri Yatak Başı Spirometri (FVC, MIP, MEP) + oda havası SpO₂ (+ solunumsal sınırda vakada AKG).',
        '12 Derivasyonlu EKG (QT uzaması, T dalga inversiyonu, sinüs taşikardisi, AV blok veya nadir Takotsubo kardiyomiyopatisi!) ve ağır disotonomide Transtorasik EKO.',
        'Laboratuvar: Serum K⁺ (bazal hiperkalemi?), Na⁺ (GBS’de SIADH kaynaklı hiponatremi %10–25 sıktır!), iyonize Ca²⁺ ve Mg²⁺; PLEX aldıysa PT/INR, aPTT, fibrinojen; IVIG aldıysa kreatinin/eGFR ve hemogram.',
      ],
      optimizationAndConsults: [
        'Nöroloji ve YBÜ koordinasyonu: Elektif olmayan tüm orta–ağır vakalarda postoperatif YBÜ yatağı önceden kesinleştirilir.',
        'Bulber güçsüzlük veya gastroparezi/ileus varsa tam "dolu mide" aspirasyon önlemleri uygulanır (Süksinilkolin ✕!).',
        'Yüksek DVT/PE riski nedeniyle aralıklı pnömatik kompresyon (IPC) ve uygun antikoagülasyon planı doğrulanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel Anestezi (Akut/Orta–Ağır GBS ve Acil Cerrahilerde 1. Tercih): Süksinilkolin ✕, mümkünse NMB’siz (Propofol/Etomidat + Remifentanil + Sevofluran) veya düşük doz Roküronyum + TOF + Sugammadeks.',
        'Nöraksiyel / Rejyonal Anestezi: Mutlak yasak değildir ancak akut disotonomi, PLEX koagülopatisi veya aktif LMWH’de kaçınılır; seçilmiş stabil veya gebe olguda çok dikkatli, düşük konsantrasyonlu titre epidural (+ invaziv arter + kayıtlı bazal muayene) düşünülebilir.',
      ],
      monitoringAndAccess: [
        'İndüksiyon Öncesi İnvaziv Arteriyel Kateterizasyon: Otonomik disfonksiyonu olan veya orta–ağır tüm GBS hastalarında saniyeler içinde gelişen hipertansiyon/hipotansiyon dalgalarını yakalamak için ZORUNLUDUR!',
        'Sürekli 5 derivasyonlu EKG, hazır defibrilatör + ağır bradikardi/AV blok öyküsünde yapışık transkutanöz pacing pedleri, çekili IV Atropin (0,5–1 mg) enjektörü!',
        'Kantitatif TOF nöromusküler monitör (NMB kullanılıyorsa zorunlu!), sürekli kapnografi, idrar sondası ve vücut ısısı monitörizasyonu.',
      ],
      airwayManagement: [
        'Gastroparezi/ileus ve bulber güçsüzlük nedeniyle aspirasyon riski yüksektir → hızlı seri indüksiyon (RSI) gerekirse KESİNLİKLE Süksinilkolin KULLANMA; Roküronyum (0,6–0,9 mg/kg — el altında Sugammadeks!) ile entübe et.',
        'Laringoskopi ve trakeal aspirasyon sırasında ani vagal bradikardi/asistoli gelişebilir → yeterli analjezi derinliği (Remifentanil/Fentanil + IV Lidokain) ve el altında hazır Atropin şarttır!',
        'Mevcut YBÜ trakeostomili veya uzun süreli entübe GBS hastasında tüp/kanül güvenliği ve nazik aspirasyon uygulanır.',
      ],
      inductionAndMaintenance: [
        'Yavaş, Kademeli Titre İndüksiyon: Baroreseptör kaybı nedeniyle hızlı Propofol bolusundan kaçın; Etomidat veya çok yavaş titre Propofol + Remifentanil kullan, önceden nazik sıvı yüklemesi ve hazır düşük doz Noradrenalin/Fenilefrin bulundur.',
        'Hipertansif Fırtınada: Derinleştirilmiş analjezi/anestezi + yalnız kısa etkili IV Esmolol veya Nikardipin/Clevidipin infüzyonu (asla uzun etkili antihipertansif verme!).',
        'İdamede NMB gerekmiyorsa hiç verme; gerekiyorsa normal dozun %25–50’siyle ve TOF kılavuzluğunda ilerle.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Akciğer koruyucu ventilasyon (VT 6–8 mL/kg PBW, PEEP 5 cmH₂O, normokapni); nazik trakeal aspirasyon (her aspirasyonda EKG hızını izle — vagal asistoli!).',
        'Pozisyonlama: Otonomik labilitede ani baş yukarı (ters Trendelenburg/oturur) pozisyon derin hipotansiyon yapar → tüm pozisyon değişimlerini çok yavaş ve arteriyel dalga formunu izleyerek yap; parezik ekstremitelerde sinir bası noktalarını özenle yastıkla!',
        'Sıvı Yönetimi: Övolemi (SIADH hiponatremisi varsa hipotonik sıvılardan kaçın, izotonik/dengeli kristalloid kullan!).',
      ],
      emergenceAndExtubation: [
        'AKUT / ORTA–AĞIR GBS’DE AMELİYATHANEDE EKSTÜBASYONU ZORLAMA! Solunum rezervi (FVC < 20 mL/kg), bulber güçsüzlük veya aktif disotonomi varsa hasta entübe şekilde YBÜ’ye alınır.',
        'Stabil / İyileşme Fazında Ekstübasyon Kriterleri: Tam uyanıklık, etkili öksürük/yutma, kantitatif TOFR ≥ 0,95 (tercihen Sugammadeks ile — Neostigmin vagal bradikardi yapabilir!) ve yeterli spontan FVC/tidal volüm.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Akut, subakut, bulber tutulumlu veya disotonomili tüm GBS hastaları postoperatif dönemde YBÜ’de sürekli EKG, arteriyel kan basıncı ve seri yatak başı FVC/MIP takibi altında izlenir.',
        'Erken postoperatif dönemde atelektazi, aspirasyon ve geç solunum yorgunluğu (ilk 24–48 saat!) açısından yakın gözetim şarttır.',
      ],
      analgesiaStrategy: [
        'Opioid koruyucu multimodal analjezi: Parasetamol + (böbrek/koagülasyon uygunsa) NSAİİ + devam eden nöropatik ağrı ajanları (Gabapentin/Pregabalin) + yalnızca çok dikkatli titre kısa etkili opioid (solunum depresyonu ve ileus artışı riski!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'DVT/PE Profilaksisi (Kritik!): İmmobilizasyon + IVIG hiperviskozitesi nedeniyle ameliyat sonrası cerrahi kanama izni çıkar çıkmaz LMWH/UFH ve aralıklı pnömatik kompresyon sürdürülür.',
        'IVIG / PLEX programına nöroloji ekibiyle kesintisiz devam edilir (unutma: IVIG sonrası PLEX yapılmaz!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'gbs-20-30-40-rule',
      title: '“20 / 30 / 40 Kuralı”, EGRIS ve Neden NIV/BiPAP Güvenli Değildir?',
      badge: 'Solunum Eşikleri',
      tone: 'indigo',
      items: [
        '20 / 30 / 40 Entübasyon Kuralı: Yatak başı spirometride FVC < 20 mL/kg (veya bazalden > %30 düşüş), Maksimum İnspiratuvar Basınç (MIP/NIF) < 30 cmH₂O (yani > −30 cmH₂O) veya Maksimum Ekspiratuvar Basınç (MEP) < 40 cmH₂O saptanması acil erken elektif entübasyon endikasyonudur!',
        'Yatak Başı Hızlı İpuçları: Tek nefeste 20’ye kadar sayamama (~FVC < 15–20 mL/kg göstergesi!), yutma güçlüğü, ses kısıklığı, zayıf öksürük, boyun fleksiyon güçsüzlüğü ve hızlı ilerleme (EGRIS skoru yüksek!).',
        'Neden NIV (BiPAP) Önerilmez?: GBS’de bulber kaslar zayıf olduğundan pozitif basınçlı maske sessiz aspirasyona yol açar ve hızla yorulan solunum kasları maske altında ani kardiyorespiratuvar arreste gider → erken kontrollü ETT altın standarttır!',
      ],
    },
    {
      id: 'gbs-autonomic-storm',
      title: 'Otonomik Fırtına, Denervasyon Süpersensitivitesi ve Vagal Asistoli Yönetimi',
      badge: 'Kardiyovasküler Kriz',
      tone: 'rose',
      items: [
        'İki Uçlu Labilite: Olguların ~%65’inde dakikalar içinde > 200 mmHg hipertansiyon atağından < 70 mmHg derin hipotansiyona geçilebilir; ayrıca nadiren stres (Takotsubo) kardiyomiyopatisi gelişebilir.',
        'Vagal Asistoli Refleksi: Trakeal aspirasyon, endotrakeal entübasyon, öksürük veya karın gerilmesi saniyeler içinde ağır bradikardi, yüksek derece AV blok ve asistoli oluşturabilir → her aspirasyonda monitöre bak, Atropin enjektörde hazır olsun ve tekrarlayan duraklamalarda geçici transvenöz/transkutanöz pacemaker kur!',
        'Denervasyon Süpersensitivitesi: Vazopresörlere aşırı yanıt ve vazodilatörlere çöküş görüldüğünden tüm vazoaktifler yalnızca invaziv arter eşliğinde, çok düşük dozdan başlanarak kısa etkili infüzyonla (Esmolol, Nikardipin, Noradrenalin) titre edilmelidir.',
      ],
    },
    {
      id: 'gbs-ivig-plex',
      title: 'IVIG ve Plazmaferez (PLEX) — Anesteziye Özgü Perioperatif Etkileşimler',
      badge: 'İmmünoterapi',
      tone: 'sky',
      items: [
        'Plazmaferez (PLEX): Albüminle değişim yapıldığında pıhtılaşma faktörleri ve fibrinojen geçici olarak %40–60 düşer (ameliyat/nöraksiyel öncesi mutlaka INR, aPTT, fibrinojen bak!), sitrat antikoagülasyonu iyonize hipokalsemi yapar ve plazma kolinesterazı azaldığı için Mivakuryum etkisi uzar.',
        'IVIG (0,4 g/kg/gün × 5 gün): Serum viskozitesini artırarak DVT, pulmoner emboli, miyokart enfarktüsü ve inme riskini yükseltir; ayrıca hacim yüklenmesi ve (özellikle sükroz içeren preparatlarda) ozmotik akut böbrek hasarı yapabilir.',
        'Kritik Sıra Kuralı: IVIG uygulandıktan sonra PLEX yapılırsa verilen immünoglobulinler vücuttan yıkanır; tedavi kombinasyonu gereksiz ve etkisizdir.',
      ],
    },
    {
      id: 'gbs-pregnancy-neuropathic',
      title: 'Gebelikte GBS (Obstetrik Anestezi) ve Şiddetli Nöropatik Ağrı / DVT Koruması',
      badge: 'Özel Durumlar',
      tone: 'amber',
      items: [
        'Gebelikte GBS: Genellikle 3. trimester ve postpartum ilk 2 haftada görülür; IVIG ve PLEX gebelikte güvenlidir. GBS tek başına sezaryen endikasyonu değildir ancak solunum/otonomik dekompansasyon varsa sezaryen gerekir.',
        'Obstetrik Anestezi Kuralı: Sezaryende genel anestezi/RSI gerekirse SÜKSİNİLKOLİN KESİNLİKLE YASAKTIR → Roküronyum (0,9–1,0 mg/kg) + Sugammadeks kullanılır! Otonomik labilitesi olmayan stabil gebede düşük konsantrasyonlu, yavaş titre epidural analjezi/anestezi seçenek olabilir (koagülasyon ve bazal nörolojik kayıt şart!).',
        'Nöropatik Ağrı & DVT: Hastaların çoğunda opioidlere kısmen dirençli şiddetli radiküler ağrı vardır (Gabapentin, Pregabalin, Karbamazepin erken başlanır) ve immobilizasyona bağlı yüksek DVT/PE riski nedeniyle kesintisiz tromboprofilaksi zorunludur.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Vagal Asistoli / Otonomik Fırtına — ve Yanlışlıkla Süksinilkolin Sonrası Hiperkalemik Arrest',
    subtitle: 'Ani Sinüs Duraklaması / Labil Şok veya Hiperkalemik Geniş QRS / VF Arrest',
    triggers: [
      'Laringoskopi, trakeal aspirasyon, öksürük veya peritoneal çekmeyle tetiklenen ani vagal asistoli',
      'Baroreseptör kaybı + uzun etkili antihipertansif / hızlı pozisyon değişimiyle refrakter hipotansif şok',
      'Yanlışlıkla Süksinilkolin verilmesi sonrası 1–3 dakika içinde gelişen masif hiperkalemik VF / asistoli',
    ],
    recognition: [
      'Vagal Asistoli: Aspirasyon veya hava yolu uyarısı anında kalp hızının aniden < 30/dk’ya düşmesi veya düz çizgi (asistoli)',
      'Hiperkalemik Arrest (Süksinilkolin): Saniyeler içinde sivri T dalgaları, genişleyen QRS, sinüzoidal dalga ve şoka dirençli VF / asistoli (acil kan gazında K⁺ > 7 mEq/L!)',
    ],
    immediateSteps: [
      '1. VAGAL ASİSTOLİDE: Tetikleyici uyarıyı (aspirasyon / laringoskopi / cerrahi traksiyon) DERHAL DURDUR, FiO₂ %100 yap, IV Atropin 0,5–1 mg (maks 3 mg) uygula; yanıt yoksa vakit kaybetmeden KPR + Adrenalin ve yapışık pedlerle TRANSKUTANÖZ PACİNG başlat!',
      '2. OTONOMİK HİPERTANSİYON / HİPOTANSİYON FIRTINASINDA: Hipertansiyonda yalnız kısa etkili IV Esmolol veya Nikardipin titre et; hipotansiyonda pozisyonu düzelt + kristalloid bolusu + düşük dozdan titre Noradrenalin / Fenilefrin başlat (denervasyon süpersensitivitesi nedeniyle yüksek bolustan kaçın!).',
      '3. YANLIŞLIKLA SÜKSİNİLKOLİN VERİLDİ VE ARREST / GENİŞ QRS GELİŞTİYSE: DERHAL KPR + MEMBRAN STABİLİZASYONU İÇİN IV KALSİYUM KLORÜR 1–2 g (veya Kalsiyum Glukonat %10 30 mL) YAVAŞ PUŞE + 10 Ünite Regüler İnsülin + %50 Dekstroz 50 mL IV + Sodyum Bikarbonat 50–100 mEq IV + yüksek doz nebülize Salbutamol + hiperventilasyon uygula; refrakter arrestte acil ECPR (V-A ECMO) çağır!',
      '4. STABİLİZASYON SONRASI: Cerrahiyi güvenli en kısa sürede sonlandır, tekrarlayan asistolide geçici transvenöz pacemaker yerleştir ve hastayı entübe şekilde YBÜ’ye transfer et.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-bradycardia',
    portalEmergencyLabel: 'İntraoperatif Bradikardi / Asistoli Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Süksinilkolin ameliyathaneden/ilaç tepsisinden çıkarıldı ve tüm ekibe "MUTLAK YASAK (Hiperkalemik Arrest!)" olarak duyuruldu.',
    'Yatak başı solunum ve bulber değerlendirme tamam: FVC, MIP, MEP ("20/30/40 kuralı"), yutma/öksürük ve bazal nörolojik kayıt.',
    'Otonomik disfonksiyon için indüksiyon öncesi invaziv arter açıldı; çekili IV Atropin + (ağır bradikardide) transkutanöz pacing pedleri hazır.',
    'Yalnız kısa etkili titre vazoaktifler (Esmolol, Nikardipin/Clevidipin, düşük doz Noradrenalin/Fenilefrin) hazırlandı; uzun etkili antihipertansifler plan dışı.',
    'NMB’siz teknik veya zorunluysa düşük doz (%25–50) Roküronyum + kantitatif TOF + Sugammadeks planlandı (Neostigmin vagal bradikardi uyarısı!).',
    'IVIG (DVT/PE/ABH) ve PLEX (INR/fibrinojen/Ca²⁺/kolinesteraz) son seans zamanı ve serum Na⁺ (SIADH!) kontrol edildi.',
    'Post-op YBÜ yatağı, DVT profilaksisi ve nöropatik ağrı devam planı onaylandı.',
  ],
  contextualLinks: [
    {
      label: 'Akut Solunum Yetmezliği (Nöromusküler Hipoventilasyon & Entübasyon)',
      href: '#arac=comorbidities&sub=acute-respiratory-failure',
      badge: 'Komorbidite',
    },
    {
      label: 'Miyastenia Gravis (NMB & Süksinilkolin Ayırıcı Farmakolojisi)',
      href: '#arac=comorbidities&sub=myasthenia-gravis',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'İntraoperatif Bradikardi / Asistoli — Acil Kriz Protokolü',
      href: '#arac=emergencies&sub=intraop-bradycardia',
      badge: 'Acil Kriz',
    },
    {
      label: 'Hava Yolu Krizi (CICO — Acil Protokol)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Preoperatif Pulmoner Risk & Solunum Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-op Modül',
    },
    {
      label: 'Roküronyum (Süksinilkolinsiz RSI & Düşük Doz Titrasyon)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks (Vagal Bradikardisiz Tam NMB Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Atropin (Vagal Asistoli / Bradikardi Hazırlığı)',
      href: '#tedavi=atropine',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol (Kısa Etkili Otonomik Fırtına Kontrolü)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin (Düşük Doz Titre Vazopresör Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'van Doorn PA, Van den Bergh PYK, Hadden RDM, et al. European Academy of Neurology/Peripheral Nerve Society Guideline on diagnosis and treatment of Guillain-Barré syndrome. Eur J Neurol. 2023;30(12):3646-3674.',
      type: 'guideline',
      note: 'GBS tanı, EGRIS / solunum izlemi, IVIG ve PLEX (kombinasyon yapılmaması), otonomik disfonksiyon ve nöropatik ağrı güncel Avrupa kılavuzu.',
    },
    {
      citation:
        'Orphanet (ORPHA:2103) & OrphanAnesthesia — Anaesthesia recommendations for Guillain-Barré syndrome.',
      type: 'orphan',
      note: 'Mutlak Süksinilkolin yasağı, non-depolarizan NMB aşırı duyarlılığı, otonomik fırtına yönetimi, nöraksiyel anestezi bireyselleştirilmesi ve gebelikte GBS.',
    },
    {
      citation:
        'Lawn ND, Fletcher DD, Henderson RD, Wolter TD, Wijdicks EFM. Anticipating mechanical ventilation in Guillain-Barré syndrome (20/30/40 Rule). Arch Neurol. 2001;58(6):893-898.',
      type: 'trial',
      note: 'FVC < 20 mL/kg, MIP < 30 cmH₂O ve MEP < 40 cmH₂O erken entübasyon eşiklerini tanımlayan dönüm noktası çalışma.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Guillain-Barré Syndrome, Denervation Hyperkalemia & Autonomic Dysfunction.',
      type: 'textbook',
      note: 'Ekstrajonksiyonel AChR up-regülasyonu, denervasyon süpersensitivitesi, PLEX kolinesteraz/koagülasyon etkileri ve perioperatif yönetim.',
    },
  ],
};
