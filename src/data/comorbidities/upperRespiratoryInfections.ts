import { ComorbidityDefinition } from '../../types/comorbidities';

export const upperRespiratoryInfections: ComorbidityDefinition = {
  id: 'upper-respiratory-infections',
  name: 'Üst Solunum Yolu Enfeksiyonları (ÜSYE / URI)',
  englishName:
    'Upper Respiratory Tract Infections (URI / URTI) — Pediatric & Adult PRAE Risk (COLDS Score), Surgical Timing & Laryngospasm/Bronchospasm Management',
  shortCode: 'ÜSYE / URI',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['ozel_populasyon'],
  aliases: [
    'Üst Solunum Yolu Enfeksiyonu',
    'Üst Solunum Yolu Enfeksiyonları',
    'ÜSYE',
    'URI',
    'URTI',
    'Upper Respiratory Infection',
    'Upper Respiratory Tract Infection',
    'Nezle',
    'Soğuk Algınlığı',
    'Rinore',
    'COLDS',
    'COLDS Skoru',
    'PRAE',
    'Laringospazm',
    'Bronkospazm',
    'Pediatrik ÜSYE',
    'COVID-19',
    'SARS-CoV-2',
    'İnfluenza',
    'RSV',
  ],
  tags: [
    { label: 'Laringospazm & Bronkospazm Riski 2–7× ↑ (İlk ≤ 2 Hafta En Yüksek!)', tone: 'rose' },
    { label: 'COLDS Skoru (5–25) · Hafif Berrak Rinore ≠ Rutin İptal!', tone: 'amber' },
    { label: 'ETT Yerine LMA/Maske · IV Propofol > Sevofluran · Desfluran ❌', tone: 'indigo' },
    { label: 'Ağır ÜSYE: 2–4 Hf · Alt Solunum/RSV/Pnömoni: 4–6 Hf · COVID: ≥ 2–7 Hf', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · von Ungern-Sternberg (Lancet 2010/2013) · Ramgolam RCT (Anesthesiology 2018) · COLDS (Lee 2018) · Tait & Malviya (2005) · ASA/APSF COVID 2023 · Stoelting’s 8. Baskı',
  summary:
    'Üst Solunum Yolu Enfeksiyonları (**ÜSYE / URI** — çoğunlukla rinovirüs, RSV, influenza, parainfluenza, adenovirüs ve SARS-CoV-2), özellikle pediatrik anestezide **erteleme/iptal kararının en sık ve en tartışmalı nedenidir** (küçük çocuklar yılda ortalama 6–8 kez ÜSYE geçirir!). Viral epitel hasarı, açıkta kalan vagal irritan reseptörler ve **M₂ muskarinik reseptör disfonksiyonu** nedeniyle havayolu aşırı duyarlılığı enfeksiyon başlangıcından sonra **2–6 hafta** sürer ve **Perioperatif Solunumsal Advers Olayları (PRAE: laringospazm, bronkospazm, öksürük, nefes tutma, desatürasyon, post-op stridor)** **2–7 kat** artırır. Güncel kanıt (von Ungern-Sternberg, Lancet 2010; COLDS skoru): (1) **Ateşsiz, berrak burun akıntılı, akciğerleri temiz, genel durumu iyi** çocuk/erişkinde non-havayolu elektif cerrahiler **rutin iptal edilmez** — **LMA/maske, IV Propofol (veya TIVA), pre-op inhale Salbutamol** ile güvenle yönetilebilir; (2) **Ateş (> 38–38,5 °C), pürülan akıntı, yaş/prodüktif öksürük, wheezing/ral (alt solunum tutulumu!), letarji/toksik görünüm veya < 1 yaş ağır ÜSYE** varlığında elektif cerrahi **2–4 hafta** (alt solunum yolu enfeksiyonu/RSV/pnömoni varsa **4–6 hafta**) ertelenir!',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — NE ZAMAN ERTELE & NEYİ ASLA YAPMA',
    message:
      '1) ATEŞ (> 38–38,5 °C), PÜRÜLAN/YOĞUN SEKRESYON, YAŞ/PRODÜKTİF ÖKSÜRÜK, WHEEZİNG/RAL (ALT SOLUNUM YOLU TUTULUMU!), LETARJİ/TOKSİK GÖRÜNÜM VEYA < 1 YAŞ / PREMATÜRE AKTİF ÜSYE VARSA ELEKTİF CERRAHİYİ MUTLAKA ERTELE (2–4 HAFTA; ALT SOLUNUM/PNÖMONİDE 4–6 HAFTA)! 2) DESFLURAN (VE İZOFLURAN) KESİNLİKLE KAÇINILMALI — HAVAYOLU İRRİTASYONU İLE ŞİDDETLİ LARİNGOSPAZM VE BRONKOSPAZM TETİKLER! 3) GEREKSİZ ENDOTRAKEAL ENTÜBASYONDAN (ETT) KAÇIN: ETT, LMA/YÜZ MASKESİNE GÖRE PRAE RİSKİNİ 2–10 KAT ARTIRIR! 4) HAFİF ANESTEZİ DÜZLEMİNDE (EVRE II) ASLA HAVAYOLU MANİPÜLASYONU VEYA ASPİRASYON YAPMA — ANİ REFRAKTER LARİNGOSPAZM GELİŞİR!',
  },
  cockpitHighlights: [
    {
      label: 'Erteleme Penceresi',
      value: 'Ağır ÜSYE: 2–4 Hf · ASYE: 4–6 Hf',
      detail: 'En yüksek PRAE riski ilk ≤ 2 haftadadır (Lancet 2010)! Hafif ateşsiz berrak rinore tek başına iptal nedeni değildir.',
      tone: 'amber',
    },
    {
      label: 'Havayolu Hiyerarşisi',
      value: 'Maske > LMA (SAD) >> ETT',
      detail: 'Endotrakeal tüp PRAE riskini 2–10× artırır! Mümkünse rejyonal, yüz maskesi veya 2. nesil LMA seç.',
      tone: 'rose',
    },
    {
      label: 'İndüksiyon & İdame',
      value: 'IV Propofol > Sevofluran · Desfluran ❌',
      detail: 'Ramgolam 2018 RKÇ: IV Propofol indüksiyonu PRAE’yi %43 → %26 düşürür! Pre-op Salbutamol bronkospazmı azaltır.',
      tone: 'indigo',
    },
    {
      label: 'Risk Skoru & Viral Güncelleme',
      value: 'COLDS (5–25) · COVID ≥ 2–7 Hf',
      detail: 'COLDS ≥ 12–15 yüksek PRAE riski! SARS-CoV-2’de ilk 2 hf elektif ❌; 2–7 hf bireysel risk analizi (ASA/APSF 2023).',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'M₂ Muskarinik Reseptör Disfonksiyonu & Vagal Refleks Patlaması: Solunum virüsleri (özellikle parainfluenza, RSV, rinovirüs, influenza) nöraminidaz enzimleriyle bronşiyal vagal sinir uçlarındaki inhibitör **M₂ muskarinik otoreseptörleri** bozar. Negatif geri bildirim kalkınca asetilkolin salınımı frenlenemez → düz kas M₃ reseptörleri aşırı uyarılır → **şiddetli bronkospazm ve laringospazm** gelişir!',
    'Epitel Soyulması & Nöropeptid Duyarlılığı: Viral enfeksiyon solunum epitelini soyarak subepitelyal **hızlı adapte olan vagal irritan reseptörleri (C-lifleri)** mekanik (ETT, aspirasyon) ve kimyasal (Desfluran, sekresyon) uyaranlara çıplak bırakır; ayrıca nötral endopeptidaz (NEP) aktivitesi düşerek **P maddesi (Substance P)** birikir → bronkokonstriksiyon, mukozal ödem ve hipersekresyon **2–6 hafta** sürer!',
    'Küçük Havayolu Kapanması & Hızlı Desatürasyon: Artmış mukus sekresyonu, bozulmuş mukosiliyer klirens, azalmış FRC ve artmış kapanma kapasitesi (özellikle bebek ve küçük çocuklarda!) indüksiyon ve derlenmede **atelekazi, V/Q uyumsuzluğu ve çok hızlı SpO₂ düşüşüne** yol açar.',
    'Laringospazm → Negatif Basınçlı Akciğer Ödemi (NPPE) & Hipoksik Arrest: Kapalı glottise karşı yapılan güçlü inspiratuar çaba (özellikle sağlıklı genç erişkin/çocukta) derin negatif intratorasik basınç yaratıp **post-obstrüktif pulmoner ödem (NPPE)**, bradikardi ve hipoksik kardiyak arreste ilerleyebilir!',
  ],
  severityClassification: {
    title: 'ÜSYE Klinik Şiddeti & Perioperatif Karar Matrisi (Tait & Malviya · von Ungern-Sternberg · COLDS)',
    rows: [
      {
        stage: 'Hafif / Komplike Olmayan ÜSYE (COLDS < 10–12)',
        criteria: 'Ateşsiz (< 38 °C), yalnızca hafif berrak/seröz burun akıntısı veya hafif tıkanıklık, aktif/oyuncu genel durum, akciğer oskültasyonu tamamen temiz, kronik akciğer hastalığı yok',
        anestheticImplication:
          '**Genellikle ERTELEME GEREKMEZ** (özellikle kısa, havayolu dışı, yüz maskesi/LMA ile yapılacak cerrahilerde). **IV Propofol**, **LMA/maske**, nemlendirilmiş gaz, yeterli anestezi derinliği ve laringospazm hazırlığı ile güvenle ilerlenir.',
      },
      {
        stage: 'Orta Şiddetli / Yakın Geçirilmiş ÜSYE (≤ 2 Hafta · COLDS 12–15)',
        criteria: 'Son 14 gün içinde başlangıç, hafif kuru öksürük veya eşlik eden **astım / pasif sigara / OSA / prematürite** veya **ETT / KBB (adenotonsillektomi)** gereksinimi',
        anestheticImplication:
          '**Bireyselleştirilmiş karar (Yüksek PRAE riski — %25–40)!** Aciliyeti olmayan elektif ETT/KBB vakasında **2–4 hafta erteleme** tercih edilir. İlerlenecekse: **deneyimli anestezist**, **pre-op Salbutamol**, **IV Propofol indüksiyonu (TIVA)**, mümkünse LMA ve uzatılmış PACU gözlemi!',
      },
      {
        stage: 'Ağır ÜSYE / Alt Solunum Yolu Tutulumu (ASYE) veya < 1 Yaş Aktif ÜSYE (COLDS > 15)',
        criteria: 'Ateş > 38–38,5 °C, pürülan/yeşil koyu sekresyon, yaş/prodüktif öksürük, wheezing/ral/ronküs, takipne/retraksiyon, letarji/toksik görünüm veya RSV/bronşiyolit/pnömoni',
        anestheticImplication:
          '**TÜM ELEKTİF CERRAHİLERİ KESİNLİKLE ERTELE!** Ağır ÜSYE için **2–4 hafta**, alt solunum yolu enfeksiyonu (bronşiyolit/pnömoni/RSV) için **4–6 hafta** bekle! Yalnızca hayati acilde tam bronkodilatör + IV Propofol + derin ETT + YBÜ hazırlığıyla alınır.',
      },
      {
        stage: 'Erişkin / Çocuk SARS-CoV-2 (COVID-19) & İnfluenza',
        criteria: 'PCR/antijen pozitif akut viral enfeksiyon (bulaşıcılık + sistemik inflamasyon + hiperkoagülabilite/pulmoner komplikasyon riski)',
        anestheticImplication:
          '**ASA/APSF 2023:** İlk **2 hafta** elektif cerrahi KESİNLİKLE ertelenir. **2–7 hafta** arasında yalnızca aşılı, semptomsuz, düşük riskli hasta + düşük riskli cerrahide bireysel karar; semptomu süren, pnömoni geçiren veya yüksek riskli hastada **≥ 7 hafta** ertele!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '“Hafif Berrak Rinore”yi Gereksiz İptal Etme — “Ateş + Yaş Öksürük + Wheezing”i Asla Ameliyata Alma!',
      content:
        'Okul öncesi çocuklar yılda 6–8 kez ÜSYE geçirdiğinden her hafif burun akıntısını iptal etmek aile ve çocuk için gereksiz yük oluşturur. **Tait & Malviya / COLDS kuralı:** Ateşsiz, berrak akıntılı, akciğerleri temiz, non-havayolu cerrahisinde (LMA/maske) güvenle ilerle; buna karşılık **ateş > 38–38,5 °C, pürülan sekresyon, yaş öksürük, wheezing/ral, letarji veya < 1 yaş aktif ÜSYE** varsa elektif vakayı **2–4 hafta** (ASYE varsa **4–6 hafta**) ertele!',
    },
    {
      number: 2,
      title: 'Mümkünse Rejyonal / Yüz Maskesi / LMA Seç — Gereksiz Endotrakeal Tüpten (ETT) Kaçın!',
      content:
        'von Ungern-Sternberg (Lancet 2010): ÜSYE’li çocukta **ETT kullanımı**, yüz maskesi veya LMA’ya kıyasla laringospazm, bronkospazm ve desatürasyon riskini **2–10 kat** artırır! Cerrahi izin veriyorsa **rejyonal/kaudal + sedasyon**, **yüz maskesi** veya **LMA (SAD)** tercih et; ETT zorunluysa **kaflı tüpü** nazikçe, derin anestezi düzleminde ve tek seferde yerleştir.',
    },
    {
      number: 3,
      title: 'Yüksek Riskli ÜSYE’de İndüksiyon & İdame İçin IV Propofol (TIVA) Seç — Desfluran’dan Kesinlikle Kaçın!',
      content:
        '**Ramgolam RKÇ (Anesthesiology 2018):** ≥ 2 PRAE risk faktörlü çocuklarda **IV Propofol indüksiyonu**, inhalasyonel Sevoflurana göre toplam PRAE’yi **%43’ten %26’ya**, indüksiyon PRAE’sini **%32’den %11’e** düşürmüştür! Propofol laringeal refleksleri Sevoflurandan çok daha güçlü baskılar. **Desfluran** (ve İzofluran) keskin havayolu iritanı olduğundan ÜSYE’de **kesinlikle kaçınılmalıdır**!',
    },
    {
      number: 4,
      title: 'Preoperatif İnhale Salbutamol (Albuterol) + İntraoperatif IV Lidokain / Deksametazon Korumasını Kullan!',
      content:
        'von Ungern-Sternberg (Lancet 2013/2019): Yakın ÜSYE veya reaktif havayolu öyküsü olan (özellikle ETT/tonsillektomi planlanan) çocuklarda indüksiyondan 15–30 dk önce **inhale Salbutamol** (2,5 mg nebül veya 2–4 puf spacer ile) bronkospazm ve PRAE’yi anlamlı azaltır. **IV Lidokain (1,5 mg/kg)** ve **Deksametazon (0,15–0,5 mg/kg; erişkin 8 mg)** havayolu ödemi ve refleks öksürüğü köreltir.',
    },
    {
      number: 5,
      title: 'Asla Hafif Anestezi Düzleminde (Evre II) Havayoluna Dokunma — Sekresyonu Yalnızca Derin Düzlemde Aspire Et!',
      content:
        'ÜSYE’de laringospazmın #1 tetikleyicisi **hafif anestezi düzleminde** yapılan orofaringeal aspirasyon, laringoskopi, LMA/ETT çıkarımı veya cerrahi ağrıdır! Aspirasyon ve tüp/LMA manipülasyonu yalnızca **derin anestezi düzleminde** yapılır; ekstübasyonda “no-touch” (hiç dokunmadan tam uyanmayı bekleme) tekniği veya deneyimli ellerde derin LMA çıkarımı uygulanır.',
    },
    {
      number: 6,
      title: 'Süksinilkolin + Propofol + Atropin’i Her An El Altında Hazır Tut (Laringospazm Kurtarma Seti)!',
      content:
        'ÜSYE hastasını ameliyata alıyorsan odada mutlaka hazır olmalı: **Propofol** (0,5–1 mg/kg IV — laringospazmı hızla açar), **Süksinilkolin** (0,1–0,5 mg/kg IV veya damar yolu yoksa **3–4 mg/kg IM**!), pediatride **Atropin (0,02 mg/kg)**, **Salbutamol MDI/adaptör**, **Adrenalin** ve nemlendirilmiş sıcak gaz akımı!',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Desfluran (ve İzofluran)',
        detail:
          'Yüksek havayolu pungency (yakıcılık) nedeniyle epitel hasarlı ÜSYE havayolunda anında şiddetli öksürük, nefes tutma, **laringospazm ve bronkospazm** tetikler!',
        alternative: 'IV Propofol (TIVA — 1. tercih!) veya Sevofluran',
      },
      {
        agent: 'Histamin Salgılatan Ajanlar (Atraküryum, Mivaküryum, Morfin Hızlı Bolusu)',
        detail:
          'M₂ disfonksiyonu olan aşırı reaktif bronşiyal ağaçta histamin salınımı şiddetli bronkospazmı kolayca tetikler.',
        alternative: 'Roküronyum (veya Sisatraküryum) · Fentanil / Remifentanil',
      },
      {
        agent: 'Hafif Anestezi Düzleminde (Evre II) Orofaringeal Aspirasyon / LMA-ETT Manipülasyonu',
        detail:
          'Açıkta kalan laringeal irritan reseptörleri uyararak refrakter tam laringospazm, negatif basınçlı akciğer ödemi (NPPE) ve hipoksik bradikardiye yol açar.',
        alternative: 'Yalnızca derin anestezi düzleminde nazik aspirasyon; derlenmede “no-touch” tekniği',
      },
      {
        agent: 'Ağır ÜSYE / Astımlı Hastada Non-Selektif β-Blokerler & Rutin Antikolinerjik Kurutma Tuzağı',
        detail:
          'Non-selektif β-blokerler (Propranolol) bronkospazmı ağırlaştırır. Rutin Atropin/Glikopirolat kurutması bazı hastalarda sekresyonu koyulaştırıp mukus tıkacı yapabilir (yalnızca aşırı hipersalivasyonda seçilmiş olguda düşünülür!).',
        alternative: 'Bronkodilatasyon için inhale Salbutamol + nemlendirilmiş ılık solunum gazı + yeterli IV hidrasyon',
      },
    ],
    caution: [
      {
        agent: 'İnhalasyonel Sevofluran İndüksiyonu (vs IV Propofol)',
        detail:
          'Sevofluran iritan olmayan en iyi volatil ajandır ve IV erişim sağlanamayan küçük çocukta standarttır; ancak yüksek PRAE riskli çocuklarda **IV Propofol indüksiyonuna** kıyasla indüksiyon PRAE’si daha yüksektir (Ramgolam 2018: %32 vs %11). Damar yolu topikal EMLA ile mümkünse IV Propofol tercih edilir!',
      },
      {
        agent: 'Neostigmin (Antikolinesteraz) ile NMB Geri Dönüşü',
        detail:
          'Muskarinik etkiyle bronkosekresyonu ve bronkospazmı artırabilir (Glikopirolat/Atropin eşliğinde verilse bile!). ÜSYE + reaktif havayolunda roküronyum için **Sugammadeks** çok daha temiz bir derlenme sağlar.',
      },
      {
        agent: 'Topikal Lidokain Sprey (Pediatride Dikkat!)',
        detail:
          'Erişkinde tüp toleransını artırır ancak küçük çocuklarda topikal lidokain spreyin kendisi mekanik irritasyonla laringospazmı tetikleyebilir ve yutma/aspirasyon refleksini uzatabilir → çocukta **IV Lidokain (1,5 mg/kg)** daha güvenlidir!',
      },
    ],
    preferred: [
      {
        agent: 'IV Propofol (İndüksiyon & TIVA İdame — Ramgolam 2018 1. Tercih!)',
        detail:
          'Laringeal ve bronşiyal refleksleri en güçlü baskılayan ajandır; ÜSYE’li yüksek riskli çocuklarda laringospazm, öksürük ve desatürasyonu Sevoflurana göre belirgin azaltır.',
      },
      {
        agent: 'Preoperatif İnhale Salbutamol (Albuterol — von Ungern-Sternberg RCT)',
        detail:
          'İndüksiyondan 15–30 dk önce nebül (2,5 mg) veya spacer MDI (2–4 puf) verilmesi ÜSYE’li çocuklarda bronkospazm ve toplam PRAE insidansını anlamlı düşürür.',
      },
      {
        agent: 'IV Lidokain (1,5 mg/kg) · Deksametazon (0,15–0,5 mg/kg; erişkin 8 mg) · Deksmedetomidin',
        detail:
          'Entübasyon/ekstübasyon öksürük refleksini, havayolu ödemini ve post-op stridoru azaltır; Deksmedetomidin (0,5 mcg/kg) sakin, öksürüksüz derlenme sağlar.',
      },
      {
        agent: 'Ketamin (Seçilmiş Ağır Bronkospazm / Acil Vakada)',
        detail:
          'Güçlü bronkodilatör etkilidir (ancak sekresyonu artırabileceğinden eşlik eden düşük doz Glikopirolat/Atropin düşünülebilir!).',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'İnhale Bronkodilatörler (SABA/LABA) & İnhale Kortikosteroidler (Astım Eşlik Ediyorsa)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNTİSİZ DEVAM + PRE-OP SALBUTAMOL',
        timing: 'Sabah dozları eksiksiz alınır; indüksiyondan 15–30 dk önce proflaktik Salbutamol eklenir.',
        rationale:
          'ÜSYE + astım kombinasyonu en yüksek bronkospazm riskini taşır (COLDS L=5 puan!).',
      },
      {
        drugClass: 'Nazal Dekonjestanlar (Oksimetazolin / Ksilometazolin — Kısa Süreli)',
        action: 'individualize',
        actionLabel: 'AŞIRI KULLANIMDA SİSTEMİK VAZOKONSTRİKSİYONA DİKKAT',
        timing: 'Kısa süreli burun açıklığı için tolere edilir; ancak bebeklerde/çocuklarda fazla topikal oksimetazolin **şiddetli hipertansiyon ve refleks bradikardi** yapabilir!',
        rationale:
          'Topikal α-agonist emilimi özellikle pediatride beklenmedik hipertansif kriz yaratabilir.',
      },
      {
        drugClass: 'Antihistaminikler / Öksürük Şurupları (OTC Soğuk Algınlığı İlaçları)',
        action: 'hold',
        actionLabel: 'AMELİYAT SABAHI VERME (SEDASYON / ANTİKOLİNERJİK)',
        timing: 'Birinci kuşak antihistaminik ve dekstrometorfan/kodein içeren şuruplar ameliyat günü kesilir.',
        rationale:
          'Postoperatif sedasyonu uzatır, sekresyonu koyulaştırır ve pediatride solunum depresyonu riski taşır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Hafif, Komplike Olmayan ÜSYE: Ateşsiz (< 38 °C), Berrak Burun Akıntısı, Akciğerler Temiz, Aktif/Genel Durumu İyi · Kısa / Havayolu Dışı Cerrahi (Maske veya LMA)',
      decision: 'proceed',
      decisionLabel: 'ELEKTİF CERRAHİ GENELLİKLE YAPILABİLİR (RİSK AZALTMA İLE)',
      detail:
        'Aile/hasta artmış hafif PRAE riski konusunda bilgilendirilir; IV Propofol, LMA/maske, nemlendirilmiş gaz ve deneyimli ekip ile ilerlenir (COLDS < 10–12).',
    },
    {
      condition: 'Aktif Ağır ÜSYE: Ateş > 38–38,5 °C, Pürülan/Yoğun Sekresyon, Yaş/Prodüktif Öksürük, Letarji/Toksik Görünüm veya < 1 Yaş / Prematüre Aktif ÜSYE',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ 2–4 HAFTA ERTELE!',
      detail:
        'Son 2 haftadaki aktif/ağır ÜSYE’de laringospazm, bronkospazm ve desatürasyon riski dramatik yüksektir; semptomların düzelmesinden itibaren **2–4 hafta** beklenir.',
    },
    {
      condition: 'Alt Solunum Yolu Enfeksiyonu (ASYE: Wheezing, Ral/Ronküs, Bronşiyolit, RSV, Pnömoni) veya Majör Havayolu / Torasik / Kardiyak Cerrahi + Aktif ÜSYE',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ 4–6 HAFTA ERTELE!',
      detail:
        'Alt solunum yolu tutulumu ve RSV/pnömoni sonrası havayolu hiperreaktivitesi ve şant **4–6 hafta** sürer; majör torasik/kardiyak/KBB cerrahisi ciddi hipoksemi ve YBÜ riski taşır.',
    },
    {
      condition: 'Doğrulanmış SARS-CoV-2 (COVID-19) Enfeksiyonu (ASA / APSF 2023 Ortak Bildirisi)',
      decision: 'individualize',
      decisionLabel: '0–2 HAFTA ERTELE ❌ · 2–7 HAFTA BİREYSEL · ≥ 7 HAFTA AĞIR/SEMPTOMATİK!',
      detail:
        'İlk **14 günde** tüm elektif cerrahiler ertelenir (bulaşıcılık + mortalite/PPC). **2–7 hafta** arası yalnızca aşılı, asemptomatik, düşük riskli hasta/cerrahide risk-yarar analiziyle düşünülebilir; semptomu süren veya orta-ağır/pnömoni geçiren hastada **≥ 7 hafta** beklenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Semptomları nesnel ayır: **Başlangıç tarihi** (< 2 hafta vs 2–4 hafta vs > 4 hafta — *en kritik öngörücü!*), **ateş** (> 38 °C?), **sekresyon karakteri** (berrak/seröz vs sarı-yeşil pürülan), **öksürük** (yok vs kuru vs yaş/prodüktif), **genel durum** (oyuncu/aktif vs letarjik/iştahsız).',
        'Ailede/hastada **ek PRAE risk faktörlerini** sorgula: Astım/ekzema/atopi, ev içi **pasif sigara maruziyeti**, prematürite/BPD, OSA/horlama ve **< 1 yaş** olma.',
        'Tam akciğer oskültasyonu yap (wheezing, ronküs, ral, uzamış ekspiryum = **alt solunum yolu tutulumu → ertele!**) ve oda havası **SpO₂**’yi kaydet.',
      ],
      diagnosticsAndLabs: [
        'Komplike olmayan hafif ÜSYE’de rutin akciğer grafisi, kan testi veya viral PCR **GEREKMEZ** (klinik muayene esastır!).',
        'Alt solunum yolu tutulumu şüphesi (ateş, taşipne, ral/wheezing, SpO₂ < %95) veya acil cerrahi gereksinimi varsa **PA akciğer grafisi**, viral panel (COVID-19/İnfluenza/RSV — izolasyon önlemi!) ve gerekirse AKG değerlendirilir.',
      ],
      optimizationAndConsults: [
        'İlerleme kararı verilirse: İndüksiyondan **15–30 dk önce inhale Salbutamol** (pediatri: 2,5 mg nebül veya 2–4 puf spacer; erişkin: 2,5–5 mg nebül) uygula; çocukta mümkünse **topikal lokal anestezik krem (EMLA)** ile damar yolunu açıp **IV Propofol indüksiyonuna** hazırlan!',
        'Aileye/hastaya hafif ÜSYE ile ilerlenmesinin artmış laringospazm/bronkospazm/post-op O₂ ihtiyacı riski taşıdığı açıkça anlatılıp onam alınır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '**1. Tercih (Uygun Cerrahide):** Rejyonal / lokal anestezi (erişkin) veya pediatride **kaudal / periferik blok + derin sedasyonsuz hafif anestezi**.',
        '**Genel Anestezi Gerekiyorsa:** **IV Propofol indüksiyonu + Propofol TIVA** (veya Sevofluran) — **Desfluran & İzofluran KESİNLİKLE YASAK!** Havayolu hiyerarşisi: **Yüz Maskesi > LMA (SAD) >> Endotrakeal Tüp (ETT)**.',
      ],
      airwayManagement: [
        'Havayolu cihazını yerleştirmeden önce **yeterli anestezi derinliği** (ve ETT yapılacaksa tam kas gevşemesi veya yüksek doz Propofol + Remifentanil/Lidokain!) sağla — hafif düzlemde laringoskopi anında laringospazm yapar!',
        'ETT zorunluysa: Çocukta **kaflı ETT** (tüp değişimi ve hava kaçağı/aspirasyon riskini azaltır; kaf basıncı < 20 cmH₂O!), tek ve atravmatik deneme, **%100 nemlendirilmiş ısıtılmış solunum gazı (HMEF)** ve **sekresyon aspirasyonunu yalnızca derin düzlemde** yap!',
      ],
      inductionAndMaintenance: [
        'İndüksiyon: **IV Propofol** (çocukta 3–4 mg/kg; erişkinde 1,5–2,5 mg/kg) + **Fentanil (1–2 mcg/kg)** + **IV Lidokain (1,5 mg/kg)** + **Deksametazon (çocuk 0,15–0,5 mg/kg; erişkin 8 mg)**.',
        'İdame: **Propofol TIVA** (veya Sevofluran — bronkodilatör!) + kısa etkili opioid + yeterli IV hidrasyon (kuru mukozayı ve koyu sekresyonu önler!).',
      ],
      emergenceAndExtubation: [
        '**LMA (SAD) Çıkarımı:** ÜSYE’li çocuklarda LMA’nın **derin düzlemde** çıkarılması öksürük ve laringospazmı azaltır (ancak havayolu açıklığı ve tam uyanıklık PACU’da 1:1 izlenmelidir!); erişkinde veya aspirasyon/OSA riskinde tam uyanık çıkarılır.',
        '**ETT Ekstübasyonu:** Hafif (Evre II) düzlemde ASLA ekstübe etme! Çocuk/erişkinde aspirasyonu derin düzlemde yap, kas gevşemesini **Sugammadeks (`TOFR ≥ 0,95`)** ile eksiksiz geri çevir, öksürüğü baskılamak için **IV Lidokain (1–1,5 mg/kg)** veya düşük doz **Deksmedetomidin / Remifentanil** düşün ve **“no-touch” tekniğiyle tam uyanık** (veya yalnızca deneyimli pediatrik anestezistçe seçilmiş vakada tam derin) ekstübe et!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'ÜSYE hastaları PACU’da **standarttan daha uzun süre** (en az 45–60+ dk oda havasında stabil SpO₂ ve stridorsuz/öksürüksüz solunum) izlenir; **post-op geç desatürasyon, laringospazm, stridor (krup benzeri ödem) ve bronkospazm** açısından 1:1 hemşire takibi yapılır.',
        'Post-ekstübasyon **inspiratuar stridor** gelişirse: Başı yükselt, nemli O₂ ver, **IV Deksametazon** (henüz verilmediyse) + **nebülize Adrenalin** (rasemik veya L-Adrenalin 0,5 mg/kg, maks 5 mg; 3–4 saat rebound stridor takibi zorunlu!) uygula.',
      ],
      analgesiaStrategy: [
        'Multimodal non-sedatif analjezi (Parasetamol + NSAİİ + rejyonal/kaudal blok) — ağrı ve ajitasyon/ağlama laringeal ödemi ve öksürüğü şiddetlendirir; aşırı opioid ise solunum depresyonu ve sekresyon retansiyonu yapar.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Nebülize Adrenalin alan hastalar **rebound havayolu ödemi** nedeniyle en az **3–4 saat** gözlenmeden taburcu edilmez! Tekrarlayan desatürasyon, persistans stridor, NPPE veya yeni oksijen ihtiyacı gelişenler yatırılarak izlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'uri-colds-score-breakdown',
      title: 'COLDS Skoru — Pediatrik ÜSYE Perioperatif Risk Puanlaması (Lee et al., Paediatr Anaesth 2018)',
      badge: '5–25 Puan · Doğrulanmış',
      tone: 'amber',
      items: [
        '**C — Current Signs & Symptoms (Güncel Bulgular):** `1` = Semptom yok · `2` = Hafif (berrak rinore, hafif burun tıkanıklığı, hafif kuru öksürük) · `5` = Orta–Ağır (ateş, pürülan akıntı, yaş/prodüktif öksürük, wheezing, letarji).',
        '**O — Onset (Başlangıç Zamanı):** `1` = Yok veya > 4 hafta önce · `2` = 2–4 hafta önce · `5` = **< 2 hafta önce** (*en güçlü zaman öngörücüsü!*).',
        '**L — Lung Disease (Altta Yatan Akciğer Hastalığı):** `1` = Yok · `2` = Hafif astım / pasif sigara / hafif prematürite · `5` = Orta–ağır astım, BPD, Kistik Fibrozis, ağır OSA.',
        '**D — Device (Havayolu Cihazı):** `1` = Yüz maskesi / cihazsız · `2` = Supraglottik (LMA / SAD) · `5` = **Endotrakeal Tüp (ETT)**.',
        '**S — Surgery (Cerrahi Tipi):** `1` = Havayolu dışı · `2` = Minör KBB/havayolu (örn. miringotomi tüpü) · `5` = **Majör havayolu (adenotonsillektomi, bronkoskopi, yarık damak, torasik/kardiyak)**.',
        '**Yorumlama:** Toplam `5–25` puan — **< 10–12 puan** düşük risk (ilerlenebilir), **≥ 12–15 puan** belirgin artmış PRAE riski (erteleme veya üst düzey risk azaltma: IV Propofol + Salbutamol + LMA + deneyimli pediatrik anestezist!).',
      ],
    },
    {
      id: 'uri-viral-timing-and-covid',
      title: 'Viral Solunum Enfeksiyonlarına Göre Güncel Elektif Cerrahi Zamanlaması',
      badge: 'ASA/APSF 2023 · Lancet 2010',
      tone: 'sky',
      items: [
        '**Hafif Komplike Olmayan Rinovirüs / Soğuk Algınlığı:** Ateşsiz + berrak rinore + temiz akciğer + LMA/maske cerrahisi → **Erteleme şart değil**; ETT/majör KBB ise **2 hafta** bekleme riski belirgin düşürür.',
        '**Ağır ÜSYE (Ateşli / Pürülan / Yaş Öksürük):** Semptomlar düzeldikten sonra **2–4 hafta** ertele.',
        '**Alt Solunum Yolu Enfeksiyonu (RSV / Bronşiyolit / Pnömoni / İleri İnfluenza):** Havayolu hiperreaktivitesi ve gaz değişim bozukluğu uzun sürer → **4–6 hafta** ertele!',
        '**SARS-CoV-2 / COVID-19 (ASA & APSF 2023 Güncellemesi):** **0–2 hafta** = Tüm elektif cerrahiler ertelenir (`bulaşıcılık + mortalite/PPC`). **2–7 hafta** = Aşılı, asemptomatik, düşük riskli hasta + düşük riskli cerrahide bireysel risk-yarar analizi. **≥ 7 hafta** = Aşısız, orta-ağır/pnömoni geçiren, semptomu süren veya yüksek riskli hastalar!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Laringospazm & Şiddetli Perioperatif Bronkospazm (PRAE Krizi)',
    subtitle: 'İlk 60 Saniyede Havayolu & Oksijenasyonu Kurtarma Protokolü',
    triggers: [
      'Hafif anestezi düzleminde (Evre II) sekresyon, aspirasyon, laringoskopi, LMA/ETT çıkarımı veya cerrahi ağrı',
      'Desfluran / İzofluran irritasyonu veya viral M₂ disfonksiyonu zemininde ETT teması',
      'Post-ekstübasyon laringeal ödem (stridor) veya kan/mukus ile vokal kord uyarısı',
    ],
    recognition: [
      '**Laringospazm:** İnspiratuar tiz stridor (kısmi) → **tam sessizlik + paradoksal göğüs/karın sallanması (tahterevalli!) + rezervuar balonun hareket etmemesi + düz EtCO₂ çizgisi** → saniyeler içinde derin desatürasyon ve pediatride **hipoksik bradikardi!**',
      '**Bronkospazm:** Yüksek pik havayolu basıncı (`Ppeak ↑`, `Ppeak − Pplato > 10`), kapnografide **köpekbalığı yüzgeci (shark-fin)** yükselen plato, bilateral ekspiratuar **wheezing** (veya “sessiz akciğer”!) ve `SpO₂ ↓`.',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR · TETİKLEYİCİYİ DURDUR · %100 FiO₂ + CPAP: Cerrahi uyaranı/aspirasyonu anında durdur; sıkı yüz maskesiyle **%100 O₂ + sürekli pozitif basınç (CPAP 15–20 cmH₂O)**, güçlü **iki elli çene itme (jaw thrust)** ve **Larson manevrası** (kulak memesi arkasındaki mastoid–mandibula çentiğine iki taraflı derin içe-yukarı bası!) uygula!',
      '2. ANESTEZİYİ DERİNLEŞTİR (LARİNGOSPAZM 1. İLAÇ): Damar yolu varsa hemen **IV Propofol 0,5–1 mg/kg** bolus ver (hafif/orta laringospazmın >%75’ini 15–30 saniyede kırar!).',
      '3. REFRAKTER LARİNGOSPAZM / DESATÜRASYON (SpO₂ < %85–90 veya Bradikardi) → SÜKSİNİLKOLİN GECİKTİRME: **IV Süksinilkolin 0,1–0,5 mg/kg** (tam entübasyon gerekirse 1–1,5 mg/kg) + pediatride bradikardiye karşı **IV Atropin 0,02 mg/kg**! Damar yolu YOKSA anında **IM Süksinilkolin 3–4 mg/kg** (deltoid/vastus lateralis) yap ve glottis açılınca nazikçe ventile et (laringospazm sonrası **NPPE — pembe köpüklü balgam** açısından izle!).',
      '4. ŞİDDETLİ BRONKOSPAZM VARSA: **%100 O₂ + Sevofluran’ı artır** (Desfluran kapalı!), ETT devresinden **inhale Salbutamol (6–10 puf)**, dirençliyse **IV Adrenalin** (erişkin 10–50 mcg titre; çocuk 1–2 mcg/kg), **IV Magnezyum sülfat (40–50 mg/kg; erişkin 2 g / 15–20 dk)** ve **IV Hidrokortizon / Metilprednizolon** ver; uzun ekspirasyon (`I:E 1:3–1:4`) ile oto-PEEP’i önle!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=ppeak-elevation',
    portalEmergencyLabel: 'Yüksek Ppeak / Bronkospazm Acil Protokolünü Aç',
  },
  quickChecklist: [
    'ÜSYE başlangıç zamanı (< 2 hf vs > 2 hf), ateş (> 38 °C), sekresyon karakteri, yaş öksürük ve akciğer oskültasyonu (ASYE dışlaması!) + COLDS skoru değerlendirildi',
    'Ateş, pürülan akıntı, yaş öksürük, wheezing/ral, letarji veya < 1 yaş aktif ÜSYE varsa elektif vaka 2–4 hafta (ASYE’de 4–6 hf; COVID’de ≥ 2–7 hf) ertelendi',
    'İlerlenecek vakada pre-op inhale Salbutamol (15–30 dk önce) uygulandı ve havayolu için mümkünse Maske / LMA (ETT yerine) planlandı',
    'Yüksek PRAE riskinde IV Propofol indüksiyonu (TIVA) hazır; Desfluran ve histamin salgılatan ajanlar kesinlikle dışlandı',
    'Laringospazm kurtarma ilaçları (Propofol, IV/IM Süksinilkolin, Atropin, Adrenalin, Salbutamol MDI) ve nemlendirilmiş devre odada hazır',
    'Evre II manipülasyondan kaçınma, Sugammadeks (TOFR ≥ 0,95), “no-touch” ekstübasyon ve uzatılmış PACU (stridor/desatürasyon) izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Yüksek Ppeak & Bronkospazm Acil Protokolü',
      href: '#arac=emergencies&sub=ppeak-elevation',
      badge: 'Acil',
    },
    {
      label: 'Zor Havayolu & DAS 2025 Plan A–D',
      href: '#arac=infographics&sub=difficult-airway-das',
      badge: 'Havayolu',
    },
    {
      label: 'Propofol Protokolü (Laringeal Refleks Baskılama)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Lidokain Protokolü (Öksürük / Laringospazm Önlemi)',
      href: '#tedavi=lidocaine',
      badge: 'İlaç',
    },
    {
      label: 'Deksametazon Protokolü (Havayolu Ödemi / Stridor)',
      href: '#tedavi=dexamethasone',
      badge: 'İlaç',
    },
    {
      label: 'Magnezyum Sülfat Protokolü (Dirençli Bronkospazm)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
    {
      label: 'Obstrüktif Uyku Apnesi (Pediatrik Adenotonsillektomi)',
      href: '#arac=comorbidities&sub=obstructive-sleep-apnea',
      badge: 'Komorbidite',
    },
  ],
  references: [
    {
      citation:
        'von Ungern-Sternberg BS, Boda K, Chambers NA, et al. Risk assessment for respiratory complications in paediatric anaesthesia: a prospective cohort study. Lancet. 2010;376(9743):773-783.',
      type: 'trial',
      note: '9.297 çocukluk prospektif kohort: son ≤ 2 haftadaki ÜSYE, ETT kullanımı, pasif sigara, astım ve KBB cerrahisinin PRAE riskini katladığını kanıtlayan dönüm noktası çalışma.',
    },
    {
      citation:
        'Ramgolam A, Hall GL, Zhang G, Hegarty M, von Ungern-Sternberg BS. Inhalational versus Intravenous Induction of Anesthesia in Children with a High Risk of Perioperative Respiratory Adverse Events: A Randomized Controlled Trial. Anesthesiology. 2018;128(6):1065-1074.',
      type: 'trial',
      note: 'Yüksek PRAE riskli çocuklarda IV Propofol indüksiyonunun inhalasyonel Sevoflurana kıyasla toplam PRAE (%26 vs %43) ve indüksiyon PRAE’sini (%11 vs %32) anlamlı azalttığını gösteren RKÇ.',
    },
    {
      citation:
        'Lee LK, Bernardo MKL, Grogan TR, Elashoff DA, Ren WHP. Perioperative respiratory adverse event risk assessment in children with upper respiratory tract infection: Validation of the COLDS score. Paediatr Anaesth. 2018;28(11):1007-1014.',
      type: 'trial',
      note: 'Pediatrik ÜSYE’de 5 parametreli (C-O-L-D-S; 5–25 puan) risk skorunun prospektif doğrulaması.',
    },
    {
      citation:
        'Tait AR, Malviya S. Anesthesia for the child with an upper respiratory tract infection: still a dilemma? Anesth Analg. 2005;100(1):59-65 & Malviya S, Voepel-Lewis T, Siewert M, et al. Anesthesiology. 2003.',
      type: 'guideline',
      note: 'Hafif berrak rinore vs ateşli/pürülan/alt solunum tutulumlu ÜSYE karar algoritması ve havayolu (maske/LMA vs ETT) stratejisi.',
    },
    {
      citation:
        'American Society of Anesthesiologists (ASA) and Anesthesia Patient Safety Foundation (APSF). Joint Statement on Elective Surgery/Procedures and Anesthesia for Patients after COVID-19 Infection (Updated June 2023).',
      type: 'guideline',
      note: 'SARS-CoV-2 sonrası ilk 2 haftada elektif cerrahiden kaçınma, 2–7 hafta arası bireysel risk analizi ve semptomatik/ağır vakada ≥ 7 hafta bekleme önerisi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (9th Ed.) — Upper Respiratory Tract Infections & Perioperative Airway Hyperreactivity.',
      type: 'textbook',
      note: 'Viral M₂ reseptör disfonksiyonu, 2–6 hafta havayolu hiperreaktivitesi, laringospazm/NPPE yönetimi ve pediatrik/erişkin ÜSYE ilkeleri.',
    },
  ],
};
