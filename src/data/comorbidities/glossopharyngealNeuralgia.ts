import { ComorbidityDefinition } from '../../types/comorbidities';

export const glossopharyngealNeuralgia: ComorbidityDefinition = {
  id: 'glossopharyngeal-neuralgia',
  name: 'Glossofaringeal Nevralji — GPN (Vago-Glossofaringeal Asistoli / Senkop, Faringeal Tetik, Karbamazepin & MVD Cerrahisi)',
  englishName: 'Glossopharyngeal Neuralgia',
  shortCode: 'Glossofaringeal Nevralji (GPN)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler'],
  isOrphan: true,
  orphaCode: 'ORPHA:221046',
  aliases: [
    'Glossopharyngeal Neuralgia',
    'Glossofaringeal Nevralji',
    'Vagoglossofaringeal Nevralji',
    'GPN',
    '9. Kraniyal Sinir Nevraljisi',
    'IX. Kraniyal Sinir',
    'Mikrovasküler Dekompresyon',
    'MVD',
    'Eagle Sendromu',
    'ORPHA:221046',
  ],
  tags: [
    {
      label: 'Vago-Glossofaringeal Refleks (%10–15): Ağrı / Laringoskopi / Farenks Uyarısıyla Ani Bradikardi, 5–15 sn Asistoli & Senkop!',
      tone: 'rose',
    },
    {
      label: 'İndüksiyon Öncesi Transkutanöz Pacing Pedleri + Çekili IV Atropin & Topikal Faringeal Lidokain Hazır!',
      tone: 'amber',
    },
    {
      label: 'Karbamazepin / Okskarbazepin: Preop Hiponatremi (SIADH) + CYP450 İndüksiyonu (NMB Direnci → TOF!) · Kesme!',
      tone: 'indigo',
    },
    {
      label: 'Posterior Fossa MVD: Venöz Hava Embolisi (VAE), IX–X Traksiyon Asistolisi, EMG (NMB Kısıtı) & Post-Op Disfaji · ORPHA:221046',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'ICHD-3 · Orphanet (ORPHA:221046) · EAN · Stoelting’s 8e',
  summary:
    'Glossofaringeal Nevralji (GPN — ORPHA:221046), 9. kraniyal sinir dağılımında (dil kökü, tonsiller fossa, farenks, kulak içi) yutkunma, konuşma, öksürme veya farenks dokunmasıyla tetiklenen elektrik çarpması benzeri şiddetli paroksismal ağrı sendromudur. Trigeminal nevraljiden farklı olarak Hering siniri–NTS–vagus refleks arkı üzerinden hastaların %10–15’inde ağrı atağına veya laringoskopi/aspirasyon uyarısına ani derin bradikardi, 5–15 saniyelik asistoli, hipotansiyon ve senkop eşlik edebildiğinden doğrudan yaşamı tehdit eden kardiyovasküler bir anestezi riski taşır.',
  redFlagBanner: {
    title: 'Glossofaringeal Nevraljide (GPN · ORPHA:221046) 5 Kritik Anestezi Tuzağı',
    message:
      '1) Vago-glossofaringeal refleks asistolisi ve senkop: Yutkunma, laringoskopi, orofaringeal aspirasyon veya cerrahi traksiyon şiddetli ağrı atağıyla birlikte ani bradikardi, tam AV blok, 5–15 saniye asistoli ve derin hipotansiyon tetikleyebilir; senkop/bradikardi öyküsü olan her hastada indüksiyon öncesi transkutanöz pacing pedleri yapıştırılır ve çekili IV Atropin + direkt vazopresör hazır tutulur. 2) Uyanık faringeal manipülasyon yasağı ve topikal Lidokain koruması: Uyanık veya yüzeyel anestezi altında yapılan orofaringeal aspirasyon ve laringoskopi kriz başlatır; derin indüksiyon/analjezi ve farenks/tonsiller bölgeye topikal Lidokain (veya IV Lidokain) uygulanır. 3) Karbamazepin ve Okskarbazepin tuzakları: Kronik antiepileptikler ameliyat sabahı kesilmez; ancak preoperatif hiponatremi (SIADH — Na⁺ < 130 mEq/L!) ve CYP450 indüksiyonuna bağlı steroid NMB direnci/kısa etki süresi (Rokuronyum/Vekuronyum → TOF!) mutlaka göz önünde bulundurulur. 4) Sekonder baş-boyun malignitesi ve zor hava yolu: GPN’nin bir kısmı orofarenks/tonsil/nazofarenks tümörü veya Eagle sendromuna (uzamış stiloid) sekonderdir; preop KBB/MRG incelemesiyle gizli faringeal kitle ve zor hava yolu dışlanır. 5) Posterior fossa Mikrovasküler Dekompresyon (MVD) riskleri: Park-bench/oturur pozisyonda venöz hava embolisi (VAE), beyin sapı/IX–X sinir traksiyon asistolisi, intraoperatif kraniyal sinir EMG nedeniyle NMB kısıtlaması ve postoperatif disfaji/vokal kord parezisi için yakın takip şarttır.',
  },
  cockpitHighlights: [
    {
      label: 'Vagal Asistoli Riski',
      value: 'Pacing Pedleri + Atropin Hazır!',
      detail: 'Hering → NTS → Vagus arkı! Ağrı/laringoskopi anında 5–15 sn asistoli & hipotansiyon! İndüksiyon öncesi pad + çekili Atropin/VP!',
      tone: 'rose',
    },
    {
      label: 'Faringeal Tetik Koruması',
      value: 'Derin İndüksiyon + Topikal Lidokain',
      detail: 'Uyanık orofaringeal aspirasyon/laringoskopi ✕! Derin analjezi + topikal/IV Lidokain ile tonsiller-faringeal refleksi baskıla!',
      tone: 'amber',
    },
    {
      label: 'Karbamazepin / OXC',
      value: 'Na⁺ (SIADH) · NMB Direnci (TOF!)',
      detail: 'Ameliyat sabahı kesme! Preop sodyum/hemogram/KCFT bak; CYP450 indüksiyonu Rokuronyum süresini kısaltır → kantitatif TOF!',
      tone: 'indigo',
    },
    {
      label: 'MVD Posterior Fossa',
      value: 'VAE · IX–X EMG (TIVA) · Disfaji',
      detail: 'MVD’de invaziv arter, prekordiyal Doppler/EtCO₂ (VAE!), EMG için entübasyon sonrası NMB’siz TIVA ve post-op yutma/ses izlemi!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Vago-Glossofaringeal Refleks Arkı & Kardiyak Senkop Mekanizması: Klasik GPN sıklıkla posterior inferior serebellar arterin (PICA) 9. kraniyal sinir kök çıkış bölgesine (root entry zone) basısıyla gelişir. Glossofaringeal sinirin duyusal dallarıyla karotis sinüs baroreseptör afferentlerini (Hering siniri) taşıyan lifler ortak nukleus traktus solitarius’a (NTS) döküldüğünden, şiddetli ağrı deşarjı efaptik çapraz uyarıyla dorsal vagal motor çekirdeği ateşler → ani sinüs arresti/AV blok (5–15 sn asistoli!) ve sempatik inhibisyon (vazodepresör hipotansiyon + senkop).',
    'Sekonder GPN Nedenleri (Preoperatif Hava Yolu & MRG Şartı!): Vakaların önemli bir kısmı serebellopontin köşe tümörü, orofarenks/tonsiller/dil kökü kanseri, parafaringeal apse, Eagle sendromu (uzamış/kalsifiye stiloid çıkıntı) veya multipl skleroza bağlıdır. Özellikle baş-boyun tümörüne sekonder GPN’de zor hava yolu, kanama ve karotis invazyonu riski eşlik eder.',
    'Kronik İlaçların Anestezik Etkileri: 1. basamak tedavi olan Karbamazepin ve Okskarbazepin, SIADH yoluyla belirgin hiponatremiye (Na⁺ < 130 mEq/L → nöbet/beyin ödemi!), lökopeni/trombositopeniye ve güçlü hepatik CYP450 indüksiyonuyla Rokuronyum/Vekuronyum ile Fentanil metabolizmasının hızlanmasına (daha kısa NMB süresi ve artmış doz gereksinimi!) yol açar.',
    'Mikrovasküler Dekompresyon (MVD) & İntraoperatif Kraniyal Sinir Duyarlılığı: İlaçlara dirençli GPN’de küratif cerrahi olan retrosigmoid MVD sırasında PICA diseksiyonu ve IX–X. sinir traksiyonu anlık şiddetli bradikardi/asistoli veya ani hipertansiyon yaratabilir; cerrahi sonrası geçici/kalıcı disfaji, öğürme refleksi kaybı, vokal kord parezisi ve sessiz aspirasyon en önemli postoperatif komplikasyonlardır.',
  ],
  severityClassification: {
    title: 'Glossofaringeal Nevralji (GPN — ICHD-3) Klinik Fenotipleri ve Perioperatif Risk',
    rows: [
      {
        stage: 'Klasik GPN — Kardiyak Senkop / Bradikardi Öyküsü Yok',
        criteria:
          'Yutkunma/konuşma ile tetiklenen izole faringeal/kulak ağrısı; Karbamazepin/Okskarbazepin ile kontrollü; senkop/asistoli öyküsü yok.',
        anestheticImplication:
          'Antiepileptik devam + preop Na⁺/EKG kontrolü; laringoskopi öncesi derin analjezi + topikal/IV Lidokain; çekili Atropin hazır; NMB’de TOF izlemi!',
      },
      {
        stage: 'Vagoglossofaringeal Nevralji — Senkop / Bradikardi / Asistoli Eşlikli (Yüksek Risk!)',
        criteria:
          'Ağrı ataklarıyla eşzamanlı ≥ 3 sn sinüs arresti, AV blok, şiddetli hipotansiyon veya senkop öyküsü (bazı hastalarda kalıcı DDD kalp pili bulunur).',
        anestheticImplication:
          'EN YÜKSEK RİSK! Pilsiz hastada indüksiyon öncesi transkutanöz pacing pedleri + invaziv arter hattı + çekili Atropin/Fenilefrin/Noradrenalin; uyanık faringeal aspirasyon kesinlikle ✕!',
      },
      {
        stage: 'Sekonder GPN (Orofarenks / Kafa Tabanı Tümörü veya Eagle Sendromu)',
        criteria:
          'Altta yatan faringeal/tonsiller/serebellopontin kitle veya uzamış stiloid çıkıntı; kalıcı duyu kaybı veya disfaji eşlik edebilir.',
        anestheticImplication:
          'Zor hava yolu ve tümör kanaması hazırlığı (videolaringoskopi / uyanık fiberoptik gerekiyorsa yoğun topikal Lidokain + Atropin/pacing koruması!) + preop MRG/KBB değerlendirmesi!',
      },
      {
        stage: 'Posterior Fossa MVD Cerrahisine Alınan Dirençli GPN',
        criteria:
          'Retrosigmoid kraniyektomi ile IX–X. sinir vasküler dekompresyonu (lateral park-bench veya oturur pozisyon).',
        anestheticImplication:
          'İnvaziv arter + SVK + prekordiyal Doppler (oturur/yarı otururda VAE!), IX–X EMG/BAEP için NMB’siz Propofol/Remifentanil TIVA, cerrahi bradikardiye anlık müdahale ve post-op YBÜ/yutma değerlendirmesi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Senkop / Bradikardi Öyküsünde İndüksiyon Öncesi Pacing Pedleri & Çekili Atropin!',
      content:
        'Vagoglossofaringeal nevralji hastasında ağrı veya laringoskopi anında 5–15 saniyelik asistoli gelişebilir. Kalıcı pili olmayan senkoplu/bradikardili her hastada indüksiyon öncesi transkutanöz pacing pedleri yapıştırılır ve test edilir; çekili IV Atropin (0,5–1 mg), Fenilefrin/Noradrenalin ve MVD veya yüksek riskli vakalarda indüksiyon öncesi invaziv arter hattı hazır bulundurulur.',
    },
    {
      number: 2,
      title: 'Faringeal Tetik Koruması — Derin İndüksiyon + Topikal / IV Lidokain!',
      content:
        'GPN’nin tetik bölgesi tam olarak laringoskopi, endotrakeal tüp ve orofaringeal aspirasyonun dokunduğu tonsiller fossa ve dil köküdür. Uyanıkken veya yüzeyel anestezide faringeal aspirasyon ve airway yerleştirilmesi şiddetli ağrı + vagal asistoli başlatır → derin indüksiyon (Propofol + Remifentanil/Fentanil + IV Lidokain 1,5 mg/kg), orofarenkse topikal Lidokain spreyi ve sakin derin/kontrollü ekstübasyon uygulanır.',
    },
    {
      number: 3,
      title: 'Karbamazepin / Okskarbazepin — Sabah Devam Et, Preop Na⁺ (SIADH) ve NMB Direncini Kontrol Et!',
      content:
        'Kronik Karbamazepin, Okskarbazepin, Gabapentin, Pregabalin veya Baklofen ameliyat sabahı mutlaka verilir (ani kesilme dirençli ağrı ve senkop fırtınasını tetikler!). Preoperatif serum sodyum (Okskarbazepin’de %20–30 SIADH hiponatremisi!), tam kan ve KCFT görülür; Karbamazepin’in güçlü CYP450 indüksiyonu Rokuronyum/Vekuronyum süresini belirgin kısalttığından kantitatif TOF izlemi yapılır.',
    },
    {
      number: 4,
      title: 'Vagotonik İlaç Birikiminden & Neostigmin’den Kaçın (Rokuronyum + Sugammadeks!)',
      content:
        'Kardiyoinhibitör refleks eşiği düşük olduğundan yüksek doz Remifentanil + Deksmedetomidin + β-bloker birikimine ve NMB geri dönüşünde muskarinik bradikardi yapan Neostigmin’e dikkat edilir; mümkünse Rokuronyum + Sugammadeks (veya MVD’de entübasyon sonrası NMB’siz TIVA) seçilir.',
    },
    {
      number: 5,
      title: 'Posterior Fossa MVD Protokolü: EMG İçin NMB Kısıtı, VAE Koruması & Cerrahi İletişim',
      content:
        'MVD cerrahisinde kraniyal sinir (IX/X/XI) EMG ve BAEP izlemi yapıldığından entübasyon sonrası kas gevşetici sürdürülmez (Propofol + Remifentanil TIVA — volatil/N₂O hem BAEP’i hem VAE’yi kötüleştirir!). Cerrah 9–10. siniri diseke ederken nabız sesi açık tutulur; ani bradikardi/asistolide cerrah traksiyonu anında bırakır ve gerekirse IV Atropin uygulanır.',
    },
    {
      number: 6,
      title: 'Postoperatif Alt Kraniyal Sinir (IX–X) Muayenesi & Sessiz Aspirasyon Koruması',
      content:
        'Özellikle MVD veya radyofrekans rizotomi sonrası geçici 9–10. sinir ödemi disfaji, ses kısıklığı, vokal kord paralizisi ve sessiz aspirasyon oluşturabilir → tam uyanık ekstübasyon yapılır, ilk oral alımdan önce yatak başı yutma ve ses değerlendirmesi tamamlanır ve post-op ilk 24 saat telemetri/nöro-YBÜ’de izlenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı & İletim (Vago-Glossofaringeal Asistoli Koruması)',
      direction: 'up',
      target: 'KH ≥ 60 atım/dk · Ani Bradikardi / Asistoli Sıfır Tolerans (Pacing Pedleri + Atropin!)',
      rationale: 'Faringeal uyarı veya IX–X. sinir traksiyonu saniyeler içinde 5–15 saniyelik sinüs arresti veya tam AV blok tetikleyebilir.',
    },
    {
      parameter: 'Kan Basıncı & Serebral Perfüzyon',
      direction: 'stable',
      target: 'OAB 65–85 mmHg (MVD’de Cerrahi Kanama / Beyin Sapı Perfüzyon Dengesi!)',
      rationale: 'Ağrı atağında vazodepresör çöküş kadar beyin sapı manipülasyonunda ani hipertansif sıçramalar da görülebilir.',
    },
    {
      parameter: 'Serum Sodyum & Elektrolitler (Karbamazepin / Okskarbazepin SIADH!)',
      direction: 'stable',
      target: 'Na⁺ ≥ 132–135 mEq/L · K⁺ ≥ 4,0 mEq/L · Normokapni (PaCO₂ 35–40 mmHg)',
      rationale: 'Hiponatremi beyin ödemi ve nöbet eşiğini düşürür; hipokalemi bradiaritmi/ektopi riskini artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Uyanık / Yüzeyel Anestezide Orofaringeal Aspirasyon & Topikalsiz Sert Laringoskopi',
        detail: 'Tonsiller fossa ve dil kökü tetik noktasını doğrudan uyararak şiddetli ağrı paroksizmi, bradikardi ve asistoli başlatır.',
        alternative: 'Derin indüksiyon + IV/topikal Lidokain + nazik videolaringoskopi; ekstübasyon öncesi derin planda nazik aspirasyon',
      },
      {
        agent: 'Neostigmin (NMB Geri Döndürmede) & Tekrarlanan Süksinilkolin Dozları',
        detail: 'Muskarinik vagal uyarıyla vago-glossofaringeal bradikardi ve sinüs arresti eşiğini düşürür.',
        alternative: 'Rokuronyum + kantitatif TOF + Sugammadeks (MVD’de entübasyon sonrası NMB’siz TIVA)',
      },
      {
        agent: 'N₂O (Azot Protoksit — Özellikle MVD Posterior Fossa Cerrahisinde!)',
        detail: 'Venöz hava embolisi (VAE) hacmini hızla büyütür ve pnömosefali/KİB artışına yol açar.',
        alternative: 'O₂/Hava ile Propofol + Remifentanil TIVA',
      },
    ],
    caution: [
      {
        agent: 'Steroid Yapılı Non-Depolarizan NMB’ler (Rokuronyum / Vekuronyum — Karbamazepin Alanlarda!)',
        detail: 'Kronik Karbamazepin güçlü CYP450/enzim indüksiyonuyla Rokuronyum/Vekuronyum’a direnç ve belirgin kısalmış etki süresi oluşturur.',
        alternative: 'Kantitatif TOF kılavuzluğunda titrasyon veya metabolizması enzim indüksiyonundan etkilenmeyen Sisatrakuryum (EMG yoksa)',
      },
      {
        agent: 'Deksmedetomidin + Yüksek Doz Remifentanil + Kronik β-Bloker Kombinasyonu',
        detail: 'Aditif bradikardi yaparak vago-glossofaringeal asistoli eğilimini artırabilir.',
        alternative: 'Çekili Atropin/Glikopirolat ve pacing pedleri eşliğinde dengeli doz titrasyonu',
      },
      {
        agent: 'Kronik Karbamazepin / Okskarbazepin’de Hipotonik IV Sıvılar',
        detail: 'Mevcut SIADH eğilimini derinleştirerek akut semptomatik hiponatremiye ve nöbete yol açabilir.',
        alternative: 'İzotonik dengeli kristalloid veya %0,9 NaCl + seri sodyum kontrolü',
      },
    ],
    preferred: [
      {
        agent: 'Propofol + Remifentanil (veya Fentanil) TIVA + IV / Topikal Lidokain',
        detail: 'Faringeal refleksi derinlemesine baskılar; MVD cerrahisinde EMG/BAEP izlemiyle tam uyumludur ve VAE riskinde N₂O gerektirmez.',
      },
      {
        agent: 'Çekili IV Atropin (0,5–1 mg) + Fenilefrin / Noradrenalin + Transkutanöz Pacing Pedleri',
        detail: 'Vago-glossofaringeal asistoli ve vazodepresör çöküşü saniyeler içinde karşılar.',
      },
      {
        agent: 'Rokuronyum + Kantitatif TOF + Sugammadeks (EMG Gerekmeyen Cerrahilerde)',
        detail: 'Neostigmin kaynaklı vagal bradikardi olmadan güvenilir nöromusküler derlenme sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Karbamazepin, Okskarbazepin, Gabapentin, Pregabalin, Lamotrijin & Baklofen',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM (ANİ KESME = AĞRI + ASİSTOLİ FIRTINASI!)',
        timing: 'Sabah az suyla devam edilir; postoperatif ilk saatlerde sürdürülür (MVD küratifse nöroloji kontrolünde yavaşça azaltılır)',
        rationale: 'Ani kesilme dirençli nevralji ataklarını ve eşlik eden senkop/asistoli krizlerini tetikler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Sık Asistoli/Senkoplu Kontrolsüz Vagoglossofaringeal Nevralji (Acil Olmayan Non-MVD Elektif Cerrahi — Kardiyoloji / Nöroloji Optimizasyonu Yoksa)',
      decision: 'defer',
      decisionLabel: 'Elektif Non-MVD Cerrahiyi Ertele — Nöroloji (İlaç / MVD) & Kardiyoloji (Geçici/Kalıcı Pil) Değerlendirmesi',
      detail: 'Medikal kontrol veya pacing güvencesi sağlanmadan elektif non-MVD cerrahiye girmek önlenebilir perioperatif arrest riski taşır.',
    },
    {
      condition: 'Ağır Semptomatik Hiponatremi (Karbamazepin/Okskarbazepin SIADH: Na⁺ < 125–128 mEq/L)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Kontrollü Sodyum Düzeltmesi (Osmotik Demiyelinizasyon Korumasıyla)',
      detail: 'Derin hiponatremi perioperatif beyin ödemi, deliryum ve nöbet riskini keskin biçimde artırır.',
    },
    {
      condition: 'Stabil GPN veya Planlı MVD Cerrahisi (Na⁺ / EKG Normal, Antiepileptik Devam, Pacing Pedleri + Atropin + Topikal Lidokain Hazır)',
      decision: 'proceed',
      decisionLabel: 'Pacing Pedleri, Faringeal Lidokain Koruması ve Vagal Refleks Hazırlığıyla Devam',
      detail: 'Doğru monitörizasyon ve cerrahi iletişimle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Ağrı ataklarının tetik noktası (yutkunma, konuşma, sol/sağ tonsiller bölge), eşlik eden bradikardi/asistoli/senkop öyküsü, kalıcı pacemaker varlığı, sekonder neden (baş-boyun tümörü, Eagle sendromu, MS) ve kronik ilaçlar (Karbamazepin, Okskarbazepin, Gabapentin, Baklofen) ayrıntılı sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Serum sodyum ve elektrolitler (SIADH hiponatremisi!), hemogram ve KCFT (Karbamazepin kemik iliği/karaciğer etkisi), 12-derivasyon EKG (bazal bradikardi, PR/AV blok); sekonder şüphede beyin+boyun MRG ve KBB hava yolu incelemesi.',
      ],
      optimizationAndConsults: [
        'Senkop/asistoli öyküsü varsa kardiyoloji görüşü (transkutanöz pacing yeterli mi, geçici transvenöz/kalıcı DDD pil gerekli mi?); MVD cerrahisinde postoperatif nöro-YBÜ yatağı kesinleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Propofol + Remifentanil/Fentanil TIVA (özellikle MVD’de IX–X EMG/BAEP uyumu ve N₂O’suz VAE güvenliği için!). Non-MVD cerrahilerde dengeli Sevofluran da kullanılabilir (faringeal Lidokain + Sugammadeks ile).',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG (sesli nabız tonu açık!), senkoplu/bradikardili hastada indüksiyon öncesi transkutanöz pacing pedleri; MVD veya ağır senkopta indüksiyon öncesi invaziv arter hattı; oturur/yarı oturur MVD’de SVK + prekordiyal Doppler + EtCO₂ (VAE izlemi!) ve kantitatif TOF.',
      ],
      airwayManagement: [
        'Derin indüksiyon + IV Lidokain (1,5 mg/kg) + orofaringeal topikal Lidokain spreyi ile faringeal tetik baskılandıktan sonra nazik laringoskopi; sekonder orofarenks kitlesi varsa videolaringoskopi / uyanık fiberoptik hazırlığı.',
      ],
      inductionAndMaintenance: [
        'Çekili IV Atropin (0,5–1 mg) ve Fenilefrin/Noradrenalin her an hazır; izotonik sıvılarla sodyum korunur; MVD’de IX–X. sinir diseksiyonunda ani bradikardi/asistoliye karşı cerrahla anlık sesli iletişim sürdürülür.',
      ],
      ventilationFluidPosition: [
        'Normokapni ve övolemi; park-bench/oturur MVD pozisyonunda boyun venöz drenajının bozulmamasına (aşırı fleksiyon/rotasyon ✕!) ve VAE önlemlerine dikkat edilir.',
      ],
      emergenceAndExtubation: [
        'Öksürme ve faringeal aspirasyon refleksini minimize eden yumuşak uyanma (derin planda nazik aspirasyon, gerekirse düşük doz Remifentanil/Lidokain köprülemesi); MVD sonrası tam bilinç ve yutma/ses güvenliği doğrulanarak ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Vagoglossofaringeal senkop öyküsü olanlar ve MVD geçiren tüm hastalar en az 24 saat telemetri veya nöro-YBÜ’de sürekli EKG, KB, SpO₂ ve nörolojik izlemde tutulur.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (Parasetamol + lokal infiltrasyon + titre düşük doz opioid) ve kronik antiepileptiklerin kesintisiz devamı; şiddetli bulantı/öğürme GPN atağı tetikleyebileceğinden Ondansetron + Deksametazon profilaksisi.',
      ],
      delayedComplicationsAndResumeMeds: [
        'MVD sonrası ilk oral sıvı öncesi yatak başı yutma ve ses (vokal kord) değerlendirmesi zorunludur; geçici disfaji/ses kısıklığı gelişirse aspirasyon koruması ve KBB değerlendirmesi uygulanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'gpn-vs-csh-and-mvd-pearls',
      title: 'İki Klinik İnci: GPN vs Karotis Sinüs Sendromu & MVD’de İntraoperatif Asistoli',
      badge: 'GPN vs CSH · MVD',
      tone: 'rose',
      items: [
        'GPN vs Karotis Sinüs Sendromu (CSH): Her iki tabloda da Hering siniri → NTS → Vagus yoluyla ≥ 3–15 sn asistoli ve vazodepresör senkop görülür. Farkı: CSH’de tetikleyici dışarıdan boyun basısı/baş çevirmedir ve ağrı yoktur; GPN’de ise senkop her zaman şiddetli faringeal/kulak ağrısı atağıyla veya yutkunma/farenks dokunmasıyla başlar ve Karbamazepin/topikal Lidokain/MVD’ye yanıt verir.',
        'MVD Sırasında Ani Asistoli Kuralı: Cerrah 9–10. kraniyal siniri PICA’dan ayırırken monitörde ani bradikardi veya asistoli belirdiğinde ilk ve en etkili müdahale cerrahın mikro-enstrümanı derhal çekmesidir (çoğu kez 2–5 saniyede sinüs ritmi kendiliğinden döner!). Tekrarlıyorsa IV Atropin 0,5–1 mg uygulanır; dirençli asistolide derhal transkutanöz pacing başlatılır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif veya PACU’da Vago-Glossofaringeal Asistoli / Senkop Krizi Kurtarma',
    subtitle: 'Laringoskopi, Aspirasyon, Ağrı Atağı veya MVD Traksiyonunda İlk 30 Saniye',
    triggers: [
      'Uyanık/yüzeyel anestezide orofaringeal aspirasyon, laringoskopi veya yutkunma/öğürme',
      'MVD cerrahisinde 9–10. kraniyal sinir veya beyin sapı traksiyonu',
      'Ameliyat sabahı Karbamazepin/Okskarbazepin atlanması veya Neostigmin uygulaması',
    ],
    recognition: [
      'Şiddetli faringeal ağrı atağı veya hava yolu/cerrahi manipülasyon anında ani derin bradikardi (< 40/dk), tam AV blok veya 5–15 saniyelik asistoli + hızla çöken kan basıncı.',
    ],
    immediateSteps: [
      '1. İLK 5 SANİYE — UYARANI DERHAL KES: Laringoskopiyi, faringeal aspirasyonu veya MVD sinir traksiyonunu anında durdur; %100 O₂ ver ve anestezideyse derinliği hızla artır.',
      '2. BRADİKARDİ / ASİSTOLİ MÜDAHALESİ: Derhal IV Atropin (0,5–1 mg; maks 3 mg) uygula. Asistoli 10–15 saniyeden uzun sürüyorsa veya Atropin’e yanıt yoksa DERHAL transkutanöz pacing’i (70–80/dk, capture alana kadar akımı artır) başlat; dolaşım yoksa KPR + IV Adrenalin uygula.',
      '3. VAZODEPRESÖR HİPOTANSİYON & TEKRAR ÖNLEME: Hız dönse bile hipotansiyon sürüyorsa hızlı kristalloid + IV Fenilefrin/Noradrenalin uygula; farenks tetiğini susturmak için topikal/IV Lidokain ve gerekirse PACU’da IV Fosfenitoin/Levetirasetam + Nöroloji konsültasyonu planla.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-bradycardia',
    portalEmergencyLabel: 'İntraoperatif Bradikardi & Asistoli Protokolünü Aç',
  },
  quickChecklist: [
    'GPN etiyolojisi (klasik vs baş-boyun tümörü/Eagle), faringeal tetik noktası ve bradikardi/asistoli/senkop öyküsü belgelendi',
    'Kronik Karbamazepin/Okskarbazepin/Gabapentin ameliyat sabahı verildi; preop Na⁺ (SIADH!), hemogram, KCFT ve EKG doğrulandı',
    'Senkop/bradikardi öyküsünde indüksiyon öncesi transkutanöz pacing pedleri yapıştırıldı ve çekili IV Atropin + vazopresör hazırlandı',
    'Derin indüksiyon + topikal/IV Lidokain ile faringeal tetik baskılandı; Neostigmin yerine Sugammadeks (veya MVD’de EMG için NMB’siz TIVA) seçildi',
    'MVD cerrahisinde invaziv arter + VAE hazırlığı ve postoperatif 24 saat telemetri/nöro-YBÜ + yutma/ses değerlendirmesi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Karotis Sinüs Hipersensitivitesi — CSH (Vagal Asistoli & Transkutanöz Pacing İkizi)',
      href: '#arac=comorbidities&sub=carotid-sinus-hypersensitivity',
      badge: 'Kardiyo · Otonomi',
    },
    {
      label: 'İntraoperatif Bradikardi & Asistoli Acil Protokolü',
      href: '#arac=emergencies&sub=intraop-bradycardia',
      badge: 'Acil Kriz',
    },
    {
      label: 'Lidokain Protokolü (Faringeal Tetik & Laringoskopi Refleks Baskılama)',
      href: '#tedavi=lidocaine',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Vazodepresör Hipotansiyon Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Neostigmin Kaynaklı Vagal Asistoli Koruması)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Headache Classification Committee of the International Headache Society (IHS). The International Classification of Headache Disorders, 3rd Edition (ICHD-3) — Glossopharyngeal Neuralgia. Cephalalgia. 2018;38(1):1–211 & Orphanet (ORPHA:221046).',
      type: 'guideline',
      note: 'Klasik, sekonder ve idiyopatik glossofaringeal nevralji tanı kriterleri ve vagoglossofaringeal senkop/asistoli birlikteliği.',
    },
    {
      citation:
        'Ferrante L, Artico M, Nardacci B, et al. Glossopharyngeal Neuralgia with Cardiac Syncope. Neurosurgery. 1995;36(1):58–63 & Esaki T et al. Anesthetic Management of Glossopharyngeal Neuralgia with Syncope.',
      type: 'textbook',
      note: 'Vago-glossofaringeal refleks asistolisi mekanizması, preoperatif transkutanöz/geçici pacing, topikal Lidokain ve MVD sırasında sinir traksiyon bradikardisi yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Cranial Neuralgias & Posterior Fossa Microvascular Decompression.',
      type: 'textbook',
      note: 'Karbamazepin/Okskarbazepin SIADH hiponatremisi ve CYP450 NMB direnci, posterior fossa VAE izlemi, kraniyal sinir EMG ve postoperatif disfaji koruması.',
    },
  ],
};
