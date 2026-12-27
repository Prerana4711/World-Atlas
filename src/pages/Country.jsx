import React, { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import Loader from '../components/UI/Loader'
import CountryCard from '../components/Layouts/CountryCard'
import SearchFilter from '../components/UI/SearchFilter'
import { SORTS } from '../components/UI/sorts'
import StatusMessage from '../components/UI/StatusMessage'
import { useCountries } from '../hooks/useCountries'
import { usePageTitle } from '../hooks/usePageTitle'

const compare = {
  'name-asc': (a, b) => a.name.localeCompare(b.name),
  'name-desc': (a, b) => b.name.localeCompare(a.name),
  'population-desc': (a, b) => (b.population ?? -1) - (a.population ?? -1),
  'population-asc': (a, b) => (a.population ?? Infinity) - (b.population ?? Infinity),
  'area-desc': (a, b) => (b.area ?? -1) - (a.area ?? -1),
}

const matches = (country, query) => {
  if (!query) return true
  const q = query.toLowerCase()
  return (
    country.name.toLowerCase().includes(q) ||
    country.official.toLowerCase().includes(q) ||
    country.capitals.some((c) => c.toLowerCase().includes(q)) ||
    country.code.toLowerCase() === q
  )
}

const Country = () => {
  usePageTitle('Countries')
  const { countries, error, loading, retry } = useCountries()
  // Filters live in the URL (?q=&region=&sort=), so Back and shared links keep them.
  const [params, setParams] = useSearchParams()
  const search = params.get('q') || ''
  const region = params.get('region') || 'all'
  const sort = SORTS.some((s) => s.value === params.get('sort')) ? params.get('sort') : 'name-asc'

  const update = (key, value, fallback) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (!value || value === fallback) next.delete(key)
        else next.set(key, value)
        return next
      },
      { replace: true }
    )
  }

  const regions = useMemo(
    () => [...new Set((countries || []).map((c) => c.region).filter(Boolean))].sort(),
    [countries]
  )

  const visible = useMemo(() => {
    if (!countries) return []
    return countries
      .filter((c) => matches(c, search.trim()) && (region === 'all' || c.region === region))
      .sort(compare[sort])
  }, [countries, search, region, sort])

  if (loading) return <Loader />

  return (
    <section className='country-section'>
      {error ? (
        <StatusMessage
          title="Countries couldn't be loaded"
          action={<button className='status-message__button' onClick={retry}>Try again</button>}
        >
          {error}
        </StatusMessage>
      ) : (
        <>
          <SearchFilter
            search={search}
            onSearch={(v) => update('q', v, '')}
            region={region}
            regions={regions}
            onRegion={(v) => update('region', v, 'all')}
            sort={sort}
            onSort={(v) => update('sort', v, 'name-asc')}
          />
          <p className='results-count' aria-live='polite'>
            Showing {visible.length} of {countries.length} countries
          </p>
          {visible.length === 0 ? (
            <StatusMessage
              title='No countries match your search'
              action={
                <button className='status-message__button' onClick={() => setParams({}, { replace: true })}>
                  Clear filters
                </button>
              }
            >
              Try a different name or capital, or choose another region.
            </StatusMessage>
          ) : (
            <ul className='grid grid-four-cols'>
              {visible.map((country) => (
                <CountryCard country={country} key={country.code} />
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  )
}

export default Country
