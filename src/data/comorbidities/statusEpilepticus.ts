import { ComorbidityDefinition } from '../../types/comorbidities';

export const statusEpilepticus: ComorbidityDefinition = {
  id: 'status-epilepticus',
  name: 'Status Epileptikus — CSE / NCSE / RSE / SRSE (ILAE t₁–t₂, AES/ESETT, Anestezik Koma, PRIS, Ketamin/NMDA, cEEG & NORSE)',
  englishName:
    'Status Epilepticus (Convulsive, Nonconvulsive, Refractory & Super-Refractory SE) — ILAE t₁/t₂, GABA-A Internalization & NMDA Up-Regulation, AES/ESETT Tiered Pharmacology, Anesthetic Coma (Midazolam, Propofol/PRIS, Ketamine, Thiopental, Isoflurane), cEEG Burst-Suppression, Biphasic Systemic Failure & Specific Antidotes',
  shortCode: 'Status Epileptikus (SE)',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['ozel_populasyon'],
  isOrphan: false,
  aliases: [
    'Status Epileptikus',
    'Status Epilepticus',
    'SE',
    'CSE',
    'NCSE',
    'Non-Konvülzif Status',
    'Refrakter Status Epileptikus',
    'RSE',
    'Süper-Refrakter Status',
    'SRSE',
    'NORSE',
    'FIRES',
    'Burst Supresyon',
    'cEEG',
    'PRIS',
    'ESETT',
  ],
  tags: [
    { label: 'ILAE t₁ = 5 dk (Acil Tedavi) · t₂ = 30 dk (Nöronal Hasar) → İlk 5 dk Tam Doz BZD (Yetersiz Doz = #1 Hata!)', tone: 'rose' },
    { label: 'RSE / SRSE Anestezik Koma: Midazolam · Propofol (PRIS!) · Ketamin (NMDA ↑ — Hemodinami Dostu!) · Tiyopental · İzofluran', tone: 'indigo' },
    { label: 'NMB Sadece Motor Kasılmayı Maskeler (Beyin Nöbeti Sürer!) → Süksinilkolin ✕ (Rabdomiyoliz/K⁺!) & Zorunlu cEEG!', tone: 'amber' },
    { label: 'Bifazik Kriz (Sempatik Fırtına → Şok/NPÖ/Rabdomiyoliz) · Eklampsi (MgSO₄) · INH (B6) · %3 HTS · AES / NCS / ESETT', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ILAE 2015 · AES 2016 · ESETT Trial (NEJM) · Neurocritical Care Society (NCS) · Stoelting’s 8e',
  summary:
    'Status Epileptikus (SE), epileptik aktiviteyi sonlandıran mekanizmaların çökmesi veya nöbeti sürdüren mekanizmaların devreye girmesiyle ortaya çıkan yüksek mortaliteli (%15–40) bir nöro-yoğun bakım ve anestezi acilidir (ILAE tonik-klonik operasyonel eşikleri: t₁ = 5 dk tedavi başlama, t₂ = 30 dk kalıcı nöronal hasar!). Uzayan nöbette sinaptik GABA-A reseptörleri internalize olurken eksitatör NMDA reseptörleri yüzeye taşınır (reseptör trafiği!) — bu nedenle dakika kaybı benzodiazepin direncini hızla büyütür. Anestezi ve yoğun bakım yönetiminde altı hayati ilke mortaliteyi ve kalıcı beyin hasarını belirler: (1) Zaman-kritik basamaklı farmakoloji (AES/ESETT): 0–5 dk tam doz BZD (IV Midazolam/Lorazepam/Diazepam veya damar yolu yoksa IM Midazolam 10 mg — yetersiz dozaj bir numaralı başarısızlık nedenidir!) → 5–20 dk IV Levetirasetam (60 mg/kg), Valproat (40 mg/kg) veya Fosfenitoin/Fenitoin (20 mg/kg) → 20–40+ dk Refrakter SE’de (RSE) entübasyon ve sürekli IV anestezik koma (Midazolam, Propofol, Ketamin, Tiyopental/Pentobarbital) ve SRSE’de (≥ 24 saat) İzofluran/Desfluran + ketojenik diyet + NORSE immünoterapisi; (2) Anestezik koma seçimi: Propofol > 4–5 mg/kg/saat veya > 48 saatte ölümcül PRIS (laktik asidoz, rabdomiyoliz, Brugada-benzeri EKG, kardiyak arrest!) yapar; Ketamin up-regüle NMDA reseptörlerini bloke ederek hemodinamiyi korur; Tiyopental derin burst-supresyon sağlar ancak ağır vazopleji/ileus/immünsüpresyon yapar; (3) NMB & NCSE tuzağı: Uzun süren tonik-klonik kasılmada rabdomiyoliz/hiperkalemi nedeniyle Süksinilkolin ✕ (Rokuronyum kullan!), ve entübasyon sonrası uzun NMB infüzyonu kesinlikle sürdürülmez — çünkü NMB yalnızca motor kasılmayı gizler, beyindeki elektrografik nöbeti durdurmaz → sürekli EEG (cEEG) zorunludur!; (4) Bifazik sistemik çöküş: İlk 30 dk’daki sempatik fırtına (HT, taşikardi, hiperglisemi) > 30–60 dk sonra hipotansiyon, serebral otoregülasyon kaybı, nörojenik pulmoner ödem, rabdomiyoliz (CK ↑↑↑ / ABH), hipoglisemi, hipertermi ve Takotsubo kardiyomiyopatisine döner; (5) Özgül geri döndürülebilir nedenler: Eklampsi (IV MgSO₄!), İzoniazid (IV Piridoksin/B6!), alkol/Wernicke (IV Tiamin!), ağır hiponatremi (%3 HTS!), LAST (%20 İntralipid!) ve HSV ensefaliti (ampirik IV Asiklovir!) ilk dakikalarda tedavi edilir; (6) Acil dışı her türlü elektif cerrahi kesinlikle ertelenir; hayati acil cerrahi gerekiyorsa TIVA/İzofluran + cEEG + vazopressör + yüksek doz idame ASM altında yönetilir.',
  redFlagBanner: {
    title: 'STATUS EPİLEPTİKUS 5 MUTLAK ANESTEZİ & YOĞUN BAKIM TUZAĞI — BZD YETERSİZ DOZAJI, NMB İLE NÖBETİN MASKELENMESİ (NCSE!), SÜKSİNİLKOLİN HİPERKALEMİSİ, PROPOFOL PRIS VE ÖZGÜL ANTİDOT GECİKMESİ',
    message:
      '1) DAKİKA KAYBI = GABA-A İNTERNALİZASYONU & BZD DİRENCİ! 0–5 DK’DA TAM DOZ BZD (IV MİDAZOLAM / LORAZEPAM veya IV YOL YOKSA IM 10 MG MİDAZOLAM!) + 5–20 DK’DA TAM DOZ IV ASM (LEV 60 MG/KG · VPA 40 MG/KG · FOSFENİTOİN 20 MG PE/KG)! 2) NMB BEYİN NÖBETİNİ DURDURMAZ — YALNIZCA KASILMAYI GİZLER (NCSE!): UZAMIŞ KASILMADA RABDOMİYOLİZ/K⁺ RİSKİYLE SÜKSİNİLKOLİN ✕ (ROKURONYUM KULLAN!) VE ENTÜBASYON SONRASI SÜREKLİ NMB İNFÜZYONU ✕ → DERHAL SÜREKLİ EEG (cEEG)! 3) PROPOFOL > 4–5 MG/KG/SAAT VEYA > 48 SAAT = ÖLÜMCÜL PRIS (LAKTİK ASİDOZ, CK ↑↑↑, BRUGADA EKG, ARREST!) → GÜNLÜK LAKTAT / CK / TRİGLİSERİD / EKG & HEMODİNAMİK DİRENÇTE KETAMİN (NMDA!) EKLE! 4) HİPERTERMİ (> 38–40 °C), HİPOGLİSEMİ, HİPOTANSİYON VE RABDOMİYOLİZ İKİNCİL BEYİN HASARINI KATLAR → AKTİF SOĞUTMA, MAP/CPP KORUMASI VE AGRESİF SIVI! 5) EKLAMPSİDE IV MgSO₄ · İZONİAZİDDE IV B6 (5 G) · HİPONATREMİDE %3 HTS · LAST’TA %20 İNTRALİPİD · ALKOLDE TİAMİN!',
  },
  cockpitHighlights: [
    {
      label: 'ILAE Zaman Eşikleri',
      value: 't₁ = 5 dk · t₂ = 30 dk',
      detail: 'Uzayan nöbette GABA-A internalize olur, NMDA yüzeye çıkar! 0–5 dk tam doz BZD → 5–20 dk ESETT IV ASM!',
      tone: 'rose',
    },
    {
      label: 'RSE / SRSE Koma Seçimi',
      value: 'MDZ · Propofol · Ketamin!',
      detail: 'Propofol > 4–5 mg/kg/sa = PRIS! Ketamin (NMDA!) vazopressör ihtiyacını azaltır! SRSE: Tiyopental / İzofluran!',
      tone: 'indigo',
    },
    {
      label: 'Hava Yolu, NMB & cEEG',
      value: 'Sch ✕ · NMB İnfüzyonu ✕!',
      detail: 'Rabdomiyolizde Süksinilkolin ✕ (Rokuronyum!). NMB sadece kasılmayı gizler (NCSE!) → cEEG ile 24–48 sa supresyon!',
      tone: 'amber',
    },
    {
      label: 'Sistemik Kriz & Antidotlar',
      value: 'Şok · NPÖ · CK · MgSO₄/B6',
      detail: '> 30 dk: hipotansiyon, NPÖ, rabdomiyoliz, ateş! Eklampsi (MgSO₄), INH (B6), Na⁺ < 120 (%3 HTS), LAST (İntralipid)!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Sinaptik Reseptör Trafiği (GABA-A Kaybı & NMDA Artışı): İlk 15–30 dakika içinde sürekli nöronal deşarj, inhibitör GABA-A reseptörlerinin sinaptik membrandan hücre içine çekilmesine (internalizasyon → Benzodiazepin direnci!) ve eksitatör NMDA/AMPA glutamat reseptörlerinin yüzeye göç etmesine yol açar. Bu eksitotoksik kaskad hücre içi Ca²⁺ yüklenmesiyle apoptoz ve kalıcı hipokampal/kortikal hasar oluşturur — aynı zamanda refrakter fazda NMDA antagonisti Ketamin’in neden mekanizmatik olarak bu kadar etkili olduğunu açıklar.',
    'Bifazik Sistemik Fizyoloji — Faz 1 (Kompanse · 0–30 dk) vs Faz 2 (Dekompanse · > 30–60 dk): İlk 30 dakikada masif katekolamin boşalmasıyla hipertansiyon, taşikardi, artmış kardiyak debi, serebral hiperperfüzyon, hiperglisemi ve derin laktik asidoz görülür. 30–60 dakikadan sonra kompansasyon çöker: serebral otoregülasyon kaybolur, sistemik hipotansiyon serebral iskemi yaratır, katekolamin toksisitesi nörojenik pulmoner ödem (NPÖ) ve Takotsubo kardiyomiyopatisine yol açar, glikojen depoları tükenince hipoglisemi gelişir ve şiddetli kas yıkımı rabdomiyoliz (CK ↑↑↑, miyoglobinürik ABH, hiperkalemi!) ile hipertermiyi (> 40 °C) tetikler.',
    'Non-Konvülzif Status Epileptikus (NCSE) & Elektromekanik Ayrışma: Konvülzif SE tedavi edildikten sonra hastaların %15–48’inde motor kasılma durmasına karşın beyinde elektrografik nöbet (NCSE) sürmeye devam eder! Ameliyathanede genel anestezi/NMB altında veya PACU/YBÜ’de açıklanamayan uyanma gecikmesinde cEEG bağlanmazsa NCSE tamamen gözden kaçar.',
    'NORSE & FIRES (Yeni Başlangıçlı Refrakter Status Epileptikus): Önceden epilepsisi olmayan sağlıklı bireyde akut yapısal/toksik/metabolik neden saptanmadan gelişen refrakter SE (NORSE; öncesinde ateşli enfeksiyon varsa FIRES) çoğunlukla otoimmün/paraneoplastik ensefalit veya kriptojenik nöroinflamasyona bağlıdır ve klasik ASM’lere dirençlidir — erken yüksek doz steroid, IVIG/plazmaferez ve ketojenik diyet gerektirir.',
  ],
  severityClassification: {
    title: 'Status Epileptikus Evreleri (ILAE / NCS / AES) ve Yoğun Bakım / Anestezi Stratejisi',
    rows: [
      {
        stage: 'Evre 1 — Erken / Yerleşik Konvülzif SE (CSE · 5–20 dk)',
        criteria:
          '≥ 5 dk süren jeneralize tonik-klonik nöbet veya arada bilinci açılmadan tekrarlayan nöbetler (t₁ = 5 dk).',
        anestheticImplication:
          '0–5 dk tam doz 1. basamak BZD (IV Midazolam/Lorazepam veya IM Midazolam 10 mg) + anında KŞ/O₂/antidot; 5–20 dk ESETT 2. basamak IV ASM (LEV 60 mg/kg, VPA 40 mg/kg veya Fosfenitoin 20 mg PE/kg)!',
      },
      {
        stage: 'Evre 2 — Refrakter Status Epileptikus (RSE · 20–40+ dk)',
        criteria:
          'Yeterli dozda 1. basamak BZD ve 2. basamak IV ASM’ye rağmen klinik veya elektrografik olarak süren SE (hastaların ~%20–40’ı).',
        anestheticImplication:
          'Acil entübasyon (Rokuronyum — Süksinilkolin ✕!), sürekli IV anestezik koma (Midazolam, Propofol [PRIS takibi!] veya Ketamin [NMDA!]), invaziv arter + Noradrenalin ve ZORUNLU sürekli EEG (cEEG)!',
      },
      {
        stage: 'Evre 3 — Süper-Refrakter SE (SRSE · ≥ 24 Saat) & NORSE / FIRES',
        criteria:
          'Anestezik infüzyona başlanmasından ≥ 24 saat sonra hâlâ süren veya anestezik azaltılırken nükseden SE.',
        anestheticImplication:
          'Çift mekanizmalı anestezik kombinasyon (Midazolam/Propofol + Ketamin!), Tiyopental/Pentobarbital veya İzofluran/Desfluran (AnaConDa), enteral ketojenik diyet, IV Piridoksin/MgSO₄ ve NORSE’de erken immünoterapi (IV Metilprednizolon + IVIG/plazmaferez)!',
      },
      {
        stage: 'Evre 4 — Non-Konvülzif Status Epileptikus (NCSE · Ameliyathane / YBÜ Sessiz Form)',
        criteria:
          'Belirgin tonik-klonik kasılma olmaksızın süren koma, post-op uyanma gecikmesi, açıklanamayan deliryum, fokal seğirme veya NMB altında gizli nöbet.',
        anestheticImplication:
          'Yalnızca cEEG (Salzburg kriterleri) ile tanı konur! Nöronal hasarı önlemek için BZD + IV ASM yüklemesi (yaşlı/kırılgan fokal NCSE’de aşırı agresif entübasyon/komadan önce IV ASM optimizasyonu tartılır!).',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: '1 Numaralı Kural — ILAE t₁ = 5 dk & Tam Doz BZD + ESETT 2. Basamak (Yetersiz Dozaj = #1 Başarısızlık Nedeni!)',
      content:
        'BZD’leri korkarak düşük doz (örn. 1–2 mg Midazolam) vermek yalnızca zaman kaybettirir ve GABA-A internalizasyonuna bağlı direnç doğurur! 0–5 dk’da TAM DOZ BZD (IV Midazolam 0,1–0,2 mg/kg [maks 10 mg] veya damar yolu yoksa IM Midazolam 10 mg [> 40 kg] / 5 mg [13–40 kg]; alternatif IV Lorazepam 0,1 mg/kg [maks 4 mg]), 5–20 dk’da ise ESETT kanıtlı 2. basamak TAM DOZ IV ASM (Levetirasetam 60 mg/kg [maks 4500 mg], Valproat 40 mg/kg [maks 3000 mg] veya Fosfenitoin 20 mg PE/kg / Fenitoin 20 mg/kg) gecikmeden yüklenir!',
    },
    {
      number: 2,
      title: 'RSE’de Anestezik Koma Farmakolojisi — Midazolam vs Propofol (PRIS!) vs Ketamin (NMDA!) vs Tiyopental',
      content:
        '1. Midazolam (0,2 mg/kg bolüs → 0,05–2 mg/kg/saat): En stabil hemodinami; ancak 24–48 saatte taşifilaksi ve renal/obez hastada birikim yapar. 2. Propofol (1–2 mg/kg bolüs → 2–5 mg/kg/saat): Hızlı titrasyon ve berrak uyanma; ancak > 4–5 mg/kg/saat veya > 48 saatte ölümcül PRIS (laktik asidoz, rabdomiyoliz, Brugada EKG, kardiyak arrest → günlük CK, laktat, trigliserid, EKG!) riski nedeniyle çocuklarda uzun infüzyon ✕! 3. Ketamin (1–2 mg/kg bolüs → 1–5 mg/kg/saat): Up-regüle NMDA reseptörlerini bloke ederek BZD/Propofol direncini kırar ve vazopressör ihtiyacını azaltır! 4. Tiyopental (2–5 mg/kg bolüs → 1–5 mg/kg/saat): En derin burst-supresyon; ancak ağır hipotansiyon/vazopleji, ileus, immünsüpresyon ve günlerce süren eliminasyon!',
    },
    {
      number: 3,
      title: 'Hava Yolu, Süksinilkolin Yasağı & NMB Körlüğü (Sürekli EEG — cEEG Zorunluluğu!)',
      content:
        'Uzamış tonik-klonik kasılma ağır rabdomiyoliz ve potasyum salınımı yaptığından RSI’da SÜKSİNİLKOLİN ✕ — ROKURONYUM (1,2 mg/kg) kullanılır! Daha da kritiği: entübasyon sonrası sürekli kas gevşetici infüzyonu kesinlikle sürdürülmez — çünkü NMB yalnızca iskelet kası kasılmasını gizler, kortikal elektrografik nöbeti ve nöronal ölümü DURDURMAZ! Motor kasılma durduktan sonra 10–20 dk içinde uyanmayan her hastaya NCSE dışlamak için cEEG bağlanır!',
    },
    {
      number: 4,
      title: 'Bifazik Sistemik Komplikasyonların Agresif Yönetimi — Şok, NPÖ, Rabdomiyoliz, Hipoglisemi & Hipertermi',
      content:
        'İlk 30 dk’daki hipertansiyonu agresif düşürme (anestezik başladığında hızla hipotansiyona döner!); > 30–60 dk fazında ise invaziv arter hattı ve Noradrenalin ile MAP ≥ 70–80 mmHg (CPP ≥ 60–70 mmHg!) korunur. Ateş (> 37,5–38 °C) serebral metabolizmayı ve nöronal ölümü katlar → aktif soğutma (hedef 36,0–37,0 °C; rutin terapötik hipotermi HYBERNATUS çalışmasında fayda göstermediğinden normotermi hedeflenir!). Seri KŞ, CK/miyoglobin (rabdomiyoliz → agresif izotonik sıvı + idrar çıkışı ≥ 1–2 mL/kg/saat!), troponin/EKO (Takotsubo!) ve akciğer grafisi (NPÖ/aspirasyon!) izlenir.',
    },
    {
      number: 5,
      title: 'cEEG Hedefleri, SRSE Kurtarma (İzofluran / Ketojenik / NORSE) & Güvenli Anestezik Azaltma (Weaning)',
      content:
        'cEEG altında 24–48 saat boyunca elektrografik nöbet supresyonu veya burst-supresyon (genellikle 10 sn’de 1–2 burst veya %50–80 supresyon oranı) sürdürülür. Anestezik azaltmaya başlamadan önce EN AZ 2–3 yüksek doz oral/NG/IV idame ASM’nin terapötik düzeyde olması şarttır; anestezik 24 saatte kademeli azaltılırken cEEG açık tutulur! SRSE’de (≥ 24 saat veya azaltmada nüks) İzofluran/Desfluran (AnaConDa; Enfluran ve yüksek Sevofluran ✕!), ketojenik diyet (sıfır dekstroz!) ve NORSE şüphesinde ilk 72 saatte immünoterapi (IV Metilprednizolon 1 g/gün × 3–5 gün + IVIG/plazmaferez) devreye alınır.',
    },
    {
      number: 6,
      title: 'Özgül Geri Döndürülebilir Nedenlerde Antidot Önceliği (İlk Dakikalarda ASM’den Daha Hayati!)',
      content:
        'Altta yatan neden düzeltilmeden verilen ASM’ler etkisiz kalır: (1) Gebelik > 20 hf / postpartum EKLAMPSİ → ilk ilaç IV Magnezyum Sülfat (4–6 g yükleme + 1–2 g/saat); (2) İzoniazid (INH) zehirlenmesi → BZD dirençli nöbet, IV Piridoksin (B6 — gram-for-gram veya 5 g IV!); (3) Ağır hiponatremi (Na⁺ < 120 mEq/L) → %3 Hipertonik Salin (100–150 mL IV, 10 dk’da); (4) Alkol yoksunluğu/malnütrisyon → IV Tiamin (100–500 mg) + BZD/Fenobarbital; (5) Lokal anestezik sonrası (LAST) → %20 İntralipid; (6) Ateş + fokal/temporal nöbet → ampirik IV Asiklovir (HSV ensefaliti!) ve menenjit antibiyotiği!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kan Basıncı & Serebral Perfüzyon (Dekompanse Faz & Anestezik Koma!)',
      direction: 'stable',
      target: 'MAP ≥ 70–80 mmHg · CPP ≥ 60–70 mmHg (Noradrenalin İnfüzyonu Hazır!)',
      rationale: 'Uzayan SE’de serebral otoregülasyon bozulur; Propofol/Midazolam/Tiyopental vazoplejisi ikincil iskemik beyin hasarı yaratır.',
    },
    {
      parameter: 'Oksijenasyon & Ventilasyon (NPÖ / Aspirasyon / KİB Koruması)',
      direction: 'stable',
      target: 'SpO₂ ≥ %95 · PaCO₂ 35–40 mmHg (Hiperventilasyon & Ağır Hiperkapni ✕!)',
      rationale: 'Hipoksi ve aşırı hipokapni nöronal hasarı ve nöbet eksitabilitesini ağırlaştırır; hiperkapni KİB’yi yükseltir.',
    },
    {
      parameter: 'Çekirdek Sıcaklık (Hipertermi = Nöronal Ölüm Hızlandırıcı!)',
      direction: 'stable',
      target: '36,0–37,0 °C (Aktif Normotermi — > 37,5 °C Ateş Agresif Soğutulur!)',
      rationale: 'Her 1 °C ateş CMRO₂’yi %6–7 artırır; HYBERNATUS çalışması rutin hipotermi yerine sıkı normotermiyi destekler.',
    },
    {
      parameter: 'Metabolik, Renal & PRIS Monitörizasyonu',
      direction: 'stable',
      target: 'Glukoz 110–180 mg/dL · Na⁺ 135–145 mEq/L · Günlük CK, Laktat, Trigliserid, EKG (PRIS!)',
      rationale: 'Hipoglisemi, hiponatremi, rabdomiyoliz (ABH/hiperkalemi) ve Propofol PRIS erken yakalanmazsa fataldir.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Süksinilkolin (Uzamış Konvülzif SE & Rabdomiyolizde RSI İçin!)',
        detail: 'Şiddetli kas yıkımı (rabdomiyoliz) ve denervasyon/asidoz zemini ani masif hiperkalemik kardiyak arrest riski taşır!',
        alternative: 'Rokuronyum (1,2 mg/kg RSI — ardından uzun NMB infüzyonu KESİNLİKLE SÜRDÜRÜLMEZ!)',
      },
      {
        agent: 'Uzun Süreli Nöromusküler Bloker (NMB) İnfüzyonu (Entübasyon Sonrası)',
        detail: 'Yalnızca periferik motor kasılmayı maskeler, kortikal nöbet aktivitesini durdurmaz ve ölümcül NCSE’yi görünmez kılar!',
        alternative: 'NMB’siz derin anestezik koma (Midazolam/Propofol/Ketamin) + sürekli EEG (cEEG)!',
      },
      {
        agent: 'Yüksek Doz / Uzamış Propofol İnfüzyonu (> 4–5 mg/kg/saat veya > 48 Saat · Çocuklarda Uzun İnfüzyon MUTLAK ✕!)',
        detail: 'Ölümcül Propofol İnfüzyon Sendromu (PRIS: refrakter laktik asidoz, rabdomiyoliz, Brugada-benzeri ST elevasyonu, lipemi, kardiyak arrest!) yapar!',
        alternative: 'Propofol dozunu ≤ 4 mg/kg/saat ile sınırla, günlük CK/laktat/trigliserid/EKG izle; dirençte Midazolam veya Ketamin’e geç/ekle!',
      },
      {
        agent: 'Flumazenil, Enfluran, Yüksek Konsantrasyonlu Sevofluran, Meperidin, Tramadol & Valproatla Karbapenemler',
        detail: 'Flumazenil ağır status epileptikusu yeniden alevlendirir; karbapenemler Valproat düzeyini çökertir; Enfluran/yüksek Sevofluran epileptojendir!',
        alternative: 'İnhalasyon kurtarmasında yalnızca İzofluran veya Desfluran; analjezide Fentanil/Remifentanil',
      },
    ],
    caution: [
      {
        agent: 'IV Fenitoin / Fosfenitoin Hızlı İnfüzyonu (Özellikle Yaşlı & Kardiyak Hastada!)',
        detail: 'Fenitoin propilen glikol taşıyıcısıyla ağır hipotansiyon, bradikardi, AV blok, VF ve ekstravazasyonda “mor eldiven sendromu” (doku nekrozu!) yapar!',
        alternative: 'Fenitoin hızı ≤ 50 mg/dk (yaşlıda ≤ 25 mg/dk), yalnızca geniş ven/santral hat, %0,9 NaCl ile (dekstrozda çöker!) ve sürekli EKG/TA; mümkünse Levetirasetam veya Fosfenitoin (≤ 150 mg PE/dk)!',
      },
      {
        agent: 'IV Valproat Yüklemesi (Doğurganlık Çağındaki Gebe, Ağır Karaciğer Hastalığı, Mitokondriyal/POLG Bozukluğu)',
        detail: 'Teratojenite, fulminan hepatotoksisite (özellikle POLG mutasyonlu çocuklarda!), trombositopeni ve hiperamonyemik ensefalopati riski taşır!',
        alternative: 'Bu gruplarda 2. basamakta ilk tercih IV Levetirasetam (60 mg/kg) veya Lakozamid',
      },
      {
        agent: 'Tiyopental / Pentobarbital İnfüzyonu (SRSE Burst-Supresyon)',
        detail: 'Ağır miyokardiyal depresyon, yüksek doz Noradrenalin gerektiren vazopleji, paralitik ileus, immünsüpresyon/VAP ve günlerce süren uyanma gecikmesi yapar!',
        alternative: 'Yalnızca Midazolam/Propofol/Ketamin yetersizliğinde, santral hat + vazopressör + enfeksiyon/ileus protokolüyle kullan',
      },
    ],
    preferred: [
      {
        agent: '1. Basamak: IV Midazolam / Lorazepam / Diazepam veya Damar Yolu Yoksa IM Midazolam (10 mg — RAMPART Çalışması!)',
        detail: 'RAMPART çalışması damar yolu olmayan hastada IM Midazolam’ın IV Lorazepam’a en az eşdeğer ve daha hızlı nöbet sonlandırdığını kanıtlamıştır.',
      },
      {
        agent: '2. Basamak (ESETT): IV Levetirasetam (60 mg/kg, maks 4500 mg) · IV Valproat (40 mg/kg) · IV Fosfenitoin (20 mg PE/kg)',
        detail: 'ESETT çalışmasında üç ajan eşdeğer etkinlik göstermiştir; Levetirasetam en az hemodinamik ve ilaç etkileşimi profiline sahiptir.',
      },
      {
        agent: 'RSE / SRSE Anestezik Koma: IV Midazolam + IV Ketamin (NMDA!) · Sınırlı Süreli Propofol · İzofluran (SRSE)',
        detail: 'GABAerjik (Midazolam/Propofol) + NMDA antagonisti (Ketamin) kombinasyonu reseptör trafiğini hedefleyerek hemodinamik yükü azaltır.',
      },
      {
        agent: 'Özgül Antidotlar: IV MgSO₄ (Eklampsi) · IV Piridoksin 5 g (INH) · %3 HTS (Hiponatremi) · IV Tiamin (Alkol) · %20 İntralipid (LAST)',
        detail: 'Altta yatan geri döndürülebilir nedeni doğrudan düzelterek refrakterleşmeyi önler.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Hastanın Mevcut Oral/IV İdame ASM Rejimi',
        action: 'continue',
        actionLabel: 'TAM DOZ & TERAPÖTİK DÜZEYDE HEMEN YENİDEN BAŞLA / YÜKSELT!',
        timing: 'RSE’de anestezik komaya başlanır başlanmaz en az 2–3 yüksek doz IV/NG idame ASM (LEV, VPA, LCM, Fenobarbital, Perampanel vb.) yüklenir',
        rationale: 'Güçlü idame ASM zemini olmadan anestezik koma azaltıldığında nöbet neredeyse kesinlikle nükseder (SRSE!).',
      },
      {
        drugClass: 'Ampirik Enfeksiyon / NORSE İmmünoterapi Rejimi (Klinik Şüphede)',
        action: 'individualize',
        actionLabel: 'ATEŞ / ENSEFALİT ŞÜPHESİNDE İLK SAATTE IV ASİKLOVİR + MENENJİT ANTİBİYOTİĞİ; NORSE’DE 72 SAATTE İMMÜNOTERAPİ',
        timing: 'LP/MRG sonucu beklenmeden ampirik HSV/bakteriyel kapsama; enfeksiyon dışlanırsa yüksek doz IV Metilprednizolon + IVIG/plazmaferez',
        rationale: 'HSV ensefaliti ve otoimmün ensefalit gecikildiğinde yüksek mortaliteli SRSE’ye ilerler.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Aktif Konvülzif, Non-Konvülzif, Refrakter veya Süper-Refrakter Status Epileptikus',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF CERRAHİLER MUTLAK ERTELENİR — Önce Tam Nöbet Kontrolü & Nöro-YBÜ Stabilizasyonu',
      detail: 'Aktif SE yüksek mortaliteli sistemik ve serebral krizdir; elektif hiçbir girişim yapılmaz.',
    },
    {
      condition: 'SE Sırasında Hayati Acil Cerrahi Gereksinimi (örn. İntrakraniyal Hematom/Apse Tahliyesi, Sezaryen [Eklampsi], Acil Laparotomi)',
      decision: 'individualize',
      decisionLabel: 'ACİLDE DEVAM — Propofol/Midazolam/Ketamin veya İzofluran + cEEG/BIS + İnvaziv Arter + Tam Doz IV ASM!',
      detail: 'Cerrahi altta yatan nedeni (hematom, tümör, eklampsi) çözüyorsa derin antikonvülzan anestezi, Noradrenalin ve NMB’siz/minimum NMB ile ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Nöbetin başlama saati (t₁/t₂!), verilen tüm BZD ve ASM dozları (yetersiz doz var mı?), enfeksiyon/ateş, travma, antikoagülan, gebelik, alkol/ilaç toksisitesi (INH, trisiklik, kokain, lokal anestezik!) ve bilinen epilepsi/VNS/ketojenik diyet öyküsü hızla taranır.',
      ],
      diagnosticsAndLabs: [
        '0. dakika parmak ucu KŞ; acil AKG/laktat, Na⁺, K⁺, iCa²⁺, Mg²⁺, BUN/Kreatinin, KCFT, tam kan/koagülasyon, plazma CK (rabdomiyoliz!), troponin, gebelik testi (β-hCG!), ASM kan düzeyleri, Valproatta amonyak, toksikoloji ve stabilizasyon sonrası acil Kontrastsız Beyin BT (+ gerekirse MRG ve LP — KİB dışlandıktan sonra!).',
      ],
      optimizationAndConsults: [
        'Eşzamanlı Nöroloji + Yoğun Bakım aktivasyonu ve mümkün olan en erken dakikada sürekli EEG (cEEG) kurulumu; KİB bulgusu/tümör/kanama varsa acil Nöroşirürji.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Hayati acil cerrahi gerektiren aktif SE hastasında Propofol TIVA + Midazolam/Ketamin (veya SRSE’de İzofluran) ile derin antikonvülzan anestezi sağlanır; Enfluran, yüksek Sevofluran, Meperidin, Tramadol ve Flumazenil kesinlikle kullanılmaz!',
      ],
      monitoringAndAccess: [
        'İnvaziv arter hattı (anestezik koma vazoplejisi & seri AKG/KŞ/Na⁺/laktat!), santral venöz hat (Noradrenalin, Fenitoin, %3 HTS, Tiyopental!), sürekli çekirdek ısı probu (36,0–37,0 °C!), idrar sondası (rabdomiyoliz/miyoglobinüri!) ve sürekli EEG / işlenmiş EEG (cEEG/BIS)!',
      ],
      airwayManagement: [
        'Aspirasyon riski yüksek olduğundan Rokuronyum (1,2 mg/kg) ile RSI (uzamış kasılmada rabdomiyoliz/hiperkalemi nedeniyle Süksinilkolin ✕!); entübasyon sonrası sürekli NMB infüzyonundan kaçınılır!',
      ],
      inductionAndMaintenance: [
        'Anestezik koma infüzyonu cerrahi boyunca kesilmez; zamanı gelen tüm IV idame ASM’ler (Levetirasetam, Valproat, Lakozamid, Fenitoin) eksiksiz uygulanır; MAP ≥ 70–80 mmHg için Noradrenalin titre edilir.',
      ],
      ventilationFluidPosition: [
        'Normokapni (PaCO₂ 35–40 mmHg), SpO₂ ≥ %95, akciğer koruyucu ventilasyon (NPÖ/aspirasyon riski!), izotonik dekstrozsuz sıvılar (%0,9 NaCl/Plasmalyte — hiponatremiden kaçın!; rabdomiyolizde yüksek idrar çıkışı!) ve aktif normotermi sağlanır.',
      ],
      emergenceAndExtubation: [
        'Aktif RSE/SRSE hastası ameliyathanede EKSTÜBE EDİLMEZ — derin anestezik koma infüzyonu ve taşınabilir monitörizasyonla doğrudan Nöro-YBÜ’ye entübe devredilerek 24–48 saat cEEG altında yönetilir!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Nöro-YBÜ’de sürekli cEEG, günlük PRIS paneli (Propofol alıyorsa CK, laktat, trigliserid, 12-derivasyon EKG!), elektrolit/böbrek/KCFT, DVT profilaksisi, stres ülser profilaksisi ve VAP/ileus (özellikle Tiyopentalde!) takibi yapılır.',
      ],
      analgesiaStrategy: [
        'Fentanil / Remifentanil + Parasetamol (hem analjezi hem ateş kontrolü!); Meperidin ve Tramadol kesinlikle yasaktır.',
      ],
      delayedComplicationsAndResumeMeds: [
        '24–48 saatlik nöbet/burst supresyonu ve en az 2–3 terapötik idame ASM sağlandıktan sonra anestezik infüzyon cEEG eşliğinde 24 saatte kademeli azaltılır; azaltma sırasında elektrografik nüks olursa ek idame ASM (örn. Lakozamid, Perampanel, Fenobarbital, Topiramat) eklenir ve SRSE protokolüne geçilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'se-anesthetic-infusion-comparison-table',
      title: 'RSE / SRSE Anestezik Koma İnfüzyonları & Özgül Antidotlar — Hızlı Yoğun Bakım Başucu Rehberi',
      badge: 'RSE / SRSE Farmakoloji',
      tone: 'indigo',
      items: [
        'Midazolam (GABA-A · 1. Tercihlerden): Yükleme 0,2 mg/kg IV (2 mg/dk’da, gerekirse 5 dk’da bir 0,2 mg/kg tekrar; maks 2 mg/kg) → İnfüzyon 0,05–2 mg/kg/saat. Avantaj: En stabil hemodinami. Tuzak: 24–48 saatte taşifilaksi ve böbrek yetmezliğinde/obezitede aktif metabolit birikimiyle uzamış uyanma.',
        'Propofol (GABA-A · 1. Tercihlerden — PRIS Sınırı!): Yükleme 1–2 mg/kg IV → İnfüzyon 2–5 mg/kg/saat (4 mg/kg/saat ve 48 saat üstüne çıkmamaya çalış!). Avantaj: Çok hızlı titrasyon ve derlenme. Tuzak: PRIS (laktik asidoz, CK ↑↑↑, hiperkalemi, Brugada-benzeri EKG, lipemi, kardiyak arrest!) → çocuklarda uzun infüzyon ✕; erişkinde günlük CK, laktat, trigliserid, EKG şart!',
        'Ketamin (NMDA Antagonisti — Hemodinami Dostu Kurtarma!): Yükleme 1–2 mg/kg IV (maks 4,5 mg/kg) → İnfüzyon 1–5 mg/kg/saat (bazı SRSE serilerinde 7–10 mg/kg/saate dek). Avantaj: GABA-A internalizasyonu sonrası up-regüle NMDA reseptörlerini hedefler ve vazopressör ihtiyacını azaltır! Dikkat: Sekresyon artışı, taşikardi ve yüksek KİB/kontrolsüz HT’de izlem.',
        'Tiyopental / Pentobarbital & İnhalasyon (İzofluran / Desfluran — SRSE!): Tiyopental 2–5 mg/kg yükleme → 1–5 mg/kg/saat (ağır vazopleji/Noradrenalin, ileus, VAP, günlerce uyanma gecikmesi!). İzofluran (%0,8–2,0 end-tidal, AnaConDa/ventilatör): Derin burst-supresyon sağlar ancak hipotansiyon ve kesilince yüksek nüks riski taşır (Enfluran ve yüksek Sevofluran ✕!).',
        '6 Hayati Özgül Antidot (İlk Dakikalarda!): Eklampsi → IV MgSO₄ (4–6 g + 1–2 g/saat) · İzoniazid (INH) → IV Piridoksin (B6, 5 g) · Hiponatremi (Na⁺ < 120) → %3 HTS (100–150 mL IV) · Alkol/Wernicke → IV Tiamin (100–500 mg) · LAST → %20 İntralipid (1,5 mL/kg + 0,25 mL/kg/dk) · HSV Ensefaliti → IV Asiklovir (10 mg/kg q8h)!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Akut Konvülzif & Refrakter Status Epileptikus (0 → 40+ Dakika) Basamaklı Kurtarma Algoritması',
    subtitle: 'AES 2016 + ESETT + NCS Zaman-Kritik Acil Akışı (Her Dakika Gecikme BZD Direncini Artırır!)',
    triggers: [
      '≥ 5 dakika süren jeneralize tonik-klonik nöbet veya bilinci açılmadan tekrarlayan nöbetler',
      '1. basamak BZD ve 2. basamak IV ASM’ye yanıtsız refrakter nöbet (RSE)',
      'Anestezik infüzyon altında veya azaltımında nükseden elektrografik nöbet (SRSE / NCSE)',
    ],
    recognition: [
      'Klinik: > 5 dk tonik-klonik kasılma, göz deviasyonu, siyanoz/desatürasyon, taşikardi/HT veya post-iktal 15–20 dk’da uyanmama (NCSE şüphesi!).',
      'Laboratuvar/Monitör: Ani laktik asidoz, ateş yükselmesi, CK artışı, hipoglisemi/hiponatremi veya cEEG’de sürekli/periyodik epileptiform deşarjlar!',
    ],
    immediateSteps: [
      '1. 0–5. DAKİKA (ABC + ANTİDOT TARAMASI + TAM DOZ 1. BASAMAK BZD): %100 O₂, hava yolu/aspirasyon koruması, monitör + IV yol ve DERHAL parmak ucu KŞ (hipoglisemide IV dekstroz + alkol şüphesinde IV Tiamin 100–500 mg!). Eklampsi varsa IV MgSO₄, LAST varsa %20 İntralipid, INH varsa IV B6 (5 g), Na⁺ < 120 ise %3 HTS! İlk basamak TAM DOZ BZD: IV MİDAZOLAM 0,1–0,2 mg/kg (maks 10 mg; damar yolu yoksa IM 10 mg!) VEYA IV LORAZEPAM 0,1 mg/kg (maks 4 mg) VEYA IV DİAZEPAM 0,15–0,2 mg/kg (maks 10 mg) — sürerse 5 dk sonra 1 kez tekrarla!',
      '2. 5–20. DAKİKA (2. BASAMAK — ESETT KANITLI TAM DOZ IV ASM YÜKLEMESİ): Birini hemen yükle: IV LEVETİRASETAM 60 mg/kg (maks 4500 mg, 10–15 dk’da) VEYA IV VALPROAT 40 mg/kg (maks 3000 mg, 10 dk’da — gebelik/KC/POLG’de kaçın!) VEYA IV FOSFENİTOİN 20 mg PE/kg (maks 1500 mg PE, ≤ 150 mg PE/dk) / FENİTOİN 20 mg/kg (≤ 50 mg/dk, %0,9 NaCl ile, EKG/TA takibi!). Bu ajanlar yoksa IV Fenobarbital 15–20 mg/kg (≤ 50–75 mg/dk).',
      '3. 20–40+ DAKİKA (3. BASAMAK — RSE ENTÜBASYON + ANESTEZİK KOMA + cEEG): Rokuronyum (1,2 mg/kg — Süksinilkolin ✕!) ile entübe et (uzun NMB infüzyonu ✕!), invaziv arter + Noradrenalin kur ve sürekli IV anestezik koma başlat: IV MİDAZOLAM (0,2 mg/kg → 0,05–2 mg/kg/saat) VEYA IV PROPOFOL (1–2 mg/kg → 2–5 mg/kg/saat, PRIS takibi!) — direnç veya vazopressör yükü artarsa IV KETAMİN (1–2 mg/kg → 1–5 mg/kg/saat) ekle! Derhal cEEG bağla, en az 2–3 yüksek doz idame ASM yükle, aktif normotermi (36,0–37,0 °C) ve CK/laktat takibi uygula!',
      '4. ≥ 24 SAAT (SRSE KURTARMA): Tiyopental/Pentobarbital veya İzofluran/Desfluran, enteral ketojenik diyet (dekstroz ✕!), enfeksiyon dışlandıysa NORSE için yüksek doz IV Metilprednizolon (1 g/gün) + IVIG/plazmaferez ve cEEG altında 24–48 saat supresyon sonrası kademeli azaltma!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=airway-crisis',
    portalEmergencyLabel: 'Hava Yolu Kriz & Acil Entübasyon Protokolünü Aç',
  },
  quickChecklist: [
    'ILAE t₁ = 5 dk eşiğinde tam doz BZD (IV Midazolam/Lorazepam veya IM Midazolam 10 mg) ve 5–20 dk’da ESETT tam doz IV ASM (LEV 60 / VPA 40 / Fosfenitoin 20 mg/kg) gecikmeden uygulandı',
    'Geri döndürülebilir özgül nedenler tarandı ve tedavi edildi (KŞ/Tiamin, Eklampsi/MgSO₄, INH/Piridoksin, Na⁺ < 120/%3 HTS, LAST/%20 İntralipid, HSV/Asiklovir)',
    'RSI’da rabdomiyoliz/hiperkalemi nedeniyle Süksinilkolin dışlandı (Rokuronyum kullanıldı), uzun NMB infüzyonundan kaçınıldı ve NCSE için sürekli EEG (cEEG) kuruldu',
    'RSE anestezik koması (Midazolam, Propofol [≤ 4 mg/kg/saat + günlük CK/laktat/trigliserid/EKG = PRIS!], Ketamin [NMDA!]) + Noradrenalin (MAP ≥ 70–80) + aktif normotermi (36,0–37,0 °C) başlatıldı',
    'Anestezik azaltmaya geçmeden önce en az 2–3 yüksek doz idame ASM’nin terapötik düzeyde olduğu ve cEEG’nin 24–48 saat nöbet/burst supresyonunda kaldığı doğrulandı',
  ],
  contextualLinks: [
    {
      label: 'Epilepsi ve Nöbet Bozuklukları (Elektif Cerrahi ASM Köprüleme, CYP450, Ketojenik & VNS)',
      href: '#arac=comorbidities&sub=epilepsy',
      badge: 'Nöroloji',
    },
    {
      label: 'KİBAS / Akut İKB Krizi Acil Protokolü (Yapısal Lezyon / Herniasyon & Tiyopental)',
      href: '#arac=emergencies&sub=icp-crisis',
      badge: 'Acil Kriz',
    },
    {
      label: 'Lokal Anestezik Sistemik Toksisitesi — LAST (Rejyonal Sonrası Dirençli Nöbet & %20 İntralipid)',
      href: '#arac=emergencies&sub=last',
      badge: 'Acil Kriz',
    },
    {
      label: 'İntraoperatif Hipoglisemi Acil Protokolü (Geri Döndürülebilir Nöbet Nedeni)',
      href: '#arac=emergencies&sub=intraop-hypoglycemia',
      badge: 'Acil Kriz',
    },
    {
      label: 'Midazolam Protokolü (1. Basamak IM/IV & RSE Sürekli Koma İnfüzyonu)',
      href: '#tedavi=midazolam',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (RSE Anestezik Koma & PRIS Güvenlik Sınırları)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Ketamin Protokolü (RSE / SRSE’de NMDA Antagonizması & Hemodinami Koruması)',
      href: '#tedavi=ketamine',
      badge: 'İlaç',
    },
    {
      label: 'Tiyopental Protokolü (SRSE Burst-Supresyon Koması & Vazopleji Yönetimi)',
      href: '#tedavi=thiopental',
      badge: 'İlaç',
    },
    {
      label: 'Magnezyum Protokolü (Eklampsi İlk Basamak & SRSE Adjuvanı)',
      href: '#tedavi=magnesium',
      badge: 'İlaç',
    },
    {
      label: 'Sodyum & %3 Hipertonik Salin Protokolü (Ağır Hiponatremik Status Kurtarma)',
      href: '#tedavi=sodium',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (Dekompanse SE & Anestezik Koma Vazoplejisi)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Trinka E, Cock H, Hesdorffer D, et al. A Definition and Classification of Status Epilepticus — Report of the ILAE Task Force on Classification of Status Epilepticus. Epilepsia. 2015;56(10):1515–1523.',
      type: 'guideline',
      note: 'Operasyonel zaman eşikleri (t₁ = 5 dk tedavi, t₂ = 30 dk kalıcı nöronal hasar) ve CSE/NCSE sınıflandırması.',
    },
    {
      citation:
        'Glauser T, Shinnar S, Gloss D, et al. American Epilepsy Society (AES) Evidence-Based Guideline: Treatment of Convulsive Status Epilepticus in Children and Adults. Epilepsy Curr. 2016;16(1):48–61 & Silbergleit R, et al. (RAMPART Trial). N Engl J Med. 2012;366:591–600.',
      type: 'guideline',
      note: '0–5 dk tam doz BZD (IM Midazolam 10 mg RAMPART kanıtı) ve zaman-kritik basamaklı algoritma.',
    },
    {
      citation:
        'Kapur J, Elm J, Chamberlain JM, et al. (ESETT Trial Investigators). Randomized Trial of Three Anticonvulsant Medications for Status Epilepticus. N Engl J Med. 2019;381(22):2103–2113 & Legriel S, et al. (HYBERNATUS Trial). N Engl J Med. 2016;375:2457–2467.',
      type: 'trial',
      note: '2. basamakta IV Levetirasetam/Valproat/Fosfenitoin eşdeğerliği (ESETT) ve terapötik hipotermi yerine sıkı normotermi (HYBERNATUS).',
    },
    {
      citation:
        'Brophy GM, Bell R, Claassen J, et al. Neurocritical Care Society (NCS) Guidelines for the Evaluation and Management of Status Epilepticus. Neurocrit Care. 2012;17:3–23 & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: 'RSE/SRSE anestezik koma infüzyonları (Midazolam, Propofol/PRIS, Ketamin/NMDA, Tiyopental, İzofluran), cEEG hedefleri, bifazik sistemik çöküş ve NORSE immünoterapisi.',
    },
  ],
};
