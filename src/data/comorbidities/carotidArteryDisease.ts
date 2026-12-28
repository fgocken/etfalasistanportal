import { ComorbidityDefinition } from '../../types/comorbidities';

export const carotidArteryDisease: ComorbidityDefinition = {
  id: 'carotid-artery-disease',
  name: 'Karotis Arter Hastalığı (Asemptomatik / Semptomatik Stenoz, CEA / CAS Sonrası & Geçirilmiş İnme — Non-Karotis Cerrahi)',
  englishName:
    'Carotid Artery Disease (Asymptomatic & Symptomatic Stenosis, Post-CEA / CAS & Prior Stroke — Non-Carotid Surgery) — Stroke Deferral Window (≥ 6–9 mo), Cerebral Autoregulation, Beach-Chair Trap, Normocapnia (Steal), Contralateral IJV & Post-CEA Chemoreceptor Loss',
  shortCode: 'Karotis Arter Hastalığı',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['norolojik_noromuskuler'],
  isOrphan: false,
  aliases: [
    'Karotis Arter Hastalığı',
    'Karotis Stenozu',
    'Karotis Darlığı',
    'Carotid Artery Disease',
    'Carotid Arterial Disease',
    'Carotid Stenosis',
    'CEA Sonrası',
    'CAS Sonrası',
    'Karotis Stenti',
    'Geçirilmiş İnme',
    'Serebrovasküler Hastalık',
    'SVH',
    'TİA',
    'Beach Chair Pozisyonu',
    'Serebral Otoregülasyon',
    'İntraserebral Steal',
    'Karotis Cisimciği Denervasyonu',
  ],
  tags: [
    { label: 'Geçirilmiş İnme < 3 Ay MUTLAK ERTELE (İdeal ≥ 6–9 Ay!) · Semptomatik ≥ %50 → Önce CEA/CAS!', tone: 'rose' },
    { label: 'Otoregülasyon Sağa Kayık: MAP ≥ Bazal (%80–100) · Beach-Chair’da Kulak Hizası Sıfırlama!', tone: 'amber' },
    { label: 'Normokapni (Steal & Vazokonstriksiyon ✕) · İJV Kateteri Kontralateral USG · Sağlam Koldan TOF!', tone: 'indigo' },
    { label: 'Bilateral CEA = Hipoksik Solunum Dürtüsü Kaybı! · Paretikte Süksinilkolin ✕ · AHA/ASA & ESC', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'AHA/ASA 2021 Perioperatif İnme · ESVS 2023 Karotis · AHA/ACC 2024 & ESC 2022 NCS · Stoelting’s 8e',
  summary:
    'Bu monograf, asemptomatik veya semptomatik karotis arter stenozu bulunan, daha önce karotis endarterektomi (CEA) / karotis stenti (CAS) geçirmiş ya da geçirilmiş TİA/iskemik inme öyküsü olan bir hastanın BAŞKA BİR NON-KAROTİS CERRAHİYE (ortopedi, genel cerrahi, üroloji, KBB vb.) gelmesi durumunda komorbidite odaklı perioperatif yönetimini kapsar. Anestezistin bilmesi gereken altı temel kural vardır: (1) Preoperatif zamanlama — akut iskemik inme sonrası ilk 3 ayda elektif cerrahi çok yüksek tekrarlayıcı inme riski (OR > 14) nedeniyle MUTLAK ertelenir (ideal bekleme ≥ 6–9 ay, zaman-duyarlı ≥ 3 ay); son 6 ayda semptomatik ≥ %50–99 stenoz önce revaskülarize edilirken, asemptomatik stenozda non-karotis cerrahi öncesi rutin profilaktik CEA/CAS ÖNERİLMEZ (medikal tedavi + perfüzyon korumasıyla devam!); (2) Sağa kaymış serebral otoregülasyon — stenoz distalindeki damarlar maksimal dilate olduğundan beyin kan akımı basınca bağımlıdır; MAP bazal düzeyde (en az ≥ %80–100, genellikle ≥ 75–85 mmHg) tutulur ve özellikle oturur/plaj sandalyesi (beach-chair) pozisyonunda arter transdüseri mutlaka kulak (Willis poligonu) hizasında sıfırlanır; (3) Normokapni (PaCO₂ 35–42 mmHg) — hipokapni vazokonstriksiyonla, ağır hiperkapni ise sağlıklı damarları genişletip "intraserebral çalma (steal)" ile stenotik alanı iskemik bırakır; (4) Teknik güvenlik — İJV santral kateteri stenozlu taraftan değil kontralateralden USG ile takılır, aşırı boyun ekstansiyon/rotasyonundan kaçınılır; (5) Geçirilmiş inme/CEA özel tuzakları — paretik hastada (özellikle ilk 3 gün–6 ay) Süksinilkolin ölümcül hiperkalemi yapabilir ve TOF mutlaka SAĞLAM taraftan ölçülür; bilateral CEA geçirmiş hastada karotis cisimciği denervasyonu nedeniyle hipoksik solunum dürtüsü kalıcı olarak kayıptır!; (6) Post-op ani inmede ("Code Stroke") cerrahi hastada sistemik tromboliz genellikle kontrendike olduğundan hedef hızlı BT/BT-Anjiyo ve ACİL MEKANİK TROMBEKTOMİDİR.',
  redFlagBanner: {
    title: 'KAROTİS ARTER HASTALIĞI 5 MUTLAK KURALI — İNME SONRASI ERTELEME, BEACH-CHAIR HİPOTANSİYONU, STENOZLU İJV PONKSİYONU, SÜKSİNİLKOLİN VE BİLATERAL CEA APNESİ',
    message:
      '1) İSKEMİK İNME SONRASI < 3 AYDA ELEKTİF CERRAHİ MUTLAK ERTELENİR (İDEAL ≥ 6–9 AY; ZAMAN-DUYARLI ≥ 3 AY)! SON 6 AYDA SEMPTOMATİK ≥ %50–99 KAROTİS STENOZUNDA ÖNCE CEA/CAS; ASEMPTOMATİK STENOZDA İSE RUTİN PROFİLAKTİK CEA ÖNERİLMEZ! 2) AĞIR KAROTİS STENOZUNDA HİPOTANSİYON (MAP < 70–75 mmHg) VE ÖZELLİKLE OTURUR / PLAJ SANDALYESİ (BEACH-CHAIR) POZİSYONUNDA KALP HİZASINDAN ÖLÇÜLEN YALANCI NORMAL TANSİYON KATASTROFİK WATERSHED İNME YAPAR — TRANSDÜSERİ DIŞ KULAK YOLU HİZASINDA SIFIRLA! 3) CİDDİ STENOZLU TARAFTAN KÖR İNTERNAL JUGULER VEN (İJV) PONKSİYONU YAPMA — YANLIŞLIKLA KAROTİS PONKSİYONU / PLAK EMBOLİSİ ANİ İNME YAPAR (KONTRALATERAL + GERÇEK ZAMANLI USG!). 4) GEÇİRİLMİŞ İNME / HEMİPAREZİLİ HASTADA (ÖZELLİKLE 3 GÜN–6 AY) SÜKSİNİLKOLİN ÖLÜMCÜL HİPERKALEMİ YAPAR VE TOF MUTLAKA SAĞLAM TARAFTAN ÖLÇÜLÜR! 5) BİLATERAL CEA GEÇİRMİŞ HASTADA KAROTİS CİSİMCİĞİ DENERVASYONU NEDENİYLE HİPOKSİK SOLUNUM DÜRTÜSÜ KAYIPTIR — OPİOİD/SEDATİF ALTINDA SESSİZ AĞIR HİPOKSEMİ VE APNE GELİŞİR!',
  },
  cockpitHighlights: [
    {
      label: 'Erteleme & Revaskülarizasyon',
      value: 'İnme < 3 Ay ✕ (İdeal 6–9 Ay)',
      detail: 'Semptomatik ≥ %50: önce CEA/CAS · Asemptomatik: profilaktik CEA gerekmez · CAS stenti: ≥ 1–3 ay DAPT!',
      tone: 'rose',
    },
    {
      label: 'Serebral Perfüzyon & Pozisyon',
      value: 'MAP ≥ Bazal · Kulak Hizası Sıfırla',
      detail: 'Otoregülasyon sağa kayık! Beach-chair’da koldan 65 = beyinde 45 mmHg! Aşırı boyun rotasyon/ekstansiyon ✕.',
      tone: 'amber',
    },
    {
      label: 'CO₂ · Glisemi · İJV Kuralı',
      value: 'PaCO₂ 35–42 · Glikoz 110–180',
      detail: 'Hipokapni = vazokonstriksiyon; hiperkapni = steal! İJV kateteri kontralateral + USG; normotermi (36–37 °C).',
      tone: 'indigo',
    },
    {
      label: 'CEA & İnme Gizli Tuzakları',
      value: 'Bilat. CEA Hipoksi ✕ · Sağlam TOF',
      detail: 'Bilateral CEA = hipoksik dürtü kaybı + labil tansiyon! Hemiplejide Süksinilkolin ✕ · Post-op inme = Trombektomi!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Serebral Otoregülasyonun Sağa Kayması & Watershed (Sınır Bölgesi) İnfarkt: Sağlıklı beyinde serebral kan akımı (CBF) MAP 60–150 mmHg arasında sabit tutulur. Kritik karotis stenozu (≥ %70) ve kronik hipertansiyonu olan hastalarda ise darlık distalindeki beyin arteriyolleri oksijenasyonu sürdürebilmek için istirahatte bile zaten maksimal vazodilatedir ve otoregülasyon eşiği sağa (ör. MAP 80–90 mmHg’ye) kaymıştır! Bu nedenle ameliyat sırasında gelişen kısa süreli bir MAP < 65–70 mmHg atağı doğrudan düşük akımlı sınır bölgesi (watershed) inmesine yol açar.',
    'CO₂ Reaktivitesi & “İntraserebral Çalma (Steal)” Fenomeni: Normal beyin damarları PaCO₂’ye güçlü yanıt verirken, kritik stenoz distalindeki maksimal dilate damarlar daha fazla genişleyemez. Hiperventilasyon (hipokapni < 32 mmHg) kollateral damarları büzerek iskemiyi derinleştirir; tersine ağır hiperkapni (> 48–50 mmHg) sağlıklı hemisferdeki damarları genişletip perfüzyon basıncını düşürerek kanı stenotik bölgeden sağlıklı tarafa çalar (steal)! Bu yüzden altın hedef kesin NORMOKAPNİDİR (PaCO₂ 35–42 mmHg).',
    'Beach-Chair (Plaj Sandalyesi / Oturur) Pozisyonunun Hidrostatik Tuzağı: Omuz veya KBB cerrahisinde hasta 60–80° oturtulduğunda kalp ile Willis poligonu arasında 20–30 cm yükseklik farkı oluşur — bu da koldan ölçülen basınca göre beyinde 15–22 mmHg daha düşük perfüzyon demektir (her 1,36 cm = 1 mmHg!). Kritik karotis stenozu veya eksik Willis poligonu olan hastada kol hizasında "normal" görünen SKB 95 / MAP 65 mmHg, beyinde 45 mmHg’ye inerek kalıcı körlük veya masif inme yaratır!',
    'CEA Sonrası Kalıcı Fizyolojik Değişiklikler (Non-Karotis Cerrahide Sürprizler!): (1) Karotis cisimciği (periferik kemoreseptör) hasarı — özellikle bilateral CEA geçirmiş hastalarda hipoksemiye verilen ventilasyon yanıtı kalıcı olarak silinir (CO₂ yanıtı santral kemoreseptörle sürse de opioid/sedatif eklendiğinde sessiz derin hipoksemi gelişir!); (2) Karotis sinüs baroreseptör hasarı — intraoperatif ve postoperatif aşırı labil hipertansiyon/hipotansiyon dalgalanmaları; (3) Kranial sinir sekel hasarları (hipoglossus XII, vagus/rekürren laringeal X → sessiz aspirasyon ve vokal kord paralizisi!).',
    'İnme Sonrası 6–9 Aylık Kırılgan Pencere (Jørgensen JAMA 2014): Akut iskemik inmeden sonra serebral otoregülasyonun yeniden kurulması, plak stabilizasyonu ve protrombotik durumun yatışması aylar sürer. < 3 ayda opere edilen hastalarda perioperatif MACE/tekrarlayıcı inme riski bazale göre > 14 kat artmıştır; risk 6–9 aydan sonra plato yaparak stabilize olur.',
  ],
  severityClassification: {
    title: 'Karotis Hastalığı & Serebrovasküler Duruma Göre Non-Karotis Cerrahi Triyajı (ESVS 2023 / AHA-ASA)',
    rows: [
      {
        stage: 'Asemptomatik Karotis Stenozu (%50–99 — Son 6 Ayda TİA/İnme Yok)',
        criteria:
          'Fizik muayenede tesadüfi karotis üfürümü veya Doppler/BT’de asemptomatik darlık (bilateral veya kontralateral oklüzyon varsa risk daha yüksek).',
        anestheticImplication:
          'Non-karotis cerrahi öncesi RUTİN PROFİLAKTİK CEA/CAS ÖNERİLMEZ! Statin + Aspirin devam, MAP ≥ bazalin %80–100’ü (bilateral ağır darlıkta bazal/üstünde!), normokapni, boyun nötr, beach-chair’dan kaçınma veya kulak hizası arter hattı.',
      },
      {
        stage: 'Semptomatik Karotis Stenozu (%50–99 — Son 6 Ayda İpsilateral TİA / Amorozis Fugaks / İnme)',
        criteria:
          'Aktif, kararsız aterosklerotik plak; perioperatif embolik + hemodinamik inme riski çok yüksek (%5–10+).',
        anestheticImplication:
          'ELEKTİF NON-KAROTİS CERRAHİYİ ERTELE → Önce Nöroloji / Damar Cerrahisi ile CEA veya CAS (tercihen olaydan sonraki ilk 14 günde)! Acil cerrahi zorunluysa arter hattı, NIRS, MAP ≥ bazal, Statin/Aspirin devam ve YBÜ!',
      },
      {
        stage: 'Geçirilmiş İskemik İnme (Karotis Kaynaklı veya Non-Karotis · Zaman Penceresi)',
        criteria:
          '< 3 ay: ultra-yüksek risk (OR > 14) · 3–6 ay: yüksek risk · ≥ 6–9 ay: stabilize bazal risk; rezidüel hemiparezi/disfaji olabilir.',
        anestheticImplication:
          '< 3 ayda elektif cerrahi MUTLAK ERTELE (ideal ≥ 6–9 ay; zaman-duyarlı kanser ≥ 3 ay!). Hemiparezide Süksinilkolin ✕ (hiperkalemi!), TOF sağlam koldan, aspirasyon önlemi (disfaji!) ve bazal nörolojik defisit pre-op belgelenir.',
      },
      {
        stage: 'Önceki CEA veya Karotis Stenti (CAS) Sonrası Hasta',
        criteria:
          'CAS: ilk 4 hafta (ideal 1–3 ay) zorunlu DAPT · Bilateral CEA: kemoreseptör/baroreseptör denervasyonu + olası kranial sinir (X/XII) sekeli.',
        anestheticImplication:
          'CAS sonrası ilk 1–3 ayda elektif cerrahiyi ertele (stent trombozu!). Bilateral CEA’da post-op sürekli SpO₂ + opioid kısıtlaması (hipoksik dürtü yok!), labil KB’ye hazırlık ve ses kısıklığı/aspirasyon sorgulaması!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'İnme Sonrası < 3 Ay Mutlak Ertele (İdeal ≥ 6–9 Ay) · Semptomatik ≥ %50 Stenozda Önce CEA/CAS, Asemptomatikte Hayır!',
      content:
        'Geçirilmiş iskemik inme sonrası elektif non-karotis cerrahi en az 6–9 ay (zaman-duyarlı majör cerrahide en az 3 ay) ertelenir. Son 6 ayda semptomatik %50–99 karotis stenozunda önce CEA/CAS yapılır; buna karşın asemptomatik stenozda (hatta ≥ %70 olsa bile!) non-karotis cerrahi öncesi rutin profilaktik karotis cerrahisi fayda sağlamaz ve ek risk getirir — en iyi medikal tedavi (Statin + Aspirin) ve sıkı intraoperatif serebral perfüzyon korumasıyla ameliyata alınır.',
    },
    {
      number: 2,
      title: 'Serebral Perfüzyon Kuralı: MAP ≥ Bazal (%80–100) · Beach-Chair’da Transdüseri Kulak Hizasında Sıfırla!',
      content:
        'Kritik karotis stenozunda otoregülasyon sağa kaymıştır ve düşük basınç doğrudan watershed inmesi yapar. İntraoperatif MAP hastanın uyanık bazaline yakın (en az ≥ %80–90, genellikle ≥ 75–85 mmHg; bilateral ağır stenozda bazalin %100–110’u!) tutulur. Oturur / plaj sandalyesi (beach-chair) pozisyonu gerekirse (mümkünse lateral dekübit seç!) arter transdüseri mutlaka dış kulak yolu (Willis poligonu) hizasında sıfırlanır!',
    },
    {
      number: 3,
      title: 'Kesin Normokapni (PaCO₂ 35–42 mmHg), Normoglisemi (110–180 mg/dL) ve Nötr Boyun Pozisyonu',
      content:
        'Hiperventilasyon (hipokapni) kollateral beyin damarlarını daraltır; ağır hiperkapni ise "intraserebral çalma (steal)" ile stenotik alandan kanı uzaklaştırır — kesin normokapni koru! Hiperglisemi (> 180 mg/dL) ve ateş (> 37,5 °C) iskemik nöron hasarını katlar. Entübasyon ve cerrahi pozisyonda aşırı boyun ekstansiyonu veya şiddetli rotasyon (daralmış karotis/vertebral arter kinking’i!) kesinlikle önlenir.',
    },
    {
      number: 4,
      title: 'Kritik Stenozlu Taraftan Kör İJV Santral Kateteri YASAK — Kontralateral + Gerçek Zamanlı USG!',
      content:
        'Ciddi karotis stenozu veya yakın dönem karotis stenti (CAS) olan taraftan santral venöz kateter (İJV) takarken yanlışlıkla karotis ponksiyonu yapmak, hematom basısı veya kırılgan plaktan emboli kopmasıyla katastrofik inmeye yol açar. Santral yol zorunluysa kontralateral taraftan, mutlaka gerçek zamanlı USG kılavuzluğunda (veya PICC/femoral) takılır.',
    },
    {
      number: 5,
      title: 'Bilateral CEA = Hipoksik Solunum Dürtüsü Kaybı · Hemipleji = Süksinilkolin Hiperkalemisi & Sağlam Koldan TOF!',
      content:
        'Bilateral CEA geçirmiş hastalarda karotis cisimcikleri denerve olduğundan hipoksemiye yanıt olarak solunum artmaz → yüksek opioid/sedatiflerden kaçın, ekstübasyon sonrası sürekli SpO₂ ve kapnografi izle, labil tansiyon dalgalanmalarına hazır ol! Geçirilmiş inme/hemiparezili hastada (özellikle ilk 3 gün–6 ayda) Süksinilkolin ekstrasellüler ACh reseptörleri üzerinden ölümcül hiperkalemi yapar (Rokuronyum kullan!) ve TOF monitörü mutlaka SAĞLAM ekstremiteye yerleştirilir.',
    },
    {
      number: 6,
      title: 'Antiplatelet & Statin Devamı + Post-Op “Code Stroke”da Hedef Acil Mekanik Trombektomidir!',
      content:
        'Kronik Statin ve (yüksek kanamalı intrakraniyal/omurga cerrahisi dışında) Aspirin kesilmez; CAS stenti sonrası ilk 1–3 ayda DAPT ASLA plansız kesilmez! Postoperatif uyanmada yeni fokal nörolojik defisit saptanırsa cerrahi hastada IV tromboliz (tPA) genellikle kontrendike olduğundan vakit kaybetmeden hipoglisemi/rezidüel anestezi dışlanıp acil Beyin BT + BT Anjiyografi ile girişimsel nöroradyoloji (ACİL MEKANİK TROMBEKTOMİ!) aktive edilir.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ortalama Arter Basıncı (MAP — Willis Poligonu Hizasında!)',
      direction: 'up',
      target: 'Uyanık bazalin %90–110’u (genellikle MAP ≥ 75–85 mmHg; bilateral ağır stenozda ≥ 85 mmHg)',
      rationale: 'Sağa kaymış otoregülasyon nedeniyle MAP < 65–70 mmHg sınır bölgesi (watershed) serebral infarktı tetikler; beach-chair’da kulak hizasından ölçülür!',
    },
    {
      parameter: 'Arteryel CO₂ (PaCO₂)',
      direction: 'stable',
      target: 'Kesin Normokapni: PaCO₂ 35–42 mmHg',
      rationale: 'Hipokapni serebral vazokonstriksiyonla, ağır hiperkapni ise intraserebral steal fenomeniyle stenotik bölge perfüzyonunu bozar.',
    },
    {
      parameter: 'Kan Şekeri & Çekirdek Sıcaklık',
      direction: 'stable',
      target: 'Glikoz 110–180 mg/dL (hipo ve hiperglisemi ✕) · Sıcaklık 36,0–37,0 °C (hipertermi ✕)',
      rationale: 'Hiperglisemi laktik asidozla, ateş ise artmış CMRO₂ ile iskemik beyin hasarını katlar.',
    },
    {
      parameter: 'Oksijenasyon & Hemoglobin',
      direction: 'up',
      target: 'SpO₂ ≥ %95 · Hb ≥ 8–9 g/dL (ağır semptomatik/bilateral stenozda ≥ 9 g/dL düşün)',
      rationale: 'Hem serebral DO₂ korunması hem de eşlik eden yüksek KAH (%40–60) yükünün korunması için.',
    },
    {
      parameter: 'Kalp Hızı & Ritim (Eşlik Eden KAH / AF)',
      direction: 'stable',
      target: '60–80/dk · Sinüs ritmi (yeni AF emboli + debi düşüşü kaynağıdır!)',
      rationale: 'Karotis stenozu hastalarının yarısında gizli KAH eşlik eder; taşikardi MINS riskini artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Kontrollü Hipotansiyon Teknikleri (Ortopedi / KBB / Omurgada Kanamayı Azaltmak İçin MAP < 65 mmHg!)',
        detail: 'Kritik karotis stenozunda veya yakın dönem inmede kontrollü hipotansiyon doğrudan watershed serebral infarkt ve kalıcı nörolojik sekelle sonuçlanır.',
        alternative: 'Normotansiyon / bazal MAP korunması + cerrahi hemostaz / Traneksamik asit',
      },
      {
        agent: 'Süksinilkolin — Geçirilmiş İnme / Hemiparezi / Üst Motor Nöron Hasarında (Özellikle 3 Gün–6 Ay!)',
        detail: 'Denerve kas membranındaki ekstrasellüler ACh reseptörlerinin aşırı artışı nedeniyle ani masif K⁺ salınımı ve refrakter hiperkalemik kardiyak arrest yapar.',
        alternative: 'Rokuronyum (hızlı seri indüksiyonda 1,2 mg/kg + Sugammadeks hazır!)',
      },
      {
        agent: 'Hiperventilasyon (ETCO₂ < 30–32) veya Ağır Permisif Hiperkapni (PaCO₂ > 50)',
        detail: 'Hipokapni serebral vazokonstriksiyonla, hiperkapni ise intraserebral steal fenomeniyle stenotik alan perfüzyonunu çökertir.',
        alternative: 'AKG ile kalibre edilmiş kesin normokapni (PaCO₂ 35–42 mmHg)',
      },
      {
        agent: 'Yüksek Doz Uzun Etkili Opioid / Benzodiazepin (Özellikle Bilateral CEA veya İleri İnme Sekelinde!)',
        detail: 'Bilateral CEA’da hipoksik solunum dürtüsü olmadığından sessiz derin hipoksemi/apne yapar; ayrıca uyanmada nörolojik muayeneyi maskeleyip post-op inme tanısını (trombektomi penceresini!) geciktirir.',
        alternative: 'Kısa etkili titre ajanlar (Remifentanil, Fentanil, Sevofluran/Desfluran/Propofol) + multimodal opioid-sparing rejyonal analjezi',
      },
    ],
    caution: [
      {
        agent: 'Tek-Doz Yüksek Spinal Anestezi (Bilateral Ağır Stenozda veya Oturur Pozisyonda)',
        detail: 'Ani sempatolizle gelişen MAP düşüşü (< 65 mmHg) serebral hipoperfüzyon yapabilir; ayrıca CAS DAPT / AF antikoagülanlarında ASRA yasağı kontrol edilmelidir.',
        alternative: 'Periferik sinir bloğu veya profilaktik Fenilefrin/Noradrenalin infüzyonu eşliğinde düşük-doz titre rejyonal / arter-hatlı dengeli GA',
      },
      {
        agent: 'ACEi / ARB (Ameliyat Sabahı)',
        detail: 'Ağır bilateral karotis stenozu veya oturur pozisyon cerrahisinde indüksiyonda dirençli hipotansiyon ve serebral hipoperfüzyon riskini artırabilir.',
        alternative: 'Yüksek hipotansiyon riskli cerrahide ameliyat sabahı tut (STOP-or-NOT / AHA-ACC bireyselleştirmesi); β-bloker ve Statin’i KESİNLİKLE devam et!',
      },
      {
        agent: 'Nitrogliserin / Sodyum Nitroprussid (Yüksek Doz)',
        detail: 'Serebral vazodilatasyonla hem ani sistemik MAP düşüşü hem de intraserebral çalma (steal) riski yaratabilir.',
        alternative: 'Hipertansiyon tedavisinde serebral akımı koruyan yavaş titre Nikardipin veya Esmolol/Labetalol',
      },
    ],
    preferred: [
      {
        agent: 'Fenilefrin veya Noradrenalin (Serebral MAP Koruması — 1. Seçenek Vazopresörler)',
        detail: 'İndüksiyon ve pozisyon değişikliklerinde (özellikle beach-chair!) MAP’ı bazal düzeyde tutarak watershed inmesini önler; serebral damarlarda doğrudan vazokonstriksiyon yapmaz (kan-beyin bariyerini geçmez!).',
      },
      {
        agent: 'Kısa Etkili Anestezikler (Sevofluran / Propofol + Remifentanil + Rokuronyum/Sugammadeks)',
        detail: 'Ameliyat bittiği dakikada berrak, hızlı uyanma ve anında güvenilir nörolojik muayene (erken post-op inme saptaması!) sağlar.',
      },
      {
        agent: 'Rejyonal / Periferik Sinir Blokları + Minimal Sedasyon (Uyanık Nörolojik Monitörizasyon!)',
        detail: 'Uygun ekstremite/yüzeyel cerrahilerde hastanın bilinci ve konuşması ameliyat boyunca en duyarlı serebral perfüzyon monitörüdür.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Statinler & Aspirin (Sekonder İnme Koruması)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Statin kesin devam; Aspirin yalnızca yüksek kanama riskli kapalı alan (intrakraniyal/spinal kanal) cerrahisinde nöroloji + cerrahla tartışılır',
        rationale: 'Statin plak stabilizasyonu yapar; Aspirin’in kesilmesi 7–10 gün içinde rebound trombotik inme riskini belirgin artırır.',
      },
      {
        drugClass: 'P2Y₁₂ İnhibitörleri (Klopidogrel — CAS Karotis Stenti veya Yakın TİA/İnme İçin)',
        action: 'individualize',
        actionLabel: 'CAS İLK 1–3 AY KESME! · SONRASI ASRA/CERRAHİ RİSKE GÖRE',
        timing: 'CAS sonrası ilk 4–12 haftada elektif cerrahi ertelenir; kronik monoterapi Klopidogrel yüksek kanamalı cerrahide 5 gün önce kesilip Aspirin’e geçilebilir (nörolojiyle!)',
        rationale: 'Yeni karotis stentinde erken DAPT kesilmesi akut stent trombozu ve masif inme yapar.',
      },
      {
        drugClass: 'Antikoagülanlar (Eşlik Eden AF İçin DOAK / Warfarin)',
        action: 'individualize',
        actionLabel: 'CHA₂DS₂-VASc & ASRA’YA GÖRE PLANLA (BRIDGE)',
        timing: 'DOAK 24–72 sa (eGFR ve kanama riskine göre), Warfarin 5 gün önce kesilir; son < 3 ay inme varsa yüksek tromboz riski nedeniyle bridging değerlendirilir',
        rationale: 'Perioperatif kardiyoembolik inme ile cerrahi kanama dengesi kurulur.',
      },
      {
        drugClass: 'Kronik Beta-Blokerler',
        action: 'continue',
        actionLabel: 'DEVAM (YENİ BAŞLAMA ✕ — POISE-1 İNME RİSKİ!)',
        timing: 'Kronik kullananlarda devam; cerrahi günü yeni β-bloker KESİNLİKLE başlanmaz',
        rationale: 'POISE-1 çalışması cerrahi günü yeni başlanan yüksek doz β-blokerin hipotansiyon yoluyla perioperatif İNMEYİ 2 kat artırdığını kanıtlamıştır!',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut / Yakın Dönem İskemik İnme (< 3 Ay) — Herhangi Bir Elektif Non-Karotis Cerrahi',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE (İdeal ≥ 6–9 Ay · Zaman-Duyarlı ≥ 3 Ay!)',
      detail: 'İlk 3 ayda tekrarlayıcı perioperatif inme ve MACE riski > 14 kat artmıştır; serebral otoregülasyon toparlanmadan elektif cerrahi yapılmaz.',
    },
    {
      condition: 'Semptomatik Karotis Stenozu (%50–99 + Son 6 Ayda İpsilateral TİA / Amorozis Fugaks / İnme)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Nöroloji / Damar Cerrahisi ile CEA veya CAS!',
      detail: 'Kararsız semptomatik plakta önce karotis revaskülarizasyonu yapılmalıdır.',
    },
    {
      condition: 'Yakın Dönem Karotis Stenti — CAS (< 1–3 Ay, Zorunlu DAPT Penceresi)',
      decision: 'defer',
      decisionLabel: 'ERTELE — En Az 4 Hafta (İdeal 1–3 Ay) DAPT Tamamlanana Dek',
      detail: 'Erken dönemde DAPT’in kesilmesi akut karotis stent trombozuna yol açar.',
    },
    {
      condition: 'Asemptomatik Karotis Stenozu (%50–99) veya Stabil Eski İnme (> 6–9 Ay) / Stabil Eski CEA-CAS',
      decision: 'proceed',
      decisionLabel: 'DEVAM — Rutin Profilaktik CEA Gerekmez · Serebral Perfüzyon Korumasıyla!',
      detail: 'Statin + Aspirin devamı, MAP ≥ bazal, normokapni, nötr boyun, kontralateral USG İJV ve hızlı uyanma planıyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Son 6 ayda herhangi bir nörolojik olay (geçici tek göz görme kaybı [amorozis fugaks], geçici konuşma bozukluğu, yüz/kol güçsüzlüğü, TİA veya inme) olup olmadığı ve tarihleri kesinleştirilir.',
        'Bazal nörolojik muayene (bilinç, konuşma, pupiller, 4 ekstremite kas gücü, yüz simetrisi, yutma/disfaji!) ameliyat öncesi mutlaka yazılı belgelenir (post-op yeni defisit vs eski sekel ayrımı için!).',
        'Önceki CEA/CAS tarihi (bilateral CEA → hipoksik solunum dürtüsü kaybı + ses kısıklığı/XII. sinir sekeli!), iki kol uyanık dinlenme tansiyonu ve eşlik eden KAH/KOAH/DM sorgulanır.',
      ],
      diagnosticsAndLabs: [
        'Güncel Karotis Doppler USG veya BT/MR Anjiyografi (bilinen stenozda): Darlık yüzdesi (%50–69 vs ≥ %70 vs oklüzyon), bilateral tutulum ve plak ülserasyonu. (Not: Asemptomatik tesadüfi üfürümde non-karotis cerrahi öncesi rutin Doppler taraması çoğu kılavuzda gerekli görülmez!)',
        '12-Derivasyon EKG (gizli KAH %40–60 ve AF taraması!), bazal Hb/Htc, açlık/güncel kan şekeri, elektrolitler (K⁺), böbrek fonksiyonları ve koagülasyon/antiplatelet durumu.',
      ],
      optimizationAndConsults: [
        'Semptomatik stenoz, < 6–9 ay inme veya yeni CAS stenti varsa Nöroloji + Damar Cerrahisi konsültasyonu.',
        'Cerrahi ekiple pozisyon görüşmesi: Kritik stenozda mümkünse oturur/plaj sandalyesi (beach-chair) yerine lateral dekübit veya modifiye yarı-oturur pozisyon ve boyun aşırı rotasyonundan kaçınma kararlaştırılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hem rejyonel/periferik blok hem dengeli genel anestezi uygundur (önemli olan ajan isminden çok MAP ≥ bazal, normokapni ve hızlı nörolojik değerlendirmedir!).',
        'Uygun ekstremite/yüzeyel cerrahilerde uyanık periferik sinir bloğu gerçek zamanlı bilinç takibi sağladığı için mükemmel bir seçenektir.',
      ],
      monitoringAndAccess: [
        'Ağır (≥ %70) / bilateral stenozda, oturur (beach-chair) pozisyonda veya majör kanamalı cerrahide İNDÜKSİYON ÖNCESİ İNVAZİV ARTER HATTI (beach-chair’da dış kulak yolu hizasında sıfırlanmış!) + 5-derivasyon EKG (DII+V5) zorunludur.',
        'Bilateral ağır stenoz veya beach-chair pozisyonunda Serebral Oksimetri (NIRS — bazalden > %20 düşüş veya mutlak < %50 = acil müdahale!) çok değerlidir.',
        'Santral venöz kateter gerekirse stenozlu taraftan değil KONTRALATERAL taraftan ve mutlaka GERÇEK ZAMANLI USG kılavuzluğunda takılır! TOF monitörü hemiparezili hastada mutlaka SAĞLAM ekstremiteye yerleştirilir!',
      ],
      airwayManagement: [
        'Entübasyonda boyun aşırı ekstansiyonundan ve şiddetli rotasyondan kaçın (video laringoskop ile nötr pozisyonda entübasyon!); laringoskopi hipotansiyon/aşırı hipertansiyon piklerini önle.',
        'Geçirilmiş inme/CEA’ya bağlı disfaji veya vokal kord paralizisi varsa aspirasyon önlemleri (hızlı seri indüksiyon — Süksinilkolin ✕, Rokuronyum 1,2 mg/kg!) uygulanır.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi hazır Fenilefrin veya Noradrenalin infüzyonu; yavaş titre Propofol veya Etomidat + Fentanil/Remifentanil + Rokuronyum.',
        'İdamede kısa etkili ajanlar (Sevofluran / Propofol TIVA + Remifentanil); MAP sürekli bazalin %90–110’unda, glikoz 110–180 mg/dL ve çekirdek ısı 36–37 °C tutulur.',
      ],
      ventilationFluidPosition: [
        'Kesin Normokapni (PaCO₂ 35–42 mmHg — AKG ile ETCO₂ kalibre et!) ve SpO₂ ≥ %95.',
        'Baş ve boyun cerrahi boyunca nötr eksende desteklenir (karotis/vertebral bükülme ve venöz obstrüksiyon ✕); beach-chair’da baş-kalp hidrostatik farkı sürekli telafi edilir.',
      ],
      emergenceAndExtubation: [
        'Hızlı, berrak uyanma + Sugammadeks ile tam NMB derlenmesi (sağlam tarafta TOFR ≥ 0,95); ameliyat masasında ekstübasyonun hemen ardından temel nörolojik muayene (göz açma, komut uyumu, konuşma, 4 ekstremite hareketi!) yapılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Bilateral CEA geçirmiş hastalarda hipoksik solunum dürtüsü kaybı ve baroreseptör labilitesi nedeniyle en az 24 saat yakın SpO₂ + kapnografi + tansiyon izlemi!',
        'Yüksek riskli / ağır bilateral stenozda ilk 24–48 saat düzenli nörolojik muayene + ESC Sınıf I uyarınca post-op 24. & 48. saat hs-cTn (gizli KAH / MINS sürveyansı!).',
        'Yeni gelişen konfüzyon, gecikmiş uyanma veya fokal defisiti asla "anestezi/deliryum artığı" deyip geçiştirme → 60 saniyede glikoz/AKG/NMB kontrolü yapıp acil "Code Stroke" başlat!',
      ],
      analgesiaStrategy: [
        'Multimodal opioid-sparing analjezi (Parasetamol + periferik sinir blokları); ağır sedasyon yapan opioid/benzodiazepinlerden (hem bilateral CEA apnesi hem nörolojik muayene maskelenmesi nedeniyle!) kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Aspirin, Statin ve (varsa) antikoagülan/P2Y₁₂ cerrahi hemostaz sağlanır sağlanmaz en erken dönemde yeniden başlatılır (perioperatif inmelerin > %50’si post-op 2.–7. günlerde, antikoagülan kesikliği/dehidrasyon/yeni AF zemininde gelişir!).',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'beach-chair-and-nirs-protocol',
      title: 'Oturur / Plaj Sandalyesi (Beach-Chair) Pozisyonunda Serebral Koruma & NIRS Kurtarma Algoritması',
      badge: 'Pozisyon & NIRS',
      tone: 'amber',
      items: [
        'Hidrostatik Matematik: Baş kalpten 25 cm yukarıda ise beyindeki gerçek arter basıncı koldan ölçülenden ~18–20 mmHg DAHA DÜŞÜKTÜR! Transdüser daima dış kulak yolu (tragus) hizasında sıfırlanır (NIBP koldan ölçülüyorsa hedef kolda en az 20 mmHg daha yüksek tutulur!).',
        'NIRS (Serebral Oksimetri) Alarmı (Bazalden > %20 Düşüş veya Mutlak rSO₂ < %50): 1) Baş-boyun pozisyonunu kontrol et (rotasyon/kinking düzelt!), 2) MAP’ı Fenilefrin/Noradrenalin ile 10–20 mmHg yükselt, 3) PaCO₂’yi 40–42 mmHg’ye çıkar (hipokapniyi düzelt!), 4) FiO₂ artır, 5) Hb/kalp debisini kontrol et; düzelmezse hastayı düz yatır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Postoperatif Akut İnme (“Perioperatif Code Stroke”) — Uyanmada Yeni Fokal Defisit veya Gecikmiş Derlenme',
    subtitle: 'İlk 10 Dakikada Taklitçileri Dışlama & Acil Mekanik Trombektomi Aktivasyonu',
    triggers: [
      'İntraoperatif hipotansiyon (MAP < 65–70, beach-chair!), boyun bükülmesi, antiplatelet/antikoagülan kesilmesi, yeni AF veya plak embolisi',
    ],
    recognition: [
      'Ekstübasyon sonrası asimetrik uyanma, yeni hemiparezi/fasiyal paralizi, afazi, bakış deviasyonu, anizokori veya açıklanamayan uzamış koma',
    ],
    immediateSteps: [
      '1. İLK 60 SANİYE — HIZLI TAKLİTÇİLERİ DIŞLA & PERFÜZYONU KURTAR: Hava yolu/O₂ (SpO₂ ≥ %95), parmak ucu kan şekeri (hipoglisemi!), AKG (ağır hiperkapni/hiponatremi!), TOF/Sugammadeks (NMB artığı) ve gerekirse titre Nalokson/Flumazenil kontrolü yap; bu sırada MAP’ı bazal veya %10 üstünde (≥ 80–90 mmHg) tut (tansiyonu SAKIN düşürme!).',
      '2. “CODE STROKE” & ACİL NÖROLOJİ AKTİVASYONU: Defisit sebat ediyorsa dakikalar içinde ACİL KONTRASTSIZ BEYİN BT (kanama dışlaması!) + BT ANJİYOGRAFİ (büyük damar oklüzyonu — LVO — saptaması!) çektir!',
      '3. CERRAHİ HASTADA ALTIN KURTARMA = MEKANİK TROMBEKTOMİ: Yakın majör cerrahi (son 14 gün) sistemik IV tromboliz (Alteplaz/Tenekteplaz) için genellikle KONTRENDİKEDİR → BT Anjiyoda büyük damar tıkanıklığı (İCA / M1 / Baziler) varsa Girişimsel Nöroradyoloji ile ACİL ENDOVASKÜLER MEKANİK TROMBEKTOMİ (seçilmiş vakada 24 saate dek pencere!) hayat ve beyin kurtarır!',
      '4. NÖRO-YBÜ DESTEĞİ: Normokapni, glikoz 140–180 mg/dL, normotermi (< 37,5 °C), izin verilen hipertansiyon (permissive hypertension — cerrahla kanama riski tartılarak!) ve erken sekonder korunma.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'İntraoperatif Hipotansiyon & Perfüzyon Kurtarma Protokolünü Aç',
  },
  quickChecklist: [
    'Son inme/TİA tarihi (< 3 ay mutlak ertele; ideal ≥ 6–9 ay!), semptomatik stenoz (önce CEA/CAS) ve CAS DAPT süresi (≥ 1–3 ay) doğrulandı',
    'Pre-op bazal nörolojik muayene (4 ekstremite güç, konuşma, yutma, kranial sinir/CEA sekeli) dosyaya kaydedildi',
    'Statin ve Aspirin (uygun cerrahide) ameliyat sabahı verildi; cerrahi günü yeni β-bloker başlanmadı (POISE-1!)',
    'MAP ≥ bazalin %90–110’u (beach-chair’da dış kulak yolu hizasında sıfırlama!), kesin normokapni (PaCO₂ 35–42), glikoz 110–180 ve nötr boyun planlandı',
    'İJV santral kateteri stenozlu taraftan dışlandı (kontralateral + USG); hemiparezide Süksinilkolin dışlandı ve TOF sağlam kola planlandı',
    'Bilateral CEA’da hipoksik dürtü kaybı için post-op sürekli SpO₂/kapnografi ve hızlı uyanma sonrası erken nörolojik muayene (“Code Stroke” hazırlığı!) planlandı',
  ],
  contextualLinks: [
    {
      label: 'İnme / Stroke (İskemik & Hemorajik İKH, Sekel, Baklofen & Re-Emergence)',
      href: '#arac=comorbidities&sub=stroke',
      badge: 'Nöroloji',
    },
    {
      label: 'Hipertansiyon (Serebral Otoregülasyon, POISE-1 & INPRESS)',
      href: '#arac=comorbidities&sub=hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Koroner Arter Hastalığı — KAH (Gizli KAH %50, DAPT & MINS)',
      href: '#arac=comorbidities&sub=coronary-artery-disease',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Aort Anevrizması (Sistemik Ateroskleroz & TEVAR Perfüzyonu)',
      href: '#arac=comorbidities&sub=aortic-aneurysm',
      badge: 'Aort',
    },
    {
      label: 'Aort Diseksiyonu (Karotis/Brakiyosefalik Malperfüzyon)',
      href: '#arac=comorbidities&sub=aortic-dissection',
      badge: 'Aort',
    },
    {
      label: 'Periferik Arter Hastalığı — PAD (Polivasküler Ateroskleroz & Turnike Yasağı)',
      href: '#arac=comorbidities&sub=peripheral-artery-disease',
      badge: 'Vasküler',
    },
    {
      label: 'Subklavyen & Koroner-Subklavyen Çalma Sendromu (SSS / CSSS)',
      href: '#arac=comorbidities&sub=subclavian-steal-syndrome',
      badge: 'Vasküler',
    },
    {
      label: 'Atriyal Fibrilasyon (Kardiyoembolik İnme & Antikoagülasyon)',
      href: '#arac=comorbidities&sub=atrial-fibrillation',
      badge: 'Aritmi',
    },
    {
      label: 'Antitrombotik & Rejyonal Matris (ASRA · CAS DAPT / DOAK)',
      href: '#arac=preop&sub=antithrombotic-matrix',
      badge: 'Pre-Op',
    },
    {
      label: 'Norepinefrin Protokolü (Serebral MAP Koruması)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Nikardipin Protokolü (Serebral Akımı Koruyan Antihipertansif)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Aspirin Protokolü (Sekonder İnme Koruması & Rebound Riski)',
      href: '#tedavi=aspirin',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Benesch C, Glance LG, Derdeyn CP, et al. Perioperative Neurological Evaluation and Management to Lower the Risk of Acute Stroke in Patients Undergoing Noncardiac, Nonneurological Surgery: A Scientific Statement From the American Heart Association/American Stroke Association. Circulation. 2021;143(19):e923-e946.',
      type: 'guideline',
      note: 'İnme sonrası ideal ≥ 6–9 ay bekleme, asemptomatik stenozda profilaktik CEA yapılmaması, beach-chair kulak hizası MAP koruması, β-bloker/POISE-1 uyarısı ve post-op mekanik trombektomi algoritması.',
    },
    {
      citation:
        'Naylor R, Rantner B, Ancetti S, et al. European Society for Vascular Surgery (ESVS) 2023 Clinical Practice Guidelines on the Management of Atherosclerotic Carotid and Vertebral Artery Disease. Eur J Vasc Endovasc Surg. 2023;65(1):7-111.',
      type: 'guideline',
      note: 'Semptomatik (%50–99) vs asemptomatik karotis stenozu yönetimi, CAS sonrası zorunlu DAPT süresi ve en iyi medikal tedavi.',
    },
    {
      citation:
        'Jørgensen ME, Torp-Pedersen C, Gislason GH, et al. Time elapsed after ischemic stroke and risk of adverse cardiovascular events and mortality following elective noncardiac surgery. JAMA. 2014;312(3):269-277.',
      type: 'trial',
      note: 'n=481.183: İskemik inme sonrası < 3 ayda elektif cerrahide MACE/inme riskinin > 14 kat arttığını ve riskin 9 ayda stabilize olduğunu gösteren dönüm noktası kohort.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Cerebrovascular Disease & Carotid Artery Disease.',
      type: 'textbook',
      note: 'Serebral otoregülasyon, intraserebral steal (CO₂), bilateral CEA sonrası karotis cisimciği hipoksik dürtü kaybı ve hemiplejide Süksinilkolin hiperkalemisi.',
    },
  ],
};
