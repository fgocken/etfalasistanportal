import { ComorbidityDefinition } from '../../types/comorbidities';

export const spontaneousIntracranialHypotension: ComorbidityDefinition = {
  id: 'spontaneous-intracranial-hypotension',
  name: 'Spontan İntrakraniyal Hipotansiyon — SIH (Spontan BOS Kaçağı)',
  englishName:
    'Spontaneous Intracranial Hypotension (SIH / Spontaneous Spinal CSF Leak — ORPHA:443180) — Strict Neuraxial Contraindication, Subdural Hematoma & Brain Sagging / CVST Screening, Connective Tissue Disorder Check, Sitting Position & Valsalva Ban, High-Volume EBP (20–40 mL) & Rebound Intracranial Hypertension',
  shortCode: 'Spontan İntrakraniyal Hipotansiyon',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: true,
  orphaCode: 'ORPHA:443180',
  aliases: [
    'Spontan İntrakraniyal Hipotansiyon',
    'Spontaneous Intracranial Hypotension',
    'SIH',
    'Spontan BOS Kaçağı',
    'Spinal BOS Kaçağı',
    'BOS Venöz Fistül',
    'Ortostatik Baş Ağrısı',
    'Brain Sagging',
    'Beyin Sarkması',
    'ORPHA:443180',
    'Epidural Kan Yaması',
    'Rebound İntrakraniyal Hipertansiyon',
  ],
  tags: [
    { label: 'ORPHA:443180 · Aktif SIH’de SPİNAL / NÖROAKSİYEL MUTLAK ✕! (Akut Beyin Sarkması, Herniasyon & SDH!)', tone: 'rose' },
    { label: 'Pre-op Beyin MRG Şart: Subdural Hematom (%20–40!) · Brain Sagging · Serebral Venöz Tromboz (%2)!', tone: 'amber' },
    { label: 'Oturur (Beach-Chair) Pozisyon ✕ · Valsalva / Öksürük / N₂O ✕ · Düz Sırtüstü & İyi İzotonik Hidrasyon!', tone: 'indigo' },
    { label: 'EBP (20–40 mL · ASRA 2025) & %25–30 Rebound KİB (Asetazolamid!) · Bağ Dokusu (Marfan/EDS) Tara!', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    '2023 Multidisipliner SIH Konsensüs Kılavuzu (JNNP) · Orphanet ORPHA:443180 · Stoelting’s 8e',
  summary:
    'Spontan İntrakraniyal Hipotansiyon (SIH — ORPHA:443180), travma veya lomber ponksiyon olmaksızın spinal düzeydeki bir ventral dural yırtık (osteofit/disk spuru), meningeal divertikül veya BOS–venöz fistül nedeniyle gelişen spontan BOS hacim kaybı sendromudur. Klasik ortostatik baş ağrısı (ayağa kalkınca artan, yatınca geçen) dışında normal BOS açılış basıncı ve hatta normal beyin MRG ile de seyredebilir; tehlikesi beyin sarkması (brain sagging), bilateral subdural higroma/hematom (%20–40) ve serebral venöz sinüs trombozudur (CVST — %2)! Non-nöroşirürjik cerrahiye gelen SIH hastasında altı anestezi kuralı felaketleri önler: (1) IIH ve NPH’nin TAM TERSİNE, aktif/iyileşmemiş SIH’de spinal anestezi ve lomber ponksiyon MUTLAK KAÇINILMALIDIR (ek BOS kaybı akut beyin sarkması/tonsiller herniasyon, subdural hematom büyümesi ve öngörülemez blok dağılımı yapar → genel anestezi veya periferik sinir bloğu!); (2) Pre-op güncel kontrastlı Beyin MRG ile subdural hematom, ağır beyin sarkması ve CVST dışlanır (antikoagülan/VTE profilaksisi SDH vs CVST ikilemine göre belirlenir); (3) Marfan/Ehlers-Danlos/Loeys-Dietz gibi bağ dokusu hastalıkları (aort kökü dilatasyonu, damar kırılganlığı!) taranır; (4) Oturur/beach-chair pozisyon MUTLAK ✕ (sırtüstü düz veya hafif Trendelenburg 0° ile −5°!), Valsalva/öksürük/kusma/yüksek PEEP ve N₂O’dan kaçınılır, izotonik hidrasyon sağlanır; (5) SIH’de terapötik hedef dışı EBP için PDPH’den farklı olarak 20–40 mL yüksek hacim gerekir (ASRA 2025 kontrolüyle!); (6) Başarılı EBP sonrası %25–30 gelişen Rebound İntrakraniyal Hipertansiyon (yatınca artan baş ağrısı!) yeni kaçak sanılmayıp baş yukarı + Asetazolamid ile yönetilir.',
  redFlagBanner: {
    title: 'SPONTAN İNTRAKRANİYAL HİPOTANSİYON (SIH) 5 MUTLAK ANESTEZİ TUZAĞI — NÖROAKSİYEL YASAĞI, SUBDURAL HEMATOM (%20–40), OTURUR POZİSYON HERNİASYONU, MARFAN/EDS VE REBOUND KİB',
    message:
      '1) AKTİF VEYA İYİLEŞMEMİŞ SIH’DE SPİNAL ANESTEZİ / LOMBER PONKSİYON MUTLAK ✕! EK BOS KAYBI ANİ BEYİN SARKMASI (BRAIN SAGGING), TONSİLLER HERNİASYON, KOMA VE SUBDURAL HEMATOM KANAMASI YAPAR — GENEL ANESTEZİ VEYA PERİFERİK SİNİR BLOĞU SEÇ! 2) PRE-OP KONTRASTLI BEYİN MRG OLMADAN ELEKTİF CERRAHİYE GİRME: HASTALARIN %20–40’INDA SUBDURAL HİGROMA/HEMATOM VE %2’SİNDE SEREBRAL VENÖZ SİNÜS TROMBOZU (CVST) VARDIR — ANTİKOAGÜLAN/VTE PROFİLAKSİSİNİ MRG’YE GÖRE YÖNET! 3) DİK / OTURUR (BEACH-CHAIR) POZİSYON MUTLAK ✕! YERÇEKİMİ KAÇAĞI VE KÖPRÜ VEN YIRTIĞINI ARTIRIR → SIRTÜSTÜ DÜZ (0°) VEYA HAFİF TRENDELENBURG (−5°), VALSALVA/ÖKSÜRÜK/YÜKSEK PEEP/N₂O ✕! 4) KALITSAL BAĞ DOKUSU HASTALIKLARINI (MARFAN, EHLERS-DANLOS, LOEYS-DİETZ → AORT KÖKÜ DİLATASYONU & DOKU KIRILGANLIĞI!) MUTLAKA SORGULA! 5) BAŞARILI EPİDURAL KAN YAMASI (EBP) SONRASI YATINCA ARTAN YENİ BAŞ AĞRISI = %25–30 REBOUND İNTRAKRANİYAL HİPERTANSİYON (RIH)! “KAÇAK NÜKSETTİ” SANIP TEKRAR EBP YAPMA — BAŞ 30° YUKARI + ASETAZOLAMİD!',
  },
  cockpitHighlights: [
    {
      label: 'Nöroaksiyel Kuralı',
      value: 'Aktif SIH’de Spinal MUTLAK ✕!',
      detail: 'IIH/NPH’nin tam tersi! Ek BOS kaybı tonsiller herniasyon, koma ve SDH kanaması yapar → Genel anestezi veya periferik blok!',
      tone: 'rose',
    },
    {
      label: 'SDH (%20–40) & CVST (%2)',
      value: 'Pre-op Kontrastlı Beyin MRG!',
      detail: 'Subdural hematomda antikoagülan ✕, CVST’de antikoagülan şart! Ağır beyin sarkması (brain sagging) varsa elektif cerrahi ertele!',
      tone: 'amber',
    },
    {
      label: 'Pozisyon & Genel Anestezi',
      value: 'Oturur ✕ · Düz / −5° · Valsalva ✕',
      detail: 'Beach-chair ✕! Pürüzsüz entübasyon/ekstübasyon (öksürük ✕), güçlü PONV koruması, PEEP ≤ 5, N₂O ✕ ve iyi izotonik hidrasyon!',
      tone: 'indigo',
    },
    {
      label: 'EBP & Rebound KİB (RIH)',
      value: 'EBP 20–40 mL · RIH = Asetazolamid',
      detail: '2023 Konsensüs: hedef dışı EBP 20–40 mL (ASRA!). EBP sonrası yatınca artan ağrı = Rebound KİB (%25–30) → tekrar EBP ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Spinal BOS Kaçağının 3 Mekanizması & Normal Açılış Basıncı Yanılgısı: SIH neredeyse her zaman kafa tabanından değil, SPİNAL (en sık torasik/servikotorasik) bir defektten kaynaklanır: (1) Ventral dural yırtık (kalsifiye disk spuru/osteofit), (2) Sızdıran meningeal divertikül, (3) BOS–Venöz Fistül (CVF — ekstradural sıvı birikimi olmadan doğrudan paraspinal vene kaçak!). Olguların yarısından fazlasında lomber BOS açılış basıncı normal çıkabilir; asıl sorun BOS HACİM KAYBIDIR.',
    'Monro-Kellie Kompansasyonu, Brain Sagging, Subdural Hematom (%20–40) & CVST (%2): Kaybolan BOS hacmini doldurmak için intrakraniyal venöz sinüsler ve dural venler aşırı genişler (MRG’de diffüz pakimeningeal kontrastlanma!). Kaldırma kuvvetini yitiren beyin aşağı sarkar (“brain sagging” — 6. sinir diplopisi, işitme/kulak çınlaması, frontotemporal demans taklidi, ağır olgularda koma!), köprü venler gerilip yırtılarak bilateral subdural higroma/hematom (%20–40!) oluşturur ve venöz staz serebral venöz sinüs trombozuna (CVST — %2) zemin hazırlar.',
    'Neden Aktif SIH’de Nöroaksiyel Anestezi Tehlikelidir?: (1) Spinal ponksiyon mevcut hacim kaybını derinleştirip ani tonsiller herniasyon/koma ve subdural kanama yapar; (2) Epidural boşlukta zaten sızmış BOS koleksiyonu (SLEC) bulunduğu için direnç kaybı (LOR) tekniği yanıltıcıdır ve istenmeyen dural ponksiyon (ADP) katastrofiktir; (3) Sızıntı nedeniyle intratekal lokal anestezik dağılımı ve blok yüksekliği öngörülemez.',
    'Kalıtsal Bağ Dokusu Hastalıklarıyla Güçlü İlişki: Marfan sendromu, Ehlers-Danlos sendromu (özellikle vasküler ve hipermobil tip) ve Loeys-Dietz sendromunda dural ektazi ve doku kırılganlığı SIH riskini katlar — bu hastalarda gizli aort kökü anevrizması, kapak prolapsusu ve damar/hava yolu kırılganlığı mutlaka araştırılır.',
  ],
  severityClassification: {
    title: 'SIH Klinik Evresi ve Non-Nöroşirürjik Cerrahi Triyajı',
    rows: [
      {
        stage: 'Tam Remisyonda / Kalıcı Olarak Onarılmış SIH (EBP veya Cerrahi/Embolizasyon Sonrası Semptomsuz · Normal MRG)',
        criteria:
          'Ortostatik baş ağrısı tamamen geçmiş, subdural koleksiyon rezorbe olmuş ve rebound KİB yok.',
        anestheticImplication:
          'Elektif cerrahiye alınır. Yine de yeni dural yırtık riski nedeniyle nöroaksiyelden mümkünse kaçınılır (genel anestezi veya periferik blok tercih!); Valsalva/öksürük önlenir ve bağ dokusu hastalığı varsa aort/doku koruması uygulanır.',
      },
      {
        stage: 'Aktif Komplikasyonsuz SIH (Ortostatik Baş Ağrısı Var · MRG’de SDH / Ağır Brain Sagging / CVST Yok)',
        criteria:
          'Devam eden spinal BOS kaçağı, yatınca rahatlayan baş ağrısı, ancak subdural hematom ve bilinç değişikliği yok.',
        anestheticImplication:
          'Ertelenebilir elektif cerrahiyi tercihen EBP/kaçak tedavisi sonrasına ertele! Zorunlu/acil cerrahide: SPİNAL/EPİDURAL MUTLAK ✕ → genel anestezi (sırtüstü düz/hafif Trendelenburg, oturur pozisyon ✕, Valsalva/N₂O ✕, iyi izotonik hidrasyon) veya periferik blok!',
      },
      {
        stage: 'Komplike SIH (Subdural Hematom > 1 cm / Kitle Etkisi, Ağır Brain Sagging / Bilinç Bulanıklığı veya CVST)',
        criteria:
          'Bilateral/unilateral subdural hematom, somnolans/koma/frontotemporal bulgular, kraniyal sinir paralizisi veya venöz sinüs trombozu.',
        anestheticImplication:
          'TÜM ELEKTİF NON-ACİL CERRAHİLERİ MUTLAK ERTELE! Önce Beyin Cerrahisi/Nöroloji ile acil EBP/kaçağın kapatılması (ve gerekirse hematom boşaltma/CVST tedavisi) tamamlanır; yaşam kurtarıcı acilde Trendelenburg hazırlığı + YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Aktif SIH’de Nöroaksiyel Anestezi (Spinal / Epidural) MUTLAK KAÇIN — Genel Anestezi veya Periferik Blok Seç!',
      content:
        'IIH ve şantsız NPH’nin tam tersine, aktif SIH hastasında spinal ponksiyon ek BOS kaybıyla akut beyin sarkması, tonsiller herniasyon, koma ve subdural hematom kanaması tetikler! Ayrıca spinal epidural BOS koleksiyonu (SLEC) epidural LOR tekniğini bozar ve blok yayılımı öngörülemezdir. Non-nöroşirürjik cerrahilerde genel anestezi veya USG kılavuzlu periferik sinir bloğu en güvenli yoldur.',
    },
    {
      number: 2,
      title: 'Pre-op Güncel Kontrastlı Beyin MRG ile Subdural Hematom (%20–40) ve CVST (%2) Dışla!',
      content:
        'SIH hastasında baş ağrısının ortostatik özelliğini kaybedip sürekli hale gelmesi veya uykuya meyil/konfüzyon gelişmesi subdural hematom (SDH) veya serebral venöz sinüs trombozu (CVST) alarmıdır! SDH varken rutin farmakolojik VTE profilaksisi/antikoagülasyon kanamayı büyütür (yalnızca mekanik IPC!); CVST varken ise antikoagülasyon zorunludur → görüntüleme olmadan antikoagülan kararı verilmez!',
    },
    {
      number: 3,
      title: 'Oturur (Beach-Chair) Pozisyon MUTLAK YASAK — Sırtüstü Düz (0°) veya Hafif Trendelenburg (−5°) Kullan!',
      content:
        'Genel anestezi altında oturur veya yarı oturur pozisyon yerçekimiyle BOS kaçağını hızlandırıp saniyeler-dakikalar içinde ağır beyin sarkması, bradikardi, anizokori ve köprü ven yırtığı (akut subdural hematom!) yapabilir. Tüm cerrahiler mümkünse sırtüstü düz veya hafif baş-aşağı (0° ile −5°) pozisyonda yapılır.',
    },
    {
      number: 4,
      title: 'Valsalva, Öksürük, Kusma, Yüksek PEEP ve N₂O’dan Kaçın — Dengeli İzotonik Hidrasyon Sağla!',
      content:
        'Entübasyon/ekstübasyon öksürüğü, öğürme/kusma, yüksek PEEP (> 5–8 cmH₂O) ve yüksek laparoskopik pnömoperitonyum spinal epidural venöz basıncı ve dural yırtık üzerindeki basıncı artırarak kaçağı büyütür! Pürüzsüz indüksiyon/ekstübasyon (Remifentanil + IV Lidokain), güçlü ikili PONV profilaksisi, N₂O yasağı (pnömosefali genişlemesi!) ve yeterli izotonik sıvı hidrasyonu (dehidrasyon BOS üretimini düşürür!) uygulanır.',
    },
    {
      number: 5,
      title: 'Kalıtsal Bağ Dokusu Hastalıklarını (Marfan · Ehlers-Danlos · Loeys-Dietz) ve Obstetrik Ikınmayı Sorgula!',
      content:
        'Spontan dural yırtığı olan hastalarda Marfan/EDS/Loeys-Dietz sıklığı yüksektir → eklem hipermobilitesi, aort kökü dilatasyonu (TTE!), kapak prolapsusu ve damar/cilt kırılganlığı mutlaka değerlendirilir. Gebe SIH hastasında vajinal doğumun 2. evresinde şiddetli Valsalva/ıkınma dural yırtığı ve SDH’yi büyüteceğinden obstetrik + nöroloji ile pasif/enstrümantal doğum veya genel/bireyselleştirilmiş sezaryen planlanır.',
    },
    {
      number: 6,
      title: 'SIH’de EBP (20–40 mL · ASRA 2025) & %25–30 Rebound İntrakraniyal Hipertansiyon (RIH) Tuzağı!',
      content:
        '2023 Konsensüs Kılavuzuna göre SIH’de hedef dışı lomber EBP, PDPH’den farklı olarak en az 20 mL ve hasta tolere ettikçe 40 mL’ye kadar (sırt/radiküler ağrıda durulur!) uygulanır; öncesinde ASRA 2025 antikoagülan/antiplatelet süreleri şarttır. EBP sonrası 24–72 saatte yatınca/sabah artan frontal-periorbital baş ağrısı ve görme bulanıklığı gelişirse bu nüks değil REBOUND KİB’dir (%25–30) → tekrar EBP YAPMA, baş 30° yukarı + kısa süreli Asetazolamid ver!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Pozisyon & Yerçekimi Yönetimi (Kritik!)',
      direction: 'down',
      target: 'Sırtüstü düz (0°) veya hafif Trendelenburg (−5°) · Oturur / Beach-Chair MUTLAK ✕!',
      rationale: 'Yerçekimi spinal BOS kaçağını ve beyin sarkmasını doğrudan şiddetlendirerek akut subdural kanama ve herniasyon yapar.',
    },
    {
      parameter: 'İntratorasik Basınç & Ventilasyon',
      direction: 'down',
      target: 'Düşük PEEP (≤ 5 cmH₂O) · PaCO₂ 35–40 mmHg · Öksürük / Valsalva ✕ · N₂O ✕',
      rationale: 'Yüksek intratorasik basınç ve öksürük spinal dural yırtığı büyütür; N₂O olası pnömosefaliyi genişletir.',
    },
    {
      parameter: 'Sistemik MAP & Serebral Perfüzyon',
      direction: 'stable',
      target: 'Bazalin %90–110’u (MAP ≥ 70–75 mmHg · Hipotansiyon ve ani HT piki ✕!)',
      rationale: 'Angorje venöz sinüslerde ve subdural hematom zemininde ani HT piki kanamayı, hipotansiyon ise beyin sapı iskemisini artırır.',
    },
    {
      parameter: 'İntravasküler Hidrasyon & Kafein/Sıvı Dengesi',
      direction: 'up',
      target: 'Yeterli dengeli izotonik kristalloid hidrasyonu (Dehidrasyon ✕!)',
      rationale: 'Hipovolemi koroid pleksustan BOS yapımını daha da azaltarak intrakraniyal hipotansiyonu ağırlaştırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Spinal Anestezi, Tanısal Lomber Ponksiyon & Rutin Epidural (Aktif/İyileşmemiş SIH’de)',
        detail: 'Ek BOS kaybıyla akut beyin sarkması, tonsiller herniasyon, koma ve subdural hematom büyümesine yol açar; blok yayılımı öngörülemez!',
        alternative: 'Genel anestezi veya USG kılavuzlu periferik sinir bloğu',
      },
      {
        agent: 'Azot Protoksit (N₂O) & Oturur (Beach-Chair) Pozisyon',
        detail: 'N₂O dural defekt veya yakın EBP/cerrahi sonrası gelişebilecek pnömosefaliyi hızla genişletir; oturur pozisyon herniasyon/SDH tetikler!',
        alternative: 'O₂/Hava ile dengeli Sevofluran veya Propofol TIVA + sırtüstü düz (0°) pozisyon',
      },
      {
        agent: 'Subdural Hematom (SDH) Dışlanmadan Antikoagülan / Antiplatelet / Trombolitik Başlanması',
        detail: 'SIH hastalarının %20–40’ında subdural koleksiyon vardır; körlemesine antikoagülasyon katastrofik akut subdural kanama yapar!',
        alternative: 'MRG ile SDH dışlanana kadar yalnızca mekanik VTE profilaksisi (IPC); CVST varsa nöroloji/beyin cerrahisiyle antikoagülasyon',
      },
      {
        agent: 'Rebound İntrakraniyal Hipertansiyonda (RIH) Tekrarlayıcı EBP Uygulanması',
        detail: 'EBP sonrası yatınca artan yeni baş ağrısı yüksek basınç kaynaklıdır; ikinci EBP KİB’i tehlikeli düzeye çıkarır!',
        alternative: 'Baş 30° yukarı + kısa süreli Asetazolamid (250–500 mg) + gerekirse göz dibi/papilödem kontrolü',
      },
    ],
    caution: [
      {
        agent: 'Laparoskopik Pnömoperitonyum & Yüksek PEEP Ventilasyonu',
        detail: 'Artmış intraabdominal ve epidural venöz basınç dural yırtığı ve BOS–venöz fistül akışını bozabilir.',
        alternative: 'En düşük insuflasyon basıncı (≤ 10–12 mmHg), PEEP ≤ 5 cmH₂O ve kısa cerrahi süre',
      },
      {
        agent: 'Güçlü Diüretikler (Furosemid / Asetazolamid — Aktif SIH Fazında!)',
        detail: 'Aktif düşük BOS basıncı döneminde diürez ve BOS üretim baskılanması beyin sarkmasını şiddetlendirir (Asetazolamid yalnızca EBP sonrası REBOUND KİB’de kullanılır!).',
        alternative: 'Aktif SIH’de yeterli izotonik hidrasyon ve gerekirse semptomatik kafein',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA veya O₂/Hava + Sevofluran + Remifentanil + IV Lidokain + Güçlü İkili PONV Profilaksisi',
        detail: 'Pürüzsüz, öksürüksüz, kusmasız entübasyon/ekstübasyon ve berrak erken nörolojik muayene imkanı sunar.',
      },
      {
        agent: 'USG Kılavuzlu Periferik Sinir Blokları (Ekstremite Cerrahilerinde)',
        detail: 'Hem dural ponksiyondan hem de entübasyon/ekstübasyon Valsalva piklerinden tamamen kaçınır!',
      },
      {
        agent: 'Dengeli İzotonik Kristalloidler + Kafein (Semptomatik Destek) & RIH’de Asetazolamid',
        detail: 'Aktif fazda BOS üretimini destekler; EBP sonrası rebound yüksek basınçta ise Asetazolamid hızla rahatlatır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Antikoagülanlar & Antiplateletler (EBP Planlanıyorsa veya Eşlik Eden CVST/Kardiyak Nedenle)',
        action: 'individualize',
        actionLabel: 'EBP ÖNCESİ ASRA 2025 ŞART · SDH vs CVST MRG İLE NETLEŞTİR!',
        timing: 'EBP bir nöroaksiyel girişimdir — ASRA 2025 kesme süreleri kesin uygulanır',
        rationale: 'Epidural hematom ve subdural kanama riskini CVST tromboz riskiyle dengeler.',
      },
      {
        drugClass: 'Asetazolamid (Yakın EBP Sonrası Rebound İntrakraniyal Hipertansiyon İçin Kullanılıyorsa)',
        action: 'continue',
        actionLabel: 'RIH VARSA DEVAM (PRE-OP K⁺ & KAN GAZI KONTROLÜ!)',
        timing: 'Sabah dozu devam; elektrolitler ve bikarbonat kontrol edilir',
        rationale: 'Rebound KİB ve papilödem kontrolünü sürdürür.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Komplike SIH (Subdural Hematom > 1 cm / Orta Hat Şifti, Ağır Brain Sagging / Bilinç Bulanıklığı veya CVST)',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF NON-ACİL CERRAHİLERİ MUTLAK ERTELE — Önce Nöroloji / Beyin Cerrahisi!',
      detail: 'Subdural kanama ve beyin sapı herniasyonu ölümcüldür; önce EBP/kaçak onarımı ve komplikasyon tedavisi yapılır.',
    },
    {
      condition: 'Semptomatik Aktif SIH (Özellikle Oturur Pozisyon, Laparoskopi veya Nöroaksiyel Gerektiren Elektif Cerrahi)',
      decision: 'defer',
      decisionLabel: 'TERCİHEN ERTELE — Önce Epidural Kan Yaması (EBP) / Kaçak Kapatılması',
      detail: 'Kaçak kapatıldıktan sonra perioperatif pozisyon ve nöroaksiyel güvenliği belirgin artar.',
    },
    {
      condition: 'Tam Remisyonda SIH veya Komplikasyonsuz Aktif SIH’de Acil/Zorunlu Cerrahi',
      decision: 'proceed',
      decisionLabel: 'SPİNAL & OTURUR POZİSYON YASAĞI + VALSALVA KORUMASIYLA DEVAM',
      detail: 'Genel anestezi (veya periferik blok), sırtüstü düz/hafif Trendelenburg, PEEP ≤ 5, N₂O yasağı ve iyi hidrasyonla ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Baş ağrısının karakteri (ortostatik mi, yoksa sürekli/yatınca artan hale mi döndü — SDH, CVST veya RIH alarmı!), diplopi (6. sinir), kulak çınlaması/dolgunluğu, boyun ağrısı ve bilinç/bilişsel değişiklikler (brain sagging!) sorgulanır.',
        'Önceki EBP sayısı/tarihi, bilinen kaçak seviyesi (ventral yırtık, divertikül, BOS–venöz fistül) ve kalıtsal bağ dokusu hastalığı bulguları (Marfan/EDS: uzun ekstremiteler, eklem hipermobilitesi, cilt elastisitesi, üfürüm!) muayene edilir.',
      ],
      diagnosticsAndLabs: [
        'Aktif SIH’de güncel kontrastlı Beyin MRG (Bern skoru, brain sagging, bilateral subdural higroma/hematom ve MR Venografi ile CVST dışlaması!) mutlaka görülür.',
        'EBP veya cerrahi öncesi tam kan, koagülasyon (ASRA 2025!), Asetazolamid alıyorsa K⁺/kan gazı ve Marfan/EDS şüphesinde TTE (aort kökü!) kontrol edilir.',
      ],
      optimizationAndConsults: [
        'Cerrahi ekiple oturur pozisyondan kaçınma (sırtüstü düz/hafif Trendelenburg), düşük laparoskopi basıncı ve SDH varsa mekanik VTE profilaksisi önceden planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Aktif SIH’de SPİNAL VE EPİDURAL ANESTEZİDEN KAÇINILIR! Ekstremite cerrahisinde USG kılavuzlu periferik sinir bloğu; diğer tüm cerrahilerde O₂/Hava ile Propofol TIVA veya Sevofluran + Remifentanil genel anestezisi seçilir.',
      ],
      monitoringAndAccess: [
        'Standart monitörizasyon + kapnografi + TOF monitörü; komplike SIH veya majör cerrahide invaziv arter hattı (MAP stabilitesi!) ve bağ dokusu hastalığında USG kılavuzlu nazik vasküler erişim.',
      ],
      airwayManagement: [
        'Öksürüksüz, hipertansif piksiz, pürüzsüz entübasyon (Remifentanil/Fentanil + IV Lidokain 1–1,5 mg/kg + tam nöromusküler blok); Marfan/EDS şüphesinde doku/TMJ travmasını önleyen nazik video laringoskopi!',
      ],
      inductionAndMaintenance: [
        'Propofol + Remifentanil/Fentanil + Rokuronyum; güçlü ikili PONV profilaksisi (Ondansetron + Deksametazon + Propofol TIVA) ile post-op öğürme/kusma kaynaklı Valsalva pikleri tamamen önlenir.',
      ],
      ventilationFluidPosition: [
        'POZİSYON HAYATİDİR: Sırtüstü düz (0°) veya hafif Trendelenburg (−5°); oturur/beach-chair pozisyon MUTLAK ✕! PEEP ≤ 5 cmH₂O, PaCO₂ 35–40 mmHg, N₂O ✕ ve yeterli dengeli izotonik sıvı hidrasyonu.',
      ],
      emergenceAndExtubation: [
        'Derin veya Remifentanil/IV Lidokain destekli tamamen öksürüksüz/ıkınmasız ekstübasyon! Uyanır uyanmaz bilinç düzeyi, pupiller ve 6. sinir/görme muayenesi yapılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'PACU’da hasta erken dönemde düz yatışta (0–15°) tutulur, ortostatik baş ağrısı, kusma, yeni uykuya meyil veya fokal nörolojik bulgu açısından yakından izlenir.',
        'Komplike SIH (SDH / brain sagging) veya genel anestezi sonrası uyanma gecikmesi varsa HDU/YBÜ izlemi ve erken Beyin BT planlanır.',
      ],
      analgesiaStrategy: [
        'Parasetamol + periferik blok + dikkatli opioid + antiemetik (kabızlık ve ıkınmayı önlemek için laksatif ekle!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'EBP veya onarım sonrası 24–72 saatte yatınca/sabah kötüleşen yeni baş ağrısı gelişirse Rebound İntrakraniyal Hipertansiyon (RIH) düşünülür (baş 30° yukarı + Asetazolamid); ani şuur bulanıklığı/sürekli şiddetli ağrıda ise SDH veya CVST için acil BT/MRV çekilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'sih-ebp-vs-pdph-and-rih',
      title: 'Anestezist İçin 2023 Konsensüs Özeti: SIH’de Epidural Kan Yaması (EBP) vs PDPH & Rebound KİB (RIH)',
      badge: 'EBP & RIH',
      tone: 'indigo',
      items: [
        'PDPH vs SIH EBP Hacmi: İyatrojenik lomber ponksiyon baş ağrısında (PDPH) 15–20 mL kan yaması standartken, SIH’de (2023 Multidisipliner Konsensüs) hedef dışı lomber EBP için EN AZ 20 mL ve hasta tolere ettikçe 40 mL’ye kadar yüksek hacim önerilir (sırt/bacak radiküler ağrısı veya basınç hissinde enjeksiyon durdurulur!).',
        'Hedefli (Targeted) EBP & Fistül Farkı: Ventral dural yırtıklarda ve özellikle BOS–venöz fistüllerde (CVF) kör lomber EBP tek başına yetersiz kalabilir; dinamik BT miyelografi / DSM ile lokalize edilen hedef seviyeye floroskopi eşliğinde fibrin yapıştırıcı/hedefli EBP, transvenöz embolizasyon veya mikrocerrahi gerekir.',
        'EBP Güvenliği & ASRA 2025: EBP tam bir nöroaksiyel girişimdir — öncesinde ASRA 2025 antikoagülan/antiplatelet kesme süreleri, enfeksiyon dışlaması ve işlem sonrası 2–24 saat düz yatış + 4–6 hafta ağır kaldırma/Valsalva yasağı uygulanır.',
        'Rebound İntrakraniyal Hipertansiyon (RIH — %25–30!): Başarılı EBP veya kaçak kapatılması sonrası 24–72 saat içinde baş ağrısının karakteri TAM TERSİNE döner (yatınca ve sabah artan frontal/periorbital ağrı, bulantı, bulanık görme!). “Kaçak açıldı” sanıp tekrar EBP YAPMA → baş 30° yukarı + kısa süreli Asetazolamid!',
      ],
    },
    {
      id: 'csf-pressure-trilogy-comparison',
      title: 'BOS Dinamiği Üçlemesi Tek Bakışta: IIH vs NPH vs SIH Nöroaksiyel & Pozisyon Karşılaştırması',
      badge: 'BOS Üçlemesi',
      tone: 'teal',
      items: [
        'İdiyopatik İntrakraniyal Hipertansiyon (IIH · Yüksek BOS): Kitle yok → SPİNAL / YAVAŞ EPİDURAL GÜVENLİ (LP şant & venöz stent DAPT hariç!). Pozisyon: BAŞ 15–30° YUKARI! İlaç: Asetazolamid (NAGMA/K⁺ ↓).',
        'Normal Basınçlı Hidrosefali (NPH · Normal Basınç / Ventrikülomegali): Şantsız/VP şantta SPİNAL GÜVENLİ (LP şant & aşırı drenaj subdural hematomu hariç!). Ana odak: Geriatrik Deliryum (POD) & programlanabilir manyetik şant!',
        'Spontan İntrakraniyal Hipotansiyon (SIH · Düşük BOS Hacmi): Aktif SIH’de SPİNAL / LOMBER PONKSİYON MUTLAK ✕ (herniasyon & SDH)! Pozisyon: OTURUR ✕ → DÜZ (0°) veya HAFİF TRENDELENBURG (−5°)!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Beyin Sarkması (Brain Sagging) / Tonsiller Herniasyon & Subdural Hematom Krizi vs Rebound KİB',
    subtitle: 'Oturur Pozisyon veya Yanlışlıkla Yapılan Dural Ponksiyon Sonrası Ani Koma / Bradikardi Kurtarma',
    triggers: [
      'Aktif SIH’de oturur (beach-chair) pozisyon verilmesi veya yanlışlıkla spinal anestezi/dural ponksiyon yapılması',
      'Şiddetli ekstübasyon öksürüğü/kusma veya antikoagülan kullanımı sonrası subdural köprü ven yırtılması',
    ],
    recognition: [
      'AKUT BEYİN SARKMASI / HERNİASYON / SDH: Ani bilinç kaybı/uyanma gecikmesi, hızla düşen GKS, yeni anizokori, bradikardi/aritmi, deserebre postür veya fokal hemiparezi!',
      'REBOUND KİB (EBP SONRASI): Bilinç açık, yatınca/sabah artan şiddetli frontal-periorbital ağrı, bulantı ve görme bulanıklığı!',
    ],
    immediateSteps: [
      '1. AKUT BEYİN SARKMASI / HERNİASYONDA İLK SANİYE MANEVRASI — TRENDELENBURG POZİSYONU!: Klasik KİBAS’ın tam tersine, akut beyin sarkmasında hastayı DERHAL 15–30° BAŞ-AŞAĞI (TRENDELENBURG) pozisyona getir! (Yerçekimini tersine çevirerek beyin sapını yukarı taşır ve çoğu olguda dakikalar içinde bilinç/bradikardiyi düzeltir!)',
      '2. HAVA YOLU, SIVI & ACİL GÖRÜNTÜLEME: Hava yolunu güvenceye al, normokapni (PaCO₂ 35–40) ve normotansiyon (MAP ≥ 75) sağla, 500–1000 mL dengeli izotonik sıvı ver ve ACİL BEYİN BT (büyük akut subdural hematom vs izole ağır beyin sarkması ayrımı!) çek!',
      '3. KESİN KURTARMA (BEYİN CERRAHİSİ & ACİL YÜKSEK HACİMLİ EBP): İzole ağır beyin sarkması ise acil yüksek hacimli EBP (20–40 mL) veya intratekal izotonik salin infüzyonu hayat kurtarır; kitle etkili akut subdural hematom varsa acil cerrahi drenaj + eşzamanlı kaçak onarımı planlanır (yalnızca hematomu boşaltıp kaçağı kapatmamak nüks ve herniasyon yapar!).',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Perioperatif Hipotansiyon & Acil Müdahale Protokolünü Aç',
  },
  quickChecklist: [
    'Aktif SIH’de spinal anestezi ve lomber ponksiyon kesinlikle dışlandı (genel anestezi veya periferik sinir bloğu planlandı!)',
    'Pre-op güncel kontrastlı Beyin MRG ile subdural hematom (%20–40), ağır beyin sarkması ve CVST (%2) dışlandı; antikoagülan/VTE kararı MRG’ye göre verildi',
    'Kalıtsal bağ dokusu hastalığı (Marfan / Ehlers-Danlos / Loeys-Dietz → aort kökü & doku kırılganlığı) sorgulandı',
    'Oturur (beach-chair) pozisyon ve N₂O yasaklandı; sırtüstü düz (0°) veya hafif Trendelenburg (−5°), PEEP ≤ 5, öksürüksüz/kusmasız uyanma ve iyi izotonik hidrasyon planlandı',
    'EBP yapılacaksa ASRA 2025 + 20–40 mL yüksek hacim ve EBP sonrası %25–30 Rebound KİB (yatınca artan ağrı → Asetazolamid, tekrar EBP ✕!) farkındalığı sağlandı',
  ],
  contextualLinks: [
    {
      label: 'İdiyopatik İntrakraniyal Hipertansiyon — IIH (Tam Tersi Nöroaksiyel Kuralı & Rebound KİB)',
      href: '#arac=comorbidities&sub=idiopathic-intracranial-hypertension',
      badge: 'Nöroloji',
    },
    {
      label: 'Chiari Malformasyonu — Tip I–II & Siringomiyeli (“Pseudo-Chiari” Ayırımı)',
      href: '#arac=comorbidities&sub=chiari-malformation',
      badge: 'Nöroloji',
    },
    {
      label: 'Normal Basınçlı Hidrosefali — NPH (BOS Dinamiği & Aşırı Drenaj Subdural Hematomu)',
      href: '#arac=comorbidities&sub=normal-pressure-hydrocephalus',
      badge: 'Nöroloji',
    },
    {
      label: 'Aort Anevrizması (Marfan / Ehlers-Danlos Bağ Dokusu Hastalığı Taraması)',
      href: '#arac=comorbidities&sub=aortic-aneurysm',
      badge: 'Aort',
    },
    {
      label: 'Venöz Tromboembolizm — VTE (Serebral Venöz Sinüs Trombozu vs SDH İkilemi)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Venöz',
    },
    {
      label: 'İnme / Stroke (Serebral Perfüzyon & Akut Nörolojik Kötüleşme)',
      href: '#arac=comorbidities&sub=stroke',
      badge: 'Nöroloji',
    },
    {
      label: 'Asetazolamid Protokolü (EBP Sonrası Rebound İntrakraniyal Hipertansiyon Tedavisi)',
      href: '#tedavi=acetazolamide',
      badge: 'İlaç',
    },
    {
      label: 'Lidokain Protokolü (Öksürüksüz Entübasyon & Ekstübasyon Valsalva Koruması)',
      href: '#tedavi=lidocaine',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (N₂O’suz TIVA & Güçlü PONV Koruması)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Remifentanil Protokolü (Pürüzsüz, Öksürüksüz Hava Yolu Kontrolü)',
      href: '#tedavi=remifentanil',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Cheema S, Anderson J, Angus-Leppan H, et al. Multidisciplinary consensus guideline for the diagnosis and management of spontaneous intracranial hypotension. J Neurol Neurosurg Psychiatry. 2023;94(10):835-843.',
      type: 'guideline',
      note: 'SIH tanı/yönetim konsensüsü: hedef dışı yüksek hacimli EBP (20–40 mL), BOS–venöz fistüller, SDH/CVST komplikasyonları ve %25–30 Rebound İntrakraniyal Hipertansiyon yönetimi.',
    },
    {
      citation:
        'Schievink WI. Spontaneous intracranial hypotension. N Engl J Med. 2021;385(23):2173-2178 & Orphanet Rare Disease Database (ORPHA:443180).',
      type: 'orphan',
      note: 'ORPHA:443180 patofizyoloji (ventral yırtık, divertikül, CVF), bağ dokusu hastalıkları (Marfan/EDS) ilişkisi ve akut beyin sarkmasında Trendelenburg kurtarma manevrası.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Kopp SL, et al. ASRA 2025 Regional Anesthesia Antithrombotic Guidelines.',
      type: 'textbook',
      note: 'Aktif SIH’de nöroaksiyel kontrendikasyonu, oturur pozisyon/Valsalva/N₂O yasağı ve EBP öncesi ASRA 2025 antitrombotik güvenlik süreleri.',
    },
  ],
};
