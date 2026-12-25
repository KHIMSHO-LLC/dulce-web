/**
 * The free calculators: formulas (with their sources) and copy.
 * Formulas are the published ones, not approximations of our own:
 *  - mg/dL ↔ mmol/L: glucose molar mass 180.16 g/mol, so 1 mmol/L = 18.016 mg/dL.
 *    The Dulce app and most meters round this to 18; we use 18 too so numbers match the app.
 *  - eAG = 28.7 × A1C − 46.7 (mg/dL). Nathan et al., Diabetes Care 2008;31:1473 (ADAG study).
 *  - GMI (%) = 3.31 + 0.02392 × mean glucose (mg/dL). Bergenstal et al., Diabetes Care 2018;41:2275.
 *  - IFCC (mmol/mol) = (NGSP % − 2.15) × 10.929. IFCC/NGSP master equation.
 *  - GMI (mmol/mol) = 12.71 + 4.70587 × mean glucose (mmol/L). Same paper.
 *  - Time in range bands and targets: Battelino et al., Diabetes Care 2019;42:1593 (International Consensus
 *    on Time in Range): <54, 54-69, 70-180, 181-250, >250 mg/dL (<3.0, 3.0-3.8, 3.9-10.0, 10.1-13.9, >13.9 mmol/L);
 *    targets >70 % in range, <4 % below 70 (<1 % below 54), <25 % above 180 (<5 % above 250); CV ≤36 %.
 *  - Sensor life: FreeStyle Libre 2 / 3 14 days, Libre 2 Plus / 3 Plus 15 days, 60-minute warm-up
 *    (Abbott, FreeStyle Libre CGM systems comparison guide).
 */
import type { AppLocale } from "@/i18n/routing";

export const MGDL_PER_MMOLL = 18;

export const toMmol = (mgdl: number) => mgdl / MGDL_PER_MMOLL;
export const toMgdl = (mmol: number) => mmol * MGDL_PER_MMOLL;
export const eagFromA1c = (a1c: number) => 28.7 * a1c - 46.7;
export const a1cFromEag = (eagMgdl: number) => (eagMgdl + 46.7) / 28.7;
export const gmiFromMean = (meanMgdl: number) => 3.31 + 0.02392 * meanMgdl;
export const ifccFromNgsp = (ngsp: number) => (ngsp - 2.15) * 10.929;
export const gmiMmolMolFromMean = (meanMmol: number) => 12.71 + 4.70587 * meanMmol;

/** The five consensus bands, lowest first. */
export type TirBand = "veryLow" | "low" | "inRange" | "high" | "veryHigh";
export const TIR_BANDS: readonly TirBand[] = ["veryLow", "low", "inRange", "high", "veryHigh"];

/** Band of one reading. mmol/L uses the consensus mmol/L limits (13.9 is still "high", not 250.2 mg/dL). */
export function tirBand(value: number, unit: "mgdl" | "mmol"): TirBand {
  const [a, b, c, d] = unit === "mgdl" ? [54, 70, 180, 250] : [3.0, 3.9, 10.0, 13.9];
  if (value < a) return "veryLow";
  if (value < b) return "low";
  if (value <= c) return "inRange";
  if (value <= d) return "high";
  return "veryHigh";
}

/** Band limits as shown next to each band, per unit (decimal comma outside English). */
export function tirLimits(unit: "mgdl" | "mmol", locale: AppLocale): Record<TirBand, string> {
  const l = unit === "mgdl"
    ? { veryLow: "< 54", low: "54–69", inRange: "70–180", high: "181–250", veryHigh: "> 250" }
    : { veryLow: "< 3.0", low: "3.0–3.8", inRange: "3.9–10.0", high: "10.1–13.9", veryHigh: "> 13.9" };
  return locale === "en" ? l : (Object.fromEntries(Object.entries(l).map(([k, v]) => [k, v.replace(/\./g, ",")])) as Record<TirBand, string>);
}

/**
 * Consensus targets (Battelino 2019) for most adults with type 1 or type 2 diabetes. Low and high
 * targets are cumulative: "below 70" includes the readings below 54, "above 180" those above 250.
 */
export const TIR_TARGETS = {
  inRange: { op: ">", pct: 70 },
  below70: { op: "<", pct: 4 },
  below54: { op: "<", pct: 1 },
  above180: { op: "<", pct: 25 },
  above250: { op: "<", pct: 5 },
} as const;

export type TirResult = {
  count: number;
  pct: Record<TirBand, number>;
  meanMgdl: number;
  /** Coefficient of variation, % (SD / mean, population SD). */
  cv: number;
};

