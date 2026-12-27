import { ComorbidityDefinition } from '../../types/comorbidities';

export const hemopericardium: ComorbidityDefinition = {
  id: 'hemopericardium',
  name: 'Hemoperikardiyum (Akut Perikard İçi Kanama — Travma, Tip A Diseksiyon, İyatrojenik Perforasyon & Post-Mİ Rüptür)',
  englishName:
    'Hemopericardium (Acute Intrapericardial Hemorrhage) — Type A Aortic Dissection, Penetrating/Blunt Trauma, Iatrogenic Catheter/Lead Perforation, Post-MI Free-Wall Rupture, Anticoagulant Reversal, Clot/Non-Drainable Tamponade & Permissive Hypotension',
  shortCode: 'Hemoperikardiyum',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['hematolojik_onkolojik'],
  isOrphan: false,
  aliases: [
    'Hemoperikardiyum',
    'Hemopericardium',
    'Perikard İçi Kanama',
    'Hemorajik Perikardiyal Efüzyon',
    'Hemorajik Tamponad',
    'Tip A Aort Diseksiyonu Tamponad',
    'İyatrojenik Kardiyak Perforasyon',
    'TAVI Perforasyon',
    'AF Ablasyon Perforasyon',
    'Pacemaker Lead Perforasyonu',
    'Santral Kateter Perforasyonu',
    'Post-Mİ Serbest Duvar Rüptürü',
    'Kardiyak Travma',
    'eFAST Perikard',
    'Ototransfüzyon Perikard',
  ],
  tags: [
    { label: '100–250 mL Kan = Ölümcül! · Tip A Diseksiyon & Pıhtılı Kanamada Perikardiyosentez ✕ → Acil KVC!', tone: 'rose' },
    { label: 'Perfore Eden Kateteri / Lead’i ASLA Körlemesine Çekme! (Tıkaç Kalkar → Anında Eksangüinasyon!)', tone: 'amber' },
    { label: 'Antikoagülanı Derhal Tersine Çevir (Protamin / 4F-PCC / İdarusizumab) · 1:1:1 MTP + TXA!', tone: 'indigo' },
    { label: 'Permissive Hypotension (SKB 85–100) · “Prep & Drape Awake” + Ketamin + PEEP = 0 · KPB Hazır!', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESC Perikardit (2015 / 2025) & ESC Aort (2024) Kılavuzları · ATLS / EAST Travma · IRAD · Stoelting’s 8e · Kaplan’s Cardiac Anesthesia',
  summary:
    'Hemoperikardiyum, perikard kesesi içine aktif kanama birikmesidir ve standart seröz perikardiyal efüzyondan tamamen farklı, zamanla yarışan cerrahi-anestezik bir acildir. Esnemeyen fibröz perikard içine akut dolan yalnızca 100–250 mL kan dakikalar içinde ölümcül tamponad ve PEA arresti yaratır; üstelik hızlı arteriyel/kardiyak kanamada pıhtı oluştuğu için ince iğneyle perikardiyosentez sıklıkla başarısız olur! Yönetimi belirleyen beş hayati etiyoloji ve kural vardır: (1) Tip A Aort Diseksiyonu yırtığında agresif perikardiyosentez kan basıncını fırlatıp aort rüptürünü patlatacağından KONTRENDİKEDİR → hasta doğrudan acil KVC sternotomiye alınır; (2) İyatrojenik perforasyonda (santral kateter, pacemaker/ICD lead, TAVI, AF ablasyonu, PKG koroner perforasyonu) perfore eden kateter/lead cerrah göğsü açmadan ASLA körlemesine geri çekilmez (tıkacı çekmek ani eksangüinasyona yol açar!); (3) Aktif antikoagülan/trombolitik derhal spesifik antidotla (Protamin, 4F-PCC + K vitamini, İdarusizumab, Andeksanet, Kriyopresipitat) tersine çevrilir; (4) Travma, Tip A diseksiyon ve subakut post-Mİ serbest duvar rüptüründe aşırı sıvı/hipertansiyon koruyucu pıhtıyı yerinden oynatacağından cerrahi kontrole dek kontrollü hipotansiyon (permissive hypotension: SKB 85–100 mmHg) hedeflenir; (5) Cerrahi sternotomi/torakotomi için "prep & drape awake", 2 kalın IV (14–16 G) + rapid infuser + 1:1:1 masif transfüzyon + Traneksamik asit + Ketamin + PEEP = 0 cmH₂O + KPB yedekliği zorunludur.',
  redFlagBanner: {
    title: 'HEMOPERİKARDİYUM 5 ÖLÜMCÜL KURALI — TİP A DİSEKSİYONDA İĞNE YASAĞI, KATETERİ ÇEKME, PIHTILI KANAMA, ANTİKOAGÜLAN GERİ ÇEVİRME VE PERMİSSİVE HİPOTANSİYON',
    message:
      '1) TİP A AORT DİSEKSİYONU HEMOPERİKARDİYUMUNDA AGRESİF PERİKARDİYOSENTEZ ÖLDÜRÜR (ANİ KAN BASINCI SIÇRAMASI → FATAL AORT RÜPTÜRÜ!) — DOĞRUDAN ACİL KVC AMELİYATHANESİNE AL! 2) SANTRAL VENÖZ KATETER, PACEMAKER LEAD VEYA GİRİŞİMSEL KILIF PERFORASYONUNDA KATETERİ CERRAH GÖĞSÜ AÇMADAN ASLA GERİ ÇEKME — KATETER DELİĞİ TAMPONE EDİYOR OLABİLİR! 3) AKTİF KANAMADA PERİKARD İÇİNDE HIZLA KATI PIHTI OLUŞUR (EKO’DA EKOJENİK KİTLE) → İĞNE DRENAJI SIKLIKLA BAŞARISIZDIR, TEK KURTULUŞ ACİL STERNOTOMİ / TORAKOTOMİDİR! 4) TÜM ANTİKOAGÜLANLARI SANİYELER İÇİNDE TERSİNE ÇEVİR (HEPARİN → PROTAMİN · WARFARİN → 4F-PCC + K VİT · DABİGATRAN → İDARUSİZUMAB · FXa İNH → ANDEKSANET / 4F-PCC · TROMBOLİTİK → KRİYOPRESİPİTAT + TXA)! 5) TRAVMA, DİSEKSİYON VE SUBAKUT POST-Mİ RÜPTÜRDE CERRAHİ KONTROLE DEK AŞIRI HİPERTANSİYONDAN KAÇIN (PERMİSSİVE HİPOTANSİYON: SKB 85–100 mmHg) — ANİ SKB > 120–140 PIHTIYI PATLATIR!',
  },
  cockpitHighlights: [
    {
      label: 'Kritik Hacim & Pıhtı',
      value: '100–250 mL = Arrest · Pıhtı → KVC!',
      detail: 'Akut kanama hızla pıhtılaşır; kateter tıkanır! İğne drenajına saplanıp kalma → acil sternotomi / sol torakotomi + KPB!',
      tone: 'rose',
    },
    {
      label: 'Tip A & Kateter Kuralı',
      value: 'Tip A İğne ✕ · Kateteri ÇEKME!',
      detail: 'Tip A diseksiyonda perikardiyosentez rüptür yapar! Perfore eden SVK/lead’i cerrah kalbi görene kadar yerinde bırak!',
      tone: 'amber',
    },
    {
      label: 'Antidot & Kanama',
      value: 'Protamin · 4F-PCC · 1:1:1 MTP',
      detail: 'Antikoagülanı derhal geri çevir! 2 kalın IV (14–16 G) + rapid infuser + TXA + Ca²⁺ + TEG/ROTEM (+ steril ototransfüzyon).',
      tone: 'indigo',
    },
    {
      label: 'Tansiyon & İndüksiyon',
      value: 'SKB 85–100 · Ketamin · PEEP 0',
      detail: 'Cerrahi kontrole dek permissive hypotension (pıhtıyı patlatma!), "Prep & Drape Awake", spontan solunum, Propofol ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Akut Kanamanın Dik Basınç-Hacim Eğrisi (100–250 mL Ölümcül Eşik!): Fibröz perikard akut gerilemediği için kalp boşluğu, koroner arter veya çıkan aorttan dakikalar içinde sızan yalnızca 100–250 mL kan perikard içi basıncı 20–30 mmHg’ye fırlatır, diyastolik doluşu durdurur ve hızla PEA kardiyak arrestine yol açar.',
    'Defibrinasyon vs Akut Pıhtılaşma & İntrakardiyak Ponksiyon Ayrımı: Yavaş kronik hemorajik efüzyonlarda (malignite, üremi) kalbin sürekli çalkalama hareketi kanı defibrine eder — bu nedenle aspire edilen kan pıhtılaşmaz ve hematokriti periferik kandan düşüktür. Buna karşın aktif hızlı hemoperikardiyumda (travma, Tip A diseksiyon, perforasyon, post-kardiyotomi) taze kan hızla katı pıhtıya dönüşür (EKO’da ekojenik trombüs kütlesi!) ve ince drenaj kateterini tıkayarak cerrahi eksplorasyonu zorunlu kılar. Uyarı: Perikardiyosentezde çekilen parlak/koyu kan tüpte hızla pıhtılaşıyorsa iğne yanlışlıkla ventrikül içine girmiş olabilir → derhal ajite salin kontrast EKO ile kateter yerini doğrula!',
    '“Pop-the-Clot” (Pıhtı Patlatma) Mekanizması & Permissive Hypotension: Penetran kardiyak yaralanma, Tip A aort diseksiyonu ve subakut post-Mİ serbest duvar rüptüründe yırtık ağzını geçici olarak tıkayan kırılgan bir pıhtı ve perikardiyal karşı basınç hastayı ameliyathaneye kadar hayatta tutabilir. Cerrahi kontrol sağlanmadan agresif sıvı/vazopresör ile kan basıncını 130–160 mmHg’ye çıkarmak veya Tip A diseksiyonda agresif perikardiyosentez yapmak bu pıhtıyı yerinden fırlatıp saniyeler içinde kontrolsüz eksangüinasyona yol açar!',
    'İyatrojenik Perforasyonda “Tıkaç Etkisi”: Santral venöz kateter (sağ atriyum/VCS/RV perforasyonu), geçici/kalıcı pacemaker lead’i, transseptal kılıf veya TAVI kateteri kalp duvarını deldiğinde cihazın kendisi deliği kısmen tıkayabilir. Kateteri kateter laboratuvarında veya YBÜ’de cerrahi yedeklik olmadan geri çekmek deliği tamamen açarak ani masif hemoperikardiyuma neden olur!',
    'Kateter Laboratuvarı Ototransfüzyon Prensibi: Steril girişimsel perforasyonda (AF ablasyonu, TAVI, PKG) malignite veya enfeksiyon yoksa ve çekilen kan pıhtısızsa, perikarddan aspire edilen taze kan standart mikropor filtreli kan seti / cell saver üzerinden doğrudan santral/geniş periferik venden hastaya geri verilebilir (kan gelene dek hayati köprü; ancak aşırı defibrine kan geri verimi koagülopatiyi artırabileceğinden TDP/fibrinojen takibi yapılır!).',
  ],
  severityClassification: {
    title: 'Hemoperikardiyum 5 Ana Etiyolojisi ve Acil Cerrahi / Anestezi Karar Matrisi',
    rows: [
      {
        stage: '1. Tip A Aort Diseksiyonu Rüptürüne Bağlı Hemoperikardiyum',
        criteria:
          'Yırtıcı göğüs/sırt ağrısı, nabız/tansiyon farkı, BT/TEE’de çıkan aortta intimal flep + hemoperikardiyum/tamponad.',
        anestheticImplication:
          'PERİKARDİYOSENTEZ KONTRENDİKE (aort rüptürünü patlatır!) → DOĞRUDAN ACİL KVC STERNOTOMİ & KPB! Yalnızca ameliyathaneye yetişemeyecek derin arrest eşiğinde çok küçük (10–30 mL) aspirasyonla SKB 80–90 mmHg hedeflenir.',
      },
      {
        stage: '2. İyatrojenik Perforasyon (AF Ablasyon · TAVI · PKG · Pacemaker Lead · SVK)',
        criteria:
          'Girişim sırasında veya saatler içinde ani hipotansiyon, floroskopide kalp gölgesinin hareketsizleşmesi, acil TTE/TEE’de hızla büyüyen efüzyon.',
        anestheticImplication:
          'PERFORE EDEN KATETERİ / LEAD’İ ASLA ÇEKME! Derhal antikoagülanı tersine çevir (Protamin / İdarusizumab / 4F-PCC), acil EKO-kılavuzlu perikardiyosentez + steril filtreli ototransfüzyon; kanama devam ederse veya pıhtı tıkarsa acil KVC sternotomi + KPB!',
      },
      {
        stage: '3. Penetran / Künt Göğüs Travması (Kardiyak Yaralanma)',
        criteria:
          'Toraks/epigastrik ("cardiac box") bıçak/ateşli silah veya yüksek enerjili künt travma, pozitif eFAST (subksifoid pencerede sıvı/pıhtı), şok veya PEA.',
        anestheticImplication:
          'Zaman kaybetmeden ACİL CERRAHİ STERNOTOMİ / SOL ANTEROLATERAL TORAKOTOMİ! Permissive hypotension (SKB 85–95 mmHg), 1:1:1 MTP + IV Traneksamik asit 1 g, "prep & drape awake" + Ketamin + PEEP = 0!',
      },
      {
        stage: '4. Post-Mİ Sol Ventrikül Serbest Duvar Rüptürü (Subakut / Akut · 1–14. Gün)',
        criteria:
          'Yakın transmural Mİ sonrası ani göğüs ağrısı, bradikardi/hipotansiyon/EMD (PEA), TTE’de ekojenik pıhtılı hemoperikardiyum.',
        anestheticImplication:
          'Akut rüptür genellikle saniyeler içinde fataldir; subakut (pıhtıyla sınırlanmış) rüptürde aşırı hipertansiyon/sıvıdan kaçın (SKB 85–95 mmHg), yüksek doz inotrop/vazopresörle pıhtıyı patlatma → ACİL KVC yama/dikiş onarımı + KPB!',
      },
      {
        stage: '5. Post-Kardiyotomi · Antikoagülan / Trombolitik · Üremik · Malign Hemoperikardiyum',
        criteria:
          'Kalp cerrahisi sonrası loküle pıhtı (TEE tanısal!) veya antikoagülan/üremi/malignite zemininde kanamalı efüzyon.',
        anestheticImplication:
          'Post-kardiyotomide acil re-sternotomi; antikoagülan/trombolitikte derhal antidot + kriyopresipitat; üremide Desmopressin (0,3 mcg/kg) + heparinsiz yoğun hemodiyaliz; malignitede uyanık drenaj + pencere.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Önce Etiyolojiyi Ayır: Tip A Diseksiyon, Travma, Post-Mİ Rüptür ve Loküle Pıhtıda İğneyle Oyalanma → ACİL KVC!',
      content:
        'Standart seröz tamponadda uyanık perikardiyosentez 1. seçenekken, Tip A aort diseksiyonunda perikardiyosentez fatal aort rüptürünü tetiklediği için KONTRENDİKEDİR! Travmatik kardiyak rüptürde, subakut post-Mİ serbest duvar rüptüründe ve loküle pıhtılı post-kardiyotomi hemoperikardiyumunda ise pıhtı iğneyi tıkar — tek kurtarıcı tedavi saniyeler içinde cerrahi sternotomi/torakotomi ve gerekirse KPB’dir.',
    },
    {
      number: 2,
      title: 'İyatrojenik Perforasyonda Perfore Eden Kateteri veya Lead’i Cerrah Görmeden ASLA Geri Çekme!',
      content:
        'Santral venöz kateter (özellikle sağ atriyum/RV içine itilmiş sert kateter), pacemaker/ICD lead’i, transseptal kılıf veya TAVI cihazı perforasyon yaptığında cihazın gövdesi yırtığı geçici olarak tıkıyor olabilir. Kateteri yerinde sabitle, derhal antikoagülanı tersine çevir, kan ürünlerini hazırlat ve KVC ekibi ameliyathanede göğsü açıp yırtığı doğrudan kontrol altına alana kadar geri çekme!',
    },
    {
      number: 3,
      title: 'Antikoagülan ve Trombolitikleri İlk Dakikada Spesifik Antidotla Tersine Çevir',
      content:
        'Hemoperikardiyumun en hızlı kontrol edilebilir bileşeni pıhtılaşma bozukluğudur: UFH → Protamin (1 mg/100 Ü yavaş IV); Warfarin → 4F-PCC (25–50 Ü/kg) + IV K1 vitamini 10 mg; Dabigatran → İdarusizumab 5 g IV; Apiksaban/Rivaroksaban → Andeksanet alfa veya 4F-PCC (50 Ü/kg); Trombolitik → Kriyopresipitat (10 Ü) / Fibrinojen konsantresi (2–4 g) + TXA; Üremi → Desmopressin (0,3 mcg/kg IV). Not: Cerrahi acil KPB’ye girilecekse tam Protamin zamanlaması KVC/perfüzyonistle koordine edilir!',
    },
    {
      number: 4,
      title: '“Permissive Hypotension” (SKB 85–100 mmHg) vs Tamponad Koruması — Pıhtıyı Patlatma!',
      content:
        'Travma, Tip A diseksiyon ve subakut post-Mİ rüptürde cerrahi kontrol sağlanana kadar aşırı sıvı resüsitasyonu ve agresif vazopresörle SKB’yi > 120–140 mmHg’ye fırlatmak yırtıktaki pıhtıyı patlatıp ani ölümcül kanamaya yol açar! Hedef serebral/koroner perfüzyonu sürdüren en düşük güvenli basınçtır (SKB 85–100 mmHg, MAP 60–65 mmHg); cerrah kanamayı dikip kontrol altına aldıktan sonra normal tansiyona çıkılır.',
    },
    {
      number: 5,
      title: 'İndüksiyon Altın Standardı: “Prep & Drape Awake” + Ketamin + Spontan Solunum + PEEP = 0 + 1:1:1 MTP',
      content:
        'Ameliyathanede hasta uyanıkken steril boyama ve örtme yapılır, 2 adet 14–16 G IV + rapid infuser + arter hattı kurulur, 1:1:1 eritrosit/TDP/trombosit ve Traneksamik asit hazır bekler. Cerrah neşter elinde hazırken düşük doz Ketamin (0,5–1 mg/kg) ile spontan solunum korunarak (veya saniyeler içinde sternotomi eşliğinde PEEP = 0 cmH₂O ile) indüksiyon yapılır; Propofol ve yüksek PEEP anında PEA arresti yaratır!',
    },
    {
      number: 6,
      title: 'Perikard Açıldığı Saniyede İki Ani Kriz: Masif Fışkıran Kanama & Rebound Hipertansiyon!',
      content:
        'Perikard kesesi kesilip tamponad basıncı kalktığında iki zıt tablo anında gelişebilir: (A) Tamponad basıncının bastırdığı arteriyel/kardiyak yırtık aniden fışkırarak masif kanamaya döner (rapid infuser + 1:1:1 MTP + acil KPB!) veya (B) Drenajla kalp rahatlayıp endojen katekolaminlerle SKB 200+ mmHg’ye fırlayarak yeni atılmış sütürleri/aort yırtığını patlatır (vazopresörü saniyeler içinde kapat, kısa etkili Esmolol/Nitrogliserin hazırla!).',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistemik Kan Basıncı (Cerrahi Kontrol Öncesi)',
      direction: 'avoid_swing',
      target: 'Permissive Hypotension: SKB 85–100 mmHg · MAP 60–65 mmHg (Tip A/Travma/Rüptürde SKB > 110–120 ✕!)',
      rationale: 'MAP < 55 koroner/beyin hipoperfüzyonu ve arrest yapar; ancak cerrahi kontrol öncesi SKB > 120–140 yırtıktaki pıhtıyı patlatıp eksangüinasyona yol açar!',
    },
    {
      parameter: 'Kalp Hızı',
      direction: 'up',
      target: 'Tamponad fizyolojisinde 85–110/dk koru (Tip A diseksiyonda tamponad YOKSA anti-impuls < 60/dk!)',
      rationale: 'Tamponadlı hemoperikardiyumda taşikardi yaşamı sürdüren kompansasyondur (Beta-bloker ✕!); ancak tamponad açıldıktan sonra Tip A diseksiyonda sütür koruması için hız kontrolüne geçilir.',
    },
    {
      parameter: 'İntratorasik Basınç & Ventilasyon',
      direction: 'down',
      target: 'Sternotomi / drenaja kadar SPONTAN SOLUNUM · PPV zorunluysa PEEP = 0 cmH₂O, VT 5–6 mL/kg',
      rationale: 'Pozitif basınç ve PEEP venöz dönüşü sıfırlayıp hemoperikardiyumda ani PEA arresti oluşturur.',
    },
    {
      parameter: 'Koagülasyon & Oksijen Taşıma (MTP)',
      direction: 'up',
      target: '1:1:1 Eritrosit:TDP:Trombosit · Fibrinojen > 200 mg/dL · İyonize Ca²⁺ > 1,1 mmol/L · Sıcaklık > 36 °C',
      rationale: 'Ölümcül triadı (hipotermi, asidoz, koagülopati) kırmadan perikard içi kanama cerrahi olarak bile durdurulamaz.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Tüm Antikoagülanlar (Heparin, DMAH, Warfarin, DOAK) ve Trombolitikler (Cerrahi KPB Dışında!)',
        detail: 'Perikard içi kanamayı durdurulamaz hale getirip hızla fatal tamponada ve eksangüinasyona yol açar.',
        alternative: 'Derhal spesifik antidotla tersine çevir (Protamin, 4F-PCC, İdarusizumab, Andeksanet, Kriyopresipitat). Yalnızca acil KPB kanülasyonu anında KVC ile heparin verilir',
      },
      {
        agent: 'Agresif Perikardiyosentez — Tip A Aort Diseksiyonu Hemoperikardiyumunda!',
        detail: 'Perikard içi tamponad basıncının aniden boşalması sistolik kan basıncını fırlatıp aort yırtığını genişleterek saniyeler içinde fatal rüptür yapar (IRAD verisi!).',
        alternative: 'Doğrudan acil KVC sternotomi + KPB; yalnızca ameliyathaneye yetişemeyecek derin arrest eşiğinde 10–30 mL çok küçük kontrollü aspirasyon (hedef SKB 80–90 mmHg)',
      },
      {
        agent: 'Standart Propofol Bolusu, Yüksek Spinal Anestezi, Diüretik (Furosemid), Nitrogliserin ve Yüksek PEEP',
        detail: 'Hemoperikardiyum + tamponadda sempatik tonusu, venöz dönüşü ve SVR’yi aynı anda yok ederek saniyeler içinde PEA arresti yapar.',
        alternative: '“Prep & Drape Awake” + düşük doz Ketamin (0,5–1 mg/kg) + spontan solunum / PEEP = 0 cmH₂O',
      },
      {
        agent: 'Aşırı Kristaloid Resüsitasyonu (> 1–2 L SF) & Kontrolsüz Hipertansiyon (Cerrahi Kontrol Öncesi)',
        detail: 'Dilüsyonel koagülopati, hipotermi ve "pop-the-clot" (pıhtı patlatma) ile kanamayı katlar.',
        alternative: 'Sıcak 1:1:1 kan ürünleri + Traneksamik asit + permissive hypotension (SKB 85–100 mmHg)',
      },
    ],
    caution: [
      {
        agent: 'Protamin Sülfat (Heparin Nötralizasyonu)',
        detail: 'Hızlı IV bolusu şiddetli sistemik hipotansiyon, anafilaktoid reaksiyon ve akut pulmoner vazokonstriksiyon (RV yetmezliği!) yapabilir; ayrıca hasta dakikalarda KPB’ye girecekse zamanlama KVC ile konuşulmalıdır.',
        alternative: 'Yavaş IV infüzyon (≤ 50 mg / 10 dk, arter hattı altında!) ve KPB kararıyla koordinasyon',
      },
      {
        agent: 'Ototransfüzyon (Perikarddan Aspire Edilen Kanın Geri Verilmesi)',
        detail: 'Kateter laboratuvarında steril, pıhtısız iyatrojenik perforasyonda hayat kurtarıcı köprüdür; ancak malignite/enfeksiyon varsa KONTRENDİKEDİR ve defibrine kan koagülopatiyi derinleştirebilir.',
        alternative: 'Yalnızca steril/malignitesiz iyatrojenik perforasyonda 40 mikron filtreli / cell saver ile geri ver + eş zamanlı TDP/fibrinojen ve TEG/ROTEM takip et',
      },
      {
        agent: 'Yüksek Doz Vazopresörler (Noradrenalin / Epinefrin)',
        detail: 'Derin şokta hayat kurtarır ancak perikard açıldığı saniyede SKB’yi > 200 mmHg’ye fırlatıp kardiyak sütürleri veya aort yırtığını patlatabilir!',
        alternative: 'Cerrahi açılış saniyesinde elin pompa üzerinde olsun — kan basıncı yükseldiği an vazopresörü hemen azalt/kapat!',
      },
    ],
    preferred: [
      {
        agent: 'Ketamin (0,5–1 mg/kg IV) + Spontan Solunum / “Prep & Drape Awake”',
        detail: 'Tamponadlı hemoperikardiyumda sempatik tonusu, SVR’yi ve spontan solunumu koruyarak cerrah göğsü açana dek en güvenli köprüyü sağlar.',
      },
      {
        agent: 'Spesifik Antikoagülan Antidotları (Protamin · 4F-PCC + K Vit · İdarusizumab · Andeksanet) & Kriyopresipitat',
        detail: 'Altta yatan farmakolojik kanamayı dakikalar içinde durdurarak hem cerrahi hem perkütan kontrol şansını katlar.',
      },
      {
        agent: 'Traneksamik Asit (1 g IV 10 dk’da + 1 g 8 saatte) & 1:1:1 Masif Transfüzyon + Kalsiyum Klorür',
        detail: 'Travma (CRASH-2) ve majör kardiyak kanamada mortaliteyi azaltır; iyonize Ca²⁺ > 1,1 mmol/L hem koagülasyon hem miyokart kasılması için zorunludur.',
      },
      {
        agent: 'Desmopressin (DDAVP 0,3 mcg/kg IV — Üremik / Antiplatelet Hemoperikardiyumda)',
        detail: 'vWF ve Faktör VIII salınımını artırarak üremik ve antiplatelet ilişkili perikard içi kanamayı hızla azaltır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Tüm Antikoagülanlar (Warfarin, Apiksaban, Rivaroksaban, Dabigatran, DMAH, UFH) & Antiplateletler',
        action: 'hold',
        actionLabel: 'DERHAL KES & ANTİDOTLA TERSİNE ÇEVİR',
        timing: 'Hemoperikardiyum tanısı konduğu saniyede tüm antikoagülan/antiplateletler durdurulur ve antidot + kan ürünü protokolü başlatılır',
        rationale: 'Aktif perikard içi kanamada her dakika ölümcül tamponad ve eksangüinasyon demektir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Hemoperikardiyum — Herhangi Bir Elektif Non-Kardiyak Cerrahi',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE — Acil Kardiyak / KVC Müdahalesi',
      detail: 'Hemoperikardiyum yaşamı tehdit eden akut kardiyak acildir; etiyoloji tamamen tedavi edilmeden hiçbir elektif cerrahi yapılamaz.',
    },
    {
      condition: 'Akut Hemoperikardiyum İçin Acil Sternotomi / Torakotomi / KVC Onarımı / İyatrojenik Kurtarma',
      decision: 'proceed',
      decisionLabel: 'DERHAL ACİL MÜDAHALE — “Prep & Drape Awake”, Antidot, 1:1:1 MTP & KPB Hazır',
      detail: 'Dakikalar içinde cerrahi hemostaz ve dekompresyon tek hayat kurtarıcı yaklaşımdır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyolojiyi saniyeler içinde ayır: Tip A aort diseksiyonu, penetran/künt göğüs travması ("cardiac box"), kateter laboratuvarı/SVK/pacemaker perforasyonu, son 14 günde Mİ (serbest duvar rüptürü), son günlerde kalp cerrahisi (loküle pıhtı) veya antikoagülan/üremi.',
        'Kullanılan tüm antikoagülan/antiplatelet/trombolitik ilaçların son doz saati anında öğrenilir; şok, JVD, pulsus paradoksus ve bilinç durumu hızla değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Acil Yatak Başı eFAST / TTE (Post-Kardiyotomide & Tip A Şüphesinde TEE!): Perikardiyal sıvı + ekojenik katı PIHTI varlığı, RA/RV diyastolik kollapsı, çıkan aortta diseksiyon flebi ve LV serbest duvarında psödoanevrizma/yırtık.',
        'Hemodinami izin veriyorsa Tip A diseksiyon şüphesinde acil BT aortografi — ancak unstabil şokta BT’ye gitme, doğrudan ameliyathanede TEE ile tanı koy!',
        'Acil Laboratuvar & Kan Bankası: Tip/Cross-match (acil 0-negatif/gruba uygun hazır eritrosit + TDP + trombosit!), Hb/Htc, trombosit, INR/aPTT, fibrinojen, TEG/ROTEM, AKG/laktat, iyonize Ca²⁺ ve üre/kreatinin.',
      ],
      optimizationAndConsults: [
        'KVC + Perfüzyonist (KPB!) + Kan Bankası (MTP) + Girişimsel Kardiyoloji saniyeler içinde aynı anda aktive edilir.',
        'Antikoagülan tersine çevirme (Protamin / 4F-PCC / İdarusizumab / Andeksanet / Kriyopresipitat) ameliyathaneye taşınırken derhal başlatılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Altın Standart: “Prep and Drape Awake” — hasta uyanık ve spontan solurken steril boyama/örtme, 2 kalın IV (14–16 G) + rapid infuser + arter hattı + hazır KPB ekibi; cerrah neşter elinde hazırken düşük doz Ketamin (0,5–1 mg/kg) ile indüksiyon!',
        'İyatrojenik kateter laboratuvarı perforasyonunda (pıhtısız & Tip A değilse): Lokal anesteziyle uyanık acil perikardiyosentez + steril filtreli ototransfüzyon; kanama durmazsa hasta kateter yerinde sabitken doğrudan acil KVC ameliyathanesine alınır!',
      ],
      monitoringAndAccess: [
        'İndüksiyon öncesi invaziv arter hattı (cerrahiyi geciktirmeden!), en az 2 adet 14–16 G periferik IV veya büyük çaplı santral introducer (rapid infuser bağlı!), 5-derivasyon EKG, yapışık defibrilatör pedleri, çekirdek ısı + aktif ısıtıcı ve İntraoperatif TEE (yırtık yeri, aort flebi, pıhtı ve onarım doğrulaması!).',
      ],
      airwayManagement: [
        'Spontan solunumu perikard açılana kadar mümkün olduğunca koru; entübasyon cerrah sternotomiyi/torakotomiyi açmaya hazır saniyede minimal basınçlı (PEEP = 0 cmH₂O) uygulanır.',
      ],
      inductionAndMaintenance: [
        'Ketamin (0,5–1 mg/kg yavaş titre; derin şokta 0,25–0,5 mg/kg) + düşük doz Fentanil/Midazolam (farkındalık koruması hemoperikardiyum açılıp tansiyon düzelince artırılır); Propofol bolusundan kesin kaçın!',
        'Perikard açıldığı saniye iki duruma hazır ol: (1) Fışkıran aktif kanama → rapid infuser 1:1:1 MTP + acil KPB; (2) Rebound hipertansiyon (> 180–200 mmHg) → vazopresörü anında kapat + Esmolol/Nitrogliserin ile sütür/aort yırtığını koru!',
      ],
      ventilationFluidPosition: [
        'Drenaj/sternotomi öncesi PEEP = 0 cmH₂O, VT 5–6 mL/kg; göğüs açılıp hemostaz sağlanınca standart koruyucu ventilasyona geçilir.',
        'Sıcak 1:1:1 masif transfüzyon + Traneksamik asit + Kalsiyum klorür + TEG/ROTEM kılavuzluğunda hedefe yönelik fibrinojen/trombosit replasmanı; cerrahi hemostaz öncesi aşırı kristaloid ve SKB > 100–110 mmHg’den kaçın!',
      ],
      emergenceAndExtubation: [
        'Tüm akut hemoperikardiyum cerrahisi hastaları entübe olarak KVC YBÜ’ye devredilir (yeniden kanama, koagülopati, düşük kardiyak debi ve PDS izlemi!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'KVC YBÜ’de 48–72 saat yakın takip: mediastinal dren çıktısı (ani artma = cerrahi kanama; ani durma + hipotansiyon = loküle re-tamponad!), seri Hb/fibrinojen/TEG/laktat, TTE/TEE ve böbrek/nörolojik fonksiyon izlemi.',
      ],
      analgesiaStrategy: [
        'Multimodal YBÜ analjezisi (Parasetamol + titre opioid); cerrahi kanama riski geçene dek NSAİİ ve nöroaksiyel bloktan kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Hemoperikardiyum sonrası perikard kesesinde kalan kan ürünleri haftalar-aylar içinde Post-Kardiyak Hasar Sendromu (PCIS) veya geç Konstriktif Perikardit geliştirebilir → taburculukta Kardiyoloji + TTE takibi planlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hemopericardium-reversal-table',
      title: 'Hemoperikardiyumda Acil Antikoagülan & Hemostaz Tersine Çevirme Kartı',
      badge: 'Acil Antidotlar',
      tone: 'rose',
      items: [
        'Unfraksiyone Heparin (UFH): Protamin sülfat — son 30–60 dk’daki her 100 Ü UFH için 1 mg yavaş IV (maks. 50 mg/doz, ≤ 5 mg/dk); ACT ile doğrula!',
        'Düşük Molekül Ağırlıklı Heparin (Enoksaparin): < 8 saat ise her 1 mg Enoksaparin için 1 mg Protamin (8–12 sa: 0,5 mg) — kısmi (%60) nötralizasyon sağlar.',
        'Warfarin (VKA): 4-Faktörlü Protrombin Kompleks Konsantresi (4F-PCC: 25–50 Ü/kg IV — INR’ye göre) + IV K1 Vitamini 10 mg (yavaş infüzyon).',
        'Dabigatran: İdarusizumab 5 g IV (2 × 2,5 g hızlı infüzyon); erişilemiyorsa 4F-PCC / aPCC + aktif hemodiyaliz.',
        'Apiksaban / Rivaroksaban / Edoksaban: Andeksanet alfa (varsa) veya 4F-PCC 50 Ü/kg IV.',
        'Trombolitik (Alteplaz/Tenekteplaz) & Üremik Kanama: Trombolitikte 10 Ü Kriyopresipitat (veya 2–4 g Fibrinojen konsantresi) + IV Traneksamik asit 1 g; üremik kanamada IV Desmopressin (DDAVP) 0,3 mcg/kg + kriyopresipitat!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Hemoperikardiyumda Ani Eksangüinasyon / PEA Arresti (Kateter Laboratuvarı, Travma veya Perikard Açılışında)',
    subtitle: 'İlk 60 Saniyede Cerrahi Hemostaz, Pıhtı Boşaltma ve Acil KPB Kurtarma Protokolü',
    triggers: [
      'Tip A diseksiyon veya travmatik/iyatrojenik yırtığın perikard açılınca ani fışkıran kanamaya dönmesi',
      'Perfore eden kateterin/lead’in erken geri çekilmesi veya pıhtı tıkalı tamponadda PEA arresti',
      'İndüksiyon Propofol/PPV ile ani venöz dönüş çöküşü',
    ],
    recognition: [
      'Saniyeler içinde MAP < 40 mmHg, sıfırlanan ETCO₂, PEA arresti veya cerrahi sahada durdurulamayan aktif arteriyel/kardiyak kanama',
      'Perikardiyosentez kateterinden hiç sıvı gelmemesi (katı pıhtı!) veya aspire edilen kanın tüpte hızla pıhtılaşması (intrakardiyak ponksiyon / aktif arteriyel rüptür!)',
    ],
    immediateSteps: [
      '1. YARDIM + KVC + PERFÜZYONİST + MTP AKTİVE ET: Tüm vazodilatör/anestezikleri KES, PEEP’i 0 cmH₂O yap, FiO₂ 1,0 ver; perfore eden kateter/lead varsa YERİNDE SABİT TUT!',
      '2. PIHTILI TAMPONAD / TRAVMA / POST-KARDİYOTOMİ PEA’SI: Perikard boşalmadan dış göğüs kompresyonu etkisizdir → cerrah saniyeler içinde ACİL STERNOTOMİ / SOL ANTEROLATERAL TORAKOTOMİ ile perikardı açıp pıhtıyı boşaltır ve yırtığa dijital bası / Foley kateter tamponadı uygular!',
      '3. MASİF KANAMA & ANTİDOT: Rapid infuser’dan sıcak 1:1:1 Eritrosit + TDP + Trombosit bas, IV Traneksamik asit 1 g + Kalsiyum klorür 1 g ver, antikoagülan antidotunu uygula (KPB’ye geçilmeyecekse!); aktif kontrolsüz yırtıkta DERHAL ACİL KPB (heparinizasyon + santral/femoral kanülasyon) başlat!',
      '4. YALNIZCA STERİL İYATROJENİK PIHTISIZ PERFORASYONDA (Kateter Lab): Acil EKO-kılavuzlu perikardiyosentez + 40 mikron filtreli ototransfüzyon + Protamin/antidot ile köprü kurup kanama sebat ediyorsa hemen KVC ameliyathanesine taşı!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon (MTP) & Hemorajik Şok Protokolünü Aç',
  },
  quickChecklist: [
    'Etiyoloji hızla ayrıldı (Tip A diseksiyon → perikardiyosentez YASAK, direkt KVC! · Travma / post-Mİ rüptür / loküle pıhtı → acil cerrahi!)',
    'İyatrojenik perforasyonda perfore eden kateter/lead/kılıf cerrah kalbi açana kadar yerinde sabitlendi (ASLA körlemesine çekilmedi!)',
    'Tüm antikoagülan/trombolitikler (Protamin, 4F-PCC + K vit, İdarusizumab, Andeksanet, Kriyopresipitat, üremide DDAVP) tersine çevirme planına alındı',
    '2 kalın IV (14–16 G) + rapid infuser + 1:1:1 MTP kan ürünleri + Traneksamik asit + Kalsiyum klorür + KPB yedekliği hazırlandı',
    '“Prep & Drape Awake”, indüksiyon öncesi arter hattı, Ketamin (0,5–1 mg/kg), PEEP = 0 ve cerrahi kontrole dek permissive hypotension (SKB 85–100) planlandı',
    'Perikard açılınca ani fışkıran kanama (MTP/KPB) ve ani rebound hipertansiyon (vazopresörü kapat + Esmolol/GTN!) için çift senaryo hazırlandı',
  ],
  contextualLinks: [
    {
      label: 'Kardiyak Tamponad (“Full-Fast-Tight”, Uyanık Drenaj & PDS)',
      href: '#arac=comorbidities&sub=cardiac-tamponade',
      badge: 'Perikard',
    },
    {
      label: 'Aort Diseksiyonu (Tip A / Tip B Anti-İmpuls & Non-Aortik Cerrahi)',
      href: '#arac=comorbidities&sub=aortic-dissection',
      badge: 'Aort',
    },
    {
      label: 'Perikardiyal Efüzyon (Tamponadsız Pre-Op Triyaj & PAH Yasağı)',
      href: '#arac=comorbidities&sub=pericardial-effusion',
      badge: 'Perikard',
    },
    {
      label: 'Dressler Sendromu & PCIS (Post-Mİ Serbest Duvar Rüptürü & NSAİİ Yasağı)',
      href: '#arac=comorbidities&sub=dressler-syndrome',
      badge: 'Perikard',
    },
    {
      label: 'Akut Perikardit (Antikoagülasyon Hemoperikardiyum Tuzağı)',
      href: '#arac=comorbidities&sub=acute-pericarditis',
      badge: 'Perikard',
    },
    {
      label: 'Konstriktif Perikardit (Hemoperikardiyum Sonrası Geç Konstriksiyon)',
      href: '#arac=comorbidities&sub=constrictive-pericarditis',
      badge: 'Perikard',
    },
    {
      label: 'Masif Transfüzyon & Hemorajik Şok (MTP 1:1:1)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil Kriz',
    },
    {
      label: 'ACLS / PEA Kardiyak Arrest — Acil Protokol',
      href: '#arac=emergencies&sub=acls',
      badge: 'Acil Kriz',
    },
    {
      label: 'Traneksamik Asit Protokolü (CRASH-2 · Kardiyak Hemostaz)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
    {
      label: 'Ketamin Protokolü (Tamponadlı Hemoperikardiyum İndüksiyonu)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
    {
      label: 'Heparin & Protamin Protokolü (Antikoagülasyon Yönetimi)',
      href: '#tedavi=heparin',
      badge: 'İlaç',
    },
    {
      label: 'Warfarin Protokolü (4F-PCC & K Vitamini Tersine Çevirme)',
      href: '#tedavi=warfarin',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Mazzolai L, Teixido-Tura G, Lanzi S, et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases & Isselbacher EM, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease.',
      type: 'guideline',
      note: 'Tip A aort diseksiyonu kaynaklı hemoperikardiyumda agresif perikardiyosentez kontrendikasyonu ve doğrudan acil KVC onarımı önceliği.',
    },
    {
      citation:
        'Adler Y, Charron P, Imazio M, et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases & 2025 ESC Guidelines for the management of myocarditis and pericarditis.',
      type: 'guideline',
      note: 'Hemoperikardiyum etiyolojileri, antikoagülan/trombolitik kanama riski, iyatrojenik perforasyon ve post-kardiyotomi cerrahi drenaj endikasyonları.',
    },
    {
      citation:
        'Holmes DR Jr, Nishimura R, Fountain R, Turi ZG. Iatrogenic pericardial effusion and tamponade in the percutaneous intracardiac intervention era. JACC Cardiovasc Interv. 2009;2(8):705-717.',
      type: 'guideline',
      note: 'Kateter laboratuvarı perforasyonlarında perfore eden cihazın korunması, antikoagülasyon tersine çevirme, filtreli ototransfüzyon ve cerrahi geçiş algoritması.',
    },
    {
      citation:
        'CRASH-2 Trial Collaborators (Lancet 2010) & ATLS 10th Ed. / Kaplan’s Cardiac Anesthesia (8th Ed.) — Traumatic Hemopericardium, Post-MI Free-Wall Rupture & Massive Hemorrhage.',
      type: 'textbook',
      note: 'Penetran/künt kardiyak travmada eFAST, permissive hypotension, 1:1:1 MTP, Traneksamik asit ve acil sternotomi/torakotomi anestezi yönetimi.',
    },
  ],
};
