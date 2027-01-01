import { ComorbidityDefinition } from '../../types/comorbidities';

export const nephroticSyndrome: ComorbidityDefinition = {
  id: 'nephrotic-syndrome',
  name: 'Nefrotik Sendrom (Ağır Hipoalbüminemi, AT-III Kaybı / Tromboz, Underfill vs Overfill & LAST Riski)',
  englishName: 'Nephrotic Syndrome',
  shortCode: 'Nefrotik Sendrom · AT-III & LAST',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['hematolojik_onkolojik', 'kardiyovaskuler', 'solunum'],
  aliases: [
    'Nephrotic Syndrome',
    'Nefrotik Sendrom',
    'Ağır Proteinüri',
    'Hipoalbüminemi',
    'Anazarka',
    'Membranöz Nefropati',
    'FSGS',
    'Minimal Değişiklik Hastalığı',
    'Antitrombin III Eksikliği',
    'AT-III',
    'Heparin Direnci',
    'Renal Ven Trombozu',
    'Underfill',
    'Overfill',
    'Diüretik Direnci',
  ],
  tags: [
    {
      label: 'Hipoalbüminemi (< 2,5 g/dL): Serbest Propofol / BZD / LA ↑ → İndüksiyon %30–50 ↓ · LA %25–30 ↓ (LAST!)',
      tone: 'rose',
    },
    {
      label: 'AT-III Kaybı (Alb < 2,0–2,5 · Membranöz): Yüksek PE / Renal Ven Trombozu + UFH (Heparin) Direnci!',
      tone: 'amber',
    },
    {
      label: 'Underfill (Gizli Hipovolemi → Şok!) vs Overfill (HT / Akciğer Ödemi) · Diüretik Direnci (%20 Albümin + Furosemid)',
      tone: 'indigo',
    },
    {
      label: 'Laringeal Ödem (Kaf Kaçak!) · Plevral Efüzyon (FRC ↓) · Doğrudan iCa²⁺ · HPA Stres Steroidi · NSAİİ ✕',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'KDIGO 2021 Glomerular Diseases · ASRA / ESAIC · Stoelting’s 8e',
  summary:
    'Ağır proteinüri (> 3,5 g/24 sa), hipoalbüminemi (< 2,5–3,0 g/dL), yaygın ödem/anazarka ve hiperlipidemi ile tanımlanan nefrotik sendrom; proteine bağlanan anestezik ve lokal anesteziklerin serbest fraksiyonunu artırarak derin şok ve LAST, idrarla Antitrombin III kaybıyla ölümcül tromboembolizm/heparin direnci, laringeal ödem/plevral efüzyon ve diüretik direnci yaratır. Anestezi güvenliği; indüksiyon ve lokal anestezik dozlarının azaltılmasına, underfill ile overfill volüm durumunun ayrılmasına, agresif tromboprofilaksi/ASRA antikoagülasyon zamanlamasına, doğrudan kan gazı iCa²⁺ ölçümüne, HPA stres steroidine ve NSAİİ/HES yasağına dayanır.',
  redFlagBanner: {
    title: 'Nefrotik Sendromda 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Ağır hipoalbüminemi (< 2,5–3,0 g/dL) — artmış serbest anestezik ve LAST riski: Proteine yüksek bağlanan Propofol, Midazolam, Fentanil, Tiopental ve lokal anesteziklerin (Bupivakain/Ropivakain) aktif serbest fraksiyonu keskin artar → indüksiyon dozlarını %30–50 azalt, rejyonal blok maksimum lokal anestezik dozunu %25–30 düşür (%20 Lipid Emülsiyonu hazır!). Ayrıca düşük albümin Total Ca²⁺ değerini yalancı düşük gösterdiğinden mutlaka doğrudan kan gazı iCa²⁺ ölç. 2) Ağır tromboemboli ve heparin direnci (Antitrombin III kaybı!): İdrarla AT-III, Protein C ve S kaybı ile artmış fibrinojen/Faktör V-VIII (özellikle membranöz nefropatide ve Albümin < 2,0–2,5 g/dL iken) çok yüksek DVT, Pulmoner Emboli (PE) ve Renal Ven Trombozu riski yaratır. AT-III eksikliği UFH (heparin) direnci yapabilir (aPTT/ACT tutmazsa TDP/AT-III konsantresi veya direkt trombin inhibitörü!); kronik antikoagülasyon alanlarda nöroaksiyel öncesi ASRA/ESAIC kesim süreleri zorunludur. 3) İki zıt volüm fenotipi (Underfill vs Overfill) ve diüretik direnci: Yaygın anazarka/ödem yanıltıcıdır — underfill fenotipinde (özellikle çocuk/Minimal Değişiklik Hastalığı, albümin < 2,0) derin intravasküler hipovolemi vardır ve indüksiyonda şok/prerenal ABH yapar! Overfill fenotipinde ise HT ve akciğer ödemi baskındır. Furosemid %95+ albümine bağlanarak tübüle taşındığından ağır hipoalbüminemide diüretik direnci gelişir (yüksek doz IV Furosemid ± seçili refrakter vakada eş zamanlı %20/%25 İnsan Albümini). 4) Hava yolu/solunum ödemi, düşük FRC ve katı asepsi: Yüz/boyun/laringeal ödem (zor hava yolu + ekstübasyon öncesi kaf kaçak testi!) ile bilateral plevral efüzyon/asit (düşük FRC → hızlı desatürasyon!) sık görülür. İdrarla IgG/kompleman kaybı ve kronik steroid/CNI/Rituksimab immünosupresyonu nedeniyle katı aseptik teknik ve kronik steroidde HPA stres doz Hidrokortizon şarttır. 5) NSAİİ/HES yasağı ve elektif erteleme eşiği: NSAİİ’ler (akut ABH/hiperkalemi!) ve HES kesinlikle yasaktır. Kontrolsüz anazarka + semptomatik plevral efüzyon/akciğer ödemi, akut PE/renal ven trombozu, ağır aktif ABH veya Albümin < 2,0 g/dL ile akut relaps tablosu elektif cerrahiyi erteler.',
  },
  cockpitHighlights: [
    {
      label: 'Hipoalbüminemi & LAST',
      value: 'İndüksiyon %30–50 · LA %25–30 ↓',
      detail: 'Albümin < 2,5 → serbest Propofol/BZD/Bupivakain ↑ (%20 Lipid hazır!) · Total Ca yalancı ↓ → direkt iCa²⁺ bak!',
      tone: 'rose',
    },
    {
      label: 'AT-III Kaybı & Tromboz',
      value: 'PE / RVT · Heparin Direnci!',
      detail: 'Membranöz + Alb < 2,0–2,5 = en yüksek tromboz riski! UFH tutmazsa TDP/AT-III · Nöroaksiyelde ASRA süresi!',
      tone: 'amber',
    },
    {
      label: 'Underfill vs Overfill',
      value: 'Ödem ≠ Hipervolemi!',
      detail: 'Underfill (Alb < 2,0): gizli hipovolemi/indüksiyon şoku · Overfill: HT/akciğer ödemi · Furosemid ± %20 Albümin!',
      tone: 'indigo',
    },
    {
      label: 'Hava Yolu · Steroid · Böbrek',
      value: 'Kaf Kaçak · HPA · NSAİİ ✕',
      detail: 'Laringeal ödem + plevral efüzyon (düşük FRC) · IgG kaybı → katı asepsi · Kronik steroidde HPA stres dozu!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Underfill vs Overfill Volüm Fizyolojisi & Diüretik Direnci: Nefrotik sendromda ödem tek tip değildir. "Underfill" (düşük dolum) mekanizmasında ağır hipoalbüminemi (< 2,0 g/dL; özellikle çocuklarda Minimal Değişiklik Hastalığı) plazma onkotik basıncını çökertir, sıvı interstisyuma kaçar ve hasta yaygın anazarkaya rağmen intravasküler olarak ağır hipovolemiktir (RAAS/ADH yüksek, indüksiyonda derin şok ve prerenal ABH!). "Overfill" (aşırı dolum) mekanizmasında ise (özellikle erişkinde) primer distal tübüler ENaC sodyum tutulumu nedeniyle plazma hacmi artmıştır (hipertansiyon, akciğer ödemi). Ayrıca Furosemid %95+ albümine bağlanarak proksimal tübüle sekrete edildiğinden ağır hipoalbüminemide ve tübül içi albümin bağlanmasıyla belirgin diüretik direnci gelişir.',
    'Hipoalbüminemi Farmakokinetiği, LAST & Yalancı Hipokalsemi: Serum albümini < 2,5 g/dL altına indiğinde proteine yüksek oranda bağlanan Propofol, Midazolam, Fentanil, Tiopental, Ropivakain ve Bupivakainin farmakolojik aktif serbest fraksiyonu dramatik yükselir; standart doz indüksiyon ağır hemodinamik kollapsa, standart rejyonal blok dozu ise lokal anestezik sistemik toksisitesine (LAST — nöbet, kardiyak arrest) yol açar. Aynı şekilde kalsiyumun ~%40–45’i albümine bağlı olduğundan Total Ca²⁺ çok düşük görünürken gerçek fizyolojik iCa²⁺ normal olabilir (ancak ağır D vitamini bağlayıcı protein kaybıyla gerçek hipokalsemi de gelişebilir → mutlaka doğrudan kan gazı iCa²⁺ ölç!).',
    'Hiperkoagülabilite (AT-III Kaybı), Renal Ven Trombozu & Heparin Direnci: Glomerüler bariyerden idrarla Antitrombin III (AT-III), Protein C ve S kaybedilirken, karaciğerin hipoalbüminemiye telafi yanıtı olarak Fibrinojen, Faktör V, VIII ve von Willebrand faktörü aşırı üretmesi ve trombosit hiperagregabilitesi şiddetli tromboz eğilimi (DVT, PE, renal ven trombozu) yaratır. Risk özellikle Membranöz Nefropati ve serum Albümin < 2,0–2,5 g/dL zemininde zirve yapar. AT-III eksikliği heparinin (UFH) kofaktörünü ortadan kaldırdığından standart/yüksek doz UFH ile bile hedef aPTT/ACT tutmayabilir (heparin direnci!).',
    'Hava Yolu Ödemi, Solunum Mekaniği & İmmün Yetmezlik: Yaygın yumuşak doku ödemi yüz, dil, epiglot ve larinksi tutarak zor hava yolu ve ekstübasyon sonrası stridor yaratabilir; bilateral plevral efüzyon ve asit fonksiyonel rezidüel kapasiteyi (FRC) azaltıp apne sırasında hızla desatürasyon oluşturur. İdrarla IgG ve kompleman Faktör B/D kaybı (özellikle kapsüllü bakteriler / spontan bakteriyel peritonit!) üzerine eklenen kronik kortikosteroid, CNI (Takrolimus/Siklosporin), MMF, Siklofosfamid veya Rituksimab tedavisi enfeksiyon riskini, HPA ekseni baskılanmasını ve yara iyileşme sorunlarını artırır.',
  ],
  severityClassification: {
    title: 'Nefrotik Sendrom Klinik Fenotipleri ve Perioperatif Risk Evrelemesi',
    rows: [
      {
        stage: 'Evre 1 — Remisyon / Hafif Proteinüri (Albümin ≥ 3,0 g/dL · Ödem Yok)',
        criteria:
          'Proteinüri kontrol altında, normovolemik, plevral efüzyon ve aktif tromboz yok; idame steroid/CNI alıyor olabilir.',
        anestheticImplication:
          'İLERLENEBİLİR. Kronik steroidde HPA stres dozu, CNI devamı, NSAİİ/HES yasağı ve standart tromboprofilaksiyle güvenle yönetilir.',
      },
      {
        stage: 'Evre 2 — Aktif Nefrotik Sendrom: Underfill Fenotipi (Albümin < 2,0–2,5 g/dL · Gizli Hipovolemi)',
        criteria:
          'Yaygın ödemle birlikte taşikardi, ortostaz, soğuk ekstremite, dar POCUS IVC, yüksek hematokrit/BUN/Kr, oligüri.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! Acilde indüksiyon dozunu %30–50, LA dozunu %25–30 azalt; agresif diüretikten kaçın, %20 Albümin / dengeli kristaloidle intravasküler volümü destekle.',
      },
      {
        stage: 'Evre 3 — Aktif Nefrotik Sendrom: Overfill Fenotipi (Anazarka · HT · Plevral Efüzyon / Akciğer Ödemi)',
        criteria:
          'Hipertansiyon, jugüler venöz dolgunluk, ortopne, bilateral plevral efüzyon, asit, yüz/boyun ödemi ve diüretik direnci.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! Yüksek doz IV Furosemid (± seçili refrakter vakada %20 Albümin + tiyazid) ve gerekirse pre-op torasentez/parasentez ile solunum/volüm optimize edilir.',
      },
      {
        stage: 'Evre 4 — Yüksek Tromboz Riski / Aktif VTE (Membranöz · Albümin < 2,0–2,5 · PE / Renal Ven Trombozu)',
        criteria:
          'Yan ağrısı + hematüri + ani ABH (RVT), dispne/taşikardi (PE), terapötik antikoagülasyon veya UFH direnci.',
        anestheticImplication:
          'YÜKSEK PERİOPERATİF PE RİSKİ! Aktif VTE’de elektif cerrahi ertelenir; heparin direncinde AT-III/TDP hazırlığı, nöroaksiyelde katı ASRA/ESAIC kesim süreleri!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Hipoalbüminemide İndüksiyonu %30–50, Lokal Anestezik Dozunu %25–30 Azalt (%20 Lipid Hazır!)',
      content:
        'Albümin < 2,5 g/dL olduğunda Propofol, Midazolam, Fentanil ve Bupivakain/Ropivakainin serbest fraksiyonu keskin artar. İndüksiyon ajanlarını yavaş ve bölünmüş dozlarda %30–50 azaltarak titre et; rejyonal bloklarda (özellikle yüksek hacimli fasyal plan bloklarında!) maksimum lokal anestezik dozunu %25–30 düşür, USG kılavuzluğu kullan ve %20 Lipid Emülsiyonunu salonda erişilebilir tut. Kalsiyum değerlendirmesinde albümin düzeltmesi yerine daima doğrudan kan gazı iCa²⁺ ölç.',
    },
    {
      number: 2,
      title: 'Ödem ≠ Hipervolemi: İndüksiyon Öncesi Underfill vs Overfill Ayrımını Mutlaka Yap!',
      content:
        'Yaygın anazarka görüp hastaya körlemesine yüksek doz Furosemid vermek, underfill fenotipindeki (özellikle albümin < 2,0 g/dL) hastayı derin hipovolemik şoka ve akut tübüler nekroza sokar! POCUS (IVC kollapsı, akciğer B-çizgileri/plevral efüzyon), ortostaz, kan basıncı ve hematokrit/BUN ile volüm durumunu doğrula. Overfill/refrakter ödemde diüretik direncini kırmak için yüksek doz IV Furosemid (± seçili ağır hipoalbüminemide eş zamanlı %20/%25 İnsan Albümini ve ardışık tiyazid blokajı) kullanılır.',
    },
    {
      number: 3,
      title: 'AT-III Kaybına Bağlı VTE / Renal Ven Trombozu & UFH (Heparin) Direncini Yönet',
      content:
        'KDIGO 2021 uyarınca özellikle Membranöz Nefropatide ve Albümin < 2,0–2,5 g/dL iken profilaktik/terapötik antikoagülasyon endikedir; ameliyathanede mutlaka aralıklı pnömatik kompresyon (IPC) ve erken mobilizasyon uygulanır. Kardiyak/vasküler cerrahide veya antikoagülasyon sırasında AT-III eksikliğine bağlı UFH direnci (beklenen aPTT/ACT sağlanamaması!) gelişirse ek heparin yüklemek yerine TDP veya AT-III konsantresi (ya da direkt trombin inhibitörü Bivalirudin/Argatroban) değerlendirilir. Terapötik antikoagülasyon alanlarda nöroaksiyel blok öncesi ASRA/ESAIC kesim süreleri eksiksiz doğrulanır.',
    },
    {
      number: 4,
      title: 'Zor Hava Yolu, Düşük FRC ve Ekstübasyon Öncesi Kaf Kaçak Testi',
      content:
        'Yaygın anazarka, yüz/boyun ödemi ve kronik steroid Cushingoid görünümü laringoskopiyi zorlaştırabilir; bilateral plevral efüzyon ve asit ise FRC’yi düşürerek indüksiyonda saniyeler içinde desatürasyon yaratır → baş 30° elevasyonda preoksijenasyon, videolaringoskopi hazırlığı, küçük çaplı ETT seçeneği ve yüksek PEEP kullanılır. Ekstübasyon öncesi belirgin yüz/boyun ödemi veya uzun vaka varsa laringeal ödemi dışlamak için mutlaka kaf kaçak (cuff-leak) testi yapılır.',
    },
    {
      number: 5,
      title: 'NSAİİ / HES Yasağı, HPA Stres Steroidi, CNI Devamı & Katı Asepsi',
      content:
        'NSAİİ’ler afferent vazokonstriksiyonla ağır ABH ve hiperkalemi, HES kolloidleri ise ozmotik nefroz yapar — ikisi de kesinlikle yasaktır! Kronik prednizolon (≥ 5 mg/gün > 3 hafta) alan hastalarda indüksiyonda HPA stres doz IV Hidrokortizon (50–100 mg) uygulanır; eşlik eden Takrolimus/Siklosporin ameliyat sabahı atlanmaz (Siklosporin NDNMB’yi uzatır → kantitatif TOF ≥ 0,95!). İdrarla IgG kaybı ve immünosupresyon nedeniyle tüm damar yolları ve kateterlerde katı aseptik teknik şarttır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'İntravasküler Volüm & OAB (Underfill vs Overfill)',
      direction: 'stable',
      target: 'OAB ≥ 65–70 mmHg · POCUS / Dinamik PPV-SVV ile Övolemi',
      rationale:
        'Underfill hastada gizli hipovolemi indüksiyon şoku ve ABH; overfill hastada ise fazla kristaloid akciğer ödemi ve laringeal ödem yapar.',
    },
    {
      parameter: 'Solunum & Oksijenasyon (Düşük FRC)',
      direction: 'up',
      target: 'SpO₂ ≥ %95 · Baş 30° Elevasyon · PEEP 6–10 cmH₂O',
      rationale:
        'Bilateral plevral efüzyon ve asit FRC’yi keskin düşürerek indüksiyonda hızlı desatürasyon ve post-op atelektazi oluşturur.',
    },
    {
      parameter: 'Antikoagülasyon & Heparin Yanıtı (AT-III)',
      direction: 'stable',
      target: 'IPC + Erken Profilaksi · UFH Direncinde aPTT/ACT Doğrula',
      rationale:
        'AT-III kaybı hem perioperatif PE/renal ven trombozuna hem de standart UFH dozlarına yanıtsızlığa yol açar.',
    },
    {
      parameter: 'Doğrudan Kan Gazı iCa²⁺ & Elektrolitler',
      direction: 'stable',
      target: 'iCa²⁺ ≥ 1,10 mmol/L (Total Ca’ya Güvenme!) · K⁺ 3,5–5,0 · Na⁺ > 130',
      rationale:
        'Hipoalbüminemi Total Ca’yı yalancı düşürür; yoğun diüretik ve ADH uyarısı ise hipokalemi ve hipervolemik hiponatremi yaratır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NSAİİ’ler (İbuprofen, Diklofenak, Ketorolak, Deksketoprofen, COX-2) ve HES Kolloidleri',
        detail:
          'Nefrotik sendromda renal perfüzyon prostaglandinlere bağımlıdır (özellikle underfill ve CNI zemininde); NSAİİ’ler akut ABH ve hiperkalemi, HES ise ozmotik nefroz yapar.',
        alternative: 'Parasetamol, USG kılavuzluğunda azaltılmış dozlu rejyonal blok ve Remifentanil/Fentanil.',
      },
      {
        agent: 'Standart / Yüksek Doz Lokal Anestezikler (Bupivakain, Ropivakain — Albümin < 2,5 g/dL’de)',
        detail:
          'Düşük albümin ve α₁-asit glikoprotein dengesizliği serbest lokal anestezik fraksiyonunu artırarak konvülziyon ve kardiyak arrest (LAST) eşiğini düşürür.',
        alternative: 'Maksimum lokal anestezik dozunu %25–30 azalt, USG kılavuzluğu + yavaş fraksiyone enjeksiyon uygula (%20 Lipid hazır!).',
      },
      {
        agent: 'Underfill Fenotipinde (Albümin < 2,0 · Gizli Hipovolemi) Agresif Tek Başına Diüretik',
        detail:
          'İntravasküler hacmi daha da boşaltarak derin hipotansiyon, prerenal ABH ve renal ven trombozu tetikler.',
        alternative: 'Önce POCUS ile intravasküler dolumu doğrula; underfill’de %20 Albümin / dengeli kristaloidle volümü destekle.',
      },
      {
        agent: 'Terapötik Antikoagülasyon Altında ASRA Süresi Dolmadan Nöroaksiyel Blokaj',
        detail:
          'Yüksek tromboz riski nedeniyle LMWH, varfarin veya DOAC alan hastalarda kesim süresi beklenmeden yapılan spinal/epidural blok epidural hematoma yol açar.',
        alternative: 'ASRA/ESAIC kesim sürelerini ve aPTT/INR/anti-Xa düzeyini doğrula; uygun değilse genel anestezi seç.',
      },
    ],
    caution: [
      {
        agent: 'Propofol, Midazolam ve Fentanil (Ağır Hipoalbüminemi < 2,5 g/dL)',
        detail:
          'Artmış serbest ilaç fraksiyonu ve olası underfill hipovolemisi nedeniyle standart indüksiyon dozları derin hipotansiyon ve uzamış sedasyon yapar.',
        alternative: 'İndüksiyon dozlarını %30–50 azaltıp yavaş titre et (gerekirse Etomidat); anestezi derinliğini BIS ile izle.',
      },
      {
        agent: 'Unfraksiyone Heparin — UFH (AT-III Eksikliğine Bağlı Heparin Direnci)',
        detail:
          'İdrarla AT-III kaybı nedeniyle standart UFH dozlarıyla hedef aPTT/ACT elde edilemeyebilir (özellikle kardiyak/vasküler cerrahide!).',
        alternative: 'ACT/aPTT yanıtını yakından doğrula; dirençte TDP, AT-III konsantresi veya direkt trombin inhibitörü düşün.',
      },
      {
        agent: 'Furosemid (Ağır Hipoalbüminemide Diüretik Direnci & Hipokalemi)',
        detail:
          'Furosemidin proksimal tübüle taşınması albümine bağlıdır; düşük albüminde standart dozlar etkisiz kalabilir.',
        alternative: 'Overfill/refrakter ödemde yüksek doz IV Furosemid (veya sürekli infüzyon) ± seçili vakada eş zamanlı %20/%25 İnsan Albümini; K⁺ ve Mg²⁺ izle.',
      },
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Eşlik Eden CNI / KBH / Hipokalemi)',
        detail:
          'Siklosporin, eşlik eden KBH veya diüretik kaynaklı hipokalemi NDNMB süresini uzatır.',
        alternative: 'Sisatrakuryum/Atrakuryum veya titre Roküronyum + kantitatif TOF ≥ 0,95.',
      },
    ],
    preferred: [
      {
        agent: 'İnsan Albümini (%20 / %25 — Underfill Şoku & Refrakter Diüretik Direncinde)',
        detail:
          'İntravasküler onkotik basıncı artırarak underfill hipotansiyonunu düzeltir ve seçili refrakter ödemde IV Furosemidin tübüler ulaşımını destekler (overfill/akciğer ödeminde dikkatli!).',
      },
      {
        agent: 'Hidrokortizon (HPA Stres Dozu) & Remifentanil / Fentanil + Sisatrakuryum',
        detail:
          'Kronik steroid baskılanmasında adrenal krizi önler; organ-bağımsız/kısa etkili ajanlar böbrek rezervi azalmış hastada güvenli derlenme sağlar.',
      },
      {
        agent: 'Dengeli Tamponlu Kristaloidler (Kontrollü / Hedefe Yönelik) & Aralıklı Pnömatik Kompresyon (IPC)',
        detail:
          'Hiperkloremik asidoz yapmadan kontrollü volüm sağlar; IPC + erken mobilizasyon perioperatif PE riskini azaltır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kortikosteroidler (Prednizolon / Metilprednizolon)',
        action: 'stress_dose',
        actionLabel: 'Devam Et + Orta-Majör Cerrahide HPA Stres Dozu',
        timing: 'Ameliyat sabahı alınır + orta/majör cerrahide indüksiyonda IV Hidrokortizon 50–100 mg',
        rationale:
          'Uzun süreli yüksek doz steroid HPA eksenini baskılar; stres dozu verilmezse refrakter vazoplejik şok gelişir.',
      },
      {
        drugClass: 'Kalsinörin İnhibitörleri (Takrolimus, Siklosporin) & Mikofenolat',
        action: 'continue',
        actionLabel: 'Ameliyat Sabahı Devam Et',
        timing: 'Az suyla zamanında alınır (relapsı önlemek için kesilmez)',
        rationale:
          'İmmünosupresyonun kesilmesi nefrotik relapsı tetikler; Siklosporinin NMB uzatma ve CYP3A4 etkileşimi gözetilir.',
      },
      {
        drugClass: 'ACEi / ARB (Antiproteinürik) & Profilaktik/Terapötik Antikoagülanlar',
        action: 'individualize',
        actionLabel: 'ACEi/ARB Majör Cerrahide Sabah Kes · Antikoagülanı ASRA’ya Göre Köprüle',
        timing: 'ACEi/ARB 24 sa önce (hipotansiyon/ABH koruması); antikoagülanlar kanama/tromboz dengesine göre',
        rationale:
          'Underfill hipovolemi + sabah alınan ACEi/ARB indüksiyonda derin şok ve ABH yapar; yüksek tromboz riskinde antikoagülasyona en kısa sürede dönülür.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Nefrotik Relaps (Albümin < 2,0 g/dL, Kontrolsüz Anazarka, Semptomatik Plevral Efüzyon / Akciğer Ödemi, Aktif VTE / RVT veya Evre 2–3 ABH)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele',
      detail:
        'Ağır hipoalbüminemi (LAST/şok/yara ayrılması), solunum yetmezliği ve ölümcül PE riski çok yüksektir; nefrolojiyle remisyon/diürez/antikoagülasyon optimizasyonu sonrası planlanır.',
    },
    {
      condition: 'Remisyon veya Hafif Stabil Proteinüri (Albümin ≥ 3,0 g/dL · Ödem / Efüzyon / Tromboz Yok)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (HPA Steroid · NSAİİ ✕ · Tromboprofilaksi)',
      detail:
        'Standart böbrek koruması, HPA stres steroidi ve mekanik/farmakolojik VTE profilaksisiyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Volüm Fenotipi & Tromboz Taraması: Etiyolojiyi (Minimal Değişiklik, FSGS, Membranöz Nefropati, diyabetik nefropati, SLE, amiloidoz) belirle. Bacak şişliği asimetrisi, yan ağrısı/hematüri (renal ven trombozu!), dispne/plöretik ağrı (PE!), ortopne, yüz/boyun ödemi ve ortostazı muayene et (POCUS ile IVC + plevral efüzyon/asit değerlendirmesi çok değerlidir!).',
        'İmmünosupresyon & İlaç Listesi: Steroid dozu/süresi (HPA!), CNI/MMF/Rituksimab, kronik antikoagülanlar (LMWH/varfarin/DOAC — son doz saati!) ve diüretik rejimini eksiksiz kaydet.',
      ],
      diagnosticsAndLabs: [
        'Güncel Laboratuvar & Görüntüleme: Serum albümin (< 2,0–2,5 = kritik!), spot UPCR/24 sa proteinüri, kreatinin/eGFR, BUN, direkt kan gazı iCa²⁺ (Total Ca’ya güvenme!), K⁺, Na⁺ (hipervolemik hiponatremi!), Mg²⁺, tam kan sayımı (hemokonsantrasyon/MMF sitopenisi), PT/aPTT/fibrinojen, 12-derivasyon EKG ve semptomatik/yaygın ödemde akciğer grafisi veya toraks USG (plevral efüzyon!).',
      ],
      optimizationAndConsults: [
        'Preoperatif Optimizasyon: Semptomatik büyük plevral efüzyon veya gergin asit varsa ameliyat öncesi drenaj değerlendirilir; antikoagülan köprülemesi ve ağır diüretik direnci nefroloji/hematoloji ile koordine edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Doz-Azaltılmış Genel veya USG Rejyonal Anestezi: ASRA koagülasyon kriterleri uygunsa USG kılavuzluğunda periferik sinir bloğu (%25–30 azaltılmış lokal anestezik dozuyla!) faydalıdır; ancak anazarka ve antikoagülasyon nedeniyle nöroaksiyel bloklarda anatomik zorluk ve epidural hematom riski dikkatle tartılır. Genel anestezide indüksiyon %30–50 azaltılır.',
      ],
      monitoringAndAccess: [
        'Zor Damar Yolu, POCUS / Arteriyel İzlem & Katı Asepsi: Anazarka periferik venöz erişimi ve NIBP ölçümünü zorlaştırabilir — erken USG kılavuzluğunda IV/arteriyel kanülasyon ve maksimum aseptik bariyer kullanılır. Ağır nefrotik/majör vakada invaziv arteriyel kateter (OAB + direkt iCa²⁺/K⁺/AKG + dinamik PPV/SVV) ve Foley sonda (saatlik idrar!) şarttır.',
      ],
      airwayManagement: [
        'Laringeal Ödem & Hızlı Desatürasyon Koruması: Baş 30° elevasyonda etkin preoksijenasyon, videolaringoskopi ve bir numara küçük ETT hazır bulundurulur (gergin asit/steroid reflüsü varsa modifiye RSI!).',
      ],
      inductionAndMaintenance: [
        'HPA Stres Steroidi & Titre İndüksiyon: Kronik steroid kullanan hastada indüksiyonda IV Hidrokortizon 50–100 mg verilir. Propofol/Midazolam/Fentanil %30–50 azaltılarak yavaş titre edilir (underfill şok riskinde Etomidat + hazır Noradrenalin!).',
      ],
      ventilationFluidPosition: [
        'Düşük FRC Ventilasyonu, Akıllı Sıvı & IPC: Plevral efüzyon/asit kaynaklı atelektaziye karşı PEEP 6–10 cmH₂O ve akciğer koruyucu tidal hacim (6–8 mL/kg IBW) uygulanır. Sıvı seçiminde HES kesinlikle yasaktır; underfill’de %20 Albümin / kontrollü dengeli kristaloid, overfill’de sıkı sıvı kısıtlaması yapılır. İndüksiyondan itibaren aralıklı pnömatik kompresyon (IPC) çalıştırılır; ödemli hassas cilt jel pedlerle korunur.',
      ],
      emergenceAndExtubation: [
        'Kaf Kaçak Testi & Tam Derlenme: Yüz/boyun ödemi veya uzun vaka sonrası ekstübasyondan önce laringeal ödemi dışlamak için kaf kaçak testi (cuff-leak) ve kantitatif TOF ≥ 0,95 doğrulanır; baş yukarı pozisyonda ekstübe edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Solunum, Tromboz & Enfeksiyon İzlemi: Ağır anazarka, plevral efüzyon, laringeal ödem veya yüksek PE riskli hastalar PACU/YBÜ’de sürekli SpO₂, saatlik idrar, günlük kreatinin/K⁺ ve yeni dispne/yan ağrısı/bacak şişliği açısından yakından izlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ Kesin Yasak · Azaltılmış Dozlu Multimodal Analjezi: Parasetamol, azaltılmış dozlu rejyonal bloklar ve titre kısa etkili opioidler kullanılır; NSAİİ’ler kesinlikle yasaktır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Erken Tromboprofilaksi & Yara İyileşmesi: Cerrahi hemostaz sağlanır sağlanmaz (genellikle 6–24 saat içinde) farmakolojik tromboprofilaksi/antikoagülasyon yeniden başlatılır; ağır hipoalbüminemi + steroid nedeniyle yara ayrılması ve enfeksiyon (özellikle peritonit/selülit) yakından takip edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'nephrotic-underfill-overfill-last',
      title: 'Underfill vs Overfill Volüm Ayrımı, Diüretik Direnci & Hipoalbüminemi LAST Matrisi',
      badge: 'Volüm & Farmakoloji',
      tone: 'indigo',
      items: [
        'Underfill Fenotipi (Albümin < 2,0 · Özellikle Çocuk / Minimal Değişiklik): Düşük onkotik basınç → yaygın ödeme rağmen intravasküler hipovolemi (kollabe IVC, taşikardi, yüksek Htc/BUN) → agresif diüretik ✕, %20 Albümin / kontrollü dengeli kristaloid!',
        'Overfill Fenotipi (Özellikle Erişkin): Primer renal Na⁺ tutulumu → HT, dolgun IVC, akciğer ödemi/plevral efüzyon → sıvı/tuz kısıtlaması + yüksek doz IV Furosemid (± seçili refrakter vakada eş zamanlı %20 Albümin + tiyazid).',
        'Hipoalbüminemi İlaç & LAST Kuralı (< 2,5 g/dL): Propofol/Midazolam/Fentanil indüksiyonunu %30–50 azalt; Bupivakain/Ropivakain maksimum dozunu %25–30 düşür (%20 Lipid Emülsiyonu hazır!); Total Ca yerine doğrudan kan gazı iCa²⁺ ölç!',
      ],
    },
    {
      id: 'nephrotic-thrombosis-at3-heparin',
      title: 'Nefrotik Tromboembolizm (KDIGO 2021), AT-III Heparin Direnci & Enfeksiyon Koruması',
      badge: 'Tromboz & İmmün',
      tone: 'amber',
      items: [
        'En Yüksek VTE / Renal Ven Trombozu Riski: Membranöz Nefropati + serum Albümin < 2,0–2,5 g/dL (KDIGO 2021 kanama riski düşükse profilaktik/terapötik antikoagülasyon önerir).',
        'AT-III Kaybı & UFH (Heparin) Direnci: İdrarla AT-III kaybı nedeniyle standart/yüksek UFH dozlarıyla aPTT/ACT hedefe ulaşmayabilir → dirençte TDP, AT-III konsantresi veya direkt trombin inhibitörü (Bivalirudin/Argatroban) değerlendir.',
        'İmmünosupresyon & IgG Kaybı: Kapsüllü bakterilere (pnömokok, spontan bakteriyel peritonit!) yüksek duyarlılık → katı asepsi; kronik steroidde indüksiyonda IV Hidrokortizon 50–100 mg stres dozu.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Nefrotik Sendromda Perioperatif Kriz: Akut Pulmoner Emboli (PE), LAST & Laringeal Ödem / Underfill Şoku',
    subtitle:
      'AT-III kaybına bağlı ani intraoperatif PE, hipoalbüminemik lokal anestezik toksisitesi veya ekstübasyon hava yolu obstrüksiyonu yönetimi',
    triggers: [
      'Ağır hipoalbüminemi (< 2,0–2,5 g/dL) ve immobilizasyon zemininde akut DVT / PE / renal ven trombozu',
      'Albümin < 2,5 g/dL hastada standart doz lokal anestezikle periferik/fasyal blok sonrası ani LAST',
      'Underfill hastada standart Propofol indüksiyonuyla derin şok veya anazarkada ekstübasyon sonrası laringeal ödem',
    ],
    recognition: [
      'Akut PE: Ani EtCO₂ çöküşü, derin hipoksemi, taşikardi, akut sağ kalp yüklenmesi/hipotansiyon',
      'Hipoalbüminemik LAST: Blok sonrası dakikalar içinde metalik tat/kulak çınlaması, ajitasyon, jeneralize nöbet, geniş QRS, VT/VF veya asistoli',
      'Laringeal Ödem / Underfill Şok: Ekstübasyon sonrası ani inspiratuvar stridor/obstrüksiyon; indüksiyonda kollabe IVC ile vazopresöre dirençli hipotansiyon',
    ],
    immediateSteps: [
      '1. AKUT PULMONER EMBOLİ (PE) İSE: Derhal %100 O₂, aşırı sıvı yüklemeden Noradrenalinle sağ ventrikül perfüzyon basıncını koru, TTE/TEE ile sağ ventrikül yüklenmesini doğrula ve tam antikoagülasyon (UFH direnci gelişirse AT-III/TDP veya direkt trombin inhibitörü!) + masif PE’de tromboliz/trombektomi/VA-ECMO protokolünü başlat!',
      '2. HİPOALBÜMİNEMİK LAST İSE: Lokal anestezik enjeksiyonunu anında kes, hava yolunu koru (%100 O₂), nöbette düşük doz benzodiazepin (Propofol değil!) ve DERHAL %20 Lipid Emülsiyonu (1,5 mL/kg IV bolus → 0,25 mL/kg/dk infüzyon) başlat (arrestte adrenalin ≤ 1 mcg/kg, vazopresinden kaçın)!',
      '3. LARİNGEAL ÖDEM VEYA UNDERFİLL ŞOKUNDA: Stridorda baş 45° elevasyon, %100 O₂ CPAP, nebülize Adrenalin + IV Deksametazon/Hidrokortizon ve başarısızsa erken videolaringoskopik re-entübasyon (küçük ETT!) uygula. Underfill şokunda %20 İnsan Albümini + Noradrenalin + kronik steroid varsa IV Hidrokortizon 100 mg (adrenal kriz!) ver!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=pe',
    portalEmergencyLabel: 'Anestezi Acilleri: Akut Pulmoner Emboli (PE) Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Serum albümin (< 2,0–2,5 kritik!), UPCR, kreatinin, doğrudan kan gazı iCa²⁺ (Total Ca ✕!), K⁺, koagülasyon ve POCUS volüm fenotipi (Underfill vs Overfill) belirlendi',
    'Elektif erteleme eşiği kontrol edildi (Alb < 2,0 aktif relaps, semptomatik plevral efüzyon, akut PE/RVT veya ağır ABH = ertele)',
    'Hipoalbüminemi nedeniyle Propofol/Midazolam/Fentanil indüksiyonu %30–50, rejyonal lokal anestezik maksimum dozu %25–30 azaltıldı (%20 Lipid hazır!)',
    'Kronik steroidde HPA stres doz IV Hidrokortizon (50–100 mg) hazırlandı; CNI devam edildi; NSAİİ ve HES kesinlikle dışlandı',
    'Mekanik VTE profilaksisi (IPC) başlatıldı, kronik antikoagülanlarda ASRA kesim süreleri ve AT-III kaynaklı UFH direnci olasılığı gözden geçirildi',
    'Baş 30° elevasyon + PEEP (düşük FRC), videolaringoskopi/küçük ETT, katı asepsi ve ekstübasyon öncesi kaf kaçak testi (laringeal ödem!) planlandı',
  ],
  contextualLinks: [
    {
      label: 'Kronik Böbrek Hastalığı (KBH) & SDBY / Diyaliz (Renal Rezerv & Organ-Bağımsız İlaçlar)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'Akut Böbrek Hasarı — ABH (Underfill Prerenal ABH & NSAİİ/HES Yasağı)',
      href: '#arac=comorbidities&sub=acute-kidney-injury',
      badge: 'Renal',
    },
    {
      label: 'Venöz Tromboembolizm — DVT / PE (AT-III Eksikliği & Perioperatif Antikoagülasyon)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Vasküler',
    },
    {
      label: 'Akut Pulmoner Emboli (PE) Kriz Protokolü (Membranöz Nefropati & Alb < 2,0 Riski)',
      href: '#arac=emergencies&sub=pe',
      badge: 'Acil',
    },
    {
      label: 'Lokal Anestezik Sistemik Toksisitesi — LAST (Hipoalbüminemi Riski & %20 Lipid)',
      href: '#arac=emergencies&sub=last',
      badge: 'Acil',
    },
    {
      label: 'Adrenal Kriz Protokolü (Kronik Prednizolonda HPA Stres Steroidi)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil',
    },
    {
      label: 'Plevral Efüzyon (Nefrotik Bilateral Efüzyon · Düşük FRC & Drenaj Kriterleri)',
      href: '#arac=comorbidities&sub=pleural-effusion',
      badge: 'Solunum',
    },
    {
      label: 'Ağır Malnütrisyon & Yeme Bozuklukları (Ağır Hipoalbüminemi Farmakokinetiği & LAST)',
      href: '#arac=comorbidities&sub=malnutrition-and-eating-disorders',
      badge: 'Özel Pop.',
    },
    {
      label: 'Hipokalsemi (Hipoalbüminemide Yalancı Düşük Total Ca → Doğrudan Kan Gazı iCa²⁺!)',
      href: '#arac=comorbidities&sub=hypocalcemia',
      badge: 'Renal',
    },
    {
      label: 'Furosemid Protokolü (Hipoalbüminemik Diüretik Direnci & %20 Albümin Kombinasyonu)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
    {
      label: 'Hidrokortizon Protokolü (Kronik Steroid Kullanan Hastada HPA Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'İbuprofen / NSAİİ Protokolü (Nefrotik Sendromda Akut ABH Kesin Yasağı)',
      href: '#tedavi=ibuprofen',
      badge: 'İlaç',
    },
    {
      label: 'Yatak Başı AKG & Elektrolit Analizi (Doğrudan iCa²⁺ · K⁺ · Na⁺ Takibi)',
      href: '#arac=abg',
      badge: 'AKG',
    },
  ],
  references: [
    {
      citation:
        'KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases. Kidney Int. 2021;100(4S):S1–S276.',
      type: 'guideline',
      note: 'Nefrotik sendromda albümin < 2,0–2,5 g/dL ve membranöz nefropati tromboprofilaksi kriterleri, diüretik direnci (%20 albümin/ardışık blokaj), immünosupresyon ve enfeksiyon koruması.',
    },
    {
      citation:
        'Kerlin BA, Ayoob R, Smoyer WE. Epidemiology and pathophysiology of nephrotic syndrome-associated thromboembolic disease. Clin J Am Soc Nephrol. 2012;7(3):513–520.',
      type: 'textbook',
      note: 'Antitrombin III, Protein C/S idrar kaybı, renal ven trombozu, pulmoner emboli ve AT-III eksikliğine bağlı heparin (UFH) direnci mekanizmaları.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Renal Disease (Glomerular Disease & Nephrotic Syndrome) & ASRA Regional Anesthesia in the Patient Receiving Antithrombotic Therapy Guidelines.',
      type: 'textbook',
      note: 'Underfill vs overfill volüm yönetimi, hipoalbüminemiye bağlı artmış serbest Propofol/LA (LAST) riski, laringeal ödem/kaf kaçak testi ve antikoagülasyon altında nöroaksiyel güvenlik.',
    },
  ],
};
