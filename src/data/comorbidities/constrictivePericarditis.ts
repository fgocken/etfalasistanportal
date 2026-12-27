import { ComorbidityDefinition } from '../../types/comorbidities';

export const constrictivePericarditis: ComorbidityDefinition = {
  id: 'constrictive-pericarditis',
  name: 'Konstriktif Perikardit (Kronik, Geçici İnflamatuvar & Efüzif-Konstriktif · Perikardiyektomi)',
  englishName:
    'Constrictive Pericarditis (Chronic Calcific, Transient Inflammatory & Effusive-Constrictive Pericarditis) — Fixed Stroke Volume, HR 75–95/min, RCM Differentiation (Annulus Reversus), Pericardiectomy Massive Bleeding & Post-Decortication Low Cardiac Output',
  shortCode: 'Konstriktif Perikardit',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['solunum', 'hepatobilier_gis'],
  isOrphan: false,
  aliases: [
    'Konstriktif Perikardit',
    'Constrictive Pericarditis',
    'Kalsifik Perikardit',
    'Zırh Kalp',
    'Perikardiyektomi',
    'Pericardiectomy',
    'Efüzif-Konstriktif Perikardit',
    'Effusive-Constrictive Pericarditis',
    'ECP',
    'Geçici Konstriktif Perikardit',
    'Transient Constrictive Pericarditis',
    'Kussmaul Bulgusu',
    'Dip and Plateau',
    'Karekök İşareti',
    'Annulus Reversus',
    'Septal Sıçrama',
    'Septal Bounce',
  ],
  tags: [
    { label: 'Sabit Düşük Atım Hacmi: KH 75–95/dk Koru! (Bradikardi = Ani Şok · Beta-Bloker ✕!)', tone: 'rose' },
    { label: 'Dar Yüksek-Normal Preload · Yüksek PEEP & Yüksek Spinal ✕ · Etomidat Tercihli!', tone: 'amber' },
    { label: 'Perikardiyektomi: Ani Masif Kanama + Manipülasyon VT/VF + Dekortikasyon Sonrası Düşük Debi!', tone: 'indigo' },
    { label: 'RCM Ayrımı (Annulus Reversus · Septal Bounce) · Geçici & Efüzif-Konstriktif · ESC Kılavuzu', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESC Perikardiyal Hastalıklar Kılavuzları (2015 / 2025) · Mayo Clinic Konstriksiyon Kriterleri · Stoelting’s 8e · Kaplan’s Cardiac Anesthesia',
  summary:
    'Konstriktif Perikardit (CP), geçirilmiş kalp cerrahisi, idiyopatik/viral perikardit, radyoterapi veya tüberküloz sonrası kalınlaşmış, fibrotik ve sıklıkla kalsifiye olmuş sert perikard kesesinin kalbi bir "zırh" gibi sararak orta-geç diyastolde doluşu mekanik olarak kısıtladığı kronik sağ ağırlıklı kalp yetmezliği sendromudur. Üç farklı klinik formu vardır: (1) Kronik Kalsifik/Fibröz Konstriktif Perikardit (tek küratif tedavi cerrahi perikardiyektomidir), (2) Geçici (Transient) İnflamatuvar Konstriktif Perikardit (yüksek CRP + KMR perikardiyal ödem/LGE vardır; 2–3 ay NSAİİ + Kolşisin ± steroidle cerrahisiz iyileşebilir!), (3) Efüzif-Konstriktif Perikardit (ECP — perikard sıvısı boşaltıldıktan sonra dahi RA/CVP basıncının ≥ 10 mmHg kalması). Hemodinamik olarak kalp erken diyastolde hızla dolup sert perikarda çarparak aniden durur ("dip-and-plateau" / karekök işareti); atım hacmi sabit-düşük olduğundan kardiyak debi KALP HIZINA (75–95/dk) ve yüksek-normal preload’a bağımlıdır! Anestezi yönetiminde bradikardiden, agresif diürez/hipovolemiden, yüksek PEEP’ten ve tek-doz yüksek spinal anesteziden kesin kaçınılır. Küratif Perikardiyektomi ameliyatında ise yapışık perikard soyulurken ani masif atriyal/ventriküler/koroner kanama, şiddetli manipülasyon VT/VF’si, frenik sinir hasarı ve dekortikasyon sonrası kronik miyokard atrofisine bağlı geçici düşük kardiyak debi sendromu için 2 kalın IV, rapid infuser, TEE ve KPB yedekliği zorunludur.',
  redFlagBanner: {
    title: 'KONSTRİKTİF PERİKARDİT 5 MUTLAK KURALI — SABİT SV (BRADİKARDİ ✕), DAR PRELOAD, YÜKSEK PEEP/SPİNAL ✕, PERİKARDİYEKTOMİDE MASİF KANAMA VE DEKORTİKASYON SONRASI DÜŞÜK DEBİ',
    message:
      '1) SERT PERİKARD İÇİNDE ATIM HACMİ (SV) SABİT VE DÜŞÜKTÜR — KARDİYAK DEBİ KALP HIZINA BAĞIMLIDIR! BRADİKARDİ (< 60–65/DK), BETA-BLOKER VEYA YÜKSEK DOZ OPİOİD ANINDA HİPOTANSİYON VE ŞOK YAPAR (HEDEF KH 75–95/DK)! 2) YÜKSEK CVP/JVD SIVI FAZLALIĞI DEĞİL YÜKSEK DOLUŞ BASINCI GEREKSİNİMİDİR: AGRESİF PRE-OP DİÜREZ, VENODİLATASYON (PROPOFOL/NİTROGLİSERİN) VEYA YÜKSEK SPİNAL PRELOAD’I ÇÖKERTİR; ÖTE YANDAN AŞIRI SIVI YÜKLEME DE AKCİĞER ÖDEMİ VE KONJESTİF HEPATOPATİYİ AĞIRLAŞTIRIR! 3) YÜKSEK PEEP VE YÜKSEK PLATO BASINCI VENÖZ DÖNÜŞÜ ENGELLEYEREK DEBİYİ HIZLA DÜŞÜRÜR → DÜŞÜK PEEP (≤ 5 cmH₂O) VE DÜŞÜK VT! 4) PERİKARDİYEKTOMİDE MİYOKART/ATRİYUM/KORONER LASERASYONUNA BAĞLI SANİYELER İÇİNDE MASİF KANAMA VE MANİPÜLASYON VT/VF RİSKİ VARDIR → 2 KALIN IV (14–16 G) + RAPİD İNFUSER + HAZIR KAN ÜRÜNLERİ + TEE + KPB YEDEK! 5) DEKORTİKASYON SONRASI KRONİK MİYOKARD ATROFİSİ NEDENİYLE GEÇİCİ AĞIR DÜŞÜK KARDİYAK DEBİ GELİŞEBİLİR → İNOTROP HAZIR (DOBUTAMİN / MİLRİNON / EPİNEFRİN)!',
  },
  cockpitHighlights: [
    {
      label: 'Sabit SV & Kalp Hızı',
      value: 'KH 75–95/dk · Bradikardi ✕!',
      detail: 'Atım hacmi sabit-düşük! Beta-bloker ve derin bradikardi anında şok yapar; sinüs ritmi/atriyal kick (veya AF’de 80–95/dk) koru.',
      tone: 'rose',
    },
    {
      label: 'Preload & Ventilasyon',
      value: 'Dar Yüksek Preload · PEEP ≤ 5',
      detail: 'CVP yüksek (12–18 mmHg) ama aşırı diürez veya yüksek spinal venöz dönüşü sıfırlar! Düşük PEEP + Etomidat tercihli indüksiyon.',
      tone: 'amber',
    },
    {
      label: 'RCM Ayrımı (Mayo)',
      value: 'Annulus Reversus · Septal Bounce',
      detail: 'Medial e’ > Lateral e’ (≥ 8–9 cm/sn), solunumsal septal sıçrama ve hepatik ven ekspiratuvar geri akımı = CP (küratif cerrahi!).',
      tone: 'indigo',
    },
    {
      label: 'Perikardiyektomi Hazırlığı',
      value: '2 Kalın IV · TEE · KPB Yedek',
      detail: 'Ani masif kanama (RA/RV/koroner yırtık), manipülasyon VT/VF, frenik sinir ve dekortikasyon sonrası miyokard atrofisi (düşük debi!).',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    '“Dip-and-Plateau” (Karekök İşareti) & Sabit Atım Hacmi Mekaniği: Sert/kalsifik perikard erken diyastolik doluşa izin verir, ancak ventrikül hacmi perikard zırhının sınırına çarptığı anda doluş aniden durur ve diyastol sonuna kadar yüksek bir platoda kalır (RV/LV basınç trasesinde "karekök işareti"). Tüm dört kalp boşluğunun diyastolik basınçları eşitlenir (~15–22 mmHg). Ventrikül daha fazla genişleyemediğinden Frank-Starling rezervi yoktur — atım hacmi sabittir ve kardiyak debi doğrudan kalp hızına bağlıdır.',
    'İntratorasik Basınç İletisinin Kesilmesi & Ventriküler İnterdependens (CP’yi RCM’den Ayıran Temel Fizyoloji!): Normalde inspiryumda düşen intratorasik basınç hem pulmoner venlere hem kalp boşluklarına eşit yansır. Konstriktif perikarditte ise kalın zırh intratorasik basınç düşüşünün kalp boşluklarına ulaşmasını engeller! Sonuç: inspiryumda pulmoner ven basıncı düşerken LA basıncı yüksek kalır → mitral akım hızı > %25 azalır, aynı anda septum sola kayar (septal sıçrama / "septal bounce") ve sağ ventriküle daha çok kan dolar; ekspiryumda tam tersi olur (solunumsal diskordans — LV ve RV sistolik basınçları ters yönde oynar!).',
    'Kussmaul Bulgusu & Konjestif Hepatopati / Protein Kaybettiren Enteropati: İnspiryumda artan venöz dönüş sert sağ kalbe sığamadığından boyun ven basıncı düşmek yerine yükselir (Kussmaul bulgusu — tamponadda görülmez, CP’de tipiktir!). Kronik yüksek sağ atriyum basıncı (15–22 mmHg) kardiyak siroz (yüksek bilirubin/INR, hipoalbüminemi, koagülopati, ilaç klirensinde yavaşlama!) ve refrakter asit/plevral efüzyon oluşturur.',
    'Geçici (Transient) İnflamatuvar CP vs Kronik Kalsifik CP: Akut perikardit veya kalp cerrahisi sonrası ilk 3–6 ayda gelişen konstriksiyonun %10–20’si aktif inflamasyona bağlıdır (yüksek CRP + KMR’de yoğun perikardiyal LGE/ödem). Bu hastalar 2–3 ay NSAİİ + Kolşisin (± kortikosteroid) ile cerrahisiz tamamen düzelebildiğinden stabil vakalarda acele perikardiyektomi yapılmaz!',
    'Dekortikasyon Sonrası Geçici Düşük Kardiyak Debi Sendromu (Miyokard Atrofisi!): Yıllarca dıştan sıkışmış ve az çalışmış miyokartta disuse atrofisi ve radyoterapi/enfeksiyona bağlı subepikardiyal fibrozis gelişir. Perikardiyektomi ile zırh çıkarıldığında kalp aniden artan venöz dönüşle karşılaşır ve ilk 24–72 saatte geçici ama şiddetli biventriküler yetmezlik / düşük debi sendromu (hastane mortalitesinin en sık nedeni!) gelişebilir.',
  ],
  severityClassification: {
    title: 'Konstriktif Perikardit Klinik Fenotipleri ve Perioperatif Karar Matrisi',
    rows: [
      {
        stage: 'Geçici (Transient) İnflamatuvar Konstriktif Perikardit (< 3–6 Ay)',
        criteria:
          'Yakın dönem perikardit/kalp cerrahisi sonrası konstriksiyon bulguları + yüksek CRP + KMR’de belirgin perikardiyal ödem/LGE; kalsifikasyon yok.',
        anestheticImplication:
          'Acil cerrahi gerekmiyorsa elektif non-kardiyak cerrahi ve perikardiyektomi ertelenir → 2–3 ay antiinflamatuvar tedavi (NSAİİ + Kolşisin ± steroid). Kronik steroid kullananlarda perioperatif stres doz Hidrokortizon!',
      },
      {
        stage: 'Efüzif-Konstriktif Perikardit (ECP)',
        criteria:
          'Hem perikardiyal efüzyon (tamponad tablosu) hem sert visseral perikard birlikteliği; perikardiyosentez sonrası RA/CVP basıncı > %50 düşmez veya ≥ 10 mmHg kalır.',
        anestheticImplication:
          'Drenaj öncesi Kardiyak Tamponad protokolü ("Dolu-Hızlı-Sıkı", Ketamin, PEEP = 0); drenaj sonrası hemodinami tam düzelmezse Konstriktif Perikardit hedeflerine (KH 75–95/dk, dar yüksek preload) geçilir.',
      },
      {
        stage: 'Kronik Konstriktif Perikardit — Non-Kardiyak Cerrahi',
        criteria:
          'Kalsifik/kalın perikard, Kussmaul bulgusu, kronik JVD, asit/ödem, konjestif hepatopati (INR ↑, albümin ↓), sıklıkla kronik AF.',
        anestheticImplication:
          'NYHA III–IV ağır semptomatik hastada elektif non-kardiyak cerrahi mümkünse perikardiyektomi sonrasına ertelenir. Acil/orta cerrahide: arter hattı, Etomidat, KH 75–95/dk, düşük PEEP, yüksek spinal ✕, koagülasyon/hepatopati düzeltmesi!',
      },
      {
        stage: 'Kronik Konstriktif Perikardit — Cerrahi Perikardiyektomi (Küratif KVC)',
        criteria:
          'Medyan sternotomi (veya sol anterolateral torakotomi) ile frenikten freniğe radikal perikard dekortikasyonu (KPB hazır veya KPB altında).',
        anestheticImplication:
          'En yüksek kanama & aritmi riskli KVC ameliyatlarından biri: 2 geniş IV (14–16 G) + santral + arter + TEE + rapid infuser + çapraz kan ürünleri + KPB yedekliği + dekortikasyon sonrası Dobutamin/Milrinon/Epinefrin hazır!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Sabit Atım Hacmi Kuralı: Kalp Hızını 75–95/dk Bandında Koru — Bradikardi = Ani Şok!',
      content:
        'Sert perikard kesesi içinde ventrikül doluş hacmi sabittir; dolayısıyla kardiyak debi doğrudan kalp hızına (CO = sabit SV × KH) bağımlıdır. Beta-blokerler, Deksmedetomidin, yüksek doz Remifentanil/Fentanil veya yüksek spinal bloğun oluşturacağı bradikardi (< 60/dk) kardiyak debiyi anında çökertir! Sinüs ritmi korunmalı; kronik AF varsa ventrikül hızı 80–95/dk bandında dengelenmelidir.',
    },
    {
      number: 2,
      title: 'Dar Yüksek-Normal Preload Penceresi: Ne Agresif Diürez Ne Aşırı Sıvı Yükleme!',
      content:
        'Konstriktif perikarditteki yüksek CVP (12–18 mmHg) yalnızca volüm fazlalığı değil, sert keseyi doldurabilmek için gereken doluş basıncıdır. Pre-op agresif Furosemid, kanama veya Propofol/spinal venodilatasyonu preload’ı keserek derin hipotansiyon yapar; öte yandan aşırı sıvı yükleme de (ventrikül genişleyemediğinden!) hızla pulmoner ödeme ve hepatik konjesyona yol açar. TEE ve arter nabız basıncı rehberliğinde dar övolemik/yüksek-normal doluş korunur.',
    },
    {
      number: 3,
      title: 'Düşük İntratorasik Basınç: PEEP ≤ 5 cmH₂O, Düşük Pplato ve Yüksek Spinal Anestezi Yasağı',
      content:
        'Yüksek PEEP, yüksek tidal volüm ve yüksek laparoskopik karın içi basıncı sistemik venöz dönüşü azaltarak zaten sınırlı olan diyastolik doluşu daha da kısar. Mekanik ventilasyonda VT 6–7 mL/kg PBW, PEEP 0–5 cmH₂O, düşük plato basıncı uygulanır; tek-doz yüksek spinal anestezi (ani sempatoliz + bradikardi!) kesinlikle dışlanır.',
    },
    {
      number: 4,
      title: 'Konjestif Hepatopati & Koagülopatiyi Pre-Op Kontrol Et (Kardiyak Siroz + Radyoterapi Hasarı!)',
      content:
        'Uzun süreli yüksek sağ atriyum basıncı karaciğer sinüzoidlerini konjeste ederek koagülopati (yüksek INR), trombositopeni, hipoalbüminemi (proteinlere bağlı ilaçların serbest fraksiyonu ↑!) ve yavaş ilaç metabolizması yaratır. Radyoterapi kaynaklı CP’de ek olarak gizli koroner arter hastalığı, kapak kalsifikasyonu, pulmoner fibrozis ve zor hava yolu (boyun/mediasten radyasyonu!) mutlaka taranır.',
    },
    {
      number: 5,
      title: 'Perikardiyektomi 3’lü Tehlikesi: Ani Masif Kanama, Manipülasyon VT/VF & KPB Yedekliği',
      content:
        'Kalsifiye perikard sıklıkla miyokardın içine gömülmüştür ("waffle" prosedürü gerektirebilir). Soyma sırasında saniyeler içinde sağ atriyum, RV serbest duvarı, VCI veya epikardiyal koroner arter yırtılabilir! 2 kalın IV (14–16 G) + rapid infuser + cross-matched eritrosit/TDP/trombosit + cell saver + defibrilatör pedleri ve ameliyathanede hazır KPB (perfüzyonist) olmadan cerrahiye başlanmaz.',
    },
    {
      number: 6,
      title: 'Dekortikasyon Sonrası Geçici Düşük Debi & Akut Dilatasyona Hazır Ol (TEE + İnotrop!)',
      content:
        'Perikard çıkarıldıktan sonra kronik miyokard atrofisi nedeniyle kalp ani preload artışını kaldıramayıp akut biventriküler yetmezliğe ve düşük kardiyak debi sendromuna girebilir! TEE ile sol/sağ ventrikül doluşu ve yeni TY/MY yakından izlenir; aşırı sıvıdan kaçınılarak erken Dobutamin / Milrinon / Epinefrin + Noradrenalin (gerekirse geçici IABP/VA-ECMO) desteği sağlanır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı & Ritim',
      direction: 'up',
      target: '75–95/dk · Sinüs ritmi (AF varsa 80–95/dk; bradikardi < 65/dk KESİN ÖNLE!)',
      rationale: 'Sabit atım hacmi nedeniyle kardiyak debi kalp hızına bağımlıdır; bradikardi anında şok, > 120/dk kontrolsüz taşikardi ise diyastolik doluş süresini aşırı kısaltır.',
    },
    {
      parameter: 'Preload (CVP / Doluş)',
      direction: 'stable',
      target: 'Yüksek-normal dar pencere (bazal CVP ~12–16 mmHg korunur; dekortikasyon sonrası CVP belirgin düşer!)',
      rationale: 'Hipovolemi sert keseye doluşu keser; hipervolemi ise genişleyemeyen kalpte akciğer ödemi ve karaciğer konjesyonunu fırlatır.',
    },
    {
      parameter: 'Afterload (SVR / MAP)',
      direction: 'stable',
      target: 'MAP ≥ 65–75 mmHg (bazalin ± %15’i; Noradrenalin / Fenilefrin ile SVR koru)',
      rationale: 'Sistemik vazodilatasyon sabit SV’li hastada refleks atım hacmi artışıyla telafi edilemez — doğrudan koroner hipoperfüzyon yapar.',
    },
    {
      parameter: 'İntratorasik Basınç (Ventilasyon)',
      direction: 'down',
      target: 'PEEP ≤ 5 cmH₂O · VT 6–7 mL/kg PBW · Düşük Pplato',
      rationale: 'Yüksek PEEP ve plato basıncı venöz dönüşü engelleyip kardiyak debiyi düşürür.',
    },
    {
      parameter: 'Kontraktilite (Özellikle Dekortikasyon Sonrası)',
      direction: 'up',
      target: 'Miyokard depresanlarından kaçın; perikardiyektomi sonrası Dobutamin / Milrinon / Epinefrin hazır',
      rationale: 'Kronik bası ve radyoterapi kaynaklı miyokard atrofisi/fibrozisi dekortikasyon sonrası akut düşük debi yapabilir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Beta-Blokerler, Verapamil, Diltiazem, Deksmedetomidin ve Yüksek Doz Opioid Bolusları',
        detail: 'Sabit atım hacimli kalpte bradikardi (< 60–65/dk) oluşturarak kardiyak debiyi anında çökertir.',
        alternative: 'Bradikardide Atropin / Glikopirolat / Epinefrin veya geçici pacing; AF hız kontrolünde gerekirse çok dikkatli düşük doz Digoksin (hedef 80–95/dk)',
      },
      {
        agent: 'Tek-Doz Yüksek Spinal Anestezi ve Yüksek Doz Bolus Propofol',
        detail: 'Ani venodilatasyon + sempatoliz + refleks bradikardi preload ve SVR’yi aynı anda yok ederek derin şok/arrest yaratır.',
        alternative: 'Etomidat (0,2–0,3 mg/kg) + düşük doz Fentanil/Midazolam; non-kardiyak cerrahide periferik sinir bloğu',
      },
      {
        agent: 'Agresif Pre-Op Diürez (Yüksek Doz Furosemid) ve Vazodilatörler (Nitrogliserin, Nitroprussid)',
        detail: 'Yüksek CVP mekanik doluş gereksinimidir; aşırı diürez veya venodilatasyon kalbi kurutup ağır prerenal böbrek yetmezliği ve indüksiyon kollapsı yapar.',
        alternative: 'Yalnızca belirgin semptomatik asit/ödemde yavaş, kontrollü pre-op diürez (elektrolit ve kreatinin takibiyle)',
      },
      {
        agent: 'Yüksek PEEP (> 5–8 cmH₂O) ve Yüksek Basınçlı Laparoskopi',
        detail: 'İntratorasik/intraabdominal basınç artışı sistemik venöz dönüşü keser.',
        alternative: 'PEEP 0–5 cmH₂O, düşük plato basıncı; mümkünse açık cerrahi veya düşük basınçlı (< 10 mmHg) pnömoperitonyum',
      },
    ],
    caution: [
      {
        agent: 'Volatil Anestezikler (Sevofluran / İzofluran — Yüksek MAK)',
        detail: 'Doz bağımlı miyokard depresyonu ve vazodilatasyon yapar; özellikle miyokard atrofisi olan CP’de hipotansiyon derinleşir.',
        alternative: 'Düşük MAK (0,5–0,8 MAK) dengeli anestezi + opioid + düşük doz Noradrenalin desteği',
      },
      {
        agent: 'Hepatik Klirensli İlaçlar & Yüksek Proteine Bağlanan Ajanlar (Konjestif Hepatopati / Kardiyak Sirozda)',
        detail: 'Kronik yüksek CVP nedeniyle karaciğer disfonksiyonu ve hipoalbüminemi (serbest ilaç fraksiyonu ↑) gelişir; Midazolam, Lidokain, Rokuronyum ve opioidlerin etkisi uzayabilir.',
        alternative: 'Dozları azalt, kısa etkili/organ bağımsız ajanlar (Remifentanil, Sisatrakuryum) veya Sugammadeks + TOF kullan',
      },
      {
        agent: 'Yüksek Doz Kalsiyum / Agresif Sıvı Bolusları (Dekortikasyon Sonrası)',
        detail: 'Perikard çıkarılıp zırh kalktığında aşırı sıvı yüklenmesi atrofik sağ ve sol ventrikülü aniden dilate edip akut kalp yetmezliği ve ağır TY yapabilir.',
        alternative: 'Dekortikasyon sonrası TEE kılavuzluğunda kısıtlı sıvı + erken inotropik destek (Dobutamin/Milrinon/Epinefrin)',
      },
    ],
    preferred: [
      {
        agent: 'Etomidat (0,2–0,3 mg/kg) + Titre Fentanil / Düşük Doz Midazolam',
        detail: 'Kalp hızını, SVR’yi ve miyokard kontraktilitesini koruyarak Konstriktif Perikarditte en stabil genel anestezi indüksiyonunu sağlar.',
      },
      {
        agent: 'Noradrenalin (SVR Koruması) & Dobutamin / Milrinon / Epinefrin (Dekortikasyon Sonrası Düşük Debi)',
        detail: 'İndüksiyon ve idamede Noradrenalin MAP’ı korur; perikardiyektomi sonrası geçici miyokard disfonksiyonunda inotroplar kardiyak debiyi destekler.',
      },
      {
        agent: 'Periferik Sinir Blokları (Uygun Non-Kardiyak Cerrahide)',
        detail: 'Pozitif basınçlı ventilasyon ve sempatoliz olmadan en yüksek hemodinamik stabiliteyi sağlar (koagülopati/INR kontrolüyle).',
      },
      {
        agent: 'Antifibrinolitikler (Traneksamik Asit — Perikardiyektomide)',
        detail: 'Geniş epikardiyal soyma yüzeyi ve kardiyak siroz koagülopatisinde perioperatif masif kanamayı ve kan ürünü ihtiyacını azaltır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Kolşisin ve Kortikosteroidler (Geçici / İnflamatuvar CP Tedavisinde)',
        action: 'stress_dose',
        actionLabel: 'KOLŞİSİN DEVAM · STEROİDDE STRES DOZ HİDROKORTİZON',
        timing: 'Kolşisin ameliyat sabahı devam; kronik Prednizon kullanan hastaya indüksiyonda IV Hidrokortizon 50–100 mg',
        rationale: 'İnflamasyonun alevlenmesini ve HPA aks baskılanmasına bağlı adrenal krizi önler.',
      },
      {
        drugClass: 'Kronik Loop Diüretikler (Furosemid / Torasemid)',
        action: 'individualize',
        actionLabel: 'AMELİYAT SABAHI DİKKATLİ / GENELLİKLE TUT',
        timing: 'Belirgin pulmoner konjesyon yoksa ameliyat sabahı dozu genellikle tutulur (hipovolemi ve K⁺/Mg²⁺ düşüşünden kaçın!)',
        rationale: 'Pre-op hipovolemi indüksiyonda sabit SV’li kalpte ani hipotansiyon yaratır.',
      },
      {
        drugClass: 'Antikoagülanlar (Eşlik Eden Kronik AF İçin Warfarin / DOAK)',
        action: 'hold',
        actionLabel: 'PERİKARDİYEKTOMİ / MAJÖR CERRAHİDE KES & KÖPRÜLE',
        timing: 'Kılavuz sürelerine göre kes (Warfarin INR < 1,5; DOAK 48–72 sa) — yüksek tromboemboli riskinde DMAH/UFH köprülemesi',
        rationale: 'Perikardiyektomi en yüksek kanama riskli cerrahilerdendir; ayrıca kardiyak siroz nedeniyle bazal INR zaten yüksek olabilir!',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Geçici (Transient) İnflamatuvar Konstriktif Perikardit (Yüksek CRP + KMR’de Perikardiyal LGE/Ödem)',
      decision: 'defer',
      decisionLabel: 'ERTELE — 2–3 Ay Antiinflamatuvar Tedavi (NSAİİ + Kolşisin ± Steroid)',
      detail: 'İnflamatuvar faz cerrahisiz gerileyebilir; bu dönemde acil olmayan perikardiyektomi veya elektif non-kardiyak cerrahi ertelenir.',
    },
    {
      condition: 'Ağır Semptomatik Kronik Konstriktif Perikardit (NYHA III–IV, Refrakter Asit, Kardiyak Siroz) — Elektif Non-Kardiyak Cerrahi',
      decision: 'defer',
      decisionLabel: 'ERTELE — Önce Küratif Perikardiyektomi Değerlendirmesi',
      detail: 'Ağır semptomatik kronik CP’de perioperatif mortalite çok yüksektir; mümkünse önce perikardiyektomi yapılarak hemodinami düzeltilir.',
    },
    {
      condition: 'Cerrahi Perikardiyektomi veya Kompanse Hafif-Orta CP’de Gerekli Non-Kardiyak Cerrahi',
      decision: 'proceed',
      decisionLabel: 'DEVAM — KH 75–95/dk, Dar Preload, Arter Hattı & TEE/Kan Hazırlığıyla',
      detail: 'Perikardiyektomide 2 kalın IV + rapid infuser + KPB yedekliği + TEE; non-kardiyak cerrahide Etomidat, düşük PEEP ve YBÜ planıyla ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Etiyolojiyi netleştir: geçirilmiş kalp cerrahisi (yapışıklık & sternum altı yapılar!), göğüs radyoterapisi (gizli KAH, kapak kalsifikasyonu, pulmoner fibrozis, zor hava yolu ve yüksek perikardiyektomi mortalitesi!), tüberküloz veya idiyopatik perikardit.',
        'Kussmaul bulgusu (inspiryumda yükselen JVD), perikardiyal "knock" (erken diyastolik keskin ek ses), hepatomegali, refrakter asit, kaşeksi/protein kaybettiren enteropati, plevral efüzyon ve pretibial ödem değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Kapsamlı TTE (Mayo Kriterleri): Septal sıçrama (septal bounce), "Annulus Reversus" (medial e’ ≥ 8–9 cm/sn ve medial e’ > lateral e’!), hepatik ven ekspiratuvar diyastolik geri akım oranı ≥ 0,79, mitral/triküspit solunumsal akım değişkenliği (> %25–40) ve VCI pletorası — Restriktif Kardiyomiyopati (RCM) dışlaması!',
        'Toraks BT / Kardiyak MR: Perikard kalınlığı (> 4 mm — ancak vakaların %18’inde normal kalınlıkta da CP olabilir!), perikardiyal kalsifikasyon haritası (koronerlere/miyokarda penetrasyon!) ve KMR’de LGE (geçici inflamatuvar CP ayrımı!).',
        '12-Derivasyon EKG (düşük QRS voltajı, yaygın T düzleşmesi/negatifliği, %25–30 kronik AF) + Koroner Anjiyografi (özellikle radyoterapi veya > 40–50 yaş perikardiyektomi öncesi!).',
        'Laboratuvar: Karaciğer fonksiyon testleri + bilirubin + albümin + INR/aPTT + trombosit (konjestif hepatopati / kardiyak siroz!), kreatinin/elektrolitler (diüretik hipokalemi/hiponatremi!), BNP (CP’de RCM’ye göre tipik olarak görece DÜŞÜK veya hafif yüksektir — önemli ayırt edici ipucu!) ve çapraz kan ürünleri.',
      ],
      optimizationAndConsults: [
        'Semptomatik asit/plevral efüzyonu olan hastada solunum mekaniğini rahatlatmak için kontrollü pre-op parasentez/torasentez (hipovolemi yapmadan!) ve nazik diürezle K⁺/Mg²⁺ optimizasyonu.',
        'Kardiyak siroz koagülopatisi (yüksek INR) varsa K vitamini / kan ürünü planı; perikardiyektomide KVC + perfüzyonist ekibiyle KPB hazır/kanülasyon stratejisi (femoral erişim gerekebilir!) önceden kararlaştırılır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Non-Kardiyak Cerrahi: Uygunsa periferik sinir bloğu (koagülopati/INR kontrolüyle!); GA gerekiyorsa Etomidat + titre opioid + düşük MAK Sevofluran, KH 75–95/dk, düşük PEEP, yüksek spinal KESİNLİKLE ✕.',
        'Perikardiyektomi (KVC): Dengeli kardiyak genel anestezi (Etomidat + Fentanil/Sufentanil + Rokuronyum + düşük MAK Sevofluran), medyan sternotomi (veya sol anterolateral torakotomi — tek akciğer ventilasyonu gerekirse çift lümenli tüp!), KPB ameliyathanede kurulu/hazır.',
      ],
      monitoringAndAccess: [
        'İndüksiyon Öncesi İnvaziv Arter Hattı (ZORUNLU) + Santral Venöz Kateter (CVP takibi — perikardiyektomi öncesi 15–20 mmHg olan CVP’nin dekortikasyon tamamlandığında belirgin düşmesi cerrahi başarının anlık göstergesidir!).',
        'Perikardiyektomide: 2 adet 14–16 G periferik IV kateter + büyük çaplı santral introducer (8,5–9 Fr) + rapid infuser + cell saver + yapışık defibrilatör pedleri + İntraoperatif TEE (cerrahi boyunca zorunlu — doluş düzelmesi, yeni TY/MY, ventrikül dilatasyonu ve gizli rüptür takibi!).',
      ],
      airwayManagement: [
        'Radyoterapi öykülü hastalarda boyun/mediasten fibrozisi nedeniyle zor hava yolu (video laringoskop / fiberoptik) hazırlığı yapılır; entübasyon sırasında derin bradikardi veya şiddetli hipertansif yanıt önlenir.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon: Etomidat (0,2–0,3 mg/kg) + titre Fentanil (2–3 mcg/kg) + Rokuronyum (bradikardi yapmayan nöromusküler bloker!). Bradikardi gelişirse derhal Atropin/Glikopirolat veya düşük doz Epinefrin/İzoproterenol.',
        'Perikardiyektomi Manipülasyon Fazı: Kalp yüzeyindeki kalsifik plaklar soyulurken sık PVC, nonsustained/sustained VT ve geçici mekanik hipotansiyon gelişir → cerrahla saniyelik iletişim ("elini çek!"), IV Lidokain/Magnezyum/Amiodaron ve defibrilatör hazır! Önce SOL ventrikül serbestleştirilmeden sağ ventrikül serbestleştirilirse ani akciğer ödemi gelişebilir (cerrahi sıralama: önce LV/aort tarafı, sonra RV!).',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: PEEP ≤ 5 cmH₂O, VT 6–7 mL/kg PBW, normokapni ve normoksi (yüksek PVR eklenirse sağ kalp daha da zorlanır).',
        'Sıvı & Kan Yönetimi: Perikardiyektomi sırasında ani masif kanama için rapid infuser + cross-matched eritrosit/TDP/trombosit/Traneksamik asit hazır; ancak dekortikasyon tamamlandıktan sonra aşırı sıvı vermekten kaçın (atrofik miyokartta akut dilatasyon ve akciğer ödemi!).',
      ],
      emergenceAndExtubation: [
        'Perikardiyektomi hastaları entübe olarak KVC YBÜ’ye devredilir (düşük debi sendromu, kanama ve frenik sinir disfonksiyonu takibi!). Kompanse CP’de minör-orta non-kardiyak cerrahi sonrası stabil hasta ameliyathanede ekstübe edilip HDU/YBÜ’de izlenir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Perikardiyektomi sonrası KVC YBÜ’de 48–72 saat yakın hemodinamik izlem: en sık mortalite nedeni olan geçici düşük kardiyak debi sendromu (miyokard atrofisi!), cerrahi kanama/re-tamponad, akut böbrek hasarı, yeni AF ve frenik sinir hasarına bağlı diyafram paralizisi (weaning güçlüğü!) taranır.',
        'Non-kardiyak cerrahi sonrası orta-majör vakalarda 24–48 saat YBÜ/HDU izlemi (sıvı dengesi, KH 75–95/dk, hepatik/renal fonksiyon).',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (Parasetamol + dikkatli titre opioid + uygun vakada PECS/parasternal/fasyal blok); kardiyak siroz/koagülopati ve böbrek konjesyonu nedeniyle NSAİİ’lerden ve yüksek INR’de nöroaksiyel bloktan kaçınılır.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Perikardiyektomi sonrası ilk haftalarda/aylarda sağ kalp doluşunun ve miyokard fonksiyonunun tam toparlanması zaman alabilir; geçici inotrop desteğinden sonra kademeli diüretik ve ritim kontrolü Kardiyoloji/KVC ile yönetilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'cp-vs-rcm-differentiation',
      title: 'Ameliyathanede & Pre-Op Altın Tablo: Konstriktif Perikardit (CP) vs Restriktif Kardiyomiyopati (RCM)',
      badge: 'Mayo Kriterleri',
      tone: 'indigo',
      items: [
        'Doku Doppler (Medial e’ & Annulus Reversus): CP’de medial e’ korunmuş/yüksektir (≥ 8–9 cm/sn) ve medial e’ > lateral e’ ("Annulus Reversus" — lateral duvar sert perikarda yapışıktır!) · RCM’de her iki e’ de çok düşüktür (< 6–7 cm/sn, intrinsik miyokard hastalığı!).',
        'Septal Hareket & Solunumsal Değişkenlik: CP’de belirgin "septal bounce" (sıçrama) ve mitral/triküspit akımda > %25–40 solunumsal değişkenlik + hepatik vende ekspiratuvar diyastolik geri akım · RCM’de solunumsal değişkenlik minimal/yoktur!',
        'Kateterizasyonda LV–RV Sistolik Basınç İlişkisi: CP’de solunumsal DİSKORDANS (inspiryumda RV zirve basıncı artarken LV düşer — en spesifik kateter bulgusu!) · RCM’de solunumsal KONKORDANS (ikisi aynı yönde hareket eder).',
        'BNP / NT-proBNP Düzeyi & Tedavi: CP’de sert perikard duvar gerilimini sınırladığından BNP tipik olarak görece DÜŞÜK (< 100–200 pg/mL) kalır ve cerrahi perikardiyektomi KÜRATİFTİR · RCM’de BNP çok yüksektir (> 600–1000 pg/mL) ve cerrahi faydasızdır!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Perikardiyektomide Ani Masif Kanama / Manipülasyon VT-VF veya Dekortikasyon Sonrası Akut Düşük Debi',
    subtitle: 'İlk 60 Saniyede Kanama, Malign Aritmi ve Atrofik Miyokart Yetmezliği Kurtarma Protokolü',
    triggers: [
      'Kalsifik perikard soyulurken sağ atriyum, RV serbest duvarı, VCI veya koroner arter laserasyonu',
      'Epikardiyal mekanik manipülasyonla tetiklenen refrakter VT/VF',
      'Dekortikasyon sonrası ani preload artışına dayanamayan atrofik miyokartta akut biventriküler yetmezlik / pulmoner ödem',
    ],
    recognition: [
      'Cerrahi sahada ani masif kanama + hızla düşen MAP ve CVP + boşalan kalp (TEE’de "kissing ventricles")',
      'Monitörde ani nabızsız VT/VF veya perikard çıkarıldıktan sonra yükselen PAWP/CVP + TEE’de global hipokinezi + şok',
    ],
    immediateSteps: [
      '1. ANİ MASİF KANAMA (ATRİYUM / RV / KORONER YIRTIK): Cerrah dijital bası uygularken rapid infuser ile 1:1:1 eritrosit + TDP + trombosit ver, cell saver’ı çalıştır, IV Traneksamik asit/Kalsiyum uygula ve kontrol edilemiyorsa DERHAL ACİL KPB’YE (heparinizasyon + santral/femoral kanülasyon!) GEÇ!',
      '2. MANİPÜLASYON VT / VF: Cerraha "KALBİ BIRAK!" çağrısı yap (sıklıkla manipülasyon durunca sinüse döner!); sebat ederse derhal internal/eksternal defibrilasyon + IV Lidokain (1–1,5 mg/kg) / Amiodaron (150–300 mg) + IV Magnezyum 2 g ve K⁺ > 4,0 mEq/L sağla!',
      '3. DEKORTİKASYON SONRASI AKUT DÜŞÜK DEBİ / PULMONER ÖDEM: Fazla sıvıyı KES, acil TEE ile yeni ağır TY/MY veya miyokard hipokinezisini gör, Dobutamin (2–10 mcg/kg/dk) veya Milrinon (0,25–0,5 mcg/kg/dk) + Noradrenalin / Epinefrin başlat; refrakter vakada erken IABP veya VA-ECMO aktive et!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=mtp',
    portalEmergencyLabel: 'Masif Transfüzyon & Hemorajik Şok Acil Protokolünü Aç',
  },
  quickChecklist: [
    'Geçici inflamatuvar CP (CRP/KMR LGE → 2–3 ay medikal tedavi) vs kronik kalsifik CP ve Restriktif Kardiyomiyopati (Annulus Reversus, BNP) ayrımı yapıldı',
    'Konjestif hepatopati/kardiyak siroz (INR, bilirubin, albümin, trombosit) ve radyoterapi öyküsü (gizli KAH, zor hava yolu!) değerlendirildi',
    'Beta-bloker, yüksek spinal, agresif pre-op diürez, bolus Propofol ve yüksek PEEP (> 5 cmH₂O) kesinlikle dışlandı',
    'Hemodinamik hedefler: KH 75–95/dk (bradikardi ✕!), dar yüksek-normal preload, MAP ≥ 65–75 mmHg, Etomidat indüksiyonu',
    'Perikardiyektomide 2 kalın IV (14–16 G) + santral + arter hattı + rapid infuser + çapraz kan ürünleri + TEE + KPB yedekliği hazırlandı',
    'Dekortikasyon sonrası geçici düşük kardiyak debi (miyokard atrofisi!) için Dobutamin/Milrinon/Epinefrin ve KVC YBÜ yatağı planlandı',
  ],
  contextualLinks: [
    {
      label: 'Kardiyak Tamponad (Akut, Subakut, Düşük Basınçlı & Efüzif-Konstriktif)',
      href: '#arac=comorbidities&sub=cardiac-tamponade',
      badge: 'Perikard',
    },
    {
      label: 'Restriktif Kardiyomiyopati & Amiloidoz (CP vs RCM Ayırıcı Tanı)',
      href: '#arac=comorbidities&sub=restrictive-cardiomyopathy',
      badge: 'Öksüz · KMP',
    },
    {
      label: 'Akut Perikardit (Geçici İnflamatuvar CP Kaynağı & Kolşisin)',
      href: '#arac=comorbidities&sub=acute-pericarditis',
      badge: 'Perikard',
    },
    {
      label: 'Dressler Sendromu & PCIS (%2–5 Geç Konstriksiyon Riski)',
      href: '#arac=comorbidities&sub=dressler-syndrome',
      badge: 'Perikard',
    },
    {
      label: 'Sağ Kalp Yetmezliği — RHF (Konjestif Hepatopati & RV Desteği)',
      href: '#arac=comorbidities&sub=right-heart-failure',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Norepinefrin Protokolü (SVR & MAP Koruması)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Dobutamin Protokolü (Dekortikasyon Sonrası Düşük Debi)',
      href: '#tedavi=dobutamine',
      badge: 'İlaç',
    },
    {
      label: 'Milrinon Protokolü (Perikardiyektomi Sonrası Biventriküler Destek)',
      href: '#tedavi=milrinone',
      badge: 'İlaç',
    },
    {
      label: 'Traneksamik Asit Protokolü (Perikardiyektomi Kanama Koruması)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Adler Y, Charron P, Imazio M, et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases. Eur Heart J. 2015;36(42):2921-2964 & 2025 ESC Guidelines for the management of myocarditis and pericarditis.',
      type: 'guideline',
      note: 'Kronik, geçici inflamatuvar ve efüzif-konstriktif perikardit tanımı, antiinflamatuvar tedavi penceresi ve perikardiyektomi endikasyonları.',
    },
    {
      citation:
        'Welch TD, Ling LH, Espinosa RE, et al. Echocardiographic diagnosis of constrictive pericarditis: Mayo Clinic criteria. Circ Cardiovasc Imaging. 2014;7(3):526-534.',
      type: 'trial',
      note: 'Konstriktif perikarditi Restriktif Kardiyomiyopatiden ayıran 3 ana EKO kriteri: septal sıçrama, medial e’ ≥ 9 cm/sn (annulus reversus) ve hepatik ven ekspiratuvar geri akım oranı ≥ 0,79.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Kaplan JA. Kaplan’s Cardiac Anesthesia (8th Ed.) — Constrictive Pericarditis & Pericardiectomy.',
      type: 'textbook',
      note: 'Sabit atım hacmi yönetimi (KH 75–95/dk), dar yüksek-normal preload, perikardiyektomide masif kanama / LV-öncelikli dekortikasyon sırası ve post-operatif düşük debi sendromu.',
    },
  ],
};
