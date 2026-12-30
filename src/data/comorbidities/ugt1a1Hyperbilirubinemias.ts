import { ComorbidityDefinition } from '../../types/comorbidities';

export const ugt1a1Hyperbilirubinemias: ComorbidityDefinition = {
  id: 'ugt1a1-hyperbilirubinemias',
  name: 'Kalıtsal Ankonjuge Hiperbilirubinemiler — Crigler-Najjar (Tip I–II) ve Gilbert Sendromu (Kernikterus Koruması, Albümin Bağlanma & UGT1A1)',
  englishName: 'Crigler-Najjar & Gilbert Syndromes',
  shortCode: 'Crigler-Najjar & Gilbert',
  category: 'hepatobilier_gis',
  categoryName: 'Hepatobilier & GİS',
  secondaryCategories: ['norolojik_noromuskuler'],
  isOrphan: true,
  orphaCode: 'ORPHA:205',
  aliases: [
    'Crigler-Najjar Syndrome',
    'Crigler-Najjar Sendromu',
    'Crigler-Najjar Tip 1',
    'Crigler-Najjar Tip 2',
    'Arias Sendromu',
    'Gilbert Syndrome',
    'Gilbert Sendromu',
    'UGT1A1',
    'Ankonjuge Hiperbilirubinemi',
    'İndirekt Hiperbilirubinemi',
    'Kernikterus',
    'Bilirubin Ensefalopatisi',
    'Dubin-Johnson Sendromu',
    'Rotor Sendromu',
    'ORPHA:205',
    'ORPHA:79234',
    'ORPHA:79235',
  ],
  tags: [
    {
      label: 'Crigler-Najjar Tip I (%0 UGT1A1): Kernikterus Riski → Seftriakson, NSAİİ, Sülfonamid, Furosemid & Uzun Propofol Lipiti ✕!',
      tone: 'rose',
    },
    {
      label: 'Serbest Bilirubini Artıran 5 Tetikleyiciye Sıfır Tolerans: Açlık / Hipoglisemi · Asidoz · Hipoksi · Hipotermi · Hipoalbüminemi!',
      tone: 'amber',
    },
    {
      label: 'Tip I: Kesintisiz Fototerapi & %20 Albümin / Plazmaferez · Tip II (Arias): Fenobarbital Devam (CYP450 → TOF!) · Gilbert: Benign!',
      tone: 'indigo',
    },
    {
      label: 'Güvenli Rejim: Sevofluran / Desfluran + Remifentanil + Sisatrakuryum + Erken IV Dekstroz · ORPHA:205 · OrphanAnesthesia',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia · Orphanet (ORPHA:205) · EASL · Stoelting’s 8e',
  summary:
    'Crigler-Najjar Sendromu (Tip I’de %0, Tip II / Arias sendromunda < %10 enzim aktivitesi · ORPHA:205) ve Gilbert Sendromu (~%30 aktivite, toplumun %3–10’unda benign), karaciğerde indirekt bilirubini konjuge eden UGT1A1 enziminin kalıtsal eksiklik spektrumudur. Gilbert sendromunda kısa açlık, IV dekstroz ve postoperatif benign sarılığın hemoliz/hepatitten ayrılması yeterliyken; Crigler-Najjar sendromunda albüminden bilirubini kovan ilaçların yasaklanması, asidoz/hipoksi/açlık/hipoterminin sıfırlanması, fototerapinin ve Fenobarbital’in kesilmemesi ölümcül kernikterusu (bilirubin ensefalopatisi) önler.',
  redFlagBanner: {
    title: 'Crigler-Najjar (ORPHA:205) ve Gilbert Sendromunda 5 Kritik Anestezi Tuzağı',
    message:
      '1) Albüminden bilirubini kovan ilaçlar (Crigler-Najjar’da MUTLAK ✕): Seftriakson, NSAİİ’ler/salisilatlar (İbuprofen, Aspirin, Ketorolak), sülfonamidler, Furosemid ve uzun süreli yüksek doz Propofol lipit emülsiyonu serbest bilirubini fırlatarak akut kernikterus tetikler. 2) Serbest bilirubini ve kan-beyin bariyeri geçirgenliğini artıran 5 fizyolojik tetikleyici: Uzun açlık/hipoglisemi, asidoz (respiratuvar veya metabolik), hipoksi/hiperkapni, hipotermi ve hipoalbüminemi beyne bilirubin geçişini keskin biçimde artırır; günün ilk vakası, erken IV %5–10 Dekstrozlu sıvı, kesin normokapni/normotermi ve gerekirse %20 Albümin infüzyonu şarttır. 3) Fototerapi ve Fenobarbital’in kesilmesi: Tip I Crigler-Najjar hastalarının günlük 10–14 saatlik mavi LED fototerapisi cerrahi sonrası PACU/YBÜ’de derhal sürdürülür; Tip II (Arias) hastalarında kronik Fenobarbital ameliyat sabahı asla kesilmez (ancak güçlü CYP450 indüksiyonu steroid NMB süresini kısaltır → TOF!). 4) Organ bağımsız güvenli anestezi seçimi: Hem Gilbert hem Crigler-Najjar’da hepatik glukuronidasyon gerektirmeyen Sevofluran/Desfluran, Remifentanil (plazma esterazı) ve Sisatrakuryum (Hoffman eliminasyonu) en güvenli temeldir; Crigler-Najjar’da Seftriakson yerine Sefuroksim veya Ampisilin-Sulbaktam seçilir. 5) Gilbert sendromunda yanlış tanı ve gereksiz erteleme: Gilbert’te açlık ve cerrahi stresle indirekt bilirubinin 2–5 mg/dL’ye çıkması benigndir ve elektif cerrahiyi ertelettirmez; ancak postoperatif sarılıkta gerçek hemoliz, hepatit veya safra yolu hasarı mutlaka dışlanmalıdır.',
  },
  cockpitHighlights: [
    {
      label: 'Kernikterus Yasakları',
      value: 'Seftriakson · NSAİİ · Uzun Propofol ✕',
      detail: 'Crigler-Najjar’da albüminden bilirubin kovan Seftriakson, NSAİİ/salisilat, sülfonamid, Furosemid ve uzun lipit emülsiyonu MUTLAK ✕!',
      tone: 'rose',
    },
    {
      label: '5 Fizyolojik Kalkan',
      value: 'IV Dekstroz · pH ≥ 7,35 · Albümin',
      detail: 'Açlık/hipoglisemi, asidoz, hipoksi, hipotermi ve hipoalbüminemi KBB’ye bilirubin geçişini artırır! İlk vaka + erken dekstroz + normokapni!',
      tone: 'amber',
    },
    {
      label: 'Fototerapi & Fenobarbital',
      value: 'Tip I: LED / Plazmaferez · Tip II: Fenob.',
      detail: 'Tip I’de post-op derhal fototerapi (krizde %20 Albümin + plazmaferez); Tip II’de Fenobarbital devam (CYP450 NMB direnci → TOF)!',
      tone: 'indigo',
    },
    {
      label: 'Güvenli Anestezi & Gilbert',
      value: 'Sevofluran · Remifentanil · Sisatrak.',
      detail: 'Glukuronidasyondan bağımsız ajanlar altın standart! Gilbert sendromu benigndir: kısa açlık + IV dekstroz, elektif cerrahi ertelenmez!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'UGT1A1 Enzim Spektrumu (Gilbert ↔ Crigler-Najjar Tip II ↔ Tip I): Karaciğerde lipofilik indirekt (ankonjuge) bilirubini suda çözünen direkt bilirubine çeviren tek enzim UGT1A1’dir. Gilbert sendromunda promotor polimorfizmiyle aktivite ~%30’a iner (stres/açlıkta 2–5 mg/dL, karaciğer histolojisi ve sentez fonksiyonu tamamen normaldir). Crigler-Najjar Tip II’de (Arias — ORPHA:79235) aktivite < %10’dur (bilirubin 6–20 mg/dL; Fenobarbital ile enzim indüklenebilir). Crigler-Najjar Tip I’de (ORPHA:79234) aktivite %0’dır (bilirubin 20–45 mg/dL; Fenobarbital etkisizdir, yaşam boyu yoğun fototerapi ve küratif karaciğer nakli gerekir).',
    'Kernikterus (Bilirubin Ensefalopatisi) Fizyolojisi — Serbest Bilirubin & Albümin Bağlanması: Dolaşımdaki ankonjuge bilirubin plazma albüminine sıkıca bağlı kaldığı sürece beyne geçemez. Ancak serbest (bağsız) bilirubin oranı şu durumlarda hızla fırlayarak bazal gangliyonlara, hipokampusa ve beyin sapı çekirdeklerine toksik çökme yapar: (1) albümin bağlanma yerinden bilirubini kovan ilaçlar (Seftriakson, NSAİİ/salisilat, sülfonamid, Furosemid, serbest yağ asidi artıran uzun lipit emülsiyonları); (2) asidoz (pH düşüşü hem albümin bağlanmasını gevşetir hem KBB’yi açar!); (3) hipoalbüminemi (< 3,5 g/dL), açlık/katabolizma (serbest yağ asidi artışı!), hipoksi, hiperkapni, sepsis ve hipotermi.',
    'İlaç Metabolizması & Glukuronidasyon Etkileşimi: UGT1A1 eksikliği yalnızca bilirubini değil, glukuronidasyonla atılan bazı ilaçları da etkiler. Gilbert’te tek doz Propofol (ağırlıklı UGT1A9), Fentanil, standart kısa süreli Parasetamol (≤ 2–3 g/gün) ve Morfin (UGT2B7) klinik olarak iyi tolere edilir; ancak kemoterapötik İrinotekan (SN-38 toksisitesi!) ve Atazanavir ağır toksisite yapar. Crigler-Najjar’da ise tüm glukuronidasyon bağımlı ve yüksek lipit/albümin bağlayıcı ajanlar yerine organ bağımsız (Remifentanil, Sisatrakuryum) ve hepatik kan akımını koruyan volatil ajanlar (Sevofluran/Desfluran) tercih edilir.',
    'Postoperatif Sarılıkta Ayırıcı Tanı & SpO₂ Güvenilirliği: İndirekt hiperbilirubinemi (bilirubin 450 nm’de absorbe eder) pulse oksimetreyi (660/940 nm) pratikte bozmaz; buna karşılık şiddetli hiperbilirubinemide Jaffe kreatinin yalancı düşük çıkabilir. Gilbert hastasında cerrahi sonrası sarılık derinleşirse hemen “Gilbert’tir” denmeden hemoliz (LDH, haptoglobin, retikülosit), AST/ALT ve direkt bilirubin (biliyer obstrüksiyon) mutlaka kontrol edilir.',
  ],
  severityClassification: {
    title: 'UGT1A1 Kalıtsal Ankonjuge Hiperbilirubinemileri — 3 Basamaklı Klinik ve Anestezik Evreleme',
    rows: [
      {
        stage: 'Basamak 1 — Gilbert Sendromu (UGT1A1 ~%30 · Nüfusun %3–10’u · Benign)',
        criteria:
          'Aralıklı hafif indirekt hiperbilirubinemi (1,5–5 mg/dL), normal AST/ALT/ALP/INR/hemogram; açlık, stres, enfeksiyon ve uykusuzlukla hafif sarılık.',
        anestheticImplication:
          'Düşük risk! Elektif cerrahi ertelenmez. Günün ilk vakası, kısa açlık + IV dekstrozlu sıvı, hepatik kan akımı koruması (Sevofluran/Remifentanil/Sisatrakuryum) ve post-op sarılıkta hemoliz/hepatit dışlaması yeterlidir.',
      },
      {
        stage: 'Basamak 2 — Crigler-Najjar Sendromu Tip II / Arias Sendromu (ORPHA:79235 · UGT1A1 < %10)',
        criteria:
          'Kronik indirekt bilirubin 6–20 mg/dL; Fenobarbital’e iyi yanıt (bilirubinde > %25–30 düşüş); ağır stres/sepsis/ilaç hatasında kernikterus riski doğabilir.',
        anestheticImplication:
          'ORTA–YÜKSEK RİSK! Kronik Fenobarbital ameliyat sabahı kesilmez (CYP450 → steroid NMB direnci, TOF!). Seftriakson/NSAİİ/asidoz/açlıktan kaçınılır; erken IV dekstroz, albümin takibi ve güvenli volatil/Remifentanil/Sisatrakuryum rejimi!',
      },
      {
        stage: 'Basamak 3 — Crigler-Najjar Sendromu Tip I (ORPHA:79234 · UGT1A1 %0 · Yaşam Boyu Kernikterus Riski)',
        criteria:
          'İndirekt bilirubin 20–45 mg/dL, Fenobarbital’e yanıtsız, günlük 10–14 saat fototerapi bağımlılığı; erişkinlikte dahi akut sepsis/cerrahi stresle fatal kernikterus (küratif tedavi: karaciğer nakli!).',
        anestheticImplication:
          'EN YÜKSEK RİSK (OrphanAnesthesia)! Preop bilirubin + albümin + molar oran kontrolü, erken IV dekstroz + %20 Albümin hazırlığı, Seftriakson/NSAİİ/uzun Propofol ✕, sıfır asidoz/hipoksi/hipotermi, cerrahi sonrası DERHAL fototerapi ve gerekirse acil plazmaferez + YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Crigler-Najjar’da Albüminden Bilirubin Kovan İlaçlar MUTLAK ✕ (Seftriakson · NSAİİ · Lipit!)',
      content:
        'Crigler-Najjar Tip I ve II hastalarında plazma albüminine sıkı bağlanarak serbest ankonjuge bilirubini dolaşıma salan Seftriakson, NSAİİ’ler/salisilatlar (İbuprofen, Aspirin, Ketorolak, Diklofenak), sülfonamidler (TMP-SMX), Furosemid, Diazepam/Etomidat (benzoat/propilen glikol taşıyıcıları) ve serbest yağ asidi yükselten uzun süreli yüksek doz Propofol lipit infüzyonundan kesinlikle kaçınılır. Cerrahi profilakside Sefuroksim veya Ampisilin-Sulbaktam seçilir.',
    },
    {
      number: 2,
      title: 'Kısa Açlık & Erken IV Dekstrozlu Kalori — Hem Gilbert Hem Crigler-Najjar’ın Birincil Kalkanı!',
      content:
        'Açlık lipolizi artırarak serbest yağ asitlerini yükseltir (albüminden bilirubini kovar!) ve UGT1A1 ekspresyonunu daha da baskılar. Hasta mutlaka günün ilk vakasına alınır, berrak karbonhidratlı sıvı açlığı kısaltılır ve preoperatif bekleme alanında IV %5–10 Dekstroz içeren dengeli sıvı başlatılarak katabolizma ve hipoglisemi önlenir.',
    },
    {
      number: 3,
      title: 'Asidoz, Hipoksi, Hiperkapni, Hipotermi & Hipoalbüminemiye Sıfır Tolerans!',
      content:
        'Crigler-Najjar’da kan pH’sının < 7,35’e düşmesi, hiperkapni, hipoksi veya hipotermi hem albümin-bilirubin bağını çözer hem de kan-beyin bariyerini serbest bilirubine geçirgen hale getirir. Kontrollü normokapnik ventilasyon (PaCO₂ 35–40 mmHg), yüksek O₂ marjı, aktif normotermi (36,5–37,0 °C) ve preop serum albümin < 3,5 g/dL (veya yüksek bilirubin/albümin molar oranı!) varsa %20 Albümin infüzyonu uygulanır.',
    },
    {
      number: 4,
      title: 'Glukuronidasyondan Bağımsız Güvenli Anestezi: Sevofluran / Desfluran + Remifentanil + Sisatrakuryum',
      content:
        'Hepatik kan akımını koruyan ve glukuronidasyon gerektirmeyen Sevofluran veya Desfluran (indüksiyon ve idame!), plazma esterazlarıyla yıkılan Remifentanil (veya düşük titre Fentanil) ve Hoffman eliminasyonlu Sisatrakuryum her üç basamakta da en öngörülebilir rejimi sağlar. Rejyonal bloklarda (öz. nöroaksiyel/periferik) düşük doz Ropivakain/Bupivakain stres yanıtını keserek faydalıdır (yüksek proteine bağlanma nedeniyle doz tavanı aşılmaz!).',
    },
    {
      number: 5,
      title: 'Tip I’de Kesintisiz Fototerapi (ve Plazmaferez Hazırlığı) · Tip II’de Fenobarbital Devamı!',
      content:
        'Crigler-Najjar Tip I hastasının günlük 10–14 saatlik mavi LED fototerapisi cerrahi gecesi ve ameliyat bitiminde PACU/YBÜ’de vakit kaybetmeden sürdürülür; bilirubin yükseliyorsa acil %20 Albümin + plazmaferez (veya kan değişimi) planlanır. Tip II (Arias) hastalarında kronik Fenobarbital ameliyat sabahı mutlaka devam edilir ve CYP450 indüksiyonu nedeniyle steroid NMB’lerde (Rokuronyum/Vekuronyum) direnç gelişebileceği bilinerek TOF izlenir.',
    },
    {
      number: 6,
      title: 'Gilbert Sendromunda Gereksiz Erteleme Yapma — Ancak Post-Op Sarılıkta Ayırıcı Tanı Yap!',
      content:
        'Gilbert sendromu karaciğer yetmezliği değildir; hafif indirekt bilirubin yüksekliği nedeniyle elektif cerrahi ertelenmez ve standart tek doz Propofol/kısa süreli terapötik Parasetamol (≤ 2–3 g/gün) güvenle tolere edilir (İrinotekan ve yüksek/uzun doz Parasetamol hariç!). Ameliyat sonrası sarılık belirgin artarsa hemoliz, kan transfüzyon reaksiyonu, hepatit veya safra yolu yaralanması dışlanmadan yalnızca “Gilbert alevlenmesi” denmez.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Asit-Baz & Gaz Değişimi (Crigler-Najjar KBB Koruması!)',
      direction: 'stable',
      target: 'pH 7,38–7,45 (Asidoz ✕!) · PaCO₂ 35–40 mmHg · SpO₂ ≥ %96',
      rationale: 'Asidoz, hiperkapni ve hipoksi hem albümin-bilirubin bağlanmasını kırar hem de kan-beyin bariyerini serbest bilirubine açar.',
    },
    {
      parameter: 'Glisemi, Albümin & Sıcaklık (Serbest Bilirubin Kalkanı)',
      direction: 'stable',
      target: 'Glukoz 90–160 mg/dL (IV Dekstroz!) · Albümin ≥ 3,5–4,0 g/dL · 36,5–37,0 °C',
      rationale: 'Açlık/lipoliz ve hipoalbüminemi serbest ankonjuge bilirubini fırlatarak kernikterus riskini keskin biçimde artırır.',
    },
    {
      parameter: 'Hepatik Kan Akımı & Hemodinami',
      direction: 'stable',
      target: 'OAB ≥ 65 mmHg · Övolemi (Dehidratasyon & Hipotansiyon ✕!)',
      rationale: 'Hepatik hipoperfüzyon ve dehidratasyon hem Gilbert’te hem Crigler-Najjar’da bilirubin klirensini daha da bozar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Seftriakson, Sülfonamidler (TMP-SMX), NSAİİ’ler & Salisilatlar — Crigler-Najjar’da MUTLAK ✕!',
        detail: 'Plazma albüminine çok yüksek afiniteyle bağlanarak ankonjuge bilirubini serbestleştirir ve akut bilirubin ensefalopatisi / kernikterus tetikler.',
        alternative: 'Cerrahi profilaksi: Sefuroksim veya Ampisilin-Sulbaktam; analjezi: Remifentanil/Fentanil + rejyonal blok (NSAİİ ✕!)',
      },
      {
        agent: 'Uzun Süreli Yüksek Doz Propofol İnfüzyonu (Lipit Emülsiyonu) & Furosemid — Crigler-Najjar’da!',
        detail: 'Lipit emülsiyonundaki serbest yağ asitleri ve Furosemid bilirubini albüminden kovar (Gilbert’te rutin kısa Propofol indüksiyonu güvenlidir!).',
        alternative: 'Sevofluran / Desfluran ile inhalasyon indüksiyonu ve idamesi + Remifentanil',
      },
      {
        agent: 'Benzoat / Propilen Glikol İçeren IV Formülasyonlar (Klasik IV Diazepam, Etomidat) — Ağır Crigler-Najjar’da',
        detail: 'Taşıyıcı çözücüler (sodyum benzoat) albüminden bilirubini güçlü biçimde uzaklaştırabilir.',
        alternative: 'Suda çözünür düşük doz Midazolam (dikkatli titre) veya Sevofluran inhalasyon indüksiyonu',
      },
      {
        agent: 'İrinotekan & Yüksek / Uzun Süreli Parasetamol Dozları (UGT1A1 Substratları)',
        detail: 'İrinotekan’ın aktif metaboliti (SN-38) UGT1A1 ile atılır (ağır nötropeni/diyare); Crigler-Najjar’da Parasetamol glukuronidasyonu bozulmuştur.',
        alternative: 'Crigler-Najjar’da Parasetamol yerine rejyonal analjezi + Fentanil/Remifentanil; Gilbert’te kısa süreli ≤ 2–3 g/gün Parasetamol güvenlidir',
      },
    ],
    caution: [
      {
        agent: 'Steroid NMB’ler (Rokuronyum / Vekuronyum) — Fenobarbital Alan Crigler-Najjar Tip II’de!',
        detail: 'Kronik Fenobarbital güçlü CYP450 indüksiyonuyla Rokuronyum/Vekuronyum’a direnç ve kısalmış etki süresi yapar.',
        alternative: 'Organ bağımsız Sisatrakuryum veya kantitatif TOF kılavuzluğunda Rokuronyum + Sugammadeks',
      },
      {
        agent: 'Morfin & Yüksek Proteine Bağlanan Lokal Anestezikler (Bupivakain)',
        detail: 'Morfin glukuronidasyonla (UGT2B7) atılır ve Gilbert’te genellikle güvenli olsa da Crigler-Najjar’da Remifentanil/Fentanil daha öngörülebilirdir; yüksek doz Bupivakain hipoalbüminemide serbest fraksiyonu artırabilir.',
        alternative: 'Remifentanil / Fentanil; rejyonalde düşük doz Ropivakain (toksisite tavanı altında!)',
      },
      {
        agent: 'Yüksek Doz Sefazolin / β-Laktamlar & Açlık Uzaması',
        detail: 'Crigler-Najjar Tip I’de aşırı yüksek bilirubin düzeyinde yüksek albümin bağlanmalı ajanlar dikkatle seçilir; açlık uzaması her iki sendromda bilirubini hızla yükseltir.',
        alternative: 'Günün ilk vakası + erken IV %5–10 Dekstroz + Sefuroksim/Ampisilin-Sulbaktam',
      },
    ],
    preferred: [
      {
        agent: 'Sevofluran veya Desfluran (İndüksiyon & İdame) + Remifentanil + Sisatrakuryum',
        detail: 'Glukuronidasyon ve albümin yarışmasından tamamen bağımsız, hepatik kan akımını koruyan altın standart rejimdir.',
      },
      {
        agent: 'Erken IV %5–10 Dekstrozlu Dengeli Sıvı + (Crigler-Najjar’da Gerekirse) %20 Albümin İnfüzyonu',
        detail: 'Açlık lipolizini durdurur ve dolaşımdaki serbest bilirubini bağlayarak beyni korur.',
      },
      {
        agent: 'Sefuroksim / Ampisilin-Sulbaktam (Bilirubin Kovmayan Profilaksi) + Ondansetron (POBK)',
        detail: 'Seftriakson’a güvenli alternatif sunar; postoperatif kusma/açlık kaynaklı bilirubin yükselişini önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Fenobarbital (Crigler-Najjar Tip II / Arias Sendromu)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM (CYP450 → NMB DİRENCİ / TOF!)',
        timing: 'Sabah normal dozda verilir (oral alamıyorsa IV eşdeğeriyle devam); post-op kesintisiz sürdürülür',
        rationale: 'UGT1A1 indüksiyonunun kaybolmasını ve bilirubin sıçramasını önler.',
      },
      {
        drugClass: 'Günlük Mavi LED Fototerapi (± Kalsiyum Fosfat / Orlistat — Crigler-Najjar Tip I)',
        action: 'continue',
        actionLabel: 'CERRAHİ ÖNCESİ VE SONRASI KESİNTİSİZ SÜRDÜR (PACU / YBÜ’DE HAZIR!)',
        timing: 'Ameliyat öncesi son ana kadar ve ekstübasyon sonrası PACU/YBÜ’de derhal mavi LED fototerapiye dönülür',
        rationale: 'İndirekt bilirubinin suda çözünür fotoizomerlere dönüşümünü kesintisiz tutarak kernikterusu engeller.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Crigler-Najjar Tip I/II’de Akut Yükselen Bilirubin (> Bazalin Belirgin Üstü veya Bilirubin/Albümin Molar Oranı ≥ 0,7), Hipoalbüminemi (< 3,0 g/dL), Enfeksiyon/Asidoz veya Yeni Nörolojik Bulgular (Letarji, Ataksi, Okülomotor/İşitme Değişikliği)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Hepatoloji / Yoğun Fototerapi + %20 Albümin ± Plazmaferez',
      detail: 'Yüksek serbest bilirubin ve nörolojik prodromla elektif anesteziye girmek kalıcı kernikterus ve ölüm riski taşır.',
    },
    {
      condition: 'Gilbert Sendromu (Hafif İzole İndirekt Hiperbilirubinemi, Normal LFT/Hemogram) veya Stabil Optimize Crigler-Najjar (Fototerapi/Fenobarbital & Albümin Hazır)',
      decision: 'proceed',
      decisionLabel: 'İlk Vaka, Erken IV Dekstroz, Sevofluran/Remifentanil/Sisatrakuryum ve (CN’de) Fototerapiyle Devam',
      detail: 'Gilbert’te erteleme gerekmez; Crigler-Najjar’da OrphanAnesthesia protokolüyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Tanı basamağı (Gilbert vs Crigler-Najjar Tip II vs Tip I), bazal ve güncel indirekt bilirubin değerleri, günlük fototerapi süresi (Tip I), Fenobarbital dozu (Tip II), geçirilmiş kernikterus/nörolojik sekel (işitme kaybı, distoni, ataksi) ve karaciğer nakli değerlendirmesi belgelenir.',
      ],
      diagnosticsAndLabs: [
        'Total ve direkt bilirubin, AST/ALT/ALP/GGT, serum albümin (Crigler-Najjar’da zorunlu — bilirubin/albümin molar oranı hesabı!), kan gazı/bikarbonat (asidoz dışlaması!), kan şekeri, hemogram/retikülosit (hemoliz dışlaması!) ve INR.',
      ],
      optimizationAndConsults: [
        'Günün ilk vakası olarak planlama; gece açlığını en aza indirme ve erken IV %5–10 Dekstrozlu sıvı başlatma; Crigler-Najjar Tip I’de Hepatoloji koordinasyonu, PACU/YBÜ’de mavi LED fototerapi ünitesi, %20 Albümin ve acil plazmaferez erişiminin teyidi.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Sevofluran veya Desfluran + Remifentanil + Sisatrakuryum en güvenli temeldir (Gilbert’te rutin Propofol indüksiyonu da güvenlidir; Crigler-Najjar’da uzun Propofol lipit infüzyonundan kaçınılır).',
      ],
      monitoringAndAccess: [
        'Standart 5-derivasyon EKG, SpO₂ (yüksek bilirubinde güvenilirdir!), EtCO₂, çekirdek ısı (36,5–37,0 °C!), kantitatif TOF (özellikle Fenobarbital alan Tip II’de!) ve Crigler-Najjar majör cerrahisinde seri AKG (pH/PaCO₂/glukoz/laktat!) için invaziv arter hattı.',
      ],
      airwayManagement: [
        'Hipoksi ve hiperkapni sıfır toleransla önlenir (KBB’ye bilirubin geçişini önlemek için nazik hızlı preoksijenasyon ve kontrollü ventilasyon).',
      ],
      inductionAndMaintenance: [
        'Seftriakson, NSAİİ, sülfonamid ve Furosemid kesinlikle dışlanır; profilaksi gerekiyorsa Sefuroksim veya Ampisilin-Sulbaktam verilir; katabolizmayı önlemek için IV dekstroz sürdürülür ve Ondansetron ile POBK önlenir (post-op kusma = açlık/asidoz!).',
      ],
      ventilationFluidPosition: [
        'Kesin normokapni (PaCO₂ 35–40 mmHg, pH ≥ 7,38), aktif ısıtma (hipotermi ✕!), övolemik izotonik+dekstrozlu sıvı ve Crigler-Najjar’da albümin < 3,5 g/dL veya yüksek bilirubinde %20 Albümin desteği.',
      ],
      emergenceAndExtubation: [
        'Tam uyanık, normotermik, normokapnik ve ağrısız ekstübasyon; Crigler-Najjar Tip I’de PACU/YBÜ’ye geçer geçmez mavi LED fototerapi yeniden başlatılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Gilbert hastaları standart derlenme sonrası servise çıkabilir; Crigler-Najjar Tip I ve majör cerrahi geçiren Tip II hastaları HDU/YBÜ’de ilk 24–48 saat seri bilirubin, albümin, pH, kan şekeri ve nörolojik muayene (erken kernikterus belirtileri: letarji, tiz ağlama, opistotonus, ataksi, işitme/bakış değişikliği!) altında izlenir.',
      ],
      analgesiaStrategy: [
        'Crigler-Najjar’da NSAİİ ✕! Rejyonal/lokal infiltrasyon + titre Fentanil/Hidromorfon tercih edilir. Gilbert’te multimodal analjezi (kısa süreli ≤ 2–3 g/gün Parasetamol + NSAİİ + rejyonal) güvenlidir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Erken oral karbonhidrat/beslenme (açlık uzaması ✕!) sağlanır; Tip I’de fototerapi, Tip II’de Fenobarbital kesintisiz sürdürülür. Gilbert’te postoperatif sarılık artışı olursa direkt bilirubin, AST/ALT ve hemoliz belirteçleri kontrol edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hereditary-hyperbilirubinemia-dubin-johnson-rotor',
      title: 'Kısa Ayırıcı Tanı: Konjuge Kalıtsal Hiperbilirubinemiler (Dubin-Johnson & Rotor Sendromu)',
      badge: 'Dubin-Johnson & Rotor',
      tone: 'indigo',
      items: [
        'Dubin-Johnson Sendromu (ABCC2 / MRP2 eksikliği — ORPHA:234) & Rotor Sendromu (SLCO1B1/1B3 eksikliği — ORPHA:3111): Gilbert ve Crigler-Najjar’dan farklı olarak DİREKT (konjuge) hiperbilirubinemi (%50+ konjuge) ile seyrederler, kernikterus yapmazlar ve her ikisi de tamamen benigndir.',
        'Anestezik Farkları: Karaciğer sentez fonksiyonu (INR/albümin) normaldir ve elektif cerrahi ertelenmez; ancak Dubin-Johnson’da organik anyonların biliyer atılımı (MRP2) bozuk olduğundan hepatobiliyer atılımlı bazı ajanların (ör. yüksek doz Rokuronyum/opioid metabolitleri) eliminasyonu hafif yavaşlayabilir → Gilbert’teki gibi hepatik kan akımını koruyan ajanlar (Sevofluran, Remifentanil, Sisatrakuryum) ve postoperatif sarılıkta gerçek safra yolu obstrüksiyonunun dışlanması yeterlidir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Crigler-Najjar Sendromunda Akut Hiperbilirubinemi / Bilirubin Ensefalopatisi (Kernikterus) Krizi Kurtarma',
    subtitle: 'Perioperatif Hızla Yükselen İndirekt Bilirubin veya Yeni Nörolojik Bulgularda Acil Yönetim',
    triggers: [
      'Yanlışlıkla Seftriakson, NSAİİ, sülfonamid, Furosemid veya uzun süreli Propofol lipit emülsiyonu verilmesi',
      'Asidoz (pH < 7,35), hipoksi/hiperkapni, hipoglisemi/uzun açlık, sepsis, hipotermi veya fototerapinin kesilmesi',
      'Cerrahi kanama/hematom rezorpsiyonu (hem yükünde ani artış!)',
    ],
    recognition: [
      'Serbest/indirekt bilirubinde hızlı artış (Tip I’de > 25–30 mg/dL veya bilirubin/albümin molar oranı > 0,7–0,8) ile birlikte yeni gelişen letarji, konfüzyon, ataksi, distoni/opistotonus, göz hareketi (yukarı bakış) kısıtlılığı veya işitme değişikliği.',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİLERİ ANINDA DURDUR & FİZYOLOJİYİ DÜZELT: Albüminden bilirubin kovan tüm ilaçları (Seftriakson, NSAİİ, lipit) kes; %100 O₂ ve kontrollü ventilasyonla hipoksi/hiperkapni/asidozu (pH ≥ 7,40) düzelt, aktif normotermi sağla ve IV %10 Dekstrozla katabolizmayı durdur.',
      '2. ACİL %20 ALBÜMİN & YOĞUN ÇİFT YÖNLÜ FOTOTERAPİ: Serbest bilirubini hızla bağlamak için IV %20 Albümin (1 g/kg yavaş infüzyon) başlat ve eşzamanlı maksimum yüzeyli yoğun mavi LED fototerapiyi aç.',
      '3. ACİL PLAZMAFEREZ / KAN DEĞİŞİMİ & HEPATOLOJİ: Nörolojik bulgu varsa veya bilirubin yoğun fototerapiye/albümine rağmen kritik eşikte kalıyorsa vakit kaybetmeden acil terapötik plazmaferez (veya küçük çocukta kan değişimi) ve Hepatoloji/Karaciğer Nakli merkeziyle koordinasyon başlat.',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=cholelithiasis',
    portalEmergencyLabel: 'Tıkanma Sarılığı & Biliyer Ayırıcı Tanı Kartını Aç',
  },
  quickChecklist: [
    'UGT1A1 basamağı netleştirildi (Gilbert vs Crigler-Najjar Tip II vs Tip I); total/direkt bilirubin, albümin, LFT, pH ve hemoliz tarandı',
    'Günün ilk vakası planlandı, açlık süresi kısaltıldı ve erken IV %5–10 Dekstrozlu sıvı başlatıldı',
    'Crigler-Najjar’da Seftriakson, NSAİİ/salisilat, sülfonamid, Furosemid ve uzun Propofol lipiti kesinlikle dışlandı (profilakside Sefuroksim / Ampisilin-Sulbaktam)',
    'Glukuronidasyondan bağımsız rejim (Sevofluran/Desfluran + Remifentanil + Sisatrakuryum), normokapni (asidoz ✕!) ve normotermi (36,5–37,0 °C) kuruldu',
    'Tip I’de PACU/YBÜ mavi LED fototerapisi + %20 Albümin/plazmaferez hazırlığı; Tip II’de sabah Fenobarbital devamı ve TOF izlemi teyit edildi',
  ],
  contextualLinks: [
    {
      label: 'Kolelitiazis, Koledokolitiazis & Tıkanma Sarılığı (Post-Op Sarılık Ayırıcı Tanısı!)',
      href: '#arac=comorbidities&sub=cholelithiasis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Ampisilin-Sulbaktam Monografisi (Crigler-Najjar’da Seftriakson’a Güvenli Profilaksi Alternatifi)',
      href: '#tedavi=ampicillin-sulbactam',
      badge: 'Antimikrobiyal',
    },
    {
      label: 'Seftriakson Monografisi (Crigler-Najjar’da Albümin Bilirubin Yer Değiştirme Yasağı!)',
      href: '#tedavi=ceftriaxone',
      badge: 'Antimikrobiyal',
    },
    {
      label: 'Sugammadeks Protokolü (Tip II Fenobarbital NMB Direncinde Güvenli Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (Gilbert’te Kısa Süreli Doz Sınırı · Crigler-Najjar’da Kaçınma)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia — Anaesthesia Recommendations for Patients Suffering from Crigler-Najjar Syndrome (ORPHA:205; DGAI).',
      type: 'orphan',
      note: 'Albüminden bilirubin kovan ilaçların (Seftriakson, NSAİİ, sülfonamid, Furosemid, lipit) yasağı, açlık/asidoz/hipoksi/hipotermi koruması, %20 Albümin, kesintisiz fototerapi ve acil plazmaferez.',
    },
    {
      citation:
        'Strauss KA, Ahlfors CE, Soltys K, et al. Crigler-Najjar Syndrome Type 1: Pathophysiology, Natural History, and Therapeutic Frontier. Hepatology. 2020;71(6):1923–1939.',
      type: 'guideline',
      note: 'Bilirubin/albümin molar oranı, kernikterus patofizyolojisi, yüksek yoğunluklu mavi LED fototerapi ve karaciğer nakli zamanlaması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Taylor S. Gilbert’s Syndrome as a Cause of Postoperative Jaundice. Anaesthesia. 1984;39:1222–1224.',
      type: 'textbook',
      note: 'Gilbert sendromunda açlık/stres hiperbilirubinemisi, kısa açlık + IV dekstroz, glukuronidasyon ilaç etkileşimleri ve Dubin-Johnson / Rotor ayırıcı tanısı.',
    },
  ],
};
