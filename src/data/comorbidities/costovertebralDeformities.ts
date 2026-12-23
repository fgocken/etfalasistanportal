import { ComorbidityDefinition } from '../../types/comorbidities';

export const costovertebralDeformities: ComorbidityDefinition = {
  id: 'costovertebral-deformities',
  name: 'Kostovertebral İskelet Deformiteleri (Kifoz, Skolyoz, Kifoskolyoz ve Pektus)',
  englishName:
    'Costovertebral Skeletal Deformities — Kyphosis, Scoliosis, Kyphoscoliosis & Pectus Deformities (Extrinsic Restrictive Lung Disease & Corrective Spine Surgery)',
  shortCode: 'Kifoz / Skolyoz',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['norolojik_noromuskuler', 'kardiyovaskuler'],
  aliases: [
    'Kostovertebral İskelet Deformiteleri',
    'Costovertebral Skeletal Deformities',
    'Kifoz',
    'Kyphosis',
    'Skolyoz',
    'Scoliosis',
    'Kifoskolyoz',
    'Kyphoscoliosis',
    'Cobb Açısı',
    'Cobb Angle',
    'Göğüs Duvarı Restriktif Hastalığı',
    'Ekstrensek Restriktif Akciğer',
    'Pektus Ekskavatum',
    'Pektus Karinatum',
    'Haller İndeksi',
    'Ankilozan Spondilit',
    'Bambu Omurga',
    'Skolyoz Cerrahisi',
    'Spinal Füzyon',
    'IONM',
    'SSEP',
    'TcMEP',
    'POVL',
    'Postoperatif Görme Kaybı',
    'Stagnara Wake-Up Testi',
    'Kulaç Uzunluğu',
  ],
  tags: [
    { label: 'Cobb > 65° Restriktif · > 70° Semptomatik · > 100° Hiperkapni ve Grup 3 PH', tone: 'indigo' },
    { label: 'Altta Yatan Etiyolojiyi Araştır: Nöromusküler (DMD!) · Marfan · Ankilozan Spondilit', tone: 'rose' },
    { label: 'Omurga Cerrahisi (IONM: SSEP/MEP): TIVA + N₂O ✕ + OAB ≥ 80–85 + TXA + Prone POVL', tone: 'amber' },
    { label: 'Boy Yerine Kulaç Uzunluğu (SFT/PBW) · Nöraksiyelde USG · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ASA POVL Practice Advisory 2019 · SRS / IONM Nöromonitörizasyon Uzlaşıları · ESC/ERS Grup 3 PH 2022 · Stoelting’s 8. Baskı',
  summary:
    'Kifoz (torasik ön-arka eğrilik artışı), skolyoz (≥ 10° lateral eğrilik + vertebral rotasyon), kifoskolyoz ve pektus deformiteleri göğüs duvarı kompliyansını azaltarak ekstrensek restriktif akciğer hastalığına yol açar. İnterstisyel akciğer hastalığından (İAH) temel farkı, alveolokapiller membranın sağlam olmasıdır (FVC ↓, TLC ↓, FRC ↓, FEV₁/FVC normal, hacme düzeltilmiş DLCO/VA [KCO] normal!). Solunumsal şiddet Cobb açısıyla doğrudan ilişkilidir: > 60–65° restriktif patern başlar, > 70° belirgin kardiyopulmoner semptomlar gelişir, > 100° ise kronik hiperkapnik solunum yetmezliği, hipoksemi ve WHO Grup 3 pulmoner hipertansiyon (kor pulmonale) ortaya çıkar. Anestezi yönetiminin beş kritik ekseni vardır: (1) Altta yatan etiyolojiyi (özellikle nöromusküler hastalıklar [DMD, SMA — Süksinilkolin/volatil yasağı!], Marfan [aort], Ankilozan Spondilit [servikal kırık/zor hava yolu]) dışlamak; (2) Kısaltılmış boy yerine kulaç uzunluğu (arm span) ile SFT ve PBW hesaplamak; (3) Zor hava yolu ve rotasyonlu omurgada USG eşliğinde nöraksiyel yaklaşım; (4) Düzeltici omurga cerrahisinde IONM (SSEP/TcMEP) uyumlu TIVA, OAB ≥ 80–85 mmHg spinal kord koruması, Traneksamik Asit (TXA) ve prone pozisyonda serbest karın + postoperatif görme kaybı (POVL) koruması; (5) Ağır olgularda postoperatif NIV / YBÜ izlemidir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ALTTA YATAN HASTALIK, COBB > 100°, IONM VE PRONE POVL',
    message:
      '1) HER SKOLYOZU İDİYOPATİK SANMA! NÖROMUSKÜLER SKOLYOZDA (DMD, SMA, MİYOPATİ) SÜKSİNİLKOLİN (VE DMD’DE VOLATİL ANESTEZİKLER) ÖLÜMCÜL HİPERKALEMİK ARREST / RABDOMİYOLİZ YAPAR; ANKİLOZAN SPONDİLİTTE ZORLAYICI BOYUN EKSTANSİYONU SERVİKAL KIRIK VE TETRAPLEJİ YAPAR; MARFAN’DA AORT DİSEKSİYONU RİSKİ VARDIR! 2) COBB > 70–100° VEYA FVC < %40–50 OLAN HASTADA KRONİK HİPERKAPNİ, GRUP 3 PH VE POSTOPERATİF VENTİLATÖR BAĞIMLILIĞI RİSKİ YÜKSEKTİR — PRE-OP AKG, EKO VE EV NIV / YBÜ PLANLA! 3) DÜZELTİCİ OMURGA CERRAHİSİNDE IONM (SSEP / TcMEP) İZLENİYORSA VOLATİL (> 0,5 MAK), N₂O VE İDAME NMB KULLANMA (TIVA ALTIN STANDART) — ROD DÜZELTME SIRASINDA SPİNAL KORD İSKEMİSİNİ ÖNLEMEK İÇİN OAB ≥ 80–85 mmHg KORU! 4) PRONE POZİSYONDA KARIN TAMAMEN SERBEST OLMALI (BATIN BASISI → BATSON PLEKSUSU KANAMASI!) VE GÖZ KÜRESİNE SIFIR BASI + HAFİF BAŞ YUKARIDA POZİSYONLA POSTOPERATİF GÖRME KAYBINI (POVL) ÖNLE!',
  },
  cockpitHighlights: [
    {
      label: 'Cobb Açısı Risk Eşikleri',
      value: '> 65° Restriktif · > 100° Kor Pulm.',
      detail: 'FVC ↓, TLC ↓, normal DLCO/VA (KCO). Boy kısaldığı için SFT ve PBW hesabında kulaç uzunluğu (arm span) kullan!',
      tone: 'indigo',
    },
    {
      label: 'Etiyoloji Kırmızı Bayrakları',
      value: 'DMD / SMA · Marfan · AS',
      detail: 'Nöromuskülerde Süksinilkolin ✕ (DMD’de volatil ✕) · Marfan: EKO/aort · Ankilozan Spondilit: uyanık fiberoptik!',
      tone: 'rose',
    },
    {
      label: 'Omurga Cerrahisi ve IONM',
      value: 'TIVA · OAB ≥ 80–85 · TXA',
      detail: 'SSEP / TcMEP için Propofol + Remifentanil TIVA, N₂O ✕, idame NMB ✕ · Serbest karın · Göz koruması (POVL)!',
      tone: 'amber',
    },
    {
      label: 'Nöraksiyel ve Post-Op',
      value: 'Omurga USG · Kaf Kaçağı · NIV',
      detail: 'Rotasyonlu/füzyonlu omurgada kör spinal/epidural zor → pre-prosedürel USG! Uzun prone sonrası kaf kaçak testi.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Ekstrensek Restriktif Mekanik ve Kulaç Uzunluğu (Arm Span) Kuralı: Göğüs duvarı deformitesi ve kostovertebral eklem sertliği göğüs duvarı kompliyansını belirgin düşürür; bunun sonucunda TLC, FVC, FRC ve vital kapasite (VC) azalır, solunum işi artar ve hasta hızlı-sığ solunum paternine geçer. İAH’nin aksine akciğer parankimi ve alveolokapiller membran sağlam olduğundan hacme düzeltilmiş difüzyon kapasitesi (DLCO/VA veya KCO) genellikle normaldir. Kifoskolyozda ayakta boy yapay olarak kısaldığı için SFT beklenen değerleri ve PBW (tidal volüm!) mutlaka kulaç uzunluğu (parmak ucundan parmak ucuna) veya ulna uzunluğundan hesaplanmalıdır.',
    'Cobb Açısı, Erken Başlangıç ve Grup 3 Pulmoner Hipertansiyon: 5–8 yaşından önce başlayan ağır skolyoz, postnatal alveoler çoğalmayı engelleyerek (hipoplastik akciğer!) erişkinlikte çok daha ağır solunum yetmezliğine yol açar. Torasik Cobb açısı > 60–65° olduğunda restriktif bozukluk, > 70°’de egzersiz kısıtlanması ve gece hipoventilasyonu, > 100°’de ise kronik hiperkapni (PaCO₂ ↑), kronik hipoksemi, hipoksik pulmoner vazokonstriksiyon (HPV) ve geri dönüşümsüz WHO Grup 3 PH / sağ kalp yetmezliği (kor pulmonale) gelişir.',
    'Pektus Ekskavatum ve Karinatum: Pektus ekskavatumda sternumun arkaya çökmesi (BT’de Haller indeksi = transvers göğüs çapı / ön-arka sternovertebral mesafe > 3,25 ağır!) sağ atriyum ve sağ ventriküle doğrudan mekanik bası yaparak diyastolik dolumu, atım hacmini ve egzersiz kapasitesini kısıtlayabilir; ayrıca mitral kapak prolapsusu (%15–20) ve Marfan sendromu eşlik edebilir.',
    'Prone Pozisyon ve Omurga Cerrahisi Hemodinamisi: Yüzüstü (prone) pozisyonda yetersiz destekle batına bası uygulanması vena kava inferioru (IVC) sıkıştırır → hem kalbe venöz dönüş ve kardiyak debi düşer hem de kan valfsiz vertebral/epidural venöz pleksusa (Batson pleksusu) yönlenerek cerrahi sahada kontrolsüz venöz kanamaya yol açar. Ayrıca düzeltici rod manevraları sırasında aşırı traksiyon veya hipotansiyon anterior spinal arter akımını keserek paraplejiye neden olabilir.',
  ],
  severityClassification: {
    title: 'Cobb Açısı, Etiyoloji ve Perioperatif Kardiyopulmoner Risk Katmanlaması',
    rows: [
      {
        stage: 'Hafif Deformite (Torasik Cobb < 40–60° · İdiyopatik · Normal SFT)',
        criteria:
          'Asemptomatik, FVC > %75–80 (kulaç uzunluğuna göre), normal oda havası SpO₂ ve normal efor kapasitesi; altta yatan nöromusküler/sendromik hastalık yok',
        anestheticImplication:
          'Düşük kardiyopulmoner risk. Non-spinal cerrahilerde standart anestezi güvenli; düzeltici omurga cerrahisi yapılacaksa IONM uyumlu TIVA, TXA ve prone güvenlik protokolü uygulanır.',
      },
      {
        stage: 'Orta Şiddetli Deformite (Cobb 60–100° · Belirgin Restriktif SFT)',
        criteria:
          'FVC %40–70, erken efor dispnesi, gece hipoventilasyonu / uyku bozukluğu başlayabilir; hafif–orta hava yolu/entübasyon veya nöraksiyel pozisyon zorluğu',
        anestheticImplication:
          'Pre-op SFT (kulaç uzunluğu!), AKG ve EKO (PH taraması) bak. İntraop VT 6 mL/kg (kulaç PBW), düşük–orta PEEP (4–6 cmH₂O), opioid koruyucu analjezi, kantitatif TOFR ≥ 0,95 ve yüksek riskli cerrahide post-op ara YBÜ / NIV hazırlığı.',
      },
      {
        stage: 'Ağır Deformite (Cobb > 100° · FVC < %40 · Kronik Hiperkapni / Grup 3 PH)',
        criteria:
          'PaCO₂ > 45 mmHg, kronik hipoksemi (ev O₂ / gece BiPAP-ST kullanımı), EKO’da sağ ventrikül dilatasyonu / sPAP > 40–50 mmHg, sık solunum yolu enfeksiyonları',
        anestheticImplication:
          'YÜKSEK MORTALİTE VE POST-OP VENTİLATÖR BAĞIMLILIĞI RİSKİ! Günübirlik cerrahi YASAK. Mümkünse periferik/rejyonal teknik (frenik blok ✕!); genel anestezide invaziv arter, OAB ≥ mPAP (Noradrenalin / Vazopressin), N₂O ✕, hastanın ev BiPAP-ST’si PACU’da hazır ve planlı YBÜ!',
      },
      {
        stage: 'Nöromusküler veya Sendromik Deformite (DMD · SMA · Marfan · Ankilozan Spondilit)',
        criteria:
          'Cobb açısından bağımsız olarak altta yatan sistemik patoloji: DMD/SMA (kardiyomiyopati + miyopati), Marfan (aort anevrizması/diseksiyonu), AS (rijid bambu boyun + servikal kırık riski)',
        anestheticImplication:
          'ETİYOLOJİ YÖNETİMİ ÖNCELİKLİDİR! DMD/SMA: Süksinilkolin ✕ (DMD’de TIVA şart, volatil ✕!), kardiyoloji/EKO + post-op NIV/YBÜ! Marfan: aort çapı EKO/BT + sıkı KB kontrolü! AS: uyanık fiberoptik entübasyon + servikal hareket YASAK!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Altta Yatan Etiyolojiyi Kesinleştir — Nöromusküler (DMD/SMA), Marfan ve Ankilozan Spondiliti Asla Kaçırma',
      content:
        'Kifoskolyozun %70–80’i idiyopatiktir; ancak geri kalan %20–30’luk nöromusküler, konjenital ve sendromik grup en ağır anestezi felaketlerini barındırır. Duchenne/Becker ve SMA’da Süksinilkolin (DMD’de ayrıca volatil anestezikler → rabdomiyoliz!) kesinlikle yasaktır; Marfan’da preoperatif aort kökü EKO/BT’si gerekir; Ankilozan Spondilitte ise rijid bambu servikal omurgada zorlayıcı laringoskopi servikal kırık ve tetrapleji yapar (uyanık fiberoptik!).',
    },
    {
      number: 2,
      title: 'Kısalmış Boya Aldanma — SFT ve Tidal Volüm (PBW) Hesabında Kulaç Uzunluğunu (Arm Span) Kullan',
      content:
        'Ağır kifoskolyozda ayakta ölçülen boy gerçek iskelet uzunluğundan 10–25 cm daha kısadır. Kısalmış boyla hesaplanan FVC yüzdesi hastayı olduğundan daha iyi (yalancı normal!), PBW ise gerçek ihtiyacından düşük gösterir. Kulaç uzunluğu (arm span; erişkinde kulaç ≈ boy, kadınlarda ≈ boy × 1,01, erkeklerde ≈ boy × 1,03) kullanılarak gerçek beklenen FVC ve akciğer koruyucu VT (6 mL/kg PBW) hesaplanmalıdır.',
    },
    {
      number: 3,
      title: 'Düzeltici Omurga Cerrahisinde IONM (SSEP + TcMEP) = Propofol + Remifentanil TIVA (Volatil / N₂O / İdame NMB ✕)',
      content:
        'SSEP ve özellikle transkraniyal motor uyarılmış potansiyeller (TcMEP) inhalasyon anesteziklerinden (> 0,5 MAK), N₂O’dan ve nöromusküler blokerlerden keskin biçimde baskılanır. Altın standart Propofol + Remifentanil (veya Sufentanil) TIVA + BIS takibi, indüksiyonda kısa etkili entübasyon bloğu sonrası idamede NMB kullanılmaması (TOF 4/4!) ve sabit anestezi derinliği + normotermidir.',
    },
    {
      number: 4,
      title: 'Spinal Kord Perfüzyonunu Koru (Rod Düzeltmesinde OAB ≥ 80–85 mmHg) ve IONM Kaybı Kontrol Listesini Bil',
      content:
        'Agresif kontrollü hipotansiyon artık terk edilmiştir — özellikle deformite düzeltme/rod germe aşamasında OAB ≥ 80–85 mmHg ve Hb ≥ 8–9 g/dL tutulmalıdır. SSEP veya TcMEP sinyali > %50 düşerse anında: (1) Cerrahı uyar (traksiyon/rod gevşetme!), (2) OAB’yi ≥ 85–95 mmHg’ye çıkar (Noradrenalin/Fenilefrin), (3) FiO₂ %100 + Hb/AKG/sıcaklık/derinlik/TOF kontrol et, (4) Gerekirse Stagnara wake-up testi yap!',
    },
    {
      number: 5,
      title: 'Prone Pozisyonda Serbest Karın (Batson Kanaması Önleme) ve Göz Koruması (POVL — ASA 2019)',
      content:
        'Jackson / Wilson çerçevesinde karın tamamen serbest sarkmalıdır (IVC ve Batson epidural venöz pleksus basısı hem kanamayı hem şoku artırır!). Postoperatif görme kaybı (POVL — iskemik optik nöropati / santral retinal arter oklüzyonu) için göz kürelerine sıfır bası, baş nötral ve kalp seviyesinde/hafif yukarıda (ters Trendelenburg), uzun prone (> 6 sa) + > 1 L kanamada aşırı kristaloid yerine dengeli kolloid/kan ürünü ve erken Traneksamik Asit (TXA) uygulanır.',
    },
    {
      number: 6,
      title: 'Rotasyonlu / Füzyonlu Omurgada Nöraksiyel Girişim İçin Pre-Prosedürel Omurga USG Kullan',
      content:
        'Skolyozda spinöz çıkıntılar eğriliğin konkav (içbükey) tarafına döner, interspinöz aralıklar daralır ve geçirilmiş spinal füzyonda enstrümantasyon + epidural skar bulunur. Kör spinal/epidural girişimde başarısızlık, tek taraflı blok ve kazara dural ponksiyon yüksektir — obstetrik ve alt ekstremite vakalarında yatak başı omurga USG ile orta hat, derinlik ve açık aralık işaretlenmelidir (füzyon seviyesinin altı L4–L5/L5–S1 çoğu zaman açıktır!).',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ortalama Arter Basıncı (OAB — Düzeltici Omurga Cerrahisi)',
      direction: 'up',
      target: 'Standart: 65–75 mmHg · Rod Düzeltme / IONM Sinyal Düşüşünde: ≥ 80–95 mmHg',
      rationale:
        'Deformite düzeltmesi sırasında gerilen spinal kordun anterior spinal arter perfüzyonunu koruyarak iyatrojenik paraplejiyi önler.',
    },
    {
      parameter: 'Oksijenasyon ve Hiperkapni (Cobb > 70–100°)',
      direction: 'stable',
      target: 'SpO₂ ≥ %92–95 (kronik hiperkapnide %88–92 ve hastanın bazal PaCO₂’si!)',
      rationale:
        'Hipoksi Grup 3 PH’yi ağırlaştırır; kronik hiperkapnik hastada aşırı hiperventilasyon veya kontrolsüz %100 O₂ post-op apneye yol açar.',
    },
    {
      parameter: 'Ventilasyon Mekanikleri (Restriktif Göğüs Duvarı)',
      direction: 'down',
      target: 'VT 6 mL/kg (kulaç PBW) · PEEP 4–6 cmH₂O · Pplato < 28–30 cmH₂O',
      rationale:
        'Düşük göğüs duvarı kompliyansı nedeniyle tepe basınçları yüksek görünebilir; yüksek PEEP Grup 3 PH’de sağ ventrikülü ve prone’da venöz dönüşü bozar.',
    },
    {
      parameter: 'Hemoglobin, Isı ve Kalsiyum (Majör Spinal Füzyon)',
      direction: 'stable',
      target: 'Hb ≥ 8–9 g/dL (IONM/POVL riskinde) · Sıcaklık ≥ 36,0 °C · İyonize Ca²⁺ ≥ 1,1 mmol/L',
      rationale:
        'Anemi ve hipotermi hem IONM (SSEP/MEP) sinyallerini bozar hem de koagülopati ve iskemik optik nöropati (POVL) riskini artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Nöromusküler Skolyozda (DMD, Becker, SMA, Miyopatiler) Süksinilkolin — ve DMD’de Volatil Anestezikler!',
        detail:
          'Denervasyon ve sarkolemma kırılganlığı nedeniyle Süksinilkolin saniyeler içinde ölümcül hiperkalemik kardiyak arrest ve masif rabdomiyoliz tetikler; Duchenne/Becker’da volatil anestezikler de anestezi kaynaklı rabdomiyoliz (AIR) yapabilir.',
        alternative: 'Propofol + Remifentanil TIVA ve Roküronyum (kantitatif TOF + Sugammadeks ile).',
      },
      {
        agent: 'IONM (SSEP / TcMEP) İzlenen Omurga Cerrahisinde > 0,5 MAK Volatil Anestezik, N₂O ve İdame NMB İnfüzyonu',
        detail:
          'İnhalasyon ajanları (özellikle > 0,5 MAK) ve N₂O sinaptik iletimi baskılayarak TcMEP amplitüdünü yok eder ve SSEP latansını uzatır; NMB infüzyonu motor yanıtları tamamen siler.',
        alternative: 'Propofol + Remifentanil (veya Sufentanil) TIVA ± düşük doz Ketamin / Lidokain; BIS ile sabit derinlik.',
      },
      {
        agent: 'Ağır Kifoskolyoz + Grup 3 PH’de N₂O, Tek-Doz Yüksek Spinal ve İnterskalen Brakiyal Pleksus Bloğu',
        detail:
          'N₂O PVR’yi artırır; tek-doz spinal (özellikle daralmış/deforme kanalda öngörülemez yüksek seviye!) interkostal kasları felç edip ani solunum/RV çöküşü yapabilir; interskalen blok frenik paraliziyle FVC’yi %25–30 daha düşürür.',
        alternative: 'O₂/hava + TIVA, frenik koruyucu distal blok veya USG rehberliğinde yavaş titre epidural.',
      },
      {
        agent: 'Uzun Prone Omurga Cerrahisinde Aşırı Kristaloid Yüklemesi ve Agresif Kontrollü Hipotansiyon',
        detail:
          'Aşırı kristaloid yüz/dil/glottik ödemi ve optik sinir venöz konjesyonunu (POVL!) artırır; derin hipotansiyon (< 60 mmHg) ise spinal kord ve optik sinir iskemisi yaratır.',
        alternative: 'Dengeli hedefe yönelik sıvı + kolloid/kan ürünü dengesi + erken TXA + OAB ≥ 75–85 mmHg.',
      },
    ],
    caution: [
      {
        agent: 'Deksmedetomidin (Yüksek Doz — TcMEP İzlenen Omurga Cerrahisinde)',
        detail:
          'Yüksek doz Deksmedetomidin (> 0,5–0,7 mcg/kg/sa veya hızlı yükleme) Propofol ile sinerji yaparak TcMEP amplitüdünü azaltabilir — kullanılacaksa sabit düşük dozda (0,2–0,4 mcg/kg/sa) ve yükleme bolusu olmadan ver.',
      },
      {
        agent: 'Ankilozan Spondilit ve Servikal Kifozda Direkt Laringoskopi ve Boyun Ekstansiyonu',
        detail:
          'Kalsifiye “bambu” servikal omurga aşırı kırılgandır — minimal zorlamayla bile yerinden oynayan servikal kırık ve spinal kord yaralanması oluşur → uyanık fiberoptik entübasyon + nötral boyun pozisyonu!',
      },
      {
        agent: 'Ağır Restriktif Kifoskolyozda (FVC < %40–50) Postoperatif Opioidler ve Benzodiazepinler',
        detail:
          'Zaten yüksek olan solunum işi ve gece hipoventilasyonu eğilimi nedeniyle opioid + benzodiazepin kombinasyonu sessiz hiperkapnik solunum arresti tetikler — bazal opioid PCA kesinlikle yasaktır.',
      },
    ],
    preferred: [
      {
        agent: 'Propofol + Remifentanil (veya Sufentanil) TIVA ± Düşük Doz Ketamin (0,2–0,3 mg/kg/sa)',
        detail:
          'IONM (SSEP ve TcMEP) için en yüksek sinyal kalitesini sağlar, hızlı nörolojik muayeneye/uyanmaya izin verir ve DMD/nöromusküler hastalarda güvenlidir.',
      },
      {
        agent: 'Traneksamik Asit (TXA — Yükleme 10–30 mg/kg IV + İnfüzyon 1–5 mg/kg/sa)',
        detail:
          'Majör skolyoz ve posterior spinal füzyon cerrahisinde kan kaybını ve allojenik transfüzyon ihtiyacını %30–40 oranında anlamlı azaltır.',
      },
      {
        agent: 'Kısa Etkili Nöromusküler Bloker Yalnızca İndüksiyonda (Roküronyum + Sugammadeks)',
        detail:
          'Entübasyonu kolaylaştırır; cerrahi öncesi Sugammadeks ile (veya spontan) hızla geri döndürülerek bazal TcMEP kayıtlarının temiz alınmasını sağlar.',
      },
      {
        agent: 'Multimodal Opioid Koruyucu Analjezi (Parasetamol · İntratekal/Epidural Düşük Doz · ESP Bloğu · Ketamin · Gabapentin Dikkatli)',
        detail:
          'Skolyoz cerrahisinin şiddetli postoperatif ağrısını kontrol ederken derin nefes ve öksürük fonksiyonunu korur.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Ev Tipi Gece Noninvaziv Ventilasyonu (BiPAP-ST / AVAPS — Cobb > 70–100° veya Nöromusküler)',
        action: 'continue',
        actionLabel: 'CİHAZI HASTANEYE GETİR · EKSTÜBASYON SONRASI PACU/YBÜ’DE HEMEN TAK',
        timing: 'Cihaz, maske ve basınç/yedek hız ayarları ameliyat günü hazır bulundurulur.',
        rationale: 'Ağır kifoskolyozda postoperatif solunum yetmezliği ve reentübasyonu önlemenin en etkili yoludur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Dekompanse Kronik Hiperkapnik Solunum Yetmezliği (Akut pH < 7,35) veya Dekompanse Sağ Kalp Yetmezliği / Grup 3 PH',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · GÖĞÜS / KARDİYOLOJİ / NIV OPTİMİZASYONU',
      detail:
        'Preoperatif ev/hastane BiPAP-ST optimizasyonu, enfeksiyon tedavisi ve sağ ventrikül volüm dengesi sağlanmadan elektif cerrahiye alınmamalıdır.',
    },
    {
      condition: 'Etiyolojisi Aydınlatılmamış Hızlı İlerleyen / Nöromusküler Şüpheli veya Marfan / Ankilozan Spondilitli Hasta (EKO / Servikal Değerlendirme Eksik)',
      decision: 'defer',
      decisionLabel: 'ETİYOLOJİ, EKO (AORT / KMP / PH) VE HAVA YOLU PLANI TAMAMLANANA KADAR ERTELE',
      detail:
        'Gizli kardiyomiyopati (DMD), aort dilatasyonu (Marfan) veya servikal instabilite (AS) aydınlatılmadan indüksiyon yapılmaz.',
    },
    {
      condition: 'Stabil İdiyopatik Skolyoz / Kifoz (FVC > %50, Normal EKO, Optimize Komorbidite)',
      decision: 'proceed',
      decisionLabel: 'STANDART VEYA OMURGA CERRAHİSİ PROTOKOLÜYLE İLERLENEBİLİR',
      detail:
        'Non-spinal cerrahilerde rutin güvenli; düzeltici spinal füzyonda IONM/TIVA, kan koruma (TXA/cell saver) ve POVL protokolüyle güvenle uygulanır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyoloji ve Deformite Özellikleri: Başlangıç yaşı (< 5–8 yaş en yüksek solunum riski!), Cobb açısı, önceki spinal füzyon seviyeleri, nöromusküler/sendromik bulgular (kas güçsüzlüğü, aile öyküsü, Marfan habitusu, Ankilozan Spondilit boyun hareket kısıtlılığı, Pektus derinliği).',
        'Kardiyopulmoner ve Hava Yolu Muayenesi: Boyun fleksiyon/ekstansiyonu, çene-sternum mesafesi (ağır servikal/üst torasik kifozda çene göğse yaklaşır → zor entübasyon!), trakeal deviasyon, efor kapasitesi, gece hipoventilasyonu/sabah baş ağrısı ve sağ kalp yetmezliği bulguları.',
      ],
      diagnosticsAndLabs: [
        'SFT (Kulaç Uzunluğuna Göre!): FVC (< %40–50 post-op mekanik ventilasyon/NIV gereksinimini güçlü öngörür!), TLC, FEV₁/FVC; ağır olguda bazal AKG (PaCO₂, HCO₃⁻, PaO₂).',
        'Kardiyak Değerlendirme: 12 derivasyonlu EKG ve EKO — Cobb > 60–70°’de Grup 3 PH / sağ ventrikül, Pektus ekskavatumda sağ kalp basısı/MVP, Marfan’da aort kökü çapı, DMD/Friedreich’te kardiyomiyopati taraması!',
        'Radyoloji ve Kan Hazırlığı: Omurga grafileri (Cobb açısı ve füzyon seviyeleri); majör omurga cerrahisinde tam kan, koagülasyon, fibrinojen, kan grubu ve cross-match (en az 2–4 Ü eritrosit hazır!).',
      ],
      optimizationAndConsults: [
        'Ağır restriktif (FVC < %40–50 veya Cobb > 80–100°) ve nöromusküler hastalarda preoperatif Göğüs Hastalıkları konsültasyonu, gerekirse ameliyat öncesi gece NIV (BiPAP-ST) adaptasyonu, solunum fizyoterapisi ve postoperatif YBÜ yatağı planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Düzeltici Omurga Cerrahisi (IONM): Propofol + Remifentanil (veya Sufentanil) TIVA + BIS; indüksiyon sonrası NMB kesimi; N₂O ve > 0,5 MAK volatil kesinlikle yok.',
        'Non-Spinal Cerrahiler / Obstetrik: Mümkünse periferik sinir bloğu (interskalen hariç!) veya pre-prosedürel omurga USG eşliğinde nöraksiyel blok (füzyon altı açık aralıklar kontrol edilir).',
      ],
      monitoringAndAccess: [
        'Majör Omurga Cerrahisi veya Cobb > 70°: 2 adet geniş çaplı periferik IV kateter, invaziv arteriyel kateter (anlık OAB, seri Hb/AKG/kalsiyum/laktat!), santral venöz erişim (majör kanama veya vazopressör gereksinimi varsa), idrar sondası, özofageal/mesane sıcaklık probu, BIS, kantitatif TOF ve IONM (SSEP + TcMEP + EMG).',
      ],
      airwayManagement: [
        'Üst Torasik/Servikal Kifoz veya Ankilozan Spondilit: Video laringoskopi ve uyanık fiberoptik entübasyon hazır; prone pozisyonda ETT’yi çift güvenli sabitle (spiral/zırhlı ETT bükülmeyi önler!) ve ısırma bloğu yerleştir (TcMEP uyarısı sırasında şiddetli çene kasılmasıyla dil/dudak laserasyonu ve ETT ısırılması sıktır — yumuşak çift taraflı gazlı bez ısırma bloğu ZORUNLUDUR!).',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Kulaç uzunluğuna göre hesaplanan PBW üzerinden VT 6 mL/kg, PEEP 4–6 cmH₂O, Pplato < 28–30 cmH₂O, normokapni (kronik hiperkapnide bazal PaCO₂!).',
        'Prone Pozisyon Güvenliği (ASA POVL 2019): Karın tamamen serbest (Jackson/Wilson masası), baş nötral ve kalp seviyesinde/hafif yukarıda (ters Trendelenburg), göz kürelerine sıfır bası (köpük başlık/ayna ile her 30–60 dk göz kontrolü!), brakiyal pleksus (< 90° abduksiyon) ve ulnar sinir koruması, meme/genital bası kontrolü.',
        'Kan Koruma: Erken TXA yükleme + infüzyon, cell saver, aktif ısıtıcı battaniye + sıvı ısıtıcı (normotermi ≥ 36 °C!), dengeli kristaloid/kolloid ve ROTEM/TEG veya seri Hb/fibrinojen kılavuzlu transfüzyon.',
      ],
      emergenceAndExtubation: [
        'Uzun Prone (> 4–6 sa) veya Büyük Volüm Resüsitasyonu Sonrası: Yüz, dil ve larinks ödemi sıktır — ekstübasyon öncesi başı yükseltip mutlaka KAF KAÇAK TESTİ (cuff leak) yap! Kaf kaçağı yoksa veya ağır solunum rezervsizliği (FVC < %35–40 / nöromusküler) varsa ameliyathanede ekstübe etme — entübe olarak YBÜ’ye transfer et!',
        'Nörolojik Kontrol: Ekstübasyon sonrası uyanır uyanmaz alt ekstremite motor hareketini (ayak başparmağı/ayak bileği dorsifleksiyonu) doğrula ve kaydet!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Majör spinal füzyon, Cobb > 70–100° veya nöromusküler hastalar postoperatif en az 24–48 saat YBÜ / ara YBÜ’de izlenir; ev BiPAP-ST kullananlarda ekstübasyondan hemen sonra NIV başlatılır ve saatlik nörolojik (motor/duyu) muayene yapılır.',
      ],
      analgesiaStrategy: [
        'Şiddetli postoperatif omurga ağrısında multimodal protokol (Parasetamol, düşük doz Ketamin, cerrah tarafından yerleştirilen epidural/yara yeri kateteri veya ESP bloğu, dikkatli bolus opioid — bazal PCA infüzyonu ağır restriktif hastada YASAK!). NSAİİ kullanımı kemik füzyon kaynaması açısından ortopedi/beyin cerrahisi ekibiyle koordine edilir (kısa süreli düşük doz çoğunlukla güvenli kabul edilse de yüksek doz/uzun süreli kullanılmaz).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geç Komplikasyon Takibi: Postoperatif görme kaybı (uyanır uyanmaz görme kontrolü!), epidural hematom / geç nörolojik defisit (acil MR + cerrahi dekompresyon!), superior mezenterik arter (SMA) sendromu (ağır skolyoz düzeltmesi sonrası duodenum basısı → inatçı safralı kusma!), SIADH (hiponatremi), atelektazi ve VTE profilaksisi izlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'cvd-ionm-signal-loss-checklist',
      title: 'Düzeltici Omurga Cerrahisinde IONM (SSEP / TcMEP) Sinyal Kaybı Kurtarma Protokolü',
      badge: 'Acil Kriz · Parapleji Önleme',
      tone: 'rose',
      items: [
        'Uyarı Eşiği: SSEP amplitüdünde > %50 düşüş / latansta > %10 uzama veya TcMEP amplitüdünde > %50–80 düşüş / kayıp = AKUT SPİNAL KORD İSKEMİSİ UYARISI!',
        'Anestezi ve Cerrahi İlk 5 Adım: (1) Cerrahı derhal uyar — son yapılan rod germe/vida/osteotomi manevrasını durdur veya gevşet; (2) OAB’yi hemen ≥ 85–95 mmHg’ye yükselt (Noradrenalin / Fenilefrin); (3) FiO₂ %100 yap, acil Hb (> 9–10 g/dL hedefle) ve AKG (normokapni, asidoz düzelt) bak; (4) Vücut sıcaklığını (> 36 °C), anestezi derinliğini (ani Propofol/volatil artışı veya bolus oldu mu?) ve TOF’u (4/4) doğrula; (5) Teknik elektrot/cihaz hatası dışlandıysa ve sinyal dönmüyorsa rodları gevşet/çıkar ve gerekirse Stagnara wake-up testi (Remifentanil/Propofol azaltılıp hastanın ayak parmaklarını oynatması istenir!) uygula.',
        'Dil/Diş Koruma Hatırlatması: TcMEP uyarısı sırasında masseter kasları şiddetle kasılır — yumuşak çift taraflı gazlı bez ısırma bloğu (sert plastik airway DEĞİL!) yerleştirilmezse ciddi dil laserasyonu, diş kırığı ve ETT ezilmesi gelişir!',
      ],
    },
    {
      id: 'cvd-povl-asa-advisory',
      title: 'Prone Pozisyon ve Postoperatif Görme Kaybı (POVL — ASA 2019 Kılavuzu)',
      badge: 'ASA 2019 · POVL Koruma',
      tone: 'amber',
      items: [
        'İki Farklı Mekanizma: (1) İskemik Optik Nöropati (ION — en sık, genellikle iki taraflı ve ağrısız!): Direkt göz basısı olmadan bile uzun prone süresi (> 6 sa), majör kan kaybı (> 1 L / %45 kan hacmi), düşük kolloid/kristaloid oranı (aşırı kristaloid → optik sinir ödemi!), erkek cinsiyet, obezite ve Wilson çerçevesi (başın kalpten aşağıda kalması!) risk faktörleridir. (2) Santral Retinal Arter Oklüzyonu (CRAO — tek taraflı): Doğrudan göz küresine mekanik bası sonucu oluşur ve tamamen önlenebilir!',
        '5 Pratik Koruma Kuralı: (1) Göz kürelerine sıfır temas (mümkünse baş çivili [Mayfield] veya göz boşluklu başlık + periyodik göz kontrolü); (2) Baş nötral ve kalp seviyesinde veya hafif yukarıda (5–10° ters Trendelenburg); (3) Aşırı kristaloid yerine dengeli kristaloid + kolloid (albümin) ve erken TXA/cell saver ile kan kaybını sınırla; (4) Hipotansiyon ve ağır anemiden (Hb < 8 g/dL) kaçın; (5) Çok uzun (> 6–8 sa) majör deformite cerrahilerinde aşamalı (staged) cerrahiyi cerrahla tartış ve hasta uyanır uyanmaz görmeyi kontrol et!',
      ],
    },
    {
      id: 'cvd-neuraxial-usg-obstetrics',
      title: 'Skolyozlu / Spinal Füzyonlu Hastada Nöraksiyel Anestezi ve Obstetrik Pratiği',
      badge: 'Omurga USG · Obstetrik',
      tone: 'sky',
      items: [
        'Anatomik Gerçek: Skolyozda spinöz çıkıntı eğriliğin konkav (içbükey) tarafına döner — kör yaklaşımda orta hat sanılan yer aslında lamina üzeridir ve iğnenin hafif konveks tarafa yönlendirilmesi gerekir. Geçirilmiş posterior spinal füzyonda ise füzyon seviyelerinde kemik greft, metal rod ve epidural fibrozis/skar mevcuttur.',
        'Pre-Prosedürel Omurga USG Avantajı: Konveks prob ile paramedian sagital oblik ve transvers tarama yapılarak (1) gerçek orta hat, (2) füzyonun bittiği en alt açık aralık (çoğu adölesan idiyopatik füzyonda L4–L5 / L5–S1 açıktır!), (3) cilt–epidural/intratekal mesafe ve (4) iğne giriş açısı net biçimde işaretlenir.',
        'Klinik Beklentiler: Füzyonlu hastada epidural yayılım yamalı/asimetrik olabilir, lokal anestezik hacmi biraz daha yüksek gerekebilir ve kazara dural ponksiyon (ve zor epidural kan yaması!) riski artmıştır — hastaya preoperatif aydınlatılmış bilgi verilir ve erken epidural yerleştirme tercih edilir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Kifoskolyoz / Omurga Cerrahisi Kriz Protokolü: IONM Kaybı, Masif Kanama veya Prone Kazara Ekstübasyon',
    subtitle: 'Ameliyathanede İlk 60 Saniye Müdahalesi',
    triggers: [
      'Rod germe / osteotomi sırasında ani SSEP / TcMEP kaybı (spinal kord iskemisi)',
      'Batın basısı / Batson pleksusu veya damar yaralanmasına bağlı masif kanama ve şok',
      'Prone pozisyonda kazara ekstübasyon, ETT bükülmesi veya ağır kifoskolyozda akut Grup 3 PH / sağ ventrikül çöküşü',
    ],
    recognition: [
      'Nöromonitörde ani > %50 SSEP / TcMEP amplitüd düşüşü veya tam kayıp',
      'Hızlı hipotansiyon, düşen EtCO₂, hızla dolan aspiratör kavanozu (masif kanama veya venöz hava embolisi!)',
      'Prone pozisyonda ani kapnografi kaybı / yüksek hava yolu basıncı / desatürasyon (ETT çıkması veya bükülmesi!)',
    ],
    immediateSteps: [
      '1. IONM SİNYAL KAYBI: Cerrahı anında durdur (traksiyonu/rodu gevşet!), OAB’yi Noradrenalin/Fenilefrin ile ≥ 85–95 mmHg’ye çıkar, FiO₂ %100 yap, acil Hb (> 9 g/dL) + AKG + ısı + derinlik + TOF kontrol et; sinyal dönmezse cerrahi gevşetme ve Stagnara wake-up testi!',
      '2. PRONE POZİSYONDA KAZARA EKSTÜBASYON / HAVA YOLU KAYBI: YARDIM ÇAĞIR! Cerrahi sahayı steril örtüyle hızla kapat; hasta hâlâ prone iken oksijenasyon için anında 2. nesil SGA (LMA) yerleştir (kurtarma köprüsü!) — ventilasyon sağlanamazsa sedyeyi yanına çekip hastayı derhal SUPİNE (sırtüstü) çevir ve video laringoskop ile yeniden entübe et!',
      '3. MASİF KANAMA VE BATIN BASISI KONTROLÜ: Masif transfüzyon protokolünü (1:1:1 eritrosit:TDP:trombosit), TXA, cell saver, aktif ısıtma ve Ca²⁺/fibrinojen desteğini başlat; batın yastıklarının karına basmadığını kontrol et!',
      '4. AĞIR COBB > 100° AKUT SAĞ VENTRİKÜL / HİPERKAPNİ KRİZİ: N₂O’yu kapat, %100 O₂ ver, yüksek PEEP’i 4–6 cmH₂O’ya indir, Noradrenalin veya Vazopressin ile OAB ≥ mPAP sağla ve postoperatif YBÜ + NIV/IMV transferini hazırla.',
    ],
    portalEmergencyHref: '#arac=mechanical-ventilation&sub=niv',
    portalEmergencyLabel: 'Non-İnvaziv Ventilasyon (BiPAP-ST / NIV) Modülünü Aç',
  },
  quickChecklist: [
    'Skolyoz/kifoz etiyolojisi (idiyopatik vs DMD/SMA nöromusküler, Marfan, Ankilozan Spondilit) ve Cobb açısı (< 60° / 60–100° / > 100°) belirlendi',
    'Kulaç uzunluğu (arm span) ölçülerek gerçek beklenen SFT (FVC) ve akciğer koruyucu PBW tidal hacmi (6 mL/kg) hesaplandı',
    'Cobb > 60–70° veya nöromusküler/Marfan/Pektus olgusunda EKO (Grup 3 PH / RV / aort / KMP) ve gerekirse bazal AKG görüldü',
    'Düzeltici omurga cerrahisinde IONM uyumlu TIVA (Propofol + Remifentanil), N₂O/volatil/idame NMB yasağı, çift taraflı yumuşak ısırma bloğu, TXA ve cell saver hazır',
    'Prone pozisyonda serbest karın (Jackson/Wilson), göz kürelerine sıfır bası + baş kalp seviyesinde/hafif yukarıda (POVL) ve rod düzeltmesinde OAB ≥ 80–85 mmHg planlandı',
    'Uzun prone sonrası ekstübasyon öncesi kaf kaçak testi, uyanınca erken motor/görme muayenesi ve ağır olgularda ev BiPAP-ST / YBÜ hazır',
  ],
  contextualLinks: [
    {
      label: 'Preoperatif Pulmoner Risk & SFT Değerlendirmesi (ARISCAT)',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-Op',
    },
    {
      label: 'İnterstisyel Akciğer Hastalığı (İntrensek vs Ekstrensek Farkı)',
      href: '#arac=comorbidities&sub=interstitial-lung-disease',
      badge: 'Komorbidite',
    },
    {
      label: 'Pulmoner Hipertansiyon (Cobb > 100° Grup 3 PH ve RV Koruma)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'Non-İnvaziv Ventilasyon (BiPAP-ST / Ev NIV Modülü)',
      href: '#arac=mechanical-ventilation&sub=niv',
      badge: 'Solunum',
    },
    {
      label: 'Traneksamik Asit (TXA) Protokolü (Omurga Kan Koruma)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
    {
      label: 'Propofol ve Remifentanil Protokolleri (IONM TIVA)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Yatak Başı AKG Analizi (Kronik Hiperkapni ve Kompanzasyon)',
      href: '#arac=abg',
      badge: 'Araç',
    },
  ],
  references: [
    {
      citation:
        'American Society of Anesthesiologists Task Force on Perioperative Visual Loss. Practice Advisory for Perioperative Visual Loss Associated with Spine Surgery 2019: An Updated Report. Anesthesiology. 2019;130(1):12-30.',
      type: 'guideline',
      note: 'Prone omurga cerrahisinde iskemik optik nöropati (ION) ve CRAO risk faktörleri (uzun prone, > 1 L kanama, düşük kolloid/kristaloid oranı, Wilson çerçevesi) ve koruma stratejileri.',
    },
    {
      citation:
        'Vitale MG, Skaggs DL, Pace GI, et al. Best Practices in Intraoperative Neuromonitoring in Spine Deformity Surgery: Development of an Intraoperative Checklist to Optimize Response. Spine Deform. 2014;2(5):333-339.',
      type: 'guideline',
      note: 'Düzeltici skolyoz cerrahisinde SSEP/TcMEP sinyal kaybı için uluslararası standart anestezi ve cerrahi kriz kontrol listesi (OAB ≥ 85–95 mmHg, TIVA, Hb, ısı, rod gevşetme).',
    },
    {
      citation:
        'Koumbourlis AC. Scoliosis and the respiratory system. Paediatr Respir Rev. 2006;7(2):152-160 & Tsiligiannis T, Grivas T. Pulmonary function in children with idiopathic scoliosis. Scoliosis. 2012;7(1):7.',
      type: 'trial',
      note: 'Cobb açısı solunumsal eşikleri (> 60° restriktif, > 70° semptomatik, > 100° hiperkapni/kor pulmonale), kulaç uzunluğu (arm span) ile SFT hesabı ve erken başlangıçlı skolyoz fizyolojisi.',
    },
    {
      citation:
        'Chin KJ, Perlas A, Chan V, et al. Ultrasound imaging facilitates spinal anesthesia in adults with difficult surface anatomic landmarks. Anesthesiology. 2011;115(1):94-101.',
      type: 'trial',
      note: 'Skolyozlu ve spinal cerrahi geçirmiş erişkinlerde pre-prosedürel omurga USG’nin ilk geçiş başarısını anlamlı artırdığını gösteren RKÇ.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Costovertebral Skeletal Deformities, Kyphoscoliosis, Pectus Excavatum & Spine Surgery Anesthesia.',
      type: 'textbook',
      note: 'Ekstrensek restriktif göğüs duvarı mekaniği, nöromusküler/Marfan/AS etiyoloji ayrımları, prone hemodinamiği (Batson pleksusu) ve TXA/TIVA/postoperatif solunum yönetimi.',
    },
  ],
};
