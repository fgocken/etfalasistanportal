import { ComorbidityDefinition } from '../../types/comorbidities';

export const asthma: ComorbidityDefinition = {
  id: 'asthma',
  name: 'Astım (Bronşiyal Astım & Status Astmatikus)',
  englishName:
    'Bronchial Asthma (GINA 2026) — Perioperative Airway Optimization, Bronchospasm Prevention, AERD/NSAID Rules & Dynamic Hyperinflation Rescue',
  shortCode: 'Astım',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  aliases: [
    'Astım',
    'Bronşiyal Astım',
    'Asthma',
    'Bronchial Asthma',
    'Status Astmatikus',
    'Status Asthmaticus',
    'Bronkospazm',
    'Reaktif Havayolu',
    'GINA',
    'GINA 2026',
    'MART',
    'AERD',
    'Samter Triadı',
    'Aspirin Duyarlı Astım',
    'Oto-PEEP',
    'Auto-PEEP',
    'Dinamik Hiperinflasyon',
    'Salbutamol',
    'Sevofluran',
    'Ketamin',
  ],
  tags: [
    { label: 'İyi Kontrollü Astım: < %2 Risk · Kontrolsüz: 2× Mortalite / 3× Pnömoni!', tone: 'amber' },
    { label: 'Propofol · Ketamin · Sevofluran ✅ · Desfluran / Histamin / Karboprost ❌', tone: 'rose' },
    { label: 'Oto-PEEP’i Önle: Düşük RR (8–12) · Uzun Ekspiryum (I:E 1:3–1:5) · Permisif Hiperkapni', tone: 'indigo' },
    { label: 'GINA 2026 (ICS-Formoterol) · AERD / NSAİİ & HPA Stres Steroid Kuralı', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · GINA Strategy Report 2026 · Silvanus RCT (Anesthesiology 2004) · Woods & Sladen (BJA) · Stoelting’s 8. Baskı · Miller’s 9. Baskı',
  summary:
    'Astım, kronik havayolu inflamasyonu, bronşiyal hiperreaktivite ve değişken/geri dönüşlü ekspiratuar hava akımı kısıtlanması (GINA 2026 pozitif bronkodilatör yanıtı: `FEV₁ ≥ %12` ve `≥ 200 mL`) ile seyreden en sık kronik solunum hastalıklarından biridir. **İyi kontrollü astımda** perioperatif bronkospazm insidansı **< %2** iken, **son 1–3 ayda kontrolsüz astım** (aktif wheezing, gece uyanması, sık kurtarıcı kullanımı, yakın atak/hastane yatışı) postoperatif pnömoniyi **3 kat**, mortaliteyi **2 kat** artırır. Altın perioperatif strateji: (1) tüm inhaler/kontrol edici ilaçları (GINA 2026 **ICS-Formoterol**) **kesintisiz sürdürmek** ve kontrolsüz elektif hastayı **pre-op 5 gün oral Metilprednizolon 40 mg + Salbutamol** ile optimize etmek, (2) mümkünse **rejyonal anestezi veya LMA** seçip ETT gerekiyorsa **derin düzlemde** (**Propofol/Ketamin + Sevofluran + IV Lidokain**) entübe etmek, (3) **Desfluran, histamin salgılatan ajanlar, non-selektif β-blokerler, obstetrikte Karboprost (PGF2α) ve AERD’de NSAİİ’lerden** kaçınmak ve (4) ağır bronkospazmda **uzun ekspirasyon (`I:E 1:3–1:5`) + permisif hiperkapni + oto-PEEP dekompresyonu** uygulamaktır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASTIMDA ASLA YAPMA',
    message:
      '1) AKTİF WHEEZİNG, GECE SEMPTOMLARI VEYA SON 4 HAFTADA AKUT ASTIM ATAĞI / ACİL BAŞVURUSU OLAN HASTAYI ELEKTİF CERRAHİYE ALMA — ÖNCE 5 GÜN SİSTEMİK STEROİD + BRONKODİLATÖR İLE OPTİMİZE ET! 2) DESFLURAN, HİSTAMİN SALGILATAN AJANLAR (ATRAKÜRYUM / MİVAKÜRYUM / HIZLI MORFİN), NON-SELEKTİF β-BLOKERLER (PROPRANOLOL / TİMOLOL GÖZ DAMLASI!) VE OBSTETRİKTE KARBOPROST (PGF2α — ÖLÜMCÜL BRONKOSPAZM!) KESİNLİKLE YASAKTIR! 3) AERD (SAMTER TRİADI: ASTIM + NAZAL POLİP + ASPİRİN DUYARLILIĞI) HASTASINA ASLA NSAİİ (KETOROLAK, İBUPROFEN, DİKLOFENAK, DEKSKETOPROFEN) VERME! 4) ŞİDDETLİ BRONKOSPAZMDA ANİ HİPOTANSİYON / PEA ARREST GELİŞİRSE İLK AKLA OTO-PEEP (DİNAMİK HİPERİNFLASYON) GELSİN — DEVREYİ 10–20 SN AYIRIP HAPSOLMUŞ HAVAYI BOŞALT!',
  },
  cockpitHighlights: [
    {
      label: 'Kontrol & Optimizasyon',
      value: 'İnhaler DEVAM · Pre-op Salbutamol',
      detail: 'Kontrolsüz astımda 5 gün PO Metilprednizolon 40 mg + Salbutamol (Silvanus RKÇ) entübasyon bronkospazmını kırar!',
      tone: 'amber',
    },
    {
      label: 'Anestezi & Havayolu',
      value: 'Rejyonal > LMA > Derin ETT',
      detail: 'Propofol / Ketamin + Sevofluran + IV Lidokain ✅ · Desfluran & hafif düzlemde entübasyon KESİNLİKLE ❌!',
      tone: 'indigo',
    },
    {
      label: 'Bronkospazm Ventilasyonu',
      value: 'RR 8–12 · I:E 1:3–1:5 · PEEP 0–5',
      detail: 'Ppeak ↑ ama Pplato normal + köpekbalığı yüzgeci EtCO₂! Oto-PEEP hipotansiyonunda devreyi 10–20 sn ayır!',
      tone: 'rose',
    },
    {
      label: 'Gizli Tuzaklar (AERD & HPA)',
      value: 'Samter: NSAİİ ❌ · Stres Steroid?',
      detail: 'Nazal polip + astım = NSAİİ verme! Kronik/sık OCS kullanımı varsa HPA supresyonu için IV Hidrokortizon ekle.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Havayolu Daralması & Refleks Bronkokonstriksiyon: Kronik eozinofilik/Th2 (veya non-Th2) inflamasyon → bronşiyal düz kas hipertrofisi, mukozal ödem ve yapışkan mukus tıkaçları oluşturur. Trakeal entübasyon, soğuk/kuru gazlar veya hafif anestezi düzlemi vagal afferentleri uyararak **kolinerjik M₃ aracılı ani ağır bronkospazm** tetikler.',
    'Dinamik Hiperinflasyon & Oto-PEEP (Mekanik Ventilasyondaki #1 Ölüm Nedeni!): Daralmış küçük havayolları ekspirasyon sırasında erken kapanır ve alveollerin boşalması gecikir. Solunum hızı yüksek veya ekspirasyon süresi kısa tutulursa her nefeste bir önceki havanın bir kısmı akciğerde hapsolur (**breath stacking → Oto-PEEP**) → intratorasik basınç fırlayarak **venöz dönüşü keser (obstrüktif şok / kardiyak tamponad fizyolojisi!)**, barotravma/tansiyon pnömotoraks ve PEA arrest yapar!',
    '“Sessiz Akciğer” & Normokapni/Hiperkapni Kırmızı Bayrağı: Akut astım atağında başlangıçta hiperventilasyonla `PaCO₂ < 35 mmHg` görülür; hastada **`PaCO₂`’nin “normale” (`40–45 mmHg`) yükselmesi** iyileşme değil **solunum kas yorgunluğu ve yaklaşan solunum arrestinin** habercisidir! Oskültasyonda hışıltının kaybolması (**sessiz akciğer**) kritik hava akımı durmasını gösterir.',
    'AERD (Samter Triadı) Mekanizması: Erişkin astımlıların **%7–10’unda** (ağır astımda %15) COX-1 inhibisyonu (Aspirin, Ketorolak, İbuprofen, Diklofenak) araşidonik asidi 5-lipoksijenaz yoluna kaydırır → masif **sisteinil lökotrien (`LTC₄/D₄/E₄`)** fırtınasıyla dakikalar içinde hayatı tehdit eden bronkospazm ve anafilaktoid tablo patlar!',
  ],
  severityClassification: {
    title: 'GINA 2026 Astım Kontrol & Perioperatif Risk Katmanlaması',
    rows: [
      {
        stage: 'İyi Kontrollü Astım (GINA Basamak 1–3 · Son 4 Hafta Semptomsuz)',
        criteria: 'Gündüz semptomu ≤ 2/hf, gece uyanması yok, kurtarıcı kullanımı ≤ 2/hf, aktivite kısıtlılığı yok, son 1 yılda ağır atak yok, oskültasyon temiz',
        anestheticImplication:
          'Perioperatif bronkospazm riski **< %2**. Mevcut inhalerler (ICS-Formoterol / ICS) ameliyat sabahı sürdürülür; elektif cerrahi güvenle yapılır (indüksiyon öncesi 2–4 puf Salbutamol düşünülebilir).',
      },
      {
        stage: 'Kısmen Kontrollü / Orta–Ağır Persistan Astım (GINA Basamak 4–5 · Biyolojik Tedavi)',
        criteria: 'Haftada > 2 semptom veya gece uyanması, yüksek doz ICS-LABA ± LAMA ± biyolojik (Omalizumab, Dupilumab, Mepolizumab, Benralizumab, Tezepelumab), bazal `FEV₁ %60–80`',
        anestheticImplication:
          'Artmış perioperatif bronkospazm riski! Elektif majör cerrahi öncesi **5 gün PO Metilprednizolon 40 mg/gün + pre-op Salbutamol** optimizasyonu (Silvanus RKÇ), **rejyonal/LMA veya derin Propofol/Sevofluran ETT**, **Sugammadeks** ve HPA aks değerlendirmesi önerilir.',
      },
      {
        stage: 'Kontrolsüz Astım / Aktif Alevlenme (Son 4 Haftada Atak / Acil / Aktif Wheezing)',
        criteria: 'Aktif ekspiratuar wheezing, artan kurtarıcı ihtiyacı, `PEF/FEV₁ < %60–80` (kişisel en iyinin), son 4–6 haftada hastane/acil/OCS gerektiren atak veya eşlik eden ÜSYE',
        anestheticImplication:
          '**TÜM ELEKTİF CERRAHİLERİ ERTELE (2–6 Hafta)!** Önce sistemik kortikosteroid (PO Prednizolon 40–50 mg × 5–7 gün) + bronkodilatör + tetikleyici (ÜSYE) tedavisi ile kontrol sağla! Hayati acilde: **IV Hidrokortizon/Metilprednizolon + Salbutamol + Ketamin/Propofol + Sevofluran + uzun I:E ventilasyon + YBÜ**!',
      },
      {
        stage: 'Ağır Akut Astım / Status Astmatikus (Yaşamı Tehdit Eden Kriz)',
        criteria: 'Konuşamama, **sessiz akciğer**, siyanoz, `SpO₂ < %92`, normalleşen/yükselen `PaCO₂` (`≥ 42–45 mmHg`), laktik asidoz, ajitasyon/konfüzyon veya bradikardi',
        anestheticImplication:
          '**YÜKSEK ARREST RİSKLİ ACİL!** Entübasyondan mümkünse kaçın (NIV/HFNC + sürekli Salbutamol + İpratropyum + IV Magnezyum 2 g + IV Steroid + SC/IV Adrenalin); entübasyon kaçınılmazsa **Ketamin** ile deneyimli ekip entübe eder ve **permisif hiperkapni + RR 8–10 + I:E 1:4–1:5** ile ventile eder!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İnhaler Tedavileri Ameliyat Sabahı ASLA Kesme — İndüksiyondan 15–30 dk Önce Proflaktik Salbutamol Ver!',
      content:
        'GINA 2026 uyarınca hastanın tüm kontrol edici ilaçları (**ICS-Formoterol [MART/AIR]**, ICS-LABA, LAMA/Tiotropium, Montelukast, biyolojikler) ameliyat sabahı eksiksiz sürdürülür! Orta–ağır veya reaktif astımlılarda indüksiyondan **15–30 dk önce 2–4 puf (veya 2,5–5 mg nebül) Salbutamol** entübasyona bağlı bronkokonstriksiyonu belirgin azaltır.',
    },
    {
      number: 2,
      title: 'Kontrolsüz Elektif Astımı 5 Günlük Pre-Op Steroid + SABA ile Optimize Et (Silvanus RKÇ)!',
      content:
        'Aktif wheezing veya yakın atak varsa elektif cerrahiyi ertele! **Silvanus RKÇ (Anesthesiology 2004):** Geri dönüşlü hava yolu obstrüksiyonlu hastalarda entübasyon öncesi **5 gün oral Metilprednizolon 40 mg/gün + inhale Salbutamol** kombinasyonu entübasyon sonrası wheezingi dramatik biçimde azaltmıştır (kısa 5 günlük steroid kürü yara iyileşmesini veya enfeksiyonu klinik olarak bozmaz!).',
    },
    {
      number: 3,
      title: 'Hiyerarşi: Rejyonal Anestezi > LMA > Derin Düzlemde ETT (Yüksek Spinalin Solunum Etkisine Dikkat!)',
      content:
        'Havayolu instrumentasyonu perioperatif bronkospazmın #1 tetikleyicisidir → **periferik sinir bloğu / lokal anestezi** 1. tercihtir! (Nöraksiyel anestezi de mükemmeldir ancak > T4–T6 yüksek blok sempatik bronkodilatör tonusu azaltıp ekspiratuar/öksürük gücünü zayıflatabilir.) Genel anestezi şartsa mümkünse **LMA**; ETT zorunluysa **yeterli anestezi derinliği + IV Lidokain (1,5 mg/kg)** ile tek seferde entübe et!',
    },
    {
      number: 4,
      title: 'Bronkodilatör Anestezikleri Seç (Propofol · Ketamin · Sevofluran) — Desfluran & Histamin Ajanlarını Dışla!',
      content:
        '**Propofol** bronkomotor tonusu mükemmel baskılar (Tiyopentalin aksine!); aktif bronkospazm veya hipotansiyon varsa **Ketamin (1–2 mg/kg)** güçlü bronkodilatör etkisiyle altın tercihtir! İdamede **Sevofluran** (non-irritan güçlü bronkodilatör) 1. seçimdir; **Desfluran** paradoksal bronkokonstriksiyon ve öksürük yapar (KESİNLİKLE YASAK!). NMB için **Roküronyum / Veküronyum / Sisatraküryum** seç (**Atraküryum & Mivaküryum ❌**)!',
    },
    {
      number: 5,
      title: 'Bronkospazm Ventilasyonu: Uzun Ekspirasyon (`I:E 1:3–1:5`), Düşük Hız (`8–12/dk`), Düşük PEEP & Permisif Hiperkapni!',
      content:
        'Yüksek `Ppeak` görüp solunum hızını artırmak ölümcül hatadır — oto-PEEP’i katlar! Hızı **8–12/dk**’ya indir, `I:E` oranını **1:3 – 1:5** yap, `VT 6–8 mL/kg IBW`, `PEEP 0–5 cmH₂O` tut ve **`Pplato < 30 cmH₂O`** koruyarak **permisif hiperkapniye (`pH ≥ 7,20–7,25`)** izin ver! Ani açıklanamayan hipotansiyonda devreyi **10–20 sn ayırıp oto-PEEP’i boşalt**!',
    },
    {
      number: 6,
      title: 'AERD (Samter Triadı) → NSAİİ Yasağı · Obstetrikte Karboprost (PGF2α) Yasağı · Kronik OCS → Stres Dozu!',
      content:
        'Nazal polip + kronik rinosinüzit + astım (**AERD**) hastasında **tüm COX-1 NSAİİ’ler (Ketorolak, İbuprofen, Diklofenak, Aspirin)** yasaktır (Parasetamol ≤ 1 g / selektif COX-2 güvenli!). Obstetrikte **Karboprost (PGF2α)** kesin kontrendikedir! Son 6–12 ayda `> 3–4 hafta` sistemik steroid (`≥ 5 mg/gün prednizolon`) almış hastalarda majör cerrahide **IV Hidrokortizon stres dozu** uygula!',
    },
    {
      number: 7,
      title: 'Sugammadeks ile Temiz NMB Derlenmesi (Neostigmin Bronkospazmı!) & Nazik Ekstübasyon!',
      content:
        'Neostigmin muskarinik etkiyle bronkospazm ve bronkosekresyonu tetikleyebilir → Roküronyum için **Sugammadeks (`TOFR ≥ 0,95`)** çok daha güvenlidir! Ekstübasyon öncesi **IV Lidokain (1–1,5 mg/kg)** veya düşük doz **Deksmedetomidin / Remifentanil** ile öksürüğü körelt; seçilmiş zor havayolu/aspirasyon riski olmayan astımlılarda derin ekstübasyon (veya derin LMA çıkarımı) alternatif olabilir, erişkin/riskli vakada ise tam uyanık + öksürüksüz ekstübasyon yapılır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Desfluran (İnhalasyonel İrritan)',
        detail:
          'Keskin havayolu iritanıdır; bronşiyal hiperreaktivitesi olan astımlıda **paradoksal bronkospazm, öksürük ve laringospazm** tetikler!',
        alternative: 'Sevofluran (güçlü bronkodilatör) veya Propofol TIVA',
      },
      {
        agent: 'Histamin Salgılatan İlaçlar (Atraküryum, Mivaküryum, Hızlı IV Morfin / Meperidin)',
        detail:
          'Doğrudan mast hücresi degranülasyonu ile şiddetli bronkospazm ve hipotansiyon tetikler.',
        alternative: 'Roküronyum, Veküronyum veya Sisatraküryum · Fentanil / Remifentanil / Sufentanil',
      },
      {
        agent: 'Non-Selektif β-Blokerler (Propranolol, Nadolol, Sotalol, Labetalol · Oftalmik Timolol!)',
        detail:
          'Bronşiyal β₂ reseptörlerini bloke ederek ağır, β₂-agonistlere dirençli bronkospazm yapar! *Unutma:* Göz damlası Timolol dahi sistemik emilip bronkospazm tetikleyebilir!',
        alternative: 'Gerekirse kardiyoselektif β₁-bloker (Esmolol / Metoprolol — düşük titre dozda!) veya Diltiazem',
      },
      {
        agent: 'Obstetrikte Karboprost Trometamin (15-Metil PGF2α — Hemabate®)',
        detail:
          'Güçlü bronkokonstriktör prostaglandin analoğudur — astım hastasında **ölümcül refrakter bronkospazm** nedeniyle KESİNLİKLE KONTRENDİKEDİR!',
        alternative: 'Oksitosin, Misoprostol (PGE₁) veya Metilergometrin (HT yoksa)',
      },
      {
        agent: 'AERD (Samter Triadı: Astım + Nazal Polip + Aspirin Duyarlılığı) Hastasında COX-1 NSAİİ’ler!',
        detail:
          'Aspirin, Ketorolak, İbuprofen, Diklofenak, Deksketoprofen, Naproksen dakikalar içinde lökotrien aracılı şiddetli bronkospazm ve şok yapar.',
        alternative: 'Parasetamol (≤ 1 g), selektif COX-2 inhibitörleri (Selekoksib), rejyonal blok, Fentanil',
      },
    ],
    caution: [
      {
        agent: 'Neostigmin (NMB Geri Dönüşü)',
        detail:
          'Antikolinerjik (Atropin/Glikopirolat) ile birlikte verilse dahi muskarinik bronkokonstriksiyon ve sekresyon artışı yapabilir → Roküronyum/Veküronyum bloğunda **Sugammadeks** açıkça tercih edilir.',
      },
      {
        agent: 'Süksinilkolin & Propofol/Sülfit/Lateks Alerjisi Ayırıcı Tanısı',
        detail:
          'Süksinilkolin düşük düzeyde histamin salgılatabilir (ancak RSI’da güvenli kabul edilir). İndüksiyon sonrası ani dirençli bronkospazm + hipotansiyon + döküntü gelişirse **perioperatif anafilaksiyi** (Roküronyum, antibiyotik, lateks, klorheksidin) mutlaka dışla!',
      },
      {
        agent: 'Kardiyoselektif β₁-Blokerler (Metoprolol / Esmolol) & Yüksek Doz SABA Toksisitesi',
        detail:
          'Kardiyoselektif β₁-blokerler yüksek dozda β₂ seçiciliğini kaybedebilir — düşük doz titre et! Yüksek doz nebülize/IV Salbutamol ise **hipokalemi, laktik asidoz (tip B!) ve taşiaritmi** yapar (serum K⁺ ve laktat/EKG izle!).',
      },
      {
        agent: 'Teofilin (Nadir Kronik Kullanımda)',
        detail:
          'Dar terapötik aralıklıdır; Halotan/Ketamin/Sempatomimetiklerle **ventriküler aritmi ve nöbet** riski taşır — kullanan hastada pre-op teofilin düzeyi ve EKG kontrol edilir.',
      },
    ],
    preferred: [
      {
        agent: 'Propofol (İndüksiyon & TIVA) · Ketamin (1–2 mg/kg — Aktif Bronkospazmda 1. Seçenek!)',
        detail:
          'Propofol refleks bronkokonstriksiyonu güçlü biçimde köreltir; Ketamin direkt düz kas gevşemesi + endojen katekolamin salınımıyla ağır bronkospazmı kırar.',
      },
      {
        agent: 'Sevofluran (İnhalasyonel 1. Seçenek — Güçlü Bronkodilatör)',
        detail:
          'İritan değildir, bronş düz kaslarını doğrudan gevşetir ve intraoperatif bronkospazm tedavisinde anesteziyi derinleştirmenin en etkili yoludur.',
      },
      {
        agent: 'İnhale Salbutamol (β₂-Agonist) + İpratropyum Bromür (Antikolinerjik) + IV Magnezyum Sülfat (2 g) + IV Steroid',
        detail:
          'Akut perioperatif bronkospazmın kanıta dayalı farmakolojik temelini oluşturur.',
      },
      {
        agent: 'IV Lidokain (1,5 mg/kg) · Deksmedetomidin · Sugammadeks',
        detail:
          'Entübasyon/ekstübasyon refleks bronkokonstriksiyonunu azaltır ve neostigminsiz güvenli NMB derlenmesi sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'İnhale Kortikosteroidler & Kombinasyonlar (GINA 2026 Track 1 ICS-Formoterol / ICS-LABA / LAMA)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNTİSİZ DEVAM + İNHALERİ YANINDA GETİR',
        timing: 'Sabah dozları tam alınır; hasta kendi kurtarıcı/MART inhalerini ameliyathaneye getirir.',
        rationale:
          'İnhale kontrol edicilerin kesilmesi 24–48 saat içinde havayolu hiperreaktivitesini ve bronkospazm riskini artırır.',
      },
      {
        drugClass: 'Lökotrien Reseptör Antagonistleri (Montelukast) & Ağır Astım Biyolojik Ajanları (Omalizumab, Dupilumab, Mepolizumab, Benralizumab, Tezepelumab)',
        action: 'continue',
        actionLabel: 'DEVAM ET (ZAMANLAMAYI BOZMA)',
        timing: 'Montelukast sabah alınır; biyolojik ajanlar rutin enjeksiyon takviminde sürdürülür (enfeksiyon yoksa kesilmez).',
        rationale:
          'Özellikle AERD ve ağır eozinofilik/alerjik astımda stabiliteyi korur.',
      },
      {
        drugClass: 'Kronik Sistemik Kortikosteroidler (OCS ≥ 5 mg/gün Prednizolon > 3–4 Hafta veya Sık Yüksek Doz Kürler)',
        action: 'stress_dose',
        actionLabel: 'DEVAM ET + MAJÖR CERRAHİDE HPA STRES DOZU EKLE',
        timing: 'Sabah oral dozu alınır; orta cerrahide IV Hidrokortizon 50–75 mg, majör cerrahide 100 mg indüksiyon + 200 mg/24 sa infüzyon/bölünmüş.',
        rationale:
          'HPA eksen supresyonuna bağlı perioperatif adrenal krizi önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'İyi Kontrollü Astım (Son 4 Hafta Semptomsuz, Temiz Akciğer, Düzenli İnhaler Tedavide)',
      decision: 'proceed',
      decisionLabel: 'ELEKTİF CERRAHİ GÜVENLE YAPILABİLİR',
      detail:
        'Mevcut inhalerler devam eder, indüksiyon öncesi Salbutamol ve bronkospazm koruyucu anestezi planıyla ilerlenir.',
    },
    {
      condition: 'Kısmen Kontrollü / Orta-Ağır Persistan Astım (Hafif Semptomlar veya FEV₁ < %80, Aktif Akut Atak Yok)',
      decision: 'individualize',
      decisionLabel: '5 GÜN PRE-OP STEROİD + SABA OPTİMİZASYONU SONRASI İLERLE',
      detail:
        'Silvanus RKÇ uyarınca 5 gün oral Metilprednizolon 40 mg/gün + inhale Salbutamol kürü sonrası entübasyon bronkospazm riski minimalize edilerek alınır.',
    },
    {
      condition: 'Aktif Wheezing, Akut Astım Alevlenmesi, Son 4 Haftada Acil/Hastane/OCS Gerektiren Atak veya Eşlik Eden Aktif ÜSYE',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ 2–6 HAFTA ERTELE & OPTİMİZE ET!',
      detail:
        'Kontrolsüz astımda postoperatif pnömoni 3×, mortalite 2× artar; Göğüs Hastalıkları eşliğinde sistemik steroid + GINA basamak artırımı ile tam kontrol sağlanana dek elektif vaka ertelenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        '**GINA 4 Sorulu Kontrol Taraması (Son 4 Hafta):** (1) Haftada > 2 gündüz semptomu? (2) Gece astımla uyanma? (3) Haftada > 2 kurtarıcı (SABA) ihtiyacı? (4) Aktivite kısıtlılığı? Ayrıca **son 1 yıldaki acil/hastane/YBÜ/entübasyon öyküsünü** (en güçlü fatal atak öngörücüsü!) sorgula.',
        '**Tetikleyiciler & AERD:** Son 4 haftada ÜSYE, sigara, alerji/atopi, lateks alerjisi, GÖRH ve **nazal polip + aspirin/NSAİİ duyarlılığı (Samter triadı!)** sorgula.',
        'Akciğer oskültasyonu (ekspiratuar wheezing, uzamış ekspiryum, sessiz alanlar) ve oda havası **SpO₂** değerlendir.',
      ],
      diagnosticsAndLabs: [
        'İyi kontrollü astımda rutin akciğer grafisi, SFT veya AKG **GEREKMEZ**.',
        'Orta–ağır, kontrolsüz astımda veya majör torasik/üst abdominal cerrahide: **Spirometri (FEV₁, FVC, PEF)** ve bronkodilatör yanıtı, enfeksiyon şüphesinde PA akciğer grafisi, yoğun β₂-agonist kullananlarda **serum K⁺** (hipokalemi!) ve akut atakta **AKG** (`PaCO₂` normalleşmesi/yükselmesi = yorgunluk alarmı!).',
      ],
      optimizationAndConsults: [
        'Tüm kontrol edici inhalerler ameliyat sabahı devam eder; indüksiyon öncesi **15–30 dk önce inhale Salbutamol** (2–4 puf spacer veya 2,5–5 mg nebül) uygulanır.',
        'Kısmen kontrollü/yüksek riskli elektif vakada **5 gün PO Metilprednizolon 40 mg/gün** (+ HPA supresyon riski varsa intra-op IV Hidrokortizon) planlanır. Sigara içenlerde ≥ 4–8 hafta önceden bırakma hedeflenir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '**1. Tercih:** Rejyonal anestezi (periferik sinir bloğu, lokal, kontrollü nöraksiyel — ancak > T4 yüksek motor bloktan kaçın!).',
        '**Genel Anestezi Gerekiyorsa:** **LMA > Derin ETT**; **Propofol veya Ketamin** indüksiyonu + **Sevofluran** (veya Propofol TIVA) idame + **IV Lidokain 1,5 mg/kg**; **Desfluran & histamin salgılatan ajanlar ❌!**',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörizasyonuna ek olarak **sürekli kapnografi dalga formu** (yükselen plato / **köpekbalığı yüzgeci — shark-fin** bronkospazmın en erken işaretidir!), **havayolu basınçları (`Ppeak` vs `Pplato` farkı!)**, **akım–zaman eğrisi** (ekspiratuar akımın sıfıra dönmemesi = **Oto-PEEP!**) ve **kantitatif TOF** izlenir.',
        'Ağır astım / majör cerrahi / status astmatikus acilinde **invaziv arteriyel kateter** (seri AKG: `pH / PaCO₂ / laktat / K⁺` ve pulsus paradoksus / oto-PEEP hipotansiyon takibi!) yerleştirilir.',
      ],
      airwayManagement: [
        'Entübasyon öncesi **%100 O₂ preoksijenasyon**, **derin anestezi düzlemi** (Propofol/Ketamin + Sevofluran/opioid + IV Lidokain 1,5 mg/kg) ve **tam kas gevşemesi (Roküronyum)** sağlanmadan laringoskopi YAPILMAZ!',
        'Mümkün olduğunca **geniş iç çaplı ETT** seç (tüp direncini azaltır), **ısıtılmış ve nemlendirilmiş solunum gazı (HMEF)** kullan ve karinaya temas/gereksiz derin aspirasyondan kaçın!',
      ],
      ventilationFluidPosition: [
        'Bronkospazm / Ağır Astım Ventilasyonu: **`VT 6–8 mL/kg IBW`**, **düşük solunum hızı (`8–12/dk`)**, **uzun ekspirasyon (`I:E 1:3 – 1:5`)**, **yüksek inspiratuar akım (kare dalga)**, **düşük PEEP (`0–5 cmH₂O`)**, **`Pplato < 30 cmH₂O`** ve gerekirse **permisif hiperkapni (`pH ≥ 7,20–7,25`)**!',
        'Akım–zaman grafiğinde ekspiratuar akım bir sonraki nefesten önce **sıfır çizgisine dönmelidir** — dönmüyorsa **Oto-PEEP** birikiyordur → hızı daha da düşür!',
        'Yeterli IV hidrasyon mukus tıkaçlarının koyulaşmasını önler (ancak aşırı yükten kaçın).',
      ],
      emergenceAndExtubation: [
        '**Sugammadeks (`TOFR ≥ 0,95`)** ile neostigminsiz temiz NMB geri dönüşü sağla!',
        'Öksürük ve refleks bronkospazmı önlemek için ekstübasyon öncesi **IV Lidokain (1–1,5 mg/kg)**, düşük doz **Remifentanil / Deksmedetomidin** veya gerektiğinde proflaktik **inhale Salbutamol** uygula. Aspirasyon/zor havayolu riski yoksa derin LMA çıkarımı (veya deneyimli ellerde derin ekstübasyon); riskli erişkinde ise **tam uyanık + sakin/öksürüksüz ekstübasyon** yapılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU’da baş **30–45° yükseltilmiş**, nemli kontrollü O₂ (**GINA 2026 hedef `SpO₂ %93–95`** — aşırı hiperoksiden kaçın!), oskültasyon ve solunum işi izlemi yapılır. İntraoperatif ağır bronkospazm geçirenler **YBÜ / ara YBÜ**’de izlenir.',
      ],
      analgesiaStrategy: [
        'Rejyonal blok / epidural (torasik/üst abdominal cerrahide öksürme ve derin nefes almayı koruyarak atelektazi/pnömoniyi önler!) + **Parasetamol** + dikkatli titre Fentanil/Hidromorfon (**Morfin hızlı bolusu ❌**, **AERD/Samter hastasında NSAİİ KESİNLİKLE ❌!**).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Tüm kronik astım inhalerleri (ICS-Formoterol / ICS-LABA / LAMA) PACU’dan itibaren kesintisiz sürdürülür; pre-op 5 günlük steroid kürü alanlarda veya intra-op bronkospazm gelişenlerde kısa sistemik steroid tamamlanır ve hipokalemi (yoğun SABA sonrası!) kontrol edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'asthma-gina-2026-and-aerd',
      title: 'GINA 2026 Güncel Tedavi Çerçevesi, Biyolojikler & AERD (Samter Triadı) Kuralları',
      badge: 'GINA 2026 · AERD',
      tone: 'sky',
      items: [
        '**GINA 2026 Temel İlkesi — SABA Monoterapisi ARTIK YASAK:** Erişkin/adölesan (ve 6–11 yaş) tüm astımlılarda tek başına SABA (Salbutamol) kullanımı ağır atak ve mortaliteyi artırır! Tercih edilen **Yol 1 (Track 1):** Basamak 1–2’de gerektiğinde düşük doz **ICS-Formoterol (AIR)**, Basamak 3–5’te idame+kurtarıcı tek inhaler **ICS-Formoterol (MART)**.',
        '**Ağır Astım Biyolojik Tedavileri (Basamak 5):** **Omalizumab** (anti-IgE), **Mepolizumab / Reslizumab / Benralizumab** (anti-IL-5/5R), **Dupilumab** (anti-IL-4Rα) ve **Tezepelumab** (anti-TSLP) → perioperatif dönemde kesilmez (aktif ciddi enfeksiyon yoksa) ve ameliyathanede ağır astım göstergesi olarak kayıt altına alınır!',
        '**AERD (Samter Triadı):** `Astım + Nazal Polipli Kronik Rinosinüzit + Aspirin/NSAİİ Duyarlılığı`. **Tüm COX-1 inhibitörleri (Aspirin, Ketorolak, İbuprofen, Diklofenak, Deksketoprofen) YASAKTIR!** Güvenli analjezikler: **Parasetamol (≤ 1 g tek doz — > 1,5–2 g nadir çapraz reaksiyon yapabilir)**, **selektif COX-2 inhibitörleri (Selekoksib)**, rejyonal blok ve Fentanil.',
      ],
    },
    {
      id: 'asthma-auto-peep-differential',
      title: 'İntraoperatif Yüksek Ppeak Ayırıcı Tanısı & Oto-PEEP “Devre Ayırma” Manevrası',
      badge: 'Yatak Başı Fizyoloji',
      tone: 'amber',
      items: [
        '**Bronkospazm vs Kompliyans Düşüşü:** Bronkospazmda **havayolu direnci** artar → **`Ppeak` çok yükselir (> 35–45 cmH₂O) ama `Pplato` normal/hafif yüksek kalır (`Ppeak − Pplato > 10–15 cmH₂O`)** + kapnografide **köpekbalığı yüzgeci (shark-fin)** görülür! *İlk 10 sn’de mekanik nedenleri (bükülmüş ETT, mukus tıkacı, ana bronş entübasyonu, pnömotoraks, anafilaksi!) mutlaka dışla!*',
        '**Oto-PEEP (Dinamik Hiperinflasyon) Şoku:** Şiddetli bronkospazmda ani derin hipotansiyon / nabızsız elektriksel aktivite (PEA) gelişirse **solunum devresini ETT’den 10–20 saniye ayır** ve göğüs duvarına nazik ekspiratuar bası uygula! Hapsedilmiş hava boşaldığında venöz dönüş ve kan basıncı saniyeler içinde geri döner — dönmezse **tansiyon pnömotoraks** ve **anafilaksiyi** hemen tedavi et!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Ağır Bronkospazm & Status Astmatikus Krizi',
    subtitle: 'İlk 60 Saniyede Havayolu Direnci & Oto-PEEP Kurtarma Protokolü',
    triggers: [
      'Hafif anestezi düzleminde entübasyon, karina uyarısı, sekresyon aspirasyonu veya ekstübasyon',
      'Desfluran, Atraküryum/Mivaküryum, non-selektif β-bloker, Karboprost (PGF2α) veya AERD’de NSAİİ',
      'Perioperatif anafilaksi (mutlaka ayırıcı tanıda tut!) veya bükülmüş ETT / mukus tıkacı',
    ],
    recognition: [
      'Ani yükselen **`Ppeak` (> 35–45 cmH₂O)** + genişlemiş **`Ppeak − Pplato > 10–15 cmH₂O`** + el balonunda sertleşmiş direnç',
      'Kapnografide belirgin yükselen plato (**köpekbalığı yüzgeci — shark-fin**) veya tam hava akımı kesilmesinde düzleşen EtCO₂',
      'Bilateral ekspiratuar **wheezing** (veya kritik obstrüksiyonda **“sessiz akciğer”**!), `SpO₂ ↓` ve oto-PEEP’e bağlı **ani hipotansiyon!**',
    ],
    immediateSteps: [
      '1. %100 FiO₂ · MANUEL VENTİLASYON · MEKANİK NEDEN & ANAFİLAKSİ DIŞLA: `%100 O₂`’ye geç, el balonuna al; **ETT tıkanıklığı/bükülme, ana bronş entübasyonu, pnömotoraks ve anafilaksiyi** (döküntü, şok, yeni verilen ilaç!) ilk 15 saniyede dışla! **Ani hipotansiyon varsa devreyi 10–20 sn ayırıp Oto-PEEP’i boşalt!**',
      '2. ANESTEZİYİ DERİNLEŞTİR (EN HIZLI BRONKODİLATASYON): **Sevofluran’ı hızla artır** (Desfluran kesinlikle kapalı!), damardan **Propofol (0,5–1 mg/kg)** veya **Ketamin (0,5–1,5 mg/kg)** + **IV Lidokain (1,5 mg/kg)** ver!',
      '3. 1. BASAMAK BRONKODİLATÖRLER: ETT devresinden adaptörle **inhale Salbutamol (8–10 puf q10–15dk)** + **İpratropyum bromür (4–8 puf)** ver!',
      '4. REFRAKTER / YAŞAMI TEHDİT EDEN BRONKOSPAZM (HİPOKSEMİ / SESSİZ AKCİĞER / ŞOK): Hemen **IV Adrenalin** (erişkin **10–50 mcg** titre boluslar + gerekirse **0,02–0,1 mcg/kg/dk** infüzyon; anafilaksi şüphesinde tam anafilaksi dozu!), **IV Magnezyum sülfat (2 g / 15–20 dk; çocuk 40–50 mg/kg)** ve **IV Hidrokortizon 100–200 mg** (veya **Metilprednizolon 40–80 mg**) ver!',
      '5. OTO-PEEP KORUYUCU VENTİLASYON & YBÜ: **RR 8–10/dk**, **`I:E 1:4–1:5`**, **`VT 6–7 mL/kg IBW`**, **`PEEP 0–5 cmH₂O`**, **`Pplato < 30`**, **permisif hiperkapni (`pH ≥ 7,20`)** ayarla; dirençli vakada **Helioks** / **VV-ECMO** değerlendir ve hastayı entübe YBÜ’ye devret!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=ppeak-elevation',
    portalEmergencyLabel: 'Yüksek Ppeak & Bronkospazm Acil Protokolünü Aç',
  },
  quickChecklist: [
    'GINA son 4 hafta kontrol soruları, son 1 yıl atak/entübasyon öyküsü, AERD (nazal polip + NSAİİ duyarlılığı) ve kronik OCS (HPA aks) sorgulandı',
    'Aktif wheezing / son 4 hafta akut atak yok (varsa elektif vaka 2–6 hf ertelendi; kısmen kontrollüde 5 gün PO Metilprednizolon 40 mg + Salbutamol uygulandı)',
    'Hastanın tüm inhalerleri (ICS-Formoterol vb.) ameliyat sabahı devam etti ve indüksiyondan 15–30 dk önce proflaktik Salbutamol verildi',
    'Rejyonal / LMA veya derin Propofol/Ketamin + Sevofluran ETT planlandı; Desfluran, Atraküryum/Mivaküryum, non-selektif β-bloker ve Karboprost dışlandı',
    'Odada ETT-adaptörlü Salbutamol MDI, İpratropyum, Ketamin, IV Adrenalin, IV Magnezyum sülfat (2 g), IV Steroid ve Sugammadeks hazır',
    'Bronkospazm ventilasyon kuralı (RR 8–12, I:E 1:3–1:5, PEEP 0–5, permisif hiperkapni, oto-PEEP devre ayırma) ekipte teyit edildi',
  ],
  contextualLinks: [
    {
      label: 'Yüksek Ppeak & Bronkospazm Acil Protokolü',
      href: '#arac=emergencies&sub=ppeak-elevation',
      badge: 'Acil',
    },
    {
      label: 'Anafilaksi Acil Protokolü (Ayırıcı Tanı!)',
      href: '#arac=emergencies&sub=anaphylaxis',
      badge: 'Acil',
    },
    {
      label: 'Tansiyon Pnömotoraks Protokolü (Barotravma Ayırıcı Tanı)',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil',
    },
    {
      label: 'Üst Solunum Yolu Enfeksiyonları (ÜSYE + Astım = Yüksek PRAE!)',
      href: '#arac=comorbidities&sub=upper-respiratory-infections',
      badge: 'Komorbidite',
    },
    {
      label: 'Ketamin Protokolü (Bronkodilatör İndüksiyon & Kurtarma)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
    {
      label: 'Magnezyum Sülfat Protokolü (Ağır Astım 2 g IV)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Neostigminsiz NMB Derlenmesi)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Global Initiative for Asthma (GINA). Global Strategy for Asthma Management and Prevention, 2026 Report. Am J Respir Crit Care Med. 2026;212(12):2919.',
      type: 'guideline',
      note: 'Güncel GINA 2026: SABA-monoterapisi yasağı, Track 1 ICS-Formoterol (AIR/MART), pozitif bronkodilatör yanıtı (≥ %12 ve ≥ 200 mL), biyolojikler ve akut astımda SpO₂ %93–95 hedefi.',
    },
    {
      citation:
        'Silvanus MT, Groeben H, Peters J. Corticosteroids and inhaled salbutamol in patients with reversible airway obstruction markedly decrease the incidence of bronchospasm after tracheal intubation. Anesthesiology. 2004;100(5):1052-1057.',
      type: 'trial',
      note: 'Preoperatif 5 gün oral Metilprednizolon 40 mg/gün + inhale Salbutamol kombinasyonunun entübasyon bronkospazmını belirgin azalttığını gösteren dönüm noktası RKÇ.',
    },
    {
      citation:
        'Woods BD, Sladen RN. Perioperative considerations for the patient with asthma and bronchospasm. Br J Anaesth. 2009;103(Suppl 1):i57-i65.',
      type: 'guideline',
      note: 'Perioperatif astım değerlendirmesi, derin anestezi entübasyonu, bronkodilatör anestezikler ve oto-PEEP ventilasyon ilkeleri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (9th Ed.) — Asthma & Reactive Airway Disease.',
      type: 'textbook',
      note: 'Bronkomotor tonus, AERD/Samter triadı, Karboprost yasağı, HPA stres steroidi ve status astmatikus kriz yönetimi.',
    },
  ],
};
