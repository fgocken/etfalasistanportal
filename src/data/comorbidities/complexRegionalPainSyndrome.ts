import { ComorbidityDefinition } from '../../types/comorbidities';

export const complexRegionalPainSyndrome: ComorbidityDefinition = {
  id: 'complex-regional-pain-syndrome',
  name: 'Kompleks Bölgesel Ağrı Sendromu — CRPS / RSD & Kozalji (Nüks Koruması, Rejyonal Blok, Ketamin, C Vitamini & SCS)',
  englishName: 'Complex Regional Pain Syndrome',
  shortCode: 'CRPS (Tip I & II)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler'],
  isOrphan: true,
  orphaCode: 'ORPHA:99995',
  aliases: [
    'Complex Regional Pain Syndrome',
    'Kompleks Bölgesel Ağrı Sendromu',
    'CRPS',
    'CRPS Tip 1',
    'CRPS Tip 2',
    'RSD',
    'Refleks Sempatik Distrofi',
    'Reflex Sympathetic Dystrophy',
    'Kozalji',
    'Causalgia',
    'Sudeck Atrofisi',
    'Sudeck Distrofisi',
    'Budapeşte Kriterleri',
    'Spinal Kord Stimülatörü',
    'SCS',
    'ORPHA:99995',
  ],
  tags: [
    {
      label: 'Cerrahiyle %10–70 Nüks / Alevlenme Riski → Sürekli Rejyonal / Sempatik Blok + Anti-Hiperaljezik Multimodal Protokol!',
      tone: 'rose',
    },
    {
      label: 'Etkilenen Ekstremiteden IV Yol, NIBP Manşonu, Kan Alımı & Uzun Turnike MUTLAK ✕ (Allodini & Alevlenme!)',
      tone: 'amber',
    },
    {
      label: 'Ketamin + Lidokain + Deksmedetomidin + Magnezyum İnfüzyonu · Perioperatif C Vitamini (500–1000 mg/gün × 50 Gün)!',
      tone: 'indigo',
    },
    {
      label: 'Spinal Kord Stimülatörü (SCS) / İntratekal Pompa Güvenliği · Budapeşte Kriterleri · ORPHA:99995 · Harden 2022',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'Harden 2022 CRPS Kılavuzu (Pain Med) · Zollinger RKÇ · Orphanet (ORPHA:99995) · Stoelting’s 8e',
  summary:
    'Kompleks Bölgesel Ağrı Sendromu (CRPS — Tip I sinir hasarı olmadan / eski adıyla RSD; Tip II belgelenmiş sinir hasarıyla / eski adıyla Kozalji · ORPHA:99995), travma veya cerrahi sonrası orantısız şiddetli ağrı, allodini/hiperaljezi, vazomotor ısı/renk değişiklikleri, ödem/terleme bozukluğu ve trofik/motor kayıpla seyreden nöroinflamatuvar ve santral sensitizasyon sendromudur. Aktif veya geçirilmiş CRPS öyküsü olan hasta cerrahiye girdiğinde nüks/alevlenme riski %10–70’e ulaşabildiğinden etkilenen ekstremitenin korunması, rejyonal/sempatik blok önceliği, Ketamin/Lidokain/C Vitamini profilaksisi ve varsa Spinal Kord Stimülatörü (SCS) güvenliği perioperatif yönetimin merkezindedir.',
  redFlagBanner: {
    title: 'Kompleks Bölgesel Ağrı Sendromunda (CRPS · ORPHA:99995) 5 Kritik Anestezi Tuzağı',
    message:
      '1) Etkilenen ekstremiteye her türlü mekanik travma yasağı: Etkilenen kol veya bacağa IV kanül, arter hattı, NIBP manşonu, kan alma veya sert bası uygulanmaz; hafif dokunma bile şiddetli allodini ve haftalar süren CRPS alevlenmesi tetikler. 2) Pnömatik turnike ve tek başına genel anestezi riski: Özellikle etkilenen ekstremitede turnike iskemisi ve yetersiz nosiseptif blokaj nüks oranını keskin biçimde artırır; mümkünse turnikesiz cerrahi ve sürekli kateterli rejyonal blok (periferik sinir bloğu, epidural veya sempatik blok) tercih edilir. 3) Santral sensitizasyonu kıran anti-hiperaljezik protokol: Yalnızca opioid artırmak opioid kaynaklı hiperaljeziyi (OIH) kötüleştirir; intraoperatif düşük doz IV Ketamin, IV Lidokain, Deksmedetomidin, Magnezyum ve kronik gabapentinoid/SNRI/TSA devamı standarttır. 4) Perioperatif C Vitamini profilaksisi: Özellikle ekstremite/ortopedik cerrahide ameliyattan 2–7 gün önce başlayıp 50 gün sürdürülen C Vitamini (500–1000 mg/gün) yeni CRPS ve nüks riskini anlamlı azaltır. 5) Spinal Kord Stimülatörü (SCS) / DRG stimülatörü güvenliği: Hasta SCS taşıyorsa monopolar koter yerine bipolar koter kullanılır, cihaz ameliyat öncesi kapatılır (veya cerrahi moda alınır) ve nöroaksiyel girişimden elektrot hasarı/enfeksiyon riskiyle kaçınılır.',
  },
  cockpitHighlights: [
    {
      label: 'Ekstremite Koruması',
      value: 'IV · NIBP · Turnike ✕!',
      detail: 'Etkilenen ekstremiteden damar yolu, tansiyon manşonu ve kan alımı ✕! Turnike mümkünse kullanılmaz (şartsa kısa + rejyonal blok altında)!',
      tone: 'rose',
    },
    {
      label: 'Nüks Önleyici Rejyonal',
      value: 'Sürekli Kateter + Sempatik Blok',
      detail: 'Sürekli periferik sinir bloğu, epidural veya stellat/lomber sempatik blok nosiseptif bombardımanı keserek CRPS alevlenmesini önler!',
      tone: 'amber',
    },
    {
      label: 'Anti-Hiperaljezik Üçlü',
      value: 'Ketamin · Lidokain · Deks / Mg',
      detail: 'NMDA blokajı (Ketamin 0,25–0,5 mg/kg → infüzyon), IV Lidokain, Deksmedetomidin ve perioperatif C Vitamini (500–1000 mg × 50 gün)!',
      tone: 'indigo',
    },
    {
      label: 'SCS & Kronik İlaçlar',
      value: 'Bipolar Koter · SCS Kapat · Nöroaksiyel ✕',
      detail: 'SCS/DRG cihazını kapat + bipolar koter + elektrot düzleminde nöroaksiyel ✕! Gabapentinoid/SNRI/kronik opioidler asla kesilmez!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Periferik Nöroinflamasyon & Santral Sensitizasyon: Küçük bir kırık, burkulma veya cerrahi travma sonrasında C-liflerinden salınan Substans P ve CGRP lokal nörojenik inflamasyon, mikrovasküler geçirgenlik artışı (ödem, kızarıklık/sıcaklık) ve sempatik-afferent anormal kuplaj başlatır. Dorsal boynuzda NMDA reseptör aktivasyonu ve glial uyarım (“wind-up”) gelişerek hafif dokunmayı bile yakıcı ağrıya çeviren mekanik allodini ve santral sensitizasyon yerleşir.',
    'Sıcak (Akut) vs Soğuk (Kronik) CRPS & Sempatik Disfonksiyon: Erken (“sıcak”) evrede nörojenik inflamasyon, ödem, kızarıklık ve sıcaklık artışı baskınken; geç (“soğuk”) evrede α-adrenerjik süpersensitiviteye bağlı vazokonstriksiyon, soğuk-siyanoze cilt, terleme bozukluğu, osteoporoz (Sudeck atrofisi) ve distoni/eklem kontraktürleri gelişir.',
    'Cerrahi Nüks & “İkinci Ekstremite” Yayılımı: Aktif CRPS’li bir ekstremitede yapılan cerrahi %50–70’e varan alevlenme riski taşır; remisyondaki veya sağlam ekstremite cerrahisinde bile kontrolsüz ağrı ve sempatik stres CRPS’yi eski veya yeni bölgede tekrar tetikleyebilir. Bu nedenle elektif cerrahi mümkünse aktif inflamasyon yatışana kadar ertelenir ve tam nöral blokaj + anti-hiperaljezik şemsiye altında yapılır.',
    'İmplante Nöromodülasyon Cihazları (SCS / DRG / İntratekal Pompa): Dirençli CRPS hastalarının önemli bir kısmı epidural Spinal Kord Stimülatörü (SCS), dorsal kök gangliyon (DRG) stimülatörü veya intratekal analjezi pompası taşır → elektrokoterle termal elektrot/kord hasarı, nöroaksiyel iğneyle kateter kesilmesi ve MRG uyumsuzluğu kritik perioperatif güvenlik başlıklarıdır.',
  ],
  severityClassification: {
    title: 'CRPS Klinik Alt Tipleri (Budapeşte Kriterleri) ve Perioperatif Nüks Riski',
    rows: [
      {
        stage: 'Remisyonda / Eski CRPS Öyküsü (Sağlam Ekstremite veya Non-Ekstremite Cerrahisi)',
        criteria:
          'Geçmişte CRPS Tip I/II tanısı almış ancak aktif allodini/ödem yok; cerrahi etkilenmemiş bölgede.',
        anestheticImplication:
          'Eski etkilenen ekstremiteden yine de IV/NIBP ✕! Multimodal anti-hiperaljezik analjezi (Ketamin/Lidokain/Deks), C Vitamini ve rejyonal blokla nüks riski minimize edilir.',
      },
      {
        stage: 'Aktif CRPS — Uzak Bölge Cerrahisi (Örn. Laparoskopik / Abdominal)',
        criteria:
          'Budapeşte kriterlerini karşılayan aktif allodini, vazomotor/sudomotor bulgular; ameliyat CRPS dışı bölgede.',
        anestheticImplication:
          'Etkilenen ekstremite kalın pamuk/jel ile izole edilir (IV/NIBP/bası ✕), kronik nöropatik ilaçlar ve opioidler kesilmez, Ketamin + Deksmedetomidin + multimodal analjezi uygulanır.',
      },
      {
        stage: 'Aktif CRPS — Etkilenen Ekstremitede Cerrahi (En Yüksek Nüks Riski!)',
        criteria:
          'Aktif sıcak/soğuk CRPS’li el, kol, ayak veya dizde ortopedik/el cerrahisi veya implant çıkarılması.',
        anestheticImplication:
          'MÜMKÜNSE REMİSYONA KADAR ERTELE! Zorunluysa: perioperatif C Vitamini (500–1000 mg/gün × 50 gün), sürekli kateterli rejyonal/sempatik blok (48–72 sa!), turnikesiz (veya kısa süreli), IV Ketamin + Deksmedetomidin + Lidokain ve yakın Algoloji takibi!',
      },
      {
        stage: 'İmplante SCS / DRG Stimülatörü veya İntratekal Pompa Taşıyan CRPS',
        criteria:
          'Epidural SCS/DRG elektrodu (torasik/servikal/lomber) veya programlanabilir intratekal morfin/zikonotid/baklofen pompası.',
        anestheticImplication:
          'Cihaz kimliği/grafisi görülür; SCS kapatılır (cerrahi mod), bipolar koter kullanılır, elektrot seviyesinde nöroaksiyel blok ✕, intratekal pompa asla durdurulmaz!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Etkilenen Ekstremite Dokunulmazdır — IV Yol, NIBP, Arter & Bası MUTLAK ✕!',
      content:
        'Etkilenen ekstremiteye ameliyathane öncesi “İŞLEM YAPILMAZ” bilekliği/işareti takılır. Tüm IV damar yolları, kan alımları, arteriyel hat ve NIBP manşonu sağlam ekstremiteye yerleştirilir; etkilenen kol/bacak soğuktan ve sert basıdan korunacak şekilde yumuşak pamuklu/jel destekle pozisyonlanır.',
    },
    {
      number: 2,
      title: 'Sürekli Rejyonal / Sempatik Blok = En Güçlü Nüks Kalkanı (Turnikeden Kaçın!)',
      content:
        'Cerrahi nosiseptif bombardımanın omuriliğe ulaşmasını engellemek CRPS alevlenmesini önlemenin en etkili yoludur. Etkilenen ekstremite cerrahisinde sürekli kateterli periferik sinir bloğu (brakiyal pleksus/siyatik-adduktör, post-op 48–72 saat!), epidural analjezi veya stellat/lomber sempatik blok ilk tercihtir. Pnömatik turnike iskemisi CRPS’yi şiddetle tetiklediğinden mümkünse kullanılmaz; zorunluysa en kısa süre ve rejyonal blok altında uygulanır.',
    },
    {
      number: 3,
      title: 'NMDA & Santral Sensitizasyon Blokajı: Ketamin + Lidokain + Deksmedetomidin + Magnezyum',
      content:
        'CRPS hastaları sıklıkla kronik opioid toleranslı ve santral sensitizedir; yalnızca yüksek doz kısa etkili opioid (öz. tek başına yüksek doz Remifentanil!) vermek opioid kaynaklı hiperaljeziyi (OIH) patlatır. İntraoperatif subanestezik IV Ketamin (0,25–0,5 mg/kg bolus → 0,1–0,25 mg/kg/saat infüzyon), IV Lidokain (1,5 mg/kg → 1–1,5 mg/kg/saat — rejyonal LA toksisite dozu toplanarak!), Deksmedetomidin ve/veya Magnezyum sülfat (30–50 mg/kg) santral sensitizasyonu kırar.',
    },
    {
      number: 4,
      title: 'Perioperatif C Vitamini Profilaksisi (500–1000 mg/gün × 50 Gün)',
      content:
        'Zollinger RKÇ’leri ve güncel ortopedi/CRPS kılavuzları (AAOS / Harden 2022) doğrultusunda, özellikle el bileği/ayak bileği ve etkilenen ekstremite cerrahisinde serbest oksijen radikallerini ve mikrovasküler hasarı azaltmak için ameliyattan 2–7 gün önce başlayıp postoperatif 50 gün devam eden C Vitamini (500–1000 mg/gün oral) profilaksisi önerilir.',
    },
    {
      number: 5,
      title: 'Kronik Nöropatik Ağrı İlaçları & Opioidleri Asla Kesme (Yoksunluk = Şiddetli Alevlenme!)',
      content:
        'Gabapentin, Pregabalin, Duloksetin, Amitriptilin, Klonidin, oral/transdermal kronik opioidler ve varsa Bifosfonat/kortikosteroid tedavisi ameliyat sabahı eksiksiz sürdürülür. Kronik opioid alan hastada bazal günlük opioid eşdeğeri (MME) karşılanır ve akut cerrahi ağrı bunun üzerine multimodal adjuvanlarla eklenir.',
    },
    {
      number: 6,
      title: 'Spinal Kord Stimülatörü (SCS) & İntratekal Pompa Perioperatif Güvenlik Protokolü',
      content:
        'SCS/DRG stimülatörü olan hastada: (1) cerrahi öncesi cihaz amplitüdü sıfırlanıp kapatılır (veya cerrahi/MRG korumalı moda alınır), (2) monopolar koter elektrot ucunda termal spinal kord hasarı yapabileceğinden bipolar koter tercih edilir (monopolar şartsa dönüş plağı jeneratör ve elektrot hattından olabildiğince uzağa yerleştirilir), (3) elektrot/tünel seviyesinde spinal/epidural girişimden kaçınılır (zorunluysa floroskopi kılavuzluğu + sıkı asepsi!).',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Analjezi & Sempatik Tonus (Ağrı = Nüks Tetikleyicisi!)',
      direction: 'stable',
      target: 'Sıfır Kontrolsüz Nosisepsiyon · Sürekli Rejyonal Blok + Ketamin / Deksmedetomidin',
      rationale: 'Ağrı ve sempatik deşarj doğrudan α-adrenerjik süpersensitif CRPS ekstremitesinde vazospazm ve alevlenme başlatır.',
    },
    {
      parameter: 'Çekirdek & Ekstremite Sıcaklığı (Soğuk = Vazospazm & Allodini!)',
      direction: 'stable',
      target: '36,5–37,0 °C (Sıcak Ameliyathane + Aktif Isıtma — Etkilenen Ekstremiteyi Soğutma!)',
      rationale: 'Soğuk ortam özellikle kronik “soğuk” CRPS’de şiddetli vazokonstriksiyon, siyanoz ve dayanılmaz ağrı atağı tetikler.',
    },
    {
      parameter: 'Lokal Anestezik Toplam Doz Güvenliği (Rejyonal + IV Lidokain)',
      direction: 'stable',
      target: 'LAST Sınırına Dikkat — Aynı Anda Yüksek Doz Periferik Blok + IV Lidokain Birleştirme!',
      rationale: 'Sürekli periferik sinir bloğu veya epidural aktifken eşzamanlı IV Lidokain infüzyonu sistemik lokal anestezik toksisitesi (LAST) riskini artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Etkilenen Ekstremiteye IV Kanül, NIBP, Arter Hattı veya Uzun Pnömatik Turnike',
        detail: 'Mekanik travma ve turnike iskemisi akut şiddetli allodini ve haftalar/aylar süren CRPS alevlenmesi tetikler.',
        alternative: 'Tüm damar yolları ve NIBP sağlam ekstremiteden; turnikesiz veya rejyonal blok altında en kısa süreli turnike',
      },
      {
        agent: 'Tek Başına Yüksek Doz Remifentanil (Anti-Hiperaljezik Desteksiz!)',
        detail: 'Opioid kaynaklı hiperaljeziyi (OIH) ve postoperatif santral sensitizasyonu şiddetlendirerek ağrı krizine yol açar.',
        alternative: 'Subanestezik IV Ketamin + Deksmedetomidin + Magnezyum + rejyonal blok (Remifentanil kullanılırsa mutlaka Ketamin şemsiyesiyle!)',
      },
      {
        agent: 'Eşzamanlı Yüksek Doz Rejyonal Blok + IV Lidokain İnfüzyonu',
        detail: 'Aditif sistemik lokal anestezik toksisitesi (LAST — nöbet/kardiyak arrest) oluşturur.',
        alternative: 'Rejyonal kateter varsa IV Lidokain yerine Ketamin + Deksmedetomidin + Magnezyum kullan; rejyonal yoksa IV Lidokain tercih et',
      },
      {
        agent: 'Monopolar Koter (SCS / DRG Cihazı Açıkken) & SCS Elektrot Seviyesinde Kör Nöroaksiyel Girişim',
        detail: 'Elektrot ucunda termal spinal kord hasarı, cihaz arızası veya epidural kateter kesilmesi/enfeksiyonu riski taşır.',
        alternative: 'Cihazı kapat + bipolar koter + periferik sinir bloğu veya genel anestezi',
      },
    ],
    caution: [
      {
        agent: 'Kronik Opioid Toleransı & Sedasyon Dengesi',
        detail: 'Yüksek bazal opioid ve gabapentinoid kullanan hastada yetersiz doz yoksunluk/alevlenme, aşırı bolus ise solunum depresyonu yapar.',
        alternative: 'Bazal opioid devamı + multimodal adjuvanlar (Ketamin, Deksmedetomidin, Parasetamol, NSAİİ, rejyonal) + PACU’da kapnografi/SpO₂ izlemi',
      },
      {
        agent: 'Yüksek Doz Ketamin (Psikiyatrik / Anksiyete Öyküsü Olanlarda)',
        detail: 'Subanestezik dozda bile disfori veya halüsinasyon yapabilir.',
        alternative: 'Düşük doz (0,25–0,3 mg/kg bolus → 0,1–0,2 mg/kg/saat) + Midazolam/Propofol/Deksmedetomidin ile dengelenmesi',
      },
    ],
    preferred: [
      {
        agent: 'Sürekli Kateterli USG Periferik Sinir Bloğu (48–72 sa) / Epidural / Sempatik Blok',
        detail: 'Cerrahi nosisepsiyonu ve sempatik eferent aktiviteyi doğrudan bloke ederek CRPS nüksünü en güçlü biçimde azaltır.',
      },
      {
        agent: 'Anti-Hiperaljezik Multimodal Protokol: IV Ketamin + Deksmedetomidin + Magnezyum + Parasetamol ± NSAİİ',
        detail: 'NMDA blokajı ve α₂-sempatolizle opioid ihtiyacını, OIH’yi ve santral sensitizasyonu kırar.',
      },
      {
        agent: 'Perioperatif C Vitamini (500–1000 mg/gün × 50 Gün) & Sıcak Ameliyathane (36,5–37,0 °C)',
        detail: 'Mikrovasküler inflamasyonu ve soğuk kaynaklı vazospazmı azaltır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Gabapentin, Pregabalin, Duloksetin, Amitriptilin & Klonidin',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Sabah normal dozda verilir; postoperatif ilk saatlerde sürdürülür',
        rationale: 'Rebound nöropatik ağrı, Klonidin hipertansiyonu ve CRPS alevlenmesini önler.',
      },
      {
        drugClass: 'Kronik Oral / Transdermal Opioidler (Fentanil Yama, Oksikodon, Morfin, Buprenorfin)',
        action: 'continue',
        actionLabel: 'BAZAL DOZU KESME — FENTANİL YAMASINI ISITICIDAN KORU!',
        timing: 'Transdermal yama yerinde bırakılır (üzerine sıcak hava battaniyesi konmaz → doz aşımı!); oral dozlar devam edilir',
        rationale: 'Akut opioid yoksunluğunu ve kontrolsüz postoperatif hiperaljeziyi önler.',
      },
      {
        drugClass: 'Kısa Süreli Kortikosteroid / Bifosfonat / C Vitamini (Aktif CRPS Tedavisi)',
        action: 'continue',
        actionLabel: 'DEVAM ET (KRONİK STEROİDDE HPA EKSENİ / STRES DOZU DEĞERLENDİR)',
        timing: 'C Vitamini (500–1000 mg/gün) perioperatif 50 gün sürdürülür; > 3 hafta ≥ 5 mg prednizolon eşdeğeri alıyorsa stres doz steroid planlanır',
        rationale: 'Nüks profilaksisi ve adrenal güvenlik sağlar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Etkilenen Ekstremitede Aktif, Alevli “Sıcak” CRPS (Şiddetli Ödem, Allodini, Kontrolsüz Ağrı) — Acil Olmayan Elektif Cerrahi',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Mümkünse Ertele — Algoloji & Fizik Tedavi ile Remisyon/Stabilizasyon',
      detail: 'Aktif alevlenme döneminde etkilenen ekstremiteye yapılan elektif cerrahi %50–70’e varan ağır CRPS kötüleşmesiyle ilişkilidir.',
    },
    {
      condition: 'Remisyonda / Stabil CRPS veya Ertelenemeyen Cerrahi (Algoloji Planı, Sürekli Rejyonal Blok, Anti-Hiperaljezik Protokol, C Vitamini & SCS Güvenliği Hazır)',
      decision: 'proceed',
      decisionLabel: 'Ekstremite Koruması, Sürekli Rejyonal + Ketamin/Deks Protokolü ve C Vitaminiyle Devam',
      detail: 'Multidisipliner ağrı planıyla nüks riski en aza indirilerek güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'CRPS tipi (Tip I vs Tip II), etkilenen ekstremite ve yayılımı, aktif mi remisyonda mı olduğu, allodini/soğuk hassasiyeti, kronik nöropatik ilaçlar ve günlük opioid eşdeğeri (MME), daha önceki blok yanıtları, anksiyete/PTSD düzeyi ve implante cihazlar (SCS/DRG/intratekal pompa) ayrıntılı belgelenir.',
      ],
      diagnosticsAndLabs: [
        'Standart preoperatif tetkikler; SCS/DRG stimülatörü varsa cihaz kimlik kartı, üretici protokolü ve güncel vertebral/göğüs grafisi (elektrot ve jeneratör konumu!).',
      ],
      optimizationAndConsults: [
        'Algoloji konsültasyonu ile sürekli rejyonal kateter/sempatik blok ve postoperatif multimodal analjezi planı önceden kurulur; ekstremite cerrahisinde ameliyattan 2–7 gün önce C Vitamini (500–1000 mg/gün) başlanır; etkilenen ekstremiteye “İŞLEM YAPILMAZ” uyarısı işaretlenir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun ekstremite cerrahilerinde sürekli kateterli USG periferik sinir bloğu veya epidural/sempatik blok + hafif sedasyon (veya genel anesteziye ek olarak) altın standarttır. Genel anestezide Propofol TIVA veya Sevofluran + Ketamin + Deksmedetomidin + Magnezyum (rejyonal yoksa IV Lidokain) uygulanır.',
      ],
      monitoringAndAccess: [
        'Tüm IV yollar, NIBP ve arter hattı sağlam ekstremitede! Sürekli çekirdek ısı izlemi (36,5–37,0 °C); SCS varsa cihaz kapatılıp bipolar koter hazırlanır.',
      ],
      airwayManagement: [
        'Standart güvenli hava yolu; etkilenen üst ekstremitede boyun/omuz traksiyonu ve basısından kaçınılır.',
      ],
      inductionAndMaintenance: [
        'Sakin anksiyoliz + subanestezik IV Ketamin (0,25–0,5 mg/kg → 0,1–0,25 mg/kg/saat) + Deksmedetomidin (0,2–0,5 µg/kg/saat) + Magnezyum + Parasetamol ± NSAİİ; tek başına yüksek doz Remifentanil verilmez; POBK için Ondansetron + Deksametazon uygulanır.',
      ],
      ventilationFluidPosition: [
        'Sıcak ameliyathane ve aktif ısıtma (transdermal Fentanil yaması varsa yama üstü ısıtılmaz!); etkilenen ekstremite kalın yumuşak pedlerle korunur; pnömatik turnikeden mümkünse kaçınılır.',
      ],
      emergenceAndExtubation: [
        'Ağrısız, sakin ve sıcak uyanma (titreme ve ajitasyon sempatik alevlenme yapar → Deksmedetomidin köprülemesi!); PACU’ya geçmeden rejyonal bloğun tam etkinliği doğrulanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Sürekli periferik sinir bloğu/epidural kateteri 48–72 saat Algoloji/Akut Ağrı Servisi takibinde sürdürülür; yüksek doz kronik opioid + adjuvan alan hastalar ilk gece yakın SpO₂/sedasyon izleminde tutulur.',
      ],
      analgesiaStrategy: [
        'Bazal kronik opioid + gabapentinoid/SNRI devamı + sürekli rejyonal blok + Parasetamol/NSAİİ + gerekirse kısa süreli post-op düşük doz Ketamin/Deksmedetomidin; C Vitamini 50 gün sürdürülür.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif 1–4. haftada artan yanıcı ağrı, allodini, ödem veya renk/ısı değişikliği gelişirse erken CRPS alevlenmesi açısından vakit kaybetmeden Algolojiye (kısa süreli oral steroid, sempatik blok, erken nazik fizik tedavi) yönlendirilir. SCS cihazı cerrahi sonrası yeniden açılarak program doğrulanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'crps-vitamin-c-and-scs-safety',
      title: 'İki Kanıta Dayalı Perioperatif İnci: C Vitamini Profilaksisi & SCS / DRG Cihaz Güvenliği',
      badge: 'C Vitamini & SCS Güvenliği',
      tone: 'indigo',
      items: [
        'C Vitamini Profilaksisi (Zollinger RKÇ & AAOS / Harden 2022): Ekstremite kırığı veya CRPS öykülü ekstremite cerrahisinde 500–1000 mg/gün C Vitamini (ameliyat öncesi başlayıp 50 gün devam) oksidatif stresi ve nörojenik inflamasyonu azaltarak CRPS insidansını ve nüksünü anlamlı düşürür; ucuz, güvenli ve rutin uygulanabilir bir profilaksidir.',
        'SCS / DRG Stimülatörü Olan Hastada 4 Kural: (1) Elektif cerrahi öncesi cihaz kapatılır (amplitüd sıfırlanır / cerrahi mod), (2) Bipolar koter tercih edilir (monopolar zorunluysa düşük güç + kısa atım + dönüş plağı jeneratör/elektrottan en uzak bölgede), (3) Elektrot seviyesinde kör spinal/epidural yapılmaz, (4) Cerrahi bitiminde PACU’da cihaz tekrar açılıp empedans/program çalışması hastayla doğrulanır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'PACU’da Akut CRPS Ağrı Fırtınası / Şiddetli Allodini Atağı veya Opioid Hiperaljezisi Kurtarma',
    subtitle: 'Standart Opioid Boluslarına Yanıtsız Şiddetli Yanıcı Ekstremite Ağrısında İlk Adımlar',
    triggers: [
      'Rejyonal blok başarısızlığı, turnike iskemisi veya etkilenen ekstremiteye yanlışlıkla NIBP/IV teması',
      'Tek başına yüksek doz Remifentanil sonrası opioid kaynaklı hiperaljezi (OIH) veya kronik ilaç atlanması',
      'Soğuk PACU ortamı, anksiyete ve sempatik vazospazm',
    ],
    recognition: [
      'Artan IV opioid boluslarına rağmen şiddeti düşmeyen (VAS 9–10) yakıcı/zonklayıcı ekstremite ağrısı, çarşaf temasına bile dayanıksızlık (allodini), ciltte soğukluk/siyanoz veya kızarıklık/ödem ve yoğun ajitasyon.',
    ],
    immediateSteps: [
      '1. OPİOİD DÖNGÜSÜNÜ KIR & ORTAMI ISIT: Sadece opioid artırmayı durdur (solunum depresyonu yapar, hiperaljeziyi çözmez!); etkilenen ekstremiteyi sıcak hava battaniyesiyle nazikçe ısıt ve üzerindeki her türlü bası/sargı sıkılığını kontrol et.',
      '2. KURTARMA NMDA & SEMPATOLİZ: Subanestezik IV Ketamin (0,15–0,25 mg/kg yavaş bolus → 0,1–0,2 mg/kg/saat infüzyon) + IV Deksmedetomidin (0,2–0,5 µg/kg/saat) veya (rejyonal blok yoksa) IV Lidokain (1–1,5 mg/kg yavaş bolus) + IV Parasetamol/NSAİİ uygula.',
      '3. KURTARMA REJYONAL / SEMPATİK BLOK: Ağrı sürüyorsa Algoloji/rejyonal ekip tarafından USG kılavuzlu kurtarma periferik sinir bloğu (veya sürekli kateter / stellat-lomber sempatik blok) yerleştir; kronik gabapentinoid/opioid/Klonidin dozlarını derhal tamamla.',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=pots-autonomic-dysfunction',
    portalEmergencyLabel: 'Otonomik & Sempatik Yönetim Bağlantılarına Bak',
  },
  quickChecklist: [
    'CRPS tipi (I/II), etkilenen ekstremite, aktif/remisyon durumu, kronik nöropatik/opioid ilaçlar ve SCS/pompa varlığı belgelendi',
    'Etkilenen ekstremiteye “IV / NIBP / KAN ALIMI YAPILMAZ” uyarısı işaretlendi; tüm erişimler sağlam tarafa alındı',
    'Sürekli kateterli rejyonal/sempatik blok, turnikesiz (veya kısa süreli) cerrahi ve perioperatif C Vitamini (500–1000 mg/gün × 50 gün) planlandı',
    'Anti-hiperaljezik protokol (Ketamin + Deksmedetomidin + Magnezyum ± IV Lidokain — LAST sınırına dikkat!) ve kronik ilaç devamı sağlandı',
    'SCS/DRG varsa cihaz kapatıldı, bipolar koter hazırlandı ve sıcak ameliyathane/PACU (36,5–37,0 °C) kuruldu',
  ],
  contextualLinks: [
    {
      label: 'Ketamin Protokolü (NMDA Blokajı & Santral Sensitizasyon / OIH Koruması)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
    {
      label: 'Lidokain Protokolü (Anti-Hiperaljezik IV İnfüzyon & LAST Güvenlik Sınırı)',
      href: '#tedavi=lidocaine',
      badge: 'İlaç',
    },
    {
      label: 'Deksmedetomidin Protokolü (Sempatoliz & Opioid-Sparing Analjezi)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Magnezyum Sülfat Protokolü (NMDA Adjuvan Analjezi)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (Multimodal Analjezi Temeli)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
    {
      label: 'POTS & Long COVID Otonom Disfonksiyonu (Sempatik Disfonksiyon & Küçük Lif Nöropatisi)',
      href: '#arac=comorbidities&sub=pots-autonomic-dysfunction',
      badge: 'Otonomi',
    },
  ],
  references: [
    {
      citation:
        'Harden RN, McCabe CS, Goebel A, et al. Complex Regional Pain Syndrome: Practical Diagnostic and Treatment Guidelines, 5th Edition. Pain Med. 2022;23(Suppl 1):S1–S53.',
      type: 'guideline',
      note: 'Budapeşte tanı kriterleri, CRPS Tip I/II yönetimi, perioperatif nüks önleme (rejyonal blok, Ketamin, C Vitamini), SCS/DRG nöromodülasyon ve multidisipliner rehabilitasyon.',
    },
    {
      citation:
        'Zollinger PE, Tuinebreijer WE, Breederveld RS, Kreis RW. Can Vitamin C Prevent Complex Regional Pain Syndrome in Patients with Wrist Fractures? A Multicenter, Randomized, Double-Blind Dose-Response Study. J Bone Joint Surg Am. 2007;89(7):1424–1431.',
      type: 'trial',
      note: '500 mg/gün × 50 gün C Vitamini profilaksisinin ekstremite travması/cerrahisinde CRPS insidansını anlamlı düşürdüğünü gösteren çok merkezli RKÇ.',
    },
    {
      citation:
        'Reuben SS. Preventing the Development of Complex Regional Pain Syndrome After Surgery. Anesthesiology. 2004;101(5):1215–1224 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'Etkilenen ekstremite koruması, turnike kaçınması, sürekli rejyonal/sempatik blok, Ketamin/Klonidin/Deksmedetomidin anti-hiperaljezisi ve SCS koter güvenliği.',
    },
  ],
};