/** Plausible CGM readings only (20-600 mg/dL), so pasted dates, times or row numbers don't count. */
const PLAUSIBLE_MGDL: [number, number] = [20, 600];

/**
 * Readings from pasted text: one per line, or separated by spaces, tabs, semicolons or commas.
 * In mmol/L "5,6" is a decimal comma (one or two digits after it), like the site's other inputs.
 */
export function parseReadings(text: string, unit: "mgdl" | "mmol"): number[] {
  const out: number[] = [];
  for (const token of text.split(/[\s;]+/)) {
    const parts = unit === "mmol" && /^\d{1,2},\d{1,2}$/.test(token) ? [token.replace(",", ".")] : token.split(",");
    for (const p of parts) {
      if (!/^\d+(\.\d+)?$/.test(p)) continue;
      const v = Number(p);
      const mgdl = unit === "mgdl" ? v : toMgdl(v);
      if (mgdl >= PLAUSIBLE_MGDL[0] && mgdl <= PLAUSIBLE_MGDL[1]) out.push(v);
    }
  }
  return out;
}

/** Time in range from evenly spaced readings (each reading = the same share of time, as in CGM reports). */
export function timeInRange(readings: number[], unit: "mgdl" | "mmol"): TirResult | null {
  if (!readings.length) return null;
  const counts: Record<TirBand, number> = { veryLow: 0, low: 0, inRange: 0, high: 0, veryHigh: 0 };
  for (const r of readings) counts[tirBand(r, unit)]++;
  const mgdl = readings.map((r) => (unit === "mgdl" ? r : toMgdl(r)));
  const mean = mgdl.reduce((a, b) => a + b, 0) / mgdl.length;
  const sd = Math.sqrt(mgdl.reduce((a, b) => a + (b - mean) ** 2, 0) / mgdl.length);
  const pct = Object.fromEntries(TIR_BANDS.map((b) => [b, (counts[b] / readings.length) * 100])) as Record<TirBand, number>;
  return { count: readings.length, pct, meanMgdl: mean, cv: (sd / mean) * 100 };
}

/** Minutes per day for a share of the day. */
export const minutesPerDay = (pct: number) => (pct / 100) * 1440;

/** GMI chart rows: mean glucose 100-350 mg/dL every 10: mg/dL, mmol/L, GMI %, GMI mmol/mol. */
export function gmiChartRows(locale: AppLocale): [string, string, string, string][] {
  return chartRange(100, 350, 10).map((v) => [
    fmt(v, 0, locale),
    fmt(toMmol(v), 1, locale),
    fmt(gmiFromMean(v), 1, locale),
    fmt(gmiMmolMolFromMean(toMmol(v)), 0, locale),
  ]);
}

export const GMI_CHART_HEAD: Record<AppLocale, [string, string, string, string]> = {
  es: ["Glucosa media (mg/dL)", "Glucosa media (mmol/L)", "GMI (%)", "GMI (mmol/mol)"],
  en: ["Average glucose (mg/dL)", "Average glucose (mmol/L)", "GMI (%)", "GMI (mmol/mol)"],
  de: ["Ø Blutzucker (mg/dL)", "Ø Blutzucker (mmol/L)", "GMI (%)", "GMI (mmol/mol)"],
  fr: ["Glycémie moyenne (mg/dL)", "Glycémie moyenne (mmol/L)", "GMI (%)", "GMI (mmol/mol)"],
  it: ["Glicemia media (mg/dL)", "Glicemia media (mmol/L)", "GMI (%)", "GMI (mmol/mol)"],
  fi: ["Keskiglukoosi (mg/dL)", "Keskiglukoosi (mmol/l)", "GMI (%)", "GMI (mmol/mol)"],
  nl: ["Gemiddelde glucose (mg/dL)", "Gemiddelde glucose (mmol/L)", "GMI (%)", "GMI (mmol/mol)"],
  nb: ["Gjennomsnittlig glukose (mg/dL)", "Gjennomsnittlig glukose (mmol/L)", "GMI (%)", "GMI (mmol/mol)"],
  sv: ["Genomsnittlig glukos (mg/dL)", "Genomsnittlig glukos (mmol/L)", "GMI (%)", "GMI (mmol/mol)"],
  ru: ["Средняя глюкоза (мг/дл)", "Средняя глюкоза (ммоль/л)", "GMI (%)", "GMI (ммоль/моль)"],
};

export type SensorModel = "libre2" | "libre2plus" | "libre3" | "libre3plus";

