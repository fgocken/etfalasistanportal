import { ComorbidityDefinition } from '../../types/comorbidities';

export const tricuspidAtresia: ComorbidityDefinition = {
  id: 'tricuspid-atresia',
  name: 'Triküspit Atrezisi (Tek Ventrikül · Glenn / Fontan Dolaşımı)',
  englishName: 'Tricuspid Atresia (ORPHA:1209) — Perioperative Single-Ventricle, Glenn & Fontan Circulation Management',
  shortCode: 'Triküspit Atrezisi',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  isOrphan: true,
  orphaCode: 'ORPHA:1209',
  aliases: [
    'Triküspit Atrezisi',
    'Tricuspid Atresia',
    'ORPHA:1209',
    'Fontan',
    'Fontan Dolaşımı',
    'Glenn',
    'Çift Yönlü Glenn',
    'TCPC',
    'Tek Ventrikül',
    'Univentriküler Kalp',
    'FALD',
    'Protein Kaybettiren Enteropati',
    'PLE',
    'ACHD',
    'Öksüz Hastalık',
  ],
  tags: [
    { label: 'ORPHA:1209 · Öksüz Hastalık', tone: 'indigo' },
    { label: 'Fontan: Pasif Akım (Ön Yük + Düşük PVR!)', tone: 'rose' },
    { label: 'Spontan Solunum Dost · Yüksek PEEP YASAK', tone: 'amber' },
    { label: 'FALD (Siroz) · PLE · Tromboz / Hava Filtresi', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'Nadir Hastalık & ACHD/Fontan Kılavuzları · ORPHA:1209 · ESC ACHD 2020 · AHA Fontan 2019 · Stoelting’s 8. Baskı',
  summary:
    'Triküspit atrezisi (prevalans 1–9/100.000; tek ventriküllü kalplerin ~%30’u), triküspit kapağın yokluğu ve ağır sağ ventrikül hipoplazisi ile seyreden siyanotik bir konjenital anomalidir. Sağ kalan çocuk ve erişkinlerin büyük çoğunluğu 3 aşamalı cerrahi palyasyonun (BT şantı/PA bandı → Çift Yönlü Glenn → Total Kavopulmoner Bağlantı / Fontan) bir basamağındadır. Erişkin Fontan dolaşımında sağ ventrikül pompası YOKTUR: kan akciğerlerden yalnızca pasif venöz basınç farkıyla (CVP − LA basıncı) akar. Anestezi yönetiminin temel kuralları; yüksek–normal ön yük (pre-op hidrasyon!), en düşük PVR ve havayolu basıncı (spontan solunum / düşük PEEP!), sinüs ritminin korunması, katı sıfır hava kabarcığı (fenestrasyon!) ve Fontan sirozu/antikoagülasyon kontrolüdür.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) FONTAN DOLAŞIMINDA HİPOVOLEMİYE, UZUN AÇLIĞA, TEK-DOZ YÜKSEK SPİNALE VE VENODİLATÖRLERE ASLA İZİN VERME — pasif pulmoner akımın tek motoru santral venöz basınçtır (CVP 12–16 mmHg); ön yük düştüğü anda akciğerlere kan akışı durur ve kardiyak arrest gelişir! 2) YÜKSEK PEEP, YÜKSEK HAVAYOLU BASINCI, YÜKSEK PNÖMOPERİTONYUM (> 10 mmHg), N₂O VE HİPOKSİ/HİPERKAPNİDEN KESİN KAÇIN — pasif pulmoner akımı anında bloke eder! 3) FENESTRASYON / KOLLATERAL VEYA GLENN-BT EVRESİNDE TÜM IV HATLARDA 0,2 µm HAVA FİLTRESİ (PARADOKSAL EMBOLİ)! 4) FONTAN’DA PAC (SWAN-GANZ) TAKMA VE GEREKSİZ UZUN SVK’DAN KAÇIN (FONTAN KONDÜİT TROMBOZU RİSKİ)!',
  },
  cockpitHighlights: [
    {
      label: 'Fontan Motoru: Pasif Akım',
      value: 'Ön Yük Yüksek–Normal · PVR Düşük',
      detail: 'Sağ ventrikül pompası yoktur! Pre-op IV hidrasyon şart; CVP doğrudan Pulmoner Arter basıncıdır (normal 12–15)',
      tone: 'rose',
    },
    {
      label: 'Ventilasyon Altın Kuralı',
      value: 'Spontan Solunum · PEEP 0–5 cmH₂O',
      detail: 'Negatif göğüs basıncı kanı akciğere çeker; yüksek PEEP ve pnömoperitonyum (> 10 mmHg) debiyi hızla çökertir',
      tone: 'amber',
    },
    {
      label: 'Ritim & Fenestrasyon',
      value: 'Sinüs Koru · SIFIR Hava · Bazal SpO₂',
      detail: 'Atriyal aritmi (IART/AF) LA basıncını artırıp Fontan’ı kilitler; fenestrasyon varsa bazal SpO₂ %88–94’tür',
      tone: 'sky',
    },
    {
      label: 'Multisistemik Fontan Tarama',
      value: 'FALD (Siroz) · PLE · Tromboz / Antikoagülan',
      detail: 'Kronik yüksek venöz basınç karaciğer sirozu/INR uzaması, hipoalbüminemi (PLE) ve yüksek tromboemboli yapar!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Triküspit Atrezisi & Fonksiyonel Tek Sol Ventrikül: Sağ atriyumdan sağ ventriküle geçiş yoktur; tüm venöz kan zorunlu bir ASD/PFO üzerinden sol atriyuma ve tek fonksiyonel sol ventriküle karışır (%70–80 normal büyük arter + pulmoner stenoz; %20–30 büyük arter transpozisyonu + subaortik darlık/koarktasyon riski). EKG’de yenidoğanda dahi patognomonik SOL aks sapması ve LVH görülür.',
    '3 Aşamalı Cerrahi Palyasyon Evreleri: (1) Yenidoğan: Duktus/BT şantı (düşük pulmoner akımda) veya PA bandı (aşırı akımda); (2) 4–6 Ay: Çift Yönlü Glenn (SVC → PA anastomozu; üst vücut kanı pasif akciğere gider, bazal SpO₂ %75–85); (3) 2–4 Yaş ve Erişkin: Fontan / TCPC (hem SVC hem IVC → PA; sağ ventrikül baypas edilir!).',
    'Fontan Pasif Hemodinamisi (`Transpulmoner Gradyent = CVP − LA Basıncı`): Sağ ventrikül pompası olmadığı için tek sol ventrikülün doluşu (dolayısıyla kardiyak debi!) tamamen venöz dönüşün pasif olarak akciğerlerden geçebilmesine bağlıdır. Hipovolemi (CVP ↓), yüksek PEEP / pnömoperitonyum (intrathorasik/IVC basısı), artmış PVR (hipoksi, hiperkapni, asidoz, N₂O) veya sinüs ritminin kaybı (LA basıncı ↑) bu pasif gradyenti saniyeler içinde sıfırlar!',
    'Erişkin Fontan’ın Geç Multisistemik Sekelleri (AHA Fontan 2019 · ESC ACHD 2020): Kronik yüksek sistemik venöz basınç (12–16 mmHg) ve düşük debi zamanla Fontan İlişkili Karaciğer Hastalığına (FALD — fibrozis, siroz, portal HT, HCC, trombositopeni, INR uzaması), Protein Kaybettiren Enteropatiye (PLE — şiddetli hipoalbüminemi, asit, hipokalsemi, tromboz), plastik bronşite ve yüksek tromboemboli/atriyal aritmi (IART) yüküne yol açar.',
  ],
  severityClassification: {
    title: 'Triküspit Atrezisinde Cerrahi Evreye Göre Anestezi Fizyolojisi (ESC ACHD 2020 · AHA Fontan 2019)',
    rows: [
      {
        stage: 'Evre 1 — Palyasyon Öncesi / BT Şantı / PA Bandı (Paralel Dolaşım)',
        criteria: 'Tek ventrikül hem sistemik hem pulmoner akımı besler · Hedef SpO₂ %75–85 · BT şantında Aspirin zorunlu',
        anestheticImplication:
          'Qp/Qs dengesi çok kırılgandır! Gereksiz %100 O₂ + hiperventilasyon PVR’yi aşırı düşürüp sistemik/koroner çalma (asidoz!) yapar; hipotansiyon/dehidratasyon ise şantı tromboze eder. Klasik BT kolundan arter/tansiyon ALMA!',
      },
      {
        stage: 'Evre 2 — Çift Yönlü Glenn Şantı (SVC → PA · IVC → Sağ Atriyum)',
        criteria: 'Üst vücut kanı pasif olarak akciğerlere akar · Bazal SpO₂ %75–85 · Serebral kan akımı = Pulmoner kan akımı!',
        anestheticImplication:
          'Düşük PEEP ve spontan solunum şarttır! ÖNEMLİ GLENN FARKI: Hafif hiperkapni (PaCO₂ 40–45 mmHg) serebral vazodilatasyonla SVC/pulmoner akımı artırır; aşırı hipokapni (hiperventilasyon!) beyin akımını kısıp SpO₂’yi paradoksal olarak DÜŞÜREBİLİR!',
      },
      {
        stage: 'Evre 3 — Fontan / TCPC Dolaşımı (Erişkinlerin Büyük Çoğunluğu)',
        criteria: 'SVC + IVC doğrudan PA’ya bağlı (Sağ ventrikül pompası YOK!) · Bazal CVP 12–15 mmHg · Fenestrasyon yoksa SpO₂ ≥ %95, varsa %88–94',
        anestheticImplication:
          'Ön yük bağımlılığı ve PVR/PEEP duyarlılığı maksimumdur! Pre-op IV hidrasyon, düşük PEEP (0–5), kısa inspiryum, sinüs ritmi koruması, sıfır hava filtresi, FALD/PLE/antikoagülan taraması ve erken ekstübasyon altın standarttır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Fontan’da Ön Yük = Akciğer Perfüzyon Motorudur: Pre-Op IV Hidrasyon Ver, Hipovolemiye ASLA İzin Verme!',
      content:
        'Uzun açlık sonrası indüksiyon Fontan hastasında ani kardiyak arreste kadar giden düşük debi yaratabilir! Ameliyat öncesi berrak sıvı kısıtlamasını en aza indir ve indüksiyon öncesi mutlaka IV izotonik hidrasyon başlat; kanama ve üçüncü boşluk kayıplarını gecikmeden yerine koy.',
    },
    {
      number: 2,
      title: 'Spontan Solunum Dosttur · Pozitif Basınçlı Ventilasyonda En Düşük PEEP (0–5) & Kısa İnspiryum!',
      content:
        'Negatif intrathorasik basınç pasif venöz kanı akciğerlere çeker. Pozitif basınçlı ventilasyon (IPPV) gerekiyorsa yüksek ortalama havayolu basıncından kaçın: düşük PEEP (0–5 cmH₂O), kısa inspiryum / uzun ekspiryum (I:E 1:2–1:3), düşük plato basıncı, normokapni (Fontan’da hiperkapni PVR ↑!) ve ameliyat bitiminde ERKEN EKSTÜBASYON hedefle!',
    },
    {
      number: 3,
      title: 'Sinüs Ritmini Koru & Atriyal Taşiaritmiyi (IART / AF) Dakikalar İçinde Tedavi Et!',
      content:
        'Fontan hastasında sinüs ritmi kaybolduğunda (özellikle atriyal flutter / IART) sol atriyum basıncı hızla yükselir, pasif transpulmoner gradyent (CVP − LA) çöker ve ağır şok gelişir! Göğüste defibrilatör pedleri hazır bulundurulmalı; yeni unstabil atriyal aritmi derhal senkronize DC kardiyoversiyonla döndürülmelidir.',
    },
    {
      number: 4,
      title: 'Laparoskopide Pnömoperitonyumu ≤ 8–10 mmHg Tut (Tercihen Açık Cerrahi!) & Sıfır Hava Kabarcığı Uygula',
      content:
        'Karın içi basıncın > 10–12 mmHg çıkması IVC’yi sıkıştırıp Fontan’ın alt vücut pasif venöz dönüşünü anında keser ve CO₂ emilimi PVR’yi fırlatır → yüksek riskli Fontan’da açık cerrahi tercih edilir, laparoskopi şartsa en düşük basınç + sık ABG gerekir. Fenestrasyon veya venovenöz kollateraller nedeniyle TÜM IV hatlara 0,2 µm hava filtresi takılır ve N₂O kullanılmaz!',
    },
    {
      number: 5,
      title: 'FALD (Fontan Sirozu), PLE (Hipoalbüminemi), Antikoagülan & SVK/PAC Kurallarını Kontrol Et',
      content:
        'Pre-op mutlaka KCFT, albümin, trombosit, INR ve kullandığı antikoagülan/antiagregan (Varfarin/DOAC/Aspirin — ASRA 2025!) doğrulanır. Fontan’da CVP = PA basıncıdır; PAC (Swan-Ganz) gereksiz/kontrendikedir ve rutin uzun süreli SVK Fontan kondüit trombozu yapabileceğinden yalnızca gerçek endikasyonda ve en kısa süreyle kullanılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ön Yük (CVP = PA Basıncı — Fontan’da Mutlak 1. Öncelik!)',
      direction: 'up',
      target: 'Yüksek–Normal (CVP 12–16 mmHg · Pre-op hidrasyon · Hipovolemi KESİN YASAK!)',
      rationale:
        'Sağ ventrikül pompası olmadığından pasif pulmoner akım tamamen yüksek–normal venöz doluş basıncına bağımlıdır.',
    },
    {
      parameter: 'Pulmoner Vasküler Direnç (PVR) & Havayolu Basıncı',
      direction: 'down',
      target: 'Mümkün Olduğunca Düşük (PEEP 0–5 · Kısa I:E · SpO₂ bazalde · N₂O yok · Fontan’da normokapni)',
      rationale:
        'PVR’deki veya ortalama intrathorasik basınçtaki en küçük artış pasif transpulmoner kan akımını doğrudan bloke eder.',
    },
    {
      parameter: 'Kardiyak Ritim & Hız',
      direction: 'stable',
      target: 'Sinüs Ritmi Mutlak Koru · 60 – 90 atım/dk (IART/AF ve sinüs düğümü bradikardisine dikkat!)',
      rationale:
        'AV senkroninin kaybı sol atriyum basıncını yükseltip pasif Fontan gradyentini (CVP − LA) ve kardiyak debiyi çökertir.',
    },
    {
      parameter: 'Sistemik Ard Yük (SVR) & Tek Ventrikül Fonksiyonu',
      direction: 'stable',
      target: 'Normal – Hafif Düşük SVR · Korunmuş Kontraktilite (Negatif inotroplardan kaçın)',
      rationale:
        'Tek sol ventrikülün ileri atımını ve diyastolik gevşemesini (düşük LVEDP / LA basıncı!) korumak pasif akciğer akışını kolaylaştırır.',
    },
    {
      parameter: 'Oksijenasyon Hedefi (Evreye Göre!)',
      direction: 'stable',
      target: 'BT Şantı / Glenn: Bazal SpO₂ %75–85 · Fenestre Fontan: %88–94 · Fenestresiz Fontan: ≥ %95',
      rationale:
        'Fenestre Fontan’da bazaldan düşüş PVR artışını (fenestrasyondan artan R → L şantı!) saniyeler içinde haber verir.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Antikoagülan / Antiagreganlar (Fontan Tromboz Profilaksisi: Varfarin, DOAC veya Aspirin · BT Şantında Aspirin)',
        action: 'individualize',
        actionLabel: 'TROMBOZ RİSKİ YÜKSEK — KARDİYOLOJİ + ASRA 2025 PLANI',
        timing: 'BT şantında Aspirin KESİLMEZ! Fontan’da yüksek tromboemboli riski (özellikle eski atriyopulmoner Fontan, AF, PLE, önceki trombüs) nedeniyle kesme/köprüleme ve erken post-op yeniden başlama ACHD ile yazılı planlanır',
        rationale: 'Pasif düşük hızlı Fontan kondüit akımı ve PLE/FALD protein C/S dengesizliği yüksek trombüs riski oluşturur.',
      },
      {
        drugClass: 'Pulmoner Vazodilatörler (Sildenafil / Bosentan — Seçilmiş Fontan Hastalarında PVR Düşürmek İçin)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI MUTLAKA DEVAM',
        timing: 'Sabah az su ile ver (kesme!)',
        rationale: 'Fontan’da PVR artışını önleyerek pasif pulmoner akımı ve egzersiz/perioperatif debiyi destekler.',
      },
      {
        drugClass: 'Antiaritmikler & ACEi / Diüretikler',
        action: 'individualize',
        actionLabel: 'ANTİARİTMİK DEVAM · DİÜRETİKTE HİPOVOLEMİDEN KAÇIN!',
        timing: 'Antiaritmikler devam; sabah agresif diüretik (hipovolemi = Fontan çöküşü!) ve ACEi indüksiyon hipotansiyonu bireyselleştirilir',
        rationale: 'Fontan ön yük kaybını ve ani venodilatasyonu hiç tolere edemez.',
      },
    ],
    avoid: [
      {
        agent: 'Tek-Doz Yüksek Spinal Anestezi & Venodilatörler (Nitrogliserin, Nitroprussid)',
        detail:
          'Ani sempatoliz ve venöz göllenme santral venöz basıncı (CVP) düşürerek pasif pulmoner akımı durdurur ve ani kardiyak arreste yol açar!',
        alternative: 'Periferik sinir bloğu (1. seçenek — spontan solunum!), genel anestezi (Etomidat/opioid + düşük PEEP!) veya seçilmiş olguda (koagülasyon normalse!) invaziv arteriyel hat + sıvı eşliğinde çok yavaş titre düşük doz epidural.',
      },
      {
        agent: 'Azot Protoksit (N₂O) & Yüksek PEEP / Yüksek Havayolu Basıncı / Uzun İnspiryum',
        detail:
          'İntrathorasik basıncı ve PVR’yi yükselterek pasif Fontan pulmoner akımını mekanik olarak bloke eder; N₂O ayrıca fenestrasyondan geçen mikro hava kabarcıklarını genişletir.',
        alternative: 'O₂ / Medikal Hava karışımı, düşük PEEP (0–5 cmH₂O), kısa I:E (1:2–1:3) ve mümkünse erken ekstübasyon / spontan solunum.',
      },
      {
        agent: 'Hızlı Propofol Bolusu & Yüksek MAC Volatil Ajanlar',
        detail: 'Hem venodilatasyon (ön yük kaybı!) hem tek ventrikül miyokard depresyonu (LA basıncı ↑ → transpulmoner gradyent ↓!) yapar.',
        alternative: 'Etomidat (veya SVR/ön yük koruyan dikkatli Ketamin + opioid) + Roküronyum/Sugammadeks ve düşük-orta MAC Sevofluran veya dengeli TIVA.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz Saf Fenilefrin / Yüksek Doz Noradrenalin',
        detail: 'Sistemik vazokonstriksiyon yanında pulmoner damarlarda α₁-etkiyle PVR’yi yükseltip pasif Fontan akımını azaltabilir → önce mutlaka ÖN YÜK (IV sıvı!) ve PEEP/ventilasyon düzeltilir; vazopressör şartsa PVR’yi artırmayan VAZOPRESSİN veya düşük doz NORADRENALİN, tek ventrikül/PVR desteğinde MİLRİNON (inodilatör!) düşünülür.',
      },
      {
        agent: 'Hepatik Klirensli İlaçlar & Parasetamol (FALD / Fontan Sirozu Varlığında!)',
        detail: 'İleri FALD/siroz ve PLE hipoalbüminemisinde serbest ilaç fraksiyonu artar ve hepatik metabolizma yavaşlar → Remifentanil, Sisatrakuryum ve titre dozlar güvenlidir; parasetamol dozu ≤ 2 g/gün ile sınırlandırılır.',
      },
    ],
    preferred: [
      {
        agent: 'Periferik Sinir Blokları & Lokal Anestezi (Spontan Solunumu Korur!)',
        detail: 'Fontan hastasında negatif intrathorasik basıncı koruduğu ve sempatoliz yapmadığı için en fizyolojik anestezi yöntemidir.',
      },
      {
        agent: 'Genel Anestezi İndüksiyonu: Etomidat + Opioid (Fentanil / Remifentanil) + Roküronyum + Sugammadeks',
        detail: 'Venöz tonusu, tek ventrikül kontraktilitesini ve kalp hızını en stabil koruyan kombinasyondur.',
      },
      {
        agent: 'Fontan Düşük Debi Desteği: Kontrollü IV Sıvı (1. adım!) · VAZOPRESSİN (PVR dostu!) · MİLRİNON (PVR ↓ + LVEDP ↓ + inotropi!) · İnhale iNO',
        detail: 'Milrinon ve inhale iNO pasif transpulmoner gradyenti (PVR ↓ ve LA basıncı ↓) en etkin biçimde açan farmakolojik araçlardır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: '“Failing Fontan” Bulguları (Aktif Protein Kaybettiren Enteropati / Şiddetli Asit, Plastik Bronşit, Kontrolsüz IART/AF, İleri Tek Ventrikül Yetmezliği veya Dekompanse Siroz) — Elektif Cerrahi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELE · ACHD / FONTAN MERKEZİNDE OPTİMİZASYON',
      detail:
        'ESC ACHD 2020 & AHA Fontan 2019: Failing Fontan hastalarında perioperatif mortalite çok yüksektir; orta-yüksek riskli tüm cerrahiler ACHD/Fontan deneyimli tersiyer merkezlerde ve YBÜ desteğiyle yapılmalıdır.',
    },
    {
      condition: 'İyi Fonksiyon Gösteren Stabil Fontan (NYHA I–II, Sinüs Ritmi, Normal Tek LV, Düşük CVP, Aktif PLE Yok)',
      decision: 'proceed',
      decisionLabel: 'FONTAN PROTOKOLÜYLE İLERLENEBİLİR (ACHD KOORDİNASYONU)',
      detail:
        'Pre-op IV hidrasyon, düşük PEEP/erken ekstübasyon, sıfır hava filtresi ve antikoagülan/FALD kontrolüyle non-kardiyak cerrahi güvenle yapılabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Cerrahi evre mutlaka netleştirilir: BT şantı (hangi kol?), Çift Yönlü Glenn, yoksa Fontan (Lateral tünel / Ekstrakardiyak kondüit / eski Atriyopulmoner Fontan? Fenestrasyon açık mı?) ve mevcut pacemaker (epikardiyal!) varlığı.',
        'Failing Fontan taraması: Efor kapasitesi, kronik ishal/periferik ödem/asit (PLE!), kauçuksu balgam çıkarma (plastik bronşit!), çarpıntı/senkop (IART/sinüs düğümü disfonksiyonu!), hemoptizi ve geçirilmiş çoklu çocukluk entübasyonları (subglottik stenoz öyküsü!).',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE) / CMR: Tek sol ventrikül sistolik/diyastolik fonksiyonu, sistemik AV kapak (mitral) yetmezliği, Fontan kondüit/Glenn açıklığı ve trombüs taraması, fenestrasyon şantı ve (TGA eşlik ediyorsa) subaortik/aortik ark darlığı.',
        '12-Derivasyonlu EKG: Klasik sol aks sapması, sinüs düğümü disfonksiyonu/kavşak ritmi, IART/AF ve pacemaker ayarları.',
        'Fontan Multisistemik Laboratuvarı: **KCFT, GGT, bilirubin, albümin** (PLE ve FALD!), **PT/INR, trombosit** (portal HT/hipersplenizm!), kreatinin/eGFR, hemogram/Hct, iyonize Ca²⁺ (PLE’de hipokalsemi!) ve bazal oda havası SpO₂.',
      ],
      optimizationAndConsults: [
        'ACHD/Fontan Kardiyoloji konsültasyonu, antikoagülasyon planı (ASRA 2025!), uzun açlığı önleyen **pre-op IV izotonik hidrasyon** (0,2 µm hava filtresiyle!) ve majör cerrahide post-op YBÜ/HDU planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun ekstremite/yüzeyel cerrahilerde **Periferik Sinir Bloğu** (spontan solunum!) 1. tercihtir.',
        'Genel Anestezi: Etomidat + opioid + Roküronyum/Sugammadeks, N₂O’suz düşük-orta MAC Sevofluran/TIVA; tek-doz yüksek spinalden kesinlikle kaçınılır.',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG + **Göğüste Hazır Defibrilatör / Eksternal Pacing Pedleri** (IART/AF ve sinüs düğümü bradikardisi için!) + SpO₂ + Orta–yüksek riskli cerrahide **Pre-indüksiyon İnvaziv Arteriyel Kateter** (klasik BT şantı varsa karşı kol!).',
        'TÜM IV HATLARDA 0,2 µm HAVA FİLTRESİ (fenestrasyon/kollateral/Glenn paradoksal emboli koruması!).',
        'SVK / TEE vs PAC: Fontan’da **PAC (Swan-Ganz) KESİNLİKLE TAKILMAZ**; rutin uzun süreli SVK kondüit trombozu riski taşır (yalnızca majör vakada kısa süreli, CVP = PA basıncını izlemek ve inotrop vermek için!). Gerçek zamanlı tek LV doluşu ve Fontan akımı için **TEE** en güvenli monitördür.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi IV hidrasyon tamamlanır; Vazopressin/Noradrenalin, Milrinon ve (gerekiyorsa) inhale iNO erişilebilir olmalıdır.',
        'Cerrahi boyunca sinüs ritmi, yüksek–normal ön yük, düşük PVR, bazal SpO₂ ve normotermi sürdürülür.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon (Fontan’da Hayati!): Düşük tidal volüm (6–8 mL/kg), **düşük PEEP (0–5 cmH₂O)**, kısa inspiryum / uzun ekspiryum (I:E 1:2–1:3 — düşük ortalama havayolu basıncı!). Fontan’da normokapni; **Evre 2 Glenn’de** ise hafif hiperkapni (PaCO₂ 40–45 mmHg) serebral/SVC pulmoner akımını destekler!',
        'Laparoskopi & Pozisyon: Mümkünse açık cerrahi tercih edilir; laparoskopi şartsa CO₂ insuflasyonu **≤ 8–10 mmHg** sınırında tutulur ve aşırı ters Trendelenburg’dan (IVC venöz dönüş kaybı!) kesinlikle kaçınılır.',
        'Sıvı Yönetimi: Kanama ve sıvı kayıpları erken dönemde kristalloid/albümin (PLE’de hipoalbüminemi!) veya kanla yerine konur.',
      ],
      emergenceAndExtubation: [
        'Pozitif basınçlı ventilasyonun zararlı etkisinden en erken kurtulmak için hemodinami ve normotermi stabilse **ERKEN EKSTÜBASYON** (tam NMB geri dönüşü — Sugammadeks, TOF ≥ 0,90!) hedeflenir; ancak ekstübasyon sonrası hipoventilasyon/hiperkapni kesinlikle önlenir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta–majör cerrahi geçiren tüm Glenn/Fontan hastaları post-op ilk 24–48 saat sürekli EKG telemetrisi, SpO₂, saatlik idrar çıkışı ve sıvı dengesi izlemi yapılan HDU/YBÜ’de takip edilmelidir.',
      ],
      analgesiaStrategy: [
        'Rejyonal/periferik blok + parasetamol (FALD/sirozda ≤ 2 g/gün!) + dikkatli titre opioid; solunum depresyonu/hiperkapni (PVR ↑!) ve NSAİİ’lerden (siroz/koagülopati/böbrek hasarı!) kesinlikle kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Yüksek Fontan tromboz riski nedeniyle erken mobilizasyon + mekanik DVT profilaksisi ve hemostaz sağlanır sağlanmaz kronik antikoagülan/antiagreganların (ve Sildenafil/antiaritmiklerin) erken yeniden başlatılması hayatidir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ta-fontan-fald-ple-and-glenn-co2',
      title: 'Fontan Sirozu (FALD), PLE, Plastik Bronşit & Glenn vs Fontan PaCO₂ Farkı',
      badge: 'Tek Ventrikül & Öksüz Hastalık İncileri',
      tone: 'indigo',
      items: [
        'Fontan İlişkili Karaciğer Hastalığı (FALD) & PLE: Erişkin Fontan hastalarının neredeyse tamamında kronik yüksek hepatik venöz basınç nedeniyle karaciğer fibrozisi, büyük bir kısmında siroz/portal HT (trombositopeni, INR uzaması, özofagus varisi — TEE probu takarken varis taraması!) ve %5–15’inde Protein Kaybettiren Enteropati (şiddetli hipoalbüminemi, asit, hipokalsemi, yüksek tromboemboli!) gelişir.',
        'Evre 2 (Glenn) vs Evre 3 (Fontan) PaCO₂ Paradoksu: Evre 2 Glenn şantında akciğere giden kanın tamamı beyinden/SVC’den geldiği için aşırı hiperventilasyon (hipokapni) serebral vazokonstriksiyon yaparak SVC ve pulmoner kan akımını azaltıp SpO₂’yi DÜŞÜRÜR (hafif hiperkapni PaCO₂ 40–45 mmHg faydalıdır!). Evre 3 Fontan’da ise hiperkapni PVR’yi artırdığı için normokapni hedeflenir!',
        'ESC 2023 Endokardit Profilaksisi: Siyanotik evreler (BT şantı, Glenn), fenestrasyon/rezidüel şantlı Fontan ve yama/kondüit/protez sonrası ilk 6 ayda yüksek riskli dental işlemlerde antibiyotik profilaksisi Class I ZORUNLUDUR!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Fontan Dolaşımında Akut Düşük Kardiyak Debi (Pasif Akım Çöküşü) & Malign Atriyal Taşiaritmi (IART) Krizi',
    subtitle: 'Ani refrakter hipotansiyon, EtCO₂ düşüşü, fenestrasyonda SpO₂ çöküşü veya yeni başlayan hızlı IART/AF',
    triggers: [
      'Hipovolemi, kanama, tek-doz spinal sempatoliz, hızlı Propofol veya venodilatörler (CVP çöküşü!)',
      'Yüksek PEEP, yüksek havayolu basıncı, pnömoperitonyum (> 10 mmHg), hipoksi, hiperkapni, asidoz veya N₂O (PVR sıçraması!)',
      'Yeni başlayan intra-atriyal re-entrant taşikardi (IART / atriyal flutter), AF veya derin bradikardi / AV senkroni kaybı',
      'Akut Fontan kondüit trombozu veya pulmoner emboli',
    ],
    recognition: [
      'Ani ciddi hipotansiyon, EtCO₂’de sert düşüş (pulmoner kan akımının kesilmesi!), fenestre Fontan’da hızla düşen SpO₂ (yüksek PVR → fenestrasyondan artan R → L şant!), taşikardi/IART veya bradikardi; TEE’de boş/hiperdinamik (hipovolemi/yüksek PVR) veya disfonksiyone tek sol ventrikül.',
    ],
    immediateSteps: [
      '1. MEKANİK BASIYI DERHAL KALDIR & VENTİLASYONU DÜZELT: Pnömoperitonyumu anında indir, ters Trendelenburg’u düzelt (hafif bacak kaldırma!), N₂O’yu kapat, %100 O₂ ver, PEEP’i 0–3 cmH₂O’ya indir, plato basıncını/solunum sayısını azalt (uzun ekspiryum!), hiperkapni ve metabolik asidozu hızla düzelt.',
      '2. ÖN YÜKÜ HIZLA RESTORE ET (FONTAN MOTORU!): Hava filtresinden hızla 250–500 mL (pediatrik 10–20 mL/kg) izotonik kristalloid/albümin bolusu ver — hipovolemi/venodilatasyon en sık ve en hızlı geri döndürülebilir nedendir!',
      '3. SİNÜS RİTMİNİ DERHAL GERİ KAZAN: Yeni başlayan IART/AF + hipotansiyon varsa beklemeden SENKRONİZE DC KARDİYOVERSİYON (100–200 J bifazik; pediatrik 1–2 J/kg) uygula! Sinüs düğümü bradikardisi/AV blok varsa derhal eksternal/epikardiyal AV-sekansiyel pacing veya Atropin uygula.',
      '4. PVR DÜŞÜR & İNOTROP/VAZOPRESSÖR BAŞLA: Yanıt yetersizse derhal inhale Nitrik Oksit (iNO 20–40 ppm) + PVR’yi düşürüp tek LV’yi destekleyen Milrinon (sistemik OAB için VAZOPRESSİN 0,01–0,04 Ü/dk veya düşük doz Noradrenalin eşliğinde!) başlat; acil TEE ile Fontan kondüit trombüsünü dışla!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Hipotansiyon & Şok Protokolünü Aç',
  },
  quickChecklist: [
    'Cerrahi evre ve anatomi netleştirildi: BT şantı (karşı kol!) vs Glenn (PaCO₂ 40–45!) vs Fontan (fenestrasyon? bazal SpO₂? epikardiyal pace?).',
    'FALD (KCFT, albümin, INR, trombosit, özofagus varisi), PLE (hipoalbüminemi, Ca²⁺) ve kronik antikoagülan/ASRA 2025 planı tamamlandı.',
    'Uzun pre-op açlık önlendi ve indüksiyon öncesi IV izotonik hidrasyon başlatıldı; Sildenafil/antiaritmikler (ve BT şantında Aspirin!) kesilmedi.',
    'TÜM IV hatlarda 0,2 µm hava filtresi hazır; göğüste defibrilatör/pacing pedleri ve (majör vakada) pre-indüksiyon arteriyel hat planlandı.',
    'Tek-doz spinal, N₂O, yüksek PEEP (> 5), yüksek pnömoperitonyum (> 10 mmHg) ve PAC (Swan-Ganz) plandan çıkarıldı.',
    'Spontan solunum / erken ekstübasyon, Vazopressin + Milrinon + iNO erişimi ve post-op HDU/YBÜ + erken tromboprofilaksi planlandı.',
  ],
  contextualLinks: [
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
    { label: 'Malign Aritmiler & Kardiyoversiyon (Fontan IART / AF)', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Antitrombotik & Rejyonal Matris (ASRA 2025)', href: '#arac=preop&sub=antithrombotic-matrix', badge: 'Antikoagülan' },
    { label: 'Noradrenalin Protokolü', href: '#tedavi=norepinephrine', badge: 'İlaç' },
    { label: 'Ebstein Anomalisi (1,5-Ventrikül Glenn Benzerliği)', href: '#arac=comorbidities&sub=ebstein-anomaly', badge: 'Komorbidite' },
    { label: 'Eisenmenger Sendromu (PVR & Şant Yönetimi)', href: '#arac=comorbidities&sub=eisenmenger-syndrome', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'orphan',
      citation:
        'Orphanet: Tricuspid atresia (ORPHA:1209 · ICD-10: Q22.4). Prevalence 1–9 / 100,000 (~30% of functionally univentricular hearts).',
      note: 'Triküspit atrezisi anatomik sınıflaması, 3 aşamalı BT/Glenn/Fontan palyasyonu ve uzun dönem siroz/HCC/PLE komplikasyonları.',
    },
    {
      type: 'guideline',
      citation:
        'Rychik J, Atz AM, Celermajer DS, et al. Evaluation and Management of the Child and Adult With Fontan Circulation: A Scientific Statement From the American Heart Association. Circulation. 2019;140(6):e234–e284.',
      note: 'Fontan pasif hemodinamisi, FALD (karaciğer fibrozisi/siroz), PLE, tromboemboli profilaksisi ve non-kardiyak cerrahi ilkeleri.',
    },
    {
      type: 'guideline',
      citation:
        'Baumgartner H, De Backer J, Babu-Narayan SV, et al. 2020 ESC Guidelines for the management of adult congenital heart disease (ACHD) & Delgado V et al. 2023 ESC Endocarditis Guidelines. Eur Heart J.',
      note: 'Erişkin Fontan ve tek ventrikül hastalarında aritmi (IART), antikoagülasyon, failing Fontan riski ve İE profilaksisi.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Congenital Heart Disease (Tricuspid Atresia / Fontan) & Kaplan JA. Kaplan’s Cardiac Anesthesia, 8th Edition. Elsevier; 2023.',
      note: 'Fontan ön yük/PEEP/ventilasyon yönetimi, Glenn’de hafif hiperkapni fizyolojisi, laparoskopi sınırı, PAC yasağı ve Milrinon/Vazopressin/iNO desteği.',
    },
  ],
};
