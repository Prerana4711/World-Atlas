import React from 'react'
import { Link } from 'react-router-dom'
import { formatNumber, joinOrDash } from '../../utils/format'

const CountryCard = ({ country }) => {
  const { code, name, flag, population, region, capitals } = country
  return (
    <li className='country-card card'>
      <div className='container-card bg-white-box'>
        {flag.svg || flag.png ? (
          <img
            src={flag.svg || flag.png}
            width={200}
            height={150}
            loading='lazy'
            decoding='async'
            alt={`Flag of ${name}`}
          />
        ) : (
          <span className='flag-emoji' role='img' aria-label={`Flag of ${name}`}>
            {flag.emoji || '🏳️'}
          </span>
        )}
      </div>
      <div className='countryInfo'>
        <p className='card-title' title={name}>{name}</p>
        <p><span className='card-description'>Population:</span> {formatNumber(population)}</p>
        <p><span className='card-description'>Region:</span> {region || '—'}</p>
        <p><span className='card-description'>Capital:</span> {joinOrDash(capitals)}</p>
        <Link to={`/country/${code}`} className='card-link' aria-label={`Read more about ${name}`}>
          Read More
        </Link>
      </div>
    </li>
  )
}

export default CountryCard
