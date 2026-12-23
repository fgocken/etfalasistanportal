/**
 * Perioperatif Komorbiditelerin Yönetimi (+Öksüz Anestezi)
 * Merkezi Kategori ve Hastalık Kayıt Defteri
 *
 * Yeni hastalık eklemek için:
 * 1) `src/data/comorbidities/<hastalik>.ts` dosyasını oluşturun.
 * 2) Aşağıdaki `REGISTERED_COMORBIDITIES` dizisine ekleyin.
 * Tüm kategori sayaçları, arama motoru, Dashboard özeti ve global arama otomatik güncellenir.
 */

import {
  ComorbidityCategory,
  ComorbidityCategoryMeta,
  ComorbidityDefinition,
} from '../../types/comorbidities';
import { hypertension } from './hypertension';
import { coronaryArteryDisease } from './coronaryArteryDisease';
import { aorticStenosis } from './aorticStenosis';
import { aorticRegurgitation } from './aorticRegurgitation';
import { mitralStenosis } from './mitralStenosis';
import { mitralRegurgitation } from './mitralRegurgitation';
import { tricuspidStenosis } from './tricuspidStenosis';
import { tricuspidRegurgitation } from './tricuspidRegurgitation';
import { pulmonicStenosis } from './pulmonicStenosis';
import { pulmonicRegurgitation } from './pulmonicRegurgitation';
import { prostheticHeartValves } from './prostheticHeartValves';
import { atrialSeptalDefect } from './atrialSeptalDefect';
import { ventricularSeptalDefect } from './ventricularSeptalDefect';
import { patentDuctusArteriosus } from './patentDuctusArteriosus';
import { coarctationOfTheAorta } from './coarctationOfTheAorta';
import { ebsteinAnomaly } from './ebsteinAnomaly';
import { tetralogyOfFallot } from './tetralogyOfFallot';
import { eisenmengerSyndrome } from './eisenmengerSyndrome';
import { tricuspidAtresia } from './tricuspidAtresia';
import { transpositionOfGreatArteries } from './transpositionOfGreatArteries';
import { firstDegreeAvBlock } from './firstDegreeAvBlock';
import { secondDegreeAvBlock } from './secondDegreeAvBlock';
import { thirdDegreeAvBlock } from './thirdDegreeAvBlock';
import { leftBundleBranchBlock } from './leftBundleBranchBlock';
import { rightBundleBranchBlock } from './rightBundleBranchBlock';
import { sinusTachycardia } from './sinusTachycardia';
import { prematureAtrialContractions } from './prematureAtrialContractions';
import { supraventricularTachycardia } from './supraventricularTachycardia';
import { wolffParkinsonWhite } from './wolffParkinsonWhite';
import { multifocalAtrialTachycardia } from './multifocalAtrialTachycardia';
import { atrialFibrillation } from './atrialFibrillation';
import { atrialFlutter } from './atrialFlutter';
import { prematureVentricularComplexes } from './prematureVentricularComplexes';
import { ventricularTachycardia } from './ventricularTachycardia';
import { ventricularFibrillation } from './ventricularFibrillation';
import { sinusBradycardia } from './sinusBradycardia';
import { sickSinusSyndrome } from './sickSinusSyndrome';
import { longQtSyndrome } from './longQtSyndrome';
import { brugadaSyndrome } from './brugadaSyndrome';
import { cardiacImplantableElectronicDevices } from './cardiacImplantableElectronicDevices';
import { pulmonaryArterialHypertension } from './pulmonaryArterialHypertension';
import { obstructiveSleepApnea } from './obstructiveSleepApnea';
import { centralSleepApnea } from './centralSleepApnea';
import { obesityHypoventilationSyndrome } from './obesityHypoventilationSyndrome';
import { upperRespiratoryInfections } from './upperRespiratoryInfections';
import { asthma } from './asthma';
import { copd } from './copd';
import { bronchiectasis } from './bronchiectasis';
import { cysticFibrosis } from './cysticFibrosis';
import { primaryCiliaryDyskinesia } from './primaryCiliaryDyskinesia';
import { bronchiolitisObliterans } from './bronchiolitisObliterans';
import { centralAirwayObstruction } from './centralAirwayObstruction';
import { pulmonaryEdema } from './pulmonaryEdema';
import { diabetesMellitus } from './diabetesMellitus';
import { pheochromocytoma } from './pheochromocytoma';

