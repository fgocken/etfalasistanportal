import { ComorbidityDefinition } from '../../types/comorbidities';

export const cushingSyndrome: ComorbidityDefinition = {
  id: 'cushing-syndrome',
  name: 'Cushing Sendromu & Hiperkortizolemi (Zor Hava Yolu · VTE/PE · ↓K⁺ Alkaloz · Osteoporoz · Steroid Miyopatisi & Post-Op Adrenal Kriz)',
  englishName: 'Cushing Syndrome & Endogenous / Exogenous Hypercortisolism',
  shortCode: 'Cushing Sendromu',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['kardiyovaskuler', 'solunum'],
  aliases: [
    'Cushing Syndrome',
    'Cushing Sendromu',
    'Cushing Hastalığı',
    'Cushing Disease',
    'Hiperkortizolemi',
    'Hypercortisolism',
    'Ektopik ACTH',
    'Adrenal Adenom',
    'Transsfenoidal',
    'Adrenalektomi',
    'Steroid Miyopatisi',
    'Osilodrostat',
    'Metirapon',
    'Ketokonazol',
    'Mifepriston',
  ],
  tags: [
    {
      label: 'Zor Hava Yolu & OUA (Aydede Yüz · Bufalo Hörgücü · Santral Obezite) → Rampa Pozisyonu · VL · Dolu Mide (GERD!)',
      tone: 'rose',
    },
    {
      label: '10–18 Kat Artmış VTE / PE Riski (FVIII / vWF / PAI-1 ↑!) → Mekanik + Farmakolojik Tromboprofilaksi ZORUNLU!',
      tone: 'amber',
    },
    {
      label: '↓K⁺ Metabolik Alkaloz (Ektopik ACTH!) · Dirençli HT & Hiperglisemi · Steroid Miyopatisi (Uzamış NMB → TOF ≥ 0,95!)',
      tone: 'indigo',
    },
    {
      label: 'Kağıt Deri / Osteoporoz Kırık Koruması · Adrenalektomi / Hipofiz Sonrası Akut Adrenal Yetmezlik (HPA Hidrokortizon!)',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Endocrine Society Cushing Guideline · Fleseriu Lancet Diabetes 2021 · Stoelting’s 8e',
  summary:
    'Kronik glukokortikoid fazlalığına bağlı Cushing sendromu (ekzojen/iyatrojenik steroid kullanımı [%90+], hipofizer ACTH adenomu [Cushing hastalığı], adrenal adenom/karsinom veya ektopik ACTH); aydede yüzü/bufalo hörgücü/santral obezite kaynaklı zor hava yolu ve OUA, 10–18 kat artmış VTE/PE riski, dirençli hipertansiyon, hiperglisemi, hipokalemik metabolik alkaloz, ağır osteoporoz, kırılgan deri ve proksimal steroid miyopatisi ile yüksek perioperatif risk taşır. Anestezi güvenliği; rampa pozisyonlu zor hava yolu/OUA korumasına, agresif VTE profilaksisine, K⁺ ve KŞ optimizasyonuna, düşük doz titre NMB/TOF takibine, travmasız pozisyonlamaya ve tümör rezeksiyonu/ekzojen Cushing’de postoperatif adrenal kriz yönetimine dayanır.',
  redFlagBanner: {
    title: 'Cushing Sendromu ve Hiperkortizolemide 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Zor hava yolu, OUA/OSAS ve GERD (rampa pozisyonu şart!): Aydede yüzü, kısa kalın boyun, servikotorasik yağ yastığı (“bufalo hörgücü” — boyun ekstansiyonunu kısıtlar!), santral obezite ve yüksek OUA/OSAS sıklığı (%30–50) nedeniyle hem zor maske ventilasyonu hem zor entübasyon beklenmelidir — baş-boyun rampa (HELP) pozisyonu, 1. basamak videolaringoskop, özenli preoksijenasyon ve reflü/dolu mide varsa modifiye RSI şarttır! 2) Aşırı tromboemboli (VTE / PE) riski: Hiperkortizolemi Faktör VIII, vWF, fibrinojen ve PAI-1 düzeylerini fırlatarak ameliyat sonrası 1–3 aya dek 10–18 kat artmış DVT ve ölümcül pulmoner emboli riski yaratır — tüm hastalarda mekanik (IPC) ve kanama izin verir vermez farmakolojik (LMWH/Enoksaparin) tromboprofilaksi zorunludur! 3) Hipokalemik metabolik alkaloz, dirençli HT ve hiperglisemi: Aşırı kortizol renal 11β-HSD2 enzimini aşarak mineralokortikoid etkiyle (özellikle ektopik ACTH’da çok ağır!) hipokalemi, metabolik alkaloz (hiperventilasyondan kaçın — K⁺ çöker!), dirençli HT (%70–85, LVH/KAH!) ve hiperglisemi/enfeksiyon yatkınlığı oluşturur (pre-op K⁺ ≥ 3,5–4,0 ve KŞ 100–180 mg/dL!). 4) Kırılgan deri, ağır osteoporoz ve proksimal steroid miyopatisi: İnce atrofik deri ve kırılgan damarlar nedeniyle IV erişim son derece zordur (USG kullan, flaster/NIBP altında cildi koru — soyulma/hematom!); ağır osteoporoz pozisyonlamada vertebra/kosta/kalça kırığı riski doğurur; proksimal steroid miyopatisi ise non-depolarizan kas gevşeticilere duyarlılığı ve rezidüel kürarizasyonu artırır (kantitatif TOF ≥ 0,95 + Sugammadeks!). 5) Postoperatif akut adrenal yetmezlik ve steroidogenez inhibitörleri (Ketokonazol / Mifepriston!): Ekzojen (iyatrojenik) Cushing hastalarında HPA ekseni baskılı olduğundan ameliyatta MUTLAKA stres doz IV Hidrokortizon verilir! Endojen Cushing tümörü (hipofiz/adrenal) çıkarıldığında ise karşı bez baskılı olduğundan saatler içinde akut adrenal yetmezlik gelişir (cerrahi/endokrin remisyon kortizol protokolüne göre hemen post-op IV Hidrokortizon başla!). Ayrıca Ketokonazol güçlü CYP3A4 inhibisyonuyla Midazolam/Fentanil birikimi, Mifepriston ise yüksek kortizole rağmen gizli adrenal yetmezlik + ağır ↓K⁺/QTc uzaması yapar!',
  },
  cockpitHighlights: [
    {
      label: 'Hava Yolu & OUA / GERD',
      value: 'Bufalo Hörgücü · Rampa · VL',
      detail: 'Kısa kalın boyun, ekstansiyon kısıtlılığı, %30–50 OUA, hızlı desatürasyon & GERD → Rampa + 1. basamak VL!',
      tone: 'rose',
    },
    {
      label: 'VTE / Pulmoner Emboli',
      value: '10–18× Tromboz Riski!',
      detail: '↑FVIII / vWF / PAI-1! IPC + erken LMWH tromboprofilaksisi şart · Post-op dispne/desatürasyonda PE dışla!',
      tone: 'amber',
    },
    {
      label: '↓K⁺ · HT · KŞ · Miyopati',
      value: 'K⁺ ≥ 3,5 · KŞ 100–180 · TOF',
      detail: 'Ektopik ACTH’da ağır ↓K⁺ alkaloz (hiperventilasyon ✕) · Proksimal steroid miyopatisi → uzamış NMB (TOF ≥ 0,95)!',
      tone: 'indigo',
    },
    {
      label: 'Kırılganlık & HPA Kriz',
      value: 'Osteoporoz · Deri · Hidrokort.',
      detail: 'USG IV + silikon bant + nazik pozisyon! Ekzojen Cushing & rezeksiyon sonrası akut adrenal kriz koruması!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Etiyoloji (Ekzojen vs Endojen): En sık neden kronik ekzojen kortikosteroid tedavisidir (> %90 — HPA ekseni baskılı olduğundan ameliyat stresinde mutlak Hidrokortizon stres dozu gerekir!). Endojen Cushing’in ~%70’i hipofizer ACTH salgılayan adenom (Cushing hastalığı — transsfenoidal cerrahi), ~%15–20’si adrenal korteks adenomu/karsinomu (adrenalektomi) ve ~%10–15’i ektopik ACTH salgılayan tümörlerdir (küçük hücreli akciğer kanseri, bronşiyal karsinoid — en ağır hipokalemi ve metabolik alkaloz bu gruptadır!).',
    'Kardiyovasküler, Hiperkoagülabilite & Elektrolit Mekaniği: Kortizol vasküler katekolamin duyarlılığını artırır, nitrik oksidi azaltır ve yüksek konsantrasyonlarda böbrek toplayıcı kanalındaki 11β-HSD2 enzimini aşarak mineralokortikoid reseptörünü aktive eder → tuz-su tutulumu, dirençli hipertansiyon (%70–85), konsantrik LVH, diyastolik disfonksiyon, hızlanmış KAH ve hipokalemik metabolik alkaloz gelişir. Eş zamanlı Faktör VIII, vWF, fibrinojen ve PAI-1 artışı ile fibrinoliz baskılanması perioperatif 10–18 kat VTE/PE riski doğurur.',
    'Kas-İskelet, Deri & Bağışıklık Etkileri: Katabolik protein yıkımı proksimal kas atrofisine (steroid miyopatisi — diyafram ve iskelet kasında NMB aşırı duyarlılığı!), şiddetli trabeküler osteoporoza (spontan/pozisyonel vertebra ve kosta kırıkları!), kapiller kırılganlıkla morarma/kağıt gibi ince deriye, bozulmuş yara iyileşmesine ve fırsatçı/cerrahi alan enfeksiyonlarına yol açar.',
    'Medikal Kortizol İnhibitörlerinin Anestezi Tuzakları: Ameliyat öncesi hiperkortizolemiyi baskılamak için kullanılan Ketokonazol güçlü CYP3A4 inhibitörü (Midazolam, Fentanil, Alfentanil klirensini düşürür!) ve hepatotoksiktir; Metirapon ve Osilodrostat (11β-hidroksilaz inhibitörleri) deoksikortikosteron birikimiyle hipertansiyon ve hipokalemiyi geçici artırabilir ve QTc uzatabilir; Mifepriston (glukokortikoid reseptör antagonisti) kortizolü düşürmediği halde klinik adrenal yetmezlik ve ağır hipokalemi/QTc uzaması yapar; Pasireotid bradikardi, QTc uzaması ve ağır hiperglisemi oluşturur.',
  ],
  severityClassification: {
    title: 'Cushing Sendromu Klinik Profilleri ve Perioperatif Yönetim Matrisi',
    rows: [
      {
        stage: 'Profil 1 — Ekzojen (İyatrojenik) Cushingoid Hasta (Kronik Sistemik Steroid Tedavisi)',
        criteria:
          'Uzun süreli Prednizolon ≥ 5–10 mg/gün (≥ 3 hafta); aydede yüzü, ince deri, osteoporoz, baskılı HPA ekseni.',
        anestheticImplication:
          'HPA STRES DOZ HİDROKORTİZON ZORUNLU (İndüksiyonda 50–100 mg IV)! Zor hava yolu/IV erişim/VTE/KŞ/osteoporoz koruması uygula.',
      },
      {
        stage: 'Profil 2 — Hipofizer Cushing Hastalığı (Transsfenoidal Hipofiz Cerrahisi)',
        criteria:
          'ACTH salgılayan hipofiz adenomu; santral obezite, OUA, HT, DM, yüksek VTE riski; nazal vazokonstriktör & BOS kaçağı riski.',
        anestheticImplication:
          'RAMPA + VL + ÖKSÜRÜKSÜZ EKSTÜBASYON + POST-OP ADRENAL / DI İZLEMİ! Endokrinoloji protokolüne göre post-op erken kortizol ölçümü (remisyon!) sonrası Hidrokortizon başla; VTE profilaksisi!',
      },
      {
        stage: 'Profil 3 — Adrenal Adenom / Karsinom (Laparoskopik / Açık Adrenalektomi)',
        criteria:
          'ACTH-bağımsız hiperkortizolemi; lateral dekübit pozisyon, pnömoperitonyum, IVC/renal ven kanama riski, baskılı karşı adrenal bez.',
        anestheticImplication:
          'ARTERİYEL HAT + NAZİK LATERAL POZİSYON (OSTEOPOROZ!) + POST-OP HİDROKORTİZON! Bilateral adrenalektomide ömür boyu glukokortikoid + mineralokortikoid (Fludrokortizon) gerekir!',
      },
      {
        stage: 'Profil 4 — Şiddetli Hiperkortizolemi / Ektopik ACTH Sendromu (Ağır ↓K⁺ · Psikoz · Sepsis)',
        criteria:
          'Çok yüksek kortizol, ağır refrakter hipokalemi (K⁺ < 2,8–3,0), kontrolsüz HT/hiperglisemi, enfeksiyon veya aktif DVT/PE.',
        anestheticImplication:
          'ELEKTİF NON-KÜRATİF CERRAHİYİ ERTELE! Önce medikal kortizol blokajı (Metirapon/Osilodrostat/Ketokonazol veya YBÜ düşük doz Etomidat infüzyonu!), K⁺/KB/KŞ düzeltmesi ve VTE tedavisi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Bufalo Hörgücü, OUA ve GERD İçin Rampa Pozisyonu + 1. Basamak VL + Titiz Preoksijenasyon Uygula',
      content:
        'Servikotorasik yağ yastığı (“bufalo hörgücü”) supin pozisyonda başın geriye gitmesini engeller, aydede yüzü maske oturmasını zorlaştırır ve santral obezite FRC’yi hızla düşürür. Hastayı mutlaka kulak tragus–sternal çentik hizalanacak şekilde rampa (HELP) pozisyonuna getir, 30° baş-yukarı pozisyonda PEEP’li preoksijenasyon yap, 1. basamak videolaringoskop hazırla ve reflü/dolu mide varsa modifiye RSI uygula.',
    },
    {
      number: 2,
      title: 'Perioperatif VTE / PE Profilaksisini ve Hipokalemi + Hiperglisemi + HT Optimizasyonunu Tavizsiz Uygula',
      content:
        'Pulmoner emboli Cushing sendromunda en önemli önlenebilir perioperatif ölüm nedenidir — indüksiyondan itibaren aralıklı pnömatik kompresyon (IPC) uygula ve cerrahi hemostaz sağlanır sağlanmaz (genellikle 12–24 sa içinde, post-op 30 güne dek!) LMWH (Enoksaparin) başlat. Ameliyat öncesi K⁺ ≥ 3,5–4,0 mEq/L, KŞ 100–180 mg/dL (insülin infüzyonu/titrasyonu!) ve KB kontrol altına alınır; metabolik alkaloz zemininde hiperventilasyondan kaçın (K⁺’u daha da düşürür!).',
    },
    {
      number: 3,
      title: 'Steroid Miyopatisi (TOF ≥ 0,95), Ağır Osteoporoz (Kırık Koruması) ve Kağıt Deri (USG IV) Önlemlerini Al',
      content:
        'Proksimal kas güçsüzlüğü non-depolarizan kas gevşeticilere duyarlılığı artırdığından küçük titre Roküronyum/Sisatrakuryum dozları, zorunlu kantitatif TOF ≥ 0,95 ve Roküronyumda Sugammadeks tercih edilir. Transfer ve pozisyonlamada (özellikle lateral adrenalektomide!) bol pedleme ve en az 4 kişilik koordineli destekle osteoporotik kırıkları önle; kırılgan ciltte yapışkan standart flasterler yerine silikon bant/sargı kullan, NIBP manşonu altına yumuşak pamuklu koruyucu sar ve zor venlerde erken USG kılavuzlu IV/arteriyel kanülasyon yap!',
    },
    {
      number: 4,
      title: 'HPA Stres Steroidini ve Kortizol İnhibitörlerinin İlaç Etkileşimlerini Doğru Yönet',
      content:
        'Ekzojen (iyatrojenik) Cushing hastasında indüksiyonda mutlaka IV Hidrokortizon 50–100 mg (ardından majör cerrahide 50 mg/8 sa) verilir. Endojen Cushing’in küratif cerrahisinde (transsfenoidal hipofiz veya adrenalektomi) ise iki yaklaşım vardır: birçok merkez ameliyat sonrası ilk 24–48 saatte remisyon kanıtı için serum kortizolü ölçene dek steroidi bekletip (yakın YBÜ/HDU hipotansiyon takibiyle!) düşük kortizol (< 2–5 µg/dL) veya ilk hipotansiyon/bulantı bulgusunda derhal IV Hidrokortizon başlatır; bilateral adrenalektomide veya ekibin protokolüne göre rezeksiyon anında IV Hidrokortizon 100 mg başlanır — cerrah ve endokrinologla ameliyat öncesi planı netleştir! Ketokonazol alanlarda CYP3A4 (Midazolam/Fentanil ↓), Mifepriston/Pasireotid/Osilodrostat alanlarda QTc ve K⁺ yakından izlenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & Kardiyak Koruma (Dirençli HT / LVH / KAH)',
      direction: 'stable',
      target: 'OAB Bazalin ± %15–20 (≥ 65–75 mmHg) · Transsfenoidalde Nazal Adrenalin Piki ✕',
      rationale:
        'Kronik HT ve LVH nedeniyle laringoskopi ve nazal vazokonstriktörle ani SKB sıçraması iskemi/kanama, rezeksiyon sonrası ise gizli adrenal yetmezlik hipotansiyonu gelişebilir.',
    },
    {
      parameter: 'Serum K⁺, Asit-Baz & Kan Şekeri',
      direction: 'stable',
      target: 'K⁺ ≥ 3,5–4,0 mEq/L · KŞ 100–180 mg/dL · Normokapni (Hiperventilasyon ✕!)',
      rationale:
        'Hipokalemik alkalozda hiperventilasyon K⁺’u düşürüp aritmi yapar; hiperglisemi yüksek enfeksiyon riskini daha da artırır.',
    },
    {
      parameter: 'Tromboemboli & Solunum / OUA Koruması',
      direction: 'stable',
      target: 'IPC + Erken LMWH · TOF ≥ 0,95 · Post-Op CPAP (OUA!) · Aseptik Teknik!',
      rationale:
        'Cushing’de PE, postoperatif solunum depresyonu ve yara/sepsis enfeksiyonları en önemli morbidite kaynaklarıdır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'VTE Profilaksisinin İhmal Edilmesi & Metabolik Alkalozda Aşırı Hiperventilasyon',
        detail:
          'Hiperkoagülabilite 10–18 kat VTE/PE riski yaratır; hiperventilasyon hipokalemiyi derinleştirerek ventriküler aritmi tetikler.',
        alternative: 'İndüksiyondan itibaren IPC + erken LMWH (Enoksaparin) ve normokapnik ventilasyon.',
      },
      {
        agent: 'Yüksek Doz / Uzamış Non-Depolarizan Kas Gevşeticiler (TOF’suz!) & Ekzojen Cushing’de HPA Steroidinin Unutulması',
        detail:
          'Steroid miyopatisi ve hipokalemi rezidüel kürarizasyon ve OUA apne riskini katlar; ekzojen Cushing’de stressiz bırakma adrenal şok yapar.',
        alternative: 'Düşük titre Roküronyum/Sisatrakuryum + kantitatif TOF ≥ 0,95 + Sugammadeks; ekzojen Cushing’de IV Hidrokortizon.',
      },
      {
        agent: 'Agresif Flaster / Bası Uygulaması & NSAİİ’ler (Peptik Ülser / Hipertansiyon / Kanama Riski)',
        detail:
          'Kortizol fazlalığında GİS ülser/perforasyon, cilt yırtılması ve HT riski yüksektir.',
        alternative: 'Silikon bant/pedleme, Parasetamol, rejyonal bloklar ve GİS PPI koruması.',
      },
    ],
    caution: [
      {
        agent: 'Etomidat (İndüksiyon Ajanı Olarak)',
        detail:
          '11β-hidroksilazı inhibe ederek adrenal steroidogenezi 24–72 saat baskılar (ağır refrakter hiperkortizolemide YBÜ’de tedavi amaçlı kullanılsa da, ekzojen Cushing’de veya post-op remisyon kortizol ölçümünün yorumlanmasında karışıklık/derin adrenal kriz yaratabilir!).',
        alternative: 'Rutin indüksiyonda Propofol; hemodinamik şok varsa dikkatle bireyselleştir ve endokrin ekibe bildir.',
      },
      {
        agent: 'Ketokonazol (CYP3A4 İnhibitörü!) & QTc Uzatan Kortizol İnhibitörleri (Mifepriston, Pasireotid, Osilodrostat)',
        detail:
          'Ketokonazol Midazolam, Fentanil, Sufentanil ve Alfentanil etkisini uzatır; Mifepriston/Pasireotid/Osilodrostat QTc uzaması ve (Mifepristonda) ağır hipokalemi yapar.',
        alternative: 'Kısa etkili Remifentanil + Propofol TIVA, pre-op EKG QTc kontrolü ve Ondansetron/Haloperidolden kaçınma.',
      },
    ],
    preferred: [
      {
        agent: 'Propofol + Remifentanil / Titre Fentanil + Sevofluran/Desfluran + Roküronyum / Sugammadeks',
        detail:
          'OUA ve steroid miyopatisi zemininde hızlı, birikimsiz derlenme ve garantili kas gücü dönüşü sağlar.',
      },
      {
        agent: 'Aseptik Sıkı Cerrahi Antibiyotik Profilaksisi + IPC / LMWH + İnsülin İnfüzyonu',
        detail:
          'Hiperkortizoleminin üç ana cerrahi komplikasyonu olan enfeksiyon, VTE/PE ve hiperglisemiyi eş zamanlı kontrol eder.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kronik Sistemik Kortikosteroidler (Ekzojen / İyatrojenik Cushing)',
        action: 'stress_dose',
        actionLabel: 'Sabah Dozuna Ek Olarak HPA Stres Doz IV Hidrokortizon (50–100 mg) Uygula!',
        timing: 'İndüksiyonda 50–100 mg IV (majör cerrahide 50 mg/8 sa × 24–48 sa, sonra bazal doza in)',
        rationale:
          'Uzun süreli ekzojen steroid HPA eksenini tamamen baskılar; cerrahi streste ölümcül adrenal kriz gelişir.',
      },
      {
        drugClass: 'Kortizol Sentez İnhibitörleri (Ketokonazol, Metirapon, Osilodrostat) & Mifepriston',
        action: 'individualize',
        actionLabel: 'Küratif Cerrahi Öncesi Endokrinoloji Planına Göre Kes / Devam (Etkileşim & QTc İzle!)',
        timing: 'Mifepriston yarı ömrü uzundur (post-op adrenal yetmezliği gizleyebilir — yüksek doz Deksametazon gerekebilir!)',
        rationale:
          'Postoperatif remisyon kortizol testlerinin doğruluğu ve ilaç/QTc güvenliği için endokrin koordinasyonu şarttır.',
      },
      {
        drugClass: 'Antihipertansifler, K⁺ Replasmanı / Spironolakton & Diyabet İlaçları',
        action: 'individualize',
        actionLabel: 'β-Bloker / KKB / KCl Devam · Oral Antidiyabetik / SGLT2i (3–4 Gün) Kes · İnsülin Titre Et',
        timing: 'Ameliyat sabahı K⁺, KŞ ve KB kontrol edilerek ilerlenir',
        rationale:
          'Perioperatif hipertansif kriz, hipokalemik aritmi ve ketoasidozu önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Ağır Kontrolsüz Hiperkortizolemi (K⁺ < 3,0, Kontrolsüz HT ≥ 180/110, KŞ > 250–300 / DKA, Aktif Sepsis veya Tedavi Edilmemiş Akut DVT / PE) — Elektif Non-Küratif Cerrahilerde',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce Medikal Kortizol / K⁺ / KB / VTE Optimizasyonu',
      detail:
        'Ağır kontrolsüz Cushing’de elektif non-küratif cerrahi yüksek PE, sepsis ve kardiyak mortalite taşır; önce medikal stabilizasyon sağlanır.',
    },
    {
      condition: 'Optimize Cushing Sendromu (K⁺ ≥ 3,5, KB & KŞ Kontrollü, VTE Profilaksisi & HPA Steroid Planı Hazır) veya Küratif Hipofiz / Adrenal Cerrahisi',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Rampa + VL · IPC/LMWH · TOF ≥ 0,95 · HPA Planı)',
      detail:
        'Hava yolu, VTE, enfeksiyon, osteoporoz ve HPA steroid önlemleriyle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Kapsamlı Cushing Taraması: Etiyoloji (ekzojen steroid vs hipofiz vs adrenal vs ektopik ACTH), hava yolu (bufalo hörgücü, boyun ekstansiyonu, Mallampati, OUA/STOP-BANG, GERD!), HT/KAH/KY, kas güçsüzlüğü (sandalyeden kalkma!), kemik ağrısı/osteoporoz, ince deri/periferik ven durumu, önceki DVT/PE ve kortizol inhibitörleri (Ketokonazol/Mifepriston!) sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'K⁺, Na⁺, HCO₃⁻/venöz kan gazı (hipokalemik metabolik alkaloz!), açlık KŞ + HbA1c, kreatinin/eGFR, tam kan (lökositoz steroid kaynaklı olabilir!), KCFT (Ketokonazol!), koagülasyon, 12-derivasyon EKG (LVH, iskemi, QTc!) ve dispne/HT/uzun süreli Cushing’de TTE + akciğer grafisi. Adrenalektomi/hipofiz cerrahisinde cross-match ve görüntüleme incelenir.',
      ],
      optimizationAndConsults: [
        'K⁺ ≥ 3,5–4,0 ve KŞ 100–180 mg/dL hedeflenir; endokrinoloji ve cerrahla postoperatif HPA Hidrokortizon protokolü (hemen başla vs remisyon kortizolü sonrası!) kesinleştirilir; VTE profilaksisi (IPC + LMWH) planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Kontrollü Genel Anestezi (Rampa + VL + Kısa Etkili Ajanlar): Transsfenoidal hipofiz cerrahisi ve laparoskopik adrenalektomide Propofol + Remifentanil + Sevofluran/Propofol TIVA idealdir; uygun ekstremite cerrahisinde (cilt enfeksiyonu/osteoporoz/antikoagülan gözetilerek!) rejyonal bloklar OUA ve steroid miyopatisi açısından avantajlıdır.',
      ],
      monitoringAndAccess: [
        'USG Kılavuzlu IV Erişim (Kırılgan Damarlar!), Majör / Hipofiz / Adrenalektomi Vakasında İnvaziv Arteriyel Kateter (cilt hasarı yapan sık NIBP yerine de koruyucudur!), 5-Derivasyon EKG (QTc/ST/K⁺!), Kantitatif TOF ve 1–2 Saatlik KŞ + K⁺ Kontrolü.',
      ],
      airwayManagement: [
        'Rampa (HELP) + 1. Basamak Videolaringoskop + Öksürüksüz Koruma: Bufalo hörgücü nedeniyle omuz/baş altı rampa zorunludur; GERD varsa modifiye RSI; transsfenoidal cerrahide oral RAE veya zırhlı ETT + orofaringeal boğaz tamponu (sayılı!) kullanılır ve kaba laringoskopiden (osteoporoz/kırılgan mukoza!) kaçınılır.',
      ],
      inductionAndMaintenance: [
        'Sıkı Asepsi, Glisemi & Nazal Vazokonstriktör Kontrolü: Yüksek enfeksiyon riski nedeniyle tüm IV/arteriyel/santral kateterlerde maksimum steril bariyer ve zamanında antibiyotik profilaksisi uygulanır; transsfenoidalde nazal adrenalin/kokain kaynaklı ani hipertansif pik Esmolol/Remifentanil ile bastırılır; KŞ > 180 mg/dL ise IV insülin titre edilir.',
      ],
      ventilationFluidPosition: [
        'OUA/Obezite Ventilasyonu (PEEP 6–10 cmH₂O) & Osteoporoz / Deri Koruması: Normokapni korunur (alkalozda hiperventilasyon ✕!); lateral adrenalektomi veya supin pozisyonda tüm kemik çıkıntıları kalın jel pedlerle korunur, standart yapışkan bantlar yerine silikon bant kullanılır ve IPC çorapları indüksiyon öncesi aktive edilir.',
      ],
      emergenceAndExtubation: [
        'Tam NMB Dönüşü (TOF ≥ 0,95) & Öksürüksüz Ekstübasyon: Steroid miyopatisi ve OUA nedeniyle Sugammadeks + kantitatif TOF ≥ 0,95 şarttır; transsfenoidal hipofiz cerrahisinde BOS kaçağı/kanamayı önlemek için öksürmeden (düşük doz Remifentanil/Lidokain!) uyanık ekstübasyon yapılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'HPA Adrenal Kriz, PE, OUA & (Hipofizde) DI İzlemi: Tümör rezeksiyonu sonrası ilk 24–72 saatte açıklanamayan hipotansiyon, taşikardi, bulantı/kusma, ateş veya hipoglisemi/hiponatremi gelişirse derhal akut adrenal yetmezlik düşünülüp IV Hidrokortizon 100 mg verilir! Transsfenoidal sonrası saatlik idrar/Na⁺ (santral DI / SIADH!), OUA için CPAP/SpO₂ ve ani dispnede PE taranır.',
      ],
      analgesiaStrategy: [
        'Opioid-Minimal & NSAİİ’siz (Ülser Riski!) Analjezi: Parasetamol, USG kılavuzlu abdominal/periferik bloklar ve düşük doz titre Fentanil/Oksikodon (OUA solunum monitörizasyonuyla!) kullanılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Uzun Süreli VTE Profilaksisi & Steroid Çekilme Sendromu: LMWH tromboprofilaksisi yüksek riskli Cushing hastasında taburculuk sonrası 2–4 haftaya dek uzatılabilir; başarılı küratif cerrahi sonrası normal kortizol düzeylerinde bile hastalar aylarca süren kas-eklem ağrısı, halsizlik ve hipotansiyonla seyreden “steroid çekilme sendromu” yaşayabilir (endokrinolojiyle yavaş Hidrokortizon azaltımı!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'cushing-anesthesia-pearls',
      title: 'Cushing Sendromunda 4 Kritik Ameliyathane İncisi',
      badge: 'Endokrin Anestezi',
      tone: 'indigo',
      items: [
        '1. NIBP Manşonu & Flaster Cildi Yırtabilir: İleri Cushing’de kağıt inceliğindeki deri standart yapışkan bant sökülürken tam kat soyulabilir — silikon bant kullan, NIBP altına yumuşak sargı sar ve majör vakada erken invaziv arteriyel hat tercih et!',
        '2. Mifepriston Tuzağı (Yüksek Kortizol Ama Adrenal Kriz!): Mifepriston glukokortikoid reseptörünü bloke eder; laboratuvarda kortizol çok yüksek görünmesine rağmen hasta klinik adrenal yetmezlikte olabilir — acil krizde reseptör blokajını aşmak için yüksek doz Deksametazon gerekir (Hidrokortizon değil)!',
        '3. Etomidat İkilemi: Etomidat 11β-hidroksilaz blokeri olduğundan yoğun bakımda hayatı tehdit eden ağır hiperkortizolemide düşük doz infüzyonla tedavi aracı olarak kullanılabilir; ancak rutin cerrahi indüksiyonunda post-op remisyon kortizol ölçümünü bozabileceği için Propofol tercih edilir.',
        '4. Pulmoner Emboli (PE) Sessiz Katildir: Cushing hastalarında hiperkoagülabilite cerrahiyle katlanıp 10–18 kat VTE/PE riski yaratır — IPC + erken LMWH profilaksisi pazarlığa kapalı bir güvenlik standardıdır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Postoperatif Akut Adrenal Kriz (Rezeksiyon / Ekzojen Cushing) veya Akut Masif Pulmoner Emboli (PE)',
    subtitle: 'İlk 60 Saniyede IV Hidrokortizon 100 mg (Mifepristonda Yüksek Doz Deksametazon!) veya PE Stabilizasyonu',
    triggers: [
      'Hipofiz adenomu / adrenal tümör rezeksiyonu sonrası baskılı karşı bez veya ekzojen Cushing’de HPA stres dozunun atlanması',
      'Cushing hiperkoagülabilitesi (↑FVIII / vWF / PAI-1) zemininde intraoperatif/postoperatif DVT kopması (PE)',
    ],
    recognition: [
      'AKUT ADRENAL KRİZ: Sıvı ve vazopresörlere dirençli hipotansiyon/şok, taşikardi, ateş, bulantı-kusma, konfüzyon, hipoglisemi ve hiponatremi.',
      'AKUT PULMONER EMBOLİ: Ani EtCO₂ düşüşü + derin hipoksemi, taşikardi, yükselen CVP, hipotansiyon ve POCUS’ta akut sağ ventrikül dilatasyonu.',
    ],
    immediateSteps: [
      '1. AKUT ADRENAL KRİZ ŞÜPHESİNDE (KORTİZOL SONUCUNU BEKLEME!): Derhal IV Hidrokortizon 100 mg bolus (ardından 50 mg/6 sa veya 200 mg/24 sa sürekli infüzyon — hasta Mifepriston kullanıyorsa bunun yerine yüksek doz IV Deksametazon 4–8 mg/6–12 sa!), hızlı %0,9 SF/dengeli kristaloid (1–2 L), hipoglisemi varsa IV Dekstroz ve geçici Noradrenalin başlat!',
      '2. AKUT PULMONER EMBOLİDE: %100 O₂ + hava yolu sağla, aşırı sıvı yükleme (sağ ventrikülü boğar!), OAB ≥ 65 mmHg için erken Noradrenalin + gerekirse Dobutamin/iNO başlat, kontrendikasyon yoksa derhal terapötik IV UFH ve hemodinamik kollapsta BT-PA / yatak başı TTE ile tromboliz veya kateter/cerrahi embolektomi (PERT!) aktive et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=adrenal-crisis',
    portalEmergencyLabel: 'Adrenal Kriz Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Etiyoloji (ekzojen steroid vs hipofiz vs adrenal vs ektopik ACTH) ve endokrinoloji ile HPA Hidrokortizon protokolü netleştirildi',
    'Bufalo hörgücü / OUA / GERD için rampa (HELP) pozisyonu, 1. basamak VL ve gerekirse modifiye RSI hazırlandı',
    'Zorunlu VTE/PE profilaksisi (indüksiyondan itibaren IPC + erken LMWH) planlandı',
    'Pre-op K⁺ (≥ 3,5–4,0), KŞ (100–180 mg/dL), KB, QTc (Ketokonazol/Mifepriston/Pasireotid/Osilodrostat!) ve sıkı aseptik profilaksi doğrulandı',
    'USG IV erişim, kırılgan cilt/osteoporoz pedleme (silikon bant!) ve steroid miyopatisi için kantitatif TOF ≥ 0,95 + Sugammadeks sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Adrenal Kriz Acil Protokolü (IV Hidrokortizon 100 mg · Refrakter Şok Kurtarma)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil',
    },
    {
      label: 'Adrenal Yetmezlik, Addison & HPA Stres Steroidi (AAGBI 2020 Hidrokortizon Protokolü)',
      href: '#arac=comorbidities&sub=adrenal-insufficiency',
      badge: 'Endokrin',
    },
    {
      label: 'Akromegali & Hipofiz Tümörleri — Transsfenoidal Cerrahi (CPAP Yasağı · Boğaz Tamponu · DI/SIADH)',
      href: '#arac=comorbidities&sub=acromegaly-and-pituitary-tumors',
      badge: 'Endokrin',
    },
    {
      label: 'Primer Hiperaldosteronizm — Conn Sendromu (“Connshing” Eş-Salınımı & ↓K⁺ Alkaloz)',
      href: '#arac=comorbidities&sub=primary-hyperaldosteronism',
      badge: 'Endokrin',
    },
    {
      label: 'Pulmoner Emboli (PE) Acil Protokolü (Cushing 10–18× VTE Riski & RV Kurtarma)',
      href: '#arac=emergencies&sub=pe',
      badge: 'Acil',
    },
    {
      label: 'Obezite & Metabolik Sendrom (Rampa Pozisyonu · OUA & İlaç Doz Hesabı)',
      href: '#arac=comorbidities&sub=obesity',
      badge: 'Endokrin',
    },
    {
      label: 'Obstrüktif Uyku Apnesi — OUA / OSAS (Post-Op CPAP & Opioid Kısıtlaması)',
      href: '#arac=comorbidities&sub=obstructive-sleep-apnea',
      badge: 'Solunum',
    },
    {
      label: 'Diyabetes Mellitus (Hiperkortizolemi İnsülin Direnci & 100–180 mg/dL Hedefi)',
      href: '#arac=comorbidities&sub=diabetes-mellitus',
      badge: 'Endokrin',
    },
    {
      label: 'Hipertansiyon (Dirençli Cushing HT & LVH Perioperatif Yönetimi)',
      href: '#arac=comorbidities&sub=hypertension',
      badge: 'KVS',
    },
    {
      label: 'Hipokalemi (Ektopik ACTH & Mineralokortikoid K⁺ Kaybı Yönetimi)',
      href: '#arac=comorbidities&sub=hypokalemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Metabolik Alkaloz (Cushing Klor-Dirençli Alkaloz & Hiperventilasyon Yasağı)',
      href: '#arac=comorbidities&sub=metabolic-alkalosis',
      badge: 'Asit-Baz',
    },
    {
      label: 'Hidrokortizon Protokolü (Ekzojen Cushing & Post-Rezeksiyon HPA Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Enoksaparin / LMWH Protokolü (Cushing Zorunlu Perioperatif VTE Profilaksisi)',
      href: '#tedavi=enoxaparin',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Steroid Miyopatisi & OUA’da Garantili NMB Dönüşü)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Fleseriu M, Auchus R, Bancos I, et al. Consensus on diagnosis and management of Cushing’s disease: a guideline update. Lancet Diabetes Endocrinol. 2021;9(12):847–875 & Nieman LK et al. Endocrine Society Clinical Practice Guideline: Treatment of Cushing’s Syndrome. J Clin Endocrinol Metab. 2015;100(8):2807–2831.',
      type: 'guideline',
      note: '10–18× perioperatif VTE/PE tromboprofilaksisi, post-op remisyon kortizolü & Hidrokortizon yönetimi, steroid çekilme sendromu ve kortizol inhibitörleri (Ketokonazol/Metirapon/Osilodrostat/Mifepriston/Pasireotid).',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Cushing Syndrome & Adrenal Cortex Disorders.',
      type: 'textbook',
      note: 'Bufalo hörgücü/rampa zor hava yolu, hipokalemik metabolik alkaloz, proksimal steroid miyopatisi (NMB/TOF), osteoporoz kırık koruması, kırılgan cilt ve Etomidat 11β-hidroksilaz etkileşimi.',
    },
  ],
};
