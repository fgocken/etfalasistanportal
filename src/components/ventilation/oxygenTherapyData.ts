export interface OxygenTargetProfile {
  id: string;
  label: string;
  targetSpo2: string;
  initialDevice: string;
  initialFio2: string;
  rationale: string;
  avoid: string;
  severity: 'normal' | 'caution' | 'critical';
}

export interface OxygenFormulaEntry {
  name: string;
  equation: string;
  normalValue: string;
  clinicalNote: string;
}

export interface DeliveryDeviceRow {
  device: string;
  category: 'Düşük Akım (Değişken)' | 'Yüksek Akım (Sabit)' | 'Resüsitasyon / Devre';
  subLabel?: string;
  flowRange: string;
  fio2Range: string;
  humidification: string;
  mechanismNote: string;
  clinicalPearls: string;
}

export interface VenturiAdapterSpec {
  fio2: number;
  colorName: string;
  swatchHex: string;
  minO2Flow: number;
  tachypneaO2Flow: number;
  airToO2Ratio: string;
  totalFlowAtMin: number;
  clinicalUse: string;
}

export interface CopdHypercapniaMechanism {
  rank: string;
  title: string;
  contribution: string;
  physiology: string;
}

export interface SpecialSituationItem {
  title: string;
  target: string;
  mechanism: string;
  action: string;
}

export interface OxygenReference {
  authors: string;
  title: string;
  detail: string;
}

export const OXYGEN_TARGET_PROFILES: OxygenTargetProfile[] = [
  {
    id: 'standard-hypoxemia',
    label: 'Genel Akut Hipoksemi (Hiperkapni Riski Yok)',
    targetSpo2: '%94 – %98',
    initialDevice: 'Nazal kanül (2–6 L/dk) veya Basit maske (5–10 L/dk); SpO_{2} < %85 ise NRBM (15 L/dk)',
    initialFio2: 'Titre edilen en düşük FiO_{2}',
    rationale:
      'BTS 2017 normoksemik (%94–98) hedefi önerir. Büyük YBÜ RKÇ’leri (ICU-ROX, HOT-ICU) liberal hiperoksinin mortalite/ventilatörsüz gün avantajı sağlamadığını göstermiştir; ancak LOCO2 (NEJM 2020) ARDS’de aşırı konservatif (SpO_{2} %88–92 / P_{a}O_{2} 55–70 mmHg) hedefin mezenterik iskemi riskini artırdığını ortaya koymuştur.',
    avoid: 'Hem gereksiz hiperoksiden (P_{a}O_{2} > 150–200 mmHg) hem de hiperkapni riski olmayan ARDS/sepsis hastasında aşırı konservatif SpO_{2} < %92 hedeflerinden kaçın.',
    severity: 'normal',
  },
  {
    id: 'hypercapnic-risk',
    label: 'Hiperkapnik Solunum Yetmezliği Riski (KOAH, OHS, Nöromüsküler)',
    targetSpo2: '%88 – %92 (AKG’ye göre güncelle)',
    initialDevice: 'Ventüri maskesi (%24 @ 2–3 L/dk veya %28 @ 4 L/dk) ya da 1–2 L/dk nazal kanül',
    initialFio2: '%24 – %28 ile başla · SS > 30/dk ise Ventüri O_{2} akımını %50 artır',
    rationale:
      'Kontrolsüz yüksek FiO_{2}; HPV baskılanmasına bağlı \\dot{V}/\\dot{Q} uyumsuzluğunu artırır, Haldane etkisiyle Hb’den CO_{2} salınımını tetikler ve hipoksik dürtüyü kısmen azaltır. BTS 2017 Tablo 4: AKG’de P_{a}CO_{2} normal çıkarsa (ve önceki NIV/IMV öyküsü yoksa) hedef %94–98’e çıkarılır ve 30–60 dk sonra kontrol AKG alınır.',
    avoid: 'Ciddi hipoksemi varsa oksijeni ANİDEN kesme (rebound hipoksemi ölüme yol açar!); hedef %88–92 kalacak şekilde kademeli azalt ve respiratuvar asidoz (pH < 7,35 + P_{a}CO_{2} > 45 mmHg) sürerse NIV’ye geç.',
    severity: 'caution',
  },
  {
    id: 'critical-emergency',
    label: 'Kritik Resüsitasyon, Şok, Travma, Sepsis & Anaflaksi',
    targetSpo2: 'Başlangıçta %100 FiO_{2} → Stabilizasyonda %94 – %98',
    initialDevice: 'Rezervuarlı maske (NRBM 15 L/dk) veya BVM (%100 O_{2})',
    initialFio2: '%85 – %100 (ROSC sonrası normoksemi titre et)',
    rationale:
      'Kardiyak arrest (CPR) sırasında ve ağır dolaşım şokunda hücresel O_{2} sunumu (DO_{2}) kritik düşüktür; ancak SpO_{2} güvenilir biçimde ölçüldüğü ve ROSC sağlandığı anda (AHA/ERC) %92–%98 normoksemiye inilmelidir.',
    avoid: 'Post-ROSC dönemde uzun süreli P_{a}O_{2} > 300 mmHg hiperoksemi nörolojik hasarı artırabilir; SpO_{2} > %98 tutma.',
    severity: 'critical',
  },
  {
    id: 'acs-stroke',
    label: 'Akut Koroner Sendrom (MI) & Akut İnme',
    targetSpo2: '%94 – %98 (Normoksemide O_{2} VERME!)',
    initialDevice: 'Yalnızca hipoksemi varsa (ESC AKS: SpO_{2} < %90 · BTS: < %94) nazal kanül 2–4 L/dk',
    initialFio2: 'Normoksemik hastada oda havası (%21)',
    rationale:
      'DETO2X-AMI (NEJM 2017) normoksemik MI hastasında rutin O_{2}’nin mortaliteyi azaltmadığını, AVOID (Circulation 2015) koroner vazokonstriksiyonla infarkt alanını artırabileceğini ve SO2S (JAMA 2017) akut inmede rutin O_{2}’nin nörolojik fayda sağlamadığını kanıtlamıştır.',
    avoid: 'SpO_{2} ≥ %94 olan göğüs ağrılı MI veya akut inme hastasına alışkanlıkla rutin yüksek akım oksijen maskesi takma.',
    severity: 'normal',
  },
  {
    id: 'co-poisoning',
    label: 'Karbonmonoksit (CO) / Siyanür & MetHb Ayrımı',
    targetSpo2: 'Standart SpO_{2} Güvenilmez! → CO/Siyanürde %100 O_{2}',
    initialDevice: 'Sıkı oturan NRBM (15 L/dk) veya Entübe ise FiO_{2} 1,00 (gerekirse HBOT)',
    initialFio2: '%100 (Kesin tanı: KO-oksimetri)',
    rationale:
      'Standart 2 dalga boylu pulse oksimetre (660/940 nm) COHb’yi oksihemoglobinden ayıramayıp SpO_{2}’yi yalancı normal/yüksek (%98–100) okurken, MetHb’de iki dalga boyu eşit absorbe edildiğinden SpO_{2} oksijene dirençli ~%85 (%82–88) platosuna sabitlenir. %100 O_{2}, COHb yarı ömrünü ~4–6 saatten ~60–90 dk’ya indirir.',
    avoid: 'CO zehirlenmesinde SpO_{2} %99 diye oda havasına alma; MetHb’de ~%85 görünümünü basit hipoksemi sanma — mutlaka KO-oksimetri (COHb / MetHb %) iste (MetHb tedavisi: Metilen mavisi).',
    severity: 'critical',
  },
  {
    id: 'bleomycin-paraquat',
    label: 'Bleomisin Akciğer Hasarı veya Parakuat Zehirlenmesi',
    targetSpo2: '%85 – %88 (BTS 2017 Öneri F16 · Hipoksemi yoksa O_{2} VERME)',
    initialDevice: 'Oda havası (%21); yalnızca SpO_{2} < %85 ise düşük akım nazal kanül / %24 Ventüri',
    initialFio2: 'Mümkün olan en düşük FiO_{2} (Hedef SpO_{2} %85 – %88)',
    rationale:
      'BTS 2017 Öneri F16: Bleomisin ve parakuat, yüksek FiO_{2} varlığında akciğerde süperoksit/hidroksil radikalleri üretimini katlayarak geri dönüşsüz interstisyel fibrozis ve ağır ARDS tetikler. Hipoksemi gelişmedikçe ek oksijen verilmez; gerekirse %85–88 aralığında tutulur.',
    avoid: 'Anestezi indüksiyonu veya serviste rutin %100 O_{2} / > %92 hedefinden kesinlikle kaçın (yalnızca hayatı tehdit eden desatürasyonda %85–88’e titre et).',
    severity: 'caution',
  },
  {
    id: 'airway-fire',
    label: 'Havayolu / Baş-Boyun Cerrahisinde Yangın Riski (Koter / Lazer)',
    targetSpo2: 'Güvenli minimum (Genellikle %90 – %95)',
    initialDevice: 'Tıbbi hava ile seyreltilmiş kapalı devre (FiO_{2} < 0,30) veya lazer dirençli ETT',
    initialFio2: '< %30 (N_{2}O KESİNLİKLE YASAK)',
    rationale:
      'Yangın üçgeni: Oksidan (O_{2} ve ekzotermik ayrışan N_{2}O!) + Yakıt (gazlı bez, ETT, alkol antiseptik) + Isı/Kıvılcım (koter, lazer). ASA Yangın Rehberi: FiO_{2} < %30’a indirildikten sonra koter öncesi ≥ 1–3 dk beklenmeli, örtü altında biriken O_{2} süpürülmeli ve lazer ETT kafı hava yerine metilen mavili salinle şişirilmelidir.',
    avoid: 'T4 seviyesi üzerinde açık O_{2} (> %30) / N_{2}O veya HFNC/THRIVE altında koter/lazer kullanma; alkollü antiseptik ≥ 3 dk tamamen kurumadan ateşleme yapma.',
    severity: 'critical',
  },
  {
    id: 'pregnancy-pneumothorax',
    label: 'Gebelik / Obstetrik Acil & Gözlemdeki Pnömotoraks',
    targetSpo2: 'Gebelik: %94 – %98 (Acilde ≥ %95) · Pnömotoraks: Yüksek O_{2}',
    initialDevice: 'Gebelik: sol lateral tilt + titre O_{2} · Drene edilmeyen pnömotoraks (BTS F6): NRBM 15 L/dk',
    initialFio2: 'Elektif normoksemik sezaryende %21 · Pnömotoraks gözleminde %100',
    rationale:
      'BTS 2017 H1–H4: Normoksemik gebede (elektif sezaryen dahil) rutin profilaktik yüksek FiO_{2} fetal asidozu düzeltmez ve oksidatif stres yaratabilir; yalnızca maternal hipoksemide %94–98 hedeflenir. Drene edilmeden gözlenen pnömotoraksta (hiperkapni riski yoksa, BTS F6) 15 L/dk NRBM plevral azot washout hızını ~4 kat artırır.',
    avoid: 'Normoksemik elektif sezaryende körü körüne yüksek akım O_{2} verme; hiperkapnik KOAH’lı sekonder pnömotoraksta kontrolsüz 15 L/dk NRBM uygulama.',
    severity: 'caution',
  },
];

