import { ComorbidityDefinition } from '../../types/comorbidities';

export const idiopathicIntracranialHypertension: ComorbidityDefinition = {
  id: 'idiopathic-intracranial-hypertension',
  name: 'İdiyopatik İntrakraniyal Hipertansiyon — IIH (Psödotümör Serebri)',
  englishName:
    'Idiopathic Intracranial Hypertension (IIH / Pseudotumor Cerebri — ORPHA:238624) — Neuraxial Safety (No Herniation Risk!) vs LP Shunt & Venous Sinus Stent DAPT Traps, Propofol TIVA & Normocapnia, Acetazolamide Acidosis/Hypokalemia, Obesity/OSA & Obstetric Management',
  shortCode: 'IIH (Psödotümör Serebri)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:238624',
  aliases: [
    'İdiyopatik İntrakraniyal Hipertansiyon',
    'Idiopathic Intracranial Hypertension',
    'IIH',
    'Psödotümör Serebri',
    'Pseudotumor Cerebri',
    'Benign İntrakraniyal Hipertansiyon',
    'ORPHA:238624',
    'Papilödem',
    'Lumboperitoneal Şant',
    'Venöz Sinüs Stenti',
  ],
  tags: [
    { label: 'ORPHA:238624 · Kitle Yok → Spinal / Yavaş Epidural GÜVENLİ! (İstisna: LP Şant & Venöz Stent DAPT ✕!)', tone: 'teal' },
    { label: 'Asetazolamid = Hiperkloremik Metabolik Asidoz + Hipokalemi (Pre-op Kan Gazı & K⁺ Şart!)', tone: 'amber' },
    { label: 'Genel Anestezi: Propofol TIVA · Baş 15–30° Yukarı · PaCO₂ 32–35 · Trendelenburg / Laparoskopi Dikkat!', tone: 'sky' },
    { label: 'Obezite / OSA (%85–90) · Obstetrikte Erken Epidural · Fulminan Görme Kaybında Ertele · Stoelting’s 8e', tone: 'indigo' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'IIH Konsensüs Kılavuzu (JNNP / EHF) · Orphanet ORPHA:238624 · Stoelting’s 8e · Chestnut’s Obstetric',
  summary:
    'İdiyopatik İntrakraniyal Hipertansiyon (IIH — eski adıyla Psödotümör Serebri; ORPHA:238624), beyin parankiminde kitle lezyonu, hidrosefali veya serebral venöz sinüs trombozu olmaksızın izole intrakraniyal basınç (BOS açılış basıncı > 25 cmH₂O) artışı, papilödem, baş ağrısı, 6. kraniyal sinir paralizisi (diplopi) ve tedavi edilmezse kalıcı görme kaybıyla seyreden sendromdur. Hastaların > %85–90’ı doğurgan çağda ve obez kadınlardır; bu nedenle anestezi pratiğinde en sık sezaryen/doğum, bariatrik veya genel cerrahi vakalarında karşımıza çıkar! Altı kritik anestezi kuralı görmeyi ve güvenliği korur: (1) Kitle ve orta hat şifti olmadığından herniasyon riski YOKTUR — spinal, KSE ve yavaş titre epidural anestezi GÜVENLE uygulanabilir; ancak iki mutlak nöroaksiyel istisna vardır: Lumboperitoneal (LP) şant (kateter hasarı + lokal anesteziğin peritona kaçması!) ve Transvers Venöz Sinüs Stenti için DAPT (Aspirin + Klopidogrel — ASRA 2025!); (2) Genel anestezide Propofol TIVA, baş 15–30° yukarı + nötr boyun (dar ETT bağı ✕), PaCO₂ 32–35 mmHg ve düşük-orta PEEP (≤ 5–8) esastır; laparoskopi/Trendelenburg süresi ve basıncı minimize edilir; (3) Birinci basamak Asetazolamid hiperkloremik non-anyon gap metabolik asidoz ve hipokalemi yapar → pre-op elektrolit + kan gazı zorunludur; (4) Eşlik eden obezite/OSA’da post-op opioid hipoventilasyonu (hiperkapni!) KİB’i hızla patlatır; (5) IIH tek başına sezaryen endikasyonu değildir — erken epidural + pasif 2. evre en ideal yaklaşımdır; (6) Fulminan IIH veya hızla ilerleyen görme kaybında elektif non-acil cerrahi ertelenir.',
  redFlagBanner: {
    title: 'IIH (PSÖDOTÜMÖR SEREBRİ) 5 MUTLAK ANESTEZİ KURALI — NÖROAKSİYEL GÜVENLİĞİ vs LP ŞANT / STENT DAPT TUZAĞI, ASETAZOLAMİD HİPOKALEMİSİ, HİPERKAPNİ KİB PİKİ VE FULMİNAN KÖRLÜK',
    message:
      '1) KİTLE LEZYONU VE HERNİASYON RİSKİ YOKTUR — SPİNAL VE YAVAŞ TİTRE EPİDURAL GÜVENLİDİR! ANCAK İKİ İSTİSNADA LOMBER PONKSİYONDAN KAÇIN: (A) LUMBOPERİTONEAL (LP) ŞANT (KATETER HASARI + BLOĞUN PERİTONA KAÇIP TUTMAMASI!) VE (B) VENÖZ SİNÜS STENTİ İÇİN DAPT (ASPİRİN + KLOPİDOGREL — ASRA 2025!). 2) ASETAZOLAMİD (VE TOPİRAMAT) HİPERKLOREMİK METABOLİK ASİDOZ + HİPOKALEMİ YAPAR — PRE-OP K⁺ VE KAN GAZI OLMADAN İNDÜKSİYONA BAŞLAMA! 3) OBEZİTE + OSA/OHS (%85–90): POST-OP OPİOİD HİPOVENTİLASYONU → HİPERKAPNİ (PaCO₂ ↑) → ŞİDDETLİ KİB ARTIŞI VE PAPİLÖDEM ALEVLENMESİ! 4) GENEL ANESTEZİDE PROPOFOL TIVA + BAŞ 15–30° YUKARI + NÖTR BOYUN (DAR ETT BAĞI ✕) + PaCO₂ 32–35 mmHg + ÖKSÜRÜKSÜZ EKSTÜBASYON! 5) FULMİNAN IIH VEYA HIZLI GÖRME KAYBINDA ELEKTİF CERRAHİYİ ERTELE — UYANMA DAKİKASINDA GÖRME KESKİNLİĞİ VE ÇİFT GÖRMEYİ (6. SİNİR) KONTROL ET!',
  },
  cockpitHighlights: [
    {
      label: 'Nöroaksiyel Gerçeği',
      value: 'Spinal Güvenli! (LP Şant & DAPT ✕)',
      detail: 'Kitle/herniasyon riski yok! Yavaş titre epidural/spinal güvenlidir; ama LP şant (VP değil!) ve venöz stent DAPT’ını mutlaka sorgula!',
      tone: 'teal',
    },
    {
      label: 'Asetazolamid Metabolizması',
      value: 'K⁺ ↓ · HCO₃⁻ ↓ (NAGMA!)',
      detail: 'Karbonik anhidraz inhibisyonu hipokalemi + hiperkloremik asidoz yapar → pre-op elektrolit & kan gazı! Sülfonamid alerjisi sorgula!',
      tone: 'amber',
    },
    {
      label: 'Genel Anestezi & KİB',
      value: 'Propofol TIVA · PaCO₂ 32–35',
      detail: 'Baş 15–30° yukarı, nötr boyun, > 1 MAC volatil ve Süksinilkolin ✕, laparoskopi + Trendelenburg en düşük basınç/süre!',
      tone: 'sky',
    },
    {
      label: 'Obezite / OSA & Obstetrik',
      value: 'Hiperkapni ✕ · Erken Epidural',
      detail: 'Opioid-sparing analjezi + CPAP devamı! IIH sezaryen sebebi değil: vajinal doğumda erken epidural + pasif 2. evre (Valsalva ✕!).',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Üniform BOS Basıncı Artışı — Neden Herniasyon Riski Yoktur?: Klasik beyin tümörü veya hematomun aksine IIH’de yer kaplayan kitle, ventriküler obstrüksiyon veya kompartmanlar arası basınç gradyanı yoktur; BOS basıncı (> 25 cmH₂O) tüm kraniospinal eksende eşit (üniform) yükselmiştir. Bu nedenle lomber ponksiyon veya spinal anestezi sırasında transtentoryal/tonsiller herniasyon gelişmez — aksine küçük hacimli BOS çıkışı baş ağrısını geçici olarak hafifletebilir!',
    'Serebral Venöz Sinüs Stenozu, Obezite & İntraabdominal Basınç: Olguların > %85–90’ı obezdir. Yüksek intraabdominal ve intratorasik basınç santral venöz ve juguler basıncı artırarak serebral venöz sinüslerden (sıklıkla transvers sinüs stenozu!) BOS emilimini engeller. Bu mekanizma nedeniyle laparoskopik pnömoperitonyum, baş-aşağı (Trendelenburg) pozisyon, yüksek PEEP ve dar ETT bağı KİB’i hızla tırmandırır!',
    'İki Kritik Girişimsel Öykü (Şant & Stent): Tıbbi tedaviye dirençli olgularda (1) Optik Sinir Kılıf Fenestrasyonu (ONSF — görmeyi korur ama baş ağrısını/KİB’i tamamen düşürmeyebilir!), (2) Ventriküloperitoneal (VP) veya Lumboperitoneal (LP) şant, (3) Endovasküler Transvers Venöz Sinüs Stenti (ilk 3–6 ay ikili antiplatelet — DAPT!) uygulanmış olabilir. LP şant lomber ponksiyona engelken, VP şant nöroaksiyel bloğa mekanik engel oluşturmaz.',
    'Asetazolamid & Topiramat Yan Etkileri: Birinci basamak Asetazolamid (1–4 g/gün) proksimal tübülde bikarbonat emilimini engelleyerek hiperkloremik non-anyon gap metabolik asidoz (NAGMA), hipokalemi, parestezi ve hafif diürez yapar. Topiramat da hafif metabolik asidoz, nefrolitiyazis, terleme azalması (oligohidrozis/hipertermi) ve nadiren akut dar açılı glokom oluşturabilir.',
  ],
  severityClassification: {
    title: 'IIH Klinik Fenotipleri ve Non-Nöroşirürjik Cerrahi Triyajı',
    rows: [
      {
        stage: 'Remisyonda / Medikal Kontrol Altında Stabil IIH (Papilödem Gerilemiş veya Hafif · Görme Stabil)',
        criteria:
          'Baş ağrısı ve görme alanı stabil, Asetazolamid/Topiramat/kilo kaybıyla kontrol altında, şant/stent yok veya fonksiyonu normal.',
        anestheticImplication:
          'Elektif cerrahiye güvenle alınır. Pre-op K⁺/kan gazı, obezite/OSA hazırlığı; uygun cerrahide spinal/yavaş epidural (LP şant & DAPT yoksa!) veya Propofol TIVA + KİB koruması.',
      },
      {
        stage: 'Şantlı (VP / LP Şant) veya Transvers Venöz Sinüs Stentli Stabil IIH',
        criteria:
          'BOS diversiyon şantı mevcut (özellikle LP şant!) veya son 3–6 ayda venöz sinüs stenti takılmış (DAPT: Aspirin + Klopidogrel altında).',
        anestheticImplication:
          'LP ŞANTTA LOMBER NÖROAKSİYELDEN KAÇIN (genel anestezi!). Venöz stent DAPT’ında ASRA 2025 gereği nöroaksiyel ✕ ve DAPT nörolog/girişimsel onay olmadan ASLA kesilmez (serebral venöz tromboz riski!). Laparoskopide VP/LP şant tıkanma/pnömosefali riski düşük de olsa düşük insuflasyon basıncı seçilir.',
      },
      {
        stage: 'Fulminan IIH / Hızla İlerleyen Görme Kaybı / Şiddetli Papilödem veya Şant Disfonksiyonu',
        criteria:
          'Günler-haftalar içinde azalan görme keskinliği, sık geçici görme kararması, 6. sinir paralizisi, dirençli kusma veya şant tıkanması.',
        anestheticImplication:
          'ELEKTİF NON-ACİL CERRAHİYİ MUTLAK ERTELE! Önce görmeyi kurtaran nöroloji/oftalmoloji/beyin cerrahisi müdahalesi (terapötik LP, ONSF, şant veya stent) yapılır; acil cerrahide maksimum KİB koruması (Propofol TIVA, baş yukarı, hiperozmolar ajan hazırlığı) ve YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Nöroaksiyel Anestezi Kontrendike DEĞİLDİR — Ancak LP Şantı ve Venöz Stent DAPT’ını Mutlaka Dışla!',
      content:
        'IIH’de kitle lezyonu bulunmadığından spinal, KSE ve epidural anestezi herniasyon riski olmadan güvenle yapılabilir (obezitede USG kılavuzluğu başarıyı artırır!). İki istisna vardır: (1) Lumboperitoneal (LP) şant varsa kateter hasarı ve lokal anesteziğin peritona kaçarak bloğun tutmaması nedeniyle lomber ponksiyondan kaçınılır (VP şant engel değildir!); (2) Venöz sinüs stenti için DAPT (Aspirin + Klopidogrel) alıyorsa ASRA 2025 gereği nöroaksiyel yapılmaz!',
    },
    {
      number: 2,
      title: 'Epidural Enjeksiyon Yavaş & Fraksiyone Olmalı — PDPH vs IIH Baş Ağrısı & Kan Yaması (EBP) Dikkat!',
      content:
        'Epidural aralığa hızlı büyük hacimli bolus (> 10–15 mL hızlı enjeksiyon) dura kesesini sıkıştırarak ani geçici KİB artışı (şiddetli baş ağrısı, görme bulanıklığı, bradikardi) yapabilir → yavaş, fraksiyone 3–5 mL’lik dozlarda ver! Post-op ortostatik baş ağrısı (PDPH) IIH baş ağrısından (yatınca artan!) ayırt edilir; EBP gerekirse semptom kılavuzluğunda yavaş ve sınırlı hacimle (10–15 mL) uygulanır.',
    },
    {
      number: 3,
      title: 'Asetazolamid & Topiramat Metabolik Kontrolü: Pre-op K⁺ ve Kan Gazı (NAGMA) Olmadan İndüksiyon ✕!',
      content:
        'Kronik Asetazolamid kullanımı hemen her hastada hiperkloremik non-anyon gap metabolik asidoz (HCO₃⁻ 16–20 mEq/L) ve hipokalemi oluşturur. Ameliyat öncesi serum K⁺, Cl⁻, HCO₃⁻ ve böbrek fonksiyonları görülüp hipokalemi düzeltilir; ayrıca hastanın sülfonamid alerjisi ve Topiramat kaynaklı hipertermi/asidoz riski sorgulanır.',
    },
    {
      number: 4,
      title: 'Genel Anestezide KİB Koruması: Propofol TIVA + Baş 15–30° Yukarı + PaCO₂ 32–35 + Düşük Laparoskopi Basıncı!',
      content:
        'Propofol TIVA serebral metabolizmayı ve kan akımını azaltarak KİB’i düşürür (> 1 MAC volatil ajanlar serebral vazodilatasyonla KİB’i artırır!). Baş 15–30° yukarıda ve boyun nötr tutulur (ETT bağı sıkı bağlanmaz — juguler ven basısı ✕!), PaCO₂ 32–35 mmHg ve PEEP ≤ 5–8 cmH₂O korunur. Laparoskopik/bariatrik/jinekolojik cerrahide pnömoperitonyum basıncı (≤ 10–12 mmHg) ve Trendelenburg açısı/süresi mümkün olan en düşük düzeyde tutulur!',
    },
    {
      number: 5,
      title: 'Obezite, OSA / OHS (%85–90!) ve Postoperatif Hiperkapni Tuzağını Önle!',
      content:
        'Obez IIH hastalarında yüksek doz sistemik opioid sonrası gelişen postoperatif hipoventilasyon ve hiperkapni (PaCO₂ ↑), serebral vazodilatasyonla KİB’i hızla fırlatarak papilödemi ve görme kaybını alevlendirir! Zor hava yolu hazırlığı (ramped pozisyon, VL), multimodal opioid-sparing analjezi (rejyonal + Parasetamol + Deksmedetomidin/NSAİİ uygunluğunda) ve hastanın kendi CPAP cihazının PACU’da erken takılması esastır.',
    },
    {
      number: 6,
      title: 'Öksürüksüz Ekstübasyon & Uyanma Dakikasında Görme / Diplopi (6. Sinir) Muayenesi!',
      content:
        'Ekstübasyonda öksürük, ıkınma ve hipertansif pik KİB’i saniyeler içinde ikiye katlar (IV Lidokain / Remifentanil düşük doz / derin veya pürüzsüz ekstübasyon + güçlü PONV profilaksisi!). Hasta uyanır uyanmaz görme keskinliği ve dışa bakış/çift görme (6. kraniyal sinir paralizisi) kontrol edilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Arteryel CO₂ (PaCO₂ — KİB Kontrolünün Ana Kolu!)',
      direction: 'stable',
      target: '32–35 mmHg (Hafif hipokapni / alt-normal normokapni; hiperkapni > 42 ✕!)',
      rationale: 'PaCO₂’deki her 1 mmHg artış serebral kan akımını ~%3–4 artırarak KİB’i ve optik sinir basısını yükseltir.',
    },
    {
      parameter: 'Serebral Perfüzyon Basıncı (CPP = MAP − KİB)',
      direction: 'stable',
      target: 'MAP ≥ 70–80 mmHg (Hipotansiyon ✕ · Entübasyon HT piki ✕!)',
      rationale: 'Bazal KİB 25–35 cmH₂O (18–26 mmHg) yüksek olduğundan, hafif sistemik hipotansiyon bile optik sinir ve beyin perfüzyonunu kritik düşürür.',
    },
    {
      parameter: 'Venöz Dönüş, Pozisyon & Ventilasyon Basıncı',
      direction: 'down',
      target: 'Baş 15–30° yukarı · Nötr boyun · PEEP ≤ 5–8 cmH₂O · Pnömoperitonyum ≤ 10–12 mmHg',
      rationale: 'Juguler venöz drenajın açık kalması IIH’de intrakraniyal basıncı doğrudan belirler.',
    },
    {
      parameter: 'Serum Potasyum & Asit-Baz (Asetazolamid!)',
      direction: 'stable',
      target: 'K⁺ ≥ 3,8–4,0 mEq/L · Bazal hafif NAGMA (HCO₃⁻) bilinerek kompansasyon korunur',
      rationale: 'Asetazolamid kaynaklı hipokalemi perioperatif aritmi ve kas gevşetici hassasiyetini artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Yüksek Doz Ketamin & > 1 MAC İnhalasyon Anestezikleri (Özellikle Desfluran / N₂O)',
        detail: 'Serebral vazodilatasyon ve artmış serebral kan hacmiyle KİB’i ve papilödem basısını belirgin yükseltir.',
        alternative: 'Propofol TIVA + Remifentanil/Fentanil (veya zorunluysa ≤ 0,8 MAC Sevofluran + normokapni)',
      },
      {
        agent: 'Süksinilkolin (Rutin İndüksiyonda veya Aktif Papilödemde)',
        detail: 'Fasikülasyon ve artmış serebral kan akımıyla geçici KİB yükselmesi yapar (ek olarak Asetazolamid elektrolit dengesizliği!).',
        alternative: 'Rokuronyum (acil RSI’da 1,2 mg/kg + hazır Sugammadeks!)',
      },
      {
        agent: 'Hızlı, Yüksek Hacimli Tek Seferde Epidural Boluslar (> 10–15 mL Hızlı) & LP Şantta Lomber Ponksiyon',
        detail: 'Hızlı epidural hacim artışı dural keseyi sıkıştırıp ani KİB krizi yapar; LP şantta ise kateter hasarı ve yetersiz blok gelişir.',
        alternative: 'Yavaş fraksiyone 3–5 mL epidural titrasyon veya spinal anestezi (LP şantta genel anestezi!)',
      },
      {
        agent: 'Yüksek Doz Post-Op Opioid Monoterapisi (Obezite / OSA Zemininde!)',
        detail: 'Solunum depresyonu ve hiperkapniye yol açarak KİB’i tehlikeli biçimde yükseltir.',
        alternative: 'Multimodal opioid-sparing analjezi (rejyonal blok + Parasetamol + Deksmedetomidin / uygun hastada kısa süreli NSAİİ)',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz Kortikosteroidler (Uzun Süreli / Tekrarlayan Kullanım)',
        detail: 'Uzun süreli steroidler kilo alımı, sıvı tutulumu ve kesilme döneminde şiddetli rebound KİB artışı yapar (ancak tek doz 4 mg PONV Deksametazonu kusma kaynaklı KİB pikini önlemede güvenle kullanılabilir!).',
        alternative: 'PONV için Ondansetron + Propofol TIVA ± tek doz düşük Deksametazon (4 mg)',
      },
      {
        agent: 'Epidural Kan Yaması — EBP (PDPH Gelişirse)',
        detail: '20 mL’lik standart hızlı kan yaması IIH hastasında şiddetli rebound KİB artışı ve görme bulanıklığı tetikleyebilir.',
        alternative: 'Semptom kılavuzluğunda yavaş ve sınırlı hacimle (10–15 mL) EBP; baş ağrısı veya basınç hissinde dur!',
      },
    ],
    preferred: [
      {
        agent: 'Spinal Anestezi / KSE veya Yavaş Fraksiyone Epidural Anestezi (LP Şant & Venöz Stent DAPT Yoksa!)',
        detail: 'Entübasyon/ekstübasyon KİB pikinden, obez zor hava yolundan ve post-op hiperkapniden tamamen kaçınır; küçük BOS drenajı baş ağrısını dahi hafifletebilir!',
      },
      {
        agent: 'Propofol TIVA + Remifentanil + Rokuronyum (Genel Anestezi Gerektiğinde)',
        detail: 'Serebral vazokonstriksiyonla KİB’i düşürür, PONV’yi minimuma indirir ve öksürüksüz, berrak uyanma (erken görme muayenesi!) sağlar.',
      },
      {
        agent: 'Ondansetron + Propofol TIVA (Güçlü PONV Profilaksisi) & IV Lidokain (Ekstübasyon Öksürük Baskılama)',
        detail: 'Öğürme, kusma ve öksürme sırasında gelişen şiddetli Valsalva KİB piklerini önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Asetazolamid (Diamox) & Furosemid (BOS Üretimini Azaltan Diüretikler)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM (PRE-OP K⁺ & KAN GAZI KONTROLÜ!)',
        timing: 'Sabah dozu alınır; uzun açlık/kusmada gerekirse IV eşdeğeri verilir',
        rationale: 'Ani kesilme BOS üretimini artırıp KİB ve baş ağrısını alevlendirir; hipokalemi ve metabolik asidoz pre-op kontrol edilir.',
      },
      {
        drugClass: 'Topiramat (İkinci Basamak / Migren Eşlikli IIH)',
        action: 'continue',
        actionLabel: 'DEVAM (GEBELİKTE TERATOJEN — KESİLMİŞTİR!)',
        timing: 'Gebe olmayan hastada devam; metabolik asidoz ve oligohidrozis/sıcaklık izlenir',
        rationale: 'BOS basıncını ve baş ağrısını kontrol eder.',
      },
      {
        drugClass: 'DAPT — Aspirin + Klopidogrel (Transvers Venöz Sinüs Stenti İlk 3–6 Ay!)',
        action: 'individualize',
        actionLabel: 'NÖROLOJİ / GİRİŞİMSEL ONAYSIZ KESME! · ASRA 2025 NÖROAKSİYEL ✕',
        timing: 'İlk 3–6 ay elektif cerrahi mümkünse ertelenir; acilde DAPT kesilmeden genel anestezi',
        rationale: 'Erken DAPT kesilmesi ölümcül serebral venöz sinüs trombozu ve fulminan KİB krizi yapar!',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Fulminan IIH, Hızla İlerleyen Görme Kaybı, Yeni 6. Sinir Paralizisi veya Şant Disfonksiyonu',
      decision: 'defer',
      decisionLabel: 'ELEKTİF NON-ACİL CERRAHİYİ MUTLAK ERTELE — Önce Görmeyi Kurtaran Müdahale!',
      detail: 'Kalıcı körlük riski nedeniyle önce nöroloji/göz/beyin cerrahisi ile terapötik LP, ONSF, şant veya venöz stent tamamlanır.',
    },
    {
      condition: 'Yeni Transvers Venöz Sinüs Stenti (İlk 3–6 Ay · DAPT Altında) — Yüksek Kanama Riskli Elektif Cerrahi',
      decision: 'defer',
      decisionLabel: 'ERTELE (≥ 3–6 Ay) — Erken DAPT Kesintisi Serebral Venöz Tromboz Yapar!',
      detail: 'Stent endotelizasyonu tamamlanmadan Klopidogrel kesilmemelidir.',
    },
    {
      condition: 'Stabil / Remisyondaki IIH (Görme Stabil · Asetazolamid Elektrolitleri Düzeltilmiş)',
      decision: 'proceed',
      decisionLabel: 'NÖROAKSİYEL (LP ŞANT/DAPT YOKSA) VEYA PROPOFOL TIVA + KİB KORUMASIYLA DEVAM',
      detail: 'Pre-op K⁺/kan gazı, OSA hazırlığı, baş yukarı pozisyon ve normokapni ile güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Baş ağrısı sıklığı, geçici görme kararması (TVO), görme keskinliği, diplopi (6. sinir), pulsatil tinnitus ve papilödem durumu sorgulanır.',
        'Geçirilmiş girişimler (VP şant, LP şant — lomber ponksiyon için kritik!, ONSF, transvers venöz sinüs stenti + DAPT!) belgelenir.',
        'Obezite / zor hava yolu (boyun çevresi, Mallampati), OSA/OHS (STOP-BANG, CPAP kullanımı!) ve lomber anatomi muayene edilir.',
      ],
      diagnosticsAndLabs: [
        'Asetazolamid/Topiramat/Furosemid kullanan her hastada serum elektrolitleri (K⁺, Cl⁻, Na⁺), bikarbonat/venöz kan gazı (NAGMA!), kreatinin ve (DAPT/şant varsa) tam kan/koagülasyon kontrol edilir.',
        'Güncel nöroloji/göz notu (papilödem derecesi ve görme alanı) ile LP şant varsa lomber şant seviyesi kaydı gözden geçirilir.',
      ],
      optimizationAndConsults: [
        'Hipokalemi (< 3,5–3,8 mEq/L) indüksiyon öncesi düzeltilir; bariatrik/laparoskopik cerrahide düşük pnömoperitonyum basıncı ve kısa Trendelenburg süresi cerrahi ekiple önceden planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'LP şant ve venöz stent DAPT’ı YOKSA, uygun cerrahilerde (özellikle obstetrik, alt ekstremite, perine) spinal, KSE veya yavaş fraksiyone epidural anestezi genel anesteziye göre üstündür (entübasyon KİB piki ve obez zor hava yolundan kaçınır!).',
        'Genel anestezi gerekiyorsa Propofol TIVA + Remifentanil + Rokuronyum (yüksek doz volatil ve Süksinilkolin ✕!) seçilir.',
      ],
      monitoringAndAccess: [
        'Standart monitörizasyon + kapnografi (ETCO₂ kesin kontrolü), TOF monitörü (obezite + asidozda tam geri dönüş!), majör/laparoskopik veya fulminan IIH cerrahisinde invaziv arter hattı (MAP ≥ 70–80 ve seri PaCO₂/K⁺!).',
      ],
      airwayManagement: [
        'Obezite/gebelik nedeniyle ramped (baş-gövde yükseltilmiş) pozisyon + video laringoskop; entübasyon hipertansiyonu ve öksürük Remifentanil/IV Lidokain ile baskılanır. ETT bağı boynu sıkıp juguler venleri tıkamayacak şekilde gevşek sabitlenir (veya flasterle)!',
      ],
      inductionAndMaintenance: [
        'Propofol + Remifentanil/Fentanil + Rokuronyum; Propofol TIVA ile derinlik (BIS/EEG) korunur ve güçlü ikili PONV profilaksisi (Ondansetron + Propofol TIVA ± 4 mg Deksametazon) uygulanır.',
      ],
      ventilationFluidPosition: [
        'Baş 15–30° yukarı, boyun tam nötr eksende; PaCO₂ 32–35 mmHg, PEEP ≤ 5–8 cmH₂O, laparoskopide insuflasyon basıncı ≤ 10–12 mmHg ve Trendelenburg en kısa süre!',
        'Dengeli izotonik sıvılar (hipotonik sıvılar beyin ödemini artırır — %5 Dekstroz/hipotonik ✕!), normotermi ve obezitede VTE profilaksisi (IPC).',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz, ıkınmasız, pürüzsüz ekstübasyon (IV Lidokain / düşük doz Remifentanil + Sugammadeks ile TOF > 0,9!); uyanır uyanmaz görme keskinliği ve çift görme (6. sinir) kontrol edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Baş 30° yukarı pozisyonda takip; OSA/OHS varsa hastanın CPAP cihazı erken dönemde takılır, hipoventilasyon ve hiperkapni (SpO₂ / ETCO₂) yakından izlenir.',
        'Fulminan IIH, uzun laparoskopi/Trendelenburg veya yeni görme semptomunda HDU/YBÜ izlemi ve erken nöroloji/oftalmoloji değerlendirmesi yapılır.',
      ],
      analgesiaStrategy: [
        'Multimodal opioid-sparing analjezi (rejyonal blok/kateter + Parasetamol + kısa süreli NSAİİ uygunsa; sedatif/yüksek doz opioidlerden hiperkapni riski nedeniyle kaçın!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Asetazolamid/Topiramat en erken saatte yeniden başlanır. Post-op baş ağrısı gelişirse yatınca artan IIH baş ağrısı ile ayağa kalkınca artan PDPH ayırt edilir (EBP gerekirse yavaş, 10–15 mL!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'iih-obstetric-anesthesia',
      title: 'Obstetrik Anestezi & Doğum Yönetimi (Gebelikte IIH — Chestnut’s İlkeleri)',
      badge: 'Obstetrik',
      tone: 'indigo',
      items: [
        'Doğum Şekli: IIH tek başına SEZARYEN ENDİKASYONU DEĞİLDİR! Ancak vajinal doğumun 2. evresinde şiddetli ıkınma (Valsalva) KİB’i > 50–70 cmH₂O’ya fırlatabilir → erken dönemde yavaş fraksiyone EPİDURAL ANALJEZİ + 2. evrede enstrümantal (vakum/forseps) pasif doğum altın standarttır.',
        'Sezaryen Anestezisi: LP şant veya venöz stent DAPT’ı yoksa SPİNAL / KSE / YAVAŞ EPİDURAL anestezi, obez gebe zor hava yolu ve laringoskopi KİB pikinden kaçındığı için genel anesteziye açıkça üstündür (USG kılavuzlu ponksiyon obez gebede başarıyı artırır!).',
        'Gebelikte İlaçlar: Asetazolamid ilk trimesterde dikkatli değerlendirilir ancak görme tehdidinde nöroloji/oftalmoloji onayıyla devam edilebilir; Topiramat teratojendir (dudak-damak yarığı!) ve gebelikte kesilir.',
      ],
    },
    {
      id: 'iih-lp-shunt-vs-vp-shunt',
      title: 'Girişimsel Öyküye Göre Nöroaksiyel Karar Matrisi: LP Şant vs VP Şant vs Venöz Stent',
      badge: 'Şant & Stent',
      tone: 'teal',
      items: [
        'Şantsız / Stentsiz IIH veya Optik Sinir Kılıf Fenestrasyonu (ONSF): Spinal, KSE ve yavaş fraksiyone epidural TAMAMEN GÜVENLİDİR (herniasyon riski yok!).',
        'Ventriküloperitoneal (VP) Şant: Lomber bölgede kateter yoktur → spinal/epidural mekanik olarak GÜVENLİDİR (laparoskopide şant pnömoperitonyum etkileşimi için düşük insuflasyon basıncı seçilir).',
        'Lumboperitoneal (LP) Şant: Lomber subaraknoid kateter ponksiyonla kesilebilir/enfekte olabilir ve intratekal lokal anestezik peritona kaçıp bloğun tutmamasına yol açar → nöroaksiyelden KAÇIN (genel anestezi tercih et!).',
        'Transvers Venöz Sinüs Stenti: İlk 3–6 ay DAPT (Aspirin + Klopidogrel) zorunludur → ASRA 2025 gereği nöroaksiyel MUTLAK ✕ ve DAPT nöroloji/girişimsel onay olmadan kesilmez!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Perioperatif Akut KİB Artışı, Şiddetli Baş Ağrısı / Kusma veya Yeni Görme Kaybı / 6. Sinir Paralizisi Krizi',
    subtitle: 'Laparoskopi, Hiperkapni veya Ekstübasyon Sonrası Optik Sinir Kurtarma Protokolü',
    triggers: [
      'Uzamış laparoskopik pnömoperitonyum + Trendelenburg pozisyonu veya dar ETT bağıyla juguler ven basısı',
      'Post-op opioid kaynaklı hipoventilasyon / hiperkapni (PaCO₂ ↑) veya şiddetli kusma/öksürük',
      'Hızlı yüksek hacimli epidural bolus/kan yaması veya venöz stent DAPT kesintisine bağlı serebral venöz sinüs trombozu!',
    ],
    recognition: [
      'Uyanık/PACU hastasında ani şiddetli baş ağrısı, fışkırır tarzda kusma, yeni görme bulanıklığı/karanlık alan, çift görme (6. sinir paralizisi) veya bilinç değişikliği',
      'Genel anestezide açıklanamayan hipertansiyon + bradikardi (Cushing yanıtı) veya yüksek ETCO₂ ile eşzamanlı hemodinamik bozulma',
    ],
    immediateSteps: [
      '1. KİB’İ SANİYELER İÇİNDE DÜŞÜR: Laparoskopi/Trendelenburg’u hemen sonlandır, başı 30° YUKARI ve boynu tam NÖTR pozisyona getir, ETT bağını/boyun basısını gevşet, hiperkapni/hipoksiyi hemen düzelt (hedef PaCO₂ 30–35 mmHg, SpO₂ ≥ %96) ve opioid depresyonu varsa dikkatli Nalokson/solunum desteği ver!',
      '2. FARMAKOLOJİK KİB TEDAVİSİ & OPTİK PERFÜZYON: MAP ≥ 75–80 mmHg koru (optik sinir CPP!), acil görme tehdidinde IV Asetazolamid 250–500 mg (veya IV Furosemid 20–40 mg) ve şiddetli KİB krizinde IV Mannitol 0,5–1 g/kg veya %3 Hipertonik Salin (K⁺ ve Na⁺ kontrolüyle!) uygula!',
      '3. ACİL NÖROLOJİ / GÖZ / BEYİN CERRAHİSİ & GÖRÜNTÜLEME: Yeni görme kaybı, fokal defisit veya DAPT kesilmiş venöz stent öyküsünde acil Beyin BT + BT Venografi (serebral venöz sinüs trombozu veya şant disfonksiyonu dışlaması!) ve acil terapötik LP / şant revizyonu planla!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Zor Hava Yolu Kriz Protokolünü Aç (Obezite / Gebelik)',
  },
  quickChecklist: [
    'Fulminan görme kaybı / şant disfonksiyonu dışlandı; LP şant, VP şant ve transvers venöz sinüs stenti (DAPT!) öyküsü teyit edildi',
    'Asetazolamid / Topiramat kaynaklı hipokalemi (K⁺) ve hiperkloremik metabolik asidoz (HCO₃⁻) pre-op kontrol edilip düzeltildi',
    'LP şant ve DAPT yoksa spinal / KSE / yavaş fraksiyone epidural planlandı (obezitede USG kılavuzluğu!); genel anestezide Propofol TIVA seçildi',
    'Baş 15–30° yukarı, nötr boyun (gevşek ETT bağı!), PaCO₂ 32–35 mmHg, düşük-orta PEEP ve minimal laparoskopi/Trendelenburg basıncı planlandı',
    'OSA/OHS için opioid-sparing analjezi + erken PACU CPAP, güçlü PONV profilaksisi ve uyanma dakikasında görme/diplopi muayenesi kuruldu',
  ],
  contextualLinks: [
    {
      label: 'Obstrüktif Uyku Apnesi — OSA (Obezite & Post-Op Hiperkapni / KİB Koruması)',
      href: '#arac=comorbidities&sub=obstructive-sleep-apnea',
      badge: 'Solunum',
    },
    {
      label: 'Obezite Hipoventilasyon Sendromu — OHS (Kronik Hiperkapni & CPAP)',
      href: '#arac=comorbidities&sub=obesity-hypoventilation-syndrome',
      badge: 'Solunum',
    },
    {
      label: 'İnme / Stroke (Serebral Perfüzyon & Nörolojik Koruma)',
      href: '#arac=comorbidities&sub=stroke',
      badge: 'Nöroloji',
    },
    {
      label: 'Normal Basınçlı Hidrosefali — NPH (BOS Şantları & Geriatrik Deliryum)',
      href: '#arac=comorbidities&sub=normal-pressure-hydrocephalus',
      badge: 'Nöroloji',
    },
    {
      label: 'Spontan İntrakraniyal Hipotansiyon — SIH (Spinal Yasağı & Rebound KİB)',
      href: '#arac=comorbidities&sub=spontaneous-intracranial-hypotension',
      badge: 'Nöroloji',
    },
    {
      label: 'Venöz Tromboembolizm — VTE (Serebral Venöz Sinüs Trombozu & Obezite Profilaksisi)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Venöz',
    },
    {
      label: 'Zor Hava Yolu Kriz Protokolü (Obezite / Obstetrik Hazırlık)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Asetazolamid Protokolü (BOS Basıncı, Hiperkloremik Asidoz & Hipokalemi)',
      href: '#tedavi=acetazolamide',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (KİB Düşürücü TIVA & PONV Koruması)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Rokuronyum Protokolü (Süksinilkolinsiz KİB Güvenli RSI)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Potasyum Protokolü (Asetazolamid Hipokalemisi Replasmanı)',
      href: '#tedavi=potassium',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Mollan SP, Davies B, Silver NC, et al. Idiopathic intracranial hypertension: consensus guidelines on management. J Neurol Neurosurg Psychiatry. 2018;89(10):1088-1100 & Hoffmann J, et al. European Headache Federation Guideline.',
      type: 'guideline',
      note: 'IIH tanı/tedavi kılavuzu, fulminan görme kaybında acil müdahale, Asetazolamid/Topiramat metabolik yan etkileri ve venöz sinüs stenti.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Chestnut DH, Wong CA, et al. Chestnut’s Obstetric Anesthesia: Principles and Practice (6th Ed.) — Idiopathic Intracranial Hypertension.',
      type: 'textbook',
      note: 'Nöroaksiyel anestezinin güvenliği (herniasyon riski yok!), LP şant vs VP şant ayrımı, obstetrikte erken epidural ve Propofol TIVA/normokapni ilkeleri.',
    },
    {
      citation:
        'Orphanet Rare Disease Database — Idiopathic intracranial hypertension (ORPHA:238624) & Kopp SL, et al. ASRA 2025 Regional Anesthesia Antithrombotic Guidelines.',
      type: 'orphan',
      note: 'ORPHA:238624 klinik profili ve transvers venöz sinüs stenti DAPT (Aspirin + Klopidogrel) altında nöroaksiyel güvenlik süreleri.',
    },
  ],
};