export const SENSORS: Record<SensorModel, { name: string; days: number }> = {
  libre2: { name: "FreeStyle Libre 2", days: 14 },
  libre2plus: { name: "FreeStyle Libre 2 Plus", days: 15 },
  libre3: { name: "FreeStyle Libre 3", days: 14 },
  libre3plus: { name: "FreeStyle Libre 3 Plus", days: 15 },
};

export const SENSOR_WARMUP_MIN = 60;

/** Ready (end of warm-up) and end times, epoch ms, from the start time. */
export function sensorTimes(model: SensorModel, startMs: number): { readyAt: number; endsAt: number } {
  return { readyAt: startMs + SENSOR_WARMUP_MIN * 60_000, endsAt: startMs + SENSORS[model].days * 86_400_000 };
}

export type ToolPath =
  | "/tools/glucose-converter"
  | "/tools/a1c-calculator"
  | "/tools/sensor-end-date"
  | "/tools/time-in-range-calculator"
  | "/tools/gmi-calculator"
  | "/tools/cgm-glossary";

type ToolCopy = { title: string; description: string };

export const TOOL_COPY: Record<ToolPath, Record<AppLocale, ToolCopy>> = {
  "/tools/glucose-converter": {
    es: {
      title: "Cambio de mg/dL a mmol/L y al revés: conversor y tabla",
      description: "Cambia de mg/dL a mmol/L dividiendo entre 18, y de mmol/L a mg/dL multiplicando por 18. Ejemplo: 180 mg/dL son 10 mmol/L. Conversor y tabla de glucosa.",
    },
    en: {
      title: "mg/dL to mmol/L converter, formula and blood sugar chart",
      description: "To convert mg/dL to mmol/L, divide by 18; for mmol/L to mg/dL, multiply by 18. Instant converter and chart from 40 to 400 mg/dL and 2 to 25 mmol/L.",
    },
    de: {
      title: "mg/dL in mmol/L umrechnen: Formel und Blutzucker-Tabelle",
      description: "Von mg/dL in mmol/L teilst du durch 18, von mmol/L in mg/dL nimmst du mal 18. Sofort-Rechner und Tabelle von 40 bis 400 mg/dL und 2 bis 25 mmol/L.",
    },
    fr: {
      title: "Convertisseur mg/dL en mmol/L : formule et tableau glycémie",
      description: "Pour passer de mg/dL en mmol/L, divise par 18 ; de mmol/L en mg/dL, multiplie par 18. Convertisseur instantané et tableau de 40 à 400 mg/dL et de 2 à 25 mmol/L.",
    },
    it: {
      title: "Convertitore da mg/dL a mmol/L: formula e tabella glicemia",
      description: "Da mg/dL a mmol/L dividi per 18; da mmol/L a mg/dL moltiplica per 18. Convertitore immediato e tabella da 40 a 400 mg/dL e da 2 a 25 mmol/L, con i target.",
    },
    fi: {
      title: "Verensokerin muuntotaulukko: mg/dL ja mmol/l",
      description: "Verensokerin muuntotaulukko mg/dL ja mmol/l: jaa 18:lla tai kerro 18:lla. Esimerkiksi 180 mg/dL on 10 mmol/l. Pikamuunnin ja koko taulukko.",
    },
    nl: {
      title: "mg/dL naar mmol/L omrekenen: formule en bloedsuikertabel",
      description: "Van mg/dL naar mmol/L deel je door 18, van mmol/L naar mg/dL vermenigvuldig je met 18. Directe omrekening en tabel van 40 tot 400 mg/dL en 2 tot 25 mmol/L.",
    },
    nb: {
      title: "Omregning mg/dL til mmol/L: formel og blodsukkertabell",
      description: "Fra mg/dL til mmol/L deler du på 18, fra mmol/L til mg/dL ganger du med 18. Omregner med en gang og tabell fra 40 til 400 mg/dL og 2 til 25 mmol/L.",
    },
    sv: {
      title: "Omvandla mg/dL till mmol/L: formel och blodsockertabell",
      description: "Från mg/dL till mmol/L delar du med 18, från mmol/L till mg/dL multiplicerar du med 18. Direkt omvandlare och tabell från 40 till 400 mg/dL och 2 till 25 mmol/L.",
    },
    ru: {
      title: "Перевод мг/дл в ммоль/л: таблица сахара и конвертер",
      description: "Как перевести mg/dl в ммоль/л: разделите на 18. Например, 180 мг/дл это 10 ммоль/л. Конвертер и таблица перевода сахара крови в обе стороны.",
    },
  },
  "/tools/a1c-calculator": {
    es: {
      title: "Tabla de conversión de HbA1c y calculadora de glucosa media",
      description: "Glucosa media estimada (mg/dL) = 28,7 × HbA1c − 46,7. Pasa tu HbA1c a glucosa media y mmol/mol, calcula el GMI de tu sensor y mira la tabla del 4 % al 14 %.",
    },
    en: {
      title: "HbA1c conversion table and A1C calculator: average glucose",
      description: "Estimated average glucose (mg/dL) = 28.7 × A1C − 46.7. Convert HbA1c to average glucose and mmol/mol, get GMI from your sensor, full table from 4% to 14%.",
    },
    de: {
      title: "HbA1c-Umrechnungstabelle und Rechner: Ø Blutzucker und GMI",
      description: "Geschätzter Durchschnittszucker (mg/dL) = 28,7 × HbA1c − 46,7. Rechne HbA1c in Ø Blutzucker und mmol/mol um, GMI aus dem Sensor, Tabelle von 4 bis 14 %.",
    },
    fr: {
      title: "Tableau de conversion HbA1c et calcul de la glycémie moyenne",
      description: "Glycémie moyenne estimée (mg/dL) = 28,7 × HbA1c − 46,7. Convertis ton HbA1c en glycémie moyenne et en mmol/mol, calcule le GMI, tableau de 4 à 14 %.",
    },
    it: {
      title: "Tabella di conversione HbA1c e calcolo della glicemia media",
      description: "Glicemia media stimata (mg/dL) = 28,7 × HbA1c − 46,7. Converti la HbA1c in glicemia media e mmol/mol, calcola il GMI dal sensore, tabella dal 4% al 14%.",
    },
    fi: {
      title: "HbA1c-laskuri ja muuntotaulukko: keskiverensokeri",
      description: "Arvioitu keskiglukoosi (mg/dL) = 28,7 × HbA1c − 46,7. Muunna HbA1c keskiglukoosiksi ja mmol/mol-arvoksi, laske GMI sensorista, taulukko 4–14 %.",
    },
    nl: {
      title: "HbA1c-omrekentabel en calculator: gemiddelde glucose en GMI",
      description: "Geschatte gemiddelde glucose (mg/dL) = 28,7 × HbA1c − 46,7. Reken HbA1c om naar gemiddelde glucose en mmol/mol, bereken de GMI, tabel van 4 tot 14%.",
    },
    nb: {
      title: "HbA1c-kalkulator: gjennomsnittlig blodsukker og tabell",
      description: "Anslått gjennomsnittlig glukose (mg/dL) = 28,7 × HbA1c − 46,7. Regn om HbA1c til snittglukose og mmol/mol, finn GMI fra sensoren, tabell fra 4 til 14 %.",
    },
    sv: {
      title: "HbA1c-omräkningstabell och kalkylator: medelglukos och GMI",
      description: "Uppskattad medelglukos (mg/dL) = 28,7 × HbA1c − 46,7. Räkna om HbA1c till medelglukos och mmol/mol, få GMI från sensorn, tabell från 4 till 14 %.",
    },
    ru: {
      title: "Таблица перевода HbA1c и калькулятор средней глюкозы",
      description: "Расчётная средняя глюкоза (мг/дл) = 28,7 × HbA1c − 46,7. Переведите HbA1c в среднюю глюкозу и ммоль/моль, узнайте GMI сенсора, таблица от 4 до 14 %.",
    },
  },
  "/tools/sensor-end-date": {
    es: {
      title: "Calculadora de fin del sensor FreeStyle Libre",
      description: "Calcula cuándo termina tu sensor FreeStyle Libre 2, 3, 2 Plus o 3 Plus y cuándo tendrás lecturas tras el calentamiento, a partir del día y la hora en que lo pusiste.",
    },
    en: {
      title: "FreeStyle Libre sensor end date calculator",
      description: "Work out when your FreeStyle Libre 2, 3, 2 Plus or 3 Plus sensor ends and when readings start after warm-up, from the day and time you applied it.",
    },
    de: {
      title: "FreeStyle Libre Sensor-Ablauf-Rechner",
      description: "Berechne, wann dein FreeStyle Libre 2, 3, 2 Plus oder 3 Plus Sensor abläuft und wann nach der Aufwärmphase Werte kommen, ab dem Zeitpunkt des Setzens.",
    },
    fr: {
      title: "Calculateur de fin de capteur FreeStyle Libre",
      description: "Calcule quand ton capteur FreeStyle Libre 2, 3, 2 Plus ou 3 Plus expire et quand les mesures arrivent après le préchauffage, à partir du jour et de l'heure de pose.",
    },
    it: {
      title: "Calcolatore di scadenza del sensore FreeStyle Libre",
      description: "Calcola quando scade il tuo sensore FreeStyle Libre 2, 3, 2 Plus o 3 Plus e quando arrivano le letture dopo il riscaldamento, dal giorno e dall'ora di applicazione.",
    },
    fi: {
      title: "FreeStyle Libre -sensorin vaihtopäivän laskuri",
      description: "Laske, milloin FreeStyle Libre 2-, 3-, 2 Plus- tai 3 Plus -sensorisi päättyy ja milloin lukemat alkavat lämpenemisen jälkeen, asetuspäivän ja -ajan perusteella.",
    },
    nl: {
      title: "FreeStyle Libre sensor einddatum berekenen",
      description: "Bereken wanneer je FreeStyle Libre 2, 3, 2 Plus of 3 Plus sensor afloopt en wanneer de metingen na de opwarmtijd beginnen, vanaf de dag en tijd van plaatsen.",
    },
    nb: {
      title: "Kalkulator for utløpsdato for FreeStyle Libre-sensor",
      description: "Regn ut når FreeStyle Libre 2-, 3-, 2 Plus- eller 3 Plus-sensoren din slutter og når målingene starter etter oppvarmingen, ut fra dagen og tiden du satte den på.",
    },
    sv: {
      title: "Kalkylator för slutdatum för FreeStyle Libre-sensor",
      description: "Räkna ut när din FreeStyle Libre 2-, 3-, 2 Plus- eller 3 Plus-sensor slutar och när mätvärdena börjar efter uppvärmningen, utifrån dag och tid då du satte på den.",
    },
    ru: {
      title: "Калькулятор окончания сенсора FreeStyle Libre",
      description: "Узнайте, когда заканчивается ваш сенсор FreeStyle Libre 2, 3, 2 Plus или 3 Plus и когда после прогрева появятся показания, по дню и времени установки.",
    },
  },
  "/tools/time-in-range-calculator": {
    es: {
      title: "Calculadora de tiempo en rango (TIR) de tu sensor",
      description: "Pega tus lecturas de glucosa y calcula el tiempo en rango (70-180 mg/dL), por debajo y por encima, con los objetivos del consenso internacional al lado.",
    },
    en: {
      title: "Time in range calculator (TIR) for CGM readings",
      description: "Paste your glucose readings and get time in range (70-180 mg/dL), time below and above range, with the international consensus targets next to each number.",
    },
    de: {
      title: "Time-in-Range-Rechner: Zeit im Zielbereich berechnen",
      description: "Füge deine Glukosewerte ein und berechne die Zeit im Zielbereich (70-180 mg/dL), darunter und darüber, mit den Zielen des internationalen Konsenses daneben.",
    },
    fr: {
      title: "Calculateur de temps dans la cible (TIR) glycémie",
      description: "Colle tes glycémies et calcule le temps dans la cible (70-180 mg/dL), en dessous et au-dessus, avec les objectifs du consensus international à côté.",
    },
    it: {
      title: "Calcolatore del tempo nel range (TIR) della glicemia",
      description: "Incolla le tue letture di glicemia e calcola il tempo nel range (70-180 mg/dL), sotto e sopra, con gli obiettivi del consenso internazionale accanto.",
    },
    fi: {
      title: "Aika tavoitealueella -laskuri (TIR) sensorin lukemille",
      description: "Liitä glukoosilukemasi ja laske aika tavoitealueella (3,9–10,0 mmol/l) sekä sen ala- ja yläpuolella, kansainvälisen konsensuksen tavoitteet vieressä.",
    },
    nl: {
      title: "Tijd binnen bereik berekenen (TIR) voor je sensorwaarden",
      description: "Plak je glucosewaarden en bereken de tijd binnen bereik (3,9-10,0 mmol/L), eronder en erboven, met de doelen van de internationale consensus ernaast.",
    },
    nb: {
      title: "Kalkulator for tid i målområdet (TIR) for sensormålinger",
      description: "Lim inn glukosemålingene dine og regn ut tid i målområdet (3,9–10,0 mmol/L), under og over, med målene fra den internasjonale konsensusen ved siden av.",
    },
    sv: {
      title: "Kalkylator för tid inom målområdet (TIR) för sensorvärden",
      description: "Klistra in dina glukosvärden och räkna ut tid inom målområdet (3,9–10,0 mmol/L), under och över, med målen från den internationella konsensusen bredvid.",
    },
    ru: {
      title: "Калькулятор времени в целевом диапазоне (TIR)",
      description: "Вставьте показания глюкозы и рассчитайте время в диапазоне (3,9–10,0 ммоль/л), ниже и выше него, рядом с целями международного консенсуса.",
    },
  },
  "/tools/gmi-calculator": {
    es: {
      title: "Calculadora de GMI (indicador de gestión de glucosa)",
      description: "GMI (%) = 3,31 + 0,02392 × glucosa media en mg/dL (Bergenstal 2018). Calcula tu GMI con la media de tu sensor en mg/dL o mmol/L, con una tabla completa.",
    },
    en: {
      title: "GMI calculator: glucose management indicator from CGM",
      description: "GMI (%) = 3.31 + 0.02392 × mean glucose in mg/dL (Bergenstal 2018). Work out your GMI from your sensor's average in mg/dL or mmol/L, with a full chart.",
    },
    de: {
      title: "GMI-Rechner: Glukose-Management-Indikator berechnen",
      description: "GMI (%) = 3,31 + 0,02392 × mittlere Glukose in mg/dL (Bergenstal 2018). Berechne deinen GMI aus dem Sensor-Mittelwert in mg/dL oder mmol/L, mit Tabelle.",
    },
    fr: {
      title: "Calculateur de GMI (indicateur de gestion du glucose)",
      description: "GMI (%) = 3,31 + 0,02392 × glycémie moyenne en mg/dL (Bergenstal 2018). Calcule ton GMI avec la moyenne de ton capteur, en mg/dL ou mmol/L, avec un tableau.",
    },
    it: {
      title: "Calcolatore GMI (indicatore di gestione del glucosio)",
      description: "GMI (%) = 3,31 + 0,02392 × glicemia media in mg/dL (Bergenstal 2018). Calcola il GMI dalla media del tuo sensore, in mg/dL o mmol/L, con una tabella completa.",
    },
    fi: {
      title: "GMI-laskuri: glukoosinhallinnan indikaattori sensorista",
      description: "GMI (%) = 3,31 + 0,02392 × keskiglukoosi mg/dL (Bergenstal 2018). Laske GMI sensorisi keskiarvosta, yksikössä mmol/l tai mg/dL, ja katso koko taulukko.",
    },
    nl: {
      title: "GMI-waarde: wat is GMI? Berekenen met tabel",
      description: "Wat is GMI bij diabetes? Een waarde uit de gemiddelde glucose van je sensor, niet de HbA1c uit het lab. Bereken je GMI-waarde en bekijk de tabel.",
    },
    nb: {
      title: "GMI-kalkulator: glukosestyringsindikator fra sensoren",
      description: "GMI (%) = 3,31 + 0,02392 × gjennomsnittlig glukose i mg/dL (Bergenstal 2018). Regn ut GMI fra sensorens snitt, i mmol/L eller mg/dL, med full tabell.",
    },
    sv: {
      title: "GMI-värde: vad är GMI? Kalkylator och tabell",
      description: "Vad är GMI vid diabetes? Ett värde räknat från sensorns medelglukos, inte HbA1c från labbet. Räkna ut ditt GMI-värde och jämför i tabellen.",
    },
    ru: {
      title: "Калькулятор GMI: индикатор управления глюкозой",
      description: "GMI (%) = 3,31 + 0,02392 × средняя глюкоза в мг/дл (Bergenstal 2018). Рассчитайте GMI по средней глюкозе сенсора в ммоль/л или мг/дл, с полной таблицей.",
    },
  },
  "/tools/cgm-glossary": {
    es: {
      title: "Glosario de CGM: sensor, tendencia, TIR y GMI explicados",
      description: "30 términos del sensor de glucosa, del retraso del sensor y las flechas de tendencia al tiempo en rango, el GMI y la Live Activity, en una o dos frases.",
    },
    en: {
      title: "CGM glossary: sensor, trend arrow, TIR and GMI explained",
      description: "30 terms you meet with a glucose sensor, from sensor lag and trend arrows to time in range, GMI and Live Activity, each explained in a sentence or two.",
    },
    de: {
      title: "CGM-Glossar: Sensor, Trendpfeil, TIR und GMI erklärt",
      description: "30 Begriffe rund um den Glukosesensor, von Sensorverzögerung und Trendpfeilen bis Time in Range, GMI und Live Activity, jeweils in ein, zwei Sätzen.",
    },
    fr: {
      title: "Glossaire CGM : capteur, flèche de tendance, TIR et GMI",
      description: "30 termes du capteur de glucose, du décalage et des flèches de tendance au temps dans la cible, au GMI et à l'Activité en direct, en une ou deux phrases.",
    },
    it: {
      title: "Glossario CGM: sensore, freccia di tendenza, TIR e GMI",
      description: "30 termini del sensore del glucosio, dal ritardo e le frecce di tendenza al tempo nel range, al GMI e all'Attività in tempo reale, in una o due frasi.",
    },
    fi: {
      title: "CGM-sanasto: sensori, trendinuoli, TIR ja GMI selitettynä",
      description: "30 glukoosisensorin termiä sensorin viiveestä ja trendinuolista aikaan tavoitealueella, GMI:hin ja Live Activityyn, kukin yhdellä tai kahdella lauseella.",
    },
    nl: {
      title: "CGM-woordenlijst: sensor, trendpijl, TIR en GMI uitgelegd",
      description: "30 termen rond je glucosesensor, van sensorvertraging en trendpijlen tot tijd binnen bereik, GMI en Live Activity, elk in een of twee zinnen uitgelegd.",
    },
    nb: {
      title: "CGM-ordliste: sensor, trendpil, TIR og GMI forklart",
      description: "30 begreper du møter med en glukosesensor, fra sensorforsinkelse og trendpiler til tid i målområdet, GMI og Live Activity, hvert forklart med en eller to setninger.",
    },
    sv: {
      title: "CGM-ordlista: sensor, trendpil, TIR och GMI förklarade",
      description: "30 begrepp kring glukossensorn, från sensorfördröjning och trendpilar till tid inom målområdet, GMI och Live Activity, förklarade i en eller två meningar.",
    },
    ru: {
      title: "Глоссарий CGM: сенсор, стрелка тренда, TIR и GMI",
      description: "30 терминов о сенсоре глюкозы: от задержки и стрелок тренда до времени в диапазоне, GMI и Live Activity, каждый в одном-двух предложениях.",
    },
  },
};

