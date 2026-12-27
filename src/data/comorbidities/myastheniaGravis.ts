import { ComorbidityDefinition } from '../../types/comorbidities';

export const myastheniaGravis: ComorbidityDefinition = {
  id: 'myasthenia-gravis',
  name: 'Miyastenia Gravis (MG · ORPHA:589)',
  englishName:
    'Myasthenia Gravis (Anti-AChR / Anti-MuSK / LRP4 · ORPHA:589) — Non-Depolarizing NMB Hypersensitivity, MgSO₄ & Antibiotic Ban, Pyridostigmine, Thymoma & Myasthenic vs Cholinergic Crisis',
  shortCode: 'Miyastenia Gravis (MG)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler',
  secondaryCategories: ['solunum', 'hematolojik_onkolojik'],
  isOrphan: true,
  orphaCode: 'ORPHA:589',
  aliases: [
    'Miyastenia Gravis',
    'Myasthenia Gravis',
    'MG',
    'ORPHA:589',
    'Anti-AChR',
    'Anti-MuSK',
    'Piridostigmin',
    'Mestinon',
    'Miyastenik Kriz',
    'Kolinerjik Kriz',
    'Timektomi',
    'Timoma',
    'MGFA',
    'Leventhal Skoru',
  ],
  tags: [
    { label: 'Öksüz Hastalık (ORPHA:589) · Postsinaptik AChR / MuSK Otoimmün Kavşak Hastalığı', tone: 'indigo' },
    { label: 'Non-Depolarizan NMB Aşırı Duyarlılık (%10–25 Doz · Sugammadeks!) · MgSO₄ KESİNLİKLE ✕', tone: 'rose' },
    { label: 'Florokinolon / Aminoglikozid / Makrolid ✕ · Timoma (%10–15) · Anti-MuSK Bulber Risk!', tone: 'amber' },
    { label: 'MGFA Uluslararası Uzlaşı 2020 · OrphanAnesthesia · Stoelting’s 8e · Miller’s 10e', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'Kılavuz & Öksüz Hastalık · Narayanaswami et al. MGFA International Consensus (Neurology 2021) · OrphanAnesthesia (ORPHA:589) · Stoelting’s 8e',
  summary:
    'Miyastenia Gravis (MG; ORPHA:589), postsinaptik nöromusküler kavşaktaki nikotinik asetilkolin reseptörlerine (%80–85 anti-AChR, %5–8 anti-MuSK, %1–3 anti-LRP4) karşı gelişen otoantikorlar nedeniyle fonksiyonel reseptör sayısının ve nöromusküler güvenlik marjının belirgin azaldığı kronik otoimmün bir hastalıktır. Tekrarlayıcı kullanımda artan kas yorgunluğu (oküler, bulber, solunumsal ve ekstremite) ile seyreder; hastaların %10–15’inde Timoma (ön mediasten kitlesi!) bulunur. Perioperatif yönetimin altı hayati ekseni vardır: (1) NMB paradoksu — non-depolarizan NMB’lere aşırı duyarlılık (1. tercih NMB’siz TIVA/rejyonal; zorunluysa normal dozun %10–25’i Roküronyum + bazal kantitatif TOF + Sugammadeks [TOFR ≥ 0,95]), Süksinilkolin’e ise direnç + Faz II uzamış blok (RSI’da Roküronyum + Sugammadeks!); (2) IV Magnezyum Sülfat (MgSO₄), Aminoglikozid, Florokinolon ve Makrolid antibiyotikler ile Ester lokal anesteziklerin kesin yasağı (Amid LA ve Sefazolin güvenli!); (3) Orta–ağır MG’de Piridostigmin sabah dozunun sürdürülmesi ve parenteral dönüşüm (60 mg PO ≈ 2 mg IV Piridostigmin ≈ 0,5 mg IV Neostigmin); (4) Pre-op Toraks BT ile Timoma/AMMS taraması; (5) Kronik steroidde stres doz Hidrokortizon; (6) Post-op Miyastenik Kriz vs Kolinerjik Kriz ayırımı ve erken hava yolu korumasıdır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — NMB AŞIRI DUYARLILIĞI, MgSO₄ VE ANTİBİYOTİK YASAĞI, TİMOMA VE KRİZ AYIRIMI',
    message:
      '1) NON-DEPOLARİZAN NMB’LERE AŞIRI DUYARLILIK VARDIR (STANDART DOZ SAATLERCE FELÇ YAPAR!) → MÜMKÜNSE NMB’SİZ ANESTEZİ (PROPOFOL + REMİFENTANİL TIVA / REJYONAL); ZORUNLUYSA NORMAL DOZUN %10–25’İ ROKÜRONYUM + BAZAL KANTİTATİF TOF + SUGAMMADEKS (TOFR ≥ 0,95)! SÜKSİNİLKOLİN’DE DİRENÇ VE UZAMIŞ FAZ II BLOK GELİŞİR — RSI’DA ROKÜRONYUM + SUGAMMADEKS KULLAN! 2) IV MAGNEZYUM SÜLFAT (MgSO₄) KESİNLİKLE YASAKTIR (PREEKLAMPSİDE DAHİ MgSO₄ YERİNE LEVETİRASETAM / FENİTOİN — ANİ SOLUNUM ARRESTİ YAPAR)! 3) AMİNOGLİKOZİD, FLOROKİNOLON (SİPROFLOKSASİN / LEVOFLOKSASİN) VE MAKROLİD ANTİBİYOTİKLER KESİNLİKLE YASAKTIR → PROFİLAKSİDE SEFAZOLİN / BETA-LAKTAM VEYA VANKOMİSİN SEÇ! 4) HER MG HASTASINDA PRE-OP TORAKS BT İLE TİMOMA (%10–15 · ÖN MEDİASTEN KİTLESİ / AMMS!) DIŞLA! 5) PİRİDOSTİGMİN ALAN HASTADA ESTER LOKAL ANESTEZİK YERİNE AMİD GRUBU (BUPİVAKAİN / ROPİVAKAİN / LİDOKAİN) KULLAN!',
  },
  cockpitHighlights: [
    {
      label: 'NMB Paradoksu',
      value: 'NMB’siz TIVA · Rok %10–25',
      detail: 'Non-depolarizan aşırı duyarlılık! Bazal TOF + Sugammadeks (Neostigmin kolinerjik kriz riski!). Süksinilkolin ✕.',
      tone: 'rose',
    },
    {
      label: 'Yasaklı İlaç Kalkanı',
      value: 'MgSO₄ ✕ · Kinolon / AG ✕',
      detail: 'MgSO₄ ani arrest yapar! Florokinolon/Aminoglikozid/Makrolid ✕ → Sefazolin ✓ · Amid LA ✓ (Ester LA ✕).',
      tone: 'amber',
    },
    {
      label: 'Piridostigmin & Anti-MuSK',
      value: '60 mg PO ≈ 2 mg IV Pirido',
      detail: 'Orta–ağır MG’de sabah dozu DEVAM · Anti-MuSK (+) erken ağır bulber kriz yapar ve Piridostigmin’e zayıf yanıtlıdır!',
      tone: 'indigo',
    },
    {
      label: 'Timoma & Post-Op YBÜ',
      value: '%10–15 Timoma · FVC Gör',
      detail: 'Pre-op Toraks BT şart! Bulber tutulum, FVC < %50 veya açık transsternal timektomi → post-op YBÜ planla!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Postsinaptik Reseptör Kaybı ve Güvenlik Marjı Çöküşü: Normalde nöromusküler kavşakta aksiyon potansiyeli oluşturmak için gerekenden çok daha fazla AChR bulunur (yüksek güvenlik marjı). MG’de otoantikorlar (%80–85 anti-AChR) kompleman aracılı yıkım, çapraz bağlanma ve doğrudan blokajla fonksiyonel reseptör sayısını %70–80’e varan oranda azaltır; tekrarlayıcı uyarıda ACh salınımı fizyolojik olarak hafifçe azaldığında kas lifleri artık ateşlenemez (tipik gün sonu yorgunluğu ve TOF’ta belirgin fade!).',
    'Anti-MuSK Pozitif MG Alt Tipi (%5–8): Kas spesifik tirozin kinaz (MuSK) antikorları AChR kümeleşmesini bozar. Klinik olarak belirgin kraniyal/bulber (disfaji, dizartri, boyun ve solunum kası) güçsüzlük baskındır, timoma nadirdir ve Piridostigmin’e yanıt zayıftır (hatta yüksek dozda fasikülasyon ve kolinerjik kötüleşme görülebilir — rituksimab/PLEX’e iyi yanıt verir!).',
    'Nöromusküler Bloker Paradoksu: Postsinaptik reseptör sayısı zaten azalmış olduğundan kompetitif non-depolarizan NMB’ler (Roküronyum, Veküronyum, Sisatrakuryum) normal dozun %10–25’inde bile tam ve uzamış blok oluşturur. Tersine depolarizan Süksinilkolin depolarizasyon başlatmak için yeterli reseptör bulamadığından direnç (ED95 ~2–2,5 kat yüksek) gösterir; üstelik Piridostigmin plazma kolinesterazını inhibe ettiği için Süksinilkolin ve Mivakuryum yıkımı belirgin uzar ve Faz II blok gelişir.',
    'Timus Patolojisi (%65–75 Hiperplazi · %10–15 Timoma): Her MG hastasında ön mediasten kitlesi (Timoma) ve eşlik edebilecek hava yolu/büyük damar basısı (AMMS) dışlanmalıdır. Ayrıca tiroid hastalıkları, romatoid artrit ve SLE gibi otoimmün hastalıklar sık eşlik eder.',
  ],
  severityClassification: {
    title: 'MGFA Klinik Sınıflaması (Sınıf I–V) ve Perioperatif Risk Katmanlaması',
    rows: [
      {
        stage: 'MGFA Sınıf I (İzole Oküler MG)',
        criteria:
          'Yalnızca ekstraoküler kas tutulumu (pitozis, diplopi); tüm diğer kaslar ve solunum tamamen normal',
        anestheticImplication:
          'Klinik hafif görünse de subklinik non-depolarizan NMB aşırı duyarlılığı MEVCUTTUR! NMB’siz teknik veya %25 doz + TOF + Sugammadeks; MgSO₄ ve yasaklı antibiyotikler burada da yasaktır!',
      },
      {
        stage: 'MGFA Sınıf IIa / IIb (Hafif Jeneralize MG)',
        criteria:
          'IIa: Ağırlıklı ekstremite/aksiyel hafif güçsüzlük · IIb: Hafif orofaringeal (bulber) veya solunum kası tutulumu',
        anestheticImplication:
          'Orta risk; özellikle IIb’de post-op aspirasyon ve rezidüel blok riski artar! Piridostigmin sabah devam, NMB’siz TIVA/rejyonal 1. tercih, kantitatif TOF ve yakın derlenme izlemi.',
      },
      {
        stage: 'MGFA Sınıf IIIa / IIIb (Orta Jeneralize MG)',
        criteria:
          'IIIa: Orta ekstremite/aksiyel · IIIb: Belirgin bulber (yutma/konuşma) veya solunum kası tutulumu (sıklıkla anti-MuSK!)',
        anestheticImplication:
          'YÜKSEK POST-OP VENTİLASYON RİSKİ! Büyük elektif cerrahi öncesi nörolojiyle optimizasyon (gerekirse IVIG/PLEX); Piridostigmin devam, kesinlikle yasaklı ilaç ✕, NMB’siz/Sugammadeks ve ara YBÜ/YBÜ hazır!',
      },
      {
        stage: 'MGFA Sınıf IVa / IVb (Ağır Jeneralize) & Sınıf V (Miyastenik Kriz)',
        criteria:
          'IVa/IVb: Ağır jeneralize veya ciddi bulber/solunumsal güçsüzlük · Sınıf V: Entübasyon ve mekanik ventilasyon gerektiren kriz',
        anestheticImplication:
          'ELEKTİF CERRAHİ KESİNLİKLE ERTELENİR! Önce IVIG veya Plazmaferez (PLEX) ile maksimum stabilizasyon sağlanır; zorunlu acilde NMB’siz veya minimal Roküronyum + Sugammadeks, invaziv izlem ve planlı post-op entübe YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1. Tercih NMB’siz Anestezi — NMB Zorunluysa %10–25 Doz Roküronyum + Bazal TOF + Sugammadeks',
      content:
        'Non-depolarizan NMB’lere aşırı duyarlılık nedeniyle mümkün olan her vakada rejyonal anestezi (Amid lokal anestezik!) veya NMB’siz genel anestezi (Propofol + Remifentanil TIVA ± Sevofluran) seç. Cerrahi gevşeme şartsa indüksiyon öncesi bazal kantitatif TOF al, normal Roküronyum dozunun yalnızca %10–25’iyle (0,1–0,15 mg/kg) titre et ve sonunda Neostigmin yerine mutlaka Sugammadeks ile TOFR ≥ 0,95 tam derlenmeyi doğrula (Neostigmin halihazırda Piridostigmin alan hastada kolinerjik kriz yapabilir!).',
    },
    {
      number: 2,
      title: 'Süksinilkolin’den Kaçın — Direnç + Uzamış Faz II Blok (GBS’den Farkı!)',
      content:
        'GBS’de hiperkalemik arrest nedeniyle yasak olan Süksinilkolin, MG’de azalmış postsinaptik AChR nedeniyle direnç (ED95 ~2–2,5 kat artar) ve Piridostigmin’in plazma kolinesterazını inhibe etmesiyle uzamış Faz II blok yaratır. Acil hızlı seri indüksiyon (RSI) gerekirse düşük–orta doz Roküronyum + el altında Sugammadeks çok daha öngörülebilir ve güvenlidir.',
    },
    {
      number: 3,
      title: 'IV Magnezyum Sülfat (MgSO₄) ve Tetikleyici Antibiyotikleri Kesinlikle Yasakla',
      content:
        'IV MgSO₄ presinaptik ACh salınımını doğrudan bloke edip dakikalar içinde tam felç ve solunum arresti oluşturur (preeklampsi/eklampside bile MgSO₄ YASAK → Levetirasetam veya Fenitoin kullan!). Cerrahi profilakside ve enfeksiyon tedavisinde Aminoglikozid, Florokinolon (Siprofloksasin/Levofloksasin — FDA kara kutu!) ve Makrolidlerden kesinlikle kaçın; Sefazolin/Beta-laktam veya Vankomisin seç!',
    },
    {
      number: 4,
      title: 'Piridostigmin’i Orta–Ağır MG’de Sabah Devam Et ve Parenteral Dönüşümü Bil',
      content:
        'Orta–ağır veya bulber MG’de ameliyat sabahı Piridostigmin’i kesmek miyastenik alevlenme ve ekstübasyon başarısızlığına yol açar (sabah dozu az suyla verilir; Sugammadeks Piridostigmin ile etkileşmez!). Hasta uzun süre oral alamayacaksa parenteral dönüşüm kuralı: Oral Piridostigmin 60 mg ≈ IV Piridostigmin 2 mg ≈ IV/IM Neostigmin 0,5 mg (gerekirse muskarinik yan etki için Glikopirolat/Atropin eklenir; anti-MuSK hastalarında aşırı antikolinesterazdan kaçınılır!).',
    },
    {
      number: 5,
      title: 'Her Hastada Timoma (%10–15) ve Kronik Steroid / İmmünosüpresif Taraması Yap',
      content:
        'Güncel Toraks BT ile ön mediasten kitlesi (Timoma) ve trakea/PA/SVC basısı (AMMS) dışlanmadan genel anesteziye başlama! Kronik Prednizolon kullanan hastalarda perioperatif stres doz IV Hidrokortizon uygula; Azatiyoprin/Mikofenolat/Takrolimus/Ekulizumab/Efgartigimod gibi immünoterapiler kesilmez (not: yeni yüksek doz steroid başlangıcı ilk 1–2 haftada geçici paradoksal MG kötüleşmesi yapabilir!).',
    },
    {
      number: 6,
      title: 'Ekstübasyonu ve Post-Op Solunum Riskini Proaktif Yönet (Miyastenik vs Kolinerjik Kriz)',
      content:
        'Volatil ajanlar nöromusküler kavşağı deprese ettiği için uyanmada tamamen yıkanmalı (Propofol TIVA bu açıdan üstündür!), normotermi ve normal elektrolit (K⁺, Ca²⁺) sağlanmalı ve kantitatif TOFR ≥ 0,95 doğrulanmalıdır. Pre-op bulber semptom, FVC < %50–60, yakın kriz öyküsü, anti-MuSK (+) veya açık transsternal timektomi varsa post-op YBÜ yatağı önceden ayrılmalıdır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Nöromusküler İletim ve Derlenme (En Kritik Hedef)',
      direction: 'up',
      target: 'Mümkünse NMB’siz · Kullanıldıysa bazal TOF + TOFR ≥ 0,95 (Sugammadeks!) · Normotermi (> 36 °C)',
      rationale:
        'Hipotermi ve en hafif rezidüel blok nöromusküler güvenlik marjını çökertip postoperatif solunum yetmezliğine yol açar.',
    },
    {
      parameter: 'Solunum Rezervi ve Ekstübasyon Kriterleri',
      direction: 'up',
      target: 'FVC ≥ 15–20 mL/kg · MIP ≥ 25–30 cmH₂O · Etkili öksürük / yutma · SpO₂ ≥ %95',
      rationale:
        'Bulber güçsüzlük veya yetersiz vital kapasite varlığında erken ekstübasyon hızla reentübasyon ve aspirasyon pnömonisiyle sonuçlanır.',
    },
    {
      parameter: 'Elektrolit ve Sıvı Dengesi (Mg²⁺ Yasağı!)',
      direction: 'stable',
      target: 'IV MgSO₄ KESİNLİKLE ✕ · K⁺ 3,8–4,8 mEq/L · İyonize Ca²⁺ normal',
      rationale:
        'Hipermagnezemi presinaptik ACh salınımını durdurur; hipokalemi ve hipokalsemi ise kas güçsüzlüğünü derinleştirir.',
    },
    {
      parameter: 'Steroid Stres Yanıtı (Kronik Prednizolon Kullananlarda)',
      direction: 'stable',
      target: 'Cerrahi strese göre IV Hidrokortizon (50–100 mg indüksiyon + 25–50 mg 8 saatte bir)',
      rationale:
        'MG hastalarının büyük kısmı uzun süreli steroid kullandığından HPA eksen baskılanması ve adrenal kriz riski yüksektir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'IV Magnezyum Sülfat (MgSO₄) — Mutlak Kontrendikasyon',
        detail:
          'Presinaptik kalsiyum girişini engelleyerek ACh salınımını durdurur ve dakikalar içinde ağır miyastenik kriz / solunum arresti oluşturur (preeklampsi/eklampside bile yasaktır!).',
        alternative: 'Preeklampsi nöbet profilaksisinde Levetirasetam veya Fenitoin; aritmi/analjezide Mg²⁺ içermeyen ajanlar.',
      },
      {
        agent: 'Florokinolonlar (Siprofloksasin, Levofloksasin, Moksifloksasin) — FDA Kara Kutu Uyarısı',
        detail:
          'Doğrudan nöromusküler kavşak blokajı yaparak yaşamı tehdit eden MG alevlenmesi ve solunum yetmezliği tetikler.',
        alternative: 'Beta-laktamlar (Sefazolin, Seftriakson, Piperasilin-Tazobaktam) veya Vankomisin.',
      },
      {
        agent: 'Aminoglikozidler (Gentamisin, Amikasin, Tobramisin) ve Makrolidler (Azitromisin, Klaritromisin) / Polimiksin',
        detail:
          'Presinaptik ve postsinaptik nöromusküler iletimi baskılayarak akut miyastenik kriz ve uzamış postoperatif ventilasyona yol açar.',
        alternative: 'Sefazolin (cerrahi profilaksi), Beta-laktamlar veya Vankomisin.',
      },
      {
        agent: 'Ester Grubu Lokal Anestezikler (Prokain, Kloroprokain, Tetrakain) — Piridostigmin Alanlarda',
        detail:
          'Piridostigmin plazma kolinesterazını inhibe ettiği için ester lokal anesteziklerin metabolizması yavaşlar ve sistemik toksisite (LAST) riski artar.',
        alternative: 'Amid grubu lokal anestezikler (Ropivakain, Bupivakain, Lidokain — azaltılmış güvenli dozda!).',
      },
      {
        agent: 'Süksinilkolin ve Standart Tam Doz Non-Depolarizan NMB’ler',
        detail:
          'Süksinilkolin’de direnç + Piridostigmin etkisiyle uzamış Faz II blok; tam doz Roküronyum/Veküronyum/Sisatrakuryum’da ise saatlerce süren derin paralizi gelişir.',
        alternative: 'NMB’siz Propofol + Remifentanil TIVA veya zorunluysa %10–25 doz Roküronyum + bazal TOF + Sugammadeks.',
      },
    ],
    caution: [
      {
        agent: 'Volatil İnhalasyon Anestezikleri (Sevofluran, Desfluran, İzofluran)',
        detail:
          'Doza bağımlı nöromusküler kavşak depresyonu yapar — indüksiyonda NMB’siz entübasyonu kolaylaştırsa da ekstübasyon öncesi tamamen yıkanmazsa kas güçsüzlüğünü uzatır (Propofol + Remifentanil TIVA kavşağı etkilemediği için çok temizdir!).',
      },
      {
        agent: 'Neostigmin (NMB Döndürme Ajanı Olarak)',
        detail:
          'Halihazırda Piridostigmin kullanan MG hastasında ek Neostigmin aşırı asetilkolin birikimiyle KOLİNERJİK KRİZ ve paradoksal kas güçsüzlüğü/bronkore oluşturabilir → Roküronyum döndürmede Sugammadeks açık ara üstündür!',
      },
      {
        agent: 'Beta-Blokerler, Kalsiyum Kanal Blokerleri, Lityum ve Eski Hiperozmolar İyotlu Kontrastlar',
        detail:
          'Nöromusküler iletimi zayıflatıp MG semptomlarını artırabilirler; yalnızca kesin kardiyak endikasyonda ve en kısa etkili ajanla (ör. titre Esmolol) yakın izlem altında kullanılır.',
      },
      {
        agent: 'Benzodiazepinler ve Uzun Etkili Opioidler',
        detail:
          'Kısıtlı solunum ve bulber rezervde hızlı hipoventilasyon, hiperkapni ve aspirasyon riskini artırır → rutin ağır premedikasyondan kaçın, Remifentanil + multimodal rejyonal/non-opioid analjezi seç!',
      },
    ],
    preferred: [
      {
        agent: 'Propofol + Remifentanil TIVA (NMB’siz Genel Anestezi — 1. Tercih)',
        detail:
          'Nöromusküler kavşağı deprese etmez, hızlı ve tam derlenme sağlar ve rezidüel kas güçsüzlüğü riskini en aza indirir.',
      },
      {
        agent: 'Düşük Doz Roküronyum (%10–25) + Kantitatif TOF + Sugammadeks (NMB veya RSI Zorunluysa)',
        detail:
          'Sugammadeks Piridostigmin ile etkileşmeden ve kolinerjik kriz riski yaratmadan Roküronyum’u doğrudan kapsüller (TOFR ≥ 0,95).',
      },
      {
        agent: 'Amid Grubu Lokal Anesteziklerle Rejyonal / Nöraksiyel Anestezi (Uygun Cerrahilerde)',
        detail:
          'Genel anestezi ve NMB ihtiyacını ortadan kaldırır; yüksek torakal motor bloktan (solunum kaslarını zayıflatır!) ve frenik bloktan (interskalen/supraklaviküler!) kaçınarak uygulanır.',
      },
      {
        agent: 'Sefazolin / Beta-Laktamlar veya Vankomisin (Cerrahi Antibiyotik Profilaksisi)',
        detail:
          'Nöromusküler kavşak üzerinde blokaj etkisi olmayan güvenli antibiyotiklerdir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Piridostigmin (Mestinon — Antikolinesteraz)',
        action: 'continue',
        actionLabel: 'ORTA–AĞIR MG’DE AMELİYAT SABAHI DEVAM ET (PARENTERAL DÖNÜŞÜMÜ BİL)',
        timing: 'Sabah dozu az suyla verilir. Oral alamayacaksa: 60 mg PO Piridostigmin ≈ 2 mg IV Piridostigmin ≈ 0,5 mg IV/IM Neostigmin (yavaş/bölünmüş; gerekirse Glikopirolat ekle).',
        rationale: 'Kesilmesi akut miyastenik alevlenme ve ekstübasyon başarısızlığına yol açar; Sugammadeks ile güvenle uyumludur.',
      },
      {
        drugClass: 'Kronik Kortikosteroidler (Prednizolon / Metilprednizolon)',
        action: 'stress_dose',
        actionLabel: 'KESME — CERRAHİ STRESE GÖRE IV HİDROKORTİZON STRES DOZU VER',
        timing: 'Sabah dozu sürdürülür ve orta–büyük cerrahilerde indüksiyonda 50–100 mg IV Hidrokortizon (+ 24–48 sa devam) eklenir.',
        rationale: 'HPA eksen baskılanmasına bağlı perioperatif adrenal krizi ve MG alevlenmesini önler.',
      },
      {
        drugClass: 'İmmünosüpresifler ve Hedefe Yönelik Biyolojikler (Azatiyoprin, Mikofenolat, Takrolimus, Ekulizumab, Ravulizumab, Efgartigimod)',
        action: 'continue',
        actionLabel: 'KESME — NÖROLOJİ KOORDİNASYONU İLE DEVAM ET',
        timing: 'Perioperatif dönemde rutin olarak sürdürülür (kompleman inhibitörü Ekulizumab/Ravulizumab alanlarda meningokok aşı/enfeksiyon uyanıklığı!).',
        rationale: 'Ani kesilmesi haftalar içinde ağır MG relapsına yol açar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Kontrolsüz MGFA Sınıf IIIb–V (Aktif Bulber Güçsüzlük, Yakın Miyastenik Kriz veya FVC < %50–60)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — ÖNCE IVIG / PLEX İLE OPTİMİZE ET',
      detail:
        'Büyük elektif cerrahi (özellikle timektomi!) öncesinde nöroloji tarafından IVIG veya Plazmaferez (PLEX) ile maksimum kas gücü ve solunum stabilitesi sağlanmalıdır.',
    },
    {
      condition: 'Preoperatif Toraks BT Görülmemiş Olması (Olası Timoma / Ön Mediasten Kitlesi Dışlanmamış)',
      decision: 'defer',
      decisionLabel: 'TORAKS BT DEĞERLENDİRİLENE DEK ERTELE',
      detail:
        'MG hastalarının %10–15’inde Timoma vardır; gizli ön mediasten kitlesi indüksiyonda ani hava yolu/damar çöküşü (AMMS) yaratabilir.',
    },
    {
      condition: 'Aktif Enfeksiyon, Hipokalemi veya Yeni Yüksek Doz Steroid Başlangıcının İlk 2 Haftası',
      decision: 'defer',
      decisionLabel: 'STABİLİZASYONA DEK ERTELE',
      detail:
        'Enfeksiyon en sık miyastenik kriz tetikleyicisidir; yeni yüksek doz steroid başlangıcı ise ilk 7–14 günde paradoksal güçsüzlük yapabilir.',
    },
    {
      condition: 'Stabil MGFA Sınıf I–IIIa (Enfeksiyonsuz, Toraks BT Temiz/Planlanmış, İlaçları Optimize)',
      decision: 'proceed',
      decisionLabel: 'NMB-KORUYUCU VE YASAKLI İLAÇ KALKANIYLA DEVAM',
      detail:
        'Sabah Piridostigmin, NMB’siz TIVA veya %10–25 Roküronyum + bazal TOF + Sugammadeks ve güvenli antibiyotikle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'MGFA sınıfını, hastalık süresini, antikor tipini (anti-AChR vs anti-MuSK — MuSK pozitiflerde bulber kriz riski çok yüksektir ve Piridostigmin yanıtı zayıftır!), geçmiş miyastenik kriz/entübasyon öyküsünü ve günlük Piridostigmin dozunu (> 750 mg/gün yüksek risk!) sorgula.',
        'Bulber ve solunum kaslarını muayene et: Pitozis, diplopi, ses kısıklığı/nazal konuşma, yutma güçlüğü, öksürük gücü, boyun fleksiyon gücü ve tek nefeste 20’ye kadar sayma.',
        'Eşlik eden otoimmün hastalıkları (hipotiroidi/hipertiroidi, romatoid artrit, SLE) ve kronik steroid/immünoterapi kullanımını kaydet.',
        'Ameliyatı tercihen günün İLK VAKASI olarak planla (MG hastalarında kas gücü sabah en iyidir, gün ilerledikçe ve açlık uzadıkça yorulma artar!).',
      ],
      diagnosticsAndLabs: [
        'Toraks BT (Zorunlu Tarama!): Timoma (%10–15) varlığı, boyutu ve trakea/pulmoner arter/SVC basısı (AMMS) değerlendirmesi.',
        'Orta–Ağır veya Bulber MG’de SFT (FVC < 2,9 L veya < %50–60, MIP < 30 cmH₂O yüksek post-op ventilasyon göstergesi!) ve oda havası SpO₂ (+ sınırda olguda AKG).',
        '12 Derivasyonlu EKG (nadir miyokardit/iletim bloğu — özellikle Timoma’da) ve elektrolitler (K⁺, Ca²⁺, Mg²⁺!), TSH/serbest T4, hemogram.',
        'Yakın zamanda Plazmaferez (PLEX) yapıldıysa PT/INR, aPTT, fibrinojen ve iyonize Ca²⁺ kontrol et!',
      ],
      optimizationAndConsults: [
        'Nöroloji Konsültasyonu: MGFA IIIb–IV veya açık timektomi öncesi 5 günlük IVIG veya PLEX ile "zirve güç" optimizasyonu; Piridostigmin ve stres doz steroid şeması netleştirilir.',
        'Gerekli tüm servis/ameliyathane ekibine "MG YASAKLI İLAÇ LİSTESİ" (MgSO₄, Florokinolon, Aminoglikozid, Makrolid, Ester LA, Süksinilkolin) yazılı olarak bildirilir.',
        'Yüksek riskli olgularda (bulber semptom, FVC < %50, anti-MuSK +, açık transsternal timektomi) post-op YBÜ yatağı önceden ayrılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun Cerrahilerde 1. Tercih — Amid Lokal Anestezikli Rejyonal / Düşük Seviyeli Nöraksiyel Anestezi: NMB ve genel anestezi ihtiyacını sıfırlar (frenik siniri bloke eden interskalen/supraklaviküler blok ve yüksek torakal motor blok ✕!).',
        'Genel Anestezi Gerektiğinde — 1. Tercih NMB’siz Propofol + Remifentanil TIVA: Nöromusküler kavşağı hiç etkilemeden pürüzsüz entübasyon ve hızlı uyanma sağlar.',
        'Timektomi (VATS / Robotik): Çift lümenli tüp (DLT) veya bronş blokeri yerleştirmesi NMB’siz derin TIVA + topikal Lidokain ile ya da minimal (%10–25) Roküronyum + bazal TOF + Sugammadeks ile yapılabilir; VATS/robotik yaklaşım açık sternotomiye göre post-op ventilasyon ihtiyacını dramatik azaltır.',
      ],
      monitoringAndAccess: [
        'İndüksiyon Öncesi Bazal Kantitatif TOF Monitörizasyonu (NMB planlanıyorsa ZORUNLU! — MG hastalarının bazal TOFR değeri zaten < 0,90 olabilir; bazali bilmeden derlenme değerlendirilemez!).',
        'Standart ASA monitörizasyonu + vücut ısısı + aktif ısıtma (hipotermi nöromusküler blokajı belirgin derinleştirir!); büyük cerrahi/timoma/ağır MG’de invaziv arter.',
        'Anestezi masasında çekili Sugammadeks, Atropin ve (Ester içermeyen) güvenli ilaçlar; MgSO₄ kesinlikle masada bulundurulmaz!',
      ],
      airwayManagement: [
        'Timoma varsa önce AMMS kurallarına göre (spontan solunum / kurtarıcı pozisyon) hava yolu planla!',
        'Bulber güçsüzlüğü olan MG hastasında aspirasyon riski yüksektir; RSI gerekirse Süksinilkolin ✕ → düşük–orta doz Roküronyum (el altında Sugammadeks) veya derin Propofol + Remifentanil kullan.',
        'İnce çaplı atravmatik entübasyon ve nazik orofaringeal aspirasyon (Piridostigmin kaynaklı artmış sekresyonlar olabilir!).',
      ],
      inductionAndMaintenance: [
        'Rutin ağır benzodiazepin premedikasyonundan kaçın; sabah Piridostigmin ve (kronik steroidde) IV Hidrokortizon stres dozunu ver.',
        'Propofol + Remifentanil TIVA ile idame et (Sevofluran kullanıldıysa ekstübasyondan yeterince önce kesip tam yıkanmasını bekle!).',
        'Cerrahi profilakside Sefazolin / Beta-laktam veya Vankomisin kullan (Aminoglikozid/Florokinolon/Makrolid ✕!).',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Akciğer koruyucu ventilasyon (VT 6–8 mL/kg PBW, PEEP 5 cmH₂O, normokapni); hipotermi ve asidozdan kesinlikle kaçın.',
        'Sıvı ve Elektrolit: Dengeli kristalloid ile övolemi; K⁺ ve Ca²⁺ normal aralıkta tutulur; kesinlikle magnezyum içeren IV takviye verilmez!',
      ],
      emergenceAndExtubation: [
        'EKSTÜBASYON KURALLARI (TAVİZSİZ!): (1) Tam uyanık ve komutlara uyan; (2) Normotermik (> 36 °C); (3) Kantitatif TOFR ≥ 0,95 (Roküronyum verildiyse mutlaka Sugammadeks ile — Neostigmin kolinerjik kriz riski taşır!); (4) Yeterli spontan vital kapasite (FVC ≥ 15 mL/kg), güçlü öksürük ve 5 sn baş kaldırma!',
        'Kriterler karşılanmıyorsa veya intraoperatif solunum yorgunluğu görülürse ameliyathanede ekstübe etme — entübe şekilde YBÜ’ye al!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta–ağır MG (MGFA III–IV), bulber semptom, anti-MuSK (+), FVC < %50–60, açık transsternal timektomi veya intra-op NMB kullanılmış hastalar en az 24 saat YBÜ / ara YBÜ’de seri yatak başı FVC ve yutma/öksürük takibi altında izlenir.',
        'Geç başlangıçlı postoperatif solunum yorgunluğu ve miyastenik kriz ilk 24–72 saat içinde gelişebilir — erken uyarı belirtileri (ses kısıklığı, yutma zorluğu, ortopne, taşipne, tek nefeste sayım düşüşü) için uyanık ol!',
      ],
      analgesiaStrategy: [
        'Opioid koruyucu multimodal analjezi: IV Parasetamol + (böbrek/mide uygunsa) NSAİİ + Amid lokal anestezikli yara infiltrasyonu / plevradan uzak blok (torakotomi/VATS’ta ESP veya düşük konsantrasyonlu Amid torakal epidural). Aşırı opioid solunum depresyonu ve aspirasyon yapar!',
      ],
      delayedComplicationsAndResumeMeds: [
        'Piridostigmin’i oral alım başlar başlamaz kesintisiz sürdür (oral alamıyorsa 60 mg PO ≈ 2 mg IV Piridostigmin veya 0,5 mg IV Neostigmin eşdeğeriyle devam et); ancak ekstübasyon sonrası aşırı sekresyon/bradikardi/fasikülasyon görülürse kolinerjik fazlalık açısından dozu nörolojiyle değerlendir!',
        'Postoperatif yeni enfeksiyon gelişirse kesinlikle Florokinolon, Aminoglikozid veya Makrolid başlanmaması servis/YBÜ order’ına büyük harflerle yazılır!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'mg-nmb-paradox-vs-gbs',
      title: 'NMB Paradoksu: Non-Depolarizan Aşırı Duyarlılık vs Süksinilkolin Direnci (ve GBS Farkı!)',
      badge: 'Sınav & Klinik Altın',
      tone: 'rose',
      items: [
        'Non-Depolarizan NMB (Roküronyum · Veküronyum · Sisatrakuryum): Postsinaptik AChR kaybı nedeniyle AŞIRI DUYARLILIK! Standart dozun %10–25’i bile tam blok yapar → 1. tercih NMB’siz TIVA; zorunluysa bazal TOF + %10–25 Roküronyum + Sugammadeks (TOFR ≥ 0,95).',
        'Süksinilkolin (MG vs GBS Farkı!): GBS’de ekstrajonksiyonel AChR artışı nedeniyle ÖLÜMCÜL HİPERKALEMİ yaparken; MG’de azalmış postsinaptik reseptör nedeniyle DİRENÇ (ED95 ~2–2,5 kat yüksek) ve Piridostigmin’in kolinesteraz inhibisyonuyla UZAMIŞ FAZ II BLOK gelişir → her iki hastalıkta da RSI için Roküronyum + Sugammadeks tercih edilir!',
        'Sugammadeks Neden Devrim Yarattı?: Eskiden Neostigmin ile döndürme yapılırken hastanın zaten aldığı Piridostigmin üstüne binerek kolinerjik kriz (bronkore, bradikardi, paradoksal felç) gelişebiliyordu; Sugammadeks kolinerjik sisteme hiç dokunmadan Roküronyum’u saniyeler içinde tam bağlar!',
      ],
    },
    {
      id: 'mg-forbidden-drugs',
      title: 'MG’de Kesin Yasaklı İlaçlar Kartı & Güvenli Alternatifler',
      badge: 'İlaç Güvenliği',
      tone: 'amber',
      items: [
        'KESİN YASAK: IV Magnezyum Sülfat (MgSO₄ — preeklampside bile YASAK!), Florokinolonlar (Siprofloksasin, Levofloksasin, Moksifloksasin), Aminoglikozidler (Gentamisin, Amikasin), Makrolidler (Azitromisin, Klaritromisin), Polimiksin/Kolistin ve Ester lokal anestezikler (Piridostigmin alanlarda!).',
        'DİKKAT / KAÇIN: Beta-blokerler, kalsiyum kanal blokerleri, kinin/kinidin/prokainamid, lityum, yüksek doz yeni steroid başlangıcı (ilk 2 hafta paradoksal alevlenme!) ve eski hiperozmolar iyotlu kontrastlar.',
        'GÜVENLİ ALTERNATİFLER: Sefazolin / Beta-laktamlar / Vankomisin (antibiyotik); Amid lokal anestezikler (Ropivakain, Bupivakain, Lidokain); Propofol + Remifentanil TIVA; Roküronyum (%10–25) + Sugammadeks; Preeklampside Levetirasetam / Fenitoin!',
      ],
    },
    {
      id: 'mg-pyridostigmine-musk-thymoma',
      title: 'Piridostigmin Parenteral Dönüşüm Kuralı, Anti-MuSK ve Timoma (AMMS)',
      badge: 'İlaç & Fenotip',
      tone: 'indigo',
      items: [
        'Piridostigmin Eşdeğerlik Kuralı (Oral Alamayan Hastada): Oral Piridostigmin 60 mg ≈ IV Piridostigmin 2 mg (1:30 oranı!) ≈ IV/IM Neostigmin 0,5 mg (1:120 oranı!). Aşırı sekresyon/bradikardi olursa Glikopirolat eklenir.',
        'Anti-MuSK Pozitif MG (%5–8): Klasik anti-AChR’den farklı olarak belirgin bulber/faringeal/solunum tutulumu sıktır, Piridostigmin’e yanıt zayıf hatta kolinerjik yan etkilerle kötüleşme olabilir → aşırı antikolinesteraz doz artışından kaçın, erken YBÜ/PLEX planla!',
        'Timoma (%10–15): Her MG hastasında pre-op Toraks BT’de ön mediasten kitlesi ve trakea/PA/SVC basısı (AMMS) taranmalıdır.',
      ],
    },
    {
      id: 'mg-thymectomy-obstetric',
      title: 'Timektomi (VATS vs Transsternal), Leventhal Kriterleri ve Obstetrik MG',
      badge: 'Cerrahi & Obstetrik',
      tone: 'sky',
      items: [
        'Post-Op Ventilasyon Tahmini: Klasik Leventhal kriterleri (hastalık süresi > 6 yıl, kronik akciğer hastalığı, Piridostigmin > 750 mg/gün, FVC < 2,9 L) yanında modern pratikte en güçlü belirteçler pre-op bulber güçsüzlük, yakın kriz öyküsü, FVC < %50–60, anti-MuSK (+) ve açık transsternal timektomidir (VATS/robotik timektomi post-op ventilasyon ihtiyacını belirgin düşürür!).',
        'Obstetrik MG ve Preeklampsi: Doğumun 1. evresi (düz kas — uterus) MG’den ETKİLENMEZ, ancak 2. evrede (çizgili kas — ıkınma) yorulma gelişir → erken Amid lokal anestezikli epidural analjezi + yardımlı 2. evre idealdir! Preeklampsi/eklampside MgSO₄ KESİNLİKLE YASAKTIR → nöbet profilaksisinde Levetirasetam veya Fenitoin, hipertansiyonda Labetalol/Hidralazin/Nikardipin dikkatle titre edilir.',
        'Geçici Neonatal Miyastenia Gravis (%10–20): Maternal IgG anti-AChR antikorlarının plasentadan geçişi nedeniyle yenidoğanların %10–20’sinde ilk 24–72 saatte hipotoni, emme/yutma güçlüğü ve solunum yetmezliği gelişebilir → yenidoğan ekibi doğum öncesi mutlaka haberdar edilmelidir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Postoperatif / Akut Solunum Yetmezliği: Miyastenik Kriz vs Kolinerjik Kriz Ayırımı ve Yönetimi',
    subtitle: 'Akut Bulber / Solunumsal Güçsüzlük + Hiperkapni / Desatürasyon — Önce Hava Yolunu Güvenceye Al!',
    triggers: [
      'Miyastenik Kriz: Cerrahi stres, enfeksiyon, Piridostigmin kesilmesi, yasaklı ilaç (MgSO₄ / Florokinolon / Aminoglikozid) veya yeni yüksek doz steroid başlangıcı',
      'Kolinerjik Kriz: Aşırı Piridostigmin dozu veya Piridostigmin üstüne yüksek doz Neostigmin uygulanması',
    ],
    recognition: [
      'Miyastenik Kriz: İlerleyen pitozis, disfaji, zayıf öksürük, FVC < 15–20 mL/kg, MIP < 25–30 cmH₂O, taşipne, taşikardi, normal/geniş pupiller ve sıklıkla ateş/enfeksiyon veya yasaklı ilaç öyküsü.',
      'Kolinerjik Kriz: Kas güçsüzlüğü ve fasikülasyonlara eşlik eden belirgin SLUDGE muskarinik bulguları — miyozis (toplu iğne pupiller!), aşırı salivasyon/bronkore, terleme, bradikardi, lakrimasyon ve karın krampı/ishal!',
    ],
    immediateSteps: [
      '1. ÖNCE HAVA YOLUNU VE OKSİJENASYONU GÜVENCEYE AL (TARİHSEL TENSİLON / EDROFONYUM TESTİ YAPMA!): FiO₂ %100 ver, bulber güçsüzlük veya FVC < 15–20 mL/kg / yorgunluk varsa vakit kaybetmeden kontrollü endotrakeal entübasyon yap (Süksinilkolin ✕ — Propofol + Remifentanil veya düşük doz Roküronyum)!',
      '2. KOLİNERJİK KRİZ DÜŞÜNÜLÜYORSA (Miyozis · Bronkore · Bradikardi · Fasikülasyon): Tüm antikolinesterazları (Piridostigmin / Neostigmin) DERHAL KES ve muskarinik bronkore/bradikardi için IV Atropin 0,5–1 mg (gerekirse tekrar) uygula; mekanik ventilasyon altında nikotinik toparlanmayı bekle.',
      '3. MİYASTENİK KRİZ DÜŞÜNÜLÜYORSA: Tetikleyiciyi derhal durdur (yanlışlıkla verilen MgSO₄ varsa IV Kalsiyum Glukonat %10 10–20 mL yavaş vererek Mg²⁺’yi antagonize et! Yasaklı antibiyotiği kes!), mekanik ventilasyona alınca geçici "ilaç tatili" (Piridostigmin’i keserek sekresyonları azaltıp AChR duyarlılığını toparlamak!) ve acil nörolojiyle IVIG veya Plazmaferez (PLEX) başlat!',
      '4. YBÜ TRANSFERİ: Tüm miyastenik/kolinerjik kriz hastaları YBÜ’de seri FVC/MIP, enfeksiyon tedavisi (güvenli beta-laktamlarla!) ve immünoterapi altında izlenir.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Hava Yolu Krizi (CICO) Acil Protokolünü Aç',
  },
  quickChecklist: [
    'MGFA sınıfı, antikor tipi (anti-AChR vs anti-MuSK), günlük Piridostigmin dozu ve pre-op Toraks BT (Timoma %10–15!) kontrol edildi.',
    'Yasaklı ilaç kalkanı doğrulandı: IV MgSO₄ ✕, Florokinolon ✕, Aminoglikozid ✕, Makrolid ✕, Ester LA ✕ (Sefazolin ve Amid LA hazır!).',
    'Ameliyat sabahı Piridostigmin (orta–ağır MG’de devam) ve kronik steroidde stres doz IV Hidrokortizon uygulandı; vaka günün ilk saatine planlandı.',
    'Anestezi planı: NMB’siz Propofol + Remifentanil TIVA (veya Amid rejyonal); NMB zorunluysa indüksiyon öncesi bazal kantitatif TOF + %10–25 Roküronyum + hazır Sugammadeks!',
    'Süksinilkolin plan dışı bırakıldı; normotermi (> 36 °C) ve normal K⁺/Ca²⁺ sağlandı.',
    'Ekstübasyon öncesi TOFR ≥ 0,95, tam uyanıklık, etkili öksürük/yutma doğrulandı; yüksek riskte (bulber, FVC < %50, MuSK +, açık timektomi) post-op YBÜ yatağı hazır.',
  ],
  contextualLinks: [
    {
      label: 'Mediastinal Kitleler — Timoma & AMMS (%10–15 Birliktelik)',
      href: '#arac=comorbidities&sub=mediastinal-masses',
      badge: 'Komorbidite',
    },
    {
      label: 'Guillain-Barré Sendromu (Nöromusküler & Süksinilkolin Farkı)',
      href: '#arac=comorbidities&sub=guillain-barre-syndrome',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Duchenne Musküler Distrofi — DMD (ORPHA:98896 · AIR & Saf TIVA)',
      href: '#arac=comorbidities&sub=duchenne-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Okülofaringeal MD — OPMD (ORPHA:270 · Pitozis & Disfaji Ayırıcı Tanı)',
      href: '#arac=comorbidities&sub=oculopharyngeal-muscular-dystrophy',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Akut Solunum Yetmezliği (Nöromusküler Hipoventilasyon)',
      href: '#arac=comorbidities&sub=acute-respiratory-failure',
      badge: 'Komorbidite',
    },
    {
      label: 'Hava Yolu Krizi (CICO — Acil Protokol)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Preoperatif Pulmoner Risk & Solunum Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-op Modül',
    },
    {
      label: 'Roküronyum (%10–25 Düşük Doz Titrasyon & RSI)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks (Kolinerjik Krizsiz Tam NMB Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Atropin (Kolinerjik Kriz Bronkore / Bradikardi Tedavisi)',
      href: '#tedavi=atropine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Narayanaswami P, Sanders DB, Wolfe G, et al. International Consensus Guidance for Management of Myasthenia Gravis: 2020 Update. Neurology. 2021;96(3):114-122.',
      type: 'guideline',
      note: 'MGFA uluslararası uzlaşı: anti-AChR/anti-MuSK yönetimi, timektomi (MGTX), immünoterapi, ekulizumab/efgartigimod ve gebelik/kriz yönetimi.',
    },
    {
      citation:
        'Orphanet (ORPHA:589) & OrphanAnesthesia — Anaesthesia recommendations for Myasthenia gravis.',
      type: 'orphan',
      note: 'NMB’siz TIVA, %10–25 Roküronyum + Sugammadeks, yasaklı antibiyotik/MgSO₄ listesi, Piridostigmin parenteral dönüşümü ve post-op YBÜ kriterleri.',
    },
    {
      citation:
        'Leventhal SR, Orkin FK, Hirsh RA. Prediction of the need for postoperative mechanical ventilation in myasthenia gravis. Anesthesiology. 1980;53(1):26-30 & Blichfeldt-Lauridsen L, Hansen BD. Anesthesia and myasthenia gravis. Acta Anaesthesiol Scand. 2012;56(1):17-22.',
      type: 'trial',
      note: 'Klasik Leventhal skorlaması, modern VATS timektomi derlenmesi, Sugammadeks üstünlüğü ve Piridostigmin sabah devamı kanıtları.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Myasthenia Gravis, Neuromuscular Blockers & Thymectomy.',
      type: 'textbook',
      note: 'Non-depolarizan aşırı duyarlılık, Süksinilkolin direnci/Faz II blok, Amid vs Ester LA ve miyastenik vs kolinerjik kriz ayırımı.',
    },
  ],
};
