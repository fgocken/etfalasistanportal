import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ShieldAlert,
  Sliders,
  Sparkles
} from 'lucide-react';
import { PortalLink } from '../common/PortalLink';
import {
  IMV_PHENOTYPES,
  ImvPhenotypeId
} from './imvSupportData';

const fmtTR = (n: number, decimals = 1): string =>
  Number.isFinite(n)
    ? n.toLocaleString('tr-TR', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      })
    : '—';

/* ============================================================================
   1. HASTALIĞA ÖZGÜ BAŞLANGIÇ PROTOKOLÜ SİHİRBAZI (9 KLİNİK FENOTİP)
   ============================================================================ */
const PHENOTYPE_ORDER: ImvPhenotypeId[] = [
  'ards-modsev',
  'ards-mild',
  'normal',
  'copd',
  'asthma',
  'tbi',
  'rv',
  'rosc',
  'olv'
];

export const ImvPhenotypeWizard: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const [selectedId, setSelectedId] = useState<ImvPhenotypeId>('ards-modsev');
  const active = IMV_PHENOTYPES[selectedId];

  const toneClasses =
    active.level === 'strong'
      ? isDark
        ? 'bg-emerald-950/35 border-emerald-700/60 text-emerald-100'
        : 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
      : active.level === 'conditional'
        ? isDark
          ? 'bg-amber-950/35 border-amber-700/60 text-amber-100'
          : 'bg-amber-50/80 border-amber-300 text-amber-950'
        : isDark
          ? 'bg-rose-950/35 border-rose-700/60 text-rose-100'
          : 'bg-rose-50/80 border-rose-300 text-rose-950';

  const badgeClass =
    active.level === 'strong'
      ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border-emerald-500/30'
      : active.level === 'conditional'
        ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/30'
        : 'bg-rose-500/20 text-rose-600 dark:text-rose-300 border-rose-500/30';

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-6 space-y-4 ${
        isDark ? 'bg-slate-900/85 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              isDark ? 'bg-sky-500/15 text-sky-400' : 'bg-sky-50 text-sky-700'
            }`}
          >
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`text-base sm:text-lg font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              İnteraktif IMV Başlangıç Protokolü Sihirbazı (9 Klinik Fenotip)
            </h3>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Yoğun bakım ve ameliyathane senaryosuna göre başlangıç ayarları, güvenlik limitleri ve kırmızı bayraklar
            </p>
          </div>
        </div>
        <span
          className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded-full border ${
            isDark ? 'bg-slate-950 border-slate-700 text-sky-300' : 'bg-slate-50 border-slate-200 text-sky-700'
          }`}
        >
          ESICM 2023 · ATS 2024 · TAME · Miller’s
        </span>
      </div>

      {/* 9 Phenotype Pill Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
        {PHENOTYPE_ORDER.map((pid) => {
          const item = IMV_PHENOTYPES[pid];
          const isCurrent = pid === selectedId;
          return (
            <button
              key={pid}
              type="button"
              onClick={() => setSelectedId(pid)}
              className={`px-3 py-2 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer ${
                isCurrent
                  ? 'bg-sky-600 border-sky-500 text-white shadow-xs'
                  : isDark
                    ? 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-300'
              }`}
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Output Panel */}
      <div className={`rounded-xl border p-4 sm:p-5 space-y-4 transition-colors ${toneClasses}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-base sm:text-lg font-black">{active.title}</h4>
          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${badgeClass}`}>
            {active.badge}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {[
            { k: 'Önerilen Mod', v: active.mode },
            { k: 'Tidal Volüm (VT)', v: active.vt },
            { k: 'PEEP Stratejisi', v: active.peep },
            { k: 'Solunum Sayısı & I:E', v: active.rrAndIe },
            { k: 'SpO₂ & PaCO₂ / pH Hedefi', v: active.gasTargets },
            { k: 'Mekanik Güvenlik Sınırı', v: active.mechanicsLimit }
          ].map((m) => (
            <div
              key={m.k}
              className={`rounded-xl border p-3 ${
                isDark ? 'bg-slate-950/75 border-slate-800/90' : 'bg-white/90 border-slate-200/90'
              }`}
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">{m.k}</div>
              <div className={`text-xs sm:text-sm font-bold mt-1 leading-snug ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                {m.v}
              </div>
            </div>
          ))}
        </div>

        <div
          className={`rounded-xl border p-3.5 flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed ${
            isDark ? 'bg-slate-950/80 border-rose-500/40 text-slate-200' : 'bg-white/95 border-rose-300 text-slate-800'
          }`}
        >
          <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-extrabold text-rose-600 dark:text-rose-400">Kritik Kırmızı Bayrak: </span>
            {active.redFlag}
            <div className="mt-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Kaynak: {active.evidenceNote}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   2. CANLI SVG IMV DALGA FORMU MONİTÖRÜ (10 SENARYO — GERÇEK ÖNCE/SONRA EĞRİLERİ!)
   ============================================================================ */
type WaveScenarioKey =
  | 'normal'
  | 'raw'
  | 'comp'
  | 'autopeep'
  | 'ineffective'
  | 'starvation'
  | 'double'
  | 'reverse'
  | 'delayed'
  | 'auto';

interface WaveMarker {
  x: number;
  y: number;
  label: string;
  tone?: 'red' | 'green';
}

interface WaveScenarioSpec {
  key: WaveScenarioKey;
  group: 'mechanics' | 'asynchrony';
  btnLabel: string;
  title: string;
  titleFixed: string;
  readouts: string[];
  readoutsFixed: string[];
  peepY: number;
  peepYFixed: number;
  paw: string;
  flow: string;
  pawFixed: string;
  flowFixed: string;
  markers: WaveMarker[];
  markersFixed: WaveMarker[];
  caption: string;
  captionFixed: string;
}

