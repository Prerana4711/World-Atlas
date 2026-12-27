const fullNumber = new Intl.NumberFormat("en-IN");
const shortNumber = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

/** 1,42,86,27,663 style, or "—" when unknown. */
export const formatNumber = (n) => (typeof n === "number" ? fullNumber.format(n) : "—");

/** 1.4B, 67.4M, 95K. */
export const formatCompact = (n) => (typeof n === "number" ? shortNumber.format(n) : "—");

export const formatArea = (km2) => (typeof km2 === "number" ? `${fullNumber.format(Math.round(km2))} km²` : "—");

/** People per km², rounded. */
export const formatDensity = (population, area) => {
  if (typeof population !== "number" || typeof area !== "number" || area <= 0) return "—";
  const density = population / area;
  return density > 0 && density < 1 ? "Under 1 per km²" : `${fullNumber.format(Math.round(density))} per km²`;
};

/** Joins a list for display, or "—" when it's empty. */
export const joinOrDash = (items, separator = ", ") => (items && items.length ? items.join(separator) : "—");
