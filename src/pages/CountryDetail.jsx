import React, { useMemo } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import Loader from '../components/UI/Loader'
import StatusMessage from '../components/UI/StatusMessage'
import { useCountries } from '../hooks/useCountries'
import { usePageTitle } from '../hooks/usePageTitle'
import { formatArea, formatDensity, formatNumber, joinOrDash } from '../utils/format'

const yesNo = (value) => (value === null ? '—' : value ? 'Yes' : 'No')

const Row = ({ label, children }) => (
  <p>
    <span className='card-description'>{label}:</span>
    <span>{children}</span>
  </p>
)

const CountryDetail = () => {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { countries, error, loading, retry } = useCountries()

  const byCode = useMemo(() => new Map((countries || []).map((c) => [c.code, c])), [countries])
  // Links use the 3-letter code (/country/IND). Old links used the name (/country/India).
  const country = useMemo(() => {
    if (!countries) return null
    const wanted = decodeURIComponent(id).toLowerCase()
    return (
      byCode.get(wanted.toUpperCase()) ||
      countries.find((c) => c.name.toLowerCase() === wanted || c.official.toLowerCase() === wanted) ||
      null
    )
  }, [countries, byCode, id])

  usePageTitle(country?.name || 'Country')

  // Came here from inside the app: go back (keeps search and filters). Otherwise: the list.
  const goBack = () => (location.key !== 'default' ? navigate(-1) : navigate('/country'))

  if (loading) return <Loader />

  if (error) {
    return (
      <section className='country-details-card container'>
        <StatusMessage
          title="This country couldn't be loaded"
          action={<button className='status-message__button' onClick={retry}>Try again</button>}
        >
          {error}
        </StatusMessage>
      </section>
    )
  }

  if (!country) {
    return (
      <section className='country-details-card container'>
        <StatusMessage
          title='Country not found'
          action={<Link className='status-message__button' to='/country'>See all countries</Link>}
        >
          We couldn't find a country called “{decodeURIComponent(id)}”.
        </StatusMessage>
      </section>
    )
  }

  if (id !== country.code) return <Navigate to={`/country/${country.code}`} replace />

  const neighbours = country.borders.map((code) => byCode.get(code)).filter(Boolean)
  const currencies = country.currencies.map((c) => (c.symbol ? `${c.name} (${c.symbol})` : c.name))

  return (
    <section className='card country-details-card container'>
      <div className='container-card bg-white-box'>
        <div className='country-image grid grid-two-cols'>
          <div className='country-flag'>
            {country.flag.svg || country.flag.png ? (
              <img
                src={country.flag.svg || country.flag.png}
                alt={country.flag.alt || `Flag of ${country.name}`}
                className='flag'
              />
            ) : (
              <span className='flag-emoji flag-emoji--large' role='img' aria-label={`Flag of ${country.name}`}>
                {country.flag.emoji || '🏳️'}
              </span>
            )}
            <div className='country-links'>
              {country.links.maps && (
                <a href={country.links.maps} target='_blank' rel='noreferrer'>View on Google Maps ↗</a>
              )}
              {country.links.wikipedia && (
                <a href={country.links.wikipedia} target='_blank' rel='noreferrer'>Read on Wikipedia ↗</a>
              )}
            </div>
          </div>

          <div className='country-content'>
            <div>
              <h1 className='country-name'>{country.name}</h1>
              {country.official && country.official !== country.name && (
                <p className='country-official'>{country.official}</p>
              )}
            </div>
            {country.summary && <p className='country-summary'>{country.summary}</p>}

            <div className='infoContainer'>
              <Row label='Native Names'>{joinOrDash(country.nativeNames)}</Row>
              <Row label='Region'>{country.region || '—'}</Row>
              <Row label='Subregion'>{country.subregion || '—'}</Row>
              <Row label='Capital'>{joinOrDash(country.capitals)}</Row>
              <Row label='Population'>{formatNumber(country.population)}</Row>
              <Row label='Area'>{formatArea(country.area)}</Row>
              <Row label='Density'>{formatDensity(country.population, country.area)}</Row>
              <Row label='Languages'>{joinOrDash(country.languages)}</Row>
              <Row label='Currencies'>{joinOrDash(currencies)}</Row>
              <Row label='Demonym'>{country.demonym || '—'}</Row>
              <Row label='Calling Code'>{joinOrDash(country.callingCodes.map((c) => `+${c}`))}</Row>
              <Row label='Time Zones'>{joinOrDash(country.timezones)}</Row>
              <Row label='Top Level Domain'>{joinOrDash(country.tlds)}</Row>
              <Row label='Drives On'>{country.drivingSide ? `The ${country.drivingSide}` : '—'}</Row>
              <Row label='Landlocked'>{yesNo(country.landlocked)}</Row>
              <Row label='UN Member'>{yesNo(country.unMember)}</Row>
            </div>

            <div className='border-countries'>
              <p className='card-description'>Border Countries:</p>
              {neighbours.length ? (
                <ul>
                  {neighbours.map((n) => (
                    <li key={n.code}>
                      <Link to={`/country/${n.code}`}>
                        {n.flag.emoji && <span aria-hidden='true'>{n.flag.emoji} </span>}
                        {n.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className='border-countries__none'>None, it has no land borders.</p>
              )}
            </div>
          </div>
        </div>

        <div className='country-card-backbtn'>
          <button type='button' onClick={goBack}>Go Back</button>
        </div>
      </div>
    </section>
  )
}

export default CountryDetail
