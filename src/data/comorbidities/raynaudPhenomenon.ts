import { ComorbidityDefinition } from '../../types/comorbidities';

export const raynaudPhenomenon: ComorbidityDefinition = {
  id: 'raynaud-phenomenon',
  name: 'Raynaud Fenomeni ve Hastalığı (Primer & Sekonder — Skleroderma / Bağ Dokusu)',
  englishName:
    'Raynaud Phenomenon & Disease (Primary & Secondary Systemic Sclerosis) — Strict Normothermia, Radial Arterial Line & Epinephrine Ban, Sympathetic Block Benefit & Hidden Scleroderma Airway/Aspiration/PAH/SRC Traps',
  shortCode: 'Raynaud Fenomeni',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['romatolojik_immunolojik'],
  isOrphan: false,
  aliases: [
    'Raynaud Fenomeni',
    'Raynaud Hastalığı',
    'Raynaud Sendromu',
    'Raynaud Phenomenon',
    'Raynaud Disease',
    'Dijital Vazospazm',
    'Sekonder Raynaud',
    'Skleroderma Raynaud',
    'Sistemik Skleroz',
    'CREST Sendromu',
    'Trifazik Renk Değişikliği',
  ],
  tags: [
    { label: 'Kesin Normotermi (Oda ≥ 22–24 °C · 37 °C IV Sıvı · Pre-Warming)! Soğuk = Ağır Vazospazm!', tone: 'rose' },
    { label: 'Radyal Arter Kanülasyonu & Adrenalinli LA / Ergot / Non-Selektif β-Bloker KAÇIN!', tone: 'amber' },
    { label: 'Sekonder Raynaud = Skleroderma (%90+)! Gizli Zor Hava Yolu · Aspirasyon · ILD/PAH · Renal Kriz!', tone: 'indigo' },
    { label: 'Adrenalinsiz Rejyonal / Sempatik Blok = İdeal · Alın/Kulak SpO₂ · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel:
    'Stoelting’s 8e · Miller’s 10e · EULAR 2023/2025 Sistemik Skleroz & Raynaud · BSR Kılavuzu',
  summary:
    'Raynaud fenomeni, soğuk veya emosyonel/cerrahi sempatik stresle tetiklenen, parmak (el/ayak, nadiren burun/kulak) dijital arteriyol ve arteriyovenöz şantlarının epizodik vazospazmıdır (klasik trifazik renk değişimi: beyaz iskemi → mor/mavi siyanoz → kırmızı reaktif hiperemi). Perioperatif anestezi yönetiminde ilk ve en hayati adım, benign seyirli Primer Raynaud Hastalığı (~%80; genç kadın, simetrik, ülser yok) ile yüksek mortaliteli Sekonder Raynaud Fenomenini (~%10–20; Sistemik Skleroz/Skleroderma, SLE, MCTD, Buerger, kriyoglobulinemi, torasik çıkış sendromu; > 30–40 yaş başlangıç, asimetrik tutulum, dijital pitting skar/ülser) ayırt etmektir! Non-vasküler cerrahide beş temel kural dijital nekrozu ve organ krizlerini önler: (1) Ameliyathane sıcaklığı ≥ 22–24 °C tutulur, aktif pre-warming, 37 °C ısıtılmış IV/yıkama sıvıları ve sıcak ekstremite sargısı uygulanır; (2) Radyal arter kanülasyonundan (dijital gangren riski!), pnömatik turnikeden, sık NIBP şişirmeden, adrenalinli lokal anesteziklerden, ergot türevlerinden (metilergonovin ✕!) ve non-selektif β-blokerlerden kaçınılır; (3) Adrenalinsiz rejyonal/sempatik blok (brakiyal pleksus, epidural/spinal) periferik vazodilatasyonla vazospazmı önler; (4) Parmak SpO₂ dalgası kaybolabileceğinden alın/kulak sensörü yedeklenir; (5) Sekonder Raynaud (özellikle Skleroderma) saptandığında gizli zor hava yolu (mikrostomi/oral telenjiektazi kanaması), ağır özofagus dismotilitesi/aspirasyon (RSI!), ILD/PAH ve kortikosteroidle tetiklenen Skleroderma Renal Krizi mutlaka yönetilir.',
  redFlagBanner: {
    title: 'RAYNAUD FENOMENİ 5 MUTLAK ANESTEZİ TUZAĞI — SOĞUK VAZOSPAZMI, RADYAL ARTER GANGRENİ, ADRENALİN/ERGOT YASAĞI VE GİZLİ SKLERODERMA ORGAN TUTULUMU',
    message:
      '1) SOĞUK AMELİYATHANE VE SOĞUK IV SIVI = ŞİDDETLİ DİJİTAL VAZOSPAZM VE NEKROZ! ODA SICAKLIĞINI HASTA GELMEDEN ≥ 22–24 °C YAP, AKTİF PRE-WARMING + 37 °C IV/YIKAMA SIVISI + ILIK ANTİSEPTİK UYGULA! 2) RADYAL ARTER KANÜLASYONUNDAN (ÖZELLİKLE SEKONDER RAYNAUD / DİJİTAL ÜLSERDE) KAÇIN — PALMAR ARK VAZOSPAZMI PARMAK AMPUTASYONUNA GİDER (ZORUNLUYSA BARBEAU/DOPPLER SONRASI FEMORAL VEYA BRAKİYAL HAT!). 3) ADRENALİNLİ LOKAL ANESTEZİK, NON-SELEKTİF β-BLOKER VE OBSTETRİK ERGOT TÜREVİ (METİLERGONOVİN) MUTLAK ✕! 4) PARMAK SpO₂ SİNYALİ KAYBOLABİLİR — ALIN/KULAK SENSÖRÜ HAZIRLA, PNÖMATİK TURNİKE VE SIK NIBP ŞİŞİRMEDEN KAÇIN! 5) SEKONDER RAYNAUD = SKLERODERMA! MİKROSTOMİ ZOR HAVA YOLU + ŞİDDETLİ ASPİRASYON (RSI!) + ILD/PAH + YÜKSEK DOZ STEROİDLE TETİKLENEN SKLERODERMA RENAL KRİZİNİ ASLA ATLAMA!',
  },
  cockpitHighlights: [
    {
      label: 'Kesin Normotermi',
      value: 'Oda ≥ 22–24 °C · 37 °C Sıvı',
      detail: 'Giriş öncesi aktif pre-warming, ısıtılmış IV/yıkama sıvıları, ılık antiseptik, termal çorap/eldiven (direkt sıcak yanık ✕!).',
      tone: 'rose',
    },
    {
      label: 'Monitör & Arter Tuzağı',
      value: 'Radyal Arter ✕ · Alın SpO₂',
      detail: 'Radyal arter hattı dijital gangren yapabilir (gerekirse femoral/brakiyal!). Parmak SpO₂ dalgası kaybolur → alın/kulak probu!',
      tone: 'amber',
    },
    {
      label: 'İlaç & Teknik',
      value: 'Adrenalinsiz Rejyonal · Ergot ✕',
      detail: 'Sempatik blok vazodilatasyonla korur! Adrenalinli LA, metilergonovin ve non-selektif β-bloker yasak; CCB/PDE-5i/ACEi devam!',
      tone: 'teal',
    },
    {
      label: 'Sekonder / Skleroderma',
      value: 'Zor Hava Yolu · RSI · PAH · SRC',
      detail: 'Mikrostomi + özofagus dismotilitesi (aspirasyon!) + ILD/PAH + yüksek doz steroidin tetiklediği Skleroderma Renal Krizi!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Dijital Mikrovasküler Vazospazm Mekaniği: Soğuk maruziyeti veya sempatik deşarj (anksiyete, ağrı, entübasyon, hipovolemi), dijital arteriyol ve arteriyovenöz anastomozlarda düz kas α₂C-adrenerjik reseptörlerinin aşırı aktivasyonu ve endotelyal nitrik oksit (NO) / prostasiklin eksikliği ile uzun süreli damar kapanmasına yol açar. Klasik trifazik renk değişimi görülür: (1) Beyaz (arteriyolar vazospazm/iskemi), (2) Mavi/Mor (kapiller staz/deoksijenasyon), (3) Kırmızı (reaktif hiperemi).',
    'Primer Raynaud Hastalığı (~%80) vs Sekonder Raynaud Fenomeni (~%10–20): Primer formda yapısal damar hasarı yoktur, yalnızca fonksiyonel vazospazm vardır ve anestezi riski düşüktür. Sekonder formda (en sık Sistemik Skleroz / Skleroderma > %90–95!) intimal fibrozis, kronik endotel hasarı, mikrotrombüs ve sabit lümen daralması vardır — bu nedenle soğuk, vazopresör veya radyal arter kanülasyonu kolaylıkla geri dönüşsüz dijital ülsere/gangrene ilerler!',
    'Sekonder Raynaud’da Sistemik Skleroz (Skleroderma) Organ Tutmaması Yanılgısı: Sadece “ellerim soğukta morarıyor” şikayetiyle gelen bir hastada tırnak kıvrımı kapilleroskopi bozukluğu veya dijital skar varsa, altta yatan Sistemik Sklerozun 4 ölümcül sistemik komplikasyonu (mikrostomi/zor hava yolu, şiddetli özofagus atoni/aspirasyonu, ILD/PAH ve Skleroderma Renal Krizi) preoperatif dönemde mutlaka taranmalıdır!',
    'Monitörizasyon Artefaktı: Periferik dijital vazokonstriksiyon nedeniyle parmak ucu puls oksimetri (SpO₂) dalga formu sıklıkla kaybolur veya yalancı desatürasyon gösterir; ayrıca cilt sklerozu/vazospazm sık NIBP şişirmelerinde hem ağrı/ekimoz hem de yalancı tansiyon sapmaları oluşturur.',
  ],
  severityClassification: {
    title: 'Raynaud Fenotipleri ve Perioperatif Risk Stratifikasyonu',
    rows: [
      {
        stage: 'Primer (İdiyopatik) Raynaud Hastalığı',
        criteria:
          '< 30 yaş başlangıç, simetrik bilateral el/ayak tutulumu, dijital skar/ülser YOK, ANA ve tırnak kıvrımı kapilleroskopisi normal.',
        anestheticImplication:
          'Elektif cerrahiye güvenle alınır. Temel önlemler: oda ≥ 22–24 °C, 37 °C sıvılar, anksiyoliz, adrenalinsiz LA, non-selektif β-bloker/ergot yasağı ve alın/kulak yedek SpO₂.',
      },
      {
        stage: 'Sekonder Raynaud — Dijital Ülsersiz Stabil Bağ Dokusu Hastalığı (SLE, Sjögren, Erken SSc)',
        criteria:
          '> 30–40 yaş başlangıç, asimetrik ataklar, anormal kapilleroskopi veya pozitif ANA/anti-sentromer/anti-Scl-70; aktif dijital nekroz yok.',
        anestheticImplication:
          'Altta yatan organ tutulumunu tara (hava yolu, GERD/aspirasyon, TTE/PAH, SFT/ILD, böbrek). Radyal arter hattı ve turnikeden kaçın; CCB/PDE-5i/ACEi ameliyat sabahı devam!',
      },
      {
        stage: 'Ağır Sekonder Raynaud / Sistemik Skleroz (Dijital Pitting Skar, Aktif Ülser veya IV İloprost İhtiyacı)',
        criteria:
          'Kronik dijital iskemi, aktif parmak ülseri/otoamputasyon, yaygın cilt sklerozu (mikrostomi), ILD/PAH veya geçirilmiş Skleroderma Renal Krizi.',
        anestheticImplication:
          'YÜKSEK RİSK! Aktif enfekte dijital ülser/kontrolsüz PAH/SRC varsa elektif cerrahiyi ertele. Kesin normotermi, radyal arter/turnike MUTLAK ✕, RSI + uyanık fiberoptik/VL hazırlığı, adrenalinsiz rejyonal/sempatik blok ve HDU/YBÜ izlemi!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Kesin Normotermi Zinciri: Ameliyathane ≥ 22–24 °C + Pre-Warming + 37 °C Sıvı + Ilık Antiseptik!',
      content:
        'Soğuk koridor, soğuk sedye, 18 °C ameliyathane veya soğuk klorheksidin/IV serum tek başına saatlerce süren ağır dijital vazospazmı tetikler! Hasta salona alınmadan oda ≥ 22–24 °C’ye ısıtılır, indüksiyon öncesi 15–30 dk aktif sıcak hava battaniyesi (pre-warming) uygulanır, tüm IV sıvılar/kan ürünleri/yıkama solüsyonları 37 °C ısıtıcıdan geçirilir ve el/ayaklar pamuk veya termal sargıyla korunur (direkt yüksek ısı/termofor yanık riski nedeniyle yasaktır!).',
    },
    {
      number: 2,
      title: 'Radyal Arter Kanülasyonu & Pnömatik Turnike Tuzağı — Dijital Gangreni Önle!',
      content:
        'Özellikle sekonder Raynaud veya sklerodermada palmar ark kollateralleri hastalıklı olduğundan radyal arter kateteri dijital iskemi ve parmak kaybına neden olabilir! İnvaziv arter hattı gerçekten zorunlu değilse non-invaziv izlem tercih edilir; zorunluysa mutlaka Doppler/Barbeau testi yapılmalı ve mümkünse FEMORAL, BRAKİYAL veya AKSİLLER arter seçilmelidir. Pnömatik ekstremite turnikesinden ve 1–2 dakikalık sık NIBP şişirmelerinden kaçın!',
    },
    {
      number: 3,
      title: 'Adrenalinsiz Rejyonal / Sempatik Blok Mükemmel Koruma Sağlar — Vazokonstriktörlerden Kaçın!',
      content:
        'Brakiyal pleksus bloğu, epidural veya spinal anestezi oluşturduğu sempatoliz ile dijital vazodilatasyon sağlayarak Raynaud atağını güçlü biçimde engeller — ancak lokal anestezik çözeltisine ASLA adrenalin eklenmez! Sistemik olarak da non-selektif β-bloker (Propranolol), ergot türevleri (obstetride metilergonovin ✕ → oksitosin/karbetosin!), aşırı α-agonist vazopresörler ve ağrı/anksiyete kaynaklı katekolamin fırtınasından kaçınılır.',
    },
    {
      number: 4,
      title: 'Yedek SpO₂ Sensörü Hazırla (Alın / Kulak Memesi / Burun) ve Damar Yolunu Nazik Kur',
      content:
        'Parmak ucu SpO₂ dalgası hafif vazospazmda bile kaybolur veya yalancı hipoksemi alarmı verir → alın (forehead) veya kulak memesi sensörü indüksiyon öncesi hazır bulundurulur. Sekonder sklerodermada kalın/fibrotik ve kırılgan cilt nedeniyle USG kılavuzluğunda periferik damar yolu seçilir, ekstremite bası/kontraktür noktaları jel pedle desteklenir.',
    },
    {
      number: 5,
      title: 'Sekonder Raynaud’da Gizli Sistemik Sklerozun 4 Ölümcül Tuzağını Mutlaka Yönet!',
      content:
        'Tırnak yatağı skarı/dijital ülser veya bilinen sklerodermada: (1) Zor hava yolu (ağız açıklığı < 3 cm mikrostomi + nazal/oral telenjiektaziden kanama → nazal entübasyondan kaçın, VL/uyanık fiberoptik hazırla!), (2) Ciddi özofagus atoni/GERD → açlık olsa bile yüksek aspirasyon riski (IV PPI + modifiye RSI!), (3) ILD (düşük tidal volüm 6 mL/kg) ve PAH (hipoksi/hiperkapni/asidozdan kaçın, RV koruması!), (4) Yüksek doz kortikosteroid Skleroderma Renal Krizini tetikleyebilir → gereksiz steroid bolusundan kaçın, kronik ACE inhibitörünü KESME!',
    },
    {
      number: 6,
      title: 'Kronik Vazodilatör İlaçlar (CCB, PDE-5i, ERA, Prostanoit, ACEi) Ameliyat Sabahı Devam Eder',
      content:
        'Nifedipin/Amlodipin, Sildenafil/Tadalafil, Bosentan veya IV İloprost’un aniden kesilmesi şiddetli rebound dijital vazospazma (ve eşlik eden PAH varsa ölümcül pulmoner hipertansif krize!) yol açar. İlaçlar ameliyat sabahı bir yudum suyla alınır; indüksiyonda aditif vazodilatasyona bağlı hipotansiyonu önlemek için normovolemi ve yavaş titre indüksiyon uygulanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Vücut Çekirdek & Periferik Sıcaklığı',
      direction: 'stable',
      target: 'Çekirdek ≥ 36,5 °C · Ameliyathane ≥ 22–24 °C · IV/Yıkama Sıvıları 37 °C',
      rationale: 'Soğuk maruziyeti α₂C-reseptör aracılı dijital vazospazmın bir numaralı tetikleyicisidir.',
    },
    {
      parameter: 'Perfüzyon Basıncı (MAP) & Volüm Durumu',
      direction: 'stable',
      target: 'MAP ≥ 65–75 mmHg (Bazalin ± %15’i) · Kesin Normovolemi',
      rationale: 'Hipovolemi ve refleks sempatik vazokonstriksiyon dijital kan akımını hızla kapatır; normovolemi yüksek doz vazopresör ihtiyacını önler.',
    },
    {
      parameter: 'Sempatik Tonus & Ağrı / Anksiyete Kontrolü',
      direction: 'down',
      target: 'Düşük sempatik tonus · Etkili anksiyoliz + derin analjezi / rejyonal sempatoliz',
      rationale: 'Endojen katekolamin deşarjı (korku, ağrı, titreme, hafif anestezi) doğrudan dijital arteriyolleri kasar.',
    },
    {
      parameter: 'Oksijenasyon & Ventilasyon (Sekonder ILD / PAH Varsa)',
      direction: 'stable',
      target: 'SpO₂ ≥ %94 (Alın/Kulak probu!) · Normokapni (PaCO₂ 35–40) · Düşük TV (6 mL/kg)',
      rationale: 'Hipoksi ve hiperkapni sekonder sklerodermada hem dijital vazospazmı hem pulmoner vasküler direnci (PAH) şiddetlendirir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Adrenalin (Epinefrin) Katkılı Lokal Anestezikler (Özellikle Dijital / El / Ayak / Periferik Bloklarda)',
        detail: 'Güçlü α-adrenerjik vazokonstriksiyon dijital arteriyollerde uzun süreli tam kapanma ve parmak nekrozuna yol açar!',
        alternative: 'Saf (adrenalinsiz) Lidokain, Bupivakain veya Ropivakain',
      },
      {
        agent: 'Ergot Türevleri (Metilergonovin / Ergotamin — Obstetrik Uterotonikler Dahil!)',
        detail: 'Şiddetli, refrakter dijital ve koroner arteriyolar vazospazm yaparak parmak gangreni ve miyokart iskemisi tetikler!',
        alternative: 'Obstetride Oksitosin, Karbetosin veya Mizoprostol',
      },
      {
        agent: 'Non-Selektif Beta-Blokerler (Propranolol, Nadolol)',
        detail: 'β₂-aracılı vazodilatasyonu bloke edip karşılanmamış α-vazokonstriksiyon ile Raynaud ataklarını ağırlaştırır.',
        alternative: 'Zorunlu hız kontrolünde kısa etkili kardiyoselektif β₁-bloker (Esmolol) veya Kalsiyum Kanal Blokeri',
      },
      {
        agent: 'Gereksiz Yüksek Doz Saf α₁-Agonist Vazopresör Bolusları (Fenilefrin / Yüksek Doz Noradrenalin)',
        detail: 'Dijital mikrosirkülasyonu kapatarak özellikle sekonder Raynaud/sklerodermada parmak nekrozu tetikleyebilir.',
        alternative: 'Öncelikle normovolemi + hafif vazodilatasyonun düzeltilmesi; zorunlu hipotansiyonda düşük doz titre Efedrin veya ısıtılmış ekstremiteyle minimal titre Noradrenalin',
      },
      {
        agent: 'Sekonder Sistemik Sklerozda (Skleroderma) Gereksiz Yüksek Doz Kortikosteroid (> 15–20 mg/gün Prednizolon Eşdeğeri)',
        detail: 'Özellikle diffüz erken sklerodermada ölümcül Skleroderma Renal Krizini (malign HT + akut oligürik böbrek yetmezliği) tetikleyebilir!',
        alternative: 'PONV için Deksametazon yerine Ondansetron / Droperidol / TIVA tercih et (kronik steroid alıyorsa yalnızca fizyolojik devam)!',
      },
    ],
    caution: [
      {
        agent: 'Periferik Sinir Blokları & Nöroaksiyel Anestezi (İleri Sistemik Sklerozda)',
        detail: 'Sklerodermada lokal anestezik klirensi yavaşlayıp blok süresi öngörülemez biçimde uzayabilir; cilt/ligaman fibrozisi spinal/epidural ponksiyonu zorlaştırır ve kontraktürler pozisyon vermeyi kısıtlar.',
        alternative: 'USG kılavuzluğunda adrenalinsiz düşük-orta konsantrasyonlu lokal anestezik (Ropivakain/Bupivakain) ve dikkatli nörolojik takip',
      },
      {
        agent: 'Klonidin / Deksmedetomidin (Yüksek Doz Hızlı Bolus)',
        detail: 'Hızlı IV bolus geçici periferik α₂B-vazokonstriksiyon yapabilir; ancak yavaş infüzyon santral sempatoliz ve post-op titremeyi önlemede faydalıdır!',
        alternative: 'Yükleme bolusu yapmadan düşük-orta doz yavaş infüzyon (0,2–0,5 mcg/kg/sa)',
      },
      {
        agent: 'Radyal Arter Kanülasyonu & Nazal Entübasyon (Sekonder Sklerodermada)',
        detail: 'Radyal arter hattı parmak iskemisi/gangreni, nazal tüp ise mukozal telenjiektazilerden durdurulamayan epistaksis yapabilir.',
        alternative: 'Arter hattı zorunluysa femoral/brakiyal arter; hava yolunda oral VL / fiberoptik entübasyon',
      },
    ],
    preferred: [
      {
        agent: 'Adrenalinsiz Rejyonal Anestezi & Sempatik Bloklar (Brakiyal Pleksus, Epidural, Spinal)',
        detail: 'Sempatik blokajla güçlü dijital vazodilatasyon, mükemmel analjezi ve stres yanıtı baskılanması sağlayarak Raynaud krizini önler!',
      },
      {
        agent: 'Sevofluran / Dengeli Genel Anestezi veya Propofol TIVA + Etkili Anksiyoliz (Midazolam)',
        detail: 'Hafif periferik vazodilatasyon yapar; anksiyoliz preoperatif katekolamin kaynaklı vazospazmı önler.',
      },
      {
        agent: 'Nitrogliserin (Topikal %2 Merhem veya IV) & Nikardipin / IV İloprost (Akut Vazospazm Kurtarma)',
        detail: 'İntraoperatif gelişen şiddetli dijital vazospazmda kan akımını hızla geri döndürür.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kalsiyum Kanal Blokerleri (Nifedipin, Amlodipin) & PDE-5 İnhibitörleri (Sildenafil, Tadalafil)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Sabah bir yudum suyla alınır',
        rationale: 'Kesilmesi şiddetli rebound dijital vazospazm (ve eşlik eden PAH’ta pulmoner hipertansif kriz!) tetikler.',
      },
      {
        drugClass: 'Endotelin Reseptör Antagonistleri (Bosentan) & IV Prostanoitler (İloprost / Epoprostenol)',
        action: 'continue',
        actionLabel: 'KESİNLİKLE DEVAM (REBOUND YASAK!)',
        timing: 'İnfüzyon veya oral doz kesintisiz sürdürülür',
        rationale: 'Ağır dijital ülser ve PAH’ta ani kesilme katastrofik vazospazm/RV yetmezliği yapar (İloprost trombosit agregasyonunu hafif azaltır → ASRA bireyselleştir!).',
      },
      {
        drugClass: 'ACE İnhibitörleri (Özellikle Skleroderma Renal Kriz Öyküsü Olan Sekonder Raynaud’da!)',
        action: 'continue',
        actionLabel: 'SKLERODERMA RENAL KRİZİNDE KESME — DEVAM!',
        timing: 'Genel popülasyonun aksine SRC öykülü sklerodermada ACEi sürdürülür',
        rationale: 'Skleroderma Renal Krizinde ACEi hayati böbrek koruyucudur; kesilmesi malign hipertansif renal krizi nüksettirir!',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Enfekte Dijital Ülser / Gangren (Özellikle Protez veya Temiz Elektif Cerrahi Öncesi)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE — Önce Enfeksiyon & Dijital Perfüzyon Kontrolü',
      detail: 'Bakteriyemi/protez enfeksiyonu ve perioperatif dijital amputasyon riski yüksektir; romatoloji/damar cerrahisi ile antibiyoterapi + vazodilatör optimizasyonu yapılır.',
    },
    {
      condition: 'Yeni Tanı / Değerlendirilmemiş Sekonder Raynaud (Skleroderma Şüphesi: Dispne, Disfaji, Kontrolsüz HT / Kreatinin ↑)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce TTE (PAH), SFT (ILD), Hava Yolu & Böbrek Taraması',
      detail: 'Tanınmamış Skleroderma PAH’ı veya Skleroderma Renal Krizi indüksiyonda kardiyak arrest ve yüksek mortalite taşır.',
    },
    {
      condition: 'Stabil Primer Raynaud veya Organ Tutulumu Optimize Edilmiş Sekonder Raynaud',
      decision: 'proceed',
      decisionLabel: 'KESİN NORMOTERMİ & VAZOSPAZM ÖNLEMLERİYLE DEVAM',
      detail: 'Isıtılmış ameliyathane, pre-warming, 37 °C sıvılar, alın/kulak SpO₂, radyal arter/adrenalin yasağı ve adrenalinsiz rejyonal/genel anesteziyle güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Primer vs Sekonder Raynaud ayrımı yapılır: başlangıç yaşı (> 30–40?), asimetri, dijital pitting skar/ülser, el sırtı cilt kalınlaşması (sklerodaktili), telenjiektazi, kalsinozis ve otoimmün hastalık (Skleroderma, SLE, MCTD, Buerger) öyküsü sorgulanır.',
        'Sekonder Raynaud / Skleroderma hava yolu ve aspirasyon muayenesi: ağız açıklığı (mikrostomi < 3 cm!), Mallampati, tiromental mesafe, boyun ekstansiyonu, oral/nazal telenjiektaziler ve şiddetli reflü/disfaji öyküsü kaydedilir.',
        'Modifiye Allen / Barbeau testi ve ekstremite nabızları muayene edilir; soğuk muayene odasında uzun süre bekletilmez.',
      ],
      diagnosticsAndLabs: [
        'Primer Raynaud’da rutin ek tetkik gerekmez (cerrahiye uygun standart hazırlık).',
        'Sekonder Raynaud / Sklerodermada: tam kan, kreatinin/idrar (SRC taraması!), EKG, akciğer grafisi ve dispne/sistemik tutulum varsa TTE (PAP/RV fonksiyonu — PAH taraması!) ile SFT/DLCO (ILD taraması!).',
      ],
      optimizationAndConsults: [
        'Ameliyathane sıcaklığının önceden ≥ 22–24 °C’ye ayarlanması, ısıtıcı battaniye, sıvı ısıtıcı ve alın/kulak SpO₂ probu temini planlanır.',
        'Preoperatif anksiyoliz (Midazolam) ve sekonder sklerodermada aspirasyon profilaksisi (IV Pantoprazol + sodyum sitrat / metoklopramid) uygulanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun cerrahide ADRENALİNSİZ rejyonal anestezi (brakiyal pleksus, epidural, spinal) vazodilatasyon etkisiyle en ideal yöntemdir (sklerodermada blok süresinin uzayabileceğini unutma!).',
        'Genel anestezi gerekiyorsa dengeli Sevofluran veya Propofol TIVA + etkili opioid analjezisi; sekonder sklerodermada şiddetli GERD/özofagus atonisi nedeniyle modifiye RSI ve yüksek baş (ramped) pozisyon seçilir.',
      ],
      monitoringAndAccess: [
        'Alın (forehead) veya kulak memesi SpO₂ probu hazır bulundurulur (parmak probu vazospazmda düşer!); özofageal sıcaklık probu (skleroderma özofagus darlığında nazofaringeal/mesane probu!) ile sürekli sıcaklık izlemi.',
        'Radyal arter kanülasyonundan mümkünse kaçınılır (zorunluysa Doppler sonrası femoral veya brakiyal arter!). NIBP ölçüm aralığı ≥ 5 dk tutulur; tüm ekstremiteler pamuk/termal sargı ve jel pedlerle korunur.',
      ],
      airwayManagement: [
        'Sekonder sklerodermada mikrostomi (< 3 cm), sert perioral doku ve boyun fibrozisi nedeniyle video laringoskop ve küçük çaplı ETT (6,0–6,5 mm) veya uyanık fiberoptik entübasyon hazır bulundurulur; nazal entübasyondan (telenjiektazi kanaması!) ve kör özofagus sondasından kaçınılır.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi 15–30 dk aktif pre-warming! Yavaş titre Propofol/Etomidat + Fentanil/Remifentanil + Rokuronyum; anestezi yeterince derin tutularak entübasyon ve cerrahi uyarıya bağlı katekolamin fırtınası önlenir.',
        'Ağrıya ve titremeye karşı multimodal analjezi + gerekirse düşük doz Deksmedetomidin infüzyonu (yavaş, bolussuz!).',
      ],
      ventilationFluidPosition: [
        'Tüm IV sıvılar, kan ürünleri ve cerrahi yıkama sıvıları 37 °C ısıtıcıdan verilir; solunum devresine HME/aktif nemlendirici ısıtıcı takılır. Antiseptik cilt solüsyonu ılık kullanılır!',
        'Sekonder skleroderma ILD’sinde akciğer koruyucu ventilasyon (TV 6 mL/kg IBW, PEEP 5–8 cmH₂O, Pplato < 30); PAH varsa hipoksi/hiperkapni/asidoz kesinlikle önlenir. Pnömatik turnikeden kaçınılır; kornea kuruluğu (Sjögren/skleroderma) için göz merhemi ve nazik bantlama yapılır.',
      ],
      emergenceAndExtubation: [
        'Postoperatif titreme (shivering) şiddetli katekolamin deşarjı ve Raynaud krizini tetikler → aktif ısıtma PACU’da devam eder; titreme gelişirse düşük doz IV Meperidin (Petidin 12,5–25 mg) veya Deksmedetomidin ile hızla kesilir!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU sıcak tutulur, aktif sıcak hava battaniyesi sürdürülür ve el/ayak parmak rengi, sıcaklığı ile kapiller dolum (< 2 sn) düzenli kontrol edilir.',
        'Sekonder sklerodermada PAH/ILD veya zor hava yolu varsa 24 saat HDU/YBÜ izlemi ve böbrek fonksiyon/tansiyon takibi (SRC erken bulgusu!) planlanır.',
      ],
      analgesiaStrategy: [
        'Etkili ağrı kontrolü (adrenalinsiz rejyonal kateter + Parasetamol + dikkatli opioid); ağrı sempatik vazospazmı doğrudan tetikler! Sekonder sklerodermada böbrek riski (SRC) nedeniyle NSAİİ’lerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Oral CCB, PDE-5i, ERA ve sklerodermada ACE inhibitörü en erken saatte yeniden başlanır; parmaklarda yeni solukluk, morarma veya ağrı gelişirse derhal sıcak sarma + topikal Nitrogliserin ve romatoloji/damar cerrahisi değerlendirmesi yapılır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'secondary-raynaud-scleroderma-5-traps',
      title: 'Sekonder Raynaud’da Gizli Sistemik Skleroz (Skleroderma) — 5 Kritik Anestezi Tuzağı',
      badge: 'Skleroderma',
      tone: 'indigo',
      items: [
        '1. Zor Hava Yolu & Telenjiektazi Kanaması: Mikrostomi (< 3 cm), perioral fibrozis ve boyun sertliği direkt laringoskopiyi imkansız kılabilir; oral/nazal telenjiektaziler nazal entübasyonda şiddetli kanar → oral video laringoskop / uyanık fiberoptik + küçük ETT!',
        '2. Şiddetli Aspirasyon Riski: Hastaların > %80’inde alt özofagus sfinkter yetersizliği ve dismotilite vardır → uzun açlığa rağmen mide dolu kabul edilir (IV PPI + modifiye RSI + yüksek baş pozisyonu!).',
        '3. İnterstisyel Akciğer Hastalığı (ILD) & Pulmoner Arteriyel Hipertansiyon (PAH): Sklerodermada en sık ölüm nedenidir! Pre-op TTE + SFT; intraoperatif hipoksi, hiperkapni, asidoz ve yüksek hava yolu basıncından kaçın!',
        '4. Skleroderma Renal Krizi (SRC): Ani malign hipertansiyon + oligürik ABY + mikroanjiyopatik hemoliz! Yüksek doz kortikosteroidler (> 15–20 mg/gün) tetikler → PONV için Deksametazon yerine Ondansetron kullan, kronik ACE inhibitörünü ASLA kesme!',
        '5. Uzamış Periferik Blok & Kırılgan Cilt: Lokal anestezik bloğu beklenenden çok uzun sürebilir; kontraktürler ve kuru gözler (Sjögren) için özenli pedleme + göz merhemi gerekir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / PACU Akut Şiddetli Dijital Vazospazm ve Tehdit Edici Parmak İskemisi Krizi',
    subtitle: 'Radyal Arter Hattı, Soğuk veya Vazopresör Sonrası Beyaz/Mor Parmak Kurtarma',
    triggers: [
      'Soğuk ameliyathane, ısıtılmamış IV sıvı veya postoperatif titreme (shivering)',
      'Radyal arter kanülasyonu, pnömatik turnike veya sık NIBP şişirmesi',
      'Adrenalinli lokal anestezik, ergot türevi (metilergonovin), yüksek doz vazopresör veya yetersiz analjezi',
    ],
    recognition: [
      'Bir veya daha fazla el/ayak parmağında ani keskin sınırlı solukluk (beyazlaşma) veya morarma/siyanoz',
      'Parmak SpO₂ dalga formunun aniden kaybolması, soğuk parmak ve uzamış kapiller dolum (> 3 sn)',
      'Radyal arter hattı bulunan elde başparmak/işaret parmağında beyazlaşma ve soğuma (acil kateter çekme endikasyonu!)',
    ],
    immediateSteps: [
      '1. TETİKLEYİCİYİ SANİYELER İÇİNDE KALDIR: Etkilenen elde radyal arter kateteri varsa DERHAL ÇEK (basınçlı sargı yapmadan nazik hemostaz!), turnike veya sıkı bandajı aç, vazopresör infüzyonunu mümkünse azalt/kes ve anestezi/analjezi derinliğini artır!',
      '2. AGRESİF AKTİF ISITMA & TİTREME KONTROLÜ: Ameliyathane sıcaklığını ≥ 24–25 °C’ye yükselt, aktif sıcak hava battaniyesini tam güçte çalıştır, 37 °C ılık IV sıvı ver, etkilenen ekstremiteyi ılık pamuk/örtüyle sar (direkt kaynar kompres ✕ — termal yanık!) ve PACU’da titreme varsa IV Meperidin 12,5–25 mg ver!',
      '3. FARMAKOLOJİK VAZODİLATASYON & SEMPATİK KURTARMA: Topikal Nitrogliserin %2 merhem (etkilenen parmak tabanına) veya sistemik hemodinami izin veriyorsa düşük doz IV Nitrogliserin / Nikardipin infüzyonu başlat. 15–30 dakikada düzelmeyen tehdit edici dijital iskemide ADRENALİNSİZ brakiyal pleksus veya stellat ganglion bloğu uygula ve Damar Cerrahisi / Romatoloji ile IV İloprost (prostasiklin) + heparin protokolünü başlat!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Zor Hava Yolu Kriz Protokolünü Aç (Sekonder Skleroderma)',
  },
  quickChecklist: [
    'Primer vs Sekonder Raynaud (Skleroderma / bağ dokusu) ayrımı yapıldı; sekonderde zor hava yolu (mikrostomi), GERD/RSI, ILD/PAH ve böbrek fonksiyonu değerlendirildi',
    'Ameliyathane ≥ 22–24 °C’ye ısıtıldı; 15–30 dk pre-warming, 37 °C IV/yıkama sıvı ısıtıcısı, ılık antiseptik ve sıcak ekstremite sargısı hazırlandı',
    'Radyal arter kanülasyonundan, pnömatik turnikeden, adrenalinli LA’dan, non-selektif β-blokerden ve ergot (metilergonovin) ilaçlardan kaçınıldı',
    'Alın veya kulak memesi SpO₂ probu yedeklendi; uygun cerrahide adrenalinsiz rejyonal/sempatik blok planlandı',
    'Kronik CCB, PDE-5i, ERA/İloprost ve sklerodermada ACEi ameliyat sabahı verildi; PACU titremesine karşı aktif ısıtma ve kurtarma Nitrogliserin hazırlandı',
  ],
  contextualLinks: [
    {
      label: 'Buerger Hastalığı — TAO (Distal Vazospazm, Sekonder Raynaud & Nikotin Yasağı)',
      href: '#arac=comorbidities&sub=buerger-disease',
      badge: 'Vasküler',
    },
    {
      label: 'Periferik Arter Hastalığı — PAD (Ekstremite Perfüzyonu & Turnike Yasağı)',
      href: '#arac=comorbidities&sub=peripheral-artery-disease',
      badge: 'Vasküler',
    },
    {
      label: 'Pulmoner Arteriyel Hipertansiyon — PAH (Sekonder Skleroderma RV Koruması)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'İnterstisyel Akciğer Hastalığı — ILD (Sekonder Skleroderma Akciğer Koruması)',
      href: '#arac=comorbidities&sub=interstitial-lung-disease',
      badge: 'Solunum',
    },
    {
      label: 'Subklavyen Çalma Sendromu (Üst Ekstremite Arteriyel Asimetri)',
      href: '#arac=comorbidities&sub=subclavian-steal-syndrome',
      badge: 'Vasküler',
    },
    {
      label: 'Aspirasyon Pnömonisi Acil Protokolü (Sekonder Skleroderma GERD/RSI)',
      href: '#arac=emergencies&sub=aspiration',
      badge: 'Acil Kriz',
    },
    {
      label: 'Nitrogliserin Protokolü (Akut Dijital Vazospazm Vazodilatasyonu)',
      href: '#tedavi=glyceryl-trinitrate',
      badge: 'İlaç',
    },
    {
      label: 'Nikardipin Protokolü (Kalsiyum Kanal Blokeri ile Vazospazm & HT Kontrolü)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Midazolam Protokolü (Preoperatif Anksiyoliz & Sempatik Baskılama)',
      href: '#tedavi=midazolam',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Raynaud Phenomenon & Systemic Sclerosis (Scleroderma).',
      type: 'textbook',
      note: 'Kesin normotermi, radyal arter kanülasyonu ve adrenalin/ergot yasağı, sempatik blok avantajı ve sekonder sklerodermada hava yolu, aspirasyon, ILD/PAH ve renal kriz yönetimi.',
    },
    {
      citation:
        'Del Galdo F, Lescoat A, Conaghan PG, et al. EULAR recommendations for the treatment of systemic sclerosis: 2023 update. Ann Rheum Dis. 2025;84(1):29-40.',
      type: 'guideline',
      note: 'Raynaud fenomeni ve dijital ülserde CCB, PDE-5 inhibitörleri, IV İloprost, Bosentan ve Skleroderma Renal Krizinde ACE inhibitörü sürekliliği.',
    },
    {
      citation:
        'Roberts JG, Sabar R, Gianoli JA, Kaye AD. Progressive systemic sclerosis: clinical manifestations and anesthetic considerations. J Clin Anesth. 2002;14(6):474-477 & Carr ZJ, et al. Anesth Analg. 2018.',
      type: 'guideline',
      note: 'Sekonder Raynaud ve sistemik sklerozda perioperatif mikrostomi, uzamış lokal anestezik bloğu, alın/kulak SpO₂ ve kortikosteroid kaynaklı SRC önlemleri.',
    },
  ],
};
