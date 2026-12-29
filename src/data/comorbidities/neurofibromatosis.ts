import { ComorbidityDefinition } from '../../types/comorbidities';

export const neurofibromatosis: ComorbidityDefinition = {
  id: 'neurofibromatosis',
  name: 'Nörofibromatozis — NF1 (von Recklinghausen) ve NF2 İlişkili Schwannomatozis (Hava Yolu, Feo, Spinal MRG & TOF)',
  englishName:
    'Neurofibromatosis Type 1 (NF1 — ORPHA:636 / von Recklinghausen Disease) & NF2-Related Schwannomatosis (ORPHA:637) — Airway/Mediastinal Plexiform Neurofibroma, Occult Pheochromocytoma & Moyamoya Vasculopathy, Spinal Tumor/Dural Ectasia Neuraxial Ban, NMB Sensitivity (TOF), NF2 Bulbar/Deafness, Selumetinib & Bevacizumab',
  shortCode: 'Nörofibromatozis (NF1/NF2)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['solunum', 'kardiyovaskuler', 'endokrin_metabolik', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:636',
  aliases: [
    'Nörofibromatozis',
    'Nörofibromatozis Tip 1',
    'Nörofibromatozis Tip 2',
    'NF1',
    'NF2',
    'NF-1',
    'NF-2',
    'von Recklinghausen Hastalığı',
    'Neurofibromatosis',
    'Schwannomatozis',
    'ORPHA:636',
    'ORPHA:637',
    'Pleksiform Nörofibrom',
    'Selumetinib',
  ],
  tags: [
    { label: 'ORPHA:636 (NF1) & ORPHA:637 (NF2) · Hava Yolu / Mediastinal Pleksiform Nörofibrom & Servikal Displazi!', tone: 'rose' },
    { label: 'HT / Gebe NF1’de Gizli Feokromositoma Tara · Güncel Beyin + Spinal MRG Olmadan Nöroaksiyel MUTLAK ✕!', tone: 'amber' },
    { label: 'NMB Duyarlılığı (Kantitatif TOF!) · Miyelopatide Sch ✕ · NF1 Moyamoya Vaskülopati & Büllöz İAH!', tone: 'indigo' },
    { label: 'NF2 Sağırlık / Bulber Aspirasyon · Selumetinib (EKO!) · Bevacizumab (4–6 Hafta Kes!) · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Orphanet ORPHA:636 / ORPHA:637 · OrphanAnesthesia · 2021 NF1/NF2 Consensus · Stoelting’s 8e',
  summary:
    'Nörofibromatozis, genetik ve klinik olarak iki ayrı nörokutanöz tümör sendromunu kapsar: NF1 (von Recklinghausen hastalığı — ORPHA:636; 17q11 nörofibromin; sütlü kahve lekeleri, kutanöz/pleksiform nörofibromlar, optik gliom, distrofik kifoskolyoz, vaskülopati/feokromositoma) ve NF2 ilişkili schwannomatozis (ORPHA:637; 22q12 merlin; bilateral vestibüler schwannomlar, çoklu intrakraniyal/spinal menenjiyomlar ve ependimomlar). (NF2 vestibüler schwannom rezeksiyonu portalın Prosedürler modülündedir.) Non-nöroşirürjik, ortopedik, genel veya obstetrik cerrahiye gelen NF1/NF2 hastasında altı anestezi kuralı hayati önem taşır: (1) Hava yolu & mediasten: NF1’de dil, farenks, larenks, boyun ve mediastendeki pleksiform nörofibromlar + servikal omurga displazisi ani zor entübasyon, kanama ve indüksiyonda trakeal kollaps yapabilir (şüphede BT + nazofaringoskopi + uyanık fiberoptik!); (2) Kardiyovasküler & gizli feokromositoma: NF1’de hipertansiyonun en sık nedeni renal arter stenozu olsa da %1–5 gizli feokromositoma (özellikle erişkin hipertansif/gebe NF1’de!) ölümcül kriz yapar → plazma serbest metanefrin taraması şart; ayrıca NF1 serebral Moyamoya vaskülopatisi ve kırılgan damar yırtılması (spontan hemotoraks!) unutulmaz; (3) Nöroaksiyel kuralı: Güncel Beyin + Tüm Spinal MRG ile KİBAS, spinal nörofibrom/schwannom/ependimom ve dural ektazi/meningosel dışlanmadan SPİNAL / EPİDURAL MUTLAK ✕; (4) Solunum: Distrofik kifoskolyoz (restriktif/kor pulmonale) + NF1 büllöz/kistik İAH (N₂O & yüksek PEEP ✕); (5) NMB güvenliği: Non-depolarizanlara artmış/değişken duyarlılık → kantitatif TOF + Sugammadeks (spinal miyelopatide Süksinilkolin MUTLAK ✕!); (6) NF2 & hedefe yönelik ilaçlar: NF2’de bilateral işitme kaybı (yazılı iletişim!) ve alt kraniyal sinir/aspirasyon riski; Selumetinib (NF1 MEK inhibitörü → LVEF düşüşü, preop EKO!) ve Bevacizumab (NF2 anti-VEGF → yara ayrışması/kanama nedeniyle büyük cerrahiden 4–6 hafta önce kesilir!).',
  redFlagBanner: {
    title: 'NÖROFİBROMATOZİS (NF1 / NF2) 5 MUTLAK ANESTEZİ TUZAĞI — HAVA YOLU / MEDİASTİNAL PLEKSİFORM KİTLE, GİZLİ FEOKROMOSİTOMA, SPİNAL TÜMÖR / DURAL EKTAZİDE NÖROAKSİYEL, NMB DUYARLILIĞI VE BEVACİZUMAB / SELUMETİNİB',
    message:
      '1) HAVA YOLU & MEDİASTEN (NF1): DİL, FARENKS, LARENKS VE MEDİASTEN PLEKSİFORM NÖROFİBROMLARI + SERVİKAL DİSPLAZİ ANİ HAVA YOLU OBSTRÜKSİYONU VE İNDÜKSİYONDA TRAKEAL KOLLAPS YAPAR → DİSFONİ/DİSFAJİ/STRİDORDA BOYUN-TORAKS BT + UYANIK FİBEROPTİK! 2) GİZLİ FEOKROMOSİTOMA (%1–5 NF1): HİPERTANSİF VEYA GEBE HER NF1 HASTASINDA PLAZMA METANEFRİN ZORUNLU (PREEKLAMPSİ İLE KARIŞIR → METOKLOPRAMİD/KETAMİN/EFEDRİN ✕!). 3) NÖROAKSİYEL YASAĞI: GÜNCEL BEYİN + TÜM SPİNAL MRG İLE SPİNAL NÖROFİBROM/SCHWANNOM/EPENDİMOM, DURAL EKTAZİ VE KİBAS DIŞLANMADAN SPİNAL / EPİDURAL MUTLAK ✕! 4) NMB & SOLUNUM: NON-DEPOLARİZANLARA DEĞİŞKEN/UZAMIŞ DUYARLILIK (KANTİTATİF TOF ZORUNLU!), SPİNAL MİYELOPATİDE SÜKSİNİLKOLİN MUTLAK ✕; BÜLLÖZ NF1 İAH’DA N₂O & YÜKSEK PEEP ✕! 5) HEDEF İLAÇLAR: SELUMETİNİB (NF1) → PREOP EKO (KARDİYOMİYOPATİ!); BEVACİZUMAB (NF2) → BÜYÜK CERRAHİDEN EN AZ 4–6 HAFTA ÖNCE KES!',
  },
  cockpitHighlights: [
    {
      label: 'NF1 Hava Yolu & Mediasten',
      value: 'Zor Hava Yolu · Uyanık FOB!',
      detail: 'Oral/laringeal/boyun pleksiform nörofibromu + servikal displazi + mediastinal kitle! Nazal ETT ✕; şüphede BT & uyanık fiberoptik.',
      tone: 'rose',
    },
    {
      label: 'Feokromositoma & Vaskülopati',
      value: 'Metanefrin Tara · Moyamoya!',
      detail: 'HT/gebe NF1’de gizli feokromositoma (α-blokaj!) + renal arter stenozu + sekonder Moyamoya (normokapni!) + kırılgan damarlar!',
      tone: 'amber',
    },
    {
      label: 'Spinal MRG, NMB & Akciğer',
      value: 'MRG’siz Nöroaksiyel ✕ · TOF!',
      detail: 'Spinal tümör/dural ektazi/kifoskolyoz! Non-depolarizanlara artmış duyarlılık (TOF!), miyelopatide Sch ✕; büllöz İAH’da N₂O ✕!',
      tone: 'indigo',
    },
    {
      label: 'NF2 & Hedef Tedaviler',
      value: 'Selumetinib (EKO) · Bevacizumab',
      detail: 'NF2: sağırlık (yazılı iletişim!) + bulber aspirasyon! Selumetinib LVEF düşürür; Bevacizumab cerrahiden 4–6 hafta önce kesilir!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'NF1 (ORPHA:636 — 17q11, Nörofibromin / RAS-MAPK Yolu): En sık fakomatozdur (~1/3000). Pleksiform nörofibromlar yüz, dil, larenks, boyun, mediasten ve retroperitonda aşırı vasküler infiltratif kitleler oluşturur (özellikle MPNST malign dönüşüm ve ağır cerrahi kanama riski!). %10–25 distrofik kifoskolyoz, servikal omurga displazisi, dural ektazi ve lateral torasik meningosel sıktır.',
    'NF1 Vaskülopatisi & Gizli Feokromositoma: Damar duvarı fibromusküler displazisi çocuk/genç erişkinde renovasküler hipertansiyon (renal arter stenozu), aort koarktasyonu, serebral Moyamoya sendromu ve gebelik/cerrahi sırasında spontan arteriyel rüptür (masif hemotoraks/retroperitoneal kanama!) oluşturur. Erişkin NF1’de %1–5 (hipertansiflerde %20–50’ye varan!) gizli feokromositoma görülür.',
    'NF1 Pulmoner Tutulum & NMB Duyarlılığı: Ağır torasik kifoskolyoz restriktif akciğer hastalığı ve pulmoner hipertansiyona yol açar; ayrıca NF1’de sigaradan bağımsız üst lob büllöz/kistik interstisyel akciğer hastalığı gelişir (spontan pnömotoraks!). Birçok olgu serisinde non-depolarizan kas gevşeticilere artmış/uzamış duyarlılık bildirilmiştir.',
    'NF2 İlişkili Schwannomatozis (ORPHA:637 — 22q12, Merlin): Bilateral vestibüler schwannomlar (ilerleyici sağırlık, denge kaybı, fasiyal ve alt kraniyal sinir [IX, X] basısına bağlı sessiz aspirasyon!), çoklu intrakraniyal menenjiyomlar (KİBAS!) ve spinal kanal içi schwannom/ependimomlarla seyreder (NF2’de feokromositoma tipik değildir, ancak spinal tümör ve bulber risk çok yüksektir!).',
  ],
  severityClassification: {
    title: 'NF1 & NF2 Klinik Fenotipleri ve Perioperatif Risk Triyajı',
    rows: [
      {
        stage: 'Fenotip 1 — NF1 Hava Yolu / Boyun / Mediastinal Pleksiform Nörofibrom veya Servikal Displazi',
        criteria:
          'Makroglossi, ses kısıklığı, disfaji, stridor, yatınca dispne, boyun/mediasten kitlesi veya servikal kifoz/instabilite.',
        anestheticImplication:
          'YÜKSEK RİSKLİ ZOR HAVA YOLU / MEDİASTİNAL KİTLE! Preop boyun/toraks BT + KBB nazofaringoskopi şart; spontan solunum korunarak uyanık fiberoptik entübasyon, nötr boyun ve rijit bronkoskopi/ECMO yedeği!',
      },
      {
        stage: 'Fenotip 2 — Hipertansif / Gebe NF1 veya Vaskülopati (Gizli Feokromositoma · Renal Arter · Moyamoya)',
        criteria:
          'Yeni/dirençli HT, çarpıntı/terleme, gebelik veya serebral TİA/Moyamoya öyküsü.',
        anestheticImplication:
          'FEOKROMOSİTOMA DIŞLANMADAN ELEKTİF CERRAHİYİ ERTELE! Plazma metanefrin pozitifse 7–14 gün α-blokaj! Moyamoya varsa kesin normokapni (PaCO₂ 35–40) + bazal MAP %100–110 + preop IV hidrasyon!',
      },
      {
        stage: 'Fenotip 3 — NF1 Ağır Kifoskolyoz / Büllöz İAH veya Spinal Tümör / Dural Ektazi',
        criteria:
          'Cobb > 60° restriktif solunum, kor pulmonale, toraks BT’de büller, spinal nörofibrom veya dural ektazi.',
        anestheticImplication:
          'GÜNCEL SPİNAL MRG OLMADAN NÖROAKSİYEL MUTLAK ✕! Büllöz İAH’da N₂O & yüksek PEEP ✕; miyelopatide Süksinilkolin ✕; non-depolarizanlar kantitatif TOF altında düşük doz titre edilir!',
      },
      {
        stage: 'Fenotip 4 — NF2 İlişkili Schwannomatozis (ORPHA:637 · Bilateral Vestibüler Schwannom / Menenjiyom / Bevacizumab)',
        criteria:
          'İleri işitme kaybı, alt kraniyal sinir disfonksiyonu, çoklu intrakraniyal/spinal tümörler veya Bevacizumab tedavisi.',
        anestheticImplication:
          'Yazılı/görsel iletişim + işitme cihazı/implant (koter kuralı!) yönetimi, bulber aspirasyon önlemi, spinal MRG’siz nöroaksiyel ✕ ve büyük elektif cerrahiden 4–6 hafta önce Bevacizumab kesimi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'NF1 Hava Yolu, Servikal Displazi & Mediastinal Kitle Taraması — Şüphede Uyanık Fiberoptik!',
      content:
        'NF1 hastalarının ~%5’inde dil, farenks, larenks veya boyunda pleksiform nörofibromlar bulunur; en küçük disfoni, disfaji, horlama veya yatınca dispne bile acil KBB nazofaringoskopisi + boyun/toraks BT gerektirir! Mediastinal kitle varsa kas gevşetici/indüksiyonla tam hava yolu kollapsı gelişebilir → spontan solunum korunarak uyanık fiberoptik entübasyon + nötr boyun (servikal displazi!) + nazal ETT yasağı!',
    },
    {
      number: 2,
      title: 'Hipertansif veya Gebe Her NF1’de Gizli Feokromositoma Dışlaması (Plazma Metanefrin!) & Moyamoya Koruması',
      content:
        'NF1’de hipertansiyon sıklıkla renal arter stenozuna bağlı olsa da gizli feokromositoma (%1–5; hipertansif erişkin NF1’de çok daha yüksek!) ameliyat masasında veya doğumda (preeklampsi sanılarak!) ölümcül katekolamin krizine yol açar → her hipertansif/gebe NF1’de plazma serbest metanefrin şarttır! Eşlik eden serebral Moyamoya sendromu varsa kesin normokapni ve hipotansiyon yasağı uygulanır.',
    },
    {
      number: 3,
      title: 'Güncel Beyin + Tüm Spinal MRG Olmadan Nöroaksiyel Anestezi MUTLAK ✕ (NF1 & NF2!)',
      content:
        'NF1’de asemptomatik spinal nörofibromlar, dural ektazi, lateral meningosel ve distrofik kifoskolyoz; NF2’de ise çoklu spinal schwannomlar, menenjiyomlar ve intramedüller ependimomlar sıktır! MRG olmadan yapılan spinal/epidural girişim tümör kanaması/parapleji, KİBAS herniasyonu veya dural ektazide dev BOS kaçağı/başarısız blok yapar → güncel Beyin + Spinal MRG temiz değilse nöroaksiyel MUTLAK ✕!',
    },
    {
      number: 4,
      title: 'Nöromusküler Bloker Duyarlılığı (Kantitatif TOF Zorunlu!) & Spinal Miyelopatide Süksinilkolin MUTLAK ✕!',
      content:
        'NF1 hastalarında non-depolarizan kas gevşeticilere (Rokuronyum, Vekuronyum, Sisatrakuryum) artmış/uzamış duyarlılık görülebildiğinden düşük başlangıç dozlarıyla ve ZORUNLU KANTİTATİF TOF monitörizasyonu altında titre edilir (Sugammadeks ile TOF ≥ 0,95!). Spinal tümör basısı/miyelopati varsa Süksinilkolin hiperkalemik arrest riskiyle MUTLAK ✕!',
    },
    {
      number: 5,
      title: 'Solunum Koruması (Kifoskolyoz + Büllöz NF1 İAH) & Pleksiform Tümör Masif Kanama Hazırlığı!',
      content:
        'Ağır kifoskolyozda SFT/AKG/EKO (kor pulmonale!) değerlendirilir; NF1’de büllöz/kistik akciğer tutulumu varsa N₂O ve yüksek PEEP/recruitment manevraları MUTLAK ✕ (tansiyon pnömotoraks!). Pleksiform nörofibromların (ve MPNST’lerin) eksizyonu vasküler kırılganlık nedeniyle beklenmedik masif kanama yapabilir → geniş damar yolu, kan hazırlığı ve gerekirse IV TXA hazır tutulur!',
    },
    {
      number: 6,
      title: 'NF2 (Sağırlık / Bulber / İmplante Cihaz) & Modern Hedef İlaçlar: Selumetinib (EKO!) ve Bevacizumab (4–6 Hafta Kes!)',
      content:
        'NF2’de bilateral işitme kaybı nedeniyle preop yazılı iletişim kartı/işitme cihazı (koklear/beyin sapı implantı varsa monopolar koter ✕ → bipolar!) ve alt kraniyal sinir paralizisinde aspirasyon koruması sağlanır. NF1’de MEK inhibitörü Selumetinib (Koselugo®) kardiyomiyopati/LVEF düşüşü (preop EKO!) ve CK artışı; NF2’de anti-VEGF Bevacizumab ise yara ayrışması, kanama ve HT yaptığından büyük elektif cerrahiden en az 4–6 hafta önce kesilir!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & Hemodinamik Stabilite (Feo / Moyamoya / Vasküler Kırılganlık)',
      direction: 'avoid_swing',
      target: 'Bazalin ±%15’i (Ani HT Piki ✕ → Damar Rüptürü/Feo! · Hipotansiyon ✕ → Moyamoya/Spinal Kord!)',
      rationale: 'NF1 vaskülopatisinde hem hipertansif arteriyel rüptür/feokromositoma krizi hem hipotansif serebral/spinal iskemi riski mevcuttur.',
    },
    {
      parameter: 'Ventilasyon & Hava Yolu Basıncı (Büllöz NF1 İAH / Kifoskolyoz / KİBAS)',
      direction: 'stable',
      target: 'N₂O ✕ · Düşük-Orta PEEP (0–5 cmH₂O) · Plato < 28 cmH₂O · Kesin PaCO₂ 35–40 mmHg',
      rationale: 'Bül rüptürü/pnömotoraksı önlerken Moyamoya veya intrakraniyal tümör/menenjiyom varsa KİB/perfüzyonu korur.',
    },
    {
      parameter: 'Nöromusküler Derlenme (NMB Artmış Duyarlılık)',
      direction: 'stable',
      target: 'Düşük Başlangıç Dozu + Sürekli Kantitatif TOF → Ekstübasyon Öncesi TOF ≥ 0,95 (Sugammadeks!)',
      rationale: 'NF1’de uzamış NMB bloğu, kifoskolyozlu veya NF2 bulber disfonksiyonlu hastada post-op solunum yetmezliğine yol açar.',
    },
    {
      parameter: 'Kardiyak Fonksiyon (Selumetinib / Kor Pulmonale / Feo)',
      direction: 'stable',
      target: 'Preop EKO ile LVEF & PASP Doğrulama · Sinüs Ritmi · Geniş IV / Kan Hazırlığı',
      rationale: 'Selumetinib kardiyomiyopatisi, kifoskolyoz kor pulmonalesi ve pleksiform nörofibrom masif kanaması öngörülür.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Metoklopramid, Droperidol, Ketamin, Efedrin, Desfluran & α-Blokajsız β-Bloker (Hipertansif / Feo Dışlanmamış NF1’de!)',
        detail: 'Gizli NF1 feokromositomasında ani katekolamin fırtınası ve ölümcül hipertansif kriz / akciğer ödemi oluşturur!',
        alternative: 'Propofol TIVA + Remifentanil + Ondansetron + (feo pozitifse 7–14 gün α-blokaj sonrası) Nikardipin/Esmolol',
      },
      {
        agent: 'Güncel Beyin + Tüm Spinal MRG Olmadan Spinal / Epidural Anestezi (NF1 & NF2)',
        detail: 'Spinal nörofibrom/schwannom/ependimom kanaması, parapleji, KİBAS herniasyonu veya dural ektazide dev BOS kaçağı yapar!',
        alternative: 'Propofol TIVA genel anestezi veya ekstremitede USG periferik sinir bloğu',
      },
      {
        agent: 'Süksinilkolin (Spinal Kord Basısı / Miyelopati / KİBAS / Feokromositoma / Mediastinal Kitlede!)',
        detail: 'Miyelopatide hiperkalemik arrest, feokromositomada katekolamin salınımı ve mediastinal kitlede tam hava yolu kollapsı yapar!',
        alternative: 'Uyanık fiberoptik (hava yolu kitlesinde) veya kantitatif TOF ile titre düşük doz Rokuronyum + Sugammadeks',
      },
      {
        agent: 'N₂O & Yüksek PEEP / Recruitment Manevrası (Büllöz NF1 İAH / KİBAS / NF2 Kraniyotomi Öyküsü)',
        detail: 'Bül rüptürüyle tansiyon pnömotoraksı ve intrakraniyal tümörde KİB artışı yapar!',
        alternative: 'Hava / O₂ karışımı + düşük-orta PEEP ve düşük plato basıncı',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Rokuronyum, Vekuronyum, Sisatrakuryum)',
        detail: 'NF1 hastalarında artmış duyarlılık ve uzamış nöromusküler blok bildirilmiştir!',
        alternative: 'Standart dozun %50–75’iyle başla, kantitatif TOF ile titre et ve Sugammadeks ile tam derlenmeyi (TOF ≥ 0,95) doğrula',
      },
      {
        agent: 'Monopolar Elektrokoter (NF2 Koklear İmplant / İşitsel Beyin Sapı İmplantı — ABI Varlığında!)',
        detail: 'Akım implant elektrodunu ısıtarak kalıcı nöral hasar veya cihaz arızası oluşturabilir!',
        alternative: 'Bipolar koter tercih et (monopolar zorunluysa nöro-otoloji onayı + koter pedi cihazdan en uzak noktaya!)',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA + Remifentanil + Kantitatif TOF ile Titre Rokuronyum / Sugammadeks',
        detail: 'KİB’i korur, katekolamin pikini yumuşatır, büllöz akciğerde N₂O gerektirmez ve hızlı/tam derlenme sağlar.',
      },
      {
        agent: 'Uyanık Fiberoptik Entübasyon (Topikal Lidokain + Deksmedetomidin — Hava Yolu / Mediastinal Kitlede)',
        detail: 'Spontan solunumu koruyarak indüksiyon kaynaklı tam hava yolu obstrüksiyonunu ve servikal kord basısını önler.',
      },
      {
        agent: 'IV Nikardipin / Esmolol (Feo / HT Piki) & IV Traneksamik Asit (Vasküler Pleksiform Tümör Kanamasında)',
        detail: 'Hipertansif krizde ve pleksiform nörofibrom/MPNST eksizyonunun ağır venöz kanamasında hayat kurtarıcı kontrol sunar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Selumetinib (NF1 MEK1/2 İnhibitörü — Koselugo®)',
        action: 'individualize',
        actionLabel: 'PREOP EKO (LVEF!) & CK KONTROLÜ · BÜYÜK CERRAHİDE ONKOLOJİYLE BİREYSELLEŞTİR',
        timing: 'Asemptomatik LVEF düşüşü, retinal toksisite veya kanama riskinde onkolojiyle kısa ara değerlendirilir',
        rationale: 'Perioperatif kardiyomiyopati ve kanama/GI komplikasyonlarını önler.',
      },
      {
        drugClass: 'Bevacizumab (NF2 Anti-VEGF Monoklonal Antikor)',
        action: 'hold',
        actionLabel: 'BÜYÜK ELEKTİF CERRAHİDEN EN AZ 4–6 HAFTA ÖNCE KES (YARA AYRIŞMASI & KANAMA!)',
        timing: 'Cerrahi sonrası yara tam iyileşene dek (en az 4 hafta) yeniden başlanmaz',
        rationale: 'Anti-VEGF blokajı ciddi yara dehisensi, anastomoz kaçağı, kanama, tromboz ve hipertansiyon yapar.',
      },
      {
        drugClass: 'Antihipertansifler / α-Bloker (Renovasküler HT veya NF1 Feokromositoması) & Antiepileptikler',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM (FEODA 7–14 GÜN α-BLOKAJ TAMAMLANMIŞ OLMALI!)',
        timing: 'Zamanında sürdürülür',
        rationale: 'Rebound HT pikini, arteriyel rüptürü ve nöbeti önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Feokromositoma Taraması Yapılmamış Hipertansif / Gebe NF1 veya Hazırlıksız Feokromositoma',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ MUTLAK ERTELE — Önce Plazma Metanefrin & Pozitifse 7–14 Gün α-Blokaj!',
      detail: 'Tanısız NF1 feokromositoması indüksiyonda ve doğumda ölümcül katekolamin krizine yol açar.',
    },
    {
      condition: 'Değerlendirilmemiş Ses Kısıklığı, Disfaji, Stridor, Ortopne (Hava Yolu / Mediastinal Kitle) veya Son 4–6 Haftada Bevacizumab (NF2)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Boyun/Toraks BT + KBB Nazofaringoskopi veya Bevacizumab Arınma Penceresi',
      detail: 'Tanınmamış laringeal/mediastinal pleksiform nörofibrom indüksiyonda "entübe edilemez/ventile edilemez" felaketi; Bevacizumab ise ağır kanama/dehisens yapar.',
    },
    {
      condition: 'Hava Yolu/BT, Feo, Spinal MRG, SFT/EKO & İlaç Planı Tamamlanmış Stabil NF1 / NF2',
      decision: 'proceed',
      decisionLabel: 'ZOR HAVA YOLU HAZIRLIĞI, KANTİTATİF TOF & MRG REHBERLİĞİNDE ANESTEZİYLE DEVAM',
      detail: 'Nörolojik bazal, işitme/iletişim (NF2) ve kan hazırlığı tamamlanarak güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Tip kesinleştirilir (NF1 vs NF2): NF1’de ağız içi/dil/boyun/larenks kitleleri, ses kısıklığı, disfaji, yatınca dispne, HT/çarpıntı (feo!), TİA (Moyamoya!), kifoskolyoz, sırt/bacak nörolojik bulguları ve Selumetinib kullanımı; NF2’de işitme kaybı/implant, bulber aspirasyon, denge, spinal semptomlar ve Bevacizumab tarihi sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Hipertansif veya gebe her NF1’de plazma serbest metanefrin/normetanefrin! Hava yolu/mediasten şüphesinde boyun/toraks BT + KBB nazofaringoskopi; nöroaksiyel planı veya nörolojik bulguda güncel Beyin + Tüm Spinal MRG; kifoskolyoz/büllöz İAH’da SFT/AKG/Toraks BT; Selumetinib/kifoskolyoz/HT’de EKO + 12-derivasyon EKG!',
      ],
      optimizationAndConsults: [
        'Gerekirse Endokrinoloji (feo α-blokaj), KBB/Göğüs Cerrahisi (hava yolu/mediastinal kitle), Nöroşirürji (KİBAS/spinal tümör) ve Onkoloji (Selumetinib/Bevacizumab) ile ortak plan yapılır; NF2’de ameliyat öncesi yazılı iletişim kartı/tercihleri belirlenir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Propofol TIVA + Remifentanil + kantitatif TOF altında düşük başlangıç dozlu Rokuronyum/Sugammadeks (N₂O ✕!) en güvenli yaklaşımdır. Nöroaksiyel anestezi yalnızca güncel MRG ile KİBAS, spinal tümör ve dural ektazi dışlanmışsa ve anatomi uygunsa (USG kılavuzluğunda!) düşünülebilir.',
      ],
      monitoringAndAccess: [
        'Zorunlu kantitatif TOF monitörizasyonu! Mediastinal kitle, pleksiform tümör rezeksiyonu (masif kanama!), feo/vaskülopati veya ağır kifoskolyozda indüksiyon ÖNCESİ İnvaziv Arter Hattı + geniş 2×14–16G IV damar yolları (kan ürünleri + IV TXA hazır!).',
      ],
      airwayManagement: [
        'Zor hava yolu arabası + video laringoskopi + fiberoptik bronkoskop hazır; laringeal/mediastinal kitle veya ağır servikal displazide spontan solunum korunarak UYANIK FİBEROPTİK entübasyon ve tam nötr boyun (nazal ETT ✕!).',
      ],
      inductionAndMaintenance: [
        'HT piki ve hipotansiyon önlenir (Moyamoya/feo/vasküler kırılganlık!). NF2 koklear/beyin sapı implantı varsa bipolar koter kullanılır; NF1’de yaygın kutanöz nörofibromlar nedeniyle EKG elektrotları ve turnike/manşon sağlam cilt bölgelerine yerleştirilir.',
      ],
      ventilationFluidPosition: [
        'Kesin normokapni (PaCO₂ 35–40 — Moyamoya/KİBAS!), büllöz İAH’da düşük PEEP (0–5) ve düşük plato basıncı, kifoskolyoz/osteopenide titiz pozisyon yastıklaması ve nötr servikal destek!',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95 kesin doğrulanır; NF1 hava yolu kitlesi veya NF2 bulber disfonksiyon/aspirasyon riskinde hasta tam uyanık ve hava yolu refleksleri tam dönmeden ekstübe edilmez (NF2’de işitme cihazı derlenmede hemen takılır!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Hava yolu/mediastinal kitle, ağır kifoskolyoz/kor pulmonale, NF2 bulber disfonksiyon, feokromositoma veya büyük pleksiform tümör kanaması geçiren hastalar 24 saat HDU/YBÜ’de izlenir.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (Parasetamol + dikkatli titre kısa etkili opioid + uygun periferik blok/infiltrasyon — kifoskolyoz ve NF2 bulber hastasında solunum depresyonu önlenir!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Post-op açıklanamayan nefes darlığı/hipotansiyonda NF1’de spontan hemotoraks/arteriyel rüptür veya bül pnömotoraksı mutlaka dışlanır; Bevacizumab yara tam iyileşene dek (≥ 4 hafta) ertelenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'nf-pregnancy-and-nf1-vs-nf2',
      title: 'İki Özel Klinik Odak: Gebelikte NF1 / NF2 Riskleri & NF1 vs NF2 Anestezi Özeti',
      badge: 'Obstetrik & NF1/NF2',
      tone: 'indigo',
      items: [
        'Gebelik & Doğumda NF1/NF2: Gebelik hormonlarıyla kutanöz/pleksiform nörofibromlar, hava yolu kitleleri ve NF2 vestibüler schwannomları/menenjiyomları hızla büyüyebilir! NF1 gebelerinde (1) Preeklampsi ile karışan GİZLİ FEOKROMOSİTOMA (plazma metanefrin şart!), (2) Spontan arteriyel rüptür (masif hemotoraks / retroperitoneal kanama!), (3) Pelvik/servikal pleksiform kitle nedeniyle sezaryen gereksinimi ve (4) Güncel spinal MRG olmadan nöroaksiyel YASAĞI temel kurallardır.',
        'NF1 (ORPHA:636) vs NF2 (ORPHA:637) Hızlı Nöbet Ayrımı: NF1’de ana tehlikeler = hava yolu/mediasten pleksiform kitle + gizli feokromositoma + Moyamoya/renovasküler HT + kifoskolyoz/büllöz İAH + NMB duyarlılığı + Selumetinib (EKO!). NF2’de ana tehlikeler = bilateral sağırlık/implant (bipolar koter!) + alt kraniyal sinir/bulber aspirasyon + çoklu intrakraniyal/spinal menenjiyom-schwannom-ependimom + Bevacizumab (4–6 hafta kes!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'NF1/NF2’de Üç Akut İntraoperatif Kriz: Hava Yolu / Mediastinal Kollaps vs Gizli Feo Krizi vs Spontan Arteriyel Rüptür / Hemotoraks',
    subtitle: 'İndüksiyon Çöküşü, SKB > 220 Fırtına veya Ani Hemorajik Şokta İlk 60 Saniye',
    triggers: [
      'Tanınmamış laringeal/mediastinal pleksiform nörofibromda kas gevşetici/supin indüksiyon (trakeobronşiyal kollaps!)',
      'Hipertansif/gebe NF1’de tanısız feokromositoma (pnömoperitonyum, Metoklopramid, Ketamin, Efedrin)',
      'NF1 damar kırılganlığına bağlı spontan hemotoraks / subklavyen-interkostal arter rüptürü veya pleksiform tümör masif kanaması',
    ],
    recognition: [
      'HAVA YOLU / MEDİASTİNAL KOLLAPS: İndüksiyon sonrası ani ventile edilememe, yüksek pik basınç, kaybolan EtCO₂ ve obstrüktif şok!',
      'GİZLİ FEO KRİZİ: Saniyeler içinde SKB > 200–250, taşiaritmi (SVT/VT) ve akut akciğer ödemi!',
      'SPONTAN HEMOTORAKS / VASKÜLER RÜPTÜR: Ani tek taraflı solunum sesi kaybı + hipoksemi + derin hemorajik şok (POCUS’ta plevral sıvı/kan)!',
    ],
    immediateSteps: [
      '1. MEDİASTİNAL / HAVA YOLU KOLLAPSI İSE: Hastayı derhal YAN veya PRON (kurtarıcı pozisyona) çevir, Rokuronyum verildiyse SUGAMMADEKS (16 mg/kg) ile anında spontan solunumu geri getir, rijit bronkoskopi ile stenoz distaline geç ve kurtarıcı ECMO ekibini çağır!',
      '2. GİZLİ FEO KRİZİ İSE: Cerrahiyi durdur, FiO₂ 1,0 ver, IV Nikardipin (5–15 mg/saat) veya Fentolamin + Magnezyum Sülfat başlat (α-blokajsız β-bloker VERME!); stabilize edince elektif cerrahiyi sonlandırıp 7–14 gün α-blokaj planla!',
      '3. SPONTAN HEMOTORAKS / MASİF KANAMA İSE: POCUS ile hemotoraksı/serbest sıvıyı doğrula, Masif Transfüzyon Protokolü (MTP) + IV TXA başlat, acil Göğüs Cerrahisi / Girişimsel Radyoloji (embolizasyon!) aktive et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Acil Hava Yolu Krizi Protokolünü Aç',
  },
  quickChecklist: [
    'NF1 vs NF2 tipi netleştirildi; NF1’de hava yolu/mediastinal pleksiform kitle (BT/KBB) ve servikal displazi tarandı',
    'Hipertansif veya gebe her NF1 hastasında plazma serbest metanefrin ile gizli feokromositoma dışlandı (pozitifse 7–14 gün α-blokaj!)',
    'Güncel Beyin + Tüm Spinal MRG incelendi (spinal tümör, dural ektazi veya KİBAS varsa nöroaksiyel kesinlikle dışlandı!)',
    'Kantitatif TOF monitörizasyonu kuruldu (düşük doz non-depolarizan + Sugammadeks!); spinal miyelopatide Süksinilkolin ve büllöz İAH’da N₂O yasaklandı',
    'NF2’de yazılı iletişim + implant bipolar koter kuralı; Selumetinib’de preop EKO ve Bevacizumab’da ≥ 4–6 hafta cerrahi ara doğrulandı',
  ],
  contextualLinks: [
    {
      label: 'Feokromositoma ve Paraganglioma (NF1 Gizli Feo, 7–14 Gün α-Blokaj & Kriz Yönetimi)',
      href: '#arac=comorbidities&sub=pheochromocytoma',
      badge: 'Endokrin',
    },
    {
      label: 'Mediastinal Kitleler (NF1 Mediastinal Pleksiform Nörofibrom & İndüksiyon Kollapsı)',
      href: '#arac=comorbidities&sub=mediastinal-masses',
      badge: 'Solunum',
    },
    {
      label: 'Kifoskolyoz (NF1 Distrofik Skolyoz, Restriktif Solunum & Kor Pulmonale)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Solunum',
    },
    {
      label: 'Moyamoya Hastalığı ve Sendromu (NF1 Sekonder Serebral Vaskülopati & Normokapni)',
      href: '#arac=comorbidities&sub=moyamoya-disease',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Von Hippel-Lindau Hastalığı — VHL (Diğer Kalıtsal Feo + Spinal Tümör Sendromu)',
      href: '#arac=comorbidities&sub=von-hippel-lindau',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Tüberoz Skleroz Kompleksi — TSC (Diğer Öksüz Nörokutanöz Sendrom — ORPHA:805)',
      href: '#arac=comorbidities&sub=tuberous-sclerosis',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Sturge-Weber Sendromu — SWS (ORPHA:3205 · Hava Yolu Anjiyomu, Glokom & Fakomatoz)',
      href: '#arac=comorbidities&sub=sturge-weber-syndrome',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Acil Hava Yolu Krizi Protokolü (Laringeal / Mediastinal Nörofibrom)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Feokromositoma Krizi (10 Aşamalı Acil Protokol)',
      href: '#arac=emergencies&sub=pheochromocytoma-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Sugammadeks Protokolü (NF1 NMB Artmış Duyarlılıkta TOF ≥ 0,95 & Kurtarma)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Deksmedetomidin Protokolü (Uyanık Fiberoptik Entübasyon Sedasyonu)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Nikardipin Protokolü (Gizli NF1 Feokromositoma & Renovasküler HT Kontrolü)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Orphanet Rare Disease Database — Neurofibromatosis Type 1 (ORPHA:636) & Full NF2-Related Schwannomatosis (ORPHA:637); OrphanAnesthesia Guideline: Neurofibromatosis Type 1.',
      type: 'orphan',
      note: 'ORPHA:636 / ORPHA:637 anestezi kuralları: hava yolu/mediastinal pleksiform tümör, feokromositoma, spinal MRG şartı ve NMB duyarlılığı.',
    },
    {
      citation:
        'Hirsch NP, Murphy A, Radcliffe JJ. Neurofibromatosis: Clinical Presentations and Anaesthetic Implications. Br J Anaesth. 2001;86(4):555–564 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'NF1 ve NF2’de kapsamlı multisistem preoperatif değerlendirme, kas gevşetici duyarlılığı, obstetrik riskler ve nöroaksiyel güvenlik.',
    },
    {
      citation:
        'Legius E, Messiaen L, Wolkenstein P, et al. Revised Diagnostic Criteria for Neurofibromatosis Type 1 and Legius Syndrome (2021) & Plotkin SR, et al. Updated Diagnostic Criteria for NF2-Related Schwannomatosis (2022). Genet Med. 2021–2022.',
      type: 'guideline',
      note: 'Güncel NF1/NF2 sınıflaması, Selumetinib (MEK1/2 inhibitörü) kardiyak takibi ve NF2’de Bevacizumab perioperatif yönetimi.',
    },
  ],
};
