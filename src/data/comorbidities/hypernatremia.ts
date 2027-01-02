import { ComorbidityDefinition } from '../../types/comorbidities';

export const hypernatremia: ComorbidityDefinition = {
  id: 'hypernatremia',
  name: 'Hipernatremi (Akut, Kronik, Santral / Nefrojenik DI & Donör Yönetimi)',
  englishName: 'Hypernatremia',
  shortCode: 'Hipernatremi · DI & Su Açığı',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['norolojik_noromuskuler', 'endokrin_metabolik'],
  aliases: [
    'Hypernatremia',
    'Hipernatremi',
    'Yüksek Sodyum',
    'Sodyum Yüksekliği',
    'Serbest Su Açığı',
    'Free Water Deficit',
    'Diabetes Insipidus',
    'Diyabetes İnsipidus',
    'Santral DI',
    'Nefrojenik DI',
    'AVP Eksikliği',
    'AVP Direnci',
    'Desmopressin',
    'dDAVP',
    'Trifazik Yanıt',
    'Hipertonisite',
    'Ozmotik Diürez',
    'Lityum DI',
  ],
  tags: [
    {
      label: 'Kronik (≥ 48 sa) Beyin Ödemi Freni: Düşüş ≤ 10–12 mEq/L / 24 sa (~0,5 mEq/L/sa) · Akutta 1–2 mEq/L/sa',
      tone: 'rose',
    },
    {
      label: 'Şok Varsa ÖNCE İzotonik Kristaloid (D5W ile Resüsitasyon ✕!), SONRA 48–72 Saate Yayılı Serbest Su',
      tone: 'amber',
    },
    {
      label: 'Elektif Eşik: 146–149 Kronik Asemptomatik İlerle · > 150 mEq/L ERTELE! (> 160 = İntrakraniyal Kanama Riski)',
      tone: 'indigo',
    },
    {
      label: 'Santral DI (İdrar > 300 mL/sa · Dansite < 1,005): Talep Bazlı dDAVP 1–2 mcg IV · Donör Na⁺ < 150–155',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Adrogué–Madias NEJM · Sterns NEJM 2015 · Endocrine Society DI · Stoelting’s 8e',
  summary:
    'Serum sodyumunun > 145 mEq/L olmasıyla tanımlanan hipernatremi istisnasız olarak plazma hipertonisitesini ve hücresel dehidratasyonu gösterir; akut ağır tabloda (> 160 mEq/L) beyin büzüşmesine bağlı subdural/subaraknoid kanama ve dural sinüs trombozu, kronik tabloda (≥ 48 sa) ise aşırı hızlı hipotonik düzeltmeye bağlı fatal akut beyin ödemi riski taşır. Anestezi güvenliği; Na⁺ > 150 mEq/L olan elektif vakaların ertelenmesine, hipovolemik şokta serbest sudan önce izotonik hacim resüsitasyonuna, kronik düşüş hızının ≤ 10–12 mEq/L/24 sa içinde tutulmasına, D5W hiperglisemi tuzağından kaçınmaya ve perioperatif santral diabetes insipidus (DI) / trifazik hipofiz yanıtının doğru yönetimine dayanır.',
  redFlagBanner: {
    title: 'Hipernatremide 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Hipernatremi daima hipertonisite ve hücresel dehidratasyondur: Na⁺ > 145 mEq/L (özellikle > 160 mEq/L) beyin parankiminde ozmotik büzüşmeye yol açar; kalvaryumdan uzaklaşan beyin köprü venlerini gerip yırtarak subdural/subaraknoid kanama ve dural sinüs trombozu tetikleyebilir. 2) Kronik hipernatremide hızlı düşüş fatal beyin ödemi yapar: Süresi ≥ 48 saat olan veya bilinmeyen hastalarda beyin hücreleri idiogenik organik ozmolitler biriktirdiğinden 24 saatlik düşüş tavanı ≤ 10–12 mEq/L (~0,5 mEq/L/sa) ile sınırlandırılır; yalnızca akut (< 24–48 sa — iyatrojenik %3 NaCl/NaHCO₃ yükü veya ani santral DI) vakalarda ilk saatlerde 1–2 mEq/L/sa daha seri düzeltme güvenlidir. 3) Şok varsa önce izotonik kristaloid, sonra serbest su: Hipovolemik şokta %5 Dekstroz (D5W) intravasküler alanda çok az kaldığı (~1/12) için resüsitasyon sıvısı olarak ASLA kullanılmaz; önce izotonik kristaloid (%0,9 SF ağır > 158 hipernatremide göreceli hipotoniktir; 146–155 bandında dengeli kristaloid) ile hemodinami kurtarılır, ardından serbest su açığı + devam eden kayıplar 48–72 saate yayılır. 4) Perioperatif santral DI ve trifazik hipofiz yanıtı: Transsfenoidal hipofiz cerrahisi, ağır TBI veya beyin ölümü donöründe ardışık 2 saat > 250–300 mL/sa poliüri + idrar dansitesi < 1,005 + Uosm < 200 mOsm/kg santral DI demektir; tedavi talep bazlı dDAVP 1–2 mcg IV/SC’dir (sabit saatlik doz su intoksikasyonu yapar!), hipofiz cerrahisinden 5–10 gün sonra gelişen ani hiponatremi ise trifazik yanıtın 2. fazıdır (SIADH). 5) Elektif erteleme ve D5W hiperglisemi tuzağı: Preoperatif Na⁺ > 150 mEq/L gizli hipovolemi, indüksiyon kollapsı ve MAC değişikliği nedeniyle elektif cerrahide ertelenir; yüksek hacimli D5W infüzyonunda kan şekeri > 180–200 mg/dL olursa glukozüri ozmotik diürez başlatarak verilen serbest suyu idrarla geri kaybettirir ve hipernatremiyi kötüleştirir.',
  },
  cockpitHighlights: [
    {
      label: 'Kronik Düşüş Tavanı',
      value: '≤ 10–12 mEq/L / 24 sa',
      detail: '~0,5 mEq/L/sa (48–72 saate yay) · Hızlı düşüş = fatal beyin ödemi! Akut (< 24–48 sa): ilk saatlerde 1–2 mEq/L/sa',
      tone: 'rose',
    },
    {
      label: 'Şokta Sıvı Sırası',
      value: 'Önce İzotonik · D5W ✕',
      detail: 'Hipotansiyonda önce %0,9 SF (Na⁺ > 158) veya dengeli kristaloid (146–155); sonra NG su / D5W / %0,45 NaCl!',
      tone: 'amber',
    },
    {
      label: 'Elektif Cerrahi Eşiği',
      value: 'Na⁺ > 150 mEq/L ERTELE',
      detail: '146–149 kronik asemptomatik: genellikle ilerlenebilir · > 160 = SSS + intrakraniyal kanama riski!',
      tone: 'indigo',
    },
    {
      label: 'Santral DI & Donör',
      value: 'Talep Bazlı dDAVP 1–2 mcg',
      detail: 'İdrar > 300 mL/sa + dansite < 1,005 → dDAVP (tekrar: breakthrough poliüride) · Donör hedefi Na⁺ < 150–155',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Hipertonisite, İntraselüler Dehidratasyon & Mekanik Vasküler Kanama: Bilinci açık ve suya erişimi olan sağlıklı bir bireyde susama refleksi ve ADH mekanizması kalıcı hipernatremiyi neredeyse imkânsız kılar; dolayısıyla klinik hipernatremi hemen daima suya erişemeyen (entübe, yaşlı, bebek, demanslı, perioperatif aç) veya susama merkezi bozulmuş (hipotalamik lezyon) hastalarda gelişir. Hücre dışının hipertonik hale gelmesiyle su nöronlardan dışarı çıkar, beyin hacmi küçülür; şiddetli hipernatremide (> 160 mEq/L) kalvaryumdan uzaklaşan beyin parankimi dural köprü venlerini gerip yırtarak subdural hematom, subaraknoid kanama veya dural venöz sinüs trombozuna yol açabilir.',
    'Akut (< 48 sa) vs Kronik (≥ 48 sa) İdiogenik Ozmolit Adaptasyonu: Hipernatremi 48 saatten uzun sürdüğünde beyin hücreleri hacim kaybını dengelemek için hücre içine önce elektrolit, ardından idiogenik organik ozmolitler (glutamat, miyo-inozitol, taurin) biriktirir. Bu kronik adapte beyinde plazma Na⁺ hızla düşürülürse (> 10–12 mEq/L/24 sa) organik ozmolitler hücre dışına yeterince hızlı atılamadığından su ozmotik gradientle nöronlara hücum eder ve fatal akut beyin ödemi, nöbet ve herniasyon gelişir. Buna karşın akut (< 24–48 sa) hipernatremide idiogenik ozmolitler henüz birikmediğinden 1–2 mEq/L/sa hızla daha seri düzeltme güvenlidir.',
    'Üç Fizyolojik Mekanizma & Yoğun Bakım İyatrojenisi: Hipernatremi üç mekanizmayla gelişir: (1) Hipovolemik (hipotonik kayıp — terleme, ateş, yanık, diyare, ozmotik diürez [glukozüri, mannitol, yüksek proteinli enteral beslenme üresi]); (2) Övolemik (saf serbest su kaybı — santral/nefrojenik DI, insensible solunum/deri kaybı); (3) Hipervolemik (aşırı tuz yükü — YBÜ’de kontrolsüz %0,9 SF, %3 NaCl, %8,4 NaHCO₃, yüksek sodyumlu IV antibiyotikler, primer hiperaldosteronizm veya Cushing sendromu). Yoğun bakım ve perioperatif dönemde en sık neden yetersiz serbest su verilmesi ile yüksek sodyum yükünün birleşimidir.',
    'Anestezik Farmakoloji & Kardiyovasküler Etkiler: Akut deneysel hipertonisite santral sinir sisteminde inhalasyon anesteziklerinin MAC gereksinimini artırabilir; ancak ağır klinik hipernatremide (> 160 mEq/L) gelişen ensefalopati, somnolans ve koma nedeniyle pratik anestezik ve sedatif ihtiyacı belirgin düşer. Eşlik eden gizli intravasküler hipovolemi indüksiyonda derin hipotansiyon, taşikardi ve renal hipoperfüzyon yaratır; ayrıca kronik lityum kaynaklı nefrojenik DI hastalarında lityum hem depolarizan hem non-depolarizan nöromusküler blokerlerin etki süresini uzatabilir.',
  ],
  severityClassification: {
    title: 'Hipernatremi Şiddeti, Süresi ve Perioperatif Karar Evrelemesi',
    rows: [
      {
        stage: 'Evre 1 — Hafif Kronik Asemptomatik (146–149 mEq/L)',
        criteria:
          'Süre ≥ 48 sa, nörolojik bulgu yok; hafif su açığı, yaşlılık, uzun açlık veya hafif iyatrojenik SF yükü.',
        anestheticImplication:
          'GENELLİKLE İLERLENEBİLİR. Tek başına elektif erteleme nedeni değildir; altta yatan dehidratasyon/diürez değerlendirilir, fazla %0,9 SF ve NaHCO₃ yükünden kaçınılır.',
      },
      {
        stage: 'Evre 2 — Orta Şiddetli (150–159 mEq/L)',
        criteria:
          'Belirgin serbest su açığı, kuru mukozalar, susuzluk, halsizlik, gizli hipovolemi; artmış perioperatif mortalite ve hemodinamik kollaps riski.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ ERTELE! Önce volüm stabilizasyonu, ardından 48–72 saate yayılı kontrollü serbest su replasmanı (≤ 10–12 mEq/L/24 sa) ile < 145–150 mEq/L hedeflenir.',
      },
      {
        stage: 'Evre 3 — Ağır Kronik / Semptomatik (≥ 160 mEq/L)',
        criteria:
          'Konfüzyon, deliryum, kas seğirmesi, hiperrefleksi, ataksi, nöbet, stupor/koma veya intrakraniyal kanama şüphesi.',
        anestheticImplication:
          'ELEKTİF CERRAHİ KESİN KONTRENDİKE! Yalnızca yaşam/organ kurtarıcı acil cerrahide invaziv arteriyel kateter, 2–4 saatte bir kan gazı Na⁺ ve sıkı düşüş freniyle (≤ 0,5 mEq/L/sa) ilerlenir.',
      },
      {
        stage: 'Evre 4 — Akut Perioperatif Santral DI / İyatrojenik Hipertonisite (< 24–48 sa)',
        criteria:
          'Hipofiz/suprasellar cerrahi, ağır TBI, beyin ölümü donörü (idrar > 300 mL/sa, dansite < 1,005, Uosm < 200) veya masif %3 NaCl / NaHCO₃ yükü.',
        anestheticImplication:
          'ACİL MÜDAHALE! İdiogenik ozmolit birikmediğinden ilk saatlerde 1–2 mEq/L/sa hızla düzeltme güvenlidir; santral DI’da talep bazlı dDAVP 1–2 mcg IV (donörde vazopressin/dDAVP ile Na⁺ < 150–155) başlanır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Şok Varsa Önce İzotonik Kristaloid, Sonra Serbest Su (D5W ile Resüsitasyon Yasak!)',
      content:
        'Hipovolemik hipernatremide hasta hipotansif veya perfüzyonu bozuksa ilk öncelik serbest su açığını kapatmak değil, intravasküler volümü ve organ perfüzyonunu kurtarmaktır. %5 Dekstroz (D5W) intravasküler alanda yalnızca ~1/12 oranında kaldığından şok resüsitasyonunda ASLA kullanılmaz. Ağır hipernatremide (Na⁺ > 158 mEq/L) %0,9 SF (154 mEq/L) zaten göreceli hipotoniktir ve hem tansiyonu toparlar hem de Na⁺’yı güvenle aşağı çeker; Na⁺ 146–155 bandındaki şokta ise İsolyte-S (140) veya Ringer Laktat (130) hiperkloremik asidozu önler. Hemodinami düzelince serbest su replasmanına geçilir.',
    },
    {
      number: 2,
      title: 'Kronik Hipernatremide Düşüş Tavanı ≤ 10–12 mEq/L / 24 sa (Beyin Ödemi Freni)',
      content:
        'Süresi ≥ 48 saat olan veya bilinmeyen tüm hastalar kronik kabul edilir. İdiogenik ozmolit birikimi nedeniyle 24 saatlik Na⁺ düşüşü ≤ 10–12 mEq/L (~0,5 mEq/L/sa) içinde tutulur; toplam serbest su açığının ilk 24 saatte en fazla yarısı yerine konur ve düzeltme 48–72 saate yayılır. Acil ameliyata alınan kronik hipernatremik hastada intraoperatif agresif hipotonik sıvı yüklemesinden kesinlikle kaçınılır; buna karşın akut (< 24–48 sa) iyatrojenik veya ani santral DI olgularında ilk saatlerde 1–2 mEq/L/sa daha hızlı düzeltme güvenlidir.',
    },
    {
      number: 3,
      title: 'Serbest Su Açığı + Devam Eden Kayıpları Birlikte Hesapla; Enteral/NG Yolu Kullan',
      content:
        'Serbest su açığı formülü (FWD = TBW × [(Na⁺ / 140) − 1]) yalnızca mevcut açığı verir; tedavi boyunca devam eden insensible kayıplar (ateşte her +1 °C için günlük ~300–500 mL ek su!) ve renal elektrolitsiz su klirensi (EWC) hesaba eklenmezse serum Na⁺ düşmez. GİS fonksiyonel ise oral veya nazogastrik (NG) serbest su flush (ör. 4–6 saatte bir 150–250 mL) hiperglisemi riski olmadan en fizyolojik yoldur. Yüksek hacimli IV D5W veriliyorsa kan şekeri yakından izlenmelidir (> 180–200 mg/dL glukozüri ozmotik diürezle hipernatremiyi kötüleştirir!).',
    },
    {
      number: 4,
      title: 'Perioperatif Santral DI: Talep Bazlı dDAVP ve Trifazik Hipofiz Yanıtı Uyanıklığı',
      content:
        'Transsfenoidal hipofiz cerrahisi, suprasellar tümör rezeksiyonu, ağır kafa travması veya beyin ölümü donöründe ardışık 2 saat idrar > 250–300 mL/sa (veya > 4 mL/kg/sa), idrar dansitesi < 1,005 ve Uosm < 200 mOsm/kg saptandığında Santral DI gelişmiştir. Tedavi: dDAVP 1–2 mcg IV/SC; yeni doz sabit saatlerde değil, yalnızca idrar çıkışı yeniden > 200–250 mL/sa olduğunda (breakthrough polyuria) tekrarlanır! Hipofiz cerrahisi sonrası 1–5. gün DI → 5–10. gün ani SIADH/hiponatremi → kalıcı DI seyreden trifazik yanıt unutulmamalıdır.',
    },
    {
      number: 5,
      title: 'Hipervolemik Tuz Yüklenmesinde Furosemid + D5W; Nefrojenik DI’da dDAVP Etkisizdir',
      content:
        'Yoğun bakım/ameliyathanede aşırı %0,9 SF, %3 NaCl, %8,4 NaHCO₃ veya yüksek sodyumlu antibiyotiklere bağlı hipervolemik hipernatremide izotonik sıvı verilmez; tuz yükünü atmak için kıvrım diüretiği (Furosemid) ile birlikte kaybedilen su hacmini karşılayacak D5W (veya NG su) verilir. Lityum, hiperkalsemi, hipokalemi veya üriner obstrüksiyona bağlı Nefrojenik DI ise dDAVP’ye yanıt vermez; tetikleyicinin giderilmesi, tiazid/amilorid ve düşük solütlü beslenme gerektirir.',
    },
    {
      number: 6,
      title: 'Organ Donöründe Greft Koruma Hedefi: Serum Na⁺ < 150–155 mEq/L',
      content:
        'Beyin ölümü gelişmiş organ donöründe Santral DI neredeyse kuraldır ve ağır donör hipernatremisi (> 155–160 mEq/L) özellikle karaciğer naklinde primer greft disfonksiyonu riskini artırabilir. Donör bakımında dDAVP (1–4 mcg IV) veya sürekli Vazopressin infüzyonu (0,01–0,04 IU/dk) hem vazoplejiyi hem poliüriyi kontrol ederek serum Na⁺’yı < 150–155 mEq/L bandında tutar.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kronik Na⁺ Düşüş Hızı (≥ 48 sa / Belirsiz)',
      direction: 'avoid_swing',
      target: '≤ 10–12 mEq/L / 24 sa (~0,5 mEq/L/sa)',
      rationale:
        'İdiogenik ozmolit adaptasyonu nedeniyle > 12 mEq/L/24 sa hızlı düşüş (özellikle çocuk ve yaşlılarda) fatal akut serebral ödem ve herniasyon tetikler.',
    },
    {
      parameter: 'Akut Na⁺ Düşüş Hızı (< 24–48 sa)',
      direction: 'down',
      target: 'İlk saatlerde 1–2 mEq/L/sa (Na⁺ < 145–150 olana dek)',
      rationale:
        'Akut iyatrojenik tuz yükü veya yeni başlangıçlı santral DI’da ozmolit adaptasyonu oluşmadığından hızlı düşürme beyin büzüşmesi/kanama riskini güvenle azaltır.',
    },
    {
      parameter: 'İntravasküler Volüm & Kan Basıncı',
      direction: 'stable',
      target: 'OAB ≥ 65 mmHg (Önce İzotonik Resüsitasyon)',
      rationale:
        'Gizli hipovolemi indüksiyonda derin hipotansiyon ve böbrek hipoperfüzyonu yaratır; şokta D5W yerine izotonik kristaloidle perfüzyon sağlanır.',
    },
    {
      parameter: 'Kan Şekeri (D5W İnfüzyonu Sırasında)',
      direction: 'stable',
      target: '110–180 mg/dL (< 200 mg/dL)',
      rationale:
        'Yüksek hacimli %5 Dekstroz kan şekerini > 180–200 mg/dL’ye çıkarırsa glukozüri ozmotik diürez başlatır ve hipernatremiyi paradoksal olarak ağırlaştırır.',
    },
    {
      parameter: 'Saatlik İdrar Çıkışı & Dansite (DI Takibi)',
      direction: 'stable',
      target: '0,5–1,5 mL/kg/sa · Dansite 1,005–1,020',
      rationale:
        'Ardışık 2 saat > 250–300 mL/sa poliüri + dansite < 1,005 santral DI alarmıdır; dDAVP yalnızca breakthrough poliüri (> 200–250 mL/sa) gelişince tekrarlanır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Şok / Hipotansiyon Resüsitasyonunda %5 Dekstroz (D5W)',
        detail:
          'D5W’nin yaklaşık 11/12’si hızla hücre içi ve interstisyel alana dağılır; intravasküler hacmi dolduramaz, hipotansiyonu derinleştirir ve kronik hipernatremide kontrolsüz hızlı Na⁺ düşüşüyle beyin ödemi yapabilir.',
        alternative: 'Hemodinamik stabilizasyon için önce %0,9 NaCl (Na⁺ > 158) veya dengeli kristaloid (146–155).',
      },
      {
        agent: 'Gereksiz Hipertonik Sodyum Yükü (%8,4 NaHCO₃, %3 NaCl, Yüksek Sodyumlu IV Antibiyotikler)',
        detail:
          '1 ampul/şişe %8,4 NaHCO₃ (1000 mEq/L Na⁺!) ve yüksek sodyum içerikli IV antibiyotikler (ör. piperasilin-tazobaktam, fosfomisin) YBÜ ve ameliyathanede iyatrojenik hipernatremiyi hızla ağırlaştırır.',
        alternative: 'İlaç seyreltilerini uygun ajanlarda D5W’ye kaydır; bikarbonatı yalnızca kesin endikasyonda (ör. ağır hiperkalemi/TCA toksisitesi) kullan.',
      },
      {
        agent: 'Santral DI’da Sabit Saatlik / Otomatik Tekrarlanan dDAVP Rejimi',
        detail:
          'İdrar çıkışı izlenmeden körlemesine sabit aralıklarla dDAVP vermek, özellikle hipofiz cerrahisi sonrası trifazik yanıtın 2. fazıyla (SIADH) çakıştığında saatler içinde ağır su intoksikasyonu ve akut hiponatremik beyin ödemi oluşturur.',
        alternative: 'Talep bazlı (breakthrough polyuria > 200–250 mL/sa ve dansite < 1,005 olunca) dDAVP 1–2 mcg IV/SC.',
      },
      {
        agent: 'Kontrolsüz Mannitol veya Ozmotik Diüretikler (Hipernatremi/Hiperozmolalite Zemininde)',
        detail:
          'Serum ozmolalitesi > 320 mOsm/kg veya hipernatremi varken verilen mannitol masif serbest su kaybıyla hipernatremiyi ve akut böbrek hasarını şiddetlendirir.',
        alternative: 'KİB kontrolü gerekiyorsa nöroanestezi/nöroşirürji ile ozmolalite ve sodyum sınırları altında bireyselleştirilmiş yönetim.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Hacimli IV %5 Dekstroz (D5W) İnfüzyonu',
        detail:
          'Hızlı D5W verilmesi hem kronik hipernatremide beyin ödemi riskini (> 0,5 mEq/L/sa düşüş) hem de hiperglisemi (> 180–200 mg/dL) üzerinden glukozürik ozmotik diürezi tetikler.',
        alternative: 'Mümkünse NG/oral serbest su flush; IV gerekiyorsa yavaş titre D5W + KŞ izlemi (gerekirse insülin) veya %0,45 NaCl.',
      },
      {
        agent: 'Genel Anestezikler (Propofol, İnhalasyon Ajanları) & İndüksiyon Vazodilatasyonu',
        detail:
          'Gizli intravasküler hipovolemi nedeniyle standart indüksiyon dozları derin hipotansiyona yol açar; ağır ensefalopatide (> 160 mEq/L) ise klinik anestezik ihtiyacı azalır (akut hafif-orta hipertonisitede MAC artabilir).',
        alternative: 'İndüksiyon öncesi izotonik hacim optimizasyonu, yavaş titre indüksiyon ve derinlik monitörizasyonu (BIS).',
      },
      {
        agent: 'Lityum Kullanan Nefrojenik DI Hastasında Nöromusküler Blokerler (NMB)',
        detail:
          'Lityum nöromusküler bileşkede asetilkolin salınımını azaltarak hem Süksinilkolin hem non-depolarizan NMB’lerin etki süresini uzatabilir; ayrıca NSAİİ ve dehidratasyon lityum toksisitesini tetikler.',
        alternative: 'Kantitatif TOF monitörizasyonu (ekstübasyon için TOF ≥ 0,95), NSAİİ’den kaçınma ve yakın hidrasyon/lityum düzeyi takibi.',
      },
    ],
    preferred: [
      {
        agent: 'Enteral / Nazogastrik (NG) Serbest Su (4–6 saatte bir 150–250 mL Flush)',
        detail:
          'GİS fonksiyonel olan ve hemodinamik olarak stabil hastalarda hiperglisemi yapmadan, fizyolojik ve kontrollü biçimde serbest su açığını kapatmanın en güvenli yoludur.',
      },
      {
        agent: 'IV %0,45 NaCl (Yarım SF — 77 mEq/L) veya Kontrollü %5 Dekstroz (D5W)',
        detail:
          'Enteral yol mümkün olmadığında Adrogué-Madias kütle dengesiyle hesaplanıp 4–6 saatte bir kan gazı Na⁺ ile titre edilerek kronik hipernatremiyi ≤ 10–12 mEq/L/24 sa hızda güvenle düşürür.',
      },
      {
        agent: 'Desmopressin (dDAVP — 1–2 mcg IV/SC) & Vazopressin (0,01–0,04 IU/dk)',
        detail:
          'Santral DI’da talep bazlı dDAVP 6–12 saatlik kontrollü antidiürez sağlar; beyin ölümü donöründe veya eşlik eden vazoplejik şokta sürekli Vazopressin infüzyonu hem tansiyonu hem de Na⁺ < 150–155 mEq/L hedefini korur.',
      },
      {
        agent: 'Furosemid + D5W (Hipervolemik Tuz Yüklenmesi Hipernatremisinde)',
        detail:
          'Aşırı SF/NaHCO₃/hipertonik salin kaynaklı hipervolemik hipernatremide Furosemid ile fazla sodyum atılırken D5W (veya NG su) ile serbest su yerine konarak volüm ve Na⁺ birlikte normalize edilir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Lityum (Bipolar Bozukluk — Nefrojenik DI Nedeni)',
        action: 'individualize',
        actionLabel: 'Bireyselleştir · NMB/TOF & Hidrasyon Takibi',
        timing: 'Ameliyat öncesi 24–72 sa psikiyatri/anestezi değerlendirmesi; akut toksisitede kesilir',
        rationale:
          'Kronik nefrojenik DI ile ciddi poliüri ve hipernatremi yapar; perioperatif açlıkta serbest su verilmezse saatler içinde ağır hipernatremi ve lityum toksisitesi gelişir (NSAİİ’lerden kaçın!).',
      },
      {
        drugClass: 'Desmopressin (dDAVP — Bilinen Santral DI Hastası)',
        action: 'continue',
        actionLabel: 'Devam Et (Ameliyatta IV/SC Formla Köprüle)',
        timing: 'Perioperatif açlıkta oral/intranazal form yerine IV/SC talep bazlı doz',
        rationale:
          'Santral DI hastasında dDAVP’nin atlanması ameliyat sırasında masif poliüri ve saatler içinde ağır hipernatremiye yol açar; ancak aşırı doz + fazla serbest su da akut hiponatremi yapar (sık Na⁺ ve idrar takibi!).',
      },
      {
        drugClass: 'Kıvrım Diüretikleri & Ozmotik Ajanlar (Furosemid, Mannitol, SGLT-2 İnhibitörleri)',
        action: 'hold',
        actionLabel: 'Hipovolemik Hipernatremide Kes / Ertele',
        timing: 'Preoperatif dönemde volüm ve Na⁺ normalize olana dek',
        rationale:
          'Devam eden hipotonik/ozmotik diürez serbest su açığını derinleştirir; SGLT-2 inhibitörleri ameliyattan 3–4 gün önce kesilir (öglisemik DKA + ozmotik diürez riski).',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Serum Na⁺ > 150 mEq/L (Orta-Ağır Hipernatremi, Özellikle ≥ 160 veya Semptomatik)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele',
      detail:
        'Ciddi serbest su açığı, gizli hipovolemi, indüksiyon hipotansiyonu, MAC değişikliği ve artmış perioperatif kardiyovasküler/nörolojik mortalite göstergesidir. Önce hemodinamik stabilizasyon, ardından 48–72 saate yayılı kontrollü serbest su replasmanıyla < 145–150 mEq/L hedeflenir.',
    },
    {
      condition: 'Aktif / Kontrolsüz Santral veya Nefrojenik DI (Poliüri > 250–300 mL/sa, Dansite < 1,005)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Endokrin Optimizasyonu',
      detail:
        'Preoperatif açlıkta serbest su erişimi kesildiği için saatler içinde Na⁺ > 160 mEq/L ve hipovolemik şok gelişir; dDAVP (santral DI) veya hidrasyon/etiyoloji (nefrojenik DI) stabilize edilmeden elektif vakaya alınmaz.',
    },
    {
      condition: 'Serum Na⁺ 146–149 mEq/L (Hafif, Kronik, Asemptomatik, Övolemik)',
      decision: 'proceed',
      decisionLabel: 'Genellikle İlerlenebilir',
      detail:
        'Tek başına elektif cerrahi erteleme nedeni değildir; altta yatan su kısıtlaması veya hafif dehidratasyon giderilir, intraoperatif fazla %0,9 SF / NaHCO₃ yüklemesinden kaçınılır ve majör cerrahide 2–4 saatte bir kan gazı Na⁺ izlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Süre (< 24–48 sa akut vs ≥ 48 sa/belirsiz kronik) ve Nörolojik Muayene: Önceki Na⁺ değerlerini kontrol et (belge yoksa kronik kabul et!). Şiddetli susuzluk, kuru mukoza, huzursuzluk, kas seğirmesi, hiperrefleksi, konfüzyon, ataksi ve koma bulgularını; > 160 mEq/L’de fokal nörolojik defisit (subdural/intrakraniyal kanama!) varlığını değerlendir.',
        'Volüm Durumu & Etiyolojik Tarama: Hipovolemik (ateş, yanık, diyare, ozmotik diürez, yaşlı/bakıma muhtaç), övolemik (santral/nefrojenik DI, hipofiz cerrahisi/TBI öyküsü, lityum) veya hipervolemik (YBÜ’de fazla SF/%3 NaCl/NaHCO₃/antibiyotik yükü, hiperaldosteronizm) ayrımını yap.',
        'GİS Erişimi & Susama Refleksi: Hastanın oral/NG su alıp alamayacağını ve açlık süresince (özellikle DI hastasında) serbest su açığının derinleşip derinleşmeyeceğini değerlendir.',
      ],
      diagnosticsAndLabs: [
        'Serum Paneli: Direkt ISE kan gazı Na⁺ (doğrulama), K⁺, Cl⁻, HCO₃⁻, Ca²⁺ (hiperkalsemi = nefrojenik DI!), Mg²⁺, BUN, kreatinin, kan şekeri (glukozüri/HHS dışlama) ve ölçülen plazma ozmolalitesi.',
        'İdrar Paneli (Tedavi/Diüretik Öncesi): Spot idrar ozmolalitesi (Uosm < 300 = DI; 300–600 = kısmi DI veya ozmotik diürez; > 600–800 = sağlam ADH aksı / ekstrarenal kayıp), idrar dansitesi (< 1,005 = DI), idrar Na⁺ ve idrar K⁺ (EWC hesabı için).',
        'Ağır Nörolojik Bulguda Görüntüleme: Na⁺ > 160 mEq/L ve ani bilinç değişikliği/fokal defisit varsa beyin büzüşmesine bağlı subdural/subaraknoid kanama veya sinüs trombozunu dışlamak için kraniyal BT değerlendir.',
      ],
      optimizationAndConsults: [
        'Elektif Erteleme & Kontrollü Replasman: Na⁺ > 150 mEq/L vakaları ertele; hipovolemikse önce izotonik kristaloid, ardından FWD + devam eden kayıpları (EWC + ateş) 48–72 saate yayarak (≤ 10–12 mEq/L/24 sa) düzelt.',
        'Acil Cerrahi Zorunluysa: Şoktaki hastayı ameliyathaneye almadan önce izotonik kristaloidle resüsite et; kronik hipernatremide intraoperatif düşüş tavanını (≤ 0,5 mEq/L/sa) tüm ekiple paylaş.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Genel vs Rejyonal Anestezi: Hafif-orta stabil hipernatremide cerrahiye uygun teknik seçilir; ancak ağır hipovolemik hipernatremide nöroaksiyel blokajın sempatik blokajı derin hipotansiyon yapabileceğinden önce yeterli izotonik hacim resüsitasyonu sağlanmalıdır.',
        'Hipofiz / Suprasellar Cerrahi & Organ Donörü: Transsfenoidal hipofiz cerrahisinde veya beyin ölümü donöründe intraoperatif ani poliüri (> 250–300 mL/sa) başlarsa derhal idrar dansitesi ve direkt ISE kan gazı Na⁺ ile Santral DI doğrulanıp dDAVP/vazopressin başlatılır.',
      ],
      monitoringAndAccess: [
        'İnvaziv Arteriyel Kateter & Seri Kan Gazı: Na⁺ > 150 mEq/L olan acil vakalarda, hipovolemik şokta, aktif santral DI’da veya organ donöründe arteriyel kateter yerleştirilir; akut düzeltmede 1–2 saatte bir, kronik düzeltmede 2–4 saatte bir direkt ISE Na⁺, K⁺ ve kan şekeri izlenir.',
        'Foley Sonda & Saatlik İdrar Dansitesi: Saatlik idrar hacmi ve yatak başı dansite (< 1,005 DI göstergesi!) titizlikle kaydedilir; devam eden renal serbest su kaybı (EWC) saatlik sıvı planına yansıtılır.',
        'NMB & Derinlik Monitörizasyonu: Lityum kullanan nefrojenik DI hastasında kantitatif TOF monitörizasyonu (ekstübasyon için TOF ≥ 0,95); ağır ensefalopatide anestezi derinliği (BIS) takibi yapılır.',
      ],
      airwayManagement: [
        'Ensefalopati / Koma / Aspirasyon Koruması: Ağır hipernatremide (> 160 mEq/L) bilinç bulanıklığı veya nöbet eşlik ediyorsa aspirasyon riskine karşı hızlı seri indüksiyon (RSI) ile erken hava yolu güvenliği sağlanır; kuru mukozalarda nazik laringoskopi ve nemlendirilmiş solunum devresi (HME/aktif nemlendirici) insensible su kaybını azaltır.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon Titrasyonu: Hipovolemiye bağlı derin hipotansiyonu önlemek için önce izotonik bolus, ardından yavaş titre indüksiyon (Etomidat veya düşük doz titre Propofol + kısa etkili opioid) ve hazır vazopresör (Noradrenalin / Efedrin) kullanılır.',
        'Anestezik İhtiyacı: Akut hipertonisite MAC’ı hafif artırabilse de ağır klinik hipernatremide (> 160) santral depresyon nedeniyle anestezik ihtiyacı azalır; derinlik monitörizasyonuyla (BIS) bireysel titrasyon yapılır.',
      ],
      ventilationFluidPosition: [
        'İntraoperatif Sıvı Stratejisi: Kronik hipernatremik hasta acil cerrahideyken büyük hacimli hızlı D5W infüzyonuyla Na⁺’yı aniden düşürmekten kaçın (hedef ≤ 0,5 mEq/L/sa). Hemodinamik replasman için Na⁺ > 158’de %0,9 SF, Na⁺ 146–155’te dengeli kristaloid (İsolyte-S/Ringer Laktat) kullan; serbest su açığını ayrı bir infüzyon pompasıyla kontrollü (%0,45 NaCl veya KŞ takipli D5W) yönet.',
        'Kayıp & Sıcaklık Kontrolü: Ateş insensible serbest su kaybını ciddi artırdığından normotermi sağlanır; yüksek hacimli D5W infüzyonunda kan şekeri > 180–200 mg/dL çıkarsa insülin eklenir veya %0,45 NaCl’ye geçilir.',
      ],
      emergenceAndExtubation: [
        'Nörolojik Değerlendirme & Beyin Ödemi Uyanıklığı: Kronik hipernatremide ameliyat sonunda beklenmeyen uyanamama, yeni nöbet, bradikardi/hipertansiyon veya pupilla değişikliği gelişirse anında kan gazı Na⁺ kontrol edilir — hızlı düşüş (> 0,5–1 mEq/L/sa) geliştiyse akut iyatrojenik beyin ödemi düşünülmelidir!',
        'Ekstübasyon Kriteri: Ağır ensefalopati (Na⁺ > 160), aktif kontrolsüz santral DI, hemodinamik instabilite veya lityum/hipernatremi ilişkili uzamış derlenme varsa hasta entübe şekilde YBÜ’ye alınır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'YBÜ / Yakın İzlem: Na⁺ > 150 mEq/L olan, aktif serbest su düzeltmesi alan, hipofiz/TBI kaynaklı santral DI gelişen veya nörolojik bulgulu tüm hastalar YBÜ’de 4–6 saatte bir (akut DI’da 2–4 saatte bir) serum Na⁺, KŞ ve saatlik idrar/dansite takibiyle izlenir.',
      ],
      analgesiaStrategy: [
        'Renal & Su Dengesi Dostu Analjezi: Hipovolemik veya lityum kullanan hipernatremik hastalarda NSAİİ’lerden kaçınılır (renal hipoperfüzyon ve lityum toksisitesi riski!); parasetamol ve rejyonal bloklarla multimodal analjezi sağlanır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Trifazik Hipofiz Yanıtı Takibi (5–10. Gün!): Hipofiz/suprasellar cerrahi sonrası ilk günlerde santral DI gelişip dDAVP alan hastada 5–10. gün civarında aniden idrar çıkışı azalıp hiponatremi başlarsa derhal dDAVP durdurulur — hasarlı nöronlardan ani ADH boşalımıyla gelişen 2. faz (SIADH) başlamıştır!',
        'Enteral Beslenme & Ozmotik Diürez Kontrolü: YBÜ’de yüksek proteinli enteral beslenme üre üretimini artırarak gizli ozmotik diürez ve inatçı hipernatremi yapabilir; düzenli NG serbest su flush (4–6 saatte bir 150–250 mL) eklenir ve yüksek sodyumlu IV ilaç seyrelticileri gözden geçirilir.',
        'İyatrojenik Hızlı Düşüşte Kurtarma: Kronik hipernatremide Na⁺ 24 saatte > 12 mEq/L düşer ve nörolojik kötüleşme/nöbet gelişirse hipotonik sıvılar anında kesilip kontrollü %3 NaCl bolusuyla (100 mL) beyin ödemi geri çevrilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hypernatremia-formula-and-ddx',
      title: 'Serbest Su Açığı (FWD), İdrar Ozmolalitesi ve Sıvı Seçim Özeti',
      badge: 'Hesaplama & Tanı',
      tone: 'indigo',
      items: [
        'Serbest Su Açığı (FWD) Formülü: FWD (L) = TBW × [(Ölçülen Na⁺ / 140) − 1] (TBW katsayısı: erişkin erkek 0,6 · erişkin kadın / yaşlı erkek 0,5 · yaşlı kadın 0,45). Bu yalnız mevcut açığı verir; tedavi boyunca devam eden insensible (ateş +1 °C → +300–500 mL/gün) ve renal serbest su kaybı [EWC = İdrar Hacmi × (1 − (UNa + UK) / PNa)] mutlaka eklenmelidir.',
        'İdrar Ozmolalitesiyle Etiyoloji: Uosm < 300 mOsm/kg (ve dansite < 1,005) → Santral veya Nefrojenik DI (dDAVP testinde Uosm > %50 artarsa Santral DI, artmazsa Nefrojenik DI); Uosm 300–600 → Kısmi DI veya ozmotik diürez (glukozüri, mannitol, yüksek proteinli enteral beslenme/üre); Uosm > 600–800 → ADH aksı sağlam (ekstrarenal kayıp: ateş, yanık, diyare, yetersiz su alımı).',
        'Sıvı Seçimi Matrisi: Şok varsa önce %0,9 SF (Na⁺ > 158) veya İsolyte-S/RL (Na⁺ 146–155) → stabil olunca NG/oral su (en güvenli, hiperglisemisiz!) veya IV %0,45 NaCl / KŞ takipli %5 Dekstroz; hipervolemik tuz yükünde ise Furosemid + D5W.',
      ],
      note: 'Adrogué-Madias kütle dengesi, FWD, EWC ve saatlik infüzyon hızı hesapları için aşağıdaki Sodyum Hesaplayıcısı ve İnteraktif İnfografik kısayollarını kullanabilirsiniz.',
    },
    {
      id: 'central-di-triphasic-donor',
      title: 'Perioperatif Santral DI, Trifazik Hipofiz Yanıtı & Organ Donörü Protokolü',
      badge: 'Nöro & Donör',
      tone: 'sky',
      items: [
        'Tanı Kriteri: Hipofiz/suprasellar cerrahi, ağır TBI veya beyin ölümü donöründe ardışık 2 saat idrar > 250–300 mL/sa (veya > 4 mL/kg/sa) + idrar dansitesi < 1,005 + Uosm < 200 mOsm/kg + yükselen serum Na⁺ (> 145 mEq/L).',
        'Akut Tedavi & Talep Bazlı dDAVP: dDAVP 1–2 mcg IV veya SC (etki süresi 6–12 sa); yeni doz idrar çıkışı tekrar > 200–250 mL/sa ve dansite < 1,005 olduğunda (breakthrough polyuria) verilir. Poliüri kontrol altına alınana dek saatlik idrar hacmi birebir %0,45 NaCl veya KŞ takipli D5W ile karşılanır.',
        'Trifazik Hipofiz Yanıtı: 1. Faz (1–5. gün) akut Santral DI → 2. Faz (5–10. gün) dejenere olan nöronlardan kontrolsüz ADH boşalımıyla SIADH/Hiponatremi (dDAVP hemen kesilir!) → 3. Faz (> 10–14. gün) kalıcı Santral DI.',
        'Beyin Ölümü Donörü: dDAVP (1–4 mcg IV) veya sürekli Vazopressin infüzyonu (0,01–0,04 IU/dk) hem vazoplejik hipotansiyonu hem DI’yı kontrol eder; karaciğer ve böbrek greft sağkalımı için hedef serum Na⁺ < 150–155 mEq/L’dir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut İntraoperatif Santral DI Krizi & Hızlı Düşüşe Bağlı İyatrojenik Beyin Ödemi',
    subtitle:
      'İki kritik senaryo: Kontrolsüz poliüriyle saatler içinde Na⁺ > 165 şoku veya kronik hipernatremide aşırı hızlı hipotonik sıvıyla akut beyin ödemi/nöbet',
    triggers: [
      'Transsfenoidal hipofiz cerrahisi, suprasellar tümör rezeksiyonu, ağır kafa travması veya beyin ölümü donöründe akut ADH kaybı',
      'Kronik hipernatremide (> 48 sa) ameliyatta veya YBÜ’de kontrolsüz hızlı D5W infüzyonuyla > 12 mEq/L/24 sa düşüş',
    ],
    recognition: [
      'Akut Santral DI Krizi: Ardışık 2 saat berrak poliüri (> 250–300 mL/sa), idrar dansitesi < 1,005, hızla yükselen kan gazı Na⁺ (> 150–160 mEq/L) ve hipovolemik taşikardi/hipotansiyon',
      'İyatrojenik Beyin Ödemi (Aşırı Hızlı Düşüş): Kronik hipernatremi düzeltilirken 24 saatte > 12 mEq/L (veya ilk saatlerde > 1–2 mEq/L/sa) düşüşle birlikte yeni nöbet, uyanamama, bradikardi/hipertansiyon (Cushing triadı) veya pupilla dilatasyonu',
    ],
    immediateSteps: [
      '1. AKUT İNTRAOPERATİF SANTRAL DI KRİZİNDE: Kan gazı Na⁺, kan şekeri (glukozürik ozmotik diürezi dışla!) ve idrar dansitesini (< 1,005) hemen doğrula; hipovolemik/hipotansifse önce izotonik kristaloidle tansiyonu toparla, eş zamanlı dDAVP 1–2 mcg IV (donörde veya vazoplejide Vazopressin 0,01–0,04 IU/dk) uygula ve saatlik idrarı birebir kontrollü hipotonik sıvıyla karşıla (2–4 saatte bir Na⁺ izle)!',
      '2. KRONİK HİPERNATREMİDE HIZLI DÜŞÜŞ + NÖBET / BEYİN ÖDEMİ GELİŞİRSE: Tüm hipotonik infüzyonları (D5W, %0,45 NaCl) DERHAL durdur, %100 O₂ ile hava yolunu koru (normokapni + baş 30° elevasyon), nöbette IV benzodiazepin ver ve beyin ödemini geri çevirmek için 100 mL %3 NaCl kurtarıcı bolusu (serum Na⁺’yı birkaç mEq/L yukarı çekerek güvenli eğriye döndürmek için) değerlendir!',
      '3. D5W HİPERGLİSEMİK OZMOTİK DİÜREZ GELİŞİRSE: Kan şekeri > 180–200 mg/dL ise D5W hızını azalt/kes, %0,45 NaCl veya NG serbest suya geç ve düzenli IV insülin ile glukozüriyi durdur!',
    ],
    portalEmergencyHref: '#infografik=sodium-disorders-icu',
    portalEmergencyLabel: 'Sodyum Bozuklukları İnteraktif Protokol & Hesaplayıcıyı Aç',
  },
  quickChecklist: [
    'Hipernatremi süresi (< 24–48 sa akut vs ≥ 48 sa/belirsiz kronik) ve nörolojik bulgu / intrakraniyal kanama riski (> 160 mEq/L) değerlendirildi',
    'Elektif erteleme eşiği kontrol edildi (Na⁺ > 150 mEq/L veya kontrolsüz DI = elektif cerrahiyi ertele; 146–149 kronik asemptomatik = ilerlenebilir)',
    'Şok/hipotansiyon varsa D5W yerine ÖNCE izotonik kristaloidle (%0,9 SF veya dengeli) volüm stabilizasyonu planlandı',
    'Kronik düşüş tavanı ≤ 10–12 mEq/L/24 sa (~0,5 mEq/L/sa) olarak belirlendi; FWD + devam eden kayıplar (EWC + ateş) ve NG su / KŞ takipli D5W reçetesi kuruldu',
    'Hipofiz/TBI/donör vakalarında saatlik idrar (> 250–300 mL/sa) + dansite (< 1,005) takibi ve talep bazlı dDAVP 1–2 mcg IV (sabit doz ✕!) hazırlandı',
    'Lityum kullanan nefrojenik DI hastasında kantitatif TOF ≥ 0,95 ve NSAİİ yasağı uygulandı; 2–4 saatte bir direkt ISE kan gazı Na⁺ ve KŞ izlendi',
  ],
  contextualLinks: [
    {
      label: 'Sodyum Bozuklukları İnteraktif İnfografik (Hipernatremi / Hiponatremi · Santral DI · Vakalar)',
      href: '#infografik=sodium-disorders-icu',
      badge: 'İnfografik',
    },
    {
      label: 'Sodyum Düzeltme Hesaplayıcısı (Serbest Su Açığı FWD · Adrogue-Madias · EWC)',
      href: '#tedavi=sodium',
      badge: 'Hesaplayıcı',
    },
    {
      label: 'Hiponatremi (Zıt Ozmolar Spektrum · Trifazik Yanıt 2. Faz SIADH & ODS)',
      href: '#arac=comorbidities&sub=hyponatremia',
      badge: 'Renal',
    },
    {
      label: 'Diabetes İnsipidus — AVP-D / AVP-R (Santral & Nefrojenik DI · DDAVP Doz Tuzağı & Serbest Su)',
      href: '#arac=comorbidities&sub=diabetes-insipidus',
      badge: 'Endokrin',
    },
    {
      label: 'Yatak Başı AKG & Elektrolit Analizi (Direkt ISE Na⁺ · Ozmolarite · Asit-Baz)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Beyin Ölümü & Organ Donörü Yönetimi (Santral DI · Vazopressin/dDAVP · Na⁺ < 150–155)',
      href: '#arac=comorbidities&sub=brain-death-organ-donation',
      badge: 'Nöro/YBÜ',
    },
    {
      label: 'Travmatik Beyin Hasarı — TBI (Akut Santral DI & Ozmotik Tedavi Sınırları)',
      href: '#arac=comorbidities&sub=traumatic-brain-injury',
      badge: 'Nöro',
    },
    {
      label: 'İntrakraniyal Tümörler (Transsfenoidal Hipofiz Cerrahisi & Trifazik Yanıt)',
      href: '#arac=comorbidities&sub=intracranial-tumors',
      badge: 'Nöro',
    },
    {
      label: 'Diabetes Mellitus (HHS / Glukozürik Ozmotik Diürez & D5W Hiperglisemi Tuzağı)',
      href: '#arac=comorbidities&sub=diabetes-mellitus',
      badge: 'Endokrin',
    },
    {
      label: 'Vazopressin Protokolü (Santral DI & Organ Donörü İnfüzyonu 0,01–0,04 IU/dk)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid Protokolü (Hipervolemik Tuz Yüklenmesi Hipernatremisi)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
    {
      label: 'Sodyum Bikarbonat Protokolü (İyatrojenik Hipernatremi & 1000 mEq/L Na⁺ Yükü Uyarısı)',
      href: '#tedavi=sodium-bicarbonate',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Adrogué HJ, Madias NE. Hypernatremia. N Engl J Med. 2000;342(20):1493–1499.',
      type: 'textbook',
      note: 'Hipernatremi fizyopatolojisi, Adrogué–Madias kütle dengesi denklemi, serbest su açığı (FWD) ve kronik ≤ 10–12 mEq/L/24 sa güvenli düşüş ilkeleri.',
    },
    {
      citation:
        'Sterns RH. Disorders of Plasma Sodium — Causes, Consequences, and Correction. N Engl J Med. 2015;372(1):55–65.',
      type: 'textbook',
      note: 'İdiogenik ozmolit adaptasyonu, akut (< 48 sa) vs kronik (≥ 48 sa) düzeltme sınırları, beyin büzüşmesi/intrakraniyal kanama ve hızlı düşüşte akut serebral ödem mekanizması.',
    },
    {
      citation:
        'Fenske W, Allolio B. Clinical review: Current state and future perspectives in the diagnosis of diabetes insipidus: a clinical review. J Clin Endocrinol Metab. 2012;97(10):3426–3437 & Christ-Crain M, et al. Diabetes insipidus. Nat Rev Dis Primers. 2019;5(1):54.',
      type: 'guideline',
      note: 'Santral ve nefrojenik diabetes insipidus ayırıcı tanısı, hipofiz cerrahisi sonrası trifazik yanıt, talep bazlı dDAVP yönetimi ve lityum ilişkili nefrojenik DI.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Fluid, Electrolyte, and Acid-Base Disorders.',
      type: 'textbook',
      note: 'Perioperatif Na⁺ > 150 mEq/L elektif erteleme eşiği, şokta önce izotonik resüsitasyon, anestezik MAC/hipovolemi etkileşimleri ve organ donörü Na⁺ yönetimi.',
    },
  ],
};
