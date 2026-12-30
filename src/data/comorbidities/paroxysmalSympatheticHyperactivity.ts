import { ComorbidityDefinition } from '../../types/comorbidities';

export const paroxysmalSympatheticHyperactivity: ComorbidityDefinition = {
  id: 'paroxysmal-sympathetic-hyperactivity',
  name: 'Paroksismal Sempatik Hiperaktivite — PSH / Otonomik Fırtına (PSH-AM Skoru, MH / Sepsis Ayırıcı Tanısı & Sempatolitik Yönetim)',
  englishName: 'Paroxysmal Sympathetic Hyperactivity',
  shortCode: 'Sempatik Fırtına (PSH)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler'],
  aliases: [
    'Paroxysmal Sympathetic Hyperactivity',
    'Paroksismal Sempatik Hiperaktivite',
    'PSH',
    'PSH-AM',
    'Otonomik Fırtına',
    'Sempatik Fırtına',
    'Sympathetic Storming',
    'Diencephalic Seizures',
    'Paroxysmal Autonomic Instability with Dystonia',
    'PAID',
    'Dysautonomia after TBI',
  ],
  tags: [
    {
      label: 'Akut Beyin Hasarı (%80 TBH · %10 Hipoksi · %5 İnme): Epizodik Ateş, Taşikardi, Hipertansiyon, Terleme & Distoni!',
      tone: 'rose',
    },
    {
      label: 'PSH-AM Skoru (Baguley 2014 ≥ 17 Olası PSH) · İntraop Malign Hipertermi (EtCO₂!) & Sepsis Dışlaması Şart!',
      tone: 'amber',
    },
    {
      label: 'Abortif: IV Morfin + Deksmedetomidin + Propranolol · Profilaksi: Propranolol, Klonidin, Gabapentin, Baklofen (Kesme!)',
      tone: 'indigo',
    },
    {
      label: 'Süksinilkolin MUTLAK ✕ (Üst Motor Nöron / İmmobilite) · Hipermetabolizma (%150–200 Enerji) · Lancet Neurol',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Baguley 2014 PSH-AM Uluslararası Konsensüsü · Meyfroidt 2017 (Lancet Neurol) · Stoelting’s 8e',
  summary:
    'Paroksismal Sempatik Hiperaktivite (PSH — “otonomik/sempatik fırtına”), akut ağır beyin hasarını (%80 travmatik beyin hasarı, %10 hipoksik-iskemik ensefalopati, %5 inme/SAK) izleyen dönemde kortikal inhibitör kontrolün kaybıyla ortaya çıkan ve epizodik taşikardi, hipertansiyon, takipne, hipertermi, aşırı terleme ve ekstansör distoni ataklarıyla seyreden hiperadrenerjik bir sendromdur. Perioperatif dönemde (trakeostomi, PEG, VP şant, kranioplasti, ortopedi) sıklıkla Malign Hipertermi, sepsis veya yetersiz anesteziyle karışır; kronik sempatolitiklerin kesilmemesi, derin analjezi/Deksmedetomidin köprülemesi ve Süksinilkolin yasağı temel anestezi kurallarıdır.',
  redFlagBanner: {
    title: 'Paroksismal Sempatik Hiperaktivitede (PSH) 5 Kritik Anestezi Tuzağı',
    message:
      '1) İntraoperatif Malign Hipertermi ve sepsis ayırıcı tanısı: PSH ateş, taşikardi ve kas postürüyle Malign Hipertermiyi taklit eder; ancak MH’deki hızlı EtCO₂ patlaması, masseter spazmı ve ağır metabolik asidoz PSH’de yoktur, yine de yeni enfeksiyon, PE ve ilaç çekilmesi mutlaka dışlanmalıdır. 2) Kronik PSH ilaçlarının ani kesilmesi: Propranolol, Klonidin, Gabapentin, Bromokriptin veya intratekal/oral Baklofen’in ameliyat sabahı atlanması dakikalar/saatler içinde şiddetli rebound sempatik fırtına ve hipertansif kriz tetikler. 3) Non-nosiseptif uyaranlarla allodinik fırtına: Endotrakeal aspirasyon, pozisyonlama, dolu mesane veya yüzeyel anestezi şiddetli atak başlatır; derin analjezi, Propofol/Deksmedetomidin ve mümkünse rejyonal/lokal blok spinal afferent girişi keserek en güçlü korumayı sağlar. 4) Süksinilkolin mutlak yasağı: Altta yatan ağır beyin hasarı, spastisite ve uzun süreli immobilite nedeniyle Süksinilkolin masif hiperkalemik arrest riski taşır; Rokuronyum + Sugammadeks seçilir. 5) Ağır hipermetabolizma ve postoperatif uyanma fırtınası: PSH hastalarında enerji tüketimi %150–200 artmıştır (dehidratasyon, katabolizma, heterotopik ossifikasyon); uyanma/ekstübasyonda fırtınayı önlemek için Deksmedetomidin infüzyonu sürdürülür ve abortif IV Morfin/Propranolol hazır tutulur.',
  },
  cockpitHighlights: [
    {
      label: 'PSH-AM Tanı Skoru',
      value: 'CFS + DLT ≥ 17 = PSH',
      detail: '6 kardinal bulgu (KH, SKB, SS, Ateş, Terleme, Distoni) + uyaranla aşırı yanıt! Dışlama tanısı: önce MH, sepsis ve VTE dışla!',
      tone: 'rose',
    },
    {
      label: 'Abortif (Atak Kesici)',
      value: 'Morfin · Deks · Propranolol',
      detail: 'Akut fırtınada IV Morfin (2–5 mg), Deksmedetomidin (0,2–0,7 µg/kg/sa) ve SSS geçişli Propranolol (veya Esmolol) ilk çizgidir!',
      tone: 'amber',
    },
    {
      label: 'İdame & Rebound',
      value: 'Klonidin / Baklofen Kesme!',
      detail: 'Propranolol, Klonidin, Gabapentin, Bromokriptin ve Baklofen ameliyat sabahı devam edilir; ani kesme ağır rebound fırtına yapar!',
      tone: 'indigo',
    },
    {
      label: 'İntraop & NMB',
      value: 'Sch ✕ · Deks Köprüsü · Rejyonal',
      detail: 'Üst motor nöron/immobilite → Süksinilkolin MUTLAK ✕! Rejyonal blok/infiltrasyon + Deksmedetomidin allodinik tetiği keser!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Eksitatör-İnhibitör Oran (EIR) Modeli & Spinal Disinhibisyon: Ağır diffüz aksonal hasar (DAI), hipoksik-iskemik beyin hasarı veya beyin sapı/diensefalon lezyonları normalde spinal sempatik refleksleri baskılayan inen inhibitör yolları keser. Sonuçta medulla spinalis düzeyindeki sempatik devreler aşırı duyarlı hale gelir ve normalde ağrısız olan hafif uyaranlar bile (trakeal aspirasyon, çarşaf düzeltme, pozisyon çevirme, dolu mesane, konstipasyon) aşırı adrenalin/noradrenalin boşalmasıyla 20–60 dakika süren “otonomik fırtına” ataklarını tetikler.',
    'Altı Kardinal Klinik Bulgu & PSH-AM Uluslararası Konsensüsü (Baguley 2014): Tipik atakta ani taşikardi (≥ 120–140/dk), sistolik hipertansiyon (≥ 160–180 mmHg), takipne (≥ 30/dk), non-enfeksiyöz hipertermi (≥ 38–39 °C), profüz terleme ve dekortike/deserebre ekstansör distonik postür bir arada görülür; ataklar arasında vital bulgular normale veya normale yakına döner.',
    'Sekonder Beyin Hasarı & Ağır Sistemik Katabolizma: Kontrolsüz PSH atakları serebral metabolik hızı ve KİB’i artırır, stres kardiyomiyopatisi ve aritmileri tetikler. Dinlenme enerji harcaması bazalin %150–200’üne çıkarak haftalar içinde ağır kilo kaybı, hipoalbüminemi, dehidratasyon, hipernatremi, bağışıklık baskılanması ve eklemlerde heterotopik ossifikasyona (pozisyonlama ve eklem sertliği!) neden olur.',
    'İntraoperatif Ayırıcı Tanı Zorluğu: Genel anestezi altında ekstansör postür kas gevşeticilerle maskelendiğinden intraoperatif PSH atağı yalnızca açıklanamayan taşikardi, hipertansiyon, ateş ve terleme şeklinde ortaya çıkabilir. Bu tablo Malign Hipertermi, feokromositoma, tiroid fırtınası, sepsis, mesane distansiyonu veya yetersiz analjeziyle birebir örtüştüğünden sistematik hızlı dışlama şarttır.',
  ],
  severityClassification: {
    title: 'PSH-AM (Assessment Measure — Baguley 2014) Tanı Olasılığı ve Klinik Şiddet Evrelemesi',
    rows: [
      {
        stage: 'PSH-AM Toplam < 8 Puan (Olası Değil)',
        criteria:
          'CFS (Klinik Bulgu Skoru 0–18) + DLT (Tanı Olasılık Aracı 0–11) toplamı < 8; tekil/izole taşikardi veya sürekli enfeksiyöz ateş.',
        anestheticImplication:
          'PSH’den önce mutlaka sepsis, pulmoner emboli, ağrı, ilaç/alkol çekilmesi veya tirotoksikoz araştırılır.',
      },
      {
        stage: 'PSH-AM Toplam 8–16 Puan (Olası / Possible PSH)',
        criteria:
          'Hafif-orta şiddette paroksismal sempatik bulgular (CFS 1–12), tetikleyici uyaranla kısmi artış, diğer nedenler dışlanmış.',
        anestheticImplication:
          'Düşük doz profilaksi (Propranolol / Gabapentin) sürdürülür; intraoperatif derin analjezi, normotermi ve uyarıcı manipülasyonlarda Deksmedetomidin desteği planlanır.',
      },
      {
        stage: 'PSH-AM Toplam ≥ 17 Puan (Yüksek Olasılıklı / Probable PSH — Ağır Otonomik Fırtına)',
        criteria:
          'CFS ≥ 13 (KH ≥ 140, SKB ≥ 180, SS ≥ 35, Ateş ≥ 39 °C, şiddetli terleme ve dirençli ekstansör distoni) + günde ≥ 2 atak, non-nosiseptif uyaranla patlama.',
        anestheticImplication:
          'YÜKSEK PERİOPERATİF RİSK! İnvaziv arter hattı, çoklu idame ajanların (Propranolol + Klonidin + Gabapentin ± Baklofen) eksiksiz devamı, Propofol/Remifentanil + Deksmedetomidin köprülemesi, çekili IV Morfin/Propranolol ve post-op YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Dışlama Tanısı Kuralı — İntraoperatif PSH vs Malign Hipertermi vs Sepsis!',
      content:
        'PSH tanısı asla dışlama yapılmadan konmaz. Ameliyatta ani ateş, taşikardi ve hipertansiyon geliştiğinde ilk 60 saniyede EtCO₂ ve kan gazına bakılır: hızla fırlayan EtCO₂ (> 60–80 mmHg), kombine metabolik-respiratuvar asidoz, masseter spazmı ve hiperkalemi Malign Hipertermi (derhal Dantrolen!) lehinedir. EtCO₂ normal/hafif yüksek, gaz değişimi stabildir ve bilinen TBH/hipoksik beyin hasarı varsa PSH atağı düşünülür; eşzamanlı sepsis, dolu mesane ve yüzeyel anestezi de kontrol edilir.',
    },
    {
      number: 2,
      title: 'İdame PSH İlaçları Ameliyat Sabahı ASLA Kesilmez (Rebound Fırtına Koruması!)',
      content:
        'Lipofilik non-selektif Propranolol (SSS geçişi nedeniyle Metoprolol’den üstündür ve katekolamin kaynaklı hipermetabolizmayı baskılar!), Klonidin, Gabapentin, Bromokriptin ve oral/intratekal Baklofen ameliyat sabahı mutlaka PEG/NG veya oral yoldan verilir. Klonidin’in veya intratekal Baklofen’in kesilmesi yaşamı tehdit eden rebound hipertansif/hipertermik fırtına yaratır; enteral yol mümkün değilse IV Deksmedetomidin + IV Propranolol/Esmolol ile köprülenir.',
    },
    {
      number: 3,
      title: 'Tetikleyici Uyaran Kontrolü & Spinal Afferent Blokajı (Rejyonal + Derin Analjezi!)',
      content:
        'PSH’nin temel motoru ağrılı ve ağrısız periferik uyaranların disinhibe spinal sempatik devreleri ateşlemesidir. Cerrahi öncesi ve sırasında dolu mesane (Foley!), konstipasyon, soğuk/sıcak stres ve endotrakeal tüp iritasyonu önlenir; uygun olgularda USG periferik sinir bloğu veya yara yeri lokal anestezik infiltrasyonu spinal afferent bombardımanı keserek en etkili PSH profilaksisini sunar.',
    },
    {
      number: 4,
      title: 'Abortif (Atak Kesici) Üçlü: IV Morfin + Deksmedetomidin + Lipofilik β-Bloker',
      content:
        'Akut PSH atağını en hızlı kesen farmakolojik kombinasyon IV Morfin (2–5 mg titre; allodinik afferent iletimi hızla keser), IV Deksmedetomidin (0,2–0,7 µg/kg/saat; solunum depresyonu yapmadan santral sempatoliz) ve IV Propranolol (1–2 mg yavaş titre; yoksa Esmolol infüzyonu) üçlüsüdür. Eşlik eden şiddetli ekstansör distoni/ajitasyonda kısa etkili IV Midazolam eklenir.',
    },
    {
      number: 5,
      title: 'Süksinilkolin MUTLAK ✕ (Hiperkalemi!) & KİB / Spastisite Duyarlı İlaç Seçimi',
      content:
        'PSH neredeyse her zaman > 48–72 saattir süren ağır üst motor nöron hasarı, spastisite ve immobilite zemininde geliştiğinden Süksinilkolin masif hiperkalemik kardiyak arrest riskiyle MUTLAK kontrendikedir; Rokuronyum + kantitatif TOF + Sugammadeks kullanılır. Aktif KİBAS veya kraniyektomi defekti varsa Propofol TIVA + Remifentanil + Deksmedetomidin (N₂O ✕!) seçilir.',
    },
    {
      number: 6,
      title: 'Hipermetabolizma, Sıvı-Elektrolit & Heterotopik Ossifikasyon Pozisyonlaması',
      content:
        'Yoğun terleme ve %150–200 artmış enerji tüketimi nedeniyle hastalar sıklıkla hipovolemik, hipoalbüminemik, hipernatremik ve kataboliktir → preoperatif hacim/elektrolit düzeltilir ve aktif yüzey soğutma/normotermi (36,0–37,0 °C) sağlanır. Kalça, diz ve dirseklerde sık görülen spastik kontraktür ve heterotopik ossifikasyon nedeniyle zorlamalı eklem açma yapılmaz, kalın jel yastıklama uygulanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı & Kan Basıncı (Sempatik Fırtına & Sekonder Beyin Hasarı Koruması)',
      direction: 'stable',
      target: 'KH < 100–110/dk · SKB 110–150 mmHg · KİB Riski Varsa CPP 60–70 mmHg',
      rationale: 'Kontrolsüz taşikardi ve hipertansiyon KİB artışına, stres kardiyomiyopatisine ve miyokard iskemisine yol açar.',
    },
    {
      parameter: 'Çekirdek Vücut Sıcaklığı & Metabolizma',
      direction: 'stable',
      target: '36,0–37,0 °C (Aktif Normotermi — Ateş ≥ 38,0 °C’de Derhal Müdahale!)',
      rationale: 'Nörojenik hipertermi her 1 °C artışta serebral oksijen tüketimini ~%7 artırır ve sekonder beyin hasarını büyütür.',
    },
    {
      parameter: 'EtCO₂ & Ventilasyon (MH Ayırıcı Tanı & KİB Hedefi)',
      direction: 'stable',
      target: 'PaCO₂ 35–40 mmHg · Ani EtCO₂ Sıçraması Yokluğunun Doğrulanması',
      rationale: 'Hızlı açıklanamayan EtCO₂ artışı PSH değil Malign Hipertermi lehinedir; normokapni serebral kan akımını korur.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (Ağır Beyin Hasarı, Spastisite & İmmobilite Zemininde!)',
        detail: 'Üst motor nöron hasarı ve uzun süreli hareketsizlik nedeniyle ekstrasinaptik AChR up-regülasyonuyla masif hiperkalemik arrest riski taşır.',
        alternative: 'Rokuronyum + kantitatif TOF + Sugammadeks',
      },
      {
        agent: 'Ketamin, Efedrin, Desfluran (Hızlı Konsantrasyon Artışı) & Sempatomimetikler',
        detail: 'Santral sempatik deşarjı doğrudan artırarak şiddetli PSH atağı ve hipertansif/taşikardik fırtına tetikler.',
        alternative: 'Propofol TIVA + Remifentanil + Deksmedetomidin; hipotansiyonda düşük doz Fenilefrin/Noradrenalin',
      },
      {
        agent: 'Santral Dopamin Antagonistleri (Haloperidol, Metoklopramid, Droperidol)',
        detail: 'Distonik postürü şiddetlendirir ve Nöroleptik Malign Sendrom (NMS) ile karışan hipertermik/rijid tablo yaratabilir.',
        alternative: 'POBK için Ondansetron + Deksametazon; ajitasyon/fırtına için Deksmedetomidin, Morfin veya Midazolam',
      },
      {
        agent: 'Kronik Klonidin, Propranolol veya İntratekal Baklofen’in Ani Kesilmesi',
        detail: 'Şiddetli rebound hipertansiyon, taşikardi, hipertermi ve yaşamı tehdit eden çekilme fırtınası oluşturur.',
        alternative: 'Ameliyat sabahı PEG/oral devam; enteral yol kapalıysa IV Deksmedetomidin + IV Propranolol/Esmolol köprülemesi',
      },
    ],
    caution: [
      {
        agent: 'Kardiyoselektif β₁-Blokerler (Metoprolol / Atenolol) — Tek Başına Kullanım',
        detail: 'SSS geçişleri zayıftır ve β₂ aracılı hipermetabolizma/terleme/ateş yanıtını lipofilik Propranolol kadar etkin baskılayamaz.',
        alternative: 'Lipofilik non-selektif Propranolol (astım/KOAH yoksa!) + Deksmedetomidin / Klonidin; intraop acil hız kontrolünde Esmolol',
      },
      {
        agent: 'N₂O (Azot Protoksit) & Hipotonik Sıvılar',
        detail: 'Altta yatan TBH/KİB riskinde serebral kan hacmini ve beyin ödemini artırır.',
        alternative: 'O₂/Hava + Propofol TIVA (veya düşük MAC Sevofluran) ve izotonik %0,9 NaCl / dengeli kristalloid',
      },
      {
        agent: 'Yüksek Doz Morfin / Benzodiazepin (Ekstübe veya Spontan Soluyan Hastada)',
        detail: 'Akut atağı hızla keser ancak altta yatan bilinç bozukluğuyla birleşerek solunum depresyonu/aspirasyon yapabilir.',
        alternative: 'Titre küçük boluslarla IV Morfin + solunum koruyucu Deksmedetomidin infüzyonu ve sürekli SpO₂/EtCO₂ izlemi',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA + Remifentanil + Deksmedetomidin İnfüzyonu (0,2–0,7 µg/kg/saat)',
        detail: 'Hem KİB’i korur hem de indüksiyon, cerrahi ve uyanma/ekstübasyon dönemlerinde PSH fırtınasını en güçlü biçimde baskılar.',
      },
      {
        agent: 'USG Periferik Sinir Bloğu / Yara Yeri Lokal İnfiltrasyonu + Parasetamol',
        detail: 'Allodinik spinal afferent girişi kaynağında keserek postoperatif atak sıklığını belirgin azaltır.',
      },
      {
        agent: 'Abortif Hazırlık: IV Morfin (2–5 mg) + IV Propranolol (veya Esmolol) + Aktif Soğutma',
        detail: 'İntraoperatif veya PACU’da atak patladığında ilk 2 dakikada sempatik deşarjı ve hipertermiyi durdurur.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Propranolol (Lipofilik Non-Selektif β-Bloker)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'PEG/NG/oral sabah dozu verilir; atlanırsa IV Propranolol/Esmolol ile köprülenir',
        rationale: 'SSS geçişi sayesinde taşikardi, hipertansiyon, terleme ve katekolamin kaynaklı hipermetabolizmayı baskılar.',
      },
      {
        drugClass: 'Klonidin (Santral α₂-Agonist)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM (ANİ KESME = REBOUND FIRTINA!)',
        timing: 'Sabah devam; enteral yol yoksa intraop/post-op IV Deksmedetomidin infüzyonuyla köprülenir',
        rationale: 'Rebound sempatik fırtına ve şiddetli hipertansiyonu önler.',
      },
      {
        drugClass: 'Gabapentin, Bromokriptin & Oral / İntratekal Baklofen',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM (İNTRATEKAL POMPAYI ASLA DURDURMA!)',
        timing: 'Gabapentin ve Bromokriptin PEG/NG’den sürdürülür; intratekal Baklofen pompasının pil/doluluk durumu preop teyit edilir',
        rationale: 'Allodinik ağrı/distoni eşiğinin çökmesini ve ölümcül Baklofen çekilme sendromunu engeller.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Yeni Başlangıçlı / Kontrolsüz PSH Benzeri Ateş-Taşikardi Tablosu (Sepsis, Menenjit, VTE/PE veya İntratekal Baklofen Pompa Arızası Dışlanmamışsa)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Önce Enfeksiyon, PE, KİB ve İlaç Çekilmesi Dışlaması',
      detail: 'PSH bir dışlama tanısıdır; altta yatan aktif sepsis veya pompa arızasıyla elektif cerrahiye girilmesi yüksek mortalite taşır.',
    },
    {
      condition: 'Tanısı Netleşmiş, Profilaksi Rejimi Oturmuş PSH (Propranolol / Klonidin / Gabapentin Devam · Elektrolit & Hidrasyon Düzeltilmiş · YBÜ Hazır)',
      decision: 'proceed',
      decisionLabel: 'Deksmedetomidin Köprülemesi, Süksinilkolinsiz NMB ve Abortif Hazırlıkla Devam',
      detail: 'Trakeostomi, PEG, VP şant, kranioplasti veya ortopedik girişimler güvenle gerçekleştirilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Altta yatan beyin hasarı (TBH/DAI, hipoksik arrest, SAK/İPH), PSH-AM skoru ve günlük atak sıklığı, tetikleyici uyaranlar, güncel idame + abortif ilaç listesi (Propranolol, Klonidin, Gabapentin, Bromokriptin, Baklofen/pompa!), trakeostomi/PEG, kraniyektomi kemik defekti ve heterotopik ossifikasyon/kontraktürler belgelenir.',
      ],
      diagnosticsAndLabs: [
        'Elektrolitler (hipernatremi/dehidratasyon!), böbrek fonksiyonu, albümin/beslenme durumu, hemogram, enfeksiyon belirteçleri (CRP/prokalsitonin — aktif sepsis dışlaması!), CK (rabdomiyoliz?) ve 12-derivasyon EKG (stres kardiyomiyopatisi / QTc).',
      ],
      optimizationAndConsults: [
        'Tüm kronik PSH ilaçlarının ameliyat sabahı PEG/NG’den verilmesi garanti altına alınır; hipovolemi düzeltilir; abortif IV Morfin, Propranolol/Esmolol ve Deksmedetomidin infüzyonu indüksiyon öncesi hazırlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Propofol TIVA + Remifentanil + Deksmedetomidin infüzyonu (0,2–0,7 µg/kg/saat) altın standarttır; uygun cerrahilerde USG periferik sinir bloğu veya yara infiltrasyonu eklenerek spinal afferent tetiklenme kesilir.',
      ],
      monitoringAndAccess: [
        'İnvaziv arter hattı (ani hipertansif pik ve derin sempatolitik hipotansiyon takibi!), 5-derivasyon EKG, SpO₂, EtCO₂ (MH dışlaması!), BIS, kantitatif TOF, sürekli çekirdek ısı probu ve mesane distansiyonunu önlemek için Foley sonda.',
      ],
      airwayManagement: [
        'Süksinilkolin MUTLAK ✕ (Rokuronyum + Sugammadeks)! Mevcut trakeostomi varsa spiralli/güvenli kanül bağlantısı sağlanır; trakeal aspirasyon derin anestezi altında nazikçe yapılır.',
      ],
      inductionAndMaintenance: [
        'Yüzeyel anestezi ve ağrılı uyaran piklerinden kaçınılır; Ketamin, Efedrin ve antidopaminerjikler verilmez; POBK için Ondansetron + Deksametazon uygulanır.',
      ],
      ventilationFluidPosition: [
        'Normokapni (PaCO₂ 35–40 mmHg), izotonik sıvılarla övolemi (aşırı terleme kayıplarının yerine konması!), aktif normotermi (36,0–37,0 °C — gerekirse soğutma battaniyesi/soğuk IV sıvı hazır!), kraniyektomi defektine bası yasağı ve spastik/heterotopik ossifikasyonlu eklemlerde kalın yastıklama.',
      ],
      emergenceAndExtubation: [
        'Uyanma/ekstübasyon PSH atağının en sık tetiklendiği andır → Deksmedetomidin infüzyonu uyanma boyunca sürdürülür, Sugammadeks ile TOF ≥ 0,95 sağlanır, ağrı/tüp iritasyonu kontrol edilerek sakin derlenme sağlanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Ağır PSH hastaları YBÜ/nöro-YBÜ’de sürekli EKG, arter, SpO₂ ve ısı izleminde tutulur; gereksiz ağrılı hemşirelik manipülasyonları (sık aspirasyon/çevirme) analjezi/Deksmedetomidin öncesi zamanlanarak gruplanır.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (Parasetamol + lokal/rejyonal + gerekirse titre Morfin) ve Deksmedetomidin/Klonidin ile ağrı kaynaklı fırtına engellenir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Enteral (PEG/NG) Propranolol, Klonidin, Gabapentin, Bromokriptin ve Baklofen ilk saatlerde aksatılmadan yeniden başlanır; yüksek kalorili beslenme ve sıvı desteği sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'psh-vs-mh-differential-table',
      title: 'İntraoperatif Hipermetabolik Krizde Hızlı Ayırıcı Tanı: PSH vs Malign Hipertermi vs NMS / Baklofen Çekilmesi',
      badge: 'MH vs PSH Ayırımı',
      tone: 'amber',
      items: [
        'PSH vs Malign Hipertermi (MH): MH’de volatil/Sch sonrası dakikalar içinde hızlı EtCO₂ patlaması (> 60–100 mmHg), sert masseter/jeneralize rijidite, ağır mikst asidoz, hiperkalemi ve rabdomiyoliz gelişir; tedavisi Dantrolen’dir. PSH’de ise altta ağır beyin hasarı vardır, EtCO₂ patlaması yoktur, distoni paroksismal ve uyaran bağımlıdır; IV Morfin + Deksmedetomidin + Propranolol’e dakikalar içinde yanıt verir.',
        'PSH vs İntratekal Baklofen Çekilmesi / NMS / Serotonin Sendromu: İntratekal Baklofen çekilmesinde pompanın bitmesi/kateter kopmasıyla saatler içinde yaygın kaşıntı, şiddetli spastisite, ateş, rabdomiyoliz ve şok gelişir (acil intratekal Baklofen + IV Benzodiazepin gerekir!). NMS’de antidopaminerjik öyküsü ve “kurşun boru” rijidite; Serotonin Sendromunda klonus ve hiperrefleksi ön plandadır.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif veya PACU’da Akut Paroksismal Sempatik Fırtına (PSH Atağı) Kurtarma Protokolü',
    subtitle: 'İlk 60 Saniyede MH Dışlaması, Uyaran Kesme ve Abortif Sempatoliz',
    triggers: [
      'Yüzeyel anestezi, cerrahi ağrı, trakeal aspirasyon, ekstübasyon, dolu mesane veya pozisyon çevirme',
      'Ameliyat sabahı Propranolol, Klonidin, Gabapentin veya Baklofen’in atlanması',
      'Ketamin / Efedrin / antidopaminerjik uygulaması',
    ],
    recognition: [
      'Ani KH > 130–150/dk, SKB > 180 mmHg, hızlı ateş yükselişi (≥ 38,5–39,5 °C), profüz terleme, takipne ve uyanık/hafif sedasyonda ekstansör distonik postür.',
    ],
    immediateSteps: [
      '1. İLK 60 SANİYE — MH & MEKANİK TETİK DIŞLAMASI: EtCO₂, kan gazı (pH, K⁺, laktat) ve kas tonusunu kontrol et (hızlı EtCO₂ patlaması + jeneralize rijidite varsa derhal Malign Hipertermi / Dantrolen protokolüne geç!). Dolu mesane (Foley!), tüp iritasyonu ve yetersiz anestezi/analjeziyi hızla düzelt.',
      '2. ABORTİF SEMPATOLİZ (ALTIN ÜÇLÜ): IV Morfin (2–5 mg titre) + IV Deksmedetomidin infüzyonu (0,5–0,7 µg/kg/saat; gerekirse yavaş yükleme) + IV Propranolol (1 mg yavaş titre; yoksa Esmolol 0,5 mg/kg bolus → infüzyon) uygula; dirençli distoni varsa IV Midazolam (1–2 mg) ekle.',
      '3. HİPERTERMİ & SIVI DESTEĞİ: IV Parasetamol (1 g) + aktif yüzey soğutma (soğuk kompres/battaniye) + izotonik kristalloidle terleme kaybını yerine koy; postoperatif YBÜ’de idame profilaksi dozlarını (Propranolol/Klonidin/Gabapentin) optimize et.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=icp-crisis',
    portalEmergencyLabel: 'Nörokritik & KİBAS Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'PSH-AM skoru, altta yatan beyin hasarı, günlük atak sıklığı ve aktif sepsis/PE dışlaması tamamlandı',
    'Tüm idame PSH ilaçları (Propranolol, Klonidin, Gabapentin, Bromokriptin, oral/intratekal Baklofen) ameliyat sabahı verildi',
    'Süksinilkolin, Ketamin, Efedrin ve antidopaminerjikler (Haloperidol/Metoklopramid) dışlandı; Rokuronyum + Sugammadeks planlandı',
    'İnvaziv arter hattı, Foley sonda, çekirdek ısı probu, Propofol TIVA + Remifentanil + Deksmedetomidin köprülemesi ve aktif soğutma hazırlandı',
    'Abortif IV Morfin ve IV Propranolol/Esmolol çekili hazırlandı; spastik eklem/kraniyektomi defekti pozisyon koruması ve post-op YBÜ planlandı',
  ],
  contextualLinks: [
    {
      label: 'Travmatik Beyin Hasarı — TBH (PSH’nin En Sık Etiyolojisi · BTF/SIBICC Hedefleri)',
      href: '#arac=comorbidities&sub=traumatic-brain-injury',
      badge: 'Nöroloji',
    },
    {
      label: 'Subaraknoid Kanama — SAK (Serebral Vazospazm & Otonomik Fırtına)',
      href: '#arac=comorbidities&sub=subarachnoid-hemorrhage',
      badge: 'Nöroloji',
    },
    {
      label: 'Feokromositoma ve Paraganglioma — PPGL (Katekolamin Fırtınası Ayırıcı Tanısı)',
      href: '#arac=comorbidities&sub=pheochromocytoma',
      badge: 'Endokrin',
    },
    {
      label: 'Deksmedetomidin Protokolü (PSH Abortif & Uyanma Köprülemesi)',
      href: '#tedavi=dexmedetomidine',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol Protokolü (İntraoperatif Akut Taşikardi & Hipertansif Fırtına Titrasyonu)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Midazolam Protokolü (Ekstansör Distoni & Ajitasyon Atağı Kontrolü)',
      href: '#tedavi=midazolam',
      badge: 'İlaç',
    },
    {
      label: 'Rokuronyum Protokolü (Süksinilkolinsiz Güvenli NMB)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
    {
      label: 'Sugammadeks Protokolü (TOF ≥ 0,95 Hızlı Derlenme)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Baguley IJ, Perkes IE, Fernandez-Ortega JF, et al. Paroxysmal Sympathetic Hyperactivity after Acquired Brain Injury: Consensus on Conceptual Definition, Nomenclature, and Diagnostic Criteria. J Neurotrauma. 2014;31(17):1515–1520.',
      type: 'guideline',
      note: 'Uluslararası PSH-AM (CFS + DLT) tanı kriterleri, standart terminoloji ve olasılık eşikleri (< 8, 8–16, ≥ 17).',
    },
    {
      citation:
        'Meyfroidt G, Baguley IJ, Menon DK. Paroxysmal Sympathetic Hyperactivity: The Storm after Acute Brain Injury. Lancet Neurol. 2017;16(9):721–729.',
      type: 'guideline',
      note: 'EIR patofizyoloji modeli, abortif (Morfin, Deksmedetomidin, Propranolol) ve profilaktik (Propranolol, Klonidin, Gabapentin, Bromokriptin, Baklofen) farmakoloji ve hipermetabolizma yönetimi.',
    },
    {
      citation:
        'Thomas A, Greenwald BD. Paroxysmal Sympathetic Hyperactivity and Clinical Considerations for Patients with Acquired Brain Injuries: A Narrative Review. Am J Phys Med Rehabil. 2019;98(1):65–72 & Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'Perioperatif tetikleyici kontrolü, Malign Hipertermi/sepsis/Baklofen çekilmesi ayırıcı tanısı, Süksinilkolin yasağı ve heterotopik ossifikasyon pozisyonlaması.',
    },
  ],
};
