import { ComorbidityDefinition } from '../../types/comorbidities';

export const adrenalInsufficiency: ComorbidityDefinition = {
  id: 'adrenal-insufficiency',
  name: 'Adrenal Yetmezlik, Addison Hastalığı & HPA Ekseni Baskılanması (Stres Doz Hidrokortizon · Refrakter Şok · ↑K⁺/↓Na⁺/↓KŞ & Etomidat Yasağı)',
  englishName: 'Adrenal Insufficiency, Addison Disease & HPA Axis Suppression',
  shortCode: 'Adrenal Yetmezlik',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  secondaryCategories: ['kardiyovaskuler', 'renal_elektrolit'],
  aliases: [
    'Adrenal Insufficiency',
    'Adrenal Yetmezlik',
    'Addison Hastalığı',
    'Addison Disease',
    'Sürrenal Yetmezlik',
    'HPA Baskılanması',
    'HPA Axis Suppression',
    'Stres Doz Steroid',
    'Stress Dose Steroid',
    'Hidrokortizon',
    'Fludrokortizon',
    'Adrenal Kriz',
    'Konjenital Adrenal Hiperplazi',
    'KAH',
    'Hipofizit',
    'Schmidt Sendromu',
    'Sheehan Sendromu',
  ],
  tags: [
    {
      label: 'Stres Doz IV Hidrokortizon ZORUNLU (Majör Cerrahi: 100 mg İndüksiyon + 200 mg/24 sa İnfüzyon veya 50 mg/6 sa!)',
      tone: 'rose',
    },
    {
      label: 'Vazopresöre Dirençli Şok (Permisif Katekolamin Etki Kaybı!) → Kortizol Sonucunu Beklemeden 100 mg IV Hidrokortizon!',
      tone: 'amber',
    },
    {
      label: 'Etomidat KESİN YASAK (11β-Hidroksilaz Blokajı!) · Primerde ↑K⁺/↓Na⁺/NAGMA (Süksinilkolin Dikkat!) · ↓KŞ & Hızlı ↑Na⁺ (ODS!)',
      tone: 'indigo',
    },
    {
      label: 'Deksametazon Mineralokortikoid İçermez (Addison’da Tek Başına Yetersiz!) · Prednizolon ≥ 5 mg/gün ≥ 4 Hafta = HPA Riski!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'AAGBI/RCP/SfE 2020 Glucocorticoid Guideline · ESE/ES 2024 · Bornstein JCEM 2016 · Stoelting’s 8e',
  summary:
    'Primer (Addison hastalığı, bilateral adrenalektomi, KAH — glukokortikoid + mineralokortikoid eksikliği), sekonder (hipofiz/hipotalamus hastalığı, ICI hipofiziti) veya tersiyer (ekzojen steroid ≥ 5 mg/gün prednizolon eşdeğeri ≥ 4 hafta ile HPA ekseni baskılanması) adrenal yetmezlikte cerrahi stres sırasında kortizol artışı gelişmediğinden vazopresöre dirençli ölümcül adrenal kriz, hipovolemi, hiponatremi, hipoglisemi ve primer tipte hiperkalemik metabolik asidoz ortaya çıkar. Perioperatif güvenlik; cerrahi büyüklüğe uygun stres doz IV Hidrokortizon protokolüne (AAGBI/RCP/SfE 2020), Etomidat’tan kesin kaçınmaya, izotonik sıvı/elektrolit/glisemi dengesine, steroid sonrası hızlı Na⁺ yükselmesi (ODS) takibine ve açıklanamayan şokta beklemeden 100 mg IV Hidrokortizon uygulamasına dayanır.',
  redFlagBanner: {
    title: 'Adrenal Yetmezlik, Addison ve HPA Baskılanmasında 5 Kritik Perioperatif Kural',
    message:
      '1) Stres doz IV Hidrokortizon (AAGBI/RCP/SfE 2020): Primer/sekonder adrenal yetmezliği olanlarda veya son 3–12 ayda ≥ 4 hafta süreyle ≥ 5 mg/gün prednizolon eşdeğeri sistemik (ya da yüksek doz inhale/topikal/eklem içi + CYP3A4 inhibitörü!) steroid alanlarda HPA ekseni baskılı kabul edilir — majör cerrahide indüksiyonda 100 mg IV Hidrokortizon + hemen ardından 200 mg/24 sa sürekli IV infüzyon (veya 50 mg IV/IM 6 saatte bir) uygulanır! 2) Vazopresöre dirençli şokta kortizol sonucunu BEKLEME: Kortizol, vasküler düz kas ve miyokardın α₁/β₁ katekolamin reseptör duyarlılığı (permisif etki) için şarttır — sıvı ve artan Noradrenalin/Fenilefrin dozlarına yanıtsız intraoperatif/postoperatif şokta tanı kesinleşmeden derhal 100 mg IV Hidrokortizon + hızlı izotonik kristaloid başla! 3) Etomidat KESİN YASAK ve Deksametazon mineralokortikoid içermez: Tek bir Etomidat indüksiyon dozu bile adrenal 11β-hidroksilazı 24–72 saat bloke ederek sessiz adrenal yetmezliği fulminan krize sokar! Ayrıca PONV için verilen Deksametazon’un mineralokortikoid aktivitesi SIFIRDIR; primer Addison hastasında tek başına Deksametazon tuz kaybı ve hiperkalemiyi önlemez — mutlaka Hidrokortizon kullan! 4) Primer vs Sekonder/Tersiyer elektrolit ayrımı ve hızlı Na⁺ düzeltme (ODS!) tuzağı: Primer (Addison) yetmezlikte aldosteron eksikliğiyle hipovolemi, hiponatremi, HİPERKALEMİ (K⁺ ≥ 5,5 ise Süksinilkolin ✕!) ve normal anyon açıklı metabolik asidoz (NAGMA) görülür; sekonder/tersiyer tipte aldosteron korunduğundan K⁺ normaldir ancak ADH baskılanamadığı için derin hiponatremi gelişir — her iki tipte de IV Hidrokortizon verildikten sonra ADH hızla baskılanıp yoğun serbest su diüreziyle serum Na⁺ saatler içinde tehlikeli hızda (> 8 mEq/L/24 sa → ozmotik demiyelinizasyon / ODS!) fırlayabilir; Na⁺ düzeyini 2–4 saatte bir izle! 5) Hipoglisemi, kombinasyon endokrinopatileri (Schmidt / ICI) ve Levotiroksin sırası: Açlıkta glukoneogenez bozulduğundan sessiz ağır hipoglisemi gelişebilir (saatlik KŞ!). Otoimmün Addison (APS-2 / Schmidt) veya ICI hipofizitinde eş zamanlı hipotiroidi sıktır — gizli adrenal yetmezlik dışlanmadan tek başına Levotiroksin başlatmak kortizol klirensini artırıp akut adrenal kriz tetikler (önce daima Hidrokortizon!).',
  },
  cockpitHighlights: [
    {
      label: 'Stres Doz Hidrokortizon',
      value: '100 mg IV + 200 mg/24 sa',
      detail: 'AAGBI 2020: Majör cerrahide 100 mg indüksiyon + 200 mg/24 sa IV infüzyon (veya 50 mg/6 sa) · Deksametazon tek başına ✕!',
      tone: 'rose',
    },
    {
      label: 'Etomidat & Refrakter Şok',
      value: 'Etomidat ✕ · 100 mg Kurtarma',
      detail: 'Etomidat 11β-hidroksilazı 24–72 sa kilitler! Noradrenaline dirençli şokta kan tahlili beklemeden 100 mg IV Hidrokortizon!',
      tone: 'amber',
    },
    {
      label: '↑K⁺ · ↓Na⁺ (ODS!) · ↓KŞ',
      value: '2–4 Sa Na⁺ · Saatlik KŞ',
      detail: 'Primerde ↑K⁺ (Süksinilkolin ✕!) + NAGMA · Hidrokortizon sonrası ani su diüreziyle hızlı ↑Na⁺ (> 8 mEq/L/24 sa = ODS!) riski!',
      tone: 'indigo',
    },
    {
      label: 'HPA Risk Eşiği & ICI',
      value: '≥ 5 mg Prednizolon ≥ 4 Hf',
      detail: 'Kronik oral/yüksek doz inhale (Flutikazon + Ritonavir/Azol!) ve anti-CTLA-4/PD-1 ICI hipofiziti hastalarını atlama!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Primer (Addison), Sekonder (Hipofizer) ve Tersiyer (İyatrojenik HPA) Ayrımı: Primer adrenal yetmezlik (otoimmün adrenalit [%80+], tüberküloz, bilateral adrenalektomi, hemoraji/Waterhouse–Friderichsen, metastaz, KAH/21-hidroksilaz eksikliği) hem kortizol hem aldosteron kaybına yol açar → belirgin hipovolemi, hiponatremi, hiperkalemi, NAGMA ve yüksek ACTH/MSH kaynaklı hiperpigmentasyon. Sekonder (hipofiz adenomu/cerrahisi, Sheehan sendromu, anti-CTLA-4/PD-1 ICI hipofiziti) ve en sık gördüğümüz tersiyer tip (kronik ekzojen steroid) ise RAAS-aldosteron eksenini korur; dolayısıyla hiperkalemi ve hiperpigmentasyon görülmez, ancak kortizolün ADH üzerindeki freni kalktığı için SIADH benzeri ciddi hiponatremi ve hipoglisemi gelişir.',
    'Vasküler Katekolamin Permisif Etkisi ve Refrakter Şok Mekaniği: Fizyolojik kortizol düzeyi vasküler düz kasta α₁-adrenerjik reseptör sentezi/duyarlılığı, NO sentaz baskılanması ve kapiller endotel bütünlüğü için zorunludur. Cerrahi stres normal bireyde günlük kortizol üretimini 10–20 mg’dan 75–150 mg/gün düzeyine çıkarır; bu yanıt gelişmezse miyokard kontraktilitesi azalır, derin vazopleji oluşur ve hasta yüksek doz Noradrenalin/Adrenaline dahi yanıt vermez (IV Hidrokortizon verildikten 1–4 saat içinde vazopresör yanıtı belirgin düzelir!).',
    'Glukokortikoid – Mineralokortikoid Eşdeğerliği & İlaç Etkileşimleri: Yaklaşık 40 mg Hidrokortizon, 0,1 mg Fludrokortizon’a eşdeğer mineralokortikoid etki sağlar; bu nedenle stres doz IV Hidrokortizon (≥ 50–100 mg/gün) alan Addison hastasında geçici olarak ek Fludrokortizon gerekmez. Buna karşılık Metilprednizolon’un mineralokortikoid etkisi çok zayıf, Deksametazon’un ise SIFIRDIR. Ayrıca CYP3A4 indükleyicileri (Rifampisin, Fenitoin, Karbamazepin, Fenobarbital) kortizol yıkımını hızlandırarak krizi tetikleyebilir; tam tersine güçlü CYP3A4 inhibitörleri (Ritonavir, İtrakonazol, Ketokonazol) inhale Flutikazon/Budesonid ile birleştiğinde şiddetli HPA baskılanması yaratır.',
    'Cerrahi Stres Düzeyine Göre Hormonal Gereksinim ve Post-Steroid Serbest Su Diürezi: Sürekli IV Hidrokortizon infüzyonu (200 mg/24 sa), aralıklı boluslara kıyasla fizyolojik stres kortizol profilini daha kararlı taklit eder ve hiperglisemi dalgalanmalarını azaltır. Kronik hiponatremik adrenal yetmezlikte Hidrokortizon başlanmasıyla uygunsuz ADH salımı aniden kesilerek bol dilüe idrar (akuarez) başlar; serum Na⁺ hızla yükselirse ozmotik demiyelinizasyon sendromu (ODS) önlenmek üzere %5 Dekstroz veya DDAVP ile frenleme gerekebilir.',
  ],
  severityClassification: {
    title: 'Adrenal Yetmezlik / HPA Baskılanması Cerrahi Stres Steroid Protokolü (AAGBI / RCP / SfE 2020)',
    rows: [
      {
        stage: 'Grup 1 — Minör Cerrahi / Yüzeyel İşlem (Lokal Anestezi · Diş · Cilt Biyopsisi · Basit Endoskopi)',
        criteria:
          'Düşük cerrahi stres; oral alım hemen devam edecek (Addison, sekonder AI veya Prednizolon ≥ 5 mg/gün ≥ 4 hafta).',
        anestheticImplication:
          'ORAL SABAH DOZUNA EK 1 SAAT ÖNCE EKSTRA ORAL DOZ (veya günlük dozun 2 katı) ya da işlem başlangıcında 100 mg IV/IM Hidrokortizon; 24 sa çift oral dozla izle.',
      },
      {
        stage: 'Grup 2 — Orta Büyüklükte Cerrahi (İnguinal Herni · Artroskopi · Lap. Kolesistektomi · Histerektomi)',
        criteria:
          'Genel veya rejyonal anestezi gerektiren orta cerrahi stres; ilk 12–24 saatte oral alım kesintisi veya bulantı riski.',
        anestheticImplication:
          'İNDÜKSİYONDA 100 mg IV HİDROKORTİZON → hemen 200 mg/24 sa sürekli IV infüzyon (veya 50 mg IV/IM 6 saatte bir) × 24 sa; oral başlayınca 48 sa çift oral doz!',
      },
      {
        stage: 'Grup 3 — Majör Cerrahi / Doğum / Sezaryen (Toraks · Kardiyak · Majör Abdominal · Kraniyotomi · Travma)',
        criteria:
          'Yüksek stres, büyük sıvı kayması, yoğun bakım veya uzamış NPO; aktif doğum eylemi ve sezaryen dahil.',
        anestheticImplication:
          'İNDÜKSİYONDA (VEYA AKTİF DOĞUM BAŞLANGICINDA) 100 mg IV HİDROKORTİZON → 200 mg/24 sa sürekli IV infüzyon (tercih!) veya 50 mg IV/IM 6 sa; stabil & oral alınca 48 sa–1 hafta çift doz!',
      },
      {
        stage: 'Grup 4 — Akut Adrenal Kriz / Dekompanse Addison (Şok · Na⁺ < 125 · K⁺ > 5,5 · KŞ < 60 · Ateş · Sepsis)',
        criteria:
          'Vazopresöre dirençli hipotansiyon, şiddetli hipovolemi, kusma, konfüzyon, hiperkalemi veya hipoglisemi.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ KESİN ERTELE! Acil vakada hemen 100 mg IV Hidrokortizon + 200 mg/24 sa infüzyon, 1–2 L %0,9 SF/dengeli kristaloid, IV Dekstroz ve ↑K⁺/şok stabilizasyonu!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'HPA Riskini Doğru Tanı ve Cerrahiye Göre IV Hidrokortizon Protokolünü Eksiksiz Uygula',
      content:
        'Yalnızca bilinen Addison hastalarında değil; hipofiz cerrahisi/radyoterapisi geçirenlerde, ICI (nivolumab/pembrolizumab/ipilimumab) alan onkoloji hastalarında, KAH hastalarında ve son 3–12 ayda ≥ 4 hafta süreyle ≥ 5 mg/gün prednizolon eşdeğeri (Hidrokortizon ≥ 20 mg, Metilprednizolon ≥ 4 mg, Deksametazon ≥ 0,5–0,75 mg) ya da yüksek doz inhale Flutikazon (+ CYP3A4 inhibitörü!) kullananlarda HPA baskılanması varsayılır. Majör ve orta cerrahide indüksiyonda 100 mg IV Hidrokortizon + hemen ardından 200 mg/24 sa sürekli IV infüzyon (veya 50 mg/6 sa IV/IM) uygula; hastanın oral sabah dozunu da (alabiliyorsa) atlama!',
    },
    {
      number: 2,
      title: 'Etomidat’ı Yasakla; Primer Addison’da Tek Başına Deksametazon’a Güvenme',
      content:
        'Etomidat adrenal 11β-hidroksilazı saatlerce (24–72 sa) güçlü biçimde bloke eder — adrenal yetmezlikte veya şüpheli HPA baskılanmasında tek indüksiyon dozu dahi kesin kontrendikedir! Deksametazon’un ise mineralokortikoid aktivitesi yoktur; PONV profilaksisi için 4–8 mg Deksametazon verilmiş olması Addison hastasında stres doz Hidrokortizon yerine ASLA geçmez (tuz kaybı, hipovolemi ve hiperkalemi gelişir!).',
    },
    {
      number: 3,
      title: 'İzotonik Sıvı, Hiperkalemi (Süksinilkolin Uyarısı!), Hipoglisemi ve Post-Steroid Hızlı Na⁺ Artışını Yönet',
      content:
        'Primer adrenal yetmezlikte derin hipovolemi, ↓Na⁺, ↑K⁺ ve NAGMA bulunduğundan ameliyat öncesi izotonik kristaloidlerle volüm açığı kapatılır; K⁺ ≥ 5,5 mEq/L veya EKG değişikliği varsa Süksinilkolin kesinlikle kullanılmaz! Açlık ve stres sırasında ağır hipoglisemi gelişebileceğinden 1–2 saatlik KŞ takibi ve gerekirse %5–10 Dekstroz desteği sağlanır. Kronik hiponatremide (Na⁺ < 125–130) IV Hidrokortizon başladıktan sonra ADH baskılanmasına bağlı ani su diüreziyle serum Na⁺’un 24 saatte > 6–8 mEq/L yükselmesini (ODS!) önlemek için 2–4 saatte bir Na⁺ ve saatlik idrar çıkışı yakından izlenir.',
    },
    {
      number: 4,
      title: 'Hemodinamik Kırılganlıkta İndüksiyonu Nazik Titre Et ve Vazopresöre Dirençli Şokta Derhal 100 mg IV Ver',
      content:
        'Hipovolemi ve azalmış vasküler katekolamin yanıtı nedeniyle Propofol bolusu veya yüksek seviyeli spinal/epidural sempatik blok ani kardiyak kollaps yaratabilir — indüksiyon öncesi volüm yükle, küçük titre Propofol + Fentanil/Remifentanil veya Ketamin tercih et ve majör vakada erken invaziv arteriyel monitörizasyon kur. İntraoperatif/postoperatif sıvı ve vazopresörlere dirençli hipotansiyonda (önceden tanı olmasa bile!) adrenal kriz düşünülerek kan kortizol sonucu beklenmeden derhal 100 mg IV Hidrokortizon uygulanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & İntravasküler Volüm (Vazopleji / Hipovolemi Koruması)',
      direction: 'stable',
      target: 'OAB ≥ 65–70 mmHg · İzotonik Kristaloid Resüsitasyonu · Erken IV Hidrokortizon!',
      rationale:
        'Kortizol eksikliğinde vasküler α₁/β₁ yanıtı çöker; yeterli Hidrokortizon ve izotonik sıvı sağlanmadan vazopresör direnci kırılamaz.',
    },
    {
      parameter: 'Elektrolitler (↑K⁺ · ↓Na⁺ / ODS Hızı) & Asit-Baz',
      direction: 'stable',
      target: 'K⁺ < 5,0–5,2 mEq/L · Na⁺ Artışı ≤ 6–8 mEq/L / 24 sa (2–4 Sa Kontrol!) · Hipotonik Sıvı ✕',
      rationale:
        'Primer Addison’da hiperkalemik aritmi; her iki tipte de Hidrokortizon sonrası ani ADH baskılanmasıyla hızlı Na⁺ yükselmesi (ODS) riski vardır.',
    },
    {
      parameter: 'Kan Şekeri & Nöromusküler Derlenme',
      direction: 'stable',
      target: 'KŞ 100–180 mg/dL (Hipoglisemi Taraması 1–2 Sa!) · Kantitatif TOF ≥ 0,90–0,95',
      rationale:
        'Kortizol eksikliği glukoneogenezi bozarak sessiz hipoglisemi yapar; elektrolit bozukluğu ve halsizlik/miyopati rezidüel bloğu ağırlaştırabilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Etomidat (Tek İndüksiyon Dozu Dahil!)',
        detail:
          'Adrenal 11β-hidroksilazı güçlü biçimde inhibe ederek 24–72 saat kortizol sentezini kilitler; kısmi veya tanısız adrenal yetmezlikte fulminan adrenal kriz ve refrakter şok tetikler.',
        alternative: 'Hemodinamik kırılganlıkta Ketamin veya küçük titre Propofol + Fentanil/Remifentanil + erken vazopresör/Hidrokortizon.',
      },
      {
        agent: 'Primer Addison’da Tek Başına Deksametazon ile Stres Kapsamı & Hipotonik Sıvılar (%0,45 NaCl / Saf %5 Dekstroz)',
        detail:
          'Deksametazon’un mineralokortikoid etkisi sıfırdır (tuz kaybı ve hiperkalemiyi önlemez); hipotonik sıvılar mevcut hiponatremiyi derinleştirerek beyin ödemi/nöbet yapar.',
        alternative: 'IV Hidrokortizon (100 mg + 200 mg/24 sa) ve %0,9 SF / dengeli izotonik kristaloidler (hipoglisemide izotonik sıvıya dekstroz ekle).',
      },
      {
        agent: 'Hiperkalemide (K⁺ ≥ 5,5 mEq/L veya EKG Değişikliğinde) Süksinilkolin',
        detail:
          'Addison’da aldosteron eksikliğiyle oluşan hiperkalemi zemininde Süksinilkolin ek +0,5–1,0 mEq/L K⁺ artışıyla VF/asistoli tetikleyebilir.',
        alternative: 'Roküronyum (+ Sugammadeks) veya Sisatrakuryum.',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Seviyeli Nöraksiyel Blok (Spinal / Torasik Epidural) & Hızlı Propofol Bolusu',
        detail:
          'Gizli hipovolemi ve azalmış sempatik katekolamin duyarlılığı nedeniyle ani vazodilatasyon derin hipotansiyon ve bradikardi oluşturur.',
        alternative: 'Önce IV Hidrokortizon + izotonik volüm yüklemesi, ardından titre epidural/düşük doz spinal veya kontrollü genel anestezi.',
      },
      {
        agent: 'CYP3A4 İndükleyicileri (Rifampisin, Fenitoin, Karbamazepin) & Levotiroksin (Tek Başına!)',
        detail:
          'CYP3A4 indükleyicileri kortizol yıkımını hızlandırarak stres doz gereksinimini artırır; kombine hipotiroidi + AI’de (Schmidt/hipofizit) Hidrokortizon öncesi Levotiroksin başlanması akut adrenal kriz tetikler.',
        alternative: 'Rifampisin/antiepileptik alanlarda stres dozunu yakından izle/artır; miksödem/hipotiroidide T4’ten ÖNCE mutlaka 100 mg IV Hidrokortizon ver.',
      },
    ],
    preferred: [
      {
        agent: 'IV Hidrokortizon (100 mg İndüksiyon + 200 mg/24 sa Sürekli İnfüzyon) + İzotonik Kristaloidler',
        detail:
          'Hem glukokortikoid hem yeterli mineralokortikoid aktivite sağlar; sürekli infüzyon dalgalanmayı ve hiperglisemiyi en aza indirir.',
      },
      {
        agent: 'Titre Propofol veya Ketamin + Remifentanil/Fentanil + Sevofluran + Roküronyum/Sugammadeks',
        detail:
          'Adrenal steroidogenezi baskılamadan hemodinamik stabilite ve öngörülebilir derlenme sunar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Oral Glukokortikoidler (Hidrokortizon, Prednizolon, Metilprednizolon, Deksametazon)',
        action: 'stress_dose',
        actionLabel: 'Sabah Dozunu Al + Cerrahiye Göre Ek Stres Doz IV Hidrokortizon Uygula!',
        timing: 'Majör/orta cerrahide indüksiyonda 100 mg IV → 200 mg/24 sa sürekli infüzyon (veya 50 mg/6 sa IV/IM)',
        rationale:
          'Cerrahi stres kortizol gereksinimini 5–10 kat artırır; sabah oral dozu tek başına majör cerrahide kesinlikle yetersizdir.',
      },
      {
        drugClass: 'Fludrokortizon (Primer Addison & Tuz Kaybeden KAH)',
        action: 'individualize',
        actionLabel: 'Ameliyat Sabahı Al · IV Hidrokortizon ≥ 50 mg/gün İken Ek Mineralokortikoid Gerekmez',
        timing: 'Hidrokortizon dozu < 50 mg/gün düzeyine inip oral alım başlayınca Fludrokortizon’u yeniden başlat',
        rationale:
          'Stres doz IV Hidrokortizon (≥ 50–100 mg/gün) yeterli mineralokortikoid etkiyi kendisi sağlar.',
      },
      {
        drugClass: 'Eşlik Eden Endokrin Tedaviler (Levotiroksin, İnsülin, DDAVP / Hipofiz Hormonları)',
        action: 'continue',
        actionLabel: 'Levotiroksin & DDAVP Devam (Hidrokortizon Güvencesiyle!) · İnsülin Hipoglisemiye Göre Titre',
        timing: 'Hidrokortizon daima Levotiroksin’den önce güvenceye alınır; KŞ 1–2 saatte bir ölçülür',
        rationale:
          'APS-2 (Schmidt) ve hipofiz yetmezliğinde çoklu hormon eksiklikleri birlikte seyreder; hipoglisemi ve DI/SIADH eş zamanlı izlenmelidir.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Dekompanse Adrenal Yetmezlik / Adrenal Kriz (Hipotansiyon, Na⁺ < 125–128 mEq/L, K⁺ > 5,5 mEq/L, KŞ < 70 mg/dL, Aktif Enfeksiyon/Kusma veya Stres Steroidi Başlanmamış Hasta)',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Önce IV Hidrokortizon + Sıvı/Elektrolit/Glisemi Stabilizasyonu',
      detail:
        'Dekompanse hastada anestezi indüksiyonu ölümcül refrakter şok, hiperkalemik arrest ve hipoglisemik koma yaratır.',
    },
    {
      condition: 'Stabil Adrenal Yetmezlik veya Kronik Steroid Kullanıcısı (Övolemik, Na⁺/K⁺/KŞ Normal, AAGBI 2020 Stres Doz IV Hidrokortizon Planı Hazır)',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (100 mg IV İndüksiyon + 200 mg/24 sa İnfüzyon · Etomidat ✕)',
      detail:
        'Uygun stres doz Hidrokortizon ve elektrolit/KŞ takibiyle tüm elektif cerrahiler güvenle yapılabilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'HPA Risk & Etiyoloji Sorgulaması: Primer (Addison, bilateral adrenalektomi, KAH) vs sekonder (hipofiz adenomu/cerrahisi/radyoterapisi, ICI immünoterapi!) vs tersiyer (son 12 ayda ≥ 4 hafta ≥ 5 mg/gün prednizolon, yüksek doz inhale Flutikazon + Ritonavir/Azol, tekrarlayan eklem içi/epidural steroid enjeksiyonları!) taranır. Ortostatik hipotansiyon, baş dönmesi, bulantı, tuz aşerme, hiperpigmentasyon ve eşlik eden otoimmün hastalıklar (hipotiroidi, Tip 1 DM!) değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Serum Na⁺, K⁺, Cl⁻, HCO₃⁻/venöz kan gazı (NAGMA!), üre/kreatinin (prerenal azotemi!), açlık kan şekeri, tam kan (eozinofili/lenfositoz/anemi!), 12-derivasyon EKG (hiperkalemi T/QRS değişiklikleri!). Primer/hipofiz hastalarında TSH/serbest T4 gözden geçirilir. Tanısız şüpheli vakada (tedaviyi GECİKTİRMEDEN!) sabah bazal kortizol + ACTH kan örneği alınabilir.',
      ],
      optimizationAndConsults: [
        'Elektif vakalar günün ilk sırasına alınır (uzamış açlık ve hipoglisemi/dehidratasyonu önlemek için!). Endokrinoloji ile postoperatif Hidrokortizon azaltım (taper) şeması ve primer tipte Fludrokortizon dönüş zamanı belgelenir; ameliyat öncesi volüm ve elektrolit (K⁺ < 5,0, Na⁺ güvenli aralık!) açığı kapatılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hemodinami Koruyan Genel veya Kontrollü Rejyonal Anestezi: Etomidat kesinlikle dışlanır. Propofol (yavaş titre) veya Ketamin + Remifentanil/Fentanil + Sevofluran güvenlidir. Uygun ekstremite cerrahisinde periferik sinir blokları stres yanıtını azaltarak avantaj sağlar; nöraksiyel bloklarda ise önce mutlaka Hidrokortizon + izotonik volüm yüklemesi yapılır.',
      ],
      monitoringAndAccess: [
        'Geniş Periferik IV Erişim, Majör Cerrahide veya Labil/Primer Addison’da İnvaziv Arteriyel Hat (anlık KB + seri Na⁺/K⁺/KŞ/AKG!), 5-Derivasyon EKG (K⁺ takibi!), Kantitatif TOF ve Saatlik İdrar Çıkışı (özellikle hiponatremik hastada post-steroid ani su diürezi takibi!).',
      ],
      airwayManagement: [
        'Standart Hava Yolu + Hiperkalemide Süksinilkolinsiz RSI: Addison’a özgü anatomik zor hava yolu beklenmez; ancak K⁺ ≥ 5,5 mEq/L veya şüpheli hiperkalemi varsa hızlı seri indüksiyonda Süksinilkolin yerine Roküronyum (1,2 mg/kg) seçilir.',
      ],
      inductionAndMaintenance: [
        'İndüksiyonda 100 mg IV Hidrokortizon + Sürekli 200 mg/24 sa İnfüzyon: İndüksiyonla eş zamanlı 100 mg IV Hidrokortizon uygulanır ve majör/orta vakada derhal 200 mg/24 sa sürekli infüzyon (veya 50 mg IV/IM 6 saatte bir) başlatılır. Derin hipotansiyonda ek vazopresör (Noradrenalin) titrasyonuna geçilir; KŞ 1–2 saatte bir ölçülür (hiperglisemi > 180 ise insülin, hipoglisemi < 70 ise IV Dekstroz!).',
      ],
      ventilationFluidPosition: [
        'İzotonik Kristaloid (Hipotonik ✕!) & Hızlı Na⁺ Freni: Primer Addison’da %0,9 SF veya dengeli izotonik kristaloidlerle volüm korunur (hiperkalemide potasyumsuz %0,9 SF veya düşük K⁺ dengeli sıvı seçilir). Başlangıç Na⁺ < 125–130 mEq/L olan hastada Hidrokortizon sonrası idrar çıkışı > 100–150 mL/sa olup Na⁺ hızla yükseliyorsa 2–4 saatlik Na⁺ izlemi ve gerekirse %5 Dekstroz/DDAVP frenlemesi yapılır.',
      ],
      emergenceAndExtubation: [
        'Tam NMB Dönüşü (TOF ≥ 0,90–0,95) & Bulantı/Kusma (PONV) Koruması: Postoperatif kusma oral steroid alımını imkânsız kılıp doğrudan adrenal krize yol açacağından agresif çoklu PONV profilaksisi (Ondansetron + Droperidol/Propofol TIVA — Deksametazon verilse bile Hidrokortizon infüzyonunun kesilmeyeceği unutulmaz!) uygulanır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'İlk 24–72 Saatte Adrenal Kriz, Elektrolit (Na⁺/K⁺) ve KŞ İzlemi: Majör cerrahi sonrası PACU/HDU veya YBÜ’de hemodinami, saatlik idrar, 2–4 saatlik Na⁺ (başlangıçta hiponatremikse!) ve 4–6 saatlik KŞ izlenir. Açıklanamayan ateş, karın ağrısı, bulantı-kusma, konfüzyon veya ortostatik/refrakter hipotansiyon acil adrenal kriz alarmıdır!',
      ],
      analgesiaStrategy: [
        'Multimodal Analjezi & Stres Yanıtını Sınırlama: Yetersiz ağrı kontrolü stres yanıtını ve kortizol ihtiyacını artırır — Parasetamol, rejyonal bloklar ve titre opioidler kullanılır; primer Addison’da hipovolemi/hiperkalemi/ABH riski nedeniyle NSAİİ’lerden (özellikle K⁺ yüksek veya hipovolemikse) kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Oral Steroide Güvenli Geçiş & “Hasta Gün Kuralı” (Sick-Day Rules): Hasta bulantısız biçimde oral alımı tamamen tolere edene dek IV/IM Hidrokortizon ASLA kesilmez! Oral başlandıktan sonra majör cerrahide 48 saat–1 hafta, orta cerrahide 48 saat çift oral doz (örn. sabah 40 mg + öğle 20 mg + akşam 20 mg veya endokrinoloji şeması) verilip bazale inilir; Hidrokortizon < 50 mg/gün olduğunda primer Addison hastasında Fludrokortizon yeniden başlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'adrenal-insufficiency-pearls',
      title: 'Adrenal Yetmezlik & HPA Stres Steroidinde 4 Kritik Ameliyathane İncisi',
      badge: 'AAGBI 2020 · Endokrin',
      tone: 'indigo',
      items: [
        '1. “Gizli” HPA Baskılanması Kaynakları: Yalnızca oral tabletleri değil; yüksek doz inhale Flutikazon/Budesonid (özellikle Ritonavir, Kobisistat veya Azol antifungallerle!), son 3 ayda tekrarlayan eklem içi/epidural steroid enjeksiyonlarını, güçlü topikal steroidleri ve anti-CTLA-4/PD-1 kanser immünoterapisi (ICI hipofiziti!) öyküsünü mutlaka sorgula!',
        '2. 200 mg/24 sa Sürekli İnfüzyon Neden Bolustan Üstündür? AAGBI/RCP/SfE 2020 kılavuzu, majör cerrahide 100 mg IV indüksiyon bolusunun ardından 200 mg/24 sa sürekli IV Hidrokortizon infüzyonunu aralıklı 50 mg/6 sa boluslara tercih eder — çünkü pikler arası kortizol çukurlarını (gece hipotansiyon/kriz riskini) ve hiperglisemi sıçramalarını belirgin azaltır.',
        '3. Deksametazon = 0 Mineralokortikoid! PONV için verilen 4–8 mg Deksametazon, sekonder/tersiyer HPA hastasında glukokortikoid katkı sağlasa da primer Addison hastasında aldosteron eksikliğini HİÇ karşılamaz; primer tipte daima Hidrokortizon kullan!',
        '4. Hidrokortizon Sonrası Hızlı Na⁺ Fırlaması (ODS Tuzağı!): Derin kronik hiponatremisi (Na⁺ < 120–125) olan adrenal yetmezlik hastasına IV Hidrokortizon verildiğinde uygunsuz ADH aniden kesilir ve hasta saatte 300–500 mL dilüe idrar çıkararak Na⁺’u hızla yükseltebilir — 2–4 saatte bir Na⁺ ölç, artış 24 saatte 6–8 mEq/L’yi aşmaya yönelirse %5 Dekstroz veya 1–2 µg IV DDAVP ile frenle!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif / Postoperatif Akut Adrenal Kriz (Vazopresöre Dirençli Şok · Hipoglisemi · Hiperkalemi)',
    subtitle: 'Tanı veya Kortizol Sonucu Beklemeden İlk 60 Saniyede 100 mg IV Hidrokortizon + Hızlı İzotonik Kristaloid!',
    triggers: [
      'Tanısız Addison / ICI hipofiziti / kronik steroid kullanıcısında stres doz Hidrokortizon verilmemesi',
      'Etomidat uygulanması, postoperatif kusma ile oral steroidin kesilmesi, enfeksiyon/sepsis veya gizli adrenal yetmezlikte tek başına Levotiroksin başlanması',
    ],
    recognition: [
      'Sıvı yüklemesine ve yükselen Noradrenalin/Fenilefrin/Adrenalin dozlarına dirençli şiddetli hipotansiyon ve vazoplejik şok',
      'Eşlik eden açıklanamayan hipoglisemi (KŞ < 60–70), hiponatremi, primer tipte hiperkalemi (sivri T / geniş QRS) + NAGMA, açıklanamayan ateş, bulantı/kusma veya uyanma gecikmesi',
    ],
    immediateSteps: [
      '1. DERHAL 100 mg IV HİDROKORTİZON BOLUS VER (serum kortizol/ACTH sonucunu ASLA bekleme — vakit varsa aynı anda 1 tüp kan al ama tedaviyi saniye geciktirme!); hemen ardından 200 mg/24 sa sürekli IV infüzyon (veya 50 mg IV 6 saatte bir) başlat.',
      '2. HIZLI İZOTONİK VOLÜM RESÜSİTASYONU: İlk 1 saatte 1.000 mL %0,9 SF (veya dengeli izotonik kristaloid; hipotonik sıvı ✕!), şok sürerse ek izotonik sıvı ve geçici Noradrenalin infüzyonu (Hidrokortizon sonrası katekolamin yanıtı 1–4 saatte toparlanır!).',
      '3. HİPOGLİSEMİ & HİPERKALEMİ KURTARMA: KŞ < 70 mg/dL ise derhal IV %10–20 Dekstroz bolus/infüzyon; primer tipte K⁺ ≥ 6,0 veya EKG değişikliği varsa IV Kalsiyum Glukonat/Klorür + İnsülin/Dekstroz uygula.',
      '4. TETİKLEYİCİYİ ARA & Na⁺ HIZINI FRENLE: Sepsis, kanama veya gizli hipotiroidiyi tara; başlangıçta ağır hiponatremi varsa Hidrokortizon sonrası ani su diürezinde Na⁺’u 2–4 saatte bir ölçerek ODS’yi önle!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=adrenal-crisis',
    portalEmergencyLabel: 'Adrenal Kriz Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Primer (Addison/KAH), sekonder (hipofiz/ICI) veya tersiyer (≥ 5 mg/gün prednizolon ≥ 4 hafta · yüksek doz inhale + CYP3A4 inhibitörü) HPA riski doğrulandı',
    'AAGBI 2020 stres doz planı hazırlandı: Majör/orta cerrahide indüksiyonda 100 mg IV Hidrokortizon + 200 mg/24 sa sürekli IV infüzyon (veya 50 mg/6 sa)',
    'Etomidat kesinlikle masadan çıkarıldı; primer Addison’da tek başına Deksametazon’a güvenilmedi',
    'Pre-op Na⁺, K⁺ (K⁺ ≥ 5,5 ise Süksinilkolin ✕!), KŞ (1–2 saatlik takip!) ve izotonik sıvı optimizasyonu sağlandı',
    'Kronik hiponatremide post-steroid ani su diürezi (2–4 saatlik Na⁺ / ODS koruması!) ve post-op oral alıma kadar IV Hidrokortizon devamı planlandı',
  ],
  contextualLinks: [
    {
      label: 'Adrenal Kriz Acil Protokolü (İlk 60 sn 100 mg IV Hidrokortizon · Refrakter Şok)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil',
    },
    {
      label: 'İntraoperatif Hipoglisemi Acil Protokolü (Açlık / Kortizol Eksikliği & Dekstroz Kurtarma)',
      href: '#arac=emergencies&sub=intraop-hypoglycemia',
      badge: 'Acil',
    },
    {
      label: 'Miksödem Koması Acil Protokolü (T4 Öncesi Mutlak 100 mg IV Hidrokortizon Kuralı!)',
      href: '#arac=emergencies&sub=myxedema-coma',
      badge: 'Acil',
    },
    {
      label: 'Cushing Sendromu & Hiperkortizolemi (Ekzojen HPA Baskılanması & Post-Rezeksiyon Kriz)',
      href: '#arac=comorbidities&sub=cushing-syndrome',
      badge: 'Endokrin',
    },
    {
      label: 'Akromegali & Hipofiz Tümörleri (Panhipopitüitarizm · Hipofiz Apopleksisi Acil 100 mg IV!)',
      href: '#arac=comorbidities&sub=acromegaly-and-pituitary-tumors',
      badge: 'Endokrin',
    },
    {
      label: 'Primer Hiperaldosteronizm — Conn Sendromu (Post-Adrenalektomi Hipoaldosteronizm)',
      href: '#arac=comorbidities&sub=primary-hyperaldosteronism',
      badge: 'Endokrin',
    },
    {
      label: 'Hipotiroidizm & Miksödem (APS-2 / Schmidt Sendromu & Önce Hidrokortizon Kuralı)',
      href: '#arac=comorbidities&sub=hypothyroidism',
      badge: 'Endokrin',
    },
    {
      label: 'Hiponatremi (ADH Baskılanması Sonrası Hızlı ↑Na⁺ & ODS Önleme Kuralları)',
      href: '#arac=comorbidities&sub=hyponatremia',
      badge: 'Elektrolit',
    },
    {
      label: 'Hiperkalemi (Primer Addison Aldosteron Eksikliği & Süksinilkolin Yasağı)',
      href: '#arac=comorbidities&sub=hyperkalemia',
      badge: 'Elektrolit',
    },
    {
      label: 'Metabolik Asidoz (Primer Addison NAGMA / Tip 4 RTA Benzeri Asidoz)',
      href: '#arac=comorbidities&sub=metabolic-acidosis',
      badge: 'Asit-Baz',
    },
    {
      label: 'Hidrokortizon Protokolü (AAGBI 2020: 100 mg IV + 200 mg/24 sa Sürekli İnfüzyon)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Adrenal Krizde Hidrokortizon Eşliğinde Vazopresör Desteği)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Ketamin Protokolü (Etomidat Yerine Hemodinami Koruyan İndüksiyon Seçeneği)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Woodcock T, Barker P, Daniel S, et al. Guidelines for the management of glucocorticoids during the peri-operative period for patients with adrenal insufficiency (Association of Anaesthetists, Royal College of Physicians and Society for Endocrinology UK). Anaesthesia. 2020;75(5):654–663.',
      type: 'guideline',
      note: 'Prednizolon ≥ 5 mg/gün ≥ 4 hafta HPA eşiği, majör/orta cerrahide 100 mg IV Hidrokortizon + 200 mg/24 sa sürekli infüzyon protokolü, doğum/sezaryen ve post-op oral çift doz şeması.',
    },
    {
      citation:
        'Beuschlein F, Else T, Bancos I, et al. European Society of Endocrinology and Endocrine Society Joint Clinical Guideline: Diagnosis and Therapy of Glucocorticoid-induced Adrenal Insufficiency. J Clin Endocrinol Metab. 2024;109(7):1657–1683 & Bornstein SR et al. Diagnosis and Treatment of Primary Adrenal Insufficiency: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2016;101(2):364–389.',
      type: 'guideline',
      note: 'Ekzojen HPA baskılanması, primer vs sekonder elektrolit farkları, ICI hipofiziti, Fludrokortizon dönüşü ve akut adrenal kriz kurtarma algoritması.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Adrenal Insufficiency & Perioperative Steroid Replacement.',
      type: 'textbook',
      note: 'Etomidat 11β-hidroksilaz blokajı, Deksametazon’un mineralokortikoid eksikliği, katekolamin permisif etkisi, post-steroid hızlı Na⁺ yükselmesi (ODS) ve Schmidt sendromu.',
    },
  ],
};