/** Locale-aware number formatting with a fixed number of decimals. */
export function fmt(value: number, decimals: number, locale: AppLocale): string {
  if (!Number.isFinite(value)) return "–";
  // Round half up on the decimal value: 125.5 is stored as 125.4999…, and toFixed alone gives 125.
  const f = 10 ** decimals;
  const s = (Math.round(value * f + 1e-9) / f).toFixed(decimals);
  return locale === "en" ? s : s.replace(".", ",");
}

/** Ascending, de-duplicated range (in tenths, so no float drift) plus extra values. */
function chartRange(from: number, to: number, step: number, extra: number[] = []): number[] {
  const out = new Set<number>();
  for (let v = Math.round(from * 10); v <= Math.round(to * 10); v += Math.round(step * 10)) out.add(v / 10);
  extra.forEach((v) => out.add(v));
  return [...out].sort((a, b) => a - b);
}

/** Full glucose chart rows, formatted like the converter: mg/dL 40-400 (every 5) or mmol/L 2-25 (every 0.5). */
export function glucoseChartRows(from: "mgdl" | "mmol", locale: AppLocale): [string, string][] {
  return from === "mgdl"
    ? chartRange(40, 400, 5, [54, 63, 126, 144, 162, 198]).map((v) => [fmt(v, 0, locale), fmt(toMmol(v), 1, locale)])
    : chartRange(2, 25, 0.5, [3.9, 5.6, 7.8, 13.9]).map((v) => [fmt(v, 1, locale), fmt(toMgdl(v), 0, locale)]);
}

