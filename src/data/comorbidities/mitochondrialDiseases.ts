import { ComorbidityDefinition } from '../../types/comorbidities';

export const mitochondrialDiseases: ComorbidityDefinition = {
  id: 'mitochondrial-diseases',
  name: 'Mitokondriyal Hastalıklar — MELAS · MERRF · Kearns-Sayre (RP + AV Blok) · Leber Optik Atrofi (LHON) · Leigh',
  englishName:
    'Mitochondrial Cytopathies & Encephalomyopathies (LHON / Leber Optic Atrophy ORPHA:104, Kearns-Sayre Syndrome ORPHA:480 [Syndromic Retinitis Pigmentosa + Complete AV Block], MELAS, MERRF, Leigh Syndrome) — Complex I / Propofol Infusion Ban, Lactate-Free Dextrose Fluids, Cardiac Conduction / WPW, Non-MH Volatile Sensitivity & Mitochondrial Toxins',
  shortCode: 'Mitokondriyal (LHON · KSS · MELAS)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler', 'endokrin_metabolik'],
  isOrphan: true,
  orphaCode: 'ORPHA:104 · ORPHA:480',
  aliases: [
    'Mitokondriyal Hastalık',
    'Mitochondrial Disease',
    'Mitochondrial Myopathy',
    'Leber Optik Atrofi',
    'Leber Herediter Optik Nöropati',
    'LHON',
    'Kearns-Sayre Sendromu',
    'KSS',
    'Retinitis Pigmentosa',
    'Sendromik Retinitis Pigmentosa',
    'MELAS',
    'MERRF',
    'Leigh Sendromu',
    'CPEO',
    'POLG',
    'ORPHA:104',
    'ORPHA:480',
    'L-Arjinin',
    'PRIS',
  ],
  tags: [
    { label: 'Uzun Propofol İnfüzyonu (TIVA) MUTLAK ✕ (Kompleks I İnhibisyonu → Fatal PRIS & Laktik Asidoz!)', tone: 'rose' },
    { label: 'Ringer Laktat ✕ & Uzun Açlık / Hipoglisemi ✕ → İlk Vaka + Dekstrozlu Laktatsız İzotonik Sıvı + Seri Laktat!', tone: 'amber' },
    { label: 'Kearns-Sayre (Atipik RP + Progresif Tam AV Blok / Pacemaker!) · LHON-Plus (WPW!) · MELAS (İnme Benzeri Atak / L-Arjinin!)', tone: 'indigo' },
    { label: 'Klasik MH Riski Artmaz Ancak Volatil Kompleks I Duyarlılığı (BIS!) · Süksinilkolin & Valproat ✕ · OrphanAnesthesia', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'OrphanAnesthesia (Mitochondrial Disorders & Kearns-Sayre) · Mitochondrial Medicine Society · Stoelting’s 8e',
  summary:
    'Mitokondriyal hastalıklar (oksidatif fosforilasyon / solunum zinciri Kompleks I–V defektleri; mtDNA veya nükleer DNA/POLG mutasyonları), yüksek ATP gereksinimi olan beyin, optik sinir, retina, kalp kası/iletim sistemi ve iskelet kasını etkileyen nadir multisistem bozukluklardır. Leber Herediter Optik Nöropatisi / Leber Optik Atrofi (LHON — ORPHA:104, Kompleks I defekti), Kearns-Sayre Sendromu (KSS — ORPHA:480, sendromik Retinitis Pigmentosa + CPEO + progresif tam AV blok!), MELAS (mitokondriyal ensefalomiyopati, laktik asidoz ve inme-benzeri ataklar), MERRF (myoklonik epilepsi) ve Leigh sendromu bu spektrumun anestezi açısından en kritik üyeleridir. Altı temel kural ölümcül metabolik dekompansasyonu ve kardiyak arresti önler: (1) Uzun Propofol infüzyonu MUTLAK ✕: Propofol Kompleks I’i ve yağ asidi oksidasyonunu doğrudan inhibe ederek özellikle Kompleks I defektlerinde (LHON/MELAS/Leigh) fatal PRIS ve derin laktik asidoz tetikler — tek doz indüksiyon çoğu olguda tolere edilebilse de idamede Propofol TIVA kullanılmaz; (2) Ringer Laktat ✕ & Katabolizma/Açlık Yasağı: Bozulmuş laktat klirensi nedeniyle laktatlı sıvılar yasaktır; hasta günün ilk vakası alınır, uzun açlık önlenir ve laktatsız dekstroz içeren izotonik sıvılarla (KŞ 100–180 mg/dL, ketojenik diyet yoksa!) katabolizma ve hipoglisemi engellenir; (3) Kardiyak iletim & KMP: KSS’de progresif bifasiküler/tam AV blok ve ani ölüm (%20+) sıktır (preop EKG/EKO/Holter + transkütan pacing pedleri/pacemaker!), LHON-plus’ta WPW/preeksitasyon, MELAS/KSS’de hipertrofik/dilate KMP taranır; (4) Klasik RYR1 Malign Hipertermi (MH) riski artmamıştır; ancak volatil anestezikler Kompleks I’e kısmen duyarlı olduğundan BIS eşliğinde düşük doz titre edilir ve titreme/hipotermi/ateş (ATP tüketimi ↑!) sıkı normotermiyle önlenir; (5) Miyopati nedeniyle Süksinilkolin ✕ (hiperkalemi/rabdomiyoliz!), non-depolarizanlara artmış duyarlılık için kantitatif TOF + Sugammadeks kullanılır; (6) Mitokondriyal toksinler (Valproat — özellikle POLG/MELAS’ta fulminan karaciğer yetmezliği!, Metformin, Linezolid, Aminoglikozidler) kesinlikle yasaktır.',
  redFlagBanner: {
    title: 'MİTOKONDRİYAL HASTALIKLARDA (LHON · KEARNS-SAYRE · MELAS · LEIGH) 5 MUTLAK ANESTEZİ YASAĞI — PROPOFOL İNFÜZYONU (PRIS!), RİNGER LAKTAT, UZUN AÇLIK / HİPOGLİSEMİ, VALPROAT VE KEARNS-SAYRE TAM AV BLOĞU',
    message:
      '1) SÜREKLİ PROPOFOL İNFÜZYONU (TIVA) MUTLAK ✕: KOMPLEKS I VE YAĞ ASİDİ OKSİDASYONUNU İNHİBE EDEREK ÖLÜMCÜL PRIS VE DİRENÇLİ LAKTİK ASİDOZ TETİKLER! 2) RİNGER LAKTAT ✕ & UZUN AÇLIK / HİPOGLİSEMİ ✕: GÜNÜN İLK VAKASI AL, LAKTATSIZ DEKSTROZLU İZOTONİK SIVI (%0,9 NaCl + %5 DEKSTROZ, KŞ 100–180 MG/DL!) İLE KATABOLİZMAYI ÖNLE VE SERİ ARTERİYEL LAKTAT İZLE! 3) KEARNS-SAYRE (ORPHA:480 — SENDROMİK RETİNİTİS PİGMENTOSA + CPEO): ANİ TAM AV BLOK VE KARDİYAK ARREST RİSKİ → PREOP EKG / EKO / HOLTER + TRANSKÜTAN PACİNG PEDLERİ YAPIŞTIRILMIŞ & PROFİLAKTİK PACEMAKER DEĞERLENDİRMESİ! (LHON-PLUS’TA WPW TARA!) 4) SÜKSİNİLKOLİN ✕ (MİYOPATİ HİPERKALEMİSİ!) + KANTİTATİF TOF / SUGAMMADEKS! 5) VALPROAT (POLG / MELAS’TA FULMİNAN KARACİĞER YETMEZLİĞİ!), METFORMİN, LİNEZOLİD VE AMİNOGLİKOZİD MUTLAK ✕!',
  },
  cockpitHighlights: [
    {
      label: 'Propofol & Volatil Kuralı',
      value: 'Propofol TIVA ✕ · BIS!',
      detail: 'Kompleks I inhibisyonu → uzun Propofol infüzyonu ✕! Klasik MH riski artmaz; düşük doz Sevofluran/İzofluran + BIS veya rejyonal!',
      tone: 'rose',
    },
    {
      label: 'Sıvı, Açlık & Laktat',
      value: 'RL ✕ · İlk Vaka · Dekstroz!',
      detail: 'Ringer Laktat ✕! Uzun açlık katabolik laktik asidoz yapar → laktatsız dekstrozlu izotonik sıvı + KŞ 100–180 + seri AKG/laktat!',
      tone: 'amber',
    },
    {
      label: 'Kearns-Sayre & LHON Kalp',
      value: 'Tam AV Blok · WPW · KMP',
      detail: 'KSS (RP + CPEO): progresif tam AV blok → pacing pedleri hazır! LHON-plus: WPW/preeksitasyon! MELAS/KSS: EKO zorunlu!',
      tone: 'indigo',
    },
    {
      label: 'NMB & Mitokondriyal Toksin',
      value: 'Sch ✕ · Valproat ✕ · TOF',
      detail: 'Süksinilkolin ✕, Rokuronyum + kantitatif TOF + Sugammadeks! Valproat, Metformin, Linezolid, Aminoglikozid MUTLAK ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Oksidatif Fosforilasyon (OXPHOS Kompleks I–V) & Enerji Krizi: Mitokondriler hücresel ATP’nin > %90’ını üretir. Açlık, hipoglisemi, hipotermi/titreme, ateş, hipoksi, hipotansiyon, turnike iskemisi veya cerrahi stres gibi enerji talebini artıran durumlar pirüvatı hızla laktata çevirerek ağır laktik asidoza, nöbetlere ve organ yetmezliğine (özellikle beyin, optik sinir ve kalp) yol açar.',
    'Leber Herediter Optik Nöropatisi / Leber Optik Atrofi (LHON — ORPHA:104): Maternal geçişli mtDNA Kompleks I alt birim mutasyonları (m.11778G>A, m.3460G>A, m.14484T>C) retinal ganglion hücre kaybı ve subakut ağrısız santral görme kaybı yapar. Kompleks I doğrudan Propofol’ün ve volatillerin hedefi olduğundan uzun Propofol infüzyonu, hipoksi, oksidatif stres ve sigara/alkol/mitokondriyal toksinler zararlıdır; LHON-plus (ORPHA:99718) olgularında WPW/preeksitasyon, kardiyak iletim kusuru ve distoni/miyopati eşlik eder!',
    'Kearns-Sayre Sendromu (KSS — ORPHA:480) & Sendromik Retinitis Pigmentosa: < 20 yaş başlangıçlı mtDNA delesyonu ile (1) kronik progresif eksternal oftalmopleji (CPEO/pitoz), (2) atipik Retinitis Pigmentosa (“tuz-biber” retinopatisi) ve (3) kardiyak iletim defekti (bifasiküler blok → ani tam AV blok / senkop / ani ölüm!) triadı oluşturur; ayrıca serebellar ataksi, sensörinöral sağırlık, diyabet/hipoparatiroidizm, gastroparezi ve dilate KMP görülebilir. *(İzole Retinitis Pigmentosa tek başına anesteziyi değiştirmezken, KSS / Bardet-Biedl / Usher gibi sendromik RP’ler majör anestezi riski taşır!)*',
    'MELAS, MERRF & Leigh Sendromu: MELAS (m.3243A>G) tekrarlayan inme-benzeri oksipital/parietal ataklarla (akut dönemde IV L-Arjinin!) ve ağır laktik asidozla; MERRF myoklonik epilepsi ve ataksiyle; Leigh sendromu ise bilateral bazal ganglion/beyin sapı nekrozu nedeniyle aşırı anestezik duyarlılık, santral apne ve solunum yetmezliğiyle seyreder.',
  ],
  severityClassification: {
    title: 'Mitokondriyal Hastalık Fenotipleri (LHON · KSS · MELAS · MERRF · Leigh) ve Perioperatif Risk Triyajı',
    rows: [
      {
        stage: 'Fenotip 1 — Leber Optik Atrofi (LHON · ORPHA:104) & İzole CPEO (Hafif / Organ Sınırlı)',
        criteria:
          'İzole optik nöropati (Kompleks I mutasyonu) veya eksternal oftalmopleji; belirgin kardiyak KMP/solunum yetmezliği yok (LHON-plus EKG ile dışlanmış).',
        anestheticImplication:
          'Uzun Propofol infüzyonu ✕, RL ✕, ilk vaka + dekstrozlu laktatsız sıvı, normotermi, LHON-plus için preop EKG (WPW!), oksidatif stres/hipotansiyon/hipoksiden kaçınma!',
      },
      {
        stage: 'Fenotip 2 — Kearns-Sayre Sendromu (KSS · ORPHA:480 — Sendromik RP + CPEO + Kardiyak İletim!)',
        criteria:
          'Atipik Retinitis Pigmentosa, CPEO/pitoz ve iletim kusuru (PR uzaması, RBBB/LAFB, 2.–3. derece AV blok) ± KMP, diyabet/hipoparatiroidizm, gastroparezi.',
        anestheticImplication:
          'YÜKSEK KARDİYAK ARREST RİSKİ! Preop EKG + EKO + Holter, pacemaker yoksa TRANSKÜTAN PACİNG PEDLERİ yapıştırılmış + İzoproterenol/Adrenalin hazır, gastroparezi aspirasyon koruması ve KMP yönetimi!',
      },
      {
        stage: 'Fenotip 3 — MELAS & MERRF (Ensefalomiyopati · Laktik Asidoz · İnme-Benzeri Ataklar · Epilepsi)',
        criteria:
          'Yüksek bazal laktat, inme-benzeri ataklar (MELAS), dirençli myoklonik nöbet (MERRF), diyabet, KMP, sensörinöral işitme kaybı ve miyopati.',
        anestheticImplication:
          'VALPROAT MUTLAK ✕ (Levetirasetam/Midazolam kullan!), RL ✕, Propofol TIVA ✕, perioperatif IV dekstrozlu laktatsız sıvı + seri laktat + MELAS akut nörolojik atakta IV L-Arjinin!',
      },
      {
        stage: 'Fenotip 4 — Leigh Sendromu / İleri Multisistem Mitokondriyopati (Ağır Solunum & Beyin Sapı Riski)',
        criteria:
          'İnfantil/pediatrik veya ileri erişkin beyin sapı tutulumu, bazal yüksek laktat, hipotoni, disfaji, santral apne, KMP veya çoklu organ yetmezliği.',
        anestheticImplication:
          'VOLATİL & OPİOİDLERE AŞIRI DUYARLILIK! Minimal BIS-titre anestezi veya rejyonal, Süksinilkolin ✕, kantitatif TOF + Sugammadeks, zorunlu post-op YBÜ/solunum monitörizasyonu!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1 Numaralı Kural — Sürekli Propofol İnfüzyonu (TIVA) MUTLAK ✕ (Kompleks I İnhibisyonu & Fatal PRIS!)',
      content:
        'Propofol mitokondriyal Kompleks I’i, karnitin palmitoiltransferaz I’i ve yağ asidi β-oksidasyonunu doğrudan bloke eder! Tek bir küçük indüksiyon bolüsü çoğu stabil erişkin hastada tolere edilebilse de sürekli Propofol infüzyonu (TIVA veya YBÜ sedasyonu) özellikle LHON, MELAS, Leigh ve çocuklarda ölümcül PRIS ve dirençli laktik asidoz tetikler — kesinlikle kaçınılır! İdamede mümkünse rejyonal anestezi, ya da BIS kılavuzluğunda düşük konsantrasyonlu Sevofluran/İzofluran/Desfluran + Remifentanil/Fentanil/Deksmedetomidin tercih edilir.',
    },
    {
      number: 2,
      title: 'Ringer Laktat MUTLAK ✕ & Uzun Açlık / Hipoglisemi Yasağı (Günün İlk Vakası + Dekstrozlu Laktatsız Sıvı!)',
      content:
        'Mitokondriyal hastalar dışarıdan verilen laktatı metabolize edemez → Ringer Laktat ve laktatlı tamponlar MUTLAK ✕! Uzun açlık ve hipoglisemi ise yağ asidi mobilizasyonu ve katabolizmayla laktik asidoz krizi başlatır → hasta GÜNÜN İLK VAKASI planlanır, preop açlık süresi minimal tutulur ve (hasta ketojenik diyette değilse!) preop dönemden itibaren laktatsız dekstroz içeren izotonik sıvı (%5 Dekstroz + %0,9 NaCl; KŞ hedefi 100–180 mg/dL, aşırı hiperglisemiden de kaçınarak!) başlanır ve seri arteriyel laktat/AKG izlenir!',
    },
    {
      number: 3,
      title: 'Kardiyak İletim & KMP — Kearns-Sayre’de Progresif Tam AV Blok & LHON-Plus’ta WPW Taraması!',
      content:
        'Kearns-Sayre sendromunda (sendromik Retinitis Pigmentosa + CPEO!) his-Purkinje tutulumu ani ve öngörülemez tam AV bloğa ilerleyebilir → preop 12-derivasyon EKG, EKO ve Holter zorunludur; bifasiküler blok/PR uzaması varsa kardiyolojiyle profilaktik pacemaker değerlendirilir ve kalıcı pili olmayan her KSS hastasında indüksiyon öncesi TRANSKÜTAN PACİNG PEDLERİ göğse yapıştırılır! LHON-plus olgularında WPW/preeksitasyon (AV düğüm blokerlerinden kaçın!), MELAS/KSS’de ise hipertrofik/dilate KMP taranır.',
    },
    {
      number: 4,
      title: 'Malign Hipertermi (MH) Değil — Ancak Volatil Duyarlılığı, BIS & Sıkı Normotermi (Titreme ✕!)',
      content:
        'OrphanAnesthesia ve MH konsensüsüne göre mitokondriyal hastalıklar klasik RYR1 Malign Hipertermi riskini artırmaz (volatiller mutlak kontrendike değildir!). Ancak tüm volatiller Kompleks I’i inhibe ettiğinden özellikle Leigh sendromunda belirgin volatil aşırı duyarlılığı (derin hipotansiyon/uyanma gecikmesi) görülür → işlenmiş EEG (BIS) altında en düşük etkin MAC titre edilir. Hipotermi, post-op titreme ve ateş ATP tüketimini katlayıp laktik asidozu alevlendirdiğinden aktif normotermi (36,5–37,0 °C) zorunludur; pnömatik turnike iskemisinden mümkünse kaçınılır!',
    },
    {
      number: 5,
      title: 'Süksinilkolin ✕, Kantitatif TOF & Solunum / Bulber / Gastroparezi Koruması',
      content:
        'Altta yatan miyopati ve olası nöropati nedeniyle SÜKSİNİLKOLİN hiperkalemi ve rabdomiyoliz riskiyle MUTLAK ✕’tir! Non-depolarizan kas gevşeticilere artmış duyarlılık ve uzamış derlenme sık olduğundan mümkünse kas gevşeticisiz teknik/rejyonal veya düşük doz Rokuronyum + KANTİTATİF TOF + Sugammadeks (TOF ≥ 0,95!) kullanılır. KSS’de gastroparezi/disfaji (aspirasyon!), Leigh ve MELAS’ta santral solunum depresyonu ve zayıf öksürük nedeniyle opioid-sparing analjezi ve tam uyanık ekstübasyon şarttır.',
    },
    {
      number: 6,
      title: 'Mitokondriyal Toksinler Yasağı — Valproat (POLG!), Metformin, Linezolid, Aminoglikozid & MELAS L-Arjinin',
      content:
        'VALPROAT özellikle POLG mutasyonu, MELAS ve MERRF’de ölümcül fulminan karaciğer yetmezliği ve hiperamonyemi yapar (MUTLAK ✕ — nöbette Levetirasetam/Midazolam kullan!). Metformin (ağır laktik asidoz!), Linezolid, Aminoglikozidler (mtDNA m.1555A>G’de tek dozda bile kalıcı sağırlık!), Tetrasiklin/Kloramfenikol ve yüksek doz steroidlerden kaçınılır. Hastanın CoQ10, Riboflavin, L-Karnitin, İdebenon (LHON!) ve L-Arjinin (MELAS!) takviyeleri kesilmez!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Arteriyel Laktat, Asit-Baz & Kan Şekeri (Metabolik Homeostaz!)',
      direction: 'stable',
      target: 'Laktat Bazalde Sabit · pH ≥ 7,35 · Glukoz 100–180 mg/dL (Hipoglisemi & RL ✕!)',
      rationale: 'Katabolizma, hipoglisemi, hipoksi veya laktatlı sıvılar hızla geri dönüşsüz laktik asidoza ve nörolojik dekompansasyona yol açar.',
    },
    {
      parameter: 'Kalp Ritmi & İletim (Kearns-Sayre AV Blok · LHON-Plus WPW!)',
      direction: 'avoid_swing',
      target: '5-Derivasyon EKG · KSS’de Transkütan Pacing Pedleri Hazır · MAP ≥ 65–75 mmHg',
      rationale: 'KSS’de ani tam AV blok/asistoli ve MELAS/KSS KMP’sinde düşük debi doku hipoperfüzyonuyla laktatı hızla fırlatır.',
    },
    {
      parameter: 'Çekirdek Vücut Sıcaklığı & Oksijen Sunumu (ATP Koruması!)',
      direction: 'stable',
      target: '36,5–37,0 °C (Titreme & Ateş ✕!) · SpO₂ ≥ %96 · Yeterli Hb',
      rationale: 'Titreme ve ateş oksijen/ATP tüketimini katlar; hipoksi ve anemi anaerobik glikolizi tetikler.',
    },
    {
      parameter: 'Anestezi Derinliği & Nöromusküler Derlenme',
      direction: 'stable',
      target: 'BIS 40–60 (Aşırı Volatil Derinliği ✕!) · Kantitatif TOF ≥ 0,95 (Sugammadeks!)',
      rationale: 'Kompleks I defektlerinde volatil ve NMB aşırı duyarlılığı sık görülür; rezidüel blok santral apne/hiperkapniyi ağırlaştırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Sürekli Propofol İnfüzyonu (TIVA veya YBÜ Sedasyonu — Özellikle LHON, MELAS, Leigh & Çocuklar!)',
        detail: 'Mitokondriyal Kompleks I ve yağ asidi oksidasyonunu inhibe ederek fatal PRIS ve refrakter laktik asidoz tetikler!',
        alternative: 'Rejyonal anestezi veya BIS kılavuzluğunda düşük doz Sevofluran/İzofluran/Desfluran + Remifentanil/Deksmedetomidin',
      },
      {
        agent: 'Ringer Laktat & Tüm Laktat İçeren IV Sıvılar',
        detail: 'Bozulmuş hepatik/mitokondriyal laktat klirensi nedeniyle eksojen laktat yükü metabolik asidozu ağırlaştırır!',
        alternative: 'Laktatsız dekstrozlu izotonik sıvılar (%5 Dekstroz + %0,9 NaCl veya %0,9 NaCl + ayrı titre dekstroz)',
      },
      {
        agent: 'Süksinilkolin (Miyopati & Nöropati Zemininde!)',
        detail: 'Ekstrajunksiyonel AChR up-regülasyonu ve kas membran kırılganlığıyla hiperkalemik arrest ve rabdomiyoliz riski taşır!',
        alternative: 'Mümkünse NMB’siz teknik/rejyonal veya düşük doz Rokuronyum (kantitatif TOF!) + Sugammadeks',
      },
      {
        agent: 'Mitokondriyal Toksinler: Valproat (POLG/MELAS!), Metformin, Linezolid, Aminoglikozidler, Tetrasiklin',
        detail: 'Valproat POLG/MELAS’ta fulminan karaciğer yetmezliği; Metformin laktik asidoz; Aminoglikozidler mtDNA mutasyonlarında kalıcı sağırlık yapar!',
        alternative: 'Nöbette Levetirasetam/Midazolam; diyabette insülin; enfeksiyonda β-laktam (Sefazolin/Seftriakson)',
      },
    ],
    caution: [
      {
        agent: 'Volatil Anestezikler (Sevofluran / İzofluran / Desfluran) & Tek Doz Propofol İndüksiyonu',
        detail: 'Klasik MH riski artmaz ancak Kompleks I duyarlılığı (özellikle Leigh sendromunda aşırı duyarlılık ve hipotansiyon!) vardır!',
        alternative: 'BIS 40–60 hedefiyle en düşük etkin MAC’ta titre et; tek doz indüksiyonda Midazolam/Ketamin/Etomidat veya minimal tek doz Propofol',
      },
      {
        agent: 'Bupivakain (Yüksek Hacimli Rejyonal Bloklar) & Adrenalinli Lokal Anestezikler (KSS/LHON Aritmi!)',
        detail: 'Bupivakain karnitin-açilkarnitin translokazını ve Kompleks I’i diğer lokal anesteziklerden daha fazla inhibe eder!',
        alternative: 'USG kılavuzluğunda düşük doz Ropivakain veya Lidokain (maksimum dozun altında!)',
      },
      {
        agent: 'Opioidler, Benzodiazepinler & Pnömatik Turnike Kullanımı',
        detail: 'Leigh/MELAS/KSS’de santral solunum depresyonuna aşırı duyarlılık; turnike açılınca iskemik laktat boşalması!',
        alternative: 'Kısa etkili Remifentanil + Parasetamol + rejyonal analjezi; turnikeden mümkünse kaçın (zorunluysa kısa süre + AKG/laktat!)',
      },
    ],
    preferred: [
      {
        agent: 'USG Kılavuzlu Rejyonal / Nöroaksiyel Anestezi (Ropivakain/Lidokain — Preop Defisitler Belgelenerek!)',
        detail: 'Sistemik Kompleks I depresyonunu, volatil/opioid yükünü ve uzamış solunum depresyonunu en aza indirir.',
      },
      {
        agent: 'BIS Kılavuzlu Düşük Doz Sevofluran / İzofluran + Remifentanil / Deksmedetomidin + Midazolam',
        detail: 'Propofol infüzyonundan kaçınarak hızlı uyanma ve stabil solunum/hemodinami sağlar.',
      },
      {
        agent: 'Dekstrozlu Laktatsız İzotonik Sıvılar (%5 Dekstroz + %0,9 NaCl) + Rokuronyum / Sugammadeks',
        detail: 'Katabolik laktik asidozu önler ve miyopatide tam (TOF ≥ 0,95) derlenme sunar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Mitokondriyal Kokteyl & Hastalığa Özgü Tedaviler (İdebenon [LHON], CoQ10, Riboflavin, L-Karnitin, L-Arjinin [MELAS])',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNTİSİZ DEVAM!',
        timing: 'Sabah dozları bir yudum suyla alınır; MELAS’ta perioperatif inme-benzeri atak şüphesinde IV L-Arjinin hazır bulundurulur',
        rationale: 'Elektron transport zinciri desteği ve nitrik oksit aracılı mikrosirkülasyon korunur.',
      },
      {
        drugClass: 'Antinöbet İlaçları (Levetirasetam, Lamotrijin, Klobazam — MERRF / MELAS)',
        action: 'continue',
        actionLabel: 'KESİNTİSİZ DEVAM (VALPROAT KESİNLİKLE ✕!)',
        timing: 'Sabah devam; uzun NPO’da IV Levetirasetam köprüsü',
        rationale: 'Nöbetler masif ATP tüketimiyle ağır laktik asidoz tetikler.',
      },
      {
        drugClass: 'Metformin (Mitokondriyal Diyabet — MELAS / KSS)',
        action: 'hold',
        actionLabel: 'KESİN OLARAK KES — İNSÜLİNE GEÇ!',
        timing: 'Mitokondriyal diyabette Metformin zaten kontrendikedir; perioperatif KŞ insülin + dekstrozlu izotonik sıvıyla yönetilir',
        rationale: 'Metformin Kompleks I’i inhibe ederek ağır laktik asidoz oluşturur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Kearns-Sayre Sendromunda Değerlendirilmemiş Bifasiküler Blok, 2.–3. Derece AV Blok, Senkop veya Yeni KMP',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — Kardiyoloji & Profilaktik Pacemaker Değerlendirmesi',
      detail: 'KSS’de iletim kusuru ani tam AV bloğa ve intraoperatif kardiyak arreste ilerleyebilir.',
    },
    {
      condition: 'Akut Metabolik Dekompansasyon (Bazalin Belirgin Üstünde Artan Laktat, Metabolik Asidoz pH < 7,30), Aktif Enfeksiyon/Ateş veya Yakın MELAS İnme-Benzeri Atak',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Metabolik / Nörolojik Stabilizasyon & IV Hidrasyon/L-Arjinin',
      detail: 'Aktif katabolik fazda elektif cerrahi geri dönüşsüz nörolojik yıkım ve çoklu organ yetmezliği riski taşır.',
    },
    {
      condition: 'Stabil Mitokondriyal Hastalık (EKG/EKO Güncel · KSS Pacing Planı Hazır · İlk Vaka + Dekstrozlu Laktatsız Sıvı Planı Net)',
      decision: 'proceed',
      decisionLabel: 'PROPOFOL TIVA & RL YASAĞI, SIKI NORMOTERMİ VE SERİ LAKTAT İLE DEVAM',
      detail: 'OrphanAnesthesia ilkeleriyle güvenle yönetilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Spesifik sendrom/genetik mutasyon (LHON/Kompleks I, KSS, MELAS, MERRF, Leigh, POLG!), kardiyak senkop/çarpıntı, kas güçsüzlüğü, pitoz/oftalmopleji, görme/işitme engeli (iletişim/işitme cihazı desteği!), disfaji/gastroparezi, uyku apnesi, nöbet sıklığı ve önceki anestezi/laktat yanıtı sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Zorunlu 12-derivasyon EKG (KSS AV blok/fasciküler blok; LHON-plus WPW!), transtorasik EKO (KMP!), bazal arteriyel/venöz laktat, AKG, KŞ, elektrolitler (KSS’de Ca²⁺/PTH — hipoparatiroidizm!), BUN/Kreatinin, KCFT, CK ve solunum tutulumunda SFT/uyku değerlendirmesi.',
      ],
      optimizationAndConsults: [
        'Hasta GÜNÜN İLK VAKASI planlanır; uzun açlık kesinlikle önlenir ve gece/sabah erken dönemde laktatsız dekstroz içeren izotonik IV sıvı (ketojenik diyet yoksa!) başlanır. KSS’de kardiyoloji ile pacemaker / transkütan pacing planı netleştirilir; görme/işitme kaybı olan hastada sakin sözlü iletişim sağlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Mümkünse USG kılavuzlu rejyonal anestezi (Ropivakain/Lidokain — yüksek doz Bupivakainden kaçın!) tercih edilir. Genel anestezide SÜREKLİ PROPOFOL İNFÜZYONU ✕ → BIS kılavuzlu düşük doz Sevofluran/İzofluran + Remifentanil/Fentanil ± Deksmedetomidin/Midazolam; Süksinilkolin ✕!',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG (KSS’de transkütan pacing pedleri yapıştırılmış!), sürekli çekirdek ısı probu (36,5–37,0 °C!), BIS, kantitatif TOF ve orta-büyük cerrahide seri laktat/KŞ/AKG için invaziv arter hattı!',
      ],
      airwayManagement: [
        'KSS gastroparezisi veya Leigh/MELAS bulber tutulumunda aspirasyon koruması (Rokuronyum RSI — Süksinilkolin MUTLAK ✕!); göz kapağı/pitozlu hastalarda korneal koruma ve yağlama özenle yapılır.',
      ],
      inductionAndMaintenance: [
        'Ringer Laktat kesinlikle kullanılmaz; %5 Dekstroz + %0,9 NaCl (veya %0,9 NaCl + titre dekstroz) ile KŞ 100–180 mg/dL korunur, 1–2 saatte bir laktat/AKG/KŞ bakılır; pnömatik turnikeden kaçınılır!',
      ],
      ventilationFluidPosition: [
        'Normokapni, SpO₂ ≥ %96 ve aktif ısıtma (ısıtıcı battaniye + ısıtılmış IV sıvı!) ile hipotermi ve post-op titreme kesinlikle engellenir; atrofik/görme engelli hastada göz ve sinir bası koruması sağlanır.',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 doğrulanır; tam uyanık, normotermik, ağrısız (titreme ✕!) ve stabil solunum paterninde ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'KSS, MELAS, MERRF, Leigh ve uzun vakalar post-op HDU/YBÜ’de sürekli EKG/telemetri, SpO₂/kapnografi, seri laktat ve KŞ takibi altında izlenir; erken enteral beslenme başlatılır.',
      ],
      analgesiaStrategy: [
        'Opioid-sparing multimodal analjezi (Parasetamol + USG rejyonal blok/Ropivakain + titre kısa etkili opioid; ağrı stresi ve hipoventilasyondan kaçınma!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Mitokondriyal takviyeler (İdebenon, CoQ10, L-Karnitin, L-Arjinin) ve ASM’ler (Valproat ✕!) erken dönemde sürdürülür. Post-op açıklanamayan konfüzyon, hemianopsi/görme kaybı veya fokal nöbette MELAS inme-benzeri atak (acil IV L-Arjinin + beyin MRG!) ve laktik asidoz taranır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'mitochondrial-syndrome-matrix-and-rp',
      title: 'Sendromlara Göre Hızlı Anestezi Matrisi (LHON · Kearns-Sayre · MELAS · MERRF · Leigh) & Retinitis Pigmentosa Ayrımı',
      badge: 'Sendrom Matrisi & RP',
      tone: 'indigo',
      items: [
        'Leber Optik Atrofi (LHON · ORPHA:104): Kompleks I mutasyonu → Uzun Propofol infüzyonu ✕, RL ✕, oksidatif stres/hipoksi/hipotansiyon ✕, İdebenon devam! LHON-plus’ta WPW/preeksitasyon EKG taraması zorunlu!',
        'Kearns-Sayre Sendromu (KSS · ORPHA:480 — Sendromik RP!): Triad = CPEO + Atipik Retinitis Pigmentosa + < 20 yaş başlangıç + Kardiyak İletim Bloğu (ani tam AV blok / senkop → pacing pedleri / pacemaker!) + KMP + gastroparezi + diyabet/hipoparatiroidizm.',
        'İzole vs Sendromik Retinitis Pigmentosa (RP) Notu: İzole non-sendromik RP tek başına anestezi tekniğini değiştirmez (yalnızca görme engelli hasta iletişimi, sakin ortam ve göz koruması gerekir). Buna karşın RP saptanan hastada mutlaka sendromik eşlikçiler dışlanmalıdır: Kearns-Sayre (tam AV blok!), Bardet-Biedl (obezite + zor hava yolu + renal/kardiyak!) ve Usher sendromu (sağırlık / koklear implant koter güvenliği!).',
        'MELAS & MERRF & Leigh: MELAS’ta inme-benzeri ataklarda akut IV L-Arjinin (0,5 g/kg, 1–2 saatte) + Valproat ✕; MERRF’de myoklonik epilepside Levetirasetam/Midazolam + Valproat ✕; Leigh sendromunda aşırı volatil/opioid duyarlılığı ve santral apne nedeniyle zorunlu post-op YBÜ!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Mitokondriyal Krizler: Akut Laktik Asidoz / PRIS vs Kearns-Sayre Ani Tam AV Blok vs MELAS İnme-Benzeri Atak',
    subtitle: 'İntraoperatif/Postoperatif Yükselen Laktat, Ani Bradikardi veya Akut Fokal Nörolojik Defisitte İlk 60 Saniye',
    triggers: [
      'Yanlışlıkla Propofol infüzyonu, Ringer Laktat, uzun açlık/hipoglisemi, hipotermi/titreme veya turnike iskemisi (Laktik asidoz / PRIS!)',
      'Kearns-Sayre hastasında anestezi indüksiyonu veya vagal uyarı (Ani tam AV blok / asistoli!)',
      'Cerrahi stres/hipotansiyon sonrası MELAS hastasında akut görsel/fokal nörolojik defisit veya nöbet (İnme-benzeri atak!)',
    ],
    recognition: [
      'LAKTİK ASİDOZ / PRIS: Hızla yükselen arteriyel laktat (> 4–5 mmol/L), derin anyon açıklı metabolik asidoz, Brugada-benzeri EKG, CK ↑↑↑, hiperkalemi ve refrakter hipotansiyon!',
      'KSS TAM AV BLOK: Ani bradikardi (< 35–40/dk), P-QRS ayrışması, geniş kaçış ritmi veya asistoli!',
      'MELAS İNME-BENZERİ ATAK: Post-op ani kortikal görme kaybı/hemianopsi, afazi, hemiparezi veya fokal nöbet + laktat ↑!',
    ],
    immediateSteps: [
      '1. LAKTİK ASİDOZ / PRIS İSE: Propofol ve tüm laktatlı sıvıları DERHAL durdur! %100 O₂, agresif doku perfüzyonu (Noradrenalin!), aktif normotermi, laktatsız dekstrozlu IV sıvı (%5–10 Dekstroz + KŞ takibiyle gerekirse insülin — katabolizmayı kır!) başlat; ağır asidemide (pH < 7,15–7,20) IV Sodyum Bikarbonat ve refrakter PRIS’te erken CRRT/ECMO değerlendir!',
      '2. KSS TAM AV BLOK / ASİSTOLİ İSE: Derhal hazır TRANSKÜTAN PACİNG başlat (gerekirse IV İzoproterenol / Adrenalin infüzyonu!) ve acil geçici/kalıcı transvenöz pacemaker için kardiyoloji aktive et!',
      '3. MELAS AKUT İNME-BENZERİ ATAK İSE: Nöbet varsa IV Levetirasetam + Midazolam (VALPROAT ✕!), normotansiyon + normoglisemi + dekstrozlu laktatsız sıvı sağla ve Nöroloji/Metabolizma onayıyla erken IV L-ARJİNİN (0,5 g/kg, 1–2 saatte) başlat; acil Beyin MRG çek!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=acls',
    portalEmergencyLabel: 'ACLS / Tam AV Blok & Pacing Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Spesifik mitokondriyal sendrom (LHON / KSS / MELAS / MERRF / Leigh / POLG) teyit edildi; preop 12-derivasyon EKG (KSS AV blok, LHON WPW!), EKO ve bazal laktat görüldü',
    'Hasta günün İLK VAKASI planlandı; uzun açlık önlendi, Ringer Laktat yasaklandı ve laktatsız dekstrozlu izotonik sıvı (%5 Dekstroz + %0,9 NaCl, KŞ 100–180 mg/dL!) kuruldu',
    'Sürekli Propofol infüzyonu (TIVA), Süksinilkolin, Valproat, Metformin, Linezolid ve Aminoglikozid kesinlikle dışlandı',
    'KSS’de transkütan pacing pedleri indüksiyon öncesi yapıştırıldı; genel anestezide BIS-titre düşük doz volatil + kantitatif TOF (Rokuronyum + Sugammadeks) ve aktif normotermi (36,5–37,0 °C) sağlandı',
    'Seri intraoperatif/postoperatif AKG, laktat ve KŞ takibi + KSS/MELAS/Leigh olgularında post-op HDU/YBÜ yatağı ayarlandı',
  ],
  contextualLinks: [
    {
      label: 'Perioperatif Görme Kaybı (POVL) & Nöro-Oftalmolojik Koruma (ION · CRAO · Venöz · Kortikal Körlük)',
      href: '#arac=comorbidities&sub=perioperative-visual-loss',
      badge: 'Nöro-Oftalmoloji',
    },
    {
      label: '3. Derece (Tam) AV Blok (Kearns-Sayre Progresif AV Blok & Pacing Yönetimi)',
      href: '#arac=comorbidities&sub=third-degree-av-block',
      badge: 'Aritmi',
    },
    {
      label: 'Wolff-Parkinson-White — WPW Sendromu (LHON-Plus Preeksitasyon & AV Bloker Yasağı)',
      href: '#arac=comorbidities&sub=wolff-parkinson-white',
      badge: 'Aritmi',
    },
    {
      label: 'Epilepsi ve Nöbet Bozuklukları (MERRF / MELAS Valproat Yasağı & Levetirasetam)',
      href: '#arac=comorbidities&sub=epilepsy',
      badge: 'Nöroloji',
    },
    {
      label: 'Duchenne Musküler Distrofi — DMD (Miyopati & Süksinilkolin Yasağı Karşılaştırması)',
      href: '#arac=comorbidities&sub=duchenne-muscular-dystrophy',
      badge: 'Öksüz · Miyopati',
    },
    {
      label: 'ACLS / Tam AV Blok & Pacing Acil Protokolü',
      href: '#arac=emergencies&sub=acls',
      badge: 'Acil Kriz',
    },
    {
      label: 'Sugammadeks Protokolü (Miyopatide Kantitatif TOF ≥ 0,95 Tam Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Mitokondriyal Laktik Asidoz & KMP Perfüzyon Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia — Anaesthesia Recommendations for Patients Suffering From Mitochondrial Disorders (Mitochondrial Cytopathy, Myopathy, Encephalomyopathy) & Kearns-Sayre Syndrome (ORPHA:480). German Society of Anaesthesiology and Intensive Care Medicine.',
      type: 'orphan',
      note: 'Uzun Propofol infüzyonu ve Ringer Laktat yasağı, ilk vaka + dekstrozlu sıvı, KSS AV blok/pacing, klasik MH dışı volatil Kompleks I duyarlılığı ve Süksinilkolin yasağı.',
    },
    {
      citation:
        'Parikh S, Goldstein A, Karaa A, et al. Patient Care Standards for Primary Mitochondrial Disease: A Consensus Statement From the Mitochondrial Medicine Society. Genet Med. 2017;19(12):1380–1397.',
      type: 'guideline',
      note: 'Perioperatif açlık/katabolizma önleme, Valproat/Metformin/Aminoglikozid/Linezolid yasakları, LHON (ORPHA:104) ve MELAS akut ataklarda IV L-Arjinin kılavuzu.',
    },
    {
      citation:
        'Niezgoda J, Morgan PG. Anesthetic Considerations in Patients With Mitochondrial Defects. Paediatr Anaesth. 2013;23(9):785–793 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'Leber Optik Atrofi (LHON), Kearns-Sayre (RP + AV blok), MELAS ve Leigh sendromunda Kompleks I anestezik farmakolojisi.',
    },
  ],
};
