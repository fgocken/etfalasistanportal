import { ComorbidityDefinition } from '../../types/comorbidities';

export const aorticAneurysm: ComorbidityDefinition = {
  id: 'aortic-aneurysm',
  name: 'Aort Anevrizması (İzlemdeki AAA / TAA & EVAR / TEVAR / Greft Sonrası — Non-Aortik Cerrahi)',
  englishName:
    'Aortic Aneurysm (Unrepaired AAA / TAA & Post-EVAR / TEVAR / Open Graft — Non-Aortic Surgery) — Rupture Threshold (≥ 5.5 cm), Laplace Wall-Stress Control, Post-TEVAR Spinal Hypotension Risk, Graft Infection, Aortoenteric Fistula & Hidden CAD',
  shortCode: 'Aort Anevrizması (AAA/TAA)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['solunum'],
  isOrphan: false,
  aliases: [
    'Aort Anevrizması',
    'Aortic Aneurysm',
    'Abdominal Aort Anevrizması',
    'AAA',
    'Torasik Aort Anevrizması',
    'TAA',
    'Torakoabdominal Aort Anevrizması',
    'TAAA',
    'EVAR Sonrası',
    'TEVAR Sonrası',
    'Aort Grefti',
    'Aortoenterik Fistül',
    'Herald Bleed',
    'Laplace Yasası',
    'Endoleak',
    'Post-TEVAR Parapleji',
  ],
  tags: [
    { label: 'Erteleme Eşiği: AAA ≥ 5,5 cm (Kadın ≥ 5,0) / Hızlı Büyüyen / Hassas → Önce KVC!', tone: 'rose' },
    { label: 'Laplace Koruması: Laringoskopi & Ekstübasyonda SKB Piki ✕ · β-Bloker Devam + Esmolol!', tone: 'amber' },
    { label: 'TEVAR Sonrası Non-Aortik Cerrahi: Hipotansiyon (MAP < 75) = Gecikmiş Parapleji Riski!', tone: 'indigo' },
    { label: 'Gizli KAH (%40–60) & KOAH · Greft Enfeksiyonu · GİS Kanaması = Aortoenterik Fistül!', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESC 2024 Aort & Periferik Arter · ACC/AHA 2022 Aort · ESVS 2024 AAA · ESC 2022 & AHA/ACC 2024 NCS · Stoelting’s 8e',
  summary:
    'Bu monograf, opere edilmemiş/izlemdeki Abdominal (AAA) veya Torasik (TAA) Aort Anevrizması bulunan ya da daha önce EVAR, TEVAR veya açık aort grefti geçirmiş bir hastanın BAŞKA BİR NON-AORTİK CERRAHİYE (ortopedi, genel cerrahi, üroloji, jinekoloji vb.) gelmesi durumunda komorbidite odaklı perioperatif yönetimini kapsar. Anestezistin yönetmesi gereken beş temel eksen vardır: (1) Preoperatif çap ve erteleme eşiği — asemptomatik AAA < 5,5 cm (kadında < 5,0 cm) ve TAA < 5,0–5,5 cm (kalıtsal aortopatide eşik daha düşüktür!) non-aortik cerrahiye önlemlerle alınabilir; ancak ≥ 5,5 cm, hızlı büyüyen (> 0,5 cm/6 ay veya > 1 cm/yıl) veya hassas/semptomatik anevrizmada elektif non-aortik cerrahi ERTELENİR; (2) Laplace yasasına (Duvar Gerilimi = Basınç × Yarıçap) göre laringoskopi, ağrı, pnömoperitonyum ve ekstübasyondaki ani SKB pikleri rüptür tetikleyebilir → β-bloker devamı ve Esmolol/Nikardipin ile pürüzsüz kontrol; (3) TEVAR (torasik stent-greft) geçirmiş hastalarda interkostal arterler kapandığından spinal kord kanlanması kollaterallere bağlıdır — non-aortik herhangi bir ameliyatta gelişen hipotansiyon (MAP < 70–75 mmHg) veya ağır anemi GECİKMİŞ PARAPLEJİ yapabilir!; (4) Aort greftli hastada sentetik greft enfeksiyonu koruması, iliyak stent-greft katlanma/tromboz (turnike/aşırı fleksiyon!) uyarısı ve açıklanamayan GİS kanamasında ölümcül Aortoenterik Fistül ("herald bleed") kırmızı bayrağı; (5) Aort anevrizması hastalarının %40–60’ında gizli KAH, %30–50’sinde KOAH ve sık KBH bulunduğundan tam kardiyopulmoner risk ve MINS sürveyansıdır.',
  redFlagBanner: {
    title: 'AORT ANEVRİZMASI NON-AORTİK CERRAHİ 5 KIRMIZI BAYRAĞI — ≥ 5,5 CM EŞİĞİ, HİPERTANSİF PİK, TEVAR PARAPLEJİSİ, AORTOENTERİK FİSTÜL VE GİZLİ KAH',
    message:
      '1) ASEMPTOMATİK AAA ≥ 5,5 cm (KADINDA ≥ 5,0 cm), TAA ≥ 5,5 cm (MARFAN/LOEYS-DİETZ’TE ≥ 4,0–5,0 cm), HIZLI BÜYÜYEN (> 1 cm/YIL) VEYA PALPASYONLA HASSAS/AĞRILI ANEVRİZMADA ELEKTİF NON-AORTİK CERRAHİ ERTELENİR — ÖNCE KVC / ENDOVASKÜLER DEĞERLENDİRME! 2) İZLEMDEKİ ANEVRİZMADA LARİNGOSKOPİ, AĞRI, PNÖMOPERİTONYUM VE EKSTÜBASYONDAKİ ANİ HİPERTANSİF PİKLER (SKB > 150–160 mmHg) VE YÜKSEK dP/dt RÜPTÜR TETİKLER — BETA-BLOKER DEVAM + ESMOLOL / NİKARDİPİN HAZIR! 3) TEVAR (TORASİK STENT-GREFT) GEÇİRMİŞ HASTA NON-AORTİK CERRAHİDE BİLE HİPOTANSİYONA (MAP < 70–75 mmHg) VE ANEMİYE AŞIRI DUYARLIDIR — SPİNAL KOLLATERAL YETMEZLİĞİNE BAĞLI GECİKMİŞ PARAPLEJİ GELİŞEBİLİR! 4) DAHA ÖNCE AORT GREFTİ / EVAR YAPILMIŞ HASTADA AÇIKLANAMAYAN GİS KANAMASI (MELENA/HEMATEMEZ) AKSİ KANITLANANA DEK AORTOENTERİK FİSTÜL (“HERALD BLEED”) KABUL EDİLİR! 5) EVAR / İLİYAK GREFTLİ EKSTREMİTEDE TURNİKE VE AŞIRI KALÇA FLEKSİYONU GREFT KINKING / TROMBOZU YAPABİLİR!',
  },
  cockpitHighlights: [
    {
      label: 'Pre-Op Çap & Erteleme',
      value: 'AAA < 5,5 Al · ≥ 5,5 ERTELE!',
      detail: 'Kadında ≥ 5,0 cm · Hızlı büyüme (> 0,5 cm/6 ay) · Sakküler veya ağrılı/hassas anevrizma → önce KVC değerlendirmesi!',
      tone: 'rose',
    },
    {
      label: 'İzlemdeki Anevrizma Hedefi',
      value: 'SKB < 130–140 · KH 60–75/dk',
      detail: 'Laplace koruması: laringoskopi/ekstübasyon piklerini Esmolol/Fentanil ile sil! Ketamin & yüksek Efedrin’den kaçın.',
      tone: 'amber',
    },
    {
      label: 'TEVAR Sonrası Özel Risk',
      value: 'MAP ≥ 75–85 · Hb ≥ 9–10!',
      detail: 'İnterkostal arterler kapalı → non-aortik cerrahide bile hipotansiyon (MAP < 70) gecikmiş spinal kord iskemisi/parapleji yapar!',
      tone: 'indigo',
    },
    {
      label: 'Greft & Komorbidite Yükü',
      value: 'Gizli KAH %50 · AEF · Enfeksiyon',
      detail: 'KAH/KOAH/KBH taraması + post-op MINS hs-cTn · Aort greftinde antibiyotik profilaksisi + GİS kanamasında AEF alarmı!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Laplace Yasası ve Perioperatif Rüptür Fiziği (T = P × r / 2h): Aort duvar gerilimi (T) lümen içi basınç (P) ve yarıçap (r) ile doğru, duvar kalınlığı (h) ile ters orantılıdır. Çap 5,5 cm’yi aştıkça yıllık rüptür riski keskin yükselir (5,5–5,9 cm: ~%5–10; > 6–7 cm: %15–30+). Ameliyathanedeki en büyük rüptür tetikleyicisi yüksek ortalama basınçtan çok ani sistolik basınç sıçramaları ve artmış ejeksiyon hızıdır (dP/dt ↑: yüzeyel entübasyon, ağrı, CO₂ pnömoperitonyumu, ekstübasyon öksürüğü!).',
    'TEVAR (Torasik Stent-Greft) Sonrası Gecikmiş Spinal Kord İskemisi Mekanizması: Torasik aort onarımında (TEVAR veya açık TAAA) segmental interkostal/lomber arterler kapatıldığında spinal kord perfüzyonu subklavyen, internal iliyak ve kollateral ağa bağımlı hale gelir. Bu hastalar aylarca/yıllarca sonra kalça protezi, kolektomi veya ürolojik bir ameliyata geldiğinde dahi intraoperatif uzamış hipotansiyon (MAP < 65–70 mmHg), kanama/anemi veya nöroaksiyel blok hipotansiyonu kollateral akımı kritik eşiğin altına düşürerek gecikmiş parapleji tetikleyebilir!',
    'EVAR / Açık Greft Uzun Dönem Komplikasyonlarının Non-Aortik Cerrahiye Yansıması: (1) Aortoenterik fistül (AEF — greftin duodenum 3. parçasına aşınması): önce küçük bir "haberci kanama" (herald bleed), saatler-günler sonra ölümcül eksangüinasyonla seyreder; (2) Endoleak (özellikle Tip I ve III yüksek basınçlı sızıntılar → kesede rüptür riski sürer!); (3) Greft enfeksiyonu (bakteriyemi sonrası %25–50 mortalite!); (4) İliyak greft bacağının aşırı kalça fleksiyonu (litotomi) veya turnikeyle katlanıp tromboze olması.',
    'Sistemik Ateroskleroz & Çoklu Organ Yükü: Aort anevrizması izole bir damar genişlemesi değildir; hastaların %40–60’ında anlamlı koroner arter hastalığı (KAH), %30–50’sinde sigara kaynaklı KOAH, %20–30’unda kronik böbrek hastalığı (KBH) ve sık karotis/periferik arter hastalığı eşlik eder — non-aortik cerrahide perioperatif mortalitenin en sık nedeni rüptürden bile önce Mİ (MINS) ve solunum/böbrek komplikasyonlarıdır!',
    'Torasik Aort Anevrizmasında (TAA) Yerel Bası Etkileri: Büyük arkus/inen TAA’lar sol rekürren laringeal sinire (ses kısıklığı — Ortner sendromu!), sol ana bronşa veya trakeaya bası yaparak zor entübasyon/ekstübasyon stridoru ve aort kökünde dilatasyonla ciddi Aort Kapak Yetmezliği oluşturabilir.',
  ],
  severityClassification: {
    title: 'Aort Anevrizması & Greftli Hasta Durumuna Göre Non-Aortik Cerrahi Triyajı',
    rows: [
      {
        stage: 'Küçük-Orta Asemptomatik Anevrizma (AAA < 5,5 cm [Kadın < 5,0] · TAA < 5,0–5,5 cm)',
        criteria:
          'Güncel USG/BT (son 6–12 ay) ile çap stabil, yıllık büyüme < 0,5–1 cm, sırt/karın ağrısı veya hassasiyet yok.',
        anestheticImplication:
          'Elektif non-aortik cerrahiye GÜVENLE ALINABİLİR. β-bloker/Statin devam, ani SKB piklerinden kaçınma (SKB < 140), KAH/KOAH/KBH optimizasyonu ve majör cerrahide arter hattı + post-op MINS takibi.',
      },
      {
        stage: 'Büyük veya Yüksek Riskli Opere Edilmemiş Anevrizma (AAA ≥ 5,5 cm · Hızlı Büyüyen · Sakküler · Kalıtsal Aortopati)',
        criteria:
          'AAA ≥ 5,5 cm (kadında ≥ 5,0), TAA ≥ 5,5 cm (Marfan/Loeys-Dietz/BAV’da ≥ 4,0–5,0 cm), > 0,5 cm/6 ay büyüme veya ağrı/hassasiyet.',
        anestheticImplication:
          'ELEKTİF NON-AORTİK CERRAHİYİ ERTELE (önce KVC/endovasküler onarım değerlendirmesi!). Acil/kanser gibi ertelenemeyen vakada: indüksiyon öncesi arter hattı, dar tansiyon kontrolü (SKB 105–130, KH 60–75), Esmolol/Nikardipin hazır, düşük basınçlı laparoskopi/açık cerrahi ve KVC haberdar!',
      },
      {
        stage: 'EVAR veya Açık Abdominal Aort Grefti Sonrası Stabil Hasta',
        criteria:
          'Son takip BT’de Tip I/III endoleak yok, kese stabilize/küçülmüş; Aspirin ± P2Y₁₂/antikoagülan kullanımı mevcut olabilir.',
        anestheticImplication:
          'Elektif non-aortik cerrahiye alınabilir. Greft enfeksiyonu profilaksisi (katı asepsi + endikasyonda antibiyotik), iliyak bacak kinking/turnike yasağı, kontrast/böbrek koruması, antiplatelet (ASRA) kontrolü ve GİS kanamasında AEF şüphesi!',
      },
      {
        stage: 'TEVAR veya Açık Torakoabdominal Greft Sonrası Hasta (Yüksek Spinal Hassasiyet!)',
        criteria:
          'Torasik/torakoabdominal aortta stent-greft/greft öyküsü (interkostal arterler kapalı → kollateral bağımlı spinal kord!); sol subklavyen kapatılmış olabilir!',
        anestheticImplication:
          'HİPOTANSİYONDAN KESİN KAÇIN (MAP ≥ 75–85 mmHg, Hb ≥ 9–10 g/dL)! Sol subklavyen kapatıldıysa NIBP/arter hattını SAĞ koldan al! Post-op her nörolojik bacak güçsüzlüğü acil spinal kord iskemisi (MAP yükseltme ± BOS drenajı) olarak yönetilir!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Pre-Op Çap & Semptom Kuralı: AAA ≥ 5,5 cm (Kadın ≥ 5,0), Hızlı Büyüyen veya Ağrılıysa Elektifi Ertele!',
      content:
        'Asemptomatik küçük-orta anevrizma (< 5,5 cm) elektif non-aortik cerrahiye engel değildir. Ancak cerrahi onarım eşiğine ulaşmış (≥ 5,5 cm; kadında ≥ 5,0 cm; Marfan/Loeys-Dietz’te ≥ 4,0–5,0 cm), son 6 ayda > 0,5 cm büyümüş, sakküler veya ağrılı/palpasyonla hassas anevrizmada elektif non-aortik cerrahi ertelenip önce KVC/damar cerrahisi konsülte edilmelidir.',
    },
    {
      number: 2,
      title: 'İzlemdeki Anevrizmada Laplace Koruması: Hipertansif Pikleri ve dP/dt Artışını Sil!',
      content:
        'Laringoskopi, yetersiz analjezi, CO₂ pnömoperitonyumu ve ekstübasyon öksürüğü sırasında SKB’nin aniden > 150–160 mmHg’ye fırlaması duvar gerilimini katlayarak rüptür riskini artırır. Kronik β-bloker ameliyat sabahı mutlaka verilir; laringoskopi ve ekstübasyon Fentanil/Remifentanil + Lidokain/Esmolol ile pürüzsüzleştirilir, Ketamin ve yüksek doz Efedrin’den kaçınılır.',
    },
    {
      number: 3,
      title: 'TEVAR Sonrası Hastada Zıt Tuzak: Hipotansiyon (MAP < 70–75 mmHg) = Gecikmiş Parapleji!',
      content:
        'Opere olmamış anevrizmada yüksek tansiyon ne kadar tehlikeliyse, daha önce TEVAR veya torakoabdominal aort grefti geçirmiş hastada da HİPOTANSİYON ve ANEMİ o kadar tehlikelidir! Kapanmış interkostal arterler yüzünden spinal kord kollaterallere bağımlıdır → non-aortik cerrahi boyunca MAP ≥ 75–85 mmHg, Hb ≥ 9–10 g/dL korunur, sol subklavyen kapatıldıysa arter/NIBP sağ koldan ölçülür ve uyanmada mutlaka bacak motor muayenesi yapılır!',
    },
    {
      number: 4,
      title: 'Aort Greftli Hastada 3 Sessiz Tehlike: Greft Enfeksiyonu, İliyak Kinking/Turnike ve Aortoenterik Fistül',
      content:
        '(1) Sentetik aort grefti enfeksiyonu %25–50 mortalitelidir → ürolojik, GİS, ortopedik veya cilt kesili cerrahilerde eksiksiz antibiyotik profilaksisi ve katı santral/periferik kateter aseptiği uygulanır. (2) EVAR/aortobifemoral greftli bacakta pnömatik turnike veya aşırı litotomi fleksiyonu greft bacağını katlayıp akut bacak iskemisi (tromboz) yapabilir — ortopedi/jinekoloji ekibi uyarılır! (3) Greftli hastada açıklanamayan GİS kanaması ("herald bleed") aksi kanıtlanana dek Aortoenterik Fistüldür!',
    },
    {
      number: 5,
      title: 'Aort Anevrizması = Yüksek Gizli KAH (%40–60), KOAH (%30–50) ve KBH İşaretidir!',
      content:
        'Non-aortik cerrahide bu hastalarda en sık morbidite/mortalite koroner iskemi (MINS), solunum yetmezliği ve akut böbrek hasarıdır. Kronik Statin, β-bloker ve Aspirin (endikasyona göre) sürdürülür; orta-majör cerrahide 5-derivasyon EKG (DII+V5), normotermi, nefrotoksinlerden (NSAİİ/kontrast) kaçınma ve ESC Sınıf I uyarınca post-op 24. & 48. saat hs-cTn (MINS) takibi yapılır.',
    },
    {
      number: 6,
      title: 'Büyük TAA’da Hava Yolu Basısı & Aort Yetmezliğini, Büyük AAA’da Karın İçi Basınç/Laparoskopiyi Unutma!',
      content:
        'Büyük torasik arkus/inen TAA’da ses kısıklığı (sol rekürren laringeal sinir basısı), stridor veya trakea/sol ana bronş itilmesi varsa pre-op Toraks BT incelenip video laringoskop/FOB hazırlanır; kök anevrizmasında TTE ile Aort Yetmezliği taranır. Büyük AAA’da yüksek basınçlı CO₂ pnömoperitonyumu SVR ve SKB’yi belirgin artırır → düşük pnömoperitonyum basıncı (< 10–12 mmHg) ve agresif kan basıncı kontrolü uygulanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı — Opere Edilmemiş Anevrizma (AAA / TAA)',
      direction: 'down',
      target: 'SKB 105–135 mmHg · Bazalin ± %15’i (Ani SKB > 140–150 pikleri KESİN ÖNLE!)',
      rationale: 'Laplace yasasına göre ani sistolik basınç pikleri duvar gerilimini ve rüptür riskini keskin biçimde artırır.',
    },
    {
      parameter: 'Kan Basıncı — TEVAR / Torakoabdominal Greft Sonrası Hasta',
      direction: 'up',
      target: 'MAP ≥ 75–85 mmHg (Hipotansiyon MAP < 70 mmHg KESİN ÖNLE!) · Hb ≥ 9–10 g/dL',
      rationale: 'Kapanmış interkostal arterler sonrası spinal kord perfüzyonu kollateral akıma ve yüksek-normal MAP’a bağımlıdır.',
    },
    {
      parameter: 'Kalp Hızı (dP/dt & KAH Koruması)',
      direction: 'down',
      target: '60–75/dk (Sinüs ritmi · Taşikardi > 85–90/dk önle!)',
      rationale: 'Düşük kalp hızı hem aort duvarındaki pulsatil stresi (dP/dt) hem de yüksek sıklıktaki gizli KAH’ın miyokard O₂ tüketimini azaltır.',
    },
    {
      parameter: 'Renal Perfüzyon & Sıvı Dengesi',
      direction: 'stable',
      target: 'Övolemi · İdrar çıkışı ≥ 0,5 mL/kg/sa · Nefrotoksin (NSAİİ/kontrast) ✕',
      rationale: 'EVAR/AAA hastalarında bazal KBH ve renal arter tutulumu sıktır; hipovolemi ve nefrotoksinler hızla ABH yapar.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Ketamin & Yüksek Doz Efedrin / Adrenalin Pikleri (Opere Edilmemiş Büyük Anevrizmada!)',
        detail: 'Ani sempatik deşarj, taşikardi ve SKB sıçraması (dP/dt ↑) yaparak büyük anevrizmada rüptür ve gizli KAH’ta iskemi tetikler.',
        alternative: 'Fentanil/Remifentanil + yavaş titre Propofol/Etomidat + gerekirse saf α-agonist Fenilefrin veya düşük doz Noradrenalin',
      },
      {
        agent: 'Beta-Blokersiz Tek Başına Güçlü Arteriyolar Vazodilatör (Hidralazin / Tek Başına Sodyum Nitroprussid)',
        detail: 'Refleks taşikardi ve ventriküler ejeksiyon hızı (dP/dt) artışıyla aort duvar stresini paradoksal olarak yükseltir!',
        alternative: 'Önce IV Esmolol ile kalp hızını 60–70/dk’ya çek, ardından gerekiyorsa IV Nikardipin veya Nitrogliserin ekle',
      },
      {
        agent: 'NSAİİ’ler (İbuprofen, Ketorolak, Diklofenak — Özellikle EVAR/KBH/KAH Eşliğinde)',
        detail: 'Aort anevrizması hastalarında sık eşlik eden KBH, renovasküler hastalık ve KAH zemininde ABH, hipertansiyon ve MACE riskini artırır.',
        alternative: 'Parasetamol + rejyonal blok / dikkatli titre opioid',
      },
      {
        agent: 'EVAR / İliyak Greftli Bacakta Pnömatik Turnike (Ortopedi Cerrahisinde!)',
        detail: 'İliyak/femoral stent-greft veya bypass bacağını dıştan ezerek akut greft trombozu ve ekstremite kaybına yol açabilir.',
        alternative: 'Turnikesiz cerrahi + damar cerrahisi onayı ve post-op distal nabız/Doppler kontrolü',
      },
    ],
    caution: [
      {
        agent: 'Nöroaksiyel Blok (Spinal / Epidural) — TEVAR Sonrası veya Antiplatelet/Antikoagülan Altındaki Hastada!',
        detail: 'TEVAR sonrası hastada tek-doz spinalin yaratacağı ani MAP düşüşü (< 65–70 mmHg) spinal kord iskemisi/parapleji riski taşır! Ayrıca EVAR/KAH nedeniyle DAPT/DOAK kullanımında ASRA kuralları geçerlidir.',
        alternative: 'TEVAR hastasında profilaktik Fenilefrin/Noradrenalin ile MAP ≥ 75–85 koru veya dengeli GA tercih et; ASRA sürelerini doğrula',
      },
      {
        agent: 'Yüksek Basınçlı Laparoskopi (CO₂ Pnömoperitonyumu > 14–15 mmHg — Büyük Opere Edilmemiş AAA’da)',
        detail: 'Aortik bası + hiperkapni + sempatik uyarı SVR ve SKB’yi belirgin yükselterek duvar gerilimini artırır.',
        alternative: 'Düşük basınçlı pnömoperitonyum (< 10–12 mmHg), normokapni ve arter hattıyla yakın SKB kontrolü',
      },
      {
        agent: 'İyotlu Kontrast Maddeler (EVAR/TEVAR Takipli Hastada)',
        detail: 'Tekrarlayan BT anjiyolar ve renal arter stenozu nedeniyle kontrast nefropatisi riski yüksektir.',
        alternative: 'Mümkünse kontrastsız yöntem, izotonik hidrasyon ve nefrotoksinlerden kaçınma',
      },
    ],
    preferred: [
      {
        agent: 'Esmolol (0,5 mg/kg bolus + 50–200 mcg/kg/dk) + Nikardipin (5–15 mg/sa)',
        detail: 'Laringoskopi, cerrahi uyarı ve ekstübasyonda hem kalp hızını (dP/dt ↓) hem SKB’yi (< 130–140 mmHg) saniyeler içinde pürüzsüz kontrol eden ideal ikilidir.',
      },
      {
        agent: 'Remifentanil / Fentanil + Düşük-Orta MAK Sevofluran (veya TIVA) + IV Lidokain',
        detail: 'Hava yolu reflekslerini ve öksürük/hipertansiyon piklerini bastırarak pürüzsüz indüksiyon ve ekstübasyon sağlar.',
      },
      {
        agent: 'Fenilefrin / Noradrenalin (Özellikle TEVAR Sonrası MAP ≥ 75–85 Korumasında!)',
        detail: 'Taşikardi yaratmadan spinal kollateral perfüzyon basıncını ve koroner diyastolik basıncı güvenle korur.',
      },
      {
        agent: 'Perioperatif Antibiyotik Profilaksisi (Aort Greftli Hastada Endikasyona Göre)',
        detail: 'Sentetik vasküler greft enfeksiyonunu önlemek için cerrahi insizyondan 30–60 dk önce tam zamanında uygulanır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Beta-Blokerler & Statinler (Kronik Aort / KAH Tedavisi)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM',
        timing: 'Kesilmeden devam',
        rationale: 'Beta-bloker kesilmesi rebound taşikardi/hipertansiyonla rüptür ve Mİ riskini katlar; Statin plak ve anevrizma duvar stabilitesi sağlar.',
      },
      {
        drugClass: 'ACEi / ARB (Hipertansiyon İçin — Özellikle TEVAR Sonrası!)',
        action: 'individualize',
        actionLabel: 'TEVAR’DA SABAH TUT · HİPERTANSİF AAA’DA BİREYSELLEŞTİR',
        timing: 'TEVAR sonrası hastada indüksiyon hipotansiyonu/parapleji riskini azaltmak için ameliyat sabahı tut; refrakter hipertansif izlemdeki AAA’da kardiyolojiyle bireyselleştir',
        rationale: 'TEVAR hastasında indüksiyon hipotansiyonu en tehlikeli komplikasyonken, kontrolsüz hipertansif AAA’da SKB kontrolü önceliklidir.',
      },
      {
        drugClass: 'Aspirin & P2Y₁₂ / Antikoagülanlar (EVAR/TEVAR + KAH/AF)',
        action: 'individualize',
        actionLabel: 'ASPİRİN GENELLİKLE DEVAM · P2Y₁₂/DOAK ASRA’YA GÖRE',
        timing: 'Stentli KAH veya yakın EVAR/TEVAR’da Aspirin devam; P2Y₁₂/DOAK cerrahi kanama riskine göre yönetilir',
        rationale: 'Greft/koroner tromboz koruması ile cerrahi kanama dengesi kurulur.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Asemptomatik AAA ≥ 5,5 cm (Kadın ≥ 5,0 cm) veya TAA ≥ 5,5 cm (Marfan/Loeys-Dietz/BAV’da ≥ 4,0–5,0 cm)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF NON-AORTİK CERRAHİYİ ERTELE — Önce KVC Değerlendirmesi!',
      detail: 'Cerrahi onarım eşiğine ulaşmış anevrizmada perioperatif stres rüptür riskini yükseltir; elektif non-aortik cerrahi mümkünse aort onarımı sonrasına ertelenir.',
    },
    {
      condition: 'Hızlı Büyüyen (> 0,5 cm/6 ay veya > 1 cm/yıl), Sakküler veya Semptomatik/Hassas Anevrizma',
      decision: 'defer',
      decisionLabel: 'MUTLAK ERTELE — Acil Damar Cerrahisi / KVC!',
      detail: 'Yaklaşan rüptür (impending rupture) işaretidir; elektif non-aortik cerrahi kesinlikle yapılamaz.',
    },
    {
      condition: 'EVAR/TEVAR Sonrası Yüksek Basınçlı Endoleak (Tip I veya III) veya Aortoenterik Fistül Şüphesi (GİS Kanaması/Ateş)',
      decision: 'defer',
      decisionLabel: 'ERTELE — Acil BT Anjiyografi & Damar Cerrahisi!',
      detail: 'Tip I/III endoleak keseye sistemik basınç iletir (rüptür riski!); açıklanamayan GİS kanaması ölümcül AEF habercisi olabilir.',
    },
    {
      condition: 'Asemptomatik Stabil AAA < 5,5 cm (< 5,0 Kadın) / TAA < 5,0 cm veya Sorunsuz Takip Edilen EVAR/TEVAR/Greft',
      decision: 'proceed',
      decisionLabel: 'ÖNLEMLERLE DEVAM (Laplace / TEVAR MAP ≥ 75 / KAH Koruması)',
      detail: 'Son 6–12 ay güncel görüntüleme normalse uygun hemodinamik hedefler, antibiyotik profilaksisi ve MINS sürveyansıyla güvenle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Anevrizmanın tam yeri (infrarenal, jukstarenal, inen torasik, arkus, aort kökü), en son ölçülen çapı (cm), büyüme hızı, daha önce EVAR/TEVAR/açık greft yapılıp yapılmadığı ve endoleak durumu sorgulanır.',
        'Yaklaşan rüptür / lokal bası kırmızı bayrakları taranır: yeni karın/sırt/yan ağrısı, palpasyonla hassas pulsatil kitle, ses kısıklığı (TAA rekürren sinir basısı!), disfaji, hemoptizi veya greftli hastada açıklanamayan melena/hematemez (aortoenterik fistül!).',
        'TEVAR geçirmiş hastalarda bazal alt ekstremite motor/duyu muayenesi ve sol subklavyen arterin kapatılıp kapatılmadığı (iki koldan tansiyon ölçümü!) mutlaka kaydedilir.',
      ],
      diagnosticsAndLabs: [
        'Güncel BT Anjiyografi / Aort USG (son 6–12 ay): Çap, sakküler yapı, trombüs, EVAR/TEVAR endoleak durumu ve TAA’da trakea/sol ana bronş basısı.',
        'Kardiyopulmoner Tarama (Gizli KAH %40–60 & KOAH %30–50!): 12-derivasyon EKG, aort kökü/TAA veya yüksek riskte TTE (aort yetmezliği + LVEF!), bazal hs-cTn, eGFR/kreatinin (KBH!), tam kan sayımı (Hb ≥ 9–10 hedefi TEVAR’da!) ve koagülasyon.',
      ],
      optimizationAndConsults: [
        'Büyük anevrizma (≥ 5,5 cm), endoleak veya aortoenterik fistül şüphesinde KVC / Damar Cerrahisi konsültasyonu.',
        'Ortopedi/jinekoloji/genel cerrahi ekibine EVAR/iliyak greft varlığı bildirilerek turnike yasağı ve aşırı kalça fleksiyonundan kaçınma planlanır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hem dengeli genel anestezi hem de uygun vakada rejyonal/periferik blok uygulanabilir; temel ilke izlemdeki anevrizmada ani SKB piklerini, TEVAR sonrası hastada ise ani MAP düşüşlerini (< 75 mmHg) önlemektir.',
        'TEVAR sonrası hastada tek-doz spinal anestezi ani hipotansiyonla spinal kord iskemisi yapabileceğinden tercih edilmez (rejyonal gerekirse periferik blok veya çok yavaş titre epidural + profilaktik Fenilefrin!).',
      ],
      monitoringAndAccess: [
        '5-Derivasyon EKG (DII + V5; yüksek gizli KAH yükü!), normotermi ısıtıcısı ve orta-majör cerrahide (veya büyük anevrizma / TEVAR sonrası her anlamlı cerrahide!) indüksiyon öncesi invaziv arter hattı!',
        'Sol subklavyen arteri kapatılmış TEVAR hastasında NIBP ve arter hattı mutlaka SAĞ koldan alınır!',
      ],
      airwayManagement: [
        'Laringoskopi hipertansif pikini tamamen baskıla (Fentanil/Remifentanil + IV Lidokain + gerekirse Esmolol 0,5 mg/kg).',
        'Büyük arkus/torasik anevrizmada ses kısıklığı veya BT’de trakea/bronş basısı varsa video laringoskop / uyanık fiberoptik hazırlığı yapılır.',
      ],
      inductionAndMaintenance: [
        'İzlemdeki Anevrizma: Yavaş titre Propofol veya Etomidat + Fentanil/Remifentanil + Rokuronyum; idamede Sevofluran/TIVA + hazır Esmolol/Nikardipin. Ketamin’den kaçın!',
        'TEVAR Sonrası Hasta: İndüksiyon hipotansiyonunu önlemek için baştan düşük doz Fenilefrin/Noradrenalin infüzyonu hazır; MAP ≥ 75–85 mmHg kesintisiz sürdürülür!',
      ],
      ventilationFluidPosition: [
        'Normokapni (hiperkapni sempatik SKB piki yapar!), normotermi ve övolemi; TEVAR hastasında kanama hızla yerine konur (Hb ≥ 9–10 g/dL).',
        'EVAR/aortobifemoral greftli hastada aşırı litotomi kalça fleksiyonundan ve greftli bacakta turnikeden kaçınılır; büyük AAA’da yüksek basınçlı pnömoperitonyum (< 10–12 mmHg) sınırlandırılır.',
      ],
      emergenceAndExtubation: [
        'Pürüzsüz, öksürüksüz, hipertansiyonsuz ekstübasyon (IV Lidokain, düşük doz Remifentanil/Deksmedetomidin veya Esmolol köprüsü + etkin analjezi).',
        'TEVAR sonrası hasta uyanır uyanmaz PACU’da alt ekstremite motor muayenesi (iki bacak hareketi!) belgelenir!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Yüksek KAH yükü nedeniyle orta-majör non-aortik cerrahide post-op 24. ve 48. saat hs-cTn (MINS sürveyansı — ESC Sınıf I!) ve yakın SKB kontrolü.',
        'TEVAR sonrası hastada ilk 24–48 saatte MAP ≥ 75 mmHg korunur ve düzenli bacak motor takibi yapılır — yeni gelişen bacak güçsüzlüğü/uyuşma ACİL SPİNAL KORD İSKEMİSİ (derhal MAP’ı 90–100’e çıkar + Hb > 10 + acil KVC/nöroşirürji BOS drenajı — COPS protokolü!) kabul edilir.',
      ],
      analgesiaStrategy: [
        'Kontrolsüz post-op ağrı hipertansif pik ve Mİ’nin en sık nedenidir → Parasetamol + periferik/fasyal bloklar + dikkatli titre opioid; KBH/KAH nedeniyle NSAİİ’lerden kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Kronik β-bloker, Statin ve Aspirin en erken dönemde sürdürülür; EVAR/greftli hastada post-op distal ayak nabızları/Doppler kontrol edilir ve açıklanamayan GİS kanaması veya ani sırt/karın ağrısı gelişirse acil BT anjiyo istenir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'post-tevar-delayed-paraplegia-cops',
      title: 'TEVAR / Aort Greftli Hastada Non-Aortik Cerrahi Sonrası Gecikmiş Parapleji (COPS Kurtarma)',
      badge: 'TEVAR Kırmızı Bayrak',
      tone: 'indigo',
      items: [
        'Neden Gelişir?: Torasik stent-greft (TEVAR) interkostal arterleri kapattığı için spinal kord perfüzyonu hassas kollaterallere bağlıdır; non-aortik cerrahideki 15–20 dakikalık MAP < 65 mmHg atağı veya Hb < 8 g/dL gecikmiş parapleji tetikleyebilir!',
        'PACU / Serviste İlk 60 Saniye (COPS İlkeleri): Yeni bacak güçsüzlüğü / parapleji fark edildiği anda hastayı düz yatır, FiO₂ artır, Noradrenalin/Fenilefrin ile hemen MAP ≥ 90–100 mmHg’ye yükselt, Hb < 10 g/dL ise eritrosit transfüze et, kardiyak debiyi/sıvıyı optimize et ve acil KVC + Nöroşirürji ekibini lomber BOS drenajı (hedef CSFP < 10 mmHg, SCPP ≥ 80 mmHg!) için çağır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Non-Aortik Cerrahi Sırasında veya Pre-Op/Post-Op Dönemde Beklenmedik Anevrizma Rüptürü / Aortoenterik Fistül Kanaması',
    subtitle: 'İlk 60 Saniyede Permissive Hypotension, 1:1:1 MTP ve Acil KVC/Endovasküler Aktivasyon',
    triggers: [
      'Büyük izlemdeki anevrizmada (≥ 5,5 cm) şiddetli laringoskopi/ekstübasyon hipertansif piki sonrası rüptür',
      'Aort greftli hastada GİS endoskopisi/cerrahisi sırasında aortoenterik fistülün masif kanamaya açılması',
    ],
    recognition: [
      'Ani refrakter derin hipotansiyon, taşikardi, hızla düşen Hb/ETCO₂, hızla şişen/gerginleşen batın (AAA rüptürü) veya masif üst GİS hemorajisi (aortoenterik fistül)',
      'Yatak başı batın USG’de dev AAA + retroperitoneal/intraperitoneal serbest sıvı (veya TAA’da sol hemotoraks / hemoperikardiyum)',
    ],
    immediateSteps: [
      '1. YARDIM + ACİL KVC / DAMAR CERRAHİSİ + MASİF TRANSFÜZYON (MTP) AKTİVE ET: Devam eden non-aortik cerrahiyi derhal durdur/kapat, 2 adet 14–16 G IV + rapid infuser + arter hattı sağla, FiO₂ 1,0 ver!',
      '2. PERMİSSİVE HYPOTENSİON (SKB 70–90 mmHg): Aort klemp/REBOA/EVAR kontrolü sağlanana kadar aşırı kristaloid veya agresif vazopresörle SKB’yi > 100–110 mmHg’ye fırlatma (retroperitoneal tamponad pıhtısını patlatır!).',
      '3. 1:1:1 KAN ÜRÜNÜ + TRANEKSAMİK ASİT + NORMOTERMİ: Sıcak eritrosit + TDP + trombosit (1:1:1), IV Traneksamik asit 1 g, iyonize Ca²⁺ > 1,1 mmol/L sağla ve hastayı saniyeler içinde acil KVC/hibrit endovasküler ameliyathaneye devret!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon (MTP) & Hemorajik Şok Protokolünü Aç',
  },
  quickChecklist: [
    'Güncel aort görüntülemesi (çap < 5,5 cm [kadın < 5,0], stabil büyüme, hassasiyet yokluğu) veya EVAR/TEVAR endoleak yokluğu doğrulandı',
    'İzlemdeki anevrizmada kronik β-bloker + Statin sabah verildi; laringoskopi/ekstübasyon için Esmolol + Nikardipin hazırlandı',
    'TEVAR geçirmiş hastada MAP ≥ 75–85 mmHg, Hb ≥ 9–10 g/dL, sağ kol arter/NIBP (sol subklavyen kapalıysa!) ve post-op bacak motor takibi planlandı',
    'Aort greftli hastada antibiyotik profilaksisi, iliyak bacakta turnike/aşırı fleksiyon yasağı ve AEF kırmızı bayrağı ekiple paylaşıldı',
    'Gizli KAH (%40–60), KOAH ve KBH değerlendirildi; 5-derivasyon EKG (DII+V5), NSAİİ yasağı ve post-op 24/48 sa hs-cTn (MINS) planlandı',
  ],
  contextualLinks: [
    {
      label: 'Aort Diseksiyonu (Kronik Tip B, Opere Tip A/TEVAR & Anti-İmpuls)',
      href: '#arac=comorbidities&sub=aortic-dissection',
      badge: 'Aort',
    },
    {
      label: 'Karotis Arter Hastalığı (Serebral Perfüzyon, İnme Erteleme & Beach-Chair)',
      href: '#arac=comorbidities&sub=carotid-artery-disease',
      badge: 'Vasküler',
    },
    {
      label: 'Hipertansiyon (Perioperatif SKB/dP-dt Kontrolü & Esmolol/Nikardipin)',
      href: '#arac=comorbidities&sub=hypertension',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Koroner Arter Hastalığı — KAH (Gizli KAH %50 & MINS Sürveyansı)',
      href: '#arac=comorbidities&sub=coronary-artery-disease',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Aort Yetmezliği (Aort Kökü Anevrizması Eşlikli AY)',
      href: '#arac=comorbidities&sub=aortic-regurgitation',
      badge: 'Kapak',
    },
    {
      label: 'KOAH (Aort Anevrizmasında %30–50 Eşlik Eden Akciğer Riski)',
      href: '#arac=comorbidities&sub=copd',
      badge: 'Solunum',
    },
    {
      label: 'Masif Transfüzyon & Hemorajik Şok (MTP 1:1:1)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil Kriz',
    },
    {
      label: 'Esmolol Protokolü (Laringoskopi / Ekstübasyon dP/dt Koruması)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
    {
      label: 'Nikardipin Protokolü (Titre SKB Kontrolü)',
      href: '#tedavi=nicardipine',
      badge: 'İlaç',
    },
    {
      label: 'Norepinefrin Protokolü (TEVAR Sonrası MAP ≥ 75–85 Koruması)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Mazzolai L, Teixido-Tura G, Lanzi S, et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases. Eur Heart J. 2024;45(36):3538-3700.',
      type: 'guideline',
      note: 'AAA (≥ 5,5 cm erkek / ≥ 5,0 cm kadın) ve TAA müdahale eşikleri, kalıtsal aortopatiler, EVAR/TEVAR takibi ve endoleak/greft enfeksiyonu yönetimi.',
    },
    {
      citation:
        'Isselbacher EM, Preventza O, Hamilton Black J III, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation / JACC. 2022.',
      type: 'guideline',
      note: 'Aort anevrizmalarında kan basıncı/β-bloker hedefleri, TEVAR sonrası spinal kord iskemisi koruması (MAP ≥ 80–90 / COPS) ve aortoenterik fistül yönetimi.',
    },
    {
      citation:
        'Halvorsen S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery & Thompson A, et al. 2024 AHA/ACC Perioperative Guideline.',
      type: 'guideline',
      note: 'Aort anevrizması hastalarının yüksek kardiyovasküler risk sınıfı, β-bloker/Statin devamı ve post-op 24/48 saat hs-cTn (MINS) sürveyansı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (10th Ed.) — Diseases of the Aorta.',
      type: 'textbook',
      note: 'Laplace duvar gerilimi kontrolü, TAA hava yolu/rekürren sinir basısı, TEVAR sonrası non-aortik cerrahide spinal perfüzyon ve greft koruması.',
    },
  ],
};
