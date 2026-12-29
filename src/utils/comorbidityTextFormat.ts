/**
 * Komorbidite detay görünümü için akıllı özet kırpma ve kırmızı bayrak satır başı / tipografi yardımcıları.
 *
 * Amaç:
 * - Üst özet (summary) içinde alttaki Altın Kuralları tekrar eden "(1) ... (2) ..." listesini gizleyip
 *   yalnızca temiz 1–2 cümlelik hastalık tanımını göstermek.
 * - Kırmızı bayrak (redFlagBanner) kutusundaki "1) ... 2) ..." maddelerini ayrı satırlara bölmek ve
 *   tamamı BÜYÜK HARF (ALL CAPS) yazılmış blokları tıbbi kısaltmaları koruyarak okunaklı Türkçeye çevirmek.
 */

export interface ConciseSummaryResult {
  lead: string;
  hasTrimmedList: boolean;
}

/**
 * İngilizce alt başlıktaki " — ..." sonrasındaki anahtar kelime listesini ayırarak
 * ekranda yalnızca sade, tek satırlık uluslararası hastalık adını döndürür.
 * Arama motoru arka planda tam englishName metnini kullanmaya devam eder.
 */
export function extractShortEnglishName(englishName?: string): string {
  const s = (englishName || '').trim();
  if (!s) return '';

  let depth = 0;
  let splitIdx = -1;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') depth++;
    else if (ch === ')' && depth > 0) depth--;
    else if (
      depth === 0 &&
      (s.startsWith(' — ', i) || s.startsWith(' – ', i) || s.startsWith(' - ', i))
    ) {
      splitIdx = i;
      break;
    }
  }

  let base = (splitIdx > 0 ? s.slice(0, splitIdx) : s).trim();

  // Parantez içinde uzun alt konu listesi (> 35 karakter) varsa sadeleştir
  const longParenMatch = base.match(/^(.*?)(\s*\([^)]{36,}\))\s*$/);
  if (longParenMatch && longParenMatch[1].trim().length >= 8) {
    base = longParenMatch[1].trim();
  }

  if (splitIdx === -1 && base.length > 72) {
    const parenIdx = base.indexOf(' (');
    if (parenIdx >= 8) {
      base = base.slice(0, parenIdx).trim();
    }
  }

  return base;
}

/**
 * Uzun özetlerde "(1) ..." ile başlayan ve Altın Kurallar bölümünde zaten detaylandırılan
 * tekrarlı numaralı listeyi ayırarak yalnızca kısa klinik tanım girişini döndürür.
 */
export function extractConciseSummary(summary: string): ConciseSummaryResult {
  const s = (summary || '').trim();
  const m = s.match(/\s*\(1\)\s+/);
  if (!m || m.index === undefined || m.index < 60) {
    return { lead: s, hasTrimmedList: false };
  }

  let lead = s.slice(0, m.index).trim();
  if (lead.endsWith(':')) {
    const prevPeriod = lead.lastIndexOf('. ');
    if (prevPeriod >= 80) {
      lead = lead.slice(0, prevPeriod + 1).trim();
    } else {
      const prevSemi = lead.lastIndexOf('; ');
      if (prevSemi >= 100) {
        lead = lead.slice(0, prevSemi).trim() + '.';
      } else {
        lead = lead.slice(0, -1).trim() + '.';
      }
    }
  }

  return { lead, hasTrimmedList: true };
}

/**
 * Kırmızı bayrak metnini yeni satır (\n) veya "1) ... 2) ..." numaralı işaretlerden
 * her biri ayrı satırda gösterilecek temiz maddelere böler.
 */
export function parseRedFlagItems(message: string): string[] {
  const trimmed = (message || '').trim();
  if (!trimmed) return [];

  if (trimmed.includes('\n')) {
    const lines = trimmed
      .split(/\n+/)
      .map((l) => l.trim().replace(/^\d+[.)]\s*/, ''))
      .filter(Boolean);
    if (lines.length > 1) return lines;
  }

  const regex = /(?:^|\s)(\d+)\)\s+/g;
  const matches = [...trimmed.matchAll(regex)];
  if (matches.length >= 2) {
    const items: string[] = [];
    for (let i = 0; i < matches.length; i++) {
      const start = (matches[i].index ?? 0) + matches[i][0].length;
      const end = i + 1 < matches.length ? (matches[i + 1].index ?? trimmed.length) : trimmed.length;
      const item = trimmed.slice(start, end).trim();
      if (item) items.push(item);
    }
    if (items.length >= 2) return items;
  }

  return [trimmed];
}