const WAVE_SPECS: WaveScenarioSpec[] = [
  {
    key: 'normal',
    group: 'mechanics',
    btnLabel: '1. Normal VC-CMV',
    title: 'VC-CMV · Normal Mekanik (0,5 sn İnspiratuvar Tutma)',
    titleFixed: 'VC-CMV · Normal Mekanik (Referans Eğri)',
    readouts: ['Ppeak: 20', 'Pplat: 16', 'ΔP: 11', 'PEEP: 5', 'AI: %0'],
    readoutsFixed: ['Ppeak: 20', 'Pplat: 16', 'ΔP: 11', 'PEEP: 5', 'AI: %0'],
    peepY: 120,
    peepYFixed: 120,
    paw: 'M 40 120 L 90 120 L 105 92 L 220 52 L 225 66 L 295 66 L 308 120 L 450 120 L 465 92 L 580 52 L 585 66 L 655 66 L 668 120 L 795 120',
    flow: 'M 40 228 L 90 228 L 96 170 L 220 170 L 225 228 L 295 228 L 308 280 Q 345 236 425 228 L 450 228 L 456 170 L 580 170 L 585 228 L 655 228 L 668 280 Q 705 236 795 228',
    pawFixed:
      'M 40 120 L 90 120 L 105 92 L 220 52 L 225 66 L 295 66 L 308 120 L 450 120 L 465 92 L 580 52 L 585 66 L 655 66 L 668 120 L 795 120',
    flowFixed:
      'M 40 228 L 90 228 L 96 170 L 220 170 L 225 228 L 295 228 L 308 280 Q 345 236 425 228 L 450 228 L 456 170 L 580 170 L 585 228 L 655 228 L 668 280 Q 705 236 795 228',
    markers: [
      { x: 185, y: 42, label: 'Ppeak 20', tone: 'green' },
      { x: 250, y: 58, label: 'Pplat 16 (0,5 sn Hold)', tone: 'green' }
    ],
    markersFixed: [],
    caption:
      'Normal sabit kare akımlı VC-CMV: 0,5 sn inspiratuvar tutmada akım 0’a iner; Ppeak − Pplat = 4 cmH₂O (≤ 5, normal Raw), ΔP = 11 cmH₂O (< 15, normal Cstat) ve ekspiratuvar akım sıfır çizgisine tam döner.',
    captionFixed:
      'Referans normal VC-CMV dalga formu.'
  },
  {
    key: 'raw',
    group: 'mechanics',
    btnLabel: '2. Yüksek Direnç (↑Raw)',
    title: 'Mekanik: Yüksek Havayolu Direnci (Bronkospazm / Mukus Tıkacı / Kıvrık ETT)',
    titleFixed: 'Düzeltildi: ETT Aspirasyonu + VMN Bronkodilatör → Ppeak 44 → 21 cmH₂O',
    readouts: ['Ppeak: 44 (!)', 'Pplat: 18', 'Ppeak−Pplat: 26 (!)', 'PEEP: 5', 'Raw: 26 (!)'],
    readoutsFixed: ['Ppeak: 21', 'Pplat: 17', 'Ppeak−Pplat: 4', 'PEEP: 5', 'Raw: Normal'],
    peepY: 120,
    peepYFixed: 120,
    paw: 'M 40 120 L 90 120 L 105 56 L 220 20 L 225 62 L 295 62 L 308 120 L 450 120 L 465 56 L 580 20 L 585 62 L 655 62 L 668 120 L 795 120',
    flow: 'M 40 228 L 90 228 L 96 170 L 220 170 L 225 228 L 295 228 L 308 262 Q 375 246 445 231 L 450 231 L 456 170 L 580 170 L 585 228 L 655 228 L 668 262 Q 735 246 795 231',
    pawFixed:
      'M 40 120 L 90 120 L 105 90 L 220 50 L 225 64 L 295 64 L 308 120 L 450 120 L 465 90 L 580 50 L 585 64 L 655 64 L 668 120 L 795 120',
    flowFixed:
      'M 40 228 L 90 228 L 96 170 L 220 170 L 225 228 L 295 228 L 308 281 Q 342 236 420 228 L 450 228 L 456 170 L 580 170 L 585 228 L 655 228 L 668 281 Q 702 236 795 228',
    markers: [
      { x: 185, y: 18, label: '↑Ppeak 44 (!)' },
      { x: 252, y: 54, label: 'Normal Pplat 18 (Fark 26!)' }
    ],
    markersFixed: [
      { x: 180, y: 40, label: 'Ppeak 21 (Rezistans Çözüldü)', tone: 'green' },
      { x: 252, y: 56, label: 'Pplat 17 · Fark 4 cmH₂O', tone: 'green' }
    ],
    caption:
      'Rezistif Sorun: Ppeak 44 cmH₂O’ya fırlamış ancak 0,5 sn tutmada Pplat 18 cmH₂O (fark 26 cmH₂O > 5) ve ekspiratuvar tepe akım küntleşip uzamış. Alveol basıncı normaldir; darlık ETT, HME veya iletici bronşlardadır.',
    captionFixed:
      'Müdahale Sonucu: Mukus tıkacı aspire edildi, su dolmuş HME değiştirildi ve VMN bronkodilatör verildi; Ppeak − Pplat farkı 4 cmH₂O’ya indi ve ekspiratuvar akım hızla sıfıra döndü.'
  },
  {
    key: 'comp',
    group: 'mechanics',
    btnLabel: '3. Düşük Kompliyans (ARDS)',
    title: 'Mekanik: Düşük Kompliyans (ARDS / Ödem / Pnömotoraks — Yüksek ΔP)',
    titleFixed: 'Düzeltildi: VT 6 mL/kg PBW + PEEP 12 Korundu → Pplat 26, ΔP 14 cmH₂O',
    readouts: ['Ppeak: 39 (!)', 'Pplat: 35 (!)', 'ΔP: 23 (!)', 'PEEP: 12', 'Cstat: 18 (!)'],
    readoutsFixed: ['Ppeak: 30', 'Pplat: 26', 'ΔP: 14', 'PEEP: 12', 'Cstat: 28'],
    peepY: 102,
    peepYFixed: 102,
    paw: 'M 40 102 L 90 102 L 105 78 L 220 24 L 225 34 L 295 34 L 308 102 L 450 102 L 465 78 L 580 24 L 585 34 L 655 34 L 668 102 L 795 102',
    flow: 'M 40 228 L 90 228 L 96 170 L 220 170 L 225 228 L 295 228 L 308 286 Q 328 232 385 228 L 450 228 L 456 170 L 580 170 L 585 228 L 655 228 L 668 286 Q 688 232 795 228',
    pawFixed:
      'M 40 102 L 90 102 L 104 82 L 196 44 L 202 54 L 268 54 L 280 102 L 420 102 L 434 82 L 526 44 L 532 54 L 598 54 L 610 102 L 795 102',
    flowFixed:
      'M 40 228 L 90 228 L 96 172 L 196 172 L 202 228 L 268 228 L 280 282 Q 308 233 365 228 L 420 228 L 426 172 L 526 172 L 532 228 L 598 228 L 610 282 Q 638 233 795 228',
    markers: [
      { x: 185, y: 20, label: '↑Ppeak 39' },
      { x: 250, y: 30, label: '↑Pplat 35 · ΔP 23 (!)' }
    ],
    markersFixed: [
      { x: 195, y: 44, label: 'Pplat 26 · ΔP 14 (<15 Güvenli!)', tone: 'green' },
      { x: 645, y: 95, label: 'PEEP 12 cmH₂O Bazali', tone: 'green' }
    ],
    caption:
      'Elastik / Kompliyans Sorunu: PEEP 12 bazalinde hem Ppeak (39) hem Pplat (35) birlikte yükselmiş (fark 4 ≤ 5, ama ΔP = 23 cmH₂O ≥ 15!). Sert akciğer hızlı geri yaylandığından ekspiryum kısa sürer.',
    captionFixed:
      'Müdahale Sonucu: PEEP 12 cmH₂O bazali korunarak VT 6 mL/kg PBW’ye indirildi (daha kısa kare akım bloğu); Pplat 26 cmH₂O (≤ 30) ve ΔP 14 cmH₂O (< 15) akciğer koruyucu aralığa çekildi.'
  },
  {
    key: 'autopeep',
    group: 'mechanics',
    btnLabel: '4. Oto-PEEP / Hava Hapsi',
    title: 'Mekanik: Dinamik Hiperinflasyon & Gizli Oto-PEEP (KOAH / Status Astmatikus)',
    titleFixed: 'Düzeltildi: f 22 → 12/dk + Kare Akım 75 L/dk (I:E 1:4) → Oto-PEEP = 0',
    readouts: ['PEEPayar: 5', 'PEEPtot: 15 (!)', 'Oto-PEEP: 10 (!)', 'Akım ≠ 0!'],
    readoutsFixed: ['PEEPayar: 6', 'PEEPtot: 6', 'Oto-PEEP: 0', 'I:E 1:4 · Tam Boşalma'],
    peepY: 120,
    peepYFixed: 117,
    paw: 'M 40 120 L 85 120 L 100 76 L 205 36 L 218 120 L 335 120 L 350 76 L 455 36 L 468 120 L 550 120 L 562 88 L 688 88 L 702 120 L 795 120',
    flow: 'M 40 228 L 85 228 L 92 170 L 205 170 L 218 274 Q 270 250 335 244 L 350 170 L 455 170 L 468 274 Q 512 252 550 246 L 562 228 L 688 228 L 702 244 Q 745 234 795 230',
    pawFixed:
      'M 40 117 L 85 117 L 96 76 L 172 46 L 184 117 L 505 117 L 516 76 L 592 46 L 604 117 L 795 117',
    flowFixed:
      'M 40 228 L 85 228 L 91 162 L 172 162 L 184 274 Q 255 240 375 228 L 505 228 L 511 162 L 592 162 L 604 274 Q 675 240 780 228 L 795 228',
    markers: [
      { x: 265, y: 256, label: 'Akım sıfıra dönemiyor (!)' },
      { x: 565, y: 80, label: 'Exp Hold → PEEPtot 15 (!)' }
    ],
    markersFixed: [
      { x: 355, y: 220, label: 'Uzun Te → Akım sıfıra tam döndü', tone: 'green' },
      { x: 640, y: 109, label: 'Exp Hold düz: PEEPtot = PEEPayar (6)', tone: 'green' }
    ],
    caption:
      'Oto-PEEP: Ekspiratuvar akım sıfır çizgisine ulaşamadan (244) yeni soluk başlıyor; ekspiryum sonu tutma manevrası kapakları kapattığında basınç 5’ten 15 cmH₂O’ya sıçrıyor (10 cmH₂O gizli Oto-PEEP!).',
    captionFixed:
      'Müdahale Sonucu: Solunum sayısı 12/dk’ya düşürüldü ve kare akım 75 L/dk’ya çıkarılarak Ti kısaltılıp I:E 1:4 uzatıldı; ekspiratuvar akım bir sonraki soluktan çok önce sıfır çizgisine ulaşıyor.'
  },
  {
    key: 'ineffective',
    group: 'asynchrony',
    btnLabel: '5. Etkisiz Tetikleme',
    title: 'Asenkroni: Etkisiz Tetikleme / Boşa Efor (Ineffective Effort — KOAH)',
    titleFixed: 'Düzeltildi: Eksternal PEEP 5 → 9 cmH₂O (Şelale Etkisi) + Ilımlı PS → AI %0',
    readouts: ['PEEPayar: 5', 'PEEPi: ~11 (!)', 'AI: %33 (!)', 'Boşa Efor!'],
    readoutsFixed: ['Mod: PSV', 'PEEPayar: 9', 'PS: 10', 'AI: %0 (3/3 Tetiklendi)'],
    peepY: 118,
    peepYFixed: 109,
    paw: 'M 40 118 L 80 118 L 90 125 L 104 44 L 215 44 L 228 118 L 295 118 Q 312 130 328 118 L 420 118 L 430 125 L 444 44 L 555 44 L 568 118 L 635 118 Q 652 130 668 118 L 795 118',
    flow: 'M 40 228 L 85 228 L 104 164 Q 160 178 216 212 L 228 282 Q 262 252 295 246 Q 312 232 328 242 Q 368 236 420 233 L 444 164 Q 500 178 556 212 L 568 282 Q 602 252 635 246 Q 652 232 668 242 Q 715 235 795 232',
    pawFixed:
      'M 40 109 L 76 109 L 84 115 L 96 58 L 192 58 L 204 109 L 316 109 L 324 115 L 336 58 L 432 58 L 444 109 L 556 109 L 564 115 L 576 58 L 672 58 L 684 109 L 795 109',
    flowFixed:
      'M 40 228 L 84 228 L 96 168 Q 145 184 192 208 L 204 276 Q 248 238 305 228 L 324 228 L 336 168 Q 385 184 432 208 L 444 276 Q 488 238 545 228 L 564 228 L 576 168 Q 625 184 672 208 L 684 276 Q 728 238 785 228 L 795 228',
    markers: [
      { x: 270, y: 138, label: 'Boşa efor (Paw çöktü ama soluk yok!)' },
      { x: 590, y: 222, label: 'Ekspiratuvar akımda pozitif çentik' }
    ],
    markersFixed: [
      { x: 315, y: 50, label: 'PEEP 9 ile her hasta çabası soluk tetikliyor!', tone: 'green' }
    ],
    caption:
      'Etkisiz Tetikleme: Yüksek PEEPi (~11 cmH₂O) yüzünden hasta tetikleme için önce 11 cmH₂O izometrik yükü aşmak zorunda kalıyor; ekspiratuvar akımda pozitif çentik ve Paw çökmesi görülüyor ancak soluk başlamıyor (AI %33).',
    captionFixed:
      'Müdahale Sonucu: Eksternal PEEP 9 cmH₂O’ya (~%80 PEEPi) çıkarılıp aşırı PS 10 cmH₂O’ya indirildi; ortadaki kaçırılan çaba artık kendi PSV soluğunu rahatça tetikliyor (AI %0).'
  },
  {
    key: 'starvation',
    group: 'asynchrony',
    btnLabel: '6. Akım Açlığı (Scooping)',
    title: 'Asenkroni: Akım Açlığı (Flow Starvation — Paw Eğrisinde "Scooping")',
    titleFixed: 'Düzeltildi: VC-CMV Kare Akım 40 → 70 L/dk → Düzgün Konveks Basınç Rampası',
    readouts: ['Akım: 40 L/dk (!)', 'Ppeak: 22', 'Scooping (!)', 'WOB: ÇOK YÜKSEK!'],
    readoutsFixed: ['Akım: 70 L/dk', 'Ppeak: 25', 'Scooping Yok', 'WOB: Normal'],
    peepY: 118,
    peepYFixed: 118,
    paw: 'M 40 118 L 85 118 L 96 132 Q 145 96 210 52 L 222 118 L 330 118 L 341 132 Q 390 96 455 52 L 467 118 L 575 118 L 586 132 Q 635 96 700 52 L 712 118 L 795 118',
    flow: 'M 40 228 L 90 228 L 96 186 L 212 186 L 222 272 Q 260 236 325 228 L 335 228 L 341 186 L 457 186 L 467 272 Q 505 236 570 228 L 580 228 L 586 186 L 702 186 L 712 272 Q 750 236 795 228',
    pawFixed:
      'M 40 118 L 85 118 L 92 123 L 102 84 L 182 50 L 194 118 L 330 118 L 337 123 L 347 84 L 427 50 L 439 118 L 575 118 L 582 123 L 592 84 L 672 50 L 684 118 L 795 118',
    flowFixed:
      'M 40 228 L 90 228 L 96 160 L 182 160 L 194 276 Q 238 236 315 228 L 335 228 L 341 160 L 427 160 L 439 276 Q 483 236 560 228 L 580 228 L 586 160 L 672 160 L 684 276 Q 728 236 795 228',
    markers: [
      { x: 115, y: 94, label: 'Paw içe oyulmuş (Scooping!)' },
      { x: 365, y: 178, label: 'Düşük kare akım (40 L/dk)' }
    ],
    markersFixed: [
      { x: 115, y: 42, label: 'Düzgün lineer Paw rampası (Scooping kayboldu)', tone: 'green' },
      { x: 355, y: 152, label: 'Yüksek kare akım (70 L/dk)', tone: 'green' }
    ],
    caption:
      'Akım Açlığı: Yüksek PIFR talebi olan hastaya 40 L/dk düşük kare akım verildiğinde diyafram havayı vakumlar; Paw eğrisi kare/üçgen yükselmek yerine içe oyulur (scooping) ve negatif plevral basınç P-SILI yaratır.',
    captionFixed:
      'Müdahale Sonucu: İnspiratuvar kare akım 70 L/dk’ya yükseltildi (akım bloğu yükselip kısaldı) ve ağrı/asidoz giderildi; Paw eğrisi artık içe çökmeksizin pürüzsüz yükseliyor.'
  },
  {
    key: 'double',
    group: 'asynchrony',
    btnLabel: '7. Çift Tetikleme (2× VT)',
    title: 'Asenkroni: Çift Tetikleme / Breath Stacking (ARDS — Gizli 2× VT!)',
    titleFixed: 'Düzeltildi: Ti Uzatıldı (1,1 sn) + Analjezi Optimize → Tek Koruyucu VT',
    readouts: ['VTayar: 400 mL', 'VTgerçek: 790 mL (!)', 'Ppeak: 42 (!)', 'AI: %40 (!)', 'VILI!'],
    readoutsFixed: ['VTayar: 420 mL', 'VTgerçek: 420 mL', 'Ppeak: 25', 'Ti: 1,1 sn', 'AI: %0'],
    peepY: 112,
    peepYFixed: 112,
    paw: 'M 40 112 L 85 112 L 94 120 L 106 50 L 160 50 L 170 104 L 178 115 L 190 28 L 248 28 L 262 112 L 420 112 L 429 120 L 441 50 L 495 50 L 505 104 L 513 115 L 525 28 L 583 28 L 597 112 L 795 112',
    flow: 'M 40 228 L 90 228 L 106 168 L 160 198 L 170 246 L 180 220 L 192 174 L 248 206 L 262 288 Q 318 242 415 228 L 425 228 L 441 168 L 495 198 L 505 246 L 515 220 L 527 174 L 583 206 L 597 288 Q 655 242 795 228',
    pawFixed:
      'M 40 112 L 85 112 L 94 119 L 106 52 L 226 52 L 238 112 L 425 112 L 434 119 L 446 52 L 566 52 L 578 112 L 795 112',
    flowFixed:
      'M 40 228 L 94 228 L 106 166 Q 168 184 226 210 L 238 280 Q 285 238 380 228 L 434 228 L 446 166 Q 508 184 566 210 L 578 280 Q 625 238 740 228 L 795 228',
    markers: [
      { x: 165, y: 22, label: 'Çift Tetikleme (2× VT = 790 mL!)' },
      { x: 500, y: 22, label: 'Breath Stacking → Ağır Volütravma' }
    ],
    markersFixed: [
      { x: 110, y: 44, label: 'Uzatılmış Ti (1,1 sn) → Tek solukta nöral çaba tamamlandı', tone: 'green' }
    ],
    caption:
      'Çift Tetikleme: Mekanik Ti (0,6 sn) hastanın nöral Ti süresinden (1,1 sn) kısa kaldığı için ilk soluk biter bitmez devam eden aynı diyafram kasılması 2. soluğu üst üste bindiriyor (12 mL/kg VT!).',
    captionFixed:
      'Müdahale Sonucu: Mekanik Ti 1,1 saniyeye uzatıldı (PSV ise ETS %15’e çekildi) ve metabolik asidoz/ağrı düzeltildi; breath stacking tamamen sonlandı.'
  },
  {
    key: 'reverse',
    group: 'asynchrony',
    btnLabel: '8. Ters Tetikleme (Reverse)',
    title: 'Asenkroni: Ters Tetikleme / Entrainment (Derin Sedasyonlu ARDS)',
    titleFixed: 'Düzeltildi: Sedasyon Hafifletildi (RASS −1) → Hasta Tetikli Senkron Solunum',
    readouts: ['RASS: −4 (Derin!)', 'Başta Çentik: YOK', 'VT: 760 mL (!)', 'AI: %35 (!)', 'Entrainment!'],
    readoutsFixed: ['RASS: −1', 'Başta Negatif Çentik: VAR', 'VT: 410 mL', 'AI: %0', 'Senkron'],
    peepY: 112,
    peepYFixed: 112,
    paw: 'M 40 112 L 80 112 L 94 52 L 138 52 Q 158 76 175 56 L 184 106 L 196 32 L 252 32 L 266 112 L 420 112 L 434 52 L 478 52 Q 498 76 515 56 L 524 106 L 536 32 L 592 32 L 606 112 L 795 112',
    flow: 'M 40 228 L 80 228 L 94 174 L 140 174 Q 160 158 175 186 L 184 240 L 196 172 L 252 204 L 266 286 Q 320 242 415 228 L 420 228 L 434 174 L 480 174 Q 500 158 515 186 L 524 240 L 536 172 L 592 204 L 606 286 Q 660 242 795 228',
    pawFixed:
      'M 40 112 L 82 112 L 90 119 L 102 56 L 204 56 L 216 112 L 412 112 L 420 119 L 432 56 L 534 56 L 546 112 L 795 112',
    flowFixed:
      'M 40 228 L 90 228 L 102 168 Q 154 184 204 208 L 216 278 Q 262 238 365 228 L 420 228 L 432 168 Q 484 184 534 208 L 546 278 Q 592 238 715 228 L 795 228',
    markers: [
      { x: 100, y: 76, label: 'Başta çentik YOK → Ortada refleks çökme!' },
      { x: 495, y: 24, label: 'Refleks 2. Soluk (Reverse Stacking)' }
    ],
    markersFixed: [
      { x: 82, y: 132, label: 'Gerçek hasta negatif tetikleme çentiği', tone: 'green' },
      { x: 425, y: 48, label: 'Refleks stacking kırıldı (Tek VT 410 mL)', tone: 'green' }
    ],
    caption:
      'Ters Tetikleme (Akoumianaki 2013): Soluk başında negatif hasta çentiği YOKTUR (zaman-tetikli zorunlu soluk); ancak pasif şişirme diyaframı mekanoreseptörlerle refleks kasar ve 2. soluğu üst üste bindirir!',
    captionFixed:
      'Müdahale Sonucu: Sedasyon derinleştirilmek yerine RASS −1’e hafifletildi; artık her soluk başında gerçek hasta negatif çentiği görülüyor ve refleks breath stacking tamamen ortadan kalktı.'
  },
  {
    key: 'delayed',
    group: 'asynchrony',
    btnLabel: '9. Gecikmiş Siklüs (KOAH PSV)',
    title: 'Asenkroni: Gecikmiş Siklüs Sonlanması (Delayed Cycling — KOAH PSV)',
    titleFixed: 'Düzeltildi: PSV Modunda ETS %25 → %45 + Ti,max 1,1 sn → Erken Temiz Siklüs',
    readouts: ['Mod: PSV', 'ETS: %25 (!)', 'Ti: 2,2 sn (!)', 'Sonda Sivri Pik!'],
    readoutsFixed: ['Mod: PSV', 'ETS: %45', 'Ti: 1,0 sn', 'Uzun Ekspiryum · AI %0'],
    peepY: 116,
    peepYFixed: 116,
    paw: 'M 40 116 L 75 116 L 84 122 L 96 50 L 268 50 L 286 30 L 302 116 L 370 116 L 379 122 L 391 50 L 563 50 L 581 30 L 597 116 L 670 116 L 679 122 L 691 50 L 795 50',
    flow: 'M 40 228 L 80 228 L 96 168 Q 150 188 215 204 L 290 204 L 302 276 Q 332 246 370 236 L 376 236 L 391 168 Q 445 188 510 204 L 585 204 L 597 276 Q 628 246 670 236 L 676 236 L 691 168 Q 745 188 795 204',
    pawFixed:
      'M 40 116 L 78 116 L 86 122 L 98 52 L 194 52 L 206 116 L 440 116 L 448 122 L 460 52 L 556 52 L 568 116 L 795 116',
    flowFixed:
      'M 40 228 L 86 228 L 98 164 Q 146 180 194 198 L 206 276 Q 262 238 365 228 L 448 228 L 460 164 Q 508 180 556 198 L 568 276 Q 624 238 730 228 L 795 228',
    markers: [
      { x: 225, y: 24, label: 'Aktif ekspiryum direnci piki (!)' },
      { x: 205, y: 196, label: 'Uzamış PSV inspiryumu → Oto-PEEP' }
    ],
    markersFixed: [
      { x: 105, y: 44, label: 'PSV düz plato (Sonda sivri pik yok!)', tone: 'green' },
      { x: 190, y: 190, label: 'ETS %45’te erken akım kesimi → Uzun Te', tone: 'green' }
    ],
    caption:
      'Gecikmiş Siklüs: KOAH’ta uzun zaman sabiti nedeniyle akım %25 ETS eşiğine çok geç iner; hasta karın kaslarıyla ekspiryuma zorladığında Paw platosunun sonunda karakteristik yukarı sivri pik oluşur.',
    captionFixed:
      'Müdahale Sonucu: PSV modunda ETS %45’e çıkarıldı; azalan inspiratuvar akım pik akımın %45’ine iner inmez (198) siklüs sonlanıyor, son tepe piki kayboluyor ve geniş ekspiryum süresi kalıyor.'
  },
  {
    key: 'auto',
    group: 'asynchrony',
    btnLabel: '10. Oto-Tetiklenme',
    title: 'Asenkroni: Oto-Tetiklenme (Auto-Triggering — Devre Suyu / Kaf Kaçağı)',
    titleFixed: 'Düzeltildi: Devre Suyu Boşaltıldı + Kaf 25 cmH₂O + Trigger 3 L/dk → SS 16/dk',
    readouts: ['Trigger: 0,8 L/dk (!)', 'SS: 36/dk (Yapay!)', 'Negatif Çentik: YOK', 'Alkaloz!'],
    readoutsFixed: ['Trigger: 3 L/dk', 'SS: 16/dk (Gerçek)', 'Negatif Çentik: VAR', 'AI: %0'],
    peepY: 116,
    peepYFixed: 116,
    paw: 'M 40 116 L 70 116 L 80 50 L 160 50 L 170 116 L 200 116 L 210 50 L 290 50 L 300 116 L 330 116 L 340 50 L 420 50 L 430 116 L 490 116 L 499 122 L 510 50 L 605 50 L 617 116 L 650 116 L 660 50 L 740 50 L 752 116 L 795 116',
    flow: 'M 40 228 L 70 228 L 82 178 Q 120 188 160 214 L 170 264 Q 186 242 200 228 L 212 178 Q 250 188 290 214 L 300 264 Q 316 242 330 228 L 342 178 Q 380 188 420 214 L 430 264 Q 460 238 492 228 L 510 168 Q 558 178 605 212 L 617 274 Q 635 244 650 228 L 662 178 Q 700 188 740 214 L 752 264 Q 775 240 795 228',
    pawFixed:
      'M 40 116 L 105 116 L 114 123 L 126 52 L 228 52 L 240 116 L 465 116 L 474 123 L 486 52 L 588 52 L 600 116 L 795 116',
    flowFixed:
      'M 40 228 L 114 228 L 126 168 Q 178 184 228 208 L 240 276 Q 290 238 395 228 L 474 228 L 486 168 Q 538 184 588 208 L 600 276 Q 650 238 755 228 L 795 228',
    markers: [
      { x: 95, y: 38, label: 'Negatif çentik YOK (Oto-tetik!)' },
      { x: 340, y: 38, label: 'Devre suyu / kaçak salınımı' }
    ],
    markersFixed: [
      { x: 112, y: 135, label: 'Gerçek hasta negatif çentiği (SS 16/dk)', tone: 'green' }
    ],
    caption:
      'Oto-Tetiklenme: Devrede çalkalanan su veya kaf kaçağı aşırı hassas (0,8 L/dk) tetikleyiciyi kandırarak hasta çabası olmadan peş peşe yapay soluklar başlatıyor (yalnızca 4. solukta gerçek çentik var).',
    captionFixed:
      'Müdahale Sonucu: Devre suyu boşaltıldı, kaf basıncı 25 cmH₂O’ya ayarlandı ve tetikleme eşiği 3 L/dk’ya çekildi; yapay soluklar kesilip hastanın gerçek 16/dk ritmi ortaya çıktı.'
  }
];

