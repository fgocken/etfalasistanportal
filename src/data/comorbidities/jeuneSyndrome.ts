import { ComorbidityDefinition } from '../../types/comorbidities';

export const jeuneSyndrome: ComorbidityDefinition = {
  id: 'jeune-syndrome',
  name: 'Asfiksiyan Torasik Distrofi (Jeune Sendromu · ORPHA:474)',
  englishName:
    'Asphyxiating Thoracic Dystrophy (Jeune Syndrome / Short-Rib Thoracic Dysplasia · ORPHA:474) — Rigid Chest Wall, Pulmonary Hypoplasia, VEPTR, Nephronophthisis & Hepatic Fibrosis',
  shortCode: 'Jeune Sendromu (ATD)',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['renal_elektrolit', 'hepatobilier_gis', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:474',
  aliases: [
    'Asfiksiyan Torasik Distrofi',
    'Asphyxiating Thoracic Dystrophy',
    'Jeune Sendromu',
    'Jeune Syndrome',
    'ATD',
    'ORPHA:474',
    'Kısa Kosta Torasik Displazi',
    'Short-Rib Thoracic Dysplasia',
    'Siliyopati',
    'VEPTR',
    'Pulmoner Hipoplazi',
    'Nefronofitizi',
    'Hepatik Fibrozis',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:474) · Siliyopati · Rijit Çan Şekilli Toraks & Akciğer Hipoplazisi', tone: 'indigo' },
    { label: 'Diyafram Bağımlı Solunum → Laparoskopi / Frenik Blok / Rezidüel NMB ✕ · PCV · VT 4–6 mL/kg', tone: 'rose' },
    { label: 'Ekstrapulmoner Siliyopati: Nefronofitizi (KBY — NSAİİ ✕!) & Hepatik Fibrozis / Portal HT', tone: 'amber' },
    { label: 'OrphanAnesthesia · VEPTR · Grup 3 PH · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Uzlaşı & Öksüz Hastalık · OrphanAnesthesia / ORPHA:474 · Pediatrik VEPTR & Restriktif Toraks Literatürü · Stoelting’s 8e',
  summary:
    'Asfiksiyan Torasik Distrofi (Jeune Sendromu; ORPHA:474), DYNC2H1, IFT80, IFT140 veya WDR34 gibi siliyer gen mutasyonlarıyla gelişen nadir, otozomal resesif bir iskelet siliyopatisidir. Kısa yatay kostalar ve dar, silindir/çan biçimli rijit göğüs kafesi ileri derecede ekstrinsik restriktif solunum bozukluğuna ve sekonder pulmoner hipoplaziye yol açar. Göğüs duvarı genişleyemediği için hasta neredeyse tamamen diyafram (abdominal) solunumuna bağımlıdır. Perioperatif yönetimin altı hayati ekseni vardır: (1) Çok düşük göğüs duvarı/akciğer kompliyansı nedeniyle yüksek barotravma/pnömotoraks ve venöz dönüş çöküşü riski — basınç kontrollü ventilasyon (PCV), küçük tidal volüm (4–6 mL/kg PBW), yüksek solunum hızı, düşük–orta PEEP (3–5 cmH₂O) ve N₂O yasağı; (2) Diyafram koruması — frenik sinir blokları kesinlikle yasak, laparoskopik pnömoperitoneumdan mümkünse kaçınma; (3) Kısa boyun, olası dar foramen magnum/servikal instabilite (nötral boyun!) ve kronik entübasyon/trakeomalazi öyküsünde küçük kaflı ETT; (4) Grup 3 pulmoner hipertansiyon ve sağ ventrikül koruması; (5) Büyük çocuk ve erişkin sağkalanlarda progresif nefronofitizi (poliürik KBY — NSAİİ ✕, Süksinilkolin ✕, Sisatrakuryum/Remifentanil tercihi!) ve hepatik fibrozis/portal hipertansiyon (koagülasyon/trombosit!); (6) Yüksek ekstübasyon başarısızlığı riskine karşı yarı oturur pozisyon, opioid koruyucu analjezi ve planlı post-op NIV/HFNC + YBÜ/ÇYBÜ izlemidir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — DİYAFRAM BAĞIMLI SOLUNUM, BAROTRAVMA, RENAL-HEPATİK SİLİYOPATİ VE EKSTÜBASYON RİSKİ',
    message:
      '1) GÖĞÜS KAFESİ RİJİTTİR — HASTA TAMAMEN DİYAFRAMLA SOLUR! FRENİK SİNİR BLOKLARI (İNTERSKALEN / SUPRAKLAVİKÜLER), DERİN SEDASYON, REZİDÜEL NMB VE YÜKSEK BASINÇLI LAPAROSKOPİK PNÖMOPERİTONEUM ANİ SOLUNUM ÇÖKÜŞÜ YAPAR! 2) YÜKSEK BAROTRAVMA VE PNÖMOTORAKS RİSKİ: BASINÇ KONTROLLÜ VENTİLASYON (PCV), VT 4–6 mL/kg PBW, DÜŞÜK–ORTA PEEP (3–5 cmH₂O), YÜKSEK SOLUNUM HIZI VE N₂O KESİNLİKLE ✕ — ODADA POCUS + UYGUN BOY ACİL TORAKOSTOMİ SETİ HAZIR OLSUN! 3) SADECE AKCİĞERE ODAKLANMA: NEFRONOFİTİZİ (POLİÜRİK KBY → NSAİİ ✕, SÜKSİNİLKOLİN ✕!) VE HEPATİK FİBROZİS / PORTAL HİPERTANSİYON (INR / TROMBOSİT!) TARAMADAN İNDÜKSİYON YAPMA! 4) DAR FORAMEN MAGNUM / SERVİKAL İNSTABİLİTE OLASILIĞINDA AŞIRI BOYUN EKSTANSİYONUNDAN KAÇIN; KRONİK ENTÜBASYON ÖYKÜSÜNDE 0,5–1 NUMARA KÜÇÜK ETT HAZIRLA! 5) YÜKSEK EKSTÜBASYON BAŞARISIZLIĞI RİSKİ → TAM DERLENME (TOFR ≥ 0,95), YARI OTURUR POZİSYON VE PLANLI POST-OP NIV / ÇYBÜ / YBÜ!',
  },
  cockpitHighlights: [
    {
      label: 'Diyafram Bağımlı Toraks',
      value: 'PCV · VT 4–6 · N₂O ✕',
      detail: 'Rijit çan toraks! Frenik blok ve yüksek karın insüflasyonu ✕ · PEEP 3–5 · Yüksek solunum hızı · POCUS hazır!',
      tone: 'rose',
    },
    {
      label: 'Renal & Hepatik Siliyopati',
      value: 'KBY (NSAİİ ✕) · Portal HT',
      detail: 'Nefronofitizi (poliüri/KBY %20–30) & hepatik fibrozis! Sisatrakuryum + Remifentanil tercih · INR/PLT gör!',
      tone: 'amber',
    },
    {
      label: 'Hava Yolu & Servikal',
      value: 'Nötral Boyun · Küçük ETT',
      detail: 'Foramen magnum darlığı/servikal instabilite riski + subglottik stenoz/trakeomalazi → VL + cuff-leak testi!',
      tone: 'indigo',
    },
    {
      label: 'Grup 3 PH & Post-Op YBÜ',
      value: 'EKO · Yarı Oturur · NIV',
      detail: 'Akciğer hipoplazisi → kor pulmonale! Günübirlik cerrahi ✕ · Planlı post-op HFNC / NIV + ÇYBÜ / YBÜ!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'İskelet Siliyopatisi ve Ekstrinsik Restriktif Toraks: Otozomal resesif primer silya bozukluğu (DYNC2H1, IFT80, IFT140, WDR34 vb.) kısa yatay kostalar, yüksek klavikulalar ve dar, silindir/çan biçimli rijit bir göğüs kafesi oluşturur. Toraks hacmi doğumdan itibaren ciddi biçimde kısıtlıdır; akciğer parankimi sekonder olarak hipoplaziktir (alveol sayısı ve kapiller yatak azalmış), FRC ve vital kapasite ileri derecede düşüktür.',
    'Diyafram Bağımlı Solunum ve İntratorasik Basınç Tuzağı: Göğüs duvarı kompliyansı neredeyse sıfıra yakın olduğundan solunum işinin tamamını diyafram üstlenir. Supin pozisyonda karın organlarının diyaframı yukarı itmesi, laparoskopik pnömoperitoneum, mide distansiyonu veya nöromusküler kalıntı tek solunum motorunu anında kilitler. Pozitif basınçlı ventilasyonda rijit göğüs duvarı yüksek plato basınçlarına yol açsa da aşırı inspiratuvar basınç hipoplastik alveollerde pnömotoraksa ve venöz dönüş çöküşüne neden olur.',
    'Grup 3 Pulmoner Hipertansiyon ve Sağ Ventrikül Yükü: Azalmış pulmoner vasküler yatak + kronik hipoksemi/hiperkapni pulmoner vasküler direnci (PVR) artırarak kor pulmonale ve sağ ventrikül yetmezliğine zemin hazırlar; perioperatif hipoksi, asidoz veya yüksek PEEP hızla RV dekompansasyonunu tetikler.',
    'Yaşla Ortaya Çıkan Ekstrapulmoner Siliyopati (Böbrek, Karaciğer, Pankreas, Retina, Servikal): İnfant dönemini atlatan çocuk ve genç erişkinlerde göğüs kafesi büyümeyle kısmen genişlerken, prognozu belirleyen ana faktörler nefronofitizi (idrar konsantrasyon kusuru/poliüri → progresif KBY/diyaliz/renal nakil, %20–30), konjenital hepatik fibrozis / safra kanalı proliferasyonu / portal hipertansiyon, pankreatik yetmezlik ve retinal distrofi hâline gelir.',
  ],
  severityClassification: {
    title: 'Jeune Sendromu Yaşa ve Organ Tutulumuna Göre Klinik Risk Katmanlaması',
    rows: [
      {
        stage: '1. Ağır Yenidoğan / İnfant Fenotipi (İleri Pulmoner Hipoplazi)',
        criteria:
          'İleri derecede dar/rijit toraks, erken solunum yetmezliği, sürekli mekanik ventilasyon / trakeostomi veya yüksek basınçlı NIV bağımlılığı, belirgin Grup 3 PH',
        anestheticImplication:
          'EKSTREM MORTALİTE! Mutlaka deneyimli pediatrik anestezi + ÇYBÜ ekibi; PCV + VT 4–6 mL/kg + yüksek hız + invaziv arter + pre-op EKO + post-op entübe ÇYBÜ izlemi!',
      },
      {
        stage: '2. Orta Şiddetli Çocukluk Çağı / VEPTR Adayı veya VEPTR’li Hasta',
        criteria:
          'Sınırlı solunum rezervi (FVC %35–60), tekrarlayan alt solunum yolu enfeksiyonları, VEPTR implantı veya seri uzatma ameliyatı programı',
        anestheticImplication:
          'Yüksek barotravma, ekstübasyon başarısızlığı ve kümülatif zor hava yolu riski! VEPTR ameliyatlarında TIVA + nöromonitörizasyon (SSEP/MEP), brakiyal pleksus koruması, pnömotoraks/kanama hazırlığı ve post-op ÇYBÜ/NIV!',
      },
      {
        stage: '3. Hafif–Orta / Büyük Çocuk ve Erişkin Sağkalan (Non-Torasik Cerrahiler)',
        criteria:
          'Görece kompanse restriktif solunum, ancak nefronofitizi (poliüri / KBY / diyaliz / renal nakil) ve/veya hepatik fibrozis / portal hipertansiyon eşlik ediyor',
        anestheticImplication:
          'Non-torasik cerrahilerde (renal nakil/biyopsi, endoskopi, ortopedi) mümkünse diyaframı koruyan distal rejyonal anestezi! Genel anestezide Sisatrakuryum + Remifentanil, NSAİİ ✕, Süksinilkolin ✕, KBY/portal HT koagülasyon ve sıvı yönetimi!',
      },
      {
        stage: '4. Komplike Jeune + Grup 3 PH / Kor Pulmonale veya Kronik Hiperkapni',
        criteria:
          'İstirahatte hipoksemi/hiperkapni (PaCO₂ > 45–50 mmHg), EKO’da sPAP > 40–45 mmHg veya RV dilatasyonu/disfonksiyonu',
        anestheticImplication:
          'Günübirlik cerrahi KESİNLİKLE YASAK! Elektif cerrahiler konseyde sorgulanır; zorunlu vakada invaziv arter, OAB ≥ mPAP (Noradrenalin / Vazopressin), izin verilebilir hiperkapniden kaçınma, düşük–orta PEEP ve post-op YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Diyafram Tek Solunum Motorudur — Frenik Bloklardan ve Yüksek Karın Basıncından Kaçın',
      content:
        'Jeune sendromunda rijit göğüs kafesi genişleyemez; tüm ventilasyon diyaframa bağlıdır. İnterskalen ve supraklaviküler bloklar (frenik sinir paralizisi!) ile yüksek torakal nöraksiyel bloklar KESİNLİKLE YASAKTIR. Karın içi cerrahilerde laparoskopik pnömoperitoneum diyaframı kilitleyip ağır hipoksi/hiperkapni yapar → mümkünse açık teknik veya çok düşük insüflasyon basıncı (≤ 8–10 mmHg) ve düşük açık dönüş eşiği kullan!',
    },
    {
      number: 2,
      title: 'Basınç Kontrollü Ventilasyon (PCV), Küçük Tidal Volüm (4–6 mL/kg) ve Barotravma Koruması',
      content:
        'Hipoplastik akciğer ve rijit toraksta standart 8 mL/kg tidal volüm hızla pnömotoraks ve sağ ventrikül çöküşü yaratır. PCV modu, VT 4–6 mL/kg PBW, yüksek solunum hızı (dakika ventilasyonunu korumak için; oto-PEEP geliştirmeden!), düşük–orta PEEP (3–5 cmH₂O) ve O₂/hava karışımı (N₂O KESİNLİKLE ✕!) uygula. Odada POCUS ve yaşa uygun acil torakostomi seti hazır tut.',
    },
    {
      number: 3,
      title: 'Hava Yolu ve Servikal Omurga Güvenliği: Nötral Boyun + Küçük ETT + Kaf Kaçak Testi',
      content:
        'Siliyopatiye bağlı dar foramen magnum / servikal spinal stenoz olasılığı nedeniyle entübasyonda aşırı boyun ekstansiyonundan kaçın; nötral hizada video laringoskopi tercih et. Geçirilmiş uzun mekanik ventilasyon veya trakeobronkomalazi nedeniyle yaşa göre 0,5–1 numara küçük kaflı ETT hazırla, kaf basıncını < 20 cmH₂O tut ve ekstübasyon öncesi mutlaka kaf kaçak testi yap!',
    },
    {
      number: 4,
      title: 'Ekstrapulmoner Siliyopatiyi Unutma: Nefronofitizi (KBY) ve Hepatik Fibrozis / Portal HT',
      content:
        'Çocuk ve erişkin Jeune hastasında böbrek (eGFR, kreatinin, K⁺, idrar konsantrasyon defektine bağlı poliürik dehidratasyon!) ve karaciğer (AST/ALT, GGT, albümin, INR, trombosit — özofagus varisi/hipersplenizm!) mutlaka taranır. NSAİİ’ler KESİNLİKLE YASAKTIR! KBY’de Süksinilkolin (hiperkalemi) ve birikimli aktif metabolitli opioidlerden (Morfin/Meperidin) kaçın; organ bağımsız Sisatrakuryum ve Remifentanil tercih et!',
    },
    {
      number: 5,
      title: 'Grup 3 Pulmoner Hipertansiyonu Preoperatif EKO ile Değerlendir — RV’yi Koru',
      content:
        'Orta–ağır solunumsal tutulumda preoperatif EKO şarttır. PH varsa hipoksi, hiperkapni, asidoz, hipotermi ve aşırı PEEP’ten kaçın (not: PH yoksa hafif izin verilebilir hiperkapni barotravmayı azaltmak için tolere edilebilir, ancak PH varsa PVR’yi fırlattığı için normokapni hedeflenir!). Sistemik basıncı OAB ≥ mPAP düzeyinde tut.',
    },
    {
      number: 6,
      title: 'Ekstübasyonu Proaktif Planla: Tam Derlenme (TOFR ≥ 0,95), Yarı Oturur Pozisyon ve NIV / YBÜ',
      content:
        'Kısıtlı solunum rezervi nedeniyle en hafif rezidüel NMB veya opioid sedasyonu postoperatif solunum yetmezliğine ve acil reentübasyona yol açar. Kısa etkili ajanlar + kantitatif TOF ≥ 0,95 tam derlenme, opioid koruyucu multimodal analjezi, ekstübasyon sonrası 30–45° yarı oturur pozisyon (diyafram yükünü azaltmak için!) ve yüksek riskte doğrudan planlı HFNC/NIV + ÇYBÜ/YBÜ yatağı şarttır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ventilasyon Mekanikleri (Hipoplastik Akciğer & Rijit Toraks)',
      direction: 'down',
      target: 'PCV · VT 4–6 mL/kg PBW · PEEP 3–5 cmH₂O · Yüksek RR (oto-PEEP ✕) · N₂O ✕',
      rationale:
        'Küçük hipoplastik akciğer hacminde yüksek tidal volüm ve yüksek PEEP hızla barotravmatik pnömotoraksa ve venöz dönüş çöküşüne yol açar.',
    },
    {
      parameter: 'Gaz Değişimi ve Grup 3 PH Koruması',
      direction: 'stable',
      target: 'SpO₂ ≥ %92–95 · PH varsa normokapni & pH ≥ 7,35 (PH yoksa hafif izin verilebilir hiperkapni)',
      rationale:
        'Hipoksi ve asidoz pulmoner vasküler direnci hızla artırarak sağ ventrikül yetmezliği tetikler.',
    },
    {
      parameter: 'Renal Perfüzyon ve Sıvı Dengesi (Nefronofitizi / Poliüri Varsa)',
      direction: 'stable',
      target: 'Övolemi (açlıkta poliürik dehidratasyonu önle!) · OAB yaşa uygun normal · K⁺ < 5,0 mEq/L',
      rationale:
        'Nefronofitizide böbrek idrarı konsantre edemez → uzun pre-op açlık hızla hipovolemi ve akut-üzeri-kronik böbrek hasarı oluşturur; tersine aşırı sıvı hipoplastik akciğerde ödem yapar.',
    },
    {
      parameter: 'Nöromusküler Derlenme ve Ekstübasyon Pozisyonu',
      direction: 'up',
      target: 'TOFR ≥ 0,95 · Baş/gövde 30–45° yarı oturur · Hazır HFNC / NIV',
      rationale:
        'Diyafram gücünün %100 geri dönmesi ve karın organlarının diyaframdan uzaklaştırılması ekstübasyon başarısının anahtarıdır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O) — Kontrendike',
        detail:
          'Hipoplastik akciğerde olası barotravmatik pnömotoraksı hızla tansiyon pnömotoraksa çevirir, FiO₂’yi sınırlar ve Grup 3 PH’de PVR’yi yükseltir.',
        alternative: 'O₂ / hava karışımı + Sevofluran veya Propofol + Remifentanil TIVA.',
      },
      {
        agent: 'NSAİİ’ler (İbuprofen, Diklofenak, Ketorolak, Naproksen) — Nefronofitizi / KBY Riskinde Mutlak Yasak',
        detail:
          'Jeune sendromunda subklinik veya aşikâr nefronofitizi (%20–30) çok sıktır; NSAİİ’ler afferent arteriyol vazokonstriksiyonuyla akut böbrek yetmezliğini ve portal HT’de GİS kanamasını tetikler.',
        alternative: 'Parasetamol (karaciğer fibrozisi varsa doz ayarlı!), distal rejyonal bloklar ve düşük doz kısa etkili opioid.',
      },
      {
        agent: 'İnterskalen, Supraklaviküler ve Paravertebral Bloklar (ve Yüksek Torakal Nöraksiyel Blok)',
        detail:
          'Tek taraflı frenik sinir felci veya interkostal/diyafram motor bloğu diyafram bağımlı Jeune hastasında ani solunum arrestine yol açar; ayrıca küçük/deforme toraksta plevral ponksiyon riski çok yüksektir.',
        alternative: 'Plevradan ve frenik sinirden uzak distal periferik sinir blokları (aksiller, femoral, popliteal, penil/ilioinguinal) veya lokal infiltrasyon.',
      },
      {
        agent: 'Süksinilkolin (KBY / Hiperkalemi veya Uzun Süreli İmmobilizasyon Varsa)',
        detail:
          'Renal yetmezlik zemininde yaşamı tehdit eden akut hiperkalemi ve kardiyak aritmi tetikler.',
        alternative: 'Sisatrakuryum (organ bağımsız) veya Roküronyum (eGFR uygunsa Sugammadeks ile).',
      },
      {
        agent: 'Uzun Etkili / Aktif Metabolitli Opioidler (Morfin, Meperidin) ve Ağır Premedikasyon',
        detail:
          'KBY’de Morfin-6-glukuronid birikimi uzamış solunum depresyonuna; benzodiazepin premedikasyonu ise kısıtlı solunum rezervinde hipoventilasyon ve hiperkapniye yol açar.',
        alternative: 'Remifentanil (esteraz yıkımı — organ bağımsız!) veya çok dikkatli titre Fentanil + multimodal opioid-koruyucu analjezi.',
      },
    ],
    caution: [
      {
        agent: 'Sugammadeks (İleri KBY — eGFR < 30 mL/dk veya Diyaliz Hastasında)',
        detail:
          'Sugammadeks–Roküronyum kompleksi ağırlıklı böbrekle atılır; ağır KBY’de eliminasyon belirgin uzar (acil kurtarmada kullanılabilir ancak elektif vakada organ bağımsız Sisatrakuryum tercih etmek daha temizdir!).',
      },
      {
        agent: 'Parasetamol (İleri Konjenital Hepatik Fibrozis / Karaciğer Disfonksiyonu Varsa)',
        detail:
          'KBY’de NSAİİ yerine güvenli alternatiftir; ancak belirgin karaciğer yetmezliği/fibrozisi eşlik ediyorsa günlük maksimum doz azaltılır ve KCFT izlenir.',
      },
      {
        agent: 'Nöraksiyel Anestezi (Skolyoz / VEPTR İmplantı, Portal HT Trombositopeni / Koagülopati veya Spinal Kanal Darlığı)',
        detail:
          'Alt ekstremite/ürolojik cerrahilerde düşük seviyeli nöraksiyel blok düşünülebilir; ancak öncesinde mutlaka INR/trombosit (hepatik fibrozis!), spinal anatomi ve yüksek bloktan kaçınma doğrulanmalıdır.',
      },
    ],
    preferred: [
      {
        agent: 'Sisatrakuryum (NMB Gerektiğinde — Özellikle KBY / Hepatik Fibrozis Varlığında 1. Tercih)',
        detail:
          'Hofmann eliminasyonu ile böbrek ve karaciğer fonksiyonlarından tamamen bağımsız yıkılır; öngörülebilir derlenme sağlar.',
      },
      {
        agent: 'Propofol + Remifentanil TIVA (VEPTR Nöromonitörizasyonda ve Organ Tutulumunda 1. Tercih)',
        detail:
          'SSEP/MEP nöromonitörizasyonla tam uyumludur; Remifentanil organ bağımsız esterazlarla dakikalar içinde yıkıldığı için post-op solunum depresyonu bırakmaz!',
      },
      {
        agent: 'Plevra ve Frenik Sinirden Uzak Distal Rejyonal Bloklar (Non-Torasik Cerrahilerde)',
        detail:
          'Diyafram fonksiyonunu %100 koruyarak hem ventilasyon riskini hem post-op opioid ihtiyacını en aza indirir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kronik Böbrek Hastalığı / Renal Nakil İmmünosüpresifleri (Takrolimus, Mikofenolat, Steroid)',
        action: 'continue',
        actionLabel: 'KESME — AMELİYAT SABAHI DEVAM ET (STEROİDDE STRES DOZ DEĞERLENDİR)',
        timing: 'İmmünosüpresifler kesintisiz sürdürülür; kronik steroid kullanımında cerrahi strese göre IV Hidrokortizon eklenir.',
        rationale: 'Renal greft reddini ve sekonder adrenal krizi önler.',
      },
      {
        drugClass: 'Ursodeoksikolik Asit / Portal Hipertansiyon Beta-Blokerleri (Hepatik Fibrozis Varsa)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM ET',
        timing: 'Normal sabah dozu alınır.',
        rationale: 'Portal basınç kontrolünü ve kolestaz yönetimini korur.',
      },
      {
        drugClass: 'Ev Tipi NIV / BiPAP Cihazı ve Oksijen Desteği',
        action: 'continue',
        actionLabel: 'CİHAZI AMELİYATHANEYE / YBÜ’YE GETİR (ERKEN POST-OP KULLANIM)',
        timing: 'Ekstübasyon sonrası doğrudan hastanın alışık olduğu maske ve basınç ayarlarına köprüleme planlanır.',
        rationale: 'Ekstübasyon başarısızlığı ve postoperatif hiperkapnik solunum yetmezliğini belirgin azaltır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Alt Solunum Yolu Enfeksiyonu, Artan Oksijen İhtiyacı veya Solunumsal Alevlenme',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ EN AZ 4–6 HAFTA ERTELE',
      detail:
        'Çok sınırlı pulmoner rezervde en hafif bronşiyolit/pnömoni bile ağır perioperatif solunum yetmezliği ve uzamış mekanik ventilasyona yol açar.',
    },
    {
      condition: 'Güncel Renal (eGFR, K⁺) / Hepatik (INR, Trombosit) Tetkiklerin ve Orta–Ağır Olguda EKO’nun Eksik Olması',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — ORGAN TARAMASINI TAMAMLA',
      detail:
        'Gizli nefronofitizi (hiperkalemi/KBY), portal hipertansiyon koagülopatisi veya Grup 3 PH dışlanmadan güvenli anestezi planı yapılamaz.',
    },
    {
      condition: 'Orta–Ağır Jeune Hastasında Post-Op ÇYBÜ / YBÜ ve NIV Hazırlığının Bulunmaması',
      decision: 'defer',
      decisionLabel: 'YBÜ YATAĞI KESİNLEŞMEDEN ELEKTİF VAKAYI BAŞLATMA',
      detail:
        'Yüksek ekstübasyon başarısızlığı ve geç hiperkapni riski nedeniyle günübirlik cerrahi veya standart servis takibi uygun değildir.',
    },
    {
      condition: 'Stabil, Enfeksiyonsuz, Organ Taraması Tam ve Uygun YBÜ / Pediatrik Ekip Hazır Hasta',
      decision: 'proceed',
      decisionLabel: 'DİYAFRAM VE AKCİĞER KORUYUCU PROTOKOLLE DEVAM',
      detail:
        'PCV düşük tidal volüm, N₂O yasağı, renal/hepatik güvenli ajanlar ve planlı post-op solunum desteğiyle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Yaş grubuna göre baskın klinik profili belirle: Yenidoğan/infantta ventilatör/NIV/trakeostomi gereksinimi ve enfeksiyon sıklığı; büyük çocuk/erişkinde poliüri–polidipsi (nefronofitizi!), büyüme geriliği, kaşıntı/sarılık/hepatosplenomegali (hepatik fibrozis!), görme kaybı (retinal distrofi) ve geçirilmiş VEPTR ameliyatları.',
        'Solunum paternini gözlemle: Çan/silindir şekilli dar toraks, belirgin abdominal (diyafram) solunum, göğüs kafesi duvar hareket kısıtlılığı, çomak parmak ve bazal oksijen/NIV ayarları.',
        'Hava yolu ve servikal muayene: Kısa boyun, servikal hareket kısıtlılığı, nörolojik bulgu (foramen magnum darlığı / servikal miyelopati!), geçirilmiş entübasyon/trakeostomi öyküsü (subglottik stenoz / trakeomalazi!).',
        'Ev tipi NIV/BiPAP maskesi ve ayarları öğrenilerek postoperatif kullanım için hastayla birlikte hastaneye getirilmesi istenir.',
      ],
      diagnosticsAndLabs: [
        'Akciğer Grafisi (ve gereğinde Toraks BT): Göğüs kafesi hacmi, VEPTR donanımı, akciğer hipoplazisi, bazal atelektazi veya enfeksiyon.',
        'SFT (uyumlu büyük çocuk/erişkinde — şiddetli restriktif patern, düşük FVC/TLC), oda havası SpO₂ ve orta–ağır olguda bazal AKG / venöz bikarbonat (kronik hiperkapni taraması!).',
        'Transtorasik EKO + EKG: Tüm orta–ağır olgularda Grup 3 PH (sPAP, sağ ventrikül fonksiyonu, septum) ve eşlik eden konjenital kalp defekti değerlendirmesi.',
        'Zorunlu Renal & Hepatik Panel: Kreatinin, eGFR, üre, Na⁺/K⁺/HCO₃⁻, idrar dansitesi/osmolalitesi (nefronofitizi konsantrasyon defekti!), AST/ALT/GGT/bilirubin, albümin, PT/INR, aPTT ve tam kan sayımı (portal HT trombositopenisi!).',
        'Nörolojik belirti veya şüphe varsa servikal MR/grafi (foramen magnum stenozu / atlantoaksiyel instabilite!).',
      ],
      optimizationAndConsults: [
        'Multidisipliner Hazırlık: Pediatrik göğüs hastalıkları / göğüs hastalıkları, nefroloji (KBY/diyaliz zamanlaması), hepatoloji/gastroenteroloji (portal HT) ve ÇYBÜ / YBÜ yatağı koordinasyonu.',
        'Poliürik Nefronofitizide Açlık Yönetimi: Uzun susuz kalma hızla dehidratasyon ve böbrek fonksiyon kaybı yaratır → berrak sıvı alımını kılavuz sınırına (1–2 saat) kadar sürdür veya pre-op izotonik IV idame sıvısı başla!',
        'Solunum fizyoterapisi, sekresyon temizliği ve bronkodilatör optimizasyonu tamamlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Non-Torasik Uygun Cerrahiler (Ortopedi, Polidaktili, Üroloji, Renal Biyopsi): Diyaframı ve frenik siniri koruyan distal periferik sinir blokları veya lokal anestezi + çok hafif titre sedasyon (derin sedasyon ✕!).',
        'Genel Anestezi Gerektiğinde (VEPTR, Abdominal, Renal Nakil vb.): N₂O’suz Propofol + Remifentanil TIVA (VEPTR SSEP/MEP nöromonitörizasyonunda ve renal/hepatik tutulumda 1. tercih!) veya O₂/hava + Sevofluran.',
        'VEPTR ve tekrarlayan göğüs duvarı genişletme cerrahilerinde nöromonitörizasyon (SSEP/MEP) planlanıyorsa entübasyon sonrası NMB idamesinden kaçınılır ve inhalasyon ajanları sınırlanır (saf TIVA).',
      ],
      monitoringAndAccess: [
        'Orta–ağır Jeune, VEPTR, Grup 3 PH veya KBY/renal nakil cerrahisinde invaziv arteriyel kateterizasyon (seri AKG/PaCO₂/K⁺ ve anlık hemodinami için!).',
        'Sürekli kapnografi (not: ağır V/Q uyumsuzluğu ve küçük tidal volümde EtCO₂, PaCO₂’yi olduğundan düşük gösterebilir → seri AKG ile gradiyenti doğrula!), inspiratuvar/ekspiratuvar akım–hacim halkası, kantitatif TOF nöromusküler monitör ve vücut ısısı (hipotermi PVR’yi artırır!).',
        'VEPTR cerrahisinde iki geniş çaplı IV yol, hazır cross-match eritrosit süspansiyonu, SSEP/MEP nöromonitörizasyon ve odada POCUS + uygun boy acil torakostomi seti!',
      ],
      airwayManagement: [
        'Nötral boyun hizasını koruyarak (aşırı ekstansiyon ✕!) video laringoskopi ile atravmatik entübasyon yap.',
        'Geçirilmiş uzamış entübasyon, subglottik stenoz veya trakeomalazi olasılığına karşı yaşa göre hesaplanan boyun yanı sıra 0,5 ve 1 numara küçük kaflı ETT’ler el altında hazır olsun; kaf basıncını < 20 cmH₂O monitörize et.',
        'Entübasyon sonrası iki taraflı solunum seslerini, pik/plato basınçlarını ve düşük tidal volümle göğüs/karın (diyafram!) hareketini derhal doğrula.',
      ],
      inductionAndMaintenance: [
        'Güçlü preoksijenasyon (düşük FRC nedeniyle saniyeler içinde desatüre olur — yarı oturur/baş 20–30° yukarıda preoksijenasyon!).',
        'İndüksiyonda hemodinamiyi ve RV perfüzyonunu koruyacak titre ajanlar (Sevofluran veya Propofol/Ketamin + Remifentanil); organ tutulumunda NMB için Sisatrakuryum tercih et.',
        'Karın içi cerrahide laparoskopi yapılacaksa insüflasyon basıncını en düşük düzeyde (≤ 8–10 mmHg) tut; yüksek hava yolu basıncı, dirençli hiperkapni veya hemodinamik düşüş gelişirse vakit kaybetmeden açık cerrahiye geçilmesini iste!',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Basınç kontrollü ventilasyon (PCV), VT 4–6 mL/kg PBW, yüksek solunum hızı (ekspiryumun sıfırlanmasına izin vererek oto-PEEP’ten kaçın!), düşük–orta PEEP (3–5 cmH₂O), N₂O KESİNLİKLE ✕! Ağır barotravma riski nedeniyle agresif recruitment manevrası yapma.',
        'Sıvı Yönetimi: Hedefe yönelik övolemi — nefronofitizide poliüriyi karşıla ama hipoplastik akciğerde ve Grup 3 PH’de aşırı sıvı yüklenmesinden kesinlikle kaçın; KBY’de potasyumsuz/dengeli sıvıyı K⁺ değerine göre seç.',
        'Pozisyonlama: VEPTR’de lateral dekübit pozisyonda aksiller destek ve üst kol/omuz konumlandırmasıyla brakiyal pleksus gerilmesini (SSEP/MEP ile kontrol!) önle; karın serbest kalacak biçimde diyafram hareketini koru.',
      ],
      emergenceAndExtubation: [
        'Yalnızca tam uyanık, normotermik, kantitatif TOFR ≥ 0,95, yeterli spontan tidal volüm/solunum eforu ve pozitif kaf kaçak testi doğrulandığında baş/gövde 30–45° yarı oturur pozisyonda ekstübe et!',
        'Ağır infant fenotipi, uzun VEPTR/toraks cerrahisi, yüksek oksijen ihtiyacı veya intraoperatif komplikasyon (pnömotoraks/kanama) varsa ameliyathanede ekstübasyonu zorlama — entübe olarak ÇYBÜ / YBÜ’ye transfer et!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta–ağır Jeune hastalarının tamamı (ve tüm VEPTR / büyük abdominal / renal vakalar) en az 24–48 saat ÇYBÜ / YBÜ’de yarı oturur pozisyonda, sürekli SpO₂ + transkutanöz CO₂ / seri kan gazı ile izlenir.',
        'Erken post-op dönemde planlı HFNC veya hastanın kendi NIV/BiPAP ayarlarına köprüleme atelektazi ve reentübasyonu belirgin azaltır.',
      ],
      analgesiaStrategy: [
        'Opioid koruyucu multimodal analjezi: Parasetamol (KCFT uygunsa), yara yeri lokal anestezik infiltrasyonu / distal bloklar (frenik/plevral riskli blok ✕!) ve gereğinde düşük doz titre kısa etkili opioid / Deksmedetomidin. NSAİİ KESİNLİKLE ✕!',
      ],
      delayedComplicationsAndResumeMeds: [
        'Gecikmiş Komplikasyon Alarmı: Post-op 12–48 saatte yorulmaya bağlı progresif hiperkapnik solunum yetmezliği, gizli pnömotoraks/hemotoraks (VEPTR sonrası!), akut-üzeri-kronik böbrek hasarı (poliüri/hipovolemi) ve VEPTR’de brakiyal pleksus nöropraksisi.',
        'Kronik böbrek/nakil ve karaciğer ilaçları ameliyat sonrası ilk güvenli fırsatta kesintisiz sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'js-two-phenotypes',
      title: 'Yaşa Göre İki Ayrı Hasta Profili: İnfant Solunum Krizi vs Büyük Çocuk / Erişkin Siliyopati',
      badge: 'Klinik Evrim',
      tone: 'indigo',
      items: [
        'Yenidoğan ve İnfant Dönemi (İlk 2 Yıl): Prognozu belirleyen ana sorun ileri akciğer hipoplazisi ve rijit göğüs kafesidir. Küçük enfeksiyonlarda bile hızlı solunum yetmezliği gelişir; mekanik ventilasyon, trakeostomi ve göğüs duvarı genişletme (VEPTR) cerrahileri ön plandadır.',
        'Büyük Çocukluk ve Erişkin Sağkalanlar: Toraks büyümesiyle solunum mekaniği kısmen stabilleşse de ekstrinsik restriktif rezerv hâlâ dardır ve bu kez tablonun merkezine nefronofitizi (%20–30; poliüri → son dönem KBY → diyaliz / böbrek nakli), konjenital hepatik fibrozis / portal hipertansiyon ve retinal distrofi oturur.',
        'Anestezi Çıkarımı: "Artık solunumu fena değil" denilerek büyük çocuk/erişkin Jeune hastasına rutin NSAİİ verilmesi veya böbrek/karaciğer taranmaması en sık önlenebilir iyatrojenik hatadır!',
      ],
    },
    {
      id: 'js-veptr-surgery',
      title: 'VEPTR (Göğüs Kafesi Genişletme) Cerrahisi ve Tekrarlayan Uzatma Anestezisi',
      badge: 'Toraks & Ortopedi',
      tone: 'sky',
      items: [
        'Amaç ve Süreç: Vertical Expandable Prosthetic Titanium Rib (VEPTR), kostaları ayırıp toraks hacmini büyüterek akciğer gelişimini destekler; çocuk büyüdükçe 6–12 ayda bir seri uzatma ameliyatları (tekrarlayan genel anesteziler!) gerektirir.',
        'İntraoperatif Kritik Noktalar: (1) SSEP/MEP nöromonitörizasyon için saf TIVA (Propofol + Remifentanil) ve entübasyon sonrası NMB’den kaçınma; (2) Kosta–omuz/üst toraks distraksiyonu sırasında brakiyal pleksus traksiyon hasarı riski (nöromonitörizasyon ve omuz pozisyonu!); (3) Plevral açılma / iatrojenik pnömotoraks ve interkostal kanama hazırlığı.',
        'Uzun Dönem Etkisi: İlk yerleştirme ve uzatma sonrası toraks duvarı gerilimi geçici ağrı ve solunum kısıtlılığı yaratabilir → ilk 24–48 saat ÇYBÜ + etkin opioid-koruyucu analjezi gerekir.',
      ],
    },
    {
      id: 'js-diaphragm-laparoscopy',
      title: 'Non-Torasik Cerrahilerde Diyafram Koruması ve Laparoskopi Tuzağı',
      badge: 'Solunum Mekaniği',
      tone: 'rose',
      items: [
        'Neden Laparoskopi Tehlikelidir?: Rijit göğüs duvarı ekspanse olamadığından hasta yalnızca diyaframın aşağı inmesiyle nefes alır. Karın içine CO₂ insüflasyonu (ve Trendelenburg pozisyonu!) diyaframı kilitler, pik basınçları fırlatır, barotravmatik pnömotoraksı tetikler ve CO₂ emilimini atılamaz hâle getirir.',
        'Güvenli Strateji: Mümkünse açık cerrahi veya distal rejyonal anestezi (frenik sinirden uzak!) seçilir; laparoskopi zorunluysa en düşük basınç (≤ 8–10 mmHg), kısa süre, seri AKG (EtCO₂–PaCO₂ farkı!) ve erken açık dönüş anlaşması şarttır.',
      ],
    },
    {
      id: 'js-extubation-niv',
      title: 'Ekstübasyon Başarısızlığını Önleme: Yarı Oturur Pozisyon + Planlı HFNC / NIV',
      badge: 'Post-Op Güvenlik',
      tone: 'amber',
      items: [
        'Ekstübasyon Kriterleri: Tam uyanıklık, normotermi, kantitatif TOFR ≥ 0,95 (Sisatrakuryum/Sugammadeks doğrulanmış), pozitif kaf kaçak testi ve sekresyon temizliği.',
        'Pozisyon & Destek: Ekstübasyon anından itibaren baş/gövde 30–45° yarı oturur konumda tutulur (abdominal organların diyaframa yükünü kaldırır!). Orta–ağır olguda solunum yorgunluğu gelişmesini beklemeden doğrudan profilaktik HFNC veya hastanın kendi NIV/BiPAP ayarlarına geçilir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut Solunum Çöküşü / Barotravmatik Pnömotoraks ve Grup 3 PH Krizi',
    subtitle: 'Ani Pik Basınç / Kompliyans Çöküşü + Hızlı Desatürasyon + Bradikardi / Hipotansiyon',
    triggers: [
      'Hipoplastik akciğerde yüksek tidal volüm / yüksek PEEP / N₂O kaynaklı barotravmatik pnömotoraks',
      'VEPTR cerrahisinde plevral yaralanma veya laparoskopik pnömoperitoneumun diyaframı kilitlemesi',
      'Hipoksi, hiperkapni veya asidozla tetiklenen Grup 3 PH sağ ventrikül çöküşü ya da küçük ETT tıkanıklığı',
    ],
    recognition: [
      'Hava yolu basıncında ani yükselme veya PCV altında tidal volümün yarıdan fazla düşmesi',
      'Hızlı SpO₂ çöküşü, EtCO₂ kaybı/fırlaması, tek taraflı (veya bilateral) solunum sesi kaybı ve pediatrik hastada hızla gelişen hipoksik bradikardi / hipotansiyon',
    ],
    immediateSteps: [
      '1. FiO₂ %100 YAP, N₂O VARSA DERHAL KAPAT, CERRAHI UYAR (laparoskopiyse pnömoperitoneumu hemen söndür; VEPTR’de aşırı distraksiyonu gevşet!).',
      '2. ETT AÇIKLIĞINI VE YERİNİ SANİYELER İÇİNDE DOĞRULA: Küçük ETT sekresyonla kolay tıkanır veya ana bronşa kayar → aspirasyon sondası geçir ve solunum seslerini iki taraflı dinle.',
      '3. PNÖMOTORAKSI DERHAL DIŞLA / TEDAVİ ET: Yatak başı POCUS (akciğer kayması kaybı!) veya klinik tansiyon bulgusu varsa grafi beklemeden yaşa uygun kateterle (4.–5. İKA ön–orta aksiller veya 2. İKA midklaviküler) acil dekompresyon ve göğüs tüpü yerleştir!',
      '4. GRUP 3 PH / SAĞ VENTRİKÜL KRİZİNDE: PEEP’i 0–3 cmH₂O’ya indir, oksijenasyon ve pH’yi düzelt, OAB ≥ mPAP olacak şekilde Noradrenalin / Vazopressin (veya pediatrik Adrenalin) başlat; el altında varsa inhale Nitrik Oksit (iNO) ekle.',
      '5. STABİLİZASYON SONRASI: Cerrahiyi güvenli en kısa sürede sonlandır ve hastayı entübe hâlde ÇYBÜ / YBÜ’ye transfer et.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=tension-pneumothorax',
    portalEmergencyLabel: 'Tansiyon Pnömotoraks Acil Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Pre-op organ taraması tamam: Güncel eGFR / kreatinin / K⁺ (nefronofitizi!), KCFT / INR / trombosit (hepatik fibrozis / portal HT!) ve orta–ağır olguda EKO (Grup 3 PH!).',
    'NSAİİ kesinlikle plan dışı; KBY varsa Süksinilkolin ve Morfin yasaklandı (Sisatrakuryum + Remifentanil hazır).',
    'Frenik sinir bloğu (interskalen/supraklaviküler) plan dışı; abdominal cerrahide laparoskopi riski cerrahla konuşuldu.',
    'Nötral boyun hizası + video laringoskopi ve yaşa göre 0,5–1 numara küçük kaflı ETT hazırlandı.',
    'Ventilatör PCV, VT 4–6 mL/kg PBW, PEEP 3–5 cmH₂O, N₂O kapalı olarak ayarlandı; odada POCUS ve yaşa uygun torakostomi seti hazır.',
    'Poliürik nefronofitizide uzun açlık dehidratasyonu önlendi; VEPTR vakasında SSEP/MEP TIVA + kan ürünü hazırlandı.',
    'Post-op ÇYBÜ / YBÜ yatağı, 30–45° yarı oturur ekstübasyon ve hastanın ev tipi NIV / HFNC desteği önceden organize edildi.',
  ],
  contextualLinks: [
    {
      label: 'Kifoskolyoz (Restriktif Göğüs Duvarı & Grup 3 PH Yönetimi)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Komorbidite',
    },
    {
      label: 'Pektus Deformiteleri (Göğüs Duvarı Cerrahisi & Restriktif Mekanik)',
      href: '#arac=comorbidities&sub=pectus-deformities',
      badge: 'Komorbidite',
    },
    {
      label: 'Fibrodysplasia Ossificans Progressiva — FOP (ORPHA:337 · Torasik Yetmezlik)',
      href: '#arac=comorbidities&sub=fibrodysplasia-ossificans-progressiva',
      badge: 'Öksüz · Toraks',
    },
    {
      label: 'Pulmoner Hipertansiyon (WHO Grup 3 PH & Sağ Ventrikül)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'Pnömotoraks (Barotravma, POCUS & Acil Dekompresyon)',
      href: '#arac=comorbidities&sub=pneumothorax',
      badge: 'Komorbidite',
    },
    {
      label: 'Tansiyon Pnömotoraks — Acil Kriz Protokolü',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil Kriz',
    },
    {
      label: 'Santral Hava Yolu Obstrüksiyonu (Trakeomalazi & Subglottik Stenoz)',
      href: '#arac=comorbidities&sub=central-airway-obstruction',
      badge: 'Hava Yolu',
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
        'Orphanet (ORPHA:474) & OrphanAnesthesia — Anaesthesia recommendations for Jeune syndrome (Asphyxiating Thoracic Dystrophy).',
      type: 'orphan',
      note: 'Diyafram bağımlı solunum, PCV/düşük tidal volüm, N₂O yasağı, nefronofitizi (NSAİİ yasağı), hepatik fibrozis ve post-op YBÜ/NIV önerileri.',
    },
    {
      citation:
        'de Vries J, Yntema JL, van Die CE, Crama N, Cornelissen EA, Hamel BC. Jeune syndrome: description of 13 cases and a proposal for follow-up protocol. Eur J Pediatr. 2010;169(1):77-88.',
      type: 'guideline',
      note: 'İnfant döneminden erişkinliğe geçen hastalarda progresif böbrek (nefronofitizi), karaciğer (hepatik fibrozis) ve retinal takip protokolü.',
    },
    {
      citation:
        'O’Brien A, Roth MK, Athreya H, et al. Management of thoracic insufficiency syndrome in patients with Jeune syndrome using the 70 mm radius vertical expandable prosthetic titanium rib (VEPTR). J Pediatr Orthop. 2015 & Saletti D, et al. Anesthetic management of Jeune syndrome.',
      type: 'trial',
      note: 'VEPTR cerrahisinde tekrarlayan genel anesteziler, nöromonitörizasyon, brakiyal pleksus koruması ve postoperatif solunum desteği.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Coté CJ, Lerman J, Anderson BJ. A Practice of Anesthesia for Infants and Children (6th Ed.) — Restrictive Thoracic Dystrophies & Skeletal Ciliopathies.',
      type: 'textbook',
      note: 'Pediatrik akciğer hipoplazisi, göğüs duvarı kompliyansı, Grup 3 PH ve KBY/hepatik fibrozis farmakolojisi.',
    },
  ],
};