export const OXYGEN_DELIVERY_FORMULAS: OxygenFormulaEntry[] = [
  {
    name: 'Arteriyel Oksijen İçeriği (C_{a}O_{2})',
    equation: 'C_{a}O_{2} = (1,34 × Hb × S_{a}O_{2}) + (0,0031 × P_{a}O_{2})',
    normalValue: '≈ 19,5 – 20,5 mL O_{2}/dL kan (Hb 15 g/dL, S_{a}O_{2} 0,98, P_{a}O_{2} 95 mmHg)',
    clinicalNote:
      '1,34 (veya textbooklara göre 1,36–1,39) mL O_{2}/g Hb Hüfner sabitidir; S_{a}O_{2} ondalık (ör. 0,98) girilir. Normobarik ortamda oksijenin ~%98,5’i hemoglobine bağlıdır; çözünen fraksiyon (0,0031 × P_{a}O_{2}) oda havasında ~0,3 mL/dL iken %100 O_{2}’de bile yalnızca ~1,8–2,0 mL/dL olur. Hiperbarik 3 ATA’da ~6 mL/dL’ye ulaşarak tek başına bazal metabolizmayı sürdürebilir.',
  },
  {
    name: 'Sistemik Oksijen Sunumu (DO_{2} ve DO_{2}I)',
    equation: 'DO_{2} = CO × C_{a}O_{2} × 10',
    normalValue: '≈ 900 – 1100 mL O_{2}/dk  (İndeks DO_{2}I ≈ 520 – 650 mL/dk/m^{2})',
    clinicalNote:
      '×10 çarpanı, C_{a}O_{2} birimi olan dL’yi (100 mL), kalp debisi (CO) birimi olan L’ye (1000 mL) eşitlemek içindir. DO_{2}’nin üç temel ayağı vardır: Kalp Debisi (CO), Hemoglobin (Hb) ve S_{a}O_{2}. Ağır anemide (ör. Hb 5 g/dL) SpO_{2} %100 olsa bile C_{a}O_{2} üçte bire düştüğünden yalnızca FiO_{2} artırmak doku hipoksisini düzeltemez.',
  },
  {
    name: 'Oksijen Tüketimi (VO_{2} · Fick İlkesi) ve Ekstraksiyon Oranı (O_{2}ER)',
    equation: 'VO_{2} = CO × (C_{a}O_{2} − C_{\\bar{v}}O_{2}) × 10   |   O_{2}ER = VO_{2} / DO_{2}',
    normalValue: 'VO_{2} ≈ 250 mL/dk (~3,5 mL/kg/dk)  ·  O_{2}ER ≈ %25  ·  S_{\\bar{v}}O_{2} ≈ %70–75',
    clinicalNote:
      'İstirahatte dokular gelen oksijenin yalnızca ~%25’ini kullanır (4:1 güvenlik rezervi). DO_{2} düştüğünde dokular O_{2}ER’yi %50–60’a çıkararak VO_{2}’yi korur ("sunumdan bağımsız faz"). İnsan verilerinde kritik eşik olan DO_{2krit} (~4–5 mL/kg/dk veya ~280–350 mL/dk) altına inildiğinde ekstraksiyon artık artamaz, VO_{2} sunuma bağımlı düşer ve laktik asidoz başlar.',
  },
  {
    name: 'Ventüri Hava:O_{2} Sürüklenme Oranı ve Transfer O_{2} Tüpü Süresi',
    equation: 'Hava : O_{2} = (1 − FiO_{2}) / (FiO_{2} − 0,21)   |   Süre (dk) = Su Hacmi (L) × (P_{bar} − P_{rezerv}) / Akım',
    normalValue: 'Önerilen emniyet rezervi = 20 bar  ·  2 L @ 150 bar ve 6 L/dk → 2 × 130 / 6 ≈ 43 dk',
    clinicalNote:
      'Boyle Yasasına (P_{1}V_{1} = P_{2}V_{2}) göre silindirin içindeki kullanılabilir gaz hacmi su hacmi (TR portatif transport: 2–3–5–10 L, 150 veya 200 bar dolum) ile kalan basınç farkının çarpımıdır. Pnömatik transport ventilatörlerinin ek sürüş gazı (drive gas) tüketimi unutulmamalıdır.',
  },
];

