import { ComorbidityDefinition } from '../../types/comorbidities';

export const obstructiveSleepApnea: ComorbidityDefinition = {
  id: 'obstructive-sleep-apnea',
  name: 'Obstrüktif Uyku Apnesi (OUA / OSA)',
  englishName:
    'Obstructive Sleep Apnea (OSA · OSAS) & Obesity Hypoventilation Syndrome (OHS) — Airway, Opioid-Sparing & Perioperative CPAP Protocol',
  shortCode: 'OSA / OUA',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  aliases: [
    'Obstrüktif Uyku Apnesi',
    'Obstrüktif Uyku Apne Sendromu',
    'Obstructive Sleep Apnea',
    'OSA',
    'OSAS',
    'OUA',
    'OUAS',
    'STOP-Bang',
    'AHI',
    'CPAP',
    'BiPAP',
    'Obezite Hipoventilasyon Sendromu',
    'OHS',
    'Pickwick',
    'REM Rebound',
    'OIRD',
    'OIVI',
    'Hipoglossal Sinir Stimülatörü',
    'Inspire',
  ],
  tags: [
    { label: 'Cerrahi Hastalarda %10–25 · ~%80 Tanısız!', tone: 'amber' },
    { label: 'Zor Maske (3–4×) & Zor Entübasyon (2–3×)', tone: 'rose' },
    { label: 'Opioid-Sparing · BZD & Bazal PCA ❌ · TOFR ≥ 0,95', tone: 'indigo' },
    { label: 'Ev CPAP’ını Hemen Tak · Post-op 2.–4. Gece REM Rebound!', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · SASM 2016/2018/2020 · ASA OSA 2014 · ATS OHS 2019 · PRODIGY 2020 · STRONGER 2020 · Stoelting’s 8. Baskı',
  summary:
    'Obstrüktif Uyku Apnesi (**OSA / OUA**), uyku sırasında üst havayolu faringeal dilatör kaslarının (özellikle genioglossus) tonus kaybına bağlı tekrarlayan kısmi (**hipopne**) veya tam (**apne**) üst havayolu tıkanması, intermittan hipoksemi, hiperkapni ve sempatik deşarjlarla seyreden yüksek riskli bir solunum bozukluğudur. Cerrahi popülasyonda **%10–25** sıklıkta görülür ve hastaların **~%80’i ameliyat öncesi tanı almamıştır**. Perioperatif süreçte **zor maske ventilasyonu (3–4×)**, **zor entübasyon (2–3×)**, **opioid/sedatif/rezidüel NMB’ye aşırı duyarlılık**, **postoperatif solunum depresyonu (OIRD)**, atriyal fibrilasyon ve ani gece ölümleri (**dead-in-bed sendromu**) riskini belirgin artırır. Altın strateji: (1) **STOP-Bang** ile pre-op tarama ve **serum `HCO₃⁻ ≥ 27 mmol/L`** saptanırsa **Obezite Hipoventilasyon Sendromu (OHS)** dışlaması, (2) **Ramped pozisyon + CPAP/NIV preoksijenasyon + 1. basamak videolaringoskop**, (3) mümkünse **rejyonal anestezi + multimodal opioid-sparing analjezi** (benzodiazepin ve bazal PCA infüzyonundan kaçınma), (4) **kantitatif TOF (`TOFR ≥ 0,95`) + Sugammadeks + tam uyanık semi-upright ekstübasyon** ve (5) hastanın **kendi CPAP/BiPAP cihazının PACU’da derhal başlatılmasıdır**.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) SEDATİF PREMEDİKASYON (ÖZELLİKLE BENZODİAZEPİN) VE BAZAL (SÜREKLİ) İNFÜZYONLU OPİOİD PCA KESİNLİKLE KAÇINILMALI — OPİOİD + BENZODİAZEPİN VEYA GABAPENTİNOİD SİNERJİSİ MONİTÖRSÜZ SERVİSTE ANİ SOLUNUM ARRESTİ (“DEAD-IN-BED”) YAPAR! 2) EK OKSİJEN TUZAĞINA DÜŞME: YÜKSEK AKIMLI EK O₂ VERİLİRKEN NABIZ OKSİMETRESİ (%96–99) HİPOVENTİLASYONU MASKELER — SESSİZ HİPERKAPNİ → CO₂ NARKOZU → ANİ ARREST GELİŞİR (EtCO₂ + SEDASYON SKORU + CPAP ŞART)! 3) SERUM HCO₃⁻ ≥ 27 mmol/L + BMI ≥ 30 OLAN HASTADA OHS (PİCKWİCK) ATLANMAMALIDIR (AKG ÇEK)! 4) DERİN EKSTÜBASYON YAPMA VE HASTANIN EV CPAP/BiPAP CİHAZINI POST-OP ASLA GECİKTİRME! 5) PEDİATRİK OSA / ADENOTONSİLLEKTOMİDE KODEİN VE TRAMADOL KESİNLİKLE KONTRENDİKEDİR (FDA)!',
  },
  cockpitHighlights: [
    {
      label: 'Pre-op Tarama & OHS Eşiği',
      value: 'STOP-Bang ≥ 5 · HCO₃⁻ ≥ 27',
      detail: 'İzole OSA şüphesi tek başına cerrahiyi ertelemez; ancak HCO₃⁻ ≥ 27 mmol/L ise AKG ile OHS (PaCO₂ > 45) dışla!',
      tone: 'amber',
    },
    {
      label: 'Havayolu & Ekstübasyon',
      value: 'Ramped · VL · Tam Uyanık',
      detail: 'Zor maske 3–4×! CPAP/NIV preoksijenasyon + apneik O₂ + 1. basamak VL · 30–45° baş yukarı uyanık ekstübasyon.',
      tone: 'rose',
    },
    {
      label: 'Opioid & NMB Güvenliği',
      value: 'Opioid-Sparing · TOFR ≥ 0,95',
      detail: 'Rejyonal/multimodal ilk tercih; BZD & bazal PCA ❌; Sugammadeks rezidüel faringeal güçsüzlüğü ve PPC’yi azaltır!',
      tone: 'indigo',
    },
    {
      label: 'Post-op CPAP & REM Rebound',
      value: 'Ev CPAP Hemen · 2.–4. Gece!',
      detail: 'Kendi CPAP cihazını ameliyat günü getirsin! En derin apneler 2.–4. post-op gecede (REM rebound) görülür.',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Faringeal Kollaps & Anestezik/NMB Duyarlılığı: OSA’da daralmış orofarinks (yumuşak doku fazlalığı, büyük dil, retrognati) uyanıklıkta genioglossus gibi üst havayolu dilatör kaslarının telafi edici aktivitesiyle açık kalır. İnhalasyon ajanları, propofol, benzodiazepinler, opioidler ve **hafif rezidüel NMB (`TOFR 0,70–0,85`) dahi** bu dilatör kasları diyaframdan çok daha önce ve şiddetle baskılayarak anında üst havayolu obstrüksiyonuna yol açar.',
    'Kronik İntermittan Hipoksi → Opioid Aşırı Duyarlılığı & OIRD: Tekrarlayan nokturnal desatürasyonlar santral μ-opioid reseptör up-regülasyonuna ve hiperkapnik/hipoksik solunum yanıtının körelmesine neden olur. Bu nedenle OSA hastaları standart opioid dozlarında dahi ciddi **Opioid-İndüklü Ventilatuar Yetmezlik (OIVI / OIRD)** geliştirir; PRODIGY çalışmasında serviste parenteral opioid alan hastalarda sürekli kapnografi ile %46 oranında OIRD saptanmıştır.',
    'Kardiyopulmoner Sekeller & OHS (Pickwick) Ayrımı: Kronik intermittan hipoksi + intratorasik negatif basınç dalgalanmaları → **dirençli hipertansiyon**, **atriyal fibrilasyon**, sol ventrikül diyastolik disfonksiyonu, **Grup 3 pulmoner hipertansiyon** ve **sağ ventrikül yetmezliğine (kor pulmonale)** ilerler. Eşlik eden **Obezite Hipoventilasyon Sendromu (OHS: BMI ≥ 30 + gündüz uyanık `PaCO₂ > 45 mmHg` + `HCO₃⁻ ≥ 27 mmol/L`)** perioperatif solunum yetmezliği ve mortaliteyi izole OSA’ya göre kat kat artırır!',
    'Postoperatif “REM Rebound” (2.–4. Gece) & Ek O₂ “Sessiz Hiperkapni” Tuzağı: Cerrahi stres, genel anestezi ve opioidler 0.–1. gecede REM uykusunu baskılar; **2.–4. post-op gecelerde** güçlü **REM rebound** gelişir (maksimal faringeal kas atonisi → en uzun apneler, derin hipoksemi, miyokard iskemisi, aritmi ve ani ölüm!). Bu dönemde yalnız ek O₂ verilmesi SpO₂’yi yapay olarak %96–99’da tutarak ağır hiperkapniyi ve CO₂ narkozunu gizler!',
  ],
  severityClassification: {
    title: 'OSA Şiddet Sınıflaması (AASM), STOP-Bang Risk Katmanlaması & OHS Ayrımı',
    rows: [
      {
        stage: 'Hafif OSA (AHI 5–14 / sa · STOP-Bang 0–2)',
        criteria: 'Saatte 5–14 apne/hipopne, hafif desatürasyon, eşlik eden komorbidite yok veya tam kontrollü',
        anestheticImplication:
          'Düşük–orta riskli elektif ve günübirlik cerrahiler genellikle güvenle yapılabilir. Yine de opioid-sparing strateji, uyanık ekstübasyon ve tam NMB derlenmesi (`TOFR ≥ 0,90`) uygulanır.',
      },
      {
        stage: 'Orta OSA (AHI 15–29 / sa · STOP-Bang 3–4)',
        criteria: 'Saatte 15–29 olay; STOP-Bang 3–4 olup ek olarak (Erkek VEYA BMI > 35 VEYA Boyun > 40 cm VEYA HCO₃⁻ ≥ 28) varsa YÜKSEK RİSK kabul edilir!',
        anestheticImplication:
          'Zor havayolu hazırlığı, rejyonal/multimodal analjezi, CPAP kullanımı ve PACU’da uzatılmış gözlem gerekir. CPAP uyumlu + minimal opioid gerektiren seçilmiş vakalar günübirlik olabilir.',
      },
      {
        stage: 'Ağır OSA (AHI ≥ 30 / sa · STOP-Bang 5–8)',
        criteria: 'Saatte ≥ 30 olay, derin nokturnal desatürasyon (SpO₂ nadir < %80–85), sık HT/AF/KAH eşlik eder',
        anestheticImplication:
          '**Yüksek perioperatif risk!** Ramped + CPAP/NIV preoksijenasyon + 1. basamak VL, Sugammadeks (`TOFR ≥ 0,95`), opioid-sparing rejim, PACU’da derhal CPAP. Tedavisiz/uyumsuz ağır OSA + sistemik opioid gereksiniminde **yatışlı sürekli monitörizasyon (SpO₂ + EtCO₂)** şarttır.',
      },
      {
        stage: 'OHS / Pickwick Sendromu (BMI ≥ 30 + Gündüz PaCO₂ > 45 mmHg)',
        criteria: 'Gündüz kronik hiperkapni, serum venöz `HCO₃⁻ ≥ 27 mmol/L`, gündüz SpO₂ < %94, %90’ında ağır OSA + sıklıkla Grup 3 Pulmoner HT / kor pulmonale',
        anestheticImplication:
          '**EN YÜKSEK RİSK GRUBU — GÜNÜBİRLİK CERRAHİ KESİNLİKLE YASAK!** Elektif cerrahi öncesi AKG + EKO + BiPAP/PAP optimizasyonu değerlendirilir; kör yüksek-FiO₂ O₂’den kaçınılır (`SpO₂ hedef %88–92`), post-op YBÜ/ara YBÜ + BiPAP zorunludur!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Pre-op STOP-Bang Tara + Serum HCO₃⁻ ≥ 27 mmol/L Varsa OHS’yi (AKG) Mutlaka Dışla!',
      content:
        'OSA hastalarının ~%80’i tanısız gelir. Her erişkinde **STOP-Bang** sorgula (≥ 5 yüksek risk). **SASM 2016 kuralı:** Stabil, komorbiditeleri kontrol altında izole OSA şüphesi tek başına elektif cerrahiyi erteleme nedeni değildir — hastayı **“bilinen OSA gibi”** yönet! Ancak **BMI ≥ 30 + venöz `HCO₃⁻ ≥ 27 mmol/L`**, gündüz hipoksemi (`SpO₂ < %94`) veya sağ kalp yetmezliği bulgusu varsa **OHS ve pulmoner HT** açısından AKG + EKO değerlendir.',
    },
    {
      number: 2,
      title: 'Zor Maske (3–4×) & Hızlı Desatürasyon İçin Ramped + CPAP/NIV Preoksijenasyon + 1. Basamak VL!',
      content:
        'İndüksiyon öncesi hastayı **HELP / Ramped pozisyona** al (dış kulak yolu–sternal çentik aynı yatay düzlemde!). **Baş 25–30° yukarıda**, **CPAP/PEEP 5–10 cmH₂O (veya NIV / HFNO)** ile `EtO₂ > %85–90` olana dek preoksijenle ve laringoskopi süresince **apneik oksijenasyon** (nazal kanül / HFNO) sürdür. İki elli maske + oral/nazal airway + **videolaringoskop** odada hazır olsun; çoklu ağır zor havayolu öngörüsü varsa **uyanık fleksibl entübasyon** planla.',
    },
    {
      number: 3,
      title: 'Mümkünse Rejyonal / Nöraksiyel Anesteziyi Seç — Sedasyonu Minimal ve EtCO₂ Altında Tut!',
      content:
        'SASM 2018 ve ASA 2014, mümkün olan tüm vakalarda genel anestezi yerine **periferik sinir blokları, nöraksiyel veya lokal anesteziyi** önerir (havayolu manipülasyonu ve sistemik opioid yükünü keskin azaltır). *Tuzak:* Rejyonal/MAC altında derin propofol/midazolam sedasyonu OSA’da anında havayolu obstrüksiyonu yapar — **mutlaka sürekli EtCO₂ (kapnografi)** kullan ve nöraksiyel hidrofilik opioid (morfin) kullanıldıysa 24 saat sık solunum takibi yap.',
    },
    {
      number: 4,
      title: 'Benzodiazepin & Gabapentinoid + Opioid Sinerjisinden Kaçın — Multimodal Opioid-Sparing Analjezi Kur!',
      content:
        'Midazolam premedikasyonu faringeal tonusu çökertir; **gabapentin/pregabalin + opioid** kombinasyonu OSA’da ölümcül solunum depresyonu riskini artırır (FDA 2019 uyarısı). Temel ağrı kontrolünü **parasetamol + NSAİİ + rejyonal blok/infiltrasyon + düşük doz Ketamin + IV Lidokain + Deksmedetomidin + Deksametazon** üzerine kur. Sistemik opioid şartsa kısa etkili ajanlarla titre et; opioid-naif OSA’da **PCA’ya ASLA bazal (sürekli) infüzyon koyma!**',
    },
    {
      number: 5,
      title: 'Kantitatif TOF (`TOFR ≥ 0,95`) & Sugammadeks Olmadan Asla Ekstübe Etme!',
      content:
        'OSA hastalarında **TOFR 0,75–0,85** gibi hafif rezidüel kürarizasyon dahi üst havayolu dilatör kaslarını felç ederek post-op obstrüksiyon ve re-entübasyona yol açar. STRONGER (2020) ve STIL-STRONGER (2022) çalışmalarında **Sugammadeks**, Neostigmine kıyasla postoperatif solunum yetmezliği ve pulmoner komplikasyonları anlamlı azaltmıştır. Yalnızca **kantitatif TOF ≥ 0,90 (tercihen ≥ 0,95)** kanıtlandıktan sonra ekstübe et!',
    },
    {
      number: 6,
      title: 'Yalnızca Tam Uyanık, 30–45° Semi-Upright / Lateral Pozisyonda Ekstübe Et & Ev CPAP’ını Hemen Tak!',
      content:
        'Derin ekstübasyon OSA’da **kesinlikle yapılmamalıdır**. Hasta komutlara uyuyor, başını kaldırıyor, spontan solunumu düzenli ve normotermikken **30–45° baş yukarı (veya lateral)** pozisyonda ekstübe et. Hastanın ameliyat sabahı getirdiği **kendi CPAP/BiPAP cihazı** PACU’da uykuya meyilli olduğu anda (cerrahi kontrendikasyon yoksa — örn. kafa tabanı/transsfenoidal kaçak hariç) derhal uygulanmalıdır.',
    },
    {
      number: 7,
      title: 'PACU “Stres Testi”ni Uygula & Ek O₂’nin Hiperkapniyi Maskelemesine İzin Verme!',
      content:
        'SASM/ASA uyarınca PACU’da tekrarlayan solunum olayı (**apne ≥ 10 sn**, **solunum < 8/dk**, **SpO₂ < %90** veya **ağrı-sedasyon uyumsuzluğu**) görülen hiçbir hasta günübirlik taburcu edilmez — serviste kritik solunum olayı riski çok yüksektir! Yatan hastalarda **sürekli nabız oksimetresi + mümkünse kapnografi (EtCO₂) + Pasero sedasyon skoru** izle; en yüksek riskin **ilk 24 saat (opioid zirvesi)** ve **2.–4. gece (REM rebound)** olduğunu unutma.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Rutin Benzodiazepin Premedikasyonu (Midazolam, Diazepam, Lorazepam)',
        detail:
          'Üst havayolu faringeal dilatör kaslarını (genioglossus) hızla baskılar; opioidlerle sinerjik ağır solunum depresyonu ve post-op deliryum/apne ataklarına yol açar.',
        alternative: 'Sözel anksiyoliz; kesin gerekirse çok düşük titre Deksmedetomidin veya yakın EtCO₂ monitörizasyonu altında minimal doz',
      },
      {
        agent: 'Opioid PCA’da Bazal (Sürekli Arka Plan) İnfüzyon',
        detail:
          'Opioid-naif OSA hastalarında uyku/REM sırasında solunum dürtüsü düştüğünde sürekli opioid akışı kümülatif OIRD ve “dead-in-bed” kardiyopulmoner arreste neden olur.',
        alternative: 'Yalnız talep (bolus-only) PCA + multimodal non-opioid zemin + sık sedasyon/EtCO₂ izlemi',
      },
      {
        agent: 'Gabapentinoid (Gabapentin / Pregabalin) + Sistemik Opioid Kombinasyonu',
        detail:
          'FDA 2019 siyah kutu uyarısı: OSA, KOAH ve ileri yaşta gabapentinoidlerin opioid/SSS depresanlarıyla kombinasyonu ciddi ve ölümcül solunum depresyonu riskini belirgin artırır.',
        alternative: 'Parasetamol, NSAİİ, rejyonal blok, IV Lidokain, düşük doz Ketamin, Deksametazon',
      },
      {
        agent: 'Pediatrik OSA / Adenotonsillektomide Kodein ve Tramadol',
        detail:
          'CYP2D6 ultra-hızlı metabolizör çocuklarda öngörülemez masif morfin dönüşümü → ani solunum arresti ve ölüm (FDA kesin kontrendikasyon!).',
        alternative: 'Parasetamol + İbuprofen + Deksametazon + gerekirse %50 azaltılmış titre IV Morfin/Fentanil (monitörize yatak)',
      },
      {
        agent: 'Derin Ekstübasyon & Kantitatif TOF Olmadan “Klinik” NMB Derlenmesi',
        detail:
          'OSA’da derin ekstübasyon ağır laringospazm ve düzeltilemez üst havayolu obstrüksiyonuna yol açar; hafif rezidüel NMB (TOFR < 0,90) faringeal kollapsı tetikler.',
        alternative: 'Kantitatif TOFR ≥ 0,95 + Sugammadeks + tam uyanık semi-upright ekstübasyon',
      },
    ],
    caution: [
      {
        agent: 'Sistemik Uzun Etkili Opioidler (Morfin, Hidromorfon, Oksikodon, Meperidin)',
        detail:
          'OSA’da santral opioid duyarlılığı artmıştır; uzamış sedasyon ve hiperkapnik arrest riski yüksektir. Zorunluysa başlangıç dozları **%30–50 azaltılarak** titre edilmeli ve sürekli SpO₂/EtCO₂ altında verilmelidir.',
      },
      {
        agent: 'Nöraksiyel Hidrofilik Opioidler (İntratekal / Epidural Morfin)',
        detail:
          'Lipofilik fentanil/sufentanile kıyasla rostral BOS yayılımıyla **6–24 saat sonra geç solunum depresyonu** yapabilir. Kullanılacaksa düşük doz seçilmeli ve en az 24 saat saatlik solunum/sedasyon + sürekli oksimetri/kapnografi protokolü uygulanmalıdır.',
      },
      {
        agent: 'Kör Yüksek-FiO₂ Ek Oksijen (Özellikle OHS / Kronik Hiperkapnik OSA’da)',
        detail:
          'Ek O₂ hipoventilasyon ve apneyi düzeltmez, yalnızca SpO₂’yi maskeler (sessiz hiperkapni!). OHS hastalarında ek olarak hipoksik dürtü baskılanması ve Haldane/absorpsiyon atelektazisiyle PaCO₂’yi hızla fırlatır — hedef `SpO₂ %88–92` (OHS) ve CPAP/BiPAP önceliklidir!',
      },
      {
        agent: 'Neostigmin (Derin Blokta veya Yüksek Dozda)',
        detail:
          'Derin blokta yetersiz derlenme bırakır; tam derlenmiş kasta (TOFR > 0,90) gereksiz yüksek doz neostigmin paradoksal üst havayolu dilatör kas güçsüzlüğü yapabilir. Rocuronium/Vecuronium için **Sugammadeks** üstündür.',
      },
    ],
    preferred: [
      {
        agent: 'Rejyonal / Nöraksiyel Anestezi & Periferik Sinir Blokları (SASM 2018 1. Tercih)',
        detail:
          'Genel anestezi, havayolu manipülasyonu, NMB ve sistemik opioid ihtiyacını en aza indirerek post-op solunum komplikasyonlarını belirgin düşürür.',
      },
      {
        agent: 'Deksmedetomidin (α₂-Agonist — Opioid-Sparing & Uyanık Entübasyon)',
        detail:
          'Solunum dürtüsünü ve üst havayolu kas tonusunu diğer sedatiflere göre çok daha iyi korur; hem **uyanık fleksibl entübasyonda** hem de intraoperatif opioid-sparing adjuvan (0,2–0,7 mcg/kg/sa) olarak idealdir.',
      },
      {
        agent: 'Kısa Etkili İdame Ajanları (Desfluran / Sevofluran, Propofol, Remifentanil)',
        detail:
          'Hızlı derlenme, minimal yağ dokusu birikimi ve üst havayolu reflekslerinin erken geri dönüşünü sağlar (morbid obez OSA’da Desfluran veya TIVA-Propofol + Remifentanil mükemmel derlenme profili sunar).',
      },
      {
        agent: 'Multimodal Non-Opioid Zemin (Parasetamol + NSAİİ + Düşük Doz Ketamin + IV Lidokain + Deksametazon)',
        detail:
          'Postoperatif opioid tüketimini %40–60 azaltır; Deksametazon ayrıca havayolu ödemini ve PONV’yi önler.',
      },
      {
        agent: 'Sugammadeks (Kantitatif TOF Kılavuzluğunda)',
        detail:
          'Roküronyum/veküronyum bloğunu hızlı ve eksiksiz geri çevirir; STRONGER (2020) çalışmasında postoperatif pulmoner komplikasyonları ve solunum yetmezliğini anlamlı azaltmıştır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Ev Tipi PAP Cihazı (CPAP / APAP / BiPAP) & Maskesi',
        action: 'continue',
        actionLabel: 'AMELİYAT GÜNÜ YANINDA GETİR · HEMEN DEVAM',
        timing: 'Pre-op gece normal kullan; cihazı + maskeyi + hortumu hastaneye getir; PACU’da uykuya meyilli olduğu an tak!',
        rationale:
          'SASM 2016/2018 ve ASA 2014 Sınıf I önerisi: Perioperatif kesintisiz CPAP kullanımı post-op hipoksemi, re-entübasyon, kardiyak olay ve YBÜ yatışını anlamlı azaltır.',
      },
      {
        drugClass: 'Mandibuler İlerletme Apareyi (MAD / Oral Aparey)',
        action: 'continue',
        actionLabel: 'POST-OP UYANIKKEN DEVAM',
        timing: 'İndüksiyon öncesi çıkar (aspirasyon/diş hasarı önlemi); post-op tam uyanık ve kusma riski yokken yeniden tak.',
        rationale:
          'Hafif–orta CPAP-intoleran OSA hastalarında üst havayolu açıklığını korur.',
      },
      {
        drugClass: 'Hipoglossal Sinir Stimülatörü (Inspire® vb.)',
        action: 'individualize',
        actionLabel: 'AMELİYAT ÖNCESİ KAPAT (OFF) · KOTER KORUMASI',
        timing: 'İndüksiyon öncesi hasta kumandasıyla cihazı KAPAT; bipolar koter tercih et (monopolar gerekiyorsa plakayı IPG’den uzak yerleştir); post-op aç.',
        rationale:
          'Sağ üst göğüste implante pulse jeneratörü (IPG) ve 12. kraniyal sinir elektrodu taşır; EMI/koter hasarı ve sinir termal yaralanması önlenmelidir.',
      },
      {
        drugClass: 'Eşlik Eden KVS / Metabolik İlaçlar (Antihipertansif, Antiaritmik, GLP-1 RA)',
        action: 'individualize',
        actionLabel: 'KOMORBİDİTE & ASPİRASYON KURALLARINA GÖRE',
        timing: 'Beta-bloker/antiaritmikler devam; obez OSA’da sık kullanılan **GLP-1 RA (Semaglutid/Tirzepatid)** için güncel gastrik boşalma/USG aspirasyon önlemlerini uygula.',
        rationale:
          'Ağır OSA hastalarında obezite, dirençli HT, AF ve diyabet sıklıkla bir aradadır; GLP-1 kullanan obez OSA’da dolu mide + zor havayolu çift risk oluşturur!',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Dekompanse Obezite Hipoventilasyon Sendromu (OHS: PaCO₂ > 45–50 mmHg, SpO₂ < %90–92) veya Kontrolsüz Kor Pulmonale / Pulmoner HT',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE & OPTİMİZE ET',
      detail:
        'Ağır kronik hiperkapni, gündüz hipoksemisi, sağ kalp yetmezliği veya dekompanse pulmoner hipertansiyon varlığında elektif cerrahi ertelenmeli; Göğüs Hastalıkları / Uyku Tıbbı + Kardiyoloji tarafından BiPAP/CPAP titrasyonu ve RV optimizasyonu yapılmalıdır.',
    },
    {
      condition: 'Ağır OSA + Kontrolsüz Kardiyovasküler Komorbiditeler (Dirençli HT ≥ 180/110, Hızlı AF, Dekompanse KY, Aktif İskemi)',
      decision: 'defer',
      decisionLabel: 'ÖNCE KOMORBİDİTEYİ OPTİMİZE ET',
      detail:
        'SASM 2016: Erteleme kararı izole OSA tanısından ziyade eşlik eden **kontrolsüz sistemik hastalıkların** varlığına dayanır.',
    },
    {
      condition: 'Stabil, Optimize Komorbiditeli Ancak Tanı Almamış Yüksek OSA Şüphesi (STOP-Bang ≥ 5, HCO₃⁻ < 27 mmol/L, Gündüz SpO₂ Normal)',
      decision: 'proceed',
      decisionLabel: 'ELEKTİF CERRAHİ GENELLİKLE ERTELENMEZ (SASM 2016)',
      detail:
        'SASM 2016 kılavuzuna göre polisomnografi (PSG) yaptırmak için elektif cerrahiyi rutin ertelemenin sonuçları iyileştirdiğine dair yeterli kanıt yoktur. Hasta **“bilinen OSA gibi”** tam önlemlerle (zor havayolu, opioid-sparing, Sugammadeks, uzatılmış PACU/post-op monitörizasyon) ameliyata alınabilir ve post-op uyku kliniğine yönlendirilir.',
    },
    {
      condition: 'CPAP’a Uyumsuz Ağır OSA veya Majör Üst Havayolu Cerrahisi (UPPP / Bariatrik / Yüksek Opioid Gereksinimli Cerrahi)',
      decision: 'individualize',
      decisionLabel: 'GÜNÜBİRLİK İPTAL · YATIŞLI MONİTÖR / PRE-OP PAP DEĞERLENDİR',
      detail:
        'Elektif büyük cerrahide mümkünse pre-op 2–4 hafta CPAP adaptasyonu faydalıdır; cerrahi ertelenemiyorsa günübirlik taburculuk iptal edilir ve post-op sürekli oksimetri/kapnografi + hastane CPAP/BiPAP planlanır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Her erişkin hastada **STOP-Bang** (0–8 puan) tara; eşlik eden tanıklı apne, gündüz aşırı uyuklama (Epworth), sabah baş ağrısı (hiperkapni ipucu!), gece boğulma ve CPAP kullanım süresini (> 4 sa/gece = uyumlu!) sorgula.',
        'Kapsamlı **zor havayolu muayenesi**: Boyun çevresi (> 40–43 cm), Mallampati III–IV, kısa kalın boyun, retrognati/mikrognati, büyük dil (makroglossi), tonsil hipertrofisi, kısıtlı servikal ekstansiyon ve **zor maske öngörücüleri (MOANS)**.',
        'Kardiyopulmoner yük taraması: İstirahat oda havası **SpO₂** (< %94 ise OHS/akciğer patolojisi!), kan basıncı, kalp ritmi (AF), juguler venöz dolgunluk ve pretibial ödem (Grup 3 PH / kor pulmonale).',
        'Gastroözofageal reflü (GÖRH) ve **GLP-1 reseptör agonisti** kullanımını sorgula (obez OSA’da aspirasyon riski belirgin artmıştır!).',
      ],
      diagnosticsAndLabs: [
        'Biyokimya: **Serum venöz bikarbonat (`HCO₃⁻`)** en pratik OHS tarama testidir! ATS 2019 kılavuzuna göre `HCO₃⁻ < 27 mmol/L` OHS olasılığını güçlü biçimde dışlar; **`HCO₃⁻ ≥ 27 mmol/L`** ise oda havası **Arteriyel Kan Gazı (AKG)** ile gündüz hiperkapnisi (`PaCO₂ > 45 mmHg`) araştır!',
        'Tam kan sayımı: Kronik hipoksemiye sekonder **polisitemi (Hb/Htc ↑)** kontrolü.',
        '12 derivasyon EKG: Sol/sağ ventrikül hipertrofisi, sağ aks sapması, P pulmonale, atriyal fibrilasyon veya iskemi bulguları.',
        'Transtorasik EKO: Rutin hafif-orta OSA’da gerekmez; ancak **OHS, gündüz hipoksemi, ağır OSA + efor dispnesi/ödem** varsa RV fonksiyonu (TAPSE) ve sPAP değerlendirmesi için istenir. Varsa önceki **Polisomnografi (PSG)** raporu (AHI, SpO₂ nadir, titrasyon CPAP basıncı) incelenir.',
      ],
      optimizationAndConsults: [
        'CPAP/BiPAP kullanan her hastaya ameliyat sabahı **kendi cihazını, maskesini ve basınç raporunu hastaneye getirmesi** kesin talimat olarak verilir.',
        'Günübirlik vs yatışlı kararını **SAMBA / ASA 2014** kriterlerine göre önceden kesinleştir; yüksek riskli vakalarda post-op **sürekli nabız oksimetresi + kapnografi + CPAP/YBÜ** yatağını ameliyat öncesi rezerve et.',
        'OHS şüphesi, kontrolsüz kor pulmonale veya ileri pulmoner HT saptanırsa elektif vaka öncesi **Göğüs Hastalıkları / Uyku Tıbbı ve Kardiyoloji** konsültasyonu planla.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        '**1. Tercih — Rejyonal / Nöraksiyel / Lokal Anestezi (SASM 2018):** Periferik sinir blokları veya nöraksiyel teknikler genel anesteziye üstündür. Ancak **derin sedasyon / MAC**, güvenliği alınmamış havayolunda genel anesteziden daha tehlikeli olabilir — sedasyon minimal tutulmalı ve **sürekli EtCO₂** izlenmelidir!',
        '**Genel Anestezi Gerekiyorsa:** Güvenli endotrakeal entübasyon tercih edilir (obez/GÖRH’lü ağır OSA’da 2. nesil supraglottik havayolu ancak seçilmiş düşük aspirasyon riskli kısa vakalarda düşünülebilir). Kısa etkili ajanlar (**Desfluran/Sevofluran, Propofol, Remifentanil**) ve **multimodal opioid-sparing** analjezi planlanır.',
      ],
      monitoringAndAccess: [
        'Standart ASA monitörizasyonuna ek olarak **kantitatif Nöromusküler Monitörizasyon (TOF — akseleromiyografi / elektromiyografi)** mutlak zorunludur!',
        'Sedasyon/rejyonal vakalarda **örnekleme hatlı nazal/oral kapnografi (EtCO₂)** takılması şarttır (apne/obstrüksiyonu SpO₂ düşmeden 30–60 sn önce yakalar!).',
        'Ağır OSA/OHS, majör cerrahi veya pulmoner HT eşlik ediyorsa **invaziv arteriyel kateter** (seri AKG/PaCO₂ ve güvenli OAB takibi) ve **BIS/işlenmiş EEG** (aşırı anestezi derinliğinden kaçınmak için) önerilir.',
      ],
      airwayManagement: [
        '**Pozisyon (HELP / Ramped):** İndüksiyon öncesi omuz ve baş altına rampa/yastık yerleştirerek **dış kulak yolu ile sternal çentiği** aynı yatay hizaya getir — hem laringoskopik aksı hizalar hem FRC’yi korur!',
        '**Preoksijenasyon & Apneik Oksijenasyon:** Baş 25–30° yukarıda, sıkı oturan maskeyle **CPAP/PEEP 5–10 cmH₂O (veya NIV — PREOXI 2024; ya da HFNO/THRIVE)** kullanarak `EtO₂ > %85–90` hedefle; indüksiyon sonrası laringoskopi boyunca nazal kanül (10–15 L/dk) veya HFNO ile **apneik oksijenasyon** uygula.',
        '**Ekipman & Plan A–D:** Zor havayolu arabası odada, **videolaringoskop 1. basamak**, iki elli maske ventilasyonu + **oral ve nazofaringeal airway**, 2. nesil SAD ve kurtarma krikotiroidotomi seti hazır! Çoklu ağır zor havayolu öngörüsü (ör. boyun > 45 cm + Mallampati IV + sınırlı ağız açıklığı/boyun ekstansiyonu) varsa **uyanık fleksibl entübasyon (ATI — topikal lidokain + Deksmedetomidin)** seç!',
      ],
      inductionAndMaintenance: [
        'İlaç Dozlama Skalerleri (Obez OSA): **Propofol indüksiyonu** → Yağsız Vücut Ağırlığı (LBW); **Roküronyum / Veküronyum / Remifentanil / Fentanil** → İdeal/LBW; **Süksinilkolin** → Toplam Vücut Ağırlığı (TBW, 1–1,5 mg/kg); **Sugammadeks** → TBW (veya IBW + %40 — klinik yanıtı TOF ile doğrula!).',
        'Opioid-Sparing İdame Adjuvanları: **Deksmedetomidin** (0,2–0,6 mcg/kg/sa), **düşük doz Ketamin** (0,25–0,5 mg/kg bolus ± 0,1–0,2 mg/kg/sa), **IV Lidokain** (1–1,5 mg/kg bolus + 1–2 mg/kg/sa — rejyonal blokla eş zamanlı LAST sınırına dikkat!), **Magnezyum sülfat** (30–40 mg/kg), **Parasetamol 1 g**, **NSAİİ** ve **Deksametazon 4–8 mg**.',
      ],
      ventilationFluidPosition: [
        'Akciğer Koruyucu Ventilasyon: Tidal hacim **6–8 mL/kg İdeal Vücut Ağırlığı (IBW — asla TBW değil!)**, yeterli **PEEP (6–10 cmH₂O)** ve gerekirse nazik recruitment manevraları (obez OSA’da erken atelektazi ve şantı önler!).',
        'OHS / Kronik Hiperkapnik Hastalarda Ventilasyon: Hastanın **bazal kronik PaCO₂’sine yakın normokapni** hedefle — aşırı agresif hiperventilasyon metabolik alkalozu derinleştirir ve post-op hipoventilasyonu/apneyi ağırlaştırır!',
        'Sıvı Yönetimi: Aşırı kristaloid yüklemesinden kaçın (**hedefe yönelik / kısıtlayıcı övolemi**) — fazla sıvı özellikle supin/Trendelenburg pozisyonda **faringeal ve laringeal yumuşak doku ödemini** artırarak post-op üst havayolu obstrüksiyonunu kötüleştirir!',
      ],
      emergenceAndExtubation: [
        'Ekstübasyon Öncesi 5’li Kontrol: (1) **Kantitatif `TOFR ≥ 0,95`** (Sugammadeks ile tam derlenme), (2) **%100 uyanık** ve komutlara tam uyum, (3) **Baş 30–45° yukarı (semi-upright) veya lateral** pozisyon (asla düz supin değil!), (4) **Normotermi (> 36 °C)** ve (5) rezidüel inhalasyon ajanı minimum (`MAC < 0,1`).',
        'Asla derin ekstübasyon yapma! Ekstübasyon sonrası ağız/farinks ödemi veya obstrüksiyon eğilimi varsa **nazofaringeal airway** veya derhal **CPAP/NIV maskesi** uygulamaya hazır ol.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        '**PACU Gözlem Süresi & Stres Testi (ASA 2014):** OSA hastaları standart hastalardan daha uzun (genellikle **en az 1–3 saat**, oda havasında uyaransız ortamda son solunum olayından sonra uzun stabil dönem) izlenir. PACU’da **tekrarlayan apne (≥ 10 sn), bradypne (< 8/dk), desatürasyon (SpO₂ < %90) veya ağrı-sedasyon uyumsuzluğu** gelişirse günübirlik taburculuk KESİNLİKLE İPTAL EDİLİR ve hasta monitörize yatağa yatırılır!',
        '**CPAP / BiPAP Devamı:** Ev cihazı kullanan hastalarda PACU’da uykuya meyilli olunduğu andan itibaren (cerrahi engel yoksa) CPAP/BiPAP başlatılır. Yeni tanı/ev cihazı olmayan ve PACU’da sık obstrüksiyon/hipoksemi geliştirenlerde hastane **CPAP/BiPAP (veya HFNO)** başlanır.',
        '**Yatan Hasta Monitörizasyonu & Pozisyon:** İlk 24–72 saatte (özellikle parenteral opioid veya nöraksiyel morfin alıyorsa) **sürekli nabız oksimetresi + mümkünse kapnografi (EtCO₂) + saatlik sedasyon skoru (Pasero/RASS)** uygulanır. Yatak başı **30–45° yükseltilmiş** veya **lateral pozisyon** korunur (supin pozisyon apne sıklığını 2× artırır!).',
      ],
      analgesiaStrategy: [
        'Temel Analjezi: Saatli **Parasetamol + NSAİİ** (kontrendikasyon yoksa) + **sürekli/tek-doz periferik sinir bloğu veya lokal infiltrasyon**.',
        'Kurtarma Opioid Kuralı: Sistemik opioid gerekiyorsa **en düşük etkili doz** seçilir, **bazal PCA infüzyonu KESİNLİKLE konulmaz**, **benzodiazepin ve gabapentinoidlerle kombine edilmez** ve her doz öncesi sedasyon skoru değerlendirilir (uykulu hastaya opioid verilmez!).',
      ],
      delayedComplicationsAndResumeMeds: [
        '**Gecikmiş Risk Penceresi — Post-op 2.–4. Gece (REM Rebound):** İlk gece sorunsuz geçse dahi 2.–4. gecelerde REM uykusu geri döndüğünde en şiddetli apneler, derin hipoksemi, yeni AF, miyokard iskemisi ve ani gece ölümü gelişebilir! Hasta ve yakınları taburculukta bile **evde her uykuda (gündüz şekerlemeleri dahil!) CPAP kullanma**, alkol/sedatif/opioid birleştirmeme ve başı yükseltilmiş/yan yatma konusunda yazılı olarak bilgilendirilir.',
        '**Uyku Kliniği Yönlendirmesi:** Pre-op STOP-Bang ≥ 5 veya PACU’da ciddi obstrüktif atak yaşayan tanısız hastalar taburculukta mutlaka **Göğüs Hastalıkları / Uyku Polikliniği’ne** (polisomnografi için) yönlendirilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'osa-stop-bang-and-ohs-screen',
      title: 'STOP-Bang Tarama Puanlaması & OHS (Pickwick) Ayırıcı Algoritması',
      badge: 'SASM 2016 · ATS 2019',
      tone: 'amber',
      items: [
        'STOP (4 Klinik Soru): **S**noring (kapı dışından duyulacak şiddette horlama), **T**ired (gündüz yorgunluk/uyuklama), **O**bserved (uykuda nefes durmasının görülmesi), **P**ressure (hipertansiyon tanısı/tedavisi).',
        'BANG (4 Antropometrik Veri): **B**MI > 35 kg/m², **A**ge > 50 yaş, **N**eck circumference > 40 cm (güncel cinsiyete özgü eşik: E > 43 cm / K > 41 cm), **G**ender = Erkek. *Her “Evet” = 1 puan (Maks 8).*',
        'Risk Yorumlaması (2 Basamaklı Güncel Kural): **0–2 puan** = Düşük risk · **5–8 puan** = Yüksek risk · **3–4 puan (Ara risk)** olup ayrıca `(STOP ≥ 2 + Erkek)` VEYA `(STOP ≥ 2 + BMI > 35)` VEYA `(STOP ≥ 2 + Boyun > 40 cm)` VEYA **`Serum HCO₃⁻ ≥ 28 mmol/L`** varsa → **YÜKSEK RİSK’e yükselt!**',
        'OHS Kırmızı Bayrağı (ATS 2019): Obez (`BMI ≥ 30`) + OSA şüphesi olan hastada **venöz `HCO₃⁻ < 27 mmol/L`** OHS’yi yüksek olasılıkla dışlar; **`HCO₃⁻ ≥ 27 mmol/L`** veya güçlü klinik şüphede **AKG çek → `PaCO₂ > 45 mmHg`** OHS tanısını koyar (günübirlik cerrahi iptal + BiPAP/YBÜ hazırlığı!).',
      ],
    },
    {
      id: 'osa-ambulatory-and-pacu-stress-test',
      title: 'Günübirlik Cerrahi Uygunluğu (SAMBA / ASA 2014) & PACU “Stres Testi”',
      badge: 'SAMBA · ASA 2014',
      tone: 'sky',
      items: [
        'Günübirlik Cerrahiye UYGUN Olabilenler: Komorbiditeleri optimize, post-op ağrısı **non-opioid/rejyonal** ile yönetilebilen yüzeyel/düşük riskli cerrahiler + (bilinen OSA ise) **CPAP’a uyumlu** ve evde cihazını kullanabilecek, güvenilir refakatçisi olan hastalar.',
        'Günübirlik Cerrahiye UYGUN OLMAYANLAR (Yatış Şart!): **OHS / kronik hiperkapni**, **kontrolsüz KVS/pulmoner HT**, **ağır/tedavisiz veya CPAP-uyumsuz OSA + yüksek sistemik opioid gerektiren cerrahi**, **majör üst havayolu cerrahisi (UPPP vb.)** ve **< 3 yaş veya ağır pediatrik OSA adenotonsillektomi**.',
        'PACU “Tekrarlayan Solunum Olayı” Stres Testi (Gali / ASA 2014): 30 dakikalık bloklarda **≥ 2 kez** şunlardan biri görülürse → **1) Apne ≥ 10 sn, 2) Bradipne < 8/dk, 3) SpO₂ < %90, 4) Ağrı–Sedasyon Uyumsuzluğu (yüksek ağrı skoru + belirgin uyuklama)** → Serviste kritik solunum olayı riski **~%20–30+**! Hasta **kesinlikle günübirlik gönderilmez**, sürekli monitörize yatağa + CPAP’a alınır.',
      ],
    },
    {
      id: 'osa-pediatric-obstetric-inspire',
      title: 'Özel Popülasyonlar: Pediatrik OSA, Gebelikte OSA & Hipoglossal Sinir Stimülatörü (Inspire®)',
      badge: 'Özel Alt Gruplar',
      tone: 'indigo',
      items: [
        'Pediatrik OSA (Adenotonsillektomi): Çocukta **AHI ≥ 1** patolojiktir (**AHI ≥ 10** veya SpO₂ nadir **< %80** = Ağır pediatrik OSA). **< 3 yaş**, ağır OSA, Down sendromu, kraniyofasiyal anomali, morbid obezite, nöromusküler hastalık veya kor pulmonale varsa **yatışlı monitör/ÇYBÜ** zorunludur! Opioid dozunu **%50 azalt**, **Deksametazon (0,15–0,5 mg/kg, maks 8–10 mg)** ver, **KODEİN ve TRAMADOL ASLA VERME (FDA)!**',
        'Gebelikte OSA (SASM 2023/2024): BMI > 30, gebelik hipertansiyonu/preeklampsi veya gestasyonel DM’de risk yüksektir; gebelikte zaten artmış olan havayolu ödemi + azalmış FRC + OSA birleşince **ekstrem hızlı desatürasyon ve zor entübasyon** gelişir → **erken nöraksiyel analjezi/anestezi** 1. tercihtir!',
        'Hipoglossal Sinir Stimülatörü (Inspire®): CPAP-intoleran orta–ağır OSA’da sağ pektoral bölgeye implante edilen aktif nörostimülatördür. **Ameliyat öncesi mutlaka KAPAT (OFF)**, monopolar koterden kaçın (**bipolar** kullan; monopolar şartsa dönüş plakasını IPG’den uzağa yerleştir), MRI yalnızca cihaz-uyumlu 1,5T koşullarında yapılır ve post-op cihazı yeniden aktive et.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Postoperatif Akut Üst Havayolu Obstrüksiyonu & Opioid-İndüklü Solunum Depresyonu (OIRD / CO₂ Narkozu)',
    subtitle: 'PACU veya Serviste İlk 60 Saniye Kurtarma Protokolü',
    triggers: [
      'Rezidüel opioid + benzodiazepin/gabapentinoid sinerjisi veya bazal PCA infüzyonu',
      'Kör yüksek-FiO₂ ek O₂ altında gelişen “sessiz hiperkapni” ve CO₂ narkozu',
      'Rezidüel nöromusküler blok (TOFR < 0,90), supin pozisyon, CPAP’sız uyku veya post-op 2.–4. gece REM rebound',
    ],
    recognition: [
      'Paradoksal göğüs–karın solunumu (tahterevalli hareketi), inspiratuar stridor/horlama, solunum hızı **< 8/dk** veya **≥ 10 sn apne**',
      'Kapnografide **yükselen EtCO₂ (> 50–60 mmHg)** veya düzleşen dalga (SpO₂ ek O₂ altında hâlâ %95–99 görünebilir — aldanma!)',
      'Progresif uyandırılamayan sedasyon (Pasero S / RASS ≤ −3), miyozis (opioid), ardından ani desatürasyon, bradikardi ve kardiyopulmoner arrest',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR & HAVAYOLUNU ANINDA AÇ: Hastayı uyar, başı **30–45° yükselt veya lateral pozisyona** çevir; **iki elli çene itme (jaw thrust)** uygula, sekresyonu aspire et ve tolere ediyorsa **nazofaringeal / orofaringeal airway** yerleştir!',
      '2. POZİTİF BASINÇ & OKSİJENASYON BAŞLAT: Sıkı maske ile **%100 O₂ + CPAP/PEEP (8–12 cmH₂O)** veya **balon-valf-maske (iki kişi!)** ile ventile et; hipoventilasyon sürüyorsa acil **BiPAP / NIV** bağla.',
      '3. OPİOİD / BZD / NMB ETKİSİNİ HEDEFLEYEREK TERSİNE ÇEVİR: Opioid şüphesinde **IV Nalokson’u KÜÇÜK TİTRE DOZLARLA (20–40 mcg q2–3dk)** ver (ani 400 mcg bolus şiddetli ağrı, hipertansif kriz ve negatif basınçlı/katekolamin akciğer ödemi yapabilir! — etki süresi 30–60 dk olduğundan **re-narkotizasyon** için ≥ 2 saat izle!). Benzodiazepin varsa **Flumazenil** (0,1–0,2 mg titre; nöbet eşiğine dikkat!); rezidüel NMB şüphesi varsa **TOF kontrol et + Sugammadeks** ver!',
      '4. AKG & ETİYOLOJİ DOĞRULAMA: **AKG** ile `PaCO₂` ve `pH` gör; ağır asidoz (`pH < 7,20–7,25`), koma, hava yolu koruma kaybı veya NIV yanıtı yoksa vakit kaybetmeden **Ramped pozisyon + VL** ile güvenli **re-entübasyon** uygula!',
      '5. POST-KRİZ GÜVENLİK: Tüm opioid/sedatif orderlarını durdur, hastayı **sürekli SpO₂ + EtCO₂ monitörlü YBÜ/ara YBÜ** yatağına al ve **CPAP/BiPAP** tedavisini güvenceye al.',
    ],
    portalEmergencyHref: '#arac=infographics&sub=difficult-airway-das',
    portalEmergencyLabel: 'Zor Havayolu (DAS 2025) Protokolünü Aç',
  },
  quickChecklist: [
    'STOP-Bang tarandı (≥ 5 yüksek risk) ve BMI ≥ 30 ise venöz HCO₃⁻ (< 27 vs ≥ 27 mmol/L → OHS/AKG) kontrol edildi',
    'Hastanın ev CPAP/BiPAP cihazı & maskesi hastaneye getirildi ve PACU’da kullanıma hazır',
    'Ramped pozisyon yastığı, CPAP/NIV preoksijenasyon, apneik O₂, oral/nazal airway ve 1. basamak videolaringoskop odada',
    'Rejyonal/multimodal opioid-sparing plan hazır; benzodiazepin premedikasyonu ve bazal PCA infüzyonu kesinlikle yok',
    'Kantitatif TOF monitörü bağlı ve Sugammadeks odada hazır (ekstübasyon şartı: TOFR ≥ 0,95 + tam uyanık + 30–45° baş yukarı)',
    'Post-op izlem planı (PACU stres testi, günübirlik vs sürekli SpO₂/EtCO₂ yatışlı monitör ve 2.–4. gece REM rebound uyarısı) netleştirildi',
  ],
  contextualLinks: [
    {
      label: 'Non-İnvaziv Ventilasyon (CPAP / BiPAP / OHS)',
      href: '#arac=mechanical-ventilation&sub=niv',
      badge: 'Solunum',
    },
    {
      label: 'Zor Havayolu & DAS 2025 Plan A–D',
      href: '#arac=infographics&sub=difficult-airway-das',
      badge: 'Havayolu',
    },
    {
      label: 'Sugammadeks Protokolü (Rezidüel NMB Önlemi)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Deksmedetomidin Protokolü (Opioid-Sparing & ATI)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Nalokson Protokolü (Titre OIRD Kurtarma)',
      href: '#tedavi=naloxone',
      badge: 'Antidot',
    },
    {
      label: 'Yatak Başı AKG Analizi (OHS / Hiperkapni)',
      href: '#arac=abg',
      badge: 'Araç',
    },
    {
      label: 'Pulmoner Arteriyel Hipertansiyon (RV / Kor Pulmonale)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Komorbidite',
    },
  ],
  references: [
    {
      citation:
        'Chung F, Memtsoudis SG, Ramachandran SK, et al. Society of Anesthesia and Sleep Medicine Guidelines on Preoperative Screening and Assessment of Adult Patients With Obstructive Sleep Apnea. Anesth Analg. 2016;123(2):452-473.',
      type: 'guideline',
      note: 'STOP-Bang pre-op tarama, izole OSA şüphesinin tek başına elektif cerrahiyi erteleme nedeni olmaması, OHS/komorbidite ayrımı ve pre-op CPAP devamı.',
    },
    {
      citation:
        'Memtsoudis SG, Cozowicz C, Nagappa M, et al. Society of Anesthesia and Sleep Medicine Guideline on Intraoperative Management of Adult Patients With Obstructive Sleep Apnea. Anesth Analg. 2018;127(4):967-987.',
      type: 'guideline',
      note: 'Rejyonal anestezi önceliği, zor havayolu/ramped pozisyon, opioid-sparing multimodal analjezi, tam NMB derlenmesi ve uyanık semi-upright ekstübasyon.',
    },
    {
      citation:
        'Bolden N, Posner KL, Domino KB, et al. Postoperative Critical Events Associated With Obstructive Sleep Apnea: Results From the Society of Anesthesia and Sleep Medicine Obstructive Sleep Apnea Death and Near Miss Registry. Anesth Analg. 2020;131(4):1032-1041.',
      type: 'trial',
      note: 'Ölümcül ve ölümden dönen kritik olayların çoğunun ilk 24 saatte monitörsüz serviste opioid ± sedatif altında ve CPAP yokluğunda geliştiğini göstermiştir.',
    },
    {
      citation:
        'American Society of Anesthesiologists Task Force on Perioperative Management of Patients With Obstructive Sleep Apnea. Practice Guidelines for the Perioperative Management of Patients With Obstructive Sleep Apnea: An Updated Report. Anesthesiology. 2014;120(2):268-286.',
      type: 'guideline',
      note: 'PACU tekrarlayan solunum olayları, günübirlik cerrahi seçimi, CPAP devamı ve bazal PCA infüzyonundan kaçınma kuralları.',
    },
    {
      citation:
        'Mokhlesi B, Masa JF, Brozek JL, et al. Evaluation and Management of Obesity Hypoventilation Syndrome: An Official American Thoracic Society Clinical Practice Guideline. Am J Respir Crit Care Med. 2019;200(3):e6-e24.',
      type: 'guideline',
      note: 'OHS taramasında serum venöz bikarbonat < 27 mmol/L dışlama ve ≥ 27 mmol/L için AKG (PaCO₂ > 45 mmHg) doğrulama eşiği.',
    },
    {
      citation:
        'Khanna AK, Bergese SD, Jungquist CR, et al. Prediction of Opioid-Induced Respiratory Depression on Inpatient Wards Using Continuous Capnography and Oximetry (PRODIGY). Anesth Analg. 2020;131(4):1012-1024.',
      type: 'trial',
      note: 'Serviste parenteral opioid alan hastalarda sürekli kapnografi+oksimetri ile %46 OIRD saptanması ve PRODIGY risk skoru.',
    },
    {
      citation:
        'Kheterpal S, Vaughn MT, Dubovoy TZ, et al. Sugammadex versus Neostigmine for Reversal of Neuromuscular Blockade and Postoperative Pulmonary Complications (STRONGER). Anesthesiology. 2020;132(6):1371-1381.',
      type: 'trial',
      note: 'Sugammadeksin Neostigmine kıyasla postoperatif pulmoner komplikasyonları (%30) ve solunum yetmezliğini (%55) anlamlı azalttığını gösteren çok merkezli kohort.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (9th Ed.) — Sleep-Disordered Breathing & Obstructive Sleep Apnea.',
      type: 'textbook',
      note: 'Üst havayolu kollaps fizyolojisi, REM rebound, pediatrik adenotonsillektomi ve perioperatif havayolu/analjezi ilkeleri.',
    },
  ],
};
