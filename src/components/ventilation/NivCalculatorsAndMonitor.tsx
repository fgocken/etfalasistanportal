import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Calculator,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  GitBranch,
  Info,
  RotateCcw,
  ShieldAlert,
  Sliders,
  Sparkles
} from 'lucide-react';

interface ToolProps {
  isDark: boolean;
}

const parseTrNum = (val: string): number => {
  const s = val.trim().replace(',', '.');
  if (!s) return NaN;
  return parseFloat(s);
};

const fmtTr = (num: number, decimals = 1): string =>
  num.toLocaleString('tr-TR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });

// ============================================================================
// 1. INTERACTIVE TRIAGE & INITIAL PROTOCOL DECISION WIZARD
// ============================================================================
type WizardDx =
  | 'copd'
  | 'acpe'
  | 'denovo'
  | 'immuno'
  | 'postop'
  | 'postext-proph'
  | 'postext-rescue'
  | 'preox'
  | 'ohs'
  | 'asthma';

export const NivDecisionWizard: React.FC<ToolProps> = ({ isDark }) => {
  const [dx, setDx] = useState<WizardDx>('copd');
  const [phBand, setPhBand] = useState<'gt735' | '725-735' | 'lt725'>('725-735');
  const [pfBand, setPfBand] = useState<'gt200' | '150-200' | 'lt150'>('150-200');
  const [hasContra, setHasContra] = useState<boolean>(false);

  const result = useMemo(() => {
    if (hasContra) {
      return {
        tone: 'rose' as const,
        badge: 'MUTLAK KONTRENDİKASYON',
        title: 'NIV Uygulanmamalıdır — Derhal Definitif Havayolu / Nedene Yönelik Müdahale',
        mode: 'Endotrakeal Entübasyon / Acil Drenaj',
        iface: 'NIV Maskesi KONTRENDİKE',
        settings: '—',
        spo2: 'Duruma özgü (%94–98 / KOAH %88–92)',
        rationale:
          'Solunumsal/kardiyak arrest, üst havayolu obstrüksiyonu (stridor/laringospazm/hematom), kontrolsüz kusma/üst GİS kanaması veya tüp takılmamış pnömotoraksta pozitif basınçlı maske ölümcüldür.',
        redFlag: 'Pnömotoraks varsa pozitif basınçtan önce plevral dekompresyon yap!'
      };
    }

    if (dx === 'copd') {
      if (phBand === 'gt735') {
        return {
          tone: 'amber' as const,
          badge: 'Profilaktik NIV Önerilmez (ERS/ATS 2017)',
          title: 'Asidozu Olmayan KOAH Alevlenmesi (pH > 7,35)',
          mode: 'Kontrollü Ventüri / Nazal O₂ + Optimal Medikal Tedavi',
          iface: '%24–28 Ventüri (HAFOE) veya 1–2 L/dk Nazal Kanül',
          settings: 'Profilaktik BiPAP endike değildir',
          spo2: '%88 – %92',
          rationale:
            'ERS/ATS 2017, respiratuvar asidozu olmayan (pH > 7,35) KOAH alevlenmesinde rutin NIV önermez; intolerans ve gereksiz iş yükü yaratır.',
          redFlag: 'Bronkodilatör + steroid + kontrollü O₂ sonrası 60. dk AKG’de pH ≤ 7,35 ve PaCO₂ ≥ 45 gelişirse derhal BiPAP başlat!'
        };
      }
      return {
        tone: 'emerald' as const,
        badge: 'GÜÇLÜ ÖNERİ · 1. BASAMAK',
        title:
          phBand === 'lt725'
            ? 'Ağır Asidotik KOAH Alevlenmesi (pH < 7,25 — YBÜ / Entübasyon Hazır!)'
            : 'Akut Hiperkapnik KOAH Alevlenmesi (pH 7,25–7,35)',
        mode: 'BiPAP ST / PSV + PEEP (Tek başına CPAP YASAK!)',
        iface: 'Oronazal Maske (Tek hatlıda Vented · Çift hatlıda Non-Vented)',
        settings: 'EPAP 4–5 · IPAP 10–12 → 16–22 cmH₂O · Hızlı Rise · ETS %40–50 · Ti,max 1,0–1,2 sn',
        spo2: '%88 – %92',
        rationale:
          'Entübasyonu ~%65, mortaliteyi ~%46 azaltır (Brochard 1995, YONIV 2000, Cochrane 2017). Yüksek ETS (%40–50) ekspiryum süresini uzatarak PEEPi ve dinamik hiperinflasyonu azaltır.',
        redFlag:
          phBand === 'lt725'
            ? 'pH < 7,25’te başarısızlık oranı yüksektir: 1. saat AKG’de pH yükselmiyorsa veya GKS kötüleşiyorsa entübasyonu geciktirme!'
            : '1.–2. saat AKG’de pH artışı (ΔpH ≥ 0,04) ve SS < 24–25/dk gerilemesi doğrulanmalıdır.'
      };
    }

    if (dx === 'acpe') {
      const hasAcidosis = phBand !== 'gt735';
      return {
        tone: 'emerald' as const,
        badge: 'GÜÇLÜ ÖNERİ · 1. BASAMAK',
        title: 'Akut Kardiyojenik Pulmoner Ödem (AKPÖ / ACPE)',
        mode: hasAcidosis ? 'BiPAP ST / PSV + PEEP (Asidoz/Hiperkapni Eşlikli)' : 'CPAP (İlk Tercih) veya BiPAP',
        iface: 'Oronazal Maske',
        settings: hasAcidosis ? 'EPAP 8–10 · IPAP 14–16 cmH₂O (PS 6–8)' : 'CPAP 8–10 cmH₂O (maks 12)',
        spo2: 'BTS %94–98 / ESICM %92–96',
        rationale:
          'Pozitif intratorasik basınç sol ventrikül transmural basıncını (Ptm = PLV − Ppl) ve önyükü düşürerek hem konjesyonu hem LV ardyükünü azaltır (3CPO 2008, Cochrane 2019).',
        redFlag:
          'Başlangıç sonrası hipotansiyon gelişirse Sağ Ventrikül MI, Masif PE, hipovolemi veya pnömotoraksı POCUS/EKG ile derhal dışla!'
      };
    }

    if (dx === 'denovo') {
      if (pfBand === 'lt150') {
        return {
          tone: 'rose' as const,
          badge: 'YÜKSEK P-SILI & BAŞARISIZLIK RİSKİ',
          title: 'Orta-Ağır De Novo Hipoksemi / ARDS (PaO₂/FiO₂ < 150 mmHg)',
          mode: 'HFNC veya Erken Akciğer Koruyucu IMV (Deneyimli merkezde Helmet opsiyonu)',
          iface: 'Yüz maskesi NIV ÖNERİLMEZ (Helmet istisnası: Patel/HENIVOT; ARABIAN nötr)',
          settings: 'Helmet ise: Serbest akım ≥50 L/dk · PEEP 10–12 · PS 10–12 · Hızlı Rise',
          spo2: '%92 – %96 (LOCO2: <%88–90’dan kaçın!)',
          rationale:
            'FLORALI (2015), LUNG SAFE (2017) ve ESICM 2023 ARDS kılavuzu P/F < 150 non-COVID ARDS’de yüz maskesi NIV’in aşırı transpulmoner basınç (P-SILI) ve gecikmiş entübasyon mortalitesi yaptığını vurgular.',
          redFlag: '1. saatte VTe > 9,5 mL/kg PBW veya Updated HACOR > 10,5–14 ise derhal entübe et!'
        };
      }
      return {
        tone: 'amber' as const,
        badge: 'KOŞULLU / DİKKATLİ DENEME',
        title: 'Hafif-Orta De Novo Hipoksemi (PaO₂/FiO₂ ≥ 150 mmHg)',
        mode: 'HFNC (Konfor üstünlüğü — RENOVATE) veya Yakın İzlemli CPAP/Düşük-PS NIV',
        iface: 'HFNC Kanülü veya Oronazal / Helmet',
        settings: 'NIV seçilirse PEEP 6–8 · Düşük PS 6–8 cmH₂O (VTe < 9,0 mL/kg PBW!)',
        spo2: '%92 – %96 / BTS %94–98',
        rationale:
          'RENOVATE (JAMA 2024/2025) çalışmasında HFNO non-immünkompromize hipoksemide NIV’e non-inferior ve çok daha konforlu bulunmuştur (%31 NIV intoleransı).',
        redFlag: '1.–2. saatte Updated HACOR skorunu hesapla; VTe > 9,5 mL/kg PBW ise NIV’de ısrar etme.'
      };
    }

    if (dx === 'immuno') {
      return {
        tone: 'amber' as const,
        badge: 'KOŞULLU · RENOVATE NÜANSI!',
        title: 'İmmünkompromize Akut Hipoksemik Solunum Yetmezliği',
        mode: 'Erken Yakın İzlemli NIV veya HFNC (Gecikmiş Entübasyondan Kaçın!)',
        iface: 'Oronazal Maske veya Helmet',
        settings: 'PEEP 6–10 · PS 6–8 cmH₂O (VTe < 9,0 mL/kg PBW)',
        spo2: '%92 – %96 / %94–98',
        rationale:
          'IVNICTUS (2015) mortalite farkı bulmamıştı; ancak RENOVATE (JAMA 2024/2025) çalışmasında HFNO’nun NIV’e non-inferior ÇIKAMADIĞI (futilite ile erken durdurulan) TEK grup immünkompromize hipoksemidir!',
        redFlag: 'P/F < 150, septik şok veya 1. saat HACOR-U > 10,5 varlığında entübasyon asla geciktirilmemelidir.'
      };
    }

    if (dx === 'postop') {
      return {
        tone: 'amber' as const,
        badge: 'KOŞULLU ÖNERİ (NIVAS · JAMA 2016)',
        title: 'Postoperatif Akut Solunum Yetmezliği / Atelektazi',
        mode: 'CPAP veya BiPAP / PSV + PEEP (+ Etkin Multimodal/Rejiyonel Analjezi)',
        iface: 'Oronazal Maske',
        settings: 'PEEP 6–8 · PS 6–8 cmH₂O (Üst GİS anastomozunda pik basınç < 20 cmH₂O!)',
        spo2: 'BTS %94–98 / %92–96',
        rationale:
          'Majör abdominal/torasik/kardiyak cerrahi sonrası diafragma disfonksiyonu ve bazal atelektaziyi açarak reentübasyon ve nozokomiyal pnömoniyi azaltır (Squadrone 2005, Zarbock 2009, NIVAS 2016).',
        redFlag: 'Önce PACU’da rezidüel kas gevşetici bloğunu (TOF < 0,9 → Sugammadeks!), cerrahi kanamayı ve anastomoz kaçağını dışla!'
      };
    }

    if (dx === 'postext-proph') {
      return {
        tone: 'emerald' as const,
        badge: 'GÜÇLÜ ÖNERİ (HIGH-WEAN · JAMA 2019)',
        title: 'Yüksek Riskli Hastada Profilaktik Post-Ekstübasyon NIV',
        mode: 'Ekstübasyondan Hemen Sonra Aralıklı NIV + Molalarda HFNC (Hibrit)',
        iface: 'Oronazal Maske ↔ HFNC Kanülü',
        settings: 'EPAP 5–8 · PS 6–10 cmH₂O (İlk 24–48 saatte 12+ saat/gün)',
        spo2: 'KOAH %88–92 / Diğer %92–96',
        rationale:
          '>65 yaş veya altta yatan kronik kalp/akciğer hastalığı olanlarda ekstübasyondan hemen sonra başlanan HFNC + NIV kombinasyonu reentübasyonu tek başına HFNC’ye göre anlamlı azaltır (%11,8 vs %18,2).',
        redFlag: 'Post-ekstübasyon laringeal ödem/stridor varsa NIV stridoru maskeler; kaf kaçak öyküsü ve üst havayolunu değerlendir!'
      };
    }

    if (dx === 'postext-rescue') {
      return {
        tone: 'rose' as const,
        badge: 'KAÇINILMALI! (Esteban · NEJM 2004)',
        title: 'Yerleşmiş (Established) Post-Ekstübasyon Yetmezliği (KOAH Dışı)',
        mode: 'Kurtarıcı NIV ÖNERİLMEZ → Gecikmeden Reentübasyon Değerlendir',
        iface: '—',
        settings: 'Reentübasyon öncesi yalnızca 3 dk PREOXI amaçlı kullanılabilir',
        spo2: '%94–98',
        rationale:
          'Ekstübasyon sonrası solunum yetmezliği oturduktan sonra kurtarıcı NIV uygulamak reentübasyonu ~10 saat geciktirerek YBÜ mortalitesini %14’ten %25’e çıkarır (Esteban 2004).',
        redFlag: 'Tek istisna kronik hiperkapnik KOAH zemininde gelişen saf hiperkapnik solunum yorgunluğudur.'
      };
    }

    if (dx === 'preox') {
      return {
        tone: 'emerald' as const,
        badge: 'GÜÇLÜ KANIT (PREOXI · NEJM 2024)',
        title: 'Acil / YBÜ Entübasyon Öncesi Preoksijenasyon',
        mode: 'BiPAP ST / NIV-PSV (Zorunlu Backup Hız Açık!)',
        iface: 'Tam Oturan Sıkı Oronazal Maske',
        settings: 'FiO₂ 1,0 · EPAP ≥ 5 (5–10) · IPAP ≥ 10 (PS 5–10) · Backup Rate ≥ 10/dk · ≥ 3 dk',
        spo2: 'Hedef %100 (EtO₂ > %90)',
        rationale:
          'PREOXI (Gibbs et al., NEJM 2024): Oksijen maskesine göre entübasyon sırası hipoksemiyi (%9,1 vs %18,5; NNT = 11) ve kardiyak arresti azaltır, aspirasyonu artırmaz.',
        redFlag: 'İndüksiyon ilacı verildikten laringoskopiye kadar geçen apneik fazda da pozitif basınç desteğini sürdür (PreVent 2019).'
      };
    }

    if (dx === 'ohs') {
      return {
        tone: 'emerald' as const,
        badge: 'YÜKSEK BAŞARI · GÜÇLÜ DESTEK',
        title: 'OHS veya Nöromüsküler Akut Hiperkapnik Dekompansasyon',
        mode: 'BiPAP ST veya AVAPS / iVAPS (Mutlaka Backup Rate ile!)',
        iface: 'Oronazal Maske (+ Rampa / HELP Pozisyonu)',
        settings: 'OHS: EPAP 8–14, IPAP 18–26, Backup 14/dk · NMD: EPAP 4–6, IPAP 12–18',
        spo2: '%88 – %92',
        rationale:
          'OHS’de üst havayolu kollapsını ve bazal atelektaziyi açmak için yüksek EPAP şarttır; akut atak sonrası doğrudan ev tipi BiPAP ST ile taburcu edilir (ATS 2019).',
        redFlag: 'NMD’de (ALS/MG/GBS) bulber tutulum, yutma kaybı veya öksürük yetersizliği varsa NIV başarısız olur — erken entübasyon/MI-E değerlendir!'
      };
    }

    return {
      tone: 'amber' as const,
      badge: 'KANIT YETERSİZ · DİKKAT (ERS/ATS 2017)',
      title: 'Akut Astım Atağı',
      mode: 'Rutin NIV Önerilmez (Agresif β₂-Agonist + İpratropium + Steroid + IV MgSO₄)',
      iface: 'Seçilmiş kooperatif olguda çok yakın YBÜ denemesi',
      settings: 'Denenecekse düşük EPAP 3–5 · PS 6–8 cmH₂O (Yüksek PEEP barotravma yapar!)',
      spo2: 'BTS %94–98 / %93–95',
      rationale:
        'ERS/ATS 2017 akut astımda kanıt yetersizliği nedeniyle rutin öneri vermez; şiddetli hava hapsi ve pnömotoraks riski yüksektir.',
      redFlag: 'Sessiz akciğer, konfüzyon, yorgunluk veya "normalleşen/yükselen PaCO₂ (≥ 40–42 mmHg)" acil entübasyon endikasyonudur!'
    };
  }, [dx, phBand, pfBand, hasContra]);

  const toneStyles =
    result.tone === 'emerald'
      ? isDark
        ? 'bg-emerald-950/30 border-emerald-700/70 text-emerald-100'
        : 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
      : result.tone === 'amber'
        ? isDark
          ? 'bg-amber-950/25 border-amber-700/70 text-amber-100'
          : 'bg-amber-50/80 border-amber-300 text-amber-950'
        : isDark
          ? 'bg-rose-950/35 border-rose-700/80 text-rose-100'
          : 'bg-rose-50/90 border-rose-300 text-rose-950';

  const selectClass = `w-full px-3 py-2 rounded-xl border text-xs font-semibold transition-colors ${
    isDark ? 'bg-slate-950 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
  }`;

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-xl ${isDark ? 'bg-sky-500/15 text-sky-400' : 'bg-sky-50 text-sky-700'}`}>
            <GitBranch className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              İnteraktif NIV Triyaj &amp; Başlangıç Karar Sihirbazı
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              ERS/ATS 2017 · ESICM 2023 · PREOXI 2024 · RENOVATE 2025 kılavuz ve RKÇ sentezi
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
            1. Klinik Senaryo / Tanı
          </label>
          <select value={dx} onChange={(e) => setDx(e.target.value as WizardDx)} className={selectClass}>
            <option value="copd">KOAH Alevlenmesi (Hiperkapnik)</option>
            <option value="acpe">Akut Kardiyojenik Pulmoner Ödem (AKPÖ)</option>
            <option value="denovo">De Novo Hipoksemi / Pnömoni / ARDS</option>
            <option value="immuno">İmmünkompromize Hipoksemi</option>
            <option value="postop">Postoperatif Akut Solunum Yetmezliği</option>
            <option value="postext-proph">Post-Ekstübasyon (Yüksek Risk — Profilaktik)</option>
            <option value="postext-rescue">Post-Ekstübasyon (Yerleşmiş — Kurtarıcı)</option>
            <option value="preox">Entübasyon Öncesi Preoksijenasyon (PREOXI)</option>
            <option value="ohs">OHS / Nöromüsküler Dekompansasyon</option>
            <option value="asthma">Akut Astım Atağı</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
            2. Arteriyel pH
          </label>
          <select
            value={phBand}
            onChange={(e) => setPhBand(e.target.value as 'gt735' | '725-735' | 'lt725')}
            className={selectClass}
          >
            <option value="gt735">&gt; 7,35 (Asidoz yok)</option>
            <option value="725-735">7,25 – 7,35 (Hafif-Orta Asidoz)</option>
            <option value="lt725">&lt; 7,25 (Ağır Asidoz)</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
            3. PaO₂ / FiO₂ Oranı
          </label>
          <select
            value={pfBand}
            onChange={(e) => setPfBand(e.target.value as 'gt200' | '150-200' | 'lt150')}
            className={selectClass}
          >
            <option value="gt200">&gt; 200 mmHg</option>
            <option value="150-200">150 – 200 mmHg</option>
            <option value="lt150">&lt; 150 mmHg (Ağır Hipoksemi)</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
            4. Mutlak Kontrendikasyon
          </label>
          <select
            value={hasContra ? 'yes' : 'no'}
            onChange={(e) => setHasContra(e.target.value === 'yes')}
            className={selectClass}
          >
            <option value="no">Hayır (Havayolu açık, arrest/kusma yok)</option>
            <option value="yes">Evet (Arrest / Kusma / Stridor / Pnömotoraks)</option>
          </select>
        </div>
      </div>

      <div className={`rounded-xl border p-4 space-y-3 text-xs ${toneStyles}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm sm:text-base font-extrabold">{result.title}</h4>
          <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-black/10 dark:bg-white/10">
            {result.badge}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {[
            { k: 'Önerilen Mod', v: result.mode },
            { k: 'Arayüz & Devre', v: result.iface },
            { k: 'Başlangıç Ayarları', v: result.settings },
            { k: 'SpO₂ Hedefi', v: result.spo2 }
          ].map((m) => (
            <div
              key={m.k}
              className={`p-2.5 rounded-lg border ${
                isDark ? 'bg-slate-950/70 border-slate-800 text-slate-100' : 'bg-white/90 border-slate-200 text-slate-900'
              }`}
            >
              <div className="text-[10px] font-bold uppercase text-slate-400">{m.k}</div>
              <div className="font-bold mt-0.5 leading-snug">{m.v}</div>
            </div>
          ))}
        </div>

        <div className="space-y-1.5 pt-1 leading-relaxed">
          <p>
            <strong>Kanıt &amp; Gerekçe:</strong> {result.rationale}
          </p>
          <p className="font-semibold">
            <strong>⚠ Kırmızı Bayrak:</strong> {result.redFlag}
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. STRUCTURED BTS/ICS & NCEPOD NIV ORDER GENERATOR (SAFETY-GUARDED)
// ============================================================================
type OrderDx = 'copd' | 'acpe' | 'ohs' | 'postop' | 'postext';
type OrderMode = 'bipap' | 'cpap';
type OrderCircuit = 'dual_icu' | 'single_bilevel';

export const NivOrderGenerator: React.FC<ToolProps> = ({ isDark }) => {
  const [ordDx, setOrdDx] = useState<OrderDx>('copd');
  const [ordMode, setOrdMode] = useState<OrderMode>('bipap');
  const [ordCircuit, setOrdCircuit] = useState<OrderCircuit>('dual_icu');
  const [ordDay, setOrdDay] = useState<'day1' | 'day2' | 'day3' | 'day4' | 'acpe_short'>('day1');
  const [ordCeiling, setOrdCeiling] = useState<'full' | 'dni' | 'trial'>('full');
  const [ordIface, setOrdIface] = useState<string>('Oronazal Maske (Boy: M)');
  const [epapStr, setEpapStr] = useState<string>('5');
  const [ipapStr, setIpapStr] = useState<string>('18');
  const [burStr, setBurStr] = useState<string>('12');
  const [spo2Target, setSpo2Target] = useState<string>('%88–92');
  const [copied, setCopied] = useState<boolean>(false);

  const applyDefaultsForDx = (nextDx: OrderDx) => {
    setOrdDx(nextDx);
    if (nextDx === 'copd') {
      setOrdMode('bipap');
      setEpapStr('5');
      setIpapStr('18');
      setBurStr('12');
      setSpo2Target('%88–92');
      setOrdDay('day1');
    } else if (nextDx === 'acpe') {
      setOrdMode('cpap');
      setEpapStr('10');
      setIpapStr('16');
      setBurStr('12');
      setSpo2Target('%94–98 (YBÜ %92–96)');
      setOrdDay('acpe_short');
    } else if (nextDx === 'ohs') {
      setOrdMode('bipap');
      setEpapStr('10');
      setIpapStr('22');
      setBurStr('14');
      setSpo2Target('%88–92');
      setOrdDay('day1');
    } else if (nextDx === 'postop') {
      setOrdMode('bipap');
      setEpapStr('7');
      setIpapStr('14');
      setBurStr('12');
      setSpo2Target('%94–98 (YBÜ %92–96)');
      setOrdDay('day2');
    } else {
      setOrdMode('bipap');
      setEpapStr('6');
      setIpapStr('14');
      setBurStr('12');
      setSpo2Target('%94–98 (KOAH ise %88–92)');
      setOrdDay('day2');
    }
  };

  const epapNum = parseTrNum(epapStr);
  const ipapNum = parseTrNum(ipapStr);
  const burNum = parseTrNum(burStr);

  const validEpap = !isNaN(epapNum) && epapNum >= 3 && epapNum <= 18;
  const validIpap = ordMode === 'cpap' || (!isNaN(ipapNum) && ipapNum >= 8 && ipapNum <= 32);
  const deltaP = ordMode === 'bipap' && validEpap && validIpap ? ipapNum - epapNum : 0;

  // Critical safety checks
  const isCpapInHypercapnicError = ordMode === 'cpap' && (ordDx === 'copd' || ordDx === 'ohs');
  const isInvalidDeltaPError = ordMode === 'bipap' && validEpap && validIpap && deltaP < 4;
  const isLowEpapSingleLimbError = ordCircuit === 'single_bilevel' && validEpap && epapNum < 4;
  const isHighPostopPeakWarn = ordDx === 'postop' && ((ordMode === 'bipap' && ipapNum > 20) || (ordMode === 'cpap' && epapNum > 12));

  const dxLabels: Record<OrderDx, string> = {
    copd: 'Akut Hiperkapnik KOAH Alevlenmesi (pH ≤ 7,35)',
    acpe: 'Akut Kardiyojenik Pulmoner Ödem (AKPÖ)',
    ohs: 'OHS / Nöromüsküler Hiperkapnik Dekompansasyon',
    postop: 'Postoperatif Akut Hipoksemik Solunum Yetmezliği',
    postext: 'Yüksek Riskli Post-Ekstübasyon Profilaksisi (Hibrit)'
  };

  const ceilingLabels = {
    full: 'Tam Kod — Başarısızlıkta Gecikmeden Entübasyon & IMV',
    dni: 'NIV Tavan Tedavi (DNI — Entübasyon Planlanmıyor, Konfor Öncelikli)',
    trial: 'Yakın Gözlemli Deneme — 1.–2. Saat AKG Sonrası Yeniden Değerlendirme'
  };

  const orderText = useMemo(() => {
    if (!validEpap || !validIpap) {
      return '⚠ Lütfen geçerli EPAP (3–18 cmH₂O) ve IPAP (8–32 cmH₂O) değerleri giriniz.';
    }
    const startIpap = Math.max(epapNum + 5, Math.min(14, ipapNum));
    const modeLine =
      ordMode === 'cpap'
        ? `CPAP: ${fmtTr(epapNum, 0)} cmH₂O (Sabit basınç; hiperkapni veya kas yorgunluğu gelişirse BiPAP ST'ye geç)`
        : `BiPAP ST / PSV+PEEP | Başlangıç: EPAP ${fmtTr(epapNum, 0)} / IPAP ${fmtTr(startIpap, 0)} → Hedef IPAP: ${fmtTr(ipapNum, 0)} cmH₂O (ΔP/PS: ${fmtTr(deltaP, 0)} cmH₂O) | Backup Hız: ${!isNaN(burNum) && burNum > 0 ? `${fmtTr(burNum, 0)}/dk` : '12/dk'}`;

    const circuitSafetyLine =
      ordCircuit === 'dual_icu'
        ? 'Çift Hatlı YBÜ Ventilatörü → YALNIZCA NON-VENTED (Mavi Dirsekli, deliksiz) Maske + Ventilatörde "NIV Modu" AÇIK (HME filtre takma!)'
        : 'Tek Hatlı Portatif Bilevel → ZORUNLU VENTED (Ekshalasyon portlu + Anti-asfiksi valfli) Maske + CO₂ geri solumayı önlemek için EPAP ≥ 4 cmH₂O!';

    const fineLine =
      ordDx === 'copd'
        ? 'Hızlı Rise Time (0,1 sn) | ETS: %40–50 | Ti,max: 1,0–1,2 sn | Hedef VTe: 6–8 mL/kg PBW'
        : 'Orta Rise Time (0,15–0,2 sn) | ETS: %25–30 | VTe kesinlikle < 9,0 mL/kg PBW tutulmalı (P-SILI koruması)';

    const schedMap = {
      day1: `1. GÜN (AKUT FAZ): 16–22 saat/gün kesintisiz. Yalnızca yemek, su, ağız bakımı ve sekresyon için 15–30 dk kısa molalar (molada SpO₂ ${spo2Target} hedefli kontrollü O₂ / HFNC).`,
      day2: '2. GÜN (STABİLİZASYON): 12–14 saat/gün. Gündüz aralıklı (2 saat takılı / 2 saat kapalı) + gece 6–8 saat kesintisiz.',
      day3: '3. GÜN (AZALTMA / SBT): 8–12 saat/gün. Gündüz 4 saatlik NIV’siz denemede pH > 7,35 ve SS < 24/dk ise doğrudan kesme (Sellares 2017) veya son gece nokturnal NIV değerlendirilir.',
      day4: '4. GÜN (SONLANDIRMA): Gündüz tamamen desteksiz spontan solunum + kontrol AKG. Stabilse gece sonrası sonlandırma ve 24–48 saat izlem.',
      acpe_short: 'AKPÖ KISA PROTOKOL: İlk 2–6 saat kesintisiz uygulama + eşzamanlı IV diüretik/nitrat. Dispne, taşipne ve AKG düzelince doğrudan sonlandır.'
    };

    const akgLine =
      ordDay === 'day1' || ordDay === 'acpe_short'
        ? 'İlk 1 saatte 15 dk arayla vital, SS, GKS, maske kaçağı (<25 L/dk) ve VTe kaydı; ardından saatlik izlem. KONTROL AKG: 1. saatte ve 4. saatte.'
        : '2–4 saatte bir vital, SS, GKS ve cilt kontrolü. KONTROL AKG: Gündüz desteksiz 4. saatte ve klinik değişimde.';

    return [
      '=== NON-İNVAZİV VENTİLASYON (NIV) YAPILANDIRILMIŞ DOKTOR İSTEMİ ===',
      `1. ENDİKASYON         : ${dxLabels[ordDx]}`,
      `2. TAVAN TEDAVİ PLANI : ${ceilingLabels[ordCeiling]}`,
      `3. MOD & BASINÇLAR    : ${modeLine}`,
      `   İNCE AYARLAR       : ${fineLine}`,
      `4. DEVRE & MASKE KİLİDİ: ${ordIface} | ${circuitSafetyLine}`,
      '5. CİLT & POZİSYON    : Yatak başı 30–45° (obezitede rampa) | İki parmak kayış kuralı | Burun köprüsü hidrokolloid/köpük | >4–6 sa kullanımda aktif ısıtmalı nemlendirme',
      `6. OKSİJEN HEDEFİ     : SpO₂ ${spo2Target} (Entegre O₂ blender ile titre et; aşırı hiperoksiden kaçın)`,
      `7. GÜNLÜK PROGRAM     : ${schedMap[ordDay]}`,
      `8. İZLEM & AKG        : ${akgLine}`,
      '9. ACİL HEKİM ÇAĞRI   : GKS düşüşü, aktif kusma, KB < 90 mmHg, SS > 35/dk, 1. saat AKG’de pH düşüşü, HACOR > 5 (HACOR-U > 10,5) veya VTe > 9,5 mL/kg PBW durumunda DERHAL hekime haber veriniz.'
    ].join('\n');
  }, [ordDx, ordMode, ordCircuit, ordDay, ordCeiling, ordIface, epapNum, ipapNum, burNum, spo2Target, validEpap, validIpap, deltaP]);

  const handleCopy = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(orderText).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  const fieldCls = `w-full px-3 py-2 rounded-xl border text-xs font-semibold ${
    isDark ? 'bg-slate-950 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
  }`;

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Yapılandırılmış NIV Doktor İstemi (Order) Oluşturucu
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            BTS/ICS 2016 &amp; NCEPOD 2017 standartlarında, devre-maske asfiksi kilidi korumalı kopyalanabilir istem
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => applyDefaultsForDx(ordDx)}
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer ${
              isDark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Varsayılan</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Kopyalandı!' : 'İstemi Kopyala'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">1. Endikasyon</label>
          <select value={ordDx} onChange={(e) => applyDefaultsForDx(e.target.value as OrderDx)} className={fieldCls}>
            <option value="copd">KOAH Alevlenmesi (Akut Hiperkapnik)</option>
            <option value="acpe">Akut Kardiyojenik Pulmoner Ödem (AKPÖ)</option>
            <option value="ohs">OHS / Nöromüsküler Dekompansasyon</option>
            <option value="postop">Postoperatif Hipoksemik Yetmezlik</option>
            <option value="postext">Yüksek Riskli Post-Ekstübasyon Profilaksisi</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">2. Ventilasyon Modu</label>
          <select value={ordMode} onChange={(e) => setOrdMode(e.target.value as OrderMode)} className={fieldCls}>
            <option value="bipap">BiPAP ST / PSV + PEEP (İki Seviyeli)</option>
            <option value="cpap">CPAP (Tek Sabit Basınç)</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">3. Ventilatör &amp; Devre Tipi</label>
          <select value={ordCircuit} onChange={(e) => setOrdCircuit(e.target.value as OrderCircuit)} className={fieldCls}>
            <option value="dual_icu">Çift Hatlı YBÜ Ventilatörü (Non-Vented Maske)</option>
            <option value="single_bilevel">Tek Hatlı Bilevel Cihaz (Vented Maske Zorunlu!)</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">4. Tedavi Günü / Fazı</label>
          <select value={ordDay} onChange={(e) => setOrdDay(e.target.value as typeof ordDay)} className={fieldCls}>
            <option value="day1">1. Gün — Akut Faz (16–22 saat)</option>
            <option value="day2">2. Gün — Stabilizasyon (12–14 saat)</option>
            <option value="day3">3. Gün — Azaltma / SBT (8–12 saat)</option>
            <option value="day4">4. Gün — Sonlandırma (0–8 saat)</option>
            <option value="acpe_short">AKPÖ Kısa Protokol (2–6 saat kesintisiz)</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">5. Tavan Tedavi Planı</label>
          <select value={ordCeiling} onChange={(e) => setOrdCeiling(e.target.value as typeof ordCeiling)} className={fieldCls}>
            <option value="full">Tam Kod (Başarısızlıkta Entübasyon)</option>
            <option value="dni">NIV Tavan Tedavi (DNI)</option>
            <option value="trial">1.–2. Saat AKG Sonrası Konsey</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">6. Arayüz &amp; Hedef SpO₂</label>
          <div className="grid grid-cols-2 gap-1.5">
            <select value={ordIface} onChange={(e) => setOrdIface(e.target.value)} className={fieldCls}>
              <option value="Oronazal Maske (Boy: M)">Oronazal (M)</option>
              <option value="Oronazal Maske (Boy: S)">Oronazal (S)</option>
              <option value="Oronazal Maske (Boy: L)">Oronazal (L)</option>
              <option value="Total Face Maske">Total Face</option>
              <option value="Helmet (Kask)">Helmet (Kask)</option>
            </select>
            <select value={spo2Target} onChange={(e) => setSpo2Target(e.target.value)} className={fieldCls}>
              <option value="%88–92">%88–92 (Hiperkapni)</option>
              <option value="%94–98 (YBÜ %92–96)">%94–98 / %92–96</option>
            </select>
          </div>
        </div>
      </div>

      {/* Pressure & Backup Rate Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
            {ordMode === 'cpap' ? 'CPAP Basıncı (cmH₂O)' : 'EPAP / PEEP (cmH₂O)'}
          </label>
          <input type="text" inputMode="decimal" value={epapStr} onChange={(e) => setEpapStr(e.target.value)} className={`${fieldCls} font-mono`} />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
            Hedef IPAP (cmH₂O) {ordMode === 'bipap' && validEpap && validIpap ? `· ΔP/PS = ${fmtTr(deltaP, 0)}` : ''}
          </label>
          <input
            type="text"
            inputMode="decimal"
            disabled={ordMode === 'cpap'}
            value={ordMode === 'cpap' ? 'CPAP Modu (IPAP Yok)' : ipapStr}
            onChange={(e) => setIpapStr(e.target.value)}
            className={`${fieldCls} font-mono ${ordMode === 'cpap' ? 'opacity-50 cursor-not-allowed' : ''}`}
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
            Backup Solunum Hızı (/dk)
          </label>
          <input
            type="text"
            inputMode="numeric"
            disabled={ordMode === 'cpap'}
            value={ordMode === 'cpap' ? '—' : burStr}
            onChange={(e) => setBurStr(e.target.value)}
            className={`${fieldCls} font-mono ${ordMode === 'cpap' ? 'opacity-50 cursor-not-allowed' : ''}`}
          />
        </div>
      </div>

      {/* Real-time Patient Safety Warnings */}
      {isCpapInHypercapnicError && (
        <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/50 text-rose-900 dark:text-rose-200 text-xs flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <span>
            <strong>KLİNİK GÜVENLİK UYARISI:</strong> Akut hiperkapnik KOAH veya OHS dekompansasyonunda tek başına <strong>CPAP</strong> inspiratuvar basınç desteği (ΔP) sağlamaz ve solunum kası yorgunluğunu derinleştirir! Lütfen modu <strong>BiPAP ST / PSV+PEEP</strong> olarak seçiniz.
          </span>
        </div>
      )}
      {isInvalidDeltaPError && (
        <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/50 text-rose-900 dark:text-rose-200 text-xs flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <span>
            <strong>BASINÇ FARKI (ΔP) HATASI:</strong> BiPAP modunda etkili ventilasyon için IPAP değeri EPAP’tan en az <strong>4–6 cmH₂O</strong> büyük olmalıdır (mevcut ΔP: {fmtTr(deltaP, 0)} cmH₂O).
          </span>
        </div>
      )}
      {isLowEpapSingleLimbError && (
        <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/50 text-rose-900 dark:text-rose-200 text-xs flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <span>
            <strong>CO₂ GERİ SOLUMA (REBREATHING) RİSKİ:</strong> Tek hatlı Bilevel devrelerde ekshalasyon portundan CO₂’nin dışarı süpürülebilmesi için EPAP kesinlikle <strong>≥ 4 cmH₂O</strong> olmalıdır!
          </span>
        </div>
      )}
      {isHighPostopPeakWarn && (
        <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <span>
            <strong>Anastomoz Güvenliği Uyarısı:</strong> Yakın dönem üst GİS / özofagus / bariatrik cerrahi öyküsü varsa aerofaji ve dikiş hattı gerilimini önlemek için toplam pik basınç (IPAP) <strong>&lt; 20 cmH₂O</strong> tutulmalıdır.
          </span>
        </div>
      )}

      <pre
        className={`p-3.5 sm:p-4 rounded-xl border-l-4 border-sky-500 font-mono text-[11.5px] leading-relaxed whitespace-pre-wrap overflow-x-auto ${
          isDark ? 'bg-slate-950 text-slate-200 border border-slate-800' : 'bg-slate-50 text-slate-800 border border-slate-200'
        }`}
      >
        {orderText}
      </pre>
    </div>
  );
};

// ============================================================================
// 3. WEANING READINESS & 5-7th DAY PSEUDO-CHRONICITY EVALUATORS
// ============================================================================
export const NivWeaningAndChronicityPanel: React.FC<ToolProps> = ({ isDark }) => {
  // Weaning evaluator state
  const [wnDay, setWnDay] = useState<number>(2);
  const [wnHighRisk, setWnHighRisk] = useState<boolean>(false);
  const [wnCauseOk, setWnCauseOk] = useState<boolean>(true);
  const [wnPhOk, setWnPhOk] = useState<boolean>(true);
  const [wnRrOk, setWnRrOk] = useState<boolean>(true);
  const [wnHemoOk, setWnHemoOk] = useState<boolean>(true);

  const allWeanMet = wnCauseOk && wnPhOk && wnRrOk && wnHemoOk;

  // Chronicity / Pseudo-chronicity state
  const [chrAlkalosis, setChrAlkalosis] = useState<boolean>(true);
  const [chrElectrolyte, setChrElectrolyte] = useState<boolean>(false);
  const [chrFluidInf, setChrFluidInf] = useState<boolean>(false);
  const [chrTech, setChrTech] = useState<boolean>(false);
  const [chrDay16, setChrDay16] = useState<boolean>(false);
  const [chrNmd, setChrNmd] = useState<boolean>(false);

  const revCount = [chrAlkalosis, chrElectrolyte, chrFluidInf, chrTech].filter(Boolean).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Left: Weaning Evaluator */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}
      >
        <div className="pb-2.5 border-b border-slate-200 dark:border-slate-800">
          <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            NIV Weaning (Ayırma) Karar Değerlendiricisi
          </h4>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Sellares et al. (ERJ 2017) Doğrudan Kesme vs BTS/ICS Kademeli Azaltma
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div>
            <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Mevcut Tedavi Günü</label>
            <select
              value={wnDay}
              onChange={(e) => setWnDay(parseInt(e.target.value, 10))}
              className={`w-full px-2.5 py-2 rounded-lg border text-xs font-semibold ${
                isDark ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
              }`}
            >
              <option value={1}>1. Gün (&lt; 24 saat)</option>
              <option value={2}>2–3. Gün (24–72 saat)</option>
              <option value={4}>4. Gün</option>
              <option value={6}>≥ 5–7. Gün (Uzamış)</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Relaps Risk Profili</label>
            <select
              value={wnHighRisk ? 'high' : 'std'}
              onChange={(e) => setWnHighRisk(e.target.value === 'high')}
              className={`w-full px-2.5 py-2 rounded-lg border text-xs font-semibold ${
                isDark ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
              }`}
            >
              <option value="std">Standart Risk</option>
              <option value="high">Yüksek Risk (Başlangıç pH&lt;7,25 / OHS / İleri KOAH)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          {[
            { label: 'Tetikleyici neden kontrol altında', val: wnCauseOk, set: setWnCauseOk },
            { label: '4 sa desteksiz denemede pH > 7,35', val: wnPhOk, set: setWnPhOk },
            { label: 'SS < 24/dk & yardımcı kas yok', val: wnRrOk, set: setWnRrOk },
            { label: 'Hemodinami stabil & FiO₂ ≤ 0,40', val: wnHemoOk, set: setWnHemoOk }
          ].map((item) => (
            <label
              key={item.label}
              className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer ${
                item.val
                  ? isDark
                    ? 'bg-emerald-950/25 border-emerald-800/70 text-emerald-200'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : isDark
                    ? 'bg-slate-950/60 border-slate-800 text-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              <input
                type="checkbox"
                checked={item.val}
                onChange={(e) => item.set(e.target.checked)}
                className="accent-teal-600 w-4 h-4 shrink-0"
              />
              <span className="font-medium leading-snug">{item.label}</span>
            </label>
          ))}
        </div>

        <div
          className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
            wnDay >= 6 && !allWeanMet
              ? isDark
                ? 'bg-rose-950/30 border-rose-800 text-rose-200'
                : 'bg-rose-50 border-rose-200 text-rose-950'
              : wnDay === 1
                ? isDark
                  ? 'bg-amber-950/25 border-amber-800 text-amber-200'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
                : allWeanMet && !wnHighRisk
                  ? isDark
                    ? 'bg-emerald-950/30 border-emerald-700 text-emerald-200'
                    : 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : isDark
                    ? 'bg-sky-950/30 border-sky-800 text-sky-200'
                    : 'bg-sky-50 border-sky-200 text-sky-950'
          }`}
        >
          {wnDay >= 6 && !allWeanMet ? (
            <>
              <strong className="block text-sm mb-1">🔴 UZAMIŞ NIV BAĞIMLILIĞI (≥ 5–7. Gün)</strong>
              Sağdaki <strong>Sahte vs Gerçek Kronikleşme</strong> panelinden önce metabolik alkaloz, elektrolit ve sıvı yükünü dışlayın; geri döndürülebilir neden yoksa hastane içi ev tipi HMV geçişini başlatın.
            </>
          ) : wnDay === 1 ? (
            <>
              <strong className="block text-sm mb-1">🟡 AKUT FAZ (1. Gün — Kesintisiz Sürdür)</strong>
              AKPÖ dışındaki akut hiperkapnik tabloda ilk 24 saatte erken kesme relaps riskini artırır; 16–22 saat destekte tutun.
            </>
          ) : allWeanMet && !wnHighRisk ? (
            <>
              <strong className="block text-sm mb-1">🟢 DOĞRUDAN KESMEYE UYGUN (Sellares, ERJ 2017)</strong>
              Hasta 4 saatlik desteksiz spontan solunumda tüm kriterleri sağlıyor: ek 3 gece nokturnal NIV uzatmadan doğrudan kesilip 24–48 saat yakın izlenebilir (yatış süresini kısaltır, relapsı artırmaz).
            </>
          ) : allWeanMet && wnHighRisk ? (
            <>
              <strong className="block text-sm mb-1">🔵 KADEMELİ AZALTMA ÖNERİLİR (BTS/ICS Protokolü)</strong>
              Yüksek relaps riski nedeniyle önce gündüz saatlerini azaltın (2 sa takılı / 2 sa kapalı → ertesi gün yalnız gece 6–8 sa), en son gece desteğini kesin.
            </>
          ) : (
            <>
              <strong className="block text-sm mb-1">🟠 HENÜZ WEANING’E HAZIR DEĞİL</strong>
              Eksik kalan kriteri (asidoz, taşipne, altta yatan tetikleyici) optimize edip 12–24 saat sonra 4 saatlik desteksiz denemeyi tekrarlayın.
            </>
          )}
        </div>
      </div>

      {/* Right: Pseudo-Chronicity vs True HMV Scanner */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}
      >
        <div className="pb-2.5 border-b border-slate-200 dark:border-slate-800">
          <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            5–7. Günde Ayrılamayan Hasta: Sahte vs Gerçek Kronikleşme Tarayıcısı
          </h4>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Ev tipi BiPAP raporu çıkarmadan önce iyatrojenik ve geri döndürülebilir engelleri eleyin
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2 text-xs">
          {[
            {
              label: 'Metabolik alkaloz (HCO₃⁻ > 35 mEq/L, pH > 7,38 — loop diüretik / steroid)',
              val: chrAlkalosis,
              set: setChrAlkalosis
            },
            {
              label: 'Elektrolit / endokrin açık (K⁺, Mg²⁺, PO₄³⁻ düşüklüğü veya hipotiroidi)',
              val: chrElectrolyte,
              set: setChrElectrolyte
            },
            {
              label: 'Sıvı yükü, plevral efüzyon, mukus tıkacı veya atlanmış enfeksiyon',
              val: chrFluidInf,
              set: setChrFluidInf
            },
            {
              label: 'Teknik engel: Düşük ΔP (IPAP < 16), yüksek kaçak veya çözülmemiş asenkroni',
              val: chrTech,
              set: setChrTech
            },
            {
              label: 'Gündüz de > 16 saat/gün NIV bağımlılığı veya bulber sekresyon birikimi',
              val: chrDay16,
              set: setChrDay16
            },
            {
              label: 'Altta yatan Nöromüsküler Hastalık (ALS/DMD) veya ağır Kifoskolyoz',
              val: chrNmd,
              set: setChrNmd
            }
          ].map((item) => (
            <label
              key={item.label}
              className={`flex items-center gap-2.5 p-2 rounded-xl border cursor-pointer ${
                item.val
                  ? isDark
                    ? 'bg-amber-950/25 border-amber-800/70 text-amber-200'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                  : isDark
                    ? 'bg-slate-950/60 border-slate-800 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <input
                type="checkbox"
                checked={item.val}
                onChange={(e) => item.set(e.target.checked)}
                className="accent-amber-500 w-4 h-4 shrink-0"
              />
              <span className="leading-snug">{item.label}</span>
            </label>
          ))}
        </div>

        <div
          className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
            revCount > 0
              ? isDark
                ? 'bg-amber-950/30 border-amber-700 text-amber-100'
                : 'bg-amber-50 border-amber-300 text-amber-950'
              : chrDay16
                ? isDark
                  ? 'bg-rose-950/30 border-rose-700 text-rose-100'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
                : isDark
                  ? 'bg-emerald-950/30 border-emerald-700 text-emerald-100'
                  : 'bg-emerald-50 border-emerald-300 text-emerald-950'
          }`}
        >
          {revCount > 0 ? (
            <>
              <strong className="block text-sm mb-1">⚠ 1. AŞAMA: SAHTE KRONİKLEŞME ({revCount} Geri Döndürülebilir Engel)</strong>
              Ev tipi HMV kararı vermeden önce işaretli {revCount} nedeni düzeltin! Özellikle <strong>metabolik alkalozda</strong> KCl/Cl⁻ replasmanı (+ seçilmiş olguda Asetazolamid 250–500 mg/gün) HCO₃⁻’ı düşürerek santral solunum dürtüsünü geri getirir.
            </>
          ) : chrDay16 ? (
            <>
              <strong className="block text-sm mb-1">🔴 3. AŞAMA: AĞIR GÜNDÜZ BAĞIMLILIĞI (&gt; 16 sa/gün)</strong>
              YBÜ + Göğüs + Evde Sağlık + Palyatif konseyi toplayın:{' '}
              {chrNmd
                ? 'Bilinci açık NMD’de gündüz Ağızlık (Mouthpiece) NIV + MI-E öksürük cihazı; bulber tutulum varsa elektif trakeostomi görüşülür.'
                : 'Elektif trakeostomi + ev tipi IMV veya hasta istemiyorsa dispne/konfor odaklı palyatif NIV planlanır.'}
            </>
          ) : chrNmd ? (
            <>
              <strong className="block text-sm mb-1">🔵 2. AŞAMA: NMD / KİFOSKOLYOZ → KESİNTİSİZ EV HMV GEÇİŞİ</strong>
              Nöromüsküler ve göğüs duvarı hastalıklarında akut atak sonrası gece NIV kesilmeden doğrudan ev tipi BiPAP ST / AVAPS + MI-E eğitimine geçilir.
            </>
          ) : (
            <>
              <strong className="block text-sm mb-1">🟢 2. AŞAMA: GERÇEK KRONİK HİPERKAPNİ → EV TİPİ HMV ADAPTASYONU</strong>
              Geri döndürülebilir nedenler dışlandı: YBÜ ventilatöründen ev tipi <strong>Yüksek Yoğunluklu BiPAP ST</strong> (IPAP 18–28) veya OHS’de BiPAP ST/AVAPS’a geçip hastanede 2–3 gece adaptasyonla taburculuk planlanır.
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. FOUR-TAB BEDSIDE CALCULATOR SUITE (HACOR-U, CLASSIC HACOR, PBW/P-SILI, ROX)
// ============================================================================
type CalcTabId = 'hacoru' | 'hacor' | 'pbw' | 'rox';
type HacorUDx = 'other' | 'pna' | 'ards' | 'pna_ards' | 'cpe';

export const NivCalculatorSuite: React.FC<ToolProps> = ({ isDark }) => {
  const [tab, setTab] = useState<CalcTabId>('hacoru');

  // Shared / HACOR-U & Classic HACOR inputs
  const [hrPts, setHrPts] = useState<number>(0);
  const [phPts, setPhPts] = useState<number>(0);
  const [gcsPts, setGcsPts] = useState<number>(0);
  const [pfPts, setPfPts] = useState<number>(2);
  const [rrPts, setRrPts] = useState<number>(1);
  const [sofaStr, setSofaStr] = useState<string>('4');
  const [huDx, setHuDx] = useState<HacorUDx>('pna');
  const [huImmuno, setHuImmuno] = useState<boolean>(false);
  const [huSepticShock, setHuSepticShock] = useState<boolean>(false);

  const baseHacor = hrPts + phPts + gcsPts + pfPts + rrPts;
  const parsedSofa = parseInt(sofaStr.trim(), 10);
  const safeSofa = !isNaN(parsedSofa) ? Math.max(0, Math.min(24, parsedSofa)) : 0;

  const dxAdjustMap: Record<HacorUDx, number> = {
    other: 0,
    pna: 2.5,
    ards: 3.0,
    pna_ards: 5.5,
    cpe: -4.0
  };
  const hacorUTotal =
    baseHacor +
    0.5 * safeSofa +
    dxAdjustMap[huDx] +
    (huImmuno ? 1.5 : 0) +
    (huSepticShock ? 2.5 : 0);

  // PBW & P-SILI inputs
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [heightStr, setHeightStr] = useState<string>('175');
  const [vteStr, setVteStr] = useState<string>('680');
  const [isHelmet, setIsHelmet] = useState<boolean>(false);

  const heightCm = parseTrNum(heightStr);
  const vteMl = parseTrNum(vteStr);
  const validHeight = !isNaN(heightCm) && heightCm >= 120 && heightCm <= 230;
  const pbwKg = validHeight ? Math.max(30, (sex === 'male' ? 50 : 45.5) + 0.91 * (heightCm - 152.4)) : 0;
  const vtePerKg = validHeight && !isNaN(vteMl) && vteMl > 0 ? vteMl / pbwKg : NaN;

  // ROX & P/F & A-a inputs
  const [spo2Str, setSpo2Str] = useState<string>('93');
  const [fio2Str, setFio2Str] = useState<string>('50');
  const [rrRoxStr, setRrRoxStr] = useState<string>('26');
  const [pao2Str, setPao2Str] = useState<string>('85');
  const [paco2Str, setPaco2Str] = useState<string>('40');

  const spo2 = parseTrNum(spo2Str);
  const fio2Pct = parseTrNum(fio2Str);
  const rrRox = parseTrNum(rrRoxStr);
  const pao2 = parseTrNum(pao2Str);
  const paco2 = parseTrNum(paco2Str);

  const validRox =
    !isNaN(spo2) && spo2 >= 50 && spo2 <= 100 && !isNaN(fio2Pct) && fio2Pct >= 21 && fio2Pct <= 100 && !isNaN(rrRox) && rrRox >= 4 && rrRox <= 70;
  const fio2Frac = validRox ? fio2Pct / 100 : 0.21;
  const sfRatio = validRox ? spo2 / fio2Frac : NaN;
  const roxVal = validRox ? sfRatio / rrRox : NaN;
  const pfRatio = validRox && !isNaN(pao2) && pao2 > 0 ? pao2 / fio2Frac : NaN;
  const alveolarPo2 = validRox && !isNaN(paco2) && paco2 > 0 ? fio2Frac * (760 - 47) - paco2 / 0.8 : NaN;
  const aaGrad = !isNaN(alveolarPo2) && !isNaN(pao2) && pao2 > 0 ? alveolarPo2 - pao2 : NaN;
  const isImpossibleAbg = !isNaN(aaGrad) && aaGrad < -5;

  const inputCls = `w-full px-3 py-2 rounded-xl border text-xs font-semibold ${
    isDark ? 'bg-slate-950 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
  }`;

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-xl ${isDark ? 'bg-teal-500/15 text-teal-400' : 'bg-teal-50 text-teal-700'}`}>
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Yatak Başı NIV Başarısızlık &amp; Akciğer Koruma Hesaplayıcı Paketi
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Updated HACOR (2022) · Klasik HACOR (2017) · PBW &amp; P-SILI · ROX / P-F / A-a Gradiyenti
            </p>
          </div>
        </div>
      </div>

      {/* 4 Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-1.5">
        {[
          { id: 'hacoru' as const, label: '1. Updated HACOR (2022)' },
          { id: 'hacor' as const, label: '2. Klasik HACOR (2017)' },
          { id: 'pbw' as const, label: '3. PBW & P-SILI (VTe)' },
          { id: 'rox' as const, label: '4. ROX · P/F · A-a' }
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`py-2 px-3 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
              tab === t.id
                ? 'bg-teal-600 border-teal-500 text-white shadow-xs'
                : isDark
                  ? 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1 & TAB 2: SHARED PHYSIOLOGICAL HACOR INPUTS */}
      {(tab === 'hacoru' || tab === 'hacor') && (
        <div className="space-y-4">
          {tab === 'hacoru' ? (
            <div
              className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                isDark ? 'bg-sky-950/25 border-sky-800/60 text-sky-200' : 'bg-sky-50 border-sky-200 text-sky-950'
              }`}
            >
              <Info className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
              <span>
                <strong>Kohort Uyarısı (Duan et al., Crit Care 2022):</strong> Updated HACOR yalnızca <strong>Akut Hipoksemik Solunum Yetmezliği (AHRF)</strong> için geliştirilmiştir (KOAH hastaları çalışma dışı bırakılmıştır!). Hiperkapnik KOAH hastasında <strong>2. Sekme (Klasik HACOR)</strong> ve pH yanıtını kullanınız.
              </span>
            </div>
          ) : (
            <div
              className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                isDark ? 'bg-teal-950/25 border-teal-800/60 text-teal-200' : 'bg-teal-50 border-teal-200 text-teal-950'
              }`}
            >
              <Info className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
              <span>
                <strong>Klasik HACOR (Duan et al., ICM 2017 · 0–25 puan):</strong> NIV’in 1. saatinde <strong>&gt; 5 puan</strong> yüksek başarısızlık riskini gösterir; hem KOAH hem hipoksemik/AKPÖ kohortlarında yaygın kullanılır.
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">H — Kalp Hızı (/dk)</label>
              <select value={hrPts} onChange={(e) => setHrPts(Number(e.target.value))} className={inputCls}>
                <option value={0}>≤ 120 (0)</option>
                <option value={1}>≥ 121 (+1)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">A — Arteriyel pH</label>
              <select value={phPts} onChange={(e) => setPhPts(Number(e.target.value))} className={inputCls}>
                <option value={0}>≥ 7,35 (0)</option>
                <option value={2}>7,30 – 7,34 (+2)</option>
                <option value={3}>7,25 – 7,29 (+3)</option>
                <option value={4}>&lt; 7,25 (+4)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">C — GKS (Bilinç)</label>
              <select value={gcsPts} onChange={(e) => setGcsPts(Number(e.target.value))} className={inputCls}>
                <option value={0}>15 (0)</option>
                <option value={2}>13 – 14 (+2)</option>
                <option value={5}>11 – 12 (+5)</option>
                <option value={10}>≤ 10 (+10)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">O — PaO₂ / FiO₂</label>
              <select value={pfPts} onChange={(e) => setPfPts(Number(e.target.value))} className={inputCls}>
                <option value={0}>&gt; 200 (0)</option>
                <option value={2}>176 – 200 (+2)</option>
                <option value={3}>151 – 175 (+3)</option>
                <option value={4}>126 – 150 (+4)</option>
                <option value={5}>101 – 125 (+5)</option>
                <option value={6}>≤ 100 (+6)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">R — Solunum Sayısı</label>
              <select value={rrPts} onChange={(e) => setRrPts(Number(e.target.value))} className={inputCls}>
                <option value={0}>≤ 30 (0)</option>
                <option value={1}>31 – 35 (+1)</option>
                <option value={2}>36 – 40 (+2)</option>
                <option value={3}>41 – 45 (+3)</option>
                <option value={4}>≥ 46 (+4)</option>
              </select>
            </div>
          </div>

          {tab === 'hacoru' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Bazal SOFA Skoru (0–24 tam sayı · ×0,5)
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={sofaStr}
                  onChange={(e) => setSofaStr(e.target.value)}
                  className={`${inputCls} font-mono`}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Primer Etiyoloji (Çelişkili tanı seçimini önlemek için tekli seçim)
                </label>
                <select value={huDx} onChange={(e) => setHuDx(e.target.value as HacorUDx)} className={inputCls}>
                  <option value="other">Diğer Hipoksemik Neden / Ekstrapulmoner (0 puan)</option>
                  <option value="pna">Pnömoni — ARDS Kriterleri Yok (+2,5 puan)</option>
                  <option value="ards">Pulmoner ARDS — Pnömoni Dışı Aspirasyon/Kontüzyon (+3,0 puan)</option>
                  <option value="pna_ards">Pnömoni Kaynaklı Pulmoner ARDS (+2,5 + 3,0 = +5,5 puan)</option>
                  <option value="cpe">Akut Kardiyojenik Pulmoner Ödem — İzole (−4,0 puan)</option>
                </select>
              </div>

              <label
                className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                  huImmuno
                    ? 'bg-amber-500/15 border-amber-500 text-amber-800 dark:text-amber-200'
                    : isDark
                      ? 'bg-slate-950/60 border-slate-800 text-slate-300'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <input
                  type="checkbox"
                  checked={huImmuno}
                  onChange={(e) => setHuImmuno(e.target.checked)}
                  className="accent-teal-600 w-4 h-4"
                />
                <span>İmmünsüpresyon (+1,5)</span>
              </label>

              <label
                className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-semibold cursor-pointer sm:col-span-2 ${
                  huSepticShock
                    ? 'bg-rose-500/15 border-rose-500 text-rose-800 dark:text-rose-200'
                    : isDark
                      ? 'bg-slate-950/60 border-slate-800 text-slate-300'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <input
                  type="checkbox"
                  checked={huSepticShock}
                  onChange={(e) => setHuSepticShock(e.target.checked)}
                  className="accent-rose-600 w-4 h-4"
                />
                <span>Septik Şok (+2,5)</span>
              </label>
            </div>
          )}

          {/* Result Bar */}
          {tab === 'hacoru' ? (
            <div
              className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                hacorUTotal > 10.5
                  ? isDark
                    ? 'bg-rose-950/35 border-rose-700 text-rose-100'
                    : 'bg-rose-50 border-rose-300 text-rose-950'
                  : hacorUTotal >= 7.5
                    ? isDark
                      ? 'bg-amber-950/30 border-amber-700 text-amber-100'
                      : 'bg-amber-50 border-amber-300 text-amber-950'
                    : isDark
                      ? 'bg-emerald-950/30 border-emerald-700 text-emerald-100'
                      : 'bg-emerald-50 border-emerald-300 text-emerald-950'
              }`}
            >
              <div>
                <div className="text-lg sm:text-xl font-black font-mono">
                  HACOR-U: {fmtTr(hacorUTotal, 1)} puan
                </div>
                <div className="text-[11px] opacity-80 font-mono">
                  (Klasik HACOR: {baseHacor} + 0,5×SOFA [{fmtTr(0.5 * safeSofa, 1)}] + Klinik [{fmtTr(hacorUTotal - baseHacor - 0.5 * safeSofa, 1)}])
                </div>
              </div>
              <div className="text-xs leading-relaxed sm:max-w-xl">
                {hacorUTotal > 14 ? (
                  <>
                    <strong>🔴 ÇOK YÜKSEK RİSK (&gt; 14 · Başarısızlık %83,7):</strong> 1.–2. saatte NIV başarısızlığı neredeyse kesindir. Gecikmeden entübasyon (PREOXI ile) ve akciğer koruyucu IMV uygulayın!
                  </>
                ) : hacorUTotal > 10.5 ? (
                  <>
                    <strong>🔴 YÜKSEK RİSK (11 – 14 · Başarısızlık %67,1):</strong> Entübasyon hazırlığı yapın; hızlı klinik düzelme yoksa erken invaziv ventilasyona geçin.
                  </>
                ) : hacorUTotal >= 7.5 ? (
                  <>
                    <strong>🟡 ORTA RİSK (7,5 – 10,5 · Başarısızlık %38,2):</strong> Maske kaçağı, asenkroni ve VTe’yi derhal optimize edip 30–60 dk sonra yeniden skorlayın.
                  </>
                ) : (
                  <>
                    <strong>🟢 DÜŞÜK RİSK (≤ 7 · Başarısızlık %12,4):</strong>{' '}
                    {hacorUTotal < 0
                      ? 'AKPÖ düzeltmesi (−4) nedeniyle skor 0’ın altındadır; AKPÖ’de NIV başarısı çok yüksektir, yakın izlemle sürdürün.'
                      : 'Standart yoğun bakım izlemi ve seri AKG kontrolü ile NIV sürdürülebilir.'}
                  </>
                )}
              </div>
            </div>
          ) : (
            <div
              className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                baseHacor > 5
                  ? isDark
                    ? 'bg-rose-950/35 border-rose-700 text-rose-100'
                    : 'bg-rose-50 border-rose-300 text-rose-950'
                  : baseHacor >= 4
                    ? isDark
                      ? 'bg-amber-950/30 border-amber-700 text-amber-100'
                      : 'bg-amber-50 border-amber-300 text-amber-950'
                    : isDark
                      ? 'bg-emerald-950/30 border-emerald-700 text-emerald-100'
                      : 'bg-emerald-50 border-emerald-300 text-emerald-950'
              }`}
            >
              <div className="text-lg sm:text-xl font-black font-mono">Klasik HACOR: {baseHacor} / 25</div>
              <div className="text-xs leading-relaxed sm:max-w-xl">
                {baseHacor > 5 ? (
                  <>
                    <strong>🔴 YÜKSEK BAŞARISIZLIK RİSKİ (&gt; 5 puan):</strong> 1. saatte &gt;%80 tanısal doğrulukla NIV başarısızlığını öngörür; gecikmiş entübasyondan kaçının!
                  </>
                ) : baseHacor >= 4 ? (
                  <>
                    <strong>🟡 SINIRDA RİSK (4 – 5 puan):</strong> Kaçak, EPAP/IPAP ve asenkroniyi düzeltip 30–60 dk sonra AKG ve HACOR tekrarlayın.
                  </>
                ) : (
                  <>
                    <strong>🟢 DÜŞÜK RİSK (0 – 3 puan):</strong> NIV yanıtı olumlu; rutin izleme devam edin.
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: PBW & P-SILI */}
      {tab === 'pbw' && (
        <div className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Cinsiyet</label>
              <select value={sex} onChange={(e) => setSex(e.target.value as 'male' | 'female')} className={inputCls}>
                <option value="male">Erkek</option>
                <option value="female">Kadın</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Boy (cm · 120–230)</label>
              <input type="text" inputMode="decimal" value={heightStr} onChange={(e) => setHeightStr(e.target.value)} className={`${inputCls} font-mono`} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Ekspire Edilen VTe (mL)</label>
              <input type="text" inputMode="decimal" value={vteStr} onChange={(e) => setVteStr(e.target.value)} className={`${inputCls} font-mono`} />
            </div>
            <div className="flex items-end">
              <label
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                  isHelmet
                    ? 'bg-amber-500/15 border-amber-500 text-amber-800 dark:text-amber-200'
                    : isDark
                      ? 'bg-slate-950 border-slate-800 text-slate-300'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <input type="checkbox" checked={isHelmet} onChange={(e) => setIsHelmet(e.target.checked)} className="accent-amber-500 w-4 h-4" />
                <span>Helmet (Kask) Takılı</span>
              </label>
            </div>
          </div>

          {!validHeight ? (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200">
              Geçerli boy (120–230 cm) giriniz. (Akciğer hacmi gerçek kiloya değil, boy ve cinsiyete bağlıdır!)
            </div>
          ) : (
            <div
              className={`p-4 rounded-xl border space-y-2 text-xs ${
                !isNaN(vtePerKg) && vtePerKg > 9.5
                  ? isDark
                    ? 'bg-rose-950/35 border-rose-700 text-rose-100'
                    : 'bg-rose-50 border-rose-300 text-rose-950'
                  : !isNaN(vtePerKg) && vtePerKg > 8.0
                    ? isDark
                      ? 'bg-amber-950/30 border-amber-700 text-amber-100'
                      : 'bg-amber-50 border-amber-300 text-amber-950'
                    : isDark
                      ? 'bg-emerald-950/25 border-emerald-800 text-emerald-100'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-950'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-lg font-black font-mono">PBW: {fmtTr(pbwKg, 1)} kg</span>
                <span className="font-mono font-bold">
                  Hedef 6–8 mL/kg: {Math.round(pbwKg * 6)} – {Math.round(pbwKg * 8)} mL · P-SILI Sınırı (&gt;9,5): &gt;{Math.round(pbwKg * 9.5)} mL
                </span>
              </div>
              {!isNaN(vtePerKg) && (
                <div className="leading-relaxed">
                  Ölçülen VTe: <strong className="font-mono">{fmtTr(vtePerKg, 1)} mL/kg PBW</strong> —{' '}
                  {vtePerKg > 9.5
                    ? '🔴 AĞIR P-SILI RİSKİ (Carteaux et al., CCM 2016): De novo hipoksemide PS düşürmeye rağmen >9,5 mL/kg sürüyorsa entübasyonu geciktirmeyin!'
                    : vtePerKg > 8.0
                      ? '🟡 Sınırda yüksek tidal volüm: PS ayarını, kaçak kompanzasyonunu ve hastanın solunum dürtüsünü kontrol edin.'
                      : '🟢 Akciğer koruyucu tidal volüm aralığında.'}
                </div>
              )}
              {isHelmet && (
                <div className="p-2.5 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-950 dark:text-amber-100 font-semibold">
                  ⚠ HELMET FİZİK UYARISI: Kaskın yumuşak duvarları her solukta esnediği için ventilatör ekranındaki VTe hastanın gerçek akciğer tidal volümünü YANSITMAZ (yapay yüksek ölçer)!
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: ROX, S/F, P/F & A-a GRADIENT */}
      {tab === 'rox' && (
        <div className="space-y-3.5">
          <div
            className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
              isDark ? 'bg-amber-950/25 border-amber-800/60 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>
              <strong>Validasyon Notu (Roca et al., AJRCCM 2019):</strong> ROX kesim noktaları (≥ 4,88 vs &lt; 2,85 / 3,47 / 3,85) <strong>HFNC (Yüksek Akımlı Nazal Oksijen)</strong> veya NIV mola dönemleri için valide edilmiştir. Aktif yüz maskesi NIV altında birincil başarısızlık skoru <strong>HACOR / HACOR-U</strong>’dur!
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">SpO₂ (%)</label>
              <input type="text" inputMode="decimal" value={spo2Str} onChange={(e) => setSpo2Str(e.target.value)} className={`${inputCls} font-mono`} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">FiO₂ (% · 21–100)</label>
              <input type="text" inputMode="decimal" value={fio2Str} onChange={(e) => setFio2Str(e.target.value)} className={`${inputCls} font-mono`} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Solunum Sayısı (/dk)</label>
              <input type="text" inputMode="decimal" value={rrRoxStr} onChange={(e) => setRrRoxStr(e.target.value)} className={`${inputCls} font-mono`} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">PaO₂ (mmHg · Ops.)</label>
              <input type="text" inputMode="decimal" value={pao2Str} onChange={(e) => setPao2Str(e.target.value)} className={`${inputCls} font-mono`} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">PaCO₂ (mmHg · Ops.)</label>
              <input type="text" inputMode="decimal" value={paco2Str} onChange={(e) => setPaco2Str(e.target.value)} className={`${inputCls} font-mono`} />
            </div>
          </div>

          {!validRox ? (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200">
              Geçerli SpO₂ (50–100), FiO₂ (%21–100) ve Solunum Sayısı (4–70/dk) giriniz.
            </div>
          ) : (
            <div className="space-y-2.5 text-xs">
              {spo2 >= 98 && (
                <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-900 dark:text-amber-200 font-semibold">
                  ⚠ SpO₂ ≥ %98 iken oksihemoglobin eğrisi düzleştiği için SpO₂/FiO₂ (S/F) ve ROX gerçek şantı olduğundan iyi gösterebilir (Global ARDS 2024 kuralı: S/F için SpO₂ ≤ %97 olmalıdır).
                </div>
              )}
              {isImpossibleAbg && (
                <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/50 text-rose-900 dark:text-rose-200 font-bold">
                  ⛔ FİZYOLOJİK UYUMSUZLUK: Girilen FiO₂ (%{fmtTr(fio2Pct, 0)}) ve PaCO₂ ile hesaplanan alveoler PAO₂ ({fmtTr(alveolarPo2, 0)} mmHg), girilen arteriyel PaO₂’den ({fmtTr(pao2, 0)} mmHg) düşüktür! Cihaz gerçek FiO₂’sini veya kan gazını kontrol edin.
                </div>
              )}

              <div
                className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  roxVal >= 4.88
                    ? isDark
                      ? 'bg-emerald-950/30 border-emerald-700 text-emerald-100'
                      : 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : roxVal >= 3.85
                      ? isDark
                        ? 'bg-amber-950/30 border-amber-700 text-amber-100'
                        : 'bg-amber-50 border-amber-300 text-amber-950'
                      : isDark
                        ? 'bg-rose-950/35 border-rose-700 text-rose-100'
                        : 'bg-rose-50 border-rose-300 text-rose-950'
                }`}
              >
                <div>
                  <div className="text-lg sm:text-xl font-black font-mono">ROX: {fmtTr(roxVal, 2)}</div>
                  <div className="text-[11px] font-mono mt-0.5">
                    S/F: {fmtTr(sfRatio, 0)}
                    {!isNaN(pfRatio) ? ` · P/F: ${fmtTr(pfRatio, 0)} mmHg` : ''}
                    {!isNaN(aaGrad) && !isImpossibleAbg ? ` · A-a: ${fmtTr(Math.max(0, aaGrad), 1)} mmHg` : ''}
                  </div>
                </div>
                <div className="sm:max-w-lg leading-relaxed">
                  {roxVal >= 4.88 ? (
                    <>
                      <strong>🟢 Düşük Entübasyon Riski (ROX ≥ 4,88):</strong> 2., 6. ve 12. saatlerde HFNC/mola yanıtı olumlu.
                    </>
                  ) : roxVal >= 3.85 ? (
                    <>
                      <strong>🟡 Gri Zon (3,85 – 4,87):</strong> 1–2 saat içinde ROX trendini ve solunum işini yeniden değerlendirin.
                    </>
                  ) : (
                    <>
                      <strong>🔴 Yüksek Başarısızlık Riski (&lt; 3,85):</strong> Roca eşikleri: 2. sa &lt; 2,85 · 6. sa &lt; 3,47 · 12. sa &lt; 3,85 → Entübasyon geciktirilmemelidir!
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 5. LIVE SVG VENTILATOR WAVEFORM SIMULATOR (DISTINCT FIXED TRACES PER PVA!)
// ============================================================================
type WaveKey = 'normal' | 'delayed' | 'ineffective' | 'auto' | 'starvation' | 'double';

interface WaveSpec {
  label: string;
  title: string;
  titleFixed: string;
  readouts: string[];
  readoutsFixed: string[];
  paw: string;
  flow: string;
  pawFixed: string;
  flowFixed: string;
  peepY?: number;
  peepYFixed?: number;
  markers: { x: number; y: number; label: string }[];
  caption: string;
  captionFixed: string;
}

const WAVE_SPECS: Record<WaveKey, WaveSpec> = {
  normal: {
    label: 'Normal Senkron',
    title: 'NIV-PSV · Normal Hasta-Ventilatör Senkronisi',
    titleFixed: 'NIV-PSV · Normal Hasta-Ventilatör Senkronisi',
    readouts: ['IPAP 16 / EPAP 6', 'Kaçak: 12 L/dk', 'ETS: %30', 'Ti: 0,95 sn'],
    readoutsFixed: ['IPAP 16 / EPAP 6', 'Kaçak: 12 L/dk', 'ETS: %30', 'Ti: 0,95 sn'],
    paw: 'M 40 112 L 85 112 L 94 118 L 106 48 L 210 48 L 222 112 L 330 112 L 339 118 L 351 48 L 455 48 L 467 112 L 575 112 L 584 118 L 596 48 L 700 48 L 712 112 L 795 112',
    flow: 'M 40 230 L 90 230 L 106 168 Q 160 176 212 212 L 222 276 Q 260 236 325 230 L 335 230 L 351 168 Q 405 176 457 212 L 467 276 Q 505 236 570 230 L 580 230 L 596 168 Q 650 176 702 212 L 712 276 Q 750 236 795 230',
    pawFixed:
      'M 40 112 L 85 112 L 94 118 L 106 48 L 210 48 L 222 112 L 330 112 L 339 118 L 351 48 L 455 48 L 467 112 L 575 112 L 584 118 L 596 48 L 700 48 L 712 112 L 795 112',
    flowFixed:
      'M 40 230 L 90 230 L 106 168 Q 160 176 212 212 L 222 276 Q 260 236 325 230 L 335 230 L 351 168 Q 405 176 457 212 L 467 276 Q 505 236 570 230 L 580 230 L 596 168 Q 650 176 702 212 L 712 276 Q 750 236 795 230',
    markers: [],
    caption:
      'Hafif negatif tetikleme çentiği ardından hızlı düz basınç platosu (kare dalga), inspiratuvar akım pik değerin %30’una inince temiz siklüs sonlanması ve bir sonraki soluktan önce sıfıra dönen ekspiratuvar akım.',
    captionFixed: ''
  },
  delayed: {
    label: 'Gecikmiş Siklüs',
    title: 'Asenkroni: Gecikmiş Siklüs Sonlanması (Delayed Cycling — Kaçak Kaynaklı)',
    titleFixed: 'Düzeltildi (KOAH Profili): Kaçak 16 L/dk + ETS %45 + Ti,max 1,0 sn (Uzun Ekspiryum!)',
    readouts: ['IPAP 16 / EPAP 5', 'Kaçak: 46 L/dk (!)', 'ETS: %25', 'Ti: 2,3 sn (!)'],
    readoutsFixed: ['IPAP 18 / EPAP 5', 'Kaçak: 16 L/dk', 'ETS: %45', 'Ti: 0,85 sn · I:E 1:3'],
    paw: 'M 40 112 L 75 112 L 84 118 L 96 48 L 270 48 L 288 28 L 304 112 L 365 112 L 374 118 L 386 48 L 560 48 L 578 28 L 594 112 L 665 112 L 674 118 L 686 48 L 795 48',
    flow: 'M 40 230 L 80 230 L 96 166 Q 150 188 215 204 L 292 204 L 304 274 Q 332 246 365 236 L 372 236 L 386 166 Q 440 188 505 204 L 582 204 L 594 274 Q 622 246 665 236 L 672 236 L 686 166 Q 740 188 795 204',
    // Distinct COPD corrected trace: shorter Ti (80px instead of 190px), higher IPAP (y=42), long complete expiratory tail!
    pawFixed:
      'M 40 114 L 85 114 L 93 120 L 102 42 L 178 42 L 188 114 L 355 114 L 363 120 L 372 42 L 448 42 L 458 114 L 625 114 L 633 120 L 642 42 L 718 42 L 728 114 L 795 114',
    flowFixed:
      'M 40 230 L 88 230 L 102 162 Q 142 175 178 198 L 188 278 Q 245 244 345 230 L 358 230 L 372 162 Q 412 175 448 198 L 458 278 Q 515 244 615 230 L 628 230 L 642 162 Q 682 175 718 198 L 728 278 Q 765 246 795 232',
    peepY: 112,
    peepYFixed: 114,
    markers: [
      { x: 250, y: 22, label: 'Ekspiryum direnci piki' },
      { x: 215, y: 194, label: 'Kaçak platosu (siklüs kesilemiyor)' }
    ],
    caption:
      'Yüksek maske kaçağı inspiratuvar akımın %25 eşiğine inmesini engeller (uzun akım platosu). Hasta ekspiryuma zorladığında basınç sonunda yukarı sivri pik oluşur ve ekspiryum zamanı çalınır.',
    captionFixed:
      'Maske oturtuldu, ETS %45’e yükseltildi ve Ti,max 1,0 sn sınırlandı: İnspiryum erken (%45 pik akımda) kesiliyor, sivri pik kayboldu ve KOAH hastası için uzun ekspiryum (I:E ≈ 1:3) açıldı!'
  },
  ineffective: {
    label: 'Etkisiz Tetikleme',
    title: 'Asenkroni: Etkisiz Tetikleme (Boşa Efor — PEEPi & Aşırı PS)',
    titleFixed: 'Düzeltildi: EPAP 5 → 8 cmH₂O (Yükselmiş PEEP Tabanı!) + PS Azaltıldı',
    readouts: ['IPAP 20 / EPAP 5', 'PEEPi: ~9 cmH₂O', 'Kaçak: 14 L/dk', 'Boşa Efor: %33 (!)'],
    readoutsFixed: ['IPAP 18 / EPAP 8', 'PEEPi Dengelendi', 'Kaçak: 14 L/dk', 'Boşa Efor: %0'],
    paw: 'M 40 112 L 80 112 L 90 119 L 104 42 L 215 42 L 228 112 L 295 112 Q 312 124 328 112 L 420 112 L 430 119 L 444 42 L 555 42 L 568 112 L 635 112 Q 652 124 668 112 L 795 112',
    flow: 'M 40 230 L 85 230 L 104 162 Q 160 176 216 212 L 228 282 Q 262 252 295 245 Q 312 231 328 242 Q 368 236 420 233 L 444 162 Q 500 176 556 212 L 568 282 Q 602 252 635 245 Q 652 231 668 242 Q 715 235 795 232',
    // Distinct higher EPAP baseline (y=96 instead of 112) and every effort now triggers a breath (4 breaths)!
    pawFixed:
      'M 40 96 L 75 96 L 83 102 L 94 46 L 178 46 L 188 96 L 260 96 L 268 102 L 279 46 L 363 46 L 373 96 L 445 96 L 453 102 L 464 46 L 548 46 L 558 96 L 630 96 L 638 102 L 649 46 L 733 46 L 743 96 L 795 96',
    flowFixed:
      'M 40 230 L 78 230 L 94 172 Q 138 182 178 212 L 188 272 Q 222 238 258 230 L 264 230 L 279 172 Q 323 182 363 212 L 373 272 Q 407 238 443 230 L 449 230 L 464 172 Q 508 182 548 212 L 558 272 Q 592 238 628 230 L 634 230 L 649 172 Q 693 182 733 212 L 743 272 Q 772 240 795 230',
    peepY: 112,
    peepYFixed: 96,
    markers: [
      { x: 280, y: 132, label: 'Boşa efor (tetiklenmedi)' },
      { x: 610, y: 220, label: 'Ekspiryumda akım çentiği' }
    ],
    caption:
      'Aşırı PS ve düşük EPAP nedeniyle ekspiratuvar akım sıfıra dönemiyor (PEEPi). Hasta nefes almaya çalışıyor (basınçta çökme + akımda çentik) ama PEEPi eşiğini aşamadığı için soluk başlamıyor.',
    captionFixed:
      'EPAP 5 → 8 cmH₂O’ya yükseltilerek PEEP taban çizgisi yukarı taşındı (PEEPi şelalesi dengelendi) ve aşırı PS düşürüldü: Artık her hasta çabası senkron bir soluk tetikliyor!'
  },
  auto: {
    label: 'Oto-Tetiklenme',
    title: 'Asenkroni: Oto-Tetiklenme (Auto-Triggering — Kaçak / Devre Suyu)',
    titleFixed: 'Düzeltildi: Kaçak/Su Giderildi + Trigger 3 L/dk (Sakin Gerçek Frekans 16/dk)',
    readouts: ['IPAP 15 / EPAP 6', 'Kaçak: 38 L/dk (!)', 'Trigger: 1 L/dk', 'SS: 36/dk (Yapay!)'],
    readoutsFixed: ['IPAP 15 / EPAP 6', 'Kaçak: 12 L/dk', 'Trigger: 3 L/dk', 'SS: 16/dk (Gerçek)'],
    paw: 'M 40 112 L 70 112 L 80 48 L 160 48 L 170 112 L 200 112 L 210 48 L 290 48 L 300 112 L 330 112 L 340 48 L 420 48 L 430 112 L 490 112 L 499 118 L 510 48 L 605 48 L 617 112 L 650 112 L 660 48 L 740 48 L 752 112 L 795 112',
    flow: 'M 40 230 L 70 230 L 82 178 Q 120 188 160 214 L 170 264 Q 186 242 200 230 L 212 178 Q 250 188 290 214 L 300 264 Q 316 242 330 230 L 342 178 Q 380 188 420 214 L 430 264 Q 460 238 492 230 L 510 168 Q 558 178 605 212 L 617 274 Q 635 244 650 230 L 662 178 Q 700 188 740 214 L 752 264 Q 775 240 795 230',
    // Calm slower 2.5 breaths with clear negative trigger deflection before each breath
    pawFixed:
      'M 40 112 L 115 112 L 125 120 L 138 50 L 250 50 L 262 112 L 440 112 L 450 120 L 463 50 L 575 50 L 587 112 L 795 112',
    flowFixed:
      'M 40 230 L 120 230 L 138 168 Q 195 178 250 212 L 262 276 Q 310 238 435 230 L 445 230 L 463 168 Q 520 178 575 212 L 587 276 Q 635 238 795 230',
    markers: [
      { x: 185, y: 34, label: 'Negatif çentik YOK (Oto-tetik!)' },
      { x: 325, y: 18, label: 'Kaçak / su kaynaklı yapay soluk' }
    ],
    caption:
      'Maske kaçağı (veya çift hatlı devrede yanlışlıkla Vented maske!) ya da devre suyu tetikleyiciyi kandırıyor: Negatif hasta çentiği olmadan peş peşe yapay soluklar basılıyor.',
    captionFixed:
      'Devre suyu boşaltıldı, kaçak giderildi ve akım tetikleme 3 L/dk’ya çekildi: Yapay soluklar kesildi, yalnızca hastanın gerçek negatif çentiğiyle başlayan sakin solunum (16/dk) izleniyor.'
  },
  starvation: {
    label: 'Akım Açlığı',
    title: 'Asenkroni: Akım Açlığı (Flow Starvation — Yavaş Rise Time)',
    titleFixed: 'Düzeltildi: Dik Hızlı Rise Time (0,08 sn) + PS 8 → 10 cmH₂O (Kare Plato!)',
    readouts: ['IPAP 14 / EPAP 6', 'Rise Time: 0,40 sn (!)', 'Scooping (+)!', 'WOB: Yüksek'],
    readoutsFixed: ['IPAP 16 / EPAP 6', 'Rise Time: 0,08 sn', 'Kare Plato', 'Hasta: Rahat'],
    paw: 'M 40 112 L 85 112 L 96 126 Q 140 88 210 54 L 222 112 L 330 112 L 341 126 Q 385 88 455 54 L 467 112 L 575 112 L 586 126 Q 630 88 700 54 L 712 112 L 795 112',
    flow: 'M 40 230 L 90 230 Q 130 194 185 186 L 212 212 L 222 272 Q 260 236 325 230 L 335 230 Q 375 194 430 186 L 457 212 L 467 272 Q 505 236 570 230 L 580 230 Q 620 194 675 186 L 702 212 L 712 272 Q 750 236 795 230',
    // Crisp vertical rise to higher plateau (y=44) and high initial peak inspiratory flow (y=154)
    pawFixed:
      'M 40 112 L 85 112 L 92 118 L 98 44 L 210 44 L 222 112 L 330 112 L 337 118 L 343 44 L 455 44 L 467 112 L 575 112 L 582 118 L 588 44 L 700 44 L 712 112 L 795 112',
    flowFixed:
      'M 40 230 L 90 230 L 98 154 Q 155 168 210 210 L 222 280 Q 262 236 325 230 L 335 230 L 343 154 Q 400 168 455 210 L 467 280 Q 507 236 570 230 L 580 230 L 588 154 Q 645 168 700 210 L 712 280 Q 750 236 795 230',
    markers: [
      { x: 128, y: 88, label: 'Basınçta içe çökme (Scooping)' },
      { x: 375, y: 88, label: 'Yavaş rise time → yüksek solunum işi' }
    ],
    caption:
      'Yüksek hava açlığı olan hastada yavaş rise time nedeniyle başlangıç gaz akımı yetersiz kalıyor; basınç platosu kareleşmek yerine içe doğru oyuluyor (scooping).',
    captionFixed:
      'Rise Time 0,08 sn’ye hızlandırıldı ve PS +2 cmH₂O artırıldı: Dik basınç çıkışı, yüksek başlangıç pik akımı ve düz kare plato ile hastanın akım açlığı giderildi.'
  },
  double: {
    label: 'Çift Tetikleme',
    title: 'Asenkroni: Erken Siklüs & Çift Tetikleme (Double Triggering / Breath Stacking)',
    titleFixed: 'Düzeltildi: ETS %45 → %18 (Uzatılmış Tek Senkron İnspiryum Platosu)',
    readouts: ['IPAP 14 / EPAP 8', 'ETS: %45 (Çok Yüksek!)', 'VTe: 920 mL (2×!)', 'P-SILI Riski!'],
    readoutsFixed: ['IPAP 16 / EPAP 8', 'ETS: %18', 'VTe: 480 mL', 'Stacking: Yok'],
    paw: 'M 40 96 L 85 96 L 94 103 L 106 48 L 162 48 L 172 92 L 180 102 L 192 38 L 250 38 L 264 96 L 420 96 L 429 103 L 441 48 L 497 48 L 507 92 L 515 102 L 527 38 L 585 38 L 599 96 L 795 96',
    flow: 'M 40 230 L 90 230 L 106 168 L 162 204 L 172 246 L 182 220 L 194 176 L 250 212 L 264 288 Q 318 242 415 230 L 425 230 L 441 168 L 497 204 L 507 246 L 517 220 L 529 176 L 585 212 L 599 288 Q 655 242 795 230',
    // Single wider inspiratory plateau (106 -> 242) matching neural Ti at EPAP 8 (y=96), eliminating stacking!
    pawFixed:
      'M 40 96 L 85 96 L 94 103 L 106 44 L 242 44 L 256 96 L 420 96 L 429 103 L 441 44 L 577 44 L 591 96 L 795 96',
    flowFixed:
      'M 40 230 L 90 230 L 106 166 Q 175 182 242 220 L 256 280 Q 315 238 415 230 L 425 230 L 441 166 Q 510 182 577 220 L 591 280 Q 650 238 795 230',
    peepY: 96,
    peepYFixed: 96,
    markers: [
      { x: 165, y: 24, label: 'Çift Tetikleme (Breath Stacking)' },
      { x: 500, y: 24, label: 'Tek efor → 2 soluk (VTe 2×!)' }
    ],
    caption:
      'Yüksek ETS (%45) nedeniyle hastanın diyafram kasılması bitmeden ventilatör ekspiryuma geçiyor; devam eden tek efor anında ikinci soluğu üst üste bindirerek VTe’yi ikiye katlıyor!',
    captionFixed:
      'ETS %18’e düşürülerek mekanik inspiryum süresi hastanın nöral inspiryum süresiyle eşleştirildi: Çift tepe tek geniş platoya dönüştü ve breath stacking kayboldu.'
  }
};

export const NivWaveformSimulator: React.FC<ToolProps> = ({ isDark }) => {
  const [waveKey, setWaveKey] = useState<WaveKey>('delayed');
  const [showFixed, setShowFixed] = useState<boolean>(false);

  const spec = WAVE_SPECS[waveKey];
  const isCorrected = showFixed && waveKey !== 'normal';
  const activePaw = isCorrected ? spec.pawFixed : spec.paw;
  const activeFlow = isCorrected ? spec.flowFixed : spec.flow;
  const activePeepY = isCorrected ? (spec.peepYFixed ?? 112) : (spec.peepY ?? 112);
  const readouts = isCorrected ? spec.readoutsFixed : spec.readouts;

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-xl ${isDark ? 'bg-sky-500/15 text-sky-400' : 'bg-sky-50 text-sky-700'}`}>
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Canlı SVG Ventilatör Dalga Formu &amp; Asenkroni (PVA) Simülatörü
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              6 patern üzerinde basınç (Paw) ve akım eğrilerini inceleyin; müdahale sonrası gerçek fizyolojik düzelmeyi karşılaştırın
            </p>
          </div>
        </div>

        {waveKey !== 'normal' && (
          <button
            type="button"
            onClick={() => setShowFixed((v) => !v)}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer self-start sm:self-auto ${
              isCorrected
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                : 'bg-sky-600 hover:bg-sky-700 text-white shadow-xs'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>{isCorrected ? 'Asenkroni Görünümüne Dön (Önce)' : 'Müdahaleyi Uygula (Düzeltilmiş Eğri)'}</span>
          </button>
        )}
      </div>

      {/* Waveform Selector Buttons */}
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(WAVE_SPECS) as WaveKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setWaveKey(k);
              setShowFixed(false);
            }}
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition-colors ${
              waveKey === k
                ? 'bg-sky-600 border-sky-500 text-white'
                : isDark
                  ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {WAVE_SPECS[k].label}
          </button>
        ))}
      </div>

      {/* ICU Ventilator Monitor Shell */}
      <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5 space-y-3 text-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
          <div className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
            <Sparkles className={`w-4 h-4 shrink-0 ${isCorrected ? 'text-emerald-400' : 'text-amber-400'}`} />
            <span>{isCorrected ? spec.titleFixed : spec.title}</span>
          </div>
          <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
            {readouts.map((r) => {
              const isWarn = r.includes('!');
              return (
                <span
                  key={r}
                  className={`px-2 py-0.5 rounded border ${
                    isWarn
                      ? 'bg-rose-950/70 border-rose-700 text-rose-300 font-bold'
                      : isCorrected
                        ? 'bg-emerald-950/60 border-emerald-800 text-emerald-300'
                        : 'bg-slate-900 border-slate-700 text-sky-300'
                  }`}
                >
                  {r}
                </span>
              );
            })}
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 820 305"
            className="w-full min-w-[560px] h-auto"
            role="img"
            aria-label="NIV Basınç ve Akım Dalga Formu Simülatörü"
          >
            {/* Grid */}
            {[40, 100, 160, 220, 280, 340, 400, 460, 520, 580, 640, 700, 760, 800].map((x) => (
              <line key={`vx-${x}`} x1={x} y1={16} x2={x} y2={288} stroke="#1e293b" strokeWidth="1" />
            ))}
            {[48, 80, 112, 175, 230, 275].map((y) => (
              <line key={`hy-${y}`} x1={40} y1={y} x2={800} y2={y} stroke="#1e293b" strokeWidth="1" />
            ))}

            {/* PEEP & Zero-Flow Axes */}
            <line
              x1={40}
              y1={activePeepY}
              x2={800}
              y2={activePeepY}
              stroke="#64748b"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <line x1={40} y1={230} x2={800} y2={230} stroke="#64748b" strokeWidth="1.3" />

            {/* Labels */}
            <text x={6} y={32} fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="700">
              Paw
            </text>
            <text x={5} y={45} fill="#64748b" fontSize="9.5" fontFamily="monospace">
              cmH₂O
            </text>
            <text x={5} y={activePeepY + 3} fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
              EPAP
            </text>
            <text x={6} y={180} fill="#34d399" fontSize="11" fontFamily="monospace" fontWeight="700">
              Akım
            </text>
            <text x={5} y={193} fill="#64748b" fontSize="9.5" fontFamily="monospace">
              L/dk
            </text>
            <text x={22} y={233} fill="#94a3b8" fontSize="10" fontFamily="monospace">
              0
            </text>
            <text x={735} y={300} fill="#64748b" fontSize="10" fontFamily="monospace">
              Zaman (sn)
            </text>

            {/* Paw & Flow Curves */}
            <path
              d={activePaw}
              fill="none"
              stroke={isCorrected ? '#38bdf8' : waveKey === 'normal' ? '#38bdf8' : '#fbbf24'}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path d={activeFlow} fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinejoin="round" />

            {/* Asynchrony Callout Markers */}
            {!isCorrected &&
              spec.markers.map((m, idx) => (
                <g key={idx}>
                  <circle cx={m.x} cy={m.y + 8} r={4} fill="#f87171" />
                  <rect
                    x={m.x - 4}
                    y={m.y - 12}
                    width={m.label.length * 6.3 + 14}
                    height={18}
                    rx={4}
                    fill="#7f1d1d"
                    opacity={0.94}
                  />
                  <text x={m.x + 3} y={m.y + 1} fill="#fecaca" fontSize="10.5" fontWeight="700">
                    {m.label}
                  </text>
                </g>
              ))}
          </svg>
        </div>

        <div
          className={`p-3 rounded-lg border text-xs leading-relaxed ${
            isCorrected
              ? 'bg-emerald-950/40 border-emerald-800/70 text-emerald-100'
              : 'bg-slate-900 border-slate-800 text-slate-200'
          }`}
        >
          <strong>{isCorrected ? '✅ Müdahale Sonrası Fizyoloji:' : '🔍 Dalga Formu Analizi:'}</strong>{' '}
          {isCorrected ? spec.captionFixed : spec.caption}
        </div>
      </div>

      {/* Concise POCUS Bonus Tip */}
      <div
        className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
          isDark ? 'bg-slate-950/60 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
        }`}
      >
        <ClipboardCheck className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
        <span>
          <strong>Yatak Başı USG (POCUS) Eki:</strong> NIV altında diyafram kalınlaşma fraksiyonu (<strong>DTF &lt; %20–30</strong>) diyafram yorgunluğu ve erken NIV başarısızlığını öngörür; ani desatürasyonda akciğer USG’de <em>lung sliding</em> kaybı ile pnömotoraksı saniyeler içinde dışlayın.
        </span>
      </div>
    </div>
  );
};