export const COPD_HYPERCAPNIA_MECHANISMS: CopdHypercapniaMechanism[] = [
  {
    rank: '1. Mekanizma (Ana Neden)',
    title: '\\dot{V}/\\dot{Q} Uyumsuzluğunun Artması & HPV Baskılanması',
    contribution: '~ %50 – %70 katkı',
    physiology:
      'İleri KOAH’ta hipoventile alveollerde hipoksik pulmoner vazokonstriksiyon (HPV) kanı iyi ventile alanlara yönlendirir. Yüksek FiO_{2} verilince bu alanlarda P_{A}O_{2} yükselir, HPV kalkar ve kötü ventile alveollere kan akımı artar; iyi ventile alanlardan perfüzyon çalınarak fizyolojik ölü boşluk (V_{D}/V_{T}) ve P_{a}CO_{2} artar.',
  },
  {
    rank: '2. Mekanizma (Önemli)',
    title: 'Haldane Etkisi (Oksihemoglobinin CO_{2} Bağlama Afinitesini Düşürmesi)',
    contribution: '~ %25 – %30 katkı',
    physiology:
      'Hemoglobin oksijenlendikçe konformasyon değiştirir ve karbamino bileşiği + H^{+} tamponlama kapasitesi azalır. Periferik ve pulmoner kapillerlerde Hb’den serbestleşen CO_{2} plazmaya geçer; solunumsal rezervi kısıtlı hasta bunu atamazsa P_{a}CO_{2} yükselir.',
  },
  {
    rank: '3. Mekanizma (Klasik / Sınırlı)',
    title: 'Hipoksik Solunum Dürtüsünün Baskılanması',
    contribution: '~ %10 – %20 katkı',
    physiology:
      'Kronik hiperkapnide santral kemoreseptörler BOS bikarbonat artışına kısmen adapte olduğu için periferik (karotid cisimcik) hipoksik dürtü önem kazanır. Yüksek P_{a}O_{2} ilk dakikalarda dakika ventilasyonunu (%10–20) düşürse de tek başına tüm hiperkapniyi açıklamaz.',
  },
];

export const DELIVERY_DEVICES: DeliveryDeviceRow[] = [
  {
    device: 'Nazal Kanül (Çatal)',
    category: 'Düşük Akım (Değişken)',
    flowRange: '1 – 6 L/dk',
    fio2Range: '~ %24 – %40',
    humidification: 'Rutin soğuk kabarcıklı nemlendirici önerilmez (BTS 2017 · kontaminasyon riski); uzun süreli yüksek akımda ısıtmalı sistem',
    mechanismNote:
      'Nazofarinksi anatomik rezervuar (~50 mL) olarak kullanır. Her +1 L/dk kabaca FiO_{2}’yi ~%3–4 artırır; ancak hastanın PIFR’si arttığında (taşipne) oda havası sürüklenerek FiO_{2} düşer.',
    clinicalPearls:
      '> 6 L/dk akım FiO_{2}’yi anlamlı artırmaz; mukozal kuruluk, epistaksis ve frontal sinüs ağrısı yapar. Ağızdan soluyan hastalarda da nazofarinks karışımı sürer.',
  },
  {
    device: 'Basit Yüz Maskesi',
    category: 'Düşük Akım (Değişken)',
    flowRange: '5 – 10 L/dk (MİNİMUM 5 L/dk!)',
    fio2Range: '~ %35 – %55',
    humidification: 'Rutin soğuk nemlendirici gerekmez; uzun süreli/koyu sekresyonda ısıtmalı nemlendirme',
    mechanismNote:
      'Maske içi (~100–200 mL) ek oksijen rezervuarı sağlar; yan deliklerden hem ekspirasyon gazı çıkar hem oda havası sürüklenir.',
    clinicalPearls:
      'NEVER EVENT UYARISI: Akım 5 L/dk’nın altında bırakılırsa ekspiratuvar CO_{2} maskeden yıkanamaz ve hasta kendi CO_{2}’sini geri solur (rebreathing)!',
  },
  {
    device: 'Rezervuarlı Maske (NRBM — Geri Solumasız)',
    category: 'Düşük Akım (Değişken)',
    subLabel: 'Rezervuarlı · Değişken Performans',
    flowRange: '10 – 15 L/dk (Torba sönmemeli!)',
    fio2Range: '~ %60 – %85 (ideal sızdırmazlıkta ~%90)',
    humidification: 'Acil kısa süreli kullanım (nemlendiricisiz)',
    mechanismNote:
      'Altında tek yönlü valfli 600–1000 mL rezervuar torbası + yan ekspiratuvar valfler bulunur. İnspirasyonda hasta torbadan yüksek O_{2} çeker (PIFR çok yüksekse yan kaçaktan oda havası karışır).',
    clinicalPearls:
      'Maske hastaya takılmadan önce valf parmakla kapatılıp torba TAM şişirilmelidir. İnspirasyonda torba 1/3’ten fazla sönüyorsa akım yetmiyordur (15 L/dk’ya çık). Hiperkapnik KOAH’ta risklidir.',
  },
  {
    device: 'Ventüri Maskesi (HAFOE — Sabit Performanslı)',
    category: 'Yüksek Akım (Sabit)',
    flowRange: 'O_{2}: 2–15 L/dk · Toplam Gaz: 30–100+ L/dk',
    fio2Range: '%24 · %28 · %31 · %35 · %40 · %60 (Kesin)',
    humidification: 'Uzun süreli yüksek akımda / trakeostomide aktif ısıtmalı nemlendirme adaptörü',
    mechanismNote:
      'Bernoulli basınç düşüşü + jet sürüklenmesi (dar orifisten geçen yüksek hızlı O_{2} jeti sabit oranda oda havası sürükler). Toplam gaz akımı hastanın PIFR’sini (30–50 L/dk) aştığı için FiO_{2} solunum hızından bağımsız sabit kalır.',
    clinicalPearls:
      'KOAH/hiperkapnide altın standarttır. BTS 2017 Kuralı: Solunum hızı > 30/dk ise O_{2} akımını adaptör minimumunun %50 üzerine çıkarın — FiO_{2} DEĞİŞMEZ, toplam akım artarak PIFR’yi karşılar! %60 yeşil adaptör (~30 L/dk) ağır dispnede yetersiz kalabilir.',
  },
  {
    device: 'Yüksek Akımlı Nazal Kanül (HFNC)',
    category: 'Yüksek Akım (Sabit)',
    flowRange: '30 – 60 L/dk (özel sistemler 70 L/dk)',
    fio2Range: '%21 – %100 (Blender ile bağımsız ayar)',
    humidification: 'ZORUNLU Aktif Isıtmalı Nemlendirme (37 °C · 44 mg H_{2}O/L)',
    mechanismNote:
      'Akım hastanın PIFR’sini tam karşıladığından sabit FiO_{2} verir; anatomik ölü boşluğu CO_{2}’den yıkar ve ağız kapalıyken akıma bağlı düşük düzey PEEP (~2–5 cmH_{2}O) oluşturur.',
    clinicalPearls:
      'Tip 1 hipoksemide konvansiyonel O_{2}’den üstündür (ERS 2022). ROX İndeksi = (SpO_{2} / FiO_{2}[ondalık]) / SS: ≥ 4,88 başarı göstergesi; entübasyon riski eşikleri → 2. sa < 2,85 · 6. sa < 3,47 · 12. sa < 3,85 (Roca 2019).',
  },
  {
    device: 'Balon-Valf-Maske (BVM / Ambu)',
    category: 'Resüsitasyon / Devre',
    subLabel: 'Tek Yönlü Valf · Kendiliğinden Şişen',
    flowRange: '12 – 15 L/dk (+ PEEP Valfi 5–10 cmH_{2}O)',
    fio2Range: 'Rezervuarsız ~%40–50 · Rezervuarlı ~%90–100',
    humidification: 'Acil kısa süreli resüsitasyon',
    mechanismNote:
      'Tek yönlü (non-rebreathing) valf ve O_{2} rezervuar torbası sayesinde pozitif basınçlı ventilasyonla %90–100 O_{2} sağlar; gaz kaynağı kesilse dahi oda havasıyla kendini şişirebilir.',
    clinicalPearls:
      'Spontan soluyan hastada kendi kendine açılmayan BVM valfi inspiratuvar direnci artırır (preoksijenasyonda düşük performans); bu nedenle spontan preoksijenasyonda anestezi devresi (FGF ≥ 10 L/dk + APL sıfır) veya NIV/CPAP daha etkilidir.',
  },
  {
    device: 'Mapleson C (Waters Devresi)',
    category: 'Resüsitasyon / Devre',
    subLabel: 'Akımla Şişen · Yarı Açık Geri Solumalı',
    flowRange: 'FGF ≥ 10–15 L/dk (≥ 2–3 × Dakika Ventilasyonu)',
    fio2Range: 'Taze gaz akımı yeterliyse ~%90–100',
    humidification: 'Acil / transfer / PACU kısa süreli kullanım',
    mechanismNote:
      'BVM’den farklı olarak tek yönlü (non-rebreathing) valf İÇERMEZ; akımla şişen (flow-inflating) yarı açık devredir ve basınç/PEEP APL valfiyle elle hissedilerek ayarlanır.',
    clinicalPearls:
      'KRİTİK GÜVENLİK: Taze gaz akımı (FGF) yetersizse hızla CO_{2} geri solunumu (rebreathing) gelişir ve O_{2} kaynağı kesilirse balon şişmez — transferde mutlaka yedek BVM bulundurulmalıdır.',
  },
];

