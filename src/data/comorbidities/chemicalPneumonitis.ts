import { ComorbidityDefinition } from '../../types/comorbidities';

export const chemicalPneumonitis: ComorbidityDefinition = {
  id: 'chemical-pneumonitis',
  name: 'Kimyasal Pnömonit (Mendelson Sendromu · Aspirasyon ve İnhalasyon Hasarı)',
  englishName:
    'Chemical Pneumonitis — Gastric Acid Aspiration (Mendelson Syndrome), Particulate Aspiration, Hydrocarbon / Lipoid & Toxic Gas Inhalation Pneumonitis',
  shortCode: 'Kimyasal Pnömonit',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  aliases: [
    'Kimyasal Pnömonit',
    'Chemical Pneumonitis',
    'Aspirasyon Pnömoniti',
    'Aspiration Pneumonitis',
    'Mendelson Sendromu',
    'Mendelson Syndrome',
    'Mide Asidi Aspirasyonu',
    'Gastrik Aspirasyon',
    'Partikül Aspirasyonu',
    'Hidrokarbon Pnömoniti',
    'Lipoid Pnömonit',
    'İnhalasyon Pnömoniti',
    'Toksik Gaz İnhalasyonu',
    'Klor Gazı Zehirlenmesi',
    'Fosgen',
    'Amonyak İnhalasyonu',
    'Silo Doldurucu Hastalığı',
    'GLP-1 Aspirasyon',
    'Gastrik USG',
    'RSI',
    'Hızlı Seri İndüksiyon',
    'Sodyum Sitrat',
  ],
  tags: [
    { label: 'Başlangıçta STERİL Kimyasal Yanık — Rutin Antibiyotik ve Steroid ✕', tone: 'rose' },
    { label: 'Trakeobronşiyal Salin Lavajı YAPMA · Partikül Varsa Erken Bronkoskopi', tone: 'amber' },
    { label: 'GLP-1 RA ve Dolu Mide: Yatak Başı Gastrik USG (> 1,5 mL/kg) + RSI', tone: 'indigo' },
    { label: 'Warner 2 Saat Kuralı · Mandell NEJM 2019 · ASA 2023/2024 · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · Mandell & Niederman (NEJM 2019) · ASA / Multisociety GLP-1 2024 · ESAIC Açlık & Gastrik USG · Stoelting’s 8. Baskı · Miller’s 10. Baskı',
  summary:
    'Kimyasal pnömonit, başta steril asidik mide içeriği (Mendelson sendromu: pH < 2,5; klasik eşik > 0,4 mL/kg veya erişkinde > 25 mL) olmak üzere, düşük viskoziteli hidrokarbonların, yağlı maddelerin (lipoid pnömonit) veya toksik irritan gazların (klor, amonyak, fosgen, azot dioksit) alt solunum yollarına ulaşmasıyla gelişen akut steril kimyasal akciğer yanığıdır. Anestezi pratiğinde aspirasyon, hava yolu kaynaklı morbidite ve mortalitenin önde gelen nedenlerindendir (NAP4). Klinik gidiş bifaziktir: saniyeler içinde doğrudan kostik epitel hasarı, sürfaktan inaktivasyonu ve bronkospazm (Faz 1); ardından 4–24 saat içinde yoğun nötrofilik inflamasyon, kapiller kaçak ve ARDS tablosu (Faz 2) gelişir. Yönetimin temel direkleri kanıta dayalı üç mutlak yasaktan geçer: (1) Başlangıçta profilaktik antibiyotik verme, (2) Sistemik kortikosteroid verme ve (3) Trakeobronşiyal salin/bikarbonat lavajı yapma. Tedavi oksijenasyon, akciğer koruyucu PEEP/ventilasyon, partikül tıkanıklığında erken bronkoskopi ve önlemede GLP-1 reseptör agonisti farkındalığı, yatak başı gastrik USG ve kusursuz hızlı seri indüksiyondur (RSI).',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — 3 MUTLAK YASAK VE ERKEN HAVA YOLU KORUMASI',
    message:
      '1) BAŞLANGIÇTA PROFİLAKTİK ANTİBİYOTİK VERME! ASİT ASPİRASYONU STERİL KİMYASAL YANIKTIR — AMPİRİK ANTİBİYOTİK MORTALİTEYİ AZALTMAZ, DİRENÇLİ NOZOKOMİYAL PATOJENLERİ SEÇER (YALNIZCA 48–72 SAATTE DÜZELMEYEN/KÖTÜLEŞEN OLGUDA VEYA İLEUS/FEKALOİD ASPİRASYONDA BAŞLA)! 2) SİSTEMİK KORTİKOSTEROİD VERME! ARDS VEYA MORTALİTEYİ AZALTMAZ, SEKONDER GRAM-NEGATİF PNÖMONİ RİSKİNİ ARTIRIR! 3) TRAKEOBRONŞİYAL SALİN VEYA BİKARBONAT LAVAJI YAPMA! ASİT SANİYELER İÇİNDE NÖTRALİZE OLUR; LAVAJ ASİDİ VE PARTİKÜLLERİ DİSTAL ALVEOLLERE İTER, SÜRFAKTANI YIKAR! 4) ASPİRASYON ANINDA POZİTİF BASINÇLI MASKE VENTİLASYONU VERMEDEN ÖNCE OROFARENKSİ VE TRAKEAYI HIZLA ASPİRE ET (BAŞ AŞAĞI / TRENDELENBURG)! 5) HİDROKARBON ASPİRASYONUNDA KUSTURMA VE GASTRİK LAVAJ KESİNLİKLE KONTRENDİKEDİR!',
  },
  cockpitHighlights: [
    {
      label: 'Üç Kanıta Dayalı Yasak',
      value: 'Antibiyotik ✕ · Steroid ✕ · Lavaj ✕',
      detail: 'İlk 48 saat steril yanık! Profilaktik antibiyotik, steroid ve ETT salin lavajı yararsız veya zararlıdır.',
      tone: 'rose',
    },
    {
      label: 'Bifazik Seyir ve 2 Saat Kuralı',
      value: 'Faz 1 (0–2 sa) · Faz 2 (4–24 sa)',
      detail: 'İlk 2 sa oda havasında SpO₂ > %95 + semptomsuz + temiz grafi → düşük risk; semptomatikse 24–48 sa YBÜ.',
      tone: 'amber',
    },
    {
      label: 'Güncel Dolu Mide Tarama',
      value: 'GLP-1 RA · Gastrik USG > 1,5 mL/kg',
      detail: 'Semaglutid/Tirzepatid, gebelik, ileus, diyabet: Sağ lateral antral USG’de katı içerik veya > 1,5 mL/kg = DOLU MİDE.',
      tone: 'indigo',
    },
    {
      label: 'Partikül ve İnhalasyon Farkı',
      value: 'Partikül → Bronkoskopi · Fosgen 6–24 sa',
      detail: 'Katı gıda tıkanıklığında erken bronkoskopi; suda az çözünen gazlarda (fosgen/NO₂) 24 saat geç ödem izlemi şart.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Bifazik Alveoler Hasar (Mendelson Sendromu): Asidik mide içeriği (pH < 2,5) hava yollarına girdiğinde 15–20 saniye içinde mukozada nötralize olur ancak doğrudan kostik kimyasal yanık çoktan başlamıştır. Faz 1 (ilk 1–2 saat): Tip I ve tip II alveoler epitel hücre nekrozu, sürfaktan kaybı, ani refleks bronkospazm, atelektazi ve hızla yükselen intrapulmoner şant (Qs/Qt). Faz 2 (4–6 saatte pik, 24–48 saate uzar): Alveoler makrofajlardan salınan IL-8 ve TNF-α aracılı yoğun nötrofil akını, endotel hasarı, proteinden zengin non-kardiyojenik akciğer ödemi ve ARDS tablosu.',
    'Hacim ve pH Eşiği: Klasik deneysel risk eşiği pH < 2,5 ve > 0,4 mL/kg (erişkinde yaklaşık > 25 mL) olarak tanımlansa da, pH < 1,5 olan çok düşük hacimler veya pH > 2,5 olan katı gıda partikülleri de ağır inflamasyon, hava yolu tıkanıklığı ve ARDS oluşturabilir.',
    'Kimyasal Pnömonit vs Bakteriyel Aspirasyon Pnömonisi: Kimyasal pnömonit (aspirasyon pnömoniti) akut, çoğunlukla tanıklı ve başlangıçta STERİL bir kimyasal yanık olup saatler içinde gelişir ve çoğu olguda 48–72 saatte antibiyotiksiz düzelir. Bakteriyel aspirasyon pnömonisi ise disfaji, inme veya kötü ağız hijyeni zemininde tekrarlayan mikroaspirasyonlarla günler içinde gelişen gerçek bir enfeksiyondur.',
    'Non-Gastrik Kimyasal Mekanizmalar (Hidrokarbonlar ve İrritan Gazlar): Gazyağı, benzin ve tiner gibi düşük viskoziteli, düşük yüzey gerilimli hidrokarbonlar aspirasyonla hızla distal alveollere yayılıp sürfaktanı çözer ve hemorajik pnömonit ile pnömatosel yapar. İnhalasyonel gazlarda hasar bölgesi suda çözünürlüğe bağlıdır: yüksek çözünürlüklü gazlar (amonyak, HCl, SO₂) dakikalar içinde üst hava yolu ve laringeal ödem yaparken, düşük çözünürlüklü gazlar (fosgen, NO₂, ozon) üst hava yolunu uyarmadan distal alveollere iner ve 6–24 saat sonra gecikmiş fulminan kimyasal akciğer ödemi oluşturur.',
  ],
  severityClassification: {
    title: 'Kimyasal Pnömonit Alt Tipleri ve Aspirasyon Pnömonisi Ayırıcı Tanı Matrisi',
    rows: [
      {
        stage: '1. Gastrik Asit Aspirasyonu (Mendelson Sendromu — Kimyasal Pnömonit)',
        criteria:
          'Tetikleyici: Steril asidik mide sıvısı (pH < 2,5) — indüksiyon/ekstübasyon, tok hasta, gebelik, GLP-1 RA, ileus · Başlangıç: Hızlı (< 2–6 saat); ani hipoksemi, bronkospazm, taşikardi, subfebril/yüksek ateş, lökositoz, sağ alt/üst lobda (sırtüstü) infiltrat',
        anestheticImplication:
          'Başlangıçta STERİL inflamasyon! Profilaktik antibiyotik ✕, steroid ✕, salin lavajı ✕. Destekleyici O₂ + PEEP / akciğer koruyucu ventilasyon; 48–72 saatte düzelmezse veya ileus/fekaloid içerik varsa antibiyotik başla.',
      },
      {
        stage: '2. Partiküllü (Katı Gıda) Aspirasyonu',
        criteria:
          'Tetikleyici: pH’dan bağımsız katı / yarı-katı mide içeriği · Klinik: Ani yüksek hava yolu basıncı, tek taraflı solunum sesi kaybı, lober/total atelektazi, şiddetli hipoksemi ve sonraki günlerde granülomatöz inflamasyon / sekonder enfeksiyon',
        anestheticImplication:
          'Yalnızca aspirasyon sondası yetmez — tıkanıklık veya lober atelektazi varsa ERKEN rijid veya fleksibl bronkoskopi ile partikülleri mekanik olarak çıkar! Salin lavajından kaçın.',
      },
      {
        stage: '3. Bakteriyel Aspirasyon Pnömonisi (Ayırıcı Tanı)',
        criteria:
          'Tetikleyici: Kolonize orofaringeal sekresyonların sessiz mikroaspirasyonu (inme, demans, nöromusküler hastalık, alkolizm, GİS obstrüksiyonu) · Başlangıç: Subakut (24–72 saat+), pürülan balgam, bağımlı segmentlerde konsolidasyon',
        anestheticImplication:
          'Gerçek bakteriyel enfeksiyondur — uygun ampirik antibiyotik tedavisi (Ampisilin-Sulbaktam veya hastane kaynaklıysa Piperasilin-Tazobaktam / Sefepim) şarttır; elektif cerrahi enfeksiyon düzelene kadar ertelenir.',
      },
      {
        stage: '4. Hidrokarbon ve Eksojen Lipoid Pnömonit',
        criteria:
          'Tetikleyici: Gazyağı, benzin, tiner, mobilya cilası (akut hidrokarbon) veya mineral yağ / parafin (kronik lipoid) · Klinik: Öksürük, boğulma, dakikalar–6 saat içinde takipne/hipoksemi, radyolojide geç pnömatosel ve hemorajik konsolidasyon',
        anestheticImplication:
          'KUSTURMA VE GASTRİK LAVAJ KESİNLİKLE YASAK (tekrar aspirasyon!). Aktif kömür yararsız/zararlıdır. Profilaktik antibiyotik ve steroid ✕; 6 saat asemptomatik + normal grafi yoksa yatırıp destekleyici O₂/PEEP uygula.',
      },
      {
        stage: '5. İnhalasyonel Toksik Gaz Kimyasal Pnömoniti (Klor · Amonyak · Fosgen · NO₂)',
        criteria:
          'Yüksek çözünürlük (Amonyak, HCl, SO₂): Anında üst hava yolu yanığı, stridor, laringeal ödem · Orta çözünürlük (Klor — çamaşır suyu + asit): Hem bronkospazm hem pnömonit · Düşük çözünürlük (Fosgen, NO₂, Ozon): İlk saatler sessiz, 6–24 saat sonra fulminan ARDS',
        anestheticImplication:
          'Üst hava yolu yanığında ses kısıklığı/stridor varsa GEÇ KALMADAN erken entübasyon (hızla zor hava yolu gelişir!). Fosgen / NO₂ maruziyetinde hasta başlangıçta iyi görünse bile EN AZ 24 SAAT gözlem şarttır!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Aspirasyon Anında Önce Pozisyon ve Aspirasyon — Maske ile Pozitif Basınç Verme',
      content:
        'Regürjitasyon veya kusma görüldüğü an hastayı hızla baş aşağı (Trendelenburg) ve mümkünse sağ lateral pozisyona çevir, geniş uçlu Yankauer sondasıyla orofarenksi temizle. Hava yolu temizlenmeden balon-valf-maske (BVM) ile pozitif basınç vermek mide içeriğini distal bronşlara iter! Ardından kaflı ETT ile trakeayı güvene al ve ilk pozitif nefesten hemen önce ETT içinden trakeal aspirasyon yap.',
    },
    {
      number: 2,
      title: 'Asla Trakeobronşiyal Salin / Bikarbonat Lavajı Yapma — Partikül Varsa Erken Bronkoskopi',
      content:
        'Mide asidi solunum mukozasına temas ettiği anda (15–20 saniye içinde) kimyasal hasarı yapar ve nötralize olur. ETT içinden salin veya bikarbonat yıkaması asidi etkisizleştirmez; tersine hasarı distal alveollere yayar, sürfaktanı yıkar ve şantı ağırlaştırır. Buna karşılık katı gıda partikülü aspirasyonu, inatçı yüksek tepe basıncı veya lober atelektazi varsa vakit kaybetmeden fleksibl veya rijid bronkoskopi yap.',
    },
    {
      number: 3,
      title: 'Profilaktik Antibiyotik ve Sistemik Kortikosteroid Kullanma (Mandell & Niederman, NEJM 2019)',
      content:
        'Kimyasal pnömonitin ilk 24–48 saatindeki ateş, lökositoz ve radyolojik infiltrat steril inflamasyona aittir. Profilaktik antibiyotik mortaliteyi azaltmaz, dirençli bakteriyel kolonizasyona yol açar; yalnızca 48–72 saatte klinik/radyolojik düzelme yoksa, yeni pürülan sekresyon/sepsis geliştiyse veya bağırsak obstrüksiyonu / fekaloid içerik aspire edildiyse başlanır. Sistemik kortikosteroidlerin yararı kanıtlanmamıştır ve gram-negatif süperenfeksiyonu artırır.',
    },
    {
      number: 4,
      title: 'Warner “2 Saat Kuralı” ile Taburculuk ve YBÜ Kararını Bilimsel Olarak Ver',
      content:
        'Perioperatif tanıklı aspirasyon sonrası hasta mutlaka en az 2 saat derlenme odasında yakından izlenir. 2. saatte oda havasında SpO₂ > %95 (veya bazal değerde), öksürük/hışıltı/takipne yok ve kontrol akciğer grafisi tamamen normalse ciddi kimyasal pnömonit olasılığı çok düşüktür. Herhangi bir desatürasyon, bronkospazm, takipne veya radyolojik infiltrat varsa hasta kesinlikle taburcu edilmez — bifazik Faz 2 kötüleşmesi (4–24 saat) için YBÜ / ara YBÜ’ye yatırılır.',
    },
    {
      number: 5,
      title: 'Modern Önleme: GLP-1 Reseptör Agonistleri (2024 Uzlaşı) ve Yatak Başı Gastrik USG',
      content:
        'Semaglutid, Tirzepatid ve Liraglutid gibi GLP-1 reseptör agonistleri mide boşalmasını ciddi biçimde geciktirir ve standart 8 saat açlığa rağmen katı mide içeriği bırakabilir. 2024 çok dernekli uzlaşıya göre: GİS semptomu (bulantı, kusma, erken doyma) olan, doz artırım fazındaki veya riskli hastalarda ameliyat öncesi 24 saat berrak sıvı diyeti ve yatak başı sağ lateral antral gastrik USG (Perlas derecelendirmesi; katı içerik veya hesaplanan hacim > 1,5 mL/kg = DOLU MİDE) ile risk katmanlaması yapılır.',
    },
    {
      number: 6,
      title: 'Yüksek Riskli Hastada Farmakolojik Profilaksi + Kusursuz RSI (Roküronyum 1,2 mg/kg / Video Laringoskop)',
      content:
        'Dolu mide, acil cerrahi, gebelik (≥ 18–20 hafta), ağır GÖRH, ileus ve diyabetik gastroparezide: hızlı etki için 30 mL 0,3 M Sodyum Sitrat (partikülsüz antasit) + zaman varsa IV Pantoprazol/Famotidin + Metoklopramid (ileus yoksa). İndüksiyonda baş 20–30° yukarıda tam preoksijenasyon, Roküronyum 1,2 mg/kg (veya Süksinilkolin 1–1,5 mg/kg), video laringoskopi ile ilk geçişte kaflı ETT ve ekstübasyonda tam uyanık + TOFR ≥ 0,95 sağlanır.',
    },
    {
      number: 7,
      title: 'Ağır Kimyasal Pnömonitte ARDS İlkeleri: Akciğer Koruyucu Ventilasyon ve PEEP',
      content:
        'Faz 2’de gelişen kimyasal ARDS’de VT 6 mL/kg PBW, plato basıncı < 30 cmH₂O, sürücü basınç (ΔP) < 15 cmH₂O ve oksijenasyona göre titre edilen PEEP (5–15 cmH₂O) uygulanır. Refrakter bronkospazmda inhale β₂-agonist (Salbutamol) eklenir; ağır refrakter hipoksemide (PaO₂/FiO₂ < 150) prone pozisyon ve gerekirse VV-ECMO değerlendirilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Oksijenasyon (SpO₂ / PaO₂)',
      direction: 'up',
      target: 'SpO₂ ≥ %92–96 (ağır ARDS’de %88–95, PaO₂ ≥ 60 mmHg)',
      rationale:
        'Sürfaktan kaybı ve atelektazi nedeniyle hızla artan intrapulmoner şanta karşı erken PEEP ve kontrollü FiO₂ ile doku hipoksisini önler.',
    },
    {
      parameter: 'Ventilasyon Basınçları (VT · Pplato · ΔP · PEEP)',
      direction: 'down',
      target: 'VT 6 mL/kg PBW · Pplato < 30 cmH₂O · ΔP < 15 cmH₂O · PEEP 5–12+ cmH₂O',
      rationale:
        'Kimyasal yanıkla heterojen sertleşmiş akciğerde barotravma, volütravma ve ikincil ventilatör ilişkili akciğer hasarını (VILI) önler.',
    },
    {
      parameter: 'İntravasküler Volüm ve Sıvı Dengesi',
      direction: 'stable',
      target: 'Konservatif övolemi (şok yoksa aşırı kristaloidden kaçın)',
      rationale:
        'Faz 2 kapiller geçirgenlik artışı sırasında aşırı sıvı yükü alveoler ödemi ve şantı doğrudan ağırlaştırır; buna karşılık sepsis veya masif üçüncü boşluk kaybında organ perfüzyonu (OAB ≥ 65 mmHg) korunmalıdır.',
    },
    {
      parameter: 'Hava Yolu Direnci (Bronkospazm Kontrolü)',
      direction: 'down',
      target: 'Tepe basıncı < 35 cmH₂O · Ekspiratuar akım serbest (oto-PEEP yok)',
      rationale:
        'Asit irritasyonu şiddetli refleks bronkospazm tetikler; inhale β₂-agonist ve yeterli anestezi derinliği hava yolu direncini düşürür.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'İlk 48 Saatte Rutin / Profilaktik Antibiyotik Başlanması (Komplike Olmayan Asit Aspirasyonu)',
        detail:
          'Steril kimyasal pnömonitte profilaktik antibiyotik mortaliteyi azaltmaz, YBÜ süresini kısaltmaz; aksine çoklu ilaç dirençli (MDR) gram-negatif ve MRSA süperenfeksiyon riskini artırır.',
        alternative:
          '48–72 saat klinik/radyolojik izlem; yalnızca düzelmeyen/kötüleşen olguda, bağırsak obstrüksiyonu / fekaloid aspirasyonda veya immünsüpresyonda hedefe yönelik antibiyotik başla.',
      },
      {
        agent: 'Sistemik Kortikosteroidler (Metilprednizolon, Deksametazon, Hidrokortizon)',
        detail:
          'Klinik çalışmalar kimyasal pnömonitte sistemik steroidlerin ARDS’yi veya mortaliteyi azaltmadığını, aksine sekonder gram-negatif bakteriyel pnömoniyi artırdığını göstermiştir.',
        alternative:
          'Akciğer koruyucu ventilasyon, PEEP ve bronkospazm varsa inhale β₂-agonist (yalnızca eşlik eden ağır astım/KOAH atağı veya refrakter septik şok gibi ayrı endikasyon varsa düşün).',
      },
      {
        agent: 'ETT İçinden Trakeobronşiyal Salin veya Sodyum Bikarbonat Lavajı',
        detail:
          'Asit saniyeler içinde dokuda nötralize olur; sıvı lavajı asit/partikülleri daha distal alveollere sürükler, sürfaktanı yıkar ve şantı ağırlaştırır.',
        alternative: 'Hızlı nazik kuru trakeal aspirasyon; katı partikül varsa erken fleksibl/rijid bronkoskopi.',
      },
      {
        agent: 'Partiküllü Antasitler (Magnezyum Trisilikat, Alüminyum Hidroksit Süspansiyonları)',
        detail:
          'Aspire edildiklerinde mide pH’sı yüksek olsa bile çözünmeyen mineral partikülleri akciğerde ağır kronik granülomatöz kimyasal pnömonit yapar.',
        alternative: 'Yalnızca berrak, partikülsüz antasit: 0,3 M Sodyum Sitrat (30 mL PO).',
      },
      {
        agent: 'Hidrokarbon Aspirasyonunda Kusturma (İpeka), Gastrik Lavaj veya Aktif Kömür',
        detail:
          'Düşük viskoziteli hidrokarbonlar (gazyağı, benzin, tiner) kusma veya nazogastrik sonda yerleştirme sırasında yeniden aspire edilerek ölümcül hemorajik pnömonit yapar.',
        alternative: 'Spontan izlem, destekleyici O₂ / PEEP ve kontamine giysilerin uzaklaştırılması.',
      },
      {
        agent: 'Bağırsak Obstrüksiyonu veya Perforasyonda Metoklopramid / Prokinetikler',
        detail:
          'Mekanik tıkanıklığa karşı artan peristaltizm perforasyon riskini ve kusma şiddetini artırır.',
        alternative: 'İndüksiyon öncesi nazogastrik dekompresyon + Sodyum Sitrat / IV PPI + RSI.',
      },
    ],
    caution: [
      {
        agent: 'Krikoid Bası (Sellick Manevrası)',
        detail:
          'Modern görüntüleme ve IRIS çalışması rutin krikoid basının aspirasyonu kesin önlemediğini, yanlış uygulandığında özofagusu yana itip laringoskopik görüşü ve ventilasyonu zorlaştırdığını göstermiştir.',
        alternative:
          'Uygulanıyorsa ve laringoskopik görüşü veya entübasyonu zorlaştırıyorsa derhal gevşet / bırak; video laringoskopi ve tam kas gevşemesine odaklan.',
      },
      {
        agent: 'Supraglottik Hava Yolu Cihazları (Standart 1. Nesil LMA) — Yüksek Aspirasyon Riskinde',
        detail:
          'Özofagusu izole etmez ve regürjitasyona karşı koruma sağlamaz; dolu mide, ağır GÖRH, obezite, gebelik veya GLP-1 RA semptomatik hastasında kullanılmamalıdır.',
        alternative: 'Kaflı endotrakeal tüp (ETT) ile RSI; acil kurtarma gerekirse gastrik drenaj kanallı 2. nesil SGA.',
      },
      {
        agent: 'Yüksek Doz İnhalasyon Anestezikleri ve N₂O — Aktif Kimyasal Pnömonitte',
        detail:
          'Ağır V/Q uyumsuzluğu ve yüksek FiO₂ gereksinimi nedeniyle N₂O kontrendike düzeyde sakıncalıdır; Desfluran hava yolu irritasyonuyla bronkospazmı tetikleyebilir.',
        alternative: 'O₂ / hava karışımı + Sevofluran veya Propofol TIVA.',
      },
    ],
    preferred: [
      {
        agent: '0,3 M Sodyum Sitrat (30 mL PO — Berrak Partikülsüz Antasit)',
        detail:
          'Ağızdan alımdan hemen sonra (1–5 dk içinde) mide asiditesini hızla pH > 2,5 üzerine çıkarır; etkisi yaklaşık 30–60 dk sürer (acil sezaryen ve yüksek riskli acil RSI için altın standarttır).',
      },
      {
        agent: 'IV Pantoprazol (40 mg) veya IV Famotidin (20 mg) + IV Metoklopramid (10 mg)',
        detail:
          'Zamanı olan (≥ 30–60 dk) yüksek riskli hastalarda mide asit salgısını azaltır ve alt özofagus sfinkter tonusu ile mide boşalmasını iyileştirir (ileus/perforasyon yoksa).',
      },
      {
        agent: 'Roküronyum (1,2 mg/kg IV) + Sugammadeks Yedeği (veya Süksinilkolin 1–1,5 mg/kg IV)',
        detail:
          '45–60 saniyede kusursuz entübasyon koşulları sağlayarak indüksiyon–entübasyon arasındaki korumasız apne penceresini en aza indirir.',
      },
      {
        agent: 'İnhale β₂-Agonist (Salbutamol / Albuterol)',
        detail:
          'Asit veya irritan gaz maruziyetine bağlı şiddetli refleks bronkospazmda hava yolu direncini ve hışıltıyı güvenle azaltır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'GLP-1 / GIP Reseptör Agonistleri (Semaglutid, Tirzepatid, Liraglutid, Dulaglutid)',
        action: 'individualize',
        actionLabel: '2024 ÇOK DERNEKLİ UZLAŞI: RİSK DEĞERLENDİRMESİ + GASTRİK USG',
        timing:
          'GİS semptomu (bulantı, kusma, şişkinlik) yoksa çoğu hastada sürdürülüp yüksek riskli gruplarda ameliyat öncesi 24 saat berrak sıvı diyeti uygulanabilir; doz artırım fazında, diyabetik gastroparezide veya GİS semptomu varsa yatak başı gastrik USG ile mide içeriği doğrulanır (doluysa erteleme veya RSI).',
        rationale:
          'Uzun yarı ömürleri nedeniyle tek başına kısa süreli kesme her zaman boş mideyi garanti etmez; klinik semptom + 24 saat sıvı diyeti + gastrik USG en güvenilir stratejidir.',
      },
      {
        drugClass: 'Kronik Proton Pompa İnhibitörleri (PPI) ve H₂ Reseptör Blokerleri',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM ET',
        timing: 'Elektif ve acil cerrahi sabahı küçük bir yudum suyla alınır.',
        rationale:
          'GÖRH hastalarında mide asiditesini azaltır; ancak uzun süreli yüksek pH’nın gastrik bakteriyel kolonizasyonu artırabileceği unutulmamalıdır (aspirasyon gelişirse 48 sa sonunda süperenfeksiyon takibi!).',
      },
      {
        drugClass: 'Kronik Opioidler ve Antikolinerjik İlaçlar',
        action: 'individualize',
        actionLabel: 'GECİKMİŞ MİDE BOŞALMASI RİSKİNİ HESABA KAT',
        timing: 'Yoksunluk riski nedeniyle kronik bazal opioid aniden kesilmez; ancak hasta dolu mide adayı kabul edilerek gerekirse gastrik USG ve RSI planlanır.',
        rationale: 'Opioidler ve antikolinerjikler pilor spazmı ve gastrik staz yaparak sessiz dolu mide oluşturur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Kimyasal Pnömonit (Aspirasyon, Hidrokarbon veya İnhalasyon Gazı Sonrası Hipoksemi / İnfiltrat / Bronkospazm)',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF CERRAHİLERİ KESİNLİKLE ERTELE',
      detail:
        'Bifazik Faz 2 inflamasyonu ve ARDS progresyonu riski nedeniyle aktif kimyasal pnömonitte elektif cerrahi yapılmaz; yalnızca yaşam veya uzuv kurtarıcı acil cerrahiler YBÜ ve akciğer koruyucu ventilasyonla yürütülür.',
    },
    {
      condition: 'Preoperatif Yatak Başı Gastrik USG’de Dolu Mide (Katı İçerik veya Sağ Lateral Tahmini Volüm > 1,5 mL/kg) — Elektif Vaka',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE / AÇLIK SÜRESİNİ UZAT',
      detail:
        'Özellikle GLP-1 RA kullanan, diyabetik gastroparezili veya açlık uyumu şüpheli elektif hastada dolu mide saptanırsa vaka ertelenir; geciktirilemeyen cerrahilerde RSI uygulanır.',
    },
    {
      condition: 'Suda Düşük Çözünürlüklü Toksik Gaz Maruziyeti (Fosgen, NO₂, Ozon) — Son 24 Saat',
      decision: 'defer',
      decisionLabel: 'EN AZ 24 SAAT GÖZLEM VE TAM TEMİZLİĞE KADAR ERTELE',
      detail:
        'Bu gazlar ilk saatlerde tamamen asemptomatik seyredip 6–24 saat sonra ani fulminan kimyasal akciğer ödemi ve ARDS geliştirebilir.',
    },
    {
      condition: 'Tanıklı Hafif Perioperatif Aspirasyon Sonrası Warner 2 Saat Kriterlerinin Tamamının Karşılanması',
      decision: 'individualize',
      decisionLabel: 'CERRAHİNİN ACİLİYETİNE GÖRE KARAR VER — 2 SAAT GÖZLEM ŞART',
      detail:
        'İndüksiyonda aspirasyon olduysa elektif vaka genellikle durdurulup hasta 2 saat yakından gözlenir; 2. saatte oda havasında SpO₂ > %95, semptom yok ve grafi temizse ciddi pnömonit riski çok düşüktür.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Aspirasyon Risk Taraması: Son katı ve berrak sıvı alım saati, acil cerrahi / travma, gebelik (≥ 18–20 hafta), semptomatik GÖRH / hiatal herni, akalazya / özofagus divertikülü, bağırsak obstrüksiyonu, diyabetik gastroparezi, kronik böbrek hastalığı, kronik opioid ve GLP-1 reseptör agonisti (Semaglutid, Tirzepatid, Liraglutid) kullanımı sorgulanır.',
        'Mevcut Kimyasal Pnömonit / İnhalasyon Öyküsü: Maruziyet maddesi (mide asidi, gıda partikülü, gazyağı/tiner, çamaşır suyu + asit [klor], amonyak, fosgen, duman), maruziyet saati, ses kısıklığı / stridor (üst hava yolu yanığı!), öksürük, hışıltı ve dispne değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Yatak Başı Gastrik USG (Perlas Protokolü): Şüpheli dolu mide, GLP-1 RA veya belirsiz açlıkta sırtüstü ve sağ lateral dekübit pozisyonda gastrik antrum değerlendirilir — Derece 0 (boş), Derece 1 (yalnızca sağ lateralde az berrak sıvı; ≤ 1,5 mL/kg → düşük risk), Derece 2 (her iki pozisyonda berrak sıvı veya > 1,5 mL/kg ya da herhangi bir katı içerik → DOLU MİDE!).',
        'Aktif Pnömonit Tetkikleri: Seri nabız oksimetresi ve AKG (PaO₂/FiO₂, PaCO₂, pH), akciğer grafisi (sırtüstü aspirasyonda en sık sağ alt lob superior segmenti ve sağ üst lob posterior segmenti etkilenir; ilk 1–2 saatte normal olabilir!), gerekirse karboksihemoglobin / methemoglobin (duman inhalasyonunda).',
      ],
      optimizationAndConsults: [
        'Yüksek riskli hastada açlık kuralları (2–4–6–8 saat), gerekirse 0,3 M Sodyum Sitrat + IV PPI/H₂ bloker + Metoklopramid profilaksisi, bağırsak obstrüksiyonunda indüksiyon öncesi nazogastrik dekompresyon ve ağır kimyasal pnömonitte postoperatif YBÜ yatağı önceden hazırlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Rejyonal Anestezi Önceliği: Uygun cerrahilerde (örn. sezaryen, ekstremite cerrahisi) derin sedasyon olmadan uygulanan rejyonal anestezi, koruyucu hava yolu reflekslerini koruyarak aspirasyon riskini en aza indirir.',
        'Genel Anestezi Gerekiyorsa: Yüksek riskli tüm olgularda standart olarak Hızlı Seri İndüksiyon (RSI) ve kaflı endotrakeal entübasyon uygulanır.',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörizasyonuna ek: Sürekli kapnografi (EtCO₂), tepe/plato hava yolu basıncı ve spirometri (ani kompliyans düşüşü veya bronkospazmın erken saptanması), kantitatif TOF monitörü; aktif ağır kimyasal pnömonitte invaziv arteriyel kateter (seri AKG ve P/F oranı takibi).',
      ],
      airwayManagement: [
        'Kusursuz RSI Protokolü: Baş 20–30° yukarıda, 3–5 dk %100 O₂ preoksijenasyon (EtO₂ > %85–90), güçlü çalışır vakum + geniş uçlu Yankauer aspiratör yastık yanında açık, video laringoskop hazır, Roküronyum 1,2 mg/kg (veya Süksinilkolin 1–1,5 mg/kg), maske ventilasyondan kaçınma (desatürasyonda < 15 cmH₂O nazik kurtarma nefesi) ve kaflı ETT’nin hemen şişirilmesi.',
        'Üst Hava Yolu Kimyasal Yanığı (Amonyak / HCl / Duman): Ses kısıklığı, stridor veya orofaringeal ödem varsa ödem hızla hava yolunu kapatmadan erken kontrollü entübasyon (gerekirse uyanık fiberoptik / video laringoskopi + küçük çaplı ETT) yapılır.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Aktif kimyasal pnömonit veya aspirasyon sonrası VT 6–8 mL/kg PBW (ARDS geliştiyse 6 mL/kg PBW), Pplato < 30 cmH₂O, ΔP < 15 cmH₂O ve PEEP 5–12 cmH₂O uygulanır; bronkospazmda inhale Salbutamol eklenir.',
        'Sıvı Yönetimi: Kapiller geçirgenlik artışını ağırlaştırmamak için aşırı kristaloid yükünden kaçınılır; dengeli konservatif övolemi hedeflenir.',
      ],
      emergenceAndExtubation: [
        'İkinci En Yüksek Risk Anı (Ekstübasyon): Tüm perioperatif aspirasyonların yaklaşık %20–30’u ekstübasyon ve derlenme sırasında gelişir! Kantitatif TOFR ≥ 0,95 (Sugammadeks ile), mide doluysa ekstübasyon öncesi nazogastrik aspirasyon, temiz orofarenks ve %100 uyanık koruyucu refleksler geri dönmeden ekstübe etme.',
        'Ağır Aspirasyon / Kimyasal ARDS: İntraoperatif belirgin aspirasyon sonrası FiO₂ gereksinimi > %50, PEEP > 8 cmH₂O veya artan şant varsa ameliyathanede ekstübe etme — entübe olarak YBÜ’ye transfer et.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Warner 2 Saat Değerlendirmesi: Tanıklı perioperatif aspirasyon sonrası hasta en az 2 saat PACU’da yakından izlenir; 2. saatte oda havasında SpO₂ > %95, öksürük/hışıltı/takipne yok ve 2. saat akciğer grafisi normalse düşük risk grubudur. Herhangi bir bulgu varsa 24–48 saat YBÜ / ara YBÜ yatışı zorunludur.',
        'Fosgen / NO₂ / Ozon İnhalasyonu: Hasta acil serviste veya PACU’da tamamen iyi görünse bile gecikmiş Faz 2 kimyasal akciğer ödemi nedeniyle en az 24 saat monitörize gözlemde tutulur.',
      ],
      analgesiaStrategy: [
        'Koruyucu öksürük refleksini ve bilinci baskılamayan multimodal opioid koruyucu analjezi (Parasetamol, rejyonal bloklar); ağır sedasyon ve benzodiazepinlerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        '48–72 Saat Kuralı (Sekonder Bakteriyel Süperenfeksiyon Takibi): İlk 48 saatte ateş ve lökositoz steril kimyasal pnömonitin parçasıdır; ancak 48–72 saat sonra ateş, pürülan balgam, oksijen gereksinimi veya radyolojik infiltrat artıyorsa endotrakeal aspirat / BAL kültürü alınarak hedefe yönelik antibiyotik (hastane kaynaklıysa Piperasilin-Tazobaktam veya Sefepim) başlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'cp-antibiotic-steroid-lavage-myths',
      title: 'Kanıta Dayalı 3 Büyük Kural: Neden Antibiyotik, Steroid ve Salin Lavajı YOK?',
      badge: 'NEJM 2019 · Kanıt Özeti',
      tone: 'rose',
      items: [
        '1. Profilaktik Antibiyotik Neden Verilmez?: Sağlıklı bireyin pH < 2,5 mide içeriği sterildir. Dragan ve ark. ile Mandell & Niederman (NEJM 2019) verileri, erken ampirik antibiyotiğin mortaliteyi azaltmadığını, aksine antibiyotik direnci ve dirençli nozokomiyal pnömoni (Pseudomonas, MRSA) riskini artırdığını göstermiştir. İstisnalar: Bağırsak obstrüksiyonu / fekaloid aspirasyon, ağır immünsüpresyon, açık septik şok veya 48–72 saatte düzelmeyen / kötüleşen klinik.',
        '2. Sistemik Kortikosteroid Neden Verilmez?: Wolfe ve ark. dahil çok sayıda kontrollü klinik çalışmada metilprednizolon veya deksametazonun kimyasal pnömonitte ARDS’yi ya da mortaliteyi önlemediği, buna karşılık sekonder gram-negatif bakteriyel pnömoni oranını anlamlı artırdığı gösterilmiştir.',
        '3. Trakeobronşiyal Salin / Bikarbonat Lavajı Neden Zararlıdır?: Hidroklorik asit alveolokapiller epitele temas ettiği ilk 15–20 saniyede kimyasal yanığı oluşturur ve doku tamponlarıyla nötralize olur. ETT’den sıvı vermek pH’yı düzeltmez; aksine kalıntıları daha geniş alveoler alana yayar, sürfaktanı yıkar ve şantı kötüleştirir. Katı partikül tıkanıklığının tek doğru tedavisi erken bronkoskopik çıkarımdır.',
      ],
    },
    {
      id: 'cp-glp1-gastric-usg',
      title: 'Güncel Anestezi Pratiği: GLP-1 Reseptör Agonistleri ve Yatak Başı Gastrik USG',
      badge: '2024 Uzlaşı · Perlas',
      tone: 'indigo',
      items: [
        'GLP-1 RA Riski (Semaglutid, Tirzepatid, Liraglutid, Dulaglutid): Gastrik boşalmayı yavaşlatarak standart 8 saat açlığa rağmen katı mide içeriği ve perioperatif regürjitasyon riski oluşturur. En yüksek risk: Doz artırım (eskale) fazı, yüksek dozlar, haftalık preparatlar ve mevcut GİS semptomları (bulantı, kusma, reflü, erken doyma).',
        '2024 Çok Dernekli Uzlaşı (ASA / AGA / ACG / ISPCOP / SAGES): Çoğu hastada ilaç kesilmeden risk değerlendirmesi yapılabilir; yüksek riskli hastalarda ameliyat öncesi 24 saat berrak sıvı diyeti önerilir. Aktif GİS semptomu varsa elektif cerrahi ertelenir; şüpheli olgularda yatak başı gastrik USG uygulanır.',
        'Yatak Başı Gastrik USG (Perlas 3 Dereceli Sistem): Sağ lateral dekübit pozisyonda gastrik antrum kesit alanı (CSA) ölçülür. Derece 0 (boş) ve Derece 1 (yalnızca sağ lateralde az berrak sıvı, hesaplanan hacim ≤ 1,5 mL/kg) → düşük risk. Derece 2 (hem sırtüstü hem sağ lateralde berrak sıvı veya hacim > 1,5 mL/kg) ya da herhangi bir katı/kalın sıvı içerik → DOLU MİDE (elektif vakayı ertele veya zorunluysa RSI uygula!).',
      ],
    },
    {
      id: 'cp-non-gastric-subtypes',
      title: 'Gastrik Dışı Kimyasal Pnömonitler: Hidrokarbon, Lipoid ve Toksik İnhalasyon Gazları',
      badge: 'Toksikoloji · İnhalasyon',
      tone: 'sky',
      items: [
        'Hidrokarbon Pnömoniti (Gazyağı, Benzin, Tiner, Mobilya Cilası): Düşük yüzey gerilimi nedeniyle aspirasyonla hızla distal alveollere yayılır, sürfaktanı eritir ve hemorajik kimyasal pnömonit yapar. Kusturma, gastrik lavaj ve aktif kömür KESİNLİKLE YASAKTIR. 6 saat boyunca asemptomatik, oda havasında normal SpO₂ ve normal akciğer grafisi olan olgular güvenle taburcu edilebilir; semptomatik olgularda destekleyici O₂/PEEP uygulanır (rutin antibiyotik ve steroid ✕).',
        'Eksojen Lipoid Pnömonit: Kronik mineral yağ (laksatif), burun damlası (parafin/vazelin) veya ateş yutma gösterisi (petrol türevi) aspirasyonuyla gelişen kronik yabancı cisim makrofaj inflamasyonudur; radyolojide akciğer kanserini taklit edebilir ve BT’de yağ dansitesinde (−30 ila −150 HU) konsolidasyon tipiktir.',
        'İnhalasyonel İrritan Gazlar (Çözünürlük Kuralı): Amonyak, HCl ve SO₂ (suda yüksek çözünürlük) anında göz/burun yanması, laringospazm ve üst hava yolu ödemi yapar → erken entübasyon eşiği düşük tutulmalıdır. Klor gazı (çamaşır suyu + tuz ruhu karışımı) hem üst hava yolu/bronkospazm hem alveoler ödem yapar. Fosgen, azot dioksit (NO₂ — silo doldurucu hastalığı) ve ozon (düşük çözünürlük) ilk saatlerde sessiz kalıp 6–24 saat sonra fulminan kimyasal akciğer ödemi ve ARDS ile patlar → en az 24 saat zorunlu gözlem!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / İndüksiyon Akut Gastrik Aspirasyon ve Kimyasal Pnömonit Kriz Protokolü',
    subtitle: 'Tanıklı Regürjitasyon veya Kusmada İlk 60 Saniye ve Sonraki Yönetim',
    triggers: [
      'Dolu mide / acil cerrahi, GLP-1 RA kullanımı, ileus, gebelik veya yüzeyel anestezi sırasında kusma / sessiz regürjitasyon',
      'Zor maske ventilasyonuyla mide şişmesi, laringoskopi sırasında öğürme veya tam uyanmadan yapılan ekstübasyon',
    ],
    recognition: [
      'Orofarenkste, LMA içinde veya ETT lümeninde mide sıvısı, safra ya da gıda partikülü görülmesi',
      'Ani desatürasyon (SpO₂ ↓), yükselen hava yolu tepe ve plato basınçları, ani şiddetli bronkospazm / hışıltı ve taşikardi',
      'ETT içinden köpüklü veya asidik sekresyon gelmesi ve hızla bozulan PaO₂/FiO₂ oranı',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR · POZİSYON VE HIZLI ASPİRASYON (BVM VERME!): Masayı derhal baş aşağı (Trendelenburg) ve mümkünse sağ lateral pozisyona çevir. Pozitif basınçlı maske ventilasyonu vermeden önce geniş uçlu Yankauer sondasıyla orofarenksi temizle.',
      '2. HAVA YOLUNU KAFLI ETT İLE İZOLE ET VE KURU TRAKEAL ASPİRASYON YAP: Hızla kaflı endotrakeal tüp yerleştir, kafı şişir ve ilk pozitif basınçlı nefesten hemen önce ETT içinden trakeayı aspire et. ASLA salin veya bikarbonat lavajı yapma!',
      '3. OKSİJENASYON, PEEP VE BRONKOSPAZM TEDAVİSİ: %100 O₂ başla, PEEP 5–10 cmH₂O ve akciğer koruyucu ventilasyon (VT 6–8 mL/kg PBW) ayarla. Bronkospazm varsa inhale Salbutamol uygula; mideyi dekomprese etmek için orogastrik / nazogastrik sonda tak.',
      '4. PARTİKÜL VARSA ERKEN BRONKOSKOPİ · ANTİBİYOTİK VE STEROİD VERME: Katı gıda aspirasyonu, inatçı yüksek tepe basıncı veya tek taraflı solunum sesi kaybı varsa erken fleksibl/rijid bronkoskopi yap. Profilaktik antibiyotik ve sistemik kortikosteroid BAŞLAMA (yalnızca fekaloid / ileus içeriği varsa antibiyotik değerlendir).',
      '5. CERRAHİYİ DEĞERLENDİR VE WARNER 2 SAAT KURALINI UYGULA: Elektif cerrahiyse vakayı iptal et / en kısa sürede sonlandır. Hasta ekstübe edildiyse en az 2 saat PACU’da izle; 2. saatte oda havasında SpO₂ > %95, semptom yok ve akciğer grafisi normalse düşük risktir. Herhangi bir hipoksemi, bronkospazm veya infiltrat varsa 24–48 saat YBÜ / ara YBÜ’ye yatır!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=aspiration',
    portalEmergencyLabel: 'Pulmoner Aspirasyon Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Aspirasyon riski (açlık süresi, acil durum, gebelik, GÖRH, ileus, diyabetik gastroparezi, GLP-1 RA) preoperatif olarak tarandı',
    'GLP-1 RA / belirsiz açlıkta gerekirse 24 saat berrak sıvı diyeti ve yatak başı gastrik USG (≤ 1,5 mL/kg, katı içerik yok) doğrulandı',
    'Yüksek riskli hastada partikülsüz antasit (0,3 M Sodyum Sitrat 30 mL) ± IV Pantoprazol/Metoklopramid ve RSI (video laringoskop + Roküronyum 1,2 mg/kg + güçlü vakum) hazırlandı',
    'Aspirasyon gelişirse: Önce Trendelenburg + orofaringeal/trakeal kuru aspirasyon, kaflı ETT, salin lavajı YASAK, partikül varsa erken bronkoskopi',
    'Steril kimyasal pnömonitte ilk 48 saatte rutin profilaktik antibiyotik ve sistemik kortikosteroid verilmedi (48–72 sa süperenfeksiyon takibi planlandı)',
    'Warner 2 saat kuralı (SpO₂ > %95, semptomsuz, temiz grafi) veya semptomatik olguda 24–48 saat YBÜ / ara YBÜ izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Pulmoner Aspirasyon Acil Protokolü (İlk 60 Saniye & Gastrik USG)',
      href: '#arac=emergencies&sub=aspiration',
      badge: 'Acil',
    },
    {
      label: 'İnvaziv Mekanik Ventilasyon ve ARDS Yönetimi (IMV / PEEP)',
      href: '#arac=mechanical-ventilation&sub=imv',
      badge: 'Solunum',
    },
    {
      label: 'Akciğer Ödemi — 6 Klinik Alt Tip (Ayırıcı Tanı)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Komorbidite',
    },
    {
      label: 'Roküronyum Protokolü (1,2 mg/kg RSI ve Sugammadeks)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Pantoprazol Protokolü (Gastrik Asit Profilaksisi)',
      href: '#tedavi=pantoprazole',
      badge: 'İlaç',
    },
    {
      label: 'Yatak Başı AKG Analizi (PaO₂/FiO₂ ve Asit-Baz)',
      href: '#arac=abg',
      badge: 'Araç',
    },
  ],
  references: [
    {
      citation:
        'Mandell LA, Niederman MS. Aspiration Pneumonia (including Aspiration Pneumonitis vs Aspiration Pneumonia). N Engl J Med. 2019;380(7):651-663.',
      type: 'guideline',
      note: 'Kimyasal pnömonit ile bakteriyel aspirasyon pnömonisi arasındaki temel patofizyolojik fark, profilaktik antibiyotik ve kortikosteroidin zararları ve 48–72 saatlik izlem stratejisi.',
    },
    {
      citation:
        'Kindel TL, Wang AY, Wadhwa A, et al. Multisociety clinical practice guidance for the safe use of glucagon-like peptide-1 receptor agonists in the perioperative period. Surg Obes Relat Dis / Clin Gastroenterol Hepatol. 2024.',
      type: 'guideline',
      note: 'GLP-1 reseptör agonistlerinde (Semaglutid, Tirzepatid vb.) perioperatif aspirasyon risk değerlendirmesi, 24 saat berrak sıvı diyeti ve yatak başı gastrik USG yaklaşımı.',
    },
    {
      citation:
        'Practice Guidelines for Preoperative Fasting and the Use of Pharmacologic Agents to Reduce the Risk of Pulmonary Aspiration: An Updated Report by the ASA Task Force. Anesthesiology. 2017 & 2023 Modular Update.',
      type: 'guideline',
      note: '2–4–6–8 saat preoperatif açlık kuralları, partikülsüz antasit (0,3 M Sodyum Sitrat), PPI/H₂ bloker ve prokinetiklerin yüksek riskli hastalarda kullanımı.',
    },
    {
      citation:
        'Warner MA, Warner ME, Weber JG. Clinical significance of pulmonary aspiration during the perioperative period. Anesthesiology. 1993;78(1):56-62 & Perlas A, Arzola C, Van de Putte P. Point-of-care gastric ultrasound and aspiration risk assessment. Can J Anaesth. 2018;65(4):437-448.',
      type: 'trial',
      note: 'Warner 2 saat kuralı (SpO₂ > %95, semptomsuz ve temiz grafi ile güvenli taburculuk) ve Perlas gastrik USG derecelendirmesi (> 1,5 mL/kg veya katı içerik = dolu mide).',
    },
    {
      citation:
        'Cook TM, Woodall N, Frerk C; Fourth National Audit Project (NAP4). Major complications of airway management in the UK. Br J Anaesth. 2011;106(5):617-631.',
      type: 'trial',
      note: 'Aspirasyonun anestezi kaynaklı hava yolu ölümlerinin bir numaralı nedeni olduğunu ve 1. nesil SGA / eksik risk değerlendirmesinin başlıca katkısını ortaya koyan dönüm noktası denetim.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Chemical Pneumonitis, Mendelson Syndrome, Hydrocarbon & Toxic Inhalation Lung Injury.',
      type: 'textbook',
      note: 'Bifazik asit hasarı, partikül aspirasyonunda erken bronkoskopi, hidrokarbon pnömonitinde kusturma yasağı ve suda çözünürlüğe göre toksik gaz (klor, amonyak, fosgen, NO₂) hasar paternleri.',
    },
  ],
};
