import { ComorbidityDefinition } from '../../types/comorbidities';

export const cardiacTamponade: ComorbidityDefinition = {
  id: 'cardiac-tamponade',
  name: 'Kardiyak Tamponad (Akut, Subakut, Düşük Basınçlı & Bölgesel Post-Kardiyotomi)',
  englishName:
    'Cardiac Tamponade (Acute, Subacute, Low-Pressure & Regional Post-Cardiotomy) — “Full, Fast, Tight”, Spontaneous Ventilation Preservation, Awake Pericardiocentesis, ESC Triage Score, Type A Dissection Exception & Pericardial Decompression Syndrome',
  shortCode: 'Kardiyak Tamponad',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['solunum'],
  isOrphan: false,
  aliases: [
    'Kardiyak Tamponad',
    'Kalp Tamponadı',
    'Perikardiyal Tamponad',
    'Cardiac Tamponade',
    'Pericardial Effusion',
    'Perikardiyal Efüzyon',
    'Hemoperikardiyum',
    'Beck Triadı',
    'Pulsus Paradoksus',
    'Elektriksel Alternans',
    'Swinging Heart',
    'Full Fast Tight',
    'Düşük Basınçlı Tamponad',
    'Low-Pressure Tamponade',
    'Bölgesel Tamponad',
    'Post-Kardiyotomi Tamponadı',
    'Perikardiyosentez',
    'Perikardiyal Pencere',
    'Perikardiyal Dekompresyon Sendromu',
    'PDS',
    'Efüzif-Konstriktif Perikardit',
  ],
  tags: [
    { label: 'Altın Kural: “Dolu, Hızlı, Sıkı” + SPONTAN SOLUNUMU KORU! (Propofol + PPV = Ani PEA Arrest!)', tone: 'rose' },
    { label: '1. Hamle: Lokal Uyanık Perikardiyosentez (Tip A Diseksiyon Hariç!) · GA Şartsa “Prep & Drape Awake”', tone: 'amber' },
    { label: 'Ketamin (0,5–1 mg/kg) · PEEP = 0 · Beta-Bloker / Spinal / Diüretik ✕ · Drenaj Sonrası Rebound HT & PDS!', tone: 'indigo' },
    { label: '4 Fenotip: Akut · Subakut · Düşük Basınçlı · Post-Kardiyotomi (TEE!) · ESC Tamponad Triyaj Skoru', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESC Perikardiyal Hastalıklar Kılavuzları (2015 / 2025) · Stoelting’s 8e · Miller’s 10e · Kaplan’s Cardiac Anesthesia',
  summary:
    'Kardiyak Tamponad, perikard kesesi içinde biriken sıvı, kan veya pıhtının kalp boşluklarını dıştan sıkıştırarak diyastolik doluşu mekanik olarak engellediği ve anestezi indüksiyonunda en yüksek ani kardiyak arrest (PEA) riskini taşıyan kardiyovasküler acildir. Basınç-hacim eğrisinin dik doğası nedeniyle akut kanamada (travma, Tip A diseksiyon, kateter/lead perforasyonu, post-Mİ rüptür) yalnızca 150–250 mL kan ölümcül olurken, kronik efüzyonda (malignite, üremi, tüberküloz) 1–2 L sıvı birikebilir. Sıkışmış kalpte atım hacmi sabit ve çok düşüktür; hasta hayatta kalmak için üç mekanizmaya tutunur: yüksek venöz doluş basıncı (Dolu), maksimal sempatik taşikardi/kontraktilite (Hızlı), yüksek SVR (Sıkı) ve negatif intratorasik basınç üreten SPONTAN SOLUNUM. Drenaj öncesi standart genel anestezi (Propofol + kas gevşetici + pozitif basınçlı ventilasyon/PEEP) bu destekleri aynı saniyede silerek refrakter PEA arresti oluşturur! Yönetimin beş sarsılmaz kuralı vardır: (1) Tip A aort diseksiyonu ve loküle pıhtılı post-kardiyotomi tamponadı DIŞINDA 1. seçenek lokal anesteziyle uyanık EKO-kılavuzlu perikardiyosentezdir (ilk 50–100 mL hemodinamiyi anında kurtarır); (2) Cerrahi pencere/sternotomi için GA şartsa "prep & drape awake" + indüksiyon öncesi arter hattı + 2 kalın IV + spontan solunumu koruyan Ketamin (0,5–1 mg/kg) + PEEP = 0 cmH₂O; (3) Düşük basınçlı (hipovolemik) ve bölgesel post-kardiyotomi tamponadında klasik Beck triadı/pulsus paradoksus bulunmayabileceğini (tanıda TEE!) bilmek; (4) Drenaj anında ani rebound hipertansiyona karşı vazopresörleri saniyeler içinde kapatmak; (5) Büyük kronik efüzyonda kademeli boşaltmayla (< 500–1000 mL) ölümcül Perikardiyal Dekompresyon Sendromunu (PDS) önlemek ve drenaj sonrası CVP yüksek kalıyorsa Efüzif-Konstriktif Perikardit (ECP) tanımaktır.',
  redFlagBanner: {
    title: 'KARDİYAK TAMPONAD 5 MUTLAK GÜVENLİK KURALI — SPONTAN SOLUNUM, UYANIK DRENAJ, TİP A DİSEKSİYON İSTİSNASI, REBOUND HT VE PDS',
    message:
      '1) DRENAJ ÖNCESİ STANDART PROPOFOL İNDÜKSİYONU + KAS GEVŞETİCİ + POZİTİF BASINÇLI VENTİLASYON (PPV/PEEP) VEYA SPİNAL ANESTEZİ VENÖZ DÖNÜŞÜ VE SEMPATİK TONUSU ANINDA YOK EDEREK REFRAKTER PEA KARDİYAK ARRESTİ YAPAR! 2) 1. SEÇENEK: LOKAL ANESTEZİYLE UYANIK PERİKARDİYOSENTEZ (İLK 50–100 mL BOŞALTILINCA RİSK ANINDA DÜŞER!) — İKİ MUTLAK İSTİSNA: TİP A AORT DİSEKSİYONU (RÜPTÜR RİSKİ → DOĞRUDAN ACİL KVC!) VE LOKÜLE PIHTILI POST-KARDİYOTOMİ TAMPONADI (ACİL RE-EKSPLORASYON!). 3) GENEL ANESTEZİ ŞARTSA: HASTA UYANIKKEN STERİL BOYAMA + ÖRTME + CERRAH NEŞTER ELİNDE HAZIR (“PREP & DRAPE AWAKE”), İNDÜKSİYON ÖNCESİ ARTER HATTI + HAZIR NORADRENALİN/EPİNEFRİN + SPONTAN SOLUNUMU KORUYAN KETAMİN (0,5–1 mg/kg) + PEEP = 0 cmH₂O! 4) ALTIN MANTRA: “DOLU, HIZLI, SIKI” — BETA-BLOKER, VERAPAMİL/DİLTİAZEM, NİTROGLİSERİN VE FUROSEMİD (JVD SIVI FAZLALIĞI DEĞİL MEKANİK TIKANIKLIKTIR!) KESİNLİKLE YASAKTIR! 5) PERİKARD AÇILDIĞI SANİYEDE ANİ REBOUND HİPERTANSİYONA VE BÜYÜK KRONİK EFÜZYONDA HIZLI BOŞALTMAYA BAĞLI PERİKARDİYAL DEKOMPRESYON SENDROMUNA (PDS) HAZIR OL!',
  },
  cockpitHighlights: [
    {
      label: 'Tamponad Mantrası',
      value: 'Dolu · Hızlı · Sıkı + Spontan!',
      detail: 'Preload ↑ · KH 80–110/dk (BB ✕!) · SVR ↑ · Spontan solunum / PEEP = 0! Propofol + PPV = ani PEA arresti!',
      tone: 'rose',
    },
    {
      label: '1. Hamle & İstisnalar',
      value: 'Uyanık Lokal Drenaj (Tip A ✕!)',
      detail: 'İlk 50–100 mL hayat kurtarır! Tip A diseksiyon & pıhtılı post-kardiyotomi hariç. GA şartsa “Prep & Drape Awake” + Ketamin!',
      tone: 'amber',
    },
    {
      label: 'Atipik Fenotipler',
      value: 'Düşük Basınçlı & Loküle (TEE!)',
      detail: 'Hipovolemik hastada JVD/Beck yok! Kalp cerrahisi sonrası loküle LA/RV pıhtısında TTE normal olabilir → TEE ile tanı!',
      tone: 'indigo',
    },
    {
      label: 'Drenaj Sonrası 3 Tuzak',
      value: 'Rebound HT · PDS · ECP (CVP ↑)',
      detail: 'Vazopresörü anında kes! Büyük efüzyonu kademeli boşalt (< 500–1000 mL → PDS önle!). CVP ≥ 10 kalırsa ECP düşün!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Perikard Basınç-Hacim Eğrisi ("Son Damla Fenomeni"): Fibröz perikard ani gerilmeye dirençlidir. Akut kanamada (travma, Tip A diseksiyon, kateter/pacemaker perforasyonu, post-Mİ serbest duvar rüptürü) yalnızca 150–250 mL kan perikard içi basıncı dik eğride kritik eşiğe fırlatıp ölümcül şok yaratır — aynı nedenle ilk 50–100 mL’nin boşaltılması basıncı eğrinin altına çekerek hemodinamiyi saniyeler içinde düzeltir! Kronik birikimde (malignite, üremi, TB) perikard esneyerek 1–2 L sıvıyı barındırabilir ancak kritik eşik aşılınca ani kollaps başlar.',
    'Diyastolik Basınç Eşitlenmesi, Pulsus Paradoksus & EKO Kriterleri: Perikard basıncı yükselince sağ atriyum (RA), sağ ventrikül (RV), pulmoner kapiller kama (PAWP) ve sol ventrikül (LV) diyastolik basınçları eşitlenir (~15–25 mmHg). İnspiryumda negatif intratorasik basınç sağ kalbe kan çekerken sıkı kese içinde interventriküler septum sola itilir ve LV doluşu azalır → inspiryumda sistolik kan basıncı > 10 mmHg düşer (pulsus paradoksus!). EKO’da en erken bulgu RA sistolik kollapsı (en duyarlı), en spesifik bulgu RV erken diyastolik kollapsıdır; ayrıca solunumsal kollapsı kaybolmuş pletorik VCI ve mitral (> %25) / triküspit (> %40) akımda solunumsal değişkenlik görülür.',
    'Pozitif Basınçlı Ventilasyon (PPV) & PEEP Neden Anında PEA Arresti Yapar?: Spontan inspiryumda oluşan negatif intratorasik basınç, kanı ekstratorasik venlerden sıkışmış sağ kalbe doğru çeken hayati pompadır. Kas gevşetici verilip pozitif basınçlı ventilasyona (özellikle PEEP ile) geçildiğinde intratorasik basınç pozitife döner, transmural doluş basıncı sıfırlanır, kalp boş kasılarak saniyeler içinde nabızsız elektriksel aktivite (PEA) arrestine girer!',
    'Düşük Basınçlı (Low-Pressure / Occult) Tamponad: Hipovolemik, kanamalı, diyaliz sonrası veya agresif diüretik almış hastalarda intrakardiyak doluş basınçları düşük olduğundan perikard basıncı yalnızca 6–12 mmHg olsa bile kalp boşlukları kollabe olur! Bu hastalarda klasik Beck triadı ve yüksek JVD YOKTUR — tanı EKO ile konur ve dikkatli 250–500 mL sıvı bolusu ya hemodinamiyi geçici düzeltir ya da gizli tamponad basınç eşitlenmesini aşikar hale getirir.',
    'Bölgesel (Loküle) Post-Kardiyotomi Tamponadı: Kalp cerrahisi sonrası ilk saatlerde/günlerde cerrahi yapışıklıklar nedeniyle pıhtı tek bir boşluğa (özellikle sol atriyum, sağ atriyum veya RV serbest duvarına) lokalize bası yapar. Klasik Beck triadı, diyastolik basınç eşitlenmesi ve pulsus paradoksus genellikle YOKTUR, transtorasik EKO (TTE) dren/bandaj/hava nedeniyle yalancı negatif olabilir → açıklanamayan düşük debi + yüksek vazopresör ihtiyacında kesin tanı TRANSÖZOFAGEAL EKO (TEE) ile konur ve tedavisi perkütan iğne değil ACİL CERRAHİ RE-EKSPLORASYONDUR!',
    'Perikardiyal Dekompresyon Sendromu (PDS) & Efüzif-Konstriktif Perikardit (ECP): Büyük kronik efüzyonların (> 1 L) dakikalar içinde tamamen boşaltılması sonrası %1–5 oranında gelişen paradoksal akut LV/RV yetmezliği ve fulminan pulmoner ödem tablosuna PDS denir (ani RV preload artışı + sempatik çekilme + miyokard sersemlemesi). Öte yandan perikard sıvısı boşaldıktan sonra RA/CVP basıncı > %50 düşmüyorsa veya ≥ 10 mmHg kalıyorsa visseral perikard da sertleşmiştir — tanı Efüzif-Konstriktif Perikardittir (ECP)!',
  ],
  severityClassification: {
    title: 'Kardiyak Tamponad 4 Klinik Fenotipi ve Anestezi Stratejisi',
    rows: [
      {
        stage: 'Akut / Cerrahi Tamponad (Travma · Tip A Diseksiyon · Kateter Perforasyonu · Post-Mİ Rüptür)',
        criteria:
          '150–250 mL kan ile ani şok, Beck triadı (SKB < 90, JVD ↑, derinden kalp sesleri), taşikardi (> 110/dk), oligüri, hızla PEA’ya gidiş.',
        anestheticImplication:
          'Tip A aort diseksiyonu ise perikardiyosentez YASAK → doğrudan acil KVC sternotomi! Travma/kateter perforasyonunda uyanık drenaj veya "prep & drape awake" + arter hattı + Ketamin + 2 kalın IV + kan ürünleri + KPB hazır!',
      },
      {
        stage: 'Subakut / Kronik Tamponad (Malignite · Üremi · Tüberküloz · İdiyopatik)',
        criteria:
          'Büyük efüzyon (> 20 mm, 500–2000 mL), dispne/ortopne, EKO’da RA/RV kollapsı ve "swinging heart", EKG’de düşük voltaj / elektriksel alternans.',
        anestheticImplication:
          '1. Seçenek: Lokal anestezi + minimal Ketamin ile uyanık EKO-kılavuzlu perikardiyosentez! PDS’yi önlemek için ilk aşamada 300–500 mL (en fazla < 1000 mL) kademeli boşalt, ardından kalıcı cerrahi pencere planla.',
      },
      {
        stage: 'Düşük Basınçlı (Low-Pressure / Occult) Tamponad',
        criteria:
          'Hipovolemi, diyaliz, diürez veya kanama zemininde CVP normal/düşük (6–12 mmHg); JVD ve Beck triadı YOK; EKO’da RV diyastolik kollapsı VAR!',
        anestheticImplication:
          'Aldatıcı görünüm! Anestezi indüksiyonu gizli tamponadı saniyeler içinde PEA arrestine çevirir → 250–500 mL dengeli kristaloid köprüsü + lokal uyanık drenaj veya "Dolu-Hızlı-Sıkı" Ketamin GA.',
      },
      {
        stage: 'Bölgesel (Loküle) Post-Kardiyotomi Tamponadı',
        criteria:
          'Kalp cerrahisi sonrası pıhtı basısı (LA/RA/RV), dirençli düşük kardiyak debi, yükselen laktat, dren çıktısının aniden durması; TTE sıkça yetersiz → TEE tanısal!',
        anestheticImplication:
          'Perkütan perikardiyosentez pıhtıyı boşaltamaz ve etkisizdir! Acil cerrahi re-sternotomi ("prep & drape awake" veya YBÜ’de yatak başı acil sternotomi), kan ürünleri + Epinefrin/Noradrenalin + TEE rehberliği.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1. Seçenek Lokal Anesteziyle Uyanık Perikardiyosentezdir (İki İstisna: Tip A Diseksiyon & Loküle Pıhtı)',
      content:
        'Unstabil veya ağır tamponad hastasını drenaj öncesi genel anesteziyle entübe etmek son çare olmalıdır. USG/EKO kılavuzluğunda lokal infiltrasyon (+ gerekiyorsa minimal 10–20 mg IV Ketamin) ile ilk 50–100 mL sıvının boşaltılması basınç-hacim eğrisinde dramatik rahatlama sağlar; bundan sonra kalıcı perikardiyal pencere için genel anestezi güvenle verilebilir. Yalnızca Tip A aort diseksiyonu ve loküle pıhtılı post-kardiyotomi tamponadı doğrudan acil KVC ameliyathanesine gider.',
    },
    {
      number: 2,
      title: 'GA Zorunluysa “Prep and Drape Awake” — Cerrah Neşter Elinde Hazırken İndüksiyon Yap',
      content:
        'Hasta uyanık ve spontan solurken invaziv arter hattı takılır, 2 kalın IV (14–16 G) açılır, Noradrenalin/Epinefrin infüzyonu hazırlanır, subksifoid/göğüs bölgesi steril boyanıp örtülür ve cerrah neşter elinde bekler. İndüksiyon anında hemodinami çökerse cerrah saniyeler içinde perikardı açıp basıncı boşaltabilmelidir.',
    },
    {
      number: 3,
      title: '“Dolu, Hızlı, Sıkı” (Full, Fast, Tight) + Spontan Solunumun Korunması',
      content:
        'Preload’ı koru (hipovolemik/düşük SKB hastada kontrollü 250–500 mL dengeli kristaloid — ancak yüksek CVP’li normotansif hastada aşırı litrelik sıvı yükleme!), kalp hızını 80–110/dk yüksek-normal tut (bradikardi = arrest; Beta-bloker ve diüretik KESİNLİKLE YASAK!), afterload’ı koru (Noradrenalin/Epinefrin) ve perikard açılana dek SPONTAN SOLUNUMU koru!',
    },
    {
      number: 4,
      title: 'İndüksiyonda 1. Seçenek İlaç Ketamin (0,5–1 mg/kg) — Propofol, Yüksek Spinal ve PEEP Yasak!',
      content:
        'Ketamin endojen sempatik tonusu (KH + SVR + kontraktilite) ve spontan solunumu koruyan tek indüksiyon ajanıdır (not: uzun süreli derin şokta katekolamin depoları tükenmiş hastada Ketamin’in doğrudan hafif miyokard depresanı etkisi çıkabileceğinden 0,25–0,5 mg/kg yavaş titre + eş zamanlı Noradrenalin/Epinefrin infüzyonuyla verilir!). Propofol bolusu, yüksek MAK volatil, yüksek spinal ve PEEP (> 0 cmH₂O) ani PEA arresti yapar.',
    },
    {
      number: 5,
      title: 'PPV Zorunluysa En Düşük Hava Yolu Basıncı ve SIFIR PEEP (0 cmH₂O)',
      content:
        'Tamponad açılmadan mekanik ventilasyon kaçınılmazsa düşük tidal volüm (5–6 mL/kg PBW), PEEP = 0 cmH₂O, kısa inspiryum süresi ve minimum tepe/plato basıncı uygulanır; cerrah perikardı açtığı anda normal akciğer koruyucu ventilasyona geçilir.',
    },
    {
      number: 6,
      title: 'Perikard Açıldığı Saniyede Rebound HT’yi Yakala · Büyük Efüzyonda PDS’yi Önle · ECP’yi Kontrol Et!',
      content:
        'Sıkışma kalktığı saniyede yüksek endojen katekolaminler + aktif vazopresör infüzyonu aniden > 200 mmHg rebound hipertansiyon (travma/diseksiyonda sütür patlaması!) yaratır → vazopresörü anında kapatmaya ve anestezi derinliğini artırmaya hazır ol! Büyük kronik efüzyonlarda (> 1 L) ilk seansta < 500–1000 mL kademeli drenajla Perikardiyal Dekompresyon Sendromunu (PDS) önle; drenaj sonrası CVP ≥ 10 mmHg kalırsa Efüzif-Konstriktif Perikardit (ECP) not et.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'up',
      target: '80–110/dk (yüksek-normal sinüs taşikardisini drenaja kadar KORU!)',
      rationale: 'Sabit-düşük atım hacimli sıkışmış kalpte kardiyak debi doğrudan kalp hızına bağımlıdır; bradikardi veya β-bloker anında PEA arresti yapar!',
    },
    {
      parameter: 'Preload (Önyük)',
      direction: 'up',
      target: 'Dolu / Kontrollü 250–500 mL dengeli kristaloid (özellikle SKB < 100 veya düşük basınçlı tamponadda)',
      rationale: 'Perikard içi basıncı aşıp sağ kalbi doldurmak için yüksek venöz basınç gerekir (normotansif/CVP > 15–20 hastada aşırı > 1 L sıvı yükü RV duvar gerilimini artırabilir — kontrollü uygula!).',
    },
    {
      parameter: 'Afterload (SVR / MAP)',
      direction: 'up',
      target: 'Yüksek-normal SVR · MAP ≥ 65–75 mmHg (Noradrenalin/Epinefrin hazır; drenaj açılınca DERHAL azalt!)',
      rationale: 'Vazodilatasyon koroner perfüzyonu saniyeler içinde sıfırlar; perikard açıldığında ise vazopresör devam ederse şiddetli rebound hipertansiyon gelişir.',
    },
    {
      parameter: 'İntratorasik Basınç & Ventilasyon',
      direction: 'down',
      target: 'Drenaj öncesi SPONTAN SOLUNUM · PPV kaçınılmazsa PEEP = 0 cmH₂O, VT 5–6 mL/kg, minimum Ppeak',
      rationale: 'Spontan inspiryumdaki negatif intratorasik basınç venöz dönüşün motorudur; PPV ve PEEP sağ kalp doluşunu keserek ani PEA arresti oluşturur.',
    },
    {
      parameter: 'Kontraktilite',
      direction: 'up',
      target: 'Endojen sempatik tonusu koru; şokta düşük doz Epinefrin / Dobutamin / İzoproterenol hazır',
      rationale: 'Drenaj gerçekleşene dek yüksek kontraktilite ve kronotropi kritik organ perfüzyonunu sürdürür.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Standart Propofol İndüksiyonu ve Yüksek MAK Volatil Anestezikler (Drenaj Öncesi)',
        detail: 'Sempatik tonusu, SVR’yi, venöz dönüşü ve spontan solunumu aynı saniyede yıkarak refrakter PEA kardiyak arrestine yol açar.',
        alternative: 'Lokal anesteziyle uyanık perikardiyosentez; GA zorunluysa düşük doz Ketamin (0,5–1 mg/kg) + spontan solunum',
      },
      {
        agent: 'Beta-Blokerler, Verapamil, Diltiazem, Deksmedetomidin ve Yüksek Doz Opioidler (Drenaj Öncesi)',
        detail: 'Hayat kurtaran kompansatuvar taşikardiyi (80–110/dk) kırarak sabit atım hacimli kalpte anında şok ve arrest oluşturur.',
        alternative: 'Drenaj açılana kadar taşikardiyi ASLA tedavi etme! Bradikardi gelişirse Atropin / Epinefrin / İzoproterenol',
      },
      {
        agent: 'Tek-Doz Spinal veya Yüksek Epidural Anestezi',
        detail: 'Ani sempatoliz + venodilatasyon preload ve SVR’yi siler → saniyeler içinde ölümcül kardiyak arrest!',
        alternative: 'Lokal infiltrasyon + minimal Ketamin sedasyonu (uyanık drenaj) veya "prep & drape awake" Ketamin GA',
      },
      {
        agent: 'Diüretikler (Furosemid) ve Vazodilatörler (Nitrogliserin, Sodyum Nitroprussid) — Drenaj Öncesi!',
        detail: 'Tamponaddaki yüksek JVD sıvı fazlalığı değil mekanik tıkanıklıktır! Diüretik veya Nitrogliserin vermek preload’ı yok ederek saniyeler içinde kardiyak arrest yapar.',
        alternative: 'Tek gerçek tedavi mekanik drenajdır; geçici köprüde kontrollü 250–500 mL sıvı + Noradrenalin/Epinefrin',
      },
      {
        agent: 'Yüksek PEEP ve Agresif Pozitif Basınçlı Ventilasyon (Drenaj Öncesi)',
        detail: 'Pozitif intratorasik basınç sistemik venöz dönüşü sıfırlar ve sıkışmış sağ kalbi tamamen boşaltır.',
        alternative: 'Spontan solunumu koru; entübasyon kaçınılmazsa PEEP = 0 cmH₂O ve minimum hava yolu basıncı',
      },
    ],
    caution: [
      {
        agent: 'Ketamin (Uzamış Derin Şokta Katekolamin Deposu Tükenmiş Hastada)',
        detail: 'Tamponadda 1. seçenek olsa da aşırı katekolamin tükenmiş ekstremis şokta doğrudan hafif miyokard depresanı etki gösterebilir.',
        alternative: '0,25–0,5 mg/kg yavaş titre + eş zamanlı aktif Noradrenalin veya Epinefrin infüzyonu',
      },
      {
        agent: 'Etomidat (Drenaj Öncesi)',
        detail: 'Vazodilatasyon yapmaz ancak Ketamin’in sempatomimetik ve spontan solunum koruma desteğini sunmaz; apne oluşturup PPV gereksinimi doğurabilir.',
        alternative: 'Tamponadda 1. seçenek Ketamin; Etomidat yalnızca cerrah neşter elinde ve eş zamanlı vazopresör infüzyonuyla',
      },
      {
        agent: 'Hızlı Büyük Hacimli Perikardiyal Drenaj (> 500–1000 mL Kronik Efüzyonda)',
        detail: 'Paradoksal akut ventriküler yetmezlik ve fulminan pulmoner ödem (Perikardiyal Dekompresyon Sendromu — PDS, %1–5) riski taşır.',
        alternative: 'İlk aşamada hemodinamiyi düzelten kadar (300–500 mL, < 1000 mL) boşalt, kalanını saatler içinde kateterden kademeli drene et',
      },
    ],
    preferred: [
      {
        agent: 'Lokal Anestezi (Lidokain / Bupivakain İnfiltrasyonu) + Minimal Ketamin (0,25–0,5 mg/kg)',
        detail: 'Uyanık EKO-kılavuzlu subksifoid perikardiyosentez için en güvenli tekniktir; spontan solunum ve sempatik tonus %100 korunur.',
      },
      {
        agent: 'Ketamin (0,5–1 mg/kg IV) + Spontan Solunum / Topikal Hava Yolu (GA Zorunluysa)',
        detail: 'Kalp hızını, SVR’yi ve negatif intratorasik basınçlı spontan solunumu koruyarak cerrah perikardı açana kadar köprü sağlar.',
      },
      {
        agent: 'Noradrenalin ve Düşük Doz Epinefrin (veya İzoproterenol — Bradikardi Varsa)',
        detail: 'Hem SVR’yi ("Sıkı") hem kronotropi/kontraktiliteyi ("Hızlı") koruyarak drenaja kadar perfüzyonu ayakta tutar.',
      },
      {
        agent: 'Kısa Etkili Antihipertansifler (Esmolol / Nitrogliserin — YALNIZCA Drenaj Sonrası Rebound HT’de!)',
        detail: 'Perikard açılınca fırlayan rebound hipertansiyonu (özellikle travma/diseksiyonda sütür koruması için) saniyeler içinde kontrol eder.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Antikoagülanlar (Heparin, DMAH, Warfarin, DOAK) ve Trombolitikler',
        action: 'hold',
        actionLabel: 'DERHAL KES VE HEMOPERİKARDİYUMDA TERSİNE ÇEVİR!',
        timing: 'Hemoperikardiyum / kateter perforasyonu / travma tamponadında acilen Protamin, PCC + K vitamini veya spesifik DOAK antidotu (İdarusizumab/Andeksanet) değerlendirilir',
        rationale: 'Perikard içi aktif kanamayı durdurmak hayati önem taşır.',
      },
      {
        drugClass: 'Beta-Blokerler, ACEi/ARB ve Diüretikler (Kronik Kullanım)',
        action: 'hold',
        actionLabel: 'DRENAJ TAMAMLANANA DEK MUTLAK TUT!',
        timing: 'Tamponad tanısı konduğu anda ameliyat öncesi tüm dozlar kesilir; drenaj sonrası hemodinami stabilize olunca yeniden değerlendirilir',
        rationale: 'Drenaj öncesi taşikardiyi, SVR’yi veya preload’ı düşüren her ilaç ani kardiyak arreste yol açar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut, Subakut veya Düşük Basınçlı Kardiyak Tamponad — Herhangi Bir Elektif Non-Kardiyak Cerrahi',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE — Önce Acil Perikardiyal Drenaj!',
      detail: 'Tamponad boşaltılmadan hiçbir elektif (ve hayat kurtarıcı olmayan acil) non-kardiyak cerrahi yapılamaz.',
    },
    {
      condition: 'Acil Perikardiyosentez / Cerrahi Perikardiyal Pencere / Post-Kardiyotomi Re-Eksplorasyonu',
      decision: 'proceed',
      decisionLabel: 'ACİL İŞLEM — Uyanık Lokal Drenaj veya “Prep & Drape Awake” Protokolü',
      detail: 'Mekanik drenaj tek küratif tedavidir; Tip A aort diseksiyonu ve loküle post-kardiyotomi tamponadı doğrudan acil KVC ameliyathanesine alınır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyolojiyi 30 saniyede netleştir: Tip A aort diseksiyonu (perikardiyosentez KONTRENDİKE → direkt KVC!), travma, kateter/pacemaker/ablasyon perforasyonu, post-Mİ serbest duvar rüptürü, post-kardiyotomi (loküle pıhtı → TEE + re-sternotomi!), malignite, üremi veya tüberküloz.',
        'Beck triadı (hipotansiyon, yüksek JVD, derinden kalp sesleri), pulsus paradoksus (> 10 mmHg), dispne/ortopne ve şok bulguları değerlendirilir — ancak düşük basınçlı (hipovolemik) ve bölgesel tamponadda bunların OLMAYABİLECEĞİ unutulmaz!',
      ],
      diagnosticsAndLabs: [
        'Acil Yatak Başı TTE (ve Post-Kardiyotomide Acil TEE!): Efüzyon boyutu, RA sistolik kollapsı, RV erken diyastolik kollapsı, pletorik VCI, mitral/triküspit solunumsal akım değişkenliği (> %25–40), "swinging heart" ve aort kökünde diseksiyon flebi!',
        '12-Derivasyon EKG: Sinüs taşikardisi, düşük QRS voltajı (< 5 mm ekstremite / < 10 mm prekordiyal) ve büyük kronik efüzyonda elektriksel alternans (kalbin sıvı içinde sallanması!).',
        'Laboratuvar: AKG/laktat, Hb/Htc, trombosit, INR/aPTT (antikoagülan geri çevirme!), üre/kreatinin (üremik tamponad!) ve çapraz karşılaştırmalı kan ürünleri (travma/cerrahi pencerede hazır!).',
      ],
      optimizationAndConsults: [
        'ESC Acil Tamponad Triyaj Skoru ≥ 6 puan ise derhal acil drenaj organize edilir; Tip A diseksiyon dışlandıktan sonra 1. seçenek olarak kardiyoloji/KVC ile lokal anestezi altında uyanık perikardiyosentez planlanır.',
        'Aktif antikoagülasyon varsa (hemoperikardiyumda) derhal antidot/kan ürünü hazırlığı yapılır; post-kardiyotomide acil KVC + perfüzyonist ekibi uyarılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '1. Seçenek (Subksifoid / Apikal Perikardiyosentez): Lokal infiltrasyon (Lidokain/Bupivakain) + gerekiyorsa minimal Ketamin (10–20 mg titre) ile uyanık, spontan soluyan hasta! İlk 50–100 mL boşalınca hemodinami hızla düzelir.',
        '2. Seçenek (Cerrahi Perikardiyal Pencere / VATS / Sternotomi için GA Zorunluysa): "Prep and Drape Awake" — hasta uyanıkken steril boyama/örtme, indüksiyon öncesi arter hattı + aktif sıvı/vazopresör, cerrah neşter elinde hazırken düşük doz Ketamin + spontan solunum koruma (veya entübasyonla eş zamanlı cerrahi açılış!).',
        'Yüksek spinal veya epidural anestezi KESİNLİKLE UYGULANMAZ!',
      ],
      monitoringAndAccess: [
        'İndüksiyon Öncesi İnvaziv Arter Hattı (ZORUNLU): Pulsus paradoksusun arter dalgasında anlık izlemi ve perikard açıldığı saniyedeki rebound hipertansiyonun anında yakalanması için.',
        '2 adet kalın periferik IV kateter (14–16 G) + rapid infuser (hemoperikardiyum/miyokard laserasyonu riski!), 5-derivasyon EKG, yapışık defibrilatör pedleri ve TEE (özellikle loküle post-kardiyotomi tamponadı ve cerrahi pencerede altın standart!).',
      ],
      airwayManagement: [
        'Drenaj öncesi kas gevşetici + apne + agresif pozitif basınçlı ventilasyondan kaçın! Spontan solunumu koruyan topikal/uyanık fiberoptik veya Ketamin destekli entübasyon ya da cerrah perikardı açmaya hazır saniyede minimal basınçlı (PEEP = 0) entübasyon uygulanır.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi kontrollü 250–500 mL dengeli kristaloid + hazır Noradrenalin ve Epinefrin infüzyonu; Ketamin (0,5–1 mg/kg yavaş titre; ekstremis şokta 0,25–0,5 mg/kg + aktif vazopresörle).',
        'Perikard açılıp sıvı/pıhtı boşaldığı saniyede hemodinami hızla yükselir → vazopresörleri DERHAL azalt/kapat, rebound hipertansiyona karşı anestezi derinliğini artır ve gerekirse kısa etkili IV Esmolol veya Nitrogliserin kullan!',
      ],
      ventilationFluidPosition: [
        'Drenaj Öncesi: Spontan solunum; PPV zorunluysa VT 5–6 mL/kg PBW, PEEP = 0 cmH₂O, kısa inspiryum ve minimum tepe basıncı. Drenaj sonrası standart akciğer koruyucu ventilasyona geçilir.',
        'Kademeli Boşaltma (PDS Koruması): Büyük kronik efüzyonlarda (> 1 L) ilk seansta hemodinamiyi düzelten kadar (300–500 mL, en fazla < 1000 mL) boşalt; kalanını kateterden saatler içinde kontrollü drene et!',
        'Drenaj Sonrası CVP Kontrolü: Sıvı tamamen boşaldığı halde RA/CVP basıncı > %50 düşmüyorsa veya ≥ 10 mmHg kalıyorsa Efüzif-Konstriktif Perikardit (ECP) not et ve kardiyolojiye bildir!',
      ],
      emergenceAndExtubation: [
        'Basit perikardiyal pencere sonrası stabil hasta ameliyathanede ekstübe edilebilir; travma, post-kardiyotomi, masif kanama veya Perikardiyal Dekompresyon Sendromu (PDS) şüphesinde entübe YBÜ takibi seçilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İlk 24–48 saatte YBÜ / ara YBÜ takibi: (1) Perikardiyal Dekompresyon Sendromu (ani pulmoner ödem + akut biventriküler yetmezlik!), (2) Dren tıkanmasına bağlı yeniden tamponad gelişimi, (3) Rebound hipertansiyon ve (4) Efüzif-Konstriktif Perikardit açısından seri TTE ile izlenir.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (Parasetamol + dikkatli titre opioid; drenaj sonrası hemodinami tamamen stabilize olduğunda uygun cerrahide rejyonal/paravertebral blok değerlendirilebilir).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Perikard dreni günlük çıktısı < 25–50 mL/24 saat olana dek yerinde tutulur (erken çekilmesi nüks tamponada yol açar); altta yatan neden (malignite, üremi, TB, otoimmün) tedavi edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'tamponade-esc-triage-and-false-negatives',
      title: 'ESC Acil Tamponad Triyaj Skoru (≥ 6 Puan = Acil Drenaj) & Pulsus Paradoksus Yanlış Negatifleri',
      badge: 'ESC Triyaj & İpuçları',
      tone: 'indigo',
      items: [
        'ESC 3-Basamaklı Triyaj Skoru (Etiyoloji + Klinik + EKO): Malignite (+2), TB (+2), yakın radyoterapi (+1), viral/idiyopatik (+1); ortopne (+3), hipotansiyon SKB < 95 (+0,5–3), sinüs taşikardisi (+1), pulsus paradoksus (+2), oligüri (+1); büyük efüzyon > 20 mm (+3), RV kollapsı (+1,5), RA kollapsı (+1), VCI pletorası (+1), swinging heart (+1) → Toplam ≥ 6 puan = ACİL DRENAJ (şok/arrestte skor beklenmeden derhal drenaj!).',
        'Pulsus Paradoksus’un YANLIŞ NEGATİF (Görülmediği!) 4 Kritik Tamponad Durumu: (1) Ağır Aort Yetmezliği (diyastolde aorttan LV’ye kaçış inspiratuvar düşüşü maskeler), (2) Geniş ASD (inspiratuvar sağ yük artışı sol atriyuma şantlanır), (3) Ağır LV Disfonksiyonu / Çok Yüksek LVEDP ve (4) Bölgesel (Loküle) Post-Kardiyotomi Tamponadı!',
        'Tip A Aort Diseksiyonu Hayati İstisnası: Tip A diseksiyon yırtığına bağlı hemoperikardiyumda agresif perikardiyosentez kan basıncını aniden fırlatıp aort yırtığını büyüterek fatal rüptüre yol açar → hasta doğrudan acil KVC ameliyathanesine alınır; yalnızca ameliyathaneye yetişemeyecek arrest eşiğinde çok küçük (10–30 mL) kontrollü aspirasyonla SKB 80–90 mmHg hedeflenir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İndüksiyon Anında Tamponad PEA Kollapsı veya Drenaj Sonrası Perikardiyal Dekompresyon Sendromu (PDS)',
    subtitle: 'Drenaj Öncesi PEA Arrestinde İlk 60 Saniye & Drenaj Sonrası Akut Pulmoner Ödem Kurtarma',
    triggers: [
      'Drenaj öncesi Propofol/volatil bolusu, yüksek spinal, Beta-bloker, Nitrogliserin/Furosemid veya yüksek PEEP/PPV',
      'Kronik büyük efüzyonun (> 1 L) dakikalar içinde tamamen boşaltılması (Perikardiyal Dekompresyon Sendromu)',
    ],
    recognition: [
      'İNDÜKSİYON PEA KOLLAPSI: Saniyeler içinde MAP < 40 mmHg, sıfırlanan ETCO₂ ve nabızsız elektriksel aktivite (PEA) — perikard boşalmadan göğüs kompresyonu tek başına etkisizdir!',
      'PERİKARDİYAL DEKOMPRESYON SENDROMU (PDS): Drenaj sonrası dakikalar–24 saat içinde paradoksal ağır hipoksemi, yaygın B-çizgileri/pulmoner ödem, şok ve EKO’da yeni global LV/RV hipokinezisi!',
    ],
    immediateSteps: [
      '1. İNDÜKSİYON PEA KOLLAPSI (DRENAJ ÖNCESİ): Tüm anestezikleri KES, PEEP’i 0 cmH₂O yap (ventilasyon basınçlarını en aza indir!), hızlı 500 mL sıvı + Epinefrin bolusu (50–100 mcg / arrestte 1 mg) ver ve CERRAH / KARDİYOLOG SANİYELER İÇİNDE ACİL SUBKSİFOİD PERİKARDİYOSENTEZ VEYA PERİKARDİYOTOMİ YAPSIN!',
      '2. DRENAJ AÇILDIĞI AN REBOUND HİPERTANSİYON (> 180–200 mmHg): Vazopresör infüzyonunu SANİYELER İÇİNDE KAPAT, anestezi derinliğini artır ve gerekirse kısa etkili IV Esmolol (0,5 mg/kg) veya Nitrogliserin titre et!',
      '3. DRENAJ SONRASI PERİKARDİYAL DEKOMPRESYON SENDROMU (PDS): Drenajı geçici klemple, FiO₂ 1,0 + PEEP/NIV uygula, sıvıyı kes, acil TTE/TEE ile ventrikül fonksiyonunu gör, Noradrenalin + Dobutamin/Milrinon (ve gereğinde Furosemid) ile destekle; refrakter kardiyojenik şokta erken VA-ECMO aktive et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=acls',
    portalEmergencyLabel: 'ACLS / PEA Kardiyak Arrest Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Acil TTE (post-kardiyotomide TEE!) ile tamponad doğrulandı ve Tip A aort diseksiyonu kesin dışlandı (diseksiyonsa direkt acil KVC!)',
    '1. seçenek olarak lokal anesteziyle uyanık perikardiyosentez değerlendirildi; antikoagülan varsa kesilip tersine çevirme planlandı',
    'GA zorunluysa “Prep & Drape Awake” (uyanık boyama/örtme, cerrah neşter elinde), indüksiyon öncesi arter hattı + 2 kalın IV + hazır Noradrenalin/Epinefrin kuruldu',
    'Propofol bolusu, yüksek spinal, Beta-bloker, Nitrogliserin, Furosemid ve PEEP (> 0 cmH₂O) kesinlikle yasaklandı',
    'Spontan solunum koruyan Ketamin (0,5–1 mg/kg) ve PPV kaçınılmazsa PEEP = 0 cmH₂O / VT 5–6 mL/kg planlandı',
    'Drenaj açıldığı saniyede rebound HT için vazopresör kesme, büyük kronik efüzyonda < 500–1000 mL kademeli drenaj (PDS önleme!) ve drenaj sonrası CVP/ECP kontrolü planlandı',
  ],
  contextualLinks: [
    {
      label: 'Perikardiyal Efüzyon (Tamponadsız < 10 / 10–20 / > 20 mm & PAH Drenaj Yasağı)',
      href: '#arac=comorbidities&sub=pericardial-effusion',
      badge: 'Perikard',
    },
    {
      label: 'Hemoperikardiyum (Tip A Diseksiyon, Travma, Perforasyon & Antidotlar)',
      href: '#arac=comorbidities&sub=hemopericardium',
      badge: 'Acil · Perikard',
    },
    {
      label: 'Konstriktif Perikardit & Efüzif-Konstriktif Perikardit (Perikardiyektomi & ECP)',
      href: '#arac=comorbidities&sub=constrictive-pericarditis',
      badge: 'Perikard',
    },
    {
      label: 'Akut Perikardit (ESC Tanı, STEMI Ayrımı & Miyoperikardit)',
      href: '#arac=comorbidities&sub=acute-pericarditis',
      badge: 'Perikard',
    },
    {
      label: 'Dressler Sendromu & PCIS (Post-Mİ Hemoperikardiyum Riski)',
      href: '#arac=comorbidities&sub=dressler-syndrome',
      badge: 'Perikard',
    },
    {
      label: 'Sağ Kalp Yetmezliği — RHF (Ventriküler İnterdependens & D-Şekilli LV)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'ACLS / PEA Kardiyak Arrest — Acil Protokol',
      href: '#arac=emergencies&sub=acls',
      badge: 'Acil Kriz',
    },
    {
      label: 'Ketamin Protokolü (Tamponad 1. Seçenek İndüksiyon)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
    {
      label: 'Norepinefrin Protokolü (Drenaj Öncesi SVR Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Epinefrin Protokolü (Hızlı + Sıkı & PEA Kurtarma)',
      href: '#tedavi=epinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol Protokolü (YALNIZCA Drenaj Sonrası Rebound HT!)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Adler Y, Charron P, Imazio M, et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases. Eur Heart J. 2015;36(42):2921-2964 & 2025 ESC Guidelines for the management of myocarditis and pericarditis.',
      type: 'guideline',
      note: 'Tamponad 3-basamaklı acil triyaj skoru (≥ 6 puan), uyanık perikardiyosentez önceliği, Tip A diseksiyon kontrendikasyonu ve efüzif-konstriktif perikardit tanımı.',
    },
    {
      citation:
        'Prabhakar Y, Goyal A, Khalid N, et al. Pericardial decompression syndrome: A comprehensive review. World J Cardiol. 2019;11(12):282-291.',
      type: 'guideline',
      note: 'Hızlı büyük kronik efüzyon drenajı sonrası gelişen paradoksal ventriküler yetmezlik / pulmoner ödem (PDS) mekanizması ve kademeli boşaltma kuralı.',
    },
    {
      citation:
        'Sagrista-Sauleda J, Angel J, Sambola A, Permanyer-Miralda G. Hemodynamic effects of volume expansion in patients with cardiac tamponade. Circulation. 2008;117(12):1545-1549.',
      type: 'trial',
      note: 'Tamponadda kontrollü sıvı bolusunun özellikle hipotansif / düşük basınçlı tamponadda yararlı olduğu, yüksek CVP’li normotansif hastada aşırı sıvıdan kaçınılması gerektiği kanıtı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Cardiac Tamponade.',
      type: 'textbook',
      note: '“Full, Fast, Tight”, spontan solunumun korunması, Ketamin önceliği, "prep & drape awake", düşük basınçlı & bölgesel post-kardiyotomi tamponadı yönetimi.',
    },
  ],
};