export const VENTURI_ADAPTER_SPECS: VenturiAdapterSpec[] = [
  {
    fio2: 24,
    colorName: 'Mavi',
    swatchHex: '#2563eb',
    minO2Flow: 2,
    tachypneaO2Flow: 3,
    airToO2Ratio: '25,3 : 1',
    totalFlowAtMin: 53,
    clinicalUse: 'Ağır KOAH / Tip 2 solunum yetmezliği başlangıç titrasyonu (SpO_{2} hedef %88–92)',
  },
  {
    fio2: 28,
    colorName: 'Beyaz',
    swatchHex: '#cbd5e1',
    minO2Flow: 4,
    tachypneaO2Flow: 6,
    airToO2Ratio: '10,3 : 1',
    totalFlowAtMin: 45,
    clinicalUse: 'KOAH standart başlangıç veya %24 yanıt vermeyen hiperkapnik hasta',
  },
  {
    fio2: 31,
    colorName: 'Turuncu',
    swatchHex: '#ea580c',
    minO2Flow: 6,
    tachypneaO2Flow: 9,
    airToO2Ratio: '6,9 : 1',
    totalFlowAtMin: 47,
    clinicalUse: 'Orta dereceli kontrollü FiO_{2} artışı gereken kronik akciğer hastaları',
  },
  {
    fio2: 35,
    colorName: 'Sarı',
    swatchHex: '#eab308',
    minO2Flow: 8,
    tachypneaO2Flow: 12,
    airToO2Ratio: '4,6 : 1',
    totalFlowAtMin: 45,
    clinicalUse: 'Post-ekstübasyon kontrollü oksijenasyon veya orta hipoksemi',
  },
  {
    fio2: 40,
    colorName: 'Kırmızı',
    swatchHex: '#dc2626',
    minO2Flow: 10,
    tachypneaO2Flow: 15,
    airToO2Ratio: '3,2 : 1',
    totalFlowAtMin: 42,
    clinicalUse: 'Tip 1 hipoksemide stabil FiO_{2} sağlama (SS > 30/dk ise 15 L/dk ile ~62 L/dk toplam akım)',
  },
  {
    fio2: 60,
    colorName: 'Yeşil',
    swatchHex: '#16a34a',
    minO2Flow: 15,
    tachypneaO2Flow: 15,
    airToO2Ratio: '1,0 : 1',
    totalFlowAtMin: 30,
    clinicalUse: 'Yüksek FiO_{2} gerektiren hipoksemi (Dikkat: toplam akım 30 L/dk olduğundan ağır dispnede PIFR altında kalır → HFNC/NIV düşün!)',
  },
];

export const SPECIAL_SITUATIONS: SpecialSituationItem[] = [
  {
    title: 'Preoksijenasyon (Denitrojenasyon) & PREOXI (NEJM 2024)',
    target: 'FeO_{2} > %85 – %90 (EtO_{2} takibi) · Kritik hastada NIV/BiPAP',
    mechanism:
      'Normalde FRC’nin (%79) ~2.000 mL’sini azot oluşturur. Sıkı oturan maske + %100 O_{2} (FGF ≥ 10 L/dk) ile 3 dk normal tidal solunum veya 60 sn’de 8 derin vital kapasite nefesi FRC’yi oksijenle doldurur; sağlıklı erişkinde güvenli apne süresi (SpO_{2} > %90) ~1–2 dk’dan ~6–8 dk’ya çıkar.',
    action:
      'Obez, gebe ve hipoksemik kritik hastalarda (FRC ↓, VO_{2} ↑) 20–25° baş yukarı (ramped) pozisyon + NIV/CPAP (5–10 cmH_{2}O) tercih edilir. PREOXI RKÇ (NEJM 2024, n=1.301): Acil entübasyonda NIV preoksijenasyonu hipoksemiyi maskeye göre yarıya indirdi (%9,1 vs %18,5) ve aspirasyonu artırmadı.',
  },
  {
    title: 'Apneik Oksijenasyon (NODESAT / THRIVE)',
    target: 'Laringoskopide 10–15 L/dk nazal O_{2} (veya 50–70 L/dk HFNC/THRIVE)',
    mechanism:
      'Apnede alveolden kana geçen O_{2} (~250 mL/dk), kandan alveole geçen CO_{2}’den (~20–40 mL/dk; doku/kanda tamponlandığı için) çok fazla olduğundan alveoler basınç hafif negatifleşir ve farenksteki oksijen pasif kütle akımıyla aşağı çekilir.',
    action:
      'KRİTİK SINIRLAR: Havayolu açıklığı şarttır (çene itme / airway)! P_{a}CO_{2} ilk dakikada ~6–12 mmHg, sonraki her dakikada ~3–5 mmHg yükselir (uzamış THRIVE olgularında TcCO_{2}/AKG izlemi şarttır; KİB/asidozda dikkat). HFNC/THRIVE lazer ve koter cerrahisinde yangın riski nedeniyle KONTRENDİKEDİR.',
  },
  {
    title: 'İntraoperatif Yüksek FiO_{2} (%80 vs %30–40) Tartışması',
    target: 'İdamede rutin %30 – %40 FiO_{2} + PEEP (Normoksemi)',
    mechanism:
      'WHO 2016 rehberi SSI azaltımı için %80 FiO_{2}’yi güçlü önerse de 2018’de öneriyi "koşullu"ya düşürdü. PROXI (JAMA 2009), Kurz (Lancet 2018, n=5.749) ve akciğer koruyucu ventilasyon kullanan iPROVE-O2 (Lancet Respir Med 2020, n=717) %80 FiO_{2} ile SSI azalması göstermedi; McIlroy (BMJ 2022, n=350.647) suprafizyolojik FiO_{2}’yi AKI, miyokard ve akciğer hasarı artışıyla ilişkilendirdi.',
    action:
      'İndüksiyon ve ekstübasyon öncesi preoksijenasyon dışında idame anestezi sırasında normoksemi (SpO_{2} %94–98) sağlayacak en düşük FiO_{2} (%30–40) + bireyselleştirilmiş PEEP tercih edilir.',
  },
  {
    title: 'Ekstübasyon Sonrası & PACU Hipoksemisi (Difüzyon Hipoksisi)',
    target: 'N_{2}O kullanıldıysa kesim sonrası en az 3–5 dk %100 O_{2} + EtCO_{2} izlemi',
    mechanism:
      'N_{2}O kan:gaz erirliği azottan ~30 kat yüksek olduğu için kesildiği anda kandan alveole hızla boşalır; alveoler O_{2} ve CO_{2}’yi seyreltir (Fink difüzyon hipoksisi). PACU hipoksemisinin diğer ana nedenleri rezidüel NMB, opioid solunum depresyonu ve FRC kaybına bağlı atelektazidir.',
    action:
      'Körü körüne tüm ekstübasyonlarda yüksek FiO_{2} + sıfır PEEP yerine klinik riske göre titre et; yüksek FiO_{2} altında ciddi hiperkapni maskelenebileceğinden sedasyon/opioid riskli PACU hastasında kapnografi (EtCO_{2}) ile ventilasyon doğrulanmalıdır.',
  },
];

