import { ComorbidityDefinition } from '../../types/comorbidities';

export const ards: ComorbidityDefinition = {
  id: 'ards',
  name: 'Akut Solunum Sıkıntısı Sendromu (ARDS — Berlin & 2024 Global Tanım)',
  englishName:
    'Acute Respiratory Distress Syndrome (ARDS) — Lung-Protective Ventilation, Driving Pressure, Prone Positioning (PROSEVA), Conservative Fluids (FACTT) & VV-ECMO (EOLIA)',
  shortCode: 'ARDS',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['kardiyovaskuler'],
  aliases: [
    'ARDS',
    'Akut Solunum Sıkıntısı Sendromu',
    'Acute Respiratory Distress Syndrome',
    'Berlin Kriterleri',
    '2024 Global ARDS Tanımı',
    'Bebek Akciğer',
    'Baby Lung',
    'Driving Pressure',
    'Sürücü Basınç',
    'PROSEVA',
    'Prone Pozisyon',
    'Yüzüstü Pozisyon',
    'ARDSNet',
    'ARMA',
    'FACTT',
    'EOLIA',
    'VV-ECMO',
    'DEXA-ARDS',
    'ROSE',
    'ACURASYS',
    'ART Trial',
    'Akut Kor Pulmonale',
    'Permisif Hiperkapni',
    'Mekanik Güç',
  ],
  tags: [
    { label: 'VT 4–8 (Hedef 6) mL/kg PBW · Pplato ≤ 30 · Sürücü Basınç (ΔP) < 15 cmH₂O', tone: 'indigo' },
    { label: 'PaO₂/FiO₂ < 150 → Erken Prone ≥ 16 sa/gün (PROSEVA) · Uzun Recruitment ✕ (ART)', tone: 'rose' },
    { label: 'Ameliyathane: PEEP Kaybını Önle (ETT Klemp) · YBÜ Ventilatörü + TIVA Düşün', tone: 'amber' },
    { label: 'ESICM 2023 · ATS 2024 · 2024 Global ARDS Tanımı · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ESICM ARDS 2023 · ATS ARDS 2024 · 2024 Global ARDS Tanımı · ARMA · PROSEVA · FACTT · EOLIA · DEXA-ARDS · Stoelting’s 8e',
  summary:
    'Akut Solunum Sıkıntısı Sendromu (ARDS), doğrudan (pnömoni, gastrik aspirasyon, akciğer kontüzyonu, boğulma, inhalasyon) veya dolaylı (sepsis, ağır travma, masif transfüzyon / TRALI, akut pankreatit, kardiyopulmoner baypas) bir tetikleyiciden sonraki ≤ 1 hafta içinde gelişen; kalp yetersizliği veya sıvı yüküyle tam açıklanamayan iki taraflı alveoler infiltratlar, yaygın alveolokapiller geçirgenlik artışı ve ağır sağdan sola şantla karakterize akut inflamatuar akciğer hasarıdır. Gattinoni’nin “bebek akciğer” (baby lung) fizyolojisi gereği gaz değişimi yalnızca açık kalan küçük parankim hacminde gerçekleşir; bu nedenle mortaliteyi kesin azaltan iki temel sütun düşük tidal volüm (6 mL/kg öngörülen vücut ağırlığı [PBW], Pplato ≤ 30 cmH₂O, sürücü basınç ΔP < 15 cmH₂O) ve orta–ağır ARDS’de (PaO₂/FiO₂ < 150) erken prone pozisyondur (≥ 16 saat/gün — PROSEVA). Ameliyathanede acil cerrahiye alınan ARDS hastasında temel ilkeler: PEEP kaybını sıfırlamak (devre değişiminde ETT klempleme, gerekirse YBÜ ventilatörü + TIVA), N₂O kullanmamak, şok yoksa konservatif sıvı dengesi (FACTT), akut kor pulmonale açısından sağ ventrikülü korumak ve refrakter olgularda erken VV-ECMO (EOLIA) planlamaktır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — BEBEK AKCİĞER, PEEP KAYBI VE YASAK MANEVRALAR',
    message:
      '1) GERÇEK VÜCUT AĞIRLIĞINA DEĞİL ÖNGÖRÜLEN VÜCUT AĞIRLIĞINA (PBW — BOY VE CİNSİYET!) GÖRE VT 6 mL/kg AYARLA; Pplato ≤ 30 VE SÜRÜCÜ BASINÇ (ΔP) < 15 cmH₂O KORU! 2) TRANSFER VE DEVRE DEĞİŞİMİNDE PEEP’İ BİR AN BİLE KAYBETME (ANİ ALVEOLER KOLLAPS VE HİPOKSEMİK ARREST!) — KAPALI ASPİRASYON VE KISA EKSPİRATUAR ETT KLEMPLEME KULLAN; AĞIR ARDS’DE AMELİYATHANEYE YBÜ VENTİLATÖRÜ + TIVA İLE GEÇ! 3) UZAMIŞ YÜKSEK BASINÇLI RECRUITMENT MANEVRALARI YAPMA (ART ÇALIŞMASI / ESICM 2023 & ATS 2024 GÜÇLÜ KARŞI ÖNERİ — MORTALİTE VE PNÖMOTORAKS ARTIŞI!). 4) N₂O KESİNLİKLE KULLANMA; YÜKSEK ICP, AĞIR SAĞ VENTRİKÜL YETMEZLİĞİ VEYA HİPERKALEMİDE PERMİSİF HİPERKAPNİ YAPMA! 5) İNFLUENZA (GRİP) PNÖMONİSİ KAYNAKLI ARDS’DE SİSTEMİK KORTİKOSTEROİD VERME (MORTALİTE ARTIŞI)!',
  },
  cockpitHighlights: [
    {
      label: 'Temel Koruma (ARMA · Amato)',
      value: 'VT 6 mL/kg PBW · ΔP < 15',
      detail: 'Pplato ≤ 30 cmH₂O · Gerçek kilo ✕, boy/cinsiyet PBW! HMEF yerine ısıtmalı nemlendirici ölü boşluğu azaltır.',
      tone: 'indigo',
    },
    {
      label: 'Mortaliteyi Düşüren 2. Sütun',
      value: 'PaO₂/FiO₂ < 150 → Prone ≥ 16 sa',
      detail: 'PROSEVA: 28 günlük mortaliteyi %32,8’den %16,0’a düşürdü! Uzamış yüksek basınçlı recruitment ✕ (ART).',
      tone: 'rose',
    },
    {
      label: 'Ameliyathane Altın Kuralı',
      value: 'PEEP Kaybı ✕ · YBÜ Vent + TIVA',
      detail: 'Devre değişiminde ETT klemp + kapalı aspirasyon · N₂O ✕ · Şok dışı konservatif sıvı (FACTT) · Hedef SpO₂ %90–95.',
      tone: 'amber',
    },
    {
      label: 'Kurtarma ve İleri Destek',
      value: 'NMB (≤ 48 sa) · Steroid · VV-ECMO',
      detail: 'ROSE: Rutin NMB ✕ (ağır asenkronide ≤ 48 sa); ATS 2024: Seçilmiş ARDS’de Deksametazon (grip ✕); EOLIA: Erken VV-ECMO.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Gattinoni’nin “Bebek Akciğer” (Baby Lung) Kavramı: ARDS akciğeri homojen olarak sertleşmiş büyük bir akciğer değil, bağımlı (dorsal) bölgelerin tamamen kollabe/sıvı dolu olduğu ve gaz değişiminin yalnızca açık kalan küçük ön (ventral) bölmelerde gerçekleştiği “küçülmüş” bir akciğerdir. Normal erişkin tidal hacmi (8–10 mL/kg) bu küçük fonksiyonel alana verildiğinde aşırı gerilme (strain/stress), volütravma ve biyotravma (sistemik sitokin salınımı → çoklu organ yetmezliği!) oluşturur.',
    '3 Histopatolojik Evre: (1) Eksüdatif Evre (1–7. gün): Alveolokapiller endotel ve tip I epitel hasarı, proteinden zengin ödem, hyalin membranlar, sürfaktan yıkımı ve ağır intrapulmoner şant; (2) Proliferatif Evre (7–21. gün): Tip II pnömosit proliferasyonu, eksüdanın temizlenmesi ve kompliyansta kısmi toparlanma; (3) Fibrotik Evre (> 2–3 hafta): İnterstisyel ve intraalveoler fibrozis, kalıcı yüksek ölü boşluk (VD/VT ↑) ve sekonder pulmoner hipertansiyon.',
    'Sürücü Basınç (ΔP = Pplato − PEEP) ve Mekanik Güç: Amato ve ark. (NEJM 2015), ARDS’de sağkalımı tidal volüm veya PEEP’ten bağımsız olarak en güçlü öngören parametrenin sürücü basınç (ΔP = VT / Solunum Sistemi Kompliyansı) olduğunu göstermiştir — ΔP ≥ 15 cmH₂O mortaliteyi doğrusal artırır. Yüksek solunum hızı ve yüksek akımla artan mekanik güç (> 17 J/dk) ventilatör ilişkili akciğer hasarını (VILI) derinleştirir.',
    'Akut Kor Pulmonale (ACP — Sağ Ventrikül Yetmezliği %20–25): Hipoksik pulmoner vazokonstriksiyon, mikrovasküler tromboz, hiperkapnik asidoz ve aşırı alveolar distansiyon (yüksek ΔP ≥ 18 cmH₂O) pulmoner vasküler direnci sıçratarak sağ ventrikülü dilate eder. “RV-koruyucu ventilasyon” (Pplato < 27–30, ΔP < 15–18, PaCO₂ < 48–50, prone pozisyon!) hemodinamik stabiliteyi korur.',
  ],
  severityClassification: {
    title: 'ARDS Şiddet Sınıflaması — Berlin (2012) ve 2024 Global ARDS Tanımı (Matthay et al., AJRCCM 2024)',
    rows: [
      {
        stage: 'Non-Entübe ARDS (2024 Global Tanım — Yeni Kategori)',
        criteria:
          '≤ 1 haftada akut başlangıç + iki taraflı opasiteler (grafi, BT veya akciğer USG) + HFNC ≥ 30 L/dk veya NIV / CPAP ≥ 5 cmH₂O altında PaO₂/FiO₂ ≤ 300 mmHg (veya SpO₂/FiO₂ ≤ 315, SpO₂ ≤ %97 iken)',
        anestheticImplication:
          'Entübasyon öncesi erken tanı sağlar! HFNC / NIV altında ROX indeksi ve tidal hacim (> 9 mL/kg = P-SILI!) yakından izlenir; kötüleşmede entübasyonu geciktirme, tüm elektif cerrahileri ertele.',
      },
      {
        stage: 'Hafif ARDS (Entübe · PEEP ≥ 5 cmH₂O)',
        criteria: '200 < PaO₂/FiO₂ ≤ 300 mmHg (veya 235 < SpO₂/FiO₂ ≤ 315) · Tarihsel mortalite ~%25–30',
        anestheticImplication:
          'VT 6 mL/kg PBW, Pplato ≤ 30, ΔP < 15 cmH₂O, düşük–orta PEEP (5–10 cmH₂O), konservatif sıvı dengesi ve altta yatan nedenin (sepsis, kaynak kontrolü) hızlı tedavisi.',
      },
      {
        stage: 'Orta Şiddetli ARDS (Entübe · PEEP ≥ 5 cmH₂O)',
        criteria: '100 < PaO₂/FiO₂ ≤ 200 mmHg (veya 148 < SpO₂/FiO₂ ≤ 235) · Tarihsel mortalite ~%32–40',
        anestheticImplication:
          'VT 6 mL/kg PBW + yüksek PEEP stratejisi; PaO₂/FiO₂ < 150 mmHg ise ERKEN PRONE POZİSYON (≥ 16 saat/gün — PROSEVA) ve seçilmiş olguda (grip dışı) sistemik steroid (ATS 2024); acil cerrahide YBÜ ventilatörü + TIVA düşün.',
      },
      {
        stage: 'Ağır ARDS (Entübe · PEEP ≥ 5 cmH₂O)',
        criteria: 'PaO₂/FiO₂ ≤ 100 mmHg (veya SpO₂/FiO₂ ≤ 148) · Tarihsel mortalite ~%45+',
        anestheticImplication:
          'Zorunlu erken prone (≥ 16 sa/gün), ağır asenkroni/hipoksemide kısa süreli NMB (≤ 48 sa), EKO ile RV/ACP takibi, kurtarma amaçlı inhale vazodilatör (köprü) ve dirençli olguda erken VV-ECMO (EOLIA kriterleri)!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Düşük Tidal Volüm (6 mL/kg PBW) + Pplato ≤ 30 + Sürücü Basınç (ΔP) < 15 cmH₂O = Vazgeçilmez Temel',
      content:
        'Tidal hacmi ASLA gerçek vücut ağırlığına göre hesaplama — boy ve cinsiyete göre öngörülen vücut ağırlığını (PBW) kullan (Erkek: 50 + 0,91 × [boy cm − 152,4]; Kadın: 45,5 + 0,91 × [boy cm − 152,4]). Başlangıç 6 mL/kg PBW (gerektiğinde Pplato > 30 veya ΔP ≥ 15 ise 4–5 mL/kg’a in!), solunum hızını oto-PEEP yapmayacak şekilde (≤ 30–35/dk) titre et.',
    },
    {
      number: 2,
      title: 'PEEP’i Akıllı Titre Et — Uzamış Yüksek Basınçlı Recruitment Manevralarından Kesinlikle Kaçın (ART · ESICM 2023)',
      content:
        'Orta–ağır ARDS’de daha yüksek PEEP (ARDSNet PEEP/FiO₂ tablosu veya en düşük ΔP / en iyi kompliyans veren PEEP; sağ ventrikül ve hemodinami izlenerek) atelektotravmayı azaltır. Buna karşılık ART çalışması (JAMA 2017) yüksek basınçlı uzamış recruitment manevralarının (> 40–45 cmH₂O) mortaliteyi ve barotravmayı artırdığını göstermiştir — ESICM 2023 ve ATS 2024 bunlara KARŞI güçlü öneri verir!',
    },
    {
      number: 3,
      title: 'PaO₂/FiO₂ < 150 mmHg İse Bekleme: Erken Prone Pozisyon ≥ 16 Saat/Gün (PROSEVA)',
      content:
        'Orta–ağır ARDS’de (PaO₂/FiO₂ < 150, FiO₂ ≥ 0,60, PEEP ≥ 5) ilk 12–36 saat içinde başlatılan ve günde ≥ 16 saat sürdürülen prone pozisyon 28 günlük mortaliteyi yarı yarıya azaltır (PROSEVA, NEJM 2013). Prone pozisyon yalnızca oksijenasyonu değil, dorsal akciğeri açarak stres dağılımını homojenleştirir ve VILI ile sağ ventrikül yükünü düşürür.',
    },
    {
      number: 4,
      title: 'Ameliyathanede PEEP Kaybını Sıfırla — Ağır ARDS’de YBÜ Ventilatörü + TIVA Kullan',
      content:
        'Standart anestezi makineleri ağır ARDS’nin yüksek PEEP (12–18 cmH₂O) ve yüksek tepe basınç gereksiniminde zorlanabilir; ayrıca taşıma ve devre değişiminde PEEP’in birkaç saniye bile sıfırlanması dakikalarca açılmayan masif alveoler kollaps ve hipoksemik arrest yapar. Ağır ARDS’de ameliyathaneye YBÜ ventilatörü + TIVA (Propofol / Remifentanil / Ketamin) ile geç; devre değişimi zorunluysa ekspirasyon sonunda ETT’yi 5–10 sn klemple!',
    },
    {
      number: 5,
      title: 'Şok Çözüldüğünde Konservatif Sıvı Yönetimi (FACTT) ve Konservatif Oksijen Hedefi (SpO₂ %90–95)',
      content:
        'FACTT çalışması (NEJM 2006), şok ve vazopressör gereksinimi olmayan ARDS hastasında konservatif/negatif sıvı stratejisinin ventilatörsüz günleri anlamlı artırdığını göstermiştir. Oksijenasyon hedefi PaO₂ 60–80 mmHg / SpO₂ %90–95’tir (LOCO₂ çalışması: < %88–90 aşırı düşük hedef mezenter iskemi/mortaliteyi artırırken, > %96–98 hiperoksi absorpsiyon atelektazisi ve oksidatif toksisite yapar!).',
    },
    {
      number: 6,
      title: 'Permisif Hiperkapniyi Güvenli Sınırda Tut — Beyin ve Sağ Ventrikül Kontrendikasyonlarını Bil',
      content:
        'Akciğer koruyucu düşük VT sırasında gelişen hafif–orta hiperkapni (PaCO₂ 45–65 mmHg), pH ≥ 7,20–7,25 korunduğu sürece tolere edilir (devre ölü boşluğunu azaltmak için HMEF yerine ısıtmalı nemlendirici kullan ve uzatma hortumlarını çıkar!). Ancak artmış ICP (TBH / SAK), akut sağ ventrikül yetmezliği (ACP) veya ağır hiperkalemide permisif hiperkapniden kaçınılmalıdır.',
    },
    {
      number: 7,
      title: 'NMB (ROSE), Steroid (DEXA-ARDS / ATS 2024) ve Erken VV-ECMO (EOLIA) Kararlarını Güncel Kanıtla Ver',
      content:
        'Nöromusküler blokerler (Sisatrakuryum vb.) artık rutin verilmez (ROSE, NEJM 2019); yalnızca ağır ARDS’de dirençli ventilatör asenkronisi veya prone altında refrakter hipoksemide ≤ 48 saat kullanılır. ATS 2024 orta–ağır ARDS’de (influenza HARİÇ!) Deksametazon / Metilprednizolon için koşullu öneri verir. Optimal ventilasyon + prone’a yanıtsız ağır ARDS’de (P/F < 50 > 3 sa veya < 80 > 6 sa) VV-ECMO değerlendirmesini geciktirme (EOLIA)!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Oksijenasyon (SpO₂ / PaO₂)',
      direction: 'stable',
      target: 'SpO₂ %90–95 · PaO₂ 60–80 mmHg (Ne < %88 hipoksi, ne > %96 hiperoksi!)',
      rationale:
        'LOCO₂ çalışması çok düşük hedeflerde (< %88–90) iskemi ve mortalite artışı göstermiştir; aşırı hiperoksi (FiO₂ > 0,60 uzun süre) ise absorpsiyon atelektazisi ve oksidatif hasar yapar.',
    },
    {
      parameter: 'Tidal Volüm, Plato ve Sürücü Basınç',
      direction: 'down',
      target: 'VT 4–8 (hedef 6) mL/kg PBW · Pplato ≤ 30 cmH₂O · ΔP < 15 cmH₂O',
      rationale:
        'Bebek akciğerde VILI ve sağ ventrikül ard yük artışını önleyen en güçlü sağkalım belirteçleridir.',
    },
    {
      parameter: 'Arteriyel pH ve Permisif Hiperkapni',
      direction: 'stable',
      target: 'pH ≥ 7,20–7,25 (yüksek ICP veya akut kor pulmonale varsa normokapni!)',
      rationale:
        'Ağır asidemi miyokard depresyonu, katekolamin direnci ve pulmoner vazokonstriksiyonu tetikler.',
    },
    {
      parameter: 'Sağ Ventrikül (RV) ve Sistemik Perfüzyon',
      direction: 'up',
      target: 'OAB ≥ 65 mmHg (Noradrenalin 1. basamak) · EKO’da D-şekilli LV / ACP taraması',
      rationale:
        'Yüksek PEEP, hiperkapni ve hipoksi akut kor pulmonale (%20–25) yapar; RV yetmezliğinde aşırı sıvı yükü yerine vazopressör + RV-koruyucu ventilasyon esastır.',
    },
    {
      parameter: 'Sıvı Dengesi (FACTT Stratejisi)',
      direction: 'down',
      target: 'Şok çözüldükten sonra sıfır / hafif negatif sıvı dengesi',
      rationale:
        'Ekstravasküler akciğer suyunu azaltarak gaz değişimini iyileştirir ve mekanik ventilasyon süresini kısaltır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O)',
        detail:
          'FiO₂’yi kısıtlar, pulmoner vasküler direnci artırır ve yüksek basınçlı ARDS akciğerinde gizli bül / pnömotoraksı hızla genişleterek tansiyon pnömotoraks tetikler.',
        alternative: 'O₂ / hava karışımı ile TIVA (Propofol / Remifentanil / Ketamin) veya Sevofluran.',
      },
      {
        agent: 'Uzamış Yüksek Basınçlı Recruitment Manevraları (≥ 40–45 cmH₂O — ART Trial)',
        detail:
          'ART çalışmasında (JAMA 2017) basamaklı yüksek basınçlı recruitment manevraları 28 günlük mortaliteyi (%55,3 vs %49,3), pnömotoraksı ve refrakter hipotansiyonu artırmıştır; ESICM 2023 ve ATS 2024 güçlü biçimde önermez.',
        alternative: 'Sürücü basınç (ΔP) ve hemodinami izlenerek dengeli PEEP titrasyonu + erken prone pozisyon.',
      },
      {
        agent: 'İnfluenza (Grip) Pnömonisi Kaynaklı ARDS’de Sistemik Kortikosteroidler',
        detail:
          'Gözlemsel seriler ve meta-analizler influenza ARDS’de sistemik steroidlerin viral klirensi bozduğunu, sekonder bakteriyel/invaziv aspergilloz (IAPA) enfeksiyonlarını ve mortaliteyi artırdığını göstermektedir.',
        alternative: 'Erken antiviral (Oseltamivir), akciğer koruyucu ventilasyon, prone ve gerekirse VV-ECMO.',
      },
      {
        agent: 'Şok Dışında Aşırı Liberal Kristaloid Yüklemesi ve Gereksiz Kan Transfüzyonu',
        detail:
          'Hasarlı alveolokapiller membrandan hızla interstisyuma geçerek ödemi ve şantı derinleştirir; gereksiz kan ürünleri ek TRALI/TACO hasarı yaratır (transfüzyon eşiği çoğu hastada Hb < 7 g/dL!).',
        alternative: 'FACTT konservatif sıvı dengesi + gerekirse erken Noradrenalin.',
      },
      {
        agent: 'Uzamış YBÜ Yatışı (> 48–72 sa İmmobilizasyon) Olan ARDS Hastasında Süksinilkolin',
        detail:
          'Kas denervasyon/immobilizasyon kaynaklı ekstrajunksyonel AChR artışı nedeniyle saniyeler içinde ölümcül hiperkalemik kardiyak arrest yapar.',
        alternative: 'Roküronyum (veya renal/hepatik yetmezlikte Sisatrakuryum).',
      },
    ],
    caution: [
      {
        agent: 'Sürekli Nöromusküler Bloker İnfüzyonu (Sisatrakuryum / Roküronyum — ROSE Çalışması)',
        detail:
          'Rutin kullanım artık önerilmez (YBÜ kazanılmış güçsüzlük ve derin sedasyon riski). Yalnızca ağır ARDS’de (P/F < 150) derin ventilatör asenkronisi, yüksek ΔP veya prone altında dirençli hipoksemide ≤ 48 saat süreyle ve TOF takibiyle kullanılır.',
      },
      {
        agent: 'İnhale Pulmoner Vazodilatörler (iNO · İnhale Epoprostenol)',
        detail:
          'PaO₂/FiO₂ oranını geçici artırır ancak mortaliteyi azaltmaz (ESICM 2023 rutin önermez; iNO böbrek hasarı riskini hafif artırabilir). Yalnızca refrakter hipoksemide veya akut kor pulmonale krizinde ECMO’ya geçici köprü olarak kullanılır.',
      },
      {
        agent: 'HMEF (Isı ve Nem Değiştirici Filtre) — Hiperkapnik / Ağır ARDS’de',
        detail:
          'Standart HMEF filtreleri 50–90 mL ekstra alet ölü boşluğu ekler; 6 mL/kg PBW gibi düşük tidal hacimlerde (~350–420 mL) bu ölü boşluk PaCO₂’yi belirgin yükseltir ve sekresyonla tıkanabilir → aktif ısıtmalı nemlendirici tercih et!',
      },
      {
        agent: 'Volatil Anestezikler — Yüksek Şant ve YBÜ Ventilatörü Kullanımında',
        detail:
          'Ağır şantta volatil alımı öngörülemezleşir, yüksek konsantrasyonlarda hipoksik pulmoner vazokonstriksiyonu (HPV) köreltebilir ve YBÜ ventilatörüyle kullanılamaz (ağır ARDS’de TIVA üstündür!).',
      },
    ],
    preferred: [
      {
        agent: 'TIVA (Propofol veya Ketamin + Remifentanil / Fentanil + Deksmedetomidin)',
        detail:
          'HPV’yi korur, ağır şantta sabit anestezi derinliği sağlar ve hastanın ameliyathaneye kendi YBÜ ventilatörüyle (PEEP kaybı olmadan!) alınmasına olanak tanır.',
      },
      {
        agent: 'Sisatrakuryum (Ağır ARDS Kurtarma NMB Gerektiğinde — ≤ 48 saat)',
        detail:
          'Hofmann eliminasyonuyla böbrek ve karaciğer yetmezliğinden bağımsızdır; çoklu organ yetmezlikli ARDS hastasında birikim yapmaz.',
      },
      {
        agent: 'Deksametazon (DEXA-ARDS: 20 mg IV/gün × 5 gün → 10 mg IV/gün × 5 gün) veya Metilprednizolon (1 mg/kg/gün)',
        detail:
          'ATS 2024 koşullu önerisi: Orta–ağır (influenza dışı!) erken ARDS’de özellikle hiperinflamatuar / ağır pnömoni / COVID-19 fenotiplerinde ventilatör süresini ve mortaliteyi azaltabilir.',
      },
      {
        agent: 'Noradrenalin (1. Basamak Vazopressör) ve Gerekirse Vazopressin (RV Koruma)',
        detail:
          'Yüksek PEEP ve sepsis kaynaklı hipotansiyonda aşırı sıvı yüklemeden OAB ≥ 65 mmHg ve sağ koroner perfüzyon basıncını korur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif ARDS (Hafif, Orta veya Ağır — Non-Entübe veya Entübe)',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF CERRAHİLERİ KESİNLİKLE ERTELE',
      detail:
        'Yalnızca ARDS’nin primer kaynağını kontrol eden (nekrotizan fasiit, bağırsak perforasyonu, apse drenajı, hasar kontrol travma) veya doğrudan yaşam kurtarıcı acil cerrahiler YBÜ destekli koşullarda yapılır.',
    },
    {
      condition: 'Geçirilmiş Orta–Ağır ARDS Sonrası Elektif Cerrahi (İlk 3–6 Ay)',
      decision: 'individualize',
      decisionLabel: 'GÖĞÜS DEĞERLENDİRMESİ · SFT / DLCO, EKO VE FONKSİYONEL KAPASİTE KONTROLÜ',
      detail:
        'Ağır ARDS sonrası fibrotik faz, azalmış DLCO, rezidüel pulmoner hipertansiyon, post-trakeostomi trakeal stenoz ve YBÜ kazanılmış kas güçsüzlüğü aylarca sürebilir; preoperatif SFT/DLCO ve EKO değerlendirmesi önerilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'ARDS Etiyolojisi ve Fazını Belirle: Direkt (pnömoni, aspirasyon, kontüzyon) vs indirekt (sepsis, pankreatit, TRALI) neden, başlangıç günü (erken eksüdatif vs geç fibrotik), mevcut ventilatör ayarları (VT, PEEP, FiO₂, Pplato, ΔP, solunum hızı), prone veya NMB yanıtı ve toplam sıvı dengesi.',
        'Taşıma ve Ameliyathane Fizibilitesi: Hastanın FiO₂ > %60–70 veya PEEP > 12–14 cmH₂O gereksinimi varsa ameliyathane transferi yüksek risklidir — mümkünse yatak başı YBÜ girişimi (örn. yatak başı trakeostomi, perkütan drenaj) tercih edilir!',
      ],
      diagnosticsAndLabs: [
        'Güncel AKG (PaO₂/FiO₂, PaCO₂, pH, laktat), son akciğer grafisi / BT (pnömotoraks, ETT ucu konumu, plevral efüzyon), elektrolitler (K⁺ — hiperkalemi!), hemoglobin/koagülasyon, böbrek/karaciğer fonksiyonları.',
        'Yatak Başı Odaklı EKO: Akut kor pulmonale (RV dilatasyonu, paradoksal septum hareketi / D-şekilli LV, TAPSE ↓) ve sol ventrikül fonksiyonu (kardiyojenik bileşen dışlanması!) kontrol edilir.',
      ],
      optimizationAndConsults: [
        'Boy ölçümüyle kesin PBW ve 6 mL/kg PBW tidal volüm hesabı yapılır. YBÜ ekibiyle ameliyathanede YBÜ ventilatörü kullanımı, taşıma monitörü, aktif vazopressör pompaları ve gerekirse ECMO yedek planı koordine edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih: TIVA (Propofol veya düşük doz Ketamin + Remifentanil / Fentanil) + gerekirse NMB — HPV’yi korur, ağır şantta güvenilirdir ve YBÜ ventilatörüyle doğrudan uyumludur.',
        'Anestezi Makinesi Kullanılacaksa: Yalnızca yüksek basınç ve yüksek PEEP’i kararlı verebilen modern pistonlu/türbinli anestezi cihazı seçilir; N₂O kesinlikle kapalı tutulur.',
      ],
      monitoringAndAccess: [
        'İnvaziv arteriyel kateter (seri AKG ve anlık OAB takibi zorunlu!), santral venöz kateter (vazopressör + ScvO₂), sürekli kapnografi (EtCO₂–PaCO₂ farkı ARDS’de yüksek ölü boşluk nedeniyle 10–25 mmHg açılabilir — mutlaka AKG ile kalibre et!), anlık Pplato ve sürücü basınç (ΔP) takibi, idrar sondası, sıcaklık probu ve mümkünse TEE / POCUS.',
      ],
      airwayManagement: [
        'Sıfır PEEP Kaybı Protokolü: Devre değişimlerinde (YBÜ ventilatörü ↔ transport ↔ ameliyathane) öncelikle FiO₂ %100 yap, hastayı derin sedatize/kürarize et, ekspirasyon sonunda ETT’yi 5–10 sn nazikçe klemple (dişsiz klemp / silikon uç), devreyi bağlayıp PEEP’i açtıktan sonra klempi çöz! Yalnızca kapalı hat aspirasyon sistemi kullan.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: VT 6 mL/kg PBW (4–8 arası), Pplato ≤ 30 cmH₂O, ΔP < 15 cmH₂O, YBÜ’deki mevcut PEEP düzeyini koru, hedef SpO₂ %90–95 (PaO₂ 60–80 mmHg), pH ≥ 7,20–7,25. Laparoskopi pnömoperitonyumu ARDS’de kompliyansı ve şantı ağırlaştırır — mümkünse açık cerrahi veya en düşük intraabdominal basınç (≤ 8–10 mmHg) tercih edilir!',
        'Sıvı ve Hemodinami: Konservatif sıvı stratejisi (FACTT), kan ürünü için kısıtlayıcı eşik (Hb < 7 g/dL), OAB ≥ 65 mmHg için erken Noradrenalin.',
      ],
      emergenceAndExtubation: [
        'Aktif ARDS hastası ameliyathanede ASLA ekstübe edilmez — derin sedasyon altında, kesintisiz PEEP ve invaziv monitörizasyonla (kapalı devre + ETT klemp protokolüyle) doğrudan YBÜ’ye geri transfer edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Doğrudan 3. basamak YBÜ’ye nakil; transfer sonrası ilk 15–30 dk içinde AKG (PaO₂/FiO₂, PaCO₂, pH), Pplato / ΔP kontrolü ve gerekirse akciğer grafisi / POCUS ile barotravma dışlanır.',
      ],
      analgesiaStrategy: [
        'Ventilatör uyumunu koruyan, aşırı birikim yapmayan analgosedasyon (Fentanil / Remifentanil + Deksmedetomidin / Propofol; uygun cerrahide rejyonal kateter/blok) ve günlük spontan uyanma/solunum denemeleri (SAT / SBT — yalnızca ARDS gerileyip FiO₂ ≤ 0,40 ve PEEP ≤ 8 olduğunda!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'VAP (ventilatör ilişkili pnömoni) önleme demeti (baş 30–45° yukarıda, ağız bakımı, kapalı aspirasyon), VTE ve stres ülser profilaksisi, erken enteral beslenme, günlük konservatif sıvı hedefi ve iyileşme fazında erken YBÜ mobilizasyonu (YBÜ kazanılmış kas güçsüzlüğünü önlemek için) uygulanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ards-landmark-trials-summary',
      title: 'ARDS’yi Şekillendiren 7 Dönüm Noktası Çalışma (Sınav ve Yatak Başı Özeti)',
      badge: 'NEJM · JAMA · Lancet',
      tone: 'indigo',
      items: [
        '1. ARMA / ARDSNet (NEJM 2000): 6 mL/kg PBW + Pplato ≤ 30 cmH₂O, 12 mL/kg’a göre mortaliteyi %39,8’den %31,0’a düşürdü (mutlak %8,8 azalma — ARDS yönetiminin temel taşı).',
        '2. FACTT (NEJM 2006): Şok dışı konservatif sıvı yönetimi, liberal sıvıya göre ventilatörsüz günleri ve oksijenasyonu anlamlı artırdı (böbrek yetmezliğini artırmadan).',
        '3. PROSEVA (NEJM 2013): PaO₂/FiO₂ < 150 ARDS’de erken günde ≥ 16 saat prone pozisyon 28 günlük mortaliteyi %32,8’den %16,0’a yarı yarıya indirdi!',
        '4. Amato et al. (NEJM 2015 — Sürücü Basınç): 3.562 hastada ΔP (Pplato − PEEP) sağkalımı en güçlü öngören tek mekanik değişkendir — hedef ΔP < 15 cmH₂O.',
        '5. ART Trial (JAMA 2017): Uzamış yüksek basınçlı recruitment manevrası + agresif PEEP, mortaliteyi (%55,3 vs %49,3) ve pnömotoraksı artırdı → rutin recruitment yasaklandı!',
        '6. ROSE (NEJM 2019) & DEXA-ARDS (Lancet RM 2020): ROSE’da rutin erken 48 saat Sisatrakuryum, hafif sedasyona üstün bulunmadı (yalnızca seçilmiş ağır asenkronide kullan!). DEXA-ARDS’de erken Deksametazon (20 → 10 mg) orta–ağır ARDS’de mortaliteyi ve ventilatör süresini azalttı (ATS 2024 koşullu öneri; influenza hariç!).',
        '7. EOLIA (NEJM 2018): Çok ağır ARDS’de erken VV-ECMO 60 günlük mortalitede %11 mutlak azalma eğilimi (%35 vs %46; kontrol kolunun %28’i kurtarma ECMO’ya geçtiği için bayesian/meta-analizlerde net fayda → ESICM 2023 & ATS 2024 güçlü/koşullu öneri).',
      ],
    },
    {
      id: 'ards-vv-ecmo-eolia-criteria',
      title: 'Refrakter Ağır ARDS’de VV-ECMO Endikasyonları (EOLIA · ELSO · ESICM 2023)',
      badge: 'EOLIA · VV-ECMO',
      tone: 'rose',
      items: [
        '3 Temel EOLIA Kriteri (Optimal VT 6 mL/kg, PEEP ve Prone Pozisyona Rağmen): (1) PaO₂/FiO₂ < 50 mmHg ve > 3 saat sürmesi; (2) PaO₂/FiO₂ < 80 mmHg ve > 6 saat sürmesi; (3) Solunum hızı 35/dk’ya çıkarılmasına rağmen arteriyel pH < 7,25 + PaCO₂ > 60 mmHg’nin > 6 saat sürmesi (Pplato ≤ 32 cmH₂O sınırında).',
        'Zamanlama ve Kontrendikasyon: Mekanik ventilasyonun > 7–10 gününü aşmadan erken sevk kritik önemdedir (uzamış yüksek basınçlı ventilasyon sonrası fibrozis geri dönüşümsüzleşir). Mutlak/göreceli kontrendikasyonlar: geri dönüşümsüz ağır beyin hasarı, kontrolsüz majör kanama (antikoagülasyonsuz kısa süre mümkün olsa da), son dönem malignite.',
        'VV-ECMO Altında “Ultra-Koruyucu Dinlenme Ventilasyonu”: Akciğeri tamamen dinlendirmek için VT 2–4 mL/kg PBW, Pplato ≤ 25 cmH₂O, ΔP < 10–12 cmH₂O, PEEP 8–10 cmH₂O ve solunum hızı 4–10/dk (FiO₂ 0,30–0,50) hedeflenir.',
      ],
    },
    {
      id: 'ards-operating-room-transfer-checklist',
      title: 'Ameliyathanede ARDS Hastası: Pratik Devre Değişimi ve Ölü Boşluk Kontrolü',
      badge: 'Ameliyathane İncisi',
      tone: 'amber',
      items: [
        '1. Neden YBÜ Ventilatörü + TIVA?: Klasik anestezi devreleri 12–18 cmH₂O PEEP’te kaçak veya tetikleme sorunu yaşayabilir, ayrıca transferde 2 kez devre sökülmesi gerekir. Ağır ARDS hastasını doğrudan kendi YBÜ ventilatörüyle ameliyathaneye almak ve TIVA ile uyutmak PEEP kaybını ve hipoksemik çöküşü tamamen önler!',
        '2. Zorunlu Devre Değişiminde ETT Klempleme Tekniği: FiO₂ %100 → derin sedasyon + NMB (öksürük/negatif basınç olmaması için!) → ekspirasyon sonunda ETT’yi yumuşak klemp ile kapat → yeni devreyi tak ve ventilatörü PEEP’te başlat → klempi hemen aç (toplam < 10 sn).',
        '3. Gizli Ölü Boşluğu Yok Et: Permisif hiperkapnide pH < 7,20’ye yaklaşıyorsa önce HMEF filtresini çıkar (aktif ısıtmalı nemlendiriciye geç) ve gereksiz esnek uzatma (kateter mount) hortumunu kaldır — tek başına 70–100 mL ölü boşluk kazandırarak PaCO₂’yi 8–15 mmHg düşürür!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / YBÜ ARDS Refrakter Hipoksemi, Ani Desatürasyon ve Akut Kor Pulmonale Kriz Protokolü',
    subtitle: 'SpO₂ < %85–88 veya Ani Tepe Basıncı Artışı / Şokta İlk 60 Saniye',
    triggers: [
      'Devre ayrılması / açık aspirasyon sonrası ani PEEP kaybı (masif derecruitment)',
      'Yüksek hava yolu basıncı altında tansiyon pnömotoraks (barotravma) veya ETT tıkanıklığı / kayması',
      'Hiperkapni + yüksek PEEP + hipoksi birleşimiyle akut sağ ventrikül yetmezliği (akut kor pulmonale)',
    ],
    recognition: [
      'Ani SpO₂ düşüşü (< %85–88), yükselen tepe ve plato basınçları (> 35–40 cmH₂O), azalan tidal hacim',
      'Eşlik eden ani hipotansiyon, taşikardi ve jugüler venöz dolgunluk (tansiyon pnömotoraks veya akut kor pulmonale!)',
      'Akciğer USG’de tek taraflı akciğer kayma (lung sliding) kaybı (pnömotoraks) veya EKO’da dilate sağ ventrikül + D-şekilli LV',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR · FiO₂ %100 VE DOPES KONTROLÜ (ANINDA PNÖMOTORAKSI DIŞLA!): Devre bağlantısını, ETT pozisyonunu ve açıklığını (kapalı hat aspirasyonla!) kontrol et; N₂O kapalı olduğundan emin ol. Akciğerleri dinle ve yatak başı USG ile tansiyon pnömotoraksı anında dışla — varsa acil iğne dekompresyonu ve tüp torakostomi uygula!',
      '2. PEEP VE VENTİLATÖR SENKRONİZASYONUNU SAĞLA: Devre ayrılması olduysa mevcut PEEP’e hemen geri dön (uzamış > 40 cmH₂O yüksek basınçlı recruitment YAPMA!). Hasta ventilatörle savaşıyorsa (asenkroni / öksürük) anestezi/sedasyonu derinleştir ve kısa etkili NMB (Roküronyum veya Sisatrakuryum) bolusu uygula.',
      '3. SAĞ VENTRİKÜLÜ VE HEMODİNAMİYİ KURTAR: Hipotansiyon varsa aşırı sıvı yükleme — Noradrenalin (ve gerekirse Vazopressin) ile OAB ≥ 65 mmHg sağla; EKO ile akut kor pulmonale bak (varsa PEEP/ΔP’yi RV’yi ezmeden optimize et ve ağır asidemiyi düzelt!).',
      '4. KURTARMA TEDAVİLERİ (KÖPRÜ): Cerrahi uygunsa en kısa sürede sonlandır; dirençli hipoksemi veya RV krizinde geçici köprü olarak inhale Epoprostenol / iNO değerlendir; YBÜ’de hemen erken prone pozisyona (≥ 16 sa/gün) geç.',
      '5. ERKEN VV-ECMO DEĞERLENDİRMESİ (EOLIA): Optimal VT 6 mL/kg + PEEP + prone pozisyona rağmen PaO₂/FiO₂ < 50 (> 3 sa), < 80 (> 6 sa) veya pH < 7,25 + PaCO₂ > 60 (> 6 sa) sürüyorsa gecikmeden VV-ECMO ekibini aktive et!',
    ],
    portalEmergencyHref: '#arac=mechanical-ventilation&sub=imv',
    portalEmergencyLabel: 'İnvaziv Mekanik Ventilasyon ve ARDS Modülünü Aç',
  },
  quickChecklist: [
    'Hastanın boyu ölçülerek kesin öngörülen vücut ağırlığı (PBW) ve 6 mL/kg PBW tidal hacmi hesaplandı',
    'Akciğer koruyucu hedefler doğrulandı: VT 4–8 (hedef 6) mL/kg PBW, Pplato ≤ 30 cmH₂O, sürücü basınç (ΔP) < 15 cmH₂O, SpO₂ %90–95',
    'Ameliyathane ve transfer için PEEP kaybını önleme planı (YBÜ ventilatörü + TIVA veya ETT klemp + kapalı aspirasyon) ve N₂O yasağı hazır',
    'Uzamış yüksek basınçlı recruitment manevrasından kaçınıldı; PaO₂/FiO₂ < 150 ise erken prone pozisyon (≥ 16 sa/gün) planlandı',
    'Şok çözüldüğünde konservatif sıvı dengesi (FACTT) ve EKO ile sağ ventrikül / akut kor pulmonale taraması yapıldı',
    'İnfluenza dışlanarak ATS 2024 steroid endikasyonu ve refrakter ağır ARDS’de EOLIA VV-ECMO kriterleri değerlendirildi',
  ],
  contextualLinks: [
    {
      label: 'İnvaziv Mekanik Ventilasyon ve ARDS Yönetimi (Modül 04)',
      href: '#arac=mechanical-ventilation&sub=imv',
      badge: 'Solunum',
    },
    {
      label: 'PBW ve ARDS Düşük Tidal Volüm (4–6 mL/kg) Hesaplayıcı',
      href: '#arac=calculator',
      badge: 'Hesaplayıcı',
    },
    {
      label: 'Akut Solunum Yetmezliği (Tip I–IV · PREOXI · ROX)',
      href: '#arac=comorbidities&sub=acute-respiratory-failure',
      badge: 'Komorbidite',
    },
    {
      label: 'Akciğer Ödemi — 6 Klinik Alt Tip (Kardiyojenik Ayrımı)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Komorbidite',
    },
    {
      label: 'Pulmoner Hipertansiyon & Sağ Ventrikül Koruma (ACP Bağlamı)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'Deksametazon Protokolü (DEXA-ARDS)',
      href: '#tedavi=dexamethasone',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Şok ve RV Perfüzyonu)',
      href: '#tedavi=norepinephrine',
      badge: 'Vazoaktif',
    },
    {
      label: 'Yatak Başı AKG Analizi (P/F Oranı ve Permisif Hiperkapni)',
      href: '#arac=abg',
      badge: 'Araç',
    },
  ],
  references: [
    {
      citation:
        'Grasselli G, Calfee CS, Camporota L, et al. ESICM guidelines on acute respiratory distress syndrome: definition, phenotyping and respiratory support strategies. Intensive Care Med. 2023;49(7):727-759.',
      type: 'guideline',
      note: 'ESICM 2023 ARDS kılavuzu: düşük VT, erken prone pozisyon, uzamış yüksek basınçlı recruitment manevralarına karşı güçlü öneri, NMB ve VV-ECMO kanıtları.',
    },
    {
      citation:
        'Qadir N, Sahetya S, Munshi L, et al. An Update on Management of Adult Patients with Acute Respiratory Distress Syndrome: An Official American Thoracic Society Clinical Practice Guideline. Am J Respir Crit Care Med. 2024;209(1):24-36.',
      type: 'guideline',
      note: 'ATS 2024 güncellemesi: orta–ağır ARDS’de kortikosteroidler (koşullu öneri), VV-ECMO, seçilmiş erken NMB, yüksek PEEP stratejisi ve uzamış recruitment aleyhine güçlü öneri.',
    },
    {
      citation:
        'Matthay MA, Arabi Y, Arroliga AC, et al. A New Global Definition of Acute Respiratory Distress Syndrome. Am J Respir Crit Care Med. 2024;209(1):37-47.',
      type: 'guideline',
      note: '2024 Global ARDS Tanımı: non-entübe ARDS (HFNC ≥ 30 L/dk veya NIV), SpO₂/FiO₂ ≤ 315 ve akciğer USG’nin tanısal görüntülemeye dahil edilmesi.',
    },
    {
      citation:
        'ARDS Network (ARMA). Ventilation with lower tidal volumes as compared with traditional tidal volumes for acute lung injury and ARDS. N Engl J Med. 2000;342(18):1301-1308 & Amato MBP, Meade MO, Slutsky AS, et al. Driving pressure and survival in ARDS. N Engl J Med. 2015;372(8):747-755.',
      type: 'trial',
      note: '6 mL/kg PBW ile %8,8 mutlak mortalite düşüşü ve sürücü basıncın (ΔP < 15 cmH₂O) sağkalımın en güçlü mekanik belirteci olduğunu gösteren temel çalışmalar.',
    },
    {
      citation:
        'Guérin C, Reignier J, Richard JC, et al. Prone Positioning in Severe Acute Respiratory Distress Syndrome (PROSEVA). N Engl J Med. 2013;368(23):2159-2168 & Combes A, Hajage D, Capellier G, et al. Extracorporeal Membrane Oxygenation for Severe ARDS (EOLIA). N Engl J Med. 2018;378(21):1965-1975.',
      type: 'trial',
      note: 'PaO₂/FiO₂ < 150’de erken ≥ 16 sa/gün prone pozisyonla mortalitenin yarıya inmesi ve çok ağır ARDS’de erken VV-ECMO kriterleri.',
    },
    {
      citation:
        'Wiedemann HP, Wheeler AP, Bernard GR, et al. Comparison of Two Fluid-Management Strategies in Acute Lung Injury (FACTT). N Engl J Med. 2006;354(24):2564-2575 & Writing Group for the Alveolar Recruitment for ARDS Trial (ART). JAMA. 2017;318(14):1335-1345 & PETAL Network (ROSE). N Engl J Med. 2019;380(21):1997-2008 & Villar J, et al. (DEXA-ARDS). Lancet Respir Med. 2020;8(3):267-276.',
      type: 'trial',
      note: 'Konservatif sıvı (FACTT), uzamış recruitment zararı (ART), rutin NMB’nin yararsızlığı (ROSE) ve erken Deksametazon (DEXA-ARDS) dönüm noktası RKÇ’leri.',
    },
  ],
};
