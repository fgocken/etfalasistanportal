import { ComorbidityDefinition } from '../../types/comorbidities';

export const pleuralEffusion: ComorbidityDefinition = {
  id: 'pleural-effusion',
  name: 'Plevral Efüzyon (Transüda · Eksüda · Ampiyem · Malign · Hemotoraks · Şilotoraks)',
  englishName:
    'Pleural Effusion — Transudative (HF / Hepatic Hydrothorax), Parapneumonic / Empyema, Malignant (MPE / Trapped Lung), Hemothorax, Chylothorax & Catheter-Related Hydrothorax',
  shortCode: 'Plevral Efüzyon',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['kardiyovaskuler', 'hepatobilier_gis'],
  aliases: [
    'Plevral Efüzyon',
    'Plevral Effüzyon',
    'Pleural Effusion',
    'Plevrada Sıvı',
    'Light Kriterleri',
    'Transüda',
    'Eksüda',
    'Ampiyem',
    'Empyema',
    'Parapnömonik Efüzyon',
    'Malign Plevral Efüzyon',
    'MPE',
    'Tuzak Akciğer',
    'Trapped Lung',
    'Hemotoraks',
    'Hemothorax',
    'Şilotoraks',
    'Chylothorax',
    'Hepatik Hidrotoraks',
    'Hidrotoraks',
    'Torasentez',
    'Plörodez',
    'IPC',
    'Tünelli Plevral Kateter',
    'Balik Formülü',
    'Spine Sign',
    'REPE',
  ],
  tags: [
    { label: 'BTS 2023: USG Eşliğinde Drenaj · Tek Seansta ≤ 1,0–1,5 L (REPE Önleme!)', tone: 'rose' },
    { label: '6 Alt Tip: Transüda · Ampiyem · Malign · Hemotoraks · Şilotoraks · Kateter', tone: 'indigo' },
    { label: 'Hepatik Hidrotoraksta Göğüs Tüpü ✕ · Hemotoraksta > 1.500 mL Torakotomi!', tone: 'amber' },
    { label: 'BTS Plevral Hastalık 2023 · Light Kriterleri · POCUS · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · BTS Pleural Disease Guideline 2023 · ATS/STS/STR MPE Guideline · ATLS 10e (Hemotoraks) · Stoelting’s 8. Baskı',
  summary:
    'Plevral efüzyon, visseral ve pariyetal plevra yaprakları arasında patolojik sıvı birikmesiyle akciğer parankiminde kompresyon atelektazisi, FRC azalması, V/Q uyumsuzluğu ve büyük hacimlerde mediastinal yer değiştirmeye yol açan sık bir perioperatif komorbiditedir. Anestezi yönetiminin üç temel karar noktası vardır: (1) Etiyolojiyi ve Light kriterlerini (transüda vs eksüda) ayırt etmek — kalp yetersizliği ve hepatik hidrotoraks (göğüs tüpü YASAK!), parapnömonik/ampiyem (acil drenaj + antibiyotik), malign efüzyon (tuzak akciğer / kalıcı tünelli kateter), hemotoraks (geniş tüp + acil torakotomi eşikleri), şilotoraks (hipoalbüminemi + immünsüpresyon + hipovolemi) ve malpoze santral kateter hidrotoraksı; (2) Ameliyat öncesi drenaj kararını doğru vermek (küçük asemptomatik KY sıvısında drenaj gerekmezken, hipoksemik büyük efüzyon, ampiyem, hemotoraks veya karşı akciğer OLV vakasında preoperatif drenaj şarttır!); (3) BTS 2023 kurallarına uyarak USG eşliğinde tek seansta ≤ 1,0–1,5 L boşaltıp Reekspansiyon Akciğer Ödemini (REPE) önlemektir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — REPE SINIRI, HEPATİK HİDROTORAKS VE HEMOTORAKS EŞİĞİ',
    message:
      '1) REEKSPANSİYON AKCİĞER ÖDEMİNİ (REPE) ÖNLEMEK İÇİN TEK SEANSTA > 1,0–1,5 L PLEVRAL SIVI BOŞALTMA! İŞLEM SIRASINDA ÖKSÜRÜK, GÖĞÜS SIKIŞMASI / AĞRISI BAŞLAR VEYA PLEVRAL BASINÇ −20 cmH₂O ALTINA İNERSE DRENAJI ANINDA DURDUR (BTS 2023)! 2) SİROZLU HASTADA HEPATİK HİDROTORAKSA RUTİN GÖĞÜS TÜPÜ (TÜP TORAKOSTOMİ) TAKMA — MASİF SIVI/PROTEİN KAYBI, ENFEKSİYON, HEPATORENAL SENDROM VE > %40 MORTALİTE YAPAR (DİÜRETİK, TERAPÖTİK TORASENTEZ, TIPS)! 3) HEMOTORAKSTA İLK DRENAJ > 1.500 mL VEYA > 200 mL/SAAT × 2–4 SAAT DEVAM EDİYORSA ACİL TORAKOTOMİ ENDİKASYONUDUR — MASİF TRANSFÜZYON VE TXA BAŞLAT! 4) HASTADA GÖĞÜS TÜPÜ VARSA TRANSFER VE POZİSYONLAMADA TÜPÜ ASLA UZUN SÜRELİ KLEMPLEME (TANSİYON PNÖMOTORAKS!) VE SU ALTI DRENAJ ŞİŞESİNİ DAİMA GÖĞÜS SEVİYESİNİN ALTINDA TUT! 5) AMELİYATHANEDE SANTRAL VENÖZ KATETER SONRASI ANİ TEK TARAFLI EFÜZYON + HİPOTANSİYON = MALPOZE KATETER HİDROTORAKSI — İNFÜZYONU ANINDA DURDUR!',
  },
  cockpitHighlights: [
    {
      label: 'BTS 2023 Drenaj Sınırı',
      value: 'USG Şart · ≤ 1,0–1,5 L / Seans',
      detail: 'USG pnömotoraksı %80 azaltır! Öksürük, göğüs sıkışması veya Pplevra < −20 cmH₂O → anında DUR (REPE önleme!).',
      tone: 'rose',
    },
    {
      label: 'Pre-Op Drenaj Kararı',
      value: 'Semptomatik / > 1/3 · Ampiyem',
      detail: 'Küçük asemptomatik KY sıvısı: Drenaj ✕ (diüretik!). Büyük hipoksemik, ampiyem, hemotoraks veya karşı OLV: Drene et!',
      tone: 'indigo',
    },
    {
      label: '2 Hayati Alt Tip Tuzağı',
      value: 'Siroz Tüp ✕ · Hemotoraks > 1,5 L',
      detail: 'Hepatik hidrotoraksta göğüs tüpü fatal! Hemotoraks > 1.500 mL veya > 200 mL/sa → acil torakotomi + masif transfüzyon.',
      tone: 'amber',
    },
    {
      label: 'Yatak Başı POCUS',
      value: 'Balik: 20 × mm · Spine Sign',
      detail: 'Plevral mesafe (mm) × 20 ≈ mL sıvı · “Jellyfish sign” = kompresyon atelektazisi · Septasyon = loküle/ampiyem!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Solunum Mekaniği ve Kompresyon Atelektazisi: Plevral boşlukta biriken sıvı göğüs duvarını dışa, akciğeri içe iter; fonksiyonel rezidüel kapasite (FRC), TLC ve FVC azalır (ekstrensek restriktif patern), baziler akciğer parankimi kompresyon atelektazisine uğrar ve sağdan sola şant ile hipoksemi gelişir. Büyük tek taraflı efüzyonlarda diyafram tersine döner (paradoksal hareket → ağır dispne!) ve mediasten karşı tarafa itilerek venöz dönüşü ve kardiyak debiyi düşürür (“tansiyon hidrotoraks”!).',
    'Light Kriterleri (Transüda vs Eksüda — %98 Duyarlılık): Aşağıdakilerden EN AZ BİRİ varsa sıvı EKSÜDA’dır: (1) Plevral sıvı / serum protein > 0,5; (2) Plevral sıvı / serum LDH > 0,6; (3) Plevral sıvı LDH > serum üst sınırının 2/3’ü. *Diüretik Tuzağı:* Diüretik kullanan kalp yetersizliği hastasında sıvı konsantre olup yalancı eksüda çıkabilir → serum–plevral albümin gradiyenti > 1,2 g/dL (veya protein gradiyenti > 3,1 g/dL) transüdayı doğrular!',
    'Tuzak Akciğer (Trapped Lung) ve REPE Fizyolojisi: Kronik malignite veya ampiyem visseral plevra üzerinde kalın fibröz bir kabuk (peel) oluşturduğunda, sıvı çekilse bile akciğer genişleyemez (“tuzak akciğer”) → plevral basınç hızla < −20 ila −40 cmH₂O’ya çakılır, şiddetli göğüs ağrısı, ex-vacuo pnömotoraks veya Reekspansiyon Akciğer Ödemi (REPE) tetiklenir!',
    'Şilotoraks ve Hepatik Hidrotoraks Sistemik Etkileri: Duktus torasikus yaralanmasına bağlı şilotoraks (trigliserid > 110 mg/dL, süt görünümü) günde 1–4 L yağ, protein (albümin), elektrolit ve T-lenfosit kaybına yol açarak hızla hipovolemi, hipoalbüminemi (serbest ilaç fraksiyonu artar!), malnütrisyon ve ciddi immünsüpresyon oluşturur. Hepatik hidrotoraksta ise asit sıvısı diyaframdaki mikrodefektlerden negatif intratorasik basınçla sağ plevraya (%85) çekilir; sürekli tüp drenajı dekompanse sirozda kontrolsüz protein/sıvı kaybı ve spontan bakteriyel ampiyemle ölümcül seyreder.',
  ],
  severityClassification: {
    title: '6 Plevral Efüzyon Alt Tipinin Yatak Başı Ayırıcı Tanı ve Anestezi Matrisi',
    rows: [
      {
        stage: '1. Transüdatif Efüzyon (Kalp Yetersizliği · Siroz / Hepatik Hidrotoraks · Nefrotik)',
        criteria:
          'Light kriterleri negatif, genellikle iki taraflı (KY) veya sağ baskın (hepatik hidrotoraks %85); hipoalbüminemi, yüksek BNP (KY) veya asit/portal HT (siroz)',
        anestheticImplication:
          'Küçük/asemptomatik sıvıda drenaj YAPMA — altta yatan KY’yi (diüretik/GDMT) optimize et! HEPATİK HİDROTORAKSTA GÖĞÜS TÜPÜ TAKMA (yüksek mortalite!) — yalnızca ağır dispnede kontrollü tek seferlik torasentez + albümin replasmanı!',
      },
      {
        stage: '2. Parapnömonik Efüzyon ve Ampiyem (Komplike / Pürülan / Loküle)',
        criteria:
          'Plevral pH < 7,20, glukoz < 40–60 mg/dL, LDH > 1.000, pürülan görünüm veya Gram/kültür pozitif, USG’de yoğun septasyon/lokülasyon; ateş, sepsis, lökositoz',
        anestheticImplication:
          'ACİL DRENAJ (göğüs tüpü / intraplevral tPA+DNaz veya VATS dekortikasyon) + geniş spektrumlu antibiyotik! Elektif diğer cerrahiler ertelenir; VATS dekortikasyonda kanama, sepsis, OLV hipoksemisi ve bronkoplevral fistül (BPF) hazırlığı şart!',
      },
      {
        stage: '3. Malign Plevral Efüzyon (MPE) ve Tuzak Akciğer (Trapped Lung)',
        criteria:
          'Eksüda / hemorajik sıvı, akciğer/meme kanseri, lenfoma veya mezotelyoma; sık tekrarlar, visseral plevra kabuğu varsa “tuzak akciğer” (drenajla akciğer açılmaz)',
        anestheticImplication:
          'Ağır semptomatik MPE’de pre-op kontrollü torasentez (≤ 1–1,5 L) veya kalıcı tünelli plevral kateter (IPC — PleurX). Talk plörodez sonrası şiddetli ağrı, ateş ve nadiren talk ilişkili ARDS gelişebilir! Tuzak akciğerde yüksek vakumlu aspirasyon YASAK!',
      },
      {
        stage: '4. Hemotoraks (Travmatik · İyatrojenik · Antikoagülan Kanaması)',
        criteria:
          'Plevral sıvı hematokriti ≥ serum hematokritinin %50’si; travma, torasik cerrahi, santral kateter/torasentez komplikasyonu veya koagülopati; hipovolemik şok eşlik edebilir',
        anestheticImplication:
          'Geniş çaplı göğüs tüpü (28–32 F) + hızlı sıvı/kan resüsitasyonu + TXA + koagülopati düzeltme! İlk drenaj > 1.500 mL veya > 200 mL/sa × 2–4 saat ise ACİL TORAKOTOMİ! N₂O ✕!',
      },
      {
        stage: '5. Şilotoraks (Duktus Torasikus Yaralanması · Lenfoma)',
        criteria:
          'Süt görünümlü sıvı, plevral trigliserid > 110 mg/dL (şüphede şilomikron pozitif); özofajektomi, kalp/toraks veya boyun cerrahisi sonrası ya da lenfoma',
        anestheticImplication:
          'Yüksek debi (> 1 L/gün) hızla HİPOVOLEMİ, HİPOALBÜMİNEMİ, elektrolit kaybı ve LENFOPENİ / İMMÜNSÜPRESYON yapar! İlaç bağlanması değişir (Propofol/opioid/NMB dikkatli titre!), sıkı asepsi, albümin/sıvı desteği ve beslenme (MCT/TPN) + Oktreotid yönetimi.',
      },
      {
        stage: '6. İyatrojenik / Malpoze Santral Kateter Hidrotoraksı',
        criteria:
          'Santral venöz kateter (özellikle sol İJV / subklavyen!) yerleştirilmesi sonrası saatler–günler içinde ani tek taraflı efüzyon; sıvı glukozu/içeriği verilen IV sıvıyla eşleşir',
        anestheticImplication:
          'ACİL TANI: Kateterden kan gelmemesi + tek taraflı efüzyon + verilen ilaçların etki etmemesi! İnfüzyonu ANINDA DURDUR, kateteri çekmeden önce yeni güvenli IV erişim aç ve göğüs cerrahisi/radyoloji ile plevral drenaj sağla!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Preoperatif Drenaj Kararını Doğru Ver — Her Efüzyonu Boşaltma, Ama Kritik Olanı Asla Bırakma',
      content:
        'Küçük, asemptomatik, iki taraflı kalp yetersizliği efüzyonlarında preoperatif torasentez gereksizdir (diüretik/medikal tedavi yeterlidir). Buna karşılık: (1) orta–büyük (> 1/3–1/2 hemitoraks veya > 1 L) dispneik/hipoksemik efüzyon, (2) mediastinal kayma (“tansiyon hidrotoraks”), (3) ampiyem (pH < 7,20), (4) hemotoraks ve (5) göğüs cerrahisinde tek akciğer ventilasyonu (OLV) sırasında ventile edilecek bağımlı (karşı) taraftaki anlamlı efüzyon mutlaka ameliyat ÖNCESİ drene edilmelidir!',
    },
    {
      number: 2,
      title: 'BTS 2023 Drenaj Güvenliği: Daima USG Rehberliği ve Tek Seansta ≤ 1,0–1,5 L Sınırı (REPE Önleme)',
      content:
        'Yatak başı toraks USG eşliğinde yapılan torasentez pnömotoraks ve organ yaralanması riskini %80 azaltır (BTS 2023 zorunlu standart!). Reekspansiyon Akciğer Ödemini (REPE) önlemek için tek seansta ≤ 1,0–1,5 L sıvı çek; hasta öksürmeye başlar, göğüs sıkışması/ağrısı tarifler veya plevral basınç −20 cmH₂O altına inerse drenajı DERHAL DURDUR!',
    },
    {
      number: 3,
      title: 'Hepatik Hidrotoraksta Göğüs Tüpü Takma — Hemotoraksta İse Acil Torakotomi Eşiğini Kaçırma',
      content:
        'İki zıt kural: Dekompanse sirozlu hastanın hepatik hidrotoraksına tüp torakostomi takmak kontrolsüz sıvı/albümin kaybı, enfeksiyon ve böbrek yetmezliğiyle > %40 mortalite yaratır (diüretik, tuz kısıtlaması, tek seferlik torasentez + albümin, TIPS!). Buna karşılık travmatik/cerrahi hemotoraksta ilk drenaj > 1.500 mL veya > 200 mL/sa × 2–4 saat ise bekleme — acil torakotomi, masif transfüzyon ve TXA başlat!',
    },
    {
      number: 4,
      title: 'Büyük Tek Taraflı Efüzyonda Pozisyonlama, Hızlı Desatürasyon ve Göğüs Tüpü Güvenliği',
      content:
        'Büyük tek taraflı efüzyonu olan spontan soluyan hasta etkilenen taraf ALTTA (sağlam akciğer üstte!) yattığında daha rahat nefes alır — sağlam tarafı alta çevirmek ciddi dispne ve hipoksemi yaratır! Düşük FRC nedeniyle indüksiyonda baş 30° yukarıda etkin preoksijenasyon yap. Hastada göğüs tüpü varsa asla uzun süreli klempleme (tansiyon pnömotoraks!) ve su altı drenaj şişesini daima göğüs seviyesinin altında tut!',
    },
    {
      number: 5,
      title: 'Torasentez / Göğüs Tüpü Öncesi Koagülopati ve Antikoagülan Güvenliğini Doğrula (BTS 2023)',
      content:
        'Elektif torasentez/tüp torakostomi öncesi trombosit ≥ 50.000/µL ve INR ≤ 1,5 hedeflenir; Varfarin, DOAC (Apiksaban/Rivaroksaban/Dabigatran) ve Klopidogrel/Tikagrelor BTS/ESRA kılavuzuna göre kesilir (düşük doz Aspirin tek başına genellikle kontrendike değildir; hayati acil ampiyem/tansiyon hidrotoraksta kar–zarar ve faktör/TDP desteğiyle karar verilir).',
    },
    {
      number: 6,
      title: 'Şilotoraks ve Ampiyem Hastasında Sistemik Kırılganlığı (Hipoalbüminemi, Sepsis, Bronkoplevral Fistül) Yönet',
      content:
        'Yüksek debili şilotoraksta ağır hipoalbüminemi yüksek proteine bağlanan anesteziklerin (Propofol, Fentanil, Midazolam) serbest fraksiyonunu artırır — düşük dozla yavaş titre et! Ampiyem/VATS dekortikasyon vakalarında ise sepsis, beklenmedik yoğun plevral adezyon kanaması ve postoperatif bronkoplevral fistül (hava kaçağı) hazırlığı şarttır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Oksijenasyon (SpO₂ / PaO₂)',
      direction: 'up',
      target: 'SpO₂ ≥ %92–96 (KOAH eşlik ediyorsa %88–92)',
      rationale:
        'Kompresyon atelektazisi ve sağdan sola şant nedeniyle düşük FRC’li hastada apneik desatürasyon çok hızlıdır.',
    },
    {
      parameter: 'Ventilasyon ve PEEP',
      direction: 'down',
      target: 'VT 6–8 mL/kg PBW · PEEP 5–8 cmH₂O (BPF varsa en düşük PEEP/basınç!) · N₂O ✕',
      rationale:
        'Kompresyon atelektazisini açmaya yardımcı olurken (aşırı yüksek PEEP olmadan!) barotravma ve hava kaçağını önler.',
    },
    {
      parameter: 'Hemodinami ve İntravasküler Volüm',
      direction: 'stable',
      target: 'KY transüdasında kısıtlayıcı · Hemotoraks / Şilotoraks / Tansiyon Hidrotoraksta aktif volüm/kan desteği',
      rationale:
        'Etiyolojiye göre tamamen zıt sıvı ihtiyacı vardır: KY’de fazla sıvı efüzyonu artırırken, hemotoraks/şilotoraksta hipovolemik şok gelişir.',
    },
    {
      parameter: 'Drenaj Hızı ve Plevral Basınç',
      direction: 'stable',
      target: '≤ 1,0–1,5 L / seans · Pplevra > −20 cmH₂O · Tuzak akciğerde yüksek vakum ✕',
      rationale:
        'Ani yüksek negatif basınç Reekspansiyon Akciğer Ödemi (REPE) ve ex-vacuo pnömotoraks tetikler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Hepatik Hidrotoraksta Rutin Tüp Torakostomi (Göğüs Tüpü)',
        detail:
          'Dekompanse sirozlu hastada göğüs tüpü durmayan masif asit/protein drenajı, elektrolit bozukluğu, hepatorenal sendrom, spontan bakteriyel ampiyem ve > %40 mortaliteye yol açar.',
        alternative: 'Tuz kısıtlaması + diüretikler (Spironolakton + Furosemid), ağır dispnede tek seferlik kontrollü torasentez + IV Albümin, refrakterde TIPS veya karaciğer nakli.',
      },
      {
        agent: 'Tek Seansta > 1,5 L Hızlı Plevral Drenaj veya Tuzak Akciğerde Yüksek Negatif Vakumlu Aspirasyon',
        detail:
          'Özellikle ≥ 3–7 gün kollabe kalmış akciğerde ölümcül Reekspansiyon Akciğer Ödemi (REPE), şiddetli göğüs ağrısı ve ex-vacuo pnömotoraks yapar.',
        alternative: 'BTS 2023: Tek seansta ≤ 1,0–1,5 L, semptom/öksürük veya Pplevra < −20 cmH₂O ise derhal durdur.',
      },
      {
        agent: 'Azot Protoksit (N₂O) — Torasentez Sonrası, Göğüs Tüpü / VATS veya Hemotoraks / Şüpheli Pnömotoraksta',
        detail:
          'İyatrojenik veya eşlik eden gizli pnömotoraksı hızla genişleterek tansiyon pnömotoraksa çevirir ve FiO₂’yi sınırlar.',
        alternative: 'O₂ / hava karışımı + Sevofluran veya Propofol TIVA.',
      },
      {
        agent: 'Göğüs Tüpünün Taşıma veya Ameliyat Sırasında Uzun Süreli Klemplenmesi',
        detail:
          'Eşlik eden hava kaçağı (pnömotoraks / bronkoplevral fistül) varsa klempleme saniyeler–dakikalar içinde tansiyon pnömotoraks ve kardiyak arrest yapar.',
        alternative: 'Tüpü açık bırak, su altı drenaj sistemini daima göğüs seviyesinin altında tut (yalnızca şişe değişiminde birkaç saniye klemple!).',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Proteine Bağlanan İlaçlar (Propofol, Fentanil, Midazolam, Bupivakain) — Şilotoraks ve Sirozda',
        detail:
          'Ağır hipoalbüminemi nedeniyle serbest ilaç fraksiyonu artar; standart indüksiyon ve lokal anestezik dozları beklenmedik derin hipotansiyon veya LAST toksisitesi yapabilir → dozları azaltarak yavaş titre et!',
      },
      {
        agent: 'Antikoagülanlar ve Antiagreganlar (Torasentez / Göğüs Tüpü / VATS Öncesi)',
        detail:
          'İnterkostal arter kanaması ve iyatrojenik hemotoraks riski nedeniyle BTS/ESRA kesim sürelerine uy (INR ≤ 1,5, trombosit ≥ 50.000/µL; interkostal damardan kaçınmak için daima kostanın ÜST kenarından gir!).',
      },
      {
        agent: 'Kardiyojenik Efüzyon Dışında Refleks Agresif Furosemid',
        detail:
          'Eksüdatif, malign, ampiyem, hemotoraks veya şilotoraksta diüretik plevral sıvıyı çözmez, aksine hipovolemi ve böbrek hasarı yapar!',
      },
    ],
    preferred: [
      {
        agent: 'Yatak Başı USG Rehberliğinde Kontrollü Torasentez / Küçük Çaplı (12–14 F) Pigtail Kateter (Non-Hemotoraks)',
        detail:
          'BTS 2023: Hemotoraks dışındaki çoğu efüzyonda (ampiyem dahil!) USG eşliğinde küçük çaplı (≤ 14 F) kateterler büyük tüpler kadar etkilidir ve ağrı/komplikasyonu belirgin azaltır (hemotoraksta geniş 28–32 F!).',
      },
      {
        agent: 'Rejyonal Göğüs Duvarı Blokları (ESP / Paravertebral / İnterkostal) veya Torasik Epidural (VATS / Dekortikasyonda)',
        detail:
          'Şiddetli torasik tüp/dekortikasyon ağrısını opioid yüklemeden kontrol ederek derin nefes, öksürük ve akciğer ekspansiyonunu hızlandırır (koagülopati/sepsis dışlandıktan sonra!).',
      },
      {
        agent: 'Traneksamik Asit (TXA) ve 1:1:1 Dengeli Transfüzyon (Travmatik / Masif Hemotoraksta)',
        detail:
          'İlk 3 saatte TXA ve erken koagülopati kontrolü travmatik hemotoraksta sağkalımı iyileştirir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kalıcı Tünelli Plevral Kateter (IPC — PleurX® · Malign Plevral Efüzyonda)',
        action: 'continue',
        actionLabel: 'AMELİYAT ÖNCESİ BOŞALT (≤ 1 L) · STERİL KAPAK / VALFİ KORU',
        timing: 'Elektif cerrahi öncesi semptomatikse uygun vakum şişesiyle kontrollü drene edilir; ameliyat sahasında koter/baskı ve enfeksiyon açısından steril örtüyle korunur.',
        rationale: 'Hem intraoperatif oksijenasyonu iyileştirir hem de kateter enfeksiyonu/yerinden çıkmasını önler.',
      },
      {
        drugClass: 'Oktreotid / Somatostatin ve Orta Zincirli Trigliserid (MCT) / TPN (Şilotoraksta)',
        action: 'continue',
        actionLabel: 'PERİOPERATİF SÜRDÜR · KAN ŞEKERİ VE ELEKTROLİT İZLE',
        timing: 'Duktus torasikus akımını azaltmak için devam edilir; TPN alan hastada ani kesimde hipoglisemiye dikkat!',
        rationale: 'Şilöz drenaj hacmini ve protein/lenfosit kaybını sınırlar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Büyük Semptomatik / Hipoksemik Efüzyon (> 1/3–1/2 Hemitoraks, Mediastinal Kayma) veya Yeni Tanı / Nedeni Bilinmeyen Orta–Büyük Efüzyon',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · TANI VE PRE-OP KONTROLLÜ DRENAJ (≤ 1–1,5 L)',
      detail:
        'Etiyoloji aydınlatılmadan ve hipoksemik büyük sıvı kontrollü biçimde (REPE önlenerek) boşaltılmadan elektif cerrahiye alınmamalıdır.',
    },
    {
      condition: 'Aktif Ampiyem (pH < 7,20, Sepsis) veya Aktif Hemotoraks — Diğer Elektif Cerrahiler İçin',
      decision: 'defer',
      decisionLabel: 'ELEKTİF DİĞER CERRAHİLERİ ERTELE · ÖNCE PLEVRAL ACİLİ TEDAVİ ET',
      detail:
        'Ampiyem veya hemotoraks kontrol altına alınmadan elektif non-torasik cerrahi yapılmaz (kaynak kontrolü için VATS dekortikasyon / torakotomi acildir).',
    },
    {
      condition: 'Küçük, Asemptomatik, Etiyolojisi Bilinen (örn. Stabil KY veya Kontrol Altında IPC’li MPE) Efüzyon',
      decision: 'proceed',
      decisionLabel: 'DRENAJ GEREKMEDEN İLERLENEBİLİR',
      detail:
        'Oda havasında SpO₂ normalse ve göğüs cerrahisi/OLV planlanmıyorsa invaziv drenaja gerek kalmadan standart koruyucu ventilasyonla ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyoloji ve Süreyi Belirle: KY/siroz (transüda), pnömoni/ateş (ampiyem), malignite/IPC, travma/antikoagülan (hemotoraks), yakın toraks/boyun cerrahisi (şilotoraks) veya santral kateter (hidrotoraks)? Sıvı kaç gündür mevcut (≥ 3–7 gün = yüksek REPE riski!)?',
        'Klinik Muayene: İstirahat SpO₂, ortopne, tek taraflı solunum sesi ve perküsyon matitesi, trakeal/mediastinal kayma (tansiyon hidrotoraks!) ve eşlik eden asit/kalp yetersizliği bulguları.',
      ],
      diagnosticsAndLabs: [
        'Yatak Başı Plevral USG (POCUS — Altın Standart!): Sıvının varlığı, anekoik (basit) vs ekojenik/septalı (ampiyem/hemotoraks!), kompresyon atelektazisi (“jellyfish sign”), “spine sign” ve Balik formülüyle hacim tahmini (maksimum plevral ayrılma mesafesi [mm] × 20 ≈ mL)!',
        'Akciğer Grafisi / Toraks BT: Mediastinal kayma, karşı akciğer parankimi, lokülasyon ve altta yatan kitle/pnömoni değerlendirmesi.',
        'Laboratuvar: Tam kan, INR/aPTT/trombosit (torasentez güvenliği ≥ 50.000/µL!), serum albümin/protein/LDH (Light kriterleri), kreatinin, elektrolitler ve gerekirse AKG + EKO (KY ayrımı!).',
      ],
      optimizationAndConsults: [
        'Preoperatif drenaj gerekiyorsa Göğüs Hastalıkları / Göğüs Cerrahisi ile ameliyattan 12–24 saat önce USG eşliğinde kademeli drenaj (≤ 1–1,5 L/seans) tamamlanarak hem REPE penceresi atlatılır hem de intraoperatif akciğer ekspansiyonu sağlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Non-Torasik Cerrahilerde: Uygun olguda rejyonal/periferik sinir bloğu (frenik siniri bloke eden interskalen blok karşı/büyük efüzyonda YASAK!); genel anestezide N₂O kullanmadan O₂/hava + Sevofluran veya TIVA.',
        'VATS Dekortikasyon / Plörodez / Torakotomi: Çift lümen ETT veya bronşiyal bloker ile tek akciğer ventilasyonu (OLV) + göğüs duvarı rejyonal bloğu (ESP / paravertebral / epidural) + invaziv arter!',
      ],
      monitoringAndAccess: [
        'Büyük efüzyon, ampiyem sepsisi, hemotoraks veya VATS’ta invaziv arteriyel kateter, 2 geniş IV erişim (hemotoraksta masif transfüzyon hazır!), sürekli spirometri, kantitatif TOF ve gerekirse yatak başı POCUS.',
      ],
      airwayManagement: [
        'Düşük FRC ve kompresyon atelektazisi nedeniyle baş 30° yukarıda etkin preoksijenasyon (gerekirse NIV/HFNO) yap. Büyük tek taraflı efüzyonu olan hastayı indüksiyon öncesi sağlam akciğeri altta kalacak şekilde yatırma — mümkünse sırtüstü baş yukarıda veya etkilenen taraf hafif altta preoksijene et!',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: VT 6–8 mL/kg PBW, PEEP 5–8 cmH₂O (bronkoplevral fistül varsa en düşük PEEP/plato!), Pplato < 30 cmH₂O, N₂O ✕. Uzun süre kollabe kalmış akciğeri VATS/dekortikasyon sonunda yüksek basınçla aniden değil düşük basınçla nazikçe genişlet (REPE önleme!).',
        'Göğüs Tüpü Takibi: Drenaj şişesi daima göğüs seviyesinin altında, hortum bükülmemiş ve klempsiz; hemotoraksta drenaj debisi saatlik ölçülür (> 200 mL/sa uyarısı!).',
      ],
      emergenceAndExtubation: [
        'Kantitatif TOFR ≥ 0,95 (Sugammadeks ile), tam uyanık ve baş 30–45° yukarıda ekstübasyon. İntraoperatif büyük drenaj veya uzun OLV sonrası ilk 1–2 saatte yeni pembe köpüklü balgam ve tek taraflı raller gelişirse hemen REPE protokolünü uygula!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Büyük efüzyon drenajı, VATS dekortikasyon, ampiyem veya hemotoraks sonrası ilk 24 saat yakın SpO₂, drenaj miktarı/rengi, hava kaçağı, akciğer grafisi ve REPE (1–24 saat içinde tek taraflı ödem!) takibi yapılır.',
      ],
      analgesiaStrategy: [
        'Göğüs tüpü ve VATS ağrısı şiddetli solunum kısıtlaması (splinting) yapar → ESP / paravertebral / interkostal blok veya torasik epidural + Parasetamol + kontrendikasyon yoksa kısa süreli NSAİİ.',
      ],
      delayedComplicationsAndResumeMeds: [
        'REPE (ilk 24 saat), pnömotoraks, geç hemotoraks, ampiyem nüksü, talk plörodez sonrası ateş/ARDS ve şilotoraksta beslenme/albümin kaybı izlenir; kesilmiş antikoagülanlar kanama/drenaj durunca güvenle yeniden başlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'peff-pocus-balik-light',
      title: 'Yatak Başı Plevral USG (POCUS) ve Light Kriterleri Hızlı Rehberi',
      badge: 'POCUS · BTS 2023',
      tone: 'indigo',
      items: [
        '3 Klasik POCUS Bulgusu: (1) Spine Sign: Normal havalanan akciğerde torakal vertebralar diyafram üstünde görülmez; plevral sıvı akustik pencere oluşturarak omurganın göğüs içinde devam etmesini sağlar! (2) Quad / Sinüzoid Sign: İnspirasyon-ekspirasyonda akciğerin sıvı içinde yüzmesi; (3) Jellyfish Sign: Büyük sıvı içinde sallanan atelektatik akciğer lobu.',
        'Balik Hacim Tahmini Formülü (Yatan YBÜ / Ameliyathane Hastasında): Hasta sırtüstü 15° baş yukarıda iken posterior aksiller hatta plevral yapraklar arası maksimum dik mesafe (mm) ölçülür → Tahmini Efüzyon Hacmi (mL) ≈ 20 × mesafe (mm) (örn. 40 mm ayrılma ≈ 800 mL; ≥ 50 mm ≈ ≥ 1.000 mL büyük efüzyon!).',
        'Light Kriterleri ve Diüretik Düzeltmesi: Protein oranı > 0,5 VEYA LDH oranı > 0,6 VEYA plevral LDH > normalin 2/3’ü = EKSÜDA. Diüretik alan kalp yetersizliği hastasında yalancı eksüda çıkarsa Serum Albümin − Plevral Albümin > 1,2 g/dL olması sıvının gerçekte TRANSÜDA olduğunu kanıtlar!',
      ],
    },
    {
      id: 'peff-preop-drainage-decision',
      title: 'Anestezistin Temel Kararı: Ameliyat Öncesi Torasentez / Drenaj Ne Zaman Şart, Ne Zaman Gereksiz?',
      badge: 'Pre-Op Karar Matrisi',
      tone: 'amber',
      items: [
        'MUTLAKA PRE-OP DRENAJ GEREKTİRENLER: (1) İstirahatte hipoksemi/dispne yapan orta–büyük efüzyon (> 1/3–1/2 hemitoraks veya > 1 L), (2) Mediastinal kayma (“tansiyon hidrotoraks”), (3) Ampiyem / komplike parapnömonik efüzyon (pH < 7,20), (4) Aktif hemotoraks, (5) Göğüs cerrahisinde OLV sırasında ventile edilecek KARŞI (bağımlı) tarafta anlamlı efüzyon.',
        'DRENAJ GEREKTİRMEYENLER: (1) Küçük, asemptomatik, iki taraflı KY efüzyonu (medikal diürez yeterli!), (2) Stabil, semptomsuz, küçük malign veya kronik efüzyon (non-torasik cerrahide), (3) Dekompanse sirozda hafif–orta hepatik hidrotoraks (göğüs tüpü KESİNLİKLE YASAK!).',
        'Güvenli Zamanlama: Drenaj mümkünse elektif cerrahiden 12–24 saat önce, USG eşliğinde ve ≤ 1,0–1,5 L/seans sınırıyla yapılır — böylece REPE gelişme penceresi ameliyat öncesinde güvenle gözlenir!',
      ],
    },
    {
      id: 'peff-catheter-hydrothorax-trap',
      title: 'Ameliyathane ve YBÜ’nün Gizli Acili: Malpoze Santral Kateter Hidrotoraksı',
      badge: 'İyatrojenik Acil',
      tone: 'rose',
      items: [
        'Ne Zaman Şüphelen?: Özellikle SOL internal jugüler veya subklavyen santral venöz kateter (damar duvarına dik açı yapar!) yerleştirildikten saatler–günler sonra tek taraflı (çoğunlukla sağ veya ipsilateral) hızla büyüyen plevral efüzyon, kateterden kan aspire edilememesi ve o hattan verilen vazopressör / anesteziklere yanıt alınamaması!',
        'Tanı: Plevral sıvıda olağandışı yüksek glukoz (dekstroz/TPN verildiyse!), lipit/süt görünümü (Propofol/TPN!) veya verilen sıvıyla aynı biyokimya + akciğer grafisi/BT’de kateter ucunun damar dışında görülmesi.',
        'Anında Yönetim: O kateterden tüm infüzyonları DERHAL DURDUR, yeni güvenli IV erişim sağla, kateteri çekmeden önce vasküler erozyon/hemotoraks riskine karşı Göğüs/Damar Cerrahisi ile koordine ol ve plevral boşluğu drene et!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Plevral Efüzyon Kriz Protokolü: Tansiyon Hidrotoraks, Masif Hemotoraks veya Drenaj Sonrası REPE',
    subtitle: 'Ani Hipoksemi, Şok veya Hızlı Drenaj Komplikasyonunda İlk 60 Saniye',
    triggers: [
      'Masif tek taraflı efüzyon veya malpoze santral kateter infüzyonuyla mediastinal kayma (tansiyon hidrotoraks)',
      'Travmatik/iyatrojenik hemotoraksta > 1.500 mL ani kanama veya > 200 mL/sa süren drenaj',
      '> 1,5 L hızlı plevral drenaj veya uzun OLV reekspansiyonu sonrası ani tek taraflı Reekspansiyon Akciğer Ödemi (REPE)',
    ],
    recognition: [
      'Ani derin hipotansiyon + jugüler venöz dolgunluk + tek taraflı solunum sesi kaybı + POCUS’ta dev anekoik sıvı (tansiyon hidrotoraks)',
      'Göğüs tüpünden hızla dolan taze kan (> 1.500 mL), düşen Hb ve hipovolemik şok (masif hemotoraks)',
      'Drenaj sonrası 1–2 saat içinde inatçı öksürük, pembe köpüklü balgam, ani SpO₂ düşüşü ve tek taraflı B-çizgileri (REPE)',
    ],
    immediateSteps: [
      '1. TANSİYON HİDROTORAKS / MALPOZE KATETER: Şüpheli santral kateter infüzyonunu ANINDA DURDUR! %100 O₂ ver, USG eşliğinde kontrollü plevral dekompresyon (önce hemodinamiyi kurtaracak kadar 500–1.000 mL boşalt — birden 3 L çekme!) ve vazopressör desteği sağla.',
      '2. MASİF HEMOTORAKS (> 1.500 mL VEYA > 200 mL/SA): YARDIM ÇAĞIR! Geniş çaplı (28–32 F) göğüs tüpü + 1:1:1 masif transfüzyon + IV Traneksamik Asit (1 g bolus + 1 g 8 sa) + kalsiyum/ısıtma başlat ve ACİL TORAKOTOMİ için Göğüs Cerrahisini aktive et!',
      '3. DRENAJ SONRASI REPE (REEKSPANSİYON AKCİĞER ÖDEMİ): Drenajı ve vakumlu aspirasyonu ANINDA KES! %100 O₂ + CPAP/PEEP (5–10 cmH₂O), şantı azaltmak için etkilenen akciğer ÜSTTE lateral dekübit pozisyonu ve dikkatli sıvı desteği uygula (rutin agresif Furosemid VERME!).',
      '4. İYATROJENİK TANSİYON PNÖMOTORAKS (TORASENTEZ / KLEMPLİ TÜP): Göğüs tüpü klempliyse anında aç; tüp yoksa acil iğne dekompresyonu ve tüp torakostomi uygula!',
    ],
    portalEmergencyHref: '#arac=comorbidities&sub=pulmonary-edema',
    portalEmergencyLabel: 'Akciğer Ödemi (REPE Protokolü) Modülünü Aç',
  },
  quickChecklist: [
    'Plevral efüzyon alt tipi (Transüda KY/Siroz · Ampiyem · Malign/IPC · Hemotoraks · Şilotoraks · Kateter) ve Light kriterleri netleştirildi',
    'Preoperatif drenaj endikasyonu değerlendirildi (küçük KY: drenaj ✕; büyük hipoksemik / ampiyem / hemotoraks / karşı OLV: pre-op drenaj ✓)',
    'Drenaj yapılacaksa USG rehberliği, koagülopati kontrolü (INR ≤ 1,5, Plt ≥ 50.000) ve tek seansta ≤ 1,0–1,5 L (Pplevra > −20 cmH₂O) REPE sınırı uygulandı',
    'Hepatik hidrotoraksta göğüs tüpü yasağı; hemotoraksta > 1.500 mL veya > 200 mL/sa acil torakotomi eşiği teyit edildi',
    'Mevcut göğüs tüpünün klempsiz ve göğüs seviyesi altında olduğu, N₂O kullanılmadığı ve büyük tek taraflı efüzyonda sağlam akciğerin korunacağı doğrulandı',
    'Şilotoraksta hipoalbüminemiye göre ilaç titrasyonu ve postoperatif 24 saat REPE / drenaj / ağrı izlemi planlandı',
  ],
  contextualLinks: [
    {
      label: 'Akciğer Ödemi — Reekspansiyon Akciğer Ödemi (REPE Protokolü)',
      href: '#arac=comorbidities&sub=pulmonary-edema',
      badge: 'Komorbidite',
    },
    {
      label: 'Tansiyon Pnömotoraks Acil Protokolü (Torasentez / Tüp Krizi)',
      href: '#arac=emergencies&sub=tension-pneumothorax',
      badge: 'Acil',
    },
    {
      label: 'Pnömotoraks (Okült · Büllöz · Kapnotoraks · N₂O Yasağı)',
      href: '#arac=comorbidities&sub=pneumothorax',
      badge: 'Komorbidite',
    },
    {
      label: 'Plevral Fibrozis ve Fibrotoraks (Tuzak Akciğer · Dekortikasyon)',
      href: '#arac=comorbidities&sub=pleural-fibrosis',
      badge: 'Komorbidite',
    },
    {
      label: 'Akut Solunum Yetmezliği (Tip I Şant ve POCUS BLUE)',
      href: '#arac=comorbidities&sub=acute-respiratory-failure',
      badge: 'Komorbidite',
    },
    {
      label: 'Preoperatif Pulmoner Risk & Göğüs Cerrahisi Değerlendirmesi',
      href: '#arac=preop&sub=pulmonary-risk',
      badge: 'Pre-Op',
    },
    {
      label: 'Traneksamik Asit (TXA — Travmatik Hemotoraks)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
    {
      label: 'Yatak Başı AKG Analizi (Hipoksemi ve Şant)',
      href: '#arac=abg',
      badge: 'Araç',
    },
  ],
  references: [
    {
      citation:
        'Roberts ME, Rahman NM, Maskell NA, et al. British Thoracic Society Guideline for pleural disease. Thorax. 2023;78(Suppl 3):s1-s42.',
      type: 'guideline',
      note: 'USG rehberliğinde torasentez zorunluluğu, ≤ 1,0–1,5 L REPE önleme sınırı, küçük çaplı (≤ 14 F) kateterler, koagülopati eşikleri, ampiyem ve MPE yönetimi.',
    },
    {
      citation:
        'Feller-Kopman DJ, Reddy CB, DeCamp MM, et al. Management of Malignant Pleural Effusions: An Official ATS/STS/STR Clinical Practice Guideline. Am J Respir Crit Care Med. 2018;198(7):839-849.',
      type: 'guideline',
      note: 'Malign plevral efüzyonda tuzak akciğer (trapped lung) yönetimi, kalıcı tünelli plevral kateter (IPC) ve talk plörodez kararları.',
    },
    {
      citation:
        'Balik M, Plasil P, Waldauf P, et al. Ultrasound estimation of volume of pleural fluid in mechanically ventilated patients. Intensive Care Med. 2006;32(2):318-321 & Light RW. Pleural effusion. N Engl J Med. 2002;346(25):1971-1977.',
      type: 'trial',
      note: 'Yatak başı plevral USG Balik hacim formülü (20 × mm) ve Light kriterleri ile diüretik sonrası albümin gradiyenti düzeltmesi.',
    },
    {
      citation:
        'Lv Y, Han G, Fan D. Hepatic Hydrothorax. Ann Hepatol. 2018;17(1):33-46 & American College of Surgeons ATLS (10th Ed.) — Massive Hemothorax Management.',
      type: 'guideline',
      note: 'Hepatik hidrotoraksta tüp torakostominin yüksek mortalitesi nedeniyle kaçınılması ve masif hemotoraksta > 1.500 mL / > 200 mL/sa acil torakotomi eşikleri.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Pleural Effusion, Empyema, Hemothorax, Chylothorax & Thoracic Anesthesia.',
      type: 'textbook',
      note: 'Plevral efüzyonların solunum mekaniği, preoperatif drenaj endikasyonları, pozisyonlama, şilotoraksta ilaç farmakokinetiği ve perioperatif yönetim.',
    },
  ],
};