export const OXYGEN_SAFETY_CHECKLIST = {
  neverEvents: [
    'Basit yüz maskesinde O_{2} akımının < 5 L/dk bırakılması → maske ölü boşluğunda CO_{2} birikimi (rebreathing) ve hiperkapnik asidoz.',
    'CO zehirlenmesinde yalancı normal/yüksek (%98–100) SpO_{2} görünümüne güvenip %100 O_{2}’yi kesmek veya MetHb’de oksijene dirençli ~%85 SpO_{2} platosunu basit hipoksemi sanıp KO-oksimetri istememek.',
    'Baş-boyun, orofarenks veya trakeostomi cerrahisinde açık O_{2} (> %30), N_{2}O veya HFNC/THRIVE altında koter/lazer kullanılması (Ameliyathane Havayolu Yangını!).',
    'Yedek silindiri (veya manometre basıncını) kontrol etmeden entübe/hipoksemik hastayı O_{2} tüpüyle transfere çıkarmak ya da Mapleson C devresini düşük FGF / yedek BVM olmadan kullanmak.',
    'PISS (Pin Index Safety System) ve DISS bağlantıları zorlayarak veya hasarlı adaptörle yanlış medikal gaz vermek.',
  ],
  boardTraps: [
    'KOAH’ta oksijen kaynaklı hiperkapninin EN BÜYÜK nedeni "hipoksik dürtü baskılanması" değil, HPV inhibisyonuna bağlı \\dot{V}/\\dot{Q} uyumsuzluğu artışı (%50–70) + Haldane etkisidir (%25–30)!',
    'Yüksek FiO_{2} altında normokapnik hastada SpO_{2} %99 iken bile ciddi hipoventilasyon ve P_{a}CO_{2} > 70 mmHg gelişebilir — SpO_{2} bir VENTİLASYON monitörü değildir!',
    'Ventüri maskesinde solunum hızı > 30/dk olduğunda O_{2} akımını %50 artırmak FiO_{2}’yi YÜKSELTMEZ; yalnızca toplam gaz akımını artırarak PIFR’yi karşılar.',
    'Boyle Yasası yalnızca sıkıştırılmış gaz fazındaki O_{2} (kritik ısı −118,6 °C) için geçerlidir; N_{2}O (+36,5 °C) tüp içinde sıvı+gaz bulunduğundan basınç (~44–51 bar) sıvı bitene kadar sabit kalır ve kalan miktar TARTILARAK bulunur!',
    'Ağır anemide (Hb = 5 g/dL) SpO_{2} %100 ve P_{a}O_{2} = 500 mmHg olsa bile çözünen O_{2} yalnızca ~1,5 mL/dL ekler; C_{a}O_{2} hâlâ ~8,2 mL/dL (normalin %40’ı) düzeyindedir!',
  ],
};

export const OXYGEN_REFERENCES: OxygenReference[] = [
  {
    authors: "O'Driscoll BR, Howard LS, Earis J, Mak V; British Thoracic Society.",
    title: 'BTS Guideline for oxygen use in adults in healthcare and emergency settings.',
    detail: 'Thorax. 2017;72(Suppl 1):ii1–ii90.',
  },
  {
    authors: 'Oczkowski S, Ergan B, Bos L, et al. & Roca O, Caralt B, Messika J, et al.',
    title: 'ERS clinical practice guidelines: HFNC in acute respiratory failure & ROX Index validation.',
    detail: 'Eur Respir J. 2022;59(4):2101574 · Am J Respir Crit Care Med. 2019;199(11):1368–1376.',
  },
  {
    authors: 'ICU-ROX (Mackle D, 2020), LOCO2 (Barrot L, 2020) & HOT-ICU (Schjørring OL, 2021).',
    title: 'Conservative vs. liberal oxygenation targets in ICU and ARDS patients.',
    detail: 'N Engl J Med. 2020;382:989–998 · 2020;382:999–1008 · 2021;384:1301–1311.',
  },
  {
    authors: 'Gibbs KW, Semler MW, Driver BE, et al. (PREOXI Trial Investigators).',
    title: 'Noninvasive Ventilation for Preoxygenation during Emergency Intubation.',
    detail: 'N Engl J Med. 2024;390(23):2165–2177. (PMID 38869091).',
  },
  {
    authors: 'Benumof JL, Dagg R, Benumof R.',
    title: 'Critical hemoglobin desaturation will occur before return to an unparalyzed state following 1 mg/kg intravenous succinylcholine.',
    detail: 'Anesthesiology. 1997;87(4):979–982.',
  },
  {
    authors: 'Edmark L, Kostova-Aherdan K, Enlund M, Hedenstierna G & Benoît Z, et al.',
    title: 'Optimal oxygen concentration during induction and emergence to minimize absorption atelectasis.',
    detail: 'Anesthesiology. 2003;98(1):28–33 · Anesth Analg. 2002;95(6):1777–1781.',
  },
  {
    authors: 'Hofmann R (DETO2X-AMI), Stub D (AVOID) & Roffe C (SO2S).',
    title: 'Routine oxygen therapy in suspected acute myocardial infarction and acute stroke.',
    detail: 'N Engl J Med. 2017;377:1240–1249 · Circulation. 2015;131:2143–2150 · JAMA. 2017;318:1125–1135.',
  },
  {
    authors: 'Meyhoff CS (PROXI), Kurz A (Lancet 2018), Ferrando C (iPROVE-O2) & McIlroy DR (BMJ 2022).',
    title: 'Perioperative high vs. low FiO_{2}: surgical site infection, atelectasis, and postoperative organ injury.',
    detail: 'JAMA. 2009;302:1543–1550 · Lancet. 2018 · Lancet Respir Med. 2020 · BMJ. 2022;379:e070941.',
  },
  {
    authors: 'SUPPORT Study Group (NEJM 2010) & BOOST II Collaborative Groups (NEJM 2013).',
    title: 'Target ranges of oxygen saturation in extremely preterm infants (ROP vs. mortality/NEC).',
    detail: 'N Engl J Med. 2010;362:1959–1969 · N Engl J Med. 2013;368:2094–2104.',
  },
  {
    authors: 'Apfelbaum JL, Caplan RA, Barker SJ, et al. (ASA Task Force on Operating Room Fires).',
    title: 'Practice Advisory for the Prevention and Management of Operating Room Fires.',
    detail: 'Anesthesiology. 2013;118(2):271–290.',
  },
  {
    authors: 'Gropper MA, Eriksson LI, Fleisher LA, et al. / Lumb AB / West JB / Marino PL / Dorsch JA & SE.',
    title: "Miller's Anesthesia (9/10th ed.), Nunn's Applied Respiratory Physiology (9th ed.), West's Respiratory Physiology, Marino's ICU Book & Understanding Anesthesia Equipment.",
    detail: 'Elsevier / Wolters Kluwer. (Oxygen Cascade, ODC/P50, Shunt, Medical Gas Systems & Preoxygenation).',
  },
  {
    authors: 'Jacobs SS, Krishnan JA, Lederer DJ, et al. (ATS) · Hardinge M (BTS) · GOLD Report.',
    title: 'Home Oxygen Therapy for Adults with Chronic Lung Disease & Global Strategy for COPD.',
    detail: 'Am J Respir Crit Care Med. 2020;202(10):e121–e141 · Thorax. 2015;70(Suppl 1):i1–i43 · GOLD 2024/2025.',
  },
  {
    authors: 'NOTT Group (1980), MRC Working Party (1981) & LOTT Research Group (2016).',
    title: 'Continuous vs. nocturnal oxygen therapy, domiciliary LTOT in hypoxic cor pulmonale, and LTOT in moderate desaturation.',
    detail: 'Ann Intern Med. 1980;93:391–398 · Lancet. 1981;1:681–686 · N Engl J Med. 2016;375:1617–1627.',
  },
];