/**
 * Türkçe lowercase (tr-TR) sonrası doğru büyük/karma harf biçimiyle korunacak
 * tıbbi kısaltmalar, birimler, kimyasal formüller ve özel terimler.
 */
const PRESERVED_TERMS: Record<string, string> = {
  // Temel anestezi, hemodinami & solunum kısaltmaları
  iv: 'IV',
  im: 'IM',
  sl: 'SL',
  po: 'PO',
  sc: 'SC',
  io: 'IO',
  ga: 'GA',
  ra: 'RA',
  la: 'LA',
  pnb: 'PNB',
  tiva: 'TIVA',
  mac: 'MAC',
  mak: 'MAK',
  bis: 'BIS',
  tof: 'TOF',
  nmb: 'NMB',
  nmba: 'NMBA',
  ndmr: 'NDMR',
  sch: 'Sch',
  rsi: 'RSI',
  mils: 'MILS',
  fob: 'FOB',
  lma: 'LMA',
  ett: 'ETT',
  peep: 'PEEP',
  cpap: 'CPAP',
  bipap: 'BiPAP',
  niv: 'NIV',
  hfnc: 'HFNC',
  hdu: 'HDU',
  ybü: 'YBÜ',
  pacu: 'PACU',
  npo: 'NPO',
  peg: 'PEG',
  ng: 'NG',
  map: 'MAP',
  oab: 'OAB',
  skb: 'SKB',
  dkb: 'DKB',
  ta: 'TA',
  hr: 'HR',
  svr: 'SVR',
  pvr: 'PVR',
  svb: 'SVB',
  cvp: 'CVP',
  ef: 'EF',
  lvef: 'LVEF',
  lv: 'LV',
  rv: 'RV',
  lvot: 'LVOT',
  sam: 'SAM',
  pa: 'PA',
  pab: 'PAB',
  pah: 'PAH',
  kpb: 'KPB',
  cpb: 'CPB',
  ecmo: 'ECMO',
  crrt: 'CRRT',
  lvad: 'LVAD',
  cied: 'CIED',
  icd: 'ICD',
  crt: 'CRT',
  ekg: 'EKG',
  eko: 'EKO',
  tte: 'TTE',
  tee: 'TEE',
  eeg: 'EEG',
  ceeg: 'cEEG',
  mrg: 'MRG',
  mri: 'MRI',
  bt: 'BT',
  ct: 'CT',
  usg: 'USG',
  lp: 'LP',
  akg: 'AKG',
  sft: 'SFT',
  fvc: 'FVC',
  fev1: 'FEV1',
  'fev₁': 'FEV₁',
  nif: 'NIF',
  mip: 'MIP',
  kş: 'KŞ',
  hb: 'Hb',
  hct: 'Hct',
  plt: 'Plt',
  inr: 'INR',
  pt: 'PT',
  aptt: 'aPTT',
  ck: 'CK',
  tsh: 'TSH',
  st4: 'sT4',
  bnp: 'BNP',
  esr: 'ESR',
  crp: 'CRP',
  kcft: 'KCFT',
  ast: 'AST',
  alt: 'ALT',
  gfr: 'GFR',
  egfr: 'eGFR',
  bun: 'BUN',
  ph: 'pH',
  // Ritim, kardiyoloji & aciller
  av: 'AV',
  af: 'AF',
  svt: 'SVT',
  vt: 'VT',
  vf: 'VF',
  pvc: 'PVC',
  qt: 'QT',
  qtc: 'QTc',
  pr: 'PR',
  qrs: 'QRS',
  st: 'ST',
  rbbb: 'RBBB',
  lbbb: 'LBBB',
  lafb: 'LAFB',
  cpr: 'CPR',
  kpr: 'KPR',
  acls: 'ACLS',
  mtp: 'MTP',
  mh: 'MH',
  last: 'LAST',
  pris: 'PRIS',
  vae: 'VAE',
  fes: 'FES',
  mi: 'MI',
  aks: 'AKS',
  acs: 'ACS',
  pci: 'PCI',
  cabg: 'CABG',
  tavi: 'TAVI',
  tavr: 'TAVR',
  savr: 'SAVR',
  kah: 'KAH',
  ky: 'KY',
  ht: 'HT',
  kmp: 'KMP',
  hkmp: 'HKMP',
  dkmp: 'DKMP',
  hcm: 'HCM',
  hocm: 'HOCM',
  dcm: 'DCM',
  hfref: 'HFrEF',
  hfpef: 'HFpEF',
  wpw: 'WPW',
  as: 'AS',
  my: 'MY',
  ay: 'AY',
  ty: 'TY',
  asd: 'ASD',
  vsd: 'VSD',
  pda: 'PDA',
  tga: 'TGA',
  // Nöroloji, oftalmoloji, solunum & sistemik hastalık kısaltmaları
  kib: 'KİB',
  ikb: 'İKB',
  cpp: 'CPP',
  bos: 'BOS',
  csf: 'CSF',
  vp: 'VP',
  evd: 'EVD',
  mss: 'MSS',
  gks: 'GKS',
  gcs: 'GCS',
  edss: 'EDSS',
  asia: 'ASIA',
  als: 'ALS',
  ms: 'MS',
  pps: 'PPS',
  sci: 'SCI',
  tbh: 'TBH',
  tbi: 'TBI',
  edh: 'EDH',
  sdh: 'SDH',
  sah: 'SAH',
  sak: 'SAK',
  isk: 'İSK',
  ikh: 'İKH',
  iph: 'İPH',
  avm: 'AVM',
  iih: 'IIH',
  nph: 'NPH',
  sih: 'SIH',
  tsc: 'TSC',
  vhl: 'VHL',
  nf1: 'NF1',
  nf2: 'NF2',
  lam: 'LAM',
  lhon: 'LHON',
  kss: 'KSS',
  melas: 'MELAS',
  merrf: 'MERRF',
  cpeo: 'CPEO',
  polg: 'POLG',
  rp: 'RP',
  frda: 'FRDA',
  sbo: 'SBO',
  mmc: 'MMC',
  ad: 'AD',
  se: 'SE',
  cse: 'CSE',
  ncse: 'NCSE',
  rse: 'RSE',
  srse: 'SRSE',
  norse: 'NORSE',
  fires: 'FIRES',
  povl: 'POVL',
  ion: 'ION',
  aion: 'AION',
  pion: 'PION',
  crao: 'CRAO',
  crvo: 'CRVO',
  pres: 'PRES',
  gca: 'GCA',
  iop: 'İOP',
  opp: 'OPP',
  rapd: 'RAPD',
  cn: 'CN',
  vns: 'VNS',
  rns: 'RNS',
  dbs: 'DBS',
  koah: 'KOAH',
  copd: 'COPD',
  ards: 'ARDS',
  osa: 'OSA',
  osas: 'OSAS',
  oua: 'OUA',
  csa: 'CSA',
  ohs: 'OHS',
  npö: 'NPÖ',
  gbs: 'GBS',
  mg: 'mg',
  dmd: 'DMD',
  bmd: 'BMD',
  dm: 'DM',
  dka: 'DKA',
  kbh: 'KBH',
  abh: 'ABH',
  itp: 'ITP',
  hit: 'HIT',
  gvhd: 'GVHD',
  hpa: 'HPA',
  siadh: 'SIADH',
  di: 'DI',
  csw: 'CSW',
  sle: 'SLE',
  fop: 'FOP',
  oi: 'OI',
  hae: 'HAE',
  eb: 'EB',
  dvt: 'DVT',
  pe: 'PE',
  vte: 'VTE',
  ipc: 'IPC',
  dmah: 'DMAH',
  ufh: 'UFH',
  doac: 'DOAC',
  noac: 'NOAC',
  lmwh: 'LMWH',
  txa: 'TXA',
  gis: 'GİS',
  kbb: 'KBB',
  iye: 'İYE',
  vap: 'VAP',
  pobk: 'POBK',
  ponv: 'PONV',
  orpha: 'ORPHA',
  // İlaç sınıfları, reseptörler, kılavuzlar & kimyasallar
  asm: 'ASM',
  aed: 'AED',
  bzd: 'BZD',
  dmt: 'DMT',
  s1p: 'S1P',
  nsaıi: 'NSAİİ',
  nsaii: 'NSAİİ',
  nsaid: 'NSAID',
  acei: 'ACEi',
  arb: 'ARB',
  kkb: 'KKB',
  ssri: 'SSRI',
  snri: 'SNRI',
  maoi: 'MAOI',
  tca: 'TCA',
  mtor: 'mTOR',
  lev: 'LEV',
  vpa: 'VPA',
  lcm: 'LCM',
  cbz: 'CBZ',
  oxc: 'OXC',
  mdz: 'MDZ',
  ntg: 'NTG',
  gtn: 'GTN',
  rl: 'RL',
  hts: 'HTS',
  inh: 'INH',
  hsv: 'HSV',
  b6: 'B6',
  ivig: 'IVIG',
  ige: 'IgE',
  ach: 'ACh',
  achr: 'AChR',
  gaba: 'GABA',
  'gaba-a': 'GABA-A',
  nmda: 'NMDA',
  ras: 'RAS',
  ryr1: 'RYR1',
  cyp450: 'CYP450',
  cyp3a4: 'CYP3A4',
  cyp2c19: 'CYP2C19',
  cyp1a2: 'CYP1A2',
  asa: 'ASA',
  asra: 'ASRA',
  esc: 'ESC',
  aha: 'AHA',
  acc: 'ACC',
  aes: 'AES',
  esett: 'ESETT',
  ilae: 'ILAE',
  ncs: 'NCS',
  btf: 'BTF',
  sibicc: 'SIBICC',
  aans: 'AANS',
  cns: 'CNS',
  pva: 'PVA',
  prims: 'PRIMS',
  // Kimyasal formüller, gazlar & birimler
  nacl: 'NaCl',
  'mgso₄': 'MgSO₄',
  mgso4: 'MgSO₄',
  'co₂': 'CO₂',
  co2: 'CO₂',
  'o₂': 'O₂',
  o2: 'O₂',
  'n₂o': 'N₂O',
  n2o: 'N₂O',
  'spo₂': 'SpO₂',
  spo2: 'SpO₂',
  'paco₂': 'PaCO₂',
  paco2: 'PaCO₂',
  'pao₂': 'PaO₂',
  pao2: 'PaO₂',
  'etco₂': 'EtCO₂',
  etco2: 'EtCO₂',
  'fio₂': 'FiO₂',
  fio2: 'FiO₂',
  'na⁺': 'Na⁺',
  'k⁺': 'K⁺',
  'ca²⁺': 'Ca²⁺',
  'mg²⁺': 'Mg²⁺',
  'hco₃⁻': 'HCO₃⁻',
  'nh₃': 'NH₃',
  'cl⁻': 'Cl⁻',
  mmhg: 'mmHg',
  'cmh₂o': 'cmH₂O',
  meq: 'mEq',
  ml: 'mL',
  dl: 'dL',
  mosm: 'mOsm',
  // Özel isimler (sendrom/kılavuz/klinik terim)
  uhthoff: 'Uhthoff',
  chiari: 'Chiari',
  parkinson: 'Parkinson',
  huntington: 'Huntington',
  alzheimer: 'Alzheimer',
  friedreich: 'Friedreich',
  leber: 'Leber',
  leigh: 'Leigh',
  brugada: 'Brugada',
  takotsubo: 'Takotsubo',
  wernicke: 'Wernicke',
  charcot: 'Charcot',
  cushing: 'Cushing',
  mayfield: 'Mayfield',
  wilson: 'Wilson',
  horseshoe: 'Horseshoe',
  ringer: 'Ringer',
  kearns: 'Kearns',
  sayre: 'Sayre',
  sturge: 'Sturge',
  weber: 'Weber',
  moyamoya: 'Moyamoya',
  guillain: 'Guillain',
  barré: 'Barré',
  // Roma rakamları & spinal seviyeler
  ii: 'II',
  iii: 'III',
  vi: 'VI',
  vii: 'VII',
  viii: 'VIII',
  ix: 'IX',
  xi: 'XI',
  xii: 'XII',
};

