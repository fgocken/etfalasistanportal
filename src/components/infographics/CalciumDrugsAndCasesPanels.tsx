import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Ban,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Syringe,
  ChevronRight,
  RotateCcw,
  Award
} from 'lucide-react';
import {
  CalciumPathwayId,
  IV_COMPATIBILITY_AGENTS,
  IvCompatStatus,
  TR_CALCIUM_PREPARATIONS,
  SEVEN_CALCIUM_INDICATIONS,
  HYPO_REPLACEMENT_PROTOCOL,
  HYPER_ICU_PROTOCOL,
  HYPERCALCEMIA_AVOID_MATRIX,
  CALCIUM_CLINICAL_SCENARIOS
} from './calciumDisordersData';
import {
  MobileStickyStepBar,
  scrollToCardTop,
  useHorizontalSwipe
} from './MobileStepNavigator';

interface PanelProps {
  isDark: boolean;
  activeDisorder: CalciumPathwayId;
}

export const CalciumDrugsAndCompatibilityPanel: React.FC<PanelProps> = ({
  isDark,
  activeDisorder
}) => {
  const [compatFilter, setCompatFilter] = useState<'all' | IvCompatStatus>('all');
  const [selectedAgentId, setSelectedAgentId] = useState<string>(IV_COMPATIBILITY_AGENTS[0].id);
  const [protocolView, setProtocolView] = useState<'hypo' | 'hyper'>(
    activeDisorder === 'hiperkalsemi' ? 'hyper' : 'hypo'
  );

  useEffect(() => {
    setProtocolView(activeDisorder === 'hiperkalsemi' ? 'hyper' : 'hypo');
  }, [activeDisorder]);

  const filteredAgents = IV_COMPATIBILITY_AGENTS.filter(
    (a) => compatFilter === 'all' || a.status === compatFilter
  );

  const activeAgent =
    filteredAgents.find((a) => a.id === selectedAgentId) ||
    filteredAgents[0] ||
    IV_COMPATIBILITY_AGENTS[0];

  const getStatusStyle = (status: IvCompatStatus) => {
    if (status === 'incompatible') {
      return {
        icon: <Ban className="w-4 h-4 shrink-0" />,
        short: 'Geçimsiz',
        box: isDark
          ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
          : 'bg-rose-50 border-rose-200 text-rose-900',
        text: 'text-rose-600 dark:text-rose-400'
      };
    }
    if (status === 'separate-line') {
      return {
        icon: <AlertTriangle className="w-4 h-4 shrink-0" />,
        short: 'Ayrı Hat',
        box: isDark
          ? 'bg-amber-950/40 border-amber-500/40 text-amber-200'
          : 'bg-amber-50 border-amber-200 text-amber-900',
        text: 'text-amber-700 dark:text-amber-400'
      };
    }
    return {
      icon: <CheckCircle2 className="w-4 h-4 shrink-0" />,
      short: 'Uyumlu',
      box: isDark
        ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-200'
        : 'bg-emerald-50 border-emerald-200 text-emerald-900',
      text: 'text-emerald-700 dark:text-emerald-400'
    };
  };

  const activeStyle = getStatusStyle(activeAgent.status);

  return (
    <div className="space-y-6">
      {/* 1. STEP-BY-STEP TREATMENT PROTOCOLS (SHAPED BY ACTIVE DISORDER AT THE TOP) */}
      <div
        className={`rounded-2xl border overflow-hidden ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div
          className={`px-5 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${
            isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50/70 border-slate-200'
          }`}
        >
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Basamaklı Klinik Tedavi Tabloları ·{' '}
              {protocolView === 'hypo' ? 'Hipokalsemi Replasmanı' : 'Hiperkalsemi YBÜ Protokolü'}
            </div>
            <h3 className={`text-base font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {protocolView === 'hypo'
                ? 'Hipokalsemi 4 Aşamalı Replasman Protokolü (TR Ampulleriyle)'
                : 'Hiperkalsemi 6 Basamaklı YBÜ Tedavi Protokolü'}
            </h3>
          </div>

          <div className="inline-flex p-1 rounded-lg bg-slate-100 dark:bg-slate-800 gap-1">
            <button
              type="button"
              onClick={() => setProtocolView('hypo')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                protocolView === 'hypo'
                  ? isDark
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Hipokalsemi (4 Aşama)
            </button>
            <button
              type="button"
              onClick={() => setProtocolView('hyper')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                protocolView === 'hyper'
                  ? isDark
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Hiperkalsemi (6 Basamak)
            </button>
          </div>
        </div>

        {/* Mobile Stacked Protocol Cards (< md) */}
        <div className="md:hidden divide-y divide-slate-200 dark:divide-slate-800">
          {protocolView === 'hypo'
            ? HYPO_REPLACEMENT_PROTOCOL.map((row) => (
                <div key={row.stage} className="p-4 space-y-2 text-xs">
                  <div>
                    <div className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {row.stage}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {row.context}
                    </div>
                  </div>
                  <div
                    className={`p-2.5 rounded-lg border font-medium leading-relaxed ${
                      isDark ? 'bg-slate-950/70 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  >
                    <span className="text-[11px] font-bold text-teal-700 dark:text-teal-400 block mb-0.5">
                      Doz &amp; Hazırlama:
                    </span>
                    {row.dose}
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    <strong className={isDark ? 'text-slate-200' : 'text-slate-800'}>Uygulama &amp; Takip:</strong>{' '}
                    {row.monitoring}
                  </p>
                </div>
              ))
            : HYPER_ICU_PROTOCOL.map((row) => (
                <div key={row.step} className="p-4 space-y-2 text-xs">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {row.step}
                    </div>
                    <span className="font-mono tabular-nums text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {row.onsetDuration}
                    </span>
                  </div>
                  <div
                    className={`p-2.5 rounded-lg border font-medium leading-relaxed ${
                      isDark ? 'bg-slate-950/70 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  >
                    {row.agent}
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {row.clinicalRole}
                  </p>
                </div>
              ))}
        </div>

        {/* Desktop Protocol Tables (≥ md) */}
        <div className="hidden md:block overflow-x-auto">
          {protocolView === 'hypo' ? (
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className={isDark ? 'bg-slate-950/60 text-slate-300' : 'bg-slate-50 text-slate-700'}>
                  <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800">
                    Aşama
                  </th>
                  <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800">
                    Doz ve Hazırlama (TR Standart Ampul: ~95 mg elementel Ca)
                  </th>
                  <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800">
                    Uygulama &amp; Takip
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {HYPO_REPLACEMENT_PROTOCOL.map((row) => (
                  <tr key={row.stage} className="align-top">
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {row.stage}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 whitespace-normal max-w-[200px]">
                        {row.context}
                      </div>
                    </td>
                    <td className={`py-3.5 px-4 font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                      {row.dose}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                      {row.monitoring}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className={isDark ? 'bg-slate-950/60 text-slate-300' : 'bg-slate-50 text-slate-700'}>
                  <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800">
                    Basamak
                  </th>
                  <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800">
                    Ajan ve Doz
                  </th>
                  <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800">
                    Etki Başlangıcı / Süresi
                  </th>
                  <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800">
                    Klinik Rol ve Kritik Uyarılar
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {HYPER_ICU_PROTOCOL.map((row) => (
                  <tr key={row.step} className="align-top">
                    <td className={`py-3.5 px-4 font-bold whitespace-nowrap ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {row.step}
                    </td>
                    <td className={`py-3.5 px-4 font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                      {row.agent}
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {row.onsetDuration}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                      {row.clinicalRole}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* 2. HYPERCALCEMIA: CONTRAINDICATED FLUIDS, DRUGS & PITFALLS MATRIX (PROMINENT IN HYPERCALCEMIA MODE) */}
      {protocolView === 'hyper' && (
        <div
          className={`rounded-2xl border overflow-hidden ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}
        >
          <div
            className={`px-5 py-4 border-b flex items-center justify-between gap-3 ${
              isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50/70 border-slate-200'
            }`}
          >
            <div>
              <div className="text-xs text-rose-600 dark:text-rose-400 font-semibold">
                Hiperkalsemi Hasta Güvenliği · Sıvı &amp; İlaç Tuzakları
              </div>
              <h3 className={`text-base font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Hiperkalsemide Kesinlikle Kaçınılması Gereken Sıvı ve İlaçlar Matrisi
              </h3>
            </div>
            <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
          </div>

          <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            {HYPERCALCEMIA_AVOID_MATRIX.map((item) => (
              <div
                key={item.id}
                className={`p-4 rounded-xl border space-y-2 ${
                  item.riskLevel === 'contraindicated'
                    ? isDark
                      ? 'bg-rose-950/25 border-rose-500/35'
                      : 'bg-rose-50/60 border-rose-200'
                    : isDark
                      ? 'bg-amber-950/25 border-amber-500/35'
                      : 'bg-amber-50/60 border-amber-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {item.category}
                    </div>
                    <h4 className={`text-xs sm:text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {item.agent}
                    </h4>
                  </div>
                  <span
                    className={`text-[11px] font-bold whitespace-nowrap shrink-0 ${
                      item.riskLevel === 'contraindicated'
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {item.riskLabel}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong>Mekanizma:</strong> {item.mechanism}
                </p>
                <div
                  className={`p-2.5 rounded-lg text-xs font-medium ${
                    isDark
                      ? 'bg-slate-950/70 text-slate-200 border border-slate-800'
                      : 'bg-white text-slate-800 border border-slate-200'
                  }`}
                >
                  <strong className="text-teal-700 dark:text-teal-400">Güvenli Alternatif: </strong>
                  {item.safeAlternative}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. INTERACTIVE IV LINE (Y-SITE) INCOMPATIBILITY CHECK MATRIX */}
      <div
        className={`rounded-2xl border overflow-hidden ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div
          className={`px-5 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${
            isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50/70 border-slate-200'
          }`}
        >
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Hasta Güvenliği · Y-Hattı Etkileşim Sorgulayıcı
            </div>
            <h3 className={`text-base font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              IV Kalsiyum Hat Geçimsizlik Kontrol Matrisi
            </h3>
          </div>

          <div className="inline-flex flex-wrap gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            {[
              { id: 'all' as const, label: 'Tümü' },
              { id: 'incompatible' as const, label: 'Kesinlikle Geçimsiz' },
              { id: 'separate-line' as const, label: 'Ayrı Hat' },
              { id: 'compatible' as const, label: 'Uyumlu' }
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setCompatFilter(f.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  compatFilter === f.id
                    ? isDark
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div
            className={`lg:col-span-6 p-4 grid grid-cols-1 sm:grid-cols-2 gap-2 lg:border-r ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}
          >
            {filteredAgents.map((agent) => {
              const st = getStatusStyle(agent.status);
              const isSelected = activeAgent.id === agent.id;
              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => setSelectedAgentId(agent.id)}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between gap-1.5 ${
                    isSelected
                      ? isDark
                        ? 'bg-slate-800 border-sky-400 text-white'
                        : 'bg-sky-50/70 border-sky-500 text-slate-900'
                      : isDark
                        ? 'bg-slate-950/40 border-slate-800 text-slate-200 hover:bg-slate-800/60'
                        : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-xs font-bold leading-snug">{agent.name}</div>
                  <div className={`flex items-center gap-1.5 text-[11px] font-semibold ${st.text}`}>
                    {st.icon}
                    <span>{st.short}</span>
                    <span className="text-slate-400 font-normal">· {agent.group}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className={`p-4 rounded-xl border space-y-1.5 ${activeStyle.box}`}>
                <div className="flex items-center gap-2 text-xs font-bold">
                  {activeStyle.icon}
                  <span>{activeAgent.statusLabel}</span>
                </div>
                <div className="text-base font-bold">{activeAgent.name}</div>
              </div>

              <div className="space-y-3 text-xs leading-relaxed">
                <div>
                  <div className="font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    Kimyasal / Klinik Mekanizma
                  </div>
                  <p className={isDark ? 'text-slate-200' : 'text-slate-800'}>{activeAgent.mechanism}</p>
                </div>
                <div>
                  <div className="font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    Güvenli Uygulama Kuralı
                  </div>
                  <p className={isDark ? 'text-slate-200' : 'text-slate-800'}>{activeAgent.guidance}</p>
                </div>
              </div>
            </div>

            <div
              className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
                isDark
                  ? 'bg-rose-950/30 border-rose-500/30 text-rose-200'
                  : 'bg-rose-50/80 border-rose-200 text-rose-900'
              }`}
            >
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
              <span>
                <strong>Hızlı Puşe Uyarısı:</strong> 2 dakikadan hızlı IV kalsiyum puşesi bradikardi, vazodilatasyon ve derin hipotansiyon yapar; sürekli EKG monitörizasyonu altında rutin replasmanda 10–15 dk’da (hiperkalemide 2–5 dk, aktif arrestte 1–2 dk) uygulayın.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. TR PREPARATIONS EQUIVALENCE TABLE & 7 INDICATIONS */}
      <div
        className={`rounded-2xl border overflow-hidden ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div
          className={`px-4 sm:px-5 py-4 border-b flex items-center justify-between gap-3 ${
            isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50/70 border-slate-200'
          }`}
        >
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Farmakoloji &amp; Doz Standardizasyonu
            </div>
            <h3 className={`text-base font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Türkiye Kalsiyum Preparatları ve Yurtdışı Eşdeğerlik Tablosu
            </h3>
          </div>
          <Syringe className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
        </div>

        {/* Mobile stacked cards */}
        <div className="md:hidden divide-y divide-slate-200 dark:divide-slate-800">
          {TR_CALCIUM_PREPARATIONS.map((prep) => (
            <div key={prep.type} className="p-4 space-y-2 text-xs">
              <div className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {prep.type}
              </div>
              <div className="text-slate-600 dark:text-slate-300 italic">{prep.brandForm}</div>
              <div className="text-slate-600 dark:text-slate-300 leading-relaxed">
                <span className="font-semibold text-slate-500 dark:text-slate-400">Tuz: </span>
                {prep.saltContent}
              </div>
              <div
                className={`p-2.5 rounded-lg border ${
                  isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200/80'
                }`}
              >
                <div className={`font-semibold font-mono tabular-nums ${isDark ? 'text-teal-300' : 'text-teal-800'}`}>
                  {prep.elementalAndEquiv}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                  {prep.routeNote}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className={isDark ? 'bg-slate-950/60 text-slate-300' : 'bg-slate-50 text-slate-700'}>
                <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800">
                  Preparat Türü
                </th>
                <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800">
                  Ticari / Standart Form
                </th>
                <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800">
                  Tuz İçeriği
                </th>
                <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800">
                  Elementel Ca &amp; Eşdeğerlik
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {TR_CALCIUM_PREPARATIONS.map((prep) => (
                <tr key={prep.type} className="align-top">
                  <td className={`py-3.5 px-4 font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {prep.type}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 italic">
                    {prep.brandForm}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                    {prep.saltContent}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className={`font-semibold font-mono tabular-nums ${isDark ? 'text-teal-300' : 'text-teal-800'}`}>
                      {prep.elementalAndEquiv}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {prep.routeNote}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. 7 CORE CLINICAL INDICATIONS */}
      <div className="space-y-3">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Klinik Uygulama Alanları
          </div>
          <h3 className={`text-base font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            IV Kalsiyum Preparatlarının 7 Temel Klinik Endikasyonu
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SEVEN_CALCIUM_INDICATIONS.map((ind) => (
            <div
              key={ind.number}
              className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 ${
                ind.fullWidth ? 'md:col-span-2' : ''
              } ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                      isDark ? 'bg-slate-800 text-teal-300' : 'bg-slate-900 text-white'
                    }`}
                  >
                    {ind.number}
                  </span>
                  <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {ind.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {ind.mechanismAndContext}
                </p>
              </div>
              <div
                className={`p-2.5 rounded-lg text-xs font-medium ${
                  isDark
                    ? 'bg-slate-950/70 text-slate-200 border border-slate-800'
                    : 'bg-slate-50 text-slate-800 border border-slate-200/80'
                }`}
              >
                <span className="font-bold text-teal-700 dark:text-teal-400">Doz: </span>
                {ind.trDose}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const CalciumCaseSimulatorPanel: React.FC<PanelProps> = ({ isDark, activeDisorder }) => {
  const [filterMode, setFilterMode] = useState<'active' | 'all'>('active');
  const [activeCaseIdx, setActiveCaseIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const caseCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveCaseIdx(0);
  }, [activeDisorder, filterMode]);

  const visibleCases = useMemo(() => {
    if (filterMode === 'all') return CALCIUM_CLINICAL_SCENARIOS;
    return CALCIUM_CLINICAL_SCENARIOS.filter((sc) => sc.disorder === activeDisorder);
  }, [filterMode, activeDisorder]);

  const safeIdx = Math.min(activeCaseIdx, Math.max(0, visibleCases.length - 1));
  const activeCase = visibleCases[safeIdx] || CALCIUM_CLINICAL_SCENARIOS[0];
  const selectedOptionId = answers[activeCase.id];
  const selectedOption = activeCase.options.find((o) => o.id === selectedOptionId);

  const goToCase = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(visibleCases.length - 1, nextIdx));
    setActiveCaseIdx(clamped);
    requestAnimationFrame(() => scrollToCardTop(caseCardRef.current));
  };

  const caseSwipeHandlers = useHorizontalSwipe(
    () => {
      if (safeIdx < visibleCases.length - 1) goToCase(safeIdx + 1);
    },
    () => {
      if (safeIdx > 0) goToCase(safeIdx - 1);
    }
  );

  const answeredCount = visibleCases.filter((sc) => Boolean(answers[sc.id])).length;
  const correctCount = visibleCases.filter((sc) => {
    const picked = answers[sc.id];
    return sc.options.find((o) => o.id === picked)?.isCorrect;
  }).length;

  const handleSelectOption = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [activeCase.id]: optionId }));
  };

  const handleResetCases = () => {
    setAnswers({});
    setActiveCaseIdx(0);
  };

  return (
    <div className="space-y-5">
      {/* Case Selector & Disorder Filter Header */}
      <div
        className={`rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div className="hidden lg:flex flex-wrap items-center gap-2">
          {visibleCases.map((sc, idx) => {
            const picked = answers[sc.id];
            const isCorrect = picked ? sc.options.find((o) => o.id === picked)?.isCorrect : undefined;
            const isCurrent = idx === safeIdx;
            const tagLabel = sc.shortTag || (sc.disorder === 'hipokalsemi' ? 'Hipo' : 'Hiper');
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => goToCase(idx)}
                className={`px-3 py-2 rounded-lg border text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
                  isCurrent
                    ? isDark
                      ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                      : 'bg-sky-600 border-sky-700 text-white'
                    : isDark
                      ? 'bg-slate-950/50 border-slate-800 text-slate-300 hover:bg-slate-800'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>
                  Vaka {idx + 1} ({tagLabel})
                </span>
                {isCorrect === true && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                {isCorrect === false && <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setFilterMode((m) => (m === 'active' ? 'all' : 'active'))}
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
              filterMode === 'all'
                ? isDark
                  ? 'bg-teal-500/20 border-teal-400 text-teal-200'
                  : 'bg-teal-600 border-teal-700 text-white'
                : isDark
                  ? 'bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800'
                  : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {filterMode === 'active'
              ? `Tüm Vakaları Göster (${CALCIUM_CLINICAL_SCENARIOS.length})`
              : `Yalnızca ${activeDisorder === 'hipokalsemi' ? 'Hipokalsemi' : 'Hiperkalsemi'} Vakaları`}
          </button>

          <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>
              Doğru: <strong>{correctCount}</strong> / {visibleCases.length} ({answeredCount} yanıtlandı)
            </span>
          </div>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={handleResetCases}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Sıfırla</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Sticky Mini Case Bar (< lg) */}
      <MobileStickyStepBar
        steps={visibleCases.map((sc) => ({
          id: sc.id,
          shortTitle: sc.shortTag || sc.title
        }))}
        stepIndex={safeIdx}
        onSelectStep={goToCase}
        isDark={isDark}
        accent="sky"
        unitLabel="Vaka"
      />

      {/* Active Case Card (Swipe-enabled + Auto Scroll-to-Top Anchor) */}
      <div
        ref={caseCardRef}
        onTouchStart={caseSwipeHandlers.onTouchStart}
        onTouchEnd={caseSwipeHandlers.onTouchEnd}
        className={`rounded-2xl border overflow-hidden ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div
          className={`p-5 border-b space-y-4 ${
            isDark ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50/70 border-slate-200'
          }`}
        >
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <span>{activeCase.badge}</span>
              <span aria-hidden="true">·</span>
              <span>{activeCase.setting}</span>
            </div>
            <h3 className={`text-base sm:text-lg font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {activeCase.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed max-w-4xl">
              {activeCase.vignette}
            </p>
          </div>

          {/* Patient Monitor / ABG Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {activeCase.vitals.map((v) => (
              <div
                key={v.label}
                className={`p-3 rounded-xl border ${
                  v.critical
                    ? isDark
                      ? 'bg-rose-950/35 border-rose-500/35'
                      : 'bg-rose-50 border-rose-200'
                    : isDark
                      ? 'bg-slate-900 border-slate-800'
                      : 'bg-white border-slate-200'
                }`}
              >
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {v.label}
                </div>
                <div
                  className={`text-sm font-bold font-mono tabular-nums mt-0.5 ${
                    v.critical
                      ? 'text-rose-700 dark:text-rose-300'
                      : isDark
                        ? 'text-slate-100'
                        : 'text-slate-900'
                  }`}
                >
                  {v.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {activeCase.question}
          </div>

          <div className="space-y-2.5">
            {activeCase.options.map((opt) => {
              const isPicked = selectedOptionId === opt.id;
              const showOutcome = Boolean(selectedOptionId);
              let optionClass = isDark
                ? 'bg-slate-950/50 border-slate-800 text-slate-200 hover:bg-slate-800'
                : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50';

              if (showOutcome) {
                if (opt.isCorrect) {
                  optionClass = isDark
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-100'
                    : 'bg-emerald-50 border-emerald-400 text-emerald-950';
                } else if (isPicked && !opt.isCorrect) {
                  optionClass = isDark
                    ? 'bg-rose-950/40 border-rose-500/50 text-rose-100'
                    : 'bg-rose-50 border-rose-400 text-rose-950';
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(opt.id)}
                  className={`w-full p-3.5 rounded-xl border text-left transition-colors cursor-pointer flex items-start gap-3 ${optionClass}`}
                >
                  <span
                    className={`w-6 h-6 rounded-md font-mono text-xs font-bold uppercase flex items-center justify-center shrink-0 mt-0.5 ${
                      isPicked
                        ? 'bg-sky-600 text-white'
                        : isDark
                          ? 'bg-slate-800 text-slate-300'
                          : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span className="text-xs sm:text-sm leading-relaxed">{opt.text}</span>
                </button>
              );
            })}
          </div>

          {selectedOption && (
            <div
              className={`p-4 rounded-xl border space-y-2 ${
                selectedOption.isCorrect
                  ? isDark
                    ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-100'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : isDark
                    ? 'bg-rose-950/35 border-rose-500/40 text-rose-100'
                    : 'bg-rose-50 border-rose-200 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold">
                {selectedOption.isCorrect ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                )}
                <span>{selectedOption.isCorrect ? 'Doğru Klinik Karar' : 'Dikkat — Yeniden Değerlendir'}</span>
              </div>
              <p className="text-xs leading-relaxed">{selectedOption.feedback}</p>
              <div className="pt-2 border-t border-current/15 text-xs">
                <strong>Klinik İnci:</strong> {activeCase.pearl}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => goToCase(safeIdx - 1)}
              className={`px-3.5 py-2 rounded-lg border text-xs font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              ← Önceki Vaka
            </button>
            <button
              type="button"
              disabled={safeIdx === visibleCases.length - 1}
              onClick={() => goToCase(safeIdx + 1)}
              className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border text-xs font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                isDark
                  ? 'bg-sky-600 border-sky-500 text-white hover:bg-sky-500'
                  : 'bg-sky-600 border-sky-700 text-white hover:bg-sky-700'
              }`}
            >
              <span>Sonraki Vaka</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
