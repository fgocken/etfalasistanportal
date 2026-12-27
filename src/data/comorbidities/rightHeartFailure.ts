import { ComorbidityDefinition } from '../../types/comorbidities';

export const rightHeartFailure: ComorbidityDefinition = {
  id: 'right-heart-failure',
  name: 'Sağ Kalp Yetmezliği — Akut ve Kronik RV Yetmezliği (RHF)',
  englishName:
    'Right Heart Failure (Acute & Chronic Right Ventricular Failure) — RV Death Spiral, Ventricular Interdependence, MAP > PAP Coronary Perfusion, PVR Control & Inhaled Vasodilators',
  shortCode: 'Sağ Kalp Yetmezliği (RHF)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['solunum', 'hepatobilier_gis'],
  isOrphan: false,
  aliases: [
    'Sağ Kalp Yetmezliği',
    'Sağ Ventrikül Yetmezliği',
    'Right Heart Failure',
    'Right Ventricular Failure',
    'RHF',
    'RVF',
    'Kor Pulmonale',
    'Cor Pulmonale',
    'RV Ölüm Sarmalı',
    'RV Death Spiral',
    'RV Mİ',
    'Sağ Ventrikül Enfarktüsü',
    'Ventriküler İnterdependens',
    'D-Shaped LV',
    'TAPSE',
    'İnhale Nitrik Oksit',
    'iNO',
  ],
  tags: [
    { label: '“RV Ölüm Sarmalı” · MAP Mutlaka PAB’ın Üzerinde! (MAP < PAB = RV İskemisi & Arrest!)', tone: 'rose' },
    { label: 'Aşırı Sıvı ÖLDÜRÜR! (Ventriküler İnterdependens → D-Şekilli LV Ezilmesi & Ağır TY!)', tone: 'amber' },
    { label: 'PVR Düşmanları: Hipoksi, Hiperkapni, Asidoz, Hipotermi, Ağrı, Yüksek PEEP / Pplato!', tone: 'indigo' },
    { label: 'Noradrenalin / Vazopresin + İnodilatör + iNO / İloprost · AHA RV Statement · ESC 2022', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'AHA Right-Sided Heart Failure Scientific Statement · ESC/ERS 2022 PH & ESC 2022 NCS · Stoelting’s 8e · Miller’s 10e',
  summary:
    'Sağ Kalp Yetmezliği (RHF; akut veya kronik sağ ventrikül yetmezliği), sol kalp yetmezliğinden tamamen farklı bir anatomik ve hemodinamik mantıkla yönetilir. İnce duvarlı, hilal şekilli ve düşük basınçlı pulmoner dolaşıma göre evrimleşmiş sağ ventrikül (RV), hacim değişikliklerini kısmen tolere edebilir ancak ani afterload (pulmoner vasküler direnç — PVR) artışını hiç tolere edemez. Etiyolojisi yalnızca pulmoner arteriyel hipertansiyon (PAH) değildir; en sık nedenler sol kalp yetmezliği (Grup 2 PH), KOAH/İLD/ARDS (Grup 3 kor pulmonale), masif pulmoner emboli (PE), akut sağ ventrikül Mİ, ağır triküspit yetersizliği (TY), kardiyak cerrahi sonrası ve LVAD sonrası RV yetmezliğidir. Anestezi yönetiminin beş kırılmaz kuralı vardır: (1) RV koroner perfüzyonu hem sistolde hem diyastolde yüksek aortik basınca bağımlıdır → sistemik MAP mutlaka pulmoner arter basıncının (PAB) üzerinde tutulmalıdır (Noradrenalin ve PVR’yi artırmayan Vazopresin!); (2) “RV preload bağımlıdır → bol sıvı ver” yanılgısı dilate/konjeste RV’de ÖLÜMCÜLDÜR — aşırı sıvı interventriküler septumu sola itip (ventriküler interdependens / D-şekilli LV) sol ventrikülü ezer ve şoku derinleştirir (küçük sıvı testi yalnızca kuru/akut izole RV Mİ’de!); (3) Hipoksi, hiperkapni, asidoz, hipotermi, ağrı ve aşırı PEEP/Pplato anında PVR’yi fırlatıp "RV ölüm sarmalını" tetikler; (4) Sinüs ritmi ve atriyal katkı hayati önem taşır; (5) Refrakter RV yetmezliğinde inhale pulmoner vazodilatörler (iNO / iloprost) + inodilatör (Milrinon/Dobutamin/Levosimendan) + sistemik Noradrenalin/Vazopresin üçlüsü kullanılır.',
  redFlagBanner: {
    title: 'MUTLAK GÜVENLİK KURALLARI — “RV ÖLÜM SARMALI”, MAP > PAB ZORUNLULUĞU, AŞIRI SIVI TUZAĞI VE PVR TETİKLEYİCİLERİ',
    message:
      '1) RV KORONER PERFÜZYONUNU KORUMAK İÇİN SİSTEMİK MAP MUTLAKA PAB’IN ÜZERİNDE TUTULMALIDIR (MAP < PAB ANINDA RV İSKEMİSİ → DAHA KÖTÜ RV KASILMASI → DAHA DÜŞÜK MAP → ARREST: “RV ÖLÜM SARMALI”!). 2) DİLATE / YÜKSEK CVP’Lİ (> 12–15 mmHg) RV YETMEZLİĞİNDE BÜYÜK SIVI BOLUSLARI KESİNLİKLE YASAKTIR — AŞIRI SIVI SEPTUMU SOLA İTİP (D-ŞEKİLLİ LV) SOL VENTRİKÜLÜ EZER VE HİPOTANSİYONU DAHA DA DERİNLEŞTİRİR! 3) HİPOKSİ, HİPERKAPNİ, ASİDOZ, HİPOTERMİ, AĞRI, N₂O VE AŞIRI PEEP / Pplato (> 27–30 cmH₂O) ANINDA PVR’Yİ FIRLATIR → İNDÜKSİYONDA ASLA APNE/HİPERKAPNİ OLUŞMASIN! 4) VAZOPRESİN SİSTEMİK SVR’Yİ ARTIRIRKEN PVR’Yİ ARTIRMAZ (V1 RESEPTÖR AVANTAJI!) — NORADRENALİN + VAZOPRESİN + İNHALE VAZODİLATÖR (iNO / İLOPROST) ALTIN KURTARMA KOMBİNASYONUDUR!',
  },
  cockpitHighlights: [
    {
      label: 'Koroner Perfüzyon',
      value: 'MAP > PAB · Norad + Vazopresin',
      detail: 'Basınç yüklü RV’de MAP düşerse sağ koroner akım kesilir! Vazopresin SVR ↑, PVR nötr/↓.',
      tone: 'rose',
    },
    {
      label: 'Aşırı Sıvı Tuzağı',
      value: 'CVP > 12–15 → Sıvı ✕ (D-LV!)',
      detail: 'Dilate RV’ye sıvı yüklemek septumu sola itip LV’yi ezer! Küçük sıvı testi yalnızca kuru/akut RV Mİ’de.',
      tone: 'amber',
    },
    {
      label: 'PVR & Ventilasyon',
      value: 'Normoksi · pH ≥ 7,35 · Düşük Pplato',
      detail: 'Hipoksi, hiperkapni, asidoz, soğuk, ağrı, N₂O, aşırı PEEP/laparoskopi PVR’yi patlatır!',
      tone: 'indigo',
    },
    {
      label: 'Kurtarma Tedavisi',
      value: 'iNO / İloprost + İnodilatör',
      detail: 'İnhale vazodilatör V/Q’yu bozmadan PVR’yi düşürür! Milrinon / Dobutamin + Noradrenalin · Erken VA-ECMO.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    '“RV Ölüm Sarmalı” (RV Death Spiral): Ani PVR artışı (hipoksi, hiperkapni, asidoz, PE, yüksek Pplato) veya RV iskemisi RV’nin boşalmasını engeller → RV genişler ve duvar gerilimi/O₂ tüketimi fırlarken triküspit halkası gerilip ağır TY oluşturur → genişleyen RV ortak perikard kesesi içinde interventriküler septumu sola iter (ventriküler interdependens — EKO’da "D-şekilli sol ventrikül") → sol ventrikül doluşu ve sistemik MAP çöker → sağ koroner arter perfüzyon basıncı (MAP − RVEDP) sıfıra iner → ağır RV iskemisi ve refrakter kardiyak arrest!',
    'RV Koroner Perfüzyonu Neden Sol Ventrikülden Farklıdır? Normalde düşük basınçlı RV hem sistolde hem diyastolde perfüze olur. Ancak RV sistolik basıncı kronik PH veya akut PE/ARDS ile yükseldiğinde (ör. 60–80 mmHg), sistolik koroner akım azalır ve RV tamamen yüksek sistemik MAP’a bağımlı hale gelir. İndüksiyonda MAP’ın 55 mmHg’ye düşmesi sol kalp hastasında tolere edilebilirken, sağ kalp yetmezliğinde dakikalar içinde ölümcül RV enfarktüsü ve arrest başlatır.',
    '“RV Preload Bağımlıdır” Mitinin Doğrusu: Yalnızca akut, önceden normal ve kuru sağ ventrikül Mİ’sinde (CVP < 10 mmHg, septumu normal) küçük kontrollü 250–500 mL sıvı testi atım hacmini artırabilir. Kronik veya akut dilate, yüksek CVP’li (> 12–15 mmHg), ağır TY’li bir RV yetmezliğinde ise RV zaten Frank-Starling eğrisinin inen kolundadır — fazladan her 250 mL sıvı RV’yi daha da şişirir, septumu sola iter, LV debisini daha da düşürür ve konjestif hepatopati/kardiyorenal sendromu ağırlaştırır!',
    'Akciğer Hacmi ve PVR’nin U-Şekilli İlişkisi: Pulmoner vasküler direnç (PVR) fonksiyonel rezidüel kapasitede (FRC) en düşüktür. Hem atelektazi/düşük akciğer hacmi (ekstra-alveoler damar bükülmesi + hipoksik vazokonstriksiyon) hem de aşırı PEEP/yüksek tidal volüm/laparoskopik yüksek plato basıncı (alveoler kapiller sıkışması!) PVR’yi keskin biçimde yükseltir.',
    'Venöz Konjesyonun Organ Hasarı (Kardiyorenal & Kardiyohepatik Sendrom): Yüksek CVP doğrudan böbrek venöz basıncını (perfüzyon = MAP − CVP ↓) ve karaciğer sinüzoid basıncını (konjestif hepatopati, yüksek bilirubin/INR, koagülopati ve yavaş ilaç klirensi!) bozar.',
  ],
  severityClassification: {
    title: 'Sağ Kalp Yetmezliği Klinik Fenotipleri ve Etiyolojiye Göre Anestezi Yaklaşımı',
    rows: [
      {
        stage: 'Akut İzole RV Mİ (İnferior STEMI Eşlikli · Kuru / Normal PVR)',
        criteria: 'Hipotansiyon + temiz akciğerler + yüksek JVD + V4R’de ST elevasyonu; başlangıçta PVR yüksek değildir.',
        anestheticImplication:
          'Küçük kontrollü sıvı testinin (250–500 mL, CVP/EKO kontrolüyle!) işe yarayabileceği nadir RV senaryosudur; ancak CVP > 12–15 mmHg’de sıvı durdurulur, Nitrat/Morfin KESİNLİKLE VERİLMEZ, sinüs ritmi/AV senkroni (pacing!) ve erken revaskülarizasyon hayati önem taşır.',
      },
      {
        stage: 'Akut Afterload Yüklenmesi (Masif PE · Ağır ARDS · Akut PH Krizi)',
        criteria: 'Ani yüksek PVR + hızla dilate olan ince duvarlı RV (TAPSE < 16 mm, McConnell bulgusu, D-şekilli LV) + şok.',
        anestheticImplication:
          'Sıvı yükleme YASAK! Derhal MAP > PAB (Noradrenalin + Vazopresin), inhale vazodilatör (iNO/iloprost), düşük Pplato ventilasyon, etiyolojik tedavi (PE’de tromboliz/trombektomi) ve gerekirse erken VA-ECMO!',
      },
      {
        stage: 'Kronik Basınç/Hacim Yüklü RHF (Grup 1–4 PH · Kor Pulmonale · Ağır TY)',
        criteria: 'Hipertrofik ama dekompanse RV (TAPSE < 17 mm, RV S’ < 9,5 cm/sn, FAC < %35), periferik ödem, asit, konjestif hepatopati, yüksek NT-proBNP.',
        anestheticImplication:
          'Elektif cerrahi yüksek riskli — dekompanse ise ERTELE! Dekonjesyon (IV Furosemid) ile kuru-övolemik hale getir, kronik PH ilaçlarını asla kesme, rejyonal öncelikli + indüksiyon öncesi arter hattı.',
      },
      {
        stage: 'Post-Kardiyotomi / LVAD Sonrası RV Yetmezliği',
        criteria: 'Yüksek CVP (> 15–18 mmHg), düşük LVAD akımı / suction event veya düşük kardiyak indeks, artan inotrop ihtiyacı.',
        anestheticImplication:
          'Sıvı kısıtlama + agresif PVR düşürme (iNO/iloprost + Milrinon/Dobutamin) + Noradrenalin/Vazopresin; yanıt yoksa geçici sağ ventrikül destek cihazı (RVAD / ProtekDuo / VA-ECMO).',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Sistemik MAP’ı Mutlaka Pulmoner Arter Basıncının (PAB) Üzerinde Tut',
      content:
        'Basınç yüklü RV’de koroner perfüzyon MAP − RVEDP farkına bağlıdır. İndüksiyon öncesi arter hattı ve aktif Noradrenalin (gerekirse PVR’yi artırmayan Vazopresin!) infüzyonu olmadan genel anesteziye başlama; tek bir 2 dakikalık hipotansiyon atağı bile geri dönüşsüz "RV ölüm sarmalı" başlatabilir.',
    },
    {
      number: 2,
      title: 'Dilate RV’de Aşırı Sıvı Verme — Önce Volümü Gör (FOZUS / TEE / CVP)',
      content:
        'Yüksek CVP (> 12–15 mmHg), yaygın ödem veya EKO’da D-şekilli LV varsa sıvı bolusu KESİNLİKLE YASAKTIR; tam tersine kontrollü diürez (IV Furosemid) RV çapını küçültüp septumu yerine getirerek kardiyak debiyi ARTIRIR! Küçük 250 mL sıvı testi yalnızca gerçek hipovolemi/kanama veya kuru akut RV Mİ’de yapılır.',
    },
    {
      number: 3,
      title: 'Tüm PVR Tetikleyicilerini Sıfırla — İndüksiyonda Apne ve Hiperkapniye İzin Verme',
      content:
        'Hipoksi (SpO₂ < %92), hiperkapni (PaCO₂ > 45 mmHg), asidoz (pH < 7,35), hipotermi, ağrı, N₂O ve yüksek PEEP/Pplato PVR’yi anında fırlatır. Uzun preoksijenasyon, hızlı yumuşak entübasyon, normokapni/hafif hipokapni (PaCO₂ 32–36 mmHg) ve düşük plato basıncı (< 27–30 cmH₂O) esastır.',
    },
    {
      number: 4,
      title: 'Mümkünse Spontan Solunumu ve Rejyonal Anesteziyi Koru',
      content:
        'Pozitif basınçlı ventilasyon intratorasik basıncı artırarak RV venöz dönüşünü azaltır ve transpulmoner basıncı (RV afterload!) yükseltir. Periferik sinir bloğu veya dikkatli kademeli epidural (yüksek tek-doz spinal değil!) uygun vakada genel anesteziden çok daha güvenlidir — ancak sedasyon kaynaklı hipoventilasyon/hiperkapniye ASLA izin verilmez!',
    },
    {
      number: 5,
      title: 'Sinüs Ritmini, AV Senkroniyi ve Yeterli Kalp Hızını (75–95/dk) Koru',
      content:
        'RHF hastaları hem ağır bradikardiyi (düşük sabit RV atım hacmi + ağır TY geri kaçış süresinin uzaması!) hem hızlı AF’yi (atriyal katkı kaybı!) çok kötü tolere eder. Hızlı AF’de erken senkronize kardiyoversiyon veya Amiodaron; AV blokta (özellikle RV Mİ!) acil AV-ardışık pacing gerekir.',
    },
    {
      number: 6,
      title: 'Vazopresör ve İnodilatör Kombinasyonunu Bil — Vazopresin ve iNO Avantajı',
      content:
        'Noradrenalin (düşük-orta doz) ve Vazopresin (0,01–0,04 Ü/dk — sistemik SVR ↑, PVR nötr/↓!) MAP > PAB hedefini kurar. Eşlik eden RV pompa yetersizliğinde Milrinon (yüklemesiz) veya Dobutamin/Levosimendan eklenir; PVR yüksekse sistemik hipotansiyon yapmayan inhale vazodilatörler (iNO 10–40 ppm, inhale İloprost veya Epoprostenol) en güçlü destektir.',
    },
    {
      number: 7,
      title: 'Laparoskopi, Turnike Boşaltma ve Kemik Çimentosu (BCIS) Riskini Önceden Planla',
      content:
        'CO₂ pnömoperitonyumu hem hiperkapni hem yüksek hava yolu basıncı + venöz dönüş bozukluğu yapar; ortopedide kemik çimentosu (BCIS) ve turnike açılması mikroemboli/asidozla ani RV arresti tetikleyebilir. Cerrahla düşük basınçlı/açık alternatif, çimentosuz protez veya turnike öncesi önlem konuşulmalıdır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistemik MAP vs PAB',
      direction: 'up',
      target: 'MAP ≥ 70–75 mmHg (ve mutlaka MAP > ortalama/sistolik PAB hedefiyle bazali koru!)',
      rationale:
        'RV koroner perfüzyonu yüksek aortik basınca bağımlıdır; MAP düşüşü dakikalar içinde RV iskemisi ve arrest yaratır.',
    },
    {
      parameter: 'PVR (Pulmoner Vasküler Direnç)',
      direction: 'down',
      target: 'SpO₂ ≥ %94–96 · PaCO₂ 32–38 mmHg · pH ≥ 7,35 · T > 36,5 °C · N₂O ✕',
      rationale:
        'Hipoksi, hiperkapni, asidoz ve soğuk pulmoner arteriyolleri hızla kasarak ince duvarlı RV’nin afterload’ını katlar.',
    },
    {
      parameter: 'RV Preload / Volüm',
      direction: 'avoid_swing',
      target: 'Hedef CVP 8–12 mmHg (FOZUS/TEE ile septum düzleşmesi YOK! · CVP > 15 ise diürez!)',
      rationale:
        'Dilate RV’ye fazla sıvı vermek septumu sola itip LV’yi ezer; aşırı kuruluk ise RV doluşunu keser — dar optimum hacim penceresi.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: 'Sinüs ritmi · 75–95/dk (bradikardi < 60/dk ve hızlı AF > 110/dk önlenir!)',
      rationale:
        'Ağır TY ve sabit düşük RV atım hacminde hafif yüksek normal hız (75–95/dk) ve atriyal katkı ileri akımı korur.',
    },
    {
      parameter: 'Ventilasyon Mekaniği',
      direction: 'down',
      target: 'VT 6–7 mL/kg PBW · Pplato < 27–28 cmH₂O · Driving Pressure < 14 · Düşük-ılımlı PEEP (5 cmH₂O)',
      rationale:
        'Yüksek plato basıncı ve yüksek PEEP alveoler kapillerleri sıkıştırıp PVR’yi artırır ve RV venöz dönüşünü azaltır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Nitröz Oksit (N₂O)',
        detail:
          'Pulmoner vasküler direnci (PVR) doğrudan artırarak akut RV yetmezliğini ve PH krizini tetikler.',
        alternative: 'Hava / O₂ karışımı + Sevofluran veya kardiyostabil TIVA.',
      },
      {
        agent: 'Büyük Hacimli Kristaloid Bolusları (Dilate / Konjeste RV’de)',
        detail:
          'RV aşırı gerilimi → interventriküler septumun sola şifti (D-şekilli LV) → LV doluşunun çökmesi, ağır TY artışı ve paradoksal derin hipotansiyon!',
        alternative: 'Önce FOZUS/TEE ile RV boyutunu gör; konjeste RV’de sıvıyı kes + IV Furosemid + Noradrenalin/Vazopresin.',
      },
      {
        agent: 'Yüksek Doz Fenilefrin (Tek Başına Uzun Süreli / Yüksek Boluslar)',
        detail:
          'Pulmoner arteriyollerde alfa-1 reseptörleri üzerinden PVR’yi artırabilir ve refleks bradikardi yaparak düşük RV debisini daha da bozabilir (yalnızca geçici acil kurtarmada, Noradrenalin/Vazopresin yokken!).',
        alternative: 'Noradrenalin (düşük-orta doz) ve Vazopresin (PVR nötr/↓, refleks bradikardi yapmadan SVR ↑!).',
      },
      {
        agent: 'Tek Doz Yüksek Spinal Anestezi',
        detail:
          'Ani sempatoliz + sistemik MAP düşüşü → RV koroner perfüzyonu saniyeler içinde çöker ve "RV ölüm sarmalı" başlar!',
        alternative: 'Periferik sinir bloğu, çok yavaş kademeli epidural veya indüksiyon öncesi arter + Noradrenalin ile kardiyostabil GA.',
      },
      {
        agent: 'Nitratlar (Nitrogliserin) ve Morfin — Akut İzole RV Mİ’de!',
        detail:
          'Akut RV enfarktüsünde ani venodilatasyon preload’ı silerek derin kardiyojenik şok ve arrest oluşturur.',
        alternative: 'Ağrı için dikkatli düşük doz Fentanil + küçük kontrollü sıvı testi (CVP/EKO ile) + erken revaskülarizasyon.',
      },
      {
        agent: 'Ağır Sedatifler / Hipoventilasyon Yapan Opioid Dozları (Spontan Soluyan Hastada)',
        detail:
          'PaCO₂’nin 40’tan 55 mmHg’ye çıkması bile PVR’yi keskin artırıp uyanık hastada akut RV krizi başlatabilir.',
        alternative: 'Minimal titre sedasyon + nazal kapnografi + ek oksijen.',
      },
    ],
    caution: [
      {
        agent: 'İntravenöz Sistemik Pulmoner Vazodilatörler (IV Nitrogliserin, Nitroprusid, IV Milrinon Yüklemesi)',
        detail:
          'Sistemik MAP’ı PAB’tan daha fazla düşürerek RV koroner perfüzyonunu çökertir ve pulmoner V/Q şantını (hipoksemiyi!) artırabilir.',
        alternative: 'İnhale pulmoner vazodilatörler (iNO, inhale İloprost/Epoprostenol) + sistemik Noradrenalin/Vazopresin eşliğinde yüklemesiz Milrinon!',
      },
      {
        agent: 'Propofol ve Yüksek MAK Volatil Ajanlar',
        detail:
          'Sistemik SVR/MAP düşüşü ve doğrudan RV kontraktilite depresyonu yapar.',
        alternative: 'Etomidat + Fentanil/Sufentanil indüksiyonu + düşük MAK Sevofluran (≤ 0,7–0,8 MAK) + hazır Noradrenalin.',
      },
      {
        agent: 'Beta-Blokerler ve Kalsiyum Kanal Blokerleri (Verapamil / Diltiazem)',
        detail:
          'Negatif inotrop ve negatif kronotrop etkileriyle RV pompa gücünü düşürür ve bradikardi oluşturur.',
        alternative: 'Taşiaritmide senkronize kardiyoversiyon veya Amiodaron; kronik beta-bloker yalnızca altta yatan sol kalp/KAH endikasyonu varsa dikkatle değerlendirilir.',
      },
      {
        agent: 'Ketamin (İleri PH / RV Yetmezliğinde)',
        detail:
          'Endojen katekolamin salınımıyla PVR’yi yükseltebilir (ancak hafif-orta olgularda seçilmiş spontan solunum koruma amaçlı tartışmalıdır; ileri PH/RHF’te Etomidat daha öngörülebilirdir).',
        alternative: 'Etomidat + opioid + aktif Noradrenalin/Vazopresin.',
      },
    ],
    preferred: [
      {
        agent: 'Noradrenalin + Vazopresin (0,01–0,04 Ü/dk)',
        detail:
          'Altın standart vazopresör ikilisidir: Noradrenalin beta-1 desteğiyle RV kontraktilitesini korur, Vazopresin ise pulmoner yatakta V1 vazokonstriksiyonu yapmadan (PVR/SVR oranını düşürerek!) sistemik MAP’ı PAB’ın üzerine çıkarır.',
      },
      {
        agent: 'İnhale Pulmoner Vazodilatörler (iNO 10–40 ppm · İnhale İloprost · İnhale Epoprostenol)',
        detail:
          'Yalnızca ventile olan alveollere ulaştığı için hem PVR’yi seçici olarak düşürür hem sistemik hipotansiyon yapmaz hem de oksijenasyonu (V/Q uyumunu) iyileştirir.',
      },
      {
        agent: 'Milrinon (Yüklemesiz 0,25–0,5 mcg/kg/dk), Dobutamin veya Levosimendan (Yüklemesiz)',
        detail:
          'RV kontraktilitesini artırırken (inotropi) pulmoner vasküler direnci düşürür (inodilatasyon); sistemik MAP mutlaka eşzamanlı Noradrenalin/Vazopresin ile desteklenir.',
      },
      {
        agent: 'Etomidat + Fentanil / Sufentanil İndüksiyonu',
        detail:
          'Sistemik SVR, MAP ve PVR üzerinde en nötr indüksiyon rejimidir.',
      },
      {
        agent: 'Periferik Sinir Blokları (Spontan Solunum Korunarak, Normokapnik)',
        detail:
          'Pozitif basınçlı ventilasyonun RV afterload’ını artıran etkisinden tamamen kaçınır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Pulmoner Arteriyel Hipertansiyon İlaçları (Sildenafil/Tadalafil, Bosentan/Masitentan, İloprost/Treprostinil/Epoprostenol)',
        action: 'continue',
        actionLabel: 'ASLA KESİLMEZ — REBOUND PH KRİZİ!',
        timing: 'Ameliyat sabahı eksiksiz devam; IV Epoprostenol/Treprostinil infüzyonu yarı ömrü dakikalar olduğundan ayrı kesintisiz hattan akar, oral alınamazsa inhale/IV köprü kurulur',
        rationale:
          'Tek bir dozun atlanması veya infüzyonun kesilmesi dakikalar-saatler içinde ölümcül rebound pulmoner hipertansiyon krizine ve RV arrestine yol açar.',
      },
      {
        drugClass: 'Loop Diüretikler (Furosemid, Torsemid) ve MRA',
        action: 'continue',
        actionLabel: 'KONJESTE RV’DE DEVAM — K⁺ VE eGFR TAKİBİYLE',
        timing: 'Ödemli/yüksek CVP’li hastada devam edilir; aşırı kuru/hipovolemik hastada bireyselleştirilir',
        rationale:
          'RV volüm yükünün kontrolü septumu normal konumda tutarak sol ventrikül doluşunu ve böbrek perfüzyonunu korur.',
      },
      {
        drugClass: 'Antikoagülanlar (KTEPH / Kronik PE / AF İçin Varfarin veya DOAK)',
        action: 'individualize',
        actionLabel: 'YÜKSEK TROMBOZ RİSKİ — ASRA 2025 & KÖPRÜLEME PLANI',
        timing: 'KTEPH veya yeni PE’de antikoagülasyonsuz süre minimumda tutulur; cerrahi kanama riskine göre kısa süreli heparin/LMWH köprüsü planlanır',
        rationale:
          'Yeni bir pulmoner mikroemboli zaten sınırda olan sağ ventrikülü anında arreste götürebilir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Dekompanse Sağ Kalp Yetmezliği (Yaygın Asit/Anazarka, Hızla Kötüleşen Dispne, Oligüri, Hipotansiyon)',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE',
      detail:
        'Ağır konjeste/dekompanse RHF’te non-kardiyak cerrahi mortalitesi çok yüksektir (%10–25+); önce diürez, PH tedavisi optimizasyonu ve kardiyoloji değerlendirmesi şarttır.',
    },
    {
      condition: 'Akut Pulmoner Emboli veya Akut RV Mİ (İlk 4–6 Hafta / Stabilize Olmamış)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELE',
      detail:
        'Akut RV yüklenmesi ve antikoagülasyon kesme riski nedeniyle ertelenebilir her girişim en az 1–3 ay ertelenir.',
    },
    {
      condition: 'EKO’da Ağır RV Disfonksiyonu (TAPSE < 12–14 mm, D-Şekilli LV, Sistolik PAB > 60–70 mmHg) — Orta/Yüksek Riskli Elektif Cerrahi',
      decision: 'individualize',
      decisionLabel: 'MULTİDİSİPLİNER KONSEY (PH / Kardiyoloji Merkezi)',
      detail:
        'Risk/fayda analizi, pre-op dekonjesyon, iNO/ECMO erişimli merkezde uygulama ve post-op YBÜ garantisi olmadan ilerlenmemelidir.',
    },
    {
      condition: 'Kompanse Kronik RHF / Hafif-Orta RV Disfonksiyonu (Övolemik, Stabil PH Tedavisi, İyi Fonksiyonel Kapasite)',
      decision: 'proceed',
      decisionLabel: 'DEVAM — RV Koruma Protokolüyle',
      detail:
        'PVR tetikleyicilerinden kaçınma, MAP > PAB koruma, kısıtlı sıvı ve erken mobilizasyonla güvenle yönetilebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'RHF’nin altta yatan nedenini netleştir: Grup 1–5 PH, sol kalp yetmezliği, KOAH/OUA, kronik PE (KTEPH), ağır TY, eski RV Mİ veya konjenital kalp hastalığı.',
        'Sağ kalp konjesyonunu muayene et: Juguler venöz dolgunluk (v dalgası = ağır TY!), hepatomegali, asit, pretibial/sakral ödem, efor senkobu (kritik düşük RV debisi göstergesi!).',
        'Eğer kronik PH ilacı kullanıyorsa (Sildenafil, Bosentan, Epoprostenol vb.) hiçbir dozun atlanmayacağını yazılı order ile garantiye al.',
      ],
      diagnosticsAndLabs: [
        'Güncel Transtorasik EKO: RV çapı/dilatasyonu, TAPSE (< 17 mm = disfonksiyon), RV S’ (< 9,5 cm/sn), FAC (< %35), interventriküler septum düzleşmesi (D-şekilli LV!), TY şiddeti, tahmini sistolik PAB, VCI çapı ve sol ventrikül fonksiyonu.',
        '12 derivasyonlu EKG (sağ aks, RVH, RBBB, S1Q3T3, atriyal flutter/AF — çok sık!), tam kan sayımı (sekonder polisitemi veya demir eksikliği), kreatinin/eGFR, KCFT + bilirubin + INR (konjestif hepatopati!) ve NT-proBNP.',
      ],
      optimizationAndConsults: [
        'Ağır konjesyon varsa ameliyat öncesi kontrollü diürezle övolemik/hafif kuru hale getirilir (septum basısı azaltılır!).',
        'Ağır RHF / PH olgularında kardiyoloji, göğüs hastalıkları ve YBÜ ile ameliyat öncesi iNO / inhale iloprost ve gerekirse kurtarma VA-ECMO erişimi planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Periferik sinir bloğu (+ minimal sedasyon, kesinlikle hipoventilasyon/hiperkapni OLMADAN!) 1. tercihtir.',
        'Nöraksiyel gerekirse yüksek tek-doz spinal YASAK; yalnızca yavaş kademeli epidural + düşük doz Noradrenalin/Vazopresin desteğiyle.',
        'Genel anestezide Etomidat + opioid indüksiyonu, düşük MAK Sevofluran (N₂O YASAK!) ve mekanik ventilasyonda sıkı PVR koruması.',
      ],
      monitoringAndAccess: [
        'İndüksiyon öncesi invaziv arter hattı (orta-ağır RHF’de zorunlu!), 5 derivasyonlu EKG, SpO₂, ETCO₂, ısı probu ve Foley sonda.',
        'Santral venöz kateter (CVP trendi — ani yükseliş RV gerilimini gösterir! — ve Noradrenalin/Vazopresin/inotrop yolu) ve orta-ağır vakada intraoperatif TEE (RV dilatasyonu, D-şekilli LV ve TY’yi anlık görmek için altın standart!).',
      ],
      airwayManagement: [
        'Yüzde 100 O₂ ile tam preoksijenasyon, apne süresini minimumda tutan hızlı ve yumuşak (opioid + IV Lidokain) entübasyon — uzamış apne/desatürasyon ve hiperkapni saniyeler içinde PH krizi başlatır!',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi düşük doz Noradrenalin (ve gerekirse Vazopresin 0,02 Ü/dk) infüzyonu hazır/açık tutulur; Etomidat (0,15–0,3 mg/kg) + Fentanil/Sufentanil + Roküronyum ile kademeli indüksiyon yapılır.',
        'Hipotansiyonda refleks olarak 500–1000 mL sıvı VERME! Önce TEE/CVP ile RV boyutunu kontrol et, MAP > PAB sağlamak için Noradrenalin + Vazopresin titre et ve PVR’yi (FiO₂, PaCO₂, pH, Pplato) derhal optimize et.',
      ],
      ventilationFluidPosition: [
        'Düşük plato basıncı (< 27–28 cmH₂O), VT 6–7 mL/kg PBW, düşük-ılımlı PEEP (5 cmH₂O — aşırı PEEP RV’yi bozar, sıfır PEEP atelektaziyle HPV yapar!), FiO₂ yüksek normal (SpO₂ ≥ %94–96) ve PaCO₂ 32–36 mmHg (hafif hipokapni / pH ≥ 7,35).',
        'Laparoskopik pnömoperitonyum ve aşırı baş-aşağı/yan pozisyonlardan mümkünse kaçınılır; zorunluysa düşük basınç (≤ 10 mmHg), kademeli CO₂ ve sık AKG ile PaCO₂ kontrolü yapılır.',
        'Aktif ısıtma (> 36,5 °C) ve katı kısıtlı sıvı dengesi.',
      ],
      emergenceAndExtubation: [
        'Ekstübasyonda hipoventilasyon, öksürük/ıkınma, ağrı ve soğuk titremesi PVR’yi fırlatır → normotermik, ağrısız, tam NMB derlenmesiyle (Sugammadeks + TOFR ≥ 0,95) pürüzsüz ekstübasyon; ağır vakada kontrollü YBÜ ekstübasyonu.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta-ağır RHF’te en az 24–48 saat YBÜ / koroner yoğun bakım izlemi (postoperatif 1.–3. gün hipoksi, opioid hipoventilasyonu ve sıvı mobilizasyonu nedeniyle RV krizinin en sık yaşandığı dönemdir!).',
        'Gece hipoksisi/OUA varsa ek O₂ ve düşük basınçlı CPAP/HFNO (ancak aşırı pozitif hava yolu basıncından kaçınarak) ile SpO₂ ≥ %94 korunur.',
      ],
      analgesiaStrategy: [
        'Solunum depresyonu (hiperkapni!) yapmayan NSAİİ’siz multimodal analjezi: Rejyonal bloklar/kateterler + Parasetamol + dikkatle titre düşük doz opioid.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Kronik PH vazodilatörleri, diüretikler ve antikoagülanlar (cerrahi hemostaz sağlanır sağlanmaz!) kesintisiz sürdürülür.',
        'Post-op yeni hipotansiyon, artan O₂ ihtiyacı, oligüri veya yükselen bilirubin/laktat durumunda acil yatak başı EKO (akut RV dilatasyonu/PE!) ve kardiyoloji değerlendirmesi yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'rv-fluid-vs-diuresis-decision',
      title: 'Yatak Başında Kritik Karar: Bu Sağ Kalp Yetmezliğine Sıvı mı, Diüretik mi?',
      badge: 'Preload Paradoksu',
      tone: 'amber',
      items: [
        'SIVI VERME — DİÜRETİK / KISITLA: CVP > 12–15 mmHg, belirgin JVD/ödem/asit, EKO’da genişlemiş RV + sola itilmiş septum (D-şekilli LV) ve orta-ağır TY varsa hasta Frank-Starling eğrisinin inen kolundadır. Fazla sıvı LV’yi daha da ezer! Çözüm: Sıvıyı kes, IV Furosemid ile RV’yi boşalt, Noradrenalin + Vazopresin ile MAP > PAB koru.',
        'KÜÇÜK KONTROLLÜ SIVI TESTİ (250 mL): Yalnızca akut izole RV Mİ’de (kuru akciğer, CVP < 10 mmHg, septum normal), aktif kanamada veya aşırı diürez sonrası gerçek hipovolemide (çökük VCI) 250 mL dengeli kristaloid verilip EKO/arter yanıtı gözlenir; CVP > 12–14 mmHg’ye çıktığı halde MAP/debi artmıyorsa sıvı DERHAL durdurulur.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut Sağ Ventrikül Yetmezliği ve Pulmoner Hipertansif Kriz (“RV Ölüm Sarmalı”)',
    subtitle: 'Ani düşen ETCO₂ ve MAP, hızla yükselen CVP, desatürasyon ve TEE’de dilate akinetik RV / D-şekilli LV',
    triggers: [
      'İndüksiyon hipotansiyonu (MAP < PAB), uzamış apne/hipoksi/hiperkapni veya asidoz',
      'Yüksek PEEP / yüksek plato basıncı, CO₂ pnömoperitonyumu veya kemik çimentosu (BCIS) / PE mikroembolisi',
      'Dilate RV’ye hızlı kristaloid yüklenmesi veya kronik PH ilacının atlanması',
    ],
    recognition: [
      'Ani ETCO₂ düşüşü (düşük pulmoner kan akımı!) + derin hipotansiyon (MAP < 60 mmHg) + hızla yükselen CVP (> 15–20 mmHg)',
      'Desatürasyon, soğuk perifer, yeni sağ dal bloğu veya hızlı AF/bradikardi',
      'TEE / FOZUS’ta ileri dilate hipokinetik RV, sola şift yapmış septum (D-şekilli küçük LV!) ve yeni/artan ağır TY',
    ],
    immediateSteps: [
      'FiO₂ %100 yap, N₂O ve fazla volatili derhal kes, cerrahiyi/pnömoperitonyumu durdur ve yardım + TEE + iNO/iloprost çağır.',
      'ANINDA MAP > PAB KUR (RV koroner perfüzyonu!): Noradrenalin infüzyonunu artır ve PVR’yi artırmayan Vazopresin (1–2 Ü dikkatli bolus ardından 0,02–0,04 Ü/dk infüzyon!) ekle — büyük sıvı bolusu VERME!',
      'PVR’yi saniyeler içinde düşür: Hiperventilasyonla hafif hipokapni (PaCO₂ 30–35 mmHg, pH ≥ 7,40) sağla, PEEP’i ve plato basıncını (< 25–27 cmH₂O) düşür, ağır metabolik asidozu düzelt ve hemen İnhale Nitrik Oksit (iNO 20–40 ppm) veya nebulize İloprost/Epoprostenol/Milrinon başlat!',
      'RV kontraktilitesini destekle: Yüklemesiz IV Milrinon (0,25–0,5 mcg/kg/dk) veya Dobutamin (2–10 mcg/kg/dk) ekle (MAP mutlaka Noradrenalin + Vazopresin ile ≥ 70 mmHg tutulurken!).',
      'Ritim ve volüm: Hızlı AF’yi derhal senkronize kardiyoversiyonla sinüse çevir; TEE’de aşırı şiş RV (D-şekilli LV) varsa tüm sıvıları kes ve IV Furosemid ver.',
      '10–15 dakika içinde RV ölüm sarmalı kırılmazsa daha fazla katekolaminle vakit kaybetmeden acil VA-ECMO (veya izole RV destek / PE ise tromboliz-trombektomi) aktive et!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
    portalEmergencyLabel: 'Pulmoner Hipertansiyon (Grup 1–5) Monografisine Git',
  },
  quickChecklist: [
    'RHF etiyolojisi, güncel EKO (TAPSE, RV S’, septum düzleşmesi/D-LV, TY şiddeti, tahmini PAB) ve konjesyon/KCFT durumu incelendi.',
    'Kronik PH ilaçları (Sildenafil, Bosentan, Epoprostenol vb.) kesintisiz devam ettirildi; dekompanse RHF’te elektif cerrahi ertelendi.',
    'N₂O, tek doz yüksek spinal, büyük kristaloid bolusları (dilate RV’de!) ve spontan solunumda hiperkapni yapan ağır sedasyon yasaklandı.',
    'İndüksiyon öncesi arter hattı + hazır Noradrenalin ve Vazopresin (MAP > PAB!) + inodilatör (Milrinon/Dobutamin) ve mümkünse inhale vazodilatör (iNO/iloprost) organize edildi.',
    'Uygun vakada periferik sinir bloğu seçildi; GA’da Etomidat + opioid, hızlı normokapnik entübasyon, düşük Pplato (< 27–28) ve düşük-ılımlı PEEP (5 cmH₂O) planlandı.',
    'Cerrahla laparoskopi/çimento/turnike riski konuşuldu; aktif ısıtma (> 36,5 °C) ve sinüs ritmi (75–95/dk) hedeflendi.',
    'Post-op 24–48 saat YBÜ izlemi, NSAİİ’siz/hipoventilasyon yapmayan analjezi ve gece hipoksisine karşı O₂ koruması planlandı.',
  ],
  contextualLinks: [
    {
      label: 'Pulmoner Hipertansiyon (WHO Grup 1–5 · PVR & Kronik PH İlaçları)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Kor Pulmonale — Akut ve Kronik (Kronik Hiperkapni, Polisitemi, Grup 3 PH & ACP)',
      href: '#arac=comorbidities&sub=cor-pulmonale',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Akut Dekompanse KY & Kardiyojenik Şok (ADHF · SCAI A–E · VA-ECMO)',
      href: '#arac=comorbidities&sub=acute-decompensated-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'LVAD (Sol Ventrikül Destek Cihazı) — Non-Kardiyak Cerrahi (LVAD Sonrası RV Yetmezliği)',
      href: '#arac=comorbidities&sub=lvad-noncardiac-surgery',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Düşük EF’li Kalp Yetmezliği — HFrEF (Grup 2 PH & Biventriküler KY)',
      href: '#arac=comorbidities&sub=heart-failure-hfref',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Triküspit Yetmezliği (RV Hacim Yükü & İleri Akım)',
      href: '#arac=comorbidities&sub=tricuspid-regurgitation',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'ARDS (Akut Kor Pulmonale & RV Koruyucu Ventilasyon)',
      href: '#arac=comorbidities&sub=ards',
      badge: 'Solunum',
    },
    {
      label: 'Pulmoner Emboli — Acil Protokol (Akut RV Afterload Krizi)',
      href: '#arac=emergencies&sub=pe',
      badge: 'Acil Kriz',
    },
    {
      label: 'Norepinefrin (MAP > PAB Koroner Perfüzyonu)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Vazopresin (PVR-Nötr MAP > PAB · 0,01–0,04 Ü/dk)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
    {
      label: 'Milrinon (IV & İnhale PVR Düşürücü İnodilatör)',
      href: '#tedavi=milrinone',
      badge: 'İlaç',
    },
    {
      label: 'Levosimendan (RV İnodilatasyon · Yüklemesiz)',
      href: '#tedavi=levosimendan',
      badge: 'İlaç',
    },
    {
      label: 'Dobutamin (RV İnotropik Desteği)',
      href: '#tedavi=dobutamine',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid (Dilate RV’de Septum Dekompresyonu)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Konstam MA, Kiernan MS, Bernstein D, et al. Evaluation and Management of Right-Sided Heart Failure: A Scientific Statement From the American Heart Association. Circulation. 2018;137(20):e578-e622.',
      type: 'guideline',
      note: 'Akut ve kronik sağ kalp yetmezliği patofizyolojisi, ventriküler interdependens, preload/diürez yönetimi, vazopresör/inodilatör ve MCS.',
    },
    {
      citation:
        'Humbert M, Kovacs G, Hoeper MM, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension. Eur Heart J. 2022;43(38):3618-3731.',
      type: 'guideline',
      note: 'RV disfonksiyonu EKO parametreleri (TAPSE, RV S’, FAC), PVR yönetimi, kronik PH ilaçlarının kesilmemesi ve perioperatif risk.',
    },
    {
      citation:
        'Houston BA, Brittain EL, Tedford RJ. Right Ventricular Failure. N Engl J Med. 2023;388(12):1111-1125.',
      type: 'guideline',
      note: 'Güncel RV yetmezliği derlemesi: "RV ölüm sarmalı", MAP > PAB kuralı, Vazopresin/iNO avantajı ve akut RV Mİ vs basınç yüklü RV farkı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Right Ventricular Failure & Cor Pulmonale.',
      type: 'textbook',
      note: 'U-şekilli akciğer hacmi–PVR ilişkisi, N₂O/yüksek spinal yasağı ve intraoperatif RV krizi yönetimi.',
    },
  ],
};
