import { useEffect, useState } from "react";
import { getCountries } from "../api/countries";

/**
 * { countries, error, loading, retry } for every country.
 * `retry` is for the "Try again" button after a failed load.
 */
export const useCountries = () => {
  const [state, setState] = useState({ countries: null, error: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    getCountries()
      .then((countries) => active && setState({ countries, error: "" }))
      .catch((err) => active && setState({ countries: null, error: err.message }));
    return () => {
      active = false;
    };
  }, [attempt]);

  const retry = () => {
    setState({ countries: null, error: "" });
    setAttempt((n) => n + 1);
  };

  return {
    countries: state.countries,
    error: state.error,
    loading: !state.countries && !state.error,
    retry,
  };
};
