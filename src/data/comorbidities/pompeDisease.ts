import { ComorbidityDefinition } from '../../types/comorbidities';

export const pompeDisease: ComorbidityDefinition = {
  id: 'pompe-disease',
  name: 'Pompe Hastalığı — GSD Tip II (ORPHA:365 · İnfantil HKM / LVOTO · Kısa PR / WPW · Makroglossi · Diyafram Yetmezliği)',
  englishName: 'Pompe Disease (Glycogen Storage Disease Type II)',
  shortCode: 'Pompe (GSD Tip II)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler', 'solunum', 'endokrin_metabolik'],
  isOrphan: true,
  orphaCode: 'ORPHA:365',
  aliases: [
    'Pompe Disease',
    'Pompe Hastalığı',
    'GSD Type II',
    'GSD 2',
    'Glikojen Depo Hastalığı Tip 2',
    'Asit Maltaz Eksikliği',
    'Acid Alpha-Glucosidase Deficiency',
    'GAA Eksikliği',
    'ORPHA:365',
    'IOPD',
    'LOPD',
    'Alglukozidaz Alfa',
    'Avalglukozidaz Alfa',
  ],
  tags: [
    {
      label: 'İnfantil Pompe (IOPD): Masif HKM/LVOTO & Kısa PR/WPW → İndüksiyonda Yüksek Arrest Riski (Propofol/Yüksek Sevo ✕!)',
      tone: 'rose',
    },
    {
      label: 'IOPD Hemodinami: Ketamin / Etomidat + SVR Koru (Fenilefrin/NA) + Önyük + Defibrilatör Pedleri Önceden Yapışık!',
      tone: 'amber',
    },
    {
      label: 'Geç Başlangıçlı (LOPD): Ağır Diyafram Yetmezliği (Supin FVC ↓) + Baziler Anevrizma → Rejyonal / Ev NIV’ine Ekstübasyon!',
      tone: 'indigo',
    },
    {
      label: 'Süksinilkolin MUTLAK ✕ (Hiperkalemi!) · Makroglossi (VL!) · NMB’den Kaçın / Azaltılmış Rokuronyum + Sugammadeks',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia (DGAI · ORPHA:365) · Ing et al. Pediatric Anesthesia · Stoelting’s 8e',
  summary:
    'Pompe hastalığı (GSD Tip II · asit α-glukozidaz [GAA] lizozomal depo hastalığı), hipoglisemi yapmaz; bunun yerine infantil formda (IOPD) anestezi indüksiyonunda çok yüksek kardiyak arrest riski taşıyan masif hipertrofik kardiyomiyopati (LVOTO), kısa PR/WPW aritmileri ve makroglossiye, geç başlangıçlı formda (LOPD) ise ağır diyafram/solunum kası yetmezliği ve intrakraniyal arter anevrizmalarına yol açar. Güvenli anestezi yönetimi; IOPD’de SVR/önyük/sinüs ritmini koruyan Ketamin/Etomidat merkezli kardiyak indüksiyona, Süksinilkolin yasağına ve LOPD’de rejyonal/opioid-sparing teknikle doğrudan ev NIV’ine ekstübasyona dayanır.',
  redFlagBanner: {
    title: 'Pompe Hastalığında (GSD Tip II) 5 Hayati Anestezi Tuzağı',
    message:
      '1) İnfantil Pompe’de (IOPD) indüksiyon kardiyak arresti: Masif biventriküler hipertrofik kardiyomiyopati ve dinamik LVOTO zemininde Propofol veya yüksek konsantrasyonlu Sevofluranın yarattığı SVR düşüşü, taşikardi ve miyokard depresyonu koroner perfüzyonu anında çökertip dirençli VF/arrest tetikler; indüksiyonda Ketamin (veya Etomidat) + düşük doz opioid, erken α-agonist (Fenilefrin/Noradrenalin), yeterli önyük ve önceden yapıştırılmış defibrilatör pedleri zorunludur. 2) İletim bozuklukları ve malign aritmiler (kısa PR / WPW / dev QRS): Miyokard içi glikojen birikimi aksesuar yol benzeri kısa PR (< 0,09 sn bebekte) ve ani SVT/VT/VF riskini artırır; inotrop/vazodilatörler ve taşikardi kesinlikle önlenir. 3) Süksinilkolin yasağı ve non-depolarizan NMB aşırı duyarlılığı: İlerleyici iskelet kası miyopatisi nedeniyle Süksinilkolin ölümcül hiperkalemi ve rabdomiyoliz yapabilir (MUTLAK yasak!); non-depolarizan NMB’lerden mümkünse kaçınılır, zorunluysa düşük doz Rokuronyum + kantitatif TOF ≥ 0,95 + Sugammadeks kullanılır. 4) Makroglossi ve ağır diyafram/solunum kası yetmezliği: Dil içi glikojen birikimi (makroglossi) zor maske ve zor entübasyon oluşturur (1. basamak VL!). Geç başlangıçlı Pompe’de (LOPD) diyafram güçsüzlüğü nedeniyle sırtüstü yatınca vital kapasite > %20–30 düşer → mümkünse rejyonal anestezi, genel anestezide yarı oturur pozisyon, opioid-sparing rejim ve doğrudan ev BiPAP/NIV cihazına ekstübasyon şarttır. 5) LOPD’de intrakraniyal arter dolikoektazisi/anevrizması ve ERT zamanlaması: Erişkin/geç başlangıçlı Pompe’de baziler/serebral arter anevrizmaları kanamaya yatkındır (ani hipertansiyon piklerinden kaçın!); elektif cerrahi mümkünse Enzim Replasman Tedavisi (ERT — Alglukozidaz/Avalglukozidaz alfa) infüzyon gününden ayrı planlanır.',
  },
  cockpitHighlights: [
    {
      label: 'IOPD Kardiyak Kriz',
      value: 'HKM / LVOTO · Ketamin + SVR ↑',
      detail: 'Propofol & yüksek Sevofluran ✕ (SVR ↓ = VF/Arrest!) · Önyük + Fenilefrin/NA + Sinüs Ritmi + Defibrilatör Pedleri!',
      tone: 'rose',
    },
    {
      label: 'Kas & Hava Yolu',
      value: 'Süksinilkolin ✕ · Makroglossi (VL)',
      detail: 'Süksinilkolin hiperkalemi yapar! NMB’siz veya düşük doz Rokuronyum + TOF ≥ 0,95 + Sugammadeks!',
      tone: 'amber',
    },
    {
      label: 'LOPD Solunum & Beyin',
      value: 'Diyafram ↓ (Supin) · Ev NIV · Anevrizma',
      detail: 'Oturur pozisyon · Rejyonal tercih · Opioid-sparing · Doğrudan BiPAP/NIV’e ekstübe et · HT piklerinden kaçın!',
      tone: 'indigo',
    },
    {
      label: 'ERT & Hipoglisemi Farkı',
      value: 'GAA Lizozomal (Hipoglisemi Yok!)',
      detail: 'GSD I’in aksine hepatik hipoglisemi yapmaz; ERT devam edilir (infüzyon alerjisi öyküsünü sorgula!).',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Lizozomal Asit α-Glukozidaz (GAA) Eksikliği (GSD I’den Temel Fark!): Pompe hastalığında kusur sitozolik glikojenolizde değil, lizozom içindeki GAA enzimindedir; bu yüzden karaciğer glukoz üretimi tamamen normaldir ve açlık hipoglisemisi görülmez. Bunun yerine kalp kası, iskelet kası, diyafram, dil ve damar düz kas hücrelerinin lizozomlarında glikojen birikerek mekanik yıkım ve kas kaybı oluşturur.',
    'İnfantil Başlangıçlı Pompe (IOPD — < 1 Yaş): Enzim aktivitesi < %1’dir. Masif biventriküler hipertrofik kardiyomiyopati (LV duvar kalınlığı aşırı artmış, ventrikül kavitesi dar, dinamik LVOTO ve yüksek diyastolik dolum basıncı!), klasik EKG bulguları (kısa PR aralığı, dev QRS voltajları, WPW/preeksitasyon, SVT/VF eğilimi), makroglossi, ağır jeneralize hipotoni (“floppy infant”) ve hepatomegali vardır. ERT (Alglukozidaz alfa) sağkalımı ve KMP’yi dramatik iyileştirmiş olsa da rezidüel HKM/aritmi ve anestezi riski sürer.',
    'Geç Başlangıçlı Pompe (LOPD — Çocuk / Erişkin): Kısmi GAA aktivitesi (%1–40) sayesinde kalp genellikle korunur, ancak proksimal limb-girdle miyopati ve orantısız ağır diyafram/solunum kası yetmezliği baskındır (oturur vs supin FVC farkı > %20–30!). Ayrıca damar duvarı düz kasında glikojen birikimi nedeniyle intrakraniyal arter (özellikle baziler arter) dolikoektazi ve anevrizmaları ile subaraknoid/intraserebral kanama riski artmıştır.',
  ],
  severityClassification: {
    title: 'Pompe Hastalığı (GSD Tip II) Fenotip & Anestezi Risk Evrelemesi',
    rows: [
      {
        stage: 'İnfantil Başlangıçlı Pompe — IOPD (Aktif HKM / LVOTO · Kısa PR / WPW)',
        criteria:
          'TTE’de ağır LV/biventriküler hipertrofi (LVMI yüksek), dinamik LVOTO veya bozulmuş diyastolik/sistolik fonksiyon, dev QRS/kısa PR, makroglossi.',
        anestheticImplication:
          'EN YÜKSEK KARDİYAK ARREST RİSKİ! Yalnızca deneyimli pediatrik kardiyak anestezi merkezinde; önceden yapışık defibrilatör pedleri, Ketamin/Etomidat + Fenilefrin/NA (Propofol/yüksek Sevofluran ✕!), 1. basamak VL ve post-op pediatrik YBÜ şarttır.',
      },
      {
        stage: 'ERT ile Kardiyak Remisyondaki IOPD / Çocukluk Çağı Pompe',
        criteria:
          'Düzenli ERT sonrası gerilemiş HKM ancak rezidüel kas güçsüzlüğü, makroglossi, nazal/bulber disfonksiyon veya hafif iletim kusuru.',
        anestheticImplication:
          'ORTA–YÜKSEK RİSK! Güncel TTE ve EKG zorunludur; Süksinilkolin ✕, makroglossi/hava yolu hazırlığı, NMB’den kaçınma/Sugammadeks ve post-op solunum/aritmi izlemi sürdürülür.',
      },
      {
        stage: 'Geç Başlangıçlı Pompe — LOPD (Erişkin / Adölesan · Diyafram Yetmezliği & Ev NIV)',
        criteria:
          'Supin ortopne (supin FVC düşüşü > %20–30), nokturnal hiperkapni/ev BiPAP kullanımı, proksimal miyopati, skolyoz, olası baziler arter anevrizması.',
        anestheticImplication:
          'YÜKSEK SOLUNUM RİSKİ! Mümkünse USG rejyonal/lokal anestezi (oturur/yarı oturur!); genel anestezi şartsa opioid-sparing rejim, Süksinilkolin ✕, HT piklerinden kaçınma (anevrizma!) ve doğrudan ev BiPAP/NIV’ine ekstübasyon!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'IOPD’de HKM / LVOTO Hemodinamisi: SVR’yi, Önyükü ve Sinüs Ritmini Koru (Propofol & Yüksek Sevo ✕!)',
      content:
        'Ağır hipertrofik kardiyomiyopatili infantil Pompe hastasında Propofol veya yüksek konsantrasyonlu Sevofluranın yarattığı sistemik vazodilatasyon ve taşikardi, sol ventrikül çıkış yolu obstrüksiyonunu (LVOTO) ve subendokardiyal iskemiyi anında tetikleyerek resüsitasyona dirençli VF/arrest yapar! İndüksiyonda Ketamin (1–2 mg/kg IV, veya Etomidat) + Fentanil + erken Fenilefrin/Noradrenalin (SVR desteği!) + yeterli önyük seçilir; indüksiyon öncesi mutlaka defibrilatör pedleri yapıştırılır.',
    },
    {
      number: 2,
      title: 'Süksinilkolin MUTLAK ✕ — Non-Depolarizan NMB’den Kaçın veya Azaltılmış Rokuronyum + Sugammadeks!',
      content:
        'Yaygın miyopati ve denervasyon benzeri reseptör değişiklikleri nedeniyle Süksinilkolin ölümcül hiperkalemi ve rabdomiyoliz yapabilir (KESİN YASAK!). Mümkünse NMB kullanmadan (Remifentanil/topikal lidokain/rejyonal) yönetilir; NMB zorunluysa düşük doz Rokuronyum + kantitatif TOF ≥ 0,95 + Sugammadeks ile tam geri döndürme doğrulanır.',
    },
    {
      number: 3,
      title: 'Makroglossi (Zor Hava Yolu!) & LOPD Diyafram Yetmezliği (Rejyonal · Yarı Oturur · Ev NIV’ine Ekstübasyon)',
      content:
        'Makroglossi, zayıf faringeal kaslar ve küçük ağız yapısı maske ventilasyonu ve laringoskopiyi zorlaştırır (1. basamak videolaringoskopi + oral/nazofaringeal airway!). Geç başlangıçlı Pompe’de (LOPD) diyafram güçsüzlüğü sırtüstü yatınca hızla hipoventilasyon ve desatürasyon yapar: uygun her cerrahide USG rejyonal/nöraksiyel anestezi (yarı oturur!) tercih edilir; genel anestezide opioid-sparing rejim uygulanıp hasta 30–45° oturur pozisyonda doğrudan kendi ev BiPAP/NIV cihazına ekstübe edilir.',
    },
    {
      number: 4,
      title: 'LOPD’de Serebrovasküler Anevrizma Koruması & İletim Sistemi (Kısa PR / WPW) Takibi',
      content:
        'Erişkin/geç başlangıçlı Pompe hastalarında baziler/serebral arter dolikoektazi ve anevrizmaları yüksek kanama riski taşır → laringoskopi ve uyanmada şiddetli hipertansiyon pikleri önlenir (OAB bazalin ±%20’si!). IOPD’de kısa PR/WPW ve dev QRS nedeniyle 5-derivasyon EKG sürekli izlenir ve aritmojenik inotroplardan/β-agonistlerden (Adrenalin/Dobutamin rutin kullanım!) kaçınılır.',
    },
    {
      number: 5,
      title: 'Enzim Replasman Tedavisi (ERT — Alglukozidaz / Avalglukozidaz Alfa) Planlaması',
      content:
        'Düzenli ERT programı kesintiye uğratılmaz, ancak infüzyon ilişkili anafilaktoid/ateş reaksiyonlarını perioperatif olaylardan ayırmak için elektif cerrahi mümkünse ERT infüzyon gününden farklı bir güne planlanır (yüksek anti-GAA antikor titreli CRIM-negatif bebeklerde immünmodülasyon/steroid kullanılıyorsa stres doz Hidrokortizon sorgulanır!).',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'IOPD — HKM / LVOTO & Koroner Perfüzyon (“Full, Slow, Tight”)',
      direction: 'up',
      target: 'SVR Yüksek/Normal (Fenilefrin/Noradrenalin!) · Önyük Dolu · Kalp Hızı Düşük-Normal (Sinüs Ritmi!)',
      rationale: 'Kalınlaşmış LV duvarında diyastolik dolum ve subendokardiyal koroner perfüzyon yalnızca yüksek diyastolik basınç ve yavaş kalp hızıyla sürer.',
    },
    {
      parameter: 'LOPD — Diyafram / Ventilasyon & Serebral Anevrizma Koruması',
      direction: 'avoid_swing',
      target: 'OAB Bazalin ±%20’si (HT Pikleri ✕!) · Oturur Pozisyon · Post-Op Ev BiPAP/NIV · Normokapni',
      rationale: 'Ani hipertansiyon baziler anevrizma rüptürü yapabilir; supin pozisyon ve opioidler hiperkapnik solunum yetmezliğini tetikler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (Depolarizan NMB)',
        detail: 'İskelet kası miyopatisi zemininde ölümcül hiperkalemi ve rabdomiyoliz tetikler.',
        alternative: 'NMB’siz teknik veya azaltılmış doz Rokuronyum + kantitatif TOF ≥ 0,95 + Sugammadeks',
      },
      {
        agent: 'İnfantil Pompe’de (IOPD — Ağır HKM/LVOTO) Propofol Bolusu & Yüksek Konsantrasyonlu Sevofluran',
        detail: 'Ani SVR düşüşü, miyokard depresyonu ve diyastolik koroner perfüzyon kaybıyla refrakter VF/kardiyak arrest oluşturur!',
        alternative: 'Ketamin (veya Etomidat) + Fentanil + erken Fenilefrin/Noradrenalin (+ düşük konsantrasyonlu Sevofluran yalnızca hemodinami stabilse!)',
      },
      {
        agent: 'IOPD’de Pozitif İnotroplar (Dobutamin, Dopamin, İzoproterenol), Vazodilatörler & Uzun Etkili Sedatifler/Opioidler (LOPD’de)',
        detail: 'İnotroplar ve vazodilatörler LVOTO’yu ve taşiaritmileri ağırlaştırır; LOPD’de uzun opioid/BZD postoperatif solunum arresti yapar.',
        alternative: 'IOPD hipotansiyonunda sıvı + saf α-agonist (Fenilefrin/Noradrenalin); LOPD’de rejyonal blok + Parasetamol + Deksmedetomidin',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Nöromusküler Blokerler (Rokuronyum, Sisatrakuryum)',
        detail: 'Pompe miyopatisinde artmış NMB duyarlılığı ve uzamış rezidüel solunum kası güçsüzlüğü görülür.',
        alternative: 'Mümkünse NMB kullanma; gerekirse azaltılmış doz Rokuronyum + kantitatif TOF ≥ 0,95 + Sugammadeks',
      },
      {
        agent: 'Sevofluran / Desfluran (IOPD vs LOPD)',
        detail: 'IOPD ağır HKM’de yüksek MAC hipotansiyon yapar; LOPD’de kardiyak tutulum yoksa düşük-orta dozda güvenle kullanılabilir (klasik RYR1 MH riski artmamıştır!).',
        alternative: 'IOPD’de Ketamin/opioid temelli kardiyak anestezi; LOPD’de rejyonal veya BIS kılavuzlu düşük doz volatil/TIVA',
      },
    ],
    preferred: [
      {
        agent: 'IOPD: Ketamin (veya Etomidat) + Fentanil/Remifentanil + Fenilefrin/Noradrenalin + Defibrilatör Pedleri',
        detail: 'SVR’yi, diyastolik koroner perfüzyonu ve kalp debisini koruyarak indüksiyon arrestini önler.',
      },
      {
        agent: 'LOPD: USG Rejyonal / Nöraksiyel Anestezi (Yarı Oturur!) · Opioid-Sparing Multimodal · Ev BiPAP/NIV',
        detail: 'Diyafram yetmezliğinde mekanik ventilasyondan ve uzamış entübasyondan kaçınmayı sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Enzim Replasman Tedavisi (ERT — Alglukozidaz / Avalglukozidaz Alfa)',
        action: 'continue',
        actionLabel: 'PROGRAMINA GÖRE DEVAM (CERRAHİYİ İNFÜZYON GÜNÜNDEN AYRI PLANLA)',
        timing: 'Rutin ERT takvimi bozulmaz; anafilaktoid infüzyon reaksiyonlarıyla karışmaması için farklı gün seçilir',
        rationale: 'Kas ve kardiyak korumayı sürdürür.',
      },
      {
        drugClass: 'β-Blokerler (IOPD HKM’de) & Ev BiPAP / NIV Cihazı (LOPD’de)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM & EV NIV CİHAZINI GETİR',
        timing: 'β-bloker sabah alınır; LOPD’de hastanın kendi maskesi ve BiPAP cihazı PACU’da hazır bulundurulur',
        rationale: 'IOPD’de LVOTO/taşiaritmiyi, LOPD’de postoperatif hiperkapnik solunum yetmezliğini önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'İnfantil Pompe’de (IOPD) Dekompanse HKM / LVOTO, Aktif Aritmi veya Güncel TTE / Pediatrik Kardiyak Anestezi Hazırlığı Olmaması',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Pediatrik Kardiyoloji / ERT Optimizasyonu & Kardiyak Anestezi Merkezi',
      detail: 'Ağır HKM’li IOPD hastasında standart anestezi altında indüksiyon kardiyak arresti mortalitesi çok yüksektir.',
    },
    {
      condition: 'Stabil ERT’li IOPD (Güncel TTE/EKG Hazır) veya Optimize LOPD (Oturur/Supin FVC & Ev NIV Hazır)',
      decision: 'proceed',
      decisionLabel: 'OrphanAnesthesia (ORPHA:365) Protokolüyle Güvenle Devam',
      detail: 'Kardiyak/solunum hazırlığı ve post-op YBÜ/HDU desteğiyle güvenle yönetilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'IOPD vs LOPD ayrımı, ERT süresi ve infüzyon reaksiyonu öyküsü, makroglossi/hava yolu, beslenme/aspirasyon, oturur vs supin dispne (ortopne!), ev BiPAP/NIV ayarları, öksürük gücü ve baş ağrısı/serebrovasküler anevrizma öyküsü belgelenir.',
      ],
      diagnosticsAndLabs: [
        '12-derivasyon EKG (kısa PR, dev QRS, WPW, aritmi!), güncel TTE (LV duvar kalınlığı, LVOTO gradienti, diyastolik/sistolik fonksiyon — IOPD’de zorunlu!), LOPD’de oturur ve supin spirometri (FVC düşüşü > %20–30 = diyafram yetmezliği!) + bazal AKG/venöz HCO₃⁻, CK/elektrolitler ve nöroloji şüphesinde beyin MR anjiyografi bilgisi.',
      ],
      optimizationAndConsults: [
        'IOPD’de pediatrik kardiyoloji + kardiyak anestezi konsültasyonu ve YBÜ yatağı; LOPD’de göğüs hastalıkları + ev BiPAP/NIV cihazının ameliyat günü hastaneye getirilmesi sağlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'IOPD: Ketamin (veya Etomidat) + Fentanil + Fenilefrin/Noradrenalin destekli kardiyak anestezi (Propofol/yüksek Sevofluran ✕!). LOPD: Mümkün olan her vakada yarı oturur pozisyonda USG rejyonal/nöraksiyel blok; genel anestezi gerekirse opioid-sparing rejim ve NMB’den kaçınma.',
      ],
      monitoringAndAccess: [
        'IOPD’de indüksiyon öncesi yapıştırılmış defibrilatör/pacing pedleri, 5-derivasyon EKG (ST + ritim!), majör/ağır HKM’de erken invaziv arter hattı; LOPD’de sürekli kapnografi/EtCO₂, kantitatif TOF ve çekirdek ısı.',
      ],
      airwayManagement: [
        'Makroglossi ve faringeal hipotoni nedeniyle 1. basamak videolaringoskopi, uygun oral/nazofaringeal airway ve aspirasyon hazırlığı; LOPD’de baş yukarı (30°) preoksijenasyon!',
      ],
      inductionAndMaintenance: [
        'IOPD’de hipotansiyon ve taşikardiye sıfır tolerans (sıvı + Fenilefrin/Noradrenalin; inotrop/vazodilatör ✕!). LOPD’de hipertansiyon piklerinden (serebral anevrizma!) ve aşırı opioid/sedasyondan kaçın.',
      ],
      ventilationFluidPosition: [
        'IOPD’de övolemi (hipovolemi LVOTO’yu patlatır, aşırı yükleme akciğer ödemi yapar); LOPD’de akciğer koruyucu ventilasyon, yarı oturur pozisyon ve skolyoz/kontraktür bası noktalarının jel pedlerle korunması.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95 (Sugammadeks), tam uyanıklık, normotermi ve yeterli öksürük/vital kapasite doğrulanarak 30–45° oturur pozisyonda ekstübe edilir; LOPD hastaları PACU’da doğrudan ev BiPAP/NIV cihazına alınır!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'IOPD hastaları pediatrik YBÜ’de sürekli EKG/aritmi ve hemodinami izlemine; LOPD hastaları ilk 24–48 saat HDU/YBÜ’de sürekli SpO₂, kapnografi/AKG ve BiPAP/NIV + göğüs fizyoterapisi/öksürük desteği (cough assist) izlemine alınır.',
      ],
      analgesiaStrategy: [
        'Opioid-sparing temel: Parasetamol + USG rejyonal blok/yara kateteri + (kontrendikasyon yoksa) kısa süreli NSAİİ; LOPD’de bazal opioid PCA’dan kesinlikle kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif atelektazi, sekresyon retansiyonu, hiperkapnik solunum yetmezliği (LOPD) ve geç SVT/VF aritmileri (IOPD) açısından yakın izlem; ERT ve ev NIV kesintisiz sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pompe-iopd-vs-lopd-contrast',
      title: 'İki Farklı Anestezi Dünyası: İnfantil Pompe (IOPD) vs Geç Başlangıçlı Pompe (LOPD)',
      badge: 'IOPD vs LOPD',
      tone: 'indigo',
      items: [
        'İnfantil Pompe (IOPD): Asıl ölüm tehlikesi İNDÜKSİYONDA KARDİYAK ARRESTTİR! Masif HKM/LVOTO, kısa PR/WPW, makroglossi ve hipotoni vardır → Defibrilatör pedleri önceden yapışık, Ketamin/Etomidat + Fenilefrin/NA, Propofol ve yüksek Sevofluran yasak, inotrop/vazodilatör yasak!',
        'Geç Başlangıçlı Pompe (LOPD): Asıl ölüm tehlikesi POSTOPERATİF SOLUNUM YETMEZLİĞİ ve SEREBRAL ANEVRİZMA KANAMASIDIR! Kalp genelde normaldir ama diyafram güçsüzdür (supin FVC ↓ > %20–30!) → Rejyonal anestezi 1. basamak, yarı oturur pozisyon, opioid-sparing rejim, HT piklerinden kaçınma ve doğrudan ev BiPAP/NIV’ine ekstübasyon!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İnfantil Pompe’de (IOPD) İndüksiyon LVOTO / VF Kardiyak Arresti & LOPD Post-Op Hiperkapnik Solunum Yetmezliği',
    subtitle: 'İlk 60 Saniyede SVR Kurtarma, Defibrilasyon ve Acil NIV / Hava Yolu Yönetimi',
    triggers: [
      'IOPD’de Propofol/yüksek Sevofluran, hipovolemi veya taşikardi ile dinamik LVOTO ve koroner iskemi/VF',
      'Süksinilkolin sonrası akut hiperkalemik arrest',
      'LOPD’de supin pozisyon, opioid/NMB rezidüsü veya NIV gecikmesiyle akut hiperkapnik solunum yetmezliği',
    ],
    recognition: [
      'IOPD KARDİYAK KRİZ: Ani derin hipotansiyon, ST çökmesi, yükselen kalp hızı → hızla VF/VT veya nabızsız elektriksel aktivite.',
      'LOPD SOLUNUM KRİZİ: Ortopne, yüzeyel paradoks abdominal solunum, somnolans, yükselen EtCO₂/PaCO₂ ve respiratuar asidoz.',
    ],
    immediateSteps: [
      '1. IOPD HİPOTANSİYON / LVOTO İSE (ARREST ÖNCESİ): Volatili DERHAL kapat (%100 O₂), hızlı izotonik sıvı bolusu + saf α-agonist (IV Fenilefrin 1–5 µg/kg veya Noradrenalin!) vererek SVR’yi yükselt; taşikardi varsa Esmolol ekle (ASLA inotrop/vazodilatör verme!). VF geliştiyse derhal defibrilasyon + yüksek kaliteli KPR + Amiodaron!',
      '2. LOPD HİPERKAPNİK SOLUNUM YETMEZLİĞİ İSE: Hastayı 45° oturur pozisyona al, derhal BiPAP/NIV başlat, TOF kontrolü (+ Sugammadeks) ve gerekirse titre Nalokson uygula; bilinç kapanıyorsa makroglossi/VL hazırlığıyla erken güvenli re-entübasyon yap!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=hypertrophic-cardiomyopathy',
    portalEmergencyLabel: 'Hipertrofik Kardiyomiyopati (HKM / LVOTO) Kriz Yönetimine Geç',
  },
  quickChecklist: [
    'IOPD (güncel TTE/HKM/LVOTO + EKG kısa PR/WPW + makroglossi) vs LOPD (oturur/supin FVC + ev BiPAP + baziler anevrizma) fenotipi belirlendi',
    'Süksinilkolin kesinlikle dışlandı; NMB’siz teknik veya azaltılmış Rokuronyum + kantitatif TOF ≥ 0,95 + Sugammadeks planlandı',
    'IOPD’de önceden yapıştırılmış defibrilatör pedleri, Ketamin/Etomidat + Fenilefrin/Noradrenalin ve Propofol/yüksek Sevofluran yasağı hazır',
    'LOPD’de mümkünse yarı oturur USG rejyonal blok; genel anestezide opioid-sparing rejim ve PACU’da doğrudan ev BiPAP/NIV hazır',
    'ERT (Alglukozidaz/Avalglukozidaz alfa) programı korundu ve cerrahi mümkünse infüzyon gününden ayrı planlandı',
  ],
  contextualLinks: [
    {
      label: 'Hipertrofik Kardiyomiyopati — HKM (IOPD LVOTO “Full, Slow, Tight” Kuralı)',
      href: '#arac=comorbidities&sub=hypertrophic-cardiomyopathy',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Wolff-Parkinson-White — WPW (IOPD Kısa PR & Preeksitasyon Aritmileri)',
      href: '#arac=comorbidities&sub=wolff-parkinson-white',
      badge: 'Aritmi',
    },
    {
      label: 'Non-İnvaziv Ventilasyon (LOPD Diyafram Yetmezliği & Ev BiPAP)',
      href: '#arac=mechanical-ventilation&sub=niv',
      badge: 'Solunum',
    },
    {
      label: 'GSD Tip Ia/Ib — von Gierke (Hepatik Hipoglisemi vs Lizozomal Pompe Farkı)',
      href: '#arac=comorbidities&sub=gsd-type-1',
      badge: 'Öksüz Anestezi',
    },
    {
      label: 'McArdle Hastalığı — GSD Tip V (İskelet Kası Miyopatisi & Rabdomiyoliz)',
      href: '#arac=comorbidities&sub=mcardle-disease',
      badge: 'Öksüz Anestezi',
    },
    {
      label: 'Ketamin Protokolü (IOPD HKM’de SVR Koruyan İndüksiyon)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Pompe Miyopatisinde Tam TOF ≥ 0,95 Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia (DGAI). Anaesthesia recommendations for patients suffering from Pompe Disease / Glycogen Storage Disease Type II (ORPHA:365). 2016 / Updated Consensus.',
      type: 'orphan',
      note: 'IOPD HKM/LVOTO indüksiyon stratejisi, Süksinilkolin yasağı, makroglossi, LOPD diyafram yetmezliği/NIV ve baziler anevrizma önlemleri.',
    },
    {
      citation:
        'Ing RJ, Cook DR, Bengur RA, et al. Anaesthetic management of infants with glycogen storage disease type II: a physiological approach. Paediatr Anaesth. 2004;14(6):514–519 & Wang LY et al. Cardiac arrest during anesthesia in infantile Pompe disease. J Clin Anesth. 2007.',
      type: 'trial',
      note: 'IOPD’de Propofol ve yüksek Sevofluran ilişkili indüksiyon arresti ile Ketamin + SVR korumasının fizyolojik temeli.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Glycogen Storage Diseases (Pompe Disease) & Kishnani PS et al. Pompe Disease Diagnosis and Management Guideline. Genet Med. 2006.',
      type: 'textbook',
      note: 'İnfantil vs geç başlangıçlı Pompe ayrımı, ERT (Alglukozidaz alfa) ve serebrovasküler dolikoektazi/anevrizma riski.',
    },
  ],
};
