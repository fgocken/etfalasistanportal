import { ComorbidityDefinition } from '../../types/comorbidities';

export const heartFailureHfref: ComorbidityDefinition = {
  id: 'heart-failure-hfref',
  name: 'Düşük Ejeksiyon Fraksiyonlu Kalp Yetmezliği (HFrEF · LVEF ≤ %40)',
  englishName:
    'Heart Failure with Reduced Ejection Fraction (HFrEF · LVEF ≤ 40% · Systolic Heart Failure) — GDMT Perioperative Management, Low Afterload, Inotrope Strategy & MACE Prevention',
  shortCode: 'Kalp Yetmezliği (HFrEF)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['solunum', 'renal_elektrolit'],
  isOrphan: false,
  aliases: [
    'Kalp Yetmezliği',
    'Kalp Yetersizliği',
    'HFrEF',
    'Düşük EF Kalp Yetmezliği',
    'Sistolik Kalp Yetmezliği',
    'Konjestif Kalp Yetmezliği',
    'KKY',
    'CHF',
    'Heart Failure',
    'Systolic Heart Failure',
    'Reduced Ejection Fraction',
    'LVEF',
    'GDMT',
    'ARNI',
    'Sakubitril Valsartan',
    'Entresto',
    'SGLT2',
    'CRT-D',
  ],
  tags: [
    { label: 'LVEF ≤ %40 · KAH’tan Yüksek Perioperatif Mortalite! · Dekompanse KY’de Elektif ERTELE', tone: 'rose' },
    { label: 'GDMT: SGLT2i 3–4 Gün Önce Kes! · Beta-Bloker DEVAM · ARNI/ACEi Vazopleji Riski', tone: 'amber' },
    { label: 'Afterload Düşük/Normal · Kontraktiliteyi Koru · Sinüs Ritmi · İnvasiv Arter & İnotrop Hazır', tone: 'indigo' },
    { label: 'ESC 2021/2023 HF & 2022 NCS · AHA/ACC 2024 Perioperatif · STOP-or-NOT 2024', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESC 2021/2023 HF & ESC 2022 NCS Kılavuzları · 2024 AHA/ACC Perioperatif KV Kılavuzu · STOP-or-NOT (2024) · Stoelting’s 8e',
  summary:
    'Düşük Ejeksiyon Fraksiyonlu Kalp Yetmezliği (HFrEF; LVEF ≤ %40), non-kardiyak cerrahide perioperatif mortalite ve majör kardiyovasküler olay (MACE) açısından koroner arter hastalığından dahi daha güçlü bir bağımsız risk faktörüdür (dekompanse KY’de 30 günlük mortalite %10–15’in üzerindedir!). Temel patofizyoloji bozulmuş sistolik kontraktilite, artmış sol ventrikül diyastol sonu hacmi/basıncı (LVEDP), nörohormonal aşırı aktivasyon (RAAS + sempatik tonus) ve afterload artışına aşırı duyarlılıktır. Perioperatif yönetimin beş temel sütunu vardır: (1) Akut dekompanse veya yeni tanı KY’de elektif cerrahi KESİNLİKLE ertelenir; (2) Dörtlü kılavuz temelli medikal tedavinin (GDMT) ameliyat sabahı doğru yönetimi — Beta-bloker devam edilir, SGLT2 inhibitörü öglisemik DKA riski nedeniyle 3–4 gün önce kesilir, ARNI (Sakubitril/Valsartan) ve ACEi/ARB majör kanama/hipotansiyon riskli cerrahilerde vazoplejiyi önlemek için bireyselleştirilir (genellikle ARNI 24 saat önce kesilir); (3) Kardiyostabil indüksiyon (yavaş titre Etomidat/Propofol + opioid) ve düşük-normal afterload ile kontraktilitenin korunması (ani hipertansiyon/Fenilefrin fazlası atım hacmini anında düşürür!); (4) Hedefe yönelik övolemik sıvı dengesi, erken arter hattı ve hazır inotrop/vazopresör (Noradrenalin + Dobutamin/Milrinon); (5) CRT-D/ICD cihaz koordinasyonu ve postoperatif 24–48 saat hs-cTn + sıvı/konjesyon sürveyansıdır.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — DEKOMPANSE KY’DE ERTELEME, SGLT2i 3–4 GÜN ÖNCE KESME VE AFTERLOAD / İNOTROP DENGESİ',
    message:
      '1) DEKOMPANSE VEYA YENİ TANI KALP YETMEZLİĞİNDE (İSTİRAHAT DİSPNESİ, ORTOPNE, S3, YAYGIN RALLER, HIZLA YÜKSELEN NT-proBNP) ELEKTİF CERRAHİ KESİNLİKLE ERTELENİR! 2) SGLT2 İNHİBİTÖRLERİ (EMPAGLİFLOZİN, DAPAGLİFLOZİN) ELEKTİF CERRAHİDEN 3 GÜN ÖNCE (ERTUGLİFLOZİN 4 GÜN) KESİLMELİDİR — ÖGLİSEMİK DKA RİSKİ! 3) BETA-BLOKER AMELİYAT SABAHI ASLA KESİLMEZ (REBOUND TAŞİKARDİ / DEKOMPANSASYON!), ANCAK AMELİYAT GÜNÜ YENİ DE BAŞLANMAZ! 4) ARNI (SAKUBİTRİL/VALSARTAN) DERİN REFRAKTER VAZOPLEJİ YAPABİLİR — MAJÖR CERRAHİDE 24 SAAT ÖNCE KESME + VAZOPRESİN/NORADRENALİN HAZIRLIĞI! 5) İLERİ HFrEF’TE (LVEF < %30) KATEKOLAMİN REZERVİ TÜKENMİŞ OLDUĞUNDAN KETAMİN BİLE DOĞRUDAN MİYOKARD DEPRESANI OLABİLİR VE YÜKSEK DOZ FENİLEFRİN (SAF AFTERLOAD ARTIŞI) ATIM HACMİNİ ÇÖKERTEBİLİR!',
  },
  cockpitHighlights: [
    {
      label: 'Hemodinamik Reçete',
      value: 'Afterload ↓ · Sinüs · Övolemik',
      detail: 'Ani SVR artışı (ağrı, soğuk, fazla Fenilefrin) atım hacmini düşürür! Kontraktiliteyi koru, inotrop hazır tut.',
      tone: 'rose',
    },
    {
      label: 'GDMT Ameliyat Sabahı',
      value: 'BB Devam · SGLT2i 3 Gün Kes',
      detail: 'ARNI 24 s önce değerlendir (vazopleji!) · MRA K⁺ kontrol · Loop diüretik volüme göre bireyselleştir.',
      tone: 'amber',
    },
    {
      label: 'Erteleme & Risk',
      value: 'Dekompanse KY → ERTELE!',
      detail: 'Son 4–6 hf KY yatışı veya NYHA IV → 30 gün mortalite > %10! Pre-op NT-proBNP/EKO + post-op hs-cTn.',
      tone: 'indigo',
    },
    {
      label: 'Cihaz & Destek',
      value: 'CRT-D Koru · Norad + Dobut',
      detail: 'BiV pacing kaybı = %20–30 debi kaybı! Orta/majör cerrahide arter hattı + post-op 48–72 s sıvı mobilizasyonu!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Frank-Starling Eğrisinin Düzleşmesi ve Afterload Duyarlılığı: Normal kalp artan sistemik vasküler direnci (afterload) kontraktiliteyi artırarak kolayca telafi eder. HFrEF’te ise Frank-Starling eğrisi aşağı ve sağa kaymış, plato yapmıştır: küçük bir afterload yükselmesi (laringoskopi, yetersiz analjezi, hipotermi, pnömoperitonyum, saf alfa-agonist bolusu) sol ventrikül boşalmasını belirgin azaltır, fonksiyonel mitral yetersizliğini (MY) artırır ve atım hacmini hızla düşürür.',
    'Nörohormonal Aktivasyon ve Sempatik Bağımlılık: Kronik düşük kalp debisini sürdürmek için sempatik sinir sistemi ve RAAS sürekli yüksek aktivitededir; uzun vadede miyokard beta-1 reseptörleri down-regüle olur ve endojen katekolamin depoları tükenir. Bu nedenle genel anestezi indüksiyonuyla sempatik tonus aniden kesildiğinde derin hipotansiyon gelişir; ileri HFrEF’te (LVEF < %25–30) indirekt sempatomimetikler (Efedrin) ve hatta yüksek doz Ketamin yetersiz kalabilir veya miyokardı deprese edebilir.',
    'İntravasküler Konjesyon, Kardiyorenal Sendrom ve Postoperatif 3. Gün Tuzağı: Kronik venöz konjesyon yüksek santral venöz basınç (CVP) üzerinden böbrek perfüzyon basıncını (MAP − CVP) düşürür (Kardiyorenal Sendrom Tip 2). Ameliyat sırasında aşırı kristaloid verilmesi başlangıçta sessiz kalsa da postoperatif 24–72. saatte üçüncü boşluktaki sıvı intravasküler alana geri çekildiğinde ("mobilizasyon fazı") akut pulmoner ödem ve miyokard hasarı (MINS) patlak verir.',
    'Sekonder Fonksiyonel Mitral Yetersizliği ve Grup 2 Pulmoner Hipertansiyon: Dilate sol ventrikülde papiller kas yer değiştirmesiyle gelişen fonksiyonel MY, yüksek afterload ve hipervolemiyle şiddetlenir; artan sol atriyum basıncı zamanla post-kapiller (Grup 2) pulmoner hipertansiyona ve biventriküler yetmezliğe ilerler.',
    'Aritmi, LBBB ve CRT-D Bağımlılığı: HFrEF’te fibrotik/gerilmiş miyokard yüksek malign VT/VF ve atriyal fibrilasyon riski taşır. Sol dal bloğu (LBBB) ve kardiyak resenkronizasyon tedavisi (CRT-D) bulunan hastalarda biventriküler pacing’in intraoperatif kesilmesi kardiyak debiyi anında %20–30 azaltabilir.',
  ],
  severityClassification: {
    title: 'NYHA Fonksiyonel Sınıfı, ACC/AHA Evresi ve LVEF’e Göre Perioperatif Risk Katmanlaması',
    rows: [
      {
        stage: 'Evre C · Kompanse HFrEF (NYHA I–II, LVEF %31–40)',
        criteria: 'GDMT altında stabil, istirahat/hafif eforda dispne yok, son 6 ayda KY yatışı yok, övolemik, NT-proBNP bazalde.',
        anestheticImplication:
          'Elektif cerrahiye uygun. Beta-bloker devam, SGLT2i 3 gün önce kes; kardiyostabil anestezi, övolemik sıvı dengesi, orta-yüksek riskli cerrahide post-op hs-cTn ve 24–48 saat yakın sıvı takibi.',
      },
      {
        stage: 'Evre C · İleri Stabil HFrEF (NYHA III veya LVEF ≤ %30)',
        criteria: 'Minimal eforda semptom, ciddi sistolik disfonksiyon (LVEF ≤ %30), sıklıkla fonksiyonel MY, KBH veya CRT-D/ICD eşlik eder.',
        anestheticImplication:
          'Yüksek perioperatif MACE/ölüm riski! Multidisipliner konsey (kardiyoloji + cerrahi + anestezi); zorunlu elektif cerrahide indüksiyon öncesi arter hattı, hazır inotrop/vazopresör, düşük eşikle intraoperatif TEE/PiCCO ve planlı post-op YBÜ.',
      },
      {
        stage: 'Evre C/D · Yakın Dönem Dekompansasyon (< 4–6 hafta) veya Yeni Tanı KY',
        criteria: 'Son 1 ayda KY nedeniyle hastane yatışı, yeni başlangıçlı semptomatik KY veya GDMT henüz titre edilmemiş.',
        anestheticImplication:
          'Elektif cerrahi ERTELENİR! Övolemi ve GDMT stabilizasyonu sağlanmadan yapılan non-kardiyak cerrahide 30 günlük mortalite belirgin artar.',
      },
      {
        stage: 'Evre D · Akut Dekompanse / Refrakter HFrEF (NYHA IV)',
        criteria: 'İstirahat dispnesi, ortopne, S3 galo, yaygın raller, hipotansiyon, laktat yüksekliği, inotrop veya MCS ihtiyacı.',
        anestheticImplication:
          'Elektif cerrahi MUTLAK KONTRENDİKE! Hayatı tehdit eden acil cerrahide kardiyak anestezi/YBÜ ekibi, arter hattı + TEE, Noradrenalin + inotrop (Dobutamin/Milrinon/Levosimendan) ve gerekirse pre-op IABP/Impella/VA-ECMO eşiği.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Dekompanse veya Yeni Tanı KY’de Elektif Cerrahiyi Kesinlikle Ertele',
      content:
        'Akut veya kötüleşen kalp yetmezliği (istirahat dispnesi, ortopne, juguler venöz dolgunluk, S3, raller, hızla yükselen BNP/NT-proBNP) elektif cerrahi için mutlak erteleme nedenidir. 2024 AHA/ACC ve 2022 ESC kılavuzları dekompanse KY’nin önce diüretik/GDMT ile övolemik ve stabil hale getirilmesini (Class I) şart koşar.',
    },
    {
      number: 2,
      title: 'GDMT Ameliyat Sabahı Kurallarını Milimetrik Uygula (SGLT2i ✕ · BB ✓ · ARNI Bireyselleştir)',
      content:
        'SGLT2 inhibitörlerini (Empagliflozin, Dapagliflozin) öglisemik ketoasidoz nedeniyle 3 gün önce (Ertugliflozin 4 gün) kes. Beta-blokerleri kesinlikle devam ettir. ARNI (Sakubitril/Valsartan) ve ACEi/ARB’yi majör/kanamalı cerrahide derin vazopleji riskine karşı ameliyat sabahı (ARNI 24 saat) kesmeyi değerlendir; minör ve normotansif stabil HFrEF’te devam edilebilir (ESC 2022 / STOP-or-NOT 2024).',
    },
    {
      number: 3,
      title: 'Afterload’ı Düşük-Normal Tut, Kontraktiliteyi Koru',
      content:
        'HFrEF kalbi ani SVR artışını tolere edemez: laringoskopi ve ağrı kaynaklı sempatik sıçramayı iyi opioid analjezisiyle baskıla, hipotermiyi önle ve hipotansiyonda yüksek doz saf alfa-agonist (Fenilefrin) yüklemek yerine inotropik desteği de bulunan düşük doz Noradrenalin veya gerektiğinde Dobutamin/Milrinon tercih et.',
    },
    {
      number: 4,
      title: 'Yavaş, Kardiyostabil İndüksiyon Yap — Sempatik Çöküşe Hazır Ol',
      content:
        'Dolaşım zamanı uzadığı (kol-beyin süresi 45–60 sn!) için indüksiyon ajanlarını hızlı bolus yapma — aşırı doz ve derin hipotansiyon kaçınılmaz olur. Etomidat (0,15–0,3 mg/kg) veya çok yavaş titre düşük doz Propofol + Fentanil/Sufentanil ve hazır vazopresör infüzyonuyla kademeli indüksiyon uygula.',
    },
    {
      number: 5,
      title: 'İleri HFrEF’te (LVEF ≤ %30) ve Orta-Majör Cerrahide İndüksiyon Öncesi Arter Hattı',
      content:
        'NIBP gecikmesi ciddi hipotansiyonu ve miyokard iskemisini kaçırır. LVEF ≤ %30–35 olan veya orta-yüksek riskli cerrahi geçiren hastalarda indüksiyon öncesi invaziv arter hattı (atım-atım MAP + seri AKG/laktat/K⁺ + nabız kontur analizi) altın standarttır; refrakter instabilitede TEE/FOZUS ile volüm ve kontraktilite doğrudan görülür.',
    },
    {
      number: 6,
      title: 'Övolemik Hedefe Yönelik Sıvı Dengesi — Post-op 48–72. Saat Mobilizasyonunu Unutma',
      content:
        'Fazla kristaloid intraoperatif değil sıklıkla postoperatif 2.–3. günde akut akciğer ödemine dönüşür. Dengeli kristaloidle kısıtlı/hedefe yönelik sıvı ver, anemi sınırını gözet (semptomatik KAH/KY’de Hb ≥ 8–9 g/dL hedefle; transfüzyon gerekirse yavaş ve TACO’ya karşı Furosemid eşliğinde ver!).',
    },
    {
      number: 7,
      title: 'Sinüs Ritmini ve Biventriküler Pacing’i (CRT-D) Koru',
      content:
        'Yeni gelişen hızlı AF, K⁺/Mg²⁺ düşüklüğü veya elektrokoter kaynaklı CRT-D pacing inhibisyonu kalp debisini hızla %20–30 düşürür. Elektrolitleri (K⁺ > 4,0 mEq/L, Mg²⁺ > 2,0 mg/dL) optimize et, bipolar koter kullan ve CIED protokolünü pre-op uygula.',
    },
    {
      number: 8,
      title: 'GDMT’yi Postoperatif En Erken Güvenli Anda Yeniden Başlat ve MINS Tara',
      content:
        'Kesilen ARNI/ACEi/SGLT2i hemodinami ve oral alım/renal fonksiyon stabilize olur olmaz (genellikle 24–48 saat içinde) geri başlanmalıdır; uzun süre GDMT’siz bırakılan HFrEF hastalarında 30 günlük mortalite artar. Orta-yüksek riskli cerrahide pre-op + post-op 24. ve 48. saat hs-cTn ölçümü (ESC 2022 Class I) sessiz miyokard hasarını (MINS) yakalar.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Afterload (SVR / MAP)',
      direction: 'down',
      target: 'Normal veya hafif düşük SVR · MAP 65–80 mmHg (bazalin ±%15–20’si; ani hipertansiyon ✕)',
      rationale:
        'Artmış afterload atım hacmini hızla düşürür ve fonksiyonel MY’yi artırır; ancak MAP < 65 mmHg de koroner ve renal perfüzyonu bozar — dar dengeli aralık korunmalıdır.',
    },
    {
      parameter: 'Preload (Önyük / Sıvı)',
      direction: 'stable',
      target: 'Övolemik (hafif dolu Frank-Starling platosu; aşırı yükleme ✕, ani hipovolemi ✕)',
      rationale:
        'Hipovolemi düşük debiye, aşırı kristaloid ise intraop/post-op 48–72. saatte akut pulmoner ödeme ve kardiyorenal kötüleşmeye yol açar.',
    },
    {
      parameter: 'Kontraktilite',
      direction: 'up',
      target: 'Bazali koru; düşük debi / CI < 2,2 L/dk/m² veya laktat artışında erken inotrop',
      rationale:
        'Miyokard depresan volatil/Propofol dozları BIS kılavuzluğunda minimumda tutulur; gerektiğinde Dobutamin (2–10 mcg/kg/dk) veya Milrinon/Levosimendan eklenir.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: 'Sinüs ritmi · 60–85/dk (taşikardi > 95/dk ve ağır bradikardi < 50/dk önlenir)',
      rationale:
        'Taşikardi miyokard O₂ tüketimini artırır ve diyastolik doluşu kısaltır; ağır bradikardi sabit/düşük atım hacmi nedeniyle kalp debisini düşürür.',
    },
    {
      parameter: 'Elektrolit & Hemoglobin',
      direction: 'stable',
      target: 'K⁺ 4,0–4,8 mEq/L · Mg²⁺ > 2,0 mg/dL · Hb ≥ 8–9 g/dL (iskemi/düşük debide)',
      rationale:
        'Hipokalemi/hipomagnezemi malign VT/VF ve AF tetikler; anemi zaten düşük olan oksijen sunumunu (DO₂ = CO × CaO₂) kritik eşik altına indirir.',
    },
    {
      parameter: 'Ventilasyon & Oksijenasyon',
      direction: 'stable',
      target: 'SpO₂ ≥ %94 · Normokapni · Ilımlı PEEP (5–8 cmH₂O, LV afterload’ını azaltır; aşırı PEEP RV’yi bozar)',
      rationale:
        'Ilımlı pozitif intratorasik basınç sol ventrikül transmural duvar gerilimini (afterload) hafifçe azaltarak HFrEF’e fayda sağlar; ancak eşlik eden RV yetmezliğinde aşırı PEEP debiyi düşürür.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'NSAİİ’ler (İbuprofen, Deksketoprofen, Ketorolak, Diklofenak, Naproksen)',
        detail:
          'Renal prostaglandin sentezini inhibe ederek sodyum/su retansiyonu, akut KY dekompansasyonu, diüretik direnci ve ACEi/ARNI + diüretikle birlikte ("triple whammy") akut böbrek hasarına yol açar.',
        alternative: 'Parasetamol, rejyonal bloklar/kateterler, titre düşük doz opioid.',
      },
      {
        agent: 'Non-Dihidropiridin Kalsiyum Kanal Blokerleri (Verapamil, Diltiazem)',
        detail:
          'Güçlü negatif inotrop etkileriyle HFrEF’te akut kardiyojenik şok ve ölümcül dekompansasyon tetikler (ESC/AHA Class III — Zararlı!).',
        alternative: 'Hızlı AF hız kontrolünde Amiodaron, Digoksin veya çok dikkatli düşük doz Esmolol (dekompanse değilse).',
      },
      {
        agent: 'Hızlı Yüksek Doz Propofol Bolusu ve Yüksek MAK Volatil Ajanlar (> 1 MAK)',
        detail:
          'Dolaşım süresi uzamış ve sempatik bağımlı HFrEF hastasında ani venodilatasyon + direkt miyokard depresyonu ile derin kardiyovasküler kollaps oluşturur.',
        alternative: 'Etomidat (0,15–0,3 mg/kg) veya düşük doz yavaş titre Propofol + opioid ağırlıklı dengeli anestezi (BIS 45–60).',
      },
      {
        agent: 'Yüksek Doz Saf Alfa-Agonist (Tekrarlayan Fenilefrin Bolusları) — Düşük Debili HFrEF’te',
        detail:
          'Refleks bradikardi ve sert afterload (SVR) artışıyla sol ventrikül boşalmasını daha da bozup atım hacmini ve kardiyak debiyi düşürür.',
        alternative: 'Düşük doz Noradrenalin (hafif beta-1 desteği + dengeli MAP) ve düşük debi eşlik ediyorsa Dobutamin / Milrinon.',
      },
      {
        agent: 'Tek Doz Yüksek Hacimli Hızlı Spinal Anestezi (Yüksek Sempatik Blok)',
        detail:
          'Kontrolsüz ani sempatoliz, derin hipotansiyon ve bunu düzeltmek için verilen fazla sıvı sonrası blok geçince akut pulmoner ödem yaratır.',
        alternative: 'Kademeli titre epidural, düşük doz spinal + düşük doz vazopresör infüzyonu veya periferik sinir bloğu.',
      },
    ],
    caution: [
      {
        agent: 'Ketamin',
        detail:
          'Hafif-orta HFrEF’te sempatik tonusu koruyabilir; ancak katekolamin depoları tükenmiş ileri HFrEF’te (LVEF < %25–30) direkt miyokard depresan etkisi baskın çıkabilir ve taşikardi/afterload artışıyla iskemiyi tetikleyebilir.',
        alternative: 'Etomidat + Fentanil/Sufentanil kombinasyonu ileri HFrEF’te daha öngörülebilirdir.',
      },
      {
        agent: 'Deksmedetomidin',
        detail:
          'Yükleme dozu bifazik hipertansiyon (afterload sıçraması!) ardından ağır bradikardi ve hipotansiyon yapabilir.',
        alternative: 'Kullanılacaksa yükleme dozu ATLANIR, düşük doz (0,2–0,4 mcg/kg/saat) infüzyon titre edilir.',
      },
      {
        agent: 'İndüksiyonda SGLT2 İnhibitörü Devam Etmiş Acil Hastalar',
        detail:
          'Normal kan şekerine (< 200–250 mg/dL) rağmen ağır yüksek anyon açıklı metabolik asidoz (öglisemik DKA!) gelişebilir.',
        alternative: 'Acil vakada intraop/post-op AKG, kan ketonu (beta-hidroksibütirat) ve anyon açığı izlenir; ketonemi varsa insülin + dekstroz başlanır.',
      },
      {
        agent: 'Dobutamin (Özellikle Kronik Beta-Bloker Kullananlarda ve İskemide)',
        detail:
          'Taşikardi, ventriküler aritmi ve hafif vazodilatasyon yapabilir; kronik Karvedilol/Bisoprolol altında beta-1 yanıtı zayıflayabilir.',
        alternative: 'Beta-bloker altında düşük debide PDE-3 inhibitörü (Milrinon) veya kalsiyum duyarlaştırıcı (Levosimendan) + Noradrenalin daha etkilidir.',
      },
    ],
    preferred: [
      {
        agent: 'Etomidat + Fentanil / Sufentanil (veya Remifentanil) İndüksiyonu',
        detail:
          'Kardiyovasküler stabilitesi en yüksek indüksiyon rejimidir; minimal vazodilatasyon ve minimal miyokard depresyonu sağlar (dolaşım zamanı uzun olduğu için yavaş titre edilir).',
      },
      {
        agent: 'Periferik Sinir Blokları ve Kademeli Titre Epidural Analjezi',
        detail:
          'Ağrı kaynaklı katekolamin/afterload sıçramasını ve yüksek doz genel anestezik ihtiyacını önler (antikoagülan/DAPT varsa ASRA 2025 süreleri mutlaka kontrol edilir).',
      },
      {
        agent: 'Noradrenalin (1. Seçenek Vazopresör) + Dobutamin / Milrinon (İnotrop)',
        detail:
          'Noradrenalin koroner perfüzyon basıncını aşırı taşikardi yapmadan korur; düşük debi / soğuk periferde Dobutamin veya beta-bloker altında Milrinon/Levosimendan eklenir.',
      },
      {
        agent: 'Düşük Doz Sevofluran (≤ 0,7–0,8 MAK) + Opioid Dengeli İdame',
        detail:
          'Hafif arteriyel vazodilatasyonla afterload’ı dengeler, iskemik önkoşullama sağlar ve hızlı uyanma sunar (BIS ile derin anestezi önlenir).',
      },
      {
        agent: 'Nitrogliserin (GTN) ve Furosemid (İntraop Konjesyon / Ani Hipertansiyonda)',
        detail:
          'Hızlı preload ve afterload düşüşüyle pulmoner konjesyonu ve fonksiyonel MY’yi hızla hafifletir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'SGLT2 İnhibitörleri (Empagliflozin, Dapagliflozin, Ertugliflozin)',
        action: 'hold',
        actionLabel: 'ELEKTİFTE 3–4 GÜN ÖNCE KES!',
        timing: 'Empagliflozin / Dapagliflozin: cerrahiden 3 gün önce kes · Ertugliflozin: 4 gün önce kes; oral alım ve keton/asidoz yokluğu netleşince yeniden başla',
        rationale:
          '2024 AHA/ACC ve FDA/EMA güvenlik kuralı: Açlık ve cerrahi stresle normal glukoza rağmen ölümcül öglisemik ketoasidoz (eDKA) tetikleyebilir.',
      },
      {
        drugClass: 'Beta-Blokerler (Bisoprolol, Karvedilol, Metoprolol Süksinat, Nebivolol)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Ameliyat sabahı az suyla alınır; post-op oral alınamazsa IV eşdeğer/yakın hız takibi (yeni başlama ✕!)',
        rationale:
          'Ani kesilme rebound taşikardi, miyokard iskemisi, aritmi ve akut KY dekompansasyonuna yol açar (ESC 2022 / AHA 2024 Class I).',
      },
      {
        drugClass: 'ARNI (Sakubitril/Valsartan) ve ACEi / ARB (Ramipril, Perindopril, Kandesartan, Valsartan)',
        action: 'individualize',
        actionLabel: 'MAJÖR CERRAHİDE 24 SAAT KESMEYİ DEĞERLENDİR · MİNÖRDE DEVAM',
        timing: 'ARNI: majör/kanamalı cerrahide 24 saat önce kes (derin vazopleji!) · ACEi/ARB: stabil HFrEF’te ESC devamı düşünebilir, ancak yüksek hipotansiyon riskinde sabah dozu atlanır (STOP-or-NOT 2024) ve 24–48 saat içinde geri başlanır',
        rationale:
          'Neprilisin + RAAS blokajı genel anestezi altında katekolamin dirençli derin vazopleji yapabilir (tedavisinde Vazopresin + Noradrenalin etkilidir). Ancak uzun süre kesik bırakılması KY mortalitesini artırdığından post-op hızla yeniden başlanmalıdır.',
      },
      {
        drugClass: 'MRA (Spironolakton, Eplerenon)',
        action: 'continue',
        actionLabel: 'K⁺ ≤ 5,0 VE eGFR STABİLSE DEVAM',
        timing: 'Ameliyat sabahı K⁺ ve kreatinin normalse devam; hiperkalemi (> 5,0 mEq/L) veya akut böbrek hasarı riskinde geçici ara',
        rationale:
          'Potasyum tutucu etki nedeniyle perioperatif oligüri/transfüzyon zemininde hiperkalemi yakından izlenmelidir.',
      },
      {
        drugClass: 'Loop Diüretikler (Furosemid, Torsemid)',
        action: 'individualize',
        actionLabel: 'VOLÜM DURUMUNA GÖRE BİREYSELLEŞTİR',
        timing: 'Övolemik/kuru hastada ameliyat sabahı atlanır (indüksiyon hipotansiyonu & hipokalemi!); belirgin konjesyonda sabah verilir veya intraop IV titre edilir',
        rationale:
          'Gereksiz sabah diüretiği hipovolemi ve hipokalemiye bağlı aritmiyi artırır; konjesyonlu hastada ise atlanması pulmoner ödemi tetikler.',
      },
      {
        drugClass: 'Digoksin ve İvabradin',
        action: 'continue',
        actionLabel: 'DEVAM (Digoksin’de K⁺/Mg²⁺ & Toksisite Kontrolü!)',
        timing: 'Ameliyat sabahı devam; Digoksin kullananlarda pre-op K⁺ ≥ 4,0 mEq/L ve eGFR mutlaka kontrol edilir',
        rationale:
          'Hipokalemi, hipomagnezemi ve hiperkalsemi normal serum düzeyinde bile Digoksin toksisitesi ve ölümcül aritmi tetikler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Dekompanse veya Kötüleşen Kalp Yetmezliği (NYHA IV, Ortopne, S3, Raller, Ciddi Ödem)',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE (Class I)',
      detail:
        '30 günlük perioperatif mortalite %10–15’in üzerindedir. Önce kardiyoloji ile dekonjesyon, övolemi ve medikal stabilizasyon sağlanmalıdır.',
    },
    {
      condition: 'Yeni Tanı Semptomatik HFrEF veya Son 4–6 Haftada KY Nedeniyle Hastane Yatışı',
      decision: 'defer',
      decisionLabel: 'ELEKTİF ERTELE — GDMT & Optimizasyon',
      detail:
        'Etiyoloji (iskemi, kapak, aritmi) netleştirilmeden ve GDMT altında klinik stabilite sağlanmadan elektif non-kardiyak cerrahi yapılmaz.',
    },
    {
      condition: 'Eşlik Eden Kontrolsüz Hızlı AF (> 110/dk), Sık NSVT/VT veya Aktif Anjina / AKS',
      decision: 'defer',
      decisionLabel: 'ERTELE — Ritim & İskemi Stabilizasyonu',
      detail:
        'Kontrolsüz aritmi veya aktif miyokard iskemisi indüksiyonda hızla kardiyojenik şok ve VF’ye ilerler.',
    },
    {
      condition: 'Düzeltilmemiş Ağır Elektrolit Bozukluğu (K⁺ < 3,5 veya > 5,5 mEq/L) / Şiddetli Anemi (Hb < 8 g/dL)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Pre-op Düzeltme',
      detail:
        'HFrEF’te hipokalemi malign aritmiyi, anemi ise düşük oksijen sunumuyla miyokard iskemisini doğrudan tetikler.',
    },
    {
      condition: 'Stabil Kompanse HFrEF (NYHA I–II, Övolemik, GDMT Stabil, Son 6 Ayda Yatış Yok)',
      decision: 'proceed',
      decisionLabel: 'DEVAM — HFrEF Koruma Protokolüyle',
      detail:
        'SGLT2i 3 gün önceden kesilmiş, Beta-bloker devam ettirilmiş ve cerrahi riske uygun monitörizasyon/YBÜ planı yapılmışsa elektif cerrahi güvenle yürütülebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyolojiyi (iskemik KAH/stent, kapak, hipertansif, kemoterapi, viral/alkolik, genetik) ve NYHA fonksiyonel sınıfını (MET kapasitesi < 4 MET?) netleştir.',
        'Konjesyon ve perfüzyon muayenesi yap: Ortopne, PND, juguler venöz dolgunluk, hepatojuguler reflü, S3 galo, bazal raller, pretibial ödem, son 1 haftada kilo artışı (> 2 kg = gizli konjesyon!) ve soğuk ekstremite.',
        'Tüm GDMT ilaçlarını dozlarıyla sorgula (özellikle SGLT2i son alım tarihi, ARNI/ACEi, Beta-bloker, MRA, diüretik, antikoagülan/DAPT).',
        'CRT-D, ICD veya kalp pili varlığını, son 6 ay içindeki cihaz kontrol raporunu ve mıknatıs yanıtını doğrula.',
      ],
      diagnosticsAndLabs: [
        'Güncel 12 derivasyonlu EKG (ritim, AF, LBBB/QRS genişliği, eski Mİ/Q dalgaları, QT süresi, BiV pacing aktivitesi).',
        'Transtorasik EKO: Son 6–12 ay içinde stabilse yeterli; semptom değişikliği, yeni üfürüm veya bilinmeyen LVEF varsa güncel EKO şarttır (LVEF, LV çapı, fonksiyonel MY şiddeti, RV fonksiyonu/TAPSE, tahmini PAB, mural trombüs!).',
        'Preoperatif biyobelirteçler (ESC 2022): Orta-yüksek riskli cerrahide bazal NT-proBNP / BNP (risk stratifikasyonu) ve bazal hs-cTn (post-op MINS karşılaştırması için!).',
        'Tam kan sayımı (Hb, demir eksikliği — HFrEF’te çok sık!), kreatinin/eGFR, Na⁺ (hiponatremi < 135 = ileri nörohormonal aktivasyon & kötü prognoz!), K⁺, Mg²⁺, KCFT (konjestif hepatopati!) ve koagülasyon.',
      ],
      optimizationAndConsults: [
        'LVEF ≤ %30, NYHA III–IV, yeni/kötüleşen semptom veya yüksek riskli cerrahide kardiyoloji + cerrahi + anestezi ortak karar (risk/fayda, tıbbi optimizasyon, CRT/ICD programlama, post-op YBÜ yatağı).',
        'SGLT2 inhibitörü 3–4 gün önce kesilir; Beta-bloker devam ettirilir; ARNI/ACEi cerrahi kanama/vazopleji riskine göre planlanır; K⁺ ≥ 4,0 mEq/L ve Mg²⁺ > 2,0 mg/dL hedeflenir.',
        'Ciddi anemi (Hb < 8–9 g/dL) veya demir eksikliği varsa elektifte pre-op IV demir/optimizasyon düşünülür; kan bankası hazır tutulur.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Periferik cerrahilerde periferik sinir bloğu (+ minimal sedasyon) en düşük hemodinamik etkiyi sağlar.',
        'Nöraksiyel anestezi seçilecekse (antikoagülan/DAPT engel değilse!) tek doz yüksek spinal yerine kademeli titre epidural veya çok düşük doz spinal + profilaktik düşük doz Noradrenalin/Fenilefrin tercih edilir.',
        'Genel anestezide dengeli, opioid-ağırlıklı düşük MAK Sevofluran (≤ 0,7–0,8 MAK) veya dikkatle titre TIVA + BIS (45–60) ile aşırı anestezi derinliği ve miyokard depresyonu önlenir.',
      ],
      monitoringAndAccess: [
        '5 derivasyonlu EKG (ST segment analizi — II + V5), SpO₂, ETCO₂, ısı probu, idrar çıkışı (saatlik > 0,5 mL/kg) ve derinlik monitörizasyonu (BIS/PSI).',
        'LVEF ≤ %30–35 olanlarda veya orta-yüksek riskli cerrahide indüksiyon öncesi invaziv arter hattı (+ nabız kontur / PPV-SVV analizi — sinüs ritminde!).',
        'Majör sıvı şiftli cerrahide veya refrakter hipotansiyonda santral venöz erişim (vazoaktif infüzyonlar + ScvO₂) ve kurtarma/kılavuz amaçlı TEE veya transtorasik FOZUS.',
        'ICD/CRT-D varsa bipolar koter, yapışık defibrilatör/pacing pedleri ve cihaz programına uygun mıknatıs protokolü hazır bulundurulur.',
      ],
      airwayManagement: [
        'Laringoskopi sempatik yanıtı (ani SKB/afterload artışı + taşikardi!) HFrEF’te akut fonksiyonel MY ve pulmoner ödem tetikleyebilir → yeterli opioid (Fentanil 2–4 mcg/kg veya Remifentanil), IV Lidokain (1–1,5 mg/kg) ve gerekirse düşük doz Esmolol/GTN ile yumuşak entübasyon.',
        'Ağır ortopneli hastada preoksijenasyon baş 25–30° yukarıda (ramped) yapılır; supin pozisyonda hızlı desatürasyon ve venöz dönüş artışı gözetilir.',
      ],
      inductionAndMaintenance: [
        'Uzamış kol-beyin dolaşım süresi (45–60 sn!) nedeniyle tüm indüksiyon ilaçları yavaş ve kademeli titre edilir; erken ikinci bolus yapılmaz!',
        'Kardiyostabil indüksiyon: Etomidat (0,15–0,3 mg/kg) + Fentanil/Sufentanil + Roküronyum (veya çok yavaş titre Propofol 0,5–1 mg/kg + hazır Noradrenalin infüzyonu).',
        'Hipotansiyon gelişirse önce etiyoloji (derin anestezi, vazopleji [ARNI!], hipovolemi, düşük kontraktilite, aritmi) ayrıştırılır: vazoplejide Noradrenalin (± Vazopresin), düşük debide Dobutamin veya beta-bloker altında Milrinon/Levosimendan eklenir.',
      ],
      ventilationFluidPosition: [
        'Akciğer koruyucu ventilasyon (VT 6–8 mL/kg PBW), ılımlı PEEP (5–8 cmH₂O — sol ventrikül transmural afterload’ını azaltır; eşlik eden RV yetmezliğinde aşırı PEEP’ten kaçın!), normokapni ve normoksi.',
        'Laparoskopide pnömoperitonyum SVR’yi (afterload!) belirgin artırır → düşük insuflasyon basıncı (8–12 mmHg), kademeli CO₂ verilmesi, aşırı Trendelenburg/ters Trendelenburg değişimlerinden kaçınma.',
        'Hedefe yönelik dengeli kristaloid (net pozitif balans minimumda tutulur!), aktif ısıtma (> 36,5 °C — titreme O₂ tüketimini ve afterload’ı katlar!).',
      ],
      emergenceAndExtubation: [
        'Uyanma ve ekstübasyon sırasındaki hipertansiyon/taşikardi en sık akut pulmoner ödem anıdır: yeterli analjezi, normotermi, tam NMB döndürme (Sugammadeks + TOFR ≥ 0,95), gerekirse düşük doz Nitrogliserin veya Esmolol ile pürüzsüz ekstübasyon.',
        'Yüksek riskli / uzun / soğuk / inotrop gereksinimli vakada acele ekstübasyon yerine YBÜ’de ısıtılıp stabilize edilerek kontrollü ekstübasyon tercih edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'LVEF ≤ %30, NYHA III–IV, inotrop/vazopresör ihtiyacı veya majör cerrahi sonrası en az 24–48 saat YBÜ / koroner yoğun bakım veya monitörize ara YBÜ takibi.',
        'Postoperatif 24. ve 48. saat hs-cTn ölçümü (ESC 2022 Class I — sessiz MINS taraması!), günlük ağırlık ve katı girdi-çıktı takibi.',
        'Postoperatif 24–72. saat "üçüncü boşluk sıvı mobilizasyonu" dönemi akut pulmoner ödemin zirve yaptığı dönemdir — erken IV Furosemid ve oksijen/NIV eşiği düşük tutulur.',
      ],
      analgesiaStrategy: [
        'Multimodal, NSAİİ’SİZ analjezi: Rejyonal bloklar/kateterler + Parasetamol + dikkatle titre opioid (PCA). Kontrolsüz ağrı afterload’ı ve miyokard O₂ tüketimini fırlatır; NSAİİ’ler ise akut dekompansasyon ve ABY yapar.',
      ],
      delayedComplicationsAndResumeMeds: [
        'GDMT’ye erken dönüş: Beta-bloker kesintisiz sürer; ARNI/ACEi ve MRA hemodinami, böbrek fonksiyonu ve K⁺ stabilleşince (24–48 saat) yeniden başlanır; SGLT2i oral alım tam oturunca ve ketonemi/asidoz yokken eklenir.',
        'Akut nefes darlığı, yeni AF, oligüri veya troponin artışında gecikmeden 12 derivasyonlu EKG, akciğer USG (B-çizgileri!), AKG, elektrolit ve kardiyoloji değerlendirmesi yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hfref-inotrope-vasopressor-ladder',
      title: 'HFrEF İntraoperatif Vazoaktif ve İnotrop Karar Merdiveni',
      badge: 'Farmakoloji',
      tone: 'indigo',
      items: [
        '1. Basamak — İzole Vazopleji / Anestezi veya ARNI Hipotansiyonu (Perifer sıcak, nabız basıncı iyi): Düşük-orta doz Noradrenalin (0,02–0,15 mcg/kg/dk); ARNI/ACEi kaynaklı katekolamin dirençli vazoplejide erken Vazopresin (0,01–0,04 Ü/dk) eklenmesi dramatik yanıt verir.',
        '2. Basamak — Düşük Kalp Debisi + Hipotansiyon (Soğuk perifer, artan laktat, düşük ScvO₂ / CI < 2,2): Noradrenalin (MAP ≥ 65 mmHg koru) + Dobutamin (2–10 mcg/kg/dk) kombinasyonu.',
        '3. Basamak — Kronik Beta-Bloker Altında Dirençli Düşük Debi veya Eşlik Eden Pulmoner Hipertansiyon / RV Yükü: Beta-reseptör dışı çalışan Milrinon (0,25–0,5 mcg/kg/dk, hipotansifse yükleme ATLA!) veya Levosimendan (0,05–0,2 mcg/kg/dk, yükleme ATLA!) + Noradrenalin.',
        '4. Basamak — Refrakter Kardiyojenik Şok: Epinefrin infüzyonu (0,02–0,1 mcg/kg/dk) + acil TEE ile mekanik neden (tamponad, ağır MY, Mİ) dışlanması ve erken mekanik dolaşım desteği (IABP / Impella / VA-ECMO) aktivasyonu.',
      ],
    },
    {
      id: 'hfref-perioperative-gdmt-summary',
      title: 'Dörtlü GDMT (4 Pillars) + ARNI / SGLT2i Perioperatif Hızlı Özet',
      badge: 'ESC 2022 & AHA 2024',
      tone: 'amber',
      items: [
        'Beta-Bloker: Ameliyat sabahı DEVAM (Class I). Yeni başlama yasak (POISE).',
        'SGLT2 İnhibitörü (Empagliflozin / Dapagliflozin): Elektiften 3 gün önce KES (Ertugliflozin 4 gün) → öglisemik DKA koruması! Acil vakada AKG + kan ketonu izle.',
        'ARNI (Sakubitril/Valsartan) & ACEi/ARB: Majör veya kanamalı cerrahide derin vazopleji riski nedeniyle sabah dozu (ARNI 24 saat) kesilebilir; stabil HFrEF + düşük kanama riskli cerrahide devam düşünülebilir (ESC 2022 / STOP-or-NOT 2024). Kesildiyse 24–48 saat içinde mutlaka geri başla!',
        'MRA (Spironolakton / Eplerenon) & Loop Diüretik: MRA K⁺ normalse devam; Loop diüretik övolemikte sabah atlanır, konjesyonluda verilir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Akut Düşük Kalp Debisi (LCOS) ve Kardiyojenik Pulmoner Ödem Krizi',
    subtitle: 'HFrEF hastasında ani refrakter hipotansiyon, yükselen laktat/düşen ETCO₂, desatürasyon veya köpüklü sekresyon',
    triggers: [
      'Aşırı anestezi derinliği, ARNI/ACEi kaynaklı derin vazopleji veya yüksek spinal blok',
      'Ani afterload sıçraması (ağrı, laringoskopi, pnömoperitonyum, aşırı Fenilefrin) → akut fonksiyonel MY',
      'Aşırı sıvı / kan ürünü yüklenmesi (TACO) veya akut intraoperatif miyokard iskemisi (Mİ)',
      'Yeni hızlı atriyal fibrilasyon, malign VT/VF veya elektrokoter kaynaklı CRT-D BiV pacing kaybı',
    ],
    recognition: [
      'Sıvıya yanıtsız ilerleyici hipotansiyon (MAP < 60 mmHg), dar nabız basıncı ve ani ETCO₂ düşüşü',
      'SpO₂ düşüşü, yükselen hava yolu basınçları, ETT’de seröz/pembe köpüklü sekresyon ve akciğer USG’de yaygın B-çizgileri',
      '12 derivasyonlu/5 derivasyonlu EKG’de ST değişikliği, yeni hızlı AF/VT veya CRT pacing kaybı',
      'AKG’de yükselen laktat (> 2–3 mmol/L), metabolik asidoz ve düşük ScvO₂ (< %60)',
    ],
    immediateSteps: [
      'FiO₂ %100 yap, cerrahiyi/pnömoperitonyumu durdur, anestezik derinliği azalt (volatil/Propofol’ü kıs) ve yardım + TEE/EKO cihazını çağır.',
      'Ritim ve CRT-D kontrolü: Hemodinamiyi bozan hızlı AF veya VT varsa gecikmeden senkronize kardiyoversiyon; elektrokoteri durdurup CRT pacing’in geri döndüğünü doğrula.',
      'Kan basıncı ve perfüzyonu derhal destekle: Noradrenalin infüzyonu başla (MAP ≥ 65 mmHg; ARNI vazoplejisinde Vazopresin ekle); soğuk perifer/düşük debide Dobutamin (2–10 mcg/kg/dk) veya beta-bloker altında Milrinon (yüklemesiz) ekle.',
      'Akut pulmoner ödem eşlik ediyorsa tüm idame sıvıları kes, başı yükselt, PEEP’i (5–10 cmH₂O) titre et, IV Furosemid (20–40 mg) ve MAP izin veriyorsa (SKB > 100 mmHg) IV Nitrogliserin infüzyonu başla.',
      'Acil odaklanmış TEE / FOZUS ile kontraktilite, ağır fonksiyonel MY, RV fonksiyonu, tamponad veya akut bölgesel duvar hareket kusurunu (Mİ!) hızla ayır; 12 derivasyonlu EKG + hs-cTn + AKG/K⁺/Hb al.',
      'Refrakter şokta Epinefrin ekle, kardiyoloji/kalp damar cerrahisi ile erken mekanik destek (IABP / Impella / VA-ECMO) ve koroner anjiyografi kararını aktive et.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-mi',
    portalEmergencyLabel: 'İntraoperatif Mİ & AKS Acil Protokolüne Git',
  },
  quickChecklist: [
    'NYHA sınıfı, güncel EKO (LVEF, MY, RV, PAB) ve son 4–6 haftada dekompansasyon/yatış olmadığı doğrulandı (dekompanse ise ERTELE!).',
    'GDMT kontrol edildi: SGLT2i 3–4 gün önce kesildi, Beta-bloker sabah verildi, ARNI/ACEi ve loop diüretik cerrahi risk/volüme göre planlandı.',
    'Pre-op EKG, K⁺ (≥ 4,0 mEq/L), Mg²⁺ (> 2,0 mg/dL), Hb, eGFR, bazal NT-proBNP ve orta-majör cerrahide bazal hs-cTn görüldü.',
    'CRT-D / ICD varsa cihaz raporu incelendi, bipolar koter ve yapışık defibrilatör/pacing pedleri hazırlandı.',
    'NSAİİ’ler, Verapamil/Diltiazem, hızlı yüksek doz Propofol ve yüksek doz saf Fenilefrin yasaklandı.',
    'LVEF ≤ %30 veya orta-majör cerrahide indüksiyon öncesi arter hattı + hazır Noradrenalin ve Dobutamin/Milrinon infüzyonları kuruldu.',
    'Kardiyostabil yavaş indüksiyon (Etomidat/yavaş Propofol + opioid), övolemik dengeli sıvı ve aktif ısıtma (> 36,5 °C) planlandı.',
    'Post-op YBÜ/ara YBÜ yatağı, 24–48. saat hs-cTn sürveyansı, 48–72. saat sıvı mobilizasyon takibi ve erken GDMT dönüşü organize edildi.',
  ],
  contextualLinks: [
    {
      label: 'Korunmuş EF’li KY (HFpEF / HFmrEF) & Diyastolik Disfonksiyon (Evre I–III)',
      href: '#arac=comorbidities&sub=heart-failure-hfpef',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Akut Dekompanse KY & Kardiyojenik Şok (ADHF · SCAI A–E · Erken MCS)',
      href: '#arac=comorbidities&sub=acute-decompensated-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Sağ Kalp Yetmezliği — RHF (RV Ölüm Sarmalı & Ventriküler İnterdependens)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Dilate Kardiyomiyopati — DCM (Genetik LMNA/FLNC, Kemoterapi & Mural Trombüs)',
      href: '#arac=comorbidities&sub=dilated-cardiomyopathy',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Hipertrofik Kardiyomiyopati — HCM / HOCM (Tam Zıt Hemodinami: Dolu-Yavaş-Sıkı)',
      href: '#arac=comorbidities&sub=hypertrophic-cardiomyopathy',
      badge: 'Öksüz · KMP',
    },
    {
      label: 'Koroner Arter Hastalığı — KAH & Stent (İskemik Etiyoloji & MINS)',
      href: '#arac=comorbidities&sub=coronary-artery-disease',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Akciğer Ödemi (Kardiyojenik CPE & SCAPE Yönetimi)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Solunum',
    },
    {
      label: 'CIED — Kalp Pili / ICD / CRT-D (BiV Pacing & Mıknatıs Kuralları)',
      href: '#arac=comorbidities&sub=cardiac-implantable-electronic-devices',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Atriyal Fibrilasyon (Ritim & Hız Kontrolü, Antikoagülasyon)',
      href: '#arac=comorbidities&sub=atrial-fibrillation',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Pulmoner Hipertansiyon (Grup 2 Sol Kalp İlişkili PH)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'MACE Risk Hesaplayıcı (RCRI / Gupta)',
      href: '#arac=preop&sub=mace',
      badge: 'Pre-op Skor',
    },
    {
      label: 'Pre-op Erteleme Karar Matrisi',
      href: '#arac=preop&sub=cancellation-matrix',
      badge: 'Pre-op',
    },
    {
      label: 'İntraoperatif Mİ & AKS Krizi — Acil Protokol',
      href: '#arac=emergencies&sub=intraop-mi',
      badge: 'Acil Kriz',
    },
    {
      label: 'Malign Aritmiler / VT-VF — Acil Protokol',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil Kriz',
    },
    {
      label: 'Norepinefrin (1. Seçenek Vazopresör)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Dobutamin (İnotropik Destek)',
      href: '#tedavi=dobutamine',
      badge: 'İlaç',
    },
    {
      label: 'Milrinon (Beta-Bloker Altında PDE-3 İnodilatör)',
      href: '#tedavi=milrinone',
      badge: 'İlaç',
    },
    {
      label: 'Levosimendan (Ca²⁺ Duyarlaştırıcı · 24 sa / 7–9 Gün)',
      href: '#tedavi=levosimendan',
      badge: 'İlaç',
    },
    {
      label: 'Vazopresin (ARNI / ACEi Dirençli Vazopleji)',
      href: '#tedavi=vasopressin',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid & Nitrogliserin (Akut Konjesyon / Afterload)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'McDonagh TA, Metra M, Adamo M, et al. 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure & 2023 Focused Update. Eur Heart J. 2021;42(36):3599-3726 & 2023;44(37):3627-3639.',
      type: 'guideline',
      note: 'HFrEF tanımı (LVEF ≤ %40), dörtlü GDMT temelleri (ARNI/ACEi, BB, MRA, SGLT2i) ve CRT/ICD endikasyonları.',
    },
    {
      citation:
        'Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery (endorsed by ESAIC). Eur Heart J. 2022;43(39):3826-3924.',
      type: 'guideline',
      note: 'Pre-op NT-proBNP/EKO, dekompanse KY’de elektif erteleme (Class I), stabil HFrEF’te GDMT yönetimi ve 24/48 saat hs-cTn sürveyansı.',
    },
    {
      citation:
        'Thompson A, Fleischmann KE, Smilowitz NR, et al. 2024 AHA/ACC/ACS/ASNC/HRS/SCA/SCCT/SCMR/SVM Guideline for Perioperative Cardiovascular Management for Noncardiac Surgery. Circulation / JACC. 2024.',
      type: 'guideline',
      note: 'SGLT2i 3–4 gün önce kesme zorunluluğu, beta-bloker devamı, ARNI/ACEi bireyselleştirmesi ve ileri KY’de perioperatif yönetim.',
    },
    {
      citation:
        'Legrand M, Falcone J, Cholley B, et al.; STOP-or-NOT Trial Investigators. Continuation vs Discontinuation of Renin-Angiotensin System Inhibitors Before Major Noncardiac Surgery. JAMA. 2024;332(12):970-978.',
      type: 'trial',
      note: 'n=2222 RKÇ: Majör non-kardiyak cerrahide RASi devamı genel komplikasyonları artırmasa da intraoperatif hipotansiyon sıklığını artırır — HFrEF’te kanama/vazopleji riskine göre bireyselleştirme esastır.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Heart Failure & Perioperative Hemodynamic Management.',
      type: 'textbook',
      note: 'Frank-Starling mekaniği, uzamış dolaşım süresi, kardiyostabil indüksiyon ve inotrop/vazopresör farmakolojisi.',
    },
  ],
};