export const ImvWaveformMonitor: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [showFixed, setShowFixed] = useState<boolean>(false);

  const spec = WAVE_SPECS[activeIdx];
  const isFixedActive = showFixed && spec.key !== 'normal';

  const selectScenario = (idx: number) => {
    const clamped = Math.max(0, Math.min(WAVE_SPECS.length - 1, idx));
    setActiveIdx(clamped);
    setShowFixed(false);
  };

  const activePeepY = isFixedActive ? spec.peepYFixed : spec.peepY;
  const activePaw = isFixedActive ? spec.pawFixed : spec.paw;
  const activeFlow = isFixedActive ? spec.flowFixed : spec.flow;
  const activeMarkers = isFixedActive ? spec.markersFixed : spec.markers;
  const activeReadouts = isFixedActive ? spec.readoutsFixed : spec.readouts;

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-6 space-y-4 ${
        isDark ? 'bg-slate-900/85 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-mono font-bold text-sky-500">
            Canlı Yatak Başı Ventilatör Ekranı · 10 Senaryo (4 Mekanik + 6 Asenkroni)
          </div>
          <h3 className={`text-base sm:text-lg font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            IMV Basınç (Paw) &amp; Akım Dalga Formu Simülatörü
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => selectScenario(activeIdx - 1)}
            disabled={activeIdx === 0}
            aria-label="Önceki Dalga"
            className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${
              activeIdx === 0
                ? 'opacity-35 cursor-not-allowed border-slate-700 text-slate-500'
                : isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 cursor-pointer'
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200 cursor-pointer'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono font-bold text-slate-400">
            {activeIdx + 1}/10
          </span>
          <button
            type="button"
            onClick={() => selectScenario(activeIdx + 1)}
            disabled={activeIdx === WAVE_SPECS.length - 1}
            aria-label="Sonraki Dalga"
            className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${
              activeIdx === WAVE_SPECS.length - 1
                ? 'opacity-35 cursor-not-allowed border-slate-700 text-slate-500'
                : isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 cursor-pointer'
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200 cursor-pointer'
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {spec.key !== 'normal' && (
            <button
              type="button"
              onClick={() => setShowFixed((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                isFixedActive
                  ? 'bg-amber-600 hover:bg-amber-500 border-amber-400 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-500 border-emerald-400 text-white shadow-xs'
              }`}
            >
              {isFixedActive ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Patolojik Eğriye Dön</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Müdahaleyi Uygula (Düzeltilmiş Eğri)</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Scenario Selector Groups */}
      <div className="space-y-2.5">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            Grup A — Solunum Mekaniği Eğrileri (4)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {WAVE_SPECS.slice(0, 4).map((w, i) => {
              const active = i === activeIdx;
              return (
                <button
                  key={w.key}
                  type="button"
                  onClick={() => selectScenario(i)}
                  className={`px-2.5 py-2 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-sky-600 border-sky-500 text-white shadow-xs'
                      : isDark
                        ? 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  {w.btnLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            Grup B — Hasta-Ventilatör Asenkronisi (PVA) Eğrileri (6)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
            {WAVE_SPECS.slice(4).map((w, offset) => {
              const idx = offset + 4;
              const active = idx === activeIdx;
              return (
                <button
                  key={w.key}
                  type="button"
                  onClick={() => selectScenario(idx)}
                  className={`px-2.5 py-2 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-indigo-600 border-indigo-500 text-white shadow-xs'
                      : isDark
                        ? 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-indigo-300'
                  }`}
                >
                  {w.btnLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ICU Monitor Dark Bezel */}
      <div className="rounded-2xl border border-slate-700 bg-slate-950 text-slate-100 overflow-hidden shadow-lg">
        <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-900/90">
          <div className="flex items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isFixedActive || spec.key === 'normal' ? 'bg-emerald-400' : 'bg-rose-500 animate-pulse'
              }`}
            />
            <span className="text-xs sm:text-sm font-extrabold text-slate-100">
              {isFixedActive ? spec.titleFixed : spec.title}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {activeReadouts.map((r) => {
              const isWarn = r.includes('!');
              return (
                <span
                  key={r}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold border ${
                    isWarn
                      ? 'bg-rose-950/90 border-rose-700 text-rose-300'
                      : isFixedActive
                        ? 'bg-emerald-950/80 border-emerald-700/70 text-emerald-300'
                        : 'bg-slate-900 border-slate-700 text-sky-300'
                  }`}
                >
                  {r}
                </span>
              );
            })}
          </div>
        </div>

        {/* SVG Screen */}
        <div className="p-2 sm:p-3 bg-slate-950">
          <svg
            viewBox="0 0 820 312"
            className="w-full h-auto block select-none"
            role="img"
            aria-label={isFixedActive ? spec.titleFixed : spec.title}
          >
            {/* Vertical grid */}
            {[40, 100, 160, 220, 280, 340, 400, 460, 520, 580, 640, 700, 760, 800].map((x) => (
              <line key={x} x1={x} y1={14} x2={x} y2={292} stroke="#1e293b" strokeWidth={1} />
            ))}
            {/* Horizontal grid */}
            {[44, 80, 116, 174, 228, 276].map((y) => (
              <line key={y} x1={40} y1={y} x2={800} y2={y} stroke="#1e293b" strokeWidth={1} />
            ))}

            {/* PEEP dashed baseline (dynamically positioned per scenario!) */}
            <line
              x1={40}
              y1={activePeepY}
              x2={800}
              y2={activePeepY}
              stroke="#64748b"
              strokeWidth={1.3}
              strokeDasharray="4 4"
            />

            {/* Zero flow baseline */}
            <line x1={40} y1={228} x2={800} y2={228} stroke="#64748b" strokeWidth={1.4} />

            {/* Axis Labels */}
            <text x={8} y={32} fill="#38bdf8" fontSize={11} fontFamily="monospace" fontWeight={700}>
              Paw
            </text>
            <text x={6} y={45} fill="#64748b" fontSize={9.5} fontFamily="monospace">
              cmH₂O
            </text>
            <text x={6} y={activePeepY + 3} fill="#94a3b8" fontSize={9.5} fontFamily="monospace">
              PEEP
            </text>
            <text x={8} y={180} fill="#34d399" fontSize={11} fontFamily="monospace" fontWeight={700}>
              Akım
            </text>
            <text x={6} y={193} fill="#64748b" fontSize={9.5} fontFamily="monospace">
              L/dk
            </text>
            <text x={22} y={232} fill="#94a3b8" fontSize={10} fontFamily="monospace">
              0
            </text>
            <text x={732} y={305} fill="#64748b" fontSize={10} fontFamily="monospace">
              Zaman (sn)
            </text>

            {/* Paw Waveform */}
            <path
              d={activePaw}
              fill="none"
              stroke={isFixedActive || spec.key === 'normal' ? '#38bdf8' : '#fbbf24'}
              strokeWidth={2.6}
              strokeLinejoin="round"
            />

            {/* Flow Waveform */}
            <path
              d={activeFlow}
              fill="none"
              stroke="#34d399"
              strokeWidth={2.5}
              strokeLinejoin="round"
            />

            {/* Callout Markers */}
            {activeMarkers.map((m, idx) => {
              const isGreen = m.tone === 'green';
              const boxW = Math.min(310, m.label.length * 6.2 + 16);
              const clampedX = Math.min(805 - boxW, Math.max(44, m.x - 4));
              return (
                <g key={idx}>
                  <circle
                    cx={m.x}
                    cy={m.y + 9}
                    r={4}
                    fill={isGreen ? '#34d399' : '#f87171'}
                  />
                  <rect
                    x={clampedX}
                    y={m.y - 12}
                    width={boxW}
                    height={19}
                    rx={4}
                    fill={isGreen ? '#064e3b' : '#7f1d1d'}
                    opacity={0.95}
                  />
                  <text
                    x={clampedX + 7}
                    y={m.y + 1}
                    fill={isGreen ? '#a7f3d0' : '#fecaca'}
                    fontSize={10.3}
                    fontFamily="sans-serif"
                    fontWeight={700}
                  >
                    {m.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Clinical Explanation Bar */}
        <div
          className={`px-4 py-3 border-t text-xs sm:text-sm leading-relaxed ${
            isFixedActive
              ? 'bg-emerald-950/45 border-emerald-800/60 text-emerald-100'
              : 'bg-slate-900/90 border-slate-800 text-slate-200'
          }`}
        >
          <span className="font-extrabold mr-1.5 text-sky-400">
            {isFixedActive ? '✓ Fizyolojik Çözüm Analizi:' : '⚡ Dalga Analizi:'}
          </span>
          {isFixedActive ? spec.captionFixed : spec.caption}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   3. 5 SEKMELİ YATAK BAŞI IMV HESAPLAYICI PAKETİ
   ============================================================================ */
type ImvCalcTab = 'pbw' | 'mechanics' | 'co2_oi' | 'wean_ai' | 'nmd';

const ARDSNET_PEEP_TABLE: {
  fio2: number;
  lowPeep: string;
  highPeep: string;
}[] = [
  { fio2: 0.3, lowPeep: '5', highPeep: '5–14' },
  { fio2: 0.4, lowPeep: '5–8', highPeep: '14–16' },
  { fio2: 0.5, lowPeep: '8–10', highPeep: '16–20' },
  { fio2: 0.6, lowPeep: '10', highPeep: '20' },
  { fio2: 0.7, lowPeep: '10–14', highPeep: '20' },
  { fio2: 0.8, lowPeep: '14', highPeep: '20–22' },
  { fio2: 0.9, lowPeep: '14–18', highPeep: '22' },
  { fio2: 1.0, lowPeep: '18–24', highPeep: '22–24' }
];

export const ImvCalculatorSuite: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const [tab, setTab] = useState<ImvCalcTab>('pbw');

  /* --- Tab 1: PBW & ARDSNet PEEP --- */
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [heightCm, setHeightCm] = useState<string>('175');
  const [selectedFio2, setSelectedFio2] = useState<number>(0.6);

  /* --- Tab 2: Mechanics & Mechanical Power --- */
  const [mpMode, setMpMode] = useState<'vcv' | 'pcv'>('vcv');
  const [mechVt, setMechVt] = useState<string>('420');
  const [mechPpeak, setMechPpeak] = useState<string>('28');
  const [mechPplat, setMechPplat] = useState<string>('23');
  const [mechPeep, setMechPeep] = useState<string>('10');
  const [mechRr, setMechRr] = useState<string>('20');
  const [mechFlow, setMechFlow] = useState<string>('60');

  /* --- Tab 3: PaCO2 / VE, Bohr-Enghoff VD/VT, P/F & OI --- */
  const [curCo2, setCurCo2] = useState<string>('58');
  const [tgtCo2, setTgtCo2] = useState<string>('45');
  const [co2Vt, setCo2Vt] = useState<string>('420');
  const [co2Rr, setCo2Rr] = useState<string>('18');
  const [etCo2, setEtCo2] = useState<string>('36');
  const [pao2, setPao2] = useState<string>('78');
  const [fio2Pct, setFio2Pct] = useState<string>('60');
  const [pawMean, setPawMean] = useState<string>('16');

  /* --- Tab 4: RSBI, P0.1 & Corrected Thille Asynchrony Index --- */
  const [weanRr, setWeanRr] = useState<string>('22');
  const [weanVt, setWeanVt] = useState<string>('400');
  const [p01Val, setP01Val] = useState<string>('2.4');
  const [totalVentBreaths, setTotalVentBreaths] = useState<string>('18');
  const [asyncVentBreaths, setAsyncVentBreaths] = useState<string>('1');
  const [ineffectiveEfforts, setIneffectiveEfforts] = useState<string>('2');

  /* --- Tab 5: NMD 20-30-40 Rule --- */
  const [nmdFvc, setNmdFvc] = useState<string>('18');
  const [nmdMip, setNmdMip] = useState<string>('-24');
  const [nmdMep, setNmdMep] = useState<string>('45');
  const [nmdRapidDrop, setNmdRapidDrop] = useState<boolean>(false);
  const [nmdBulbar, setNmdBulbar] = useState<boolean>(false);

  /* Calculations */
  const pbwCalc = useMemo(() => {
    const h = parseFloat(heightCm);
    if (!Number.isFinite(h) || h < 110 || h > 240) return null;
    const rawPbw = (sex === 'male' ? 50 : 45.5) + 0.91 * (h - 152.4);
    const pbw = Math.max(25, rawPbw);
    const shortStatureWarning = h < 150;
    return {
      h,
      pbw,
      vt4: Math.round(pbw * 4),
      vt6: Math.round(pbw * 6),
      vt7: Math.round(pbw * 7),
      vt8: Math.round(pbw * 8),
      shortStatureWarning
    };
  }, [sex, heightCm]);

  const mechCalc = useMemo<
    | { ok: false; error: string }
    | {
        ok: true;
        dp: number;
        cstat: number;
        resistiveGrad: number;
        raw: number | null;
        mp: number;
        hasAlarm: boolean;
      }
  >(() => {
    const vt = parseFloat(mechVt);
    const ppeak = parseFloat(mechPpeak);
    const pplat = parseFloat(mechPplat);
    const peep = parseFloat(mechPeep);
    const rr = parseFloat(mechRr);
    const flow = parseFloat(mechFlow);

    if ([vt, ppeak, pplat, peep, rr].some((v) => !Number.isFinite(v) || v < 0) || vt <= 0 || rr <= 0) {
      return { ok: false, error: 'Lütfen tüm mekanik parametreler için geçerli pozitif değerler giriniz.' };
    }
    if (ppeak < pplat) {
      return {
        ok: false,
        error:
          'Fiziksel Tutarsızlık: Ppeak değeri Pplat değerinden küçük olamaz (Ppeak ≥ Pplat olmalıdır). 0,5 sn inspiratuvar tutma ölçümünü kontrol ediniz.'
      };
    }
    if (pplat <= peep) {
      return {
        ok: false,
        error:
          'Fiziksel Tutarsızlık: Pplat değeri toplam PEEP (PEEPtot) değerinden büyük olmalıdır (gizli Oto-PEEP varsa ekspiratuvar tutma ile PEEPtot ölçünüz).'
      };
    }
    if (mpMode === 'vcv' && (!Number.isFinite(flow) || flow <= 0)) {
      return { ok: false, error: 'Sabit kare akımlı VC-CMV modunda Raw hesabı için geçerli Akım (L/dk) giriniz.' };
    }

    const dp = pplat - peep;
    const cstat = vt / dp;
    const resistiveGrad = ppeak - pplat;
    const raw = mpMode === 'vcv' ? resistiveGrad / (flow / 60) : null;

    // Gattinoni simplified (VCV square flow) vs Becher simplified (PCV)
    const deltaPinsp = ppeak - peep;
    const mp =
      mpMode === 'vcv'
        ? 0.098 * rr * (vt / 1000) * (ppeak - 0.5 * dp)
        : 0.098 * rr * (vt / 1000) * (peep + deltaPinsp);

    const hasAlarm = dp >= 15 || pplat > 30 || mp > 17 || resistiveGrad > 5;
    return {
      ok: true,
      dp,
      cstat,
      resistiveGrad,
      raw,
      mp,
      hasAlarm
    };
  }, [mpMode, mechVt, mechPpeak, mechPplat, mechPeep, mechRr, mechFlow]);

  const co2Calc = useMemo(() => {
    const cCo2 = parseFloat(curCo2);
    const tCo2 = parseFloat(tgtCo2);
    const vt = parseFloat(co2Vt);
    const rr = parseFloat(co2Rr);
    const et = parseFloat(etCo2);
    const po2 = parseFloat(pao2);
    const fio2P = parseFloat(fio2Pct);
    const map = parseFloat(pawMean);

    if ([cCo2, tCo2, vt, rr, po2, fio2P, map].some((v) => !Number.isFinite(v) || v <= 0)) {
      return null;
    }

    const curVe = (vt * rr) / 1000;
    const newRr = rr * (cCo2 / tCo2);
    const newVe = (vt * newRr) / 1000;
    const fio2 = Math.min(1, Math.max(0.21, fio2P / 100));
    const pf = po2 / fio2;
    const oi = (fio2 * map * 100) / po2;

    let vdVt: number | null = null;
    if (Number.isFinite(et) && et > 0 && et <= cCo2) {
      vdVt = (cCo2 - et) / cCo2;
    }

    const highRrDanger = newRr > 32;
    const modRrCaution = !highRrDanger && newRr > 16;
    const rapidCo2DropWarning = cCo2 - tCo2 > 20;

    return {
      curVe,
      newRr,
      newVe,
      pf,
      oi,
      vdVt,
      highRrDanger,
      modRrCaution,
      rapidCo2DropWarning
    };
  }, [curCo2, tgtCo2, co2Vt, co2Rr, etCo2, pao2, fio2Pct, pawMean]);

  const weanCalc = useMemo<
    | { ok: false; error: string }
    | {
        ok: true;
        rsbi: number;
        p01: number | null;
        aiPct: number;
        totalAsyncEvents: number;
        totalNeuralAndVentEvents: number;
      }
  >(() => {
    const rr = parseFloat(weanRr);
    const vt = parseFloat(weanVt);
    const p01 = parseFloat(p01Val);
    const totV = parseFloat(totalVentBreaths);
    const asyncV = parseFloat(asyncVentBreaths);
    const ineff = parseFloat(ineffectiveEfforts);

    if (!Number.isFinite(rr) || !Number.isFinite(vt) || rr <= 0 || vt <= 0) {
      return { ok: false, error: 'Geçerli spontan solunum sayısı ve VT giriniz.' };
    }
    if (!Number.isFinite(totV) || totV < 0 || !Number.isFinite(asyncV) || asyncV < 0 || !Number.isFinite(ineff) || ineff < 0) {
      return { ok: false, error: 'Soluk sayılarını 0 veya pozitif giriniz.' };
    }
    if (asyncV > totV) {
      return {
        ok: false,
        error:
          'Mantık Uyarısı: Asenkron ventilatör soluğu sayısı (çift/oto/ters tetik, erken-geç siklüs), toplam ventilatör soluğu sayısından büyük olamaz! Boşa eforları ayrı kutuya giriniz.'
      };
    }

    const rsbi = rr / (vt / 1000);
    const totalNeuralAndVentEvents = totV + ineff;
    const totalAsyncEvents = asyncV + ineff;
    const aiPct = totalNeuralAndVentEvents > 0 ? (totalAsyncEvents / totalNeuralAndVentEvents) * 100 : 0;

    return {
      ok: true,
      rsbi,
      p01: Number.isFinite(p01) ? p01 : null,
      aiPct,
      totalAsyncEvents,
      totalNeuralAndVentEvents
    };
  }, [weanRr, weanVt, p01Val, totalVentBreaths, asyncVentBreaths, ineffectiveEfforts]);

  const nmdCalc = useMemo(() => {
    const fvc = parseFloat(nmdFvc);
    const mip = parseFloat(nmdMip);
    const mep = parseFloat(nmdMep);
    if ([fvc, mip, mep].some((v) => !Number.isFinite(v))) return null;

    const hits: string[] = [];
    if (fvc < 20) hits.push(`FVC < 20 mL/kg (${fmtTR(fvc, 0)} mL/kg)`);
    if (Math.abs(mip) < 30) hits.push(`MIP/NIF zayıf (${fmtTR(mip, 0)} cmH₂O; mutlak < 30)`);
    if (mep < 40) hits.push(`MEP < 40 cmH₂O (${fmtTR(mep, 0)} cmH₂O — öksürük kaybı)`);
    if (nmdRapidDrop) hits.push('Bazal FVC/NIF değerinden >%30 hızlı düşüş');
    if (nmdBulbar) hits.push('Bulber tutulum (disfaji / dizartri / nazal regürjitasyon)');

    return { hits };
  }, [nmdFvc, nmdMip, nmdMep, nmdRapidDrop, nmdBulbar]);

  const inputCls = `w-full rounded-xl border px-3 py-2 text-sm font-mono font-bold focus:outline-none focus:ring-2 focus:ring-sky-500 ${
    isDark ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
  }`;

  const CALC_TABS: { id: ImvCalcTab; label: string }[] = [
    { id: 'pbw', label: '1 · PBW, VT & ARDSNet PEEP' },
    { id: 'mechanics', label: '2 · ΔP, Raw & Mekanik Güç' },
    { id: 'co2_oi', label: '3 · PaCO₂ / VE, VD/VT & OI' },
    { id: 'wean_ai', label: '4 · RSBI, P0.1 & AI (%)' },
    { id: 'nmd', label: '5 · NMD 20–30–40 Kuralı' }
  ];

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-6 space-y-5 ${
        isDark ? 'bg-slate-900/85 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              isDark ? 'bg-teal-500/15 text-teal-400' : 'bg-teal-50 text-teal-700'
            }`}
          >
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`text-base sm:text-lg font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              5’li Yatak Başı IMV Hesaplayıcı Stüdyosu
            </h3>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Fiziksel doğrulama korumalı solunum mekaniği, Gattinoni/Becher mekanik güç, Bohr-Enghoff ölü boşluk ve Thille AI (%)
            </p>
          </div>
        </div>
      </div>

      {/* Calculator Sub-Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-1.5">
        {CALC_TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-2.5 rounded-xl border text-xs font-extrabold text-left transition-all cursor-pointer ${
                active
                  ? 'bg-teal-600 border-teal-500 text-white shadow-xs'
                  : isDark
                    ? 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-teal-300'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: PBW & ARDSNET PEEP */}
      {tab === 'pbw' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">
                Biyolojik Cinsiyet (Devine PBW)
              </label>
              <select
                value={sex}
                onChange={(e) => setSex(e.target.value as 'male' | 'female')}
                className={inputCls}
              >
                <option value="male">Erkek (50 + 0,91 × [Boy − 152,4])</option>
                <option value="female">Kadın (45,5 + 0,91 × [Boy − 152,4])</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">
                Boy (cm — Mezura ile yatarak ölçüm)
              </label>
              <input
                type="number"
                min={120}
                max={230}
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">
                ARDSNet Tablosu İçin FiO₂ Seçimi
              </label>
              <select
                value={selectedFio2}
                onChange={(e) => setSelectedFio2(parseFloat(e.target.value))}
                className={inputCls}
              >
                {ARDSNET_PEEP_TABLE.map((r) => (
                  <option key={r.fio2} value={r.fio2}>
                    FiO₂ {fmtTR(r.fio2, 2)} (%{Math.round(r.fio2 * 100)})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {pbwCalc ? (
            <div className="space-y-3">
              <div
                className={`rounded-xl border p-4 ${
                  isDark ? 'bg-slate-950/80 border-teal-700/50' : 'bg-teal-50/70 border-teal-200'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <div className="text-lg sm:text-xl font-black font-mono text-teal-600 dark:text-teal-300">
                    Tahmini Vücut Ağırlığı (PBW): {fmtTR(pbwCalc.pbw, 1)} kg
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Akciğer hacmi obeziteyle büyümez; boy ve cinsiyete bağlıdır!
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { label: '4 mL/kg (Ultra-Koruyucu)', val: `${pbwCalc.vt4} mL`, hi: false },
                    { label: '6 mL/kg (ARDS Altın Hedef)', val: `${pbwCalc.vt6} mL`, hi: true },
                    { label: '7 mL/kg (Perioperatif)', val: `${pbwCalc.vt7} mL`, hi: false },
                    { label: '8 mL/kg (Koruyucu Üst Sınır)', val: `${pbwCalc.vt8} mL`, hi: false }
                  ].map((box) => (
                    <div
                      key={box.label}
                      className={`rounded-xl border p-3 ${
                        box.hi
                          ? isDark
                            ? 'bg-emerald-950/60 border-emerald-500/60'
                            : 'bg-emerald-100/80 border-emerald-400'
                          : isDark
                            ? 'bg-slate-900 border-slate-800'
                            : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{box.label}</div>
                      <div className="text-base font-mono font-black mt-0.5 text-slate-900 dark:text-white">
                        {box.val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {pbwCalc.shortStatureWarning && (
                <div
                  className={`rounded-xl border p-3.5 flex items-start gap-2.5 text-xs leading-relaxed ${
                    isDark
                      ? 'bg-amber-950/40 border-amber-600/60 text-amber-200'
                      : 'bg-amber-50 border-amber-300 text-amber-950'
                  }`}
                >
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold">Kısa Boy (&lt; 150 cm) &amp; Enstrümental Ölü Boşluk Uyarısı: </span>
                    Devine formülü 152,4 cm altında hızla düşer. Çok düşük VT ({pbwCalc.vt4}–{pbwCalc.vt6} mL) uygulanırken HME filtresi (~35–60 mL ek ölü boşluk) ve kateter mount uzatması çıkarılıp <strong>aktif ısıtmalı nemlendiriciye</strong> geçilmezse ağır ölü boşluk hiperkapnisi gelişir!
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-xs text-rose-500 font-semibold">Lütfen 110–240 cm aralığında geçerli boy giriniz.</div>
          )}

          {/* ARDSNet PEEP/FiO2 Mobile Cards + Desktop Table */}
          <div className="space-y-2">
            <div className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
              ARDSNet PEEP / FiO₂ Eşleştirme Matrisi (ARMA Düşük PEEP vs. ALVEOLI Yüksek PEEP)
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
              {ARDSNET_PEEP_TABLE.map((row) => {
                const isSelected = Math.abs(row.fio2 - selectedFio2) < 0.01;
                return (
                  <button
                    key={row.fio2}
                    type="button"
                    onClick={() => setSelectedFio2(row.fio2)}
                    className={`rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                      isSelected
                        ? isDark
                          ? 'bg-sky-950/80 border-sky-400 ring-1 ring-sky-400/50'
                          : 'bg-sky-50 border-sky-500 ring-1 ring-sky-400/40'
                        : isDark
                          ? 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                          : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-[11px] font-mono font-extrabold text-sky-500">
                      FiO₂ {fmtTR(row.fio2, 2)}
                    </div>
                    <div className="mt-1 text-[11px] text-slate-400">
                      Düşük: <strong className="text-slate-800 dark:text-slate-100 font-mono">{row.lowPeep}</strong>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Yüksek: <strong className="text-amber-600 dark:text-amber-300 font-mono">{row.highPeep}</strong>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MECHANICS, DRIVING PRESSURE & MECHANICAL POWER */}
      {tab === 'mechanics' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Mod &amp; Mekanik Güç Denklemi:</span>
            <button
              type="button"
              onClick={() => setMpMode('vcv')}
              className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                mpMode === 'vcv'
                  ? 'bg-sky-600 border-sky-500 text-white'
                  : isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              VC-CMV · Sabit Kare Akım (Gattinoni 2016)
            </button>
            <button
              type="button"
              onClick={() => setMpMode('pcv')}
              className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                mpMode === 'pcv'
                  ? 'bg-indigo-600 border-indigo-500 text-white'
                  : isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              PC-CMV / PRVC · Basınç Kontrollü (Becher 2019)
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">VT (mL)</label>
              <input type="number" value={mechVt} onChange={(e) => setMechVt(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">Ppeak (cmH₂O)</label>
              <input type="number" value={mechPpeak} onChange={(e) => setMechPpeak(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">Pplat (0,5 sn Hold)</label>
              <input type="number" value={mechPplat} onChange={(e) => setMechPplat(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">PEEPtot (cmH₂O)</label>
              <input type="number" value={mechPeep} onChange={(e) => setMechPeep(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">f (/dk)</label>
              <input type="number" value={mechRr} onChange={(e) => setMechRr(e.target.value)} className={inputCls} />
            </div>
            {mpMode === 'vcv' && (
              <div>
                <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">Kare Akım (L/dk)</label>
                <input type="number" value={mechFlow} onChange={(e) => setMechFlow(e.target.value)} className={inputCls} />
              </div>
            )}
          </div>

          {!mechCalc.ok ? (
            <div
              className={`rounded-xl border p-4 flex items-start gap-2.5 text-xs sm:text-sm font-semibold ${
                isDark ? 'bg-rose-950/50 border-rose-700 text-rose-200' : 'bg-rose-50 border-rose-300 text-rose-900'
              }`}
            >
              <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>{mechCalc.error}</span>
            </div>
          ) : (
            <div
              className={`rounded-xl border p-4 space-y-3 ${
                mechCalc.hasAlarm
                  ? isDark
                    ? 'bg-rose-950/35 border-rose-700/60'
                    : 'bg-rose-50/80 border-rose-300'
                  : isDark
                    ? 'bg-emerald-950/35 border-emerald-700/60'
                    : 'bg-emerald-50/80 border-emerald-300'
              }`}
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className={`rounded-xl border p-3 ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="text-[11px] text-slate-400">Sürüş Basıncı (ΔP)</div>
                  <div
                    className={`text-lg font-mono font-black ${
                      (mechCalc.dp ?? 0) >= 15 ? 'text-rose-500' : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {fmtTR(mechCalc.dp ?? 0, 1)} cmH₂O
                  </div>
                  <div className="text-[11px] text-slate-500">Hedef: &lt; 15 cmH₂O</div>
                </div>

                <div className={`rounded-xl border p-3 ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="text-[11px] text-slate-400">Mekanik Güç (MP)</div>
                  <div
                    className={`text-lg font-mono font-black ${
                      (mechCalc.mp ?? 0) > 17 ? 'text-rose-500' : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {fmtTR(mechCalc.mp ?? 0, 1)} J/dk
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {mpMode === 'vcv' ? 'Gattinoni (< 17 J/dk)' : 'Becher PCV (< 17 J/dk)'}
                  </div>
                </div>

                <div className={`rounded-xl border p-3 ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="text-[11px] text-slate-400">Statik Kompliyans (Cstat)</div>
                  <div className="text-lg font-mono font-black text-slate-900 dark:text-white">
                    {fmtTR(mechCalc.cstat ?? 0, 1)}
                  </div>
                  <div className="text-[11px] text-slate-500">mL/cmH₂O (N: 50–80)</div>
                </div>

                <div className={`rounded-xl border p-3 ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="text-[11px] text-slate-400">
                    {mpMode === 'vcv' ? 'Havayolu Direnci (Raw)' : 'Ppeak − Pplat Farkı'}
                  </div>
                  <div
                    className={`text-lg font-mono font-black ${
                      (mechCalc.resistiveGrad ?? 0) > 5 ? 'text-amber-500' : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {mpMode === 'vcv' && mechCalc.raw !== null
                      ? `${fmtTR(mechCalc.raw, 1)}`
                      : `${fmtTR(mechCalc.resistiveGrad ?? 0, 1)} cmH₂O`}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {mpMode === 'vcv'
                      ? `cmH₂O/L/sn (Fark: ${fmtTR(mechCalc.resistiveGrad ?? 0, 1)})`
                      : 'Raw hesabı sabit kare akım gerektirir'}
                  </div>
                </div>
              </div>

              <div className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                {(mechCalc.dp ?? 0) >= 15 && (
                  <span className="font-bold text-rose-600 dark:text-rose-400 mr-2">
                    • ΔP ≥ 15 cmH₂O: Yüksek VILI/mortalite riski (Amato 2015) → VT azaltın veya PEEP rekrütabilitesini yeniden değerlendirin!
                  </span>
                )}
                {(mechCalc.mp ?? 0) > 17 && (
                  <span className="font-bold text-rose-600 dark:text-rose-400 mr-2">
                    • MP &gt; 17 J/dk: Ergotravma alarmı (VT, ΔP veya aşırı f düşürülmeli)!
                  </span>
                )}
                {(mechCalc.resistiveGrad ?? 0) > 5 && (
                  <span className="font-bold text-amber-600 dark:text-amber-300">
                    • Ppeak − Pplat &gt; 5 cmH₂O: İletici havayolu direnci yüksek (sekresyon, ETT bükülmesi, HME tıkanması veya bronkospazm).
                  </span>
                )}
                {!mechCalc.hasAlarm && (
                  <span className="font-bold text-emerald-700 dark:text-emerald-300">
                    ✓ Tüm akciğer koruyucu mekanik hedefler (Pplat ≤ 30, ΔP &lt; 15, MP ≤ 17 J/dk ve Ppeak − Pplat ≤ 5) güvenli sınırlar içinde.
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: PACO2 / VE, BOHR-ENGHOFF DEAD SPACE, P/F & OI */}
      {tab === 'co2_oi' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">Mevcut PaCO₂ (mmHg)</label>
              <input type="number" value={curCo2} onChange={(e) => setCurCo2(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">Hedef PaCO₂ (mmHg)</label>
              <input type="number" value={tgtCo2} onChange={(e) => setTgtCo2(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">Mevcut VT (mL)</label>
              <input type="number" value={co2Vt} onChange={(e) => setCo2Vt(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">Mevcut f (/dk)</label>
              <input type="number" value={co2Rr} onChange={(e) => setCo2Rr(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">EtCO₂ (mmHg · Opsiyonel)</label>
              <input type="number" value={etCo2} onChange={(e) => setEtCo2(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">PaO₂ (mmHg)</label>
              <input type="number" value={pao2} onChange={(e) => setPao2(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">FiO₂ (%)</label>
              <input type="number" value={fio2Pct} onChange={(e) => setFio2Pct(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">Paw,ort / MAP (cmH₂O)</label>
              <input type="number" value={pawMean} onChange={(e) => setPawMean(e.target.value)} className={inputCls} />
            </div>
          </div>

          {co2Calc && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className={`rounded-xl border p-3 ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-[11px] text-slate-400">Sabit VT ile Önerilen f</div>
                  <div
                    className={`text-lg font-mono font-black ${
                      co2Calc.highRrDanger ? 'text-rose-500' : 'text-sky-600 dark:text-sky-300'
                    }`}
                  >
                    {fmtTR(co2Calc.newRr, 1)} /dk
                  </div>
                  <div className="text-[11px] text-slate-500">
                    VE: {fmtTR(co2Calc.curVe, 1)} → {fmtTR(co2Calc.newVe, 1)} L/dk
                  </div>
                </div>

                <div className={`rounded-xl border p-3 ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-[11px] text-slate-400">PaO₂ / FiO₂ Oranı</div>
                  <div
                    className={`text-lg font-mono font-black ${
                      co2Calc.pf < 150 ? 'text-rose-500' : co2Calc.pf <= 300 ? 'text-amber-500' : 'text-emerald-500'
                    }`}
                  >
                    {fmtTR(co2Calc.pf, 0)} mmHg
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {co2Calc.pf <= 100
                      ? 'Ağır ARDS (<150 Prone!)'
                      : co2Calc.pf <= 200
                        ? 'Orta ARDS (<150 Prone!)'
                        : co2Calc.pf <= 300
                          ? 'Hafif ARDS'
                          : '> 300 mmHg'}
                  </div>
                </div>

                <div className={`rounded-xl border p-3 ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-[11px] text-slate-400">Oksijenasyon İndeksi (OI)</div>
                  <div
                    className={`text-lg font-mono font-black ${
                      co2Calc.oi >= 25 ? 'text-rose-500' : co2Calc.oi >= 16 ? 'text-amber-500' : 'text-emerald-500'
                    }`}
                  >
                    {fmtTR(co2Calc.oi, 1)}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {co2Calc.oi >= 25 ? '≥ 25: ECMO Eşiği!' : co2Calc.oi >= 16 ? '16–24: Ağır Hipoksemi' : '< 16: Ilımlı'}
                  </div>
                </div>

                <div className={`rounded-xl border p-3 ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-[11px] text-slate-400">Bohr–Enghoff Ölü Boşluk</div>
                  <div
                    className={`text-lg font-mono font-black ${
                      co2Calc.vdVt !== null && co2Calc.vdVt >= 0.58
                        ? 'text-rose-500'
                        : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {co2Calc.vdVt !== null ? fmtTR(co2Calc.vdVt, 2) : '—'}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {co2Calc.vdVt !== null
                      ? co2Calc.vdVt >= 0.58
                        ? '≥ 0,58: Yüksek ARDS Mortalite Riski!'
                        : '(PaCO₂−EtCO₂)/PaCO₂'
                      : 'EtCO₂ ≤ PaCO₂ giriniz'}
                  </div>
                </div>
              </div>

              {(co2Calc.highRrDanger || co2Calc.modRrCaution || co2Calc.rapidCo2DropWarning) && (
                <div
                  className={`rounded-xl border p-3.5 space-y-1.5 text-xs leading-relaxed ${
                    co2Calc.highRrDanger
                      ? isDark
                        ? 'bg-rose-950/45 border-rose-600/70 text-rose-200'
                        : 'bg-rose-50 border-rose-300 text-rose-950'
                      : isDark
                        ? 'bg-amber-950/40 border-amber-600/60 text-amber-200'
                        : 'bg-amber-50 border-amber-300 text-amber-950'
                  }`}
                >
                  {co2Calc.highRrDanger && (
                    <div>
                      <strong>🚨 Tavan Frekans Uyarısı (f &gt; 32/dk):</strong> Matematiksel formül {fmtTR(co2Calc.newRr, 1)}/dk önerse de erişkin IMV’de f &gt; 30–35/dk ekspiryum süresini yıkarak <strong>ağır Oto-PEEP, obstrüktif şok, anatomik ölü boşluk solunumu ve ergotravma</strong> yapar! Bunun yerine HME filtresini çıkarıp ısıtmalı nemlendiriciye geçin ve KİBAS yoksa <strong>permisif hiperkapniyi (pH ≥ 7,20–7,25)</strong> kabul edin.
                    </div>
                  )}
                  {co2Calc.modRrCaution && (
                    <div>
                      <strong>⚠️ Obstrüktif Fenotip Kontrolü:</strong> KOAH veya astım hastasında f &gt; 14–16/dk dinamik hiperinflasyonu (Oto-PEEP) tetikler; solunum sayısını artırmadan önce akım-zaman eğrisinin sıfıra döndüğünü doğrulayın.
                    </div>
                  )}
                  {co2Calc.rapidCo2DropWarning && (
                    <div>
                      <strong>⚠️ Hızlı PaCO₂ Düşüşü Riski (&gt; 20 mmHg):</strong> Kronik hiperkapnik hastada PaCO₂’yi hızla normalleştirmek <strong>post-hiperkapnik metabolik alkaloz, serebral vazokonstriksiyon/iskemi ve nöbet</strong> yapar; hedefi hastanın bazal HCO₃⁻ kompanzasyonuna göre kademeli belirleyin.
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: WEANING (RSBI, P0.1) & CORRECTED THILLE ASYNCHRONY INDEX */}
      {tab === 'wean_ai' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">Spontan f (/dk)</label>
              <input type="number" value={weanRr} onChange={(e) => setWeanRr(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">Spontan VT (mL)</label>
              <input type="number" value={weanVt} onChange={(e) => setWeanVt(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">P0.1 (cmH₂O)</label>
              <input type="number" step="0.1" value={p01Val} onChange={(e) => setP01Val(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">Toplam Vent. Soluğu (/dk)</label>
              <input type="number" value={totalVentBreaths} onChange={(e) => setTotalVentBreaths(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">Asenkron Vent. Soluğu (/dk)</label>
              <input type="number" value={asyncVentBreaths} onChange={(e) => setAsyncVentBreaths(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">Boşa Efor / Kaçan (/dk)</label>
              <input type="number" value={ineffectiveEfforts} onChange={(e) => setIneffectiveEfforts(e.target.value)} className={inputCls} />
            </div>
          </div>

          {!weanCalc.ok ? (
            <div className="rounded-xl border border-rose-500/50 bg-rose-500/10 p-3.5 text-xs font-semibold text-rose-500">
              {weanCalc.error}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className={`rounded-xl border p-3.5 ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-[11px] font-semibold text-slate-400">RSBI (Yang–Tobin = f / VT[L])</div>
                <div
                  className={`text-xl font-mono font-black mt-0.5 ${
                    (weanCalc.rsbi ?? 0) < 105 ? 'text-emerald-500' : 'text-rose-500'
                  }`}
                >
                  {fmtTR(weanCalc.rsbi ?? 0, 0)} soluk/dk/L
                </div>
                <div className="text-xs mt-1 text-slate-600 dark:text-slate-300">
                  {(weanCalc.rsbi ?? 0) < 105
                    ? '< 105: SBT / Weaning başarısı lehine (ancak tek başına ekstübasyon kriteri değildir).'
                    : '≥ 105: Hızlı-yüzeyel solunum! Yüksek weaning başarısızlığı riski.'}
                </div>
              </div>

              <div className={`rounded-xl border p-3.5 ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-[11px] font-semibold text-slate-400">P0.1 (100 ms Oklüzyon Basıncı)</div>
                <div
                  className={`text-xl font-mono font-black mt-0.5 ${
                    weanCalc.p01 === null
                      ? 'text-slate-400'
                      : weanCalc.p01 > 3.5
                        ? 'text-rose-500'
                        : weanCalc.p01 < 1.5
                          ? 'text-amber-500'
                          : 'text-emerald-500'
                  }`}
                >
                  {weanCalc.p01 !== null ? `${fmtTR(weanCalc.p01, 1)} cmH₂O` : '—'}
                </div>
                <div className="text-xs mt-1 text-slate-600 dark:text-slate-300">
                  {weanCalc.p01 === null
                    ? 'Nöral dürtü için P0.1 giriniz.'
                    : weanCalc.p01 < 1.5
                      ? '< 1,5: Düşük dürtü (aşırı PS / aşırı sedasyon → diyafram atrofisi [VIDD] riski!).'
                      : weanCalc.p01 <= 3.5
                        ? '1,5–3,5 cmH₂O: Optimal fizyolojik solunum dürtüsü.'
                        : '> 3,5 cmH₂O: Aşırı nöral dürtü / yetersiz destek (P-SILI veya SBT yorgunluk riski!).'}
                </div>
              </div>

              <div className={`rounded-xl border p-3.5 ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-[11px] font-semibold text-slate-400">
                  Asenkroni İndeksi — Thille 2006
                </div>
                <div
                  className={`text-xl font-mono font-black mt-0.5 ${
                    (weanCalc.aiPct ?? 0) > 10 ? 'text-rose-500' : 'text-emerald-500'
                  }`}
                >
                  %{fmtTR(weanCalc.aiPct ?? 0, 1)} ({weanCalc.totalAsyncEvents}/{weanCalc.totalNeuralAndVentEvents})
                </div>
                <div className="text-xs mt-1 text-slate-600 dark:text-slate-300">
                  {(weanCalc.aiPct ?? 0) > 10
                    ? '> %10 CİDDİ ASENKRONİ! (Asenkron Vent. + Boşa Efor) / (Toplam Vent. + Boşa Efor) — uzamış IMV & mortalite riski.'
                    : '≤ %10: Kabul edilebilir hasta-ventilatör uyumu.'}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: NMD 20-30-40 RULE & GBS vs MG PHARMACOLOGY */}
      {tab === 'nmd' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">
                FVC — Zorlu Vital Kapasite (mL/kg)
              </label>
              <input type="number" value={nmdFvc} onChange={(e) => setNmdFvc(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">
                MIP / NIF (cmH₂O — örn. −24)
              </label>
              <input type="number" value={nmdMip} onChange={(e) => setNmdMip(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-slate-500 dark:text-slate-400">
                MEP — Maks. Ekspiratuvar Basınç (cmH₂O)
              </label>
              <input type="number" value={nmdMep} onChange={(e) => setNmdMep(e.target.value)} className={inputCls} />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <label
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                nmdRapidDrop
                  ? 'bg-rose-600/15 border-rose-500 text-rose-600 dark:text-rose-300'
                  : isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <input
                type="checkbox"
                checked={nmdRapidDrop}
                onChange={(e) => setNmdRapidDrop(e.target.checked)}
                className="accent-rose-600"
              />
              <span>Son 24 saatte FVC/NIF’te &gt;%30 hızlı düşüş</span>
            </label>

            <label
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                nmdBulbar
                  ? 'bg-rose-600/15 border-rose-500 text-rose-600 dark:text-rose-300'
                  : isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <input
                type="checkbox"
                checked={nmdBulbar}
                onChange={(e) => setNmdBulbar(e.target.checked)}
                className="accent-rose-600"
              />
              <span>Bulber disfonksiyon (disfaji, dizartri, zayıf öksürük)</span>
            </label>
          </div>

          {nmdCalc && (
            <div
              className={`rounded-xl border p-4 space-y-2 ${
                nmdCalc.hits.length > 0
                  ? isDark
                    ? 'bg-rose-950/45 border-rose-600/70 text-rose-100'
                    : 'bg-rose-50 border-rose-300 text-rose-950'
                  : isDark
                    ? 'bg-emerald-950/35 border-emerald-700/60 text-emerald-100'
                    : 'bg-emerald-50 border-emerald-300 text-emerald-950'
              }`}
            >
              <div className="flex items-center gap-2 text-sm sm:text-base font-black">
                {nmdCalc.hits.length > 0 ? (
                  <>
                    <ShieldAlert className="w-5 h-5 text-rose-500 shrink-0" />
                    <span>ELEKTİF ERKEN ENTÜBASYON ALARMI ({nmdCalc.hits.length} Kriter Pozitif!)</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span>20–30–40 Eşikleri Altında (4–6 Saatte Bir Seri Ölçüme Devam)</span>
                  </>
                )}
              </div>

              {nmdCalc.hits.length > 0 ? (
                <div className="text-xs sm:text-sm leading-relaxed space-y-1.5">
                  <div>
                    <strong>Pozitif Eşikler:</strong> {nmdCalc.hits.join(' · ')}.
                  </div>
                  <div>
                    <strong>Hayati Farmakoloji Ayrımı:</strong> SpO₂ düşüşünü veya PaCO₂ artışını BEKLEMEYİN!{' '}
                    <strong>Guillain-Barré Sendromunda Süksinilkolin KESİNLİKLE KONTRENDİKEDİR</strong> (ölümcül hiperkalemi).{' '}
                    <strong>Myastenia Gravis’te</strong> ise Süksinilkoline direnç (1,5–2 mg/kg), non-depolarizan Rokuronyuma aşırı duyarlılık (%10–25 doz +{' '}
                    <PortalLink href="#tedavi=sugammadex" className="underline font-bold">
                      Sugammadeks
                    </PortalLink>{' '}
                    hazırlığı) vardır!
                  </div>
                </div>
              ) : (
                <p className="text-xs leading-relaxed">
                  Tek seferlik normal ölçüm güvence vermez; boyun fleksör zayıflığı, tek nefeste 20’ye kadar sayamama (&lt;15–20 yaklaşık FVC &lt; 1–1,5 L göstergesidir) ve otonomik dalgalanmaları YBÜ düzeyinde izleyin.
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
