import { ComorbidityDefinition } from '../../types/comorbidities';

export const multipleSystemAtrophy: ComorbidityDefinition = {
  id: 'multiple-system-atrophy',
  name: 'Çoklu Sistem Atrofisi — MSA / Shy-Drager Sendromu (Ağır Otonom Yetmezlik, Vokal Kord Stridoru, Denervasyon Süpersensitivitesi & Santral Apne)',
  englishName: 'Multiple System Atrophy',
  shortCode: 'Çoklu Sistem Atrofisi (MSA)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler', 'solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:102',
  aliases: [
    'Multiple System Atrophy',
    'Çoklu Sistem Atrofisi',
    'Multipl Sistem Atrofisi',
    'MSA',
    'MSA-P',
    'MSA-C',
    'Shy-Drager Sendromu',
    'Shy-Drager Syndrome',
    'Striatonigral Dejenerasyon',
    'Olivopontoserebellar Atrofi',
    'OPCA',
    'Vokal Kord Abduktor Parezisi',
    'Laringeal Stridor',
    'ORPHA:102',
    'ORPHA:98933',
    'ORPHA:98934',
  ],
  tags: [
    {
      label: 'Ağır Nörojenik Otonom Yetmezlik & Barorefleks Kaybı (İndüksiyon Öncesi Arter Hattı + Düşük Doz Direkt Vazopresör!)',
      tone: 'rose',
    },
    {
      label: 'Bilateral Vokal Kord Abduktor Parezisi & Ekstübasyon Stridoru (Preop KBB Laringoskopi + CPAP / Acil Hava Yolu!)',
      tone: 'amber',
    },
    {
      label: 'Santral Uyku Apnesi & Noktürnal Ani Ölüm Riski (Opioid-Sparing + Zorunlu ≥ 24 Saat YBÜ / HDU!)',
      tone: 'indigo',
    },
    {
      label: 'Antidopaminerjikler & Geniş Spinal Sempatik Blok ✕ · ORPHA:102 · OrphanAnesthesia · MDS 2022',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia · Orphanet (ORPHA:102) · MDS 2022 · Stoelting’s 8e',
  summary:
    'Çoklu Sistem Atrofisi (MSA — ORPHA:102; tarihsel adlarıyla Shy-Drager sendromu, striatonigral dejenerasyon ve olivopontoserebellar atrofi), oligodendroglial α-sinüklein birikimiyle seyreden ve erken-ağır otonom yetmezlik, Levodopa’ya zayıf yanıtlı parkinsonizm (MSA-P) ve/veya serebellar ataksi (MSA-C) ile karakterize hızlı ilerleyici bir nörodejeneratif hastalıktır. İdiyopatik Parkinson hastalığından farklı olarak preganglionik barorefleks kaybı, denervasyon süpersensitivitesi, ekstübasyon sonrası ani laringeal stridor (bilateral vokal kord abduktor parezisi) ve santral uyku apnesi nedeniyle perioperatif mortalite riski belirgin derecede yüksektir.',
  redFlagBanner: {
    title: 'Çoklu Sistem Atrofisinde (MSA · ORPHA:102) 5 Kritik Anestezi Tuzağı',
    message:
      '1) Ağır otonom yetmezlik ve barorefleks kaybı: İndüksiyon, pozisyon değişikliği, PEEP veya minimal kan kaybıyla ani derin hipotansiyon gelişir; indüksiyon öncesi invaziv arter hattı şarttır. 2) Denervasyon süpersensitivitesi ve supin hipertansiyon: İndirekt sempatomimetikler (Efedrin) öngörülemezdir; direkt etkili ajanlar (Fenilefrin veya Noradrenalin) çok düşük dozdan titre edilir, supin hipertansiyon yalnızca kısa etkili ajanlarla (Esmolol/Nikardipin) yönetilir. 3) Bilateral vokal kord abduktor parezisi ve laringeal stridor: Ekstübasyon sonrası veya sedasyon altında ani üst hava yolu obstrüksiyonu ve arrest gelişebilir; şüphede preop KBB fleksibl laringoskopi yapılır, CPAP/NIV ve acil yeniden entübasyon/trakeostomi ekipmanı hazır tutulur. 4) Antidopaminerjik ve Süksinilkolin yasağı: Metoklopramid, Droperidol ve Haloperidol parkinsonizm ile laringeal distoniyi alevlendirir; ileri nörodejenerasyonda hiperkalemi riski nedeniyle Süksinilkolin yerine Rokuronyum + Sugammadeks seçilir. 5) Santral uyku apnesi ve ani noktürnal ölüm: Beyin sapı solunum dürtüsü küntleşmiştir; opioid/benzodiazepinler minimize edilir ve postoperatif en az 24 saat sürekli SpO₂/apne/arter izlemiyle YBÜ veya HDU bakımı planlanır.',
  },
  cockpitHighlights: [
    {
      label: 'Otonomi & Barorefleks',
      value: 'Arter Hattı · Direkt VP (Düşük Doz)',
      detail: 'Barorefleks yoktur + denervasyon süpersensitivitesi! Efedrin ✕; düşük dozdan titre Fenilefrin / Noradrenalin + supin HT için kısa etkili ajan!',
      tone: 'rose',
    },
    {
      label: 'Vokal Kord Stridoru',
      value: 'Ekstübasyon Obstrüksiyonu!',
      detail: 'Posterior krikoaritenoid parezi → sedasyon/ekstübasyonda ani inspiratuvar stridor! Preop KBB laringoskopi, CPAP ve acil hava yolu hazır!',
      tone: 'amber',
    },
    {
      label: 'Solunum & Uyku Apnesi',
      value: 'Opioid-Sparing · ≥ 24 sa YBÜ!',
      detail: 'Pre-Bötzinger / beyin sapı solunum merkezi kaybı → santral apne ve noktürnal ani ölüm riski! BZD/uzun opioid ✕!',
      tone: 'indigo',
    },
    {
      label: 'İlaçlar & Rejyonal',
      value: 'Metoklopramid & Spinal ✕ · PSB ✓',
      detail: 'Antidopaminerjikler ve geniş sempatik blok yapan spinal anestezi ✕; Rokuronyum + Sugammadeks + periferik sinir bloğu idealdir!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Preganglionik Otonom Dejenerasyon, Barorefleks Kaybı & Denervasyon Süpersensitivitesi: Oligodendroglial sitoplazmik α-sinüklein inklüzyonları (Papp-Lantos cisimcikleri) spinal intermediolateral sempatik kolonu, beyin sapı rostral ventrolateral medulla (RVLM) ve Onuf çekirdeğini tahrip eder. Sonuç: şiddetli nörojenik ortostatik hipotansiyon (≥ 20/10 mmHg, sıklıkla > 30/15 mmHg), kalp hızı değişkenliğinin kaybı (sabit nabız!), postprandiyal hipotansiyon ve hastaların yaklaşık %50’sinde yatar pozisyonda şiddetli supin hipertansiyon (> 160/95 mmHg). Adrenerjik reseptör up-regülasyonu ve barorefleks tamponlamasının yokluğu nedeniyle standart doz vazopresörler aşırı hipertansif sıçrama yaratırken, pozitif basınçlı ventilasyon (PEEP), baş yukarı pozisyon veya küçük kan kayıpları derin şoka yol açar.',
    'Bilateral Vokal Kord Abduktor Parezisi & Laringeal Stridor (En Karakteristik Hava Yolu Acili!): Beyin sapı nukleus ambiguus dejenerasyonu veya laringeal distoni nedeniyle vokal kordları açan tek kas olan posterior krikoaritenoid (PCA) kas atrofiye uğrar. Hastaların %30–40’ında özellikle uyku, sedasyon veya trakeal ekstübasyon sırasında vokal kordlar orta hatta paradoks kapanarak yüksek perdeli inspiratuvar stridor, akut üst hava yolu obstrüksiyonu ve ani ölüm oluşturur.',
    'Beyin Sapı Solunum Merkezi Hasarı & Santral Uyku Apnesi (CSA): Medüller pre-Bötzinger kompleksi ve santral kemoreseptör (arkuat/rafe çekirdek) kaybı nedeniyle hipoksik ve hiperkapnik solunum dürtüsü belirgin biçimde küntleşir. Opioidler, benzodiazepinler ve rezidüel volatil anestezikler erken veya geç (özellikle ilk gece) santral apne ve noktürnal kardiyorespiratuvar arrest tetikleyebilir.',
    'Striatonigral (MSA-P), Olivopontoserebellar (MSA-C) & Bulber Tutulum: MSA-P (%70–80) ağır rijidite, bradikinezi, Levodopa’ya zayıf/kısa yanıt, şiddetli antekollis (öne eğik sabit boyun → zor entübasyon!) ve Pisa sendromu ile seyreder; MSA-C (%20–30) belirgin serebellar ataksi ve dizartri yapar. Her iki tipte erken bulber disfaji, gastroparezi (sessiz aspirasyon!), nörojenik mesane/üriner retansiyon ve anhidroz/termoregülasyon bozukluğu görülür.',
  ],
  severityClassification: {
    title: 'Çoklu Sistem Atrofisi (MSA — MDS 2022) Fenotipleri ve Perioperatif Risk Evrelemesi',
    rows: [
      {
        stage: 'Fenotip MSA-P (Striatonigral / Parkinsonian Baskın — ORPHA:98933)',
        criteria:
          'Erken nörojenik otonom yetmezlik + simetrik akinetik-rijid parkinsonizm, Levodopa’ya zayıf/geçici yanıt, antekollis, Pisa sendromu, orofasiyal distoni.',
        anestheticImplication:
          'Antekollis nedeniyle zor hava yolu (videolaringoskopi!), antidopaminerjik mutlak yasağı, kısmi yanıtlı hastalarda Levodopa’nın ani kesilmemesi ve ağır ortostatik hipotansiyon yönetimi!',
      },
      {
        stage: 'Fenotip MSA-C (Olivopontoserebellar / Serebellar Baskın — ORPHA:98934)',
        criteria:
          'Erken nörojenik otonom yetmezlik + ilerleyici yürüyüş/ekstremite ataksisi, serebellar dizartri, okülomotor disfonksiyon (nistagmus/sakkadik bozukluk).',
        anestheticImplication:
          'Aynı derecede ağır barorefleks kaybı, yüksek aspirasyon riski ve laringeal stridor olasılığı; postoperatif düşme/deliryum ve ortostatik senkop koruması!',
      },
      {
        stage: 'Erken–Orta Evre (UMSARS I–II Düşük–Orta · Yardımlı/Bağımsız Mobilite)',
        criteria:
          'Ortostatik hipotansiyon (≥ 20/10 mmHg), üriner disfonksiyon/impotans, hafif-orta disfaji veya horlama; henüz gündüz stridoru veya CPAP bağımlılığı yok.',
        anestheticImplication:
          'İndüksiyon öncesi arter hattı, direkt etkili düşük doz vazopresör titrasyonu, aspirasyon koruması ve post-op sürekli SpO₂/EKG/arter takibi (en az HDU)!',
      },
      {
        stage: 'İleri Evre (Noktürnal/Gündüz Stridor, Ağır Disfaji, CSA veya Tekerlekli Sandalye/Yatak Bağımlılığı)',
        criteria:
          'Bilinen vokal kord abduktor parezisi/stridor, ev CPAP/NIV veya trakeostomi, ciddi supin hipertansiyon + senkop, tekrarlayan aspirasyon pnömonisi.',
        anestheticImplication:
          'EN YÜKSEK PERİOPERATİF MORTALİTE! Preop KBB fleksibl laringoskopi, Süksinilkolin mutlak ✕, opioid-sparing rejim, ekstübasyon sonrası CPAP/NIV (veya planlı geçici entübasyon/KBB trakeostomi) ve zorunlu ≥ 24 saat YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İndüksiyon Öncesi İnvaziv Arter Hattı & Barorefleks-Siz Hemodinamik Yönetim',
      content:
        'MSA hastasında baroreseptör refleks arkı harap olduğundan indüksiyon, pozisyon değişikliği (özellikle ters Trendelenburg veya oturur pozisyon), yüksek PEEP, pnömoperitonyum ve küçük kan kayıpları kompansatuvar taşikardi olmaksızın saniyeler içinde derin hipotansiyona yol açar. Uyanıkken (indüksiyon öncesi) invaziv arter hattı açılır, övolemi dikkatle sağlanır, pozisyon değişiklikleri yavaş/kademeli yapılır ve MAP bazal supin değerin ±%15–20 bandında tutulur.',
    },
    {
      number: 2,
      title: 'Denervasyon Süpersensitivitesi — İndirekt Ajan (Efedrin) ✕, Çok Düşük Doz Direkt Vazopresör!',
      content:
        'Kronik sempatik denervasyon nedeniyle vasküler α₁-reseptörleri up-regüle olmuş ve barorefleks freni kaybolmuştur. İndirekt etkili Efedrin nöronal noradrenalin depolarının durumuna göre öngörülemez (yanıtsız veya aşırı hipertansif) davranır; bu nedenle Fenilefrin veya Noradrenalin standart dozun 1/5–1/3’ü gibi çok düşük başlangıç dozlarıyla (tercihen pompa infüzyonuyla) titre edilir. Supin hipertansiyon geliştiğinde uzun etkili antihipertansifler yerine yalnızca ultra-kısa etkili Esmolol, Nikardipin veya Klevidipin kullanılır.',
    },
    {
      number: 3,
      title: 'Vokal Kord Abduktor Parezisi & Ekstübasyon Stridoru Koruması (Preop KBB Laringoskopi!)',
      content:
        'Yüksek perdeli noktürnal horlama/stridor, nefes darlığı veya hipofoni öyküsü olan her MSA hastasında elektif cerrahi öncesi KBB fleksibl fiberoptik laringoskopi ile vokal kord abduksiyonu değerlendirilir. Trakeal entübasyonda küçük çaplı/nazik tüp seçilir (laringeal ödem minimalize edilir); ekstübasyon mutlaka tam uyanık, normotermik, TOF ≥ 0,95 iken ve CPAP/NIV, videolaringoskop, re-entübasyon ile acil ön boyun hava yolu ekipmanı yatak başında hazır bulundurularak yapılır.',
    },
    {
      number: 4,
      title: 'Disfaji, Gastroparezi & Antekollis — Aspirasyon Korumalı & Videolaringoskopili Hava Yolu',
      content:
        'Bulber tutulum ve otonomik gastroparezi nedeniyle standart açlık sürelerine rağmen mide dolu kalabilir; modifiye hızlı seri indüksiyon (Rokuronyum ile) ve mümkünse preop gastrik USG değerlendirmesi önerilir. İleri MSA-P’de görülen şiddetli antekollis boyun ekstansiyonunu kısıtlayarak zor laringoskopi oluşturduğundan ilk girişimde videolaringoskopi hazır bulundurulur. Prokinetik veya antiemetik amaçla Metoklopramid kesinlikle verilmez!',
    },
    {
      number: 5,
      title: 'Antidopaminerjik & Süksinilkolin Yasağı — Rokuronyum + Sugammadeks Altın Standardı',
      content:
        'Metoklopramid, Droperidol, Haloperidol, Proklorperazin ve diğer santral D2 antagonistleri parkinsonizmi ve laringeal distoniyi şiddetlendirerek akut stridor/rijidite krizine yol açabilir; POBK profilaksisinde Ondansetron + Deksametazon seçilir. İleri nörodejenerasyon ve immobilite zemininde hiperkalemi riski nedeniyle Süksinilkolin’den kaçınılır; Rokuronyum + kantitatif TOF + Sugammadeks kullanılır (Sugammadeks aynı zamanda Neostigmin/Atropin’in MSA’daki öngörülemez bradikardi/otonomik yanıtlarını önler).',
    },
    {
      number: 6,
      title: 'Santral Uyku Apnesi & Noktürnal Ani Ölüm — Opioid-Sparing Analjezi & ≥ 24 Saat YBÜ/HDU',
      content:
        'Beyin sapı solunum merkezi dejenerasyonu nedeniyle MSA hastaları opioid ve benzodiazepinlere aşırı duyarlıdır ve postoperatif ilk 24–48 saatte (özellikle gece uykuda) sessiz santral apne veya laringeal stridorla ani arrest geliştirebilir. Benzodiazepin premedikasyonundan kaçınılır, multimodal opioid-sparing analjezi (Parasetamol + NSAİİ + periferik sinir bloğu) uygulanır, hastanın ev CPAP/NIV cihazı hazır tutulur ve genel anestezi sonrası en az 24 saat YBÜ/HDU’da sürekli SpO₂/apne/EKG/arter izlemi yapılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ortalama Arter Basıncı (MAP — Çift Yönlü Barorefleks-Siz Pencere!)',
      direction: 'stable',
      target: 'Bazal Supin MAP’nin ±%15–20’si (Derin Hipotansiyon & Aşırı Supin Hipertansif Pik ✕)',
      rationale: 'Barorefleks tamponlaması olmadığı için hem minimal vazodilatasyonda serebral/koroner hipoperfüzyon hem standart vazopresör boluslarında şiddetli hipertansiyon gelişir.',
    },
    {
      parameter: 'Sıvı Dengesi, PEEP & Pozisyon Değişimi',
      direction: 'stable',
      target: 'Övolemik Ön Yük · Düşük PEEP (≤ 5 cmH₂O) · Yavaş Kademeli Pozisyonlama',
      rationale: 'Venöz dönüşteki küçük düşüşler refleks vazokonstriksiyon olmadığı için doğrudan kalp debisini ve kan basıncını çökertir.',
    },
    {
      parameter: 'Solunum, Hava Yolu & Çekirdek Isı (Anhidroz / Termoregülasyon Kaybı!)',
      direction: 'stable',
      target: 'TOF ≥ 0,95 (Sugammadeks) · SpO₂ ≥ %95 · EtCO₂ Bazalde · 36,5–37,0 °C',
      rationale: 'Otonomik terleme/vazomotor kontrol bozulduğu için hem hipotermi hem hipertermi kolayca gelişir; rezidüel NMB/opioid ise stridor ve santral apneyi tetikler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Santral Antidopaminerjikler (Metoklopramid, Droperidol, Haloperidol, Proklorperazin, Klorpromazin)',
        detail: 'Santral D2 blokajı ile parkinsonian rijiditeyi, orofasiyal/laringeal distoniyi ve vokal kord stridorunu akut biçimde alevlendirir.',
        alternative: 'POBK için Ondansetron + Deksametazon; ajitasyon/deliryumda gerekirse düşük doz Ketiapin',
      },
      {
        agent: 'Süksinilkolin (İleri Evre MSA / İmmobilite / Kas Denervasyonunda)',
        detail: 'Onuf çekirdeği, ön boynuz ve üst/alt motor yol dejenerasyonuna bağlı ekstrasinaptik AChR up-regülasyonuyla hiperkalemi ve ciddi aritmi riski taşır.',
        alternative: 'Modifiye RSI için Rokuronyum (0,9–1,2 mg/kg) + kantitatif TOF + Sugammadeks',
      },
      {
        agent: 'Geniş Sempatik Blok Yapan Spinal / Yüksek Torasik Epidural Anestezi',
        detail: 'Kalan sempatik vazomotor tonusu tamamen keserek vazopresörlere öngörülemez yanıt veren refrakter/katastrofik hipotansiyon oluşturur.',
        alternative: 'Periferik sinir bloğu (sempatik bloksuz!) veya arter hatlı kademeli genel anestezi',
      },
      {
        agent: 'İndirekt Sempatomimetikler (Efedrin) & Uzun Etkili Benzodiazepinler / Yüksek Doz Uzun Etkili Opioidler',
        detail: 'Efedrin denervasyon nedeniyle öngörülemez yanıt verir; benzodiazepin ve uzun etkili opioidler beyin sapı solunum merkezini baskılayarak noktürnal santral apne/stridor tetikler.',
        alternative: 'Çok düşük dozdan titre edilen direkt etkili Fenilefrin / Noradrenalin infüzyonu; Remifentanil + opioid-sparing multimodal analjezi',
      },
    ],
    caution: [
      {
        agent: 'Direkt Etkili Vazopresörler (Fenilefrin, Noradrenalin)',
        detail: 'Denervasyon süpersensitivitesi nedeniyle standart bolus dozları şiddetli hipertansif krize (> 200 mmHg) yol açabilir.',
        alternative: 'Normal başlangıç dozunun 1/5–1/3’ü ile başlayarak arter hattı altında mikrotitrasyon / sürekli infüzyon',
      },
      {
        agent: 'Propofol & Volatil Anestezikler (Sevofluran / Desfluran)',
        detail: 'Sistemik vasküler direnci düşürerek barorefleks-siz hastada ani ve derin indüksiyon/idame hipotansiyonu oluşturur.',
        alternative: 'Etomidat veya çok yavaş titre düşük doz Propofol + eşzamanlı düşük doz direkt vazopresör infüzyonu + BIS kılavuzluğu',
      },
      {
        agent: 'Neostigmin + Atropin / Glikopirolat ile NMB Geri Döndürme',
        detail: 'Otonom yetmezlikte öngörülemez bradikardi, taşiaritmi veya sekresyon artışı (laringospazm/aspirasyon!) yaratabilir.',
        alternative: 'Rokuronyum + Sugammadeks ile otonomik dalgalanmasız tam derlenme (TOF ≥ 0,95)',
      },
    ],
    preferred: [
      {
        agent: 'İndüksiyon Öncesi İnvaziv Arter Hattı + Etomidat (veya Yavaş Titre Propofol) + Düşük Doz Direkt Vazopresör İnfüzyonu',
        detail: 'Barorefleks kaybında derin hipotansiyonu ve bolus kaynaklı hipertansif pikleri aynı anda önler.',
      },
      {
        agent: 'Rokuronyum + Kantitatif TOF + Sugammadeks',
        detail: 'Süksinilkolin hiperkalemisinden ve antikolinesteraz otonomik dalgalanmalarından korur; ekstübasyon öncesi tam kas gücünü garanti eder.',
      },
      {
        agent: 'Kısa Etkili İdame (Sevofluran / Desfluran + Remifentanil) + USG Periferik Sinir Bloğu',
        detail: 'Hızlı uyanma ve sempatik blokaj yapmadan güçlü opioid-sparing postoperatif analjezi sağlar.',
      },
      {
        agent: 'Kısa Etkili Antihipertansifler (Esmolol, Nikardipin) & Güvenli POBK (Ondansetron + Deksametazon)',
        detail: 'Supin hipertansiyon piklerini hızla titre eder; antidopaminerjik riski olmadan bulantı-kusmayı önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Midodrin (Oral α₁-Agonist — Ortostatik Hipotansiyon Tedavisi)',
        action: 'individualize',
        actionLabel: 'YATIŞTAN / CERRAHİDEN < 4 SAAT ÖNCE VERME (SUPİN HİPERTANSİYON RİSKİ!)',
        timing: 'Sabah dozu supin cerrahi öncesi genellikle atlanır; intraoperatif basınç kısa etkili IV Fenilefrin/Noradrenalin ile yönetilir, mobilizasyon başlayınca yeniden başlanır',
        rationale: 'Supin pozisyonda şiddetli hipertansiyon ve bradikardi yapmasını önler.',
      },
      {
        drugClass: 'Fludrokortizon (Mineralokortikoid — Volüm Genişletici)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM + PREOP K⁺ / Na⁺ KONTROLÜ',
        timing: 'Sabah normal dozda devam edilir; kronik hipokalemi ve hacim durumu kontrol edilir',
        rationale: 'İntravasküler hacmin ve vasküler adrenerjik duyarlılığın korunmasına yardımcı olur.',
      },
      {
        drugClass: 'Droksidopa / Piridostigmin (Nörojenik Ortostatik Hipotansiyon Ajanları)',
        action: 'individualize',
        actionLabel: 'DROKSİDOPA SUPİN HT AÇISINDAN BİREYSELLEŞTİR · PİRİDOSTİGMİNDE SUGAMMADEKS!',
        timing: 'Droksidopa cerrahi sabahı supin HT şiddetine göre değerlendirilir; Piridostigmin devam ediyorsa NMB etkileşimine karşı Sugammadeks hazır tutulur',
        rationale: 'Hemodinamik dalgalanma ve NMB etkileşimi riskini azaltır.',
      },
      {
        drugClass: 'Levodopa / Karbidopa (MSA-P’de Kısmi Yanıtlı Hastalar ~%30)',
        action: 'continue',
        actionLabel: 'KISMİ YANIT VARSA ANİ KESME — AMELİYAT SABAHI VE ERKEN POST-OP DEVAM',
        timing: 'Ameliyat sabahı az suyla verilir; uzun NPO’da NG sonda ile sürdürülür (parkinsonizm-hiperpireksi/rijidite koruması)',
        rationale: 'Kısmi yanıtlı hastalarda ani kesilme göğüs duvarı rijiditesi, disfaji ve solunum kötüleşmesine yol açar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Değerlendirilmemiş Noktürnal/Gündüz Laringeal Stridor, Yeni Ses Değişikliği veya Bilinen Ağır Vokal Kord Parezisi (KBB Görüşü & Post-Op YBÜ/CPAP Planı Yoksa)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Preop KBB Fleksibl Laringoskopi & Post-Op YBÜ / NIV Hazırlığı',
      detail: 'Tanınmamış bilateral vokal kord abduktor parezisi ekstübasyon sonrası ani üst hava yolu obstrüksiyonu ve arrestin önde gelen nedenidir.',
    },
    {
      condition: 'Kontrolsüz Ağır Supin Hipertansiyon (> 180/110 mmHg), Tekrarlayan Ortostatik Senkop veya Aktif Aspirasyon Pnömonisi',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Nöroloji / Kardiyoloji Optimizasyonu ve Enfeksiyon Tedavisi',
      detail: 'İntravasküler hacim, elektrolit (Fludrokortizon hipokalemisi!) ve otonomik ilaç rejimi stabilize edilmeden elektif girişime alınmaz.',
    },
    {
      condition: 'KBB / Solunum & Otonomik Değerlendirmesi Tam, Arter Hattı, Direkt Vazopresör İnfüzyonu ve Post-Op ≥ 24 Saat YBÜ/HDU Yatağı Hazır MSA',
      decision: 'proceed',
      decisionLabel: 'İndüksiyon Öncesi Arter Hattı, Opioid-Sparing ve Stridor Korumalı Protokolle Devam',
      detail: 'OrphanAnesthesia MSA kılavuzu ilkeleriyle multidisipliner güvenlik sağlanarak ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'MSA alt tipi (MSA-P vs MSA-C), hastalık süresi ve fonksiyonel durum (UMSARS), supin ve ayakta kan basıncı (≥ 20/10 mmHg düşüş + supin HT!), senkop sıklığı, yüksek perdeli noktürnal stridor/horlama, uyku apnesi (ev CPAP/NIV kullanımı), hipofoni/disfaji, tekrarlayan aspirasyon öyküsü, antekollis (boyun ekstansiyon kısıtlılığı!) ve üriner retansiyon/sonda durumu ayrıntılı belgelenir.',
      ],
      diagnosticsAndLabs: [
        '12-derivasyon EKG (QTc, bradiaritmi, ileti blokları), elektrolitler (Fludrokortizon kaynaklı hipokalemi!), böbrek fonksiyonu ve hemogram; horlama/stridor/ses değişikliği varsa preop KBB fleksibl fiberoptik laringoskopi; uyku apnesi veya dispne varsa polisomnografi/AKG ve akciğer grafisi (gizli aspirasyon!).',
      ],
      optimizationAndConsults: [
        'Nöroloji ve KBB konsültasyonları tamamlanır; postoperatif en az 24 saatlik YBÜ/HDU yatağı ve hastanın ev CPAP/NIV cihazı önceden ayarlanır; Midodrin/Fludrokortizon/Levodopa sabah zamanlaması netleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun ekstremite/yüzeyel cerrahilerde USG periferik sinir bloğu (sempatik blok yapmadan opioid-sparing analjezi!) ilk tercihtir. Geniş sempatik blok yapan spinal/yüksek epidural bloktan kaçınılır (zorunlu pelvik/alt ekstremite girişiminde yalnızca çok kademeli düşük seviye epidural + arter hattı + profilaktik düşük doz vazopresör). Genel anestezide kısa etkili ajanlar + Rokuronyum/Sugammadeks seçilir.',
      ],
      monitoringAndAccess: [
        'İndüksiyon öncesi uyanık invaziv arter hattı (zorunlu!), 5-derivasyon EKG, SpO₂, EtCO₂, BIS (aşırı anestezi derinliğinin tetiklediği hipotansiyonu önlemek için!), kantitatif TOF, sürekli çekirdek ısı probu (anhidroz/termoregülasyon bozukluğu!) ve nörojenik mesane/sıvı takibi için Foley sonda.',
      ],
      airwayManagement: [
        'Antekollis ve vokal kord patolojisine karşı videolaringoskop ve küçük çaplı (ör. 6,5–7,0 mm) endotrakeal tüp hazırlanır; gastroparezi/disfaji nedeniyle Süksinilkolinsiz modifiye RSI (Rokuronyum) uygulanır.',
      ],
      inductionAndMaintenance: [
        'Hafif övolemik yükleme + Etomidat (0,2–0,3 mg/kg) veya çok yavaş titre düşük doz Propofol ile indüksiyon; hipotansiyon geliştiğinde Efedrin yerine önceden hazırlanmış çok düşük doz direkt etkili Fenilefrin veya Noradrenalin infüzyonu titre edilir. İdamede Sevofluran/Desfluran + Remifentanil (BIS 40–60) kullanılır; POBK için Ondansetron + Deksametazon verilir (Metoklopramid/Droperidol ✕!).',
      ],
      ventilationFluidPosition: [
        'Düşük PEEP (≤ 5 cmH₂O) ve nazik tidal hacimle venöz dönüş korunur; tüm pozisyon değişiklikleri (özellikle baş yukarı/pnömoperitonyum) arter trasesi izlenerek yavaş yapılır. Aktif ısıtma/soğutma ile 36,5–37,0 °C normotermi korunur; rijidite ve antekollis için özenli jel yastıklama yapılır.',
      ],
      emergenceAndExtubation: [
        'Sugammadeks ile TOF ≥ 0,95, normotermi, tam bilinç ve hemodinamik stabilite doğrulanır; baş 30–45° yukarıda, CPAP/NIV, videolaringoskop ve acil hava yolu ekipmanı yatak başında hazır iken ekstübe edilir. Bilinen ağır bilateral vokal kord paralizisi varsa KBB eşliğinde ekstübasyon veya planlı postoperatif ventilasyon değerlendirilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Genel anestezi veya sedasyon alan tüm MSA hastaları en az 24 saat (ileri evrede 48 saat) YBÜ/HDU’da sürekli SpO₂, solunum hızı/apne, EKG ve invaziv arter izleminde tutulur; uyku sırasında gelişebilecek stridor ve santral apne açısından yakın takip yapılır.',
      ],
      analgesiaStrategy: [
        'Opioid-sparing multimodal analjezi (Parasetamol + kontrendikasyon yoksa NSAİİ + yara infiltrasyonu/periferik sinir bloğu); kurtarma opioidi gerekiyorsa yalnızca yakından izlenen çok düşük titre dozlar.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif ilk mobilizasyonda şiddetli ortostatik senkop ve düşme riski çok yüksektir (yatak başı kademeli yükseltme + kompresyon çorabı + Midodrin/Fludrokortizon’un zamanında yeniden başlanması). Nörojenik mesane nedeniyle sonda çekimi sonrası üriner retansiyon ve postprandiyal hipotansiyon izlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'msa-vs-parkinson-and-laryngeal-stridor',
      title: 'MSA’yı İdiyopatik Parkinson’dan Ayıran Üç Hayati Fark & Laringeal Stridor Yönetimi',
      badge: 'MSA vs Parkinson · Stridor',
      tone: 'amber',
      items: [
        'MSA vs İdiyopatik Parkinson: (1) MSA’da otonom yetmezlik çok daha erken ve şiddetlidir — barorefleks kaybı + denervasyon süpersensitivitesi nedeniyle hem derin hipotansiyon hem aşırı vazopresör pikleri görülür; (2) MSA’da Levodopa yanıtı zayıf/yoktur (hastaların yalnızca ~%30’u geçici kısmi yanıt verir); (3) Bilateral vokal kord abduktor parezisine bağlı laringeal stridor ve beyin sapı kaynaklı santral uyku apnesi/noktürnal ani ölüm MSA’ya özgü birincil ölüm nedenleridir.',
        'Ekstübasyon Sonrası Laringeal Stridor Gerçeği: Ameliyat öncesi gündüz normal nefes alan bir MSA hastası, uykuda veya ekstübasyon sonrası gelişen minimal laringeal ödem/distoni ile dakikalar içinde tam üst hava yolu obstrüksiyonuna girebilir. Hafif-orta stridorda hemen CPAP (5–10 cmH₂O) vokal kordları pnömatik olarak açarak hayat kurtarabilir; ancak yanıt alınamazsa gecikmeden Süksinilkolinsiz re-entübasyon ve KBB değerlendirmesi (gerekirse trakeostomi) gerekir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'MSA’da Üç Akut Perioperatif Kriz: Ekstübasyon Laringeal Stridoru vs Otonomik Hemodinamik Fırtına vs Santral Apne',
    subtitle: 'İlk 60 Saniyede Hava Yolu, Çift Yönlü Kan Basıncı ve Solunum Kurtarma',
    triggers: [
      'Ekstübasyon veya sedasyon sırasında bilateral vokal kord abduktor parezisi / laringeal distoni',
      'Barorefleks kaybı nedeniyle pozisyon/indüksiyon/PEEP ile şok veya standart vazopresör bolusuyla şiddetli hipertansif pik',
      'Opioid/sedatif maruziyeti veya ilk gece uykusunda medüller solunum merkezi baskılanması (santral apne)',
    ],
    recognition: [
      'STRİDOR KRİZİ: Ekstübasyon sonrası yüksek perdeli inspiratuvar stridor, suprasternal çekilme, hızla düşen SpO₂ ve ajitasyon/siyanotik obstrüksiyon.',
      'OTONOMİK HEMODİNAMİK KRİZ: Refleks taşikardi olmaksızın ani MAP < 55 mmHg çöküşü veya küçük bir vazopresör sonrası ani sistolik > 200 mmHg sıçrama.',
      'SANTRAL APNE KRİZİ: Sessiz bradipne/apne, giderek artan somnolans, yükselmiş PaCO₂ ve ani bradikardi/arrest eğilimi.',
    ],
    immediateSteps: [
      '1. EKSTÜBASYON STRİDORU İSE: %100 O₂ + başı 45° yükselt + derhal yüz maskesiyle CPAP (5–10 cmH₂O) uygula ve KBB/yardım çağır. Oksijenasyon düzelmiyor veya tam obstrüksiyon varsa gecikmeden Süksinilkolinsiz (Rokuronyum + videolaringoskop + küçük tüp) re-entübe et; entübasyon başarısızsa acil ön boyun hava yolu (FONA) uygula.',
      '2. OTONOMİK HİPOTANSİYON / HİPERTANSİYON KRİZİ İSE: Hipotansiyonda PEEP’i azalt, başı düzle/hafif Trendelenburg ver, kristalloid bolusu + düşük doz direkt etkili Fenilefrin/Noradrenalin infüzyonu titre et (Efedrin ✕!). Şiddetli supin/süpersensitivite hipertansiyonunda başı hafif yükselt (ters Trendelenburg!) ve ultra-kısa etkili Esmolol veya Nikardipin titre et.',
      '3. SANTRAL APNE / HİPERKAPNİ İSE: Derhal balon-maske ventilasyon ve gerekirse düşük titre IV Nalokson (40 µg aralıklarla!) uygula; AKG gör, erken NIV/BiPAP veya re-entübasyon ile YBÜ mekanik ventilasyon desteğine geç.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Hava Yolu Kriz & Solunum Kurtarma Protokolünü Aç',
  },
  quickChecklist: [
    'MSA alt tipi (MSA-P/MSA-C), supin-ayakta kan basıncı, senkop, stridor/horlama, disfaji, antekollis ve ev CPAP/NIV kullanımı belgelendi',
    'Stridor/ses değişikliği varsa preop KBB fleksibl laringoskopi ve elektrolit (Fludrokortizon K⁺) kontrolü tamamlandı',
    'İndüksiyon öncesi invaziv arter hattı ve düşük doz direkt etkili vazopresör infüzyonu (Fenilefrin/Noradrenalin — Efedrin ✕!) hazırlandı',
    'Antidopaminerjikler (Metoklopramid/Droperidol/Haloperidol), Süksinilkolin ve geniş spinal sempatik blok dışlandı; Rokuronyum + TOF + Sugammadeks ve Ondansetron + Deksametazon planlandı',
    'Antekollis/stridor için videolaringoskop, küçük ETT, ekstübasyon sonrası CPAP/NIV ve zorunlu ≥ 24 saat YBÜ/HDU yatağı hazırlandı',
  ],
  contextualLinks: [
    {
      label: 'Parkinson Hastalığı (MSA-P Ayırıcı Tanısı, Levodopa & Antidopaminerjik Yasağı)',
      href: '#arac=comorbidities&sub=parkinsons-disease',
      badge: 'Nöroloji',
    },
    {
      label: 'Santral Uyku Apnesi — CSA (Beyin Sapı Solunum Dürtüsü & Opioid Aşırı Duyarlılığı)',
      href: '#arac=comorbidities&sub=central-sleep-apnea',
      badge: 'Solunum',
    },
    {
      label: 'Hava Yolu Kriz & Zor Entübasyon Protokolü (Laringeal Stridor & Antekollis)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Aspirasyon Pnömonisi Acil Protokolü (Disfaji & Otonomik Gastroparezi)',
      href: '#arac=emergencies&sub=aspiration',
      badge: 'Acil Kriz',
    },
    {
      label: 'Noradrenalin Protokolü (Düşük Doz Direkt Vazopresör İnfüzyonu)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol Protokolü (Supin Hipertansiyon & Süpersensitivite Piki Titrasyonu)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Rokuronyum Protokolü (Süksinilkolinsiz Modifiye RSI & TOF)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (Otonomik Dalgalanmasız TOF ≥ 0,95 Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'OrphanAnesthesia — Anaesthesia Recommendations for Patients Suffering from Multiple System Atrophy (ORPHA:102; German Society of Anaesthesiology and Intensive Care Medicine — DGAI).',
      type: 'orphan',
      note: 'İndüksiyon öncesi arter hattı, barorefleks kaybı/denervasyon süpersensitivitesi, vokal kord abduktor parezisi/ekstübasyon stridoru, antidopaminerjik ve geniş spinal blok yasağı ile postoperatif YBÜ izlemi.',
    },
    {
      citation:
        'Wenning GK, Stankovic I, Vignatelli L, et al. The Movement Disorder Society Criteria for the Diagnosis of Multiple System Atrophy. Mov Disord. 2022;37(6):1131–1148.',
      type: 'guideline',
      note: 'Güncel MDS 2022 MSA tanı kriterleri, MSA-P / MSA-C alt tipleri, erken nörojenik ortostatik hipotansiyon, supin hipertansiyon ve laringeal stridor özellikleri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Autonomic Dysfunction & Shy-Drager / Multiple System Atrophy.',
      type: 'textbook',
      note: 'Preganglionik sempatik dejenerasyon, direkt vs indirekt vazopresör yanıtı, midodrin/fludrokortizon yönetimi, gastroparezi ve santral uyku apnesi anestezik yönetimi.',
    },
    {
      citation:
        'Cortelli P, Calandra-Buonaura G, Benarroch EE, et al. Stridor in Multiple System Atrophy: Consensus Statement on Diagnosis, Prognosis, and Treatment. Neurology. 2019;93(14):630–639.',
      type: 'guideline',
      note: 'MSA’da laringeal stridor patofizyolojisi (vokal kord abduktor parezisi / laringeal distoni), preoperatif laringoskopi, CPAP ve trakeostomi endikasyonları.',
    },
  ],
};
