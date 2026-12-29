import { ComorbidityDefinition } from '../../types/comorbidities';

export const epiduralHematoma: ComorbidityDefinition = {
  id: 'epidural-hematoma',
  name: 'Epidural Hematom — İntrakraniyal EDH (Akut Travmatik Kitle, Dekompresyon & Çoklu Travma Yönetimi)',
  englishName:
    'Intracranial Epidural Hematoma (EDH — Traumatic Brain Injury & Non-Neurosurgical Comorbidity) — Lucid Interval & Uncal Herniation, BTF 4e SBP ≥ 100–110 / CPP 60–70, Hypertonic Saline vs Mannitol, Decompression Hypotension Trap, CRASH-1 Steroid Ban & CRASH-3 TXA',
  shortCode: 'Epidural Hematom (EDH)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: false,
  aliases: [
    'Epidural Hematom',
    'Epidural Hematoma',
    'EDH',
    'İntrakraniyal Epidural Hematom',
    'Ekstradural Hematom',
    'Extradural Hematoma',
    'Arteria Meningea Media Kanaması',
    'Lusid İnterval',
    'Lucid Interval',
    'Unkal Herniasyon',
    'Travmatik Beyin Hasarı',
    'Kafa Travması',
  ],
  tags: [
    { label: 'Lusid İnterval → Dakikalar İçinde Unkal Herniasyon! (BTF 4e: SKB ≥ 100–110 · SpO₂ ≥ %95 · PaCO₂ 35–40)', tone: 'rose' },
    { label: 'Servikal MILS + Nazal ETT/NG ✕ (Kafa Tabanı!) · Dekompresyon Anında Ani Şok (Cushing Sönmesi!)', tone: 'amber' },
    { label: 'CRASH-1: Travmada Steroid MUTLAK ✕ (Mortalite ↑!) · CRASH-3: İlk 3 Saatte TXA · Hipotansifte %3 NaCl!', tone: 'indigo' },
    { label: 'Konservatif EDH + Ortopedi/Batın: Spinal ✕ · N₂O ✕ · %0,9 NaCl (RL/%5 Dekstroz ✕) · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'BTF 4th Ed. Travmatik Beyin Hasarı · ATLS 10e · CRASH-1 & CRASH-3 · Stoelting’s 8e · Miller’s 10e',
  summary:
    'İntrakraniyal Epidural Hematom (EDH), tipik olarak temporal/pariyetal kemik kırığı (pterion) sonrası Arteria Meningea Media (%85 arteriyel!) yırtılmasıyla kafatası ile dura mater arasında hızla büyüyen bikonveks (lens biçimli) kanamadır. Klasik “lusid interval” (%20–50: kısa bayılma → uyanık dönem → ani koma, ipsilateral dilate fikse pupil ve Cushing triadı!) ile acil unkal herniasyon tehdidi yaratır; ancak altta yatan beyin parankimi çoğunlukla sağlam olduğundan hızlı müdahaleyle tam nörolojik iyileşme şansı yüksektir! Hem acil dekompresyonda hem de konservatif takip edilen/yeni opere EDH’nin eşzamanlı non-nöroşirürjik travma cerrahilerinde (ortopedik kırık, dalak/batın kanaması) altı kural hayat kurtarır: (1) Aksi kanıtlanana kadar servikal omurga kırığı (MILS + VL), dolu mide (Rokuronyum 1,2 mg/kg RSI!) ve kafa tabanı kırığı (NAZAL ETT ve NG MUTLAK ✕!) kabul edilir; (2) BTF 4. Baskı gereği tek bir hipotansiyon (SKB < 100–110) veya hipoksi (SpO₂ < %90) atağı mortaliteyi ikiye katlar — kemik flep/dura açıldığı saniyede Cushing yanıtı sönüp ani DEKOMPRESYON HİPOTANSİYONU gelişir (hazır kan + Noradrenalin!); (3) Aktif anizokori/herniasyonda geçici PaCO₂ 28–32 + osmoterapi (%3 Hipertonik Salin hipovolemik travmada Mannitol’e üstündür!); (4) CRASH-1 uyarınca travmatik beyin hasarında kortikosteroidler MORTALİTEYİ ARTIRIR (MUTLAK ✕!); CRASH-3 uyarınca ilk 3 saatte hafif-orta travmada IV TXA verilir ve antikoagülanlar acil 4F-PCC/antidotla döndürülür; (5) Yalnızca izotonik %0,9 NaCl (%5 Dekstroz ve hipo-ozmolar RL ✕!), N₂O ✕ ve konservatif EDH’de nöroaksiyel anestezi MUTLAK ✕; (6) Erişkinde izole EDH tek başına derin şok yapmaz → hipotansiyon varsa gizli batın/toraks/pelvis kanamasını ara (bebek/çocuk hariç!). (Not: Spinal/nöroaksiyel epidural hematom ASRA antikoagülan protokolünde ele alınır.)',
  redFlagBanner: {
    title: 'İNTRAKRANİYAL EPİDURAL HEMATOM (EDH) 5 MUTLAK ANESTEZİ TUZAĞI — DEKOMPRESYON ŞOKU, SERVİKAL / NAZAL YOL YASAĞI, CRASH-1 STEROİD YASAĞI, HİPOTANSİF MANNİTOL VE GİZLİ KANAMA',
    message:
      '1) TEK BİR HİPOTANSİYON (SKB < 100–110 mmHg) VEYA HİPOKSİ (SpO₂ < %90) ATAĞI MORTALİTEYİ İKİYE KATLAR! HEMATOMA ULAŞILIP BASI KALKTIĞI SANİYEDE CUSHİNG YANITI ANİDEN SÖNER VE DERİN DEKOMPRESYON HİPOTANSİYONU (ŞOK!) GELİŞİR — ÖNCESİNDE GENİŞ IV HAT, KAN ÜRÜNLERİ VE HAZIR NORADRENALİN ŞART! 2) AKSİ KANITLANANA KADAR SERVİKAL KIRIK (MILS + VL), DOLU MİDE (ROKURONYUM RSI!) VE KAFA TABANI KIRIĞI VARDIR → NAZAL ENTÜBASYON VE NAZOGASTRİK SONDA MUTLAK ✕ (BEYİN İÇİNE GEÇİŞ!)! 3) CRASH-1 ÇALIŞMASI: TRAVMATİK BEYİN HASARINDA / EDH’DE KORTİKOSTEROİDLER (DEKSAMETAZON / METİLPREDNİZOLON) MORTALİTEYİ ANLAMLI ARTIRIR — MUTLAK ✕! 4) HİPOVOLEMİK ÇOKLU TRAVMA + HERNİASYONDA MANNİTOL DİÜREZLE ŞOKU DERİNLEŞTİRİR → %3 HİPERTONİK SALİN TERCİH ET, N₂O VE %5 DEKSTROZ / BÜYÜK HACİMLİ RL KULLANMA! 5) KONSERVATİF TAKİPLİ EDH + EŞZAMANLI ORTOPEDİK/BATIN CERRAHİSİNDE SPİNAL/EPİDURAL MUTLAK ✕ — ERİŞKİNDE ŞOK VARSA GİZLİ TORAKS/BATIN/PELVİS KANAMASINI (FAST!) ARA!',
  },
  cockpitHighlights: [
    {
      label: 'BTF 4e Hayati Hedefler',
      value: 'SKB ≥ 100–110 · CPP 60–70',
      detail: 'SpO₂ ≥ %95, PaCO₂ 35–40 (yalnızca aktif herniasyonda geçici 28–32!). Dekompresyon anında ani şoka hazır ol!',
      tone: 'rose',
    },
    {
      label: 'Hava Yolu & Travma',
      value: 'MILS + VL · Nazal ETT/NG ✕',
      detail: 'Kafa tabanı kırığında nazal tüp beyne girer! Dolu mide: Rokuronyum 1,2 mg/kg RSI (hemiparezide/yanıkta Sch ✕!).',
      tone: 'amber',
    },
    {
      label: 'CRASH-1 / CRASH-3 & Osmoterapi',
      value: 'Steroid ✕ · TXA (< 3 sa) · %3 NaCl',
      detail: 'Travmada yüksek doz steroid mortaliteyi artırır! Hipovolemik hastada %3 Hipertonik Salin Mannitol’e üstündür!',
      tone: 'indigo',
    },
    {
      label: 'Sıvı, Gaz & Nöroaksiyel',
      value: '%0,9 NaCl · N₂O ✕ · Spinal ✕',
      detail: 'Hipo-ozmolar RL/%5 Dekstroz ödem yapar! Konservatif/yakın EDH + ortopedi cerrahisinde spinal/epidural ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Arteriyel Yüksek Basınçlı Büyüme & Lusid İnterval (%20–50): Klasik EDH temporal kemik kırığıyla Arteria Meningea Media (MMA) yırtılmasından doğar (nadiren dural venöz sinüs yırtığı). Arteriyel basınç durayı kafatasından hızla soyarak bikonveks (lens biçimli) kitle oluşturur. İlk travmatik sarsıntıdan uyanan hasta (“lusid interval”) dakikalar-saatler içinde büyüyen hematomla hızla komaya girer ve temporal lob unkusu 3. kraniyal siniri (ipsilateral midriyazis) ile beyin sapını ezer!',
    'Neden Dekompresyon Anında Ani Hipotansiyon (Cushing Sönmesi) Gelişir?: Yüksek KİB sırasında beyin sapı iskemisine yanıt olarak masif sempatik vazokonstriksiyon (Cushing hipertansiyonu) dolaşımı yapay olarak yüksek tutar. Hematom boşaltıldığı saniyede sempatik tonus aniden sıfırlanır; altta yatan hipovolemi, çoklu travma kanaması ve Mannitol diürezi açığa çıkarak şiddetli ani hipotansiyon ve sekonder beyin iskemisi yaratır!',
    'Erişkin vs Pediatrik Hemorajik Şok Farkı: Erişkin kafatası hacmi içinde biriken 50–150 mL kan tek başına hemorajik şok oluşturmaz → erişkin EDH hastasında hipotansiyon (SKB < 90–100) varsa MUTLAKA eşlik eden toraks, batın (dalak/karaciğer), retroperiton, pelvis veya femur kanaması araştırılmalıdır! Buna karşın bebeklerde ve küçük çocuklarda toplam kan hacmi düşük olduğundan geniş bir EDH tek başına hipovolemik şoka yol açabilir!',
    'Sekonder Beyin Hasarı Kaskadı & CRASH-1 Steroid Yasağı: EDH’de asıl beyin parankimi çoğunlukla korunduğundan nörolojik sonucu belirleyen faktör cerrahi hızı ve sekonder hasarın (hipotansiyon, hipoksi, hiperkapni, ateş > 37,5 °C, hiperglisemi, hiponatremi) önlenmesidir. CRASH-1 (Lancet 2004, n=10.008) travmatik beyin hasarında yüksek doz kortikosteroidlerin 14 günlük mortaliteyi artırdığını kesin olarak kanıtlamıştır.',
  ],
  severityClassification: {
    title: 'İntrakraniyal EDH Klinik Evresi ve Cerrahi / Non-Nöroşirürjik Triyaj',
    rows: [
      {
        stage: 'Acil Cerrahi Gerektiren Akut EDH (Hacim > 30 mL · Kalınlık > 15 mm · Şift > 5 mm · Anizokori veya GKS < 9)',
        criteria:
          'Aktif/hızla büyüyen bikonveks hematom, unkal herniasyon tehdidi veya posterior fossa EDH (hızlı 4. ventrikül basısı!).',
        anestheticImplication:
          'MUTLAK YAŞAM KURTARICI ACİL (< 1–2 sa)! Gereksiz tetkikle vakit kaybetme! MILS + VL + Rokuronyum RSI, nazal yol ✕, %3 NaCl/Mannitol, SKB ≥ 110, kan hazırlığı ve dekompresyon hipotansiyonuna karşı hazır Noradrenalin!',
      },
      {
        stage: 'Konservatif İzlenen Küçük Stabil EDH (< 30 mL, Kalınlık < 15 mm, Şift < 5 mm, GKS 15) — Eşzamanlı Ortopedi / Batın Cerrahisi!',
        criteria:
          'Nöroşirürji tarafından seri BT ile takip edilen küçük EDH + eşzamanlı femur/pelvis kırığı veya acil batın travması.',
        anestheticImplication:
          'İlk 24–72 saatte gecikmiş EDH büyüme riski (%10–25) vardır! Elektif kırık/cerrahiyi seri BT stabilitesine (≥ 48–72 sa) ertele! Acil batın/kanama cerrahisinde: SPİNAL/EPİDURAL MUTLAK ✕, arter hattı, SKB ≥ 110, PaCO₂ 35–40, N₂O ✕, %0,9 NaCl ve post-op acil kontrol BT!',
      },
      {
        stage: 'Başarıyla Boşaltılmış / İyileşmiş Eski EDH (> 1–3 Ay · Rezidüel Kitle Yok · Normal Nöroloji)',
        criteria:
          'Kraniyotomi iyileşmiş, pnömosefali tamamen rezorbe (> 3–4 hafta), rezidüel nöbet/defisit kontrol altında.',
        anestheticImplication:
          'Non-nöroşirürjik elektif cerrahiye güvenle alınır. Erken kraniyotomi sonrası ilk 3–4 haftada N₂O’dan kaçın (rezidüel hava!); antiepileptik alıyorsa devam!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'BTF 4. Baskı Altın Kuralı: Tek Bir Hipotansiyon (SKB < 100–110) veya Hipoksi (SpO₂ < %90) Mortaliteyi İkiye Katlar!',
      content:
        'Travmatik EDH’de zamanında dekompresyon kadar sekonder iskemiyi önlemek de hayat kurtarır: 15–49 ve ≥ 70 yaşta SKB ≥ 110 mmHg, 50–69 yaşta SKB ≥ 100 mmHg (CPP 60–70 mmHg), SpO₂ ≥ %94–95 ve PaCO₂ 35–40 mmHg kesintisiz korunur! İndüksiyon öncesi geniş 2 IV hat, kan ürünleri ve hazır Noradrenalin/Fenilefrin ile dekompresyon anındaki ani Cushing sönmesi hipotansiyonuna saniyeler içinde yanıt verilir.',
    },
    {
      number: 2,
      title: 'Servikal MILS + Dolu Mide (Rokuronyum RSI) + Kafa Tabanı Kırığında NAZAL ETT & NG MUTLAK ✕!',
      content:
        'Her kafa travması EDH hastasında servikal omurga temizlenene kadar manuel in-line stabilizasyon (MILS) ve video laringoskopi ile modifiye RSI (Etomidat/Propofol + Fentanil + Rokuronyum 1,2 mg/kg!) uygulanır. Kafa tabanı kırığı şüphesinde (rakun gözü, Battle işareti, otore/rinore) nazal entübasyon ve nazogastrik sonda kribriform plaktan doğrudan beyin parankimine girebilir → tüm erişimler ORAL yoldan yapılır!',
    },
    {
      number: 3,
      title: 'Aktif Herniasyonda Osmoterapi (%3 Hipertonik Salin vs Mannitol) & Geçici Hiperventilasyon (PaCO₂ 28–32)',
      content:
        'Anizokori veya hızla düşen GKS varsa cerrahi boşaltmaya köprü olarak geçici PaCO₂ 28–32 mmHg ve osmoterapi uygulanır. Hipovolemik veya çoklu travmalı hastada Mannitol (0,5–1 g/kg) şiddetli ozmotik diürezle hipotansiyonu derinleştirir → %3 Hipertonik Salin (3–5 mL/kg) hem KİB’i düşürüp hem intravasküler volümü desteklediği için üstündür! Rutin uzamış profilaktik hiperventilasyon (< 30 mmHg) serebral iskemi yaptığı için yasaktır.',
    },
    {
      number: 4,
      title: 'CRASH-1 Steroid Yasağı · CRASH-3 TXA (< 3 Saat) · Acil Antikoagülan Reversal!',
      content:
        'Beyin tümörlerinin tam tersine, travmatik beyin hasarında / EDH’de kortikosteroidler (Deksametazon / Metilprednizolon) mortaliteyi artırır (CRASH-1 → MUTLAK ✕!). Travmadan sonraki ilk 3 saat içinde GKS 9–15 veya reaktif pupilli hastada CRASH-3 uyarınca IV TXA (1 g 10 dk + 1 g 8 sa) verilir. Warfarin/DOAC kullanan hastada vakit kaybetmeden 4F-PCC + IV Vit K / İdarusizumab / Andeksanet uygulanır!',
    },
    {
      number: 5,
      title: 'Yalnızca İzotonik %0,9 NaCl · N₂O ✕ · Konservatif EDH’de Nöroaksiyel MUTLAK ✕!',
      content:
        'Hipotonik %5 Dekstroz ve hipo-ozmolar Ringer Laktat (273 mOsm/L) beyin ödemini artırır → yalnızca izotonik %0,9 NaCl (veya izotonik dengeli) kullan! N₂O kafa kırığı veya kraniyotomi sonrası pnömosefaliyi (ilk 3–4 hafta!) genişlettiği için yasaktır. Konservatif takip edilen EDH hastasında eşzamanlı ortopedik cerrahide spinal/epidural anestezi hematom büyümesi ve herniasyon riski nedeniyle MUTLAK ✕!',
    },
    {
      number: 6,
      title: 'Erişkinde Şok = Gizli Kanama (FAST!) · Normotermi (< 37,5 °C) · Glukoz 110–180 · Erken Nöbet & IPC!',
      content:
        'Erişkin EDH’de derin hipotansiyon varsa kafa dışı gizli kanamayı (toraks, batın FAST, pelvis, femur) derhal araştır (bebek/çocukta ise EDH tek başına şok yapabilir!). Kan şekeri 110–180 mg/dL, sıcaklık < 37,5 °C (ateşi agresif soğut!), ağır travmada ilk 7 gün erken nöbet profilaksisi (IV Levetirasetam) ve ilk günden mekanik IPC uygulanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistolik Kan Basıncı — SKB & CPP (BTF 4. Baskı!)',
      direction: 'up',
      target: 'SKB ≥ 110 mmHg (15–49 & ≥ 70 yaş) · ≥ 100 mmHg (50–69 yaş) · CPP 60–70 mmHg',
      rationale: 'Tek bir hipotansiyon atağı travmatik beyin hasarında mortaliteyi ikiye katlar; dekompresyon anında ani çöküşe hazır olunur!',
    },
    {
      parameter: 'Oksijenasyon & Arteryel CO₂ (PaCO₂)',
      direction: 'stable',
      target: 'SpO₂ ≥ %94–95 (PaO₂ > 80–100) · PaCO₂ 35–40 mmHg (Aktif herniasyonda geçici 28–32!)',
      rationale: 'Hipoksi (SpO₂ < %90) ve hiperkapni sekonder beyin hasarını ve KİB’i hızla büyütür; uzamış derin hipokapni iskemi yapar.',
    },
    {
      parameter: 'Sıvı Ozmolalitesi, Hemoglobin & Koagülasyon',
      direction: 'stable',
      target: 'İzotonik %0,9 NaCl · Na⁺ 135–145 (Osmoterapide ≤ 155) · Hb ≥ 8–9 g/dL · INR < 1,4 · Plt ≥ 100 bin',
      rationale: 'Hipotonik sıvılar ödemi artırır; koagülopati arteriyel MMA kanamasını ve yeniden kanamayı büyütür.',
    },
    {
      parameter: 'Vücut Sıcaklığı & Kan Glukozu',
      direction: 'stable',
      target: 'Sıcaklık 36,0–37,2 °C (Ateş > 37,5 °C ✕!) · Glukoz 110–180 mg/dL',
      rationale: 'Ateş ve hiperglisemi sekonder eksitotoksik nöron ölümünü hızlandırır; hipotermi (< 35 °C) koagülopati yapar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Kortikosteroidler (Deksametazon / Metilprednizolon — CRASH-1 Trial!)',
        detail: 'Travmatik beyin hasarı ve EDH’de yüksek doz kortikosteroidler 14 günlük ve 6 aylık mortaliteyi anlamlı biçimde ARTIRIR (MUTLAK ✕)!',
        alternative: 'KİB kontrolünde baş 30° yukarı, acil cerrahi dekompresyon ve %3 Hipertonik Salin / Mannitol',
      },
      {
        agent: 'Nazal Entübasyon & Nazogastrik Sonda (Kafa Tabanı Kırığı Şüphesinde)',
        detail: 'Kribriform plak kırığından tüp/sondanın doğrudan intrakraniyal kaviteye ve beyin parankimine girmesine yol açar!',
        alternative: 'MILS + video laringoskop ile oral entübasyon ve orogastrik sonda',
      },
      {
        agent: 'Azot Protoksit (N₂O), Hipotonik %5 Dekstroz & Büyük Hacimli Ringer Laktat (273 mOsm/L)',
        detail: 'N₂O travmatik veya post-kraniyotomi pnömosefaliyi (ilk 3–4 hafta!) hızla genişletip tansiyon pnömosefali yapar; hipotonik sıvılar beyin ödemini büyütür!',
        alternative: 'O₂/Hava ile Propofol TIVA (veya ≤ 0,8 MAC Sevofluran) + izotonik %0,9 NaCl',
      },
      {
        agent: 'Konservatif / Yakın EDH’de Spinal veya Epidural Anestezi',
        detail: 'Lomber BOS kaybı kafa içi kompartman gradyanını artırarak akut unkal/tonsiller herniasyon ve hematom genişlemesi tetikler!',
        alternative: 'KİB korumalı genel anestezi veya ekstremite travmasında USG kılavuzlu periferik sinir bloğu',
      },
    ],
    caution: [
      {
        agent: 'Mannitol (Hipovolemik Çoklu Travma Hastasında!)',
        detail: 'Şiddetli ozmotik diürezle intravasküler volümü boşaltıp SKB < 100 mmHg şoka ve sekonder beyin hasarına yol açabilir.',
        alternative: 'Hipovolemik veya hemodinamik olarak kırılgan travmada %3 Hipertonik Salin (3–5 mL/kg) tercih et!',
      },
      {
        agent: 'Süksinilkolin (Travmatik RSI’da)',
        detail: 'Geçici KİB artışı yapar ve yanık/spinal kord/hemiparezi (> 72 saat) eşlik ediyorsa ölümcül hiperkalemi oluşturur.',
        alternative: 'Rokuronyum 1,2 mg/kg (+ hazır Sugammadeks) ile hızlı, KİB güvenli modifiye RSI!',
      },
      {
        agent: 'Yüksek Doz Ketamin veya Derin Propofol Bolusu (İndüksiyonda)',
        detail: 'Hızlı yüksek Propofol derin hipotansiyonla CPP’yi çökertir; yüksek Ketamin ise kontrolsüz HT/taşikardi yapabilir (ancak şoktaki travmada dikkatli düşük doz Etomidat veya Ketamin + opioid CPP’yi koruyabilir!).',
        alternative: 'Etomidat (0,2–0,3 mg/kg) veya vazopresör destekli yavaş titre Propofol + Fentanil/Remifentanil',
      },
    ],
    preferred: [
      {
        agent: 'Etomidat veya Vazopresör Destekli Propofol TIVA + Fentanil/Remifentanil + Rokuronyum 1,2 mg/kg',
        detail: 'Hemodinamiyi (SKB ≥ 110) çökertmeden KİB’i düşürür ve hızlı, güvenli hava yolu kontrolü sağlar.',
      },
      {
        agent: '%3 Hipertonik Salin (3–5 mL/kg) + İzotonik %0,9 NaCl + Hazır Noradrenalin İnfüzyonu',
        detail: 'KİB’i düşürürken intravasküler volümü ve SKB ≥ 110 hedefini korur; dekompresyon hipotansiyonunu anında karşılar!',
      },
      {
        agent: 'IV Traneksamik Asit — TXA (İlk 3 Saatte · CRASH-3) & 4F-PCC / Antidotlar (Antikoagülan Varsa)',
        detail: 'Erken fazda kanamayı sınırlar ve antikoagülan kaynaklı hematom büyümesini hızla durdurur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Konservatif İzlenen Küçük Akut EDH (< 48–72 Saat · Seri BT Stabilitesi Henüz Kanıtlanmamış) — Elektif / Yarı-Elektif Ortopedi Cerrahisi',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE (≥ 48–72 Saat & Kontrol BT Stabilitesi!)',
      detail: 'Küçük konservatif EDH’lerin %10–25’i ilk 24–72 saatte büyüyüp acil kraniyotomi gerektirir; elektif işlemler seri BT stabilitesi sonrasına bırakılır.',
    },
    {
      condition: 'Eşzamanlı Yaşamı Tehdit Eden Batın/Toraks Kanaması + Acil Cerrahi Gerektiren EDH',
      decision: 'proceed',
      decisionLabel: 'EŞZAMANLI ÇİFT EKİP ACİL CERRAHİ (Önce Hayati Kanama & Eşzamanlı Kraniyotomi / Burr Hole!)',
      detail: 'Hemodinamik şok beyin perfüzyonunu yok eder; iki ekip (Genel Cerrahi + Beyin Cerrahisi) MTP ve SKB ≥ 110 hedefiyle eşzamanlı çalışır.',
    },
    {
      condition: 'Başarıyla Opere Edilmiş / Tam Rezorbe Eski EDH (> 1–3 Ay · Nörolojik Stabil)',
      decision: 'proceed',
      decisionLabel: 'STANDART KİB KORUMASIYLA DEVAM (İlk 3–4 Hafta N₂O ✕!)',
      detail: 'Pnömosefali tamamen geçtikten sonra standart anestezi güvenle uygulanır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Travma mekanizması ve saati (CRASH-3 ilk 3 saat penceresi!), lusid interval öyküsü, seri GKS, pupil boyutu/ışık reaksiyonu (anizokori!), fokal motor defisit, servikal hassasiyet ve kafa tabanı kırığı bulguları (rakun gözü, Battle işareti, otore/rinore) hızla değerlendirilir.',
        'Eşzamanlı toraks, batın (FAST USG!), pelvis ve ekstremite travmaları ile kullanılan tüm antikoagülan/antiplatelet ilaçlar (son doz!) sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Beyin BT (bikonveks hematom hacmi, kalınlık, orta hat şifti, temporal/posterior fossa lokalizasyonu, kırık hattı) ve servikal BT raporu görülür.',
        'Acil kan grubu / cross-match (en az 2–4 Ü ES hazır!), tam kan, INR/aPTT/fibrinojen, elektrolitler, glukoz, kan gazı/laktat ve çoklu travmada FAST/toraks grafisi.',
      ],
      optimizationAndConsults: [
        'Akut cerrahi EDH’de ameliyathaneye geçişi GECİKTİRME (“time is brain” — arter hattı gerekirse indüksiyonla eşzamanlı/hemen sonra hızlıca kurulur, cerrahiyi bekletme!). Antikoagülan varsa acil 4F-PCC/antidot eşzamanlı verilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Nöroaksiyel MUTLAK ✕! Hemodinamik açıdan stabil Propofol TIVA (veya ≤ 0,8 MAC Sevofluran + O₂/Hava; N₂O ✕!) + Remifentanil/Fentanil + Rokuronyum uygulanır.',
      ],
      monitoringAndAccess: [
        '2 adet geniş çaplı periferik IV hat (14–16G — dekompresyon şoku ve çoklu travma kanaması için!), İnvaziv Arter Hattı (cerrahiyi geciktirmeden!), 5-derivasyon EKG, kapnografi, çekirdek sıcaklık probu, Foley sonda ve seri AKG (PaCO₂, Hb, Na⁺, glukoz, laktat!).',
      ],
      airwayManagement: [
        'Servikal omurga temizlenene kadar MILS (manuel in-line stabilizasyon) + video laringoskopi ile modifiye RSI (Etomidat/Propofol + Fentanil + Rokuronyum 1,2 mg/kg!). NAZAL ETT ve NAZOGASTRİK SONDA MUTLAK ✕! ETT bağı juguler venleri sıkıştırmayacak şekilde sabitlenir.',
      ],
      inductionAndMaintenance: [
        'İndüksiyonda hipotansiyonu önlemek için hazır Noradrenalin/Fenilefrin! Kemik flep ve dura açılmadan hemen önce cerrahla iletişim kurulur → dekompresyon anındaki ani Cushing sönmesi hipotansiyonuna karşı sıvı/kan ve vazopresör saniyeler içinde titre edilir!',
      ],
      ventilationFluidPosition: [
        'Baş 15–30° yukarı, boyun tam nötr; SpO₂ ≥ %95, PaCO₂ 35–40 mmHg (yalnızca aktif herniasyonda cerrahi boşaltmaya kadar geçici 28–32!), PEEP ≤ 5–8 cmH₂O, N₂O ✕; yalnızca izotonik %0,9 NaCl (%5 Dekstroz & büyük hacimli RL ✕!), normotermi (36–37 °C) ve glukoz 110–180 mg/dL!',
      ],
      emergenceAndExtubation: [
        'Pre-op GKS yüksek (≥ 13–14), beyin şişmesi/parankimal hasar yok ve hemodinami/sıcaklık stabilse öksürüksüz, hipertansif piksiz erken ekstübasyonla nörolojik muayene yapılabilir; düşük pre-op GKS (< 9), anizokori, çoklu travma veya ciddi ödemde entübe Nöro-YBÜ’ye transfer edilir!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Nöro-YBÜ’de saatlik GKS/pupil/motor muayene, SKB ≥ 100–110 (ancak ani HT piki > 160 ✕ — kraniyotomi loju yeniden kanaması!), ateş < 37,5 °C, glukoz 110–180, serum Na⁺ ve 6.–24. saat kontrol Beyin BT.',
      ],
      analgesiaStrategy: [
        'Parasetamol + dikkatli titre kısa etkili opioid (NSAİİ’ler yeniden kanama riski nedeniyle ✕; ağır sedasyon nörolojik takibi bozar!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Ağır travmada ilk 7 gün erken nöbet profilaksisi (Levetirasetam) ve ilk günden mekanik IPC (farmakolojik LMWH yalnızca Nöroşirürji onayıyla stabil BT sonrası 24–72 saatte!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'edh-vs-sdh-anesthesia-comparison',
      title: 'Klinik Karşılaştırma: İntrakraniyal Epidural Hematom (EDH) vs Akut Subdural Hematom (SDH)',
      badge: 'EDH vs SDH',
      tone: 'indigo',
      items: [
        'Epidural Hematom (EDH): Çoğunlukla genç erişkin, temporal kemik kırığı + Arteria Meningea Media (%85 arteriyel!), BT’de bikonveks (lens) görünüm (sütürleri geçmez!), %20–50 lusid interval → hızlı unkal herniasyon; altta yatan beyin genelde sağlam olduğundan hızlı boşaltmayla prognoz çok iyidir!',
        'Akut Subdural Hematom (SDH): Sıklıkla yaşlı/alkolik/antikoagülanlı hasta, köprü ven yırtığı (venöz!), BT’de hilal (kresentik) görünüm (sütürleri geçer!), eşlik eden yaygın beyin parankim kontüzyonu/ödemi nedeniyle prognoz daha ağırdır; her ikisinde de CRASH-1 gereği steroid ✕ ve SKB ≥ 100–110 / CPP 60–70 esastır!',
        'Önemli İsimlendirme Notu: Nöroaksiyel blok / antikoagülan komplikasyonu olan “Spinal Epidural Hematom (SEH)” farklı bir tablodur (akut parapleji/kauda ekuina → < 8–12 saatte acil laminektomi; ASRA 2025 matrisine bakınız).',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Dekompresyon Hipotansiyonu (Cushing Sönmesi) veya Akut Unkal Herniasyon Krizi',
    subtitle: 'Kemik Flep Açılışı Anında Şok veya İndüksiyonda Ani Midriyazis Kurtarma',
    triggers: [
      'Hematom boşaltıldığı saniyede Cushing sempatik tonusunun aniden çökmesi + gizli hipovolemi/Mannitol diürezi',
      'İndüksiyon hipoksisi/hiperkapnisi veya büyüyen arteriyel MMA kanamasıyla akut unkal herniasyon',
    ],
    recognition: [
      'DEKOMPRESYON HİPOTANSİYONU: Kemik flep/dura açılışından saniyeler sonra SKB’nin 170–190’dan hızla < 70–80 mmHg’ye düşmesi ve taşikardi!',
      'AKUT UNKAL HERNİASYON: Yeni tek taraflı dilate fikse pupil (anizokori), ani şiddetli bradikardi + hipertansiyon (Cushing triadı) veya bilateral midriyazis!',
    ],
    immediateSteps: [
      '1. DEKOMPRESYON HİPOTANSİYONU İSE: Anestezik derinliği hemen hafiflet, geniş IV hatlardan hızla ısıtılmış %0,9 NaCl + eritrosit/kan ürünleri (MTP!) bas ve hazır Noradrenalin/Fenilefrin infüzyonuyla SKB’yi DERHAL ≥ 100–110 mmHg’ye geri çıkar; erişkinde dirençli şokta eşzamanlı gizli batın/toraks/pelvis kanaması (FAST!) dışla!',
      '2. AKUT UNKAL HERNİASYON (ANİZOKORİ) İSE: Cerrahiyi acil hızlandır (acil burr hole/dekompresyon!), başı 30° yukarı ve boynu tam nötr tut, FiO₂ 1,0 ver, geçici hiperventilasyon (PaCO₂ 28–32 mmHg) başlat ve derhal IV %3 Hipertonik Salin (3–5 mL/kg) VEYA normovolemikse IV %20 Mannitol (0,5–1 g/kg) ver!',
      '3. KOAGÜLOPATİ / ANTİKOAGÜLAN İSE: Eşzamanlı 4F-PCC + IV Vit K / İdarusizumab / Andeksanet ve travma ilk 3 saatteyse IV TXA 1 g uygula!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon (MTP) & Travma Resüsitasyon Protokolünü Aç',
  },
  quickChecklist: [
    'Servikal omurga temizlenene kadar MILS + video laringoskopi + Rokuronyum 1,2 mg/kg RSI planlandı; kafa tabanı şüphesinde NAZAL ETT ve NG kesinlikle yasaklandı',
    'BTF 4. Baskı hedefleri (SKB ≥ 100–110, CPP 60–70, SpO₂ ≥ %95, PaCO₂ 35–40) ve dekompresyon anındaki ani şoka karşı geniş 2 IV hat, kan ürünleri ve hazır Noradrenalin kuruldu',
    'CRASH-1 uyarınca steroidler (Deksametazon) kesinlikle dışlandı; ilk 3 saatteyse CRASH-3 TXA (1 g) ve antikoagülan varsa acil 4F-PCC/antidot uygulandı',
    'Yalnızca izotonik %0,9 NaCl (%5 Dekstroz & büyük hacimli RL ✕!), N₂O ✕ ve hipovolemik herniasyonda Mannitol yerine %3 Hipertonik Salin seçildi',
    'Konservatif EDH + eşzamanlı ortopedi/batın cerrahisinde nöroaksiyel dışlandı; erişkinde hipotansiyon varsa gizli toraks/batın/pelvis kanaması (FAST!) tarandı',
  ],
  contextualLinks: [
    {
      label: 'İntraparankimal Hemoraji — İPH / İKH (Spontan Kanama · SKB 130–140 & Reversal Farkı)',
      href: '#arac=comorbidities&sub=intraparenchymal-hemorrhage',
      badge: 'Nöroloji',
    },
    {
      label: 'Subdural Hematom — Akut & Kronik SDH (DEX-CSDH, N₂O Pnömosefali & Geriatrik Yönetimi)',
      href: '#arac=comorbidities&sub=subdural-hematoma',
      badge: 'Nöroloji',
    },
    {
      label: 'Travmatik Beyin Hasarı — TBH / TBI (SIBICC KİBAS, DCO, TRAIN 2024 & PSH)',
      href: '#arac=comorbidities&sub=traumatic-brain-injury',
      badge: 'Nöroloji',
    },
    {
      label: 'İntrakraniyal Tümörler (KİBAS, Herniasyon & Nöroaksiyel Yasağı)',
      href: '#arac=comorbidities&sub=intracranial-tumors',
      badge: 'Nöroloji',
    },
    {
      label: 'Beyin Ölümü ve Organ Donörü Yönetimi (Ağır Herniasyon Sonrası Donör Süreci)',
      href: '#arac=comorbidities&sub=brain-death-organ-donation',
      badge: 'Nöroloji',
    },
    {
      label: 'İnme / Stroke (Serebral Perfüzyon & Hemipleji NMB Kuralı)',
      href: '#arac=comorbidities&sub=stroke',
      badge: 'Nöroloji',
    },
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Çoklu Travma & Dekompresyon Şoku)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil Kriz',
    },
    {
      label: 'Traneksamik Asit — TXA Protokolü (CRASH-3 İlk 3 Saat Kafa Travması)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
    {
      label: 'Sodyum & Hipertonik Salin Protokolü (%3 NaCl Osmoterapi vs Mannitol)',
      href: '#tedavi=sodium',
      badge: 'İlaç',
    },
    {
      label: 'Norepinefrin Protokolü (BTF SKB ≥ 110 & Dekompresyon Hipotansiyonu)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Rokuronyum Protokolü (MILS + Süksinilkolinsiz Travma RSI)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Warfarin Protokolü (Acil 4F-PCC + IV Vitamin K Reversal)',
      href: '#tedavi=warfarin',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Carney N, Totten AM, O’Reilly C, et al. Guidelines for the Management of Severe Traumatic Brain Injury, Fourth Edition (Brain Trauma Foundation — BTF). Neurosurgery. 2017;80(1):6-15.',
      type: 'guideline',
      note: 'SKB ≥ 100–110 mmHg, CPP 60–70 mmHg, normokapni/geçici herniasyon hiperventilasyonu, steroid yasağı ve erken nöbet profilaksisi.',
    },
    {
      citation:
        'CRASH-3 Trial Collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3). Lancet. 2019;394(10210):1713-1723 & Roberts I, et al. (CRASH-1). Lancet. 2004.',
      type: 'trial',
      note: 'İlk 3 saatte hafif-orta travmatik beyin hasarında TXA yararı (CRASH-3) ve travmatik beyin hasarında yüksek doz kortikosteroidlerin mortaliteyi artırdığı kesin kanıtı (CRASH-1).',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Traumatic Brain Injury & Epidural Hematoma.',
      type: 'textbook',
      note: 'Lusid interval, unkal herniasyon, dekompresyon anında Cushing sönmesi hipotansiyonu, MILS/nazal yol yasağı ve konservatif EDH’de non-nöroşirürjik cerrahi ilkeleri.',
    },
  ],
};
