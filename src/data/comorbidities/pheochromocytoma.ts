import { ComorbidityDefinition } from '../../types/comorbidities';

export const pheochromocytoma: ComorbidityDefinition = {
  id: 'pheochromocytoma',
  name: 'Feokromositoma ve Paraganglioma (PPGL)',
  englishName: 'Pheochromocytoma & Paraganglioma (PPGL)',
  shortCode: 'FEO / PPGL',
  category: 'endokrin_metabolik',
  categoryName: 'Endokrin & Metabolik',
  isOrphan: true,
  orphaCode: 'ORPHA:573163',
  aliases: [
    'Feokromositoma',
    'Feokromasitoma',
    'Paraganglioma',
    'PPGL',
    'FEO',
    'Pheochromocytoma',
    'Katekolamin',
    'Fentolamin',
    'Fenoksibenzamin',
    'Doksazosin',
    'Roizen',
    'PRESCRIPT',
    'MEN 2',
    'VHL',
    'Karotis Cisimciği Tümörü',
    'Carotid Body Tumor',
    'Glomus Jugulare',
    'Glomus Vagale',
    'Glomus Timpanikum',
    'Baş-Boyun Paraganglioması',
    'HNPGL',
    'Barorefleks Yetmezliği',
    'ORPHA:573163',
    'ORPHA:276621',
    'ORPHA:29072',
  ],
  tags: [
    { label: 'Önce α, Sonra β!', tone: 'rose' },
    { label: '7–14 Gün α-Blokaj', tone: 'amber' },
    { label: 'Bifazik Kriz (Ven Ligasyonu)', tone: 'sky' },
    { label: 'Baş-Boyun Glomus / HNPGL · ORPHA:573163', tone: 'indigo' },
  ],
  evidenceLevel: 'textbook_guideline',
  evidenceLabel: 'Kılavuz + RKÇ · Endocrine Society · PRESCRIPT (JCEM 2020) · OrphanAnesthesia',
  summary:
    'Adrenal medulla (feokromositoma) veya ekstra-adrenal kromaffin dokudan (sempatik paraganglioma) aşırı katekolamin salgılayan nadir nöroendokrin tümördür; ayrıca %95’i non-sekretuvar seyreden baş-boyun parasempatik paragangliomalarını (karotis cisimciği, glomus jugulare/vagale) kapsar. Anestezi yönetiminin özü; sekretuvar PPGL’de 7–14 gün α-blokaj ve bifazik ven ligasyonu fırtınasının kontrolü, baş-boyun paragangliomalarında ise metanefrin dışlaması, hipervasküler kanama/karotis koruması, kraniyal sinir (IX–XII) ve bilateral rezeksiyon sonrası barorefleks yetmezliği yönetimidir.',
  redFlagBanner: {
    title: 'ÖLÜMCÜL YASAKLAR — ASLA YAPMA',
    message:
      '1) Etkin α-adrenerjik blokaj sağlanmadan ASLA β-bloker başlama (karşılanmamış α₁-vazokonstriksiyon → fatal hipertansif kriz, akut SV yetmezliği ve pulmoner ödem!). 2) Tek başına Labetalol’ü ilk ajan olarak kullanma (baskın β:α oranı ~7:1 nedeniyle paradoks HT yapabilir). 3) Metoklopramid, Droperidol, Haloperidol (D₂ antagonistleri), Ketamin, Efedrin, Desfluran hızlı artış, Morfin/Atrakuryum (histamin salımı) ve Süksinilkolin’den (fasikülasyon → tümör kompresyonu) KAÇIN! 4) Baş-boyun paragangliomasında (karotis cisimciği / glomus) non-sekretuvar sanıp plazma/idrar metanefrin taramasını asla atlama (~%5 fonksiyonel olabilir!).',
  },
  cockpitHighlights: [
    {
      label: 'Pre-op Hazırlık Sırası',
      value: 'Önce α (7–14 Gün) → Sıvı/Tuz → Sonra β',
      detail: 'Doksazosin (α₁) veya Fenoksibenzamin (α₁+α₂) + yüksek tuz/sıvı; taşikardi varsa β-bloker günler sonra eklenir',
      tone: 'rose',
    },
    {
      label: 'Hazırlık Kriteri (Roizen / ES)',
      value: 'Otururken < 130/80 · Ayakta ≥ 90',
      detail: 'Roizen: <160/90 (24 sa), ortostatizm ≥80/45, 7 gün ST-T yok, ≤1 PVC/5 dk · KKH/KMP için EKO şart',
      tone: 'amber',
    },
    {
      label: 'Bifazik İntra-op Akış',
      value: 'Ligasyon Öncesi: HT ↔ Sonrası: Vazopleji',
      detail: 'Pre-indüksiyon arteriyel hat + SVK; tümör veni bağlanınca vazodilatörü kes, Noradrenalin ± Vazopressin’e geç',
      tone: 'sky',
    },
    {
      label: 'Post-op & Baş-Boyun Glomus',
      value: 'Hipoglisemi · Kanama · IX–XII & BFS',
      detail: 'Sekretuvar PPGL’de 24–48 sa rebound hipoglisemi; baş-boyun paragangliomasında masif kanama, IX–XII EMG ve barorefleks kaybı!',
      tone: 'indigo',
    },
  ],
  pathophysiologyPoints: [
    'Kronik Vazokonstriksiyon & Ağır Volüm Kontraksiyonu: Sürekli yüksek katekolaminler yoğun arteriyoler/venöz kasılmaya ve efektif intravasküler plazma hacminde ciddi azalmaya (yüksek hematokrit!) yol açar. Pre-op α-blokaj ve yüksek tuz/sıvı diyeti ile intravasküler hacim genişletilmezse tümör çıkarıldığı anda derin refrakter şok gelişir.',
    'Katekolamin Kardiyomiyopatisi & Reseptör Down-Regülasyonu: Uzun süreli katekolamin maruziyeti konsantrik LVH, dilate veya Takotsubo-benzeri reversibl kardiyomiyopatiye ve β/α reseptör duyarsızlaşmasına (down-regulation) neden olur; bu nedenle rezeksiyon sonrası standart doz katekolaminlere yanıt azalabilir.',
    'Sekresyon Fenotipine Göre Klinik Fark: Noradrenalin-baskın tümörler (sempatik paragangliomalar ve VHL) sürekli hipertansiyon ve ağır vazokonstriksiyona; adrenalin-baskın tümörler (MEN 2) paroksismal hipertansiyon, şiddetli taşiaritmi ve hiperglisemiye daha yatkındır.',
    'Baş-Boyun Parasempatik Paragangliomaları (HNPGL — Karotis Cisimciği / Glomus Jugulare & Vagale): Vakaların ~%95’i biyokimyasal olarak non-sekretuvardır (~%5 katekolamin salgılayabilir → preop metanefrin şart!). Esas perioperatif tehlikeler hipervasküler masif kanama (Shamblin II–III karotis sarılımı), karotis klempleme/rüptür, kraniyal sinir IX–XII felci (sessiz aspirasyon & vokal kord paralizisi) ve bilateral rezeksiyon sonrası kalıcı Barorefleks Yetmezliği Sendromu (BFS) ile hipoksik solunum dürtüsünün silinmesidir.',
    'Genetik Sendrom Taraması (%30–40 Kalıtsal): MEN 2A/2B (medüller tiroid Ca, hiperparatiroidizm), Von Hippel-Lindau (VHL — serebellar/spinal hemanjiyoblastom, renal karsinom), Nörofibromatozis Tip 1 (NF1) ve SDHx (SDHB/SDHD — multifokal/baş-boyun paraganglioma!) mutasyonları eşlik eden organ patolojileri açısından mutlaka sorgulanmalıdır.',
  ],
  severityClassification: {
    title: 'Preoperatif Hazırlık & Blokaj Yeterlilik Kriterleri (Sekretuvar PPGL & Baş-Boyun HNPGL)',
    rows: [
      {
        stage: 'Roizen Kriterleri (1982 — Klasik)',
        criteria: 'Son 24 sa KB ≤ 160/90 · Ortostatik düşüş var ama ≥ 80/45 · Son 7 gün ST-T değişikliği yok · ≤ 1 PVC / 5 dk',
        anestheticImplication: 'Tarihsel standart; nazal konjesyon ve hematokritte %5–10 düşüş (hemodilüsyon) etkin α-blokaj ve volüm dolumunu destekler.',
      },
      {
        stage: 'Endocrine Society Hedefi (2014 — Modern)',
        criteria: 'Otururken KB < 130/80 mmHg · Ayakta SKB ≥ 90 mmHg · Kalp hızı otururken 60–70, ayakta 70–80 atım/dk',
        anestheticImplication: '7–14 gün α-blokaj + 2–3. günden itibaren yüksek sodyum ve sıvı alımı ile hedeflenir.',
      },
      {
        stage: 'Baş-Boyun Parasempatik Paraganglioması (HNPGL — Karotis Cisimciği / Glomus)',
        criteria: '~%95 non-sekretuvar (metanefrin negatif), Shamblin I–III karotis sarılımı, kafa tabanı / juguler foramen tutulumu.',
        anestheticImplication: 'Metanefrin negatifse α-blokaj gerekmez; ancak preop embolizasyon, 2× geniş IV + hazır kan + arter hattı + NIRS, IX–XII EMG (NMB kısıtlaması!) ve bilateral vakada barorefleks/kemoreseptör kaybı izlemi şarttır!',
      },
      {
        stage: 'Hazırlıksız / İnsidental Tespit',
        criteria: 'α-blokaj almadan masada ani açıklanamayan HT krizi (>220/120), taşiaritmi, pulmoner ödem',
        anestheticImplication: 'Elektif cerrahi DERHAL durdurulmalı (mümkünse tümör manipüle edilmeden kapatılıp biyokimyasal tanı ve 7–14 gün hazırlık sonrası alınmalıdır).',
      },
    ],
  },
  keyRules: [
    {
      number: 1,
      title: 'Altın Sıralama: ÖNCE α-Blokaj (7–14 Gün) → Sıvı/Tuz Ekspansiyonu → Gerekirse SONRA β-Bloker',
      content:
        'β-bloker asla α-blokaj yerleşmeden başlanmaz; β₂-aracılı periferik vazodilatasyon bloke edilip α₁-vazokonstriksiyon karşılanmasız kalırsa şiddetli hipertansif kriz ve akut pulmoner ödem gelişir. β-bloker yalnızca yeterli α-blokaj sonrası refleks taşikardi/aritmi gelişirse (genellikle 3–4 gün sonra) kardiyoselektif (metoprolol/bisoprolol) olarak eklenir.',
    },
    {
      number: 2,
      title: 'İndüksiyon Öncesi İnvaziv Arteriyel Kateter Şarttır; Vazoaktif Pompalar İndüksiyondan Önce Hazır Olmalıdır',
      content:
        'Laringoskopi anında saniyeler içinde 250+ mmHg sistolik sıçramalar gelişebilir; NIBP bu hızı yakalayamaz. Pre-indüksiyon arteriyel hat, geniş periferik damar yolları ve santral venöz kateter (SVK — vazodilatör ve vazopressör için ayrı lümen/taşıyıcı hat) indüksiyon öncesi veya hemen ardından hazır olmalıdır.',
    },
    {
      number: 3,
      title: 'Cerrahi İletişim Hayat Kurtarır: Adrenal Ven Ligasyonunu Saniye Saniye Takip Et',
      content:
        'Cerrah tümöre dokunmadan önce ve özellikle adrenal veni bağlamadan dakikalar önce anestezi ekibini uyarmalıdır. Ven bağlanmadan hemen önce kısa etkili vazodilatör infüzyonu kapatılır ve sıvı yüklemesi + vazopressör (Noradrenalin) geçişi hazır tutulur.',
    },
    {
      number: 4,
      title: 'Katekolamin Salgılatan ve Histamin Salan İlaçları Kesin Olarak Listeden Çıkar',
      content:
        'Metoklopramid (bulantı için rutin kullanma!), droperidol, haloperidol, ketamin, efedrin, pankuronyum, morfin, atrakuryum, süksinilkolin ve hızlı artırılan desfluran tümörden ani katekolamin boşalmasını tetikleyebilir.',
    },
    {
      number: 5,
      title: 'Rezeksiyon Sonrası Dirençli Vazoplejide Vazopressin’i Erken Düşün',
      content:
        'Adrenal ven ligasyonu sonrası kronik adrenerjik reseptör down-regülasyonu ve rezidüel α-blokaj nedeniyle yüksek doz Noradrenalin’e rağmen hipotansiyon sürebilir. Adrenerjik reseptörden bağımsız (V₁) etki eden Vazopressin bu senaryoda hayat kurtarıcıdır.',
    },
    {
      number: 6,
      title: 'Postoperatif İlk 24–48 Saatte Rebound Hipoglisemiyi Aktif Olarak Ara',
      content:
        'Yüksek katekolaminler pankreas β-hücrelerinden insülin salınımını α₂ reseptörleriyle baskılar. Tümör çıkarılıp katekolaminler düştüğünde ani insülin artışı ve glikojenoliz azalması ciddi, maskeli postoperatif hipoglisemiye yol açar; ilk 24–48 saat düzenli KŞ takibi zorunludur.',
    },
  ],
  hemodynamicTargets: [
    {
      parameter: 'Faz 1 (Ven Ligasyonu Öncesi) — KB & SVR',
      direction: 'down',
      target: 'SKB < 160 mmHg (ani sıçramaları kısa etkili IV vazodilatörle tamponla)',
      rationale:
        'Entübasyon, pnömoperitonyum ve tümör manipülasyonundaki katekolamin deşarjı serebral hemoraji, akut SV yetmezliği ve miyokard iskemisi riskini taşır.',
    },
    {
      parameter: 'Faz 1 — Kalp Hızı & Ritim',
      direction: 'stable',
      target: 'HR < 100 atım/dk · Aritmi kontrolü (Esmolol / MgSO₄)',
      rationale:
        'Adrenalin-baskın tümörlerde SVT/VT sık görülür; ancak β-blokaj yalnızca yeterli α/vazodilatör şemsiyesi altında titre edilmelidir.',
    },
    {
      parameter: 'Faz 2 (Adrenal Ven Ligasyonu Sonrası) — OAB & Volüm',
      direction: 'up',
      target: 'OAB ≥ 65 mmHg (Hızlı kristalloid + Noradrenalin ± Vazopressin)',
      rationale:
        'Katekolaminlerin aniden kesilmesiyle SVR hızla çöker; rezidüel α-blokaj (özellikle fenoksibenzamin) ve reseptör down-regülasyonu vazoplejiyi derinleştirir.',
    },
    {
      parameter: 'İntravasküler Hacim (Preload)',
      direction: 'up',
      target: 'Pre-op ve ven ligasyonu öncesi agresif kontrollü volüm dolumu',
      rationale:
        'Kronik volüm kontraksiyonu düzeltilmeden tümör çıkarılırsa derin hipovolemik + vazoplejik şok gelişir (ancak katekolamin KMP’si olanlarda TEE/POCUS/SVV ile akciğer ödemi gözetilmelidir).',
    },
  ],
  drugSafety: {
    chronicMeds: [
      {
        drugClass: 'Selektif α₁-Blokerler (Doksazosin, Prazosin, Terazosin)',
        action: 'continue',
        actionLabel: '7–14 GÜN ÖNCE BAŞLA · SABAH BİREYSELLEŞTİR',
        timing: 'Endocrine Society: 7–14 gün titre et · Bazı merkezler ameliyat sabahı dozunu verir, bazıları post-op hipotansiyonu sınırlamak için son dozu gece alır',
        rationale:
          'Türkiye’de en ulaşılabilir 1. basamak α-blokerdir (Doksazosin). PRESCRIPT RKÇ’de hedef dışı toplam sürede fenoksibenzamin ile eşit, refleks taşikardi ve β-bloker ihtiyacı daha azdır.',
      },
      {
        drugClass: 'Non-selektif İrreversibl α₁+α₂ Bloker (Fenoksibenzamin)',
        action: 'individualize',
        actionLabel: '7–14 GÜN · 12–24 SA ÖNCE KESİLEBİLİR',
        timing: '7–14 gün titre et · Uzun etki süresi (24–48 sa) nedeniyle post-op dirençli hipotansiyonu azaltmak için son doz genellikle cerrahiden 12–24 sa önce kesilir',
        rationale:
          'PRESCRIPT RKÇ’de intra-op pik SKB ve hemodinamik instabilite skorunu doksazosinden daha iyi düşürmüştür; ancak α₂ blokajı nedeniyle daha fazla refleks taşikardi ve β-bloker gereksinimi yapar.',
      },
      {
        drugClass: 'Kalsiyum Kanal Blokerleri (Amlodipin, Nikardipin, Nifedipin)',
        action: 'continue',
        actionLabel: 'EK TEDAVİ / NORMOTANSİF ALTERNATİF',
        timing: 'α-blokere ek olarak veya hafif/normotansif vakalarda (ortostatik hipotansiyonu önlemek için) sürdürülür',
        rationale:
          'Katekolamin aracılı kalsiyum girişini ve koroner vazospazmı önler; rezeksiyon sonrası dirençli hipotansiyon riski düşüktür.',
      },
      {
        drugClass: 'Kardiyoselektif β₁-Blokerler (Metoprolol, Bisoprolol, Atenolol)',
        action: 'continue',
        actionLabel: 'YALNIZCA α-BLOKAJ SONRASI EKLE · DEVAM ET',
        timing: 'α-blokaj başladıktan ≥ 3–4 gün sonra taşikardi (HR > 80–100) varsa eklenir ve ameliyat sabahı devam edilir',
        rationale:
          'ASLA ilk ajan olarak tek başına başlanmaz; uygun sıralamayla eklendikten sonra ameliyat sabahı devam ettirilir.',
      },
      {
        drugClass: 'Metirozin (α-metil-para-tirozin — Katekolamin Sentez İnhibitörü)',
        action: 'individualize',
        actionLabel: 'SEÇİLMİŞ AĞIR / METASTATİK VAKALAR',
        timing: 'Tirozin hidroksilazı inhibe ederek katekolamin sentezini %50–80 azaltır (ulaşılabilirlik sınırlı; ağır/dirençli vakalarda)',
        rationale: 'Sedasyon, ekstrapiramidal yan etki ve kristalüri yapabilir; rutin birinci basamak değildir.',
      },
    ],
    avoid: [
      {
        agent: 'α-Blokaj Olmadan β-Bloker & Tek Başına Labetalol',
        detail:
          'Karşılanmamış α₁-vazokonstriksiyon ile fulminan hipertansif kriz, akut sol ventrikül yetmezliği ve pulmoner ödeme yol açar. Labetalolün β:α oranı (~7:1 IV) nedeniyle ilk ajan olarak paradoks hipertansiyon riski vardır.',
        alternative: 'Önce saf α-bloker/vazodilatör (Fentolamin, Nikardipin, Klevidipin, Sodyum Nitroprussid), ardından gerekirse Esmolol.',
      },
      {
        agent: 'Dopamin D₂ Antagonistleri (Metoklopramid, Droperidol, Haloperidol, Klorpromazin)',
        detail:
          'Presinaptik D₂ inhibisyonunu kaldırarak ve direkt tümör uyarısıyla ani masif katekolamin krizini tetikler.',
        alternative: 'PONV profilaksisi için 5-HT₃ antagonistleri (Ondansetron) güvenlidir.',
      },
      {
        agent: 'Histamin Salan Ajanlar (Morfin, Atrakuryum, Mivakuryum, Petidin/Meperidin)',
        detail:
          'Histamin salınımı kromaffin hücrelerden doğrudan katekolamin deşarjını uyarır.',
        alternative: 'Opioid: Fentanil / Remifentanil / Sufentanil; NMB: Roküronyum / Veküronyum / Sisatrakuryum.',
      },
      {
        agent: 'Sempatomimetikler & Sempatik Aktivatörler (Efedrin, Ketamin, Pankuronyum, Kokain, Glukagon)',
        detail:
          'Efedrin indirekt katekolamin salgılatır; ketamin ve pankuronyum (vagolitik) şiddetli HT/taşikardi yapar; glukagon tümörden doğrudan katekolamin boşaltır.',
        alternative: 'İndüksiyon: Propofol / Etomidat; Vazopressör (ligasyon sonrası): Direkt etkili Noradrenalin / Fenilefrin / Vazopressin.',
      },
      {
        agent: 'Süksinilkolin & Hızlı Artırılan Desfluran',
        detail:
          'Süksinilkolin fasikülasyonları karın içi basıncı artırarak tümörü mekanik olarak sıkıştırır; hızlı artırılan desfluran sempatik deşarj yapar.',
        alternative: 'Roküronyum (RSI gerekirse 1,2 mg/kg) ve Sevofluran veya Propofol/Remifentanil TIVA.',
      },
    ],
    caution: [
      {
        agent: 'Atropin & Antikolinerjikler',
        detail: 'Taşikardi ve aritmi eşiklerini düşürür; rutin premedikasyondan kaçın, yalnızca semptomatik ağır bradikardide kullan.',
      },
      {
        agent: 'Yüksek Doz Kortikosteroidler (örn. Deksametazon)',
        detail:
          'Glukokortikoidler PNMT enzimini indükleyerek noradrenalinin adrenaline dönüşümünü artırır ve feokromositoma krizini tetikleyebilir (olgu bildirimleri mevcuttur).',
        alternative: 'PONV için Deksametazon yerine Ondansetron tercih et; yalnızca bilateral adrenalektomide perioperatif steroid replasmanı (Hidrokortizon) zorunludur.',
      },
      {
        agent: 'Sodyum Nitroprussid (yüksek doz / uzun süreli)',
        detail: 'Güçlü ve anlık titre edilebilir olsa da >2–4 mcg/kg/dk uzun infüzyonda siyanür toksisitesi ve taşiflaksi riski taşır; ışıktan korunmalıdır.',
      },
    ],
    preferred: [
      {
        agent: 'İntra-op Hipertansif Sıçrama: Nikardipin, Klevidipin, Fentolamin, Sodyum Nitroprussid, Magnezyum Sülfat',
        detail:
          'Nikardipin (5–15 mg/sa) veya Klevidipin en öngörülebilir arteriyoler vazodilatörlerdir. Magnezyum sülfat (40–60 mg/kg IV yükleme + 1–2 g/sa infüzyon) katekolamin salınımını azaltır, vazodilatasyon ve antiaritmik koruma sağlar (ancak NMB etkisini potansiyalize eder — TOF izle!).',
      },
      {
        agent: 'Taşiaritmi Kontrolü (α-blokaj altında): Esmolol (ultra-kısa etkili β₁-bloker)',
        detail: '9 dakikalık yarı ömrü sayesinde adrenal ven ligasyonu sonrası uzamış bradikardi/kardiyodepresyon bırakmaz.',
      },
      {
        agent: 'Anestezi İdamesi: Sevofluran veya Propofol + Remifentanil (TIVA) · NMB: Roküronyum / Sisatrakuryum',
        detail: 'Sempatik yanıtı derinlemesine baskılar, histamin salmaz ve katekolamin kaynaklı aritmi eşiğini düşürmez.',
      },
      {
        agent: 'Ligasyon Sonrası Vazopleji: Noradrenalin (1. basamak) + Dirençliyse Vazopressin (0,01–0,04 Ü/dk)',
        detail: 'Direkt etkili α₁ agonisti Noradrenalin ile başla; reseptör down-regülasyonu/rezidüel α-blokajda Vazopressin ekle.',
      },
    ],
  },
  deferralCriteria: [
    {
      condition: 'Biyokimyasal olarak doğrulanmış Feokromositoma/Paraganglioma — Pre-op α-blokaj (< 7 gün) ve volüm hazırlığı yapılmamış',
      decision: 'defer',
      decisionLabel: 'KESİN ERTELE (7–14 GÜN HAZIRLA)',
      detail:
        'Hazırlıksız cerrahide perioperatif mortalite tarihsel olarak çok yüksektir; Endocrine Society 7–14 gün α-blokaj ve volüm ekspansiyonunu güçlü şekilde önerir.',
    },
    {
      condition: 'Aktif dekompanse katekolamin kardiyomiyopatisi, kontrolsüz malign aritmi veya son 7 günde yeni ST-T iskemik değişikliği',
      decision: 'defer',
      decisionLabel: 'OPTİMİZE ET / ERTELE',
      detail: 'Endokrinoloji + Kardiyoloji ortaklığında hemodinamik ve kardiyak stabilizasyon sağlanmadan elektif cerrahiye alınmaz.',
    },
    {
      condition: '7–14 gün α-blokaj + sıvı/tuz yüklemesi tamamlanmış, EKO değerlendirilmiş ve Roizen / Endocrine Society hedeflerine ulaşmış hasta',
      decision: 'proceed',
      decisionLabel: 'HAZIR · İLERLE',
      detail: 'İnvaziv monitörizasyon, vazoaktif infüzyonlar ve post-op YBÜ/HDU yatağı hazır olarak cerrahiye alınır.',
    },
  ],
  perioperative: {
    preoperative: {
      historyAndPhysical: [
        'Klasik triad (paroksismal baş ağrısı, terleme, çarpıntı), ortostatik baş dönmesi (volüm durumu + α-blokaj etkinliği), nazal konjesyon (α-blokaj işareti) ve göğüs ağrısı/dispne (katekolamin KMP) sorgulanmalıdır.',
        'Kalıtsal sendrom öyküsü (MEN 2, VHL, NF1, SDHx) ve eşlik eden patolojiler (örn. MEN 2’de tiroid kitlesi/havayolu, VHL’de SSS hemanjiyoblastomu) taranmalıdır.',
      ],
      diagnosticsAndLabs: [
        'Biyokimyasal profil (plazma/idrar metanefrin & normetanefrin — adrenalin vs noradrenalin baskınlığını bilmek intra-op davranışı öngörür).',
        '12-Derivasyonlu EKG ve Transtorasik Ekokardiyografi (TTE — TÜM hastalarda zorunlu!): LVH, diyastolik disfonksiyon, EF ve katekolamin kardiyomiyopatisi değerlendirmesi.',
        'Tam Kan (hematokrit düşüşü başarılı volüm ekspansiyonunun göstergesidir), Elektrolitler, Böbrek Fonksiyonu ve Açlık Kan Şekeri (katekolamin ilişkili hiperglisemi sık görülür).',
        'Tümör lokalizasyonu ve büyüklüğü (BT/MRG — vena kava/renal ven yakınlığı kanama riski için kritik; > 5–6 cm tümörler daha yüksek hemodinamik labilite ile ilişkilidir).',
      ],
      optimizationAndConsults: [
        'Endokrinoloji + Cerrahi + Anestezi ortak planıyla 7–14 gün α-blokaj (Doksazosin veya Fenoksibenzamin), 2–3. günden itibaren yüksek tuz + bol sıvı (cerrahi öncesi gece 1–2 L IV kristalloid), gerekirse 3–4. günden sonra β₁-bloker.',
        'Postoperatif 24–48 saatlik YBÜ veya yüksek bağımlılık ünitesi (HDU) yatağı önceden ayırtılmalıdır.',
      ],
    },
    intraoperative: {
      anesthesiaTechnique: [
        'Laparoskopik/robotik veya açık adrenalektomide endotrakeal entübasyonlu Genel Anestezi standarttır (CO₂ pnömoperitonyumu katekolamin salımını artırabileceğinden düşük insuflasyon basıncı 10–12 mmHg ve kademeli artış istenir).',
        'Açık cerrahide torasik epidural analjezi post-op ağrıya mükemmel katkı sağlar ancak tümör kaynaklı dolaşımdaki katekolaminleri bloke etmez ve ven ligasyonu sonrası hipotansiyonu derinleştirebilir — lokal anestezik aktivasyonu ven ligasyonu sonrası stabiliteye göre dikkatle titre edilmelidir.',
      ],
      monitoringAndAccess: [
        'Pre-indüksiyon İnvaziv Arteriyel Hat (zorunlu) + 5-Derivasyonlu EKG (ST/aritmi) + Kapnografi + Sıcaklık + İdrar Çıkışı + Nöromusküler Monitörizasyon (TOF — özellikle MgSO₄ kullanılıyorsa!).',
        'İki adet geniş çaplı periferik IV kanül + Santral Venöz Kateter (SVK — vazodilatör ve vazopressörler için ayrı/düşük ölü boşluklu infüzyon portları; taşıyıcı akımla bolus flushing hatasından kaçın!).',
        'Ağır KMP, büyük/VCI invaze tümör veya refrakter şokta Transözofageal Ekokardiyografi (TEE) veya dinamik SVV/PPV takibi son derece değerlidir.',
      ],
      inductionAndMaintenance: [
        'İndüksiyon öncesi tüm vazoaktif pompalar (Nikardipin/Nitroprussid, Esmolol, Noradrenalin ± Vazopressin) hazırlanıp hatta takılı (hazır) olmalıdır.',
        'Yumuşak, derin indüksiyon: Propofol (veya düşük EF’de Etomidat) + yüksek doz kısa etkili opioid (Fentanil/Remifentanil) + IV Lidokain (1,5 mg/kg) + Roküronyum/Sisatrakuryum. Laringoskopi öncesi anestezi derinliğinin tam olduğundan emin olun.',
        'Yardımcı Magnezyum Sülfat (MgSO₄) protokolü (opsiyonel ama çok etkili): İndüksiyon öncesi 40–60 mg/kg IV (15–20 dk’da) yükleme + 1–2 g/sa infüzyon (ligasyonda kapatılır; NMB süresini uzattığı için TOF zorunlu).',
        'Adrenal Ven Ligasyonu Anı: Cerrah veni klemplemeden önce vazodilatörleri durdur, kristalloid bolusu hazırla; ven bağlanıp tansiyon düşmeye başladığında hızla Noradrenalin infüzyonuna (dirençliyse Vazopressin ekle) geç.',
      ],
      ventilationFluidPosition: [
        'Lateral dekübit / böbrek pozisyonu ve pnömoperitonyum venöz dönüşü azaltır; karın basıncının artışı tümörü sıkıştırabileceğinden pozisyonlama sırasında bile arteriyel basınç anlık izlenmelidir.',
        'Sıvı stratejisi: Ligasyon öncesi ve anında özenli volüm yüklemesi (genellikle 2–4 L dengeli kristalloid); katekolamin KMP varsa pulmoner ödem açısından dinamik indeksler/TEE kılavuzluğunda ver.',
      ],
      emergenceAndExtubation: [
        'Hemodinamik olarak stabil, düşük/azalan vazopressör gereksinimi olan ve normotermik hastalar ameliyathanede ekstübe edilebilir; yüksek doz vazopressör, ağır KMP/pulmoner ödem veya masif kanamada entübe YBÜ transferi güvenlidir.',
      ],
    },
    postoperative: {
      monitoringAndDisposition: [
        'Tüm feokromositoma/paraganglioma hastaları ilk 24–48 saat boyunca YBÜ veya monitörlü HDU’da invaziv arteriyel basınç ve sürekli EKG ile izlenmelidir.',
        'Post-op devam eden hipertansiyon varsa: Ağrı/mesane/hipoksi dışlandıktan sonra rezidüel tümör dokusu, ikinci tümör odağı, fazla sıvı yüklemesi veya altta yatan esansiyel HT düşünülmelidir.',
      ],
      analgesiaStrategy: [
        'Multimodal analjezi (parasetamol, uygun hastada rejyonal/TAP veya epidural, Fentanil/Oksikodon PCA) — histamin salan Morfin/Meperidin yerine Fentanil tercih edilir.',
      ],
      delayedComplicationsAndResumeMeds: [
        'Rebound Hipoglisemi (KRİTİK!): Ven ligasyonu sonrası katekolaminlerin ani düşüşüyle insülin salınımı artar → ilk 24–48 saat boyunca 2–4 saatte bir kan şekeri ölç (gerekirse dekstrozlu idame sıvısı ekle).',
        'Bilateral adrenalektomi (veya tek adrenal bez rezeksiyonu) yapıldıysa akut adrenal yetmezliği önlemek için perioperatif IV Hidrokortizon stres dozu ve ardından ömür boyu glukokortikoid/mineralokortikoid replasmanı şarttır.',
      ],
    },
  },
  specialFocusBlocks: [
    {
      id: 'pheo-prescript-trial',
      title: 'PRESCRIPT RKÇ (JCEM 2020) — Fenoksibenzamin vs. Doksazosin Kanıtı',
      badge: 'İlk RKÇ Kanıtı',
      tone: 'indigo',
      items: [
        'Tasarım (Buitenwerf et al., JCEM 2020; n=134, 9 merkez): PPGL rezeksiyonu öncesi 14 gün boyunca non-selektif irreversibl Fenoksibenzamin (n=66) ile selektif α₁-bloker Doksazosin (n=68) standardize intraoperatif protokolle karşılaştırıldı.',
        'Birincil Sonlanım (Hedef dışı KB süresi: SKB > 160 veya OAB < 60 mmHg): Fenoksibenzamin %11,1 vs Doksazosin %12,2 (p = 0,75 — fark YOK).',
        'İkincil Sonlanımlar: Hemodinamik instabilite (HI) skoru Fenoksibenzamin kolunda anlamlı daha düşüktü (38,0 vs 50,0; p = 0,02) ve pik SKB/vazodilatör ihtiyacı daha azdı; ancak Fenoksibenzamin grubunda refleks taşikardi nedeniyle daha fazla β-bloker (metoprolol %89,4 vs %66,2; p < 0,01) gerekti.',
        'Post-op Hipotansiyon & Komplikasyonlar: Post-op OAB < 60 (%40,0 vs %38,8), vazopressör gereksinimi (%33,3 vs %32,4) ve 30 günlük KV komplikasyonlar (%8,8 vs %6,9; 0 mortalite) iki grupta benzerdi.',
      ],
      note: 'Klinik çıkarım: Her iki α-bloker de güvenle kullanılabilir. Türkiye pratiğinde ulaşılabilir olan Doksazosin 1. basamak seçenektir; intraoperatif SKB sıçramalarının biraz daha sık olabileceği öngörülerek titre edilebilir IV vazodilatör (Nikardipin/Nitroprussid) hazır tutulmalıdır.',
    },
    {
      id: 'pheo-head-neck-paraganglioma',
      title: 'Baş-Boyun Parasempatik Paragangliomaları (Karotis Cisimciği · Glomus Jugulare / Vagale) — 5 Özel Anestezi Kuralı',
      badge: 'Baş-Boyun · HNPGL',
      tone: 'teal',
      items: [
        '1) Zorunlu Biyokimyasal Tarama (%5 Gizli Sekresyon): Baş-boyun paragangliomalarının ~%95’i non-sekretuvar olsa da ~%5’i katekolamin salgılar → cerrahi öncesi her hastada plazma/idrar metanefrin bakılır; pozitifse klasik 7–14 gün α-blokaj zorunludur, negatifse α-blokaj gerekmez.',
        '2) Hipervasküler Masif Kanama & Karotis Koruması (Shamblin I–III): Büyük/Shamblin II–III karotis cisimciği ve glomus jugulare tümörleri arteriyel ağı sarar → preoperatif anjiyografik embolizasyon (24–48 saat önce), 2× geniş IV + hazır çapraz karşılaştırmalı kan, invaziv arter hattı ve olası karotis klempleme/şant için Serebral NIRS + normokapni + yüksek-normal MAP şarttır.',
        '3) Alt Kraniyal Sinirler (IX, X, XI, XII) & İntraoperatif EMG: Glomus jugulare/vagale ve büyük karotis cisimciği tümörlerinde vagus/hipoglossus EMG monitörizasyonu yapıldığından entübasyon sonrası kas gevşetici (NMB) sürdürülmez (Propofol/Remifentanil TIVA!). Ekstübasyon sonrası vokal kord paralizisi, stridor ve sessiz aspirasyon açısından yüksek uyanıklık ve gerekirse post-op KBB değerlendirmesi gerekir.',
        '4) İntraoperatif Karotis Sinüs Refleksi: Karotis bifürkasyon diseksiyonu sırasında ani bradikardi/asistoli veya hipotansiyon gelişebilir → traksiyonu durdur, IV Atropin uygula ve cerrahtan karotis sinüse tek taraflı %1 Lidokain infiltrasyonu iste.',
        '5) Bilateral Rezeksiyon Sonrası İki Kalıcı Sendrom: Bilateral karotis cisimciği tümörü çıkarılan hastalarda (a) Barorefleks Yetmezliği Sendromu (BFS — ekstrem hipertansif krizler ↔ ortostatik şok; Klonidin/Deksmedetomidin!) ve (b) kalıcı periferik kemoreseptör kaybı (hipoksiye karşı ventilatuvar dürtünün silinmesi → opioid/sedatif altında sessiz hipoksemi; ≥ 24–48 saat YBÜ!) gelişir.',
      ],
      note: 'SDHx (özellikle SDHD/SDHB) mutasyonlu ailevi paragangliomalarda multifokal (hem baş-boyun hem abdominal) tümörler bir arada bulunabilir.',
    },
  ],
  crisisProtocol: {
    title: 'İntraoperatif Feokromositoma Krizi (Bifazik: Katekolamin Fırtınası ↔ Vazopleji)',
    subtitle: 'Tanısız insidental vakada veya tümör manipülasyonu / ven ligasyonu anında acil yönetim',
    triggers: [
      'Cerrahi tümör manipülasyonu, CO₂ pnömoperitonyumu veya pozisyonlama',
      'Laringoskopi / yüzeyel anestezi / ağrı / hiperkapni',
      'Yanlış ilaç: Metoklopramid, Droperidol, Ketamin, Efedrin, Süksinilkolin, α-blokajsız β-bloker/Labetalol',
      'Faz 2 (Vazopleji): Adrenal ven ligasyonu anında dolaşımdaki katekolaminlerin ani kesilmesi',
    ],
    recognition: [
      'Faz 1 (Katekolamin Fırtınası): Saniyeler içinde SKB > 200–250 mmHg, şiddetli taşiaritmi (SVT/VT), EKG’de ST değişiklikleri, akut pembe köpüklü pulmoner ödem — MH’den farklı olarak kas rijiditesi ve hızlı hipertermi/aşırı EtCO₂ yükselmesi beklenmez.',
      'Faz 2 (Ligasyon Sonrası Vazopleji): Adrenal ven bağlandıktan hemen sonra derin, sıvıya kısmi yanıtlı hipotansiyon (OAB < 55–60 mmHg).',
    ],
    immediateSteps: [
      '1. CERRAHI DURDUR & DERİNLEŞTİR: Cerrahtan tümör manipülasyonunu derhal durdurmasını (pnömoperitonyumu azaltmasını) iste; %100 O₂ ver, anestezi ve opioid derinliğini artır.',
      '2. FAZ 1 — VAZODİLATÖR İLE TANSİYONU KONTROL ET: Kısa etkili arteriyoler vazodilatör başlat: Nikardipin (5–15 mg/sa veya 0,5–1 mg mikro-bolus) veya Sodyum Nitroprussid (0,5–3 mcg/kg/dk) veya Fentolamin (1–5 mg IV bolus) ± Magnezyum Sülfat (2–4 g IV yavaş bolus).',
      '3. FAZ 1 — ARİTMİ / TAŞİKARDİ (Yalnızca Vazodilatör Altında!): HR > 110–120 veya taşiaritmi devam ediyorsa Esmolol (0,5 mg/kg IV bolus, 50–200 mcg/kg/dk infüzyon) veya Lidokain (VT/PVC için 1–1,5 mg/kg IV) ekle. α-blokajsız β-bloker ve Labetalol’den kaçın!',
      '4. FAZ 2 — VEN LİGASYONU SONRASI VAZOPLEJİ: Tüm vazodilatörleri anında kapat; hızlı dengeli kristalloid bolusu + Noradrenalin infüzyonu başlat; yanıt yetersizse erken dönemde Vazopressin (0,01–0,04 Ü/dk) ekle ve TEE/POCUS ile volüm/SV fonksiyonunu doğrula.',
      '5. İNSİDENTAL / HAZIRLIKSIZ VAKA İSE: Hasta stabilize edilir edilmez elektif cerrahiyi sonlandır (tümör çıkarılmadan kapat), YBÜ’ye al ve 7–14 gün α-blokaj sonrası yeniden planla.',
    ],
    portalEmergencyHref: '#arac=emergencies&sub=pheochromocytoma-crisis',
    portalEmergencyLabel: 'Anestezi Acilleri: Tam 10 Aşamalı Feokromositoma Kriz Protokolünü Aç',
  },
  quickChecklist: [
    '7–14 gün α-blokaj (Doksazosin/Fenoksibenzamin) + tuz/sıvı ekspansiyonu ve Roizen / Endocrine Society hedefleri doğrulandı.',
    'Pre-op EKO (katekolamin kardiyomiyopatisi / EF) ve biyokimyasal fenotip (adrenalin vs noradrenalin) görüldü.',
    'Yasaklı ilaçlar (Metoklopramid, Droperidol, Ketamin, Efedrin, Morfin, Atrakuryum, Süksinilkolin, Labetalol) dışlandı.',
    'Pre-indüksiyon arteriyel hat + geniş IV/SVK ve hazır vazoaktif pompalar (Nikardipin/SNP, Esmolol, Noradrenalin, Vazopressin) kuruldu.',
    'Cerrahla adrenal ven ligasyonu öncesi anlık sözlü uyarı protokolü netleştirildi.',
    'Post-op YBÜ/HDU yatağı ve 24–48 saatlik rebound hipoglisemi KŞ takip planı (bilateral ise IV Hidrokortizon) ayarlandı.',
  ],
  contextualLinks: [
    { label: 'Karotis Sinüs Hipersensitivitesi — CSH (Baş-Boyun Paraganglioma & Sinüs Refleksi)', href: '#arac=comorbidities&sub=carotid-sinus-hypersensitivity', badge: 'Kardiyo · Otonomi' },
    { label: 'Karotis Arter Hastalığı (Karotis Klempleme, NIRS & Bilateral Kemoreseptör Kaybı)', href: '#arac=comorbidities&sub=carotid-artery-disease', badge: 'Vasküler' },
    { label: 'Von Hippel-Lindau Hastalığı — VHL (ORPHA:892 · Kalıtsal Feo & SSS/Spinal Hemanjiyoblastom)', href: '#arac=comorbidities&sub=von-hippel-lindau', badge: 'Öksüz · Nöroloji' },
    { label: 'Nörofibromatozis — NF1 / NF2 (ORPHA:636 · Kalıtsal Feo & Hava Yolu Nörofibromu)', href: '#arac=comorbidities&sub=neurofibromatosis', badge: 'Öksüz · Nöroloji' },
    { label: 'Feokromositoma Krizi (10 Aşamalı Acil)', href: '#arac=emergencies&sub=pheochromocytoma-crisis', badge: 'Acil' },
    { label: 'Nikardipin Protokolü', href: '#tedavi=nicardipine', badge: 'İlaç' },
    { label: 'Sodyum Nitroprussid Protokolü', href: '#tedavi=sodium-nitroprusside', badge: 'İlaç' },
    { label: 'Esmolol Protokolü', href: '#tedavi=esmolol', badge: 'İlaç' },
    { label: 'Noradrenalin Protokolü', href: '#tedavi=norepinephrine', badge: 'İlaç' },
    { label: 'Magnezyum Sülfat Protokolü', href: '#tedavi=magnesium', badge: 'İlaç' },
  ],
  references: [
    {
      type: 'guideline',
      citation:
        'Lenders JWM, Duh QY, Eisenhofer G, et al. Pheochromocytoma and Paraganglioma: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2014;99(6):1915–1942.',
      note: '7–14 gün pre-op α-blokaj, yüksek sodyum/sıvı diyeti, otururken <130/80 ve ayakta ≥90 mmHg hedefi ve β-bloker zamanlaması.',
    },
    {
      type: 'trial',
      citation:
        'Buitenwerf E, Osinga TE, Timmers HJLM, et al.; PRESCRIPT Trial. Efficacy of α-Blockers on Hemodynamic Control during Pheochromocytoma Resection: A Randomized Controlled Trial. J Clin Endocrinol Metab. 2020;105(7):2381–2391.',
      note: 'n=134 RKÇ: Fenoksibenzamin vs Doksazosin — hedef dışı süre eşit (%11,1 vs %12,2), HI skoru Fenoksibenzamin’de daha düşük (38 vs 50), post-op hipotansiyon eşit.',
    },
    {
      type: 'orphan',
      citation:
        'OrphanAnesthesia (DGAI / Orphanet). Anaesthesia recommendations for patients suffering from Paraganglioma and Pheochromocytoma (ORPHA:573163 · Sporadik ORPHA:276621 · Herediter ORPHA:29072).',
      note: 'Nadir hastalık anestezi önerileri, kontrendike ilaç listesi ve perioperatif güvenlik.',
    },
    {
      type: 'textbook',
      citation:
        'Hines RL, Jones SB. Stoelting’s Anesthesia and Co-Existing Disease, 8th Edition. Elsevier; 2022. Chapter: Endocrine Disease (Pheochromocytoma).',
      note: 'Bifazik hemodinamik fizyopatoloji, Roizen (1982) kriterleri, katekolamin KMP ve post-op hipoglisemi mekanizması.',
    },
    {
      type: 'textbook',
      citation:
        'Roizen MF, Horrigan RW, Koike M, et al. A prospective randomized trial of four anesthetic techniques for resection of pheochromocytoma. Anesthesiology. 1982;57(3):A43.',
      note: 'Klasik Roizen preoperatif α-blokaj yeterlilik kriterleri.',
    },
  ],
};
