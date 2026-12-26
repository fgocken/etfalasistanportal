import { ComorbidityDefinition } from '../../types/comorbidities';

export const pleuralFibrosis: ComorbidityDefinition = {
  id: 'pleural-fibrosis',
  name: 'Plevral Fibrozis ve Fibrotoraks (Tuzak Akciğer · Asbest Plevral Kalınlaşması)',
  englishName:
    'Pleural Fibrosis & Fibrothorax — Diffuse Pleural Thickening (DPT), Trapped Lung, Asbestos Pleural Plaques & Surgical Decortication',
  shortCode: 'Plevral Fibrozis',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['kardiyovaskuler'],
  aliases: [
    'Plevral Fibrozis',
    'Pleural Fibrosis',
    'Fibrotoraks',
    'Fibrothorax',
    'Plevral Kalınlaşma',
    'Diffüz Plevral Kalınlaşma',
    'Plevral Plak',
    'Asbest Plakları',
    'Asbestozis Plevra',
    'Tuzak Akciğer',
    'Trapped Lung',
    'Ex-Vacuo Pnömotoraks',
    'Dekortikasyon',
    'Decortication',
    'Tüberküloz Plörezi Sekeli',
    'Kalsifiye Plevra',
  ],
  tags: [
    { label: 'Ekstrensek Restriktif (FVC ↓ · TLC ↓ · Normal DLCO/VA) · Tuzak Akciğer', tone: 'indigo' },
    { label: 'Yüksek PEEP / Recruitment ile “Açmaya” Çalışma → Sağlam Akciğerde Barotravma!', tone: 'rose' },
    { label: 'Dekortikasyon: Yoğun Kanama (TXA) · OLV · Hava Kaçağı · Açılma Sonrası REPE', tone: 'amber' },
    { label: 'BTS Plevral Hastalık 2023 · Asbest / Mezotelyoma Tarama · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'Textbook & Kılavuz · BTS Pleural Disease Guideline 2023 · ATS/ERS Asbest İlişkili Plevral Hastalıklar · Stoelting’s 8. Baskı',
  summary:
    'Plevral fibrozis ve ileri şekli olan fibrotoraks; geçirilmiş ampiyem, tüberküloz plörezi, organize hemotoraks, asbest maruziyeti, romatoid/üremik plörezi veya torasik radyoterapi sonrası visseral plevrada kalın, sıklıkla kalsifiye fibröz bir kabuk (peel) oluşmasıdır. Bu sert kabuk akciğeri dıştan zırh gibi sararak ekstrensek restriktif solunum bozukluğuna (FVC ↓, TLC ↓, FRC ↓; parankim sağlamsa hacme düzeltilmiş DLCO/VA [KCO] normal!) ve akciğerin genişleyemediği “tuzak akciğer” (trapped lung) tablosuna yol açar. Ağır veya iki taraflı olgularda kronik hiperkapnik solunum yetmezliği ve WHO Grup 3 pulmoner hipertansiyon (kor pulmonale) gelişir. Anestezi yönetiminin dört temel taşı vardır: (1) Tuzak akciğeri yüksek PEEP veya yüksek basınçlı recruitment manevralarıyla “açmaya” çalışmamak (sağlam karşı akciğerde barotravma ve sağ ventrikül çöküşü!); (2) Asbest öyküsünde gizli parankimal asbestozis (İAH) veya malign plevral mezotelyomayı dışlamak; (3) Non-torasik cerrahilerde mümkünse sağlam tarafı tehlikeye atmayan rejyonal anestezi (sağlam tarafta interskalen/supraklaviküler blok YASAK!) seçmek; (4) Dekortikasyon cerrahisinde yoğun parankimal kanama (geniş IV, kan hazırlığı, TXA), OLV, bronkoplevral hava kaçağı ve akciğer açılırken Reekspansiyon Akciğer Ödemine (REPE) hazırlıklı olmaktır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — TUZAK AKCİĞER BAROTRAVMASI, SAĞLAM TARAF KORUMASI VE DEKORTİKASYON KANAMASI',
    message:
      '1) FİBROTORAKS / TUZAK AKCİĞER POZİTİF BASINÇLA AÇILMAZ! YÜKSEK TİDAL VOLÜM, YÜKSEK PEEP (> 6–8 cmH₂O) VEYA AGRESİF RECRUİTMENT MANEVRALARI TÜM BASINCI SAĞLAM KARŞI AKCİĞERE YÖNLENDİREREK BAROTRAVMA / PNÖMOTORAKS VE SAĞ VENTRİKÜL ÇÖKÜŞÜ YAPAR (VT 5–6 mL/kg PBW · DÜŞÜK–ORTA PEEP 4–6 cmH₂O · Pplato < 28 cmH₂O)! 2) SAĞLAM (KARŞI) TARAFTA FRENİK SİNİRİ BLOKE EDEN İNTERSKALEN BLOK VEYA PLEVRA PONKSİYONU RİSKLİ SUPRAKLAVİKÜLER / PARAVERTEBRAL BLOK KESİNLİKLE YASAKTIR! 3) TUZAK AKCİĞERDE EŞLİK EDEN PLEVRAL SIVIYI YÜKSEK VAKUMLU ASPİRASYONLA ZORLA ÇEKME (EX-VACUO PNÖMOTORAKS VE REPE!). 4) DEKORTİKASYON CERRAHİSİNDE VİSSERAL KABUK SOYULURKEN BEKLENMEDİK YOĞUN PARANKİMAL KANAMA, UZAMIŞ HAVA KAÇAĞI VE AKCİĞER AÇILINCA REPE GELİŞEBİLİR — 2 GENİŞ IV, CROSS-MATCH KAN, TXA VE NAZİK REEKSPANSİYON ŞART!',
  },
  cockpitHighlights: [
    {
      label: 'Ekstrensek Restriktif İmza',
      value: 'FVC ↓ · TLC ↓ · Normal KCO',
      detail: 'Parankim sağlamsa DLCO/VA (KCO) normal (İAH’den fark!). Asbestozis eşlik ediyorsa DLCO da belirgin düşer.',
      tone: 'indigo',
    },
    {
      label: 'Ventilasyon Altın Kuralı',
      value: 'VT 5–6 · PEEP 4–6 · Recruitment ✕',
      detail: 'Tuzak akciğer açılmaz! Yüksek basınç yalnız sağlam akciğeri yırtar; N₂O ✕; Pplato < 28 cmH₂O koru.',
      tone: 'rose',
    },
    {
      label: 'Dekortikasyon 4 Büyük Riski',
      value: 'Kanama · OLV · Hava Kaçağı · REPE',
      detail: '2 geniş IV + kan + TXA · Çift lümen ETT (OLV) · Nazik reekspansiyon (REPE ✕!) · Torasik epidural / ESP analjezisi.',
      tone: 'amber',
    },
    {
      label: 'Non-Torasik Cerrahi Güvenliği',
      value: 'Sağlam Tarafı Koru · Laparoskopi ↓',
      detail: 'Sağlam tarafta interskalen/supraklaviküler blok ✕ · Ağır olguda düşük basınçlı laparoskopi (8–10 mmHg) · Grup 3 PH!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Visseral Kabuk (Peel) ve Ekstrensek Restriktif Mekanik: Ampiyem, tüberküloz plörezi veya organize hemotoraks sonrası fibrin birikimi fibroblast proliferasyonu ve kalsifikasyonla visseral plevrada sert, genişleyemeyen bir zırh oluşturur. Bu durum hem etkilenen hemitoraksın hacmini küçültür (kostal aralıklar daralır, mediasten etkilenen tarafa çekilir!) hem de FVC, TLC ve FRC’yi düşürür. Altta yatan akciğer parankimi sağlamsa (asbestozis/İAH yoksa) alveolokapiller membran bozulmadığından hacme düzeltilmiş difüzyon kapasitesi (DLCO/VA veya KCO) korunur.',
    'Tuzak Akciğer (Trapped Lung) ve Ex-Vacuo Pnömotoraks: Visseral plevra kabuğu akciğerin göğüs duvarına kadar genişlemesini engeller. Eşlik eden kronik plevral sıvı yüksek vakumla çekildiğinde plevral basınç hızla < −20 ila −40 cmH₂O’ya düşer → oluşan boşluğa dokudan gaz çekilerek “ex-vacuo pnömotoraks” gelişir (gerçek akciğer yırtığı değildir, yüksek vakum bağlamak akciğeri açmaz, yalnızca ağrı ve REPE yaratır!).',
    'Tek Taraflı Fibrotoraksta Hava Akımı Dağılımı (Barotravma Tuzağı): Genel anestezi altında pozitif basınçlı ventilasyon uygulanırken, fibrotik zırhla sıkıştırılmış düşük kompliyanslı akciğer neredeyse hiç genişlemez; verilen tidal hacmin büyük bölümü yüksek kompliyanslı SAĞLAM karşı akciğere gider. Bu nedenle standart 8–10 mL/kg tidal hacim veya yüksek PEEP sağlam akciğeri tek başına aşırı gererek (volütravma) kontralateral pnömotoraks tetikleyebilir!',
    'Ağır / İki Taraflı Fibrotoraks ve Grup 3 Pulmoner Hipertansiyon: Yaygın iki taraflı diffüz plevral kalınlaşma (özellikle asbest veya bilateral TB sekeli) kronik alveoler hipoventilasyona (PaCO₂ ↑), kronik hipoksemiye, hipoksik pulmoner vazokonstriksiyona (HPV) ve WHO Grup 3 pulmoner hipertansiyon / sağ kalp yetmezliğine (kor pulmonale) ilerler.',
  ],
  severityClassification: {
    title: 'Plevral Fibrozis Klinik Spektrumu ve Perioperatif Risk Katmanlaması',
    rows: [
      {
        stage: '1. İzole Pariyetal Plevral Plaklar (Genellikle Asbest Maruziyeti)',
        criteria:
          'BT’de diyafram ve göğüs duvarı üzerinde keskin sınırlı, sıklıkla kalsifiye pariyetal plaklar; asemptomatik, normal SFT ve normal DLCO',
        anestheticImplication:
          'Kendi başına anestezi riskini artırmaz! Ancak asbest maruziyetinin göstergesidir → pre-op Toraks BT ve SFT/DLCO ile gizli parankimal asbestozis (İAH) veya malign plevral mezotelyoma / akciğer kanseri eşlik etmediği doğrulanır.',
      },
      {
        stage: '2. Tek Taraflı Diffüz Plevral Kalınlaşma (DPT) / Tuzak Akciğer',
        criteria:
          'Kostofrenik sinüs küntleşmesiyle birlikte yaygın visseral plevra kabuğu, tek taraflı hacim kaybı, hafif–orta restriktif SFT (FVC %50–75), eşlik eden kronik plevral sıvı olabilir',
        anestheticImplication:
          'Sağlam akciğeri koru! VT 5–6 mL/kg PBW, düşük–orta PEEP (4–6 cmH₂O), yüksek basınçlı recruitment ✕, N₂O ✕; sağlam tarafta interskalen / supraklaviküler / paravertebral blok ✕; kronik tuzak efüzyonunda yüksek vakumlu drenaj ✕!',
      },
      {
        stage: '3. Ağır veya İki Taraflı Fibrotoraks (FVC < %50 · Hiperkapni / Grup 3 PH)',
        criteria:
          'Kalın kalsifiye bilateral plevral zırh (eski TB / ampiyem / asbest), belirgin efor dispnesi, PaCO₂ > 45 mmHg, kronik hipoksemi, EKO’da sağ ventrikül yükü / Grup 3 PH',
        anestheticImplication:
          'YÜKSEK PERİOPERATİF RİSK! Günübirlik cerrahi YASAK. Non-torasik cerrahilerde frenik/plevra koruyucu rejyonal anestezi 1. tercih; genel anestezide invaziv arter, bazal PaCO₂ koruma, OAB ≥ mPAP, düşük basınçlı laparoskopi (8–10 mmHg) ve post-op YBÜ / NIV!',
      },
      {
        stage: '4. Cerrahi Dekortikasyon Adayı Fibrotoraks (VATS veya Açık Torakotomi)',
        criteria:
          'Semptomatik tuzak akciğerde altta yatan parankim canlıysa kalın visseral kabuğun cerrahi olarak soyulması (dekortikasyon) planlanan hasta',
        anestheticImplication:
          'YÜKSEK İNTRAOPERATİF KANAMA VE HAVA KAÇAĞI RİSKİ! Çift lümen ETT (OLV), 2 geniş IV + 2–4 Ü cross-match kan + TXA, invaziv arter, torasik epidural / paravertebral / ESP analjezisi ve işlem sonunda nazik düşük basınçlı reekspansiyon (REPE önleme!).',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Tuzak Akciğeri Yüksek Basınçla “Açmaya” Çalışma — Sağlam Karşı Akciğeri Barotravmadan Koru',
      content:
        'Fibrotoraks altındaki akciğer mekanik olarak kilitlidir; yüksek tidal hacim, yüksek PEEP (> 6–8 cmH₂O) veya agresif recruitment manevraları fibrotik kabuğu açamaz, tüm volümü sağlam karşı akciğere yığarak kontralateral pnömotoraks ve sağ ventrikül çöküşüne yol açar. VT 5–6 mL/kg PBW, düşük–orta PEEP (4–6 cmH₂O), Pplato < 28 cmH₂O ve daha yüksek solunum hızı (14–18/dk) kullan.',
    },
    {
      number: 2,
      title: 'Sağlam Tarafı Hayati Organ Gibi Koru — Karşı Tarafta Plevral / Frenik Riskli Blok ve Santral Kateterden Kaçın',
      content:
        'Tek taraflı ağır fibrotorakslı hastanın tüm gaz değişimi sağlam akciğerine bağlıdır! Sağlam tarafta frenik siniri felç eden interskalen blok veya pnömotoraks riski taşıyan supraklaviküler, paravertebral, interkostal bloklar ile kör subklavyen kateter KESİNLİKLE YASAKTIR (santral kateter gerekirse etkilenen tarafa ve USG eşliğinde takılır!).',
    },
    {
      number: 3,
      title: 'Asbest Maruziyeti veya TB Sekeli Varsa Parankim (Asbestozis / İAH) ve Mezotelyomayı Dışla',
      content:
        'Plevral fibrozisin altında gizli parankimal fibrozis (asbestozis — DLCO ↓↓!), malign plevral mezotelyoma veya eski tüberküloza bağlı kavite / aspergilloma (hemoptizi riski!) bulunabilir. Preoperatif Toraks BT, SFT + DLCO ve ileri olguda EKO (Grup 3 PH) görülmeden majör elektif cerrahiye alınmamalıdır.',
    },
    {
      number: 4,
      title: 'Dekortikasyon Cerrahisinde Yoğun Kanama (TXA + Kan Hazırlığı), OLV ve Reekspansiyon Ödemine (REPE) Hazırlan',
      content:
        'Visseral plevra kabuğu akciğer parankimine sıkıca yapışıktır; soyulurken diffüz parankimal kanama ve yoğun hava kaçağı gelişir. 2 geniş IV erişim, cross-match eritrosit, Traneksamik Asit (TXA) ve invaziv arter hattı standarttır. Kabuk soyulup akciğer serbestleştiğinde yüksek basınçla aniden değil düşük basınçla nazikçe genişlet — aksi hâlde dekortikasyon sonrası ağır REPE gelişir!',
    },
    {
      number: 5,
      title: 'N₂O Kullanma, Laparoskopide Düşük Basınç (8–10 mmHg) ve Kronik Hiperkapnide Bazal PaCO₂’yi Koru',
      content:
        'Ex-vacuo pnömotoraks, kistik/büllöz eski TB parankimi veya dekortikasyon hava kaçağı riski nedeniyle N₂O yasaktır. Non-torasik laparoskopilerde düşük pnömoperitonyum basıncı (8–10 mmHg) ve sınırlı Trendelenburg uygulanır; kronik hiperkapnik bilateral fibrotoraksta intraoperatif hastanın bazal PaCO₂’si korunur ve postoperatif NIV hazır tutulur.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ventilasyon Mekanikleri (Sağlam Akciğer Koruması)',
      direction: 'down',
      target: 'VT 5–6 mL/kg PBW · PEEP 4–6 cmH₂O · Pplato < 28 cmH₂O · N₂O ✕',
      rationale:
        'Fibrotik zırh altındaki akciğer açılmaz; düşük VT ve düşük–orta PEEP sağlam karşı akciğerde volütravma ve pnömotoraksı önler.',
    },
    {
      parameter: 'Oksijenasyon ve Hiperkapni',
      direction: 'stable',
      target: 'Genel: SpO₂ %92–96 · Bilateral Hiperkapnik Fibrotoraks: SpO₂ %88–92 + bazal PaCO₂',
      rationale:
        'Hipoksi Grup 3 PH’yi derinleştirir; kronik hiperkapnide aşırı hiperventilasyon uyanmada santral apneye yol açar.',
    },
    {
      parameter: 'Hemodinami ve Kanama (Dekortikasyon / Grup 3 PH)',
      direction: 'up',
      target: 'OAB ≥ 65–70 mmHg (Grup 3 PH’de OAB ≥ mPAP) · Dekortikasyonda Hb ≥ 8–9 g/dL',
      rationale:
        'Dekortikasyonda diffüz parankimal kanama hızla gelişebilir; Grup 3 PH’de hipotansiyon sağ ventrikülü çökertir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O)',
        detail:
          'Ex-vacuo pnömotoraksı, gizli eski TB büllerini veya dekortikasyon sonrası hava kaçağını hızla genişletir ve Grup 3 PH’de PVR’yi artırır.',
        alternative: 'O₂ / hava karışımı + Sevofluran veya Propofol TIVA.',
      },
      {
        agent: 'Sağlam (Karşı) Tarafta İnterskalen, Supraklaviküler, Paravertebral veya İnterkostal Bloklar',
        detail:
          'Tek sağlam akciğerde frenik sinir paralizisi veya iyatrojenik pnömotoraks gelişmesi ani ve ölümcül solunum yetmezliğine yol açar.',
        alternative: 'Aksiller / infraklaviküler / alt ekstremite distal blokları veya dikkatli nöraksiyel teknik.',
      },
      {
        agent: 'Yüksek PEEP (> 8–10 cmH₂O) ve Yüksek Basınçlı Recruitment Manevraları',
        detail:
          'Fibrotik kabuk altındaki tuzak akciğeri açamaz; sağlam akciğerde barotravma/pnömotoraks ve sağ ventrikülde obstrüktif çöküş yapar.',
        alternative: 'VT 5–6 mL/kg PBW, düşük–orta PEEP (4–6 cmH₂O) ve Pplato < 28 cmH₂O.',
      },
      {
        agent: 'Tuzak Akciğerde Yüksek Negatif Vakumlu Plevral Aspirasyon',
        detail:
          'Akciğer genişleyemediği için aşırı negatif basınç (< −20 cmH₂O) oluşturarak şiddetli ağrı, ex-vacuo pnömotoraks ve REPE tetikler.',
        alternative: 'Yalnızca semptom giderici kontrollü drenaj (≤ 1 L) veya kalıcı tünelli kateter / cerrahi dekortikasyon değerlendirmesi.',
      },
    ],
    caution: [
      {
        agent: 'Uzun Etkili Opioidler ve Benzodiazepinler (İki Taraflı Ağır Fibrotoraksta)',
        detail:
          'Kısıtlı FVC ve yüksek solunum işi nedeniyle solunum depresyonuna aşırı hassastır → opioid koruyucu multimodal analjezi ve bazal PCA yasağı!',
      },
      {
        agent: 'Nöromusküler Blokerler (Düşük Solunum Rezervinde)',
        detail:
          'Hafif rezidüel blok bile öksürük ve atelektaziyi bozar → kantitatif TOFR ≥ 0,95 ve Sugammadeks zorunludur.',
      },
    ],
    preferred: [
      {
        agent: 'Sağlam Tarafı Tehlikeye Atmayan Periferik Sinir Blokları veya Kontrollü Nöraksiyel Anestezi (Non-Torasik Cerrahi)',
        detail:
          'Genel anestezi ve pozitif basınçlı ventilasyon riskini tamamen ortadan kaldırır.',
      },
      {
        agent: 'Torasik Epidural (T5–T7), Paravertebral veya ESP Bloğu — Etkilenen Tarafta (Dekortikasyon Cerrahisi)',
        detail:
          'Şiddetli torakotomi/VATS dekortikasyon ağrısını opioid yüklemeden kontrol ederek derin nefes ve yeni açılan akciğerin ekspansiyonunu korur.',
      },
      {
        agent: 'Traneksamik Asit (TXA) — Dekortikasyon Cerrahisinde',
        detail:
          'Visseral plevra soyulması sırasında oluşan diffüz kapiller/parankimal kanamayı ve transfüzyon ihtiyacını anlamlı azaltır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Dekompanse Kronik Hiperkapnik Solunum Yetmezliği (pH < 7,35) veya Dekompanse Grup 3 PH / Sağ Kalp Yetmezliği',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · GÖĞÜS / KARDİYOLOJİ / NIV OPTİMİZASYONU',
      detail:
        'Ağır iki taraflı fibrotoraksta solunumsal ve sağ ventrikül optimizasyonu yapılmadan elektif cerrahiye alınmaz.',
    },
    {
      condition: 'Yeni Saptanan Diffüz Plevral Kalınlaşma / Asbest Öyküsü — Eşlik Eden İAH veya Mezotelyoma Değerlendirmesi Eksik',
      decision: 'individualize',
      decisionLabel: 'PRE-OP TORAKS BT VE SFT / DLCO İLE PARANKİMİ DOĞRULA',
      detail:
        'İzole pariyetal plak düşük riskliyken, gizli asbestozis (İAH) veya malignite perioperatif planı tamamen değiştirir.',
    },
    {
      condition: 'İzole Asemptomatik Plevral Plaklar veya Stabil Tek Taraflı Hafif–Orta Fibrotoraks (FVC > %50, Normal EKO)',
      decision: 'proceed',
      decisionLabel: 'SAĞLAM AKCİĞERİ KORUYAN PLANLA İLERLENEBİLİR',
      detail:
        'Düşük VT, düşük–orta PEEP, N₂O yasağı ve sağlam tarafta plevral/frenik bloklardan kaçınma ile güvenle yönetilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyoloji ve Yaygınlığı Belirle: Eski tüberküloz plörezi, ampiyem, hemotoraks, asbest maruziyeti, romatoid artrit veya torasik radyoterapi öyküsü; tek taraflı mı iki taraflı mı? Etkilenen hemitoraksta çökme, daralmış kostal aralıklar, solunum sesi azalması ve efor dispnesi değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'SFT ve DLCO: Restriktif paternin şiddeti (FVC < %50 yüksek risk!) ve DLCO/VA (KCO) ile parankimal hastalık (asbestozis/İAH) eşlik edip etmediği ayrılır.',
        'Toraks BT: Plevral kabuğun kalınlığı, kalsifikasyon derecesi, tuzak akciğer ve altta yatan parankim canlılığı (dekortikasyon adaylığı!) veya gizli mezotelyoma/kavite değerlendirmesi.',
        'İleri / İki Taraflı Olguda: Bazal AKG (PaCO₂, PaO₂) ve EKO (Grup 3 PH / sağ ventrikül); dekortikasyon cerrahisinde tam kan, koagülasyon ve 2–4 Ü cross-match eritrosit!',
      ],
      optimizationAndConsults: [
        'Ağır iki taraflı fibrotoraksta Göğüs Hastalıkları ile preoperatif solunum fizyoterapisi/NIV planı; dekortikasyon vakalarında Göğüs Cerrahisi ile kan hazırlığı, OLV ve postoperatif YBÜ/ara YBÜ yatağı koordine edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Non-Torasik Cerrahilerde: Mümkünse sağlam tarafı tehlikeye atmayan rejyonal/periferik sinir bloğu; genel anestezide N₂O kullanmadan O₂/hava + Sevofluran veya TIVA.',
        'Dekortikasyon Cerrahisinde (VATS / Torakotomi): Çift lümen ETT (veya bronşiyal bloker) ile OLV + etkilenen tarafta torasik epidural / paravertebral / ESP bloğu + TXA!',
      ],
      monitoringAndAccess: [
        'Ağır bilateral fibrotoraksta veya dekortikasyonda: İnvaziv arteriyel kateter (seri AKG, Hb ve anlık KB), 2 geniş IV erişim (dekortikasyon kanaması!), sürekli spirometri (Pplato, ΔP, hava kaçağı hacmi!) ve kantitatif TOF. Santral kateter gerekirse YALNIZCA etkilenen tarafa ve USG ile takılır!',
      ],
      airwayManagement: [
        'Eski fibrotoraks mediasteni ve trakeayı etkilenen tarafa doğru çekebilir → trakeal deviasyon açısından akciğer grafisi/BT’yi kontrol et; dekortikasyonda çift lümen ETT yerleşimini mutlaka fiberoptik bronkoskopla doğrula!',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: VT 5–6 mL/kg PBW (OLV’de 4–5 mL/kg), düşük–orta PEEP (4–6 cmH₂O), Pplato < 28 cmH₂O, N₂O ✕; yüksek basınçlı recruitment manevrası YAPMA! Dekortikasyon sonunda serbestleşen akciğeri düşük basınçla yavaşça şişir (REPE önleme!).',
        'Sıvı ve Kanama: Non-torasik vakalarda kısıtlayıcı övolemi; dekortikasyonda erken TXA ve hedefe yönelik kan/sıvı resüsitasyonu.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOFR ≥ 0,95 (Sugammadeks), tam uyanık ve baş 30–45° yukarıda ekstübasyon. Dekortikasyon sonrası göğüs tüpünde aktif hava kaçağı ve kanama miktarı kontrol edilir; ağır iki taraflı fibrotoraksta PACU’da erken CPAP/BiPAP uygulanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Dekortikasyon sonrası ilk 24 saat YBÜ / ara YBÜ’de yakın SpO₂, göğüs tüpü kanama/hava kaçağı takibi, akciğer grafisi ve REPE (ilk 1–24 saatte açılan akciğerde tek taraflı ödem!) uyanıklığı şarttır.',
      ],
      analgesiaStrategy: [
        'Torasik epidural / paravertebral / ESP bloğu + Parasetamol + kısa süreli NSAİİ ile derin nefes ve öksürük kapasitesini koruyan opioid koruyucu analjezi.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Dekortikasyon sonrası geç komplikasyonlar: Uzamış hava kaçağı / bronkoplevral fistül, hemotoraks, REPE, ampiyem nüksü ve atelektazi — göğüs tüpü asla klemplenmez ve solunum fizyoterapisi erken başlatılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pf-decortication-anesthesia-pearls',
      title: 'Cerrahi Dekortikasyon (VATS / Açık Torakotomi) İçin 4 Özel Anestezi İncisi',
      badge: 'Göğüs Cerrahisi · Dekortikasyon',
      tone: 'amber',
      items: [
        '1. Diffüz Parankimal ve Göğüs Duvarı Kanaması: Kronik kalsifiye plevral kabuk doğrudan akciğer parankimine ve göğüs duvarına yapışıktır; soyulma sırasında tek bir büyük damardan çok tüm yüzeyden yoğun kanama gelişir → 2 geniş IV erişim, 2–4 Ü cross-match eritrosit, erken Traneksamik Asit (TXA) ve aktif ısıtma hazır olmalıdır!',
        '2. OLV Yönetimi ve Bronkoplevral Hava Kaçağı: Çift lümen ETT (DLT) ile etkilenen taraf izole edilir (fiberoptik doğrulama!). Kabuk soyulurken parankimal yırtıklardan çoklu küçük hava kaçakları oluşur → işlem sonunda yüksek tepe basıncından kaçın ve göğüs tüplerini su altı drenajda (aşırı yüksek vakum olmadan) izle.',
        '3. Nazik Reekspansiyon (REPE Önleme!): Yıllarca/aylarca tuzak altında kalmış akciğer kabuktan kurtulup ilk kez genişlediğinde agresif yüksek basınçla şişirilirse fulminan tek taraflı Reekspansiyon Akciğer Ödemi (REPE) gelişir — akciğeri düşük basınçla (≤ 20–25 cmH₂O) yavaşça ve kademeli olarak aç!',
        '4. Ağrı Kontrolü = Ekspansiyonun Anahtarı: Dekortikasyon en ağrılı torasik ameliyatlardandır; yetersiz analjezi derin nefesi engelleyerek akciğerin yeniden kollabe olmasına yol açar → etkilenen tarafta torasik epidural, paravertebral veya ESP bloğu altın standarttır.',
      ],
    },
    {
      id: 'pf-asbestos-vs-trapped-lung',
      title: 'Asbest Plevral Plakları vs Diffüz Plevral Kalınlaşma ve Tuzak Akciğer Ayrımı',
      badge: 'Ayırıcı Tanı · Asbest',
      tone: 'indigo',
      items: [
        'Pariyetal Plevral Plaklar (Asbest): Pariyetal plevrada sınırlı, sıklıkla kalsifiye, akciğeri sıkmayan lezyonlardır → tek başlarına SFT’yi bozmaz ve anestezi riski oluşturmaz; ancak hastada gizli asbestozis (parankimal İAH → DLCO ↓↓!) veya malign plevral mezotelyoma taraması için uyarı işaretidir.',
        'Diffüz Plevral Kalınlaşma (DPT) ve Fibrotoraks: Visseral plevrayı tutar, kostofrenik sinüsü siler ve akciğeri mekanik olarak kısıtlar → gerçek ekstrensek restriktif solunum bozukluğu (FVC ↓, TLC ↓) yapar.',
        'Tuzak Akciğerde Ex-Vacuo Pnömotoraks Hatası: Tuzak akciğerli hastada kronik plevral sıvı çekildikten sonra grafide akciğerle göğüs duvarı arasında hava (boşluk) görülmesi çoğu zaman gerçek pnömotoraks değil “ex-vacuo pnömotoraks”tır — hasta asemptomatikse bu boşluğa göğüs tüpü takıp yüksek vakum uygulamak akciğeri açmaz, aksine inatçı ağrı, enfeksiyon ve REPE yapar!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Plevral Fibrozis / Dekortikasyon Kriz Protokolü: Sağlam Akciğerde Barotravma, Masif Kanama veya REPE',
    subtitle: 'Ani Desatürasyon, Yüksek Hava Yolu Basıncı veya Şokta İlk 60 Saniye',
    triggers: [
      'Yüksek PEEP / VT ile sağlam karşı akciğerde ani tansiyon pnömotoraks (barotravma)',
      'Dekortikasyon sırasında visseral kabuk soyulmasına bağlı yoğun parankimal/interkostal kanama',
      'Uzun süre tuzak altında kalmış akciğerin dekortikasyon sonrası ani açılmasıyla REPE',
    ],
    recognition: [
      'Ani SpO₂ düşüşü, sert yükselen tepe basıncı, ani hipotansiyon ve sağlam tarafta solunum sesi / lung sliding kaybı (kontralateral pnömotoraks!)',
      'Dekortikasyonda hızla dolan aspiratör, düşen Hb/OAB ve yaygın koagülopatik sızıntı',
      'Akciğer açıldıktan sonraki ilk 1–2 saatte pembe köpüklü balgam, yeni tek taraflı raller ve derin hipoksemi (REPE)',
    ],
    immediateSteps: [
      '1. SAĞLAM AKCİĞERDE BAROTRAVMA / PNÖMOTORAKS: N₂O’yu kapat, %100 O₂ ver, PEEP’i ve VT’yi hemen düşür; sağlam tarafta lung sliding kaybı + şok varsa radyoloji beklemeden 4.–5. İKA ön–orta aksiller hattan acil dekompresyon ve göğüs tüpü!',
      '2. DEKORTİKASYONDA MASİF KANAMA: YARDIM ÇAĞIR! 1:1:1 dengeli masif transfüzyon, IV Traneksamik Asit (1 g bolus + infüzyon), kalsiyum, fibrinojen/ROTEM desteği ve aktif ısıtma başlat; cerrahla hemostazı koordine et.',
      '3. DEKORTİKASYON SONRASI REPE: Yüksek vakumlu tüp aspirasyonunu kes (su altı drenaj!), %100 O₂ + dikkatli PEEP/CPAP (5–10 cmH₂O), etkilenen taraf ÜSTTE lateral dekübit ve dikkatli volüm desteği uygula (rutin agresif Furosemid ✕!).',
      '4. İKİ TARAFLI FİBROTORAKSTA GRUP 3 PH / RV ÇÖKÜŞÜ: Hipoksi/hiperkapniyi düzelt, yüksek PEEP’i 4–6 cmH₂O’ya indir, Noradrenalin veya Vazopressin ile OAB ≥ mPAP sağla ve hastayı YBÜ’ye transfer et.',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=pleural-effusion',
    portalEmergencyLabel: 'Plevral Efüzyon ve REPE Yönetimi Modülünü Aç',
  },
  quickChecklist: [
    'Plevral fibrozis yaygınlığı (izole plak vs tek/iki taraflı fibrotoraks) ve asbest/TB geçmişi (parankimal asbestozis/mezotelyoma taraması) netleştirildi',
    'SFT + DLCO/VA (KCO), Toraks BT ve ileri bilateral olguda AKG + EKO (Grup 3 PH) incelendi',
    'Sağlam akciğer koruması teyit edildi: VT 5–6 mL/kg PBW, düşük–orta PEEP (4–6 cmH₂O), Pplato < 28 cmH₂O, recruitment ve N₂O kesinlikle ✕',
    'Sağlam (karşı) tarafta interskalen, supraklaviküler, paravertebral/interkostal blok ve kör santral kateter yasağı işaretlendi',
    'Dekortikasyon cerrahisi ise 2 geniş IV, 2–4 Ü cross-match kan, TXA, çift lümen ETT (OLV), etkilenen tarafta epidural/ESP ve nazik reekspansiyon (REPE önleme) planlandı',
    'Kantitatif TOFR ≥ 0,95 + Sugammadeks ve postoperatif drenaj/hava kaçağı/REPE izlemi hazırlandı',
  ],
  contextualLinks: [
    {
      label: 'Plevral Efüzyon (Tuzak Akciğer · Ampiyem · BTS 2023)',
      href: '#arac=comorbidities&sub=pleural-effusion',
      badge: 'Komorbidite',
    },
    {
      label: 'Pnömotoraks (Barotravma · BPF · N₂O Yasağı)',
      href: '#arac=comorbidities&sub=pneumothorax',
      badge: 'Komorbidite',
    },
    {
      label: 'Akciğer Ödemi — Reekspansiyon Akciğer Ödemi (REPE)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Komorbidite',
    },
    {
      label: 'İnterstisyel Akciğer Hastalığı (Asbestozis / İntrensek Farkı)',
      href: '#arac=comorbidities&sub=interstitial-lung-disease',
      badge: 'Komorbidite',
    },
    {
      label: 'Pulmoner Hipertansiyon (Bilateral Fibrotoraks Grup 3 PH)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'Traneksamik Asit (TXA — Dekortikasyon Kanaması)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
    {
      label: 'Preoperatif Pulmoner Risk & Göğüs Cerrahisi Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-Op',
    },
  ],
  references: [
    {
      citation:
        'Roberts ME, Rahman NM, Maskell NA, et al. British Thoracic Society Guideline for pleural disease (Trapped Lung, Empyema & Decortication). Thorax. 2023;78(Suppl 3):s1-s42.',
      type: 'guideline',
      note: 'Tuzak akciğer (trapped lung), ex-vacuo pnömotoraks, REPE önleme sınırları ve plevral fibrozis / dekortikasyon yönetimi.',
    },
    {
      citation:
        'American Thoracic Society. Diagnosis and initial management of nonmalignant diseases related to asbestos. Am J Respir Crit Care Med. 2004;170(6):691-715 & Huggins JT, Sahn SA. Causes and management of pleural fibrosis. Respirology. 2004;9(4):441-447.',
      type: 'guideline',
      note: 'Pariyetal asbest plakları ile diffüz plevral kalınlaşma / fibrotoraks ayrımı, restriktif fizyoloji ve parankimal asbestozis/mezotelyoma taraması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Pleural Fibrosis, Fibrothorax, Extrinsic Restrictive Lung Disease & Decortication Anesthesia.',
      type: 'textbook',
      note: 'Ekstrensek restriktif plevral hastalıkların ventilasyon mekaniği, sağlam akciğer koruması, dekortikasyon kanaması/OLV ve postoperatif analjezi.',
    },
  ],
};
