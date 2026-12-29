import { ComorbidityDefinition } from '../../types/comorbidities';

export const subarachnoidHemorrhage: ComorbidityDefinition = {
  id: 'subarachnoid-hemorrhage',
  name: 'Subaraknoid Kanama — aSAH (Anevrizmal SAH, Vazospazm / DCI & İnsidental Anevrizma Yönetimi)',
  englishName:
    'Subarachnoid Hemorrhage (Aneurysmal SAH — aSAH & Unruptured Cerebral Aneurysm) — AHA/ASA 2023 Guidelines, Pre- vs Post-Securement Opposite BP Targets (SBP < 160 vs Euvolemia + Induced HTN), Nimodipine Continuation, Neurogenic Takotsubo/Long-QT, CSW vs SIADH & Flow-Diverter DAPT',
  shortCode: 'Subaraknoid Kanama (SAH)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler'],
  isOrphan: false,
  aliases: [
    'Subaraknoid Kanama',
    'Subarachnoid Hemorrhage',
    'SAH',
    'SAK',
    'aSAH',
    'Serebral Anevrizma',
    'İntrakraniyal Anevrizma',
    'Serebral Vazospazm',
    'Gecikmiş Serebral İskemi',
    'DCI',
    'Nimodipin',
    'Serebral Tuz Kaybı',
    'CSW',
    'Flow Diverter',
  ],
  tags: [
    { label: 'İki Zıt Dönem: Güvencesiz Anevrizma = SKB < 160 (TMP Koru!) · Güvenceli / DCI (3–14. Gün) = Övolemi + İndüklenmiş HT!', tone: 'rose' },
    { label: 'Oral Nimodipin (60 mg q4h · 21 Gün) ASLA KESİLMEZ! · Eski “Triple-H” Hipervolemi TERK EDİLDİ (AHA 2023)!', tone: 'amber' },
    { label: 'CSW vs SIADH (%30–50 Hiponatremi): Sıvı Kısıtlama ✕ (Vazospazm Yapar!) → İzotonik / %3 NaCl!', tone: 'indigo' },
    { label: 'Nörojenik Takotsubo & Uzun QT (Torsades!) · Akım Yönlendirici DAPT (ASRA!) · ULTRA: Rutin TXA ✕', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'AHA/ASA 2023 aSAH Kılavuzu (Stroke 2023) · ULTRA Trial (Lancet 2021) · Stoelting’s 8e · Miller’s 10e',
  summary:
    'Anevrizmal Subaraknoid Kanama (aSAH), intrakraniyal sakküler anevrizma rüptürüyle subaraknoid boşluğa yüksek basınçlı arteriyel kanama olup yüksek mortalite ve çoklu sistemik komplikasyon (nörojenik Takotsubo kardiyomiyopatisi, uzun QT, nörojenik pulmoner ödem, serebral tuz kaybı — CSW, akut hidrosefali ve 3.–14. günler arası serebral vazospazm/gecikmiş serebral iskemi — DCI!) ile seyreder. (Kliplenme/koillenme cerrahisinin kendi prosedür protokolü portalın Prosedürler modülündedir.) Komorbidite ve nöro-anestezi yönetiminde altı kural hayat kurtarır: (1) İKİ ZIT HEMODİNAMİK DÖNEM vardır — anevrizma güvenceye alınmadan önce yeniden kanamayı önlemek için transmural basınç (TMP = MAP − KİB) kontrol edilir (pürüzsüz SKB < 160 mmHg, ani EVD aşırı drenajı ✕!); anevrizma kliplenip/koillendikten sonra ise (3.–14. gün vazospazm/DCI penceresi!) eski “Triple-H” hipervolemi terk edilip ÖVOLEMİ + semptomatik DCI’da İNDÜKLENMİŞ HİPERTANSİYON uygulanır; (2) Oral/enteral NİMODİPİN (60 mg 4 saatte bir, 21 gün — Sınıf I!) mortaliteyi azaltan tek ilaçtır ve ameliyat sabahı ASLA kesilmez; (3) %50–80 EKG değişikliği, uzun QT (Torsades!) ve %10–20 nörojenik Takotsubo/pulmoner ödem görülür → yatak başı TTE yap, QT uzatan ilaçlardan kaçın; (4) Hiponatremide (CSW vs SIADH) körlemesine sıvı kısıtlama hipovolemiyle ölümcül vazospazm tetikler → %0,9 NaCl / %3 NaCl; (5) Akut aSAH’de (ilk 21 gün–3 ay) elektif non-nöroşirürjik cerrahi ertelenir ve nöroaksiyel MUTLAK ✕; akım yönlendirici (flow-diverter) stentte 3–6 ay DAPT (ASRA 2025!) kesilmez; (6) AHA/ASA 2023 (ULTRA çalışması) artık rutin TXA önermez.',
  redFlagBanner: {
    title: 'SUBARAKNOİD KANAMA (aSAH) 5 MUTLAK ANESTEZİ TUZAĞI — İKİ ZIT TANSİYON DÖNEMİ, NİMODİPİN KESİLMESİ, CSW SIVI KISITLAMA FELAKETİ, UZUN QT / TAKOTSUBO VE STENT DAPT',
    message:
      '1) İKİ ZIT TANSİYON KURALI: GÜVENCEYE ALINMAMIŞ (KLİPLENMEMİŞ) ANEVRİZMADA SKB > 160 mmHg VE ANİ EVD BOŞALTMASI (TMP ↑) ÖLÜMCÜL YENİDEN KANAMA YAPAR! GÜVENCEYE ALINMIŞ ANEVRİZMADA (3.–14. GÜN VAZOSPAZM/DCI!) İSE HİPOTANSİYON VE HİPOVOLEMİ KATASTROFİK İNME YAPAR → ÖVOLEMİ + İNDÜKLENMİŞ HİPERTANSİYON! 2) ORAL / NG NİMODİPİN (60 mg q4h) ASLA KESİLMEZ VE ASLA IV VERİLMEZ (HİPOTANSİYONDA 30 mg q2h BÖL!). 3) HİPONATREMİDE (SEREBRAL TUZ KAYBI — CSW!) KÖRLEMESİNE SIVI KISITLAMA = HİPOVOLEMİ + ÖLÜMCÜL SEREBRAL VAZOSPAZM! (%0,9 NaCl / %3 NaCl + FLUDROKORTİZON!) 4) aSAH’DE %50–80 EKG BOZUKLUĞU, UZUN QT (TORSADES!) VE NÖROJENİK TAKOTSUBO / PULMONER ÖDEM VARDIR — YATAK BAŞI TTE YAP, QT UZATAN İLAÇLARDAN KAÇIN! 5) AKUT aSAH’DE NÖROAKSİYEL MUTLAK ✕, SÜKSİNİLKOLİN ✕ (HEMİPAREZİ / KİB ↑), ESKİ TRİPLE-H HİPERVOLEMİ ✕, RUTİN TXA ✕ (ULTRA!) VE AKIM YÖNLENDİRİCİ STENT DAPT’I KESİLMEZ!',
  },
  cockpitHighlights: [
    {
      label: 'İki Zıt Tansiyon Fazı',
      value: 'Pre-Klip < 160 · DCI = İndüklenmiş HT',
      detail: 'Güvencesiz anevrizmada HT piki & aşırı EVD boşaltma ✕! Güvenceli + DCI (3–14. gün): Övolemi + Noradrenalin HT!',
      tone: 'rose',
    },
    {
      label: 'Nimodipin & AHA 2023',
      value: 'Nimodipin Devam · Triple-H ✕ · TXA ✕',
      detail: '60 mg q4h oral/NG (ASLA IV verme!) mortaliteyi azaltır. Hipervolemi (akciğer ödemi!) ve rutin TXA (ULTRA) terk edildi!',
      tone: 'amber',
    },
    {
      label: 'CSW Hiponatremi & Kalp',
      value: 'Sıvı Kısıtlama ✕ · Uzun QT · TTE!',
      detail: 'CSW’de sıvı kısıtlama vazospazm yapar → %0,9/%3 NaCl! Nörojenik Takotsubo & uzun QT (Ondansetron/Droperidol dikkat!).',
      tone: 'indigo',
    },
    {
      label: 'Stent DAPT & İnsidental',
      value: 'Flow-Diverter DAPT · Nöroaksiyel ✕',
      detail: 'Akut aSAH’de spinal/epidural ✕! Akım yönlendirici stentte 3–6 ay DAPT (ASRA 2025!). İnsidental anevrizmada SKB pikini önle!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Transmural Basınç Gradyanı (TMP = MAP − KİB) — Güvencesiz Anevrizmanın Fiziği: Kliplenmemiş veya koillenmemiş rüptüre bir anevrizma duvarındaki gerilim, damar içi basınç (MAP) ile dış basınç (KİB) arasındaki farka eşittir. İki durum TMP’yi aniden fırlatıp ölümcül yeniden kanama (%70+ mortalite!) yapar: (1) Laringoskopi/ağrı/ekstübasyon kaynaklı ani MAP sıçraması (SKB > 160) ve (2) KİB’in aniden düşürülmesi (aşırı hızlı EVD drenajı veya agresif Mannitol!).',
    'Serebral Vazospazm & Gecikmiş Serebral İskemi — DCI (3.–14. Günler, Pik 7.–10. Gün!): Subaraknoid boşluktaki oksihemoglobin yıkımı nitrik oksit (NO) tüketimi ve endotelin-1 artışıyla proksimal serebral arterlerde şiddetli vazospazma ve mikrovasküler tromboza yol açar. Hastaların ~%30’unda yeni fokal defisit/bilinç kaybıyla DCI gelişir. AHA/ASA 2023: profilaktik hipervolemi (“Triple-H”) faydasız ve akciğer ödemi/kardiyak yüklenme nedeniyle zararlıdır → standart tedavi ÖVOLEMİ + Oral Nimodipin + semptomatik DCI’da İNDÜKLENMİŞ HİPERTANSİYONDUR!',
    'Nörojenik Stressed Miyokard (Takotsubo), Uzun QT & Nörojenik Pulmoner Ödem: Rüptür anındaki masif santral sempatik fırtına, koroner tıkanıklık olmaksızın miyokartta kontraksiyon bandı nekrozu, apikal/bazal balonlaşma (EF düşüşü!), dev negatif T dalgaları, belirgin QTc uzaması (Torsades de Pointes!) ve nörojenik pulmoner ödem oluşturur.',
    'Serebral Tuz Kaybı (CSW) vs SIADH (%30–50 Hiponatremi): Beyin natriüretik peptid (BNP) artışıyla böbrekten masif Na⁺ ve su kaybı gelişen CSW, görünüşte SIADH’ye benzer (ikisinde de idrar Na⁺ > 40 ve idrar ozmolalitesi > 100!) ancak CSW HİPOVOLEMİKTİR! Hiponatremide sıvı kısıtlamak hipovolemiyi derinleştirerek ölümcül serebral vazospazm ve inme tetikler → tedavide daima izotonik/hipertonik salinle övolemi korunur!',
  ],
  severityClassification: {
    title: 'aSAH Evreleri / İnsidental Anevrizma Durumuna Göre Non-Nöroşirürjik Cerrahi Triyajı',
    rows: [
      {
        stage: 'Akut Güvenceye Alınmamış aSAH (İlk 24–72 Saat · Rüptüre Kliplenmemiş / Koillenmemiş)',
        criteria:
          'Aktif yeniden kanama tehdidi, yüksek KİB/hidrosefali, olası nörojenik Takotsubo ve uzun QT.',
        anestheticImplication:
          'TÜM ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİLER MUTLAK KONTRENDİKE! Acil müdahalede: NÖROAKSİYEL MUTLAK ✕, indüksiyon öncesi arter hattı, pürüzsüz SKB < 160 (Nikardipin/Esmolol), ani EVD boşaltma ✕, yatak başı TTE ve QT uzatan ajan ✕!',
      },
      {
        stage: 'Güvenceye Alınmış aSAH — Vazospazm / DCI Penceresi (3.–21. Günler · Nimodipin Altında)',
        criteria:
          'Anevrizma kliplenmiş veya koillenmiş, ancak aktif vazospazm/DCI, CSW hiponatremi ve hidrosefali riski sürüyor.',
        anestheticImplication:
          'Elektif cerrahiyi ≥ 1–3 ay (vazospazm penceresi bitimine!) ERTELE! Zorunlu/acil cerrahide: Nimodipin KESİLMEZ, ÖVOLEMİ + bazal/indüklenmiş yüksek MAP (hipotansiyon MUTLAK ✕!), %0,9 NaCl (sıvı kısıtlama ✕!), normokapni ve Nöro-YBÜ!',
      },
      {
        stage: 'Endovasküler Akım Yönlendirici (Flow-Diverter / Stent-Koilli) Anevrizma (< 3–6 Ay · DAPT Altında)',
        criteria:
          'Pipeline/stent nedeniyle zorunlu Aspirin + Klopidogrel/Prasugrel/Tikagrelor tedavisi.',
        anestheticImplication:
          'Yüksek kanama riskli elektif cerrahiyi ≥ 3–6 ay ERTELE! Nöroşirürji/Girişimsel onayı olmadan DAPT ASLA kesilmez (ölümcül serebral stent trombozu!) ve ASRA 2025 gereği nöroaksiyel MUTLAK ✕!',
      },
      {
        stage: 'Rüptüre Olmamış Küçük/Stabil İnsidental Anevrizma (< 7 mm) veya Tam İyileşmiş Eski aSAH (> 3–6 Ay)',
        criteria:
          'Takip edilen rüptüre olmamış anevrizma veya tam iyileşmiş, şantsız/stabil eski SAH.',
        anestheticImplication:
          'Elektif cerrahiye alınır. Ana odak: entübasyon/ekstübasyon hipertansif pikini (SKB < 140–150 — Remifentanil/Esmolol!) ve şiddetli Valsalva/ıkınmayı önlemek (obstetrikte ağrısız epidural Valsalva HT pikini önlediği için tercih edilebilir!).',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İki Zıt Dönemi Asla Karıştırma: Güvencesiz = SKB < 160 (TMP Koru!) · Güvenceli / DCI = Övolemi + İndüklenmiş HT!',
      content:
        'Anevrizma henüz kliplenmemiş/koillenmemişse SKB > 160 mmHg (laringoskopi/ekstübasyon piki!) ve ani KİB düşüşü (aşırı EVD boşaltma!) yeniden kanama yapar → Nikardipin/Esmolol ile pürüzsüz SKB < 160 (ancak SKB < 110–120 hipotansiyon ✕!). Anevrizma güvenceye alındıktan sonra (3.–14. günler) ise amaç beyin kan akımını yüksek tutmaktır: eski “Triple-H” hipervolemi yerine ÖVOLEMİ + semptomatik DCI’da Noradrenalin/Fenilefrin ile basamaklı indüklenmiş hipertansiyon uygulanır!',
    },
    {
      number: 2,
      title: 'Oral / Enteral NİMODİPİN (60 mg q4h × 21 Gün) ASLA Kesilmez ve ASLA IV Verilmez!',
      content:
        'AHA/ASA 2023 Sınıf I kanıtına göre oral/NG Nimodipin aSAH’de nörolojik iyileşmeyi artıran ve mortaliteyi azaltan tek farmakolojik ajandır! Ameliyat sabahı mutlaka verilir; intraoperatif hipotansiyon yaparsa kesmek yerine dozu 2 saatte bir 30 mg’a bölünür ve vazopresörle MAP desteklenir. Nimodipin kapsül içeriği yanlışlıkla IV enjekte edilirse ani kardiyak arrest yapar (yalnızca oral/NG)!',
    },
    {
      number: 3,
      title: 'Serebral Tuz Kaybı (CSW) vs SIADH: SAH Hiponatremisinde KÖRLEMESİNE Sıvı Kısıtlama MUTLAK ✕!',
      content:
        'aSAH hastalarının %30–50’sinde hiponatremi (Na⁺ < 135) gelişir. CSW hipovolemik olduğu için sıvı kısıtlamak serebral vazospazm ve inme oranını dramatik biçimde artırır! Yalnızca izotonik %0,9 NaCl veya semptomatik/dirençli hiponatremide %3 Hipertonik Salin (± Fludrokortizon) ile övolemi ve Na⁺ 135–145 korunur (%5 Dekstroz ve hipo-ozmolar RL ✕!).',
    },
    {
      number: 4,
      title: 'Nörojenik Takotsubo, Uzun QT (Torsades!) & Pulmoner Ödem: Yatak Başı TTE Yap · QT Uzatan Ajan ✕!',
      content:
        'aSAH’de EKG’de derin T negatiflikleri, ST değişiklikleri ve belirgin QTc uzaması (> 480–500 ms) çok sıktır → yatak başı TTE ile sol ventrikül EF ve duvar hareketleri değerlendirilir (nörojenik Takotsubo düşük EF’de aşırı sıvı yüklenmesi pulmoner ödemi patlatır!). QTc uzunsa Ondansetron yüksek doz, Droperidol, Haloperidol ve Amiodaron’dan kaçınılır; K⁺ > 4,0 ve Mg²⁺ > 2,0 mEq/L tutulur!',
    },
    {
      number: 5,
      title: 'AHA/ASA 2023 Güncellemesi: Rutin TXA ✕ (ULTRA Trial) · Nöroaksiyel ✕ · Süksinilkolin ✕ · Stent DAPT Devam!',
      content:
        'ULTRA çalışması (Lancet 2021) erken kısa süreli TXA’nın fonksiyonel sonucu iyileştirmediğini gösterdiğinden artık rutin TXA önerilmez. Akut aSAH’de nöroaksiyel (spinal/epidural) anestezi herniasyon ve TMP artışı (yeniden kanama!) nedeniyle MUTLAK ✕; hemiparezi/uzun yatışta Süksinilkolin ✕ (Rokuronyum + sağlam koldan TOF!). Akım yönlendirici stent (flow diverter) varsa DAPT (Aspirin + P2Y₁₂) Nöroşirürji/Girişimsel onayı olmadan ASLA kesilmez!',
    },
    {
      number: 6,
      title: 'Normokapni (PaCO₂ 35–40), Normotermi (< 37,5 °C), Glukoz 110–180 & EVD Tragus Güvenliği!',
      content:
        'Vazospazm penceresinde agresif hipokapni (< 32 mmHg) serebral vazokonstriksiyonu şiddetlendirip DCI/inme yapar → kesin normokapni (PaCO₂ 35–40 mmHg)! Ateş (> 37,5 °C) vazospazm ve nöron hasarını artırdığı için agresif soğutulur. Güvencesiz anevrizmada EVD varsa aşırı/hızlı BOS drenajından (TMP sıçraması → rüptür!) kaçınılır (drenaj eşiği genellikle 15–20 cmH₂O yüksek tutulur!).',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı — Güvencesiz Anevrizma (Pre-Klip / Pre-Koil)',
      direction: 'avoid_swing',
      target: 'Pürüzsüz SKB < 160 mmHg (İdeal 120–150 · MAP ≥ 65–70; ani HT piki ve hipotansiyon ✕!)',
      rationale: 'SKB > 160 transmural basıncı artırıp ölümcül yeniden kanama, hipotansiyon ise serebral iskemi yapar.',
    },
    {
      parameter: 'Kan Basıncı & Volüm — Güvenceli Anevrizma & Vazospazm / DCI (3.–14. Gün)',
      direction: 'up',
      target: 'ÖVOLEMİ (Hipervolemi ✕!) + Semptomatik DCI’da İndüklenmiş HT (Noradrenalin ile basamaklı +20% MAP / SKB 160–200)',
      rationale: 'AHA/ASA 2023: Övolemi + indüklenmiş hipertansiyon vazospastik damarlardan kollateral akımı korurken akciğer ödemini önler.',
    },
    {
      parameter: 'Arteryel CO₂ (PaCO₂) & QTc / Elektrolitler',
      direction: 'stable',
      target: 'Kesin Normokapni (PaCO₂ 35–40 mmHg) · K⁺ > 4,0 · Mg²⁺ > 2,0 · Na⁺ 135–145 mEq/L',
      rationale: 'Hipokapni vazospazmı ağırlaştırır; K⁺/Mg²⁺ koruması aSAH kaynaklı uzun QT’de Torsades de Pointes’i önler.',
    },
    {
      parameter: 'Sıcaklık, Glukoz & Hemoglobin',
      direction: 'stable',
      target: 'Sıcaklık < 37,5 °C (Ateş ✕!) · Glukoz 110–180 mg/dL · Hb ≥ 8–9 g/dL (DCI’da ≥ 9–10)',
      rationale: 'Ateş ve anemi vazospastik/iskemik beyinde O₂ sunum-tüketim dengesini bozar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Sıvı Kısıtlaması (aSAH Hiponatremisinde) & Eski “Triple-H” Profilaktik Hipervolemi / Hipotonik Sıvılar',
        detail: 'Sıvı kısıtlaması CSW’de hipovolemiyle ölümcül vazospazm/inme yapar; profilaktik hipervolemi ise nörojenik pulmoner ödemi tetikler; %5 Dekstroz/RL ödemi ve hiponatremiyi ağırlaştırır!',
        alternative: 'İzotonik %0,9 NaCl (veya hiponatremide %3 Hipertonik Salin) ile kesin ÖVOLEMİ!',
      },
      {
        agent: 'Sodyum Nitroprusid & Nitrogliserin (Pre-Klip SKB Kontrolü İçin) & IV Nimodipin Enjeksiyonu',
        detail: 'Nitroprusid/NTG serebral vazodilatasyonla KİB’i artırır; Nimodipin kapsülünün yanlışlıkla IV verilmesi ani kardiyak arreste yol açar!',
        alternative: 'IV Nikardipin, Klevidipin veya Esmolol; Nimodipin YALNIZCA oral/NG!',
      },
      {
        agent: 'QTc Uzatan İlaçlar (Yüksek Doz Ondansetron, Droperidol, Haloperidol, Amiodaron — QTc > 480–500 ms İse)',
        detail: 'aSAH kaynaklı otonom repolarizasyon bozukluğu zemininde ölümcül Torsades de Pointes tetikler!',
        alternative: 'PONV’de Propofol TIVA + Deksametazon/düşük doz Metoklopramid; MgSO₄ ile K⁺/Mg²⁺ optimizasyonu',
      },
      {
        agent: 'Akut aSAH’de Spinal / Epidural Anestezi, Rutin TXA (ULTRA Trial!) & Hemiparezide Süksinilkolin',
        detail: 'Dural ponksiyon KİB’i aniden düşürüp TMP artışıyla anevrizmayı rüptüre eder; rutin TXA faydasızdır; Süksinilkolin hiperkalemi/KİB artışı yapar!',
        alternative: 'Propofol TIVA + Rokuronyum (sağlam koldan TOF!) + pürüzsüz hemodinamik kontrol',
      },
    ],
    caution: [
      {
        agent: 'Agresif Hiperventilasyon (PaCO₂ < 32 mmHg — Özellikle 3.–14. Gün Vazospazm Penceresinde!)',
        detail: 'Serebral vazokonstriksiyonu şiddetlendirerek DCI ve serebral enfarktüsü doğrudan tetikler.',
        alternative: 'Kesin normokapni (PaCO₂ 35–40 mmHg); yalnızca akut herniasyonda kısa süreli geçici 28–32',
      },
      {
        agent: 'Ani / Aşırı EVD BOS Drenajı (Güvencesiz Anevrizmada!)',
        detail: 'KİB’in hızla düşmesi transmural basıncı (MAP − KİB) fırlatarak anevrizmayı yeniden rüptüre eder!',
        alternative: 'Güvencesiz anevrizmada EVD seviyesini yüksek tut (15–20 cmH₂O) ve yavaş, kontrollü drenaj yap',
      },
    ],
    preferred: [
      {
        agent: 'Oral / Enteral Nimodipin (60 mg q4h · Hipotansiyonda 30 mg q2h) + İzotonik %0,9 NaCl ile Övolemi',
        detail: 'aSAH’de mortalite ve DCI’yı azaltan kanıta dayalı Sınıf I temel tedavidir!',
      },
      {
        agent: 'Pre-Klip: IV Nikardipin / Esmolol (SKB < 160) · Post-Klip DCI: Noradrenalin / Fenilefrin (İndüklenmiş HT)',
        detail: 'İki zıt evrenin hemodinamik gereksinimini anlık, titre edilebilir biçimde karşılar.',
      },
      {
        agent: 'Propofol TIVA + Remifentanil + Rokuronyum/Sugammadeks + K⁺ / Mg²⁺ Optimizasyonu',
        detail: 'Entübasyon/ekstübasyon HT pikini sıfırlar, QT güvenlidir ve ekstübasyonda berrak nörolojik değerlendirme sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Oral / NG Nimodipin (60 mg 4 Saatte Bir — İlk 21 Gün!)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM (ASLA IV VERME!)',
        timing: 'Sabah ve 4 saatte bir kesintisiz; hipotansiyonda 30 mg 2 saatte bir bölünür',
        rationale: 'Kesilmesi serebral vazospazm ve gecikmiş serebral iskemi (DCI) riskini ciddi artırır.',
      },
      {
        drugClass: 'DAPT — Aspirin + Klopidogrel / Prasugrel / Tikagrelor (Flow-Diverter / Stent-Koilli Anevrizma)',
        action: 'individualize',
        actionLabel: 'GİRİŞİMSEL / NÖROŞİRÜRJİ ONAYSIZ KESME! · ASRA 2025 NÖROAKSİYEL ✕',
        timing: 'İlk 3–6 ay elektif cerrahi ertelenir; acilde DAPT kesilmeden genel anestezi',
        rationale: 'Erken DAPT kesilmesi ölümcül intrakraniyal stent trombozu ve masif inme yapar!',
      },
      {
        drugClass: 'Antiepileptikler (Nöbet Öyküsü Varsa Levetirasetam) & Fludrokortizon (CSW)',
        action: 'continue',
        actionLabel: 'DEVAM',
        timing: 'Sabah dozları kesintisiz sürdürülür',
        rationale: 'Nöbet anevrizma yeniden kanamasını ve KİB’i tetikler; Fludrokortizon CSW’de Na⁺ kaybını azaltır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Güvenceye Alınmamış Rüptüre aSAH veya İlk 21 Gün Aktif Vazospazm / DCI Penceresi',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF NON-NÖROŞİRÜRJİK CERRAHİLERİ MUTLAK ERTELE (≥ 1–3 Ay)',
      detail: 'Yeniden kanama, vazospazm/DCI ve nörojenik kardiyopulmoner instabilite geçene kadar elektif cerrahiye girilmez.',
    },
    {
      condition: 'Yeni Akım Yönlendirici (Flow-Diverter) / Stent-Koilli Anevrizma (< 3–6 Ay · DAPT Altında)',
      decision: 'defer',
      decisionLabel: 'YÜKSEK KANAMA RİSKLİ ELEKTİF CERRAHİYİ ≥ 3–6 AY ERTELE',
      detail: 'Stent endotelizasyonu tamamlanmadan P2Y₁₂ inhibitörünün kesilmesi ölümcül serebral tromboz yapar.',
    },
    {
      condition: 'Rüptüre Olmamış Küçük Stabil İnsidental Anevrizma veya Tam İyileşmiş Eski aSAH (> 3–6 Ay)',
      decision: 'proceed',
      decisionLabel: 'SKB PİKİ (< 140–150) & VALSALVA KONTROLÜYLE DEVAM',
      detail: 'Pürüzsüz entübasyon/ekstübasyon (Remifentanil/Esmolol), normokapni ve normal volümle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'İlk ve en kritik soru: “Anevrizma güvenceye alındı mı (klip/koil/stent), rüptürden bu yana kaç gün geçti (3.–14. gün vazospazm/DCI penceresi!) ve Hunt-Hess / WFNS derecesi nedir?”',
        'Yeni konfüzyon/fokal defisit (DCI!), Nimodipin saatleri, EVD drenaj ayarı, flow-diverter DAPT öyküsü ve dispne/hipoksi (nörojenik pulmoner ödem!) değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        '12-Derivasyon EKG (QTc süresi > 480–500 ms?, ST-T değişiklikleri!), hs-cTn ve anormallik varsa yatak başı TTE (nörojenik Takotsubo / LV EF!) ile akciğer grafisi.',
        'Serum Na⁺ (CSW hiponatremi!), K⁺, Mg²⁺ (Torsades koruması!), Hb, koagülasyon, kan şekeri ve güncel TCD (transkraniyal Doppler vazospazm hızları!) / Beyin BT.',
      ],
      optimizationAndConsults: [
        'DCI penceresinde veya flow-diverter DAPT altında Nöroşirürji / Girişimsel Nöroradyoloji ile hedeflenen MAP aralığı ve antiplatelet yönetimi yazılı netleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Akut/subakut aSAH’de NÖROAKSİYEL MUTLAK ✕! Propofol TIVA (QT güvenli!) + Remifentanil + Rokuronyum/Sugammadeks altın standarttır (insidental rüptüre olmamış küçük anevrizmada obstetrik ağrısız epidural Valsalva HT pikini önlediği için bireyselleştirilebilir!).',
      ],
      monitoringAndAccess: [
        'İndüksiyon ÖNCESİ İnvaziv Arter Hattı (anlık SKB/MAP kontrolü!), 5-derivasyon EKG (QTc ve aritmi!), sağlam koldan TOF, saatlik idrar çıkışı, çekirdek sıcaklık ve seri AKG (Na⁺, K⁺, PaCO₂, Hb, glukoz!). EVD varsa tragus hizası sıfırlanır (pre-klip yüksek eşik!).',
      ],
      airwayManagement: [
        'Laringoskopi hipertansif pikini tamamen sıfırlayan derin Remifentanil/Esmolol/IV Lidokain destekli video laringoskopi (Süksinilkolin ✕ → Rokuronyum!).',
      ],
      inductionAndMaintenance: [
        'Pre-klip evrede Nikardipin/Esmolol ile pürüzsüz SKB < 160; post-klip/DCI evresinde ise Noradrenalin/Fenilefrin ile övolemik yüksek/bazal MAP! QTc uzunsa Ondansetron yüksek doz/Droperidol’den kaçınılır.',
      ],
      ventilationFluidPosition: [
        'Kesin normokapni (PaCO₂ 35–40 mmHg — vazospazmda hipokapni ✕!), SpO₂ ≥ %95, yalnızca izotonik %0,9 NaCl (veya hiponatremide %3 NaCl; övolemi — ne sıvı kısıtlama ne eski hipervolemi!), sıcaklık < 37,5 °C ve glukoz 110–180 mg/dL!',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz, hipertansif piksiz, tam geri dönüşlü (TOF > 0,9) ekstübasyon ve uyanır uyanmaz fokal nörolojik muayene (DCI taraması!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Vazospazm penceresinde (ilk 14–21 gün) Nöro-YBÜ izlemi: saatlik nörolojik muayene, TCD takibi, 4 saatte bir oral/NG Nimodipin, seri serum Na⁺ (CSW!) ve ateş kontrolü (< 37,5 °C).',
      ],
      analgesiaStrategy: [
        'Parasetamol (ateş + ağrı kontrolü) + dikkatli titre kısa etkili opioid (NSAİİ’ler yeniden kanama riski nedeniyle ✕; ağır sedasyon DCI tanısını maskeler!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Post-op yeni konfüzyon, konuşma bozukluğu veya ekstremite güçsüzlüğü gelişirse derhal SEREBRAL VAZOSPAZM / DCI düşünülüp övolemi + indüklenmiş hipertansiyon + acil BT/BTA ve girişimsel kurtarma başlatılır!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'asah-csw-vs-siadh-table',
      title: 'aSAH Hiponatremisinde Hayati Ayrım: Serebral Tuz Kaybı (CSW) vs SIADH',
      badge: 'CSW vs SIADH',
      tone: 'indigo',
      items: [
        'Ortak Laboratuvar (İkisini Sadece İdrar Na⁺ ile Ayıramazsın!): Serum Na⁺ < 135, düşük serum ozmolalitesi, yüksek idrar ozmolalitesi (> 100) ve yüksek idrar Na⁺ (> 40 mEq/L)!',
        'Serebral Tuz Kaybı (CSW): HİPOVOLEMİK + yüksek idrar çıkışı (poliüri) + negatif sıvı dengesi + düşük CVP + yüksek üre/hematokrit! Sıvı kısıtlama ÖLÜMCÜL VAZOSPAZM YAPAR → Tedavi: %0,9 NaCl veya %3 Hipertonik Salin + Fludrokortizon!',
        'SIADH: Övolemik (hafif hipervolemik), düşük-normal idrar çıkışı; yine de aktif aSAH vazospazm penceresinde (3.–14. gün!) sıvı kısıtlamasından kaçınılıp kontrollü %3 Hipertonik Salin ile övolemik düzeltme tercih edilir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İki Zıt aSAH Acili: (A) Pre-Klip Anevrizma Yeniden Kanaması vs (B) Post-Klip Semptomatik Serebral Vazospazm / DCI Krizi',
    subtitle: 'Anevrizmanın Güvence Durumuna Göre Zıt İlk 60 Saniye Müdahalesi',
    triggers: [
      'GÜVENCESİZ ANEVRİZMA: Laringoskopi/ekstübasyon HT piki (SKB > 160), öksürük veya aşırı hızlı EVD boşaltması',
      'GÜVENCELİ ANEVRİZMA (3.–14. GÜN): Hipovolemi (CSW sıvı kısıtlaması!), hipotansiyon, Nimodipin atlanması veya hipokapni',
    ],
    recognition: [
      'YENİDEN KANAMA (PRE-KLİP): Ani Cushing yanıtı, anizokori, ani KİB fırlaması ve EVD’den parlak kırmızı taze kan gelmesi!',
      'VAZOSPAZM / DCI (3.–14. GÜN): Yeni fokal hemiparezi, afazi, uykuya meyil/konfüzyon (BT’de yeni kanama veya hidrosefali olmadan!)',
    ],
    immediateSteps: [
      '1. (A) YENİDEN KANAMA (GÜVENCESİZ ANEVRİZMA) İSE: Derhal IV Nikardipin/Esmolol ile SKB’yi 120–140 mmHg’ye (MAP 65–75) kontrollü indir, Propofol bolusuyla derinleştir, baş 30° yukarı + geçici PaCO₂ 28–32 + %3 Hipertonik Salin/Mannitol ver, EVD’yi kontrollü açık tut ve ACİL BEYİN BT + ACİL KLİPLEME/KOİLLEME aktive et!',
      '2. (B) SEMPTOMATİK VAZOSPAZM / DCI (GÜVENCELİ ANEVRİZMA, 3.–14. GÜN) İSE: Önce kanama/hidrosefaliyi BT ile hızla dışla, kesin ÖVOLEMİ (%0,9 NaCl) sağla, NORADRENALİN / FENİLEFRİN ile İNDÜKLENMİŞ HİPERTANSİYON başlat (MAP’ı bazalin %20 üstüne / SKB 160–200 mmHg’ye basamaklı titre et — nörolojik defisit açılana kadar!), oral/NG Nimodipin’i sürdür ve PaCO₂’yi 38–42 mmHg tut!',
      '3. DİRENÇLİ DCI & TORSADES KURTARMA: İndüklenmiş HT’ye yanıtsız DCI’da acil Girişimsel Nöroradyoloji (intraarteriyel Verapamil / Milrinon / balon anjiyoplasti)! Uzun QT’de Torsades gelişirse derhal IV MgSO₄ 2 g + defibrilasyon + overdrive pacing!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypertension',
    portalEmergencyLabel: 'Perioperatif Hipertansif Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Anevrizmanın güvence durumu (pre-klip vs klip/koil/flow-diverter) ve rüptürden geçen gün (3.–14. gün DCI penceresi!) teyit edildi',
    'Pre-klip fazda SKB < 160 (Nikardipin/Esmolol, Nitroprusid ✕, aşırı EVD drenajı ✕); güvenceli DCI fazında ÖVOLEMİ + indüklenmiş HT planlandı',
    'Oral/NG Nimodipin (60 mg q4h) kesilmeden verildi (ASLA IV verme!); akım yönlendirici stent varsa DAPT (ASRA 2025!) kesilmedi',
    'EKG (QTc > 480–500 ms → QT uzatan ajan ✕, K⁺ > 4 / Mg²⁺ > 2!) + yatak başı TTE (nörojenik Takotsubo!) kontrol edildi',
    'CSW hiponatremisinde sıvı kısıtlaması yasaklandı (%0,9 / %3 NaCl ile övolemi!), kesin normokapni (PaCO₂ 35–40), ateş < 37,5 °C ve akut aSAH’de nöroaksiyel yasağı uygulandı',
  ],
  contextualLinks: [
    {
      label: 'İntraparankimal Hemoraji — İPH / İKH (Spontan Kanama · SKB 130–140 & Reversal)',
      href: '#arac=comorbidities&sub=intraparenchymal-hemorrhage',
      badge: 'Nöroloji',
    },
    {
      label: 'Serebral Arteriovenöz Malformasyonlar — AVM (NPPB, Gamma Knife & HHT)',
      href: '#arac=comorbidities&sub=arteriovenous-malformations',
      badge: 'Nöroloji',
    },
    {
      label: 'Subdural Hematom — Akut & Kronik SDH (Nöroaksiyel Yasağı & N₂O Pnömosefali)',
      href: '#arac=comorbidities&sub=subdural-hematoma',
      badge: 'Nöroloji',
    },
    {
      label: 'İntrakraniyal Epidural Hematom — EDH (Akut KİBAS & Herniasyon)',
      href: '#arac=comorbidities&sub=epidural-hematoma',
      badge: 'Nöroloji',
    },
    {
      label: 'Takotsubo Kardiyomiyopatisi (aSAH’de %10–20 Nörojenik Stressed Miyokard!)',
      href: '#arac=comorbidities&sub=takotsubo-cardiomyopathy',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Uzun QT Sendromu (aSAH Repolarizasyon Bozukluğu & Torsades Koruması)',
      href: '#arac=comorbidities&sub=long-qt-syndrome',
      badge: 'Ritim',
    },
    {
      label: 'Nikardipin Protokolü (Güvencesiz Anevrizmada SKB < 160 Kontrolü)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Norepinefrin Protokolü (Vazospazm / DCI’da İndüklenmiş Hipertansiyon)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Sodyum Bozuklukları & Hipertonik Salin Protokolü (CSW vs SIADH Yönetimi)',
      href: '#tedavi=sodium',
      badge: 'İlaç',
    },
    {
      label: 'Magnezyum Sülfat Protokolü (Uzun QT / Torsades Koruması)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
    {
      label: 'Milrinon Protokolü (Refrakter Serebral Vazospazm / DCI Destek Tedavisi)',
      href: '#tedavi=milrinone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Hoh BL, Ko NU, Amin-Hanjani S, et al. 2023 Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage: A Guideline From the American Heart Association/American Stroke Association (AHA/ASA). Stroke. 2023;54(7):e314-e370.',
      type: 'guideline',
      note: 'Oral Nimodipin Sınıf I, eski Triple-H hipervolemisinin terk edilip övolemi + indüklenmiş HT’ye geçilmesi, rutin TXA’nın kaldırılması ve CSW/DCI yönetimi.',
    },
    {
      citation:
        'Post R, Germans MR, Tjerkstra MA, et al. (ULTRA Trial). Ultra-early tranexamic acid after subarachnoid haemorrhage: a randomised controlled trial. Lancet. 2021;397(10269):112-118.',
      type: 'trial',
      note: 'n=955: aSAH’de erken kısa süreli TXA tedavisinin 6 aylık klinik sonucu iyileştirmediğini kanıtlayan dönüm noktası RKÇ.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Subarachnoid Hemorrhage & Cerebral Aneurysms.',
      type: 'textbook',
      note: 'Transmural basınç gradyanı (TMP = MAP − KİB), nörojenik Takotsubo/uzun QT, CSW vs SIADH ayrımı, EVD eşiği ve insidental anevrizmada non-nöroşirürjik anestezi ilkeleri.',
    },
  ],
};
