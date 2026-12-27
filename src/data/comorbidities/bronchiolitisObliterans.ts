import { ComorbidityDefinition } from '../../types/comorbidities';

export const bronchiolitisObliterans: ComorbidityDefinition = {
  id: 'bronchiolitis-obliterans',
  name: 'Bronşiyolitis Obliterans (BO / Konstriktif Bronşiyolit & BOS)',
  englishName:
    'Bronchiolitis Obliterans (ORPHA:1303 · Constrictive Bronchiolitis / BOS · ISHLT CLAD & Allogeneic HSCT cGVHD) — Fixed Small-Airway Fibrosis, Air Trapping & Denervated Lung Allograft',
  shortCode: 'BO / BOS',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['hematolojik_onkolojik', 'romatolojik_immunolojik'],
  isOrphan: true,
  orphaCode: 'ORPHA:1303',
  aliases: [
    'Bronşiyolitis Obliterans',
    'Bronchiolitis Obliterans',
    'Konstriktif Bronşiyolit',
    'Constrictive Bronchiolitis',
    'Obliteratif Bronşiyolit',
    'Obliterative Bronchiolitis',
    'BOS',
    'Bronchiolitis Obliterans Syndrome',
    'CLAD',
    'Chronic Lung Allograft Dysfunction',
    'Kronik Akciğer Allogreft Disfonksiyonu',
    'RAS',
    'Restrictive Allograft Syndrome',
    'Akciğer Nakli',
    'Lung Transplant',
    'cGVHD',
    'Kronik GVHD',
    'HSCT',
    'Allojenik KİT',
    'Swyer-James',
    'Swyer-James-MacLeod',
    'Popcorn Lung',
    'ORPHA:1303',
    'ORPHA:658602',
    'ORPHA:658612',
    'Öksüz Hastalık',
  ],
  tags: [
    { label: 'ORPHA:1303 · Sabit (İrreversibl!) Küçük Hava Yolu Fibrozisi', tone: 'indigo' },
    { label: 'Ağır Hava Hapsi / Oto-PEEP & Barotravma · N₂O KESİNLİKLE ✕!', tone: 'rose' },
    { label: 'Akciğer Nakli (Denerve Akciğer + Katı Sıvı Kısıtlaması + CNI!)', tone: 'amber' },
    { label: 'Allojenik KİT (cGVHD): Işınlanmış Kan · FAM · HPA Steroid!', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'ISHLT 2019 CLAD/BOS Konsensüsü · NIH 2014/2015 cGVHD Kriterleri · Orphanet ORPHA:1303 · Stoelting’s 8. Baskı · Miller’s 9. Baskı',
  summary:
    'Bronşiyolitis Obliterans (**BO / Konstriktif Bronşiyolit / BOS**; `ORPHA:1303`), terminal ve respiratuar bronşiyollerin subepitelyal konsantrik **fibrozis** ile kalıcı olarak daralması/tıkanması sonucu gelişen, **bronkodilatöre minimal/yok yanıt veren SABİT ve İRREVERSİBL küçük hava yolu obstrüksiyonudur** (steroid-yanıtlı ve restriktif seyirli **BOOP/COP [Kriptojenik Organize Pnömoni]** ile karıştırılmamalıdır!). Klinikte en sık üç senaryoda anestezi karşısına çıkar: **(1) Akciğer nakli sonrası Kronik Allogreft Disfonksiyonu (CLAD-BOS — 5. yılda alıcıların ~%50’si!)**, **(2) Allojenik hematopoetik kök hücre nakli (KİT/HSCT) sonrası kronik GVHD (akciğer cGVHD)** ve **(3) Non-transplant formlar** (çocukluk çağı post-enfeksiyöz *Adenovirüs* / **Swyer-James-MacLeod**, toksik gaz/diasetil [*"popcorn lung"*], romatoid artrit/Sjögren/SJS). Anestezi yönetiminde 4 temel ilke belirleyicidir: **(a) Rejyonal anestezi ilk tercihtir** (genel anestezi zorunluysa ağır hava hapsi/Oto-PEEP ve barotravmayı önlemek için `VT 6–8 mL/kg PBW`, **düşük SS 8–12**, **uzun ekspiryum `I:E 1:3–1:4`**, **N₂O yasağı**); **(b) Akciğer nakli alıcısında denerve akciğer (anastomoz altında öksürük refleksi yok!), bozulmuş lenfatik drenaj nedeniyle AŞIRI SIVI DUYARLILIĞI (hızlı allogreft pulmoner ödemi!) ve kırılgan bronş anastomozu**; **(c) İmmünosupresiflerin (Takrolimus/Siklosporin CNI, steroid) kesilmemesi, nefrotoksisite/CYP3A4/NMB uzaması kontrolü**; **(d) Allojenik KİT hastasında TA-GVHD’yi önlemek için MUTLAKA IŞINLANMIŞ (irradiated) + lökositten arındırılmış kan ürünleri**!',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — SABİT OBSTRÜKSİYON, DENERVE ALLOGREFT & IŞINLANMIŞ KAN',
    message:
      '1) BU ASTIM DEĞİLDİR — FİBROTİK, SABİT OBSTRÜKSİYONDUR! YÜKSEK SOLUNUM SAYISI VE KISA EKSPİRYUM ANINDA AĞIR **OTO-PEEP, DİNAMİK HİPERİNFLASYON, PNÖMOTORAKS VE HEMODİNAMİK KOLLAPS** YARATIR (`SS 8–12`, `I:E 1:3–1:4`, **N₂O KESİNLİKLE YASAK**)! 2) AKCİĞER NAKLİ ALICISINDA **BOZULMUŞ LENFATİK DRENAJ NEDENİYLE KÜÇÜK FAZLA SIVI BİLE HIZLA ALLOGREFT PULMONER ÖDEMİ YAPAR** → KATI KISITLI/HEDEF-YÖNELİMLİ SIVI + ANASTOMOZ ALTINDA ÖKSÜRÜK REFLEKSİ OLMADIĞINDAN SESSİZ ASPİRASYONA KARŞI ÇOK DİKKAT + BRONŞ ANASTOMOZUNA KÖR TRAVMA/DLT YASAK (FOB KULLAN)! 3) **KALSİNÖRİN İNHİBİTÖRÜNÜ (TAKROLİMUS/SİKLOSPORİN) AMELİYAT SABAHI ASLA ATLAMA** (VE NSAİİ/AMİNOGLİKOZİD VERME — AKUT NEFROTOKSİSİTE!) + KRONİK STEROİDDE **HPA STRES DOZU** UNUTMA! 4) ALLOJENİK KİT (cGVHD) HASTASINA **IŞINLANMAMIŞ KAN ÜRÜNÜ TRANSFÜZYONU ÖLÜMCÜL TA-GVHD YAPAR — YALNIZCA IŞINLANMIŞ (IRRADIATED) ÜRÜN VER!**',
  },
  cockpitHighlights: [
    {
      label: 'Hava Yolu Mekaniği',
      value: 'Sabit Fibrozis · N₂O ✕',
      detail: 'Bronkodilatöre yanıt zayıf! `VT 6–8`, `SS 8–12`, `I:E 1:3–1:4`, `Pplato < 28–30`, permisif hiperkapni!',
      tone: 'rose',
    },
    {
      label: 'Akciğer Nakli (CLAD-BOS)',
      value: 'Denerve · Kuru Tut · FOB',
      detail: 'Öksürük refleksi yok · Aşırı sıvı → hızlı allogreft ödemi! ETT kafı anastomoz PROKSİMALİNDE!',
      tone: 'amber',
    },
    {
      label: 'Allojenik KİT & İmmünosupresyon',
      value: 'Işınlanmış Kan · CNI Devam',
      detail: 'Takrolimus/Siklosporin atlama (NSAİİ ✕, NMB uzar!) · Steroid stres dozu · Katı asepsi!',
      tone: 'indigo',
    },
    {
      label: 'Anestezi & Ekstübasyon',
      value: 'Rejyonal > TIVA/Sevo + NIV',
      detail: 'Rejyonal ilk tercih (KİT’te PLT/INR bak!). Genel anestezide Sugammadeks `TOFR ≥ 0,95` + post-op NIV!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Konsantrik Subepitelyal Bronşiyol Fibrozisi (BO/BOS) vs BOOP/COP Ayrımı: BO’da alloimmün, enfeksiyöz veya toksik epitelyal hasar sonrası terminal/respiratuar bronşiyol duvarında **konsantrik fibrotik daralma ve lümen obliterasyonu** gelişir; alveoller çoğunlukla korunmuştur. Sonuç: **bronkodilatöre minimal/yok yanıt veren sabit akım kısıtlaması (`FEV₁/FVC < 0,70`)**, ekspiratuar YÇBT’de **mozaik atenüasyon / ağır hava hapsi**, ciddi V/Q dengesizliği ve ilerleyici hipoksemi/hiperkapni! Buna karşın **BOOP/COP (Kriptojenik Organize Pnömoni)** intra-alveoler granülasyon tomurcuklarıyla giden **restriktif ve steroide dramatik yanıtlı** bambaşka bir tablodur.',
    'Dinamik Hiperinflasyon (Oto-PEEP) ve Barotravma Fiziği: Fibrotik küçük hava yolları ekspiryumda erken kapanarak hapsedilmiş hacmi (rezidüel volüm) büyütür. Pozitif basınçlı ventilasyonda yüksek solunum hızı veya kısa ekspiryum süresi alveollerin boşalmasını engeller → **Oto-PEEP hızla tırmanır**, intratorasik basınç artarak venöz dönüşü ve sağ ventrikül dolumunu çökertebilir (**hipotansiyon / PEA**) ve aşırı gerilmiş akciğer bölgelerinde (veya **Swyer-James-MacLeod** tek taraflı hiperlüsen akciğerde!) **pnömotoraks / pnömomediastinum** gelişebilir!',
    'Akciğer Nakli Alıcısında Denerve Allogreft Fizyolojisi (CLAD-BOS): Nakledilen akciğerde **bronş anastomozunun distalinde vagal/sempatik innervasyon yoktur** → (1) **Anastomoz altında öksürük refleksi kaybolmuştur** (sessiz aspirasyon ve sekresyon retansiyonu!); (2) **Pulmoner lenfatik drenaj kesintiye uğramıştır** → mikrovasküler geçirgenlik artışına ek olarak küçük hacimli aşırı kristaloid bile **hızla allogreft pulmoner ödemine** yol açar; (3) Bronşiyal arteriyel dolaşım sınırlı olduğundan **bronş anastomozu iskemi/stenoz/dehisansa hassastır**; (4) **Kronik GERD / mikroaspirasyon** CLAD/BOS ilerlemesinin başlıca tetikleyicilerindendir!',
    'Allojenik KİT (cGVHD) & Sistemik Çoklu Organ Yükü: KİT sonrası BOS olgularında sıklıkla eşzamanlı **oral/özofageal sklerotik cGVHD** (ağız açıklığı kısıtlılığı/zor hava yolu + striktür!), **trombositopeni/sitopeniler**, **hepatik/renal cGVHD veya CNI nefrotoksisitesi**, ağır fırsatçı enfeksiyon riski (CMV, *Aspergillus*, PJP, MDR *Pseudomonas*) ve transfüzyon ilişkili GVHD (TA-GVHD) tehlikesi bulunur.',
  ],
  severityClassification: {
    title: 'ISHLT 2019 CLAD / BOS Evrelemesi & Non-Transplant Klinik Fenotipler',
    rows: [
      {
        stage: 'CLAD / BOS Evre 1 (Hafif · FEV₁ Bazalin %66–80’i)',
        criteria:
          'ISHLT 2019: Post-transplant en iyi bazal `FEV₁`’de ≥ %20 kalıcı düşüş (`FEV₁/FVC < 0,70`, `TLC` korunmuş = BOS fenotipi); efor dispnesi minimal/orta',
        anestheticImplication:
          'Elektif cerrahi transplant/göğüs onayı, immünosupresyon + CNI düzeyi kontrolü, katı sıvı kısıtlaması, rejyonal tercih ve koruyucu ventilasyonla güvenle yapılabilir.',
      },
      {
        stage: 'CLAD / BOS Evre 2 (Orta · FEV₁ Bazalin %51–65’i) · NIH cGVHD Orta Akciğer Skoru',
        criteria:
          'Belirgin sabit hava yolu obstrüksiyonu, ekspiratuar BT’de yaygın mozaik hava hapsi, eforla desatürasyon, sıklıkla kronik FAM + CNI + steroid tedavisi',
        anestheticImplication:
          '**Yüksek Oto-PEEP & post-op solunum yetmezliği riski!** Rejyonal anestezi öncelikli; genel anestezi gerekirse arter kanülasyonu, `I:E 1:3–1:4`, Sugammadeks `TOFR ≥ 0,95` ve post-op HDU/YBÜ + profilaktik NIV planla.',
      },
      {
        stage: 'CLAD / BOS Evre 3–4 (Ağır–Çok Ağır · FEV₁ ≤ %50 veya ≤ %35) veya RAS Fenotipi (TLC ↓ ≥ %10)',
        criteria:
          'İstirahat dispnesi, kronik hipoksemi (ev O₂) ve/veya hiperkapni (`PaCO₂ > 45–50 mmHg`), sekonder Grup 3 PH / RV yüklenmesi; **RAS (Restriktif Allogreft Sendromu)** hızlı progresif ve en kötü prognozlu CLAD alt tipidir!',
        anestheticImplication:
          '**ÇOK YÜKSEK RİSK — TERSİYER / TRANSPLANT MERKEZİ + YBÜ ŞART!** Zorunlu olmayan elektif cerrahi ertelenmeli; genel anestezi uzamış mekanik ventilasyon/weaning başarısızlığı taşır. Nöraksiyel/periferik blok veya en nazik akciğer koruyucu ventilasyon + post-op YBÜ!',
      },
      {
        stage: 'Non-Transplant BO (Pediatrik Post-Enfeksiyöz / Swyer-James-MacLeod / Toksik / RA)',
        criteria:
          'Genellikle immünosupresyon/anastomoz yoktur (RA hariç!); çocuklarda *Adenovirüs* sonrası kronik hışıltı/hiperlüsen tek akciğer (Swyer-James); erişkinde RA/Sjögren veya toksik inhalasyon (*diasetil, NO₂*)',
        anestheticImplication:
          'Swyer-James akciğerinde **ağır hava hapsi + dev bül/pnömotoraks riski** nedeniyle **N₂O KESİNLİKLE YASAK** ve düşük havayolu basıncı zorunludur; RA eşlik ediyorsa **servikal C1–C2 instabilite ve krikoaritenoid artrit** (zor hava yolu!) ayrıca taranır!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Etiyolojiyi ve Fenotipi Baştan Netleştir: Akciğer Nakli (BOS vs RAS) mı, Allojenik KİT (cGVHD) mi, Non-Transplant (Swyer-James / RA) mı?',
      content:
        'Her hastada tek bir protokol yetmez: **(1) Akciğer nakli alıcısı:** Tek mi çift mi akciğer nakli yapıldığı (tek nakilde nativ akciğer ile allogreft arasında ciddi kompliyans farkı olur!), bronş anastomoz durumu, son `FEV₁` trendi ve **BOS vs RAS** ayrımı sorgulanır. **(2) Allojenik KİT/cGVHD:** Oral/özofageal skleroz, trombositopeni, **ışınlanmış kan zorunluluğu** ve fırsatçı enfeksiyon taranır. **(3) Romatoid artrit / bağ dokusu:** Servikal instabilite ve krikoaritenoid darlık eklenir!',
    },
    {
      number: 2,
      title: 'Rejyonal Anestezi İlk Tercihtir — Ancak KİT Trombositopenisi & Frenik Paralizi Tuzağını Kontrol Et!',
      content:
        'Sabit fibrotik obstrüksiyonu ve denerve/kırılgan hava yolu olan hastada **entübasyondan ve mekanik ventilasyondan kaçınmak** en güçlü koruyucudur (**spinal/epidural, TAP, USG eşliğinde periferik sinir bloğu**). **İki kırmızı sınır:** (1) Allojenik KİT/cGVHD veya mikofenolat kullanan hastada nöraksiyel/derin blok öncesi **güncel PLT ve INR** mutlaka kontrol edilir; (2) Ağır BOS (`FEV₁ < %50`) veya tek akciğer naklinde **interskalen/supraklaviküler blok** ipsilateral frenik sinir felciyle akut solunum yetmezliği yapabilir → distal blok (aksiller/infraklaviküler) seç!',
    },
    {
      number: 3,
      title: 'Akciğer Koruyucu + Oto-PEEP Önleyici Ventilasyon & N₂O Yasağı',
      content:
        'Genel anestezi zorunluysa: **`VT 6–8 mL/kg PBW`**, **düşük solunum sayısı (`8–12 /dk`)**, **uzun ekspiryum (`I:E 1:3–1:4`)**, `Pplato < 28–30 cmH₂O`, düşük/ılımlı PEEP (`0–5 cmH₂O` — Oto-PEEP’i katlama!), **akım-zaman eğrisinde ekspiryumun sıfıra dönüşünü izle** ve kronik hiperkapnide bazal `PaCO₂`’yi koru (permisif hiperkapni!). **N₂O KESİNLİKLE YASAKTIR** (hava hapsi/bül/Swyer-James hiperlüsen akciğerde pnömotoraks ve barotravma patlar!).',
    },
    {
      number: 4,
      title: 'Akciğer Nakli Alıcısında KATI Sıvı Kısıtlaması & Kırılgan Bronş Anastomozu Korunması',
      content:
        'Nakledilen akciğerde **lenfatik drenaj kesiktir**; normal hastada masum olan `1–2 L` fazla kristaloid dahi **akut allogreft pulmoner ödemi ve hipoksemi** yaratır → **kısıtlı / hedef-yönelimli sıvı** (kayıp kadar replasman, dengeli kristaloid/albümin, vazopresörle MAP desteği!). Hava yolunda **nazik entübasyon**, **ETT kafı bronş anastomozunun proksimalinde** tutulur; tek akciğer ventilasyonu/DLT veya bronş içi işlem gerekiyorsa **mutlaka fiberoptik bronkoskopi (FOB)** eşliğinde yapılır!',
    },
    {
      number: 5,
      title: 'İmmünosupresyonu (CNI + Steroid) ASLA Kesme · İlaç Etkileşimleri & Nefrotoksisiteden Kaçın!',
      content:
        '**Takrolimus / Siklosporin (CNI)** ameliyat sabahı bir yudum suyla **mutlaka alınır** (PO alamayacaksa transplant ekibiyle **IV eşdeğer infüzyon** veya SL/NG protokolü planlanır — 1–2 doz atlamak bile akut rejeksiyon tetikler!). **NSAİİ’ler (Ketorolak/İbuprofen/Diklofenak) ve aminoglikozidler CNI ile sinerjik akut böbrek hasarı yaptığından KESİNLİKLE KAÇINILIR!** CNI’ler **non-depolarizan NMB süresini uzatır** → kantitatif TOF (`TOFR ≥ 0,95`) + **Sugammadeks** şarttır! Kronik prednizon (`≥ 5–10 mg/gün > 3 hafta`) alanlarda **HPA stres dozu IV Hidrokortizon** unutulmaz!',
    },
    {
      number: 6,
      title: 'Allojenik KİT (cGVHD) Hastasında IŞINLANMIŞ Kan Ürünleri & Katı Enfeksiyon Kontrolü',
      content:
        'Allojenik KİT geçmişi olan BOS hastalarına **ışınlanmamış (non-irradiated) eritrosit veya trombosit verilmesi %90+ mortaliteli Transfüzyon İlişkili GVHD (TA-GVHD)** gelişimine yol açar → kan bankasına **“IRRADIATED (IŞINLANMIŞ) + LÖKOSİTTEN ARINDIRILMIŞ”** direktifi pre-op yazılır! Ayrıca tüm immünosuprese BO/BOS hastalarında **katı aseptik hat yerleştirme**, **HEPA/viral-bakteriyel devre filtresi**, hızlı kateter çekimi ve enfeksiyon şüphesinde geniş spektrumlu (transplant/hematoloji uyumlu) profilaksi uygulanır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Azot Protoksit (N₂O)',
        detail:
          'Ağır küçük hava yolu hava hapsi, mozaik hiperinflasyon, subplevral büller ve özellikle **Swyer-James-MacLeod** tek taraflı hiperlüsen akciğerde hapsedilmiş gaz boşluklarını hızla genişleterek **tansiyon pnömotoraks / barotravma** yaratır; eşlik eden Grup 3 PH’ta PVR’yi de artırır!',
        alternative: 'Hava / O₂ karışımı + Sevofluran veya Propofol TIVA',
      },
      {
        agent: 'NSAİİ’ler (Ketorolak, Diklofenak, İbuprofen, Deksketoprofen) & Aminoglikozidler — CNI (Takrolimus / Siklosporin) Alan Hastalarda!',
        detail:
          'Kalsinörin inhibitörleri afferent renal arteriyolde güçlü vazokonstriksiyon yapar; NSAİİ eklenmesi prostaglandin korumasını yıkıp **akut böbrek hasarı (ABH) ve hiperkalemi** patlatır! Ayrıca KİT/cGVHD’de trombosit disfonksiyonu/GİS kanaması riskini büyütür.',
        alternative: 'Parasetamol + Rejyonal blok / TEA + düşük doz kısa etkili opioid',
      },
      {
        agent: 'Işınlanmamış (Non-Irradiated) Hücresel Kan Ürünleri (Allojenik KİT / cGVHD Hastalarında!)',
        detail:
          'Donör T-lenfositlerinin alıcıda engraftmanı ile **ölümcül Transfüzyon İlişkili GVHD (TA-GVHD)** tetikler.',
        alternative: 'YALNIZCA Işınlanmış (Irradiated) + Lökositten Arındırılmış (Leukoreduced) eritrosit/trombosit!',
      },
      {
        agent: 'Desfluran & Yüksek Doz Histamin Salgılatıcılar (Morfin, Atraküryum/Mivaküryum)',
        detail:
          'Desfluran keskin kokusuyla üst/alt hava yolu irritasyonu, öksürük ve ek bronkospazm (ve tek akciğer/allogreftte yüksek pik basıncı) yaratır; histamin deşarjı mevcut fibrotik obstrüksiyona ek dinamik daralma bindirir.',
        alternative: 'Sevofluran veya Propofol TIVA + Roküronyum/Sisatraküryum + Fentanil/Remifentanil',
      },
      {
        agent: 'Aşırı İntraoperatif Kristaloid Yüklemesi (Akciğer Nakli Alıcısında!)',
        detail:
          'Kesilmiş pulmoner lenfatik drenaj nedeniyle normal hastada tolere edilen pozitif sıvı dengesi bile **hızla allogreft pulmoner ödemi, ağır hipoksemi ve uzamış entübasyona** yol açar!',
        alternative: 'Katı kısıtlı / hedef-yönelimli sıvı + erken Norepinefrin/Fenilefrin ile MAP desteği',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan NMB’ler (Roküronyum, Veküronyum, Sisatraküryum) — CNI & Steroid Etkileşimi!',
        detail:
          'Takrolimus ve Siklosporin nöromusküler blokajı **belirgin uzatır**; kronik steroid miyopatisi eklenir! En ufak rezidüel kürarizasyon ağır BOS hastasında akut hipoventilasyon ve reentübasyon felaketi yaratır.',
        alternative: 'Kantitatif TOF monitörizasyonu şart; Roküronyum + **Sugammadeks (`TOFR ≥ 0,95`)**!',
      },
      {
        agent: 'CYP3A4 Substratı Anestezikler (Midazolam, Fentanil, Alfentanil, Lidokain) — Azol Antifungal / Makrolid / CNI Etkileşimi!',
        detail:
          'Transplant/KİT hastalarının çoğu **Vorikonazol, Posakonazol, Flukonazol** (güçlü CYP3A4 inhibitörü!) ve **Azitromisin (`QTc` uzaması!)** alır → Midazolam/Fentanil klirensi yavaşlar, sedasyon ve solunum depresyonu beklenenden uzun sürer!',
        alternative: 'Kısa etkili/titre edilebilir Propofol + Remifentanil (non-CYP esteraz metabolizmalı!); QTc’yi uzatan ajanlardan (Droperidol, yüksek doz Ondansetron) kaçın!',
      },
      {
        agent: 'Süksinilkolin (CNI Hiperkalemisi & Uzamış İmmobilizasyon!)',
        detail:
          'Takrolimus/Siklosporin kaynaklı bazal **hiperkalemi (`K⁺ > 5,0 mEq/L`)** veya ağır steroid/YBÜ miyopatisinde tehlikeli K⁺ yükselişi yapabilir.',
        alternative: 'Pre-op K⁺ kontrol et; RSI gerekiyorsa yüksek doz **Roküronyum (1,0–1,2 mg/kg) + Sugammadeks** hazır bulundur!',
      },
      {
        agent: 'Yüksek FiO₂ & Kontrolsüz Post-Op Oksijen (Kronik Hiperkapnik Evre 3–4 BOS)',
        detail:
          'İndüksiyonda tam preoksijenasyon zorunludur; ancak kronik hiperkapnisi (`PaCO₂ > 45–50`) olan ağır BOS’ta post-op yüksek akımlı kontrolsüz O₂ Haldane/V/Q etkisiyle CO₂ retansiyonunu derinleştirir!',
        alternative: 'Post-op hedef `SpO₂ %88–92` (normokapnikte `%92–96`) + profilaktik NIV!',
      },
    ],
    preferred: [
      {
        agent: 'Rejyonal Anestezi (Spinal, Epidural/TEA, USG Eşliğinde Periferik Sinir Blokları)',
        detail:
          'Hava yolu enstrümantasyonu, bronş anastomoz travması, barotravma/Oto-PEEP ve weaning krizinden tamamen kaçınır; sistemik opioid ihtiyacını en aza indirir (KİT’te PLT/INR kontrolü ve ağır BOS’ta frenik koruyucu blok seçimi şart!).',
      },
      {
        agent: 'Propofol TIVA + Remifentanil veya Sevofluran',
        detail:
          'Propofol ve Sevofluran bronş irritasyonu yapmaz; Remifentanil organ-bağımsız plazma esterazlarıyla yıkıldığı için **CYP3A4 (Vorikonazol/CNI) veya hepatorenal yetmezlikten etkilenmez** ve hızla uyanır!',
      },
      {
        agent: 'Roküronyum + Sugammadeks (Kantitatif `TOFR ≥ 0,95` Eşliğinde)',
        detail:
          'CNI kaynaklı NMB uzamasını ve steroid miyopatisinde rezidüel bloğu kesin olarak ortadan kaldırır (Neostigmin + antikolinerjik sekresyon/bronkospazm yükünden kaçınır!).',
      },
      {
        agent: 'HPA Stres Dozu IV Hidrokortizon & Pre-Op İnhale Bronkodilatör (Sınırlı Reversibl Komponent İçin)',
        detail:
          'Kronik steroid alan hastada adrenal krizi önler; fibrotik daralma sabit olsa da eşlik eden bronş hiperreaktivitesini azaltmak için pre-op Salbutamol + İpratropium denenebilir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kalsinörin İnhibitörleri — Takrolimus (Prograf®/Advagraf®) / Siklosporin (Sandimmun®)',
        action: 'continue',
        actionLabel: 'KESİNLİKLE DEVAM ET!',
        timing: 'Ameliyat sabahı tam saatinde bir yudum suyla PO ver (PO alamayacaksa transplant ekibiyle IV infüzyona çevir!)',
        rationale:
          '1–2 doz atlamak bile akut greft rejeksiyonu veya cGVHD alevlenmesi tetikler! Pre-op dip (trough) kan düzeyi, kreatinin, K⁺ ve Mg²⁺ kontrol edilmeli; CYP3A4 etkileşimlerine ve NSAİİ yasağına dikkat edilmelidir.',
      },
      {
        drugClass: 'Antimetabolitler (Mikofenolat Mofetil / Azatiyoprin) & mTOR İnhibitörleri (Sirolimus / Everolimus)',
        action: 'individualize',
        actionLabel: 'Transplant/Hematoloji ile Devam (mTOR Yara İyileşmesi!)',
        timing: 'MMF/Azatiyoprin genelde devam edilir; Sirolimus/Everolimus büyük cerrahide yara ayrışması nedeniyle transplant ekibince geçici değiştirilebilir',
        rationale:
          'MMF/Azatiyoprin lökopeni/trombositopeni yapabilir (pre-op hemogram!); mTOR inhibitörleri yara ve anastomoz iyileşmesini ciddi geciktirir — değişikliği yalnızca transplant ekibi yapar.',
      },
      {
        drugClass: 'Sistemik Kortikosteroidler (Prednizon / Metilprednizolon — Kronik ≥ 5–10 mg/gün > 3 hafta)',
        action: 'stress_dose',
        actionLabel: 'DEVAM + HPA Stres Dozu IV Hidrokortizon',
        timing: 'Sabah oral dozu al + orta cerrahide 50 mg IV Hidrokortizon (ardından 25 mg q8h × 24 sa); majör cerrahide 100 mg IV (ardından 50 mg q8h × 24–48 sa)',
        rationale:
          'Uzun süreli immünosupresif steroid tedavisi HPA eksenini baskılar; perioperatif adrenal kriz refrakter hipotansiyon yaratır!',
      },
      {
        drugClass: 'FAM Rejimi (İnhale Flutikazon + Oral Azitromisin + Montelukast) & Ruxolitinib / Belumosudil (cGVHD)',
        action: 'continue',
        actionLabel: 'Sabah Dozlarına Devam (Azitromisin QTc!)',
        timing: 'Flutikazon ve Montelukast ameliyat sabahı alınır; Ruxolitinib/Belumosudil hematoloji ile koordine edilir (ani Ruxolitinib kesilmesi sitokin reboundu yapabilir!)',
        rationale:
          'FAM rejimi cGVHD-BOS ve CLAD-BOS’ta inflamatuar ilerlemeyi yavaşlatır. **Kronik Azitromisin `QTc`’yi uzatır** — pre-op EKG’de `QTc` ölç; **Ruxolitinib’i ani kesme** ve trombositopeni/anemi yönünden hemogramı kontrol et!',
      },
      {
        drugClass: 'Fırsatçı Enfeksiyon Profilaksisi (TMP-SMX, Valgansiklovir, Vorikonazol / Posakonazol) & PPI (GERD)',
        action: 'continue',
        actionLabel: 'Devam Et — CYP3A4 & Aspirasyon Koruması!',
        timing: 'Ameliyat sabahı PPI ve transplant profilaksisi sürdürülür',
        rationale:
          'GERD/mikroaspirasyon CLAD-BOS’u hızlandırdığı için PPI kritik önemdedir. Azol antifungaller güçlü CYP3A4 inhibitörleridir (Midazolam/Fentanil/Takrolimus düzeyini yükseltir!).',
      },
    ],
  },
  deferralCriteria: [
    {
      condition:
        'Akut greft rejeksiyonu (akciğer nakli), yeni/hızlı `FEV₁` düşüşü (≥ %10) veya aktif fırsatçı/bakteriyel alt solunum yolu enfeksiyonu (CMV, *Aspergillus*, pnömoni)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE',
      detail:
        'Transplant/göğüs/hematoloji ekibi bronkoskopi (BAL/TBBx) ile enfeksiyon ve akut rejeksiyonu ayırt edip tedavi edene kadar elektif cerrahi kesinlikle ertelenir!',
    },
    {
      condition:
        'Ağır trombositopeni (`PLT < 50.000/µL`), nötropeni veya kontrolsüz CNI toksisitesi (akut böbrek hasarı, ciddi hiperkalemi/hipomagnezemi, nörotoksisite)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE / OPTİMİZE ET',
      detail:
        'KİT/cGVHD sitopenileri ve CNI metabolik/renal toksisitesi düzeltilmeden elektif cerrahiye alınmaz.',
    },
    {
      condition:
        'Evre 3–4 CLAD/BOS (`FEV₁ < %50`) veya **RAS (Restriktif Allogreft Sendromu)** ile yeni başlayan hipoksemi/hiperkapni',
      decision: 'individualize',
      decisionLabel: 'BİREYSELLEŞTİR — TERSİYER / TRANSPLANT MERKEZİ',
      detail:
        'Hayati/zorunlu olmayan elektif cerrahi ertelenir; zorunlu cerrahide transplant merkezi, rejyonal öncelik ve post-op YBÜ + NIV hazırlığı şarttır.',
    },
    {
      condition:
        'Stabil Evre 1–2 BOS veya stabil non-transplant BO (son 3 ayda stabil `FEV₁`, enfeksiyon yok, terapötik CNI düzeyi)',
      decision: 'proceed',
      decisionLabel: 'OPTİMİZE KOŞULLARDA İLERLE',
      detail:
        'Transplant/göğüs onayı, immünosupresyon sürekliliği, kısıtlı sıvı, N₂O’suz koruyucu ventilasyon ve (KİT’te) ışınlanmış kan hazırlığı ile ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Altta yatan etiyolojiyi tam çıkar: **Akciğer nakli (tek vs çift, tarih, bronş anastomoz darlığı/stent öyküsü, BOS vs RAS)**, **Allojenik KİT (cGVHD organları: deri/ağız/özofagus/karaciğer)**, **post-enfeksiyöz Swyer-James-MacLeod**, **toksik inhalasyon** veya **Romatoid Artrit** (servikal/laringeal tutulum!).',
        'Son 3–6 aylık **`FEV₁` trendi**, efor kapasitesi, ev O₂ veya gece NIV kullanımı, kronik **GERD/aspirasyon** semptomları (nakilde çok sık!), ateş/balgam değişikliği ve steroid/immünosupresif şeması (son CNI dozu saati!).',
        'Hava yolu muayenesi: Allojenik KİT’te **sklerotik oral/perioral cGVHD** kısıtlı ağız açıklığı (`< 3 cm`) yapabilir; RA-BO hastasında **servikal instabilite ve krikoaritenoid artrit** mutlaka taranır!',
      ],
      diagnosticsAndLabs: [
        '**Güncel SFT (`FEV₁`, `FEV₁/FVC`, `TLC` — BOS vs RAS ayrımı!)** ve **bazal `SpO₂` / AKG** (`FEV₁ < %50` veya ev O₂ varsa bazal `PaCO₂` ve `HCO₃⁻` şart!).',
        '**Toraks Grafisi / Güncel İnspiratuar–Ekspiratuar YÇBT:** Mozaik hava hapsi, tek taraflı hiperlüsensi (Swyer-James), bül, bronşektazi, plevral fibrozis (RAS) ve **nakil akciğerinde bronş anastomoz/stent** varlığını gör!',
        '**Tam Kan Sayımı (KİT/MMF sitopeni!), Böbrek/KC Fonksiyonları, Elektrolitler (`K⁺`, `Mg²⁺` — CNI!), Koagülasyon (INR/aPTT)** ve **CNI (Takrolimus/Siklosporin) dip kan düzeyi**.',
        '**12 Derivasyonlu EKG (`QTc` — kronik Azitromisin/Vorikonazol!)** ve Evre 2–4 BOS/hipoksemide **TTE (Grup 3 PH, RV boyutu/TAPSE, PASP)**.',
      ],
      optimizationAndConsults: [
        '**Transplantasyon / Göğüs Hastalıkları / Hematoloji Konsültasyonu:** İmmünosupresiflerin perioperatif PO→IV planı, akut rejeksiyon/enfeksiyon dışlanması, HPA stres steroid şeması ve antimikrobiyal profilaksi netleştirilir.',
        '**Kan Bankası Direktifi (Allojenik KİT / cGVHD):** Cross-match istemine mutlaka **“IŞINLANMIŞ (IRRADIATED) + LÖKOSİTTEN ARINDIRILMIŞ”** ibaresi yazılır ve teyit edilir!',
        '**Aspirasyon Profilaksisi:** Akciğer nakli alıcılarında kronik GERD ve gecikmiş mide boşalması (vagal hasar!) çok sıktır → PPI + gerekirse prokinetik/gastrik USG ile mide içeriğini değerlendir!',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '**Rejyonal Anestezi (Spinal / Epidural / Periferik Blok) 1. Tercih!** Entübasyon, mekanik ventilasyon, Oto-PEEP ve bronş anastomozu travmasından korur (KİT’te PLT/INR ve nöraksiyel katı asepsi; ağır BOS’ta frenik paralizi yapan bloklardan kaçın!).',
        'Genel anestezi gerekiyorsa **Propofol TIVA + Remifentanil** veya **Sevofluran + Remifentanil** (Desfluran ve N₂O ✕!) + post-op ağrı kontrolü için multimodal / torasik epidural (TEA) veya paravertebral/ESP bloğu ekle!',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörizasyonu + **kantitatif TOF (NMB monitörü — CNI uzaması!)** + **kapnografi (obstrüktif köpekbalığı yüzgeci eğrisi!)** + **akım-zaman spirometri eğrisi (Oto-PEEP takibi!)**.',
        '**İnvaziv Arteriyel Kateter:** Evre 2–4 BOS, majör cerrahi, tek akciğer nakli veya bazal hiperkapni/hipoksemide erken endikasyon (seri AKG + beat-to-beat hemodinami — Oto-PEEP hipotansiyonunu anında yakalar!).',
        '**Katı Asepsi & Sıvı Kısıtlaması:** Tüm damar yolları (özellikle arter/SVK) maksimum steril bariyerle açılır; nakil akciğerinde **idrar çıkışı + nabız basıncı değişkenliği (PPV) / ultrason** ile sıvı fazlasından kaçınılır.',
      ],
      airwayManagement: [
        '**Aspirasyon Riski (Akciğer Nakli / Gastroparezi):** Vagal denervasyon nedeniyle gecikmiş mide boşalması sıktır → yüksek riskte **RSI** (Propofol/Etomidat + Roküronyum 1,2 mg/kg; K⁺ yüksekse Süksinilkolin ✕!) ve krikoid/videolaringoskopi hazırlığı.',
        '**Bronş Anastomozu Korunması (Akciğer Nakli):** Mümkünse supraglottik hava yolu (LMA — kısa, aspirasyon riski düşük seçilmiş vaka) veya **nazik entübasyonla ETT kafını anastomozun PROKSİMALİNDE (trakeada)** konumlandır! **Çift lümenli tüp (DLT) veya bronşiyal bloker gerekiyorsa ASLA kör yerleştirme — mutlaka FOB kılavuzluğunda ilerlet!**',
        '**Sıcak + Nemli Gaz & Steril Aspirasyon:** Devrede viral-bakteriyel HMEF filtresi kullan; denerve akciğerde öksürük olmadığından sekresyon varsa nazik, travmasız ve **bronş anastomozunu aşmadan** aspire et!',
      ],
      inductionAndMaintenance: [
        'Preoksijenasyon: %100 O₂ (baş yükseltilmiş / gerekirse hafif CPAP ile; indüksiyon apnesinde hızla desatüre olurlar!).',
        'İdame: **Sevofluran** veya **Propofol TIVA** + **Remifentanil** (CYP3A4 etkileşimi yok!) + **HPA stres dozu IV Hidrokortizon** (kronik steroid alıyorsa!).',
        'İmmünosupresyon: Uzun vakada veya PO alamayacak hastada transplant ekibinin belirlediği saatte **IV CNI / steroid** zamanlamasına birebir uy!',
      ],
      ventilationFluidPosition: [
        '**Oto-PEEP Önleyici Akciğer Koruyucu Ventilasyon:** `VT 6–8 mL/kg PBW`, **düşük SS `8–12 /dk`**, **uzun ekspiryum `I:E 1:3–1:4`**, `Pplato < 28–30 cmH₂O`, düşük/ılımlı harici PEEP (`0–5 cmH₂O`; end-ekspiratuar akım sıfıra dönmüyorsa SS’yi daha da düşür!), **N₂O KESİNLİKLE ✕**!',
        '**Tek Akciğer Nakli (Single Lung Transplant) Özel Uyarısı:** Nativ akciğer (örn. amfizematöz, yüksek kompliyanslı) ile allogreft (BOS/fibrotik, farklı kompliyanslı) arasında **asimetrik dolum/hiperinflasyon** oluşabilir → hava yolu basınçlarını düşük tut, ciddi asimetride bağımsız akciğer ventilasyonu (FOB destekli DLT) gerekebileceğini bil!',
        '**Permisif Hiperkapni:** Kronik hiperkapnik hastada `PaCO₂`’yi normalleştirmek için dakika ventilasyonunu zorlama (barotravma + Oto-PEEP şoku!); `pH ≥ 7,25–7,30` ve bazal `PaCO₂`’yi koru.',
        '**Sıvı Yönetimi (Akciğer Nakli):** **Sıfıra yakın net sıvı dengesi!** Gereksiz bakım kristaloidini kıs (`1–3 mL/kg/sa`), anestezi kaynaklı hipotansiyonu litrelerce sıvı yerine **Norepinefrin / Fenilefrin** ile düzelt!',
      ],
      emergenceAndExtubation: [
        '**Derinliksiz, Tam NMB Geri Döndürme:** Kantitatif TOF’ta **`TOFR ≥ 0,95`** doğrula — **Sugammadeks** birinci tercihtir (CNI uzaması + steroid miyopatisi!).',
        'Yarı oturur (`30–45°`) pozisyonda, tam uyanık ve yeterli solunum eforuyla ekstübe et; nakil hastasında anastomoz altında öksürük refleksi olmadığını unutma (ekstübasyon öncesi nazik orofaringeal/trakeal temizlik!).',
        'Evre 2–4 BOS veya sınırda gaz değişiminde **doğrudan post-ekstübasyon profilaktik NIV (BiPAP/CPAP) veya HFNC’ye** geçiş planla!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Evre 2–4 BOS, RAS, akciğer nakli sonrası majör cerrahi veya kronik hiperkapnide **HDU / YBÜ** izlemi; sürekli `SpO₂`, `EtCO₂`/seri AKG ve hemodinamik takip.',
        'Kontrollü oksijen tedavisi: Kronik hiperkapnide hedef **`SpO₂ %88–92`** (normokapnikte `%92–96`); solunum iş yükü artışı veya `PaCO₂` tırmanışında **erken NIV** başlat!',
        'Akciğer nakli alıcısında **günlük akciğer grafisi, yakın sıvı bilançosu (gerekirse düşük doz Furosemid!)** ve erken göğüs fizyoterapisi (sessiz sekresyon retansiyonunu önlemek için!).',
      ],
      analgesiaStrategy: [
        '**Opioid-Koruyucu Multimodal Analjezi:** Rejyonal kateter (**TEA, paravertebral, ESP, TAP**) + **IV/PO Parasetamol** temel direklerdir!',
        '**CNI Alan Hastalarda NSAİİ KESİNLİKLE YASAK!** Opioid gerekiyorsa kısa etkili, solunum depresyonu izlenebilir küçük titre dozlar (bazal PCA infüzyonu ✕!) kullanılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        '**İmmünosupresyonun Kesintisiz Sürdürülmesi:** PO alım başlar başlamaz **Takrolimus/Siklosporin, MMF, steroid ve FAM rejimi** zamanında verilir; PO gecikirse **IV/NG dönüşüm** ve **CNI dip düzeyi + kreatinin/K⁺/Mg²⁺** günlük izlenir.',
        '**Gizli Komplikasyonlar:** Denerve akciğerde **sessiz pnömoni/aspirasyon** (öksürük ve bazen ateş baskılanmış olabilir — steroid!), **gecikmiş allogreft pulmoner ödemi**, **akut rejeksiyon** (post-op yeni hipoksemi/`FEV₁` düşüşü → transplant ekibine derhal haber ver!) ve **pnömotoraks** açısından uyanık ol!',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'bo-vs-boop-clad',
      title: 'Klinik Ayrım Matrisi: BO / BOS vs BOOP (COP) & ISHLT 2019 CLAD Fenotipleri (BOS vs RAS)',
      badge: 'Patofizyoloji & Kılavuz',
      tone: 'indigo',
      items: [
        '**BO / BOS (Konstriktif Bronşiyolit — Bu Protokol):** Subepitelyal konsantrik bronşiyol **fibrozisi** → **SABİT OBSTRÜKTİF patern** (`FEV₁/FVC < 0,70`), ekspiratuar BT’de **mozaik hava hapsi**, bronkodilatöre **minimal/yok yanıt**, steroid yanıtı zayıf, ağır **Oto-PEEP & barotravma** riski!',
        '**BOOP / COP (Kriptojenik Organize Pnömoni — KARIŞTIRMA!):** Alveoler kanallar ve alveoller içinde gevşek granülasyon dokusu (Masson cisimcikleri) → **RESTRİKTİF patern**, BT’de konsolidasyon/buzlu cam, **kortikosteroidlere dramatik yanıt** ve çok daha iyi prognoz!',
        '**ISHLT 2019 CLAD-BOS (~%70):** Post-transplant bazale göre `FEV₁`’de ≥ %20 kalıcı düşüş + `FEV₁/FVC < 0,70` + korunmuş `TLC` (hava hapsi ön planda; 5 yılda akciğer nakli alıcılarının ~%50’sini etkiler!).',
        '**ISHLT 2019 CLAD-RAS (~%20–30 — En Kötü Prognoz!):** `FEV₁` ≥ %20 düşüşüne ek olarak **`TLC`’de ≥ %10 azalma** ve kalıcı **plevroparankimal opasiteler** (üst lob baskın fibrozis) → sert/düşük kompliyanslı akciğer, hızlı solunum yetmezliği ve yüksek perioperatif mortalite!',
      ],
      note: 'Pre-op SFT’de yalnızca FEV₁’e değil `FEV₁/FVC` ve `TLC`’ye birlikte bakmak BOS (hava hapsi/Oto-PEEP) ile RAS (sert akciğer/yüksek plato basıncı) stratejisini en baştan ayırır.',
    },
    {
      id: 'transplant-hsct-rules',
      title: 'İki Özel Transplant Popülasyonu: Akciğer Nakli Alıcısı vs Allojenik KİT (cGVHD) Alıcısı',
      badge: 'Transplant & Hematoloji',
      tone: 'amber',
      items: [
        '**Akciğer Nakli (CLAD-BOS) 5 Altın Kuralı:** (1) **Denerve allogreft** — anastomoz altında öksürük yok, sessiz aspirasyon ve gecikmiş mide boşalması (vagal hasar!) sık; (2) **Kesik lenfatik drenaj** — katı sıvı kısıtlaması (hızlı allogreft ödemi!); (3) **Kırılgan bronş anastomozu** — ETT kafı proksimalde, DLT/blokerde **mutlaka FOB**; (4) **Tek akciğer nakli** — iki akciğer arası ciddi kompliyans uyumsuzluğu; (5) **CNI (Takrolimus/Siklosporin) asla kesilmez + NSAİİ kesinlikle yasak!**',
        '**Allojenik KİT / Akciğer cGVHD 5 Altın Kuralı:** (1) **IŞINLANMIŞ + lökositten arındırılmış kan ürünleri ZORUNLU** (TA-GVHD önleme!); (2) **FAM rejimi** (Flutikazon + Azitromisin [`QTc`!] + Montelukast) + **Ruxolitinib / Belumosudil** (Ruxolitinib’i ani kesme!); (3) **Oral/özofageal sklerotik cGVHD** → kısıtlı ağız açıklığı/zor hava yolu ve reflü; (4) **Sitopeniler (PLT/lökosit)** → nöraksiyel blok öncesi kanama ve katı asepsi kontrolü; (5) **Azol antifungaller (Vorikonazol/Posakonazol)** → güçlü CYP3A4 inhibisyonu (Midazolam/Fentanil birikir → Remifentanil seç!).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Ağır Oto-PEEP (Dinamik Hiperinflasyon) Şoku · Pnömotoraks · Akut Allogreft Ödemi',
    subtitle:
      'Sabit küçük hava yolu obstrüksiyonunda ventilatör kaynaklı hemodinamik kollaps, barotravma veya denerve akciğerde ani pulmoner ödem yönetimi',
    triggers: [
      'Yüksek solunum hızı (`SS > 14–16`) veya kısa ekspiryum süresi (`I:E 1:1–1:2`)',
      'Azot protoksit (`N₂O`) veya yüksek plato basıncı → bül/hava hapsi rüptürü (Swyer-James / BOS!)',
      'Akciğer nakli alıcısında aşırı pozitif sıvı dengesi veya sessiz aspirasyon',
      'Kırılgan bronş anastomozunda ETT/DLT travması veya sekresyon tıkacı',
    ],
    recognition: [
      'Ani **hipotansiyon / nabızsız elektriksel aktivite (PEA)** + yükselen **`Ppeak` ve `Pplato`** + kapnografide eğimli/yükselen plato + ekspiratuar akım sıfıra dönemiyor → **Oto-PEEP (Dinamik Hiperinflasyon) Şoku!**',
      'Tek taraflı solunum sesi kaybı + ani hipoksemi + şok + `Ppeak` tırmanışı → **Tansiyon Pnömotoraks!**',
      'Akciğer nakli alıcısında pozitif sıvı sonrası pembe/köpüklü sekresyon + hızla düşen kompliyans ve `PaO₂/FiO₂` → **Akut Allogreft Pulmoner Ödemi!**',
    ],
    immediateSteps: [
      '1. **DEVRE AYIRMA MANEVRASI (APNE TESTİ — 20–30 sn):** Ani hipotansiyon + yüksek havayolu basıncında hastayı **ventilatörden derhal ayır**, göğüs duvarına nazik baskı ile hapsedilmiş havanın pasif boşalmasına izin ver! Kan basıncı saniyeler içinde yükseliyorsa tanı **Oto-PEEP Şoku**dur!',
      '2. **%100 O₂ & VENTİLATÖRÜ YENİDEN AYARLA:** `N₂O` varsa anında kes! **`VT 5–6 mL/kg PBW`**, **`SS 6–10 /dk`**, **`I:E 1:3–1:4`**, harici `PEEP 0–5 cmH₂O` ayarla; permisif hiperkapniyi kabul et!',
      '3. **TANSİYON PNÖMOTORAKSI DIŞLA:** Devre ayırmayla düzelmiyorsa ve tek taraflı ses kaybı/trakeal deviasyon/USG’de *lung sliding* kaybı varsa **derhal iğne/parmak dekompresyonu + tüp torakostomi** uygula!',
      '4. **BRONKOSPAZM / SEKRESYON TIKAÇI:** Devre/ETT tıkanıklığını ve tüp derinliğini kontrol et (nakilde **FOB** ile anastomozu ve mukus tıkacını gör!); eşlik eden bronkospazm için **Sevofluran derinleştir + inhale Salbutamol (8–10 puff) + IV Magnezyum sülfat 2 g** ekle.',
      '5. **AKUT ALLOGREFT ÖDEMİ (AKCİĞER NAKLİ):** Sıvıyı derhal durdur, **IV Furosemid (20–40 mg)**, kontrollü PEEP (Oto-PEEP’i artırmadan!) + **Norepinefrin** ile perfüzyon basıncını koru ve transplant ekibi/YBÜ’yü acil bilgilendir!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=ppeak-elevation',
    portalEmergencyLabel: 'Acil Protokol: Ppeak Yükselmesi & Tansiyon Pnömotoraks',
  },
  quickChecklist: [
    'Etiyoloji ve fenotip belirlendi mi? (**Akciğer nakli BOS vs RAS**, **Allojenik KİT cGVHD**, **Swyer-James / RA**)',
    'Güncel SFT (`FEV₁`, `FEV₁/FVC`, `TLC` trendi), bazal `SpO₂`/AKG ve toraks BT (hava hapsi/bül/anastomoz) incelendi mi?',
    'Ameliyat sabahı **Takrolimus/Siklosporin (CNI)** verildi mi (veya IV planlandı mı) ve **HPA stres dozu Hidrokortizon** hazır mı?',
    'Allojenik KİT/cGVHD hastasında kan bankasına **IŞINLANMIŞ (Irradiated) + lökositten arındırılmış** kan direktifi verildi mi?',
    '**N₂O** ve (CNI alıyorsa) **NSAİİ** yasağı ekibe duyuruldu mu? (Kronik Azitromisin/Vorikonazolde `QTc` + CYP3A4 kontrolü!)',
    'Rejyonal anestezi önceliği değerlendirildi mi? (Genel anestezi gerekiyorsa: `VT 6–8`, `SS 8–12`, `I:E 1:3–1:4`, katı sıvı kısıtlaması, FOB hazır!)',
    '**Kantitatif TOF + Sugammadeks (`TOFR ≥ 0,95`)** ve post-ekstübasyon **profilaktik NIV / YBÜ** yatağı ayarlandı mı?',
  ],
  contextualLinks: [
    {
      label: 'KOAH — Oto-PEEP & Bül Yönetimi',
      href: '#arac=comorbidities&sub=copd',
      badge: 'Komorbidite',
    },
    {
      label: 'Bronşektazi & Sekresyon Yönetimi',
      href: '#arac=comorbidities&sub=bronchiectasis',
      badge: 'Komorbidite',
    },
    {
      label: 'Akciğer Nakli Sonrası Hasta — Nakil Dışı Cerrahi (SLT/BLT/HLT, Anastomoz & İmmünosupresyon)',
      href: '#arac=comorbidities&sub=post-lung-transplant',
      badge: 'Solunum · Nakil',
    },
    {
      label: 'Pulmoner Hipertansiyon (Grup 1–5)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'Acil: Ppeak Yükselmesi & Oto-PEEP',
      href: '#arac=emergencies&sub=ppeak-elevation',
      badge: 'Acil',
    },
    {
      label: 'Acil: Tansiyon Pnömotoraks',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil',
    },
    {
      label: 'Non-İnvaziv Ventilasyon (NIV)',
      href: '#arac=mechanical-ventilation&sub=niv',
      badge: 'Ventilasyon',
    },
    {
      label: 'Oksijen Tedavisi (Kontrollü SpO₂)',
      href: '#arac=mechanical-ventilation&sub=oxygen-therapy',
      badge: 'Ventilasyon',
    },
    {
      label: 'Sugammadeks (CNI NMB Uzaması!)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Propofol (TIVA)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Norepinefrin (Sıvı Kısıtlamasında MAP)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Verleden GM, Glanville AR, Lease ED, et al. Chronic lung allograft dysfunction: Definition, diagnostic criteria, and approaches to treatment — A consensus report from the Pulmonary Council of the ISHLT. J Heart Lung Transplant. 2019;38(5):493-503.',
      type: 'guideline',
      note: 'ISHLT 2019 CLAD / BOS tanı, Evre 1–4 sınıflaması, BOS vs RAS ayrımı ve tedavi konsensüsü.',
    },
    {
      citation:
        'Glanville AR, Verleden GM, Todd JL, et al. Chronic lung allograft dysfunction: Definition and update of restrictive allograft syndrome — A consensus report from the Pulmonary Council of the ISHLT. J Heart Lung Transplant. 2019;38(5):483-492.',
      type: 'guideline',
      note: 'CLAD içinde kötü prognozlu Restriktif Allogreft Sendromu (RAS) tanı kriterleri ve fizyolojisi.',
    },
    {
      citation:
        'Jagasia MH, Greinix HT, Arora M, et al. National Institutes of Health Consensus Development Project on Criteria for Clinical Trials in Chronic Graft-versus-Host Disease: I. The 2014 Diagnosis and Staging Working Group Report. Biol Blood Marrow Transplant. 2015;21(3):389-401.e1.',
      type: 'guideline',
      note: 'Allojenik KİT sonrası akciğer kronik GVHD (BOS) NIH tanı ve şiddet skorlama kriterleri.',
    },
    {
      citation:
        'Williams KM, Cheng GS, Pusic I, et al. Fluticasone, Azithromycin, and Montelukast Treatment for New-Onset Bronchiolitis Obliterans Syndrome after Hematopoietic Cell Transplantation. Biol Blood Marrow Transplant. 2016;22(4):710-716.',
      type: 'trial',
      note: 'Allojenik KİT sonrası yeni başlangıçlı BOS’ta FAM (Flutikazon + Azitromisin + Montelukast) rejimi çalışması.',
    },
    {
      citation:
        'Orphanet. Bronchiolitis obliterans (ORPHA:1303; alt kodlar: ORPHA:658602 Transplant-related BOS, ORPHA:658612 Non-transplant-related BO).',
      type: 'orphan',
      note: 'Nadir hastalık sınıflaması (not: bu antite için yayınlanmış müstakil bir OrphanAnesthesia kılavuzu henüz bulunmamaktadır).',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th ed. Philadelphia: Elsevier; 2022. Chapter: Respiratory Disease & Anesthesia for Patients After Solid Organ Transplantation.',
      type: 'textbook',
      note: 'Bronşiyolitis obliterans, denerve akciğer allogrefti, sıvı kısıtlaması ve immünosupresif ilaç etkileşimleri.',
    },
    {
      citation:
        'Gropper MA, Cohen NH, Eriksson LI, Fleisher LA, Leslie K, Wiener-Kronish JP. Miller’s Anesthesia, 9th ed. Philadelphia: Elsevier; 2020. Anesthesia for Thoracic Surgery & Organ Transplantation.',
      type: 'textbook',
      note: 'Bronş anastomozu korunması, Oto-PEEP mekaniği ve tek/çift akciğer nakli sonrası perioperatif anestezi yönetimi.',
    },
  ],
};
