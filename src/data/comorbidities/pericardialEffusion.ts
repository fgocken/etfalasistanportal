import { ComorbidityDefinition } from '../../types/comorbidities';

export const pericardialEffusion: ComorbidityDefinition = {
  id: 'pericardial-effusion',
  name: 'Perikardiyal Efüzyon (Tamponadsız · İnsidental & Kronik Büyük Efüzyon — Pre-Op Triyaj)',
  englishName:
    'Pericardial Effusion (Non-Tamponade, Incidental & Chronic Large Effusion — Preoperative Triage) — Size-Based (< 10 / 10–20 / > 20 mm) Matrix, Occult Intraoperative Tamponade Prevention, PAH Effusion Drainage Contraindication & Etiology-Specific Management',
  shortCode: 'Perikardiyal Efüzyon',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['solunum', 'endokrin_metabolik'],
  isOrphan: false,
  aliases: [
    'Perikardiyal Efüzyon',
    'Perikardiyal Effüzyon',
    'Pericardial Effusion',
    'İnsidental Perikardiyal Efüzyon',
    'Kronik Büyük Perikardiyal Efüzyon',
    'Hafif Perikardiyal Efüzyon',
    'Orta Perikardiyal Efüzyon',
    'Büyük Perikardiyal Efüzyon',
    'Tamponadsız Efüzyon',
    'Miksödem Perikardiyal Efüzyon',
    'Malign Perikardiyal Efüzyon',
    'PAH Perikardiyal Efüzyon',
    'Epikardiyal Yağ Yastığı',
    'İnen Aort Ayrımı',
  ],
  tags: [
    { label: 'Pre-Op Çap Matrisi: < 10 mm Al · 10–20 mm Güncel TTE & Önlem · > 20 mm Kardiyoloji Konsültasyonu!', tone: 'indigo' },
    { label: 'PAH’ta Perikardiyal Efüzyon Drenajı ÖLÜMCÜL OLABİLİR! (Ani RV Dilatasyonu & Arrest!)', tone: 'rose' },
    { label: 'Orta-Büyük Efüzyonda 4 Gizli Tamponad Tetikleyicisi: Hipovolemi · Yüksek PEEP · Yüksek Spinal · Propofol!', tone: 'amber' },
    { label: 'Etiyoloji: Hipotiroidi (Levotiroksin) · Malignite (Hızlı Büyür!) · Gebelik (< 10 mm Fizyolojik) · ESC', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESC Perikardiyal Hastalıklar Kılavuzları (2015 / 2025) · ESC/ERS 2022 PH · Stoelting’s 8e · Miller’s 10e',
  summary:
    'Tamponadsız Perikardiyal Efüzyon, preoperatif anestezi polikliniğinde EKO raporlarında en sık karşılaşılan bulgulardan biridir ("8 mm / 14 mm / 22 mm perikardiyal efüzyon, tamponad bulgusu yok"). Anestezistin poliklinikte ve ameliyathanede yanıtlaması gereken üç temel soru vardır: (1) Çap ve güncel bası durumu — diyastolde < 10 mm hafif asemptomatik efüzyon (veya 3. trimester gebelikteki fizyolojik efüzyon) standart anesteziyle güvenle opere edilir; 10–20 mm orta efüzyonda etiyoloji + güncel TTE bası kontrolü ve intraoperatif hipovolemi/yüksek PEEP/yüksek spinal koruması gerekir; > 20 mm kronik büyük efüzyonda ise tamponad bulgusu olmasa bile yılda %30–35 beklenmedik tamponada ilerleme ve anestezi indüksiyonunda masada ani gizli tamponad gelişme riski yüksek olduğundan elektif öncesi kardiyoloji değerlendirmesi şarttır! (2) Etiyolojiye özgü hayati tuzaklar — ağır Pulmoner Arteriyel Hipertansiyon (PAH) hastasındaki perikardiyal efüzyonda agresif drenaj ani RV dilatasyonu ve ölüme yol açabildiğinden GENELLİKLE KONTRENDİKEDİR; hipotiroidi/miksödem efüzyonu drenajla değil Levotiroksin’le düzelir; malign efüzyon ise günler içinde hızla büyüyüp tamponada dönebilir (eski EKO’ya asla güvenme!). (3) Orta-büyük efüzyonla ameliyata alınan hastada hipovolemi (düşük basınçlı tamponad!), aşırı PEEP/laparoskopi, tek-doz yüksek spinal ve gereksiz antikoagülasyon gizli tamponadı masada açığa çıkaran 4 ana tetikleyicidir.',
  redFlagBanner: {
    title: 'PERİKARDİYAL EFÜZYON 5 POLİKLİNİK & AMELİYATHANE KIRMIZI BAYRAĞI — > 20 MM RİSKİ, PAH DRENAJ YASAĞI, ESKİ EKO TUZAĞI VE GİZLİ TAMPONAD',
    message:
      '1) AĞIR PULMONER HİPERTANSİYON (PAH) HASTASINDAKİ PERİKARDİYAL EFÜZYONA RUTİN / AGRESİF PERİKARDİYOSENTEZ YAPILMAZ — DIŞ BASI ANİDEN KALKINCA YÜKSEK BASINÇLI RV DEVASA DİLATE OLUP SEPTUMU SOLA İTER VE SANİYELER İÇİNDE KARDİYAK ARREST YAPAR! 2) > 20 mm (BÜYÜK) EFÜZYON TAMPONADSIZ GÖRÜNSE BİLE ANESTEZİ İNDÜKSİYONUNDA (PROPOFOL + PPV + PEEP + HİPOVOLEMİ) ANİDEN AŞİKAR TAMPONADA DÖNEBİLİR — ELEKTİF CERRAHİ ÖNCESİ KARDİYOLOJİ DEĞERLENDİRMESİ VE GEREKİRSE “PREP & DRAPE” HAZIRLIĞI! 3) MALİGNİTE, ÜREMİ VEYA AKTİF İNFLAMASYONDA 2–4 HAFTA ÖNCEKİ “ORTA EFÜZYON” EKO RAPORUNA ASLA GÜVENME — AMELİYAT ÖNCESİ YATAK BAŞI GÜNCEL TTE ŞART! 4) ORTA-BÜYÜK EFÜZYONDA HİPOVOLEMİ (UZUN AÇLIK / BAĞIRSAK HAZIRLIĞI / KANAMA) DÜŞÜK BASINÇLI TAMPONADI TETİKLER; TEK-DOZ YÜKSEK SPİNAL VE YÜKSEK PEEP (> 5–8 cmH₂O) KAÇINILMALIDIR! 5) HİPOTİROİDİ (MİKSÖDEM) KAYNAKLI BÜYÜK EFÜZYONDA TAMPONAD YOKSA TEDAVİ DRENAJ DEĞİL TİROİD REPLASMANIDIR!',
  },
  cockpitHighlights: [
    {
      label: 'Çap Triyajı (Diyastol)',
      value: '< 10 Al · 10–20 Önlem · > 20 Kons.',
      detail: '< 10 mm: güvenle al · 10–20 mm: güncel TTE + düşük PEEP/övolemi · > 20 mm: kardiyoloji + gizli tamponad kalkanı!',
      tone: 'indigo',
    },
    {
      label: 'PAH Efüzyon Yasağı',
      value: 'PAH + Efüzyon → Drenaj ✕!',
      detail: 'Ağır PAH’ta drenaj ani RV dilatasyonu & ölüm yapabilir! Önce PAH/RV tedavisi (nadir tam sol basıda çok uzman merkezde).',
      tone: 'rose',
    },
    {
      label: '4 Masada Tetikleyici',
      value: 'Hipovolemi · PEEP · Spinal · Propofol',
      detail: 'Orta-büyük tamponadsız efüzyonu saniyeler içinde aşikar tamponada çeviren 4 önlenebilir anestezi tuzağı!',
      tone: 'amber',
    },
    {
      label: 'Etiyoloji & EKO İpucu',
      value: 'İnen Aort Önü = Perikard!',
      detail: 'Aortun arkası = plevral efüzyon; yalnız RV önü = yağ yastığı. Miksödem → Levotiroksin; malignite → son 24–72 sa TTE!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'EKO Çap Ölçümü ve Sınıflaması (Diyastol Sonu Serbest Sıvı Aralığı): Minimal (< 5 mm, yalnızca sistolde görülür = fizyolojik, ~15–50 mL); Hafif (< 10 mm, 50–100 mL); Orta (10–20 mm, 100–500 mL); Büyük (> 20 mm, > 500 mL). Kritik ilke: Hemodinamik tehlikeyi yalnızca hacim değil, BİRİKİM HIZI belirler — kronik yavaş birikmiş 600 mL efüzyon aylarca asemptomatik kalabilirken, akut 200 mL kan ölümcül tamponad yapar.',
    'Tamponadsız Orta-Büyük Efüzyon Ameliyat Masasında Nasıl Aniden Tamponada Döner?: Sınırda gergin perikard kesesinde (perikard basıncı henüz sağ atriyum basıncının hemen altında, ör. 8–10 mmHg iken) hasta ayakta durur. Ancak ameliyat öncesi uzun açlık/bağırsak temizliği veya kanamayla CVP 5 mmHg’ye düşerse (düşük basınçlı tamponad!), ya da indüksiyonda Propofol + yüksek spinal + yüksek PEEP intrakardiyak doluş basıncını aniden perikard basıncının altına indirirse, kalp boşlukları masada dakikalar içinde kollabe olur!',
    'Ağır Pulmoner Arteriyel Hipertansiyon (PAH) Kaynaklı Perikardiyal Efüzyonda Drenaj Neden Ölümcüldür?: PAH’ta kronik yüksek sağ atriyum basıncı koroner sinüs ve perikardiyal lenfatik drenajı bozarak transüdatif efüzyon oluşturur (önemli kötü prognoz belirtecidir!). Bu hastada gergin perikard aslında aşırı basınçlı RV’nin sınırsız genişlemesini frenleyen son duvar görevindedir. Agresif perikardiyosentez ile dış basınç aniden kaldırılırsa RV devasa şişer, interventriküler septumu sola itip LV’yi ezer ("ventriküler interdependens çöküşü") ve refrakter kardiyak arrest gelişir!',
    'Etiyoloji Spektrumu (Gelişmiş Ülkelerde vs Gelişmekte Olan Ülkelerde): İdiyopatik (%30–50), malignite (%15–25 — en sık akciğer, meme, lenfoma), iyatrojenik/post-kardiyak cerrahi (%15–20), enfeksiyöz (viral, tüberküloz), bağ dokusu hastalıkları (SLE, RA, skleroderma), kalp yetmezliği/siroz/nefrotik sendrom (transüdatif), üremi ve hipotiroidi/miksödem (%5–10; kolesterol kristalli "altın boya" efüzyonu!). Gebeliğin 3. trimesterinde %20–40 sıklıkta hafif (< 10 mm) tamamen fizyolojik efüzyon görülür.',
    'Yatak Başı EKO’da 2 Sık Yalancı Pozitiflik (Gereksiz Ertelemeyi Önle!): (1) Epikardiyal yağ yastığı (obez/steroid kullanan hastalarda sık) yalnızca RV ön duvarında görülür, arka duvarda sıvı yoktur ve hafif ekojeniktir; (2) Sol plevral efüzyon parasternal uzun eksen kesitte İNEN TORASİK AORTUN ARKASINDAN geçerken, gerçek perikardiyal efüzyon inen torasik aortun ÖNÜNDEN geçer!',
  ],
  severityClassification: {
    title: 'ESC EKO Çapına Göre Preoperatif Poliklinik Triyaj & Anestezi Matrisi',
    rows: [
      {
        stage: 'Minimal / Fizyolojik (< 5 mm · Sadece Sistolde) veya 3. Trimester Gebelik (< 10 mm)',
        criteria:
          'Normal fizyolojik perikardiyal sıvı (15–50 mL); semptom, inflamasyon veya EKO bası bulgusu yok.',
        anestheticImplication:
          'Klinik önemi yoktur! Ek konsültasyon, erteleme veya özel anestezi kısıtlaması GEREKMEZ — standart anestezi ile devam.',
      },
      {
        stage: 'Hafif Tamponadsız Efüzyon (< 10 mm · Diyastolde)',
        criteria:
          'Asemptomatik, CRP normal, RA/RV kollapsı yok, VCI normal kollabe oluyor; sıklıkla KKY, hipotiroidi, KBH veya idiyopatik.',
        anestheticImplication:
          'Elektif cerrahiye GÜVENLE DEVAM! Altta yatan komorbiditeyi (KKY, TSH, böbrek) optimize et; standart monitörizasyon yeterlidir.',
      },
      {
        stage: 'Orta Tamponadsız Efüzyon (10–20 mm · Diyastolde)',
        criteria:
          'Tamponad bulgusu yok ama sınıra yakın perikardiyal hacim (100–500 mL); altta yatan etiyoloji (malignite, üremi, otoimmün, inflamasyon) araştırılmalı.',
        anestheticImplication:
          'Güncel TTE (malignite/aktif hastalıkta son 1–2 hafta içinde!) ile bası yokluğunu doğrula. Ameliyatta hipovolemiden, yüksek PEEP’ten (> 5–6 cmH₂O), yüksek tek-doz spinalden ve agresif Propofol bolusundan kaçın; majör cerrahide arter hattı + yatak başı TTE erişimi!',
      },
      {
        stage: 'Büyük Tamponadsız Efüzyon (> 20 mm · Kronik veya Subakut > 500 mL)',
        criteria:
          'Dinlenimde hemodinami korunmuş görünse de yılda %30–35 beklenmedik tamponad progresyonu; EKG’de düşük voltaj, grafide "çadır kalp".',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ KARDİYOLOJİ KONSÜLTASYONUNA KADAR ERTELE! Etiyolojiye göre (PAH ve miksödem HARİÇ!) pre-op drenaj veya takip kararı verilir. Drenaj olmadan acil/zorunlu cerrahi gerekiyorsa indüksiyonda GİZLİ TAMPONAD PROTOKOLÜ (arter hattı, övolemi, Ketamin/Etomidat, PEEP = 0–3, TEE hazır!) uygulanır.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Poliklinik 10-20 Kuralı: < 10 mm Al · 10–20 mm Güncel TTE & Önlem · > 20 mm Kardiyolojiye Danış!',
      content:
        'Tamponadsız hafif (< 10 mm) efüzyon elektif cerrahiye engel değildir. Orta (10–20 mm) efüzyonda altta yatan etiyoloji (TSH, CRP, BUN/Kr, malignite) ve güncel bası yokluğu doğrulanıp masada gizli tamponad tetikleyicilerinden kaçınılır. Büyük (> 20 mm) efüzyonda ise elektif cerrahi öncesi kardiyoloji değerlendirmesi (progresyon ve pre-op drenaj vs takip kararı) şarttır.',
    },
    {
      number: 2,
      title: 'Ağır PAH Kaynaklı Perikardiyal Efüzyonda Drenaj İstemeden Önce DUR (Ölümcül RV Dilatasyonu!)',
      content:
        'WHO Grup 1 PAH veya ağır sağ kalp yetmezliği hastasındaki orta-büyük perikardiyal efüzyon, agresif perikardiyosentez için klasik bir tuzaktır! Dış bası aniden boşaltılınca basınç yüklü RV kontrolsüz genişleyip septumu sola iter ve ani kardiyak arrest gelişir. Tedavi drenaj değil altta yatan PAH/RV tedavisinin optimizasyonudur; bu hastalarda perioperatif yönetim doğrudan Pulmoner Hipertansiyon (PAH) ve RHF protokolleriyle yürütülür.',
    },
    {
      number: 3,
      title: 'Eski EKO Raporuna Güvenme — Malign, Üremik ve İnflamatuvar Efüzyon Günler İçinde Tamponada Döner!',
      content:
        'Stabil kronik idiyopatik veya hipotiroidik efüzyon aylarca aynı kalabilir; ancak akciğer/meme/lenfoma malignitesi, üremi veya aktif perikardit/post-kardiyak cerrahi hastasında 1–3 hafta önceki "12 mm orta efüzyon" raporu ameliyat sabahı 25 mm tamponada ilerlemiş olabilir! Bu yüksek progresyon grubunda ameliyattan hemen önce (son 24–72 saat veya pre-op alanda) yatak başı TTE tekrarı hayati önem taşır.',
    },
    {
      number: 4,
      title: 'Orta-Büyük Tamponadsız Efüzyonda Masada 4 Tetikleyiciden Kaçın: Hipovolemi, Yüksek PEEP, Yüksek Spinal, Propofol Bolusu',
      content:
        'Ameliyat öncesi uzun açlık, agresif bağırsak hazırlığı veya cerrahi kanama CVP’yi düşürerek tamponadsız efüzyonu anında düşük basınçlı tamponada çevirir → indüksiyon öncesi övolemi (250–500 mL dengeli kristaloid) sağla! Yüksek PEEP (> 5 cmH₂O), yüksek basınçlı laparoskopi, tek-doz yüksek spinal ve hızlı bolus Propofol’den kaçın; Etomidat veya düşük doz Ketamin ile kardiyostabil indüksiyon yap.',
    },
    {
      number: 5,
      title: 'Etiyolojiye Göre İlaç/Optimizasyon Farkı: Miksödem’de Levotiroksin, KKY’de GDMT, Malign/Üremik’te Antikoagülan Dikkat!',
      content:
        'Hipotiroidi/miksödem efüzyonu (TSH çok yüksek) tamponad yoksa drenaj gerektirmez — tiroid hormonuyla düzelir (ancak derin hipotiroidi başlı başına ağır anestezi riskidir → elektif cerrahi ötiroid olana dek ertelenir!). KKY/siroz transüdatif efüzyonu volüm optimizasyonuyla geriler. Malign veya üremik orta-büyük efüzyonda gereksiz tam doz antikoagülasyon sessiz sıvıyı hızla hemoperikardiyuma dönüştürür.',
    },
    {
      number: 6,
      title: 'Yalancı Efüzyonu Ayırt Et (İnen Torasik Aort İşareti & Epikardiyal Yağ) — Gereksiz İptalleri Önle!',
      content:
        'Parasternal uzun eksende inen torasik aortun arkasında kalan sıvı sol plevral efüzyondur; yalnızca sağ ventrikül ön duvarındaki ekojenik tabaka ise epikardiyal yağ yastığıdır. Acil/zaman-duyarlı cerrahiyi iptal etmeden önce şüpheli EKO bulgusunu bu iki işaretle doğrula.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Preload (Önyük — Orta-Büyük Efüzyonda)',
      direction: 'stable',
      target: 'Övolemi / Hafif Yüksek-Normal Preload (hipovolemiden ve uzun açlık dehidrasyonundan KESİN kaçın!)',
      rationale: 'Preload kaybı intrakardiyak basıncı perikard içi basıncın altına düşürerek masada düşük basınçlı tamponad başlatır.',
    },
    {
      parameter: 'Kalp Hızı & SVR (Orta-Büyük Efüzyonda)',
      direction: 'stable',
      target: 'KH 70–95/dk (derin bradikardiden kaçın!) · MAP ≥ 65–70 mmHg (bazalin ± %15’i)',
      rationale: 'Büyük efüzyonda rezerv sınırlıdır; ani sempatoliz, derin bradikardi veya derin vazodilatasyon gizli basıyı aşikar şoka çevirir.',
    },
    {
      parameter: 'İntratorasik Basınç (Ventilasyon)',
      direction: 'down',
      target: 'Hafif efüzyonda standart · Orta-büyük efüzyonda PEEP ≤ 5 cmH₂O (büyükte 0–3 cmH₂O), düşük Pplato',
      rationale: 'Yüksek PEEP ve yüksek karın içi laparoskopi basıncı venöz dönüşü azaltarak sınırda perikardiyal efüzyonda doluşu bozar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Agresif / Rutin Perikardiyosentez — Ağır Pulmoner Hipertansiyon (PAH) Kaynaklı Efüzyonda!',
        detail: 'Dış perikard basısının aniden boşaltılması basınç yüklü RV’nin ani aşırı dilatasyonuna, septal kaymayla LV ezilmesine ve kardiyak arreste yol açar.',
        alternative: 'Altta yatan PAH/RV tedavisinin optimizasyonu (nadir gerçek sol kalp tamponadında yalnızca deneyimli PH merkezinde çok kademeli drenaj)',
      },
      {
        agent: 'Tek-Doz Yüksek Spinal Anestezi & Hızlı Yüksek Doz Propofol Bolusu (Orta-Büyük > 10–20 mm Efüzyonda!)',
        detail: 'Ani venodilatasyon + sempatoliz intrakardiyak doluş basıncını hızla düşürerek tamponadsız büyük efüzyonu masada aşikar tamponada dönüştürür.',
        alternative: 'Periferik sinir bloğu veya yavaş titre epidural (orta efüzyonda); GA’da Etomidat veya düşük doz Ketamin + hazır Fenilefrin/Noradrenalin',
      },
      {
        agent: 'Yüksek PEEP (> 5–8 cmH₂O) ve Kontrolsüz Yüksek Basınçlı Pnömoperitonyum (Büyük > 20 mm Efüzyonda)',
        detail: 'İntratorasik basınç artışı sistemik venöz dönüşü kısıtlayıp sınırda RV doluşunu kollabe eder.',
        alternative: 'Düşük PEEP (0–5 cmH₂O), VT 6–7 mL/kg PBW ve laparoskopide düşük karın içi basıncı (< 10–12 mmHg)',
      },
      {
        agent: 'Endikasyonsuz Tam Doz Antikoagülasyon / Trombolitik (Malign, Üremik veya İnflamatuvar Orta-Büyük Efüzyonda)',
        detail: 'Seröz/inflamatuvar efüzyonun içine kanamayla ani hemoperikardiyum ve akut tamponad gelişimini tetikler.',
        alternative: 'Zorunlu endikasyon varsa yakın seri TTE takibi; üremik efüzyonda heparinsiz hemodiyaliz',
      },
    ],
    caution: [
      {
        agent: 'Agresif Pre-Op Bağırsak Hazırlığı & Pre-Op Diüretik (Orta-Büyük Efüzyonda)',
        detail: 'İntravasküler hacmi azaltarak indüksiyon sırasında düşük basınçlı tamponad hipotansiyonuna zemin hazırlar.',
        alternative: 'Ameliyat öncesi kontrollü IV dengeli kristaloid hidrasyonu ile övolemiyi koru (KKY transüdatif efüzyonuysa aşırı yüklemeden!)',
      },
      {
        agent: 'Beta-Blokerler & Yüksek Doz Opioidler (Büyük > 20 mm Sınırda Efüzyonda)',
        detail: 'Kompansatuvar kalp hızı rezervini baskılayabilir; büyük efüzyonda hemodinamik rezervi yakından izleyerek titre edilir.',
        alternative: 'Kısa etkili titre ajanlar (Fentanil/Remifentanil) ve hazır Atropin/Efedrin/Noradrenalin',
      },
    ],
    preferred: [
      {
        agent: 'Periferik Sinir Blokları & Lokal/Fasyal Plan Blokları',
        detail: 'Orta-büyük tamponadsız efüzyonda pozitif basınçlı ventilasyon ve sempatoliz olmadan en güvenli anestezi seçeneğidir.',
      },
      {
        agent: 'Etomidat (0,2–0,3 mg/kg) veya Düşük Doz Ketamin (0,5–1 mg/kg) — Büyük Efüzyonda GA Gerektiğinde',
        detail: 'SVR’yi, venöz dönüşü ve kalp hızını koruyarak indüksiyonda gizli tamponad açığa çıkma riskini en aza indirir.',
      },
      {
        agent: 'Dengeli Kristaloid (Övolemik İndüksiyon Öncesi 250–500 mL) + Hazır Fenilefrin / Noradrenalin',
        detail: 'Açlık hipovolemisini önler ve olası indüksiyon vazodilatasyonunu saniyeler içinde dengeler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Levotiroksin (Hipotiroidi / Miksödem Efüzyonu), KKY GDMT ve PAH İlaçları',
        action: 'continue',
        actionLabel: 'ETİYOLOJİK TEDAVİYE KESİNTİSİZ DEVAM',
        timing: 'Ameliyat sabahı dahil kesilmeden devam (özellikle Grup 1 PAH ilaçları ASLA kesilmez!)',
        rationale: 'Tamponadsız efüzyonun gerçek tedavisi altta yatan sistemik hastalığın kontrolüdür.',
      },
      {
        drugClass: 'Kolşisin / Antiinflamatuvarlar (İnflamatuvar/İdiyopatik Efüzyonda)',
        action: 'continue',
        actionLabel: 'KOLŞİSİN DEVAM · NSAİİ KANAMA RİSKİNE GÖRE',
        timing: 'Kolşisin ameliyat sabahı devam; yüksek doz NSAİİ cerrahi kanama/ABH riskine göre bireyselleştirilir',
        rationale: 'Efüzyonun nüksünü ve inflamatuvar progresyonunu önler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Büyük (> 20 mm) Tamponadsız Efüzyon (Etiyolojisi Netleşmemiş veya Kardiyoloji Değerlendirmesi Yok) — Elektif Cerrahi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — Kardiyoloji & Etiyoloji Değerlendirmesi',
      detail: 'Yıllık %30–35 tamponad progresyonu ve indüksiyonda gizli tamponad riski nedeniyle elektif cerrahi öncesi kardiyoloji görüşü (takip vs pre-op drenaj) alınır.',
    },
    {
      condition: 'Büyüyen / Hızlı Progrese Efüzyon, Yeni Semptomlar (Dispne/Ortopne/JVD) veya Derin Tedavisiz Hipotiroidi (Miksödem)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Güncel TTE + Altta Yatan Nedenin Tedavisi',
      detail: 'Hızlı büyüyen efüzyon yakında tamponada ilerler; ağır miksödem ise ötiroid hale gelmeden elektif cerrahi için yüksek risklidir.',
    },
    {
      condition: 'Orta (10–20 mm) Stabil Tamponadsız Efüzyon (Güncel TTE’de Bası Yok, Etiyoloji Biliniyor)',
      decision: 'individualize',
      decisionLabel: 'ÖNLEMLERLE DEVAM (Majör Cerrahide Kardiyoloji Görüşü & Arter Hattı)',
      detail: 'Güncel TTE’de RA/RV basısı yoksa övolemi, düşük PEEP, yüksek spinal yasağı ve yatak başı TTE erişimiyle ilerlenebilir.',
    },
    {
      condition: 'Minimal (< 5 mm) veya Hafif (< 10 mm) Asemptomatik Tamponadsız Efüzyon (veya 3. Trimester Gebelik)',
      decision: 'proceed',
      decisionLabel: 'GÜVENLE DEVAM — Ek Erteleme Gerekmez',
      detail: 'Hemodinamik risk oluşturmaz; standart anestezi planı ve altta yatan komorbiditeye göre yönetim yeterlidir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Efüzyonun süresi (akut/yeni vs aylardır stabil kronik), çapı (diyastolde mm) ve altta yatan nedeni (malignite, KKY, PAH, hipotiroidi, üremi, otoimmün, post-kardiyak cerrahi, gebelik) sorgulanır.',
        'Tamponad başlangıç ipuçları (yeni artan dispne, ortopne, göğüs dolgunluğu, yorgunluk, sinüs taşikardisi, JVD, pulsus paradoksus > 10 mmHg) mutlaka muayene edilir.',
      ],
      diagnosticsAndLabs: [
        'EKO Raporunun Tarihi & İçeriği: Diyastolik maksimum çap (mm), dağılım (çevresel vs loküle), RA sistolik / RV diyastolik kollapsı YOKLUĞU, VCI kollapsibilitesi (> %50 normal), mitral/triküspit solunumsal akım değişkenliği ve eşlik eden PAH / LVEF / kapak durumu! (Malignite/üremi/inflamasyonda > 1–2 haftalık EKO geçersizdir → yatak başı tekrar TTE!).',
        'Laboratuvar (Etiyolojisi Bilinmeyen Orta-Büyük Efüzyonda): CRP/ESH, Troponin, TSH + serbest T4 (miksödem taraması!), BUN/kreatinin (üremi!), tam kan sayımı ve koagülasyon.',
        '12-Derivasyon EKG (düşük QRS voltajı veya yeni taşikardi?) ve Akciğer Grafisi (kardiyotorasik oran artışı, eşlik eden plevral efüzyon).',
      ],
      optimizationAndConsults: [
        'Büyük (> 20 mm) veya hızlı büyüyen efüzyonda kardiyoloji konsültasyonu; PAH kaynaklı efüzyonda kesinlikle PH/kardiyoloji ekibiyle birlikte planlama (drenaj yapılmaz!).',
        'Miksödem efüzyonunda endokrinoloji ile tiroid replasmanı; KKY transüdatif efüzyonunda GDMT/volüm optimizasyonu.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hafif (< 10 mm) Efüzyon: Standart genel veya rejyonal anestezi.',
        'Orta-Büyük (10–20+ mm) Tamponadsız Efüzyon: Mümkünse periferik sinir bloğu / lokal; genel anestezi gerekiyorsa Etomidat veya düşük doz Ketamin indüksiyonu + düşük PEEP (0–5 cmH₂O); tek-doz yüksek spinal ve hızlı bolus Propofol’den kaçın!',
        'Büyük (> 20 mm) Efüzyonda Drenaj Yapılmadan Acil Cerrahi Zorunluysa: İndüksiyon öncesi arter hattı, yatak başı TTE cihazı odada hazır, 2 geniş IV ve gerekirse "Kardiyak Tamponad" kurtarma ekibi haberdar!',
      ],
      monitoringAndAccess: [
        'Hafif efüzyonda standart ASA monitörizasyonu; orta-büyük efüzyonda ve majör cerrahide 5-derivasyon EKG + indüksiyon öncesi arter hattı (nabız basıncı ve solunumsal pulsus paradoksus izlemi!) + kolay ulaşılır TTE/TEE probu.',
      ],
      airwayManagement: [
        'Orta-büyük efüzyonda indüksiyon ve entübasyon sırasında derin hipotansiyon, bradikardi veya aşırı pozitif basınçlı maske ventilasyonundan kaçınılır.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi uzun açlık açığını kapatacak 250–500 mL dengeli kristaloid (KKY yoksa) + hazır Fenilefrin/Noradrenalin; büyük efüzyonda Etomidat (0,2–0,3 mg/kg) veya düşük doz Ketamin (0,5–1 mg/kg) ile yavaş titre indüksiyon, düşük-orta MAK Sevofluran ile idame.',
      ],
      ventilationFluidPosition: [
        'Orta-büyük efüzyonda VT 6–7 mL/kg PBW, PEEP ≤ 5 cmH₂O (büyük efüzyonda 0–3 cmH₂O), düşük plato basıncı; laparoskopide düşük karın içi basınç (< 10–12 mmHg) ve kademeli pozisyon değişikliği.',
        'Kanama ve üçüncü boşluk kayıplarını gecikmeden yerine koy (hipovolemi = düşük basınçlı tamponad!); ancak PAH veya KKY zeminindeki efüzyonda aşırı sıvı yüklemesinden de kaçın.',
      ],
      emergenceAndExtubation: [
        'Yumuşak ekstübasyon; uyanmada açıklanamayan taşikardi, hipotansiyon veya dispne gelişirse derhal yatak başı TTE ile efüzyonun tamponada ilerleyip ilerlemediği kontrol edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Hafif efüzyonda rutin servis izlemi; büyük (> 20 mm) veya malign/üremik orta efüzyonda 12–24 saat yakın hemodinamik izlem (yeni dispne/hipotansiyonda düşük eşikle yatak başı TTE!).',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (Parasetamol + rejyonal bloklar); üremik/KKY/yüksek kanama riskli hastada NSAİİ’den kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Altta yatan etiyolojik tedavi (Levotiroksin, KKY GDMT, PAH ilaçları, Kolşisin) kesintisiz sürdürülür; orta-büyük efüzyonda post-op tam doz antikoagülasyon başlanacaksa kardiyoloji ile hemoperikardiyum riski değerlendirilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'effusion-etiology-traps',
      title: 'Etiyolojiye Özgü 5 Poliklinik & Ameliyathane İncisi (Drenaj Ne Zaman Gerekli / Ne Zaman Yasak?)',
      badge: 'Etiyoloji Rehberi',
      tone: 'teal',
      items: [
        'Ağır PAH / RHF Kaynaklı Efüzyon: DRENAJ GENELLİKLE KONTRENDİKE! Kötü prognoz işaretidir; ani drenaj RV dilatasyonu ve kardiyak arrest yapar → PAH/RV tedavisini optimize et.',
        'Hipotiroidi / Miksödem Efüzyonu: Çok yavaş biriken büyük "altın boya" efüzyonu; tamponad çok nadirdir → drenaj değil Levotiroksin (tiroid replasmanı) ile düzelir; ancak ağır miksödem ötiroid olmadan elektif opere edilmez!',
        'Kalp Yetmezliği / Siroz / Nefrotik Sendrom (Transüdatif): Genellikle hafif-orta (< 15–20 mm) ve bilateral plevral efüzyon eşliklidir → drenaj gerekmez, GDMT/diürezle geriler.',
        'Malign Perikardiyal Efüzyon (Akciğer, Meme, Lenfoma): Hızlı büyür, sık hemorajiktir ve tamponad riski çok yüksektir → eski EKO’ya güvenme, son 24–72 saat TTE gör ve antikoagülasyondan kaçın!',
        '3. Trimester Gebelik & Yalancı Efüzyonlar: Gebelikte < 10 mm fizyolojiktir. Parasternal uzun eksende inen aortun arkasındaki sıvı = sol plevral efüzyon; yalnız RV önündeki ekojenik katman = epikardiyal yağ yastığıdır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Tamponadsız Orta-Büyük Efüzyonun Masada Ani Gizli (Düşük Basınçlı) Tamponada Dönüşmesi',
    subtitle: 'İndüksiyon / Kanama / Laparoskopi Sırasında Gelişen Refrakter Hipotansiyon Kurtarma',
    triggers: [
      'İndüksiyon vazodilatasyonu (Propofol / yüksek spinal) + yüksek PEEP / pnömoperitonyum',
      'İntraoperatif kanama veya pre-op dehidrasyon kaynaklı ani CVP düşüşü (düşük basınçlı tamponad!)',
      'Antikoagülasyon sonrası efüzyon içine aktif kanama (hemoperikardiyum)',
    ],
    recognition: [
      'Beklenmedik derin hipotansiyon (MAP < 55 mmHg), artan taşikardi, arter dalgasında yeni belirgin pulsus paradoksus (> 10 mmHg) ve düşen ETCO₂',
      'Acil yatak başı TTE/TEE’de daha önce bası yapmayan efüzyonun artık RA/RV diyastolik kollapsı oluşturması!',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİYİ SANİYELER İÇİNDE KALDIR: Volatil/Propofol’ü azalt, PEEP’i 0 cmH₂O yap, laparoskopi pnömoperitonyumunu DERHAL boşalt, cerrahiyi durdur ve FiO₂ 1,0 ver!',
      '2. “DOLU, HIZLI, SIKI” KURTARMA: Hızlı 250–500 mL dengeli kristaloid (kanama varsa kan ürünü!) + Noradrenalin / Epinefrin başlat; kalp hızını 80–100/dk koru (bradikardi varsa Atropin/Epinefrin; Beta-bloker ASLA VERME!).',
      '3. ACİL TTE / TEE İLE DOĞRULA: Sıvı + PEEP = 0 + vazopresörle düzelmiyorsa veya hemoperikardiyum büyümüşse DERHAL Kardiyak Tamponad protokolüne geçip acil perikardiyosentez / cerrahi drenaj uygula (not: PAH hastasında agresif drenaj öncesi PH/kardiyoloji onayı!).',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=cardiac-tamponade',
    portalEmergencyLabel: 'Kardiyak Tamponad Tam Protokolünü Aç',
  },
  quickChecklist: [
    'EKO’da diyastolik maksimum efüzyon çapı (< 10 / 10–20 / > 20 mm) ve RA/RV bası yokluğu doğrulandı (inen aort & yağ yastığı ayrımı!)',
    'Malignite, üremi veya aktif inflamasyon varsa güncel (son 24–72 saat / 1–2 hafta) TTE kontrol edildi — eski EKO’ya güvenilmedi',
    'Ağır PAH kaynaklı efüzyon varsa agresif drenaj yasağı ve PAH/RHF protokolü not edildi',
    'Büyük (> 20 mm) tamponadsız efüzyonda elektif cerrahi öncesi kardiyoloji değerlendirmesi (ve miksödemde TSH kontrolü) tamamlandı',
    'Orta-büyük efüzyonda hipovolemi (pre-op hidrasyon!), yüksek PEEP (> 5), yüksek tek-doz spinal ve bolus Propofol dışlandı',
    'Majör cerrahide arter hattı, Etomidat/Ketamin, hazır Fenilefrin/Noradrenalin ve odada ulaşılabilir yatak başı TTE planlandı',
  ],
  contextualLinks: [
    {
      label: 'Kardiyak Tamponad (Akut, Düşük Basınçlı, Loküle & Uyanık Drenaj)',
      href: '#arac=comorbidities&sub=cardiac-tamponade',
      badge: 'Perikard',
    },
    {
      label: 'Hemoperikardiyum (Aktif Kanama, Antidot Tersine Çevirme & Acil KVC)',
      href: '#arac=comorbidities&sub=hemopericardium',
      badge: 'Acil · Perikard',
    },
    {
      label: 'Akut Perikardit (İnflamatuvar Efüzyon, Kolşisin & Miyoperikardit)',
      href: '#arac=comorbidities&sub=acute-pericarditis',
      badge: 'Perikard',
    },
    {
      label: 'Konstriktif Perikardit & Efüzif-Konstriktif Perikardit (ECP)',
      href: '#arac=comorbidities&sub=constrictive-pericarditis',
      badge: 'Perikard',
    },
    {
      label: 'Dressler Sendromu & PCIS (Post-Mİ Perikardiyal + Plevral Efüzyon)',
      href: '#arac=comorbidities&sub=dressler-syndrome',
      badge: 'Perikard',
    },
    {
      label: 'Pulmoner Hipertansiyon — PAH (PAH’ta Efüzyon Drenaj Yasağı!)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Kritik Tuzak',
    },
    {
      label: 'Plevral Efüzyon (İnen Aort Ayrımı & Solunum Yönetimi)',
      href: '#arac=comorbidities&sub=pleural-effusion',
      badge: 'Ayırıcı Tanı',
    },
    {
      label: 'Ketamin Protokolü (Büyük Efüzyonda Kardiyostabil İndüksiyon)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
    {
      label: 'Norepinefrin Protokolü (Gizli Tamponadda SVR Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Adler Y, Charron P, Imazio M, et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases. Eur Heart J. 2015;36(42):2921-2964 & 2025 ESC Guidelines for the management of myocarditis and pericarditis.',
      type: 'guideline',
      note: 'Perikardiyal efüzyon çap sınıflaması (< 10 / 10–20 / > 20 mm), kronik büyük idiyopatik efüzyonda %30–35 tamponad progresyon riski, etiyolojik yaklaşım ve fizyolojik gebelik efüzyonu.',
    },
    {
      citation:
        'Humbert M, Kovacs G, Hoeper MM, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension & Fenstad ER, et al. Pericardial effusions in pulmonary arterial hypertension: characteristics, prognosis, and role of drainage. Chest. 2013;144(5):1530-1538.',
      type: 'guideline',
      note: 'Ağır PAH hastalarındaki perikardiyal efüzyonun kötü prognoz göstergesi olduğu ve agresif perikardiyosentezin ani RV dilatasyonu ve yüksek mortalite riski taşıdığı kanıtı.',
    },
    {
      citation:
        'Sagrista-Sauleda J, Angel J, Permanyer-Miralda G, Soler-Soler J. Long-term follow-up of idiopathic chronic large pericardial effusion. N Engl J Med. 1999;341(27):2054-2059.',
      type: 'trial',
      note: 'Asemptomatik kronik büyük idiyopatik perikardiyal efüzyonların doğal seyri, beklenmedik tamponad riski ve takip vs drenaj karar ilkeleri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Pericardial Effusion & Pericardial Diseases.',
      type: 'textbook',
      note: 'Tamponadsız orta-büyük efüzyonda indüksiyon sırasında düşük basınçlı tamponad önlemleri, hipotiroidi/miksödem efüzyonu ve yatak başı TTE ayırıcı tanısı.',
    },
  ],
};
