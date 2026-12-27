import { ComorbidityDefinition } from '../../types/comorbidities';

export const arrhythmogenicCardiomyopathy: ComorbidityDefinition = {
  id: 'arrhythmogenic-cardiomyopathy',
  name: 'Aritmojenik Kardiyomiyopati (ACM / ARVC · ORPHA:247)',
  englishName:
    'Arrhythmogenic Cardiomyopathy / Arrhythmogenic Right Ventricular Cardiomyopathy (ACM / ARVC · ORPHA:247) — Catecholamine-Triggered VT/VF, Epsilon Wave, Thin-Walled RV Protection & ICD',
  shortCode: 'Aritmojenik KMP (ACM / ARVC)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:247',
  aliases: [
    'Aritmojenik Kardiyomiyopati',
    'Aritmojenik Sağ Ventrikül Kardiyomiyopatisi',
    'Aritmojenik Sağ Ventrikül Displazisi',
    'Arrhythmogenic Cardiomyopathy',
    'ARVC',
    'ARVD',
    'ACM',
    'Epsilon Dalgası',
    'Desmozom',
    'PKP2',
    'DSP',
    'ORPHA:247',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:247) · Katekolaminle Tetiklenen Ölümcül VT/VF! (Epinefrin/Ketamin ✕!)', tone: 'rose' },
    { label: 'ICD Yönetimi & Yapışık Defibrilatör Pedleri! · Beta-Bloker / Sotalol / Amiodaron DEVAM', tone: 'amber' },
    { label: 'İnce Fibroyağlı RV Duvarı → Gereksiz Santral/PA Kateteri ✕ (Perforasyon!) · Düşük PEEP / PVR ↓', tone: 'indigo' },
    { label: 'ESC 2023 Kardiyomiyopati · HRS 2019 ARVC · OrphanAnesthesia (ORPHA:247)', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'ESC 2023 Kardiyomiyopati Kılavuzu · HRS 2019 ACM Uzlaşı Bildirisi · Orphanet / OrphanAnesthesia (ORPHA:247) · Stoelting’s 8e',
  summary:
    'Aritmojenik Kardiyomiyopati (ACM / ARVC; ORPHA:247), kardiyak desmozom genlerindeki mutasyonlarla (PKP2, DSP, DSG2, DSC2, JUP) başta sağ ventrikül (ve biventriküler/sol baskın formlarda sol ventrikül) miyokardının ilerleyici olarak fibroyağlı dokuyla yer değiştirdiği kalıtsal bir kardiyomiyopatidir. Genç erişkinlerde ve sporcularda ani kardiyak ölümün en önde gelen nedenlerindendir; EKG’de sağ prekordiyal (V1–V3) T negatifliği ve patognomonik Epsilon dalgası görülür. Perioperatif yönetimin beş mutlak kuralı vardır: (1) KATEKOLAMİN VE SEMPATİK FIRTINA YASAĞI — endojen stres (anksiyete, ağrı, yüzeyel anestezi, soğuk) veya eksojen beta-agonistler (Epinefrinli lokal anestezik, Ketamin, Dobutamin, İzoproterenol, Efedrin, Desfluran) anında refrakter LBBB morfolojili VT/VF fırtınası tetikler → anksiyoliz + Epinefrinsiz rejyonal veya Propofol TIVA + yüksek opioid; (2) ICD VE YAPIŞIK DEFİBRİLATÖR PEDLERİ — cihazsız veya ICD terapileri koter nedeniyle kapatılmış her hastada indüksiyon öncesi yapışık defibrilatör pedleri ve bipolar koter zorunludur; (3) ANTİARİTMİK & ELEKTROLİT KORUMASI — kronik Beta-bloker, Sotalol, Amiodaron veya Flekainid kesilmez, K⁺ ≥ 4,2 mEq/L ve Mg²⁺ > 2,2 mg/dL korunur (Sotalol/Amiodaron’da QTc izlemi!); (4) İNCE FİBROYAĞLI RV DUVARI VE PVR KORUMASI — sağ ventrikül duvarı ince ve anevrizmatik olduğundan gereksiz PA kateteri / agresif tel ilerletmesinden (RV perforasyonu!) ve yüksek PEEP/hipoksi/hiperkapniden (PVR ↑ → RV dilatasyonu + VT!) kaçınılır; (5) HİPOTANSİYONDA BETA-AGONİST YERİNE FENİLEFRİN / VAZOPRESİN (veya düşük doz Noradrenalin) tercih edilir.',
  redFlagBanner: {
    title: 'MUTLAK GÜVENLİK KURALLARI — KATEKOLAMİN / EPİNEFRİNLİ LOKAL / KETAMİN YASAĞI, YAPIŞIK PEDLER VE İNCE RV DUVAR KORUMASI',
    message:
      '1) KATEKOLAMİNLER (EPİNEFRİNLİ LOKAL ANESTEZİK, KETAMİN, DOBUTAMİN, İZOPROTERENOL, EFEDRİN, YÜZEYEL ANESTEZİ / AĞRI) ACM/ARVC’DE ANINDA ÖLÜMCÜL VT / VF FIRTINASI TETİKLER! 2) ICD’Sİ OLMAYAN VEYA KOTER NEDENİYLE ICD ŞOKU KAPATILAN HER HASTADA İNDÜKSİYON ÖNCESİ YAPIŞIK DEFİBRİLATÖR PEDLERİ VE BİPOLAR KOTER ZORUNLUDUR! 3) KRONİK BETA-BLOKER, SOTALOL, AMİODARON VE FLEKAİNİD AMELİYAT SABAHI ASLA KESİLMEZ; K⁺ ≥ 4,2 VE Mg²⁺ > 2,2 KORUNUR (SOTALOL/AMİODARON’DA QT UZATAN İLAÇLARDAN KAÇIN)! 4) İNCE FİBROYAĞLI RV DUVARI PERFORASYONA VE GERİLMEYE ÇOK KIRILGANDIR → GEREKSİZ PA KATETERİ / AGRESİF SANTRAL TEL İLERLETMESİ YASAK; DÜŞÜK PEEP, NORMOKSİ VE NORMOKAPNİ İLE RV’Yİ KORU! 5) HİPOTANSİYONDA İZOPROTERENOL / DOBUTAMİN YERİNE FENİLEFRİN VEYA VAZOPRESİN TERCİH ET!',
  },
  cockpitHighlights: [
    {
      label: 'Aritmi Koruması',
      value: 'Katekolamin ✕ · Yapışık Ped!',
      detail: 'Epinefrinli lokal, Ketamin, Dobutamin, Desfluran ✕! Anksiyoliz + TIVA/rejyonal + ICD/bipolar koter!',
      tone: 'rose',
    },
    {
      label: 'İlaçlar & Elektrolit',
      value: 'BB / Sotalol / Amiodaron ✓',
      detail: 'Asla kesme! K⁺ ≥ 4,2 · Mg²⁺ > 2,2 · Sotalol/Amiodaron kullananlarda QTc uzatan ilaç ✕!',
      tone: 'amber',
    },
    {
      label: 'İnce RV & PVR',
      value: 'PA Kateter ✕ · Düşük PEEP',
      detail: 'Fibroyağlı RV duvarı perforasyona kırılgan! Hipoksi, hiperkapni, N₂O ve yüksek PEEP VT + RV yetmezliği yapar.',
      tone: 'indigo',
    },
    {
      label: 'Hipotansiyon Seçimi',
      value: 'Fenilefrin / Vazopresin!',
      detail: 'Beta-agonist taşikardi/VT tetikler → saf vazopresörlerle MAP’ı koru! (İleri biventriküler KY’de EKO şart).',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Fibroyağlı İnfiltrasyon ve Re-Entry VT Devreleri: Desmozom bozukluğu mekanik stres altında (özellikle ince duvarlı sağ ventrikül "displazi üçgeni"nde) kardiyomiyosit ölümüne ve yerini yama şeklinde yağ-fibrozis dokusunun almasına yol açar. Canlı kas adacıkları arasındaki fibrozis bantları katekolamin deşarjıyla hızla aktive olan ölümcül re-entry VT/VF devreleri oluşturur.',
    'EKG İmzası: V1–V3 derivasyonlarında T dalgası inversiyonu (sağ dal bloğu olmadan, > 14 yaş), QRS sonundaki küçük çentik olan Epsilon dalgası (%20–30) ve sol dal bloğu (LBBB) morfolojili ventriküler ekstrasistol/VT ACM/ARVC’nin karakteristik bulgularıdır.',
    'İlerleyici Sağ Ventrikül ve Biventriküler Yetmezlik: Başlangıçta elektrik instabilitesi baskınken ileri evrelerde (özellikle DSP/FLNC sol-baskın veya biventriküler formlarda) RV dilatasyonu, ağır TY, RV apikal trombüsü ve biventriküler kalp yetmezliği gelişir.',
    'İnce RV Duvarı Perforasyon Riski: İncelmiş fibroyağlı sağ ventrikül serbest duvarı santral venöz kılavuz telin veya pulmoner arter kateterinin derine itilmesiyle mekanik perforasyon ve tamponada normal kalpten çok daha yatkındır.',
  ],
  severityClassification: {
    title: 'ACM / ARVC Klinik Evresine Göre Perioperatif Risk Profili',
    rows: [
      {
        stage: 'Gizli / Erken Aritmik Faz (Normal RV/LV Pompa, Sık PVC / NSVT veya Taşıyıcı)',
        criteria: 'EKO’da belirgin RV dilatasyonu yok veya hafif; ancak katekolaminle tetiklenen yüksek VT/VF riski!',
        anestheticImplication:
          'Normal EKO’ya aldanma! Tam katekolamin blokajı (anksiyoliz, TIVA/Epinefrinsiz rejyonal, yapışık pedler, K⁺ ≥ 4,2, Mg²⁺ > 2,2) zorunludur.',
      },
      {
        stage: 'Klasik Aritmik + Orta RV Dilatasyonu (ICD Mevcut, Sotalol / Amiodaron / BB Altında)',
        criteria: 'Tekrarlayan VT öyküsü, ICD mevcut, EKO’da RV dilatasyonu / bölgesel akinezi ve hafif-orta TY.',
        anestheticImplication:
          'ICD mıknatıs/programlama + yapışık pedler + bipolar koter + Sotalol/Amiodaron QTc kontrolü + düşük PEEP/PVR koruması + arter hattı.',
      },
      {
        stage: 'İleri Sağ veya Biventriküler Yetmezlik Fazı (Ağır RV Dilatasyonu / Düşük LVEF)',
        criteria: 'TAPSE < 14 mm, ağır TY, konjesyon, mural trombüs veya biventriküler LVEF < %40.',
        anestheticImplication:
          'Hem yüksek elektrik fırtınası hem akut RV/biventriküler yetmezlik riski! Elektifte kardiyoloji konseyi, indüksiyon öncesi arter hattı, TEE ve planlı post-op YBÜ.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Endojen ve Eksojen Katekolaminleri Sıfırla — Epinefrinli Lokal, Ketamin ve Beta-Agonist Yasak',
      content:
        'Anksiyete, ağrı, yüzeyel anestezi, soğuk titremesi, Epinefrinli lokal anestezik infiltrasyonu, Ketamin, Dobutamin, İzoproterenol, Efedrin ve hızlı Desfluran artışı ACM’de doğrudan VT/VF fırtınası tetikler. Pre-op anksiyoliz, derin opioidli indüksiyon, Propofol TIVA (veya düşük MAK Sevofluran) ve Epinefrinsiz rejyonal analjezi esastır.',
    },
    {
      number: 2,
      title: 'ICD Yönetimi, Yapışık Defibrilatör Pedleri ve Bipolar Koter',
      content:
        'ICD’li hastalarda bipolar koter kullanılır; monopolar koter göbek üstünde zorunluysa ICD antitaşikardi terapileri geçici kapatılıp indüksiyon öncesi yapışık defibrilatör pedleri takılır (ICD’siz ACM hastasında da yapışık pedler zorunludur!).',
    },
    {
      number: 3,
      title: 'Antiaritmikleri Asla Kesme — K⁺ ≥ 4,2, Mg²⁺ > 2,2 ve QTc Koruması',
      content:
        'Beta-bloker, Sotalol, Amiodaron veya Flekainid ameliyat sabahı eksiksiz alınır. Özellikle Sotalol/Amiodaron kullananlarda QT uzatan ilaçlardan (Ondansetron, Haloperidol, Droperidol) kaçınılır ve K⁺ ≥ 4,2 mEq/L, Mg²⁺ > 2,2 mg/dL hedeflenir.',
    },
    {
      number: 4,
      title: 'İnce Fibroyağlı RV’yi Koru — Gereksiz PA Kateterinden Kaçın, PVR’yi Düşük Tut',
      content:
        'Santral venöz kateter zorunluysa kılavuz tel asla sağ ventriküle ilerletilmez (RV perforasyonu ve VT tetiklemesi!); PA kateterinden kaçınılır. Hipoksi, hiperkapni, asidoz, N₂O ve yüksek PEEP PVR’yi artırarak ince RV’yi gerip hem sağ yetmezliği hem aritmiyi patlatır.',
    },
    {
      number: 5,
      title: 'Hipotansiyonda Beta-Agonist Yerine Fenilefrin veya Vazopresin Kullan',
      content:
        'Efedrin/Dobutamin/Epinefrin aritmi eşiğini düşürdüğünden izole vazodilatasyon hipotansiyonunda Fenilefrin veya Vazopresin (RV/PVR dostu!) 1. seçenektir; ağır biventriküler pompa şokunda düşük doz Noradrenalin veya Levosimendan değerlendirilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Katekolamin & Kalp Hızı',
      direction: 'down',
      target: 'Sinüs ritmi · 55–75/dk · Sıfır sempatik sıçrama (ağrı, soğuk, anksiyete, beta-agonist ✕)',
      rationale:
        'Taşikardi ve adrenerjik uyarı ACM/ARVC’de ölümcül re-entry VT/VF’nin birincil tetikleyicisidir.',
    },
    {
      parameter: 'RV Preload & PVR',
      direction: 'down',
      target: 'Övolemik (aşırı sıvı ✕) · Düşük PEEP (≤ 5 cmH₂O) · SpO₂ ≥ %95 · Normokapni · N₂O ✕',
      rationale:
        'RV duvar gerilimi (stretch) mekanoelektrik geri bildirimle doğrudan ventriküler aritmi tetikler.',
    },
    {
      parameter: 'Afterload (MAP) & Elektrolitler',
      direction: 'stable',
      target: 'MAP ≥ 65–75 mmHg (Fenilefrin / Vazopresin) · K⁺ ≥ 4,2 mEq/L · Mg²⁺ > 2,2 mg/dL',
      rationale:
        'Beta-1 uyarısı olmadan RV koroner perfüzyonu ve miyokard elektrik stabilitesi korunur.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Epinefrin (Lokal Anestezik İçinde Dahil!), İzoproterenol, Dobutamin, Dopamin ve Efedrin',
        detail:
          'Doğrudan beta-1 adrenerjik uyarıyla refrakter LBBB morfolojili VT/VF fırtınası tetikler.',
        alternative: 'Epinefrinsiz lokal anestezikler; hipotansiyonda Fenilefrin veya Vazopresin.',
      },
      {
        agent: 'Ketamin, Desfluran (Hızlı Artış), Panküronyum ve N₂O',
        detail:
          'Ketamin/Desfluran sempatik deşarjla VT tetikler; N₂O PVR’yi artırarak ince RV’yi gerer.',
        alternative: 'Propofol TIVA (veya Sevofluran) + Remifentanil/Fentanil + Roküronyum/Sugammadeks.',
      },
      {
        agent: 'QT Uzatan İlaçlar (Sotalol / Amiodaron Kullananlarda Ondansetron, Haloperidol, Droperidol)',
        detail:
          'Torsades de Pointes ve polimorfik VT riskini katlar.',
        alternative: 'Deksametazon + Propofol TIVA (QT-nötr PONV koruması!).',
      },
      {
        agent: 'Yüksek Doz Bupivakain (Rejyonal Bloklarda — Yüksek Kardiyotoksisite Riski!)',
        detail:
          'Aritmojenik miyokardda lokal anestezik sistemik toksisitesi (LAST) ölümcül refrakter VF’ye yol açar.',
        alternative: 'USG kılavuzluğunda düşük doz Ropivakain veya Epinefrinsiz Lidokain (mutlaka aspirasyon ve doz sınırı!).',
      },
    ],
    caution: [
      {
        agent: 'Neostigmin + Atropin / Glikopirolat',
        detail:
          'Antikolinerjik bileşen ani taşikardi ve sempatik dengesizlik yaparak VT tetikleyebilir.',
        alternative: 'Roküronyum + Sugammadeks.',
      },
      {
        agent: 'Yüksek Spinal Anestezi',
        detail:
          'Ani hipotansiyon RV koroner perfüzyonunu düşürür ve vazoaktif ihtiyacını artırır.',
        alternative: 'Periferik sinir bloğu (Ropivakain/Epinefrinsiz) veya Propofol TIVA.',
      },
    ],
    preferred: [
      {
        agent: 'Propofol + Remifentanil / Fentanil TIVA + Roküronyum / Sugammadeks',
        detail:
          'QT-nötrdür, sempatik/katekolamin yanıtını en güçlü şekilde baskılar ve PONV’u azaltır.',
      },
      {
        agent: 'Fenilefrin ve Vazopresin',
        detail:
          'Beta-1 uyarısı ve taşikardi yaratmadan sistemik MAP’ı ve RV koroner perfüzyonunu korur.',
      },
      {
        agent: 'IV Amiodaron, Lidokain, Esmolol ve Magnezyum Sülfat (VT Fırtınasında)',
        detail:
          'ACM/ARVC’de akut ventriküler aritmilerin en güvenli farmakolojik kontrol araçlarıdır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Beta-Blokerler, Sotalol, Amiodaron ve Flekainid',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Sabah az suyla alınır; Sotalol/Amiodaron kullananlarda bazal QTc kontrol edilir',
        rationale:
          'Antiaritmiklerin kesilmesi perioperatif elektrik fırtınasının en sık nedenidir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Son 1 Ayda Tekrarlayan Uygun ICD Şokları / VT Fırtınası veya Dekompanse RV Yetmezliği',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE — Elektrofizyoloji / Kardiyoloji Stabilizasyonu',
      detail:
        'Antiaritmik optimizasyonu, gerekirse kateter ablasyonu ve RV stabilizasyonu sağlanmadan elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Stabil ACM / ARVC (Antiaritmik Altında Aritmisiz, ICD Kontrollü, Kompanse RV)',
      decision: 'proceed',
      decisionLabel: 'DEVAM — Katekolamin-Bloke & RV Koruma Protokolüyle',
      detail:
        'Anksiyoliz, TIVA/Epinefrinsiz rejyonal, yapışık pedler, bipolar koter ve elektrolit optimizasyonuyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'VT/VF öyküsünü, son ICD şok zamanını, genetik mutasyonu (PKP2, DSP vb. — DSP sol baskın tutulum yapabilir!), efor senkobunu ve sağ/biventriküler yetmezlik bulgularını sorgula.',
      ],
      diagnosticsAndLabs: [
        '12 derivasyonlu EKG (V1–V3 T negatifliği, Epsilon dalgası, bazal QTc — Sotalol/Amiodaron!), güncel EKO (RV çapı/TAPSE, LV EF, TY, RV trombüsü), ICD son 6 ay kontrol raporu ve K⁺/Mg²⁺.',
      ],
      optimizationAndConsults: [
        'Kardiyoloji ile ICD perioperatif programlama planı, pre-op anksiyoliz (Midazolam) ve cerrahla Epinefrinsiz lokal + bipolar koter teyidi yapılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Propofol + Remifentanil TIVA (veya Epinefrinsiz düşük doz Ropivakain periferik sinir bloğu) ile mutlak sempatik blokaj.',
      ],
      monitoringAndAccess: [
        '5 derivasyonlu EKG, zorunlu yapışık defibrilatör pedleri, orta-majör vakada veya RV disfonksiyonunda indüksiyon öncesi arter hattı, ısı probu; gereksiz santral/PA kateterinden kaçın (tel RV’ye girmesin!).',
      ],
      airwayManagement: [
        'Derin opioid + IV Lidokain ile katekolamin sıçramasız yumuşak entübasyon.',
      ],
      inductionAndMaintenance: [
        'Propofol + Remifentanil/Fentanil + Roküronyum; hipotansiyonda Fenilefrin/Vazopresin; K⁺ ≥ 4,2, Mg²⁺ > 2,2 ve aktif ısıtma (> 36,5 °C).',
      ],
      ventilationFluidPosition: [
        'Düşük PEEP (≤ 5 cmH₂O), düşük plato basıncı, normoksi, normokapni (N₂O ✕) ve övolemik sıvı dengesi.',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile tam döndürme (Atropin taşikardisi yok!), ağrısız ve sakin ekstübasyon.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'En az 24 saat kesintisiz telemetri / ara YBÜ izlemi; ICD kapatıldıysa derlenme odasında derhal yeniden aktive edilip doğrulandığı kaydedilir.',
      ],
      analgesiaStrategy: [
        'Etkin Epinefrinsiz rejyonal/multimodal analjezi (ağrı = katekolamin = VT fırtınası!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Beta-bloker/Sotalol/Amiodaron kesintisiz sürdürülür ve elektrolitler normal-yüksek aralıkta tutulur.',
      ],
    },
  },
  crisisProtocol: {
    title: 'İntraoperatif Katekolamin Kaynaklı LBBB-VT / VF Elektrik Fırtınası',
    subtitle: 'ACM / ARVC hastasında tekrarlayan sürekli monomorfik/polimorfik VT veya VF',
    triggers: [
      'Ağrı/yüzeyel anestezi, Epinefrinli lokal, Ketamin/Dobutamin, hipokalemi/hipomagnezemi veya RV gerilmesi',
    ],
    recognition: [
      'EKG’de ani geniş QRS’li (tipik LBBB morfolojili) sürekli VT veya VF, ICD şokları ve hemodinamik kollaps',
    ],
    immediateSteps: [
      'Nabızsız VT/VF’de derhal 200 J bifazik defibrilasyon + KPR; nabızlı instabil VT’de anında senkronize kardiyoversiyon!',
      'TÜM katekolamin / beta-agonistleri durdur, cerrahiyi durdur, anestezi derinliğini (Propofol + opioid) artırarak endojen katekolamini kes!',
      'Antiaritmik: IV Amiodaron (150–300 mg) veya Lidokain + IV Esmolol (sempatik elektrik fırtınasını kıran kilit ajan!) + IV Magnezyum Sülfat (2 g) + K⁺ ≥ 4,2 mEq/L.',
      'Not: Elektrik fırtınasında tekrarlayan Epinefrin dozları VT’yi yeniden tetikleyebilir (refleks yüksek doz Epinefrin yerine erken beta-blokaj/Amiodaron/Lidokain + kardiyoloji ablasyon/VA-ECMO ekibi!).',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler (VT/VF) Acil Protokolüne Git',
  },
  quickChecklist: [
    'ICD kontrol raporu incelendi; bipolar koter ve indüksiyon öncesi yapışık defibrilatör pedleri hazırlandı.',
    'Kronik Beta-bloker, Sotalol, Amiodaron veya Flekainid sabah verildi; QTc, K⁺ (≥ 4,2) ve Mg²⁺ (> 2,2) doğrulandı.',
    'Epinefrinli lokal anestezik, Ketamin, Dobutamin, Efedrin, Desfluran ve N₂O KESİNLİKLE yasaklandı.',
    'Pre-op anksiyoliz, Propofol + Remifentanil TIVA (veya Epinefrinsiz düşük doz Ropivakain blok) ve Sugammadeks planlandı.',
    'İnce RV duvarı için gereksiz PA/santral kateterden kaçınıldı; düşük PEEP, normoksi, normokapni ve Fenilefrin/Vazopresin hazırlandı.',
    'Post-op 24 saat telemetri ve ICD reaktivasyon kontrolü organize edildi.',
  ],
  contextualLinks: [
    {
      label: 'Sağ Kalp Yetmezliği — RHF (RV Koruması & PVR Yönetimi)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Dilate Kardiyomiyopati — DCM (Biventriküler / DSP-FLNC Aritmik KMP)',
      href: '#arac=comorbidities&sub=dilated-cardiomyopathy',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'CIED — Kalp Pili / ICD (Bipolar Koter & Mıknatıs Protokolü)',
      href: '#arac=comorbidities&sub=cardiac-implantable-electronic-devices',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Malign Aritmiler / VT-VF — Acil Protokol',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil Kriz',
    },
    {
      label: 'Amiodaron (ACM VT Fırtınası)',
      href: '#tedavi=amiodarone',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol (Sempatik Elektrik Fırtınası Blokajı)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks (Antikolinerjik Taşikardisiz Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Arbelo E, Protonotarios A, Gimeno JR, et al. 2023 ESC Guidelines for the management of cardiomyopathies. Eur Heart J. 2023;44(37):3503-3626.',
      type: 'guideline',
      note: 'ARVC/ACM genetik/EKG/KMR tanı kriterleri, egzersiz/katekolamin kısıtlaması, ICD ve perioperatif aritmi yönetimi.',
    },
    {
      citation:
        'Towbin JA, McKenna WJ, Abrams DJ, et al. 2019 HRS Expert Consensus Statement on Evaluation, Risk Stratification, and Management of Arrhythmogenic Cardiomyopathy. Heart Rhythm. 2019;16(11):e301-e372.',
      type: 'guideline',
      note: 'Desmozom mutasyonları (PKP2, DSP, DSG2), antiaritmik strateji ve biventriküler tutulum.',
    },
    {
      citation:
        'Orphanet (ORPHA:247) & OrphanAnesthesia — Anaesthesia recommendations for Arrhythmogenic right ventricular cardiomyopathy (ARVC).',
      type: 'orphan',
      note: 'Katekolamin yasağı, Epinefrinsiz lokal, TIVA önceliği, yapışık defibrilatör pedleri ve ince RV perforasyon uyarısı.',
    },
  ],
};