const SPINAL_LEVEL_REGEX = /^([ctls])(\d{1,2})$/;

function isMostlyUpperCase(text: string): boolean {
  const letters = text.replace(/[^A-Za-zÇĞİÖŞÜçğıöşü]/g, '');
  if (letters.length < 28) return false;
  const upper = letters.replace(/[^A-ZÇĞİÖŞÜ]/g, '');
  return upper.length / letters.length >= 0.72;
}

function restorePreservedTokens(lowerText: string): string {
  // Kelime gövdelerini (Türkçe kesme işaretinden sonraki ekleri HARİÇ tutarak) tıbbi kısaltma sözlüğüyle eşle
  return lowerText.replace(
    /([’']?)([a-zçğıöşü0-9₀-₉⁺⁻²³⁴]+)(?=[’'.,;:!?)\]\s/\-–—+·]|$)/g,
    (fullMatch, leadingApos: string, token: string) => {
      // Kesme işaretinden hemen sonraki Türkçe yapım/çekim eklerine ('ta, 'de, 'la, 'na vb.) dokunma!
      if (leadingApos) return fullMatch;

      const exact = PRESERVED_TERMS[token];
      if (exact) return exact;

      // ALL CAPS İngilizce kökenli kısaltmalarda (IV -> ıv, BIS -> bıs, PRIS -> prıs, TIVA -> tıva, SCI -> scı) ı->i katlaması
      const folded = token.replace(/ı/g, 'i');
      if (folded !== token && PRESERVED_TERMS[folded]) {
        return PRESERVED_TERMS[folded];
      }

      const spinal = token.match(SPINAL_LEVEL_REGEX);
      if (spinal) {
        const levelNum = Number(spinal[2]);
        if (
          (spinal[1] === 'c' && levelNum >= 1 && levelNum <= 8) ||
          (spinal[1] === 't' && levelNum >= 1 && levelNum <= 12) ||
          (spinal[1] === 'l' && levelNum >= 1 && levelNum <= 5) ||
          (spinal[1] === 's' && levelNum >= 1 && levelNum <= 5)
        ) {
          return `${spinal[1].toUpperCase()}${spinal[2]}`;
        }
      }
      return fullMatch;
    }
  );
}

