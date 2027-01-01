import { ComorbidityDefinition } from '../../types/comorbidities';

export const hyperthyroidism: ComorbidityDefinition = {
  id: 'hyperthyroidism',
  name: 'Hipertiroidizm, Tiroid Fırtınası & Tiroidektomi (5-B Fırtına · Aspirin ✕ · Sempatomimetik ✕ · RLN / Boyun Hematomu & Guatr)',
  englishName: 'Hyperthyroidism, Thyroid Storm & Thyroidectomy Anesthesia',
  shortCode: 'Hipertiroidizm · Tiroid Fırtınası',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['kardiyovaskuler', 'solunum'],
  aliases: [
    'Hyperthyroidism',
    'Hipertiroidizm',
    'Hipertiroidi',
    'Tirotoksikoz',
    'Thyrotoxicosis',
    'Tiroid Fırtınası',
    'Thyroid Storm',
    'Burch-Wartofsky',
    'Graves Hastalığı',
    'Graves Disease',
    'Toksik Multinodüler Guatr',
    'Retrosternal Guatr',
    'Tiroidektomi',
    'Boyun Hematomu',
    'Rekürren Laringeal Sinir',
    'Tirotoksik Periyodik Paralizi',
  ],
  tags: [
    {
      label: 'Aşikar Hipertiroidide Elektif KESİN ERTELE (Ötiroidi Şart!) · Acilde: β-Bloker + PTU → ≥ 1 sa Sonra İyot + Steroid!',
      tone: 'rose',
    },
    {
      label: 'Tiroid Fırtınası (5-B · MH ile Karışır!): ASPİRİN / SALİSİLAT KESİN YASAK (Serbest T4 ↑) · Sempatomimetik ✕ (Fenilefrin!)',
      tone: 'amber',
    },
    {
      label: 'Tiroidektomi PACU Acili: Boyun Hematomu (Anında Dikişleri Aç!), Bilateral RLN Paralizisi, Akut ↓Ca²⁺ & Trakeomalazi!',
      tone: 'indigo',
    },
    {
      label: 'Graves Ekzoftalmus (Kornea Koru!) · Retrosternal Guatr (Zor Hava Yolu!) · NİMM/RLN (Kas Gevşetici ✕) · Myastenia Gravis?',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'ATA Hyperthyroidism Guidelines · Burch-Wartofsky · DAS Thyroidectomy · Stoelting’s 8e',
  summary:
    'Tiroid hormon fazlalığına bağlı hipermetabolik ve β-adrenerjik aşırı duyarlılık durumu olan hipertiroidizm (Graves hastalığı, toksik multinodüler guatr, toksik adenom, Amiodaron/ICI tiroiditi); taşikardi, hızlı ventrikül yanıtlı atriyal fibrilasyon, yüksek debili kalp yetersizliği, ekzoftalmus, retrosternal guatr kaynaklı trakeal bası ve cerrahi stresle tetiklenen ölümcül tiroid fırtınasına (mortalite %10–30) yol açar. Anestezi güvenliği; aşikar tirotoksikozda elektif cerrahiyi ötiroidi sağlanana dek ertelemeye, sempatomimetikler ve salisilatlardan kesinlikle kaçınmaya, tiroid fırtınasında 5-B protokolünü uygulamaya ve tiroidektomi sonrası boyun hematomu/bilateral RLN paralizisi/akut hipokalsemiyi saniyeler içinde yönetmeye dayanır.',
  redFlagBanner: {
    title: 'Hipertiroidizm, Tiroid Fırtınası ve Tiroidektomide 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Aşikar tirotoksikozda elektif cerrahi KESİN ERTELENİR: Klinik veya biyokimyasal aşikar hipertiroidi (baskılanmış TSH + yüksek sT4/sT3) antitiroidler (Metimazol/PTU) ve β-blokerlerle ötiroidi sağlanmadan (4–8 hafta) elektif cerrahiye alınmaz! Acil cerrahide ise derhal IV Esmolol/Propranolol (KH < 80–90) + PTU → en az 1 saat SONRA Lugol iyot/SSKI (iyodu antitiroidden ÖNCE vermek Jod-Basedow etkisiyle hormon sentezini patlatır!) + IV Hidrokortizon 100 mg (T4→T3 blokajı!) uygulanır. 2) Sempatomimetikler ve Salisilatlar (Aspirin!) KESİN YASAK: Aşırı β-reseptör duyarlılığı nedeniyle Ketamin, Panküronyum, Atropin/Glikopirolat, Efedrin, hızlı Desfluran artışı ve adrenalinli lokal anestezikler şiddetli taşiaritmi ve tiroid fırtınası tetikler — hipotansiyonda saf α-agonist Fenilefrin (veya düşük doz Noradrenalin) seç! Ateş düşürmek için Aspirin/Salisilat KESİNLİKLE verilmez (tiroid hormonunu bağlayıcı proteinden ayırarak serbest T4’ü fırlatır → Parasetamol + soğutma!). 3) Tiroid Fırtınası vs Malign Hipertermi (MH) ayırımı: İntraoperatif/postoperatif > 39–40 °C ateş, KH > 140–160, hipertansiyon/şok ve artmış O₂ tüketimi MH ile birebir karışır — ancak Tiroid Fırtınasında MH’deki gibi şiddetli kas rijiditesi, masif rabdomiyoliz/hiperkalemi ve aşırı EtCO₂ patlaması yoktur ve çoğunlukla postoperatif 6–24. saatte pik yapar! 4) Retrosternal guatr, Graves ekzoftalmusu ve RLN sinir monitörizasyonu (NİMM): Büyük/retrosternal guatrda trakeal deviasyon/bası ve trakeomalazi için preop boyun-toraks BT, VL/FOB ve zırhlı küçük ETT hazır olmalı; Graves ekzoftalmusunda kornea jel ve bantla özenle korunmalı; intraoperatif RLN sinir monitörizasyonu (NİMM) yapılacaksa indüksiyon sonrası idamede kas gevşetici VERİLMEMELİDİR (TIVA/Remifentanil!). 5) Tiroidektomi PACU acili — Boyun hematomu, bilateral RLN ve akut hipokalsemi: Postoperatif stridor + boyun gerginliğinde saniye kaybetmeden yatak başında cilt ve derin strap kas dikişlerini açarak hematomu boşalt (SCOOP!) ve VL ile entübe et; bilateral RLN paralizisinde acil re-entübasyon, ilk 6–48 saatte ise paratiroid hasarına bağlı akut hipokalsemik laringospazma karşı seri iCa²⁺ izlemi şarttır!',
  },
  cockpitHighlights: [
    {
      label: 'Erteleme & Acil 5-B',
      value: 'Aşikar ERTELE · PTU → 1 sa İyot',
      detail: 'Ötiroidi olmadan elektif ✕! Acilde: Esmolol/Propranolol + PTU → ≥ 1 sa sonra Lugol + IV Hidrokortizon 100 mg!',
      tone: 'rose',
    },
    {
      label: 'İlaç Kırmızı Çizgileri',
      value: 'Aspirin ✕ · Ketamin / Efedrin ✕',
      detail: 'Salisilat serbest T4’ü patlatır! Sempatomimetik & Atropin ✕ → Hipotansiyonda Fenilefrin, ateşte Parasetamol!',
      tone: 'amber',
    },
    {
      label: 'Tiroidektomi & Hava Yolu',
      value: 'Hematomda Dikiş Aç! · NİMM',
      detail: 'Retrosternal guatr (VL/FOB/zırhlı ETT) · NİMM’de NMB ✕ · PACU’da hematom, bilateral RLN, ↓Ca²⁺ & trakeomalazi!',
      tone: 'indigo',
    },
    {
      label: 'Kardiyak & Ekzoftalmus',
      value: 'Hızlı AF · Kornea Koru · MG?',
      detail: 'Yüksek debili KY/AF (KH < 80–90) · Graves göz koruması · Eşlik eden Myastenia Gravis & tirotoksik ↓K⁺ paralizisi!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Hipermetabolik & β-Adrenerjik Fırtına Fizyolojisi: Aşırı T3/T4 üretimi bazal metabolizma hızını, O₂ tüketimini, CO₂ üretimini ve miyokard β1-adrenerjik reseptör ekspresyonunu dramatik biçimde artırır. Periferik vasküler direnç (SVR) düşerken kalp hızı, kontraktilite ve kalp debisi %50–100 yükselir; hastaların %10–20’sinde hızlı ventrikül yanıtlı atriyal fibrilasyon (AF), yaşlı/KAH’lı hastalarda ise “apatik tirotoksikoz” ve yüksek debili kalp yetersizliği/iskemi gelişir.',
    'Etiyoloji & Antitiroid Farmakolojisi: En sık nedenler Graves hastalığı (otoimmün TSH-R antikoru, diffüz guatr, ekzoftalmus, nadir eşlik eden Myastenia Gravis!), toksik multinodüler guatr (yaşlı, büyük retrosternal bası!), toksik adenom ve ilaç ilişkili tiroiditlerdir (Amiodaron Tip 1/Tip 2 ve ICI tiroiditi!). PTU (Propiltiyourasil) hem tiroid peroksidazı hem periferik T4→T3 dönüşümünü bloke eder (tiroid fırtınasında ve 1. trimester gebelikte tercih!); Metimazol daha az hepatotoksiktir. Graves tiroidektomisinden 7–10 gün önce verilen Lugol iyot/SSKI tiroid kanlanmasını ve hormon salınımını azaltır (Wolff-Chaikoff etkisi).',
    'Anestezik Farmakoloji (Klasik Sınav İncisi!): Tıpkı hipotiroidideki gibi, ötermik hipertiroidide volatil anesteziklerin intrensek MAC değeri artmaz; ancak çok yüksek kalp debisi alveoler inhalasyon ajanını hızla kana taşıyarak indüksiyonu geciktirebilir, eşlik eden ateş ise MAC ihtiyacını artırır ve hızlanmış hepatik/renal klirens IV ajanların etki süresini kısaltabilir.',
    'Tirotoksik Periyodik Paralizi & Tiroidektomi Anatomisi: Özellikle genç erkeklerde karbonhidrat/insülin/stres sonrası Na-K-ATPaz aşırı uyarımıyla ani ağır hipokalemi (< 2,0 mEq/L!) ve flask kas felci (tirotoksik periyodik paralizi) gelişebilir — aşırı hızlı KCl replasmanı derin rebound hiperkalemi yaptığından düşük doz KCl + Propranolol tercih edilir. Büyük/retrosternal guatr trakeayı sıkıştırıp kıkırdak halkalarını yumuşatabilir (trakeomalazi!), tiroidektomi ise rekürren laringeal sinir (RLN), paratiroidler ve boyun venöz pleksusuna milimetrik komşuluk taşır.',
  ],
  severityClassification: {
    title: 'Hipertiroidizm Şiddet Spektrumu ve Perioperatif Karar Matrisi',
    rows: [
      {
        stage: 'Evre 1 — Ötiroid (Tedaviyle Kontrollü) veya Hafif Subklinik Hipertiroidi (↓TSH · Normal sT4/sT3)',
        criteria:
          'Normal sT4/sT3, dinlenim KH < 80–90, AF/kalp yetmezliği yok; antitiroid ve/veya β-bloker tedavisi düzenli.',
        anestheticImplication:
          'ELEKTİF CERRAHİDE İLERLENEBİLİR! Antitiroid ve β-blokeri ameliyat sabahı kesintisiz sürdür; sempatomimetiklerden kaçın, tiroidektomide hava yolu/NİMM planla.',
      },
      {
        stage: 'Evre 2 — Aşikar Tirotoksikoz (↓TSH · ↑sT4/sT3 · Taşikardi / Tremor / Hızlı AF)',
        criteria:
          'Yüksek serbest hormonlar, KH > 90–100, çarpıntı, kilo kaybı, ısı intoleransı veya yeni başlangıçlı hızlı AF.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ KESİN ERTELE (4–8 hf Ötiroidi + Lugol)! Acil cerrahide derhal Esmolol/Propranolol + PTU → ≥ 1 sa sonra iyot + IV Hidrokortizon 100 mg, arteriyel hat, Fenilefrin!',
      },
      {
        stage: 'Evre 3 — Büyük / Retrosternal Guatr + Trakeal Kompresyon (Tiroidektomi Adayı)',
        criteria:
          'Supin dispne/stridor, Pemberton bulgusu (kolları kaldırınca yüz kızarıklığı/venöz dolgunluk!), BT’de trakeal darlık (> %50) veya retrosternal uzanım.',
        anestheticImplication:
          'ZOR HAVA YOLU & ANTERİOR MEDİASTİNAL KİTLE PROTOKOLÜ! Uyanık FOB/VL + zırhlı küçük ETT (indüksiyonda hava yolu kollapsı riski!), ekstübasyonda kaflı kaçak testi (trakeomalazi!).',
      },
      {
        stage: 'Evre 4 — Tiroid Fırtınası (Burch-Wartofsky ≥ 45 · Endokrin Acil · Mortalite %10–30)',
        criteria:
          'Ateş > 39–40 °C, KH > 140 / hızlı AF, ajitasyon/deliryum/koma, kusma/sarılık veya yüksek debili şok/akciğer ödemi.',
        anestheticImplication:
          'YBÜ ACİL RESÜSİTASYON (CERRAHİ KESİN YASAK — YALNIZ HAYAT KURTARICI)! Derhal 5-B Protokolü: Esmolol/Propranolol + PTU → ≥ 1 sa Lugol + IV Hidrokortizon + soğutma (Aspirin ✕!).',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Aşikar Hipertiroidide Elektif Cerrahiyi Ertele; Acilde “Önce PTU, ≥ 1 Saat Sonra İyot + Steroid + β-Bloker” Uygula',
      content:
        'Aşikar tirotoksikozlu hasta ötiroidi sağlanmadan elektif ameliyata alınmaz; çünkü cerrahi stres ve indüksiyon saatler içinde ölümcül tiroid fırtınasını tetikler. Acil cerrahi kaçınılmazsa ameliyat öncesi hemen: (1) IV Esmolol (50–200 µg/kg/dk) veya Propranolol ile KH < 80–90 tut, (2) PTU (500–1.000 mg PO/NG/rektal) ile hormon sentezini bloke et, (3) PTU’dan EN AZ 1 SAAT SONRA Lugol iyot veya SSKI ver (daha erken verilirse iyot yakıt görevi görüp yeni hormon sentezini patlatır!), (4) IV Hidrokortizon 100 mg (veya Deksametazon 2 mg/6 sa) ile periferik T4→T3 dönüşümünü engelle.',
    },
    {
      number: 2,
      title: 'Tüm Sempatomimetikleri ve Salisilatları (Aspirin) Yasakla; Hipotansiyonda Fenilefrin Seç',
      content:
        'Hipertiroid miyokard katekolaminlere aşırı duyarlıdır — Ketamin, Panküronyum, Atropin/Glikopirolat, Efedrin, hızlı Desfluran artışı ve lokal anestezik içi adrenalin KESİNLİKLE kaçınılmalıdır! İntraoperatif hipotansiyonda refleks bradikardi avantajıyla saf α1-agonist Fenilefrin 1. tercihtir (dirençliyse düşük doz Noradrenalin). Ateş veya ağrı kontrolünde Aspirin ve diğer salisilatlar tiroid hormonlarını tiroksin-bağlayıcı globulinden ayırarak serbest T4’ü fırlattığı için KESİN yasaktır (Parasetamol + aktif yüzeyel soğutma!).',
    },
    {
      number: 3,
      title: 'Retrosternal Guatrda Hava Yolunu, Graves’te Gözleri ve Tiroidektomide RLN Monitörizasyonunu (NİMM) Koru',
      content:
        'Büyük veya retrosternal guatrda preoperatif BT ile en dar trakeal çap ölçülür; stridor/supin dispne veya Pemberton bulgusu varsa uyanık fiberoptik/videolaringoskopik entübasyon ve darlığı aşacak zırhlı (spiral) ETT planlanır. Graves ekzoftalmusunda göz kapakları açık kalabildiğinden bol oftalmik jel + dikkatli bantlama ile kornea korunur. İntraoperatif RLN sinir monitörizasyonu (EMG-ETT / NİMM) kullanılıyorsa entübasyon sonrası kas gevşetici tekrarlanmaz (Propofol-Remifentanil TIVA + gerekirse indüksiyon Roküronyumunu Sugammadeksle döndür!).',
    },
    {
      number: 4,
      title: 'Tiroidektomi PACU’da 5 Acil Hava Yolu Komplikasyonunu Bil (Hematomda Yatak Başında Dikiş Aç!)',
      content:
        'Tiroidektomi sonrası ilk 6–24 saatte boyunda ani şişlik, gerginlik, stridor, yutma güçlüğü veya ajitasyon gelişirse arteriyel/venöz boyun hematomu trakeayı ve laringeal venöz dönüşü tıkıyor demektir — ameliyathaneye taşınmayı BEKLEMEDEN yatak başında derhal SCOOP protokolüyle cilt ve derin strap kas dikişlerini açıp hematomu boşalt, %100 O₂ ver ve erken VL/FOB ile entübe et! Ekstübasyon anında ani inspiratuvar stridor/afoni = bilateral RLN paralizisi (acil re-entübasyon!) veya trakeomalazi; 6–48. saatte parestezi/laringospazm/QTc uzaması = akut hipokalsemi (paratiroid hasarı → IV Kalsiyum Glukonat)!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı & Ritim Kontrolü (Taşiaritmi / AF Koruması)',
      direction: 'down',
      target: 'KH 60–85 atım/dk · Sinüs Ritmi / Kontrollü AF (Esmolol / Propranolol)',
      rationale:
        'Taşikardi ve sempatik deşarj tiroid fırtınasının, miyokard iskemisinin ve yüksek debili kalp yetersizliğinin ana tetikleyicisidir.',
    },
    {
      parameter: 'Kan Basıncı & Vazopresör Seçimi',
      direction: 'stable',
      target: 'OAB ≥ 65–70 mmHg · Hipotansiyonda 1. Tercih Fenilefrin (Efedrin ✕!)',
      rationale:
        'Fenilefrin saf α1 etkisiyle kalp hızını artırmadan (hatta refleks yavaşlatarak!) SVR’yi düzeltir.',
    },
    {
      parameter: 'Vücut Sıcaklığı, EtCO₂ & Tiroidektomi Sonrası İyonize Ca²⁺',
      direction: 'stable',
      target: 'Kor Sıcaklığı < 37,5 °C (Salisilat ✕) · Normokapni · Post-Op iCa²⁺ ≥ 1,10',
      rationale:
        'Ateş tiroid fırtınasının/MH’nin erken uyarısıdır; artmış CO₂ üretimi yüksek dakika ventilasyonu, total tiroidektomi ise seri iCa²⁺ izlemi gerektirir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Sempatomimetikler (Ketamin, Efedrin, Panküronyum, Adrenalinli Lokal Anestezik) & Antikolinerjikler (Atropin, Glikopirolat)',
        detail:
          'β-adrenerjik aşırı duyarlılık zemininde şiddetli taşikardi, hızlı AF, miyokard iskemisi ve tiroid fırtınası tetikler.',
        alternative: 'Propofol/Sevofluran, Remifentanil/Fentanil, Roküronyum/Sisatrakuryum, Fenilefrin ve Sugammadeks (Atropin+Neostigmin yerine!).',
      },
      {
        agent: 'Salisilatlar (Aspirin — Tiroid Fırtınasında / Ateş Kontrolünde!) & Antitiroidden Önce İyot Verilmesi',
        detail:
          'Salisilatlar tiroid hormonunu taşıyıcı proteinlerden ayırıp serbest T4’ü fırlatır; antitiroid (PTU/Metimazol) öncesi iyot Jod-Basedow ile hormon sentezini patlatır.',
        alternative: 'Ateşte Parasetamol + soğutma battaniyesi; iyot mutlaka PTU/Metimazolden ≥ 1 saat SONRA!',
      },
      {
        agent: 'Desfluran Hızlı Konsantrasyon Artışı & İntraoperatif RLN Monitörizasyonunda (NİMM) İdame Kas Gevşetici',
        detail:
          'Hızlı Desfluran sempatik deşarj/taşikardi yapar; NİMM sırasında NMB verilmesi sinir sinyalini tamamen yok ederek kalıcı RLN yaralanması riskini artırır.',
        alternative: 'Propofol-Remifentanil TIVA veya pürüzsüz Sevofluran; NİMM’de kas gevşeticisiz idame!',
      },
    ],
    caution: [
      {
        agent: 'β-Blokerler (Tiroid Fırtınasında Yüksek Debili Kalp Yetersizliği / Kardiyojenik Şok Eşlik Ediyorsa!)',
        detail:
          'Propranolol gibi uzun etkili β-blokerler dekompanse tirotoksik kardiyomiyopatide ani kardiyovasküler kollaps oluşturabilir.',
        alternative: 'Kısa etkili titre IV Esmolol (50 µg/kg/dk başlangıç, saniyeler içinde kesilebilir!) + TTE/POCUS kılavuzluğu.',
      },
      {
        agent: 'Antitiroid İlaçların Yan Etkileri (Metimazol / PTU) & Eşlik Eden Myastenia Gravis',
        detail:
          'Metimazol/PTU nadiren agranülositoz (ateş/boğaz ağrısı → WBC/nötrofil bak!) ve hepatotoksisite (özellikle PTU!) yapar; Graves’te eşlik eden Myastenia Gravis NMB’lere aşırı duyarlılık yaratır.',
        alternative: 'Preoperatif tam kan ve KCFT doğrula; kas güçsüzlüğü/pitozis varsa MG tara ve kantitatif TOF kullan!',
      },
    ],
    preferred: [
      {
        agent: 'Propofol + Remifentanil (TIVA) veya Sevofluran + Fentanil + Roküronyum / Sugammadeks',
        detail:
          'Sempatik deşarjı bastırır, NİMM sinir monitörizasyonuyla mükemmel uyumludur ve Sugammadeks sayesinde Atropin (taşikardi!) ihtiyacını ortadan kaldırır.',
      },
      {
        agent: 'IV Esmolol / Propranolol (Hız Kontrolü) + Fenilefrin (Hipotansiyon) + IV Hidrokortizon / Deksametazon',
        detail:
          'Tiroid fırtınasında ve acil cerrahide hem kalp hızını hem periferik T4→T3 dönüşümünü güvenle kontrol eder.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Antitiroid İlaçlar (Metimazol / Karbimazol / PTU) & β-Blokerler (Propranolol, Atenolol, Metoprolol)',
        action: 'continue',
        actionLabel: 'Ameliyat Sabahı KESİNLİKLE Devam (Asla Kesme!)',
        timing: 'Sabah dozları bir yudum suyla alınır; NPO’da β-bloker IV Esmolol/Propranolol ile sürdürülür',
        rationale:
          'Ani kesim 24–48 saat içinde rebound taşikardi ve perioperatif tiroid fırtınası tetikler.',
      },
      {
        drugClass: 'Preoperatif Lugol İyot / SSKI (Graves Tiroidektomisi Öncesi 7–10 Gün)',
        action: 'continue',
        actionLabel: 'Tiroidektomi Sabahına Dek Planlandığı Şekilde Devam (Antitiroidle Birlikte)',
        timing: 'Cerrahiden 7–10 gün önce başlanıp ameliyat sabahına dek verilir',
        rationale:
          'Tiroid bezinin vaskülaritesini (kanamayı!) ve hormon salınımını belirgin azaltır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aşikar Kontrolsüz Hipertiroidi (Yüksek sT4/sT3, Taşikardi, Hızlı AF, Yüksek Debili KY) veya Tiroid Fırtınası Şüphesi — Tüm Elektif Cerrahilerde',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele · Ötiroidi Sağla (4–8 Hafta)',
      detail:
        'Aşikar tirotoksikozda elektif anestezi ölümcül tiroid fırtınası ve malign aritmi riski taşır; önce medikal ötiroidi sağlanır.',
    },
    {
      condition: 'Ötiroid (Kontrollü) Hasta veya Asemptomatik Hafif Subklinik Hipertiroidi (Normal sT4/sT3 · KH Stabil · Antitiroid/β-Bloker Devam)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Sempatomimetik & Aspirin ✕ · Tiroidektomide Hava Yolu / NİMM Hazır)',
      detail:
        'Sabah antitiroid + β-bloker sürdürülerek ve sempatik uyarı bastırılarak güvenle ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Tirotoksikoz, Hava Yolu & Göz Taraması: Dinlenim KH, çarpıntı/AF, dispne/ortopne (yüksek debili KY veya retrosternal guatr!), stridor/ses kısıklığı, Pemberton bulgusu, Graves ekzoftalmusu, kas güçsüzlüğü/pitozis (tirotoksik miyopati veya eşlik eden Myastenia Gravis!) ve antitiroid yan etkileri (boğaz ağrısı/ateş = agranülositoz!) taranır.',
      ],
      diagnosticsAndLabs: [
        'Güncel TSH, Serbest T4 ve Serbest T3, tam kan (Metimazol/PTU agranülositoz dışlama!), KCFT (PTU hepatotoksisitesi!), K⁺ (tirotoksik periyodik paralizi!), bazal total/iyonize Ca²⁺ ve PTH (tiroidektomi öncesi!), 12-derivasyon EKG (AF/LVH/iskemi). Büyük/retrosternal guatrda boyun-toraks BT (en dar trakea çapı!) ve ses kısıklığı/reoperasyonda preop laringoskopik vokal kord muayenesi şarttır.',
      ],
      optimizationAndConsults: [
        'Ötiroidi doğrulanır; Graves tiroidektomisi öncesi 7–10 gün Lugol iyot planı teyit edilir; acil tirotoksikoz vakasında endokrinoloji ile acil 5-B hazırlığı ve YBÜ yatağı ayarlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Sempatik Deşarjsız Genel Anestezi (TIVA veya Sevofluran): Tiroidektomide NİMM (RLN sinir monitörizasyonu) kullanılacaksa Propofol + Remifentanil TIVA (idamede kas gevşeticisiz!) en ideal yöntemdir; uygun non-tiroid ekstremite cerrahisinde adrenalinsiz lokal anestezikle rejyonal blok da çok güvenlidir.',
      ],
      monitoringAndAccess: [
        'Sürekli Kor Sıcaklığı (Erken Fırtına/MH Tespiti!), 5-Derivasyon EKG (KH/AF/ST), EtCO₂ (Artmış CO₂ Üretimi!), Kantitatif TOF ve Tirotoksik Acil / Retrosternal Guatrda İnvaziv Arteriyel Hat + Aktif Soğutma Hazırlığı.',
      ],
      airwayManagement: [
        'Zor Hava Yolu, Zırhlı ETT & NİMM Yerleşimi: Büyük/retrosternal guatrda uyanık FOB/VL ile darlığı geçen zırhlı (spiral) küçük ETT kullanılır; NİMM yapılıyorsa EMG elektrotları VL kılavuzluğunda vokal kord seviyesine tam oturtulur ve indüksiyon Roküronyumunu cerrah başlamadan önce Sugammadeksle döndürerek sinyal doğrulanır. Graves ekzoftalmusunda kornealar jel+bantla korunur.',
      ],
      inductionAndMaintenance: [
        'Derin Sempatik Blokaj: Laringoskopi ve cerrahi manipülasyonda taşikardi/HT’yi Remifentanil, Fentanil, IV Lidokain ve Esmolol ile sıkı bastır; hipotansiyonda Fenilefrin kullan (Efedrin/Ketamin/Atropin ✕!). Tiroidektomi kapanışında cerrahla birlikte Valsalva manevrası (30–40 cmH₂O, 10–15 sn) yapılarak gizli venöz kanama odakları (post-op boyun hematomu koruması!) kontrol edilir.',
      ],
      ventilationFluidPosition: [
        'Artmış CO₂ Üretimine Uygun Dakika Ventilasyonu & Boyun Ekstansiyonu: Hipermetabolik hastada normokapni için daha yüksek dakika ventilasyonu gerekir; tiroidektomide omuz altı rulo ile aşırı olmayan boyun ekstansiyonu (servikal kord koruması!) ve baş-yukarı (15–20° ters Trendelenburg — venöz kanamayı azaltır!) pozisyonu verilir.',
      ],
      emergenceAndExtubation: [
        'Öksürüksüz Yumuşak Ekstübasyon (Hematom Koruması!) & Kaflı Kaçak Testi: Tiroidektomi sonunda şiddetli öksürme/ıkınma venöz basıncı fırlatarak ölümcül boyun hematomu başlatır — düşük doz Remifentanil/IV Lidokain/Deksmedetomidin eşliğinde yumuşak ekstübasyon yap; büyük guatrda ekstübasyon öncesi kaflı kaçak testi (trakeomalazi/ödem!) uygula ve PONV’yi (kusma = hematom!) agresif önle (Deksametazon + Ondansetron!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Tiroidektomi PACU’da 6–24 Saat Sıkı Gözlem & Yatak Başı Dikiş Açma Seti: Boyun çevresi/şişlik, dren, ses/stridor, yutma güçlüğü, ajitasyon (hipoksi erken bulgusu!) ve 6., 12., 24. saatlerde seri iyonize Ca²⁺/PTH izlenir — yatak başında steril dikiş kesme/hematom açma seti mutlaka hazır bulundurulur! Tirotoksik acil vakalar ilk 24–48 saat YBÜ’de tiroid fırtınası açısından takip edilir (fırtına en sık post-op 6–24. saatte patlar!).',
      ],
      analgesiaStrategy: [
        'Salisilatsız Multimodal Analjezi: Bilateral yüzeyel servikal pleksus bloğu, Parasetamol ve düşük doz titre Fentanil/Oksikodon kullanılır (Aspirin ✕; tiroidektomide erken dönemde kanama riski nedeniyle NSAİİ’lerden kaçınılır!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geç Fırtına & İlaç Devamı: Non-tiroid cerrahi sonrası antitiroid ve β-bloker hemen sürdürülür; total tiroidektomi sonrası ise hipokalsemi (oral/IV Ca²⁺ + Kalsitriol) ve Levotiroksin geçişi endokrinoloji/cerrahi ile planlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hyperthyroidism-storm-and-thyroidectomy-pearls',
      title: 'Hipertiroidizm & Tiroidektomide 4 Kritik Ameliyathane İncisi',
      badge: 'Endokrin & Hava Yolu',
      tone: 'indigo',
      items: [
        '1. Tiroid Fırtınası vs Malign Hipertermi (MH): İkisi de > 40 °C ateş ve aşırı taşikardi yapar! Ancak MH’de yaygın kas rijiditesi, ani aşırı EtCO₂ fırlaması ve rabdomiyoliz/hiperkalemi ön plandadır (Dantrolen!); Tiroid Fırtınasında kas rijiditesi yoktur ve çoğunlukla post-op 6–24. saatte çıkar (5-B Protokolü!).',
        '2. İyot Zamanlama Kuralı (PTU → ≥ 1 Saat → Lugol!): Acil tirotoksikozda/fırtınada iyodu antitiroidden ÖNCE verirsen tiroid bezi bunu hammadde yapıp daha fazla T4/T3 üretir (Jod-Basedow) — önce PTU/Metimazol, en az 1 saat sonra iyot!',
        '3. Tiroidektomi Boyun Hematomu = SCOOP Protokolü: Stridor + gergin boyun + ajitasyon varsa “ameliyathaneye yetiştirelim” diye BEKLEME — saniyeler içinde yatak başında cilt dikişlerini ve derin strap kas dikişlerini aç, pıhtıyı boşalt, %100 O₂ ver ve erken entübe et!',
        '4. Tiroidektomi Sonrası Valsalva + Öksürüksüz Ekstübasyon: Kapanışta 30–40 cmH₂O Valsalva kanayan veni ortaya çıkarır; ekstübasyonda düşük doz Remifentanil/Lidokain ve güçlü PONV profilaksisi (kusma/ıkınma ✕) hematom riskini dramatik azaltır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İki Ölümcül Acil: Perioperatif Tiroid Fırtınası (5-B) veya Tiroidektomi Sonrası Akut Boyun Hematomu / Bilateral RLN Obstrüksiyonu',
    subtitle: 'İlk 60 Saniyede 5-B Endokrin Blokajı veya Yatak Başı SCOOP Hematom Dekompresyonu',
    triggers: [
      'Kontrolsüz hipertiroidide cerrahi stres, indüksiyon, sempatomimetik/salisilat uygulaması veya sepsis (Tiroid Fırtınası)',
      'Tiroidektomi sonrası öksürük/kusma/hipertansiyonla arteriyel/venöz boyun hematomu veya bilateral RLN hasarı',
    ],
    recognition: [
      'TİROİD FIRTINASI (Burch-Wartofsky ≥ 45): Kor sıcaklığı > 39–40 °C, KH > 140–160 / hızlı AF, aşırı terleme, ajitasyon/deliryum/koma, hipertansiyon veya yüksek debili şok/akciğer ödemi (kas rijiditesi YOK!).',
      'BOYUN HEMATOMU / BİLATERAL RLN: Ani inspiratuvar stridor, boyunda şişlik/gerginlik/morarma, yutma güçlüğü, ajitasyon ve hızla düşen SpO₂.',
    ],
    immediateSteps: [
      '1. TİROİD FIRTINASI (5-B PROTOKOLÜ): (a) Destek + Soğutma: %100 O₂, aktif soğutma + IV Parasetamol (ASPİRİN KESİN ✕!), izotonik sıvı + dekstroz; (b) Beta-bloker: IV Esmolol (500 µg/kg bolus → 50–200 µg/kg/dk; KY varsa çok temkinli titre!) veya IV Propranolol (0,5–1 mg yavaş); (c) Sentez Blokajı: PTU 500–1.000 mg yükleme (PO/NG/rektal) → 250 mg/4 sa; (d) Salınım Blokajı (PTU’dan ≥ 1 SAAT SONRA!): Lugol iyot 8–10 damla veya SSKI 5 damla/6–8 sa; (e) Periferik Dönüşüm Blokajı: IV Hidrokortizon 100 mg/8 sa (veya Deksametazon 2 mg/6 sa)!',
      '2. TİROİDEKTOMİ BOYUN HEMATOMU (SCOOP!): Saniye kaybetmeden yatak başında dikiş/klipsleri aç, DERİN strap kas dikişlerini de açıp pıhtıyı elinle boşalt (dekompresyon!), %100 O₂ maske ver, acil cerrahi/zor hava yolu ekibini çağır ve şişmiş larenks için küçük ETT + VL/FOB ile erken entübe et (entübasyon başarısızsa acil FONA / krikotirotomi!).',
      '3. BİLATERAL RLN PARALİZİSİ / AKUT HİPOKALSEMİ LARİNGOSPAZMI: Pozitif basınçlı %100 O₂ + derhal re-entübasyon; 6–48. saatte hipokalsemik laringospazm/tetani eşlik ediyorsa anında %10 Kalsiyum Glukonat 10–20 mL IV yavaş bolus uygula!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-obstruction',
    portalEmergencyLabel: 'Akut Hava Yolu Obstrüksiyonu Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Güncel TSH, sT4, sT3 doğrulandı (aşikar tirotoksikozda elektif KESİN ERTELENDİ; acilde PTU → ≥ 1 sa sonra iyot + Hidrokortizon + Esmolol hazır!)',
    'Ameliyat sabahı antitiroidler (Metimazol/PTU), β-blokerler ve (varsa) Lugol iyot kesintisiz sürdürüldü; WBC (agranülositoz!) ve KCFT kontrol edildi',
    'Sempatomimetikler (Ketamin, Efedrin, Panküronyum, Atropin, adrenalinli LA) ve Aspirin/Salisilatlar kesinlikle yasaklandı; Fenilefrin ve Esmolol hazırlandı',
    'Retrosternal guatr BT’si (zırhlı küçük ETT / VL / FOB), Graves kornea koruması ve NİMM (idamede kas gevşeticisiz TIVA!) planlandı',
    'Tiroidektomi sonrası öksürüksüz ekstübasyon, güçlü PONV profilaksisi, yatak başı dikiş açma seti (SCOOP!) ve 6–48. saat seri iyonize Ca²⁺ takibi sağlandı',
  ],
  contextualLinks: [
    {
      label: 'Hipotiroidizm & Miksödem Koması (Steroid Önceliği · Tiroidektomi Sonrası Geçiş)',
      href: '#arac=comorbidities&sub=hypothyroidism',
      badge: 'Endokrin',
    },
    {
      label: 'Tiroid Tümörleri & Ötiroid / Retrosternal Guatr (MTC-MEN2 Feo · Anaplastik · TKI)',
      href: '#arac=comorbidities&sub=thyroid-tumors-and-goiter',
      badge: 'Endokrin',
    },
    {
      label: 'Atriyal Fibrilasyon (Tirotoksik Hızlı AF Hız Kontrolü & Antikoagülasyon)',
      href: '#arac=comorbidities&sub=atrial-fibrillation',
      badge: 'KVS',
    },
    {
      label: 'Hipokalsemi (Tiroidektomi Sonrası Paratiroid Hasarı · Laringospazm & Aç Kemik)',
      href: '#arac=comorbidities&sub=hypocalcemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Mediastinal Kitleler (Dev Retrosternal Guatr & Trakeal Bası Hava Yolu Protokolü)',
      href: '#arac=comorbidities&sub=mediastinal-masses',
      badge: 'Solunum',
    },
    {
      label: 'Myastenia Gravis (Graves Eşlikçiliği & Nöromusküler Bloker Aşırı Duyarlılığı)',
      href: '#arac=comorbidities&sub=myasthenia-gravis',
      badge: 'Nöromusküler',
    },
    {
      label: 'Akut Hava Yolu Obstrüksiyonu Acil Protokolü (Boyun Hematomu / Bilateral RLN)',
      href: '#arac=emergencies&sub=airway-obstruction',
      badge: 'Acil',
    },
    {
      label: 'Malign Hipertermi Acil Protokolü (Tiroid Fırtınası vs MH Ayırıcı Tanısı!)',
      href: '#arac=emergencies&sub=mh',
      badge: 'Acil',
    },
    {
      label: 'Esmolol Protokolü (Tiroid Fırtınası & Acil Tirotoksikozda Titre β-Blokaj)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Hidrokortizon Protokolü (Tiroid Fırtınasında Periferik T4→T3 Dönüşüm Blokajı)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (Tiroid Fırtınasında Aspirin/Salisilat Yerine Güvenli Antipiretik)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
    {
      label: 'Amiodaron Protokolü (Amiodaron İlişkili Tirotoksikoz — Tip 1 vs Tip 2 Farkındalığı)',
      href: '#tedavi=amiodarone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Ross DS, Burch HB, Cooper DS, et al. 2016 American Thyroid Association Guidelines for Diagnosis and Management of Hyperthyroidism and Other Causes of Thyrotoxicosis. Thyroid. 2016;26(10):1343–1421.',
      type: 'guideline',
      note: 'Burch-Wartofsky skoru, tiroid fırtınası 5-B protokolü (PTU → ≥ 1 sa iyot + β-bloker + steroid + salisilat yasağı), preop ötiroidi ve Graves’te Lugol iyot.',
    },
    {
      citation:
        'Iliff HA, El-Boghdadly K, Ahmad I, et al. Management of haematoma after thyroid surgery: systematic review and multidisciplinary consensus guidelines from the Difficult Airway Society (DAS), BAETS and ENT UK. Anaesthesia. 2022;77(1):82–95 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'guideline',
      note: 'Tiroidektomi sonrası boyun hematomunda yatak başı SCOOP dikiş açma protokolü, RLN sinir monitörizasyonu (NİMM), retrosternal guatr, sempatomimetik yasağı ve akut hipokalsemi.',
    },
  ],
};
