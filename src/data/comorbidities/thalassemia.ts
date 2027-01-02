import { ComorbidityDefinition } from '../../types/comorbidities';

export const thalassemia: ComorbidityDefinition = {
  id: 'thalassemia',
  name: 'Talasemiler — β / α Talasemi Majör & İntermedia (ORPHA:848 · Cooley Zor Hava Yolu · Kardiyak T2* MRG · Şelasyon · Epidural EMH & Post-Splenektomi Tromboz)',
  englishName: 'Thalassemia Syndromes (β-Thalassemia Major/Intermedia & HbH Disease · ORPHA:848)',
  shortCode: 'Talasemiler',
  category: 'hematolojik_onkolojik',
  categoryName: 'Hematolojik & Onkolojik',
  secondaryCategories: ['kardiyovaskuler', 'endokrin_metabolik'],
  isOrphan: true,
  orphaCode: 'ORPHA:848',
  aliases: [
    'Thalassemia',
    'Beta Thalassemia',
    'Alpha Thalassemia',
    'Talasemi',
    'Talasemi Majör',
    'Talasemi İntermedia',
    'Talasemi Minör',
    'Akdeniz Anemisi',
    'Cooley Anemisi',
    'HbH Hastalığı',
    'TDT',
    'NTDT',
    'Deferasiroks',
    'Deferipron',
    'Deferoksamin',
    'Ekstramedüller Hematopoez',
    'ORPHA:848',
  ],
  tags: [
    {
      label: 'Öksüz Hastalık (ORPHA:848) · Cooley Maksillofasiyal Ekspansiyon = ZOR HAVA YOLU (VL/FOB) & Kırılgan Diş / Osteoporoz!',
      tone: 'rose',
    },
    {
      label: 'Kardiyak Demir Birikimi (T2* MRG < 10 ms → ERTELE!) · Restriktif KMP · Malign Aritmi & Pulmoner HT (TTE!)',
      tone: 'amber',
    },
    {
      label: 'Epidural / Paraspinal EMH Kitleleri → Nöraksiyel Öncesi MRG · Şelatör Tuzakları (Deferipron Nötropeni · Deferasiroks Böbrek)!',
      tone: 'indigo',
    },
    {
      label: 'Çoklu Endokrinopati (DM · ↓Ca²⁺ Hipoparatiroidizm · Adrenal!) · TDT Hedef Hb ≥ 10 · Rh/Kell Kan & Splenektomi VTE / OPSI!',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'TIF 2021–2023 Guidelines (TDT & NTDT) · OrphanAnesthesia (ORPHA:848) · AHA Cardiac Iron Consensus · Stoelting 8th Ed.',
  summary:
    'β- veya α-globin zincir sentez defektine bağlı talasemi sendromları (ORPHA:848 — TDT/Majör, NTDT/İntermedia, HbH); inefektif eritropoez sonucu maksillofasiyal deformite (zor hava yolu), paraspinal/epidural ekstramedüller hematopoez (EMH) kitleleri ve kırılgan osteoporoz oluştururken, kronik transfüzyon veya artmış bağırsak demir emilimi kardiyak/hepatik/endokrin hemosiderozise yol açar. Perioperatif anestezi yönetimi; kardiyak MRG T2* ve TTE ile gizli demir kardiyomiyopatisi/pulmoner HT taramasına, TDT’de hedef Hb ≥ 10 g/dL için genişletilmiş Rh/Kell uyumlu kana, nöraksiyel öncesi epidural EMH dışlanmasına, endokrin/şelatör (↓Ca²⁺, adrenal, Deferipron nötropenisi) kontrolüne ve splenektomili hastada OPSI/VTE korumasına dayanır.',
  redFlagBanner: {
    title: 'Talasemide (ORPHA:848) 5 Kritik Perioperatif Anestezi Kuralı',
    message:
      '1) Maksillofasiyal Ekstramedüller Hematopoez (Cooley Yüzü) & Zor Hava Yolu + Osteoporoz: Kemik iliği ekspansiyonu maksilla/zigoma hiperplazisi, protrüze üst kesici dişler, yüksek dar damak, maloklüzyon ve nazofaringeal lenfoid hipertrofiye yol açar — özellikle yetersiz transfüze veya NTDT hastalarda ZOR MASKE VENTİLASYONU ve ZOR ENTÜBASYON bekle! Video laringoskop ve uyanık fiberoptik ekipmanını hazır tut; nazotrakeal entübasyonda aşırı kanama/epistaksis riskini unutma ve ağır osteoporoz nedeniyle laringoskopi ile pozisyonlamada diş/çene/patolojik kırık travmasından kaçın! 2) Kardiyak Demir Birikimi (Kardiyak MRG T2*!) — Başlıca Ölüm Nedeni: Miyokardiyal hemosiderozis sinsi restriktif/diyastolik kardiyomiyopati, EF düşüşü, pulmoner hipertansiyon (özellikle splenektomili NTDT!) ve ölümcül aritmiler (AF, AV blok, VT/VF) yapar — normal ferritin kardiyak demiri DIŞLAMAZ! Kardiyak MRG T2* < 20 ms miyokard demir yüklenmesini, T2* < 10 ms ise yüksek akut kalp yetersizliği/aritmi riskini gösterir (elektif cerrahiyi ertele, yoğun şelasyon sağla; akut kalp yetersizliğinde sürekli IV Deferoksamin hayat kurtarır!). 3) Paraspinal / Epidural EMH Kitleleri & Nöraksiyel Blok Öncesi MRG Zorunluluğu: Özellikle transfüzyon bağımlı olmayan (NTDT / intermedia) hastalarda torakolomber paraspinal ve EPİDURAL ekstramedüller hematopoez (EMH) kitleleri spinal kanalı daraltabilir — sırt ağrısı, alt ekstremite güçsüzlüğü/parestezisi veya bilinen EMH öyküsü varsa spinal MRG görülmeden nöraksiyel blok YAPMA (hem spinal kord basısı hem de hipervasküler kitleye bağlı katastrofik epidural hematom riski!). 4) Çoklu Endokrinopati (Hipokalsemi · DM · Adrenal · Tiroid) & Demir Şelatör Tuzakları: Demir birikimi paratiroid (hipokalsemi → uzun QT, laringospazm, miyokard depresyonu!), pankreas (DM), hipofiz/adrenal (sekonder adrenal yetmezlik → stres doz Hidrokortizon!) ve tiroidi (hipotiroidizm!) tutar — pre-op iCa²⁺, glukoz, TSH ve sabah kortizol mutlaka tara! Şelatörlerde: Deferipron AGRANÜLOSİTOZ/nötropeni (ANC < 1.500 ise enfeksiyon/erteleme!), Deferasiroks nefrotoksisite ve GİS ülser (NSAİİ ✕!), hızlı IV Deferoksamin ise hipotansiyon ve yüksek dozda Yersinia enterocolitica sepsisi yapabilir! 5) Preoperatif Transfüzyon (TDT Hedef Hb ≥ 10 g/dL), Alloimmünizasyon, Splenektomi VTE/OPSI & HbH Oksidan Yasağı: TDT (Majör) hastada pre-op Hb ≥ 10,0 g/dL hedeflenir (kalp yetersizliği varsa diüretik eşliğinde yavaş transfüzyon — TACO ✕!). Yüksek alloimmünizasyon nedeniyle lökosit-filtreli, genişletilmiş Rh (C, c, E, e) + Kell uyumlu ES günler öncesinden hazırlanır. Splenektomili hastalarda kapsüllü bakteri sepsisi (OPSI → mutlak asepsi/erken antibiyotik!) ve şiddetli tromboembolizm riski (post-op LMWH + mekanik VTE profilaksisi!) vardır. α-Talasemi (HbH hastalığı) olanlarda ise kararsız β4 tetramerleri nedeniyle oksidan ilaçlar (Prilokain, Benzokain, Sulfonamidler) akut hemoliz tetikler — KESİN ✕!',
  },
  cockpitHighlights: [
    {
      label: 'Hava Yolu & Nöraksiyel',
      value: 'Cooley VL/FOB · EMH MRG',
      detail: 'Maksiller protrüzyon = zor hava yolu! NTDT’de sırt ağrısı/nörolojik bulgu varsa epidural EMH dışlanmadan nöraksiyel ✕!',
      tone: 'rose',
    },
    {
      label: 'Kardiyak Demir (T2*)',
      value: 'T2* < 10 ms Ertele · TTE',
      detail: 'Normal ferritin kalbi dışlamaz! Restriktif KMP, malign aritmi ve PHT (splenektomi!) tara; akut KY’de IV Deferoksamin!',
      tone: 'amber',
    },
    {
      label: 'Endokrin & Şelatörler',
      value: '↓Ca²⁺ · Kortizol · ANC!',
      detail: 'Hipoparatiroidizm (iCa²⁺!), DM, adrenal/tiroid tara! Deferipron → nötropeni (ANC!); Deferasiroks → böbrek/NSAİİ ✕!',
      tone: 'indigo',
    },
    {
      label: 'Kan · Splenektomi & HbH',
      value: 'Hb ≥ 10 · Rh/Kell · LMWH',
      detail: 'TDT’de pre-op Hb ≥ 10 (yavaş/TACO ✕!) · Splenektomide OPSI + yüksek VTE · HbH’de oksidan ilaç (Prilokain) ✕!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'β-Talasemi Fenotipleri (TDT vs NTDT vs Minör) ve α-Talasemi (HbH): β-globin eksikliğinde serbest kalan α-zincirleri eritroid öncüllerde çökerek kemik iliği içi yıkıma (inefektif eritropoez) ve ağır hemolitik anemiye yol açar. Transfüzyon Bağımlı Talasemi (TDT / β-Talasemi Majör — Cooley anemisi) yaşam boyu düzenli transfüzyon ve şelasyon gerektirir; Transfüzyon Bağımlı Olmayan Talasemi (NTDT / β-Talasemi İntermedia) daha belirgin ekstramedüller hematopoez (EMH), pulmoner HT, tromboz ve artmış bağırsak demir emilimiyle seyreder. Talasemi Minör (taşıyıcılık) yalnızca hafif mikrositik anemi (Hb 10–12 g/dL, normal RDW/ferritin) yapar — anestezi riskini artırmaz ama demir eksikliği sanılıp gereksiz demir verilmemelidir! α-Talasemi (3 gen delesyonu = HbH hastalığı) kararsız β4 tetramerleriyle oksidatif streste akut hemolize girer.',
    'Kardiyak ve Sistemik Demir Birikimi (Hemosiderozis): Her 1 ünite ES yaklaşık 200–250 mg demir taşır ve insan vücudunun fizyolojik demir atılım yolu yoktur (NTDT’de ise düşük hepsidin nedeniyle bağırsaktan aşırı demir emilir!). Transferrin doyduğunda serbest non-transferrin bağlı demir (NTBI) L-tipi Ca²⁺ kanallarından miyokarda girer → oksidatif hasar, restriktif/dilate kardiyomiyopati, ileti bloğu ve fatal ventriküler aritmiler oluşturur. Karaciğer (fibrozis, siroz, hepatik sentez bozukluğu!) ve endokrin bezler (pankreas, paratiroid, tiroid, hipofiz/gonad/adrenal) eş zamanlı tutulur.',
    'İskelet Ekspansiyonu, Ekstramedüller Hematopoez (EMH) & Osteoporoz: Yüksek EPO uyarısı kemik iliği boşluklarını genişleterek kraniyofasiyal deformite (maksiller protrüzyon, frontal bossing — zor hava yolu!), kortikal incelme/ağır osteoporoz (patolojik kırık riski!) ve paraspinal/torakal/epidural tümör benzeri EMH kitleleri oluşturur. Epidural EMH kitleleri spinal kord kompresyonu ve nöraksiyel girişimde yoğun kanama nedenidir.',
    'Post-Splenektomi Hiperkoagülabilite, Pulmoner HT & OPSI: Splenektomi sonrası dolaşımda kalan fosfatidilserin pozitif anormal eritrositler, trombositoz ve endotel aktivasyonu derin venöz/arteriyel tromboz (DVT, PE, portal ven trombozu!) ile kronik tromboembolik/hemolitik pulmoner hipertansiyon riskini dramatik artırır; aynı zamanda kapsüllü bakterilere (S. pneumoniae, H. influenzae, N. meningitidis) karşı fulminan OPSI sepsisi gelişebilir.',
  ],
  severityClassification: {
    title: 'Talasemi Fenotipi, Kardiyak Demir Yükü (T2* MRG) ve Anestezi Risk Matrisi',
    rows: [
      {
        stage: 'Fenotip 1 — Talasemi Minör (β veya α Taşıyıcılık · Hb 10–12 g/dL · MCV < 75 fL)',
        criteria:
          'Asemptomatik hafif mikrositik hipokrom anemi, normal ferritin, organ demir birikimi veya yüz deformitesi yok.',
        anestheticImplication:
          'STANDART ANESTEZİ YÖNETİMİ! Rutin pre-op transfüzyon veya şelasyon gerekmez; demir eksikliğiyle karıştırıp gereksiz demir yükleme!',
      },
      {
        stage: 'Fenotip 2 — Stabil TDT / NTDT (Kardiyak T2* > 20 ms · Normal EF · Kompanse Endokrin)',
        criteria:
          'Düzenli şelasyon ve transfüzyon altında, EKG/TTE normal, semptomatik EMH yok, Hb ≥ 9–10 g/dL.',
        anestheticImplication:
          'Zor hava yolu + Rh/Kell uyumlu kan (TDT Hb ≥ 10) + iCa²⁺/glukoz/ANC kontrolü + splenektomi varsa LMWH & aseptik profilaksi ile ilerle.',
      },
      {
        stage: 'Fenotip 3 — Orta Kardiyak Demir (T2* 10–20 ms) veya Belirgin PHT / EMH / Çoklu Endokrinopati',
        criteria:
          'Diyastolik disfonksiyon/aritmi öyküsü, TRV ≥ 2,5–3,0 m/sn, siroz, hipoparatiroidizm/adrenal yetmezlik veya paraspinal EMH.',
        anestheticImplication:
          'KARDİYOLOJİ + HEMATOLOJİ KONSEYİ! İnvaziv arteriyel/kardiyak monitörizasyon, TACO’dan kaçınan yavaş transfüzyon, stres doz steroid, MRG’siz nöraksiyel ✕!',
      },
      {
        stage: 'Fenotip 4 — Ağır Kardiyak Demir Birikimi (T2* < 10 ms · EF < %50 · Aktif Aritmi / Dekompanse KY)',
        criteria:
          '1 yıl içinde yüksek akut kalp yetersizliği ve ani kardiyak ölüm riski; düşük EF, VT/AF veya ciddi ileti bloğu.',
        anestheticImplication:
          'ELEKTİF CERRAHİYİ KESİN ERTELE! Yoğun şelasyon (sürekli IV Deferoksamin ± Deferipron) ile T2* düzelene dek bekle; hayati acilde YBÜ + kardiyak anestezi + IV Deferoksamin!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Kardiyak MRG T2* ve TTE ile Gizli Demir Kardiyomiyopatisini & Pulmoner HT’yi Tara',
      content:
        'Talasemide en sık ölüm nedeni miyokardiyal demir toksisitesidir ve serum ferritini normal/orta olsa bile kalpte ağır birikim bulunabilir! Majör cerrahi öncesi güncel 12-derivasyon EKG, TTE (sistolik/diyastolik fonksiyon + PHT için TRV!) ve mümkünse son 1 yılın Kardiyak MRG T2* sonucu sorgulanır (T2* < 10 ms elektif cerrahide erteleme nedenidir). İntraoperatif sıvı yüklemesinden (TACO/restriktif KY!) ve QT uzatan/aritmojenik ilaçlardan kesin kaçın.',
    },
    {
      number: 2,
      title: 'Cooley Maksillofasiyal Deformitesinde Zor Hava Yolu Hazırla & Nöraksiyel Öncesi EMH’yi Dışla',
      content:
        'Maksiller hiperplazi, protrüze dişler, dar damak ve genişlemiş nazofaringeal lenfoid dokular nedeniyle video laringoskop, fiberoptik bronkoskop ve supraglottik cihazlar masada hazır bulundurulur (nazal yoldan kanama riski yüksektir!). NTDT veya nörolojik/sırt bulgusu olan hastalarda spinal/epidural ekstramedüller hematopoez (EMH) kitleleri MRG ile dışlanmadan nöraksiyel blok uygulanmaz!',
    },
    {
      number: 3,
      title: 'Çoklu Endokrinopatiyi (iCa²⁺ · Glukoz · Kortizol · TSH) ve Demir Şelatör Yan Etkilerini Kontrol Et',
      content:
        'Hipoparatiroidizme bağlı hipokalsemi (iCa²⁺ < 1,05 → uzun QT, hipotansiyon, laringospazm!) indüksiyon öncesi düzeltilmelidir; sekonder adrenal yetmezlik öyküsünde perioperatif stres doz IV Hidrokortizon uygulanır. Deferipron alanlarda mutlaka güncel mutlak nötrofil sayısı (ANC — agranülositoz!), Deferasiroks alanlarda kreatinin/KCFT kontrol edilir (NSAİİ ekleme!) ve Deferoksamin hızlı IV bolustan kaçınılır.',
    },
    {
      number: 4,
      title: 'Genişletilmiş Rh/Kell Uyumlu Kan (TDT Hb ≥ 10), Splenektomi VTE/OPSI Koruması & HbH Oksidan Yasağı',
      content:
        'TDT hastasında preoperatif Hb ≥ 10,0 g/dL hedeflenir; sık transfüzyona bağlı alloantikorlar için lökosit-filtreli, Rh (C, c, E, e) + Kell uyumlu kan günler öncesinden cross-match edilir. Splenektomili hastada erken post-op mekanik + farmakolojik (LMWH) VTE profilaksisi ve kapsüllü bakterilere karşı mutlak asepsi/profilaksi sağlanır; HbH hastalığında (α-talasemi) Prilokain, Benzokain ve oksidan ajanlar yasaklanır!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Hemoglobin & Transfüzyon Dengesi (TACO Koruması!)',
      direction: 'stable',
      target: 'TDT Pre-Op Hb ≥ 10,0 g/dL · KMP Varsa Yavaş İnfüzyon + Diüretik · Genişletilmiş Rh/Kell ES',
      rationale:
        'Düşük Hb dokularda hipoksi ve EMH’yi artırır; ancak restriktif demir KMP’li hastada hızlı kan/sıvı yüklemesi ani akciğer ödemi (TACO) tetikler.',
    },
    {
      parameter: 'Kardiyak Ritim, Preload & Pulmoner Vasküler Direnç',
      direction: 'stable',
      target: 'Sinüs Ritmi · OAB ≥ 65–75 mmHg · Övolemi (Ne Aşırı Sıvı Ne Hipovolemi!) · Hipoksi/Hiperkapni ✕!',
      rationale:
        'Demir birikimli miyokard serttir (diyastolik disfonksiyon) ve sinüs ritmine bağımlıdır; PHT varsa hipoksi/asidoz akut sağ kalp yetmezliği yapar.',
    },
    {
      parameter: 'Elektrolitler, Glukoz & Sıcaklık',
      direction: 'stable',
      target: 'iCa²⁺ ≥ 1,15 mmol/L · K⁺ 4,0–4,5 · Mg²⁺ ≥ 2,0 · Glukoz 110–180 mg/dL · Isı ≥ 36,5 °C',
      rationale:
        'Hipoparatiroidik hipokalsemi ve hipomagnezemi kardiyak hemosideroziste torsades/VT eşiğini düşürür; normotermi hemostazı ve PVR’yi korur.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'α-Talasemi (HbH Hastalığı) Varlığında Oksidan İlaçlar (Prilokain · Benzokain · Sulfonamidler · Nitrofurantoin)',
        detail:
          'Kararsız β4 tetramerleri (HbH) oksidatif stresle hızla çökerek Heinz cisimcikleri ve akut ağır intravasküler hemoliz oluşturur.',
        alternative: 'Bupivakain, Ropivakain veya Lidokain (Prilokain/EMLA kullanma!); oksidan olmayan antibiyotikler.',
      },
      {
        agent: 'Deferasiroks Kullanan veya Sirotik/Renal Tutulumlu Hastada NSAİİ’ler & Hızlı IV Deferoksamin Bolusu',
        detail:
          'Deferasiroks + NSAİİ kombinasyonu akut böbrek hasarı ve ağır GİS kanamasını katlar; hızlı IV Deferoksamin histamin salımıyla şiddetli hipotansiyon yapar.',
        alternative: 'Parasetamol (karaciğer fonksiyonuna uygun dozda!) + rejyonal bloklar; Deferoksamin yalnızca yavaş sürekli IV infüzyonla.',
      },
      {
        agent: 'Kardiyak Demir Birikimi (T2* < 20 ms) veya Hipokalsemide QT Uzatan İlaçlar & Kontrolsüz Hızlı Sıvı/Kan Yüklemesi',
        detail:
          'Haloperidol, yüksek doz Ondansetron/Amiodaron kombinasyonları veya düzeltilmemiş hipokalsemi malign ventriküler aritmi tetikler; hızlı volüm yükü TACO yapar.',
        alternative: 'Deksametazon/düşük doz antiemetik, erken Ca²⁺/Mg²⁺ düzeltmesi ve kontrollü hedefe yönelik sıvı/kan infüzyonu.',
      },
    ],
    caution: [
      {
        agent: 'Nöraksiyel Bloklar (Spinal / Epidural — Özellikle NTDT / İntermedia Hastalarında!)',
        detail:
          'Epidural ekstramedüller hematopoez (EMH) kitleleri spinal kanalı daraltabilir ve aşırı vasküler yapısıyla iğne travmasında ağır epidural hematom yapabilir.',
        alternative: 'Sırt ağrısı, nörolojik bulgu veya bilinen EMH varsa spinal MRG olmadan nöraksiyel blok yapma; periferik sinir/fasyal plan bloklarını tercih et!',
      },
      {
        agent: 'Nazotrakeal Entübasyon & Kırılgan Osteoporotik Kemiklerde Pozisyonlama / Süksinilkolin',
        detail:
          'Maksillofasiyal hiperplazi ve nazofaringeal lenfoid hipertrofi nazal entübasyonda şiddetli kanama yapar; ağır osteoporozda sert pozisyonlama veya yoğun fasikülasyon kırık riski doğurabilir.',
        alternative: 'Oral video laringoskop/fiberoptik entübasyon, kalın jel pedlerle nazik pozisyonlama ve Roküronyum (+ Sugammadeks).',
      },
    ],
    preferred: [
      {
        agent: 'Kardiyostabil Titre Anestezi (Etomidat / Düşük Doz Propofol + Remifentanil / Fentanil + Sevofluran) & Roküronyum / Sugammadeks',
        detail:
          'Demir kardiyomiyopatili veya pulmoner HT’li hastada miyokard depresyonunu ve hemodinamik dalgalanmayı en aza indirir.',
      },
      {
        agent: 'Ultrason Rehberliğinde Periferik Sinir / Fasyal Plan Blokları (TAP / QLB / PECS) + Multimodal Analjezi',
        detail:
          'Epidural EMH riskini ve opioid kaynaklı hipoventilasyonu/hiperkapniyi (PVR artışı!) bypass ederek güvenli analjezi sağlar.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Oral Demir Şelatörleri (Deferasiroks · Deferipron)',
        action: 'individualize',
        actionLabel: 'Majör Cerrahide / Böbrek Hasarı veya Sepsis Riskinde Geçici Ara Ver · Deferipron’da Pre-Op ANC Bak!',
        timing: 'Kısa elektif cerrahide genelde sabah dozu atlanıp oral alım/böbrek fonksiyonu stabil olunca yeniden başlanır; Deferipron’da ANC < 1.500 ise derhal kes + hematoloji!',
        rationale:
          'Perioperatif hipovolemi/hipotansiyon Deferasiroks nefrotoksisitesini artırır; Deferipron agranülositozu ise ölümcül post-op sepsis yaratır.',
      },
      {
        drugClass: 'Subkütan / IV Deferoksamin',
        action: 'continue',
        actionLabel: 'Ağır Kardiyak Demirde (T2* < 10–15 ms / KY) Perioperatif Sürekli IV İnfüzyon Olarak Sürdür (Hızlı Bolus ✕!)',
        timing: 'Hematoloji/kardiyoloji protokolüyle yavaş sürekli IV infüzyon (30–50 mg/kg/24 sa); ateş/ishalde Yersinia sepsisi açısından ara ver + antibiyotik!',
        rationale:
          'Sürekli 24 saatlik IV Deferoksamin toksik serbest kardiyak demiri (NTBI) hızla temizleyerek akut kalp yetersizliği ve aritmileri geri döndürür.',
      },
      {
        drugClass: 'Endokrin Replasmanlar (İnsülin · Kalsiyum/Kalsitriol · Levotiroksin · Hidrokortizon) & Post-Splenektomi Penisilin / Aspirin',
        action: 'continue',
        actionLabel: 'Kesintisiz Devam Et · Sekonder Adrenal Yetmezlikte Stres Doz IV Hidrokortizon Ekle!',
        timing: 'Sabah Levotiroksin/Kalsitriol alınır; adrenal yetmezlikte indüksiyonda 100 mg IV Hidrokortizon + 50 mg/6 sa; splenektomi sonrası VTE LMWH planla.',
        rationale:
          'Atlanan replasmanlar intraoperatif hipokalsemik aritmi, adrenal kriz veya miksödem komasına yol açar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Kardiyak MRG T2* < 10 ms, Aktif Kalp Yetersizliği (EF < %50) / Kontrolsüz Aritmi, Deferipron’a Bağlı Nötropeni (ANC < 1.500), Düzeltilmemiş Ağır Hipokalsemi veya TDT’de Hb < 8–9 g/dL',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele · Yoğun Şelasyon / Transfüzyon / Endokrin & Hematoloji Optimizasyonu Sağla',
      detail:
        'Ağır miyokard demir yükü ve düzeltilmemiş hipokalsemi/anemi anestezi altında ani kardiyak arrest ve refrakter şok riski taşır.',
    },
    {
      condition: 'Stabil TDT (Hb ≥ 10 g/dL, Rh/Kell Kan Hazır) veya NTDT · Kardiyak T2* > 20 ms / Normal TTE · Normal iCa²⁺ & ANC · Zor Hava Yolu ve Splenektomi VTE/OPSI Planı Tamam',
      decision: 'proceed',
      decisionLabel: 'İlerlenebilir (VL/FOB Hazır · Yavaş Dengeli Sıvı · Endokrin & VTE Koruması)',
      detail:
        'Kardiyak, endokrin ve immünohematolojik optimizasyon tamamlandığında cerrahi güvenle gerçekleştirilebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Fenotip (TDT/NTDT/Minör/HbH), transfüzyon sıklığı ve alloantikor öyküsü, şelasyon rejimi (Deferasiroks/Deferipron/Deferoksamin), splenektomi ve aşı durumu (pnömokok/meningokok/Hib), tromboz/PHT öyküsü, maksillofasiyal zor hava yolu muayenesi (protrüze dişler, ağız açıklığı, Mallampati!) ve sırt ağrısı/alt ekstremite nörolojik bulguları (epidural EMH!) değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Tam kan + ANC (Deferipron nötropenisi!) + trombosit (post-splenektomi trombositoz!), genişletilmiş kan grubu/antikor tarama (Rh C,c,E,e + Kell!), Ferritin, KCFT/albümin/PT-INR (hepatik hemosiderozis/siroz!), kreatinin/eGFR (Deferasiroks!), iCa²⁺/Mg²⁺/PO₄³⁻/PTH, açlık glukozu/HbA1c (HbA1c transfüzyonda yanıltıcı olabilir — fruktozamin/glukoz profili!), TSH/sT4, sabah kortizol, 12-derivasyon EKG (QTc/AV blok!), TTE (EF, diyastolik fonksiyon, TRV!) ve güncel Kardiyak/Hepatik MRG T2* raporları incelenir.',
      ],
      optimizationAndConsults: [
        'Hematoloji (TDT pre-op Hb ≥ 10 g/dL hedefi, yavaş ES transfüzyonu ve şelasyon planı), Kardiyoloji (T2* < 20 ms, PHT veya aritmi varsa) ve Endokrinoloji (hipokalsemi/DM/adrenal) konsültasyonu yapılır; bilinen/şüpheli EMH’de nöraksiyel öncesi spinal MRG istenir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Kardiyostabil Genel Anestezi ± US-Rehberli Periferik Bloklar: NTDT veya nörolojik bulgusu olan hastalarda epidural EMH kitleleri MRG ile dışlanmadan nöraksiyel bloktan kaçınılır; güvenli analjezi için periferik/fasyal plan blokları ve kardiyostabil genel anestezi tercih edilir.',
      ],
      monitoringAndAccess: [
        '5-Derivasyon EKG (QTc/aritmi/ST izlemi!), Çekirdek Isı Probu, İdrar Çıkışı ve Kardiyak Demir Yükü / PHT / Majör Cerrahide İnvaziv Arteriyel Hat (seri AKG, iCa²⁺, Hb, laktat!) ± TTE/TEE. Kronik transfüzyon nedeniyle zor periferik damar yolu beklenir — US-rehberli IV/santral yol (port-a-cath varsa mutlak steril erişim!) planlanır.',
      ],
      airwayManagement: [
        'Cooley Yüzü Zor Hava Yolu Protokolü: Video laringoskop ve fiberoptik bronkoskop hazır tutulur; maksiller çıkıntı ve kırılgan üst kesici dişleri korumak için nazik laringoskopi yapılır (diş koruyucu!). Nazofaringeal lenfoid hipertrofi ve vasküler EMH nedeniyle kör nazotrakeal entübasyondan kaçınılır.',
      ],
      inductionAndMaintenance: [
        'Yavaş Titre İndüksiyon + Aritmi/TACO Koruması: Restriktif kardiyomiyopatide preload’ı koruyan, taşikardi ve hipotansiyondan kaçınan yavaş titre indüksiyon uygulanır. Sekonder adrenal yetmezlikte stres doz IV Hidrokortizon verilir; iCa²⁺ ≥ 1,15 mmol/L ve normoglisemi sürdürülür; HbH hastalığında oksidan ajanlar (Prilokain!) kesinlikle kullanılmaz.',
      ],
      ventilationFluidPosition: [
        'PVR Korumalı Ventilasyon · Kısıtlı Dengeli Sıvı · Osteoporoz Pozisyonlaması: PHT varsa hipoksi, hiperkapni ve yüksek PEEP’ten kaçınılır. Restriktif demir KMP’de aşırı sıvı/hızlı ES yüklemesi ani akciğer ödemi (TACO) yaptığından sıvılar dikkatle titre edilir; ağır osteoporoz ve patolojik kırık riski nedeniyle ekstremiteler ve omurga kalın jel pedlerle desteklenir.',
      ],
      emergenceAndExtubation: [
        'Normotermik, Tam Nöromusküler Geri Dönüşlü ve Atravmatik Ekstübasyon: Zor hava yolu olan hastada tam uyanık ve TOF ≥ 0,9 (Sugammadeks!) doğrulamasıyla ekstübasyon yapılır; hipokalsemiye bağlı laringospazm açısından ekstübasyon öncesi iCa²⁺ kontrol edilir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Telemetri / HDU İzlemi & Gecikmiş Hemoliz / TACO Taraması: Kardiyak demir birikimi (T2* < 20 ms), PHT, zor hava yolu veya majör cerrahi sonrası ilk 24–48 saat telemetri (aritmi/QTc!) ve sıvı dengesi takibiyle HDU/YBÜ’de izlenir.',
      ],
      analgesiaStrategy: [
        'NSAİİ’siz (Deferasiroks/Siroz!) Multimodal Analjezi: Parasetamol (hepatik rezerve uygun dozda!), US-rehberli periferik bloklar ve titre opioidlerle ağrı kontrolü sağlanır; aşırı sedasyon ve hipoventilasyon (PHT kötüleşmesi!) önlenir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Zorunlu VTE Profilaksisi, OPSI Uyanıklığı & Şelatör/Endokrin Devamı: Splenektomili hastalarda kanama kontrolü sağlanır sağlanmaz LMWH + pnömatik kompresyon başlatılır; post-op ateş/titreme varsa derhal kan kültürü + geniş spektrumlu antibiyotik (OPSI ve Deferoksamin alanlarda Yersinia kapsayıcı!) başlanır. Oral alım ve böbrek/karaciğer fonksiyonu normale dönünce şelatörler yeniden düzenlenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'thalassemia-anesthesia-pearls',
      title: 'Talasemi Anestezisinde 4 Kritik Ameliyathane İncisi',
      badge: 'TIF · ORPHA:848 · Kardiyak T2*',
      tone: 'indigo',
      items: [
        '1. “Ferritin 900, Kalp Temizdir” Yanılgısı: Serum ferritini karaciğer demirini kabaca yansıtsa da kardiyak demir birikimiyle korelasyonu zayıftır — ferritini 1.000’in altında olan bir TDT hastasında bile Kardiyak MRG T2* < 10 ms olabilir! Kalp riskini yalnızca T2* MRG + TTE/EKG dışlar.',
        '2. Transfüzyon Bağımlı Olmayan Talasemi (NTDT) ≠ “Hafif ve Risksiz”: NTDT (intermedia) hastaları düzenli transfüzyon almadıkları için kemik iliği baskılanmaz — sonuçta TDT’den çok daha belirgin Cooley yüzü (zor hava yolu!), daha sık epidural EMH kitleleri (nöraksiyel riski!), daha sık pulmoner HT ve splenektomi sonrası daha yüksek tromboz riski taşırlar!',
        '3. Talasemide HbA1c Güvenilmezdir: Düzenli allojenik ES transfüzyonu ve kısalmış eritrosit ömrü HbA1c değerini yapay olarak düşük gösterir — diyabetik talasemi hastasının glisemik kontrolü HbA1c yerine açlık/tokluk glukoz profili ve serum fruktozamin ile değerlendirilir!',
        '4. Splenektomili Talasemi = İkili Saatli Bomba (OPSI + Tromboz): Splenektomi yapılmış bir talasemi hastasında post-op hafif bir ateş bile saatler içinde fulminan pnömokok/meningokok şokuna (OPSI) dönüşebilir; eş zamanlı olarak reaktif trombositoz ve prokoagülan eritrosit membranları nedeniyle post-op LMWH profilaksisi asla atlanmamalıdır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Kardiyak Demir Dekompansasyonu / Malign Aritmi veya Cooley Zor Hava Yolu Krizi',
    subtitle: 'Akut Demir KMP/Aritmide Sürekli IV Deferoksamin + iCa²⁺/Mg²⁺ + Kardiyoversiyon · Zor Hava Yolunda Erken VL/FOB/SGA!',
    triggers: [
      'Ağır miyokard demir yükü (T2* < 10–15 ms) veya düzeltilmemiş hipokalsemi zemininde intra/postoperatif VT/VF, yüksek dereceli AV blok veya akut akciğer ödemi (TACO/restriktif KY)',
      'Cooley maksillofasiyal ekspansiyon ve nazofaringeal lenfoid hipertrofi nedeniyle beklenmedik zor maske ventilasyonu / zor entübasyon veya post-splenektomi fulminan OPSI şoku',
    ],
    recognition: [
      'KARDİYAK DEMİR KRİZİ: Yeni başlangıçlı ventriküler taşikardi/fibrilasyon, dirençli AF, uzamış QTc, hızla gelişen pembe köpüklü akciğer ödemi (TACO) ve vazopresöre dirençli düşük debi şoku.',
      'HAVA YOLU / OPSI: Maksiller protrüzyonla Cormack-Lehane 3–4 ve epistaksis; post-op ani yüksek ateş, taşikardi, purpura/hipotansiyon ve hızlı laktik asidoz (OPSI!).',
    ],
    immediateSteps: [
      '1. ZOR HAVA YOLU KRİZİNDE: Tekrarlayan travmatik direkt laringoskopi ve kör nazal girişimi derhal bırak (diş kırığı/kanama!) — ikinci nesil supraglottik hava yolu (SGA) ile oksijenasyonu güvenceye al, video laringoskop veya fiberoptik bronkoskopla entübe et (CICO protokolü!).',
      '2. AKUT KARDİYAK DEMİR DEKOMPANSASYONU / ARİTMİDE: ACLS / senkronize kardiyoversiyon uygula; hemen iCa²⁺ (IV Kalsiyum Klorür/Glukonat!) ve IV Magnezyum (2 g) düzelt; sıvı/kan infüzyonunu durdurup diüretik + Noradrenalin/Dobutamin (veya Milrinon!) titre et ve kardiyoloji/hematolojiyle acil sürekli 24 saatlik IV DEFEROKSAMİN (hızlı bolus değil!) başlat!',
      '3. POST-SPLENEKTOMİ FULMİNAN SEPSİS (OPSI) ŞÜPHESİNDE: Sonuç beklemeden kan kültürünü alıp ilk 1 saat içinde yüksek doz IV Seftriakson (+ Vankomisin; Deferoksamin kullanıyorsa Yersinia için Siprofloksasin/Gentamisin kapsamı!) ve sepsis şoku resüsitasyonu başlat!',
      '4. STABİLİZASYON & YBÜ: Sürekli telemetri, yatak başı TTE, seri iCa²⁺/laktat/Hb izlemi ve adrenal kriz dışlanamıyorsa 100 mg IV Hidrokortizon uygula.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Zor Hava Yolu / CICO Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'Talasemi fenotipi (TDT / NTDT / Minör / HbH), transfüzyon öyküsü, alloantikorlar ve splenektomi/aşı durumu netleştirildi',
    'Kardiyak MRG T2* (< 10 ms → ertele!), 12-derivasyon EKG (QTc/AV blok) ve TTE (EF, diyastolik fonksiyon, TRV pulmoner HT) değerlendirildi',
    'Cooley zor hava yolu için VL/FOB + diş koruması hazırlandı; NTDT/sırt bulgusu varsa epidural EMH için spinal MRG incelendi',
    'Çoklu endokrinopati (iCa²⁺, glukoz/fruktozamin, TSH, kortizol) ve şelatör güvenliği (Deferipron ANC!, Deferasiroks kreatinin/NSAİİ ✕) kontrol edildi',
    'TDT için genişletilmiş Rh/Kell uyumlu ES (hedef Hb ≥ 10, yavaş infüzyon!), splenektomi LMWH/OPSI planı ve HbH’de oksidan yasağı teyit edildi',
  ],
  contextualLinks: [
    {
      label: 'Zor Hava Yolu / CICO Acil Protokolü (Cooley Maksillofasiyal Ekspansiyon Yönetimi)',
      href: '#arac=emergencies&sub=airway-crisis',
      badge: 'Acil',
    },
    {
      label: 'Malign Aritmiler Acil Protokolü (Kardiyak Demir Birikimi · Uzun QT & VT/VF)',
      href: '#arac=emergencies&sub=malignant-arrhythmias',
      badge: 'Acil',
    },
    {
      label: 'Perioperatif Anemi & Hasta Kan Yönetimi — PBM (Transfüzyon İlkeleri & TACO Koruması)',
      href: '#arac=comorbidities&sub=perioperative-anemia-and-pbm',
      badge: 'Hematoloji',
    },
    {
      label: 'Orak Hücreli Anemi — SCD (Diğer Hemoglobinopati · Alloimmünizasyon & PHT Karşılaştırması)',
      href: '#arac=comorbidities&sub=sickle-cell-disease',
      badge: 'Hematoloji',
    },
    {
      label: 'Hemolitik Anemiler — G6PD · CAD · Sıcak AİHA · Sferositoz (Oksidan Yasağı & Akut Hemoliz Protokolü)',
      href: '#arac=comorbidities&sub=hemolytic-anemias',
      badge: 'Hematoloji',
    },
    {
      label: 'Hemokromatoz (Sistemik Demir Birikimi · Kardiyak/Hepatik Hemosiderozis & Şelasyon)',
      href: '#arac=comorbidities&sub=hemochromatosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Hipoparatiroidizm & Hipokalsemi (Talasemi Demir Birikimine Bağlı ↓Ca²⁺ · Uzun QT & Laringospazm)',
      href: '#arac=comorbidities&sub=hypoparathyroidism',
      badge: 'Endokrin',
    },
    {
      label: 'Adrenal Yetmezlik / Addison (Hipofizer/Adrenal Hemosiderozis & Stres Doz Hidrokortizon)',
      href: '#arac=comorbidities&sub=adrenal-insufficiency',
      badge: 'Endokrin',
    },
    {
      label: 'Kalp Yetersizliği — HFrEF (Demir Kardiyomiyopatisi · Restriktif KMP & TACO Yönetimi)',
      href: '#arac=comorbidities&sub=heart-failure-hfref',
      badge: 'KVS',
    },
    {
      label: 'Sağ Kalp Yetersizliği (Post-Splenektomi NTDT Pulmoner Hipertansiyon & RV Koruması)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'KVS',
    },
    {
      label: 'Venöz Tromboemboli — DVT / PE (Splenektomili Talasemide Hiperkoagülabilite & Profilaksi)',
      href: '#arac=comorbidities&sub=venous-thromboembolism',
      badge: 'Vasküler',
    },
    {
      label: 'Enoksaparin / LMWH Protokolü (Post-Splenektomi Talasemi Zorunlu VTE Profilaksisi)',
      href: '#tedavi=enoxaparin',
      badge: 'İlaç',
    },
    {
      label: 'Hidrokortizon Protokolü (Demir Birikimine Bağlı Sekonder Adrenal Yetmezlik Stres Dozu)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
    {
      label: 'Seftriakson Protokolü (Post-Splenektomi Fulminan OPSI Sepsisi Ampirik Tedavisi)',
      href: '#tedavi=ceftriaxone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Cappellini MD, Farmakis D, Porter J, Taher A, eds. Thalassaemia International Federation (TIF) Guidelines for the Management of Transfusion Dependent Thalassaemia (4th Ed., 2021) & Guidelines for the Management of Non-Transfusion Dependent Thalassaemia (3rd Ed., 2023).',
      type: 'guideline',
      note: 'TDT/NTDT preoperatif transfüzyon hedefleri, genişletilmiş Rh/Kell eşleştirme, Kardiyak MRG T2* eşikleri (< 10 ms), şelatör (Deferasiroks/Deferipron/Deferoksamin) güvenliği, EMH ve post-splenektomi VTE/OPSI yönetimi.',
    },
    {
      citation:
        'Pennell DJ, Udelson JE, Arai AE, et al; American Heart Association. Cardiovascular Function and Treatment in β-Thalassemia Major: A Consensus Statement. Circulation. 2013;128(3):281–308 & OrphanAnesthesia / Orphanet (ORPHA:848 — Beta-thalassemia).',
      type: 'guideline',
      note: 'Kardiyak demir birikimi (T2* MRG), restriktif kardiyomiyopati, akut kalp yetersizliğinde sürekli IV Deferoksamin, Cooley zor hava yolu ve epidural EMH nöraksiyel uyarıları.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA et al. Miller’s Anesthesia (9th Ed.) — Thalassemia Syndromes, Iron Overload & Hemoglobinopathies.',
      type: 'textbook',
      note: 'Maksillofasiyal deformite, osteoporoz kırık koruması, çoklu endokrinopati (hipoparatiroidizm/DM/adrenal), HbA1c kısıtlılığı ve HbH oksidan ilaç kontrendikasyonları.',
    },
  ],
};
