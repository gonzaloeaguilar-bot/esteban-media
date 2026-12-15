// Price history for Esteban (docs/historial-de-precios.md + .csv).
//
// Project owner's rule (2026-12-14): every price or product change in
// lib/pricing.ts is written down, so Esteban can always see what a price was,
// what it is now, when it changed and why.
//
// How it works:
//  - flattenPrices() reads every exported figure of lib/pricing.ts as
//    "path -> value" (numbers, plus unit / status / billing words and on/off
//    switches). Functions are skipped.
//  - docs/historial-de-precios.csv is the ledger: one row per field that was
//    added, changed or removed, with date, PR and reason.
//  - replayHistory() applies the ledger from an empty start. The result must
//    equal flattenPrices(pricing) today (app/__tests__/price-history.test.ts),
//    so a price cannot change without a ledger row.
//  - `pnpm precios:registrar` (PRICE_HISTORY_UPDATE=1 + PRECIO_MOTIVO) writes
//    the missing rows and a new entry at the top of the .md.
//
// No price is typed in this file (price-single-source guard): every figure
// comes from lib/pricing.ts or from the ledger.

export type PriceValue = number | string | boolean;
export type PriceSnapshot = Record<string, PriceValue>;

export type PriceChangeKind = "agregado" | "cambiado" | "quitado";

export type PriceHistoryRow = {
  fecha: string;
  pr: string;
  commit: string;
  producto: string;
  campo: string;
  tipo: PriceChangeKind;
  unidad: "USD" | "condicion" | "texto";
  anterior: string;
  nuevo: string;
  motivo: string;
};

export const PRICE_HISTORY_COLUMNS: (keyof PriceHistoryRow)[] = [
  "fecha",
  "pr",
  "commit",
  "producto",
  "campo",
  "tipo",
  "unidad",
  "anterior",
  "nuevo",
  "motivo",
];

/** Word fields kept in the history (they change what the price means). */
const TRACKED_WORD_FIELDS = /^(unit|status|billing)$/;

function itemKey(item: unknown, index: number): string | number {
  if (item && typeof item === "object") {
    const o = item as Record<string, unknown>;
    const id = o.id ?? o.slug ?? o.key;
    if (typeof id === "string" || typeof id === "number") return id;
  }
  return index;
}

