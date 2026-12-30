import { ComorbidityDefinition } from '../../types/comorbidities';

export const pyruvateDehydrogenaseDeficiency: ComorbidityDefinition = {
  id: 'pyruvate-dehydrogenase-deficiency',
  name: 'Pirüvat Dehidrogenaz (PDH) Eksikliği (ORPHA:765 · Glukoz / Dekstroz YASAĞI · Ketojenik Diyet · Ağır Laktik Asidoz)',
  englishName: 'Pyruvate Dehydrogenase (PDH) Deficiency',
  shortCode: 'PDH Eksikliği (ORPHA:765)',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['norolojik_noromuskuler'],
  isOrphan: true,
  orphaCode: 'ORPHA:765',
  aliases: [
    'Pyruvate Dehydrogenase Deficiency',
    'PDH Deficiency',
    'PDCD',
    'PDHA1',
    'Pirüvat Dehidrogenaz Eksikliği',
    'ORPHA:765',
    'Ketojenik Diyet',
    'Laktik Asidoz',
    'Leigh Sendromu',
    'Dikloroasetat',
  ],
  tags: [
    {
      label: 'IV GLUKOZ / DEKSTROZ & KARBONHİDRAT MUTLAK ✕! (Pirüvat Krebs’e Giremez → Ölümcül Laktik Asidoz!)',
      tone: 'rose',
    },
    {
      label: 'Ketojenik Diyet Koruması: Sıfır Karbonhidrat · Laktatsız Sıvı (%0,9 NaCl · RL ✕!) · Seri Laktat & β-Hidroksibütirat!',
      tone: 'amber',
    },
    {
      label: 'Uzun Propofol TIVA ✕ (Mitokondriyal / Yağ Oksidasyonu İnhibisyonu!) · Valproat & Süksinilkolin ✕!',
      tone: 'indigo',
    },
    {
      label: 'Yüksek Doz Tiamin (Kofaktör!) Devam · Sevofluran (BIS) · Remifentanil · Santral Apne / Hipotoni İzlemi',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia (DGAI · ORPHA:765) · Ketogenic Diet Consensus · Stoelting’s 8e',
  summary:
    'Pirüvat dehidrogenaz (PDH) eksikliği (ORPHA:765), glikoliz son ürünü olan pirüvatın mitokondriyal Krebs döngüsüne girişini engelleyerek ağır laktik asidoz, Leigh-benzeri nörodejenerasyon, hipotoni, santral apne ve dirençli epilepsiye yol açan nadir bir enerji metabolizması bozukluğudur. GSD Tip I ve FBP1 eksikliğinin tam tersi olarak perioperatif güvenlik; IV dekstroz ve gizli karbonhidrat içeren tüm sıvı/ilaçlardan kesin kaçınmaya, ketojenik diyetin (sıfır karbonhidratlı, laktatsız sıvılarla) korunmasına, uzun Propofol infüzyonundan ve Ringer Laktattan uzak durmaya, seri laktat/keton/pH izlemine dayanır.',
  redFlagBanner: {
    title: 'PDH Eksikliğinde 5 Hayati Anestezi Tuzağı (GSD I ve FBP1’in Tam Tersi!)',
    message:
      '1) IV glukoz/dekstroz ve karbonhidrat yüklemesi yasağı: Pirüvat asetil-CoA’ya dönüşemediği için verilen her gram glukoz doğrudan laktik asite yönelir ve ölümcül laktik asidoz ile serebral ödem/status epileptikus tetikler; %5/%10 Dekstrozlu sıvılar, şekerli oral şuruplar ve glukozla sulandırılmış IV ilaçlar KESİNLİKLE verilmez (%0,9 NaCl kullanılır!). 2) Ketojenik diyetin bozulması ve Ringer Laktat yasağı: Hastalar beyni keton cisimleriyle besleyen katı ketojenik diyette tutulur; Ringer Laktat laktat yükünü artırdığından yasaktır, ameliyat boyunca serum β-hidroksibütirat (keton), arteriyel laktat, pH ve KŞ (ketojenik diyette 60–75 mg/dL asemptomatik normoketotik düzey tolere edilir!) 1–2 saatte bir izlenir. 3) Uzun Propofol infüzyonu (TIVA) ve mitokondriyal toksin yasağı: Propofol mitokondriyal Kompleks I ve yağ asidi oksidasyonunu (ketojenik yakıt yolunu!) baskılayıp ölümcül PRIS ve laktik asidoz yapabilir; Valproat, Metformin ve Linezolid de mitokondriyal toksisite nedeniyle yasaktır. 4) Hipotoni, Süksinilkolin yasağı ve santral apne riski: Ağır nörolojik/miyopatik hipotonide Süksinilkolin hiperkalemi riski taşır (Rokuronyum + Sugammadeks veya Sisatrakuryum!); beyin sapı/Leigh-benzeri tutulum nedeniyle postoperatif santral apne ve solunum depresyonu riski çok yüksektir. 5) Tiamin (kofaktör) devamı ve cerrahi stres kontrolü: Yüksek doz Tiamin (PDH E1α kofaktörü) ve L-Karnitin/Dikloroasetat sürdürülür; ateş, titreme, hipoksi ve ağrı metabolik hızı artırıp laktik asidoz krizini patlattığından sıkı normotermi ve yeterli analjezi şarttır.',
  },
  cockpitHighlights: [
    {
      label: 'En Kritik Zıt Kural',
      value: 'IV DEKSTROZ ✕ · RİNGER LAKTAT ✕!',
      detail: 'GSD I / FBP1’in TAM TERSİ! Glukoz = direkt laktik asit → ölümcül asidoz! Yalnızca %0,9 NaCl / laktatsız karbsız sıvı!',
      tone: 'rose',
    },
    {
      label: 'Ketojenik Diyet İzlemi',
      value: 'Keton (β-OHB) · Laktat · pH (q1–2h)',
      detail: 'Şekersiz/sorbitolsüz ilaçlar! KŞ 60–75 mg/dL ketojenik diyette normaldir (yalnızca < 45–50 + semptomda minimal titre glukoz!).',
      tone: 'amber',
    },
    {
      label: 'Anestezi & Toksinler',
      value: 'Sevofluran (BIS) · Propofol TIVA ✕',
      detail: 'Uzun Propofol (yağ oksidasyonu ↓), Valproat ve Süksinilkolin ✕! Tiamin (B₁) kofaktörü KESİN DEVAM!',
      tone: 'indigo',
    },
    {
      label: 'Leigh / Santral Apne',
      value: 'Hipotoni · Aspirasyon · YBÜ İzlemi',
      detail: 'Beyin sapı tutulumu → opioid/sedatif aşırı duyarlılığı + post-op santral apne! Kantitatif TOF ≥ 0,95 + sürekli monitör!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'PDH Kompleksi Blokajı & Laktik Asidoz Paradoksu: Pirüvat dehidrogenaz kompleksi (çoğunlukla X’e bağlı PDHA1 E1α alt birimi), glikolizin son ürünü olan pirüvatı asetil-CoA’ya çevirerek Krebs döngüsüne ve oksidatif fosforilasyona bağlar. PDH eksikliğinde glukoz metabolizması pirüvatta tıkanır → laktat dehidrogenaz üzerinden hızla laktik asite dönüşür. Bu nedenle diğer karbonhidrat hastalıklarının (GSD I, FBP1) aksine glukoz vermek enerji sağlamaz, aksine laktik asidozu ölümcül boyuta taşır!',
    'Ketojenik Diyet & Tiamin Kofaktörü: Yağ asitleri β-oksidasyonla doğrudan asetil-CoA ve keton cisimlerine (β-hidroksibütirat, asetoasetat) dönüşerek PDH bloğunu tamamen bypass eder ve beyne tek güvenli ATP kaynağını sunar. Bu yüzden ketojenik diyetin (tipik 3:1 veya 4:1 yağ:karbonhidrat+protein oranı) ve Tiamin (PDH E1α kofaktörü — bazı mutasyonlar tiamine belirgin yanıtlıdır!) tedavisinin perioperatif kesintisiz korunması hayati önem taşır.',
    'Nörolojik & Solunum Tutulumu: Konjenital beyin malformasyonları (korpus kallozum agenezisi), Leigh-benzeri bazal gangliyon/beyin sapı lezyonları, ağır hipotoni, ataksi, dirençli epilepsi, disfaji/aspirasyon ve santral hipoventilasyon/apne sıktır; ayrıca kronik ketojenik diyet hafif metabolik asidoz, hipokalsemi/osteopeni ve böbrek taşı (nefrolitiazis) eğilimi oluşturabilir.',
  ],
  severityClassification: {
    title: 'PDH Eksikliği (ORPHA:765) Klinik Şiddet & Perioperatif Risk Evrelemesi',
    rows: [
      {
        stage: 'Tiamin-Yanıtlı / Hafif-Orta İntermittan Ataksik PDH Eksikliği',
        criteria:
          'Yüksek doz Tiamin ± modifiye ketojenik diyet altında bazal laktat < 2–3 mmol/L, solunum ve bilişsel durum görece korunmuş.',
        anestheticImplication:
          'Dekstrozsuz/laktatsız sıvılar, şekersiz ilaçlar, Tiamin devamı, uzun Propofol TIVA yasağı ve seri laktat/pH takibiyle güvenle yönetilir.',
      },
      {
        stage: 'Klasik Ketojenik Diyetteki Pediatrik / Erişkin PDH (Epilepsi · Hipotoni · Leigh Fenotipi)',
        criteria:
          'Katı 3:1–4:1 ketojenik diyet, bazal laktat 2–5 mmol/L, hipotoni, disfaji/GÖRH, antiepileptik tedavi ve olası santral apne öyküsü.',
        anestheticImplication:
          'YÜKSEK METABOLİK & SOLUNUM RİSKİ! Eczaneyle tüm IV/oral ilaçların sıfır karbonhidratlı olduğu teyit edilir; 1–2 sa laktat/keton/pH, BIS kılavuzlu Sevofluran + Remifentanil, Süksinilkolin ✕ ve post-op HDU/YBÜ apne izlemi zorunludur.',
      },
      {
        stage: 'Akut Dekompanse Laktik Asidoz Krizi (Laktat > 6–10 mmol/L · pH < 7,25 · Aktif Enfeksiyon/Stres)',
        criteria:
          'Takipne, letarji/koma, status epileptikus, hemodinamik instabilite veya yeni karbonhidrat maruziyeti.',
        anestheticImplication:
          'ELEKTİF CERRAHİ MUTLAK ERTELENİR! Acil YBÜ stabilizasyonu (sıfır glukozlu sıvı, yüksek doz IV Tiamin, gerektiğinde Sodyum Bikarbonat / Dikloroasetat ve mekanik ventilasyon) şarttır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'IV Dekstroz, Ringer Laktat ve Gizli Karbonhidratlar MUTLAK ✕ — Yalnızca %0,9 NaCl / Laktatsız Sıvı!',
      content:
        'Ameliyathanede yanlışlıkla takılacak tek bir %5 Dekstroz veya Ringer Laktat torbası ya da şekerli/sorbitollü oral premedikasyon şurubu ketozu kırıp ağır laktik asidoz ve nöbet fırtınası tetikler! Tüm idame ve ilaç sulandırmaları %0,9 NaCl (veya laktatsız/karbonhidratsız izotonik çözelti) ile yapılır; eczaneden kullanılan tüm şurup/tablet/IV preparatların karbonhidrat içeriği önceden doğrulanır.',
    },
    {
      number: 2,
      title: 'Ketojenik Diyet & Seri Laktat / β-Hidroksibütirat / pH İzlemi (Hafif Düşük KŞ’ye Panik Glukoz ✕!)',
      content:
        'Katı ketojenik diyetteki PDH hastalarında kan şekeri normalde 60–75 mg/dL civarında seyreder ve beyin keton cisimleriyle (β-hidroksibütirat 2–5 mmol/L) beslendiği için bu düzey tamamen fizyolojiktir! Panikle IV dekstroz verilmez — yalnızca gerçek ağır/semptomatik hipoglisemi (< 45–50 mg/dL) gelişirse metabolizma uzmanıyla minimal titre glukoz + sık laktat takibi yapılır. Her 1–2 saatte AKG (pH, HCO₃⁻, laktat), KŞ ve yatak başı kan ketonu (β-OHB) izlenir.',
    },
    {
      number: 3,
      title: 'Uzun Propofol TIVA ✕ · Valproat ✕ · Süksinilkolin ✕ → BIS Kılavuzlu Sevofluran + Remifentanil',
      content:
        'Propofol infüzyonu hem Kompleks I’i hem de ketojenik diyetin can damarı olan yağ asidi β-oksidasyonunu inhibe ederek fatal PRIS ve laktik asidoz riski taşır → uzun Propofol infüzyonu yasaktır (kısa tek indüksiyon dozu dahi dikkatli; Sevofluran inhalasyonu veya Etomidat/Ketamin/Midazolam + Remifentanil daha güvenlidir!). Klasik RYR1 MH riski artmamıştır ancak mitokondriyal volatil duyarlılığı nedeniyle Sevofluran/Desfluran BIS 40–60 eşliğinde düşük-orta MAC’ta titre edilir; hipotoni/miyopati nedeniyle Süksinilkolin yerine Rokuronyum (+ Sugammadeks) veya Sisatrakuryum kullanılır.',
    },
    {
      number: 4,
      title: 'Yüksek Doz Tiamin (B₁) Devam · Stres / Ateş / Titreme / Hipoksi Sıfır Tolerans!',
      content:
        'PDH E1α kofaktörü olan yüksek doz Tiamin (ve kullanıyorsa L-Karnitin, Lipoik asit, Dikloroasetat) ameliyat sabahı (gerekirse IV Tiamin olarak) kesinlikle devam edilir. Hipoksi, hipotansiyon, ateş, hipotermik titreme ve yetersiz analjezi anaerobik metabolizmayı ve laktat üretimini hızla artırdığından sıkı normotermi (36,5–37,0 °C), övolemi ve etkili multimodal analjezi şarttır.',
    },
    {
      number: 5,
      title: 'Leigh-Benzeri Beyin Sapı Tutulumu: Aspirasyon Koruması & Post-Op Santral Apne İzlemi',
      content:
        'Hipotoni, disfaji ve GÖRH nedeniyle ETT tercih edilir; beyin sapı tutulumu olan hastalarda opioid ve benzodiazepinlere bağlı santral solunum depresyonu ve postoperatif apne riski yüksektir → kantitatif TOF ≥ 0,95 doğrulanarak uyanık ekstübasyon ve en az 24 saat sürekli SpO₂/kapnografi/YBÜ-HDU izlemi planlanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Laktat · Keton · Asit-Baz Dengesi (Sıfır Glukoz!)',
      direction: 'stable',
      target: 'Laktat Bazalde (< 3–4 mmol/L) · β-OHB 2–5 mmol/L · pH ≥ 7,32 · KŞ 55–80 mg/dL (Panik Dekstroz ✕!)',
      rationale: 'Glukoz yüklemesi laktik asidozu patlatır; ketozun korunması beyne PDH’den bağımsız tek güvenli yakıtı sağlar.',
    },
    {
      parameter: 'Oksijen Sunumu & Sıcaklık',
      direction: 'stable',
      target: 'OAB Yaşa Uygun Normal · SpO₂ ≥ %95 · Normokapni · Çekirdek Isı 36,5–37,0 °C (Titreme ✕!)',
      rationale: 'Hipoperfüzyon, hipoksi ve titreme laktat üretimini katlayarak akut metabolik dekompansasyon oluşturur.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'IV Dekstroz (%5 / %10), Ringer Laktat, Hartmann & Şekerli / Sorbitollü Oral Şuruplar',
        detail: 'Karbonhidrat ve laktat doğrudan laktik asite dönüşerek ölümcül laktik asidoz, beyin ödemi ve status epileptikus tetikler.',
        alternative: '%0,9 NaCl (veya laktatsız/karbonhidratsız izotonik çözelti) ve eczane onaylı şekersiz preparatlar',
      },
      {
        agent: 'Sürekli Propofol İnfüzyonu (TIVA)',
        detail: 'Mitokondriyal Kompleks I ve yağ asidi oksidasyonunu inhibe ederek ketojenik enerji üretimini bozar ve fatal PRIS/laktik asidoz yapar.',
        alternative: 'BIS kılavuzlu düşük-orta MAC Sevofluran/Desfluran + Remifentanil/Fentanil (veya Midazolam/Ketamin)',
      },
      {
        agent: 'Süksinilkolin & Mitokondriyal Toksinler (Valproat, Metformin, Linezolid, Yüksek Doz Steroid)',
        detail: 'Süksinilkolin hipotonik/miyopatik hiperkalemi yapar; Valproat mitokondriyal yağ oksidasyonunu ve ketojenezi bloke eder; steroidler hiperglisemiyle ketozu bozabilir!',
        alternative: 'Rokuronyum (+ Sugammadeks) veya Sisatrakuryum; nöbette Levetirasetam/Midazolam; PONV’de Ondansetron (Deksametazon hiperglisemi riskiyle dikkat!)',
      },
    ],
    caution: [
      {
        agent: 'Deksametazon & Diğer Kortikosteroidler (PONV / Ödem)',
        detail: 'Glukoneogenezi ve kan şekerini yükselterek ketojenik diyeti bozabilir ve laktatı artırabilir.',
        alternative: 'PONV için 1. basamak Ondansetron kullan; steroid zorunluysa yakın KŞ/keton/laktat izlemi yap',
      },
      {
        agent: 'Volatil Anestezikler (Sevofluran / Desfluran) & Karbonik Anhidraz İnhibitörleri (Asetazolamid, Topiramat)',
        detail: 'Yüksek MAC volatiller Kompleks I duyarlılığıyla hipotansiyon yapabilir; Topiramat/Asetazolamid ketojenik diyetteki metabolik asidozu derinleştirir.',
        alternative: 'BIS 40–60 eşliğinde düşük-orta MAC Sevofluran + Remifentanil; seri AKG/HCO₃⁻ takibi',
      },
    ],
    preferred: [
      {
        agent: 'Sevofluran (BIS Kılavuzlu) + Remifentanil / Fentanil + Rokuronyum (+ Sugammadeks) veya Sisatrakuryum',
        detail: 'Yağ oksidasyonunu bloke etmeden ve karbonhidrat yükü vermeden öngörülebilir anestezi sağlar.',
      },
      {
        agent: '%0,9 NaCl (Sıfır Dekstroz / Sıfır Laktat) + Yüksek Doz IV/PO Tiamin + Parasetamol (Şekersiz / IV) + USG Rejyonal Blok',
        detail: 'Ketozu ve PDH kofaktör desteğini korurken cerrahi stres yanıtını baskılar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Yüksek Doz Tiamin (Vitamin B₁) · L-Karnitin · Dikloroasetat (DCA)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM (GEREKİRSE IV TİAMİN!)',
        timing: 'Sabah şekersiz suyla devam; oral alamıyorsa IV Tiamin uygulanır',
        rationale: 'Rezidüel PDH enzim aktivitesini ve ketojenik yağ asidi taşınımını korur.',
      },
      {
        drugClass: 'Antiepileptikler (Levetirasetam, Klobazam, Lacosamid — Şekersiz Form!) & Ketojenik Diyet',
        action: 'continue',
        actionLabel: 'KESİNLİKLE DEVAM — SIFIR KARBONHİDRAT KURALINA SADIK KAL',
        timing: 'Antiepileptikler sabah şekersiz/IV formda verilir; ketojenik beslenme post-op en erken saatte yeniden başlatılır',
        rationale: 'Ketozun bozulması veya antiepileptik aksaması dirençli status epileptikus tetikler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Dekompanse Laktik Asidoz (Laktat > 6–10 mmol/L · pH < 7,25), Aktif Enfeksiyon / Ateş veya Kontrolsüz Nöbet',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele — Metabolizma & YBÜ Stabilizasyonu',
      detail: 'Aktif asidoz veya enfeksiyon zemininde anestezi ölümcül nörometabolik çöküşe yol açar.',
    },
    {
      condition: 'Stabil PDH Eksikliği (Ketojenik Diyet Dengeli · Laktat Bazalde · Tiamin Devam · Karbonhidratsız İlaç Listesi Hazır)',
      decision: 'proceed',
      decisionLabel: 'OrphanAnesthesia (ORPHA:765) Sıfır-Glukoz Protokolüyle Güvenle Devam',
      detail: '1–2 saatlik AKG/laktat/keton izlemi ve post-op apne monitörizasyonuyla güvenle yönetilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'PDH alt tipi (tiamin yanıtı!), güncel ketojenik diyet oranı (3:1 / 4:1) ve bazal kan keton/KŞ aralığı, nöbet sıklığı, hipotoni/disfaji/aspirasyon, santral apne öyküsü ve kullanılan tüm ilaçların (şekersiz form!) listesi metabolizma uzmanıyla doğrulanır.',
      ],
      diagnosticsAndLabs: [
        'Bazal arteriyel/venöz kan gazı (pH, HCO₃⁻, laktat!), kan β-hidroksibütirat (keton), KŞ, elektrolitler (Ca²⁺!), kreatinin, KCFT, tam kan ve EKG (kardiyomiyopati/QTc taraması).',
      ],
      optimizationAndConsults: [
        'Ameliyathane ve servis dosyasına “PDH EKSİKLİĞİ: IV DEKSTROZ & RİNGER LAKTAT KESİN YASAK — KETOJENİK DİYET” uyarısı işlenir; eczaneyle şekersiz ilaçlar hazırlanır; yüksek doz Tiamin devam edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'BIS kılavuzlu düşük-orta MAC Sevofluran/Desfluran + Remifentanil/Fentanil + Rokuronyum (+ Sugammadeks) veya Sisatrakuryum (+ uygun vakada USG rejyonal blok). Uzun Propofol TIVA ve Süksinilkolin ✕!',
      ],
      monitoringAndAccess: [
        'Orta-majör vakada invaziv arter hattı (1–2 saatte bir pH, laktat, HCO₃⁻, KŞ ve β-OHB!), 5-derivasyon EKG, SpO₂, EtCO₂, BIS, kantitatif TOF ve sürekli çekirdek ısı (≥ 36,5 °C).',
      ],
      airwayManagement: [
        'Hipotoni, disfaji ve GÖRH nedeniyle ETT tercih edilir; kraniofasiyal dismorfizm/mikrosefali varsa 1. basamak videolaringoskopi hazır bulundurulur.',
      ],
      inductionAndMaintenance: [
        'Yalnızca %0,9 NaCl (sıfır dekstroz, sıfır laktat!); tüm IV ilaçlar %0,9 NaCl ile sulandırılır. Ondansetron (Deksametazon yerine!) ile PONV önlenir; ağrı ve ateş sıfır toleransla kontrol edilir.',
      ],
      ventilationFluidPosition: [
        'Normokapni ve tam oksijenlenme (hipoksi = laktat ↑!); sıkı normotermi (aktif ısıtma — titreme ✕!); hipotoni/osteopeni için jel pedlerle özenli pozisyonlama.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95, stabil laktat/pH ve tam uyanıklık doğrulanarak ekstübe edilir (santral apne riski nedeniyle opioid rezidüsü sıfıra yakın tutulur!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İlk 24 saat HDU/YBÜ’de sürekli SpO₂, apne/solunum hızı, 2–4 saatte bir AKG/laktat, β-OHB ve KŞ izlemi yapılır.',
      ],
      analgesiaStrategy: [
        'Şekersiz / IV Parasetamol + USG rejyonal blok + dikkatli titre kısa etkili opioid; NSAİİ yalnızca böbrek/hidrasyon (ketojenik taş riski!) uygunsa düşünülür.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Ketojenik diyet ve Tiamin/antiepileptikler postoperatif en erken saatte yeniden başlatılır; dirençli asidoz veya nöbet sıklığı artışında derhal metabolizma ekibi çağrılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pdh-vs-gsd1-vs-fbp1-fluid-matrix',
      title: 'Karbonhidrat Bozukluklarında Hayat Kurtaran Zıt Sıvı Matrisi: PDH vs GSD I vs FBP1',
      badge: 'Kritik Zıtlık',
      tone: 'rose',
      items: [
        'PDH Eksikliği (ORPHA:765): IV DEKSTROZ KESİN YASAK! Ringer Laktat YASAK! → Yalnızca %0,9 NaCl (karbonhidratsız, laktatsız), ketojenik diyet + yüksek doz Tiamin + β-OHB/laktat izlemi!',
        'GSD Tip Ia/Ib (von Gierke): IV %10 DEKSTROZ HAYAT KURTARIR (6–10 mg/kg/dk kesintisiz)! Ringer Laktat & Glukagon YASAK! → %0,9 NaCl + %10 Dekstroz!',
        'FBP1 Eksikliği (ORPHA:348): IV %10 DEKSTROZ HAYAT KURTARIR (4–8 mg/kg/dk erken)! Ringer Laktat, FRUKTOZ, SÜKROZ, SORBİTOL & GLİSEROL (Propofol!) YASAK! → %0,9 NaCl + %10 Dekstroz!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Perioperatif Akut Şiddetli Laktik Asidoz Krizi & Ketojenik Kırılma / Status Epileptikus',
    subtitle: 'İlk 60 Saniyede Gizli Glukoz/Laktatı Kes, Tiamin + Sodyum Bikarbonat ve Güvenli Nöbet Kontrolü Uygula',
    triggers: [
      'Yanlışlıkla IV Dekstroz, Ringer Laktat veya şekerli ilaç verilmesi',
      'Uzun Propofol infüzyonu, hipoksi, hipotansiyon, ateş veya enfeksiyon',
    ],
    recognition: [
      'Hızla yükselen arteriyel laktat (> 6–10 mmol/L), derinleşen yüksek anyon açıklı metabolik asidoz (pH < 7,20), düşen β-OHB, hiperventilasyon, hipotansiyon, letarji veya status epileptikus.',
    ],
    immediateSteps: [
      '1. TÜM GLUKOZ, LAKTAT VE PROPOFOLÜ DERHAL KES: Tüm IV hatları kontrol edip dekstroz/RL/Propofol varsa derhal %0,9 NaCl’ye çevir! Oksijenlenmeyi (%100 O₂), ventilasyonu ve hemodinamiyi (OAB ≥ yaşa uygun hedef) optimize et!',
      '2. KOFAKTÖR & ASİDOZ TEDAVİSİ: Yüksek doz IV Tiamin (100–300 mg yavaş IV) uygula; pH < 7,15–7,20 şiddetli asidozda IV Sodyum Bikarbonat (1–2 mEq/kg yavaş, ventilasyonla CO₂ atılımını koruyarak!) ver ve metabolizma ekibiyle Dikloroasetat (DCA) / CRRT değerlendir!',
      '3. GÜVENLİ NÖBET KONTROLÜ: Valproat ASLA verme! IV Midazolam / Lorazepam + IV Levetirasetam ile nöbeti durdur ve YBÜ’ye transfer et!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=mitochondrial-diseases',
    portalEmergencyLabel: 'Mitokondriyal Hastalıklar & PRIS / Laktik Asidoz Yönetimine Geç',
  },
  quickChecklist: [
    'Ameliyathane ve servis dosyasına “PDH EKSİKLİĞİ: IV DEKSTROZ & RİNGER LAKTAT KESİN YASAK” uyarısı eklendi',
    'Tüm IV sıvılar (%0,9 NaCl) ve oral/IV ilaçlar gizli karbonhidrat (glukoz/sükroz/sorbitol) açısından eczaneyle doğrulandı',
    'Uzun Propofol TIVA, Süksinilkolin ve Valproat dışlandı; BIS kılavuzlu Sevofluran + Remifentanil + Rokuronyum/Sugammadeks planlandı',
    'Yüksek doz Tiamin ve antiepileptikler devam edildi; 1–2 sa seri AKG (pH/laktat), β-OHB (keton) ve KŞ izlemi hazır',
    'Sıkı normotermi (≥ 36,5 °C), ETT hava yolu koruması ve post-op ≥ 24 saat santral apne / YBÜ-HDU izlemi ayarlandı',
  ],
  contextualLinks: [
    {
      label: 'Mitokondriyal Hastalıklar (PRIS / Propofol Yasağı & Kompleks I — Not: PDH’de Dekstroz Yasaktır!)',
      href: '#arac=comorbidities&sub=mitochondrial-diseases',
      badge: 'Öksüz Anestezi',
    },
    {
      label: 'GSD Tip Ia/Ib — von Gierke (Zıt Protokol: Kesintisiz IV Dekstroz!)',
      href: '#arac=comorbidities&sub=gsd-type-1',
      badge: 'Zıt Protokol',
    },
    {
      label: 'Fruktoz-1,6-Bisfosfataz (FBP1) Eksikliği (Zıt Protokol: Erken IV Dekstroz, Fruktoz/Gliserol ✕!)',
      href: '#arac=comorbidities&sub=fbp1-deficiency',
      badge: 'Zıt Protokol',
    },
    {
      label: 'Status Epilepticus (PDH’de Valproat Yasaktır — Midazolam / Levetirasetam!)',
      href: '#arac=comorbidities&sub=status-epilepticus',
      badge: 'Nöroloji',
    },
    {
      label: 'Sugammadeks Protokolü (Süksinilkolinsiz Güvenli TOF ≥ 0,95 Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia (DGAI). Anaesthesia recommendations for patients suffering from Pyruvate Dehydrogenase Complex Deficiency (ORPHA:765). 2018 / Updated Consensus.',
      type: 'orphan',
      note: 'IV glukoz ve Ringer Laktat yasağı, ketojenik diyet koruması, Propofol TIVA kısıtlaması, Tiamin devamı ve santral apne izlemi.',
    },
    {
      citation:
        'Soares-Fernandes JP, et al. & Valencia I et al. Anesthetic management of patients on the ketogenic diet / Pyruvate dehydrogenase deficiency. Paediatr Anaesth. 2002;12:369–373 & Kossoff EH et al. Optimal clinical management of children receiving dietary therapies for epilepsy (ILAE Consensus). Epilepsia Open. 2018.',
      type: 'guideline',
      note: 'Ketojenik diyette sıfır karbonhidratlı IV sıvı ve ilaç seçimi, β-OHB/laktat monitörizasyonu ve Deksametazon/şekerli şurup uyarısı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Inborn Errors of Metabolism (Pyruvate Dehydrogenase Deficiency & Mitochondrial Disorders).',
      type: 'textbook',
      note: 'PDH biyokimyası, Leigh-benzeri beyin sapı tutulumu, laktik asidoz krizi ve Valproat/Süksinilkolin kontrendikasyonu.',
    },
  ],
};
