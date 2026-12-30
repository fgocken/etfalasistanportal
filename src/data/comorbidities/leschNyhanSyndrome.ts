import { ComorbidityDefinition } from '../../types/comorbidities';

export const leschNyhanSyndrome: ComorbidityDefinition = {
  id: 'lesch-nyhan-syndrome',
  name: 'Lesch-Nyhan Sendromu (HGPRT Eksikliği · ORPHA:510 · Self-Mutilasyon · Distoni · Hiperürisemi & Aspirasyon)',
  englishName: 'Lesch-Nyhan Syndrome (HGPRT Deficiency)',
  shortCode: 'Lesch-Nyhan (ORPHA:510)',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['norolojik_noromuskuler', 'renal_elektrolit'],
  isOrphan: true,
  orphaCode: 'ORPHA:510',
  aliases: [
    'Lesch-Nyhan Syndrome',
    'Lesch-Nyhan Sendromu',
    'Lesch Nyhan',
    'ORPHA:510',
    'HGPRT Eksikliği',
    'HPRT1',
    'HPRT Eksikliği',
    'Self-Mutilasyon',
    'Kendine Zarar Verme',
    'Ürik Asit Nefrolitiazisi',
    'Koreoatetoz',
    'HND',
    'HRH',
  ],
  tags: [
    {
      label: 'Self-Mutilasyon: Uyanmada Isırık Bloğu + Koruyucu Atel · Ağız İçi Lokal Sinir Bloğu ✕ (Ağrısız Dudak/Dil Koparma!)',
      tone: 'rose',
    },
    {
      label: 'Süksinilkolin ✕ (Hiperkalemi!) · Ketamin & Metoklopramid/Droperidol ✕ (Distonik Fırtına!) → Propofol · Sevo · Deksmed.',
      tone: 'amber',
    },
    {
      label: 'Yüksek Aspirasyon (Disfaji/GÖRH/Kusma) + Dudak Skarı/Opistotonus → ETT + 1. Basamak VL!',
      tone: 'indigo',
    },
    {
      label: 'Allopurinol DEVAM · Hidrasyon + İdrar Alkalinizasyonu · Megaloblastik Anemi · Post-Op Ani Apne İzlemi',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia (DGAI · ORPHA:510) · Stoelting’s 8e · Miller’s 9e',
  summary:
    'Lesch-Nyhan sendromu (ORPHA:510), X’e bağlı hipoksantin-guanin fosforiboziltransferaz (HGPRT) eksikliği sonucu ağır ürik asit aşırı üretimi, ürik asit nefrolitiazisi/KBH, ağır ekstrapiramidal distoni-opistotonus ve kompulsif kendine zarar verme (dudak, dil ve parmak ısırma) ile seyreden nadir metabolik-nörolojik bir hastalıktır. Perioperatif anestezi güvenliği; yüksek aspirasyon ve zor hava yolu hazırlığına, Süksinilkolin/Ketamin/antidopaminerjik ajanlardan kaçınmaya, uyanmada self-mutilasyon korumasına, Allopurinol devamı ile agresif hidrasyona ve postoperatif ani apne izlemine dayanır.',
  redFlagBanner: {
    title: 'Lesch-Nyhan Sendromunda 5 Hayati Anestezi Tuzağı',
    message:
      '1) Kompulsif kendine zarar verme (self-mutilasyon) ve oral lokal blok yasağı: Ağrı, korku ve uyanma ajitasyonu şiddetli dudak, dil ve parmak ısırmayı tetikler; uyanmada mutlaka yumuşak ısırık bloğu, hastanın koruyucu el/dirsek atelleri ve sakin anksiyolitik derlenme (Deksmedetomidin/Midazolam) sağlanır, diş çekimlerinde mandibular/lingual sinir bloğu yapılmaz (uyuşmuş dudak/dil ağrısızca parçalanır!). 2) Süksinilkolin, Ketamin ve antidopaminerjik ilaç yasağı: Kronik spastisite/hareketsizlik ve sık eşlik eden KBH nedeniyle Süksinilkolin hiperkalemi riski taşır (yerine Rokuronyum + Sugammadeks veya Sisatrakuryum!); Ketamin distoni, ajitasyon ve salivasyonu artırır; Metoklopramid, Droperidol ve Haloperidol ağır distonik krizi tetiklediğinden kesinlikle kaçınılır. 3) Yüksek aspirasyon ve zor hava yolu riski: Ağır disfaji, GÖRH, tekrarlayan kusma, dudak/ağız çevresi self-mutilasyon skarları (mikrostomi!), eksik/hasarlı dişler ve opistotonus/servikal distoni nedeniyle endotrakeal entübasyon (SGA yerine ETT!) ve 1. basamak videolaringoskopi standarttır. 4) Ağır hiperürisemi, ürik asit nefrolitiazisi ve KBH koruması: Kronik Allopurinol ameliyat sabahı kesinlikle devam edilir; açlık, asidoz, hipovolemi, laktat artışı ve NSAİİ/nefrotoksikler ürat taşı tıkanıklığını ve ABH’yi tetiklediğinden agresif dengeli hidrasyon ve gerekirse idrar alkalinizasyonu uygulanır. 5) Açıklanamayan ani apne, laringospazm ve megaloblastik anemi: Lesch-Nyhan hastalarında santral apne/laringospazma bağlı ani beklenmedik ölümler bildirilmiştir → postoperatif sürekli SpO₂, apne/kapnografi monitörizasyonu zorunludur; preoperatif folata dirençli megaloblastik anemi için tam kan mutlaka görülür.',
  },
  cockpitHighlights: [
    {
      label: 'Self-Mutilasyon Koruması',
      value: 'Isırık Bloğu · Oral Blok ✕!',
      detail: 'Uyanmada koruyucu atel + yumuşak ısırık bloğu + Deksmedetomidin! Mandibular/lingual blok ✕ (uyuşuk dudak/dil koparma)!',
      tone: 'rose',
    },
    {
      label: 'İlaç Yasakları',
      value: 'Süksinil. · Ketamin · Metoklop. ✕',
      detail: 'Hiperkalemi ve distonik fırtına! Güvenli: Propofol + Sevo/Desfluran + Remifentanil + Rokuronyum/Sisatrak. + Ondansetron!',
      tone: 'amber',
    },
    {
      label: 'Hava Yolu & Aspirasyon',
      value: 'ETT (Modifiye RSI) + 1. Basamak VL',
      detail: 'Disfaji/GÖRH/kusma + dudak skarı/mikrostomi + opistotonus! Stres/ağrı distoniyi patlatır → erken anksiyoliz (Midazolam)!',
      tone: 'indigo',
    },
    {
      label: 'Ürat / KBH & Post-Op Apne',
      value: 'Allopurinol DEVAM · Sürekli SpO₂',
      detail: 'Hidrasyon + idrar alkalinizasyonu + NSAİİ ✕! Megaloblastik anemi tara · Post-op ani apne/laringospazm izlemi şart!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Genetik & Biyokimyasal Temel (HPRT1 / HGPRT Eksikliği): Xq26’daki HPRT1 gen mutasyonu (neredeyse tamamen erkeklerde) pürin kurtarma yolundaki HGPRT enzimini yok eder. Pürinler geri dönüştürülemediği için de novo pürin sentezi aşırı artar → devasa ürik asit aşırı üretimi (kristalüri, obstrüktif ürik asit nefrolitiazisi, ürik asit nefropatisi/KBH, tofüslü gut) ve santral sinir sisteminde bazal gangliyon/striatal dopaminerjik devre disfonksiyonu (%60–80 dopamin azalması) gelişir.',
    'Nörodavranışsal Triyad & Kendine Zarar Verme: Ağır jeneralize aksiyon distonisi, opistotonus, koreoatetoz, spastisite ve bilişsel fonksiyonu sanılandan görece korunmuş olsa da kontrol edilemeyen kompulsif self-mutilasyon (dudak, dil, yanak mukozası ve parmak ısırma — hastalar çoğunlukla kendi koruyucu atelleri çıkarıldığında korku ve panik yaşar!) görülür. Anksiyete, ağrı ve fiziksel kısıtlama eksikliği distonik fırtınayı ve kendini ısırmayı dramatik artırır.',
    'Hava Yolu, Hematoloji & Ani Ölüm Mekanizması: Orofaringeal kas distonisi ağır disfaji, kronik aspirasyon, GÖRH ve malnütrisyona yol açar; tekrarlayan dudak ısırma ve profilaktik diş çekimleri ağız açıklığını/hava yolu anatomisini bozar. Folat/B₁₂ tedavisine dirençli megaloblastik anemi karakteristiktir. Literatürde üst hava yolu obstrüksiyonu, laringospazm, santral apne veya servikal miyelopatiye bağlı ani beklenmedik ölümler tanımlanmıştır.',
  ],
  severityClassification: {
    title: 'HPRT1 Eksikliği Klinik Fenotip Evrelemesi (OrphanAnesthesia)',
    rows: [
      {
        stage: 'Klasik Lesch-Nyhan Sendromu (LND · HGPRT Aktivitesi < %1,5)',
        criteria:
          'Ağır hiperürisemi/nefrolitiazis + jeneralize distoni/koreoatetoz/opistotonus + kompulsif self-mutilasyon (dudak/dil/parmak ısırma).',
        anestheticImplication:
          'EN YÜKSEK RİSK! Diş çekimi, ürolojik taş, botulinum toksin veya ortopedik cerrahiye sık gelir; tam self-mutilasyon koruması, ETT/VL, Süksinilkolin/Ketamin/antidopaminerjik yasağı, agresif hidrasyon ve post-op sürekli apne izlemi zorunludur.',
      },
      {
        stage: 'HPRT-İlişkili Nörolojik Disfonksiyon (HND · HGPRT %1,5–8)',
        criteria:
          'Ağır hiperürisemi/gut/taş + değişen derecelerde distoni/spastisite/disfaji, ancak self-mutilasyon davranışı yok.',
        anestheticImplication:
          'YÜKSEK RİSK! Self-mutilasyon olmasa da distoni, aspirasyon, zor IV/pozisyonlama, antidopaminerjik/Süksinilkolin yasağı, Allopurinol devamı ve renal/ürat koruması aynen uygulanır.',
      },
      {
        stage: 'HPRT-İlişkili Hiperürisemi (HRH · Kelley-Seegmiller Sendromu · HGPRT > %8)',
        criteria:
          'Nörolojik ve davranışsal bulgu yok; yalnızca erken yaşta ağır hiperürisemi, gut ve ürik asit böbrek taşları.',
        anestheticImplication:
          'ORTA RİSK! Temel odak Allopurinol devamı, böbrek/ürat nefropatisi koruması (hidrasyon, idrar alkalinizasyonu, NSAİİ ✕) ve eşlik eden KBH yönetimidir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Self-Mutilasyon Koruması: Hastanın Koruyucu Atelleri + Isırık Bloğu + Sakin Uyanma (Oral Lokal Blok ✕!)',
      content:
        'Lesch-Nyhan hastaları kendi koruyucu dirsek/el atelleri ve ağız koruyucuları varken kendilerini güvende hisseder; atelleri yalnızca anestezi indüksiyonu sonrası çıkarıp uyanma başlamadan yeniden tak! Diş çekimi/ağız cerrahisinde mandibular, mental veya lingual sinir bloklarından kaçınılır (uyuşmuş dudak ve dil ağrı duyulmadığı için ağır biçimde koparılır!). Ekstübasyonda yumuşak ısırık bloğu ve sakin, ağrısız uyanma (Deksmedetomidin + yeterli sistemik analjezi) esastır.',
    },
    {
      number: 2,
      title: 'Süksinilkolin, Ketamin & Antidopaminerjikler (Metoklopramid · Droperidol · Haloperidol) KESİN YASAK!',
      content:
        'Kronik spastisite/hareketsizlik ve sık eşlik eden böbrek yetmezliği nedeniyle Süksinilkolin ölümcül hiperkalemi riski taşır → kas gevşemede Rokuronyum (+ Sugammadeks) veya KBH’de Hoffman eliminasyonlu Sisatrakuryum seçilir. Ketamin distoni, ajitasyon ve salivasyonu alevlendirdiği için kaçınılır. Metoklopramid, Droperidol, Haloperidol ve Prochlorperazin bazal gangliyon dopamin eksikliğini derinleştirip ağır distonik fırtına yaptığından PONV ve sedasyonda Ondansetron, Deksametazon, Midazolam ve Deksmedetomidin tercih edilir.',
    },
    {
      number: 3,
      title: 'Yüksek Aspirasyon & Zor Hava Yolu Hazırlığı: Modifiye RSI / ETT + 1. Basamak Videolaringoskopi',
      content:
        'Orofaringeal disfaji, GÖRH, kusma, dudak/yanak skarlarına bağlı mikrostomi, hasarlı/eksik dişler ve servikal opistotonus nedeniyle supraglottik hava yolu yerine balonlu endotrakeal tüp (ETT) tercih edilir. İndüksiyonda güçlü anksiyoliz (aile eşliğinde Midazolam/Deksmedetomidin!) ve inhalasyon veya IV (Propofol) indüksiyon sonrası 1. basamak videolaringoskopi ile travmasız entübasyon sağlanır.',
    },
    {
      number: 4,
      title: 'Allopurinol Kesin Devam + Agresif Hidrasyon & İdrar Alkalinizasyonu (NSAİİ & Laktik Asidoz ✕!)',
      content:
        'Kronik Allopurinol ameliyat sabahı mutlaka devam edilir (Allopurinol + Azatioprin ✕!). Açlık süresi en aza indirilir; perioperatif hipovolemi, ketoz, asidoz ve laktat artışından kaçınarak dengeli kristalloidle yüksek idrar çıkışı (≥ 1 mL/kg/saat) ve ürik asit kristalleşmesini önlemek için gerekirse idrar alkalinizasyonu (pH 6,5–7,0) sürdürülür. Propofol ürikozürik etkilidir ve güvenlidir ancak kristal çökelmesini önlemek için mutlaka yeterli hidrasyonla birlikte kullanılır; NSAİİ ve aminoglikozitlerden kaçınılır.',
    },
    {
      number: 5,
      title: 'Megaloblastik Anemi Taraması, Pozisyonlama & Postoperatif Ani Apne / Laringospazm İzlemi',
      content:
        'Preoperatif folata dirençli megaloblastik anemi ve kronik böbrek hastalığı (eGFR, K⁺, ürik asit) mutlaka kontrol edilir. Ağır spastisite, kontraktür ve opistotonus nedeniyle kemik çıkıntıları ve periferik sinirler jel pedlerle desteklenir. Ekstübasyon tam uyanık ve kantitatif TOF ≥ 0,95 iken yapılır; ani beklenmedik santral apne ve laringospazm riski nedeniyle hasta postoperatif en az 24 saat sürekli SpO₂ ve solunum/apne izleminde tutulur.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Renal Perfüzyon & Ürik Asit Klirensi',
      direction: 'up',
      target: 'OAB ≥ 65 mmHg (Pediatride Yaşa Uygun) · İdrar ≥ 1,0 mL/kg/saat · İdrar pH 6,5–7,0 (Taş Öyküsünde)',
      rationale: 'Dehidratasyon ve asidik idrar ürik asit kristalizasyonunu, obstrüktif üropatiyi ve ABH’yi hızla tetikler.',
    },
    {
      parameter: 'Solunum Güvenliği & Distoni Kontrolü',
      direction: 'stable',
      target: 'Kantitatif TOF ≥ 0,95 · Sakin Ağrısız Derlenme · Post-Op ≥ 24 sa Sürekli SpO₂ / Apne İzlemi',
      rationale: 'Ağrı/ajitasyon distoni ve self-mutilasyonu alevlendirir; santral apne/laringospazm ani arrest oluşturabilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (Depolarizan NMB)',
        detail: 'Ağır spastisite, kronik immobilizasyon ve sık eşlik eden KBH zemininde hayatı tehdit eden hiperkalemi riski taşır.',
        alternative: 'Rokuronyum (+ Sugammadeks) veya KBH varsa Hoffman eliminasyonlu Sisatrakuryum',
      },
      {
        agent: 'Antidopaminerjikler (Metoklopramid, Droperidol, Haloperidol, Prochlorperazin)',
        detail: 'Striatal dopamin eksikliğini derinleştirerek şiddetli ekstrapiramidal distonik fırtına ve opistotonus tetikler.',
        alternative: 'PONV için Ondansetron + Deksametazon; sedasyon/ajitasyon için Deksmedetomidin veya Midazolam',
      },
      {
        agent: 'Ketamin & Ağız İçi Lokal Sinir Blokları (Mandibular / Mental / Lingual Blok)',
        detail: 'Ketamin distoniyi, salivasyonu ve uyanma ajitasyonunu artırır; ağız içi lokal uyuşukluk ağrısız ağır dudak/dil koparmasına yol açar.',
        alternative: 'Propofol + Sevofluran/Desfluran + Remifentanil/Fentanil + Deksmedetomidin + Parasetamol',
      },
      {
        agent: 'NSAİİ’ler, Aminoglikozitler & Allopurinol + Azatioprin Birlikteliği',
        detail: 'Ürat nefropatisi/KBH zemininde hızla ABH yapar; Allopurinol + Azatioprin ölümcül pansitopeniye neden olur.',
        alternative: 'Renal güvenli multimodal analjezi (Parasetamol + Deksmedetomidin + titre kısa etkili opioid)',
      },
    ],
    caution: [
      {
        agent: 'Propofol (Ürikozürik Etki & Pembe İdrar)',
        detail: 'Propofol Lesch-Nyhan hastalarında güvenlidir ve ürik asit atılımını artırır; ancak yetersiz hidrasyonda asidik idrarda ürat kristali çökebilir.',
        alternative: 'Propofol ile eşzamanlı iyi IV hidrasyon sağla (zararsız pembe idrar sendromunu hematüriyle karıştırma!)',
      },
      {
        agent: 'Opioidler & Benzodiazepinler (Post-Op Santral Apne / Üst Hava Yolu Riski)',
        detail: 'Anksiyoliz ve ağrı kontrolü şarttır ancak aşırı rezidüel sedasyon zaten artmış olan santral apne ve aspirasyon riskini büyütebilir.',
        alternative: 'Kısa etkili titre Remifentanil/Fentanil + Deksmedetomidin + sürekli post-op SpO₂/kapnografi izlemi',
      },
      {
        agent: 'Nöraksiyel / Periferik Rejyonal Bloklar',
        detail: 'Ağır distoni/koreoatetoz nedeniyle uyanık uygulama zordur ve ekstremite uyuşukluğu nadiren self-mutilasyonu tetikleyebilir.',
        alternative: 'Genel anestezi + sistemik opioid-sparing multimodal rejim (periferik blok düşünülürse uyuşukluk döneminde koruyucu atel/gözlem şart!)',
      },
    ],
    preferred: [
      {
        agent: 'Midazolam / Deksmedetomidin (Anksiyoliz & Distoni Yatıştırma) + Propofol + Sevofluran / Desfluran',
        detail: 'Stres ve distoniyi baskılayarak travmasız indüksiyon ve sakin, self-mutilasyonsuz uyanma sağlar.',
      },
      {
        agent: 'Remifentanil / Fentanil + Rokuronyum (+ Sugammadeks) veya Sisatrakuryum + Ondansetron + Parasetamol',
        detail: 'Renal/nöromusküler açıdan öngörülebilir, antidopaminerjik içermeyen güvenli genel anestezi omurgasıdır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Allopurinol (Hiperürisemi & Nefrolitiazis Koruması)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Sabah az suyla alınır ve oral alım başlar başlamaz kesintisiz sürdürülür',
        rationale: 'Ürik asit kristalleşmesini, obstrüktif nefrolitiazisi ve gut atağını önler.',
      },
      {
        drugClass: 'Baklofen / Benzodiazepinler (Diazepam) / Gabapentin (Distoni & Spastisite Tedavisi)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM (ANİ KESİM = DİSTONİK FIRTINA!)',
        timing: 'Sabah normal doz alınır; intratekal baklofen pompası varsa koter/MRG güvenliği ve pompa devamı doğrulanır',
        rationale: 'Baklofen veya BZD’nin ani kesilmesi hayatı tehdit eden distonik fırtına, rabdomiyoliz ve çekilme nöbeti tetikler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Obstrüktif Üropati / Ürik Asit Taşı Anürisi, Ağır Hiperkalemi / Dekompanse ABH veya Aktif Aspirasyon Pnömonisi',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Önce Ürolojik Dekompresyon / Renal & Solunum Optimizasyonu',
      detail: 'Obstrüktif nefrolitiazis ve aktif aspirasyon pnömonisi perioperatif morbiditeyi dramatik artırır (acil taş drenajı hariç!).',
    },
    {
      condition: 'Stabil Lesch-Nyhan Sendromu (Allopurinol & Antispastikler Devam · eGFR/Hb Kontrol Edilmiş · Koruyucu Ateller Hazır)',
      decision: 'proceed',
      decisionLabel: 'OrphanAnesthesia (ORPHA:510) Protokolüyle Güvenle Devam',
      detail: 'Aile iş birliği, güçlü anksiyoliz, ETT/VL, agresif hidrasyon ve post-op sürekli apne izlemiyle güvenle yönetilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Self-mutilasyon paterni (dudak/dil/parmak ısırma, kullandığı özel el/dirsek atelleri ve ağız koruyucusu!), distoni/opistotonus şiddeti, disfaji/GÖRH/aspirasyon öyküsü, ağız açıklığı/diş durumu ve önceki ürik asit taşı/KBH atakları aileyle birlikte ayrıntılı öğrenilir.',
        'Hastaya konuşurken sakin, saygılı ve açıklayıcı bir dil kullanılır (bilişsel anlama çoğu zaman konuşma/motor engelden çok daha iyidir!).',
      ],
      diagnosticsAndLabs: [
        'Tam kan (folata dirençli megaloblastik anemi!), kreatinin/eGFR, üre, elektrolitler (K⁺, HCO₃⁻!), serum ürik asit, tam idrar tahlili (pH, ürat kristalleri, enfeksiyon!) ve aspirasyon/skolyoz şüphesinde akciğer grafisi + EKG.',
      ],
      optimizationAndConsults: [
        'Allopurinol ve antispastikler (Baklofen, Diazepam, Gabapentin) sabah verilir; açlık süresi en aza indirilir; premedikasyonda güçlü anksiyoliz (oral/IV Midazolam veya intranazal Deksmedetomidin) ile aile eşliğinde sakin indüksiyon planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezi + ETT (yüksek aspirasyon ve distoni nedeniyle SGA yerine ETT!). Propofol + Sevofluran/Desfluran + Remifentanil/Fentanil + Rokuronyum/Sisatrakuryum + Deksmedetomidin. Diş cerrahisinde ağız içi lokal sinir bloğu yapılmaz!',
      ],
      monitoringAndAccess: [
        'Ağır distoni/koreoatetoz nedeniyle IV erişim zorsa inhalasyon (Sevofluran) indüksiyonu altında USG kılavuzluğunda IV açılabilir (aspirasyon riski dengelenerek!). Standart 5-derivasyon EKG, SpO₂, EtCO₂, kantitatif TOF, çekirdek ısı ve uzun vakada idrar çıkışı/pH izlemi.',
      ],
      airwayManagement: [
        'Dudak/ağız skarı (mikrostomi), eksik dişler ve servikal distoni açısından 1. basamak videolaringoskopi + küçük boyutlu ETT’ler hazır; entübasyon sonrası gastrik dekompresyon (hava/sekresyon) ve göz/dudak koruması sağlanır.',
      ],
      inductionAndMaintenance: [
        'Süksinilkolin, Ketamin ve Metoklopramid/Droperidol ✕! Agresif övolemik dengeli kristalloid (idrar ≥ 1 mL/kg/saat; asidoz ve laktat artışından kaçın!); PONV profilaksisi Ondansetron + Deksametazon ile yapılır.',
      ],
      ventilationFluidPosition: [
        'Distonik kontraktürler, skolyoz ve opistotonus nedeniyle tüm eklemler, baş-boyun ve bası noktaları jel pedlerle özenle desteklenir; normotermi (≥ 36,5 °C) korunur.',
      ],
      emergenceAndExtubation: [
        'Uyanmadan ÖNCE hastanın koruyucu el/dirsek atelleri takılır ve ağza yumuşak ısırık bloğu yerleştirilir! Deksmedetomidin desteğiyle ağrısız, sakin, kantitatif TOF ≥ 0,95 ve tam uyanık ekstübasyon yapılır (ekstübasyon sonrası laringospazm/apne için hazırlıklı ol!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Ani beklenmedik santral apne, üst hava yolu obstrüksiyonu ve laringospazm riski nedeniyle hasta postoperatif en az 24 saat sürekli SpO₂, solunum hızı ve mümkünse kapnografi izleminde (HDU/pediatrik yakın gözlem) tutulur; aile erken dönemde başucuna alınır (anksiyete ve self-mutilasyonu belirgin azaltır!).',
      ],
      analgesiaStrategy: [
        'NSAİİ ✕! Saatli Parasetamol + Deksmedetomidin/düşük doz titre kısa etkili opioid (solunum/apne izlemi altında!). Ağrının yetersiz tedavisi distonik fırtına ve self-mutilasyonu doğrudan tetikler.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Allopurinol, Baklofen/Diazepam ve iyi oral/IV hidrasyon en erken dönemde sürdürülür; idrar çıkışı ve kreatinin (obstrüktif üropati/ABH!) takip edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'lesch-nyhan-dental-and-self-mutilation',
      title: 'Diş / Ağız Cerrahisi & Self-Mutilasyon Koruma Protokolü (OrphanAnesthesia)',
      badge: 'Self-Mutilasyon',
      tone: 'rose',
      items: [
        'Neden Diş Çekimine Gelirler?: Klasik Lesch-Nyhan hastalarının büyük kısmı ağır dudak/dil/parmak ısırma yaralanmalarını önlemek amacıyla çoklu diş çekimi veya özel ağızlık (mouthguard) takılması için tekrarlayan genel anesteziye girer.',
        'Oral Lokal Blok Yasağı: Mandibular, mental veya lingual sinir blokları ağız içinde saatlerce ağrısız uyuşukluk bırakır; hasta uyanınca uyuşuk dudağını veya dilini farkında olmadan ağır biçimde parçalayabilir → lokal sinir bloğu yerine sistemik multimodal analjezi (Parasetamol + Deksmedetomidin + kısa etkili opioid + Deksametazon) kullanılır!',
        'Uyanma Ritüeli: (1) Hastanın kendi koruyucu dirsek/el atellerini ekstübasyondan ÖNCE tak, (2) Dudak/dil ısırmayı önleyen yumuşak ısırık bloğu hazırla, (3) Deksmedetomidinle sakin uyanma sağla, (4) PACU’da ebeveyni/bakım vereni hemen hastanın yanına al!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Postoperatif Akut Distonik Fırtına / Self-Mutilasyon Atağı vs Ani Santral Apne / Laringospazm Krizi',
    subtitle: 'İlk 60 Saniyede Hava Yolu Kurtarma, Güvenli Sedasyon ve Fiziksel Koruma',
    triggers: [
      'Yanlışlıkla Metoklopramid/Droperidol/Haloperidol veya Ketamin verilmesi ya da Baklofen/BZD’nin atlanması (distonik fırtına!)',
      'Ağrı, korku veya oral uyuşukluk sonrası şiddetli dudak/dil ısırma ve kanama',
      'Ekstübasyon sonrası ani santral apne, üst hava yolu obstrüksiyonu veya laringospazm',
    ],
    recognition: [
      'DİSTONİK FIRTINA / SELF-MUTİLASYON: Şiddetli opistotonus, kontrolsüz eklem kasılması, taşikardi, terleme, dudak/dil ısırma ve ağız içi kanama (uzarsa rabdomiyoliz/hiperkalemi!).',
      'APNE / LARİNGOSPAZM: Ani sessiz solunum durması, inspiratuar stridor, hızlı SpO₂ düşüşü ve bradikardi.',
    ],
    immediateSteps: [
      '1. ANİ APNE / LARİNGOSPAZM İSE: Derhal %100 O₂ + çene itme (jaw thrust) + CPAP (Larson manevrası) uygula; çözülmüyorsa Süksinilkolin YERİNE Propofol (0,5–1 mg/kg) veya Rokuronyum (+ Sugammadeks) ile güvenli ventilasyon/entübasyon sağla!',
      '2. DİSTONİK FIRTINA / SELF-MUTİLASYON İSE: Önce koruyucu atelleri takıp ağız içi yumuşak ısırık bloğuyla dudak/dili koru; ardından IV Midazolam (0,05–0,1 mg/kg titre) veya Deksmedetomidin + (antidopaminerjik verildi ise!) IV Difenhidramin/Biperiden uygula; ağrıyı tedavi et ve CK/K⁺/hidrasyonu kontrol et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Anestezi Acilleri: Zor Hava Yolu & Laringospazm Kurtarma Protokolünü Aç',
  },
  quickChecklist: [
    'Lesch-Nyhan fenotipi (LND vs HND vs HRH), self-mutilasyon paterni, özel koruyucu el/dirsek atelleri ve ağız koruyucusu aileyle doğrulandı',
    'Tam kan (megaloblastik anemi!), eGFR/K⁺, ürik asit ve idrar tahlili görüldü; Allopurinol ve Baklofen/Diazepam sabah devam edildi',
    'Süksinilkolin, Ketamin, Metoklopramid/Droperidol/Haloperidol, NSAİİ ve ağız içi lokal sinir blokları kesinlikle dışlandı',
    'Yüksek aspirasyon ve dudak skarı/opistotonus için ETT + 1. basamak VL hazır; güçlü anksiyoliz (Midazolam/Deksmedetomidin) ve agresif hidrasyon planlandı',
    'Ekstübasyon öncesi koruyucu atel + yumuşak ısırık bloğu, kantitatif TOF ≥ 0,95 ve post-op ≥ 24 saat sürekli SpO₂/apne izlemi ayarlandı',
  ],
  contextualLinks: [
    {
      label: 'Gut & Hiperürisemi (Erişkin Ürat Metabolizması · Allopurinol · Pembe İdrar)',
      href: '#arac=comorbidities&sub=gout',
      badge: 'Endokrin',
    },
    {
      label: 'Tortikolis & Servikal Distoni (Ekstrapiramidal Distoni & Antidopaminerjik Yasağı)',
      href: '#arac=comorbidities&sub=torticollis',
      badge: 'Nöroloji',
    },
    {
      label: 'Deksmedetomidin Protokolü (Anksiyoliz & Self-Mutilasyonsuz Sakin Uyanma)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Midazolam Protokolü (Distoni & Preoperatif Anksiyoliz)',
      href: '#tedavi=midazolam',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (Güvenli İndüksiyon & Ürikozüri / Hidrasyon)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Süksinilkolin Alternatifi Rokuronyum Derlenmesi)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Zor Hava Yolu & DAS Plan A–D',
      href: '#arac=infographics&sub=difficult-airway-das',
      badge: 'Hava Yolu',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia (DGAI). Anaesthesia recommendations for patients suffering from Lesch-Nyhan Syndrome (ORPHA:510). 2016 / Updated Consensus.',
      type: 'orphan',
      note: 'Self-mutilasyon koruması, ağız içi lokal blok yasağı, Süksinilkolin/Ketamin/antidopaminerjik yasağı, aspirasyon/VL ve post-op ani apne izlemi.',
    },
    {
      citation:
        'Larson LO, Wilkins RG. Anesthesia and the Lesch-Nyhan syndrome. Anesthesiology. 1985;63(2):197–199 & Salhotra R, Sharma C, Tyagi A, et al. Anesthetic management of a patient with Lesch-Nyhan syndrome. J Anaesthesiol Clin Pharmacol. 2012.',
      type: 'textbook',
      note: 'Ürik asit nefrolitiazisi, Propofol ürikozürisi, Allopurinol/antispastik devamı ve dental cerrahi uyanma stratejisi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Inborn Errors of Purine Metabolism (Lesch-Nyhan Syndrome) & Jinnah HA et al. Lesch-Nyhan Disease Clinical Spectrum. Brain. 2006.',
      type: 'textbook',
      note: 'HGPRT eksikliği fenotipleri (LND/HND/HRH), folata dirençli megaloblastik anemi ve ani beklenmedik ölüm riski.',
    },
  ],
};
