import { ComorbidityDefinition } from '../../types/comorbidities';

export const fbp1Deficiency: ComorbidityDefinition = {
  id: 'fbp1-deficiency',
  name: 'Fruktoz-1,6-Bisfosfataz (FBP1) Eksikliği (ORPHA:348 · Fruktoz / Sükroz / Sorbitol / Gliserol [Propofol!] YASAĞI · Laktik Asidoz)',
  englishName: 'Fructose-1,6-Bisphosphatase (FBP1) Deficiency',
  shortCode: 'FBP1 Eksikliği (ORPHA:348)',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['hepatobilier_gis'],
  isOrphan: true,
  orphaCode: 'ORPHA:348',
  aliases: [
    'Fructose-1,6-Bisphosphatase Deficiency',
    'FBP1 Deficiency',
    'FBP1 Eksikliği',
    'Fruktoz-1,6-Bisfosfataz Eksikliği',
    'ORPHA:348',
    'Glukoneogenez Kusuru',
    'Herediter Fruktoz İntoleransı',
    'HFI',
    'ORPHA:469',
    'Gliserol Yasağı',
    'Sorbitol Yasağı',
  ],
  tags: [
    {
      label: 'FRUKTOZ · SÜKROZ · SORBİTOL · GLİSEROL MUTLAK ✕! (Propofol Emülsiyonu %2,25 Gliserol İçerir → KAÇIN!)',
      tone: 'rose',
    },
    {
      label: 'Açlıkta Glikojen Bitince Ani Hipoglisemi + Ağır Laktik Asidoz → İlk Vaka + Erken IV %10 Dekstroz (4–8 mg/kg/dk)!',
      tone: 'amber',
    },
    {
      label: 'Ringer Laktat MUTLAK ✕ · Şekerli/Sorbitollü Oral Şurup & Gliserol Supozituvar ✕ · Seri KŞ & Laktat!',
      tone: 'indigo',
    },
    {
      label: 'Sevofluran / Desfluran + Remifentanil / Fentanil + Rokuronyum · HFI (ORPHA:469) Ayırıcı İnci Dahil',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia / GeneReviews (FBP1 · ORPHA:348) · Stoelting’s 8e',
  summary:
    'Fruktoz-1,6-bisfosfataz (FBP1) eksikliği (ORPHA:348), glukojenoliz sağlam kalırken tüm glukoneogenez yolunu bloke eden ve açlık, ateş, kusma ya da fruktoz/sükroz/sorbitol/gliserol maruziyetiyle ani derin hipoglisemi, ağır laktik asidoz (laktat > 10 mmol/L), ketoz ve hepatomegaliye yol açan nadir bir karbonhidrat metabolizması hastalığıdır. Perioperatif güvenlik; fruktoz, sükroz, sorbitol ve gliserolün (Propofol emülsiyonundaki %2,25 gliserol ve pediatrik şuruplar/supozituvarlar dahil!) kesin yasağına, Ringer Laktattan kaçınmaya ve açlık başlar başlamaz laktatsız IV %10 Dekstroz infüzyonuna dayanır.',
  redFlagBanner: {
    title: 'FBP1 Eksikliğinde 5 Hayati Anestezi Tuzağı',
    message:
      '1) Fruktoz, sükroz, sorbitol ve gliserol yasağı (Propofol gliserol tuzağı!): FBP1 eksikliğinde fruktoz, sükroz, sorbitol ve gliserol glukoza dönüşemez; hücre içi ATP ve inorganik fosfatı tüketip ani ağır hipoglisemi ve laktik asidoz tetikler. Çoğu %1 Propofol emülsiyonu izotonisite ajanı olarak ~22,5 mg/mL (%2,25) GLİSEROL içerdiğinden Propofol’den (özellikle infüzyon/TIVA’dan) kaçınılır; ayrıca pediatrik oral şuruplar (sükroz/sorbitol!) ve gliserol supozituvarları kesinlikle yasaktır. 2) Açlık ve cerrahi streste ani metabolik çöküş: Glikojenoliz sağlam olduğu için beslenirken tamamen normal görünen hasta, 8–12 saatlik açlık, kusma veya cerrahi stresle karaciğer glikojeni tükendiği anda saatler içinde ölümcül hipoglisemi ve ağır laktik asidoza girer; hasta sabah ilk vaka alınır ve açlık başlar başlamaz kesintisiz IV %10 Dekstroz (çocuk 4–8 mg/kg/dk, erişkin 2–4 mg/kg/dk) başlanır. 3) Ringer Laktat ve glukagon yasağı: Karaciğer laktatı glukoza çeviremediği için Ringer Laktat laktik asidozu ağırlaştırır (%0,9 NaCl + %10 Dekstroz kullanılır!); açlıkta glikojen depoları boşaldığından Glukagon etkisizdir ve hipogliseminin tek tedavisi IV Dekstrozdur. 4) Postoperatif kusma ve ateşin yüksek kriz riski: Postoperatif bulantı-kusma (PONV) oral alımı keserek saatler içinde krizi tetikler; agresif PONV profilaksisi (Ondansetron + Deksametazon, sorbitol/fruktozsuz!) ve oral alım tam oturana dek IV dekstroz devamı şarttır. 5) Herediter Fruktoz İntoleransı (HFI · ORPHA:469) ile ortak yasak: HFI hastalarında da fruktoz, sükroz ve sorbitol içeren her türlü IV/oral preparat ani fulminan karaciğer-böbrek yetmezliği ve hipoglisemi yapar; eczane onayı olmadan hiçbir şurup veya katkı maddeli solüsyon verilmez.',
  },
  cockpitHighlights: [
    {
      label: '4 Yasaklı Substrat',
      value: 'Fruktoz · Sükroz · Sorbitol · Gliserol ✕',
      detail: 'Propofol emülsiyonu %2,25 GLİSEROL içerir (özellikle TIVA ✕)! Oral şuruplar (sükroz/sorbitol) ve gliserol fitil ✕!',
      tone: 'rose',
    },
    {
      label: 'Erken IV Dekstroz',
      value: '%0,9 NaCl + %10 Dekstroz · RL ✕',
      detail: 'Sabah ilk vaka · Çocuk 4–8, erişkin 2–4 mg/kg/dk kesintisiz glukoz · Ringer Laktat ✕ · 1–2 sa KŞ & laktat!',
      tone: 'amber',
    },
    {
      label: 'Güvenli Anestezi',
      value: 'Sevofluran / Desfluran + Remi / Fent.',
      detail: 'Propofol yerine inhalasyon (Sevofluran) veya Midazolam/Etomidat/Ketamin + opioid + Rokuronyum/Sisatrakuryum!',
      tone: 'emerald',
    },
    {
      label: 'Glikojenoliz Farkı',
      value: 'Tokken Normal · Açken Ani Çöküş',
      detail: 'Glikojen bitince (8–12 sa veya ateş/kusma) ani hipoglisemi + laktat > 10 mmol/L! Glukagon açlıkta etkisiz!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Glukoneogenez Blokajı vs Korunmuş Glikojenoliz: Fruktoz-1,6-bisfosfataz (FBP1), laktat, pirüvat, alanin, gliserol ve fruktozdan yeni glukoz sentezini sağlayan glukoneogenez yolunun anahtar enzimidir. Glikojenoliz sağlam olduğu için hastalar düzenli beslenirken normal gelişim ve normal laboratuvar gösterir (GSD I’den farkı!). Ancak açlık, ateş, enfeksiyon, kusma veya cerrahi stres karaciğer glikojen depolarını tükettiğinde glukoneogenez çalışmadığı için kan şekeri aniden çöker; laktat, pirüvat, alanin ve keton cisimleri birikerek ağır laktik asidoz (pH < 7,15), hiperventilasyon, hepatomegali ve koma oluşturur.',
    'Fruktoz, Sükroz, Sorbitol ve Gliserol Toksisitesi (Propofol Gliserol İncisi!): Fruktoz, sükroz (glukoz+fruktoz), sorbitol (vücutta fruktoza çevrilir) ve gliserol FBP1 bloğunun gerisinde fruktoz-1-fosfat ve gliserol-3-fosfat olarak birikir → karaciğer hücre içi inorganik fosfat (Pi) ve ATP hızla tükenir, kalan glikojenoliz de inhibe olur ve ağır hipoglisemi + laktik asidoz patlar. Standart %1 Propofol emülsiyonunda izotonisite ajanı olarak ~22,5 mg/mL (%2,25) gliserol bulunduğundan FBP1 eksikliğinde Propofol (özellikle sürekli infüzyon/yüksek doz) yerine gliserolsüz ajanlar (Sevofluran/Desfluran, Midazolam, Etomidat, Ketamin, opioidler) tercih edilir!',
    'Yaşla Artan Açlık Toleransı Ancak Kalıcı Kriz Riski: Büyüdükçe karaciğer glikojen deposu arttığından erişkinlerde açlık toleransı biraz iyileşir; yine de majör cerrahi, gebelik/doğum, ağır enfeksiyon veya yanlışlıkla sorbitol/fruktoz/gliserol maruziyeti her yaşta ölümcül laktik asidoz krizi tetikleyebilir.',
  ],
  severityClassification: {
    title: 'FBP1 Eksikliği (ORPHA:348) Perioperatif Risk Evrelemesi',
    rows: [
      {
        stage: 'Stabil İyi Kontrollü FBP1 Eksikliği (Normal Bazal KŞ & Laktat · Enfeksiyon Yok)',
        criteria:
          'Fruktoz/sükroz/sorbitol/gliserolden arınmış diyet, normal KŞ ve laktat (< 2 mmol/L), aktif kusma/ateş yok.',
        anestheticImplication:
          'Sabah ilk vaka, açlık başlarken laktatsız IV %10 Dekstroz (4–8 mg/kg/dk çocuk / 2–4 mg/kg/dk erişkin), Propofol/gliserol ve RL yasağı, Sevofluran + opioid ve 1–2 sa KŞ/laktat izlemiyle güvenle yönetilir.',
      },
      {
        stage: 'Yüksek Stresli Majör Cerrahi · Bebek / Küçük Çocuk (Düşük Glikojen Deposu) veya Gebelik / Doğum',
        criteria:
          'Glikojen rezervi sınırlı bebekler, uzun batın/kardiyak cerrahi veya doğum eylemi (yüksek enerji tüketimi!).',
        anestheticImplication:
          'YÜKSEK METABOLİK KRİZ RİSKİ! Erken yüksek hızda IV %10 Dekstroz (6–8 mg/kg/dk), invaziv arterle saatlik KŞ/laktat/pH, agresif PONV profilaksisi ve post-op HDU/YBÜ izlemi şarttır.',
      },
      {
        stage: 'Akut Metabolik Dekompansasyon (Hipoglisemi + Ağır Laktik Asidoz + Ketoz)',
        criteria:
          'KŞ < 60–70 mg/dL, laktat > 5–10 mmol/L, pH < 7,25, hiperventilasyon, kusma, hepatomegali veya letarji.',
        anestheticImplication:
          'ELEKTİF CERRAHİ MUTLAK ERTELENİR! Acil IV %10 Dekstroz bolusu + yüksek hızlı infüzyon + gerekirse IV Sodyum Bikarbonat ile YBÜ stabilizasyonu yapılır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Dört Yasaklı Substratı (Fruktoz · Sükroz · Sorbitol · Gliserol) Ameliyathaneden Tamamen Uzaklaştır!',
      content:
        'Ameliyathanedeki en gizli tuzak standart %1 Propofol emülsiyonundaki %2,25 GLİSEROL (~22,5 mg/mL) ile pediatrik oral şuruplardaki (Parasetamol, Midazolam, İbuprofen şurupları!) SÜKROZ/SORBİTOL ve kabızlık fitillerindeki GLİSEROLDÜR! Propofol’den (özellikle infüzyon/TIVA’dan) kaçınılır; tüm oral/IV ilaçların yardımcı madde listesi eczaneyle önceden doğrulanır.',
    },
    {
      number: 2,
      title: 'Sabah İlk Vaka & Açlık Başlar Başlamaz Kesintisiz IV %10 Dekstroz (Ringer Laktat ✕!)',
      content:
        'Karaciğer glikojeni tükenmeden glukoneogenez ihtiyacını tamamen baskılamak için hasta sabah ilk vaka alınır ve açlık başladığında (veya ameliyat öncesi akşamdan itibaren!) %0,9 NaCl içinde kesintisiz IV %10 Dekstroz (çocukta 4–8 mg/kg/dk, erişkinde 2–4 mg/kg/dk) başlanır. Ringer Laktat ve laktatlı sıvılar kesin yasaktır; KŞ 90–150 mg/dL aralığında tutulur ve 1–2 saatte bir KŞ + AKG/laktat ölçülür.',
    },
    {
      number: 3,
      title: 'Güvenli Anestezi Omurgası: Sevofluran / Desfluran + Remifentanil / Fentanil + Rokuronyum / Sisatrakuryum',
      content:
        'İnhalasyon indüksiyonu/idamesi (Sevofluran/Desfluran), Midazolam, Etomidat, Ketamin, Fentanil/Remifentanil, Rokuronyum (+ Sugammadeks) ve Sisatrakuryum gliserol/fruktoz/sorbitol içermez ve FBP1 eksikliğinde tamamen güvenlidir. Uygun cerrahilerde USG rejyonal/nöraksiyel anestezi cerrahi stres yanıtını azaltarak metabolik stabiliteye katkı sağlar.',
    },
    {
      number: 4,
      title: 'Agresif PONV Profilaksisi & Postoperatif Oral Alım Oturana Dek IV Dekstroz Devamı',
      content:
        'Postoperatif tek bir kusma atağı dahi oral karbonhidratı kesip birkaç saat içinde ağır hipoglisemi ve laktik asidoza yol açabilir → ikili PONV profilaksisi (IV Ondansetron + IV Deksametazon — şekersiz/sorbitolsüz!) standarttır. Hasta fruktozsuz/sükrozsuz normal oral diyeti tamamen tolere edene dek IV %10 Dekstroz infüzyonu kesinlikle kapatılmaz.',
    },
    {
      number: 5,
      title: 'Hipoglisemide Glukagon Yerine Doğrudan IV Dekstroz + Ağır Laktik Asidozda Sodyum Bikarbonat',
      content:
        'Açlık krizi geliştiğinde karaciğer glikojeni zaten tükendiği için Glukagon işe yaramaz. Derhal IV %10 Dekstroz bolusu (2 mL/kg) ve yüksek hızlı infüzyon (6–10 mg/kg/dk) uygulanır; pH < 7,15–7,20 refrakter laktik asidozda IV Sodyum Bikarbonat eklenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Glukoz & Laktat / Asit-Baz Dengesi',
      direction: 'stable',
      target: 'KŞ 90–150 mg/dL (%0,9 NaCl + %10 Dekstroz · q1–2h) · Laktat < 2–3 mmol/L · pH ≥ 7,35',
      rationale: 'Yeterli eksojen glukoz glukoneogenez talebini baskılar ve laktat/keton birikimini tamamen önler.',
    },
    {
      parameter: 'Normotermi & Perfüzyon',
      direction: 'stable',
      target: 'OAB Yaşa Uygun Normal · Çekirdek Isı 36,5–37,0 °C · Ateş & Titreme ✕',
      rationale: 'Ateş, hipoperfüzyon ve titreme glikojen tüketimini ve laktat üretimini hızlandırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Fruktoz, Sükroz, Sorbitol ve Gliserol İçeren Tüm IV / Oral / Rektal Preparatlar',
        detail: 'Hücre içi ATP ve fosfatı tüketip ani ağır hipoglisemi, laktik asidoz ve hepatotoksisite (HFI’de fulminan karaciğer-böbrek yetmezliği!) tetikler.',
        alternative: 'Eczane doğrulanmış saf glukoz (%10 Dekstroz), %0,9 NaCl ve sorbitolsüz/sükrozsuz IV preparatlar',
      },
      {
        agent: 'Propofol Lipid Emülsiyonu (Özellikle İnfüzyon / TIVA — %2,25 Gliserol İçeriği!)',
        detail: 'Standart Propofol flakonları izotonisite ajanı olarak ~22,5 mg/mL gliserol içerir; gliserol FBP1 bloğu gerisinde birikip hipoglisemi ve laktik asidoz yapabilir.',
        alternative: 'Sevofluran/Desfluran (inhalasyon indüksiyonu/idamesi) veya Midazolam / Etomidat / Ketamin + Remifentanil / Fentanil',
      },
      {
        agent: 'Ringer Laktat / Hartmann & Açlık Krizinde Glukagon',
        detail: 'Laktat glukoza çevrilemediğinden laktik asidozu ağırlaştırır; glikojen boşaldığından Glukagon etkisizdir.',
        alternative: '%0,9 NaCl + %10 Dekstroz ve hipoglisemide doğrudan IV %10 Dekstroz bolusu',
      },
    ],
    caution: [
      {
        agent: 'Pediatrik Oral Premedikasyon ve Analjezik Şurupları (Midazolam / Parasetamol / İbuprofen Şurup)',
        detail: 'Birçok ticari pediatrik oral süspansiyon tatlandırıcı/çözücü olarak SÜKROZ, SORBİTOL veya GLİSEROL içerir!',
        alternative: 'Yalnızca IV formülasyonları (IV Parasetamol, IV Midazolam — gliserol/sorbitolsüz!) veya prospektüsü doğrulanmış tablet/çözeltileri kullan',
      },
      {
        agent: 'Mannitol (Ozmotik Diüretik)',
        detail: 'Kimyasal olarak şeker alkolüdür (vücutta çok az metabolize olsa da bazı protokoller ihtiyatlıdır ve sorbitol içeren eşdeğerlerle karışmamalıdır).',
        alternative: 'İntrakraniyal basınç düşürme gerekirse Hipertonik Salin (%3 NaCl) tercih et',
      },
    ],
    preferred: [
      {
        agent: 'Sevofluran / Desfluran + Remifentanil / Fentanil + Rokuronyum (+ Sugammadeks) veya Sisatrakuryum',
        detail: 'Gliserol, sorbitol ve fruktoz içermeyen, hızlı derlenme ve erken oral alım sağlayan güvenli anestezi omurgasıdır.',
      },
      {
        agent: '%0,9 NaCl + %10 Dekstroz + IV Ondansetron + IV Deksametazon + IV Parasetamol',
        detail: 'Glukoneogenezi baskılar, kusmayı önler ve metabolik krizi tamamen engeller.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Gece Çiğ Mısır Nişastası / Fruktozsuz Diyet Planı',
        action: 'individualize',
        actionLabel: 'AÇLIK BAŞLAR BAŞLAMAZ KESİNTİSİZ IV %10 DEKSTROZA GEÇ',
        timing: 'Son öğün/mısır nişastasından sonra açlık uzamadan %0,9 NaCl + %10 Dekstroz başlatılır',
        rationale: 'Karaciğer glikojeni tükenmeden eksojen glukoz sunarak metabolik krizi önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Enfeksiyon / Ateş, Kusma, Hipoglisemi veya Yükselmiş Laktat (> 3–4 mmol/L)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — IV %10 Dekstroz ile Tam Metabolik Stabilizasyon',
      detail: 'Enfeksiyon ve ateş glikojen tüketimini hızlandırarak ağır perioperatif laktik asidoz krizi yaratır.',
    },
    {
      condition: 'Stabil FBP1 Eksikliği (Sabah İlk Vaka · IV %10 Dekstroz Hazır · Propofol / Gliserol / Sorbitol / RL Dışlanmış)',
      decision: 'proceed',
      decisionLabel: 'FBP1 (ORPHA:348) Protokolüyle Güvenle Devam',
      detail: 'Glukoz infüzyonu ve güvenli ajan seçimiyle düşük riskle yönetilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Önceki hipoglisemi/laktik asidoz kriz sıklığı, açlık tolerans süresi, gece mısır nişastası kullanımı ve eşlik eden hepatomegali belgelenir; ameliyathane dosyasına “FRUKTOZ · SÜKROZ · SORBİTOL · GLİSEROL (PROPOFOL!) · RİNGER LAKTAT YASAK” uyarısı eklenir.',
      ],
      diagnosticsAndLabs: [
        'Bazal KŞ, arteriyel/venöz kan gazı + laktat, KCFT, elektrolitler ve ürik asit.',
      ],
      optimizationAndConsults: [
        'Sabah İLK VAKA planlanır; açlık başlarken %0,9 NaCl + %10 Dekstroz infüzyonu (çocuk 4–8, erişkin 2–4 mg/kg/dk) açılır; eczaneyle tüm kullanılacak ilaçların gliserol/sorbitol/sükroz içermediği doğrulanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Sevofluran/Desfluran + Remifentanil/Fentanil + Rokuronyum (+ Sugammadeks) veya Sisatrakuryum (+ uygun vakada USG rejyonal blok). Propofol emülsiyonundan (%2,25 gliserol!) kaçınılır.',
      ],
      monitoringAndAccess: [
        'Ayrı güvenilir kesintisiz dekstroz IV hattı; orta-majör vakada 1–2 saatte bir KŞ + AKG/laktat ölçümü; çekirdek ısı ve kantitatif TOF.',
      ],
      inductionAndMaintenance: [
        'Ringer Laktat ✕! %0,9 NaCl + %10 Dekstroz kesintisiz sürdürülür (hedef KŞ 90–150 mg/dL); ikili PONV profilaksisi (IV Ondansetron + IV Deksametazon) uygulanır.',
      ],
      ventilationFluidPosition: [
        'Sıkı normotermi (≥ 36,5 °C — titreme ve ateş laktatı artırır!) ve övolemi.',
      ],
      emergenceAndExtubation: [
        'KŞ, laktat ve kantitatif TOF ≥ 0,95 doğrulanarak ekstübe edilir; IV %10 Dekstroz PACU’da kesintisiz sürer.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İlk 12–24 saat 1–2 saatlik KŞ ve 2–4 saatlik laktat/pH takibi; ateş ve kusma derhal agresif biçimde tedavi edilir.',
      ],
      analgesiaStrategy: [
        'Sorbitol/sükrozsuz IV Parasetamol + USG rejyonal blok + dikkatli titre kısa etkili opioid (pediatrik oral şurupların prospektüsü kontrol edilmeden ASLA verilmez!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Fruktozsuz/sükrozsuz oral beslenme tam tolere edilmeden IV %10 Dekstroz kesinlikle kapatılmaz.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'fbp1-vs-hfi-and-propofol-glycerol',
      title: 'Kritik Yardımcı Madde Tuzağı: Propofol Gliserolü & Herediter Fruktoz İntoleransı (HFI · ORPHA:469)',
      badge: 'Yardımcı Madde',
      tone: 'amber',
      items: [
        'Neden Propofol Dikkat/Kaçın?: Standart %1 Propofol (10 mg/mL) lipid emülsiyonlarının neredeyse tamamı ~22,5 mg/mL GLİSEROL içerir (100 mL Propofol = 2,25 g IV gliserol!). Gliserol sağlıklı bireyde glukoneogenezle glukoza döner, ancak FBP1 eksikliğinde gliserol-3-fosfat olarak birikip ATP/fosfatı tüketir ve ağır hipoglisemi + laktik asidoz tetikler → Sevofluran/Desfluran + opioid çok daha güvenli 1. basamaktır!',
        'Herediter Fruktoz İntoleransı (HFI · Aldolaz B Eksikliği · ORPHA:469): FBP1 eksikliğiyle aynı fruktoz, sükroz ve sorbitol yasağını paylaşır! HFI’de gliserol ve açlık (glukoneogenez sağlam olduğundan!) FBP1 kadar ağır etki yapmasa da yanlışlıkla verilen fruktoz/sorbitol içeren IV veya oral preparatlar saatler içinde fulminan karaciğer-böbrek yetmezliği ve ölümcül hipoglisemi oluşturur.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'FBP1 Akut Hipoglisemi + Şiddetli Laktik Asidoz & Ketoz Krizi',
    subtitle: 'İlk 60 Saniyede Yüksek Hızlı IV %10 Dekstroz ve Asidoz / Elektrolit Kurtarma',
    triggers: [
      'Uzamış açlık, postoperatif kusma, ateş veya cerrahi stres',
      'Yanlışlıkla fruktoz, sükroz, sorbitol, gliserol (Propofol!) veya Ringer Laktat uygulanması',
    ],
    recognition: [
      'KŞ < 60–70 mg/dL, hızla yükselen laktat (> 6–15 mmol/L), derin yüksek anyon açıklı metabolik asidoz (pH < 7,20), Kussmaul hiperventilasyonu, ketonüri, hepatomegali, taşikardi ve letarji/nöbet.',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİLERİ KES & DERHAL IV DEKSTROZ VER: Propofol/RL/şüpheli tüm ürünleri kes! Glukagon VERME! Derhal %10 Dekstroz 2 mL/kg IV bolus (erişkinde 150–250 mL) ve ardından 6–10 mg/kg/dk (erişkinde 4–5 mg/kg/dk) sürekli %10 Dekstroz infüzyonu başlat!',
      '2. AĞIR LAKTİK ASİDOZ & İZLEM: pH < 7,15–7,20 dirençli asidozda IV Sodyum Bikarbonat (1–2 mEq/kg yavaş) ekle; 15–30 dk’da bir KŞ, AKG, laktat, K⁺ ve fosfat (PO₄³⁻!) izle; hasta düzelene kadar YBÜ’de takip et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-hypoglycemia',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Hipoglisemi Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Ameliyathane ve eczanede FRUKTOZ, SÜKROZ, SORBİTOL, GLİSEROL (Propofol!) ve RİNGER LAKTAT yasağı teyit edildi',
    'Sabah İLK VAKA planlandı ve açlık başlar başlamaz %0,9 NaCl + %10 Dekstroz (4–8 mg/kg/dk çocuk / 2–4 mg/kg/dk erişkin) açıldı',
    'Gliserolsüz anestezi rejimi (Sevofluran/Desfluran + Remifentanil/Fentanil + Rokuronyum/Sugammadeks) seçildi',
    '1–2 saatlik seri KŞ + AKG/laktat, ikili PONV profilaksisi (Ondansetron + Deksametazon) ve normotermi planlandı',
    'Post-op fruktozsuz/sükrozsuz oral beslenme tam tolere edilmeden IV %10 Dekstrozun kesilmeyeceği ekibe not edildi',
  ],
  contextualLinks: [
    {
      label: 'İntraoperatif Hipoglisemi Krizi (Not: FBP1’de Glukagon Açlıkta Etkisizdir!)',
      href: '#arac=emergencies&sub=intraop-hypoglycemia',
      badge: 'Acil',
    },
    {
      label: 'GSD Tip Ia/Ib — von Gierke (Benzer Dekstroz/RL Kuralı · Ek DDAVP & Nötropeni)',
      href: '#arac=comorbidities&sub=gsd-type-1',
      badge: 'Öksüz Anestezi',
    },
    {
      label: 'PDH Eksikliği (Tam Zıt Protokol: IV Dekstroz YASAK!)',
      href: '#arac=comorbidities&sub=pyruvate-dehydrogenase-deficiency',
      badge: 'Zıt Protokol',
    },
    {
      label: 'Klasik Galaktozemi (Diğer Karbonhidrat Bozukluğu — Laktoz/Galaktoz Yasağı)',
      href: '#arac=comorbidities&sub=galactosemia',
      badge: 'Öksüz Anestezi',
    },
    {
      label: 'Sugammadeks Protokolü (Güvenli NMB Derlenmesi)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Pinto A, Alfadhel M, Akroyd R, et al. International practices in the dietary management of fructose 1-6 bisphosphatase deficiency. Orphanet J Rare Dis. 2018;13:21 & Orphanet Registry (ORPHA:348).',
      type: 'orphan',
      note: 'FBP1 eksikliğinde fruktoz, sükroz, sorbitol ve gliserol kısıtlaması, erken IV dekstroz ve akut laktik asidoz yönetimi.',
    },
    {
      citation:
        'Kaya N, et al. & Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) / Baum VC, O’Flaherty JE. Anesthesia for Genetic, Metabolic, and Dysmorphic Syndromes of Childhood (3rd Ed.) — Fructose-1,6-Bisphosphatase Deficiency & HFI.',
      type: 'textbook',
      note: 'Propofol emülsiyonundaki %2,25 gliserol uyarısı, pediatrik şuruplarda sorbitol/sükroz taraması ve Ringer Laktat yasağı.',
    },
  ],
};
