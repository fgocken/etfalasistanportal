import { ComorbidityDefinition } from '../../types/comorbidities';

export const dresslerSyndrome: ComorbidityDefinition = {
  id: 'dressler-syndrome',
  name: 'Dressler Sendromu (Post-Mİ Sendromu) ve Post-Kardiyak Hasar Sendromu (PCIS)',
  englishName:
    'Dressler Syndrome (Post-Myocardial Infarction Syndrome) & Post-Cardiac Injury Syndrome (PCIS / Post-Pericardiotomy Syndrome) — Recent MI & DAPT Window, Absolute Non-Aspirin NSAID Contraindication (Free-Wall Rupture), High-Dose Aspirin + Colchicine (COPPS), Pleural Effusion & Hemopericardium Risk',
  shortCode: 'Dressler Sendromu (PCIS)',
  category: 'kardiyovaskuler',
  categoryName: 'Kardiyovasküler Sistem',
  secondaryCategories: ['solunum', 'romatolojik_immunolojik'],
  isOrphan: false,
  aliases: [
    'Dressler Sendromu',
    'Dressler Syndrome',
    'Post-Mİ Sendromu',
    'Post-MI Syndrome',
    'Post-Miyokart Enfarktüsü Sendromu',
    'Post-Kardiyak Hasar Sendromu',
    'Post-Cardiac Injury Syndrome',
    'PCIS',
    'Post-Perikardiyotomi Sendromu',
    'PPS',
    'Epistenokardiyak Perikardit',
    'Geç Post-Mİ Perikarditi',
    'Serbest Duvar Rüptürü',
    'COPPS',
    'COPPS-2',
  ],
  tags: [
    { label: 'Üçlü Risk: Yakın Mİ (< 60 Gün) + Aktif Perikardit/Plevral Efüzyon + DAPT (Stent Trombozu)!', tone: 'rose' },
    { label: 'Non-Aspirin NSAİİ (İbuprofen/Ketorolak) & Erken Steroid ✕ (Mİ Skar İncelmesi → Rüptür!)', tone: 'amber' },
    { label: '1. Basamak: Yüksek Doz Aspirin + Kolşisin (COPPS) + PPI · Antikoagülan = Hemoperikardiyum!', tone: 'indigo' },
    { label: 'Re-İnfarkt / Stent Trombozu & Subakut Rüptürü Dışla! · Pre-Op TTE + Plevral USG Şart', tone: 'sky' },
  ],
  evidenceLevel: 'guideline_rct',
  evidenceLabel:
    'ESC Perikardit Kılavuzları (2015 / 2025) · COPPS & COPPS-2 (Kolşisin) · AHA/ACC 2024 & ESC 2022 NCS · Stoelting’s 8e',
  summary:
    'Dressler Sendromu (Post-Miyokart Enfarktüsü Sendromu), akut miyokart enfarktüsü (Mİ) sonrası tipik olarak 2–6 hafta (bazen 3 aya dek) içinde gelişen immün aracılı geç perikardit, plörit/plevral efüzyon, ateş ve yüksek CRP tablosudur; günümüzde daha geniş şemsiye olan Post-Kardiyak Hasar Sendromu’nun (PCIS: post-perikardiyotomi [CABG/kapak sonrası %10–40], kateter ablasyonu, PKG veya kalp pili/ICD lead hasarı sonrası) klasik prototipidir. Primer PKG çağında klasik Dressler sıklığı < %1’e inse de ameliyathanede karşılaşıldığında benzersiz bir ÜÇLÜ PERİOPERATİF RİSK taşır: (1) Hasta neredeyse her zaman akut Mİ / koroner stent sonrası en yüksek MACE penceresindedir (< 60 gün → elektif non-kardiyak cerrahi MUTLAK ERTELENİR!); (2) İkili antiplatelet (DAPT: Aspirin + P2Y₁₂) kesilirse akut koroner stent trombozu gelişir, buna karşın tam doz antikoagülasyon/heparin inflamasyonlu perikard içine kanatarak ölümcül hemoperikardiyum ve tamponad yapar; (3) İdiyopatik perikarditten KESİN FARKLI OLARAK, post-Mİ Dressler hastasında İbuprofen, Ketorolak, Diklofenak, Tenoksikam gibi non-Aspirin NSAİİ’ler ve erken kortikosteroidler enfarkt skar iyileşmesini bozup SOL VENTRİKÜL SERBEST DUVAR RÜPTÜRÜ riskini artırdığından KESİNLİKLE YASAKTIR — tek güvenli antiinflamatuvar rejim Yüksek Doz Aspirin + Kolşisin (COPPS / COPPS-2) + PPI’dir! Ayrıca eşlik eden sol/bilateral plevral efüzyon, plöritik splinting ve geç konstriktif perikardit (%2–5) açısından pre-op yatak başı TTE + plevral USG zorunludur.',
  redFlagBanner: {
    title: 'DRESSLER SENDROMU 5 MUTLAK GÜVENLİK KURALI — NON-ASPİRİN NSAİİ YASAĞI, YAKIN Mİ ERTELEME, DAPT/HEMOPERİKARDİYUM DENGESİ VE RÜPTÜR DIŞLAMASI',
    message:
      '1) POST-Mİ DRESSLER SENDROMUNDA İBUPROFEN, KETOROLAK, DİKLOFENAK, İNDOMETAZİN, TENOKSİKAM VE ERKEN KORTİKOSTEROİDLER ENFARKT SKAR İYİLEŞMESİNİ BOZUP SOL VENTRİKÜL SERBEST DUVAR RÜPTÜRÜ VE ANEVRİZMA YAPAR — KESİNLİKLE YASAKTIR! TEDAVİ YALNIZCA YÜKSEK DOZ ASPİRİN + KOLŞİSİN + PPI’DİR! 2) DRESSLER HASTASI YAKIN DÖNEM Mİ (< 60 GÜN) VE YENİ STENT PENCERESİNDEDİR: ELEKTİF NON-KARDİYAK CERRAHİ EN AZ 60 GÜN (STENT/AKS TİPİNE GÖRE 3–6+ AY) VE PERİKARDİT TAM DÜZELENE DEK MUTLAK ERTELENİR! 3) GÖĞÜS AĞRISINI KÖRLEMESİNE DRESSLER SANIP AKUT STENT TROMBOZUNU (RE-Mİ), SUBAKUT SERBEST DUVAR RÜPTÜRÜNÜ (HEMOPERİKARDİYUM) VEYA PULMONER EMBOLİYİ ASLA ATLAMA! 4) DAPT’İ (ASPİRİN + P2Y₁₂) PLANSIZ KESME (ÖLÜMCÜL STENT TROMBOZU!), ANCAK TAM DOZ ANTİKOAGÜLASYON/TROMBOLİTİK DE PERİKARD İÇİNE KANATIP TAMPONAD YAPAR! 5) ACİL CERRAHİ ÖNCESİ MUTLAKA YATAK BAŞI TTE (LVEF + EFÜZYON/TAMPONAD + MEKANİK KOMPLİKASYON) VE PLEVRAL USG YAP!',
  },
  cockpitHighlights: [
    {
      label: 'İlaç Kırmızı Çizgisi',
      value: 'NSAİİ ✕ · Erken Steroid ✕',
      detail: 'İbuprofen/Ketorolak/Steroid Mİ skarını inceltip LV serbest duvar rüptürü yapar! Yalnızca Aspirin + Kolşisin + PPI!',
      tone: 'rose',
    },
    {
      label: 'Zamanlama & Erteleme',
      value: 'Post-Mİ < 60 Gün → ERTELE!',
      detail: 'Dressler 2–6. haftada çıkar = en yüksek perioperatif re-Mİ/MACE penceresi! Elektif cerrahi ≥ 60 gün + CRP/EKO normal.',
      tone: 'amber',
    },
    {
      label: 'DAPT vs Hemoperikardiyum',
      value: 'Aspirin Devam · Antikoag. ✕',
      detail: 'Aspirin hem stenti korur hem Dressler’i tedavi eder! P2Y₁₂’yi < 30 gün asla kesme; gereksiz Heparin/DOAK = tamponad!',
      tone: 'indigo',
    },
    {
      label: 'Plevra & Konstriksiyon',
      value: 'Plevral Efüzyon + %2–5 CP',
      detail: 'Sol/bilateral eksüdatif plevral efüzyon (PPC riski!) + geç konstriktif perikardit riski → pre-op TTE + plevral USG!',
      tone: 'sky',
    },
  ],
  pathophysiologyPoints: [
    'Otoimmün İmmün-Kompleks Patogenezi (Gecikmiş Başlangıç Neden 2–6 Hafta?): Transmural Mİ, kardiyak cerrahi (perikardiyotomi) veya kateter/lead travması sonrası hasarlı miyositlerden salınan antijenler ile perikard kesesindeki az miktarda kan birleşerek anti-miyokardiyal / anti-sarkolemmal antikor oluşumunu tetikler. İmmün komplekslerin perikard ve plevrada birikmesi 2–6 hafta (bazen 3 aya dek) sürer — bu nedenle ateş, plöritik göğüs ağrısı, yüksek CRP/ESH, lökositoz, bazen eozinofili ve eşlik eden plevral efüzyonla sistemik bir serozit tablosu oluşur.',
    'Erken Post-Mİ (Epistenokardiyak) Perikardit vs Dressler Sendromu Farkı: İlk 1–7 günde gelişen erken post-Mİ perikarditi doğrudan transmural nekrozun üzerindeki perikardın lokal temasına bağlıdır, genellikle hafif ve kendini sınırlayıcıdır. Dressler Sendromu ise 2–6 hafta sonra gelişir, otoimmündür, sistemik ateş + belirgin plevral efüzyon + yüksek nüks eğilimi gösterir ve geç konstriktif perikardit (%2–5) riski taşır.',
    'Non-Aspirin NSAİİ ve Kortikosteroidler Neden Serbest Duvar Rüptürü Yapar?: Akut Mİ sonrası ilk 4–8 haftada nekrotik miyokart dokusu makrofaj temizliği ve kollajen birikimiyle sağlam skar dokusuna dönüşür. İbuprofen, Ketorolak, Diklofenak, İndometazin gibi non-Aspirin NSAİİ’ler ve erken kortikosteroidler kollajen sentezini ve skar yeniden şekillenmesini inhibe ederek enfarkt bölgesini inceltir; bunun sonucu ölümcül sol ventrikül serbest duvar rüptürü, psödoanevrizma ve kalp yetmezliği riski artar!',
    'Üçlü Hemodinamik & Solunumsal Kırılganlık: Dressler hastasında ameliyat masasında üç patoloji aynı anda aktif olabilir: (1) İskemik miyokart hasarı (azalmış LVEF, bölgesel duvar hareket kusuru, rezidüel koroner darlık, malign aritmi riski), (2) Perikardiyal efüzyon / gizli tamponad (özellikle antikoagülan verildiyse hemorajik!), (3) Sol/bilateral eksüdatif plevral efüzyon ve plöritik ağrıya bağlı restriktif akciğer mekaniği (bazal atelektazi + hipoksemi).',
    'PCIS Tanı Kriterleri (ESC — 5 Kriterden En Az 2’si): (1) Alternatif nedeni olmayan ateş, (2) Perikarditik veya plöritik göğüs ağrısı, (3) Perikardiyal veya plevral sürtünme sesi (frotman), (4) Perikardiyal efüzyon, (5) Yüksek CRP ile birlikte plevral efüzyon (kardiyak hasar öyküsü şarttır!).',
  ],
  severityClassification: {
    title: 'Post-Kardiyak Hasar / Dressler Klinik Fenotipleri ve Perioperatif Yaklaşım',
    rows: [
      {
        stage: 'Erken Post-Mİ (Epistenokardiyak) Perikardit (İlk 1–7 Gün)',
        criteria:
          'Büyük transmural Mİ sonrası ilk hafta; lokal inflamasyon, genellikle küçük efüzyon, sistemik ateş/plevral efüzyon minimal.',
        anestheticImplication:
          'Elektif cerrahi MUTLAK KONTRENDİKE (akut Mİ fazı!). Hayat kurtarıcı cerrahide: yüksek re-Mİ/aritmi riski, non-Aspirin NSAİİ KESİNLİKLE YASAK, hemoperikardiyum/serbest duvar rüptürünü TTE ile dışla!',
      },
      {
        stage: 'Klasik Dressler Sendromu (Mİ Sonrası 2–6 Hafta · Aktif Faz)',
        criteria:
          'Ateş, plöritik/perikarditik göğüs ağrısı, yüksek CRP/ESH, perikardiyal + sıklıkla sol/bilateral plevral efüzyon, DAPT kullanımı.',
        anestheticImplication:
          'Elektif cerrahiyi ERTELE (post-Mİ ≥ 60 gün + stent kılavuzu + CRP/efüzyon düzelene dek)! Acil cerrahide: Aspirin + Kolşisin devam, NSAİİ ✕, pre-op TTE + plevral USG, DAPT/ASRA kontrolü, iskemik + tamponad korumalı indüksiyon!',
      },
      {
        stage: 'Post-Perikardiyotomi / Post-Ablasyon / Post-CIED PCIS (2–8 Hafta)',
        criteria:
          'CABG, kapak cerrahisi, AF ablasyonu veya pacemaker/ICD sonrası %10–40 sıklıkta; Mİ skarı yok (CABG dışı kapak/ablasyon), ancak yüksek efüzyon/tamponad ve nüks riski!',
        anestheticImplication:
          'Yakın dönem kalp cerrahisi (sternotomi) veya lead perforasyonu dışlanmalı! Mİ skarı olmayan saf post-perikardiyotomi olgusunda kardiyoloji İbuprofen + Kolşisin verebilir; ancak yeni Mİ/CABG greft varsa Aspirin + Kolşisin önceliklidir. Plevral efüzyon + gizli tamponad mutlaka taranır.',
      },
      {
        stage: 'Rekürren PCIS / Geç Konstriktif Perikardit Fazı (Aylar Sonra)',
        criteria:
          'Tedaviye rağmen tekrarlayan ataklar (%10–15) veya geç konstriktif perikardit gelişimi (%2–5; Kussmaul, JVD, sabit SV, ödem/asit).',
        anestheticImplication:
          'Kronik steroid/Kolşisin kullanan hastada stres doz Hidrokortizon + Kolşisin devamı; konstriksiyon gelişmişse Konstriktif Perikardit (KH 75–95/dk, sabit SV) protokolüne geçilir.',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Post-Mİ Dressler’de Non-Aspirin NSAİİ ve Erken Steroid MUTLAK YASAK (Serbest Duvar Rüptürü!)',
      content:
        'Ameliyathanede ve post-op analjezide alışkanlıkla verilen IV Ketorolak, İbuprofen, Diklofenak veya Tenoksikam post-Mİ Dressler hastasında enfarkt skar iyileşmesini bozarak ölümcül LV serbest duvar rüptürüne ve MACE artışına yol açar! Hem perikardit tedavisinde hem analjezide non-Aspirin NSAİİ’ler tamamen yasaklanır; antiinflamatuvar temel yalnızca Yüksek Doz Aspirin (750–1000 mg 3×1, kademeli azaltımlı) + Kolşisin + PPI, cerrahi analjezi ise Parasetamol + rejyonal blok + dikkatli opioid olmalıdır.',
    },
    {
      number: 2,
      title: 'İki Farklı Erteleme Saati Birlikte İşler: Post-Mİ/Stent Süresi (≥ 60 Gün) + Aktif Perikardit İyileşmesi',
      content:
        'Dressler Sendromu tam da akut Mİ sonrası 2–6. haftada (en yüksek perioperatif re-Mİ ve mortalite penceresi!) ortaya çıkar. Elektif non-kardiyak cerrahi hem ACC/AHA 2024 & ESC 2022 NCS kuralları (akut Mİ sonrası ≥ 60 gün; DES sonrası ideal ≥ 6 ay / zaman-duyarlı ≥ 3 ay) hem de aktif perikardit/plevral efüzyonun tamamen gerilemesi (normal CRP + stabil TTE) sağlanana dek MUTLAK ertelenir.',
    },
    {
      number: 3,
      title: 'Göğüs Ağrısında 4 Ölümcül Taklitçiyi Dışla: Stent Trombozu, Subakut Rüptür, PE, İnfeksiyon',
      content:
        'Yakın dönem Mİ geçirmiş bir hastada yeni göğüs ağrısı veya hemodinamik bozulma görüldüğünde "zaten Dressler’i var" yanılgısına ASLA düşme! Seri hs-cTn + 12-derivasyon EKG (yeni bölgesel ST değişikliği → akut stent trombozu / re-Mİ!), acil TTE (subakut serbest duvar rüptürüne bağlı hızla büyüyen hemoperikardiyum / yeni VSD / papiller kas rüptürü!) ve gerekirse BT anjiyo (PE) ile hayati aciller dışlanmalıdır.',
    },
    {
      number: 4,
      title: 'DAPT vs Hemoperikardiyum İkilemi: Aspirin Çifte Görev Yapar, Gereksiz Antikoagülandan Kaçın!',
      content:
        'Dressler hastasının koroner stenti için kullandığı Aspirin zaten Dressler’in de temel tedavisidir — ameliyat sabahı KESİNLİKLE DEVAM EDER! P2Y₁₂ inhibitörü (Klopidogrel/Tikagrelor/Prasugrel) akut Mİ/stent sonrası ilk 30 günde hayati kanama dışında ASLA kesilmez (acil cerrahide kardiyolojiyle bireyselleştir). Buna karşılık, tam doz antikoagülasyon (Heparin, DMAH, DOAK) veya trombolitik inflamasyonlu perikard içine kanatarak ani hemorajik tamponada yol açtığından zorunlu endikasyon (LV apikal trombüs, akut PE, mekanik kapak) yoksa başlanmaz!',
    },
    {
      number: 5,
      title: 'Acil Cerrahi Öncesi Çift Ultrasonografi: Yatak Başı TTE + Plevral USG!',
      content:
        'Dressler / PCIS’in klasik özelliği perikardiyal ve plevral efüzyonun eş zamanlı bulunmasıdır. İndüksiyon öncesi TTE ile (1) güncel LVEF ve bölgesel duvar hareket kusuru (post-Mİ iskemik rezerv), (2) perikardiyal efüzyon çapı ve RA/RV basısı (gizli tamponad!) bakılır; plevral USG ile de sol/bilateral büyük plevral efüzyon (indüksiyon öncesi torasentez gereksinimi ve post-op hipoksemi/PPC riski!) değerlendirilir.',
    },
    {
      number: 6,
      title: 'Kolşisin (COPPS / COPPS-2) Ameliyat Sabahı Devam — Ama İlaç Etkileşimi & Miyopatiye Dikkat!',
      content:
        'Kolşisin (0,5 mg 1×1 veya 2×1; 3–6 ay) hem Dressler tedavisinde hem de kalp cerrahisi sonrası PCIS’i önlemede (COPPS / COPPS-2) nüksü yarıya indirir ve kanamayı artırmaz — ameliyat sabahı kesilmez. Ancak post-Mİ hastaların sık kullandığı yüksek doz Statin (Atorvastatin/Rosuvastatin), Amiodaron, Diltiazem/Verapamil veya KBH varlığında Kolşisin miyopati/rabdomiyoliz riskini artırdığından CK/eGFR kontrolü ve intraoperatif kantitatif TOF monitörizasyonu şarttır.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Kalp Hızı (İskemik MVO₂ vs Efüzyon Dengesi)',
      direction: 'avoid_swing',
      target: 'Tamponadsız post-Mİ hastada 55–75/dk (iskemi koruması!) · Efüzyon basısı varsa 80–100/dk koru!',
      rationale: 'Yakın dönem Mİ hastasında taşikardi diyastolik koroner doluşu kısaltıp re-Mİ tetikler; ancak TTE’de tamponad fizyolojisi varsa hız düşürülmez (β-bloker kararı pre-op TTE’ye göre verilir!).',
    },
    {
      parameter: 'Sistemik MAP & Diyastolik Kan Basıncı',
      direction: 'stable',
      target: 'MAP ≥ 65–75 mmHg · DKB ≥ 60 mmHg (bazalin ± %10–15’i)',
      rationale: 'Yakın dönem Mİ/stentli koroner yatak hipotansiyonu (özellikle düşük DKB) hiç tolere etmez; aynı zamanda gizli efüzyon basısında MAP düşüşü ani kollapsa yol açar.',
    },
    {
      parameter: 'Preload & Sıvı Dengesi',
      direction: 'avoid_swing',
      target: 'Dar övolemi (hipovolemi → tamponad/stent hipoperfüzyonu; hipervolemi → post-Mİ akciğer ödemi!)',
      rationale: 'Post-Mİ bozuk LVEF aşırı sıvıyla hızla pulmoner ödeme girerken, eşlik eden perikardiyal efüzyon hipovolemiyle tamponada düşer.',
    },
    {
      parameter: 'Oksijenasyon & Hemoglobin (DO₂ Koruması)',
      direction: 'up',
      target: 'SpO₂ ≥ %95 · Hb ≥ 8–9 g/dL (aktif iskemi/yakın Mİ’de MINT rehberliğiyle 9–10 g/dL düşün) · Normotermi > 36 °C',
      rationale: 'Plevral efüzyon + plöritik splinting hipoksemi eğilimi yaratır; yakın Mİ + anemi + titreme perioperatif Tip 2 Mİ’yi doğrudan tetikler.',
    },
  ],
  drugSafety: {
    avoid: [
      {
        agent: 'Tüm Non-Aspirin NSAİİ’ler (İbuprofen, Ketorolak, Diklofenak, İndometazin, Tenoksikam, COX-2 İnhibitörleri)',
        detail: 'Post-Mİ Dressler hastasında enfarkt skar iyileşmesini bozarak LV serbest duvar rüptürü, ventriküler anevrizma, re-Mİ ve mortaliteyi artırır! Perioperatif analjezi amacıyla bile ASLA eklenmez.',
        alternative: 'Dressler tedavisinde Yüksek Doz Aspirin + Kolşisin + PPI; cerrahi analjezide Parasetamol + periferik/fasyal bloklar + titre opioid',
      },
      {
        agent: 'Erken / 1. Basamak Kortikosteroidler (Post-Mİ İlk Aylarda)',
        detail: 'Hem enfarkt skarını inceltip serbest duvar rüptürü riskini artırır hem de rekürren perikardit oranını yükseltir.',
        alternative: 'Yalnızca Aspirin + Kolşisin’e refrakter veya kontrendike vakalarda kardiyoloji kararıyla geç dönem düşük doz (0,2–0,5 mg/kg) düşünülür',
      },
      {
        agent: 'Endikasyonsuz Tam Doz Antikoagülasyon (Heparin, DMAH, Warfarin, DOAK) & Trombolitikler',
        detail: 'İnflamasyonlu vaskülarize perikard kesesi içine kanamaya (hemoperikardiyum) ve ani kardiyak tamponada yol açar — özellikle DAPT altındaki Dressler hastasında hemorajik tamponad riski katlanır!',
        alternative: 'Zorunlu endikasyon (LV trombüs, akut PE, mekanik kapak) yoksa tam antikoagülasyondan kaçın; zorunluysa yakın seri TTE izlemi',
      },
      {
        agent: 'DAPT Altında Nöroaksiyel Blok (Spinal / Epidural) — P2Y₁₂ (Klopidogrel/Tikagrelor/Prasugrel) Aktifken!',
        detail: 'Yüksek doz Aspirin + aktif P2Y₁₂ inhibitörü altında spinal/epidural ponksiyon katastrofik spinal/epidural hematom riski taşır (ASRA kesin kontrendikasyon!).',
        alternative: 'Genel anestezi veya USG kılavuzluğunda yüzeyel kompresibl periferik / fasyal plan blokları (PECS, TAP, adduktor kanal)',
      },
      {
        agent: 'Kolşisin + Güçlü CYP3A4/P-gp İnhibitörleri (Klaritromisin, Amiodaron, Diltiazem/Verapamil — Özellikle Yüksek Doz Statin/KBH ile!)',
        detail: 'Post-Mİ hastaların hemen hepsi yüksek yoğunluklu Statin kullanır; Kolşisin + Statin + CYP3A4 inhibitörü/KBH birleşimi ağır rabdomiyoliz, proksimal miyopati ve kemik iliği baskılanması yapar!',
        alternative: 'Etkileşimsiz antibiyotik/antiaritmik seç, CK ve eGFR kontrol et, KBH’de Kolşisin dozunu düşür',
      },
    ],
    caution: [
      {
        agent: 'Yüksek Doz Aspirin (750–1000 mg 3×1) + P2Y₁₂ İnhibitörü (DAPT)',
        detail: 'Hem stent koruması hem Dressler tedavisi için hayati önem taşır ancak cerrahi kanama ve üst GİS kanama riskini belirgin artırır.',
        alternative: 'Mutlaka IV/PO PPI (Pantoprazol) mide koruması + cerrahi hemostaz/kan ürünü hazırlığı + gerekirse Traneksamik asit (stent trombozu riski tartılarak)',
      },
      {
        agent: 'Beta-Blokerler (Post-Mİ Kronik Kullanım vs Efüzyon Basısı)',
        detail: 'Post-Mİ iskemik kalpte β-bloker devamı Sınıf I öneridir; ancak pre-op TTE’de belirgin perikardiyal efüzyon / tamponad fizyolojisi saptanırsa β-bloker kompensatuvar taşikardiyi kırarak şoka sokabilir!',
        alternative: 'Pre-op TTE’ye göre karar ver: efüzyon basısı yoksa β-bloker DEVAM; tamponad fizyolojisi varsa drenaja kadar geçici ertele!',
      },
      {
        agent: 'Nöromusküler Blokerler (Kolşisin + Statin Kombinasyonunda)',
        detail: 'Kombine Kolşisin + yüksek doz Statin kullanımı subklinik miyopati ve uzamış NMB derlenmesine zemin hazırlayabilir.',
        alternative: 'Rokuronyum + kantitatif TOF monitörizasyonu + Sugammadeks ile tam derlenme (TOFR ≥ 0,95)',
      },
    ],
    preferred: [
      {
        agent: 'Yüksek Doz Aspirin + Kolşisin + Pantoprazol (Dressler Standart Üçlüsü)',
        detail: 'Enfarkt skar iyileşmesini bozmadan perikarditi baskılayan, aynı zamanda koroner stent trombozundan koruyan kanıtlı tek post-Mİ antiinflamatuvar rejimdir (ESC + COPPS).',
      },
      {
        agent: 'Etomidat (0,2–0,3 mg/kg) + Fentanil/Remifentanil (veya Tamponad Varsa Ketamin 0,5–1 mg/kg)',
        detail: 'Tamponadsız post-Mİ hastada Etomidat koroner perfüzyonu (DKB/MAP) ve kalp hızını bozmadan en güvenli indüksiyonu sağlar; gizli tamponad varsa Ketamin spontan solunumu korur.',
      },
      {
        agent: 'Parasetamol + Yüzeyel Kompresibl USG Blokları (DAPT Uygun)',
        detail: 'NSAİİ yasağı nedeniyle analjezinin temel direğidir; sempatik taşikardi ve plöritik splinting’i önleyerek hem MVO₂’yi hem PPC riskini azaltır.',
      },
      {
        agent: 'Fenilefrin / Noradrenalin (Düşük-Normal Doz) + Esmolol (Tamponad Dışlandıysa)',
        detail: 'Post-Mİ iskemide DKB ≥ 60 mmHg korunur; tamponad yoksa ve taşikardi/iskemi gelişirse ultra-kısa etkili Esmolol ile HR 60–70/dk bandına titre edilir.',
      },
    ],
    chronicMeds: [
      {
        drugClass: 'Aspirin (Yüksek Doz Dressler Rejimi veya Stent Dozu)',
        action: 'continue',
        actionLabel: 'KESİNLİKLE DEVAM',
        timing: 'Ameliyat sabahı dahil kesintisiz (+ IV/PO Pantoprazol)',
        rationale: 'Hem yakın dönem koroner stenti trombozdan korur hem de Dressler inflamasyonunun tek güvenli antiinflamatuvarıdır.',
      },
      {
        drugClass: 'P2Y₁₂ İnhibitörleri (Klopidogrel, Tikagrelor, Prasugrel — Post-Mİ DAPT)',
        action: 'individualize',
        actionLabel: 'KARDİYOLOJİ + CERRAH ORTAK KARARI (≤ 30 GÜN KESME!)',
        timing: 'İlk 30 günde kesinlikle kesilmez; yüksek kanamalı acil cerrahide kardiyolojiyle IV Kangrelor/Tirofiban köprüleme değerlendirilir',
        rationale: 'Akut Mİ/stent sonrası erken kesilmesi %20–40 mortaliteli akut stent trombozuna yol açar.',
      },
      {
        drugClass: 'Kolşisin (0,5 mg 1×1 veya 2×1 · COPPS / COPPS-2)',
        action: 'continue',
        actionLabel: 'AMELİYAT SABAHI DEVAM',
        timing: 'Kesilmeden devam (eGFR < 30 ve Statin/CYP3A4 etkileşimi kontrolüyle)',
        rationale: 'Kanamayı artırmaz; kesilmesi rekürren PCIS/Dressler atağını tetikler.',
      },
      {
        drugClass: 'Yüksek Yoğunluklu Statin & Post-Mİ Beta-Bloker',
        action: 'continue',
        actionLabel: 'DEVAM (BB: TTE’DE TAMPONAD YOKSA!)',
        timing: 'Ameliyat sabahı Statin kesin devam; Beta-bloker TTE’de efüzyon basısı/tamponad yoksa kesin devam',
        rationale: 'Plak stabilizasyonu ve perioperatif Mİ koruması sağlar (yalnızca aşikar/gizli tamponad varsa β-bloker geçici tutulur).',
      },
      {
        drugClass: 'Kronik Kortikosteroid (Refrakter / Geç Rekürren PCIS Nedeniyle Başlandıysa)',
        action: 'stress_dose',
        actionLabel: 'DEVAM + STRES DOZ HİDROKORTİZON',
        timing: 'Sabah dozu + orta-majör cerrahide IV Hidrokortizon 50–100 mg',
        rationale: 'HPA aks baskılanması ve adrenal kriz + rebound perikardit koruması.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Akut Mİ Sonrası < 60 Gün İçinde Aktif Dressler Sendromu (Standart Senaryo!)',
      decision: 'defer',
      decisionLabel: 'ELEKTİF CERRAHİYİ MUTLAK ERTELE (≥ 60 GÜN + STENT KILAVUZU)',
      detail: 'Hem yakın dönem Mİ (< 60 gün = çok yüksek re-Mİ/mortalite) hem aktif perikardit/plevral efüzyon hem de erken DAPT dönemidir. Elektif cerrahi Mİ sonrası ≥ 60 gün (DES sonrası ideal ≥ 6 ay / zaman-duyarlı ≥ 3 ay) ve Dressler tamamen iyileşene dek ertelenir.',
    },
    {
      condition: 'Büyük Perikardiyal Efüzyon (> 20 mm), Gizli Tamponad veya Büyük Semptomatik Plevral Efüzyon',
      decision: 'defer',
      decisionLabel: 'ERTELE — KARDİYOLOJİ / GÖĞÜS DEĞERLENDİRMESİ & DRENAJ',
      detail: 'İndüksiyonda ani tamponad kollapsı ve ağır hipoksemi/PPC riski yüksektir; önce EKO/USG kılavuzluğunda optimizasyon ve gerekirse drenaj yapılır.',
    },
    {
      condition: 'Yeni / Değişen Göğüs Ağrısı + Yeni Bölgesel ST Değişikliği veya Yükselen Seri Troponin',
      decision: 'defer',
      decisionLabel: 'ACİL KARDİYOLOJİ — RE-Mİ / STENT TROMBOZU / RÜPTÜR DIŞLA',
      detail: 'Dressler zemininde gelişen akut stent trombozu veya subakut mekanik komplikasyon dışlanmadan hiçbir cerrahiye alınmaz.',
    },
    {
      condition: 'Mİ/Kalp Cerrahisinden > 3–6 Ay Geçmiş, CRP Normal, Efüzyonsuz, Stabil İdame Kolşisin Altındaki Eski PCIS/Dressler',
      decision: 'proceed',
      decisionLabel: 'KAH / STENT ÖNLEMLERİYLE GÜVENLE DEVAM',
      detail: 'Güncel TTE’de efüzyon ve konstriksiyon (geç CP %2–5!) dışlandıysa, Aspirin + Kolşisin + Statin + β-bloker devamı ve MINS sürveyansıyla ilerlenebilir.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'İndeks kardiyak olayın tam tarihi ve ayrıntısı (Mİ tipi/tarihi, PKG stent tipi ve tarihi, CABG/kapak/ablasyon tarihi, DAPT rejimi) anjiyo/epikriz raporundan doğrulanır.',
        'Dressler triadı sorgulanır: ateş, plöritik/perikarditik göğüs ağrısı, dispne (plevral efüzyon!) ve son günlerde artan ortopne/JVD/pulsus paradoksus (tamponad!).',
        'Ağrı karakterinin tipik anginal (baskı, eforla artan, sol kola yayılan → re-Mİ/stent trombozu!) mı yoksa plöritik (nefesle/sırtüstü artan, öne eğilince azalan → Dressler!) mi olduğu ayrıştırılır.',
      ],
      diagnosticsAndLabs: [
        'Pre-Op Yatak Başı TTE (ZORUNLU): (1) Güncel LVEF ve bölgesel duvar hareket kusuru (post-Mİ skar/iskemi), (2) Perikardiyal efüzyon ve RA/RV basısı (tamponad!), (3) Post-Mİ mekanik komplikasyon (psödoanevrizma, VSD, iskemik MY) ve (4) Geç olguda konstriktif perikardit bulguları (septal sıçrama, annulus reversus).',
        'Akciğer Grafisi & Yatak Başı Plevral USG: Dressler/PCIS hastalarının > %50–70’inde sol ağırlıklı veya bilateral eksüdatif plevral efüzyon bulunur — büyük efüzyon varsa pre-op drenaj değerlendirilir.',
        '12-Derivasyon EKG (Eski Post-Mİ EKG ile Karşılaştırmalı!): Eski patolojik Q / T negatifliği üzerine eklenen yaygın konkav ST elevasyonu/PR depresyonu (Dressler) vs yeni bölgesel ST yükselmesi/depresyonu (akut stent trombozu / re-Mİ!).',
        'Laboratuvar: Seri hs-cTn (re-Mİ dışlaması!), CRP/ESH, tam kan sayımı (lökositoz/eozinofili/anemi — Hb ≥ 8–9 g/dL hedefi!), CK & eGFR (Kolşisin + Statin miyopati/renal kontrolü), karaciğer enzimleri, elektrolitler ve kan grubu/cross-match (DAPT kanama hazırlığı!).',
      ],
      optimizationAndConsults: [
        'Acil/zaman-duyarlı cerrahide Kardiyoloji + Cerrahi + Anestezi 3’lü konseyi (DAPT yönetimi, Aspirin devamı, P2Y₁₂/köprüleme kararı, post-op YBÜ planı).',
        'Non-Aspirin NSAİİ ve gereksiz tam antikoagülan order’larının hasta dosyasından kesinlikle çıkarılması; Pantoprazol (PPI) ve Kolşisin’in sürdürülmesi.',
        'Semptomatik büyük plevral efüzyon varsa pre-op USG kılavuzluğunda kontrollü torasentez (DAPT kanama riski tartılarak) ve pre-op solunum fizyoterapisi.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Pre-Op TTE + DAPT’e Göre Seçim: (1) Aktif DAPT altında nöroaksiyel blok (spinal/epidural) ASRA uyarınca YASAKTIR; (2) Tamponadsız vakada dengeli genel anestezi veya USG kılavuzluğunda yüzeyel kompresibl periferik/fasyal bloklar (NSAİİ yasağı nedeniyle analjezide çok değerli!) tercih edilir; (3) TTE’de belirgin efüzyon basısı/tamponad varsa derhal "prep & drape awake" + Ketamin + spontan solunum protokolüne geçilir!',
      ],
      monitoringAndAccess: [
        '5-Derivasyon EKG (DII + V5; otomatik ST trend analizi — hem post-Mİ iskemi hem aritmi takibi) + defibrilatör pedleri yüksek riskli/düşük LVEF vakada önceden yapışık.',
        'İndüksiyon Öncesi İnvaziv Arter Hattı (Acil/majör cerrahide ZORUNLU): DKB/MAP ≥ 65–70 mmHg takibi, ani tamponad/iskemi saptama ve seri AKG/Hb kontrolü için.',
        'TEE hazır (refrakter hipotansiyonda yeni bölgesel duvar hareket kusuru [stent trombozu!] vs hızla büyüyen hemoperikardiyum/tamponad ayrımını 10 saniyede yapar!).',
        'Aktif ısıtma (normotermi > 36 °C — post-op titreme MVO₂’yi fırlatıp re-Mİ tetikler!) + kantitatif TOF (Kolşisin + Statin miyopati kontrolü!).',
      ],
      airwayManagement: [
        'Laringoskopi sempatik yanıtını Fentanil/Remifentanil + IV Lidokain ile pürüzsüz baskıla (taşikardi/hipertansiyon → post-Mİ iskemi; hipotansiyon → stent hipoperfüzyonu & gizli tamponad!).',
        'Büyük plevral efüzyon varsa preoksijenasyonda baş 25–30° yukarıda tutulur (FRC kaybı nedeniyle hızlı desatürasyon!).',
      ],
      inductionAndMaintenance: [
        'Tamponadsız Post-Mİ Dressler: Etomidat (0,2–0,3 mg/kg) + titre Fentanil/Remifentanil + Rokuronyum; idamede Sevofluran (iskemik önkoşullama avantajı) veya TIVA + düşük doz Fenilefrin/Noradrenalin desteği.',
        'Belirgin Efüzyon / Gizli Tamponad Varsa: Düşük doz Ketamin (0,5–1 mg/kg) + spontan solunum koruması; Propofol bolusundan kesin kaçın!',
      ],
      ventilationFluidPosition: [
        'Ventilasyon: Akciğer koruyucu (VT 6–7 mL/kg PBW), SpO₂ ≥ %95, normokapni; plevral efüzyonlu/bazal atelektazili hastada tamponad yoksa orta PEEP (5–6 cmH₂O) oksijenasyonu düzeltir, ancak perikardiyal efüzyon basısı varsa PEEP ≤ 3–5 cmH₂O (veya 0) tutulur.',
        'Sıvı & Kan Yönetimi: Dar övolemi; DAPT nedeniyle cerrahi kanama yakından izlenir, post-Mİ hastada Hb < 8–9 g/dL (aktif iskemi varsa < 9–10 g/dL — MINT verisi!) düzeyinde transfüzyon eşiği düşük tutulur.',
      ],
      emergenceAndExtubation: [
        'Yumuşak, ağrısız, titresiz ekstübasyon (IV Parasetamol + rejyonal blok + aktif ısıtma + kantitatif TOFR ≥ 0,95 Sugammadeks ile); ekstübasyon taşikardisi post-Mİ hastada Tip 2 Mİ’nin bir numaralı tetikleyicisidir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'En az 24–48 saat YBÜ / Koroner YBÜ veya telemetrili HDU izlemi (post-Mİ/stent + Dressler kombinasyonu en yüksek perioperatif MACE/MINS risk sınıfındadır!).',
        'ESC 2022 Sınıf I MINS Sürveyansı: Post-op 24. ve 48. saatte (ve göğüs ağrısı/hipotansiyon anında!) seri hs-cTn + 12-derivasyon EKG + gerekirse yatak başı TTE.',
        'Plevral efüzyon ve plöritik ağrıya bağlı bazal atelektazi/hipoksemi için erken oturma, insentif spirometri ve solunum fizyoterapisi.',
      ],
      analgesiaStrategy: [
        'MUTLAK YASAK: Post-op analjezide HİÇBİR non-Aspirin NSAİİ (İbuprofen, Ketorolak, Diklofenak, Tenoksikam, Naproksen) YAZILMAZ! Hasta zaten Yüksek Doz Aspirin alıyorsa ek NSAİİ hem GİS kanamasını hem Mİ skar rüptürünü patlatır.',
        'Güvenli Plan: Düzenli IV/PO Parasetamol + yüzeyel rejyonal/fasyal blok kateteri + dikkatli titre kısa etkili opioid (PCA bazal infüzyonsuz).',
      ],
      delayedComplicationsAndResumeMeds: [
        'Aspirin ve Kolşisin kesintisiz sürdürülür; geçici kesilen P2Y₁₂ inhibitörü cerrahi hemostaz sağlanır sağlanmaz (genellikle 24–48 saat içinde) kardiyolojiyle yeniden başlatılır.',
        'Geç Takip: Dressler/PCIS hastalarının %10–15’inde rekürren atak, %2–5’inde ise aylar içinde Konstriktif Perikardit gelişebilir → taburculukta CRP + kontrol TTE planı doğrulanır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'dressler-vs-early-vs-stemi',
      title: 'Post-Mİ Göğüs Ağrısı 3’lü Ayırıcı Tanı Matrisi: Dressler vs Erken Perikardit vs Stent Trombozu / Rüptür',
      badge: 'Kritik Ayrım',
      tone: 'rose',
      items: [
        'Akut Stent Trombozu / Re-Mİ (Herhangi Bir Gün — EN ACİL!): Baskıcı/sıkıştırıcı anjinal ağrı, soğuk terleme, yeni bölgesel ST elevasyonu/depresyonu, hızla yükselen hs-cTn, TTE’de yeni bölgesel duvar hareket kusuru → DERHAL ACİL KORONER ANJİYOGRAFİ!',
        'Subakut LV Serbest Duvar Rüptürü (Genellikle Mİ Sonrası 3–14. Gün): Ani şiddetli göğüs ağrısı + ani hipotansiyon/bradikardi/PEA + hızla büyüyen hemoperikardiyum (TTE’de ekojenik pıhtılı sıvı!) → DERHAL ACİL KVC CERRAHİSİ!',
        'Erken Epistenokardiyak Perikardit (İlk 1–7 Gün): Transmural Mİ üzerine komşu lokal inflamasyon, genellikle hafif efüzyon, ateş/plevral efüzyon yok veya minimal, kendi kendini sınırlar → Aspirin devam + NSAİİ ✕.',
        'Dressler Sendromu / PCIS (2–6 Hafta — Bazen 3 Aya Dek): Otoimmün sistemik tablo — ateş, plöritik göğüs ağrısı, yüksek CRP/ESH, perikardiyal + sol/bilateral plevral efüzyon, frotman → Yüksek Doz Aspirin + Kolşisin (3–6 ay) + PPI!',
      ],
    },
    {
      id: 'dressler-copps-evidence',
      title: 'Dönüm Noktası Kanıtlar: COPPS & COPPS-2 (PCIS’te Kolşisin) ve NSAİİ Rüptür Uyarısı',
      badge: 'RKÇ & Kılavuz',
      tone: 'indigo',
      items: [
        'COPPS (Imazio et al., Eur Heart J 2010; n=360): Kalp cerrahisi sonrası post-op 3. günde başlanan Kolşisin (1 ay), Post-Perikardiyotomi Sendromu (PCIS) insidansını %21,1’den %8,9’a yarıdan fazla düşürdü (p=0,002; NNT = 8).',
        'COPPS-2 (Imazio et al., JAMA 2014; n=360): Cerrahiden 48–72 saat önce başlanan perioperatif Kolşisin, PCIS insidansını %29,4’ten %19,4’e anlamlı azalttı (NNT = 10); ancak GİS yan etkileri (diyare %20) nedeniyle pre-op yerine post-op veya kilo-ayarlı (0,5 mg 1×1/2×1) başlama pratiği öne çıktı.',
        'Post-Mİ NSAİİ & Steroid Zarar Kanıtı (ESC Perikardit & AHA/ACC STEMI — Sınıf III Zarar!): Post-Mİ hastalarda non-Aspirin NSAİİ’ler (İbuprofen, Diklofenak, Ketorolak, COX-2) ve erken kortikosteroidler enfarkt skar incelmesi, LV serbest duvar rüptürü, re-Mİ ve mortalite artışıyla ilişkilidir — tek onaylı antiinflamatuvar Yüksek Doz Aspirin (750–1000 mg 3×1) + Kolşisin’dir.',
      ],
    },
  ],
  crisisProtocol: {
    title: 'Dressler Hastasında İntraoperatif Ani Hemodinamik Çöküş: Stent Trombozu (Re-Mİ) vs Akut Hemoperikardiyum (Tamponad)',
    subtitle: 'İlk 60 Saniyede TEE/TTE ile İskemik Çöküşü ve Perikardiyal Tamponadı Ayırt Etme',
    triggers: [
      'Pre-op kesilen P2Y₁₂ veya perioperatif hipotansiyon/taşikardi/kanama sonrası akut koroner stent trombozu / Tip 1–2 Mİ',
      'İntraoperatif heparin/DAPT zemininde inflamasyonlu perikard içine kanama (akut hemoperikardiyum → tamponad) veya subakut Mİ serbest duvar rüptürü',
      'Büyük plevral efüzyon + indüksiyon/hipoventilasyon kaynaklı ağır hipoksemi ve sekonder miyokard iskemisi',
    ],
    recognition: [
      'Monitörde yeni bölgesel ST elevasyonu/depresyonu + TEE’de yeni bölgesel duvar hareket kusuru (efüzyonsuz) = AKUT STENT TROMBOZU / RE-Mİ!',
      'Ani refrakter hipotansiyon + yükselen CVP + dar nabız basıncı + TEE’de hızla büyüyen perikardiyal sıvı/pıhtı ve RV diyastolik kollapsı = AKUT HEMOPERİKARDİYUM / TAMPONAD (veya SERBEST DUVAR RÜPTÜRÜ!)',
    ],
    immediateSteps: [
      '1. YARDIM ÇAĞIR · FiO₂ 1,0 VER · 10 SANİYEDE TEE/TTE İLE AYIR: Yeni bölgesel duvar hareket kusuru (Re-Mİ) mu, yoksa perikardiyal sıvı/pıhtı + RV kollapsı (Hemoperikardiyum/Tamponad) mı?',
      '2. AKUT HEMOPERİKARDİYUM / TAMPONAD İSE: Vazodilatörleri ve anestezikleri KES, PEEP’i 0 yap, hızlı 500 mL sıvı + Noradrenalin/Epinefrin başlat, Heparin verildiyse Protamin uygula ve ACİL PERİKARDİYOSENTEZ / PERİKARDİYOTOMİ yap! (Serbest duvar rüptürü / pıhtılı hemoperikardiyum görülürse derhal acil KVC sternotomi + KPB!)',
      '3. AKUT STENT TROMBOZU / RE-Mİ İSE: Cerrahiyi durdur, Fenilefrin/Noradrenalin ile DKB ≥ 65 mmHg sağla, taşikardi varsa (tamponad yoksa!) IV Esmolol ile HR 60–70/dk yap, Hb < 9 g/dL ise transfüze et ve derhal Girişimsel Kardiyoloji’yi (acil primer PKG) aktive et!',
      '4. ASLA TROMBOLİTİK VERME: Dressler hastasında trombolitik ölümcül hemoperikardiyum yapar — stent trombozunda tek güvenli reperfüzyon acil primer PKG’dir!',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=intraop-mi',
    portalEmergencyLabel: 'İntraoperatif Mİ / AKS Acil Protokolünü Aç',
  },
  quickChecklist: [
    'İndeks Mİ / stent / kalp cerrahisi tarihi doğrulandı; elektif cerrahi post-Mİ ≥ 60 gün (+ stent kılavuzu) ve CRP/efüzyon düzelene dek ertelendi',
    'Acil cerrahi öncesi yatak başı TTE (LVEF, RWMA, efüzyon/tamponad, mekanik komplikasyon) ve plevral USG (sol/bilateral efüzyon!) yapıldı',
    'Re-Mİ / akut stent trombozu ve subakut serbest duvar rüptürü seri hs-cTn + karşılaştırmalı EKG + TTE ile dışlandı',
    'TÜM non-Aspirin NSAİİ’ler (İbuprofen, Ketorolak, Diklofenak, Tenoksikam) ve erken steroidler kesinlikle yasaklandı; Aspirin + Kolşisin + PPI devam etti',
    'DAPT (P2Y₁₂) kardiyolojiyle planlandı (aktif DAPT’te nöroaksiyel blok ✕!), gereksiz tam antikoagülasyon/trombolitik dışlandı',
    '5-derivasyon EKG (DII+V5), arter hattı, normotermi, TOF (Kolşisin+Statin miyopatisi!), post-op YBÜ ve 24/48 sa hs-cTn (MINS) planlandı',
  ],
  contextualLinks: [
    {
      label: 'Akut Perikardit (ESC Tanı, STEMI Ayrımı, Kolşisin & Miyoperikardit)',
      href: '#arac=comorbidities&sub=acute-pericarditis',
      badge: 'Perikard',
    },
    {
      label: 'Kardiyak Tamponad (Hemoperikardiyum, Uyanık Drenaj & “Full-Fast-Tight”)',
      href: '#arac=comorbidities&sub=cardiac-tamponade',
      badge: 'Perikard',
    },
    {
      label: 'Konstriktif Perikardit (%2–5 Geç PCIS Konstriksiyonu & Perikardiyektomi)',
      href: '#arac=comorbidities&sub=constrictive-pericarditis',
      badge: 'Perikard',
    },
    {
      label: 'Koroner Arter Hastalığı — KAH (Post-Mİ Zamanlama, DAPT & MINS)',
      href: '#arac=comorbidities&sub=coronary-artery-disease',
      badge: 'Kardiyovasküler',
    },
    {
      label: 'Plevral Efüzyon (Dressler / PCIS Eksüdatif Plevral Sıvı Yönetimi)',
      href: '#arac=comorbidities&sub=pleural-effusion',
      badge: 'Solunum',
    },
    {
      label: 'Antitrombotik & Rejyonal Matris (ASRA · DAPT & P2Y₁₂)',
      href: '#arac=preop&sub=antithrombotic-matrix',
      badge: 'DAPT',
    },
    {
      label: 'İntraoperatif Mİ & AKS Acil Protokolü',
      href: '#arac=emergencies&sub=intraop-mi',
      badge: 'Acil Kriz',
    },
    {
      label: 'Aspirin Protokolü (Dressler 1. Basamak & Stent Koruması)',
      href: '#tedavi=aspirin',
      badge: 'İlaç',
    },
    {
      label: 'Pantoprazol Protokolü (Yüksek Doz Aspirin + DAPT Mide Koruması)',
      href: '#tedavi=pantoprazole',
      badge: 'İlaç',
    },
    {
      label: 'Parasetamol Protokolü (NSAİİ Yasağında Güvenli Analjezi)',
      href: '#tedavi=paracetamol',
      badge: 'İlaç',
    },
    {
      label: 'Esmolol Protokolü (Tamponadsız Post-Mİ Taşikardi Kontrolü)',
      href: '#tedavi=esmolol',
      badge: 'İlaç',
    },
  ],
  references: [
    {
      citation:
        'Adler Y, Charron P, Imazio M, et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases. Eur Heart J. 2015;36(42):2921-2964 & 2025 ESC Guidelines for the management of myocarditis and pericarditis.',
      type: 'guideline',
      note: 'Post-Kardiyak Hasar Sendromu (PCIS) / Dressler tanı kriterleri, post-Mİ’de non-Aspirin NSAİİ ve erken steroid kontrendikasyonu (Sınıf III), Yüksek Doz Aspirin + Kolşisin rejimi ve geç konstriksiyon takibi.',
    },
    {
      citation:
        'Imazio M, Trinchero R, Brucato A, et al. (COPPS Investigators). Colchicine for the Prevention of the Post-pericardiotomy Syndrome (COPPS): a multicentre, randomized, double-blind, placebo-controlled trial. Eur Heart J. 2010;31(22):2749-2754 & COPPS-2 (JAMA. 2014;312(10):1016-1023).',
      type: 'trial',
      note: 'Post-kardiyak hasar / post-perikardiyotomi sendromunda Kolşisin’in PCIS insidansını ve nüksü anlamlı azalttığını kanıtlayan dönüm noktası RKÇ’ler.',
    },
    {
      citation:
        'Thompson A, Fleischmann KE, Smilowitz NR, et al. 2024 AHA/ACC Guideline for Perioperative Cardiovascular Management for Noncardiac Surgery & Halvorsen S, et al. 2022 ESC NCS Guidelines.',
      type: 'guideline',
      note: 'Akut Mİ sonrası ≥ 60 gün elektif erteleme, koroner stent DAPT zamanlaması, Aspirin devamı ve post-op 24/48 saat hs-cTn (MINS) sürveyansı.',
    },
    {
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease (8th Ed.) — Ischemic Heart Disease & Pericardial Diseases (Dressler Syndrome / Post-Cardiac Injury Syndrome).',
      type: 'textbook',
      note: 'Post-Mİ serbest duvar rüptürü, antikoagülan kaynaklı hemoperikardiyum ve plevral/perikardiyal efüzyonun perioperatif anestezi yönetimi.',
    },
  ],
};
