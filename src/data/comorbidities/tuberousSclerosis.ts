import { ComorbidityDefinition } from '../../types/comorbidities';

export const tuberousSclerosis: ComorbidityDefinition = {
  id: 'tuberous-sclerosis',
  name: 'Tüberoz Skleroz Kompleksi — TSC / Bourneville Sendromu (SEGA, Rabdomiyom/WPW, AML Wunderlich, LAM & mTOR)',
  englishName:
    'Tuberous Sclerosis Complex (TSC — ORPHA:805 / Bourneville Syndrome) — Refractory Epilepsy, SEGA/Hydrocephalus, Cardiac Rhabdomyoma/WPW, Airway Angiofibromas, Renal AML (Wunderlich Hemorrhage) & PKD1 CKD, Pulmonary TSC-LAM (N₂O Ban), Ketogenic Diet, VNS & Everolimus/Sirolimus mTOR Rules',
  shortCode: 'Tüberoz Skleroz (TSC)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler', 'solunum', 'renal_elektrolit', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:805',
  aliases: [
    'Tüberoz Skleroz',
    'Tüberoz Skleroz Kompleksi',
    'Tuberous Sclerosis',
    'Tuberous Sclerosis Complex',
    'TSC',
    'Bourneville Sendromu',
    'ORPHA:805',
    'TSC1',
    'TSC2',
    'SEGA',
    'Kardiyak Rabdomiyom',
    'Renal Anjiyomiyolipom',
    'TSC-LAM',
  ],
  tags: [
    { label: 'ORPHA:805 · 6 Organ Taraması: SEGA/KİBAS · Rabdomiyom/WPW · Hava Yolu Fibrom · AML · TSC-LAM · KBH!', tone: 'rose' },
    { label: 'TSC-LAM’da N₂O & Yüksek PEEP ✕ · AML > 4 cm’de HT Piki & Pron Bası ✕ (Wunderlich Kanaması!)', tone: 'amber' },
    { label: 'mTOR (Everolimus/Sirolimus) Yara İyileşmesi · Ketojenik Diyet (Dekstroz ✕!) · VNS & AED TOF Direnci!', tone: 'indigo' },
    { label: 'Preop EKG + EKO + MRG + GFR + Toraks BT · Nazik Video Laringoskopi · OrphanAnesthesia 2022 & Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    '2021 International TSC Consensus · OrphanAnesthesia 2022 (ORPHA:805) · Stoelting’s 8e',
  summary:
    'Tüberoz Skleroz Kompleksi (TSC — ORPHA:805; Bourneville sendromu), TSC1 (hamartin) veya TSC2 (tüberin) gen mutasyonlarıyla mTOR yolağının aşırı aktifleştiği ve 6 kritik organda hamartomlar oluşturan otozomal dominant bir nörokutanöz sendromdur. Perioperatif mortalite ve morbiditeyi önleyen altı organ-bazlı anestezi kuralı vardır: (1) Beyin (%85–90 dirençli epilepsi + %5–15 SEGA): Foramen Monro’daki Subependimal Dev Hücreli Astrositom (SEGA) sessiz obstrüktif hidrosefali/KİBAS yapabilir — güncel Beyin MRG ile SEGA/KİBAS dışlanmadan NÖROAKSİYEL ANESTEZİ MUTLAK ✕; antiepileptikler kesilmez (TOF!), ketojenik diyetteki çocukta IV Dekstroz yasaktır ve VNS (Vagal Sinir Stimülatörü) varsa bipolar koter kullanılır; (2) Kalp (%50–70 bebekte kardiyak rabdomiyom + WPW/SVT/VT/AV blok): Preop 12-derivasyon EKG + EKO zorunludur (çıkış yolu obstrüksiyonunda preload koru, taşikardiden kaçın; WPW’de AV nod blokerleri ✕!); (3) Hava yolu: Oral, gingival, faringeal ve laringeal anjiyofibromlar kolay kanar → nazik video laringoskopi ve nazal entübasyon ✕; (4) Böbrek (%70–80 AML + TSC2/PKD1 polikistik KBH): Çapı > 4 cm AML’de entübasyon/ekstübasyon HT piki ve pron karın basısı ani ölümcül retroperitoneal kanama (Wunderlich sendromu!) yapar; (5) Akciğer (erişkin kadınlarda %30–80 TSC-LAM): Kist rüptürü/tansiyon pnömotoraks nedeniyle N₂O, yüksek PEEP ve recruitment manevrası MUTLAK ✕; (6) Farmakoloji: mTOR inhibitörleri (Everolimus/Sirolimus) yara ayrışması ve anastomoz kaçağı riskini artırır — büyük elektif cerrahilerde ekip kararıyla 5–14 gün önce ara verilir (TAND/otizmde sakin preop anksiyoliz!).',
  redFlagBanner: {
    title: 'TÜBEROZ SKLEROZ (TSC — ORPHA:805) 5 MUTLAK ANESTEZİ TUZAĞI — SEGA / KİBAS, KARDİYAK RABDOMİYOM / WPW, AML WUNDERLİCH KANAMASI, TSC-LAM (N₂O ✕!) VE KETOJENİK DİYET / mTOR',
    message:
      '1) SEGA & KİBAS: BEYİN MRG İLE OBSTRÜKTİF HİDROSEFALİ / SEGA DIŞLANMADAN NÖROAKSİYEL ANESTEZİ MUTLAK ✕; ANTİEPİLEPTİKLER KESİLMEZ (TOF!) VE EPİLEPTOJENİK AJANLARDAN KAÇIN! 2) KALP (EKG + EKO ZORUNLU!): BEBEK/ÇOCUKTA KARDİYAK RABDOMİYOM (LVOTO/RVOTO → PRELOAD KORU, TAŞİKARDİ ✕!) VE HER YAŞTA WPW / SVT / AV BLOK! 3) BÖBREK AML (> 4 cm): ANİ HİPERTANSİF PİK, ÖKSÜRÜK VE PRON KARIN BASISI ÖLÜMCÜL RETROPERİTONEAL KANAMA (WUNDERLİCH SENDROMU!) YAPAR → HT PİKİNİ SIFIRLA, NSAİİ ✕! 4) AKCİĞER TSC-LAM (ÖZELLİKLE ERİŞKİN KADINLAR): TANSİYON PNÖMOTORAKS RİSKİYLE N₂O, YÜKSEK PEEP VE RECRUITMENT MANEVRASI MUTLAK ✕! 5) HAVA YOLU, KETOJENİK DİYET & mTOR: ORAL/LARİNGEAL ANJİYOFİBROMDA NAZAL ETT ✕; KETOJENİK DİYETTE DEKSTROZLU SIVI/ŞURUP ✕; BÜYÜK CERRAHİDE EVEROLİMUS/SİROLİMUS (YARA AYRIŞMASI!) EKİPLE KESİLİR!',
  },
  cockpitHighlights: [
    {
      label: 'Beyin: SEGA, Epilepsi & VNS',
      value: 'KİBAS’ta Nöroaksiyel ✕ · AED!',
      detail: 'Foramen Monro SEGA/hidrosefali tara! Enzim indükleyici AED’de TOF şart; ketojenik diyette %0,9 NaCl (Dekstroz ✕!); VNS’de bipolar koter!',
      tone: 'rose',
    },
    {
      label: 'Kalp & Hava Yolu Hamartomu',
      value: 'EKG + EKO · Nazal ETT ✕',
      detail: 'Rabdomiyom (LVOTO/RVOTO) + WPW/SVT tara! Gingival/faringeal/laringeal anjiyofibrom kanar → nazik video laringoskopi!',
      tone: 'amber',
    },
    {
      label: 'Böbrek AML & TSC-LAM',
      value: 'HT Piki ✕ · N₂O & Yüksek PEEP ✕',
      detail: 'AML > 4 cm: Wunderlich retroperitoneal şok (pron bası & NSAİİ ✕!) + PKD1 KBH! Erişkin kadın TSC-LAM’da düşük PEEP + N₂O ✕!',
      tone: 'indigo',
    },
    {
      label: 'mTOR & TAND (Kooperasyon)',
      value: 'Everolimus 5–14 Gün · Anksiyoliz',
      detail: 'Büyük cerrahide yara ayrışması/anastomoz kaçağı nedeniyle mTOR’a ekip kararıyla ara! Otizm/TAND’da travmasız preop anksiyoliz!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'TSC1 (9q34 · Hamartin) / TSC2 (16p13 · Tüberin) & mTOR Aşırı Aktivasyonu: Normalde hücre büyümesini frenleyen TSC1/TSC2 kompleksi işlevini yitirince mTORC1 yolu sürekli açık kalır ve beyin, kalp, böbrek, akciğer, deri ve ağız içi/larenkste çoklu benign ancak hayati komplikasyonlu hamartomlar gelişir (TSC2 mutasyonları genelde daha ağır seyreder ve komşu PKD1 delesyonuyla çocukluk çağı polikistik böbrek yetmezliği yapabilir!).',
    'Yaşa Göre Değişen Organ Tutulumu: Yenidoğan/bebeklikte kardiyak rabdomiyomlar (LVOTO/RVOTO, WPW/SVT) ve infantil spazmlar (Vigabatrin!) ön plandadır; çocukluk/ergenlikte kortikal tüber epilepsisi, TAND (otizm/bilişsel gecikme), SEGA (obstrüktif hidrosefali!) ve oral anjiyofibromlar belirginleşir; erişkinlikte ise renal AML kanamaları (Wunderlich!), KBH/hipertansiyon ve kadınlarda kistik akciğer hastalığı (TSC-LAM → pnömotoraks/şilotoraks!) başlıca mortalite nedenleridir.',
    'Ketojenik Diyet & Vagal Sinir Stimülatörü (VNS) Fizyolojisi: İlaç dirençli TSC epilepsisinde kullanılan ketojenik diyet kronik hafif metabolik asidoz ve düşük glikojen deposu oluşturur — tek bir Dekstrozlu IV infüzyon veya şekerli şurup ketozisi bozarak status epileptikusu tetikler! VNS cihazı ise inspiryum sırasında aralıklı sol vokal kord adduksiyonu (laringospazm/hava yolu direnci artışı!) ve nadiren bradikardi yapabilir.',
    'mTOR İnhibitörlerinin (Everolimus / Sirolimus) Cerrahi Etkisi: mTOR blokajı SEGA, AML, dirençli nöbet ve LAM’ı küçültür; ancak anjiyogenezi ve fibroblast proliferasyonunu baskılayarak büyük cerrahilerde yara ayrışması (dehisens), bağırsak/bronş anastomoz kaçağı, lenfosel, mukozit, trombositopeni ve fırsatçı enfeksiyon riskini belirgin artırır.',
  ],
  severityClassification: {
    title: 'Tüberoz Skleroz Kompleksi — Yaşa ve Baskın Organ Tutulumuna Göre Preoperatif Triyaj',
    rows: [
      {
        stage: 'Fenotip 1 — İnfant / Pediatrik Kardiyak & Epileptik Baskın TSC (Rabdomiyom · İnfantil Spazm · Ketojenik Diyet)',
        criteria:
          'Aktif kardiyak rabdomiyom (LVOTO/RVOTO veya WPW/aritmi), Vigabatrin/çoklu AED, ketojenik diyet veya TAND/otizm.',
        anestheticImplication:
          'Preop EKO + EKG zorunlu! LVOTO’da preload koru + taşikardiden kaçın; WPW’de AV nod blokerleri ✕! Ketojenik diyette Dekstroz ✕ (%0,9 NaCl + AKG/keton takibi!); TAND’da şurupsuz sakin preop anksiyoliz!',
      },
      {
        stage: 'Fenotip 2 — Nöroşirürjik / SEGA, KİBAS veya VNS Eşlikli TSC',
        criteria:
          'Foramen Monro SEGA, ventrikülomegali/hidrosefali, VP şant, dirençli nöbetler veya implante VNS.',
        anestheticImplication:
          'KİBAS/SEGA varsa NÖROAKSİYEL MUTLAK ✕! Propofol TIVA + normokapni + AED devam (TOF!); VNS varsa bipolar koter, koter pedi uzak yerleştirme ve vokal kord adduksiyonu/bradikardi farkındalığı!',
      },
      {
        stage: 'Fenotip 3 — Erişkin Renal AML (> 4 cm) / TSC2-PKD1 KBH & Hipertansiyon Baskın TSC',
        criteria:
          'Büyük/çoklu renal anjiyomiyolipomlar (> 4 cm veya > 5 mm mikroanevrizma), dirençli HT veya GFR < 45–60 mL/dk.',
        anestheticImplication:
          'Büyük elektif cerrahi öncesi > 4 cm AML için üroloji/girişimsel radyoloji (embolizasyon/mTOR) değerlendir! İntraop HT piki ✕ (Wunderlich!), pron karın basısı ✕, NSAİİ ✕, nefrotoksik ajan ✕ ve renal doz ayarı!',
      },
      {
        stage: 'Fenotip 4 — Erişkin Kadın Pulmoner TSC-LAM Eşlikli TSC',
        criteria:
          'Toraks BT’de diffüz ince duvarlı kistler, geçirilmiş pnömotoraks/şilotoraks, efor dispnesi veya Sirolimus/Everolimus kullanımı.',
        anestheticImplication:
          'N₂O MUTLAK ✕, yüksek PEEP / recruitment ✕, plevral riskli bloklar ✕, östrojen ✕! Düşük Vt/düşük pik basınç, oto-PEEP koruması ve büyük cerrahide mTOR kesim planı (LAM kartıyla birlikte yönetilir!).',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '6 Organlı Zorunlu Preoperatif Tarama — EKG, EKO, Beyin MRG (SEGA), Böbrek USG/GFR & Toraks BT (LAM)!',
      content:
        'TSC asla tek bir organ hastalığı değildir: ameliyat öncesi mutlaka (1) 12-derivasyon EKG + EKO (rabdomiyom/WPW), (2) güncel Beyin MRG (SEGA/hidrosefali — KİBAS varsa nöroaksiyel ✕!), (3) böbrek USG/MR + kreatinin/GFR (AML > 4 cm & PKD1 KBH!), (4) erişkin kadınlarda Toraks BT/SFT (TSC-LAM!), (5) ağız içi/larenks fibrom muayenesi ve (6) tam AED/ketojenik diyet/VNS/mTOR listesi gözden geçirilir!',
    },
    {
      number: 2,
      title: 'Kardiyak Rabdomiyom (LVOTO/RVOTO) & WPW / Aritmi Güvenliği',
      content:
        'Bebek ve çocuklardaki intrakardiyak rabdomiyomlar çıkış yolu darlığı, miyokardiyal disfonksiyon ve aksesuar yollarla WPW/SVT/VT veya AV blok oluşturabilir (erişkinde tümör küçülse de aritmi odağı kalabilir!) → obstrüksiyonda övolemi + sinüs ritmi korunur, taşikardi ve ani vazodilatasyondan kaçınılır; preeksitasyonlu AF/WPW’de AV nod blokerleri (Adenozin, Verapamil, Diltiazem, Digoksin, Amiodaron) kullanılmaz!',
    },
    {
      number: 3,
      title: 'Hava Yolu Anjiyofibromları: Nazik Video Laringoskopi · Nazal Entübasyon MUTLAK ✕!',
      content:
        'Yüz, dudak, dil, diş eti (Fenitoin hiperplazisiyle birlikte!), farinks ve larenkste vasküler anjiyofibromlar/nodüller ciddi kanama ve hava yolu tıkanıklığı yapabilir → atravmatik oral video laringoskopi, daha küçük çaplı ETT hazırlığı ve nazal entübasyon/nazogastrik sonda yasağı uygulanır!',
    },
    {
      number: 4,
      title: 'Renal AML (> 4 cm) Wunderlich Kanaması Yasağı: HT Pikini Sıfırla · Pron Karın Basısı ✕ · NSAİİ ✕!',
      content:
        'TSC hastalarının %70–80’inde bulunan renal anjiyomiyolipomlar (> 4 cm veya anevrizmalı) ani hipertansif pikte, öksürükte veya pron pozisyonda doğrudan karın basısında yırtılarak ani retroperitoneal hemorajik şok (Wunderlich sendromu) oluşturur! Laringoskopi/ekstübasyon HT piki sıfırlanır, pron pozisyonda karın tamamen boşta bırakılır ve KBH/kanama riskiyle NSAİİ verilmez!',
    },
    {
      number: 5,
      title: 'TSC-LAM (Erişkin Kadınlar): N₂O MUTLAK ✕ · Yüksek PEEP & Recruitment ✕ · Oto-PEEP Koruması!',
      content:
        'Erişkin kadın TSC hastalarının %30–80’inde asemptomatik dahi olsa kistik akciğer tutulumu (TSC-LAM) bulunur → N₂O (kistleri şişirip patlatır!) ve yüksek PEEP / recruitment manevraları MUTLAK ✕! Düşük-orta Vt (6–7 mL/kg), düşük plato basıncı, uzun ekspiryum (oto-PEEP önleme) ve ani pik basınç artışı + şokta derhal tansiyon pnömotoraks (iki taraflı olabilir!) dışlaması şarttır.',
    },
    {
      number: 6,
      title: 'Epilepsi (AED / TOF), Ketojenik Diyet (Dekstroz ✕!), VNS & mTOR İnhibitörü (Everolimus/Sirolimus) Kuralları',
      content:
        'Antiepileptikler ameliyat sabahı kesilmez (enzim indükleyicilerde kas gevşetici direnci → TOF şart!; Vigabatrin alanlarda görme alanı kısıtlılığı nedeniyle sakin yaklaşım!). Ketojenik diyette tüm IV Dekstroz ve şekerli şuruplar yasaktır (%0,9 NaCl + saatlik glukoz/HCO₃⁻; uzun Propofol infüzyonunda PRIS/asidoz riskine dikkat!). VNS’de bipolar koter tercih edilir. Büyük elektif cerrahide Everolimus (5–7 gün) / Sirolimus (7–14 gün) yara ayrışması riskiyle ekip kararıyla kesilir!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı — AML Kanaması vs LVOTO Dengesi',
      direction: 'avoid_swing',
      target: 'Bazalin ±%15’i (HT Piki ✕ → AML Wunderlich! · Hipotansiyon ✕ → LVOTO/SEGA CPP!)',
      rationale: 'Ani SKB sıçraması > 4 cm renal AML’yi yırtar; derin hipotansiyon ise rabdomiyom LVOTO’sunda ve KİBAS/SEGA’da kollaps yapar.',
    },
    {
      parameter: 'Ventilasyon & Hava Yolu Basıncı (TSC-LAM Koruması)',
      direction: 'down',
      target: 'N₂O ✕ · Düşük PEEP (0–5 cmH₂O) · Plato Basıncı < 25–28 cmH₂O · PaCO₂ 35–40 mmHg',
      rationale: 'TSC-LAM kist rüptürü / tansiyon pnömotoraksını ve SEGA varsa KİB artışını eş zamanlı önler.',
    },
    {
      parameter: 'Metabolik Denge (Ketojenik Diyet & PKD1 KBH)',
      direction: 'stable',
      target: 'Ketojenik Diyette Glukoz-Free %0,9 NaCl · pH > 7,30 / HCO₃⁻ Takibi · K⁺ & GFR Koruması',
      rationale: 'Dekstroz ketozisi bozup status epileptikusu tetikler; ketojenik diyet + uzamış açlık şiddetli metabolik asidoza eğilim yaratır.',
    },
    {
      parameter: 'Nöromusküler & Ritim Monitörizasyonu',
      direction: 'stable',
      target: '5-Derivasyon EKG (WPW/SVT!) · Kantitatif TOF ≥ 0,95 (AED Direnci!)',
      rationale: 'Kardiyak rabdomiyom/WPW aritmilerini anında yakalar; Karbamazepin/Fenitoin kaynaklı NMB direncini güvenle titre ettirir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'N₂O (TSC-LAM Kist Rüptürü & SEGA/KİBAS!) & Yüksek PEEP / Recruitment Manevraları',
        detail: 'N₂O akciğer kistlerine hızla difüze olarak ani tek veya çift taraflı tansiyon pnömotoraksı oluşturur ve KİB’i yükseltir!',
        alternative: 'Hava / O₂ karışımı + Propofol TIVA veya düşük-orta MAC Sevofluran (düşük PEEP)',
      },
      {
        agent: 'Dekstrozlu IV Sıvılar & Şekerli Oral Şuruplar (Ketojenik Diyetteki TSC Hastasında!)',
        detail: 'Tek bir glukoz yüklemesi terapötik ketozisi bozarak saatler içinde dirençli status epileptikusu tetikler!',
        alternative: 'Şekersiz %0,9 NaCl veya dengeli glukoz-free kristalloid + şekersiz IV/IN premedikasyon',
      },
      {
        agent: 'NSAİİ’ler, Nefrotoksik Ajanlar (Aminoglikozid/Kontrast) & Gereksiz Antikoagülanlar (AML / KBH’de)',
        detail: 'Büyük renal AML’lerde Wunderlich retroperitoneal kanama riskini ve TSC2/PKD1 KBH’de akut böbrek hasarını artırır!',
        alternative: 'Parasetamol + renal güvenli opioid (Fentanil/Remifentanil) + uygun rejyonal/infiltrasyon',
      },
      {
        agent: 'Epileptojenik Ajanlar (Meperidin/Tramadol, Yüksek Ketamin, Hiperventilasyon + Yüksek Sevofluran) & SEGA/KİBAS’ta Nöroaksiyel',
        detail: 'Nöbet eşiğini düşürür; obstrüktif hidrosefalili SEGA’da dural ponksiyon herniasyon yapar!',
        alternative: 'Propofol TIVA (güçlü antikonvülzan!) veya normokapnik ≤ 1 MAC Sevofluran + Remifentanil',
      },
    ],
    caution: [
      {
        agent: 'Uzun Süreli Propofol İnfüzyonu (Ketojenik Diyetteki Çocuklarda!)',
        detail: 'Ketojenik diyet yüksek yağ asidi metabolizması nedeniyle uzun Propofol infüzyonunda metabolik asidoz ve PRIS riskini artırabilir!',
        alternative: 'Kısa prosedürlerde Propofol güvenli; uzun ketojenik olgularda normokapnik Sevofluran + Remifentanil + seri AKG/laktat/keton!',
      },
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Karbamazepin / Fenitoin / Fenobarbital Alanlarda)',
        detail: 'CYP450 indüksiyonu ve reseptör up-regülasyonu nedeniyle etki süresi kısalır ve doz gereksinimi artar!',
        alternative: 'Kantitatif TOF altında titre Rokuronyum (GFR < 30’da Sisatrakuryum tercih veya Sugammadeks renal klirens dikkati!)',
      },
      {
        agent: 'WPW Preeksitasyonu Eşlik Eden Hastada Anti-Aritmikler',
        detail: 'Preeksitasyonlu AF’de AV nod blokerleri (Adenozin, Verapamil, Diltiazem, Digoksin, Amiodaron) aksesuar yol iletimini hızlandırıp VF yapar!',
        alternative: 'WPW + AF’de IV Prokainamid/İbutilid veya stabil değilse senkronize kardiyoversiyon!',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA (Ketojenik Diyet Yoksa) + Remifentanil + IV Lidokain',
        detail: 'Hem güçlü antikonvülzan koruma hem SEGA/KİB kontrolü hem de AML’yi koruyan pürüzsüz HT-piksiz hemodinami sağlar.',
      },
      {
        agent: 'Şekersiz Preoperatif Anksiyoliz (Oral/İntranazal Midazolam veya Deksmedetomidin — TAND/Otizm!)',
        detail: 'Bilişsel gecikme/otizm kaynaklı indüksiyon ajitasyonunu, HT pikini (AML!) ve nöbet tetiklenmesini önler.',
      },
      {
        agent: 'Fentanil / Remifentanil + Parasetamol + USG Periferik Sinir Bloğu (Plevral Risk Olmayan!)',
        detail: 'Böbrek yetmezliğinde (PKD1) aktif metabolit biriktirmez ve LAM’da pnömotoraks riski oluşturmaz.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Antiepileptikler (Vigabatrin, Levetirasetam, Karbamazepin, Valproat, Lakozamid, Topiramat)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM (ORAL ALAMAZSA IV EŞDEĞERİ!)',
        timing: 'Kesintisiz verilir (Topiramat karbonik anhidraz inhibisyonuyla metabolik asidoz yapabilir → AKG!)',
        rationale: 'Perioperatif nöbet/status epileptikus riski TSC’de çok yüksektir.',
      },
      {
        drugClass: 'mTOR İnhibitörleri (Everolimus · Sirolimus — SEGA, AML, Dirençli Epilepsi veya TSC-LAM İçin)',
        action: 'individualize',
        actionLabel: 'BÜYÜK CERRAHİDE 5–14 GÜN ÖNCE EKİPLE KES · MİNÖR GİRİŞİMDE DEVAM!',
        timing: 'Everolimus ~5–7 gün, Sirolimus ~7–14 gün önce kesilir; yara iyileşmesi sağlanınca (~2–4 hafta) nöroloji/göğüs/üroloji onayıyla yeniden başlanır',
        rationale: 'Yara ayrışması, anastomoz kaçağı ve lenfoseli önler; ancak dirençli epilepsi/SEGA reboundu açısından nöroloji ortak kararı şarttır.',
      },
      {
        drugClass: 'Antihipertansifler (Renal AML / PKD1 Kaynaklı Hipertansiyon)',
        action: 'continue',
        actionLabel: 'DEVAM (REBOUND HT PİKİ = AML WUNDERLİCH KANAMASI ✕!)',
        timing: 'Sabah devam (yalnızca ACEi/ARB hipovolemik büyük cerrahide bireyselleştirilir)',
        rationale: 'Ani SKB yükselmesi büyük renal AML’lerde rüptür tetikler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Değerlendirilmemiş Semptomatik SEGA (Baş Ağrısı, Kusma, Papilödem — Hidrosefali), Kontrolsüz Status Epileptikus veya Semptomatik LVOTO Rabdomiyom',
      decision: 'defer',
      decisionLabel: 'ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİYİ MUTLAK ERTELE — Önce Nöroşirürji / Kardiyoloji Stabilizasyonu',
      detail: 'Tedavisiz obstrüktif hidrosefali veya ağır kardiyak obstrüksiyonla elektif anestezi yüksek arrest/herniasyon riski taşır.',
    },
    {
      condition: 'Yakın Görüntülemesi Olmayan > 4 cm Renal AML veya Değerlendirilmemiş Erişkin Kadın TSC-LAM (Dispne / PTX Öyküsü)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Üroloji/Girişimsel Radyoloji (AML) & Göğüs Hastalıkları / Toraks BT (LAM)',
      detail: 'Profilaktik AML embolizasyonu/mTOR tedavisi ve LAM risk haritalaması ölümcül intraop kanama ve pnömotoraksı önler.',
    },
    {
      condition: '6 Organı Taranmış Stabil TSC (EKG/EKO, MRG, GFR/AML, LAM Net; mTOR & AED Planlı)',
      decision: 'proceed',
      decisionLabel: 'N₂O YASAĞI, HT PİKİ SIFIRLAMA, NAZİK VİDEO LARİNGOSKOPİ & AED DEVAMIYLA DEVAM',
      detail: 'TAND uyumlu sakin anksiyoliz ve organ-bazlı güvenlik kontrol listesiyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        '6 organ sisteminin tamamı sorgulanır: epilepsi sıklığı/AED/ketojenik diyet/VNS/TAND; kardiyak rabdomiyom/WPW/çarpıntı; oral-faringeal anjiyofibrom ve diş eti hiperplazisi; renal AML boyutu/hematüri/KBH; erişkin kadınlarda dispne/pnömotoraks/şilotoraks (TSC-LAM) ve Everolimus/Sirolimus kullanımı.',
      ],
      diagnosticsAndLabs: [
        '12-derivasyon EKG (WPW/delta dalgası/PR/QT!), güncel EKO (rabdomiyom/LVOTO!), güncel Beyin MRG (SEGA/hidrosefali!), böbrek USG/MR + kreatinin/GFR/elektrolitler, tam kan (mTOR sitopenisi/anemi!), karaciğer enzimleri, ketojenik diyette/Topiramatta AKG/HCO₃⁻ ve erişkin kadınlarda Toraks BT!',
      ],
      optimizationAndConsults: [
        'Büyük elektif cerrahide Everolimus/Sirolimus kesme-başlama takvimi Nöroloji + Göğüs/Üroloji + Cerrah ile kararlaştırılır; VNS varsa nöroloji/cihaz mıknatısı hazır edilir; TAND/otizm hastasında travmasız preop hazırlık (ebeveyn eşliği + şekersiz anksiyoliz!) planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Propofol TIVA + Remifentanil (ketojenik diyette uzun olgularda normokapnik Sevofluran + Remifentanil!) ve Rokuronyum/Sisatrakuryum (N₂O MUTLAK ✕!). Nöroaksiyel blok yalnızca Beyin MRG ile SEGA/KİBAS dışlanmışsa ve trombositler normalse (mTOR!) düşünülebilir; plevral riskli bloklar LAM’da ✕!',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG (WPW/aritmi!), kantitatif TOF (AED direnci!), büyük AML/LVOTO/LAM olgularında indüksiyon öncesi İnvaziv Arter Hattı (HT piki ve Wunderlich/PTX şokunu anında yakalamak için!), ısı probu ve ketojenik diyette saatlik glukoz/AKG!',
      ],
      airwayManagement: [
        'Oral/faringeal/laringeal anjiyofibrom kanama riskiyle nazik, atravmatik oral video laringoskopi (nazal entübasyon MUTLAK ✕!), küçük çaplı ETT ve aspiratör hazır; VNS hastasında aralıklı vokal kord adduksiyonu unutulmaz.',
      ],
      inductionAndMaintenance: [
        'Laringoskopi HT piki (AML kanaması!) ve hipotansiyon (LVOTO/SEGA!) sıfırlanır; VNS varsa yalnızca bipolar koter (veya koter pedi cihazdan uzak!) kullanılır; güçlü ikili PONV profilaksisi uygulanır.',
      ],
      ventilationFluidPosition: [
        'N₂O ✕, düşük PEEP (0–5 cmH₂O), düşük plato basıncı (< 25–28), uzun ekspiryum (LAM oto-PEEP koruması!), kesin PaCO₂ 35–40; pron pozisyonda büyük renal AML üzerine kesinlikle karın basısı yapılmaz; ketojenik diyette yalnızca şekersiz %0,9 NaCl!',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz ve HT piksiz ekstübasyon (IV Lidokain + Esmolol + Sugammadeks/TOF ≥ 0,95 — hem LAM kist rüptürü hem AML Wunderlich kanaması önlenir!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Büyük renal AML (> 4 cm), TSC-LAM, semptomatik kardiyak rabdomiyom/WPW, sık nöbet veya SEGA öykülü hastalar 24 saat yakın izlemde (HDU/YBÜ: sürekli EKG, KB, SpO₂, yan/karın muayenesi ve nöbet takibi) tutulur.',
      ],
      analgesiaStrategy: [
        'Parasetamol + renal güvenli kısa etkili opioid + uygun yara infiltrasyonu/plevra-dışı periferik blok (NSAİİ’ler AML/KBH nedeniyle, Meperidin/Tramadol epilepsi nedeniyle ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Antiepileptikler, ketojenik diyet ve antihipertansifler kesintisiz sürdürülür; mTOR inhibitörü (Everolimus/Sirolimus) yara iyileşmesi sağlandıktan (~2–4 hafta) sonra cerrah ve ilgili branş onayıyla yeniden başlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'tsc-ketogenic-vns-mtor-guide',
      title: 'TSC’ye Özgü Üç Perioperatif Özel Yönetim: Ketojenik Diyet, VNS & mTOR İnhibitörleri (Everolimus / Sirolimus)',
      badge: 'Ketojenik · VNS · mTOR',
      tone: 'indigo',
      items: [
        'Ketojenik Diyet Protokolü: Tüm IV Dekstrozlu sıvılar (%5 Dekstroz, Dekstrozlu RL) ve şekerli oral şuruplar MUTLAK ✕ (ketozisi bozup status epileptikusu tetikler!) → yalnızca %0,9 NaCl veya dengeli glukoz-free sıvı kullanılır; 1–2 saatte bir kan şekeri (hipoglisemi < 50–60 mg/dL olmadıkça glukoz verilmez!) ve AKG/HCO₃⁻ (metabolik asidoz!) izlenir; uzun vakalarda PRIS riskiyle Propofol yerine Sevofluran tercih edilir.',
        'Vagal Sinir Stimülatörü (VNS): Sol vagus sinirine bağlı jeneratör inspiryumda aralıklı sol vokal kord adduksiyonu (laringospazmı taklit eden hava yolu direnci/stridor!) ve nadiren bradikardi yapabilir. Monopolar koterden kaçınılır (bipolar tercih; gerekirse ped uzak + kısa aralıklarla); cihaz mıknatısı elde hazır tutulur (sürekli mıknatıs stimülasyonu geçici durdurur!).',
        'mTOR İnhibitörleri (Everolimus · Sirolimus): Minör yüzeyel girişimlerde genellikle kesilmez; ancak büyük karın/toraks/ortopedik/nöroşirürjik ameliyatlarda yara ayrışması, anastomoz kaçağı ve lenfosel riski nedeniyle Everolimus 5–7 gün, Sirolimus 7–14 gün önceden kesilip yara iyileşince (~2–4 hafta) yeniden başlanır (preop tam kanla sitopeni ve oral mukozit kontrol edilir!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'TSC’de Üç Akut İntraoperatif Kriz: Renal AML Wunderlich Hemorajik Şoku vs TSC-LAM Tansiyon Pnömotoraksı vs Status Epileptikus / WPW',
    subtitle: 'Ani Hemodinamik Çöküşte İlk 60 Saniyede Hızlı Ayırım & Kurtarma',
    triggers: [
      'Entübasyon/ekstübasyon HT piki veya pron karın basısı (Renal AML Wunderlich retroperitoneal kanama!)',
      'Yanlışlıkla N₂O, yüksek PEEP veya öksürük (TSC-LAM tek veya çift taraflı tansiyon pnömotoraks!)',
      'AED atlanması / Ketojenik diyette Dekstroz verilmesi (Status epileptikus!) veya WPW preeksitasyonlu hızlı AF',
    ],
    recognition: [
      'TANSİYON PNÖMOTORAKS (TSC-LAM): Ani pik/plato hava yolu basıncı artışı + SpO₂ düşüşü + tek/çift taraflı solunum sesi kaybı + POCUS akciğer kayması ✕!',
      'WUNDERLİCH ŞOKU (RENAL AML): Hava yolu basınçları NORMAL iken ani açıklanamayan derin hipotansiyon, taşikardi, hızlı Hb düşüşü ve FAST/batın USG’de retroperitoneal hematom!',
      'STATUS EPİLEPTİKUS / WPW: Dirençli konvülziyon veya düzensiz çok hızlı geniş kompleks taşikardi (preeksitasyonlu AF!)',
    ],
    immediateSteps: [
      '1. HAVA YOLU BASINCI YÜKSELDİYSE → TSC-LAM TANSİYON PNÖMOTORAKS!: N₂O varsa derhal kapat, FiO₂ 1,0 yap, PEEP’i 0’a indir, POCUS ile doğrula ve acil iğne/tüp torakostomi uygula (iki taraflı olabilir!).',
      '2. HAVA YOLU BASINCI NORMAL + DERİN ŞOK İSE → RENAL AML WUNDERLİCH KANAMASI!: Derhal yatak başı FAST/batın USG yap, Masif Transfüzyon Protokolünü (MTP) aktive et ve acil selektif renal arter embolizasyonu (Girişimsel Radyoloji) / Üroloji çağır!',
      '3. STATUS EPİLEPTİKUS VEYA WPW İSE: Nöbette hemen IV Midazolam (2–5 mg) / Propofol bolusu + IV Levetirasetam yükleme (40–60 mg/kg) yap (ketojenikte Dekstroz verme!); hemodinamik kararsız WPW/AF’de AV nod blokeri VERME — derhal SENKRONİZE KARDİYOVERSİYON uygula!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=tension-pneumothorax',
    portalEmergencyLabel: 'Tansiyon Pnömotoraks Acil Protokolünü Aç',
  },
  quickChecklist: [
    '6 organ tarandı: 12-derivasyon EKG + EKO (rabdomiyom/WPW), Beyin MRG (SEGA/KİBAS), böbrek USG/GFR (AML > 4 cm & PKD1), erişkin kadında Toraks BT (LAM) ve ağız içi fibromlar',
    'SEGA/hidrosefali varsa nöroaksiyel dışlandı; oral/laringeal anjiyofibrom için nazik video laringoskopi planlandı (nazal ETT ✕!)',
    'TSC-LAM için N₂O, yüksek PEEP ve recruitment yasaklandı; büyük AML (> 4 cm) için HT piki, pron karın basısı ve NSAİİ kesinlikle önlendi',
    'Antiepileptikler sabah verildi (TOF hazır!); ketojenik diyette tüm Dekstroz/şekerli şuruplar dışlandı; VNS’de bipolar koter + mıknatıs hazırlandı',
    'Everolimus/Sirolimus (mTOR) büyük cerrahi kesim-başlama planı ve TAND/otizm için sakin şekersiz preop anksiyoliz doğrulandı',
  ],
  contextualLinks: [
    {
      label: 'Lenfanjiyoleiyomiyomatoz — LAM (TSC-LAM Kistik Akciğer, N₂O Yasağı & mTOR Detayı)',
      href: '#arac=comorbidities&sub=lymphangioleiomyomatosis',
      badge: 'Öksüz · Solunum',
    },
    {
      label: 'Wolff-Parkinson-White — WPW Sendromu (Kardiyak Rabdomiyom Preeksitasyon & AV Bloker Yasağı)',
      href: '#arac=comorbidities&sub=wolff-parkinson-white',
      badge: 'Aritmi',
    },
    {
      label: 'Von Hippel-Lindau Hastalığı — VHL (ORPHA:892 · Gizli Feokromositoma & Hemanjiyoblastom)',
      href: '#arac=comorbidities&sub=von-hippel-lindau',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Epilepsi ve Nöbet Bozuklukları (ASM Köprüleme, Ketojenik Diyet, VNS & Status Epileptikus)',
      href: '#arac=comorbidities&sub=epilepsy',
      badge: 'Nöroloji',
    },
    {
      label: 'İntrakraniyal Tümörler (SEGA, Obstrüktif Hidrosefali & Antiepileptik TOF Direnci)',
      href: '#arac=comorbidities&sub=intracranial-tumors',
      badge: 'Nöroloji',
    },
    {
      label: 'Pnömotoraks (TSC-LAM Spontan & Tansiyon Pnömotoraks Yönetimi)',
      href: '#arac=comorbidities&sub=pneumothorax',
      badge: 'Solunum',
    },
    {
      label: 'Tansiyon Pnömotoraks Acil Protokolü (TSC-LAM İntraoperatif Kist Rüptürü)',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil Kriz',
    },
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Renal AML Wunderlich Retroperitoneal Kanama)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil Kriz',
    },
    {
      label: 'Propofol Protokolü (Antikonvülzan TIVA & Ketojenik Diyette PRIS Dikkati)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Midazolam Protokolü (TAND Anksiyolizi & Status Epileptikus İlk Basamak)',
      href: '#tedavi=midazolam',
      badge: 'İlaç',
    },
    {
      label: 'Deksmedetomidin Protokolü (TAND/Otizm Şekersiz Sakin Premedikasyon)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Northrup H, Aronow ME, Bebin EM, et al. Updated International Tuberous Sclerosis Complex Diagnostic Criteria and Surveillance and Management Recommendations. Pediatr Neurol. 2021;123:50–66.',
      type: 'guideline',
      note: 'TSC1/TSC2 tanı kriterleri, SEGA/AML/LAM/rabdomiyom tarama takvimi, mTOR (Everolimus/Sirolimus) ve TAND yönetimi.',
    },
    {
      citation:
        'OrphanAnesthesia — Anaesthesia Recommendations for Tuberous Sclerosis Complex (ORPHA:805, 2022) & Orphanet Rare Disease Database (ORPHA:805).',
      type: 'orphan',
      note: 'ORPHA:805 anestezi kılavuzu: hava yolu anjiyofibromları, kardiyak rabdomiyom/WPW, ketojenik diyet, VNS, LAM ve AML Wunderlich önlemleri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Shenkman Z, Rockoff MA, Eldredge EA, et al. Anaesthetic Management of Children With Tuberous Sclerosis. Paediatr Anaesth. 2002;12:700–704.',
      type: 'textbook',
      note: 'Pediatrik ve erişkin TSC’de çoklu sistem değerlendirmesi, antiepileptik ilaç etkileşimleri ve perioperatif komplikasyon önleme.',
    },
  ],
};
