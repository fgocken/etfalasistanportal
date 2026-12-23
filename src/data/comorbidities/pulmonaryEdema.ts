import { ComorbidityDefinition } from '../../types/comorbidities';

export const pulmonaryEdema: ComorbidityDefinition = {
  id: 'pulmonary-edema',
  name: 'Pulmoner Ödem (6 Klinik Alt Tip: CPE · NPPE · NPE · REPE · İlaç · HAPE)',
  englishName:
    'Pulmonary Edema — Cardiogenic (CPE / SCAPE), Negative Pressure (NPPE), Neurogenic (NPE), Reexpansion (REPE), Drug-Induced (DIPE) & High-Altitude (HAPE)',
  shortCode: 'Pulmoner Ödem',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['kardiyovaskuler', 'norolojik_noromuskuler'],
  aliases: [
    'Pulmoner Ödem',
    'Pulmonary Edema',
    'Akciğer Ödemi',
    'Akut Akciğer Ödemi',
    'Flash Pulmonary Edema',
    'Pembe Köpüklü Balgam',
    'Cardiogenic Pulmonary Edema',
    'Kardiyojenik Pulmoner Ödem',
    'Kardiyojenik Akciğer Ödemi',
    'CPE',
    'SCAPE',
    'Sympathetic Crashing Acute Pulmonary Edema',
    'Negative Pressure Pulmonary Edema',
    'Negatif Basınçlı Pulmoner Ödem',
    'Post-Obstrüktif Pulmoner Ödem',
    'NPPE',
    'POPE',
    'Laringospazm Akciğer Ödemi',
    'Müller Manevrası',
    'Neurogenic Pulmonary Edema',
    'Nörojenik Pulmoner Ödem',
    'NPE',
    'Reexpansion Pulmonary Edema',
    'Reekspansiyon Pulmoner Ödemi',
    'REPE',
    'Drug-Induced Pulmonary Edema',
    'İlaç Kaynaklı Pulmoner Ödem',
    'DIPE',
    'Nalokson Akciğer Ödemi',
    'Tokolitik Akciğer Ödemi',
    'TACO',
    'TRALI',
    'High-Altitude Pulmonary Edema',
    'Yüksek İrtifa Akciğer Ödemi',
    'Yüksek İrtifa Pulmoner Ödemi',
    'HAPE',
    'Non-Kardiyojenik Pulmoner Ödem',
    'Starling Denklemi',
  ],
  tags: [
    { label: 'Önce Alt Tipi Ayırt Et: Hidrostatik (CPE/SCAPE) vs Non-Kardiyojenik', tone: 'indigo' },
    { label: 'NPPE / NPE / REPE / HAPE’de Furosemid 1. Basamak DEĞİLDİR!', tone: 'rose' },
    { label: 'Anestezinin #1 Acili: Ekstübasyonda NPPE (CPAP/PEEP · 12–24 sa Düzelir)', tone: 'amber' },
    { label: 'ESC Akut KY · BTS Plevra 2023 · WMS HAPE 2024 · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ESC Akut KY 2021/2023 · BTS Plevral Hastalık 2023 · WMS HAPE 2024 · Stoelting’s 8. Baskı · Miller’s 10. Baskı',
  summary:
    'Pulmoner ödem, pulmoner kapillerlerden interstisyum ve alveollere net sıvı geçişinin lenfatik drenaj kapasitesini aşmasıyla gelişen, ani hipoksemi, kompliyans kaybı ve pembe köpüklü balgamla seyreden akut yaşamı tehdit eden bir sendromdur. Perioperatif yönetimin en kritik adımı **“tüm akciğer ödemlerine refleks olarak Furosemid verme” tuzağından kaçınıp 6 klinik alt tipi yatak başında hızla ayırmaktır**: (1) **Kardiyojenik (CPE / SCAPE):** Hidrostatik (`PAWP > 18 mmHg`) — **NIV + IV Nitrogliserin** (SCAPE’de yüksek doz!) ve yalnızca volüm yükü varsa diüretik; (2) **Negatif Basınçlı (NPPE):** Anestezinin #1 acili (ekstübasyonda ETT ısırma / laringospazm) — obstrüksiyonu aç + **CPAP/PEEP**, rutin diüretik VERME; (3) **Nörojenik (NPE):** SAK/TBI sonrası katekolamin fırtınası — **ICP/CPP dengesi**, agresif diürezden kaçın; (4) **Reekspansiyon (REPE):** `> 1–1,5 L` hızlı plevral drenaj veya OLV sonrası tek taraflı ödem — drenajı durdur + **O₂/CPAP + etkilenen taraf üstte**; (5) **İlaç Kaynaklı (DIPE):** **Nalokson** bolusu, obstetrik **β₂-tokolitikler**, oksitosin, protamin, HCTZ ve **TACO vs TRALI**; (6) **Yüksek İrtifa (HAPE):** Heterojen HPV stres yetmezliği — **O₂ + acil iniş + Nifedipin** (Furosemid zararlı!).',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — DİÜRETİK TUZAĞI & ALT TİPE ÖZGÜ YASAKLAR',
    message:
      '1) REFLEKS FUROSEMİD VERME! NPPE, NPE, REPE, TRALI VE HAPE’DE HASTA ÇOĞUNLUKLA ÖVOLEMİK VEYA İNTRAVASKÜLER HİPOVOLEMİKTİR — AGRESİF DİÜREZ ŞOK, AKUT BÖBREK HASARI, SAK’TA SEREBRAL VAZOSPAZM/CPP ÇÖKÜŞÜ VE HAPE’DE HEMOKONSANTRASYON YAPAR! 2) SCAPE (SKB ≥ 160–180 mmHg ANİ KARDİYOJENİK ÖDEM) BİR VOLÜM YÜKÜ DEĞİL VAZOKONSTRİKSİYON/REDİSTRİBÜSYON KRİZİDİR — TEMEL TEDAVİ YÜKSEK DOZ IV NİTROGLİSERİN + NIV’DİR; RUTİN MORFİN VERME (ESC SINIF III ZARAR)! 3) REPE’Yİ ÖNLEMEK İÇİN TEK SEANSTA > 1,0–1,5 L PLEVRAL SIVI BOŞALTMA VEYA PLEVRAL BASINÇ −20 cmH₂O ALTINA İNERSE/ÖKSÜRÜK BAŞLARSA DRENAJI ANINDA DURDUR! 4) OPİOİD GERİ ÇEVİRMEDE YÜKSEK DOZ NALOKSON BOLUSU (≥ 0,4 mg) KATEKOLAMİN FIRTINASIYLA ANİ PULMONER ÖDEM YAPAR — 20–40 mcg TİTRE ET! 5) NÖROJENİK ÖDEMDE YÜKSEK PEEP VE PERMİSİF HİPERKAPNİ ICP’Yİ FIRLATIR — NORMOKAPNİ + CPP ≥ 60–70 mmHg KORU!',
  },
  cockpitHighlights: [
    {
      label: 'Birincil Yatak Başı Ayrım',
      value: 'Hidrostatik vs Geçirgenlik',
      detail: 'CPE/SCAPE/TACO: PAWP > 18, BNP ↑, NTG + NIV (± diüretik) · NPPE/REPE/TRALI/HAPE: Diüretik 1. basamak DEĞİL!',
      tone: 'indigo',
    },
    {
      label: 'Ameliyathanenin #1 Acili',
      value: 'NPPE (Laringospazm / Isırma)',
      detail: '−50 ila −140 cmH₂O efor → dakikalar içinde pembe köpük · Havayolunu aç + PEEP/CPAP + O₂ → 12–24 sa düzelir!',
      tone: 'rose',
    },
    {
      label: 'Önlenebilir 3 İyatrojenik Tetik',
      value: 'REPE · Nalokson · Tokolitik',
      detail: 'Plevra drenajı ≤ 1–1,5 L · Nalokson 20–40 mcg titre · β₂-tokolitik + steroid + fazla kristaloidten kaçın!',
      tone: 'amber',
    },
    {
      label: 'Özel İki Mekanizma',
      value: 'NPE (CPP!) · HAPE (Nifedipin)',
      detail: 'NPE: ICP kontrolü + normokapni + CPP ≥ 60–70 · HAPE: O₂ + iniş + Nifedipin (Furosemid ✕, N₂O ✕)!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Starling Sıvı Filtrasyon Denklemi: `Qf = Kf × [(Pc − Pi) − σ × (πc − πi)]`. Normal akciğerde hafif net dışa filtrasyon pulmoner lenfatikler tarafından sürekli temizlenir (`~20 mL/sa` → kronik yükte `> 10 kat` artabilir). `Qf` lenfatik drenajı aştığında önce peribronkovasküler **interstisyel ödem** (kompliyans ↓, hipoksemi), ardından sıkı alveoler epitel bariyeri yıkılarak **alveoler taşma (pembe köpüklü balgam, ağır intrapulmoner şant!)** gelişir.',
    'Hidrostatik (Kardiyojenik) vs Artmış Geçirgenlik (Non-Kardiyojenik) Mekanizması: **Kardiyojenik ödemde (CPE/SCAPE/TACO)** temel sorun sol atriyal/pulmoner kapiller hidrostatik basınç artışıdır (`Pc ↑`, `PAWP > 18 mmHg`); endotel sağlamdır → düşük proteinli transüda (`ödem/plazma protein < 0,5`). **Geçirgenlik ödeminde (TRALI, bazı DIPE, geç NPE/REPE)** endotel ve alveoler epitel hasarlıdır (`Kf ↑`, `σ ↓`) → normal `PAWP`’ye rağmen protein-zengin eksüda (`ödem/plazma protein > 0,65–0,70`) alveollere dolar.',
    'Bimodal / Karışık Mekanizmalar (NPPE · NPE · REPE · HAPE): **NPPE’de** kapalı glottise karşı `−50` ila `−140 cmH₂O` inspiratuar efor (Müller manevrası) aynı anda hem interstisyel basıncı düşürür (`Pi ↓↓`), hem sağ kalbe venöz dönüşü artırır, hem de LV transmural afterload’unu fırlatarak (`Pc ↑↑`) kapiller stres yetmezliği yapar. **NPE’de** medüller sempatik fırtına (“blast injury”) kısa süreli devasa hidrostatik basınç artışı + doğrudan endotel geçirgenlik hasarı oluşturur. **REPE’de** mekanik gerilme + iskemi–reperfüzyon oksidatif stresi + sürfaktan kaybı rol oynar. **HAPE’de** ise heterojen hipoksik pulmoner vazokonstriksiyon (HPV) kasılmamış kapiller yataklarda aşırı perfüzyon ve yüksek basınçlı kapiller stres rüptürüne yol açar.',
    'Gaz Değişimi & POCUS Korelasyonu: Alveoler taşma fizyolojik **sağdan sola şantı (`Qs/Qt`)** artırarak `FiO₂` artışına dirençli hipoksemi, FRC azalması, akciğer kompliyansında sert düşüş ve hipoksik pulmoner vazokonstriksiyon (PVR ↑) yaratır. Akciğer USG’de (POCUS) ≥ 3/interkostal aralık **diffüz bilateral B-çizgileri** (REPE’de tek taraflı!) saniyeler içinde tanıyı koydurur; eşzamanlı **EKO + IVC** kardiyojenik vs non-kardiyojenik ayrımını netleştirir.',
  ],
  severityClassification: {
    title: '6 Pulmoner Ödem Alt Tipinin Yatak Başı Ayırıcı Tanı & Tedavi Matrisi',
    rows: [
      {
        stage: '1. Cardiogenic Pulmonary Edema (CPE & SCAPE)',
        criteria:
          'Mekanizma: Hidrostatik (`PAWP > 18 mmHg`) · Tetik: Dekompanse HFrEF/HFpEF, AKS, akut MY/AY, hipertansif kriz (**SCAPE**), hızlı AF, TACO · POCUS/Radyoloji: Bilateral diffüz B-çizgileri, plevral efüzyon, kardiyomegali, **dilate/kollabe olmayan IVC**, düşük EF veya akut kapak yetmezliği · BNP ↑↑',
        anestheticImplication:
          '**NIV (CPAP/BiPAP) + IV Nitrogliserin** (SCAPE’de yüksek doz bolus/infüzyon!) birincildir! **Furosemid: EVET — ancak yalnızca gerçek volüm yükü varsa** (pure SCAPE’de önce vazodilatör + NIV!). Rutin Morfin ✕. Şok (`SKB < 90`) varsa vazodilatör ✕ → Noradrenalin ± Dobutamin/Milrinon!',
      },
      {
        stage: '2. Negative Pressure Pulmonary Edema (NPPE / Post-Obstrüktif)',
        criteria:
          'Mekanizma: Bimodal (`Pi ↓↓` −50 ila −140 cmH₂O + venöz dönüş ↑ + LV afterload ↑) · Tetik: **Tip I:** Ekstübasyonda ETT ısırma, laringospazm (genç kaslı hasta!); **Tip II:** Kronik üst havayolu obstrüksiyonunun (tonsillektomi/guatr/trakea) cerrahi giderilmesi · Başlangıç: Dakikalar içinde (nadiren 2–4 sa) · Normal kalp boyutu & normal BNP/IVC',
        anestheticImplication:
          '**Furosemid: HAYIR (1. basamak değil / hipovolemi yapar!)** · **1)** Obstrüksiyonu anında aç (bite-block, çene itme, Propofol/Süksinilkolin), **2)** O₂ + **CPAP/NIV veya ETT + PEEP 5–10 cmH₂O**, **3)** Destekleyici izlem (**12–24 saatte hızla düzelir**; steroidin yararı kanıtlanmamış!).',
      },
      {
        stage: '3. Neurogenic Pulmonary Edema (NPE)',
        criteria:
          'Mekanizma: Sempatik/katekolamin fırtınası (“blast injury” — geçici hidrostatik pik + endotel geçirgenlik hasarı ± **Takotsubo / nörojenik sersemlemiş miyokard**) · Tetik: Anevrizmal **SAK** (en sık), ağır **TBI**, İKK, status epileptikus, beyin sapı herniasyonu · Başlangıç: Hiperakut (`< 30–60 dk`) veya geç (`12–24 sa`)',
        anestheticImplication:
          '**Furosemid: DİKKAT / AGRESİF DİÜREZDEN KAÇIN** (hipovolemi SAK’ta vazospazmı ve CPP düşüşünü tetikler!) · **1)** ICP kontrolü + primer beyin tedavisi, **2)** **Normokapni (`PaCO₂ 35–40` — permisif hiperkapni ✕!)**, **3)** Dikkatli PEEP (5–10) + **CPP ≥ 60–70 mmHg** (Noradrenalin), **4)** EKO ile Takotsubo dışla!',
      },
      {
        stage: '4. Reexpansion Pulmonary Edema (REPE)',
        criteria:
          'Mekanizma: Kronik kollabe akciğerde (`≥ 3–7 gün`) ani reekspansiyon → mekanik stres + iskemi-reperfüzyon ROS + sürfaktan kaybı + `Pi ↓` · Tetik: **`> 1–1,5 L` hızlı plevral sıvı/pnömotoraks drenajı**, yüksek negatif aspirasyon veya uzun **OLV / torakotomi** sonrası reekspansiyon · Radyoloji: Klasik **TEK TARAFLI** infiltrat!',
        anestheticImplication:
          '**Furosemid: HAYIR (üçüncü boşluğa sıvı kaçışıyla şok gelişebilir!)** · **Önleme:** Tek seansta `≤ 1–1,5 L`, öksürük/göğüs ağrısı veya `Pplevra < −20 cmH₂O` ise DUR! · **Tedavi:** Drenajı/aspirasyonu kes, O₂ + CPAP/PEEP, **etkilenen taraf ÜSTTE lateral dekübit** (şantı azaltır), dikkatli volüm desteği!',
      },
      {
        stage: '5. Drug-Induced Pulmonary Edema (DIPE) & TACO / TRALI',
        criteria:
          'Mekanizma: Katekolamin deşarjı (**Nalokson**), sıvı retansiyonu + yüksek debi (**β₂-tokolitik + steroid + sıvı**, **Oksitosin**), ağır vazokonstriksiyon (**Metilergonovin/Karboprost/Kokain**), idiyosenkratik/immün geçirgenlik (**Protamin**, **HCTZ**, **Eroin/Metadon**, **Salisilat**, **TRALI**, sitotoksikler)',
        anestheticImplication:
          '**Sorumlu ilacı/transfüzyonu ANINDA KES!** · **TACO / Tokolitik / Oksitosin sıvı yükü:** NIV + **Furosemid** · **Nalokson / TRALI / HCTZ / Opioid / Salisilat (geçirgenlik):** **Diüretik zararlı olabilir** → destekleyici O₂ + NIV/akciğer koruyucu IMV (HCTZ’de **ömür boyu tekrar maruziyet YASAK!**).',
      },
      {
        stage: '6. High-Altitude Pulmonary Edema (HAPE)',
        criteria:
          'Mekanizma: `> 2.500–3.000 m` hızlı çıkış → **heterojen hipoksik pulmoner vazokonstriksiyon (HPV)** → `mPAP ↑↑` (`PAWP` normal!) → kasılmamış kapillerlerde **stres rüptürü** · Başlangıç: Çıkıştan 2–5 gün sonra; yama tarzı/sağ orta zon infiltrat, ağır hipoksemi, pembe köpüklü balgam (± HACE)',
        anestheticImplication:
          '**Furosemid & Morfin: HAYIR / ZARARLI!** (irtifa diürezi + hemokonsantrasyon → şok/tromboz!) · **1)** **Yüksek akımlı O₂ (`SpO₂ > %90`) + acil iniş (`≥ 500–1.000 m`) / hiperbarik çanta**, **2)** **Nifedipin** (30 mg SR PO q12sa), **3)** Anestezide `N₂O` ✕, elektif cerrahiyi tam iyileşmeye kadar ertele!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '“Pembe Köpüklü Balgam = Furosemid” Refleksini Kır — İlk 60 Saniyede Alt Tipi Ayır!',
      content:
        'Ameliyathane, PACU veya YBÜ’de ani pulmoner ödem geliştiğinde önce **tetikleyici öyküyü** (ekstübasyon obstrüksiyonu? plevral drenaj/OLV? kafa içi olay? Nalokson/kan ürünü/tokolitik? hipertansif kriz/AKS? yüksek irtifa?) ve **POCUS (B-çizgileri + IVC + kalp)** bulgusunu kontrol et. Diüretik yalnızca **gerçek volüm yüklü hidrostatik ödemde (CPE / TACO / tokolitik sıvı yükü)** endikedir!',
    },
    {
      number: 2,
      title: 'Kardiyojenik Ödem & SCAPE’de NIV (CPAP/BiPAP) + IV Nitrogliserin Hayat Kurtarır!',
      content:
        'Pozitif havayolu basıncı (CPAP 5–10 cmH₂O / BiPAP) alveolleri açarken eşzamanlı olarak venöz dönüşü ve **LV transmural afterload’unu** düşürür, entübasyon ve mortalite oranını anlamlı azaltır. Hipertansif **SCAPE (`SKB ≥ 160–180 mmHg`)** tablosunda temel sorun aşırı sempatik vazokonstriksiyondur: **yüksek doz IV Nitrogliserin + NIV** ile dakikalar içinde dramatik düzelme sağlanır; ESC kılavuzu rutin **Morfin kullanımına karşıdır (Sınıf III)**!',
    },
    {
      number: 3,
      title: 'NPPE (Anestezinin #1 Ödemi): Ekstübasyonda Isırma Bloğu Kullan, Krizde PEEP/CPAP Uygula!',
      content:
        'Genç, kaslı hastalarda uyanma sırasında ETT’yi ısırma veya laringospazm saniyeler içinde `−100 cmH₂O` negatif intratorasik basınç üretip NPPE başlatır. **Korunma:** Ekstübasyon öncesi yumuşak **bite-block**, tam NMB derlenmesi (`TOFR ≥ 0,95`) ve temiz orofarenks aspirasyonu. **Tedavi:** Havayolunu aç + **O₂ + CPAP/PEEP (5–10 cmH₂O)** — rutin Furosemid ve steroid verme; olguların büyük bölümü **12–24 saatte** tamamen açılır!',
    },
    {
      number: 4,
      title: 'Nörojenik Pulmoner Ödemde (NPE) Beyni Akciğer Uğruna Feda Etme: ICP & CPP Dengesi!',
      content:
        'SAK veya ağır TBI hastasında gelişen NPE’de klasik ARDS “permisif hiperkapnisi” serebral vazodilatasyonla **ICP’yi ölümcül düzeye çıkarır** → **normokapni (`PaCO₂ 35–40 mmHg`)** hedefle! PEEP’i `5–10 cmH₂O` bandında (ICP/CPP izleyerek) dikkatle titre et, **CPP ≥ 60–70 mmHg** koru, agresif diürezden ve ICP yüksekken Nitrogliserin/Nitroprussid gibi serebral venodilatörlerden kaçın; mutlaka **EKO ile Takotsubo** dışla!',
    },
    {
      number: 5,
      title: 'Reekspansiyon Ödemi (REPE) Büyük Ölçüde Önlenebilirdir: `≤ 1–1,5 L` Kuralı & Nazik Reekspansiyon!',
      content:
        'BTS 2023 Plevral Hastalık Kılavuzu: Uzun süredir kollabe akciğerde tek seansta **`≤ 1,0–1,5 L`** plevral sıvı boşalt; hasta öksürür, göğüs sıkışması tarifler veya plevral basınç **`−20 cmH₂O`** altına düşerse drenajı derhal durdur! Göğüs cerrahisinde uzun OLV sonrası akciğeri düşük basınçla yavaşça şişir. REPE gelişirse tek taraflı şantı azaltmak için **etkilenen taraf ÜSTTE lateral dekübit** + O₂/CPAP uygula ve gereksiz diürez yapma!',
    },
    {
      number: 6,
      title: 'Naloksonu Mikro-Doz Titre Et (`20–40 mcg`), Obstetrik Tokolitik + Sıvı Yükünü Sınırla & TACO/TRALI Ayır!',
      content:
        'Post-op opioid solunum depresyonunda `0,4 mg` ani IV Nalokson bolusu patlayıcı sempatik deşarjla **flash pulmoner ödem** tetikler — daima **`20–40 mcg` IV q2–3dk** titre et! Obstetrikte β₂-agonist tokolitik + steroid + agresif kristaloid kombinasyonu en sık iyatrojenik anne akciğer ödemi nedenidir. Transfüzyon sonrası gelişen ödemde **TACO** (hidrostatik → Furosemid + NIV) ile **TRALI** (immün geçirgenlik → diüretik ✕, destekleyici ventilasyon) ayrımını hızla yap!',
    },
    {
      number: 7,
      title: 'HAPE’de Tek Hayat Kurtarıcı Hipoksiyi ve HPV’yi Kırmaktır: O₂ + İniş + Nifedipin (Furosemid & N₂O ✕)!',
      content:
        'WMS 2024 kılavuzu: HAPE yüksek basınçlı ama **normal `PAWP`’li** heterojen HPV kapiller stres ödemidir. Tedavi **hemen yüksek akımlı O₂ (`SpO₂ > %90`) + irtifa inişi (`≥ 500–1.000 m`) / hiperbarik çanta + Nifedipin (30 mg SR q12sa)**’dir. **Furosemid ve Morfin kullanma!** Yüksek irtifadan inmiş veya HAPE geçirmiş hastada elektif cerrahiyi `≥ 1–2 hafta` ertele; acil anestezide **N₂O kesinlikle kullanma** ve PVR artışını önle!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Oksijenasyon (SpO₂ / PaO₂)',
      direction: 'up',
      target: 'SpO₂ ≥ %92–96 (KOAH eşlik ediyorsa %88–92 · HAPE’de > %90)',
      rationale: 'Hipoksemi hem sistemik/miyokardiyal iskemiyi derinleştirir hem de HPV üzerinden PVR’yi (özellikle HAPE ve CPE’de) daha da yükseltir.',
    },
    {
      parameter: 'Sistemik Kan Basıncı (SKB / OAB)',
      direction: 'avoid_swing',
      target: 'SCAPE’de SKB ilk saatte %20–25 ↓ · Şok/NPE’de OAB ≥ 65 (NPE’de CPP ≥ 60–70 mmHg)',
      rationale: 'SCAPE’de aşırı afterload düşürülmeden alveoler taşma durmaz; tersine NPE, REPE ve kardiyojenik şokta hipotansiyon organ/beyin perfüzyonunu çökertir.',
    },
    {
      parameter: 'Pozitif Havayolu Basıncı (CPAP / PEEP)',
      direction: 'up',
      target: 'CPE/NPPE/REPE: 5–10 cmH₂O · NPE: 5–10 cmH₂O (ICP/CPP izleyerek!)',
      rationale: 'Alveolleri açık tutar, şantı azaltır ve LV transmural afterload’unu düşürür; ancak NPE (ICP ↑) ve hipovolemik REPE/HAPE’de aşırı PEEP venöz dönüşü ve CPP’yi bozabilir.',
    },
    {
      parameter: 'İntravasküler Volüm & Sıvı Dengesi',
      direction: 'stable',
      target: 'CPE/TACO: Negatif sıvı dengesi (volüm yükü varsa) · NPPE/NPE/REPE/HAPE: Övolemi (agresif diürez ✕!)',
      rationale: 'Non-kardiyojenik alt tiplerde gereksiz diürez hipovolemi, vazospazm (SAK), şok (REPE) veya hemokonsantrasyon (HAPE) yaratır.',
    },
    {
      parameter: 'PaCO₂ (Ventilasyon Hedefi)',
      direction: 'stable',
      target: 'NPE: Kesin normokapni (35–40 mmHg) · Diğerleri: Akciğer koruyucu (VT 6–8 mL/kg PBW, Pplato < 30)',
      rationale: 'Hiperkapni ve asidoz hem ICP’yi (NPE) hem PVR’yi (HAPE/CPE) keskin biçimde yükseltir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NPPE, NPE (SAK/TBI), REPE, TRALI ve HAPE’de Refleks / Agresif IV Furosemid',
        detail:
          'Bu alt tiplerde temel mekanizma total vücut sıvı fazlalığı değildir (REPE’de üçüncü boşluk şoku, HAPE’de irtifa hemokonsantrasyonu, SAK/NPE’de serebral vazospazm riski vardır!). Agresif diürez hipotansiyon, ABH ve nörolojik kötüleşme yapar.',
        alternative: 'Altta yatan mekanizmaya yönelik tedavi: CPAP/PEEP + O₂ (NPPE/REPE), CPP/ICP desteği (NPE), O₂ + iniş + Nifedipin (HAPE); Furosemid yalnızca POCUS/klinik olarak kanıtlanmış volüm yükünde!',
      },
      {
        agent: 'Akut Kardiyojenik Pulmoner Ödemde & HAPE’de Rutin IV Morfin',
        detail:
          'ESC Akut KY kılavuzu (Sınıf III zarar): Morfin solunum depresyonu, invaziv mekanik ventilasyon ihtiyacı, YBÜ yatışı ve mortalite artışıyla ilişkilidir; HAPE’de hipoventilasyonla hipoksik HPV’yi ağırlaştırır.',
        alternative: 'Erken NIV (CPAP/BiPAP) + titre IV Nitrogliserin (SCAPE/CPE); şiddetli anksiyete/ağrıda altta yatan iskemi/hipoksiyi düzelt!',
      },
      {
        agent: 'Yüksek Doz Ani IV Nalokson Bolusu (≥ 0,4–2 mg) ile Opioid Geri Çevirme',
        detail:
          'Ağrılı/hiperkapnik post-op hastada ani tam μ-reseptör antagonizması patlayıcı katekolamin fırtınası, hipertansiyon, aritmi ve fulminan **Nalokson-indüklü pulmoner ödem** tetikler.',
        alternative: 'Solunum hızını geri getirecek en düşük dozda **20–40 mcg IV q2–3dk** titre et + BVM desteği!',
      },
      {
        agent: 'HAPE veya Persistan PHT’si Olan Hastada Azot Protoksit (N₂O)',
        detail:
          'N₂O pulmoner vasküler direnci (PVR) artırır, FiO₂’yi sınırlar ve difüzyon hipoksisi/pnömotoraks ekspansiyonu (REPE riski!) yaratır.',
        alternative: 'O₂ / hava karışımı + kısa etkili volatil veya TIVA',
      },
      {
        agent: 'HCTZ (Hidroklorotiyazid) İndüklü Pulmoner Ödem Öyküsünde Tekrar Maruziyet',
        detail:
          'Nadir ama hayatı tehdit eden immün/idiyosenkratik non-kardiyojenik pulmoner ödem (alımdan 10–150 dk sonra); yeniden maruziyette mortalitesi yüksek fulminan nüks gelişir.',
        alternative: 'Tiyazid dışı antihipertansif/diüretik (tıbbi alerji uyarısı işle!)',
      },
      {
        agent: 'Kardiyojenik Şoklu CPE’de (SKB < 90 mmHg) Vazodilatör / β-Bloker veya Yüksek ICP’li NPE’de IV Nitrogliserin/Nitroprussid',
        detail:
          'Şokta vazodilatör/β-bloker koroner perfüzyonu çökertir; yüksek ICP’li NPE hastasında nitrat/nitroprussid serebral venodilatasyonla ICP’yi tehlikeli biçimde artırır.',
        alternative: 'Kardiyojenik şokta Noradrenalin ± Dobutamin/Milrinon; NPE’de hipertansiyon gerekirse Nikardipin / Clevidipin / Esmolol (CPP koruyarak!)',
      },
    ],
    caution: [
      {
        agent: 'Obstetrik β₂-Agonist Tokolitikler (Ritodrin, Terbutalin, Salbutamol) + Kortikosteroid + Liberal Kristaloid',
        detail:
          'Taşikardi, yüksek debi, ADH artışı ve artmış kapiller geçirgenlik sinerjisiyle **gebelikte en sık ilaç kaynaklı pulmoner ödem** tablosunu oluşturur (çoğul gebelik ve preeklampside risk katlanır!).',
        alternative: 'Mümkünse Atosiban / Nifedipin tokolizi; β₂-agonist kullanılıyorsa sıkı sıvı kısıtlaması ve yakın solunum/SpO₂ izlemi',
      },
      {
        agent: 'Uterotonikler (Yüksek Doz Oksitosin Bolusu, Metilergonovin, Karboprost) & Protamin',
        detail:
          'Hızlı Oksitosin bolusu hipotansiyon/refleks taşikardi + yüksek dozda antidiüretik su intoksikasyonu; Metilergonovin/Karboprost ağır sistemik/pulmoner vazokonstriksiyon; Protamin ani pulmoner hipertansiyon ve kapiller kaçak yapabilir.',
        alternative: 'Oksitosini yavaş infüzyonla/düşük doz bolusla ver; Protamini yavaş (≥ 10–15 dk) titre et',
      },
      {
        agent: 'Yüksek PEEP (> 10–12 cmH₂O) — NPE, REPE ve RV Disfonksiyonlu CPE’de',
        detail:
          'Aşırı intratorasik basınç NPE’de jugüler venöz drenajı azaltıp ICP’yi yükseltebilir; REPE/HAPE’de hipovolemik hastada kardiyak debiyi düşürebilir.',
      },
      {
        agent: 'Aşırı Liberal Perioperatif Kristaloid / Hızlı Kan Ürünü Transfüzyonu (TACO Riski)',
        detail:
          'Özellikle yaşlı, HFrEF/HFpEF, KBY veya preeklampsili hastalarda hızlı pozitif sıvı/kan yükü TACO ve post-op 2.–3. gün sıvı mobilizasyon ödemi tetikler.',
      },
    ],
    preferred: [
      {
        agent: 'Non-İnvaziv Ventilasyon (CPAP 5–10 cmH₂O / BiPAP) & Akciğer Koruyucu IMV (VT 6–8 mL/kg PBW)',
        detail:
          'CPE/SCAPE, NPPE, REPE ve erken DIPE/TACO’da oksijenasyonu hızla düzeltir, solunum işini ve entübasyon ihtiyacını belirgin biçimde azaltır (bilinç kapalı/şok/kusma/yüksek ICP’de erken entübasyon!).',
      },
      {
        agent: 'IV Nitrogliserin (Gliseril Trinitrat — CPE & SCAPE 1. Basamak Vazodilatör)',
        detail:
          'Düşük dozda (`10–50 mcg/dk`) venodilatasyon (preload ↓), yüksek dozda (`100–200+ mcg/dk` veya SCAPE bolusu `400–1000 mcg` IV 1–2 dk) arteriyoler dilatasyon (LV afterload ↓) sağlayarak dakikalar içinde alveoler taşmayı durdurur (`SKB > 110 mmHg` şartıyla!).',
      },
      {
        agent: 'Nifedipin (30 mg SR PO q12sa — HAPE 1. Basamak Pulmoner Vazodilatör)',
        detail:
          'WMS 2024: HAPE’de hipoksik pulmoner vazokonstriksiyonu ve `mPAP`’ı (~%30) düşürür; iniş ve O₂ geciktiğinde temel farmakolojik ajandır (PDE5 inhibitörleri — Tadalafil/Sildenafil — öncelikle profilakside).',
      },
      {
        agent: 'Kısa Etkili Titre Edilebilir Anestezikler, Sugammadeks & Bite-Block (NPPE Önleme)',
        detail:
          'Cerrahi zorunluysa hemodinamiyi sarsmayan titre indüksiyon (Etomidat/düşük doz Propofol + Fentanil/Remifentanil), tam NMB derlenmesi (`TOFR ≥ 0,95`) ve ekstübasyonda bite-block + yumuşak uyanma NPPE ve sempatik pikleri önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kalp Yetersizliği GDMT (β-Bloker, ARNI/ACEi, MRA, SGLT2i, Loop Diüretik)',
        action: 'individualize',
        actionLabel: 'KRONİK HFrEF’TE OPTİMİZE ET · AKUT ŞOKTA ARA VER',
        timing: 'β-bloker kronik stabil hastada devam (akut dekompanse düşük debi/şokta kes/azalt!); SGLT2i elektif cerrahiden 3–4 gün önce kesilir; loop diüretik volüm durumuna göre titre edilir.',
        rationale:
          'Yetersiz diürez post-op CPE’ye, aşırı diürez ise indüksiyon hipotansiyonu ve ABH’ye yol açar.',
      },
      {
        drugClass: 'HAPE Profilaksi İlaçları (Nifedipin SR / Tadalafil / Sildenafil / Deksametazon)',
        action: 'continue',
        actionLabel: 'YÜKSEK İRTİFA / PERSİSTAN PHT’DE KOORDİNE ET · NİTRAT ETKİLEŞİMİNE DİKKAT!',
        timing: 'Tadalafil/Sildenafil alan hastada **IV/SL Nitrogliserin KESİNLİKLE KONTRENDİKEDİR** (24–48 saat fatal hipotansiyon!).',
        rationale:
          'PDE5 inhibitörü + nitrat kombinasyonu refrakter vazoplejik şok yapar.',
      },
      {
        drugClass: 'Yüksek Riskli İlaçlar (Obstetrik β₂-Tokolitikler, HCTZ, Amiodaron, Bleomisin/Kemoterapi)',
        action: 'hold',
        actionLabel: 'AKUT ÖDEMDE DERHAL KES & İLAÇ ALERJİSİ/TOKSİSİTESİ OLARAK KAYDET',
        timing: 'Şüpheli ilaç anında sonlandırılır; HCTZ öyküsünde ömür boyu yasaklanır; Bleomisin öyküsünde intraop FiO₂ minimal tutulur (`SpO₂ %88–92`).',
        rationale:
          'Devam eden maruziyet geçirgenlik ödemini ve ARDS progresyonunu kalıcılaştırır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif / Dekompanse Akut Pulmoner Ödem (Herhangi Bir Alt Tip — Hipoksemi, Bilateral/Unilateral İnfiltrat, NIV/İnotrop İhtiyacı)',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF CERRAHİLERİ KESİNLİKLE ERTELE',
      detail:
        'Aktif alveoler ödemde genel anestezi ve pozitif basınç/sıvı geçişleri mortaliteyi dramatik artırır; yalnızca hayat/uzuv kurtarıcı acil cerrahi (veya etyolojiyi düzelten girişim: AKS/kapak, anevrizma/ICP, doğum) YBÜ/invaziv monitörizasyonla yapılır.',
    },
    {
      condition: 'Yakın Dönem NPPE, REPE veya İlaç Kaynaklı Ödem (Son 24–72 Saat)',
      decision: 'defer',
      decisionLabel: 'KLİNİK, AKG VE RADYOLOJİK TAM ÇÖZÜLMEYE KADAR ERTELE',
      detail:
        'NPPE genellikle 12–24 saatte, REPE 24–72 saatte düzelir; oda havasında normal `SpO₂`, temiz oskültasyon/POCUS ve normal akciğer grafisi görülmeden elektif cerrahiye alınmaz.',
    },
    {
      condition: 'Yakın Dönem HAPE (Yüksek İrtifadan Yeni İniş / Persistan PHT & Hipoksemi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ EN AZ 1–2 HAFTA ERTELE',
      detail:
        'HAPE sonrası pulmoner vasküler reaktivite ve rezidüel interstisyel ödem günlerce sürebilir; deniz seviyesinde/alçak irtifada tam klinik ve radyolojik düzelme beklenmelidir.',
    },
    {
      condition: 'Büyük Kronik Plevral Efüzyon / Pnömotoraks Olan Elektif Hasta (Pre-op REPE Riski)',
      decision: 'individualize',
      decisionLabel: 'PRE-OP KADEMELİ DRENAJ (`≤ 1–1,5 L/SEANS`) PLANLA',
      detail:
        'Tek seansta hızlı boşaltma yerine ameliyat öncesi kademeli ve kontrollü drenaj yapılarak intraop/postop REPE önlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Geçmiş veya mevcut pulmoner ödem atağının **alt tipini** netleştir: Kardiyak öykü (KAH, KY, kapak, kontrolsüz HT)? Önceki anestezide laringospazm/NPPE? Yakın plevral drenaj/torasik kitle? Nörolojik olay (SAK/TBI)? Obstetrik tokolitik, HCTZ, kemoterapi, kan ürünü öyküsü? Son günlerde `> 2.500 m` yüksek irtifa seyahati?',
        'Ortopne, paroksismal nokturnal dispne, jugüler venöz dolgunluk, S3 galo, ral/wheezing (“kardiyak astım”), periferik ödem ve fonksiyonel kapasite (MET) muayenesi yap.',
      ],
      diagnosticsAndLabs: [
        '**Yatak Başı POCUS (Akciğer USG + Odaklı EKO + IVC):** Diffüz bilateral B-çizgileri vs tek taraflı (REPE), LVEF, akut kapak yetmezliği, RV/sPAP ve IVC çapı/kollapsı ile **hidrostatik vs non-kardiyojenik ayrımını** dakikalar içinde yap.',
        '**Laboratuvar & Görüntüleme:** AKG (`PaO₂/FiO₂`, `PaCO₂`, laktat), **BNP / NT-proBNP** (normal BNP kardiyojenik ödemi güçlü biçimde dışlar!), yüksek duyarlıklı Troponin, 12-derivasyon EKG, akciğer grafisi (kardiyotorasik oran, Kerley B, bat-wing vs unilateral REPE / yama tarzı HAPE), elektrolitler ve böbrek fonksiyonları.',
      ],
      optimizationAndConsults: [
        'Kardiyojenik ödemde Kardiyoloji optimizasyonu (övolemi, HT/ritim kontrolü, iskemi/kapak değerlendirmesi); kronik büyük plevral efüzyonda Göğüs Hastalıkları/Cerrahisi ile **kademeli (`≤ 1–1,5 L`) drenaj**; NPE’de Beyin Cerrahisi ile ICP/CPP stratejisi; obstetrikte tokolitik/sıvı planı koordine edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Acil cerrahide genel anestezi gerekiyorsa hemodinamiyi koruyan titre indüksiyon (**Etomidat** veya yavaş titre düşük doz **Propofol + Fentanil/Remifentanil**); yüksek riskli SCAPE/CPE’de mümkünse lokal/periferik sinir bloğu değerlendirilir (ancak ciddi ortopne/hipoksemide hasta düz yatamaz — güvenli entübasyon daha emniyetlidir!).',
        'HAPE veya PHT eşlik ediyorsa **N₂O kesinlikle kullanma**; yüksek ICP’li NPE’de TIVA (Propofol + Remifentanil) veya `< 1 MAK` Sevofluran tercih edilir.',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörüne ek: **İnvaziv arteriyel kateter** (akut/yakın dönem ödem, SCAPE, NPE, ciddi REPE’de anlık KB ve seri AKG için), **kantitatif TOF monitörü**, idrar sondası (sıvı dengesi!), santral venöz erişim (vazopressör/inotrop gerekiyorsa) ve intraop **TEE / POCUS** erişimi.',
        'NPE’de mümkünse eşzamanlı **ICP monitörizasyonu** (`CPP = OAB − ICP ≥ 60–70 mmHg`).',
      ],
      airwayManagement: [
        'Akut pulmoner ödemli hastada **hızlı desatürasyon (düşük FRC + ağır şant!)**: Baş **30–45° yükseltilmiş** pozisyonda **NIV (CPAP/BiPAP) veya HFNO ile preoksijenasyon** yap; entübasyon sırasında alveoler derecruitment’ı önlemek için tüp bağlanır bağlanmaz PEEP uygula ve aşırı derin aspirasyondan kaçın (yalnızca havayolunu tıkayan köpüğü nazikçe aspire et!).',
        'NPPE’yi önlemek için ekstübasyon öncesi **yumuşak ısırma bloğu (bite-block)** yerleştir (sert oral airway diş travması ve öğürme/laringospazm yapabilir — rulo gazlı bez tercih et!).',
      ],
      ventilationFluidPosition: [
        'Akciğer Koruyucu Ventilasyon: **`VT 6–8 mL/kg PBW`**, **`Pplato < 30 cmH₂O`**, **`ΔP < 15 cmH₂O`**, **PEEP 5–10 cmH₂O** (gerektiğinde `FiO₂` ile titre et; NPE’de ICP’yi ve normokapniyi `PaCO₂ 35–40 mmHg` koru!).',
        'Torasik Cerrahi / OLV: Akciğer reekspansiyonunu ani yüksek basınçla değil **düşük basınçlı yavaş manevrayla** yap; plevral sıvıyı tek seferde `> 1–1,5 L` boşaltma!',
        'Sıvı Yönetimi: Hedefe yönelik dar övolemi; CPE/TACO’da kısıtlayıcı denge, REPE/NPE/HAPE’de üçüncü boşluk veya serebral perfüzyon kaybına karşı dengeli kristaloid desteği.',
      ],
      emergenceAndExtubation: [
        '**NPPE’nin En Sık Geliştiği An:** Yüzeyel anestezi düzleminde ekstübasyon! **Kantitatif `TOFR ≥ 0,95`** (Sugammadeks ile), temiz orofarenks, ısırma bloğu ve **tam uyanık** (veya seçilmiş hastada derin) yumuşak ekstübasyon uygula; gerekirse düşük doz **IV Lidokain / Remifentanil / Deksmedetomidin** ile öksürük ve laringospazm refleksini yumuşat.',
        'Aktif ağır pulmoner ödemli acil vakaları ameliyathanede ekstübe etme — **entübe, PEEP altında YBÜ’ye transfer et**!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Hafif NPPE dahil herhangi bir perioperatif pulmoner ödem atağı sonrası hasta **asla erken taburcu edilmez**: En az **4–6 saat** yakın PACU gözlemi (tipik olarak **12–24 saat HDU/YBÜ** monitörizasyonu; CPE, NPE, ağır REPE ve TRALI’de mutlaka **YBÜ**!).',
        'Baş **30–45° yukarıda**, sürekli `SpO₂`, EKG telemetri, solunum hızı, saatlik idrar çıkışı, seri AKG ve kontrol akciğer grafisi / POCUS takibi yapılır.',
      ],
      analgesiaStrategy: [
        'Multimodal opioid-sparing analjezi (Parasetamol, rejyonal blok, dikkatli düşük doz opioid); **CPE ve HAPE’de rutin Morfin kullanma!** Opioid solunum depresyonu gelişirse **Naloksonu yalnızca `20–40 mcg` titre** ver!',
      ],
      delayedComplicationsAndResumeMeds: [
        '**Geç Başlangıç Uyarısı:** NPPE nadiren **2–4 saat**, NPE **12–24 saat**, REPE **1–24 saat**, TRALI transfüzyondan **≤ 6 saat**, TACO ise post-op **2.–3. gün üçüncü boşluk sıvı mobilizasyonu** sırasında ortaya çıkabilir! Taburculuk öncesi sorumlu ilaç (ör. HCTZ, tokolitik, protamin) epikrize açıkça işlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pe-subtype-cpe-scape',
      title: 'Alt Tip 1: Cardiogenic Pulmonary Edema (CPE) & SCAPE Protokolü',
      badge: 'ESC Akut KY · Hidrostatik',
      tone: 'indigo',
      items: [
        '**CPE vs SCAPE Ayrımı:** Klasik subakut CPE günler içinde kilo artışı ve total volüm yüküyle gelişir (`diüretik + vazodilatör + NIV`). **SCAPE (Sympathetic Crashing Acute Pulmonary Edema)** ise genellikle hipertansif/HFpEF-HFrEF zemininde dakikalar içinde `SKB ≥ 160–180 mmHg`, aşırı terleme, taşikardi ve fulminan hipoksemiyle patlar — sorun total su fazlalığı değil, **şiddetli sempatik vazokonstriksiyonla sıvının pulmoner yatağa ani redistribüsyonudur!**',
        '**SCAPE İlk 15 Dakika (Altın Standart):** (1) **Hemen NIV (CPAP 8–10 cmH₂O veya BiPAP IPAP 12–16 / EPAP 6–8 cmH₂O)** başlat; (2) **Yüksek Doz IV Nitrogliserin:** `400–1000 mcg` IV bolus (1–2 dk içinde) ardından `100–200 mcg/dk` infüzyon başla ve `SKB` ile dispne hızla düzeldikçe titre ederek azalt (`SKB < 100–110 mmHg` veya PDE5 inhibitörü kullanımı varsa VERME!); (3) **IV Furosemid (`20–40 mg` veya kronik oral dozun `1–2×`’ı)** yalnızca klinik/POCUS volüm yükü kanıtı varsa ekle!',
        '**Kaçın:** Rutin **IV Morfin** (ESC Sınıf III zarar!), aşırı hızlı `> %25–30` KB düşüşü ve kardiyojenik şokta (`SKB < 90`, soğuk ekstremite, laktat ↑) vazodilatör/β-bloker (şokta **Noradrenalin** ± **Dobutamin / Milrinon** + mekanik dolaşım desteği!).',
      ],
    },
    {
      id: 'pe-subtype-nppe',
      title: 'Alt Tip 2: Negative Pressure Pulmonary Edema (NPPE / Post-Obstrüktif) — Anestezinin #1 Acili',
      badge: 'Ekstübasyon Acili · Diüretik ✕',
      tone: 'rose',
      items: [
        '**Epidemiyoloji & Risk Profili:** Genel anestezilerin ~`%0,05–0,1`’inde, akut perioperatif üst havayolu obstrüksiyonlarının ise ~`%11`’inde görülür. Klasik hasta: **Genç, sağlıklı, atletik/kaslı** (güçlü diyafram → `−50` ile `−140 cmH₂O` negatif intratorasik basınç!), KBB/orofarengeal cerrahi, OSA, zor entübasyon veya yüzeyel ekstübasyon.',
        '**Tip I vs Tip II:** **Tip I** akut obstrüksiyon (ETT/LMA ısırma, laringospazm, yabancı cisim, epiglottit) sırasında gelişir. **Tip II** ise kronik üst havayolu darlığının (büyük tonsil/adenoid, guatr, laringeal/trakeal kitle) cerrahi olarak giderilmesiyle hastanın yıllardır koruyucu olarak kullandığı **oto-PEEP’in aniden kaybolması** sonucu ortaya çıkar!',
        '**Yönetim & Seyir:** (1) Obstrüksiyonu saniyeler içinde aç (ısırma bloğu, Larson manevrası, Propofol `0,5–1 mg/kg` veya dirençli laringospazmda düşük doz Süksinilkolin `0,1–0,5 mg/kg` IV); (2) **%100 O₂ + CPAP (5–10 cmH₂O) / BiPAP** (düzelmezse veya ağır şant varsa reentübasyon + `PEEP 5–10 cmH₂O`); (3) **Furosemid rutin olarak ÖNERİLMEZ** (hasta övolemik/intravasküler hipovolemiktir; yalnızca nadir sekonder sıvı yükünde düşün!), **kortikosteroidin yararı yoktur**; (4) Prognoz mükemmeldir — genellikle **12–24 saatte** radyolojik ve klinik tam düzelme sağlanır!',
      ],
    },
    {
      id: 'pe-subtype-npe',
      title: 'Alt Tip 3: Neurogenic Pulmonary Edema (NPE) — Beyin–Akciğer Ekseni & CPP Dengesi',
      badge: 'SAK · TBI · ICP / CPP',
      tone: 'amber',
      items: [
        '**Tetikleyiciler & “Blast Injury”:** En sık **anevrizmal SAK** (%8–23), ardından ağır **TBI**, İKK, status epileptikus, akut hidrosefali ve posterior fossa cerrahisi. Hipotalamus ve medulla (traktus solitarius çekirdeği) hasarıyla boşalan devasa katekolamin fırtınası saniyeler içinde sistemik ve pulmoner basıncı sıçratır, kapiller endoteli yırtar ve sıklıkla **nörojenik sersemlemiş miyokard / Takotsubo kardiyomiyopatisi** ile birliktelik gösterir.',
        '**Zamanlama:** Klasik **hiperakut form** olaydan `< 30–60 dk` içinde, **geç form** ise `12–24 saat` sonra ortaya çıkar; genellikle altta yatan SSS olayı kontrol altına alınırsa **48–72 saatte** geriler.',
        '**Nöro-Koruyucu Yönetim Kuralları:** (1) Primer tedavi **ICP kontrolüdür** (baş 30° orta hatta, EVD/cerrahi, osmoterapi); (2) **Kesin normokapni (`PaCO₂ 35–40 mmHg`)** — ARDS tarzı permisif hiperkapni ICP’yi patlatır!; (3) **PEEP 5–10 cmH₂O** (yüksek PEEP ICP’yi artırabilir → ICP/CPP monitörüyle titre et); (4) **CPP ≥ 60–70 mmHg** koru (**Noradrenalin** 1. basamak), **agresif Furosemidden kaçın** (SAK’ta hipovolemi vazospazmı tetikler!); (5) Mutlaka **EKO** yap (Takotsubo varsa inotrop/düşük doz Dobutamin-Milrinon ayarla; yüksek ICP’de Nitrogliserin/Nitroprussid ✕!).',
      ],
    },
    {
      id: 'pe-subtype-repe',
      title: 'Alt Tip 4: Reexpansion Pulmonary Edema (REPE) — Önleme (`≤ 1–1,5 L`) & Tek Taraflı Tedavi',
      badge: 'BTS 2023 · Tek Taraflı',
      tone: 'sky',
      items: [
        '**Risk Faktörleri:** Akciğerin **`≥ 3–7 gün`** kollabe kalması, geniş pnömotoraks/plevral efüzyon (`> %30` hemitoraks), tek seansta **`> 1,0–1,5 L`** hızlı sıvı boşaltılması, yüksek negatif aspirasyon (`> −20 cmH₂O`), genç yaş ve uzun **tek akciğer ventilasyonu (OLV) / VATS / dekortikasyon** sonrası hızlı reekspansiyon.',
        '**Önleme (En Etkili Müdahale — BTS 2023):** Tek seansta **`≤ 1,0–1,5 L`** drenajla sınırla; işlem sırasında **inatçı öksürük, göğüs sıkışması/ağrısı, dispne** başlarsa veya plevral manometride basınç **`< −20 cmH₂O`** düşerse drenajı **ANINDA DURDUR!** Uzun kollaps sonrası göğüs tüpünü önce su altı drenajında (yüksek vakumsuz) izle.',
        '**Tanı & Yönetim:** Genellikle ilk **1–2 saatte** (24 saate kadar) **tek taraflı** alveoler infiltrat (nadiren bilateral), pembe köpüklü balgam ve etkilenen akciğere masif sıvı kaymasıyla **hipotansiyon/şok** gelişebilir. **Tedavi:** Drenaj/aspirasyonu kes, **O₂ + CPAP/NIV** (ağırda akciğer koruyucu IMV + PEEP), şantı azaltmak için **etkilenen akciğer ÜSTTE lateral dekübit pozisyonu** ve dikkatli **intravasküler volüm desteği** (rutin agresif diüretik VERME!).',
      ],
    },
    {
      id: 'pe-subtype-dipe',
      title: 'Alt Tip 5: Drug-Induced Pulmonary Edema (DIPE) & Perioperatif TACO vs TRALI',
      badge: 'Nalokson · Tokolitik · TACO/TRALI',
      tone: 'teal',
      items: [
        '**Anestezi & Cerrahide En Sık İlaç Tetikleyicileri:** (1) **Nalokson** (hızlı `≥ 0,4 mg` bolus → katekolamin deşarjı → önlemek için `20–40 mcg` titre et!); (2) **Obstetrik β₂-agonist tokolitikler** (Ritodrin/Terbutalin + antenatal steroid + fazla kristaloid → ilacı kes, sıvıyı kısıtla, O₂/NIV, volüm yükünde Furosemid); (3) **Oksitosin** (yüksek doz bolus/su retansiyonu), **Metilergonovin/Karboprost** (ağır vazokonstriksiyon), **Protamin** (pulmoner vazokonstriksiyon/kapiller kaçak).',
        '**Diğer İlaç & Toksinler:** **Hidroklorotiyazid (HCTZ)** (10–150 dk içinde idiyosenkratik fulminan non-kardiyojenik ödem — **ömür boyu kontrendike!**), **Opioid aşırı dozu** (eroin/metadon), **Salisilat toksisitesi**, **Kokain/Amfetamin**, **Amiodaron**, **Bleomisin / Gemcitabin / Sitarabin / ATRA (diferansiyasyon sendromu) / İmmün kontrol noktası inhibitörleri**, IV kontrast maddeler.',
        '**Transfüzyon Kaynaklı İki Karşıt Tablo — TACO vs TRALI:** **TACO** (hidrostatik volüm yükü; `KB ↑`, `JVD ↑`, `BNP ↑↑`, ateş yok) → transfüzyonu durdur, **Furosemid + NIV + dik pozisyon**. **TRALI** (anti-HLA/HNA aracılı nötrofil endotel hasarı; transfüzyondan `≤ 6 sa`, **ateş + hipotansiyon**, `BNP` normal, `PAWP ≤ 18`) → transfüzyonu durdur + kan bankasına bildir, **diüretik VERME (hipotansiyonu ağırlaştırır!)**, destekleyici O₂ + akciğer koruyucu ventilasyon!',
      ],
    },
    {
      id: 'pe-subtype-hape',
      title: 'Alt Tip 6: High-Altitude Pulmonary Edema (HAPE) — WMS 2024 & Perioperatif Yaklaşım',
      badge: 'WMS 2024 · Nifedipin · Furosemid ✕',
      tone: 'emerald',
      items: [
        '**Fizyoloji & Risk:** `> 2.500–3.000 m` irtifaya hızlı çıkıştan **2–5 gün** sonra gelişir; en güçlü risk faktörü **önceki HAPE öyküsüdür** (nüks riski `%60`!). Altta yatan PHT, PFO veya tek taraflı pulmoner arter agenezisi duyarlılığı artırır. Mekanizma **abartılı ve heterojen HPV** sonucu kasılmamış kapillerlerde yüksek basınçlı mekanik stres yetmezliğidir (`mPAP ↑↑`, **`PAWP` normal!**).',
        '**WMS 2024 Acil Tedavi Sırası:** (1) **Hemen yüksek akımlı O₂ (`SpO₂ > %90`)** + eforu kes/ısıt; (2) **Acil iniş (`≥ 500–1.000 m`)** (iniş mümkün değilse taşınabilir **hiperbarik çanta**); (3) **1. Basamak İlaç: Nifedipin 30 mg SR PO q12sa** (pulmoner arter basıncını ~%30 düşürür); (4) **Profilaksi (yüksek riskli çıkışta):** Kademeli tırmanış (`> 3.000 m` sonrası günde `≤ 500 m` uyku yüksekliği) + **Nifedipin SR** (alternatif: **Tadalafil 10 mg q12sa**, **Sildenafil 50 mg q8sa** veya eşlik eden AMS/HACE varsa **Deksametazon**).',
        '**Kritik Yasaklar & Anestezi Notu:** **Furosemid ve Morfin KULLANMA** (irtifada zaten dehidrate/hemokonsantre hastada hipotansiyon ve tromboz yapar!). HAPE sonrası elektif cerrahiyi tam iyileşmeye (`≥ 1–2 hafta`) kadar ertele; yüksek irtifada acil ameliyat gerekirse **N₂O ✕**, yüksek `FiO₂`, normokapni, PEEP ve PVR’yi düşük tutan anestezi planla (hasta Tadalafil/Sildenafil alıyorsa **nitrat YASAK!**).',
      ],
    },
    {
      id: 'pe-pocus-diuretic-decision',
      title: 'Yatak Başı Hızlı Karar Özeti: POCUS & “Furosemid Verilir mi?” Kılavuzu',
      badge: 'Yatak Başı POCUS',
      tone: 'indigo',
      items: [
        '**Akciğer USG (POCUS):** Bilateral ≥ 3/aralık **diffüz B-çizgileri** + düzgün plevra çizgisi + bilateral plevral efüzyon + **dilate/kollabe olmayan IVC (> 2,1 cm, < %50 kollaps)** + düşük LVEF/akut MY → **Hidrostatik (CPE / SCAPE / TACO)**.',
        '**Non-Kardiyojenik POCUS İpuçları:** **Tek taraflı** B-çizgileri/konsolidasyon → **REPE**; normal kalp + normal/kollabe IVC + düzensiz/kalınlaşmış plevra çizgisi veya yama tarzı B-çizgileri + klinik tetikleyici → **NPPE, TRALI, DIPE, HAPE veya NPE** (NPE’de mutlaka apikal balonlaşma / **Takotsubo** bak!).',
        '**Tek Satırda Diüretik Kuralı:** **EVET (Volüm yükü varsa):** CPE, TACO, β₂-tokolitik/oksitosin sıvı yükü · **ÖNCE VAZODİLATÖR + NIV:** SCAPE · **HAYIR / 1. BASAMAK DEĞİL (ZARARLI OLABİLİR!):** NPPE, NPE (SAK/TBI), REPE, TRALI, HAPE, HCTZ/Nalokson ödemi!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / PACU Fulminan Akut Pulmoner Ödem Kriz Protokolü',
    subtitle: 'Ani Desatürasyon + Pembe Köpüklü Balgamda İlk 60 Saniye & Alt Tip Dallanması',
    triggers: [
      'Ekstübasyonda laringospazm / ETT ısırma (NPPE) veya hızlı `≥ 0,4 mg` IV Nalokson bolusu (DIPE)',
      'Hipertansif kriz / miyokard iskemisi / akut MY / hızlı transfüzyon veya sıvı yükü (SCAPE / CPE / TACO)',
      'Hızlı `> 1–1,5 L` plevral drenaj / OLV reekspansiyonu (REPE), SAK/TBI ani ICP artışı (NPE) veya transfüzyon sonrası TRALI',
    ],
    recognition: [
      'Ani **SpO₂ düşüşü (`< %90`)**, yükselen havayolu pik/plato basınçları (entübe hastada kompliyans ↓) veya ağır takipne/ortopne',
      'ETT içinden veya ağızdan **pembe köpüklü sekresyon**, yaygın inspiratuar raller (REPE’de tek taraflı!)',
      'POCUS’ta yaygın **B-çizgileri** + hemodinamik tabloya göre ciddi hipertansiyon (SCAPE) veya hipotansiyon/şok (kardiyojenik şok / REPE / TRALI)',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR · %100 O₂ & POZİTİF BASINÇ (PEEP/CPAP): Tüm şüpheli sıvı/kan transfüzyonu, tokolitik veya plevral aspirasyonu ANINDA DURDUR! Hastayı **dik / 30–45°** pozisyona al (REPE ise **etkilenen taraf ÜSTTE** lateral dekübit!). Obstrüksiyon varsa (NPPE) anında aç; spontan soluyan hastada **NIV (CPAP 5–10 cmH₂O / BiPAP)** başlat, entübe hastada **`PEEP 5–10 cmH₂O` + `VT 6–8 mL/kg PBW`** ayarla!',
      '2. 60 SANİYEDE ALT TİPİ AYIR (ÖYKÜ + POCUS + SKB): **A) SKB ≥ 160 mmHg / Kardiyojenik SCAPE:** Yüksek doz **IV Nitrogliserin** (`400–1000 mcg` 1–2 dk bolus + `100–200 mcg/dk` infüzyon) + NIV; volüm yükü kanıtlıysa **IV Furosemid 20–40 mg** (rutin Morfin ✕!). **B) Kardiyojenik Şok (`SKB < 90`):** Vazodilatör ✕ → **Noradrenalin** ± **Dobutamin / Milrinon** + acil EKO/EKG (AKS/mekanik komplikasyon!).',
      '3. NON-KARDİYOJENİK DALLANMA (FUROSEMİD VERME!): **NPPE:** Havayolu açık + CPAP/PEEP + O₂ (12–24 sa izlem). **NPE:** ICP düşür + **normokapni (`PaCO₂ 35–40`)** + **CPP ≥ 60–70** (Noradrenalin) + EKO (Takotsubo?). **REPE:** Drenaj kes + affected-side-up + PEEP/CPAP + dikkatli sıvı desteği. **TRALI / DIPE:** Sorumlu ürünü/ilacı kes + destekleyici akciğer koruyucu ventilasyon. **HAPE:** Yüksek akımlı O₂ + iniş/hiperbarik + **Nifedipin 30 mg SR**!',
      '4. REFRAKTER HİPOKSEMİDE ERKEN GÜVENLİ ENTÜBASYON: NIV altında bilinç bozuluyor, solunum yorgunluğu artıyor, `SpO₂ < %88–90` sürüyor veya şok/yüksek ICP gelişiyorsa gecikmeden entübe et; ETT içindeki köpüğü PEEP’i kaybetmeden yalnızca tıkayıcı düzeyde aspire et!',
      '5. TANI DOĞRULAMA & YBÜ TRANSFERİ: Acil **AKG**, **12-derivasyon EKG**, **Troponin + BNP**, **akciğer grafisi** ve **resmi EKO** al; tüm vakaları (hafif NPPE dahil ≥ 12–24 sa gözlem planıyla) **YBÜ / HDU**’ya güvenli naklet!',
    ],
    portalEmergencyHref: '#arac=mechanical-ventilation&sub=niv',
    portalEmergencyLabel: 'Non-İnvaziv Ventilasyon (CPAP / BiPAP) Modülünü Aç',
  },
  quickChecklist: [
    'Pulmoner ödem alt tipi (CPE/SCAPE · NPPE · NPE · REPE · DIPE/TACO/TRALI · HAPE) yatak başı öykü ve POCUS (B-çizgileri + IVC + EKO) ile ayırt edildi',
    'Diüretik kararı doğrulandı: CPE/TACO/sıvı yükü dışında (NPPE, NPE, REPE, TRALI, HAPE) refleks Furosemid verilmedi',
    'SCAPE’de erken NIV + IV Nitrogliserin hazırlandı ve rutin Morfin kullanılmadı (PDE5i etkileşimi sorgulandı)',
    'NPPE önleme için ekstübasyon öncesi yumuşak ısırma bloğu, kantitatif TOFR ≥ 0,95 ve temiz orofarenks hazır',
    'REPE önleme için plevral drenaj ≤ 1–1,5 L / Pplevra > −20 cmH₂O kuralı ve OLV sonrası nazik reekspansiyon uygulandı',
    'NPE’de normokapni (PaCO₂ 35–40 mmHg) + CPP ≥ 60–70 mmHg; Nalokson gereğinde 20–40 mcg mikro-titrasyon; HAPE’de O₂ + Nifedipin + N₂O yasağı teyit edildi',
    'Post-op en az 12–24 saat YBÜ / HDU monitörizasyon ve kontrol radyoloji/AKG planı kesinleştirildi',
  ],
  contextualLinks: [
    {
      label: 'Non-İnvaziv Ventilasyon (CPAP / BiPAP — CPE & NPPE)',
      href: '#arac=mechanical-ventilation&sub=niv',
      badge: 'Solunum',
    },
    {
      label: 'Laringospazm Acil Protokolü (NPPE #1 Tetikleyicisi)',
      href: '#arac=emergencies&sub=laryngospasm',
      badge: 'Acil',
    },
    {
      label: 'Gliseril Trinitrat / Nitrogliserin (CPE & SCAPE)',
      href: '#tedavi=glyceryl-trinitrate',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid Protokolü (Yalnızca Volüm Yüklü CPE / TACO)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
    {
      label: 'Nalokson Protokolü (20–40 mcg Mikro-Titrasyon)',
      href: '#tedavi=naloxone',
      badge: 'Antidot',
    },
    {
      label: 'Noradrenalin & Dobutamin (Kardiyojenik Şok / NPE CPP)',
      href: '#tedavi=norepinephrine',
      badge: 'Vazoaktif',
    },
    {
      label: 'Pulmoner Hipertansiyon (WHO Grup 1–5 — Grup 2 & HAPE Bağlamı)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'Yatak Başı AKG Analizi (P/F Oranı & PaCO₂)',
      href: '#arac=abg',
      badge: 'Araç',
    },
  ],
  references: [
    {
      citation:
        'McDonagh TA, Metra M, Adamo M, et al. 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure (and 2023 Focused Update). Eur Heart J. 2021;42(36):3599-3726 & 2023;44(37):3627-3639.',
      type: 'guideline',
      note: 'Akut kardiyojenik pulmoner ödemde erken NIV (CPAP/BiPAP), vazodilatör (IV Nitrogliserin), volüm yüküne göre loop diüretik ve rutin Morfin aleyhine (Sınıf III) öneriler.',
    },
    {
      citation:
        'Roberts ME, Rahman NM, Maskell NA, et al. British Thoracic Society Guideline for pleural disease. Thorax. 2023;78(Suppl 3):s1-s42.',
      type: 'guideline',
      note: 'Reekspansiyon pulmoner ödemi (REPE) önlenmesinde tek seansta ≤ 1–1,5 L drenaj sınırı, semptom/öksürük veya plevral basınç < −20 cmH₂O durumunda drenajı durdurma kuralları.',
    },
    {
      citation:
        'Luks AM, Beidleman BA, Freer L, et al. Wilderness Medical Society Clinical Practice Guidelines for the Prevention, Diagnosis, and Treatment of Acute Altitude Illness: 2024 Update. Wilderness Environ Med. 2024;35(1_suppl):2S-19S.',
      type: 'guideline',
      note: 'HAPE’de oksijen, acil iniş/hiperbarik tedavi, 1. basamak Nifedipin, profilakside PDE5 inhibitörleri/Deksametazon ve Furosemid/Morfin kullanımına karşı güncel kanıtlar.',
    },
    {
      citation:
        'Bhattacharya M, Kallet RH, Ware LB, Matthay MA. Negative-Pressure Pulmonary Edema. Chest. 2016;150(4):927-933.',
      type: 'trial',
      note: 'NPPE Tip I ve Tip II patofizyolojisi, Müller manevrası hemodinamiği, destekleyici PEEP/CPAP yaklaşımı ve rutin diüretik/steroidin gereksizliği.',
    },
    {
      citation:
        'Davison DL, Terek M, Chawla LS. Neurogenic pulmonary edema. Crit Care. 2012;16(2):212 & Busl KM, Bleck TP. Neurogenic Pulmonary Edema. Crit Care Med. 2015;43(8):1710-1715.',
      type: 'trial',
      note: 'NPE’de katekolamin “blast injury”, nörojenik sersemlemiş miyokard/Takotsubo birlikteliği, ICP/CPP dengesi ve normokapni/PEEP titrasyonu.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Pulmonary Edema, Perioperative Respiratory Failure & Transfusion Reactions (TACO/TRALI).',
      type: 'textbook',
      note: 'Starling filtrasyon fizyolojisi, 6 pulmoner ödem alt tipinin perioperatif anestezi yönetimi, Nalokson/tokolitik/HCTZ ilaç kaynaklı ödem ve TACO vs TRALI ayrımı.',
    },
  ],
};
