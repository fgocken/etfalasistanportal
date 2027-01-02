import { ComorbidityDefinition } from '../../types/comorbidities';

export const acromegalyAndPituitaryTumors: ComorbidityDefinition = {
  id: 'acromegaly-and-pituitary-tumors',
  name: 'Akromegali & Hipofiz Tümörleri — Transsfenoidal Cerrahi (Zor Hava Yolu · Subglottik Darlık · OUA / CPAP Yasağı · Nazal Adrenalin · DI / SIADH & Apopleksi)',
  englishName: 'Acromegaly, Pituitary Adenomas & Endoscopic Transsphenoidal Surgery',
  shortCode: 'Akromegali & Hipofiz',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['solunum', 'kardiyovaskuler'],
  aliases: [
    'Acromegaly',
    'Akromegali',
    'Pituitary Adenoma',
    'Hipofiz Adenomu',
    'Hipofiz Tümörü',
    'Transsfenoidal Cerrahi',
    'TSS',
    'Prolaktinoma',
    'Hipofiz Apopleksisi',
    'Pituitary Apoplexy',
    'Panhypopituitarism',
    'Panhipopitüitarizm',
    'Santral Diabetes İnsipidus',
    'Oktreotid',
    'Pasireotid',
    'Kabergolin',
    'Makroglossi',
  ],
  tags: [
    {
      label: 'Ekstrem Zor Hava Yolu (Makroglossi · Prognatizm · Subglottik Darlık!) → Küçük ETT · VL / Uyanık Fiberoptik!',
      tone: 'rose',
    },
    {
      label: 'OUA (%60–80!) AMA Transsfenoidal Sonrası CPAP / Nazal Tüp YASAK (Pnömosefali & BOS Kaçağı!) + Boğaz Tamponu Sayımı!',
      tone: 'amber',
    },
    {
      label: 'Nazal Adrenalin Piki · İnternal Karotis Kanaması · Öksürüksüz Ekstübasyon · Radyal Arter Öncesi Allen / Barbeau Testi!',
      tone: 'indigo',
    },
    {
      label: 'Hipofiz Apopleksisi = Acil 100 mg IV Hidrokortizon! · Post-Op Trifazik Su/Na⁺ (Santral DI → 5–10. Gün SIADH!)',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Endocrine Society Acromegaly Guideline · Pituitary Society Consensus · SNACC TSS · Stoelting’s 8e',
  summary:
    'Büyüme hormonu (GH) fazlalığına bağlı akromegali; makroglossi, prognatizm, laringeal mukoza hipertrofisi ve subglottik darlık nedeniyle anestezide en yüksek zor hava yolu/maske risklerinden birini (%10–30 zor entübasyon) taşırken, %60–80 OUA, akromegalik kardiyomiyopati/LVH, HT, DM ve palmar ark sıkışması (radyal arter iskemisi!) ile seyreder. Transsfenoidal hipofiz cerrahisinde perioperatif güvenlik; videolaringoskop/uyanık fiberoptik ve küçük çaplı ETT hazırlığına, panhipopitüitarizm/apoplekside HPA stres doz Hidrokortizon’a, nazal adrenalin piki ve karotis kanaması hazırlığına, sayılı boğaz tamponuna, öksürüksüz ekstübasyona, postoperatif CPAP/nazal airway yasağına ve trifazik DI/SIADH izlemine dayanır.',
  redFlagBanner: {
    title: 'Akromegali ve Transsfenoidal Hipofiz Cerrahisinde 5 Kritik Perioperatif Kural',
    message:
      '1) Akromegali = ekstrem zor hava yolu ve gizli subglottik darlık: Makroglossi, iri mandibula (prognatizm), kalınlaşmış faringeal/epiglottik doku ve krikoid düzeyinde laringeal/subglottik daralma nedeniyle hem zor maske ventilasyonu (büyük maske + uzun oral airway!) hem zor entübasyon (%10–30; genel popülasyonun 3–4 katı!) beklenir — ses kısıklığı ciddi laringeal darlık alarmıdır, iri vücuda rağmen daha KÜÇÜK çaplı ETT (6,0–7,0 mm) gerekebilir ve 1. basamak videolaringoskop + uyanık fiberoptik hazırlığı şarttır! 2) Transsfenoidal cerrahi sonrası CPAP/BiPAP, nazal airway (NPA) ve kör NG/OG tüp KESİN YASAK: Akromegali hastalarının %60–80’inde ağır OUA bulunmasına rağmen transsfenoidal sella tabanı defekti nedeniyle postoperatif pozitif basınçlı maske (CPAP/BiPAP) veya nazal hava yolu/tüp uygulaması ölümcül TANSİYON PNÖMOSEFALİ, BOS kaçağı, menenjit veya kafa içine tüp geçişi yapar — opioid-minimal analjezi + 30° baş-yukarı + HDU/YBÜ solunum izlemi uygula! 3) Hipofiz apopleksisi ve panhipopitüitarizm (önce 100 mg IV Hidrokortizon!): Hipofiz makroadenomunda (özellikle apoplekside: ani gök gürültüsü baş ağrısı + görme kaybı/oftalmopleji!) akut adrenal kriz gelişir — görüntüleme veya cerrahiyi beklemeden derhal 100 mg IV Hidrokortizon başla! Santral hipotiroidide TSH yalancı normal/düşük olabilir (mutlaka serbest T4 bak!). 4) Transsfenoidal intraoperatif tuzaklar (nazal adrenalin piki, sayılı boğaz tamponu, karotis kanaması, öksürüksüz ekstübasyon): Cerrahi nazal adrenalin tamponları ani hipertansif kriz, miyokard iskemisi veya pulmoner ödem tetikleyebilir (izole non-selektif β-bloker yerine Nikardipin/derinleştirme!). Orofaringeal boğaz tamponu ekstübasyon öncesi ZORUNLU sayımla çıkarılır (unutulması ölümcül hava yolu obstrüksiyonu yapar!). Öksürme/ıkınma BOS kaçağı ve sella hematomu yarattığından pürüzsüz ekstübasyon + derhal görme alanı muayenesi yapılır! 5) Radyal arter Allen/Barbeau kontrolü ve post-op trifazik DI → SIADH izlemi: Akromegalide yumuşak doku/ligaman hipertrofisi karpal tünel ve ulnar kollateral dolaşım darlığı yaptığından radyal arter kanülasyonu öncesi mutlaka modifiye Allen/Barbeau testi + USG yap! Ameliyat sonrası ilk 24–48 saatte santral Diabetes İnsipidus (poliüri > 250–300 mL/sa × 2 sa, dansite < 1,005, ↑Na⁺ → DDAVP!), 5–10. günlerde ise gecikmiş SIADH (hiponatremi!) gelişebilir!',
  },
  cockpitHighlights: [
    {
      label: 'Akromegali Zor Hava Yolu',
      value: 'VL / Uyanık FOB · Küçük ETT',
      detail: 'Makroglossi + subglottik darlık (%10–30 zor entübasyon)! Ses kısıklığı = dar glottis · İri hastaya 6,0–7,0 mm ETT!',
      tone: 'rose',
    },
    {
      label: 'TSS Post-Op Yasakları',
      value: 'CPAP ✕ · NPA/NG ✕ · Tampon!',
      detail: 'Sella defektinde CPAP = tansiyon pnömosefali! Sayılı boğaz tamponunu çıkar · Öksürüksüz ekstübasyon + görme kontrolü!',
      tone: 'amber',
    },
    {
      label: 'Panhipopitüitarizm & Apopleksi',
      value: '100 mg IV Hidrokort. · sT4',
      detail: 'Apopleksi/makroadenomda acil HPA Hidrokortizon! Santral hipotiroidide TSH’ye değil serbest T4’e bak!',
      tone: 'indigo',
    },
    {
      label: 'Allen Testi · Nazal Pik · DI',
      value: 'Allen/USG · DI → SIADH',
      detail: 'Karpal tünelde ulnar akımı doğrula! Nazal adrenalin piki & ICA kanaması · Post-op saatlik idrar/Na⁺ (DI → DDAVP)!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Akromegalide Hava Yolu & OUA Mekaniği: Sürekli GH ve IGF-1 artışı kemik (prognatizm, sinüs/frontal çıkıntı, servikal spondiloz) ve yumuşak dokularda (makroglossi, yumuşak damak/uvula/epiglot/aritenoid hipertrofisi, krikoid halka daralması ve vokal kord immobilitesi) ilerleyici büyüme yapar. Klasik Mallampati ve tiromental mesafe uzamış çene nedeniyle yalancı güven verebilir; Üst Dudak Isırma Testi (ULBT), ses kısıklığı/stridor ve yüksek IGF-1 zor entübasyonu daha iyi öngörür. Hastaların %60–80’inde obstrüktif ve santral bileşenli ağır OUA mevcuttur.',
    'Akromegalik Kardiyomiyopati, Metabolik & Vasküler Tutulum: Kronik GH/IGF-1 fazlalığı hipertansiyondan bağımsız olarak biventriküler konsantrik miyokard hipertrofisi, interstisyel fibrozis, diyastolik disfonksiyon (HFpEF → ileri evrede HFrEF), mitral/aort kapak yetmezliği, ventriküler aritmiler, hipertansiyon (%40) ve insülin direnci/DM (%30–50) oluşturur. Karpal tünel ve yumuşak doku kalınlaşması ulnar arter kollateral akımını zayıflatarak radyal arter kanülasyonunda el iskemisi riskini artırır.',
    'Hipofiz Tümörlerinin Hormonal Spektrumu & Medikal İlaç Etkileşimleri: Non-fonksiyonel makroadenomlar optik kiazmaya basarak bitemporal hemianopsi ve normal hipofizi ezerek panhipopitüitarizm (ACTH → adrenal kriz; TSH → normal/düşük TSH’li santral hipotiroidi!) yapar. Akromegalide kullanılan somatostatin analogları (Oktreotid, Lanreotid, Pasireotid) bradikardi, AV blok, QTc uzaması ve (Pasireotid) belirgin hiperglisemi oluşturur; dopamin agonisti Kabergolin ortostatik hipotansiyon ve yüksek kümülatif dozlarda kapak fibrozisi yapabilir.',
    'Transsfenoidal Cerrahi & Trifazik Su-Sodyum Yanıtı: Endoskopik endonazal yaklaşımla sella tabanı açılır — bu anatomik koridor komşu kavernöz sinüs, internal karotis arteri (ICA), optik sinirler ve araknoid membranla (BOS kaçağı!) milimetrik komşuluktadır. Hipofiz sapı travması sonrası klasik trifazik yanıt gelişebilir: 1) İlk 24–48 saatte akut santral Diabetes İnsipidus (poliüri + hipernatremi), 2) 5–10. günlerde hasarlı nöronlardan kontrolsüz ADH boşalmasıyla geçici SIADH (hiponatremi → nöbet!), 3) Kalıcı DI.',
  ],
  severityClassification: {
    title: 'Akromegali ve Hipofiz Tümörü Klinik Profilleri — Perioperatif Yönetim Matrisi',
    rows: [
      {
        stage: 'Profil 1 — Akromegali (GH Adenomu — Transsfenoidal veya Non-Hipofiz Cerrahisi)',
        criteria:
          'Makroglossi, prognatizm, ses kısıklığı/laringeal darlık, %60–80 OUA, LVH/HT/DM, karpal tünel.',
        anestheticImplication:
          '1. BASAMAK VL / UYANIK FİBEROPTİK + KÜÇÜK ETT (6,0–7,0 mm) + ALLEN/USG ARTER + TTE! TSS sonrası CPAP YASAK → HDU/YBÜ opioid-minimal solunum izlemi!',
      },
      {
        stage: 'Profil 2 — Non-Fonksiyonel Makroadenom / Prolaktinoma / Panhipopitüitarizm (TSS)',
        criteria:
          'Bitemporal hemianopsi, sella basısı, düşük sabah kortizolü ve/veya düşük serbest T4 (TSH normal görünse bile!).',
        anestheticImplication:
          'HPA STRES DOZ IV HİDROKORTİZON + SANTRAL HİPOTİROİDİ T4 OPTİMİZASYONU + SAYILI BOĞAZ TAMPONU + ÖKSÜRÜKSÜZ EKSTÜBASYON + POST-OP GÖRME & DI/SIADH TAKİBİ!',
      },
      {
        stage: 'Profil 3 — Hipofiz Apopleksisi (Acil Sella İçi Hemoraji / İnfarkt)',
        criteria:
          'Ani şiddetli baş ağrısı, akut görme kaybı, III/IV/VI kraniyal sinir felci, bilinç bulanıklığı, akut adrenal kriz/hipotansiyon.',
        anestheticImplication:
          'ACİL! GÖRÜNTÜLEME/CERRAHİYİ BEKLEMEDEN DERHAL 100 mg IV HİDROKORTİZON + SIVI RESÜSİTASYONU! Acil optik dekompresyon TSS’de KİBAS/KB/görme koruması!',
      },
      {
        stage: 'Profil 4 — ACTH (Cushing) veya TSH Salgılayan (TSH-oma) Hipofiz Adenomu',
        criteria:
          'Cushing: bufalo hörgücü, 10–18× VTE, ↓K⁺, remisyon kortizol protokolü · TSH-oma: santral hipertiroidi / taşiaritmi!',
        anestheticImplication:
          'CUSHİNG’DE IPC/LMWH + REMİSYON STEROİD PLANI (Cushing kartına bak)! TSH-oma’da cerrahi öncesi Oktreotid/antitiroid ile mutlaka ÖTİROİD hale getir!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Akromegali Hava Yolunu En Üst Risk Düzeyinde Planla (VL / Uyanık Fiberoptik & Küçük Çaplı ETT)',
      content:
        'Akromegalide standart hava yolu testleri (Mallampati/tiromental mesafe) makroglossi ve derin laringeal/subglottik darlığı gizleyebilir. Ses kısıklığı, dispne, stridor veya ileri OUA varsa preoperatif KBB nazofaringolaringoskopisi iste! Geniş maske + uzun oral airway, rampa pozisyonu, 1. basamak videolaringoskop (hiperangüle bıçak), uyanık fiberoptik bronkoskop ve hastanın iri boyuna aldanmadan mutlaka daha küçük çaplı oral RAE / zırhlı ETT’ler (6,0–7,0 mm) masada hazır olmalıdır.',
    },
    {
      number: 2,
      title: 'Transsfenoidal Cerrahide Nazal Adrenalin Piki, Sayılı Boğaz Tamponu, ICA Kanaması ve Öksürüksüz Ekstübasyonu Yönet',
      content:
        'Endoskopik transsfenoidal cerrahide ağız sol köşesine sabitlenmiş oral RAE veya zırhlı ETT ve ekstübasyon öncesi ZORUNLU sayımla çıkarılacak orofaringeal boğaz tamponu kullanılır (tamponu unutmak ölümcül obstrüksiyon yapar!). Cerrahın nazal adrenalin uygulaması ani hipertansif pik/aritmi/pulmoner ödem yaparsa anesteziyi derinleştirip Nikardipin/NTG/Fentolamin ver (izole non-selektif β-bloker karşılanmamış α₁ krizi yapabilir!). Geniş IV + cross-match (ICA kanaması!), baş-yukarı pozisyonda VAE farkındalığı ve Remifentanil/Deksmedetomidin/Lidokain ile öksürüksüz uyanık ekstübasyon şarttır.',
    },
    {
      number: 3,
      title: 'TSS Sonrası CPAP / Nazal Airway / Kör NG Yasağını Uygula ve Hemen Görme + DI/SIADH İzlemi Başlat',
      content:
        'Akromegalide %60–80 OUA olmasına karşın transsfenoidal cerrahi sonrası sella tabanı tam iyileşene dek (genellikle 2–6 hafta, cerrah onayı olmadan!) CPAP/BiPAP maskesi, nazal airway (NPA) ve kör NG/OG tüp KESİNLİKLE uygulanmaz (tansiyon pnömosefali, BOS kaçağı, intrakraniyal tüp geçişi!). Ekstübasyon anında görme keskinliği/alanı ve okülomotor hareketler test edilir; ilk 24–48 saatte saatlik idrar çıkışı/dansite ve 4–6 saatlik Na⁺ ile santral DI (DDAVP!), 5–10. günlerde ise gecikmiş SIADH taranır.',
    },
    {
      number: 4,
      title: 'Panhipopitüitarizm / Apoplekside HPA Hidrokortizon’u ve Akromegali Kalp/Allen/İlaç Etkilerini Yönet',
      content:
        'Makroadenom, panhipopitüitarizm veya apoplekside indüksiyonda (apoplekside tanı anında!) 100 mg IV Hidrokortizon başlanır (Cushing hastalığında endokrinoloji remisyon kortizol protokolünü doğrula!). Radyal arter kanülasyonu öncesi karpal tünel/ulnar darlık nedeniyle mutlaka modifiye Allen/Barbeau testi + USG yap (bozuksa brakiyal/dorsalis pedis/femoral!). Somatostatin analoglarında (Oktreotid/Pasireotid) bradikardi, QTc uzaması ve hiperglisemi izlenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & Serebral / Optik Perfüzyon (Nazal Adrenalin vs ICA Kanaması)',
      direction: 'stable',
      target: 'OAB Bazalin ± %15 (≥ 65–75 mmHg) · Nazal Adrenalin Piki Kontrolü · Ekstübasyon Piki ✕',
      rationale:
        'Ani SKB sıçraması sella içi kanama/BOS kaçağı ve LVH iskemisi; derin hipotansiyon ise optik kiazma/serebral iskemi yapar.',
    },
    {
      parameter: 'Ventilasyon, KİB & Hava Yolu / OUA Güvenliği',
      direction: 'stable',
      target: 'Normokapni (EtCO₂ 35–38 mmHg; Sella İnişi İçin Kontrollü!) · Post-Op CPAP / NPA ✕!',
      rationale:
        'Aşırı hiperventilasyon tümörün sellaya inmesini zorlaştırır; post-op CPAP/öksürme tansiyon pnömosefali ve BOS kaçağı yaratır.',
    },
    {
      parameter: 'Su-Sodyum Dengesi (DI / SIADH), KŞ & HPA',
      direction: 'stable',
      target: 'İdrar 0,5–2 mL/kg/sa (DI Alarm: > 250–300 mL/sa × 2 sa) · Na⁺ 135–145 · KŞ 100–180',
      rationale:
        'Santral DI hızla ağır hipernatremiye, gecikmiş SIADH ise hiponatremik nöbete ilerler; GH/Pasireotid/steroid hiperglisemi yapar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Transsfenoidal Cerrahi Sonrası CPAP / BiPAP, Nazal Airway (NPA), Kör NG/OG Tüp & Aşırı Maske Pozitif Basıncı',
        detail:
          'Açık sella tabanı üzerinden kafa içine hava (tansiyon pnömosefali!), bakteri (menenjit!) veya nazal tüp geçişine yol açar.',
        alternative: '30° baş-yukarı pozisyon, opioid-minimal analjezi, düşük akımlı yüz maskesi O₂ ve yakın HDU/YBÜ izlemi.',
      },
      {
        agent: 'Nazal Adrenalin Hipertansif Pikinde İzole Non-Selektif β-Bloker & Unutulan Boğaz Tamponu',
        detail:
          'Adrenalin emilimi sırasında β₂ blokajı karşılanmamış α₁ vazokonstriksiyonu ile hipertansif kriz ve akut akciğer ödemi tetikler; unutulan tampon ekstübasyonda boğulma yapar.',
        alternative: 'Anestezi derinleştirme + Nikardipin / GTN / Fentolamin; boğaz tamponu için zorunlu yazılı/görsel etiket ve çift sayım!',
      },
      {
        agent: 'Akromegalide Allen / USG Kontrolsüz Radyal Arter Kanülasyonu & Uzun Etkili Opioid Yüklemesi',
        detail:
          'Yumuşak doku hipertrofisi ulnar kollateral dolaşımı bozarak el iskemisi yapar; uzun etkili opioidler CPAP verilemeyen OUA hastasında ağır post-op solunum depresyonu oluşturur.',
        alternative: 'Allen/Barbeau testi + USG kılavuzlu arteriyel erişim; kısa etkili Remifentanil + multimodal Parasetamol/lokal blok.',
      },
    ],
    caution: [
      {
        agent: 'Somatostatin Analogları (Oktreotid, Lanreotid, Pasireotid) & Kabergolin',
        detail:
          'Oktreotid/Pasireotid bradikardi, AV blok, QTc uzaması ve (Pasireotid) ağır hiperglisemi yapar; Kabergolin ortostatik hipotansiyon ve nadiren kapak fibrozisi oluşturur.',
        alternative: 'Pre-op EKG (QTc/PR), Atropin hazır bulundurma, 1–2 saatlik KŞ izlemi ve QTc uzatanlardan (Ondansetron/Droperidol) kaçınma.',
      },
      {
        agent: 'Lomber BOS Drenajı & N₂O Kullanımı (Transsfenoidal Cerrahide!)',
        detail:
          'Hızlı BOS drenajı tonsiller herniasyon/subdural hematom yapar; N₂O sella/intrakraniyal hava boşluğuna difüze olarak TANSİYON PNÖMOSEFALİ genişlemesine yol açabilir!',
        alternative: 'N₂O’dan kesinlikle kaçın (hava/O₂ + Sevofluran veya Propofol TIVA); lomber dreni cerrahla kontrollü klemple/izle.',
      },
    ],
    preferred: [
      {
        agent: 'Propofol + Remifentanil TIVA (veya Sevofluran + Remifentanil) + Deksmedetomidin + Lidokain',
        detail:
          'Hızlı nörolojik/görme muayenesi, N₂O’suz güvenli KİB profili, PONV azaltımı ve öksürüksüz yumuşak ekstübasyon sağlar.',
      },
      {
        agent: 'IV Hidrokortizon (Panhipopitüitarizm / Apopleksi) & DDAVP / Desmopressin (Akut Santral DI)',
        detail:
          'Akut adrenal krizi ve poliürik hipernatremik dehidratasyonu doğrudan hedef alır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Glukokortikoidler (Panhipopitüitarizm / Sekonder AI) & Levotiroksin (Santral Hipotiroidi)',
        action: 'stress_dose',
        actionLabel: 'HPA Stres Doz IV Hidrokortizon (100 mg İndüksiyon!) + Levotiroksin Devam (Hidrokortizon Öncelikli!)',
        timing: 'Cushing hastalığı (ACTH adenomu) hariç tüm hipofiz yetmezliklerinde/apoplekside indüksiyonda 100 mg IV Hidrokortizon',
        rationale:
          'Hipofiz cerrahisi HPA eksenini doğrudan riske atar; santral hipotiroidide T4 daima Hidrokortizon güvencesinde verilir.',
      },
      {
        drugClass: 'Somatostatin Analogları (Oktreotid / Lanreotid / Pasireotid), Pegvisomant & Kabergolin',
        action: 'continue',
        actionLabel: 'Devam Et · Bradikardi, QTc, KŞ ve Ortostatik Hipotansiyon İzle!',
        timing: 'Depo enjeksiyonlar devam eder; ameliyatta EKG QTc/PR ve saatlik KŞ takip edilir',
        rationale:
          'Preoperatif somatostatin analogları akromegalide tümörü küçültüp yumuşak doku ödemini ve hava yolu zorluğunu azaltabilir.',
      },
      {
        drugClass: 'Desmopressin (DDAVP — Pre-Op Mevcut Santral DI)',
        action: 'individualize',
        actionLabel: 'Endokrin/Nöroşirürji Planıyla Bireyselleştir (Seri Na⁺ & Saatlik İdrarla IV/SC Titre Et!)',
        timing: 'Ameliyat öncesi fazla DDAVP + serbest su = ağır hiponatremi; kesilince = hipernatremi → 2–4 sa Na⁺ ile yönet',
        rationale:
          'Perioperatif sıvı kaymaları sırasında sabit DDAVP yerine idrar çıkışı/dansite ve Na⁺’a göre titrasyon en güvenlisidir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Dekompanse Akromegalik Kalp Yetersizliği, Tedavi Edilmemiş Ağır Santral Hipotiroidi / TSH-oma Tirotoksikozu veya Kontrolsüz Ağır Hiperglisemi (Elektif Non-Acil Cerrahilerde)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce Kardiyak / Hormonal Optimizasyon (Not: Hipofiz Apopleksisi Ertelenmez!)',
      detail:
        'Elektif olgularda TTE, hormonal denge ve hava yolu değerlendirmesi tamamlanmalıdır; ancak görmeyi tehdit eden apopleksi acildir (100 mg IV Hidrokortizon sonrası hemen cerrahi!).',
    },
    {
      condition: 'Optimize Akromegali / Hipofiz Adenomu (Zor Hava Yolu + VL/FOB Planlı, TTE/EKG Değerlendirilmiş, HPA Steroid & Post-Op DI/OUA İzlemi Hazır)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (VL/FOB · Küçük ETT · N₂O ✕ · Öksürüksüz Ekstübasyon · CPAP ✕)',
      detail:
        'Deneyimli hava yolu planı, transsfenoidal güvenlik önlemleri ve postoperatif HDU/YBÜ izlemiyle güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Akromegali & Kitle Etkisi Değerlendirmesi: Hava yolu (makroglossi, prognatizm, ULBT, ses kısıklığı/stridor, boyun hareketi, OUA/STOP-BANG!), görme alanı (bitemporal hemianopsi!), baş ağrısı/apopleksi bulguları, kalp yetersizliği/HT/aritmi, el uyuşması (karpal tünel + modifiye Allen/Barbeau testi!), DM ve ilaçlar (Oktreotid/Pasireotid/Kabergolin/steroid/DDAVP) değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Tam hipofiz paneli (sabah kortizol, ACTH, serbest T4 — yalnızca TSH’ye bakma!, IGF-1/GH, prolaktin), Na⁺, K⁺, açlık KŞ/HbA1c, tam kan, koagülasyon, KCFT (Pegvisomant!), tip & cross-match (ICA kanaması riski!), 12-derivasyon EKG (LVH, QTc, AV blok/bradikardi!) ve akromegalide TTE. Ses kısıklığı/şüpheli darlıkta KBB fleksibl laringoskopi ve hipofiz MR (kavernöz sinüs/ICA invazyonu!) incelenir.',
      ],
      optimizationAndConsults: [
        'HPA stres steroid planı (panhipopitüitarizmde indüksiyon 100 mg IV Hidrokortizon; Cushing hastalığında endokrin remisyon protokolü!), OUA için CPAP’sız post-op HDU/YBÜ yatağı ve zor hava yolu arabası (VL + uyanık FOB + 6,0–7,5 mm oral RAE/zırhlı ETT’ler) önceden hazırlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'N₂O’suz Propofol + Remifentanil TIVA (veya Sevofluran + Remifentanil): Hızlı uyanma (derhal görme muayenesi!), düşük PONV, pnömosefali riskini artırmayan N₂O’suz gaz karışımı ve öksürüksüz ekstübasyon avantajı sağlar.',
      ],
      monitoringAndAccess: [
        '2 Geniş Periferik IV (ICA kanaması hazırlığı!), İnvaziv Arteriyel Kateter (Allen/Barbeau + USG doğrulamalı; nazal adrenalin piki, ani kanama ve seri Na⁺/KŞ için!), 5-Derivasyon EKG, Foley Sonda (saatlik idrar/dansite — erken DI!), Kantitatif TOF ve Nöronavigasyon/Göz Koruması.',
      ],
      airwayManagement: [
        '1. Basamak Videolaringoskop / Uyanık Fiberoptik + Küçük Oral RAE veya Zırhlı ETT + Sayılı Boğaz Tamponu: Büyük yüz maskesi + uzun oral airway, rampa pozisyonu ve 6,0–7,0 mm ETT’ler hazır bulundurulur. Tüp ağız sol köşesine sabitlenir; yerleştirilen orofaringeal boğaz tamponu mutlaka görünür etiketle (alın/tüp bandı) işaretlenip sayıma alınır!',
      ],
      inductionAndMaintenance: [
        'HPA Steroid + Nazal Adrenalin & ICA Kanama Yönetimi: Panhipopitüitarizm/apoplekside indüksiyonda 100 mg IV Hidrokortizon verilir. Cerrah nazal adrenalin uygularken anlık KB izlenir (pikte derinleştirme + Nikardipin/GTN, izole non-selektif β-bloker ✕!). Kavernöz sinüs/ICA yaralanmasında hemen MTP/kan aktivasyonu, iki geniş hattan resüsitasyon ve cerrah tamponadı/acil anjiyografi koordinasyonu sağlanır.',
      ],
      ventilationFluidPosition: [
        'Normokapni (EtCO₂ 35–38 mmHg) · İzotonik Sıvı · Baş-Yukarı / VAE Farkındalığı: Sella içi tümörün inişi için cerrah hafif normokapni/hafif yüksek CO₂ isteyebilir (aşırı hiperventilasyondan kaçın!). Hipotonik sıvılardan kaçın (post-op SIADH/beyin ödemi!). 15–30° baş-yukarı pozisyonda ani EtCO₂ düşüşünde venöz hava embolisi (VAE) dışla.',
      ],
      emergenceAndExtubation: [
        'Boğaz Tamponu Çıkarılması (Çift Sayım!) + Öksürüksüz Ekstübasyon + Hemen Görme Kontrolü: Ekstübasyon öncesi boğaz tamponu mutlaka çıkarılıp cerrah/hemşireyle teyit edilir, TOF ≥ 0,95 (Sugammadeks!) doğrulanır, Remifentanil/Deksmedetomidin/Lidokain ile öksürmeden uyanık ekstübe edilir ve uyandığı anda parmak sayma/görme alanı kontrol edilir!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'CPAP’sız HDU/YBÜ OUA İzlemi + Saatlik İdrar/Na⁺ (DI) + Görme / BOS Kaçağı Takibi: Baş 30° yüksekte tutulur; CPAP/BiPAP, sümkürme, ıkınma ve pipet kullanımı yasaklanır! Saatlik idrar > 250–300 mL/sa (ardışık 2 saat) ve dansite < 1,005 / yükselen Na⁺ (> 145) saptanırsa santral DI tanısıyla oral serbest su veya %5 Dekstroz + 0,5–2 µg IV/SC DDAVP uygulanır. Berrak nazal akıntı (BOS rinoresi) veya yeni görme kaybı/şiddetli baş ağrısı (sella hematomu / pnömosefali!) acil BT/cerrahi değerlendirme gerektirir.',
      ],
      analgesiaStrategy: [
        'Opioid-Minimal Analjezi & Agresif PONV Profilaksisi: CPAP kullanılamayan ağır OUA zemininde uzun etkili opioidlerden kaçınılır — Parasetamol, kısa titre düşük doz Fentanil ve güçlü PONV profilaksisi (kusma BOS kaçağını tetikler!) uygulanır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Gecikmiş SIADH (5–10. Gün!) & Endokrin Takip: Taburculuk sonrası 5–10. günlerde baş ağrısı, bulantı ve konfüzyonla gelen gecikmiş SIADH hiponatremisi transsfenoidal cerrahinin en sık yeniden yatış nedenidir — 7. gün serum Na⁺ kontrolü planlanır! Panhipopitüitarizmde Hidrokortizon azaltımı ve serbest T4 takibi endokrinolojiyle sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'acromegaly-tss-pearls',
      title: 'Akromegali & Transsfenoidal Cerrahide 4 Kritik Ameliyathane İncisi',
      badge: 'Nöroendokrin Anestezi',
      tone: 'indigo',
      items: [
        '1. “Dev Boylu Hastaya 6,5 mm ETT!” Paradoksu: Akromegalide 1,90 m boyunda, iri çeneli bir hastada bile krikoid ve vokal kord hipertrofisi nedeniyle 7,5–8,0 mm ETT subglottik alandan geçmeyebilir — zorlamadan derhal daha küçük çaplı (6,0–7,0 mm) tüpe geç (zorlamak post-op subglottik ödem ve stridor yaratır!).',
        '2. CPAP Yasağı vs %60–80 OUA İkilemi: Akromegalide OUA neredeyse kuraldır ama transsfenoidal cerrahi sonrası CPAP/BiPAP tansiyon pnömosefali riski nedeniyle yasaktır! Bu ikilemi aşmanın anahtarı: sıfıra yakın rezidüel opioid, Sugammadeks ile TOF ≥ 0,95, 30° baş-yukarı yatış ve ilk 24 saat yakın HDU/YBÜ SpO₂–EtCO₂ monitörizasyonudur.',
        '3. Boğaz Tamponu = Sıfır Toleranslı Güvenlik Kontrolü: Transsfenoidal cerrahide kanın mideye gitmesini önlemek için yerleştirilen orofaringeal tampon ekstübasyon öncesi unutulursa dakikalar içinde fatal hava yolu tıkanıklığı oluşturur — tamponun ucu dışarıda/tüpe bağlı bırakılır, ameliyat panosuna yazılır ve ekstübasyon öncesi doğrudan laringoskopiyle kontrol edilir.',
        '4. Apopleksi = Önce Steroid, Sonra MR / Cerrahi! Şiddetli ani baş ağrısı + çift görme/görme kaybı + hipotansiyonla gelen hipofiz apopleksisinde ölüm nedeni akut adrenal krizdir — hormon sonucu veya MR beklemeden ilk dakikada 100 mg IV Hidrokortizon uygula!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akromegalide Beklenmedik Zor Hava Yolu (CICO), İntraoperatif ICA Kanaması veya Hipofiz Apopleksisi / Akut Santral DI',
    subtitle: 'Zor Hava Yolunda VL / FOB + Küçük ETT · Apoplekside Derhal 100 mg IV Hidrokortizon · ICA Kanamasında MTP + Endovasküler!',
    triggers: [
      'Akromegalide makroglossi/subglottik darlık nedeniyle maske/entübasyon başarısızlığı veya ekstübasyon sonrası unutulan boğaz tamponu / laringeal ödem',
      'Endoskopik TSS sırasında kavernöz internal karotis arteri (ICA) yaralanması veya nazal adrenalin kaynaklı akut hipertansif kriz / akciğer ödemi',
      'Hipofiz apopleksisi akut adrenal krizi veya post-op saatlik > 300 mL/sa poliürik santral DI / tansiyon pnömosefali',
    ],
    recognition: [
      'HAVA YOLU / EKSTÜBASYON: İki elli maske + uzun oral airway ile yetersiz ventilasyon, VL’de ödemli dar glottis, ekstübasyonda ani stridor/obstrüksiyon.',
      'ICA KANAMASI / NAZAL KRİZ: Endoskop ekranını aniden kaplayan masif pulsatil arteriyel kanama ve hızla düşen OAB; veya nazal tampon sonrası ani SKB > 220 + taşikardi/ST depresyonu/pembe köpüklü sekresyon.',
      'APOPLEKSİ / SANTRAL DI / PNÖMOSEFALİ: Refrakter şok + görme kaybı; veya poliüri (> 250–300 mL/sa) + dansite < 1,005 + hızla yükselen Na⁺; veya uyanmama/fokal defisit (tansiyon pnömosefali!).',
    ],
    immediateSteps: [
      '1. ZOR HAVA YOLU / STRİDOR: İki kişi + büyük maske + uzun oral airway ile oksijenle (TSS sonrası NPA ✕!); 1. basamak VL veya uyanık FOB + 6,0–6,5 mm ETT kullan; ekstübasyon sonrası ani obstrüksiyonda önce unutulan boğaz tamponunu dışla ve CICO’da DAS algoritmasını (FONA) uygula!',
      '2. KAVERNÖZ ICA KANAMASI: Derhal MTP/cross-match kan ürünlerini aktive et, 2 geniş IV hattan agresif resüsitasyon başlat, cerrah tamponad yerleştirirken serebral perfüzyonu koruyacak (uzamış derin hipotansiyon ✕!) OAB 65–75 mmHg hedefle ve acil endovasküler girişimsel nöroradyolojiye transfer hazırla!',
      '3. HİPOFİZ APOPLEKSİSİ / ADRENAL KRİZ: Derhal 100 mg IV Hidrokortizon bolus + 200 mg/24 sa infüzyon + izotonik kristaloid; nazal adrenalin krizinde derinleştirme + Nikardipin/GTN (izole non-selektif β-bloker ✕!).',
      '4. AKUT SANTRAL DI / PNÖMOSEFALİ: Poliüri (> 250–300 mL/sa × 2 sa) + dansite < 1,005 + Na⁺ > 145’te serbest su/hipotonik replasman + 0,5–2 µg IV/SC DDAVP (2–4 sa Na⁺ izle!). Uyanamama/ani nörolojik kötüleşmede N₂O’yu kapat, %100 O₂ ver, CPAP’ı durdur ve acil KBT ile tansiyon pnömosefali / sella hematomunu dışla!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-obstruction',
    portalEmergencyLabel: 'Akut Hava Yolu Obstrüksiyonu / CICO Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Akromegali hava yolu planı (büyük maske, uzun oral airway, rampa, VL + uyanık FOB, küçük 6,0–7,0 mm oral RAE/zırhlı ETT) ve KBB/görme alanı kontrolü tamamlandı',
    'Tam hipofiz paneli (sabah kortizol + serbest T4 — TSH’ye güvenme!), panhipopitüitarizm/apopleksi için 100 mg IV Hidrokortizon ve akromegalide TTE/EKG doğrulandı',
    'Radyal arter kanülasyonu öncesi Allen/Barbeau + USG yapıldı; 2 geniş IV + cross-match (ICA kanaması!) ve N₂O’suz TIVA hazırlandı',
    'Orofaringeal boğaz tamponu görünür etiketle sayıma alındı; nazal adrenalin piki için Nikardipin/GTN hazırlandı ve öksürüksüz ekstübasyon planlandı',
    'Post-op CPAP/BiPAP & NPA/NG yasağı, HDU/YBÜ OUA izlemi, ekstübasyonda görme muayenesi ve saatlik idrar/Na⁺ (DI → DDAVP; 5–10. gün SIADH!) kuruldu',
  ],
  contextualLinks: [
    {
      label: 'Obstrüktif Uyku Apnesi — OUA / OSAS (Akromegali %60–80 OUA & Opioid Kısıtlaması)',
      href: '#arac=comorbidities&sub=obstructive-sleep-apnea',
      badge: 'Solunum',
    },
    {
      label: 'Cushing Sendromu & Hiperkortizolemi (ACTH Hipofiz Adenomu · VTE & Remisyon Kortizolü)',
      href: '#arac=comorbidities&sub=cushing-syndrome',
      badge: 'Endokrin',
    },
    {
      label: 'Adrenal Yetmezlik & HPA Stres Steroidi (Panhipopitüitarizm · Hipofiz Apopleksisi 100 mg IV!)',
      href: '#arac=comorbidities&sub=adrenal-insufficiency',
      badge: 'Endokrin',
    },
    {
      label: 'Hipotiroidizm (Santral Hipotiroidide Serbest T4 & Hidrokortizon Önceliği)',
      href: '#arac=comorbidities&sub=hypothyroidism',
      badge: 'Endokrin',
    },
    {
      label: 'Diabetes İnsipidus — AVP Eksikliği / Direnci (Akut Post-TSS DDAVP 0,5–2 µg & Kaçak Poliüri)',
      href: '#arac=comorbidities&sub=diabetes-insipidus',
      badge: 'Endokrin',
    },
    {
      label: 'Hipernatremi (Post-TSS Akut Santral Diabetes İnsipidus & DDAVP Yönetimi)',
      href: '#arac=comorbidities&sub=hypernatremia',
      badge: 'Elektrolit',
    },
    {
      label: 'Hiponatremi (Post-TSS 5–10. Gün Gecikmiş SIADH & Güvenli Na⁺ Düzeltmesi)',
      href: '#arac=comorbidities&sub=hyponatremia',
      badge: 'Elektrolit',
    },
    {
      label: 'Kalp Yetersizliği — HFpEF (Akromegalik Konsantrik LVH & Diyastolik Disfonksiyon)',
      href: '#arac=comorbidities&sub=heart-failure-hfpef',
      badge: 'KVS',
    },
    {
      label: 'Santral Hava Yolu Obstrüksiyonu (Akromegali Subglottik / Laringeal Darlık Yönetimi)',
      href: '#arac=comorbidities&sub=central-airway-obstruction',
      badge: 'Solunum',
    },
    {
      label: 'Akut Hava Yolu Obstrüksiyonu Acil Protokolü (Zor Hava Yolu · Unutulan Boğaz Tamponu)',
      href: '#arac=emergencies&sub=airway-obstruction',
      badge: 'Acil',
    },
    {
      label: 'Adrenal Kriz Acil Protokolü (Hipofiz Apopleksisi & Panhipopitüitarizm Kurtarma)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil',
    },
    {
      label: 'Hidrokortizon Protokolü (Apopleksi & Panhipopitüitarizm 100 mg IV Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Remifentanil Protokolü (TSS Öksürüksüz Ekstübasyon & Hızlı Görme Muayenesi)',
      href: '#tedavi=remifentanil',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Katznelson L, Laws ER Jr, Melmed S, et al; Endocrine Society. Acromegaly: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2014;99(11):3933–3951 & Giustina A et al. Multidisciplinary management of acromegaly: A consensus. Rev Endocr Metab Disord. 2020;21(4):667–678.',
      type: 'guideline',
      note: 'Akromegalide zor hava yolu, OUA (%60–80), akromegalik kardiyomiyopati/LVH, preoperatif somatostatin analogları ve transsfenoidal cerrahi sonrası endokrin izlem.',
    },
    {
      citation:
        'Rajasekaran S, Vanderpump M, Baldeweg S, et al. UK guidelines for the management of pituitary apoplexy. Clin Endocrinol (Oxf). 2011;74(1):9–20 & Prete A, Corsello SM, Salvatori R. Current best practice in the management of patients after pituitary surgery. Ther Adv Endocrinol Metab. 2017;8(3):33–48.',
      type: 'guideline',
      note: 'Hipofiz apopleksisinde acil 100 mg IV Hidrokortizon önceliği, post-TSS trifazik DI/SIADH (5–10. gün hiponatremi) ve panhipopitüitarizm yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Cottrell JE, Patel P. Cottrell and Patel’s Neuroanesthesia (7th Ed.) — Anesthesia for Pituitary Surgery & Acromegaly.',
      type: 'textbook',
      note: 'Subglottik darlıkta küçük ETT, radyal arter öncesi Allen testi, nazal adrenalin hipertansif piki, sayılı boğaz tamponu, N₂O/CPAP pnömosefali yasağı ve ICA kanaması yönetimi.',
    },
  ],
};