function capitalizeTurkishChar(ch: string): string {
  if (ch === 'i') return 'İ';
  if (ch === 'ı') return 'I';
  return ch.toLocaleUpperCase('tr-TR');
}

/**
 * Tamamı BÜYÜK HARF (ALL CAPS) yazılmış kırmızı bayrak metinlerini,
 * tıbbi kısaltmaları ve kimyasal formülleri bozmadan okunaklı Türkçe cümle düzenine çevirir.
 * Karma harfli (normal) metinlere hiç dokunmaz.
 */
export function normalizeShoutingTurkish(text: string): string {
  const trimmed = (text || '').trim();
  if (!trimmed || !isMostlyUpperCase(trimmed)) return trimmed;

  const lowered = trimmed.toLocaleLowerCase('tr-TR');
  let restored = restorePreservedTokens(lowered);

  // "mg/kg", "g/dL", "mEq/L", "°C", Roma rakamı "I" ve yaygın İngilizce kalıplar
  restored = restored
    .replace(/°c\b/g, '°C')
    .replace(/\bmg\/dl\b/gi, 'mg/dL')
    .replace(/\bg\/dl\b/gi, 'g/dL')
    .replace(/\bmeq\/l\b/gi, 'mEq/L')
    .replace(/\bmmol\/l\b/gi, 'mmol/L')
    .replace(/\bml\/dk\b/gi, 'mL/dk')
    .replace(/\bmg\/dk\b/gi, 'mg/dk')
    .replace(/\b([0-9]+)\s*l\b/g, '$1 L')
    .replace(/\bkompleks [iı](?=[\s.,;:!?)\-–—]|$)/g, 'Kompleks I')
    .replace(/\btip [iı](?=[\s.,;:!?)\-–—]|$)/g, 'Tip I')
    .replace(/\bchiari [iı](?=[\s.,;:!?)\-–—]|$)/g, 'Chiari I')
    .replace(/\bcold ıntolerance\b/g, 'Cold Intolerance')
    .replace(/\bdouble-crush\b/g, 'double-crush')
    .replace(/\bi\.\s/g, 'I. ');

  // İlk harfi ve cümle / ok / iki nokta başlangıçlarını büyük harf yap
  restored = restored.replace(/^([“"(\s]*)([a-zçğıöşü])/, (_, pre: string, ch: string) => {
    return `${pre}${capitalizeTurkishChar(ch)}`;
  });

  restored = restored.replace(
    /([.!?]\s+|:\s+|→\s+|—\s+)([“"(]?)([a-zçğıöşü])/g,
    (_, sep: string, quote: string, ch: string) => `${sep}${quote}${capitalizeTurkishChar(ch)}`
  );

  return restored;
}