export interface HypoxemiaMechanismRow {
  rank: string;
  mechanism: string;
  aaGradient: string;
  o2Response: 'Tam' | 'İyi' | 'Dirençli';
  examples: string;
  pearl: string;
}

export const HYPOXEMIA_MECHANISMS: HypoxemiaMechanismRow[] = [
  {
    rank: '01',
    mechanism: 'Düşük İnspire O₂ Basıncı (P_{I}O_{2} ↓)',
    aaGradient: 'Normal',
    o2Response: 'Tam',
    examples: 'Yüksek irtifa, hipoksik anestezi gaz karışımı, kapalı alan',
    pearl: 'Alveoler P_{A}O_{2} doğrudan düşer; A–a gradyenti bozulmadığından ek O_{2} tam yanıt verir.',
  },
  {
    rank: '02',
    mechanism: 'Alveoler Hipoventilasyon (P_{a}CO_{2} ↑)',
    aaGradient: 'Normal',
    o2Response: 'Tam',
    examples: 'Opioid/sedatif depresyon, rezidüel NMB, OHS, nöromüsküler hastalık',
    pearl: 'DİKKAT: Ek O_{2} ile SpO_{2} hızla %99 olur ama P_{a}CO_{2} gizlice yükselmeye devam eder — esas tedavi ventilasyondur!',
  },
  {
    rank: '03',
    mechanism: 'Difüzyon Bozukluğu',
    aaGradient: 'Artmış',
    o2Response: 'İyi',
    examples: 'İnterstisyel akciğer hastalığı (İAH), pulmoner fibrozis, efor hipoksemisi',
    pearl: 'Alveolo-kapiller membran kalınlaşır; FiO_{2} artışı difüzyon basınç farkını (P_{A}O_{2} − P_{c}O_{2}) büyüterek hızla düzeltir.',
  },
  {
    rank: '04',
    mechanism: '\\dot{V}/\\dot{Q} Uyumsuzluğu (Düşük \\dot{V}/\\dot{Q})',
    aaGradient: 'Artmış',
    o2Response: 'İyi',
    examples: 'KOAH, astım, pulmoner emboli, erken atelektazi, akciğer ödemi',
    pearl: 'Klinik pratikte hipokseminin EN SIK nedenidir. Düşük \\dot{V}/\\dot{Q} üniteleri O_{2} ile zenginleşir (ancak KOAH’ta aşırı FiO_{2} HPV’yi bozar).',
  },
  {
    rank: '05',
    mechanism: 'Sağ–Sol Şant (\\dot{V}/\\dot{Q} = 0)',
    aaGradient: 'Çok Artmış',
    o2Response: 'Dirençli',
    examples: 'ARDS, lober pnömoni/konsolidasyon, tam atelektazi, ASD/VSD, PFO',
    pearl: 'İZO-ŞANT KURALI (Benatar–Nunn): Şant > %30 ise %100 O_{2} verilse bile P_{a}O_{2} dramatik artmaz! Çözüm PEEP / rekruitment / pron pozisyondur.',
  },
];

export const BARCROFT_HYPOXIA_TYPES = [
  {
    type: '1. Hipoksik Hipoksi',
    keyParam: 'P_{a}O_{2} ↓ · S_{a}O_{2} ↓ · C_{a}O_{2} ↓',
    cause: 'Yüksek irtifa, hipoventilasyon, \\dot{V}/\\dot{Q}, şant, difüzyon bozukluğu.',
    svo2: 'S_{\\bar{v}}O_{2} ↓',
  },
  {
    type: '2. Anemik Hipoksi',
    keyParam: 'P_{a}O_{2} N · Hb ↓ (veya COHb/MetHb) · C_{a}O_{2} ↓',
    cause: 'Ağır anemi, CO zehirlenmesi, methemoglobinemi (Hb taşıma kapasitesi kaybı).',
    svo2: 'S_{\\bar{v}}O_{2} ↓',
  },
  {
    type: '3. Stagnan (İskemik) Hipoksi',
    keyParam: 'P_{a}O_{2} N · C_{a}O_{2} N · CO ↓ → DO_{2} ↓',
    cause: 'Kardiyojenik/hipovolemik şok, ağır kalp yetmezliği, bölgesel arteriyel obstrüksiyon.',
    svo2: 'S_{\\bar{v}}O_{2} ↓↓ (O_{2}ER ↑↑)',
  },
  {
    type: '4. Histotoksik (Sitopatik) Hipoksi',
    keyParam: 'P_{a}O_{2} N · DO_{2} N · VO_{2} ↓',
    cause: 'Siyanür (sitokrom c oksidaz bloğu), ağır sepsis mitokondriyal disfonksiyonu.',
    svo2: 'S_{\\bar{v}}O_{2} ↑↑ (> %80 — doku kullanamaz!)',
  },
];

export const ANESTHESIA_GAS_SAFETY_ITEMS = [
  {
    title: 'Sıvı Oksijen (VIE) & Hastane Boru Hattı',
    badge: '−183 °C · 4 bar',
    detail:
      'Vakum izoleli buharlaştırıcıda (VIE) sıvı O_{2} −183 °C’de depolanır; 1 L sıvı O_{2} ≈ 842–860 L gaz O_{2} üretir. Hastane merkezi hat çalışma basıncı 4 bar (400 kPa / ~55 psi)’dır; kesintide otomatik yedek manifold devreye girer.',
  },
  {
    title: 'PISS (Pin Index) & DISS Bağlantı Koruması',
    badge: 'O₂: 2–5 · N₂O: 3–5 · Hava: 1–5',
    detail:
      'Tüp boyunduruğundaki PISS pinleri yanlış gaz takılmasını mekanik olarak engeller (O_{2}: 2–5, N_{2}O: 3–5, Medikal Hava: 1–5) ve metal-kauçuk Bodok contası sızdırmazlık sağlar. Merkezi duvar prizlerinde çap-indeksli DISS/NIST standartları kullanılır.',
  },
  {
    title: 'Flowmetre Dizilimi & Hipoksik Guard (Link-25)',
    badge: 'O₂ En Sağda (Downstream)',
    detail:
      'Anestezi makinesinde O_{2} flowmetresi akış yönünde en sağda (downstream) yer alır; üstteki N_{2}O/hava tüplerinde çatlak olsa bile hastaya hipoksik karışım gitmez. Link-25 / oran kontrolörü N_{2}O açıldığında minimum %25–30 O_{2} garantiler; O_{2} basıncı düşerse Ritchie düdüğü çalar ve N_{2}O otomatik kesilir.',
  },
  {
    title: 'O₂ Flush Valfi (Acil Yıkama) Riskleri',
    badge: '35–75 L/dk · Vaporizatör Bypass',
    detail:
      'O_{2} flush butonu 4 bar hattan 35–75 L/dk saf O_{2}’yi flowmetre ve vaporizatörü BYPASS ederek doğrudan ortak gaz çıkışına verir. İnspirasyon sırasında basılırsa barotravma, uzun basılırsa volatil ajan seyrelmesine bağlı intraoperatif farkındalık (awareness) gelişir!',
  },
];

