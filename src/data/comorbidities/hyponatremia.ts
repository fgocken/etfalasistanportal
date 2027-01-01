import { ComorbidityDefinition } from '../../types/comorbidities';

export const hyponatremia: ComorbidityDefinition = {
  id: 'hyponatremia',
  name: 'Hiponatremi (Akut, Kronik, TURP Sendromu & SIADH / CSW Yönetimi)',
  englishName: 'Hyponatremia',
  shortCode: 'Hiponatremi · TURP & ODS',
  category: 'renal_elektrolit',
  categoryName: 'Renal & Elektrolit',
  secondaryCategories: ['norolojik_noromuskuler', 'endokrin_metabolik'],
  aliases: [
    'Hyponatremia',
    'Hiponatremi',
    'Düşük Sodyum',
    'Sodyum Düşüklüğü',
    'SIADH',
    'Uygunsuz ADH',
    'Uygunsuz ADH Sendromu',
    'Serebral Tuz Kaybı',
    'CSW',
    'Cerebral Salt Wasting',
    'TURP Sendromu',
    'TURP Syndrome',
    'Histeroskopi Sendromu',
    'Glisin Toksisitesi',
    'ODS',
    'Osmotik Demiyelinizasyon',
    'Santral Pontin Miyelinolizis',
    'Hipertonik Salin',
    '%3 NaCl',
    'DDAVP Clamp',
    'Bira Potomanisi',
  ],
  tags: [
    {
      label: 'Ağır SSS / Akut (< 48 sa): 100–150 mL (2 mL/kg) %3 NaCl Bolus (10–20 dk · Hedef +4–6 mEq/L)',
      tone: 'rose',
    },
    {
      label: 'Kronik (≥ 48 sa) ODS Freni: Genel ≤ 8 · Yüksek Riskte ≤ 4–6 mEq/L / 24 sa (DDAVP Clamp!)',
      tone: 'amber',
    },
    {
      label: 'Elektif Eşik: 130–134 İlerle · 125–129 Bireyselleştir/Ertele · < 125 veya Semptomatik ERTELE!',
      tone: 'indigo',
    },
    {
      label: 'TURP (Spinal · Glisin · Ozmolar Açık) · SIADH (%0,9 SF Desalinasyonu!) vs CSW (Sıvı Kısıtlama ✕)',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'ESE/ESICM/ERA-EDTA 2014 · US Expert Panel 2013 · SALSA Trial 2021 · Stoelting’s 8e',
  summary:
    'Serum sodyumunun < 135 mEq/L olmasıyla tanımlanan hiponatremi, perioperatif dönemde en sık karşılaşılan elektrolit bozukluğudur; akut evrede (< 48 sa) ölümcül beyin ödemi ve herniasyon, kronik evrede (≥ 48 sa veya süresi belirsiz) ise aşırı hızlı düzeltmeye bağlı geri dönüşsüz Osmotik Demiyelinizasyon Sendromu (ODS) riski taşır. Anestezi güvenliği; psödohiponatremi ve hiperglisemik translokasyonun dışlanmasına, ağır semptomda zaman kaybetmeden aralıklı %3 NaCl bolusuna, kronik hastada sıkı 24 saatlik düzeltme tavanına (DDAVP clamp), hipotonik sıvı yasağına ve TURP/SIADH/CSW ayrımına dayanır.',
  redFlagBanner: {
    title: 'Hiponatremide 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Psödohiponatremi ve translokasyonu dışla: Her düşük Na⁺ gerçek hipotonisite değildir; direkt iyon-selektif elektrot (kan gazı cihazı) ile lipemi/hiperproteinemiyi dışla, hiperglisemide glukoz düzeltmesi uygula (Katz: glukoz ≤ 400 mg/dL için her +100 mg/dL artışta +1,6 mEq/L; > 400 mg/dL için Hillier +2,4 mEq/L) ve TURP/histeroskopide ozmolar açığı (> 10 mOsm/kg) kontrol et. 2) Ağır veya akut semptomatik beyin ödeminde gecikme: Nöbet, koma, kusma, derin somnolans veya TURP’ta görme bulanıklığı/huzursuzluk varsa etiyoloji ve süre beklenmeden derhal 100–150 mL (düşük kilolu/yaşlıda 2 mL/kg) %3 NaCl IV bolus (10–20 dk) ver; semptom sürerse 20 dk’da bir en fazla 2–3 kez tekrarla (ilk hedef +4–6 mEq/L; SALSA Trial aralıklı bolusun sürekli infüzyondan daha güvenli olduğunu göstermiştir). 3) Kronik veya süresi bilinmeyen hiponatremide ODS freni: Süresi belirsiz her hasta kronik (≥ 48 sa) kabul edilir; 24 saatlik düzeltme tavanı standart riskte ≤ 8 mEq/L (hedef 4–6 mEq/L), yüksek ODS riskinde (kronik alkolizm, ağır malnütrisyon, karaciğer hastalığı, eşlik eden hipokalemi veya başlangıç Na⁺ ≤ 105 mEq/L) ≤ 4–6 mEq/L ile sınırlandırılır; ani dilüe poliüri (> 100 mL/sa) veya tavan aşımında hemen DDAVP 2 mcg IV + %5 dekstroz ile geri-indirme başlatılır. 4) Hipotonik sıvı yasağı ile SIADH/CSW tuzağı: Ağrı, stres, bulantı, opioid ve pozitif basınçlı ventilasyon güçlü non-ozmotik ADH salınımı yarattığından perioperatif hipotonik idame sıvısı ve akut/ağır hiponatremide Ringer Laktat (Na⁺ 130 mEq/L) kullanılmaz; SIADH’da idrar ozmolalitesi > 500 mOsm/kg iken verilen %0,9 SF desalinasyonla Na⁺’yı daha da düşürebilir, nörocerrahide/SAK’ta Serebral Tuz Kaybına (CSW) sıvı kısıtlamak ise serebral vazospazm ve iskemiyi tetikler. 5) Elektif cerrahi erteleme sınırları: Kronik asemptomatik 130–134 mEq/L genellikle ilerlenebilir; 125–129 mEq/L artmış mortalite ve deliryum nedeniyle çoğu majör elektif cerrahide ertelenerek ≥ 130 mEq/L hedeflenir; < 125 mEq/L veya herhangi bir düzeyde semptomatik hiponatremide elektif cerrahi kesinlikle ertelenir.',
  },
  cockpitHighlights: [
    {
      label: 'Ağır SSS / Akut (< 48 sa)',
      value: '100–150 mL %3 NaCl Bolus',
      detail: '2 mL/kg IV 10–20 dk’da (en fazla 2–3×) · İlk hedef +4–6 mEq/L · SALSA Trial: Aralıklı bolus > infüzyon',
      tone: 'rose',
    },
    {
      label: 'Kronik ODS Tavanı (24 sa)',
      value: '≤ 8 · Yüksek Risk ≤ 4–6',
      detail: 'Alkol, malnütrisyon, siroz, hipokalemi, Na⁺ ≤ 105 = yüksek ODS riski! Poliüri > 100 mL/sa → DDAVP 2 mcg IV!',
      tone: 'amber',
    },
    {
      label: 'Elektif Cerrahi Eşiği',
      value: '< 125 veya Semptom = ERTELE',
      detail: '130–134 kronik asemptomatik: ilerlenebilir · 125–129: majör elektifte ≥ 130 hedefle · K⁺ replasmanı Na⁺’yı yükseltir!',
      tone: 'indigo',
    },
    {
      label: 'Sıvı & TURP / SIADH',
      value: 'Hipotonik & RL ✕ · Direkt ISE',
      detail: 'Akut/ağırda %0,9 SF veya %3 NaCl · SIADH öncesi TSH/kortizol dışla · CSW’de sıvı kısıtlama ✕ (vazospazm!)',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Gerçek Hipotonisite, Ozmolalite & Edelman İlkesi: Hiponatremi hemen daima toplam vücut sodyum eksikliğinden çok, plazma tonisitesine oranla serbest su fazlalığının (veya bozulmuş renal serbest su atılımının) göstergesidir. Gerçek hipotonik hiponatremi (Posm < 275 mOsm/kg) öncesinde; hipertrigliseridemi/hiperproteinemiye bağlı izotonik psödohiponatremi (kan gazı cihazındaki direkt ISE normal Na⁺ gösterir) ve hiperglisemi/mannitole bağlı hipertonik translokasyonel hiponatremi dışlanmalıdır. Edelman denklemine göre serum Na⁺ ≈ (Toplam Değişebilir Na⁺ + K⁺) / Toplam Vücut Suyu olduğundan, eş zamanlı K⁺ replasmanı da serum Na⁺ değerini doğrudan yükseltir ve kronik hastada beklenmedik aşırı düzeltmeye yol açabilir.',
    'Akut Beyin Ödemi (< 48 sa) vs Kronik Ozmolit Adaptasyonu & ODS (≥ 48 sa): Sodyum 48 saatten kısa sürede hızla düştüğünde su ozmotik gradientle astrositlere girer; beyin henüz hacim düzenleyici adaptasyonu tamamlayamadığından akut serebral ödem, kafa içi basınç (KİB) artışı, nöbet, nörojenik akciğer ödemi ve transtentoryal herniasyon gelişir. Hiponatremi ≥ 48 saat sürdüğünde (olguların > %90’ı) beyin hücreleri K⁺, Cl⁻ ve organik ozmolitleri (glutamat, taurin, miyo-inozitol) dışarı atarak hacmini normalize eder. Bu adapte olmuş beyinde serum Na⁺ hızla yükseltilirse (standart riskte > 8 mEq/L/gün, yüksek riskte > 6 mEq/L/gün) hücreler ozmotik olarak büzüşür, kan-beyin bariyeri bozulur ve 2–6 gün sonra ortaya çıkan Osmotik Demiyelinizasyon Sendromu (ODS — dizartri, disfaji, spastik kuadriparezi, kilitli kalma sendromu) gelişir.',
    'Perioperatif Non-Ozmotik ADH Fırtınası & İntraoperatif İlaç Etkileşimleri: Cerrahi stres, ağrı, bulantı-kusma, hipovolemi, opioidler ve pozitif basınçlı mekanik ventilasyon güçlü non-ozmotik ADH (AVP) salınımını tetikleyerek böbreğin serbest su atma kapasitesini kilitler; bu ortamda hipotonik sıvı (ör. %5 dekstroz veya %0,45 NaCl) verilmesi özellikle premenopozal kadınlarda ve çocuklarda saatler içinde ölümcül postoperatif akut hiponatremik ensefalopati oluşturur. Orta-ağır hiponatremi (< 130 mEq/L) santral sinir sisteminde eksitabilite/ödem dengesini bozarak inhalasyon anesteziklerinin MAC gereksinimini azaltabilir, sedatif/opioidlere derin duyarlılık, gecikmiş uyanma, postoperatif deliryum ve düşmüş nöbet eşiği yaratır.',
    'TURP / Histeroskopi Sendromu & SIADH vs CSW Ayrımı: Monopolar TURP veya histeroskopide kullanılan elektrolitsiz irrigasyon sıvıları (%1,5 glisin ~200 mOsm/L, %3 sorbitol ~165 mOsm/L) açık venöz sinüslerden sistemik dolaşıma emildiğinde başlangıçta akut volüm yüklenmesi + dilüsyonel hiponatremi + yüksek ozmolar açık (> 10 mOsm/kg) oluşturur; glisin doğrudan inhibitör nörotransmitter olarak retinada geçici körlük/görme bulanıklığı yapar, metabolize olup amonyağa dönüştükçe de gerçek hipotonik beyin ödemi derinleşir. Nörocerrahi (SAK, kafa travması, kraniyotomi) hastasında ise övolemik SIADH ile hipovolemik Serebral Tuz Kaybı (CSW) mutlaka ayrılmalıdır; her ikisinde de UNa > 30 mEq/L ve Uosm > 100 mOsm/kg görülür ancak CSW’de belirgin poliüri ve volüm açığı vardır — CSW hastasına yanlışlıkla sıvı kısıtlamak serebral vazospazm ve enfarktı tetikler.',
  ],
  severityClassification: {
    title: 'Hiponatremi Şiddeti, Süresi ve Perioperatif Karar Evrelemesi',
    rows: [
      {
        stage: 'Evre 1 — Hafif Kronik Asemptomatik (130–134 mEq/L)',
        criteria:
          'Süre ≥ 48 sa, nörolojik semptom yok; sıklıkla tiazid, SSRI, hafif KKY, siroz veya yaşlı kırılganlık zemini.',
        anestheticImplication:
          'GENELLİKLE İLERLENEBİLİR. Tek başına elektif erteleme nedeni değildir; altta yatan komorbidite optimize edilir, perioperatif hipotonik sıvı yasaklanır ve majör cerrahide 2–4 saatte bir kan gazı Na⁺ izlenir.',
      },
      {
        stage: 'Evre 2 — Orta Şiddetli (125–129 mEq/L)',
        criteria:
          'Hafif dikkat/yürüyüş bozukluğu, halsizlik veya asemptomatik kronik seyir; artmış perioperatif mortalite ve deliryum ilişkisi.',
        anestheticImplication:
          'BİREYSELLEŞTİR / ÇOĞU MAJÖR ELEKTİFTE ERTELE. Majör elektif cerrahi öncesi neden aydınlatılıp mümkünse ≥ 130 mEq/L hedeflenir; acil cerrahide MAC/sedasyon dozu titre edilir ve Na⁺ yükselişi ≤ 6–8 mEq/L/24 sa içinde tutulur.',
      },
      {
        stage: 'Evre 3 — Ağır Kronik / Yüksek ODS Riski (< 125 mEq/L, ≥ 48 sa veya Belirsiz)',
        criteria:
          'Na⁺ < 125 mEq/L (özellikle ≤ 105–120 mEq/L), süresi ≥ 48 sa veya bilinmiyor; alkolizm, malnütrisyon, siroz, hipokalemi eşlik ediyorsa en yüksek ODS riski.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ KESİN ERTELE! Yalnızca yaşam/organ kurtarıcı acil ameliyatta kontrollü düzeltme ve saatlik idrar/kan gazı Na⁺ takibiyle ilerlenir; tavan ≤ 4–6 mEq/L/24 sa (standart riskte ≤ 8), ani akuarezde proaktif DDAVP clamp gerekir.',
      },
      {
        stage: 'Evre 4 — Akut Semptomatik (< 48 sa) / TURP & Histeroskopi Sendromu',
        criteria:
          'Nöbet, koma, kusma, derin konfüzyon, kardiyorespiratuvar distres, görme bulanıklığı (glisin) veya ani gelişmiş (< 48 sa) hiponatremi.',
        anestheticImplication:
          'NÖROLOJİK ACİL! Derhal 100–150 mL (2 mL/kg) %3 NaCl IV bolus (10–20 dk) ile ilk hedef +4–6 mEq/L yükseltme; TURP/histeroskopi vakasında cerrahi anında sonlandırılır ve hava yolu korunur.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Önce Gerçek Hipotonisiteyi Doğrula (Direkt ISE + Katz/Hillier + Ozmolar Açık)',
      content:
        'Biyokimya otoanalizöründe (indirekt ISE) şiddetli lipemi veya hiperproteinemi yalancı düşük Na⁺ verir; şüphede kan gazı cihazındaki direkt ISE değerine güven. Hiperglisemide ölçülen Na⁺’ya glukoz ≤ 400 mg/dL için her +100 mg/dL artışta +1,6 mEq/L (Katz), > 400 mg/dL için +2,4 mEq/L (Hillier) ekle; hiperglisemide gereksiz %3 NaCl beyin hücrelerini büzüştürür. TURP/histeroskopide ölçülen − hesaplanan plazma ozmolalitesi (ozmolar açık > 10 mOsm/kg) glisin/sorbitol emilimini erken yakalar.',
    },
    {
      number: 2,
      title: 'Semptom Şiddetine Göre Aralıklı %3 NaCl Bolusu (SALSA Trial 2021)',
      content:
        'Ağır nörolojik semptomda (nöbet, koma, kusma, herniasyon bulgusu, derin somnolans) süre ve etiyoloji beklenmeden 100–150 mL (düşük kilolu veya yaşlıda 2 mL/kg) %3 NaCl 10–20 dk içinde IV verilir; semptom sürüyorsa 20 dk sonra en fazla 2–3 kez tekrarlanır. İlk +4–6 mEq/L artış intrakraniyal basıncı yarıya yakın düşürür; semptom gerileyince agresif bolus durdurulur. Orta şiddetli semptomlarda (bulantı, konfüzyon, belirgin baş ağrısı — ESE 2014) tek doz 150 mL (2 mL/kg) %3 NaCl 20 dk IV değerlendirilebilir.',
    },
    {
      number: 3,
      title: 'Kronik Hiponatremide Sıkı ODS Freni ve Proaktif / Kurtarıcı DDAVP Clamp',
      content:
        'Süresi ≥ 48 saat olan veya bilinmeyen hastada 24 saatlik Na⁺ artışı genel riskte ≤ 8 mEq/L (hedef 4–6 mEq/L), yüksek ODS riskinde (alkolizm, malnütrisyon, siroz, hipokalemi, başlangıç Na⁺ ≤ 105 mEq/L) ≤ 4–6 mEq/L içinde tutulmalıdır. Hipovolemi, tiazid, bira potomanisi veya kortizol eksikliği düzeltildiğinde ADH aniden kapanır ve masif dilüe su diürezi (akuarez) Na⁺’yı saatler içinde +12–18 mEq/L fırlatabilir. İdrar çıkışı > 100 mL/sa (veya Uosm < 200 mOsm/kg) olduğunda ya da 24 saatlik tavan aşıldığında derhal DDAVP 2 mcg IV/SC (6–8 sa arayla) + %5 dekstroz (3 mL/kg/sa) ile geri-indirme uygulanır.',
    },
    {
      number: 4,
      title: 'SIADH Tanısı Öncesi Adrenal & Tiroidi Dışla; SIADH ile CSW’yi Asla Karıştırma',
      content:
        'UNa > 30 mEq/L ve Uosm > 100 mOsm/kg tablosu tek başına SIADH demek değildir; sekonder adrenal yetmezlik (sabah kortizolü) ve ağır hipotiroidi (TSH) mutlaka dışlanmalıdır. SIADH’da idrar ozmolalitesi yüksekken (> 500 mOsm/kg) verilen %0,9 SF böbrekten daha konsantre atılır ve net serbest su tutulumuyla Na⁺’yı daha da düşürür (desalinasyon); Furst oranı (İdrar Na⁺ + K⁺) / Plazma Na⁺ > 1 ise tek başına sıvı kısıtlaması başarısızdır (oral üre veya kontrollü %3 NaCl gerekir). Nörocerrahi/SAK hastasında ise hipovolemik CSW’ye sıvı kısıtlamak serebral vazospazmı tetikler — tedavisi izotonik/%3 NaCl ve gerekirse fludrokortizon ile volüm+tuz replasmanıdır.',
    },
    {
      number: 5,
      title: 'Perioperatif Sıvı Disiplini, K⁺ Etkileşimi ve Anestezik Doz Titrasyonu',
      content:
        'Cerrahi stres, ağrı, bulantı ve opioidlerin yarattığı non-ozmotik ADH yüksekliği nedeniyle perioperatif dönemde hipotonik sıvı (%5 dekstroz, %0,45 NaCl) kesinlikle verilmez; akut/ağır hiponatremide veya beyin ödemi riskinde Ringer Laktat (Na⁺ 130 mEq/L — plazmaya göre hipotoniktir) yerine %0,9 SF (Na⁺ 154 mEq/L) veya kontrollü %3 NaCl tercih edilir. Eşlik eden hipokalemi düzeltilirken verilen her KCl’nin Edelman denklemi gereği serum Na⁺’yı da yükselteceğini unutma ve kronik hastada düzeltme hesabına K⁺ yükünü mutlaka dahil et. Orta-ağır hiponatremide MAC azalması ve gecikmiş uyanma nedeniyle inhalasyon/sedatif dozlarını titre et ve BIS/sedasyon derinliğini izle.',
    },
    {
      number: 6,
      title: 'TURP & Histeroskopide Erken Tanı ve Cerrahi Koruma Protokolü',
      content:
        'Monopolar TURP/histeroskopide spinal anestezi (T10 seviyesi) genel anesteziye tercih edilir; çünkü uyanık hastada erken TURP sendromu bulguları (huzursuzluk, baş ağrısı, görme bulanıklığı/geçici körlük, bulantı, göğüs ağrısı, hipertansiyon + refleks bradikardi) anında fark edilir. İrrigasyon torbası yüksekliği hastadan ≤ 60 cm yukarıda tutulmalı, rezeksiyon süresi < 60 dk ile sınırlandırılmalı ve mümkünse bipolar/%0,9 SF irrigasyon kullanılmalıdır. Semptomatik sendromda cerrahi derhal durdurulur, kan gazı Na⁺ + ozmolalite alınır ve ağır nörolojik bulguda %3 NaCl bolusu başlanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Acil Semptomatik Na⁺ Artışı (İlk 1–4 sa)',
      direction: 'up',
      target: '+4–6 mEq/L (100–150 mL %3 NaCl bolus)',
      rationale:
        'Ağır nörolojik semptomda +4–6 mEq/L’lik hızlı artış beyin ödemini ve KİB’i yaklaşık %50 azaltır; semptomlar geriledikten sonra ek bolus durdurulur.',
    },
    {
      parameter: 'Kronik 24 Saatlik Düzeltme Tavanı',
      direction: 'avoid_swing',
      target: 'Genel ≤ 8 mEq/L · Yüksek ODS Riski ≤ 4–6 mEq/L',
      rationale:
        'Alkolizm, malnütrisyon, siroz, hipokalemi veya başlangıç Na⁺ ≤ 105 mEq/L varlığında > 6 mEq/L/24 sa artış bile ölümcül ODS tetikleyebilir (48 saatte toplam < 16–18 mEq/L).',
    },
    {
      parameter: 'Saatlik İdrar Çıkışı & Akuarez Alarmı',
      direction: 'stable',
      target: '0,5–1,0 mL/kg/sa (Ani > 100 mL/sa → DDAVP Alarmı)',
      rationale:
        'Hipovolemi, tiazid veya düşük solüt alımı düzelince ADH aniden kapanır; > 100 mL/sa dilüe idrar (Uosm < 200 mOsm/kg) kontrolsüz Na⁺ fırlamasının ilk habercisidir.',
    },
    {
      parameter: 'Serebral Perfüzyon & İntravasküler Volüm',
      direction: 'stable',
      target: 'OAB ≥ 65 mmHg (CSW/SAK’ta övolemi-normotansiyon)',
      rationale:
        'Akut beyin ödeminde hipotansiyon serebral iskemiyi derinleştirir; CSW’de hipovolemi serebral vazospazma, TURP’ta ise aşırı sıvı yüklenmesi akciğer ödemine yol açar.',
    },
    {
      parameter: 'Potasyum & Kan Şekeri Dengesi',
      direction: 'stable',
      target: 'K⁺ 3,8–4,5 mEq/L · Glukoz 110–180 mg/dL',
      rationale:
        'Hipokalemi ODS riskini belirgin artırır, ancak hızlı KCl replasmanı Edelman denklemiyle serum Na⁺’yı ek olarak yükseltir; hiperglisemi ise ölçülen Na⁺’yı yapay olarak düşürür.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Hipotonik İdame Sıvıları (%5 Dekstroz tek başına, %0,45 NaCl, %0,2 NaCl)',
        detail:
          'Perioperatif yüksek non-ozmotik ADH zemininde böbrek serbest suyu atamaz; özellikle genç kadınlarda, çocuklarda ve nörocerrahi hastalarında saatler içinde fatal akut beyin ödemi ve herniasyon tetikler.',
        alternative: 'İzotonik dengeli kristaloid veya akut/ağır hiponatremide %0,9 NaCl / kontrollü %3 NaCl.',
      },
      {
        agent: 'Ringer Laktat (Akut / Ağır Hiponatremi ve KİB Artışı Riskinde)',
        detail:
          'Ringer Laktatın sodyum içeriği 130 mEq/L ve ölçülen/efektif ozmolalitesi ~254–273 mOsm/kg olup plazmaya göre hipotoniktir; akut hiponatremi, TURP sendromu veya nörocerrahi hastasında beyin ödemini kötüleştirir.',
        alternative: 'Akut/ağır hiponatremi ve nörocerrahide %0,9 NaCl (Na⁺ 154 mEq/L) veya %3 NaCl.',
      },
      {
        agent: 'Monopolar Hipotonik İrrigasyon Sıvıları (Yüksek Riskli Uzun TURP/Histeroskopide)',
        detail:
          '%1,5 glisin (~200 mOsm/L) ve %3 sorbitol (~165 mOsm/L) venöz sinüslerden emilerek TURP sendromu, geçici körlük, hiperamonyemi ve ağır hipotonik beyin ödemine yol açar.',
        alternative: 'Bipolar rezektoskop ile izotonik %0,9 NaCl irrigasyonu.',
      },
      {
        agent: 'SIADH’da Kontrolsüz %0,9 NaCl Yüklemesi (Desalinasyon Riski)',
        detail:
          'İdrar ozmolalitesi serumdan belirgin yüksek olan (> 500 mOsm/kg) SIADH hastasında verilen %0,9 SF’nin sodyumu daha az hacimde atılırken serbest suyu vücutta tutulur ve serum Na⁺ daha da düşebilir.',
        alternative: 'Sıvı kısıtlaması (Furst < 0,5), oral üre veya kontrollü %3 NaCl (gerekirse düşük doz furosemid).',
      },
      {
        agent: 'Vaptanlar (Tolvaptan) — Acil/Ağır Hiponatremi, Hipovolemi veya Sirozda',
        detail:
          'Öngörülemez masif akuarezle hızlı aşırı düzeltme (ODS) ve karaciğer hastalarında ciddi hepatotoksisite riski taşır; ayrıca %3 NaCl ile eş zamanlı kullanılmaz.',
        alternative: 'Ağır semptomda aralıklı %3 NaCl bolusu; kronik SIADH’da sıvı kısıtlaması veya oral üre.',
      },
    ],
    caution: [
      {
        agent: 'İntravenöz Potasyum Klorür (KCl) Replasmanı',
        detail:
          'Hipokalemi ODS riskini artırdığından düzeltilmelidir; ancak Edelman denklemi gereği 1 mEq K⁺ plazma Na⁺’yı yaklaşık 1 mEq Na⁺ kadar yükseltir. Kronik ağır hiponatremide KCl + %0,9 SF kombinasyonu hızla aşırı düzeltme (ODS) yapabilir.',
        alternative: 'K⁺ replasmanını toplam Na⁺ yükseliş hesabına dahil et; 2–4 saatte bir kan gazı Na⁺ izle ve gerekirse DDAVP clamp uygula.',
      },
      {
        agent: 'İnhalasyon Anestezikleri, Propofol, Benzodiazepinler ve Opioidler',
        detail:
          'Orta-ağır hiponatremide (< 130 mEq/L) inhalasyon MAC değeri azalabilir, SSS depresyonuna aşırı duyarlılık ve gecikmiş uyanma görülür; ayrıca opioidler güçlü non-ozmotik ADH uyarısı yaratır.',
        alternative: 'Kısa etkili titre edilebilir ajanlar (Remifentanil, Sevofluran/Desfluran), derinlik monitörizasyonu (BIS) ve multimodal opioid-koruyucu analjezi.',
      },
      {
        agent: 'Furosemid (TURP Sendromu & Hipervolemik Hiponatremide)',
        detail:
          'TURP sendromunda yalnızca belirgin pulmoner konjesyon/hipervolemi varsa dikkatle kullanılır; furosemid hipotonik idrar kaybıyla serbest suyu atarken hipovolemiyi derinleştirip kronik zeminde kontrolsüz Na⁺ yükselişi de yapabilir.',
        alternative: 'Ağır nörolojik bulguda öncelik %3 NaCl bolusudur; furosemid yalnızca eşlik eden volüm yükünde düşük dozda (10–20 mg IV) eklenir.',
      },
      {
        agent: 'Oksitosin (Obstetrik / Postpartum Kullanımda)',
        detail:
          'Oksitosin yapısal olarak vazopresine (ADH) benzer ve yüksek dozda veya hipotonik taşıyıcıyla infüze edildiğinde ciddi antidiüretik etkiyle akut su intoksikasyonu ve nöbet tetikler.',
        alternative: 'Oksitosini daima izotonik taşıyıcıda (%0,9 SF veya dengeli kristaloid) en düşük etkin hızda infüze et ve sıvı dengesini izle.',
      },
    ],
    preferred: [
      {
        agent: '%3 Hipertonik NaCl (513 mEq/L) — Aralıklı Bolus / Kontrollü İnfüzyon',
        detail:
          'Ağır veya orta semptomatik akut hiponatremide (100–150 mL veya 2 mL/kg IV 10–20 dk’da) ve dirençli SIADH’da birinci basamak tedavidir. Acil durumlarda geniş periferik damar yolundan güvenle verilebilir; uzun süreli infüzyonda santral kateter tercih edilir.',
      },
      {
        agent: 'Desmopressin (DDAVP — 2 mcg IV/SC, 6–8 sa arayla)',
        detail:
          'Yüksek ODS riskli ağır kronik hiponatremide (Na⁺ ≤ 120 mEq/L) proaktif olarak %3 NaCl ile birlikte (“DDAVP clamp”) veya ani dilüe poliüri/aşırı düzeltme anında kurtarıcı olarak serbest su atılımını kilitleyip güvenli düzeltme hızı sağlar.',
      },
      {
        agent: 'Spinal / Rejyonal Anestezi (Özellikle TURP ve Histeroskopide)',
        detail:
          'Hastanın bilincini koruyarak TURP sendromunun erken nörolojik bulgularını (huzursuzluk, bulanık görme, baş ağrısı) genel anesteziye göre çok daha erken yakalar; ağrı kaynaklı ADH salınımını da azaltır.',
      },
      {
        agent: 'Hidrokortizon (Sekonder Adrenal Yetmezlik Şüphesinde)',
        detail:
          'Etiyolojisi belirsiz övolemik hiponatremide özellikle hipotansiyon, hipoglisemi veya hipofiz öyküsü varsa adrenal kriz dışlanamaz; stres doz IV Hidrokortizon hayat kurtarır (ancak kortizol sonrası ani akuarez başlayacağından yakın Na⁺ takibi şarttır!).',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Tiazid ve Tiazid-Benzeri Diüretikler (Hidroklorotiazid, İndapamid, Klortalidon)',
        action: 'hold',
        actionLabel: 'Kes / Ertele (Hiponatremi Düzeltilene Dek)',
        timing: 'Preoperatif dönemde hemen kesilir',
        rationale:
          'Özellikle yaşlı kadınlarda distal tübül serbest su atılımını bozarak ağır hiponatremi yapar; kesildikten sonra ani su diürezi (akuarez) ve aşırı düzeltme riski açısından izlenmelidir.',
      },
      {
        drugClass: 'SSRI / SNRI, Karbamazepin, Okskarbazepin ve Antipsikotikler',
        action: 'individualize',
        actionLabel: 'Bireyselleştir (SIADH Etiyolojisi)',
        timing: 'Elektif vakada hekimiyle ilaç değişimi değerlendirilir; ani kesilmez',
        rationale:
          'İlaç ilişkili SIADH’ın en sık nedenleridir; antiepileptikler (karbamazepin/okskarbazepin) nöbet riski nedeniyle aniden kesilmez, elektif cerrahi öncesi güvenli alternatif/doz ayarı planlanır.',
      },
      {
        drugClass: 'Desmopressin (DDAVP — Santral Diabetes İnsipidus / Enürezis)',
        action: 'individualize',
        actionLabel: 'Bireyselleştir (Hiponatremide Doz Azalt/Atla)',
        timing: 'Na⁺ < 135 mEq/L iken doz ve sıvı alımı gözden geçirilir',
        rationale:
          'Aşırı DDAVP + serbest su alımı akut hiponatremi yapar; ancak santral DI hastasında DDAVP’yi kontrolsüz tamamen kesmek saatler içinde ağır poliüri ve hipernatremiye savurur.',
      },
      {
        drugClass: 'Glukokortikoidler & Levotiroksin (Hipopitüitarizm / Adrenal Yetmezlik / Hipotiroidi)',
        action: 'stress_dose',
        actionLabel: 'Devam Et / Stres Dozu Uygula',
        timing: 'Ameliyat sabahı devam + adrenal yetmezlikte IV stres doz Hidrokortizon',
        rationale:
          'Kortizol eksikliği doğrudan ADH salınımını artırarak inatçı hiponatremiye yol açar; stres dozu verilmezse refrakter hipotansiyon ve ağır hiponatremi gelişir (replasman sonrası ani akuarez izlenmelidir!).',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Serum Na⁺ < 125 mEq/L (Asemptomatik Olsa Dahi) veya Herhangi Bir Düzeyde Semptomatik Hiponatremi',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Kesin Ertele',
      detail:
        'Akut beyin ödemi, nöbet, derin sedasyon duyarlılığı ve hızlı resüsitasyonda ODS riski çok yüksektir. Yalnızca yaşamı veya organı tehdit eden acil cerrahide eş zamanlı kontrollü düzeltme ve seri kan gazı Na⁺ takibiyle ilerlenir.',
    },
    {
      condition: 'Serum Na⁺ 125–129 mEq/L (Orta Şiddetli, Kronik)',
      decision: 'individualize',
      decisionLabel: 'Bireyselleştir / Majör Elektifte Ertele',
      detail:
        'Artmış 30 günlük mortalite, postoperatif deliryum, uzamış hastanede yatış ve MAC azalmasıyla ilişkilidir. Majör elektif cerrahilerde altta yatan neden araştırılıp mümkünse Na⁺ ≥ 130 mEq/L hedeflenerek ertelenir; düşük riskli yüzeyel girişimde stabil kronik seyirde bireyselleştirilebilir.',
    },
    {
      condition: 'Serum Na⁺ 130–134 mEq/L (Kronik, Asemptomatik, Etiyoloji Biliniyor)',
      decision: 'proceed',
      decisionLabel: 'Genellikle İlerlenebilir',
      detail:
        'Tek başına elektif cerrahi erteleme nedeni değildir; ancak altta yatan neden (KKY, siroz, tiazid, SIADH) gözden geçirilir, perioperatif hipotonik sıvı yasaklanır ve majör cerrahide 2–4 saatte bir kan gazı Na⁺ izlenir.',
    },
    {
      condition: 'Yüksek ODS Riskli Kronik Ağır Hiponatremi (Alkolizm, Malnütrisyon, Siroz, Hipokalemi, Na⁺ ≤ 105)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Kontrollü Yavaş Düzeltme',
      detail:
        'Hızlı preoperatif düzeltme girişimi ODS’ye yol açar; hasta ameliyat öncesi günlere yayılı ≤ 4–6 mEq/L/24 sa hızla (gerekirse DDAVP clamp ve K⁺ replasmanıyla) güvenle stabilize edilmelidir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Süre ve Semptom Şiddeti Triyajı: Önceki sodyum değerleriyle başlangıç süresini (< 48 sa akut vs ≥ 48 sa kronik) netleştir; belge yoksa daima KRONİK kabul et. Baş ağrısı, bulantı, konfüzyon, dengesizlik, kusma, somnolans ve nöbet varlığını sorgula.',
        'Volüm Durumu ve ODS Risk Taraması: Hipovolemi (ortostaz, taşikardi, kuru mukoza, POCUS IVC kollapsı), hipervolemi (periferik ödem, asit, jugüler venöz dolgunluk, pulmoner raller) veya övolemi ayrımını yap. Kronik alkolizm, ağır malnütrisyon, siroz, hipokalemi ve başlangıç Na⁺ ≤ 105 mEq/L (yüksek ODS riski) faktörlerini işaretle.',
        'Etiyolojik Öykü: Tiazid, SSRI/SNRI, karbamazepin/okskarbazepin, DDAVP, oksitosin, aşırı su/bira tüketimi (bira potomanisi), son dönem kraniyal patoloji/SAK (SIADH vs CSW) ve hipofiz/tiroid/adrenal öyküsünü sorgula.',
      ],
      diagnosticsAndLabs: [
        'Doğrulama Paneli: Eş zamanlı serum Na⁺ (tercihen direkt ISE kan gazı ile doğrulanmış), K⁺, Cl⁻, HCO₃⁻, Mg²⁺, BUN, kreatinin, glukoz (Katz/Hillier düzeltmesi), serum ürik asit (SIADH/CSW’de düşük < 4 mg/dL) ve ölçülen plazma ozmolalitesi.',
        'İdrar Paneli (Diüretik / IV Sıvı Öncesi!): Spot idrar ozmolalitesi (Uosm ≤ 100 vs > 100 mOsm/kg), idrar Na⁺ (< 30 vs > 30 mEq/L) ve idrar K⁺ → Furst oranı = (İdrar Na⁺ + İdrar K⁺) / Plazma Na⁺ hesapla (< 0,5 sıvı kısıtlamasına yanıt verir; > 1 başarısız olur).',
        'Endokrin Dışlama & TURP Hazırlığı: Övolemik hiponatremide SIADH tanısı koymadan önce mutlaka TSH ve sabah kortizolü (gerekirse ACTH stimülasyonu) iste. TURP/histeroskopi öncesi bazal direkt ISE Na⁺ ve hesaplanan ozmolaliteyi kaydet.',
      ],
      optimizationAndConsults: [
        'Elektif Cerrahi Optimizasyonu: Na⁺ < 125 mEq/L veya semptomatik tüm elektif vakaları ertele; 125–129 mEq/L majör cerrahilerde altta yatan nedeni (tiazid kesimi, KKY/siroz tedavisi, SIADH’da sıvı kısıtlaması/oral üre, adrenal/tiroid replasmanı) yöneterek ≥ 130 mEq/L hedefle.',
        'Acil Cerrahi Zorunluysa: Nörolojik semptom varsa indüksiyon öncesi 100–150 mL (2 mL/kg) %3 NaCl bolusuyla beyin ödemini baskıla; kronik ağır hiponatremide nefroloji/YBÜ ile eş zamanlı 24 saatlik düzeltme tavanını (≤ 4–6 veya ≤ 8 mEq/L) ve DDAVP clamp planını netleştir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'TURP & Histeroskopi: Kontrendikasyon yoksa T10 duyu seviyesinde spinal anestezi tercih edilir; uyanık hasta erken TURP sendromu semptomlarını (huzursuzluk, bulanık görme, bulantı, göğüs ağrısı) anında bildirir. Genel anestezi zorunluysa açıklanamayan hipertansiyon + bradikardi, genişleyen QRS veya ani hemodinamik bozulma TURP sendromu açısından acil kan gazı gerektirir.',
        'Genel Anestezi: Orta-ağır hiponatremide (< 130 mEq/L) beyin ödemi veya KİB artışı eşlik ediyorsa nöroanestezi ilkeleri (normokapni, baş 15–30° elevasyon, venöz dönüşün korunması, öksürme/ıkınmasız yumuşak indüksiyon) uygulanır.',
        'Nörocerrahi / SAK (SIADH vs CSW): CSW’de intravasküler volüm titizlikle korunur (%0,9 SF / gerektiğinde %3 NaCl); asla sıvı kısıtlamasına gidilmez. SIADH’da ise gereksiz %0,9 SF yüklemesinden kaçınılır.',
      ],
      monitoringAndAccess: [
        'Seri Kan Gazı (Direkt ISE) Takibi: Majör cerrahide veya bazal Na⁺ < 130 mEq/L hastada 2–4 saatte bir; akut semptomatik düzeltmede veya %3 NaCl/DDAVP uygulamasında 1–2 saatte bir direkt ISE Na⁺, K⁺ ve glukoz ölçülür.',
        'İnvaziv Arteriyel Kateter & Saatlik İdrar Çıkışı: Ağır hiponatremi (< 125 mEq/L), aktif %3 NaCl düzeltmesi, yüksek ODS riski, TURP sendromu veya CSW/SIADH ayrımı gereken majör vakalarda invaziv arteriyel monitörizasyon (sık kan gazı ve anlık basınç için) ile Foley sonda (saatlik idrar çıkışı ve ani > 100 mL/sa akuarez takibi) şarttır.',
        'Anestezi Derinliği (BIS/SedLine): Orta-ağır hiponatremide MAC azalması ve gecikmiş uyanma riskine karşı sedasyon/anestezik derinliği yakından titre edilir.',
      ],
      airwayManagement: [
        'Ağır Semptomatik Hiponatremide Hava Yolu Koruması: Koma, tekrarlayan kusma, nöbet veya derin somnolans varsa aspirasyon ve hiperkapnik KİB artışını önlemek için hızlı seri indüksiyon (RSI) ile erken endotrakeal entübasyon uygulanır.',
        'Normokapni Hedefi: Entübasyon sonrası hiperkapniden kesinlikle kaçınılır (PaCO₂ artışı serebral vazodilatasyonla beyin ödemini hızla ağırlaştırır); ancak profilaktik derin hiperventilasyon serebral iskemi yaratacağından yalnızca herniasyon kliniğinde kısa süreli köprü olarak kullanılır.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon ve İdame Titrasyonu: Hipovolemik hiponatremide (ekstrarenal kayıp, tiazid, CSW, adrenal yetmezlik) indüksiyonda derin hipotansiyon görülebilir; önce izotonik volüm optimizasyonu yapılır ve Propofol/indüksiyon dozu yavaş titre edilir. Kronik hiponatremide inhalasyon MAC değeri düşebileceğinden aşırı derin anesteziden kaçınılır.',
        'Opioid ve Antiemetik Stratejisi: Hem ağrı hem bulantı-kusma hem de yüksek doz opioidler güçlü non-ozmotik ADH salınımını tetikler; multimodal analjezi (rejyonal blok, parasetamol) ve güçlü PONV profilaksisi (deksametazon + ondansetron) postoperatif hiponatremi derinleşmesini azaltır.',
      ],
      ventilationFluidPosition: [
        'Sıvı Seçimi (Altın Kural): Hipotonik sıvılar (%5 dekstroz tek başına, %0,45 NaCl) kesinlikle verilmez. Akut/ağır hiponatremi, TURP sendromu veya KİB artışı riskinde Ringer Laktat (Na⁺ 130 mEq/L) yerine %0,9 NaCl (Na⁺ 154 mEq/L) veya kontrollü %3 NaCl kullanılır. Kronik ağır hiponatremide büyük hacimli %0,9 SF resüsitasyonunun (özellikle hipovolemide ADH kapanınca) Na⁺’yı saatler içinde aşırı yükseltebileceği unutulmamalıdır!',
        'TURP Cerrahi Güvenlik Sınırları: İrrigasyon torbası yüksekliği ≤ 60 cm, rezeksiyon süresi < 60 dk (mümkünse bipolar/%0,9 SF); hipotermiyi önlemek için irrigasyon sıvısı ısıtılır ve hasta kor sıcaklığı ≥ 36,5 °C tutulur.',
      ],
      emergenceAndExtubation: [
        'Gecikmiş Uyanma Ayırıcı Tanısı: Na⁺ < 125–130 mEq/L veya TURP sonrası gecikmiş uyanma/ajitasyon geliştiğinde ilk refleks anında direkt ISE kan gazı Na⁺, glukoz, PaCO₂ ve ozmolar açık kontrolüdür (rezidüel anestezik sanıp zaman kaybetme!).',
        'Ekstübasyon Kriteri: Aktif nöbet, ilerleyen beyin ödemi, akut ağır hiponatremi (< 120 mEq/L) veya TURP kaynaklı akciğer ödemi varsa ekstübasyon ertelenip hasta entübe şekilde YBÜ’ye devredilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'YBÜ / Yakın İzlem Endikasyonu: Başlangıç Na⁺ < 125 mEq/L olan, intraoperatif %3 NaCl / DDAVP alan, TURP sendromu geçiren veya yüksek ODS riskli tüm hastalar ilk 24–48 saat YBÜ veya yüksek bağımlılık ünitesinde izlenmelidir.',
        'Sıkı Seri Na⁺ ve İdrar Takibi: Aktif düzeltme sırasında ilk 24–48 saatte 2–4 saatte bir (akut semptomda 1–2 saatte bir) serum Na⁺, saatlik idrar çıkışı ve poliüri gelişirse spot idrar ozmolalitesi izlenir.',
      ],
      analgesiaStrategy: [
        'Non-Ozmotik ADH Baskılama Odaklı Analjezi: Kontrolsüz postoperatif ağrı ve bulantı güçlü ADH uyarısı yaratır; rejyonal analjezi, parasetamol ve agresif PONV tedavisiyle opioid ihtiyacı en aza indirilir (NSAİİ’ler böbrekte prostaglandin inhibisyonuyla serbest su atılımını daha da bozabileceğinden hiponatremik/SIADH/KKY hastalarında dikkatle kısıtlanır).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Gecikmiş ODS İzlemi (2–6 Gün): ODS bulguları (dizartri, disfaji, davranış değişikliği, okülomotor felç, spastik kuadriparezi, nöbet) aşırı düzeltmeden hemen sonra değil, tipik olarak 2–6 gün sonra iki fazlı (önce iyileşme, sonra kötüleşme) ortaya çıkar; şüphede kraniyal MR (pons/ekstrapontin T2/FLAIR hiperintensitesi) çekilir.',
        'Aşırı Düzeltme Kurtarma (Re-lowering): 24 saatlik tavan (standart > 8 mEq/L, yüksek risk > 6 mEq/L) aşılırsa vakit kaybetmeden DDAVP 2 mcg IV + %5 dekstroz (3 mL/kg/sa veya hedefe kadar) ile serum Na⁺ güvenli sınırın altına geri indirilir; kanıtlanmış aşırı düzeltmede geç kalmadan geri-indirme ODS gelişimini önleyebilir veya hafifletebilir.',
        'Postoperatif İdame Sıvısı: Hastanın oral alımı açılana dek rutin postoperatif idame sıvısı olarak hipotonik solüsyon yerine izotonik kristaloid tercih edilir ve tiazid/SSRI gibi tetikleyici ilaçlar hekimiyle yeniden düzenlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hyponatremia-dx-algorithm',
      title: '4 Adımlı Hızlı Hiponatremi Ayırıcı Tanı & SIADH vs CSW Özeti',
      badge: 'Tanı Akışı',
      tone: 'indigo',
      items: [
        'Adım 1 — Gerçek Hipotonisiteyi Doğrula (Posm < 275 mOsm/kg): Direkt ISE kan gazı Na⁺ ile lipemi/paraproteinemi psödohiponatremisini dışla; glukoz için Katz (+1,6 / +100 mg/dL ≤ 400) veya Hillier (+2,4 > 400) düzeltmesi yap; TURP’ta ozmolar açığı (> 10 mOsm/kg) kontrol et.',
        'Adım 2 — İdrar Ozmolalitesi (Uosm): Uosm ≤ 100 mOsm/kg (dansite ≤ 1,003) → ADH baskılı (primer polidipsi, bira potomanisi, “tea-and-toast” düşük solüt alımı; normal beslenme veya %0,9 SF anında masif akuarez ve ODS tetikleyebilir!). Uosm > 100 mOsm/kg → ADH aktif, Adım 3’e geç.',
        'Adım 3 — İdrar Na⁺ ve Volüm Durumu: UNa < 30 mEq/L + Hipovolemik = ekstrarenal kayıp (kusma/diyare/3. boşluk → %0,9 SF); UNa < 30 mEq/L + Hipervolemik = KKY, siroz, nefrotik sendrom (sıvı/tuz kısıtlama + kıvrım diüretiği). UNa > 30 mEq/L + Övolemik = SIADH, sekonder adrenal yetmezlik, ağır hipotiroidi (TSH & kortizol dışla!). UNa > 30 mEq/L + Hipovolemik = tiazid, CSW, primer adrenal yetmezlik.',
        'Adım 4 — SIADH vs CSW (Nörocerrahi/SAK): Her ikisinde de UNa > 30 mEq/L, Uosm > 100 mOsm/kg ve düşük serum ürik asit görülür; ancak SIADH övolemik/hafif hipervolemik ve normal-düşük idrar çıkışlıdır (tedavi: sıvı kısıtlaması [Furst < 0,5] / oral üre / %3 NaCl), CSW ise hipovolemik, yüksek idrar çıkışlı (> 150–200 mL/sa) ve negatif sıvı dengelidir (tedavi: %0,9 SF / %3 NaCl + fludrokortizon — sıvı kısıtlamak vazospazm yapar!).',
      ],
    },
    {
      id: 'turp-and-ddavp-clamp',
      title: 'TURP Sendromu & DDAVP Clamp / Aşırı Düzeltme Kurtarma Protokolü',
      badge: 'Ameliyathane & YBÜ',
      tone: 'amber',
      items: [
        'TURP / Histeroskopi Sendromu Mekanizması: %1,5 glisin (~200 mOsm/L) emilimi ortalama 10–30 mL/dk hızla gerçekleşir; 1 L emilim serum Na⁺’yı yaklaşık 5–8 mEq/L düşürür. Spinal anestezide ilk belirtiler huzursuzluk, bulanık görme/geçici körlük (glisin retinal toksisitesi), baş ağrısı, bulantı, hipertansiyon + refleks bradikardidir; ilerlerse hipotansiyon, akciğer ödemi, nöbet ve koma gelişir.',
        'Proaktif DDAVP Clamp (Yüksek ODS Riskli Na⁺ ≤ 120 mEq/L): Baştan DDAVP 2 mcg IV/SC (6–8 sa arayla, 24–48 sa) ile endojen su diürezi kilitlenir ve eş zamanlı yavaş %3 NaCl (Adrogue-Madias ile hesaplanan, genellikle 15–30 mL/sa) ile Na⁺ hedefi olan 4–6 mEq/L/24 sa öngörülebilir biçimde elde edilir.',
        'Kurtarıcı DDAVP & Geri-İndirme (Re-lowering): İdrar çıkışı > 100 mL/sa (dilüe idrar) olursa veya 24 saatlik artış sınırı (standart > 8, yüksek risk > 6 mEq/L) aşılırsa hemen %3 NaCl / %0,9 SF durdurulur, DDAVP 2 mcg IV/SC yapılır ve %5 Dekstroz 3 mL/kg/sa infüzyonuyla (2 saatte bir kan gazı Na⁺ izlenerek) serum Na⁺ güvenli tavanın altına geri indirilir.',
      ],
      note: 'Tüm Adrogue-Madias, Katz/Hillier, Furst oranı ve serbest su geri-indirme hesaplamaları için aşağıdaki Sodyum Hesaplayıcısı ve İnteraktif İnfografik kısayollarını kullanabilirsiniz.',
    },
  ],
  crisisProtocol: {
    title: 'Akut Hiponatremik Beyin Ödemi / TURP Sendromu & Aşırı Düzeltme (ODS Riski) Krizi',
    subtitle:
      'İki zıt acil: Akut semptomatik beyin ödeminde gecikmek öldürür; kronik zeminde aşırı hızlı düzeltmek ODS ile kalıcı sakat bırakır',
    triggers: [
      'TURP / histeroskopide uzun rezeksiyon (> 60 dk) ve yüksek torba (> 60 cm) ile glisin/sorbitol emilimi',
      'Postoperatif veya obstetrik (oksitosin) non-ozmotik ADH fırtınasında hipotonik sıvı infüzyonu',
      'Ağır kronik hiponatremide (alkol, malnütrisyon, tiazid, bira potomanisi) %0,9 SF veya KCl sonrası ani akuarez patlaması',
    ],
    recognition: [
      'Akut Beyin Ödemi / TURP: Ani huzursuzluk, görme bulanıklığı / geçici körlük, kusma, derin konfüzyon, jeneralize nöbet, Cushing triadı (hipertansiyon + bradikardi), kardiyorespiratuvar arrest veya ekstübasyon sonrası uyanamama',
      'Aşırı Düzeltme / ODS Tehlikesi: Kronik hiponatremide saatlik idrar çıkışının aniden > 100 mL/sa (berrak, dansite ≤ 1,005) fırlaması ve kontrol kan gazında Na⁺ artışının 24 saatlik tavanı (> 6–8 mEq/L) aşması',
    ],
    immediateSteps: [
      '1. AKUT AĞIR SEMPTOM / NÖBET / TURP SENDROMUNDA: TURP/histeroskopiyi DERHAL sonlandır (kanama kontrolü yapıp çık!), %100 O₂ ile hava yolunu koru (koma/nöbette RSI + normokapni) ve süre/etiyoloji beklemeden 100–150 mL (düşük kiloda 2 mL/kg) %3 NaCl IV bolusunu 10–20 dk’da uygula!',
      '2. BOLUS TEKRARI VE SINIR: 20 dk sonra ağır nörolojik bulgu sürüyorsa 100–150 mL %3 NaCl bolusunu en fazla 2–3 kez tekrarla (ilk hedef +4–6 mEq/L artış); eş zamanlı direkt ISE kan gazı Na⁺, K⁺, glukoz ve ozmolar açık gönder; yalnızca belirgin pulmoner ödem/hipervolemi varsa düşük doz IV furosemid (10–20 mg) ekle; nöbet sürerse IV benzodiazepin (Midazolam/Lorazepam) ver.',
      '3. KRONİK HASTADA ANİ AKUAREZ (> 100 mL/sa) VEYA AŞIRI DÜZELTME (> 6–8 mEq/L/24 sa) GELİŞİRSE: Tüm sodyum içeren infüzyonları hemen durdur, derhal DDAVP 2 mcg IV/SC uygula ve %5 Dekstroz (3 mL/kg/sa) ile 2 saatte bir kan gazı Na⁺ kontrol ederek sodyumu güvenli tavanın altına geri indir!',
    ],
    portalEmergencyHref: '#infografik=sodium-disorders-icu',
    portalEmergencyLabel: 'Sodyum Bozuklukları İnteraktif Protokol & Akış Şemasını Aç',
  },
  quickChecklist: [
    'Direkt ISE kan gazı Na⁺ doğrulandı; hiperglisemide Katz/Hillier düzeltmesi, TURP’ta ozmolar açık kontrol edildi',
    'Süre (< 48 sa akut vs ≥ 48 sa/belirsiz kronik), nörolojik semptom şiddeti ve ODS risk faktörleri (alkol, malnütrisyon, siroz, hipokalemi, Na⁺ ≤ 105) belirlendi',
    'Elektif cerrahi eşiği doğrulandı (< 125 veya semptomatik = ertele; 125–129 = majör elektifte ≥ 130 hedefle; 130–134 kronik asemptomatik = ilerlenebilir)',
    'Övolemik hiponatremide SIADH öncesi TSH ve sabah kortizolü değerlendirildi; nörocerrahi/SAK’ta CSW vs SIADH ayrımı yapıldı',
    'Hipotonik sıvılar (ve akut/ağır vakada Ringer Laktat) dışlandı; KCl replasmanının Na⁺’yı yükselttiği hesaba katıldı',
    'Acil bolus için %3 NaCl ve kronik aşırı düzeltme/ani akuarez (> 100 mL/sa) için DDAVP 2 mcg IV + %5 dekstroz hazırlandı; 1–4 saatte bir direkt ISE Na⁺ planlandı',
  ],
  contextualLinks: [
    {
      label: 'Sodyum Bozuklukları İnteraktif İnfografik (Hiponatremi / Hipernatremi · SIADH vs CSW · Vakalar)',
      href: '#infografik=sodium-disorders-icu',
      badge: 'İnfografik',
    },
    {
      label: 'Sodyum Düzeltme Hesaplayıcısı (Adrogue-Madias · Katz/Hillier · Furst · DDAVP Clamp)',
      href: '#tedavi=sodium',
      badge: 'Hesaplayıcı',
    },
    {
      label: 'Hipernatremi (Zıt Ozmolar Spektrum · Santral DI & Trifazik Hipofiz Yanıtı)',
      href: '#arac=comorbidities&sub=hypernatremia',
      badge: 'Renal',
    },
    {
      label: 'Yatak Başı AKG & Elektrolit Analizi (Direkt ISE Na⁺ · Ozmolarite · Asit-Baz)',
      href: '#arac=abg',
      badge: 'AKG',
    },
    {
      label: 'Adrenal Kriz Protokolü (SIADH Dışlama & Kortizol Sonrası Akuarez Yönetimi)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil',
    },
    {
      label: 'Miksödem Koması Protokolü (Ağır Hipotiroidi İlişkili Hiponatremi)',
      href: '#arac=emergencies&sub=myxedema-coma',
      badge: 'Acil',
    },
    {
      label: 'Subaraknoid Kanama — SAK (Serebral Tuz Kaybı vs SIADH & Vazospazm Koruması)',
      href: '#arac=comorbidities&sub=subarachnoid-hemorrhage',
      badge: 'Nöro',
    },
    {
      label: 'Siroz & Portal Hipertansiyon (Hipervolemik Hiponatremi & Yüksek ODS Riski)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Ağır Malnütrisyon & Yeme Bozuklukları (Bira Potomanisi / Malnütrisyon ODS Riski)',
      href: '#arac=comorbidities&sub=malnutrition-and-eating-disorders',
      badge: 'Özel Pop.',
    },
    {
      label: 'Hidrokortizon Protokolü (Sekonder Adrenal Yetmezlik & Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Furosemid Protokolü (Hipervolemik Hiponatremi & TURP Akciğer Ödemi)',
      href: '#tedavi=furosemide',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Spasovski G, Vanholder R, Allolio B, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia (ESE / ESICM / ERA-EDTA). Eur J Endocrinol / Intensive Care Med. 2014;170(3):G1–G47.',
      type: 'guideline',
      note: 'Gerçek hipotonik hiponatremi tanı akışı, ağır/orta semptomda 150 mL %3 NaCl bolusu, Furst oranı, SIADH/CSW ayrımı ve aşırı düzeltmede DDAVP + %5 dekstroz geri-indirme protokolü.',
    },
    {
      citation:
        'Verbalis JG, Goldsmith SR, Greenberg A, et al. Diagnosis, evaluation, and treatment of hyponatremia: expert panel recommendations. Am J Med. 2013;126(10 Suppl 1):S1–S42.',
      type: 'guideline',
      note: 'Yüksek ODS risk grupları (alkolizm, malnütrisyon, karaciğer hastalığı, hipokalemi, Na⁺ ≤ 105 mEq/L) için ≤ 4–6 mEq/L/24 sa düzeltme hedefi, proaktif DDAVP clamp ve K⁺–Na⁺ Edelman etkileşimi.',
    },
    {
      citation:
        'Baek SH, Jo YH, Ahn S, et al. Risk of Overcorrection in Rapid Intermittent Bolus vs Slow Continuous Infusion Therapies of Hypertonic Saline for Patients With Symptomatic Hyponatremia: The SALSA Randomized Clinical Trial. JAMA Intern Med. 2021;181(1):81–92.',
      type: 'trial',
      note: 'Semptomatik hiponatremide hızlı aralıklı %3 NaCl bolus tedavisinin sürekli infüzyona kıyasla daha düşük geri-indirme ihtiyacı ve daha güvenli ilk düzeltme sağladığını gösteren randomize kontrollü çalışma.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Fluid, Electrolyte, and Acid-Base Disorders & Gravenstein D. Transurethral resection of the prostate (TURP) syndrome: a review of the pathophysiology and management. Anesth Analg. 1997;84(2):438–446.',
      type: 'textbook',
      note: 'Perioperatif hiponatremi erteleme eşikleri, MAC ve anestezik etkileşimleri, postoperatif non-ozmotik ADH fırtınası ve TURP/histeroskopi sendromu yönetimi.',
    },
  ],
};