/** Every exported figure of a pricing module, as "path -> value". */
export function flattenPrices(mod: Record<string, unknown>): PriceSnapshot {
  const out: PriceSnapshot = {};
  const walk = (value: unknown, path: string, seen: Set<object>) => {
    if (value === null || value === undefined) return;
    if (typeof value === "number" || typeof value === "boolean") {
      out[path] = value;
      return;
    }
    if (typeof value === "string") {
      const leaf = path.split(/[.[]/).pop() ?? "";
      if (TRACKED_WORD_FIELDS.test(leaf)) out[path] = value;
      return;
    }
    if (typeof value !== "object") return;
    if (seen.has(value)) return;
    seen.add(value);
    if (Array.isArray(value)) {
      value.forEach((item, i) => walk(item, `${path}[${itemKey(item, i)}]`, seen));
      return;
    }
    for (const [k, v] of Object.entries(value)) walk(v, path ? `${path}.${k}` : k, seen);
  };
  for (const [k, v] of Object.entries(mod)) {
    if (k === "default") continue;
    walk(v, k, new Set());
  }
  return out;
}

/** Fields that hold hours, counts, multipliers or percentages, not dollars. */
const CONDITION_WORDS =
  /(Hours|hours|Minutes|minutes|Seconds|seconds|Days|days|Weeks|weeks|Months|months|Miles|miles|Percent|percent|Count|count|^mult(Min|Max)$|Multiplier$|MULTIPLIER$|Videos$|videos$|^videosPerWeek$|Reels$|reels$|Photos$|photos$|Clips$|properties$|platforms$|revisions$|Rounds$|changesPerVideo$|packOf$)/;

/** Count fields whose name alone reads like money, and money fields whose name reads like a count. */
const COUNT_FIELDS = /^(productVideoMinimum|productPhotoMinimum|minimumPhotos)$/;
const MONEY_FIELDS = /^(podcastEpisodeClips|extraReelsThree|multiCamHalfDay|multiCamFullDay)$/;

/** "USD" for a price, "condicion" for hours / counts / multipliers, "texto" for words. */
export function unitFor(path: string, raw: PriceValue): PriceHistoryRow["unidad"] {
  const value = typeof raw === "string" && /^-?\d+(\.\d+)?$/.test(raw) ? Number(raw) : raw;
  if (typeof value !== "number") return "texto";
  const leaf = path.split(/[.[]/).pop()?.replace(/\]$/, "") ?? "";
  if (/^\d+$/.test(leaf)) return /photoTiers\[\d+\]$/.test(path) ? "USD" : "condicion";
  if (MONEY_FIELDS.test(leaf)) return "USD";
  if (COUNT_FIELDS.test(leaf)) return "condicion";
  if (/(Usd|usd|Fee|fee|Price|price|Amount|amount)$/.test(leaf)) return "USD";
  if (CONDITION_WORDS.test(leaf)) return "condicion";
  return "USD";
}

/** Spanish name of each pricing.ts group, for Esteban. */
export const PRODUCT_NAMES_ES: Record<string, string> = {
  PRICING_BANDS: "Rangos de la calculadora de presupuesto",
  VOLUME_MULTIPLIERS: "Multiplicadores por volumen (calculadora)",
  EXPRESS_MULTIPLIER: "Recargo por entrega express (calculadora)",
  PRODUCT_PHOTO_MARKET: "Referencia de mercado: foto de producto",
  PACKAGE_PRICES: "Paquetes (Arranque, Crecimiento, Presencia Local, Todo Incluido)",
  REAL_ESTATE_PLANS: "Planes mensuales de bienes raíces",
  REAL_ESTATE_PLAN_TERMS: "Condiciones de los planes de bienes raíces",
  REAL_ESTATE_DRONE_PHOTO_ADD_ON: "Bienes raíces: extra de fotos con dron",
  REAL_ESTATE_MEDIA_PRICES: "Bienes raíces: fotos, recorridos y extras",
  TRAVEL_FEE_SCHEDULE: "Tarifa de viaje por millas",
  TURNAROUND: "Tiempo mínimo de entrega",
  ARRANQUE_WEEKLY_OPTIONS: "Arranque semanal (opciones)",
  ARRANQUE_WEEKLY_TERMS: "Arranque semanal (condiciones)",
  ARRANQUE_WEEKLY_FROM: "Arranque semanal (desde)",
  SHORT_FORM: "Videos cortos (Reels, TikTok, Shorts)",
  RESTAURANT_PROMO: "Promo para restaurantes",
  PRODUCT_PHOTO_SESSION: "Sesión de fotos de producto",
  FILMING_HOURLY: "Filmación por hora (ya no existe)",
  FILMING_RATES: "Filmación sola (medio día, día completo, hora extra)",
  RAW_FILMING_RATES: "Filmación sin editar",
  ON_LOCATION_CAPTURE: "Grabación en sitio",
  CREW_RECORDING_RATES: "Grabación con equipo (solo, 2 personas, multicámara)",
  YACHT_PRODUCTION: "Producción en yate",
  COMMERCIAL_VIDEO_TIERS: "Video comercial (3 niveles)",
  KICKSTARTER_LAUNCH: "Video de lanzamiento (Kickstarter / producto)",
  ON_SITE_ADD_ONS: "Extras en sitio",
  TURNKEY_PRODUCTION_BUNDLES: "Producción llave en mano (filmar + editar)",
  CELEBRATION_FILM_BUNDLES: "Celebraciones y fiestas",
  LANDING_PAGE_PRICE: "Landing page",
  CHATBOT_PRICE: "Chatbot",
  CARE_AND_PRODUCTION_PLANS: "Planes de mantenimiento (chatbot, podcast)",
  REVISION_ROUNDS: "Rondas de cambios extra",
  DERIVED_PRICES: "Precios derivados (listing, evento, producto, Content Day)",
  SUBTITLING_PRICES: "Subtítulos",
  EXPRESS_RULES: "Reglas de entrega express",
  AI_SERVICES: "Servicios de IA (voz, b-roll, animación)",
  AI_COMMERCIAL: "Comercial hecho con IA",
  EXPANSION_SERVICES: "Servicios de expansión (UGC, dron, VSL, ferias)",
  WEDDING_PACKAGES: "Bodas",
  RETAINER_RATE_FLOOR_PER_HOUR: "Piso por hora de los planes mensuales",
  SOCIAL_RETAINERS: "Planes mensuales de redes sociales",
  RETAINER_ADD_ONS: "Extras de los planes mensuales",
  RETAINER_TERMS: "Condiciones de los planes mensuales",
  AI_ASSISTANTS: "Asistentes de IA",
  AI_ASSISTANT_PLANS: "Planes de asistentes de IA",
  AI_COACHING: "Coaching de IA",
  DICTATED_PRICES_2026_12_03: "Precios dictados el 2026-12-03 (retratos, sitio web, SEO local)",
  YOUTUBE_LENGTH_LADDER: "YouTube por duración",
  COMPETITIVE_OFFERS: "Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras)",
  DRONE_SHOOT_TIERS: "Sesiones de dron",
  INSTANT_EVENT_CONTENT: "Contenido instantáneo para eventos",
  COURSE_AI_CONTENT: "Curso de contenido con IA",
};

export function productOf(path: string): string {
  return path.split(/[.[]/)[0];
}

export function productNameEs(product: string): string {
  return PRODUCT_NAMES_ES[product] ?? product;
}

export function valueToCell(value: PriceValue | undefined): string {
  return value === undefined ? "" : String(value);
}

/** Rows that take `before` to `after`, in path order. */
export function diffSnapshots(
  before: PriceSnapshot,
  after: PriceSnapshot,
  meta: Pick<PriceHistoryRow, "fecha" | "pr" | "commit" | "motivo">,
): PriceHistoryRow[] {
  const keys = [...new Set([...Object.keys(before), ...Object.keys(after)])].sort();
  const rows: PriceHistoryRow[] = [];
  for (const campo of keys) {
    const a = before[campo];
    const b = after[campo];
    if (valueToCell(a) === valueToCell(b)) continue;
    const tipo: PriceChangeKind = a === undefined ? "agregado" : b === undefined ? "quitado" : "cambiado";
    rows.push({
      ...meta,
      producto: productOf(campo),
      campo,
      tipo,
      unidad: unitFor(campo, (b ?? a) as PriceValue),
      anterior: valueToCell(a),
      nuevo: valueToCell(b),
    });
  }
  return rows;
}

/** Applies the ledger from an empty start; values come back as text. */
export function replayHistory(rows: PriceHistoryRow[]): Record<string, string> {
  const state: Record<string, string> = {};
  for (const row of rows) {
    if (row.tipo === "quitado") delete state[row.campo];
    else state[row.campo] = row.nuevo;
  }
  return state;
}

export function snapshotAsText(snapshot: PriceSnapshot): Record<string, string> {
  return Object.fromEntries(Object.entries(snapshot).map(([k, v]) => [k, valueToCell(v)]));
}

// --- CSV (RFC 4180, comma, double quotes) ---------------------------------

function csvCell(value: string): string {
  return /[",\n\r]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

export function serializeHistoryCsv(rows: PriceHistoryRow[]): string {
  const lines = [PRICE_HISTORY_COLUMNS.join(",")];
  for (const row of rows) lines.push(PRICE_HISTORY_COLUMNS.map((c) => csvCell(row[c])).join(","));
  return `${lines.join("\n")}\n`;
}

export function parseHistoryCsv(text: string): PriceHistoryRow[] {
  const records: string[][] = [];
  let field = "";
  let record: string[] = [];
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      record.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i += 1;
      record.push(field);
      records.push(record);
      record = [];
      field = "";
    } else field += ch;
  }
  if (field !== "" || record.length) {
    record.push(field);
    records.push(record);
  }
  const [header, ...body] = records.filter((r) => r.length > 1 || r[0] !== "");
  if (!header || header.join(",") !== PRICE_HISTORY_COLUMNS.join(",")) {
    throw new Error(`historial-de-precios.csv: header must be ${PRICE_HISTORY_COLUMNS.join(",")}`);
  }
  return body.map((r) => Object.fromEntries(PRICE_HISTORY_COLUMNS.map((c, i) => [c, r[i] ?? ""])) as PriceHistoryRow);
}

// --- Markdown entry -------------------------------------------------------

const FIELD_WORDS_ES: Record<string, string> = {
  halfDay: "medio día",
  fullDay: "día completo",
  extraHour: "hora extra",
  hourly: "por hora",
  from: "desde",
  price: "precio",
  usd: "precio",
  amount: "precio",
  baseMin: "mínimo",
  baseMax: "máximo",
  marketMin: "mercado mínimo",
  marketMax: "mercado máximo",
  minimumAmount: "monto mínimo",
  minimumHours: "horas mínimas",
  pricePerWeek: "precio por semana",
  videosPerWeek: "videos por semana",
  fee: "tarifa",
  hours: "horas",
};

export function fieldLabelEs(campo: string): string {
  const rest = campo.slice(productOf(campo).length).replace(/^\./, "");
  if (!rest) return "precio";
  return rest
    .split(".")
    .map((part) => FIELD_WORDS_ES[part] ?? part)
    .join(" · ");
}

export function formatCell(value: string, unidad: PriceHistoryRow["unidad"]): string {
  if (value === "") return "—";
  if (unidad === "USD" && /^-?\d+(\.\d+)?$/.test(value)) {
    const n = Number(value);
    return `US${"$"}${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
  }
  return value;
}

/** One line per row, the way the .md shows it. */
export function rowLineEs(row: PriceHistoryRow): string {
  const what = `${productNameEs(row.producto)} · ${fieldLabelEs(row.campo)}`;
  const a = formatCell(row.anterior, row.unidad);
  const b = formatCell(row.nuevo, row.unidad);
  if (row.tipo === "agregado") return `- Nuevo: ${what}: ${b}`;
  if (row.tipo === "quitado") return `- Quitado: ${what} (era ${a})`;
  return `- ${what}: ${a} → ${b}`;
}

export const HISTORY_MD_MARKER = "<!-- nuevas-entradas: pnpm precios:registrar las agrega aquí, la más nueva arriba -->";

/** `prUrlBase` is the repository's pull-request URL without the number (the caller passes it). */
export function historyEntryMd(rows: PriceHistoryRow[], prUrlBase: string): string {
  const first = rows[0];
  const pr = first.pr ? `[#${first.pr}](${prUrlBase}${first.pr})` : "PR por anotar";
  const prices = rows.filter((r) => r.unidad === "USD");
  const other = rows.filter((r) => r.unidad !== "USD");
  const lines = [`### ${first.fecha} · ${pr}`, "", `**Por qué:** ${first.motivo}`, ""];
  if (prices.length) lines.push(...prices.map(rowLineEs));
  if (other.length) {
    if (prices.length) lines.push("");
    lines.push("Condiciones y estado (horas, cantidades, unidades, si está confirmado):", ...other.map(rowLineEs));
  }
  return `${lines.join("\n")}\n`;
}
