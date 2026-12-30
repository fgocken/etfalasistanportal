import { ComorbidityDefinition } from '../../types/comorbidities';

export const gout: ComorbidityDefinition = {
  id: 'gout',
  name: 'Gut ve Hiperürisemi (Akut Gut Artriti · Kronik Tofüslü Gut · Kolşisin Toksisitesi · Allopurinol · Post-Op Atak)',
  englishName: 'Gout & Hyperuricemia',
  shortCode: 'Gut & Hiperürisemi',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['romatolojik_immunolojik', 'renal_elektrolit'],
  aliases: [
    'Gout',
    'Gut',
    'Hiperürisemi',
    'Hyperuricemia',
    'Monosodyum Ürat',
    'Tofüslü Gut',
    'Tophaceous Gout',
    'Allopurinol',
    'Febuksostat',
    'Kolşisin',
    'Colchicine',
    'Probenesid',
    'Ürat Nefropatisi',
    'Pink Urine Syndrome',
    'Pembe İdrar Sendromu',
    'Lesch-Nyhan',
  ],
  tags: [
    {
      label: 'Allopurinol / Febuksostat Ameliyat Sabahı KESİNLİKLE DEVAM! (Kesim = Post-Op 3–8. Gün Akut Atak!)',
      tone: 'amber',
    },
    {
      label: 'Kolşisin + Klaritromisin / Amiodaron / eGFR < 30 = ÖLÜMCÜL Toksisite (Rabdomiyoliz · Pansitopeni · Şok!)',
      tone: 'rose',
    },
    {
      label: 'KBH / KVS / MetS Sık → Post-Op Atakta Septik Artriti Dışla & NSAİİ Yerine Kısa Süreli Steroid Düşün!',
      tone: 'indigo',
    },
    {
      label: 'İleri Tofüslü Gutta Larenks / Servikal / Lomber Tofüs · Hidrasyon (Asidoz ✕) · Propofol Pembe İdrar İncisi',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'ACR 2020 Gout Guideline · EULAR Gout · Stoelting’s 8e · Miller’s 9e',
  summary:
    'Gut, monosodyum ürat (MSU) kristallerinin eklem ve dokularda birikimiyle seyreden, sıklıkla kronik böbrek hastalığı (KBH), hipertansiyon, metabolik sendrom ve koroner arter hastalığının eşlik ettiği sistemik bir pürin metabolizması bozukluğudur. Perioperatif anestezi güvenliği; kronik ürat düşürücü tedavinin (Allopurinol/Febuksostat) kesilmemesine, ölümcül Kolşisin–CYP3A4/P-gp ve Allopurinol–Azatioprin etkileşimlerinden kaçınılmasına, övolemik hidrasyonla postoperatif gut atağının önlenmesine ve ileri tofüslü olgularda hava yolu/omurga tutulumunun taranmasına dayanır.',
  redFlagBanner: {
    title: 'Gut ve Hiperürisemide 5 Kritik Anestezi Tuzağı',
    message:
      '1) Kronik Allopurinol veya Febuksostat’ın kesilmesi: Ürat düşürücü tedavinin (ULT) ameliyat sabahı kesilmesi serum ürik asitte ani dalgalanma yaratarak postoperatif 3–8. günde şiddetli akut gut atağını (ve ortopedik/protez cerrahisinde septik artrit karışıklığını!) tetikler; kronik ULT kesinlikle sürdürülür. 2) Ölümcül Kolşisin ilaç etkileşimleri ve renal toksisite: Kolşisin çok dar terapötik indekslidir; eGFR < 30 mL/dk varlığında veya güçlü CYP3A4/P-gp inhibitörleriyle (Klaritromisin, Amiodaron, Diltiazem/Verapamil, Siklosporin, azol antifungaller) birlikte kullanım ölümcül kolşisin toksisitesine (ağır ishal, rabdomiyoliz, nöromiyopati, pansitopeni, kardiyojenik şok) yol açar. 3) Allopurinol–Azatioprin aplazisi ve NSAİİ–KBH tuzağı: Allopurinol ile Azatioprin/6-Merkaptopürin birlikteliği ölümcül kemik iliği aplazisi yapar; gut hastalarının çoğunda KBH, HT ve KAH eşlik ettiğinden perioperatif NSAİİ kullanımı ABH ve GİS kanaması riski taşır (postoperatif atakta çoğu cerrahi hastada kısa süreli kortikosteroid daha güvenlidir!). 4) İleri kronik tofüslü gutta larenks ve omurga tutulumu: Nadir olmakla birlikte krikoaritenoid eklem/vokal kord tofüsleri ses kısıklığı ve zor entübasyon, servikal/lomber omurga tofüsleri ise boyun ekstansiyon kısıtlılığı ve spinal stenoz/nöraksiyel güçlük oluşturabilir. 5) Açlık, dehidratasyon, laktik asidoz ve diüretikler: Hipovolemi, ketoz, laktat artışı ve loop/tiazid diüretikler renal ürik asit atılımını bloke ederek hem postoperatif akut atağı hem de ürat nefrolitiazisini/ABH’yi tetikler.',
  },
  cockpitHighlights: [
    {
      label: 'Kronik ULT Yönetimi',
      value: 'Allopurinol / Febuksostat DEVAM',
      detail: 'Ameliyat sabahı kesme (post-op 3–8. gün atak!) · Allopurinol + Azatioprin = ölümcül pansitopeni!',
      tone: 'amber',
    },
    {
      label: 'Kolşisin Kırmızı Bayrağı',
      value: 'Klaritromisin · Amiodaron · KBH ✕',
      detail: 'Güçlü CYP3A4/P-gp inhibitörleri veya eGFR < 30’da ölümcül kolşisin toksisitesi (rabdomiyoliz/şok) ve nöromiyopati!',
      tone: 'rose',
    },
    {
      label: 'Post-Op Atak & KBH',
      value: 'Önce Septik Artriti Dışla → Steroid',
      detail: 'KBH/KAH sıktır → NSAİİ yerine kısa süreli Prednizolon/Metilprednizolon veya intraartiküler steroid çok daha güvenli!',
      tone: 'indigo',
    },
    {
      label: 'Tofüs & Propofol İncisi',
      value: 'Larenks / Omurga · Pembe İdrar',
      detail: 'Tofüslü gutta ses kısıklığı/boyun muayenesi! Propofol ürikozüriyle zararsız “Pink Urine Syndrome” yapabilir!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Pürin Metabolizması, Ürik Asit & Perioperatif Atak Mekaniği: Hiperürisemi (> 6,8 mg/dL çözünürlük eşiği) büyük çoğunlukla (%90) böbrekten ürik asit atılımının azalmasından (KBH, insülin direnci, loop/tiazid diüretikler, düşük doz aspirin), daha nadiren aşırı üretimden (pürin metabolizma defektleri, tümör lizis, hemoliz) kaynaklanır. Cerrahi travma, açlık (keton cisimleri), hipoperfüzyon (laktat) ve dehidratasyon renal tübüllerde organik asit yarışmasıyla ürik asit atılımını bloke eder; aynı zamanda cerrahi stres ve ULT’nin kesilmesi serum ürat düzeyinde ani dalgalanma yaratarak postoperatif 3–8. günde akut gut atağını tetikler.',
    'Kardiyorenal-Metabolik Komorbidite Kümesi: Gut izole bir eklem hastalığı değildir; hastaların %50–70’inde hipertansiyon, obezite/metabolik sendrom, Tip 2 DM, kronik böbrek hastalığı (kronik ürat nefropatisi veya ürik asit taşları) ve hızlanmış ateroskleroz (KAH, kalp yetersizliği) birlikte bulunur. Bu nedenle anestezi riskinin ana belirleyicisi çoğunlukla eşlik eden KBH ve kardiyovasküler hastalıktır.',
    'Aksiyel / Larengeal Tofüsler & İlaç Toksisiteleri: Uzun yıllar tedavisiz kalan kronik tofüslü gutta monosodyum ürat kristalleri yalnızca periferik eklemlerde değil, krikoaritenoid eklemlerde (ses kısıklığı, stridor, zor hava yolu), servikal/lomber faset eklemlerinde ve epidural boşlukta (spinal stenoz, sinir kökü basısı) birikebilir. Kolşisin mikrotübül polimerizasyonunu inhibe ettiği için böbrek yetmezliği veya CYP3A4/P-gp blokajı altında rabdomiyoliz, aksonal nöromiyopati (NMB duyarlılığı!) ve çoklu organ yetmezliği oluşturur.',
  ],
  severityClassification: {
    title: 'Gut ve Hiperürisemi Perioperatif Risk Sınıflaması',
    rows: [
      {
        stage: 'Asemptomatik Hiperürisemi / İyi Kontrollü İnterkritik Gut (eGFR ≥ 60)',
        criteria:
          'Aktif artrit yok, serum ürik asit hedefte (< 6 mg/dL), belirgin tofüs veya ileri organ hasarı yok.',
        anestheticImplication:
          'Düşük-orta risk. Kronik Allopurinol/Febuksostat ameliyat sabahı devam edilir; övolemik hidrasyon ve laktik asidoz/hipovolemi önlemiyle güvenle yönetilir.',
      },
      {
        stage: 'Aktif Akut Gut Artriti Atağı',
        criteria:
          'Akut ağrılı, kızarık, sıcak eklem (sıklıkla 1. MTF, ayak bileği, diz) ± subfebril ateş ve lökositoz.',
        anestheticImplication:
          'Elektif eklem/protez cerrahisi atak yatışana kadar ertelenir (postoperatif septik artrit ayırımı ve yoğun ağrı!). Acil cerrahide KBH yoksa kısa süreli steroid veya düşük doz Kolşisinle baskılanır.',
      },
      {
        stage: 'Kronik Tofüslü Gut (Yaygın Periferik veya Larengeal / Spinal Tofüs)',
        criteria:
          'Kulak kepçesi, dirsek, ellerde tofüsler; nadir olgularda ses kısıklığı/stridor (krikoaritenoid tofüs) veya servikal/lomber ağrı-nöropati.',
        anestheticImplication:
          'HAVA YOLU & POZİSYONLAMA RİSKİ! Ses kısıklığı varsa KBB/laringoskopi ve 1. basamak videolaringoskopi; servikal/lomber tutulumda nazik boyun hareketi, nöraksiyel öncesi nörolojik kayıt ve tofüs bası koruması şarttır.',
      },
      {
        stage: 'Gut + İleri KBH (eGFR < 30–45) / Kardiyovasküler Hastalık / Polifarmasi',
        criteria:
          'Ürat nefropatisi/nefrolitiazis, HT, KAH/KY, antikoagülan veya statin + Kolşisin / Allopurinol + immünosüpresif kullanımı.',
        anestheticImplication:
          'YÜKSEK RİSK! NSAİİ’lerden kesin kaçın; Kolşisin dozunu ve CYP3A4/P-gp (Klaritromisin/Amiodaron) etkileşimlerini denetle; KVS/KBH perfüzyon koruması ve kısa süreli steroid stratejisi uygula.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Kronik Allopurinol & Febuksostat’ı Ameliyat Sabahı DEVAM ET (Allopurinol + Azatioprin ✕!)',
      content:
        'ACR 2020 kılavuzuna göre kronik ürat düşürücü tedavi (Allopurinol, Febuksostat) ameliyat sabahı kesilmez — ani kesim serum ürik asidi sıçratarak postoperatif 3–8. günde akut atak tetikler. Buna karşılık perioperatif dönemde yeni ULT başlatılmaz veya doz ani artırılmaz. Allopurinol kullanan hastada Azatioprin/6-Merkaptopürin kesinlikle birlikte verilmez (ölümcül pansitopeni!); yeni başlayan Allopurinol hastasında döküntü/ateş/eozinofili varsa SCAR/DRESS (HLA-B*58:01) dışlanır.',
    },
    {
      number: 2,
      title: 'Kolşisin Güvenlik Duvarı: eGFR < 30 ve Güçlü CYP3A4 / P-gp İnhibitörlerine (Klaritromisin · Amiodaron) Dikkat!',
      content:
        'Kolşisin profilaksisi (0,5–0,6 mg/gün) normal böbrek fonksiyonunda perioperatif atak önlemek için sürdürülebilir. Ancak eGFR < 30 mL/dk, ağır karaciğer yetmezliği veya güçlü CYP3A4/P-gp inhibitörleri (Klaritromisin, Amiodaron, Diltiazem, Verapamil, Siklosporin, Ketokonazol/Flukonazol) varlığında ölümcül kolşisin toksisitesi (rabdomiyoliz, nöromiyopati, pansitopeni, çoklu organ yetmezliği) geliştiğinden ilaç kesilir/doz azaltılır ve alternatif antibiyotik/antiaritmik seçilir. Statin + Kolşisin kullananlarda nöromiyopati/CK yüksekliği ve NMB duyarlılığı taranır.',
    },
    {
      number: 3,
      title: 'Övolemik Hidrasyon, Laktik Asidoz / Açlık Minimizasyonu & Diüretik Farkındalığı',
      content:
        'Dehidratasyon, uzun açlık (ketoz), laktik asidoz ve gereksiz loop/tiazid diüretikler renal ürik asit sekresyonunu bloke ederek postoperatif gut atağını ve ürik asit taşı tıkanıklığını tetikler. Açlık süresi kısaltılır, övolemik dengeli kristalloid ile idrar çıkışı ≥ 0,5–1,0 mL/kg/saat korunur; yoğun hiperürisemi/ürat taşı öyküsünde idrar alkalinizasyonu (pH 6,5–7,0) faydalıdır.',
    },
    {
      number: 4,
      title: 'Postoperatif Akut Atakta Önce Septik Artriti Dışla — KBH/KVS Hastasında NSAİİ Yerine Kısa Süreli Steroid!',
      content:
        'Postoperatif 3–8. günde gelişen sıcak, şiş, ağrılı eklem (özellikle protez/artroplasti sonrası) ve ateş mutlaka eklem aspirasyonu (Gram boyama, kültür ve polarize mikroskopide negatif çift kırılımlı iğne şekilli MSU kristalleri!) ile septik artritten ayırt edilir. Tanı doğrulandığında KBH, KAH, kalp yetersizliği veya antikoagülan eşlik eden cerrahi hastalarda NSAİİ yerine kısa süreli kortikosteroid (PO Prednizolon 30–40 mg/gün × 5 gün, IV Metilprednizolon veya intraartiküler steroid) en güvenli 1. basamak tedavidir.',
    },
    {
      number: 5,
      title: 'İleri Tofüslü Gutta Hava Yolu / Omurga Muayenesi, Tofüs Koruması & Propofol “Pembe İdrar” Farkındalığı',
      content:
        'Yaygın tofüslü hastalarda ses kısıklığı/stridor (krikoaritenoid tofüs → 1. basamak VL!) ve servikal/lomber kısıtlılık-nöropati (nöraksiyel öncesi nörolojik muayene kaydı!) mutlaka taranır; cilt altı tofüsler bası ülseri ve enfeksiyona yatkın olduğundan jel pedlerle korunur. Propofol ürikozürik etkiyle idrarda ürik asit kristali çökmesine bağlı zararsız “Pembe İdrar Sendromu (Pink Urine Syndrome)” oluşturabilir — hematüri/rabdomiyoliz ile karıştırılmadan basit hidrasyon ve idrar mikroskopisiyle ayırt edilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Renal Perfüzyon, İdrar Çıkışı & Asit-Baz Dengesi',
      direction: 'stable',
      target: 'OAB ≥ 65–70 mmHg · İdrar ≥ 0,5–1,0 mL/kg/saat · Laktat & Ketoz Önlemi (Övolemi)',
      rationale: 'Hipovolemi, laktik asidoz ve ketoz renal ürik asit atılımını bloke edip postoperatif atak ve ürat nefropatisi/ABH tetikler.',
    },
    {
      parameter: 'Kardiyovasküler & Metabolik Kontrol (Eşlik Eden HT · KAH · MetS)',
      direction: 'stable',
      target: 'Kan Basıncı Bazalin ±%20’si · Glukoz 140–180 mg/dL · Statin & Sekonder Aspirin Devam',
      rationale: 'Gut hastalarında perioperatif mortalitenin ana belirleyicisi eşlik eden kardiyovasküler ve renal hastalıktır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Kolşisin + Güçlü CYP3A4 / P-gp İnhibitörleri (Klaritromisin, Amiodaron, Siklosporin, Ketokonazol) veya eGFR < 30’da Tam Doz Kolşisin',
        detail: 'Kolşisin klirensini bloke ederek ölümcül çoklu organ toksisitesi (ağır ishal, rabdomiyoliz, pansitopeni, nöromiyopati, kardiyak arrest) oluşturur.',
        alternative: 'Klaritromisin yerine Azitromisin/β-laktam seç; eGFR < 30’da Kolşisin yerine kısa süreli kortikosteroid kullan',
      },
      {
        agent: 'Allopurinol + Azatioprin veya 6-Merkaptopürin Birlikteliği',
        detail: 'Allopurinol ksantin oksidazı inhibe ederek tiyopürin yıkımını durdurur ve ölümcül kemik iliği aplazisi / pansitopeni yapar.',
        alternative: 'Birlikte kullanım kontrendikedir; zorunluysa hematoloji/romatoloji ile Azatioprin dozunun %75 azaltılması veya alternatif ULT gerekir',
      },
      {
        agent: 'KBH (eGFR < 60), Kalp Yetersizliği, KAH veya Antikoagülan Eşlik Eden Gutta NSAİİ’ler (İbuprofen, Diklofenak, Ketorolak, İndometazin)',
        detail: 'Akut böbrek hasarı (ABH), GİS kanaması, sıvı retansiyonu ve MACE riskini belirgin artırır.',
        alternative: 'Analjezide Parasetamol + USG rejyonal blok; akut gut atağında kısa süreli kortikosteroid (Prednizolon/Metilprednizolon veya intraartiküler)',
      },
    ],
    caution: [
      {
        agent: 'Probenesid (Ürikozürik Ajan)',
        detail: 'Renal tübüler sekresyonu inhibe ederek Penisilinler, Sefalosporinler (Sefazolin!), Karbapenemler ve NSAİİ’lerin yarı ömrünü uzatır; dehidratasyonda ürik asit taşı yapar.',
        alternative: 'Yeterli hidrasyon ve idrar çıkışı sağla; renal atılımlı antibiyotik/analjezik etkileşimini hesaba kat',
      },
      {
        agent: 'Loop (Furosemid) ve Tiazid Diüretikler',
        detail: 'Volüm kontraksiyonu ve tübüler yarışmayla serum ürik asidi yükseltip postoperatif gut atağı tetikleyebilir.',
        alternative: 'Gereksiz agresif diürezden kaçın (kalp yetersizliği endikasyonu varsa övolemi hedefiyle dikkatli kullan; HT’de Losartan ürikozürik fayda sağlar!)',
      },
      {
        agent: 'Febuksostat (Kardiyovasküler Güvenlik Uyarısı — CARES Çalışması)',
        detail: 'Bilinen ağır KAH/KVS hastalığı olanlarda kardiyovasküler mortalite açısından FDA uyarısı taşır (ancak perioperatif aniden kesilmez!).',
        alternative: 'Mevcut kronik tedaviyi ameliyat sabahı sürdür; uzun vadeli KVS değerlendirmesini romatoloji/kardiyolojiye bırak',
      },
      {
        agent: 'Statin + Kolşisin Birlikteliği & Nöromusküler Blokerler',
        detail: 'Sinerjik miyopati/rabdomiyoliz ve proksimal kas güçsüzlüğü oluşturarak NMB yanıtını uzatabilir.',
        alternative: 'Kas güçsüzlüğü varsa CK kontrolü + kantitatif TOF monitörizasyonu',
      },
    ],
    preferred: [
      {
        agent: 'Propofol, Sevofluran/Desfluran, Fentanil/Remifentanil, Sisatrakuryum/Rokuronyum + Sugammadeks & USG Rejyonal Bloklar',
        detail: 'Gut hastasında standart güvenli anesteziklerdir (KBH eşlik ediyorsa Sisatrakuryum/Remifentanil ön planda; Propofolün zararsız pembe idrar yapabileceği bilinir!).',
      },
      {
        agent: 'Kısa Süreli Kortikosteroid (PO Prednizolon / IV Metilprednizolon / İntraartiküler) + Parasetamol',
        detail: 'KBH, KAH veya antikoagülan eşlik eden cerrahi hastalarda postoperatif akut gut atağının en güvenli 1. basamak tedavisidir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Allopurinol & Febuksostat (Ürat Düşürücü Tedavi — ULT)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Sabah az suyla alınır ve oral alım başlar başlamaz kesintisiz sürdürülür',
        rationale: 'Ani kesim serum ürik asitte dalgalanma yaratarak postoperatif 3–8. günde akut gut atağını tetikler.',
      },
      {
        drugClass: 'Profilaktik Düşük Doz Kolşisin (0,5–0,6 mg/gün)',
        action: 'individualize',
        actionLabel: 'NORMAL RENAL FONKSİYONDA DEVAM · eGFR < 30 VEYA KLARİTROMİSİN / AMİODARON VARSA KES!',
        timing: 'eGFR ≥ 30 ve güçlü CYP3A4/P-gp inhibitörü yoksa devam; eGFR < 30 veya etkileşen ilaç varsa durdurulur',
        rationale: 'Postoperatif gut atağını önlerken ölümcül kolşisin toksisitesinden korur.',
      },
      {
        drugClass: 'Düşük Doz Aspirin (75–100 mg — Sekonder KVS Koruma) & Losartan',
        action: 'continue',
        actionLabel: 'SEKONDER KVS KORUMADA KESME (LOSARTAN ÜRİKOZÜRİK FAYDALI!)',
        timing: 'Sekonder kardiyovasküler korumada Aspirin cerrahi kanama riskine göre sürdürülür (ürik asit nedeniyle ASLA kesilmez!)',
        rationale: 'Kardiyak stent/KAH tromboz riski hafif hiperürisemi etkisinden çok daha önemlidir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Akut Gut Artriti Atağı (Özellikle Aynı Eklemde Elektif Ortopedik / Protez Cerrahisi) veya Yeni Başlayan Allopurinol DRESS/SCAR Döküntüsü',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Atak Yatışması / Septik Artrit Dışlanması veya DRESS Yönetimi',
      detail: 'Aktif gut atağında protez/eklem cerrahisi yapmak postoperatif enfeksiyon ayırımını zorlaştırır; Allopurinol DRESS ise hayatı tehdit eden acildir.',
    },
    {
      condition: 'Kompanse İnterkritik veya Kronik Gut (ULT Devam · eGFR & Kolşisin Etkileşimleri Kontrol Edilmiş · KVS Stabil)',
      decision: 'proceed',
      decisionLabel: 'ULT Devamı, Övolemik Hidrasyon ve Renal/KVS Korumasıyla Güvenle Devam',
      detail: 'Standart anestezi ajanları ve postoperatif atak farkındalığıyla güvenle yönetilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Son akut atak tarihi, etkilenen eklemler, yaygın tofüs varlığı, ses kısıklığı/stridor (krikoaritenoid tofüs!), boyun/bel hareket kısıtlılığı, böbrek taşı öyküsü ve eşlik eden HT/KAH/KY/DM/obezite sorgulanır.',
        'İlaç listesi özellikle Kolşisin + CYP3A4/P-gp inhibitörleri (Klaritromisin, Amiodaron, Diltiazem, Verapamil, Siklosporin), Statin+Kolşisin miyopatisi ve Allopurinol+Azatioprin açısından taranır.',
      ],
      diagnosticsAndLabs: [
        'Serum kreatinin/eGFR (kritik!), elektrolitler, tam kan (Allopurinol/Kolşisin miyelosüpresyonu!), KCFT, açlık KŞ, EKG (KAH/HT!) ve kas güçsüzlüğü varsa CK. Rutin serum ürik asit ölçümü ameliyat kararını değiştirmez ancak kronik kontrolü gösterir.',
      ],
      optimizationAndConsults: [
        'Allopurinol/Febuksostat ameliyat sabahı verilir; açlık süresi en aza indirilir; ağır KBH veya ileri tofüslü/larengeal tutulum varsa nefroloji/KBB görüşü alınır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Standart genel veya rejyonal anestezi ajanları güvenlidir. İleri lomber tofüslü gutta nöraksiyel blok teknik olarak zorlaşabilir (pre-prosedürel USG ve nörolojik muayene kaydı!). KBH varsa Sisatrakuryum/Remifentanil tercih edilir.',
      ],
      monitoringAndAccess: [
        'Eşlik eden KVS/KBH düzeyine göre standart veya invaziv monitörizasyon; Statin/Kolşisin miyopatisi şüphesinde kantitatif TOF; idrar çıkışı ve rengi izlenir (Propofol kaynaklı zararsız pembe idrar sendromu hematüriyle karıştırılmamalı!).',
      ],
      airwayManagement: [
        'Yaygın tofüslü gutta ses kısıklığı veya servikal kısıtlılık varsa 1. basamak videolaringoskopi ve küçük çaplı ETT hazır bulundurulur.',
      ],
      inductionAndMaintenance: [
        'Övolemik dengeli kristalloid ile idrar çıkışı ≥ 0,5–1,0 mL/kg/saat korunur; hipoperfüzyon/laktik asidoz ve gereksiz diürez önlenir. Klaritromisin veya Amiodaron gerekecekse hastanın Kolşisin kullanıp kullanmadığı derhal kontrol edilir!',
      ],
      ventilationFluidPosition: [
        'Tofüslü eklemler (dirsek, el, ayak, diz) ve kontraktürler cilt ülserasyonu ve sinir basısını önlemek için jel pedlerle özenle desteklenir; normotermi korunur (hipotermi periferik eklemlerde MSU kristalizasyonunu kolaylaştırır!).',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95 ve normotermi doğrulanarak ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Postoperatif 3–8. günde gelişen akut eklem ağrısı, şişlik, eritem ve ateş durumunda mutlaka gut atağı ile septik artrit ayırıcı tanısı (eklem ponksiyonu!) yapılır.',
      ],
      analgesiaStrategy: [
        'Parasetamol + USG rejyonal blok temel alınır; KBH/KAH/KY varsa NSAİİ’lerden kaçınılır. Doğrulanmış postoperatif gut atağında KBH/cerrahi hastada kısa süreli kortikosteroid (Prednizolon 30–40 mg/gün × 5 gün veya IV Metilprednizolon/intraartiküler steroid) 1. basamak seçenektir (DM varsa KŞ takibiyle!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Allopurinol/Febuksostat oral alım başlar başlamaz kesintisiz sürdürülür; iyi hidrasyon korunur; postoperatif dönemde yeni başlanan Klaritromisin/Amiodaron varsa Kolşisin derhal durdurulur.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'gout-postop-flare-vs-septic-arthritis',
      title: 'Postoperatif Akut Gut Atağı vs Septik Artrit & Güvenli Tedavi Algoritması',
      badge: 'Post-Op 3–8. Gün',
      tone: 'indigo',
      items: [
        'Neden Karışır?: Postoperatif 3–8. günde (özellikle ortopedik cerrahi/artroplasti, GİS veya kardiyak cerrahi sonrası) akut monoartrit, lökositoz, CRP yüksekliği ve 38–39 °C ateş gelişebilir. İkisi eşzamanlı dahi bulunabileceğinden (MSU kristalleri varken septik artrit dışlanmaz!) şüpheli ekleme mutlaka artrosentez (hücre sayımı, Gram boyama, kültür + polarize mikroskopi) yapılmalıdır.',
        'Güvenli Tedavi Seçimi: (1) eGFR < 60, KAH, KY, peptik ülser veya antikoagülan varsa → NSAİİ ✕, kısa süreli kortikosteroid (Prednizolon 30–40 mg PO veya Metilprednizolon IV × 5 gün, ya da tek eklemde enfeksiyon dışlandıktan sonra intraartiküler steroid!); (2) eGFR ≥ 30 ve CYP3A4/P-gp inhibitörü yoksa erken 24–36 saatte düşük doz Kolşisin (1,2 mg → 1 sa sonra 0,6 mg — yüksek eski şema ✕!); (3) Kronik Allopurinol/Febuksostat atak sırasında ASLA kesilmez!',
      ],
    },
    {
      id: 'gout-colchicine-pink-urine-lesch-nyhan',
      title: 'Üç Özel Klinik İnci: Kolşisin Toksisitesi · Propofol “Pembe İdrar Sendromu” · Lesch-Nyhan Sendromu',
      badge: 'Anestezi İncileri',
      tone: 'amber',
      items: [
        'Ölümcül Kolşisin Toksisitesi (3 Faz): 0–24 saatte şiddetli bulantı/kusma/sulu ishal; 24–72 saatte çoklu organ yetmezliği, derin rabdomiyoliz, ARDS, kardiyojenik şok, kemik iliği aplazisi/pansitopeni ve periferal nöropati; 7+ günde alopesi/iyileşme. Antidotu rutin bulunmaz (yalnızca yoğun YBÜ desteği) — tek koruma eGFR < 30 ve Klaritromisin/Amiodaron/Siklosporin birlikteliğini ÖNLEMEKTİR!',
        'Propofol “Pembe İdrar Sendromu (Pink Urine Syndrome)”: Propofol renal ürik asit atılımını artırır; özellikle obez veya hiperürisemili hastalarda asidik ve soğuyan idrar torbasında ürik asit kristalleri çökerek parlak pembe/şeftali renkli idrar oluşturabilir. İdrar daldırma çubuğu (dipstick) hem/kan negatiftir, böbrek hasarı yapmaz ve basit hidrasyonla kaybolur (hematüri veya miyoglobinüri sanılıp gereksiz invaziv işlem yapılmaz!).',
        'Lesch-Nyhan Sendromu (ORPHA:510 — Nadir X’e Bağlı HGPRT Eksikliği): Ağır hiperürisemi/gut/ürat taşlarına ek olarak koreoatetoz/distoni, spastisite ve kendine zarar verme (dudak/parmak ısırma!) ile giden genetik hastalıktır; anestezide şiddetli aspirasyon riski, zor pozisyonlama, spastisite/ekstübasyonda dudak ısırma koruması (ısırma bloğu!) ve renal koruma gerekir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Kolşisin Toksisitesi (Şok / Pansitopeni / Rabdomiyoliz) & Allopurinol DRESS / Larengeal Tofüs Zor Hava Yolu',
    subtitle: 'İlk 60 Saniyede Toksik Ajanı Kes, YBÜ Organ Desteği ve Hava Yolu Güvenliği Sağla',
    triggers: [
      'Kolşisin kullanan hastaya perioperatif Klaritromisin/Amiodaron başlanması veya akut böbrek hasarı gelişmesi',
      'Yeni başlanan Allopurinol sonrası ateş, yaygın döküntü, eozinofili, hepatit/ABH (DRESS/SCAR)',
      'Ağır kronik tofüslü gutta krikoaritenoid eklem tutulumuna bağlı beklenmedik zor entübasyon / stridor',
    ],
    recognition: [
      'KOLŞİSİN TOKSİSİTESİ: Şiddetli sulu ishal/kusma, hızla yükselen CK ve laktat, derinleşen lökopeni/trombositopeni, hipotansiyon/aritmi ve akut kas güçsüzlüğü.',
      'ALLOPURİNOL DRESS: Yaygın morbiliform döküntü, yüz ödemi, ateş, eozinofili ve AST/ALT/kreatinin artışı.',
      'LARENGEAL TOFÜS: Vokal kord hareket kısıtlılığı, dar glottik açıklık, inspiratuar stridor.',
    ],
    immediateSteps: [
      '1. KOLŞİSİN TOKSİSİTESİ İSE: Kolşisini ve etkileşen CYP3A4/P-gp inhibitörünü (Klaritromisin/Amiodaron) DERHAL kes! Agresif IV sıvı + elektrolit + Noradrenalin ile hemodinamik destek, rabdomiyolizde yüksek idrar çıkışı, nötropeni/sepsis için ampirik geniş spektrumlu antibiyotik (+ G-CSF) ve erken YBÜ transferi (not: Kolşisin diyalizle anlamlı atılmaz!).',
      '2. ALLOPURİNOL DRESS / SCAR İSE: Allopurinol’ü derhal ve kalıcı olarak kes; sistemik kortikosteroid, sıvı-elektrolit ve organ fonksiyon (KCFT/böbrek) desteği için YBÜ/dermatoloji konsültasyonu başlat.',
      '3. LARENGEAL TOFÜS ZOR HAVA YOLU İSE: Travmatik tekrarlayan denemeden kaçın; 1. basamak videolaringoskopi + daha küçük çaplı ETT (6,0–6,5 mm) + buji kullan, ödemde IV Deksametazon ver ve gerekirse DAS Plan A–D’yi uygula.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Anestezi Acilleri: Zor Hava Yolu & CICO Protokolünü Aç',
  },
  quickChecklist: [
    'Kronik Allopurinol / Febuksostat ameliyat sabahı kesilmeden devam edildi (Allopurinol + Azatioprin birlikteliği dışlandı!)',
    'eGFR ve ilaç listesi kontrol edildi; eGFR < 30 veya Klaritromisin / Amiodaron / Siklosporin varsa Kolşisin kesildi',
    'Eşlik eden KBH, HT, KAH ve metabolik sendrom değerlendirildi; KBH/KVS varsa NSAİİ dışlandı',
    'İleri tofüslü gutta ses kısıklığı (krikoaritenoid!), boyun/omurga kısıtlılığı ve cilt altı tofüs bası koruması kontrol edildi',
    'Övolemik hidrasyon (idrar ≥ 0,5–1 mL/kg/saat), normotermi ve post-op 3–8. gün gut atağı vs septik artrit farkındalığı planlandı',
  ],
  contextualLinks: [
    {
      label: 'Lesch-Nyhan Sendromu (ORPHA:510 · HGPRT Eksikliği · Self-Mutilasyon & Distoni)',
      href: '#arac=comorbidities&sub=lesch-nyhan-syndrome',
      badge: 'Öksüz Anestezi',
    },
    {
      label: 'Obezite & Metabolik Sendrom (Hiperürisemi · İnsülin Direnci · KVS Riski)',
      href: '#arac=comorbidities&sub=obesity',
      badge: 'Endokrin',
    },
    {
      label: 'Hipertansiyon (Diüretik Hiperürisemisi & Losartan Ürikozürik Faydası)',
      href: '#arac=comorbidities&sub=hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Koroner Arter Hastalığı (Gut Hastasında KVS Riski & Aspirin Devamı)',
      href: '#arac=comorbidities&sub=coronary-artery-disease',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Klaritromisin Protokolü (KOLŞİSİN İLE ÖLÜMCÜL CYP3A4 / P-gp ETKİLEŞİMİ!)',
      href: '#tedavi=clarithromycin',
      badge: 'Etkileşim',
    },
    {
      label: 'İbuprofen Protokolü (KBH / KAH Eşlik Eden Gutta NSAİİ Sınırı)',
      href: '#tedavi=ibuprofen',
      badge: 'İlaç',
    },
    {
      label: 'Deksametazon Protokolü (KBH’de Steroid Alternatifi & Larengeal Ödem)',
      href: '#tedavi=dexamethasone',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid Protokolü (Loop Diüretiklerin Ürik Asit Retansiyonu)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (Ürikozüri & Zararsız Pembe İdrar Sendromu)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'FitzGerald JD, Dalbeth N, Mikuls T, et al. 2020 American College of Rheumatology Guideline for the Management of Gout. Arthritis Care Res. 2020;72(6):744–760.',
      type: 'guideline',
      note: 'Kronik ULT (Allopurinol/Febuksostat) devamı, akut atakta kortikosteroid/düşük doz Kolşisin seçimi ve KBH yönetimi.',
    },
    {
      citation:
        'Richette P, Doherty M, Pascual E, et al. 2016 updated EULAR evidence-based recommendations for the management of gout. Ann Rheum Dis. 2017;76(1):29–42.',
      type: 'guideline',
      note: 'Kolşisin CYP3A4/P-gp (Klaritromisin, Siklosporin) ve ağır KBH kontrendikasyonları, Losartan ve kardiyorenal komorbidite taraması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Gout, Hyperuricemia, Lesch-Nyhan Syndrome & Propofol-Associated Pink Urine.',
      type: 'textbook',
      note: 'Postoperatif gut atağı mekanizması, krikoaritenoid/spinal tofüsler, Allopurinol–Azatioprin etkileşimi ve Propofol pembe idrar sendromu.',
    },
  ],
};
