import { ComorbidityDefinition } from '../../types/comorbidities';

export const polandSyndrome: ComorbidityDefinition = {
  id: 'poland-syndrome',
  name: 'Poland Sendromu (ORPHA:2911)',
  englishName:
    'Poland Syndrome (ORPHA:2911) — Pectoralis Major Agenesis, Ipsilateral Rib Defect, Paradoxical Chest Wall Motion, Lung Herniation, Dextrocardia & Syndactyly',
  shortCode: 'Poland Sendromu',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['ozel_populasyon', 'kardiyovaskuler'],
  isOrphan: true,
  orphaCode: 'ORPHA:2911',
  aliases: [
    'Poland Sendromu',
    'Poland Syndrome',
    'ORPHA:2911',
    'Pektoralis Agenezisi',
    'Kosta Agenezisi',
    'Akciğer Herniasyonu',
    'Brakisindaktili',
    'Sindaktili',
    'Poland-Möbius Sendromu',
    'Möbius Sendromu',
    'Dekstrokardi',
    'Latissimus Dorsi Flep',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:2911) · Tek Taraflı Pektoralis Yokluğu ± Kosta Agenezisi & El Sindaktilisi', tone: 'indigo' },
    { label: 'Etkilenen Tarafta Subklavyen / PECS / Paravertebral ✕ · Sağlam Koldan IV / Arter / NIBP / TOF!', tone: 'rose' },
    { label: 'Ağır Kosta Defektinde Paradoksal Hareket & Akciğer Herniasyonu → Kontrollü Ventilasyon!', tone: 'amber' },
    { label: 'Sol Defektte Dekstrokardi · Möbius / Klippel-Feil Tara · OrphanAnesthesia · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Uzlaşı & Öksüz Hastalık · OrphanAnesthesia / ORPHA:2911 · Foucras Sınıflaması · Stoelting’s 8e',
  summary:
    'Poland Sendromu (ORPHA:2911), embriyolojik dönemde subklavyen arter ve dallarındaki geçici vasküler hipoplaziye bağlı gelişen, tek taraflı pektoralis majör (özellikle sternokostal başı) ve sıklıkla pektoralis minör yokluğu/hipoplazisi, aynı taraf kosta/kostal kıkırdak hipoplazisi veya agenezisi (2.–5. kostalar) ve ipsilateral üst ekstremite anomalileriyle (brakisindaktili, hipoplastik el/önkol) karakterize nadir bir konjenital göğüs duvarı sendromudur. İzole kas yokluğunda solunum mekaniği genellikle tamamen normaldir; ancak ≥ 2 kosta agenezisinde perioperatif beş kritik tuzak öne çıkar: (1) Spontan solunumda yelken göğüs benzeri paradoksal göğüs duvarı hareketi ve pozitif basınç/öksürükle akciğer herniasyonu — ağır defektte kontrollü mekanik ventilasyon derin spontan sedasyondan daha güvenlidir; (2) Etkilenen tarafta kas ve kemik örtüsü olmadığından plevra ve (sol tarafta) kalp doğrudan cilt altındadır — ipsilateral subklavyen kateter, paravertebral/interkostal blok kesinlikle yasaktır ve PECS bloğu anatomik olarak uygulanamaz; (3) İpsilateral arteriyel hipoplazi ve el anomalisi nedeniyle IV yol, arter hattı, NIBP, SpO₂ ve TOF mutlaka SAĞLAM koldan yapılır; (4) Sol ağır defektte mekanik dekstrokardi (dekstropozisyon — EKG ve defibrilasyon nüansı!); (5) Poland–Möbius (CN VI–VII felci, mikrognati, zor hava yolu!), Klippel-Feil (servikal füzyon), skolyoz ve renal anomalilerin taranmasıdır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ETKİLENEN TARAF GİRİŞİM YASAĞI, SAĞLAM KOL KURALI VE PARADOKSAL SOLUNUM',
    message:
      '1) ETKİLENEN TARAFTA PEKTORALİS KASLARI VE KOSTALAR YOKTUR — PLEVRA VE (SOLDA) KALP DOĞRUDAN CİLT ALTINDADIR! İPSİLATERAL SUBKLAVYEN VEN KATETERİ, PARAVERTEBRAL / İNTERKOSTAL BLOK VE KÖR TORASİK GİRİŞİM KESİNLİKLE YASAKTIR (ANİ PNÖMOTORAKS / KARDİYAK PERFORASYON!); PECS BLOĞU İSE ANATOMİK OLARAK YAPILAMAZ! 2) IV DAMAR YOLU, ARTER HATTI, NIBP MANŞONU, NABIZ OKSİMETRESİ VE TOF ELEKTRODU MUTLAKA SAĞLAM (KONTRALATERAL) ÜST EKSTREMİTEDEN YAPILMALIDIR! 3) ≥ 2 KOSTA AGENEZİSİNDE SPONTAN SOLUNUMDA PARADOKSAL GÖĞÜS DUVARI HAREKETİ VE ÖKSÜRÜKLE AKCİĞER HERNİASYONU GELİŞİR → AĞIR DEFEKTTE DERİN SPONTAN SEDASYONDAN KAÇIN, KONTROLLÜ DÜŞÜK–ORTA BASINÇLI VENTİLASYON (N₂O ✕) UYGULA VE ODADA POCUS + TORAKOSTOMİ SETİ HAZIR TUT! 4) SOL AĞIR DEFEKTTE DEKSTROKARDİ (EKG & DEFİBRİLASYON PED YERİ!) VE EŞLİK EDEN POLAND–MÖBİUS / KLİPPEL-FEİL (ZOR HAVA YOLU!) SENDROMLARINI ASLA ATLAMA!',
  },
  cockpitHighlights: [
    {
      label: 'Etkilenen Taraf Yasakları',
      value: 'Subklavyen / PECS / PVB ✕',
      detail: 'Korumasız plevra ve sol tarafta cilt altı kalp! PECS bloğu kas olmadığı için yapılamaz · Yüksek PTX riski!',
      tone: 'rose',
    },
    {
      label: 'Sağlam Kol Kuralı',
      value: 'Kontralateral IV · NIBP · TOF',
      detail: 'İpsilateral subklavyen/radyal arter hipoplazisi & sindaktili → tüm monitörizasyon ve damar yolu sağlam koldan!',
      tone: 'indigo',
    },
    {
      label: 'Ağır Kosta Agenezisi',
      value: 'Paradoksal Hareket · Herniasyon',
      detail: '≥ 2 kosta yokluğunda kontrollü ventilasyon (VT 6 mL/kg · PEEP 4–6 · N₂O ✕) spontan derin sedasyondan üstündür!',
      tone: 'amber',
    },
    {
      label: 'Ek Sendrom & MH Nüansı',
      value: 'Dekstrokardi · Möbius · MH ✕',
      detail: 'Sol defektte dekstrokardi · Möbius/Klippel-Feil (zor hava yolu!) · Güncel kanıt: gerçek MH sendromu DEĞİLDİR!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Embriyolojik Vasküler Disrupsiyon: Gebeliğin 6. haftası civarında embriyonik subklavyen arter ve/veya internal torasik arter dallarındaki geçici kan akımı kesintisi, etkilenen tarafta pektoralis majörün sternokostal başı (daima tutulur), pektoralis minör, serratus anterior, 2.–5. kostalar, meme dokusu ve üst ekstremitenin (brakisindaktili/hipoplazi) değişken derecelerde gelişim kusuruna yol açar (çoğunlukla sporadik, sağ tarafta hafif baskın).',
    'Paradoksal Göğüs Duvarı Hareketi ve Akciğer Herniasyonu: İzole kas yokluğunda (Tip 1) akciğer fonksiyonu normaldir. Ancak ≥ 2 komşu kostanın yokluğunda (Tip 3) göğüs duvarında kemik destek kalmadığından spontan inspiryum sırasında negatif intraplevral basınç bu yumuşak pencereyi içeri çeker (yelken göğüs / flail chest benzeri paradoksal hareket), ekspiryum veya öksürükte ise akciğer parankimi cilt altına doğru fıtıklaşır (akciğer herniasyonu). Bu durum hem ventilasyon verimliliğini düşürür hem de pnömotoraks riskini artırır.',
    'Korumasız Mediastinal/Plevral Yapılar ve Dekstrokardi: Etkilenen tarafta kas ve kemik kalkanı olmadığından parietal plevra ve sol taraflı ağır defektlerde miyokart doğrudan ince cilt altındadır. Sol kosta agenezisinde olguların ~%10–15’inde kalbin mekanik yer değiştirmesine bağlı izole dekstrokardi (gerçek situs inversus olmadan!) gelişir; bu durum hem EKG yorumunu hem de KPR/defibrilasyon ped yerleşimini etkiler.',
    'Eşlik Eden Sendromlar ve Malign Hipertermi (MH) Kanıtı: Nadiren Poland–Möbius sendromu (kraniyal sinir VI–VII felci, mikrognati, damak yarığı, yutma güçlüğü), Klippel-Feil sendromu (servikal füzyon), Sprengel deformitesi, skolyoz (%10–15) ve renal agenezi eşlik edebilir. Eski tekil vaka bildirimleriyle tartışılan Malign Hipertermi (MH) riski, güncel OrphanAnesthesia ve MHAUS verilerine göre gerçek bir RYR1/CACNA1S MH duyarlılığı olarak doğrulanmamıştır (aile öyküsü taranır, rutin volatil yasağı gerekmez; ancak Süksinilkolin yerine non-depolarizan NMB tercih edilir).',
  ],
  severityClassification: {
    title: 'Poland Sendromu Klinik Şiddet Evrelemesi (Foucras / Göğüs Duvarı Defekti)',
    rows: [
      {
        stage: 'Tip 1 — Hafif (İzole Pektoralis Hipoplazisi / Yokluğu · Kosta Defekti Yok)',
        criteria:
          'Kemik göğüs kafesi sağlam, yalnızca tek taraflı pektoralis majör (± meme/el) hipoplazisi; normal SFT ve normal göğüs duvarı hareketi',
        anestheticImplication:
          'Solunum mekaniği genellikle tamamen normaldir! Temel kurallar: sağlam koldan IV/NIBP/SpO₂/TOF, etkilenen tarafta PECS/subklavyen ✕, eşlik eden sendromların (Möbius/Klippel-Feil/renal) dışlanması.',
      },
      {
        stage: 'Tip 2 — Orta (Kısmi Kosta Hipoplazisi · Hafif Göğüs Duvarı Çöküklüğü / Skolyoz)',
        criteria:
          '1–2 kostada incelme veya kısmi ön kıkırdak eksikliği, hafif asimetrik toraks veya skolyoz; hafif restriktif SFT',
        anestheticImplication:
          'Etkilenen tarafta plevra cilde çok yakındır → ipsilateral torasik blok/subklavyen hat kesinlikle ✕! Yüksek basınçlı ventilasyon ve N₂O’dan kaçın; rekonstrüksiyon veya sindaktili cerrahisinde sağlam koldan tam monitörizasyon.',
      },
      {
        stage: 'Tip 3 — Ağır (≥ 2 Kosta Agenezisi · Paradoksal Hareket · Akciğer Herniasyonu ± Dekstrokardi)',
        criteria:
          'Geniş kemiksiz göğüs duvarı penceresi, spontan solunumda paradoksal içeri çökme, öksürükle akciğer herniasyonu, sol tarafta dekstrokardi, orta–ileri restriktif SFT',
        anestheticImplication:
          'YÜKSEK SOLUNUMSAL VE İATROJENİK TRAVMA RİSKİ! Derin spontan sedasyon paradoksal hareketi ağırlaştırır → genel anestezide ETT + kontrollü düşük–orta basınçlı ventilasyon (VT 6 mL/kg PBW · PEEP 4–6 cmH₂O · N₂O ✕), öksürüksüz ekstübasyon, POCUS/torakostomi hazır ve dekstrokardi EKG/ped uyarlaması!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Etkilenen Tarafta Subklavyen Hat, Paravertebral / İnterkostal Blok ve PECS Bloğu Yapma!',
      content:
        'Pektoralis kasları ve kostaların eksik olduğu hemitoraksta parietal plevra (ve solda kalp!) neredeyse doğrudan cildin altındadır. İpsilateral subklavyen ven kateteri, paravertebral/interkostal blok veya kör torasik girişim yüksek olasılıkla pnömotoraks ya da miyokart yaralanması yapar; PECS I/II blokları ise hedef pektoralis kasları bulunmadığı için anatomik olarak uygulanamaz! Santral ven gerekirse USG ile İJV veya femoral ven seç.',
    },
    {
      number: 2,
      title: 'Tüm Damar Yollarını ve Monitörizasyonu Sağlam (Kontralateral) Üst Ekstremiteden Yap',
      content:
        'Etkilenen kolda subklavyen, brakiyal ve radyal arter hipoplazisi, venöz varyasyonlar ve el/parmak sindaktilisi bulunabilir. Periferik IV erişim, radyal arter kateterizasyonu, NIBP manşonu, nabız oksimetresi ve ulnar TOF elektrotları daima sağlam (kontralateral) koldan uygulanmalıdır.',
    },
    {
      number: 3,
      title: 'Ağır Kosta Agenezisinde (Tip 3) Kontrollü Ventilasyon Uygula — N₂O ve Öksürükten Kaçın',
      content:
        'Kemik desteği olmayan göğüs duvarı penceresi spontan solunum altında derin sedasyonla içeri çöker (paradoksal hareket) ve hipoventilasyona yol açar. Tip 3 olgularda endotrakeal entübasyon ve kontrollü akciğer koruyucu ventilasyon (VT 6 mL/kg PBW, PEEP 4–6 cmH₂O, Pplato < 25–28 cmH₂O, N₂O ✕) çok daha stabildir; ekstübasyonda şiddetli öksürük/ıkınma akciğer herniasyonunu ve ağrıyı artıracağından sakin ekstübasyon sağlanır.',
    },
    {
      number: 4,
      title: 'Sol Ağır Defektte Dekstrokardiyi, Tüm Olgularda Möbius / Klippel-Feil ve Renal Anomalileri Tara',
      content:
        'Sol kosta agenezisinde mekanik dekstrokardi (~%10–15) sıktır → EKG elektrot yerleşimini, EKO’yu ve acil defibrilasyon ped pozisyonunu (sağ anterior–posterior / ters yerleşim!) buna göre planla. Ayrıca Poland–Möbius (mikrognati, kraniyal sinir felci, aspirasyon/zor hava yolu!), Klippel-Feil (kısa/füze boyun!), skolyoz ve renal ageneziyi (pre-op kreatinin/USG) mutlaka sorgula.',
    },
    {
      number: 5,
      title: 'Göğüs Duvarı / Latissimus Dorsi Flep Rekonstrüksiyonunda Plevra ve Flep Perfüzyonunu Koru',
      content:
        'Latissimus dorsi flebi, meme protezi veya kosta grefti/mesh rekonstrüksiyonu sırasında plevra ince olduğu için kolayca açılıp pnömotoraks oluşturabilir (odada POCUS ve göğüs tüpü hazırlığı!). Kas flebi kullanılan vakalarda flep pedikülünün vazospazmını önlemek için normotermi, normovolemi, yeterli OAB ve aşırı alfa-agonist vazokonstriktörlerden kaçınma şarttır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ventilasyon Mekanikleri (Tip 3 Kosta Agenezisinde)',
      direction: 'down',
      target: 'Kontrollü ventilasyon · VT 6 mL/kg PBW · PEEP 4–6 cmH₂O · Pplato < 25–28 cmH₂O · N₂O ✕',
      rationale:
        'Kontrollü ventilasyon paradoksal göğüs duvarı hareketini ortadan kaldırırken düşük–orta PEEP ve N₂O yasağı akciğer herniasyonu ile pnömotorakstan korur.',
    },
    {
      parameter: 'Flep Perfüzyonu (Latissimus Dorsi / Mikrocerrahi Rekonstrüksiyonunda)',
      direction: 'up',
      target: 'Normotermi (> 36,5 °C) · Övolemi · OAB ≥ 65–70 mmHg · Yüksek doz vazokonstriktör ✕',
      rationale:
        'Hipotermi, hipovolemi ve aşırı vazopresör vazokonstriksiyonu torakodorsal flep pedikülünde iskemi ve flep kaybına yol açar.',
    },
    {
      parameter: 'Kardiyak İzlem ve Defibrilasyon (Sol Defekt + Dekstrokardi Varsa)',
      direction: 'stable',
      target: 'Bazal EKG kaydı · KPR / defibrilasyon pedleri dekstrokardiye uygun (sağ parasternal / AP)',
      rationale:
        'Sol kosta defektinde kalbin sağa yer değiştirmesi standart sol apikal ped yerleşiminin etkinliğini düşürür.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Etkilenen Tarafta Subklavyen Kateter, Paravertebral / İnterkostal Blok ve PECS Bloğu',
        detail:
          'Pektoralis kası ve kosta koruması olmadığı için plevra ve (solda) kalp doğrudan cilt altındadır → çok yüksek pnömotoraks / kardiyak travma riski; PECS bloğu ise kas yokluğunda anatomik olarak yapılamaz.',
        alternative: 'USG ile İJV/femoral santral hat; analjezide sağlam/plevradan uzak multimodal rejim veya göğüs duvarı rekonstrüksiyonunda deneyimli elde ESP bloğu (plevra mesafesi USG ile teyit edilerek!).',
      },
      {
        agent: 'Azot Protoksit (N₂O) — Kosta Defekti veya Göğüs Duvarı Rekonstrüksiyonu Varsa',
        detail:
          'İnce plevranın yırtılmasıyla gelişebilecek intraoperatif pnömotoraksı dakikalar içinde tansiyon pnömotoraksa çevirir.',
        alternative: 'O₂ / hava karışımı + Sevofluran veya Propofol + Remifentanil TIVA.',
      },
      {
        agent: 'Etkilenen Koldan IV Erişim, Arter Kateteri, NIBP veya TOF Monitörizasyonu',
        detail:
          'İpsilateral arteriyel hipoplazi ve dolaşım zayıflığı hatalı basınç ölçümüne, iskemik riske ve sindaktilik elde güvenilmez TOF yanıtına yol açar.',
        alternative: 'Daima sağlam (kontralateral) üst ekstremite (veya gerekirse alt ekstremite).',
      },
      {
        agent: 'Ağır Tip 3 Kosta Agenezisinde Korunmasız Derin Spontan Sedasyon',
        detail:
          'Hava yolu tonusu düşerken spontan inspiryum çabası kemiksiz göğüs duvarını içeri çekerek paradoksal hareketi ve hipoventilasyonu ağırlaştırır.',
        alternative: 'Genel anestezi + ETT ile kontrollü ventilasyon (veya uygun periferik cerrahide sedasyonsuz/hafif sedasyonlu distal blok).',
      },
    ],
    caution: [
      {
        agent: 'Süksinilkolin (Rutin Kullanımdan Kaçın)',
        detail:
          'Güncel OrphanAnesthesia/MHAUS kanıtı Poland Sendromunun gerçek bir Malign Hipertermi (RYR1) hastalığı olmadığını gösterir; ancak eski olgu tartışmaları ve eşlik edebilecek gizli miyopati olasılığı nedeniyle rutin Süksinilkolin yerine Roküronyum (+ Sugammadeks) veya Sisatrakuryum tercih etmek daha güvenlidir.',
      },
      {
        agent: 'Yüksek Doz Alfa-Agonist Vazopresörler (Latissimus Dorsi Flep Rekonstrüksiyonunda)',
        detail:
          'Flep pedikülünde vazospazm oluşturabilir → normovolemi ve normotermi öncelikli tutulur.',
      },
      {
        agent: 'Eşlik Eden Poland–Möbius veya Klippel-Feil Sendromunda Standart İndüksiyon',
        detail:
          'Mikrognati, palatofaringeal güçsüzlük (aspirasyon!) ve servikal füzyon zor entübasyon oluşturur → video laringoskopi veya uyanık/spontan FOB hazır tutulur!',
      },
    ],
    preferred: [
      {
        agent: 'Propofol + Remifentanil TIVA veya O₂ / Hava + Sevofluran + Roküronyum / Sugammadeks',
        detail:
          'N₂O’suz, düşük PONV’lu, kontrollü ventilasyona uygun ve öksürüksüz sakin ekstübasyon sağlayan güvenli rejim (MH aile öyküsü yoksa Sevofluran güvenle kullanılabilir!).',
      },
      {
        agent: 'Pediatrik El Sindaktili Cerrahisinde Distal Üst Ekstremite Bloğu (Aksiller / İnfraklaviküler — USG ile, Plevradan Uzak!)',
        detail:
          'Tip 1–2 olgularda (ve kosta defekti yoksa) genel anesteziye eklenen plevradan uzak aksiller blok mükemmel postoperatif analjezi sağlar ve vazodilatasyonla el/parmak dolaşımını artırır!',
      },
      {
        agent: 'Multimodal Opioid-Koruyucu Analjezi (Parasetamol + Böbrek Normal İse NSAİİ + Lokal İnfiltrasyon)',
        detail:
          'Ağır kosta defektinde postoperatif solunum depresyonunu önler (renal agenezi dışlanmadan NSAİİ başlama!).',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Tip 3 Ağır Kosta Agenezisinde veya Sol Defektte Güncel Akciğer Grafisi / Toraks BT ve EKO (Dekstrokardi!) Eksikliği',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — GÖRÜNTÜLEMEYİ TAMAMLA',
      detail:
        'Eksik kosta sayısı, akciğer herniasyonu boyutu ve kalbin/büyük damarların konumu bilinmeden torasik veya majör cerrahiye alınmaz.',
    },
    {
      condition: 'Poland–Möbius veya Klippel-Feil Bulguları (Mikrognati, Disfaji, Kısa Füze Boyun) Olup Zor Hava Yolu Hazırlığının Olmaması',
      decision: 'defer',
      decisionLabel: 'ZOR HAVA YOLU PLANI TAMAMLANANA DEK ERTELE',
      detail:
        'Video laringoskopi / FOB hazırlığı ve gerekirse servikal görüntüleme tamamlanmalıdır.',
    },
    {
      condition: 'Tip 1–2 Stabil Poland Sendromu (Sendromik Hava Yolu / Kosta Agenezisi Yok veya Planlanmış)',
      decision: 'proceed',
      decisionLabel: 'SAĞLAM KOL VE PLEVRA KORUMA KURALIYLA DEVAM',
      detail:
        'Sağlam koldan IV/monitörizasyon ve etkilenen taraftan plevral girişim yasağıyla günübirlik/elektif cerrahi güvenle yapılabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Defektin tarafını (sağ vs sol), eksik kasları (pektoralis majör/minör, latissimus dorsi) ve özellikle kosta agenezisinin boyutunu palpe ederek değerlendir: Spontan derin nefeste içeri çökme (paradoksal hareket) veya öksürükle cilt altına akciğer kabarması (herniasyon) var mı?',
        'Aynı taraf üst ekstremiteyi muayene et: El/parmak sindaktilisi, önkol hipoplazisi ve radyal nabız kalitesi (sağlam kolu IV/arter/NIBP için işaretle!).',
        'Eşlik eden sendromları mutlaka tara: Yüz felci/göz hareket kısıtlılığı/mikrognati/disfaji (Poland–Möbius!), kısa boyun ve kısıtlı boyun hareketi (Klippel-Feil!), yüksek skapula (Sprengel) ve omurga eğriliği (skolyoz).',
        'Ailede gerçek Malign Hipertermi (MH) veya açıklanamayan anestezi krizi öyküsü olup olmadığını rutin olarak sor.',
      ],
      diagnosticsAndLabs: [
        'Tip 2–3 Kosta Defektinde: Akciğer Grafisi (ve büyük toraks rekonstrüksiyonu öncesi 3D Toraks BT — eksik kostalar, plevra mesafesi, akciğer herniasyonu ve dekstrokardi!).',
        'Sol Defektte veya Kardiyak Üfürümde: 12 Derivasyonlu EKG (dekstrokardi paterni!) ve Transtorasik EKO (dekstropozisyon ve nadir eşlik eden ASD/VSD/kapak anomalileri).',
        'Tip 3 Ağır Defekt veya Skolyozda: SFT (uyumlu yaşta) ve oda havası SpO₂.',
        'Renal Anomali Taraması: Serum kreatinin/eGFR (ve pediatrik vakada daha önce yapılmadıysa tek böbrek / renal agenezi açısından üriner USG öyküsü — NSAİİ güvenliği için!).',
      ],
      optimizationAndConsults: [
        'Göğüs duvarı rekonstrüksiyonunda (kosta grefti, titanyum bar/mesh, latissimus dorsi flebi) göğüs cerrahisi + plastik cerrahi ile plevral açılma ve kanama planı ortak yapılır.',
        'Ağır Tip 3 olgularda postoperatif yakın solunum izlemi (ara YBÜ / YBÜ) organize edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Tip 1 (İzole Kas Yokluğu): Standart genel anestezi (LMA veya ETT) ya da cerrahiye uygun rejyonal blok (etkilenen tarafta PECS/paravertebral/supraklaviküler ✕!).',
        'Tip 3 (Ağır Kosta Agenezisi / Paradoksal Hareket): Endotrakeal entübasyon ve kontrollü düşük–orta basınçlı mekanik ventilasyon 1. tercihtir (derin spontan sedasyon ve korumasız maske anestezisinden kaçın!).',
        'Pediatrik El Sindaktili Açımı: Genel anestezi + sağlam koldan monitörizasyon; post-op analjezi ve parmak vazodilatasyonu için USG eşliğinde plevradan uzak aksiller blok (veya cerrahi alan lokal anestezisi) çok etkilidir.',
      ],
      monitoringAndAccess: [
        'Tüm Monitörizasyon ve Damar Yolu Sağlam (Kontralateral) Koldan: Periferik IV, NIBP manşonu, nabız oksimetresi, gereğinde radyal arter hattı ve TOF elektrodu.',
        'Sol Dekstrokardi Varsa: EKG derivasyonları ve defibrilatör ped yerleşimi (sağ parasternal / ön–arka [AP]) önceden ekibe bildirilir.',
        'Göğüs duvarı rekonstrüksiyonunda 2 geniş çaplı IV yol (sağlam kol / alt ekstremite), vücut ısısı monitörü + aktif ısıtma (flep perfüzyonu!), odada POCUS ve acil göğüs tüpü seti!',
      ],
      airwayManagement: [
        'İzole Poland Sendromunda hava yolu genellikle normaldir; ancak Poland–Möbius (mikrognati, sınırlı ağız açma, aspirasyon riski!) veya Klippel-Feil (füze servikal omurga!) eşlik ediyorsa zor hava yolu arabası ve video laringoskopi/FOB ilk hamlede hazır olmalıdır.',
      ],
      inductionAndMaintenance: [
        'MH aile öyküsü yoksa standart Sevofluran veya Propofol + Remifentanil TIVA güvenle kullanılabilir; NMB gerekirse Süksinilkolin yerine Roküronyum (+ Sugammadeks) veya Sisatrakuryum seç.',
        'Kosta defekti veya göğüs duvarı cerrahisinde N₂O KESİNLİKLE KULLANILMAZ!',
        'Latissimus dorsi flep transferinde normotermi, övolemi ve nazik hemodinamik destekle flep perfüzyonunu koru.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Tip 3 kosta defektinde kontrollü ventilasyon, VT 6 mL/kg PBW, PEEP 4–6 cmH₂O, Pplato < 25–28 cmH₂O, N₂O ✕! Plevra açılırsa cerrahla koordineli drenaj/ekspansiyon yap.',
        'Pozisyonlama: Korumasız göğüs duvarı penceresi (özellikle pron veya lateral pozisyonda!) üzerine sert destek veya aşırı mekanik bası gelmesini kesinlikle önle — kalbe ve akciğere doğrudan bası oluşturur!',
        'Sıvı Yönetimi: Övolemik yönetim (flep cerrahisinde hipovolemiden kaçın; Tip 3 olguda aşırı sıvı yükleme).',
      ],
      emergenceAndExtubation: [
        'Tip 3 kosta agenezisinde veya göğüs duvarı rekonstrüksiyonu sonrası öksürüksüz, ıkınmasız sakin ekstübasyon şarttır (öksürük akciğer herniasyonu, yara gerilimi ve kanama yapar! — düşük doz Remifentanil / IV Lidokain + TOFR ≥ 0,95).',
        'Göğüs duvarı cerrahisi sonrası ekstübasyon öncesi iki taraflı oskültasyon + gerekirse POCUS ile gizli pnömotoraks dışlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Tip 1–2 izole vakalar (ör. el sindaktili) standart derlenme sonrası günübirlik/servis takibine uygundur.',
        'Tip 3 ağır kosta defekti veya göğüs duvarı rekonstrüksiyonu (mesh/bar/kosta grefti/flep) uygulanan hastalar ilk 24 saat yakın solunum, pnömotoraks/hemotoraks ve flep perfüzyonu (renk, ısı, kapiller dolum, Doppler) takibi altında izlenir.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi: Parasetamol + (renal agenezi dışlandıysa!) NSAİİ + lokal infiltrasyon / plevradan uzak bloklar + gereğinde düşük doz titre opioid. Ağır kosta defektinde derin ağrı solunumu kısıtlayıp atelektazi yapar, aşırı opioid ise paradoksal hipoventilasyon tetikler!',
      ],
      delayedComplicationsAndResumeMeds: [
        'Göğüs duvarı rekonstrüksiyonu sonrası geç pnömotoraks, seroma/hematom ve flep iskemisi açısından ilk 24–48 saat uyanık olunmalıdır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ps-paradoxical-herniation',
      title: 'Kosta Agenezisi, Paradoksal Hareket ve Akciğer Herniasyonu — Neden Kontrollü Ventilasyon?',
      badge: 'Solunum Mekaniği',
      tone: 'amber',
      items: [
        'Fizyolojik Fark: Tip 1 izole pektoralis yokluğunda solunum tamamen normaldir. Ancak ≥ 2 kosta agenezisinde (Tip 3) kemik destek olmadığından spontan inspiryum sırasında göğüs duvarı içeri çöker (paradoksal hareket), bu da tidal volümün bir kısmını boşa harcar.',
        'Anestezi Seçimi: Derin spontan sedasyonda paradoksal hareket ve obstrüksiyon hızla hipoksemi/hiperkapniye ilerler → Tip 3 hastalarda ETT ile kontrollü pozitif basınçlı ventilasyon (VT 6 mL/kg PBW, PEEP 4–6 cmH₂O, N₂O ✕) göğüs duvarını içeriden stabilize ederek en güvenli gaz değişimini sağlar.',
        'Pozisyon Koruması: Pron veya lateral pozisyonda korumasız göğüs penceresine gelen sert masa/yastık basısı doğrudan akciğer ve (sol tarafta) kalbe baskı yapar → temas bölgesi tamamen boşta veya yumuşak dağılımlı desteklenir!',
      ],
    },
    {
      id: 'ps-ipsilateral-ban-dextrocardia',
      title: 'Etkilenen Taraf Yasakları, Sağlam Kol Kuralı ve Sol Defektte Dekstrokardi',
      badge: 'Anatomik Güvenlik',
      tone: 'rose',
      items: [
        'Neden PECS Bloğu Yapılamaz?: PECS I/II blokları pektoralis majör ve minör kasları arasındaki fasyal düzleme yapılır; Poland Sendromunda bu kaslar doğuştan yok veya ağır hipoplaziktir ve hemen altında korumasız plevra vardır!',
        'İpsilateral Girişim Yasağı: Etkilenen tarafta subklavyen ven kateteri, paravertebral/interkostal blok veya kör plevral yaklaşımlar kesinlikle yasaktır.',
        'Sağlam Kol Kuralı: İpsilateral subklavyen/brakiyal/radyal arter hipoplazisi ve el anomalisi nedeniyle tüm IV erişim, arter hattı, NIBP, SpO₂ ve TOF elektrotları kontralateral (sağlam) koldan yapılır.',
        'Sol Defektte Dekstrokardi (~%10–15): Çoğunlukla gerçek situs inversus değil, sol kosta yokluğuna bağlı kalbin sağa mekanik yer değiştirmesidir → bazal EKG’yi bil, acil defibrilasyon gerekirse pedleri sağ parasternal / ön–arka (AP) yerleştir!',
      ],
    },
    {
      id: 'ps-syndromes-mh-myth',
      title: 'Eşlik Eden Sendromlar (Möbius · Klippel-Feil · Renal) ve “Malign Hipertermi Efsanesi”',
      badge: 'Ayırıcı Bilgi',
      tone: 'indigo',
      items: [
        'Poland–Möbius Sendromu: Kraniyal sinir VI–VII felci (maske yüz), mikrognati, damak yarığı, dil hipoplazisi ve yutma güçlüğü → zor entübasyon ve yüksek aspirasyon riski!',
        'Klippel-Feil ve Renal Anomali: Servikal vertebra füzyonu (kısa boyun, zor hava yolu!), skolyoz (%10–15) ve tek böbrek / renal agenezi (NSAİİ başlamadan önce kreatinin/öykü doğrula!).',
        'Malign Hipertermi (MH) Gerçeği: Eski tekil olgu sunumları nedeniyle yıllarca "Poland = MH riski" algısı oluşmuştur; ancak güncel OrphanAnesthesia ve MHAUS uzlaşısına göre Poland Sendromu gerçek bir RYR1/CACNA1S MH duyarlılığı sendromu DEĞİLDİR! Rutin volatil anestezi yasağı gerekmez; yalnızca aile öyküsü taranır ve Süksinilkolin yerine non-depolarizan NMB tercih edilir.',
      ],
    },
    {
      id: 'ps-reconstructive-hand',
      title: 'Pediatrik El Sindaktilisi vs Göğüs Duvarı / Latissimus Dorsi Flep Rekonstrüksiyonu',
      badge: 'Cerrahi Bağlam',
      tone: 'sky',
      items: [
        'El Sindaktili Cerrahisi (En Sık Pediatrik Başvuru): Genellikle okul öncesi dönemde yapılır; sağlam koldan IV/NIBP/SpO₂, etkilenen kolda turnike süresi takibi ve (kosta defekti yoksa) USG eşliğinde plevradan uzak aksiller blokla ağrısız derlenme + parmak perfüzyon artışı sağlanır.',
        'Göğüs Duvarı / Meme / Latissimus Dorsi Flebi: Kosta grefti, titanyum bar/mesh veya pediküllü kas flebi transferinde ince parietal plevra kolayca yırtılıp pnömotoraks yapabilir; flep sağkalımı için normotermi (> 36,5 °C), övolemi ve aşırı vazokonstriktörden kaçınma şarttır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akciğer Herniasyonu / İatrojenik Pnömotoraks ve Paradoksal Solunum Çöküşü',
    subtitle: 'Göğüs Duvarı Penceresinden Ani Şişme / Çökme + Pik Basınç Artışı + Hipoksemi',
    triggers: [
      'Etkilenen tarafta yanlışlıkla yapılan subklavyen kateter, torasik blok veya rekonstrüksiyon sırasında ince plevranın açılması',
      'Kosta agenezisi (Tip 3) zemininde N₂O kullanımı, yüksek PEEP veya derin spontan sedasyonla paradoksal hareket',
      'Pron/lateral pozisyonda korumasız göğüs duvarına doğrudan bası (kalp/akciğer kompresyonu)',
    ],
    recognition: [
      'Ani pik/plato hava yolu basıncı artışı, SpO₂ ve EtCO₂ düşüşü, etkilenen tarafta solunum sesi kaybı ve hipotansiyon (pnömotoraks!)',
      'Spontan solunumda göğüs penceresinde belirgin paradoksal içeri çökme veya öksürükle cilt altında ani şişlik (akciğer herniasyonu)',
    ],
    immediateSteps: [
      '1. FiO₂ %100 YAP, N₂O VARSA DERHAL KAPAT, cerrahı uyar ve (pron/lateral pozisyondaysa) korumasız göğüs penceresindeki tüm dış basıyı anında kaldır!',
      '2. SPONTAN PARADOKSAL ÇÖKÜŞSE: Derhal ETT ile hava yolunu güvenceye al ve kontrollü düşük–orta basınçlı ventilasyona (VT 6 mL/kg PBW · PEEP 4–5 cmH₂O) geç — göğüs duvarı anında stabilize olur.',
      '3. İATROJENİK PNÖMOTORAKS ŞÜPHESİNDE: Yatak başı POCUS (akciğer kayması kaybı!) ile hızla doğrula; tansiyon kliniği varsa grafi beklemeden cerrahla birlikte (veya 4.–5. İKA ön–orta aksiller hattan — sol tarafta dekstrokardi ve kalp konumuna dikkat ederek!) acil dekompresyon ve göğüs tüpü yerleştir!',
      '4. REKONSTRÜKSİYONDA AÇIK PLEVRA: Cerrah plevra defektini kapatırken kontrollü nazik inspiratuvar tutma ile hava boşaltılır ve kapalı su altı drenajı bağlanır.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=tension-pneumothorax',
    portalEmergencyLabel: 'Tansiyon Pnömotoraks Acil Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Poland tipi belirlendi: Tip 1 (izole kas) vs Tip 2–3 (kosta agenezisi / paradoksal hareket / akciğer herniasyonu).',
    'Sağlam (kontralateral) kol işaretlendi: Tüm IV erişim, arter hattı, NIBP, SpO₂ ve TOF sağlam koldan planlandı.',
    'Etkilenen tarafta subklavyen kateter, PECS, paravertebral ve interkostal bloklar kesinlikle yasaklandı.',
    'Sol defekt varsa bazal EKG ve EKO (mekanik dekstrokardi!) görüldü; defibrilasyon ped yerleşimi (AP / sağ parasternal) not edildi.',
    'Eşlik eden sendromlar tarandı: Poland–Möbius (mikrognati/aspirasyon), Klippel-Feil (füze boyun), skolyoz ve renal agenezi (NSAİİ öncesi kreatinin!).',
    'Tip 3 kosta defektinde kontrollü ventilasyon (VT 6 mL/kg PBW, PEEP 4–6 cmH₂O, N₂O kapalı), korumasız göğüs penceresine bası önlemi ve odada POCUS/torakostomi seti hazır.',
  ],
  contextualLinks: [
    {
      label: 'Pektus Deformiteleri (Göğüs Ön Duvarı & Sağ Kalp Basısı)',
      href: '#arac=comorbidities&sub=pectus-deformities',
      badge: 'Komorbidite',
    },
    {
      label: 'Kifoskolyoz (Eşlik Eden Skolyoz & Restriktif Toraks)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Komorbidite',
    },
    {
      label: 'Asfiksiyan Torasik Distrofi — Jeune Sendromu (ORPHA:474)',
      href: '#arac=comorbidities&sub=jeune-syndrome',
      badge: 'Öksüz · Toraks',
    },
    {
      label: 'Pnömotoraks (POCUS, N₂O Fiziği & Acil Dekompresyon)',
      href: '#arac=comorbidities&sub=pneumothorax',
      badge: 'Komorbidite',
    },
    {
      label: 'Tansiyon Pnömotoraks — Acil Kriz Protokolü',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil Kriz',
    },
    {
      label: 'Preoperatif Pulmoner Risk & Solunum Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-op Modül',
    },
  ],
  references: [
    {
      citation:
        'Orphanet (ORPHA:2911) & OrphanAnesthesia — Anaesthesia recommendations for Poland syndrome.',
      type: 'orphan',
      note: 'İpsilateral subklavyen/torasik blok yasağı, kontralateral monitörizasyon, Tip 3 kosta defektinde kontrollü ventilasyon ve MH efsanesinin çürütülmesi.',
    },
    {
      citation:
        'Foucras L, Grolleau-Raoux JL, Chavoin JP. Poland’s syndrome: clinic series and thoraco-mammary reconstruction. Report of 27 cases. Ann Chir Plast Esthet. 2003 & Romanini MV, et al. Poland syndrome: a proposed classification system and perspectives on diagnosis and treatment. Semin Pediatr Surg. 2018.',
      type: 'guideline',
      note: 'Poland Sendromu Tip 1–3 klinik sınıflaması, kosta agenezisi, dekstrokardi ve göğüs duvarı/flep rekonstrüksiyonu ilkeleri.',
    },
    {
      citation:
        'Khandelwal A, Sokhal N, Bithal PK, et al. Anesthetic considerations in Poland syndrome (and Poland-Möbius syndrome): airway, paradoxical chest wall motion, and MH safety review. J Anaesthesiol Clin Pharmacol / Paediatr Anaesth.',
      type: 'trial',
      note: 'Paradoksal göğüs duvarı hareketi, akciğer herniasyonu, Poland–Möbius zor hava yolu ve güncel MH güvenliği değerlendirmesi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Coté CJ, Lerman J, Anderson BJ. A Practice of Anesthesia for Infants and Children (6th Ed.) — Congenital Chest Wall Deformities.',
      type: 'textbook',
      note: 'Konjenital göğüs duvarı defektlerinde ventilasyon, pozisyonlama ve pediatrik/erişkin anestezi yönetimi.',
    },
  ],
};
