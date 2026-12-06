import React from 'react';
import { 
  Activity, 
  ChevronRight, 
  Droplets,
  Heart, 
  FileText, 
  Scale, 
  Layers, 
  Calculator, 
  Wind, 
  ShieldAlert, 
  Sliders, 
  ArrowRight,
  Info
} from 'lucide-react';
import { IcuAdmissionCriteriaView, IcuCriteriaTabType } from './IcuAdmissionCriteriaView';
import { CrrtGuideView } from './CrrtGuideView';
import { PortalLink } from '../common/PortalLink';
import { useHashSubRoute } from '../../hooks/useHashSubRoute';

interface IcuWorkspaceProps {
  isDark: boolean;
  initialSubId?: string | null;
}

type IcuSubId = IcuCriteriaTabType | 'crrt';

const VALID_ICU_SUBS: readonly IcuSubId[] = ['priority', 'diagnosis', 'objective', 'levels', 'scoring', 'crrt'];

export const IcuWorkspace: React.FC<IcuWorkspaceProps> = ({ isDark, initialSubId }) => {
  const { activeSubId, selectSub, clearSub, getSubHref } = useHashSubRoute<IcuSubId>(
    'icu',
    (initialSubId as IcuSubId | null) || undefined,
    VALID_ICU_SUBS
  );

  if (activeSubId === 'crrt') {
    return <CrrtGuideView isDark={isDark} onBack={clearSub} />;
  }

  if (activeSubId) {
    return (
      <IcuAdmissionCriteriaView
        isDark={isDark}
        initialTab={activeSubId}
        onBack={clearSub}
      />
    );
  }

  return (
    <div className={`w-full rounded-2xl border flex flex-col shadow-sm transition-all overflow-hidden ${
      isDark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
    }`}>
      {/* Header */}
      <div className={`p-5 sm:p-6 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        isDark ? 'bg-slate-800/80 border-slate-800' : 'bg-slate-50 border-slate-200'
      }`}>
        <div className="flex items-center gap-3.5">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
            isDark ? 'bg-rose-500/20 text-rose-400' : 'bg-rose-100 text-rose-800'
          }`}>
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-black tracking-tight">
                Yoğun Bakım Ünitesi (YBÜ)
              </h2>
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                isDark ? 'bg-rose-950/80 text-rose-300 border border-rose-800/50' : 'bg-rose-50 text-rose-700 border border-rose-200'
              }`}>
                Klinik Araçlar & Protokoller
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
              Şişli Hamidiye Etfal EAH Anestezi & Reanimasyon Kliniği Yoğun Bakım Uygulamaları
            </p>
          </div>
        </div>
      </div>

      {/* Cards Catalog */}
      <div className="p-5 sm:p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
              Yoğun Bakım Uygulama Kataloğu
            </h3>
            <p className="text-xs text-slate-500">
              Kullanmak istediğiniz yoğun bakım klinik aracını aşağıdan seçiniz
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Card 1: Yoğun Bakım Endikasyonu (Kabul Kriterleri) */}
          <PortalLink
            href={getSubHref('priority')}
            onNavigate={() => selectSub('priority')}
            className={`group rounded-2xl border p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 cursor-pointer hover:shadow-lg hover:-translate-y-0.5 ${
              isDark 
                ? 'bg-slate-800/40 hover:bg-slate-800/70 border-slate-800 hover:border-rose-500/50' 
                : 'bg-white hover:bg-rose-50/30 border-slate-200 hover:border-rose-300 shadow-2xs'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                  isDark ? 'bg-rose-500/15 text-rose-400' : 'bg-rose-100 text-rose-700'
                }`}>
                  <Scale className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                  SCCM · ESICM · Sağlık Bakanlığı
                </span>
              </div>

              <div>
                <h4 className="text-base font-black text-slate-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                  Yoğun Bakım Endikasyonu (Kabul Kriterleri)
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                  Society of Critical Care Medicine (SCCM) ve ESICM rehberliğinde 4 temel model üzerinden yoğun bakım yatış ve triyaj kılavuzu.
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0"></span>
                  <span><strong>SCCM Triyaj Modeli:</strong> Öncelik 1, 2, 3 ve 4 (DNR/DNI)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0"></span>
                  <span><strong>Tanı & Organ Sistemleri:</strong> 9 ana sistem detaylı yatış kriterleri</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0"></span>
                  <span><strong>Objektif Parametreler:</strong> Vital, Kan Gazı, Biyokimya kritik eşikleri</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0"></span>
                  <span><strong>Bakım Basamakları:</strong> 1., 2. ve 3. Basamak YBÜ standartları</span>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1">
                Kabul Kriterlerini İncele
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                4 Model Rehberi
              </span>
            </div>
          </PortalLink>

          {/* Card 2: Fizyolojik Skorlama Sistemleri (SOFA & NEWS2) */}
          <PortalLink
            href={getSubHref('scoring')}
            onNavigate={() => selectSub('scoring')}
            className={`group rounded-2xl border p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 cursor-pointer hover:shadow-lg hover:-translate-y-0.5 ${
              isDark 
                ? 'bg-slate-800/40 hover:bg-slate-800/70 border-slate-800 hover:border-teal-500/50' 
                : 'bg-white hover:bg-teal-50/30 border-slate-200 hover:border-teal-300 shadow-2xs'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                  isDark ? 'bg-teal-500/15 text-teal-400' : 'bg-teal-100 text-teal-700'
                }`}>
                  <Calculator className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/15 text-teal-600 dark:text-teal-400 border border-teal-500/20">
                  Sepsis-3 · Erken Uyarı
                </span>
              </div>

              <div>
                <h4 className="text-base font-black text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  Fizyolojik Skorlama Sistemleri (SOFA & NEWS2)
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                  Sepsis-3 organ disfonksiyonu tayini için SOFA Skoru ve servis hastalarında bozulmayı erken saptayan Ulusal Erken Uyarı Skoru (NEWS2).
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0"></span>
                  <span><strong>SOFA Hesaplayıcı:</strong> 6 Organ sistemi üzerinden organ disfonksiyonu skoru</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0"></span>
                  <span><strong>NEWS2 Kılavuzu:</strong> Skor &ge; 7 acil YBÜ yatışı & resüsitasyon</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0"></span>
                  <span><strong>Mortalite Öngörüsü:</strong> APACHE II/IV ve SAPS 3 klinik özetleri</span>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-teal-600 dark:text-teal-400 flex items-center gap-1">
                Skorlama Aracını Aç
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                İnteraktif Hesaplama
              </span>
            </div>
          </PortalLink>

          {/* Card 3: Prismaflex CRRT Takip Rehberi & Hesaplayıcı */}
          <PortalLink
            href={getSubHref('crrt')}
            onNavigate={() => selectSub('crrt')}
            className={`group rounded-2xl border p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 cursor-pointer hover:shadow-lg hover:-translate-y-0.5 md:col-span-2 ${
              isDark
                ? 'bg-slate-800/50 hover:bg-slate-800/80 border-emerald-500/30 hover:border-emerald-400/60'
                : 'bg-white hover:bg-emerald-50/30 border-emerald-200 hover:border-emerald-400 shadow-2xs'
            }`}
          >
            <div className="space-y-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                    isDark ? 'bg-emerald-500/15 text-emerald-400' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    <Droplets className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-black text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      Prismaflex CRRT Takip Rehberi &amp; Hesaplayıcı
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Baxter Kalmar (Sitratlı CVVHDF) &amp; Dialisan (Heparinli / Antikoagülansız) · M150 Tedavi Seti
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
                  M150 · Kalmar · KDIGO
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className={`rounded-xl border px-3 py-2.5 ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-slate-50 border-slate-200/80'}`}>
                  <div className="flex items-center justify-between font-bold text-teal-600 dark:text-teal-400">
                    <span>Sitratlı CVVHDF</span>
                    <span className="font-mono text-[10px] opacity-80">18/0 + B22</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    Canlı doz/FF%, 3×3 Ca matrisi (0,25–0,50), HCO₃⁻(std) &amp; akümülasyon
                  </p>
                </div>

                <div className={`rounded-xl border px-3 py-2.5 ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-slate-50 border-slate-200/80'}`}>
                  <div className="flex items-center justify-between font-bold text-indigo-600 dark:text-indigo-400">
                    <span>Dialisan &amp; UFH</span>
                    <span className="font-mono text-[10px] opacity-80">BG 0 / 2 / 4</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    CVVHDF/CVVHD/CVVH/SCUF, serum K⁺ önerisi, UFH bolus-idame &amp; aPTT
                  </p>
                </div>

                <div className={`rounded-xl border px-3 py-2.5 ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-slate-50 border-slate-200/80'}`}>
                  <div className="flex items-center justify-between font-bold text-rose-600 dark:text-rose-400">
                    <span>Basınç &amp; M150 İncileri</span>
                    <span className="font-mono text-[10px] opacity-80">TMP · ΔP</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    Clogging/Clotting, P<sub>access</sub>/P<sub>return</sub>, 72 sa M150, kateter &amp; fosfat/AB
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                CRRT Takip Rehberini Aç
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                Karar Destek &amp; Hesaplayıcı
              </span>
            </div>
          </PortalLink>

          {/* Card 4: Anestezi & YBÜ Kalsiyum Bozuklukları İnteraktif Stüdyosu */}
          <PortalLink
            href="#infografik=calcium-disorders-icu"
            className={`group rounded-2xl border p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 cursor-pointer hover:shadow-lg hover:-translate-y-0.5 ${
              isDark
                ? 'bg-slate-800/40 hover:bg-slate-800/70 border-slate-800 hover:border-sky-500/50'
                : 'bg-white hover:bg-sky-50/30 border-slate-200 hover:border-sky-300 shadow-2xs'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                  isDark ? 'bg-sky-500/15 text-sky-400' : 'bg-sky-100 text-sky-700'
                }`}>
                  <Activity className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-sky-600 dark:text-sky-400">
                  Miller · Stoelting · Marino · RCA-CRRT
                </span>
              </div>

              <div>
                <h4 className="text-base font-black text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  Kalsiyum Bozukluklarına Yaklaşım
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                  Hipokalsemi ve hiperkalsemi karar ağacı, canlı SVG EKG (QTc) ve pH–iCa²⁺ simülatörü, TR ampul/infüzyon ve RCA-CRRT sitrat birikimi (&gt;2,5) hesaplayıcıları, IV geçimsizlik matrisi ve 6 klinik vaka.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-sky-600 dark:text-sky-400 flex items-center gap-1">
                Kalsiyum İnfografik Stüdyosunu Aç
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                İnteraktif İnfografik &amp; Hesaplayıcı
              </span>
            </div>
          </PortalLink>

          {/* 4. Sodyum Bozukluklarına Yaklaşım (Melez Stüdyo) */}
          <PortalLink
            href="#infografik=sodium-disorders-icu"
            className={`group text-left p-5 rounded-2xl border transition-all flex flex-col justify-between cursor-pointer ${
              isDark
                ? 'bg-slate-800/40 hover:bg-slate-800/70 border-slate-800 hover:border-teal-500/50'
                : 'bg-white hover:bg-teal-50/30 border-slate-200 hover:border-teal-300 shadow-2xs'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                  isDark ? 'bg-teal-500/15 text-teal-400' : 'bg-teal-100 text-teal-700'
                }`}>
                  <Activity className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-teal-600 dark:text-teal-400">
                  Adrogué–Madias · ESE · dDAVP · CSW
                </span>
              </div>

              <div>
                <h4 className="text-base font-black text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  Sodyum Bozukluklarına Yaklaşım
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                  6+6 adımlı hiponatremi/hipernatremi karar ağacı, 8+8 etiyoloji ve uyanık/anestezili karşılaştırma matrisi, canlı SVG beyin &amp; ODS simülatörü, Adrogué–Madias, Furst/EWC, Osmolar Açık, acil %3 NaCl bolus/hazırlama ve 6 klinik vaka.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-teal-600 dark:text-teal-400 flex items-center gap-1">
                Sodyum Melez Stüdyosunu Aç
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                İnteraktif İnfografik &amp; Hesaplayıcı
              </span>
            </div>
          </PortalLink>

          {/* 5. Potasyum Bozukluklarına Yaklaşım (Melez Stüdyo) */}
          <PortalLink
            href="#infografik=potassium-disorders-icu"
            className={`group text-left p-5 rounded-2xl border transition-all flex flex-col justify-between cursor-pointer ${
              isDark
                ? 'bg-slate-800/40 hover:bg-slate-800/70 border-slate-800 hover:border-amber-500/50'
                : 'bg-white hover:bg-amber-50/30 border-slate-200 hover:border-amber-300 shadow-2xs'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                  isDark ? 'bg-amber-500/15 text-amber-400' : 'bg-amber-100 text-amber-700'
                }`}>
                  <Activity className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                  KDIGO · ERC · EKG · KCl/Kaliphos
                </span>
              </div>

              <div>
                <h4 className="text-base font-black text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  Potasyum Bozukluklarına Yaklaşım
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                  6+6 adımlı hipokalemi/hiperkalemi karar ağacı, 8+8 etiyoloji ve uyanık/anestezili tablosu, canlı SVG EKG &amp; Nernst (IV Ca²⁺) simülatörü, acil hiperkalemi + TR dekstroz, KCl/Kaliphos, pH şift, idrar K/Cr ve 6 klinik vaka.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                Potasyum Melez Stüdyosunu Aç
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                İnteraktif İnfografik &amp; Hesaplayıcı
              </span>
            </div>
          </PortalLink>

          {/* 6. Non-İnvaziv Ventilasyon (NIV) Klinik Rehberi & Dalga Stüdyosu */}
          <PortalLink
            href="#arac=mechanical-ventilation&sub=niv"
            className={`group text-left p-5 rounded-2xl border transition-all flex flex-col justify-between cursor-pointer ${
              isDark
                ? 'bg-slate-800/40 hover:bg-slate-800/70 border-slate-800 hover:border-sky-500/50'
                : 'bg-white hover:bg-sky-50/30 border-slate-200 hover:border-sky-300 shadow-2xs'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                  isDark ? 'bg-sky-500/15 text-sky-400' : 'bg-sky-100 text-sky-700'
                }`}>
                  <Wind className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-sky-600 dark:text-sky-400">
                  ERS/ATS · ESICM 2023 · PREOXI · HACOR-U
                </span>
              </div>

              <div>
                <h4 className="text-base font-black text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  Non-İnvaziv Ventilasyon (NIV): Klinik Rehber &amp; Dalga Simülatörü
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                  KOAH, AKPÖ, de novo hipoksemik ASY, post-ekstübasyon ve preoksijenasyon karar ağacı; mavi dirsek (Non-Vented) / Vented donanım güvenliği, HFNC + NIV hibrit kombinasyon protokolleri, Updated HACOR (Duan 2022) &amp; P-SILI hesaplayıcıları, canlı SVG asenkroni monitörü ve 6 klinik vaka.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-sky-600 dark:text-sky-400 flex items-center gap-1">
                NIV Klinik Stüdyosunu Aç
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                Solunumsal Destek · Modül 02
              </span>
            </div>
          </PortalLink>

          {/* 7. Yüksek Akımlı Nazal Oksijen Tedavisi (HFNO / HFNC) & ROX Stüdyosu */}
          <PortalLink
            href="#arac=mechanical-ventilation&sub=hfnc"
            className={`group text-left p-5 rounded-2xl border transition-all flex flex-col justify-between cursor-pointer ${
              isDark
                ? 'bg-slate-800/40 hover:bg-slate-800/70 border-slate-800 hover:border-cyan-500/50'
                : 'bg-white hover:bg-cyan-50/30 border-slate-200 hover:border-cyan-300 shadow-2xs'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                  isDark ? 'bg-cyan-500/15 text-cyan-400' : 'bg-cyan-100 text-cyan-700'
                }`}>
                  <Wind className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-cyan-600 dark:text-cyan-400">
                  ERS 2022 · Global ARDS 2024 · SOHO 2026 · ROX
                </span>
              </div>

              <div>
                <h4 className="text-base font-black text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  Yüksek Akımlı Nazal Oksijen (HFNO / HFNC) &amp; ROX Stüdyosu
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                  Canlı PIFR / oda havası sürüklenmesi / dinamik PEEP / Trakeostomi (HFT) simülatörü, 2024 Küresel ARDS (≥30 L/dk) &amp; Uyanık Pron rehberi, &quot;Önce FiO₂, Sonra Akım&quot; weaning değerlendiricisi, ROX / ROX-HR &amp; türbinli tüp süresi hesaplayıcıları ve 6 klinik vaka.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 flex items-center gap-1">
                HFNO / ROX Stüdyosunu Aç
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                Solunumsal Destek · Modül 03
              </span>
            </div>
          </PortalLink>

          {/* 8. İnvaziv Mekanik Ventilasyon (IMV): 12 Mod, ARDS & Dalga Stüdyosu */}
          <PortalLink
            href="#arac=mechanical-ventilation&sub=imv"
            className={`group text-left p-5 rounded-2xl border transition-all flex flex-col justify-between cursor-pointer ${
              isDark
                ? 'bg-slate-800/40 hover:bg-slate-800/70 border-slate-800 hover:border-indigo-500/50'
                : 'bg-white hover:bg-indigo-50/30 border-slate-200 hover:border-indigo-300 shadow-2xs'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                  isDark ? 'bg-indigo-500/15 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                }`}>
                  <Sliders className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                  ESICM 2023 · ATS 2024 · Chatburn 12 Mod · Liberation
                </span>
              </div>

              <div>
                <h4 className="text-base font-black text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  İnvaziv Mekanik Ventilasyon (IMV): 12 Mod, ARDS &amp; Dalga Stüdyosu
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                  20–30–40 nöromüsküler entübasyon kuralı (GBS vs Myastenia Gravis), hareket denklemi, ΔP &amp; Mekanik Güç (Gattinoni/Becher), 12 modluk Chatburn matrisi, 9 klinik fenotip sihirbazı, fizyolojik düzeltmeli 10 senaryolu canlı SVG dalga monitörü, WIPO/weaning ve 6 klinik vaka.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                IMV &amp; Dalga Stüdyosunu Aç
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                Solunumsal Destek · Modül 04
              </span>
            </div>
          </PortalLink>
        </div>

        {/* Info banner at bottom */}
        <div className={`p-4 rounded-xl border flex items-center gap-3 text-xs ${
          isDark ? 'bg-slate-800/30 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
        }`}>
          <Info className="w-4 h-4 text-slate-400 shrink-0" />
          <span>
            Yoğun bakım kabul kararı, hastanın akut geri dönüşlülük (reversibilite) potansiyeli ve yoğun organ desteği gereksinimi göz önünde bulundurularak sorumlu öğretim üyesi ve yoğun bakım uzmanı konsültasyonu ile kesinleştirilir.
          </span>
        </div>
      </div>
    </div>
  );
};