export const COMORBIDITY_CATEGORIES: ComorbidityCategoryMeta[] = [
  {
    id: 'kardiyovaskuler',
    name: 'Kardiyovasküler Sistem',
    shortName: 'Kardiyovasküler',
    description: 'Hipertansiyon, kapak hastalıkları, KAH/stent, kalp yetersizliği, pulmoner HT, aritmiler ve CIED',
  },
  {
    id: 'solunum',
    name: 'Solunum Sistemi',
    shortName: 'Solunum',
    description: 'KOAH, astım, OUA/OSAS, santral apne, akciğer ödemi, santral hava yolu obstrüksiyonu ve solunum yetmezliği',
  },
  {
    id: 'endokrin_metabolik',
    name: 'Endokrin & Metabolik',
    shortName: 'Endokrin',
    description: 'Diabetes mellitus, feokromositoma, tiroid, adrenal yetmezlik, karsinoid ve morbid obezite',
  },
  {
    id: 'norolojik_noromuskuler',
    name: 'Nörolojik & Nöromusküler',
    shortName: 'Nöromusküler',
    description: 'Miyastenia gravis, musküler distrofiler, Parkinson, epilepsi, MS ve spinal kord yaralanması',
  },
  {
    id: 'renal_elektrolit',
    name: 'Renal & Elektrolit',
    shortName: 'Renal',
    description: 'KBH, son dönem böbrek yetmezliği / diyaliz hastası ve renal transplantasyon sonrası yönetim',
  },
  {
    id: 'hepatobilier_gis',
    name: 'Hepatobilier & GİS',
    shortName: 'Hepatobilier',
    description: 'Siroz, portal hipertansiyon (Child-Pugh / MELD) ve karaciğer transplantasyonlu hasta',
  },
  {
    id: 'hematolojik_onkolojik',
    name: 'Hematolojik & Onkolojik',
    shortName: 'Hematoloji',
    description: 'Orak hücreli anemi, hemofili/vWH, HIT/ITP ve kemoterapi organ toksisiteleri (bleomisin vb.)',
  },
  {
    id: 'romatolojik_immunolojik',
    name: 'Romatolojik & İmmünolojik',
    shortName: 'Romatoloji',
    description: 'Romatoid artrit, ankilozan spondilit, sistemik skleroz, SLE, mastositoz ve lateks alerjisi',
  },
  {
    id: 'ozel_populasyon',
    name: 'Özel Popülasyon & Sendromlar',
    shortName: 'Özel Popülasyon',
    description: 'Preeklampsi/HELLP, geriatrik kırılganlık ve çoklu sistem tutulumlu konjenital sendromlar',
  },
  {
    id: 'oksuz_hastaliklar',
    name: 'Öksüz (Nadir) Hastalıklar · OrphanAnesthesia',
    shortName: 'Öksüz Anestezi',
    description: 'Malign hipertermi, Brugada, porfiri, HAE, epidermolizis bülloza, Marfan, OI, DMD ve nadir sendromlar',
    isOrphanBucket: true,
  },
];

