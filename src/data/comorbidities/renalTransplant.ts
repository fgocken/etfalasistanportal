import { ComorbidityDefinition } from '../../types/comorbidities';

export const renalTransplant: ComorbidityDefinition = {
  id: 'renal-transplant',
  name: 'Renal Transplantasyon (Böbrek Nakli Sonrası Nakil Dışı Cerrahi & Nakil Cerrahisi Anestezisi)',
  englishName: 'Renal Transplant (Post-Transplant & Transplant Surgery)',
  shortCode: 'Böbrek Nakli · CNI & Greft',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['ozel_populasyon', 'kardiyovaskuler', 'endokrin_metabolik'],
  aliases: [
    'Renal Transplant',
    'Kidney Transplant',
    'Post-Renal Transplant',
    'Böbrek Nakli',
    'Böbrek Nakli Sonrası',
    'Renal Transplantasyon',
    'Böbrek Transplantasyonu',
    'Allogreft',
    'Takrolimus',
    'Siklosporin',
    'CNI',
    'Kalsinörin İnhibitörü',
    'Mikofenolat',
    'Sirolimus',
    'Everolimus',
    'mTOR İnhibitörü',
    'BEST-Fluids',
    'ATG',
    'Timoglobulin',
    'Gecikmiş Greft Fonksiyonu',
    'DGF',
  ],
  tags: [
    {
      label: 'İliyak Fossa Yüzeyel Greft: Pozisyon / Retraktör / Laparo > 10–12 Basısı ✕ · OAB ≥ 70–75 · Hipovolemi ✕!',
      tone: 'rose',
    },
    {
      label: 'CNI (Takrolimus / Siklosporin) ASLA Atlanmaz · NSAİİ KESİN YASAK! · HPA Stres Steroidi · CYP3A4!',
      tone: 'amber',
    },
    {
      label: 'BEST-Fluids (Lancet 2023): Dengeli Kristaloid > %0,9 SF (DGF ↓) · HES ✕ · Eski AV Fistülünü Koru!',
      tone: 'indigo',
    },
    {
      label: 'Siklosporin NDNMB’yi Uzar (TOF ≥ 0,95) · mTOR Yara İyileşmesi · Lökofiltreli/CMV-Güvenli ES · SCr ≥ %20 ↑ ERTELE',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'KDIGO Transplant · BEST-Fluids Lancet 2023 · ASA / ESAIC · Stoelting’s 8e',
  summary:
    'Böbrek nakli alıcıları sağkalımın uzamasıyla birlikte kolesistektomi, ortopedi, üroloji, obstetrik ve acil batın cerrahisi gibi nakil dışı ameliyatlara sıkça girerler; denerve tek fonksiyonel böbrekleri sağ veya sol iliyak fossada cilt altına yakın yerleşimli olduğundan mekanik bası, yüksek laparoskopik basınç, hipovolemi ve nefrotoksik ilaçlara aşırı duyarlıdır. Anestezi güvenliği; OAB ≥ 70–75 mmHg ve dengeli kristaloidlerle (BEST-Fluids) greft perfüzyonunun korunmasına, kalsinörin inhibitörlerinin (CNI) kesintisiz sürdürülmesine, NSAİİ/HES yasağına, HPA stres steroidine, eski AV fistülün ve lökofiltreli kan ürünlerinin gözetilmesine ve açıklanamayan kreatinin artışında elektif cerrahinin ertelenmesine dayanır.',
  redFlagBanner: {
    title: 'Böbrek Nakli Hastasında 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) İliyak fossadaki yüzeyel greftin mekanik ve hemodinamik koruması: Nakil böbreği retroperitoneal değil, sağ veya sol iliyak fossada cilt altına yakın yerleşimlidir — batın/pelvik cerrahide retraktör basısı, prone/litotomi pozisyonu ve yüksek laparoskopik pnömoperitonyum (> 10–12 mmHg) greft kan akımını anında kesebilir! Denerve ve tek fonksiyonel böbrek olduğundan OAB ≥ 70–75 mmHg (nakil cerrahisi reperfüzyonunda ≥ 75–85 mmHg!) korunur ve hipovolemi/hipotansiyon kesinlikle tolere edilmez. 2) CNI (Takrolimus / Siklosporin) asla atlanmaz · NSAİİ KESİN YASAK: Kalsinörin inhibitörleri (CNI) ameliyat sabahı mutlaka alınır (doz atlamak akut rejeksiyon tetikler!); oral alamıyorsa nakil merkeziyle IV/SL köprüleme planlanır. CNI zaten afferent arteriyoler vazokonstriksiyon yaptığından NSAİİ’ler saatler içinde akut greft yetmezliğine yol açar — NSAİİ’ler MUTLAK YASAKTIR! 3) mTOR inhibitörleri, HPA stres steroidi ve ilaç etkileşimleri: mTOR inhibitörleri (Sirolimus, Everolimus) yara iyileşmesini ve anastomoz kaynamasını ciddi bozar (majör elektif cerrahi öncesi nakil ekibiyle 1–2 hafta önce geçici değişim değerlendirilir!). Kronik prednizolon kullananlarda HPA stres doz Hidrokortizon unutulmaz; Siklosporin non-depolarizan kas gevşeticilerin (Vekuronyum/Roküronyum/Atrakuryum) etkisini uzatır (TOF ≥ 0,95 şart!), makrolid/azol/diltiazem/nikardipin ise CYP3A4 inhibisyonuyla CNI toksisitesi (ABH + nörotoksisite/PRES!) yaratır. 4) Eski AV fistül koruması ve kan ürünü kuralları: Başarılı nakil sonrası koldaki eski AV fistül hâlâ açık kalabilir — AV fistüllü koldan IV, kan alma, arter ve NIBP KESİN YASAKTIR! Transfüzyon şartsa lökofiltreli (lökositten fakir), CMV-güvenli (ağır immünosupresyonda ışınlanmış) ES kullanılır; gereksiz transfüzyon HLA alloimmünizasyonuyla rejeksiyonu tetikler. 5) Akut rejeksiyon / yükselen kreatinin = elektif erteleme ve BEST-Fluids sıvı kuralı: Bazal kreatininde ≥ %20–25 (veya ≥ 0,3 mg/dL) açıklanamayan artış, greft üzerinde hassasiyet, yeni proteinüri, ateş/fırsatçı enfeksiyon veya toksik CNI düzeyi varsa elektif cerrahi ertelenip nakil merkeziyle görüşülür. BEST-Fluids (Lancet 2023) uyarınca dengeli kristaloidler (İsolyte-S/Plasma-Lyte) %0,9 SF’ye kıyasla gecikmiş greft fonksiyonunu (DGF) anlamlı azaltır; HES kesinlikle yasaktır.',
  },
  cockpitHighlights: [
    {
      label: 'İliyak Greft Koruması',
      value: 'OAB ≥ 70–75 · Bası ✕!',
      detail: 'Yüzeyel iliyak greft: retraktör/prone/laparo > 10–12 mmHg dikkat! Nakil reperfüzyonunda OAB ≥ 75–85 mmHg!',
      tone: 'rose',
    },
    {
      label: 'İmmünosupresyon & NSAİİ',
      value: 'CNI Devam · NSAİİ ✕!',
      detail: 'Takrolimus/Siklosporin atlama (NPO’da IV/SL)! HPA stres steroidi · mTOR yara iyileşmesi · CYP3A4 (Diltiazem/Azol)!',
      tone: 'amber',
    },
    {
      label: 'BEST-Fluids & Eski AVF',
      value: 'Dengeli Sıvı · Eski AVF Koru',
      detail: 'BEST-Fluids (Lancet 2023): Dengeli kristaloid DGF’yi %30’a indirir (%0,9 SF %40)! HES ✕ · Lökofiltreli ES!',
      tone: 'indigo',
    },
    {
      label: 'NMB · Elektrolit · Erteleme',
      value: 'Siklosporin NMB ↑ · ↓Mg²⁺',
      detail: 'Kantitatif TOF ≥ 0,95 · CNI: ↑K⁺, ↓Mg²⁺, HT, diyabet · Bazal SCr ≥ %20 ↑ veya rejeksiyon şüphesi = ERTELE!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Denerve İliyak Allogreft Fizyolojisi & Mekanik Kırılganlık: Nakil böbreği dış iliyak damarlara anastomoz edilerek sağ veya sol iliyak fossada cilt altına yakın yerleştirilir; bu nedenle batın retraktörleri, sıkı kemer/pozisyon destekleri ve yüksek laparoskopik insuflasyon basıncı (> 10–12 mmHg) greft venini kolayca sıkıştırıp ani iskemi yaratır. Greft sempatik olarak denerve olsa da dolaşan katekolaminlere yanıt verir; otoregülasyon eşiği genellikle yüksektir (özellikle kronik hipertansif alıcıda), dolayısıyla OAB < 65–70 mmHg ve hipovolemi dakikalar içinde greft ABH’sini tetikler.',
    'İmmünosupresif Farmakoloji & Organ Yan Etkileri: (1) Kalsinörin inhibitörleri (Takrolimus, Siklosporin): Afferent arteriyol vazokonstriksiyonuyla doz-bağımlı nefrotoksisite, hipertansiyon, hiperkalemi, ağır renal magnezyum kaybı (hipomagnezemi!), yeni başlangıçlı diyabet (NODAT), nörotoksisite/tremor/PRES ve QTc uzaması yapar; Siklosporin non-depolarizan NMB etkisini uzatır! (2) Antimetabolitler (Mikofenolat mofetil [MMF], Azatiyoprin): Kemik iliği baskılanması (lökopeni, anemi, trombositopeni) ve GİS irritasyonu yapar. (3) mTOR inhibitörleri (Sirolimus, Everolimus): Fibroblast/anjiyogenez baskılanmasıyla yara ayrılması, lenfosel ve anastomoz kaçağı riskini belirgin artırır. (4) Kortikosteroidler: HPA ekseni baskılanması (perioperatif stres dozu!), hiperglisemi, cilt kırılganlığı ve osteoporoz yapar.',
    'BEST-Fluids (Lancet 2023) & Böbrek Nakli Reperfüzyon Fizyolojisi: Kadavra böbrek nakli alan 808 hastayı kapsayan dönüm noktası BEST-Fluids RKÇ’sinde dengeli düşük-klorürlü kristaloid (Plasma-Lyte 148), %0,9 NaCl’ye kıyasla gecikmiş greft fonksiyonunu (DGF — ilk hafta diyaliz ihtiyacı) anlamlı olarak azaltmış (%30 vs %40) ve hiperkalemi oranını artırmamıştır. Reperfüzyon anında ise soğuk koruma solüsyonunun (yüksek K⁺/asidotik!) sistemik dolaşıma karışması ve iliyak vasküler klempin açılmasıyla geçici hipotansiyon ve hafif K⁺ artışı görülür; bu anda yeterli preload + OAB ≥ 75–85 mmHg greftin hemen idrar çıkarması için kritiktir.',
    'Enfeksiyon Kırılganlığı & HLA Alloimmünizasyonu: Kronik immünosupresyon ateş ve lökositoz yanıtını maskeleyebilir; kateter/hava yolu girişimlerinde katı aseptik teknik şarttır (nazal entübasyondan kaçınılır!). Transfüzyonda lökofiltreli (lökositten fakir) ve CMV-güvenli ürünler kullanılmazsa hem fırsatçı CMV reaktivasyonu hem de donör-spesifik HLA antikor oluşumuyla kronik/akut rejeksiyon riski doğar.',
  ],
  severityClassification: {
    title: 'Böbrek Nakli Klinik Profilleri (Nakil Dışı Cerrahi & Nakil Cerrahisi) ve Anestezi Kararı',
    rows: [
      {
        stage: 'Profil 1 — Stabil Fonksiyonel Greft (eGFR ≥ 60 · Bazal SCr Stabil · Nakil > 6 Ay)',
        criteria:
          'İmmünosupresyon stabil, rejeksiyon veya enfeksiyon bulgusu yok, eGFR ≥ 60 mL/dk.',
        anestheticImplication:
          'İLERLENEBİLİR (GREFT KORUMA PROTOKOLÜ). OAB ≥ 70–75, dengeli kristaloid, CNI kesintisiz devam, NSAİİ/HES ✕, HPA stres steroidi, eski AVF koruma ve katı asepsi.',
      },
      {
        stage: 'Profil 2 — Kısmi Greft Disfonksiyonu (eGFR 30–59 · Kronik Allogreft Nefropatisi)',
        criteria:
          'Azalmış greft rezervi, kronik hipertansiyon, anemi, hafif hiperkalemi veya hipomagnezemi.',
        anestheticImplication:
          'YÜKSEK PO-AKI RİSKİ! Nakil nefrologu onayı, KBH organ-bağımsız ajanları (Remifentanil/Fentanil, Sisatrakuryum), sıkı OAB/övolemi ve kontrast/nefrotoksik koruması.',
      },
      {
        stage: 'Profil 3 — Akut Rejeksiyon / CNI Toksisitesi / Başarısız Greft (SCr ≥ %20–25 ↑ veya eGFR < 30)',
        criteria:
          'Açıklanamayan kreatinin yükselişi (≥ 0,3 mg/dL veya ≥ %20–25), greft üzerinde ağrı/hassasiyet, oligüri, ateş, toksik CNI düzeyi.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ KESİN ERTELE! Derhal nakil merkeziyle görüş; yalnızca acil cerrahide KBH/ABH + nakil ekibi eş zamanlı yönetimiyle ilerle.',
      },
      {
        stage: 'Profil 4 — Böbrek Nakli Ameliyatının Kendi Anestezisi (Canlı / Kadavra Alıcı)',
        criteria:
          'SDBY hastasına yeni böbrek implantasyonu (iliyak vasküler anastomoz, reperfüzyon ve indüksiyon immünosupresyonu).',
        anestheticImplication:
          'BEST-FLUIDS & REPERFÜZYON PROTOKOLÜ! Dengeli kristaloid + GDT, klemp açılmadan hemen önce OAB ≥ 75–85 mmHg, ATG anafilaktoid/sitokin hazırlığı ve eski AVF koruması!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İliyak Greft Koruması: Mekanik Basıyı Önle, OAB ≥ 70–75 mmHg (Reperfüzyonda 75–85) Koru!',
      content:
        'Ameliyat öncesi greftin hangi iliyak fossada (sağ/sol) olduğunu dosyadan ve muayeneden netleştir; batın/pelvik cerrahide cerrahı uyar, retraktör basısından, greft tarafında sıkı kalça/kemer desteğinden ve > 10–12 mmHg laparoskopik pnömoperitonyumdan kaçın. Denerve ve tek fonksiyonel böbrek hipovolemi ve hipotansiyona aşırı duyarlıdır — dengeli kristaloidlerle (BEST-Fluids) övolemi + OAB ≥ 70–75 mmHg (gerektiğinde Noradrenalinle!) titizlikle korunur; HES kesinlikle yasaktır.',
    },
    {
      number: 2,
      title: 'CNI (Takrolimus / Siklosporin) Kesintisiz Devam · NSAİİ Kesin Yasak · CYP3A4 Uyarısı!',
      content:
        'Takrolimus, Siklosporin ve Mikofenolat ameliyat sabahı az suyla mutlaka alınır (uzun NPO/ileus varsa nakil ekibiyle dil altı [SL] Takrolimus veya IV CNI köprüleme planlanır — asla tek taraflı kesilmez!). CNI’ler afferent arteriyoler vazokonstriksiyon yaptığından NSAİİ’ler saatler içinde ağır greft ABH’si tetikler (MUTLAK YASAK!). CYP3A4 inhibitörleri (Klaritromisin/Eritromisin, Flukonazol/Vorikonazol, Diltiazem, Verapamil, Nikardipin) CNI düzeyini hızla toksik sınıra (ABH + PRES/nöbet!) çıkarır; indükleyiciler (Fenitoin, Karbamazepin, Rifampisin) ise düzeyi düşürüp akut rejeksiyon yapar.',
    },
    {
      number: 3,
      title: 'mTOR İnhibitörü Yara İyileşmesi, HPA Stres Steroidi & Siklosporin–NMB Etkileşimi',
      content:
        'Sirolimus veya Everolimus kullanan hastada majör elektif batın/anastomoz cerrahisi öncesi yara ayrılmasını önlemek için nakil ekibiyle 1–2 hafta önce geçici ilaç değişimi görüşülür. Kronik prednizolon (≥ 5 mg/gün > 3 hafta) alan hastalarda orta-majör cerrahide perioperatif HPA stres dozu Hidrokortizon (50–100 mg IV indüksiyon → 24–48 sa azaltarak) uygulanır. Siklosporin (kremofor taşıyıcısı ve kalsinörin mekanizmasıyla) non-depolarizan NMB etkisini uzattığından Sisatrakuryum/Atrakuryum (veya titre Roküronyum) ile kantitatif TOF ≥ 0,95 zorunludur.',
    },
    {
      number: 4,
      title: 'Eski AV Fistülü Koru, Lökofiltreli/CMV-Güvenli ES Seç & Katı Asepsi Uygula',
      content:
        'Başarılı böbrek naklinden yıllar sonra bile hastanın kolundaki eski AV fistül patent olabilir — mutlaka palpe et ve patent AVF kolundan IV, kan alma, arter ve NIBP’yi kesinlikle yasakla! İmmünosupresif hastada nazal entübasyon (bakteriyemi/kanama!) yerine oral entübasyon ve tüm santral/arteriyel/rejyonal girişimlerde maksimum steril bariyer kullanılır; transfüzyon gerekirse mutlaka lökofiltreli ve CMV-güvenli ES istenir.',
    },
    {
      number: 5,
      title: 'Böbrek Nakli Ameliyatının Kendi Anestezisi: BEST-Fluids, Reperfüzyon & ATG Koruması',
      content:
        'Nakil ameliyatında: (1) BEST-Fluids (Lancet 2023) uyarınca %0,9 SF yerine dengeli kristaloid (Plasma-Lyte/İsolyte-S) ile hedefe yönelik volüm (GDT/CVP 8–12) sağlanır; (2) Vasküler klemp açılmadan hemen önce greftin anında perfüze olması için OAB ≥ 75–85 mmHg hedeflenir (cerrahi ekip protokolüne göre reperfüzyon öncesi Heparin, Metilprednizolon ve seçili vakada Furosemid/Mannitol koordine edilir); (3) İndüksiyon immünosupresyonu olarak ATG (Timoglobulin) veriliyorsa santral hattan çok yavaş (4–6+ sa), antihistaminik + steroid + parasetamol premedikasyonuyla uygulanır ve anafilaktoid sitokin fırtınası/ateş/şok açısından yakından izlenir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ortalama Arter Basıncı (Greft Perfüzyonu)',
      direction: 'up',
      target: 'Nakil Dışı: OAB ≥ 70–75 mmHg · Nakil Reperfüzyonunda: ≥ 75–85 mmHg',
      rationale:
        'Denerve tek fonksiyonel greftte hipotansiyon hızla akut tübüler nekroza veya nakil ameliyatında gecikmiş greft fonksiyonuna (DGF) yol açar.',
    },
    {
      parameter: 'Sıvı Yönetimi & BEST-Fluids Hedefi',
      direction: 'stable',
      target: 'Dengeli Kristaloid (İsolyte-S / Plasma-Lyte) · Övolemi (GDT) · HES ✕',
      rationale:
        'BEST-Fluids (Lancet 2023) dengeli kristaloidin %0,9 SF’ye kıyasla DGF’yi (%30 vs %40) azalttığını ve hiperkalemiyi artırmadığını kanıtlamıştır.',
    },
    {
      parameter: 'Laparoskopi Basıncı & Saatlik İdrar Çıkışı',
      direction: 'stable',
      target: 'Pnömoperitonyum ≤ 10–12 mmHg · İdrar ≥ 0,5–1,0 mL/kg/sa',
      rationale:
        'İliyak fossadaki yüzeyel greftin venöz drenajı yüksek karın içi basıncıyla hızla tıkanır; ani oligüride mekanik bası ve OAB derhal kontrol edilir.',
    },
    {
      parameter: 'Elektrolitler, Glisemi & CNI Düzeyi',
      direction: 'stable',
      target: 'K⁺ 3,5–5,0 · Mg²⁺ ≥ 2,0 (CNI ↓Mg²⁺!) · KŞ 110–180 (Steroid/NODAT!)',
      rationale:
        'Takrolimus/Siklosporin hiperkalemi, ağır hipomagnezemi ve steroidle birlikte ciddi hiperglisemi oluşturur.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NSAİİ’ler (İbuprofen, Diklofenak, Ketorolak, Deksketoprofen, COX-2) ve HES Kolloidleri',
        detail:
          'CNI kaynaklı afferent vazokonstriksiyon zemininde NSAİİ’ler saatler içinde ağır greft ABH’sine ve kalıcı fonksiyon kaybına yol açar; HES ozmotik nefrozla DGF ve ABH yapar.',
        alternative: 'Parasetamol, rejyonal/fasyal plan blokları ve Remifentanil/Fentanil; sıvıda dengeli kristaloid.',
      },
      {
        agent: 'Kalsinörin İnhibitörlerinin (Takrolimus / Siklosporin) Perioperatif Atlanması',
        detail:
          'Tek bir dozun dahi uzun süre atlanması donör-spesifik bağışıklık aktivasyonuyla akut hücresel/humoral rejeksiyonu tetikler.',
        alternative: 'Ameliyat sabahı az suyla devam et; oral alım kapalıysa nakil ekibiyle SL Takrolimus veya IV CNI köprüsü kur.',
      },
      {
        agent: 'Güçlü CYP3A4 İnhibitörleri (Klaritromisin, Azol Antifungaller, Diltiazem, Verapamil) & İndükleyiciler',
        detail:
          'İnhibitörler CNI kan düzeyini saatler-günler içinde 2–5 kat artırarak akut nefrotoksisite, hiperkalemi ve PRES/nöbete; indükleyiciler (Fenitoin, Rifampisin) ise akut rejeksiyona yol açar.',
        alternative: 'Makrolid yerine güvenli antibiyotik, antihipertansifte Amlodipin/Labetalol ve her yeni ilaçta CNI etkileşim kontrolü.',
      },
      {
        agent: 'Lökofiltresiz / CMV-Güvensiz Kan Ürünleri ve Patent Eski AV Fistül Koluna Girişim',
        detail:
          'HLA alloimmünizasyonuyla rejeksiyonu ve CMV hastalığını tetikler; eski AVF koluna girişim ise acil kanama/tromboz yaratır.',
        alternative: 'Yalnızca lökofiltreli, CMV-güvenli (gerektiğinde ışınlanmış) ES ve kontralateral damar erişimi.',
      },
    ],
    caution: [
      {
        agent: 'Non-Depolarizan Kas Gevşeticiler (Siklosporin Etkileşimi & Kısmi Greft Disfonksiyonu)',
        detail:
          'Siklosporin Vekuronyum, Roküronyum ve Atrakuryum bloğunu potansiyalize edip uzatır; eGFR < 60 ise renal atılımlı ajanlar daha da uzar.',
        alternative: 'Sisatrakuryum/Atrakuryum veya titre Roküronyum + kantitatif TOF ≥ 0,95 (gerekirse Sugammadeks).',
      },
      {
        agent: 'mTOR İnhibitörleri (Sirolimus, Everolimus) — Majör Cerrahi & Anastomozlarda',
        detail:
          'Yara ayrılması, fasyal açılma, anastomoz kaçağı ve lenfosel oranını anlamlı artırır.',
        alternative: 'Majör elektif cerrahi öncesi nakil ekibiyle geçici rejim değişimi (ör. 1–2 hafta önceden) planla.',
      },
      {
        agent: 'ATG (Timoglobulin — Böbrek Nakli İndüksiyonunda)',
        detail:
          'Hızlı veya periferik infüzyonda ağır sitokin salınım sendromu, ateş, bronkospazm, vazoplejik şok, trombositopeni ve venöz tromboz yapabilir.',
        alternative: 'Mutlaka santral kateterden, 0,22 mikron filtreyle, 4–6+ saatte yavaş IV ve steroid + antihistaminik + parasetamol premedikasyonuyla uygula.',
      },
      {
        agent: 'Morfin, Meperidin ve Yüksek Doz Metoklopramid / Ondansetron',
        detail:
          'eGFR < 45–60 olan greftlerde Morfin (M6G) ve Meperidin birikir; Takrolimus zaten QTc’yi hafif uzatabildiğinden yüksek doz QT uzatan antiemetiklerde EKG izlenir.',
        alternative: 'Remifentanil/Fentanil ve Deksametazon (ayrıca stres steroidi desteği!) + titre antiemetik.',
      },
    ],
    preferred: [
      {
        agent: 'Dengeli Tamponlu Kristaloidler (Plasma-Lyte / İsolyte-S — BEST-Fluids 2023)',
        detail:
          'Hiperkloremik asidoz ve renal vazokonstriksiyon yapmadan greft perfüzyonunu ve erken diürezi en iyi koruyan sıvıdır.',
      },
      {
        agent: 'Remifentanil / Fentanil + Sisatrakuryum / Atrakuryum + Parasetamol',
        detail:
          'Greft fonksiyonundan bağımsız temizlenir ve nefrotoksisite riski sıfırdır.',
      },
      {
        agent: 'Hidrokortizon (HPA Stres Dozu) & Rejyonal / Fasyal Plan Blokları (Aseptik + Normal Koagülasyon)',
        detail:
          'Kronik steroid kullanan alıcıda adrenal krizi önler; TAP/ESP/periferik bloklar NSAİİ ve aşırı opioid ihtiyacını ortadan kaldırır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kalsinörin İnhibitörleri (Takrolimus, Siklosporin) & Antimetabolitler (MMF, Azatiyoprin)',
        action: 'continue',
        actionLabel: 'Ameliyat Sabahı Mutlaka Devam Et (NPO’da IV/SL Köprü)',
        timing: 'Sabah dozu az suyla zamanında alınır; post-op günlük çukur düzeyi (trough) izlenir',
        rationale:
          'Doz atlamak akut rejeksiyon riski doğurur; perioperatif GİS emilim değişikliği nedeniyle post-op Takrolimus/Siklosporin düzeyi yakından takip edilir.',
      },
      {
        drugClass: 'Kortikosteroidler (Prednizolon / Metilprednizolon)',
        action: 'stress_dose',
        actionLabel: 'Devam Et + Orta-Majör Cerrahide HPA Stres Dozu',
        timing: 'Sabah dozu alınır + orta/majör cerrahide indüksiyonda IV Hidrokortizon 50–100 mg',
        rationale:
          'Kronik steroid HPA eksenini baskıladığından cerrahi stres altında refrakter vazoplejik hipotansiyon (adrenal kriz!) gelişebilir.',
      },
      {
        drugClass: 'mTOR İnhibitörleri (Sirolimus, Everolimus)',
        action: 'individualize',
        actionLabel: 'Nakil Ekibiyle Değerlendir (Yara İyileşmesi Riski)',
        timing: 'Majör elektif cerrahiden 1–2 hafta önce geçici değişiklik değerlendirilir; tek taraflı kesilmez',
        rationale:
          'Yara ayrılması ve anastomoz kaçağını azaltmak için nakil merkeziyle koordinasyon gerektirir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Açıklanamayan Bazal Kreatinin Artışı (≥ %20–25 veya ≥ 0,3 mg/dL), Akut Rejeksiyon Şüphesi, Toksik CNI Düzeyi veya Aktif Fırsatçı Enfeksiyon',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele · Nakil Merkezi Konsültasyonu',
      detail:
        'Akut rejeksiyon, CNI toksisitesi veya CMV/BK/pnömoni gibi fırsatçı enfeksiyon dışlanıp greft stabilize edilmeden elektif cerrahiye alınmaz.',
    },
    {
      condition: 'Stabil Fonksiyonel Greft (Bazal SCr Stabil · CNI Düzeyi Terapötik · Aktif Enfeksiyon Yok)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (Greft Koruma · CNI Devam · HPA Steroid · NSAİİ ✕)',
      detail:
        'Nakil merkezine bilgi verilerek OAB ≥ 70–75, dengeli kristaloid, stres steroidi ve eski AVF korumasıyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Greft Haritası & İmmünosupresyon Dosyası: Nakil tarihi, greftin yeri (sağ/sol iliyak fossa — palpasyon ve hassasiyet kontrolü!), bazal kreatinin ve eGFR, tam immünosupresyon şeması (CNI, MMF, mTOR, steroid dozu), son rejeksiyon/enfeksiyon öyküsü ve koldaki eski AV fistülün hâlâ açık olup olmadığını doğrula.',
        'Kardiyovasküler & Hava Yolu Değerlendirmesi: Nakil öncesi uzun süreli SDBY/diyabet geçmişi nedeniyle gizli KAH, LVH, hipertansiyon, steroid kaynaklı Cushingoid hava yolu/cilt kırılganlığı ve diyabetik gastropareziyi tara.',
      ],
      diagnosticsAndLabs: [
        'Güncel Greft & İmmünosupresyon Paneli: Serum kreatinin/eGFR (bazalle kıyasla!), BUN, tam kan sayımı (MMF/Azatiyoprin kaynaklı lökopeni/trombositopeni!), K⁺, Mg²⁺ (CNI hipomagnezemisi!), Ca²⁺, açlık kan şekeri/HbA1c (NODAT!), karaciğer enzimleri, güncel CNI çukur düzeyi (Takrolimus/Siklosporin trough), idrar tahlili (proteinüri/enfeksiyon!) ve 12-derivasyon EKG.',
      ],
      optimizationAndConsults: [
        'Nakil Merkezi Koordinasyonu: Majör elektif cerrahilerde nakil nefrologu ile CNI köprüleme (NPO uzayacaksa), mTOR değişimi, HPA stres steroidi ve postoperatif çukur düzeyi takibi önceden yazılı planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Greft-Koruyucu Teknik: Uygun cerrahilerde aseptik periferik sinir bloğu/rejyonal anestezi (normal trombosit/koagülasyon şartıyla!) NSAİİ ve sistemik opioid yükünü azaltır. Genel anestezide Remifentanil/Fentanil + Sisatrakuryum/Atrakuryum (veya Siklosporin etkileşimine dikkat ederek titre Roküronyum) + dengeli volatil/titre Propofol kullanılır.',
      ],
      monitoringAndAccess: [
        'Katı Asepsi, Eski AVF Koruması & Saatlik İdrar: Patent eski AV fistül koluna kesinlikle girişim/NIBP yapılmaz. Tüm damar yollarında maksimum aseptik teknik uygulanır; majör cerrahide (ve nakil ameliyatında!) arteriyel kateterle kesintisiz OAB ≥ 70–75 (reperfüzyonda 75–85) + seri AKG/K⁺/KŞ ve Foley sonda ile saatlik idrar çıkışı izlenir. Kantitatif TOF zorunludur.',
      ],
      airwayManagement: [
        'Oral Entübasyon & Gastroparezi Koruması: İmmünosupresyon ve mukoza kırılganlığı nedeniyle nazal entübasyondan kaçınılır (bakteriyemi/kanama riski!). Diyabetik gastroparezi varsa modifiye RSI uygulanır.',
      ],
      inductionAndMaintenance: [
        'HPA Stres Steroidi & Hemodinami: İndüksiyonda kronik steroid alan hastaya IV Hidrokortizon 50–100 mg uygulanır. Hipotansiyonda erken dengeli sıvı + Noradrenalinle OAB ≥ 70–75 mmHg korunur; kan şekeri 110–180 mg/dL bandında tutulur.',
      ],
      ventilationFluidPosition: [
        'Greft Pozisyon & Laparoskopi Güvenliği: İliyak fossadaki greft üzerine retraktör veya pozisyon basısı olmadığı doğrulanır; laparoskopide insuflasyon basıncı ≤ 10–12 mmHg ile sınırlandırılır. BEST-Fluids uyarınca dengeli kristaloidler kullanılır; HES kesinlikle verilmez.',
      ],
      emergenceAndExtubation: [
        'Tam Derlenme & Erken Greft Kontrolü: Siklosporin kaynaklı uzamış blok riskine karşı kantitatif TOF ≥ 0,95 doğrulanarak ekstübe edilir; ameliyat bitiminde saatlik idrar çıkışı ve greft lojunda bası/hematom olmadığı teyit edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Yakın İdrar, Kreatinin & CNI Çukur Düzeyi İzlemi: Postoperatif ilk 48–72 saatte saatlik idrar çıkışı, günlük kreatinin, K⁺, Mg²⁺, KŞ ve özellikle GİS cerrahisi sonrası emilim değişebileceğinden günlük Takrolimus/Siklosporin çukur düzeyi (trough) takip edilir.',
      ],
      analgesiaStrategy: [
        'NSAİİ KESİN YASAK: Postoperatif analjezi Parasetamol, rejyonal/yara yeri blokları ve titre Fentanil/Oksikodon (eGFR’ye göre) ile sağlanır — tek bir doz NSAİİ dahi grefti akut yetmezliğe sokabilir!',
      ],
      delayedComplicationsAndResumeMeds: [
        'Erken CNI Devamı & Enfeksiyon Uyanıklığı: Oral alım açılır açılmaz CNI ve MMF normal saatinde sürdürülür (açılmıyorsa SL/IV köprü devam eder). İmmünosupresif hastada hafif subfebril ateş, taşikardi veya lökopeni bile ağır sepsis/fırsatçı enfeksiyon habercisi olabileceğinden erken kültür ve nakil ekibi konsültasyonu şarttır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'renal-transplant-surgery-intraop',
      title: 'Böbrek Nakli Ameliyatının Kendi Anestezisi (BEST-Fluids · Reperfüzyon · ATG)',
      badge: 'Nakil Cerrahisi',
      tone: 'indigo',
      items: [
        'Preoperatif Hazırlık (Canlı vs Kadavra Alıcı): Son HD saati, güncel K⁺ (≤ 5,0–5,5 normal EKG!), kuru ağırlık ve patent AV fistül kolu doğrulanır; kadavra naklinde dolu mide (RSI — K⁺ > 5,5’te Roküronyum 1,2 mg/kg!) ve hızla soğuk iskemi süresini kısaltma önceliklidir.',
        'Sıvı & Reperfüzyon Hedefleri (BEST-Fluids Lancet 2023): %0,9 NaCl yerine dengeli kristaloid (Plasma-Lyte / İsolyte-S) ile hedefe yönelik volüm (GDT / CVP 8–12 mmHg) sağlanır (DGF %30 vs %40!). İliyak vasküler klemp açılmadan hemen önce greftin hızla dolması için OAB ≥ 75–85 mmHg hedeflenir; klemp açıldığında koruma solüsyonuna bağlı geçici hipotansiyon ve hafif K⁺ artışı izlenir.',
        'İntraoperatif Cerrahi & İmmünosupresyon Koordinasyonu: Klemp öncesi/sırasında kurumsal protokole göre IV Metilprednizolon (250–500 mg), seçili vakada Heparin ve reperfüzyon diürezi için Furosemid/Mannitol uygulanır. İndüksiyon ajanı olarak ATG (Timoglobulin) verilecekse santral hattan, 0,22 mikron filtreyle, 4–6+ saatte yavaş IV ve antihistaminik + steroid + parasetamol premedikasyonuyla verilir (sitokin fırtınası / anafilaktoid şok hazırlığı!).',
      ],
    },
    {
      id: 'renal-transplant-immunosuppression-interactions',
      title: 'İmmünosupresif İlaçların Anestezi & Organ Etkileşim Özeti',
      badge: 'İmmünosupresyon',
      tone: 'amber',
      items: [
        'Takrolimus & Siklosporin (CNI): Asla atlama (NPO’da SL/IV köprü)! Yan etkiler: Nefrotoksisite (NSAİİ ile patlar!), HT, ↑K⁺, ↓↓Mg²⁺, diyabet, tremor/PRES; Siklosporin NDNMB’yi uzatır; CYP3A4 inhibitörleri (makrolid, azol, diltiazem, nikardipin) toksik pik yapar!',
        'Mikofenolat (MMF) & Azatiyoprin: Lökopeni, anemi, trombositopeni ve GİS irritasyonu (nöroaksiyel öncesi tam kan sayımı!).',
        'Sirolimus & Everolimus (mTOR İnhibitörleri): Yara ayrılması, anastomoz kaçağı ve lenfosel riski → majör elektif cerrahide nakil ekibiyle 1–2 hafta önce geçici değişiklik değerlendir.',
        'Kortikosteroidler (Prednizolon): HPA ekseni baskılanması → orta-majör cerrahide indüksiyonda IV Hidrokortizon 50–100 mg stres dozu + sıkı KŞ 110–180 mg/dL kontrolü.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Böbrek Nakli Hastasında Perioperatif Kriz: Reperfüzyon / Greft Oligürisi, ATG Sitokin Fırtınası & Adrenal Kriz',
    subtitle:
      'İntraoperatif ani anüri, ATG infüzyon anafilaktoid şoku veya stres steroidi unutulmuş alıcıda vazopresöre dirençli şok yönetimi',
    triggers: [
      'Laparoskopi/retraktör basısı veya hipotansiyon sonrası greftte ani oligüri/anüri; nakil cerrahisinde reperfüzyon şoku/hiperkalemisi',
      'Böbrek nakli indüksiyonunda ATG (Timoglobulin) infüzyonuna bağlı sitokin salınım sendromu / anafilaktoid reaksiyon',
      'Kronik steroid kullanan alıcıda stres dozu verilmeden gelişen refrakter vazoplejik hipotansiyon (adrenal kriz)',
    ],
    recognition: [
      'Greft / Reperfüzyon: Ani idrar kesilmesi, OAB < 65 mmHg, reperfüzyon anında sivri T / K⁺ artışı veya greftin soluk/yumuşak görünümü',
      'ATG / Adrenal Kriz: İnfüzyon sırasında ani bronkospazm, ürtiker/flushing, ateş/rigor, derin vazoplejik şok (adrenal krizde ayrıca hipoglisemi/hiponatremi)',
    ],
    immediateSteps: [
      '1. ANİ OLİGÜRİ / REPERFÜZYON ŞOKUNDA: Foley açıklığını ve iliyak greft üzerindeki mekanik basıyı/laparoskopi basıncını (≤ 10 mmHg indir!) derhal kontrol et! Dengeli kristaloid bolusu ve Noradrenalinle OAB’yi ≥ 75–85 mmHg’ye çıkar; nakil reperfüzyonunda K⁺ ≥ 6,0 veya EKG değişikliği gelişirse derhal IV Kalsiyum + insülin-dekstroz uygula ve cerrahla vasküler anastomoz/Doppler kontrolü yap!',
      '2. ATG SİTOKİN FIRTINASI / ANAFİLAKTOİD REAKSİYONDA: ATG infüzyonunu DERHAL durdur, %100 O₂ + hava yolunu koru, ağır hipotansiyon/bronkospazmda anafilaksi protokolüne göre titre IV Adrenalin (10–50 mcg → gerekirse infüzyon) + dengeli sıvı + IV Hidrokortizon/Metilprednizolon + antihistaminik uygula!',
      '3. DİRENÇLİ VAZOPLEJİDE (ADRENAL KRİZ): Kronik steroid öyküsü olan hastada sıvı ve vazopresöre yanıtsız şok gelişirse vakit kaybetmeden IV Hidrokortizon 100 mg bolus (ardından 50 mg q6h) uygula ve kan şekeri/Na⁺/K⁺ kontrol et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=adrenal-crisis',
    portalEmergencyLabel: 'Anestezi Acilleri: Adrenal Kriz & Stres Steroidi Protokolünü Aç',
  },
  quickChecklist: [
    'Greft yeri (sağ/sol iliyak fossa), bazal SCr/eGFR, tam immünosupresyon şeması, güncel CNI çukur düzeyi ve patent eski AV fistül doğrulandı',
    'Elektif erteleme kontrol edildi (bazal SCr ≥ %20–25 ↑, rejeksiyon/CNI toksisitesi veya aktif fırsatçı enfeksiyon = ertele ve nakil merkezine danış!)',
    'Ameliyat sabahı CNI/MMF devam edildi (NPO’da SL/IV köprü planı!); kronik steroidde HPA stres doz IV Hidrokortizon (50–100 mg) hazırlandı',
    'NSAİİ’ler, HES kolloidleri, CYP3A4 etkileşimli ilaçlar (makrolid/azol/diltiazem) ve eski AVF koluna girişimler kesinlikle yasaklandı',
    'BEST-Fluids uyarınca dengeli kristaloid, OAB ≥ 70–75 mmHg (reperfüzyonda ≥ 75–85), laparoskopi ≤ 10–12 mmHg ve kantitatif TOF ≥ 0,95 sağlandı',
    'Katı aseptik teknik (nazal entübasyon ✕), gerekirse lökofiltreli/CMV-güvenli ES ve post-op günlük SCr/Mg²⁺/K⁺/CNI çukur düzeyi izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Kronik Böbrek Hastalığı (KBH) & SDBY / Diyaliz (AVF Koruma & Nakil Öncesi Yönetim)',
      href: '#arac=comorbidities&sub=chronic-kidney-disease',
      badge: 'Renal',
    },
    {
      label: 'Akut Böbrek Hasarı — ABH (Greft ABH Koruması · KDIGO Paketi & CRRT)',
      href: '#arac=comorbidities&sub=acute-kidney-injury',
      badge: 'Renal',
    },
    {
      label: 'Kalp Nakli Sonrası Hasta (Solid Organ Transplantasyon & İmmünosupresyon İlkeleri)',
      href: '#arac=comorbidities&sub=post-heart-transplant',
      badge: 'Kardiyak',
    },
    {
      label: 'Akciğer Nakli Sonrası Hasta (Solid Organ Transplantasyon & CNI/mTOR Yönetimi)',
      href: '#arac=comorbidities&sub=post-lung-transplant',
      badge: 'Solunum',
    },
    {
      label: 'Hiperkalemi (Reperfüzyon & CNI Kaynaklı Hiperkalemi Yönetimi)',
      href: '#arac=comorbidities&sub=hyperkalemia',
      badge: 'Renal',
    },
    {
      label: 'Hipomagnezemi (Takrolimus / Siklosporin Kaynaklı Ağır Renal Mg²⁺ Kaybı!)',
      href: '#arac=comorbidities&sub=hypomagnesemia',
      badge: 'Renal',
    },
    {
      label: 'Adrenal Kriz Protokolü (Kronik Prednizolonda HPA Stres Steroidi Yönetimi)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil',
    },
    {
      label: 'Anafilaksi Kriz Protokolü (ATG / Timoglobulin Sitokin & Anafilaktoid Reaksiyonu)',
      href: '#arac=emergencies&sub=anaphylaxis',
      badge: 'Acil',
    },
    {
      label: 'Hidrokortizon Protokolü (Perioperatif HPA Stres Dozu & Adrenal Koruma)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Greft Perfüzyonu OAB ≥ 70–85 mmHg Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Remifentanil Protokolü (Greft Fonksiyonundan Bağımsız Güvenli Analjezi)',
      href: '#tedavi=remifentanil',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Siklosporin NMB Uzaması & Kantitatif TOF ≥ 0,95)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'İbuprofen / NSAİİ Protokolü (CNI Alan Nakil Hastasında Akut Greft Yetmezliği Yasağı!)',
      href: '#tedavi=ibuprofen',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Collins MG, Fahim MA, Pascoe EM, et al. (BEST-Fluids Investigators). Balanced crystalloid solution versus saline in deceased donor kidney transplantation (BEST-Fluids): a pragmatic, double-blind, randomised, controlled trial. Lancet. 2023;402(10396):105–117.',
      type: 'trial',
      note: 'Kadavra böbrek naklinde dengeli kristaloidin (Plasma-Lyte 148) %0,9 NaCl’ye kıyasla gecikmiş greft fonksiyonunu (%30 vs %40) anlamlı azalttığını ve hiperkalemiyi artırmadığını kanıtlayan dönüm noktası RKÇ.',
    },
    {
      citation:
        'KDIGO Clinical Practice Guideline for the Care of Kidney Transplant Recipients. Am J Transplant. 2009;9(Suppl 3):S1–S155 & Chadban SJ, et al. KDIGO Clinical Practice Guideline on the Evaluation and Management of Candidates for Kidney Transplantation. Transplantation. 2020.',
      type: 'guideline',
      note: 'CNI/MMF/mTOR/steroid yönetimi, akut rejeksiyon ve enfeksiyon taraması, CYP3A4 etkileşimleri ve lökofiltreli/CMV-güvenli kan ürünü ilkeleri.',
    },
    {
      citation:
        'Brusich KT, Acan I. Anesthetic Considerations in Kidney Transplantation. Transplantology / IntechOpen. 2018 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Renal Disease & Organ Transplantation.',
      type: 'textbook',
      note: 'İliyak greft pozisyon/laparoskopi koruması, Siklosporin–NDNMB uzaması, HPA stres steroidi, eski AVF koruması, nakil reperfüzyon hedefleri ve ATG infüzyon güvenliği.',
    },
  ],
};
