import { ComorbidityDefinition } from '../../types/comorbidities';

export const acuteRespiratoryFailure: ComorbidityDefinition = {
  id: 'acute-respiratory-failure',
  name: 'Akut Solunum Yetmezliği (Tip I Hipoksemik · Tip II Hiperkapnik · Tip III Perioperatif · Tip IV Şok)',
  englishName:
    'Acute Respiratory Failure (ARF) — Type I Hypoxemic, Type II Hypercapnic, Type III Perioperative (Atelectasis) & Type IV Shock / Hypoperfusion',
  shortCode: 'Akut Solunum Yetm.',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['kardiyovaskuler'],
  aliases: [
    'Akut Solunum Yetmezliği',
    'Acute Respiratory Failure',
    'ARF',
    'ASY',
    'Tip 1 Solunum Yetmezliği',
    'Tip 2 Solunum Yetmezliği',
    'Tip 3 Solunum Yetmezliği',
    'Tip 4 Solunum Yetmezliği',
    'Hipoksemik Solunum Yetmezliği',
    'Hiperkapnik Solunum Yetmezliği',
    'Perioperatif Solunum Yetmezliği',
    'Postoperatif Solunum Yetmezliği',
    'Fizyolojik Zor Hava Yolu',
    'ROX İndeksi',
    'P-SILI',
    'PREOXI',
    'INTUBE',
    'A-a Gradiyenti',
    'Sağdan Sola Şant',
    'BLUE Protokolü',
  ],
  tags: [
    { label: '4 Klinik Tip: Hipoksemik (I) · Hiperkapnik (II) · Perioperatif (III) · Şok (IV)', tone: 'indigo' },
    { label: 'Fizyolojik Zor Hava Yolu (INTUBE): PREOXI NIV Preoksijenasyon + Vazopressör Hazır', tone: 'rose' },
    { label: 'KOAH / CPE → NIV · De Novo Hipoksemi → HFNC (ROX İndeksi) · Entübasyonu Geciktirme', tone: 'amber' },
    { label: 'ERS/ATS NIV · ERS HFNC 2022 · PREOXI (NEJM 2024) · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ERS/ATS NIV · ERS HFNC 2022 · ESA/ESICM Post-Op NIV 2020 · PREOXI (NEJM 2024) · INTUBE (JAMA 2021) · Stoelting’s 8. Baskı',
  summary:
    'Akut solunum yetmezliği (ASY), solunum sisteminin arteriyel oksijenasyonu (PaO₂ < 60 mmHg veya SpO₂ < %90) ve/veya karbondioksit eliminasyonunu (PaCO₂ > 45–50 mmHg ve pH < 7,35) akut olarak sürdürememesiyle gelişen yaşamı tehdit eden klinik sendromdur. Anestezi ve yoğun bakım pratiğinde dört fizyolojik tipte ele alınır: Tip I (hipoksemik — V/Q uyumsuzluğu veya şant), Tip II (hiperkapnik / ventilatuar pompa yetmezliği — santral baskılanma, rezidüel nöromusküler blok, KOAH/astım), Tip III (perioperatif — genel anestezi sonrası FRC düşüşü ve atelektazi) ve Tip IV (şok — solunum kaslarının kardiyak debinin %30–40’ını tüketmesi). Yönetimin temel ilkeleri: (1) altta yatan tipi ve A–a gradiyentini hızla ayırt etmek, (2) doğru noninvaziv desteği seçmek (KOAH/akciğer ödeminde NIV, de novo hipoksemide HFNC + ROX indeksi, Tip III postoperatif hipoksemide erken CPAP/NIV), (3) hasta kaynaklı akciğer hasarı (P-SILI) gelişmeden entübasyonu geciktirmemek ve (4) entübasyon sırasında fizyolojik zor hava yolu (PREOXI NIV preoksijenasyon, vazopressör hazırlığı, video laringoskopi) kurallarını uygulamaktır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — FİZYOLOJİK ZOR HAVA YOLU VE GECİKMİŞ ENTÜBASYON',
    message:
      '1) AKUT SOLUNUM YETMEZLİĞİNDE ENTÜBASYON ANATOMİK OLARAK KOLAY GÖRÜNSE DE FİZYOLOJİK OLARAK YÜKSEK RİSKLİDİR (INTUBE: %42 HEMODİNAMİK ÇÖKÜŞ, %3,1 ARREST) — PREOKSİJENASYONDA NIV (PREOXI), İNDÜKSİYON ÖNCESİ VAZOPRESSÖR (NORADRENALİN) VE HEMODİNAMİK KORUYUCU AJAN (ETOMİDAT / KETAMİN) HAZIR OLMADAN İNDÜKSİYONA BAŞLAMA! 2) NIV VEYA HFNC ALTINDA SOLUNUM İŞİ ARTAN, BİLİNCİ BOZULAN VEYA ROX İNDEKSİ DÜŞÜK HASTADA ENTÜBASYONU GECİKTİRMEK P-SILI VE MORTALİTEYİ ARTIRIR! 3) HİPERKAPNİK RİSKLİ HASTADA (KOAH, OHS, NÖROMUSKÜLER) KONTROLSÜZ %100 O₂ VERME — HEDEF SpO₂ %88–92! 4) PACU’DA AKUT SOLUNUM YETMEZLİĞİNDE REZİDÜEL NÖROMUSKÜLER BLOĞU (TOFR < 0,90) VE OPİOİD ARTIĞINI İLK 60 SANİYEDE DIŞLA! 5) ŞOKLU (TİP IV) HASTADA ERKEN KONTROLLÜ VENTİLASYON SOLUNUM KASI KAN AKIMINI HAYATİ ORGANLARA YÖNLENDİRİR!',
  },
  cockpitHighlights: [
    {
      label: '4 Fizyolojik Alt Tip',
      value: 'I Hipoksi · II CO₂ · III Post-Op · IV Şok',
      detail: 'Normal A–a gradiyenti = saf hipoventilasyon (Tip II); artmış A–a + O₂’ye direnç = şant (Tip I / ARDS).',
      tone: 'indigo',
    },
    {
      label: 'Doğru Noninvaziv Destek',
      value: 'KOAH / CPE → NIV · De Novo → HFNC',
      detail: 'HFNC’de ROX indeksi izle (2. sa < 2,85 veya 12. sa < 3,85 → başarısızlık!). Post-op Tip III’te erken CPAP / NIV.',
      tone: 'amber',
    },
    {
      label: 'Fizyolojik Zor Hava Yolu',
      value: 'PREOXI (NIV) + Vazopressör + VL',
      detail: 'Yüksek doz Propofol bolusu ✕ · Etomidat veya Ketamin + Video Laringoskop (DEVICE) + baş 20–30° yukarıda.',
      tone: 'rose',
    },
    {
      label: 'Oksijenasyon Hedefi',
      value: 'Standart %92–96 · KOAH / OHS %88–92',
      detail: 'Hiperkapnik riskte aşırı O₂ (Haldane + HPV kaybı) CO₂ narkozu yapar; akut şokta erken IMV organ perfüzyonunu kurtarır.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Tip I Hipokseminin 5 Fizyolojik Mekanizması: (1) V/Q uyumsuzluğu (en sık — pnömoni, KOAH, astım, pulmoner emboli; ek O₂’ye iyi yanıt verir, A–a gradiyenti artmıştır), (2) Sağdan sola intrapulmoner şant (ARDS, ağır akciğer ödemi, lober atelektazi; yüksek FiO₂’ye dirençlidir, PEEP ve alveoler açma [recruitment] gerektirir), (3) Difüzyon bozukluğu (interstisyel akciğer hastalığı), (4) Alveoler hipoventilasyon (A–a gradiyenti NORMALDİR!) ve (5) Düşük inspire oksijen basıncı (yüksek irtifa).',
    'Tip II Hiperkapni ve Alveoler Ventilasyon Dengesi: PaCO₂ ∝ VCO₂ / VA (VA = [VT − VD] × f). Hiperkapnik solunum yetmezliği üç yoldan gelişir: santral solunum dürtüsü kaybı (opioid, benzodiazepin, anestezik artığı, beyin sapı olayı), nöromusküler pompa yetmezliği (rezidüel NMB, miyastenia gravis, Guillain–Barré, diyafram hasarı) veya mekanik yük / ölü boşluk artışı (KOAH alevlenme, ağır astım, OHS, kifoskolyoz).',
    'Tip III Perioperatif (Atelektazi) Fizyolojisi: Genel anestezi indüksiyonundan dakikalar sonra sırtüstü pozisyon, diyafram tonus kaybı ve yüksek FiO₂ (absorpsiyon atelektazisi) fonksiyonel rezidüel kapasiteyi (FRC) %15–20 düşürerek kapanma kapasitesinin (CC) altına indirir. Üst batın ve torasik cerrahide postoperatif ağrı ve refleks frenik sinir inhibisyonu (diyafram disfonksiyonu) eklenerek 24–72 saat içinde atelektazi, hipoksemi ve postoperatif pnömoni gelişir.',
    'Tip IV Şok / Hipoperfüzyon Fizyolojisi ve P-SILI: İstirahatte kardiyak debinin <%5’ini kullanan solunum kasları, şok ve ağır asidozda artmış solunum işiyle kardiyak debinin %30–40’ına kadarını tüketir; bu da hem solunum kası yorgunluğuna hem de beyin/kalp/böbrek hipoperfüzyonuna yol açar. Paralel olarak noninvaziv destek altında aşırı güçlü spontan inspiratuar eforlar, yüksek transpulmoner basınç salınımlarıyla hasta kaynaklı akciğer hasarı (P-SILI) oluşturur.',
  ],
  severityClassification: {
    title: 'Akut Solunum Yetmezliğinin 4 Klinik Tipi — Yatak Başı Tanı ve Yönetim Matrisi',
    rows: [
      {
        stage: 'Tip I — Akut Hipoksemik Solunum Yetmezliği (Oksijenasyon Yetmezliği)',
        criteria:
          'PaO₂ < 60 mmHg (SpO₂ < %90), PaO₂/FiO₂ < 300, PaCO₂ normal veya düşük, artmış A–a gradiyenti · Nedenler: Pnömoni, ARDS, kardiyojenik / non-kardiyojenik akciğer ödemi, PTE, pnömotoraks, aspirasyon',
        anestheticImplication:
          'Elektif cerrahi kesinlikle ertelenir! Kardiyojenik ödemde NIV (CPAP/BiPAP), de novo hipoksemide HFNC + ROX indeksi izlemi; şant baskınsa veya ROX düşerse erken entübasyon + akciğer koruyucu PEEP/IMV (ARDS protokolü).',
      },
      {
        stage: 'Tip II — Akut Hiperkapnik Solunum Yetmezliği (Ventilatuar Pompa Yetmezliği)',
        criteria:
          'PaCO₂ > 45–50 mmHg + akut respiratuar asidoz (pH < 7,35) · Normal A–a: Opioid/sedatif, rezidüel NMB, nöromusküler · Artmış A–a: KOAH alevlenme, ağır astım, OHS',
        anestheticImplication:
          'Hedef SpO₂ %88–92 (kontrolsüz %100 O₂ verme!). KOAH alevlenmede (pH 7,25–7,35) 1. basamak BiPAP (NIV); opioid artığında 20–40 mcg Nalokson titre et; rezidüel NMB’de Sugammadeks; bilinç kapalı veya pH < 7,20–7,25 ise entübasyon!',
      },
      {
        stage: 'Tip III — Perioperatif (Atelektazi Kaynaklı) Solunum Yetmezliği',
        criteria:
          'Cerrahi sonrası ilk 0–72 saatte hipoksemi, baziler atelektazi, sığ hızlı solunum, öksürük zayıflığı · Risk: Üst batın/torasik/acil cerrahi, obezite, KOAH, yaşlılık, yüksek ARISCAT skoru',
        anestheticImplication:
          'Önleme: İntraop VT 6–8 mL/kg PBW + PEEP 5–8 + FiO₂ < %80 + kantitatif TOFR ≥ 0,95 + rejyonal analjezi. Geliştiğinde: Baş 30–45° yukarıda, etkin ağrı kontrolü ve erken CPAP / NIV veya HFNC (reentübasyonu %50’ye yakın azaltır!).',
      },
      {
        stage: 'Tip IV — Şok ve Hipoperfüzyona Bağlı Solunum Yetmezliği',
        criteria:
          'Kardiyojenik, septik veya hemorajik şok + ciddi laktik asidoz, yoğun takipne (> 30–35/dk), yardımcı solunum kası kullanımı, soğuk/hipoperfüze ekstremiteler',
        anestheticImplication:
          'Solunum işini azaltmak için ERKEN kontrollü entübasyon ve mekanik ventilasyon hayat kurtarır! Ancak peri-entübasyon şok riski maksimumdur: İndüksiyon öncesi sıvı/vazopressör (Noradrenalin) başla, Etomidat/Ketamin seç, yüksek doz Propofol verme!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İlk 3 Dakikada Solunum Yetmezliği Tipini (I–IV), A–a Gradiyentini ve Geri Döndürülebilir Nedeni Belirle',
      content:
        'Nabız oksimetresi tek başına hiperkapniyi göstermez (ek O₂ altında SpO₂ %98 iken PaCO₂ 90 mmHg olabilir!). AKG (pH, PaCO₂, PaO₂/FiO₂, laktat), yatak başı akciğer USG (BLUE protokolü: pnömotoraks, B-çizgileri, konsolidasyon, efüzyon) ve PACU’da ise hemen kantitatif TOF ile opioid/sedatif kontrolü yap.',
    },
    {
      number: 2,
      title: 'Noninvaziv Desteği Doğru Seç: KOAH ve Akciğer Ödeminde NIV · De Novo Hipoksemide HFNC (ROX İndeksi)',
      content:
        'Akut hiperkapnik KOAH alevlenmesinde (pH 7,25–7,35) ve kardiyojenik akciğer ödeminde NIV (BiPAP / CPAP) tartışmasız 1. basamaktır. Pnömoni veya erken hipoksemik yetmezlikte (de novo) 40–60 L/dk HFNC daha iyi tolere edilir; 2., 6. ve 12. saatlerde ROX indeksini ([SpO₂/FiO₂]/SS) hesapla — 2. saatte < 2,85, 6. saatte < 3,47 veya 12. saatte < 3,85 ise entübasyon kararı için bekleme!',
    },
    {
      number: 3,
      title: 'Entübasyonu Geciktirme — P-SILI ve Ani Solunum Arrestini Önle',
      content:
        'NIV veya HFNC başlandıktan sonraki 1–2 saat içinde solunum hızı düşmüyor, pH düzelmiyor, hasta yoruluyor, bilinç bulanıklaşıyor (GKS düşüşü), sekresyonları temizleyemiyor, şok gelişiyor veya NIV’de tidal hacim sürekli > 9–10 mL/kg PBW seyrediyorsa gecikmeden kontrollü entübasyona geç.',
    },
    {
      number: 4,
      title: 'Fizyolojik Zor Hava Yolu Protokolü: PREOXI (NIV Preoksijenasyon) + Vazopressör + Video Laringoskopi',
      content:
        'INTUBE (JAMA 2021) verilerine göre kritik hastada entübasyonların %42’sinde ağır hemodinamik instabilite gelişir. Önlemek için: (1) Baş 20–30° yukarıda NIV (CPAP/BiPAP) veya HFNC ile 3–5 dk preoksijenasyon (PREOXI, NEJM 2024), (2) İndüksiyon öncesi hazır/infüzyonda Noradrenalin + gerekirse dengeli kristaloid bolusu, (3) Hemodinamik dostu Etomidat (0,2–0,3 mg/kg) veya Ketamin (1–1,5 mg/kg) + Roküronyum (1,2 mg/kg), (4) İlk geçiş başarısı için video laringoskopi (DEVICE, NEJM 2023)!',
    },
    {
      number: 5,
      title: 'Hiperkapnik Risk Grubunda (KOAH / OHS / Nöromusküler) Hedef SpO₂ %88–92 — Hiperoksiden Kaçın',
      content:
        'Kronik hiperkapnik hastaya kontrolsüz %100 O₂ vermek, hipoksik pulmoner vazokonstriksiyonu bozarak ölü boşluğu artırır, Haldane etkisiyle hemoglobinden CO₂ salıverir ve santral dürtüyü azaltarak akut CO₂ narkozuna yol açar. Diğer tüm hastalarda ise hedef SpO₂ %92–96’dır (%98–100 hiperoksi absorpsiyon atelektazisi ve oksidatif hasar yapar).',
    },
    {
      number: 6,
      title: 'Postoperatif Tip III Solunum Yetmezliğini Ameliyathanede Önle ve PACU’da Erken CPAP / NIV ile Kır',
      content:
        'Akciğer koruyucu intraoperatif ventilasyon (VT 6–8 mL/kg PBW, PEEP 5–8 cmH₂O, idamede FiO₂ ≤ %50–60), kısıtlayıcı övolemi, etkin rejyonal/multimodal analjezi (özellikle üst batın/torasik cerrahide epidural veya gövde blokları) ve kantitatif TOFR ≥ 0,95 + Sugammadeks temel korunmadır. Postoperatif hipoksemi geliştiğinde erken CPAP (5–10 cmH₂O) veya HFNC reentübasyonu anlamlı biçimde azaltır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Oksijenasyon (SpO₂ / PaO₂)',
      direction: 'up',
      target: 'Genel: SpO₂ %92–96 · Hiperkapnik Risk (KOAH / OHS): %88–92',
      rationale:
        'Hipoksemiyi hızla düzeltirken hem absorpsiyon atelektazisini hem de hiperkapnik hastada O₂ kaynaklı CO₂ retansiyonunu önler.',
    },
    {
      parameter: 'Arteriyel pH ve PaCO₂',
      direction: 'stable',
      target: 'pH ≥ 7,30–7,35 · Kronik hiperkapnide bazal PaCO₂’ye dönüş (ani hiperventilasyon ✕)',
      rationale:
        'Ağır asidemi (pH < 7,20) miyokard depresyonu ve aritmi yapar; kronik hiperkapnide PaCO₂’yi hızla 35’e düşürmek ise post-hiperkapnik metabolik alkaloz ve nöbet tetikler.',
    },
    {
      parameter: 'Peri-Entübasyon Kan Basıncı (OAB)',
      direction: 'up',
      target: 'OAB ≥ 65 mmHg (indüksiyon öncesi vazopressör hazır / aktif)',
      rationale:
        'Pozitif basınçlı ventilasyona geçişle ani venöz dönüş azalması ve sempatik tonus kaybı peri-entübasyon kardiyak arrestin bir numaralı nedenidir.',
    },
    {
      parameter: 'Mekanik Ventilasyon Koruma Hedefleri',
      direction: 'down',
      target: 'VT 6–8 mL/kg PBW (ARDS’de 6) · Pplato < 30 cmH₂O · ΔP < 15 cmH₂O',
      rationale:
        'Ventilatör ilişkili akciğer hasarını (VILI) önler; KOAH/astımda uzun ekspirasyonla (I:E 1:3–1:4) oto-PEEP’ten kaçınılır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Akut Solunum Yetmezliği ve Şoklu Hastada Yüksek Doz Propofol İndüksiyon Bolusu',
        detail:
          'Ağır hipoksemi, asidoz veya şoklu hastada standart 2 mg/kg Propofol bolusu derin vazodilatasyon ve miyokard depresyonuyla saniyeler içinde peri-entübasyon kardiyak arreste yol açar (INTUBE).',
        alternative: 'Hemodinamik stabil Etomidat (0,2–0,3 mg/kg) veya Ketamin (1–1,5 mg/kg) + indüksiyon öncesi Noradrenalin.',
      },
      {
        agent: 'Hiperkapnik Riskli Hastada (KOAH / OHS / Nöromusküler) Kontrolsüz %100 Oksijen',
        detail:
          'V/Q bozulması, Haldane etkisi ve dürtü baskılanmasıyla PaCO₂’yi hızla yükseltip CO₂ narkozu ve solunum arresti tetikler.',
        alternative: 'Ventüri maskesi veya titre nazal/HFNC ile hedef SpO₂ %88–92 (entübasyon preoksijenasyonu hariç!).',
      },
      {
        agent: 'Spontan Soluyan Hiperkapnik / Yorgun Hastada Benzodiazepinler ve Uzun Etkili Opioidler',
        detail:
          'Solunum merkezini baskılayarak zaten sınırda olan alveoler ventilasyonu çökertir ve sessiz solunum arrestine yol açar.',
        alternative: 'Altta yatan dispne/hipoksiyi NIV veya HFNC ile düzelt; gerekirse yoğun bakımda dikkatli düşük doz Deksmedetomidin.',
      },
      {
        agent: 'Bilinç Kapalı, Kusma / Aspirasyon Riski Olan veya Derin Şoklu Hastada NIV Israrı',
        detail:
          'Korunmasız hava yolunda NIV gastrik distansiyon, kusma/aspirasyon ve gecikmiş entübasyona bağlı kardiyak arrest yapar.',
        alternative: 'Erken kontrollü endotrakeal entübasyon ve invaziv mekanik ventilasyon (IMV).',
      },
      {
        agent: 'Ağır Hiperkalemi (K⁺ > 5,5), Uzamış YBÜ Yatışı (> 48–72 sa İmmobilizasyon), Yanık veya Nöromusküler Hastalıkta Süksinilkolin',
        detail:
          'Ekstrajunksyonel asetilkolin reseptör artışı veya mevcut hiperkalemi nedeniyle ölümcül hiperkalemik kardiyak arrest tetikler.',
        alternative: 'Roküronyum 1,2 mg/kg IV (Sugammadeks yedeğiyle).',
      },
    ],
    caution: [
      {
        agent: 'N₂O (Azot Protoksit) — Herhangi Bir Akut Solunum Yetmezliği Tipinde',
        detail:
          'FiO₂’yi sınırlar, gizli pnömotoraks veya bülleri genişletir, PVR’yi artırır ve difüzyon hipoksisi yapar — akut solunum yetmezliğinde kullanılmamalıdır.',
      },
      {
        agent: 'Aşırı Pozitif Sıvı Dengesi (Özellikle Tip I ve Tip III Solunum Yetmezliğinde)',
        detail:
          'Ekstravasküler akciğer suyunu artırarak gaz değişimini bozar, weaning ve ekstübasyon süresini uzatır.',
      },
      {
        agent: 'Postoperatif Opioid Solunum Depresyonunda Yüksek Doz Nalokson Bolusu (≥ 0,4 mg)',
        detail:
          'Ani ağrı, sempatik fırtına ve Nalokson kaynaklı akciğer ödemi tetikler — daima 20–40 mcg IV olarak 2–3 dakikada bir titre et ve en az 2 saat re-narkotizasyon açısından izle.',
      },
    ],
    preferred: [
      {
        agent: 'NIV (BiPAP / CPAP) ve HFNC (Yüksek Akımlı Nazal Kanül — 40–60 L/dk)',
        detail:
          'KOAH alevlenme ve kardiyojenik akciğer ödeminde NIV; de novo hipoksemide HFNC; postoperatif Tip III hipoksemide erken CPAP/NIV veya HFNC entübasyon oranını belirgin düşürür.',
      },
      {
        agent: 'Etomidat (0,2–0,3 mg/kg) veya Ketamin (1–1,5 mg/kg) + Roküronyum (1,2 mg/kg) + Noradrenalin',
        detail:
          'Fizyolojik zor hava yolunda en güvenli indüksiyon kombinasyonudur (Ketamin aynı zamanda bronkodilatördür; ciddi katekolamin tükenmesi olan şokta dikkatli titre et!).',
      },
      {
        agent: 'Sugammadeks (Kantitatif TOFR ≥ 0,95 Doğrulamasıyla)',
        detail:
          'Postoperatif Tip II/III solunum yetmezliğinin en sık önlenebilir nedenlerinden biri olan rezidüel nöromusküler bloğu kesin biçimde ortadan kaldırır.',
      },
      {
        agent: 'Rejyonal Analjezi (Torasik Epidural / Paravertebral / ESP / TAP Blokları)',
        detail:
          'Üst batın ve torasik cerrahide opioid ihtiyacını azaltır, derin nefes ve öksürüğü koruyarak Tip III atelektazi ve pnömoniyi önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Akut Solunum Yetmezliği (Herhangi Bir Tip: I, II, III veya IV — Hipoksemi, Hiperkapnik Asidoz, NIV / HFNC / IMV Gereksinimi)',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF CERRAHİLERİ KESİNLİKLE ERTELE',
      detail:
        'Akut solunum yetmezliği perioperatif mortalitenin en güçlü belirleyicilerindendir; yalnızca yaşam/uzuv kurtarıcı veya primer nedeni ortadan kaldıran (sepsis kaynağı kontrolü, travma, kanama) acil cerrahiler YBÜ destekli yürütülür.',
    },
    {
      condition: 'Yakın Dönem Geçirilmiş Akut Solunum Yetmezliği / Mekanik Ventilasyon Öyküsü (Son 4–6 Hafta)',
      decision: 'individualize',
      decisionLabel: 'TAM KLİNİK, OKSİJENASYON VE FONKSİYONEL DÜZELMEYİ DOĞRULA',
      detail:
        'Altta yatan etiyolojiye (pnömoni, KOAH alevlenme, akciğer ödemi, ARDS) göre bazal SpO₂, AKG, radyoloji ve ARISCAT riski değerlendirilerek elektif zamanlama belirlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Hızlı Solunum Yetmezliği Sınıflaması: Hipoksemik (Tip I), hiperkapnik (Tip II), postoperatif/atelektazi (Tip III) veya şok/hipoperfüzyon (Tip IV) ayrımını yap; solunum hızı, yardımcı solunum kası kullanımı, paradoksal karın hareketi (diyafram yorgunluğu!), konuşma kapasitesi ve bilinç düzeyini (GKS / ensefalopati) değerlendir.',
        'Fizyolojik Zor Hava Yolu Değerlendirmesi: Anatomik zor hava yolu skorlarına ek olarak mevcut SpO₂/FiO₂, pH, hemodinamik rezerv (şok indeksi = KAH/SKB > 0,9!), sağ ventrikül yükü ve dolu mide / aspirasyon riskini belirle.',
      ],
      diagnosticsAndLabs: [
        'Arteriyel Kan Gazı (AKG): pH, PaCO₂, PaO₂, PaO₂/FiO₂, HCO₃⁻, A–a gradiyenti ve laktat (şok/Tip IV!).',
        'Yatak Başı Akciğer USG (BLUE Protokolü) ve Odaklı EKO: Saniyeler içinde pnömotoraks (lung sliding kaybı), akciğer ödemi (yaygın B-çizgileri), konsolidasyon/atelektazi, masif plevral efüzyon ve sağ/sol ventrikül disfonksiyonunu ayırt et.',
        'Tamamlayıcı Tetkikler: Akciğer grafisi, 12 derivasyonlu EKG, elektrolitler (K⁺ — Süksinilkolin güvenliği!; Mg²⁺ ve PO₄³⁻ — diyafram kasılması!), hemoglobin ve gerekirse BNP / D-dimer / BT anjiyografi.',
      ],
      optimizationAndConsults: [
        'Acil cerrahi öncesi zaman varsa kısa süreli fizyolojik optimizasyon (bronkodilatör, NIV/HFNC ile preoksijenasyon, şokta sıvı/Noradrenalin ile OAB ≥ 65 mmHg, masif plevral efüzyon/pnömotoraks drenajı) peri-entübasyon arrestini önler; postoperatif YBÜ yatağı kesinleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun Acil Cerrahilerde Rejyonal Önceliği: Ekstremite veya alt batın acillerinde hasta düz yatabiliyor ve solunum sıkıntısı hafif–orta düzeydeyse periferik sinir bloğu / dikkatli nöraksiyel teknik genel anesteziden kaçınmayı sağlayabilir (ancak ciddi takipne, ajitasyon, şok veya pH < 7,25 varsa güvenli kontrollü entübasyon daha emniyetlidir!).',
        'Genel Anestezi Gerekiyorsa: Fizyolojik zor hava yolu hazırlığıyla hemodinamik koruyucu indüksiyon (Etomidat veya Ketamin + Roküronyum 1,2 mg/kg), N₂O kullanmadan O₂/hava + Sevofluran veya TIVA.',
      ],
      monitoringAndAccess: [
        'İnvaziv arteriyel kateter (mümkünse indüksiyon öncesi — anlık KB ve seri AKG!), sürekli kapnografi, spirometri (Pplato, dinamik kompliyans, akım-zaman eğrisi ile oto-PEEP takibi), kantitatif TOF monitörü, santral venöz erişim (vazopressör gerekiyorsa) ve POCUS erişimi.',
      ],
      airwayManagement: [
        'Preoksijenasyon ve İlk Geçiş Başarısı: Baş 20–30° yukarıda, 3–5 dk NIV (CPAP/BiPAP — PREOXI, NEJM 2024) veya HFNC (apneik oksijenasyon devamlılığı!) ile preoksijenasyon yap; video laringoskop (DEVICE, NEJM 2023) + buji/stile hazırla.',
        'Ağır Metabolik/Respiratuar Asidozda (pH < 7,20): Apne süresini en aza indir, gerekirse nazik maske ventilasyonuyla dakika ventilasyonunu koru ve entübasyon sonrası hastanın yüksek dakika ventilasyonu ihtiyacını ventilatöre derhal aktar.',
      ],
      ventilationFluidPosition: [
        'Akciğer Koruyucu Ventilasyon: VT 6–8 mL/kg PBW (ARDS’de 6 mL/kg PBW), Pplato < 30 cmH₂O, ΔP < 15 cmH₂O, PEEP 5–10+ cmH₂O (obstrüktif KOAH/astımda uzun ekspirasyon I:E 1:3–1:4 ve düşük solunum hızıyla oto-PEEP’i önle!).',
        'Sıvı Yönetimi: Hedefe yönelik konservatif övolemi (şokta dinamik yanıt + erken vazopressör).',
      ],
      emergenceAndExtubation: [
        'Aktif Akut Solunum Yetmezliğinde Ameliyathanede Ekstübasyon YAPMA: FiO₂ > %40–50, PEEP > 8 cmH₂O, vazopressör gereksinimi, pH < 7,30 veya ağır yorgunluk varsa hastayı entübe ve PEEP altında YBÜ’ye transfer et!',
        'Ekstübasyon Adayı Olgularda: Kantitatif TOFR ≥ 0,95 (Sugammadeks), tam uyanıklık, baş 30–45° yukarıda ekstübasyon ve yüksek riskte (KOAH, obezite, kalp yetersizliği, üst batın/torasik cerrahi) ekstübasyon sonrası doğrudan profilaktik NIV veya HFNC’ye geçiş!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Akut solunum yetmezliği gelişen veya aktif yetmezlikle ameliyat edilen tüm hastalar YBÜ veya ara YBÜ’de sürekli SpO₂, EKG, solunum hızı, gerekirse EtCO₂ ve seri AKG ile izlenir.',
      ],
      analgesiaStrategy: [
        'Rejyonal blok/kateter + Parasetamol + uygun olguda NSAİİ ile derin nefes ve öksürük kapasitesini koruyan opioid koruyucu analjezi; solunum depresyonu yapan bazal opioid PCA ve benzodiazepinler kesinlikle yasaktır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif 2.–4. günlerde Tip III atelektazi, nozokomiyal pnömoni, sıvı mobilizasyonu (akciğer ödemi) ve pulmoner emboli riski sürer — erken mobilizasyon, solunum fizyoterapisi, baş 30–45° yukarıda tutma ve VTE profilaksisi ihmal edilmez.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'arf-niv-hfnc-rox-algorithm',
      title: 'Noninvaziv Destek Seçimi: NIV vs HFNC ve Yatak Başı ROX İndeksi',
      badge: 'ERS 2022 · FLORALI · ROX',
      tone: 'indigo',
      items: [
        'NIV (BiPAP / CPAP) Kesin 1. Basamak Endikasyonlar (ERS/ATS): (1) Akut hiperkapnik KOAH alevlenmesi (pH 7,25–7,35; IPAP 12–20 / EPAP 4–6 cmH₂O), (2) Akut kardiyojenik akciğer ödemi (CPAP 5–10 cmH₂O veya BiPAP), (3) İmmünsüprese erken hipoksemi ve (4) Yüksek riskli hastada postoperatif/postekstübasyon solunum yetmezliği (ESA/ESICM 2020).',
        'HFNC (Yüksek Akımlı Nazal Kanül — 40–60 L/dk, %37°C nemlendirilmiş): De novo hipoksemik solunum yetmezliğinde (pnömoni, erken ARDS, postoperatif hipoksemi) anatomik ölü boşluğu yıkar, düşük düzey PEEP (2–5 cmH₂O) sağlar ve maske intoleransı olmadan oksijenasyonu iyileştirir (ERS 2022 koşullu öneri).',
        'ROX İndeksi (Roca et al. — HFNC Başarısını Öngörme): ROX = (SpO₂ / FiO₂) ÷ Solunum Hızı. Örnek: SpO₂ %92, FiO₂ 0,60 ve SS 32/dk ise ROX = (92 / 0,60) / 32 = 4,79. Eşik değerler: ROX ≥ 4,88 (2., 6. ve 12. saatlerde) yüksek başarı göstergesidir. Buna karşılık 2. saatte < 2,85, 6. saatte < 3,47 veya 12. saatte < 3,85 ise HFNC başarısızlığı riski çok yüksektir — gecikmeden entübasyon hazırlığı yap!',
      ],
    },
    {
      id: 'arf-physiologically-difficult-airway',
      title: 'Fizyolojik Zor Hava Yolu: Peri-Entübasyon Kardiyak Arrestten Korunma (INTUBE · PREOXI · DEVICE)',
      badge: 'NEJM 2023/2024 · JAMA 2021',
      tone: 'rose',
      items: [
        '1. Preoksijenasyon (PREOXI, NEJM 2024): Kritik hastalarda entübasyon öncesi NIV (CPAP/BiPAP) ile preoksijenasyon, standart oksijen maskesine kıyasla ağır peri-entübasyon hipoksemisini yarı yarıya azaltmıştır (%9,1 vs %18,5)! Mümkünse baş 20–30° yukarıda NIV veya HFNC kullan.',
        '2. Hemodinamik Stabilizasyon (INTUBE, JAMA 2021): Kritik hastaların %42’sinde entübasyon sonrası ağır hipotansiyon/kardiyak çöküş gelişir. İndüksiyondan ÖNCE damar yolunu güvenceye al, hipovolemik hastada sıvı yükle, şok indeksi > 0,8–0,9 ise periferik/santral Noradrenalin infüzyonunu veya push-dose vazopressörü hazırla ve yüksek doz Propofol bolusundan kaçın (Etomidat veya Ketamin tercih et).',
        '3. İlk Geçiş Başarısı (DEVICE, NEJM 2023): Acil ve YBÜ entübasyonlarında video laringoskopi, direkt laringoskopiye göre ilk denemede başarıyı anlamlı artırmıştır (%85,1 vs %70,8) — fizyolojik rezervi sıfır olan hastada ikinci deneme şansı olmayabilir!',
      ],
    },
    {
      id: 'arf-pacu-differential-checklist',
      title: 'PACU’da Akut Solunum Yetmezliği: İlk 2 Dakikada 6 Geri Döndürülebilir Neden',
      badge: 'PACU Acili · Yatak Başı',
      tone: 'amber',
      items: [
        '1. Rezidüel Nöromusküler Blok (En Sık Gözden Kaçan!): Zayıf öksürük, yüzeyel sığ solunum, panik/ajitasyon → hemen kantitatif TOF bak (TOFR < 0,90 ise Sugammadeks uygula).',
        '2. Opioid / Benzodiazepin / Anestezik Artığı: Bradipne (< 8–10/dk), miyozis, uyuklama, yüksek EtCO₂ → BVM desteği + IV Nalokson 20–40 mcg 2–3 dakikada bir titre (veya Flumazenil 0,1–0,2 mg titre).',
        '3. Üst Hava Yolu Obstrüksiyonu / Laringospazm / NPPE: İnspiratuar stridor, göğüs-karın paradoksal çekilmesi → çene itme, CPAP, Larson manevrası, gerekirse Propofol/Süksinilkolin (ardından pembe köpük çıkarsa NPPE protokolü!).',
        '4. Atelektazi, Ağrıya Bağlı Sığ Solunum (Tip III) ve Bronkospazm: Üst batın/torasik ağrıyı rejyonal/non-opioid ile çöz, baş 30–45° yukarıda CPAP/HFNC uygula; hışıltıda inhale Salbutamol.',
        '5. Akciğer Ödemi (CPE / TACO / NPPE / TRALI) ve Aspirasyon (Kimyasal Pnömonit): Yatak başı POCUS (B-çizgileri + IVC + EKO) ile 60 saniyede ayırt et.',
        '6. Mekanik / Vasküler Aciller (Pnömotoraks · Masif Plevral Efüzyon · PTE): Santral venöz kateter, laparoskopi veya blok sonrası ani desatürasyon + tek taraflı akciğer kayma kaybı = pnömotoraks; ani şok + sağ ventrikül dilatasyonu = masif PTE!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Solunum Yetmezliği Hızlı Kötüleşme ve Acil Kontrollü Entübasyon Kriz Protokolü',
    subtitle: 'Ani Hipoksemi, Hiperkapnik Koma veya Solunum Yorgunluğunda İlk 60 Saniye',
    triggers: [
      'PACU’da rezidüel NMB, opioid solunum depresyonu, laringospazm / NPPE, atelektazi veya aspirasyon',
      'NIV veya HFNC altında progresif hipoksemi (ROX düşüşü), pH < 7,20 asidoz, bilinç kaybı veya şok',
      'Tansiyon pnömotoraks, masif PTE, fulminan akciğer ödemi veya akut ARDS progresyonu',
    ],
    recognition: [
      'SpO₂ < %88–90 (yüksek O₂’ye rağmen), solunum hızı > 35/dk veya < 8/dk, paradoksal abdominal solunum, siyanoz',
      'Bilinç bulanıklığı, ajitasyon veya CO₂ narkozu / koma; AKG’de pH < 7,25 veya hızla yükselen PaCO₂ / laktat',
      'Kardiyovasküler tükenme bulguları: ani bradikardi (imminent arrest!), derin hipotansiyon veya aritmiler',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR · HAVA YOLU VE OKSİJENASYONU DERHAL GÜVENCEYE AL: Baş 20–30° yukarıda yüksek akımlı %100 O₂ / NIV (CPAP/BiPAP) veya BVM (iki kişi + PEEP valfi) ile oksijenasyonu toparla. PACU hastasında saniyeler içinde TOF (Sugammadeks?), opioid/miyozis (Nalokson 20–40 mcg?) ve üst hava yolu obstrüksiyonunu kontrol et!',
      '2. HEMODİNAMİK HAZIRLIK (FİZYOLOJİK ZOR HAVA YOLU): Entübasyon kararı verildiyse indüksiyon ÖNCESİ güvenilir IV erişim, hazır Noradrenalin / Fenilefrin ve gerekirse dengeli kristaloid bolusu hazırla. Tansiyon pnömotoraks şüphesi varsa (tek taraflı ses/lung sliding yok + şok) entübasyon öncesi veya eş zamanlı acil dekompresyon yap!',
      '3. GÜVENLİ İNDÜKSİYON VE İLK GEÇİŞTE ENTÜBASYON: Hemodinamik koruyucu Etomidat (0,2–0,3 mg/kg) veya Ketamin (1–1,5 mg/kg) + Roküronyum (1,2 mg/kg IV) uygula (yüksek doz Propofol ✕!). Video laringoskop ile ilk geçişte kaflı ETT yerleştir ve kapnografi (EtCO₂) ile doğrula.',
      '4. ENTÜBASYON SONRASI AKCİĞER KORUYUCU VENTİLASYON VE ŞOK KONTROLÜ: VT 6–8 mL/kg PBW, Pplato < 30 cmH₂O, PEEP 5–10 cmH₂O ayarla (KOAH/astımda uzun ekspirasyonla oto-PEEP’ten kaçın; ağır asidozda yüksek dakika ventilasyonunu koru!). İndüksiyon sonrası hipotansiyon gelişirse Noradrenalin titre et ve PEEP’i gözden geçir.',
      '5. ETİYOLOJİK TEDAVİ VE YBÜ TRANSFERİ: Acil AKG, akciğer grafisi, POCUS (BLUE + EKO) ile primer nedeni (ARDS, akciğer ödemi, KOAH, pnömoni, PTE, sepsis) kesinleştir ve kesintisiz monitörizasyonla YBÜ’ye transfer et.',
    ],
    portalEmergencyHref: '#arac=mechanical-ventilation&sub=imv',
    portalEmergencyLabel: 'İnvaziv Mekanik Ventilasyon (IMV) Modülünü Aç',
  },
  quickChecklist: [
    'Akut solunum yetmezliği tipi (Tip I hipoksemik · Tip II hiperkapnik · Tip III perioperatif · Tip IV şok) AKG ve POCUS (BLUE protokolü) ile belirlendi',
    'Oksijenasyon hedefi doğru ayarlandı (genel %92–96; KOAH / OHS / hiperkapnik riskte %88–92)',
    'Uygun noninvaziv destek (KOAH / CPE’de NIV · de novo hipoksemide HFNC + ROX indeksi · post-op Tip III’te erken CPAP/NIV) başlatıldı ve başarısızlıkta entübasyon geciktirilmedi',
    'Entübasyonda fizyolojik zor hava yolu protokolü (PREOXI NIV preoksijenasyon, indüksiyon öncesi vazopressör, Etomidat/Ketamin, video laringoskopi) uygulandı',
    'PACU hastasında rezidüel NMB (kantitatif TOFR), opioid artığı ve üst hava yolu obstrüksiyonu ilk 2 dakikada dışlandı',
    'İnvaziv ventilasyonda akciğer koruyucu hedefler (VT 6–8 mL/kg PBW, Pplato < 30 cmH₂O, ΔP < 15 cmH₂O) ve YBÜ transfer planı doğrulandı',
  ],
  contextualLinks: [
    {
      label: 'Klinik ve Perioperatif Oksijen Tedavisi (Modül 01)',
      href: '#arac=mechanical-ventilation&sub=oxygen-therapy',
      badge: 'Solunum',
    },
    {
      label: 'Non-İnvaziv Ventilasyon (CPAP / BiPAP — Modül 02)',
      href: '#arac=mechanical-ventilation&sub=niv',
      badge: 'Solunum',
    },
    {
      label: 'Yüksek Akımlı Nazal Oksijen ve ROX İndeksi (HFNC — Modül 03)',
      href: '#arac=mechanical-ventilation&sub=hfnc',
      badge: 'Solunum',
    },
    {
      label: 'İnvaziv Mekanik Ventilasyon ve ARDS (IMV — Modül 04)',
      href: '#arac=mechanical-ventilation&sub=imv',
      badge: 'Solunum',
    },
    {
      label: 'Yatak Başı AKG Analizi (A–a Gradiyenti, P/F ve Asit-Baz)',
      href: '#arac=abg',
      badge: 'Araç',
    },
    {
      label: 'ARDS — Akut Solunum Sıkıntısı Sendromu (PROSEVA · EOLIA)',
      href: '#arac=comorbidities&sub=ards',
      badge: 'Komorbidite',
    },
    {
      label: 'Akciğer Ödemi — 6 Klinik Alt Tip (Tip I Ayırıcı Tanı)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Komorbidite',
    },
    {
      label: 'KOAH (Tip II Hiperkapnik Alevlenme Yönetimi)',
      href: '#arac=comorbidities&sub=copd',
      badge: 'Komorbidite',
    },
  ],
  references: [
    {
      citation:
        'Rochwerg B, Brochard L, Elliott MW, et al. Official ERS/ATS clinical practice guidelines: noninvasive ventilation for acute respiratory failure. Eur Respir J. 2017;50(2):1602426.',
      type: 'guideline',
      note: 'Akut hiperkapnik KOAH alevlenmesi, kardiyojenik akciğer ödemi ve postoperatif solunum yetmezliğinde NIV kanıtları ve kontrendikasyonları.',
    },
    {
      citation:
        'Oczkowski S, Ergan B, Bos L, et al. ERS clinical practice guidelines: high-flow nasal cannula in acute respiratory failure. Eur Respir J. 2022;59(4):2101574 & Roca O, Caralt B, Messika J, et al. ROX Index. Am J Respir Crit Care Med. 2019;199(11):1368-1376.',
      type: 'guideline',
      note: 'Akut hipoksemik solunum yetmezliğinde HFNC kullanımı ve entübasyon gecikmesini önlemek için 2., 6. ve 12. saat ROX indeksi eşikleri.',
    },
    {
      citation:
        'Gibbs KW, Semler MW, Driver BE, et al. Noninvasive Ventilation for Preoxygenation during Emergency Intubation (PREOXI). N Engl J Med. 2024;390(23):2165-2177 & Prekker ME, Driver BE, Trent SA, et al. Video versus Direct Laryngoscopy (DEVICE). N Engl J Med. 2023;389(5):418-429.',
      type: 'trial',
      note: 'Kritik solunum yetmezliği hastalarında NIV preoksijenasyonun hipoksemiyi yarı yarıya azalttığını ve video laringoskopinin ilk geçiş başarısını artırdığını kanıtlayan RKÇ’ler.',
    },
    {
      citation:
        'Russotto V, Myatra SN, Laffey JG, et al. Intubation Practices and Adverse Peri-intubation Events in Critically Ill Patients (INTUBE Study). JAMA. 2021;325(12):1164-1172.',
      type: 'trial',
      note: 'Fizyolojik zor hava yolunda peri-entübasyon hemodinamik instabilite (%42,6) ve kardiyak arrest (%3,1) insidansı ile hemodinamik optimizasyonun kritik önemi.',
    },
    {
      citation:
        'Leone M, Einav S, Chiumello D, et al. Noninvasive respiratory support in the hypoxaemic peri-operative/periprocedural patient: a joint ESA/ESICM guideline. Eur J Anaesthesiol. 2020;37(4):265-279.',
      type: 'guideline',
      note: 'Tip III perioperatif/postoperatif solunum yetmezliğinde erken CPAP/NIV ve HFNC kullanımıyla reentübasyon ve pnömoni azaltımı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Acute Respiratory Failure, Hypoxemia, Hypercapnia & Postoperative Pulmonary Complications.',
      type: 'textbook',
      note: 'Tip I–IV akut solunum yetmezliği fizyolojisi, A–a gradiyenti, şant vs V/Q ayrımı ve perioperatif anestezi yönetimi.',
    },
  ],
};