export const REGISTERED_COMORBIDITIES: ComorbidityDefinition[] = [
  hypertension,
  coronaryArteryDisease,
  aorticStenosis,
  aorticRegurgitation,
  mitralStenosis,
  mitralRegurgitation,
  tricuspidStenosis,
  tricuspidRegurgitation,
  pulmonicStenosis,
  pulmonicRegurgitation,
  prostheticHeartValves,
  atrialSeptalDefect,
  ventricularSeptalDefect,
  patentDuctusArteriosus,
  coarctationOfTheAorta,
  ebsteinAnomaly,
  tetralogyOfFallot,
  eisenmengerSyndrome,
  tricuspidAtresia,
  transpositionOfGreatArteries,
  firstDegreeAvBlock,
  secondDegreeAvBlock,
  thirdDegreeAvBlock,
  leftBundleBranchBlock,
  rightBundleBranchBlock,
  sinusTachycardia,
  prematureAtrialContractions,
  supraventricularTachycardia,
  wolffParkinsonWhite,
  multifocalAtrialTachycardia,
  atrialFibrillation,
  atrialFlutter,
  prematureVentricularComplexes,
  ventricularTachycardia,
  ventricularFibrillation,
  sinusBradycardia,
  sickSinusSyndrome,
  longQtSyndrome,
  brugadaSyndrome,
  cardiacImplantableElectronicDevices,
  pulmonaryArterialHypertension,
  obstructiveSleepApnea,
  centralSleepApnea,
  obesityHypoventilationSyndrome,
  upperRespiratoryInfections,
  asthma,
  copd,
  bronchiectasis,
  cysticFibrosis,
  primaryCiliaryDyskinesia,
  bronchiolitisObliterans,
  centralAirwayObstruction,
  pulmonaryEdema,
  diabetesMellitus,
  pheochromocytoma,
];

export const COMORBIDITY_TOTAL_COUNT = REGISTERED_COMORBIDITIES.length;
export const ORPHAN_TOTAL_COUNT = REGISTERED_COMORBIDITIES.filter((c) => c.isOrphan).length;

export function getComorbidityById(id: string): ComorbidityDefinition | undefined {
  return REGISTERED_COMORBIDITIES.find((c) => c.id === id);
}

export function getComorbiditiesByCategory(category: ComorbidityCategory): ComorbidityDefinition[] {
  if (category === 'oksuz_hastaliklar') {
    return REGISTERED_COMORBIDITIES.filter((c) => Boolean(c.isOrphan));
  }
  return REGISTERED_COMORBIDITIES.filter(
    (c) => c.category === category || c.secondaryCategories?.includes(category)
  );
}

export function getActiveComorbidityCategories() {
  return COMORBIDITY_CATEGORIES.map((cat) => ({
    ...cat,
    count: getComorbiditiesByCategory(cat.id).length,
  })).filter((cat) => cat.count > 0);
}

function normalizeTr(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .trim();
}

/**
 * Hastalık adı, İngilizce karşılığı, kısaltma, ORPHA kodu, etiket, kırmızı bayrak ve
 * ilaç güvenliği listelerinde (ör. "beta-bloker", "süksinilkolin", "ACEi") anlık arama yapar.
 */
export function searchComorbidities(query: string): ComorbidityDefinition[] {
  const q = normalizeTr(query);
  if (!q) return REGISTERED_COMORBIDITIES;

  return REGISTERED_COMORBIDITIES.filter((item) => {
    const searchableChunks: string[] = [
      item.name,
      item.englishName || '',
      item.shortCode || '',
      item.categoryName,
      item.orphaCode || '',
      item.summary,
      item.redFlagBanner?.message || '',
      ...(item.aliases || []),
      ...(item.tags?.map((t) => t.label) || []),
      ...(item.drugSafety?.avoid?.map((d) => `${d.agent} ${d.detail}`) || []),
      ...(item.drugSafety?.caution?.map((d) => `${d.agent} ${d.detail}`) || []),
      ...(item.drugSafety?.preferred?.map((d) => `${d.agent} ${d.detail}`) || []),
      ...(item.drugSafety?.chronicMeds?.map((d) => `${d.drugClass} ${d.rationale}`) || []),
    ];

    return searchableChunks.some((chunk) => normalizeTr(chunk).includes(q));
  });
}
