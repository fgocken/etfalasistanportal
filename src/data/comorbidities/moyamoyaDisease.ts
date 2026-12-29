import { ComorbidityDefinition } from '../../types/comorbidities';

export const moyamoyaDisease: ComorbidityDefinition = {
  id: 'moyamoya-disease',
  name: 'Moyamoya Hastalığı ve Sendromu (Non-Nöroşirürjik Komorbidite, Çift Yönlü CO₂/KB Tuzağı, Pediatrik & Post-Bypass)',
  englishName:
    'Moyamoya Disease & Syndrome (ORPHA:2573) — Bidirectional CO₂ Trap (Hypocapnia Vasoconstriction vs Hypercapnia Steal), Pediatric Crying / Fasting / Awake A-Line Ban, Adult Hemorrhagic Phenotype, Post-Bypass Donor STA Protection & CHS, Obstetric Epidural & Secondary Syndromes (SCD/Down/NF1/Graves)',
  shortCode: 'Moyamoya',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:2573',
  aliases: [
    'Moyamoya Hastalığı',
    'Moyamoya Sendromu',
    'Moyamoya Disease',
    'Moyamoya Syndrome',
    'MMD',
    'MMS',
    'ORPHA:2573',
    'RNF213',
    'Suzuki Evrelemesi',
    'STA-MCA Bypass Sonrası',
    'EDAS Sonrası',
    'Serebral Hiperperfüzyon Sendromu',
  ],
  tags: [
    { label: 'ORPHA:2573 · Kesin Normokapni (PaCO₂ 35–40): Hipokapni = İnme · Hiperkapni = Steal!', tone: 'rose' },
    { label: 'Pediatrik Altın Kural: Preop Kesintisiz IV Hidrasyon + Anksiyoliz · Ağlama & Uyanık A-Line ✕!', tone: 'amber' },
    { label: 'Hipotansiyon ✕ (Bazal MAP %100–110) · Post-Bypass Temporal Bası ✕ & CHS Penceresi!', tone: 'indigo' },
    { label: 'Aspirin Devam · NIRS · Normotermi · Obstetrikte Erken Epidural · AHA/ASA 2023 & Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'AHA/ASA 2023 Moyamoya · 2021 Japanese Guidelines · OrphanAnesthesia ORPHA:2573 · Stoelting’s 8e',
  summary:
    'Moyamoya Hastalığı (MMD — ORPHA:2573; Japonca “duman bulutu”), terminal internal karotid arterler ile proksimal ACA/MCA dallarının progresif bilateral stenoz-oklüzyonu ve buna yanıt olarak gelişen kırılgan bazal kollateral ağıyla karakterize nadir bir serebrovasküler arteriyopatidir (eşlik eden sistemik hastalık varsa Moyamoya Sendromu — MMS). (Direkt STA-MCA / indirekt EDAS revaskülarizasyon cerrahisinin kendi prosedür protokolü portalın Prosedürler modülündedir.) Non-nöroşirürjik cerrahiye (genel cerrahi, KBB/diş, ortopedi, doğum/sezaryen, kalp cerrahisi veya MRG/DSA sedasyonu) gelen Moyamoya hastasında altı anestezi kuralı perioperatif inmeyi ve kanamayı önler: (1) Çift yönlü CO₂ tuzağı — hipokapni (< 35 mmHg) kollateral vazokonstriksiyonla akut iskemik inme, hiperkapni (> 45 mmHg) ise sağlam damarları genişleterek kronik maksimal dilate iskemik alandan kan çalma (“intraserebral steal”) yapar → KESİN NORMOKAPNİ (PaCO₂ 35–40 mmHg) şarttır; (2) Çift yönlü KB dar penceresi — hipotansiyon (bazalin −%10–15 altı) iskemik inme, aşırı hipertansif pik ise erişkin hemorajik fenotipte kanama veya yakın direkt bypass sonrası Serebral Hiperperfüzyon Sendromu (CHS) yapar (bazal MAP %100–110 korunur!); (3) Pediatrikte ağlama/hiperventilasyon ve uzun açlık/dehidratasyon katastrofik inme tetikleyicisidir → preop kesintisiz IV izotonik hidrasyon + preop anksiyoliz + UYANIK ARTER HATTI YASAĞI (çocukta indüksiyon sonrası!); (4) İskemik fenotipte/bypasslı hastada düşük doz Aspirin kesilmez, normotermi (36,0–37,0 °C) ve normoglisemi (110–180 mg/dL) korunur; (5) Revaskülarizasyon sonrası hastada donör STA/temporal greft bölgesine yüz maskesi kayışı veya pozisyon basısı MUTLAK ✕ (indirekt EDAS/EMS sonrası neovaskülarizasyon 3–6 ay sürer!); (6) Sekonder Moyamoya Sendromu (Orak Hücreli Anemi, Down servikal instabilite/KKH, NF-1 feokromositoma, Graves tirotoksikozu) ve gebelikte erken ağrısız epidural analjezi mutlaka planlanır.',
  redFlagBanner: {
    title: 'MOYAMOYA 5 MUTLAK ANESTEZİ TUZAĞI — ÇİFT YÖNLÜ CO₂ (HİPOKAPNİ = İNME · HİPERKAPNİ = STEAL), PEDİATRİK AĞLAMA / AÇLIK / UYANIK A-LINE YASAĞI, HİPOTANSİYON, POST-BYPASS TEMPORAL BASI VE ASPİRİN / SENDROM TARAMASI',
    message:
      '1) KESİN NORMOKAPNİ (PaCO₂ 35–40 mmHg): HİPOKAPNİ (< 35 — AĞLAMA, AĞRI, HİPERVENTİLASYON) KOLLATERAL VAZOKONSTRİKSİYONLA AKUT İSKEMİK İNME YAPAR; HİPERKAPNİ (> 45) SAĞLAM DAMARLARA KAN KAÇIRARAK İNTRASEREBRAL ÇALMA (“STEAL”) OLUŞTURUR! 2) PEDİATRİK ALTIN KURAL: UZUN AÇLIK/DEHİDRATASYON ✕ (PREOP GECE/SABAH KESİNTİSİZ IV İZOTONİK HİDRASYON!), AĞLAMA ✕ (PREOP ANKSİYOLİZ!), İNDÜKSİYON ÖNCESİ UYANIK ARTER HATTI MUTLAK ✕ (İNDÜKSİYON SONRASI TAKILIR!). 3) HİPOTANSİYON MUTLAK ✕: BAZAL MAP’İN %10–15 ALTI BİLE WATERSHED ENFARKTI YAPAR → FENİLEFRİN/NORADRENALİN HAZIR, SODYUM NİTROPRUSİD / DERİN HİPOTANSİYON ✕! (ERİŞKİN HEMORAJİK FENOTİP & YAKIN DİREKT BYPASS CHS PENCERESİNDE ANİ HT PİKİ DE ✕!). 4) POST-BYPASS HASTADA DONÖR STA/TEMPORAL BÖLGEYE MASKE KAYIŞI, BAŞ BANDI VEYA POZİSYON BASISI MUTLAK ✕ (GREFT OKLÜZYONU = İNME!). 5) ASPİRİN & SENDROMLARI UNUTMA: ASPİRİN KESİLMEZ; DOWN (ATLANTOAKSİYEL!), NF-1 (FEOKROMOSİTOMA!), ORAK HÜCRELİ ANEMİ & GRAVES (TİROTOKSİKOZ = İNME!) TARA!',
  },
  cockpitHighlights: [
    {
      label: 'Çift Yönlü CO₂ Dar Penceresi',
      value: 'PaCO₂ 35–40 mmHg (Katı!)',
      detail: 'Hipokapni (< 35) = kollateral vazokonstriksiyon/inme! Hiperkapni (> 45) = intraserebral steal! EtCO₂–PaCO₂ farkını AKG ile doğrula.',
      tone: 'rose',
    },
    {
      label: 'Pediatrik: Açlık & Ağlama ✕',
      value: 'Preop IV Sıvı + Anksiyoliz',
      detail: 'Gece/sabah kesintisiz izotonik IV hidrasyon + oral/IN Midazolam veya Deksmedetomidin! Çocukta uyanık A-line ASLA takılmaz!',
      tone: 'amber',
    },
    {
      label: 'KB Hedefi & Post-Bypass',
      value: 'Bazal MAP %100–110 · Bası ✕',
      detail: 'Hipotansiyon ✕ (Fenilefrin/Noradrenalin)! Erişkin hemorajik & yakın direkt bypass CHS’de HT piki ✕! Temporal grefte bası ✕!',
      tone: 'indigo',
    },
    {
      label: 'Reoloji, NIRS & Obstetrik',
      value: 'Aspirin Devam · Hkt %30–35',
      detail: 'Normotermi (36,0–37,0 °C), glukoz 110–180, NIRS trendi; gebelikte ağrı/hiperventilasyonu önleyen erken epidural (ergot ✕!).',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Progresif Terminal İKA Stenozu & Kırılgan Bazal Kollateraller (Suzuki Evre I–VI · RNF213): Willis poligonu tabanındaki ana arterler ilerleyici olarak daralırken, beyin tabanında anjiyografide sigara dumanı (“moyamoya”) gibi görünen ince, elastik laminası zayıf bazal kollateral ağı gelişir. Serebral perfüzyon kronik olarak sınırda olduğundan damarlar zaten maksimal vazodilatasyon halindedir (serebrovasküler rezerv tükenmiştir!).',
    'Bimodal Klinik — Çocukta İskemi vs Erişkinde Hemoraji + İskemi: Pediatrik hastalar ağırlıklı olarak ağlama, sıcak çorbaya üfleme, egzersiz veya dehidratasyonun tetiklediği hipokapnik TİA ve watershed iskemik inmeleriyle başvurur. Erişkinlerde ise hem iskemik inme hem de kırılgan moyamoya damarlarının ve eşlik eden periventriküler/kollateral anevrizmaların rüptürüne bağlı İKH/İVH (mortalite nedeni!) sık görülür.',
    'Çift Yönlü CO₂ Duyarlılığı (Hipokapnik Vazokonstriksiyon vs Hiperkapnik “Steal”): Hipokapni (PaCO₂ < 35) kollateral ve kortikal arteriyolleri daraltarak kritik perfüzyonu keser ve dakikalar içinde inme oluşturur. Buna karşılık hiperkapni (PaCO₂ > 45) otoregülasyonunu koruyan sağlam bölgeleri dilate ederken zaten maksimal dilate olan iskemik alandan kan çalarak (“intraserebral steal”) iskemiyi paradoksal olarak derinleştirir!',
    'Revaskülarizasyon Fizyolojisi (Direkt STA-MCA vs İndirekt EDAS/EMS) & Sekonder Moyamoya Sendromu: Direkt STA-MCA bypass akımı anında artırır ancak ilk 1–2 haftada Serebral Hiperperfüzyon Sendromu (CHS — baş ağrısı, nöbet, fokal defisit, kanama!) riski taşır; indirekt EDAS/EMS’de ise yeni damar gelişimi 3–6 ay sürdüğünden hasta bu sürede hâlâ yüksek iskemik risk altındadır. Orak hücreli anemi, Down sendromu, NF-1, kraniyal radyoterapi ve Graves hipertiroidisi sekonder Moyamoya Sendromu (MMS) oluşturur.',
  ],
  severityClassification: {
    title: 'Moyamoya Klinik Fenotipleri ve Non-Nöroşirürjik Cerrahi Triyajı',
    rows: [
      {
        stage: 'Fenotip 1 — Pediatrik / Yüksek Riskli İskemik Fenotip (Sık TİA · Son 3 Ayda İnme · < 3 Yaş · Posterior Tutulum)',
        criteria:
          'Ağlama/hiperventilasyon/dehidratasyonla tetiklenen TİA (> 2/ay), son 3 ayda iskemik inme, < 3 yaş veya yaygın bilateral Suzuki Evre III–V tutulum.',
        anestheticImplication:
          'ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİYİ NÖROLOJİ/NÖROŞİRÜRJİ İLE ERTELE VEYA YÜKSEK RİSKLİ YOLA AL! Preop kesintisiz IV izotonik hidrasyon + anksiyoliz + uyanık A-line ✕ + PaCO₂ 35–40 + bazal MAP %100–110 + NIRS + post-op Pediatrik/Nöro-YBÜ!',
      },
      {
        stage: 'Fenotip 2 — Erişkin Hemorajik Fenotip veya Kollateral Anevrizma Eşlikli Moyamoya',
        criteria:
          'Geçirilmiş İKH/İVH öyküsü, kırılgan periventriküler kollateraller veya eşlik eden serebral anevrizma.',
        anestheticImplication:
          'Çift yönlü dar pencere: hem hipotansiyon (iskemi) hem hipertansif pik (> bazal +%15–20 → kanama!) kesinlikle önlenir; koopere erişkinde indüksiyon öncesi A-line, Esmolol/Nikardipin + Fenilefrin/Noradrenalin hazır!',
      },
      {
        stage: 'Fenotip 3 — Revaskülarizasyon Sonrası (Yakın Direkt STA-MCA < 4 Hafta vs İndirekt EDAS/EMS < 6 Ay)',
        criteria:
          'Yakın direkt bypass (CHS penceresi!) veya neovaskülarizasyonu henüz olgunlaşmamış indirekt EDAS/EMS hastası.',
        anestheticImplication:
          'Elektif cerrahi mümkünse direkt bypass sonrası ≥ 4–6 hafta, indirekt EDAS/EMS sonrası ≥ 3–6 ay ertelenir. Acil/elektif her cerrahide DONÖR STA/TEMPORAL BÖLGEYE MASKE KAYIŞI / BAŞ BANDI BASISI MUTLAK ✕; Aspirin devam!',
      },
      {
        stage: 'Fenotip 4 — Sekonder Moyamoya Sendromu (Orak Hücreli Anemi · Down · NF-1 · Graves · Kraniyal RT)',
        criteria:
          'Moyamoya arteriyopatisine eşlik eden sistemik genetik, hematolojik veya endokrin komorbidite.',
        anestheticImplication:
          'Moyamoya normokapni/normotansiyon kurallarına ek olarak: Down’da servikal in-line stabilizasyon + KKH; SCD’de normotermi/övolemi/HbS hedefi; NF-1’de feokromositoma + hava yolu nörofibromu; Graves’te tam ötiroidi şarttır!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Çift Yönlü CO₂ Tuzağı — Kesin Normokapni (PaCO₂ 35–40 mmHg · Hipokapni = İnme, Hiperkapni = Steal!)',
      content:
        'Moyamoya’da PaCO₂ en kritik tek değişkendir: PaCO₂ < 35 mmHg (ağlama, ağrı, agresif mekanik ventilasyon) kollateral vazokonstriksiyonla dakikalar içinde akut iskemik inme oluşturur; PaCO₂ > 45 mmHg ise sağlam damarları dilate edip kronik maksimal dilate iskemik yataktan kan çalar (“steal”)! EtCO₂–PaCO₂ gradyanı AKG ile kalibre edilerek kesin 35–40 mmHg sürdürülür.',
    },
    {
      number: 2,
      title: 'Çift Yönlü KB Dar Penceresi: Hipotansiyon MUTLAK ✕ (Bazal MAP %100–110) · Hemorajik/CHS’de HT Piki ✕!',
      content:
        'Bazal MAP’in %10–15 altına düşen kısa bir indüksiyon hipotansiyonu bile watershed enfarktı yapar → indüksiyon öncesi övolemi + anlık Fenilefrin/Noradrenalin desteği şarttır (Sodyum Nitroprusid/Nitrogliserin ✕!). Buna karşın erişkin hemorajik fenotipte veya yakın direkt STA-MCA bypass sonrası CHS penceresinde ani hipertansif pikten de kaçınılır (yaşa ve hastanın kendi bazaline göre dar hedef!).',
    },
    {
      number: 3,
      title: 'Pediatrik Altın Kural: Preop Kesintisiz IV İzotonik Hidrasyon + Anksiyoliz · Ağlama & Uyanık A-Line ✕!',
      content:
        'Çocuk Moyamoya hastasında gece açlığı hemokonsantrasyon ve viskozite artışıyla trombotik inme, preop ağlama ise hiperventilasyon-hipokapniyle vazokonstriktif inme yapar! Bu nedenle ameliyat öncesi gece/sabah KESİNTİSİZ IV izotonik sıvı (övolemi, hedef Hkt ~%30–35!) başlanır, güçlü preop anksiyoliz (oral/intranazal Midazolam veya Deksmedetomidin) verilir ve çocukta A-line ASLA uyanıkken değil indüksiyon sonrası sakin ortamda takılır!',
    },
    {
      number: 4,
      title: 'Düşük Doz Aspirin Kesilmez — Normotermi (36,0–37,0 °C), Normoglisemi & Nöbet Koruması!',
      content:
        'İskemik fenotipli veya bypass geçirmiş Moyamoya hastalarında kronik düşük doz Aspirin (81–100 mg/gün veya pediatrik 3–5 mg/kg) cerrahi kanama riski mutlak gerektirmiyorsa KESİLMEZ (rebound tromboz/inme!). Hipotermi serebral vazospazm ve kan viskozitesini artırır, ateş (> 37,5 °C) CMRO₂’yi yükseltir → aktif normotermi, glukoz 110–180 mg/dL ve antiepileptik devamı zorunludur.',
    },
    {
      number: 5,
      title: 'Post-Bypass Donör STA / Temporal Greft Koruması: Yüz Maskesi Kayışı, Baş Bandı ve Yan Bası MUTLAK ✕!',
      content:
        'Direkt STA-MCA veya indirekt EDAS/EMS revaskülarizasyonu geçirmiş hasta non-nöroşirürjik bir cerrahiye geldiğinde beyin kanlanması dıştan gelen yüzeyel temporal arter (STA) veya kas-dura pedikülüne bağımlıdır! Temporal bölgeye sıkı yüz maskesi/NIV kayışı, gözlük/baş bandı, cerrahi baş desteği veya yan yatış basısı grefti tıkayarak ani masif inme yapar; ameliyat ekibi sözlü ve yazılı uyarılır!',
    },
    {
      number: 6,
      title: 'Anestezi Tekniği, NIRS, Obstetrik Epidural & Sekonder Sendromlar (SCD / Down / NF-1 / Graves)',
      content:
        'Hem Propofol TIVA hem düşük-orta MAC Sevofluran (≤ 1 MAC — yüksek MAC volatil serebral çalma yapabilir!) normokapni ve normotansiyonla güvenlidir; bilateral NIRS trendi sessiz hipoperfüzyonu erken yakalar. Gebelikte doğum ağrısı hiperventilasyonunu önlemek için erken ağrısız epidural (hipotansiyonu Fenilefrin ile sıfırlayarak; Metilergonovin ✕!) idealdir. Sekonder sendromlarda Down (servikal), SCD, NF-1 (feokromositoma) ve Graves (ötiroidi) kuralları eş zamanlı uygulanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Arteryel CO₂ (PaCO₂ — En Kritik Hedef!)',
      direction: 'stable',
      target: 'Kesin Normokapni: PaCO₂ 35–40 mmHg (Hipokapni < 35 ✕ · Hiperkapni > 45 ✕)',
      rationale: 'Hipokapni kollateral vazokonstriksiyonla akut inme; hiperkapni sağlam damarlara kan kaçırarak intraserebral çalma (“steal”) yapar.',
    },
    {
      parameter: 'Ortalama Arter Basıncı (MAP — Yaş & Fenotipe Özel)',
      direction: 'avoid_swing',
      target: 'İskemik Fenotip: Bazal MAP’in %100–110’u (Bazalin −%10’u ✕!) | Hemorajik / Yakın Direkt Bypass (CHS): Bazal ±%10 (HT Piki ✕!)',
      rationale: 'Hipotansiyon watershed iskemik enfarkt; aşırı HT piki erişkin hemorajik fenotipte kanama veya yakın direkt bypass sonrası CHS oluşturur.',
    },
    {
      parameter: 'Volüm, Reoloji & Hematokrit',
      direction: 'stable',
      target: 'Preop Kesintisiz İzotonik %0,9 NaCl / Dengeli Kristalloid · Hkt %30–35 · %5 Dekstroz ✕',
      rationale: 'Dehidratasyon ve hemokonsantrasyon mikrotrombozla inme yapar; ağır anemi (Hb < 8–9 g/dL) oksijen sunumunu, hipotonik sıvı ödemi bozar.',
    },
    {
      parameter: 'Sıcaklık, Glukoz & Serebral Oksimetri (NIRS)',
      direction: 'stable',
      target: 'Sıcaklık 36,0–37,0 °C · Glukoz 110–180 mg/dL · NIRS Bazalin ≥ %80’i (≤ %20 Düşüş ✕)',
      rationale: 'Hipotermi vazospazm/viskozite ↑, ateş CMRO₂ ↑, hiperglisemi iskemik hasarı büyütür; NIRS düşüşü sessiz hipoperfüzyonu uyarır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Sodyum Nitroprusid, IV Nitrogliserin & Derin Hipotansiyon Yapan Ajanlar',
        detail: 'Hem sistemik hipotansiyonla CPP’yi düşürür hem de serebral vazodilatasyonla intraserebral çalma (“steal”) ve KİB artışı oluşturur!',
        alternative: 'Erişkinde HT pikinde titre IV Nikardipin veya Esmolol; hipotansiyonda Fenilefrin/Noradrenalin',
      },
      {
        agent: 'Aşırı Yüksek Doz Volatil Ajanlar (> 1–1,2 MAC Desfluran / İzofluran) & Kontrolsüz Hiperventilasyon',
        detail: 'Yüksek MAC volatiller serebral otoregülasyonu bozup çalma fenomeni ve hipotansiyon; hiperventilasyon ise kollateral vazokonstriksiyon/inme yapar!',
        alternative: 'Propofol TIVA + Remifentanil veya ≤ 1 MAC Sevofluran + kesin PaCO₂ 35–40 mmHg',
      },
      {
        agent: 'Obstetride Metilergonovin (Ergot Türevleri) & Vazospastik Ajanlar',
        detail: 'Şiddetli serebral vazospazm ve hipertansif pikle hem iskemik inme hem hemorajik rüptür tetikler!',
        alternative: 'Yavaş titre Oksitosin veya Karbetosin (hipotansiyona karşı eş zamanlı Fenilefrin hazır!)',
      },
      {
        agent: 'Hipotonik %5 Dekstroz, Uzun Açlık / Dehidratasyon & Eski İnme Hemiparezisinde Süksinilkolin',
        detail: 'Açlık/dehidratasyon trombotik inme, %5 Dekstroz ödem/hiperglisemi, eski hemiparezide Süksinilkolin hiperkalemik arrest yapar.',
        alternative: 'Kesintisiz izotonik kristaloid hidrasyon ve Rokuronyum (sağlam koldan kantitatif TOF!)',
      },
    ],
    caution: [
      {
        agent: 'Spinal / Epidural Anestezi (Özellikle Yüksek Blok & Tek Doz Spinal)',
        detail: 'Ani sempatik blokaj kaynaklı hipotansiyon hızla watershed iskemik inme oluşturabilir!',
        alternative: 'Kullanılacaksa yavaş titre epidural + profilaktik Fenilefrin/Noradrenalin infüzyonu + tam övolemi',
      },
      {
        agent: 'Ağrı, Uyanma Deliryumu (Emergence Agitation) & Post-op Titreme',
        detail: 'Pediatrikte uyanma ajitasyonu/ağlama hiperventilasyonla hipokapnik inme; titreme ise CMRO₂ ve oksijen tüketimi patlaması yapar!',
        alternative: 'Multimodal ağrı kontrolü + Deksmedetomidin / Fentanil ile pürüzsüz uyanma + aktif ısıtma',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA + Remifentanil veya Düşük-Orta MAC Sevofluran (≤ 1 MAC) + Rokuronyum/Sugammadeks',
        detail: 'Normokapni ve bazal MAP %100–110 korunduğunda serebral metabolizmayı azaltır, hızlı ve pürüzsüz nörolojik uyanma sağlar.',
      },
      {
        agent: 'Fenilefrin / Noradrenalin (Profilaktik İnfüzyon) + Preop Oral/IN Midazolam veya Deksmedetomidin (Pediatrik Anksiyoliz)',
        detail: 'İndüksiyon hipotansiyonunu ve çocukta ağlama kaynaklı hipokapnik inmeyi kaynağında önler.',
      },
      {
        agent: 'Gebelikte Erken Ağrısız Epidural Analjezi (Hipotansiyon Profilaksili)',
        detail: 'Doğum ağrısına bağlı maternal hiperventilasyonu (hipokapni!) ve 2. evre Valsalva piklerini önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Düşük Doz Aspirin (81–100 mg/gün · Pediatrik 3–5 mg/kg — İskemik Fenotip / Post-Bypass)',
        action: 'continue',
        actionLabel: 'MÜMKÜNSE KESİNLİKLE DEVAM (REBOUND İNME / GREFT TROMBOZU ✕!)',
        timing: 'Ameliyat sabahı dahil sürdürülür (yalnızca kapalı kompartman / intrakraniyal cerrahide ekip kararı)',
        rationale: 'Moyamoya kollaterallerinde ve STA-MCA anastomozunda trombotik tıkanmayı önler.',
      },
      {
        drugClass: 'Antiepileptikler (Nöbet Öyküsü Varsa)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM (ORAL ALAMAZSA IV)',
        timing: 'Zamanında uygulanır',
        rationale: 'Perioperatif nöbet ani CMRO₂ patlaması ve hiperventilasyon/hipoksiyle inme tetikler.',
      },
      {
        drugClass: 'Kalsiyum Kanal Blokerleri / Antihipertansifler (Kronik HT veya Migrenöz Baş Ağrısı İçin)',
        action: 'continue',
        actionLabel: 'DİKKATLİ TİTRE DEVAM (İNDÜKSİYONDA HİPOTANSİYON ✕ · REBOUND HT ✕)',
        timing: 'ACEi/ARB’ler iskemik fenotipte şiddetli indüksiyon hipotansiyonu riskiyle sabah kesilebilir; beta-bloker/KKB hemodinamiye göre bireyselleştirilir',
        rationale: 'İskemik Moyamoya’da derin indüksiyon hipotansiyonu en büyük düşmandır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Son 3 Ayda Akut İskemik/Hemorajik İnme, Sıklaşan TİA (> 2/Ay) veya Yeni Direkt Bypass (CHS Penceresi < 4 Hafta)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİYİ MUTLAK ERTELE',
      detail: 'Perioperatif inme riski en yüksek dönemdir; nöroloji/nöroşirürji stabilizasyonu (ve gerekirse revaskülarizasyon) tamamlanır.',
    },
    {
      condition: 'Kontrolsüz Sekonder Sendrom (Aktif Tirotoksikoz / Graves, Akut Orak Hücreli Kriz veya Dışlanmamış NF-1 Feokromositoması)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Eşlikçi Sistemik Komorbiditeyi Stabilize Et',
      detail: 'Tirotoksikoz, ağır anemi/HbS krizi ve feokromositoma pikleri Moyamoya hastasında doğrudan katastrofik inme/kanama tetikler.',
    },
    {
      condition: 'Stabil Moyamoya Hastalığı veya Olgunlaşmış Post-Bypass (Sık TİA Yok · Övolemik · Aspirin Düzenli)',
      decision: 'proceed',
      decisionLabel: 'PREOP IV HİDRASYON, NORMOKAPNİ (35–40), BAZAL MAP %100–110 & NIRS İLE DEVAM',
      detail: 'Pediatrikte anksiyoliz + uyanık A-line yasağı, post-bypass hastada temporal bası yasağı uygulanarak güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Fenotip (iskemik vs hemorajik), son TİA/inme tarihi, ağlama/sıcak yemek/egzersizle tetiklenen semptomlar, bazal fokal defisitler ve geçirilmiş revaskülarizasyon (direkt STA-MCA mı, indirekt EDAS/EMS mi, hangi taraf, ne zaman?) netleştirilir.',
        'Sekonder Moyamoya Sendromu (Orak hücreli anemi, Down sendromu boyun/KKH, NF-1, Graves tiroid durumu, kraniyal RT öyküsü) mutlaka taranır.',
      ],
      diagnosticsAndLabs: [
        'Güncel Beyin MRG/MRA veya DSA raporu (Suzuki evresi, bilateral/posterior tutulum, kollateral anevrizma, bypass açıklığı!).',
        'Tam kan/Hkt (hedef %30–35; hemokonsantrasyon veya ağır anemi tespiti!), elektrolitler, glukoz, koagülasyon; sekonder sendroma göre HbS/TSH/servikal grafi/EKO.',
      ],
      optimizationAndConsults: [
        'Açlık süresi en aza indirilir; özellikle pediatrik ve yüksek riskli hastalarda ameliyat öncesi gece/sabah KESİNTİSİZ IV izotonik hidrasyon başlatılır ve Nöroloji/Nöroşirürji ile hedef KB aralığı ve Aspirin devamı yazılı teyit edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Propofol TIVA + Remifentanil veya düşük-orta MAC Sevofluran (≤ 1 MAC) + Rokuronyum/Sugammadeks; yüksek MAC volatil çalma riski ve derin hipotansiyon önlenir. Pediatrikte preop anksiyoliz (oral/IN Midazolam veya Deksmedetomidin) sonrası sakin indüksiyon yapılır.',
      ],
      monitoringAndAccess: [
        'İnvaziv Arter Hattı (tragus/Willis poligonu seviyesinde sıfırlanmış) — KRİTİK AYRIM: Koopere ERİŞKİNDE indüksiyon öncesi, PEDİATRİKTE ağlama/hiperventilasyon riskiyle KESİNLİKLE İNDÜKSİYON SONRASI takılır! Bilateral serebral NIRS, kapnografi + AKG ile PaCO₂ kalibrasyonu, özofageal/mesane ısı probu ve sağlam koldan TOF!',
      ],
      airwayManagement: [
        'Hipotansiyon ve HT piki yapmayan pürüzsüz video laringoskopi (Down sendromu eşlik ediyorsa servikal in-line stabilizasyon!). Post-bypass hastada yüz maskesi veya ETT bağı ASLA donör STA/temporal greft üzerine basmamalıdır!',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi övolemi + profilaktik Fenilefrin/Noradrenalin hazır! İskemik fenotipte bazal MAP %100–110 korunur (bazalin −%10’u ✕!); erişkin hemorajik fenotip veya yakın direkt bypass (CHS) hastasında ise ani HT pikleri Esmolol/Nikardipin ile yumuşatılır.',
      ],
      ventilationFluidPosition: [
        'Kesin normokapni (PaCO₂ 35–40 mmHg — hem < 35 hem > 45 ✕!), düşük-orta PEEP (venöz drenaj bozulmasın), izotonik %0,9 NaCl/dengeli kristalloid (hipotonik %5 Dekstroz ✕!), aktif ısıtma (36,0–37,0 °C), glukoz 110–180 mg/dL ve baş nötr/temporal basısız pozisyon!',
      ],
      emergenceAndExtubation: [
        'Ağrısız, ağlamasız/ajitasyonsuz ve öksürüksüz uyanma (çocukta uyanma ajitasyonunu önlemek için Deksmedetomidin / Fentanil desteği; erişkinde IV Lidokain/Esmolol!) ve uyanır uyanmaz eksiksiz fokal motor/konuşma muayenesi.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Yüksek riskli pediatrik (son 3 ay inme, sık TİA, < 3 yaş, posterior tutulum), hemorajik fenotip veya uzun cerrahi geçiren hastalar 24 saat Pediatrik/Nöro-YBÜ’de sürekli arter basıncı, saatlik nörolojik muayene ve normotermi takibinde izlenir.',
      ],
      analgesiaStrategy: [
        'Etkin multimodal analjezi (Parasetamol + dikkatli titre opioid — ağrıya bağlı ağlama ve hiperventilasyonu kesinlikle önle, ancak solunum depresyonuyla hiperkapnik steal de oluşturma!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Oral alım başlayana dek IV izotonik hidrasyon sürdürülür; Aspirin ve antiepileptikler ilk fırsatta verilir. Post-op 24–72 saat içinde yeni fokal güçsüzlük, konuşma bozukluğu, nöbet veya uyanma gecikmesinde acil Beyin BT / MRG-DWI çekilir (iskemik inme vs kanama / CHS!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'moyamoya-obstetric-syndromes-cpb',
      title: 'Üç Özel Klinik Senaryo: Gebelikte Moyamoya, Sekonder Sendromlar (SCD/Down/NF-1/Graves) & Kalp Cerrahisi (KPB)',
      badge: 'Obstetrik · Sendrom · KPB',
      tone: 'indigo',
      items: [
        'Gebelik & Doğum Yönetimi: Doğum sancısı kaynaklı hiperventilasyon (hipokapni = akut iskemik inme!) ve 2. evre Valsalva HT pikleri (hemorajik rüptür!) iki büyük tehdittir → ERKEN AĞRISIZ EPİDURAL ANALJEZİ (sempatik hipotansiyonu profilaktik Fenilefrin + övolemi ile sıfırlayarak!) + pasif 2. evre veya kontrollü sezaryen idealdir. Uterotonik olarak METİLERGONOVİN (vazospazm + HT piki!) MUTLAK ✕ → yavaş titre Oksitosin/Karbetosin!',
        'Sekonder Moyamoya Sendromu (MMS) Eşlikçi Kuralları: (1) Down Sendromu → atlantoaksiyel instabilite (servikal in-line stabilizasyon!) + KKH; (2) Orak Hücreli Anemi (SCD) → normotermi, tam oksijenasyon, övolemi ve HbS/Hb optimizasyonu; (3) Nörofibromatozis Tip 1 (NF-1) → gizli feokromositoma, renovasküler HT ve hava yolu nörofibromu dışlaması; (4) Graves / Hipertiroidi → tirotoksikoz inmeyi doğrudan tetiklediğinden ameliyat öncesi tam ötiroidi!',
        'Kardiyopulmoner Bypass (KPB) Gerektiren Kalp Cerrahisi: Non-pulsatil akım ve düşük perfüzyon basıncı Moyamoya’da yüksek inme riski taşır → KPB sırasında yüksek hedef MAP (≥ 70–80 mmHg), normotermi/hafif hipotermi (derin soğutma viskoziteyi artırır!), alfa-stat kesin normokapni, sürekli bilateral NIRS ve hemodilüsyonda Hkt ≥ %28–30 korunur.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Perioperatif Akut Fokal Nörolojik Defisit, TİA, Beklenmedik Uyanmama veya Post-Bypass CHS Krizi',
    subtitle: 'İskemik İnme (Hipokapni / Hipotansiyon) vs Hemorajik Rüptür / Hiperperfüzyon Ayrımı — İlk 60 Saniye',
    triggers: [
      'Hipokapni (ağlama, ağrı, aşırı mekanik ventilasyon → PaCO₂ < 35) veya hiperkapni (PaCO₂ > 45 → steal!)',
      'İndüksiyon/rejyonal hipotansiyonu (bazal MAP −%10–15 altı), dehidratasyon/hemokonsantrasyon veya post-bypass temporal greft basısı',
      'Erişkin hemorajik fenotipte ani hipertansif pik veya yakın direkt STA-MCA bypass sonrası CHS',
    ],
    recognition: [
      'İSKEMİK İNME / TİA: Uyanma gecikmesi, yeni tek taraflı hemiparezi/fasiyal asimetri, afazi, NIRS’te tek/çift taraflı ≥ %20 ani düşüş veya fokal nöbet!',
      'HEMORAJİK RÜPTÜR / POST-BYPASS CHS: Ani şiddetli baş ağrısı, anizokori, kusma, Cushing yanıtı veya yüksek tansiyonla birlikte ilerleyen nörolojik kötüleşme!',
    ],
    immediateSteps: [
      '1. CO₂, OKSİJENASYON & BASIYI ANINDA DÜZELT: FiO₂ 1,0 ver; AKG/EtCO₂ ile PaCO₂’yi derhal 35–40 mmHg’ye getir (ne hipo- ne hiperkapni!); post-bypass hastada temporal greft üzerindeki her türlü maske kayışı/bandaj/baş basısını ANINDA kaldır!',
      '2. HEMODİNAMİYİ FENOTİPE GÖRE RESTORE ET: İskemi/NIRS düşüşünde derhal izotonik %0,9 NaCl bolusu (10–20 mL/kg) + Fenilefrin/Noradrenalin ile MAP’i bazal veya +%10–15 üzerine çıkar! Hemoraji/anizokori veya yakın direkt bypass CHS şüphesinde ise aşırı HT pikini IV Nikardipin/Esmolol ile bazal/düşük-normal aralığa yumuşakça çek (Nitroprusid ✕!)!',
      '3. ACİL GÖRÜNTÜLEME & NÖROLOJİ / NÖROŞİRÜRJİ: Hipoglisemi, rezidüel blok (TOF) ve hipotermiyi anında dışla; ACİL BEYİN BT (kanama dışlaması!) + MRG-DWI / BT-Anjiyo ve Nöro-YBÜ / Pediatrik YBÜ transferini aktive et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Perioperatif Hipotansiyon & Perfüzyon Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Fenotip (pediatrik iskemik vs erişkin hemorajik), son TİA/inme tarihi, bypass öyküsü (STA-MCA/EDAS tarafı!) ve sekonder sendromlar (SCD/Down/NF-1/Graves) teyit edildi',
    'Preop açlık minimize edilip kesintisiz IV izotonik hidrasyon başlatıldı; pediatrikte preop anksiyoliz verildi ve uyanık A-line yapılmadı',
    'Kesin normokapni (PaCO₂ 35–40 mmHg — AKG ile doğrulandı!), bazal MAP %100–110 (hemorajik/CHS’de HT piki ✕) ve bilateral NIRS izlemi sağlandı',
    'Düşük doz Aspirin ve antiepileptikler kesilmedi; normotermi (36,0–37,0 °C), glukoz 110–180 mg/dL ve Hkt %30–35 korundu',
    'Post-bypass hastada temporal donör STA bölgesine maske kayışı/pozisyon basısı önlendi; ağrısız/ajitasyonsuz uyanma ve erken fokal nörolojik muayene yapıldı',
  ],
  contextualLinks: [
    {
      label: 'İnme / Serebrovasküler Olay — Stroke (İskemik Perfüzyon & Zamanlama)',
      href: '#arac=comorbidities&sub=stroke',
      badge: 'Nöroloji',
    },
    {
      label: 'Karotis Arter Hastalığı (Serebral Otoregülasyon, NIRS & Hiperperfüzyon CHS)',
      href: '#arac=comorbidities&sub=carotid-artery-disease',
      badge: 'Vasküler',
    },
    {
      label: 'İntraparankimal Hemoraji — İPH / İKH (Erişkin Hemorajik Moyamoya Yönetimi)',
      href: '#arac=comorbidities&sub=intraparenchymal-hemorrhage',
      badge: 'Nöroloji',
    },
    {
      label: 'Serebral Arteriovenöz Malformasyonlar — AVM (Steal, NPPB & Obstetrik Epidural)',
      href: '#arac=comorbidities&sub=arteriovenous-malformations',
      badge: 'Nöroloji',
    },
    {
      label: 'Nörofibromatozis — NF1 / NF2 (Sekonder Moyamoya, Feo & Hava Yolu Nörofibromu)',
      href: '#arac=comorbidities&sub=neurofibromatosis',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Perioperatif Hipotansiyon Acil Protokolü (Watershed İskemi Önleme)',
      href: '#arac=emergencies&sub=hypotension',
      badge: 'Acil Kriz',
    },
    {
      label: 'Perioperatif Hipertansif Kriz Protokolü (Hemorajik Fenotip & Post-Bypass CHS)',
      href: '#arac=emergencies&sub=hypertension',
      badge: 'Acil Kriz',
    },
    {
      label: 'Noradrenalin Protokolü (Hipotansiyon Önleme & Bazal MAP Koruması)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Nikardipin Protokolü (Hemorajik Moyamoya & CHS Pürüzsüz SKB Kontrolü)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Aspirin Protokolü (İskemik Moyamoya & Bypass Açıklığı Devamı)',
      href: '#tedavi=aspirin',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (Serebral Metabolizma Korumalı TIVA)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Sevofluran Protokolü (≤ 1 MAC Kontrollü Volatil Anestezi)',
      href: '#tedavi=sevoflurane',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Gonzalez NR, Amin-Hanjani S, Bang OY, et al.; AHA/ASA Stroke Council. Adult Moyamoya Disease and Syndrome: Current Perspectives and Future Directions: A Scientific Statement From the AHA/ASA. Stroke. 2023;54(10):e465–e479.',
      type: 'guideline',
      note: 'Erişkin Moyamoya hastalığı/sendromu fenotipleri, sekonder nedenler, antiagregan devamı, revaskülarizasyon sonrası CHS ve obstetrik yönetim.',
    },
    {
      citation:
        'Fujimura M, Tominaga T, Kuroda S, et al. 2021 Japanese Guidelines for the Management of Moyamoya Disease. Neurol Med Chir (Tokyo). 2022;62(4):165–170 & OrphanAnesthesia Guideline: Moyamoya Disease (ORPHA:2573).',
      type: 'orphan',
      note: 'ORPHA:2573 pediatrik ve erişkin anestezi kuralları, ağlama/hiperventilasyon yasağı, preop hidrasyon ve Down/SCD/NF-1 eşlikçileri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Parray T, Martin TW, Siddiqui S. Moyamoya Disease: A Review of the Disease and Anesthetic Management. J Neurosurg Anesthesiol. 2011;23(2):100–109.',
      type: 'textbook',
      note: 'Çift yönlü CO₂ duyarlılığı (hipokapni vazokonstriksiyon vs hiperkapni steal), bazal MAP %100–110, normotermi ve post-bypass donör greft koruması.',
    },
  ],
};
