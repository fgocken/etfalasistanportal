import { ComorbidityDefinition } from '../../types/comorbidities';

export const traumaticBrainInjury: ComorbidityDefinition = {
  id: 'traumatic-brain-injury',
  name: 'Travmatik Beyin Hasarı — TBH / TBI (Ekstrakraniyal Politravma Cerrahisi, SIBICC KİBAS, TRAIN/HEMOTION & Geç Sekeller)',
  englishName:
    'Traumatic Brain Injury (TBI) — Non-Neurosurgical / Polytrauma Damage Control Anesthesia (DCO), BTF 4th Ed. & SIBICC ICP/CPP Targets, TRAIN 2024 / HEMOTION Liberal Transfusion (Hb ≥ 9), SAFE-TBI Albumin & CRASH-1 Steroid Bans, CRASH-3 TXA, MILS Airway, TIC, PSH & Chronic TBI Sequelae',
  shortCode: 'TBH / TBI',
  category: 'norolojik_noromuskuler',
  categoryName: 'Nörolojik & Nöromusküler Sistem',
  secondaryCategories: ['kardiyovaskuler', 'solunum'],
  isOrphan: false,
  aliases: [
    'Travmatik Beyin Hasarı',
    'Traumatic Brain Injury',
    'TBI',
    'TBH',
    'Kafa Travması',
    'Diffüz Aksonal Hasar',
    'DAI',
    'Serebral Kontüzyon',
    'KİBAS',
    'SIBICC',
    'BTF 4. Baskı',
    'Paroksismal Sempatik Hiperaktivite',
    'PSH',
    'Hasar Kontrol Ortopedisi',
  ],
  tags: [
    { label: 'BTF 4e: SKB ≥ 100–110 · KİB < 22 · CPP 60–70 · PaCO₂ 35–40 · Hipotansiyon & Hipoksi ✕!', tone: 'rose' },
    { label: 'SAFE-TBI (%4 Albümin ✕!) · CRASH-1 (Steroid ✕!) · CRASH-3 (İlk 3 Saat TXA) · TRAIN 2024 (Hb ≥ 9)!', tone: 'amber' },
    { label: 'Servikal MILNS + Kafa Tabanında Nazal ETT/NG ✕ · Politravmada DCO (Eksternal Fiksatör)!', tone: 'indigo' },
    { label: 'Normotermi (36,0–37,0 °C) · %0,9 NaCl · Propofol TIVA · PSH & Geç Hipopitüitarizm · Stoelting’s 8e', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'BTF 4th Ed. (2016/2020) · SIBICC · TRAIN (JAMA 2024) · HEMOTION (NEJM 2024) · CRASH-1/3 · SAFE-TBI · Stoelting’s 8e',
  summary:
    'Travmatik Beyin Hasarı (TBH / TBI), primer mekanik darbe (kontüzyon, diffüz aksonal hasar — DAI, hematom) sonrasında gelişen ve anestezistin doğrudan önleyebileceği sekonder beyin hasarıyla (hipotansiyon, hipoksi, hiper/hipokapni, beyin ödemi, KİBAS, anemi, koagülopati, ateş) mortalite ve kalıcı sakatlık yaratan sistemik bir nörokritik tablodur. (Acil travma kraniyotomisi / dekompresif kraniyektomi prosedür protokolü portalın Prosedürler modülünde; fokal EDH, SDH ve İPH ayrı komorbidite kartlarındadır.) Ekstrakraniyal politravma cerrahisine (batın/pelvis kanama kontrolü, ortopedik Hasar Kontrol — DCO, toraks, maksillofasiyal, trakeostomi/PEG) veya geçirilmiş TBH sekeliyle elektif cerrahiye gelen hastada altı anestezi kuralı hayati önem taşır: (1) BTF 4e hedefleri — yaşa özel SKB (50–69 yaş ≥ 100, 15–49 & > 70 yaş ≥ 110 mmHg), KİB < 22 mmHg, CPP 60–70 mmHg, SpO₂ ≥ %94–95 ve kesin normokapni (PaCO₂ 35–40; profilaktik hiperventilasyon ✕!); (2) Dört büyük RCT kuralı — SAFE-TBI (%4 Albümin ✕ + hipotonik %5 Dekstroz ✕ → izotonik %0,9 NaCl!), CRASH-1 (yüksek doz steroid MUTLAK ✕!), CRASH-3 (hafif-orta TBH’de ilk 3 saat IV TXA!) ve TRAIN (JAMA 2024) / HEMOTION (NEJM 2024) (akut beyin hasarında katı Hb 7 yerine Hb ≥ 9 g/dL hedefi!); (3) Aksi kanıtlanana kadar instabil servikal omurga (MILNS + video laringoskopi) ve kafa tabanı kırığında nazal ETT/NG MUTLAK ✕; (4) Ağır TBH + uzun kemik kırığında erken definitif intramedüller çivileme (“ikinci darbe”!) yerine Hasar Kontrol Ortopedisi (DCO — eksternal fiksatör) + Travma Kaynaklı Koagülopati (TIC) yönetimi; (5) SIBICC kademeli KİBAS kontrolü (ters Trendelenburg 30°, %3 Hipertonik Salin vs Mannitol, EUROTHERM3235 gereği rutin hipotermi yerine aktif normotermi 36,0–37,0 °C!); (6) Sistemik komplikasyonlar (PSH otonomik fırtına, NPE/ARDS, DI vs SIADH/CSW) ve kronik TBH sekelleri (kranioplasti öncesi kemik defekti bası yasağı, geç hipopitüitarizm, eski hemiparezide Süksinilkolin ✕!).',
  redFlagBanner: {
    title: 'TBH / TBI 5 MUTLAK ANESTEZİ TUZAĞI — TEK HİPOTANSİYON / HİPOKSİ ATAĞI, SAFE-TBI ALBÜMİN & CRASH-1 STEROİD YASAĞI, KAFA TABANINDA NAZAL YOL, ERKEN UZUN KEMİK ÇİVİLEME (“İKİNCİ DARBE”) VE HİPOKAPNİ',
    message:
      '1) SEKONDER BEYİN HASARI SIFIR TOLERANS: TEK BİR SKB < 90 VEYA SpO₂ < %90 ATAĞI MORTALİTEYİ 2–4 KAT ARTIRIR → YAŞA ÖZEL SKB ≥ 100–110 mmHg, KİB < 22, CPP 60–70, PaCO₂ 35–40 VE TRAIN 2024 GEREĞİ AKUT TBH’DE Hb ≥ 9 g/dL KORU! 2) SAFE-TBI & CRASH-1 MUTLAK YASAKLARI: %4 ALBÜMİN (MORTALİTE ↑), HİPOTONİK %5 DEKSTROZ / BÜYÜK HACİMLİ RL VE YÜKSEK DOZ KORTİKOSTEROİDLER (CRASH-1 MORTALİTE ↑!) MUTLAK ✕ → YALNIZCA İZOTONİK %0,9 NaCl! 3) HAVA YOLU & SERVİKAL: AKSİ KANITLANANA KADAR İNSTABİL SERVİKAL OMURGA (MILNS!) VE KAFA TABANI KIRIĞINDA NAZAL ENTÜBASYON / NAZOGASTRİK SONDA MUTLAK ✕! 4) POLİTRAVMADA “İKİNCİ DARBE” TUZAĞI: AĞIR TBH + UZUN KEMİK/PELVİS KIRIĞINDA UZUN SÜRELİ ERKEN DEFİNİTİF İNTRAMEDÜLLER ÇİVİLEME (HİPOTANSİYON + YAĞ EMBOLİSİ + KİB PİKİ!) YERİNE HASAR KONTROL ORTOPEDİSİ (DCO — EKSTERNAL FİKSATÖR)! 5) PROFİLAKTİK HİPERVENTİLASYON (< 30) & RUTİN TERAPÖTİK HİPOTERMİ ✕ (EUROTHERM3235 → AKTİF NORMOTERMİ 36,0–37,0 °C!); ESKİ TBH HEMİPAREZİSİNDE SÜKSİNİLKOLİN ✕!',
  },
  cockpitHighlights: [
    {
      label: 'BTF 4e & SIBICC Hedefleri',
      value: 'SKB ≥ 100–110 · CPP 60–70',
      detail: '50–69 yaş SKB ≥ 100; 15–49 & > 70 yaş ≥ 110! KİB < 22 · PaCO₂ 35–40 (profilaktik hiperventilasyon ✕!) · SpO₂ ≥ %94–95.',
      tone: 'rose',
    },
    {
      label: '4 Kritik RCT Kuralı',
      value: 'Albümin ✕ · Steroid ✕ · Hb ≥ 9',
      detail: 'SAFE-TBI (%4 Albümin ✕!), CRASH-1 (Steroid ✕!), CRASH-3 (İlk 3 saat IV TXA) & TRAIN 2024 / HEMOTION (Liberal Hb ≥ 9 g/dL!).',
      tone: 'amber',
    },
    {
      label: 'Hava Yolu & Politravma DCO',
      value: 'MILNS · Nazal ✕ · DCO!',
      detail: 'İnstabil servikal varsay! Kafa tabanında nazal ETT/NG ✕! Ağır TBH + uzun kemikte erken çivileme yerine DCO (eksternal fiksatör)!',
      tone: 'indigo',
    },
    {
      label: 'Sıvı, Isı & Sistemik TBH',
      value: '%0,9 NaCl · 36,0–37,0 °C · PSH',
      detail: 'Hipotansif KİBAS’ta %3 Hipertonik Salin (Mannitol değil!), TIC (Plt ≥ 100.000, Fib ≥ 1,5–2), PSH otonomik fırtına & geç hipopitüitarizm!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Primer vs Sekonder Beyin Hasarı & Monro-Kellie Kırılması: Primer darbe (kontüzyon, DAI, aksonal yırtılma) kaza anında gerçekleşir ve geri döndürülemez; ancak sağkalımı belirleyen asıl süreç otoregülasyonun bozulduğu travmatik beyinde gelişen sekonder hasardır (hipotansiyon, hipoksi, anemi, hiperglisemi, ateş, koagülopati ve kontüzyonların ilk 24–72 saatte büyümesi — “blossoming”).',
    'SAFE-TBI, CRASH-1, CRASH-3 & TRAIN/HEMOTION (2024) Kanıt Devrimi: SAFE-TBI %4 Albüminin hipo-ozmolar yapısıyla beyin ödemini ve mortaliteyi artırdığını; CRASH-1 yüksek doz steroidlerin (beyin tümörünün aksine!) TBH’de mortaliteyi yükselttiğini; CRASH-3 hafif-orta TBH’de ilk 3 saatte IV TXA’nın kanama mortalitesini azalttığını; TRAIN (JAMA 2024) ve HEMOTION (NEJM 2024) ise hasarlı beynin anemiye duyarlılığı nedeniyle Hb ≥ 9 g/dL hedefinin genel YBÜ’deki Hb 7 eşiğinden üstün nörolojik koruma sağladığını göstermiştir.',
    'Travma Kaynaklı Koagülopati (TIC) & “İkinci Darbe” (Second Hit): Hasarlı beyin parankiminden dolaşıma salınan yoğun doku faktörü ve endotelyal glikokaliks yıkımı hızla tüketim koagülopatisi ve hiperfibrinoliz oluşturur. Eşlik eden uzun kemik/pelvis kırıklarına akut ağır TBH sırasında yapılan uzun definitif cerrahiler kanama, hipotansiyon ve yağ embolisiyle ölümcül “ikinci darbe” yaratır.',
    'TBH’nin Sistemik Etkileri & Kronik Sekeller: Akut dönemde katekolamin fırtınası Nörojenik Pulmoner Ödem (NPE)/ARDS ve stres kardiyomiyopatisine; hipotalamo-hipofizer hasar Santral DI, SIADH veya CSW’ye yol açar. Subakut/kronik dönemde ise Paroksismal Sempatik Hiperaktivite (PSH), post-travmatik epilepsi, kemik defekti (kranioplasti öncesi), VP şant, spastisite ve geç hipopitüitarizm gelişir.',
  ],
  severityClassification: {
    title: 'TBH Şiddet Sınıflaması ve Ekstrakraniyal / Elektif Cerrahi Triyajı',
    rows: [
      {
        stage: 'Hafif TBH (GKS 13–15 · Kommosyon / Normal BT)',
        criteria:
          'Bilinç kaybı < 30 dk, normal BT (antikoagülan kullananlarda gecikmiş kanama riski göz ardı edilmez!).',
        anestheticImplication:
          'Elektif cerrahi mümkünse baş ağrısı, vestibüler/otonomik semptomlar düzelene dek 2–4 hafta ertelenir. Acil cerrahide normotansiyon, normokapni ve antikoagülan/kanama kontrolü ile ilerlenir.',
      },
      {
        stage: 'Orta TBH (GKS 9–12 · Serebral Kontüzyon / DAI / Takipteki Küçük Hematom)',
        criteria:
          'İlk 24–72 saatte kontüzyon büyümesi (“blossoming”), ödem artışı ve ani GKS düşüşü riski yüksek.',
        anestheticImplication:
          'TÜM ELEKTİF CERRAHİLERİ ERTELE! Acil ekstrakraniyal cerrahide tam KİBAS protokolü (SKB ≥ 100–110, PaCO₂ 35–40, %0,9 NaCl, Propofol TIVA, MILNS, seri post-op BT + Nöro-YBÜ)!',
      },
      {
        stage: 'Ağır TBH (GKS 3–8 · KİB Monitörlü / Refrakter KİBAS / Politravma)',
        criteria:
          'Entübe, KİB/EVD veya PbtO₂ monitörlü, serebral otoregülasyon bozuk, olası TIC ve çoklu organ travması.',
        anestheticImplication:
          'YALNIZCA HAYAT/EKSTREMİTE KURTARICI CERRAHİ (batın/pelvis kanama kontrolü, Hasar Kontrol Ortopedisi — DCO eksternal fiksatör)! Erken uzun kemik çivileme ✕! KİB < 22, CPP 60–70, Hb ≥ 9, Nöro-YBÜ!',
      },
      {
        stage: 'Kronik / Geçirilmiş TBH Sekelli Hasta (Elektif Non-Nöroşirürjik Cerrahi)',
        criteria:
          'Eski ağır TBH sonrası kemik defekti (kranioplasti öncesi), VP şant, post-travmatik epilepsi, PSH, spastisite veya geç hipopitüitarizm.',
        anestheticImplication:
          'Elektif cerrahiye alınabilir: kraniyektomi defektine pozisyon basısı ✕, antiepileptik devam (TOF!), eski hemiparezide Süksinilkolin ✕, PSH ilaçları kesilmez ve sekonder adrenal yetmezlik (stres doz steroid!) taranır!',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'BTF 4e Sekonder Hasar Sıfırlama: Yaşa Özel SKB ≥ 100–110, KİB < 22, CPP 60–70 & Kesin Normokapni!',
      content:
        'Travmatik beyinde tek bir hipotansiyon veya hipoksi atağı sağkalımı dramatik düşürür → 50–69 yaşta SKB ≥ 100 mmHg, 15–49 ve > 70 yaşta SKB ≥ 110 mmHg korunur! KİB monitörü varsa KİB < 22 mmHg ve CPP 60–70 mmHg (agresif > 70 yükseltme ARDS riskini artırır!) hedeflenir; kesin normokapni (PaCO₂ 35–40) uygulanır (profilaktik hiperventilasyon < 30 iskemi yaptığı için MUTLAK ✕!).',
    },
    {
      number: 2,
      title: '4 Büyük Kanıt Kuralı: SAFE-TBI (Albümin ✕), CRASH-1 (Steroid ✕), CRASH-3 (İlk 3 Saat TXA) & TRAIN 2024 (Hb ≥ 9)!',
      content:
        'SAFE-TBI nedeniyle %4 Albümin ve hipotonik sıvılar (%5 Dekstroz, büyük hacimli RL) MUTLAK ✕ → yalnızca izotonik %0,9 NaCl / izoozmolar dengeli kristalloid! CRASH-1 nedeniyle yüksek doz steroid MUTLAK ✕! CRASH-3 gereği hafif-orta TBH’de (reaktif pupiller) ilk 3 saatte IV Traneksamik Asit (1 g + 1 g/8 saat) verilir. TRAIN (JAMA 2024) & HEMOTION (NEJM 2024) gereği akut orta-ağır TBH’de katı Hb 7 yerine liberal Hb ≥ 9 g/dL hedefi nörolojik iyileşmeyi korur!',
    },
    {
      number: 3,
      title: 'Hava Yolu Güvenliği: Aksi Kanıtlanana Kadar İnstabil Servikal Omurga (MILNS) & Kafa Tabanında Nazal Yol ✕!',
      content:
        'Orta-ağır TBH hastalarının %5–10’unda eşlik eden servikal kırık bulunur → ön boyunluk açılarak manuel in-line stabilizasyon (MILNS) altında video laringoskopi ile hızlı ve HT/hipotansiyon piksiz entübasyon yapılır (akut ilk 24–48 saatte Rokuronyum tercih edilir!). Rakun gözü, Battle işareti veya BOS rinore/otoresi varsa nazal entübasyon ve nazogastrik sonda MUTLAK ✕ (intrakraniyal pasaj riski!).',
    },
    {
      number: 4,
      title: 'SIBICC Kademeli KİBAS Kontrolü, Osmoterapi Seçimi (%3 NaCl vs Mannitol) & Aktif Normotermi!',
      content:
        'Kademe 0–1 temelleri: baş 30° yukarı (servikal yaralanmada ters Trendelenburg!), nötr boyun, gevşek boyunluk/ETT bağı, derin Propofol/Midazolam + opioid sedasyonu ve aktif NORMOTERMİ (36,0–37,0 °C — EUROTHERM3235 rutin hipotermi önermez, ancak ateş > 37,5 °C agresif tedavi edilir!). Hipotansif/politravmalı hastada osmoterapide %3 Hipertonik Salin (volüm genişletir!) seçilir; Mannitol (0,25–1 g/kg) yalnızca övolemik/normotansif hastada kullanılır.',
    },
    {
      number: 5,
      title: 'Politravma Zamanlaması (Hasar Kontrol Ortopedisi — DCO) & Travma Kaynaklı Koagülopati (TIC)',
      content:
        'Akut ağır TBH’ye eşlik eden femur/pelvis kırığında uzun süreli erken definitif intramedüller çivileme (“ikinci darbe” → kanama, hipotansiyon, yağ embolisi, KİB piki!) yerine kısa ve hızlı Hasar Kontrol Ortopedisi (DCO — eksternal fiksatör) seçilir! TIC nedeniyle ROTEM/TEG rehberliğinde erken plazma/kriyopresipitat/fibrinojen ve trombositle hedef Trombosit ≥ 100.000/µL, Fibrinojen ≥ 1,5–2 g/L, INR < 1,4 korunur.',
    },
    {
      number: 6,
      title: 'Kronik TBH Sekelleri: Kraniyektomi Defekti, PSH Otonomik Fırtına, Geç Hipopitüitarizm & Süksinilkolin Yasağı!',
      content:
        'Geçirilmiş TBH ile elektif cerrahiye gelen hastada: (1) Kranioplasti öncesi kemik defektine asla pozisyon basısı uygulanmaz; (2) Post-travmatik epilepsi ilaçları kesilmez (TOF!); (3) PSH ilaçları (Propranolol/Klonidin/Gabapentin) sürdürülür; (4) Kronik TBH’de %15–30 oranında geç hipopitüitarizm/sekonder adrenal yetmezlik görülebileceğinden refrakter hipotansiyonda stres doz Hidrokortizon düşünülür; (5) Eski üst motor nöron/hemiparezide (> 48–72 saat) Süksinilkolin MUTLAK ✕!',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Sistolik Kan Basıncı (BTF 4e Yaşa Özel) & CPP',
      direction: 'avoid_swing',
      target: '50–69 Yaş SKB ≥ 100 · 15–49 & > 70 Yaş SKB ≥ 110 mmHg | KİB < 22 · CPP 60–70 mmHg',
      rationale: 'Tek bir hipotansiyon atağı mortaliteyi ikiye katlar; CPP > 70’e agresif zorlama ise ARDS riskini artırır.',
    },
    {
      parameter: 'Oksijenasyon & Ventilasyon (PaCO₂)',
      direction: 'stable',
      target: 'SpO₂ ≥ %94–95 (PaO₂ 80–120 mmHg) · Kesin Normokapni: PaCO₂ 35–40 mmHg',
      rationale: 'Hipoksi ikincil ölümü katlar; profilaktik hiperventilasyon (< 30) serebral vazokonstriksiyon/iskemi yapar (yalnızca akut herniasyonda geçici 28–32!).',
    },
    {
      parameter: 'Hemoglobin (TRAIN 2024 / HEMOTION) & Koagülasyon (TIC)',
      direction: 'stable',
      target: 'Akut Orta-Ağır TBH: Hb ≥ 9 g/dL · Trombosit ≥ 100.000/µL · Fibrinojen ≥ 1,5–2 g/L · INR < 1,4',
      rationale: 'TRAIN (JAMA 2024) akut beyin hasarında Hb ≥ 9 eşiğinin nörolojik sonlanımı iyileştirdiğini göstermiştir; TIC kontüzyon büyümesini hızlandırır.',
    },
    {
      parameter: 'Sıvı, Sodyum, Sıcaklık & Glukoz',
      direction: 'stable',
      target: 'İzotonik %0,9 NaCl (%4 Albümin & %5 Dekstroz ✕!) · Na⁺ 135–145 (KİBAS’ta 145–155) · 36,0–37,0 °C · Glukoz 110–180',
      rationale: 'SAFE-TBI albümini yasaklar; hiponatremi, ateş ve hiper/hipoglisemi sekonder beyin ödemi ve mortaliteyi artırır.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: '%4 Albümin (SAFE-TBI!) & Hipotonik Sıvılar (%5 Dekstroz, %0,45 NaCl, Büyük Hacimli RL)',
        detail: 'SAFE-TBI çalışmasında %4 Albümin TBH mortalitesini anlamlı artırmıştır; hipotonik sıvılar doğrudan serebral ödem ve KİBAS’ı derinleştirir!',
        alternative: 'İzotonik %0,9 NaCl veya izoozmolar dengeli kristalloid + gerektiğinde kan ürünleri',
      },
      {
        agent: 'Yüksek Doz Kortikosteroidler (Metilprednizolon / Deksametazon — CRASH-1!)',
        detail: 'Beyin tümörü vazojenik ödeminin aksine akut TBH’de mortaliteyi belirgin olarak artırır (10.008 hastalık CRASH-1)!',
        alternative: 'Osmoterapi (%3 Hipertonik Salin / Mannitol) ve SIBICC kademeli KİB protokolü (yalnızca kronik TBH geç adrenal yetmezliğinde replasman!)',
      },
      {
        agent: 'N₂O (Pnömosefali / Pnömotoraks!), Yüksek Doz İnhalasyon (> 1 MAC) & Sodyum Nitroprusid',
        detail: 'N₂O travmatik pnömosefaliyi tansiyon pnömosefalisine dönüştürür; yüksek MAC volatil ve Nitroprusid serebral vazodilatasyonla KİB’i yükseltir!',
        alternative: 'Propofol TIVA + Fentanil/Remifentanil (veya hemodinami çok kırılgan politravmada düşük doz Ketamin/Etomidat + Noradrenalin!)',
      },
      {
        agent: 'Eski TBH Hemiparezisinde (> 48–72 Saat) Süksinilkolin & Kafa Tabanı Kırığında Nazal ETT / NG',
        detail: 'Eski üst motor nöron lezyonunda Süksinilkolin hiperkalemik arrest; kafa tabanı kırığında nazal kateter intrakraniyal pasaj yapar!',
        alternative: 'Rokuronyum (kantitatif TOF!) ve oral video laringoskopi / orogastrik sonda',
      },
    ],
    caution: [
      {
        agent: 'Ketamin (Akut TBH’de Güncel Kanıtlar vs Klasik Yasak)',
        detail: 'Kontrollü mekanik ventilasyon (normokapni!) ve GABAerjik sedasyon (Propofol/Midazolam) eşliğinde Ketaminin KİB’i artırmadığı ve politravmada CPP’yi koruduğu gösterilmiştir; ancak spontan soluyan hastada tek başına kullanılmamalıdır!',
        alternative: 'Hemodinamik açıdan stabil hastada Propofol TIVA; şoktaki politravma indüksiyonunda kontrollü ventilasyon + Noradrenalinle Ketamin/Etomidat',
      },
      {
        agent: 'Mannitol (Politravma / Hipovolemik TBH Hastasında)',
        detail: 'Ozmotik diürezle hipovolemi ve hipotansiyon yaparak CPP’yi tehlikeli biçimde düşürebilir!',
        alternative: 'Politravma veya sınırda tansiyonda ilk tercih %3 Hipertonik Salin (serum Na⁺ < 155–160 takibiyle!)',
      },
      {
        agent: 'Uzun Süreli Yüksek Doz Propofol İnfüzyonu (> 4 mg/kg/saat · > 48 Saat)',
        detail: 'Ağır TBH’de yüksek doz katekolaminle birlikte Propofol İnfüzyon Sendromu (PRIS — laktik asidoz, rabdomiyoliz, Brugada paterni, kardiyak arrest!) riski artar!',
        alternative: '≤ 4 mg/kg/saat sınırı, günlük CK/laktat/trigliserid takibi ve gerekirse Midazolam’a geçiş',
      },
    ],
    preferred: [
      {
        agent: 'Propofol TIVA + Remifentanil/Fentanil + Rokuronyum (Sugammadeks) + Noradrenalin',
        detail: 'CMRO₂ ve KİB’i düşürür, otoregülasyonu bozmaz, Noradrenalinle CPP 60–70 mmHg’yi kesin korur ve hızlı nörolojik değerlendirmeye izin verir.',
      },
      {
        agent: '%3 Hipertonik Salin (Politravma KİBAS Osmoterapisi) & IV Traneksamik Asit (CRASH-3 İlk 3 Saat)',
        detail: '%3 NaCl hipotansiyon yapmadan KİB’i düşürür; TXA hafif-orta TBH’de erken kanama mortalitesini azaltır.',
      },
      {
        agent: 'Propranolol + Deksmedetomidin / Klonidin + Gabapentin (PSH Otonomik Fırtına)',
        detail: 'Paroksismal sempatik hiperaktiviteyi güvenli biçimde baskılayarak ateş, taşikardi ve hipermetabolizmayı kontrol altına alır.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Antiepileptikler (Levetirasetam — Erken 7 Gün Profilaksi veya Kronik Post-Travmatik Epilepsi)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI KESİNLİKLE DEVAM (ORAL ALAMAZSA IV)',
        timing: 'Zamanında verilir (BTF: ağır TBH’de ilk 7 gün erken nöbet profilaksisi)',
        rationale: 'Perioperatif nöbet KİB ve CMRO₂ patlamasıyla ikincil beyin hasarı oluşturur.',
      },
      {
        drugClass: 'PSH (Otonomik Fırtına) İlaçları (Propranolol, Klonidin, Gabapentin, Baklofen)',
        action: 'continue',
        actionLabel: 'KESİLMEZ (ANİ KESİMDE ŞİDDETLİ REBOUND OTONOMİK FIRTINA / SPASTİSİTE!)',
        timing: 'Sabah devam (intratekal Baklofen pompası varsa rezervuar ve çalışması teyit edilir!)',
        rationale: 'Ani kesim hipertermi, taşikardi, rabdomiyoliz ve KİB piki tetikler.',
      },
      {
        drugClass: 'Kronik TBH Geç Hipopitüitarizm Replasmanları (Hidrokortizon, Levotiroksin, Desmopressin)',
        action: 'stress_dose',
        actionLabel: 'DEVAM + SEKONDER ADRENAL YETMEZLİKTE STRES DOZ HİDROKORTİZON!',
        timing: 'İndüksiyonda IV 50–100 mg Hidrokortizon (yalnızca kanıtlanmış kronik hipopitüitarizmde; akut TBH’de yüksek doz steroid ✕!)',
        rationale: 'Kronik TBH’de gizli hipokortizolizm dirençli perioperatif hipotansiyon ve hiponatremi yapar.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Orta-Ağır TBH (< 2–4 Hafta), KİB > 20–22 mmHg, Kontüzyon Büyümesi veya Stabil Olmayan Politravma',
      decision: 'defer',
      decisionLabel: 'TÜM ELEKTİF & ERKEN DEFİNİTİF UZUN KEMİK CERRAHİLERİNİ ERTELE (YALNIZCA HAYAT KURTARICI / DCO!)',
      detail: 'Kanama, hipotansiyon ve yağ embolisi “ikinci darbe” ile kalıcı nörolojik yıkım yaratır; ortopedide eksternal fiksatör (DCO) seçilir.',
    },
    {
      condition: 'Düzeltilmemiş TIC (Trombosit < 100.000, Fibrinojen < 1,5, INR > 1,4) veya Antikoagülan Etkisi',
      decision: 'defer',
      decisionLabel: 'ACİL CERRAHİ ÖNCESİ EŞ ZAMANLI ROTEM/TEG + 4F-PCC / TROMBOSİT / FİBRİNOJEN REVERSAL',
      detail: 'Koagülopati düzeltilmeden yapılan her girişim intrakraniyal kanamayı ve kontüzyonları hızla büyütür.',
    },
    {
      condition: 'Stabil Kronik / Geçirilmiş TBH Sekeli (KİB Normal · Epilepsi & PSH Kontrollü · Endokrin Değerlendirilmiş)',
      decision: 'proceed',
      decisionLabel: 'KEMİK DEFEKTİ / ŞANT KORUMASI, AED DEVAMI & ESKİ HEMİPAREZİDE Sch YASAĞIYLA DEVAM',
      detail: 'Nörolojik bazal belgelenip standart güvenli anestezi ilkeleriyle ilerlenir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Akut TBH’de seri GKS, pupil reaksiyonu, fokal motor muayene, kafa tabanı kırığı bulguları (rakun gözü/Battle/rinore), servikal omurga durumu, son Beyin BT (kontüzyon/ödem/şift/bazal sisternler) ve mevcut KİB/EVD değeri incelenir.',
        'Kronik TBH’de kraniyektomi kemik defekti, VP şant, nöbet/PSH ilaçları, spastisite/kontraktür (pozisyon!), trakeostomi/hava yolu darlığı öyküsü ve geç hipopitüitarizm semptomları değerlendirilir.',
      ],
      diagnosticsAndLabs: [
        'Akut TBH’de seri Beyin BT, servikal BT, Hb/Hkt (TRAIN 2024 hedef Hb ≥ 9!), ROTEM/TEG + INR/aPTT/Fibrinojen/Trombosit, serum Na⁺/ozmolalite, AKG, laktat ve kan grubu/cross-match (MTP hazır!).',
        'Kronik TBH’de elektrolitler, antiepileptik düzeyi (eski kuşaksa) ve şüphede sabah kortizol/TSH-sT4.',
      ],
      optimizationAndConsults: [
        'Nöroşirürji, Travma Cerrahisi ve Ortopedi ile “Hasar Kontrol (DCO) vs Definitif Cerrahi” kararı, KİB/CPP sınırları, EVD drenaj yüksekliği ve post-op Nöro-YBÜ yatağı ameliyat öncesi netleştirilir.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Akut TBH’de Propofol TIVA + Fentanil/Remifentanil + Rokuronyum (N₂O, yüksek MAC volatil ve Nitroprusid ✕!) standarttır; şoktaki politravmada kontrollü ventilasyon + Noradrenalinle düşük doz Ketamin/Etomidat kullanılabilir. Akut KİBAS’ta nöroaksiyel MUTLAK ✕ (kronik stabil TBH’de kitle/KİBAS yoksa bireyselleştirilir).',
      ],
      monitoringAndAccess: [
        'İnvaziv Arter Hattı (tragus/Foramen Monro seviyesinde sıfırlanmış — gerçek CPP için!), mevcutsa sürekli KİB/EVD dalga formu ve CPP (MAP − KİB = 60–70!), santral ven/geniş 2×14–16G damar yolu, idrar sondası (DI poliüri takibi!), özofageal ısı probu, seri AKG/Hb/ROTEM ve kantitatif TOF!',
      ],
      airwayManagement: [
        'Akut travmada MILNS + video laringoskopi (ön boyunluk çıkarılıp entübasyon sonrası tekrar takılır); kafa tabanı kırığında nazal ETT ve NG MUTLAK ✕! Entübasyon sırasında hem SKB < 100–110 hipotansiyonu hem KİB sıçratan hipertansif pik/öksürük önlenir.',
      ],
      inductionAndMaintenance: [
        'Noradrenalin infüzyonu hazırda başlanır; BTF yaşa özel SKB ≥ 100–110 ve CPP 60–70 mmHg kesintisiz korunur. Akut TBH’de Hb < 9 g/dL’ye düşerse eritrosit süspansiyonu (TRAIN 2024!), TIC varsa ROTEM rehberliğinde kriyopresipitat/fibrinojen/trombosit/TDP verilir.',
      ],
      ventilationFluidPosition: [
        'Akciğer koruyucu Vt 6–8 mL/kg + kesin PaCO₂ 35–40 mmHg (permisif hiperkapni ✕, profilaktik hipokapni < 30 ✕!), orta PEEP (5–10; venöz dönüş/KİB izlenerek), baş 30° ters Trendelenburg + nötr boyun, yalnızca izotonik %0,9 NaCl (%4 Albümin & %5 Dekstroz ✕!), aktif normotermi (36,0–37,0 °C) ve glukoz 110–180 mg/dL!',
      ],
      emergenceAndExtubation: [
        'Akut orta-ağır TBH hastaları ameliyat sonrası ENTÜBE ve sedatize olarak doğrudan Nöro-YBÜ’ye transfer edilir (EVD transfer sırasında klemplenir veya tam tragus seviyesinde tutulur!). Stabil hafif/kronik TBH’de öksürüksüz ekstübasyon + anında nörolojik muayene yapılır.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Orta-ağır TBH ve ekstrakraniyal politravma cerrahisi sonrası Nöro-YBÜ’de sürekli KİB/CPP, saatlik pupil/GKS, seri Na⁺/Hb/koagülasyon ve erken kontrol Beyin BT (sessiz kontüzyon büyümesi!) izlemi şarttır.',
      ],
      analgesiaStrategy: [
        'Parasetamol + kısa etkili titre opioid (Fentanil/Remifentanil — nörolojik pencereye izin verir; NSAİİ’ler intrakraniyal kanama riskiyle akut TBH’de ✕!).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Antiepileptikler, PSH ilaçları ve kronik hormon replasmanları sürdürülür; post-op poliüri (> 250–300 mL/saat + hipernatremi → Santral DI!), ani hiponatremi (SIADH vs CSW) veya ateş/taşikardi/distoni atakları (PSH vs sepsis!) hızla tanınır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'tbi-systemic-complications-guide',
      title: 'TBH’nin Üç Sistemik Tuzağı: PSH (Otonomik Fırtına), NPE/ARDS Ventilasyonu & DI vs SIADH / CSW',
      badge: 'Sistemik TBH & YBÜ',
      tone: 'indigo',
      items: [
        'Paroksismal Sempatik Hiperaktivite (PSH — “Otonomik Fırtına”): Orta-ağır TBH’nin %10–30’unda görülen epizodik ateş, taşikardi (> 130), hipertansiyon, takipne, aşırı terleme ve ekstansör distoni ataklarıdır. Malign hipertermi, sepsis veya yetersiz anesteziyle sık karışır (EtCO₂ patlaması ve sert masseter spazmı yoktur!) → tedavi: tetikleyici uyaranı azaltma + Propranolol + Deksmedetomidin/Klonidin + Gabapentin + Morfin.',
        'Nörojenik Pulmoner Ödem (NPE) / ARDS Dengesi: Akciğer koruyucu düşük tidal volüm (6 mL/kg) uygulanır ancak permisif hiperkapniye ASLA izin verilmez (solunum hızı artırılarak PaCO₂ 35–40 korunur!); PEEP 5–12 cmH₂O genellikle KİB’i klinik olarak yükseltmez ancak her artışta KİB/CPP trendi izlenir ve prone pozisyon refrakter KİBAS’ta dikkatle değerlendirilir.',
        'Su-Sodyum & Endokrin Bozuklukları: (1) Akut Santral DI: > 250–300 mL/saat dilüe idrar + hızla yükselen Na⁺ → sıvı replasmanı + IV/SC Desmopressin (1–2 µg); (2) Hiponatremi: SIADH (övolemik — sıvı kısıtlaması/%3 NaCl) vs CSW (hipovolemik — izotonik/%3 NaCl volüm replasmanı!); (3) Kronik TBH’de geç hipopitüitarizm (%15–30) → açıklanamayan hipotansiyonda IV Hidrokortizon!',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Ekstrakraniyal Cerrahi Sırasında Akut KİBAS / Herniasyon (KİB > 22 · Anizokori) veya Politravma Hipotansiyon Krizi',
    subtitle: 'SIBICC Kademe 1–3 Acil Kurtarma & Cerrahiyi Hasar Kontrole (DCO) Çevirme — İlk 60 Saniye',
    triggers: [
      'İntraoperatif kanama/hipotansiyon (SKB < 100), hipoksi, hiperkapni, baş aşağı pozisyon veya sıkı boyunluk/venöz obstrüksiyon',
      'Uzun süreli ortopedik çivileme sırasında yağ embolisi + hipotansiyon (“ikinci darbe”)',
      'Sessiz intrakraniyal hematom / kontüzyon büyümesi (“blossoming”) veya EVD tıkanması',
    ],
    recognition: [
      'KİB > 22–25 mmHg’de inatçı yükseliş (> 5 dk), CPP < 60 mmHg düşüşü, ani yeni anizokori / sabit dilate pupil veya Cushing triadı (hipertansiyon + bradikardi)!',
    ],
    immediateSteps: [
      '1. MEKANİK & FİZYOLOJİK KURTARMA (İLK 30 SN): Cerrahi ekibe anında bildir (ortopedik/elektif işlemi DCO’ya çevir!), masayı 30° TERS TRENDELENBURG yap, boyunluğu/ETT bağını gevşet, FiO₂ 1,0 ver ve EVD varsa açık/tıkanmamış olduğunu kontrol et (5–10 mL BOS drenajı)!',
      '2. OSMOTERAPİ, GEÇİCİ HİPERVENTİLASYON & CPP RESTORASYONU: Derin Propofol/Fentanil bolusu + Rokuronyum ver; aktif herniasyonda geçici olarak PaCO₂ 28–32 mmHg’ye çek; hemen IV %3 Hipertonik Salin (3–5 mL/kg — politravmada ilk tercih!) veya övolemikse Mannitol (0,5–1 g/kg) uygula; Noradrenalinle SKB ≥ 110 ve CPP 60–70 mmHg’yi (ve Hb < 9 ise kan transfüzyonunu!) sağla!',
      '3. ACİL BEYİN BT & NÖROŞİRÜRJİ: Hızlı hasar kontrol kapatması sonrası hastayı entübe-sedatize halde doğrudan ACİL BEYİN BT’ye al (yeni hematom/kontüzyon büyümesi veya dekompresif kraniyektomi endikasyonu için Nöroşirürjiyi aktive et!).',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=hypotension',
    portalEmergencyLabel: 'Perioperatif Hipotansiyon & Perfüzyon Kriz Protokolünü Aç',
  },
  quickChecklist: [
    'BTF 4e yaşa özel SKB (≥ 100–110), KİB < 22, CPP 60–70, SpO₂ ≥ %94–95 ve kesin PaCO₂ 35–40 mmHg (profilaktik hiperventilasyon ✕!) hedeflendi',
    'SAFE-TBI (%4 Albümin ✕!), CRASH-1 (yüksek doz steroid ✕!) ve hipotonik sıvı yasağı uygulandı; CRASH-3 (ilk 3 saat TXA) ve TRAIN 2024 (Hb ≥ 9 g/dL!) değerlendirildi',
    'İnstabil servikal omurga (MILNS + video laringoskopi) ve kafa tabanı kırığında nazal ETT/NG yasağı sağlandı',
    'Ağır TBH + uzun kemik kırığında erken definitif çivileme yerine Hasar Kontrol Ortopedisi (DCO) ve TIC (Plt ≥ 100.000, Fib ≥ 1,5–2) yönetimi planlandı',
    'Aktif normotermi (36,0–37,0 °C), Propofol TIVA (N₂O ✕), glukoz 110–180, PSH/DI-SIADH takibi ve kronik TBH’de kemik defekti + Sch yasağı uygulandı',
  ],
  contextualLinks: [
    {
      label: 'İntrakraniyal Epidural Hematom — EDH (Lusid İnterval & Fokal Hematom Yönetimi)',
      href: '#arac=comorbidities&sub=epidural-hematoma',
      badge: 'Nöroloji',
    },
    {
      label: 'Subdural Hematom — Akut & Kronik SDH (DEX-CSDH, MMA Embolizasyon & Mount Fuji)',
      href: '#arac=comorbidities&sub=subdural-hematoma',
      badge: 'Nöroloji',
    },
    {
      label: 'İntraparankimal Hemoraji — İPH / İKH (Antikoagülan Reversal & PATCH)',
      href: '#arac=comorbidities&sub=intraparenchymal-hemorrhage',
      badge: 'Nöroloji',
    },
    {
      label: 'Spinal Kord Yaralanması — SCI (Çoklu Travma, Servikal MILS, Nörojenik Şok & MAP 85–90)',
      href: '#arac=comorbidities&sub=spinal-cord-injury',
      badge: 'Nöroloji',
    },
    {
      label: 'Beyin Ölümü ve Organ Donörü Yönetimi (Ağır Refrakter TBH Sonrası Donör Bakımı)',
      href: '#arac=comorbidities&sub=brain-death-organ-donation',
      badge: 'Nöroloji',
    },
    {
      label: 'Masif Transfüzyon Protokolü — MTP (Politravma & Travma Kaynaklı Koagülopati)',
      href: '#arac=emergencies&sub=mtp',
      badge: 'Acil Kriz',
    },
    {
      label: 'Perioperatif Hipotansiyon Acil Protokolü (Sekonder Beyin Hasarını Önleme)',
      href: '#arac=emergencies&sub=hypotension',
      badge: 'Acil Kriz',
    },
    {
      label: 'Sodyum & Hipertonik Salin Protokolü (%3 NaCl Osmoterapi & DI/SIADH/CSW)',
      href: '#tedavi=sodium',
      badge: 'İlaç',
    },
    {
      label: 'Noradrenalin Protokolü (BTF SKB ≥ 100–110 & CPP 60–70 Koruması)',
      href: '#tedavi=norepinephrine',
      badge: 'İlaç',
    },
    {
      label: 'Propofol Protokolü (KİB Kontrollü TIVA & PRIS Sınırları)',
      href: '#tedavi=propofol',
      badge: 'İlaç',
    },
    {
      label: 'Traneksamik Asit — TXA Protokolü (CRASH-3 İlk 3 Saat Kafa Travması)',
      href: '#tedavi=tranexamic-acid',
      badge: 'İlaç',
    },
    {
      label: 'Rokuronyum Protokolü (MILNS + Süksinilkolinsiz Travma Entübasyonu)',
      href: '#tedavi=rocuronium',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Carney N, Totten AM, O’Reilly C, et al. Guidelines for the Management of Severe Traumatic Brain Injury, 4th Edition (Updated 2020 — Brain Trauma Foundation) & Hawryluk GWJ, et al. SIBICC Consensus Management Algorithm. Intensive Care Med. 2019;45:1783–1794.',
      type: 'guideline',
      note: 'Yaşa özel SKB (≥ 100–110), KİB < 22, CPP 60–70, kademeli SIBICC KİBAS algoritması, profilaktik hiperventilasyon yasağı ve dekompresif kraniyektomi.',
    },
    {
      citation:
        'Taccone FS, Rynkowski CB, Møller K, et al. (TRAIN Trial). JAMA. 2024;332(19):1623–1633 & Turgeon AF, Fergusson DA, Clayton L, et al. (HEMOTION Trial). N Engl J Med. 2024;391(8):722–735.',
      type: 'trial',
      note: 'Akut orta-ağır beyin hasarında liberal eritrosit transfüzyon stratejisinin (Hb ≥ 9 g/dL vs 7 g/dL) 180 günlük nörolojik sonlanım üzerine etkisi.',
    },
    {
      citation:
        'SAFE Study Investigators (N Engl J Med 2007 — SAFE-TBI), CRASH-1 Trial (Lancet 2004), CRASH-3 Trial (Lancet 2019), EUROTHERM3235 (N Engl J Med 2015) & Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.).',
      type: 'textbook',
      note: '%4 Albümin ve yüksek doz steroid yasakları, ilk 3 saat IV TXA, aktif normotermi, politravma DCO zamanlaması, PSH ve kronik TBH sekelleri.',
    },
  ],
};
