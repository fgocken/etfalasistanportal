import { ComorbidityDefinition } from '../../types/comorbidities';

export const hypoparathyroidism: ComorbidityDefinition = {
  id: 'hypoparathyroidism',
  name: 'Hipoparatiroidizm & Psödohipoparatiroidizm (↓Ca²⁺ / ↑PO₄³⁻ · Laringospazm · Uzun QTc · Hipokalsemik KMP · DiGeorge & APS-1)',
  englishName: 'Hypoparathyroidism, Post-Surgical Parathyroid Failure & Pseudohypoparathyroidism',
  shortCode: 'Hipoparatiroidizm',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['renal_elektrolit', 'kardiyovaskuler'],
  aliases: [
    'Hypoparathyroidism',
    'Hipoparatiroidizm',
    'Psödohipoparatiroidizm',
    'Pseudohypoparathyroidism',
    'Albright Herediter Osteodistrofi',
    'DiGeorge Sendromu',
    'APS-1',
    'APECED',
    'Fahr Sendromu',
    'Kalsitriol',
    'Palopegteriparatid',
    'Hipokalsemik Kardiyomiyopati',
    'Tetani',
    'Laringospazm',
  ],
  tags: [
    {
      label: 'Laringospazm / Bronkospazm · Uzun QTc (ST Uzaması → TdP!) · Katekolamine Dirençli Hipokalsemik Kardiyomiyopati!',
      tone: 'rose',
    },
    {
      label: 'Hiperventilasyon / Alkaloz KESİN YASAK (iCa²⁺ Çöker!) · Sitratlı Kan/TDP & Albüminde Proaktif IV Kalsiyum!',
      tone: 'amber',
    },
    {
      label: 'Post-Cerrahi (%75–80: ↓Ca²⁺ + ↑PO₄³⁻!) · Uzamış NDNMB (TOF ≥ 0,95!) · Furosemid & QTc Uzatan İlaçlar ✕!',
      tone: 'indigo',
    },
    {
      label: 'DiGeorge (Kardiyak · Zor Hava Yolu · Işınlanmış Kan!) · APS-1 (Addison HPA!) · Palopegteriparatid Kesilme Rebound’u!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: '2nd Int. Workshop Hypoparathyroidism (JBMR 2022) · ESE Guideline · Bollerslev EJE · Stoelting’s 8e',
  summary:
    'Parathormon (PTH) eksikliğine (en sık total tiroidektomi/paratiroidektomi sonrası [%75–80], otoimmün/APS-1, DiGeorge sendromu veya ağır hipomagnezemi) ya da uç organ PTH direncine (psödohipoparatiroidizm) bağlı hipoparatiroidizm; hipokalsemi ve hiperfosfatemiyle nöromusküler aşırı uyarılabilirlik (laringospazm, bronkospazm, tetani, nöbet), ST/QTc uzaması (Torsades de Pointes), katekolamine dirençli hipokalsemik kardiyomiyopati ve bazal ganglion kalsifikasyonuna yol açar. Perioperatif güvenlik; preoperatif doğrudan iCa²⁺ ve Mg²⁺ optimizasyonuna, hiperventilasyon/alkalozdan ve sitratlı ürün şelasyonundan kaçınmaya, QTc-güvenli/TOF-kılavuzlu anesteziye, kronik Kalsitriol/Kalsiyum/PTH replasmanının kesintisiz sürdürülmesine ve sendromik eşlikçilerin (DiGeorge ışınlanmış kan/kalp, APS-1 Addison HPA) yönetimine dayanır.',
  redFlagBanner: {
    title: 'Hipoparatiroidizm ve Psödohipoparatiroidizmde 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Akut laringospazm, uzun QTc / TdP ve katekolamine dirençli hipokalsemik kardiyomiyopati: Düşük serbest iCa²⁺ sinir-kas eşiklerini düşürerek ekstübasyonda şiddetli laringospazm/stridor (boyun cerrahisinde bilateral RLN felcini taklit edebilir!), bronkospazm ve nöbet tetikler; EKG’de ST segmenti/QTc uzaması Torsades de Pointes riski yaratır ve kronik hipokalsemi inotroplara/diüretiklere dirençli ancak IV Kalsiyum’la geri dönen sistolik kalp yetersizliği yapar! 2) Hiperventilasyon / alkaloz ve sitratlı ürün tuzağı (iCa²⁺ aniden çöker!): Respiratuvar alkaloz (pH +0,1 başına iCa²⁺ ≈ −0,04–0,05 mmol/L!), NaHCO₃ veya sitratlı kan ürünleri/TDP/hızlı albümin infüzyonu serbest iCa²⁺’yı hızla düşürerek sınırda hastayı anında laringospazm ve hipotansiyona sokar — normokapni (EtCO₂ 35–40 mmHg) koru, kan gazıyla doğrudan iCa²⁺ izle ve kan transfüzyonunda erken IV Kalsiyum ver! 3) Furosemid, PPI-Kalsiyum Karbonat etkileşimi ve Mg²⁺ kilidi: Loop diüretikler (Furosemid) idrarla Ca²⁺ atımını artırıp hipokalsemiyi ağırlaştırır (kronik hastalar hiperkalsiüri/nefrokalsinoz için Tiyazid alır — karıştırma!); PPI’lar mide asidini azaltarak Kalsiyum Karbonat emilimini bozar (Kalsiyum Sitrat tercih et!); hipomagnezemi (Mg²⁺ < 1,7 mg/dL) ise hem PTH salımını hem uç organ yanıtını kilitlediğinden Mg²⁺ düzeltilmeden hipokalsemi tedaviye dirençli kalır! 4) NDNMB potansiyalizasyonu, QTc uzatan ajanlar ve IV Kalsiyum hazırlık kuralları: Hipokalsemi presinaptik asetilkolin salımını azaltarak non-depolarizan kas gevşeticileri belirgin uzatır (küçük titre doz + kantitatif TOF ≥ 0,95 + Sugammadeks!); Ondansetron/Droperidol/Haloperidol gibi QTc uzatanlardan kaçın; IV Kalsiyum’u ASLA Bikarbonat veya Fosfat ile aynı hattan verme (çökelir!) ve %10 CaCl₂’yi (elemental Ca 3 kat yüksek, ekstravazasyonda doku nekrozu!) yalnızca santral hattan uygula! 5) Sendromik eşlikçiler (DiGeorge · APS-1 · Psödohipoparatiroidizm) ve PTH ilacı rebound’u: DiGeorge sendromunda konotrunkal kalp defekti, damak/zor hava yolu ve T-hücre immün yetmezliği nedeniyle IŞINLANMIŞ kan ürünleri şarttır; APS-1’de eşlik eden Addison için HPA stres doz IV Hidrokortizon gerekir; Albright osteodistrofili (PHP) hastada obezite/kısa boyun/subkütan ossifikasyonlar IV ve nöraksiyel girişimi zorlaştırır; yeni rekombinant PTH tedavisi (Palopegteriparatid) alanlarda doz atlanması 24–48 saatte ağır rebound hipokalsemi yapar!',
  },
  cockpitHighlights: [
    {
      label: 'iCa²⁺ · QTc & Laringospazm',
      value: 'iCa²⁺ ≥ 1,05 · QTc İzle',
      detail: 'Doğrudan kan gazı iCa²⁺ bak! Uzun ST/QTc → TdP · İnotropa dirençli KMP · Ekstübasyonda laringospazm hazırlığı!',
      tone: 'rose',
    },
    {
      label: 'Hiperventilasyon & Sitrat ✕',
      value: 'EtCO₂ 35–40 · Ca + Mg²⁺',
      detail: 'Alkaloz ve TDP/ES sitratı iCa²⁺’yı aniden çökertir! Mg²⁺ < 1,7 ise önce IV MgSO₄; Ca ile HCO₃⁻ aynı hattan ✕!',
      tone: 'amber',
    },
    {
      label: 'NMB · Furosemid & QTc',
      value: 'TOF ≥ 0,95 · Furosemid ✕',
      detail: '↓Ca²⁺ NDNMB’yi uzatır → Sugammadeks! Loop diüretik (kalsiüri!) & Ondansetron/Haloperidol’den (uzun QTc!) kaçın!',
      tone: 'indigo',
    },
    {
      label: 'DiGeorge · APS-1 · PTH',
      value: 'Işınlanmış Kan · HPA · Kalsitriol',
      detail: 'DiGeorge’da ışınlanmış kan + kalp/hava yolu · APS-1’de Addison HPA · Kalsitriol/Palopegteriparatid’i kesme!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Etiyoloji & Biyokimyasal İmza (↓Ca²⁺ + ↑PO₄³⁻ + ↓/Uygunsuz Normal PTH): Olguların %75–80’i tiroid, paratiroid veya radikal boyun cerrahisi sonrası paratiroid bezlerinin devaskülarizasyonu/çıkarılmasına bağlıdır (ilk 6 ayda geçici, > 6–12 ayda kalıcı). Cerrahi dışı nedenler; otoimmün yıkım (APS-1 / APECED — Addison + mukokütanöz kandidiyazis!), DiGeorge sendromu (22q11 delesyonu — paratiroid + timus aplazisi + konotrunkal kalp anomalisi + velofaringeal/zor hava yolu), ağır hipomagnezemi (fonksiyonel hipoparatiroidizm!), hemokromatoz/Wilson/talasemi ve boyun radyoterapisidir. PTH azaldığında böbrekten fosfat atımı düşüp kalsiyum atımı arttığından klasik tablo hipokalsemi + HİPERFOSFATEMİ + hiperkalsiüridir (Aç Kemik Sendromundan farkı: Aç Kemikte PO₄³⁻ düşüktür!).',
    'Psödohipoparatiroidizm (PHP — Albright Herediter Osteodistrofisi): GNAS gen mutasyonuyla renal tübüler PTH reseptör sinyalinde direnç gelişir — laboratuvarda düşük Ca²⁺ + yüksek PO₄³⁻ yanında YÜKSEK PTH saptanır. AHO fenotipinde kısa boy, yuvarlak yüz, kısa boyun, obezite, brakidaktili, subkütan kalsifikasyonlar/ossifikasyonlar (IV/nöraksiyel girişim zorluğu!) ve eşlik eden hipotiroidi (TSH direnci) bulunur.',
    'Kronik Hedef Aralığı (Düşük-Normal Kalsiyum!) ve Renal Hasar: PTH eksikliğinde kalsiyumu normalin üst sınırına (9,5–10,0 mg/dL) çıkarmak şiddetli hiperkalsiüri, nefrokalsinoz, böbrek taşı ve KBH’ye yol açar; bu nedenle uluslararası kılavuzlar (JBMR 2022 / ESE) kronik takipte semptomsuz düşük-normal Total Ca (8,0–8,5 mg/dL; iCa²⁺ ≈ 1,0–1,1 mmol/L) hedefler ve böbrek taşı/KBH riski için Tiyazid diüretik ekler. Uzun süreli yüksek Ca × PO₄ çarpımı ise bazal ganglion kalsifikasyonuna (Fahr sendromu — rijidite, parkinsonizm, nöbet, dizartri) ve katarakta neden olur.',
    'Elektrofizyolojik & Miyokardiyal Etkiler: Ekstraselüler Ca²⁺ azalması voltaj-kapılı Na⁺ kanallarının aktivasyon eşiğini dinlenme potansiyeline yaklaştırarak spontan nöronal/kas deşarjına (tetani, laringospazm, nöbet) neden olur. Kalpte ise Faz 2 platosunun uzamasıyla özgün olarak ST segmenti uzar (QTc > 470–500 ms → Torsades de Pointes!) ve eksitasyon-kontraksiyon eşleşmesinin bozulmasıyla standart inotroplara dirençli, yalnızca IV Kalsiyum replasmanıyla düzelen hipokalsemik kardiyomiyopati gelişir.',
  ],
  severityClassification: {
    title: 'Hipoparatiroidizm Klinik Profilleri ve Perioperatif Yönetim Matrisi',
    rows: [
      {
        stage: 'Profil 1 — Stabil Kronik Hipoparatiroidizm (Oral Kalsiyum + Kalsitriol ± Palopegteriparatid)',
        criteria:
          'Semptomsuz, iCa²⁺ ≥ 1,00–1,05 mmol/L (Total Ca 8,0–8,8 mg/dL), Mg²⁺ ≥ 1,8 mg/dL, QTc < 460–470 ms.',
        anestheticImplication:
          'ELEKTİF CERRAHİYE UYGUN! Sabah Kalsitriol/Kalsiyum/PTH dozunu ver; hiperventilasyon/Furosemid/QTc-uzatanlardan kaçın; majör vakada seri iCa²⁺ ve TOF ≥ 0,95 izle.',
      },
      {
        stage: 'Profil 2 — Semptomatik / Ağır Hipokalsemi (iCa²⁺ < 0,90–0,95 mmol/L · QTc > 480 ms · Tetani / KMP)',
        criteria:
          'Parestezi, Chvostek/Trousseau (+), kramp, laringospazm, nöbet, uzun QTc/TdP veya hipokalsemik sistolik KY.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! Önce IV %10 Kalsiyum Glukonat bolus + sürekli infüzyon (0,5–2 mg elemental Ca/kg/sa), IV MgSO₄ ve Kalsitriol ile iCa²⁺ ≥ 1,05–1,10 mmol/L sağla!',
      },
      {
        stage: 'Profil 3 — Sendromik Hipoparatiroidizm (DiGeorge 22q11 · APS-1 / APECED · Psödohipoparatiroidizm / AHO)',
        criteria:
          'DiGeorge: konotrunkal kalp + damak/mikrognati + T-hücre yetmezliği · APS-1: Addison · PHP/AHO: obezite + subkütan ossifikasyon + hipotiroidi.',
        anestheticImplication:
          'DİGEORGE’DA IŞINLANMIŞ KAN + EKOKARDİYOGRAFİ + ZOR HAVA YOLU! APS-1’de HPA STRES HİDROKORTİZON! PHP’de VL/USG IV-nöraksiyel ve TSH/T4 kontrolü!',
      },
      {
        stage: 'Profil 4 — Akut Post-Cerrahi Hipoparatiroidizm (Total Tiroidektomi / Paratiroidektomi İlk 24–72 sa)',
        criteria:
          'Düşük post-op PTH (< 10–15 pg/mL), hızla düşen iCa²⁺ ve yükselen PO₄³⁻; eşlik eden boyun ödemi/RLN riski.',
        anestheticImplication:
          '4–6 SAATLİK iCa²⁺/Mg²⁺ + TELEMETRİ! Stridor geliştiğinde boyun hematomu, bilateral RLN felci ve hipokalsemik laringospazmı eş zamanlı değerlendir!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Doğrudan Kan Gazı iCa²⁺, Serum Mg²⁺ ve QTc’yi Optimize Et; Kronik Kalsitriol / PTH Tedavisini Kesme',
      content:
        'Total kalsiyum albümin ve pH değişiklikleriyle yanıltıcıdır; perioperatif kararlarda daima doğrudan kan gazı iCa²⁺ (hedef ≥ 1,05 mmol/L) ve 12-derivasyon EKG QTc (< 460–470 ms) esas alınır. Hipomagnezemi (Mg²⁺ < 1,7 mg/dL) varsa önce IV MgSO₄ ile düzeltilmeden kalsiyum yanıtı alınamaz. Hastanın ameliyat sabahı Kalsitriol/Alfakalsidol, Kalsiyum (PPI alıyorsa Kalsiyum Sitrat!) ve kullanıyorsa rekombinant PTH (Palopegteriparatid) dozu kesilmez; uzun NPO veya majör cerrahide erken IV Kalsiyum Glukonat infüzyon köprüsü kurulur.',
    },
    {
      number: 2,
      title: 'Hiperventilasyonu, Furosemid’i, QTc Uzatan İlaçları ve Korunmasız Sitrat Yükünü Kesinlikle Önle',
      content:
        'Respiratuvar alkaloz (EtCO₂ < 30–32 mmHg) veya IV NaHCO₃, serbest iCa²⁺’yı hızla albümine bağlayarak akut laringospazm, nöbet ve hipotansiyon tetikler — normokapni (EtCO₂ 35–40 mmHg) esastır. Kan/TDP transfüzyonunda veya hızlı albümin infüzyonunda sitrat/protein şelasyonu nedeniyle erken proaktif IV Kalsiyum ve 30–60 dk’da bir kan gazı iCa²⁺ izlemi yapılır. Loop diüretikler (Furosemid — kalsiüri!) ve QTc uzatanlar (Ondansetron, Droperidol, Haloperidol, Amiodaron) kullanılmaz.',
    },
    {
      number: 3,
      title: 'NDNMB Uzamasına Karşı Kantitatif TOF ≥ 0,95 ve Laringospazmsız Yumuşak Ekstübasyon Uygula',
      content:
        'Hipokalsemi nöromusküler kavşakta asetilkolin salımını azaltarak Roküronyum/Veküronyum/Sisatrakuryum etkisini öngörülemez biçimde uzatır; küçük titre dozlar, zorunlu kantitatif TOF ≥ 0,95 ve Roküronyumda Sugammadeks tercih edilir. Hipokalsemik hava yolu aşırı duyarlı olduğundan ekstübasyon öncesi doğrudan iCa²⁺ doğrulanır, tam uyanık ve pürüzsüz ekstübasyon (düşük doz Remifentanil/Lidokain!) yapılır ve başucunda hazır IV %10 Kalsiyum Glukonat bulundurulur.',
    },
    {
      number: 4,
      title: 'Sendromik Eşlikçileri (DiGeorge · APS-1 · Psödohipoparatiroidizm · Fahr) ve IV Kalsiyum Güvenliğini Yönet',
      content:
        'DiGeorge sendromunda konotrunkal kalp anomalisi (TTE!), damak/mikrognati zor hava yolu ve T-hücre immün yetmezliği (Yalnızca IŞINLANMIŞ, lökosit-filtreli kan ürünleri!) unutulmaz. APS-1’de gizli Addison (HPA IV Hidrokortizon!), PHP/AHO’da obezite, hipotiroidi ve subkütan ossifikasyonlar (USG IV/nöraksiyel!) gözetilir. IV Kalsiyum hiçbir zaman NaHCO₃ veya Fosfat ile aynı hattan verilmez; periferik yoldan yalnızca %10 Kalsiyum Glukonat (90 mg elemental Ca/10 mL), santral hattan acil şokta %10 CaCl₂ (272 mg elemental Ca/10 mL) kullanılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Serbest İyonize Kalsiyum (iCa²⁺) & Magnezyum',
      direction: 'stable',
      target: 'Pre/İntra-Op iCa²⁺ ≥ 1,05–1,15 mmol/L · Mg²⁺ ≥ 2,0 mg/dL · Kronik Ayaktan 8,0–8,5 mg/dL',
      rationale:
        'iCa²⁺ < 0,90–0,95 mmol/L laringospazm, uzun QTc/TdP ve katekolamine dirençli miyokard depresyonu riskini hızla artırır.',
    },
    {
      parameter: 'Ventilasyon, Asit-Baz & EKG (QTc Koruması)',
      direction: 'stable',
      target: 'Normokapni (EtCO₂ 35–40 mmHg · Alkaloz ✕!) · QTc < 460–470 ms · QTc-Nötr İlaçlar',
      rationale:
        'Hiperventilasyon iCa²⁺’yı anında düşürür; uzamış ST/QTc üzerine eklenen QTc uzatan ajanlar Torsades de Pointes tetikler.',
    },
    {
      parameter: 'Hemodinami & Nöromusküler Derlenme',
      direction: 'stable',
      target: 'OAB ≥ 65 mmHg (Dirençli Hipotansiyonda iCa²⁺ Bak!) · Kantitatif TOF ≥ 0,95',
      rationale:
        'Hipokalsemik kardiyomiyopati/vazodilatasyon inotroplara dirençlidir; NDNMB uzaması ekstübasyon sonrası solunum yetmezliği yapar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Hiperventilasyon, IV Sodyum Bikarbonat (Aynı Hattan veya Gereksiz Alkaloz!) & Loop Diüretikler (Furosemid)',
        detail:
          'Alkaloz iCa²⁺’yı hızla düşürür; NaHCO₃ + Ca²⁺ aynı hatta kalsiyum karbonat olarak çökelir; Furosemid renal Ca²⁺ atımını artırır.',
        alternative: 'Normokapnik ventilasyon (EtCO₂ 35–40 mmHg), ayrı hattan IV Kalsiyum Glukonat ve volüm optimizasyonu.',
      },
      {
        agent: 'QTc Uzatan Ajanlar (Ondansetron, Droperidol, Haloperidol, Amiodaron, Makrolid/Florokinolonlar)',
        detail:
          'Hipokalsemiye bağlı uzamış ST/QTc zemininde ölümcül Torsades de Pointes (polimorfik VT) tetikler.',
        alternative: 'PONV’de Propofol TIVA + Deksametazon (kısa süreli, dikkatli); sedasyonda Midazolam/Deksmedetomidin (EKG ile!).',
      },
      {
        agent: 'DiGeorge Sendromunda Işınlanmamış Kan Ürünleri & Hızlı Sitratlı Transfüzyon (Kalsiyumsuz!)',
        detail:
          'DiGeorge T-hücre immün yetmezliğinde ışınlanmamış kan ölümcül TA-GVHD yapar; sitratlı TDP/ES iCa²⁺’yı hızla şelatlar.',
        alternative: 'DiGeorge’da mutlaka ışınlanmış lökosit-filtreli ürünler; her transfüzyonda erken kan gazı iCa²⁺ + IV Kalsiyum.',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Roküronyum / Veküronyum / Sisatrakuryum) & Süksinilkolin',
        detail:
          'Hipokalsemi NDNMB bloğunu belirgin uzatır; ağır hipokalsemi/tetani zemininde Süksinilkolin öngörülemez fasikülasyon/yanıt oluşturabilir.',
        alternative: 'Düşük titre Roküronyum + zorunlu kantitatif TOF ≥ 0,95 + Sugammadeks.',
      },
      {
        agent: 'PPI’lar (Kalsiyum Karbonat Emilim Bozukluğu) & Volatil Anestezikler (Miyokard Depresyonu / QTc)',
        detail:
          'PPI mide asidini düşürerek oral Kalsiyum Karbonat emilimini azaltır; yüksek MAC Sevofluran/İzofluran hipokalsemik kalpte QTc uzaması ve hipotansiyonu derinleştirir.',
        alternative: 'Oral geçişte Kalsiyum Sitrat + Kalsitriol; uzun QTc/KMP’de Propofol + Remifentanil TIVA tercih et!',
      },
    ],
    preferred: [
      {
        agent: 'Propofol + Remifentanil TIVA (QTc-Nötr & Yumuşak Ekstübasyon!) + Roküronyum / Sugammadeks',
        detail:
          'QTc’yi uzatmaz, PONV’yi azaltır ve hipokalsemik hava yolunda laringospazm riskini düşüren pürüzsüz ekstübasyon sağlar.',
      },
      {
        agent: '%10 IV Kalsiyum Glukonat (Periferik Güvenli · 90 mg Elemental Ca/10 mL) + IV Magnezyum Sülfat',
        detail:
          'NPO/majör cerrahi köprüsünde ve akut tetani/laringospazm kurtarmasında temel tedavidir (santral acil şokta %10 CaCl₂).',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Aktif D Vitamini (Kalsitriol / Alfakalsidol) & Oral Kalsiyum (Karbonat / Sitrat)',
        action: 'continue',
        actionLabel: 'Ameliyat Sabahı Devam Et · Uzun NPO / Majör Cerrahide IV Kalsiyum Glukonat Köprüsü Kur!',
        timing: 'Sabah dozları az suyla alınır; post-op oral alım gecikirse IV Kalsiyum infüzyonuna (0,5–2 mg elemental Ca/kg/sa) geç',
        rationale:
          'PTH eksikliğinde aktif D vitamini (yarı ömür 4–8 sa) ve kalsiyumun kesilmesi 12–24 saatte ağır hipokalsemi oluşturur.',
      },
      {
        drugClass: 'Rekombinant PTH Tedavisi (Palopegteriparatid / TransCon PTH)',
        action: 'continue',
        actionLabel: 'Kesme! Zorunlu Kesinti / NPO’da 24–48 sa Rebound Ağır Hipokalsemi İçin Yakın iCa²⁺ + IV Ca!',
        timing: 'Endokrinoloji ile günlük SC dozu sürdür; kesilmek zorundaysa erken Kalsitriol + IV Kalsiyum başlat',
        rationale:
          'PTH analoğunun ani kesilmesi hızlı ve derin rebound hipokalsemiye yol açar.',
      },
      {
        drugClass: 'Tiyazid Diüretikler (Hiperkalsiüri Koruması) & APS-1 / PHP Eşlikçi Hormonları',
        action: 'individualize',
        actionLabel: 'Tiyazid K⁺/Mg²⁺ İzlenerek Bireyselleştir · APS-1’de HPA Hidrokortizon · PHP’de Levotiroksin Devam!',
        timing: 'Tiyazid kaynaklı ↓K⁺/↓Mg²⁺ ameliyat öncesi düzeltilir; APS-1 Addison’da indüksiyonda 100 mg IV Hidrokortizon!',
        rationale:
          'Hipomagnezemi ve hipokalemi uzun QTc/TdP riskini katlar; APS-1’de gizli adrenal kriz ölümcüldür.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Semptomatik Hipokalsemi (Tetani, Parestezi, Laringospazm, Nöbet), iCa²⁺ < 0,95 mmol/L (Total Ca < 7,5 mg/dL), QTc > 480–500 ms, Dekompanse Hipokalsemik Kardiyomiyopati veya Düzeltilmemiş Ağır Hipomagnezemi',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce IV Kalsiyum Glukonat + MgSO₄ + Kalsitriol Stabilizasyonu',
      detail:
        'Ağır hipokalsemide anestezi indüksiyonu/ekstübasyonu yüksek laringospazm, TdP ve refrakter kalp yetersizliği riski taşır.',
    },
    {
      condition: 'Optimize Kronik Hipoparatiroidizm (Semptomsuz, iCa²⁺ ≥ 1,00–1,05 mmol/L, Mg²⁺ ≥ 1,8 mg/dL, QTc < 460–470 ms, Sendromik Riskler [DiGeorge/APS-1] Planlı)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Normokapni · QTc-Nötr TIVA · Seri iCa²⁺ · TOF ≥ 0,95)',
      detail:
        'Alkaloz/sitrat koruması, hazır IV Kalsiyum Glukonat ve yumuşak ekstübasyonla elektif cerrahi güvenle yapılabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyoloji, Semptom & Sendrom Taraması: Post-cerrahi (tiroid/paratiroid/boyun) vs otoimmün/APS-1 (Addison, kandidiyazis) vs DiGeorge (kalp ameliyatı/üfürüm, damak/hava yolu, enfeksiyonlar) vs Psödohipoparatiroidizm/AHO (obezite, kısa boyun, subkütan ossifikasyon, hipotiroidi) sorgulanır. Parestezi, kramp, ses kısıklığı/stridor, nöbet, parkinsonizm/rijidite (Fahr!), dispne (hipokalsemik KMP!) ve Chvostek/Trousseau bulguları değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Doğrudan kan gazı iCa²⁺ (altın standart!), Total Ca, albümin, PO₄³⁻, Mg²⁺, K⁺, kreatinin/eGFR (kronik nefrokalsinoz/KBH!), PTH, 25-OH-D ve 12-derivasyon EKG (ST segment uzaması, QTc, aritmi!). Dispne/KMP/DiGeorge şüphesinde TTE; kronik rijidite/nöbette bazal ganglion kalsifikasyonu öyküsü; APS-1/PHP’de TSH/serbest T4 ve sabah kortizolü incelenir.',
      ],
      optimizationAndConsults: [
        'Pre-op iCa²⁺ ≥ 1,05 mmol/L ve Mg²⁺ ≥ 1,8–2,0 mg/dL hedeflenir (düşükse IV Kalsiyum Glukonat + MgSO₄ ile düzelt). DiGeorge’da kan bankasına ışınlanmış ürün talebi önceden iletilir; APS-1’de HPA stres doz Hidrokortizon planlanır; uzun NPO veya GİS cerrahisinde endokrinolojiyle post-op IV Kalsiyum köprüsü belirlenir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'QTc-Nötr & Yumuşak Derlenmeli TIVA (Propofol + Remifentanil) veya Rejyonal Bloklar: Propofol + Remifentanil TIVA uzun QTc riskini en aza indirir ve ekstübasyonda laringospazmı önler. Uygun ekstremite cerrahisinde periferik/rejyonal bloklar hava yolu manipülasyonundan kaçındığı için avantajlıdır (PHP/AHO’da subkütan ossifikasyon nedeniyle USG şart!).',
      ],
      monitoringAndAccess: [
        '5-Derivasyon EKG (QTc ve T/ST izlemi!), Ayrı Güvenli IV Hat (Kalsiyum infüzyonu için NaHCO₃/fosfattan izole!), Majör veya Labil Vakada İnvaziv Arteriyel Hat (1–2 saatlik kan gazı iCa²⁺/pH/K⁺!), Kantitatif TOF ve Isı Probu.',
      ],
      airwayManagement: [
        'Hava Yolu Aşırı Uyarılabilirliği & Sendromik Zor Hava Yolu: DiGeorge (mikrognati, damak yarığı/VPI, kısa boyun) ve PHP/AHO’da (obezite, kısa boyun) 1. basamak videolaringoskop ve küçük çaplı ETT hazırla. Hipokalsemik hava yolunda yüzeyel anestezide entübasyon/ekstübasyon şiddetli laringospazm yapar — yeterli derinlik ve nazik manipülasyon şarttır.',
      ],
      inductionAndMaintenance: [
        'Normokapni + Proaktif Kalsiyum/Sitrat Yönetimi: EtCO₂ 35–40 mmHg tutulur (asla hiperventile etme!). Her 1–2 ünite TDP/ES veya hızlı albümin sonrası doğrudan iCa²⁺ ölçülüp gerekirse 1 g IV %10 Kalsiyum Glukonat eklenir. Açıklanamayan dirençli hipotansiyon veya bradikardi/QTc uzamasında hemen kan gazı iCa²⁺ bak!',
      ],
      ventilationFluidPosition: [
        'Dengeli Kristaloidler (Ringer Laktat Ca²⁺ İçerir — Avantajlı!) & Kalsifikasyon/Kırık Koruması: Hipokalsemik hastada Ringer Laktat (düşük fizyolojik Ca²⁺ içerir; ancak kan ürünleriyle aynı hattan ASLA verilmez — pıhtılaşır!) veya %0,9 NaCl kullanılır; yüksek klorürlü asidoz/alkaloz dalgalanmalarından kaçınılır.',
      ],
      emergenceAndExtubation: [
        'Ekstübasyon Öncesi iCa²⁺ + TOF ≥ 0,95 Doğrulaması & Laringospazm Hazırlığı: Ekstübasyon öncesi son kan gazında iCa²⁺ ≥ 1,05 mmol/L ve kantitatif TOF ≥ 0,95 (Sugammadeks!) teyit edilir. Remifentanil/Lidokain ile yumuşak, tam uyanık ekstübasyon yapılır; başucunda çekili %10 Kalsiyum Glukonat (10–20 mL) hazır bekletilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU / Telemetri & Seri iCa²⁺/Mg²⁺ İzlemi: Majör cerrahi, kan transfüzyonu, uzun QTc veya post-tiroid/paratiroid vakalarında ilk 24–48 saatte 4–6 saatlik iCa²⁺, Mg²⁺, PO₄³⁻ ve telemetri izlemi yapılır. Hiperventilasyona yol açabilecek ağrı ve anksiyete derhal kontrol edilir (ağrı → hiperventilasyon → alkaloz → tetani/laringospazm döngüsü!).',
      ],
      analgesiaStrategy: [
        'Ağrı-Alkaloz Döngüsünü Kıran Multimodal Analjezi: Parasetamol, rejyonal bloklar ve titre Fentanil/Morfin kullanılır; kronik nefrokalsinoz/KBH riski olan hastalarda NSAİİ’lerden kaçınılır; PONV’de uzun QTc varsa Ondansetron yerine Deksametazon/Propofol tercih edilir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Oral Kalsitriol / Kalsiyum / PTH Dönüşü: Hasta güvenle ağızdan alana dek IV Kalsiyum Glukonat infüzyonu sürdürülür; PPI kullananlarda oral Kalsiyum Sitrat tercih edilir, Palopegteriparatid veya Kalsitriol dozu atlandıysa ilk 24–48 saatte rebound hipokalsemi yönünden yakın laboratuvar izlemi yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hypoparathyroidism-anesthesia-pearls',
      title: 'Hipoparatiroidizmde 4 Kritik Ameliyathane İncisi',
      badge: 'Endokrin & Elektrolit',
      tone: 'indigo',
      items: [
        '1. Ağrı → Hiperventilasyon → Laringospazm Döngüsü! PACU’da ağrı veya anksiyete nedeniyle hızlı soluyan (alkaloz!) hipoparatiroidi hastasında serbest iCa²⁺ dakikalar içinde düşerek ani karpopedal tetani ve şiddetli laringospazm başlatabilir — etkili analjezi + sakinleştirme + acil IV Kalsiyum Glukonat hayat kurtarır!',
        '2. İnotropa Dirençli Şok / Kalp Yetersizliğinde iCa²⁺’ya Bak: Kronik veya akut hipokalsemi miyokard kontraktilitesini doğrudan çökertir; Noradrenalin, Dobutamin ve Adrenalin dozlarını tırmandırmak yerine 1–2 g IV Kalsiyum Glukonat (veya santral CaCl₂) verildiğinde kalp debisi ve kan basıncı dramatik biçimde toparlanır!',
        '3. CaCl₂ vs Kalsiyum Glukonat (3 Kat Fark ve Ekstravazasyon!): 10 mL %10 Kalsiyum Klorür = 272 mg elemental Ca (yalnızca santral hat — periferik sızmada derin cilt nekrozu!); 10 mL %10 Kalsiyum Glukonat = 90–93 mg elemental Ca (periferik hattan güvenle verilebilir!). İkisini de ASLA Bikarbonat veya Fosfatla aynı hattan verme!',
        '4. DiGeorge’da Işınlanmış Kan + APS-1’de Hidrokortizon: Cerrahi dışı hipoparatiroidi gördüğünde hemen sendromu sor — DiGeorge (22q11) hastasına ışınlanmamış eritrosit/trombosit vermek ölümcül TA-GVHD’ye, APS-1 (Addison eşlikli) hastaya stres doz Hidrokortizon vermemek ise adrenal krize yol açar!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Hipokalsemik Laringospazm, Tetani / Nöbet, Uzun QTc Torsades de Pointes veya Hipokalsemik Şok',
    subtitle: 'İlk 60 Saniyede %100 O₂ + 1–2 g IV %10 Kalsiyum Glukonat (Santral Şokta CaCl₂) + IV MgSO₄ + Hiperventilasyonu Durdur!',
    triggers: [
      'İntraoperatif/PACU hiperventilasyon (alkaloz), sitratlı kan/TDP transfüzyonu veya NaHCO₃ sonrası serbest iCa²⁺’nın hızla çökmesi (< 0,85–0,90 mmol/L)',
      'Post-tiroidektomi/paratiroidektomi erken PTH kaybı, Furosemid/QTc-uzatan ilaç uygulanması veya kronik Kalsitriol/Palopegteriparatid kesilmesi',
    ],
    recognition: [
      'HAVA YOLU / NÖROMUSKÜLER: Ani inspiratuvar stridor, tam laringospazm, bronkospazm, karpopedal tetani, perioral uyuşma veya jeneralize nöbet.',
      'KARDİYAK / EKG: Belirgin ST segment ve QTc uzaması (> 500 ms), sık VES, polimorfik VT (Torsades de Pointes) veya inotroplara dirençli derin hipotansiyon/bradikardi.',
    ],
    immediateSteps: [
      '1. HAVA YOLU + ALKALOZ/TETİKLEYİCİ DURDURMA: %100 O₂ + pozitif basınçlı maske (CPAP) + Larson manevrası; hiperventilasyon varsa dakika ventilasyonunu azalt (EtCO₂ 35–40 mmHg!); QTc uzatanları, Furosemid’i ve sitratlı hızlı infüzyonu durdur (boyun cerrahisi sonrası stridorda eş zamanlı boyun hematomu / SCOOP kontrol et!).',
      '2. ACİL IV KALSİYUM KURTARMA: Derhal 10–20 mL (1–2 g) %10 IV Kalsiyum Glukonat’ı EKG monitörizasyonu altında 10 dakikada ver (kardiyak arrest veya ağır şokta santral hattan 5–10 mL %10 CaCl₂!). Ardından tekrarlayan düşüşü önlemek için sürekli IV Kalsiyum Glukonat infüzyonu (0,5–2 mg elemental Ca/kg/sa) başlat (NaHCO₃/Fosfat ile ayrı hat!).',
      '3. MAGNEZYUM & TORSADES DE POİNTES (TdP): Hipomagnezemiyi ve uzun QTc/TdP’yi kırmak için derhal 2 g IV MgSO₄ uygula (TdP’de 1–2 dk’da + hemodinamik instabilitede anında defibrilasyon; K⁺ ≥ 4,0–4,5 mEq/L hedefle!).',
      '4. NEDENE YÖNELİK & SERİ TAKİP: 1–2 saatte bir doğrudan kan gazı iCa²⁺, Mg²⁺, PO₄³⁻, K⁺ ve EKG QTc izle; oral/NG mümkün olur olmaz Kalsitriol ve Kalsiyum desteğini yeniden başlat.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler / Torsades de Pointes Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Etiyoloji doğrulandı (post-cerrahi vs DiGeorge [ışınlanmış kan + TTE + zor hava yolu] vs APS-1 [Addison HPA!] vs PHP/AHO [ossifikasyon/TSH])',
    'Pre-op doğrudan kan gazı iCa²⁺ (≥ 1,05 mmol/L), Mg²⁺ (≥ 1,8–2,0 mg/dL), PO₄³⁻, böbrek fonksiyonu (nefrokalsinoz!) ve 12-derivasyon EKG QTc (< 470 ms) kontrol edildi',
    'Sabah Kalsitriol/Kalsiyum/Palopegteriparatid dozu verildi; uzun NPO/majör vakada IV Kalsiyum Glukonat köprüsü ve ayrı IV hat hazırlandı',
    'Hiperventilasyon (EtCO₂ 35–40 mmHg), Furosemid, QTc uzatanlar (Ondansetron/Haloperidol) ve Bikarbonat-Kalsiyum aynı hat karışımı yasaklandı',
    'QTc-nötr TIVA, kantitatif TOF ≥ 0,95 (Sugammadeks), ekstübasyon öncesi iCa²⁺ kontrolü ve başucunda hazır %10 IV Kalsiyum Glukonat sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Hipokalsemi (iCa²⁺ · Sitrat Şelasyonu · IV Kalsiyum Doz & Laringospazm Yönetimi)',
      href: '#arac=comorbidities&sub=hypocalcemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Hiperparatiroidizm & Paratiroidektomi (Post-Cerrahi Hipoparatiroidizm & Aç Kemik Farkı)',
      href: '#arac=comorbidities&sub=hyperparathyroidism',
      badge: 'Endokrin',
    },
    {
      label: 'Kalsiyum Bozuklukları İnteraktif İnfografik (iCa²⁺ · QTc · Vakalar & Doz Hesabı)',
      href: '#infografik=calcium-disorders-icu',
      badge: 'İnfografik',
    },
    {
      label: 'Tiroid Tümörleri & Guatr (Total Tiroidektomi Kaynaklı Post-Op Hipoparatiroidizm)',
      href: '#arac=comorbidities&sub=thyroid-tumors-and-goiter',
      badge: 'Endokrin',
    },
    {
      label: 'Uzun QT Sendromu (ST/QTc Uzaması & QTc-Nötr Anestezi / TdP Koruması)',
      href: '#arac=comorbidities&sub=long-qt-syndrome',
      badge: 'Aritmi',
    },
    {
      label: 'Kalp Yetersizliği — HFrEF (İnotropa Dirençli Hipokalsemik Kardiyomiyopati Yönetimi)',
      href: '#arac=comorbidities&sub=heart-failure-hfref',
      badge: 'KVS',
    },
    {
      label: 'Adrenal Yetmezlik & Addison (APS-1 / APECED Birlikteliğinde HPA Stres Steroidi)',
      href: '#arac=comorbidities&sub=adrenal-insufficiency',
      badge: 'Endokrin',
    },
    {
      label: 'Kronik Böbrek Hastalığı & Nefrolitiyazis (Kronik Tedaviye Bağlı Hiperkalsiüri / Nefrokalsinoz)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'Malign Aritmiler Acil Protokolü (Hipokalsemik Uzun QTc & Torsades de Pointes)',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil',
    },
    {
      label: 'Akut Hava Yolu Obstrüksiyonu Acil Protokolü (Hipokalsemik Laringospazm & Boyun Stridoru)',
      href: '#arac=emergencies&sub=airway-obstruction',
      badge: 'Acil',
    },
    {
      label: 'Magnezyum Sülfat Protokolü (Fonksiyonel PTH Kilidi Çözümü & Torsades de Pointes)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (QTc-Nötr TIVA & Laringospazm Korumalı Yumuşak Derlenme)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Khan AA, Guyatt G, Ali DS, et al. Management of Hypoparathyroidism (Summary Statement and Guidelines from the Second International Workshop). J Bone Miner Res. 2022;37(12):2568–2585 & Bollerslev J et al. European Society of Endocrinology Clinical Guideline: Treatment of chronic hypoparathyroidism in adults. Eur J Endocrinol. 2015;173(2):G1–G20.',
      type: 'guideline',
      note: 'Kronik düşük-normal Ca²⁺ (8,0–8,5 mg/dL) hedefi, Kalsitriol + Kalsiyum Sitrat/Karbonat, hiperkalsiüri/nefrokalsinoz için Tiyazid, PTH analogları (Palopegteriparatid) ve post-cerrahi izlem.',
    },
    {
      citation:
        'Mantovani G, Bastepe M, Monk D, et al. Diagnosis and management of pseudohypoparathyroidism and related disorders: first international Consensus Statement. Nat Rev Endocrinol. 2018;14(8):476–500.',
      type: 'guideline',
      note: 'Psödohipoparatiroidizm / Albright Herediter Osteodistrofisi (AHO), yüksek PTH ile direnç, subkütan ossifikasyonlar ve eşlik eden TSH/GHRH direnci.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Hypoparathyroidism, DiGeorge Syndrome & Calcium Homeostasis.',
      type: 'textbook',
      note: 'Hiperventilasyon/alkaloz kaynaklı akut iCa²⁺ düşüşü, laringospazm, hipokalsemik kardiyomiyopati, uzamış NDNMB, CaCl₂ vs Ca Glukonat farkı ve DiGeorge ışınlanmış kan kuralı.',
    },
  ],
};
