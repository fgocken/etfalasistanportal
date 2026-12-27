import { ComorbidityDefinition } from '../../types/comorbidities';

export const cardiacTamponadePericarditis: ComorbidityDefinition = {
  id: 'cardiac-tamponade-pericarditis',
  name: 'Kardiyak Tamponad ve Konstriktif Perikardit (Perikardiyal Kısıtlama)',
  englishName:
    'Cardiac Tamponade & Constrictive Pericarditis — “Full, Fast, Tight”, Spontaneous Ventilation Preservation, Awake Pericardiocentesis, Pericardial Decompression Syndrome & Pericardiectomy',
  shortCode: 'Tamponad & Konstriktif Perikardit',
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
    'Konstriktif Perikardit',
    'Constrictive Pericarditis',
    'Perikardiyektomi',
    'Perikardiyal Pencere',
    'Beck Triadı',
    'Pulsus Paradoksus',
    'Full Fast Tight',
    'Perikardiyal Dekompresyon Sendromu',
  ],
  tags: [
    { label: 'Tamponad Altın Kuralı: “Dolu, Hızlı, Sıkı” + SPONTAN SOLUNUMU KORU! (PPV = Ani PEA Arrest!)', tone: 'rose' },
    { label: 'Mümkünse Önce Lokal Anestezide Uyanık Perikardiyosentez! · GA Şartsa Cerrah Steril Hazır (“Prep & Drape”)', tone: 'amber' },
    { label: 'Ketamin (0,5–1 mg/kg) 1. Tercih · Propofol/Spinal/Yüksek PEEP ✕ · Dekompresyon Sonrası Rebound HT!', tone: 'indigo' },
    { label: 'Konstriktif Perikardit: Sabit SV, KH 75–95/dk, Annulus Reversus · ESC Perikardit Kılavuzu · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'ESC Perikardiyal Hastalıklar Kılavuzu · Stoelting’s Anesthesia and Co-Existing Disease (8e) · Miller’s Anesthesia (10e) · Kaplan’s Cardiac Anesthesia',
  summary:
    'Kardiyak Tamponad ve Konstriktif Perikardit, kalbin dıştan perikard kesesi tarafından sıkıştırılarak diyastolde dolmasının mekanik olarak engellendiği iki ekstrakardiyak diyastolik kısıtlama tablosudur. Özellikle Kardiyak Tamponad, anestezi indüksiyonunun en yüksek ani kardiyak arrest riski taşıyan acillerinden biridir! Sıkışmış kalpte tüm boşlukların diyastolik basıncı eşitlenir, atım hacmi (SV) sabit ve çok düşüktür; hasta hayatta kalabilmek için maksimal endojen sempatik tonusa (taşikardi + vazokonstriksiyon), yüksek venöz doluş basıncına ve negatif intratorasik basınç yaratan SPONTAN SOLUNUMA tutunur. Drenaj öncesinde standart genel anestezi indüksiyonu (Propofol vazodilatasyonu + sempatoliz + pozitif basınçlı ventilasyon!) bu üç mekanizmayı aynı saniyede yok ederek refrakter PEA arrestine yol açar! Yönetimin beş mutlak kuralı vardır: (1) Mümkün olan her tamponad olgusunda genel anestezi öncesi LOKAL ANESTEZİ ile uyanık subksifoid perikardiyosentez (ilk 50–100 mL sıvının boşaltılması bile hemodinamiyi anında kurtarır!); (2) Cerrahi pencere/torakotomi için GA zorunluysa “Dolu, Hızlı, Sıkı” (Full, Fast, Tight) + cerrah steril örtünmüş ve neşter elinde hazır ("prep and drape awake") + indüksiyon öncesi arter hattı + spontan solunumu ve sempatik tonusu koruyan düşük doz KETAMİN; (3) Pozitif basınçlı ventilasyon şartsa en düşük tidal volüm, SIFIR PEEP ve cerrahın saniyeler içinde perikardı açması; (4) Drenaj açılınca ani rebound hipertansiyon ve aşırı hızlı büyük drenajda (> 500–1000 mL) nadir ama ölümcül Perikardiyal Dekompresyon Sendromu (akut ventriküler yetmezlik/pulmoner ödem!) takibi; (5) Konstriktif Perikarditte sabit SV nedeniyle bradikardiden kaçınma, dar yüksek-normal preload ve perikardiyektomide masif kanama hazırlığıdır.',
  redFlagBanner: {
    title: 'MUTLAK GÜVENLİK KURALLARI — TAMPONADDA SPONTAN SOLUNUMU KORU, DRENAJ ÖNCESİ PROPOFOL / PPV / SPİNAL = ANİ ARREST!',
    message:
      '1) AĞIR KARDİYAK TAMPONADDA STANDART PROPOFOL İNDÜKSİYONU + POZİTİF BASINÇLI VENTİLASYON (PPV) VENÖZ DÖNÜŞÜ VE SEMPATİK TONUSU ANINDA SİLEREK REFRAKTER PEA KARDİYAK ARRESTİ YAPAR! 2) 1. SEÇENEK: LOKAL ANESTEZİYLE UYANIK PERİKARDİYOSENTEZ (İLK 50–100 mL BOŞALTILINCA RİSK ANINDA DÜŞER!). 3) GENEL ANESTEZİ ZORUNLUYSA: HASTA UYANIKKEN STERİL BOYAMA + ÖRTME + CERRAH NEŞTER ELİNDE HAZIR (“PREP & DRAPE AWAKE”), İNDÜKSİYON ÖNCESİ ARTER HATTI + SIVI + HAZIR NORADRENALİN / EPİNEFRİN + SPONTAN SOLUNUMU KORUYAN KETAMİN (0,5–1 mg/kg)! 4) ALTIN MANTRA: “DOLU, HIZLI, SIKI” (FULL, FAST, TIGHT) — PRELOAD YÜKSEK, KALP HIZI YÜKSEK (80–110/DK — BETA-BLOKER KESİNLİKLE YASAK!), AFTERLOAD YÜKSEK, SIFIR PEEP! 5) DRENAJ AÇILDIĞINDA ANİ REBOUND HİPERTANSİYONA VE BÜYÜK KRONİK EFÜZYONDA HIZLI BOŞALTMAYA BAĞLI PERİKARDİYAL DEKOMPRESYON SENDROMUNA DİKKAT!',
  },
  cockpitHighlights: [
    {
      label: 'Tamponad Mantrası',
      value: 'Dolu · Hızlı · Sıkı + Spontan!',
      detail: 'Preload ↑ · KH 80–110/dk (BB ✕!) · SVR ↑ · Spontan solunum / sıfır PEEP! PPV + Propofol = ani PEA arresti!',
      tone: 'rose',
    },
    {
      label: '1. Hamle & Hazırlık',
      value: 'Uyanık Lokal Drenaj / Prep & Drape',
      detail: 'Mümkünse önce lokal perikardiyosentez! GA şartsa cerrah uyanıkken steril hazır + arter hattı + Ketamin!',
      tone: 'amber',
    },
    {
      label: 'Drenaj Sonrası Tuzak',
      value: 'Rebound HT & Dekompresyon Sendr.',
      detail: 'İlk 50–100 mL’de dramatik düzelme + ani SKB sıçraması! Büyük kronik efüzyonu kademeli boşalt (< 500–1000 mL).',
      tone: 'indigo',
    },
    {
      label: 'Konstriktif Perikardit',
      value: 'Sabit SV · KH 75–95 · Masif Kanama',
      detail: 'Perikardiyektomide 2 kalın IV + kan hazırlığı + TEE! Bradikardi ✕ · Yüksek PEEP ✕ · Annulus reversus.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Perikard Basınç-Hacim Eğrisi (Akut vs Kronik Tamponad): Fibröz perikard ani gerilemez. Akut kanamada (travma, aort diseksiyonu, kateter/pacemaker perforasyonu, post-kardiyotomi) yalnızca 150–250 mL kan bile perikard içi basıncı kritik eşiğe çıkarıp ölümcül tamponad yaratır — aynı nedenle ilk 50–100 mL’nin boşaltılması basıncı dik eğriden aşağı indirerek hemodinamiyi anında düzeltir! Kronik birikimde (malignite, üremi, tüberküloz) ise perikard esneyerek 1–2 L sıvıyı belirtisiz barındırabilir ancak kritik eşik aşılınca ani kollaps gelişir.',
    'Diyastolik Eşitlenme, Pulsus Paradoksus ve EKO Bulguları: Perikard basıncı yükselince sağ atriyum, sağ ventrikül, pulmoner kapiller kama ve sol ventrikül diyastolik basınçları eşitlenir (~15–25 mmHg). İnspiryumda negatif intratorasik basınç sağ kalbe kan çekerken ortak sıkı kese içinde septum sola kayıp sol ventrikülü ezer → inspiryumda sistolik kan basıncı > 10 mmHg düşer (pulsus paradoksus!). EKO’da sağ atriyum sistolik kollapsı, sağ ventrikül erken diyastolik kollapsı (en spesifik!), pletorik solunumsal kollapsı olmayan VCI ve mitral/triküspit akımda > %25–40 solunumsal değişkenlik görülür.',
    'Pozitif Basınçlı Ventilasyon (PPV) Neden Öldürür? Tamponadlı hasta spontan inspiryumdaki negatif intratorasik basınçla sağ kalbe kan çekerek ayakta durur. Kas gevşetici verilip pozitif basınçlı ventilasyona geçildiğinde (özellikle yüksek PEEP ve tidal volümle) intratorasik basınç yükselir, sistemik venöz dönüş tamamen durur ve kalp boş kasılarak saniyeler içinde PEA arrestine girer!',
    'Perikardiyal Dekompresyon Sendromu (PDS): Özellikle büyük ve kronik efüzyonların (> 1 L) çok hızlı boşaltılması sonrası %1–5 oranında gelişen, paradoksal akut sol/sağ ventrikül yetmezliği ve şiddetli pulmoner ödem tablosudur (ani RV doluş artışı + sempatik çekilme + miyokard sersemlemesi). Önlemek için kronik büyük efüzyonlarda drenaj kademeli (< 500–1000 mL ilk aşamada) yapılmalıdır.',
    'Konstriktif Perikardit (CP) Mekaniği: Geçirilmiş kardiyak cerrahi, radyoterapi, tüberküloz veya idiyopatik perikardit sonrası sert/kalsifik perikard kesesi erken diyastol dışında kalbin doluşunu engeller ("dip-and-plateau" / karekök işareti). Atım hacmi sabit-düşük olduğundan kalp hızına bağımlıdır; RCM’den farklı olarak belirgin ventriküler interdependens (solunumsal septal sıçrama) ve "annulus reversus" (medial e’ > lateral e’) gösterir ve perikardiyektomi ile tedavi edilebilir.',
  ],
  severityClassification: {
    title: 'Perikardiyal Kısıtlama Klinik Tabloları ve Anestezi Stratejisi',
    rows: [
      {
        stage: 'Ağır / Unstabil Kardiyak Tamponad (Şok, Pulsus Paradoksus, RV Kollapsı)',
        criteria: 'SKB < 90 mmHg, taşikardi (> 110/dk), yüksek JVD, oligüri, dispne, EKO’da RV diyastolik kollapsı ve sallanan kalp ("swinging heart").',
        anestheticImplication:
          'GENEL ANESTEZİ ÖNCESİ LOKAL UYANIK PERİKARDİYOSENTEZ ALTIN STANDARTTIR! Torakotomi/pencere şartsa "prep & drape awake" + arter hattı + Ketamin (spontan solunum!) + sıfır PEEP.',
      },
      {
        stage: 'Subakut / Kompanse Perikardiyal Efüzyon (Erken Fizyolojik Tamponad)',
        criteria: 'Büyük efüzyon (> 20 mm), hemodinami henüz korunmuş (SKB > 100), ancak kompanse taşikardi (90–105/dk) ve EKO’da sınırda RA/RV basısı.',
        anestheticImplication:
          'Aldatıcı görünüm! Anestezi indüksiyonu gizli tamponadı saniyeler içinde tam şoka çevirir → yine arter hattı, "prep & drape awake", "Dolu-Hızlı-Sıkı" ve Ketamin/Etomidat yaklaşımı uygulanır.',
      },
      {
        stage: 'Kronik Konstriktif Perikardit — Non-Kardiyak Cerrahi',
        criteria: 'Kalın/kalsifik perikard, yüksek JVD (Kussmaul bulgusu), periferik ödem/asit, sabit SV, düşük QRS voltajı, sıklıkla AF.',
        anestheticImplication:
          'Sabit atım hacmi: KH 75–95/dk (bradikardi ✕!), yüksek-normal dar preload, düşük PEEP, yüksek spinal ✕, indüksiyon öncesi arter hattı ve orta-majör cerrahide YBÜ.',
      },
      {
        stage: 'Konstriktif Perikardit — Cerrahi Perikardiyektomi',
        criteria: 'Medyan sternotomi / torakotomi ile sert perikardın miyokard ve koronerler üzerinden soyulması (KPB hazır!).',
        anestheticImplication:
          'Yüksek ani masif kanama (miyokard/atriyum/koroner yırtığı!), şiddetli aritmi (manipülasyon VT/VF) ve dekortikasyon sonrası geçici düşük debi riski → 2 geniş IV + santral + arter + TEE + kan ürünleri + KPB yedek!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Kardiyak Tamponadda 1. Seçenek Lokal Anesteziyle Uyanık Perikardiyosentezdir',
      content:
        'Unstabil veya ağır tamponad hastasını genel anesteziyle entübe etmek son çare olmalıdır. USG/EKO kılavuzluğunda lokal anesteziyle (ve gerekirse minimal Ketamin 10–20 mg analjezisiyle) ilk 50–100 mL sıvı boşaltıldığında kardiyak debi hızla toparlar; bundan sonra kalıcı perikardiyal pencere için genel anestezi güvenle verilebilir.',
    },
    {
      number: 2,
      title: 'GA Zorunluysa “Prep and Drape Awake” — Cerrah Neşter Elinde Hazırken İndüksiyon Yap',
      content:
        'Hasta uyanık ve spontan solurken invaziv arter hattı takılır, geniş damar yolları açılır, vazoaktifler hazırlanır, göğüs/subksifoid bölge boyanıp steril örtülür ve cerrah ekibi insizyona hazır bekler. İndüksiyonla hemodinami çökerse cerrah saniyeler içinde perikardı açıp basıncı boşaltmalıdır.',
    },
    {
      number: 3,
      title: '“Dolu, Hızlı, Sıkı” (Full, Fast, Tight) + Spontan Solunumu Koru',
      content:
        'Preload’ı dolu tut (500 mL dengeli kristaloid, hipovolemik/kompanse hastada), kalp hızını 80–110/dk yüksek-normal tut (bradikardi = arrest; Beta-bloker KESİNLİKLE YASAK!), afterload’ı yüksek tut (Noradrenalin/Fenilefrin/Epinefrin hazır) ve drenaj açılana kadar spontan solunumu koru!',
    },
    {
      number: 4,
      title: 'Tamponad İndüksiyonunda 1. Seçenek İlaç Ketamin’dir — Propofol ve Yüksek Spinal Kesinlikle Yasak',
      content:
        'Ketamin (0,5–1 mg/kg yavaş titre) endojen sempatik tonusu (kalp hızı + SVR + kontraktilite) ve spontan solunumu koruyan tek indüksiyon ajanıdır (not: ileri şokta katekolamin tükenmişse düşük doz + eşzamanlı Noradrenalin/Epinefrin infüzyonuyla!). Propofol ve nöraksiyel blok ani vazodilatasyonla ölümcüldür.',
    },
    {
      number: 5,
      title: 'Pozitif Basınçlı Ventilasyon Zorunluysa En Düşük Hava Yolu Basıncı ve SIFIR PEEP',
      content:
        'Tamponad boşaltılmadan entübasyon kaçınılmazsa düşük tidal volüm (5–6 mL/kg), 0 cmH₂O PEEP, kısa inspiryum ve düşük plato basıncı uygulanır; perikard açılıp kalp rahatladığında normal ventilasyona geçilir.',
    },
    {
      number: 6,
      title: 'Perikard Açıldığı Saniyede Ani Rebound Hipertansiyon ve Dekompresyon Sendromuna Hazır Ol',
      content:
        'Sıkışma kalkınca yüksek endojen katekolaminler + aktif vazopresörler aniden 200+ mmHg rebound hipertansiyon (özellikle aort diseksiyonu/travmada sütür patlaması!) yaratabilir → vazopresörü anında kapatmaya hazır ol! Kronik büyük efüzyonda (> 1 L) ilk seansta kademeli drenajla Perikardiyal Dekompresyon Sendromu önlenir.',
    },
    {
      number: 7,
      title: 'Konstriktif Perikarditte Bradikardiyi Önle ve Perikardiyektomide Masif Kanamaya Hazır Ol',
      content:
        'Konstriktif perikarditte sabit atım hacmi nedeniyle KH 75–95/dk korunur, aşırı sıvı/yüksek PEEP’ten kaçınılır; perikardiyektomi ameliyatında ise atriyal/ventriküler/koroner laserasyon riskine karşı 2 kalın IV hat, rapid infuser, çapraz karşılaştırmalı kan ürünleri, TEE ve KPB yedekliği hazır tutulur.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'up',
      target: 'Tamponad: 80–110/dk (yüksek-normal, sinüs!) · Konstriktif Perikardit: 75–95/dk (bradikardi ✕!)',
      rationale:
        'Dıştan sıkışmış kalpte atım hacmi sabit ve çok düşüktür; kompansatuar taşikardiyi kırmak (Beta-bloker, derin opioid) anında kardiyak arrest yapar!',
    },
    {
      parameter: 'Preload (Önyük)',
      direction: 'up',
      target: 'Yüksek-normal / Dolu (250–500 mL dengeli kristaloid — özellikle hipovolemik/düşük SKB tamponadda)',
      rationale:
        'Perikard içi basıncı yenip sağ kalbe kan doldurabilmek için yüksek santral venöz doluş basıncı gerekir (not: normotansif/yüksek CVP tamponadda aşırı sıvı da RV duvar gerilimini artırabilir — 250–500 mL kontrollü!).',
    },
    {
      parameter: 'Afterload (SVR / MAP)',
      direction: 'up',
      target: 'Yüksek-normal SVR · MAP ≥ 65–75 mmHg (Noradrenalin / Epinefrin hazır; drenaj sonrası rebound HT’ye dikkat!)',
      rationale:
        'Düşük SVR koroner perfüzyonu sıfırlar; drenaj sonrası ise vazopresör hızla kapatılmalıdır.',
    },
    {
      parameter: 'Ventilasyon & İntratorasik Basınç',
      direction: 'down',
      target: 'Drenaj öncesi SPONTAN SOLUNUM · PPV şartsa PEEP = 0 cmH₂O, düşük VT (5–6 mL/kg), düşük Pplato',
      rationale:
        'Negatif intratorasik basınç venöz dönüşün ana motorudur; pozitif basınç ve PEEP sağ kalp doluşunu keser.',
    },
    {
      parameter: 'Kontraktilite',
      direction: 'up',
      target: 'Sempatik tonusu koru; şokta düşük doz Epinefrin / Dobutamin / İzoproterenol hazır',
      rationale:
        'Yüksek kontraktilite + hızlı kalp hızı tamponad çözülene kadar kritik debiyi sürdürür.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Standart Propofol İndüksiyonu ve Yüksek MAK Volatil Ajanlar (Drenaj Öncesi Tamponadda!)',
        detail:
          'Sempatik tonusu, SVR’yi ve venöz dönüşü aynı anda yıkarak drenaj öncesi refrakter PEA arrestine yol açar.',
        alternative: 'Lokal anesteziyle uyanık perikardiyosentez; GA şartsa düşük doz Ketamin (0,5–1 mg/kg) + spontan solunum.',
      },
      {
        agent: 'Beta-Blokerler, Verapamil, Diltiazem, Deksmedetomidin ve Yüksek Doz Opioidler (Drenaj Öncesi!)',
        detail:
          'Hayat kurtaran kompansatuar taşikardiyi (80–110/dk) yavaşlatarak sabit atım hacimli kalpte anında şok ve arrest oluşturur.',
        alternative: 'Drenaj açılana kadar taşikardiyi TEDAVİ ETME! Bradikardide Atropin/Epinefrin/İzoproterenol.',
      },
      {
        agent: 'Tek Doz Spinal / Epidural Anestezi (Kardiyak Tamponadda)',
        detail:
          'Ani sempatoliz + venodilatasyon = saniyeler içinde ölümcül kardiyak arrest!',
        alternative: 'Lokal infiltrasyon + minimal Ketamin sedasyonu (uyanık drenaj) veya "prep & drape" Ketamin GA.',
      },
      {
        agent: 'Vazodilatörler (Nitrogliserin, Nitroprusid) ve Diüretikler (Furosemid — Drenaj Öncesi Tamponadda!)',
        detail:
          'Preload ve afterload’ı silerek sağ kalp doluşunu tamamen durdurur (JVD yüksekliği sıvı fazlalığı değil mekanik tıkanıklıktır — diüretik öldürür!).',
        alternative: 'Mekanik drenaj (perikardiyosentez / pencere) tek gerçek tedavidir; geçici köprüde 250–500 mL sıvı + Noradrenalin/Epinefrin.',
      },
      {
        agent: 'Yüksek PEEP ve Agresif Pozitif Basınçlı Ventilasyon (Drenaj Öncesi)',
        detail:
          'İntratorasik basıncı artırarak sistemik venöz dönüşü sıfırlar.',
        alternative: 'Spontan solunumu koru; PPV kaçınılmazsa PEEP 0 cmH₂O ve minimum tepe basıncı.',
      },
    ],
    caution: [
      {
        agent: 'Ketamin (Katekolaminleri Tamamen Tükenmiş Ekstremis Şokta)',
        detail:
          'Çoğu tamponad olgusunda 1. seçenek olsa da uzun süreli derin şokta doğrudan hafif miyokard depresanı etki gösterebilir.',
        alternative: 'Yavaş 0,25–0,5 mg/kg titre + eşzamanlı aktif Noradrenalin veya Epinefrin infüzyonu.',
      },
      {
        agent: 'Etomidat',
        detail:
          'Vazodilatasyon yapmaz ancak Ketamin’in sempatomimetik/spontan solunum koruma desteğini sağlamaz; ağır apne oluşturabilir.',
        alternative: 'Tamponadda 1. seçenek Ketamin; Konstriktif Perikarditte Etomidat + opioid iyi bir seçenektir.',
      },
      {
        agent: 'Hızlı Büyük Hacimli Drenaj (> 500–1000 mL Kronik Efüzyonda)',
        detail:
          'Perikardiyal Dekompresyon Sendromu (akut ventriküler yetmezlik ve pulmoner ödem!) riski taşır.',
        alternative: 'İlk fazda hemodinamiyi düzelten kadar (300–500 mL) boşalt, kalanını saatler içinde kateterden kademeli drene et.',
      },
    ],
    preferred: [
      {
        agent: 'Lokal Anestezi (Lidokain / Bupivakain İnfiltrasyonu) + Minimal Ketamin (0,25–0,5 mg/kg)',
        detail:
          'Uyanık subksifoid perikardiyosentez için en güvenli yöntemdir; spontan solunum ve sempatik tonus %100 korunur.',
      },
      {
        agent: 'Ketamin (0,5–1 mg/kg IV) + Spontan Solunum / Uyanık Topikal Entübasyon (GA Zorunluysa)',
        detail:
          'Kalp hızını, SVR’yi ve spontan solunumu koruyarak cerrah perikardı açana kadar köprü sağlar.',
      },
      {
        agent: 'Noradrenalin ve Düşük Doz Epinefrin (veya İzoproterenol — Bradikardi Varsa)',
        detail:
          'Hem SVR’yi (sıkı) hem kalp hızı/kontraktiliteyi (hızlı) koruyarak drenaja kadar perfüzyonu sürdürür.',
      },
      {
        agent: 'Kısa Etkili Antihipertansifler (Esmolol / Nitrogliserin — YALNIZCA Drenaj Sonrası Rebound HT’de!)',
        detail:
          'Perikard boşalınca fırlayan rebound hipertansiyonu (özellikle travma/diseksiyon cerrahisinde) hızla kontrol eder.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kolşisin ve Antiinflamatuarlar (Tekrarlayan / Subakut İnflamatuar Konstriktif Perikardit İçin)',
        action: 'continue',
        actionLabel: 'KOLŞİSİN DEVAM · STEROİDDE HPA STRES DOZU',
        timing: 'Kolşisin ameliyat sabahı devam; kronik Prednizolon kullananlarda HPA stres dozu Hidrokortizon eklenir',
        rationale:
          'İnflamatuar konstriktif perikarditte nüks önlenir ve kronik steroidde adrenal kriz engellenir.',
      },
      {
        drugClass: 'Antikoagülanlar (Tamponad Gelişen Hastada!)',
        action: 'hold',
        actionLabel: 'TAMPONADDA DERHAL KES VE GEREKİRSE TERSİNE ÇEVİR!',
        timing: 'Hemoperikardiyum / kateter perforasyonu tamponadında Protamin, K vitamini / PCC veya spesifik DOAK antidotu değerlendirilir',
        rationale:
          'Devam eden perikard içi kanamayı durdurmak hayati önem taşır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut / Semptomatik Kardiyak Tamponad — Herhangi Bir Elektif Non-Kardiyak Cerrahi',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE — Önce Acil Perikardiyal Drenaj!',
      detail:
        'Tamponad drenajı yapılmadan hiçbir elektif (ve hatta acil olmayan) non-kardiyak cerrahi yapılamaz.',
    },
    {
      condition: 'Ağır Semptomatik Konstriktif Perikardit (NYHA III–IV, Refrakter Asit/Ödem) — Elektif Non-Kardiyak Cerrahi',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Perikardiyektomi Değerlendirmesi',
      detail:
        'Perikardiyektomi ile kür şansı olduğundan ağır semptomatik CP’de mümkünse elektif non-kardiyak cerrahi perikardiyektomi sonrasına bırakılır.',
    },
    {
      condition: 'Acil Perikardiyal Drenaj / Pencere veya Stabil Hafif Konstriktif Perikardit',
      decision: 'proceed',
      decisionLabel: 'DEVAM — “Dolu, Hızlı, Sıkı” & Spontan Solunum Protokolüyle',
      detail:
        'Tamponadda uyanık lokal drenaj 1. seçenek; GA şartsa "prep & drape awake" + arter hattı + Ketamin ile ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyolojiyi hızla belirle: Aort diseksiyonu (Tip A — perikardiyosentez aort rüptürünü artırabilir, doğrudan acil KVC ameliyatı gerekir!!), travma, post-kardiyotomi, kateter perforasyonu, malignite, üremi veya tüberküloz.',
        'Beck triadı (hipotansiyon, yüksek JVD, derinden kalp sesleri), pulsus paradoksus (> 10 mmHg), dispne/ortopne ve şok belirtilerini (soğuk perifer, oligüri, laktat) değerlendir.',
      ],
      diagnosticsAndLabs: [
        'Acil Transtorasik EKO: Efüzyon boyutu, sağ atriyum sistolik / sağ ventrikül diyastolik kollapsı, pletorik VCI, septal sıçrama (CP’de annulus reversus) ve aort diseksiyonu flap’i!',
        '12 derivasyonlu EKG (düşük QRS voltajı, elektrik alternans — "swinging heart"!, sinüs taşikardisi), AKG/laktat, Hb, koagülasyon/INR, üre/kreatinin ve çapraz karşılaştırmalı kan ürünleri.',
      ],
      optimizationAndConsults: [
        'Aort diseksiyonu kaynaklı tamponad dışlandıktan sonra kardiyoloji/KVC ile 1. seçenek olarak lokal anestezi altında uyanık perikardiyosentez planlanır.',
        'Konstriktif perikarditte perikardiyektomi öncesi masif kanama ve KPB yedekliği KVC ekibiyle koordine edilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Kardiyak tamponad drenajında 1. seçenek: Lokal anestezi + minimal Ketamin sedasyonu (uyanık, spontan solunum!).',
        'Cerrahi pencere/sternotomi için GA şartsa: Uyanıkken steril boyama ve örtme ("prep & drape awake"), indüksiyon öncesi arter hattı + aktif sıvı/vazopresör, düşük doz Ketamin + spontan solunum koruma (veya entübasyonla eşzamanlı cerrahi açılış!).',
        'Konstriktif perikarditte: Etomidat + opioid + düşük MAK Sevofluran, KH 75–95/dk, düşük PEEP, yüksek spinal kesinlikle ✕.',
      ],
      monitoringAndAccess: [
        'Zorunlu indüksiyon öncesi invaziv arter hattı (pulsus paradoksus ve anlık drenaj yanıtı görülür!), 2 adet kalın periferik IV kateter (14–16 G), 5 derivasyonlu EKG, yapışık defibrilatör pedleri ve TEE (perikardiyektomi ve cerrahi pencerede altın standart!).',
      ],
      airwayManagement: [
        'Tamponad boşaltılmadan kas gevşetici + uzun apne + agresif pozitif basınçlı ventilasyondan kaçınılır; spontan solunum korunarak uyanık/yarı-uyanık topikal entübasyon veya cerrah perikardı açmaya hazır saniyede minimal basınçlı (PEEP = 0) entübasyon uygulanır.',
      ],
      inductionAndMaintenance: [
        '250–500 mL dengeli kristaloid + hazır Noradrenalin ve Epinefrin infüzyonu; Ketamin (0,5–1 mg/kg) yavaş titre.',
        'Perikard açılıp sıvı boşaldığı anda hemodinami dramatik yükselir → derhal vazopresörleri azalt/kapat, rebound hipertansiyona karşı derinliği artır ve gerekirse kısa etkili Esmolol/GTN kullan.',
      ],
      ventilationFluidPosition: [
        'Drenaj öncesi PEEP = 0 cmH₂O, düşük VT (5–6 mL/kg), düşük tepe basıncı; drenaj sonrası standart akciğer koruyucu ventilasyona geçilir.',
        'Kronik büyük efüzyonda ilk aşamada 500–1000 mL’yi aşmayan kademeli boşaltma (Perikardiyal Dekompresyon Sendromu koruması!).',
      ],
      emergenceAndExtubation: [
        'Basit perikardiyal pencere sonrası stabil hasta ameliyathanede ekstübe edilebilir; perikardiyektomi, masif kanama veya Perikardiyal Dekompresyon Sendromu şüphesinde entübe YBÜ takibi seçilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Tamponad drenajı sonrası ilk 24–48 saatte Perikardiyal Dekompresyon Sendromu (ani pulmoner ödem / düşük debi!), yeniden birikim (dren tıkanması!) ve rebound hipertansiyon açısından yakın YBÜ/ara YBÜ ve EKO takibi.',
        'Perikardiyektomi sonrası geçici düşük debi sendromu (kronik miyokard atrofisi!) ve kanama açısından KVC YBÜ’de izlem.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (Parasetamol + titre opioid / uygun vakada torakal/paravertebral blok — drenaj sonrası stabil hemodinamide!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Perikardiyal drenaj kateteri çıktısı günlük izlenir (< 25–50 mL/24 saat olunca çekilir); altta yatan neden (malignite, üremi, TB, otoimmün) tedavi edilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'aortic-dissection-tamponade-trap',
      title: 'Hayati İstisna: Tip A Aort Diseksiyonuna Bağlı Tamponad!',
      badge: 'Kırmızı Tuzak',
      tone: 'rose',
      items: [
        'Standart tamponadda uyanık perikardiyosentez hayat kurtarır; ANCAK Tip A aort diseksiyonu yırtığına bağlı hemoperikardiyumda agresif perikardiyosentez kan basıncını aniden fırlatarak aort yırtığını büyütüp fatal rüptüre yol açabilir!',
        'Yönetim: Tip A diseksiyon saptanırsa hasta doğrudan acil KVC ameliyathanesine alınır; yalnızca ameliyathaneye yetişemeyecek derin arrest eşiğinde çok küçük (10–30 mL) kontrollü aspirasyonla SKB 80–90 mmHg hedeflenir!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İndüksiyon Anında Tamponad PEA Kollapsı veya Drenaj Sonrası Dekompresyon Sendromu',
    subtitle: 'Drenaj öncesi indüksiyon/PPV ile ani derin şok-PEA veya hızlı büyük drenaj sonrası akut pulmoner ödem',
    triggers: [
      'Drenaj öncesi Propofol/volatil bolusu, yüksek spinal, Beta-bloker veya yüksek PEEP/PPV',
      'Kronik büyük efüzyonun (> 1 L) dakikalar içinde tamamen boşaltılması (Perikardiyal Dekompresyon Sendromu)',
    ],
    recognition: [
      'İndüksiyon sonrası saniyeler içinde MAP < 40 mmHg, sıfırlanan ETCO₂ ve nabızsız elektriksel aktivite (PEA)',
      'Drenaj sonrası 1–24 saat içinde paradoksal desatürasyon, yaygın B-çizgileri, hipotansiyon ve yeni global LV/RV hipokinezisi (PDS)',
    ],
    immediateSteps: [
      'İNDÜKSİYON PEA KOLLAPSI (DRENAJ ÖNCESİ): Tüm anestezikleri KES, PEEP’i 0 yap (ventilasyon basınçlarını en aza indir!), hızlı 500 mL sıvı + Epinefrin bolusu (50–100 mcg / arrestte 1 mg) ver ve CERRAH / KARDİYOLOG SANİYELER İÇİNDE ACİL SUBKSİFOİD PERİKARDİYOSENTEZ VEYA PERİKARDİYOTOMİ YAPSIN! (Perikard boşalmadan göğüs kompresyonu tek başına başarısız olur!)',
      'DRENAJ SONRASI PERİKARDİYAL DEKOMPRESYON SENDROMU: Drenajı geçici klemple, FiO₂ %100 + PEEP/NIV uygula, sıvıyı kes, acil EKO/TEE ile ventrikül fonksiyonunu gör, Noradrenalin + Dobutamin/Milrinon (ve gereğinde Furosemid) ile destekle; refrakter vakada erken VA-ECMO aktive et.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=acls',
    portalEmergencyLabel: 'ACLS / PEA Kardiyak Arrest Protokolüne Git',
  },
  quickChecklist: [
    'EKO ile tamponad (RV diyastolik kollapsı) ve Tip A aort diseksiyonu dışlandı (diseksiyonsa direkt acil KVC!).',
    'Ağır tamponadda 1. seçenek olarak lokal anesteziyle uyanık perikardiyosentez değerlendirildi.',
    'GA zorunluysa hasta uyanıkken steril boyama/örtme ("prep & drape awake"), indüksiyon öncesi arter hattı + 2 kalın IV + hazır Noradrenalin/Epinefrin kuruldu.',
    'Propofol bolusu, yüksek spinal, Beta-bloker, Nitrogliserin, diüretik ve yüksek PEEP kesinlikle yasaklandı.',
    'Spontan solunum koruyan Ketamin (0,5–1 mg/kg) ve PPV gerekirse PEEP = 0 cmH₂O / düşük VT planlandı.',
    'Drenaj açılınca rebound hipertansiyon (vazopresörü hızla kes!) ve büyük kronik efüzyonda kademeli boşaltma (PDS önleme!) planlandı.',
    'Konstriktif perikardit / perikardiyektomide KH 75–95/dk, TEE, masif kanama ve KPB yedekliği hazırlandı.',
  ],
  contextualLinks: [
    {
      label: 'Akut Perikardit (İdiyopatik, Rekürren, Üremik, Dressler & Miyoperikardit)',
      href: '#arac=comorbidities&sub=acute-pericarditis',
      badge: 'Perikard',
    },
    {
      label: 'Restriktif Kardiyomiyopati & Amiloidoz (RCM vs Konstriktif Perikardit Ayrımı)',
      href: '#arac=comorbidities&sub=restrictive-cardiomyopathy',
      badge: 'Öksüz · KMP',
    },
    {
      label: 'Sağ Kalp Yetmezliği — RHF (RV Dolumu & İnterdependens)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Akut Dekompanse KY & Kardiyojenik Şok (ADHF · CHAMPIT)',
      href: '#arac=comorbidities&sub=acute-decompensated-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'ACLS / PEA Kardiyak Arrest — Acil Protokol',
      href: '#arac=emergencies&sub=acls',
      badge: 'Acil Kriz',
    },
    {
      label: 'Ketamin (Tamponad 1. Seçenek İndüksiyon)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
    {
      label: 'Norepinefrin & Epinefrin (Drenaj Öncesi Destek)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Adler Y, Charron P, Imazio M, et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases. Eur Heart J. 2015;36(42):2921-2964.',
      type: 'guideline',
      note: 'Tamponad tanı/triyaj skoru, uyanık perikardiyosentez önceliği, Tip A diseksiyon istisnası ve konstriktif perikardit yönetimi.',
    },
    {
      citation:
        'Prabhakar Y, Goyal A, Khalid N, et al. Pericardial decompression syndrome: A comprehensive review. World J Cardiol. 2019;11(12):282-291.',
      type: 'guideline',
      note: 'Hızlı büyük perikardiyal drenaj sonrası gelişen paradoksal ventriküler yetmezlik (PDS) mekanizması ve kademeli drenaj korunması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Pericardial Diseases (Tamponade & Constrictive Pericarditis).',
      type: 'textbook',
      note: '“Full, Fast, Tight”, spontan solunumun korunması, Ketamin önceliği, "prep & drape awake" ve perikardiyektomi yönetimi.',
    },
  ],
};