export const OXYGEN_BEDSIDE_CHECKLIST: string[] = [
  'Hastanın hiperkapnik solunum yetmezliği riski (KOAH, OHS, nöromüsküler, kistik fibrozis) sorgulandı ve hedef SpO₂ aralığı (%94–98 vs %88–92; Bleomisin/Parakuatta %85–88) order edildi.',
  'Seçilen cihazın minimum güvenli akımı doğrulandı (Basit yüz maskesi ≥ 5 L/dk; NRBM torbası tam şiş 10–15 L/dk; Ventüri SS > 30/dk ise +%50 akım).',
  'CO/MetHb şüphesi veya koyu cilt pigmentasyonu / şok düşük perfüzyonu varsa standart SpO₂’ye güvenilmeyip AKG + KO-oksimetri istendi.',
  'Taşıma öncesi portatif tüp manometresi ve Boyle kalan süresi hesaplandı (20 bar rezerv + pnömatik sürüş gazı + yedek BVM hazır).',
  'Ameliyathanede T4 üstü koter/lazer varsa FiO₂ < %30’a indirildi, ≥ 1–3 dk beklendi, N₂O kapatıldı ve alkollü antiseptiğin ≥ 3 dk kuruması doğrulandı.',
  'Yüksek FiO₂ altında sedasyon/opioid alan PACU veya YBÜ hastasında ventilasyon yalnızca SpO₂ ile değil EtCO₂ / klinik takip / AKG ile doğrulandı.',
];

export interface OxygenClinicalCase {
  id: string;
  title: string;
  tag: string;
  vignette: string;
  vitals: string;
  question: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanation: string;
  pearl: string;
}

