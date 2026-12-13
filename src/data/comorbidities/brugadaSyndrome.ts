import { ComorbidityDefinition } from '../../types/comorbidities';

export const brugadaSyndrome: ComorbidityDefinition = {
  id: 'brugada-syndrome',
  name: 'Brugada Sendromu (Tip 1 Koved ST Elevasyonu — Na⁺ Kanalopatisi)',
  englishName:
    'Brugada Syndrome (ORPHA:130 · SCN5A Sodium Channelopathy) — Fever Control, Local Anesthetic Restrictions & Isoproterenol',
  shortCode: 'Brugada Sendromu',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  isOrphan: true,
  orphaCode: 'ORPHA:130',
  aliases: [
    'Brugada Sendromu',
    'Brugada Syndrome',
    'Brugada Tip 1',
    'Koved ST',
    'SCN5A',
    'ORPHA:130',
    'BrugadaDrugs',
    'İzoproterenol',
    'Kinidin',
    'SUNDS',
    'Aritmi',
  ],
  tags: [
    { label: 'ORPHA:130 · OrphanAnesthesia Rehberi', tone: 'indigo' },
    { label: 'Bupivakain · Ropivakain · Uzamış Propofol & ATEŞTEN KAÇIN!', tone: 'rose' },
    { label: 'Sevofluran + Sugammadeks · Normotermi (< 37,5 °C)', tone: 'emerald' },
    { label: 'ST↑ / VT Fırtınası = IV İZOPROTERENOL (Amiodaron Değil!)', tone: 'amber' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'OrphanAnesthesia (ORPHA:130) · ESC VA/SCD 2022 · BrugadaDrugs.org · Stoelting’s 8. Baskı',
  summary:
    'Brugada sendromu (**ORPHA:130**), yapısal olarak normal kalpte başlıca kardiyak sodyum kanalı (**SCN5A**) fonksiyon kaybına bağlı gelişen, sağ prekordiyal derivasyonlarda (**V1–V2**) **≥ 2 mm dışbükey “Koved” (çadır tarzı) ST elevasyonu + negatif T dalgası (Tip 1)** ve yüksek **Polimorfik VT / VF / ani gece ölümü** riski ile karakterize nadir bir kanalopatidir. **OrphanAnesthesia (ORPHA:130)** ve **BrugadaDrugs.org** kılavuzlarına göre anestezinin 5 hayat kurtaran kuralı vardır: (1) **ATEŞİ AGRESİF ÖNLE & TEDAVİ ET** (hipertermi SCN5A inaktivasyonunu hızlandırarak anında VF tetikler!), (2) **Yavaş disosiyasyonlu lokal anesteziklerden (Bupivakain, Ropivakain — özellikle epidural infüzyon!) ve Sınıf IA/IC Na⁺ blokerlerinden KAÇIN**, (3) **Genel anestezi idamesinde Sevofluran** (uzamış yüksek doz Propofol TIVA’dan PRIS/Brugada fenokopi riski nedeniyle kaçın!) + **Sugammadeks** (Neostigmin vagal bradikardisi VF tetikler!), (4) **Vagal tonus, bradikardi, hiperkalemi ve hiperkalsemiden kaçın**, (5) **Brugada ST elevasyonu artışı veya VT/VF fırtınasında 1. ilaç IV İZOPROTERENOL** (ESC 2022 Sınıf I) + 200 J Defibrilasyon; **post-op ≥ 24–36 saat sürekli EKG monitörizasyonu!**',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA (ORPHANANESTHESIA ORPHA:130)',
    message:
      '1) BUPİVAKAİN VE ROPİVAKAİN’DEN (ÖZELLİKLE EPİDURAL İNFÜZYON / YÜKSEK DOZ!), SINIF IA/IC Na⁺ KANAL BLOKERLERİNDEN (FLEKAİNİD, PROPAFENON, PROKAİNAMİD, AJMALİN) VE UZAMIŞ YÜKSEK DOZ PROPOFOL İNFÜZYONUNDAN (TIVA) KAÇIN (BRUGADADRUGS.ORG)! 2) ATEŞ (> 37,5–38 °C), VAGAL TONUS / BRADİKARDİ (NEOSTİGMİN, KUSMA, AĞIR VAGAL REFLEKS!) VE HİPERKALEMİ ANİDEN TİP 1 ST ELEVASYONU + VF TETİKLER — AGRESİF NORMOTERMİ & SUGAMMADEKS ŞART! 3) BRUGADA ELEKTRİK FIRTINASINDA 1. İLAÇ IV İZOPROTERENOL (0,15–3 mcg/dk) + KİNİDİN + 200 J DEFİBRİLASYONDUR (β-BLOKER & SINIF IC VERME)!',
  },
  ecgStrip: {
    patternId: 'brugada-type-1',
    title: 'Kalibreli EKG — Brugada Sendromu Tip 1 (Tanısal Koved / Çadır Tarzı ST Elevasyonu)',
    leadLabel: 'Sağ Prekordiyal V1–V2 (Yüksek İnterkostal 2.–4. Aralık)',
    heartRateLabel: 'KH: 60 atım/dk · Spontan Tip 1 Patern',
    keyFinding: 'V1–V2’de ≥ 2 mm Yüksek J Noktası · Dışbükey (“Koved”) İnen ST Elevasyonu · Derin Simetrik Negatif T',
    metrics: [
      { label: 'Tanısal Kriter (Tip 1)', value: 'V1–V2’de ≥ 2 mm Koved ST Elevasyonu + Negatif T', highlight: true },
      { label: 'Kritik Tetikleyiciler', value: 'ATEŞ · Vagal Bradikardi · Bupivakain · Hiperkalemi', highlight: true },
      { label: 'Tercih Anestezi', value: 'Sevofluran İdame · Sugammadeks · Normotermi (< 37,5 °C)' },
      { label: 'Fırtına 1. İlaç', value: 'IV İZOPROTERENOL (ESC Sınıf I) + 200 J Defibrilasyon!' },
    ],
    caption:
      'Yalnızca V1–V2 (gerekirse 2.–3. interkostal aralıkta yüksek yerleştirilmiş!) derivasyonlardaki ≥ 2 mm dışbükey (“coved” / çadır tarzı) ST elevasyonu + negatif T dalgası (Tip 1) Brugada sendromu için tanısaldır. İntraoperatif dönemde V1–V2 ST yükselmesinin belirginleşmesi yaklaşan Polimorfik VT/VF’nin erken uyarısıdır ve düşük doz IV İzoproterenol ile geri döndürülebilir!',
  },
  cockpitHighlights: [
    {
      label: 'Anestezi Altın Standardı',
      value: 'SEVOFLURAN İDAME · SUGAMMADEKS · NORMOTERMİ',
      detail: 'LQTS’in TAM TERSİ: Brugada’da Sevofluran en güvenli idamedir; uzun yüksek doz Propofol TIVA’dan kaçınılır!',
      tone: 'emerald',
    },
    {
      label: 'Lokal Anestezik Kuralı',
      value: 'BUPİVAKAİN & ROPİVAKAİN YASAK! (Düşük Doz Lidokain)',
      detail: 'Yavaş Na⁺ kanal disosiyasyonlu Bupivakain/Ropivakain VF yapar; gerekirse USG eşliğinde düşük doz Lidokain!',
      tone: 'rose',
    },
    {
      label: 'ST↑ / VT Fırtınası 1. İlaç',
      value: 'IV İZOPROTERENOL + ATEŞİ DÜŞÜR + 200 J DEFİB',
      detail: 'İzoproterenol I_CaL akımını artırarak transmural dispersiyonu ve Tip 1 ST elevasyonunu dakikalar içinde siler!',
      tone: 'amber',
    },
    {
      label: 'Post-Op Zorunlu Takip',
      value: 'EN AZ 24–36 SAAT SÜREKLİ EKG MONİTÖRÜ',
      detail: 'OrphanAnesthesia: ICD’li hastalar dahil günübirlik taburculuk yapılmaz; ateş/vagal kusma agresif önlenir!',
      tone: 'indigo',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Vücut Isısı (En Kritik Hedef!)',
      direction: 'down',
      target: 'Sıkı Normotermi (36,0–37,0 °C) — Ateş (> 37,5 °C) ANINDA Tedavi!',
      rationale:
        'Ateş mutant SCN5A sodyum kanallarının sıcaklığa bağlı hızla inaktive olmasına yol açarak saatler içinde spontan Tip 1 patern ve ölümcül VF fırtınası başlatır!',
    },
    {
      parameter: 'Kalp Hızı & Otonomik Denge',
      direction: 'up',
      target: 'KH 65–90/dk · Bradikardiden (< 55/dk) ve Yüksek Vagal Tonustan Mutlak Kaçın!',
      rationale:
        'LQTS’in tersine Brugada’da VT/VF tipik olarak **bradikardi ve yüksek vagal tonus** (uyku, kusma, Neostigmin, vagal cerrahi çekme!) sırasında gelişir — hafif β-adrenerjik tonus koruyucudur!',
    },
    {
      parameter: 'Elektrolit Dengesi',
      direction: 'stable',
      target: 'Normokalemi (K⁺ 3,8–4,5 mEq/L · Hiperkalemiden Kaçın!) · Normokalsemi',
      rationale:
        'Hem **hiperkalemi** hem de **hipokalemi / hiperkalsemi** sağ ventrikül epikardiyal repolarizasyon gradyentini bozarak Tip 1 ST elevasyonu ve VF’yi tetikleyebilir.',
    },
    {
      parameter: 'İntraoperatif ST Takibi (V1–V2!)',
      direction: 'stable',
      target: 'Sağ prekordiyal V1–V2 ST segmentini izle (ST↑ artışı = erken İzoproterenol uyarısı!)',
      rationale:
        'ST elevasyonunun intraoperatif belirginleşmesi epikardiyal faz-2 re-entry başlangıcıdır; düşük doz IV İzoproterenol (0,15 mcg/dk) ST’yi hızla normale döndürebilir.',
    },
  ],
  pathophysiologyPoints: [
    'SCN5A Sodyum Kanalopatisi & Faz-2 Re-Entry: Olguların ~%20–30’unda **SCN5A** genindeki fonksiyon kaybı mutasyonu, sağ ventrikül çıkış yolu (RVOT) epikardiyumunda içeri giren **I_Na** akımını azaltırken dışarı çıkan geçici potasyum akımını (**I_to**) baskın bırakır. Ortaya çıkan transmural voltaj gradyenti V1–V2’de **Koved ST elevasyonunu** oluşturur ve epikardiyal **Faz-2 re-entry** üzerinden kısa eşleşmeli PVC → **Polimorfik VT / VF** başlatır!',
    'LQTS ile Tam Zıt Otonomik & Anestezik Profil (Sınavların & Kliniğin Altın Ayrımı!): **LQTS’te** katekolamin/volatiller tehlikeli, β-bloker & Propofol TIVA koruyucuyken; **Brugada’da** tam tersine **vagal tonus/bradikardi, ateş, Bupivakain/Ropivakain ve uzamış yüksek doz Propofol** tehlikelidir — **Sevofluran**, **Sugammadeks** ve krizde **β-agonist İzoproterenol** hayat kurtarır!',
    'Propofol Konusundaki Güncel Nüans (OrphanAnesthesia ORPHA:130 · BrugadaDrugs.org): Geç dönem **Propofol İnfüzyon Sendromunda (PRIS)** Brugada-benzeri ST elevasyonu ve VF bildirilmiştir; tek bolus indüksiyon dozunun çoğu hastada sorunsuz geçtiği yayınlansa da **uzamış veya yüksek doz Propofol infüzyonundan (TIVA)** özellikle sepsis/katekolamin/mikrosirkülasyon bozukluğunda kesinlikle kaçınılır — **Sevofluran** en güvenli idame ajanıdır!',
  ],
  severityClassification: {
    title: 'Brugada EKG Paternleri & Perioperatif Risk Sınıflaması (ESC 2022 · OrphanAnesthesia)',
    rows: [
      {
        stage: 'Tip 1 Brugada Paterni (Spontan veya Ateş/İlaçla İndüklenen — TANISAL!)',
        criteria: 'V1–V2’de ≥ 2 mm dışbükey (“Koved”) ST elevasyonu + negatif simetrik T dalgası',
        anestheticImplication:
          'Yüksek aritmik risk (özellikle spontan Tip 1 + senkop/arrest öyküsü → ICD!). Tam **OrphanAnesthesia (ORPHA:130)** protokolü: Sevofluran, Bupivakain/Ropivakain yasağı, agresif normotermi, **indüksiyon öncesi defibrilatör pedleri**, İzoproterenol hazır, **24–36 sa post-op EKG**!',
      },
      {
        stage: 'Tip 2 (“Eyer Sırtı / Saddle-Back”) veya Tip 3 Patern (Tek Başına Tanısal Değil)',
        criteria: '≥ 2 mm eyer sırtı ST elevasyonu + pozitif/bifazik T (Tip 2) veya < 2 mm ST elevasyonu (Tip 3)',
        anestheticImplication:
          'Klinik öykü (senkop, ailede ani ölüm) yoksa düşük risklidir; ancak perioperatif ateş veya Na⁺ kanal blokerleriyle Tip 1’e dönüşebileceğinden **BrugadaDrugs.org** yasaklarından kaçınmak ve normotermi sağlamak en güvenli yaklaşımdır.',
      },
      {
        stage: 'Brugada Elektriksel Fırtınası (Tekrarlayan Polimorfik VT / VF / ICD Şokları)',
        criteria: '24 saatte ≥ 3 VT/VF atağı veya artan Tip 1 ST elevasyonu',
        anestheticImplication:
          'Tüm elektif cerrahiler iptal! **ANINDA 200 J Defibrilasyon** + **IV İzoproterenol** (ESC 2022 Sınıf I!) + ateşi hızla düşür + **oral Kinidin** + dirençlide RVOT epikardiyal kateter ablasyonu!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Ateş = Brugada’da 1 Numaralı Tetikleyici — 37,5 °C Üstüne Asla İzin Verme!',
      content:
        'Enfeksiyon, post-op ateş veya aşırı aktif ısıtma (hipertermi!) mutant SCN5A kanallarını saniyeler/saatler içinde kapatarak VF başlatır. Pre/intra/post-op sıkı sıcaklık monitörizasyonu ve **Parasetamol (IV) / soğutma** agresif uygulanır.',
    },
    {
      number: 2,
      title: 'Bupivakain, Ropivakain, Uzamış Propofol & Neostigmin’den Kaçın — Sevofluran + Sugammadeks Seç!',
      content:
        'Bupivakain ve Ropivakain kardiyak Na⁺ kanallarından çok yavaş ayrılır ve özellikle epidural infüzyonlarda fatal Brugada VT/VF bildirmiştir (OrphanAnesthesia). Rejyonal blok gerekiyorsa USG eşliğinde **düşük doz Lidokain** (hızlı disosiyasyon!) + sistemik emilimi sınırlama; genel anestezide **Sevofluran** idame + **Roküronyum / Sugammadeks** altın standarttır!',
    },
    {
      number: 3,
      title: 'Brugada ST Yükselmesi / VT Fırtınasında 1. İlaç IV İZOPROTERENOL (ESC 2022 Sınıf I) — β-Bloker & Sınıf IC VERME!',
      content:
        'İzoproterenol β₁/β₂ uyarısıyla L-tipi Ca²⁺ akımını (I_CaL) artırıp RVOT epikardiyal aksiyon potansiyeli kubbesini geri kazandırır, Tip 1 ST elevasyonunu düzeltir ve VT/VF fırtınasını durdurur (**0,15 mcg/dk** başlayıp **1–3 mcg/dk**’ya titre, KH ~100–120/dk hedef!).',
    },
    {
      number: 4,
      title: 'Her Brugada Hastasında (ICD’li Dahil!) En Az 24–36 Saat Post-Op Sürekli EKG Takibi Zorunludur!',
      content:
        'OrphanAnesthesia rehberi Brugada hastalarında **günübirlik taburculuk yapılmamasını** ve post-op 24–36 saat boyunca sürekli EKG monitörizasyonu (ateş, kusma/vagal refleks ve elektrolit takibi + ICD’nin yeniden aktive edilmesi!) yapılmasını önerir.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Kronik Kinidin (Quinidine — Brugada VT/VF Profilaksisi İçin)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI MUTLAKA DEVAM (QTc İZLE!)',
        timing: 'Sabah az su ile ver (kesme!)',
        rationale:
          'Kinidin dışarı çıkan I_to potasyum kanalını bloke ederek Brugada hastasında VF’yi önleyen başlıca oral ajandır (ancak QTc uzattığından ek QT uzatan ilaçlardan kaçınılır!).',
      },
      {
        drugClass: 'Başka Endikasyonla Kullanılan β-Blokerler',
        action: 'individualize',
        actionLabel: 'BRADİKARDİ RİSKİNE GÖRE BİREYSELLEŞTİR (ORPHANANESTHESIA)',
        timing: 'İntraoperatif derin bradikardi ve vagal hakimiyet riskine karşı kardiyoloji ile kar-zarar tartılır',
        rationale:
          'OrphanAnesthesia, β-blokerlerin anesteziklerle birleşip Brugada’da tehlikeli olan intraoperatif bradikardiyi derinleştirebileceği konusunda uyarır.',
      },
    ],
    avoid: [
      {
        agent: 'Bupivakain, Ropivakain, Levobupivakain (Özellikle Epidural İnfüzyon / Yüksek Doz!) & Sınıf IA/IC Na⁺ Kanal Blokerleri (Ajmalin, Flekainid, Propafenon, Prokainamid)',
        detail:
          'Kardiyak Na⁺ kanal blokajı (yavaş disosiyasyon) ile Tip 1 ST elevasyonunu derinleştirir ve refrakter VF tetikler (*BrugadaDrugs.org — Avoid!*).',
        alternative: 'Genel anestezi (Sevofluran) · Zorunlu rejyonalde USG eşliğinde düşük doz Lidokain (hızlı disosiyasyon)',
      },
      {
        agent: 'Uzamış / Yüksek Doz Propofol İnfüzyonu (TIVA) & Ketamin (Yüksek Doz) · Neostigmin (Vagal Bradikardi!) · α₁-Agonist Aşırı Refleks Bradikardi',
        detail:
          'Uzamış Propofol (PRIS/Brugada-like fenokopi) ve Neostigmin kaynaklı ani vagal bradikardi VF tetikleyebilir (OrphanAnesthesia ORPHA:130)!',
        alternative: 'Sevofluran idame · Roküronyum / Sugammadeks · İndüksiyonda Etomidat/Tiyopental/Sevofluran (veya dikkatli tek doz)',
      },
      {
        agent: 'Kriz/Fırtına Tedavisinde β-Blokerler, Sınıf IC Antiaritmikler & Amiodaron (Primer Seçenek Olarak)',
        detail:
          'Brugada fırtınasında bradikardi/Na⁺ blokajı aritmiyi kötüleştirir — primer farmakolojik kurtarıcı **IV İzoproterenol** ve **Kinidin**dir!',
        alternative: 'IV İzoproterenol (ESC 2022 Sınıf I) + 200 J Defibrilasyon + Kinidin',
      },
    ],
    caution: [
      {
        agent: 'Tek Doz Propofol İndüksiyonu · Tramadol · Metoklopramid · Deksmedetomidin (Bradikardi!)',
        detail:
          'Tek bolus Propofol birçok seride sorunsuz bildirilse de BrugadaDrugs.org listesinde dikkat/kaçınma kategorisindedir (infüzyondan kesinlikle kaçın!); Deksmedetomidin bradikardi, Metoklopramid ise Na⁺/dopamin etkisi nedeniyle kaçınılır.',
      },
      {
        agent: 'Lokal Anestezik Sistemik Emilimi & Pozisyon / Cerrahi Vagal Refleksler (Pnömoperitonyum, Kusma)',
        detail:
          'Ani vagal bradikardi ve kusma Brugada hastasında VF tetikleyicisidir — güçlü PONV profilaksisi (Deksametazon + Ondansetron — Kinidin yoksa QTc kontrolüyle!) ve erken Atropin/İzoproterenol hazırlığı şarttır.',
      },
    ],
    preferred: [
      {
        agent: 'Genel Anestezi: Sevofluran (Altın Standart İdame!) + Fentanil / Remifentanil (Bradikardiye Dikkat!) + Roküronyum / Sugammadeks',
        detail: 'OrphanAnesthesia (ORPHA:130) tarafından en yüksek güvenlik profiliyle desteklenen genel anestezi rejimidir.',
      },
      {
        agent: 'Acil ST↑ Artışı veya VT/VF Fırtınası: IV İzoproterenol (0,15–3 mcg/dk) + 200 J Defibrilasyon + Agresif Antipiretik (IV Parasetamol / Soğutma)',
        detail: 'ESC VA/SCD 2022 Sınıf I ve OrphanAnesthesia 1. basamak acil tedavisidir.',
      },
      {
        agent: 'Hipotansiyon Tedavisi: Sıvı + Efedrin (β-adrenerjik Etkiyle Brugada’da Koruyucu!) · (Yüksek Doz Fenilefrinin Refleks Bradikardisinden Kaçın!)',
        detail: 'LQTS’in tersine Brugada’da hafif β-adrenerjik destek (Efedrin / İzoproterenol) ST elevasyonunu azaltır!',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Bilinen Stabil Brugada Sendromu (ICD Sorgulaması < 6 Ay Normal veya Asemptomatik İzole Patern, Ateş/Enfeksiyon Yok)',
      decision: 'proceed',
      decisionLabel: 'ORPHANANESTHESIA PROTOKOLÜYLE İLERLENEBİLİR',
      detail:
        'Sevofluran, Bupivakain/Ropivakain yasağı, normotermi, indüksiyon öncesi defibrilatör pedleri, ICD koter planı, hazır IV İzoproterenol ve post-op 24–36 sa EKG ile güvenle ilerlenir.',
    },
    {
      condition: 'Aktif Ateş / Enfeksiyon, Yeni Saptanan Semptomatik Spontan Tip 1 (Senkop/Arrest — ICD Yok) veya Yakın Dönem VT/VF Fırtınası (Elektif Cerrahi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · ATEŞ TEDAVİSİ & KARDİYOLOJİ / ICD',
      detail:
        'Ateş kontrol altına alınmadan ve semptomatik Tip 1 hastada kardiyoloji/EP (ICD implantasyonu) tamamlanmadan elektif vakaya girilmez.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Spontan vs indüklenmiş Tip 1 öyküsü, senkop/gece agonal solunum/arrest, ailede ani ölüm, **ICD kartı/sorgulaması (< 6 ay)**, Kinidin kullanımı, aktif ateş/enfeksiyon ve tüm ilaçların **BrugadaDrugs.org** kontrolü yapılır.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyonlu EKG: V1–V2 (gerekirse yüksek 2.–3. interkostal aralık!) bazal ST elevasyon derecesi ve Kinidin kullananlarda QTc.',
        'Serum **K⁺** (normokalemi!), **Ca²⁺**, **Mg²⁺** ve enfeksiyon/ateş şüphesinde CRP/hemogram.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel anestezide **Sevofluran** idame + opioid + **Roküronyum/Sugammadeks**; indüksiyonda Tiyopental/Etomidat/Sevofluran (uzamış yüksek doz Propofol infüzyonundan kesin kaçın!).',
        'Rejyonal blok gerekiyorsa nöroaksiyel Bupivakain/Ropivakain infüzyonu yerine USG eşliğinde **düşük doz Lidokainli periferik sinir bloğu** tercih edilir (OrphanAnesthesia).',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG (**V1–V2 sağ prekordiyal ST takibi!**), **sürekli kor vücut ısısı monitörü**, **indüksiyon öncesi yapıştırılmış defibrilatör pedleri** (ICD jeneratöründen ≥ 10 cm uzağa), bipolar koter / ICD planı ve odada hazır **IV İzoproterenol**.',
      ],
      inductionAndMaintenance: [
        'Sıkı normotermi (36,0–37,0 °C — aşırı ısıtarak iyatrojenik hipertermi yapma!), vagal bradikardi (pnömoperitonyum, oküler/peritoneal çekme) ve hiperkalemi/hiperkalsemiden mutlak kaçınma.',
        'V1–V2’de Tip 1 ST elevasyonu belirginleşirse veya sık PVC çıkarsa erken düşük doz **IV İzoproterenol (0,15 mcg/dk)** başlatılır!',
      ],
      emergenceAndExtubation: [
        'Ağrı, titreme, kusma/vagal refleks ve **Neostigmin** (vagal bradikardi!) önlenir → **Sugammadeks** + etkin multimodal analjezi + PONV profilaksisi.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        '**OrphanAnesthesia (ORPHA:130):** Her Brugada hastasında (ICD’li dahil — kapatılan ICD şoklaması monitör altında derhal yeniden açılır!) **en az 24–36 saat sürekli EKG monitörizasyonu** (koroner/kardiyoloji servisi veya YBÜ) zorunludur; post-op ateş (> 37,5 °C) anında agresif antipiretikle düşürülür.',
      ],
    },
  },
  crisisProtocol: {
    title: 'Brugada Sendromu İntraoperatif ST↑ Kötüleşmesi & Polimorfik VT/VF Fırtınası Protokolü',
    subtitle: 'VF = ANINDA 200 J Defibrilasyon · 1. İlaç = IV İZOPROTERENOL (ESC Sınıf I) + ATEŞİ DÜŞÜR!',
    triggers: [
      'Ateş / hipertermi (> 37,5–38 °C) veya aşırı aktif ısıtma',
      'Vagal tonus artışı / bradikardi (Neostigmin, kusma, cerrahi vagal çekme, derin opioid)',
      'Bupivakain / Ropivakain sistemik emilimi, Sınıf IA/IC ilaçlar, uzamış yüksek doz Propofol veya hiperkalemi',
    ],
    recognition: [
      'Sağ prekordiyal **V1–V2’de Tip 1 Koved ST elevasyonunun belirginleşmesi**, kısa eşleşmeli PVC’ler → saniyeler içinde **Polimorfik VT / VF**!',
    ],
    immediateSteps: [
      '1) **POLİMORFİK VT / VF GELİŞTİYSE:** Cerrahiyi durdur, %100 O₂ ver ve **ANINDA 200 J BIFAZİK ASENKRON DEFİBRİLASYON** + kesintisiz yüksek kaliteli KPR başlat!',
      '2) **1. BASAMAK FARMAKOLOJİK KURTARICI (ST↑ ARTIŞI VEYA TEKRARLAYAN VT/VF — ESC 2022 SINIF I):** **IV İZOPROTERENOL** infüzyonunu başlat (**0,15 mcg/dk**’dan başlayarak ST elevasyonu düzelene / KH ~100–120/dk olana kadar **1–3 mcg/dk** titre et — I_CaL akımını artırarak faz-2 re-entry’yi durdurur!).',
      '3) **TETİKLEYİCİLERİ ANINDA KES:** Varsa Bupivakain/Ropivakain veya Propofol infüzyonunu derhal kapat (**Sevofluran**’a geç!), ateşi aktif soğutma + **IV Parasetamol** ile < 37 °C’ye düşür, hiperkalemi/hiperkalsemiyi AKG’de düzelt!',
      '4) **YANLIŞ İLAÇLARDAN KAÇIN:** Brugada fırtınasında **β-bloker, Flekainid/Propafenon, Prokainamid, Lidokain** verme; tekrarlayan fırtınada kardiyoloji ile **oral/NG Kinidin** (I_to blokeri!) başla!',
      '5) Stabilizasyon sonrası hastayı mutlaka **YBÜ / Koroner Yoğun Bakıma** devret (≥ 24–36 saat sürekli EKG & ateş kontrolü; gerekirse RVOT ablasyonu!).',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler & Kardiyak Arrest Acil Protokolünü Aç',
  },
  specialFocusBlocks: [
    {
      id: 'brugada-vs-lqts-mirror-comparison',
      title: 'Altın Karşılaştırma Tablosu: Brugada (ORPHA:130) vs Uzun QT (ORPHA:768) — Tam Ayna Görüntüsü!',
      badge: 'Sınav & Klinik Özeti',
      tone: 'indigo',
      items: [
        'İdame Anestezisi: **Brugada = Sevofluran** (uzun Propofol TIVA’dan kaçın!) ↔ **Uzun QT = Propofol TIVA** (volatiller QTc uzatır!).',
        'Otonomik Tetikleyici: **Brugada = Bradikardi / Vagal Tonus + Ateş** (Efedrin/İzoproterenol koruyucu!) ↔ **Uzun QT = Sempatik Stres / Katekolaminler** (β-bloker koruyucu, Adrenalin/Efedrin yasak!).',
        'Kriz 1. Basamak İlacı: **Brugada Fırtınası = IV İzoproterenol (+ Kinidin)** ↔ **Uzun QT Torsades = IV Magnezyum Sülfat (2 g) + Overdrive Pacing**!',
        'Ortak Güvenli Dost: Her iki kanalopatide de **Roküronyum + Sugammadeks** (Neostigmin + Atropin yerine!) tartışmasız en güvenli NMB yönetimidir!',
      ],
    },
  ],
  quickChecklist: [
    'Tüm ilaçlar BrugadaDrugs.org ve OrphanAnesthesia (ORPHA:130) listesine göre doğrulandı; Bupivakain, Ropivakain, Sınıf IA/IC Na⁺ blokerleri, uzamış Propofol TIVA ve Neostigmin dışlandı.',
    'Sıkı normotermi (36,0–37,0 °C) ve kor ısı monitörizasyonu sağlandı; > 37,5 °C ateşi anında düşürmek için IV Parasetamol ve soğutma hazırlandı.',
    'Genel anestezide Sevofluran idame + Roküronyum / Sugammadeks tercih edildi; bradikardi/vagal refleks, hiperkalemi ve hiperkalsemiden kaçınıldı.',
    'V1–V2 ST monitörizasyonu, indüksiyon öncesi defibrilatör pedleri (ICD koter planıyla!) ve hazır IV İzoproterenol (0,15–3 mcg/dk) sağlandı.',
    'Günübirlik taburculuk yapılmadı; ICD ayarları geri yüklendi ve post-op en az 24–36 saat sürekli EKG takibi planlandı.',
  ],
  contextualLinks: [
    { label: 'Malign Aritmiler & VF Acil Protokolü', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Lokal Anestezik Sistemik Toksisitesi (LAST — Bupivakain Riski)', href: '#arac=emergencies&sub=last', badge: 'Acil' },
    { label: 'Uzun QT Sendromu (ORPHA:768 — Ayna Görüntüsü Kanalopati!)', href: '#arac=comorbidities&sub=long-qt-syndrome', badge: 'Öksüz' },
    { label: 'Ventriküler Fibrilasyon (Akut VF Defibrilasyon)', href: '#arac=comorbidities&sub=ventricular-fibrillation', badge: 'Komorbidite' },
    { label: 'Sağ Dal Bloğu (V1–V2 Brugada Ayırıcı Tanısı)', href: '#arac=comorbidities&sub=right-bundle-branch-block', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'orphan',
      citation:
        'OrphanAnesthesia (DGAI). Anaesthesia recommendations for Brugada syndrome (ORPHA:130 · ICD-10: I47.2). www.orphananesthesia.eu.',
      note: 'Sevofluran tercihi, Bupivakain/Ropivakain ve uzamış Propofol kısıtlaması, düşük doz Lidokain/periferik blok, IV İzoproterenol (0,15 mcg/dk) ve post-op 24–36 sa sürekli EKG takibi.',
    },
    {
      type: 'guideline',
      citation:
        'Zeppenfeld K, Tfelt-Hansen J, de Riva M, et al. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. Eur Heart J. 2022;43(40):3997–4126.',
      note: 'Tip 1 Brugada tanı kriterleri, ateşin agresif tedavisi (Sınıf I), elektriksel fırtınada IV İzoproterenol (Sınıf I) ve Kinidin/ICD/ablasyon yönetimi.',
    },
    {
      type: 'guideline',
      citation:
        'Postema PG, Wolpert C, Amin AS, et al. Drugs and Brugada syndrome patients: review of the literature, recommendations, and an up-to-date website (www.brugadadrugs.org). Heart Rhythm. 2009;6(9):1335–1341.',
      note: 'Brugada sendromunda kaçınılması gereken anestezikler, lokal anestezikler ve antiaritmiklerin güncel referans veritabanı.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease. 8th ed. Philadelphia: Elsevier; 2022. Chapter 4: Abnormalities of Cardiac Conduction and Cardiac Rhythm.',
      note: 'Brugada sendromu patofizyolojisi, otonomik tetikleyiciler ve perioperatif ICD/monitörizasyon ilkeleri.',
    },
  ],
};
