import { ComorbidityDefinition } from '../../types/comorbidities';

export const pulmonaryEdema: ComorbidityDefinition = {
  id: 'pulmonary-edema',
  name: 'Akciğer Ödemi (Pulmoner Ödem — 6 Klinik Alt Tip)',
  englishName:
    'Pulmonary Edema — Cardiogenic (CPE / SCAPE), Negative Pressure (NPPE), Neurogenic (NPE), Reexpansion (REPE), Drug-Induced (DIPE) & High-Altitude (HAPE)',
  shortCode: 'Akciğer Ödemi',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['kardiyovaskuler', 'norolojik_noromuskuler'],
  aliases: [
    'Akciğer Ödemi',
    'Akut Akciğer Ödemi',
    'Pulmoner Ödem',
    'Pulmonary Edema',
    'Flash Pulmonary Edema',
    'Pembe Köpüklü Balgam',
    'Cardiogenic Pulmonary Edema',
    'Kardiyojenik Akciğer Ödemi',
    'Kardiyojenik Pulmoner Ödem',
    'CPE',
    'SCAPE',
    'Sympathetic Crashing Acute Pulmonary Edema',
    'Negative Pressure Pulmonary Edema',
    'Negatif Basınçlı Akciğer Ödemi',
    'Negatif Basınçlı Pulmoner Ödem',
    'Post-Obstrüktif Akciğer Ödemi',
    'Post-Obstrüktif Pulmoner Ödem',
    'NPPE',
    'POPE',
    'Laringospazm Akciğer Ödemi',
    'Müller Manevrası',
    'Neurogenic Pulmonary Edema',
    'Nörojenik Akciğer Ödemi',
    'Nörojenik Pulmoner Ödem',
    'NPE',
    'Reexpansion Pulmonary Edema',
    'Reekspansiyon Akciğer Ödemi',
    'Reekspansiyon Pulmoner Ödemi',
    'Yeniden Genişleme Akciğer Ödemi',
    'REPE',
    'Drug-Induced Pulmonary Edema',
    'İlaç Kaynaklı Akciğer Ödemi',
    'İlaç Kaynaklı Pulmoner Ödem',
    'DIPE',
    'Nalokson Akciğer Ödemi',
    'Tokolitik Akciğer Ödemi',
    'Hidroklorotiyazid Akciğer Ödemi',
    'TACO',
    'TRALI',
    'High-Altitude Pulmonary Edema',
    'Yüksek İrtifa Akciğer Ödemi',
    'Yüksek İrtifa Pulmoner Ödemi',
    'HAPE',
    'Non-Kardiyojenik Akciğer Ödemi',
    'Non-Kardiyojenik Pulmoner Ödem',
    'Starling Denklemi',
  ],
  tags: [
    { label: 'Önce Alt Tipi Ayır: Hidrostatik (CPE / SCAPE) vs Non-Kardiyojenik', tone: 'indigo' },
    { label: 'NPPE / NPE / REPE / HAPE’de Furosemid 1. Basamak Değildir', tone: 'rose' },
    { label: 'Anestezinin #1 Acili: Ekstübasyonda NPPE (CPAP / PEEP · 12–24 sa)', tone: 'amber' },
    { label: 'ESC Akut KY · BTS Plevra 2023 · WMS HAPE 2024 · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ESC Akut KY 2021/2023 · BTS Plevral Hastalık 2023 · WMS HAPE 2024 · Stoelting’s 8. Baskı · Miller’s 10. Baskı',
  summary:
    'Akciğer ödemi (pulmoner ödem), pulmoner kapillerlerden interstisyum ve alveollere net sıvı geçişinin lenfatik drenaj kapasitesini aşmasıyla gelişen; ani hipoksemi, kompliyans kaybı ve pembe köpüklü balgamla seyreden, yaşamı tehdit eden akut bir sendromdur. Perioperatif yönetimin en kritik adımı “her akciğer ödemine refleks olarak Furosemid verme” tuzağından kaçınıp 6 klinik alt tipi yatak başında hızla ayırmaktır: (1) Kardiyojenik Akciğer Ödemi (CPE / SCAPE): Hidrostatik (PAWP > 18 mmHg) — noninvaziv ventilasyon (NIV) + IV Nitrogliserin (SCAPE’te yüksek doz) ve yalnızca volüm yükü varsa diüretik; (2) Negatif Basınçlı Akciğer Ödemi (NPPE): Anestezinin bir numaralı acili (ekstübasyonda ETT ısırma veya laringospazm) — obstrüksiyonu aç + CPAP/PEEP, rutin diüretik verme; (3) Nörojenik Akciğer Ödemi (NPE): SAK veya travmatik beyin hasarı (TBH) sonrası katekolamin fırtınası — ICP/CPP dengesi, agresif diürezden kaçın; (4) Reekspansiyon Akciğer Ödemi (REPE): > 1,0–1,5 L hızlı plevral drenaj veya tek akciğer ventilasyonu (OLV) sonrası tek taraflı ödem — drenajı durdur + O₂/CPAP + etkilenen taraf üstte; (5) İlaç Kaynaklı Akciğer Ödemi (DIPE): Nalokson bolusu, obstetrik β₂-tokolitikler, oksitosin, protamin, hidroklorotiyazid (HCTZ) ve TACO/TRALI ayrımı; (6) Yüksek İrtifa Akciğer Ödemi (HAPE): Heterojen hipoksik pulmoner vazokonstriksiyon (HPV) — O₂ + acil iniş + Nifedipin (Furosemid zararlıdır).',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — DİÜRETİK TUZAĞI VE ALT TİPE ÖZGÜ YASAKLAR',
    message:
      '1) REFLEKS OLARAK FUROSEMİD VERME! NPPE, NPE, REPE, TRALI VE HAPE’DE HASTA ÇOĞUNLUKLA ÖVOLEMİK VEYA İNTRAVASKÜLER HİPOVOLEMİKTİR — AGRESİF DİÜREZ ŞOK, AKUT BÖBREK HASARI, SAK’TA SEREBRAL VAZOSPAZM / CPP ÇÖKÜŞÜ VE HAPE’DE HEMOKONSANTRASYON YAPAR! 2) SCAPE (SKB ≥ 160–180 mmHg ANİ KARDİYOJENİK AKCİĞER ÖDEMİ) BİR SIVI FAZLALIĞI DEĞİL VAZOKONSTRİKSİYON VE SIVI YENİDEN DAĞILIM KRİZİDİR — TEMEL TEDAVİ YÜKSEK DOZ IV NİTROGLİSERİN + NIV’DİR; RUTİN MORFİN VERME (ESC SINIF III ZARAR)! 3) REPE’Yİ ÖNLEMEK İÇİN TEK SEANSTA > 1,0–1,5 L PLEVRAL SIVI BOŞALTMA; ÖKSÜRÜK, GÖĞÜS SIKIŞMASI BAŞLAR VEYA PLEVRAL BASINÇ −20 cmH₂O ALTINA İNERSE DRENAJI ANINDA DURDUR! 4) OPİOİD GERİ ÇEVİRMEDE YÜKSEK DOZ NALOKSON BOLUSU (≥ 0,4 mg) KATEKOLAMİN FIRTINASIYLA ANİ AKCİĞER ÖDEMİ YAPAR — 20–40 mcg ARALIKLARLA TİTRE ET! 5) NÖROJENİK AKCİĞER ÖDEMİNDE YÜKSEK PEEP VE PERMİSİF HİPERKAPNİ ICP’Yİ FIRLATIR — NORMOKAPNİ VE CPP ≥ 60–70 mmHg KORU!',
  },
  cockpitHighlights: [
    {
      label: 'Birincil Yatak Başı Ayrım',
      value: 'Hidrostatik vs Geçirgenlik',
      detail: 'CPE / SCAPE / TACO: PAWP > 18, BNP ↑, NTG + NIV (± diüretik) · NPPE / REPE / TRALI / HAPE: Diüretik 1. basamak değil',
      tone: 'indigo',
    },
    {
      label: 'Ameliyathanenin #1 Acili',
      value: 'NPPE (Laringospazm / Isırma)',
      detail: '−50 ila −140 cmH₂O efor → dakikalar içinde pembe köpük · Hava yolunu aç + PEEP / CPAP + O₂ → 12–24 saatte düzelir',
      tone: 'rose',
    },
    {
      label: 'Önlenebilir 3 İyatrojenik Tetik',
      value: 'REPE · Nalokson · Tokolitik',
      detail: 'Plevra drenajı ≤ 1,0–1,5 L · Nalokson 20–40 mcg titre · β₂-tokolitik + steroid + aşırı kristaloidden kaçın',
      tone: 'amber',
    },
    {
      label: 'İki Özel Mekanizma',
      value: 'NPE (CPP) · HAPE (Nifedipin)',
      detail: 'NPE: ICP kontrolü + normokapni + CPP ≥ 60–70 · HAPE: O₂ + iniş + Nifedipin (Furosemid ✕, N₂O ✕)',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Starling Sıvı Filtrasyon Denklemi: Qf = Kf × [(Pc − Pi) − σ × (πc − πi)]. Normal akciğerde hafif net dışa filtrasyon pulmoner lenfatikler tarafından sürekli temizlenir (~20 mL/sa; kronik yükte > 10 kat artabilir). Qf lenfatik drenaj kapasitesini aştığında önce peribronkovasküler interstisyel ödem (kompliyans ↓, hipoksemi), ardından sıkı alveoler epitel bariyeri yıkılarak alveoler taşma (pembe köpüklü balgam, ağır intrapulmoner şant) gelişir.',
    'Hidrostatik (Kardiyojenik) vs Artmış Geçirgenlik (Non-Kardiyojenik) Mekanizması: Kardiyojenik akciğer ödeminde (CPE, SCAPE, TACO) temel sorun sol atriyal ve pulmoner kapiller hidrostatik basınç artışıdır (Pc ↑, PAWP > 18 mmHg); endotel sağlamdır ve düşük proteinli transüda oluşur (ödem / plazma protein oranı < 0,5). Geçirgenlik ödeminde (TRALI, bazı ilaç kaynaklı ödemler, geç dönem NPE / REPE) endotel ve alveoler epitel hasarlıdır (Kf ↑, σ ↓); normal PAWP’ye rağmen proteinden zengin eksüda (ödem / plazma protein oranı > 0,65–0,70) alveollere dolar.',
    'Bimodal / Karışık Mekanizmalar (NPPE · NPE · REPE · HAPE): NPPE’de kapalı glottise karşı −50 ila −140 cmH₂O inspiratuar efor (Müller manevrası) aynı anda interstisyel basıncı düşürür (Pi ↓↓), sağ kalbe venöz dönüşü artırır ve sol ventrikül (LV) transmural ard yükünü (afterload) fırlatarak (Pc ↑↑) kapiller stres hasarı oluşturur. NPE’de medüller sempatik fırtına (“blast injury”) kısa süreli devasa hidrostatik basınç artışı ile doğrudan endotel geçirgenlik hasarı yaratır. REPE’de mekanik gerilme, iskemi–reperfüzyon serbest oksijen radikalleri (ROS) ve sürfaktan kaybı rol oynar. HAPE’de ise heterojen hipoksik pulmoner vazokonstriksiyon (HPV), kasılmamış kapiller yataklarda aşırı perfüzyona ve yüksek basınçlı kapiller stres rüptürüne yol açar.',
    'Gaz Değişimi ve POCUS Korelasyonu: Alveoler taşma fizyolojik sağdan sola şantı (Qs/Qt) artırarak FiO₂ artışına dirençli hipoksemi, fonksiyonel rezidüel kapasite (FRC) azalması, akciğer kompliyansında belirgin düşüş ve hipoksik pulmoner vazokonstriksiyon (PVR ↑) yaratır. Akciğer ultrasonografisinde (POCUS) interkostal aralık başına ≥ 3 yaygın iki taraflı B-çizgisi (REPE’de tek taraflı) saniyeler içinde tanıyı destekler; eş zamanlı odaklı EKO ve vena kava inferior (IVC) değerlendirmesi kardiyojenik ve non-kardiyojenik ayrımını netleştirir.',
  ],
  severityClassification: {
    title: '6 Akciğer Ödemi Alt Tipinin Yatak Başı Ayırıcı Tanı ve Tedavi Matrisi',
    rows: [
      {
        stage: '1. Kardiyojenik Akciğer Ödemi (CPE ve SCAPE)',
        criteria:
          'Mekanizma: Hidrostatik (PAWP > 18 mmHg) · Tetikleyici: Dekompanse kalp yetersizliği (HFrEF / HFpEF), akut koroner sendrom (AKS), akut mitral/aort yetmezliği, hipertansif kriz (SCAPE), hızlı AF, TACO · POCUS / Radyoloji: İki taraflı yaygın B-çizgileri, plevral efüzyon, kardiyomegali, dilate ve kollabe olmayan IVC, düşük LVEF veya akut kapak yetmezliği · BNP ↑↑',
        anestheticImplication:
          'NIV (CPAP / BiPAP) + IV Nitrogliserin (SCAPE’te yüksek doz bolus ve infüzyon) birincil tedavidir. Furosemid: EVET — ancak yalnızca gerçek sıvı fazlalığı varsa (saf SCAPE’te önce vazodilatör + NIV). Rutin Morfin ✕. Kardiyojenik şok (SKB < 90 mmHg) varsa vazodilatör ✕ → Noradrenalin ± Dobutamin / Milrinon.',
      },
      {
        stage: '2. Negatif Basınçlı Akciğer Ödemi (NPPE / Post-Obstrüktif)',
        criteria:
          'Mekanizma: Bimodal (Pi ↓↓ −50 ila −140 cmH₂O + venöz dönüş ↑ + LV ard yükü ↑) · Tetikleyici: Tip I — ekstübasyonda ETT ısırma, laringospazm (özellikle genç kaslı hasta); Tip II — kronik üst hava yolu obstrüksiyonunun (tonsillektomi, guatr, trakeal kitle) cerrahi giderilmesi · Başlangıç: Dakikalar içinde (nadiren 2–4 saat) · Normal kalp boyutu ve normal BNP / IVC',
        anestheticImplication:
          'Furosemid: HAYIR (1. basamak değildir, hipovolemi yapabilir). 1) Obstrüksiyonu anında aç (ısırma bloğu, çene itme, Propofol veya Süksinilkolin), 2) O₂ + CPAP/NIV veya ETT + PEEP 5–10 cmH₂O, 3) Destekleyici izlem (genellikle 12–24 saatte hızla düzelir; kortikosteroidin yararı kanıtlanmamıştır).',
      },
      {
        stage: '3. Nörojenik Akciğer Ödemi (NPE)',
        criteria:
          'Mekanizma: Sempatik / katekolamin fırtınası (“blast injury” — geçici hidrostatik pik + endotel geçirgenlik hasarı ± Takotsubo / nörojenik sersemlemiş miyokard) · Tetikleyici: Anevrizmal subaraknoid kanama (SAK — en sık), ağır travmatik beyin hasarı (TBH), intrakraniyal kanama (İKK), status epileptikus, beyin sapı herniasyonu · Başlangıç: Hiperakut (< 30–60 dk) veya geç (12–24 sa)',
        anestheticImplication:
          'Furosemid: DİKKAT / AGRESİF DİÜREZDEN KAÇIN (hipovolemi SAK’ta serebral vazospazmı ve CPP düşüşünü tetikler). 1) ICP kontrolü ve primer nörolojik tedavi, 2) Kesin normokapni (PaCO₂ 35–40 mmHg — permisif hiperkapni ✕), 3) Dikkatli PEEP (5–10 cmH₂O) + CPP ≥ 60–70 mmHg (Noradrenalin), 4) EKO ile Takotsubo’yu dışla.',
      },
      {
        stage: '4. Reekspansiyon (Yeniden Genişleme) Akciğer Ödemi (REPE)',
        criteria:
          'Mekanizma: Uzun süre (≥ 3–7 gün) kollabe kalmış akciğerin ani yeniden genişlemesi → mekanik stres + iskemi–reperfüzyon serbest oksijen radikalleri (ROS) + sürfaktan kaybı + Pi ↓ · Tetikleyici: > 1,0–1,5 L hızlı plevral sıvı veya pnömotoraks drenajı, yüksek negatif aspirasyon veya uzun tek akciğer ventilasyonu (OLV) / torakotomi sonrası reekspansiyon · Radyoloji: Klasik TEK TARAFLI infiltrat',
        anestheticImplication:
          'Furosemid: HAYIR (etkilenen akciğere sıvı kaymasıyla şok gelişebilir). Önleme: Tek seansta ≤ 1,0–1,5 L drenaj; öksürük, göğüs sıkışması veya Pplevra < −20 cmH₂O ise DUR. Tedavi: Drenajı / aspirasyonu kes, O₂ + CPAP / PEEP, etkilenen taraf ÜSTTE lateral dekübit (şantı azaltır), dikkatli intravasküler sıvı desteği.',
      },
      {
        stage: '5. İlaç Kaynaklı Akciğer Ödemi (DIPE) ve TACO / TRALI',
        criteria:
          'Mekanizma: Katekolamin deşarjı (Nalokson), sıvı tutulumu + yüksek debi (β₂-tokolitik + steroid + fazla kristaloid, Oksitosin), ağır vazokonstriksiyon (Metilergonovin, Karboprost, Kokain), idiyosinkratik veya immün geçirgenlik artışı (Protamin, Hidroklorotiyazid [HCTZ], Eroin/Metadon, Salisilat, TRALI, sitotoksik ajanlar)',
        anestheticImplication:
          'Sorumlu ilacı veya kan transfüzyonunu ANINDA KES. TACO / tokolitik / oksitosin sıvı yükü: NIV + Furosemid. Nalokson / TRALI / HCTZ / opioid / salisilat (geçirgenlik): Diüretik zararlı olabilir → destekleyici O₂ + NIV veya akciğer koruyucu IMV (HCTZ’de ömür boyu tekrar maruziyet YASAK).',
      },
      {
        stage: '6. Yüksek İrtifa Akciğer Ödemi (HAPE)',
        criteria:
          'Mekanizma: > 2.500–3.000 m yüksekliğe hızlı çıkış → heterojen hipoksik pulmoner vazokonstriksiyon (HPV) → mPAP ↑↑ (PAWP normal) → kasılmamış kapillerlerde mekanik stres rüptürü · Başlangıç: Çıkıştan 2–5 gün sonra; yama tarzı / sağ orta zon infiltrat, ağır hipoksemi, pembe köpüklü balgam (± yüksek irtifa beyin ödemi [HACE])',
        anestheticImplication:
          'Furosemid ve Morfin: HAYIR / ZARARLI (irtifa diürezi ve hemokonsantrasyon → hipotansiyon / tromboz). 1) Yüksek akımlı O₂ (SpO₂ > %90) + acil iniş (≥ 500–1.000 m) veya taşınabilir hiperbarik çanta, 2) Nifedipin (30 mg SR PO, 12 saatte bir), 3) Anestezide N₂O ✕, elektif cerrahiyi tam iyileşmeye kadar ertele.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '“Pembe Köpüklü Balgam = Furosemid” Refleksini Kır — İlk 60 Saniyede Alt Tipi Ayır',
      content:
        'Ameliyathane, derlenme odası (PACU) veya YBÜ’de ani akciğer ödemi geliştiğinde önce tetikleyici öyküyü (ekstübasyonda obstrüksiyon, plevral drenaj veya OLV, kafa içi olay, Nalokson / kan ürünü / tokolitik, hipertansif kriz veya AKS, yüksek irtifa) ve POCUS (B-çizgileri + IVC + kalp) bulgusunu değerlendir. Diüretik yalnızca gerçek sıvı fazlalığı olan hidrostatik ödemde (CPE, TACO, tokolitik sıvı yükü) endikedir.',
    },
    {
      number: 2,
      title: 'Kardiyojenik Akciğer Ödemi ve SCAPE’te NIV (CPAP / BiPAP) + IV Nitrogliserin Hayat Kurtarır',
      content:
        'Pozitif hava yolu basıncı (CPAP 5–10 cmH₂O veya BiPAP) alveolleri açık tutarken eş zamanlı olarak venöz dönüşü ve sol ventrikül transmural ard yükünü (afterload) düşürür; entübasyon ve mortalite oranını belirgin biçimde azaltır. Hipertansif SCAPE (SKB ≥ 160–180 mmHg) tablosunda temel sorun aşırı sempatik vazokonstriksiyondur: yüksek doz IV Nitrogliserin + NIV ile dakikalar içinde çarpıcı düzelme sağlanır. ESC kılavuzu rutin Morfin kullanımına karşıdır (Sınıf III zarar).',
    },
    {
      number: 3,
      title: 'NPPE (Anestezinin #1 Ödemi): Ekstübasyonda Isırma Bloğu Kullan, Krizde PEEP / CPAP Uygula',
      content:
        'Genç ve kaslı hastalarda uyanma sırasında ETT’yi ısırma veya laringospazm saniyeler içinde −100 cmH₂O negatif intratorasik basınç üreterek NPPE’yi başlatır. Korunma: Ekstübasyon öncesi yumuşak ısırma bloğu, tam nöromusküler derlenme (TOFR ≥ 0,95) ve temiz orofarenks aspirasyonu. Tedavi: Hava yolunu aç + O₂ + CPAP / PEEP (5–10 cmH₂O) — rutin Furosemid ve kortikosteroid verme; olguların büyük bölümü 12–24 saatte tamamen açılır.',
    },
    {
      number: 4,
      title: 'Nörojenik Akciğer Ödeminde (NPE) Beyni Akciğer Uğruna Feda Etme: ICP ve CPP Dengesi',
      content:
        'SAK veya ağır TBH hastasında gelişen NPE’de klasik ARDS tarzı “permisif hiperkapni” serebral vazodilatasyonla ICP’yi ölümcül düzeye çıkarır → kesin normokapni (PaCO₂ 35–40 mmHg) hedefle. PEEP’i 5–10 cmH₂O bandında (ICP ve CPP izleyerek) dikkatle titre et, CPP ≥ 60–70 mmHg koru, agresif diürezden ve ICP yüksekken Nitrogliserin / Sodyum Nitroprusiyat gibi serebral venodilatörlerden kaçın; mutlaka EKO ile Takotsubo’yu dışla.',
    },
    {
      number: 5,
      title: 'Reekspansiyon Akciğer Ödemi (REPE) Önlenebilir: ≤ 1,0–1,5 L Kuralı ve Nazik Reekspansiyon',
      content:
        'BTS 2023 Plevral Hastalık Kılavuzu: Uzun süredir kollabe akciğerde tek seansta ≤ 1,0–1,5 L plevral sıvı boşalt; hasta öksürür, göğüs sıkışması tarifler veya plevral basınç −20 cmH₂O altına düşerse drenajı derhal durdur. Göğüs cerrahisinde uzun OLV sonrası akciğeri düşük basınçla yavaşça genişlet. REPE gelişirse tek taraflı şantı azaltmak için etkilenen taraf ÜSTTE lateral dekübit + O₂ / CPAP uygula ve gereksiz diürez yapma.',
    },
    {
      number: 6,
      title: 'Naloksonu Mikro-Doz Titre Et (20–40 mcg), Tokolitik + Sıvı Yükünü Sınırla ve TACO / TRALI Ayır',
      content:
        'Postoperatif opioid solunum depresyonunda 0,4 mg ani IV Nalokson bolusu patlayıcı sempatik deşarjla ani (flash) akciğer ödemi tetikler — daima 20–40 mcg IV olarak 2–3 dakikada bir titre et. Obstetrikte β₂-agonist tokolitik + kortikosteroid + aşırı kristaloid kombinasyonu en sık iyatrojenik anne akciğer ödemi nedenidir. Transfüzyon sonrası gelişen ödemde TACO (hidrostatik → Furosemid + NIV) ile TRALI (immün geçirgenlik → diüretik ✕, destekleyici ventilasyon) ayrımını hızla yap.',
    },
    {
      number: 7,
      title: 'HAPE’de Tek Hayat Kurtarıcı Hipoksiyi ve HPV’yi Kırmaktır: O₂ + İniş + Nifedipin (Furosemid ve N₂O ✕)',
      content:
        'WMS 2024 kılavuzu: HAPE yüksek pulmoner arter basınçlı ancak normal PAWP’li heterojen HPV kapiller stres ödemidir. Tedavi hemen yüksek akımlı O₂ (SpO₂ > %90) + irtifa inişi (≥ 500–1.000 m) veya taşınabilir hiperbarik çanta + Nifedipin (30 mg SR, 12 saatte bir) şeklindedir. Furosemid ve Morfin kullanma. Yüksek irtifadan yeni inmiş veya HAPE geçirmiş hastada elektif cerrahiyi ≥ 1–2 hafta ertele; acil anestezide N₂O kesinlikle kullanma ve PVR artışını önle.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Oksijenasyon (SpO₂ / PaO₂)',
      direction: 'up',
      target: 'SpO₂ ≥ %92–96 (KOAH eşlik ediyorsa %88–92 · HAPE’de > %90)',
      rationale:
        'Hipoksemi hem sistemik ve miyokardiyal iskemiyi derinleştirir hem de HPV üzerinden PVR’yi (özellikle HAPE ve CPE’de) daha da yükseltir.',
    },
    {
      parameter: 'Sistemik Kan Basıncı (SKB / OAB)',
      direction: 'avoid_swing',
      target: 'SCAPE’te SKB ilk saatte %20–25 ↓ · Şok / NPE’de OAB ≥ 65 (NPE’de CPP ≥ 60–70 mmHg)',
      rationale:
        'SCAPE’te aşırı ard yük düşürülmeden alveoler taşma durmaz; tersine NPE, REPE ve kardiyojenik şokta hipotansiyon organ ve beyin perfüzyonunu çökertir.',
    },
    {
      parameter: 'Pozitif Hava Yolu Basıncı (CPAP / PEEP)',
      direction: 'up',
      target: 'CPE / NPPE / REPE: 5–10 cmH₂O · NPE: 5–10 cmH₂O (ICP / CPP izleyerek)',
      rationale:
        'Alveolleri açık tutar, şantı azaltır ve LV transmural ard yükünü düşürür; ancak NPE’de (ICP ↑) ve hipovolemik REPE / HAPE’de aşırı PEEP venöz dönüşü ve CPP’yi bozabilir.',
    },
    {
      parameter: 'İntravasküler Volüm ve Sıvı Dengesi',
      direction: 'stable',
      target: 'CPE / TACO: Negatif sıvı dengesi (sıvı fazlalığı varsa) · NPPE / NPE / REPE / HAPE: Övolemi (agresif diürez ✕)',
      rationale:
        'Non-kardiyojenik alt tiplerde gereksiz diürez hipovolemi, serebral vazospazm (SAK), şok (REPE) veya hemokonsantrasyon (HAPE) yaratır.',
    },
    {
      parameter: 'PaCO₂ (Ventilasyon Hedefi)',
      direction: 'stable',
      target: 'NPE: Kesin normokapni (35–40 mmHg) · Diğerleri: Akciğer koruyucu (VT 6–8 mL/kg PBW, Pplato < 30 cmH₂O)',
      rationale:
        'Hiperkapni ve asidoz hem ICP’yi (NPE) hem de PVR’yi (HAPE / CPE) keskin biçimde yükseltir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NPPE, NPE (SAK / TBH), REPE, TRALI ve HAPE’de Refleks veya Agresif IV Furosemid',
        detail:
          'Bu alt tiplerde temel mekanizma toplam vücut sıvı fazlalığı değildir (REPE’de üçüncü boşluk şoku, HAPE’de irtifa hemokonsantrasyonu, SAK / NPE’de serebral vazospazm riski vardır). Agresif diürez hipotansiyon, akut böbrek hasarı (ABH) ve nörolojik kötüleşme yapar.',
        alternative:
          'Altta yatan mekanizmaya yönelik tedavi: CPAP / PEEP + O₂ (NPPE / REPE), CPP / ICP desteği (NPE), O₂ + iniş + Nifedipin (HAPE); Furosemid yalnızca POCUS veya klinik olarak kanıtlanmış sıvı yükünde.',
      },
      {
        agent: 'Akut Kardiyojenik Akciğer Ödeminde ve HAPE’de Rutin IV Morfin',
        detail:
          'ESC Akut Kalp Yetersizliği kılavuzu (Sınıf III zarar): Morfin solunum depresyonu, invaziv mekanik ventilasyon gereksinimi, YBÜ yatışı ve mortalite artışıyla ilişkilidir; HAPE’de hipoventilasyonla hipoksik HPV’yi ağırlaştırır.',
        alternative:
          'Erken NIV (CPAP / BiPAP) + titre IV Nitrogliserin (SCAPE / CPE); şiddetli anksiyete ve ağrıda altta yatan iskemi ve hipoksiyi düzelt.',
      },
      {
        agent: 'Yüksek Doz Ani IV Nalokson Bolusu (≥ 0,4–2 mg) ile Opioid Geri Çevirme',
        detail:
          'Ağrılı ve hiperkapnik postoperatif hastada ani tam μ-reseptör antagonizması patlayıcı katekolamin fırtınası, hipertansiyon, aritmi ve fulminan Nalokson kaynaklı akciğer ödemi tetikler.',
        alternative:
          'Solunum hızını geri getirecek en düşük dozda 20–40 mcg IV olarak 2–3 dakikada bir titre et + balon-valf-maske (BVM) desteği sağla.',
      },
      {
        agent: 'HAPE veya Persistan Pulmoner Hipertansiyonu (PH) Olan Hastada Azot Protoksit (N₂O)',
        detail:
          'N₂O pulmoner vasküler direnci (PVR) artırır, FiO₂’yi sınırlar ve difüzyon hipoksisi ile pnömotoraks genişlemesine (REPE riski) yol açar.',
        alternative: 'O₂ / hava karışımı + kısa etkili volatil anestezik veya TIVA',
      },
      {
        agent: 'Hidroklorotiyazid (HCTZ) Kaynaklı Akciğer Ödemi Öyküsünde Tekrar Maruziyet',
        detail:
          'Nadir fakat yaşamı tehdit eden immün / idiyosinkratik non-kardiyojenik akciğer ödemidir (alımdan 10–150 dk sonra başlar); yeniden maruziyette mortalitesi yüksek fulminan nüks gelişir.',
        alternative: 'Tiyazid dışı antihipertansif veya diüretik (tıbbi alerji uyarısı olarak kaydet)',
      },
      {
        agent: 'Kardiyojenik Şoklu CPE’de (SKB < 90 mmHg) Vazodilatör / β-Bloker veya Yüksek ICP’li NPE’de IV Nitrogliserin / Sodyum Nitroprusiyat',
        detail:
          'Şokta vazodilatör ve β-bloker koroner perfüzyonu çökertir; yüksek ICP’li NPE hastasında nitrat ve nitroprusiyat serebral venodilatasyonla ICP’yi tehlikeli biçimde artırır.',
        alternative:
          'Kardiyojenik şokta Noradrenalin ± Dobutamin / Milrinon; NPE’de antihipertansif gerekirse Nikardipin, Klevidipin veya Esmolol (CPP’yi koruyarak).',
      },
    ],
    caution: [
      {
        agent: 'Obstetrik β₂-Agonist Tokolitikler (Ritodrin, Terbutalin, Salbutamol) + Kortikosteroid + Aşırı Kristaloid',
        detail:
          'Taşikardi, yüksek debi, ADH artışı ve kapiller geçirgenlik artışı sinerjisiyle gebelikte en sık ilaç kaynaklı akciğer ödemi tablosunu oluşturur (çoğul gebelik ve preeklampside risk belirgin artar).',
        alternative:
          'Mümkünse Atosiban veya Nifedipin tokolizi; β₂-agonist kullanılıyorsa sıkı sıvı kısıtlaması ve yakın solunum / SpO₂ izlemi.',
      },
      {
        agent: 'Uterotonikler (Yüksek Doz Oksitosin Bolusu, Metilergonovin, Karboprost) ve Protamin',
        detail:
          'Hızlı Oksitosin bolusu hipotansiyon ve refleks taşikardi, yüksek doz infüzyon ise antidiüretik etkiyle su zehirlenmesi ve hiponatremi yapar; Metilergonovin ve Karboprost ağır sistemik/pulmoner vazokonstriksiyon, Protamin ise ani pulmoner hipertansiyon ve kapiller kaçak oluşturabilir.',
        alternative: 'Oksitosini yavaş infüzyonla veya düşük doz bolusla ver; Protamini yavaş (≥ 10–15 dk) titre et.',
      },
      {
        agent: 'Yüksek PEEP (> 10–12 cmH₂O) — NPE, REPE ve Sağ Ventrikül Disfonksiyonlu CPE’de',
        detail:
          'Aşırı intratorasik basınç NPE’de jugüler venöz drenajı azaltıp ICP’yi yükseltebilir; REPE ve HAPE’de hipovolemik hastada kardiyak debiyi düşürebilir.',
      },
      {
        agent: 'Aşırı (Liberal) Perioperatif Kristaloid veya Hızlı Kan Ürünü Transfüzyonu (TACO Riski)',
        detail:
          'Özellikle yaşlı, kalp yetersizliği (HFrEF / HFpEF), kronik böbrek hastalığı (KBH) veya preeklampsisi olan hastalarda hızlı pozitif sıvı/kan yükü TACO ve postoperatif 2.–3. gün sıvı mobilizasyon ödemini tetikler.',
      },
    ],
    preferred: [
      {
        agent: 'Noninvaziv Ventilasyon (CPAP 5–10 cmH₂O / BiPAP) ve Akciğer Koruyucu IMV (VT 6–8 mL/kg PBW)',
        detail:
          'CPE / SCAPE, NPPE, REPE ve erken DIPE / TACO olgularında oksijenasyonu hızla düzeltir, solunum işini ve entübasyon gereksinimini belirgin biçimde azaltır (bilinç kapalılığı, şok, kusma veya yüksek ICP varsa erken entübasyon).',
      },
      {
        agent: 'IV Nitrogliserin (Gliseril Trinitrat — CPE ve SCAPE 1. Basamak Vazodilatör)',
        detail:
          'Düşük dozda (10–50 mcg/dk) venodilatasyon (ön yük ↓), yüksek dozda (100–200+ mcg/dk veya SCAPE bolusu 400–1000 mcg IV 1–2 dk) arteriyoler dilatasyon (LV ard yükü ↓) sağlayarak dakikalar içinde alveoler taşmayı durdurur (SKB > 110 mmHg şartıyla).',
      },
      {
        agent: 'Nifedipin (30 mg SR PO, 12 saatte bir — HAPE 1. Basamak Pulmoner Vazodilatör)',
        detail:
          'WMS 2024: HAPE’de hipoksik pulmoner vazokonstriksiyonu ve ortalama pulmoner arter basıncını (~%30) düşürür; iniş ve O₂ geciktiğinde temel farmakolojik ajandır (PDE5 inhibitörleri — Tadalafil ve Sildenafil — öncelikle profilakside kullanılır).',
      },
      {
        agent: 'Kısa Etkili Titre Edilebilir Anestezikler, Sugammadeks ve Yumuşak Isırma Bloğu (NPPE Önleme)',
        detail:
          'Cerrahi zorunluysa hemodinamiyi sarsmayan titre indüksiyon (Etomidat veya düşük doz Propofol + Fentanil / Remifentanil), tam nöromusküler derlenme (TOFR ≥ 0,95) ve ekstübasyonda yumuşak ısırma bloğu + sakin uyanma NPPE ve sempatik pikleri önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kalp Yetersizliği (KY) GDMT İlaçları (β-Bloker, ARNI / ACEi, MRA, SGLT2i, Kıvrım Diüretiği)',
        action: 'individualize',
        actionLabel: 'KRONİK HFrEF’TE OPTİMİZE ET · AKUT ŞOKTA ARA VER',
        timing:
          'β-bloker kronik stabil hastada devam eder (akut dekompanse düşük debi veya şokta kes / azalt); SGLT2i elektif cerrahiden 3–4 gün önce kesilir; kıvrım (loop) diüretiği sıvı durumuna göre titre edilir.',
        rationale:
          'Yetersiz diürez postoperatif CPE’ye, aşırı diürez ise indüksiyon hipotansiyonu ve akut böbrek hasarına (ABH) yol açar.',
      },
      {
        drugClass: 'HAPE Profilaksi İlaçları (Nifedipin SR / Tadalafil / Sildenafil / Deksametazon)',
        action: 'continue',
        actionLabel: 'YÜKSEK İRTİFA / PERSİSTAN PH’DE KOORDİNE ET · NİTRAT ETKİLEŞİMİNE DİKKAT',
        timing:
          'Tadalafil veya Sildenafil alan hastada IV / SL Nitrogliserin KESİNLİKLE KONTRENDİKEDİR (24–48 saat ölümcül hipotansiyon riski).',
        rationale: 'PDE5 inhibitörü + nitrat birlikteliği dirençli vazoplejik şok yapar.',
      },
      {
        drugClass: 'Yüksek Riskli İlaçlar (Obstetrik β₂-Tokolitikler, HCTZ, Amiodaron, Bleomisin / Kemoterapi)',
        action: 'hold',
        actionLabel: 'AKUT ÖDEMDE DERHAL KES VE İLAÇ ALERJİSİ / TOKSİSİTESİ OLARAK KAYDET',
        timing:
          'Şüpheli ilaç anında sonlandırılır; HCTZ öyküsünde ömür boyu yasaklanır; Bleomisin öyküsünde intraoperatif FiO₂ en düşük düzeyde tutulur (SpO₂ %88–92).',
        rationale: 'Devam eden maruziyet geçirgenlik ödemini ve ARDS’ye gidişi ağırlaştırır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition:
        'Aktif / Dekompanse Akut Akciğer Ödemi (Herhangi Bir Alt Tip — Hipoksemi, İki Taraflı / Tek Taraflı İnfiltrat, NIV / İnotrop Gereksinimi)',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF CERRAHİLERİ KESİNLİKLE ERTELE',
      detail:
        'Aktif alveoler ödemde genel anestezi ve pozitif basınç / sıvı geçişleri mortaliteyi dramatik biçimde artırır; yalnızca yaşam veya uzuv kurtarıcı acil cerrahi (ya da etiyolojiyi düzelten girişim: AKS / kapak, anevrizma / ICP, doğum) YBÜ ve invaziv monitörizasyonla yapılır.',
    },
    {
      condition: 'Yakın Dönem NPPE, REPE veya İlaç Kaynaklı Akciğer Ödemi (Son 24–72 Saat)',
      decision: 'defer',
      decisionLabel: 'KLİNİK, AKG VE RADYOLOJİK TAM DÜZELMEYE KADAR ERTELE',
      detail:
        'NPPE genellikle 12–24 saatte, REPE 24–72 saatte düzelir; oda havasında normal SpO₂, temiz oskültasyon / POCUS ve normal akciğer grafisi görülmeden elektif cerrahiye alınmaz.',
    },
    {
      condition: 'Yakın Dönem HAPE (Yüksek İrtifadan Yeni İniş / Persistan PH ve Hipoksemi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ EN AZ 1–2 HAFTA ERTELE',
      detail:
        'HAPE sonrası pulmoner vasküler reaktivite ve rezidüel interstisyel ödem günlerce sürebilir; deniz seviyesinde veya alçak irtifada tam klinik ve radyolojik düzelme beklenmelidir.',
    },
    {
      condition: 'Geniş Kronik Plevral Efüzyonu veya Pnömotoraksı Olan Elektif Hasta (Preoperatif REPE Riski)',
      decision: 'individualize',
      decisionLabel: 'PREOPERATİF KADEMELİ DRENAJ (≤ 1,0–1,5 L / SEANS) PLANLA',
      detail:
        'Tek seansta hızlı boşaltma yerine ameliyat öncesi kademeli ve kontrollü drenaj yapılarak intraoperatif ve postoperatif REPE önlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Alt Tipin Netleştirilmesi: Geçmiş veya mevcut akciğer ödemi atağının nedenini sorgula — kardiyak öykü (KAH, KY, kapak hastalığı, kontrolsüz HT), önceki anestezide laringospazm / NPPE, yakın plevral drenaj / torasik kitle, nörolojik olay (SAK / TBH), obstetrik tokolitik, HCTZ, kemoterapi, kan ürünü transfüzyonu veya son günlerde > 2.500 m yüksek irtifa seyahati.',
        'Klinik Muayene: Ortopne, paroksismal nokturnal dispne, jugüler venöz dolgunluk, S3 galo, ral veya hışıltı (wheezing — “kardiyak astım”), periferik ödem ve fonksiyonel kapasite (MET) muayenesi yap.',
      ],
      diagnosticsAndLabs: [
        'Yatak Başı POCUS (Akciğer USG + Odaklı EKO + IVC): İki taraflı yaygın B-çizgileri veya tek taraflı tutulum (REPE), LVEF, akut kapak yetmezliği, sağ ventrikül / sPAP ve IVC çapı / kollapsı ile hidrostatik ve non-kardiyojenik ayrımını dakikalar içinde yap.',
        'Laboratuvar ve Görüntüleme: AKG (PaO₂/FiO₂, PaCO₂, laktat), BNP / NT-proBNP (normal BNP kardiyojenik ödemi güçlü biçimde dışlar), yüksek duyarlıklı Troponin, 12 derivasyonlu EKG, akciğer grafisi (kardiyotorasik oran, Kerley B çizgileri, kelebek kanadı [bat-wing] görünümü, REPE’de tek taraflı infiltrat veya HAPE’de yama tarzı infiltrat), elektrolitler ve böbrek fonksiyon testleri.',
      ],
      optimizationAndConsults: [
        'Multidisipliner Hazırlık: Kardiyojenik ödemde Kardiyoloji optimizasyonu (övolemi, HT ve ritim kontrolü, iskemi/kapak değerlendirmesi); kronik geniş plevral efüzyonda Göğüs Hastalıkları / Göğüs Cerrahisi ile kademeli (≤ 1,0–1,5 L) drenaj; NPE’de Beyin Cerrahisi ile ICP / CPP stratejisi; obstetrikte tokolitik ve sıvı planı koordine edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Teknik ve İndüksiyon: Acil cerrahide genel anestezi gerekiyorsa hemodinamiyi koruyan titre indüksiyon (Etomidat veya yavaş titre düşük doz Propofol + Fentanil / Remifentanil) uygulanır; yüksek riskli SCAPE / CPE’de uygun olguda lokal veya periferik sinir bloğu değerlendirilir (ancak ciddi ortopne ve hipoksemide hasta düz yatamaz — güvenli entübasyon daha emniyetlidir).',
        'Ajan Seçimi: HAPE veya pulmoner hipertansiyon (PH) eşlik ediyorsa N₂O kesinlikle kullanma; yüksek ICP’li NPE’de TIVA (Propofol + Remifentanil) veya < 1 MAK Sevofluran tercih edilir.',
      ],
      monitoringAndAccess: [
        'İnvaziv Monitörizasyon: Standart ASA monitörizasyonuna ek olarak akut veya yakın dönem akciğer ödemi, SCAPE, NPE ve ağır REPE olgularında invaziv arteriyel kateter (anlık KB ve seri AKG), kantitatif TOF monitörü, idrar sondası (sıvı dengesi), gerekirse santral venöz erişim (vazopressör / inotrop için) ve intraoperatif TEE / POCUS erişimi hazırlanır.',
        'NPE Özel Monitörizasyonu: Mümkünse eş zamanlı ICP monitörizasyonu sağlanır (CPP = OAB − ICP ≥ 60–70 mmHg).',
      ],
      airwayManagement: [
        'Preoksijenasyon ve Entübasyon: Akut akciğer ödemli hastada düşük FRC ve ağır şant nedeniyle hızla desatürasyon gelişir — baş 30–45° yükseltilmiş pozisyonda NIV (CPAP / BiPAP) veya yüksek akımlı nazal oksijen (HFNO) ile preoksijenasyon yap. Entübasyon sonrası alveoler kollapsı (derecruitment) önlemek için tüp bağlanır bağlanmaz PEEP uygula ve aşırı derin aspirasyondan kaçın (yalnızca hava yolunu tıkayan köpüğü nazikçe aspire et).',
        'NPPE Önleme: Ekstübasyon öncesi yumuşak ısırma bloğu (rulo gazlı bez) yerleştir; sert orofaringeal airway diş travması, öğürme ve laringospazmı tetikleyebilir.',
      ],
      ventilationFluidPosition: [
        'Akciğer Koruyucu Ventilasyon: VT 6–8 mL/kg PBW, Pplato < 30 cmH₂O, sürücü basınç (ΔP) < 15 cmH₂O ve PEEP 5–10 cmH₂O (gerektiğinde FiO₂ ile titre et; NPE’de ICP’yi ve normokapniyi [PaCO₂ 35–40 mmHg] koru).',
        'Torasik Cerrahi ve OLV: Akciğer yeniden genişletmesini ani yüksek basınçla değil düşük basınçlı yavaş manevrayla yap; plevral sıvıyı tek seferde > 1,0–1,5 L boşaltma.',
        'Sıvı Yönetimi: Hedefe yönelik dar övolemi izle; CPE ve TACO’da kısıtlayıcı denge, REPE, NPE ve HAPE’de üçüncü boşluk veya serebral perfüzyon kaybına karşı dengeli kristaloid desteği sağla.',
      ],
      emergenceAndExtubation: [
        'NPPE’nin En Sık Geliştiği An: Yüzeyel anestezi düzleminde ekstübasyondur. Kantitatif TOFR ≥ 0,95 (Sugammadeks ile), temiz orofarenks, yumuşak ısırma bloğu ve tam uyanık (veya seçilmiş olguda derin) sakin ekstübasyon uygula; gerekirse düşük doz IV Lidokain, Remifentanil veya Deksmedetomidin ile öksürük ve laringospazm refleksini baskıla.',
        'Ağır Aktif Ödem Kuralı: Aktif ağır akciğer ödemli acil vakaları ameliyathanede ekstübe etme — entübe ve PEEP altında YBÜ’ye transfer et.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Gözlem Süresi ve Yatış Düzeyi: Hafif NPPE dahil herhangi bir perioperatif akciğer ödemi atağı sonrası hasta asla erken taburcu edilmez — en az 4–6 saat yakın PACU gözlemi, tipik olarak 12–24 saat ara YBÜ / YBÜ monitörizasyonu uygulanır (CPE, NPE, ağır REPE ve TRALI’de mutlaka YBÜ).',
        'İzlem Parametreleri: Baş 30–45° yukarıda, sürekli SpO₂, EKG telemetri, solunum hızı, saatlik idrar çıkışı, seri AKG ve kontrol akciğer grafisi / POCUS takibi yapılır.',
      ],
      analgesiaStrategy: [
        'Analjezi Yaklaşımı: Opioid koruyucu (opioid-sparing) multimodal analjezi (Parasetamol, rejyonal blok, dikkatli düşük doz opioid) uygula. CPE ve HAPE’de rutin Morfin kullanma; opioid solunum depresyonu gelişirse Naloksonu yalnızca 20–40 mcg aralıklarla titre et.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geç Başlangıç Penceresi: NPPE nadiren 2–4 saat, NPE 12–24 saat, REPE 1–24 saat, TRALI transfüzyondan ≤ 6 saat, TACO ise postoperatif 2.–3. gün üçüncü boşluk sıvı mobilizasyonu sırasında ortaya çıkabilir. Taburculuk öncesi sorumlu ilaç (örn. HCTZ, tokolitik, protamin) epikrize açıkça kaydedilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pe-subtype-cpe-scape',
      title: 'Alt Tip 1: Kardiyojenik Akciğer Ödemi (CPE) ve SCAPE Protokolü',
      badge: 'ESC Akut KY · Hidrostatik',
      tone: 'indigo',
      items: [
        'CPE ve SCAPE Ayrımı: Klasik subakut CPE günler içinde kilo artışı ve toplam sıvı yüküyle gelişir (diüretik + vazodilatör + NIV). SCAPE (Sympathetic Crashing Acute Pulmonary Edema) ise genellikle hipertansif veya HFpEF / HFrEF zemininde dakikalar içinde SKB ≥ 160–180 mmHg, aşırı terleme, taşikardi ve fulminan hipoksemiyle patlar — sorun toplam sıvı fazlalığı değil, şiddetli sempatik vazokonstriksiyonla sıvının pulmoner yatağa ani yeniden dağılımıdır.',
        'SCAPE İlk 15 Dakika (Altın Standart): (1) Hemen NIV (CPAP 8–10 cmH₂O veya BiPAP IPAP 12–16 / EPAP 6–8 cmH₂O) başlat; (2) Yüksek Doz IV Nitrogliserin: 400–1000 mcg IV bolus (1–2 dk içinde) ardından 100–200 mcg/dk infüzyon başla ve SKB ile dispne hızla düzeldikçe titre ederek azalt (SKB < 100–110 mmHg veya PDE5 inhibitörü kullanımı varsa verme); (3) IV Furosemid (20–40 mg veya kronik oral dozunun 1–2 katı) yalnızca klinik / POCUS sıvı fazlalığı kanıtı varsa ekle.',
        'Kaçınılması Gerekenler: Rutin IV Morfin (ESC Sınıf III zarar), ilk saatte > %25–30 aşırı hızlı kan basıncı düşüşü ve kardiyojenik şokta (SKB < 90 mmHg, soğuk ekstremite, laktat ↑) vazodilatör / β-bloker kullanımı (şokta Noradrenalin ± Dobutamin / Milrinon ve mekanik dolaşım desteği değerlendirilir).',
      ],
    },
    {
      id: 'pe-subtype-nppe',
      title: 'Alt Tip 2: Negatif Basınçlı Akciğer Ödemi (NPPE / Post-Obstrüktif) — Anestezinin #1 Acili',
      badge: 'Ekstübasyon Acili · Diüretik ✕',
      tone: 'rose',
      items: [
        'Epidemiyoloji ve Risk Profili: Genel anestezilerin yaklaşık %0,05–0,1’inde, akut perioperatif üst hava yolu obstrüksiyonlarının ise yaklaşık %11’inde görülür. Klasik hasta profili: Genç, sağlıklı, kaslı (güçlü diyafram → −50 ila −140 cmH₂O negatif intratorasik basınç), KBB veya orofaringeal cerrahi, obstrüktif uyku apnesi (OSA), zor entübasyon ya da yüzeyel ekstübasyon.',
        'Tip I ve Tip II Ayrımı: Tip I akut obstrüksiyon (ETT veya LMA ısırma, laringospazm, yabancı cisim, epiglottit) sırasında gelişir. Tip II ise kronik üst hava yolu darlığının (büyük tonsil/adenoid, guatr, laringeal veya trakeal kitle) cerrahi olarak giderilmesiyle hastanın yıllardır koruyucu olarak kullandığı oto-PEEP’in aniden kaybolması sonucu ortaya çıkar.',
        'Yönetim ve Seyir: (1) Obstrüksiyonu saniyeler içinde aç (ısırma bloğu, Larson manevrası, Propofol 0,5–1 mg/kg veya dirençli laringospazmda düşük doz Süksinilkolin 0,1–0,5 mg/kg IV); (2) %100 O₂ + CPAP (5–10 cmH₂O) / BiPAP (düzelmezse veya ağır şant varsa reentübasyon + PEEP 5–10 cmH₂O); (3) Furosemid rutin olarak önerilmez (hasta övolemik veya intravasküler hipovolemiktir; yalnızca nadir ikincil sıvı yükünde düşün) ve kortikosteroidin yararı kanıtlanmamıştır; (4) Prognoz mükemmeldir — genellikle 12–24 saatte klinik ve radyolojik tam düzelme sağlanır.',
      ],
    },
    {
      id: 'pe-subtype-npe',
      title: 'Alt Tip 3: Nörojenik Akciğer Ödemi (NPE) — Beyin–Akciğer Ekseni ve CPP Dengesi',
      badge: 'SAK · TBH · ICP / CPP',
      tone: 'amber',
      items: [
        'Tetikleyiciler ve “Blast Injury”: En sık anevrizmal SAK (%8–23), ardından ağır TBH, intrakraniyal kanama (İKK), status epileptikus, akut hidrosefali ve posterior fossa cerrahisidir. Hipotalamus ve medulla (traktus solitarius çekirdeği) hasarıyla boşalan yoğun katekolamin fırtınası saniyeler içinde sistemik ve pulmoner basıncı sıçratır, kapiller endoteli hasarlar ve sıklıkla nörojenik sersemlemiş miyokard (Takotsubo kardiyomiyopatisi) ile birlikte görülür.',
        'Zamanlama: Klasik hiperakut form olaydan < 30–60 dk içinde, geç form ise 12–24 saat sonra ortaya çıkar; altta yatan santral sinir sistemi olayı kontrol altına alınırsa genellikle 48–72 saatte geriler.',
        'Nöro-Koruyucu Yönetim Kuralları: (1) Primer tedavi ICP kontrolüdür (baş 30° orta hatta, EVD / cerrahi, osmoterapi); (2) Kesin normokapni (PaCO₂ 35–40 mmHg) — ARDS tarzı permisif hiperkapni ICP’yi hızla yükseltir; (3) PEEP 5–10 cmH₂O (yüksek PEEP ICP’yi artırabilir → ICP / CPP monitörüyle titre et); (4) CPP ≥ 60–70 mmHg koru (Noradrenalin 1. basamak), agresif Furosemidden kaçın (SAK’ta hipovolemi vazospazmı tetikler); (5) Mutlaka EKO yap (Takotsubo varsa düşük doz Dobutamin veya Milrinon ayarla; yüksek ICP’de Nitrogliserin / Sodyum Nitroprusiyat ✕).',
      ],
    },
    {
      id: 'pe-subtype-repe',
      title: 'Alt Tip 4: Reekspansiyon (Yeniden Genişleme) Akciğer Ödemi (REPE) — ≤ 1,0–1,5 L Kuralı',
      badge: 'BTS 2023 · Tek Taraflı',
      tone: 'sky',
      items: [
        'Risk Faktörleri: Akciğerin ≥ 3–7 gün kollabe kalması, geniş pnömotoraks veya plevral efüzyon (> %30 hemitoraks), tek seansta > 1,0–1,5 L hızlı sıvı boşaltılması, yüksek negatif aspirasyon (> −20 cmH₂O), genç yaş ve uzun tek akciğer ventilasyonu (OLV) / VATS / dekortikasyon sonrası hızlı yeniden genişletme.',
        'Önleme (En Etkili Müdahale — BTS 2023): Tek seansta ≤ 1,0–1,5 L drenajla sınırla; işlem sırasında inatçı öksürük, göğüs sıkışması / ağrısı veya dispne başlarsa ya da plevral manometride basınç < −20 cmH₂O düşerse drenajı ANINDA DURDUR. Uzun kollaps sonrası göğüs tüpünü önce su altı drenajında (yüksek vakum olmadan) izle.',
        'Tanı ve Yönetim: Genellikle ilk 1–2 saatte (24 saate kadar) tek taraflı alveoler infiltrat (nadiren iki taraflı), pembe köpüklü balgam ve etkilenen akciğere masif sıvı kaymasıyla hipotansiyon / şok gelişebilir. Tedavi: Drenajı ve aspirasyonu kes, O₂ + CPAP / NIV (ağır olgularda akciğer koruyucu IMV + PEEP), şantı azaltmak için etkilenen akciğer ÜSTTE lateral dekübit pozisyonu ve dikkatli intravasküler sıvı desteği (rutin agresif diüretik verme).',
      ],
    },
    {
      id: 'pe-subtype-dipe',
      title: 'Alt Tip 5: İlaç Kaynaklı Akciğer Ödemi (DIPE) ve Perioperatif TACO / TRALI Ayrımı',
      badge: 'Nalokson · Tokolitik · TACO / TRALI',
      tone: 'teal',
      items: [
        'Anestezi ve Cerrahide En Sık İlaç Tetikleyicileri: (1) Nalokson (hızlı ≥ 0,4 mg bolus → katekolamin deşarjı → önlemek için 20–40 mcg olarak 2–3 dakikada bir titre et); (2) Obstetrik β₂-agonist tokolitikler (Ritodrin / Terbutalin + antenatal steroid + aşırı kristaloid → ilacı kes, sıvıyı kısıtla, O₂ / NIV, sıvı yükünde Furosemid); (3) Oksitosin (yüksek doz bolus ve su tutulumu), Metilergonovin / Karboprost (ağır vazokonstriksiyon), Protamin (pulmoner vazokonstriksiyon ve kapiller kaçak).',
        'Diğer İlaç ve Toksinler: Hidroklorotiyazid (HCTZ — alımdan 10–150 dk sonra idiyosinkratik fulminan non-kardiyojenik ödem, ömür boyu kontrendike), opioid aşırı dozu (eroin, metadon), salisilat toksisitesi, kokain / amfetamin, amiodaron, bleomisin, gemsitabin, sitarabin, ATRA (farklılaşma [diferansiyasyon] sendromu), immün kontrol noktası inhibitörleri ve IV kontrast maddeler.',
        'Transfüzyon Kaynaklı İki Karşıt Tablo — TACO ve TRALI: TACO (hidrostatik sıvı yükü; KB ↑, jugüler venöz dolgunluk ↑, BNP ↑↑, ateş yok) → transfüzyonu durdur, Furosemid + NIV + dik pozisyon. TRALI (anti-HLA / HNA aracılı nötrofil endotel hasarı; transfüzyondan ≤ 6 saat sonra, ateş + hipotansiyon, BNP normal, PAWP ≤ 18 mmHg) → transfüzyonu durdur ve kan bankasına bildir, diüretik VERME (hipotansiyonu ağırlaştırır), destekleyici O₂ + akciğer koruyucu ventilasyon uygula.',
      ],
    },
    {
      id: 'pe-subtype-hape',
      title: 'Alt Tip 6: Yüksek İrtifa Akciğer Ödemi (HAPE) — WMS 2024 ve Perioperatif Yaklaşım',
      badge: 'WMS 2024 · Nifedipin · Furosemid ✕',
      tone: 'emerald',
      items: [
        'Fizyoloji ve Risk: > 2.500–3.000 m irtifaya hızlı çıkıştan 2–5 gün sonra gelişir; en güçlü risk faktörü önceki HAPE öyküsüdür (nüks riski %60). Altta yatan pulmoner hipertansiyon (PH), patent foramen ovale (PFO) veya tek taraflı pulmoner arter agenezisi duyarlılığı artırır. Mekanizma abartılı ve heterojen HPV sonucu kasılmamış kapillerlerde yüksek basınçlı mekanik stres yetmezliğidir (mPAP ↑↑, PAWP normal).',
        'WMS 2024 Acil Tedavi Sırası: (1) Hemen yüksek akımlı O₂ (SpO₂ > %90) + eforu kes ve hastayı ısıt; (2) Acil iniş (≥ 500–1.000 m; iniş mümkün değilse taşınabilir hiperbarik çanta); (3) 1. Basamak İlaç: Nifedipin 30 mg SR PO (12 saatte bir — pulmoner arter basıncını ~%30 düşürür); (4) Profilaksi (yüksek riskli tırmanışta): Kademeli çıkış (> 3.000 m sonrası günde ≤ 500 m uyku yüksekliği) + Nifedipin SR (alternatif: Tadalafil 10 mg 12 saatte bir, Sildenafil 50 mg 8 saatte bir veya eşlik eden AMS / HACE varsa Deksametazon).',
        'Kritik Yasaklar ve Anestezi Notu: Furosemid ve Morfin KULLANMA (irtifada zaten dehidrate ve hemokonsantre olan hastada hipotansiyon ve tromboz yapar). HAPE sonrası elektif cerrahiyi tam iyileşmeye (≥ 1–2 hafta) kadar ertele; yüksek irtifada acil ameliyat gerekirse N₂O kullanma, yüksek FiO₂, normokapni, PEEP ve PVR’yi düşük tutan bir anestezi planla (hasta Tadalafil veya Sildenafil alıyorsa nitrat YASAK).',
      ],
    },
    {
      id: 'pe-pocus-diuretic-decision',
      title: 'Yatak Başı Hızlı Karar Özeti: POCUS ve “Furosemid Verilir mi?” Kılavuzu',
      badge: 'Yatak Başı POCUS',
      tone: 'indigo',
      items: [
        'Hidrostatik POCUS Profili: İki taraflı interkostal aralık başına ≥ 3 yaygın B-çizgisi + düzgün plevra çizgisi + iki taraflı plevral efüzyon + dilate ve kollabe olmayan IVC (> 2,1 cm, < %50 kollaps) + düşük LVEF veya akut mitral yetmezliği → CPE / SCAPE / TACO.',
        'Non-Kardiyojenik POCUS İpuçları: Tek taraflı B-çizgileri veya konsolidasyon → REPE; normal kalp + normal veya kollabe IVC + düzensiz / kalınlaşmış plevra çizgisi ya da yama tarzı B-çizgileri + uygun klinik tetikleyici → NPPE, TRALI, DIPE, HAPE veya NPE (NPE’de mutlaka apikal balonlaşma / Takotsubo açısından EKO bak).',
        'Tek Satırda Diüretik Kuralı: EVET (sıvı fazlalığı kanıtlıysa): CPE, TACO, β₂-tokolitik / oksitosin sıvı yükü · ÖNCE VAZODİLATÖR + NIV: SCAPE · HAYIR / 1. BASAMAK DEĞİL (zararlı olabilir): NPPE, NPE (SAK / TBH), REPE, TRALI, HAPE, HCTZ ve Nalokson kaynaklı akciğer ödemi.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / PACU Fulminan Akut Akciğer Ödemi Kriz Protokolü',
    subtitle: 'Ani Desatürasyon + Pembe Köpüklü Balgamda İlk 60 Saniye ve Alt Tip Dallanması',
    triggers: [
      'Ekstübasyonda laringospazm veya ETT ısırma (NPPE) ya da hızlı ≥ 0,4 mg IV Nalokson bolusu (DIPE)',
      'Hipertansif kriz, miyokard iskemisi, akut mitral yetmezliği, hızlı kan transfüzyonu veya sıvı yükü (SCAPE / CPE / TACO)',
      'Hızlı > 1,0–1,5 L plevral drenaj veya OLV reekspansiyonu (REPE), SAK / TBH ani ICP artışı (NPE) ya da transfüzyon sonrası TRALI',
    ],
    recognition: [
      'Ani SpO₂ düşüşü (< %90), yükselen hava yolu tepe ve plato basınçları (entübe hastada kompliyans ↓) veya ağır takipne ve ortopne',
      'ETT içinden veya ağızdan pembe köpüklü sekresyon, yaygın inspiratuar raller (REPE’de tek taraflı)',
      'POCUS’ta yaygın B-çizgileri + hemodinamik tabloya göre belirgin hipertansiyon (SCAPE) veya hipotansiyon / şok (kardiyojenik şok, REPE, TRALI)',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR · %100 O₂ VE POZİTİF BASINÇ (PEEP / CPAP): Tüm şüpheli sıvı/kan transfüzyonu, tokolitik veya plevral aspirasyonu ANINDA DURDUR. Hastayı dik / 30–45° pozisyona al (REPE ise etkilenen taraf ÜSTTE lateral dekübit). Obstrüksiyon varsa (NPPE) anında aç; spontan soluyan hastada NIV (CPAP 5–10 cmH₂O / BiPAP) başlat, entübe hastada PEEP 5–10 cmH₂O + VT 6–8 mL/kg PBW ayarla.',
      '2. 60 SANİYEDE ALT TİPİ AYIR (ÖYKÜ + POCUS + SKB): A) SKB ≥ 160 mmHg / Kardiyojenik SCAPE: Yüksek doz IV Nitrogliserin (400–1000 mcg 1–2 dk bolus + 100–200 mcg/dk infüzyon) + NIV; sıvı fazlalığı kanıtlıysa IV Furosemid 20–40 mg (rutin Morfin ✕). B) Kardiyojenik Şok (SKB < 90 mmHg): Vazodilatör ✕ → Noradrenalin ± Dobutamin / Milrinon + acil EKO / EKG (AKS veya mekanik komplikasyon).',
      '3. NON-KARDİYOJENİK DALLANMA (REFLEKS FUROSEMİD VERME): NPPE: Hava yolunu açık tut + CPAP / PEEP + O₂ (12–24 saat izlem). NPE: ICP’yi düşür + normokapni (PaCO₂ 35–40 mmHg) + CPP ≥ 60–70 mmHg (Noradrenalin) + EKO (Takotsubo?). REPE: Drenajı kes + etkilenen taraf üstte lateral dekübit + PEEP / CPAP + dikkatli sıvı desteği. TRALI / DIPE: Sorumlu ürünü veya ilacı kes + destekleyici akciğer koruyucu ventilasyon. HAPE: Yüksek akımlı O₂ + acil iniş / hiperbarik çanta + Nifedipin 30 mg SR.',
      '4. DİRENÇLİ HİPOKSEMİDE ERKEN GÜVENLİ ENTÜBASYON: NIV altında bilinç bozuluyor, solunum yorgunluğu artıyor, SpO₂ < %88–90 sürüyor veya şok / yüksek ICP gelişiyorsa gecikmeden entübe et; ETT içindeki köpüğü PEEP’i kaybetmeden yalnızca hava yolunu tıkayan düzeyde nazikçe aspire et.',
      '5. TANI DOĞRULAMA VE YBÜ TRANSFERİ: Acil AKG, 12 derivasyonlu EKG, Troponin + BNP, akciğer grafisi ve transtorasik EKO (TTE) al; tüm vakaları (hafif NPPE dahil ≥ 12–24 saat gözlem planıyla) YBÜ veya ara YBÜ’ye güvenle naklet.',
    ],
    portalEmergencyHref: '#arac=mechanical-ventilation&sub=niv',
    portalEmergencyLabel: 'Non-İnvaziv Ventilasyon (CPAP / BiPAP) Modülünü Aç',
  },
  quickChecklist: [
    'Akciğer ödemi alt tipi (CPE / SCAPE · NPPE · NPE · REPE · DIPE / TACO / TRALI · HAPE) yatak başı öykü ve POCUS (B-çizgileri + IVC + EKO) ile ayırt edildi',
    'Diüretik kararı doğrulandı: CPE, TACO ve tokolitik sıvı yükü dışında (NPPE, NPE, REPE, TRALI, HAPE) refleks olarak Furosemid verilmedi',
    'SCAPE’te erken NIV + IV Nitrogliserin hazırlandı ve rutin Morfin kullanılmadı (PDE5 inhibitörü etkileşimi sorgulandı)',
    'NPPE’yi önlemek için ekstübasyon öncesi yumuşak ısırma bloğu, kantitatif TOFR ≥ 0,95 ve temiz orofarenks hazırlandı',
    'REPE’yi önlemek için plevral drenaj ≤ 1,0–1,5 L / Pplevra > −20 cmH₂O kuralı ve OLV sonrası nazik reekspansiyon uygulandı',
    'NPE’de normokapni (PaCO₂ 35–40 mmHg) + CPP ≥ 60–70 mmHg; Nalokson gerektiğinde 20–40 mcg mikro-titrasyon; HAPE’de O₂ + Nifedipin + N₂O yasağı teyit edildi',
    'Postoperatif en az 12–24 saat YBÜ / ara YBÜ monitörizasyon ve kontrol radyoloji / AKG planı kesinleştirildi',
  ],
  contextualLinks: [
    {
      label: 'Non-İnvaziv Ventilasyon (CPAP / BiPAP — CPE ve NPPE)',
      href: '#arac=mechanical-ventilation&sub=niv',
      badge: 'Solunum',
    },
    {
      label: 'Laringospazm Acil Protokolü (NPPE #1 Tetikleyicisi)',
      href: '#arac=emergencies&sub=laryngospasm',
      badge: 'Acil',
    },
    {
      label: 'Gliseril Trinitrat / Nitrogliserin (CPE ve SCAPE)',
      href: '#tedavi=glyceryl-trinitrate',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid Protokolü (Yalnızca Sıvı Yüklü CPE / TACO)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
    {
      label: 'Nalokson Protokolü (20–40 mcg Mikro-Titrasyon)',
      href: '#tedavi=naloxone',
      badge: 'Antidot',
    },
    {
      label: 'Noradrenalin Protokolü (Kardiyojenik Şok / NPE CPP)',
      href: '#tedavi=norepinephrine',
      badge: 'Vazoaktif',
    },
    {
      label: 'Düşük EF’li Kalp Yetmezliği — HFrEF (LVEF ≤ %40 · Kardiyojenik Ödem & İnotrop)',
      href: '#arac=comorbidities&sub=heart-failure-hfref',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Korunmuş EF’li Kalp Yetmezliği — HFpEF / HFmrEF (SCAPE / Flash Pulmoner Ödem)',
      href: '#arac=comorbidities&sub=heart-failure-hfpef',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Pulmoner Hipertansiyon (WHO Grup 1–5 — Grup 2 ve HAPE Bağlamı)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'Yatak Başı AKG Analizi (P/F Oranı ve PaCO₂)',
      href: '#arac=abg',
      badge: 'Araç',
    },
  ],
  references: [
    {
      citation:
        'McDonagh TA, Metra M, Adamo M, et al. 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure (and 2023 Focused Update). Eur Heart J. 2021;42(36):3599-3726 & 2023;44(37):3627-3639.',
      type: 'guideline',
      note: 'Akut kardiyojenik akciğer ödeminde erken NIV (CPAP / BiPAP), vazodilatör (IV Nitrogliserin), sıvı yüküne göre kıvrım diüretiği ve rutin Morfin aleyhine (Sınıf III) öneriler.',
    },
    {
      citation:
        'Roberts ME, Rahman NM, Maskell NA, et al. British Thoracic Society Guideline for pleural disease. Thorax. 2023;78(Suppl 3):s1-s42.',
      type: 'guideline',
      note: 'Reekspansiyon akciğer ödeminin (REPE) önlenmesinde tek seansta ≤ 1,0–1,5 L drenaj sınırı, semptom/öksürük veya plevral basınç < −20 cmH₂O durumunda drenajı durdurma kuralları.',
    },
    {
      citation:
        'Luks AM, Beidleman BA, Freer L, et al. Wilderness Medical Society Clinical Practice Guidelines for the Prevention, Diagnosis, and Treatment of Acute Altitude Illness: 2024 Update. Wilderness Environ Med. 2024;35(1_suppl):2S-19S.',
      type: 'guideline',
      note: 'HAPE’de oksijen, acil iniş / hiperbarik tedavi, 1. basamak Nifedipin, profilakside PDE5 inhibitörleri / Deksametazon ve Furosemid / Morfin kullanımına karşı güncel kanıtlar.',
    },
    {
      citation:
        'Bhattacharya M, Kallet RH, Ware LB, Matthay MA. Negative-Pressure Pulmonary Edema. Chest. 2016;150(4):927-933.',
      type: 'trial',
      note: 'NPPE Tip I ve Tip II patofizyolojisi, Müller manevrası hemodinamisi, destekleyici PEEP / CPAP yaklaşımı ve rutin diüretik / kortikosteroidin gereksizliği.',
    },
    {
      citation:
        'Davison DL, Terek M, Chawla LS. Neurogenic pulmonary edema. Crit Care. 2012;16(2):212 & Busl KM, Bleck TP. Neurogenic Pulmonary Edema. Crit Care Med. 2015;43(8):1710-1715.',
      type: 'trial',
      note: 'NPE’de katekolamin “blast injury”, nörojenik sersemlemiş miyokard / Takotsubo birlikteliği, ICP / CPP dengesi ve normokapni / PEEP titrasyonu.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Pulmonary Edema, Perioperative Respiratory Failure & Transfusion Reactions (TACO/TRALI).',
      type: 'textbook',
      note: 'Starling filtrasyon fizyolojisi, 6 akciğer ödemi alt tipinin perioperatif anestezi yönetimi, Nalokson / tokolitik / HCTZ kaynaklı ödem ve TACO ile TRALI ayrımı.',
    },
  ],
};
