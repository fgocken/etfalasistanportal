import { ComorbidityDefinition } from '../../types/comorbidities';

export const spinalDysraphism: ComorbidityDefinition = {
  id: 'spinal-dysraphism',
  name: 'Spinal Disrafizm Spektrumu — Spina Bifida Occulta · Meningosel / Miyelomeningosel · Gergin Omurilik (Tethered Cord)',
  englishName:
    'Spinal Dysraphism Spectrum (Spina Bifida Occulta, Meningocele, Myelomeningocele & Tethered Spinal Cord Syndrome) — ASRA/Chestnut’s Neuraxial Decision Tree (Low-Lying Conus / Cord Puncture Risk), Mandatory Latex-Free Precautions (20–65%), Chiari II / VP Shunt, Succinylcholine Ban & Obstetric Management',
  shortCode: 'Spinal Disrafizm (Spina Bifida · Tethered Cord)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:823 · ORPHA:93969',
  aliases: [
    'Spina Bifida',
    'Spina Bifida Occulta',
    'Meningosel',
    'Meningocele',
    'Miyelomeningosel',
    'Myelomeningocele',
    'Gergin Omurilik Sendromu',
    'Tethered Spinal Cord',
    'Tethered Cord',
    'Spinal Disrafizm',
    'Spinal Dysraphism',
    'Lipomeningosel',
    'Diastematomiyeli',
    'ORPHA:823',
    'ORPHA:93969',
  ],
  tags: [
    { label: 'Gergin Omurilik (Konus L2–L3 Altında!) & Kompleks SBO → SPİNAL İĞNE KORDU DELER (MUTLAK ✕ · Preop MRG Şart!)', tone: 'rose' },
    { label: 'Tip I LATEKS ALERJİSİ (%20–65!) → Doğumdan İtibaren %100 LATEKS-FREE Ameliyathane & İlk Vaka!', tone: 'amber' },
    { label: 'Miyelomeningoselde %80–90 Chiari Tip II (Stridor / Apne!) & VP Şant (KİB Yüksekse Nöroaksiyel ✕!)', tone: 'indigo' },
    { label: 'İzole SBO Nöroaksiyel Güvenli · Paraplejide Sch ✕ · Kifoskolyoz / Osteoporoz · ASRA / Chestnut’s · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ASRA Regional Guidelines · Chestnut’s Obstetric Anesthesia · Orphanet (ORPHA:823 / 93969) · Stoelting’s 8e',
  summary:
    'Spinal disrafizm spektrumu, nöral tüp kapanma kusurlarına bağlı izole Spina Bifida Occulta’dan (SBO) kapalı/kompleks disrafizmlere (lipomeningosel, diastematomiyeli, Gergin Omurilik / Tethered Cord Sendromu) ve açık Meningosel / Miyelomeningosel’e kadar uzanır (yenidoğan miyelomeningosel kapatma prosedürü ayrı cerrahi modülündedir). Non-nöroşirürjikal cerrahiye veya doğuma gelen çocuk ve erişkin hastalarda altı temel anestezi kuralı kord yaralanmasını, anafilaksiyi ve herniasyonu önler: (1) Nöroaksiyel güvenlik karar ağacı (ASRA & Chestnut’s): Yalnızca tek/düşük seviye kemik ark defekti bulunan, cilt bulgusu (kıl kümesi, lipom, hemanjiyom, dermal sinüs) ve nörolojik defisiti olmayan İZOLE SBO’da (konus normal L1–L2’de) nöroaksiyel anestezi güvenlidir; buna karşın KOMPLEKS SBO veya GERGİN OMURİLİK SENDROMUNDA konus L2–L3’ün altına uzandığından SPİNAL iğne doğrudan omuriliği deler (MUTLAK ✕ — preop lomber MRG şart!); opere miyelomeningoselde ise skarlı/yapışık epidural boşluk nedeniyle yüksek dural ponksiyon, yamalı/tek taraflı blok ve aşırı kraniyal yayılım riski vardır; (2) Mutlak lateks-free koruma: Spina bifida/miyelomeningosel hastalarının %20–65’inde hayatı tehdit eden Tip I lateks anafilaksisi gelişir → tüm malzemeler doğumdan itibaren %100 lateks-free ve tercihen günün ilk vakası olmalıdır; (3) Chiari Tip II & VP şant (%80–90): Miyelomeningoselli hastada beyin sapı basısı (vokal kord parezisi, inspiratuvar stridor, santral apne, disfaji/aspirasyon!) ve VP şant disfonksiyonu (KİB artışı varsa nöroaksiyel MUTLAK ✕ — tonsiller herniasyon!) taranır; (4) Motor denervasyon/parapleji/tethered cord ilerlemesinde SÜKSİNİLKOLİN hiperkalemi riskiyle MUTLAK ✕ (Rokuronyum + üst ekstremiteden kantitatif TOF + Sugammadeks!); (5) Kifoskolyoz (restriktif SFT), nörojenik mesane/kronik böbrek hasarı/ürosepsis ve ağır alt ekstremite osteoporozu (pozisyonlamada patolojik kırık koruması!) yönetilir; (6) Gebelik/doğumda preop lomber+kraniyal MRG ile konus seviyesi ve şant/Chiari durumu netleştirilir.',
  redFlagBanner: {
    title: 'SPİNAL DİSRAFİZMDE (SPİNA BİFİDA · TETHERED CORD) 5 MUTLAK ANESTEZİ TUZAĞI — DÜŞÜK KONUSTA SPİNAL KORD DELİNMESİ, LATEKS ANAFİLAKSİSİ (%20–65!), CHİARİ II / VP ŞANT KİB’İ, SKARLI EPİDURAL & SÜKSİNİLKOLİN',
    message:
      '1) GERGİN OMURİLİK (TETHERED CORD) & KOMPLEKS SBO (KIL KÜMESİ, LİPOM, DERMAL SİNÜS, HEMANJİYOM): KONUS L2–L3 ALTINA UZANIR → PREOP MRG OLMADAN NÖROAKSİYEL ✕ & DÜŞÜK KONUSTA SPİNAL ANESTEZİ MUTLAK ✕ (İĞNE DOĞRUDAN OMURİLİĞİ DELER)! 2) %100 LATEKS-FREE AMELİYATHANE ZORUNLU: SPİNA BİFİDA HASTALARINDA %20–65 TİP I LATEKS ANAFİLAKSİSİ RİSKİ VARDIR — İLK VAKA + NİTRİL/SİLİKON ELDİVEN, FOLEY, TURNİKE & HAVA YOLU! 3) MİYELOMENİNGOSELDE %80–90 CHİARİ TİP II & VP ŞANT: ŞANT DİSFONKSİYONU / KİB ARTIŞINDA NÖROAKSİYEL ✕ (TONSİLLER HERNİASYON!) + VOKAL KORD PAREZİSİ / STRİDOR / APNE HAZIRLIĞI! 4) OPERE MİYELOMENİNGOSELDE SKARLI EPİDURAL BOŞLUK → YÜKSEK DURAL PONKSİYON, YAMALI BLOK & AŞIRI KRANİYAL YAYILIM! 5) PARAPLEJİ / SPASTİSİTE / YENİ TETHERED CORD DENERVASYONUNDA SÜKSİNİLKOLİN MUTLAK ✕!',
  },
  cockpitHighlights: [
    {
      label: 'Nöroaksiyel Karar Ağacı',
      value: 'İzole SBO ✓ · Tethered Spinal ✕!',
      detail: 'Cilt stigmata / lipom / düşük konus (L2–L3 altı) → spinal MUTLAK ✕! Opere MMC’de MRG + lezyon üstü deneyimli epidural veya GA!',
      tone: 'rose',
    },
    {
      label: 'Tip I Lateks Alerjisi',
      value: '%20–65 · %100 Lateks-Free!',
      detail: 'Doğumdan itibaren ömür boyu mutlak lateks-free malzemeler (eldiven, foley, turnike, devre) ve günün ilk vakası!',
      tone: 'amber',
    },
    {
      label: 'Chiari Tip II & VP Şant',
      value: '%80–90 Eşlik · Stridor / KİB!',
      detail: 'Beyin sapı basısı (vokal kord parezisi, apne, aspirasyon!) ve şant disfonksiyonu (KİB ↑ ise nöroaksiyel ✕!) mutlaka taranır.',
      tone: 'indigo',
    },
    {
      label: 'NMB · Böbrek · Osteoporoz',
      value: 'Sch ✕ · TOF · Nazik Pozisyon',
      detail: 'Paraplejide Süksinilkolin ✕ (Rokuronyum + üst kol TOF + Sugammadeks!); nörojenik mesane/KBH, kifoskolyoz & patolojik kırık!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Embriyoloji & Anatomik Spektrum: (1) İzole Spina Bifida Occulta (SBO — toplumun %5–20’sinde rastlantısal, çoğunlukla L5/S1): Yalnızca posterior kemik lamina füzyon kusuru vardır, cilt normaldir, nörolojik defisit yoktur ve konus normal L1–L2’dedir. (2) Kompleks / Okült Spinal Disrafizm & Gergin Omurilik (Tethered Cord): Orta hat cilt bulguları (kıl kümesi/hipertrikoz, lipom, hemanjiyom, sakral gamze > 2,5 cm üstte veya tabanı görünmeyen dermal sinüs), kalın filum terminale veya diastematomiyeli eşlik eder; konus L2–L3’ün altına (bazen S1–S2’ye!) çekilmiş ve posterior duraya yapışmıştır — standart L3–L4/L4–L5 spinal girişi doğrudan korda saplanır! (3) Meningosel (yalnızca meninks/BOS kesesi) ve Miyelomeningosel (sinir dokusu + meninks herniasyonu — ORPHA:93969): Cerrahi onarım sonrası skarlı/yapışık epidural boşluk, sıklıkla yeniden gerilen omurilik (re-tethering), parapleji ve nörojenik mesane/bağırsak bırakır.',
    'Chiari Tip II Malformasyonu & Hidrosefali / VP Şant (%80–90): Açık miyelomeningosel olgularının büyük çoğunluğunda serebellar vermis, beyin sapı ve 4. ventrikül foramen magnumdan aşağı fıtıklaşır (Chiari II) ve VP şant gerektiren hidrosefali gelişir. Beyin sapı ve alt kraniyal sinir (CN IX–XII) gerilmesi vokal kord abdüktör parezisi (stridor!), sessiz aspirasyon ve santral apneye neden olur.',
    'Tip I Lateks Sensitizasyonu (%20–65): Doğumdan itibaren çoklu cerrahi ve temiz aralıklı kateterizasyonlar nedeniyle spina bifida hastaları tıptaki en yüksek perioperatif lateks anafilaksisi grubudur; hava yolu/cilt/mukoza temasında ani bronkospazm ve kardiyovasküler kollaps gelişebilir.',
    'İkincil Sistemik Etkiler: Uzun süreli alt ekstremite felci ağır osteoporoz (nazik taşımada bile femur/tibia kırığı!), kronik bası yaraları, ilerleyici kifoskolyoz (restriktif SFT!) ve kronik nörojenik mesane/vezikoüreteral reflü kaynaklı KBH ve sessiz ürosepsis oluşturur.',
  ],
  severityClassification: {
    title: 'Spinal Disrafizm Alt Tipleri — ASRA / Chestnut’s Nöroaksiyel ve Perioperatif Triyaj Tablosu',
    rows: [
      {
        stage: 'Tip 1 — İzole Spina Bifida Occulta (SBO · Rastlantısal Kemik Defekti · Cilt & Muayene Normal)',
        criteria:
          'Tek/düşük seviye (L5/S1) lamina kapanma kusuru; orta hat cilt stigmata yok, nörolojik/sfinkter defisiti yok, konus L1–L2’de normal.',
        anestheticImplication:
          'NÖROAKSİYEL GÜVENLİ (tercihen mevcut MRG/USG doğrulamasıyla ve defektin üstündeki normal lomber aralıktan!). Standart güvenli anestezi.',
      },
      {
        stage: 'Tip 2 — Kompleks SBO / Gergin Omurilik Sendromu (Tethered Cord · Düşük Konus L2–L3 Altında!)',
        criteria:
          'Orta hat cilt bulguları (kıl kümesi, lipom, dermal sinüs, hemanjiyom), ilerleyici bacak/mesane bulguları, diastematomiyeli veya MRG’de düşük konus.',
        anestheticImplication:
          'SPİNAL ANESTEZİ MUTLAK ✕ (kord delinmesi!). Epidural yalnızca güncel MRG ile normal kord/epidural boşluğun kanıtlandığı üst seviyeden (yüksek yamalı blok/dural ponksiyon riski!) veya genel anestezi!',
      },
      {
        stage: 'Tip 3 — Opere Meningosel / Miyelomeningosel (Stabil VP Şant · Parapleji · Lateks Alerjisi!)',
        criteria:
          'Çocuklukta onarılmış miyelomeningosel, skarlı bel bölgesi, nörojenik mesane, parapleji/paraparezi, kifoskolyoz, stabil VP şant (± Chiari II).',
        anestheticImplication:
          '%100 LATEKS-FREE + İLK VAKA! Süksinilkolin ✕ (Rokuronyum + üst kol TOF + Sugammadeks!), şant/Chiari kontrolü, skarlı belde nöroaksiyel yerine çoğunlukla genel anestezi (veya MRG ile lezyon üstü epidural!), osteoporoz kırık koruması!',
      },
      {
        stage: 'Tip 4 — Aktif Şant Disfonksiyonu / Semptomatik Chiari Tip II / Yeni Tethered Cord İlerlemesi',
        criteria:
          'Baş ağrısı, kusma, bilinç değişikliği (KİB ↑), yeni inspiratuvar stridor, apne, disfaji veya hızla ilerleyen bacak güçsüzlüğü.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE — ACİL NÖROŞİRÜRJİ! Nöroaksiyel MUTLAK ✕ (herniasyon!); acil cerrahide KİB kontrollü TIVA, aspirasyon koruması ve stridor/hava yolu hazırlığı!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1 Numaralı Kural — Nöroaksiyel Güvenlik Karar Ağacı (Preop MRG Şart · Düşük Konusta Spinal MUTLAK ✕!)',
      content:
        'Bel orta hattında kıl kümesi, lipom, hemanjiyom veya derin gamze/dermal sinüs görülen hiçbir hastaya lomber MRG görmeden nöroaksiyel girişim yapılmaz! İzole SBO’da (cilt normal, nöroloji normal, konus L1–L2’de) spinal/epidural güvenlidir. Gergin omurilikte (konus L2–L3 altında!) SPİNAL İĞNE DOĞRUDAN OMURİLİĞİ DELER (MUTLAK ✕!). Opere miyelomeningoselde skarlı/oblitere epidural boşluk nedeniyle dural ponksiyon, yamalı/tek taraflı blok ve aşırı kraniyal yayılım sıktır → zorunluysa yalnızca güncel MRG ile lezyon üstü seviyeden küçük titre hacimlerle epidural veya doğrudan genel anestezi tercih edilir!',
    },
    {
      number: 2,
      title: 'Mutlak Lateks-Free Ortam (%20–65 Tip I Lateks Anafilaksisi Riski!)',
      content:
        'Tüm meningosel/miyelomeningosel ve kompleks spina bifida hastaları — bilinen alerji öyküsü olmasa dahi — doğumdan itibaren ÖMÜR BOYU LATEKS ALERJİK kabul edilir! Hasta günün İLK VAKASI (havadaki pudra/lateks partikülü en düşük!) olarak alınır; tüm eldivenler, foley sondalar, IV portlar, turnikeler, tansiyon manşonları ve hava yolu malzemeleri %100 lateks-free (nitril/silikon) seçilir ve anafilaksi/Adrenalin hazır bulundurulur!',
    },
    {
      number: 3,
      title: 'Chiari Tip II Malformasyonu, Vokal Kord Stridoru & VP Şant / KİB Koruması',
      content:
        'Miyelomeningoselli hastaların %80–90’ında Chiari Tip II ve VP şant bulunur! Preop şant fonksiyonu (baş ağrısı, kusma, papilödem, şant pompası) ve beyin sapı bulguları (vokal kord parezisi/stridor, apne, yutma güçlüğü/aspirasyon) mutlaka taranır. KİB yükselmesi veya şant disfonksiyonu şüphesinde nöroaksiyel MUTLAK ✕’tir (tonsiller herniasyon!); genel anestezide nötr boyun (aşırı boyun ekstansiyonu ✕!), KİB koruması ve ekstübasyon sonrası stridor/apne monitörizasyonu uygulanır.',
    },
    {
      number: 4,
      title: 'Motor Denervasyon / Paraplejide Süksinilkolin MUTLAK ✕ — Üst Ekstremiteden Kantitatif TOF!',
      content:
        'Alt ekstremite paralizisi, spastisite veya ilerleyici gergin omurilik denervasyonu olan hastalarda SÜKSİNİLKOLİN ekstrasinaptik AChR up-regülasyonuyla ölümcül hiperkalemik arrest riski taşır (MUTLAK ✕)! Entübasyonda Rokuronyum kullanılır; TOF monitörizasyonu mutlaka denerve olmayan ÜST EKSTREMİTEDEN yapılır ve Sugammadeks ile TOF ≥ 0,95 doğrulanır.',
    },
    {
      number: 5,
      title: 'Kifoskolyoz, Nörojenik Mesane / KBH & Osteoporotik Patolojik Kırık / Bası Koruması',
      content:
        'Ağır kifoskolyozlu miyelomeningosel hastasında preop SFT (FVC) ve bazal AKG değerlendirilir. Kronik nörojenik mesane/reflü nedeniyle böbrek fonksiyonları (kreatinin/eGFR) ve sessiz İYE/ürosepsis taranır. Felçli alt ekstremiteler ileri derecede osteoporotik ve duyusuzdur → transfer ve pozisyonlamada (litotomi/prone!) femur/tibia kırığını ve fark edilmeyen bası/termal yanıkları önlemek için ekstra nazik taşıma ve kalın jel yastıklama şarttır.',
    },
    {
      number: 6,
      title: 'Gebelik & Doğumda Spina Bifida / Tethered Cord (Chestnut’s Obstetrik İlkeleri)',
      content:
        'Miyelomeningoselli veya tethered cordlu gebe mutlaka 2.–3. trimesterde multidisipliner (Anestezi + Kadın Doğum + Nöroşirürji) değerlendirilmeli; güncel beyin+lomber MRG (konus seviyesi, Chiari II, VP şant) incelenmelidir! Opere miyelomeningoselde epidural yapılacaksa lezyon üstü seviyeden USG kılavuzluğu ve düşük hacimle yavaş titrasyon uygulanır (yüksek dural ponksiyon ve tek taraflı/yetersiz blok riski gebeye anlatılır!); aktif KİB, şiddetli skar/enstrümantasyon veya düşük konuslu spinal gerektiren acil sezaryende genel anestezi güvenle seçilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'KİB & Beyin Sapı / Kord Perfüzyonu (Chiari II & VP Şantlı Hastalar)',
      direction: 'avoid_swing',
      target: 'MAP Bazalin ±%15’i · Nötr Boyun · Öksürme/Ikınma & Hiperkapni ✕ (PaCO₂ 35–40 mmHg)',
      rationale: 'Chiari II’de boyun hiperekstansiyonu, öksürük ve hiperkapni beyin sapı basısını ve tonsiller herniasyonu tetikler.',
    },
    {
      parameter: 'Solunum & Hava Yolu Güvenliği (Chiari II Stridor & Kifoskolyoz)',
      direction: 'stable',
      target: 'SpO₂ ≥ %95 · Üst Ekstremiteden Kantitatif TOF ≥ 0,95 (Sugammadeks!) · Tam Uyanık Ekstübasyon',
      rationale: 'Vokal kord abdüktör parezisi, santral apne ve restriktif kifoskolyoz post-op solunum yetmezliği riskini artırır.',
    },
    {
      parameter: 'Sıcaklık & Renal Perfüzyon (Duyusuz Cilt & Nörojenik Mesane/KBH)',
      direction: 'stable',
      target: '36,2–37,0 °C (Aşırı Sıcak Battaniye Yanığı ✕!) · Yeterli İdrar Çıkışı (Lateks-Free Foley!)',
      rationale: 'Duyusuz alt ekstremitede termal yanık ve nörojenik mesanede böbrek hasarı/ürosepsis kolayca gelişir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Tüm Lateks İçeren Eldiven, Foley Sonda, Turnike, Maske, Hava Yolu & İlaç Flakon Tapaları',
        detail: 'Spina bifida/miyelomeningosel hastalarının %20–65’inde ağır Tip I IgE aracılı lateks anafilaksisi görülür!',
        alternative: '%100 lateks-free (nitril/silikon) malzemeler + günün ilk vakası',
      },
      {
        agent: 'Gergin Omurilik (Tethered Cord — Konus L2–L3 Altında) & Kompleks SBO’da Spinal Anestezi',
        detail: 'Düşük yerleşimli ve posterior duraya yapışık omurilik standart lomber ponksiyon sırasında iğneyle doğrudan delinir!',
        alternative: 'Genel anestezi, periferik sinir bloğu veya güncel MRG ile normal seviye doğrulanmışsa lezyon üstü deneyimli epidural',
      },
      {
        agent: 'Süksinilkolin (Parapleji, Spastisite, Kas Atrofisi veya Yeni Tethered Cord İlerlemesinde!)',
        detail: 'Ekstrasinaptik AChR up-regülasyonu nedeniyle ani ölümcül hiperkalemik kardiyak arrest riski taşır!',
        alternative: 'Rokuronyum + üst ekstremiteden kantitatif TOF + Sugammadeks',
      },
      {
        agent: 'Aktif VP Şant Disfonksiyonu / Yüksek KİB’de Nöroaksiyel Anestezi',
        detail: 'Lomber BOS kaçağı kraniyospinal basınç gradyanı oluşturarak ani tonsiller herniasyon yapar!',
        alternative: 'Önce acil şant revizyonu; hayati acilde KİB kontrollü Propofol TIVA genel anestezi',
      },
    ],
    caution: [
      {
        agent: 'Opere Miyelomeningoselde Epidural Anestezi (Skarlı / Yapışık Epidural Boşluk)',
        detail: 'Ligamentum flavum yokluğu ve fibrozis nedeniyle yüksek kazara dural ponksiyon, yamalı/yetersiz blok ve aşırı kraniyal yayılım riski vardır!',
        alternative: 'Güncel MRG + USG kılavuzluğuyla lezyon üstü sağlam aralıktan küçük titre dozlar; başarı garantisi olmadığını hastaya anlat',
      },
      {
        agent: 'Nefrotoksik Ajanlar (NSAİİ, Aminoglikozid, IV Kontrast — Kronik Nörojenik Mesane/KBH’de)',
        detail: 'Tekrarlayan İYE ve vezikoüreteral reflü nedeniyle gizli böbrek fonksiyon bozukluğu sıktır!',
        alternative: 'Preop kreatinin/eGFR kontrolü, Parasetamol + renal güvenli antibiyotik ve yeterli hidrasyon',
      },
      {
        agent: 'Uzun Etkili Opioidler & Sedatifler (Chiari Tip II / Santral Apne / Ağır Kifoskolyozda)',
        detail: 'Beyin sapı solunum merkezi basısı nedeniyle post-op apne ve hiperkapnik solunum arresti oluşturabilir!',
        alternative: 'Opioid-sparing multimodal analjezi + kısa etkili Remifentanil + post-op apne/SpO₂ monitörizasyonu',
      },
    ],
    preferred: [
      {
        agent: 'Lateks-Free Genel Anestezi (Propofol TIVA / Sevofluran + Remifentanil + Rokuronyum / Sugammadeks)',
        detail: 'Kompleks disrafizm, tethered cord, skarlı bel veya Chiari II/şant varlığında en öngörülebilir ve güvenli tekniktir.',
      },
      {
        agent: 'İzole SBO’da (Konus L1–L2 Normal · Cilt & Nöroloji Normal) Standart Spinal veya Epidural Anestezi',
        detail: 'İzole kemik ark defektinde nöroaksiyel kontrendike değildir; USG kılavuzluğu girişi kolaylaştırır.',
      },
      {
        agent: 'USG Kılavuzlu Periferik Sinir Blokları (Alt Ekstremite / Ortopedik Cerrahilerde)',
        detail: 'Spinal kord ve skarlı epidural boşluktan tamamen uzak kalarak mükemmel opioid-sparing analjezi sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Antimuskarinikler (Oksibutinin / Solifenasin — Nörojenik Mesane) & Oral/İntratekal Baklofen',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM (BAKLOFEN ASLA KESİLMEZ!)',
        timing: 'Sabah dozları alınır; intratekal Baklofen pompası varsa koterden korunur',
        rationale: 'Mesane spazmı ve ölümcül Baklofen yoksunluğunu önler.',
      },
      {
        drugClass: 'Profilaktik İYE Antibiyotikleri & Antiepileptikler (Hidrosefali/Şant İlişkili Nöbet Varsa)',
        action: 'continue',
        actionLabel: 'KESİNTİSİZ DEVAM + CERRAHİ PROFİLAKSİYİ İDRAR KÜLTÜRÜNE GÖRE AYARLA',
        timing: 'Sabah devam; kronik kateterli hastada dirençli üropatojenlere karşı kültür bazlı antibiyotik',
        rationale: 'Ürolojik/abdominal cerrahide perioperatif ürosepsisi ve nöbeti önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Şüpheli VP Şant Disfonksiyonu (Baş Ağrısı, Kusma, Papilödem, Letarji) veya Yeni Chiari Tip II Stridor / Apne / İlerleyici Tethered Cord Defisiti',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — Acil Nöroşirürji & Kraniyal/Spinal MRG Değerlendirmesi',
      detail: 'Tedavi edilmemiş şant tıkanıklığı ve beyin sapı basısı perioperatif herniasyon ve solunum arresti nedenidir.',
    },
    {
      condition: 'Orta Hat Cilt Bulgulu (Lipom, Kıl Kümesi, Dermal Sinüs) veya Opere Spina Bifida Hastasında Nöroaksiyel Planlanıp Güncel Lomber MRG Olmaması',
      decision: 'individualize',
      decisionLabel: 'MRG OLMADAN NÖROAKSİYEL YAPMA — Ya MRG Çek ya da Doğrudan Genel Anestezi / Periferik Blok Seç!',
      detail: 'Konus seviyesi bilinmeden yapılan spinal girişim kalıcı omurilik hasarı yaratır.',
    },
    {
      condition: 'Stabil Spinal Disrafizm (Lateks-Free Hazırlık Tam · Şant/Chiari Stabil · Nöroaksiyel vs GA Planı Net)',
      decision: 'proceed',
      decisionLabel: '%100 LATEKS-FREE İLK VAKA, SÜKSİNİLKOLİN YASAĞI & OSTEOPOROZ KORUMASIYLA DEVAM',
      detail: 'Güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Disrafizm tipi (izole SBO vs kompleks SBO/tethered cord vs opere meningosel/miyelomeningosel), bel cildinin fizik muayenesi (kıl kümesi, lipom, gamze, skar!), mevcut motor/duyusal/sfinkter defisitleri (yazılı kayıt!), VP şant varlığı ve fonksiyonu, Chiari II belirtileri (stridor, apne, disfaji), lateks alerjisi, kifoskolyoz ve alt ekstremite kırık/kontraktür öyküsü alınır.',
      ],
      diagnosticsAndLabs: [
        'Nöroaksiyel düşünülüyorsa güncel lomber MRG (konus seviyesi!) + Chiari II/şant şüphesinde beyin MRG/BT; tüm kronik nörojenik mesaneli hastalarda kreatinin/eGFR, elektrolitler ve idrar kültürü; ağır kifoskolyozda akciğer grafisi ve SFT (FVC)!',
      ],
      optimizationAndConsults: [
        'Ameliyathane ve PACU’da %100 LATEKS-FREE protokolü önceden aktive edilip hasta GÜNÜN İLK VAKASI planlanır; gebelerde 2.–3. trimesterde Anestezi + Kadın Doğum + Nöroşirürji ortak doğum/anestezi planı oluşturulur.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'İzole SBO’da nöroaksiyel güvenlidir. Kompleks SBO / tethered cordda SPİNAL ✕; opere miyelomeningoselde çoğunlukla genel anestezi (veya güncel MRG ile lezyon üstü deneyimli epidural) ya da USG periferik sinir bloğu tercih edilir.',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörizasyonu + üst ekstremiteden kantitatif TOF + sürekli çekirdek ısı probu + lateks-free foley/ekipman; Chiari II’de boyun nötr konumda korunur.',
      ],
      airwayManagement: [
        'Chiari Tip II’de aşırı boyun ekstansiyonundan kaçınılır (video laringoskopi + nötr boyun!), beyin sapı aspirasyon riski varsa Rokuronyum RSI (Süksinilkolin ✕!) uygulanır.',
      ],
      inductionAndMaintenance: [
        'Propofol/Sevofluran + Remifentanil + Rokuronyum güvenlidir; intraop ani bronkospazm + hipotansiyon + döküntü gelişirse ilk akla gelecek tanı LATEKS ANAFİLAKSİSİ (IV Adrenalin!) olmalıdır!',
      ],
      ventilationFluidPosition: [
        'Kifoskolyozda akciğer koruyucu ventilasyon; osteoporotik ve duyusuz alt ekstremitelerde patolojik kırık, bası yarası ve aşırı sıcak battaniye yanığına karşı ekstra özen gösterilir.',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile üst koldan TOF ≥ 0,95 doğrulanır; Chiari II hastasında öksürme/ıkınma azaltılarak yumuşak ekstübasyon yapılır ve ekstübasyon sonrası stridor/apne yakından izlenir!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Chiari Tip II, ağır kifoskolyoz veya yeni nöroaksiyel girişim yapılan hastalar PACU/HDU’da stridor, santral apne ve bazal motor/duyu karşılaştırması altında izlenir.',
      ],
      analgesiaStrategy: [
        'Parasetamol + uygun olguda USG periferik sinir bloğu + minimal titre kısa etkili opioid (Chiari II apne & KBH’de NSAİİ dikkati!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Nöroaksiyel yapılmış hastada yeni/artan bacak güçsüzlüğü, uyuşma veya sfinkter kaybı varsa ACİL SPİNAL MRG çekilir (kord travması/hematom ayrımı!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'spinal-dysraphism-neuraxial-matrix-and-latex',
      title: 'ASRA / Chestnut’s Nöroaksiyel Güvenlik Matrisi & Spina Bifida Lateks-Free Altın Kuralları',
      badge: 'Nöroaksiyel Matris & Lateks',
      tone: 'indigo',
      items: [
        'İzole SBO (Tek/Düşük Kemik Defekti · Cilt Normal · Nöroloji Normal · Konus L1–L2): Spinal ve epidural GÜVENLİ (tercihen defektin üstündeki normal aralıktan ve USG kılavuzluğuyla).',
        'Kompleks SBO (Kıl Kümesi / Lipom / Dermal Sinüs / Diastematomiyeli) & Gergin Omurilik (Tethered Cord — Konus L2–L3 Altında!): SPİNAL MUTLAK ✕ (doğrudan kord delinmesi!). Epidural yalnızca güncel MRG’de normal anatomisi kanıtlanmış lezyon üstü aralıktan (deneyimli ellerde!) veya doğrudan genel anestezi!',
        'Opere Miyelomeningosel: Skarlı/yapışık epidural boşluk nedeniyle yüksek dural ponksiyon, yamalı/tek taraflı blok ve aşırı başa çıkma riski vardır; ayrıca %80–90 Chiari II + VP şant bulunduğundan KİB yüksekliği mutlaka dışlanır! Seçilmiş stabil hastada MRG ile lezyon üstü düşük hacimli yavaş titre epidural uygulanabilir, aksi halde genel anestezi seçilir.',
        'Lateks-Free Protokolü: Spina bifida hastası günün İLK VAKASI alınır; kapıya “LATEKS-FREE” uyarısı asılır; nitril/neopren eldiven, silikon foley, lateks-free enjektör/IV set/turnike/tansiyon manşonu kullanılır ve Adrenalin hazır bulundurulur.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Spinal Disrafizmde İki Acil Kriz: İntraoperatif Lateks Anafilaksisi vs Chiari Tip II Stridor / KİB Herniasyonu',
    subtitle: 'Ani Bronkospazm-Hipotansiyon veya Ekstübasyon Sonrası Şiddetli Stridor / Akut Nörolojik Kötüleşmede İlk 60 Saniye',
    triggers: [
      'Gözden kaçan lateks eldiven, foley sonda, turnike veya flakon teması (Tip I Lateks Anafilaksisi!)',
      'Chiari Tip II’de boyun hiperekstansiyonu, şant disfonksiyonu veya dural ponksiyon (Vokal kord parezisi / tonsiller herniasyon!)',
    ],
    recognition: [
      'LATEKS ANAFİLAKSİSİ: Temastan 15–45 dk sonra ani derin hipotansiyon, şiddetli bronkospazm (Ppeak ↑↑↑), taşikardi ve ciltte ürtiker/eritem!',
      'CHİARİ II / ŞANT KRİZİ: Ekstübasyon sonrası yüksek perdeli inspiratuvar stridor, apne, bradikardi/HT (Cushing!), anizokori veya uyanmama!',
    ],
    immediateSteps: [
      '1. LATEKS ANAFİLAKSİSİ İSE: Tüm olası lateks temasını DERHAL kes (eldiven/sonda/turnike değiştir!), %100 O₂ ver, agresif izotonik sıvı bolüsü ve derhal IV ADRENALİN (50–100 µg titre bolüsler → gerekirse 0,05–0,2 µg/kg/dk infüzyon!) başlat; bronkospazmda inhale Salbutamol + IV Hidrokortizon / antihistaminik ekle ve 1.–3. saat serum triptaz gönder!',
      '2. CHİARİ II STRİDOR / APNE VEYA KİB HERNİASYONU İSE: Boynu derhal nötr orta hatta al, başı 30° yükselt, CPAP/%100 O₂ ile destekle — dirençli stridor/apnede (bilateral vokal kord parezisi!) gecikmeden küçük çaplı tüple reentübe et! KİB/şant tıkanıklığı şüphesinde %3 Hipertonik Salin / Mannitol + ACİL NÖROŞİRÜRJİ (şant tap/revizyon)!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=anaphylaxis',
    portalEmergencyLabel: 'Perioperatif Anafilaksi (Lateks!) Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Disrafizm tipi (izole SBO vs kompleks/tethered cord vs opere miyelomeningosel), bel cildi muayenesi ve güncel lomber MRG (konus seviyesi!) doğrulandı',
    'Gergin omurilik / düşük konusta SPİNAL kesinlikle dışlandı; VP şant fonksiyonu ve Chiari Tip II belirtileri (stridor/apne/KİB) kontrol edildi',
    'Ameliyathane ve PACU’da %100 LATEKS-FREE protokolü kuruldu ve hasta günün İLK VAKASI planlandı',
    'Parapleji/denervasyonda Süksinilkolin dışlandı; Rokuronyum + üst ekstremiteden kantitatif TOF + Sugammadeks hazırlandı',
    'Osteoporotik alt ekstremite kırık/bası koruması, duyusuz cilt yanık koruması ve nörojenik mesane/KBH değerlendirmesi tamamlandı',
  ],
  contextualLinks: [
    {
      label: 'Chiari Malformasyonu Tip I–II (ORPHA:268882 · Beyin Sapı Stridoru, Herniasyon & Obstetrik)',
      href: '#arac=comorbidities&sub=chiari-malformation',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Siringomiyeli ve Siringobulbi (ORPHA:3280 · Sirinks BOS Basıncı, Pelerin Duyu & Siringobulbi)',
      href: '#arac=comorbidities&sub=syringomyelia',
      badge: 'Öksüz · Nöroloji',
    },
    {
      label: 'Spinal Kord Yaralanması — SCI (Parapleji, Sch Yasağı, Osteoporoz & Lateks)',
      href: '#arac=comorbidities&sub=spinal-cord-injury',
      badge: 'Nöroloji',
    },
    {
      label: 'Kifoskolyoz (Restriktif Akciğer Mekaniği & Zor Nöroaksiyel Anatomisi)',
      href: '#arac=comorbidities&sub=kyphoscoliosis',
      badge: 'Solunum',
    },
    {
      label: 'Anafilaksi Acil Protokolü (Tip I Lateks Anafilaksisi — Adrenalin & Triptaz)',
      href: '#arac=emergencies&sub=anaphylaxis',
      badge: 'Acil Kriz',
    },
    {
      label: 'KİBAS / Akut İKB Krizi Protokolü (VP Şant Disfonksiyonu & Herniasyon)',
      href: '#arac=emergencies&sub=icp-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Sugammadeks Protokolü (Üst Ekstremiteden TOF ≥ 0,95 Tam Solunum Derlenmesi)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Neal JM, Barrington MJ, Brull R, et al. ASRA Practice Advisory on Neurologic Complications Associated With Regional Anesthesia & Chestnut DH, et al. Chestnut’s Obstetric Anesthesia (6th Ed.) — Spinal Dysraphism & Tethered Cord.',
      type: 'guideline',
      note: 'İzole SBO vs kompleks SBO/tethered cord nöroaksiyel karar ağacı, düşük konusta spinal kord delinmesi riski ve opere miyelomeningoselde epidural sınırlamaları.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Tidmarsh MD, May AE. Epidural Anaesthesia and Neural Tube Defects. Int J Obstet Anesth. 1998;7:111–114.',
      type: 'textbook',
      note: 'Tip I lateks alerjisi (%20–65), Chiari Tip II / VP şant, Süksinilkolin hiperkalemi yasağı, nörojenik mesane ve osteoporoz pozisyon koruması.',
    },
    {
      citation:
        'Orphanet Rare Disease Database — Spina bifida and other spinal dysraphisms (ORPHA:823) & Open spinal dysraphism with a myelomeningocele (ORPHA:93969).',
      type: 'orphan',
      note: 'ORPHA:823 ve ORPHA:93969 klinik sınıflama, Chiari II birlikteliği ve uzun dönem multisistem komplikasyonları.',
    },
  ],
};
