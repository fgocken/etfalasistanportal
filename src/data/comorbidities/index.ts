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
import { heartFailureHfref } from './heartFailureHfref';
import { heartFailureHfpef } from './heartFailureHfpef';
import { acuteDecompensatedHeartFailure } from './acuteDecompensatedHeartFailure';
import { rightHeartFailure } from './rightHeartFailure';
import { corPulmonale } from './corPulmonale';
import { lvadNoncardiacSurgery } from './lvadNoncardiacSurgery';
import { postHeartTransplant } from './postHeartTransplant';
import { dilatedCardiomyopathy } from './dilatedCardiomyopathy';
import { hypertrophicCardiomyopathy } from './hypertrophicCardiomyopathy';
import { restrictiveCardiomyopathy } from './restrictiveCardiomyopathy';
import { acutePericarditis } from './acutePericarditis';
import { dresslerSyndrome } from './dresslerSyndrome';
import { pericardialEffusion } from './pericardialEffusion';
import { cardiacTamponade } from './cardiacTamponade';
import { hemopericardium } from './hemopericardium';
import { constrictivePericarditis } from './constrictivePericarditis';
import { takotsuboCardiomyopathy } from './takotsuboCardiomyopathy';
import { peripartumCardiomyopathy } from './peripartumCardiomyopathy';
import { arrhythmogenicCardiomyopathy } from './arrhythmogenicCardiomyopathy';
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
import { carotidSinusHypersensitivity } from './carotidSinusHypersensitivity';
import { longQtSyndrome } from './longQtSyndrome';
import { brugadaSyndrome } from './brugadaSyndrome';
import { cardiacImplantableElectronicDevices } from './cardiacImplantableElectronicDevices';
import { pulmonaryArterialHypertension } from './pulmonaryArterialHypertension';
import { aorticAneurysm } from './aorticAneurysm';
import { aorticDissection } from './aorticDissection';
import { carotidArteryDisease } from './carotidArteryDisease';
import { peripheralArteryDisease } from './peripheralArteryDisease';
import { subclavianStealSyndrome } from './subclavianStealSyndrome';
import { venousThromboembolism } from './venousThromboembolism';
import { superficialThrombophlebitis } from './superficialThrombophlebitis';
import { chronicVenousDisease } from './chronicVenousDisease';
import { raynaudPhenomenon } from './raynaudPhenomenon';
import { buergerDisease } from './buergerDisease';
import { kawasakiDisease } from './kawasakiDisease';
import { takayasuArteritis } from './takayasuArteritis';
import { giantCellArteritis } from './giantCellArteritis';
import { granulomatosisWithPolyangiitis } from './granulomatosisWithPolyangiitis';
import { polyarteritisNodosa } from './polyarteritisNodosa';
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
import { chemicalPneumonitis } from './chemicalPneumonitis';
import { evali } from './evali';
import { acuteRespiratoryFailure } from './acuteRespiratoryFailure';
import { ards } from './ards';
import { interstitialLungDisease } from './interstitialLungDisease';
import { sarcoidosis } from './sarcoidosis';
import { kyphoscoliosis } from './kyphoscoliosis';
import { pectusDeformities } from './pectusDeformities';
import { pleuralEffusion } from './pleuralEffusion';
import { pneumothorax } from './pneumothorax';
import { pleuralFibrosis } from './pleuralFibrosis';
import { hypersensitivityPneumonitis } from './hypersensitivityPneumonitis';
import { pulmonaryLangerhansCellHistiocytosis } from './pulmonaryLangerhansCellHistiocytosis';
import { lymphangioleiomyomatosis } from './lymphangioleiomyomatosis';
import { pneumomediastinum } from './pneumomediastinum';
import { mediastinalMasses } from './mediastinalMasses';
import { jeuneSyndrome } from './jeuneSyndrome';
import { fibrodysplasiaOssificansProgressiva } from './fibrodysplasiaOssificansProgressiva';
import { polandSyndrome } from './polandSyndrome';
import { postLungTransplant } from './postLungTransplant';
import { diabetesMellitus } from './diabetesMellitus';
import { obesity } from './obesity';
import { pheochromocytoma } from './pheochromocytoma';
import { porphyria } from './porphyria';
import { gout } from './gout';
import { leschNyhanSyndrome } from './leschNyhanSyndrome';
import { gsdType1 } from './gsdType1';
import { pyruvateDehydrogenaseDeficiency } from './pyruvateDehydrogenaseDeficiency';
import { fbp1Deficiency } from './fbp1Deficiency';
import { galactosemia } from './galactosemia';
import { stroke } from './stroke';
import { intraparenchymalHemorrhage } from './intraparenchymalHemorrhage';
import { traumaticBrainInjury } from './traumaticBrainInjury';
import { epiduralHematoma } from './epiduralHematoma';
import { subduralHematoma } from './subduralHematoma';
import { subarachnoidHemorrhage } from './subarachnoidHemorrhage';
import { arteriovenousMalformations } from './arteriovenousMalformations';
import { moyamoyaDisease } from './moyamoyaDisease';
import { idiopathicIntracranialHypertension } from './idiopathicIntracranialHypertension';
import { normalPressureHydrocephalus } from './normalPressureHydrocephalus';
import { spontaneousIntracranialHypotension } from './spontaneousIntracranialHypotension';
import { chiariMalformation } from './chiariMalformation';
import { tuberousSclerosis } from './tuberousSclerosis';
import { vonHippelLindau } from './vonHippelLindau';
import { neurofibromatosis } from './neurofibromatosis';
import { sturgeWeberSyndrome } from './sturgeWeberSyndrome';
import { intracranialTumors } from './intracranialTumors';
import { epilepsy } from './epilepsy';
import { statusEpilepticus } from './statusEpilepticus';
import { perioperativeVisualLoss } from './perioperativeVisualLoss';
import { spinalCordInjury } from './spinalCordInjury';
import { spinalDysraphism } from './spinalDysraphism';
import { syringomyelia } from './syringomyelia';
import { brainDeathOrganDonation } from './brainDeathOrganDonation';
import { alzheimerDisease } from './alzheimerDisease';
import { parkinsonsDisease } from './parkinsonsDisease';
import { multipleSystemAtrophy } from './multipleSystemAtrophy';
import { familialDysautonomia } from './familialDysautonomia';
import { paroxysmalSympatheticHyperactivity } from './paroxysmalSympatheticHyperactivity';
import { potsAutonomicDysfunction } from './potsAutonomicDysfunction';
import { complexRegionalPainSyndrome } from './complexRegionalPainSyndrome';
import { huntingtonDisease } from './huntingtonDisease';
import { torticollis } from './torticollis';
import { multipleSclerosis } from './multipleSclerosis';
import { amyotrophicLateralSclerosis } from './amyotrophicLateralSclerosis';
import { friedreichAtaxia } from './friedreichAtaxia';
import { postPolioSyndrome } from './postPolioSyndrome';
import { guillainBarreSyndrome } from './guillainBarreSyndrome';
import { myastheniaGravis } from './myastheniaGravis';
import { charcotMarieTooth } from './charcotMarieTooth';
import { glossopharyngealNeuralgia } from './glossopharyngealNeuralgia';
import { upperExtremityNeuropathies } from './upperExtremityNeuropathies';
import { duchenneMuscularDystrophy } from './duchenneMuscularDystrophy';
import { beckerMuscularDystrophy } from './beckerMuscularDystrophy';
import { myotonicDystrophy } from './myotonicDystrophy';
import { limbGirdleMuscularDystrophy } from './limbGirdleMuscularDystrophy';
import { facioscapulohumeralDystrophy } from './facioscapulohumeralDystrophy';
import { congenitalMuscularDystrophy } from './congenitalMuscularDystrophy';
import { distalMuscularDystrophy } from './distalMuscularDystrophy';
import { oculopharyngealMuscularDystrophy } from './oculopharyngealMuscularDystrophy';
import { emeryDreifussMuscularDystrophy } from './emeryDreifussMuscularDystrophy';
import { mitochondrialDiseases } from './mitochondrialDiseases';
import { pompeDisease } from './pompeDisease';
import { mcardleDisease } from './mcardleDisease';
import { cholelithiasis } from './cholelithiasis';
import { ugt1a1Hyperbilirubinemias } from './ugt1a1Hyperbilirubinemias';
import { cirrhosis } from './cirrhosis';
import { acuteLiverFailure } from './acuteLiverFailure';
import { wilsonDisease } from './wilsonDisease';
import { alpha1AntitrypsinDeficiency } from './alpha1AntitrypsinDeficiency';
import { hemochromatosis } from './hemochromatosis';
import { alcoholAssociatedLiverDisease } from './alcoholAssociatedLiverDisease';
import { hepatitisAndMasld } from './hepatitisAndMasld';
import { cholestaticLiverDiseases } from './cholestaticLiverDiseases';
import { ischemicAndCongestiveHepatopathy } from './ischemicAndCongestiveHepatopathy';
import { malnutritionAndEatingDisorders } from './malnutritionAndEatingDisorders';
import { hyponatremia } from './hyponatremia';
import { hypernatremia } from './hypernatremia';
import { hypokalemia } from './hypokalemia';
import { hyperkalemia } from './hyperkalemia';
import { hypocalcemia } from './hypocalcemia';
import { hypercalcemia } from './hypercalcemia';
import { hypomagnesemia } from './hypomagnesemia';
import { hypermagnesemia } from './hypermagnesemia';
import { metabolicAcidosis } from './metabolicAcidosis';
import { metabolicAlkalosis } from './metabolicAlkalosis';
import { respiratoryAcidosis } from './respiratoryAcidosis';
import { respiratoryAlkalosis } from './respiratoryAlkalosis';
import { acuteKidneyInjury } from './acuteKidneyInjury';
import { chronicKidneyDisease } from './chronicKidneyDisease';
import { renalTransplant } from './renalTransplant';
import { nephroticSyndrome } from './nephroticSyndrome';
import { glomerulonephritis } from './glomerulonephritis';
import { goodpastureSyndrome } from './goodpastureSyndrome';
import { alportSyndrome } from './alportSyndrome';
import { interstitialNephritis } from './interstitialNephritis';
import { polycysticKidneyDisease } from './polycysticKidneyDisease';
import { bartterAndGitelmanSyndromes } from './bartterAndGitelmanSyndromes';
import { renalTubularAcidosisAndFanconi } from './renalTubularAcidosisAndFanconi';
import { renovascularHypertension } from './renovascularHypertension';
import { tumorLysisAndUricAcidNephropathy } from './tumorLysisAndUricAcidNephropathy';
import { nephrolithiasis } from './nephrolithiasis';
import { bphAndTurpSyndrome } from './bphAndTurpSyndrome';
import { acutePancreatitis } from './acutePancreatitis';
import { chronicPancreatitis } from './chronicPancreatitis';
import { hypothyroidism } from './hypothyroidism';
import { hyperthyroidism } from './hyperthyroidism';
import { thyroidTumorsAndGoiter } from './thyroidTumorsAndGoiter';
import { cushingSyndrome } from './cushingSyndrome';
import { primaryHyperaldosteronism } from './primaryHyperaldosteronism';
import { adrenalInsufficiency } from './adrenalInsufficiency';
import { hyperparathyroidism } from './hyperparathyroidism';
import { hypoparathyroidism } from './hypoparathyroidism';
import { acromegalyAndPituitaryTumors } from './acromegalyAndPituitaryTumors';
import { diabetesInsipidus } from './diabetesInsipidus';
import { carcinoidSyndrome } from './carcinoidSyndrome';
import { perioperativeAnemiaAndPbm } from './perioperativeAnemiaAndPbm';
import { sickleCellDisease } from './sickleCellDisease';
import { thalassemia } from './thalassemia';
import { hemolyticAnemias } from './hemolyticAnemias';
import { paroxysmalNocturnalHemoglobinuria } from './paroxysmalNocturnalHemoglobinuria';
import { megaloblasticAndAplasticAnemia } from './megaloblasticAndAplasticAnemia';
import { methemoglobinemia } from './methemoglobinemia';
import { polycythemiaVeraAndErythrocytosis } from './polycythemiaVeraAndErythrocytosis';
import { hemophiliaAAndB } from './hemophiliaAAndB';
import { acquiredHemophilia } from './acquiredHemophilia';
import { congenitalFibrinogenDisorders } from './congenitalFibrinogenDisorders';
import { rareFactorVIIXIXIIIDeficiencies } from './rareFactorVIIXIXIIIDeficiencies';
import { commonPathwayFactorDeficiencies } from './commonPathwayFactorDeficiencies';
import { tarSyndrome } from './tarSyndrome';
import { mayHegglinAnomaly } from './mayHegglinAnomaly';
import { wiskottAldrichSyndrome } from './wiskottAldrichSyndrome';
import { thromboticThrombocytopenicPurpura } from './thromboticThrombocytopenicPurpura';
import { hemolyticUremicSyndrome } from './hemolyticUremicSyndrome';
import { hellpSyndrome } from './hellpSyndrome';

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
    description: 'ABH, KBH/diyaliz, renal transplantasyon ile sıvı-elektrolit & asit-baz bozuklukları (Na⁺, K⁺, Ca²⁺, Mg²⁺)',
  },
  {
    id: 'hepatobilier_gis',
    name: 'Hepatobilier & GİS',
    shortName: 'Hepatobilier',
    description: 'Kolelitiazis/biliyer hastalıklar, siroz, portal hipertansiyon (Child-Pugh / MELD), pankreatit ve GİS patolojileri',
  },
  {
    id: 'hematolojik_onkolojik',
    name: 'Hematolojik & Onkolojik',
    shortName: 'Hematoloji',
    description: 'Anemi/PBM, orak hücreli anemi, talasemi, hemolitik anemiler, hemofili/vWH, HIT/ITP ve kemoterapi organ toksisiteleri',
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
  heartFailureHfref,
  heartFailureHfpef,
  acuteDecompensatedHeartFailure,
  rightHeartFailure,
  corPulmonale,
  lvadNoncardiacSurgery,
  postHeartTransplant,
  dilatedCardiomyopathy,
  hypertrophicCardiomyopathy,
  restrictiveCardiomyopathy,
  acutePericarditis,
  dresslerSyndrome,
  pericardialEffusion,
  cardiacTamponade,
  hemopericardium,
  constrictivePericarditis,
  takotsuboCardiomyopathy,
  peripartumCardiomyopathy,
  arrhythmogenicCardiomyopathy,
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
  carotidSinusHypersensitivity,
  longQtSyndrome,
  brugadaSyndrome,
  cardiacImplantableElectronicDevices,
  pulmonaryArterialHypertension,
  aorticAneurysm,
  aorticDissection,
  carotidArteryDisease,
  peripheralArteryDisease,
  subclavianStealSyndrome,
  venousThromboembolism,
  superficialThrombophlebitis,
  chronicVenousDisease,
  raynaudPhenomenon,
  buergerDisease,
  kawasakiDisease,
  takayasuArteritis,
  giantCellArteritis,
  granulomatosisWithPolyangiitis,
  polyarteritisNodosa,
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
  chemicalPneumonitis,
  evali,
  acuteRespiratoryFailure,
  ards,
  interstitialLungDisease,
  sarcoidosis,
  kyphoscoliosis,
  pectusDeformities,
  pleuralEffusion,
  pneumothorax,
  pleuralFibrosis,
  hypersensitivityPneumonitis,
  pulmonaryLangerhansCellHistiocytosis,
  lymphangioleiomyomatosis,
  pneumomediastinum,
  mediastinalMasses,
  jeuneSyndrome,
  fibrodysplasiaOssificansProgressiva,
  polandSyndrome,
  postLungTransplant,
  diabetesMellitus,
  obesity,
  pheochromocytoma,
  porphyria,
  gout,
  leschNyhanSyndrome,
  gsdType1,
  pyruvateDehydrogenaseDeficiency,
  fbp1Deficiency,
  galactosemia,
  stroke,
  intraparenchymalHemorrhage,
  traumaticBrainInjury,
  epiduralHematoma,
  subduralHematoma,
  subarachnoidHemorrhage,
  arteriovenousMalformations,
  moyamoyaDisease,
  idiopathicIntracranialHypertension,
  normalPressureHydrocephalus,
  spontaneousIntracranialHypotension,
  chiariMalformation,
  tuberousSclerosis,
  vonHippelLindau,
  neurofibromatosis,
  sturgeWeberSyndrome,
  intracranialTumors,
  epilepsy,
  statusEpilepticus,
  perioperativeVisualLoss,
  spinalCordInjury,
  spinalDysraphism,
  syringomyelia,
  brainDeathOrganDonation,
  alzheimerDisease,
  parkinsonsDisease,
  multipleSystemAtrophy,
  familialDysautonomia,
  paroxysmalSympatheticHyperactivity,
  potsAutonomicDysfunction,
  complexRegionalPainSyndrome,
  huntingtonDisease,
  torticollis,
  multipleSclerosis,
  amyotrophicLateralSclerosis,
  friedreichAtaxia,
  postPolioSyndrome,
  guillainBarreSyndrome,
  myastheniaGravis,
  charcotMarieTooth,
  glossopharyngealNeuralgia,
  upperExtremityNeuropathies,
  duchenneMuscularDystrophy,
  beckerMuscularDystrophy,
  myotonicDystrophy,
  limbGirdleMuscularDystrophy,
  facioscapulohumeralDystrophy,
  congenitalMuscularDystrophy,
  distalMuscularDystrophy,
  oculopharyngealMuscularDystrophy,
  emeryDreifussMuscularDystrophy,
  mitochondrialDiseases,
  pompeDisease,
  mcardleDisease,
  cholelithiasis,
  ugt1a1Hyperbilirubinemias,
  cirrhosis,
  acuteLiverFailure,
  wilsonDisease,
  alpha1AntitrypsinDeficiency,
  hemochromatosis,
  alcoholAssociatedLiverDisease,
  hepatitisAndMasld,
  cholestaticLiverDiseases,
  ischemicAndCongestiveHepatopathy,
  malnutritionAndEatingDisorders,
  hyponatremia,
  hypernatremia,
  hypokalemia,
  hyperkalemia,
  hypocalcemia,
  hypercalcemia,
  hypomagnesemia,
  hypermagnesemia,
  metabolicAcidosis,
  metabolicAlkalosis,
  respiratoryAcidosis,
  respiratoryAlkalosis,
  acuteKidneyInjury,
  chronicKidneyDisease,
  renalTransplant,
  nephroticSyndrome,
  glomerulonephritis,
  goodpastureSyndrome,
  alportSyndrome,
  interstitialNephritis,
  polycysticKidneyDisease,
  bartterAndGitelmanSyndromes,
  renalTubularAcidosisAndFanconi,
  renovascularHypertension,
  tumorLysisAndUricAcidNephropathy,
  nephrolithiasis,
  bphAndTurpSyndrome,
  acutePancreatitis,
  chronicPancreatitis,
  hypothyroidism,
  hyperthyroidism,
  thyroidTumorsAndGoiter,
  cushingSyndrome,
  primaryHyperaldosteronism,
  adrenalInsufficiency,
  hyperparathyroidism,
  hypoparathyroidism,
  acromegalyAndPituitaryTumors,
  diabetesInsipidus,
  carcinoidSyndrome,
  perioperativeAnemiaAndPbm,
  sickleCellDisease,
  thalassemia,
  hemolyticAnemias,
  paroxysmalNocturnalHemoglobinuria,
  megaloblasticAndAplasticAnemia,
  methemoglobinemia,
  polycythemiaVeraAndErythrocytosis,
  hemophiliaAAndB,
  acquiredHemophilia,
  congenitalFibrinogenDisorders,
  rareFactorVIIXIXIIIDeficiencies,
  commonPathwayFactorDeficiencies,
  tarSyndrome,
  mayHegglinAnomaly,
  wiskottAldrichSyndrome,
  thromboticThrombocytopenicPurpura,
  hemolyticUremicSyndrome,
  hellpSyndrome,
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

export interface ComorbiditySubgroupMeta {
  id: string;
  category: Exclude<ComorbidityCategory, 'oksuz_hastaliklar'>;
  label: string;
  shortLabel: string;
  diseaseIds: string[];
}

export interface ComorbiditySubgroupBucket {
  id: string;
  label: string;
  shortLabel: string;
  isCrossSystem?: boolean;
  items: ComorbidityDefinition[];
}

/**
 * Kalabalık organ sistemlerinde (Kardiyovasküler, Solunum vb.) klinik zihin haritasına göre
 * hızlı erişim sağlayan alt gruplar. Yeni eklenen bir hastalık burada yer almasa bile
 * otomatik olarak "Diğer" grubuna düşer; hiçbir hastalık gizlenmez.
 */
export const COMORBIDITY_SUBGROUPS: ComorbiditySubgroupMeta[] = [
  // Kardiyovasküler Sistem
  {
    id: 'kv-ht-kah',
    category: 'kardiyovaskuler',
    label: 'Hipertansiyon ve İskemik Kalp Hastalığı',
    shortLabel: 'HT & KAH',
    diseaseIds: ['hypertension', 'coronary-artery-disease'],
  },
  {
    id: 'kv-kalp-yetmezligi',
    category: 'kardiyovaskuler',
    label: 'Kalp Yetmezliği ve İleri Destek',
    shortLabel: 'Kalp Yetmezliği & MCS',
    diseaseIds: [
      'heart-failure-hfref',
      'heart-failure-hfpef',
      'acute-decompensated-heart-failure',
      'right-heart-failure',
      'cor-pulmonale',
      'lvad-noncardiac-surgery',
      'post-heart-transplant',
    ],
  },
  {
    id: 'kv-kardiyomiyopati',
    category: 'kardiyovaskuler',
    label: 'Kardiyomiyopatiler ve Perikardiyal Hastalıklar',
    shortLabel: 'Kardiyomiyopatiler & Perikard',
    diseaseIds: [
      'dilated-cardiomyopathy',
      'hypertrophic-cardiomyopathy',
      'restrictive-cardiomyopathy',
      'acute-pericarditis',
      'dressler-syndrome',
      'pericardial-effusion',
      'cardiac-tamponade',
      'hemopericardium',
      'constrictive-pericarditis',
      'takotsubo-cardiomyopathy',
      'peripartum-cardiomyopathy',
      'arrhythmogenic-cardiomyopathy',
    ],
  },
  {
    id: 'kv-kapak',
    category: 'kardiyovaskuler',
    label: 'Kalp Kapak Hastalıkları ve Protezler',
    shortLabel: 'Kapak',
    diseaseIds: [
      'aortic-stenosis',
      'aortic-regurgitation',
      'mitral-stenosis',
      'mitral-regurgitation',
      'tricuspid-stenosis',
      'tricuspid-regurgitation',
      'pulmonic-stenosis',
      'pulmonic-regurgitation',
      'prosthetic-heart-valves',
    ],
  },
  {
    id: 'kv-konjenital',
    category: 'kardiyovaskuler',
    label: 'Konjenital Kalp Hastalıkları',
    shortLabel: 'Konjenital',
    diseaseIds: [
      'atrial-septal-defect',
      'ventricular-septal-defect',
      'patent-ductus-arteriosus',
      'coarctation-of-the-aorta',
      'ebstein-anomaly',
      'tetralogy-of-fallot',
      'eisenmenger-syndrome',
      'tricuspid-atresia',
      'transposition-of-great-arteries',
    ],
  },
  {
    id: 'kv-aritmi',
    category: 'kardiyovaskuler',
    label: 'Aritmiler, İletim Blokları ve Kanalopatiler',
    shortLabel: 'Aritmi & İletim',
    diseaseIds: [
      'first-degree-av-block',
      'second-degree-av-block',
      'third-degree-av-block',
      'left-bundle-branch-block',
      'right-bundle-branch-block',
      'sinus-tachycardia',
      'premature-atrial-contractions',
      'supraventricular-tachycardia',
      'wolff-parkinson-white',
      'multifocal-atrial-tachycardia',
      'atrial-fibrillation',
      'atrial-flutter',
      'premature-ventricular-complexes',
      'ventricular-tachycardia',
      'ventricular-fibrillation',
      'sinus-bradycardia',
      'sick-sinus-syndrome',
      'carotid-sinus-hypersensitivity',
      'long-qt-syndrome',
      'brugada-syndrome',
    ],
  },
  {
    id: 'kv-cihaz-ph',
    category: 'kardiyovaskuler',
    label: 'CIED (Kalp Pili / ICD) ve Pulmoner Hipertansiyon',
    shortLabel: 'CIED & PH',
    diseaseIds: ['cardiac-implantable-electronic-devices', 'pulmonary-arterial-hypertension'],
  },
  {
    id: 'kv-vaskuler',
    category: 'kardiyovaskuler',
    label: 'Aort ve Vasküler Hastalıklar',
    shortLabel: 'Aort & Vasküler',
    diseaseIds: [
      'aortic-aneurysm',
      'aortic-dissection',
      'carotid-artery-disease',
      'peripheral-artery-disease',
      'subclavian-steal-syndrome',
      'venous-thromboembolism',
      'superficial-thrombophlebitis',
      'chronic-venous-disease',
      'raynaud-phenomenon',
      'buerger-disease',
    ],
  },
  {
    id: 'kv-vaskulitler',
    category: 'kardiyovaskuler',
    label: 'Sistemik Vaskülitler (Büyük · Orta · Küçük Damar)',
    shortLabel: 'Vaskülitler',
    diseaseIds: [
      'kawasaki-disease',
      'takayasu-arteritis',
      'giant-cell-arteritis',
      'granulomatosis-with-polyangiitis',
      'polyarteritis-nodosa',
    ],
  },
  // Solunum Sistemi
  {
    id: 'sol-uyku',
    category: 'solunum',
    label: 'Uyku ve Hipoventilasyon Sendromları',
    shortLabel: 'Uyku & Hipoventilasyon',
    diseaseIds: [
      'obstructive-sleep-apnea',
      'central-sleep-apnea',
      'obesity-hypoventilation-syndrome',
    ],
  },
  {
    id: 'sol-havayolu',
    category: 'solunum',
    label: 'Hava Yolu ve Obstrüktif / Süpüratif Hastalıklar',
    shortLabel: 'Hava Yolu & Obstrüktif',
    diseaseIds: [
      'upper-respiratory-infections',
      'asthma',
      'copd',
      'bronchiectasis',
      'cystic-fibrosis',
      'primary-ciliary-dyskinesia',
      'bronchiolitis-obliterans',
      'central-airway-obstruction',
    ],
  },
  {
    id: 'sol-akut-parankim',
    category: 'solunum',
    label: 'Akut Solunum Yetmezliği ve Parankimal Aciller',
    shortLabel: 'Akut Yetmezlik & Parankim',
    diseaseIds: ['acute-respiratory-failure', 'ards', 'pulmonary-edema', 'chemical-pneumonitis', 'evali'],
  },
  {
    id: 'sol-interstisyel-restriktif',
    category: 'solunum',
    label: 'İnterstisyel, Restriktif, Plevral ve Mediastinal Hastalıklar',
    shortLabel: 'İnterstisyel, Plevral & Mediasten',
    diseaseIds: [
      'interstitial-lung-disease',
      'sarcoidosis',
      'hypersensitivity-pneumonitis',
      'pulmonary-langerhans-cell-histiocytosis',
      'lymphangioleiomyomatosis',
      'kyphoscoliosis',
      'pectus-deformities',
      'jeune-syndrome',
      'fibrodysplasia-ossificans-progressiva',
      'poland-syndrome',
      'pleural-effusion',
      'pneumothorax',
      'pneumomediastinum',
      'mediastinal-masses',
      'pleural-fibrosis',
    ],
  },
  {
    id: 'sol-nakil',
    category: 'solunum',
    label: 'Akciğer Nakli ve Allogreft Yönetimi',
    shortLabel: 'Akciğer Nakli',
    diseaseIds: ['post-lung-transplant'],
  },
  // Nörolojik & Nöromusküler Sistem
  {
    id: 'noro-serebrovaskuler',
    category: 'norolojik_noromuskuler',
    label: 'Serebrovasküler Hastalıklar, MSS, Epilepsi ve Spinal Kord',
    shortLabel: 'MSS, Epilepsi & Spinal Kord',
    diseaseIds: [
      'stroke',
      'intraparenchymal-hemorrhage',
      'traumatic-brain-injury',
      'epidural-hematoma',
      'subdural-hematoma',
      'subarachnoid-hemorrhage',
      'arteriovenous-malformations',
      'moyamoya-disease',
      'idiopathic-intracranial-hypertension',
      'normal-pressure-hydrocephalus',
      'spontaneous-intracranial-hypotension',
      'chiari-malformation',
      'tuberous-sclerosis',
      'von-hippel-lindau',
      'neurofibromatosis',
      'sturge-weber-syndrome',
      'intracranial-tumors',
      'epilepsy',
      'status-epilepticus',
      'perioperative-visual-loss',
      'spinal-cord-injury',
      'spinal-dysraphism',
      'syringomyelia',
      'brain-death-organ-donation',
    ],
  },
  {
    id: 'noro-dejeneratif',
    category: 'norolojik_noromuskuler',
    label: 'Nörodejeneratif, Demiyelinizan ve Hareket Bozuklukları',
    shortLabel: 'Nörodejeneratif & Demiyelinizan',
    diseaseIds: [
      'alzheimer-disease',
      'parkinsons-disease',
      'huntington-disease',
      'torticollis',
      'multiple-sclerosis',
      'amyotrophic-lateral-sclerosis',
      'friedreich-ataxia',
      'post-polio-syndrome',
    ],
  },
  {
    id: 'noro-otonom',
    category: 'norolojik_noromuskuler',
    label: 'Otonom Sinir Sistemi Hastalıkları ve Disotonomiler',
    shortLabel: 'Otonom & Disotonomi',
    diseaseIds: [
      'multiple-system-atrophy',
      'familial-dysautonomia',
      'pots-autonomic-dysfunction',
      'paroxysmal-sympathetic-hyperactivity',
      'complex-regional-pain-syndrome',
    ],
  },
  {
    id: 'noro-kavsak-sinir',
    category: 'norolojik_noromuskuler',
    label: 'Nöromusküler Kavşak ve Periferik Sinir Hastalıkları',
    shortLabel: 'Kavşak & Periferik Sinir',
    diseaseIds: [
      'guillain-barre-syndrome',
      'myasthenia-gravis',
      'charcot-marie-tooth',
      'glossopharyngeal-neuralgia',
      'upper-extremity-neuropathies',
    ],
  },
  {
    id: 'noro-distrofi-miyopati',
    category: 'norolojik_noromuskuler',
    label: 'Musküler Distrofiler, Miyopatiler ve Mitokondriyal Hastalıklar',
    shortLabel: 'Distrofi, Miyopati & Mitokondriyal',
    diseaseIds: [
      'duchenne-muscular-dystrophy',
      'becker-muscular-dystrophy',
      'myotonic-dystrophy',
      'limb-girdle-muscular-dystrophy',
      'facioscapulohumeral-dystrophy',
      'congenital-muscular-dystrophy',
      'distal-muscular-dystrophy',
      'oculopharyngeal-muscular-dystrophy',
      'emery-dreifuss-muscular-dystrophy',
      'mitochondrial-diseases',
      'pompe-disease',
      'mcardle-disease',
    ],
  },
  // Endokrin & Metabolik
  {
    id: 'endo-klasik',
    category: 'endokrin_metabolik',
    label: 'Endokrin ve Sistemik Metabolik Hastalıklar',
    shortLabel: 'Endokrin & Metabolik',
    diseaseIds: [
      'diabetes-mellitus',
      'hypothyroidism',
      'hyperthyroidism',
      'thyroid-tumors-and-goiter',
      'obesity',
      'pheochromocytoma',
      'cushing-syndrome',
      'primary-hyperaldosteronism',
      'adrenal-insufficiency',
      'hyperparathyroidism',
      'hypoparathyroidism',
      'acromegaly-and-pituitary-tumors',
      'diabetes-insipidus',
      'carcinoid-syndrome',
      'gout',
    ],
  },
  {
    id: 'endo-kalitsal',
    category: 'endokrin_metabolik',
    label: 'Doğuştan Metabolizma Hastalıkları (Öksüz Anestezi)',
    shortLabel: 'Doğuştan Metabolizma',
    diseaseIds: [
      'porphyria',
      'lesch-nyhan-syndrome',
      'gsd-type-1',
      'pyruvate-dehydrogenase-deficiency',
      'fbp1-deficiency',
      'galactosemia',
    ],
  },
  {
    id: 'gis-hepatobilier',
    category: 'hepatobilier_gis',
    label: 'Karaciğer, Safra Yolları ve Pankreas Hastalıkları',
    shortLabel: 'Hepatobilier & Pankreas',
    diseaseIds: [
      'cirrhosis',
      'acute-liver-failure',
      'alcohol-associated-liver-disease',
      'hepatitis-and-masld',
      'cholestatic-liver-diseases',
      'ischemic-and-congestive-hepatopathy',
      'wilson-disease',
      'alpha1-antitrypsin-deficiency',
      'hemochromatosis',
      'ugt1a1-hyperbilirubinemias',
      'cholelithiasis',
      'acute-pancreatitis',
      'chronic-pancreatitis',
    ],
  },
  {
    id: 'renal-parankimal',
    category: 'renal_elektrolit',
    label: 'Böbrek Hastalıkları, Diyaliz & Transplantasyon',
    shortLabel: 'Böbrek & Diyaliz',
    diseaseIds: [
      'acute-kidney-injury',
      'chronic-kidney-disease',
      'renal-transplant',
      'nephrotic-syndrome',
      'glomerulonephritis',
      'goodpasture-syndrome',
      'alport-syndrome',
      'interstitial-nephritis',
    ],
  },
  {
    id: 'renal-tubulopati-uroloji',
    category: 'renal_elektrolit',
    label: 'Genetik, Tübüler, Vasküler & Ürolojik Durumlar',
    shortLabel: 'Tübülopati & Üroloji',
    diseaseIds: [
      'polycystic-kidney-disease',
      'bartter-and-gitelman-syndromes',
      'renal-tubular-acidosis-and-fanconi',
      'renovascular-hypertension',
      'tumor-lysis-and-uric-acid-nephropathy',
      'nephrolithiasis',
      'bph-and-turp-syndrome',
    ],
  },
  {
    id: 'renal-elektrolit',
    category: 'renal_elektrolit',
    label: 'Sıvı, Elektrolit ve Asit-Baz Bozuklukları',
    shortLabel: 'Elektrolit & Asit-Baz',
    diseaseIds: [
      'hyponatremia',
      'hypernatremia',
      'hypokalemia',
      'hyperkalemia',
      'hypocalcemia',
      'hypercalcemia',
      'hypomagnesemia',
      'hypermagnesemia',
      'metabolic-acidosis',
      'metabolic-alkalosis',
      'respiratory-acidosis',
      'respiratory-alkalosis',
    ],
  },
  // Hematolojik & Onkolojik
  {
    id: 'hema-anemi-eritrosit',
    category: 'hematolojik_onkolojik',
    label: 'Anemiler, Hemoglobinopatiler ve Eritrosit Hastalıkları',
    shortLabel: 'Anemi & Eritrosit',
    diseaseIds: [
      'perioperative-anemia-and-pbm',
      'sickle-cell-disease',
      'thalassemia',
      'hemolytic-anemias',
      'paroxysmal-nocturnal-hemoglobinuria',
      'megaloblastic-and-aplastic-anemia',
      'methemoglobinemia',
      'polycythemia-vera-and-erythrocytosis',
    ],
  },
  {
    id: 'hema-hemostaz-trombosit',
    category: 'hematolojik_onkolojik',
    label: 'Koagülasyon Faktör Eksiklikleri ve Konjenital Trombositopeniler',
    shortLabel: 'Koagülasyon & Trombosit',
    diseaseIds: [
      'hemophilia-a-and-b',
      'acquired-hemophilia',
      'congenital-fibrinogen-disorders',
      'rare-factor-vii-xi-xiii-deficiencies',
      'common-pathway-factor-deficiencies',
      'tar-syndrome',
      'may-hegglin-anomaly',
      'wiskott-aldrich-syndrome',
      'thrombotic-thrombocytopenic-purpura',
      'hemolytic-uremic-syndrome',
    ],
  },
  // Özel Popülasyon & Obstetrik
  {
    id: 'ozel-obstetrik',
    category: 'ozel_populasyon',
    label: 'Obstetrik ve Peripartum Anestezi Komorbiditeleri',
    shortLabel: 'Obstetrik & Peripartum',
    diseaseIds: [
      'hellp-syndrome',
    ],
  },
];

/**
 * Seçili organ sistemindeki hastalıkları tanımlı klinik alt gruplara ayırır.
 * İkincil kategoriden gelen çapraz sistem hastalıkları ayrı "İlişkili" grubunda toplanır.
 */
export function getSubgroupBucketsForCategory(
  category: ComorbidityCategory,
  diseases: ComorbidityDefinition[]
): ComorbiditySubgroupBucket[] {
  if (category === 'oksuz_hastaliklar') {
    return diseases.length > 0
      ? [
          {
            id: 'oksuz-all',
            label: 'Öksüz (Nadir) Hastalıklar · OrphanAnesthesia',
            shortLabel: 'Öksüz',
            items: diseases,
          },
        ]
      : [];
  }

  const definedGroups = COMORBIDITY_SUBGROUPS.filter((g) => g.category === category);
  const byId = new Map(diseases.map((d) => [d.id, d]));
  const assigned = new Set<string>();
  const buckets: ComorbiditySubgroupBucket[] = [];

  for (const group of definedGroups) {
    const items: ComorbidityDefinition[] = [];
    for (const id of group.diseaseIds) {
      const item = byId.get(id);
      if (item && item.category === category) {
        items.push(item);
        assigned.add(id);
      }
    }
    if (items.length > 0) {
      buckets.push({
        id: group.id,
        label: group.label,
        shortLabel: group.shortLabel,
        items,
      });
    }
  }

  const remainingPrimary = diseases.filter((d) => !assigned.has(d.id) && d.category === category);
  if (remainingPrimary.length > 0) {
    const catMeta = COMORBIDITY_CATEGORIES.find((c) => c.id === category);
    buckets.push({
      id: `${category}-primary`,
      label: buckets.length === 0 ? catMeta?.name || 'Hastalıklar' : 'Diğer',
      shortLabel: buckets.length === 0 ? catMeta?.shortName || 'Tümü' : 'Diğer',
      items: remainingPrimary,
    });
  }

  const crossSystem = diseases.filter((d) => !assigned.has(d.id) && d.category !== category);
  if (crossSystem.length > 0) {
    buckets.push({
      id: `${category}-iliskili`,
      label: 'Diğer Sistemlerden İlişkili (Çapraz Sistem)',
      shortLabel: 'İlişkili',
      isCrossSystem: true,
      items: crossSystem,
    });
  }

  return buckets;
}

