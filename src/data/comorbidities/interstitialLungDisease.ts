import { ComorbidityDefinition } from '../../types/comorbidities';

export const interstitialLungDisease: ComorbidityDefinition = {
  id: 'interstitial-lung-disease',
  name: 'İnterstisyel Akciğer Hastalığı (İAH / ILD — IPF · CTD-ILD · Sarkoidoz · İlaca Bağlı)',
  englishName:
    'Interstitial Lung Disease (ILD) — Idiopathic Pulmonary Fibrosis (IPF), Progressive Pulmonary Fibrosis (PPF), Connective Tissue Disease–ILD, Sarcoidosis & Drug-Induced ILD (Bleomycin / Amiodarone / ICI)',
  shortCode: 'İAH / ILD (IPF)',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['romatolojik_immunolojik', 'kardiyovaskuler'],
  aliases: [
    'İnterstisyel Akciğer Hastalığı',
    'Interstitial Lung Disease',
    'İAH',
    'ILD',
    'İdiyopatik Pulmoner Fibrozis',
    'Idiopathic Pulmonary Fibrosis',
    'IPF',
    'UIP',
    'NSIP',
    'PPF',
    'Progresif Pulmoner Fibrozis',
    'Pulmoner Fibrozis',
    'Akciğer Fibrozisi',
    'Restriktif Akciğer Hastalığı',
    'Sarkoidoz',
    'Sarcoidosis',
    'CTD-ILD',
    'Skleroderma Akciğer',
    'Sistemik Skleroz',
    'Hipersensitivite Pnömoniti',
    'Bleomisin Akciğer Toksisitesi',
    'Amiodaron Pnömoniti',
    'Nintedanib',
    'Pirfenidon',
    'AE-IPF',
    'AE-ILD',
    'Bal Peteği Akciğer',
    'DLCO',
  ],
  tags: [
    { label: 'Restriktif Patern (FVC ↓ · TLC ↓ · DLCO ↓↓) · Hızlı Apneik Desatürasyon', tone: 'indigo' },
    { label: 'En Ölümcül Risk: Post-Op Akut Alevlenme (AE-IPF · Mortalite %50–80+)', tone: 'rose' },
    { label: 'Hiperoksiden Kaçın (Bleomisin: SpO₂ %88–92) · Düşük–Orta PEEP (4–6 cmH₂O)', tone: 'amber' },
    { label: 'ATS/ERS/JRS/ALAT 2022 IPF/PPF · Grup 3 PH · Nintedanib · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ATS/ERS/JRS/ALAT IPF & PPF 2022 · ATS Sarkoidoz 2020 · ESC/ERS Grup 3 PH 2022 · Stoelting’s 8. Baskı · Miller’s 10. Baskı',
  summary:
    'İnterstisyel akciğer hastalıkları (İAH / ILD), alveolokapiller duvar ve pulmoner interstisyumda inflamasyon ve/veya ilerleyici fibrozisle giden 200’den fazla restriktif parankimal hastalığı kapsar (en sık ve en yüksek riskli formlar: İdiyopatik Pulmoner Fibrozis [IPF / UIP], bağ dokusu ilişkili İAH [sistemik skleroz, romatoid artrit], sarkoidoz, hipersensitivite pnömoniti ve ilaca bağlı İAH [Bleomisin, Amiodaron, immün kontrol noktası inhibitörleri]). Fizyolojik imza azalmış akciğer hacimleri (FVC ↓, TLC ↓, FRC ↓), normal/artmış FEV₁/FVC ve belirgin düşmüş difüzyon kapasitesidir (DLCO ↓↓). Perioperatif yönetimin bir numaralı odağı, mortalitesi %50–80’i aşabilen postoperatif İAH Akut Alevlenmesini (AE-ILD / AE-IPF) önlemektir: mümkünse rejyonal anestezi (frenik blok yapan interskalen blok hariç!) seçmek, genel anestezide düşük tidal volüm (5–6 mL/kg PBW), yüksek PEEP’ten kaçınma (fibrotik akciğer açılmaz — 4–6 cmH₂O PEEP!), en düşük güvenli FiO₂ (hiperoksi ve Bleomisin toksisitesi!), kısıtlayıcı sıvı yönetimi, eşlik eden Grup 3 pulmoner hipertansiyon (PH) koruması ve Nintedanib / kronik steroid yönetimidir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — AKUT ALEVLENME (AE-IPF), HİPEROKSİ VE YÜKSEK PEEP TUZAĞI',
    message:
      '1) FİBROTİK İAH AKCİĞERİ ARDS GİBİ “AÇILABİLİR” (RECRUİTABLE) DEĞİLDİR — YÜKSEK PEEP (> 8–10 cmH₂O) VE YÜKSEK TİDAL VOLÜM SAĞLAM KALAN ALVEOLLERİ YIRTAR (BAROTRAVMA / AE-IPF) VE GRUP 3 PH’DE SAĞ VENTRİKÜLÜ ÇÖKERTİR → VT 5–6 mL/kg PBW + DÜŞÜK–ORTA PEEP (4–6 cmH₂O) + Pplato < 28–30 cmH₂O! 2) HİPEROKSİDEN (GEREKSİZ YÜKSEK FiO₂ > %60) KAÇIN — ÖZELLİKLE BLEOMİSİN ÖYKÜSÜNDE (YILLAR ÖNCE ALINMIŞ OLSA BİLE!) YÜKSEK FiO₂ ÖLÜMCÜL FİBROZİS TETİKLER (HEDEF SpO₂ %88–92, EN DÜŞÜK FiO₂)! 3) İLERİ İAH’DE FRENİK SİNİRİ BLOKE EDEN İNTERSKALEN BLOK AKUT SOLUNUM YETMEZLİĞİ YAPAR — DİSTAL BLOK SEÇ! 4) SARKOİDOZDA GİZLİ KARDİYAK TUTULUM (ANİ TAM AV BLOK / VT) VE LARİNGEAL TUTULUMU, ROMATOİD ARTRİTTE SERVİKAL İNSTABİLİTEYİ, SKLERODERMADA MİKROSTOMİ VE GÖRH’Ü PREOPERATİF MUTLAKA TARA! 5) GRUP 3 PH’DE SİSTEMİK PULMONER VAZODİLATÖR (SİLDENAFİL / iNO) HPV’Yİ KIRIP HİPOKSEMİYİ DERİNLEŞTİREBİLİR!',
  },
  cockpitHighlights: [
    {
      label: 'Fizyolojik İmza',
      value: 'FVC ↓ · FRC ↓ · DLCO ↓↓',
      detail: 'Normal/yüksek FEV₁/FVC (restriktif). Düşük FRC nedeniyle indüksiyonda saniyeler içinde derin desatürasyon!',
      tone: 'indigo',
    },
    {
      label: '#1 Ölümcül Komplikasyon',
      value: 'Post-Op AE-IPF (%50–80+ Mort.)',
      detail: 'Tetikler: Yüksek VT/ΔP, yüksek FiO₂ (ROS), aşırı sıvı, OLV ve aspirasyon. Mümkünse rejyonal anestezi!',
      tone: 'rose',
    },
    {
      label: 'ARDS’den Kritik Fark',
      value: 'PEEP 4–6 cmH₂O · En Düşük FiO₂',
      detail: 'Fibrotik akciğer açılmaz! Yüksek PEEP barotravma + RV yükü yapar. Bleomisin öyküsünde SpO₂ %88–92!',
      tone: 'amber',
    },
    {
      label: 'Eşlik Eden Sistemik Tuzaklar',
      value: 'Grup 3 PH · Nintedanib · CTD',
      detail: 'İleri İAH’de %30–50 Grup 3 PH · Nintedanib: yara/kanama riski · Sarkoidoz: AV blok · Skleroderma: zor hava yolu.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Restriktif Mekanik ve Difüzyon Kısıtlaması (KOAH’ın Tam Tersi): İnterstisyel fibrozis akciğer elastik geri çekilimini aşırı artırır ve kompliyansı sert biçimde düşürür. Tüm akciğer hacimleri (TLC, FVC, FRC) azalır; ancak hava yolları fibrotik traksiyonla açık tutulduğu için FEV₁/FVC oranı normal veya artmıştır (≥ %70–80). Kalınlaşmış alveolokapiller membran ve kapiller yatak kaybı nedeniyle DLCO erken ve şiddetli düşer — istirahatte normal SpO₂ olsa bile hafif eforda veya taşikardide kapiller geçiş süresi kısaldığı için hızla desatürasyon gelişir.',
    'Postoperatif Akut Alevlenme (AE-ILD / AE-IPF) Biyolojisi: Cerrahi travma, genel anestezi, mekanik ventilasyonun aşırı germe stresi (yüksek VT / yüksek PEEP), yüksek FiO₂ kaynaklı reaktif oksijen radikalleri (ROS), aşırı kristaloid yükü ve gizli gastroözofageal reflü (IPF hastalarının %80–90’ında GÖRH!) kronik fibrotik zemin üzerinde akut diffüz alveoler hasar (DAD) patlamasını tetikler. Özellikle UIP/bal peteği paterninde mortalite %50–80’i aşar.',
    'Grup 3 Pulmoner Hipertansiyon (PH) ve Sağ Ventrikül Yükü: İleri İAH hastalarının %30–50’sinde alveoler hipoksi (HPV) ve fibrotik kapiller damar yıkımına bağlı pre-kapiller Grup 3 PH gelişir. Yüksek PEEP, hiperkapni, asidoz veya N₂O sağ ventrikül ard yükünü hızla artırıp sağ ventrikül yetmezliğine yol açar; öte yandan sistemik pulmoner vazodilatörler HPV’yi bozarak V/Q uyumsuzluğunu ve hipoksemiyi ağırlaştırabilir.',
    'Alt Tipe Özgü Sistemik Anestezi Riskleri: Sistemik sklerozda (skleroderma) mikrostomi, kısıtlı boyun ekstansiyonu, ağır GÖRH/aspirasyon ve Raynaud (arteriyel kateterde distal iskemi riski!); Romatoid Artritte atlantoaksiyal subluksasyon ve krikoaritenoid artrit; Sarkoidozda kardiyak iletim bloğu/VT (%5–25), supraglottik laringeal ödem ve hiperkalsemi; Bleomisin/Amiodaron/ICI öyküsünde ise oksijen ve sıvıya aşırı duyarlı latent akciğer hasarı mevcuttur.',
  ],
  severityClassification: {
    title: 'İAH (ILD) Klinik Alt Tipleri ve Perioperatif Risk Katmanlaması',
    rows: [
      {
        stage: '1. İdiyopatik Pulmoner Fibrozis (IPF — UIP Paterni) ve Progresif Pulmoner Fibrozis (PPF)',
        criteria:
          'Toraks BT’de baziler/subplevral bal peteği görünümü (honeycombing) + traksiyon bronşektazisi; yaşlı/erkek baskın; FVC ve DLCO hızla düşer; yüksek GÖRH (%80–90) ve antifibrotik (Nintedanib / Pirfenidon) kullanımı',
        anestheticImplication:
          'EN YÜKSEK POST-OP AE-IPF RİSKİ! Elektif cerrahi endikasyonu sıkı sorgulanır (DLCO < %40 veya FVC < %50 yüksek mortalite). Rejyonal anestezi 1. tercih; genel anestezide VT 5–6 mL/kg PBW, düşük PEEP (4–6), düşük FiO₂, kısıtlayıcı sıvı; Nintedanib kesimi Göğüs+Cerrahi ile planlanır.',
      },
      {
        stage: '2. Bağ Dokusu Hastalığı İlişkili İAH (CTD-ILD — Skleroderma, RA, Miyozit, SLE)',
        criteria:
          'Çoğunlukla NSIP (bazen RA’da UIP!) paterni; ek olarak eklem, özofagus, kalp, böbrek veya solunum kası tutulumu + kronik steroid / immünsüpresif tedavi',
        anestheticImplication:
          'Skleroderma: zor hava yolu + tam dolu mide/RSI + sıcak ameliyathane/arteriyel hat dikkat! RA: servikal fleksiyon-ekstansiyon grafisi + video laringoskopi! Miyozit: NMB’ye aşırı duyarlılık (kantitatif TOF + Sugammadeks)! Kronik steroidde stres doz Hidrokortizon!',
      },
      {
        stage: '3. Sarkoidoz (Granülomatöz İAH — Çoklu Sistem Tutulumu)',
        criteria:
          'Bilateral hiler LAP ± parankimal nodüller/fibrozis; kardiyak sarkoidoz (AV blok, VT, KMP), laringeal/epiglottik granülomlar, hiperkalsemi (1α-hidroksilaz) ve nörosarkoidoz',
        anestheticImplication:
          'Pre-op mutlaka 12 derivasyonlu EKG, EKO (şüphede Holter/Kardiyak MR) ve serum Ca²⁺ bak! Ses kısıklığı/stridor varsa nazofaringoskopi ile laringeal tutulumu dışla (küçük çaplı ETT hazır!); kardiyak tutulumda defibrilatör/pacing pedleri hazır!',
      },
      {
        stage: '4. İlaç ve Radyoterapi Kaynaklı İAH (Bleomisin · Amiodaron · ICI · Metotreksat)',
        criteria:
          'Geçmiş veya güncel Bleomisin (testis/lenfoma), Amiodaron, Metotreksat, Nitrofurantoin, immün kontrol noktası inhibitörü (Nivolumab / Pembrolizumab) veya torasik radyoterapi maruziyeti',
        anestheticImplication:
          'BLEOMİSİN ÖYKÜSÜ (ÖMÜR BOYU UYARI!): Mümkün olan en düşük FiO₂ (hedef SpO₂ %88–92, gereksiz %100 preoksijenasyonu kısa tut!) + sıkı sıvı kısıtlaması! Aktif ICI pnömonitinde elektif cerrahi ertelenir ve steroid tedavisi koordine edilir.',
      },
      {
        stage: '5. İleri Evre İAH + Grup 3 Pulmoner Hipertansiyon (DLCO < %40 · Ev O₂ Bağımlı)',
        criteria:
          'İstirahatte veya hafif eforda hipoksemi (ev O₂), 6DYT desatürasyonu, EKO’da TAPSE < 17 mm / sPAP > 40–50 mmHg, ağır restriktif bozukluk (FVC < %50)',
        anestheticImplication:
          'EKSTREM PERİOPERATİF RİSK! Günübirlik cerrahi kesinlikle yasaktır. Tüm elektif cerrahiler multidisipliner konseyde yeniden değerlendirilir; zorunlu vakalarda rejyonal anestezi veya invaziv arter + RV korumalı genel anestezi + post-op YBÜ zorunludur.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Genel Anesteziden Kaçınabiliyorsan Rejyonal / Lokal Anesteziyi 1. Tercih Yap — Ancak İnterskalen Bloktan Kaçın!',
      content:
        'Mekanik ventilasyon ve endotrakeal entübasyon postoperatif AE-ILD’nin en güçlü tetikleyicilerindendir; bu nedenle uygun her cerrahide periferik sinir bloğu, lokal anestezi veya dikkatli nöraksiyel teknik genel anesteziye açıkça üstündür. Kritik uyarı: İpsilateral frenik siniri neredeyse %100 bloke ederek FVC’yi %25–30 düşüren interskalen brakiyal pleksus bloğu ileri İAH’de akut solunum yetmezliği yapar — supraklaviküler (USG’li düşük hacim), infraklaviküler veya aksiller blok seç!',
    },
    {
      number: 2,
      title: 'Fibrotik Akciğer Açılmaz: Düşük VT (5–6 mL/kg PBW), Yüksek Solunum Hızı ve Düşük–Orta PEEP (4–6 cmH₂O)!',
      content:
        'ARDS’nin aksine fibrotik İAH akciğeri sert ve “açılamaz” (non-recruitable) yapıdadır. Yüksek PEEP (> 8–10 cmH₂O) fibrotik bölmeleri açmaz; sağlam kalan alveolleri aşırı gererek pnömotoraks/barotravma yapar ve Grup 3 PH’de sağ ventrikülü ezer! VT 5–6 mL/kg PBW, Pplato < 28–30 cmH₂O, ΔP < 15 cmH₂O, PEEP 4–6 cmH₂O ve daha yüksek solunum hızı (14–20/dk — hızlı elastik ekspirasyon nedeniyle oto-PEEP nadir!) kullan.',
    },
    {
      number: 3,
      title: 'Hiperoksiden Kaçın — Özellikle Bleomisin Öyküsünde En Düşük Güvenli FiO₂ (SpO₂ %88–92)!',
      content:
        'Yüksek FiO₂ (> %60) serbest oksijen radikalleri (ROS) üreterek hem IPF/PPF’de postoperatif AE-ILD’yi hem de geçmişte Bleomisin almış hastalarda yıllar sonra bile ölümcül interstisyel fibrozis / ARDS’yi tetikler! İdamede İAH için SpO₂ %90–94 (Bleomisin öyküsünde kesinlikle %88–92!) sağlayacak en düşük FiO₂’yi titre et; N₂O kullanma!',
    },
    {
      number: 4,
      title: 'Sıkı Hedefe Yönelik Kısıtlayıcı Sıvı Yönetimi ve GÖRH / Aspirasyon Koruması Uygula',
      content:
        'İAH’de hasarlı alveolokapiller yatak aşırı kristaloidi hızla interstisyuma sızdırır ve gaz değişimini çökertir (özellikle Bleomisin ve torasik cerrahide pozitif sıvı dengesi AE-ILD’yi tetikler!). Ayrıca IPF hastalarının %80–90’ında ve sklerodermada ağır GÖRH/özofagus dismotilitesi bulunduğundan aspirasyon profilaksisi ve gerekirse RSI kritik önemdedir.',
    },
    {
      number: 5,
      title: 'Preoperatif DLCO, 6 Dakika Yürüme Desatürasyonu, EKO (Grup 3 PH) ve Alt Tip Sistemik Taramasını Tamamla',
      content:
        'İstirahatte SpO₂ %96 olan bir İAH hastası ameliyat masasında ağır gizli fizyolojik rezervsizlik taşıyabilir: SFT’de DLCO (< %40 yüksek risk!) ve FVC (< %50), efor desatürasyonu, EKO’da sağ ventrikül/Grup 3 PH, Sarkoidozda EKG/kardiyak tutulum + Ca²⁺ + laringeal muayene, Romatoid Artritte servikal instabilite mutlaka preoperatif netleştirilmelidir.',
    },
    {
      number: 6,
      title: 'Antifibrotikler (Nintedanib vs Pirfenidon) ve Kronik Steroidleri Göğüs + Cerrahi Ekibiyle Koordine Et',
      content:
        'Nintedanib (VEGF/PDGF/FGF inhibitörü) yara iyileşmesinde gecikme ve kanama riski taşıdığından elektif majör cerrahiden genellikle ~1 hafta önce kesilmesi ve yara iyileşince yeniden başlanması Göğüs Hastalıkları ve Cerrahi ekibiyle kararlaştırılır (Pirfenidon genellikle sürdürülebilir). Kronik steroid alan CTD-ILD / sarkoidoz / HP hastalarında stres doz IV Hidrokortizon unutulmamalıdır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Oksijenasyon (SpO₂ ve FiO₂ Dengesi)',
      direction: 'stable',
      target: 'Genel İAH: SpO₂ %90–94 · Bleomisin Öyküsü: SpO₂ %88–92 (en düşük FiO₂!)',
      rationale:
        'Hipoksi Grup 3 PH’yi ve sağ ventrikülü çökertir; buna karşılık gereksiz hiperoksi (FiO₂ > %60) ROS aracılı AE-ILD ve Bleomisin pulmoner toksisitesini tetikler.',
    },
    {
      parameter: 'Ventilasyon Mekanikleri (VT · PEEP · Pplato · ΔP)',
      direction: 'down',
      target: 'VT 5–6 mL/kg PBW · PEEP 4–6 cmH₂O (nadiren > 8) · Pplato < 28–30 · ΔP < 15 cmH₂O',
      rationale:
        'Düşük kompliyanslı ve açılamayan fibrotik akciğerde barotravma, pnömotoraks ve sağ ventrikül ard yük artışını önler.',
    },
    {
      parameter: 'Sistemik OAB ve Sağ Ventrikül Perfüzyonu (Grup 3 PH)',
      direction: 'up',
      target: 'OAB ≥ mPAP (en az ≥ 65–70 mmHg · Noradrenalin / Vazopressin 1. basamak)',
      rationale:
        'İleri İAH’de %30–50 oranında eşlik eden Grup 3 PH’de sistemik hipotansiyon sağ koroner perfüzyonu hızla bozar.',
    },
    {
      parameter: 'Sıvı Dengesi',
      direction: 'down',
      target: 'Sıkı hedefe yönelik kısıtlayıcı övolemi (sıfır denge — aşırı kristaloid ✕)',
      rationale:
        'Pozitif sıvı dengesi hem interstisyel ödemi hem de postoperatif AE-ILD riskini doğrudan artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Bleomisin Öyküsünde (Geçmişte Alınmış Olsa Bile!) Yüksek FiO₂ (> %30–40) ve Aşırı Kristaloid',
        detail:
          'Bleomisin alveolar serbest oksijen radikali hasarına ömür boyu duyarlılık bırakır; intraoperatif yüksek FiO₂ ve aşırı sıvı yükü günler içinde ölümcül pulmoner fibrozis / ARDS tetikler.',
        alternative: 'Hedef SpO₂ %88–92 olacak en düşük FiO₂ + kısıtlayıcı dengeli sıvı (gereğinde kolloid/vazopressör).',
      },
      {
        agent: 'Yüksek PEEP (> 8–10 cmH₂O), Agresif Recruitment Manevraları ve Yüksek Tidal Volüm (> 8 mL/kg PBW)',
        detail:
          'Fibrotik akciğer açılmaz; yüksek PEEP ve recruitment sağlam alveollerde barotravma/pnömotoraks, AE-ILD ve Grup 3 PH’de sağ ventrikül çöküşü yaratır.',
        alternative: 'VT 5–6 mL/kg PBW, PEEP 4–6 cmH₂O, Pplato < 28–30 cmH₂O ve ΔP < 15 cmH₂O.',
      },
      {
        agent: 'İleri İAH’de İnterskalen Brakiyal Pleksus Bloğu (ve İki Taraflı Frenik Riskli Bloklar)',
        detail:
          'İpsilateral hemidiyafram paralizisi (neredeyse %100) zaten kısıtlı olan FVC ve FRC’yi %25–30 daha düşürerek akut solunum yetmezliğine yol açar.',
        alternative: 'USG eşliğinde aksiller, infraklaviküler veya diyafram koruyucu distal bloklar.',
      },
      {
        agent: 'Azot Protoksit (N₂O)',
        detail:
          'Pulmoner vasküler direnci artırır (Grup 3 PH!), FiO₂ titrasyonunu bozar ve bal peteği kistleri / subplevral büllerde pnömotoraks riskini artırır.',
        alternative: 'O₂ / hava karışımı + Sevofluran veya Propofol TIVA.',
      },
      {
        agent: 'Grup 3 PH’de (İAH İlişkili) Ampirik Sistemik Pulmoner Vazodilatörler (Sildenafil / Bosentan / Riosiguat)',
        detail:
          'ESC/ERS 2022: İAH’de sistemik vazodilatörler (özellikle Riosiguat ve Ambrisentan — zararlı/kontrendike!) hipoksik pulmoner vazokonstriksiyonu (HPV) kırarak kötü ventile fibrotik bölgelere kan akımını artırır ve hipoksemiyi derinleştirir (yalnızca seçilmiş İAH-PH hastalarında inhale Treprostinil — INCREASE çalışması — uzman kontrolünde kullanılır).',
        alternative: 'Optimal oksijenasyon (hipoksiyi önle!), düşük PEEP, normokapni ve RV perfüzyon desteği.',
      },
    ],
    caution: [
      {
        agent: 'Nintedanib (Ofev® — Antifibrotik Tirozin Kinaz / VEGF İnhibitörü)',
        detail:
          'VEGF yolak inhibisyonu nedeniyle cerrahi yara iyileşmesini bozabilir ve perioperatif kanama/tromboz riskini artırabilir; elektif majör cerrahiden genellikle ~1 hafta önce ara verilmesi Göğüs + Cerrahi ekibiyle kararlaştırılır (küçük yüzeyel işlemlerde devam edilebilir).',
      },
      {
        agent: 'Nöromusküler Blokerler (Özellikle Polimiyozit/Dermatomiyozit İlişkili İAH’de)',
        detail:
          'Solunum kası güçsüzlüğü ve azalmış solunum rezervi nedeniyle hafif rezidüel NMB bile ciddi postoperatif hipoventilasyon yapar — mutlaka kantitatif TOFR ≥ 0,95 ve Sugammadeks ile tam derlenme sağla!',
      },
      {
        agent: 'Sistemik Sklerozda (Skleroderma) Radyal Arter Kateteri ve Soğuk Ameliyathane',
        detail:
          'Ağır Raynaud fenomeni ve dijital vaskülopati nedeniyle soğuk ortam ve tekrarlayan radyal arter girişimleri parmak iskemisi/nekrozuna yol açabilir — ameliyathaneyi ısıt, mümkünse USG ile tek geçiş veya alternatif arteriyel bölge değerlendir.',
      },
      {
        agent: 'Opioid ve Benzodiazepin Sedasyonu',
        detail:
          'Yüksek solunum işi ve düşük FRC nedeniyle solunum merkezinin baskılanması hızla hiperkapni ve hipoksemiye yol açar — opioid koruyucu multimodal analjezi uygula.',
      },
    ],
    preferred: [
      {
        agent: 'Periferik Sinir Blokları (Frenik Koruyucu) ve Kontrollü Nöraksiyel Anestezi',
        detail:
          'Genel anestezi ve pozitif basınçlı ventilasyonun tetiklediği postoperatif AE-ILD riskini en aza indirir (ağır Grup 3 PH varsa tek-doz spinal yerine yavaş titre epidural!).',
      },
      {
        agent: 'Kısa Etkili Titre Anestezikler (Propofol / Sevofluran + Remifentanil / Deksmedetomidin)',
        detail:
          'Hızlı derlenme, minimal postoperatif solunum depresyonu ve sakin ekstübasyon sağlar.',
      },
      {
        agent: 'Sugammadeks (Kantitatif TOFR ≥ 0,95)',
        detail:
          'Kısıtlı solunum rezervli hastada rezidüel nöromusküler bloğu kesin olarak önler.',
      },
      {
        agent: 'İnhale Treprostinil (Yalnızca Reçeteli İAH-PH Hastasında — INCREASE Çalışması)',
        detail:
          'Sistemik vazodilatörlerin aksine yalnızca iyi ventile alveollere ulaşarak V/Q uyumunu bozmadan PVR’yi düşürür — hastanın reçeteli tedavisi perioperatif dönemde Göğüs/PH ekibiyle sürdürülür.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Nintedanib (Ofev® — IPF / PPF Antifibrotik)',
        action: 'individualize',
        actionLabel: 'GÖĞÜS + CERRAHİ ORTAK KARARI (MAJÖR CERRAHİDE ~1 HAFTA ARA DEĞERLENDİR)',
        timing:
          'VEGF inhibisyonu nedeniyle yara iyileşmesi/kanama riskine karşı majör elektif cerrahide genellikle 5–7 gün önce kesilir ve yara iyileşmesi tamamlanınca (post-op 2–4 hafta) yeniden başlanır.',
        rationale: 'Anastomoz kaçağı, yara ayrışması ve perioperatif kanama riskini azaltmak içindir.',
      },
      {
        drugClass: 'Pirfenidon (Esbriet® — IPF Antifibrotik)',
        action: 'continue',
        actionLabel: 'GENELLİKLE DEVAM ET (GİS TOLERANSINA VE CYP1A2’YE DİKKAT)',
        timing: 'Ameliyat sabahı küçük bir yudum suyla alınabilir; oral alım başlayınca sürdürülür.',
        rationale: 'Nintedanib gibi belirgin VEGF ilişkili yara/kanama riski yoktur; akut alevlenmeye karşı koruyucu potansiyeli vardır.',
      },
      {
        drugClass: 'Sistemik Kortikosteroidler (Prednizon / Metilprednizolon — CTD-ILD, Sarkoidoz, HP)',
        action: 'stress_dose',
        actionLabel: 'KESME — CERRAHİ STRESE GÖRE STRES DOZ HİDROKORTİZON EKLE',
        timing: '≥ 3 hafta ve ≥ 5–20 mg/gün Prednizon eşdeğeri kullananlarda majör/orta cerrahide indüksiyonda 50–100 mg IV Hidrokortizon planlanır.',
        rationale: 'HPA ekseni supresyonuna bağlı perioperatif adrenal krizi önler.',
      },
      {
        drugClass: 'İmmünsüpresifler (Mikofenolat Mofetil, Azatiyoprin, Metotreksat, Takrolimus)',
        action: 'individualize',
        actionLabel: 'ROMATOLOJİ / GÖĞÜS İLE KOORDİNE ET · CBC VE KCFT KONTROL ET',
        timing: 'Çoğu non-biyolojik ajan stabil hastada sürdürülür veya enfeksiyon riski yüksek majör cerrahide kısa ara verilir; pre-op sitopeni ve hepatotoksisite kontrol edilir.',
        rationale: 'Altta yatan CTD-ILD alevlenmesini önlerken postoperatif enfeksiyon riskini dengeler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif İAH Akut Alevlenmesi (AE-ILD / AE-IPF) veya Aktif İlaç Pnömoniti (ICI / Amiodaron / Bleomisin)',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF CERRAHİLERİ KESİNLİKLE ERTELE',
      detail:
        'Aktif AE-ILD’de cerrahi mortalite %50–80+ düzeyindedir; yalnızca yaşam kurtarıcı acil cerrahiler YBÜ destekli yürütülür.',
    },
    {
      condition: 'Son 3–6 Ayda Hızlı İlerleyen PPF / IPF (FVC > %10 veya DLCO > %15 Düşüş), Yeni O₂ Gereksinimi veya Dekompanse Grup 3 PH',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · GÖĞÜS & KARDİYOLOJİ OPTİMİZASYONU',
      detail:
        'Hastalığın stabilizasyonu, sağ ventrikül optimizasyonu ve elektif cerrahi fayda/zarar oranının multidisipliner konseyde yeniden değerlendirilmesi şarttır.',
    },
    {
      condition: 'Stabil Hafif–Orta İAH (FVC > %50–60, DLCO > %40, Sağ Ventrikül Korunmuş, Aktif Alevlenme Yok)',
      decision: 'proceed',
      decisionLabel: 'İAH KORUYUCU PROTOKOLLE İLERLENEBİLİR',
      detail:
        'Rejyonal anestezi önceliği, genel anestezide düşük VT / düşük PEEP / düşük FiO₂ / kısıtlayıcı sıvı ve postoperatif yakın oksijenasyon izlemiyle yapılabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Alt Tip ve İlaç Geçmişini Netleştir: IPF/PPF mi, CTD-ILD (Skleroderma, RA, miyozit) mi, Sarkoidoz mu, HP mi, yoksa geçmişte Bleomisin / Amiodaron / ICI / radyoterapi maruziyeti var mı? Antifibrotik (Nintedanib / Pirfenidon) ve kronik steroid dozunu kaydet.',
        'Solunum ve Sistemik Muayene: Bazal istirahat ve yürüme SpO₂, bibaziler ince “velkro” raller, çomak parmak, sağ kalp yetmezliği bulguları (JVD, ödem); Sklerodermada ağız açıklığı/boyun ekstansiyonu/Raynaud; RA’da servikal ağrı/nörolojik defisit; Sarkoidozda ses kısıklığı/senkop/çarpıntı sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'SFT ve DLCO (En Kritik Risk Belirteci): FVC (< %50 yüksek risk), TLC ve özellikle DLCO (< %40 ciddi perioperatif mortalite ve AE-ILD göstergesi!).',
        '6 Dakika Yürüme Testi (6DYT) ve AKG: İstirahat SpO₂ normal olsa bile eforda SpO₂ < %88’e düşüş gizli rezervsizliği gösterir; ağır İAH’de bazal AKG (PaO₂, PaCO₂).',
        'Yüksek Çözünürlüklü Toraks BT (HRCT) ve EKO: UIP/bal peteği paterni (en yüksek AE-ILD riski!) varlığı ve EKO’da Grup 3 PH / sağ ventrikül fonksiyonu (TAPSE, sPAP).',
        'Alt Tipe Özel Tetkikler: Sarkoidozda 12 derivasyonlu EKG (AV blok!), serum Ca²⁺ ve gerekirse Holter/Kardiyak MR; RA’da servikal fleksiyon-ekstansiyon grafisi; immünsüpresif kullananlarda CBC, KCFT, böbrek fonksiyonları.',
      ],
      optimizationAndConsults: [
        'Göğüs Hastalıkları konsültasyonu (antifibrotik / Nintedanib kesim kararı, steroid planı, post-op takip); orta–ağır İAH ve tüm torasik/majör abdominal cerrahilerde postoperatif YBÜ / ara YBÜ yatağı önceden planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih: Lokal veya frenik siniri koruyan periferik sinir bloğu (interskalen blok ✕!) ya da yavaş titre epidural/rejyonal teknik.',
        'Genel Anestezi Gerekiyorsa: Kısa etkili ajanlar (Propofol veya Sevofluran + Remifentanil / Deksmedetomidin), N₂O kesinlikle kullanılmaz; ağır GÖRH (IPF / Skleroderma) varsa RSI ile kaflı ETT.',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörüne ek: Orta–ağır İAH, Grup 3 PH veya majör cerrahide invaziv arteriyel kateter (seri AKG ve OAB takibi — Sklerodermada Raynaud nedeniyle sıcak ortam ve dikkatli kanülasyon!), sürekli spirometri (Pplato, ΔP, kompliyans), kantitatif TOF monitörü, sıcaklık probu (normotermi!).',
      ],
      airwayManagement: [
        'Hızlı Desatürasyon Uyarısı: Düşük FRC ve DLCO nedeniyle apne toleransı çok kısadır — baş 20–30° yukarıda etkin preoksijenasyon (Bleomisin öyküsünde gereksiz uzun %100 O₂ yerine hedefe yönelik kısa preoksijenasyon ve entübasyon sonrası FiO₂’yi hemen düşür!).',
        'Alt Tip Hava Yolu Hazırlığı: Video laringoskopi ve küçük çaplı ETT hazır (Skleroderma mikrostomisi, RA servikal instabilitesi, Sarkoidoz laringeal tutulumu!).',
      ],
      ventilationFluidPosition: [
        'İAH’ye Özel Akciğer Koruyucu Ventilasyon: VT 5–6 mL/kg PBW, daha yüksek solunum hızı (14–20/dk), Pplato < 28–30 cmH₂O, ΔP < 15 cmH₂O, DÜŞÜK–ORTA PEEP (4–6 cmH₂O; > 8–10 cmH₂O PEEP’ten ve yüksek basınçlı recruitment manevralarından kaçın!) ve hedef SpO₂ %90–94 (Bleomisin: %88–92) sağlayan en düşük FiO₂.',
        'Tek Akciğer Ventilasyonu (OLV — Göğüs Cerrahisi): OLV süresi mümkün olan en kısa tutulur (VT 4–5 mL/kg PBW, Pplato < 25–28 cmH₂O, düşük FiO₂, sıfır sıvı dengesi) — çünkü torasik cerrahi AE-IPF’nin bir numaralı tetikleyicisidir!',
        'Sıvı Yönetimi: Kısıtlayıcı hedefe yönelik övolemi; hipotansiyonda fazla kristaloid yerine vazopressör (Noradrenalin / Fenilefrin / Vazopressin) tercih edilir.',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOFR ≥ 0,95 (Sugammadeks ile), normotermi, tam uyanık ve baş 30–45° yukarıda ekstübasyon; ekstübasyon sonrası gereksiz %100 O₂ yerine hedef SpO₂’ye göre titre nazal O₂ veya erken HFNC/CPAP.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta–ağır İAH, Grup 3 PH veya majör cerrahi sonrası en az 24–48 saat YBÜ / ara YBÜ’de sürekli SpO₂, solunum hızı, telemetri (Sarkoidozda AV blok!) ve sıkı sıvı dengesi izlemi yapılır (ileri İAH’de günübirlik cerrahi yapılmaz).',
      ],
      analgesiaStrategy: [
        'Opioid koruyucu multimodal analjezi (Parasetamol, frenik koruyucu rejyonal blok/kateter); ağır opioid sedasyonundan ve benzodiazepinlerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif AE-ILD Uyanıklığı (İlk 3–30 Gün): Taburculuk sonrası bile ilk 2–4 hafta içinde yeni/artan dispne, hipoksemi ve yaygın buzlu cam opasiteleri gelişirse derhal AE-ILD (akut alevlenme) açısından Göğüs Hastalıkları / YBÜ değerlendirmesi gerekir! Nintedanib yara iyileşmesi tamamlanınca Göğüs onayıyla yeniden başlatılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ild-postop-ae-ipf-prevention',
      title: 'Postoperatif İAH Akut Alevlenmesi (AE-ILD / AE-IPF): Neden Olur, Nasıl Önlenir ve Yönetilir?',
      badge: 'Mortalite %50–80+ · Kritik',
      tone: 'rose',
      items: [
        'Klinik Tablo (Genellikle Post-Op 2.–14. Gün): Ameliyattan günler sonra hızla ilerleyen hipoksemi, takipne ve Toraks BT’de eski fibrotik zemin üzerinde yeni yaygın iki taraflı buzlu cam opasiteleri / konsolidasyon (enfeksiyon, kalp yetersizliği ve PTE dışlandıktan sonra AE-ILD tanısı konur!).',
        'En Güçlü Önlenebilir Ameliyathane Tetikleyicileri: (1) Yüksek intraoperatif FiO₂ (hiperoksi / ROS), (2) Yüksek tidal hacim, yüksek ΔP veya yüksek PEEP (> 8–10 cmH₂O) kaynaklı mekanik stres, (3) Aşırı intraoperatif sıvı yüklemesi, (4) Uzun OLV/cerrahi süresi ve (5) Gizli gastrik mikroaspirasyon.',
        'AE-ILD Tedavi İlkeleri: İlk adımda enfeksiyon (viral/bakteriyel — ampirik geniş spektrumlu antibiyotik başlanır), PTE ve kardiyojenik ödem dışlanır; yüksek doz sistemik kortikosteroid (örn. pulse IV Metilprednizolon 500–1000 mg/gün × 3 gün veya 1–2 mg/kg/gün — sınırlı kanıtla klinik standart) + HFNC / NIV desteği uygulanır. İleri IPF akut alevlenmesinde invaziv mekanik ventilasyonun hastane içi mortalitesi > %80–90’dır — entübasyon kararı erken dönemde akciğer nakli adaylığı ve hasta/aile hedefleriyle birlikte verilmelidir.',
      ],
    },
    {
      id: 'ild-bleomycin-oxygen-rule',
      title: 'Anestezinin Klasik Ömür Boyu Kuralı: Bleomisin Maruziyeti ve Oksijen Toksisitesi',
      badge: 'Ömür Boyu Uyarı · SpO₂ %88–92',
      tone: 'amber',
      items: [
        'Kimler Risk Altında?: Testis kanseri (BEP protokolü), Hodgkin lenfoma (ABVD) veya germ hücreli tümör nedeniyle geçmişte (son 6–12 ayda risk en yüksek, ancak ömür boyu dikkat!) Bleomisin almış hastalar — özellikle kümülatif doz > 300–400 ünite, yaş > 40, böbrek yetmezliği (Bleomisin renal atılır!) veya torasik radyoterapi öyküsü varsa.',
        'Mekanizma: Akciğer dokusunda Bleomisin’i inaktive eden Bleomisin hidrolaz enzimi çok düşüktür; ilaç endotel ve alveoler hücrelerde demirle şelat oluşturup yüksek FiO₂ varlığında yoğun serbest oksijen radikalleri (ROS) üreterek fulminan fibrozis ve ARDS başlatır.',
        '4 Pratik Anestezi Kuralı: (1) Hedef SpO₂ %88–92 olacak şekilde mümkün olan en düşük FiO₂ (ideal ≤ %30, mecbur kalmadıkça > %40’a çıkma!); (2) Gereksiz uzun %100 O₂ preoksijenasyonu ve ekstübasyonda rutin %100 O₂’den kaçın; (3) Sıkı sıvı kısıtlaması (aşırı kristaloid toksisiteyi katlar!); (4) İdrar çıkışını ve böbrek fonksiyonunu koru.',
      ],
    },
    {
      id: 'ild-ctd-sarcoid-checklist',
      title: 'Alt Tip Özel Tuzakları: Skleroderma, Romatoid Artrit ve Sarkoidoz',
      badge: 'Sistemik İAH Tuzakları',
      tone: 'sky',
      items: [
        'Sistemik Skleroz (Skleroderma): Sınırlı ağız açıklığı (mikrostomi), gergin boyun cildi ve oral telenjiektaziler (kanama!) → uyanık fiberoptik / video laringoskopi hazırlığı; şiddetli özofagus dismotilitesi → RSI; ağır Raynaud → sıcak oda + vazokonstriksiyondan kaçınma + radyal arter kateterinde dikkat; yüksek Grup 1 PAH + renal kriz (yüksek doz steroidden kaçın!) riski.',
        'Romatoid Artrit (RA-ILD): UIP paterniyle yüksek AE-ILD riskine ek olarak atlantoaksiyal subluksasyon (pre-op servikal grafi + nötral boyun video laringoskopi!) ve krikoaritenoid eklem artriti (ses kısıklığı, dar glottis → küçük çaplı ETT!).',
        'Sarkoidoz: Sessiz kardiyak sarkoidoz (ani tam AV blok, ventriküler taşikardi, ani kardiyak ölüm!) pre-op mutlaka EKG/EKO ile taranmalıdır; supraglottik/laringeal granülomlar beklenmedik zor hava yolu yapabilir; granülomların D vitamini aktivasyonu nedeniyle pre-op hiperkalsemi (serum Ca²⁺) kontrol edilmelidir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / Postoperatif İAH Akut Desatürasyon, Barotravma ve AE-ILD / Grup 3 PH Krizi',
    subtitle: 'Ani Hipoksemi, Yüksek Hava Yolu Basıncı veya Sağ Ventrikül Çöküşünde İlk 60 Saniye',
    triggers: [
      'Fibrotik akciğerde yüksek PEEP (> 8–10 cmH₂O) veya yüksek VT sonrası spontan pnömotoraks (barotravma)',
      'Hipoksi / hiperkapni / asidoz / aşırı PEEP ile tetiklenen akut Grup 3 PH ve sağ ventrikül yetmezliği',
      'Postoperatif ilk 2–14 günde fulminan İAH akut alevlenmesi (AE-ILD / AE-IPF) veya Bleomisin oksijen toksisitesi',
    ],
    recognition: [
      'Ani SpO₂ düşüşü (< %88), sert yükselen tepe/plato basınçları (> 30–35 cmH₂O) ve ani hipotansiyon (tansiyon pnömotoraks veya RV yetmezliği!)',
      'Akciğer USG’de tek taraflı akciğer kayma (lung sliding) kaybı (pnömotoraks) veya EKO’da dilate sağ ventrikül + D-şekilli LV',
      'Postoperatif dönemde yeni yaygın bilateral B-çizgileri / BT’de yeni buzlu cam opasiteleri + derinleşen hipoksemi (AE-ILD)',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR · PNÖMOTORAKSI ANINDA DIŞLA VE OKSİJENİ KURTARICI DÜZEYE TİTRE ET: N₂O’yu kapat, akut yaşamı tehdit eden hipoksemide kısa süreli FiO₂ artırarak SpO₂ ≥ %90–92’yi toparla (stabilize olur olmaz — özellikle Bleomisinde — en düşük güvenli FiO₂’ye geri in!). Akciğerleri dinle ve USG ile tansiyon pnömotoraksı hemen dışla — varsa acil dekompresyon ve göğüs tüpü!',
      '2. PEEP’İ VE TİDAL HACMİ DÜŞÜR (FİBROTİK AKCİĞER KURALI!): Yüksek PEEP veriliyorsa 4–6 cmH₂O’ya indir, VT 5–6 mL/kg PBW ve Pplato < 28–30 cmH₂O koru; solunum hızını artırarak hiperkapnik asidozu (PVR ↑!) düzelt.',
      '3. SAĞ VENTRİKÜLÜ VE HEMODİNAMİYİ DESTEKLE: Hipotansiyonda fazla sıvı yükleme — Noradrenalin veya Vazopressin ile OAB ≥ mPAP (≥ 65–70 mmHg) sağla; Grup 3 PH’de sistemik pulmoner vazodilatör verme (V/Q ve hipoksemiyi bozar!).',
      '4. POSTOPERATİF AE-ILD YÖNETİMİ: Akut alevlenme şüphesinde acil Toraks BT / BT anjiyografi (PTE dışla!) + EKO + enfeksiyon paneli al; HFNC veya NIV başlat, ampirik geniş spektrumlu antibiyotik + Göğüs Hastalıkları / YBÜ ekibiyle yüksek doz IV Metilprednizolon protokolünü değerlendir.',
    ],
    portalEmergencyHref: '#arac=mechanical-ventilation&sub=oxygen-therapy',
    portalEmergencyLabel: 'Klinik Oksijen Tedavisi ve Bleomisin Modülünü Aç',
  },
  quickChecklist: [
    'İAH alt tipi (IPF/PPF · Skleroderma · RA · Sarkoidoz · Bleomisin/Amiodaron/ICI) ve son SFT/DLCO (< %40 yüksek risk!) ile HRCT incelendi',
    'Grup 3 PH / sağ ventrikül için EKO; Sarkoidozda EKG + Ca²⁺; RA’da servikal grafi; Sklerodermada zor hava yolu/GÖRH taraması tamamlandı',
    'Antifibrotik (Nintedanib kesim/devam kararı) ve kronik steroid (stres doz Hidrokortizon) planı Göğüs + Cerrahi ekibiyle netleştirildi',
    'Frenik koruyucu rejyonal anestezi önceliği değerlendirildi (ileri İAH’de interskalen blok ✕!)',
    'Genel anestezide VT 5–6 mL/kg PBW, düşük–orta PEEP (4–6 cmH₂O), en düşük güvenli FiO₂ (Bleomisin: SpO₂ %88–92), N₂O ✕ ve kısıtlayıcı sıvı planlandı',
    'Kantitatif TOFR ≥ 0,95 + Sugammadeks, postoperatif YBÜ / ara YBÜ izlemi ve 2–4 haftalık AE-ILD uyarı planı oluşturuldu',
  ],
  contextualLinks: [
    {
      label: 'Preoperatif Pulmoner Risk & SFT / DLCO Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-Op',
    },
    {
      label: 'Sarkoidoz (Kardiyak AV Blok · Laringeal · Hiperkalsemi)',
      href: '#arac=comorbidities&sub=sarcoidosis',
      badge: 'Komorbidite',
    },
    {
      label: 'Hipersensitivite Pnömoniti (HP · Üç Dansite · Hava Hapsi)',
      href: '#arac=comorbidities&sub=hypersensitivity-pneumonitis',
      badge: 'Komorbidite',
    },
    {
      label: 'Pulmoner Hipertansiyon (WHO Grup 3 PH ve RV Koruma)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'ARDS — Akciğer Koruyucu Ventilasyon (PEEP Farkı)',
      href: '#arac=comorbidities&sub=ards',
      badge: 'Komorbidite',
    },
    {
      label: 'Akut Solunum Yetmezliği (HFNC / NIV Yönetimi)',
      href: '#arac=comorbidities&sub=acute-respiratory-failure',
      badge: 'Komorbidite',
    },
    {
      label: 'Oksijen Tedavisi Modülü (Hiperoksi ve Bleomisin Güvenliği)',
      href: '#arac=mechanical-ventilation&sub=oxygen-therapy',
      badge: 'Solunum',
    },
    {
      label: 'Yatak Başı AKG Analizi (A–a Gradiyenti ve P/F Oranı)',
      href: '#arac=abg',
      badge: 'Araç',
    },
  ],
  references: [
    {
      citation:
        'Raghu G, Remy-Jardin M, Richeldi L, et al. Idiopathic Pulmonary Fibrosis (an Update) and Progressive Pulmonary Fibrosis in Adults: An Official ATS/ERS/JRS/ALAT Clinical Practice Guideline. Am J Respir Crit Care Med. 2022;205(9):e18-e47.',
      type: 'guideline',
      note: 'IPF ve Progresif Pulmoner Fibrozis (PPF) tanı kriterleri, UIP/bal peteği radyolojisi, Nintedanib ve Pirfenidon yönetimi.',
    },
    {
      citation:
        'Collard HR, Ryerson CJ, Corte TJ, et al. Acute Exacerbation of Idiopathic Pulmonary Fibrosis. An International Working Group Report. Am J Respir Crit Care Med. 2016;194(3):265-275 & Sato T, et al. Acute exacerbation of interstitial lung disease after pulmonary resection. J Thorac Cardiovasc Surg. 2014;147(5):1604-1611.',
      type: 'guideline',
      note: 'Postoperatif AE-IPF/AE-ILD tanı ölçütleri, cerrahi tetikleyiciler (hiperoksi, yüksek VT, sıvı yükü, OLV) ve yüksek mortalite riski.',
    },
    {
      citation:
        'Humbert M, Kovacs G, Hoeper MM, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension (Group 3 PH associated with ILD) & Waxman A, et al. Inhaled Treprostinil in Pulmonary Hypertension Due to Interstitial Lung Disease (INCREASE). N Engl J Med. 2021;384(4):325-334.',
      type: 'guideline',
      note: 'İAH ilişkili Grup 3 PH yönetimi, sistemik vazodilatörlerin V/Q kötüleştirme riski ve inhale Treprostinil kanıtı.',
    },
    {
      citation:
        'Crouser ED, Maier LA, Wilson KC, et al. Diagnosis and Detection of Sarcoidosis. An Official American Thoracic Society Clinical Practice Guideline. Am J Respir Crit Care Med. 2020;201(8):e26-e51.',
      type: 'guideline',
      note: 'Sarkoidozda kardiyak tutulum (AV blok/VT taraması), laringeal tutulum ve hiperkalsemi değerlendirmesi.',
    },
    {
      citation:
        'Carr ZJ, Yan L, Chavez-Duarte J, et al. Perioperative management of patients with idiopathic pulmonary fibrosis undergoing noncardiac surgery: a narrative review. Int J Gen Med. 2022;15:2087-2100 & Donat SM, Levy DA. Bleomycin associated pulmonary toxicity: is perioperative oxygen restriction necessary? J Urol. 1998;160(4):1347-1352.',
      type: 'trial',
      note: 'IPF’de düşük VT / düşük PEEP / düşük FiO₂ / kısıtlayıcı sıvı ve Bleomisin maruziyetinde perioperatif oksijen ve sıvı güvenliği.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Interstitial Lung Disease, Restrictive Lung Disease, Sarcoidosis & Bleomycin Toxicity.',
      type: 'textbook',
      note: 'Restriktif akciğer fizyolojisi, DLCO risk katmanlaması, CTD-ILD (Skleroderma, RA) ve perioperatif anestezi ilkeleri.',
    },
  ],
};