export const OXYGEN_CLINICAL_CASES: OxygenClinicalCase[] = [
  {
    id: 'copd-hypercapnia',
    title: 'Vaka 1 — KOAH Alevlenmede Aşırı O₂ Sonrası Somnolans',
    tag: 'HPV + Haldane · BTS 2017',
    vignette:
      '68 yaşında ağır KOAH hastası acil serviste nefes darlığıyla değerlendiriliyor. Ambulansta 15 L/dk rezervuarlı maske (NRBM) takılmış. 25 dakika sonra hasta uykuya meyilli hale geliyor.',
    vitals: 'SpO₂ %99 · SS 13/dk · AKG: pH 7,26 · PaCO₂ 74 mmHg · PaO₂ 148 mmHg · HCO₃⁻ 31 mEq/L',
    question: 'Bu aşamada en doğru acil oksijen ve solunum yönetimi hangisidir?',
    options: [
      { id: 'a', text: 'Hiperkapniyi düzeltmek için oksijeni derhal tamamen kesip oda havasında izlemek' },
      { id: 'b', text: 'Oksijeni aniden kesmeden %28 Ventüri (hedef SpO₂ %88–92) düzeyine titre edip derhal NIV (BiPAP) başlatmak' },
      { id: 'c', text: 'PaO₂ yüksek olduğu için basit yüz maskesine 3 L/dk ile geçmek' },
      { id: 'd', text: 'Hedef SpO₂ %96 olacak şekilde 6 L/dk nazal kanüle geçmek' },
    ],
    correctOptionId: 'b',
    explanation:
      'Kontrolsüz yüksek FiO₂, KOAH’ta HPV’yi bozarak V̇/Q̇ uyumsuzluğunu (%50–70) ve Haldane etkisini (%25–30) tetikleyip hiperkapnik asidoz yaratmıştır. Ancak oksijeni ANİDEN kesmek (A) ölümcül rebound hipoksemiye yol açar; basit maskeyi 3 L/dk kullanmak (C) CO₂ rebreathing Never Event’idir. Doğru yaklaşım hedefi %88–92’ye kademeli çekmek ve pH < 7,35 olduğu için gecikmeden NIV başlatmaktır.',
    pearl: 'KOAH’ta oksijen kaynaklı hiperkapnide oksijen ASLA sıfıra indirilmez; %88–92 bandında tutulup NIV ile alveoler ventilasyon desteklenir.',
  },
  {
    id: 'methb-vs-cohb',
    title: 'Vaka 2 — Prilokain Sonrası Oksijene Dirençli SpO₂ %85',
    tag: 'MetHb vs COHb · KO-oksimetri',
    vignette:
      '34 yaşında erkek hastaya topikal/infiltratif prilokain uygulanarak yapılan girişimden 45 dk sonra dudaklarda siyanoz ve dispne gelişiyor. 15 L/dk NRBM verilmesine rağmen SpO₂ değişmiyor; alınan arteriyel kan çikolata kahverengisi görünümde.',
    vitals: 'SpO₂ %85 (15 L/dk NRBM ile sabit) · AKG: PaO₂ 310 mmHg · SaO₂ (hesaplanan) %99 · MetHb %34',
    question: 'Tanı ve ilk basamak tedavi yaklaşımı nedir?',
    options: [
      { id: 'a', text: 'Sağ–sol intrapulmoner şant; derhal entübasyon ve yüksek PEEP gerekir' },
      { id: 'b', text: 'Karbonmonoksit zehirlenmesi; %100 O₂ ve hiperbarik oksijen (HBOT) gerekir' },
      { id: 'c', text: 'Methemoglobinemi; G6PD eksikliği dışlanarak 1–2 mg/kg IV metilen mavisi (G6PD eksikliğinde yüksek doz IV C vitamini) uygulanır' },
      { id: 'd', text: 'Pulse oksimetre prob hatası; PaO₂ 310 mmHg normal olduğundan ek tedavi gerekmez' },
    ],
    correctOptionId: 'c',
    explanation:
      'Methemoglobin (Fe³⁺) 660 nm ve 940 nm dalga boylarını neredeyse eşit absorbe ettiği için standart pulse oksimetreyi oksijene yanıtsız ~%85 platosuna sabitler; PaO₂ çok yüksek (310 mmHg) kalır (klasik "saturasyon açığı"). COHb ise tam tersi SpO₂’yi yalancı %98–100 okur. Kesin tanı KO-oksimetri ile konur; semptomatik veya MetHb > %20–30 olguda 1–2 mg/kg IV metilen mavisi verilir (G6PD eksikliğinde kontrendikedir!).',
    pearl: 'Oksijene dirençli SpO₂ ~%85 + yüksek PaO₂ + çikolata kahverengisi kan = Methemoglobinemi (COHb değil!).',
  },
  {
    id: 'simple-mask-rebreathing',
    title: 'Vaka 3 — Serviste Basit Yüz Maskesiyle Hiperkapni Tuzağı',
    tag: 'Never Event · Rebreathing',
    vignette:
      'Postoperatif 1. günde PCA morfin kullanan 54 yaşında hasta serviste huzursuz ve uykulu bulunuyor. Hemşire hasta rahatsız olmasın diye basit yüz maskesinin oksijen akımını 2 L/dk’ya kısmış.',
    vitals: 'SpO₂ %96 · SS 10/dk · AKG: pH 7,28 · PaCO₂ 64 mmHg · PaO₂ 92 mmHg',
    question: 'Bu tabloda aynı anda bulunan iki kritik güvenlik ihlali hangisidir?',
    options: [
      { id: 'a', text: 'Basit yüz maskesi < 5 L/dk’da CO₂ geri soluması (rebreathing) yapar + yüksek/ek O₂ altında SpO₂ %96 kalarak opioid hipoventilasyonunu gizlemiştir' },
      { id: 'b', text: 'Basit maskeye soğuk kabarcıklı nemlendirici takılmamıştır + FiO₂ yetersiz kalmıştır' },
      { id: 'c', text: 'Haldane etkisi nedeniyle PaCO₂ yükselmiştir + nazal kanüle 8 L/dk geçilmelidir' },
      { id: 'd', text: 'Absorpsiyon atelektazisi gelişmiştir + akım 15 L/dk’ya çıkarılmalıdır' },
    ],
    correctOptionId: 'a',
    explanation:
      'Basit yüz maskesi 100–200 mL ölü boşluk içerir; akım < 5 L/dk bırakıldığında ekspirasyon CO₂’si maskeden yıkanamaz ve hasta kendi CO₂’sini geri solur. Ayrıca SpO₂ bir ventilasyon monitörü değildir: opioid depresyonu (SS 10/dk) ve PaCO₂ 64 mmHg varken SpO₂ %96 görünerek ekibi yanıltmıştır. Düşük akım gerekiyorsa nazal kanül (1–4 L/dk) seçilmeli ve PCA/opioid hastasında ventilasyon (EtCO₂/SS) izlenmelidir.',
    pearl: 'Basit yüz maskesi ASLA < 5 L/dk akımda kullanılmaz; düşük akım gerekiyorsa daima nazal kanüle geçilir.',
  },
  {
    id: 'obese-preoxi',
    title: 'Vaka 4 — Morbid Obez + Pnömoni Hastasında Acil Entübasyon',
    tag: 'Benumof · PREOXI 2024',
    vignette:
      'BMI 44 kg/m² (132 kg), toplum kökenli pnömoni ve akut hipoksemik solunum yetmezliği gelişen 52 yaşında hastada YBÜ’de acil entübasyon planlanıyor. 15 L/dk NRBM ile SpO₂ %89.',
    vitals: 'SpO₂ %89 (NRBM 15 L/dk) · SS 34/dk · KH 118/dk · KB 124/76 mmHg',
    question: 'Entübasyon sırasında ağır desatürasyonu önlemek için kanıta dayalı en üstün preoksijenasyon stratejisi hangisidir?',
    options: [
      { id: 'a', text: 'Supin (düz) pozisyonda 15 L/dk NRBM ile 3 dk devam etmek' },
      { id: 'b', text: '20–25° baş yukarı (ramped/HELP) pozisyonda NIV (BiPAP · EPAP 5–10 cmH₂O, FiO₂ 1,00) ile preoksijenasyon + laringoskopide apneik O₂ (NODESAT)' },
      { id: 'c', text: 'Absorpsiyon atelektazisi olmasın diye FiO₂ %60 ile 60 sn preoksijenasyon yapmak' },
      { id: 'd', text: 'BVM maskesini sıkmadan hastanın yüzüne tutup 4 derin nefes aldırmak' },
    ],
    correctOptionId: 'b',
    explanation:
      'Morbid obez + pnömonide FRC ileri derecede azaldığından (Benumof eğrisi) güvenli apne süresi < 1–2 dk’ya iner. PREOXI RKÇ (NEJM 2024, n=1.301) acil entübasyonda NIV ile preoksijenasyonun hipoksemiyi maskeye göre yarıya indirdiğini (%9,1 vs %18,5) ve aspirasyonu artırmadığını kanıtlamıştır. Ramped pozisyon + PEEP atelektaziyi açar; laringoskopi süresince NODESAT (10–15 L/dk nazal O₂) güvenli apne penceresini uzatır.',
    pearl: 'PREOXI 2024: Kritik hipoksemik hastada acil entübasyon öncesi altın standart preoksijenasyon NIV (BiPAP) + baş yukarı (ramped) pozisyondur.',
  },
  {
    id: 'or-airway-fire',
    title: 'Vaka 5 — Baş-Boyun Cerrahisinde Havayolu Yangını Riski',
    tag: 'ASA Fire Advisory',
    vignette:
      '61 yaşında hastada lokal anestezi + sedasyon altında boyun/yüz bölgesinde koter kullanılacak bir eksizyon yapılıyor. Hastaya cerrahi örtü altında açık nazal kanül ile 6 L/dk O₂ veriliyor.',
    vitals: 'SpO₂ %99 · SS 16/dk · Cerrah monopolar koter çalıştırmak üzere',
    question: 'ASA Ameliyathane Yangın Rehberine göre en doğru önlem hangisidir?',
    options: [
      { id: 'a', text: 'SpO₂ %99 olduğu için akımı 4 L/dk’ya indirmek yeterlidir' },
      { id: 'b', text: 'Koter öncesi O₂ kesilmeli veya kapalı devre ile FiO₂ < %30’a indirilip ≥ 1–3 dk beklenmeli, örtü altında biriken O₂ süpürülmeli ve alkollü antiseptik ≥ 3 dk kurumuş olmalıdır' },
      { id: 'c', text: 'Nazal kanülü çıkarıp 50 L/dk HFNC (THRIVE) ile devam etmek daha güvenlidir' },
      { id: 'd', text: 'O₂ yerine %50 N₂O + %50 hava vermek yangın riskini ortadan kaldırır' },
    ],
    correctOptionId: 'b',
    explanation:
      'Örtü altında biriken O₂ (> %30) koter kıvılcımıyla saniyeler içinde ölümcül havayolu/yüz yanığına yol açar. N₂O da tıpkı O₂ gibi güçlü bir oksidandır (ekzotermik ayrışır, D yanlıştır!). HFNC/THRIVE yüksek hacimli saf O₂ birikimi yarattığı için koter/lazerde KONTRENDİKEDİR (C yanlıştır). ASA kuralı: FiO₂ < %30 + ≥ 1–3 dk bekleme + örtü altı havalandırma + alkollü solüsyonun tam kuruması.',
    pearl: 'Yangın üçgeninde N₂O de oksidandır; koter/lazer öncesi FiO₂ < %30 yapılıp en az 1–3 dk süpürme süresi beklenmelidir.',
  },
  {
    id: 'boyle-transport',
    title: 'Vaka 6 — Kritik Hastanın BT Transferinde Portatif Tüp Hesabı',
    tag: 'Boyle Yasası · Transport',
    vignette:
      'Entübe ARDS hastası YBÜ’den BT çekimine götürülecek. Sedye altında tam dolu 2 L su hacimli (150 bar) portatif O₂ tüpü var. Pnömatik transport ventilatörü 12 L/dk hasta akımı + 2 L/dk sürüş gazı (toplam 14 L/dk) tüketiyor. BT gidiş-dönüş tahmini 30 dakika.',
    vitals: 'Tüp: 2 L @ 150 bar · Emniyet rezervi: 20 bar · Toplam tüketim: 14 L/dk',
    question: 'Boyle yasasına göre güvenli kalan süre ne kadardır ve ne yapılmalıdır?',
    options: [
      { id: 'a', text: 'Kullanılabilir süre ~18 dakikadır; 30 dk transfer için KESİNLİKLE yetersizdir — en az 5 L dolu tüp (veya yedek tüp) + BVM alınmalıdır' },
      { id: 'b', text: 'Kullanılabilir süre ~45 dakikadır; mevcut 2 L tüp tek başına güvenle yeterlidir' },
      { id: 'c', text: 'Tüp içi sıvı O₂ olduğundan basınç düşene kadar süre hesaplanamaz, tartım gerekir' },
      { id: 'd', text: 'Emniyet rezervi 0 bar alınırsa 30 dakika rahatlıkla karşılanır' },
    ],
    correctOptionId: 'a',
    explanation:
      'Boyle yasasına göre kullanılabilir gaz = (150 − 20 bar) × 2 L = 260 L. Toplam akım (12 + 2 = 14 L/dk) olduğundan güvenli kalan süre = 260 / 14 = 18,5 dakika (~18 dk) olur! 30 dakikalık BT transferinde tüp yarı yolda biter. 5 L @ 150 bar tüpte ise (130 × 5) / 14 ≈ 46 dakika güvenli süre sağlanır (+ %25–30 emniyet payı ve yedek BVM).',
    pearl: 'Pnömatik transport ventilatörlerinin sürüş gazı (1–3 L/dk) ve 20 bar rezerv unutulursa 2 L tüp yüksek akımda 15–20 dakikada tükenir!',
  },
];

