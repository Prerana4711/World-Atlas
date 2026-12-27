// Loads every country from REST Countries v5 on the server, where the API key
// stays secret, and reshapes each record into the small format the app uses.
// Shared by the Vercel function (api/countries.js) and the Vite dev server.

const BASE = "https://api.restcountries.com/countries/v5";
const PAGE_SIZE = 100; // the free plan's maximum
const MEMORY_TTL = 6 * 60 * 60 * 1000;

const FIELDS = [
  "names.common",
  "names.official",
  "names.native",
  "codes.alpha_2",
  "codes.alpha_3",
  "capitals",
  "region",
  "subregion",
  "continents",
  "population",
  "area.kilometers",
  "flag.url_svg",
  "flag.url_png",
  "flag.description",
  "flag.emoji",
  "borders",
  "currencies",
  "languages",
  "tlds",
  "calling_codes",
  "timezones",
  "landlocked",
  "cars.driving_side",
  "demonyms.eng",
  "descriptions",
  "classification.un_member",
  "coordinates",
  "links.google_maps",
  "links.wikipedia",
].join(",");

const list = (value) => (Array.isArray(value) ? value : []);
const unique = (values) => [...new Set(values.filter(Boolean))];
const numberOrNull = (value) => (typeof value === "number" && Number.isFinite(value) ? value : null);

export const mapCountry = (c) => {
  const currencies = Array.isArray(c.currencies) ? c.currencies : Object.values(c.currencies || {});
  return {
    code: c.codes?.alpha_3 || null,
    code2: c.codes?.alpha_2 || null,
    name: c.names?.common || "",
    official: c.names?.official || "",
    nativeNames: unique(Object.values(c.names?.native || {}).map((n) => n?.common)),
    capitals: unique(list(c.capitals).map((cap) => cap?.name)),
    region: c.region || "",
    subregion: c.subregion || "",
    continents: list(c.continents),
    population: numberOrNull(c.population),
    area: numberOrNull(c.area?.kilometers),
    flag: {
      svg: c.flag?.url_svg || "",
      png: c.flag?.url_png || "",
      alt: c.flag?.description || "",
      emoji: c.flag?.emoji || "",
    },
    borders: list(c.borders),
    currencies: currencies
      .filter((cur) => cur && (cur.name || cur.code))
      .map((cur) => ({ code: cur.code || "", name: cur.name || cur.code, symbol: cur.symbol || "" })),
    languages: unique(list(c.languages).map((l) => l?.name)),
    tlds: list(c.tlds),
    callingCodes: list(c.calling_codes),
    timezones: list(c.timezones),
    landlocked: typeof c.landlocked === "boolean" ? c.landlocked : null,
    drivingSide: c.cars?.driving_side || "",
    demonym: c.demonyms?.eng?.m || c.demonyms?.eng?.f || "",
    summary: c.descriptions?.long || c.descriptions?.short || "",
    unMember: typeof c.classification?.un_member === "boolean" ? c.classification.un_member : null,
    coordinates:
      typeof c.coordinates?.lat === "number" ? { lat: c.coordinates.lat, lng: c.coordinates.lng } : null,
    links: {
      maps: c.links?.google_maps || "",
      wikipedia: c.links?.wikipedia || "",
    },
  };
};

class UpstreamError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

const fetchPage = async (key, offset) => {
  const url = `${BASE}?limit=${PAGE_SIZE}&offset=${offset}&response_fields=${FIELDS}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
    signal: AbortSignal.timeout(15000),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body?.data) {
    throw new UpstreamError(body?.errors?.[0]?.message || `REST Countries answered ${res.status}`, res.status);
  }
  return body.data;
};

let memory = null; // { at, countries }

export const loadCountries = async (key) => {
  if (memory && Date.now() - memory.at < MEMORY_TTL) return memory.countries;

  const raw = [];
  let offset = 0;
  for (let page = 0; page < 6; page++) {
    const data = await fetchPage(key, offset);
    const objects = list(data.objects);
    raw.push(...objects);
    if (!data.meta?.more || objects.length === 0) break;
    offset += objects.length;
  }

  const countries = raw
    .map(mapCountry)
    .filter((c) => c.code && c.name)
    .sort((a, b) => a.name.localeCompare(b.name));
  memory = { at: Date.now(), countries };
  return countries;
};

/** Everything an HTTP layer needs to answer GET /api/countries. */
export const countriesResponse = async (key) => {
  const json = (status, body, cache) => ({
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": cache },
    body: JSON.stringify(body),
  });

  if (!key) {
    return json(503, { error: "The country data service isn't set up yet (REST_COUNTRIES_KEY is missing)." }, "no-store");
  }
  try {
    const countries = await loadCountries(key);
    // Browsers keep it for an hour; Vercel's CDN for a day, and serves the old copy
    // while it refreshes, so REST Countries sees only a handful of calls per day.
    return json(
      200,
      { countries, count: countries.length, updatedAt: new Date(memory.at).toISOString() },
      "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800"
    );
  } catch (err) {
    console.error("REST Countries request failed:", err.message);
    if (memory) {
      return json(200, { countries: memory.countries, count: memory.countries.length, stale: true }, "public, max-age=300");
    }
    return json(502, { error: "Couldn't reach the country data service. Please try again in a minute." }, "no-store");
  }
};
