import { ComorbidityDefinition } from '../../types/comorbidities';

export const charcotMarieTooth: ComorbidityDefinition = {
  id: 'charcot-marie-tooth',
  name: 'Charcot-Marie-Tooth Hastalığı — CMT / HMSN (Süksinilkolin & N₂O Yasağı, TOF Tuzağı, Volatil Güvenliği & Rejyonal Nüansı)',
  englishName: 'Charcot-Marie-Tooth Disease',
  shortCode: 'Charcot-Marie-Tooth (CMT)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:166',
  aliases: [
    'Charcot-Marie-Tooth',
    'Charcot-Marie-Tooth Disease',
    'Charcot-Marie-Tooth Hastalığı',
    'CMT',
    'CMT1A',
    'CMT1',
    'CMT2',
    'CMT2C',
    'CMTX',
    'HMSN',
    'Herediter Motor ve Duyusal Nöropati',
    'Peroneal Musküler Atrofi',
    'Pes Cavus',
    'ORPHA:166',
  ],
  tags: [
    {
      label: 'Süksinilkolin MUTLAK ✕ (Hiperkalemi!) & N₂O ✕ (B₁₂ Nöropati Progresyonu!) · Volatil Ajanlar MH Açısından Güvenli!',
      tone: 'rose',
    },
    {
      label: 'Değişken Non-Depolarizan NMB Yanıtı & Distal Ulnar TOF Tuzağı (Yüz / Proksimal Kas + Sugammadeks!)',
      tone: 'amber',
    },
    {
      label: 'Frenik Sinir / Diyafram Güçsüzlüğü, Vokal Kord Parezisi (CMT2C!), Uyku Apnesi & Kifoskolyoz Taraması!',
      tone: 'indigo',
    },
    {
      label: 'Rejyonal / Nöroaksiyel Mutlak Yasak Değil (ASRA Double-Crush: USG · Düşük LA · Defisit Kaydı!) · ORPHA:166',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia · Orphanet (ORPHA:166) · ASRA · Stoelting’s 8e',
  summary:
    'Charcot-Marie-Tooth Hastalığı (CMT — Herediter Motor ve Duyusal Nöropati / HMSN · ORPHA:166), 1/2.500 sıklıkla en yaygın kalıtsal periferik nöropati olup demiyelinizan (CMT1, en sık PMP22 duplikasyonlu CMT1A) veya aksonal (CMT2) tipte distal kas atrofisi, pes cavus, düşük ayak ve çorap-eldiven duyu kaybıyla seyreder. Anestezi yönetiminin temeli Süksinilkolin ve N₂O’dan kaçınmak, distal demiyelinizasyon kaynaklı TOF ölçüm yanılgısını ve değişken NMB duyarlılığını yönetmek, gizli diyafram/vokal kord tutulumunu taramak ve rejyonal blokta ASRA “double-crush” ilkelerini uygulamaktır.',
  redFlagBanner: {
    title: 'Charcot-Marie-Tooth Hastalığında (CMT · ORPHA:166) 5 Kritik Anestezi Tuzağı',
    message:
      '1) Süksinilkolin mutlak yasağı: Kronik periferik motor denervasyon nedeniyle ekstrasinaptik AChR up-regülasyonu gelişir; Süksinilkolin ani hiperkalemik kardiyak arrest riski taşır. 2) Azot protoksit (N₂O) ve nörotoksik ilaç yasağı: N₂O metiyonin sentaz/B₁₂ yolağını inhibe ederek periferik nöropatiyi kalıcı biçimde kötüleştirebilir; ayrıca Vinkristin ve yüksek doz Metronidazol/Linezolid’den kaçınılır. 3) Değişken NMB yanıtı ve distal TOF tuzağı: Non-depolarizan NMB’lere hem artmış duyarlılık hem direnç bildirilmiştir; el kasları atrofik ve ulnar sinir demiyelinize olduğu için adductor pollicis TOF’u güvenilmez olabilir — en az etkilenen proksimal/yüz kasından ölçüm ve Sugammadeks ile tam derlenme şarttır. 4) Gizli solunum ve vokal kord tutulumu: Özellikle ağır CMT1A ve CMT2C’de frenik sinir/diyafram güçsüzlüğü, uyku apnesi, kifoskolyoz ve vokal kord abduktor parezisi (ekstübasyon stridoru!) görülebilir; preop ortopne, ses kısıklığı ve SFT taranır. 5) Rejyonal anestezi ve pozisyon koruması: Nöroaksiyel/periferik blok mutlak yasak değildir ancak sinir stimülatörü yüksek akım yanılgısı oluşturabileceğinden USG kılavuzluğu, düşük LA konsantrasyonu (adrenalinsiz) ve preop yazılı defisit belgelemesi şarttır; ayrıca distal nöropatili ekstremiteler bası ve yanığa aşırı duyarlıdır.',
  },
  cockpitHighlights: [
    {
      label: 'Yasaklar & MH Miti',
      value: 'Sch ✕ · N₂O ✕ · Volatil ✓',
      detail: 'Süksinilkolin (hiperkalemi!) ve N₂O (B₁₂ nöropati!) ✕! CMT gerçek bir Malign Hipertermi hastalığı DEĞİLDİR — Sevofluran/Propofol güvenlidir!',
      tone: 'rose',
    },
    {
      label: 'NMB & TOF Tuzağı',
      value: 'Yüz / Proksimal TOF · Sugammadeks',
      detail: 'Distal ulnar demiyelinizasyon ve el atrofisi TOF’u yanıltır! Mümkünse NMB’siz veya düşük doz Rokuronyum + Sugammadeks (TOF ≥ 0,95)!',
      tone: 'amber',
    },
    {
      label: 'Diyafram & Vokal Kord',
      value: 'Frenik · Stridor · Uyku Apnesi',
      detail: 'Ortopne, FVC < %50, kifoskolyoz ve CMT2C’de ses kısıklığı/vokal kord parezisi! İnterskalen bloktan (frenik felç!) kaçın!',
      tone: 'indigo',
    },
    {
      label: 'Rejyonal & Pozisyon',
      value: 'USG · Düşük LA · Bası Koruması',
      detail: 'ASRA: Rejyonal mutlak ✕ değil (sinir stimülatörü güvenilmez → USG, adrenalinsiz düşük LA, yazılı defisit kaydı!). Pes cavus/ulnar yastıklama!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Demiyelinizan (CMT1) vs Aksonal (CMT2) Patoloji & NMB/TOF Etkisi: Vakaların ~%70’ini oluşturan CMT1 (en sık PMP22 duplikasyonu = CMT1A) periferik sinir miyelin kılıfını yıkıp sinir iletim hızını belirgin yavaşlatırken, CMT2 primer aksonal dejenerasyon yapar. Her iki tipte uzun sinirler (bacak, ön kol/el) öncelikle denerve olur → ekstrasinaptik AChR artışı (Süksinilkolin hiperkalemisi!), non-depolarizan NMB’lere öngörülemez yanıt (hem aşırı duyarlılık hem direnç!) ve distal ulnar sinirden ölçülen TOF yanıtında ciddi yalancı okumalar gelişir.',
    'Malign Hipertermi Miti (OrphanAnesthesia Netliği): Tarihsel birkaç tartışmalı olguya karşın güncel genetik ve klinik veriler CMT’nin RYR1/CACNA1S Malign Hipertermi duyarlılığı taşımadığını kanıtlamıştır; Sevofluran/Desfluran ve Propofol TIVA güvenle kullanılabilir. Buna karşılık Azot Protoksit (N₂O) B₁₂/metiyonin sentazı inaktive ederek nöropati alevlenmesine yol açabildiğinden kaçınılır.',
    'Solunum Sistemi, Frenik Sinir & Vokal Kord Tutulumu: CMT’nin yalnızca ekstremiteleri tuttuğu algısı yanlıştır. İleri CMT1A, CMT2C (TRPV4 mutasyonu) ve CMT4 olgularında frenik sinir nöropatisi (supin ortopne ve diyafram elevasyonu!), interkostal kas zayıflığı, kifoskolyoz, obstrüktif/santral uyku apnesi ve bilateral vokal kord parezisi (ekstübasyon sonrası stridor!) ortaya çıkabilir.',
    'Otonomik & Kardiyak/Ortopedik Eşlikçiler: Bazı alt tiplerde hafif ortostatik hipotansiyon, terleme/termoregülasyon bozukluğu (soğuk distal ekstremiteler!), nadiren ileti blokları/SVT ve sık ortopedik cerrahi gerektiren pes cavus, çekiç parmak, ayak bileği instabilitesi ve kalça displazisi bulunur.',
  ],
  severityClassification: {
    title: 'Charcot-Marie-Tooth (CMT) Alt Tipleri ve Perioperatif Risk Triyajı',
    rows: [
      {
        stage: 'Hafif–Orta Distal CMT (Tipik CMT1A / CMT2 / CMTX — Solunum Korunmuş)',
        criteria:
          'Pes cavus, düşük ayak, distal kas atrofisi ve çorap-eldiven duyu kaybı; ortopne, ses kısıklığı, uyku apnesi veya skolyoz yok.',
        anestheticImplication:
          'Süksinilkolin ✕, N₂O ✕; Sevofluran veya TIVA güvenli; mümkünse NMB’siz veya düşük doz Rokuronyum + proksimal/yüz TOF + Sugammadeks; özenli bası/ısı koruması!',
      },
      {
        stage: 'Ağır İlerleyici / Kifoskolyotik / Erken Başlangıçlı CMT (CMT1B · CMT3 · CMT4)',
        criteria:
          'Proksimal kas güçsüzlüğü, tekerlekli sandalye bağımlılığı, kifoskolyoz, FVC < %50–60, supin ortopne (diyafram güçsüzlüğü) veya uyku apnesi.',
        anestheticImplication:
          'YÜKSEK POST-OP SOLUNUM YETMEZLİĞİ RİSKİ! Preop SFT (oturur + supin FVC!) + bazal AKG, interskalen blok ✕, opioid-sparing analjezi, ev BiPAP/CPAP hazır ve post-op HDU/YBÜ!',
      },
      {
        stage: 'Kraniyal / Laringeal Tutulumlu CMT (Özellikle CMT2C — TRPV4)',
        criteria:
          'Ses kısıklığı, stridor, yutma güçlüğü, vokal kord parezisi, diyafram paralizisi ve sensörinöral işitme kaybı.',
        anestheticImplication:
          'Preop KBB fleksibl laringoskopi + SFT; ekstübasyon sonrası ani laringeal stridor ve aspirasyon koruması (küçük ETT, tam uyanık ekstübasyon, NIV/reentübasyon hazır)!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Süksinilkolin MUTLAK ✕ & N₂O ✕ — Ancak Volatil Anestezikler MH Açısından Güvenlidir!',
      content:
        'Kronik periferik motor denervasyon nedeniyle Süksinilkolin hayatı tehdit eden hiperkalemi riskiyle kesinlikle kullanılmaz. Azot protoksit (N₂O) B₁₂/metiyonin sentaz inhibisyonuyla altta yatan nöropatiyi kötüleştirebileceğinden dışlanır. CMT bir Malign Hipertermi hastalığı değildir; Sevofluran, Desfluran veya Propofol/Remifentanil TIVA güvenle seçilir.',
    },
    {
      number: 2,
      title: 'Değişken NMB Duyarlılığı & Distal Ulnar TOF Yanılgısı (Sugammadeks Altın Standart!)',
      content:
        'CMT’de non-depolarizan NMB’lere hem uzamış aşırı duyarlılık hem direnç bildirilmiştir; üstelik demiyelinize ulnar sinir ve atrofik el kasları nedeniyle adductor pollicis’ten ölçülen TOF güvenilmez olabilir. Mümkünse NMB’siz teknik (LMA / TIVA) tercih edilir; NMB şartsa düşük doz Rokuronyum titre edilir, TOF en az etkilenen proksimal/fasiyal kastan (corrugator supercilii) izlenir ve Sugammadeks ile tam derlenme sağlanır.',
    },
    {
      number: 3,
      title: 'Gizli Frenik Sinir / Diyafram Güçsüzlüğü, Uyku Apnesi & Vokal Kord Taraması',
      content:
        'Özellikle ileri CMT1A ve CMT2C hastalarında supin pozisyonda artan nefes darlığı (ortopne), horlama/uyku apnesi, ses kısıklığı veya zayıf öksürük mutlaka sorgulanır. Şüphede oturur ve supin SFT (supin FVC’de > %20 düşüş = diyafram güçsüzlüğü!), bazal AKG ve ses değişikliğinde KBB laringoskopi yapılır; diyafram tutulumu olan veya sınırda SFT’li hastada frenik siniri bloke eden interskalen/supraklaviküler blok yapılmaz!',
    },
    {
      number: 4,
      title: 'Rejyonal & Nöroaksiyel Anestezi — ASRA “Double-Crush” İlkeleri (Sinir Stimülatörü ✕, USG ✓!)',
      content:
        'Ortopedik ayak/bilek cerrahisine sık giren CMT hastalarında nöroaksiyel ve periferik sinir blokları mutlak kontrendike değildir; geniş olgu serilerinde kalıcı nörolojik kötüleşme görülmemiştir. Ancak 4 kural şarttır: (1) mevcut tüm motor/duyu defisitlerin preop yazılı belgelenmesi ve hastayla paylaşılması, (2) demiyelinize sinirde periferik sinir stimülatörü yüksek akım gerektirip intranöral enjeksiyona yol açabileceğinden yalnızca USG kılavuzluğu, (3) düşük konsantrasyonlu ve adrenalinsiz lokal anestezik, (4) yüksek enjeksiyon basıncından kaçınma.',
    },
    {
      number: 5,
      title: 'Bası Nöropatisi, Termal Yanık & Normotermi Koruması',
      content:
        'CMT hastalarının distal sinirleri mekanik kompresyona (bası felci!) ve duyu kaybı nedeniyle termal yanığa aşırı hassastır; ayrıca termoregülasyon bozukluğu hipotermiyi kolaylaştırır. Pes cavus/ayak bileği deformiteleri, fibula başı (peroneal sinir!) ve dirsek (ulnar sinir!) kalın jel pedlerle korunur; turnike süresi mümkün olduğunca kısa ve düşük basınçlı tutulur; ısıtıcı battaniye cilt temas kontrolüyle (36,5–37,0 °C) kullanılır.',
    },
    {
      number: 6,
      title: 'Nörotoksik İlaç Farkındalığı (CMT Derneği Yasaklı İlaç Listesi)',
      content:
        'Perioperatif dönemde nöropatiyi alevlendirebilen ilaçlardan (N₂O, uzun süreli yüksek doz Metronidazol, Linezolid, Aminoglikozitler, yüksek doz Piridoksin ve onkolojide Vinkristin/Platinler) mümkün olduğunca kaçınılır; antibiyotik profilaksisinde Sefazolin güvenle kullanılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Nöromusküler Derlenme (Distal TOF Tuzağı!)',
      direction: 'stable',
      target: 'Mümkünse NMB’siz veya Proksimal / Yüz Kası TOF ≥ 0,95 (Sugammadeks!) + Klinik Güç',
      rationale: 'Distal ulnar demiyelinizasyon yalancı TOF vererek ekstübasyon sonrası rezidüel kürarizasyona ve solunum yetmezliğine yol açabilir.',
    },
    {
      parameter: 'Solunum & Gaz Değişimi (Frenik Sinir / Kifoskolyoz / Uyku Apnesi)',
      direction: 'stable',
      target: 'SpO₂ ≥ %95 · PaCO₂ Bazalde · Opioid-Sparing Analjezi · Ev CPAP/BiPAP Hazır',
      rationale: 'Gizli diyafram güçsüzlüğü ve uyku apnesi olan hastalarda standart opioid dozları postoperatif hiperkapnik arrest yapabilir.',
    },
    {
      parameter: 'Çekirdek Isı & Hemodinami (Otonomik / Distal Soğuma)',
      direction: 'stable',
      target: '36,5–37,0 °C (Yanık Korumalı Aktif Isıtma) · Övolemi & Yavaş Pozisyonlama',
      rationale: 'Hipotermi NMB etkisini ve nöropatik güçsüzlüğü uzatır; hafif otonomik labilitesi olan olgularda övolemi stabilite sağlar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (Tüm CMT Hastalarında!)',
        detail: 'Kronik periferik motor denervasyona bağlı ekstrasinaptik AChR up-regülasyonuyla ani hiperkalemik kardiyak arrest riski taşır.',
        alternative: 'NMB’siz teknik veya düşük doz Rokuronyum + Sugammadeks',
      },
      {
        agent: 'Azot Protoksit (N₂O) & Nörotoksik Ajanlar (Vinkristin, Uzun Süreli Yüksek Doz Metronidazol/Linezolid)',
        detail: 'N₂O B₁₂/metiyonin sentazı inaktive ederek miyelin onarımını bozar ve nöropati progresyonunu hızlandırabilir.',
        alternative: 'O₂/Hava karışımı ile Sevofluran/Desfluran veya Propofol/Remifentanil TIVA; profilakside Sefazolin',
      },
      {
        agent: 'Yalnızca Periferik Sinir Stimülatörüyle Blok & Adrenalinli Yüksek Konsantrasyonlu Lokal Anestezik',
        detail: 'Demiyelinize sinirde uyarı eşiği aşırı yükseldiği için sinir stimülatörü intranöral enjeksiyon riskini artırır; adrenalin nöral kan akımını azaltarak double-crush hasarı kolaylaştırır.',
        alternative: 'Yalnızca USG kılavuzluğunda, düşük konsantrasyonlu adrenalinsiz Ropivakain/Bupivakain + enjeksiyon basıncı takibi',
      },
      {
        agent: 'İnterskalen / Supraklaviküler Blok (Frenik Sinir / Diyafram Tutulumu veya FVC < %60 Olan CMT’de!)',
        detail: 'İpsilateral frenik sinir felci sınırda solunum rezervini akut solunum yetmezliğine sokar.',
        alternative: 'Frenik koruyucu aksiller/distal USG blok veya kısa etkili genel anestezi',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Rokuronyum / Vekuronyum / Sisatrakuryum)',
        detail: 'Bazı CMT hastalarında aşırı duyarlılık ve uzamış blok, bazılarında ise direnç görülür; distal el TOF’u yanıltıcıdır.',
        alternative: 'Düşük başlangıç dozuyla titre Rokuronyum + sağlam proksimal/yüz kasından TOF + Sugammadeks',
      },
      {
        agent: 'Yüksek Doz Uzun Etkili Opioidler & Benzodiazepinler (Solunum / Uyku Apnesi Olanlarda)',
        detail: 'Diyafram güçsüzlüğü ve uyku apnesi zemininde postoperatif hipoventilasyon ve sessiz hiperkapni yapar.',
        alternative: 'Opioid-sparing multimodal analjezi (Parasetamol + NSAİİ + düşük konsantrasyonlu USG blok/infiltrasyon + kısa etkili Remifentanil)',
      },
      {
        agent: 'Uzamış Pnömatik Turnike & Aşırı Basınç (Ortopedik Ayak/El Cerrahisinde)',
        detail: 'Demiyelinize sinirler iskemik ve mekanik kompresyon hasarına sağlıklı sinirlerden çok daha duyarlıdır.',
        alternative: 'Mümkün olan en düşük etkin turnike basıncı ve kısa süre + ek pedleme',
      },
    ],
    preferred: [
      {
        agent: 'Sevofluran / Desfluran (O₂/Hava) veya Propofol + Remifentanil TIVA (NMB’siz veya Düşük Doz Rokuronyum + Sugammadeks)',
        detail: 'CMT’de MH riski olmadan güvenli, hızlı derlenen ve solunum rezervi koruyan anestezi sunar.',
      },
      {
        agent: 'USG Kılavuzlu Düşük Konsantrasyonlu Adrenalinsiz Periferik Blok / Titre Nöroaksiyel Anestezi',
        detail: 'Bazal defisitler yazılı belgelendikten sonra ayak/bilek cerrahisinde ve obstetrikte mükemmel opioid-sparing analjezi sağlar.',
      },
      {
        agent: 'Parasetamol + NSAİİ + Gabapentinoid Devamı (Multimodal Analjezi)',
        detail: 'Nöropatik ağrıyı baskılar ve solunum depresyonu riskini en aza indirir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Nöropatik Ağrı İlaçları (Gabapentin, Pregabalin, Duloksetin, Amitriptilin)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM (SEDASYON / OPİOİD ADİTİF ETKİSİNE DİKKAT!)',
        timing: 'Ameliyat sabahı devam edilir; post-op opioid dozları gabapentinoid sedasyonu göz önüne alınarak azaltılır',
        rationale: 'Rebound nöropatik ağrı ve yoksunluğu önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Araştırılmamış Supin Ortopne, FVC < %50, Bazal Hiperkapni (PaCO₂ > 45 mmHg), Yeni Ses Kısıklığı/Stridor veya Tedavisiz Ağır Uyku Apnesi',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Göğüs / Uyku / KBB (Vokal Kord) Değerlendirmesi & Post-Op HDU/YBÜ Planı',
      detail: 'Gizli diyafram paralizisi ve vokal kord parezisi CMT’de postoperatif solunum yetmezliğinin başlıca nedenleridir.',
    },
    {
      condition: 'Stabil CMT (Solunum ve Ses Normal veya SFT/AKG Güncel, Bazal Nörolojik Defisitler Yazılı Kayıtlı, Sch & N₂O Dışlanmış)',
      decision: 'proceed',
      decisionLabel: 'Sch & N₂O Yasağı, Proksimal/Yüz TOF + Sugammadeks ve Bası Korumasıyla Devam',
      detail: 'OrphanAnesthesia CMT kılavuzu doğrultusunda güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'CMT alt tipi (CMT1/CMT2/CMT2C), mevcut motor güçsüzlük ve duyu kaybının dağılımı (medikolegal yazılı belgeleme!), ortopne/efor dispnesi, horlama/uyku apnesi, ev CPAP/BiPAP, ses kısıklığı/disfaji, kifoskolyoz, pes cavus/eklem kontraktürleri ve ortostatik yakınmalar kaydedilir.',
      ],
      diagnosticsAndLabs: [
        '12-derivasyon EKG (ileti bloğu/aritmi taraması) ve elektrolitler. Proksimal güçsüzlük, ortopne, kifoskolyoz veya majör cerrahide oturur + supin SFT (diyafram güçsüzlüğü!), bazal AKG ve akciğer grafisi; ses kısıklığında KBB fleksibl laringoskopi.',
      ],
      optimizationAndConsults: [
        'Rejyonal blok planlanıyorsa bazal defisitler ve “double-crush” bilgilendirmesi yazılı onama eklenir; ev CPAP/BiPAP cihazı ameliyat günü PACU’da hazır edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezide O₂/Hava ile Sevofluran veya Propofol + Remifentanil TIVA (N₂O ✕!, Sch ✕!); mümkünse NMB’siz (LMA) veya düşük doz Rokuronyum + Sugammadeks. Ayak/bilek ve obstetrik girişimlerde USG kılavuzlu düşük konsantrasyonlu adrenalinsiz rejyonal/nöroaksiyel teknik güvenle seçilebilir.',
      ],
      monitoringAndAccess: [
        'Standart 5-derivasyon EKG, NIBP, SpO₂, EtCO₂, çekirdek ısı probu (36,5–37,0 °C) ve NMB kullanılıyorsa en az etkilenen proksimal/yüz kasından (corrugator supercilii — atrofik ulnar/el değil!) kantitatif TOF.',
      ],
      airwayManagement: [
        'Süksinilkolin MUTLAK ✕! CMT2C veya ses kısıklığı öyküsünde vokal kord parezisi farkındalığıyla küçük/nazik tüp ve tam uyanık ekstübasyon.',
      ],
      inductionAndMaintenance: [
        'Volatil veya TIVA ile dengeli idame; N₂O kesinlikle açılmaz; opioid-sparing multimodal analjezi ve standart POBK profilaksisi uygulanır.',
      ],
      ventilationFluidPosition: [
        'Kifoskolyoz/diyafram güçsüzlüğünde akciğer koruyucu ventilasyon; fibula başı (peroneal), kubital tünel (ulnar), pes cavus/topuk ve bası noktalarında kalın jel yastıklama; yanık korumalı aktif ısıtma ve kısa süreli düşük basınçlı turnike.',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 + normotermi + güçlü öksürük/tidal hacim doğrulanarak baş 30–45° yukarıda (solunum tutulumu varsa ev BiPAP hazır!) ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Hafif distal CMT hastaları standart PACU sonrası servise çıkabilir; diyafram güçsüzlüğü, FVC < %50, uyku apnesi, vokal kord parezisi veya uzamış NMB gelişen hastalar HDU/YBÜ’de sürekli SpO₂/kapnografi altında izlenir.',
      ],
      analgesiaStrategy: [
        'Multimodal opioid-sparing analjezi (Parasetamol + NSAİİ + düşük konsantrasyonlu USG blok/infiltrasyon + kronik gabapentinoid devamı).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif nörolojik muayene (özellikle rejyonal blok veya turnike sonrası) preoperatif kayıtla karşılaştırılarak belgelenir; nörotoksik antibiyotiklerden (uzun süreli yüksek doz Metronidazol/Linezolid) kaçınılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'cmt-mh-myth-and-tof-pitfall',
      title: 'CMT’de En Sık İki Anestezi Yanılgısı: Malign Hipertermi Miti & Ulnar TOF Hatası',
      badge: 'MH Miti & TOF Tuzağı',
      tone: 'indigo',
      items: [
        'Malign Hipertermi (MH) Miti: CMT, kas hücresi kalsiyum kanalı (RYR1) hastalığı değil, periferik sinir miyelin/akson hastalığıdır. OrphanAnesthesia ve geniş klinik seriler Sevofluran/Desfluran dahil volatil ajanların CMT’de MH tetiklemediğini doğrulamıştır; kaçınılması gereken gerçek tetikleyiciler Süksinilkolin (hiperkalemi!) ve N₂O’dur (B₁₂ nöropatisi!).',
        'Distal Ulnar TOF Hatası & Sinir Stimülatörü Riski: CMT1A’da distal ulnar sinir iletim hızı ciddi biçimde düşmüş ve el kasları atrofiye uğramış olduğundan, adductor pollicis’te TOF yanıtı ya hiç alınamaz ya da yanıltıcı okunur. NMB izlemi en az etkilenen proksimal/yüz kasından yapılmalı, geri dönüşte Sugammadeks seçilmeli ve rejyonal blokta sinir stimülatörü yerine mutlaka ultrasonografi kullanılmalıdır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'CMT’de Postoperatif Solunum Yetmezliği, Uzamış NMB Bloğu veya Vokal Kord Stridoru Kurtarma',
    subtitle: 'PACU’da Zayıf Solunum, Hiperkapni veya Ekstübasyon Stridorunda İlk 60 Saniye',
    triggers: [
      'Distal TOF yanılgısına bağlı tanınmamış rezidüel nöromusküler blok',
      'Gizli frenik sinir/diyafram güçsüzlüğü + opioid/sedatif fazlalığı',
      'CMT2C / kraniyal tutulumda ekstübasyon sonrası vokal kord abduktor stridoru',
    ],
    recognition: [
      'Yüzeyel solunum, paradoks abdominal hareket (diyafram güçsüzlüğü!), yükselen PaCO₂, somnolans, düşen SpO₂ veya yüksek perdeli inspiratuvar stridor.',
    ],
    immediateSteps: [
      '1. İLK 60 SANİYE — POZİSYON, OKSİJEN & REVERSAL: Başı 45° yükselt (supin pozisyon diyafram yükünü artırır!), %100 O₂ ver. Rokuronyum kullanıldıysa ek tam doz IV Sugammadeks (2–4 mg/kg) uygula; opioid birikimi varsa düşük titre IV Nalokson (40 µg aralıklarla!) ver ve çekirdek ısıyı doğrula.',
      '2. ERKEN NIV / BiPAP & STRİDOR YÖNETİMİ: Hiperkapnik yorgunluk veya hafif-orta stridorda derhal CPAP/BiPAP başlat ve AKG gör. İlerleyici asidoz (pH < 7,25), ağır obstrüksiyon veya yorgunluk varsa gecikmeden Süksinilkolinsiz reentübasyon ve YBÜ ventilasyonu uygula.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Hava Yolu Kriz & Solunum Kurtarma Protokolünü Aç',
  },
  quickChecklist: [
    'CMT alt tipi, bazal motor/duyu defisitleri (yazılı!), supin ortopne, uyku apnesi ve ses kısıklığı sorgulandı',
    'Süksinilkolin (hiperkalemi!) ve N₂O (B₁₂ nöropatisi!) dışlandı; volatil veya TIVA planlandı',
    'NMB’siz teknik veya düşük doz Rokuronyum + en az etkilenen proksimal/yüz kası TOF + Sugammadeks hazırlandı',
    'Rejyonal blok varsa yalnızca USG kılavuzluğu, düşük konsantrasyonlu adrenalinsiz LA ve (FVC < %60’ta) interskalen blok yasağı uygulandı',
    'Fibula başı, ulnar oluk ve pes cavus bası yastıklaması, yanık korumalı normotermi (36,5–37,0 °C) ve kısa turnike sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Guillain-Barré Sendromu — GBS (Periferik Demiyelinizasyon & Süksinilkolin Yasağı)',
      href: '#arac=comorbidities&sub=guillain-barre-syndrome',
      badge: 'Nöroloji',
    },
    {
      label: 'Post-Polio Sendromu — PPS (ORPHA:2942 · NMB Duyarlılığı & Double-Crush Rejyonal)',
      href: '#arac=comorbidities&sub=post-polio-syndrome',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Fasiyoskapulohumeral Distrofi — FSHD (ORPHA:269 · MH Miti & Sağlam Kas TOF)',
      href: '#arac=comorbidities&sub=facioscapulohumeral-dystrophy',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Kifoskolyoz (Restriktif SFT & Post-Op Solunum Rezervi)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Solunum',
    },
    {
      label: 'Rokuronyum Protokolü (Süksinilkolinsiz Kontrollü NMB)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Distal TOF Tuzağına Karşı Tam Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (Opioid-Sparing Multimodal Analjezi)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia — Anaesthesia Recommendations for Patients Suffering from Charcot-Marie-Tooth Disease (ORPHA:166; DGAI).',
      type: 'orphan',
      note: 'Süksinilkolin ve N₂O yasakları, volatil ajanların MH açısından güvenliği, proksimal/yüz TOF izlemi, Sugammadeks, frenik/vokal kord taraması ve USG rejyonal blok ilkeleri.',
    },
    {
      citation:
        'Antognini JF. Anaesthesia for Charcot-Marie-Tooth Disease: A Review of 86 Cases. Can J Anaesth. 1992;39(4):398–400 & Neal JM et al. Second ASRA Practice Advisory on Neurologic Complications Associated With Regional Anesthesia. Reg Anesth Pain Med. 2015;40(5):401–430.',
      type: 'guideline',
      note: 'Geniş CMT anestezi serisinde volatil güvenliği ve önceden var olan periferik nöropatide ASRA double-crush rejyonal anestezi önerileri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Hereditary Motor and Sensory Neuropathies (Charcot-Marie-Tooth Disease).',
      type: 'textbook',
      note: 'CMT1/CMT2 patofizyolojisi, nörotoksik ilaç kaçınması, diyafram/kifoskolyoz solunum değerlendirmesi ve pozisyonlama koruması.',
    },
  ],
};
