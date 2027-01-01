import { ComorbidityDefinition } from '../../types/comorbidities';

export const bartterAndGitelmanSyndromes: ComorbidityDefinition = {
  id: 'bartter-and-gitelman-syndromes',
  name: 'Bartter ve Gitelman Sendromları (ORPHA:112 / 358 · Kronik ↓K⁺/↓Mg²⁺ Alkaloz, Vazopresör Direnci & İndometazin Paradoksu)',
  englishName: 'Bartter and Gitelman Syndromes',
  shortCode: 'Bartter & Gitelman · ORPHA:112/358',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:112 / ORPHA:358',
  aliases: [
    'Bartter Syndrome',
    'Bartter Sendromu',
    'Gitelman Syndrome',
    'Gitelman Sendromu',
    'ORPHA:112',
    'ORPHA:358',
    'Tuz Kaybeden Tübülopati',
    'Salt-Losing Tubulopathy',
    'NKCC2',
    'SLC12A1',
    'SLC12A3',
    'Hipokalemik Metabolik Alkaloz',
    'Hipomagnezemi',
    'İndometazin',
  ],
  tags: [
    {
      label: 'ORPHA:112 / 358 · Normo/Hipotansiyon + Aşırı PGE2 & Anjiyotensin II Direnci → Vazopresörlere Zayıf Yanıt!',
      tone: 'rose',
    },
    {
      label: 'Kronik ↓K⁺ + ↓Mg²⁺ + Metabolik Alkaloz → QTc Uzaması / TdP! (Hiperventilasyon KESİN YASAK — K⁺ Çöker!)',
      tone: 'amber',
    },
    {
      label: 'Bartter Paradoksu: Kronik Yüksek Doz NSAİİ (İndometazin) Temel Tedavidir! (GİS/Trombosit Dikkat, Aniden Kesme!)',
      tone: 'indigo',
    },
    {
      label: 'Mg²⁺ Düzeltilmeden K⁺ Düzelmez (Gitelman!) · Uzamış NDMB (Kantitatif TOF!) · QTc Uzatan Ajanlardan Kaçın!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia / Orphanet ORPHA:112 & 358 · KDIGO Gitelman · ERKNet Bartter · Stoelting’s 8e',
  summary:
    'Henle kulpu çıkan kalın kolunda (Bartter sendromu — doğuştan Furosemid etkisi, ORPHA:112) veya distal kıvrımlı tübülde (Gitelman sendromu — doğuştan Tiazid etkisi, ORPHA:358) genetik tuz geri emilim defektiyle gelişen bu nadir tübülopatiler; şiddetli hipokalemi, hipomagnezemi, hipokloremik metabolik alkaloz, hiperreninemik hiperaldosteronizm ve buna rağmen normal-düşük kan basıncı ile seyreder. Anestezi güvenliği; yüksek PGE2 ve vasküler anjiyotensin II direncine bağlı refrakter indüksiyon hipotansiyonuna hazırlanmaya, Mg²⁺/K⁺ replasmanı ve normokapniyle (hiperventilasyon yasağı!) QTc uzaması/Torsades de Pointes’i önlemeye, Bartter’da kronik İndometazin tedavisini doğru yönetmeye ve nöromusküler blok takibine (TOF) dayanır.',
  redFlagBanner: {
    title: 'Bartter ve Gitelman Sendromlarında (ORPHA:112 / 358) 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) İndüksiyonda derin hipotansiyon ve vazopresör direnci: Aşırı yüksek renin-anjiyotensin-aldosteron düzeylerine rağmen aşırı renal/vasküler prostaglandin E2 (PGE2) üretimi, bradikinin artışı ve kronik tuz-su kaybı nedeniyle damarlar anjiyotensin II ve katekolaminlere dirençlidir — standart dozlarda Efedrin/Fenilefrin yetersiz kalabilir; preoperatif övolemik dengeli sıvı yükleme, yavaş titre indüksiyon ve erken Noradrenalin/Vazopressin hazırlığı şarttır! 2) Kronik hipokalemi + hipomagnezemi + metabolik alkaloz ve QTc/TdP tehlikesi: Gitelman’da ağır hipomagnezemi, Bartter’da ağır hipokalemi ön plandadır ve Mg²⁺ düzeltilmeden K⁺ asla yükselmez! Preoperatif EKG’de QTc mutlaka ölçülmeli, MgSO₄ ve KCl replase edilmeli, QTc uzatan ajanlardan (Ondansetron, Droperidol, Haloperidol, yüksek MAC Sevofluran) kaçınılmalıdır. 3) İatrojenik hiperventilasyon KESİN YASAK: Mekanik ventilasyonda PaCO₂’yi düşürmek (respiratuvar alkaloz eklemek) zaten mevcut olan metabolik alkalozu derinleştirerek plazma K⁺’unu dakikalar içinde hücre içine sokar ve ani ventriküler fibrilasyon/Torsades de Pointes tetikler — mutlaka normokapni (EtCO₂ 35–42 mmHg) korunmalıdır! 4) Bartter’da kronik İndometazin/NSAİİ paradoksu: Diğer tüm böbrek hastalıklarının TAM TERSİNE Bartter sendromunda kronik NSAİİ (İndometazin veya İbuprofen/Selekoksib) aşırı PGE2 sentezini baskılayan yaşam kurtarıcı temel tedavidir — aniden kesilmesi saatler içinde şiddetli poliüri ve hipokalemik krize yol açar (kanama riski yüksek cerrahide nefrologla planlanır; GİS kanama ve trombosit fonksiyonuna dikkat edilir!). 5) Nöromusküler bloker potansiyalizasyonu ve kronik elektrolit hedefi: Hipokalemi ve hipomagnezemi non-depolarizan kas gevşeticilerin etkisini belirgin uzatır (kantitatif TOF ≥ 0,95 zorunlu; Süksinilkolin kronik hipokalemide aritmi tetikleyebilir!). Kronik replasmanla K⁺ tamamen normale (4,0+) çıkmayabilir — gerçekçi hedef K⁺ ≥ 3,0–3,3 mEq/L, Mg²⁺ ≥ 1,8–2,0 mg/dL, QTc < 470–500 ms ve klinik stabilitedir.',
  },
  cockpitHighlights: [
    {
      label: 'Vazopresör Direnci',
      value: 'Hipotansiyon · NA / AVP Hazır',
      detail: 'Yüksek PGE2 + Ang-II direnci + gizli hipovolemi! Yavaş indüksiyon, pre-op sıvı, erken Noradrenalin/Vazopressin!',
      tone: 'rose',
    },
    {
      label: '↓K⁺ · ↓Mg²⁺ · QTc / TdP',
      value: 'Önce Mg²⁺ + K⁺ · Hipervent. ✕',
      detail: 'Hiperventilasyon alkalozu derinleştirip K⁺’u çökertir (ani TdP!) · Ondansetron/Haloperidol ✕ · Normokapni!',
      tone: 'amber',
    },
    {
      label: 'Bartter NSAİİ Paradoksu',
      value: 'Kronik İndometazin Sürdür*',
      detail: 'Bartter’da PGE2 blokajı için temel ilaçtır (ani kesim = poliüri/↓K⁺ krizi!) · Trombosit & GİS kanama izle!',
      tone: 'indigo',
    },
    {
      label: 'Bartter vs Gitelman',
      value: 'NKCC2 (Furosemid) vs NCC (Tiazid)',
      detail: 'Bartter: erken yaş, ↑Ca²⁺ idrar/nefrokalsinozis · Gitelman: genç erişkin, ağır ↓Mg²⁺, ↓Ca²⁺ idrar, tetani!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Bartter Sendromu (ORPHA:112 — “Doğuştan Kıvrım Diüretiği / Furosemid Fenotipi”): Henle kulpunun çıkan kalın kolundaki (TALH) Na-K-2Cl kotransporteri (NKCC2 / SLC12A1) veya ilişkili kanalların (ROMK, ClC-Kb, Barttin — Tip IV’te sensorinöral sağırlık eşlik eder!) mutasyonudur. Bebeklik/çocuklukta polihidramniyoz, ağır poliüri/dehidratasyon, gelişme geriliği, hiperkalsiüri, nefrokalsinozis ve aşırı renal PGE2 sentezi ile seyreder.',
    'Gitelman Sendromu (ORPHA:358 — “Doğuştan Tiazid Fenotipi”): Distal kıvrımlı tübüldeki (DCT) tiazid-duyarlı Na-Cl kotransporteri (NCC / SLC12A3) mutasyonudur; genellikle geç çocukluk veya erişkinlikte tanı alır. Bartter’dan temel farkları belirgin derin hipomagnezemi (< 1,2–1,5 mg/dL), hipokalsiüri (idrar Ca/Cr < 0,07), kas krampları/tetani, kondrokalsinozis (psödogut) ve PGE2 düzeylerinin normal olmasıdır.',
    'Ortak Hemodinamik & Aritmojenik Mekanizma: Kronik tuz kaybı ve volüm kontraksiyonu renin-anjiyotensin-aldosteron eksenini (RAAS) aşırı uyarır; ancak vasküler anjiyotensin II reseptör duyarsızlaşması ve (özellikle Bartter’da) yüksek PGE2/prostasiklin nedeniyle kan basıncı normal veya düşüktür ve hastalar indüksiyon vazodilatasyonuna/kanamaya karşı çok kırılgandır. Eşlik eden ağır hipokalemi, hipomagnezemi ve metabolik alkaloz miyokard repolarizasyonunu uzatarak (uzun QTc, belirgin U dalgası) malign ventriküler aritmi ve Torsades de Pointes riski yaratır.',
    'Kompansatuvar Asit-Baz & Solunum Hassasiyeti: Kronik hipokloremik metabolik alkaloz nedeniyle hastaların bazal PaCO₂’si kompansatuvar olarak hafif yüksek (42–48 mmHg) olabilir. Mekanik ventilasyonla PaCO₂’yi “normal” 32–35 mmHg’ye hızlıca indirmek ani akut alkalemi, iyonize Ca²⁺ düşüşü (tetani/laringospazm!) ve potasyumun hızla hücre içine kaymasıyla kardiyak arrest tetikler.',
  ],
  severityClassification: {
    title: 'Bartter ve Gitelman Sendromları (ORPHA:112 / 358) Karşılaştırmalı Klinik ve Anestezi Matrisi',
    rows: [
      {
        stage: 'Gitelman Sendromu (ORPHA:358 · Stabil Kronik Takip)',
        criteria:
          'Genç erişkin/adölesan; kronik ↓K⁺ (2,8–3,5), belirgin ↓Mg²⁺, hipokalsiüri, metabolik alkaloz, normal-düşük KB, tetani/kramp.',
        anestheticImplication:
          'ÖNCE Mg²⁺ + K⁺ REPLASMANI + QTc KONTROLÜ! IV MgSO₄ + KCl infüzyonu hazır, TIVA/Propofol, QTc uzatan ajan & hiperventilasyon ✕, normokapni!',
      },
      {
        stage: 'Bartter Sendromu (ORPHA:112 · Klasik / Antenatal / Tip IV Sağırlık)',
        criteria:
          'Çocuk/genç erişkin; şiddetli poliüri/tuz kaybı, hiperkalsiüri/nefrokalsinozis, yüksek PGE2, kronik İndometazin + KCl tedavisi; Tip IV’te sağırlık.',
        anestheticImplication:
          'AĞIR VAZOPRESÖR DİRENCİ + İNDOMETAZİN YÖNETİMİ! Pre-op IV dengeli sıvı + K⁺, kronik NSAİİ’yi aniden kesme, Tip IV’te ototoksik ilaç ✕ & işitme cihazı koru!',
      },
      {
        stage: 'Dekompanse Elektrolit / Aritmi Evresi (K⁺ < 2,8–3,0 · Mg²⁺ < 1,2 · QTc > 500 ms)',
        criteria:
          'Kusma/ishal/açlık sonrası derin hipokalemi-hipomagnezemi, EKG’de belirgin U dalgası, sık PVC, QTc > 500 ms veya tetani/kas güçsüzlüğü.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! Sürekli telemetri altında IV MgSO₄ (2 g) + kontrollü IV KCl replasmanı (dekstrozsuz/insülinsiz!) ile K⁺ ≥ 3,0–3,3 & Mg²⁺ ≥ 1,8 sağla!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Önce Magnezyum ve Potasyumu Stabilize Et; QTc Uzatan Ajanları ve Hiperventilasyonu Yasakla',
      content:
        'Gitelman ve Bartter hastalarında hücre içi magnezyum eksikliği renal K⁺ kaybını sürdürdüğünden Mg²⁺ replase edilmeden (hedef ≥ 1,8–2,0 mg/dL) potasyum düzelmez. Kronik hastada serum K⁺’u zorla > 4,5’e çıkarmak pratikte mümkün değildir; hedef K⁺ ≥ 3,0–3,3 mEq/L, Mg²⁺ ≥ 1,8–2,0 mg/dL ve QTc < 470–500 ms’dir. İntraoperatif kesinlikle hiperventilasyon yapma (bazal kompansatuvar PaCO₂/EtCO₂’yi koru!), dekstrozlu/insülinli sıvı verme ve Ondansetron, Droperidol, Haloperidol, Amiodaron veya yüksek MAC Sevoflurandan kaçın.',
    },
    {
      number: 2,
      title: 'Vazopresör Direncine ve Gizli Hipovolemiye Hazır Ol (Pre-Op Sıvı + Noradrenalin / Vazopressin)',
      content:
        'Sürekli tübüler tuz-su kaybı, açlık (NPO) döneminde saatler içinde derin hipovolemi yaratır; ayrıca yüksek PGE2 ve vasküler anjiyotensin II direnci nedeniyle anestezi indüksiyonunda şiddetli, Efedrin/Fenilefrin’e zayıf yanıtlı hipotansiyon gelişebilir. Açlık süresini kısa tut (preoperatif IV dengeli sıvı + KCl desteği başlat!), kademeli/titre indüksiyon yap (Propofol veya Etomidat) ve gerekirse erken Noradrenalin veya düşük doz Vazopressin kullan.',
    },
    {
      number: 3,
      title: 'Bartter’da Kronik İndometazin / NSAİİ Paradoksunu Doğru Yönet',
      content:
        'Klasik nefroloji refleksiyle Bartter hastasının kronik İndometazin (veya İbuprofen/Selekoksib) tedavisini kesmek ağır bir hatadır — bu ilaçlar renal PGE2’yi baskılayarak tübüler tuz/K⁺ kaybını frenler. Düşük-orta kanama riskli cerrahilerde İndometazin/NSAİİ sürdürülebilir (ancak GİS profilaksisi ve trombosit fonksiyonu gözetilir!); nöroaksiyel blok veya yüksek kanama riskli majör cerrahide nefrologla koordineli geçici ara/COX-2 değişimi ve artırılmış IV K⁺/sıvı desteği planlanır.',
    },
    {
      number: 4,
      title: 'Kas Gevşeticileri Düşük Dozda Titre Et, Kantitatif TOF İzle ve Diüretiklerden Kaçın',
      content:
        'Hipokalemi ve hipomagnezemi hem nöromusküler kavşak iletisini zayıflatır hem de non-depolarizan kas gevşeticilerin (Roküronyum/Sisatrakuryum) etkisini belirgin uzatır; küçük titre dozlar + kantitatif TOF ≥ 0,95 zorunludur. Furosemid ve tiazid diüretikler hastalığın genetik mekanizmasını doğrudan taklit ederek elektrolit çöküşünü felakete sürükler — KESİNLİKLE yasaktır! Bartter Tip IV’te (BSND mutasyonu) eşlik eden konjenital sağırlık ve ototoksisite hassasiyeti de unutulmamalıdır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Serum K⁺, Mg²⁺ & QTc Aralığı (Aritmi Koruması)',
      direction: 'stable',
      target: 'K⁺ ≥ 3,0–3,3 mEq/L · Mg²⁺ ≥ 1,8–2,0 mg/dL · QTc < 470–500 ms',
      rationale:
        'Kronik replasmanlı hastada gerçekçi ve güvenli eşiktir; altında TdP ve rezidüel nöromusküler blok riski katlanır.',
    },
    {
      parameter: 'Ventilasyon & Asit-Baz Dengesi (PaCO₂ / pH)',
      direction: 'stable',
      target: 'Normokapni / Bazal EtCO₂ (35–44 mmHg) · Hiperventilasyon KESİN ✕!',
      rationale:
        'Akut respiratuvar alkaloz plazma K⁺’unu ve iyonize Ca²⁺’u dakikalar içinde düşürerek ani TdP ve tetani tetikler.',
    },
    {
      parameter: 'Arteriyel Kan Basıncı & Volüm Durumu (OAB)',
      direction: 'stable',
      target: 'Övolemik Dengeli Sıvı · OAB ≥ 65 mmHg (Gerekirse Erken NA / AVP)',
      rationale:
        'Vasküler Ang-II/katekolamin direnci ve NPO tuz-su kaybı refrakter indüksiyon hipotansiyonuna zemin hazırlar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Kıvrım ve Tiazid Diüretikler (Furosemid, Hidroklorotiazid) & Dekstrozlu / İnsülinli Sıvılar',
        detail:
          'Diüretikler genetik tübüler defekti katlayarak ağır K⁺/Mg²⁺ çöküşü yapar; dekstroz/insülin K⁺’u hücre içine çekerek ani aritmi tetikler.',
        alternative: 'Klorürden zengin dengeli/salin kristaloidler + titre IV KCl ve MgSO₄ desteği.',
      },
      {
        agent: 'QTc Uzatan Ajanlar (Ondansetron, Droperidol, Haloperidol, Metoklopramid yüksek doz, Amiodaron) & Süksinilkolin',
        detail:
          'Hipokalemi + hipomagnezemi zemininde Torsades de Pointes riskini dramatik artırır; Süksinilkolin kronik hipokalemide aritmi tetikleyebilir.',
        alternative: 'PONV için Deksametazon (K⁺ izlemiyle!) + Propofol TIVA; entübasyon için titre Roküronyum/Sisatrakuryum.',
      },
      {
        agent: 'β2-Agonistler (Yüksek Doz Salbutamol / Terbutalin) & Aşırı Hiperventilasyon',
        detail:
          'Her ikisi de potasyumu hızla hücre içine kaydırarak ağır hipokalemik ventriküler aritmi oluşturur.',
        alternative: 'Bronkospazmda antikolinerjik (İpratropium) ve normokapnik ventilasyon.',
      },
    ],
    caution: [
      {
        agent: 'Uçucu Anestezikler (Yüksek MAC Sevofluran/Desfluran) & Nöroaksiyel Blokaj',
        detail:
          'Yüksek konsantrasyonlu volatiller QTc’yi uzatabilir; spinal/epidural sempatik blokaj vazopresör dirençli derin hipotansiyon yaratabilir (ayrıca Bartter’da kronik NSAİİ trombosit etkisi değerlendirilir).',
        alternative: 'Propofol TIVA + Remifentanil (QTc nötr!) veya düşük MAC Sevofluran; nöroaksiyelde pre-load + erken vazopresör hazırlığı.',
      },
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Roküronyum, Veküronyum, Sisatrakuryum)',
        detail:
          'Kronik hipokalemi ve hipomagnezemi bloğu belirgin uzatır ve postoperatif rezidüel kürarizasyon riskini artırır.',
        alternative: 'Küçük titre dozlar, kantitatif TOF ≥ 0,95 doğrulaması ve Roküronyumda Sugammadeks.',
      },
    ],
    preferred: [
      {
        agent: 'Propofol (TIVA) + Remifentanil / Fentanil + Parasetamol',
        detail:
          'Propofol QTc’yi uzatmaz (hatta kısaltıcı etkilidir!), PONV riskini azaltarak Ondansetron ihtiyacını ortadan kaldırır ve pürüzsüz titre indüksiyon sunar.',
      },
      {
        agent: 'Dengeli Klorürlü Kristaloidler + Kontrollü IV KCl ve IV MgSO₄ İnfüzyonu',
        detail:
          'Hem hipokloremik metabolik alkalozu hem de süregiden tübüler K⁺/Mg²⁺ kaybını intraoperatif dengeler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Oral Potasyum Klorür (KCl) & Magnezyum Preparatları (MgCl₂ / Mg-Laktat)',
        action: 'continue',
        actionLabel: 'Ameliyat Sabahı Devam + NPO Süresince IV Eşdeğerine Geç',
        timing: 'Sabah oral dozu bir yudum suyla alınır; NPO uzarsa IV KCl + IV MgSO₄ infüzyonu başlanır',
        rationale:
          'Tübüler kayıp açlıkta da durmadığı için birkaç saatlik kesinti bile K⁺ ve Mg²⁺’yi hızla düşürür.',
      },
      {
        drugClass: 'K⁺-Tutucu Diüretikler (Spironolakton, Eplerenon, Amilorid) & ACEi/ARB',
        action: 'individualize',
        actionLabel: 'Amilorid/Spironolakton Genellikle Devam · ACEi/ARB Hipotansiyon Riskine Göre Değerlendir',
        timing: 'K⁺ tutulumu için K⁺-tutucular korunur; ACEi/ARB zaten düşük KB’li hastada majör cerrahi sabahı kesilebilir',
        rationale:
          'K⁺ kaybını önlemek ile indüksiyon vazoplejisi arasında denge kurulmalıdır.',
      },
      {
        drugClass: 'Bartter’da Kronik NSAİİ (İndometazin, İbuprofen, Selekoksib)',
        action: 'individualize',
        actionLabel: 'Bartter’da Temel Tedavidir — Aniden Kesme (Yüksek Kanama Riskinde Nefrologla Planla!)',
        timing: 'Düşük kanama riskli cerrahide devam; yüksek kanama/nöroaksiyelde geçici değişim + artırılmış IV K⁺/sıvı',
        rationale:
          'Bartter’da NSAİİ’nin ani kesilmesi aşırı PGE2 salınımıyla poliüri ve derin hipokalemik kriz yaratır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Şiddetli Hipokalemi (K⁺ < 2,8–3,0 mEq/L), Ağır Hipomagnezemi (Mg²⁺ < 1,2–1,4 mg/dL), Uzamış QTc (> 500 ms), Aktif Aritmi / Sık PVC, Belirgin Hipovolemi veya Akut Tetani / Kas Güçsüzlüğü',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce IV Mg²⁺ + K⁺ & Volüm Replasmanı',
      detail:
        'Sürekli EKG izlemi altında IV MgSO₄ ve kontrollü IV KCl ile K⁺ ≥ 3,0–3,3, Mg²⁺ ≥ 1,8 ve QTc < 470–500 ms sağlanmadan elektif anestezi verilmez.',
    },
    {
      condition: 'Stabil Kronik Bartter / Gitelman (K⁺ ≥ 3,0–3,3 · Mg²⁺ ≥ 1,8 · QTc Normal/Stabil · Övolemik · IV Replasman Planı Hazır)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (TIVA · Normokapni · Vazopresör & MgSO₄ Hazır)',
      detail:
        'Kronik hastada normal üst sınır K⁺ beklenmeden güvenli stabil eşikte, yakın kan gazı/EKG izlemiyle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Bartter vs Gitelman Ayrımı & Semptom Taraması: Kas güçsüzlüğü, kramp/tetani, çarpıntı/senkop (QTc/TdP öyküsü!), ortostatik baş dönmesi, günlük idrar miktarı, kronik İndometazin/KCl/Mg²⁺/Amilorid dozları, nefrokalsinozis (Bartter) veya kondrokalsinozis (Gitelman) ve Tip IV Bartter’da işitme kaybı sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Ameliyat Sabahı Taze Panel Şarttır: Serum K⁺, Mg²⁺, Na⁺, Cl⁻, iyonize/total Ca²⁺, HCO₃⁻/venöz kan gazı (metabolik alkaloz ve bazal PaCO₂ düzeyi!), kreatinin/eGFR, tam kan ve 12-derivasyon EKG (QTc ölçümü, U dalgası, ST-T değişikliği!).',
      ],
      optimizationAndConsults: [
        'Açlık Koruması & Replasman: İlk vaka olarak alınması (kısa NPO!) idealdir; NPO süresince dekstrozsuz dengeli kristaloid + gerekirse IV MgSO₄ (1–2 g) ve kontrollü IV KCl başlanır. Nefroloji ile Bartter’daki İndometazin planı netleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Propofol TIVA + Remifentanil (1. Tercih): QTc’yi uzatmaz, PONV’yi önleyerek Ondansetron ihtiyacını kaldırır ve hızla titre edilir. Rejyonal bloklarda sempatik hipotansiyon ve Bartter’da kronik NSAİİ trombosit etkisi dikkate alınır.',
      ],
      monitoringAndAccess: [
        '5-Derivasyon Sürekli EKG (QTc/Ritim) + Majör Vakada Arteriyel Hat + Kantitatif TOF: Tekrarlayan intraoperatif arteriyel kan gazlarıyla K⁺, iyonize Ca²⁺, pH ve PaCO₂ izlenir; defibrilatör pedleri yüksek riskli/uzun QTc hastada hazır tutulur. Saatlik idrar çıkışı (poliüri!) ölçülür.',
      ],
      airwayManagement: [
        'Süksinilkolinsiz Nazik Entübasyon: Titre Roküronyum/Sisatrakuryum kullanılır; hipokalsemi/alkaloz zemininde laringospazm eşiği düşük olabileceğinden derin anestezi altında entübe edilir.',
      ],
      inductionAndMaintenance: [
        'Kademeli İndüksiyon & Erken Vazopresör: Pre-load sonrası küçük titre Propofol/Etomidat dozlarıyla indüksiyon yapılır; hipotansiyonda Efedrin yanıtı zayıfsa gecikmeden Noradrenalin (veya Vazopressin) başlanır. Gerekirse intraoperatif kontrollü IV MgSO₄ ve KCl infüzyonu sürdürülür.',
      ],
      ventilationFluidPosition: [
        'Mutlak Normokapni & Klorürlü Sıvı: Bazal kompansatuvar PaCO₂ korunur (asla hiperventile etme!). Klorür içeren dengeli kristaloid veya %0,9 SF (hipokloremik alkalozun düzeltilmesine yardımcı olur!) ile poliürik idrar kayıpları bire bir karşılanır; dekstroz/insülin ✕!',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOF ≥ 0,95 & Elektrolit Kontrolü: Rezidüel blok ve hiperventilasyondan kaçınılarak sakin ekstübasyon sağlanır; ağrı/ajitasyon kaynaklı katekolamin deşarjı (K⁺’u hücre içine çeker!) önlenir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Telemetri / Yakın Elektrolit & İdrar İzlemi: PACU’da sürekli EKG/QTc izlemi, postoperatif 2–4. saatte serum K⁺, Mg²⁺ ve kan gazı kontrolü yapılır; poliüri devam ettiğinden oral alım başlayana kadar IV sıvı + KCl/MgSO₄ desteği kesilmez.',
      ],
      analgesiaStrategy: [
        'Ağrı-Katekolamin Koruması: Ağrı kaynaklı endojen adrenalin artışı β2 etkiyle K⁺’u aniden düşürebilir — Parasetamol, rejyonal blok ve titre Fentanil/Oksikodon ile etkin analjezi sağlanır; PONV’de Ondansetron yerine düşük doz Deksametazon/Propofol/Aprepitant tercih edilir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Oral Replasman & İndometazin Dönüşü: Oral alım açılır açılmaz hastanın kronik yüksek doz oral KCl, Mg²⁺, Amilorid/Spironolakton ve (Bartter’da) İndometazin tedavisi yeniden başlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'bartter-gitelman-orpha-pearls',
      title: 'Bartter & Gitelman’da (ORPHA:112 / 358) 4 Öksüz Anestezi İncisi',
      badge: 'Öksüz Anestezi',
      tone: 'indigo',
      items: [
        '1. “Doğuştan Furosemid” vs “Doğuştan Tiazid”: Bartter (NKCC2, hiperkalsiüri, nefrokalsinozis, ↑PGE2, İndometazin tedavili) ile Gitelman (NCC, ağır ↓Mg²⁺, hipokalsiüri, kondrokalsinozis, erişkin başlangıçlı) mekanizması farklı ama perioperatif aritmi ve hipotansiyon tuzakları ortaktır!',
        '2. Hiperventilasyon + Ondansetron = Ölümcül Kokteyl: Metabolik alkalozlu, K⁺ 3,0, Mg²⁺ 1,4 olan bir Gitelman hastasını hiperventile edip Ondansetron vermek saniyeler içinde Torsades de Pointes tetikleyebilir!',
        '3. Katekolamin Direnci: Bu hastaların damarları aşırı PGE2 ve kronik RAAS aktivasyonu yüzünden standart Efedrin/Fenilefrin boluslarına dirençlidir — sıvı + erken Noradrenalin/Vazopressin hayat kurtarır.',
        '4. Bartter’da NSAİİ Düşman Değil İlaçtır: Normal böbrek hastasında kesin yasak olan İndometazin, Bartter’da temel tedavidir; gereksiz yere kesilirse saatler içinde ağır poliüri ve hipokalemik kriz başlar.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Torsades de Pointes (TdP) veya Refrakter Vazopresör-Dirençli Hipotansiyon',
    subtitle: 'Hipokalemi + hipomagnezemi + alkaloz zemininde polimorfik VT veya yüksek PGE2/hipovolemi kaynaklı şok',
    triggers: [
      'İatrojenik hiperventilasyon, QTc uzatan ilaç (Ondansetron/Haloperidol/yüksek MAC Sevofluran) veya dekstroz/insülin uygulaması',
      'Uzun açlık (NPO) + poliüri + anestezi indüksiyonu (vasküler anjiyotensin II/katekolamin direnci)',
    ],
    recognition: [
      'TORSADES DE POINTES: Uzamış QTc sonrası R-on-T ekstrasistol ve dönen eksenli polimorfik VT (nabızlı veya nabızsız!).',
      'REFRAKTER HİPOTANSİYON: Tekrarlanan Efedrin/Fenilefrin boluslarına yanıtsız derin OAB düşüşü (< 55 mmHg).',
    ],
    immediateSteps: [
      '1. TORSADES DE POINTES İSE: Nabızsız/instabilse DERHAL senkronize olmayan defibrilasyon! Eş zamanlı 1. basamak tedavi olarak IV Magnezyum Sülfat 2 g (1–2 dk içinde; ardından 1–2 g/saat infüzyon!) ver; hiperventilasyonu derhal durdur (normokapni!) ve tüm QTc uzatan ajanları kes!',
      '2. POTASYUM DESTEĞİ & OVERDRIVE PACING: Santral hattan kontrollü IV KCl replasmanı başlat (hedef > 3,5–4,0); bradikardi-bağımlı tekrarlayan TdP’de geçici overdrive pacing veya dikkatli İzoproterenol (Amiodaron ✕ — QTc’yi uzatır!).',
      '3. REFRAKTER HİPOTANSİYONDA: Hızlı klorürlü dengeli kristaloid/%0,9 SF bolusu ver, anestezi derinliğini azalt ve Efedrin’de ısrar etmeden doğrudan Noradrenalin (gerekirse Vazopressin 0,01–0,04 Ü/dk) infüzyonuna geç.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=malignant-arrhythmias',
    portalEmergencyLabel: 'Malign Aritmiler / Torsades de Pointes Acil Protokolü',
  },
  quickChecklist: [
    'Ameliyat sabahı taze K⁺, Mg²⁺, Cl⁻, iyonize Ca²⁺, kan gazı (bazal PaCO₂!) ve 12-derivasyon EKG (QTc ölçümü!) doğrulandı',
    'Önce Mg²⁺ (≥ 1,8–2,0 mg/dL) ve K⁺ (≥ 3,0–3,3 mEq/L) optimize edildi; IV MgSO₄ ve IV KCl infüzyonları hazırlandı',
    'QTc uzatan ajanlar (Ondansetron/Droperidol/Haloperidol/Amiodaron), diüretikler, dekstroz/insülin ve hiperventilasyon kesinlikle yasaklandı',
    'Propofol TIVA + Remifentanil, normokapni (bazal EtCO₂), klorürlü kristaloid ve erken Noradrenalin/Vazopressin (vazopresör direnci!) planlandı',
    'Bartter hastasında kronik İndometazin/NSAİİ planı nefrologla teyit edildi ve kantitatif TOF ≥ 0,95 doğrulandı',
  ],
  contextualLinks: [
    {
      label: 'Hipokalemi (QTc/TdP Koruması, İV KCl Limitleri & Hiperventilasyon Yasağı)',
      href: '#arac=comorbidities&sub=hypokalemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Hipomagnezemi (Refrakter Hipokalemi & Torsades de Pointes Yönetimi)',
      href: '#arac=comorbidities&sub=hypomagnesemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Metabolik Alkaloz (Klor-Duyarlı vs Bartter/Gitelman Klor-Dirençli Ayrımı)',
      href: '#arac=comorbidities&sub=metabolic-alkalosis',
      badge: 'Asit-Baz',
    },
    {
      label: 'Malign Aritmiler / Torsades de Pointes Acil Protokolü',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil',
    },
    {
      label: 'Magnezyum Sülfat Protokolü (Gitelman/Bartter & TdP 1. Basamak Tedavisi)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
    {
      label: 'Potasyum Klorür Protokolü (Güvenli Replasman & Konsantrasyon Limitleri)',
      href: '#tedavi=potassium',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (QTc-Nötr 1. Tercih TIVA & PONV Koruması)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Vazopresör Dirençli Hipotansiyon Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Potasyum Bozuklukları Yoğun Bakım & Perioperatif İnfografiği',
      href: '#infografik=potassium-disorders-icu',
      badge: 'İnfografik',
    },
  ],
  references: [
    {
      citation:
        'Blanchard A, Bockenhauer D, Bolignano D, et al. Gitelman syndrome: consensus and guidance from a Kidney Disease: Improving Global Outcomes (KDIGO) Controversies Conference. Kidney Int. 2017;91(1):24–33 & Konrad M et al. ERKNet Bartter Syndrome Consensus. Kidney Int. 2021;99(2):324–335.',
      type: 'guideline',
      note: 'Bartter (ORPHA:112) ve Gitelman (ORPHA:358) tanı/tedavi hedefleri, kronik K⁺/Mg²⁺ replasmanı, Bartter’da NSAİİ (İndometazin) rolü ve QTc/aritmi riski.',
    },
    {
      citation:
        'OrphanAnesthesia — Anaesthesia Recommendations for Patients Suffering from Bartter / Gitelman Syndrome & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'orphan',
      note: 'Vazopresör direnci, hiperventilasyon kaynaklı akut hipokalemi/TdP, QTc uzatan ajan yasağı ve uzamış nöromusküler blok yönetimi.',
    },
  ],
};
