import { ComorbidityDefinition } from '../../types/comorbidities';

export const hemochromatosis: ComorbidityDefinition = {
  id: 'hemochromatosis',
  name: 'Herediter Hemokromatoz — HFE / Bronz Diyabet (Demir Kardiyomiyopatisi, Hipopitüitarizm, Siroz & C Vitamini / Transfüzyon Kısıtı)',
  englishName: 'Hereditary Hemochromatosis',
  shortCode: 'Hemokromatoz (HFE)',
  category: 'hepatobilier_gis',
  categoryName: 'Hepatobilier & GİS',
  secondaryCategories: ['kardiyovaskuler', 'endokrin_metabolik'],
  isOrphan: true,
  orphaCode: 'ORPHA:220489',
  aliases: [
    'Hemochromatosis',
    'Hereditary Hemochromatosis',
    'Herediter Hemokromatoz',
    'Hemokromatoz',
    'HFE',
    'C282Y',
    'Bronz Diyabet',
    'Demir Yükü Kardiyomiyopatisi',
    'Iron Overload Cardiomyopathy',
    'Deferoksamin',
    'Flebotomi',
    'ORPHA:220489',
  ],
  tags: [
    {
      label: 'Demir Yükü Kardiyomiyopatisi (Restriktif → Dilate + AV Blok / Aritmi): Pre-Op EKG + TTE (+ Ferritin > 1000’de MR T2*)!',
      tone: 'rose',
    },
    {
      label: 'Endokrin Tuzaklar: “Bronz Diyabet” (İnsülin/Otonomi) & Hipopitüitarizm (Sekonder Adrenal Yetmezlik → Stres Hidrokortizon!)',
      tone: 'amber',
    },
    {
      label: 'C Vitamini (Askorbik Asit) Yüklemesi & Gereksiz Eritrosit Transfüzyonu ✕ (Fenton Serbest Demir Kardiyotoksisitesi!)',
      tone: 'indigo',
    },
    {
      label: 'Gizli Siroz / HCC Taraması · Yakın Flebotomi Hipovolemisi · Artropati Pozisyonlama · ORPHA:220489 · EASL 2022',
      tone: 'sky',
    },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel: 'EASL 2022 Hemokromatoz Kılavuzu · AASLD · Orphanet (ORPHA:220489) · Stoelting’s 8e',
  summary:
    'Herediter Hemokromatoz (en sık HFE C282Y homozigotluğu · ORPHA:220489), hepsidin yetersizliğine bağlı artmış bağırsak demir emilimi sonucu karaciğer, miyokard, pankreas, hipofiz, eklemler ve ciltte toksik demir birikimiyle seyreden (“bronz diyabet”) multisistemik bir hastalıktır. Perioperatif anestezi güvenliğinin temel direkleri demir yükü kardiyomiyopatisi ve ileti bloklarının (EKG/TTE/MR T2*) taranması, diyabet ve hipopitüitarizm/sekonder adrenal yetmezliğin yönetilmesi, gizli siroz değerlendirmesi ile C vitamini yüklemesi ve gereksiz eritrosit transfüzyonundan kaçınmaktır.',
  redFlagBanner: {
    title: 'Herediter Hemokromatozda (ORPHA:220489) 5 Kritik Anestezi Tuzağı',
    message:
      '1) Demir yükü kardiyomiyopatisi ve ani ileti bloğu/aritmi: Miyokardiyal demir birikimi önce restriktif diyastolik sertlik, ardından dilate sistolik yetmezlik, hasta sinüs sendromu, AV blok, AF ve ventriküler aritmi yapar; preoperatif 12-derivasyon EKG ve TTE zorunludur (ferritin > 1.000 ng/mL veya kardiyak semptomda Kardiyak MR T2*!). 2) Hipopitüitarizm ve sekonder adrenal yetmezlik: Ön hipofizde demir birikimi hipogonadizm, santral hipotiroidi ve sekonder adrenal yetmezliğe yol açabilir; açıklanamayan refrakter perioperatif hipotansiyonda IV Hidrokortizon (100 mg) stres dozu mutlaka akılda tutulur. 3) “Bronz diyabet” ve otonomik nöropati: Pankreas β-hücre hasarına bağlı insülin bağımlı diyabet sıktır; perioperatif glisemi/DKA kontrolü ve gastroparezi/sessiz iskemi farkındalığı gerekir. 4) C Vitamini (askorbik asit) yüklemesi ve gereksiz transfüzyon yasağı: Yüksek doz C Vitamini dokulardan serbest demiri mobilize ederek Fenton reaksiyonuyla akut miyokardiyal toksisite ve fatal aritmi tetikleyebilir; ayrıca eritrosit transfüzyonu kısıtlayıcı eşikte (Hb 7–8 g/dL) tutulur ve yakın flebotomi sonrası gizli hipovolemi kontrol edilir. 5) Gizli karaciğer sirozu ve siderofilik sepsis: Serum ferritin > 1.000 ng/mL veya yüksek AST/ALT varlığında gizli siroz/portal HT (Child-Pugh/MELD/ROTEM) taranır; demir yükü Yersinia enterocolitica ve Vibrio vulnificus gibi ağır Gram-negatif sepsislere yatkınlık oluşturur.',
  },
  cockpitHighlights: [
    {
      label: 'Kardiyak Demir Yükü',
      value: 'EKG · TTE · MR T2* (< 20 ms!)',
      detail: 'Restriktif → dilate KMP + AV blok / SVT / VT! T2* < 10 ms çok yüksek ani kalp yetmezliği ve aritmi riskidir!',
      tone: 'rose',
    },
    {
      label: 'Endokrin İkili',
      value: 'Bronz DM · Hipopitüitarizm!',
      detail: 'İnsüline bağımlı diyabet + gizli sekonder adrenal yetmezlik / hipotiroidi! Refrakter hipotansiyonda IV Hidrokortizon düşün!',
      tone: 'amber',
    },
    {
      label: 'C Vitamini & Kan',
      value: 'C Vitamini ✕ · Kısıtlayıcı Hb 7–8',
      detail: 'C Vitamini serbest demir/kardiyotoksisiteyi tetikler (✕)! Gereksiz transfüzyon ✕; yakın flebotomi varsa pre-op hipovolemi kontrol et!',
      tone: 'indigo',
    },
    {
      label: 'Siroz & Artropati',
      value: 'Ferritin > 1000 → Siroz Tara!',
      detail: 'Siroz varsa tam siroz/ROTEM protokolü! 2.–3. MKF / büyük eklem artropatisi (psödogut) için özenli pozisyonlama!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Hepsidin Eksikliği & Parankimal Demir Toksisitesi: HFE (C282Y homozigot) veya erken başlangıçlı juvenil HJV/HAMP mutasyonları hepsidin sentezini bozar; bağırsaktan sürekli demir emilir, transferrin satürasyonu > %45–50’yi aşar ve toksik transferrine bağlı olmayan demir (NTBI) Fenton reaksiyonuyla serbest oksijen radikalleri üreterek karaciğer, kalp, pankreas, hipofiz ve eklemlerde fibrozis oluşturur.',
    'Demir Yükü Kardiyomiyopatisi (Restriktif ↔ Dilate Spektrum): Başlangıçta miyokardiyal sertlik ve restriktif diyastolik disfonksiyon (yüksek doluş basıncı, övolemi ve sinüs ritmine aşırı bağımlılık!) görülür; demir birikimi ilerledikçe biventriküler dilate sistolik yetmezlik, ileti sistemi fibrozisi (AV blok, hasta sinüs) ve malign aritmiler gelişir. Kardiyak MR T2* < 20 ms miyokardiyal demir yükünü, < 10 ms ise çok yüksek akut dekompansasyon riskini gösterir.',
    'Endokrin & Hepatik Tutulum: Pankreas adacık hasarı “bronz diyabet” (insülin bağımlı DM) yaratır. Ön hipofizde demir birikimi santral hipogonadizm, santral hipotiroidi ve nadir ama hayati sekonder adrenal yetmezliğe yol açar. Karaciğerde ferritin > 1.000 ng/mL düzeyinde ileri fibrozis/siroz ve hepatoselüler karsinom (HCC) riski keskin yükselir.',
    'Flebotomi, Şelasyon & Siderofilik Enfeksiyonlar: Temel tedavi olan düzenli flebotomi (hedef ferritin 50–100 ng/mL) ameliyattan hemen önce yapıldıysa gizli hipovolemi veya düşük hematokrit bırakabilir. Flebotomi tolere edemeyenlerde kullanılan Deferoksamin şelasyonu hipotansiyon, oküler/ototoksisite ve demir seven bakterilerle (Yersinia enterocolitica, Vibrio vulnificus, Listeria) ağır sepsis riskini artırır.',
  ],
  severityClassification: {
    title: 'Herediter Hemokromatoz Klinik Evreleri ve Perioperatif Risk Triyajı',
    rows: [
      {
        stage: 'Evre 1 — Erken / Flebotomiyle İyi Kontrollü Hemokromatoz (Ferritin < 100–300 · Organ Hasarı Yok)',
        criteria:
          'Normal LFT, normal TTE/EKG, diyabet veya hipopitüitarizm yok; idame flebotomi (yılda 2–4 kez) altında.',
        anestheticImplication:
          'Düşük risk! Yalnızca son flebotomi tarihi/Hb/hacim kontrol edilir, gereksiz transfüzyon ve C Vitamini yüklemesinden kaçınılır.',
      },
      {
        stage: 'Evre 2 — Endokrin / Artropati veya Kompanse Hepatik Tutulum',
        criteria:
          '“Bronz diyabet”, hipotiroidi/hipopitüitarizm, 2.–3. MKF/büyük eklem artropatisi, yüksek transaminaz veya kompanse Child-Pugh A siroz.',
        anestheticImplication:
          'Perioperatif insülin/glisemi, tiroid/kortizol (şüphede stres doz Hidrokortizon!), hepatik koruyucu ajanlar (Sevofluran/Remifentanil/Sisatrakuryum) ve eklem pozisyonlaması!',
      },
      {
        stage: 'Evre 3 — Demir Yükü Kardiyomiyopatisi (MR T2* < 20 ms) veya Dekompanse Siroz',
        criteria:
          'Restriktif/dilate KMP, LVEF düşüşü, AF/AV blok/VT, Kardiyak MR T2* < 10–20 ms veya Child-Pugh B–C siroz.',
        anestheticImplication:
          'ÇOK YÜKSEK RİSK! T2* < 10 ms veya aktif KY’de elektif cerrahi ertelenip önce yoğun şelasyon/KY optimizasyonu yapılır; zorunlu cerrahide invaziv arter + TEE, sinüs ritmi/övolemi koruması, defibrilatör pedleri ve YBÜ!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Kardiyak Demir Yükünü Mutlaka Tara — EKG + TTE (+ Ferritin > 1.000’de MR T2*)!',
      content:
        'Kardiyak demir birikimi asemptomatik seyredip indüksiyonda ani kalp yetmezliği, tam AV blok veya ventriküler taşikardiyle ortaya çıkabilir. Her hemokromatoz hastasında 12-derivasyon EKG ve TTE (diyastolik/restriktif doluş + LVEF + pulmoner basınç) görülür; ferritin > 1.000 ng/mL, ileti bozukluğu veya efor dispnesi varsa Kardiyak MR T2* istenir ve KMP’li olgularda defibrilatör/pacing pedleri + invaziv arter hattı hazırlanır.',
    },
    {
      number: 2,
      title: 'C Vitamini (Askorbik Asit) Yüklemesi MUTLAK ✕ & Kısıtlayıcı Eritrosit Transfüzyonu!',
      content:
        'Yüksek doz C Vitamini (ör. sepsis kokteyli veya CRPS profilaksisi!) demir yüklü hastada ferritinden serbest toksik demir salınımını hızlandırarak Fenton reaksiyonuyla akut miyokardiyal depresyon ve ölümcül aritmiye yol açabilir → kesinlikle verilmez! Eritrosit transfüzyonu demir yükünü doğrudan artırdığından kısıtlayıcı eşik (Hb 7–8 g/dL) ve mümkünse otolog/hücre kurtarma (cell saver) stratejisi izlenir.',
    },
    {
      number: 3,
      title: 'Hipopitüitarizm & Sekonder Adrenal Yetmezlik + “Bronz Diyabet” Yönetimi',
      content:
        'Preoperatif insülin rejimi, HbA1c, otonomik gastroparezi (RSI!) ve tiroid fonksiyonları (TSH + serbest T4 — santral hipotiroidide TSH yalancı normal olabilir!) kontrol edilir. Açıklanamayan, sıvıya ve standart vazopresörlere dirençli intraoperatif hipotansiyon gelişirse hipofiz demir birikimine bağlı gizli sekonder adrenal yetmezlik düşünülerek IV Hidrokortizon (100 mg) uygulanır.',
    },
    {
      number: 4,
      title: 'Gizli Siroz / HCC Taraması & Hepatik Koruyucu Anestezi',
      content:
        'Serum ferritin > 1.000 ng/mL veya yüksek AST/ALT olan her hastada gizli karaciğer sirozu ve portal hipertansiyon değerlendirilir (Child-Pugh, MELD, trombosit, INR, ROTEM). Karaciğer tutulumu varsa hepatik kan akımını koruyan Sevofluran/Desfluran, Remifentanil ve Sisatrakuryum seçilir; NSAİİ ve benzodiazepinlerden kaçınılır.',
    },
    {
      number: 5,
      title: 'Son Flebotomi Zamanlaması & Demir Şelasyonu (Deferoksamin / Deferasiroks) Dikkatleri',
      content:
        'Ameliyattan hemen önceki günlerde yapılan agresif flebotomi gizli hipovolemi ve düşük hematokrit yaratabilir → elektif cerrahiden 1–2 hafta önce flebotomiye ara verilmesi idealdir. Deferoksamin infüzyonu alan hastada hipotansiyon ve böbrek/işitme toksisitesi izlenir; oral Deferasiroks kullananlarda preop kreatinin (nefrotoksisite!) mutlaka görülür.',
    },
    {
      number: 6,
      title: 'Restriktif / Dilate KMP Hemodinamisi & Artropati Pozisyonlaması',
      content:
        'Restriktif demir KMP’sinde sinüs ritmi, yeterli ama aşırı olmayan ön yük (pulmoner ödem ✕!) ve ani SVR düşüşünden kaçınan kademeli indüksiyon (Etomidat veya yavaş titre Propofol + Noradrenalin/Fenilefrin) esastır. Hemokromatoz artropatisi (2.–3. MKF eklemler, bilek, kalça, diz) ve psödogut nedeniyle nazik eklem pozisyonlaması yapılır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kardiyak Doluş, Ritim & Kontraktilite (Demir KMP)',
      direction: 'stable',
      target: 'Sinüs Ritmi · KH 65–85/dk · Dar Övolemi Penceresi (TEE/POCUS!) · OAB ≥ 65–70 mmHg',
      rationale: 'Restriktif miyokard hipovolemide debisini düşürür, aşırı sıvıda ise hızla akciğer ödemine girer; ileti blokları ve aritmiler sıktır.',
    },
    {
      parameter: 'Glisemi & Endokrin Denge (“Bronz Diyabet” & Hipofiz)',
      direction: 'stable',
      target: 'Glukoz 110–180 mg/dL · Elektrolitler (K⁺ ≥ 4,0 · Mg²⁺ ≥ 2,0) · Refrakter Şokta Hidrokortizon!',
      rationale: 'Kardiyak aritmi eşiği düşüktür; gizli hipopitüitarizm/adrenal yetmezlik ve DM sık eşlik eder.',
    },
    {
      parameter: 'Hemoglobin & Demir Yükü',
      direction: 'stable',
      target: 'Kısıtlayıcı Transfüzyon (Hb 7–8 g/dL, Aktif İskemi Hariç) · C Vitamini ✕',
      rationale: 'Her 1 ünite eritrosit ~200–250 mg ekstra demir yükler; C Vitamini serbest demir toksisitesini tetikler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Yüksek Doz C Vitamini (Askorbik Asit) & Demir İçeren IV/Oral Preparatlar',
        detail: 'Serbest transferrine bağlı olmayan demiri (NTBI) mobilize ederek Fenton oksidatif hasarıyla akut miyokardiyal toksisite ve fatal aritmi tetikler.',
        alternative: 'C Vitamini kesinlikle uygulanmaz; anemi varsa altta yatan kanama/flebotomi değerlendirilir',
      },
      {
        agent: 'Liberal / Gereksiz Eritrosit Transfüzyonu',
        detail: 'Kardiyak ve hepatik demir yükünü doğrudan artırır; restriktif KMP’de ayrıca TACO/pulmoner ödem yapar.',
        alternative: 'Kısıtlayıcı eşik (Hb 7–8 g/dL), TXA ve uygun vakada cell saver',
      },
      {
        agent: 'NSAİİ’ler & Nefrotoksikler (Siroz veya Deferasiroks Kullananlarda) + Negatif İnotroplar (Verapamil/Yüksek Doz BB — Demir KMP’de)',
        detail: 'Sirozda HRS-AKI, Deferasiroks’ta ABH; dilate/restriktif demir KMP’de kardiyojenik şok ve tam AV blok tetikler.',
        alternative: 'Düşük doz Parasetamol (≤ 2 g/gün sirozda) + rejyonal/titre Fentanil; KMP’de Etomidat + Noradrenalin/Dobutamin',
      },
    ],
    caution: [
      {
        agent: 'Propofol Bolus & Yüksek Volatil (Demir KMP’de)',
        detail: 'SVR düşüşü ve miyokard depresyonuyla ani hemodinamik çöküş oluşturabilir.',
        alternative: 'Etomidat veya çok yavaş titre düşük doz Propofol + Fentanil/Remifentanil + düşük-orta MAC Sevofluran',
      },
      {
        agent: 'Deferoksamin İnfüzyonu (Hızlı IV Uygulama)',
        detail: 'Histamin benzeri kızarma ve derin hipotansiyon yapabilir.',
        alternative: 'Yalnızca yavaş kontrollü infüzyon veya elektif cerrahide hematolojiyle perioperatif zamanlama',
      },
    ],
    preferred: [
      {
        agent: 'Etomidat (KMP’de) veya Yavaş Titre Propofol + Sevofluran + Remifentanil + Sisatrakuryum',
        detail: 'Hem miyokardiyal stabiliteyi hem hepatik kan akımını korur.',
      },
      {
        agent: 'İnvaziv Arter + TEE/POCUS (KMP’de) + Övolemik Hedefli Sıvı + Noradrenalin (± Dobutamin / Hidrokortizon)',
        detail: 'Restriktif/dilate KMP ve gizli sekonder adrenal yetmezliği anlık yönetir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'İnsülin, Levotiroksin & Hormon Replasmanları (Hidrokortizon / Testosteron)',
        action: 'continue',
        actionLabel: 'LEVOTİROKSİN & STEROİD DEVAM (STEROİDDE STRES DOZU!) · İNSÜLİN PROTOKOLLE AYARLA',
        timing: 'Bazal insülin %75–80 devam; kronik Hidrokortizon veya hipopitüitarizmde perioperatif IV Hidrokortizon stres dozu',
        rationale: 'Miksödem, adrenal kriz ve DKA’yı önler.',
      },
      {
        drugClass: 'Terapötik Flebotomi & Demir Şelatörleri (Deferasiroks / Deferoksamin)',
        action: 'individualize',
        actionLabel: 'FLEBOTOMİYE CERRAHİDEN 1–2 HAFTA ÖNCE ARA · DEFERASİROKS’TA KREATİNİN KONTROLÜ',
        timing: 'Yakın flebotomi hipovolemi/anemi yaratır; Deferasiroks akut böbrek/sıvı stresi olan majör cerrahi sabahı geçici tutulabilir',
        rationale: 'Preoperatif intravasküler hacmi ve böbrek fonksiyonunu korur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Ağır Miyokardiyal Demir Yükü (Kardiyak MR T2* < 10 ms), Dekompanse Demir Kardiyomiyopatisi, Yüksek Dereceli AV Blok veya Child-Pugh C Siroz',
      decision: 'defer',
      decisionLabel: 'Elektif Cerrahiyi Ertele — Kardiyoloji / Hematoloji (Yoğun Şelasyon · KY/Pil Optimizasyonu)',
      detail: 'T2* < 10 ms ve dekompanse demir KMP’sinde perioperatif ani kalp yetmezliği ve ölümcül aritmi riski çok yüksektir.',
    },
    {
      condition: 'Flebotomiyle Kontrollü veya Kardiyak (TTE/EKG), Endokrin (Glukoz/TSH/Kortizol) ve Hepatik Taraması Tam Hemokromatoz',
      decision: 'proceed',
      decisionLabel: 'Kardiyak/Hepatik Koruma, Kısıtlayıcı Transfüzyon ve C Vitamini Yasağıyla Devam',
      detail: 'EASL 2022 ilkeleriyle güvenli perioperatif seyir sağlanır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Tanı/genotip (HFE C282Y), son serum ferritin ve transferrin satürasyonu, flebotomi sıklığı ve son tarihi, efor dispnesi/çarpıntı/senkop (KMP/AV blok!), diyabet/otonomi, hipotiroidi/hipopitüitarizm bulguları, siroz ve eklem artropatisi belgelenir.',
      ],
      diagnosticsAndLabs: [
        '12-derivasyon EKG (ileti bloğu, AF, düşük voltaj, QTc!) ve TTE (zorunlu! Ferritin > 1.000 veya semptomda Kardiyak MR T2*); tam kan, ferritin, AST/ALT/bilirubin/INR/albümin, HbA1c/açlık KŞ, elektrolitler, kreatinin, TSH + serbest T4 ve şüphede sabah kortizol.',
      ],
      optimizationAndConsults: [
        'KMP/aritmi varsa Kardiyoloji konsültasyonu; flebotomi zamanlaması; diyabet ve (varsa) siroz/adrenal stres doz steroid planı tamamlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'KMP ve siroz derecesine göre seçilir: genel anestezide Etomidat (veya yavaş Propofol) + Sevofluran + Remifentanil + Sisatrakuryum. Koagülasyon normalse ve KMP ağır değilse rejyonal bloklar da güvenlidir (restriktif KMP’de ani yüksek spinal sempatolizden kaçınılır!).',
      ],
      monitoringAndAccess: [
        '5-derivasyon EKG (ileti bloğu/aritmi!), SpO₂, EtCO₂, çekirdek ısı; KMP veya ileri sirozda indüksiyon öncesi invaziv arter hattı + defibrilatör/pacing pedleri + TEE/POCUS.',
      ],
      airwayManagement: [
        'Diyabetik gastroparezi veya asit varsa modifiye RSI; servikal/eklem artropatisine karşı nazik laringoskopi.',
      ],
      inductionAndMaintenance: [
        'Sinüs ritmi ve dar övolemi penceresi korunur; C Vitamini kesinlikle verilmez; kısıtlayıcı transfüzyon (Hb 7–8 g/dL); 1–2 saatlik KŞ takibi; refrakter hipotansiyonda IV Hidrokortizon 100 mg düşünülür.',
      ],
      ventilationFluidPosition: [
        'Normokapni, aşırı sıvı yükünden kaçınma, normotermi ve 2.–3. MKF/büyük eklemlerde özenli jel yastıklama.',
      ],
      emergenceAndExtubation: [
        'Ağrısız, taşikardisiz/normotermik ekstübasyon; KMP veya sirozlu hastalar HDU/YBÜ’ye alınır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Demir KMP, ileti bloğu veya Child-Pugh B–C sirozu olan hastalar ilk 24–48 saat telemetri veya HDU/YBÜ’de izlenir.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (siroz yoksa Parasetamol + lokal/rejyonal + titre opioid; siroz veya Deferasiroks varsa NSAİİ ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Postoperatif ani yüksek ateş/şok gelişirse siderofilik Gram-negatif bakteriyemi (Yersinia/Vibrio!) açısından erken kan kültürü ve geniş spektrumlu antibiyotik başlanır; insülin/tiroid/steroid ve flebotomi planı sürdürülür.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'hemochromatosis-vitamin-c-and-t2-star',
      title: 'İki Hayati Hemokromatoz İncisi: Kardiyak MR T2* Eşikleri & C Vitamini Yasağı',
      badge: 'MR T2* & C Vitamini ✕',
      tone: 'rose',
      items: [
        'Kardiyak MR T2* Risk Basamakları: T2* > 20 ms = miyokardiyal demir yükü yok (düşük kardiyak risk); T2* 10–20 ms = hafif-orta kardiyak demir yükü (aritmi ve diyastolik disfonksiyon riski!); T2* < 10 ms = ağır miyokardiyal demir yükü (1 yıl içinde %40–50 akut kalp yetmezliği riski — acil değilse elektif cerrahi ertelenir!).',
        'Neden C Vitamini Tehlikelidir? Askorbik asit Fe³⁺’ü toksik Fe²⁺’ye indirgeyerek serbest radikal (Fenton reaksiyonu) patlaması yapar; demir yüklü kardiyomiyopatide yüksek doz IV/oral C Vitamini uygulaması sonrası ani kardiyojenik şok ve ventriküler fibrilasyon bildirilmiştir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Hemokromatozda İntraoperatif Akut Kardiyojenik Şok / İleti Bloğu veya Gizli Adrenal Kriz Kurtarma',
    subtitle: 'Demir KMP Dekompansasyonu, Tam AV Blok veya Vazopresöre Dirençli Şokta İlk 60 Saniye',
    triggers: [
      'Aşırı sıvı yüklemesi, negatif inotroplar veya yüksek doz C Vitaminiyle akut demir KMP dekompansasyonu / VT / tam AV blok',
      'Hipopitüitarizme bağlı tanınmamış sekonder adrenal yetmezlik (adrenal kriz)',
      'Siderofilik Gram-negatif sepsis (Yersinia / Vibrio)',
    ],
    recognition: [
      'KARDİYAK KRİZ: Akciğer ödemi, yeni tam AV blok/VT/AF, düşen OAB ve POCUS/TEE’de ağır biventriküler hipokinezi.',
      'ADRENAL KRİZ: Sıvıya ve yüksek doz Noradrenalin’e yanıt vermeyen derin vazoplejik hipotansiyon + hipoglisemi/hiponatremi.',
    ],
    immediateSteps: [
      '1. RİTİM & KARDİYAK DESTEK: Tam AV blokta derhal transkutanöz pacing başlat (Atropin geçici köprü!); malign taşiaritmide senkronize kardiyoversiyon/Amiodaron uygula; sıvı yüklemesini durdurup TEE/POCUS altında Dobutamin/Milrinon + Noradrenalin başlat.',
      '2. GİZLİ ADRENAL KRİZİ DIŞLAMA / TEDAVİ: Refrakter hipotansiyon sürüyorsa hipopitüitarizme bağlı sekonder adrenal yetmezlik için DERHAL IV Hidrokortizon 100 mg bolus uygula ve kan şekerini/Na⁺’yi kontrol et.',
      '3. SEPSİS / ŞELASYON KONTROLÜ: Ateş/laktat artışı varsa geniş spektrumlu antibiyotik (Piperasilin-Tazobaktam veya Meropenem) başlat ve hastayı YBÜ’ye transfer et.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=adrenal-crisis',
    portalEmergencyLabel: 'Adrenal Kriz & Refrakter Şok Protokolünü Aç',
  },
  quickChecklist: [
    'Serum ferritin, transferrin satürasyonu, son flebotomi tarihi ve EKG + TTE (+ ferritin > 1.000 ise Kardiyak MR T2*) değerlendirildi',
    '“Bronz diyabet” (glisemi/insülin/gastroparezi) ve hipopitüitarizm (TSH + serbest T4, gizli sekonder adrenal yetmezlik) tarandı',
    'Ferritin > 1.000 veya LFT yüksekliğinde gizli karaciğer sirozu (Child-Pugh/MELD/ROTEM) değerlendirildi',
    'C Vitamini (askorbik asit) yüklemesi ve gereksiz eritrosit transfüzyonu (hedef Hb 7–8 g/dL) dışlandı',
    'KMP varsa Etomidat + invaziv arter + pacing pedleri + dar övolemi ve refrakter hipotansiyon için çekili IV Hidrokortizon 100 mg hazırlandı',
  ],
  contextualLinks: [
    {
      label: 'Restriktif Kardiyomiyopati (Demir Yükü Restriktif KMP Hemodinamisi)',
      href: '#arac=comorbidities&sub=restrictive-cardiomyopathy',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Dilate Kardiyomiyopati (İleri Demir Yükü Sistolik Kalp Yetmezliği)',
      href: '#arac=comorbidities&sub=dilated-cardiomyopathy',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Diabetes Mellitus (“Bronz Diyabet” · Perioperatif İnsülin & Gastroparezi)',
      href: '#arac=comorbidities&sub=diabetes-mellitus',
      badge: 'Endokrin',
    },
    {
      label: 'Siroz ve Portal Hipertansiyon (Ferritin > 1.000’de Gizli Siroz & ROTEM)',
      href: '#arac=comorbidities&sub=cirrhosis',
      badge: 'Hepatobilier',
    },
    {
      label: 'Adrenal Kriz Acil Protokolü (Hipopitüitarizm & Sekonder Adrenal Yetmezlik)',
      href: '#arac=emergencies&sub=adrenal-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Hidrokortizon Protokolü (Stres Doz Steroid & Refrakter Şok Kurtarma)',
      href: '#tedavi=hydrocortisone',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'European Association for the Study of the Liver (EASL). EASL Clinical Practice Guidelines on Haemochromatosis. J Hepatol. 2022;77(2):479–502 & Orphanet (ORPHA:220489).',
      type: 'guideline',
      note: 'HFE C282Y tanı/evreleme, ferritin > 1.000 ng/mL siroz taraması, flebotomi hedefleri, C Vitamini yasağı ve kardiyak/endokrin komplikasyon yönetimi.',
    },
    {
      citation:
        'Kremastinos DT, Farmakis D. Iron Overload Cardiomyopathy in Clinical Practice. Circulation. 2011;124(20):2253–2263.',
      type: 'guideline',
      note: 'Restriktif-dilate demir KMP progresyonu, Kardiyak MR T2* (< 20 ms / < 10 ms) risk eşikleri ve ileti/aritmi yönetimi.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Hemochromatosis.',
      type: 'textbook',
      note: 'Bronz diyabet, hipopitüitarizm/adrenal yetmezlik, kısıtlayıcı transfüzyon, Deferoksamin etkileşimleri ve artropati pozisyonlaması.',
    },
  ],
};