/** A1C chart rows (4-14 %, every 0.1 between 5 and 9): A1C %, IFCC mmol/mol, eAG mg/dL, eAG mmol/L. */
export function a1cChartRows(locale: AppLocale): [string, string, string, string][] {
  return chartRange(4, 14, 0.5, chartRange(5, 9, 0.1)).map((v) => {
    const eag = eagFromA1c(v);
    return [fmt(v, 1, locale), fmt(ifccFromNgsp(v), 0, locale), fmt(eag, 0, locale), fmt(toMmol(eag), 1, locale)];
  });
}

export const A1C_CHART_HEAD: Record<AppLocale, [string, string, string, string]> = {
  es: ["HbA1c (%)", "IFCC (mmol/mol)", "Glucosa media (mg/dL)", "Glucosa media (mmol/L)"],
  en: ["A1C (%)", "IFCC (mmol/mol)", "Average glucose (mg/dL)", "Average glucose (mmol/L)"],
  de: ["HbA1c (%)", "IFCC (mmol/mol)", "Ø Blutzucker (mg/dL)", "Ø Blutzucker (mmol/L)"],
  fr: ["HbA1c (%)", "IFCC (mmol/mol)", "Glycémie moyenne (mg/dL)", "Glycémie moyenne (mmol/L)"],
  it: ["HbA1c (%)", "IFCC (mmol/mol)", "Glicemia media (mg/dL)", "Glicemia media (mmol/L)"],
  fi: ["HbA1c (%)", "IFCC (mmol/mol)", "Keskiglukoosi (mg/dL)", "Keskiglukoosi (mmol/l)"],
  nl: ["HbA1c (%)", "IFCC (mmol/mol)", "Gemiddelde glucose (mg/dL)", "Gemiddelde glucose (mmol/L)"],
  nb: ["HbA1c (%)", "IFCC (mmol/mol)", "Gjennomsnittlig glukose (mg/dL)", "Gjennomsnittlig glukose (mmol/L)"],
  sv: ["HbA1c (%)", "IFCC (mmol/mol)", "Genomsnittlig glukos (mg/dL)", "Genomsnittlig glukos (mmol/L)"],
  ru: ["HbA1c (%)", "IFCC (ммоль/моль)", "Средняя глюкоза (мг/дл)", "Средняя глюкоза (ммоль/л)"],
};

