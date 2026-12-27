// Country data comes from our own /api/countries endpoint (a Vercel function
// that calls REST Countries v5 with a secret key). It's loaded once per visit
// and kept in sessionStorage, so moving between pages is instant.

const STORAGE_KEY = "worldatlas.countries.v5";
let pending = null;

const readStored = () => {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

const fetchCountries = async () => {
  const stored = readStored();
  if (Array.isArray(stored) && stored.length) return stored;

  const res = await fetch("/api/countries");
  const body = await res.json().catch(() => null);
  if (!res.ok || !Array.isArray(body?.countries)) {
    throw new Error(body?.error || "Couldn't load the countries. Please try again.");
  }
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(body.countries));
  } catch {
    // Storage full or disabled: the data still works for this page view.
  }
  return body.countries;
};

/** All countries, sorted by name. Concurrent callers share one request. */
export const getCountries = () => {
  if (!pending) {
    pending = fetchCountries().catch((err) => {
      pending = null; // let the next call try again
      throw err;
    });
  }
  return pending;
};
