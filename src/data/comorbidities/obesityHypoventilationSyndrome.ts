import { ComorbidityDefinition } from '../../types/comorbidities';

export const obesityHypoventilationSyndrome: ComorbidityDefinition = {
  id: 'obesity-hypoventilation-syndrome',
  name: 'Obezite Hipoventilasyon Sendromu (OHS / Pickwick Sendromu)',
  englishName:
    'Obesity Hypoventilation Syndrome (OHS · Pickwickian Syndrome) — Chronic Hypercapnia, Hyperoxia Trap, Prophylactic NIV & RV Protection',
  shortCode: 'OHS / Pickwick',
  category: 'solunum',
  categoryName: 'Solunum Sistemi',
  secondaryCategories: ['endokrin_metabolik', 'kardiyovaskuler'],
  aliases: [
    'Obezite Hipoventilasyon Sendromu',
    'Obesity Hypoventilation Syndrome',
    'OHS',
    'Pickwick',
    'Pickwick Sendromu',
    'Pickwickian Syndrome',
    'Kronik Hiperkapnik Obezite',
    'Alveoler Hipoventilasyon',
    'Hiperoksik Hiperkapni',
    'Bikarbonat 27',
    'Morbid Obezite Solunum Yetmezliği',
    'Kor Pulmonale',
    'BiPAP-ST',
    'AVAPS',
  ],
  tags: [
    { label: 'BMI ≥ 30 + Gündüz PaCO₂ > 45 · HCO₃⁻ ≥ 27 mmol/L (ATS 2019)', tone: 'indigo' },
    { label: 'Post-op Solunum Yetmezliği 10,9× · KY 5,4× (vs İzole OSA!)', tone: 'rose' },
    { label: 'İndüksiyonda %100 O₂+NIV · Post-op SpO₂ %88–92 (Kör O₂ ✕!)', tone: 'amber' },
    { label: 'Günübirlik Cerrahi YASAK · Proflaktik Post-Ekstübasyon NIV + YBÜ!', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'Yüksek Kanıt · ATS OHS 2019 · Pickwick RCT (Lancet 2019) · Kaw et al. (Chest 2016 / JCM 2024) · Hollier/Wijesinghe RCTs · Stoelting’s 8. Baskı',
  summary:
    'Obezite Hipoventilasyon Sendromu (**OHS / Pickwick Sendromu**), **BMI ≥ 30 kg/m²** olan bir hastada başka bir akciğer, nöromusküler, göğüs duvarı veya metabolik neden olmaksızın **gündüz uyanıkken kronik alveoler hipoventilasyon (`PaCO₂ > 45 mmHg`)** ve uyku ilişkili solunum bozukluğu (~%90 OSA, ~%10 izole uyku hipoventilasyonu) bulunmasıdır. Hastanede yatan `BMI > 50` hastaların **>%50’sinde** görülür, ancak çoğu ameliyat öncesi **tanısızdır**! İzole ökapnik OSA’ya kıyasla elektif non-kardiyak cerrahide **postoperatif solunum yetmezliğini 10,9 kat**, **postoperatif kalp yetersizliğini 5,4 kat** artırır (Kaw et al., Chest 2016) ve hastaların **>%50’sinde Grup 3 Pulmoner HT / kor pulmonale** eşlik eder. Altın perioperatif kurallar: (1) **`HCO₃⁻ ≥ 27 mmol/L` → pre-op AKG** ile tanı koymak, (2) **günübirlik cerrahiyi kesinlikle dışlayıp** post-op YBÜ + **proflaktik NIV (BiPAP-ST/AVAPS)** planlamak, (3) **Çift O₂ kuralı** — indüksiyonda ultra-hızlı desatürasyona karşı **Ramped + %100 O₂ NIV preoksijenasyon**, ancak ekstübasyon sonrası **hiperoksik hiperkapniyi önlemek için hedef `SpO₂ %88–92`**, (4) intraoperatif **bazal kronik `PaCO₂`’yi korumak** (aşırı hiperventilasyon = metabolik alkaloz!) ve (5) **opioid-sparing + `TOFR ≥ 0,95` (Sugammadeks)** ile tam uyanık ekstübasyondur.',
  redFlagBanner: {
    title: 'KRİTİK GÜVENLİK KURALLARI — OHS’DE ASLA YAPMA',
    message:
      '1) EKSTÜBASYON SONRASI KÖR YÜKSEK-FiO₂ OKSİJEN VERME: OHS’DE ORTA KONSANTRASYONDA BİLE (%28–50) FAZLA O₂ HİPOKSİK DÜRTÜYÜ BASKILAYIP HALDANE ETKİSİ VE V/Q BOZULMASIYLA PaCO₂’Yİ HIZLA FIRLATIR VE CO₂ NARKOZU/ARREST YAPAR (POST-OP HEDEF SpO₂ = %88–92 + NIV)! 2) İNTRAOPERATİF AGRESİF HİPERVENTİLASYON YAPMA: KRONİK YÜKSEK HCO₃⁻ (30–38 mmol/L) ZEMİNİNDE PaCO₂’Yİ 35 mmHg’YA DÜŞÜRMEK AĞIR POST-HİPERKAPNİK METABOLİK ALKALOZ (pH > 7,55), HİPOKALEMİ/ARİTMİ VE POST-OP UZAMIŞ APNE YAPAR — BAZAL PaCO₂’Yİ KORU! 3) GÜNÜBİRLİK CERRAHİ, SEDATİF/BENZODİAZEPİN PREMEDİKASYONU, BAZAL PCA İNFÜZYONU VE DERİN EKSTÜBASYON KESİNLİKLE YASAKTIR! 4) YALNIZCA SpO₂’YE GÜVENME — SÜREKLİ EtCO₂ / TcCO₂ VE SERİ AKG ŞARTTIR!',
  },
  cockpitHighlights: [
    {
      label: 'ATS 2019 Tanı & Tarama Eşiği',
      value: 'BMI ≥ 30 · PaCO₂ > 45 · HCO₃⁻ ≥ 27',
      detail: 'Venöz HCO₃⁻ < 27 mmol/L OHS’yi dışlar; ≥ 27 veya BMI > 40 + dispne/SpO₂ < %94 varsa AKG çek!',
      tone: 'indigo',
    },
    {
      label: 'İki Aşamalı Oksijen Kuralı',
      value: 'İndüksiyon %100 NIV → Post-op %88–92',
      detail: 'İndüksiyonda 30–60 sn’de desatüre olur (Ramped + NIV preox!); ekstübasyon sonrası hedef SpO₂ %88–92!',
      tone: 'amber',
    },
    {
      label: 'Ventilasyon & Alkaloz Tuzağı',
      value: 'VT 6–8 mL/kg IBW · PEEP 8–12 · Bazal PaCO₂',
      detail: 'Asla TBW ile ventile etme! Yüksek HCO₃⁻ nedeniyle PaCO₂’yi 35’e indirme (pH 7,35–7,42 hedefle)!',
      tone: 'rose',
    },
    {
      label: 'Post-Op Zorunlu Destek',
      value: 'Günübirlik ✕ · Proflaktik NIV + YBÜ',
      detail: 'İzole OSA’ya göre 10,9× solunum yetmezliği, 5,4× KY! Ekstübasyon sonrası hemen BiPAP-ST/NIV + EtCO₂!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Üçlü Patofizyolojik Kıskaç (Mekanik Yük + Kemoreseptör Körelmesi + Leptin Direnci): Masif göğüs duvarı ve abdominal yağ kütlesi **göğüs duvarı kompliyansını ve FRC/ERV’yi ciddi oranda düşürür** (kapanma kapasitesinin altına iner → yaygın bazal atelektazi, V/Q uyumsuzluğu, solunum iş yükünde 3× artış). Buna ek olarak kronik intermittan hipoksi/hiperkapni ve santral **leptin direnci** medüller kemoreseptörlerin CO₂ yanıtını köreltir; böbrekler kronik `PaCO₂` artışını **`HCO₃⁻` retansiyonuyla** telafi eder — yükselen `HCO₃⁻` ise solunum merkezinin CO₂ duyarlılığını daha da bastırarak kısır döngüyü kilitler!',
    'Hiperoksik Hiperkapni Mekanizması (Wijesinghe 2011 · Hollier 2014 RCT): OHS hastasına spontan solunumda kontrolsüz ek O₂ (orta `%28–50` veya `%100`) verildiğinde 3 mekanizma eş zamanlı işler: (1) **Haldane etkisi** (oksijenlenen hemoglobin CO₂’yi serbest bırakır), (2) **HPV’nin bozulması** (kötü ventile atelektatik alanlara kan akımı artarak `VD/VT` ölü boşluğu büyür + absorpsiyon atelektazisi) ve (3) **hipoksik ventilatuar dürtünün azalması** → dakika ventilasyonu düşer, `PaCO₂` dakikalar içinde tehlikeli biçimde yükselir ve asidoz derinleşir!',
    'Kardiyopulmoner Yük & Grup 3 Pulmoner HT (%50+): Kronik gündüz/gece hipoksemisi + hiperkapnik asidoz pulmoner vazokonstriksiyonu tetikler → **Grup 3 Pulmoner HT**, **sağ ventrikül hipertrofisi/yetmezliği (kor pulmonale)**, sekonder **polisitemi (hiperviskozite + VTE riski!)**, **HFpEF/HFrEF** ve **atriyal fibrilasyon** gelişir. Elektif cerrahide post-op solunum yetmezliği **10,9×** ve kalp yetersizliği **5,4×** artar (Kaw et al., Chest 2016)!',
    'İndüksiyonda Ultra-Hızlı Desatürasyon & Post-Hiperkapnik Alkaloz Paradoksu: Minimal oksijen rezervi (çökmüş FRC) + yüksek bazal O₂ tüketimi nedeniyle OHS hastası apne sonrası **30–60 saniyede** ciddi hipoksemiye girer. Öte yandan intraoperatif mekanik ventilasyonla kronik `PaCO₂` (ör. 56 mmHg) hızla `35 mmHg`’ya indirilirse, kronik yüksek `HCO₃⁻` (ör. 34 mmol/L) nedeniyle ağır **metabolik alkaloz (`pH > 7,55`)**, hipokalemi, aritmiler ve ekstübasyon sonrası **şiddetli santral hipoventilasyon** doğar!',
  ],
  severityClassification: {
    title: 'OHS Klinik Evrelemesi & Perioperatif Risk Katmanlaması (ERS / ATS 2019)',
    rows: [
      {
        stage: 'Evre 0–II (Risk Altındaki Obezite / Uyku Hipoventilasyonu — Pre-OHS)',
        criteria: 'BMI ≥ 30 + OSA/horlama + gündüz `PaCO₂ ≤ 45 mmHg` ama uyku sırasında geçici hiperkapni ve/veya serum `HCO₃⁻ ≥ 27 mmol/L` (renal kompansasyon başlamış!)',
        anestheticImplication:
          'Erken uyarı dönemi! OSA önlemlerine ek olarak post-op hiperkapni eğilimi yüksektir; pre-op AKG, opioid-sparing ve yakın PACU/EtCO₂ izlemi gerekir.',
      },
      {
        stage: 'Evre III — Stabil Kompanse OHS (Gündüz PaCO₂ 46–55 mmHg · pH ≥ 7,35)',
        criteria: 'BMI ≥ 30 + gündüz kronik hiperkapni (`PaCO₂ > 45`), `HCO₃⁻ ≥ 27–32 mmol/L`, PAP/CPAP veya NIV ile optimize, kor pulmonale/KY kompanse',
        anestheticImplication:
          '**Yüksek risk — günübirlik cerrahi YASAK!** Ramped + NIV preoksijenasyon, invaziv arteriyel hat, bazal `PaCO₂` ventilasyonu, Sugammadeks (`TOFR ≥ 0,95`), ekstübasyon sonrası **hemen proflaktik NIV/CPAP + hedef `SpO₂ %88–92`** + YBÜ/ara YBÜ!',
      },
      {
        stage: 'Evre IV — Ağır / Dekompanse OHS (PaCO₂ > 55 mmHg · Kor Pulmonale / Grup 3 PH / Polistemi)',
        criteria: 'Gündüz `SpO₂ < %90`, `PaCO₂ > 55 mmHg`, `HCO₃⁻ > 32–35 mmol/L`, sağ kalp yetmezliği (ödem/JVD/TAPSE ↓), kontrolsüz KY veya tedavi edilmemiş OHS',
        anestheticImplication:
          '**EKSTREM PERİOPERATİF RİSK!** Tüm elektif cerrahiler **ERTELENİR** ve önce 2–6 hafta Göğüs/Uyku kliniğinde **NIV (BiPAP-ST/AVAPS) + diürez/RV optimizasyonu** yapılır! Acil cerrahide arter + TEE/CVP + YBÜ’de entübe takip/kontrollü NIV geçişi şarttır!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'BMI ≥ 30 + Venöz HCO₃⁻ ≥ 27 mmol/L Gördüğün An OHS Şüphelen & Pre-Op AKG + EKO İste!',
      content:
        'ATS 2019 kılavuzuna göre düşük-orta olasılıkta `HCO₃⁻ < 27 mmol/L` OHS’yi dışlarken, **`HCO₃⁻ ≥ 27 mmol/L`** (veya `BMI > 40`, gündüz `SpO₂ < %94`, ödem/dispne varlığında doğrudan) **oda havası AKG (`PaCO₂ > 45 mmHg`)** ve **EKO (RV/sPAP/LV)** ile OHS + kor pulmonale değerlendirilmelidir. Tanısız OHS’yi ameliyata almak solunum yetmezliğini **10,9 kat** artırır!',
    },
    {
      number: 2,
      title: 'İki Aşamalı Oksijen Stratejisi: İndüksiyonda %100 O₂ + NIV; Ekstübasyon Sonrası Hedef SpO₂ %88–92!',
      content:
        'OHS hastası indüksiyonda **30–60 sn’de** kritik desatüre olur → indüksiyonda **HELP/Ramped pozisyon + 25–30° baş yukarı + NIV/CPAP (`PEEP 10 cmH₂O`, `%100 FiO₂` — PREOXI 2024) + apneik O₂ + 1. basamak videolaringoskop** şarttır! Buna karşılık ekstübasyon sonrası spontan solunumda kontrolsüz yüksek-FiO₂ O₂ **hiperoksik hiperkapni ve CO₂ narkozu** yapar (Hollier 2014) → post-op hedef **`SpO₂ %88–92`** ve ventilasyon desteği (**NIV**) esastır!',
    },
    {
      number: 3,
      title: 'İntraoperatif Akciğer Koruyucu Ventilasyon (`IBW`!) & Kronik Bazal PaCO₂’yi Koru (Asla Hiperventile Etme)!',
      content:
        'Tidal hacmi kesinlikle **İdeal Vücut Ağırlığına göre (`VT 6–8 mL/kg IBW` — ASLA toplam ağırlık değil!)** ayarla; atelektaziyi önlemek için **yüksek PEEP (`8–12 cmH₂O`) + nazik recruitment** uygula (RV yetmezliği/PH varsa PEEP’i hemodinamiye göre titre et!). Solunum hızını hastanın **bazal kronik `PaCO₂`’sini (hedef `pH 7,35–7,42`)** koruyacak biçimde ayarla — `PaCO₂`’yi 35’e çekersen ağır **post-hiperkapnik metabolik alkaloz** ve ekstübasyon başarısızlığı gelişir!',
    },
    {
      number: 4,
      title: 'Rejyonal Anestezi & Multimodal Opioid-Free / Opioid-Sparing Plan — BZD & Bazal PCA Kesinlikle Yok!',
      content:
        'Mümkün olan her vakada **USG eşliğinde periferik blok / nöraksiyel anestezi** (minimal sedasyon + sürekli `EtCO₂`!) tercih edilir (ancak aşırı yüksek spinal/epidural bloğun interkostal kasları felç ederek OHS hastasını hızla hiperkapnik arreste sokabileceğini unutma!). Benzodiazepin, gabapentinoid+opioid ve bazal PCA infüzyonu **kesinlikle yasaktır**; **Deksmedetomidin, düşük doz Ketamin, IV Lidokain, Parasetamol ve NSAİİ** (KBY/KY yoksa) temel analjeziyi oluşturur.',
    },
    {
      number: 5,
      title: 'Obezite İlaç Skalerleri + Kantitatif `TOFR ≥ 0,95` + Sugammadeks + %100 Uyanık Oturur Ekstübasyon!',
      content:
        'Dozlama hatası yapma: **Propofol indüksiyonu (LBW)**, **Roküronyum/Fentanil/Remifentanil (IBW/LBW)**, **Süksinilkolin (TBW)**, **Sugammadeks (TBW veya IBW+%40 — TOF ile doğrula!)**. Yalnızca **kantitatif `TOFR ≥ 0,95`**, normotermi, **%100 uyanık** ve **45° oturur (reverse Trendelenburg / semi-upright)** pozisyonda ekstübe et — asla derin ekstübasyon yapma!',
    },
    {
      number: 6,
      title: 'Ekstübasyon Anında Proflaktik NIV (BiPAP-ST / AVAPS) Başlat & Günübirlik Taburculuğu Kesinlikle Dışla!',
      content:
        'OHS hastaları **asla günübirlik taburcu edilmez!** Ekstübasyondan hemen sonra PACU/YBÜ’de **proflaktik NIV (BiPAP-ST / AVAPS; gerekirse HFNC ile dönüşümlü mola terapisi!)** başlatmak post-ekstübasyon atelektazisini, hiperkapnik solunum yetmezliğini ve re-entübasyonu anlamlı azaltır. Sürekli **EtCO₂ / TcCO₂ + SpO₂ + EKG telemetri + seri AKG** zorunludur!',
    },
    {
      number: 7,
      title: 'Sağ Kalp (Grup 3 PH) + VTE Profilaksisi + GLP-1 Aspirasyon Güvenliğini Eş Zamanlı Yönet!',
      content:
        'OHS’de **>%50 Grup 3 PH/RV yüklenmesi**, polisitemi + morbid obeziteye bağlı **çok yüksek DVT/PE riski** ve sık **GLP-1 RA (Semaglutid/Tirzepatid)** kullanımına bağlı dolu mide riski bir aradadır! Aşırı sıvı yükünden kaçın (RV + sol kalp koruması), **obezite-dozlu tromboprofilaksi + pnömatik kompresyon** uygula ve GLP-1 kullananlarda pre-op **gastrik USG (Perlas)** / RSI hazırlığı yap!',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Ekstübasyon Sonrası Kontrolsüz / Yüksek-FiO₂ Oksijen (Monitörsüz Maske / %100 O₂)',
        detail:
          'Wijesinghe (Chest 2011) ve Hollier (Thorax 2014) RKÇ’leri: OHS’de orta (`%28–50`) veya yüksek (`%100`) O₂ bile dakika ventilasyonunu düşürüp Haldane etkisi ve V/Q bozulmasıyla ağır **hiperoksik hiperkapni ve respiratuar asidoz** tetikler!',
        alternative: 'Kontrollü düşük akımlı O₂ ile hedef SpO₂ %88–92 + proflaktik BiPAP-ST / NIV!',
      },
      {
        agent: 'Benzodiazepin Premedikasyonu · Gabapentinoid + Opioid · Bazal İnfüzyonlu Opioid PCA',
        detail:
          'Zaten körelmiş santral kemoreseptör yanıtını tamamen susturarak ani sessiz CO₂ narkozu, hiperkapnik koma ve kardiyopulmoner arrest yapar.',
        alternative: 'Rejyonal blok + Parasetamol + Deksmedetomidin + düşük doz Ketamin + IV Lidokain (opioid şartsa yalnızca çok düşük titre bolus + sürekli EtCO₂)',
      },
      {
        agent: 'Günübirlik (Aynı Gün) Taburculuk & Derin Ekstübasyon',
        detail:
          'Kaw et al. (Chest 2016): OHS’de post-op solunum yetmezliği 10,9× ve kalp yetersizliği 5,4× yüksektir; aynı gün taburculuk ve derin ekstübasyon kabul edilemez ölüm riski taşır.',
        alternative: 'Tam uyanık 45° oturur ekstübasyon + PACU/YBÜ’de proflaktik NIV + en az 24–72 sa monitörize yatış',
      },
      {
        agent: 'Yüksek Torasik Nöraksiyel Blok (> T4–T6) veya Tek-Doz Spinal ile Aşırı Motor Blok',
        detail:
          'Ağır göğüs duvarı yükü altındaki OHS hastasında interkostal/abdominal solunum kaslarının paralizisi + supin pozisyon saniyeler içinde ağır hipoventilasyon, hipoksemi ve RV çöküşüne yol açar.',
        alternative: 'Periferik sinir bloğu, kontrollü düşük seviye yavaş titre epidural veya güvenli entübeli genel anestezi',
      },
      {
        agent: 'Eşlik Eden Grup 3 PH İçin Rutin Sistemik/İnhale PAH Vazodilatörleri (Sildenafil, Bosentan vb.)',
        detail:
          'Atelektatik bazal akciğer alanlarında HPV’yi bozarak V/Q uyumsuzluğunu ve hipoksemiyi ağırlaştırır; OHS-PH’nın gerçek tedavisi **PAP/NIV + kilo kaybıdır**!',
        alternative: 'Optimal NIV/CPAP, kontrollü oksijenasyon (SpO₂ %88–92) ve RV koruyucu övolemi',
      },
    ],
    caution: [
      {
        agent: 'İntraoperatif Yüksek PEEP & Agresif Recruitment Manevraları (Kor Pulmonale / Grup 3 PH Varsa!)',
        detail:
          'Obez akciğeri açık tutmak için PEEP 8–12 cmH₂O gerekir; ancak eşlik eden ağır **RV yetmezliği / pulmoner HT** varsa aşırı PEEP venöz dönüşü ve RV çıkışını çökertebilir → PEEP’i arteriyel basınç, sürüş basıncı (`ΔP < 15`) ve gerekirse TEE eşliğinde titre et!',
      },
      {
        agent: 'Lipofilik İnhalasyon Ajanları (İzofluran / Uzun Süreli Sevofluran) & Yağda Biriken Opioidler',
        detail:
          'Masif yağ dokusu deposunda birikerek geç uyanma ve uzamış post-op solunum depresyonu yapabilir → kısa etkili **Desfluran** (veya düşük-akım Sevofluran / TIVA-Propofol) + **Remifentanil** tercih edilir.',
      },
      {
        agent: 'Nöraksiyel Hidrofilik Opioid (İntratekal / Epidural Morfin) & NSAİİ’ler',
        detail:
          'İntratekal morfin 6–24 saat sonra geç fatal hiperkapnik arrest yapabilir (OHS’de mümkünse hiç verme!). NSAİİ’ler eşlik eden **kalp yetersizliği, KBY veya kor pulmonale** varsa sıvı retansiyonu ve böbrek hasarı açısından dikkatle değerlendirilir.',
      },
      {
        agent: 'GLP-1 / GIP Reseptör Agonistleri (Semaglutid, Tirzepatid)',
        detail:
          'OHS/morbid obezitede yaygın kullanılır; gecikmiş mide boşalması nedeniyle açlık süresine rağmen **dolu mide + zor havayolu** ikili riski oluşturur → pre-op **gastrik USG** ve RSI hazırlığı yap!',
      },
    ],
    preferred: [
      {
        agent: 'Kısa Etkili Anestezikler (Desfluran / Sevofluran · Propofol [LBW] · Remifentanil [IBW/LBW])',
        detail:
          'Hızlı eliminasyon ve üst havayolu / solunum merkezi fonksiyonlarının erken tam geri dönüşünü sağlar.',
      },
      {
        agent: 'Deksmedetomidin + Düşük Doz Ketamin + IV Lidokain + Parasetamol (Opioid-Sparing Çekirdek)',
        detail:
          'Solunum dürtüsünü baskılamadan güçlü analjezi sağlar ve post-op opioid ihtiyacını dramatik biçimde azaltır.',
      },
      {
        agent: 'Sugammadeks (Kantitatif TOF ≥ 0,95 Doğrulamasıyla)',
        detail:
          'Morbid obez OHS’de rezidüel nöromusküler bloğu ve postoperatif solunum yetmezliğini (STRONGER 2020) belirgin azaltır.',
      },
      {
        agent: 'Proflaktik Post-Ekstübasyon NIV (BiPAP-ST / AVAPS) ± Dönüşümlü HFNC',
        detail:
          'Alveoler ventilasyonu sürdürür, atelektaziyi açar, `PaCO₂`’yi kontrol altında tutar ve re-entübasyon oranını anlamlı düşürür.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Ev Tipi PAP / NIV Cihazı (BiPAP-ST / AVAPS / CPAP)',
        action: 'continue',
        actionLabel: 'AMELİYAT GÜNÜ GETİR · EKSTÜBASYONDA HEMEN TAK!',
        timing: 'Pre-op gece normal kullan; cihaz + maske + güncel ayar raporu hastaneye getirilir ve ekstübasyon sonrası derhal PACU/YBÜ’de takılır.',
        rationale:
          'ATS 2019 & Pickwick RCT: Pre-op PAP/NIV kullanımı gündüz `PaCO₂`’yi, pulmoner arter basıncını ve perioperatif komplikasyonları belirgin azaltır.',
      },
      {
        drugClass: 'Diüretikler & Kalp Yetersizliği / HT İlaçları',
        action: 'individualize',
        actionLabel: 'VOLÜM & RİTİM DENGESİNE GÖRE DEVAM / KONTROL',
        timing: 'β-bloker/antiaritmikler devam; kronik loop diüretik kullanan OHS hastasında **hipokalemi ve eşlik eden metabolik alkaloz** (solunum dürtüsünü daha da bastırır!) açısından pre-op K⁺/Cl⁻/AKG kontrol et!',
        rationale:
          'Diüretik kaynaklı kontraksiyon alkalozu OHS’deki hipoventilasyonu daha da derinleştirir; övolemi + normokalemi kritiktir.',
      },
      {
        drugClass: 'GLP-1 / GIP Reseptör Agonistleri (Semaglutid / Tirzepatid — Kilo & OSA/OHS Tedavisi)',
        action: 'individualize',
        actionLabel: 'GÜNCEL ASA / MULTİDİSİPLİNER ASPİRASYON PROTOKOLÜ',
        timing: 'GİS semptomu/doz artırımı varsa pre-op sıvı diyet/ara verme ve ameliyat sabahı **yatak başı gastrik USG (Perlas)** ile aspirasyon riski değerlendirilir.',
        rationale:
          'Kilo kaybına güçlü katkı sağlar ancak PAP tedavisinin yerini tutmaz ve perioperatif aspirasyon riskini artırır.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Yeni Tanı / Tedavisiz Ağır OHS (Gündüz PaCO₂ > 50–55 mmHg, SpO₂ < %90, HCO₃⁻ > 32) veya Dekompanse Kor Pulmonale / Kalp Yetersizliği',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ ERTELE · 2–6 HAFTA NIV & RV OPTİMİZASYONU!',
      detail:
        'Tanısız/tedavisiz OHS’de elektif cerrahi **10,9× solunum yetmezliği ve 5,4× KY** riski taşır (Kaw et al., Chest 2016). Elektif vakalar ertelenip Göğüs Hastalıkları / Uyku Tıbbı tarafından PAP/NIV titrasyonu (ve gerekirse Kardiyoloji diürez/RV optimizasyonu) yapılmalıdır!',
    },
    {
      condition: 'OHS + Günübirlik Cerrahi Planı veya Post-Op YBÜ / NIV Olanağı Bulunmayan Merkez',
      decision: 'defer',
      decisionLabel: 'GÜNÜBİRLİK İPTAL · YBÜ / NIV OLAN MERKEZE YÖNLENDİR',
      detail:
        'OHS hastaları günübirlik merkezde ameliyat edilmemelidir; post-op proflaktik NIV ve sürekli EtCO₂/TcCO₂/AKG takibi şarttır.',
    },
    {
      condition: 'PAP / NIV ile En Az 2–6 Hafta Optimize Edilmiş Stabil Kompanse OHS (pH ≥ 7,35, Stabil RV/KY, Bariatrik veya Zorunlu Cerrahi)',
      decision: 'proceed',
      decisionLabel: 'YATIŞLI YBÜ + PROFLAKTİK NIV PLANIYLA İLERLENEBİLİR',
      detail:
        'Başarılı PAP/NIV tedavisi altındaki stabil OHS hastalarında (bariatrik cerrahi dahil — kalıcı %25–30 kilo kaybı OHS’yi tedavi eder!) sıkı perioperatif protokolle komplikasyon oranları belirgin düşer.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Her `BMI ≥ 30` (özellikle `BMI > 35–40`) hastada **STOP-Bang + gündüz somnolans, sabah baş ağrısı (hiperkapni!), efor dispnesi, ortopne, pretibial ödem ve siyanoz/pletora** sorgula.',
        'İstirahat oda havası **SpO₂** ölç (`< %94` kırmızı bayrak!) ve kapsamlı **zor havayolu muayenesi** (boyun çevresi > 43 cm, Mallampati III–IV, kısa kalın boyun, sınırlı ekstansiyon, zor maske — MOANS) yap.',
        'Ev PAP/NIV cihazı tipini (CPAP vs BiPAP-ST/AVAPS), basınç ayarlarını ve gece kullanım uyumunu (> 4 sa/gece) kaydet.',
      ],
      diagnosticsAndLabs: [
        '**1. Basamak Tarama (ATS 2019):** Serum **venöz bikarbonat (`HCO₃⁻`)** — `< 27 mmol/L` OHS’yi dışlar; **`≥ 27 mmol/L`** (veya güçlü klinik şüphede doğrudan) **oda havası Arteriyel Kan Gazı (AKG)** çek → gündüz `PaCO₂ > 45 mmHg` OHS tanısını kesinleştirir ve intraoperatif hedef **bazal `PaCO₂`** değerini belirler!',
        '**EKO & 12-Derivasyon EKG:** RV boyutu/fonksiyonu (TAPSE), tahmini sPAP (**Grup 3 PH** >%50 sıklıkta!), LV sistolik/diyastolik fonksiyonu (HFpEF/HFrEF), AF ve RVH/sağ aks taraması.',
        '**Hemogram, Elektrolitler & PFT (Gerekirse):** Sekonder **polisitemi (Hb/Htc ↑)**, diüretik hipokalemisi/metabolik alkaloz ve eşlik eden **KOAH (Overlap sendromu!)** dışlaması için spirometri.',
      ],
      optimizationAndConsults: [
        'Tedavisiz veya dekompanse OHS’de elektif vaka öncesi **Göğüs Hastalıkları / Uyku Tıbbı** konsültasyonu (pre-op PAP/NIV başlanması) ve kor pulmonale/KY varsa **Kardiyoloji** optimizasyonu yapılır.',
        '**Post-op YBÜ / ara YBÜ yatağı, proflaktik NIV/BiPAP-ST cihazı ve bariatrik ameliyat masası / ekipmanı** (geniş manşon veya arteriyel hat, rampa yastığı, VL, HFNO) önceden kesinleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Uygun ekstremite/yüzeyel vakalarda **USG eşliğinde periferik sinir bloğu** (minimal/sıfır sedasyon + sürekli `EtCO₂`!) tercih edilir. **Yüksek spinal/epidural bloktan (> T6)** solunum kaslarını felç edip supin pozisyonda ani arrest yapabileceği için kaçınılır.',
        'Genel anestezide güvenli **endotrakeal entübasyon** (obez + GÖRH + yüksek solunum yolu basınçları nedeniyle SAD rutin önerilmez!), kısa etkili ajanlar (**Desfluran veya Sevofluran + Remifentanil**) ve **opioid-sparing multimodal** rejim seçilir.',
      ],
      monitoringAndAccess: [
        '**İndüksiyon öncesi invaziv arteriyel kateter** şiddetle önerilir: hem morbid obez kolunda NIBP güvenilmezdir hem de **seri intraoperatif AKG (`PaCO₂ / pH`)** ile bazal hiperkapniyi korumak ve post-hiperkapnik alkalozu önlemek için altın standarttır!',
        'Zorunlu monitörler: **Kantitatif TOF monitörü**, sürekli `EtCO₂`, 5-derivasyon EKG, özofageal/mesane ısı probu ve tercihen **BIS/işlenmiş EEG** (aşırı anestezi derinliğinden kaçınmak için). Kor pulmonale/ağır PH eşlik ediyorsa CVP/TEE değerlendirilir.',
      ],
      airwayManagement: [
        '**HELP / Ramped Pozisyon:** Omuz ve baş altına rampa yerleştirerek **dış kulak yolu–sternal çentik** yatay hizasını kur; masayı **25–30° reverse Trendelenburg (baş yukarı)** eğ!',
        '**NIV / CPAP Preoksijenasyon + Apneik O₂:** Standart maskeyle preoksijenasyon yetersizdir → **NIV (PS 8–10 / PEEP 8–10 cmH₂O, FiO₂ 1,0 — PREOXI 2024)** veya **HFNO (THRIVE)** ile `EtO₂ > %85–90` sağla ve laringoskopi süresince **apneik oksijenasyon** sürdür.',
        '**1. Basamak Videolaringoskop & Plan A–D:** Zor havayolu arabası + 2 elli maske + oral/nazal airway + 2. nesil kurtarma SAD + krikotiroidotomi (USG ile krikotiroid membranı önceden işaretle!) hazır; ekstrem zor havayolu öngörüsünde **uyanık fleksibl entübasyon (ATI — topikal lidokain + Deksmedetomidin)** seç!',
      ],
      inductionAndMaintenance: [
        'Obezite Dozlama Skalerleri: **Propofol indüksiyon** → LBW; **Roküronyum / Veküronyum / Fentanil / Remifentanil** → IBW/LBW; **Süksinilkolin** → TBW (1–1,5 mg/kg); **Sugammadeks** → TBW (veya IBW + %40 — TOF ≥ 0,95 doğrula!).',
        'Opioid-Sparing Adjuvanlar: **Deksmedetomidin** (0,2–0,6 mcg/kg/sa), **düşük doz Ketamin** (0,25–0,5 mg/kg), **IV Lidokain**, **Parasetamol 1 g** ve **Deksametazon 4–8 mg**.',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: **`VT 6–8 mL/kg IBW`** (ASLA TBW değil!), **`PEEP 8–12 cmH₂O`** (RV yetmezliği/PH varsa hemodinamiye göre 6–8’e titre et!), nazik recruitment manevrası, `Pplato < 30 cmH₂O`, `ΔP < 15 cmH₂O` ve **hastanın bazal kronik `PaCO₂`’si (hedef `pH 7,35–7,42`)**!',
        'Laparoskopi (ör. Bariatrik): Pnömoperitonyum + Trendelenburg FRC’yi daha da çökertip `PaCO₂`’yi ve `Pplato`’yu yükseltir → mümkün olan en düşük insuflasyon basıncı, sık AKG (çünkü `PaCO₂ − EtCO₂` farkı obezitede 10–15 mmHg’ya çıkabilir!) ve RV/OAB takibi!',
        'Sıvı & Pozisyon: **Kısıtlayıcı / hedefe yönelik övolemi** (aşırı sıvı faringeal ödem, atelektazi ve RV/LV yükünü artırır!). Tüm bası noktalarını (brakiyal pleksus, ulnar, peroneal) koru ve **mekanik + farmakolojik (obezite-uyarlı LMWH!) VTE profilaksisi** uygula.',
      ],
      emergenceAndExtubation: [
        'Ekstübasyon Öncesi 5 Şart: (1) **Kantitatif `TOFR ≥ 0,95`** (Sugammadeks!), (2) **45° oturur / reverse Trendelenburg pozisyon**, (3) **%100 uyanık** + komutlara uyum, (4) **AKG’de bazale yakın `PaCO₂` ve `pH ≥ 7,32–7,35`** (ne ağır asidoz ne post-hiperkapnik alkaloz!), (5) **Proflaktik NIV (BiPAP-ST/AVAPS) maskesi yatak başında hazır!**',
        'Ekstübasyonun hemen ardından maskeyle **proflaktik NIV** başlat ve **hedef `SpO₂ %88–92`** olacak şekilde FiO₂’yi hızla düşür!',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        '**Mutlak YBÜ / Ara YBÜ (HDU) İzlemi:** En az **24–72 saat** sürekli **EtCO₂ / TcCO₂ + SpO₂ + EKG telemetri + saatlik sedasyon skoru** ve **seri AKG** (ekstübasyon sonrası 1. saat, 4.–6. saat ve uyku sırasında!).',
        '**Proflaktik NIV Protokolü:** Ekstübasyon sonrası ilk 24–48 saatte **BiPAP-ST / AVAPS** (tipik başlangıç: `EPAP 8–12 cmH₂O` [üst havayolunu açık tutmak için yüksek EPAP!], `IPAP 16–22 cmH₂O`, `PS ≥ 6–8`, `backup rate 12–16/dk`, `SpO₂ hedef %88–92`); mola aralarında **düşük-FiO₂ HFNC** ile dönüşümlü uygulama re-entübasyonu anlamlı azaltır!',
        '**Pozisyon & Erken Mobilizasyon:** Yatak başı daima **30–45° yükseltilmiş** (asla düz supin değil!), erken solunum fizyoterapisi ve erken mobilizasyon + agresif VTE profilaksisi.',
      ],
      analgesiaStrategy: [
        'Opioid-free / opioid-sparing temel: Saatli **Parasetamol** + **rejyonal blok/yara yeri kateteri** + düşük doz **Ketamin/Lidokain** (+ KBY/KY yoksa NSAİİ).',
        'Opioid zorunluysa: Yalnızca uyanık hastada %50 azaltılmış küçük boluslarla, **sürekli EtCO₂/TcCO₂ ve NIV koruması altında**, **ASLA bazal PCA olmadan** verilir.',
      ],
      delayedComplicationsAndResumeMeds: [
        '**Yüksek Riskli Post-Op Dönem:** İlk **24–72 saat** (hiperkapnik solunum yetmezliği, kalp yetersizliği / sıvı mobilizasyonu, REM rebound, DVT/PE!). Ev cihazı olmayan yeni tanı OHS hastaları taburculukta **ATS 2019 kılavuzuna göre evde NIV (BiPAP-ST/AVAPS)** ile taburcu edilip 2–3 ay içinde uyku laboratuvarı titrasyonuna yönlendirilir.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'ohs-pickwick-ats-2019-pap-choice',
      title: 'ATS 2019 Kılavuzu & Pickwick RCT (Lancet 2019): CPAP mı, NIV (BiPAP-ST / AVAPS) mı?',
      badge: 'ATS 2019 · Lancet 2019',
      tone: 'indigo',
      items: [
        '**Stabil Ayaktan OHS + Ağır OSA (AHI ≥ 30 — Olguların ~%70’i):** **Pickwick RCT (Masa et al., Lancet 2019; n=221)** 2–3 yıllık takipte CPAP ve NIV arasında hastane yatış günü, mortalite ve KVS olaylarda fark bulmadı → stabil ayaktan bu grupta **CPAP 1. basamak** önerilir (ancak CPAP altında nokturnal hipoventilasyon sürerse NIV’e geçilir!).',
        '**OHS (Ağır OSA Olmadan — ~%10–30) VEYA Hastanede Yatan / Perioperatif / Akut-Kronik Hiperkapnik Yetmezlik:** Bu grupta standart CPAP tek başına yeterli değildir → **BiPAP-ST (yedek frekanslı) veya hacim hedefli AVAPS / iVAPS** zorunludur! Tipik OHS-NIV ayarı yüksek **EPAP (`8–14 cmH₂O` — üst havayolu + atelektazi için)** ve yeterli **basınç desteği (`IPAP − EPAP ≥ 8–10 cmH₂O`)** gerektirir.',
        '**Kalıcı OHS Kür Hedefi (ATS 2019):** Sürdürülebilir **%25–30 vücut ağırlığı kaybı** (genellikle **bariatrik cerrahi**) OHS’de gündüz hiperkapnisini ve pulmoner hipertansiyonu kalıcı biçimde çözer; **GLP-1/GIP agonistleri (Semaglutid/Tirzepatid)** kilo kaybında güçlü yardımcıdır ancak **PAP/NIV tedavisinin yerini almaz!**',
      ],
    },
    {
      id: 'ohs-hyperoxia-and-alkalosis-traps',
      title: 'Anestezistin İki Ölümcül Fizyoloji Tuzağı: Hiperoksik Hiperkapni vs Post-Hiperkapnik Alkaloz',
      badge: 'Yatak Başı Fizyoloji',
      tone: 'amber',
      items: [
        '**Tuzak 1 — Post-Op Hiperoksik Hiperkapni (Wijesinghe 2011 · Hollier 2014):** Spontan soluyan OHS hastasına `%100` hatta `%28–50` kontrolsüz O₂ verildiğinde: **Haldane etkisi + HPV kaybı (`VD/VT ↑`) + hipoksik dürtü azalması** ile `PaCO₂` hızla 10–25 mmHg sıçrar ve `pH` düşer! *Çözüm:* Ekstübasyon sonrası **`SpO₂ %88–92`** hedefle; oksijen yerine **NIV ile ventilasyonu artır!**',
        '**Tuzak 2 — İntraoperatif Post-Hiperkapnik Metabolik Alkaloz:** Bazal `PaCO₂ = 56 mmHg`, `HCO₃⁻ = 34 mmol/L`, `pH = 7,38` olan hastayı ameliyatta `PaCO₂ = 35 mmHg`’ya hiperventile edersen → `pH` anında **`7,58`** olur! Sonuç: **hipokalemi, iyonize hipokalsemi, malign aritmiler, oksihemoglobin sola kayması ve ekstübasyon sonrası ağır santral hipoventilasyon!** *Çözüm:* İntraoperatif **bazal kronik `PaCO₂`’yi (`pH 7,35–7,42`)** koru!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Postoperatif Akut-Kronik Hiperkapnik Solunum Yetmezliği & CO₂ Narkozu (OHS Krizi)',
    subtitle: 'PACU / Serviste İlk 60 Saniye Kurtarma Protokolü',
    triggers: [
      'Ekstübasyon sonrası kontrolsüz yüksek-FiO₂ O₂ verilmesi (hiperoksik hiperkapni!)',
      'Opioid/sedatif rezidüsü, rezidüel NMB (TOFR < 0,90) veya proflaktik NIV’in geciktirilmesi',
      'İntraoperatif aşırı sıvı yükü / kalp yetersizliği alevlenmesi veya akut Grup 3 PH / RV yetmezliği',
    ],
    recognition: [
      'Progresif uyuklama / somnolans / konfüzyon / asteriksis (**CO₂ narkozu**), yüzeyel solunum veya bradipne',
      'Ek O₂ altında **SpO₂ %94–99 görünmesine rağmen** yükselmiş **EtCO₂ / TcCO₂ (> 60–75 mmHg)** ve **AKG’de akut respiratuar asidoz (`pH < 7,30`, `PaCO₂` bazalin > 10–15 mmHg üstünde!)**',
      'Ardından şiddetli desatürasyon, hipertansiyon → hipotansiyon, bradikardi/aritmi ve kardiyopulmoner arrest',
    ],
    immediateSteps: [
      '1. YÜKSEK O₂’Yİ DÜŞÜR & POZİSYON VER: Hasta yarı uyanıksa **45° oturur pozisyona** al, kontrolsüz yüksek-FiO₂ maskeyi çıkarıp **`SpO₂ %88–92`** hedefiyle **derhal BiPAP-ST / AVAPS (NIV)** başlat (`EPAP 10–12`, `IPAP 18–24`, `backup rate 14–16/dk`)!',
      '2. ACİL AKG & TETİKLEYİCİ REVERSAL: Acil **AKG** al; opioid şüphesinde **titre IV Nalokson (20–40 mcg q2–3dk)**, benzodiazepin varsa **Flumazenil (0,1–0,2 mg titre)**, rezidüel NMB şüphesinde **TOF kontrolü + Sugammadeks** uygula!',
      '3. NIV BAŞARISIZLIĞI VEYA KOMA → ERKEN GÜVENLİ RE-ENTÜBASYON: Bilinç kapalı (GKS ≤ 8), havayolu korunamıyor, `pH < 7,20–7,25` derinleşiyor veya 30–60 dk NIV’e rağmen `PaCO₂` düşmüyorsa → **Ramped + %100 O₂ NIV preoksijenasyon + 1. basamak VL** ile entübe et!',
      '4. ENTÜBASYON SONRASI DİKKAT: `PaCO₂`’yi bir anda 35’e düşürme (**kademeli olarak saatte 5–10 mmHg indirip `pH 7,32–7,40` hedefle** — ani düşüş serebral vazokonstriksiyon ve post-hiperkapnik alkaloz/nöbet yapar!); eşlik eden **RV/LV yükü** için diürez ve gerekirse Noradrenalin/Vazopressin ekle!',
      '5. YBÜ’DE KONTROLLÜ AYIRMA: Tam uyanıklık, bazal `PaCO₂/pH` dengesi ve övolemi sağlanınca doğrudan **proflaktik NIV’e** ekstübe et.',
    ],
    portalEmergencyHref: '#arac=mechanical-ventilation&sub=niv',
    portalEmergencyLabel: 'Non-İnvaziv Ventilasyon (OHS / BiPAP-ST / AVAPS) Modülünü Aç',
  },
  quickChecklist: [
    'BMI ≥ 30 hastada venöz HCO₃⁻ (≥ 27 mmol/L) + oda havası AKG (bazal PaCO₂!) + EKO (RV/sPAP/LV) tamamlandı',
    'Günübirlik cerrahi kesinlikle dışlandı; post-op 24–72 sa YBÜ/HDU yatağı ve proflaktik BiPAP-ST/AVAPS cihazı hazır',
    'Ramped pozisyon + NIV/CPAP (%100 O₂) preoksijenasyon + apneik O₂ + 1. basamak VL + USG krikotiroid işaret hazır; GLP-1 kullanıyorsa gastrik USG yapıldı',
    'İndüksiyon öncesi invaziv arteriyel kateter + obezite ilaç skalerleri (LBW/IBW/TBW) + opioid-sparing rejim (BZD & bazal PCA ✕) planlandı',
    'İntraoperatif VT 6–8 mL/kg IBW, PEEP 8–12 cmH₂O (RV’ye göre titre) ve bazal kronik PaCO₂ korunuyor (post-hiperkapnik alkaloz önlemi!)',
    'Kantitatif TOFR ≥ 0,95 (Sugammadeks) + 45° oturur uyanık ekstübasyon + hemen proflaktik NIV + post-op hedef SpO₂ %88–92',
  ],
  contextualLinks: [
    {
      label: 'Non-İnvaziv Ventilasyon (OHS · BiPAP-ST · AVAPS)',
      href: '#arac=mechanical-ventilation&sub=niv',
      badge: 'Kritik',
    },
    {
      label: 'Yatak Başı AKG Analizi (Kronik Respiratuar Asidoz)',
      href: '#arac=abg',
      badge: 'Araç',
    },
    {
      label: 'Obstrüktif Uyku Apnesi (OSA — Ayırıcı Tanı)',
      href: '#arac=comorbidities&sub=obstructive-sleep-apnea',
      badge: 'Komorbidite',
    },
    {
      label: 'Santral Uyku Apnesi (CSA Sendromları)',
      href: '#arac=comorbidities&sub=central-sleep-apnea',
      badge: 'Komorbidite',
    },
    {
      label: 'Pulmoner Hipertansiyon (Grup 3 PH & Kor Pulmonale)',
      href: '#arac=comorbidities&sub=pulmonary-arterial-hypertension',
      badge: 'Grup 3 PH',
    },
    {
      label: 'Zor Havayolu & DAS 2025 Plan A–D',
      href: '#arac=infographics&sub=difficult-airway-das',
      badge: 'Havayolu',
    },
    {
      label: 'Sugammadeks Protokolü (Morbid Obez NMB Derlenmesi)',
      href: '#tedavi=sugammadex',
      badge: 'İlaç',
    },
    {
      label: 'Gastrik USG — Perlas 0–2 (GLP-1 / Obez Aspirasyon)',
      href: '#arac=infographics&sub=gastric-usg-perlas',
      badge: 'Aspirasyon',
    },
  ],
  references: [
    {
      citation:
        'Mokhlesi B, Masa JF, Brozek JL, et al. Evaluation and Management of Obesity Hypoventilation Syndrome: An Official American Thoracic Society Clinical Practice Guideline. Am J Respir Crit Care Med. 2019;200(3):e6-e24.',
      type: 'guideline',
      note: 'OHS tanı kriterleri, serum venöz bikarbonat (< 27 vs ≥ 27 mmol/L) tarama algoritması, PAP/NIV seçimi, hastaneden NIV ile taburculuk ve %25–30 kilo kaybı hedefi.',
    },
    {
      citation:
        'Masa JF, Mokhlesi B, Benítez I, et al. Long-term clinical effectiveness of continuous positive airway pressure therapy versus non-invasive ventilation therapy in patients with obesity hypoventilation syndrome (Pickwick): a multicentre, open-label, randomised controlled trial. Lancet. 2019;393(10182):1721-1732.',
      type: 'trial',
      note: 'Stabil ayaktan OHS + ağır OSA hastalarında CPAP vs NIV’in uzun dönem hastane yatışı ve mortalite sonuçlarını karşılaştıran dönüm noktası RKÇ.',
    },
    {
      citation:
        'Kaw R, Bhateja P, Paz Y Mar H, et al. Postoperative Complications in Patients With Unrecognized Obesity Hypoventilation Syndrome Undergoing Elective Noncardiac Surgery. Chest. 2016;149(1):84-91 & Kaw R, Dupuy-McCauley K, Wong J. J Clin Med. 2024;13(17):5000.',
      type: 'trial',
      note: 'İzole OSA’ya kıyasla tanısız OHS’de post-op solunum yetmezliği (OR 10,9) ve kalp yetersizliği (OR 5,4) artışı ile güncel 2024 perioperatif OHS yönetim derlemesi.',
    },
    {
      citation:
        'Hollier CA, Harmer AR, Maxwell LJ, et al. Moderate concentrations of supplemental oxygen worsen hypercapnia in obesity hypoventilation syndrome: a randomised crossover study. Thorax. 2014;69(4):346-353 & Wijesinghe M, et al. Chest. 2011;139(5):1018-1024.',
      type: 'trial',
      note: 'OHS’de %28–50 ve %100 ek O₂’nin dakika ventilasyonunu düşürüp hiperkapni ve asidozu ağırlaştırdığını kanıtlayan randomize çapraz çalışmalar (hedef SpO₂ %88–92).',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) & Gropper MA. Miller’s Anesthesia (9th Ed.) — Obesity Hypoventilation Syndrome & Morbid Obesity.',
      type: 'textbook',
      note: 'FRC kaybı, obezite ilaç skalerleri, post-hiperkapnik metabolik alkaloz önlemi, kor pulmonale ve post-ekstübasyon proflaktik NIV stratejisi.',
    },
  ],
};