/** Parses "5,5" or "5.5". */
export function parseNum(input: string): number {
  const n = Number(input.trim().replace(",", "."));
  return input.trim() === "" ? NaN : n;
}

export type Tool = {
  path: ToolPath;
  /** Content folder (content/tools/<name>). */
  name: string;
  /** When the explanation (content/tools/<name>) last changed. Shown on the page and in its JSON-LD. */
  dateModified: string;
  /** Guides this calculator links to; each guide links back to the calculators that list it. */
  guides: string[];
};

/** Every calculator. Every article id should appear in at least one `guides` list. */
export const TOOLS: readonly Tool[] = [
  {
    path: "/tools/glucose-converter",
    name: "glucose-converter",
    dateModified: "2026-10-30",
    guides: ["blood-sugar-levels", "alerts", "night-lows", "child-glucose", "family-sharing", "dexcom", "medtronic-carelink", "nightscout", "dexcom-follow-alternative", "glucose-apps-compared", "xdrip-iphone", "camaps-fx", "diabetes-at-school", "older-adults-cgm", "pet-glucose", "follow-several-people", "dexcom-g7", "eversense", "medtrum", "gluroo-alternative", "sugarmate-alternative"],
  },
  {
    path: "/tools/a1c-calculator",
    name: "a1c-calculator",
    dateModified: "2026-10-30",
    guides: ["hba1c", "blood-sugar-levels", "time-in-range", "trends", "logbook", "smart-insulin-pen", "apple-health", "libreview", "lada-diabetes", "type-2-cgm", "newly-diagnosed", "gmi-vs-a1c"],
  },
  {
    path: "/tools/sensor-end-date",
    name: "sensor-end-date",
    dateModified: "2026-10-23",
    guides: ["librelinkup-not-working", "libre-signal-loss", "apple-watch", "apple-watch-glucose", "lock-screen", "widgets", "diabetes-at-work", "carplay", "garmin-watch", "garmin-watch-face", "glucose-on-computer", "wear-os-glucose", "android-glucose-widget", "libre-3-plus", "amazfit-glucose", "standby-night-glucose", "libre-2-plus", "dexcom-not-working", "glucose-on-tv", "dexcom-garmin", "libre-garmin", "librelinkup-alternative"],
  },
  {
    path: "/tools/time-in-range-calculator",
    name: "time-in-range-calculator",
    dateModified: "2026-11-07",
    guides: ["time-in-range", "trends", "blood-sugar-levels", "hba1c", "night-lows", "type-2-cgm", "newly-diagnosed", "garmin-workouts", "glucose-report-for-doctor"],
  },
  {
    path: "/tools/gmi-calculator",
    name: "gmi-calculator",
    dateModified: "2026-11-07",
    guides: ["gmi-vs-a1c", "hba1c", "trends", "time-in-range", "libreview", "type-2-cgm", "lada-diabetes", "glucose-report-for-doctor"],
  },
  {
    // Not a calculator: a glossary (content/tools/cgm-glossary, `<Term>` blocks, DefinedTermSet JSON-LD).
    path: "/tools/cgm-glossary",
    name: "cgm-glossary",
    dateModified: "2026-11-10",
    guides: ["time-in-range", "hba1c", "libre-signal-loss", "widgets", "lock-screen", "apple-watch", "family-sharing", "trends"],
  },
];

export const toolByPath = (path: ToolPath) => TOOLS.find((t) => t.path === path)!;

/** Calculators that list an article as related. */
export const toolsForArticle = (articleId: string) => TOOLS.filter((t) => t.guides.includes(articleId));
