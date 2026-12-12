import { ComorbidityDefinition } from '../../types/comorbidities';

export const eisenmengerSyndrome: ComorbidityDefinition = {
  id: 'eisenmenger-syndrome',
  name: 'Eisenmenger Sendromu',
  englishName: 'Eisenmenger Syndrome (ORPHA:97214) — Perioperative Fixed PAH, Right-to-Left Shunt & Multisystem Cyanotic Management',
  shortCode: 'Eisenmenger',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['solunum'],
  isOrphan: true,
  orphaCode: 'ORPHA:97214',
  aliases: [
    'Eisenmenger',
    'Eisenmenger Sendromu',
    'Eisenmenger Syndrome',
    'ORPHA:97214',
    'PAH-CHD',
    'Sabit Pulmoner Hipertansiyon',
    'Sağdan-Sola Şant',
    'Sekonder Eritrositoz',
    'Hiperviskozite',
    'BREATHE-5',
    'ACHD',
    'Öksüz Hastalık',
  ],
  tags: [
    { label: 'ORPHA:97214 · OrphanAnesthesia', tone: 'indigo' },
    { label: 'SVR YÜKSEK · PVR DÜŞÜK (1. Öncelik!)', tone: 'rose' },
    { label: 'Tek-Doz Spinal & PAC & Günübirlik YASAK', tone: 'amber' },
    { label: 'Gebelik mWHO IV (%30–50 Mortalite!)', tone: 'sky' },
  ],
  evidenceLevel: 'orphan_consensus',
  evidenceLabel: 'OrphanAnesthesia & ESC/ERS Kılavuzları · ORPHA:97214 · ESC ACHD 2020 · ESC/ERS 2022 · BREATHE-5',
  summary:
    'Eisenmenger sendromu (prevalans 1–9/1.000.000; PAH-CHD’nin en ileri formu), tedavi edilmemiş bir soldan-sağa şantın (en sık VSD, AVSD, PDA veya büyük ASD) geri dönüşümsüz pulmoner vasküler hastalık (PVR ≥ 5 WU) geliştirerek şantı kalıcı veya bidireksiyonel SAĞDAN-SOLA (R → L) çevirmesidir. Sadece kardiyopulmoner değil, kronik siyanoza bağlı multisistemik (sekonder eritrositoz, tromboz + kanama paradoksu, renal/hepatik/serebral tutulum) bir hastalıktır. Perioperatif mortalite çok yüksektir (%7–20+): elektif cerrahilerden kaçınılır; zorunlu cerrahilerde temel yaşam kuralı sistemik SVR’yi bazal düzeyde tutmak, PVR artışını engellemek, katı sıfır hava kabarcığı uygulamak ve PAH ilaçlarını asla kesmemektir.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — ASLA YAPMA',
    message:
      '1) SİSTEMİK HİPOTANSİYONA (SVR DÜŞÜŞÜNE) ASLA İZİN VERME — SVR düştüğü anda R → L şant saniyeler içinde fırlayarak %100 O₂’ye YANITSIZ ölümcül hipoksemi ve kardiyak arrest yapar (çözüm O₂ değil, VAZOPRESSİN / NORADRENALİN ile SVR’yi yükseltmektir!)! 2) TEK-DOZ SPİNAL, N₂O, GÜNÜBİRLİK CERRAHİ VE PULMONER ARTER KATETERİ (PAC — pulmoner arter rüptürü riski!) KESİNLİKLE YASAKTIR! 3) TÜM IV HATLARDA 0,2 µm HAVA FİLTRESİ / SIFIR HAVA KABARCIĞI! 4) RUTİN FLEBOTOMİ YAPMA (demir eksikliği & inme riski!) VE PAH İLAÇLARINI (Bosentan/Sildenafil/Prostasiklin) ASLA KESME! 5) ALTTA YATAN DEFEKTİN KAPATILMASI KESİN KONTRENDİKEDİR!',
  },
  cockpitHighlights: [
    {
      label: 'Mutlak 1. Öncelik: SVR / PVR Oranı',
      value: 'SVR YÜKSEK · PVR DÜŞÜK TUT',
      detail: 'Vazopressin (PVR’yi artırmaz!) veya Noradrenalin hazır; en küçük hipotansiyon R → L şantı fırlatır',
      tone: 'rose',
    },
    {
      label: 'Oksijenasyon & İndüksiyon Kinetiği',
      value: 'Bazal SpO₂ (%75–88) · IV Hızlı / İnh. Yavaş',
      detail: 'Hedef %100 değil hastanın BAZAL SpO₂’sidir; IV ilaçlar akciğeri atlayıp hızla etki eder (yavaş titre et!)',
      tone: 'sky',
    },
    {
      label: 'Hemostaz Paradoksu & Flebotomi',
      value: 'Hem Tromboz Hem Kanama · Hct > %55 Sitrat!',
      detail: 'Rutin flebotomi YASAK! Hct > %55’te sitrat tüp ayarı gerekir; erken kan grubu/antikor taraması şart',
      tone: 'amber',
    },
    {
      label: 'Yüksek Mortalite & Merkez Kuralı',
      value: 'ACHD + YBÜ Merkezi · Gebelik mWHO IV',
      detail: 'Günübirlik anestezi YASAK! Gebelikte maternal mortalite %30–50 (postpartum 1–2 hafta en kritik dönem!)',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Sabit Pulmoner Vasküler Hastalık & R → L Şant Fizyolojisi: Kronik yüksek akım/basınç pulmoner arteriyollerde geri dönüşümsüz endotel proliferasyonu ve pleksiform lezyonlar (PVR ≥ 5 WU, sıklıkla sistemik basınçta!) oluşturur. PVR sabit yüksek olduğundan şant miktarını anlık belirleyen ana değişken SİSTEMİK VASKÜLER DİRENÇTİR (SVR): SVR düştüğünde venöz kan doğrudan sol kalbe/aortaya kaçıp %100 O₂’ye dirençli hipoksemi yaratır; öte yandan PVR’nin daha da artması (hipoksi, hiperkapni, asidoz, N₂O, yüksek PEEP) hipertrofik RV’yi akut yetmezliğe sokar.',
    'Hematolojik & Hemostatik Paradoks (Hem Tromboz Hem Kanama!): Kronik hipoksemi kompansatuar sekonder eritrositoza (Hct %55–70+) yol açar; bu durum hiperviskozite, inme, DVT ve proksimal pulmoner arter trombozu riskini artırır. AYNI ANDA trombositopeni, trombosit agregasyon defekti, vWF multimer kaybı ve karaciğer konjesyonuna bağlı faktör eksikliği nedeniyle ciddi cerrahi kanama ve ölümcül hemoptizi riski vardır!',
    'Multisistemik Siyanotik Organ Hasarı: Uzun süreli hipoksemi ve hiperviskozite; böbrek yetmezliği + hiperürisemi/gut, konjestif hepatopati + pigmentli safra taşları (kolelitiyazis), paradoksal inme ve akciğer filtresinin baypas edilmesi nedeniyle BEYİN APSESİ riskini belirgin artırır.',
    'Anestezik Farmakokinetik (OrphanAnesthesia): Kalıcı R → L şant nedeniyle inhalasyon ajanlarının kan/beyin dengelenmesi YAVAŞLAR; buna karşılık IV indüksiyon ilaçları akciğer yatağını atlayıp doğrudan koroner/serebral dolaşıma yüksek pik konsantrasyonda ulaştığından IV İNDÜKSİYON HIZLANIR → küçük, yavaş titre boluslarla ver!',
  ],
  severityClassification: {
    title: 'Eisenmenger Sendromunda Risk Katmanları & Cerrahi / Obstetrik Yaklaşım (ESC ACHD 2020 · OrphanAnesthesia)',
    rows: [
      {
        stage: 'Stabil Kompanse Eisenmenger (NYHA II–III · Bazal SpO₂ %80–88 · Korunmuş RV)',
        criteria: 'PAH hedefe yönelik tedavide (Bosentan/Masitentan ± Sildenafil), senkop yok, aktif hemoptizi veya dekompanse sağ KKY yok',
        anestheticImplication:
          'Yine de YÜKSEK RİSKLİDİR! Günübirlik cerrahi kesinlikle yasaktır; yalnızca tıbben gerekli cerrahiler ACHD + YBÜ merkezinde, pre-indüksiyon arteriyel hat ve Vazopressin/Noradrenalin ile yapılır.',
      },
      {
        stage: 'İleri / Dekompanse Eisenmenger (NYHA IV · SpO₂ < %75–80 · Senkop · RV Yetmezliği / Hemoptizi)',
        criteria: 'Refrakter sağ kalp yetmezliği, senkop, ciddi aritmi/ICD, belirgin hepatorenal bozulma veya tekrarlayan hemoptizi',
        anestheticImplication:
          'Ekstrem perioperatif mortalite! Elektif tüm işlemler kesinlikle iptal edilir; hayati acil cerrahilerde ileri PHT merkezi, inhale iNO/prostasiklin ve erken mekanik destek tartışması gerekir.',
      },
      {
        stage: 'Gebelikte Eisenmenger Sendromu (mWHO Sınıf IV — Kesin Kontrendike!)',
        criteria: 'Maternal mortalite %30–50 (bazal SpO₂ < %85’te canlı doğum olasılığı dramatik düşer!) · Postpartum ilk 1–2 hafta en ölümcül dönem',
        anestheticImplication:
          'Gebelik devam ediyorsa tersiyer ACHD merkezinde; invaziv arteriyel hat eşliğinde çok yavaş titre edilen epidural analjezi (tek-doz spinal YASAK!), erken kan hazırlığı ve postpartum en az 48–72 saat–1 hafta YBÜ izlemi zorunludur.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '“SVR’yi Koru, PVR’yi Artırma”: Hipotansiyon İlk Ölümcül Sinyaldir — 1. Basamak VAZOPRESSİN / NORADRENALİN!',
      content:
        'Eisenmenger’de SpO₂’nin bazalin altına düşmesi genellikle solunumsal değil, SVR düşüşüne bağlı R → L şant artışıdır ve tek başına %100 O₂ ile düzelmez! İndüksiyon öncesi mutlaka arteriyel hat açılır; OAB’yi hastanın bazalinde tutmak için PVR’yi artırmayan VAZOPRESSİN (0,01–0,04 Ü/dk) veya NORADRENALİN başlangıçtan itibaren hatta hazır olmalıdır.',
    },
    {
      number: 2,
      title: 'PAH İlaçlarını (Bosentan, Masitentan, Sildenafil, Prostasiklin) ASLA Kesme · İE Profilaksisi ZORUNLU!',
      content:
        'Hedefe yönelik pulmoner vazodilatörlerin tek bir dozunun bile atlanması ölümcül rebound PHT krizi doğurabilir (oral alınamıyorsa IV/inhale köprüleme: iNO / inhale iloprost / IV epoprostenol!). Tüm Eisenmenger hastaları siyanotik KKH olduğundan yüksek riskli dental işlemlerde ESC 2023 İE profilaksisi Class I ZORUNLUDUR!',
    },
    {
      number: 3,
      title: 'Katı “Sıfır Hava Kabarcığı” + N₂O Yasağı + PAC (Swan-Ganz) Yasağı + Günübirlik Anestezi Yasağı',
      content:
        'Tüm IV hatlara 0,2 µm hava filtresi takılır (en küçük hava kabarcığı beyin/koroner embolisi yapar!). N₂O hem PVR’yi artırır hem hava kabarcığını büyütür. PAC (Swan-Ganz) termodilüsyon hatası, aritmi ve ölümcül pulmoner arter rüptürü riski nedeniyle KESİNLİKLE ÖNERİLMEZ (TEE tercih edilir!). Tüm girişimler YBÜ’lü ACHD hastanesinde yapılır.',
    },
    {
      number: 4,
      title: 'Pre-Op Hidrasyonu Koru, Rutin Flebotomi YAPMA, Hct > %55’te Sitrat Tüpünü Ayarla!',
      content:
        'Uzun açlık ve dehidratasyon hiperviskozite, tromboz ve indüksiyon hipotansiyonu yapar → ameliyat öncesi mutlaka IV izotonik hidrasyon başla! Kompansatuar eritrositozda rutin flebotomi demir eksikliği ve inme riskini artırır (yalnızca demir eksikliği yok + Hct > %65 + semptomatik hiperviskozitede, eşzamanlı sıvı replasmanıyla!). Hct > %55 ise sitratlı koagülasyon tüp hacmi ayarlanmalıdır.',
    },
    {
      number: 5,
      title: 'Hedef SpO₂ = Hastanın BAZAL SpO₂’si (%75–88); PDA Kaynaklı Eisenmenger’de Çift SpO₂ (Sağ El + Ayak)!',
      content:
        'Sabit R → L şant nedeniyle hastanın SpO₂’si %100’e çıkmaz; normal bazal değerini pre-op oda havasında kaydet ve intra-op bu bazalden > %5–10 düşüşü acil şant artışı alarmı olarak değerlendir. Altta yatan defekt PDA ise mutlaka sağ el + ayak çift SpO₂ tak!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Ard Yük (SVR / OAB — Mutlak 1. Öncelik!)',
      direction: 'up',
      target: 'Bazal OAB’yi KESİN KORU (Asla düşürme! · Vazopressin / Noradrenalin)',
      rationale:
        'Sabit yüksek PVR karşısında SVR’nin düşmesi R → L şantı fırlatıp O₂’ye dirençli hipoksemi ve RV koroner iskemisi (OAB − RVEDP) yapar.',
    },
    {
      parameter: 'Pulmoner Vasküler Direnç (PVR)',
      direction: 'down',
      target: 'Mümkün Olduğunca Düşük (Hipoksi, hiperkapni, asidoz, hipotermi, ağrı, N₂O ve aşırı PEEP yok!)',
      rationale:
        'Bazı Eisenmenger hastalarında kısmi vazoreaktivite korunur; PVR sıçraması R → L şantı ve akut RV yetmezliğini tetikler.',
    },
    {
      parameter: 'Ön Yük (Preload / Hidrasyon)',
      direction: 'stable',
      target: 'Övolemi (Dehidratasyon/hipovolemi KESİN YASAK · Aşırı sıvı yükü de RV’yi şişirir!)',
      rationale:
        'Hipovolemi hem hiperviskozite trombozunu hem SVR çöküşünü tetikler; aşırı sıvı yükü dilate RV’yi gerip LV’yi sıkıştırır.',
    },
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'stable',
      target: 'Sinüs Ritmi · 65 – 85 atım/dk (Aritmileri hızla düzelt · Defibrilatör pedi hazır!)',
      rationale:
        'Hipertrofik RV’de yeni başlayan hızlı AF veya ventriküler aritmi hızla düşük debi ve ani kardiyak ölüm doğurur.',
    },
    {
      parameter: 'Oksijenasyon (SpO₂)',
      direction: 'stable',
      target: 'Hastanın Kendi BAZAL SpO₂’si (Genellikle %75–88 · Bazalden > %5–10 düşüş = ACİL!)',
      rationale:
        'R → L şant nedeniyle %100 SpO₂ beklenmez; bazalin altına düşüş artan R → L şant veya hipoventilasyon göstergesidir.',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Hedefe Yönelik PAH İlaçları (Bosentan, Masitentan, Sildenafil, Tadalafil, Treprostinil, Epoprostenol)',
        action: 'continue',
        actionLabel: 'ASLA KESME — MUTLAKA DEVAM!',
        timing: 'Ameliyat sabahı eksiksiz ver; NPO/entübe hastada IV veya inhale eşdeğeri (iNO / inhale iloprost) kesintisiz sürdür',
        rationale:
          'BREATHE-5 (Circulation 2006) & ESC/ERS 2022: PAH tedavisinin kesilmesi ölümcül rebound pulmoner hipertansif krizi tetikler!',
      },
      {
        drugClass: 'Antikoagülanlar (AF, Proksimal PA Trombüsü veya Paradoksal Emboli İçin Kullanılıyorsa)',
        action: 'individualize',
        actionLabel: 'KANAMA vs TROMBOZ DENGESİ (ASRA 2025)',
        timing: 'Kardiyoloji ile bireyselleştirilir; bazal trombositopeni ve hepatik koagülopati (Hct > %55 sitrat ayarı!) unutulmamalıdır',
        rationale: 'Eisenmenger’de hem tromboemboli hem hemoptizi/cerrahi kanama riski aynı anda yüksektir.',
      },
      {
        drugClass: 'Demir Takviyesi & İE Profilaksisi (ESC 2023)',
        action: 'continue',
        actionLabel: 'DEMİR DEPOSUNU KORU · İE PROFİLAKSİSİ CLASS I ZORUNLU',
        timing: 'Demir eksikliği (ferritin/transferrin satürasyonu) ameliyat öncesi düzeltilir; yüksek riskli dental işlemlerde İE profilaksisi ZORUNLUDUR',
        rationale: 'Demir eksikliği mikrositik rijit eritrositler oluşturarak hiperviskozite ve inme riskini katlar.',
      },
    ],
    avoid: [
      {
        agent: 'Tek-Doz Yüksek Spinal Anestezi & Sistemik Venodilatörler (Nitrogliserin, Nitroprussid)',
        detail:
          'Ani sempatik blok ve SVR çöküşü sağdan-sola şantı saniyeler içinde fırlatarak %100 O₂’ye yanıtsız hipoksemi ve kardiyak arrest yapar!',
        alternative: 'Genel anestezi (Etomidat + opioid + Vazopressin/Noradrenalin hazır!), periferik sinir bloğu veya (obstetride/seçilmiş olguda!) invaziv arteriyel hat eşliğinde çok yavaş titre edilen epidural.',
      },
      {
        agent: 'Azot Protoksit (N₂O) & Yüksek PEEP / Yüksek Havayolu Basıncı',
        detail: 'PVR’yi artırarak R → L şantı büyütür ve paradoksal hava embolisi durumunda gaz kabarcığını hızla genişletir.',
        alternative: 'O₂ / Medikal Hava karışımı, düşük tidal volüm (6–8 mL/kg), düşük plato basıncı ve düşük-orta PEEP (0–5 cmH₂O).',
      },
      {
        agent: 'Hızlı Propofol Bolusu & Yüksek MAC Volatil Ajanlar',
        detail: 'Hem R → L şantla beyne/kalbe hızlı pik konsantrasyonda ulaşır hem SVR’yi ve RV kontraktilitesini sertçe düşürür.',
        alternative: 'Etomidat (veya SVR koruyan dikkatli Ketamin + opioid) + Roküronyum/Sugammadeks; düşük-orta MAC Sevofluran veya yavaş titre TIVA.',
      },
      {
        agent: 'NSAİİ’ler & Rutin Flebotomi',
        detail:
          'NSAİİ’ler trombosit fonksiyonunu daha da bozarak kanama/hemoptizi ve kronik siyanotik böbrekte ABH riskini artırır; rutin flebotomi ise demir eksikliği ve inme riskini katlar.',
        alternative: 'Rejyonal/periferik blok + parasetamol + titre opioid; flebotomi yalnızca demir eksikliği dışlanmış semptomatik Hct > %65’te!',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz Saf Fenilefrin',
        detail: 'Acil bolusta SVR’yi yükselterek R → L şantı geçici azaltabilir; ancak yüksek doz infüzyonda pulmoner α₁-vazokonstriksiyon ile PVR’yi de yükseltebilir → infüzyonda VAZOPRESSİN (PVR’yi artırmaz!) veya düşük-orta doz NORADRENALİN çok daha üstündür!',
      },
      {
        agent: 'Laparoskopik CO₂ Pnömoperitonyumu',
        detail: 'CO₂ emilimi (hiperkapni/asidoz → PVR ↑↑), yüksek karın içi basınç (venöz dönüş ↓ + yüksek havayolu basıncı) ve paradoksal CO₂ embolisi riski nedeniyle Eisenmenger’de mümkünse AÇIK CERRAHİ tercih edilir; laparoskopi şartsa en düşük basınç (≤ 8–10 mmHg) ve sık ABG şarttır.',
      },
      {
        agent: 'Hızlı IV Oksitosin Bolusu, Ergometrin & Karboprost (Obstetrikte!)',
        detail: 'Oksitosin bolusu ölümcül SVR çöküşü, Karboprost şiddetli PVR sıçraması yapar → Oksitosin yalnızca çok yavaş dilüe infüzyonla titre edilir.',
      },
    ],
    preferred: [
      {
        agent: 'İndüksiyon: Etomidat + Fentanil/Sufentanil + Roküronyum/Sugammadeks (yavaş, sabırlı titre!)',
        detail: 'SVR’yi, RV kontraktilitesini ve PVR’yi en stabil koruyan indüksiyondur.',
      },
      {
        agent: '1. Basamak Vazopressör: VAZOPRESSİN (0,01–0,04 Ü/dk) ve NORADRENALİN (0,03–0,15 mcg/kg/dk)',
        detail: 'Vazopressin pulmoner damarlarda minimal etkiyle SVR’yi yükselterek PVR/SVR oranını düşürür — Eisenmenger’de en fizyolojik vazopressördür!',
      },
      {
        agent: 'İnhale Selektif Pulmoner Vazodilatör: İnhale Nitrik Oksit (iNO 20–40 ppm) veya İnhale İloprost/Epoprostenol',
        detail: 'Sistemik SVR’yi düşürmeden (şantı artırmadan!) pulmoner vasküler direnci azaltır ve oksijenasyonu destekler.',
      },
      {
        agent: 'Periferik Sinir Blokları (Spontan Solunum + SVR Korunması!)',
        detail: 'Uygun ekstremite cerrahilerinde hem pozitif basınçlı ventilasyondan hem nöraksiyel sempatolizden tamamen kaçınır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Tüm Elektif / Kozmetik / Zorunlu Olmayan Cerrahiler & Günübirlik (Ambulatory) İşlemler',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİDEN KAÇIN · GÜNÜBİRLİK KESİN YASAK!',
      detail:
        'OrphanAnesthesia & ESC ACHD 2020: Perioperatif mortalite %7–20+ düzeyindedir; yalnızca tıbben açıkça gerekli cerrahiler, ACHD kardiyolojisi + kardiyak anestezi + YBÜ olanağı olan tersiyer merkezlerde planlanmalıdır.',
    },
    {
      condition: 'Altta Yatan Konjenital Defektin (ASD / VSD / PDA) Kapatılması',
      decision: 'defer',
      decisionLabel: 'KESİN KONTRENDİKE (RV’Yİ PATLATIR!)',
      detail:
        'Sabit yüksek PVR (≥ 5 WU) zemininde R → L şant sağ ventrikül için bir “emniyet supabı”dır; kapatılması ani ölümcül akut RV yetmezliği ve düşük debi doğurur.',
    },
    {
      condition: 'Zorunlu / Acil Non-Kardiyak Cerrahi (ACHD Tersiyer Merkezinde)',
      decision: 'individualize',
      decisionLabel: 'MULTİDİSİPLİNER ACHD + YBÜ PROTOKOLÜYLE YÖNET',
      detail:
        'Pre-op IV hidrasyon, PAH ilaçlarının devamı, pre-indüksiyon arteriyel hat, Vazopressin/Noradrenalin + iNO hazırlığı ve post-op YBÜ yatağıyla gerçekleştirilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Altta yatan konjenital defekt (VSD, ASD, PDA, AVSD), bazal oda havası SpO₂ (PDA ise Sağ El + Ayak!), fonksiyonel kapasite (NYHA), senkop/aritmi, hemoptizi, inme/beyin apsesi öyküsü ve sendromik eşlikçiler (ör. AVSD’de Down sendromu → zor havayolu/atlantoaksiyel instabilite!) değerlendirilmelidir.',
        'ICD veya pacemaker varsa Kardiyoloji tarafından cihaz sorgusu ve intra-op koter/mıknatıs protokolü hazırlanmalıdır (OrphanAnesthesia).',
      ],
      diagnosticsAndLabs: [
        'Transtorasik Ekokardiyografi (TTE): Defekt tipi ve şant yönü (sabit vs bidireksiyonel), RV hipertrofisi/boyutu/fonksiyonu (TAPSE, FAC), TY şiddeti, tahmini SPAP ve LV fonksiyonu. *(Not: Rutin pre-op sağ kalp kateterizasyonu non-kardiyak cerrahiyi geciktirmek için şart değildir — OrphanAnesthesia!)*',
        '12-Derivasyonlu EKG: Sağ aks sapması, belirgin RVH/strain, sağ dal bloğu/iletim bloğu ve atriyal/ventriküler aritmiler.',
        'Hematoloji & Organ Rezervi: Hemogram/Hct, ferritin & transferrin satürasyonu (demir eksikliği!), trombosit, **Hct > %55’te sitrat hacmi ayarlanmış PT/INR & aPTT**, kreatinin/eGFR, ürik asit, KCFT, bilirubin ve **erken kan grubu & antikor taraması (type & screen — sık transfüzyon öyküsü!)**.',
      ],
      optimizationAndConsults: [
        'Multidisipliner ACHD/PHT Kardiyoloji + Kardiyak Anestezi + Cerrahi + YBÜ toplantısı zorunludur; uzun pre-op açlık kesinlikle önlenir ve **pre-op IV izotonik hidrasyon** başlatılır (hava filtresiyle!).',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Periferik sinir bloğu uygunsa 1. seçenektir (spontan solunum + SVR korunması!).',
        'Genel Anestezi: Etomidat + opioid + Roküronyum/Sugammadeks (yavaş titre — R → L şantta IV etki hızlıdır!), N₂O’suz Sevofluran/TIVA. Sedasyon/analgosedasyonda aşırı hipoventilasyon (hiperkapni → PVR ↑↑!) kesinlikle önlenmelidir.',
        'Nöraksiyel: Tek-doz spinal KESİN YASAKTIR! Obstetrikte veya seçilmiş vakada ancak pre-indüksiyon invaziv arteriyel hat eşliğinde çok yavaş titre edilen epidural uygulanabilir (koagülasyon/trombosit normalse!).',
      ],
      monitoringAndAccess: [
        '5-Derivasyonlu EKG + **İNDÜKSİYON ÖNCESİ GÖĞÜSTE HAZIR DEFİBRİLATÖR PEDLERİ** + **PRE-İNDÜKSİYON İNVAZİV ARTERİYEL KATETER** (mutlaka!) + SpO₂ (PDA kaynaklıysa Sağ El + Ayak ÇİFT SpO₂!).',
        'TÜM IV HATLARDA 0,2 µm HAVA FİLTRESİ (katı sıfır hava kabarcığı!).',
        'SVK / TEE vs PAC: Periferik yol yetersizse veya vazopressör/inotrop için SVK açılır; majör vakada **TEE** (RV fonksiyonu, septal kayma, sıvı yanıtı!) altın standarttır. **PULMONER ARTER KATETERİ (PAC) ÖNERİLMEZ** (PA rüptürü, malign aritmi, şant geçişi ve yanlış termodilüsyon!).',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi **Vazopressin** ve **Noradrenalin** infüzyonları hatta hazır, **inhale iNO** erişilebilir olmalıdır.',
        'Cerrahi boyunca bazal OAB (asla düşürme!), bazal SpO₂, normokapni/hafif hipokapni, normal arteriyel pH (sık ABG!), normotermi ve övolemi titizlikle sürdürülür.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Spontan solunum uygunsa korunur; IPPV gerekiyorsa düşük tidal volüm (6–8 mL/kg), düşük plato basıncı, düşük-orta PEEP (0–5 cmH₂O), normokapni/hafif hipokapni ve uygun FiO₂ hedeflenir.',
        'Cerrahi & Pozisyon: Mümkünse laparoskopi yerine AÇIK cerrahi tercih edilir; oturur pozisyondan ve ani dik ters Trendelenburg’dan (venöz dönüş & SVR çöküşü!) kesinlikle kaçınılır.',
        'Sıvı & Kan: Kanama gecikmeden izotonik sıvı/kan ürünleriyle yerine konarak ön yük ve SVR korunur (aşırı sıvı yükü de RV’yi şişirir — dar hedef!).',
      ],
      emergenceAndExtubation: [
        'Hipoventilasyon/hiperkapni, hipoksi, ağrı, öksürük ve titreme saniyeler içinde PVR krizi ve R → L şant çöküşü yapacağından tam NMB geri dönüşü (TOF ≥ 0,90; Sugammadeks), normotermi ve etkin analjeziyle sakin ekstübasyon sağlanır (stabil değilse YBÜ’de kontrollü ekstübasyon!).',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'TÜM Eisenmenger hastaları post-op en az 24–72 saat (gebelikte/doğumda **en az 48–72 saat – 1 hafta!**) YBÜ’de invaziv arteriyel basınç, sürekli EKG telemetrisi, SpO₂, ABG/laktat, kanama ve nörolojik durum açısından izlenmelidir — ölümlerin büyük kısmı post-op ilk 1–7 günde gelişir!',
      ],
      analgesiaStrategy: [
        'Ağrıya bağlı sempatik PVR krizini önleyen ama solunum depresyonu (hiperkapni!) ve kanama/böbrek hasarı (NSAİİ YASAK!) yapmayan multimodal analjezi (rejyonal blok + parasetamol + dikkatli titre opioid).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Hedefe yönelik PAH ilaçları kesintisiz sürdürülür; erken mekanik + (kanama riski izin verir vermez) farmakolojik DVT profilaksisi (polistemi + staz = çok yüksek DVT/PE ve paradoksal inme riski!) ve erken mobilizasyon sağlanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'eisenmenger-pregnancy-and-multisystem',
      title: 'Gebelikte Eisenmenger (mWHO IV · %30–50 Mortalite) & Multisistemik Siyanotik Tuzaklar',
      badge: 'OrphanAnesthesia Kritik Özeti',
      tone: 'rose',
      items: [
        'Gebelik & Postpartum İlk 1–2 Hafta (OrphanAnesthesia): Maternal mortalite %30–50’dir (bazal SpO₂ < %85’te canlı doğum oranı dramatik düşer). En ölümcül dönem doğum anı ve POSTPARTUM İLK 1–2 HAFTADIR (ototransfüzyon, ani SVR değişiklikleri, tromboemboli, ani kardiyak ölüm). Doğum zorunluysa: invaziv arteriyel hat eşliğinde çok yavaş titre epidural, hızlı Oksitosin bolusu/Karboprost/Ergometrin yasağı, erken kan/sıvı hazırlığı ve en az 1 hafta yakın YBÜ/hastane takibi!',
        'Hemostaz & Sitrat Tüpü (Hct > %55) + Flebotomi Yasağı: Kronik polistemi hem tromboz hem kanama yapar; Hct > %55’te sitrat tüp hacmi ayarlanmadan ölçülen INR/aPTT yalancı yüksek çıkar. Rutin flebotomi demir eksikliği ve inme riskini artırdığından KESİNLİKLE yapılmaz (yalnızca demir eksikliği yok + Hct > %65 + hiperviskozite semptomlarında, eşzamanlı izotonik replasmanla!).',
        'BREATHE-5 RKÇ (Galiè et al., Circulation 2006) & Vazoreaktivite: Bosentan, Eisenmenger’de arteriyel oksijenasyonu bozmadan PVR’yi düşürüp 6 dk yürüme mesafesini anlamlı artıran ilk RKÇ’dir; güncel kılavuzlarda ERA + PDE-5i ± prostasiklinler standarttır ve perioperatif ASLA kesilmez!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Eisenmenger Sendromunda Akut R → L Şant Çöküşü (Refrakter Desatürasyon) & Pulmoner Hipertansif / RV Krizi',
    subtitle: 'Bazal SpO₂’nin hızla altına çöküş (%100 O₂’ye yanıtsız!), derin hipotansiyon, EtCO₂ düşüşü ve malign aritmi',
    triggers: [
      'Ani SVR düşüşü (indüksiyon, tek-doz spinal, venodilatasyon, kanama, hızlı Oksitosin bolusu, sepsis)',
      'Ani PVR sıçraması (hipoksi, hiperkapni, asidoz, N₂O, yüksek PEEP, ağrı, hipotermi, pnömoperitonyum, PAH ilacının kesilmesi)',
      'Paradoksal hava embolisi veya yeni başlayan hızlı AF / ventriküler aritmi',
    ],
    recognition: [
      'Bazal SpO₂’nin > %10 altına hızla düşüş (ek O₂ ve ventilasyon manevralarına YANITSIZ!), ani sistemik hipotansiyon (çoğunlukla ilk bozulan bulgu!), EtCO₂’de sert düşüş, laktik asidoz ve RV iskemi/malign aritmi.',
    ],
    immediateSteps: [
      '1. SVR’Yİ SANİYELER İÇİNDE YÜKSELT (EN HAYATİ ADIM — O₂ TEK BAŞINA ÇÖZMEZ!): Derhal VAZOPRESSİN (0,01–0,04 Ü/dk infüzyon; acil bolusta 0,5–1 Ü dikkatle) ve/veya NORADRENALİN (0,05–0,2 mcg/kg/dk; acil saniyelik kurtarmada Fenilefrin 50–100 mcg bolus) başlatarak OAB’yi derhal bazal düzeyin üzerine çıkar → SVR arttıkça R → L şant hızla azalır ve SpO₂ toparlanır!',
      '2. PVR’Yİ DERHAL DÜŞÜR & TETİKLEYİCİYİ DURDUR: %100 O₂ ver, N₂O’yu kapat, pnömoperitonyumu indir/cerrahiyi durdur, PEEP’i ve havayolu basınçlarını azalt, hiperkapniyi düzelt, metabolik asidozu (IV NaHCO₃) düzelt, ısıt ve anestezi/analjeziyi optimize et.',
      '3. SELEKTİF İNHALE PULMONER VAZODİLATÖR BAŞLAT: Derhal inhale Nitrik Oksit (iNO 20–40 ppm) veya inhale İloprost/Epoprostenol başlat (sistemik SVR’yi düşürmeden PVR’yi indirir!).',
      '4. ÖN YÜK, RV İNOTROP & ARİTMİ: Kanama/hipovolemi varsa hava kabarcıksız kontrollü sıvı/kan ver; RV aşırı şişmiş ve hipokinetikse (TEE!) yüksek SVR/OAB eşliğinde Dobutamin/Adrenalin (veya dikkatli Milrinon + Vazopressin) ekle; unstabil aritmiyi derhal DC kardiyoversiyonla düzelt!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Anestezi Acilleri: İntraoperatif Hipotansiyon & Şok Protokolünü Aç',
  },
  quickChecklist: [
    'İşlemin tıbbi zorunluluğu ve ACHD + YBÜ merkezi uygunluğu doğrulandı (günübirlik cerrahi KESİN YASAK!).',
    'Altta yatan defekt (VSD/ASD/PDA), bazal oda havası SpO₂ (%75–88; PDA ise Sağ El + Ayak!), RV fonksiyonu ve ICD/pacemaker sorgusu görüldü.',
    'PAH ilaçları (Bosentan/Masitentan/Sildenafil/Prostasiklin) eksiksiz verildi; ESC 2023 İE profilaksisi (Class I) ve pre-op IV hidrasyon sağlandı.',
    'Hct > %55 ise sitrat ayarlı koagülasyon, ferritin/demir, trombosit, böbrek/karaciğer testleri ve erken kan grubu/antikor taraması tamamlandı (rutin flebotomi YOK!).',
    'Pre-indüksiyon arteriyel hat, göğüste defibrilatör pedleri, TÜM IV hatlarda 0,2 µm hava filtresi, Vazopressin + Noradrenalin + inhale iNO hazır.',
    'Tek-doz spinal, N₂O, yüksek PEEP, PAC (Swan-Ganz) ve NSAİİ’ler plandan çıkarıldı; post-op en az 24–72 saat YBÜ yatağı ayrıldı.',
  ],
  contextualLinks: [
    { label: 'İntraoperatif Hipotansiyon (IOH)', href: '#arac=emergencies&sub=hypotension', badge: 'Acil' },
    { label: 'Malign Aritmiler & Kardiyoversiyon', href: '#arac=emergencies&sub=malignant-arrhythmias', badge: 'Acil' },
    { label: 'Noradrenalin Protokolü', href: '#tedavi=norepinephrine', badge: 'İlaç' },
    { label: 'Ventriküler Septal Defekt (En Sık Neden)', href: '#arac=comorbidities&sub=ventricular-septal-defect', badge: 'Komorbidite' },
    { label: 'Patent Duktus Arteriozus (Diferansiyel Siyanoz)', href: '#arac=comorbidities&sub=patent-ductus-arteriosus', badge: 'Komorbidite' },
    { label: 'Atriyal Septal Defekt (ASD)', href: '#arac=comorbidities&sub=atrial-septal-defect', badge: 'Komorbidite' },
    { label: 'Triküspit Yetmezliği (PVR & Akut RV Krizi)', href: '#arac=comorbidities&sub=tricuspid-regurgitation', badge: 'Komorbidite' },
  ],
  references: [
    {
      type: 'orphan',
      citation:
        'OrphanAnesthesia (DGAI): Anaesthesia recommendations for patients suffering from Eisenmenger’s Syndrome (ORPHA:97214 · ICD-10: Q21.8). www.orphananesthesia.eu.',
      note: 'Günübirlik anestezi yasağı, PAC kontrendikasyonu, erken antikor taraması, obstetrik epidural/arteriyel hat ve postpartum YBÜ protokolü.',
    },
    {
      type: 'guideline',
      citation:
        'Humbert M, Kovacs G, Hoeper MM, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension & Baumgartner H et al. 2020 ESC ACHD Guidelines. Eur Heart J.',
      note: 'Eisenmenger’de defekt kapatma kontrendikasyonu, hedefe yönelik PAH kombinasyon tedavisi, gebelik mWHO Sınıf IV ve non-kardiyak cerrahi riski.',
    },
    {
      type: 'trial',
      citation:
        'Galiè N, Beghetti M, Gatzoulis MA, et al.; BREATHE-5 Investigators. Bosentan therapy in patients with Eisenmenger syndrome: a multicenter, double-blind, randomized, placebo-controlled study. Circulation. 2006;114(1):48–54.',
      note: 'Eisenmenger sendromunda arteriyel SpO₂’yi bozmadan PVR’yi azaltan ve egzersiz kapasitesini artıran ilk dönüm noktası RKÇ.',
    },
    {
      type: 'guideline',
      citation:
        'Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC Endocarditis Guidelines & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022.',
      note: 'Tüm siyanotik Eisenmenger hastalarında Class I İE profilaksisi, Hct > %55 sitrat tüp ayarı, flebotomi yasağı, Vazopressin avantajı ve R → L indüksiyon kinetiği.',
    },
  ],
};
