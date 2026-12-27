import { ComorbidityDefinition } from '../../types/comorbidities';

export const mediastinalMasses: ComorbidityDefinition = {
  id: 'mediastinal-masses',
  name: 'Mediastinal Kitleler (Ön Mediasten Kitle Sendromu · AMMS)',
  englishName:
    'Mediastinal Masses (Anterior Mediastinal Mass Syndrome / AMMS — Safe / Uncertain / Unsafe Risk Stratification, SVC Syndrome, Rigid Bronchoscopy & Pre-Induction V-A ECMO)',
  shortCode: 'Mediastinal Kitleler (AMMS)',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['kardiyovaskuler', 'hematolojik_onkolojik'],
  aliases: [
    'Mediastinal Kitle',
    'Mediastinal Kitleler',
    'Mediastinal Masses',
    'Ön Mediasten Kitlesi',
    'Anterior Mediasten Kitlesi',
    'AMMS',
    'Anterior Mediastinal Mass Syndrome',
    'Timoma',
    'Thymoma',
    'Lenfoma',
    'Teratoma',
    'Retrosternal Guatr',
    'SVC Sendromu',
    'Vena Kava Süperior Sendromu',
    'Rijit Bronkoskopi',
    'Uyanık ECMO',
    'Kurtarıcı Pozisyon',
    'Rescue Position',
    'Trakeomalazi',
  ],
  tags: [
    { label: 'Anestezinin En Yüksek Mortaliteli Sendromu: İndüksiyonda Hava Yolu + Kardiyovasküler Çöküş (AMMS)!', tone: 'rose' },
    { label: 'Blank / Erdös–Tzanova: Safe · Uncertain · Unsafe — Yüksek Riskte NMB ✕ · Spontan Solunum Koru!', tone: 'indigo' },
    { label: 'SVC Sendromunda Alt Ekstremite (Femoral) IV Şart · Kurtarıcı Pozisyon · Uyanık Femoral ECMO', tone: 'amber' },
    { label: '4T (Timoma–MG · Guatr · Lenfoma) · Blank & de Souza · Erdös–Tzanova · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'Uzlaşı & Referans · Blank & de Souza (Can J Anaesth 2011) · Erdös & Tzanova (EJA 2009) · Stoelting’s 8e · Miller’s 10e',
  summary:
    'Mediastinal kitleler (özellikle ön mediastenin klasik 4T tümörleri: Timoma, Teratoma/germ hücreli tümör, Lenfoma ve Retrosternal Tiroid/guatr; ayrıca orta ve arka mediasten kitleleri), genel anestezi indüksiyonu ve nöromusküler blokaj (NMB) sırasında geri dönüşsüz santral hava yolu çöküşü ve/veya büyük damar/kalp basısına bağlı refrakter obstrüktif şok (Anterior Mediastinal Mass Syndrome — AMMS) oluşturabilen en yüksek riskli anestezi senaryolarından biridir. Sırtüstü pozisyon, pozitif basınçlı ventilasyon ve NMB diyafram tonusu ile negatif plevral traksiyonu ortadan kaldırarak kitleyi doğrudan distal trakea, karina, pulmoner arter (PA), sağ ventrikül ve vena kava süperior (SVC) üzerine bastırır. Güvenli yönetim beş temel kurala dayanır: (1) Blank / Erdös–Tzanova "Safe – Uncertain – Unsafe" risk katmanlaması; (2) Yüksek riskli ("Unsafe") hastada doku tanısı için genel anesteziden mümkünse tamamen kaçınma (lokal anesteziyle periferik/perkütan biyopsi veya onkolojiyle küçültücü tedavi); (3) Genel anestezi kaçınılmazsa spontan solunumun korunması (NMB ✕!), hastanın önceden belgelenmiş "kurtarıcı (rescue) pozisyonu", odada hazır rijit bronkoskopi ekibi ve indüksiyon öncesi uyanık femoral V-A ECMO / CPB kanülasyonu; (4) SVC sendromunda mutlaka alt ekstremite (femoral/safen) geniş çaplı IV yol; (5) Timoma–Miyastenia Gravis, retrosternal guatr–trakeomalazi ve arka mediasten dumbbell/paraganglioma tuzaklarının taranmasıdır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — NMB YASAĞI, KURTARICI POZİSYON, ALT EKSTREMİTE IV VE UYANIK FEMORAL ECMO',
    message:
      '1) ORTA–YÜKSEK RİSKLİ ("UNCERTAIN / UNSAFE") ÖN MEDİASTEN KİTLESİNDE KAS GEVŞETİCİ (NMB) VERİP SIRTÜSTÜ POZİTİF BASINÇLI VENTİLASYONA GEÇMEK ANİ VE GERİ DÖNÜŞSÜZ HAVA YOLU + KARDİYOVASKÜLER ARREST YAPABİLİR! SPONTAN SOLUNUMU KORU! 2) KARİNA / DİSTAL ANA BRONŞ BASISINDA STANDART ETT DARLIĞI GEÇEMEZ → AMELİYATHANEDE GÖĞÜS CERRAHİSİ VE RİJİT BRONKOSKOPİ EKİBİ İNDÜKSİYON ÖNCESİ HAZIR OLMALIDIR! 3) "ARREST OLUNCA ECMO KURARIZ" BÜYÜK TUZAKTIR (SIFIRDAN KANÜLASYON 15–25 DK SÜRER!) → "UNSAFE" KATEGORİDE İNDÜKSİYON ÖNCESİ UYANIK LOKAL ANESTEZİYLE FEMORAL ARTER + VEN KILAVUZ TELİ / KANÜLASYONU (V-A ECMO / CPB) YAPILMALIDIR! 4) SVC SENDROMUNDA ÜST EKSTREMİTE IV YOLLARI GÜVENİLMEZDİR → MUTLAKA ALT EKSTREMİTE (FEMORAL / SAFEN) GENİŞ ÇAPLI IV YOL AÇ! 5) İNDÜKSİYON ÖNCESİ HASTANIN EN RAHAT NEFES ALDIĞI "KURTARICI POZİSYONU" (OTURUR / LATERAL / PRON) BELGELE!',
  },
  cockpitHighlights: [
    {
      label: 'Risk Katmanlaması',
      value: 'Safe · Uncertain · Unsafe',
      detail: 'Ortopne/stridor, trakea daralması > %50, PA/kalp/SVC basısı veya perikart sıvısı → "Unsafe" (GA’dan kaçın!).',
      tone: 'rose',
    },
    {
      label: 'Spontan Solunum & Rijit',
      value: 'NMB ✕ · Rijit Bronkoskopi!',
      detail: 'Diyafram tonusu ve negatif plevral çekim hava yolunu açık tutar; distal basıyı yalnız rijit bronkoskop geçer!',
      tone: 'indigo',
    },
    {
      label: 'SVC & V-A ECMO Kuralı',
      value: 'Alt Ekstremite IV · Uyanık Tel',
      detail: 'SVC basısında üst kol IV ✕ → femoral IV! Ağır PA/kalp/karina basısında indüksiyon öncesi uyanık femoral ECMO!',
      tone: 'amber',
    },
    {
      label: 'Kompartıman Tuzakları',
      value: 'Timoma (MG) · Guatr · Arka',
      detail: 'Timomada %30–50 Miyastenia Gravis! Guatrda ekstübasyon sonrası trakeomalazi! Arka mediastende dumbbell / paraganglioma!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Santral Hava Yolu Çöküşü Mekanizması: Uyanık spontan solunumda diyaframın kaudal hareketi ve göğüs duvarı tonusu negatif intraplevral basınç (transmural genişletici kuvvet) yaratarak kitle altındaki trakea ve ana bronşları açık tutar. Genel anestezi, kas gevşetici (NMB), sırtüstü pozisyon ve pozitif basınçlı ventilasyon bu koruyucu negatif traksiyonu anında yok eder; kitle yerçekimiyle doğrudan karina/ana bronşları tamamen kapatır. Çocuklarda kıkırdak yumuşaklığı ve küçük lümen çapı nedeniyle bu çöküş erişkinlerden bile daha hızlıdır!',
    'Kardiyovasküler Çöküş (PA / Sağ Kalp / Sol Atriyum / SVC Basısı): Ön–orta mediasten kitleleri pulmoner arter gövdesine (sağ ventrikül çıkış yolu tıkanıklığı!), sağ atriyum/ventriküle, sol atriyuma veya vena kava süperiora (SVC) dıştan bası yapar. Pozitif basınçlı ventilasyon intratorasik basıncı artırarak zaten sınırdaki venöz dönüşü ve sağ ventrikül ejeksiyonunu keser; eşlik eden perikardiyal efüzyon tamponad benzeri refrakter şok ve kardiyak arrest oluşturur.',
    'SVC Sendromu Fizyolojisi: Üst yarı venöz dönüşün tıkanması baş, boyun, dil, farinks ve larinkste belirgin venöz konjesyon ve ödem (kanamalı zor hava yolu!), kafa içi venöz basınç artışı ve üst ekstremiteden verilen ilaçların santral dolaşıma çok geç/düzensiz ulaşmasına yol açar.',
    'Kompartımanlara Özgü Gizli Sendromlar: Ön mediastende 4T (Timoma [%30–50 Miyastenia Gravis], Teratoma/germ hücreli tümör, Lenfoma [steroidin biyopsi tanısını maskeleme riski], Retrosternal Tiroid [trakeomalazi, tirotoksikoz]); orta mediastende bronkojenik/perikardiyal kistler ve büyük damar basısı; arka mediastende ise nörojenik tümörler (intervertebral foramenden spinal kanala uzanan "dumbbell" tümörler ve katekolamin salgılayan paraganglioma/feokromositoma) anestezi planını doğrudan değiştirir.',
  ],
  severityClassification: {
    title: 'Blank / Erdös & Tzanova Ön Mediasten Kitlesi Risk Sınıflaması ("Safe – Uncertain – Unsafe")',
    rows: [
      {
        stage: '1. Düşük Risk — "Safe" (Güvenli)',
        criteria:
          'Tamamen asemptomatik, sırtüstü rahat uyuyabilen, BT’de trakea/ana bronş kesit alanında < %50 daralma, PA/kalp/SVC basısı yok, perikardiyal efüzyon yok',
        anestheticImplication:
          'Standart güvenli genel anestezi uygulanabilir; ancak yine de BT kesitleri bizzat görülür, kısa etkili ajanlar seçilir ve kurtarıcı pozisyon not edilir.',
      },
      {
        stage: '2. Orta / Belirsiz Risk — "Uncertain" (Belirsiz)',
        criteria:
          'Hafif–orta pozisyonel öksürük/dispne (supin tolere edilebiliyor), BT’de trakea/ana bronş kesit alanında > %50 daralma VEYA PEFR < %40–50 beklenen; belirgin PA/kalp/SVC basısı yok',
        anestheticImplication:
          'YÜKSEK DİKKAT! Mümkünse lokal/rejyonal biyopsi ara. Genel anestezi gerekirse: Spontan solunumu koruyan indüksiyon (Ketamin / Deksmedetomidin / Sevofluran), NMB’den kaçınma (veya ancak hava yolu güvenliği + ventilasyon doğrulandıktan sonra!), kurtarıcı pozisyon belgeli, odada FOB + rijit bronkoskopi ekibi hazır!',
      },
      {
        stage: '3. Yüksek Risk — "Unsafe" (Güvensiz · AMMS Felaket Riski!)',
        criteria:
          'Ağır ortopne / stridor (sırtüstü yatamıyor!), > %50–70 distal trakea/karina/ana bronş basısı, PA / sağ kalp / sol atriyum basısı, perikardiyal efüzyon, belirgin SVC sendromu veya ağır pediatrik kombine bası',
        anestheticImplication:
          'GENEL ANESTEZİDEN MÜMKÜNSE TAMAMEN KAÇIN (lokal anesteziyle periferik/BT-USG biyopsi veya onkolojiyle pre-op küçültücü tedavi!). Genel anestezi kaçınılmazsa: İndüksiyon ÖNCESİ uyanık femoral arter + ven kanülasyonu (V-A ECMO / CPB hazır!), alt ekstremite büyük IV, NMB KESİNLİKLE ✕, spontan solunumlu indüksiyon, rijit bronkoskopi + göğüs cerrahisi steril/hazır, kurtarıcı pozisyon!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Yüksek Riskli ("Unsafe") Hastada İlk Soru: "Genel Anestezi Gerçekten Şart mı?"',
      content:
        'Doku tanısı için mediastinoskopi veya VATS planlanan "Unsafe" bir hastada genel anestezi mortalitesi dramatik ölçüde yüksektir. Önce cerrah ve onkolojiyle genel anestezi gerektirmeyen alternatifleri sorgula: Palpabl servikal/supraklaviküler lenf nodu biyopsisi, plevral sıvı sitolojisi, kemik iliği biyopsisi veya lokal anestezi + minimal sedasyonla (yarı oturur pozisyonda!) BT/USG eşliğinde çekirdek iğne biyopsisi. Hayati basıda onkolojiyle genel anestezi öncesi kısa küçültücü tedavi (steroid / RT / kemoterapi) tartışılır.',
    },
    {
      number: 2,
      title: 'Spontan Solunumu Koru — Orta–Yüksek Riskte Kas Gevşetici (NMB) Verme!',
      content:
        'Spontan diyafram kasılması ve negatif intraplevral basınç, kitle altındaki hava yolunu açık tutan en güçlü mekanizmadır. "Uncertain" ve "Unsafe" olgularda indüksiyon sırasında NMB kesinlikle verilmez; uyanık fiberoptik entübasyon (AFOI) veya spontan solunumu koruyan Ketamin / Deksmedetomidin / titre Sevofluran indüksiyonu uygulanır. NMB ancak rijit bronkoskop/tüp ile darlık güvenle geçilip manuel ventilasyon sorunsuz doğrulandıktan sonra (ve tercihen Roküronyum + el altında Sugammadeks 16 mg/kg ile!) düşünülebilir.',
    },
    {
      number: 3,
      title: 'İndüksiyon Öncesi "Kurtarıcı Pozisyonu" Belgele ve Odada Rijit Bronkoskopi Hazır Tut',
      content:
        'Preoperatif vizitte hastaya "Evde hangi pozisyonda uyuyorsunuz / nefesiniz hangi tarafa yatınca açılıyor?" diye sor ve bu "kurtarıcı pozisyonu" (oturur, sağ/sol lateral dekübit veya pron) tüm ekibe ilan et — indüksiyonda hava yolu veya hemodinami çökerse hasta derhal bu pozisyona çevrilir! Ayrıca karina/ana bronş basısında standart ETT yetersiz kalacağından göğüs cerrahisi ve rijit bronkoskopi seti indüksiyon anında odada hazır olmalıdır.',
    },
    {
      number: 4,
      title: 'SVC Sendromunda Alt Ekstremite (Femoral) Damar Yolu — "Unsafe" Olguda Uyanık Femoral ECMO',
      content:
        'SVC basısı varsa üst ekstremiteden verilen indüksiyon ve resüsitasyon ilaçları kalbe gecikmeli veya hiç ulaşmayabilir → indüksiyon öncesi mutlaka alt ekstremitede (femoral veya büyük safen ven) iki geniş çaplı IV yol + arteriyel hat aç (baş 30–45° yukarıda tut, aşırı sıvıyla baş–boyun ödemini artırma!). Pulmoner arter/kalp basısı veya ağır distal karinal darlık varsa "ECMO standby" yetmez → indüksiyon ÖNCESİ uyanık lokal anesteziyle femoral arter ve vene kılavuz tel veya kanül yerleştirilmelidir!',
    },
    {
      number: 5,
      title: 'Kompartımanlara Özgü Gizli Tuzakları Tara: Timoma–MG, Guatr–Trakeomalazi, Arka Mediasten',
      content:
        'Ön mediasten timomasında hastaların %30–50’sinde Miyastenia Gravis vardır (subklinik bile olsa NMB’ye aşırı duyarlılık! → anti-AChR/EMG sorgula, mümkünse NMB’siz veya minimal Roküronyum + Sugammadeks!). Retrosternal guatrda tümör çıkarıldıktan sonra ekstübasyonda ani trakeomalazi çöküşü gelişebilir (ekstübasyon öncesi kaf kaçak testi + FOB ile dinamik kontrol!). Arka mediasten nörojenik kitlede spinal kanal uzanımı ("dumbbell" tümör → torakal/lomber nöraksiyel ✕!) ve paraganglioma (hipertansif katekolamin krizi!) mutlaka dışlanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ventilasyon ve İntratorasik Basınç (AMMS Koruması)',
      direction: 'down',
      target: 'Spontan solunum önceliği · PEEP 0–5 cmH₂O (çöküşte 0!) · Pplato < 25 cmH₂O',
      rationale:
        'Yüksek pozitif basınç ve PEEP, dıştan basılı pulmoner arter/sağ kalp ve SVC’de venöz dönüşü anında keserek kardiyak arreste yol açar.',
    },
    {
      parameter: 'Ön Yük ve Sistemik Perfüzyon (PA / Kalp / Perikart Basısında)',
      direction: 'up',
      target: 'OAB ≥ 65–70 mmHg · Ön yükü koru (alt ekstremite IV’den sıvı + Fenilefrin / Noradrenalin)',
      rationale:
        'Kitle kaynaklı ekstrinsik kalp/PA basısı tamponad benzeri fizyoloji yaratır; ön yük ve SVR kaybı ani hemodinamik çöküşe neden olur.',
    },
    {
      parameter: 'Serebral ve Hava Yolu Venöz Basıncı (SVC Sendromunda)',
      direction: 'down',
      target: 'Baş 30–45° elevasyon · Aşırı sıvıdan kaçın · Alt ekstremiteden ilaç/sıvı ver',
      rationale:
        'Baş yukarı pozisyon baş–boyun ve laringeal venöz ödemi azaltarak hava yolu güvenliğini ve serebral perfüzyonu korur.',
    },
    {
      parameter: 'Ekstübasyon Güvenliği (Retrosternal Guatr / Uzun Süreli Trakeal Basıda)',
      direction: 'stable',
      target: 'Kaf kaçak testi pozitif (> %10–15) · FOB’da trakeomalazi ✕ · TOFR ≥ 0,95',
      rationale:
        'Uzun süreli trakea basısı kıkırdak halkaları yumuşatarak ekstübasyon anında ani dinamik trakeomalazi obstrüksiyonu oluşturabilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Nöromusküler Blokerler (Özellikle Süksinilkolin / Uzun Etkili NMB) — "Uncertain / Unsafe" İndüksiyonda',
        detail:
          'Diyafram tonusunu ve negatif plevral çekimi anında silerek geri dönüşsüz distal hava yolu ve kardiyovasküler çöküş (AMMS) tetikler; Timoma–MG’de ise uzamış felç yapar.',
        alternative: 'Uyanık FOB veya spontan solunumu koruyan Ketamin / Deksmedetomidin / titre Sevofluran indüksiyonu.',
      },
      {
        agent: 'SVC Sendromunda Yalnızca Üst Ekstremite IV Yollarına Güvenmek',
        detail:
          'İlaçlar tıkanık SVC gerisinde göllenir; indüksiyon/vazopresör etkisi gecikir, ardından ani yüksek dozla kalbe boşalıp hipotansiyon/arrest yapabilir.',
        alternative: 'Mutlaka alt ekstremitede (femoral veya büyük safen ven) iki geniş çaplı IV yol + arteriyel hat!',
      },
      {
        agent: 'Hızlı Yüksek Doz Propofol Bolusu (PA / Sağ Kalp / Perikart Basısı Varsa)',
        detail:
          'Hem spontan solunumu hızla söndürür hem de SVR ve ön yükü çökerterek tamponad benzeri kardiyak arrest oluşturur.',
        alternative: 'Spontan solunumu ve hemodinamiyi koruyan titre Ketamin + Deksmedetomidin veya kademeli Sevofluran indüksiyonu.',
      },
      {
        agent: 'Biyopsi Öncesi Onkoloji Onayı Olmadan Ampirik Sistemik Steroid (Lenfoma Şüphesinde)',
        detail:
          'Kısa süreli steroid bile lenfoma hücrelerini hızla lize ederek doku biyopsisini tanısal olmayan (nekrotik) hâle getirebilir; ancak hayati hava yolu/SVC acilinde onkolojiyle ortak kararla verilebilir!',
        alternative: 'Biyopsi öncesi steroid kararını mutlaka hematoloji/onkoloji ile birlikte ver.',
      },
      {
        agent: 'Arka Mediasten "Dumbbell" Tümöründe Spinal Kanal Dışlanmadan Nöraksiyel Blok',
        detail:
          'İntervertebral foramenden epidural alana uzanan tümör dokusuna iğne teması epidural hematom ve akut parapleji yaratır.',
        alternative: 'Torakal/lomber MR ile spinal kanal temizliği doğrulanmadıkça nöraksiyel blok YAPMA!',
      },
    ],
    caution: [
      {
        agent: 'Ağır Sedasyon + Opioidsiz/Kontrolsüz Solunum Depresyonu (Lokal Biyopside)',
        detail:
          'Yüksek riskli hastada lokal anesteziyle biyopsi yapılırken aşırı Midazolam/Fentanil verilmesi genel anesteziye benzer şekilde üst/alt hava yolu tonusunu düşürüp obstrüksiyon yaratabilir → minimal titre Deksmedetomidin veya düşük doz Ketamin kullan!',
      },
      {
        agent: 'Helyum–Oksijen Karışımı (Heliox %70–80 He / %20–30 O₂)',
        detail:
          'Türbülan akımı azaltarak ağır trakeal darlıkta geçici nefes açıcı köprü olabilir; ancak FiO₂ en fazla %20–30 ile sınırlı olduğundan belirgin hipoksemide tek başına yeterli değildir.',
      },
      {
        agent: 'Yüksek FiO₂ (Bleomisin Almış Germ Hücreli Tümör / Hodgkin Lenfoma Hastasında)',
        detail:
          'Preoperatif kemoterapide Bleomisin almış hastada yüksek FiO₂ (> %30) postoperatif akut akciğer hasarı (pulmoner fibrozis) tetikleyebilir → SpO₂ %88–92’yi koruyan en düşük FiO₂’ye hızla in (acil hava yolu krizinde elbette önce yaşam kurtarılır!).',
      },
    ],
    preferred: [
      {
        agent: 'Lokal Anestezi (İnfiltrasyon / Yüzeyel Servikal Blok) — Tanısal Biyopside 1. Tercih',
        detail:
          'Yüksek riskli ("Unsafe") hastada genel anestezi ve AMMS felaketini tamamen baypas eder.',
      },
      {
        agent: 'Deksmedetomidin + Düşük Doz Ketamin (+ Topikal Lidokain ile Uyanık FOB)',
        detail:
          'Spontan solunumu, diyafram tonusunu ve sempatik hemodinamik desteği en iyi koruyan entübasyon ve indüksiyon kombinasyonudur.',
      },
      {
        agent: 'Sugammadeks (16 mg/kg Acil Doz Hazır — Eğer Güvenli Aşamada Roküronyum Kullanıldıysa)',
        detail:
          'Beklenmedik hava yolu çöküşünde kas gevşemesini saniyeler içinde geri döndürüp spontan solunuma dönüş şansı sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Piridostigmin / Antimyastenik Tedavi (Timoma + Miyastenia Gravis Varsa)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM ET (UZMANLA BİREYSELLEŞTİR)',
        timing: 'Ameliyat sabahı normal doz alınır; oral alamayacaksa parenteral Neostigmin/Piridostigmin eşdeğeri planlanır.',
        rationale: 'Kesilmesi bulber/solunumsal miyastenik kriz ve ekstübasyon başarısızlığına yol açar.',
      },
      {
        drugClass: 'Antitiroid İlaçlar + Beta-Bloker (Retrosternal Toksik Guatr Varsa)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM ET (ÖTİROİDİ DOĞRULA)',
        timing: 'Elektif cerrahi öncesi ötiroidi sağlanır ve sabah dozları kesilmez.',
        rationale: 'Kontrolsüz hipertiroidide tiroid fırtınası riskini önler.',
      },
      {
        drugClass: 'Alfa-Bloker (Fenoksibenzamin / Doksazosin — Arka Mediasten Paragangliomasında)',
        action: 'continue',
        actionLabel: 'PRE-OP TAM ALFA BLOKAJ SAĞLA VE DEVAM ET',
        timing: 'En az 10–14 gün önceden alfa blokaj + hacim replasmanı tamamlanmadan cerrahiye alınmaz.',
        rationale: 'Tümör manipülasyonu sırasında katastrofik hipertansif katekolamin krizini önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: '"Unsafe" Mediastinal Kitlede Güncel Kontrastlı Toraks BT, EKO ve Göğüs Cerrahisi / KVC (ECMO) Planı Olmaması',
      decision: 'defer',
      decisionLabel: 'ELEKTİF GİRİŞİMİ ERTELE — MULTİDİSİPLİNER KONSEY YAP',
      detail:
        'Anestezi, göğüs cerrahisi, KVC/perfüzyon ve onkoloji ortak planı (lokal biyopsi vs uyanık ECMO vs pre-op küçültücü tedavi) olmadan indüksiyon yapılmaz.',
    },
    {
      condition: 'Doku Tanısı İçin Planlanan "Unsafe" Kitlede Lokal Anesteziyle Ulaşılabilir Periferik Biyopsi Odağı Varlığı',
      decision: 'defer',
      decisionLabel: 'GENEL ANESTEZİLİ CERRAHİYİ ERTELE — LOKAL BİYOPSİYE YÖNLENDİR',
      detail:
        'Periferik lenf nodu, plevral sıvı veya BT/USG eşliğinde lokal iğne biyopsisiyle tanı alınabilecek hastaya yüksek mortaliteli genel anestezi verilmez.',
    },
    {
      condition: 'İleri Timoma Hastasında Kontrolsüz Miyastenia Gravis veya Retrosternal Guatrda Kontrolsüz Tirotoksikoz',
      decision: 'defer',
      decisionLabel: 'OPTİMİZE EDENE KADAR ERTELE',
      detail:
        'MG’de IVIG/plazmaferez optimizasyonu, tirotoksikozda ötiroidi sağlanmadan elektif rezeksiyon yapılmaz.',
    },
    {
      condition: 'Büyük Kitleye Bağlı Hayat Tehdit Eden Hava Yolu / SVC Basısı (Steroid/RT Duyarlı Lenfoma Şüphesinde)',
      decision: 'individualize',
      decisionLabel: 'ONKOLOJİ İLE PRE-OP KÜÇÜLTÜCÜ TEDAVİYİ TARTIŞ',
      detail:
        'Hayati obstrüksiyonda kısa süreli steroid veya acil radyoterapi tümörü hızla küçülterek genel anesteziyi güvenli hâle getirebilir; patoloji kaybı riski onkolojiyle ortak tartılır.',
    },
    {
      condition: 'Düşük Risk ("Safe") Asemptomatik Mediastinal Kitle (BT Daralma < %50 · PA/SVC/Perikart Normal)',
      decision: 'proceed',
      decisionLabel: 'STANDART DİKKATLİ PROTOKOLLE DEVAM',
      detail:
        'BT kesitleri doğrulandıktan sonra standart güvenli anestezi yaklaşımıyla ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Pozisyonel semptomları ayrıntılı sorgula: Ortopne (kaç yastıkla yatıyor?), sırtüstü yatınca öksürük/stridor/göğüs sıkışması, bayılma/presenkop (PA/kalp basısı!) ve "kurtarıcı pozisyon" (hangi tarafa yatınca veya oturunca rahatlıyor?).',
        'SVC sendromu bulgularını muayene et: Yüz/boyun/göz kapağı ödemi, pletore, boyun ve göğüs duvarında dilate kollateral venler, ses kısıklığı, dil/faringeal ödem ve kafa içi dolgunluk.',
        'Kompartımana göre ek sendromları tara: Timomada pitozis/diplopi/yutma güçlüğü/çabuk yorulma (Miyastenia Gravis!); retrosternal guatrda hipertiroidi ve trakeal deviasyon; arka mediastende nörolojik defisit (spinal kord basısı!) veya paroksismal hipertansiyon (paraganglioma!).',
        'Geçirilmiş kemoterapiyi (özellikle Bleomisin → FiO₂ kısıtlaması! Doksorubisin/Antrasiklin → kardiyotoksisite!) ve radyoterapiyi (boyun/mediasten fibrozisi → zor hava yolu!) mutlaka öğren.',
      ],
      diagnosticsAndLabs: [
        'İnce Kesit Kontrastlı Toraks BT (Anestezist Bizzat İncelemelidir!): Trakea ve ana bronşların en dar kesit alanı (% daralma > %50 kritik eşik!), darlığın tam seviyesi (proksimal mi, karina/ana bronş mu?), PA/SVC/kalp basısı ve plevral/perikardiyal efüzyon.',
        'Transtorasik EKO (Tüm "Uncertain" ve "Unsafe" Olgularda!): PA/sağ ventrikül çıkış yolu basısı, sol atriyum basısı, perikardiyal efüzyon/tamponad ve antrasiklin alanlarda LVEF.',
        'Uyanık Fleksibl Nazofaringolaringoskopi / Bronkoskopi (Seçilmiş Olguda): Dinamik trakeobronkomalazi ve SVC kaynaklı laringeal ödemin doğrudan görülmesi (not: rutin SFT akım-hacim halkası artık tek başına riski öngörmede zayıf kabul edilir; karar BT + klinik + EKO’ya dayanır, ancak PEFR < %40–50 ek uyarıcıdır!).',
        'Hedefli Laboratuvar: Timomada anti-AChR antikoru; guatrda TSH/serbest T4; arka mediastende metanefrinler (şüphe varsa); kemoterapi alanlarda hemogram, böbrek/karaciğer ve kan grubu/cross-match.',
      ],
      optimizationAndConsults: [
        'Zorunlu Multidisipliner Konsey ("Uncertain / Unsafe" Olgularda): Anestezi + Göğüs Cerrahisi + KVC/Perfüzyon (ECMO) + Onkoloji — (1) Genel anestezi olmadan biyopsi mümkün mü? (2) Pre-op küçültücü tedavi gerekir mi? (3) İndüksiyon öncesi uyanık femoral ECMO kanülasyonu yapılacak mı? (4) Rijit bronkoskopi ekibi odada kim?',
        'Perikardiyal efüzyon tamponad yapıyorsa indüksiyon öncesi lokal anesteziyle perikardiyosentez yapılmalıdır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Tercih (Yüksek Riskli Biyopsilerde): Yarı oturur veya kurtarıcı pozisyonda lokal anestezi + minimal titre sedasyon (veya hiç sedasyon olmadan!).',
        'Genel Anestezi Zorunluysa ("Uncertain / Unsafe"): Spontan solunumu koruyan teknik (uyanık fiberoptik entübasyon + baş 30–45° yukarıda veya kurtarıcı pozisyonda indüksiyon) — NMB KESİNLİKLE ✕! İndüksiyon sırasında rijit bronkoskopi + göğüs cerrahisi steril ve hazır, "Unsafe" vakada uyanık femoral V-A ECMO kılavuz telleri/kanülleri yerleşmiş olmalıdır.',
      ],
      monitoringAndAccess: [
        'SVC Sendromu veya Büyük Ön Mediasten Kitlesinde: İndüksiyon öncesi MUTLAKA alt ekstremitede (femoral veya büyük safen ven) iki geniş çaplı IV yol! (Üst ekstremite IV’sine güvenme!)',
        'İndüksiyon öncesi uyanık invaziv arteriyel kateterizasyon (sağ radyal/femoral — innominat arter basısı riski varsa tercihen femoral veya her iki taraf karşılaştırmalı!).',
        'İki ayrı nabız oksimetresi (biri alt ekstremitede/perfüzyon izlemi), sürekli kapnografi, yüksek riskte serebral NIRS ve TEE/POCUS hazırlığı.',
      ],
      airwayManagement: [
        'Karina/distal ana bronş basısında standart ETT tıkanıklığı geçemez → odada farklı çaplarda uzun/spiralli (armored) ETT’ler, mikrolaringeal tüpler, fleksibl FOB VE RİJİT BRONKOSKOPİ seti hazır olmalıdır.',
        'Uyanık FOB ile entübasyonda topikal Lidokain + Deksmedetomidin/düşük doz Ketamin kullan; darlığın distaline tüp ucu yerleştirilebiliyorsa görerek geç (ancak tümörü kanatma/yırtma!).',
        'SVC sendromuna bağlı faringeal/glottik ödem varsa küçük çaplı ETT seç ve travmatik laringoskopiden kaçın.',
      ],
      inductionAndMaintenance: [
        'İndüksiyonu hasta sırtüstü zorlanmadan (baş 30–45° yukarıda veya kurtarıcı pozisyonda) ve spontan solunumu koruyarak (Ketamin + Deksmedetomidin veya kademeli Sevofluran) yap.',
        'Anestezi derinleşirken her aşamada spontan solunumun ve hemodinaminin (arteriyel dalga formu!) stabil kaldığını doğrula; kademeli olarak supin pozisyona indirirken bası gelişirse derhal kurtarıcı pozisyona dön!',
        'Pozitif basınçlı ventilasyon gerekiyorsa önce kısa süreli manuel asiste soluklarla hava yolu direnci ve arteriyel basınç tepkisini test et; ancak sorunsuzsa kontrollü ventilasyona geç.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Spontan solunum sürdürülür veya düşük basınçlı ventilasyon (VT 5–6 mL/kg PBW, düşük PEEP 0–5 cmH₂O, Pplato < 25 cmH₂O) uygulanır; çöküşte PEEP 0 yapılır.',
        'Pozisyon: Tüm ekip hastanın önceden belgelenmiş kurtarıcı pozisyonunu (lateral / pron / oturur) bilir; ameliyat masası hızlı lateral/baş-yukarı eğime hazır tutulur.',
        'Sıvı: PA/sağ kalp basısında ön yükü koru (alt ekstremite IV’den kontrollü bolus); SVC sendromunda aşırı kristalloidle baş–boyun/hava yolu ödemini artırmaktan kaçın.',
      ],
      emergenceAndExtubation: [
        'Kitle Çıkarılmadıysa (Örn. Biyopsi Vakaları): Hava yolu basısı aynen devam etmektedir! Hasta tam uyanık, yarı oturur/kurtarıcı pozisyonda, spontan solunumu tam ve NMB kalıntısı sıfır (TOFR ≥ 0,95) iken ekstübe edilir.',
        'Kitle Çıkarıldıysa (Örn. Büyük Retrosternal Guatr / Uzun Süreli Trakeal Bası): Ekstübasyon öncesi MUTLAKA kaf kaçak testi ve şüphede fleksibl FOB ile dinamik trakeomalazi değerlendirmesi yap! Trakeomalazi veya ağır SVC laringeal ödemi varsa entübe şekilde YBÜ’ye al (IV Deksametazon + baş elevasyonu).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Tüm "Uncertain" ve "Unsafe" hastalar en az 24 saat YBÜ / ara YBÜ’de yarı oturur (30–45°) pozisyonda yakından izlenir! Unutma: Özellikle biyopsi sonrası kitle içi ödem/kanama nedeniyle postoperatif ilk 6–24 saatte gecikmiş hava yolu obstrüksiyonu (post-op AMMS!) gelişebilir!',
        'Timoma rezeksiyonu sonrası Miyastenia Gravis alevlenmesi (miyastenik kriz) ve frenik sinir yaralanması (diyafram elevasyonu) açısından solunum eforu/vital kapasite yakından izlenir.',
      ],
      analgesiaStrategy: [
        'Solunum depresyonu yapmayan multimodal analjezi (Parasetamol, uygun plevradan uzak bloklar veya arka mediasten spinal uzanımı dışlandıysa sternotomi/torakotomide torakal epidural/ESP). Aşırı opioid derin sedasyonla geç hava yolu çöküşünü tetikleyebilir!',
      ],
      delayedComplicationsAndResumeMeds: [
        'Geç Komplikasyon Alarmı: Post-op stridor, ortopne, göğüs dreninden aşırı kanama, şilotoraks (duktus torasikus yaralanması!), frenik/rekürren laringeal sinir felci (vokal kord paralizisi) ve tümör lizis sendromu (lenfomada steroid/kemoterapi başlanınca hiperkalemi, hiperfosfatemi, hipokalsemi, akut böbrek hasarı!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'mm-rescue-position-biopsy',
      title: '“Kurtarıcı Pozisyon” (Rescue Position) ve Genel Anestezisiz Biyopsi Stratejisi',
      badge: 'Altın Kural',
      tone: 'indigo',
      items: [
        'Kurtarıcı Pozisyon Nedir?: Hasta uyanıkken yerçekiminin kitleyi trakea veya pulmoner arterden uzaklaştırdığı en rahat pozisyondur (çoğunlukla oturur, sağ/sol lateral dekübit veya nadiren pron). İndüksiyon öncesi kaydedilir ve ameliyat odasındaki tüm ekibe yüksek sesle duyurulur.',
        'Genel Anestezisiz Tanı Önceliği: Blank & de Souza yaklaşımına göre yüksek riskli ön mediasten kitlesinde ilk hedef, genel anestezi vermeden doku tanısı almaktır: Servikal/supraklaviküler lenf nodu eksizyonu, plevral efüzyon sitolojisi veya yarı oturur pozisyonda lokal anesteziyle BT/USG eşliğinde çekirdek iğne biyopsisi.',
        'Çocuklarda Ekstra Kırılganlık: Pediatrik hastalarda trakeal kıkırdaklar daha yumuşak ve lümen çapı çok küçüktür; ayrıca tam kooperasyon zor olduğundan aşırı sedasyon hızla obstrüksiyon yapar → pediatrik "Unsafe" olgularda onkolojiyle pre-biopsi küçültücü tedavi ve deneyimli pediatrik kalp-damar/ECMO ekibi şarttır.',
      ],
    },
    {
      id: 'mm-svc-lower-iv',
      title: 'SVC Sendromu, Alt Ekstremite Damar Yolu ve Hava Yolu Ödemi',
      badge: 'Vasküler & Hava Yolu',
      tone: 'amber',
      items: [
        'Alt Ekstremite IV Zorunluluğu: SVC basısı olan hastada el/kol venlerinden verilen indüksiyon ilaçları ve acil vazopresörler tıkalı venöz sistemde birikip kalbe ulaşmaz → indüksiyon öncesi mutlaka femoral veya büyük safen venden 2 geniş çaplı IV yol açılır.',
        'Zor Hava Yolu ve Kanama Riski: Kronik venöz konjesyon dil, yumuşak damak, farinks ve larinkste belirgin ödem ve kırılgan venöz pleksuslar yaratır; nazal entübasyondan kaçın, küçük çaplı ETT seç, video laringoskop/FOB ile atravmatik çalış ve başı 30–45° yukarıda tut.',
        'Sıvı Dengesi: Baş–boyun ödemini artırmamak için aşırı kristalloid yüklemesinden kaçın; ancak PA/kalp basısı eşlik ediyorsa ön yükü koruyacak hedefe yönelik sıvı dengesi kur.',
      ],
    },
    {
      id: 'mm-ecmo-readiness',
      title: 'V-A ECMO / CPB Hazırlık Seviyeleri — “Standby” Tuzağı vs Uyanık Kanülasyon',
      badge: 'Hayat Kurtaran Plan',
      tone: 'rose',
      items: [
        '“Arrest Olunca ECMO Kurarız” Yanılgısı: Hava yolu veya kardiyovasküler çöküş geliştiğinde KVC ekibinin çağrılması, örtünme, femoral damar bulma ve kanülasyon en hızlı merkezde bile 15–25 dakika sürer — bu süre geri dönüşsüz hipoksik beyin hasarı için yeterlidir!',
        '3 Seviyeli Hazırlık Modeli: (1) Düşük Risk ("Safe"): ECMO gerekmez. (2) Orta Risk ("Uncertain"): KVC/perfüzyon haberdar, femoral bölge steril hazırlanabilir. (3) Yüksek Risk ("Unsafe" — ağır PA/sağ kalp basısı veya distal karinal/bilateral ana bronş obstrüksiyonu): İndüksiyon ÖNCESİ lokal anestezi altında uyanık femoral arter + femoral ven kılavuz teli veya doğrudan kanülasyonu (ve prime edilmiş V-A ECMO devresi odada hazır)!',
        'Neden V-A (Veno-Arteriyel) ECMO?: V-V ECMO yalnızca oksijenasyon sağlar ama pulmoner arter / sağ kalp basısına bağlı kardiyak çıkım çöküşünü çözemez; mediastinal kitlelerde hem dolaşımı hem oksijenasyonu kurtaran seçenek V-A ECMO (veya CPB)’dir!',
      ],
    },
    {
      id: 'mm-compartment-traps',
      title: 'Kompartımanlara Özgü Gizli Tuzaklar — 4T ve Arka Mediasten',
      badge: 'Ayırıcı Özellikler',
      tone: 'sky',
      items: [
        'Timoma (Ön Mediasten): %30–50 hastada Miyastenia Gravis (MG) bulunur! Asemptomatik/subklinik olguda bile standart doz Roküronyum/Veküronyum derin ve uzamış blok yapar → pre-op anti-AChR antikoru sorgula, mümkünse NMB’siz teknik veya minimal doz + Sugammadeks + post-op miyastenik kriz izlemi!',
        'Retrosternal / İntratorasik Guatr (Ön Mediasten): Trakeal deviasyon/bası nedeniyle zor entübasyon; rezeksiyon sonrası ise kıkırdak erimesine bağlı ani ekstübasyon sonrası TRAKEOMALAZİ (ekstübasyon öncesi kaf kaçak testi + FOB kontrolü!) ve rekürren laringeal sinir hasarı/hipokalsemi riski.',
        'Lenfoma ve Germ Hücreli Tümör (Ön Mediasten): Biyopsi öncesi onkoloji onayı olmadan steroid verilmesi patolojiyi silebilir; kemoterapi sonrası vakalarda Bleomisin (FiO₂ kısıtlaması!) ve Antrasiklin (kardiyomiyopati!) toksisitesi ile tedavi sonrası tümör lizis sendromu taranmalıdır.',
        'Arka Mediasten (Nörojenik Tümörler): İntervertebral foramenden spinal kanala uzanan "dumbbell" tümörlerde nöraksiyel anestezi KESİNLİKLE YASAKTIR (epidural hematom / parapleji!); paraganglioma şüphesinde ise feokromositoma gibi 10–14 gün pre-op alfa blokaj yapılmadan cerrahiye alınmaz.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut Mediastinal Kitle Sendromu (AMMS) — Hava Yolu ve/veya Kardiyovasküler Çöküş',
    subtitle: 'İndüksiyon veya Pozisyon Değişimiyle Ani Ventile Edememe + Desatürasyon ve/veya Refrakter Obstrüktif Şok',
    triggers: [
      'Sırtüstü pozisyona geçiş, kas gevşetici (NMB) uygulanması veya derin genel anesteziyle spontan solunum kaybı',
      'Pozitif basınçlı ventilasyon / yüksek PEEP ile dıştan basılı pulmoner arter / sağ kalp dolumunun kesilmesi',
      'Kitle içi kanama, biyopsi manipülasyonu veya ekstübasyon sonrası trakeomalazi çöküşü',
    ],
    recognition: [
      'Hava Yolu Çöküşü: Ani yüksek tepe basınçları, tidal volüm/EtCO₂ kaybı, standart ETT içinde tıkanıklık olmamasına rağmen ventile edememe ve hızla düşen SpO₂ (distal karina/ana bronş kapanması!).',
      'Kardiyovasküler Çöküş: Ani derin hipotansiyon, EtCO₂’de keskin düşüş, taşikardi/bradikardi, arteriyel nabız basıncı kaybı ve vazopresörlere yanıtsız obstrüktif şok / PEA arresti!',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR VE KURTARICI POZİSYONA ÇEVİR: FiO₂ %100 yap, göğüs cerrahisi + KVC/ECMO ekibini derhal çağır ve hastayı saniyeler içinde önceden belirlenmiş KURTARICI POZİSYONA (lateral dekübit, oturur veya pron!) çevir — bu tek manevra kitleyi trakea ve pulmoner arterden uzaklaştırabilir!',
      '2. HAVA YOLU ÇÖKÜŞÜYSE — DİSTALİ GEÇ VE SPONTAN SOLUNUMA DÖN: ETT’yi dikkatlice karina/ana bronşa doğru ilerletmeyi dene; yanıt yoksa GÖĞÜS CERRAHİSİ DERHAL RİJİT BRONKOSKOPİ ile darlığın distaline geçip ventilasyonu sağlasın! Roküronyum verildiyse Sugammadeks 16 mg/kg IV ile spontan solunuma hızla dön (derin anesteziyi hafiflet!).',
      '3. KARDİYOVASKÜLER ÇÖKÜŞSE — PEEP 0 + ALT EKSTREMİTEDEN RESÜSİTASYON: PEEP’i 0 cmH₂O’ya indir, hava yolu basınçlarını minimuma çek, ALT EKSTREMİTE IV yolundan hızlı kristalloid bolusu + Fenilefrin / Noradrenalin / Adrenalin ver!',
      '4. MEKANİK KİTLE ELEVASYONU VE ACİL V-A ECMO: Pozisyon ve rijit bronkoskopiyle düzelmeyen refrakter şok veya hipoksemide önceden hazır femoral hatlardan DERHAL V-A ECMO / CPB başlat (veya cerrah açık sternotomi/ekartörle kitleyi fiziksel olarak yukarı kaldırarak büyük damar basısını kaldırır!).',
      '5. STABİLİZASYON SONRASI: Cerrahiyi durdur/kısalt; hasta entübe ve baş 30–45° yukarıda (veya kurtarıcı pozisyonda) YBÜ’ye transfer edilir.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-obstruction',
    portalEmergencyLabel: 'Hava Yolu Obstrüksiyonu Acil Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'İnce kesit kontrastlı Toraks BT bizzat incelendi: Trakea/ana bronş daralması (< %50 vs > %50), seviye (proksimal vs karina), PA/kalp/SVC basısı ve perikart sıvısı belgelendi.',
    'Blank / Erdös–Tzanova risk sınıfı (Safe / Uncertain / Unsafe) belirlendi; "Unsafe" olguda genel anestezisiz lokal biyopsi veya pre-op küçültücü tedavi sorgulandı.',
    'Hastanın "kurtarıcı pozisyonu" (oturur / lateral / pron) pre-op kaydedildi ve ameliyathane ekibine duyuruldu.',
    'SVC sendromu veya büyük kitlede alt ekstremitede (femoral / safen) iki geniş çaplı IV yol + uyanık arteriyel hat açıldı.',
    '"Uncertain / Unsafe" olguda NMB plan dışı bırakıldı (spontan solunum koruması); odada FOB + rijit bronkoskopi + göğüs cerrahisi hazır.',
    '"Unsafe" PA/kalp veya ağır distal karinal basıda indüksiyon öncesi uyanık femoral V-A ECMO / CPB kılavuz teli veya kanülasyonu tamamlandı.',
    'Kompartıman tuzakları tarandı: Timoma (Miyastenia Gravis), retrosternal guatr (trakeomalazi/tiroid), kemoterapi (Bleomisin/Antrasiklin) ve arka mediasten (dumbbell/paraganglioma).',
  ],
  contextualLinks: [
    {
      label: 'Santral Hava Yolu Obstrüksiyonu (Rijit Bronkoskopi & Distal Darlık)',
      href: '#arac=comorbidities&sub=central-airway-obstruction',
      badge: 'Hava Yolu',
    },
    {
      label: 'Miyastenia Gravis (Timoma %30–50 Birlikteliği & NMB Duyarlılığı)',
      href: '#arac=comorbidities&sub=myasthenia-gravis',
      badge: 'Öksüz · Nöromusküler',
    },
    {
      label: 'Hava Yolu Obstrüksiyonu — Acil Kriz Protokolü',
      href: '#arac=emergencies&sub=airway-obstruction',
      badge: 'Acil Kriz',
    },
    {
      label: 'Hava Yolu Krizi (CICO — Acil Protokol)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Pnömomediastinum (Mediastinal Tamponad & Hava Yolu Basısı)',
      href: '#arac=comorbidities&sub=pneumomediastinum',
      badge: 'Komorbidite',
    },
    {
      label: 'Pulmoner Hipertansiyon (Sağ Ventrikül Çıkış Yolu & PA Basısı)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
    {
      label: 'Plevral Efüzyonlar (Malign Efüzyon & Pre-op Drenaj)',
      href: '#arac=comorbidities&sub=pleural-effusion',
      badge: 'Komorbidite',
    },
    {
      label: 'Preoperatif Pulmoner Risk & Solunum Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-op Modül',
    },
    {
      label: 'Ketamin (Spontan Solunum & Hemodinami Koruma)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
    {
      label: 'Deksmedetomidin (Uyanık FOB Sedasyonu)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks (16 mg/kg Acil NMB Döndürme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Blank RS, de Souza DG. Anesthetic management of patients with an anterior mediastinal mass: continuing professional development. Can J Anaesth. 2011;58(9):853-867.',
      type: 'guideline',
      note: 'Ön mediasten kitlelerinde risk katmanlaması, genel anestezisiz biyopsi önceliği, kurtarıcı pozisyon, alt ekstremite IV ve pre-indüksiyon ECMO/CPB planlaması.',
    },
    {
      citation:
        'Erdös G, Tzanova I. Perioperative anaesthetic management of mediastinal mass in adults. Eur J Anaesthesiol. 2009;26(8):627-632.',
      type: 'guideline',
      note: 'Klasik Safe / Uncertain / Unsafe erişkin risk sınıflaması ve spontan solunum koruması.',
    },
    {
      citation:
        'Tan JC, Lin PS, He LX, et al. Anesthetic management of patients undergoing mediastinal mass surgery: risk stratification, airway and ECMO strategies (Review) & Stricker PA, et al. Pediatric anterior mediastinal mass management. Paediatr Anaesth. 2010.',
      type: 'guideline',
      note: 'Erişkin ve pediatrik AMMS’de uyanık femoral V-A ECMO hazırlığı, rijit bronkoskopi ve postoperatif gecikmiş hava yolu obstrüksiyonu.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Anterior Mediastinal Masses, Superior Vena Cava Syndrome & Thoracic Anesthesia.',
      type: 'textbook',
      note: 'SVC sendromu hemodinamisi, Timoma–Miyastenia Gravis ilişkisi, retrosternal guatrda trakeomalazi ve arka mediasten nörojenik tümörleri.',
    },
  ],
};
