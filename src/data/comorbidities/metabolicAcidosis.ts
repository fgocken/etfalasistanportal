import { ComorbidityDefinition } from '../../types/comorbidities';

export const metabolicAcidosis: ComorbidityDefinition = {
  id: 'metabolic-acidosis',
  name: 'Metabolik Asidoz (HAGMA / GOLDMARK, NAGMA, Winters Entübasyon Tuzağı & BICAR-ICU)',
  englishName: 'Metabolic Acidosis',
  shortCode: 'Met. Asidoz · Winters & BICAR-ICU',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['kardiyovaskuler', 'endokrin_metabolik'],
  aliases: [
    'Metabolic Acidosis',
    'Metabolik Asidoz',
    'HAGMA',
    'NAGMA',
    'Yüksek Anyon Açıklı Metabolik Asidoz',
    'Normal Anyon Açıklı Metabolik Asidoz',
    'Hiperkloremik Asidoz',
    'Laktik Asidoz',
    'GOLDMARK',
    'Winters Formülü',
    'BICAR-ICU',
    'Sodyum Bikarbonat',
    'DKA',
    'Ketoasidoz',
    'PRIS',
    'Propofol İnfüzyon Sendromu',
    'Stewart SID',
    'Renal Tübüler Asidoz',
    'RTA',
  ],
  tags: [
    {
      label: 'Entübasyon Tuzağı (Winters): Yüksek Dakika Ventilasyonunu Koru! RSI Apnesi = Ani pH < 6,9 Arresti!',
      tone: 'rose',
    },
    {
      label: 'pH < 7,20: Vazopresör Direnci · Miyokard Depresyonu · PVR ↑ (Sağ Kalp!) · Hiperkalemi · Koagülopati',
      tone: 'amber',
    },
    {
      label: 'BICAR-ICU (pH ≤ 7,20 + AKIN 2–3 ABH): %4,2 NaHCO₃ 125–250 mL/30 dk (Hedef pH ≥ 7,30 · Yeterli MV Şart!)',
      tone: 'indigo',
    },
    {
      label: 'GOLDMARK (PRIS · Laktat · DKA · Toksik Alkol) vs NAGMA (%0,9 SF SID ↓ · Diyare · RTA) · Albümin Düzeltmeli AG',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'BICAR-ICU Lancet 2018 · SSC 2021 · ADA DKA 2024 · Stoelting’s 8e',
  summary:
    'Primer HCO₃⁻ kaybı veya uçucu olmayan asit birikimiyle pH < 7,35 gelişen metabolik asidoz; pH < 7,20 altında katekolamin reseptör duyarsızlığı, miyokard depresyonu, pulmoner vazokonstriksiyon (PVR artışı), hiperkalemi ve koagülopati yaratarak yüksek perioperatif mortalite taşır. Anestezi güvenliği; ağır kompansatuvar takipneli hastada RSI apnesi ve yetersiz ventilatör ayarının tetiklediği ani asidemik arrestten kaçınmaya (Winters hedef PaCO₂), HAGMA (GOLDMARK/PRIS) ile NAGMA (%0,9 SF hiperkloremisi) ayrımına, kanıta dayalı BICAR-ICU bikarbonat kullanımına ve altta yatan doku hipoperfüzyonu/kök nedenin tedavisine dayanır.',
  redFlagBanner: {
    title: 'Metabolik Asidozda 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Ölümcül entübasyon ve Winters kompansasyon tuzağı: Ağır metabolik asidozda (ör. DKA, sepsis, laktik asidoz; HCO₃⁻ < 10–12 mEq/L) hasta çok yüksek dakika ventilasyonuyla (Winters: beklenen PaCO₂ = 1,5 × HCO₃⁻ + 8 ± 2) hayatta kalır; RSI sırasında uzamış apne veya entübasyon sonrası rutin 12–14/dk ventilatör ayarı PaCO₂’yi hızla fırlatarak dakikalar içinde pH < 6,9 kardiyak arreste yol açar — mümkünse entübasyonu ertele, şartsa hızlı/apnesiz teknik ve hastanın pre-entübasyon yüksek dakika ventilasyonunu birebir koru! 2) pH < 7,20 kardiyovasküler ve koagülasyon çöküşü: Ağır asidemi α/β-adrenerjik katekolamin reseptörlerini duyarsızlaştırarak derin vazopresör direnci (Vazopressin asidemide daha iyi korunur!), miyokard depresyonu, PVR artışı (sağ kalp yetmezliği!), hiperkalemi ve Faktör aktivite düşüşüyle koagülopati ("Ölümcül Elmas") yaratır. 3) Albümin düzeltmeli anyon açığı (HAGMA / GOLDMARK) ve PRIS uyanıklığı: Hipoalbüminemi gerçek anyon açığını gizler — daima Düzeltilmiş AG = Ölçülen AG + 2,5 × (4 − Albümin [g/dL]) hesapla; HAGMA’da laktat (Tip A hipoperfüzyon vs Tip B ilaç/PRIS!), keton, üremi, salisilat ve toksik alkolleri (ozmolar açık > 10 mOsm/kg) tara; yüksek doz uzun süreli Propofol alan YBÜ/ameliyat hastasında açıklanamayan laktik asidoz + rabdomiyoliz + Brugada paterni = Propofol İnfüzyon Sendromu (PRIS — Propofolü DERHAL kes!). 4) Sodyum bikarbonatta kanıta dayalı sınır (BICAR-ICU 2018): Organik laktik asidoz veya DKA’da (pH ≥ 7,0) rutin NaHCO₃ mortaliteyi azaltmaz; aksine CO₂ üretimiyle paradoksal intraselüler/BOS asidozu, iCa²⁺ düşüşü, hipokalemi, hipernatremi ve sıvı yükü yapar. BICAR-ICU protokolü (pH ≤ 7,20 + AKIN 2–3 ABH: %4,2 NaHCO₃ 125–250 mL / 30 dk, hedef pH ≥ 7,30), ağır NAGMA (diyare/RTA) ve seçili toksikolojide (TCA/salisilat) — ancak MUTLAKA yeterli CO₂ atılımı (dakika ventilasyonu) sağlanabiliyorsa — etkilidir. 5) Elektif erteleme ve hiperkloremik %0,9 SF tuzağı: Akut açıklanamayan metabolik asidoz veya pH < 7,30 (özellikle laktat > 2–4 mmol/L veya HCO₃⁻ < 18 mEq/L) elektif cerrahiyi erteler; büyük hacimli %0,9 SF (Cl⁻ 154 mEq/L) Stewart güçlü iyon farkını (SID) düşürerek iyatrojenik hiperkloremik NAGMA ve renal vazokonstriksiyon yaptığından majör cerrahide dengeli kristaloidler tercih edilir.',
  },
  cockpitHighlights: [
    {
      label: 'Entübasyon & Winters',
      value: 'PaCO₂ = 1,5×HCO₃⁻ + 8 ± 2',
      detail: 'RSI apnesi & rutin ventilatör ayarı = ani pH < 6,9 arrest! Pre-entübasyon yüksek dakika ventilasyonunu koru!',
      tone: 'rose',
    },
    {
      label: 'pH < 7,20 Çöküşü',
      value: 'Katekolamin Direnci · PVR ↑',
      detail: 'Vazopressin asidemide daha etkili! Miyokard depresyonu · ↑K⁺ · Koagülopati (Ölümcül Elmas) · iCa²⁺ ↑',
      tone: 'amber',
    },
    {
      label: 'BICAR-ICU (Lancet 2018)',
      value: 'pH ≤ 7,20 + ABH → %4,2',
      detail: '125–250 mL %4,2 / 30 dk (Hedef pH ≥ 7,30 · Maks 500 mEq/24 sa) · Rutin laktik/DKA (≥ 7,0) ✕ · MV şart!',
      tone: 'indigo',
    },
    {
      label: 'HAGMA vs NAGMA',
      value: 'Düz. AG = AG + 2,5×(4−Alb)',
      detail: 'GOLDMARK (PRIS · Laktat · DKA · Ozmolar Açık) vs NAGMA (%0,9 SF SID ↓ · Diyare · RTA) · Elektif < 7,30 ERTELE',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'HAGMA (GOLDMARK · Düzeltilmiş AG · Delta/Delta) vs NAGMA (Stewart SID): Anyon açığı (AG = Na⁺ − [Cl⁻ + HCO₃⁻], normal 8–12 mEq/L) hipoalbüminemik cerrahi/YBÜ hastalarında albümin her 1 g/dL düştüğünde ~2,5 mEq/L yalancı düşük çıkar; bu nedenle mutlaka Albümin Düzeltmeli AG hesaplanır. Yüksek AG’de (HAGMA — GOLDMARK: Glikoller, Oksoprolin, L-laktat, D-laktat, Metanol, Aspirin, Renal yetmezlik, Ketoasidoz) ek olarak Delta/Delta oranı (ΔAG / ΔHCO₃⁻: < 1 eşlik eden NAGMA, > 2 eşlik eden metabolik alkaloz) gizli mikst bozuklukları yakalar. Normal AG’de (NAGMA — hiperkloremik) ise temel mekanizma GİS bikarbonat kaybı (diyare, üreteroenterostomi), renal tübüler asidoz (RTA) veya büyük hacimli %0,9 NaCl (Cl⁻ 154 mEq/L) infüzyonuna bağlı Stewart Güçlü İyon Farkı (SID) düşüşüdür.',
    'Ağır Asideminin Organ Etkileri (pH < 7,20) & İlaç İyonizasyonu: pH < 7,20 altına indiğinde kardiyak β₁ ve vasküler α₁-adrenerjik reseptörler katekolaminlere duyarsızlaşır (vazopresör direnci), intraselüler Ca²⁺ etkileşimi bozularak miyokard kontraktilitesi düşer, pulmoner vasküler direnç (PVR) keskin artarak sağ ventrikülü zorlar ve pıhtılaşma faktörlerinin (özellikle FVIIa/TF) aktivitesi çökerek koagülopati gelişir. Ayrıca asidemi oksihemoglobin eğrisini sağa kaydırır (Bohr etkisi), potasyumu hücre dışına iter (mineral/hiperkloremik asidozda belirgin, organik laktik/ketoasidozda daha az), lokal anesteziklerin nöron içine geçişini zorlaştırarak blok etkinliğini azaltır ve zayıf asit/baz anesteziklerin serbest fraksiyonunu değiştirir.',
    'Winters Solunum Kompansasyonu & Peri-Entübasyon Arrest Mekanizması: Ağır metabolik asidozda kemoreseptörler güçlü hiperpne (Kussmaul solunumu) ile PaCO₂’yi 15–22 mmHg bandına indirerek pH’yı hayatta kalınabilir sınırda tutar. Bu hastaya standart RSI uygulandığında yalnızca 45–60 saniyelik apne veya entübasyon sonrası rutin 12–14/dk (500 mL) ventilatör ayarı PaCO₂’yi aniden 40–50 mmHg’ye fırlatarak kan pH’sını 7,15’ten 6,85’e düşürür ve ani vazoplejik/bradikardik kardiyak arrest tetikler!',
    'NaHCO₃ Paradoksu & BICAR-ICU Kanıtı: IV NaHCO₃, H⁺ ile birleşip H₂CO₃ → H₂O + CO₂ oluşturur; hasta artan CO₂ yükünü akciğerden hızla atamıyorsa CO₂ hücre zarından ve kan-beyin bariyerinden kolayca geçerek paradoksal intraselüler ve BOS asidozu yaratır, ayrıca iCa²⁺’yı düşürüp hipernatremi ve volüm yükü yapar. BICAR-ICU (Lancet 2018) RKÇ’si genel YBÜ asidozunda rutin bikarbonatın faydasız olduğunu, ancak pH ≤ 7,20 + AKIN evre 2–3 akut böbrek hasarı (ABH) alt grubunda 28 günlük mortaliteyi (%63 → %46) ve RRT ihtiyacını anlamlı azalttığını kanıtlamıştır.',
  ],
  severityClassification: {
    title: 'Metabolik Asidoz Şiddeti, pH/Laktat Profili ve Perioperatif Karar Evrelemesi',
    rows: [
      {
        stage: 'Evre 1 — Hafif / Kompanse (pH 7,30–7,34 · HCO₃⁻ 18–21 mEq/L · Laktat < 2)',
        criteria:
          'Hemodinami stabil, laktat normal, etiyoloji net (ör. hafif kronik KBH veya hafif %0,9 SF hiperkloremisi).',
        anestheticImplication:
          'NEDENİ NETSE BİREYSELLEŞTİR. Elektif cerrahi öncesi altta yatan neden (böbrek/sıvı) değerlendirilir; dengeli kristaloid ve seri kan gazı ile ilerlenebilir.',
      },
      {
        stage: 'Evre 2 — Orta Şiddetli (pH 7,20–7,29 · HCO₃⁻ 12–17 mEq/L · Laktat 2–4)',
        criteria:
          'Belirgin takipne, artmış perfüzyon/sepsis/DKA/PRIS riski; katekolamin yanıtında azalma başlar.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! Acil kaynak kontrolü (iskemik bağırsak, sepsis, kanama) dışında elektif vakaya alınmaz; kök neden ve volüm/perfüzyon düzeltilir.',
      },
      {
        stage: 'Evre 3 — Ağır Asidemi (pH < 7,20 · HCO₃⁻ < 12 mEq/L · Laktat > 4)',
        criteria:
          'Kussmaul solunumu, derin vazopresör direnci, miyokard depresyonu, PVR artışı, hiperkalemi, koagülopati.',
        anestheticImplication:
          'YÜKSEK PERİ-ENTÜBASYON ARREST RİSKİ! Yalnızca hayat kurtarıcı acil cerrahide (kaynak kontrolü!) ilerlenir; Winters dakika ventilasyonunu koru, Vazopressin ekle, ABH varsa BICAR-ICU %4,2 NaHCO₃ ve acil RRT planla.',
      },
      {
        stage: 'Evre 4 — İntraoperatif Özel Krizler (PRIS · Toksik Alkol · Masif Kanama / Mezenter İskemi)',
        criteria:
          'Propofol infüzyonunda artan laktat + rabdomiyoliz + Brugada (PRIS); yüksek ozmolar açık (> 10 mOsm/kg — metanol/etilen glikol); ağır şok.',
        anestheticImplication:
          'ACİL ÖZGÜL TEDAVİ! PRIS’te Propofolü DERHAL kes; toksik alkolde Fomepizol/Etanol + Acil Hemodiyaliz; mezenter iskemi/kanamada gecikmeden cerrahi kaynak kontrolü!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Entübasyon Öncesi Winters Kuralı: Yüksek Dakika Ventilasyonunu Asla Düşürme!',
      content:
        'Ağır metabolik asidozlu hastada (HCO₃⁻ < 10–12 mEq/L, pH < 7,20) kesin endikasyon yoksa (hava yolu kaybı, tükenme, acil cerrahi) sırf kan gazı için entübasyondan kaçın (NIV/HFNC köprü düşün!). Entübasyon zorunluysa: (1) İndüksiyon öncesi hemodinamiyi ve gerekirse ABH’de BICAR-ICU bikarbonatını optimize et, (2) Apne süresini minimize et (nazal yüksek akım apnoik oksijenasyon + deneyimli operatör, spontan solunumu koruyan teknik/uyanık veya çok hızlı RSI), (3) Entübe eder etmez ventilatörü hastanın pre-entübasyon yüksek dakika ventilasyonuna (ör. 24–30/dk solunum hızı, Winters hedef PaCO₂’yi koruyacak şekilde!) ayarla ve 10–15 dk içinde AKG doğrula!',
    },
    {
      number: 2,
      title: 'Albümin Düzeltmeli AG (GOLDMARK) + Delta/Delta + Ozmolar Açık + PRIS Taraması',
      content:
        'Her metabolik asidozda Düzeltilmiş AG = Ölçülen AG + 2,5 × (4 − Albümin) hesapla. HAGMA’da laktat (Tip A: şok, sepsis, mezenter/ekstremite iskemisi, karbonmonoksit/siyanür vs Tip B: adrenalin, metformin, linezolid, tiamin eksikliği, karaciğer yetmezliği, PRIS!), keton (DKA, alkolik/açlık ketoasidozu — SGLT-2 inhibitöründe öglisemik DKA!) ve ozmolar açığı (> 10 mOsm/kg → metanol/etilen glikol/propilen glikol) tara. Yüksek doz (> 4–5 mg/kg/sa) veya uzun süreli (> 48 sa) Propofol alan hastada açıklanamayan HAGMA + yüksek CK/miyoglobin + lipemi + sağ prekordiyal ST elevasyonu (Brugada benzeri) = PRIS (Propofolü anında kes!).',
    },
    {
      number: 3,
      title: 'Sodyum Bikarbonatta Kanıta Dayalı Seçim (BICAR-ICU) & CO₂/iCa²⁺ Güvenliği',
      content:
        'Laktik asidozda (ABH yokken) ve DKA’da (pH ≥ 7,0) rutin NaHCO₃ önerilmez; asıl tedavi perfüzyon/kaynak kontrolü veya insülindir. BICAR-ICU (Lancet 2018) uyarınca pH ≤ 7,20 + AKIN 2–3 ABH varlığında %4,2 NaHCO₃ 125–250 mL (62,5–125 mEq) 30 dk’da IV (hedef pH ≥ 7,30; 24 saatte maks 1.000 mL %4,2 = 500 mEq) mortalite ve RRT’yi azaltır. Ayrıca ağır NAGMA (diyare/RTA) ve seçili toksikolojide (TCA, salisilat) endikedir. Her NaHCO₃ uygulamasında yeterli dakika ventilasyonu (CO₂ atılımı!) sağlanmalı, iCa²⁺ ve K⁺ düşüşü izlenmeli ve Kalsiyumla ASLA aynı hattan verilmemelidir.',
    },
    {
      number: 4,
      title: 'pH < 7,20 Vazopresör Direncinde Vazopressin Ekle & Sağ Ventrikülü Koru',
      content:
        'Ağır asidemi α₁/β₁ katekolamin reseptörlerini duyarsızlaştırırken V₁ vazopressin reseptörleri göreceli korunur; yüksek doz Noradrenaline yanıtsız asidemik şokta erken Vazopressin (0,01–0,04 IU/dk) eklenmesi perfüzyon basıncını daha etkin toparlar. Asidoz PVR’yi keskin artırdığından sağ ventrikül yetmezliği veya pulmoner HT hastasında ek hipoksi, hiperkapni ve aşırı sıvı yükünden titizlikle kaçınılır.',
    },
    {
      number: 5,
      title: 'İyatrojenik Hiperkloremik NAGMA’yı Önle: Majör Cerrahide Dengeli Kristaloid Seç',
      content:
        'Büyük hacimli %0,9 NaCl (Cl⁻ 154 mEq/L, SID = 0) infüzyonu plazma güçlü iyon farkını düşürerek iyatrojenik hiperkloremik NAGMA, renal arteriyoler vazokonstriksiyon ve ABH riskini artırır. Hipokloremik alkaloz, ağır hiponatremi veya hiperkalsemi dışındaki majör resüsitasyonlarda dengeli tamponlu kristaloidler (İsolyte-S, Plasma-Lyte, uygun vakada Ringer Laktat) tercih edilir.',
    },
    {
      number: 6,
      title: 'Lokal Anestezik & İlaç Farmakolojisi Etkileşimlerini Yönet',
      content:
        'Asidemik dokuda zayıf baz olan lokal anestezikler daha fazla iyonize olduğu için sinir zarından geçişi azalır (blok etkinliği düşer) ancak sistemik dolaşımda proteine bağlanmaları azalarak serbest fraksiyonu ve LAST (lokal anestezik sistemik toksisitesi) eşiği düşer! Aynı şekilde ağır asidoz indüksiyon/opioid depresyonunu ve hiperkalemi/koagülopatiyi derinleştirdiğinden Etomidat/Ketamin titre indüksiyon ve erken kan ürünü/Faktör IV (iCa²⁺) desteği gerekir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Arteriyel pH & BICAR-ICU Hedefi',
      direction: 'up',
      target: 'pH ≥ 7,30 (Elektif ≥ 7,30–7,35 · Ağır Krizde İlk Hedef > 7,20)',
      rationale:
        'pH < 7,20 altında katekolamin direnci, miyokard depresyonu, PVR artışı ve koagülopati keskin biçimde hızlanır.',
    },
    {
      parameter: 'Dakika Ventilasyonu & Winters PaCO₂',
      direction: 'avoid_swing',
      target: 'PaCO₂ = 1,5 × HCO₃⁻ + 8 ± 2 (Entübasyon Öncesi Hızı Koru!)',
      rationale:
        'Ağır asidozda entübasyon sonrası PaCO₂’nin aniden 40 mmHg’ye yükselmesi pH’yı çökertip dakikalar içinde kardiyak arrest yapar.',
    },
    {
      parameter: 'Perfüzyon Basıncı & Vazopresör Seçimi',
      direction: 'stable',
      target: 'OAB ≥ 65 mmHg · Dirençte Erken Vazopressin (0,01–0,04 IU/dk)',
      rationale:
        'Asidemide α₁-adrenerjik yanıt azalırken V₁ reseptör yanıtı daha iyi korunur; doku hipoperfüzyonunun kırılması Tip A laktik asidozun tek kesin tedavisidir.',
    },
    {
      parameter: 'Laktat Klirensi & Elektrolit Dengesi',
      direction: 'down',
      target: 'Laktat Düşüş Trendi · K⁺ 3,5–5,0 (DKA ≥ 3,3!) · iCa²⁺ ≥ 1,10',
      rationale:
        'Asidemi düzeldikçe K⁺ hızla hücre içine geri döner (özellikle DKA’da ani hipokalemi!); NaHCO₃ uygulaması ise iCa²⁺’yı düşürür.',
    },
    {
      parameter: 'Plazma Klorür & Sıvı Dengesi (SID)',
      direction: 'stable',
      target: 'Cl⁻ < 110 mEq/L · Dengeli Kristaloid Tercihi',
      rationale:
        'Aşırı %0,9 NaCl yüklemesi hiperkloremik NAGMA ve renal vazokonstriksiyonu ağırlaştırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Ağır Metabolik Asidozda Rutin/Düşük Dakika Ventilasyonlu RSI & Uzamış Apne',
        detail:
          'Kompansatuvar hiperpneyi aniden kesmek PaCO₂’yi fırlatıp saniyeler-dakikalar içinde pH < 6,9 vazoplejik/bradikardik arreste yol açar.',
        alternative: 'Entübasyonu yalnız mutlak endikasyonda yap; yüksek dakika ventilasyonunu entübasyon anında hemen sürdür.',
      },
      {
        agent: 'Yetersiz Ventilasyon Varken veya Organik Laktik/DKA (pH ≥ 7,0) Zemininde Rutin NaHCO₃ Bolusu',
        detail:
          'Açığa çıkan CO₂ atılamazsa paradoksal intraselüler/BOS asidozu gelişir; ayrıca iCa²⁺ düşer, hipernatremi ve volüm yükü artar.',
        alternative: 'Kök nedeni (perfüzyon, kaynak kontrolü, insülin) tedavi et; NaHCO₃’yi BICAR-ICU (pH ≤ 7,20 + ABH), ağır NAGMA veya toksikolojiyle sınırla.',
      },
      {
        agent: 'Propofol (PRIS Şüphesinde veya Uzun Süreli Yüksek Doz > 4–5 mg/kg/sa İnfüzyonda)',
        detail:
          'Mitokondriyal yağ asidi oksidasyonunu bloke ederek ölümcül PRIS (HAGMA + rabdomiyoliz + hiperkalemi + Brugada benzeri EKG + kardiyak arrest) yapar.',
        alternative: 'PRIS şüphesinde Propofolü DERHAL kes; Midazolam/Ketamin/Deksmedetomidin veya volatil ajana geç.',
      },
      {
        agent: 'Büyük Hacimli %0,9 NaCl (Hiperkloremik NAGMA & ABH Riskinde)',
        detail:
          '154 mEq/L klorür yükü Stewart SID’yi düşürerek metabolik asidozu ve renal vazokonstriksiyonu derinleştirir.',
        alternative: 'Majör cerrahi ve sepsis resüsitasyonunda dengeli tamponlu kristaloidler (İsolyte-S / Plasma-Lyte).',
      },
    ],
    caution: [
      {
        agent: 'Lokal Anestezikler (Asidemik Hastada Artmış LAST Riski)',
        detail:
          'Asidemi lokal anesteziklerin plazma proteinlerine bağlanmasını azaltarak serbest toksik fraksiyonu yükseltir ve serebral kan akımı artışıyla santral LAST eşiğini düşürür.',
        alternative: 'Lokal anestezik toplam dozunu azalt, USG kılavuzluğunda aspirasyonla uygula ve %20 Lipid Emülsiyonu hazır tut.',
      },
      {
        agent: 'Metformin, Linezolid, SGLT-2 İnhibitörleri ve Yüksek Doz Adrenalin İnfüzyonu',
        detail:
          'Metformin (ABH/kontrastta MALA), Linezolid (uzun kullanımda mitokondriyal laktik asidoz), SGLT-2 inhibitörleri (öglisemik DKA!) ve yüksek doz Adrenalin (β₂-aracılı Tip B laktat artışı!) laktik/ketoasidoz oluşturur.',
        alternative: 'SGLT-2 inhibitörlerini elektiften 3–4 gün önce, Metformini ABH/kontrast/majör cerrahide kes; Adrenalin kaynaklı Tip B laktatı perfüzyon bulgularıyla ayır.',
      },
      {
        agent: 'Standart Doz Propofol İndüksiyonu (Ağır pH < 7,20 Şokunda)',
        detail:
          'Asidemik miyokard depresyonu ve katekolamin direnci zemininde standart Propofol derin kardiyovasküler kollaps yapar.',
        alternative: 'Etomidat veya düşük doz titre Ketamin + hazır Noradrenalin ve Vazopressin.',
      },
    ],
    preferred: [
      {
        agent: 'Dengeli Tamponlu Kristaloidler (İsolyte-S · Plasma-Lyte) + Kök Neden Kontrolü',
        detail:
          'Hiperkloremik asidoz yaratmadan intravasküler hacmi ve doku perfüzyonunu restore ederek Tip A laktik asidozun gerçek çözümünü sağlar.',
      },
      {
        agent: 'Vazopressin (0,01–0,04 IU/dk — Asidemik Katekolamin Dirençli Şokta)',
        detail:
          'V₁ reseptörleri düşük pH’da adrenerjik reseptörlerden daha iyi korunduğundan yüksek doz Noradrenaline eklenerek hızlı hemodinamik toparlanma sunar.',
      },
      {
        agent: '%4,2 Sodyum Bikarbonat (BICAR-ICU: pH ≤ 7,20 + AKIN 2–3 ABH) & Acil CRRT / Hemodiyaliz',
        detail:
          'ABH eşlik eden ağır YBÜ asidemisinde %4,2 125–250 mL/30 dk (hedef pH ≥ 7,30) mortaliteyi azaltır; oligürik/anürik refrakter asidoz, MALA veya toksik alkollerde Acil HD/CRRT kesin tedavidir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'SGLT-2 İnhibitörleri (Empagliflozin, Dapagliflozin, Kanagliflozin)',
        action: 'hold',
        actionLabel: 'Ameliyattan 3–4 Gün Önce Kes',
        timing: 'Elektif cerrahiden 3 gün (Ertugliflozin 4 gün) önce kesilir',
        rationale:
          'Normal veya hafif yüksek kan şekeriyle (< 200–250 mg/dL) seyreden ölümcül öglisemik DKA (HAGMA!) tetikler; şüphede kan ketonu (β-hidroksibütirat) bakılır!',
      },
      {
        drugClass: 'Metformin',
        action: 'hold',
        actionLabel: 'ABH, Hipoksi, Sepsis veya Majör Cerrahide Kes',
        timing: 'Ameliyat günü (ABH/kontrast riskinde 24–48 sa önce) kesilir; böbrek normale dönünce başlanır',
        rationale:
          'Böbrek yetmezliği veya doku hipoperfüzyonunda ölümcül Metformin İlişkili Laktik Asidoza (MALA — acil HD gerektirir!) yol açar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Açıklanamayan Metabolik Asidoz, pH < 7,30, HCO₃⁻ < 18 mEq/L veya Laktat > 2–4 mmol/L',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele',
      detail:
        'Yüksek perioperatif şok, peri-entübasyon arrest, aritmi ve mortalite göstergesidir; yalnızca kaynak kontrolü gerektiren yaşam/organ kurtarıcı acil cerrahilerde (mezenter iskemi, nekrotizan enfeksiyon, aktif kanama) eş zamanlı resüsitasyonla ilerlenir.',
    },
    {
      condition: 'Stabil Kronik Hafif Metabolik Asidoz (pH 7,30–7,34 · Laktat Normal · Kronik KBH / RTA)',
      decision: 'individualize',
      decisionLabel: 'Bireyselleştir (Dengeli Sıvı · Seri AKG · K⁺ İzlemi)',
      detail:
        'Altta yatan kronik neden stabil ve laktat normalse elektif cerrahi bireyselleştirilebilir; %0,9 SF yüklemesinden ve hipoventilasyondan kaçınılır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Kök Neden & Aciliyet Triyajı: Sepsis, bağırsak/ekstremite iskemisi, gizli kanama, DKA/öglisemik DKA (SGLT-2!), alkol/toksik alkol alımı, kronik diyare, ABH/KBH, Metformin/Linezolid/Propofol kullanımını sorgula. Kussmaul solunumu (yüksek dakika ventilasyonu!), solunum kası yorgunluğu ve perfüzyon bulgularını (kapiller dolum, beneklenme, oligüri) değerlendir.',
      ],
      diagnosticsAndLabs: [
        'Tam AKG & Asit-Baz Paneli: pH, PaCO₂ (Winters kontrolü!), HCO₃⁻, baz açığı (BE), laktat, Na⁺, K⁺, Cl⁻, doğrudan iCa²⁺, albümin (Düzeltilmiş AG!), kan şekeri ve keton (β-hidroksibütirat), BUN/kreatinin/eGFR. Açıklanamayan HAGMA’da ölçülen − hesaplanan plazma ozmolalitesi (ozmolar açık > 10 = toksik alkol!), PRIS şüphesinde CK/miyoglobin/trigliserid ve 12-derivasyon EKG!',
      ],
      optimizationAndConsults: [
        'Acil Cerrahi Öncesi Hızlı Optimizasyon: Kaynak kontrolü gerektiren acil hastada cerrahiyi gereksiz geciktirmeden dengeli kristaloid resüsitasyonu, Noradrenalin ± Vazopressin, kan/koagülasyon hazırlığı ve pH ≤ 7,20 + ABH varsa BICAR-ICU %4,2 NaHCO₃ ile nefrolog/CRRT koordinasyonu yapılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hemodinami-Koruyucu Genel Anestezi: Ağır metabolik asidozda (pH < 7,25) nöroaksiyel sempatik blokaj derin şok yapabileceğinden ve asidemide LAST riski arttığından genellikle dikkatle titre edilmiş genel anestezi tercih edilir. PRIS şüphesinde Propofol kesinlikle kullanılmaz.',
      ],
      monitoringAndAccess: [
        'İnvaziv Arteriyel Kateter, SVK & Seri AKG: pH < 7,30 veya laktat > 2–4 mmol/L olan tüm majör/acil vakalarda indüksiyon öncesi arteriyel kateter (her 30–60 dk pH, PaCO₂, laktat, K⁺, iCa²⁺, KŞ!), çok lümenli SVK (vazopresör + ayrı hattan bikarbonat/kalsiyum) ve Foley sonda şarttır.',
      ],
      airwayManagement: [
        'Apnesiz / Hızlı Entübasyon & Pre-Entübasyon Dakika Ventilasyonu: Entübasyon sırasında apne süresi en aza indirilir (yüksek akım nazal apnoik O₂ + deneyimli ilk geçiş); Roküronyum 1,2 mg/kg tercih edilir (asidemi + hiperkalemi zemininde Süksinilkolin riskli!). Entübasyon anında ventilatör hemen yüksek dakika ventilasyonuna (Winters PaCO₂ hedefi!) alınır.',
      ],
      inductionAndMaintenance: [
        'Titre İndüksiyon & Vazopressin Hazırlığı: Etomidat veya düşük doz Ketamin ile titre indüksiyon yapılır; yüksek doz Noradrenaline dirençli pH < 7,20 şokunda erken Vazopressin (0,01–0,04 IU/dk) eklenir. Koagülopatiye karşı normotermi (≥ 36,5 °C) ve iCa²⁺ ≥ 1,10 mmol/L korunur.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon & Sıvı Disiplini: Akciğer koruyucu tidal hacim (6–8 mL/kg IBW) ile birlikte yüksek solunum frekansı (oto-PEEP gelişmeyecek şekilde!) kullanılarak PaCO₂ düşük (Winters hedefinde) tutulur. Resüsitasyonda büyük hacimli %0,9 SF yerine dengeli kristaloidler (İsolyte-S/Plasma-Lyte) seçilir.',
      ],
      emergenceAndExtubation: [
        'Ekstübasyon Erteleme Kuralı: pH < 7,25–7,30, yükselen laktat, yüksek vazopresör ihtiyacı veya ağır kompansatuvar solunum iş yükü sürüyorsa ekstübasyon yapılmaz — hasta mekanik ventilasyonda YBÜ’ye devredilir!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'YBÜ Takibi & Seri Laktat/K⁺ İzlemi: Orta-ağır metabolik asidozlu hastalar YBÜ’de seri AKG, laktat klirensi, saatlik idrar ve elektrolit takibiyle izlenir; asidemi düzeldikçe K⁺’nın hızla hücre içine dönüp ani hipokalemi yapabileceği unutulmaz.',
      ],
      analgesiaStrategy: [
        'Solunum Kompansasyonunu Korumak: Spontan soluyan hastada aşırı opioid sedasyonu kompansatuvar takipneyi baskılayıp ani fatal asidemiye yol açar; multimodal analjezi (parasetamol, uygun rejyonaller) ve yakın solunum/EtCO₂ izlemi gerekir (ABH/hipoperfüzyonda NSAİİ ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Acil RRT & İlaç Gözden Geçirme: Oligürik/anürik refrakter asidemi (pH < 7,15–7,20), MALA veya toksik alkol zehirlenmesinde acil CRRT/hemodiyaliz başlatılır. SGLT-2 inhibitörleri ve Metformin yalnızca hasta tamamen stabil, oral alımı açık ve böbrek fonksiyonları normale döndüğünde yeniden başlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'metabolic-acidosis-formulas-goldmark',
      title: 'Hızlı Formüller (Winters · Düzeltilmiş AG · Delta/Delta) & GOLDMARK Özeti',
      badge: 'AKG Formülleri',
      tone: 'indigo',
      items: [
        'Winters Formülü (Beklenen Solunum Kompansasyonu): Beklenen PaCO₂ = (1,5 × HCO₃⁻) + 8 ± 2 mmHg. Ölçülen PaCO₂ beklenenden yüksekse eşlik eden respiratuvar asidoz (solunum yorgunluğu / yetersiz ventilatör!), düşükse eşlik eden respiratuvar alkaloz (sepsis/salisilat) vardır.',
        'Albümin Düzeltmeli Anyon Açığı: Düzeltilmiş AG = [Na⁺ − (Cl⁻ + HCO₃⁻)] + 2,5 × (4 − Albümin [g/dL]). Hipoalbüminemi düzeltilmezse ağır laktik/ketoasidoz gözden kaçar!',
        'GOLDMARK (HAGMA): G = Glikoller (etilen/propilen glikol · ozmolar açık ↑), O = Oksoprolin (kronik parasetamol + malnütrisyon), L = L-laktat (Tip A hipoperfüzyon vs Tip B metformin/adrenalin/PRIS/linezolid), D = D-laktat (kısa bağırsak), M = Metanol (görme kaybı · ozmolar açık ↑), A = Aspirin/salisilat (mikst resp. alkaloz!), R = Renal yetmezlik (üremi), K = Ketoasidoz (DKA · SGLT-2 öglisemik DKA · alkolik).',
        'NAGMA (Hiperkloremik — Normal AG): Büyük hacimli %0,9 NaCl (Stewart SID ↓), diyare/pankreas-safra fistülü (İdrar AG negatif), Tip 1/2/4 RTA (İdrar AG pozitif), üreteroenterostomi.',
      ],
      note: 'Otomatik Winters, Albümin Düzeltmeli AG, Delta/Delta ve Stewart SID analizi için aşağıdaki Yatak Başı AKG Analizi aracını kullanabilirsiniz.',
    },
    {
      id: 'metabolic-acidosis-bicar-icu-pris',
      title: 'BICAR-ICU (Lancet 2018) NaHCO₃ Protokolü & PRIS Kırmızı Bayrağı',
      badge: 'YBÜ & Kanıt',
      tone: 'amber',
      items: [
        'BICAR-ICU Protokolü (pH ≤ 7,20 + AKIN Evre 2–3 ABH): %4,2 Sodyum Bikarbonat 125–250 mL (= 62,5–125 mEq → 6–12,5 ampul %8,4 + eşit hacim steril su) 30 dk’da IV; hedef arter pH ≥ 7,30 (24 saatte maks 1.000 mL %4,2 = 500 mEq). Genel ABH’siz laktik asidozda mortalite faydası yoktur.',
        'NaHCO₃ 4 Yan Etki Kontrolü: (1) Yeterli dakika ventilasyonu (CO₂ atılımı!) olmadan verme, (2) iCa²⁺ düşüşünü izle ve ayrı hattan destekle, (3) K⁺ düşüşünü takip et, (4) Oligürik/anürik hastada 100–150 mEq Na⁺ yükü akut akciğer ödemi/hipernatremi yapar — RRT hazırla!',
        'PRIS (Propofol İnfüzyon Sendromu): Yüksek doz (> 4–5 mg/kg/sa) veya > 48 saat Propofol infüzyonunda açıklanamayan HAGMA + yüksek CK/rabdomiyoliz + hiperkalemi + lipemi + sağ prekordiyal ST elevasyonu (Brugada paterni) → Propofolü DERHAL kes, destek/CRRT/ECMO başlat!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Ağır Asidemik Şok (pH < 7,15), Peri-Entübasyon Arrest & PRIS Krizi',
    subtitle:
      'Vazopresöre dirençli şok, entübasyon sonrası ani pH çöküşü veya Propofol İnfüzyon Sendromu (PRIS) yönetimi',
    triggers: [
      'Ağır metabolik asidozda (HCO₃⁻ < 10–12) RSI sırasında uzamış apne veya entübasyon sonrası düşük dakika ventilasyonu',
      'Kontrolsüz sepsis, mezenter iskemi, masif kanama, DKA, MALA veya toksik alkol zehirlenmesi',
      'Yüksek doz / uzun süreli Propofol infüzyonuna bağlı PRIS gelişimi',
    ],
    recognition: [
      'Hemodinamik / EKG: Yüksek doz Noradrenaline yanıtsız derin hipotansiyon, bradikardi/AV blok, geniş QRS, sağ prekordiyal ST elevasyonu (PRIS Brugada paterni!), PEA veya VF',
      'Kan Gazı / Laboratuvar: Arteriyel pH < 7,15–7,20, hızla yükselen PaCO₂ (Winters hedefinin üzerinde!), laktat > 4–8 mmol/L, K⁺ ≥ 6,0 mEq/L, derin koagülopati',
    ],
    immediateSteps: [
      '1. DAKİKA VENTİLASYONUNU DERHAL ARTIR + PRIS ŞÜPHESİNDE PROPOFOLÜ KES: Entübe hastada ventilatör frekansını ve dakika ventilasyonunu oto-PEEP yapmadan derhal artırarak PaCO₂’yi Winters hedefine çek (EtCO₂ değil AKG PaCO₂ doğrula!). PRIS bulgusu varsa Propofolü anında durdur!',
      '2. VAZOPRESSİN + KALSİYUM + SEÇİLİ %4,2 NaHCO₃: Katekolamin dirençli şokta derhal Vazopressin (0,01–0,04 IU/dk) ekle, iCa²⁺ < 1,0 mmol/L ise ayrı hattan IV Kalsiyum ver! pH ≤ 7,15–7,20 + ABH (BICAR-ICU) veya eşlik eden ağır hiperkalemi/peri-arrest varsa yeterli ventilasyon altında 125–250 mL %4,2 (veya 50–100 mEq %8,4) NaHCO₃ yavaş IV uygula (Kalsiyumla ayrı hat!)!',
      '3. KÖK NEDEN & ACİL RRT / ECMO: Cerrahi kaynak kontrolünü (iskemi/kanama) geciktirme; oligürik/anürik refrakter asidoz, MALA, toksik alkol veya ağır PRIS’te derhal Acil CRRT / Hemodiyaliz (dirençli kardiyojenik kollapsta VA-ECMO) devreye al!',
    ],
    portalEmergencyHref: '#tedavi=sodium-bicarbonate',
    portalEmergencyLabel: 'Sodyum Bikarbonat & BICAR-ICU Hesaplayıcı Protokolünü Aç',
  },
  quickChecklist: [
    'AKG’de pH, PaCO₂ (Winters: 1,5 × HCO₃⁻ + 8 ± 2!), HCO₃⁻, laktat, Albümin Düzeltmeli AG ve Delta/Delta hesaplandı',
    'Elektif erteleme eşiği kontrol edildi (akut pH < 7,30, HCO₃⁻ < 18 veya laktat > 2–4 = elektif ertele; acil kaynak kontrolünde resüsitasyonla ilerle)',
    'Entübasyon şartsa apne süresi minimize edildi ve ventilatör hastanın pre-entübasyon yüksek dakika ventilasyonuna (Winters) ayarlandı',
    'SGLT-2 (öglisemik DKA!), Metformin (MALA!), Linezolid ve Propofol (PRIS!) taranıp kesildi; majör resüsitasyonda %0,9 SF yerine dengeli kristaloid seçildi',
    'pH < 7,20 katekolamin direnci için Vazopressin ve ayrı hattan IV Kalsiyum hazırlandı; NaHCO₃ yalnız BICAR-ICU (pH ≤ 7,20 + ABH) / NAGMA / toksikoloji ve yeterli MV ile planlandı',
    'İnvaziv arteriyel kateterle her 30–60 dk AKG/laktat/K⁺/iCa²⁺ takibi ve asidemi düzelirken gelişebilecek hipokalemi izlemi kuruldu',
  ],
  contextualLinks: [
    {
      label: 'Yatak Başı AKG Analizi (Winters · Albümin Düzeltmeli AG · GOLDMARK · Delta/Delta · SID)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Sodyum Bikarbonat Protokolü & BICAR-ICU Hesaplayıcısı (%4,2 / %8,4 · CO₂ & Na⁺ Yükü)',
      href: '#tedavi=sodium-bicarbonate',
      badge: 'Hesaplayıcı',
    },
    {
      label: 'Metabolik Alkaloz (Zıt Metabolik Spektrum · Klor-Duyarlı/Dirençli & Sitrat Alkalozu)',
      href: '#arac=comorbidities&sub=metabolic-alkalosis',
      badge: 'Renal',
    },
    {
      label: 'Hiperkalemi (Asidemik K⁺ Şifti & Acil Membran Stabilizasyonu)',
      href: '#arac=comorbidities&sub=hyperkalemia',
      badge: 'Renal',
    },
    {
      label: 'Diabetes Mellitus (DKA · SGLT-2 Öglisemik DKA & K⁺ < 3,3 İnsülin Yasağı)',
      href: '#arac=comorbidities&sub=diabetes-mellitus',
      badge: 'Endokrin',
    },
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Asidoz + Hipotermi + Koagülopati + Hipokalsemi)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil',
    },
    {
      label: 'Sağ Kalp Yetersizliği (Asidemi Kaynaklı PVR Artışı & Sağ Ventrikül Koruması)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'Kardiyak',
    },
    {
      label: 'Vazopressin Protokolü (pH < 7,20 Katekolamin Dirençli Şokta V₁ Desteği)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Asidemik Şokta Titrasyon & Kombinasyon)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (PRIS — Propofol İnfüzyon Sendromu Laktik Asidoz Uyarısı)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Jaber S, Paugam C, Futier E, et al. (BICAR-ICU Study Group). Sodium bicarbonate therapy for patients with severe metabolic acidaemia in the intensive care unit (BICAR-ICU): a multicentre, open-label, randomised controlled, phase 3 trial. Lancet. 2018;392(10141):31–40.',
      type: 'trial',
      note: 'pH ≤ 7,20 + AKIN 2–3 ABH alt grubunda %4,2 NaHCO₃ ile 28 günlük mortalite ve RRT ihtiyacında anlamlı azalma; genel ABH’siz grupta rutin kullanımın yararsızlığı.',
    },
    {
      citation:
        'Kraut JA, Madias NE. Metabolic acidosis: pathophysiology, diagnosis and management. Nat Rev Nephrol. 2010;6(5):274–285 & Berend K, de Vries AP, Gans RO. Physiological approach to assessment of acid-base disturbances. N Engl J Med. 2014;371(15):1434–1445.',
      type: 'textbook',
      note: 'GOLDMARK HAGMA sınıflaması, Albümin Düzeltmeli AG, Winters formülü, Delta/Delta oranı ve Stewart SID hiperkloremik asidoz fizyolojisi.',
    },
    {
      citation:
        'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign (SSC) Guidelines 2021. Intensive Care Med. 2021;47(11):1181–1247 & Umpierrez GE, et al. ADA Hyperglycemic Crises Consensus 2024.',
      type: 'guideline',
      note: 'Sepsis laktik asidozunda perfüzyon/dengeli kristaloid/BICAR-ICU önerileri ve DKA/öglisemik DKA yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Fluid, Electrolyte, and Acid-Base Disorders & Mirrakhimov AE, et al. Propofol infusion syndrome in adults: a clinical update. Crit Care Res Pract. 2015.',
      type: 'textbook',
      note: 'Peri-entübasyon Winters kompansasyon kaybı, pH < 7,20 katekolamin direnci, PVR artışı, LAST eşiği ve PRIS yönetimi.',
    },
  ],
};
