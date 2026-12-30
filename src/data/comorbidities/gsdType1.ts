import { ComorbidityDefinition } from '../../types/comorbidities';

export const gsdType1: ComorbidityDefinition = {
  id: 'gsd-type-1',
  name: 'Glikojen Depo Hastalığı Tip Ia (von Gierke) & Tip Ib (ORPHA:79258 · ORPHA:79259 · Hipoglisemi · Laktik Asidoz · DDAVP · Nötropeni)',
  englishName: 'Glycogen Storage Disease Type Ia (von Gierke) & Type Ib',
  shortCode: 'GSD Tip Ia / Ib (von Gierke)',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['hepatobilier_gis', 'hematolojik_onkolojik'],
  isOrphan: true,
  orphaCode: 'ORPHA:79258 · ORPHA:79259',
  aliases: [
    'GSD Type Ia',
    'GSD Type Ib',
    'GSD 1a',
    'GSD 1b',
    'von Gierke Disease',
    'von Gierke Hastalığı',
    'Glikojen Depo Hastalığı Tip 1',
    'Glycogen Storage Disease Type I',
    'Glukoz-6-Fosfataz Eksikliği',
    'ORPHA:79258',
    'ORPHA:79259',
    'Mısır Nişastası',
    'Laktik Asidoz',
  ],
  tags: [
    {
      label: '2–4 sa Açlıkta Ağır Hipoglisemi + Laktik Asidoz → İlk Vaka + Kesintisiz IV %10 Dekstroz (6–10 mg/kg/dk)!',
      tone: 'rose',
    },
    {
      label: 'Ringer Laktat MUTLAK ✕ · Glukagon ✕ (Etkisiz & Laktat ↑!) · Seri 30–60 dk KŞ & AKG/Laktat!',
      tone: 'amber',
    },
    {
      label: 'Trombosit Disfonksiyonu (Normal PT/Plt’ye Rağmen Kanama!) → DDAVP + TXA · NSAİİ & Uzun Propofol ✕!',
      tone: 'indigo',
    },
    {
      label: 'GSD Tip Ib Farkı: Ağır Nötropeni (G-CSF/Empagliflozin) · İBH Koliti · Oral Ülser (Nazik Hava Yolu!) · Sepsis!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia (DGAI) · ACMG GSD I Guideline · Stoelting’s 8e',
  summary:
    'Glikojen Depo Hastalığı Tip Ia (von Gierke · G6PC eksikliği) ve Tip Ib (SLC37A4 translokaz eksikliği), hem glikojenoliz hem de glukoneogenezin son ortak basamağını bloke ederek 2–4 saatlik açlıkta dahi ölümcül hipoglisemi, ağır laktik asidoz, hipertrigliseridemi, dev hepatomegali ve trombosit disfonksiyonuna yol açan nadir metabolik hastalıklardır; Tip Ib’de bunlara ek olarak ağır nötropeni, oral ülserler ve İBH-benzeri kolit bulunur. Anestezi güvenliği; açlığın kesintisiz laktatsız IV dekstroz infüzyonuyla önlenmesine, Ringer Laktat ve Glukagon yasağına, kanama için DDAVP hazırlığına ve Tip Ib’de katı enfeksiyon/hava yolu korumasına dayanır.',
  redFlagBanner: {
    title: 'GSD Tip Ia (von Gierke) ve Tip Ib’de 5 Hayati Anestezi Tuzağı',
    message:
      '1) Açlık yasağı ve kesintisiz IV dekstroz zorunluluğu: Hem glikojenoliz hem glukoneogenez bloke olduğundan 2–4 saatlik açlık dahi şiddetli hipoglisemi, nöbet ve laktik asidoz yapar; hasta sabah ilk vaka alınır, çiğ mısır nişastası veya gece sürekli beslenme kesilir kesilmez kesintisiz IV %10 Dekstroz (çocukta 6–10 mg/kg/dk, erişkinde 3–5 mg/kg/dk) başlanır ve 30–60 dakikada bir KŞ + AKG/laktat izlenir. 2) Ringer Laktat ve Glukagon yasağı: Karaciğer laktatı glukoza çeviremediği için Ringer Laktat ve laktatlı solüsyonlar ağır laktik asidozu alevlendirir; hipoglisemi krizinde Glukagon kesinlikle etkisizdir ve G6P birikimiyle laktatı daha da yükseltir (tek tedavi IV Dekstrozdur!). 3) Normal koagülasyona rağmen kanama (trombosit disfonksiyonu): Trombosit sayısı ve PT/aPTT normal görünse bile vWF-benzeri/trombosit agregasyon defekti nedeniyle cerrahi ve nöraksiyel kanama sıktır; preoperatif sıkı metabolik kontrol, majör cerrahide IV Desmopressin (DDAVP 0,3 µg/kg) + Traneksamik Asit hazırlanır ve NSAİİ/Aspirin yasaktır. 4) Ağır hipertrigliseridemi, lipemik serum ve uzun Propofol infüzyonu uyarısı: TG > 1.000 mg/dL akut pankreatit ve psödohiponatremi yapabilir; lipid emülsiyon yükü nedeniyle sürekli Propofol infüzyonundan (TIVA) kaçınılır (Sevofluran/Desfluran + Remifentanil + Sisatrakuryum/Rokuronyum tercih edilir). 5) GSD Tip Ib’de nötropeni, oral ülserler ve sepsis: Tip Ib hastalarında nötrofil disfonksiyonu nedeniyle tekrarlayan ağır enfeksiyonlar, İBH-benzeri kolit ve ağrılı oral/özofageal ülserler bulunur; katı aseptik teknik, profilaktik antibiyotik, nazik laringoskopi ve G-CSF/Empagliflozin takibi şarttır.',
  },
  cockpitHighlights: [
    {
      label: 'Glukoz & Sıvı Kuralı',
      value: 'IV %10 Dekstroz · RL ✕!',
      detail: 'Çocuk 6–10, erişkin 3–5 mg/kg/dk kesintisiz glukoz (%0,9 NaCl + %10 Dekstroz)! Glukagon ✕ · 30–60 dk KŞ & laktat!',
      tone: 'rose',
    },
    {
      label: 'Gizli Kanama Riski',
      value: 'Normal Plt/PT → DDAVP + TXA',
      detail: 'Trombosit disfonksiyonu (kanama zamanı/PFA-100 ↑)! NSAİİ & Aspirin ✕; nöraksiyel öncesi sıkı hemostaz kontrolü!',
      tone: 'amber',
    },
    {
      label: 'Anestezi & Lipemi',
      value: 'Sevofluran · Propofol TIVA ✕!',
      detail: 'Ağır hipertrigliseridemi (pankreatit!) → lipid yüklü uzun Propofol ✕! Dev hepatomegali = düşük FRC & reflü (RSI)!',
      tone: 'indigo',
    },
    {
      label: 'GSD Tip Ib Farkı',
      value: 'Nötropeni · Oral Ülser · İBH',
      detail: 'G-CSF / Empagliflozin (eDKA dikkat!) · Katı asepsi + antibiyotik profilaksisi · Nazik hava yolu & steroid kontrolü!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Biyokimyasal Blok & Metabolik Fırtına: GSD Ia’da glukoz-6-fosfataz (G6PC), GSD Ib’de ise glukoz-6-fosfat translokaz (SLC37A4) eksiktir. Glukoz-6-fosfat (G6P) serbest glukoza dönüşemediği için (1) hızla ağır açlık hipoglisemisi gelişir, (2) biriken G6P glikolize yönelip şiddetli laktik asidoz oluşturur, (3) aşırı asetil-CoA üretimi dev hipertrigliseridemiye (TG > 1.000–3.000 mg/dL → akut pankreatit, psödohiponatremi!) ve pürin yıkımı ağır hiperürisemiye (gut/ürat taşı!) yol açar.',
    'Organ Tutulumları & Hemostaz Bozukluğu: Dev hepatomegali (karaciğerde yoğun glikojen + yağ birikimi) diyaframı yukarı iterek fonksiyonel rezidüel kapasiteyi (FRC) azaltır, erken desatürasyon ve gastroözofageal reflü yaratır; erişkinlerde hepatik adenomlar (rüptür/kanama ve HCC riski!) ve böbrekte fokal segmental glomerüloskleroz (FSGS / proteinüri / KBH) gelişir. Trombosit içi metabolizma ve vWF etkileşim bozukluğu nedeniyle PT/aPTT ve trombosit sayısı normal olsa dahi ciddi mukokutanöz ve cerrahi kanama eğilimi bulunur.',
    'GSD Tip Ib’nin Benzersiz İmmünolojik Yükü: Tip Ib’de SLC37A4 eksikliği nötrofillerde 1,5-anhidroglusitol-6-fosfat birikimine yol açarak ağır kronik nötropeni ve kemotaksis/öldürme kusuru oluşturur. Sonuçta tekrarlayan bakteriyel apseler, sepsis, oral/gingival/özofageal ülserler ve Crohn-benzeri inflamatuar bağırsak hastalığı gelişir (güncel tedavide G-CSF yanında SGLT2 inhibitörü Empagliflozin nötrofil fonksiyonunu iyileştirmek için kullanılmaktadır!).',
  ],
  severityClassification: {
    title: 'GSD Tip Ia vs Tip Ib & Metabolik Kontrol Evrelemesi',
    rows: [
      {
        stage: 'İyi Kontrollü GSD Tip Ia (Normal/Hafif Laktat · Stabil TG · Adenom/KBH Yok)',
        criteria:
          'Düzenli mısır nişastası / diyet altında normoglisemi, laktat < 2–3 mmol/L, TG < 500 mg/dL, normal eGFR.',
        anestheticImplication:
          'Sabah ilk vaka, kesintisiz laktatsız IV %10 Dekstroz, RL ve Glukagon yasağı, 30–60 dk KŞ/laktat izlemi ve DDAVP/TXA hazırlığıyla güvenle yönetilir.',
      },
      {
        stage: 'GSD Tip Ib (Nötropeni · Nötrofil Disfonksiyonu · Oral Ülserler · İBH-Benzeri Kolit)',
        criteria:
          'Tip Ia metabolik risklerine ek olarak kronik nötropeni, G-CSF veya Empagliflozin kullanımı, mukozal ülserler ve anemi/kolit.',
        anestheticImplication:
          'YÜKSEK ENFEKSİYON & MUKOZAL HAVA YOLU RİSKİ! Tam Tip Ia protokolüne ek olarak katı sterilite (SVK/IV), geniş antibiyotik profilaksisi, oral ülserlerde nazik laringoskopi ve Empagliflozin alıyorsa eDKA/keton kontrolü şarttır.',
      },
      {
        stage: 'Kötü Kontrollü GSD I / İleri Organ Hasarı (TG > 1.000 · Laktat > 4–5 · Hepatik Adenom · FSGS/KBH)',
        criteria:
          'Sık hipoglisemi/laktik asidoz, lipemik serum/pankreatit riski, rüptüre yatkın hepatik adenomlar veya renal yetmezlik.',
        anestheticImplication:
          'ÇOK YÜKSEK RİSK! Elektif cerrahi öncesi 24–48 saat hastanede yatırılarak sürekli IV dekstrozla metabolik ve hemostatik optimizasyon sağlanır; invaziv arter hattı, DDAVP ve post-op YBÜ zorunludur.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Kesintisiz Laktatsız IV Dekstroz (%0,9 NaCl + %10 Dekstroz) & 30–60 dk KŞ / Laktat İzlemi',
      content:
        'Hasta mutlaka sabah İLK VAKA olarak planlanır. Gece mısır nişastası veya sürekli nazogastrik/gastrostomi beslenmesi kesilir kesilmez (asla boşluk bırakmadan!) laktatsız izotonik çözelti içinde sürekli IV %10 Dekstroz (bebek/çocuk 6–10 mg/kg/dk, adölesan/erişkin 3–5 mg/kg/dk) başlanır. Hedef KŞ 80–150 mg/dL (hiperglisemiden de kaçın — aşırı glukoz da laktatı artırabilir!) olup 30–60 dk arayla KŞ ve seri arteriyel/venöz laktat ile pH izlenir.',
    },
    {
      number: 2,
      title: 'Ringer Laktat MUTLAK ✕ · Glukagon MUTLAK ✕ · Fruktoz / Galaktoz ✕!',
      content:
        'GSD I karaciğeri laktatı, fruktozu ve galaktozu glukoza dönüştüremez; hepsi G6P basamağında takılıp ağır laktik asidoza döner. Ringer Laktat, Hartmann ve sükroz/fruktoz/galaktozlu sıvılar kesin yasaktır. İntraoperatif hipoglisemide asla Glukagon verilmez — doğrudan IV Dekstroz bolusu ve infüzyon hızı artırımı uygulanır.',
    },
    {
      number: 3,
      title: 'Trombosit Disfonksiyonu Hemostazı: Pre-Op Metabolik Optimizasyon + DDAVP + TXA (NSAİİ ✕!)',
      content:
        'Normal PT/aPTT ve trombosit sayısına güvenme! Cerrahi öncesi 24–48 saat iyi glukoz kontrolü trombosit fonksiyonunu belirgin iyileştirir. Orta-majör cerrahide indüksiyon öncesi IV Desmopressin (DDAVP 0,3 µg/kg, 30 dk infüzyon — hiponatremi açısından su kısıtlaması!) ve Traneksamik Asit hazırlanır; ağır kanamada trombosit transfüzyonu gerekir. NSAİİ, Aspirin ve gereksiz nöraksiyel bloktan (hemostaz doğrulanmadan!) kaçınılır.',
    },
    {
      number: 4,
      title: 'Ağır Hipertrigliseridemi (Propofol TIVA ✕!) & Dev Hepatomegali (Düşük FRC · Reflü / RSI)',
      content:
        'Ağır hipertrigliseridemi (TG > 1.000 mg/dL) pankreatit riski taşıdığından yüksek lipid yüklü sürekli Propofol infüzyonundan kaçınılır; Sevofluran veya Desfluran + Remifentanil/Fentanil + Sisatrakuryum/Rokuronyum (+ Sugammadeks) 1. basamaktır. Dev hepatomegali FRC’yi düşürüp mideyi sıkıştırdığı için baş yukarı preoksijenasyon, akciğer koruyucu ventilasyon (PEEP!) ve reflü/gastrostomi varsa modifiye RSI uygulanır.',
    },
    {
      number: 5,
      title: 'GSD Tip Ib’de Katı Asepsi, Oral Ülser Koruması & Empagliflozin (eDKA) Farkındalığı',
      content:
        'Tip Ib hastalarında ağır nötropeni nedeniyle tüm IV/arter/kateter girişimlerinde maksimum steril bariyer, erken antibiyotik profilaksisi ve oral/faringeal ülserleri kanatmamak için nazik videolaringoskopi uygulanır. Nötrofil fonksiyonu için Empagliflozin (SGLT2i) kullanan Tip Ib hastalarında metabolik uzmanla preoperatif kesim/devam planlanır ve normal KŞ’de dahi keton/eDKA izlenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Glukoz & Laktat / Asit-Baz Dengesi',
      direction: 'stable',
      target: 'KŞ 80–150 mg/dL (30–60 dk Ölçüm!) · Laktat < 2–3 mmol/L · pH ≥ 7,35 (Ağır Asidozda NaHCO₃)',
      rationale: 'Kısa süreli hipoglisemi hızla nöbet ve refrakter laktik asidoza döner; aşırı hiperglisemi de G6P birikimiyle laktatı yükseltir.',
    },
    {
      parameter: 'Hemostaz, Elektrolit (Psödohiponatremi!) & Renal Perfüzyon',
      direction: 'stable',
      target: 'İyon-Selektif Kan Gazı Na⁺ (Lipemi!) · OAB ≥ 65 mmHg · İdrar ≥ 1 mL/kg/saat (Hiperürisemi/FSGS)',
      rationale: 'Ağır lipemi otoanalizörde yalancı hiponatremi verir (doğrudan kan gazı elektrodu doğru Na⁺ ölçer!); DDAVP sonrası Na⁺ yakından izlenir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Ringer Laktat / Hartmann & Fruktoz / Galaktoz / Sükroz İçeren Sıvılar',
        detail: 'Karaciğer bu substratları glukoza çeviremediği için doğrudan şiddetli laktik asidoz patlatır.',
        alternative: '%0,9 NaCl + %10 Dekstroz (laktatsız izotonik glukozlu çözelti)',
      },
      {
        agent: 'Glukagon (Hipoglisemi Tedavisinde)',
        detail: 'G6P basamağı bloke olduğundan kan şekerini yükseltmez; glikojen yıkımını artırıp ölümcül laktik asidozu derinleştirir!',
        alternative: 'Derhal IV Dekstroz bolusu (%10 Dekstroz 2 mL/kg) ve dekstroz infüzyon hızının artırılması',
      },
      {
        agent: 'Sürekli Propofol İnfüzyonu (TIVA — Ağır Hipertrigliseridemide) & NSAİİ / Aspirin',
        detail: 'Propofolün %10 soya yağı emülsiyonu hipertrigliseridemiyi ve pankreatit riskini artırır; NSAİİ/Aspirin trombosit disfonksiyonunu ve FSGS/KBH’yi ağırlaştırır.',
        alternative: 'Sevofluran/Desfluran + Remifentanil/Fentanil + Parasetamol + (hemostaz uygunsa) USG yüzeyel blok',
      },
    ],
    caution: [
      {
        agent: 'Nöraksiyel Anestezi (Spinal / Epidural Blok)',
        detail: 'Normal PT/aPTT ve trombosit sayısına rağmen trombosit agregasyon defekti epidural hematom riski oluşturabilir.',
        alternative: 'PFA-100 / trombosit fonksiyonu ve metabolik kontrol tamamen normalize edilmeden nöraksiyel bloktan kaçın',
      },
      {
        agent: 'Desmopressin (DDAVP 0,3 µg/kg IV)',
        detail: 'Hemostazı hızla düzeltir ancak antidiüretik etkisiyle özellikle dekstroz infüzyonu altında dilüsyonel hiponatremi yapabilir.',
        alternative: 'İzotonik sodyumlu dekstroz solüsyonu kullan ve post-op 24 saat serum Na⁺ izle',
      },
      {
        agent: 'Süksinilkolin & Katekolaminler (Adrenalin / İzoproterenol)',
        detail: 'β₂-adrenerjik uyarım glikojenolizi artırarak G6P → laktat üretimini hızlandırabilir; stres/ağrı da aynı yolla laktatı yükseltir.',
        alternative: 'Yeterli anestezi derinliği + Rokuronyum/Sisatrakuryum; hipotansiyonda saf α-agonist/Noradrenalin tercih et',
      },
    ],
    preferred: [
      {
        agent: 'Sevofluran / Desfluran + Remifentanil / Fentanil + Sisatrakuryum / Rokuronyum (+ Sugammadeks)',
        detail: 'Lipid yükü olmadan öngörülebilir anestezi ve hızlı oral beslenmeye dönüş sağlar.',
      },
      {
        agent: '%0,9 NaCl + %10 Dekstroz İnfüzyonu + DDAVP / TXA (Gerektiğinde) + Allopurinol Devamı',
        detail: 'Hipoglisemi, laktik asidoz ve trombosit kaynaklı cerrahi kanamayı önleyen temel yaklaşımdır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Çiğ Mısır Nişastası / Gece Sürekli Enteral Beslenme',
        action: 'individualize',
        actionLabel: 'KESİLİR KESİLMEZ BOŞLUKSUZ IV %10 DEKSTROZA GEÇ',
        timing: 'Son mısır nişastası/enteral beslenme kesildiği anda (2–4 sa beklemeden!) IV %10 Dekstroz infüzyonu başlatılır',
        rationale: 'Açlık penceresinde ani hipoglisemi ve laktik asidozu önler.',
      },
      {
        drugClass: 'Allopurinol · G-CSF (Tip Ib) · Empagliflozin (Tip Ib Nötropeni)',
        action: 'individualize',
        actionLabel: 'ALLOPURİNOL & G-CSF DEVAM · EMPAGLİFLOZİN METABOLİZMA UZMANIYLA PLANLA',
        timing: 'Allopurinol ve G-CSF sürdürülür; Empagliflozin kullanan Tip Ib hastasında majör cerrahi öncesi 3 gün kesim veya yakın keton/AKG takibi planlanır',
        rationale: 'Hiperürisemiyi ve Tip Ib sepsisini önlerken SGLT2i kaynaklı eDKA’yı engeller.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Kötü Metabolik Kontrol (Sık Hipoglisemi, Laktat > 4–5 mmol/L, TG > 1.000–2.000 mg/dL, Aktif Kanama veya Tip Ib’de Aktif Enfeksiyon/Ağır Nötropeni)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — 24–48 Saat Hastanede IV Dekstroz & Hemostaz/G-CSF Optimizasyonu',
      detail: 'Preoperatif metabolik stabilizasyon hem laktik asidozu hem de trombosit disfonksiyonuna bağlı kanamayı dramatik azaltır.',
    },
    {
      condition: 'Metabolik Olarak Stabil GSD Ia / Ib (Sabah İlk Vaka · Kesintisiz IV %10 Dekstroz · DDAVP Hazır)',
      decision: 'proceed',
      decisionLabel: 'OrphanAnesthesia GSD I Protokolüyle Güvenle Devam',
      detail: '30–60 dk KŞ/laktat izlemi ve laktatsız sıvı rejimiyle güvenle yönetilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Tip Ia vs Tip Ib ayrımı, günlük mısır nişastası/enteral beslenme saatleri, açlığa dayanma süresi, burun/diş eti kanaması öyküsü, dev hepatomegali/reflü, hepatik adenom, Tip Ib’de oral ülser/İBH/enfeksiyon sıklığı ve Empagliflozin/G-CSF kullanımı belgelenir.',
      ],
      diagnosticsAndLabs: [
        'Açlık/bazal KŞ, arteriyel/venöz kan gazı + laktat, trigliserit/kolesterol, ürik asit, KCFT, tam kan (Tip Ib mutlak nötrofil sayısı!), kreatinin/eGFR + idrar proteini (FSGS!), PT/aPTT + PFA-100/kanama zamanı ve lipemide direkt iyon-selektif Na⁺.',
      ],
      optimizationAndConsults: [
        'Pediatrik/erişkin metabolizma uzmanıyla pre-op yatış ve kesintisiz IV %10 Dekstroz (çocuk 6–10, erişkin 3–5 mg/kg/dk) şeması belirlenir; majör cerrahide DDAVP (0,3 µg/kg) ve TXA hazırlanır; hasta listenin İLK VAKASI yapılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Sevofluran/Desfluran + Remifentanil/Fentanil + Sisatrakuryum/Rokuronyum (+ Sugammadeks). Uzun Propofol TIVA’dan (hipertrigliseridemi!) kaçınılır.',
      ],
      monitoringAndAccess: [
        '2× güvenilir IV erişim (biri kesintisiz dekstroz hattı — ASLA ara verilmez veya yavaşlatılmaz!), orta-majör vakada invaziv arter hattı (30–60 dk KŞ, laktat, pH ve gerçek Na⁺!), çekirdek ısı, kantitatif TOF ve saatlik idrar.',
      ],
      airwayManagement: [
        'Dev hepatomegali (düşük FRC + reflü) nedeniyle baş yukarı preoksijenasyon ve gerekirse modifiye RSI; Tip Ib’de oral/faringeal ülserleri travmatize etmemek için nazik videolaringoskopi!',
      ],
      inductionAndMaintenance: [
        'Ringer Laktat ✕! Laktatsız %0,9 NaCl + %10 Dekstroz kesintisiz infüzyonu; KŞ 80–150 mg/dL hedeflenir. Tip Ib’de maksimum sterilite ve zamanında antibiyotik profilaksisi uygulanır.',
      ],
      ventilationFluidPosition: [
        'Hepatomegali nedeniyle akciğer koruyucu ventilasyon + orta PEEP; sıkı normotermi (≥ 36,5 °C — titreme laktatı yükseltir!).',
      ],
      emergenceAndExtubation: [
        'KŞ, laktat, pH ve kantitatif TOF ≥ 0,95 doğrulanarak ekstübe edilir; IV dekstroz infüzyonu PACU ve serviste oral mısır nişastası/beslenme tam oturana dek kesintisiz sürdürülür!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU ve serviste/HDU’da her 1–2 saatte KŞ, 2–4 saatte AKG/laktat ve Na⁺ (özellikle DDAVP verildiyse!), cerrahi dren/kanama ve Tip Ib’de ateş/sepsis takibi yapılır.',
      ],
      analgesiaStrategy: [
        'NSAİİ ve Aspirin ✕! Parasetamol + dikkatli titre opioid + (hemostaz uygunsa) yüzeyel lokal infiltrasyon; ağrı ve kusma (PONV profilaksisi: Ondansetron!) mutlaka önlenir çünkü kusma hipoglisemi krizini tetikler!',
      ],
      delayedComplicationsAndResumeMeds: [
        'Oral mısır nişastası veya enteral beslenme tam tolere edilmeden IV %10 Dekstroz ASLA kapatılmaz (overlap kuralı!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'gsd1-ia-vs-ib-and-glucose-math',
      title: 'GSD Tip Ia vs Tip Ib Karşılaştırması & Pratik IV Dekstroz İnfüzyon Hesabı',
      badge: 'Glukoz Hesabı',
      tone: 'amber',
      items: [
        'Pratik Glukoz İnfüzyon Hızı (GIR): Bebek/küçük çocukta 6–10 mg/kg/dk (örneğin 10 kg çocukta %10 Dekstroz [100 mg/mL] ile 8 mg/kg/dk = 48 mL/saat); büyük çocuk/erişkinde 3–5 mg/kg/dk (örneğin 60 kg erişkinde %10 Dekstroz ile 4 mg/kg/dk = 144 mL/saat). Her zaman izotonik sodyumlu (%0,9 NaCl) bazda verilir; KŞ < 70 ise 2 mL/kg %10 Dekstroz IV bolus + hız %25 artırılır!',
        'GSD Tip Ia vs Tip Ib Farkı: İkisinde de aynı ağır hipoglisemi, laktik asidoz, hipertrigliseridemi, hiperürisemi, dev hepatomegali ve trombosit disfonksiyonu vardır. Tip Ib’de bunlara ek olarak kronik nötropeni, oral/perianal/bağırsak ülserleri (İBH-benzeri kolit), tekrarlayan sepsis ve G-CSF/Empagliflozin tedavisi bulunur.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Perioperatif Akut Hipoglisemi + Refrakter Laktik Asidoz Krizi & Trombosit Disfonksiyonu Kanaması',
    subtitle: 'İlk 60 Saniyede IV Dekstroz (Glukagon ✕!), Sodyum Bikarbonat ve DDAVP / Trombosit Kurtarma',
    triggers: [
      'IV dekstroz hattının kesilmesi/ekstravazasyonu, açlık veya postoperatif kusma',
      'Yanlışlıkla Ringer Laktat veya Glukagon verilmesi',
      'Trombosit disfonksiyonu veya hepatik adenom rüptürüne bağlı kontrolsüz cerrahi kanama',
    ],
    recognition: [
      'METABOLİK KRİZ: KŞ < 70 mg/dL, hızla yükselen laktat (> 5–10 mmol/L), derin metabolik asidoz (pH < 7,20), takipne, taşikardi, nöbet veya uyanma gecikmesi.',
      'KANAMA KRİZİ: Normal PT/Plt’ye rağmen cerrahi sahada diffüz sızıntı veya hemodinamik şok.',
    ],
    immediateSteps: [
      '1. HİPOGLİSEMİ + LAKTİK ASİDOZ İSE: Glukagon ASLA verme! Derhal ayrı güvenli IV hattan %10 Dekstroz 2 mL/kg (erişkinde 150–250 mL) IV bolus uygula ve sürekli %10 Dekstroz infüzyonunu (6–10 mg/kg/dk çocuk / 4–5 mg/kg/dk erişkin) başlat; pH < 7,15–7,20 ağır laktik asidozda IV Sodyum Bikarbonat (1–2 mEq/kg yavaş) ekle ve 15–30 dk’da bir KŞ/AKG tekrarla!',
      '2. TROMBOSİT DİSFONKSİYONU KANAMASI İSE: IV Desmopressin (DDAVP 0,3 µg/kg 30 dk) + IV Traneksamik Asit (15 mg/kg / 1 g) uygula; hayatı tehdit eden aktif kanamada taze trombosit süspansiyonu ver!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-hypoglycemia',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Hipoglisemi Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Sabah İLK VAKA planlandı; mısır nişastası/enteral beslenme kesildiği anda boşluksuz IV %10 Dekstroz (%0,9 NaCl içinde) başlandı',
    'Ringer Laktat, Glukagon, NSAİİ/Aspirin ve uzun lipidli Propofol infüzyonu (TG yüksekse!) kesinlikle yasaklandı',
    '30–60 dk seri KŞ, AKG/laktat ve direkt iyon-selektif Na⁺ (lipemi!) takibi planlandı',
    'Trombosit disfonksiyonu için DDAVP (0,3 µg/kg) ve TXA hazırlandı; hepatomegali için reflü/RSI ve PEEP planlandı',
    'GSD Tip Ib ise mutlak nötrofil sayısı, G-CSF/Empagliflozin, katı asepsi, antibiyotik profilaksisi ve oral ülserlerde nazik VL doğrulandı',
  ],
  contextualLinks: [
    {
      label: 'İntraoperatif Hipoglisemi Krizi (Not: GSD I’de Glukagon Yasaktır!)',
      href: '#arac=emergencies&sub=intraop-hypoglycemia',
      badge: 'Acil',
    },
    {
      label: 'Pompe Hastalığı — GSD Tip II (İnfantil HKM & Diyafram Yetmezliği Farkı)',
      href: '#arac=comorbidities&sub=pompe-disease',
      badge: 'Öksüz Anestezi',
    },
    {
      label: 'McArdle Hastalığı — GSD Tip V (Turnike/Süksinilkolin & Rabdomiyoliz Farkı)',
      href: '#arac=comorbidities&sub=mcardle-disease',
      badge: 'Öksüz Anestezi',
    },
    {
      label: 'Gut & Hiperürisemi (GSD I’de Sekonder Hiperürisemi & Allopurinol)',
      href: '#arac=comorbidities&sub=gout',
      badge: 'Endokrin',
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
        'OrphanAnesthesia (DGAI). Anaesthesia recommendations for patients suffering from Glycogen Storage Disease Type I (ORPHA:79258 / ORPHA:79259). 2016 / Updated Consensus.',
      type: 'orphan',
      note: 'Kesintisiz IV dekstroz, Ringer Laktat ve Glukagon yasağı, DDAVP hemostazı, hipertrigliseridemi ve Tip Ib nötropeni yönetimi.',
    },
    {
      citation:
        'Kishnani PS, Austin SL, Abdenur JE, et al. Diagnosis and management of glycogen storage disease type I: a practice guideline of the American College of Medical Genetics and Genomics (ACMG). Genet Med. 2014;16(11):e1.',
      type: 'guideline',
      note: 'Perioperatif glukoz infüzyon hızları, DDAVP/metabolik optimizasyon, hepatik adenom, FSGS ve Tip Ib enfeksiyon/İBH yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Glycogen Storage Diseases (Type Ia/Ib) & Wortmann SB et al. Empagliflozin for Neutropenia in GSD Ib. Blood. 2020.',
      type: 'textbook',
      note: 'Trombosit disfonksiyonu, lipemik psödohiponatremi, dev hepatomegali ve Tip Ib’de güncel Empagliflozin tedavisi.',
    },
  ],
};
