import { ComorbidityDefinition } from '../../types/comorbidities';

export const primaryCiliaryDyskinesia: ComorbidityDefinition = {
  id: 'primary-ciliary-dyskinesia',
  name: 'Primer Siliyer Diskinezi (PSD / PCD) & Kartagener Sendromu',
  englishName:
    'Primary Ciliary Dyskinesia (ORPHA:244 · Kartagener Syndrome · OrphanAnesthesia) — Mirror-Image Anatomy (Situs Inversus), Heterotaxy CHD & Airway Clearance',
  shortCode: 'PSD / Kartagener',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['kardiyovaskuler', 'ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:244',
  aliases: [
    'Primer Siliyer Diskinezi',
    'Primary Ciliary Dyskinesia',
    'PSD',
    'PCD',
    'Kartagener',
    'Kartagener Sendromu',
    'Kartagener Syndrome',
    'İmmotil Silya Sendromu',
    'Immotile Cilia Syndrome',
    'Situs İnversus',
    'Situs Inversus Totalis',
    'Dekstrokardi',
    'Dextrocardia',
    'Heterotaksi',
    'Heterotaxy',
    'ORPHA:244',
    'ORPHA:98861',
    'Öksüz Hastalık',
  ],
  tags: [
    { label: 'ORPHA:244 · OrphanAnesthesia · %50 Kartagener (Situs İnversus!)', tone: 'indigo' },
    { label: 'Ayna Anatomi: Sol Ana Bronş Entübasyonu · Ters EKG/Defib · Sol IJV!', tone: 'rose' },
    { label: '%12 Heterotaksi / KKH Taraması (EKO!) · Nazal Entübasyon & Kurutma ✕', tone: 'amber' },
    { label: 'ERS/ATS 2025 · Sabah Fizyoterapi Sonrası · Rejyonal & Nemli Gaz!', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel:
    'OrphanAnesthesia (Kartagener & Situs Inversus) · ERS/ATS PCD Guideline 2025 · Orphanet ORPHA:244 · Stoelting’s 8. Baskı',
  summary:
    'Primer Siliyer Diskinezi (**PSD / PCD / İmmotil Silya Sendromu**; `ORPHA:244`, insidans 1:15.000–1:30.000, > 45–50 otozomal resesif gen), solunum yolu epiteli, embriyonik nodal siliya, ependim ve üreme sistemi siliyalarının hareketsizliği veya koordinasyonsuz hareketiyle seyreden nadir bir genetik hastalıktır. Hastaların **~%50’sinde `Situs inversus totalis`** (**Kartagener Sendromu triadı:** *kronik pansinüzit + bronşektazi + situs inversus*), **~%12’sinde ise `Situs ambiguus / Heterotaksi`** (ve bunun içinde **kompleks konjenital kalp hastalıkları**, aspleni/polispleni, malrotasyon) bulunur! Anestezide bronşektazi/sekresyon yönetimine ek olarak **“Ayna-Görüntü Anatomi” kuralları** hayati önem taşır: (1) Situs inversusta **sol ana bronş daha dik ve kısadır** (derin ETT **SOL ana bronşa** kaçar; tek akciğer ventilasyonunda **DLT tersine döner**!), (2) **EKG elektrotları ve defibrilatör/pacing pedleri sağ-sol ayna görüntüsünde** yerleştirilir, (3) **SVK için sol internal juguler ven** doğrudan sağ atriyuma iner, (4) **gebelikte IVC solda olduğundan SAĞA (right) uterin tilt** yapılır ve (5) **nazal entübasyon/NG, rutin antikolinerjik kurutma ve heterotaksi/KKH dışlanmadan N₂O kullanımı** kesinlikle kaçınılır!',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — AYNA ANATOMİ & SİLİYER KORUMA',
    message:
      '1) SİTUS İNVERSUSTA (KARTAGENER — %50!) TÜM ANATOMİ AYNADIR: (A) ETT DERİNE İTİLİRSE SAĞA DEĞİL **SOL ANA BRONŞA** KAÇAR; (B) STANDART SOL DLT SOLDAKİ ERKEN ÜST LOB BRONŞUNU TIKAR → FİBEROPTİK ALTINDA **SAĞ DLT VEYA BRONŞİYAL BLOKER** SEÇ; (C) **EKG (V1–V6R) & DEFİBRİLATÖR PEDLERİNİ TERS (AYNA) YERLEŞTİR**; (D) GEBELİKTE IVC SOLDA OLDUĞUNDAN **SAĞA UTERİN TİLT** YAP! 2) %12 HETEROTAKSİDE KOMPLEKS KKH (TGA, AVSD, DORV, SİCK SİNÜS!), BİLATERAL SVC, RETROHEPATİK IVC YOKLUĞU VE SPİNAL DİSRAFİZM OLABİLİR — PRE-OP EKO ŞART! 3) KRONİK PANSİNÜZİT/NAZAL POLİP NEDENİYLE KÖR NAZAL ENTÜBASYON & NG TAKMA! 4) RUTİN ANTİKOLİNERJİK (ATROPİN/GLİKOPİROLAT) KURUTMA YAPMA — SİLİYER KLİRENS SIFIR OLDUĞUNDAN ANINDA MUKUS TIKACI GELİŞİR!',
  },
  cockpitHighlights: [
    {
      label: 'Laterality & KKH Taraması',
      value: '%50 Situs İnversus · %12 Heterotaksi',
      detail: 'Her PCD hastasında organ dizilimi (grafi/BT) ve KKH/iletim (EKO/EKG) mutlaka pre-op belgelenir!',
      tone: 'indigo',
    },
    {
      label: 'Ayna Anatomi (Kartagener)',
      value: 'Sol Ana Bronş · Sol IJV · Ters Defib',
      detail: 'ETT derinde SOL bronşa girer · DLT aynalanır · SVK için Sol IJV · Gebelikte SAĞA uterin tilt!',
      tone: 'rose',
    },
    {
      label: 'Mukosiliyer Koruma',
      value: 'Geç Sabah · Nemli Gaz · Kurutma ✕',
      detail: 'Sabah fizyoterapi (ACT) sonrası al! Antikolinerjik kurutma, nazal entübasyon ve Desfluran ✕!',
      tone: 'amber',
    },
    {
      label: 'Anestezi & Analjezi',
      value: 'Rejyonal > Geniş ETT + Bronkoskop',
      detail: 'Rejyonal öksürüğü korur (spinal anomali dışla!); genel anestezide Sevofluran/TIVA + Sugammadeks + TEA!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Embriyonik Nodal Siliya Defekti → Situs İnversus (%50) & Heterotaksi (%12): Erken embriyogenezde primitif düğümdeki hareketli siliyalar sola doğru sıvı akımı yaratarak organların sağ–sol asimetrisini (situs solitus) belirler. PCD’de bu akım bozulduğunda organ dizilimi rastgeleleşir: ~%40–50 normal (`situs solitus`), ~%40–50 tam ayna görüntü (`situs inversus totalis` = Kartagener), ~%12 ise **heterotaksi (`situs ambiguus` — sağ/sol izomerizm)** gelişir; heterotakside **kompleks KKH (%4 tüm PCD’de)**, **aspleni/polispleni**, intestinal malrotasyon ve vasküler anomaliler (retrohepatik IVC yokluğu, bilateral SVC) sıktır!',
    'Tam Mukosiliyer Klirens Kaybı (Üst + Alt Solunum Yolu): Burun mukozası, paranazal sinüsler, Östaki borusu/orta kulak ve trakeadan respiratuar bronşiyollere kadar tüm siliyalı epitel işlevsizdir → yenidoğan solunum sıkıntısı, ömür boyu **kronik pansinüzit/nazal darlık**, **kronik efüzyonlu otitis media / işitme kaybı**, tekrarlayan pnömoni ve progresif **bronşektazi** (çoğunlukla orta lob ve alt loblarda) gelişir.',
    'Situs İnversus Bronş & Damar Anestezik Mekaniği: Ayna görüntüde **anatomik sağ akciğer (3 lob, kısa ve dik ana bronş + erken üst lob çıkışı) SOL hemitorakstadır**; **anatomik sol akciğer (2 lob, uzun ve yatay ana bronş) SAĞ hemitorakstadır**! Kalp sağda (dekstrokardi), aort arkı sağda, **SVC ve IVC SOLDA**, karaciğer solda, mide ve dalak sağdadır!',
    'Ekstra-Pulmoner Siliyer Tutulumlar: Ependimal siliya defektine bağlı nadir **hidrosefali**, erkeklerde sperm kuyruk hareketsizliğine bağlı infertilite, kadınlarda tuba siliya defekti nedeniyle **ektopik gebelik** riski artışı ve **kistik fibrozisten farklı olarak normal pankreas/ter testi**!',
  ],
  severityClassification: {
    title: 'PCD / Kartagener Klinik Fenotipi & Perioperatif Risk Katmanlaması',
    rows: [
      {
        stage: 'İzole Hafif PCD (Situs Solitus · Korunmuş Akciğer · KKH Yok)',
        criteria: 'Situs solitus, normal `FEV₁ > %70`, hafif balgam, kronik sinüzit/otit, KKH yok',
        anestheticImplication:
          'Sabah göğüs fizyoterapisi (ACT), nazal entübasyon/kurutma yasağı, nemli gaz ve standart rejyonal/genel anesteziyle güvenle yönetilir (kısa/rejyonal işlemde seçilmiş olgu günübirlik olabilir).',
      },
      {
        stage: 'Klasik Kartagener Sendromu (Situs İnversus Totalis + Orta–Ağır Bronşektazi)',
        criteria: 'Dekstrokardi + tam ayna organ dizilimi, kronik pansinüzit, günlük pürülan balgam (`P. aeruginosa` / *H. influenzae*), orta obstrüksiyon (`FEV₁ %40–70`)',
        anestheticImplication:
          '**Tam Ayna-Anatomi Protokolü Şart!** Geç sabah vakası, ters EKG/defibrilatör pedleri, sol ana bronş entübasyonuna dikkat, OLV gerekiyorsa fiberoptikli Sağ DLT/bloker, geniş ETT (`≥ 8,0 mm`), sol IJV (SVK gerekirse) ve erken post-op fizyoterapi!',
      },
      {
        stage: 'Heterotaksi / Situs Ambiguus + Kompleks KKH veya İleri Solunum Yetmezliği (FEV₁ < %40)',
        criteria: 'Atriyal izomerizm, TGA/DORV/AVSD/TAPVR, hasta sinüs sendromu, bilateral SVC / IVC anomalisi, aspleni/polispleni veya Grup 3 PH / kor pulmonale',
        anestheticImplication:
          '**YÜKSEK RİSK — TERSİYER MERKEZ + KARDİYAK/PEDİATRİK ANESTEZİ + YBÜ!** N₂O kesinlikle yasak (KKH şant + bül + orta kulak!), pre-op detaylı EKO/BT anjiyo haritası, hava kabarcığı filtresi (şant varsa), endokardit/aspleni profilaksisi ve post-op YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Pre-Op “Anatomi Haritası” Çıkar: Situs Solitus mu, Situs İnversus mu, Heterotaksi / KKH mı?',
      content:
        'Ameliyat öncesi toraks grafisi/BT ve **EKO** ile 4 soruyu kesin yanıtla: (1) **Kalp ve büyük damarlar (SVC/IVC/aort arkı) hangi tarafta?** (2) **Heterotaksiye eşlik eden KKH veya hasta sinüs/iletim defekti var mı?** (3) **Bronş ağacı ayna mı veya izomerik mi (bilateral 3 lob / bilateral 2 lob)?** (4) **Spinal disrafizm (nöraksiyel blok öncesi) veya aspleni/hidrosefali var mı?**',
    },
    {
      number: 2,
      title: 'Kartagener (Situs İnversus) Ayna-Görüntü Ekipman Kurulumu — İndüksiyondan Önce Tersle!',
      content:
        '• **EKG:** Ekstremite kablolarını (RA↔LA) tersle ve prekordiyal derivasyonları **sağ göğüse (`V1–V6R`)** yerleştir (yoksa yalancı iskemi/aks sapması görülür!).\n• **Defibrilatör / Pacing Pedleri:** Ayna görüntüde (**sol üst sternum + sağ alt lateral apeks**) yerleştir!\n• **SVK:** Doğrudan kalbe inen düz hat **SOL internal juguler vendir** (USG + heterotakside bilateral SVC kontrolü!).\n• **Obstetrik:** IVC solda olduğundan aortokaval basıyı gidermek için **SAĞA (right) uterin tilt** uygula!',
    },
    {
      number: 3,
      title: 'Hava Yolu & Akciğer İzolasyonu Ayna Tuzağı: ETT SOL Bronşa Kaçar · DLT Aynalanır · Nazal Yol YASAK!',
      content:
        'Situs inversusta **sol ana bronş** daha dik ve kısadır → derine itilen standart ETT sağa değil **SOL ana bronşa** girer ve üst lobu tıkar (her entübasyonda iki taraflı oskültasyon + gerekirse FOB!). Tek akciğer ventilasyonunda (OLV) standart Sol DLT soldaki erken üst lob bronşunu kapatır → **Sağ DLT** (sağ hemitorakstaki uzun anatomik sol bronşa!) veya **Geniş ETT + Bronşiyal Bloker** (mutlaka fiberoptikle!) kullan! Kronik pansinüzit/darlık nedeniyle **nazal entübasyon ve kör NG’den kaçın!**',
    },
    {
      number: 4,
      title: 'Geç Sabah Vakası + Sabah ACT + Aktif Nemlendirme — Antikolinerjik Kurutma KESİNLİKLE YASAK!',
      content:
        'PCD hastalarında siliyer yürüyen merdiven doğuştan çalışmadığından tek temizlik mekanizması **öksürük ve yerçekimidir**! Vakayı **sabah göğüs fizyoterapisi (ACT) + hipertonik salin/bronkodilatör** sonrasına (**geç sabah/öğle**) al; **Atropin/Glikopirolat ile kurutma yapma**; **ısıtmalı aktif nemlendirme + yeterli IV hidrasyon** + derin düzlemde nazik aspirasyon sağla!',
    },
    {
      number: 5,
      title: 'Rejyonal Anestezi 1. Tercihtir (Spinal Anomali Dışlandıysa!) — Genel Anestezide Geniş ETT + Sugammadeks!',
      content:
        'OrphanAnesthesia uyarınca infra-umbilikal ve ekstremite cerrahilerinde (spinal disrafizm dışlandıktan sonra) **rejyonal/nöraksiyel anestezi** solunum kaslarını ve öksürüğü koruduğu için idealdir (torasik/üst batında **TEA / paravertebral blok** — Kartagener’de plöritik ağrı %21 sıktır!). Genel anestezide **Sevofluran** veya **Propofol TIVA**, **geniş ETT (`≥ 8,0 mm`)**, **Desfluran ✕**, **N₂O ✕** (KKH şant / bül / orta kulak efüzyonu!) ve **Sugammadeks (`TOFR ≥ 0,95`)** uygula!',
    },
    {
      number: 6,
      title: 'İletişim & İşitme Kaybı + Post-Op Fizyoterapi & Enfeksiyon Kontrolü!',
      content:
        'Kronik efüzyonlu otitis media nedeniyle çocuk ve genç erişkin PCD hastalarında **iletim tipi işitme kaybı** çok sıktır → ameliyat öncesi ve derlenmede **işitme cihazını** mümkün olan en son ana dek çıkarıp PACU’da derhal geri tak! Post-op 1. günden itibaren yoğun **göğüs fizyoterapisi**, kültür-uyumlu antibiyotik (Azitromisin QTc / inhale aminoglikozid NMB uzamasına dikkat!) ve ağır KKH/solunum olgusunda **YBÜ** sağla!',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Rutin Antikolinerjik Kurutma (Atropin, Glikopirolat, Skopolamin)',
        detail:
          'Siliyer klirensi tamamen yok olan PCD havayolunda sekresyonları koyulaştırarak çıkarılamaz **mukus tıkaçları** ve ani lober atelektazi yapar.',
        alternative: 'Aktif ısıtmalı nemlendirme + yeterli IV hidrasyon + pre-op ACT + derin nazik aspirasyon',
      },
      {
        agent: 'Kör Nazotrakeal Entübasyon · Nazal Airway · Kör Nazogastrik Sonda',
        detail:
          'Evrensel kronik pansinüzit, daralmış nazal pasaj ve nazal polipler nedeniyle ağır kanama ve sinüs travması riski yüksektir.',
        alternative: 'Orotrakeal entübasyon ve orogastrik sonda',
      },
      {
        agent: 'Azot Protoksit (N₂O — KKH Şant, Büllöz Bronşektazi veya Kronik Orta Kulak Efüzyonu/Timpanoplasti!)',
        detail:
          'Orta kulak basıncını artırır (kronik otitis media/greft bozulması!), kistik bronşektazide bül rüptürü yapar ve heterotaksi/KKH şantlarında paradoksal hava embolisini büyütür.',
        alternative: 'O₂ / Hava karışımı + Sevofluran veya Propofol TIVA',
      },
      {
        agent: 'Desfluran & Ağır Post-Op Opioid Sedasyonu (Bazal PCA)',
        detail:
          'Desfluran sekresyonlu reaktif havayolunda bronkospazm/öksürük tetikler; ağır opioidler PCD’nin tek havayolu temizleme yolu olan **öksürüğü** felç eder.',
        alternative: 'Sevofluran / Propofol TIVA · Rejyonal / TEA / Paravertebral blok + Parasetamol',
      },
    ],
    caution: [
      {
        agent: 'İnhale / IV Aminoglikozidler & Kolistin · Kronik Azitromisin',
        detail:
          'PCD’de *P. aeruginosa* kolonizasyonu için kullanılan aminoglikozid/kolistin **NMB etkisini uzatır** (`TOFR ≥ 0,95` + Sugammadeks şart!); uzun dönem **Azitromisin** ise **QTc’yi uzatır** (pre-op EKG!).',
      },
      {
        agent: 'Standart DLT & Standart Nöraksiyel Planlama (Situs İnversus / Heterotakside!)',
        detail:
          'Situs inversusta bronş anatomisi aynalanmış, heterotakside izomerik (bilateral 3 lob veya bilateral 2 lob!) olabilir → OLV öncesi mutlaka BT + FOB ile doğrula! Nöraksiyel öncesi olası **spinal disrafizmi** dışla.',
      },
    ],
    preferred: [
      {
        agent: 'Rejyonal / Nöraksiyel Anestezi · Torasik Epidural / Paravertebral Blok',
        detail:
          'Solunum kaslarını ve öksürük klirensini bozmaz; Kartagener’deki sık plöritik göğüs ağrısını ve post-op pnömoniyi en iyi önler.',
      },
      {
        agent: 'Sevofluran veya Propofol TIVA + Roküronyum + Sugammadeks (`TOFR ≥ 0,95`)',
        detail:
          'Düşük havayolu iritasyonu, hızlı uyanma ve aminoglikozid maruziyetinde tam NMB geri dönüşü sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Günlük Havayolu Temizliği (ACT), Hipertonik Salin, Bronkodilatörler & Supresif Antibiyotikler',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNTİSİZ DEVAM (GEÇ SABAH VAKASI!)',
        timing: 'Sabah fizyoterapi seansı tamamlanır; kronik Azitromisin/inhale antibiyotikler sürdürülür.',
        rationale:
          'Mukosiliyer temizliğin kesintiye uğraması saatler içinde pürülan sekresyon retansiyonu ve post-op pnömoni yaratır.',
      },
      {
        drugClass: 'Heterotaksi / Aspleni Profilaksisi (Varsa) & KKH İlaçları',
        action: 'continue',
        actionLabel: 'DEVAM ET · KKH VARSA İE PROFİLAKSİSİNİ DEĞERLENDİR',
        timing: 'Kardiyak ilaçlar devam; fonksiyonel asplenide kapsüllü bakterilere karşı enfeksiyon uyanıklığı korunur.',
        rationale:
          'Heterotaksiye bağlı aspleni fulminan sepsis riski taşır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Sinopulmoner Alevlenme (Ateş, Artan Pürülan Balgam, Yeni İnfiltrat) veya Situs / Heterotaksi Hastasında Pre-Op EKO / Anatomi Haritasının Eksik Olması',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · ANTİBİYOTİK + ACT + EKO!',
      detail:
        'Akut enfeksiyon tedavi edilmeden ve situs/heterotaksi hastasında KKH/büyük damar anatomisi EKO ile belgelenmeden elektif cerrahiye alınmamalıdır.',
    },
    {
      condition: 'Stabil PCD / Kartagener (Bazal Balgam, EKO/Anatomi Belgelenmiş, Akut Enfeksiyon Yok)',
      decision: 'proceed',
      decisionLabel: 'GEÇ SABAH VAKASI + AYNA-ANATOMİ HAZIRLIĞIYLA İLERLENEBİLİR',
      detail:
        'Sabah ACT sonrası, ters EKG/defibrilatör hazırlığı, aktif nemlendirme ve rejyonal/multimodal analjeziyle güvenle yapılır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Laterality durumunu kesinleştir (**Situs solitus** vs **Kartagener / Situs inversus totalis** vs **Heterotaksi** — karın muayenesinde karaciğer/dalak/apandisit lokalizasyonu ters olabilir!).',
        'Günlük balgam hacmi, son alevlenme/hemoptizi, kronik sinüzit/nazal tıkanıklık, **işitme kaybı / işitme cihazı**, KKH semptomları, egzersiz kapasitesi ve kadınlarda **ektopik gebelik / gebelik** durumu sorgulanır.',
      ],
      diagnosticsAndLabs: [
        '**Toraks Grafisi / YRBT (HRCT):** Dekstrokardi, bronşektazi yaygınlığı, **bronşiyal ağaç lateralitesi/izomerizmi** (OLV planlanıyorsa kritik!) ve kistik büller.',
        '**Transtorasik EKO & Ayna-Görüntü 12-Derivasyon EKG (V1–V6R):** Heterotakside KKH (TGA, AVSD, DORV, TAPVR, PS), hasta sinüs sendromu, Grup 3 PH ve Azitromisin kaynaklı **QTc** kontrolü!',
        '**Balgam Kültürü (*P. aeruginosa*, *H. influenzae*, *S. aureus*, NTM)**, SFT (`FEV₁`), hemogram (asplenide Howell-Jolly cisimcikleri!) ve ileri olguda bazal AKG.',
      ],
      optimizationAndConsults: [
        'Vakayı **geç sabah/öğle** sırasına planla; sabah göğüs fizyoterapisi (ACT) + hipertonik salin/bronkodilatör + kültür-uyumlu cerrahi antibiyotik profilaksisi hazırla. Heterotaksi/KKH varsa Kardiyoloji/Konjenital Kardiyak Anestezi konsültasyonu alınır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '**1. Tercih:** Rejyonal anestezi (spinal disrafizm dışlandıysa!) — solunum kaslarını ve öksürüğü korur.',
        '**Genel Anestezide:** **Sevofluran** veya **Propofol TIVA**, **Desfluran ✕**, **N₂O ✕** (orta kulak/bül/KKH şant!), **antikolinerjik kurutma ✕**.',
      ],
      monitoringAndAccess: [
        'Situs İnversusta **EKG elektrotlarını (RA↔LA + V1–V6R)** ve **defibrilatör pedlerini (sol üst sternum + sağ alt lateral)** indüksiyondan önce **ayna görüntüde** yerleştir!',
        'SVK gerekiyorsa **USG ile SOL internal juguler veni** seç (heterotakside bilateral SVC / kesintili IVC olasılığına dikkat!). Şantlı KKH varsa tüm IV hatlara **hava kabarcığı filtresi** tak! **Kantitatif TOF** zorunludur.',
      ],
      airwayManagement: [
        '**Orotrakeal geniş kaflı ETT (≥ 8,0 mm)** seç (**nazal entübasyon/NG ✕**, bol sekresyonluda LMA ✕); fiberoptik bronkoskop odada hazır olsun!',
        '**Situs İnversus Entübasyon Kuralı:** Tüp derine itilirse **SOL ana bronşa** girer — tüp derinliğini ve bilateral solunum seslerini dikkatle doğrula! OLV gerekiyorsa **Sağ DLT** veya **Bronşiyal Bloker** + zorunlu FOB!',
      ],
      ventilationFluidPosition: [
        'Aktif ısıtılmış nemlendirme (HMEF / ısıtmalı devre), akciğer koruyucu ventilasyon (`VT 6–8 mL/kg PBW`, PEEP 5–8, `Pplato < 28–30`), yeterli IV hidrasyon ve **gebelikte SAĞA uterin tilt** (IVC soldadır!).',
      ],
      emergenceAndExtubation: [
        'Derin düzlemde nazik aspirasyon, **kantitatif `TOFR ≥ 0,95` (Sugammadeks!)**, normotermi, **%100 uyanık + güçlü öksürük** ile 30–45° oturur ekstübasyon; işitme cihazını PACU’da erken geri tak!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Post-op erken **göğüs fizyoterapisi (ACT)**, nemli kontrollü O₂, erken mobilizasyon ve ileri bronşektazi veya heterotaksi/KKH hastalarında **24–48 sa YBÜ / HDU** izlemi (OrphanAnesthesia).',
      ],
      analgesiaStrategy: [
        '**TEA / Paravertebral / Periferik blok** + **Parasetamol + NSAİİ** (kontrendikasyon yoksa) — Kartagener’de plöritik ağrıyı kontrol edip öksürüğü güçlü tut; ağır opioid sedasyonundan kaçın!',
      ],
      delayedComplicationsAndResumeMeds: [
        'Günlük ACT, bronkodilatör ve supresif antibiyotikler PACU’dan itibaren derhal sürdürülür; mukus tıkacı/atelektazi, pnömoni ve (heterotaksi/KKH’de) aritmi/tromboemboli açısından izlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pcd-mirror-anatomy-cheat-sheet',
      title: 'Kartagener / Situs İnversus Totalis — Ameliyathane “Ayna Anatomi” Hızlı Çeviri Tablosu',
      badge: 'OrphanAnesthesia · Hayati',
      tone: 'rose',
      items: [
        '**Endotrakeal Tüp (ETT) Derinlik Tuzağı:** Normalde sağ ana bronş diktir → **Situs İnversusta SOL ana bronş dik ve kısadır** (derin ETT **SOL ana bronşa** kaçar ve sol üst lobu tıkar!).',
        '**Tek Akciğer Ventilasyonu (DLT / Bloker):** Normalde Sol DLT standarttır → **Situs İnversusta SAĞ hemitoraksta uzun anatomik sol bronş bulunur** → **Sağ DLT** veya **Tek Lümen ETT + Bronşiyal Bloker** (mutlak fiberoptik bronkoskopi ile!).',
        '**12-Derivasyon EKG & Defibrilasyon:** Standart EKG’de D1’de negatif P/QRS/T ve V1→V6 progresif küçülen R dalgaları görülür → **RA↔LA tersle + göğüs elektrotlarını sağa (`V1–V6R`) al**; **defibrilatör/pacing pedlerini sol üst sternum + sağ alt apeks** konumuna yapıştır!',
        '**Santral Venöz Kateter (SVK) & Gebelik Pozisyonu:** Kalbe düz yol **SOL internal juguler vendir** (sağ değil!). Gebelikte IVC solda seyrettiğinden aortokaval kompresyonu önlemek için **SAĞA (right) lateral tilt** uygulanır!',
      ],
    },
    {
      id: 'pcd-heterotaxy-and-diagnosis-2025',
      title: 'Heterotaksi (%12) Kompleks Anomalileri & ERS/ATS 2025 PCD Tanı Güncellemesi',
      badge: 'ERS/ATS 2025 · Heterotaksi',
      tone: 'indigo',
      items: [
        '**Heterotaksi (Situs Ambiguus — %12):** Sağ izomerizm (bilateral 3 loblu akciğer, **aspleni**, ağır KKH: TGA/TAPVR/DORV) veya sol izomerizm (bilateral 2 loblu akciğer, **polispleni**, **kesintili IVC + azigos devamlılığı**, **hasta sinüs sendromu / AV blok**). Pre-op detaylı kardiyak/vasküler görüntüleme ve **asplenide enfeksiyon profilaksisi** zorunludur!',
        '**ERS/ATS 2025 Ortak Tanı Kılavuzu:** Klasik tarama belirteci **düşük nazal Nitrik Oksit (`nNO < 77 nL/dk`)** (KF dışlandıktan sonra!), **genetik panel (> 45–50 PCD geni)**, yüksek hızlı video mikroskopi (HSVM) ve transmisyon elektron mikroskopisi (TEM) kombinasyonuyla kesin tanı konur.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut Mukus Tıkacı / Yanlış Ana Bronş Entübasyonu & Dekstrokardi Resüsitasyonu',
    subtitle: 'Situs İnversus / PCD’de İlk 60 Saniye Müdahale Protokolü',
    triggers: [
      'Koyu sekresyonun ana bronşu/ETT’yi tıkaması veya situs inversusta ETT’nin fark edilmeden SOL ana bronşa ilerlemesi',
      'Heterotaksi/dekstrokardide malign aritmi veya kardiyak arrest sırasında standart (yanlış!) ped yerleşimi',
    ],
    recognition: [
      'Ani yükselen `Ppeak`, hızla düşen `SpO₂` ve tek taraflı (özellikle **sağ hemitoraksta** sol ana bronş entübasyonu nedeniyle!) solunum sesi kaybı',
      'Monitörde yanlış yorumlanan EKG trasesi veya defibrilasyona yanıtsız dekstrokardi VF/VT’si',
    ],
    immediateSteps: [
      '1. %100 FiO₂ · SOLUNUM SESLERİ & ETT DERİNLİĞİ KONTROLÜ: Hemen `%100 O₂` ve manuel ventilasyona geç; **situs inversusta sağ akciğerde ses yoksa ETT’nin SOL ana bronşa kaçtığını** düşün ve tüpü 1–2 cm geri çek (fiberoptikle karinayı doğrula!).',
      '2. MUKUS TIKACI TEMİZLİĞİ: ETT’den aspirasyon kateteri geçmiyorsa **2–5 mL steril izotonik SF + derin aspirasyon** ve hemen **fiberoptik bronkoskopik bronş tuvaleti** uygula!',
      '3. DEKSTROKARDİDE ARREST / MALİGN ARİTMİ: **Defibrilatör / pacing pedlerini standart sola değil, AYNA GÖRÜNTÜDE (sol üst sternum + sağ alt lateral apeks — veya anteroposterior sağ göğüs!)** yapıştırarak şok/pacing uygula!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=ppeak-elevation',
    portalEmergencyLabel: 'Yüksek Ppeak / Havayolu Tıkanması Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Laterality durumu (Situs solitus vs Kartagener Situs İnversus vs Heterotaksi) ve EKO (KKH / iletim / PH) + balgam kültürü doğrulandı',
    'Vaka sabah göğüs fizyoterapisi (ACT) sonrası (GEÇ SABAH / ÖĞLE) planlandı',
    'Situs İnversus varsa: Ayna EKG (RA↔LA + V1–V6R), ayna defibrilatör pedleri, Sol IJV (SVK) ve gebelikte SAĞA tilt ekipte brifing edildi',
    'Kör nazal entübasyon/NG, rutin antikolinerjik kurutma, Desfluran ve (KKH/bül/otitte) N₂O kesinlikle dışlandı',
    'Geniş orotrakeal ETT (≥ 8,0 mm) + fiberoptik bronkoskop (OLV gerekiyorsa ayna DLT / bronşiyal bloker!) + aktif nemlendirme hazır',
    'Rejyonal / TEA analjezi (spinal disrafizm dışlandıysa!), Sugammadeks (TOFR ≥ 0,95), işitme cihazı iadesi ve post-op 1. gün ACT planlandı',
  ],
  contextualLinks: [
    {
      label: 'Bronşektazi (Masif Hemoptizi & Akciğer İzolasyonu)',
      href: '#arac=comorbidities&sub=bronchiectasis',
      badge: 'Komorbidite',
    },
    {
      label: 'Kistik Fibrozis (ORPHA:586 — Ayırıcı Tanı)',
      href: '#arac=comorbidities&sub=cystic-fibrosis',
      badge: 'ORPHA:586',
    },
    {
      label: 'Büyük Arter Transpozisyonu (Heterotaksi KKH Bağlamı)',
      href: '#arac=comorbidities&sub=transposition-of-great-arteries',
      badge: 'KKH',
    },
    {
      label: 'Hasta Sinüs Sendromu (Sol İzomerizm / Heterotaksi)',
      href: '#arac=comorbidities&sub=sick-sinus-syndrome',
      badge: 'Aritmi',
    },
    {
      label: 'Yüksek Ppeak & Mukus Tıkacı Acil Protokolü',
      href: '#arac=emergencies&sub=ppeak-elevation',
      badge: 'Acil',
    },
    {
      label: 'Sugammadeks Protokolü (Aminoglikozid NMB Koruması)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia — Anaesthesia recommendations for patients suffering from Kartagener Syndrome & Situs Inversus Totalis. German Society of Anaesthesiology and Intensive Care Medicine (DGAI); Orphanet (ORPHA:244 / ORPHA:101063).',
      type: 'orphan',
      note: 'Kartagener/situs inversus ayna anatomisi, sol ana bronş entübasyonu, ayna EKG/defibrilasyon, spinal disrafizm kontrolü, plöritik ağrıda paravertebral/TEA ve post-op fizyoterapi.',
    },
    {
      citation:
        'European Respiratory Society (ERS) and American Thoracic Society (ATS). Joint Clinical Practice Guideline for the Diagnosis of Primary Ciliary Dyskinesia. Eur Respir J. 2025;66(6):2500745.',
      type: 'guideline',
      note: 'Güncel 2025 ERS/ATS ortak PCD tanı kılavuzu: nazal nitrik oksit (nNO), genetik panel, HSVM ve TEM algoritması.',
    },
    {
      citation:
        'Orphanet Rare Disease Registry — Primary Ciliary Dyskinesia (ORPHA:244) & Situs Inversus Totalis (ORPHA:101063).',
      type: 'orphan',
      note: 'Prevalans (1:15.000–1:30.000), %50 situs inversus totalis, %12 heterotaksi ve %4 kompleks KKH / aspleni / polispleni birlikteliği.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (9th Ed.) — Primary Ciliary Dyskinesia & Kartagener Syndrome.',
      type: 'textbook',
      note: 'Ayna DLT seçimi, sol IJV kanülasyonu, gebelikte sağa uterin tilt, nazal entübasyon ve antikolinerjik kurutma yasağı.',
    },
  ],
};
