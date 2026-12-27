import { ComorbidityDefinition } from '../../types/comorbidities';

export const fibrodysplasiaOssificansProgressiva: ComorbidityDefinition = {
  id: 'fibrodysplasia-ossificans-progressiva',
  name: 'Fibrodysplasia Ossificans Progressiva (FOP · ORPHA:337)',
  englishName:
    'Fibrodysplasia Ossificans Progressiva (FOP / Stone Man Syndrome · ORPHA:337) — ACVR1 Mutation, TMJ Ankylosis, Cervical Fusion, Thoracic Insufficiency & Flare-Up Prevention',
  shortCode: 'FOP (Taş Adam Sendromu)',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['ozel_populasyon', 'romatolojik_immunolojik', 'kardiyovaskuler'],
  isOrphan: true,
  orphaCode: 'ORPHA:337',
  aliases: [
    'Fibrodysplasia Ossificans Progressiva',
    'FOP',
    'Taş Adam Sendromu',
    'Stone Man Syndrome',
    'Münchmeyer Hastalığı',
    'ORPHA:337',
    'ACVR1',
    'ALK2',
    'Heterotopik Ossifikasyon',
    'Torasik Yetmezlik Sendromu',
    'TME Ankilozu',
    'Palovaroten',
    'Flare-Up',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:337) · ACVR1 · Travma / İğne = Kalıcı Heterotopik Kemikleşme!', tone: 'indigo' },
    { label: 'IM Enjeksiyon ✕ · Blok / Nöraksiyel ✕ · Direkt Laringoskopi ✕ → Uyanık Nazal FOB!', tone: 'rose' },
    { label: 'TME Ankilozu (Kilitli Çene · Kusma = Ölümcül Aspirasyon!) · Torasik Yetmezlik (TIS)', tone: 'amber' },
    { label: 'ICC FOP Kılavuzu 2024 · OrphanAnesthesia · Steroid Profilaksisi · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Uzlaşı & Öksüz Hastalık · International Clinical Council on FOP (ICC 2024) · OrphanAnesthesia (ORPHA:337) · Stoelting’s 8e',
  summary:
    'Fibrodysplasia Ossificans Progressiva (FOP; ORPHA:337), ACVR1 (ALK2) genindeki aktive edici mutasyon sonucu kas, tendon, ligaman ve fasyaların en küçük travma, enjeksiyon veya cerrahi müdahaleyle ağrılı alevlenmeler (flare-up) geçirip kalıcı heterotopik kemiğe (ektopik ossifikasyon) dönüştüğü son derece nadir bir genetik hastalıktır. Diyafram, ekstraoküler kaslar, dil, düz kaslar ve kalp kası tipik olarak korunurken; temporomandibüler eklem (TME) ankilozu, servikal omurga füzyonu ve göğüs duvarı/kostovertebral kemikleşme (Torasik Yetmezlik Sendromu — TIS) anesteziyi dünyanın en katı güvenlik kurallarına tabi kılar. Altı mutlak kural geçerlidir: (1) IM enjeksiyon, periferik sinir blokları, mandibular diş blokları ve spinal/epidural anestezi KESİNLİKLE YASAKTIR (yüzeyel atravmatik IV erişim serbesttir!); (2) Zorlamalı çene açma ve direkt laringoskopi yasaktır — altın standart spontan solunumlu uyanık nazotrakeal fiberoptik entübasyondur (AFOI); (3) "Hastayı masaya değil, masayı hastaya uydur" — kilitli eklemler asla zorlanmaz, bol jel/köpük yastıkla mevcut açısında desteklenir; (4) Rijit göğüs kafesinde PCV / VT 4–6 mL/kg PBW, N₂O ✕ ve korunan diyaframın desteği için yarı oturur ekstübasyon; (5) Kilitli çenede kusma ağızdan aspirasyonu imkânsız kıldığından agresif çoklu PONV profilaksisi; (6) Kaçınılmaz cerrahi/travmada ICC 2024 4 günlük yüksek doz steroid alevlenme profilaksisi (Prednizon 2 mg/kg/gün, maks 100 mg/gün) uygulanmasıdır.',
  redFlagBanner: {
    title: 'MUTLAK “YAPMA” KURALLARI (ICC 2024) — IM / BLOK / NÖRAKSİYEL YASAK, ÇENEYİ ZORLAMA, YALNIZCA UYANIK NAZAL FOB!',
    message:
      '1) HİÇBİR İLAÇ VEYA AŞI KAS İÇİ (IM) YAPILMAZ! PERİFERİK SİNİR BLOKLARI, MANDİBULAR DİŞ BLOKLARI VE SPİNAL / EPİDURAL ANESTEZİ KESİNLİKLE YASAKTIR (KALICI HETEROTOPİK KEMİKLEŞME TETİKLER — YALNIZCA ATRAVMATİK YÜZEYEL IV KULLAN)! 2) ÇENEYİ ASLA ZORLA AÇMA, DİREKT LARİNGOSKOPİ VE SERT JAW THRUST YAPMA (AĞIZ AÇIK OLSA BİLE KALICI TME ANKİLOZU BAŞLATIR!) → ALTIN STANDART: SPONTAN SOLUNUMLU UYANIK NAZOTRAKEAL FİBEROPTİK ENTÜBASYON (AFOI)! 3) KİLİTLİ EKLEMLERİ VE FÜZE BOYNU MASADA ASLA ZORLA DÜZELTME — MASAYI BOL YASTIKLA HASTAYA UYDUR; NIBP MANŞONU İLE KOLU AŞIRI SIKMA! 4) KİLİTLİ ÇENEDE POSTOPERATİF KUSMA AĞIZDAN ASPİRASYONU İMKÂNSIZ KILIP ÖLÜMCÜL ASPİRASYON YAPAR → ÇOKLU ANTİEMETİK PROFİLAKSİ + TAM UYANIK EKSTÜBASYON! 5) KAÇINILMAZ CERRAHİ VEYA TRAVMADA İLK 24 SAATTE ICC STEROİD ALEVLENME PROFİLAKSİSİNİ (PREDNİZON 2 mg/kg/GÜN, MAKS 100 mg, 4 GÜN) BAŞLA!',
  },
  cockpitHighlights: [
    {
      label: 'Hava Yolu Altın Kuralı',
      value: 'Uyanık Nazal FOB · DL ✕',
      detail: 'TME ankilozu + füze boyun! Direkt laringoskopi ve çene zorlama ✕ · KBB uyanık trakeostomi B-planı hazır!',
      tone: 'rose',
    },
    {
      label: 'Mutlak İğne & Blok Yasağı',
      value: 'IM ✕ · Blok ✕ · Nöraksiyel ✕',
      detail: 'Yüzeyel atravmatik IV serbesttir ✓ · Derin ponksiyon, hematom ve aşırı sıkı NIBP manşonu kemikleşme yapar!',
      tone: 'indigo',
    },
    {
      label: 'Torasik Yetmezlik (TIS)',
      value: 'Rijit Toraks · Diyafram ✓',
      detail: 'Göğüs duvarı kemikleşir ama diyafram korunur! VT 4–6 · PEEP 3–5 · N₂O ✕ · Grup 3 PH için EKO + YBÜ!',
      tone: 'amber',
    },
    {
      label: 'Flare-Up Steroid & PONV',
      value: 'Prednizon 2 mg/kg · 4 Gün',
      detail: 'Cerrahi/travmada 4 gün steroid (maks 100 mg/gün)! Kilitli çenede kusma = ölümcül aspirasyon → agresif PONV!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'ACVR1 (ALK2) Mutasyonu ve Travmayla Tetiklenen Heterotopik Ossifikasyon: FOP hastalarının > %97’sinde klasik ACVR1 R206H aktive edici mutasyonu bulunur. Normalde doku onarımında görevli BMP sinyali aşırı duyarlı hâle gelir; en hafif kas içi kanama, künt darbe, IM enjeksiyon, derin sinir bloğu, cerrahi biyopsi/eksizyon veya viral hastalık ağrılı inflamatuvar bir alevlenme (flare-up) başlatarak haftalar içinde o kas/fasya bölgesini geri dönüşsüz gerçek kemiğe dönüştürür. Heterotopik kemiğin cerrahi olarak çıkarılması ise neredeyse her zaman çok daha agresif yeni kemikleşmeyle (rebound ossifikasyon) sonuçlanır!',
    'Korunan ve Tutulan Dokular: İskelet kasları, tendonlar, ligamanlar, aponevrozlar ve eklem kapsülleri ilerleyici biçimde kemikleşir (çocuklukta kraniyokaudal ve aksiyelden apendikülere: boyun → sırt → omuz/göğüs → kalça/çene). Buna karşın diyafram, dil, ekstraoküler kaslar, düz kaslar ve miyokart tipik olarak heterotopik ossifikasyondan KORUNUR.',
    'Ankiloze Hava Yolu (TME + Füze Servikal Omurga): Füze servikal vertebralar sıfır boyun hareketi bırakır; TME tutulumu olguların çoğunda kalıcı çene kilitlenmesine (ağız açıklığı 0–1 cm) yol açar. Boyun ön–yan dokularındaki kemik köprüleri acil krikotirotomi/FONA’yı anatomik olarak imkânsız hâle getirebilir.',
    'Torasik Yetmezlik Sendromu (TIS) ve Grup 3 Pulmoner Hipertansiyon: Göğüs duvarı kasları ve kostovertebral eklemlerin kemikleşmesi göğüs kafesini taş gibi rijit bir kafese çevirir. Solunum tamamen korunan diyaframa kalır; ileri restriktif yetmezlik, zayıf öksürük, tekrarlayan pnömoni, kronik hiperkapni ve kor pulmonale (Grup 3 PH) gelişir — kardiyorespiratuvar yetmezlik FOP’ta erken mortalitenin birincil nedenidir.',
  ],
  severityClassification: {
    title: 'FOP Klinik Tutulum Evreleri ve Perioperatif Risk Katmanlaması',
    rows: [
      {
        stage: '1. Erken Çocukluk / Henüz TME ve Toraks Kilitlenmemiş FOP',
        criteria:
          'Tipik büyük ayak başparmağı malformasyonu + erken sırt/boyun nodülleri; ağız açıklığı ve solunum henüz korunmuş',
        anestheticImplication:
          'EN KRİTİK KORUMA PENCERESİ! Ağız açık görünse bile direkt laringoskopi, çene germe, IM enjeksiyon veya derin blok KESİNLİKLE YASAK — tek bir travma kalıcı TME/boyun ankilozu başlatır! Atravmatik uyanık/spontan FOB ve ICC steroid profilaksisi!',
      },
      {
        stage: '2. TME Ankilozu (Kilitli Çene) ve/veya Füze Servikal Omurga',
        criteria:
          'Ağız açıklığı 0–1,5 cm, sıfır boyun fleksiyon/ekstansiyonu, omuz/kalça/dizlerde sabit kontraktürler',
        anestheticImplication:
          'AŞIRI ZOR HAVA YOLU! Direkt laringoskopi ve SGA/LMA imkânsız; tek standart güvenli yol deneyimli anestezi uzmanıyla uyanık nazal FOB (+ KBB uyanık trakeostomi B-planı)! Agresif PONV profilaksisi ve "masayı hastaya uydur" pozisyonlama!',
      },
      {
        stage: '3. Torasik Yetmezlik Sendromu (TIS) + Diyafram Bağımlı Solunum',
        criteria:
          'Kemikleşmiş rijit göğüs kafesi, ileri restriktif SFT (FVC < %50), zayıf öksürük, uyku hipoventilasyonu / ev NIV kullanımı',
        anestheticImplication:
          'Yüksek barotravma, hiperkapni ve ekstübasyon başarısızlığı! PCV / VT 4–6 mL/kg PBW, düşük–orta PEEP (3–5 cmH₂O), N₂O ✕, opioid koruyucu analjezi, 30–45° yarı oturur ekstübasyon ve planlı post-op NIV / YBÜ!',
      },
      {
        stage: '4. İleri FOP + Grup 3 PH / Kor Pulmonale veya Aktif Akut Flare-Up (Alevlenme)',
        criteria:
          'İstirahatte hipoksemi/hiperkapni, EKO’da sağ ventrikül yüklenmesi/PH veya aktif şiş–ağrılı yeni alevlenme atağı',
        anestheticImplication:
          'ELEKTİF TÜM CERRAHİLER KESİNLİKLE ERTELENİR! Yalnızca yaşamı tehdit eden acillerde: USG tek girişli arter hattı, OAB ≥ mPAP, ICC steroid profilaksisi, uyanık nazal FOB ve post-op YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'IM Enjeksiyon, Sinir Blokları, Mandibular Blok ve Nöraksiyel Anestezi Kesinlikle Yasaktır',
      content:
        'Kas içi (IM) herhangi bir enjeksiyon, periferik sinir bloğu, diş hekimliğinde mandibular blok ve spinal/epidural anestezi derin yumuşak doku travması ve mikrokanamayla kalıcı heterotopik kemikleşme (ve spinal kanal ossifikasyonu!) oluşturur. İlaçlar yalnızca atravmatik yüzeyel IV damar yolundan veya oral yoldan verilir; derin kör santral/arteriyel ponksiyonlardan kaçınılır.',
    },
    {
      number: 2,
      title: 'Çeneyi Asla Zorlama — Hava Yolunun Tek Altın Standardı Uyanık Nazotrakeal FOB’dur',
      content:
        'Ağız açıklığı kısıtlı olsun ya da olmasın, direkt laringoskopi ve zorlamalı jaw thrust TME’de kalıcı kemikleşme başlatır; kilitli çenede ise SGA/LMA dahi yerleştirilemez. Deneyimli anestezi uzmanı tarafından topikal lidokain + nazal vazokonstriktör + spontan solunumu koruyan hafif sedasyon (Deksmedetomidin / düşük doz Ketamin) ile uyanık nazal FOB uygulanır. Önceden bilgilendirilmiş KBB ekibi uyanık trakeostomi B-planı için hazır olmalıdır (boyun kemik plakları nedeniyle standart FONA/krikotirotomi yapılamayabilir!).',
    },
    {
      number: 3,
      title: '“Hastayı Masaya Değil, Masayı Hastaya Uydur!” — Sıfır Eklem Zorlaması ve Bası Koruması',
      content:
        'Anestezi indüksiyonu sonrasında kilitli kalça, diz, dirsek, omuz veya omurgayı düzleştirmeye çalışmak patolojik kırık ve ağır heterotopik alevlenme yaratır. Hasta uyanıkken en rahat ettiği doğal açısında ameliyat masasına alınır; tüm boşluklar ve kemik çıkıntıları bol jel/köpük yastıklarla desteklenir. NIBP manşonu yumuşak pedle sarılır, sık aralıklarla yüksek basınçlı şişirmeden kaçınılır (uzun/büyük vakada USG ile tek girişli radyal arter hattı daha travmasızdır!).',
    },
    {
      number: 4,
      title: 'Torasik Yetmezlikte Akciğer Koruyucu Ventilasyon ve Korunan Diyaframın Desteği',
      content:
        'Rijit kemikleşmiş göğüs kafesinde solunum korunan diyaframa bağlıdır. Genel anestezide PCV modu, VT 4–6 mL/kg PBW, düşük–orta PEEP (3–5 cmH₂O), yüksek solunum hızı ve O₂/hava (N₂O ✕!) kullan. Diyaframı kilitleyen yüksek basınçlı laparoskopiden mümkünse kaçın; ekstübasyon için kantitatif TOFR ≥ 0,95 tam derlenme, 30–45° yarı oturur pozisyon ve planlı post-op NIV/YBÜ sağla.',
    },
    {
      number: 5,
      title: 'Kilitli Çenede Kusma Ölümcüldür — Agresif Çoklu PONV Profilaksisi Şarttır',
      content:
        'TME ankilozu olan hasta postoperatif dönemde kusarsa ağız açılamadığı için orofarinks aspire edilemez ve saniyeler içinde ölümcül aspirasyon/asfiksi gelişir! Propofol TIVA (inhalasyon ajanlarından kaçınma), çoklu IV antiemetik profilaksi (Deksametazon + Ondansetron + Aprepitant/Droperidol — tümü IV!), opioid koruyucu analjezi, gerekirse nazal yoldan ince mide dekompresyonu ve yalnızca tam uyanık koruyucu refleksler varken ekstübasyon zorunludur.',
    },
    {
      number: 6,
      title: 'Kaçınılmaz Cerrahi veya Travmada ICC 2024 Steroid Alevlenme Profilaksisini Uygula',
      content:
        'Uluslararası FOP Klinik Konseyi (ICC) kılavuzuna göre kaçınılmaz cerrahi, zorunlu diş/çene girişimi veya künt travmada yeni heterotopik kemikleşmeyi baskılamak için cerrahi günü / travma sonrası ilk 24 saat içinde yüksek doz Prednizon / Prednizolon (2 mg/kg/gün, maksimum 100 mg/gün, tek doz oral — veya eşdeğer IV Metilprednizolon) başlanır ve 4 gün sürdürülür (ardından gerekirse FOP uzmanıyla kısa azaltma/NSAİİ veya COX-2 desteği).',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ventilasyon Mekanikleri (Torasik Yetmezlik Sendromu — TIS)',
      direction: 'down',
      target: 'PCV · VT 4–6 mL/kg PBW · PEEP 3–5 cmH₂O · Yüksek RR · N₂O ✕',
      rationale:
        'Kemikleşmiş rijit göğüs kafesi yüksek plato basıncı üretir; küçük tidal volüm ve düşük–orta PEEP barotravmayı ve RV yüklenmesini önler.',
    },
    {
      parameter: 'Sağ Ventrikül ve Grup 3 PH Koruması (İleri TIS Varsa)',
      direction: 'up',
      target: 'SpO₂ ≥ %92–95 · OAB ≥ mPAP (Noradrenalin / Vazopressin) · Hipoksi/asidoz/hiperkapni ✕',
      rationale:
        'Kardiyorespiratuvar yetmezlik ve kor pulmonale FOP’ta erken mortalitenin ana nedenidir.',
    },
    {
      parameter: 'Tansiyon Ölçümü ve Doku Basısı Koruması',
      direction: 'stable',
      target: 'Yumuşak pedli NIBP (≥ 5 dk aralık) veya büyük vakada USG tek girişli arter hattı',
      rationale:
        'Aşırı sık ve yüksek basınçlı manşon şişirmesi üst kolda derin kas travması ve yeni heterotopik kemikleşme (flare-up) tetikleyebilir.',
    },
    {
      parameter: 'Ekstübasyon ve Hava Yolu Refleksleri (TME Ankilozunda)',
      direction: 'up',
      target: 'Tam uyanık · TOFR ≥ 0,95 · 30–45° yarı oturur · Sıfır bulantı/kusma',
      rationale:
        'Kilitli çenede rezidüel sedasyon veya kusma ağızdan müdahaleyi imkânsız kıldığından ancak tam uyanık ve refleksler tamken ekstübe edilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Tüm Kas İçi (IM) Enjeksiyonlar — Mutlak Kontrendikasyon',
        detail:
          'Herhangi bir IM ilaç, analjezik, sedatif veya aşı enjeksiyon bölgesinde ağrılı alevlenme ve kalıcı heterotopik kemikleşme başlatır.',
        alternative: 'Atravmatik yüzeyel periferik IV yol veya oral yol.',
      },
      {
        agent: 'Periferik Sinir Blokları, Mandibular Diş Blokları ve Spinal / Epidural (Nöraksiyel) Anestezi',
        detail:
          'Derin kas/fasya/paraspinal iğne geçişi ve mikrohematom kalıcı ektopik kemikleşme, eklem kilitlenmesi ve hatta spinal kanal ossifikasyonu yapar; mandibular blok kalıcı TME ankilozunun en klasik iyatrojenik nedenidir!',
        alternative: 'Genel anestezi (uyanık nazal FOB + Propofol TIVA) ve IV multimodal analjezi; diş işlemlerinde yalnızca intraligamenter/interpapiller anestezi.',
      },
      {
        agent: 'Direkt Laringoskopi, Zorlamalı Jaw Thrust ve Aşırı Çene Açma',
        detail:
          'TME henüz açık olsa bile çeneyi germek alevlenme ve kalıcı kilitlenme tetikler; kilitli çenede ise kırık ve kanamaya yol açar.',
        alternative: 'Spontan solunumu koruyan uyanık nazotrakeal fiberoptik entübasyon (AFOI).',
      },
      {
        agent: 'Azot Protoksit (N₂O) ve Yüksek PONV Riskli İnhalasyon Monoterapisi',
        detail:
          'N₂O hem Grup 3 PH’de PVR’yi artırır hem de kilitli çenede ölümcül aspirasyon yaratabilecek postoperatif bulantı–kusma (PONV) riskini yükseltir.',
        alternative: 'Propofol + Remifentanil TIVA + çoklu IV antiemetik profilaksi.',
      },
      {
        agent: 'Süksinilkolin (İmmobilize / İleri FOP’ta ve Zor Hava Yolunda)',
        detail:
          'İleri hareket kısıtlılığında hiperkalemi riski, fasikülasyon kaynaklı kas mikrotravması olasılığı ve kilitli çenede "cannot intubate–cannot ventilate" felaketi nedeniyle kaçınılır.',
        alternative: 'Spontan solunumlu uyanık nazal FOB; entübasyon doğrulandıktan sonra gerekirse Roküronyum (+ Sugammadeks) veya Sisatrakuryum.',
      },
    ],
    caution: [
      {
        agent: 'Derin Santral Venöz Kateterizasyon (Özellikle Kör Subklavyen / Boyun İJV)',
        detail:
          'Boyun/supraklaviküler dokularda kemik plakları nedeniyle anatomi bozuktur ve derin hematom/travma yeni boyun ossifikasyonu yapar → yalnızca mutlak zorunluysa deneyimli elde, tek geçişli USG eşliğinde yüzeyel/en travmasız hat seç!',
      },
      {
        agent: 'Palovaroten (FDA Onaylı RAR-γ Agonisti — FOP Spesifik Yeni İlaç)',
        detail:
          'Yeni heterotopik kemikleşmeyi azaltmak için kullanılan oral retinoiddir; şiddetli cilt/mukoza kuruluğu (nazal mukoza kırılganlığı ve burun kanaması — nazal FOB’da ekstra nazik ve bol kayganlaştırıcı!), erken epifiz kapanması ve güçlü CYP3A4 etkileşimlerine (ketokonazol/klaritromisin/rifampisin ✕!) dikkat edilir.',
      },
      {
        agent: 'Opioidler (TIS ve Kilitli Çene Zemininde)',
        detail:
          'Hem hipoventilasyon/hiperkapni hem de PONV (kilitli çenede aspirasyon!) riskini artırır → Remifentanil intra-op, post-op ise Parasetamol + IV Deksametazon + (kontrendikasyon yoksa) COX-2 / NSAİİ ile opioid yükünü en aza indir!',
      },
    ],
    preferred: [
      {
        agent: 'Propofol + Remifentanil TIVA + Çoklu IV Antiemetikler (Deksametazon + Ondansetron + Aprepitant)',
        detail:
          'En düşük PONV riski (kilitli çene koruması!), N₂O’suz güvenli idame ve hızlı, öngörülebilir uyanma sağlar.',
      },
      {
        agent: 'Deksmedetomidin + Düşük Doz Ketamin + Topikal Nazal Lidokain / Oksimetazolin (Uyanık Nazal FOB)',
        detail:
          'Spontan solunumu ve hava yolu reflekslerini koruyarak çeneyi hiç zorlamadan atravmatik nazotrakeal entübasyon olanağı sunar.',
      },
      {
        agent: 'ICC 2024 Steroid Flare-Up Profilaksisi (Prednizon 2 mg/kg/gün [maks 100 mg] veya Eşdeğer IV Metilprednizolon · 4 Gün)',
        detail:
          'Kaçınılmaz cerrahi veya travma sonrası inflamasyonu ve yeni heterotopik kemikleşmeyi baskılayan temel farmakolojik koruyucudur.',
      },
      {
        agent: 'IV Parasetamol ve (Böbrek/Mide Uygunsa) Kısa Süreli Oral/IV NSAİİ veya Selektif COX-2 İnhibitörü',
        detail:
          'FOP’ta prostaglandin aracılı heterotopik inflamasyonu baskılamada (ICC kılavuzunda steroid sonrası/yanında!) ve opioid ihtiyacını azaltmada yararlıdır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kronik Sistemik Kortikosteroidler (Sık Alevlenme Nedeniyle Kullanılıyorsa)',
        action: 'stress_dose',
        actionLabel: 'KESME — STRES DOZ + ICC 4 GÜNLÜK PROFİLAKSİ PLANLA',
        timing: 'Ameliyat sabahı IV Hidrokortizon / Metilprednizolon ile adrenal eksen ve alevlenme baskılanması birlikte yönetilir.',
        rationale: 'Hem sekonder adrenal krizi hem de cerrahi kaynaklı FOP alevlenmesini önler.',
      },
      {
        drugClass: 'Palovaroten (RAR-γ Agonisti — Kronik veya Alevlenme Dozunda)',
        action: 'individualize',
        actionLabel: 'FOP UZMANIYLA KOORDİNE ET (MUKOZA KURULUĞU & CYP3A4!)',
        timing: 'Cerrahi travma sonrası alevlenme riskine karşı doz rejimi (kronik vs alevlenme dozu) FOP uzmanı ile netleştirilir; güçlü CYP3A4 inhibitör/indükleyicilerinden kaçınılır.',
        rationale: 'Cerrahi sonrası heterotopik kemikleşmeyi azaltmaya yardımcı olur; mukozal kırılganlık nedeniyle nazal FOB’da özen gerekir.',
      },
      {
        drugClass: 'Ev Tipi NIV / BiPAP ve Solunum Destek Cihazları (TIS Varsa)',
        action: 'continue',
        actionLabel: 'HASTANEYE GETİR — POST-OP ERKEN KÖPRÜLEME PLANLA',
        timing: 'Ekstübasyon sonrası kendi maskesiyle (TME ankilozu varsa tam yüz maskesinde kusma riskine karşı çok yakın gözetimle!) erken destek sağlanır.',
        rationale: 'Restriktif göğüs duvarında postoperatif hiperkapni ve reentübasyonu önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Heterotopik Kemiğin Cerrahi Olarak Çıkarılması veya Tanısal Kas Biyopsisi İstemi (Elektif)',
      decision: 'defer',
      decisionLabel: 'KESİNLİKLE İPTAL / ERTELE (ICC 2024 KILAVUZU)',
      detail:
        'FOP’ta heterotopik kemik rezeksiyonu ve kas biyopsisi neredeyse %100 oranında çok daha yaygın ve yıkıcı yeni kemikleşmeye (rebound HO) yol açar; hayat kurtarıcı olmayan tüm elektif cerrahilerden kaçınılır!',
    },
    {
      condition: 'Aktif FOP Alevlenmesi (Flare-Up — Ağrılı Şişlik / İnflamasyon) Dönemi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ALEVLENME TAM SÖNENE DEK ERTELE',
      detail:
        'Aktif inflamasyon fazında yapılan her girişim sistemik/lokal yeni kemikleşme riskini katlar.',
    },
    {
      condition: 'Deneyimli FOB Ekibi, KBB B-Planı, Pre-Op EKO (TIS Varsa) veya ICC Steroid Planı Olmaması',
      decision: 'defer',
      decisionLabel: 'HAZIRLIK TAMAMLANANA DEK ERTELE',
      detail:
        'Standart ameliyathane akışıyla FOP hastası indüklenmez; uyanık nazal FOB + KBB + YBÜ/NIV + steroid profilaksisi yazılı olarak organize edilmelidir.',
    },
    {
      condition: 'Hayat Kurtarıcı Acil Cerrahi veya Zorunlu Müdahale (Tüm ICC Önlemleri Hazır)',
      decision: 'proceed',
      decisionLabel: 'ICC 2024 KORUMA PROTOKOLÜYLE DEVAM',
      detail:
        'IM/blok yasağı, uyanık nazal FOB, "masayı hastaya uydur" yastıklama, agresif PONV profilaksisi ve 4 günlük steroid korumasıyla ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'FOP tanısını ve hastanın kendi FOP Acil Durum Kartını / ICC rehberini incele; geçmiş alevlenme bölgelerini, son alevlenme tarihini ve Palovaroten / kronik steroid kullanımını öğren.',
        'Hava yolunu milimetrik ölç: Ağız açıklığı (interinsizal mesafe — TME ankilozu var mı?), servikal omurga hareket açıklığı (tam füzyon?), submandibüler/ön boyun kemik plakları (trakeostomi/krikotirotomi sahası açık mı?) ve burun pasajı açıklığı (nazal FOB planı!).',
        'Eklem kontraktürlerinin tam haritasını çıkar: Omuz, dirsek, kalça ve dizlerin sabit açıları nedir? Hasta evde nasıl yatıyor? (Ameliyat masası yastıklaması tam bu açılara göre uyanıkken prova edilir!)',
        'Solunum durumunu (TIS) değerlendir: Göğüs duvarı ekspansiyonu, diyafram (abdominal) solunumu, ortopne, gece baş ağrısı (hiperkapni!), ev NIV kullanımı ve efor dispnesi.',
      ],
      diagnosticsAndLabs: [
        'İleri TIS veya dispne varsa: Güncel SFT (ileri restriktif patern), oda havası SpO₂, bazal AKG / venöz bikarbonat (kronik hiperkapni!) ve Transtorasik EKO (Grup 3 PH / sağ ventrikül fonksiyonu!).',
        '12 Derivasyonlu EKG: FOP’ta sağ ventrikül yüklenmesi ve iletim anomalileri (RBBB, AV blok) bildirilmiştir.',
        'Akciğer Grafisi (ve gerekirse boyun/toraks BT): Trakea deviasyonu/basısı, boyun ön duvarındaki heterotopik kemik plaklarının (KBB trakeostomi planı için!) yeri ve akciğer hacmi.',
        'Gerekli Laboratuvar: Yalnızca klinik olarak şart olan testler tek seferde, en atravmatik yüzeyel venöz örnekleme (tercihen IV damar yolu açılırken aynı anda!) ile alınır; gereksiz tekrarlayan kan alımlarından kaçınılır!',
      ],
      optimizationAndConsults: [
        'Multidisipliner Planlama: Deneyimli anestezi uzmanı (uyanık FOB), KBB (acil uyanık trakeostomi B-planı), cerrah (minimal travmatik teknik) ve FOP uzmanı (ICC 4 günlük steroid profilaksisi / Palovaroten ayarı).',
        'Hasta/Aile ile Uyanık Pozisyonlama ve Uyanık Nazal FOB Görüşmesi: Hasta işlem öncesi ne bekleyeceğini bildiğinde anksiyete ve istemsiz hareket (travma!) minimal olur.',
        'Önceden YBÜ / ara YBÜ yatağı ayırtılır (orta–ileri TIS veya kilitli çene olgusunda günübirlik cerrahi kesinlikle yapılmaz!).',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel Anestezi (Uyanık Nazal FOB + Propofol/Remifentanil TIVA): Cerrahi gerektiğinde standart güvenli tekniktir. Periferik sinir bloğu, mandibular blok ve spinal/epidural anestezi KESİNLİKLE UYGULANMAZ!',
        'Çok yüzeyel, küçük cilt/mukozal işlemlerde derin kas/fasya iğnesi olmadan topikal anestezi veya FOP uzmanıyla onaylı minimal yüzeyel infiltrasyon düşünülebilir.',
      ],
      monitoringAndAccess: [
        'Atravmatik Yüzeyel Periferik IV Erişim: Turnikeyi aşırı sıkmadan, en deneyimli kişi tarafından tek girişte (gerekirse USG ile) açılır; hematom oluşursa derhal nazik bası uygulanır.',
        'NIBP Koruması: Manşon altına yumuşak pamuk/jel ped yerleştir, ölçüm aralığını 5–10 dk’da tut; uzun/majör cerrahide veya Grup 3 PH’de tekrarlayan manşon travmasını önlemek için USG eşliğinde tek girişli radyal arter hattı tercih edilir.',
        'Sürekli kapnografi, EKG, SpO₂, kantitatif TOF nöromusküler monitör ve vücut ısısı; odada KBB trakeostomi seti ve POCUS hazır.',
      ],
      airwayManagement: [
        'Altın Standart — Uyanık Nazotrakeal Fiberoptik Entübasyon (AFOI): (1) Daha geniş burun deliğine nazal vazokonstriktör (Oksimetazolin / Ksilometazolin) + bol kayganlaştırıcı + topikal %2–4 Lidokain uygula (Palovaroten alanlarda mukoza çok kuru/kırılgan → ekstra nazik!); (2) Spontan solunumu koruyan Deksmedetomidin / düşük doz Ketamin titre et; (3) Çeneyi ve boynu hiç zorlamadan, ince kaflı spiralli/nazal ETT (erişkinde genellikle 6,0–6,5 mm) ile FOB üzerinden entübe et!',
        'Kaf basıncı < 20 cmH₂O monitörize edilir; tüp sabitlenirken burun kanadı ve dudak/çene üzerine bası yapan sıkı flasterlerden kaçınılır.',
        'B-Planı: Nazal FOB başarısız olursa çeneyi zorla açmaya veya kör SGA itmeye ASLA çalışma — önceden hazır KBB ekibiyle uyanık lokal trakeostomiye geç!',
      ],
      inductionAndMaintenance: [
        'Tüp yeri kapnografi ve oskültasyonla kesin doğrulandıktan sonra Propofol + Remifentanil TIVA ile pürüzsüz indüksiyon ve idame yapılır (N₂O ve emetojenik inhalasyon monoterapisinden kaçın!).',
        'NMB şart değilse hiç verme; cerrahi için zorunluysa düşük doz Roküronyum (+ el altında Sugammadeks) veya Sisatrakuryum kullan ve kantitatif TOF ile izle.',
        'Güçlü IV Çoklu Antiemetik Profilaksi: Deksametazon (veya ICC profilaktik Metilprednizolon!) + Ondansetron + gerekirse Aprepitant/Droperidol — hepsi IV!',
      ],
      ventilationFluidPosition: [
        'Ventilasyon (TIS Koruması): PCV modu, VT 4–6 mL/kg PBW, düşük–orta PEEP (3–5 cmH₂O), yüksek solunum hızı, N₂O ✕; yüksek basınçlı recruitment manevrasından kaçın.',
        'Pozisyonlama ("Masayı Hastaya Uydur"): Hasta uyanıkken rahat ettiği pozisyonda ameliyat masasına alınır; kilitli eklemlerin ve kemik çıkıntılarının tamamı bol jel/köpük yastıklarla desteklenir, hiçbir ekstremite zorla gerilmez veya asılmaz!',
        'Sıvı Yönetimi: Hedefe yönelik övolemi (Grup 3 PH ve TIS’de aşırı sıvı yüklenmesinden kaçın).',
      ],
      emergenceAndExtubation: [
        'Yalnızca hasta TAM UYANIK, komutlara uyan, kantitatif TOFR ≥ 0,95, yeterli spontan tidal volüm/solunum eforu olan, mide içeriği boşaltılmış ve bulantısız iken 30–45° yarı oturur pozisyonda nazal ETT çıkarılır!',
        'Öksürük ve ıkınmasız sakin ekstübasyon (düşük doz Remifentanil/Deksmedetomidin); travmatik derin orofaringeal aspirasyondan kaçın (zaten kilitli çenede ağız açılmaz!).',
        'Ağır TIS, uzun cerrahi veya şüpheli hava yolu ödemi varsa ameliyathanede ekstübe etme — entübe şekilde YBÜ’ye al!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'TME ankilozu veya orta–ileri TIS bulunan tüm hastalar en az 24 saat YBÜ / ara YBÜ’de 30–45° yarı oturur pozisyonda, yakın solunum ve bulantı izlemi altında tutulur.',
        'Yatak başında nazofaringeal airway, ince nazal aspirasyon kateterleri, fiberoptik bronkoskop ve acil KBB erişimi hazır bulundurulur.',
      ],
      analgesiaStrategy: [
        'IM enjeksiyon ve sinir bloğu kesinlikle yasak olduğundan tamamen IV/oral multimodal analjezi: IV Parasetamol + ICC steroid rejimi + (böbrek/mide uygunsa) NSAİİ/COX-2 inhibitörü + yalnızca gerekirse düşük doz titre IV opioid (solunum depresyonu ve PONV’ye karşı yüksek uyanıklık!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'ICC 2024 4 Günlük Steroid Profilaksisi Takibi: Prednizon 2 mg/kg/gün (maks 100 mg/gün) 4 gün tamamlanır; cerrahi veya bası bölgelerinde 1–3 hafta içinde ağrılı şişlik/ısı artışı (gecikmiş flare-up!) gelişirse derhal FOP uzmanına bildirilir.',
        'Düşme Önleme: Hastane içinde en küçük yatak düşmesi veya çarpma bile büyük kemikleşme atağı başlatır → yatak kenarlıkları, yumuşak koruma ve iki kişilik atravmatik transfer şarttır!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'fop-awake-nasal-fob',
      title: 'TME Ankilozu ve Servikal Füzyonda Uyanık Nazal FOB Protokolü',
      badge: 'Hava Yolu Altın Kuralı',
      tone: 'rose',
      items: [
        'Neden Çene Asla Zorlanmaz?: TME açık görünse bile direkt laringoskopi çene kapsülünde mikrokanama ve alevlenme yaparak hastayı ömür boyu kilitli çeneye mahkûm edebilir; TME kilitliyse zaten ağız açılmaz ve SGA/LMA konulamaz.',
        'Adım Adım Uyanık Nazal FOB: (1) Nazal vazokonstriktör + bol jel + topikal Lidokain (Palovaroten alanlarda mukozal kanamaya ekstra dikkat!); (2) Spontan solunumu koruyan hafif Deksmedetomidin/Ketamin sedasyonu; (3) İnce spiralli/nazal ETT (genellikle 6,0–6,5 mm) ile atravmatik entübasyon.',
        'Acil B-Planı Gerçeği: Boyun ön duvarındaki heterotopik kemik plakları acil krikotirotomiyi (FONA) imkânsız hâle getirebilir → KBB ekibi indüksiyon öncesi boyun BT/palpasyonla değerlendirmesini yapmış ve uyanık trakeostomi için hazır olmalıdır.',
      ],
    },
    {
      id: 'fop-icc-do-not',
      title: 'ICC 2024 “DO NOT” Kılavuzu — İğne, Blok, Diş İşlemi ve Pozisyonlama',
      badge: 'Mutlak Yasaklar',
      tone: 'indigo',
      items: [
        'KESİNLİKLE YASAK: Tüm IM enjeksiyonlar (aşı, analjezik, antiemetik, sedatif), tüm periferik sinir blokları, diş hekimliğinde mandibular bloklar, spinal/epidural anestezi, kas biyopsisi ve elektif heterotopik kemik eksizyonu.',
        'SERBEST VE GÜVENLİ: Atravmatik yüzeyel periferik IV damar yolu açılması ve kan alımı (ICC 2024: dikkatli yüzeyel venipunktur FOP’ta güvenlidir!), oral ilaçlar ve yumuşak jel yastıklama.',
        'Diş Tedavisi Notu: Mandibular blok kalıcı çene ankilozunun en sık önlenebilir nedenidir → diş çekimi/dolguda yalnızca intraligamenter/interpapiller anestezi veya deneyimli merkezde uyanık nazal FOB ile genel anestezi uygulanır.',
      ],
    },
    {
      id: 'fop-steroid-palovarotene',
      title: 'ICC 2024 Perioperatif Steroid Alevlenme Profilaksisi ve Palovaroten',
      badge: 'Farmakoloji',
      tone: 'sky',
      items: [
        '4 Günlük Steroid Profilaksisi: Kaçınılmaz cerrahi, zorunlu çene/diş müdahalesi veya belirgin travmada ilk 24 saat içinde yüksek doz Prednizon / Prednizolon (2 mg/kg/gün, maksimum 100 mg/gün oral — veya eşdeğer IV Metilprednizolon) başlanır ve 4 gün sürdürülür (gerekirse sonrasında FOP uzmanıyla kısa COX-2/NSAİİ desteği).',
        'Palovaroten (RAR-γ Agonisti): FOP’ta yeni heterotopik kemikleşme hacmini azaltan ilk FDA onaylı ajandır. Mukokutanöz kuruluk (burun/dudak mukozası kolay kanar → nazal FOB’da bol kayganlaştırıcı!), erken epifiz kapanması ve güçlü CYP3A4 etkileşimleri açısından pre-op mutlaka kontrol edilmelidir.',
      ],
    },
    {
      id: 'fop-tis-ponv-aspiration',
      title: 'Torasik Yetmezlik (TIS), Korunan Diyafram ve Kilitli Çenede Aspirasyon Koruması',
      badge: 'Solunum & Ekstübasyon',
      tone: 'amber',
      items: [
        'Korunan Diyafram Avantajı: Göğüs duvarı tamamen kemikleşse bile diyafram FOP’tan korunur → ekstübasyonda baş/gövdeyi 30–45° yarı oturur konuma almak karın organlarının diyaframa basısını kaldırır ve solunumu dramatik rahatlatır.',
        'Kilitli Çenede Kusma = Hayati Kriz: Ağız açıklığı 0–1 cm olan hastada kusmuk ağızdan aspire edilemez! Bu nedenle Propofol TIVA + üçlü IV antiemetik profilaksi (Deksametazon + Ondansetron + Aprepitant/Droperidol) + opioid kısıtlaması + tam uyanık ekstübasyon vazgeçilmezdir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Kilitli Çene (TME Ankilozu) + Füze Boyunda Akut Hava Yolu Kaybı veya Post-Op Aspirasyon Krizi',
    subtitle: 'Ağız Açılamıyor (0–1 cm) · Direkt Laringoskopi ve SGA İmkânsız · Boyun Füze / Kemik Plaklı',
    triggers: [
      'Uyanık nazal FOB sırasında aşırı sedasyon/apne veya nazal kanamayla görüş kaybı',
      'Kilitli çenede postoperatif kusma/regürjitasyon ve ağızdan aspirasyon yapılamaması',
      'TIS zemininde ekstübasyon sonrası ani solunum yorgunluğu, hiperkapni veya laringospazm',
    ],
    recognition: [
      'Ağız açıklığı 0–1 cm iken ani desatürasyon, stridor, ventilasyon kaybı veya nazofarenksten mide içeriği/kan gelmesi',
      'Standart laringoskop, oral airway ve SGA/LMA fiziksel olarak yerleştirilemez!',
    ],
    immediateSteps: [
      '1. ÇENEYİ ASLA ZORLA AÇMAYA ÇALIŞMA VE NMB VERME! Yardım + KBB ekibini ACİL çağır, FiO₂ %100 yap, hastayı (kusma varsa!) derhal YAN POZİSYONA (lateral) al ve ince kateterle nazofarenksten/diş aralıklarından nazikçe aspire et.',
      '2. NAZAL OKSİJENASYON KÖPRÜSÜ KUR: İki burun deliğine nazikçe nazofaringeal airway veya HFNC / iki elli sıkı maske ventilasyonu (çeneyi zorlamadan!) ile oksijenasyonu sürdür; Roküronyum verildiyse DERHAL Sugammadeks 16 mg/kg IV ile spontan solunuma dön!',
      '3. ACİL NAZAL FOB ENTÜBASYONU: Deneyimli anestezi uzmanı tarafından nazal yoldan ince spiralli ETT ile hızlı FOB entübasyonu yap.',
      '4. NAZAL FOB BAŞARISIZSA → KBB ACİL CERRAHİ HAVA YOLU: Boyun ön duvarındaki heterotopik kemik plakları standart krikotirotomiyi (FONA) engelleyebileceğinden KBB cerrahı tarafından kemik plaklarından arınmış pencereden acil trakeostomi açılır (hayat kurtarıcı durumda ossifikasyon riski ikinci plandadır!).',
      '5. KRİZ SONRASI: Hasta entübe şekilde YBÜ’ye alınır ve acil hava yolu travmasına bağlı boyun alevlenmesini önlemek için derhal IV yüksek doz Metilprednizolon (ICC 4 günlük steroid profilaksisi) başlatılır!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Hava Yolu Krizi (CICO) Acil Protokolünü Aç',
  },
  quickChecklist: [
    'IM enjeksiyon, periferik sinir bloğu, mandibular blok ve spinal/epidural anestezi KESİNLİKLE yasaklandı; tüm ekibe duyuruldu.',
    'Hava yolu haritası çıkarıldı (ağız açıklığı / TME ankilozu, boyun füzyonu, ön boyun kemik plakları) → Uyanık Nazal FOB + KBB B-planı hazır!',
    'Ameliyat masasında uyanık pozisyonlama provası yapıldı ("masayı hastaya uydur" — sıfır eklem zorlaması, bol jel/köpük yastık).',
    'Yüzeyel atravmatik IV erişim + yumuşak pedli NIBP (veya majör vakada USG tek girişli radyal arter hattı) planlandı.',
    'Propofol + Remifentanil TIVA + üçlü IV PONV profilaksisi (kilitli çenede kusma = ölümcül aspirasyon!) hazırlandı.',
    'TIS / Grup 3 PH için EKO/AKG görüldü; PCV, VT 4–6 mL/kg PBW, PEEP 3–5 cmH₂O, N₂O kapalı ayarlandı.',
    'ICC 2024 4 günlük steroid alevlenme profilaksisi (Prednizon 2 mg/kg/gün [maks 100 mg] veya eşdeğer IV) ve YBÜ/NIV yatağı onaylandı.',
  ],
  contextualLinks: [
    {
      label: 'Asfiksiyan Torasik Distrofi — Jeune Sendromu (ORPHA:474 · Rijit Toraks)',
      href: '#arac=comorbidities&sub=jeune-syndrome',
      badge: 'Öksüz · Toraks',
    },
    {
      label: 'Kifoskolyoz (Torasik Yetmezlik & Grup 3 PH Yönetimi)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Komorbidite',
    },
    {
      label: 'Hava Yolu Krizi (CICO — Acil Protokol)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Santral Hava Yolu Obstrüksiyonu (Uyanık FOB & Zor Hava Yolu)',
      href: '#arac=comorbidities&sub=central-airway-obstruction',
      badge: 'Hava Yolu',
    },
    {
      label: 'Pulmoner Hipertansiyon (WHO Grup 3 PH & Kor Pulmonale)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'Preoperatif Pulmoner Risk & Solunum Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-op Modül',
    },
    {
      label: 'Deksmedetomidin (Uyanık Nazal FOB Sedasyonu)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks (16 mg/kg Acil NMB Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Kaplan FS, Al Mukaddam M, Baujat G, et al. The Medical Management of Fibrodysplasia Ossificans Progressiva: Current Treatment Considerations (International Clinical Council on FOP — ICC Guidelines, Updated 2024). Proc Intl Clin Council FOP. 2024.',
      type: 'guideline',
      note: 'IM enjeksiyon/mandibular blok/biyopsi yasağı, uyanık nazal FOB, 4 günlük Prednizon 2 mg/kg/gün (maks 100 mg) alevlenme profilaksisi ve Palovaroten kılavuzu.',
    },
    {
      citation:
        'Orphanet (ORPHA:337) & OrphanAnesthesia — Anaesthesia recommendations for Fibrodysplasia ossificans progressiva (Kilmartin E, et al.).',
      type: 'orphan',
      note: 'TME ankilozu, servikal füzyon, nöraksiyel/periferik blok yasağı, yüzeyel IV güvenliği, "masayı hastaya uydur" pozisyonlama ve PONV aspirasyon koruması.',
    },
    {
      citation:
        'Kilmartin E, Grunwald Z, Kaplan FS, Nussbaum BL. General anesthesia for dental procedures in patients with fibrodysplasia ossificans progressiva: a review of 42 cases in 30 patients. Anesth Analg. 2014;118(2):298-301.',
      type: 'trial',
      note: 'FOP hastalarında uyanık nazotrakeal fiberoptik entübasyonun, atravmatik IV erişimin ve düşük komplikasyon oranının klinik kanıtı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Fibrodysplasia Ossificans Progressiva & Thoracic Insufficiency Syndrome.',
      type: 'textbook',
      note: 'Torasik yetmezlik sendromu, korunan diyafram fizyolojisi, Grup 3 PH ve perioperatif hava yolu/ekstübasyon yönetimi.',
    },
  ],
};
